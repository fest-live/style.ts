/*
 * Filename: imports.ts
 * FullPath: modules/projects/style.ts/src/imports.ts
 * FIND:css-import-rule
 * TAG:style-lib,css-import-rule
 * WHY: CSSOM for `@import` — CSSImportRule.styleSheet + layer-aware import rules.
 * INVARIANT: `@import` must stay the FIRST rule of a sheet — insertion index 0.
 *            Do not stringify `@import` in lure/views; use these helpers.
 *
 * Reference:
 * - https://developer.mozilla.org/en-US/docs/Web/API/CSSImportRule/styleSheet
 * - https://chromestatus.com/feature/5123480866783232
 */
import { cssImportWithLayer } from "./layers";
import { isImportRule, isLayerStatementRule } from "./utils";

/**
 * CSSOM: read the imported stylesheet of a `@import` rule.
 *
 * `CSSImportRule.styleSheet` is the CSSStyleSheet the `@import` points at.
 * It is null until the imported resource has been fetched and parsed.
 *
 * COMPAT: `CSSImportRule` is missing in older WebViews — the `styleSheet`
 * property is probed structurally so the helper still works there.
 */
export const getImportRuleStyleSheet = (
    rule: CSSRule | undefined | null,
): CSSStyleSheet | null => {
    if (!rule) return null;
    const sheet = (rule as CSSImportRule)?.styleSheet;
    return sheet ?? null;
};

/** CSSOM: every `@import` rule of a sheet, in source order. */
export const listImportRules = (
    sheet: CSSStyleSheet | any,
): CSSImportRule[] => {
    const rules = Array.from(sheet?.cssRules || []) as CSSRule[];
    return rules.filter((rule): rule is CSSImportRule =>
        isImportRule(rule) ||
        (typeof (rule as any)?.href === "string" &&
            typeof (rule as any)?.styleSheet !== "undefined")
    ) as CSSImportRule[];
};

/** CSSOM: the `@import` rule whose href matches `href` (exact match). */
export const findImportRule = (
    sheet: CSSStyleSheet | any,
    href: string,
): CSSImportRule | undefined => {
    const wanted = String(href || "").trim();
    if (!wanted) return undefined;
    return listImportRules(sheet).find(
        (rule) => String(rule?.href || "").trim() === wanted,
    );
};

/**
 * CSSOM: the layer name an `@import` rule belongs to (`layer(a.b)` → `a.b`).
 * Returns null for an unlayered import.
 */
export const getImportRuleLayerName = (
    rule: CSSImportRule | undefined | null,
): string | null => {
    if (!rule) return null;
    const raw = (rule as any)?.layerName;
    if (raw == null) return null;
    const name = String(raw).trim();
    return name || null;
};

/**
 * CSSOM: insert an `@import` rule at the top of a sheet.
 *
 * INVARIANT: CSS requires `@import` to precede every other rule (except
 * `@charset` / `@layer` statements), so the rule is inserted at index 0.
 * A sheet that already has non-import rules rejects the insertion — the
 * helper then reports failure instead of silently producing a dead rule.
 *
 * @param layerName - optional cascade layer for the imported sheet
 */
export const insertImportRule = (
    sheet: CSSStyleSheet | any,
    href: string,
    layerName: string = "",
): CSSImportRule | undefined => {
    const url = String(href || "").trim();
    if (!sheet || !url) return undefined;
    const text = cssImportWithLayer(url, layerName);
    try {
        const index = sheet.insertRule(text, 0);
        const created = sheet.cssRules?.[index];
        return isImportRule(created) ? created : undefined;
    } catch {
        return undefined;
    }
};

/**
 * CSSOM: insert an `@import` rule before the first non-import rule.
 *
 * WHY: `@import` must come first, but a sheet may already open with
 * `@charset` or `@layer a, b;` statements, which are legal to precede it.
 * Inserting at index 0 in that case would invalidate the sheet.
 */
export const insertImportRuleAfterPrologue = (
    sheet: CSSStyleSheet | any,
    href: string,
    layerName: string = "",
): CSSImportRule | undefined => {
    const url = String(href || "").trim();
    if (!sheet || !url) return undefined;
    const rules = Array.from(sheet.cssRules || []) as CSSRule[];
    let index = 0;
    while (index < rules.length) {
        const rule = rules[index] as any;
        const type = Number(rule?.type);
        const text = String(rule?.cssText || "");
        /*
         * The prologue that may legally precede `@import`:
         * - `@charset` — CSSRule.CHARSET_RULE (2)
         * - `@layer a, b;` — a layer STATEMENT (no nested rules)
         *
         * COMPAT: the rule TYPE is not reliable across engines — jsdom reports
         * a layer statement as type 0 (UNKNOWN). The cssText is the only
         * dependable signal, so both are checked.
         */
        const isCharset = type === 2 || /^\s*@charset\b/i.test(text);
        // A layer STATEMENT owns no nested rules — `CSSLayerStatementRule` has
        // no `cssRules` at all, so its absence is what identifies it.
        const isLayerStatement =
            type === 1 ||
            isLayerStatementRule(rule) ||
            /^\s*@layer\b[^;{]*;\s*$/i.test(text);
        if (!isCharset && !isLayerStatement) break;
        index++;
    }
    try {
        const inserted = sheet.insertRule(cssImportWithLayer(url, layerName), index);
        const created = sheet.cssRules?.[inserted];
        return isImportRule(created) ? created : undefined;
    } catch {
        return undefined;
    }
};

/** CSSOM: remove an `@import` rule by index. */
export const deleteImportRule = (
    sheet: CSSStyleSheet | any,
    index: number,
): boolean => {
    if (!sheet) return false;
    if (!Number.isInteger(index) || index < 0 || index >= sheet.cssRules.length) return false;
    try {
        sheet.deleteRule(index);
        return true;
    } catch {
        return false;
    }
};

/**
 * CSSOM: the resolved stylesheet of an `@import`, once it has loaded.
 *
 * @returns the imported sheet, or null while it is still pending / failed.
 */
export const awaitImportRuleStyleSheet = async (
    rule: CSSImportRule | undefined | null,
): Promise<CSSStyleSheet | null> => {
    if (!rule) return null;
    // The imported sheet is populated asynchronously by the CSS loader.
    // There is no load event for it — poll briefly until `styleSheet` appears.
    for (let attempt = 0; attempt < 50; attempt++) {
        const sheet = getImportRuleStyleSheet(rule);
        if (sheet) return sheet;
        await new Promise((resolve) => setTimeout(resolve, 20));
    }
    return getImportRuleStyleSheet(rule);
};
