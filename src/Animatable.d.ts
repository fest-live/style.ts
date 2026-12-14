import type { AnimatableApplyPlan, AnimatableOptions, Cleanup, ScrollDrivenOptions, ViewDrivenOptions } from "./types";
import { ANIMATABLE_BRAND } from "./constants";
export declare const onScroll: (o?: Omit<ScrollDrivenOptions, "kind">) => ScrollDrivenOptions;
export declare const onView: (o?: Omit<ViewDrivenOptions, "kind">) => ViewDrivenOptions;
export declare class AnimatableValue {
    #private;
    readonly [ANIMATABLE_BRAND] = true;
    readonly id: number;
    constructor(steps: any[], options?: AnimatableOptions);
    /** Последнее известное значение (первый шаг до старта). */
    get value(): any;
    set value(next: any);
    /**
     * First/current step for style coercion (`S\`opacity: ${anim}\`` probes,
     * Number(), String()). INVARIANT: constructor seeds #current from steps[0].
     */
    valueOf(): any;
    toString(): string;
    [Symbol.toPrimitive](hint: string): string | number;
    subscribe(cb: (v: any) => void): Cleanup;
    get options(): AnimatableOptions;
    get steps(): any[];
    attach(element: HTMLElement, plan: AnimatableApplyPlan): Cleanup;
    play(): this;
    pause(): this;
    reverse(): this;
    cancel(): this;
    finish(): this;
    set playbackRate(rate: number);
    /** Promise завершения всех активных анимаций. */
    get finished(): Promise<void>;
}
export declare const animatable: (steps: any[], options?: AnimatableOptions) => AnimatableValue;
export declare const isAnimatableValue: (value: any) => value is AnimatableValue;
//# sourceMappingURL=Animatable.d.ts.map