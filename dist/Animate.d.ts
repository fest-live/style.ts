import type { AnimationKeyframes, AnimationOptions, Cleanup, PropertyAnimation } from "./types";
/**
 * Build Web Animations API keyframes from parsed template.
 */
export declare const buildWebAnimationKeyframes: (options: AnimationOptions, extra?: Map<string, PropertyAnimation>) => Keyframe[];
/**
 * Build timing configuration for Web Animations API.
 */
export declare const buildAnimationTiming: (options: AnimationOptions) => KeyframeAnimationOptions;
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
export declare const A: (strings: TemplateStringsArray, ...values: any[]) => AnimationKeyframes;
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
export declare const doAnimation: (element: HTMLElement, config: AnimationOptions, keyframes?: Map<string, PropertyAnimation>) => {
    animation: Animation;
    cleanup: Cleanup;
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
export declare const animate: (element: HTMLElement, options: AnimationOptions) => {
    animation: Animation;
    cleanup: Cleanup;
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
export declare const defineAnimation: (options: AnimationOptions) => (element: HTMLElement) => {
    animation: Animation;
    cleanup: Cleanup;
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
export declare const sequenceAnimations: (element: HTMLElement, sequence: Array<AnimationOptions>) => Promise<void>;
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
export declare const parallelAnimations: (element: HTMLElement, animations: Array<AnimationOptions>) => {
    animations: Animation[];
    cleanup: Cleanup;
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
export declare const staggerAnimation: (elements: HTMLElement[], options?: AnimationOptions, staggerDelay?: number) => Array<{
    animation: Animation;
    cleanup: Cleanup;
}>;
//# sourceMappingURL=Animate.d.ts.map