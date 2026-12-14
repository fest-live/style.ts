import type { BakeCategory, BakedStyleSheet, BakeOptions } from "./types";
export declare const bakeThemeFingerprint: (root?: Element | null | undefined, el?: Element | null) => string;
export declare const collectBakedDeclarations: (cs: CSSStyleDeclaration, categories: readonly BakeCategory[]) => Map<string, string>;
export declare const buildBakedCssText: (selector: string, declarations: Map<string, string> | Iterable<readonly [string, string]>, layer?: string, media?: string | false) => string;
/** View host plus closest window / modal chrome. */
export declare const collectBakeScreenHosts: (root: HTMLElement | null | undefined) => HTMLElement[];
export type BakeAlsoHit = {
    el: HTMLElement;
    selector: string;
};
export declare const bakeAlsoQueriesFor: (root: HTMLElement | null | undefined) => readonly string[];
/**
 * One sample per query. Same tree as `root` → scope under the view selector;
 * nested shadow (explorer rows) → write the query as-is into that shadow sheet.
 */
export declare const collectBakeAlsoHosts: (root: HTMLElement | null | undefined, queries?: readonly string[], pierceShadow?: boolean) => BakeAlsoHit[];
export declare const invalidateBakedStyles: (reason?: string) => void;
/**
 * Bake computed styles for `el` into `@layer ux-baked` scoped by `#id` or `data-style-id`.
 */
export declare const bakeComputedStyle: (el: HTMLElement | null | undefined, options?: BakeOptions) => BakedStyleSheet | null;
export declare const unbakeComputedStyle: (el: HTMLElement | null | undefined, keepCache?: boolean) => void;
export declare const rebakeComputedStyle: (el: HTMLElement | null | undefined, options?: BakeOptions) => BakedStyleSheet | null;
export declare const getBakedStyle: (el: HTMLElement | null | undefined) => BakedStyleSheet | undefined;
/**
 * Bake tokens + colors for a view host (and closest window / modal) under `@media screen`.
 * WHY: explorer / markdown keep `color-mix` / `light-dark` for print; screen uses the snapshot.
 * INVARIANT: rows / fields are one sample → class selector, not a sheet per item.
 */
export declare const bakeScreenColors: (root: HTMLElement | null | undefined, options?: BakeOptions) => BakedStyleSheet[];
export declare const unbakeScreenColors: (root: HTMLElement | null | undefined, keepCache?: boolean) => void;
export declare const scheduleBakeScreenColors: (root: HTMLElement | null | undefined, options?: BakeOptions) => void;
//# sourceMappingURL=baker.d.ts.map