/*
 * Filename: cssom.ts
 * FullPath: modules/projects/style.ts/src/cssom.ts
 * FIND:style-lib
 * TAG:style-lib,adopted-sheets
 * WHY: Document/shadow CSSOM helpers. `@layer` text/CSSOM lives in `./layers`.
 */
import { setStyleRule } from "./sheets";
import { cssImportWithLayer, getOrCreateLayerRule } from "./layers";
import {
    findImportRule,
    getImportRuleLayerName,
    getImportRuleStyleSheet,
    insertImportRuleAfterPrologue,
    listImportRules,
} from "./imports";
import {
    adoptedLayerMap,
    adoptedSelectorMap,
    adoptedShadowLayerMap,
    adoptedShadowSelectorMap,
    blobURLMap,
    cacheBlobContentMap,
    cacheContentMap,
    cacheMap,
} from "./maps";
import type { StyleTuple } from "./types";
import {
    createStyleId,
    escapeCSSIdentifier,
    isCssElement,
    isDocument,
    isShadowRoot,
    supportsConstructableStylesheet,
} from "./utils";
import { OWNER } from "./constants";

const styleElement = typeof document != "undefined" ? document?.createElement?.("style") : null;

if (styleElement) {
    document.querySelector("head")?.appendChild?.(styleElement);
    styleElement.dataset.owner = OWNER;
}

export const setStyleURL   = (base: [any, any], url: string, layer: string = "")=>{ base[0][base[1]] = (base[1] == "innerHTML") ? cssImportWithLayer(url, layer) : url; };
export const setStyleRules = (classes: StyleTuple[]) => { return classes?.map?.((args) => setStyleRule(...args)); };
export const getStyleLayer = (layerName: string, sheet?: any)=>{
    sheet ||= styleElement?.sheet;
    return getOrCreateLayerRule(sheet, layerName);
};

/**
 * CSSOM: the imported stylesheet behind an `@import` in a sheet.
 * WHY: `setStyleURL` writes `@import url(...)` into a `<style>` element — the
 * imported CSS lands in a separate CSSStyleSheet reachable only through
 * CSSImportRule.styleSheet.
 */
export const getImportedStyleSheet = (
    href: string,
    sheet?: any,
): CSSStyleSheet | null => {
    sheet ||= styleElement?.sheet;
    const rule = findImportRule(sheet, href);
    return getImportRuleStyleSheet(rule);
};

/**
 * CSSOM: the layer an `@import` in a sheet belongs to.
 * WHY: `@import url(...) layer(name)` puts the imported sheet inside a cascade
 * layer — the layer name is needed to reason about cascade order.
 */
export const getImportedLayerName = (
    href: string,
    sheet?: any,
): string | null => {
    sheet ||= styleElement?.sheet;
    return getImportRuleLayerName(findImportRule(sheet, href));
};

/** CSSOM: every `@import` rule of a sheet. */
export const getStyleImports = (sheet?: any): CSSImportRule[] => {
    sheet ||= styleElement?.sheet;
    return listImportRules(sheet);
};

/**
 * CSSOM: add an `@import` to a sheet at a legal position (after `@charset` /
 * `@layer` statements). Returns the created rule, or undefined when the sheet
 * already contains rules that must stay above imports.
 */
export const addStyleImport = (
    href: string,
    layer: string = "",
    sheet?: any,
): CSSImportRule | undefined => {
    sheet ||= styleElement?.sheet;
    return insertImportRuleAfterPrologue(sheet, href, layer);
};




/**
 * INVARIANT: `#id` wins over `data-style-id` (same as getStyleRule / baker).
 * Missing `data-style-id` is assigned once and reused.
 */
export const ensureStyleScopeSelector = (element: Element): string => {
    if (element.id) return `#${escapeCSSIdentifier(element.id)}`;
    let styleId = element.getAttribute("data-style-id");
    if (!styleId) {
        styleId = createStyleId();
        element.setAttribute("data-style-id", styleId);
    }
    return `[data-style-id="${escapeCSSIdentifier(styleId)}"]`;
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
        isCssElement(basis) ? basis : null;

    let scope = "";

    if (basisElement) {
        scope = ensureStyleScopeSelector(basisElement);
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

export const getAdoptedStyleRule = (selector: string, layerName: string | null = "ux-query", basis: any = null) => {
    if (!selector) return null;
    if (!supportsConstructableStylesheet()) return null;

    const root = isShadowRoot(basis) ? basis : (basis?.getRootNode ? basis.getRootNode({ composed: true }) : null);
    const inShadow = isShadowRoot(root);
    const targetAdoptedSheets = inShadow ? root.adoptedStyleSheets : (typeof document != "undefined" ? document.adoptedStyleSheets : null);

    if (!targetAdoptedSheets) return null;

    const selectorKey = `${layerName || ""}:${selector}`;
    let sheet: CSSStyleSheet | undefined;

    if (inShadow) {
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

        if (inShadow) {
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
                if (inShadow) {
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
