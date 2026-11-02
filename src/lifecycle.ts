/*
 * FIND:style-anim
 * TAG:style-lib,style-anim
 * WHY: Element enter/exit. INVARIANT: disappear never detaches. No opts → no WAAPI.
 * INVARIANT: object-form properties become real WAAPI frames; play() never succeeds via el.animate([], {}).
 * INVARIANT: await started player.finished (catch cancel), then rAF + getAnimations.
 * INVARIANT: appear cancels in-flight hide; disappear cancels in-flight show; cancelled hide does not complete.
 * WHY: Observer SoT only — @fest-lib/dom barrel re-exports style-lib (cycle) and agate OffscreenCanvas.
 */
import { observeAttributeBySelector } from "@fest-lib/dom";
import { animate, buildAnimationTiming, buildWebAnimationKeyframes, doAnimation } from "./Animate";
import type { AnimationOptions } from "./types";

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

const hasPayload = (options?: AnimationOptions | null): options is AnimationOptions =>
    !!options && (options.properties != null || options.keyframes != null);

const reduced = (el: any) =>
    el?.hasAttribute?.("data-instant") ||
    (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

export const dispatchLifecycleEvent = (el: any, type: string): boolean =>
    el?.dispatchEvent?.(new CustomEvent(type, { detail: {}, bubbles: true, cancelable: true })) !== false;

export const waitElementAnimations = async (el: any): Promise<void> => {
    if (reduced(el)) return;
    await new Promise<void>((resolve) => {
        const raf = globalThis.requestAnimationFrame ?? ((cb: FrameRequestCallback) => setTimeout(() => cb(0), 0));
        raf(() => resolve());
    });
    const list = typeof el?.getAnimations === "function" ? el.getAnimations() : [];
    await Promise.all(list
        .filter((a: any) => a.playState === "running" || a.playState === "pending")
        .map((a: any) => a.finished?.catch?.(() => {}) ?? Promise.resolve()));
};

const isRecordProperties = (properties: unknown): properties is Record<string, any> =>
    !!properties && typeof properties === "object" && !Array.isArray(properties);

type FlightKind = "show" | "hide";
type Flight = { kind: FlightKind; cancel(): void };

// INVARIANT: opposite cancel() aborts the wait; hide must not complete into remove.
const flights = new WeakMap<Element, Flight>();

const startPlayer = (el: any, options: AnimationOptions): any => {
    try {
        const started = isRecordProperties(options.properties)
            ? animate(el, options)
            : doAnimation(el, options);
        return started?.animation ?? null;
    } catch (err) {
        // WHY: only duck-typed hosts that fail instanceof Element; still pass real frames.
        const msg = err instanceof Error ? err.message : String(err);
        const nonElement = err instanceof TypeError && /Element/i.test(msg);
        if (!nonElement || typeof el.animate !== "function") throw err;
        return el.animate(buildWebAnimationKeyframes(options), buildAnimationTiming(options));
    }
};

const play = async (
    el: any,
    options: AnimationOptions | null | undefined,
    kind: FlightKind,
    before: string,
    after: string,
): Promise<boolean> => {
    if (typeof Element !== "undefined" && !(el instanceof Element) && typeof el?.animate !== "function") {
        throw new TypeError("appear/disappear require an Element");
    }
    if (!dispatchLifecycleEvent(el, before)) return false;

    const prior = flights.get(el);
    if (prior && prior.kind !== kind) prior.cancel();

    let cancelled = false;
    let settle!: () => void;
    const aborted = new Promise<void>((resolve) => { settle = resolve; });
    let player: any = null;
    const flight: Flight = {
        kind,
        cancel() {
            if (cancelled) return;
            cancelled = true;
            try { player?.cancel?.(); } catch { /* ignore */ }
            settle();
        },
    };
    flights.set(el, flight);

    try {
        if (hasPayload(options) && !reduced(el) && typeof el.animate === "function") {
            player = startPlayer(el, options);
            if (player?.finished) {
                await Promise.race([
                    Promise.resolve(player.finished).catch(() => {}),
                    aborted,
                ]);
            }
        }
        if (cancelled) return false;
        await Promise.race([waitElementAnimations(el), aborted]);
        if (cancelled) return false;
        dispatchLifecycleEvent(el, after);
        return true;
    } finally {
        if (flights.get(el) === flight) flights.delete(el);
    }
};

const inertStates = new WeakMap();
const saveInertState = (el)=>{
    inertStates.set(el, {
        inert: el.inert,
        ariaHidden: el.getAttribute('aria-hidden') || el.ariaHidden
    }); 
}

const restoreFromInertState = (el)=>{
    const state = inertStates.get(el);
    if (state) {
        el.inert = state.inert;
        el.setAttribute('aria-hidden', el.ariaHidden = state.ariaHidden);
    }
}

export const appear = (el: any, options?: AnimationOptions | null) => {
    return play(el, options, "show", "u2-before-show", "u2-appear")?.finally?.(()=>restoreFromInertState(el));
}

export const disappear = (el: any, options?: AnimationOptions | null) => {
    saveInertState(el); el.inert = true; el.setAttribute('aria-hidden', 'true');
    return play(el, options, "hide", "u2-before-hide", "u2-hidden");
}

export const decorShow: AnimationOptions = {
    properties: {
        "--opacity": [0, 0, 1],
        "--scale": [0.8, 0.8, 1],
        display: ["none", "none", "revert-layer"],
        pointerEvents: ["none", "none", "revert-layer"],
    },
    duration: 80,
    easing: "linear",
};

export const decorHide: AnimationOptions = {
    properties: {
        "--opacity": [1, 0, 0],
        "--scale": [1, 0.8, 0.8],
        display: ["revert-layer", "revert-layer", "none"],
        pointerEvents: ["none", "none", "none"],
    },
    duration: 120,
    easing: "linear",
};

export const initVisibility = async (
    ROOT: any = (typeof document !== "undefined" ? document.body : null),
    animations?: { appear?: AnimationOptions | null; disappear?: AnimationOptions | null },
) => {
    if (!ROOT) return;
    observeAttributeBySelector(ROOT, "*", "data-hidden", (mutation: any) => {
        if (mutation.attributeName !== "data-hidden") return;
        const target = mutation.target as HTMLElement;
        if (target.getAttribute("data-hidden") === mutation.oldValue) return;
        const hidden = target.getAttribute("data-hidden") != null;
        const opts = hidden ? animations?.disappear : animations?.appear;
        Promise.resolve(hidden ? disappear(target, opts) : appear(target, opts)).catch(console.warn);
    });
};
