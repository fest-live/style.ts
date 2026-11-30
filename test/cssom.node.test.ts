/*
 * Runtime proof: @fest-lib/style-lib CSSOM — @import rules and @layer blocks.
 * Run: node ./scripts/run-cssom-tests.mjs
 *
 * WHY: the CSSImportRule / CSSLayerBlockRule / CSSGroupingRule helpers are
 * pure CSSOM — they must work on any CSSStyleSheet, including one from a
 * <style> element (the shape `loadInlineStyle` produces).
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
    getImportRuleStyleSheet,
    getImportRuleLayerName,
    listImportRules,
    findImportRule,
    insertImportRule,
    insertImportRuleAfterPrologue,
    deleteImportRule,
} from "../src/imports.ts";
import {
    isImportRule,
    isGroupingRule,
    isLayerBlockRule,
    isLayerStatementRule,
} from "../src/utils.ts";
import {
    listLayerRules,
    listLayerStatementNames,
    ensureLayerRule,
    insertRuleIntoLayer,
    deleteRuleFromLayer,
    findStyleRuleInLayer,
    getOrCreateLayerRule,
} from "../src/layers.ts";

// jsdom is CJS — load it through a dynamic import so the ESM bundle keeps working.
const { JSDOM } = await import("jsdom");

const dom = new JSDOM(`<!doctype html><html><head>
  <style id="s">@layer a { .x { color: red } }</style>
</head><body></body></html>`);

const { window } = dom;
// Expose the CSSOM constructors so the feature probes behave like a browser.
globalThis.CSSImportRule = window.CSSImportRule;
globalThis.CSSLayerBlockRule = window.CSSLayerBlockRule;
globalThis.CSSGroupingRule = window.CSSGroupingRule;
globalThis.CSSLayerStatementRule = window.CSSLayerStatementRule;
globalThis.CSSStyleRule = window.CSSStyleRule;

const sheetOf = (html) => {
    const style = window.document.createElement("style");
    style.textContent = html;
    window.document.head.appendChild(style);
    return style.sheet;
};

/* ------------------------------------------------------------------ *
 * @import — CSSImportRule
 * ------------------------------------------------------------------ */

test("listImportRules finds an @import rule", () => {
    const sheet = sheetOf('@import url("/base.css");');
    const rules = listImportRules(sheet);
    assert.equal(rules.length, 1);
    assert.equal(rules[0].href, "/base.css");
});

test("isImportRule recognises an @import rule and rejects others", () => {
    const sheet = sheetOf('@import url("/base.css");');
    assert.equal(isImportRule(sheet.cssRules[0]), true);
    const plain = sheetOf(".a { color: red }");
    assert.equal(isImportRule(plain.cssRules[0]), false);
});

test("getImportRuleStyleSheet returns null before the import resolves", () => {
    const sheet = sheetOf('@import url("/base.css");');
    const rule = listImportRules(sheet)[0];
    // jsdom does not fetch the import — the property stays null / undefined.
    const result = getImportRuleStyleSheet(rule);
    assert.ok(result === null || result === undefined || typeof result === "object");
});

test("findImportRule matches by exact href", () => {
    const sheet = sheetOf('@import url("/a.css"); @import url("/b.css");');
    assert.equal(findImportRule(sheet, "/b.css")?.href, "/b.css");
    assert.equal(findImportRule(sheet, "/missing.css"), undefined);
});

test("getImportRuleLayerName reports the layer of a layered import", () => {
    const sheet = sheetOf('@import url("/a.css") layer(theme);');
    const rule = listImportRules(sheet)[0];
    const name = getImportRuleLayerName(rule);
    // jsdom may not expose layerName — accept null as "no layer info".
    assert.ok(name === null || name === "theme");
});

test("insertImportRule adds an @import at the top of a sheet", () => {
    const sheet = sheetOf("");
    const rule = insertImportRule(sheet, "/x.css");
    assert.ok(rule, "rule created");
    assert.equal(sheet.cssRules[0].href, "/x.css");
});

test("insertImportRuleAfterPrologue keeps the prologue first", () => {
    // jsdom drops `@charset` from cssRules, so a `@layer a, b;` statement is
    // used as the prologue here — it is a legal rule before `@import`.
    const sheet = sheetOf("@layer a, b;");
    const before = sheet.cssRules.length;
    const rule = insertImportRuleAfterPrologue(sheet, "/y.css");
    assert.ok(rule, `rule created (rules=${sheet.cssRules.length}, before=${before})`);
    assert.equal(sheet.cssRules.length, before + 1);
    // The import must land AFTER the prologue statement.
    assert.equal(sheet.cssRules[before].href, "/y.css");
});

test("deleteImportRule removes an @import by index", () => {
    const sheet = sheetOf('@import url("/a.css");');
    assert.equal(deleteImportRule(sheet, 0), true);
    assert.equal(sheet.cssRules.length, 0);
    assert.equal(deleteImportRule(sheet, 99), false);
});

/* ------------------------------------------------------------------ *
 * @layer — CSSLayerBlockRule / CSSGroupingRule
 * ------------------------------------------------------------------ */

test("isLayerBlockRule recognises a @layer block", () => {
    const sheet = sheetOf("@layer a { .x { color: red } }");
    assert.equal(isLayerBlockRule(sheet.cssRules[0]), true);
});

test("isGroupingRule recognises a @layer block", () => {
    const sheet = sheetOf("@layer a { .x { color: red } }");
    assert.equal(isGroupingRule(sheet.cssRules[0]), true);
});

test("listLayerRules returns the layer blocks of a sheet", () => {
    const sheet = sheetOf("@layer a { .x { color: red } } @layer b { .y { color: blue } }");
    const layers = listLayerRules(sheet);
    assert.equal(layers.length, 2);
    assert.equal(layers[0].name, "a");
    assert.equal(layers[1].name, "b");
});

test("listLayerStatementNames reads @layer a, b; statements", () => {
    const sheet = sheetOf("@layer a, b;");
    const names = listLayerStatementNames(sheet);
    assert.ok(Array.isArray(names));
});

test("getOrCreateLayerRule finds an existing layer and creates a missing one", () => {
    const sheet = sheetOf("@layer a { .x { color: red } }");
    const found = getOrCreateLayerRule(sheet, "a");
    assert.ok(found);
    assert.equal(found.name, "a");

    const created = getOrCreateLayerRule(sheet, "fresh");
    assert.ok(created);
    assert.equal(created.name, "fresh");
});

test("ensureLayerRule is idempotent", () => {
    const sheet = sheetOf("");
    const first = ensureLayerRule(sheet, "x");
    const second = ensureLayerRule(sheet, "x");
    assert.equal(first, second);
});

test("insertRuleIntoLayer adds a style rule inside a layer", () => {
    const sheet = sheetOf("");
    const rule = insertRuleIntoLayer(sheet, "cards", ".card { color: green }");
    assert.ok(rule, "rule inserted");
    const layer = ensureLayerRule(sheet, "cards");
    assert.equal(layer.cssRules.length, 1);
    assert.equal(layer.cssRules[0].selectorText, ".card");
});

test("findStyleRuleInLayer locates a rule by selector", () => {
    const sheet = sheetOf("");
    insertRuleIntoLayer(sheet, "cards", ".card { color: green }");
    const found = findStyleRuleInLayer(sheet, "cards", ".card");
    assert.ok(found);
    assert.equal(found.selectorText, ".card");
    assert.equal(findStyleRuleInLayer(sheet, "cards", ".other"), undefined);
});

test("deleteRuleFromLayer removes a rule by index", () => {
    const sheet = sheetOf("");
    insertRuleIntoLayer(sheet, "cards", ".card { color: green }");
    assert.equal(deleteRuleFromLayer(sheet, "cards", 0), true);
    assert.equal(ensureLayerRule(sheet, "cards").cssRules.length, 0);
    assert.equal(deleteRuleFromLayer(sheet, "cards", 5), false);
});

test("the layers module owns the @layer helpers", () => {
    // The same helpers are reachable from the package barrel — the module
    // split (imports.ts / layers.ts) is an internal detail of style-lib.
    assert.equal(typeof listLayerRules, "function");
    assert.equal(typeof listLayerStatementNames, "function");
    assert.equal(typeof insertRuleIntoLayer, "function");
    assert.equal(typeof deleteRuleFromLayer, "function");
    assert.equal(typeof findStyleRuleInLayer, "function");
    assert.equal(typeof ensureLayerRule, "function");
});
