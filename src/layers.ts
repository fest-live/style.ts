/*
 * Filename: layers.ts
 * FullPath: modules/projects/style.ts/src/layers.ts
 * FIND:css-layers
 * TAG:style-lib,css-layers,veela-layers
 * WHY: One CSS `@layer` text + CSSOM helper. Do not stringify `@layer` in lure/views.
 * INVARIANT: veela `_layers.scss` stays the compiled-SCSS prelude (veela is level 1).
 *            This module is the JS SoT for the same names and for runtime wrap/unwrap.
 */

import { LAYER_OPEN, UX_HOST_LAYERS, VEELA_CASCADE_LAYERS } from "./constants";
import { cssEmptyLayerRule, isGroupingRule, isLayerBlockRule, isLayerStatementRule, stripCssPreamble } from "./utils";

/**
 * `@layer a, b, c;` — first-seen order, empty groups skipped.
 */
export const cssLayerOrder = (
    ...groups: Array<string | readonly string[] | null | undefined>
): string => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const group of groups) {
        if (group == null) continue;
        const list = typeof group === "string" ? [group] : group;
        for (const raw of list) {
            const name = String(raw || "").trim();
            if (!name || seen.has(name)) continue;
            seen.add(name);
            names.push(name);
        }
    }
    return names.length ? `@layer ${names.join(", ")};` : "";
};

export const veelaCascadeOrder = (): string => cssLayerOrder(VEELA_CASCADE_LAYERS);

export const makeHostLayerOrder = (extra?: readonly string[] | null): string =>
    cssLayerOrder(UX_HOST_LAYERS, extra);

export const cssLayerBlock = (layerName: string, cssText: string): string => {
    const body = (cssText || "").trim();
    if (!layerName || !body) return "";
    return `@layer ${layerName} {\n${body}\n}`;
};

/** Compact wrap for adopted-sheet cache keys (preserves empty source text). */
export const wrapCssLayer = (
    cssText: string,
    layerName: string | null | undefined,
): string => (layerName ? `@layer ${layerName} { ${cssText} }` : cssText);

export const normalizeCssForLayer = (layerName: string, cssText: string): string => {
    const trimmed = (cssText || "").trim();
    if (!trimmed) return "";
    if (/^@layer\b/.test(trimmed)) return trimmed;
    return cssLayerBlock(layerName, trimmed);
};

const unwrapOuterLayerBlock = (css: string, expectedName?: string): string | null => {
    const match = css.match(LAYER_OPEN);
    if (!match) return null;
    if (expectedName && match[1] !== expectedName) return null;
    const open = match[0].lastIndexOf("{");
    let depth = 0;
    for (let i = open; i < css.length; i++) {
        const ch = css[i];
        if (ch === "{") depth++;
        else if (ch === "}") {
            depth--;
            if (depth === 0) {
                const rest = css.slice(i + 1).trim();
                if (rest) return null;
                return css.slice(open + 1, i).trim();
            }
        }
    }
    return null;
};

/**
 * WHY: inlined `@layer` loses to unlayered shell CSS in Capacitor / ui-window hosts.
 * Unwrap only when the whole remaining sheet is one named block.
 */
export const unwrapCssLayer = (cssText: string, layerName?: string): string => {
    const stripped = stripCssPreamble(cssText);
    return unwrapOuterLayerBlock(stripped, layerName) ?? stripped;
};

export const cssImportWithLayer = (url: string, layer: string = ""): string =>
    `@import url("${url}") ${layer && typeof layer === "string" ? `layer(${layer})` : ""};`;

export const UX_PRELOAD_HOST_CSS = cssLayerBlock(
    "ux-preload",
    ":host { box-sizing: border-box; }",
);

/** CSSOM: find or `insertRule` an empty `@layer name {}`. */
export const getOrCreateLayerRule = (
    sheet: any,
    layerName: string,
): CSSLayerBlockRule | undefined => {
    if (!sheet || !layerName) return undefined;

    const rules = Array.from(sheet.cssRules || []) as CSSRule[];
    const existing = rules.find((rule): rule is CSSLayerBlockRule =>
        isLayerBlockRule(rule) && rule.name === layerName
    );
    if (existing) return existing;

    try {
        const ruleIndex = sheet.insertRule(cssEmptyLayerRule(layerName), rules.length);
        const created = sheet.cssRules?.[ruleIndex];
        return isLayerBlockRule(created) ? created : undefined;
    } catch {
        return undefined;
    }
};

/**
 * CSSOM: every `@layer` block rule of a sheet, in cascade order.
 * COMPAT: `CSSLayerBlockRule` is absent in older WebViews — fall back to the
 * `name` + `cssRules` shape so `@layer` stays introspectable there too.
 */
export const listLayerRules = (
    sheet: CSSStyleSheet | any,
): CSSLayerBlockRule[] => {
    const rules = Array.from(sheet?.cssRules || []) as CSSRule[];
    return rules.filter((rule): rule is CSSLayerBlockRule => {
        if (isLayerBlockRule(rule)) return true;
        if (isGroupingRule(rule)) return false;
        return (
            typeof (rule as any)?.name === "string" &&
            typeof (rule as any)?.cssRules !== "undefined"
        );
    }) as CSSLayerBlockRule[];
};

/** CSSOM: layer names declared by `@layer a, b;` statements (order only). */
export const listLayerStatementNames = (
    sheet: CSSStyleSheet | any,
): string[] => {
    const rules = Array.from(sheet?.cssRules || []) as CSSRule[];
    const names: string[] = [];
    for (const rule of rules) {
        if (!isLayerStatementRule(rule)) continue;
        const raw = String((rule as any)?.nameList || (rule as any)?.nameText || "");
        for (const part of raw.split(",")) {
            const name = part.trim();
            if (name && !names.includes(name)) names.push(name);
        }
    }
    return names;
};

/**
 * CSSOM: the `@layer` block rule of `layerName`, creating it when missing.
 *
 * INVARIANT: the layer block is appended at the END of the sheet, so an existing
 * layer keeps its cascade position — appending is the only order-preserving
 * operation `insertRule` offers for a fresh group.
 */
export const ensureLayerRule = (
    sheet: CSSStyleSheet | any,
    layerName: string,
): CSSLayerBlockRule | undefined => getOrCreateLayerRule(sheet, layerName);

/**
 * CSSOM: insert a rule INTO a layer block (CSSGroupingRule.insertRule).
 *
 * @param layerName - target `@layer` block
 * @param cssText   - full rule text, e.g. `.item { color: red }`
 */
export const insertRuleIntoLayer = (
    sheet: CSSStyleSheet | any,
    layerName: string,
    cssText: string,
): CSSRule | undefined => {
    const layer = ensureLayerRule(sheet, layerName);
    if (!layer) return undefined;
    const text = String(cssText || "").trim();
    if (!text) return undefined;
    try {
        const index = layer.insertRule(text, layer.cssRules.length);
        return layer.cssRules?.[index];
    } catch {
        return undefined;
    }
};

/** CSSOM: remove a rule from a layer block by index. */
export const deleteRuleFromLayer = (
    sheet: CSSStyleSheet | any,
    layerName: string,
    index: number,
): boolean => {
    const layer = ensureLayerRule(sheet, layerName);
    if (!layer) return false;
    if (!Number.isInteger(index) || index < 0 || index >= layer.cssRules.length) return false;
    try {
        layer.deleteRule(index);
        return true;
    } catch {
        return false;
    }
};

/**
 * CSSOM: find a style rule inside a layer block by selector.
 * COMPAT: `CSSStyleRule` may be missing — match on `selectorText` instead.
 */
export const findStyleRuleInLayer = (
    sheet: CSSStyleSheet | any,
    layerName: string,
    selector: string,
): CSSStyleRule | undefined => {
    const layer = ensureLayerRule(sheet, layerName);
    if (!layer) return undefined;
    const wanted = String(selector || "").trim();
    if (!wanted) return undefined;
    const rules = Array.from(layer.cssRules || []) as CSSRule[];
    return rules.find(
        (rule) => String((rule as CSSStyleRule)?.selectorText || "").trim() === wanted,
    ) as CSSStyleRule | undefined;
};
