export declare const addAdoptedSheetToElement: (bTo: any, sheet: CSSStyleSheet) => void;
/** WHY: Capacitor WebView drops `shadowRoot.adoptedStyleSheets` or empties cssRules; cache + source text restore them. */
export declare const rehydrateAdoptedStyleSheets: (root?: ParentNode | Document | null) => void;
export declare const ensureHostStyles: (bTo: any) => void;
/** WHY: connect / childList / theme attrs often land in the same turn — one apply before paint. */
export declare const scheduleEnsureHostStyles: (bTo: any) => void;
export declare const loadCachedStyles: (bTo: any, src: any) => HTMLStyleElement | null;
//# sourceMappingURL=component.d.ts.map