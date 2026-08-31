/*
 * Filename: baker.ts
 * FullPath: modules/projects/style.ts/src/baker.ts
 * FIND:style-baker
 * TAG:style-lib,style-baker,css-layers
 * WHY: Snapshot computed tokens/colors into a late `@layer ux-baked` rule so the
 *      engine can skip var()/color-mix()/light-dark() on that host.
 * INVARIANT: selector is `#id` or `[data-style-id]` (same as cssom getStyleRule).
 * INVARIANT: off-DOM / off-viewport drops the native sheet; cssText stays in cache
 *            for `cacheMs`. Theme / `--base-color` wipes cache then rebakes live hosts.
 * PERF: default categories are tokens + colors — do not bake layout unless asked.
 */
import {
    BAKE_LAYER,
    CSS_COLOR_PROPERTIES,
    CSS_MOTION_PROPERTIES,
    CSS_TYPOGRAPHY_PROPERTIES,
    DEFAULT_CACHE_MS,
    DEFAULT_CATEGORIES,
    STYLE_THEME_OBSERVE_ATTRS,
} from "./constants";
import {
    bakedCache,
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
import { isColorToken, isElementVisible, supportsConstructableStylesheet } from "./utils";
import { cssLayerBlock, cssLayerOrder } from "./layers";
import { registerStyleTreeHook } from "./sheets";

let invalidationReady = false;
let lastFingerprint = "";
let rebakeQueued = false;

const normalizeCategories = (categories?: readonly BakeCategory[]): BakeCategory[] => {
    const list = [...(categories?.length ? categories : DEFAULT_CATEGORIES)];
    return [...new Set(list.filter(Boolean))];
};

const cacheKeyFor = (selector: string, categories: readonly BakeCategory[]): string =>
    `${selector}\0${[...categories].sort().join(",")}`;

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
        );
    }
    return parts.join("|");
};

const takeProp = (into: Map<string, string>, cs: CSSStyleDeclaration, name: string): void => {
    const value = cs.getPropertyValue(name)?.trim();
    if (!value) return;
    into.set(name, value);
};

export const collectBakedDeclarations = (
    cs: CSSStyleDeclaration,
    categories: readonly BakeCategory[],
): Map<string, string> => {
    const into = new Map<string, string>();
    const set = new Set(categories);

    if (set.has("tokens") || set.has("colors")) {
        for (let i = 0; i < cs.length; i++) {
            const name = cs.item(i);
            if (!name.startsWith("--")) continue;
            if (set.has("tokens") || isColorToken(name)) takeProp(into, cs, name);
        }
    }
    if (set.has("colors")) {
        for (const name of CSS_COLOR_PROPERTIES) takeProp(into, cs, name);
    }
    if (set.has("typography")) {
        for (const name of CSS_TYPOGRAPHY_PROPERTIES) takeProp(into, cs, name);
    }
    if (set.has("motion")) {
        for (const name of CSS_MOTION_PROPERTIES) takeProp(into, cs, name);
    }
    return into;
};

export const buildBakedCssText = (
    selector: string,
    declarations: Map<string, string> | Iterable<readonly [string, string]>,
    layer: string = BAKE_LAYER,
): string => {
    const body: string[] = [];
    for (const [name, value] of declarations) {
        if (!name || !value) continue;
        body.push(`${name}: ${value};`);
    }
    if (!body.length) return "";
    return [
        cssLayerOrder(layer),
        cssLayerBlock(layer, `${selector} {\n${body.join("\n")}\n}`),
    ].filter(Boolean).join("");
};

const adoptedList = (el: Element): CSSStyleSheet[] | null => {
    const root = el.getRootNode?.();
    if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot) {
        return (root.adoptedStyleSheets as CSSStyleSheet[] | undefined) ?? null;
    }
    if (typeof document !== "undefined") {
        return (document.adoptedStyleSheets as CSSStyleSheet[] | undefined) ?? null;
    }
    return null;
};

const assignAdopted = (el: Element, next: CSSStyleSheet[]): void => {
    const root = el.getRootNode?.();
    try {
        if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot) {
            root.adoptedStyleSheets = next;
            return;
        }
        if (typeof document !== "undefined") document.adoptedStyleSheets = next;
    } catch {
        /* COMPAT: some WebViews freeze adoptedStyleSheets */
    }
};

const adoptSheet = (el: HTMLElement, baked: BakedStyleSheet): void => {
    if (baked.sheet && supportsConstructableStylesheet()) {
        const list = adoptedList(el);
        if (!list) return;
        if (list.includes(baked.sheet)) {
            baked.adopted = true;
            return;
        }
        try {
            list.push(baked.sheet);
            baked.adopted = true;
            return;
        } catch {
            assignAdopted(el, [...list, baked.sheet]);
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
        const list = adoptedList(el);
        if (list) {
            const idx = list.indexOf(baked.sheet);
            if (idx !== -1) {
                try {
                    list.splice(idx, 1);
                } catch {
                    assignAdopted(el, list.filter((sheet) => sheet !== baked.sheet));
                }
            }
        }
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

const ensureBakedRecord = (el: HTMLElement, selector: string, categories: BakeCategory[]): BakedStyleSheet => {
    let baked = bakedStyles.get(el);
    if (baked) {
        baked.selector = selector;
        baked.categories = categories;
        baked.cacheKey = cacheKeyFor(selector, categories);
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
        cacheKey: cacheKeyFor(selector, categories),
    };
    if (baked.styleEl) {
        baked.styleEl.dataset.uxBaked = "";
        baked.styleEl.dataset.owner = "style-lib";
    }
    bakedStyles.set(el, baked);
    ensureBakeIO()?.observe(el);
    return baked;
};

const flushRebake = (): void => {
    rebakeQueued = false;
    const batch = [...rebakeBatch];
    rebakeBatch.clear();
    for (const el of batch) {
        if (!el.isConnected || !bakedStyles.has(el)) continue;
        bakeComputedStyle(el);
    }
};

const scheduleRebake = (el: HTMLElement): void => {
    rebakeBatch.add(el);
    if (rebakeQueued) return;
    rebakeQueued = true;
    queueMicrotask(flushRebake);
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
    const selector = ensureStyleScopeSelector(el);
    const fingerprint = bakeThemeFingerprint(undefined, el);
    const baked = ensureBakedRecord(el, selector, categories);
    baked.fingerprint = fingerprint;

    const cached = bakedCache.get(baked.cacheKey);
    let cssText = "";
    if (cached && cached.fingerprint === fingerprint && cached.cssText) {
        cssText = cached.cssText;
    } else {
        const cs = getComputedStyle(el);
        cssText = buildBakedCssText(selector, collectBakedDeclarations(cs, categories), layer);
    }

    if (!cssText) {
        unadoptSheet(el, baked);
        bakedLive.delete(el);
        return baked;
    }

    writeBakedCss(baked, cssText);
    rememberCache(baked, cacheMs);

    if (isElementVisible(el)) {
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
    return bakeComputedStyle(el, options ?? (baked ? { categories: baked.categories } : {}));
};

export const getBakedStyle = (el: HTMLElement | null | undefined): BakedStyleSheet | undefined =>
    el ? bakedStyles.get(el) : undefined;
