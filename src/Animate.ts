/*
 * Filename: Animate.ts
 * FullPath: modules/projects/style.ts/src/Animate.ts
 * FIND:style-lib
 * TAG:style-lib
 */
import { camelToKebab } from "@fest-lib/core";
import { S } from "./Styles";
import { bindWith } from "./bind";
import type {
    AnimationKeyframes,
    AnimationOptions,
    Cleanup,
    PropertyAnimation,
    StyleBinding,
} from "./types";
import {
    isNativeCSSStyleValue,
    isReactiveStyleValue,
    normalizeIterationCount,
    parseTime,
} from "./utils";

let animationTemplateId = 0;


// WHY: appear/decorShow pass { opacity: [0, 1] }; animate() also hands a Map of arrays.
const parsePropertyList = (
    options: AnimationOptions,
    extra?: Map<string, PropertyAnimation>,
): PropertyAnimation[] => {
    if (extra instanceof Map && extra.size > 0) {
        return Array.from(extra.values());
    }
    const fromKeyframes = options.keyframes?.properties;
    if (fromKeyframes instanceof Map && fromKeyframes.size > 0) {
        return Array.from(fromKeyframes.values());
    }

    const fromString: PropertyAnimation[] = [];
    if (typeof options.properties == "string") {
        const props: string[] = options.properties?.trim?.()?.split?.(";");
        fromString.push(...(Array.from(props || [])?.map?.(($pair: string) => {
            if ($pair?.includes?.(":")) {
                const pair = $pair?.split?.(":") ?? [];
                const value = pair?.slice?.(1, -1)?.join?.(":");
                const property = $pair?.[0];
                return { property: property?.trim?.(), values: [value?.trim?.()] };
            }
            return null;
        })?.filter?.((a) => a != null) || []));
        return fromString;
    }

    if (Array.isArray(options.properties)) {
        return options.properties.map((item: any, i) => {
            if (item && Array.isArray(item.values) && item.property) return item as PropertyAnimation;
            const entries = Object.entries(item || {}).filter(([k]) => k !== "offset" && k !== "easing");
            const value = entries[0]?.[1];
            return {
                property: entries[0]?.[0] ?? `p${i}`,
                values: value == null ? [] : Array.isArray(value) ? value : [value],
            };
        });
    }

    if (options.properties && typeof options.properties === "object") {
        return Object.entries(options.properties).map(([property, values]) => ({
            property,
            values: Array.isArray(values) ? values : [values],
        }));
    }

    return fromString;
};

/**
 * Parse A template literal into animation keyframes.
 * 
 * Syntax examples:
 * - `A`opacity:${[0, 0.5, 1]};`
 * - `A`transform:${[translateX(0), translateX(100px)]};`
 * - `A`background:${[CSS.rgb(255,0,0), CSS.rgb(0,0,255)]};`
 */
const parseAnimationTemplate = (strings: TemplateStringsArray, values: any[]): AnimationKeyframes => {
    const properties = new Map<string, PropertyAnimation>();
    
    // Reconstruct the full CSS-like text
    let fullText = "";
    for (let i = 0; i < strings.length; i++) {
        fullText += strings[i];
        if (i < values.length) {
            fullText += `__SLOT_${i}__`;
        }
    }
    
    // Split by semicolons to get declarations
    const declarations = fullText
        .split(";")
        .map(s => s.trim())
        .filter(Boolean);
    
    for (const declaration of declarations) {
        const colonIndex = declaration.indexOf(":"); if (colonIndex === -1) continue;
        const property = declaration.slice(0, colonIndex).trim();
        const valueText = declaration.slice(colonIndex + 1).trim();
        
        // Find slot markers
        const slotMatch = /__SLOT_(\d+)__/.exec(valueText); if (!slotMatch) continue;
        const slotIndex = parseInt(slotMatch[1], 10);
        const slotValue = values[slotIndex];
        
        // Slot value must be an array of keyframe values
        if (!Array.isArray(slotValue)) {
            throw new TypeError(
                `A\`${property}\` expects an array of values, got ${typeof slotValue}`
            );
        }
        
        properties.set(property, {
            property,
            values: slotValue,
        });
    }
    
    return { properties };
};

/**
 * Process reactive values in animation keyframes.
 * Returns both static values and reactive bindings.
 */
const processAnimationValues = (values: any[],): { 
    resolved: any[];
    hasReactive: boolean;
    reactiveIndices: number[];
} => {
    const resolved: any[] = [];
    const reactiveIndices: number[] = [];
    let hasReactive = false;
    
    for (let i = 0; i < values.length; i++) {
        const value = values[i];
        
        if (isReactiveStyleValue(value)) {
            hasReactive = true;
            reactiveIndices.push(i);
            resolved.push(value.value);
        } else if (isNativeCSSStyleValue(value)) {
            resolved.push(value);
        } else {
            resolved.push(value);
        }
    }
    
    return { resolved, hasReactive, reactiveIndices };
};


/**
 * Build Web Animations API keyframes from parsed template.
 */
export const buildWebAnimationKeyframes = (
    options: AnimationOptions,
    extra?: Map<string, PropertyAnimation>,
): Keyframe[] => {
    const globalOffsets = options?.offsets;
    const propertyList = parsePropertyList(options, extra);

    if (propertyList.length === 0) {
        throw new Error("No animatable properties found in A template");
    }
    
    // Determine number of keyframes (max length across all properties)
    const maxLength = Math.max(...propertyList.map(p => p.values.length));
    
    // Generate offsets if not provided
    // @ts-ignore
    const offsets = (globalOffsets?.length > 1 ? globalOffsets : null) || Array.from({ length: maxLength }, (_, i) => i / (maxLength - 1));
    
    // Build keyframe objects
    const frames: Keyframe[] = [];
    
    for (let i = 0; i < maxLength; i++) {
        const frame: Keyframe = { offset: offsets[i] ?? i / (maxLength - 1) };
        
        for (const prop of propertyList) {
            const { resolved } = processAnimationValues(prop.values);
            const kebabProp = camelToKebab(prop.property);
            
            // Use last value if array is shorter
            const valueIndex = Math.min(i, resolved.length - 1);
            let value = resolved[valueIndex];
            
            // Convert CSSStyleValue to string for Web Animations API
            if (isNativeCSSStyleValue(value)) {
                value = String(value);
            }
            
            frame[kebabProp] = value;
        }
        
        frames.push(frame);
    }
    
    return frames;
};



/**
 * Build timing configuration for Web Animations API.
 */
export const buildAnimationTiming = (options: AnimationOptions): KeyframeAnimationOptions => {
    const duration = parseTime(options.duration ?? 300);
    const delay = parseTime(options.delay ?? 0);
    const iterations = normalizeIterationCount(options.iterationCount);
    
    return {
        duration,
        delay, //@ts-ignore
        composite: options.composite || "replace",
        iterations: iterations === "Infinity" ? Infinity : iterations,
        fill: options.fillMode ?? "none",
        direction: options.direction ?? "normal",
        easing: typeof options.easing === "string" 
            ? options.easing 
            : "linear",
        timeline: options.timeline
    };
};

/**
 * Create reactive animation that updates when source values change.
 */
const createReactiveAnimation = (
    element: HTMLElement,
    options: AnimationOptions,
): { animation: Animation; cleanup: Cleanup } => {
    const propertyList = parsePropertyList(options);
    const subscriptions: Cleanup[] = [];
    
    // Initial animation
    const frames = buildWebAnimationKeyframes(options);
    const timing = buildAnimationTiming(options);
    const animation = element.animate(frames, timing);
    
    // Track reactive properties
    for (const prop of propertyList) {
        const { hasReactive, reactiveIndices } = processAnimationValues(prop.values);
        
        if (!hasReactive) continue;
        
        // Subscribe to each reactive value
        for (const index of reactiveIndices) {
            const reactiveValue = prop.values[index];
            
            const subscription = bindWith(
                element,
                `--anim-${prop.property}-${index}`,
                reactiveValue,
                () => {
                    // Rebuild keyframes with updated values
                    const newFrames = buildWebAnimationKeyframes(options);
                    
                    // Update animation without restarting
                    const currentTime = animation.currentTime;
                    animation.effect = new KeyframeEffect(
                        element,
                        newFrames,
                        timing,
                    );
                    
                    if (currentTime !== null) {
                        animation.currentTime = currentTime;
                    }
                },
            );
            
            subscriptions.push(subscription as any);
        }
    }
    
    const cleanup = () => {
        animation.cancel();
        subscriptions.forEach(sub => sub());
    };
    
    return { animation, cleanup };
};

/**
 * A`` template literal for defining animations.
 * 
 * @example
 * ```ts
 * const opacity = { value: 0 };
 * 
 * A`opacity:${[0, opacity, 1]};`
 * A`transform:${[
 *   CSS.translateX(CSS.px(0)),
 *   CSS.translateX(CSS.px(100))
 * ]};`
 * ```
 */
export const A = (strings: TemplateStringsArray, ...values: any[]): AnimationKeyframes => {
    return parseAnimationTemplate(strings, values);
};

/**
 * Animate an element with the provided keyframes and options.
 * 
 * @example
 * ```ts
 * const animation = doAnimation(element, {
 *   keyframes: A`opacity:${[0, 0.5, 1]};`,
 *   duration: 1000,
 *   iterationCount: -1,
 *   fillMode: "forwards"
 * });
 * 
 * // Later: animation.pause(), animation.play(), animation.cleanup()
 * ```
 */
export const doAnimation = (element: HTMLElement, config: AnimationOptions, keyframes?: Map<string, PropertyAnimation>): { animation: Animation; cleanup: Cleanup } => {
    const canAnimate = element != null && typeof (element as any).animate === "function";
    const isElement = typeof Element !== "undefined" && element instanceof Element;
    if (!isElement && !canAnimate) {
        throw new TypeError("doAnimation requires an Element");
    }

    // Check if any values are reactive
    const propertyList = parsePropertyList(config, keyframes);
    const hasAnyReactive = propertyList.some(prop => {
        const { hasReactive } = processAnimationValues(prop.values);
        return hasReactive;
    });
    
    if (hasAnyReactive) {
        return createReactiveAnimation(element, config);
    }
    
    // Static animation
    const frames = buildWebAnimationKeyframes(config, keyframes);
    const timing = buildAnimationTiming(config);
    const animation = element.animate(frames, timing);
    
    const cleanup = () => {
        animation.cancel();
    };
    
    return { animation, cleanup };
};

/**
 * Simplified animation helper with inline configuration.
 * 
 * @example
 * ```ts
 * animate(element, {
 *   opacity: [0, 1],
 *   transform: ["translateX(0)", "translateX(100px)"]
 * }, {
 *   duration: 500,
 *   fillMode: "forwards"
 * });
 * ```
 */
export const animate = (
    element: HTMLElement,
    options: AnimationOptions,
): { animation: Animation; cleanup: Cleanup } => {
    const properties = new Map<string, PropertyAnimation>();
    const record = options.properties;
    // WHY: AnimationOptions.properties is string | array | record | undefined.
    if (record == null || typeof record === "string" || Array.isArray(record)) {
        return doAnimation(element, options);
    }

    for (const [property, values] of Object.entries(record)) {
        if (!Array.isArray(values)) {
            throw new TypeError(`animate() expects arrays of values, got ${typeof values} for ${property}`);
        }
        
        properties.set(property, {
            property,
            values,
        });
    }
    
    //const keyframes: AnimationKeyframes = { properties };
    return doAnimation(element, {...options}, properties);
};

/**
 * Create a reusable animation definition.
 * 
 * @example
 * ```ts
 * const fadeIn = defineAnimation(
 *   A`opacity:${[0, 1]};`,
 *   { duration: 300, fillMode: "forwards" }
 * );
 * 
 * fadeIn(element1);
 * fadeIn(element2);
 * ```
 */
export const defineAnimation = (options: AnimationOptions) => {
    return (element: HTMLElement) => { return doAnimation(element, options); };
};

/**
 * Sequence multiple animations.
 * 
 * @example
 * ```ts
 * sequenceAnimations(element, [
 *   { keyframes: A`opacity:${[0, 1]};`, duration: 300 },
 *   { keyframes: A`transform:${[...values]};`, duration: 500 }
 * ]);
 * ```
 */
export const sequenceAnimations = async (
    element: HTMLElement,
    sequence: Array<AnimationOptions>,
): Promise<void> => {
    for (const config of sequence) {
        const { animation } = doAnimation(element, config);
        await animation.finished;
    }
};

/**
 * Run multiple animations in parallel.
 * 
 * @example
 * ```ts
 * parallelAnimations(element, [
 *   { keyframes: A`opacity:${[0, 1]};`, duration: 300 },
 *   { keyframes: A`transform:${[...values]};`, duration: 300 }
 * ]);
 * ```
 */
export const parallelAnimations = (
    element: HTMLElement,
    animations: Array<AnimationOptions>
): { animations: Animation[]; cleanup: Cleanup } => {
    const results = animations.map(config => doAnimation(element, config));
    const cleanup = () => { results.forEach(r => r.cleanup()); };
    return { animations: results.map(r => r.animation), cleanup, };
};

/**
 * Stagger animations across multiple elements.
 * 
 * @example
 * ```ts
 * staggerAnimation(
 *   elements,
 *   A`opacity:${[0, 1]};`,
 *   { duration: 300, fillMode: "forwards" },
 *   100 // 100ms delay between each
 * );
 * ```
 */
export const staggerAnimation = (
    elements: HTMLElement[],
    options?: AnimationOptions,
    staggerDelay: number = 100,
): Array<{ animation: Animation; cleanup: Cleanup }> => {
    return elements.map((element, index) => {
        const delay = parseTime(options?.delay ?? 0) + (index * staggerDelay); // @ts-ignore
        return doAnimation(element, { ...options, delay });
    });
};

