/**
 * Улучшенная версия с парсингом Typed OM выражений
 */
export declare const setStylePropertyTyped: (element?: HTMLElement | null, name?: string, value?: any, importance?: string) => HTMLElement | null | undefined;
export declare const setStylePropertyFallback: (element?: HTMLElement | null, name?: string, value?: any, importance?: string) => HTMLElement | null | undefined;
export declare const setStyleProperty: (element?: HTMLElement | null, name?: string, value?: any, importance?: string) => HTMLElement | null | undefined;
/** WHY: lives here so `/fest/style-lib.js` does not import Handler from `@fest-lib/dom`. */
export declare const handleStyleChange: (el?: HTMLElement | null, prop?: string, val?: any) => HTMLElement | null | undefined;
//# sourceMappingURL=property.d.ts.map