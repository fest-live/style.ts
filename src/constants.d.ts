export declare const CSS_DIMENSION_UNITS_LIST: readonly ["%", "px", "cm", "mm", "q", "in", "pc", "pt", "em", "ex", "ch", "cap", "ic", "lh", "rem", "rex", "rch", "rcap", "ric", "rlh", "vw", "vh", "vi", "vb", "vmin", "vmax", "svw", "svh", "svi", "svb", "svmin", "svmax", "lvw", "lvh", "lvi", "lvb", "lvmin", "lvmax", "dvw", "dvh", "dvi", "dvb", "dvmin", "dvmax", "cqw", "cqh", "cqi", "cqb", "cqmin", "cqmax", "deg", "grad", "rad", "turn", "s", "ms", "hz", "khz", "dpi", "dpcm", "dppx", "x", "fr"];
export declare const CSS_DIMENSION_UNITS: ReadonlySet<string>;
/** Typed OM `CSS.percent` / `CSS.Hz` factory names that differ from the CSS unit token. */
export declare const CSS_UNIT_FACTORY_ALIASES: Readonly<Record<string, string>>;
export declare const CSS_UNIT_TOKEN_RE: RegExp;
export declare const CSS_COLOR_PROPERTIES: readonly ["color", "background-color", "border-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "accent-color", "caret-color", "text-decoration-color", "column-rule-color", "fill", "stroke", "flood-color", "lighting-color", "stop-color"];
export declare const CSS_TYPOGRAPHY_PROPERTIES: readonly ["font-family", "font-size", "font-weight", "font-style", "font-stretch", "line-height", "letter-spacing", "word-spacing"];
export declare const CSS_MOTION_PROPERTIES: readonly ["transition-duration", "transition-timing-function", "animation-duration", "animation-timing-function"];
/** Theme attrs that restyle hosts (`observeStyleTree`). */
export declare const STYLE_THEME_ATTRS: readonly ["data-theme", "data-explorer-color-scheme", "data-color-scheme", "theme", "color-scheme"];
/** Theme attrs plus `style`/`class` — baker invalidation observer. */
export declare const STYLE_THEME_OBSERVE_ATTRS: readonly ["data-theme", "data-explorer-color-scheme", "data-color-scheme", "theme", "color-scheme", "style", "class"];
export declare const BAKE_CATEGORIES: readonly ["tokens", "colors", "typography", "motion"];
/** Veela cascade order — mirrors `veela.css/src/scss/_layers.scss`. */
export declare const VEELA_CASCADE_LAYERS: readonly ["tokens", "base", "layout", "components", "utilities", "theme", "overrides", "print"];
/** Shadow-host order used by GLit before any `styleLayers()` extras. */
export declare const UX_HOST_LAYERS: readonly ["ux-preload", "ux-layer"];
/** Markdown viewer runtime sheets (`needs-to-API` custom CSS). */
export declare const VIEWER_RUNTIME_LAYERS: readonly ["rs-md-base", "rs-md-system", "rs-md-modules", "rs-md-user", "rs-md-print", "rs-md-user-print"];
export declare const VIEWER_CSS_LAYER_ORDER: readonly ["rs-md-base", "rs-md-system", "rs-md-modules", "rs-md-user", "rs-md-print", "rs-md-user-print"];
export declare const LAYER_NAME: RegExp;
export declare const LAYER_OPEN: RegExp;
export declare const OWNER = "DOM";
export declare const HOST_CSS_FALLBACK = "data-glit-host-css";
export declare const BAKE_LAYER = "ux-baked";
/** Cook colors first; custom properties last. Same set either order. */
export declare const DEFAULT_CATEGORIES: readonly ["colors", "tokens"];
export declare const DEFAULT_CACHE_MS = 30000;
export declare const BAKE_SCREEN_MEDIA = "screen";
/** Window / modal chrome that inherits view tokens (`explorer` `@media screen`). */
export declare const BAKE_SCREEN_CHROME: readonly ["ui-window-frame", "ui-modal", "app-box", ".ui-modal-dialog", ".ui-modal-panel"];
/** Explorer file rows (FileManager shadow). One sample → class selector. */
export declare const BAKE_SCREEN_ALSO_EXPLORER: readonly [".row.c2-surface", ".row.c2-surface[data-kind=directory]", ".row.c2-surface[data-kind=file]", ".row.c2-surface .c.name", ".fm-grid-header"];
/** Settings fields. One sample → scoped class selector. */
export declare const BAKE_SCREEN_ALSO_SETTINGS: readonly [".field", ".form-input", ".form-select", ".field-control"];
export declare const BAKE_SCREEN_ALSO: readonly [".row.c2-surface", ".row.c2-surface[data-kind=directory]", ".row.c2-surface[data-kind=file]", ".row.c2-surface .c.name", ".fm-grid-header", ".field", ".form-input", ".form-select", ".field-control"];
export declare const ANIMATABLE_BRAND: unique symbol;
export declare const ANIM_LAYER = "ux-anim";
export declare const ANIM_TRIGGER_NAME = "--fest-t";
export declare const hasTypedOM: boolean;
//# sourceMappingURL=constants.d.ts.map