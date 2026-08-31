/*
 * Filename: bind.ts
 * FullPath: modules/projects/style.ts/src/bind.ts
 * FIND:style-lib
 * TAG:style-lib
 * WHY: Reactive style bind without lure Binding (that pulls @fest-lib/dom and TDZ-crashes /fest/dom.js).
 * INVARIANT: style-lib dist must not import @fest-lib/dom or @fest-lib/lure.
 */
import { addToCallChain, affected } from "@fest-lib/object";
import { $getValue, deref, toRef } from "@fest-lib/core";

const isLinkerLike = (value: any) =>
    !!value && typeof value === "object" && "ref" in value && typeof value?.unbind === "function";

/** Subscribe `handler(el, prop, value)` to a ref's `.value`. Same call shape as lure `bindWith`. */
export const bindWith = (
    el: any,
    prop: any,
    value: any,
    handler: any,
) => {
    const linker = isLinkerLike(value) ? value : null;
    if (linker) {
        linker.bind?.();
        value = linker.ref;
    }
    handler?.(el, prop, value);
    const wel = toRef(el);
    const wv = toRef(value);
    const un = affected?.([value, "value"], (curr: any) => {
        const elementRef = deref(wel);
        const valueRef = deref(wv);
        const v = $getValue(valueRef) ?? $getValue(curr);
        handler?.(elementRef, prop, v);
    });
    const unsub = () => {
        linker?.unbind?.();
        un?.();
    };
    addToCallChain(value, Symbol.dispose, unsub);
    return unsub;
};
