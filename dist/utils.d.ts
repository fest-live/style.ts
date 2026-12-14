import type { AttachedUnit, Point, ScrollDrivenOptions, StyleBinding, ViewDrivenOptions } from "./types";
export declare const cssUnitFactoryName: (unit: string) => string;
export declare const cssUnitConstructorName: (unit: string) => string;
export declare const isCssLayerName: (name: string) => boolean;
export declare const cssEmptyLayerRule: (layerName: string) => string;
export declare const stripCssPreamble: (css: string) => string;
export declare const isLayerBlockRule: (rule: CSSRule | undefined) => rule is CSSLayerBlockRule;
/**
 * CSSOM `@import` rule probe.
 * COMPAT: `CSSImportRule` is missing in older WebViews and in non-browser DOM
 * implementations (SSR / Astro). Feature-detect the constructor, never assume it.
 */
export declare const isImportRule: (rule: CSSRule | undefined) => rule is CSSImportRule;
/**
 * CSSOM grouping rule probe (`@media`, `@supports`, `@layer`, `@container`, …).
 * COMPAT: `CSSGroupingRule` is not exposed everywhere — fall back to the shared
 * shape (`cssRules` collection + `insertRule` / `deleteRule`).
 */
export declare const isGroupingRule: (rule: CSSRule | undefined) => rule is CSSGroupingRule;
/** `@layer` statement rule (`@layer a, b;`) — declares order, owns no nested rules. */
export declare const isLayerStatementRule: (rule: CSSRule | undefined) => rule is CSSLayerStatementRule;
export declare const supportsConstructableStylesheet: () => boolean;
export declare const cssTextRequiresInlineStyleElement: (css: string) => boolean;
export declare const promiseOrDirect: (promise: any | Promise<any>, cb: (...args: any[]) => any) => any;
export declare const isShadowRoot: (value: any) => value is ShadowRoot;
export declare const isDocument: (value: any) => value is Document;
export declare const isCssElement: (value: any) => value is Element;
/** CSS.escape() with a per-code-point fallback that is safe for IDs. */
export declare const escapeCSSIdentifier: (value: string) => string;
export declare const createStyleId: () => string;
export declare const urlCanParse: (value: string) => boolean;
export declare const hash: (string: string | ArrayBuffer | Blob | File) => Promise<string>;
export declare const parseLength: (value: string, size: () => number) => number;
export declare const parseOrigin: (origin: string, element: Element) => Point;
export declare const parseTime: (v: number | string | undefined, fallback?: number) => number;
export declare const normalizeIterationCount: (count?: number) => number | "Infinity";
export declare const normalizeIterations: (n?: number) => number;
export declare const isScrollDriven: (t: any) => t is ScrollDrivenOptions;
export declare const isViewDriven: (t: any) => t is ViewDrivenOptions;
/** INVARIANT: hyphenated / shadowed hosts are the only nodes that own adopted CSS. */
export declare const isStyleHost: (node: any) => node is HTMLElement;
export declare const readSheetRuleCount: (sheet: CSSStyleSheet) => number | null;
export declare const isAdoptedSheetEmpty: (sheet: CSSStyleSheet | null | undefined) => boolean;
export declare const isColorToken: (name: string) => boolean;
export declare const isElementVisible: (el: HTMLElement) => boolean;
export declare const isStyleBinding: (styles: any) => styles is StyleBinding;
export declare const isEffectivelyEmptyStyleText: (cssText: string | null | undefined) => boolean;
export declare const pruneEmptyStyleAttribute: (element: HTMLElement | null | undefined) => void;
export declare const applyNormalizedInlineStyle: (element: HTMLElement, cssText: string) => void;
export declare const isNativeCSSStyleValue: (value: any) => boolean;
export declare const isReactiveStyleValue: (value: any) => boolean;
export declare const isStaticStyleInterpolation: (value: any) => boolean;
export declare const escapeRegExp: (value: string) => string;
export declare const containsMarker: (cssValue: string, marker: string) => boolean;
export declare const readAttachedCSSUnit: (text: string) => AttachedUnit | null;
export declare const getWindowConstructor: (win: any, name: string) => any;
export declare const createTypedUnitValue: (win: any, unit: string, value: number) => any;
export declare const isStyleValue: (val: any) => val is CSSStyleValue;
export declare const isUnitValue: (val: any) => val is CSSUnitValue;
/** First `querySelector` hit in `root`, then nested `shadowRoot`s. */
export declare const queryFirstDeep: (root: ParentNode | null | undefined, selector: string) => HTMLElement | null;
//# sourceMappingURL=utils.d.ts.map