import type { BakedCacheEntry, BakedStyleSheet } from "./types";
export declare const blobURLMap: WeakMap<Blob | File, string | Promise<string>>;
export declare const cacheMap: Map<string, string | Promise<string>>;
export declare const cacheContentMap: Map<string, string | Promise<string>>;
export declare const cacheBlobContentMap: WeakMap<Blob | File, string | Promise<string>>;
export declare const adoptedSelectorMap: Map<string, CSSStyleSheet>;
export declare const adoptedShadowSelectorMap: WeakMap<ShadowRoot, Map<string, CSSStyleSheet>>;
export declare const adoptedLayerMap: Map<string, CSSLayerBlockRule>;
export declare const adoptedShadowLayerMap: WeakMap<ShadowRoot, Map<string, CSSLayerBlockRule>>;
export declare const adoptedMap: Map<string, CSSStyleSheet>;
export declare const adoptedBlobMap: WeakMap<Blob | File, CSSStyleSheet>;
export declare const adoptedAppliedText: WeakMap<CSSStyleSheet, string>;
export declare const adoptedFilled: WeakSet<CSSStyleSheet>;
export declare const layerCounter: number;
export declare const styleTreeHooks: Set<(el: Element, reason: string) => void>;
export declare const styleTreeObserved: WeakSet<object>;
export declare const styleTreeRoots: Set<any>;
export declare const bakedStyles: WeakMap<HTMLElement, BakedStyleSheet>;
export declare const bakedLive: Set<HTMLElement>;
export declare const bakedCache: Map<string, BakedCacheEntry>;
export declare const rebakeBatch: Set<HTMLElement>;
/** Screen-bake extras (rows / fields) keyed by the view root. */
export declare const bakedFollowers: WeakMap<HTMLElement, Set<HTMLElement>>;
export declare const adoptedStyleSheetsCache: WeakMap<object, CSSStyleSheet[]>;
export declare const styleCache: Map<any, any>;
export declare const styleElementCache: WeakMap<WeakKey, any>;
export declare const styleFlushPending: WeakSet<Element>;
export declare const registeredProperties: Set<string>;
export declare const animKeyframeRefs: Map<string, {
    name: string;
    count: number;
    keyframesRule: any;
    hosts: Set<any>;
    hostCounts: Map<any, number>;
}>;
//# sourceMappingURL=maps.d.ts.map