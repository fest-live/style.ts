import assert from "node:assert/strict";
import test from "node:test";
import { appear, disappear, decorShow, decorHide } from "../src/lifecycle.ts";
import { animatable } from "../src/Animatable.ts";

if (typeof globalThis.MutationObserver !== "function") {
    (globalThis as any).MutationObserver = class {
        observe() {}
        disconnect() {}
    };
}

if (typeof globalThis.CustomEvent !== "function") {
    class PolyfillCustomEvent {
        type: string;
        detail: unknown;
        bubbles: boolean;
        cancelable: boolean;
        defaultPrevented = false;
        constructor(type: string, init?: { detail?: unknown; bubbles?: boolean; cancelable?: boolean }) {
            this.type = type;
            this.detail = init?.detail;
            this.bubbles = !!init?.bubbles;
            this.cancelable = !!init?.cancelable;
        }
        preventDefault() {
            if (this.cancelable) this.defaultPrevented = true;
        }
    }
    (globalThis as any).CustomEvent = PolyfillCustomEvent;
}

const makeEl = () => {
    const listeners = new Map<string, Function[]>();
    const el: any = {
        nodeType: 1,
        attrs: new Set<string>(),
        animations: [] as any[],
        animate(frames: any, timing: any) {
            const animation = {
                playState: "running",
                finished: Promise.resolve(),
                cancel() { this.playState = "idle"; },
                finish() { this.playState = "finished"; },
                frames, timing,
            };
            this.animations.push(animation);
            return animation;
        },
        getAnimations() { return this.animations.filter((a: any) => a.playState === "running" || a.playState === "pending"); },
        hasAttribute(n: string) { return this.attrs.has(n); },
        setAttribute(n: string) { this.attrs.add(n); },
        removeAttribute(n: string) { this.attrs.delete(n); },
        getAttribute(n: string) { return this.attrs.has(n) ? "" : null; },
        dispatchEvent(ev: any) {
            for (const cb of listeners.get(ev.type) || []) cb(ev);
            return !ev.defaultPrevented;
        },
        addEventListener(type: string, cb: Function) {
            listeners.set(type, [...(listeners.get(type) || []), cb]);
        },
        ownerDocument: { defaultView: globalThis },
    };
    return el;
};

test("appear without options is a no-op and does not animate", async () => {
    const el = makeEl();
    const ok = await appear(el);
    assert.equal(ok, true);
    assert.equal(el.animations.length, 0);
});

test("appear with options plays WAAPI", async () => {
    const el = makeEl();
    await appear(el, { properties: { opacity: [0, 1] }, duration: 1 });
    assert.equal(el.animations.length, 1);
    const { frames, timing } = el.animations[0];
    assert.ok(Array.isArray(frames) && frames.length >= 2);
    assert.equal(frames[0].opacity, 0);
    assert.equal(frames[frames.length - 1].opacity, 1);
    assert.equal(timing.duration, 1);
});

test("disappear does not detach", async () => {
    const el = makeEl();
    el.parentNode = { removeChild() { throw new Error("detached"); } };
    await disappear(el, { properties: { opacity: [1, 0] }, duration: 1 });
});

test("decor presets exist", () => {
    assert.ok(decorShow.properties);
    assert.ok(decorHide.properties);
});

test("appear with decorShow plays opacity keyframes", async () => {
    const el = makeEl();
    await appear(el, decorShow);
    assert.equal(el.animations.length, 1);
    const frames = el.animations[0].frames;
    assert.ok(Array.isArray(frames) && frames.length >= 2);
    assert.equal(frames[0]["--opacity"], 0);
    assert.equal(frames[frames.length - 1]["--opacity"], 1);
});

test("appear returns false when u2-before-show is canceled", async () => {
    const el = makeEl();
    el.addEventListener("u2-before-show", (ev: any) => ev.preventDefault());
    const ok = await appear(el, { properties: { opacity: [0, 1] }, duration: 1 });
    assert.equal(ok, false);
    assert.equal(el.animations.length, 0);
});

test("appear cancels in-flight disappear", { timeout: 2000 }, async () => {
    const el = makeEl();
    let hidden = false;
    el.addEventListener("u2-hidden", () => { hidden = true; });
    const origAnimate = el.animate;
    let n = 0;
    el.animate = function (frames: any, timing: any) {
        n += 1;
        if (n === 1) {
            const animation = {
                playState: "running",
                finished: new Promise(() => {}),
                cancel() { this.playState = "idle"; },
                finish() { this.playState = "finished"; },
                frames, timing,
            };
            this.animations.push(animation);
            return animation;
        }
        return origAnimate.call(this, frames, timing);
    };
    const hideDone = disappear(el, { properties: { opacity: [1, 0] }, duration: 1 });
    const showOk = await appear(el, { properties: { opacity: [0, 1] }, duration: 1 });
    const hideOk = await hideDone;
    assert.equal(hideOk, false);
    assert.equal(hidden, false);
    assert.equal(showOk, true);
});

test("animatable trigger remove starts on u2-before-remove", () => {
    const el = makeEl();
    const anim = animatable([0, 1], { trigger: "remove", duration: 1 });
    anim.attach(el, { mode: "property", target: "opacity" });
    assert.equal(el.animations.length, 0);
    el.dispatchEvent(new CustomEvent("u2-before-remove", { bubbles: true, cancelable: true }));
    assert.ok(el.animations.length >= 1);
});
