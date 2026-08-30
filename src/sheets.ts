/*
 * Filename: sheets.ts
 * FullPath: modules/projects/style.ts/src/sheets.ts
 * FIND:style-lib
 * TAG:style-lib,adopted-sheets,style-tree
 * WHY: Adopted sheets, inline loaders, and style-tree observe/rehydrate.
 */
import { getOrInsertComputed } from "@fest-lib/core";
import { setStyleProperty } from "./property";
import {
    OWNER,
    cssTextRequiresInlineStyleElement,
    fetchAndCache,
    fetchAsInline,
    getStyleRule,
    promiseOrDirect,
    setStyleURL,
    supportsConstructableStylesheet,
} from "./cssom";

export const setStyleInRule = (selector: string, name: string, value: any) => {
    return setStyleProperty(getStyleRule(selector) as any, name, value);
};

export const setStyleRule = (selector: string, sheet: object) => {
    const rule = getStyleRule(selector);
    Object.entries(sheet).forEach(([propName, propValue]) => 
        setStyleProperty(rule as any, propName, propValue)
    );
    return rule;
};

//
export const hash = async (string: string|ArrayBuffer|Blob|File) => {
    const hashBuffer = await crypto?.subtle?.digest('SHA-256', typeof string == "string" ? new TextEncoder().encode(string) : (string instanceof ArrayBuffer ? string : (await ((string as any)?.arrayBuffer?.()))));
    return "sha256-" + btoa(String.fromCharCode.apply(null, new Uint8Array(hashBuffer) as unknown as number[]));
};

//
export const loadStyleSheet = (inline: string|File|Blob, base?: [any, any], layer: string = "", integrity?: string|Promise<string>)=>{ // @ts-ignore
    const load = fetchAndCache(inline);
    const url = typeof inline == "string" ? (URL.canParse(inline) ? inline : load) : load;

    //
    if (base?.[0]) base[0].fetchPriority = "high";
    if (base && url && typeof url == "string") { setStyleURL(base, url, layer); };
    if (base?.[0] && (!URL.canParse(inline as string) || integrity) && base?.[0] instanceof HTMLLinkElement) {
        const I: any = null;//(integrity ?? (typeof inline == "string" ? hash(inline) : null));
        //if (typeof I?.then == "function") { I?.then?.((H) => base?.[0]?.setAttribute?.("integrity", H)); } else
            //if (I) { base?.[0]?.setAttribute?.("integrity", I as string); }
    }

    //
    return promiseOrDirect(load, (res?: any | null) => {
        if (base?.[0] && res) {
            setStyleURL(base, res, layer);
            base?.[0].setAttribute("loaded", "");
        }
    })?.catch?.((error: any) => { console.warn("Failed to load style sheet:", error); });

    //
    return base?.[0];
};

//
export const loadBlobStyle = (inline: string) => {
    const style = typeof document != "undefined" ? document.createElement("link") : null;
    if (style) style.fetchPriority = "high";
    if (style) {
        Object.assign(style, { rel: "stylesheet", type: "text/css", crossOrigin: "same-origin" }); style.dataset.owner = OWNER; loadStyleSheet(inline, [style, "href"]); typeof document != "undefined" ? document.head.append(style) : null; return style;
    };
    return null;
};

//
export const loadInlineStyle = (inline: string, rootElement: any = typeof document != "undefined" ? document?.head : null, layer: string = "") => {
    //if (!rootElement) return;
    const PLACE = (rootElement?.querySelector?.("head") ?? rootElement); if (typeof HTMLHeadElement != "undefined" && PLACE instanceof HTMLHeadElement) { return loadBlobStyle(inline); } // @ts-ignore
    const style = typeof document != "undefined" ? document.createElement("style") : null; if (style) { style.dataset.owner = OWNER; loadStyleSheet(inline, [style, "innerHTML"], layer); PLACE?.prepend?.(style); return style; }
    return null;
};

//
export const setProperty = (target, name, value, importance = "")=>{
    return setStyleProperty(target, name, value, importance);
}

//
export const preloadStyle = (styles: string)=>{
    // @ts-ignore
    return loadAsAdopted(styles, "");
}

//
const adoptedMapSymbol = Symbol.for("dom.ts@adoptedMap");
const adoptedMap = globalThis[adoptedMapSymbol] ??= new Map<string, CSSStyleSheet>();
const adoptedBlobMapSymbol = Symbol.for("dom.ts@adoptedBlobMap");
const adoptedBlobMap = globalThis[adoptedBlobMapSymbol] ??= new WeakMap<Blob | File, CSSStyleSheet>();
const adoptedAppliedTextSymbol = Symbol.for("dom.ts@adoptedAppliedText");
const adoptedAppliedText = globalThis[adoptedAppliedTextSymbol] ??= new WeakMap<CSSStyleSheet, string>();
const adoptedFilledSymbol = Symbol.for("dom.ts@adoptedFilled");
const adoptedFilled = globalThis[adoptedFilledSymbol] ??= new WeakSet<CSSStyleSheet>();
export { adoptedMap, adoptedBlobMap };

const wrapAdoptedLayer = (cssText: string, layerName: string | null): string =>
    layerName ? `@layer ${layerName} { ${cssText} }` : cssText;

const readSheetRuleCount = (sheet: CSSStyleSheet): number | null => {
    try {
        return sheet.cssRules.length;
    } catch {
        return null;
    }
};

const rememberAdoptedText = (sheet: CSSStyleSheet, cssText: string): void => {
    adoptedAppliedText.set(sheet, cssText);
    adoptedFilled.add(sheet);
};

/** INVARIANT: cache hits must refill emptied constructable sheets from the source CSS.
 * FIND:adopted-sheets */
export const cssTextForAdoptedSheet = (sheet: CSSStyleSheet | null | undefined): string | null => {
    if (!sheet) return null;
    const stored = adoptedAppliedText.get(sheet);
    if (stored) return stored;
    for (const [key, mapped] of adoptedMap) {
        if (mapped === sheet && typeof key === "string") return key;
    }
    return null;
};

export const isAdoptedSheetEmpty = (sheet: CSSStyleSheet | null | undefined): boolean => {
    if (!sheet) return true;
    const count = readSheetRuleCount(sheet);
    // COMPAT: some WebViews throw on live constructable cssRules — treat as present, do not refill.
    if (count === null) return false;
    return count === 0;
};

export const ensureAdoptedSheetContent = (
    sheet: CSSStyleSheet | null | undefined,
    cssText?: string | null,
): boolean => {
    if (!sheet) return false;
    const text = cssText || cssTextForAdoptedSheet(sheet);
    const count = readSheetRuleCount(sheet);
    if (count === null) return false;
    if (count > 0) {
        adoptedFilled.add(sheet);
        if (text && !adoptedAppliedText.has(sheet)) adoptedAppliedText.set(sheet, text);
        return true;
    }
    if (!text) return false;
    if (applyAdoptedStyleText(sheet, text)) {
        rememberAdoptedText(sheet, text);
        return true;
    }
    return false;
};

//
const layerCounterSymbol = Symbol.for("dom.ts@layerCounter");
const layerCounter = globalThis[layerCounterSymbol] ??= 0;
export { layerCounter };

//
const applyAdoptedStyleText = (sheet: CSSStyleSheet, cssText: string): boolean => {
    if (!sheet || !cssText) return false;
    try {
        // Constructable sheets must not use replace() fire-and-forget: failures would leave a broken adopted sheet.
        sheet.replaceSync(cssText);
        return true;
    } catch (error: any) {
        const message = String(error?.message || "").toLowerCase();
        const isImportConstraint =
            message.includes("@import rules are not allowed") ||
            (message.includes("@import") && message.includes("not allowed"));
        if (!isImportConstraint) {
            console.warn("[DOM] Failed to apply adopted stylesheet:", error);
        }
        return false;
    }
};

//
const urlCanParse = (value: string): boolean => {
    try {
        return typeof URL !== "undefined" && typeof URL.canParse === "function" && URL.canParse(value);
    } catch {
        return false;
    }
};

const sheetForBlob = (blob: Blob | File): CSSStyleSheet => {
    let sheet = adoptedBlobMap.get(blob);
    if (!sheet) {
        sheet = new CSSStyleSheet();
        adoptedBlobMap.set(blob, sheet);
    }
    return sheet;
};

export const loadAsAdopted = (styles: string | Blob | File, layerName: string | null = null) => {
    try {
        return loadAsAdoptedUnsafe(styles, layerName);
    } catch (error) {
        console.warn("[DOM] loadAsAdopted failed", error);
        if (typeof styles === "string") loadInlineStyle(styles, undefined, layerName || "");
        return null;
    }
};

const loadAsAdoptedUnsafe = (styles: string | Blob | File, layerName: string | null = null) => {
    if (!supportsConstructableStylesheet()) {
        if (typeof styles === "string") {
            loadInlineStyle(styles, undefined, layerName || "");
        }
        return null;
    }

    if (typeof styles === "string" && cssTextRequiresInlineStyleElement(styles)) {
        loadInlineStyle(styles, undefined, layerName || "");
        return null;
    }

    if (typeof styles == "string" && adoptedMap?.has?.(styles)) {
        const cached = adoptedMap.get(styles)!;
        const applied = adoptedAppliedText.get(cached) || wrapAdoptedLayer(styles, layerName);
        ensureAdoptedSheetContent(cached, applied);
        if (typeof document !== "undefined" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(cached)) {
            document.adoptedStyleSheets.push(cached);
        }
        return cached;
    }
    if ((styles instanceof Blob || (styles as any) instanceof File) && adoptedBlobMap?.has?.(styles as Blob | File)) {
        const cached = adoptedBlobMap.get(styles as Blob | File)!;
        ensureAdoptedSheetContent(cached);
        if (typeof document !== "undefined" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(cached)) {
            document.adoptedStyleSheets.push(cached);
        }
        return cached;
    }

    if (!styles) return null;
    const sheet = typeof styles == "string"
        ? getOrInsertComputed(adoptedMap, styles, () => new CSSStyleSheet() as CSSStyleSheet)
        : sheetForBlob(styles as Blob | File);

    //
    //if (!layerName) { layerName = `ux-layer-${layerCounter++}`; }
    if (typeof document != "undefined" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(sheet as unknown as CSSStyleSheet)) {
    document.adoptedStyleSheets.push(sheet as unknown as CSSStyleSheet);
    }

    //
    if (typeof styles == "string" && !urlCanParse(styles)) {
        const layerWrapped = wrapAdoptedLayer(styles, layerName);
        adoptedMap.set(styles, sheet);
        if (!applyAdoptedStyleText(sheet as CSSStyleSheet, layerWrapped)) {
            removeAdopted(sheet);
            adoptedMap.delete(styles);
            loadInlineStyle(styles);
        } else {
            rememberAdoptedText(sheet as CSSStyleSheet, layerWrapped);
        }
        return sheet;
    } else {
        promiseOrDirect(fetchAsInline(styles), (cached: string) => {
            adoptedMap.set(cached, sheet);
            if (cached) {
                if (cssTextRequiresInlineStyleElement(cached)) {
                    removeAdopted(sheet);
                    adoptedMap.delete(cached);
                    adoptedBlobMap.delete(styles as Blob | File);
                    loadInlineStyle(cached, undefined, layerName || "");
                    return sheet;
                }
                const layerWrapped = wrapAdoptedLayer(cached, layerName);
                if (!applyAdoptedStyleText(sheet as CSSStyleSheet, layerWrapped)) {
                    removeAdopted(sheet);
                    adoptedMap.delete(cached);
                    adoptedBlobMap.delete(styles as Blob | File);
                    loadInlineStyle(cached, undefined, layerName || "");
                } else {
                    rememberAdoptedText(sheet as CSSStyleSheet, layerWrapped);
                }
                return sheet;
            };
        });
    }

    //
    return sheet as CSSStyleSheet;
}

//
const styleTreeHookSymbol = Symbol.for("dom.ts@styleTreeHooks");
const styleTreeHooks: Set<(el: Element, reason: string) => void> =
    globalThis[styleTreeHookSymbol] ??= new Set();
const styleTreeObserved = new WeakSet<object>();
const styleTreeRoots = new Set<any>();

const STYLE_TREE_ATTRS = [
    "data-theme",
    "data-explorer-color-scheme",
    "data-color-scheme",
    "theme",
    "color-scheme",
] as const;

/** INVARIANT: hyphenated / shadowed hosts are the only nodes that own adopted CSS. */
export const isStyleHost = (node: any): node is HTMLElement => {
    if (!node || node.nodeType !== 1) return false;
    const name = String(node.localName || "");
    if (name.includes("-")) return true;
    if (node.shadowRoot) return true;
    if (node.styles != null) return true;
    return false;
};

const collectStyleHosts = (node: any, into: Set<Element>): void => {
    if (!node || node.nodeType === 3) return;
    if (node.nodeType === 11) {
        for (const child of node.childNodes || []) collectStyleHosts(child, into);
        return;
    }
    if (isStyleHost(node)) into.add(node);
    if (typeof node.querySelectorAll !== "function") return;
    try {
        for (const el of node.querySelectorAll("*")) {
            if (isStyleHost(el)) into.add(el);
        }
    } catch {
        /* ignore */
    }
};

export const notifyStyleTreeHosts = (hosts: Iterable<any>, reason = "tree"): void => {
    for (const el of hosts) {
        if (!isStyleHost(el)) continue;
        for (const fn of styleTreeHooks) fn(el, reason);
    }
};

export const registerStyleTreeHook = (fn: (el: Element, reason: string) => void): void => {
    if (typeof fn !== "function") return;
    styleTreeHooks.add(fn);
};

/**
 * WHY: hosts often enter via innerHTML / H`` / upgrade after first connectedCallback;
 * childList + theme attrs must re-apply CSS without waiting for resume.
 * FIND:style-tree
 */
export const observeStyleTree = (root: any): any => {
    if (!root || typeof MutationObserver === "undefined") return root;
    if (styleTreeObserved.has(root)) return root;
    styleTreeObserved.add(root);
    styleTreeRoots.add(root);

    const observer = new MutationObserver((records) => {
        const hosts = new Set<Element>();
        for (const rec of records) {
            if (rec.type === "childList") {
                for (const node of rec.addedNodes) collectStyleHosts(node, hosts);
                const scope = (rec.target as any)?.getRootNode?.();
                if (scope instanceof ShadowRoot && isStyleHost(scope.host)) {
                    const sheets = scope.adoptedStyleSheets;
                    if (!sheets || sheets.length === 0) hosts.add(scope.host);
                }
            } else if (rec.type === "attributes" && rec.target) {
                // WHY: `html[data-theme]` at boot must not walk the whole tree (replaceSync wipe).
                if (isStyleHost(rec.target)) hosts.add(rec.target as Element);
            }
        }
        notifyStyleTreeHosts(hosts, "mutation");
    });

    try {
        observer.observe(root, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [...STYLE_TREE_ATTRS],
        });
    } catch {
        styleTreeObserved.delete(root);
        return root;
    }
    return root;
};

/** WHY: Android WebView pause can empty constructable `cssRules`; restore the last applied text. */
export const rehydrateConstructableSheets = (): void => {
    if (typeof document === "undefined") return;
    const canParse = typeof URL !== "undefined" && typeof URL.canParse === "function";
    for (const [key, sheet] of adoptedMap) {
        if (!sheet || typeof key !== "string") continue;
        if (canParse && URL.canParse(key)) continue;
        const text = adoptedAppliedText.get(sheet) || key;
        ensureAdoptedSheetContent(sheet, text);
        if (document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(sheet)) {
            document.adoptedStyleSheets.push(sheet);
        }
    }
};

export const removeAdopted = (sheet: CSSStyleSheet | string | null | undefined): boolean => {
    if (!sheet) return false;
    const target = typeof sheet === "string" ? adoptedMap.get(sheet) : sheet;
    if (!target || typeof document === "undefined") return false;
    const sheets = document.adoptedStyleSheets;
    const idx = sheets.indexOf(target);
    if (idx !== -1) {
        sheets.splice(idx, 1);
        return true;
    }
    return false;
};

//
export type Point = DOMPoint;
export const parseOrigin = (origin: string, element: Element): Point => { const values = origin.split(' '); return new DOMPoint(parseLength(values[0], () => element.clientWidth), parseLength(values[1], () => element.clientHeight)); } // @ts-ignore
export const parseLength = (value: string, size: ()=>number): number => { if (value.endsWith('%')) { return (parseFloat(value) / 100) * size(); }; return parseFloat(value); }

//
export const getTransform = (el)=>{
    if (el?.computedStyleMap) {
        const styleMap = el.computedStyleMap(), transform = styleMap.get("transform"), matrix = transform?.toMatrix?.();
        if (matrix) return matrix;
    } else
        // @ts-ignore
    if (el) { const style = getComputedStyle(el); return new DOMMatrix(style?.getPropertyValue?.("transform")); }
    return new DOMMatrix();
}

//
export const getTransformOrigin = (el)=>{
    // @ts-ignore
    const style = getComputedStyle(el), cssOrigin = style?.getPropertyValue?.("transform-origin") || `50% 50%`;
    return parseOrigin(cssOrigin, el);
}

//
export const getPropertyValue = (src, name)=>{
    if ("computedStyleMap" in src) {
        const val = src?.computedStyleMap?.()?.get(name);
        return val instanceof CSSUnitValue ? (val?.value || 0) : val?.toString?.();
    }
    // @ts-ignore
    if (src instanceof HTMLElement) { const cs = getComputedStyle?.(src, ""); return (parseFloat(cs?.getPropertyValue?.(name)?.replace?.("px", "")) || 0); }
    return (parseFloat((src?.style ?? src).getPropertyValue?.(name)?.replace?.("px", "")) || 0) || 0;
}

//
export const getElementZoom = (element: Element): number => {
    let zoom = 1, currentElement: Element | null = element;
    while (currentElement) {
        if ('currentCSSZoom' in (currentElement as any)) {
            const currentCSSZoom = (currentElement as any).currentCSSZoom;
            if (typeof currentCSSZoom === 'number') { return (zoom *= currentCSSZoom); }
        }

        //
        const style = getComputedStyle(currentElement); // @ts-ignore
        if  (style.zoom && style.zoom !== 'normal') { return (zoom *= parseFloat(style.zoom)); } // @ts-ignore
        if ((style.zoom && style.zoom !== 'normal') || 'currentCSSZoom' in (currentElement as any)) { return zoom; }
        currentElement = (currentElement as HTMLElement)?.offsetParent ?? currentElement?.parentElement;
    }
    return zoom;
}

//
export const getPxValue = (element, name) => { return getPropertyValue?.(element, name); }
export const getPadding = (src, axis)=>{
    if (axis == "inline") { return (getPropertyValue(src, "padding-inline-start") + getPropertyValue(src, "padding-inline-end")); };
    return (getPropertyValue(src, "padding-block-start") + getPropertyValue(src, "padding-block-end"));
}
