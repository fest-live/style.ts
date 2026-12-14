/*
 * Filename: index.ts
 * FullPath: modules/projects/style.ts/src/index.ts
 * FIND:style-lib
 * TAG:style-lib
 * WHY: Public @fest-lib/style-lib surface — CSS-in-JS plus adopted-sheet helpers.
 */

import "css-typed-om";
export * from "./types";
export * from "./maps";
export * from "./constants";
export * from "./utils";
export * from "./layers";
export * from "./imports";
export * from "./cssom";

/* WHY: side-effect — register the runtime diagnostics so an app (or an agent)
 * can detect and repair emptied adopted stylesheets. */
import { installStyleDiagnostics } from "./runtime/diagnostics";
installStyleDiagnostics();
export * from "./runtime/diagnostics";
export * from "./baker";
export {
    setStyleProperty,
    setStylePropertyTyped,
    setStylePropertyFallback,
} from "./property";
/* WHY: do not re-export handleStyleChange / bindWith — dom and lure already own those names.
 * Internal copies in property.ts / bind.ts stay private so Rolldown does not see two bindings. */
export * from "./sheets";
export * from "./component";
export * from "./Styles";
export * from "./Animate";
export * from "./Animatable";
export * from "./css-animation";
export * from "./lifecycle";
