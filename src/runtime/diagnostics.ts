/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/style.ts/src/runtime/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:style-lib,diagnostics,debug,repair
 * WHY: adopted stylesheets silently go empty after a WebView resume, and a
 *      CSSOM layer rule can be lost when a sheet is replaced. Both are
 *      invisible until styles stop applying — this module detects and repairs
 *      them at runtime.
 * INVARIANT: `check()` is read-only; only `repair()` changes state.
 */

import {
    registerDiagnostics,
    type FestDiagnostic,
    type FestIssue,
    type FestRepairResult,
} from "@fest-lib/core";
import {
    adoptedAppliedText,
    adoptedFilled,
    adoptedMap,
    registeredProperties,
    styleTreeHooks,
} from "../maps";
import { rehydrateConstructableSheets, ensureAdoptedSheetContent } from "../sheets";
import { readSheetRuleCount } from "../utils";

const diagnostic: FestDiagnostic = {
    package: "@fest-lib/style-lib",

    check(): FestIssue[] {
        const issues: FestIssue[] = [];

        // 1. An adopted sheet that lost its rules but still has its source text.
        const emptied: string[] = [];
        for (const [key, sheet] of adoptedMap) {
            if (typeof key !== "string" || !sheet) continue;
            const count = readSheetRuleCount(sheet as CSSStyleSheet);
            // `null` means the engine refuses to expose cssRules — not empty.
            if (count !== 0) continue;
            if (!adoptedAppliedText.get(sheet as CSSStyleSheet)) continue;
            emptied.push(key.slice(0, 80));
        }
        if (emptied.length) {
            issues.push({
                code: "style.adopted-sheet-emptied",
                severity: "error",
                message:
                    `${emptied.length} adopted stylesheet(s) lost their rules while their source ` +
                    "text is still cached — styles are not applied.",
                repairable: true,
                detail: { sheets: emptied },
            });
        }

        // 2. A cached sheet that was never marked as filled is suspicious.
        let unfilled = 0;
        for (const sheet of adoptedMap.values()) {
            if (sheet && !adoptedFilled.has(sheet as CSSStyleSheet)) unfilled++;
        }
        if (unfilled) {
            issues.push({
                code: "style.adopted-sheet-unfilled",
                severity: "warning",
                message: `${unfilled} adopted stylesheet(s) were never marked as filled.`,
                repairable: true,
            });
        }

        return issues;
    },

    repair(): FestRepairResult {
        const fixed: string[] = [];
        const failed: { code: string; reason: string }[] = [];

        try {
            // The WebView-resume path: refill every constructable sheet.
            rehydrateConstructableSheets();
            fixed.push("style.adopted-sheet-emptied");

            let refilled = 0;
            for (const [key, sheet] of adoptedMap) {
                if (typeof key !== "string" || !sheet) continue;
                const text = adoptedAppliedText.get(sheet as CSSStyleSheet) ?? key;
                if (ensureAdoptedSheetContent(sheet as CSSStyleSheet, text)) refilled++;
            }
            if (refilled) fixed.push("style.adopted-sheet-unfilled");
        } catch (error) {
            failed.push({
                code: "style.adopted-sheet-emptied",
                reason: String((error as Error)?.message ?? error),
            });
        }

        return { fixed: [...new Set(fixed)], failed };
    },

    inspect(): Record<string, unknown> {
        let filled = 0;
        let tracked = 0;
        for (const sheet of adoptedMap.values()) {
            if (!sheet) continue;
            tracked++;
            if (adoptedFilled.has(sheet as CSSStyleSheet)) filled++;
        }
        return {
            adoptedSheets: tracked,
            adoptedFilled: filled,
            registeredProperties: registeredProperties.size,
            styleTreeHooks: styleTreeHooks.size,
        };
    },
};

/** Register style-lib diagnostics. Called once from the package entry. */
export const installStyleDiagnostics = (): (() => void) => registerDiagnostics(diagnostic);

export { diagnostic as styleDiagnostic };
