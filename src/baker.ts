import { afterYield } from "@fest-lib/core";
/*
 * Filename: baker.ts
 * FullPath: modules/projects/style.ts/src/baker.ts
 * FIND:style-baker
 * TAG:style-lib,style-baker,css-layers
 * WHY: Snapshot computed tokens/colors into a late `@layer ux-baked` rule
 *      (`@media screen` by default) so the engine can skip var()/color-mix()/
 *      light-dark() on that host. Print keeps the live cascade.
 * INVARIANT: host selector is `#id` or `[data-style-id]`; rows/fields use a class.
 * INVARIANT: off-DOM / off-viewport drops the native sheet; cssText stays in cache
 *            for `cacheMs`. Theme / `--base-color` wipes cache then rebakes live hosts.
 * INVARIANT: write colors, then typography/motion, then `--*` tokens last
 *            so !important custom props do not win over resolved color props.
 * INVARIANT: explorer rows / settings fields bake one sample → class selector.
 * PERF: default categories are colors + tokens — do not bake layout unless asked.
 */
import {
    BAKE_LAYER,
    BAKE_SCREEN_ALSO,
    BAKE_SCREEN_ALSO_EXPLORER,
    BAKE_SCREEN_ALSO_SETTINGS,
    BAKE_SCREEN_CHROME,
    BAKE_SCREEN_MEDIA,
    CSS_COLOR_PROPERTIES,
    CSS_MOTION_PROPERTIES,
    CSS_TYPOGRAPHY_PROPERTIES,
    DEFAULT_CACHE_MS,
    DEFAULT_CATEGORIES,
    STYLE_THEME_OBSERVE_ATTRS,
} from "./constants";
import {
    bakedCache,
    bakedFollowers,
    bakedLive,
    bakedStyles,
    rebakeBatch,
} from "./maps";
import type {
    BakeCategory,
    BakedCacheEntry,
    BakedStyleSheet,
    BakeOptions,
} from "./types";
import { ensureStyleScopeSelector } from "./cssom";
import { isColorToken, isElementVisible, queryFirstDeep, supportsConstructableStylesheet } from "./utils";
import { cssLayerBlock, cssLayerOrder } from "./layers";
import { registerStyleTreeHook } from "./sheets";

let invalidationReady = false;
let lastFingerprint = "";
let rebakeQueued = false;

const normalizeCategories = (categories?: readonly BakeCategory[]): BakeCategory[] => {
    const list = [...(categories?.length ? categories : DEFAULT_CATEGORIES)];
    return [...new Set(list.filter(Boolean))];
};

const cacheKeyFor = (
    selector: string,
    categories: readonly BakeCategory[],
    media: string | false = BAKE_SCREEN_MEDIA,
): string =>
    `${selector}\0${[...categories].sort().join(",")}\0${media === false ? "" : media}`;

export const bakeThemeFingerprint = (
    root: Element | null | undefined = typeof document !== "undefined" ? document.documentElement : null,
    el?: Element | null,
): string => {
    if (!root || typeof getComputedStyle !== "function") return "";
    const cs = getComputedStyle(root);
    const theme = root.getAttribute?.("data-theme") || root.getAttribute?.("theme") || "";
    const scheme = root.getAttribute?.("data-color-scheme") || root.getAttribute?.("color-scheme") || cs.colorScheme || "";
    const parts = [
        theme,
        scheme,
        cs.getPropertyValue("--base-color").trim(),
        cs.getPropertyValue("--color-primary").trim(),
    ];
    if (el && el !== root) {
        const local = getComputedStyle(el);
        parts.push(
            el.getAttribute?.("data-theme") || "",
            local.getPropertyValue("--base-color").trim(),
            local.getPropertyValue("--color-on-surface").trim(),
            local.colorScheme || "",
        );
    }
    return parts.join("|");
};

const takeProp = (into: Map<string, string>, cs: CSSStyleDeclaration, name: string): void => {
    const value = cs.getPropertyValue(name)?.trim();
    if (!value) return;
    into.set(name, value);
};

const COLOR_PROP_SET: ReadonlySet<string> = new Set(CSS_COLOR_PROPERTIES);

/** 0 = color props, 1 = other longhands, 2 = custom properties. */
const bakeDeclRank = (name: string): number => {
    if (name.startsWith("--")) return 2;
    if (COLOR_PROP_SET.has(name)) return 0;
    return 1;
};

export const collectBakedDeclarations = (
    cs: CSSStyleDeclaration,
    categories: readonly BakeCategory[],
): Map<string, string> => {
    const into = new Map<string, string>();
    const set = new Set(categories);

    if (set.has("colors")) {
        for (const name of CSS_COLOR_PROPERTIES) takeProp(into, cs, name);
    }
    if (set.has("typography")) {
        for (const name of CSS_TYPOGRAPHY_PROPERTIES) takeProp(into, cs, name);
    }
    if (set.has("motion")) {
        for (const name of CSS_MOTION_PROPERTIES) takeProp(into, cs, name);
    }
    if (set.has("tokens") || set.has("colors")) {
        for (let i = 0; i < cs.length; i++) {
            const name = cs.item(i);
            if (!name.startsWith("--")) continue;
            if (set.has("tokens") || isColorToken(name)) takeProp(into, cs, name);
        }
    }
    return into;
};

export const buildBakedCssText = (
    selector: string,
    declarations: Map<string, string> | Iterable<readonly [string, string]>,
    layer: string = BAKE_LAYER,
    media: string | false = BAKE_SCREEN_MEDIA,
): string => {
    const body: string[] = [];
    const rows = [...declarations].sort((a, b) => bakeDeclRank(a[0]) - bakeDeclRank(b[0]));
    for (const [name, value] of rows) {
        if (!name || !value) continue;
        const baked = value.replace(/\s*!important\s*$/i, "").trim();
        if (!baked) continue;
        body.push(`${name}: ${baked} !important;`);
    }
    if (!body.length) return "";
    const rule = `${selector} {\n${body.join("\n")}\n}`;
    const inner = media ? `@media ${media} {\n${rule}\n}` : rule;
    return [
        cssLayerOrder(layer),
        cssLayerBlock(layer, inner),
    ].filter(Boolean).join("");
};

/** View host plus closest window / modal chrome. */
export const collectBakeScreenHosts = (
    root: HTMLElement | null | undefined,
): HTMLElement[] => {
    if (!root || root.nodeType !== 1) return [];
    const hosts = new Set<HTMLElement>([root]);
    const chrome = root.closest?.(BAKE_SCREEN_CHROME.join(", "));
    if (chrome instanceof HTMLElement) hosts.add(chrome);
    return [...hosts];
};

export type BakeAlsoHit = {
    el: HTMLElement;
    selector: string;
};

export const bakeAlsoQueriesFor = (root: HTMLElement | null | undefined): readonly string[] => {
    if (!root) return [];
    if (root.classList?.contains("view-settings") || root.closest?.(".view-settings")) {
        return BAKE_SCREEN_ALSO_SETTINGS;
    }
    if (
        root.classList?.contains("view-explorer") ||
        root.closest?.(".view-explorer") ||
        root.querySelector?.("ui-file-manager")
    ) {
        return BAKE_SCREEN_ALSO_EXPLORER;
    }
    return [];
};

/**
 * One sample per query. Same tree as `root` → scope under the view selector;
 * nested shadow (explorer rows) → write the query as-is into that shadow sheet.
 */
export const collectBakeAlsoHosts = (
    root: HTMLElement | null | undefined,
    queries: readonly string[] = BAKE_SCREEN_ALSO,
    pierceShadow = true,
): BakeAlsoHit[] => {
    if (!root || !queries.length) return [];
    const rootSel = ensureStyleScopeSelector(root);
    const find = pierceShadow ? queryFirstDeep : (scope: ParentNode, sel: string) => {
        try {
            const hit = scope.querySelector(sel);
            return hit instanceof HTMLElement ? hit : null;
        } catch {
            return null;
        }
    };
    const grouped = new Map<HTMLElement, string[]>();
    for (const query of queries) {
        const q = String(query || "").trim();
        if (!q) continue;
        const el = find(root, q);
        if (!el || el === root) continue;
        const sameTree = el.getRootNode() === root.getRootNode();
        const sel = sameTree ? `${rootSel} ${q}` : q;
        const list = grouped.get(el);
        if (list) {
            if (!list.includes(sel)) list.push(sel);
        } else {
            grouped.set(el, [sel]);
        }
    }
    return [...grouped].map(([el, sels]) => ({ el, selector: sels.join(", ") }));
};

const adoptedRootFor = (el: Element): ShadowRoot | Document | null => {
    const root = el.getRootNode?.();
    if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot) return root;
    if (typeof document !== "undefined") {
        if (root instanceof Document) return root;
        return document;
    }
    return null;
};

const adoptedListForRoot = (root: ShadowRoot | Document | null): CSSStyleSheet[] | null => {
    if (!root) return null;
    try {
        return (root.adoptedStyleSheets as CSSStyleSheet[] | undefined) ?? null;
    } catch {
        return null;
    }
};

const assignAdoptedForRoot = (root: ShadowRoot | Document | null, next: CSSStyleSheet[]): void => {
    if (!root) return;
    try {
        root.adoptedStyleSheets = next;
    } catch {
        /* COMPAT: some WebViews freeze adoptedStyleSheets */
    }
};

const adoptSheet = (el: HTMLElement, baked: BakedStyleSheet): void => {
    if (baked.sheet && supportsConstructableStylesheet()) {
        const root = adoptedRootFor(el);
        if (!root) return;
        const list = adoptedListForRoot(root);
        if (!list) return;
        baked.adoptedRoot = root;
        if (list.includes(baked.sheet)) {
            baked.adopted = true;
            return;
        }
        try {
            list.push(baked.sheet);
            baked.adopted = true;
            return;
        } catch {
            assignAdoptedForRoot(root, [...list, baked.sheet]);
            baked.adopted = true;
            return;
        }
    }
    if (baked.styleEl && typeof document !== "undefined") {
        if (!baked.styleEl.isConnected) document.head?.append(baked.styleEl);
        baked.adopted = true;
    }
};

const unadoptSheet = (el: HTMLElement, baked: BakedStyleSheet): void => {
    if (baked.sheet && supportsConstructableStylesheet()) {
        /* WHY: sample rows are replaced on refresh/navigation; use the original
         * adopted root, or a detached sample leaves a stale !important sheet behind. */
        const root = baked.adoptedRoot ?? adoptedRootFor(el);
        const list = adoptedListForRoot(root);
        if (list) {
            const idx = list.indexOf(baked.sheet);
            if (idx !== -1) {
                try {
                    list.splice(idx, 1);
                } catch {
                    assignAdoptedForRoot(root, list.filter((sheet) => sheet !== baked.sheet));
                }
            }
        }
        baked.adoptedRoot = null;
    }
    baked.styleEl?.remove();
    baked.adopted = false;
};

const writeBakedCss = (baked: BakedStyleSheet, cssText: string): boolean => {
    baked.cssText = cssText;
    if (!cssText) return false;
    if (baked.sheet && supportsConstructableStylesheet()) {
        try {
            baked.sheet.replaceSync(cssText);
            return true;
        } catch (error) {
            console.warn("[style-lib] bake replaceSync failed", error);
            return false;
        }
    }
    if (baked.styleEl) {
        baked.styleEl.textContent = cssText;
        return true;
    }
    return false;
};

const rememberCache = (baked: BakedStyleSheet, cacheMs: number): void => {
    const prev = bakedCache.get(baked.cacheKey);
    if (prev?.timer) clearTimeout(prev.timer);
    const entry: BakedCacheEntry = {
        cssText: baked.cssText,
        fingerprint: baked.fingerprint,
        categories: baked.categories,
        selector: baked.selector,
        expires: Date.now() + cacheMs,
    };
    if (cacheMs > 0 && typeof setTimeout === "function") {
        entry.timer = setTimeout(() => {
            const live = bakedCache.get(baked.cacheKey);
            if (live === entry) bakedCache.delete(baked.cacheKey);
        }, cacheMs);
    }
    bakedCache.set(baked.cacheKey, entry);
};

const dropCache = (cacheKey: string): void => {
    const prev = bakedCache.get(cacheKey);
    if (prev?.timer) clearTimeout(prev.timer);
    bakedCache.delete(cacheKey);
};

const clearAllCache = (): void => {
    for (const entry of bakedCache.values()) {
        if (entry.timer) clearTimeout(entry.timer);
    }
    bakedCache.clear();
};

const parkBaked = (el: HTMLElement, cacheMs: number = DEFAULT_CACHE_MS): void => {
    const baked = bakedStyles.get(el);
    if (!baked) return;
    if (baked.adopted) unadoptSheet(el, baked);
    bakedLive.delete(el);
    if (baked.cssText) rememberCache(baked, cacheMs);
};

const resumeBaked = (el: HTMLElement, cacheMs: number = DEFAULT_CACHE_MS): void => {
    const baked = bakedStyles.get(el);
    if (!baked || !el.isConnected) return;
    const fingerprint = bakeThemeFingerprint(undefined, el);
    const cached = bakedCache.get(baked.cacheKey);
    if (!baked.cssText && cached && cached.fingerprint === fingerprint) {
        writeBakedCss(baked, cached.cssText);
        baked.fingerprint = cached.fingerprint;
    }
    if (!baked.cssText || baked.fingerprint !== fingerprint) {
        bakeComputedStyle(el, { categories: baked.categories, cacheMs, layer: BAKE_LAYER });
        return;
    }
    adoptSheet(el, baked);
    bakedLive.add(el);
};

let bakeIO: IntersectionObserver | null = null;

const ensureBakeIO = (): IntersectionObserver | null => {
    if (bakeIO || typeof IntersectionObserver === "undefined") return bakeIO;
    bakeIO = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (!bakedStyles.has(el)) continue;
            if (entry.isIntersecting && el.isConnected) resumeBaked(el);
            else parkBaked(el);
        }
    }, { threshold: 0 });
    return bakeIO;
};

const ensureBakedRecord = (
    el: HTMLElement,
    selector: string,
    categories: BakeCategory[],
    media: string | false = BAKE_SCREEN_MEDIA,
    pinned = false,
): BakedStyleSheet => {
    let baked = bakedStyles.get(el);
    if (baked) {
        baked.selector = selector;
        baked.categories = categories;
        baked.media = media;
        baked.cacheKey = cacheKeyFor(selector, categories, media);
        if (pinned) {
            baked.pinned = true;
            bakeIO?.unobserve(el);
        }
        return baked;
    }
    const canConstruct = supportsConstructableStylesheet();
    baked = {
        sheet: canConstruct ? new CSSStyleSheet() : null,
        styleEl: canConstruct || typeof document === "undefined" ? null : document.createElement("style"),
        selector,
        categories,
        cssText: "",
        fingerprint: "",
        adopted: false,
        pinned,
        cacheKey: cacheKeyFor(selector, categories, media),
        media,
    };
    if (baked.styleEl) {
        baked.styleEl.dataset.uxBaked = "";
        baked.styleEl.dataset.owner = "style-lib";
    }
    bakedStyles.set(el, baked);
    if (!pinned) ensureBakeIO()?.observe(el);
    return baked;
};

const flushRebake = (): void => {
    rebakeQueued = false;
    const batch = [...rebakeBatch];
    rebakeBatch.clear();
    for (const el of batch) {
        if (!el.isConnected || !bakedStyles.has(el)) continue;
        const baked = bakedStyles.get(el);
        bakeComputedStyle(el, baked ? {
            categories: baked.categories,
            selector: baked.selector,
            media: baked.media,
        } : {});
    }
};

const scheduleRebake = (el: HTMLElement): void => {
    rebakeBatch.add(el);
    if (rebakeQueued) return;
    rebakeQueued = true;
    afterYield(flushRebake);
};

export const invalidateBakedStyles = (reason = "theme"): void => {
    const fingerprint = bakeThemeFingerprint();
    if (reason !== "force" && fingerprint === lastFingerprint && lastFingerprint) return;
    lastFingerprint = fingerprint;
    clearAllCache();
    for (const el of [...bakedLive]) {
        const baked = bakedStyles.get(el);
        if (!baked) {
            bakedLive.delete(el);
            continue;
        }
        unadoptSheet(el, baked);
        baked.cssText = "";
        baked.fingerprint = "";
        scheduleRebake(el);
    }
};

const ensureBakeInvalidation = (): void => {
    if (invalidationReady || typeof document === "undefined") return;
    invalidationReady = true;
    lastFingerprint = bakeThemeFingerprint();

    registerStyleTreeHook((host) => {
        if (bakeThemeFingerprint() !== lastFingerprint) {
            invalidateBakedStyles("style-tree");
            return;
        }
        if (host instanceof HTMLElement && bakedStyles.has(host)) scheduleRebake(host);
    });

    try {
        const mo = new MutationObserver(() => invalidateBakedStyles("theme-attr"));
        mo.observe(document.documentElement, {
            attributes: true,
            attributeFilter: [...STYLE_THEME_OBSERVE_ATTRS],
        });
    } catch {
        /* ignore */
    }

    try {
        const media = matchMedia?.("(prefers-color-scheme: dark)");
        media?.addEventListener?.("change", () => invalidateBakedStyles("color-scheme"));
    } catch {
        /* ignore */
    }
};

/**
 * Bake computed styles for `el` into `@layer ux-baked` scoped by `#id` or `data-style-id`.
 */
export const bakeComputedStyle = (
    el: HTMLElement | null | undefined,
    options: BakeOptions = {},
): BakedStyleSheet | null => {
    if (!el || el.nodeType !== 1) return null;
    if (typeof getComputedStyle !== "function") return null;

    ensureBakeInvalidation();

    const categories = normalizeCategories(options.categories);
    const layer = options.layer || BAKE_LAYER;
    const cacheMs = options.cacheMs ?? DEFAULT_CACHE_MS;
    const media = options.media === undefined ? BAKE_SCREEN_MEDIA : options.media;
    const selector = options.selector?.trim() || ensureStyleScopeSelector(el);
    const fingerprint = bakeThemeFingerprint(undefined, el);
    const pinned = options.pin === true;
    const baked = ensureBakedRecord(el, selector, categories, media, pinned);
    baked.fingerprint = fingerprint;

    const cached = bakedCache.get(baked.cacheKey);
    let cssText = "";
    if (cached && cached.fingerprint === fingerprint && cached.cssText) {
        cssText = cached.cssText;
    } else {
        /* WHY: remove our own !important snapshot before sampling computed style —
         * otherwise light/dark toggle rebakes from the stale baked values. */
        if (baked.adopted) unadoptSheet(el, baked);
        const cs = getComputedStyle(el);
        cssText = buildBakedCssText(selector, collectBakedDeclarations(cs, categories), layer, media);
    }

    if (!cssText) {
        unadoptSheet(el, baked);
        bakedLive.delete(el);
        return baked;
    }

    writeBakedCss(baked, cssText);
    rememberCache(baked, cacheMs);

    if (baked.pinned || isElementVisible(el)) {
        adoptSheet(el, baked);
        bakedLive.add(el);
    } else {
        unadoptSheet(el, baked);
        bakedLive.delete(el);
    }
    return baked;
};

export const unbakeComputedStyle = (
    el: HTMLElement | null | undefined,
    keepCache = true,
): void => {
    if (!el) return;
    const baked = bakedStyles.get(el);
    if (!baked) return;
    unadoptSheet(el, baked);
    bakedLive.delete(el);
    bakeIO?.unobserve(el);
    if (keepCache && baked.cssText) rememberCache(baked, DEFAULT_CACHE_MS);
    else dropCache(baked.cacheKey);
    bakedStyles.delete(el);
};

export const rebakeComputedStyle = (
    el: HTMLElement | null | undefined,
    options?: BakeOptions,
): BakedStyleSheet | null => {
    if (!el) return null;
    const baked = bakedStyles.get(el);
    if (baked) {
        unadoptSheet(el, baked);
        baked.cssText = "";
        dropCache(baked.cacheKey);
    }
    return bakeComputedStyle(el, options ?? (baked ? {
        categories: baked.categories,
        selector: baked.selector,
        media: baked.media,
    } : {}));
};

export const getBakedStyle = (el: HTMLElement | null | undefined): BakedStyleSheet | undefined =>
    el ? bakedStyles.get(el) : undefined;

/**
 * Bake tokens + colors for a view host (and closest window / modal) under `@media screen`.
 * WHY: explorer / markdown keep `color-mix` / `light-dark` for print; screen uses the snapshot.
 * INVARIANT: rows / fields are one sample → class selector, not a sheet per item.
 */
export const bakeScreenColors = (
    root: HTMLElement | null | undefined,
    options: BakeOptions = {},
): BakedStyleSheet[] => {
    const opts: BakeOptions = {
        media: BAKE_SCREEN_MEDIA,
        pierceShadow: options.pierceShadow !== false,
        ...options,
    };
    const hosts = collectBakeScreenHosts(root);
    const extras = collectBakeAlsoHosts(
        root,
        opts.also ?? bakeAlsoQueriesFor(root),
        opts.pierceShadow !== false,
    );
    const out: BakedStyleSheet[] = [];
    const followers = new Set<HTMLElement>();
    for (const el of hosts) {
        const baked = bakeComputedStyle(el, opts);
        if (baked) out.push(baked);
    }
    for (const { el, selector } of extras) {
        if (hosts.includes(el)) continue;
        /* WHY: the row/field sample is only a source for a class selector.
         * IntersectionObserver parking on scroll would unadopt the rule for every row. */
        const baked = bakeComputedStyle(el, { ...opts, selector, pin: true });
        if (baked) out.push(baked);
        followers.add(el);
    }
    if (root) {
        const prev = bakedFollowers.get(root);
        if (prev) {
            for (const el of prev) {
                if (!followers.has(el) && !hosts.includes(el)) unbakeComputedStyle(el, true);
            }
        }
        if (followers.size) bakedFollowers.set(root, followers);
        else bakedFollowers.delete(root);
    }
    return out;
};

export const unbakeScreenColors = (
    root: HTMLElement | null | undefined,
    keepCache = true,
): void => {
    if (!root) return;
    const followers = bakedFollowers.get(root);
    bakedFollowers.delete(root);
    for (const el of collectBakeScreenHosts(root)) unbakeComputedStyle(el, keepCache);
    if (followers) {
        for (const el of followers) unbakeComputedStyle(el, keepCache);
    }
};

export const scheduleBakeScreenColors = (
    root: HTMLElement | null | undefined,
    options?: BakeOptions,
): void => {
    const run = (retryMiss = true): void => {
        bakeScreenColors(root, options);
        if (!retryMiss || !root) return;
        const queries = options?.also ?? bakeAlsoQueriesFor(root);
        const pierce = options?.pierceShadow !== false;
        if (!queries.length) return;
        const missed = queries.some((sel) => !(pierce ? queryFirstDeep(root, sel) : root.querySelector(sel)));
        if (missed && typeof requestAnimationFrame === "function") {
            requestAnimationFrame(() => run(false));
        }
    };
    if (!root || typeof requestAnimationFrame !== "function") {
        run(false);
        return;
    }
    requestAnimationFrame(() => run(true));
};
