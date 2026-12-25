/*
 * Filename: types.ts
 * FullPath: modules/projects/style.ts/src/types.ts
 * FIND:style-types
 * TAG:style-lib,style-types
 * WHY: One TypeScript meta surface for style-lib. Runtime tables stay in constants.ts.
 * INVARIANT: do not redeclare these interfaces/types in Styles, property, Animate, baker.
 */
import {
    BAKE_CATEGORIES,
    CSS_DIMENSION_UNITS_LIST,
    UX_HOST_LAYERS,
    VEELA_CASCADE_LAYERS,
    VIEWER_RUNTIME_LAYERS,
} from "./constants";

export type CSSDimensionUnit = (typeof CSS_DIMENSION_UNITS_LIST)[number];

export type Cleanup = () => void;

export type StyleTuple = [selector: string, sheet: object];

export type Point = DOMPoint;

export type VeelaCascadeLayer = (typeof VEELA_CASCADE_LAYERS)[number];
export type UxHostLayer = (typeof UX_HOST_LAYERS)[number];
export type ViewerRuntimeLayer = (typeof VIEWER_RUNTIME_LAYERS)[number];

export type BakeCategory = (typeof BAKE_CATEGORIES)[number] | (string & {});

export type BakedStyleSheet = {
    sheet: CSSStyleSheet | null;
    styleEl: HTMLStyleElement | null;
    selector: string;
    categories: BakeCategory[];
    cssText: string;
    fingerprint: string;
    adopted: boolean;
    /** Class-level sample sheet stays adopted regardless of sample visibility. */
    pinned?: boolean;
    /** Root that actually adopted `sheet` — stays valid after `el` is detached/replaced. */
    adoptedRoot?: ShadowRoot | Document | null;
    cacheKey: string;
    media: string | false;
};

export type BakeOptions = {
    categories?: readonly BakeCategory[];
    layer?: string;
    cacheMs?: number;
    /** Wrap baked rules in `@media …`. `false` skips wrap. Default `"screen"`. */
    media?: string | false;
    /** Written selector. Default `#id` / `[data-style-id]`. Use a class for rows/fields. */
    selector?: string;
    /**
     * First match per query (light or pierced shadow). Written as that selector,
     * scoped to the view root when the sample lives in the same tree.
     */
    also?: readonly string[];
    /** Walk nested `shadowRoot` when resolving `also`. Default true for screen bake. */
    pierceShadow?: boolean;
    /**
     * Class-level sample sheet (rows/fields): keep adopted even when the sample
     * element scrolls out of view. Parking it on scroll would unstyle every peer.
     */
    pin?: boolean;
};

export type BakedCacheEntry = {
    cssText: string;
    fingerprint: string;
    categories: BakeCategory[];
    selector: string;
    expires: number;
    timer?: ReturnType<typeof setTimeout>;
};

export type TypedStyleSlot = {
    marker: string;
    value: any;
    multipliedByUnit?: string;
};

export type ReactiveStyleSlot = {
    marker: string;
    value: any;
    multipliedByUnit?: string;
};

export type AttachedUnit = {
    authored: string;
    normalized: string;
    length: number;
};

export type TypedOMLeaf = {
    slot: ReactiveStyleSlot;
    value: any;
};

export type MutableTypedLeaf = TypedOMLeaf & {
    /** Declaration this leaf participates in (for styleMap re-set after .value mutation). */
    property: string;
    /** Persistent Typed OM root previously passed to styleMap.set(property, root). */
    root: any;
};

export type NumericTreeResult = {
    root: any;
    leaves: TypedOMLeaf[];
};

export type InlineStyleTemplateParts = {
    strings: string[];
    values: any[];
};

export type StyleBinding = [
    apply: (element: HTMLElement) => Cleanup,
    properties: string[],
    variables: Map<string, any>,
];

export type InlineStyleAttributePlan =
    | {
        kind: "static";
        cssText: string;
    }
    | {
        kind: "direct";
        value: any;
    }
    | {
        kind: "template";
        binding: StyleBinding;
    };

export type NumericToken =
    | { kind: "number"; value: number; unit: string | null }
    | { kind: "variable"; marker: string }
    | { kind: "identifier"; value: string }
    | { kind: "symbol"; value: "+" | "-" | "*" | "/" | "(" | ")" | "," };

export type TimingFunction = string | ((progress: number) => number);

export type FillMode = "none" | "forwards" | "backwards" | "both";

export type PlaybackDirection = "normal" | "reverse" | "alternate" | "alternate-reverse";

export interface PropertyAnimation {
    /** Property name (camelCase or kebab-case) */
    property: string;
    /** Array of keyframe values */
    values: any[];
    /** Optional offset percentages (0.0 to 1.0). If omitted, evenly distributed. */
    offsets?: number[];
    /** Timing function per segment or global */
    easing?: TimingFunction | TimingFunction[];
    timeline?: AnimationTimeline;
    composite?: "replace" | "add" | "accumulate";
}

export interface AnimationKeyframes {
    properties: Map<string, PropertyAnimation>;
    offsets?: number[];
    timing?: TimingFunction[];
}

export interface AnimationOptions {
    keyframes?: AnimationKeyframes;
    properties?: Record<string, any> | Record<string, any>[] | string;
    offsets?: number[];
    /** Duration in milliseconds or CSS time string */
    duration?: number | string;
    /** Delay before animation starts */
    delay?: number | string;
    /** Iteration count (-1 for infinite) */
    iterationCount?: number;
    fillMode?: FillMode;
    direction?: PlaybackDirection;
    /** Global easing (overridden by property-specific easing) */
    easing?: TimingFunction;
    composite?: "replace" | "add" | "accumulate";
    timeline?: AnimationTimeline;
}

export interface ScrollDrivenOptions {
    kind: "scroll";
    /**
     * Источник скролла:
     * - "nearest" (default) — ближайший скроллируемый предок
     * - "root" — документ
     * - "self" — сам элемент
     * - Element | { value: Element } — конкретный скроллер (в т.ч. реактивный)
     */
    source?: "nearest" | "root" | "self" | Element | { value: any };
    axis?: "block" | "inline" | "x" | "y";
    /** animation-range: "0%" / "100px" / "contain 0%" и т.п. */
    rangeStart?: string;
    rangeEnd?: string;
}

export interface ViewDrivenOptions {
    kind: "view";
    /** Отслеживаемый subject; по умолчанию сам элемент. */
    subject?: Element | { value: any };
    axis?: "block" | "inline" | "x" | "y";
    inset?: string;
    /** "entry 0%", "cover 50%", "exit 100%"... */
    rangeStart?: string;
    rangeEnd?: string;
}

export type AnimatableTrigger =
    | "mount"
    | "hover"
    | "focus"
    | "click"
    | "visible"
    | "manual"
    | "show"
    | "hide"
    | "remove"
    | { value: any }
    | ScrollDrivenOptions
    | ViewDrivenOptions;

export type CssAnimationOptions = AnimationOptions & {
    trigger?: AnimatableTrigger;
    selector?: string;
    reverseOnExit?: boolean;
};

export interface AnimatableOptions {
    duration?: number | string;
    delay?: number | string;
    endDelay?: number;
    /** Проценты 0..1 для каждого шага (как percentageSteps). */
    offsets?: number[];
    /** Общий easing или easing per-segment. */
    easing?: string | string[];
    /** -1 => Infinity */
    iterations?: number;
    direction?: PlaybackDirection;
    fill?: FillMode;
    composite?: CompositeOperation;
    trigger?: AnimatableTrigger;
    /** Для trigger:"hover"/"visible" — реверс при выходе (по умолчанию true). */
    reverseOnExit?: boolean;
    /** rootMargin/threshold для trigger:"visible". */
    intersection?: IntersectionObserverInit;
}

/** Одно "прикрепление" animatable к конкретному элементу. */
export interface AnimatableAttachment {
    element: HTMLElement;
    animation: Animation | null;
    cleanup: Cleanup;
}

/**
 * Описание того, КАК слот применён в шаблоне.
 * Это решает `applyStyleTemplate`, а не сам animatable.
 */
export interface AnimatableApplyPlan {
    /**
     * "property" — слот занимает всё значение декларации
     *   (`opacity:${anim}`), анимируем CSS-свойство напрямую.
     *
     * "custom-property" — слот участвует в выражении
     *   (`translateX(${anim}px)`, `calc(${anim} * 2px)`),
     *   анимируем зарегистрированное --fest-anim-* число.
     */
    mode: "property" | "custom-property";
    /** Имя CSS-свойства ("opacity") или маркера ("--fest-anim-3-0"). */
    target: string;
    /** Приклеенная единица для сериализации значений в mode:"property". */
    unit?: string;
}

export type AnimatableStyleSlot = {
    marker: string;
    value: any;
    multipliedByUnit?: string;
};
