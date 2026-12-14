import type { Cleanup, CssAnimationOptions } from "./types";
export declare const isReactiveTrigger: (t: unknown) => boolean;
export declare const compileKeyframesCss: (options: CssAnimationOptions) => {
    name: string;
    cssText: string;
    fingerprint: string;
};
export declare const compileTriggerCss: (selector: string, options: CssAnimationOptions) => {
    selector: string;
    properties: Record<string, string>;
};
export declare const resolveCssAnimationTarget: (target: any, options: CssAnimationOptions) => any;
/**
 * Write `@keyframes` + companion rule into a stylesheet. Never calls `element.animate()`.
 * WHY: duck-type `insertRule`+`cssRules`+`selector` before `instanceof` so Node tests work.
 */
export declare const bindCssAnimation: (target: any, options: CssAnimationOptions) => Cleanup;
//# sourceMappingURL=css-animation.d.ts.map