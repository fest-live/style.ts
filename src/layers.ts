/*
 * Filename: layers.ts
 * FullPath: modules/projects/style.ts/src/layers.ts
 * FIND:css-layers
 * TAG:style-lib,css-layers,veela-layers
 * WHY: One CSS `@layer` text + CSSOM helper. Do not stringify `@layer` in lure/views.
 * INVARIANT: veela `_layers.scss` stays the compiled-SCSS prelude (veela is level 1).
 *            This module is the JS SoT for the same names and for runtime wrap/unwrap.
 */

import { LAYER_OPEN, UX_HOST_LAYERS, VEELA_CASCADE_LAYERS } from "./constants";
import { cssEmptyLayerRule, isLayerBlockRule, stripCssPreamble } from "./utils";

/**
 * `@layer a, b, c;` — first-seen order, empty groups skipped.
 */
export const cssLayerOrder = (
    ...groups: Array<string | readonly string[] | null | undefined>
): string => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const group of groups) {
        if (group == null) continue;
        const list = typeof group === "string" ? [group] : group;
        for (const raw of list) {
            const name = String(raw || "").trim();
            if (!name || seen.has(name)) continue;
            seen.add(name);
            names.push(name);
        }
    }
    return names.length ? `@layer ${names.join(", ")};` : "";
};

export const veelaCascadeOrder = (): string => cssLayerOrder(VEELA_CASCADE_LAYERS);

export const makeHostLayerOrder = (extra?: readonly string[] | null): string =>
    cssLayerOrder(UX_HOST_LAYERS, extra);

export const cssLayerBlock = (layerName: string, cssText: string): string => {
    const body = (cssText || "").trim();
    if (!layerName || !body) return "";
    return `@layer ${layerName} {\n${body}\n}`;
};

/** Compact wrap for adopted-sheet cache keys (preserves empty source text). */
export const wrapCssLayer = (
    cssText: string,
    layerName: string | null | undefined,
): string => (layerName ? `@layer ${layerName} { ${cssText} }` : cssText);

export const normalizeCssForLayer = (layerName: string, cssText: string): string => {
    const trimmed = (cssText || "").trim();
    if (!trimmed) return "";
    if (/^@layer\b/.test(trimmed)) return trimmed;
    return cssLayerBlock(layerName, trimmed);
};

const unwrapOuterLayerBlock = (css: string, expectedName?: string): string | null => {
    const match = css.match(LAYER_OPEN);
    if (!match) return null;
    if (expectedName && match[1] !== expectedName) return null;
    const open = match[0].lastIndexOf("{");
    let depth = 0;
    for (let i = open; i < css.length; i++) {
        const ch = css[i];
        if (ch === "{") depth++;
        else if (ch === "}") {
            depth--;
            if (depth === 0) {
                const rest = css.slice(i + 1).trim();
                if (rest) return null;
                return css.slice(open + 1, i).trim();
            }
        }
    }
    return null;
};

/**
 * WHY: inlined `@layer` loses to unlayered shell CSS in Capacitor / ui-window hosts.
 * Unwrap only when the whole remaining sheet is one named block.
 */
export const unwrapCssLayer = (cssText: string, layerName?: string): string => {
    const stripped = stripCssPreamble(cssText);
    return unwrapOuterLayerBlock(stripped, layerName) ?? stripped;
};

export const cssImportWithLayer = (url: string, layer: string = ""): string =>
    `@import url("${url}") ${layer && typeof layer === "string" ? `layer(${layer})` : ""};`;

export const UX_PRELOAD_HOST_CSS = cssLayerBlock(
    "ux-preload",
    ":host { box-sizing: border-box; }",
);

/** CSSOM: find or `insertRule` an empty `@layer name {}`. */
export const getOrCreateLayerRule = (
    sheet: any,
    layerName: string,
): CSSLayerBlockRule | undefined => {
    if (!sheet || !layerName) return undefined;

    const rules = Array.from(sheet.cssRules || []) as CSSRule[];
    const existing = rules.find((rule): rule is CSSLayerBlockRule =>
        isLayerBlockRule(rule) && rule.name === layerName
    );
    if (existing) return existing;

    try {
        const ruleIndex = sheet.insertRule(cssEmptyLayerRule(layerName), rules.length);
        const created = sheet.cssRules?.[ruleIndex];
        return isLayerBlockRule(created) ? created : undefined;
    } catch {
        return undefined;
    }
};
