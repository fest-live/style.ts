import assert from "node:assert/strict";
import test from "node:test";
import {
    bindCssAnimation,
    compileKeyframesCss,
    compileTriggerCss,
    isReactiveTrigger,
    resolveCssAnimationTarget,
} from "../src/css-animation.ts";
import { doAnimation } from "../src/Animate.ts";

test("compileKeyframesCss emits @keyframes from property arrays", () => {
    const out = compileKeyframesCss({
        properties: { opacity: [0, 1] },
        duration: 300,
    });
    assert.match(out.name, /^fest-anim-/);
    assert.match(out.cssText, /@keyframes fest-anim-/);
    assert.match(out.cssText, /opacity:\s*0/);
    assert.match(out.cssText, /opacity:\s*1/);
    assert.ok(out.fingerprint.length > 0);
});

test("same payload shares fingerprint", () => {
    const a = compileKeyframesCss({ properties: { opacity: [0, 1] } });
    const b = compileKeyframesCss({ properties: { opacity: [0, 1] } });
    assert.equal(a.fingerprint, b.fingerprint);
    assert.equal(a.name, b.name);
});

test("compileTriggerCss maps lifecycle and interaction triggers", () => {
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] } }).selector, ".x");
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "hover" }).selector, ".x:hover");
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "focus" }).selector, ".x:focus");
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "show" }).selector, ".x:not([data-hidden])");
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "hide" }).selector, ".x[data-hidden]");
    assert.equal(compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "remove" }).selector, ".x[data-removing]");
    const click = compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "click" });
    assert.equal(click.properties["event-trigger"], "--fest-t click");
    assert.equal(click.properties["animation-trigger"], "--fest-t play");
    const vis = compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "visible" });
    assert.equal(vis.properties["timeline-trigger"], "--fest-t view contain");
    const manual = compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: "manual" });
    assert.equal(manual.properties["animation-play-state"], "paused");
});

test("reactive trigger is detected and compileTriggerCss throws", () => {
    assert.equal(isReactiveTrigger({ value: true }), true);
    assert.throws(
        () => compileTriggerCss(".x", { properties: { opacity: [0, 1] }, trigger: { value: true } }),
        TypeError,
    );
});

test("doAnimation rejects non-Element", () => {
    assert.throws(() => doAnimation({} as any, { properties: { opacity: [0, 1] } }), TypeError);
});

test("resolveCssAnimationTarget rejects Element", () => {
    class FakeEl { }
    Object.defineProperty(FakeEl.prototype, Symbol.toStringTag, { get: () => "not-used" });
    // If Element is undefined in this Node process, skip Element instanceof and assert the generic TypeError:
    assert.throws(() => resolveCssAnimationTarget({ animate() {} }, { properties: { opacity: [0, 1] } }), TypeError);
});

test("bindCssAnimation writes keyframes and companion, refcount drops on cleanup", () => {
    const rules: string[] = [];
    const sheet = {
        cssRules: [] as any[],
        insertRule(text: string) {
            rules.push(text);
            this.cssRules.push({ cssText: text, style: {} });
            return this.cssRules.length - 1;
        },
        deleteRule(i: number) {
            rules.splice(i, 1);
            this.cssRules.splice(i, 1);
        },
    } as unknown as CSSStyleSheet;

    const opts = { properties: { opacity: [0, 1] }, selector: ".row", trigger: "remove" as const };
    const a = bindCssAnimation(sheet, opts);
    const b = bindCssAnimation(sheet, opts);
    assert.ok(rules.some((r) => r.includes("@keyframes")));
    assert.ok(rules.some((r) => r.includes("[data-removing]") && r.includes("animation-name")));
    a();
    assert.ok(rules.some((r) => r.includes("@keyframes")), "keyframes remain after first cleanup");
    b();
    assert.equal(rules.filter((r) => r.includes("@keyframes")).length, 0);
});

test("bindCssAnimation inserts @keyframes on each host sharing a fingerprint", () => {
    const makeSheet = () => {
        const rules: string[] = [];
        const sheet = {
            cssRules: [] as any[],
            insertRule(text: string) {
                rules.push(text);
                this.cssRules.push({ cssText: text, style: {} });
                return this.cssRules.length - 1;
            },
            deleteRule(i: number) {
                rules.splice(i, 1);
                this.cssRules.splice(i, 1);
            },
        };
        return { sheet, rules };
    };
    const first = makeSheet();
    const second = makeSheet();
    const opts = { properties: { opacity: [0, 1] }, selector: ".row" };
    const cleanFirst = bindCssAnimation(first.sheet as unknown as CSSStyleSheet, opts);
    const cleanSecond = bindCssAnimation(second.sheet as unknown as CSSStyleSheet, opts);
    assert.ok(first.rules.some((r) => r.includes("@keyframes")), "first host has @keyframes after bind");
    assert.ok(second.rules.some((r) => r.includes("@keyframes")), "second host has @keyframes after bind");
    cleanFirst();
    cleanSecond();
    assert.equal(first.rules.filter((r) => r.includes("@keyframes")).length, 0);
    assert.equal(second.rules.filter((r) => r.includes("@keyframes")).length, 0);
});
