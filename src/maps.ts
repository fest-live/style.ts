/*
 * Filename: maps.ts
 * FullPath: modules/projects/style.ts/src/maps.ts
 * FIND:style-maps
 * TAG:style-lib,style-maps
 * WHY: One home for style-lib Map / Set / WeakMap / WeakSet caches.
 * INVARIANT: keep Symbol.for keys — HMR and fest copies share the same bags.
 * INVARIANT: do not allocate a second cache for the same key in cssom/sheets/baker/component.
 */
import type { BakedCacheEntry, BakedStyleSheet } from "./types";

const shared = <T>(key: string, create: () => T): T =>
    ((globalThis as any)[Symbol.for(key)] ??= create()) as T;

// --- cssom fetch / blob ---
export const blobURLMap = shared(
    "dom.ts@blobURLMap",
    () => new WeakMap<Blob | File, string | Promise<string>>(),
);
export const cacheMap = shared(
    "dom.ts@cacheMap",
    () => new Map<string, string | Promise<string>>(),
);
export const cacheContentMap = shared(
    "dom.ts@cacheContentMap",
    () => new Map<string, string | Promise<string>>(),
);
export const cacheBlobContentMap = shared(
    "dom.ts@cacheBlobContentMap",
    () => new WeakMap<Blob | File, string | Promise<string>>(),
);

// --- cssom adopted selector / layer ---
export const adoptedSelectorMap = shared(
    "dom.ts@adoptedSelectorMap",
    () => new Map<string, CSSStyleSheet>(),
);
export const adoptedShadowSelectorMap = shared(
    "dom.ts@adoptedShadowSelectorMap",
    () => new WeakMap<ShadowRoot, Map<string, CSSStyleSheet>>(),
);
export const adoptedLayerMap = shared(
    "dom.ts@adoptedLayerMap",
    () => new Map<string, CSSLayerBlockRule>(),
);
export const adoptedShadowLayerMap = shared(
    "dom.ts@adoptedShadowLayerMap",
    () => new WeakMap<ShadowRoot, Map<string, CSSLayerBlockRule>>(),
);

// --- sheets adopted ---
export const adoptedMap = shared(
    "dom.ts@adoptedMap",
    () => new Map<string, CSSStyleSheet>(),
);
export const adoptedBlobMap = shared(
    "dom.ts@adoptedBlobMap",
    () => new WeakMap<Blob | File, CSSStyleSheet>(),
);
export const adoptedAppliedText = shared(
    "dom.ts@adoptedAppliedText",
    () => new WeakMap<CSSStyleSheet, string>(),
);
export const adoptedFilled = shared(
    "dom.ts@adoptedFilled",
    () => new WeakSet<CSSStyleSheet>(),
);
export const layerCounter = shared(
    "dom.ts@layerCounter",
    () => 0,
);

// --- style-tree ---
export const styleTreeHooks: Set<(el: Element, reason: string) => void> = shared(
    "dom.ts@styleTreeHooks",
    () => new Set<(el: Element, reason: string) => void>(),
);
export const styleTreeObserved = shared(
    "dom.ts@styleTreeObserved",
    () => new WeakSet<object>(),
);
export const styleTreeRoots = shared(
    "dom.ts@styleTreeRoots",
    () => new Set<any>(),
);

// --- baker ---
export const bakedStyles = shared(
    "style-lib@bakedStyle",
    () => new WeakMap<HTMLElement, BakedStyleSheet>(),
);
export const bakedLive = shared(
    "style-lib@bakedLive",
    () => new Set<HTMLElement>(),
);
export const bakedCache = shared(
    "style-lib@bakedCache",
    () => new Map<string, BakedCacheEntry>(),
);
export const rebakeBatch = shared(
    "style-lib@rebakeBatch",
    () => new Set<HTMLElement>(),
);
/** Screen-bake extras (rows / fields) keyed by the view root. */
export const bakedFollowers = shared(
    "style-lib@bakedFollowers",
    () => new WeakMap<HTMLElement, Set<HTMLElement>>(),
);

// --- GLit host CSS ---
export const adoptedStyleSheetsCache = shared(
    "lur.e@adoptedStyleSheetsCache",
    () => new WeakMap<object, CSSStyleSheet[]>(),
);
export const styleCache = shared(
    "lur.e@styleCache",
    () => new Map(),
);
export const styleElementCache = shared(
    "lur.e@styleElementCache",
    () => new WeakMap(),
);
export const styleFlushPending = shared(
    "style-lib@styleFlushPending",
    () => new WeakSet<Element>(),
);

// --- Styles @property ---
export const registeredProperties = shared(
    "style-lib@registeredProperties",
    () => new Set<string>(),
);

// --- CSSOM animation keyframes ---
export const animKeyframeRefs = shared(
    "style.ts@animKeyframeRefs",
    () => new Map<string, {
        name: string;
        count: number;
        keyframesRule: any;
        hosts: Set<any>;
        hostCounts: Map<any, number>;
    }>(),
);
