/*
 * Filename: index.ts
 * FullPath: modules/projects/style.ts/src/index.ts
 * FIND:style-lib
 * TAG:style-lib
 * WHY: Public @fest-lib/style-lib surface — CSS-in-JS plus adopted-sheet helpers.
 */

export * from "./cssom";
export {
    setStyleProperty,
    setStylePropertyTyped,
    setStylePropertyFallback,
} from "./property";
export * from "./sheets";
export * from "./component";
export * from "./Styles";
export * from "./Animate";
export * from "./Animatable";
