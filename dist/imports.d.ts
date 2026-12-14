/**
 * CSSOM: read the imported stylesheet of a `@import` rule.
 *
 * `CSSImportRule.styleSheet` is the CSSStyleSheet the `@import` points at.
 * It is null until the imported resource has been fetched and parsed.
 *
 * COMPAT: `CSSImportRule` is missing in older WebViews — the `styleSheet`
 * property is probed structurally so the helper still works there.
 */
export declare const getImportRuleStyleSheet: (rule: CSSRule | undefined | null) => CSSStyleSheet | null;
/** CSSOM: every `@import` rule of a sheet, in source order. */
export declare const listImportRules: (sheet: CSSStyleSheet | any) => CSSImportRule[];
/** CSSOM: the `@import` rule whose href matches `href` (exact match). */
export declare const findImportRule: (sheet: CSSStyleSheet | any, href: string) => CSSImportRule | undefined;
/**
 * CSSOM: the layer name an `@import` rule belongs to (`layer(a.b)` → `a.b`).
 * Returns null for an unlayered import.
 */
export declare const getImportRuleLayerName: (rule: CSSImportRule | undefined | null) => string | null;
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
export declare const insertImportRule: (sheet: CSSStyleSheet | any, href: string, layerName?: string) => CSSImportRule | undefined;
/**
 * CSSOM: insert an `@import` rule before the first non-import rule.
 *
 * WHY: `@import` must come first, but a sheet may already open with
 * `@charset` or `@layer a, b;` statements, which are legal to precede it.
 * Inserting at index 0 in that case would invalidate the sheet.
 */
export declare const insertImportRuleAfterPrologue: (sheet: CSSStyleSheet | any, href: string, layerName?: string) => CSSImportRule | undefined;
/** CSSOM: remove an `@import` rule by index. */
export declare const deleteImportRule: (sheet: CSSStyleSheet | any, index: number) => boolean;
/**
 * CSSOM: the resolved stylesheet of an `@import`, once it has loaded.
 *
 * @returns the imported sheet, or null while it is still pending / failed.
 */
export declare const awaitImportRuleStyleSheet: (rule: CSSImportRule | undefined | null) => Promise<CSSStyleSheet | null>;
//# sourceMappingURL=imports.d.ts.map