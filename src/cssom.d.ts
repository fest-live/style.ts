import type { StyleTuple } from "./types";
export declare const setStyleURL: (base: [any, any], url: string, layer?: string) => void;
export declare const setStyleRules: (classes: StyleTuple[]) => any[];
export declare const getStyleLayer: (layerName: string, sheet?: any) => CSSLayerBlockRule | undefined;
/**
 * CSSOM: the imported stylesheet behind an `@import` in a sheet.
 * WHY: `setStyleURL` writes `@import url(...)` into a `<style>` element — the
 * imported CSS lands in a separate CSSStyleSheet reachable only through
 * CSSImportRule.styleSheet.
 */
export declare const getImportedStyleSheet: (href: string, sheet?: any) => CSSStyleSheet | null;
/**
 * CSSOM: the layer an `@import` in a sheet belongs to.
 * WHY: `@import url(...) layer(name)` puts the imported sheet inside a cascade
 * layer — the layer name is needed to reason about cascade order.
 */
export declare const getImportedLayerName: (href: string, sheet?: any) => string | null;
/** CSSOM: every `@import` rule of a sheet. */
export declare const getStyleImports: (sheet?: any) => CSSImportRule[];
/**
 * CSSOM: add an `@import` to a sheet at a legal position (after `@charset` /
 * `@layer` statements). Returns the created rule, or undefined when the sheet
 * already contains rules that must stay above imports.
 */
export declare const addStyleImport: (href: string, layer?: string, sheet?: any) => CSSImportRule | undefined;
/**
 * INVARIANT: `#id` wins over `data-style-id` (same as getStyleRule / baker).
 * Missing `data-style-id` is assigned once and reused.
 */
export declare const ensureStyleScopeSelector: (element: Element) => string;
export declare const getStyleRule: (selector: string, sheet?: any, layerName?: string | null, basis?: any) => any;
export declare const fetchAndCache: (url: string | Blob | File) => any;
export declare const fetchAsInline: (url: string | Blob | File) => Promise<string> | string;
export declare const getAdoptedStyleRule: (selector: string, layerName?: string | null, basis?: any) => CSSStyleRule | null;
//# sourceMappingURL=cssom.d.ts.map