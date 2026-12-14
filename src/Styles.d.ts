import type { Cleanup, InlineStyleAttributePlan, StyleBinding } from "./types";
export declare const S: (strings: TemplateStringsArray, ...values: any[]) => StyleBinding;
export declare const css: (strings: TemplateStringsArray, ...values: any[]) => StyleBinding;
/**
 * Converts an H style attribute containing internal #{n}
 * placeholders into static CSS, a direct legacy binding, or S.
 */
export declare const compileInlineStyleAttribute: (source: string, attributes: readonly any[]) => InlineStyleAttributePlan | null;
/**
 * Applies an S tuple or a standalone S applicator.
 */
export declare const bindStyle: (element: HTMLElement, styled: StyleBinding | StyleBinding[0] | any) => Cleanup;
//# sourceMappingURL=Styles.d.ts.map