/**
 * `@layer a, b, c;` — first-seen order, empty groups skipped.
 */
export declare const cssLayerOrder: (...groups: Array<string | readonly string[] | null | undefined>) => string;
export declare const veelaCascadeOrder: () => string;
export declare const makeHostLayerOrder: (extra?: readonly string[] | null) => string;
export declare const cssLayerBlock: (layerName: string, cssText: string) => string;
/** Compact wrap for adopted-sheet cache keys (preserves empty source text). */
export declare const wrapCssLayer: (cssText: string, layerName: string | null | undefined) => string;
export declare const normalizeCssForLayer: (layerName: string, cssText: string) => string;
/**
 * WHY: inlined `@layer` loses to unlayered shell CSS in Capacitor / ui-window hosts.
 * Unwrap only when the whole remaining sheet is one named block.
 */
export declare const unwrapCssLayer: (cssText: string, layerName?: string) => string;
export declare const cssImportWithLayer: (url: string, layer?: string) => string;
export declare const UX_PRELOAD_HOST_CSS: string;
/** CSSOM: find or `insertRule` an empty `@layer name {}`. */
export declare const getOrCreateLayerRule: (sheet: any, layerName: string) => CSSLayerBlockRule | undefined;
/**
 * CSSOM: every `@layer` block rule of a sheet, in cascade order.
 * COMPAT: `CSSLayerBlockRule` is absent in older WebViews — fall back to the
 * `name` + `cssRules` shape so `@layer` stays introspectable there too.
 */
export declare const listLayerRules: (sheet: CSSStyleSheet | any) => CSSLayerBlockRule[];
/** CSSOM: layer names declared by `@layer a, b;` statements (order only). */
export declare const listLayerStatementNames: (sheet: CSSStyleSheet | any) => string[];
/**
 * CSSOM: the `@layer` block rule of `layerName`, creating it when missing.
 *
 * INVARIANT: the layer block is appended at the END of the sheet, so an existing
 * layer keeps its cascade position — appending is the only order-preserving
 * operation `insertRule` offers for a fresh group.
 */
export declare const ensureLayerRule: (sheet: CSSStyleSheet | any, layerName: string) => CSSLayerBlockRule | undefined;
/**
 * CSSOM: insert a rule INTO a layer block (CSSGroupingRule.insertRule).
 *
 * @param layerName - target `@layer` block
 * @param cssText   - full rule text, e.g. `.item { color: red }`
 */
export declare const insertRuleIntoLayer: (sheet: CSSStyleSheet | any, layerName: string, cssText: string) => CSSRule | undefined;
/** CSSOM: remove a rule from a layer block by index. */
export declare const deleteRuleFromLayer: (sheet: CSSStyleSheet | any, layerName: string, index: number) => boolean;
/**
 * CSSOM: find a style rule inside a layer block by selector.
 * COMPAT: `CSSStyleRule` may be missing — match on `selectorText` instead.
 */
export declare const findStyleRuleInLayer: (sheet: CSSStyleSheet | any, layerName: string, selector: string) => CSSStyleRule | undefined;
//# sourceMappingURL=layers.d.ts.map