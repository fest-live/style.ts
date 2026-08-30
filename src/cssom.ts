/*
 * Filename: cssom.ts
 * FullPath: modules/projects/style.ts/src/cssom.ts
 * FIND:style-lib
 * TAG:style-lib,adopted-sheets
 * WHY: Document/shadow CSSOM helpers for @fest-lib/style-lib.
 */
import { setStyleRule } from "./sheets";

export const OWNER = "DOM";
const styleElement = typeof document != "undefined" ? document.createElement("style") : null;

if (styleElement) {
    document.querySelector("head")?.appendChild?.(styleElement);
    styleElement.dataset.owner = OWNER;
}

export const supportsConstructableStylesheet = (): boolean =>
    typeof globalThis !== "undefined" &&
    typeof (globalThis as unknown as { CSSStyleSheet?: unknown }).CSSStyleSheet === "function";

export const cssTextRequiresInlineStyleElement = (css: string): boolean =>
    typeof css === "string" && /@import\b/i.test(css);

const isLayerBlockRule = (rule: CSSRule | undefined): rule is CSSLayerBlockRule =>
    typeof CSSLayerBlockRule !== "undefined" && rule instanceof CSSLayerBlockRule;

const getOrCreateLayerRule = (sheet: any, layerName: string): CSSLayerBlockRule | undefined => {
    if (!sheet || !layerName) return undefined;

    const rules = Array.from(sheet.cssRules || []) as CSSRule[];
    const existing = rules.find((rule): rule is CSSLayerBlockRule =>
        isLayerBlockRule(rule) && rule.name === layerName
    );
    if (existing) return existing;

    try {
        const ruleIndex = sheet.insertRule(`@layer ${layerName} {}`, rules.length);
        const created = sheet.cssRules?.[ruleIndex];
        return isLayerBlockRule(created) ? created : undefined;
    } catch {
        return undefined;
    }
};

//
export type  StyleTuple    = [selector: string, sheet: object];
export const setStyleURL   = (base: [any, any], url: string, layer: string = "")=>{ base[0][base[1]] = (base[1] == "innerHTML") ? `@import url("${url}") ${layer && (typeof layer == "string") ? `layer(${layer})` : ""};` : url; };
export const setStyleRules = (classes: StyleTuple[]) => { return classes?.map?.((args) => setStyleRule(...args)); };
export const getStyleLayer = (layerName: string, sheet?: any)=>{
    sheet ||= styleElement?.sheet;
    return getOrCreateLayerRule(sheet, layerName);
};




let styleIdCounter = 0;

const isShadowRoot = (value: any): value is ShadowRoot =>
    typeof ShadowRoot !== "undefined" &&
    value instanceof ShadowRoot;

const isDocument = (value: any): value is Document =>
    typeof Document !== "undefined" &&
    value instanceof Document;

const isElement = (value: any): value is Element =>
    typeof Element !== "undefined" &&
    value instanceof Element;

/**
 * CSS.escape() должен существовать в браузерах с CSSOM.
 * Fallback экранирует каждый code point и потому безопасен для ID.
 */
const escapeCSSIdentifier = (value: string): string => {
    if (
        typeof CSS !== "undefined" &&
        typeof CSS.escape === "function"
    ) {
        return CSS.escape(value);
    }

    return Array
        .from(value)
        .map(char => `\\${char.codePointAt(0)!.toString(16)} `)
        .join("");
};

const createStyleId = (): string => {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }

    return `ux-${Date.now().toString(36)}-${(++styleIdCounter).toString(36)}`;
};

/**
 * ::before должен присоединяться к basis непосредственно:
 *
 *   #element::before
 *
 * Обычный selector остаётся descendant-селектором:
 *
 *   #element .child
 */
const joinScopedSelector = (
    scope: string,
    selector: string,
): string => {
    selector = selector.trim();

    if (!scope) return selector;
    if (!selector) return scope;

    if (selector.startsWith("::")) {
        return `${scope}${selector}`;
    }

    return `${scope} ${selector}`;
};

const findStyleRule = (
    sheet: any,
    fullSelector: string,
    scope: string,
    selector: string,
): number => {
    const rules = Array.from(sheet?.cssRules || []) as CSSRule[];

    const expected = fullSelector.trim();
    const requested = selector.trim();

    return rules.findIndex(rule => {
        if (!(rule instanceof CSSStyleRule)) {
            return false;
        }

        const actual = rule.selectorText?.trim?.() ?? "";

        // Основное строгое сравнение.
        if (actual === expected) {
            return true;
        }

        /*
         * Ограниченный fallback для CSSOM-сериализации.
         *
         * В отличие от обычного endsWith() проверяется также scope.
         * Поэтому запрос ".item" не захватит правило "#app .item",
         * если ожидаемый scope, например, равен ":root".
         */
        if (requested && actual.endsWith(requested)) {
            const actualScope = actual
                .slice(0, actual.length - requested.length)
                .trim();

            return actualScope === scope;
        }

        return false;
    });
};

//
export const getStyleRule = (
    selector: string,
    sheet?: any,
    layerName: string | null = "ux-query",
    basis: any = null,
) => {
    /*
     * composed:true использовать здесь нельзя:
     * для элемента внутри ShadowRoot он вернёт Document,
     * и правило будет добавлено не в тот stylesheet.
     */
    const root =
        isShadowRoot(basis) || isDocument(basis)
            ? basis
            : basis?.getRootNode?.() ??
              (typeof document !== "undefined" ? document : null);

    const basisElement: Element | null =
        isElement(basis) ? basis : null;

    let scope = "";

    /*
     * Главное исключение:
     * явный ID имеет приоритет перед data-style-id.
     */
    if (basisElement?.id) {
        scope = `#${escapeCSSIdentifier(basisElement.id)}`;
    } else if (basisElement) {
        let styleId = basisElement.getAttribute("data-style-id");

        if (!styleId) {
            styleId = createStyleId();
            basisElement.setAttribute("data-style-id", styleId);
        }

        scope =
            `[data-style-id="${escapeCSSIdentifier(styleId)}"]`;
    } else if (isShadowRoot(root)) {
        scope = ":host";
    } else if (isDocument(root)) {
        scope = ":root";
    }

    let styleElement: HTMLStyleElement | null = null;

    if (isShadowRoot(root)) {
        styleElement =
            root.querySelector<HTMLStyleElement>(
                "style[data-ux-query]",
            );

        if (!styleElement && typeof document !== "undefined") {
            /*
             * createElement("style[data-ux-query]") некорректен:
             * createElement принимает имя тега, а не selector.
             */
            styleElement = document.createElement("style");
            styleElement.setAttribute("data-ux-query", "");
            root.appendChild(styleElement);
        }
    } else {
        styleElement = styleElementGlobal();
    }

    sheet ||= styleElement?.sheet;

    if (!sheet) {
        return undefined;
    }

    if (layerName) {
        return getStyleRule(
            selector,
            getStyleLayer(layerName, sheet),
            null,
            basis,
        );
    }

    const fullSelector = joinScopedSelector(scope, selector);

    let ruleId = findStyleRule(
        sheet,
        fullSelector,
        scope,
        selector,
    );

    if (ruleId === -1) {
        ruleId = sheet.insertRule(`${fullSelector} {}`);
    }

    return sheet.cssRules?.[ruleId] as CSSStyleRule | undefined;
};

/**
 * Замените реализацией получения вашего глобального <style>.
 * Нужна только для устранения конфликта имени локальной переменной
 * с существующим styleElement.
 */
function styleElementGlobal(): HTMLStyleElement | null {
    return styleElement ?? null;
}

//
export const promiseOrDirect = (promise: any|Promise<any>, cb: (...args: any[]) => any) => {
    if (typeof promise?.then == "function") { return promise?.then?.(cb); }
    return cb(promise);
}

//
const blobURLMapSymbol = Symbol.for("dom.ts@blobURLMap");
const blobURLMap = globalThis[blobURLMapSymbol] ??= new WeakMap<Blob | File, string | Promise<string>>();
const cacheMapSymbol = Symbol.for("dom.ts@cacheMap");
const cacheMap = globalThis[cacheMapSymbol] ??= new Map<string, string | Promise<string>>();
export { blobURLMap, cacheMap };
//
export const fetchAndCache = (url: string | Blob | File): any => {
    if (!url) return null;

    //
    if (cacheMap.has(url as string)) { return cacheMap.get(url as string); }

    //
    if (url instanceof Blob || (url as any) instanceof File) {
        if (blobURLMap.has(url as Blob | File)) { return blobURLMap.get(url as Blob | File); }
        const burl = URL.createObjectURL(url as Blob | File);
        blobURLMap.set(url as Blob | File, burl);
        cacheMap.set(burl as string, burl);
        return burl;
    }

    //
    if (URL.canParse(url as string) || url?.trim?.()?.startsWith?.("./")) {
        const promised = fetch(url?.replace?.("?url", "?raw"), {
            cache: "force-cache",
            mode: "same-origin",
            priority: "high",

        })?.then?.(async (res: Response) => {
            const blob = await res.blob();
            const burl = URL.createObjectURL(blob);
            blobURLMap.set(blob as Blob | File, burl);
            cacheMap.set(url as string, burl);
            cacheMap.set(burl as string, burl);
            return burl;
        });

        //
        cacheMap.set(url as string, promised as Promise<string>);
        return promised;
    }

    //
    if (typeof url == "string") {
        const blob = new Blob([url], { type: "text/css" });
        const burl = URL.createObjectURL(blob);
        blobURLMap.set(blob as Blob | File, burl);
        //cacheMap.set(url as string, burl);
        cacheMap.set(burl as string, burl);
        return burl;
    }

    //
    return url as string;
}

//
const cacheContentMap = new Map<string, string | Promise<string>>();
const cacheBlobContentMap = new WeakMap<Blob | File, string | Promise<string>>();
export const fetchAsInline = (url: string | Blob | File): Promise<string>|string => {
    if (!url) return "";

    //
    if (cacheContentMap.has(url as string)) { return cacheContentMap.get(url as string) ?? ""; }

    //
    if (url instanceof Blob || (url as any) instanceof File) {
        if (cacheBlobContentMap.has(url as Blob | File)) { return cacheBlobContentMap.get(url as Blob | File) ?? ""; }

        //
        const promised = (url as any)?.text?.()?.then?.(text => {
            cacheBlobContentMap.set(url as Blob | File, text);
            return text;
        });
        cacheBlobContentMap.set(url as Blob | File, promised);
        return promised;
    }

    //
    if (URL.canParse(url as string) || url?.trim?.()?.startsWith?.("./")) {
        const promised = fetch(url?.replace?.("?url", "?raw"), {
            cache: "force-cache",
            mode: "same-origin",
            priority: "high",

        })?.then?.(async (res: Response) => {
            const text = await res.text();
            cacheContentMap.set(url as string, text);
            return text;
        });
        cacheContentMap.set(url as string, promised);
        return promised;
    }

    //
    if (typeof url == "string") {
        cacheContentMap.set(url as string, url);
        return url;
    }

    //
    return url as string;
}

//
const adoptedSelectorMapSymbol = Symbol.for("dom.ts@adoptedSelectorMap");
const adoptedSelectorMap = globalThis[adoptedSelectorMapSymbol] ??= new Map<string, CSSStyleSheet>();
const adoptedShadowSelectorMapSymbol = Symbol.for("dom.ts@adoptedShadowSelectorMap");
const adoptedShadowSelectorMap = globalThis[adoptedShadowSelectorMapSymbol] ??= new WeakMap<ShadowRoot, Map<string, CSSStyleSheet>>();
const adoptedLayerMapSymbol = Symbol.for("dom.ts@adoptedLayerMap");
const adoptedLayerMap = globalThis[adoptedLayerMapSymbol] ??= new Map<string, CSSLayerBlockRule>();
const adoptedShadowLayerMapSymbol = Symbol.for("dom.ts@adoptedShadowLayerMap");
const adoptedShadowLayerMap = globalThis[adoptedShadowLayerMapSymbol] ??= new WeakMap<ShadowRoot, Map<string, CSSLayerBlockRule>>();
export { adoptedSelectorMap, adoptedShadowSelectorMap, adoptedLayerMap, adoptedShadowLayerMap };

//
export const getAdoptedStyleRule = (selector: string, layerName: string | null = "ux-query", basis: any = null) => {
    if (!selector) return null;
    if (!supportsConstructableStylesheet()) return null;

    const root = basis instanceof ShadowRoot ? basis : (basis?.getRootNode ? basis.getRootNode({ composed: true }) : null);
    const isShadowRoot = root instanceof ShadowRoot;
    const targetAdoptedSheets = isShadowRoot ? root.adoptedStyleSheets : (typeof document != "undefined" ? document.adoptedStyleSheets : null);

    if (!targetAdoptedSheets) return null;

    const selectorKey = `${layerName || ""}:${selector}`;
    let sheet: CSSStyleSheet | undefined;

    if (isShadowRoot) {
        let shadowMap = adoptedShadowSelectorMap.get(root);
        if (!shadowMap) {
            shadowMap = new Map();
            adoptedShadowSelectorMap.set(root, shadowMap);
        }
        sheet = shadowMap.get(selectorKey);

        if (!sheet) {
            sheet = new CSSStyleSheet();
            shadowMap.set(selectorKey, sheet);

            if (!targetAdoptedSheets.includes(sheet)) {
                targetAdoptedSheets.push(sheet);
            }
        }
    } else {
        sheet = adoptedSelectorMap.get(selectorKey);

        if (!sheet) {
            sheet = new CSSStyleSheet();
            adoptedSelectorMap.set(selectorKey, sheet);

            if (!targetAdoptedSheets.includes(sheet)) {
                targetAdoptedSheets.push(sheet);
            }
        }
    }

    if (layerName) {
        let layerRule: CSSLayerBlockRule | undefined;

        if (isShadowRoot) {
            let shadowLayerMap = adoptedShadowLayerMap.get(root);
            if (!shadowLayerMap) {
                shadowLayerMap = new Map();
                adoptedShadowLayerMap.set(root, shadowLayerMap);
            }
            layerRule = shadowLayerMap.get(layerName);
        } else {
            layerRule = adoptedLayerMap.get(layerName);
        }

        if (!layerRule) {
            layerRule = getOrCreateLayerRule(sheet, layerName);
            if (layerRule) {
                if (isShadowRoot) {
                    let shadowLayerMap = adoptedShadowLayerMap.get(root);
                    if (!shadowLayerMap) {
                        shadowLayerMap = new Map();
                        adoptedShadowLayerMap.set(root, shadowLayerMap);
                    }
                    shadowLayerMap.set(layerName, layerRule);
                } else {
                    adoptedLayerMap.set(layerName, layerRule);
                }
            }
        }

        if (layerRule) {
            const layerRules = Array.from(layerRule.cssRules || []);
            let layerRuleIndex = layerRules.findIndex((r) =>
                r instanceof CSSStyleRule && r.selectorText?.trim?.() === selector?.trim?.()
            );
            if (layerRuleIndex === -1) {
                try {
                    layerRuleIndex = layerRule.insertRule(`${selector} {}`, layerRule.cssRules.length);
                } catch (e) {
                    return null;
                }
            }
            return layerRule.cssRules[layerRuleIndex] as CSSStyleRule;
        }
    }

    const rules = Array.from(sheet.cssRules || []);
    let ruleIndex = rules.findIndex((rule) =>
        rule instanceof CSSStyleRule && rule.selectorText?.trim?.() === selector?.trim?.()
    );

    if (ruleIndex === -1) {
        try {
            ruleIndex = sheet.insertRule(`${selector} {}`, sheet.cssRules.length);
        } catch (e) {
            return null;
        }
    }

    const rule = sheet.cssRules[ruleIndex];
    if (rule instanceof CSSStyleRule) {
        return rule;
    }

    return null;
};

//
