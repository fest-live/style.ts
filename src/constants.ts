/*
 * Filename: constants.ts
 * FullPath: modules/projects/style.ts/src/constants.ts
 * FIND:style-constants
 * TAG:style-lib,style-constants
 * WHY: CSS unit / property / theme-attr / layer tables and scalar tokens.
 * INVARIANT: do not redeclare these lists in Styles, property, baker, layers.
 *            Helpers live in utils.ts. Live caches live in maps.ts.
 */

export const CSS_DIMENSION_UNITS_LIST = [
    "%",
    "px", "cm", "mm", "q", "in", "pc", "pt",
    "em", "ex", "ch", "cap", "ic", "lh",
    "rem", "rex", "rch", "rcap", "ric", "rlh",
    "vw", "vh", "vi", "vb", "vmin", "vmax",
    "svw", "svh", "svi", "svb", "svmin", "svmax",
    "lvw", "lvh", "lvi", "lvb", "lvmin", "lvmax",
    "dvw", "dvh", "dvi", "dvb", "dvmin", "dvmax",
    "cqw", "cqh", "cqi", "cqb", "cqmin", "cqmax",
    "deg", "grad", "rad", "turn",
    "s", "ms",
    "hz", "khz",
    "dpi", "dpcm", "dppx", "x",
    "fr",
] as const;

export const CSS_DIMENSION_UNITS: ReadonlySet<string> = new Set(CSS_DIMENSION_UNITS_LIST);

/** Typed OM `CSS.percent` / `CSS.Hz` factory names that differ from the CSS unit token. */
export const CSS_UNIT_FACTORY_ALIASES: Readonly<Record<string, string>> = {
    "%": "percent",
    q: "Q",
    hz: "Hz",
    khz: "kHz",
    fr: "flex",
};

export const CSS_UNIT_TOKEN_RE = /^(%|[a-zA-Z]+)/;

export const CSS_COLOR_PROPERTIES = [
    "color",
    "background-color",
    "border-color",
    "border-top-color",
    "border-right-color",
    "border-bottom-color",
    "border-left-color",
    "outline-color",
    "accent-color",
    "caret-color",
    "text-decoration-color",
    "column-rule-color",
    "fill",
    "stroke",
    "flood-color",
    "lighting-color",
    "stop-color",
] as const;

export const CSS_TYPOGRAPHY_PROPERTIES = [
    "font-family",
    "font-size",
    "font-weight",
    "font-style",
    "font-stretch",
    "line-height",
    "letter-spacing",
    "word-spacing",
] as const;

export const CSS_MOTION_PROPERTIES = [
    "transition-duration",
    "transition-timing-function",
    "animation-duration",
    "animation-timing-function",
] as const;

/** Theme attrs that restyle hosts (`observeStyleTree`). */
export const STYLE_THEME_ATTRS = [
    "data-theme",
    "data-explorer-color-scheme",
    "data-color-scheme",
    "theme",
    "color-scheme",
] as const;

/** Theme attrs plus `style`/`class` — baker invalidation observer. */
export const STYLE_THEME_OBSERVE_ATTRS = [
    ...STYLE_THEME_ATTRS,
    "style",
    "class",
] as const;

export const BAKE_CATEGORIES = [
    "tokens",
    "colors",
    "typography",
    "motion",
] as const;

/** Veela cascade order — mirrors `veela.css/src/scss/_layers.scss`. */
export const VEELA_CASCADE_LAYERS = [
    "tokens",
    "base",
    "layout",
    "components",
    "utilities",
    "theme",
    "overrides",
    "print",
] as const;

/** Shadow-host order used by GLit before any `styleLayers()` extras. */
export const UX_HOST_LAYERS = ["ux-preload", "ux-layer"] as const;

/** Markdown viewer runtime sheets (`needs-to-API` custom CSS). */
export const VIEWER_RUNTIME_LAYERS = [
    "rs-md-base",
    "rs-md-system",
    "rs-md-modules",
    "rs-md-user",
    "rs-md-print",
    "rs-md-user-print",
] as const;

export const VIEWER_CSS_LAYER_ORDER = VIEWER_RUNTIME_LAYERS;

export const LAYER_NAME = /^[a-zA-Z0-9_.-]+$/;
export const LAYER_OPEN = /^@layer\s+([a-zA-Z0-9_.-]+)\s*\{/;

export const OWNER = "DOM";
export const HOST_CSS_FALLBACK = "data-glit-host-css";
export const BAKE_LAYER = "ux-baked";
/** Cook colors first; custom properties last. Same set either order. */
export const DEFAULT_CATEGORIES = ["colors", "tokens"] as const;
export const DEFAULT_CACHE_MS = 30_000;
export const BAKE_SCREEN_MEDIA = "screen";
/** Window / modal chrome that inherits view tokens (`explorer` `@media screen`). */
export const BAKE_SCREEN_CHROME = [
    "ui-window-frame",
    "ui-modal",
    "app-box",
    ".ui-modal-dialog",
    ".ui-modal-panel",
] as const;
/** Explorer file rows (FileManager shadow). One sample → class selector. */
export const BAKE_SCREEN_ALSO_EXPLORER = [
    ".row.c2-surface",
    ".row.c2-surface[data-kind=directory]",
    ".row.c2-surface[data-kind=file]",
    ".row.c2-surface .c.name",
    ".fm-grid-header",
] as const;
/** Settings fields. One sample → scoped class selector. */
export const BAKE_SCREEN_ALSO_SETTINGS = [
    ".field",
    ".form-input",
    ".form-select",
    ".field-control",
] as const;
export const BAKE_SCREEN_ALSO = [
    ...BAKE_SCREEN_ALSO_EXPLORER,
    ...BAKE_SCREEN_ALSO_SETTINGS,
] as const;
export const ANIMATABLE_BRAND = Symbol.for("fest.animatable");
export const ANIM_LAYER = "ux-anim";
export const ANIM_TRIGGER_NAME = "--fest-t";

export const hasTypedOM =
    typeof CSSStyleValue !== "undefined" &&
    typeof CSSUnitValue !== "undefined";
