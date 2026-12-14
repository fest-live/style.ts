export declare const setStyleInRule: (selector: string, name: string, value: any) => HTMLElement | null | undefined;
export declare const setStyleRule: (selector: string, sheet: object) => any;
export declare const loadStyleSheet: (inline: string | File | Blob, base?: [any, any], layer?: string, integrity?: string | Promise<string>) => any;
export declare const loadBlobStyle: (inline: string) => HTMLLinkElement | null;
export declare const loadInlineStyle: (inline: string, rootElement?: any, layer?: string) => HTMLStyleElement | null;
export declare const setProperty: (target: any, name: any, value: any, importance?: string) => HTMLElement | null | undefined;
export declare const preloadStyle: (styles: string) => CSSStyleSheet | null;
/** INVARIANT: cache hits must refill emptied constructable sheets from the source CSS.
 * FIND:adopted-sheets */
export declare const cssTextForAdoptedSheet: (sheet: CSSStyleSheet | null | undefined) => string | null;
export declare const ensureAdoptedSheetContent: (sheet: CSSStyleSheet | null | undefined, cssText?: string | null) => boolean;
export declare const loadAsAdopted: (styles: string | Blob | File, layerName?: string | null) => CSSStyleSheet | null;
export declare const notifyStyleTreeHosts: (hosts: Iterable<any>, reason?: string) => void;
export declare const registerStyleTreeHook: (fn: (el: Element, reason: string) => void) => void;
/**
 * WHY: hosts often enter via innerHTML / H`` / upgrade after first connectedCallback;
 * childList + theme attrs must re-apply CSS without waiting for resume.
 * FIND:style-tree
 */
export declare const observeStyleTree: (root: any) => any;
/** WHY: Android WebView pause can empty constructable `cssRules`; restore the last applied text. */
export declare const rehydrateConstructableSheets: () => void;
export declare const removeAdopted: (sheet: CSSStyleSheet | string | null | undefined) => boolean;
export declare const getTransform: (el: any) => any;
export declare const getTransformOrigin: (el: any) => DOMPoint;
export declare const getPropertyValue: (src: any, name: any) => any;
export declare const getElementZoom: (element: Element) => number;
export declare const getPxValue: (element: any, name: any) => any;
export declare const getPadding: (src: any, axis: any) => any;
//# sourceMappingURL=sheets.d.ts.map