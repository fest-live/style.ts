# style.ts (`@fest-lib/style-lib`)

CSS-in-JS for fest: `S` / `css` templates, Typed OM, adopted sheets, and WAAPI helpers.

Extends `@fest-lib/dom` (sheets / `handleStyleChange`) and `@fest-lib/lure` (`bindWith`). Import from `@fest-lib/style-lib`. `fest/lure` and `fest/dom` re-export the public names for existing callers.

## Modules

| File | Role |
| --- | --- |
| `src/Styles.ts` | `S`, `css`, `bindStyle`, `compileInlineStyleAttribute` |
| `src/cssom.ts` | layers, `getStyleRule`, fetch/cache |
| `src/sheets.ts` | `loadAsAdopted`, `observeStyleTree`, rehydrate |
| `src/property.ts` | `setStyleProperty` / Typed OM write |
| `src/Animate.ts` / `Animatable.ts` | WAAPI templates |

## Hierarchy

Level 2.5: may import `core`, `object`, `dom`, `lure`. `fl-ui` may import this package. Do not import `fl-ui` from here.
