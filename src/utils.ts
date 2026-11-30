/*
 * Filename: utils.ts
 * FullPath: modules/projects/style.ts/src/utils.ts
 * FIND:style-utils
 * TAG:style-lib,style-utils
 * WHY: Small shared helpers for style-lib. Domain APIs stay in Styles / sheets / baker.
 * INVARIANT: do not redeclare these in Styles, property, cssom, Animate.
 */
import {
    CSS_DIMENSION_UNITS,
    CSS_UNIT_FACTORY_ALIASES,
    CSS_UNIT_TOKEN_RE,
    LAYER_NAME,
    hasTypedOM,
} from "./constants";
import type {
    AttachedUnit,
    Point,
    ScrollDrivenOptions,
    StyleBinding,
    ViewDrivenOptions,
} from "./types";

export const cssUnitFactoryName = (unit: string): string =>
    CSS_UNIT_FACTORY_ALIASES[unit.toLowerCase()] ?? unit.toLowerCase();

export const cssUnitConstructorName = (unit: string): string =>
    unit.toLowerCase() === "%" ? "percent" : unit.toLowerCase();

export const isCssLayerName = (name: string): boolean => LAYER_NAME.test(name);

export const cssEmptyLayerRule = (layerName: string): string => `@layer ${layerName} {}`;

export const stripCssPreamble = (css: string): string => {
    let out = String(css || "").trim();
    out = out.replace(/^(@charset\s+[^;]+;\s*)+/i, "");
    for (let i = 0; i < 8; i++) {
        const next = out.replace(/^\/\*[\s\S]*?\*\/\s*/, "");
        if (next === out) break;
        out = next.trim();
    }
    return out;
};

export const isLayerBlockRule = (rule: CSSRule | undefined): rule is CSSLayerBlockRule =>
    typeof CSSLayerBlockRule !== "undefined" && rule instanceof CSSLayerBlockRule;

/**
 * CSSOM `@import` rule probe.
 * COMPAT: `CSSImportRule` is missing in older WebViews and in non-browser DOM
 * implementations (SSR / Astro). Feature-detect the constructor, never assume it.
 */
export const isImportRule = (rule: CSSRule | undefined): rule is CSSImportRule =>
    typeof CSSImportRule !== "undefined" && rule instanceof CSSImportRule;

/**
 * CSSOM grouping rule probe (`@media`, `@supports`, `@layer`, `@container`, …).
 * COMPAT: `CSSGroupingRule` is not exposed everywhere — fall back to the shared
 * shape (`cssRules` collection + `insertRule` / `deleteRule`).
 */
export const isGroupingRule = (rule: CSSRule | undefined): rule is CSSGroupingRule => {
    if (!rule) return false;
    if (typeof CSSGroupingRule !== "undefined" && rule instanceof CSSGroupingRule) return true;
    const candidate = rule as unknown as CSSGroupingRule;
    return (
        typeof candidate.cssRules !== "undefined" &&
        candidate.cssRules != null &&
        typeof candidate.insertRule === "function" &&
        typeof candidate.deleteRule === "function"
    );
};

/** `@layer` statement rule (`@layer a, b;`) — declares order, owns no nested rules. */
export const isLayerStatementRule = (rule: CSSRule | undefined): rule is CSSLayerStatementRule =>
    typeof CSSLayerStatementRule !== "undefined" && rule instanceof CSSLayerStatementRule;

export const supportsConstructableStylesheet = (): boolean =>
    typeof globalThis !== "undefined" &&
    typeof (globalThis as unknown as { CSSStyleSheet?: unknown }).CSSStyleSheet === "function";

export const cssTextRequiresInlineStyleElement = (css: string): boolean =>
    typeof css === "string" && /@import\b/i.test(css);

export const promiseOrDirect = (promise: any | Promise<any>, cb: (...args: any[]) => any) => {
    if (typeof promise?.then == "function") { return promise?.then?.(cb); }
    return cb(promise);
};

export const isShadowRoot = (value: any): value is ShadowRoot =>
    typeof ShadowRoot !== "undefined" &&
    value instanceof ShadowRoot;

export const isDocument = (value: any): value is Document =>
    typeof Document !== "undefined" &&
    value instanceof Document;

export const isCssElement = (value: any): value is Element =>
    typeof Element !== "undefined" &&
    value instanceof Element;

/** CSS.escape() with a per-code-point fallback that is safe for IDs. */
export const escapeCSSIdentifier = (value: string): string => {
    if (
        typeof CSS !== "undefined" &&
        typeof CSS.escape === "function"
    ) {
        return CSS.escape(value);
    }

    return Array
        .from(value)
        .map(char => `\\${char.codePointAt(0)!.toString(16)} `)
        .join("");
};

let styleIdCounter = 0;

export const createStyleId = (): string => {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }

    return `ux-${Date.now().toString(36)}-${(++styleIdCounter).toString(36)}`;
};

export const urlCanParse = (value: string): boolean => {
    try {
        return typeof URL !== "undefined" && typeof URL.canParse === "function" && URL.canParse(value);
    } catch {
        return false;
    }
};

export const hash = async (string: string | ArrayBuffer | Blob | File) => {
    const hashBuffer = await crypto?.subtle?.digest(
        "SHA-256",
        typeof string == "string"
            ? new TextEncoder().encode(string)
            : (string instanceof ArrayBuffer ? string : (await ((string as any)?.arrayBuffer?.()))),
    );
    return "sha256-" + btoa(String.fromCharCode.apply(null, new Uint8Array(hashBuffer) as unknown as number[]));
};

export const parseLength = (value: string, size: () => number): number => {
    if (value.endsWith("%")) { return (parseFloat(value) / 100) * size(); }
    return parseFloat(value);
};

export const parseOrigin = (origin: string, element: Element): Point => {
    const values = origin.split(" ");
    return new DOMPoint(
        parseLength(values[0], () => element.clientWidth),
        parseLength(values[1], () => element.clientHeight),
    );
};

export const parseTime = (v: number | string | undefined, fallback = 0): number => {
    if (typeof v === "number") return v;
    if (!v) return fallback;
    const t = String(v).trim();
    if (t.endsWith("ms")) return parseFloat(t);
    if (t.endsWith("s")) return parseFloat(t) * 1000;
    return parseFloat(t) || fallback;
};

export const normalizeIterationCount = (count?: number): number | "Infinity" => {
    if (count === undefined) return 1;
    if (count === -1 || count === Infinity) return Infinity;
    return Math.max(1, Math.floor(count));
};

export const normalizeIterations = (n?: number): number =>
    (n === -1 || n === Infinity) ? Infinity : Math.max(1, n ?? 1);

export const isScrollDriven = (t: any): t is ScrollDrivenOptions =>
    t != null && typeof t === "object" && t.kind === "scroll";

export const isViewDriven = (t: any): t is ViewDrivenOptions =>
    t != null && typeof t === "object" && t.kind === "view";

/** INVARIANT: hyphenated / shadowed hosts are the only nodes that own adopted CSS. */
export const isStyleHost = (node: any): node is HTMLElement => {
    if (!node || node.nodeType !== 1) return false;
    const name = String(node.localName || "");
    if (name.includes("-")) return true;
    if (node.shadowRoot) return true;
    if (node.styles != null) return true;
    return false;
};

export const readSheetRuleCount = (sheet: CSSStyleSheet): number | null => {
    try {
        return sheet.cssRules.length;
    } catch {
        return null;
    }
};

export const isAdoptedSheetEmpty = (sheet: CSSStyleSheet | null | undefined): boolean => {
    if (!sheet) return true;
    const count = readSheetRuleCount(sheet);
    // COMPAT: some WebViews throw on live constructable cssRules — treat as present, do not refill.
    if (count === null) return false;
    return count === 0;
};

export const isColorToken = (name: string): boolean =>
    name === "--base-color" ||
    name.startsWith("--color-") ||
    name.endsWith("-color") ||
    name.endsWith("-fg") ||
    name.endsWith("-bg");

export const isElementVisible = (el: HTMLElement): boolean => {
    if (!el.isConnected) return false;
    if (typeof el.getClientRects !== "function") return true;
    try {
        return el.getClientRects().length > 0;
    } catch {
        return true;
    }
};

export const isStyleBinding = (
    styles: any,
): styles is StyleBinding => {
    return Array.isArray(styles) && typeof styles[0] === "function";
};

export const isEffectivelyEmptyStyleText = (
    cssText: string | null | undefined,
): boolean => {
    const source =
        typeof cssText === "string"
            ? cssText.trim()
            : "";

    if (!source) return true;

    for (const chunk of source.split(";")) {
        const declaration = chunk.trim();

        if (!declaration) continue;

        const colonIndex = declaration.indexOf(":");

        if (colonIndex < 0) {
            return false;
        }

        if (
            declaration
                .slice(colonIndex + 1)
                .trim()
                .length > 0
        ) {
            return false;
        }
    }

    return true;
};

export const pruneEmptyStyleAttribute = (
    element: HTMLElement | null | undefined,
): void => {
    if (element == null) return;

    const raw = element.getAttribute("style");

    if (raw == null) return;

    if (isEffectivelyEmptyStyleText(raw)) {
        element.style.cssText = "";
        element.removeAttribute("style");
    }
};

export const applyNormalizedInlineStyle = (
    element: HTMLElement,
    cssText: string,
): void => {
    if (isEffectivelyEmptyStyleText(cssText)) {
        element.style.cssText = "";
        element.removeAttribute("style");
        return;
    }

    element.style.cssText = cssText;
};

export const isNativeCSSStyleValue = (
    value: any,
): boolean => {
    if (value == null || typeof value !== "object") return false;

    try {
        const CSSStyleValueCtor = (globalThis as any).CSSStyleValue;
        if (typeof CSSStyleValueCtor === "function" && value instanceof CSSStyleValueCtor) {
            return true;
        }

        for (let prototype = value; prototype; prototype = Object.getPrototypeOf(prototype)) {
            if (prototype?.constructor?.name === "CSSStyleValue") {
                return true;
            }
        }
    } catch {}

    return false;
};

export const isReactiveStyleValue = (value: any): boolean => {
    if (value == null || typeof value !== "object" || isNativeCSSStyleValue(value)) {
        return false;
    }

    try {
        return "value" in value;
    } catch {
        return false;
    }
};

export const isStaticStyleInterpolation = (
    value: any,
): boolean => {
    return (
        value == null ||
        (
            typeof value !== "object" &&
            typeof value !== "function"
        )
    );
};

export const escapeRegExp = (
    value: string,
): string => {
    return value.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
    );
};

export const containsMarker = (
    cssValue: string,
    marker: string,
): boolean => {
    return new RegExp(
        `var\\(\\s*${escapeRegExp(marker)}\\s*\\)`,
    ).test(cssValue);
};

export const readAttachedCSSUnit = (
    text: string,
): AttachedUnit | null => {
    const match = CSS_UNIT_TOKEN_RE.exec(text);

    if (!match) return null;

    const authored = match[0];
    const normalized = authored.toLowerCase();

    if (!CSS_DIMENSION_UNITS.has(normalized)) {
        return null;
    }

    return {
        authored,
        normalized,
        length: authored.length,
    };
};

export const getWindowConstructor = (win: any, name: string): any => {
    return win?.[name] ?? (globalThis as any)?.[name];
};

export const createTypedUnitValue = (win: any, unit: string, value: number): any => {
    const CSSNamespace = win?.CSS;
    const factoryName = cssUnitFactoryName(unit);
    const factory = CSSNamespace?.[factoryName];

    if (typeof factory === "function") {
        return factory.call(CSSNamespace, value);
    }

    const CSSUnitValueCtor = getWindowConstructor(win, "CSSUnitValue");
    if (typeof CSSUnitValueCtor !== "function") {
        throw new TypeError(`Typed OM does not support CSS unit "${unit}"`);
    }

    return new CSSUnitValueCtor(value, cssUnitConstructorName(unit));
};

export const isStyleValue = (val: any): val is CSSStyleValue =>
    hasTypedOM && val instanceof CSSStyleValue;

export const isUnitValue = (val: any): val is CSSUnitValue =>
    hasTypedOM && val instanceof CSSUnitValue;

/** First `querySelector` hit in `root`, then nested `shadowRoot`s. */
export const queryFirstDeep = (
    root: ParentNode | null | undefined,
    selector: string,
): HTMLElement | null => {
    if (!root || !selector) return null;
    const tryQuery = (scope: ParentNode): HTMLElement | null => {
        try {
            const hit = (scope as Element).querySelector?.(selector);
            return hit instanceof HTMLElement ? hit : null;
        } catch {
            return null;
        }
    };
    const direct = tryQuery(root);
    if (direct) return direct;
    if (root instanceof Element && root.shadowRoot) {
        const inner = queryFirstDeep(root.shadowRoot, selector);
        if (inner) return inner;
    }
    if (typeof (root as Element).querySelectorAll !== "function") return null;
    for (const el of (root as Element).querySelectorAll("*")) {
        if (!el.shadowRoot) continue;
        const hit = queryFirstDeep(el.shadowRoot, selector);
        if (hit) return hit;
    }
    return null;
};
