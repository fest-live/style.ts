import { $avoidTrigger as Wo, $getValue as Yn, camelToKebab as It, deref as Zn, getOrInsertComputed as Ko, hasValue as Tn, isVal as Go, isValueUnit as Yo, toRef as Xn, tryStringAsNumber as Mi } from "@fest-lib/core";
import { addToCallChain as Zo, affected as Xo } from "@fest-lib/object";
import { observeAttributeBySelector as Qo } from "@fest-lib/dom";
var Yr = null, Zr = null;
function Jo(e, t) {
  Yr = e, Zr = t;
}
var v = class Xr {
  constructor(t, r) {
    if (this.cssText = t, r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === Xr) throw new TypeError("Illegal constructor");
  }
  cssText;
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
  toString() {
    if (!(this instanceof Xr)) throw new TypeError("Value of 'this' is not a CSSStyleValue");
    return this.cssText || "";
  }
  static parse(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parse' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Yr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Yr(t, r);
  }
  static parseAll(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parseAll' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Zr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Zr(t, r);
  }
}, V = class Qr extends v {
  _value;
  constructor(t) {
    super(), this.value = t;
  }
  get value() {
    if (!(this instanceof Qr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    return this._value;
  }
  set value(t) {
    if (!(this instanceof Qr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    if (typeof t != "string" || t === "") throw new TypeError("CSSKeywordValue value must be a non-empty string");
    this._value = t;
  }
  toString() {
    return typeof CSS < "u" && CSS.escape ? CSS.escape(this.value) : this.value;
  }
}, Vi = class Yt {
  _variable;
  _fallback;
  constructor(t, r = null) {
    this.variable = t, this._fallback = r;
  }
  get variable() {
    if (!(this instanceof Yt)) throw new TypeError("Value of 'this' is not a CSSVariableReferenceValue");
    return this._variable;
  }
  set variable(t) {
    if (!(this instanceof Yt)) throw new TypeError("Value of 'this' is not a CSSVariableReferenceValue");
    if (typeof t != "string" || !t.startsWith("--")) throw new TypeError('CSSVariableReferenceValue variable must be a custom property name starting with "--"');
    this._variable = t;
  }
  get fallback() {
    if (!(this instanceof Yt)) throw new TypeError("Value of 'this' is not a CSSVariableReferenceValue");
    return this._fallback;
  }
}, He = class extends v {
  _segments;
  constructor(e) {
    return super(), this._segments = [...e], new Proxy(this, {
      get(t, r, n) {
        if (typeof r == "string") {
          const i = Number(r);
          if (Number.isInteger(i) && i >= 0 && i < t._segments.length) return t._segments[i];
        }
        return Reflect.get(t, r, n);
      },
      set(t, r, n, i) {
        if (typeof r == "string") {
          const o = Number(r);
          if (Number.isInteger(o) && o >= 0) {
            if (o > t._segments.length) throw new RangeError("Index out of range");
            return t._segments[o] = n, !0;
          }
        }
        return Reflect.set(t, r, n, i);
      }
    });
  }
  get length() {
    return this._segments.length;
  }
  *[Symbol.iterator]() {
    for (const e of this._segments) yield e;
  }
  toString() {
    const e = this._segments.map((r) => {
      if (typeof r == "string") return r;
      {
        const n = r.fallback ? `,${r.fallback.toString()}` : "";
        return `var(${r.variable}${n})`;
      }
    });
    if (e.length === 0) return "";
    let t = e[0];
    for (let r = 1; r < e.length; r++) {
      const n = e[r];
      if (t === "" || n === "") {
        t += n;
        continue;
      }
      const i = t[t.length - 1], o = n[0];
      /[\w-]/.test(i) && /[\w-]/.test(o) && (t += "/**/"), t += n;
    }
    return t;
  }
}, Li = class Ri extends v {
  constructor(t, r) {
    if (super(t, r), r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === Ri) throw new TypeError("Illegal constructor");
  }
  get [Symbol.toStringTag]() {
    return "CSSImageValue";
  }
  toString() {
    return this.cssText || "[object CSSImageValue]";
  }
}, R = null, ar = null, lr = null, Mt = null, et = null, ur = null, cr = null, Jr = null, en = null, tn = null, rn = null;
function es(e) {
  en = e.parse, tn = e.to, rn = e.toSum;
}
function ts(e) {
  R = e.UnitValue, ar = e.MathSum, lr = e.MathProduct, Mt = e.MathNegate, et = e.MathInvert, ur = e.MathMin, cr = e.MathMax, Jr = e.MathClamp;
}
function C(e) {
  return typeof e == "number" ? new R(e, "number") : e;
}
function Ie(e, t) {
  if (e.constructor !== t.constructor) return !1;
  if (e instanceof R && t instanceof R) {
    const r = e, n = t;
    return r.value === n.value && r.unit === n.unit;
  }
  if (e instanceof ar || e instanceof lr || e instanceof ur || e instanceof cr) {
    const r = e, n = t, i = r.values, o = n.values;
    if (i.length !== o.length) return !1;
    for (let s = 0; s < i.length; s++) if (!Ie(i[s], o[s])) return !1;
    return !0;
  }
  if (e instanceof Mt && t instanceof Mt || e instanceof et && t instanceof et) return Ie(e.value, t.value);
  if (e instanceof Jr && t instanceof Jr) {
    const r = e, n = t;
    return Ie(r.value, n.value) && Ie(r.lower, n.lower) && Ie(r.upper, n.upper);
  }
  return !1;
}
var A = class W extends v {
  constructor() {
    if (super(), this.constructor === W) throw new TypeError("CSSNumericValue cannot be directly constructed");
  }
  toString() {
    return this._serialize(!1, !1);
  }
  type() {
    throw this instanceof W ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSNumericValue");
  }
  static parse(t) {
    if (this instanceof v && arguments.length < 2) throw new TypeError(`Failed to execute 'parse' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (arguments.length < 1) throw new TypeError(`Failed to execute 'parse' on 'CSSNumericValue': 1 argument required, but only ${arguments.length} present.`);
    if (!en) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return en(t);
  }
  add(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ar || this.operator === "sum" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof R)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = n.reduce((l, u) => l + u.value, 0);
        return new R(a, s);
      }
    }
    let i = n[0].type();
    for (let o = 1; o < n.length; o++) {
      const s = n[o].type(), a = J(i, s);
      if (!a) throw new TypeError("CSSNumericValues are not of compatible types for addition");
      i = a;
    }
    return new ar(...n);
  }
  sub(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = rs(t.map(C));
    return this.add(...r);
  }
  mul(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof lr || this.operator === "product" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((s) => s instanceof R && s.unit === "number")) {
      const s = n.reduce((a, l) => a * l.value, 1);
      return new R(s, "number");
    }
    const i = n.filter((s) => !(s instanceof R && s.unit === "number"));
    if (i.length === 1 && n.every((s) => s instanceof R)) {
      const s = i[0].unit, a = n.reduce((l, u) => l * u.value, 1);
      return new R(a, s);
    }
    let o = n[0].type();
    for (let s = 1; s < n.length; s++) {
      const a = n[s].type(), l = Pi(o, a);
      if (!l) throw new TypeError("CSSNumericValues are not of compatible types for multiplication");
      o = l;
    }
    return new lr(...n);
  }
  div(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = ns(t.map(C));
    return this.mul(...r);
  }
  min(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ur || this.operator === "min" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof R)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.min(...n.map((l) => l.value));
        return new R(a, s);
      }
    }
    let i = n[0].type();
    for (let o = 1; o < n.length; o++) {
      const s = n[o].type(), a = J(i, s);
      if (!a) throw new TypeError("CSSNumericValues are not of compatible types for min");
      i = a;
    }
    return new ur(...n);
  }
  max(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof cr || this.operator === "max" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof R)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.max(...n.map((l) => l.value));
        return new R(a, s);
      }
    }
    let i = n[0].type();
    for (let o = 1; o < n.length; o++) {
      const s = n[o].type(), a = J(i, s);
      if (!a) throw new TypeError("CSSNumericValues are not of compatible types for max");
      i = a;
    }
    return new cr(...n);
  }
  equals(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C);
    for (const n of r) if (!Ie(this, n)) return !1;
    return !0;
  }
  to(t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!tn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return tn(this, t);
  }
  toSum(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!rn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return rn(this, ...t);
  }
};
function nt() {
  return {
    length: 0,
    angle: 0,
    time: 0,
    frequency: 0,
    resolution: 0,
    flex: 0,
    percent: 0
  };
}
function nn(e) {
  const t = {};
  for (const r of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex",
    "percent"
  ]) e[r] !== 0 && e[r] !== void 0 && (t[r] = e[r]);
  return e.percentHint !== void 0 && (t.percentHint = e.percentHint), t;
}
function Qn(e, t) {
  for (const r of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex",
    "percent"
  ]) if ((e[r] || 0) !== (t[r] || 0)) return !1;
  return e.percentHint === t.percentHint;
}
function zt(e, t) {
  const r = {
    ...e,
    percentHint: t
  }, n = r.percent || 0;
  if (t !== "percent" && n !== 0) {
    const i = t;
    r[i] = (r[i] || 0) + n, r.percent = 0;
  }
  return r;
}
function J(e, t) {
  const r = nt(), n = e.percentHint, i = t.percentHint;
  let o = { ...e }, s = { ...t };
  if (n && i && n !== i) return null;
  if (n && !i ? s = zt(s, n) : i && !n && (o = zt(o, i)), Qn({
    ...o,
    percentHint: void 0
  }, {
    ...s,
    percentHint: void 0
  }))
    return Object.assign(r, o), r.percentHint = o.percentHint || s.percentHint, nn(r);
  const a = (o.percent || 0) !== 0, l = (s.percent || 0) !== 0, u = Jn(o), c = Jn(s);
  if ((a || l) && (u || c)) for (const f of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex"
  ]) {
    const h = zt({ ...o }, f), m = zt({ ...s }, f);
    if (Qn({
      ...h,
      percentHint: void 0
    }, {
      ...m,
      percentHint: void 0
    }))
      return Object.assign(r, h), r.percentHint = f, nn(r);
  }
  return null;
}
function Pi(e, t) {
  const r = nt();
  for (const n of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex",
    "percent"
  ]) r[n] = (e[n] || 0) + (t[n] || 0);
  return e.percentHint && t.percentHint && e.percentHint !== t.percentHint ? null : (r.percentHint = e.percentHint || t.percentHint, nn(r));
}
function Jn(e) {
  return (e.length || 0) !== 0 || (e.angle || 0) !== 0 || (e.time || 0) !== 0 || (e.frequency || 0) !== 0 || (e.resolution || 0) !== 0 || (e.flex || 0) !== 0;
}
function kn(e) {
  return (e.length || 0) === 1 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "length");
}
function wr(e) {
  return (e.percent || 0) === 1 && (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percentHint === null || e.percentHint === void 0);
}
function ei(e) {
  return kn(e) || wr(e);
}
function Oe(e) {
  return (e.angle || 0) === 1 && (e.length || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "angle");
}
function gr(e) {
  return (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0;
}
function rs(e) {
  return e.map((t) => {
    if (t instanceof R) {
      const r = t;
      return new R(-r.value, r.unit);
    }
    return t instanceof Mt ? t.value : new Mt(t);
  });
}
function ns(e) {
  return e.map((t) => {
    if (t instanceof R) {
      const r = t;
      if (r.unit === "number") {
        if (r.value === 0) throw new RangeError("Division by zero");
        return new R(1 / r.value, "number");
      }
      return new et(t);
    }
    return t instanceof et ? t.value : new et(t);
  });
}
var is = [
  "number",
  "percent",
  "em",
  "rem",
  "ex",
  "rex",
  "cap",
  "rcap",
  "ch",
  "rch",
  "ic",
  "ric",
  "lh",
  "rlh",
  "vw",
  "vh",
  "vi",
  "vb",
  "vmin",
  "vmax",
  "svw",
  "svh",
  "svi",
  "svb",
  "svmin",
  "svmax",
  "lvw",
  "lvh",
  "lvi",
  "lvb",
  "lvmin",
  "lvmax",
  "dvw",
  "dvh",
  "dvi",
  "dvb",
  "dvmin",
  "dvmax",
  "cqw",
  "cqh",
  "cqi",
  "cqb",
  "cqmin",
  "cqmax",
  "cm",
  "mm",
  "Q",
  "in",
  "pt",
  "pc",
  "px",
  "deg",
  "grad",
  "rad",
  "turn",
  "s",
  "ms",
  "Hz",
  "kHz",
  "dpi",
  "dpcm",
  "dppx",
  "fr"
], L = {
  fontRelativeLengths: { units: /* @__PURE__ */ new Set([
    "em",
    "rem",
    "ex",
    "rex",
    "cap",
    "rcap",
    "ch",
    "rch",
    "ic",
    "ric",
    "lh",
    "rlh"
  ]) },
  viewportRelativeLengths: { units: /* @__PURE__ */ new Set([
    "vw",
    "lvw",
    "svw",
    "dvw",
    "vh",
    "lvh",
    "svh",
    "dvh",
    "vi",
    "lvi",
    "svi",
    "dvi",
    "vb",
    "lvb",
    "svb",
    "dvb",
    "vmin",
    "lvmin",
    "svmin",
    "dvmin",
    "vmax",
    "lvmax",
    "svmax",
    "dvmax",
    "cqw",
    "cqh",
    "cqi",
    "cqb",
    "cqmin",
    "cqmax"
  ]) },
  absoluteLengths: {
    units: /* @__PURE__ */ new Set([
      "cm",
      "mm",
      "q",
      "in",
      "pt",
      "pc",
      "px"
    ]),
    compatible: !0,
    canonicalUnit: "px",
    ratios: {
      cm: 96 / 2.54,
      mm: 96 / 2.54 / 10,
      q: 96 / 2.54 / 40,
      in: 96,
      pc: 16,
      pt: 96 / 72,
      px: 1
    }
  },
  angle: {
    units: /* @__PURE__ */ new Set([
      "deg",
      "grad",
      "rad",
      "turn"
    ]),
    compatible: !0,
    canonicalUnit: "deg",
    ratios: {
      deg: 1,
      grad: 360 / 400,
      rad: 180 / Math.PI,
      turn: 360
    }
  },
  time: {
    units: /* @__PURE__ */ new Set(["s", "ms"]),
    compatible: !0,
    canonicalUnit: "s",
    ratios: {
      s: 1,
      ms: 1 / 1e3
    }
  },
  frequency: {
    units: /* @__PURE__ */ new Set(["hz", "khz"]),
    compatible: !0,
    canonicalUnit: "hz",
    ratios: {
      hz: 1,
      khz: 1e3
    }
  },
  resolution: {
    units: /* @__PURE__ */ new Set([
      "dpi",
      "dpcm",
      "dppx"
    ]),
    compatible: !0,
    canonicalUnit: "dppx",
    ratios: {
      dpi: 1 / 96,
      dpcm: 2.54 / 96,
      dppx: 1
    }
  }
}, os = /* @__PURE__ */ new Set([
  ...L.fontRelativeLengths.units,
  ...L.viewportRelativeLengths.units,
  ...L.absoluteLengths.units
]), ss = L.angle.units, as = L.time.units, ls = L.frequency.units, us = L.resolution.units, cs = /* @__PURE__ */ new Set([
  ...L.absoluteLengths.units,
  ...L.angle.units,
  ...L.time.units,
  ...L.frequency.units,
  ...L.resolution.units
]), Ai = /* @__PURE__ */ new Map();
for (const e of Object.values(L))
  if (e.compatible)
    for (const t of e.units) Ai.set(t, e);
function fr(e) {
  return Ai.get(e.toLowerCase());
}
function Mn(e, t) {
  const r = e.unit === "%" || e.unit === "percent" ? "percent" : e.unit.toLowerCase(), n = t === "%" || t === "percent" ? "percent" : t.toLowerCase();
  if (r === n) return new p(e.value, t);
  const i = e.unit.toLowerCase(), o = e.value, s = fr(i), a = fr(n);
  return !a || s !== a ? null : new p(o * a.ratios[i] / a.ratios[n], t);
}
function it(e) {
  const t = e.toLowerCase();
  return t === "number" ? {} : t === "percent" || t === "%" ? { percent: 1 } : L.absoluteLengths.units.has(t) || L.fontRelativeLengths.units.has(t) || L.viewportRelativeLengths.units.has(t) ? { length: 1 } : L.angle.units.has(t) ? { angle: 1 } : L.time.units.has(t) ? { time: 1 } : L.frequency.units.has(t) ? { frequency: 1 } : L.resolution.units.has(t) ? { resolution: 1 } : t === "fr" ? { flex: 1 } : null;
}
var p = class Me extends A {
  _value;
  _unit;
  constructor(t, r) {
    if (super(), typeof t != "number" || isNaN(t)) throw new TypeError("CSSUnitValue value must be a number");
    if (typeof r != "string") throw new TypeError("CSSUnitValue unit must be a string");
    if (this._value = t, this._unit = r.toLowerCase(), !it(this._unit)) throw new TypeError(`Unknown unit: ${r}`);
  }
  get value() {
    if (!(this instanceof Me)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    return this._value;
  }
  set value(t) {
    if (!(this instanceof Me)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    if (typeof t != "number" || isNaN(t)) throw new TypeError("CSSUnitValue value must be a number");
    this._value = t;
  }
  get unit() {
    if (!(this instanceof Me)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    return this._unit;
  }
  type() {
    return it(this.unit);
  }
  _serialize(t, r, n, i, o) {
    let s = "", a = !1;
    n instanceof Me && (this.unit === n.unit ? this.value < n.value && (a = !0) : (n.value === 0 && this.value < 0, a = !0)), i instanceof Me && (this.unit === i.unit ? this.value > i.value && (a = !0) : (i.value === 0 && this.value > 0, a = !0)), (n && !(n instanceof Me) || i && !(i instanceof Me)) && (a = !0);
    const l = !a && o && this.value < 0;
    return l && (s += "("), this.unit === "number" ? s += `${this.value}` : this.unit === "percent" ? s += `${this.value}%` : s += `${this.value}${this.unit}`, l && (s += ")"), a ? `calc(${s})` : s;
  }
}, on = class Oi {
  _values;
  constructor(t) {
    this._values = [...t];
  }
  get length() {
    return this._values.length;
  }
  static create(t) {
    const r = new Oi(t);
    return new Proxy(r, { get(n, i, o) {
      if (typeof i == "string") {
        const s = Number(i);
        if (Number.isInteger(s) && s >= 0 && s < n._values.length) return n._values[s];
      }
      return Reflect.get(n, i, o);
    } });
  }
  *[Symbol.iterator]() {
    for (const t of this._values) yield t;
  }
  forEach(t, r) {
    this._values.forEach((n, i) => t.call(r, n, i, this));
  }
  entries() {
    return this._values.entries();
  }
  keys() {
    return this._values.keys();
  }
  values() {
    return this._values.values();
  }
}, ue = class sn extends A {
  constructor() {
    if (super(), this.constructor === sn) throw new TypeError("CSSMathValue cannot be directly constructed");
  }
  get operator() {
    throw this instanceof sn ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSMathValue");
  }
};
function vr(e, t) {
  const r = t.map(C);
  if (r.length === 0) throw new DOMException(`${e} requires at least one argument`, "SyntaxError");
  return on.create(r);
}
var fs = {
  length: "px",
  angle: "deg",
  time: "s",
  frequency: "hz",
  resolution: "dppx"
};
function $i(e) {
  if (e instanceof p && cs.has(e.unit)) {
    const t = e.type();
    for (const [r, n] of Object.entries(fs)) if (t[r] === 1) try {
      return e.to(n);
    } catch {
      return e;
    }
  }
  return e;
}
function _i(e, t) {
  const r = (o) => {
    const s = o.type();
    return Object.keys(s).every((a) => a === "percentHint" ? s[a] === void 0 : s[a] === 0) ? 1 : s.percent === 1 ? 2 : 3;
  }, n = r(e), i = r(t);
  return n !== i ? n - i : e instanceof p && t instanceof p && n === 3 ? e.unit.localeCompare(t.unit) : 0;
}
var j = class Zt extends ue {
  _values;
  constructor(...t) {
    super(), this._values = vr("CSSMathSum", t), this.type();
  }
  get values() {
    if (!(this instanceof Zt)) throw new TypeError("Value of 'this' is not a CSSMathSum");
    return this._values;
  }
  get operator() {
    if (!(this instanceof Zt)) throw new TypeError("Value of 'this' is not a CSSMathSum");
    return "sum";
  }
  type() {
    let t = this.values[0].type();
    for (let r = 1; r < this.values.length; r++) {
      const n = this.values[r].type(), i = J(t, n);
      if (!i) throw new TypeError("CSSNumericValues are not of compatible types for addition");
      t = i;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Zt)) throw new TypeError("Value of 'this' is not a CSSMathSum");
    let s = "";
    r || (t ? s += "(" : s += "calc(");
    const a = Array.from(this.values).map($i).sort(_i);
    s += a[0]._serialize(!0, !1, void 0, void 0, !1);
    for (let l = 1; l < a.length; l++) {
      const u = a[l];
      if (u instanceof ue && u.operator === "negate")
        s += " - ", s += u.value._serialize(!0, !1, void 0, void 0, !1);
      else if ("value" in u && "unit" in u && typeof u.value == "number" && u.value < 0) {
        s += " - ";
        const c = new u.constructor(-u.value, u.unit);
        s += c._serialize(!0, !1, void 0, void 0, !1);
      } else
        s += " + ", s += u._serialize(!0, !1, void 0, void 0, !1);
    }
    return r || (s += ")"), s;
  }
}, ve = class Xt extends ue {
  _value;
  constructor(t) {
    super(), this._value = C(t);
  }
  get value() {
    if (!(this instanceof Xt)) throw new TypeError("Value of 'this' is not a CSSMathInvert");
    return this._value;
  }
  get operator() {
    if (!(this instanceof Xt)) throw new TypeError("Value of 'this' is not a CSSMathInvert");
    return "invert";
  }
  type() {
    const t = this.value.type(), r = {};
    for (const n of [
      "length",
      "angle",
      "time",
      "frequency",
      "resolution",
      "flex",
      "percent"
    ]) t[n] !== void 0 && t[n] !== 0 && (r[n] = -t[n]);
    return t.percentHint !== void 0 && (r.percentHint = t.percentHint), r;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Xt)) throw new TypeError("Value of 'this' is not a CSSMathInvert");
    let s = "";
    return r || (t ? s += "(" : s += "calc("), s += "1 / ", s += this.value._serialize(!0, !1, void 0, void 0, !0), r || (s += ")"), s;
  }
}, we = class Qt extends ue {
  _values;
  constructor(...t) {
    super(), this._values = vr("CSSMathProduct", t), this.type();
  }
  get values() {
    if (!(this instanceof Qt)) throw new TypeError("Value of 'this' is not a CSSMathProduct");
    return this._values;
  }
  get operator() {
    if (!(this instanceof Qt)) throw new TypeError("Value of 'this' is not a CSSMathProduct");
    return "product";
  }
  type() {
    let t = nt();
    for (const r of this.values) {
      const n = Pi(t, r.type());
      if (!n) throw new TypeError("Incompatible percent hints");
      t = n;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Qt)) throw new TypeError("Value of 'this' is not a CSSMathProduct");
    let s = "";
    r || (t ? s += "(" : s += "calc(");
    const a = Array.from(this.values).map($i), l = [], u = [];
    for (let h = 0; h < a.length; h++) {
      const m = a[h];
      m instanceof ue ? u.push({
        val: m,
        index: h
      }) : l.push({
        val: m,
        index: h
      });
    }
    l.sort((h, m) => _i(h.val, m.val));
    const c = new Array(a.length);
    for (const h of u) c[h.index] = h.val;
    let f = 0;
    for (let h = 0; h < c.length; h++) c[h] === void 0 && (c[h] = l[f].val, f++);
    s += c[0]._serialize(!0, !1, void 0, void 0, !0);
    for (let h = 1; h < c.length; h++) {
      const m = c[h];
      m instanceof ve ? (s += " / ", s += m.value._serialize(!0, !1, void 0, void 0, !0)) : (s += " * ", s += m._serialize(!0, !1, void 0, void 0, !0));
    }
    return r || (s += ")"), s;
  }
}, Ue = class Jt extends ue {
  _value;
  constructor(t) {
    super(), this._value = C(t);
  }
  get value() {
    if (!(this instanceof Jt)) throw new TypeError("Value of 'this' is not a CSSMathNegate");
    return this._value;
  }
  get operator() {
    if (!(this instanceof Jt)) throw new TypeError("Value of 'this' is not a CSSMathNegate");
    return "negate";
  }
  type() {
    return this.value.type();
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Jt)) throw new TypeError("Value of 'this' is not a CSSMathNegate");
    let s = "";
    return r || (t ? s += "(" : s += "calc("), s += "-", s += this.value._serialize(!0, !1, void 0, void 0, !0), r || (s += ")"), s;
  }
}, ae = class er extends ue {
  _values;
  constructor(...t) {
    super(), this._values = vr("CSSMathMin", t), this.type();
  }
  get values() {
    if (!(this instanceof er)) throw new TypeError("Value of 'this' is not a CSSMathMin");
    return this._values;
  }
  get operator() {
    if (!(this instanceof er)) throw new TypeError("Value of 'this' is not a CSSMathMin");
    return "min";
  }
  type() {
    let t = this.values[0].type();
    for (let r = 1; r < this.values.length; r++) {
      const n = J(t, this.values[r].type());
      if (!n) throw new TypeError("CSSNumericValues are not of compatible types for min");
      t = n;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof er)) throw new TypeError("Value of 'this' is not a CSSMathMin");
    return `min(${Array.from(this.values).map((s) => s._serialize(!0, !0, void 0, void 0, !1)).join(", ")})`;
  }
}, Re = class tr extends ue {
  _values;
  constructor(...t) {
    super(), this._values = vr("CSSMathMax", t), this.type();
  }
  get values() {
    if (!(this instanceof tr)) throw new TypeError("Value of 'this' is not a CSSMathMax");
    return this._values;
  }
  get operator() {
    if (!(this instanceof tr)) throw new TypeError("Value of 'this' is not a CSSMathMax");
    return "max";
  }
  type() {
    let t = this.values[0].type();
    for (let r = 1; r < this.values.length; r++) {
      const n = J(t, this.values[r].type());
      if (!n) throw new TypeError("CSSNumericValues are not of compatible types for max");
      t = n;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof tr)) throw new TypeError("Value of 'this' is not a CSSMathMax");
    return `max(${Array.from(this.values).map((s) => s._serialize(!0, !0, void 0, void 0, !1)).join(", ")})`;
  }
}, Dt = class Fe extends ue {
  _lower;
  _value;
  _upper;
  constructor(t, r, n) {
    super(), this._lower = C(t), this._value = C(r), this._upper = C(n);
    const i = this._lower.type(), o = this._value.type(), s = this._upper.type(), a = J(i, o);
    if (!a || !J(a, s)) throw new TypeError("CSSMathClamp arguments must be of compatible types");
  }
  get lower() {
    if (!(this instanceof Fe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._lower;
  }
  get value() {
    if (!(this instanceof Fe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._value;
  }
  get upper() {
    if (!(this instanceof Fe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._upper;
  }
  get operator() {
    if (!(this instanceof Fe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return "clamp";
  }
  type() {
    return J(J(this.lower.type(), this.value.type()), this.upper.type());
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Fe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return `clamp(${this.lower._serialize(!0, !0, void 0, void 0, !1)}, ${this.value._serialize(!0, !0, void 0, void 0, !1)}, ${this.upper._serialize(!0, !0, void 0, void 0, !1)})`;
  }
}, M = class {
}, ee = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, $ = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, Ii = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, Di = class extends M {
  constructor(e, t = "unrestricted") {
    super(), this.value = e, this.type = t;
  }
  value;
  type;
}, an = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, hs = class extends M {
}, vt = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, kr = class extends M {
}, N = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, H = class extends M {
  constructor(e, t = "integer") {
    super(), this.value = e, this.type = t;
  }
  value;
  type;
}, $e = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, te = class extends M {
  constructor(e, t, r) {
    super(), this.value = e, this.type = t, this.unit = r;
  }
  value;
  type;
  unit;
}, Z = class extends M {
}, ps = class extends M {
}, ds = class extends M {
}, ys = class extends M {
}, ms = class extends M {
}, be = class extends M {
}, Vn = class extends M {
}, Hi = class extends M {
}, O = class extends M {
}, X = class extends M {
}, Ln = class extends M {
}, Ui = class extends M {
}, Ss = class {
  constructor(e) {
    this.input = e;
  }
  input;
  index = 0;
  consume() {
    const e = this.input.codePointAt(this.index);
    return typeof e < "u" && (this.index += String.fromCodePoint(e).length), e;
  }
  reconsume(e) {
    typeof e < "u" && (this.index -= String.fromCodePoint(e).length);
  }
  peek() {
    const e = [];
    let t = this.index;
    for (let r = 0; r < 3 && t < this.input.length; r++) {
      const n = this.input.codePointAt(t);
      if (e.push(n), typeof n < "u") t += String.fromCodePoint(n).length;
      else break;
    }
    return e;
  }
};
function Rn(e) {
  return e === 10;
}
function Ce(e) {
  return Rn(e) || e === 9 || e === 32;
}
function Y(e) {
  return typeof e == "number" && e >= 48 && e <= 57;
}
function ti(e) {
  return typeof e != "number" ? !1 : Y(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function ws(e) {
  return typeof e == "number" && e >= 65 && e <= 90;
}
function gs(e) {
  return typeof e == "number" && e >= 97 && e <= 122;
}
function vs(e) {
  return ws(e) || gs(e);
}
function bs(e) {
  return typeof e == "number" && e >= 128;
}
function hr(e) {
  return vs(e) || bs(e) || e === 95;
}
function Ni(e) {
  return hr(e) || Y(e) || e === 45;
}
function Cs(e) {
  return typeof e != "number" ? !1 : e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function Ne(e, t) {
  return e === 92 && !Rn(t);
}
function rr(e, t, r) {
  return e === 45 ? hr(t) || t === 45 || Ne(t, r) : hr(e) ? !0 : e === 92 ? Ne(e, t) : !1;
}
function Mr(e, t, r) {
  return e === 43 || e === 45 ? Y(t) || t === 46 && Y(r) : Y(e === 46 ? t : e);
}
function br(e) {
  const t = e.consume();
  if (ti(t)) {
    const r = [t];
    for (; ti(e.peek()[0]) && r.length < 6; ) r.push(e.consume());
    Ce(e.peek()[0]) && e.consume();
    const n = String.fromCodePoint(...r), i = parseInt(n, 16);
    return i === 0 || i > 1114111 ? 65533 : i;
  } else return typeof t > "u" ? 65533 : t;
}
function ri(e, t) {
  let r = "";
  for (; ; ) {
    const n = e.consume();
    if (n === t) return new an(r);
    if (typeof n > "u") return new an(r);
    if (n === 10)
      return e.reconsume(n), new hs();
    if (n === 92) {
      const i = e.peek()[0];
      typeof i > "u" || (Rn(i) ? e.consume() : r += String.fromCodePoint(br(e)));
    } else r += String.fromCodePoint(n);
  }
}
function pr(e) {
  let t = "";
  for (; ; ) {
    const r = e.consume();
    if (Ni(r)) t += String.fromCodePoint(r);
    else if (Ne(r, e.peek()[0]))
      e.reconsume(r), t += String.fromCodePoint(br(e));
    else
      return e.reconsume(r), t;
  }
}
function xs(e) {
  let t = "integer", r = "";
  const n = e.peek()[0];
  for ((n === 43 || n === 45) && (r += String.fromCodePoint(e.consume())); Y(e.peek()[0]); ) r += String.fromCodePoint(e.consume());
  const i = e.peek();
  if (i[0] === 46 && Y(i[1]))
    for (r += String.fromCodePoint(e.consume(), e.consume()), t = "number"; Y(e.peek()[0]); ) r += String.fromCodePoint(e.consume());
  const o = e.peek();
  return (o[0] === 69 || o[0] === 101) && ((o[1] === 45 || o[1] === 43) && Y(o[2]) ? (r += String.fromCodePoint(e.consume(), e.consume(), e.consume()), t = "number") : Y(o[1]) && (r += String.fromCodePoint(e.consume(), e.consume()), t = "number")), {
    value: parseFloat(r),
    type: t
  };
}
function Bt(e) {
  const t = xs(e), r = e.peek();
  if (rr(r[0], r[1], r[2])) {
    const n = pr(e);
    return new te(t.value, t.type, n);
  } else return e.peek()[0] === 37 ? (e.consume(), new $e(t.value)) : new H(t.value, t.type);
}
function Vr(e) {
  for (; ; ) {
    const t = e.consume();
    if (t === 41 || typeof t > "u") return;
    Ne(t, e.peek()[0]) && (e.reconsume(t), br(e));
  }
}
function Es(e) {
  let t = "";
  for (; Ce(e.peek()[0]); ) e.consume();
  for (; ; ) {
    const r = e.consume();
    if (r === 41) return new vt(t);
    if (typeof r > "u") return new vt(t);
    if (Ce(r)) {
      for (; Ce(e.peek()[0]); ) e.consume();
      const n = e.peek()[0];
      return n === 41 || typeof n > "u" ? (e.consume(), new vt(t)) : (Vr(e), new kr());
    } else {
      if (r === 34 || r === 39 || r === 40 || Cs(r))
        return Vr(e), new kr();
      if (r === 92)
        if (Ne(r, e.peek()[0])) t += String.fromCodePoint(br(e));
        else
          return Vr(e), new kr();
      else t += String.fromCodePoint(r);
    }
  }
}
function Lr(e) {
  const t = pr(e);
  if (t.toLowerCase() === "url" && e.peek()[0] === 40) {
    for (e.consume(); Ce(e.peek()[0]) && Ce(e.peek()[1]); ) e.consume();
    const r = e.peek()[0], n = e.peek()[1];
    return r === 34 || r === 39 || Ce(r) && (n === 34 || n === 39) ? new $(t) : Es(e);
  } else return e.peek()[0] === 40 ? (e.consume(), new $(t)) : new ee(t);
}
function Ts(e) {
  for (; ; ) {
    const n = e.peek();
    if (n[0] === 47 && n[1] === 42) {
      for (e.consume(), e.consume(); ; ) {
        const i = e.consume();
        if (typeof i > "u") break;
        if (i === 42 && e.peek()[0] === 47) {
          e.consume();
          break;
        }
      }
      continue;
    }
    break;
  }
  const t = e.consume(), r = e.peek();
  if (!(typeof t > "u"))
    if (Ce(t)) {
      for (; Ce(e.peek()[0]); ) e.consume();
      return new Z();
    } else {
      if (t === 34) return ri(e, t);
      if (t === 35)
        if (Ni(r[0]) || Ne(r[0], r[1])) {
          let n = "unrestricted";
          return rr(r[0], r[1], r[2]) && (n = "id"), new Di(pr(e), n);
        } else return new N(String.fromCodePoint(t));
      else return t === 39 ? ri(e, t) : t === 40 ? new O() : t === 41 ? new X() : t === 43 ? Mr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new N(String.fromCodePoint(t)) : t === 44 ? new be() : t === 45 ? Mr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : r[0] === 45 && r[1] === 62 ? (e.consume(), e.consume(), new ds()) : rr(r[0], r[1], r[2]) ? (e.reconsume(t), Lr(e)) : new N(String.fromCodePoint(t)) : t === 46 ? Mr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new N(String.fromCodePoint(t)) : t === 58 ? new ys() : t === 59 ? new ms() : t === 60 ? r[0] === 33 && r[1] === 45 && r[2] === 45 ? (e.consume(), e.consume(), e.consume(), new ps()) : new N(String.fromCodePoint(t)) : t === 64 ? rr(r[0], r[1], r[2]) ? new Ii(pr(e)) : new N(String.fromCodePoint(t)) : t === 91 ? new Vn() : t === 92 ? Ne(r[0], r[1]) ? (e.reconsume(t), Lr(e)) : new N(String.fromCodePoint(t)) : t === 93 ? new Hi() : t === 123 ? new Ln() : t === 125 ? new Ui() : Y(t) ? (e.reconsume(t), Bt(e)) : hr(t) ? (e.reconsume(t), Lr(e)) : new N(String.fromCodePoint(t));
    }
}
function Vt(e) {
  const t = new Ss(e), r = [];
  for (; ; ) {
    const n = Ts(t);
    if (typeof n > "u") return r;
    r.push(n);
  }
}
var ks = /* @__PURE__ */ new Set([
  "px",
  "deg",
  "s",
  "hz",
  "dppx",
  "number",
  "fr"
]), Pn = /* @__PURE__ */ new Set([
  "background-attachment",
  "background-blend-mode",
  "background-clip",
  "background-image",
  "background-origin",
  "background-position",
  "background-repeat",
  "background-size",
  "box-shadow",
  "text-shadow",
  "transition-property",
  "transition-duration",
  "transition-timing-function",
  "transition-delay",
  "animation-name",
  "animation-duration",
  "animation-timing-function",
  "animation-delay",
  "animation-iteration-count",
  "animation-direction",
  "animation-fill-mode",
  "animation-play-state",
  "font-family",
  "font-feature-settings",
  "font-variation-settings",
  "mask-clip",
  "mask-composite",
  "mask-image",
  "mask-mode",
  "mask-origin",
  "mask-position",
  "mask-repeat",
  "mask-size"
]);
function Rr(e) {
  return ks.has(e.toLowerCase());
}
var Pr = null;
function lt() {
  if (!Pr) {
    if (typeof document > "u") return {
      cssText: "",
      length: 0,
      setProperty() {
      },
      getPropertyValue() {
        return "";
      },
      removeProperty() {
      }
    };
    Pr = document.createElement("div").style;
  }
  return Pr;
}
function Ms(e) {
  return e.replace(/-([a-z])/g, (t) => t[1].toUpperCase());
}
function G(e) {
  if (e.startsWith("--")) return !0;
  const t = lt(), r = Ms(e), n = r.charAt(0).toLowerCase() + r.slice(1);
  return r in t || n in t;
}
function ge(e) {
  if (e.startsWith("--")) return !1;
  const t = e.toLowerCase();
  if (t === "all") return !0;
  if (!G(t)) return !1;
  const r = lt();
  return r.cssText = "", r.setProperty(t, "inherit"), r.length > 1;
}
function Vs(e, t) {
  return e.reduce((r, n) => {
    const i = n[t];
    return r.has(i) ? r.get(i).push(n) : r.set(i, [n]), r;
  }, /* @__PURE__ */ new Map());
}
function ni(e, t) {
  const r = [], n = [];
  for (const i of e) t(i) ? r.push(i) : n.push(i);
  return [r, n];
}
function Ve(e, t = {}) {
  function r(n) {
    return Array.from(n).map((i) => Ve(i, t));
  }
  if (e instanceof p) {
    if (e.unit === "percent" && t.percentageReference) {
      const n = e.value / 100 * t.percentageReference.value, i = t.percentageReference.unit;
      return new p(n, i);
    }
    return e instanceof p && e.unit === "em" && t.fontSize && (e = new p(e.value * t.fontSize.value, t.fontSize.unit)), e;
  }
  if (e instanceof V)
    return e.value === "e" ? new p(Math.E, "number") : e.value === "pi" ? new p(Math.PI, "number") : e;
  if (!e.operator) return e;
  switch (e.operator) {
    case "sum":
      e = new j(...r(e.values));
      break;
    case "product":
      e = new we(...r(e.values));
      break;
    case "negate":
      e = new Ue(Ve(e.value, t));
      break;
    case "clamp":
      e = new Dt(Ve(e.lower, t), Ve(e.value, t), Ve(e.upper, t));
      break;
    case "invert":
      e = new ve(Ve(e.value, t));
      break;
    case "min":
      e = new ae(...r(e.values));
      break;
    case "max":
      e = new Re(...r(e.values));
  }
  if (e instanceof ae || e instanceof Re) {
    const n = Array.from(e.values);
    if (n.every((i) => i instanceof p && i.unit !== "percent" && Rr(i.unit) && i.unit === n[0].unit)) {
      const i = e.operator;
      return new p(Math[i](...n.map((o) => o.value)), n[0].unit);
    }
  }
  if (e instanceof ae || e instanceof Re) {
    const n = Array.from(e.values), [i, o] = ni(n, (a) => a instanceof p && a.unit !== "percent"), s = Array.from(Vs(i, "unit").values());
    if (s.some((a) => a.length > 0)) {
      const a = e.operator, l = s.map((u) => new p(Math[a](...u.map(({ value: c }) => c)), u[0].unit));
      e instanceof ae ? e = new ae(...l, ...o) : e = new Re(...l, ...o);
    }
    return n.length === 1 ? n[0] : e;
  }
  if (e instanceof Ue)
    return e.value instanceof Ue ? e.value.value : e;
  if (e instanceof ve)
    return e.value instanceof ve ? e.value.value : e;
  if (e instanceof j) {
    let n = function(o) {
      const s = o.filter((c) => c instanceof p), a = o.filter((c) => !(c instanceof p)), l = /* @__PURE__ */ new Map();
      for (const c of s) {
        const f = fr(c.unit) || c.unit;
        l.has(f) ? l.get(f).push(c) : l.set(f, [c]);
      }
      const u = [];
      for (const [c, f] of l.entries()) if (typeof c == "string") {
        const h = f.reduce((m, { value: w }) => m + w, 0);
        u.push(new p(h, c));
      } else {
        const h = f[0].unit;
        if (f.every((m) => m.unit === h)) {
          const m = f.reduce((w, { value: y }) => w + y, 0);
          u.push(new p(m, h));
        } else {
          const m = c.canonicalUnit, w = f.reduce((y, S) => {
            const x = Mn(S, m);
            return y + (x ? x.value : S.value);
          }, 0);
          u.push(new p(w, m));
        }
      }
      return [...a, ...u];
    }, i = [];
    for (const o of e.values) o instanceof j ? i.push(...o.values) : i.push(o);
    return i = n(i), i.length === 1 ? i[0] : new j(...i);
  }
  if (e instanceof we) {
    let n = [];
    for (const s of e.values) s instanceof we ? n.push(...s.values) : n.push(s);
    const [i, o] = ni(n, (s) => s instanceof p && s.unit === "number");
    if (i.length > 1 && (n = [new p(i.reduce((s, a) => s * a.value, 1), "number"), ...o]), n.length === 2) {
      let s, a;
      for (const l of n) l instanceof p && l.unit === "number" ? s = l : l instanceof j && Array.from(l.values).every((u) => u instanceof p) && (a = l);
      if (s && a) return new j(...Array.from(a.values).map((l) => new p(l.value * s.value, l.unit)));
    }
    if (n.every((s) => s instanceof p && Rr(s.unit) || s instanceof ve && s.value instanceof p && Rr(s.value.unit))) try {
      const s = new we(...n).toSum();
      if (s && s.values.length === 1) return s.values[0];
    } catch (s) {
      if (!(s instanceof TypeError)) throw s;
    }
    return new we(...n);
  }
  return e;
}
function Ls(e, t) {
  const r = { ...e };
  for (const n of Object.keys(t)) {
    const i = t[n];
    if (i !== void 0) {
      const o = r[n];
      if (o !== void 0) {
        const s = o + i;
        s === 0 ? delete r[n] : r[n] = s;
      } else i !== 0 && (r[n] = i);
    }
  }
  return r;
}
function jt(e, t) {
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (const i of r) if (e[i] !== t[i]) return !1;
  return !0;
}
function Rs(e, t) {
  const r = nt();
  for (const o of Object.keys(r))
    o !== "percentHint" && (r[o] = (e[o] || 0) + (t[o] || 0));
  const n = e.percentHint, i = t.percentHint;
  return n && i && n !== i ? null : (r.percentHint = n || i, r);
}
function ii(e) {
  let t = nt();
  for (const [r, n] of Object.entries(e)) {
    const i = it(r);
    if (i === null) return null;
    const o = nt();
    for (const [a, l] of Object.entries(i)) o[a] = l * n;
    const s = Rs(t, o);
    if (s === null) return null;
    t = s;
  }
  return t;
}
function se(e) {
  if (e instanceof p) {
    let { unit: t, value: r } = e;
    const n = fr(t);
    return n && t !== n.canonicalUnit && (r *= n.ratios[t], t = n.canonicalUnit), t === "number" ? [[r, {}]] : [[r, { [t]: 1 }]];
  } else if (e instanceof ve) {
    const t = se(e.value);
    if (t === null || t.length > 1) return null;
    const r = t[0], n = {};
    for (const [i, o] of Object.entries(r[1])) n[i] = -1 * o;
    return t[0] = [1 / r[0], n], t;
  } else if (e instanceof we) {
    let t = [[1, {}]];
    for (const r of e.values) {
      const n = se(r), i = [];
      if (n === null) return null;
      for (const o of t) for (const s of n) i.push([o[0] * s[0], Ls(o[1], s[1])]);
      t = i;
    }
    return t;
  } else if (e instanceof j) {
    const t = [];
    for (const r of e.values) {
      const n = se(r);
      if (n === null) return null;
      for (const i of n) {
        const o = t.find((s) => jt(s[1], i[1]));
        o ? o[0] += i[0] : t.push([i[0], { ...i[1] }]);
      }
    }
    if (t.length > 0) {
      let r = ii(t[0][1]);
      if (r === null) return null;
      for (let n = 1; n < t.length; n++) {
        const i = ii(t[n][1]);
        if (i === null) return null;
        const o = J(r, i);
        if (o === null) return null;
        r = o;
      }
    }
    return t;
  } else if (e instanceof Ue) {
    const t = se(e.value);
    if (t === null) return null;
    for (const r of t) r[0] = -r[0];
    return t;
  } else if (e instanceof ae || e instanceof Re) {
    const t = e instanceof ae, r = [];
    for (const o of e.values) {
      const s = se(o);
      if (s === null || s.length > 1) return null;
      r.push(s);
    }
    if (r.length === 0) return null;
    const n = r[0][0][1];
    for (let o = 1; o < r.length; o++) if (!jt(n, r[o][0][1])) return null;
    let i = r[0][0];
    for (let o = 1; o < r.length; o++) {
      const s = r[o][0];
      t ? s[0] < i[0] && (i = s) : s[0] > i[0] && (i = s);
    }
    return [[i[0], { ...i[1] }]];
  } else if (e instanceof Dt) {
    const t = se(e.lower), r = se(e.value), n = se(e.upper);
    if (t === null || t.length > 1 || r === null || r.length > 1 || n === null || n.length > 1) return null;
    const i = t[0], o = r[0], s = n[0];
    return !jt(i[1], o[1]) || !jt(o[1], s[1]) ? null : [[Math.max(i[0], Math.min(o[0], s[0])), { ...o[1] }]];
  } else return null;
}
function Ps(e, t) {
  if (it(t) === null) throw new DOMException("The string did not match the expected pattern.", "SyntaxError");
  const r = se(e);
  if (!r) throw new TypeError();
  if (r.length > 1) throw new TypeError("Sum has more than one item");
  const n = Mn(zi(r[0]), t);
  if (n === null) throw new TypeError();
  return n;
}
function zi(e) {
  const [t, r] = e, n = Object.entries(r);
  if (n.length > 1) return null;
  if (n.length === 0) return new p(t, "number");
  const i = n[0];
  return i[1] !== 1 ? null : new p(t, i[0]);
}
function As(e, ...t) {
  if (t && t.length) {
    for (const s of t) if (it(s) === null) throw new DOMException(`Invalid unit: ${s}`, "SyntaxError");
    if (new Set(t).size !== t.length) throw new TypeError("Duplicate units are not allowed");
  }
  const r = se(e);
  if (!r) throw new TypeError("Failed to create sum value");
  const n = [];
  for (const s of r) {
    const a = zi(s);
    if (a === null) throw new TypeError("Failed to create CSSUnitValue from sum item");
    n.push(a);
  }
  if (!t || t.length === 0)
    return n.sort((s, a) => s.unit.localeCompare(a.unit)), new j(...n);
  const i = [], o = [...n];
  for (const s of t) {
    let a = 0;
    for (let l = o.length - 1; l >= 0; l--) {
      const u = o[l], c = Mn(u, s);
      c !== null && (a += c.value, o.splice(l, 1));
    }
    i.push(new p(a, s));
  }
  if (o.length > 0) throw new TypeError("Leftover units that were not asked for");
  return new j(...i);
}
var ut = class {
  constructor(e, t) {
    this.name = e, this.values = t;
  }
  name;
  values;
}, An = class {
  constructor(e, t) {
    this.value = e, this.associatedToken = t;
  }
  value;
  associatedToken;
};
function Os(e) {
  if (Array.isArray(e)) return e;
  if (typeof e == "string") return Vt(e);
  throw new TypeError(`Invalid input type ${typeof e}`);
}
function $s(e, t) {
  const r = new ut(e.value, []);
  for (; ; ) {
    const n = t.shift();
    if (n instanceof X) return r;
    if (typeof n > "u") return r;
    t.unshift(n), r.values.push(On(t));
  }
}
function _s(e, t) {
  let r;
  if (t instanceof Ln) r = Ui;
  else if (t instanceof O) r = X;
  else if (t instanceof Vn) r = Hi;
  else return;
  const n = new An([], t);
  for (; ; ) {
    const i = e.shift();
    if (i instanceof r) return n;
    if (typeof i > "u") return n;
    e.unshift(i), n.value.push(On(e));
  }
}
function On(e) {
  const t = e.shift();
  return t instanceof Ln || t instanceof Vn || t instanceof O ? _s(e, t) : t instanceof $ ? $s(t, e) : t;
}
function Is(e) {
  const t = Os(e);
  for (; t[0] instanceof Z; ) t.shift();
  if (typeof t[0] > "u") return null;
  const r = On(t);
  for (; t[0] instanceof Z; ) t.shift();
  return typeof t[0] > "u" ? r : null;
}
function oi(e) {
  if (e instanceof O || e instanceof X) return 6;
  if (e instanceof N) {
    if (e.isUnary) return 5;
    switch (e.value) {
      case "*":
        return 4;
      case "/":
        return 4;
      case "+":
        return 2;
      case "-":
        return 2;
    }
  }
  return 0;
}
function ft(e) {
  return e[e.length - 1];
}
function Ar(e, t, r) {
  const n = ["+", "-"].includes(e.value) ? "ADDITION" : "MULTIPLICATION", i = t && t.type === n ? t.values : [t], o = r && r.type === n ? r.values : [r];
  return e.value === "-" ? o[0] = {
    type: "NEGATE",
    value: o[0]
  } : e.value === "/" && (o[0] = {
    type: "INVERT",
    value: o[0]
  }), {
    type: n,
    values: [...i, ...o]
  };
}
function Ds(e) {
  const t = [], r = [];
  let n = null;
  for (; e.length; ) {
    const i = e.shift();
    if (i instanceof H || i instanceof te || i instanceof $e || i instanceof ut || i instanceof An || i instanceof ee)
      r.push(i), n = i;
    else if (i instanceof N && [
      "*",
      "/",
      "+",
      "-"
    ].includes(i.value)) {
      if (n === null || n instanceof O || n instanceof N && [
        "*",
        "/",
        "+",
        "-"
      ].includes(n.value)) {
        i.value === "-" && (i.isUnary = !0, t.push(i));
        continue;
      }
      for (; t.length && !(ft(t) instanceof O) && oi(ft(t)) > oi(i); ) {
        const o = t.pop();
        if (o.isUnary) {
          const s = r.pop();
          r.push({
            type: "NEGATE",
            value: s
          });
        } else {
          const s = r.pop(), a = r.pop();
          r.push(Ar(o, a, s));
        }
      }
      t.push(i), n = i;
    } else if (i instanceof O)
      t.push(i), n = i;
    else if (i instanceof X) {
      if (!t.length) return null;
      for (; !(ft(t) instanceof O); ) {
        const o = t.pop();
        if (o.isUnary) {
          const s = r.pop();
          r.push({
            type: "NEGATE",
            value: s
          });
        } else {
          const s = r.pop(), a = r.pop();
          r.push(Ar(o, a, s));
        }
      }
      if (!(ft(t) instanceof O)) return null;
      t.pop(), n = i;
    } else if (!(i instanceof Z))
      return null;
  }
  for (; t.length; ) {
    if (ft(t) instanceof O) return null;
    const i = t.pop();
    if (i.isUnary) {
      const o = r.pop();
      r.push({
        type: "NEGATE",
        value: o
      });
    } else {
      const o = r.pop(), s = r.pop();
      r.push(Ar(i, s, o));
    }
  }
  return r[0];
}
function yt(e) {
  if (e.type === "ADDITION") return new j(...e.values.map((t) => yt(t)));
  if (e.type === "MULTIPLICATION") return new we(...e.values.map((t) => yt(t)));
  if (e.type === "NEGATE") return new Ue(yt(e.value));
  if (e.type === "INVERT") return new ve(yt(e.value));
  if (e instanceof An) return $n(new ut("calc", e.value));
  if (e instanceof ee) {
    if (e.value === "e") return new p(Math.E, "number");
    if (e.value === "pi") return new p(Math.PI, "number");
    throw new DOMException("Invalid math expression", "SyntaxError");
  } else return Bi(e);
}
function Hs(e) {
  const t = [];
  let r = [];
  for (const n of e) n instanceof be ? (t.push(r), r = []) : r.push(n);
  return t.push(r), t;
}
function $n(e) {
  if (e.name === "min" || e.name === "max" || e.name === "clamp") {
    const n = Hs(e.values).map((i) => {
      if (i.filter((o) => !(o instanceof Z)).length === 0) throw new DOMException("Empty argument in math function", "SyntaxError");
      return Ve($n(new ut("calc", i)));
    });
    if (e.name === "min") return new ae(...n);
    if (e.name === "max") return new Re(...n);
    if (n.length !== 3) throw new DOMException("clamp() requires exactly 3 arguments", "SyntaxError");
    return new Dt(n[0], n[1], n[2]);
  }
  if (e.name !== "calc") throw new DOMException("Expected calc(), min(), max() or clamp()", "SyntaxError");
  const t = yt(Ds([...e.values]));
  let r;
  try {
    r = Ve(t);
  } catch {
    throw new DOMException("Failed to simplify calculation", "SyntaxError");
  }
  return r instanceof p ? new j(r) : r;
}
function Bi(e) {
  if (e instanceof ut && [
    "calc",
    "min",
    "max",
    "clamp"
  ].includes(e.name)) return $n(e);
  if (e instanceof H) return new p(e.value, "number");
  if (e instanceof $e) return new p(e.value, "percent");
  if (e instanceof te) return new p(e.value, e.unit);
  throw new DOMException("Invalid numeric token", "SyntaxError");
}
function _n(e) {
  const t = Is(e);
  if (t === null) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (!(t instanceof H || t instanceof $e || t instanceof te || t instanceof ut)) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (t instanceof te && it(t.unit) === null)
    throw new DOMException("Invalid unit", "SyntaxError");
  try {
    return Bi(t);
  } catch (r) {
    throw r instanceof TypeError || r instanceof RangeError ? new DOMException(r.message, "SyntaxError") : r;
  }
}
ts({
  UnitValue: p,
  MathSum: j,
  MathProduct: we,
  MathNegate: Ue,
  MathInvert: ve,
  MathMin: ae,
  MathMax: Re,
  MathClamp: Dt
});
es({
  parse: _n,
  to: Ps,
  toSum: As
});
var Te = class We {
  constructor() {
    if (this.constructor === We) throw new TypeError("CSSTransformComponent cannot be directly constructed");
  }
  get is2D() {
    throw this instanceof We ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  set is2D(t) {
    throw this instanceof We ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toMatrix() {
    throw this instanceof We ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toString() {
    throw this instanceof We ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
};
function tt(e) {
  return typeof e == "number" ? !0 : gr(e.type());
}
var ln = class re extends v {
  _components;
  constructor(t) {
    if (super(), !Array.isArray(t) || t.length === 0) throw new TypeError("CSSTransformValue constructor requires a non-empty sequence of CSSTransformComponents");
    return this._components = [...t], new Proxy(this, {
      get(r, n, i) {
        if (typeof n == "string") {
          const o = Number(n);
          if (Number.isInteger(o) && o >= 0 && o < r._components.length) return r._components[o];
        }
        return Reflect.get(r, n, i);
      },
      set(r, n, i, o) {
        if (typeof n == "string") {
          const s = Number(n);
          if (Number.isInteger(s) && s >= 0) {
            if (s > r._components.length) throw new RangeError("Index out of range");
            return r._components[s] = i, !0;
          }
        }
        return Reflect.set(r, n, i, o);
      }
    });
  }
  get length() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.length;
  }
  get is2D() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.every((t) => t.is2D);
  }
  toMatrix() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    let t = new DOMMatrix();
    for (const r of this._components) t.multiplySelf(r.toMatrix());
    return t;
  }
  *[Symbol.iterator]() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    for (const t of this._components) yield t;
  }
  entries() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.entries();
  }
  keys() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.keys();
  }
  values() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.values();
  }
  forEach(t, r) {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    this._components.forEach((n, i) => t.call(r, n, i, this));
  }
  toString() {
    if (!(this instanceof re)) throw new TypeError("Value of 'this' is not a CSSTransformValue");
    return this._components.map((t) => t.toString()).join(" ");
  }
}, Ke = class ne extends Te {
  _x;
  _y;
  _z;
  _is2D;
  constructor(t, r, n) {
    super(), this.x = t, this.y = r, n !== void 0 ? (this.z = n, this._is2D = !1) : (this._z = new p(0, "px"), this._is2D = !0);
  }
  get x() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._x;
  }
  set x(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof A) || !ei(t.type())) throw new TypeError("CSSTranslate.x must be a length or percentage");
    this._x = t;
  }
  get y() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof A) || !ei(t.type())) throw new TypeError("CSSTranslate.y must be a length or percentage");
    this._y = t;
  }
  get z() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof A) || !kn(t.type())) throw new TypeError("CSSTranslate.z must be a length");
    this._z = t;
  }
  get is2D() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    this._is2D = t, t && (this._z = new p(0, "px"));
  }
  toMatrix() {
    if (this.is2D) {
      const t = this.x.to("px").value, r = this.y.to("px").value;
      return new DOMMatrix([
        1,
        0,
        0,
        1,
        t,
        r
      ]);
    } else {
      const t = this.x.to("px").value, r = this.y.to("px").value, n = this.z.to("px").value, i = new DOMMatrix();
      return i.translateSelf(t, r, n), i;
    }
  }
  toString() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this.is2D ? `translate(${this.x.toString()}, ${this.y.toString()})` : `translate3d(${this.x.toString()}, ${this.y.toString()}, ${this.z.toString()})`;
  }
}, Ge = class K extends Te {
  _x;
  _y;
  _z;
  _angle;
  _is2D;
  constructor(t, r, n, i) {
    super(), typeof r > "u" ? (this.angle = t, this.x = 0, this.y = 0, this.z = 1, this._is2D = !0) : (this.x = t, this.y = r, this.z = n, this.angle = i, this._is2D = !1);
  }
  get x() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._x;
  }
  set x(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!tt(t)) throw new TypeError("CSSRotate.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!tt(t)) throw new TypeError("CSSRotate.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!tt(t)) throw new TypeError("CSSRotate.z must be a number");
    this._z = C(t);
  }
  get angle() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._angle;
  }
  set angle(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSRotate.angle must be an angle");
    this._angle = t;
  }
  get is2D() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    this._is2D = t, t && (this.x = 0, this.y = 0, this.z = 1);
  }
  toMatrix() {
    const t = this.angle.to("deg").value;
    if (this.is2D) {
      const r = new DOMMatrix();
      return r.rotateSelf(t), r;
    } else {
      const r = C(this.x).to("number").value, n = C(this.y).to("number").value, i = C(this.z).to("number").value, o = new DOMMatrix();
      return o.rotateAxisAngleSelf(r, n, i, t), o;
    }
  }
  toString() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this.is2D ? `rotate(${this.angle.toString()})` : `rotate3d(${C(this.x).toString()}, ${C(this.y).toString()}, ${C(this.z).toString()}, ${this.angle.toString()})`;
  }
}, Ye = class ie extends Te {
  _x;
  _y;
  _z;
  _is2D;
  constructor(t, r, n) {
    super(), this.x = t, this.y = r, n !== void 0 ? (this.z = n, this._is2D = !1) : (this.z = 1, this._is2D = !0);
  }
  get x() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._x;
  }
  set x(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!tt(t)) throw new TypeError("CSSScale.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!tt(t)) throw new TypeError("CSSScale.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!tt(t)) throw new TypeError("CSSScale.z must be a number");
    this._z = C(t);
  }
  get is2D() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    this._is2D = t, t && (this.z = 1);
  }
  toMatrix() {
    const t = C(this.x).to("number").value, r = C(this.y).to("number").value;
    if (this.is2D) return new DOMMatrix([
      t,
      0,
      0,
      r,
      0,
      0
    ]);
    {
      const n = C(this.z).to("number").value, i = new DOMMatrix();
      return i.scaleSelf(t, r, n), i;
    }
  }
  toString() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this.is2D ? `scale(${C(this.x).toString()}, ${C(this.y).toString()})` : `scale3d(${C(this.x).toString()}, ${C(this.y).toString()}, ${C(this.z).toString()})`;
  }
}, ji = class Ze extends Te {
  _ax;
  _ay;
  constructor(t, r) {
    super(), this.ax = t, this.ay = r;
  }
  get ax() {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ax;
  }
  set ax(t) {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSSkew");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSSkew.ax must be an angle");
    this._ax = t;
  }
  get ay() {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ay;
  }
  set ay(t) {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSSkew");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSSkew.ay must be an angle");
    this._ay = t;
  }
  get is2D() {
    return !0;
  }
  set is2D(t) {
  }
  toMatrix() {
    const t = this.ax.to("deg").value, r = this.ay.to("deg").value, n = new DOMMatrix();
    return n.b = Math.tan(r * Math.PI / 180), n.c = Math.tan(t * Math.PI / 180), n;
  }
  toString() {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this.ay instanceof p && this.ay.value === 0 ? `skew(${this.ax.toString()})` : `skew(${this.ax.toString()}, ${this.ay.toString()})`;
  }
}, qi = class nr extends Te {
  _ax;
  constructor(t) {
    super(), this.ax = t;
  }
  get ax() {
    if (!(this instanceof nr)) throw new TypeError("Value of 'this' is not a CSSSkewX");
    return this._ax;
  }
  set ax(t) {
    if (!(this instanceof nr)) throw new TypeError("Value of 'this' is not a CSSSkewX");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSSkewX.ax must be an angle");
    this._ax = t;
  }
  get is2D() {
    return !0;
  }
  set is2D(t) {
  }
  toMatrix() {
    const t = this.ax.to("deg").value, r = new DOMMatrix();
    return r.c = Math.tan(t * Math.PI / 180), r;
  }
  toString() {
    if (!(this instanceof nr)) throw new TypeError("Value of 'this' is not a CSSSkewX");
    return `skewX(${this.ax.toString()})`;
  }
}, Fi = class ir extends Te {
  _ay;
  constructor(t) {
    super(), this.ay = t;
  }
  get ay() {
    if (!(this instanceof ir)) throw new TypeError("Value of 'this' is not a CSSSkewY");
    return this._ay;
  }
  set ay(t) {
    if (!(this instanceof ir)) throw new TypeError("Value of 'this' is not a CSSSkewY");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSSkewY.ay must be an angle");
    this._ay = t;
  }
  get is2D() {
    return !0;
  }
  set is2D(t) {
  }
  toMatrix() {
    const t = this.ay.to("deg").value, r = new DOMMatrix();
    return r.b = Math.tan(t * Math.PI / 180), r;
  }
  toString() {
    if (!(this instanceof ir)) throw new TypeError("Value of 'this' is not a CSSSkewY");
    return `skewY(${this.ay.toString()})`;
  }
}, Wi = class or extends Te {
  _length;
  constructor(t) {
    super(), this.length = t;
  }
  get length() {
    if (!(this instanceof or)) throw new TypeError("Value of 'this' is not a CSSPerspective");
    return this._length;
  }
  set length(t) {
    if (!(this instanceof or)) throw new TypeError("Value of 'this' is not a CSSPerspective");
    let r;
    if (typeof t == "string")
      if (t.toLowerCase() === "none") r = new V("none");
      else throw new TypeError('CSSPerspective length must be a length or "none"');
    else r = t;
    if (r instanceof V) {
      if (r.value !== "none") throw new TypeError("CSSPerspective length keyword must be 'none'");
    } else if (r instanceof A) {
      if (!kn(r.type())) throw new TypeError("CSSPerspective length must be a length");
    } else throw new TypeError('CSSPerspective length must be a length or "none"');
    this._length = r;
  }
  get is2D() {
    return !1;
  }
  set is2D(t) {
  }
  toMatrix() {
    const t = new DOMMatrix();
    if (this.length instanceof V) return t;
    const r = this.length.to("px").value;
    return r !== 0 && (t.m34 = -1 / r), t;
  }
  toString() {
    if (!(this instanceof or)) throw new TypeError("Value of 'this' is not a CSSPerspective");
    if (this.length instanceof A) {
      const t = new p(0, "px");
      return `perspective(${this.length._serialize(!1, !1, t)})`;
    }
    return `perspective(${this.length.toString()})`;
  }
}, un = class Xe extends Te {
  _matrix;
  _is2D;
  constructor(t, r) {
    super(), this.matrix = DOMMatrix.fromMatrix(t);
    let n;
    r && typeof r == "object" && (n = r.is2D), this.is2D = typeof n == "boolean" ? n : t.is2D;
  }
  get matrix() {
    if (!(this instanceof Xe)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._matrix;
  }
  set matrix(t) {
    if (!(this instanceof Xe)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    if (!(t instanceof DOMMatrix)) throw new TypeError("CSSMatrixComponent.matrix must be a DOMMatrix");
    this._matrix = t;
  }
  get is2D() {
    if (!(this instanceof Xe)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof Xe)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    this._is2D = t;
  }
  toMatrix() {
    return this.is2D ? new DOMMatrix([
      this.matrix.a,
      this.matrix.b,
      this.matrix.c,
      this.matrix.d,
      this.matrix.e,
      this.matrix.f
    ]) : DOMMatrix.fromMatrix(this.matrix);
  }
  toString() {
    if (!(this instanceof Xe)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this.is2D ? `matrix(${this.matrix.a}, ${this.matrix.b}, ${this.matrix.c}, ${this.matrix.d}, ${this.matrix.e}, ${this.matrix.f})` : `matrix3d(${this.matrix.m11}, ${this.matrix.m12}, ${this.matrix.m13}, ${this.matrix.m14}, ${this.matrix.m21}, ${this.matrix.m22}, ${this.matrix.m23}, ${this.matrix.m24}, ${this.matrix.m31}, ${this.matrix.m32}, ${this.matrix.m33}, ${this.matrix.m34}, ${this.matrix.m41}, ${this.matrix.m42}, ${this.matrix.m43}, ${this.matrix.m44})`;
  }
}, cn = null;
function Us(e) {
  cn = e;
}
var ke = class Ki extends v {
  constructor() {
    if (super(), this.constructor === Ki) throw new TypeError("CSSColorValue cannot be directly constructed");
  }
  static parse(t) {
    if (arguments.length < 1) throw new TypeError(`Failed to execute 'parse' on 'CSSColorValue': 1 argument required, but only ${arguments.length} present.`);
    if (!cn) throw new Error("Color parser not registered. Make sure to import the index entry point.");
    return cn(t);
  }
};
function Or(e) {
  return typeof e == "string" ? new V(e) : e instanceof V ? e : C(e);
}
function Ht(e, t, r, n, i, o = ["none"]) {
  if (e === void 0) {
    if (o.includes("undefined")) return new V("undefined");
    throw new DOMException(`${t} cannot be undefined`, "SyntaxError");
  }
  if (typeof e == "string") try {
    const s = A.parse(e);
    if (!r(s)) throw new DOMException(`${t} ${n}`, "SyntaxError");
    return s;
  } catch (s) {
    const a = e.toLowerCase();
    if (o.includes(a)) return new V(a);
    throw s instanceof DOMException && s.name === "SyntaxError" ? s : new DOMException(`Invalid string for ${t}: ${e}`, "SyntaxError");
  }
  if (e instanceof V) return e;
  if (typeof e == "number") return i(e);
  if (e instanceof A) {
    if (!r(e)) throw new DOMException(`${t} ${n}`, "SyntaxError");
    return e;
  }
  throw new DOMException(`Invalid value for ${t}`, "SyntaxError");
}
function _(e, t) {
  return Ht(e, t, (r) => wr(r.type()), "must be a percent", (r) => new p(r * 100, "percent"));
}
function $r(e, t) {
  return Ht(e, t, (r) => wr(r.type()) || gr(r.type()), "must be a number or percent", (r) => new p(r * 100, "percent"));
}
function Ns(e) {
  return Ht(e, "CSSHSL.h", (t) => Oe(t.type()) || gr(t.type()), "must be an angle or a number", (t) => new p(t, "deg"), ["none", "undefined"]);
}
function zs(e) {
  if (e === void 0 || typeof e == "number" || typeof e == "string" || e instanceof V) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!(e instanceof A)) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!Oe(e.type())) throw new DOMException("CSSHWB.h must be an angle", "SyntaxError");
  return e;
}
function dr(e, t) {
  return Ht(e, t, (r) => wr(r.type()) || gr(r.type()), "must be a number or percent", (r) => new p(r, "number"));
}
function Gi(e) {
  return Ht(e, "CSSLCH.h", (t) => Oe(t.type()), "must be an angle", (t) => new p(t, "deg"));
}
var sr = class fe extends ke {
  _r;
  _g;
  _b;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.r = t, this.g = r, this.b = n, this.alpha = i;
  }
  get r() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._r;
  }
  set r(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._r = $r(t, "CSSRGB.r");
  }
  get g() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._g;
  }
  set g(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._g = $r(t, "CSSRGB.g");
  }
  get b() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._b = $r(t, "CSSRGB.b");
  }
  get alpha() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._alpha = _(t, "CSSRGB.alpha");
  }
  toString() {
    const t = this.r.toString(), r = this.g.toString(), n = this.b.toString();
    let i = 1;
    return this.alpha instanceof p && (this.alpha.unit === "percent" ? i = this.alpha.value / 100 : this.alpha.unit === "number" && (i = this.alpha.value)), i === 1 ? `rgb(${t}, ${r}, ${n})` : `rgba(${t}, ${r}, ${n}, ${i})`;
  }
}, Yi = class he extends ke {
  _h;
  _s;
  _l;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.h = t, this.s = r, this.l = n, this.alpha = i;
  }
  get h() {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    return this._h;
  }
  set h(t) {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    this._h = Ns(t);
  }
  get s() {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    return this._s;
  }
  set s(t) {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    this._s = _(t, "CSSHSL.s");
  }
  get l() {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    return this._l;
  }
  set l(t) {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    this._l = _(t, "CSSHSL.l");
  }
  get alpha() {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof he)) throw new TypeError("Value of 'this' is not a CSSHSL");
    this._alpha = _(t, "CSSHSL.alpha");
  }
  toString() {
    return `hsl(${this.h.toString()} ${this.s.toString()} ${this.l.toString()} / ${this.alpha.toString()})`;
  }
}, Zi = class pe extends ke {
  _h;
  _w;
  _b;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.h = t, this.w = r, this.b = n, this.alpha = i;
  }
  get h() {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    return this._h;
  }
  set h(t) {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    this._h = zs(t);
  }
  get w() {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    return this._w;
  }
  set w(t) {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    this._w = _(t, "CSSHWB.w");
  }
  get b() {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    this._b = _(t, "CSSHWB.b");
  }
  get alpha() {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof pe)) throw new TypeError("Value of 'this' is not a CSSHWB");
    this._alpha = _(t, "CSSHWB.alpha");
  }
  toString() {
    return `hwb(${this.h.toString()} ${this.w.toString()} ${this.b.toString()} / ${this.alpha.toString()})`;
  }
}, Xi = class de extends ke {
  _l;
  _a;
  _b;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.l = t, this.a = r, this.b = n, this.alpha = i;
  }
  get l() {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    return this._l;
  }
  set l(t) {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    this._l = _(t, "CSSLab.l");
  }
  get a() {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    return this._a;
  }
  set a(t) {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    this._a = dr(t, "CSSLab.a");
  }
  get b() {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    this._b = dr(t, "CSSLab.b");
  }
  get alpha() {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof de)) throw new TypeError("Value of 'this' is not a CSSLab");
    this._alpha = _(t, "CSSLab.alpha");
  }
  toString() {
    return `lab(${this.l.toString()} ${this.a.toString()} ${this.b.toString()} / ${this.alpha.toString()})`;
  }
}, Qi = class ye extends ke {
  _l;
  _c;
  _h;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.l = t, this.c = r, this.h = n, this.alpha = i;
  }
  get l() {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    return this._l;
  }
  set l(t) {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    this._l = _(t, "CSSLCH.l");
  }
  get c() {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    return this._c;
  }
  set c(t) {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    this._c = _(t, "CSSLCH.c");
  }
  get h() {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    return this._h;
  }
  set h(t) {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    this._h = Gi(t);
  }
  get alpha() {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof ye)) throw new TypeError("Value of 'this' is not a CSSLCH");
    this._alpha = _(t, "CSSLCH.alpha");
  }
  toString() {
    return `lch(${this.l.toString()} ${this.c.toString()} ${this.h.toString()} / ${this.alpha.toString()})`;
  }
}, Ji = class me extends ke {
  _l;
  _a;
  _b;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.l = t, this.a = r, this.b = n, this.alpha = i;
  }
  get l() {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    return this._l;
  }
  set l(t) {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    this._l = _(t, "CSSOKLab.l");
  }
  get a() {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    return this._a;
  }
  set a(t) {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    this._a = dr(t, "CSSOKLab.a");
  }
  get b() {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    this._b = dr(t, "CSSOKLab.b");
  }
  get alpha() {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof me)) throw new TypeError("Value of 'this' is not a CSSOKLab");
    this._alpha = _(t, "CSSOKLab.alpha");
  }
  toString() {
    return `oklab(${this.l.toString()} ${this.a.toString()} ${this.b.toString()} / ${this.alpha.toString()})`;
  }
}, eo = class Se extends ke {
  _l;
  _c;
  _h;
  _alpha;
  constructor(t, r, n, i = 1) {
    super(), this.l = t, this.c = r, this.h = n, this.alpha = i;
  }
  get l() {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    return this._l;
  }
  set l(t) {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    this._l = _(t, "CSSOKLCH.l");
  }
  get c() {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    return this._c;
  }
  set c(t) {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    this._c = _(t, "CSSOKLCH.c");
  }
  get h() {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    return this._h;
  }
  set h(t) {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    this._h = Gi(t);
  }
  get alpha() {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof Se)) throw new TypeError("Value of 'this' is not a CSSOKLCH");
    this._alpha = _(t, "CSSOKLCH.alpha");
  }
  toString() {
    return `oklch(${this.l.toString()} ${this.c.toString()} ${this.h.toString()} / ${this.alpha.toString()})`;
  }
}, to = class De extends ke {
  _colorSpace;
  _channels;
  _alpha;
  constructor(t, r, n = 1) {
    super(), this.colorSpace = typeof t == "string" ? new V(t) : t, this._channels = r.map(Or), this.alpha = Or(n);
  }
  get colorSpace() {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._colorSpace;
  }
  set colorSpace(t) {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof V)) throw new TypeError("CSSColor.colorSpace must be a CSSKeywordValue");
    this._colorSpace = t;
  }
  get channels() {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._channels;
  }
  set channels(t) {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!Array.isArray(t)) throw new TypeError("CSSColor.channels must be an array");
    this._channels = t.map(Or);
  }
  get alpha() {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof De)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof A) && !(t instanceof V)) throw new TypeError("CSSColor.alpha must be a CSSNumericValue or CSSKeywordValue");
    this._alpha = t;
  }
  toString() {
    const t = this.channels.map((r) => r.toString()).join(" ");
    return `color(${this.colorSpace.toString()} ${t} / ${this.alpha.toString()})`;
  }
};
function Bs(e, t) {
  if (e.toLowerCase().startsWith("--")) return !1;
  const r = lt();
  r.cssText = "";
  try {
    if (r.setProperty(e, t.toString()), r.getPropertyValue(e) !== "") return !1;
  } catch {
  }
  r.cssText = "";
  try {
    return r.setProperty(e, `calc(${t.toString()})`), r.getPropertyValue(e) !== "";
  } catch {
  }
  return !1;
}
function si(e, t) {
  const r = e.toLowerCase();
  if (!Pn.has(r) && t.length > 1) throw new TypeError(`Property ${e} is not list-valued and cannot accept multiple values`);
  if (t.length > 1) for (const l of t) {
    if (l instanceof He) throw new TypeError("Cannot mix CSSUnparsedValue with other values");
    if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot mix variable references with other values");
  }
  function n(l) {
    const u = l.unit;
    return u === "number" ? new p(1, "number") : u === "percent" ? new p(1, "percent") : os.has(u) ? new p(1, "px") : ss.has(u) ? new p(1, "deg") : as.has(u) ? new p(1, "s") : ls.has(u) ? new p(1, "Hz") : us.has(u) ? new p(1, "dpi") : u === "fr" ? new p(1, "fr") : l;
  }
  const i = [], o = [];
  for (const l of t) if (typeof l == "string")
    i.push(l), o.push(l);
  else {
    if (l._associatedProperty && l._associatedProperty !== r) throw new TypeError(`CSSStyleValue is associated with ${l._associatedProperty}, not ${e}`);
    l instanceof p ? (Bs(e, l) ? i.push(`calc(${l.toString()})`) : i.push(l.toString()), o.push(n(l).toString())) : (i.push(l.toString()), o.push(l.toString()));
  }
  const s = i.join(", "), a = o.join(", ");
  if (!r.startsWith("--")) {
    const l = lt();
    if (l.cssText = "", l.setProperty(e, a), l.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${s}`);
  }
  return s;
}
var fn = {
  animation: [
    "animation-name",
    "animation-duration",
    "animation-timing-function",
    "animation-delay",
    "animation-iteration-count",
    "animation-direction",
    "animation-fill-mode",
    "animation-play-state"
  ],
  "animation-range": ["animation-range-start", "animation-range-end"],
  background: [
    "background-image",
    "background-position",
    "background-size",
    "background-repeat",
    "background-origin",
    "background-clip",
    "background-attachment",
    "background-color"
  ],
  "background-position": ["background-position-x", "background-position-y"],
  border: [
    "border-width",
    "border-style",
    "border-color"
  ],
  "border-block": ["border-block-start", "border-block-end"],
  "border-block-color": ["border-block-start-color", "border-block-end-color"],
  "border-block-end": [
    "border-block-end-width",
    "border-block-end-style",
    "border-block-end-color"
  ],
  "border-block-start": [
    "border-block-start-width",
    "border-block-start-style",
    "border-block-start-color"
  ],
  "border-block-style": ["border-block-start-style", "border-block-end-style"],
  "border-block-width": ["border-block-start-width", "border-block-end-width"],
  "border-bottom": [
    "border-bottom-width",
    "border-bottom-style",
    "border-bottom-color"
  ],
  "border-color": [
    "border-top-color",
    "border-right-color",
    "border-bottom-color",
    "border-left-color"
  ],
  "border-image": [
    "border-image-source",
    "border-image-slice",
    "border-image-width",
    "border-image-outset",
    "border-image-repeat"
  ],
  "border-inline": ["border-inline-start", "border-inline-end"],
  "border-inline-color": ["border-inline-start-color", "border-inline-end-color"],
  "border-inline-end": [
    "border-inline-end-width",
    "border-inline-end-style",
    "border-inline-end-color"
  ],
  "border-inline-start": [
    "border-inline-start-width",
    "border-inline-start-style",
    "border-inline-start-color"
  ],
  "border-inline-style": ["border-inline-start-style", "border-inline-end-style"],
  "border-inline-width": ["border-inline-start-width", "border-inline-end-width"],
  "border-left": [
    "border-left-width",
    "border-left-style",
    "border-left-color"
  ],
  "border-radius": [
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius"
  ],
  "border-right": [
    "border-right-width",
    "border-right-style",
    "border-right-color"
  ],
  "border-style": [
    "border-top-style",
    "border-right-style",
    "border-bottom-style",
    "border-left-style"
  ],
  "border-top": [
    "border-top-width",
    "border-top-style",
    "border-top-color"
  ],
  "border-width": [
    "border-top-width",
    "border-right-width",
    "border-bottom-width",
    "border-left-width"
  ],
  "column-rule": [
    "column-rule-width",
    "column-rule-style",
    "column-rule-color"
  ],
  columns: ["column-width", "column-count"],
  cue: ["cue-before", "cue-after"],
  "event-trigger": ["event-trigger-name", "event-trigger-source"],
  flex: [
    "flex-grow",
    "flex-shrink",
    "flex-basis"
  ],
  "flex-flow": ["flex-direction", "flex-wrap"],
  font: [
    "font-style",
    "font-variant",
    "font-weight",
    "font-stretch",
    "font-size",
    "line-height",
    "font-family"
  ],
  "font-variant": [
    "font-variant-ligatures",
    "font-variant-alternates",
    "font-variant-caps",
    "font-variant-numeric",
    "font-variant-east-asian"
  ],
  gap: ["row-gap", "column-gap"],
  grid: [
    "grid-template-rows",
    "grid-template-columns",
    "grid-template-areas",
    "grid-auto-rows",
    "grid-auto-columns",
    "grid-auto-flow"
  ],
  "grid-area": [
    "grid-row-start",
    "grid-column-start",
    "grid-row-end",
    "grid-column-end"
  ],
  "grid-column": ["grid-column-start", "grid-column-end"],
  "grid-gap": ["grid-row-gap", "grid-column-gap"],
  "grid-row": ["grid-row-start", "grid-row-end"],
  "grid-template": [
    "grid-template-rows",
    "grid-template-columns",
    "grid-template-areas"
  ],
  inset: [
    "top",
    "right",
    "bottom",
    "left"
  ],
  "inset-block": ["inset-block-start", "inset-block-end"],
  "inset-inline": ["inset-inline-start", "inset-inline-end"],
  "list-style": [
    "list-style-type",
    "list-style-position",
    "list-style-image"
  ],
  margin: [
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left"
  ],
  "margin-block": ["margin-block-start", "margin-block-end"],
  "margin-inline": ["margin-inline-start", "margin-inline-end"],
  mask: [
    "mask-image",
    "mask-mode",
    "mask-position",
    "mask-size",
    "mask-repeat",
    "mask-origin",
    "mask-clip"
  ],
  "mask-border": [
    "mask-border-source",
    "mask-border-slice",
    "mask-border-width",
    "mask-border-outset",
    "mask-border-repeat",
    "mask-border-mode"
  ],
  offset: [
    "offset-position",
    "offset-path",
    "offset-distance",
    "offset-anchor",
    "offset-rotate"
  ],
  outline: [
    "outline-width",
    "outline-style",
    "outline-color"
  ],
  padding: [
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left"
  ],
  "padding-block": ["padding-block-start", "padding-block-end"],
  "padding-inline": ["padding-inline-start", "padding-inline-end"],
  pause: ["pause-before", "pause-after"],
  "place-content": ["align-content", "justify-content"],
  "place-items": ["align-items", "justify-items"],
  "place-self": ["align-self", "justify-self"],
  "position-try": ["position-try-order", "position-try-fallbacks"],
  rest: ["rest-before", "rest-after"],
  "scroll-margin": [
    "scroll-margin-top",
    "scroll-margin-right",
    "scroll-margin-bottom",
    "scroll-margin-left"
  ],
  "scroll-margin-block": ["scroll-margin-block-start", "scroll-margin-block-end"],
  "scroll-margin-inline": ["scroll-margin-inline-start", "scroll-margin-inline-end"],
  "scroll-padding": [
    "scroll-padding-top",
    "scroll-padding-right",
    "scroll-padding-bottom",
    "scroll-padding-left"
  ],
  "scroll-padding-block": ["scroll-padding-block-start", "scroll-padding-block-end"],
  "scroll-padding-inline": ["scroll-padding-inline-start", "scroll-padding-inline-end"],
  "scroll-snap-margin": [
    "scroll-snap-margin-top",
    "scroll-snap-margin-right",
    "scroll-snap-margin-bottom",
    "scroll-snap-margin-left"
  ],
  "scroll-snap-margin-block": ["scroll-snap-margin-block-start", "scroll-snap-margin-block-end"],
  "scroll-snap-margin-inline": ["scroll-snap-margin-inline-start", "scroll-snap-margin-inline-end"],
  "scroll-timeline": ["scroll-timeline-name", "scroll-timeline-axis"],
  "text-decoration": [
    "text-decoration-line",
    "text-decoration-style",
    "text-decoration-color"
  ],
  "text-emphasis": ["text-emphasis-style", "text-emphasis-color"],
  "timeline-trigger": [
    "timeline-trigger-name",
    "timeline-trigger-source",
    "timeline-trigger-activation-range",
    "timeline-trigger-active-range"
  ],
  transition: [
    "transition-property",
    "transition-duration",
    "transition-timing-function",
    "transition-delay"
  ],
  "view-timeline": ["view-timeline-name", "view-timeline-axis"]
}, mt = {};
function ro(e) {
  if (!fn[e]) return [e];
  let t = [];
  for (const r of fn[e]) t = t.concat(ro(r));
  return t;
}
for (const e of Object.keys(fn)) {
  const t = ro(e);
  for (const r of t)
    r !== e && (mt[r] || (mt[r] = []), mt[r].includes(e) || mt[r].push(e));
}
function js(e, t) {
  if (e.getPropertyValue(t).toLowerCase().includes("var(")) return !0;
  const r = mt[t.toLowerCase()];
  if (r) {
    for (const n of r) if (e.getPropertyValue(n).toLowerCase().includes("var(")) return !0;
  }
  return !1;
}
var qs = /* @__PURE__ */ new Set([
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius"
]), Fs = /* @__PURE__ */ new Set([
  "border-image-slice",
  "border-image-width",
  "border-image-outset",
  "border-image-repeat",
  "column-rule-width",
  "column-rule-style",
  "clip-path",
  "clip"
]), no = /* @__PURE__ */ new Set([
  "initial",
  "inherit",
  "unset",
  "revert",
  "revert-layer"
]);
function St(e, t, r) {
  const n = t.toLowerCase().trim();
  if (no.has(n) || n.includes("var(")) return !1;
  const i = e.toLowerCase();
  return i === "filter" || i === "backdrop-filter" ? n !== "none" : i === "cursor" ? n.includes("url(") : i === "will-change" ? n !== "auto" : r && qs.has(i) ? !0 : r && Fs.has(i);
}
var U = /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"), Lt = class oe {
  constructor(t, r, n) {
    if (this.element = t, this.style = r, n !== U) throw new TypeError("Illegal constructor");
  }
  element;
  style;
  get(t) {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!G(r)) throw new TypeError(`Unsupported property: ${t}`);
    let n = this.style.getPropertyValue(t);
    if (!n) {
      if (this.element && ge(r)) {
        const i = new v("", U);
        return i._associatedProperty = r, i;
      }
      return;
    }
    if (St(t, n, !0)) return new v(n, U);
    if (ge(r)) {
      if (n.toLowerCase().includes("var(")) try {
        const o = v.parseAll(t, n)[0];
        if (o)
          return o._associatedProperty = r, o;
      } catch {
      }
      const i = new v(n, U);
      return i._associatedProperty = r, i;
    }
    try {
      return v.parseAll(t, n)[0];
    } catch {
      return;
    }
  }
  getAll(t) {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!G(r)) throw new TypeError(`Unsupported property: ${t}`);
    let n = this.style.getPropertyValue(t);
    if (!n) {
      if (this.element && ge(r)) {
        const i = new v("", U);
        return i._associatedProperty = r, [i];
      }
      return [];
    }
    if (ge(r)) {
      if (n.toLowerCase().includes("var(")) try {
        const o = v.parseAll(t, n);
        for (const s of o) s._associatedProperty = r;
        return o;
      } catch {
      }
      const i = new v(n, U);
      return i._associatedProperty = r, [i];
    }
    try {
      return v.parseAll(t, n);
    } catch {
      return [];
    }
  }
  has(t) {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    if (!G(t.toLowerCase())) throw new TypeError(`Unsupported property: ${t}`);
    return this.style.getPropertyValue(t) !== "";
  }
  get size() {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    return this.style.length;
  }
  *keys() {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    const t = [], r = [];
    for (let n = 0; n < this.style.length; n++) {
      const i = this.style[n];
      i.startsWith("--") ? r.push(i) : t.push(i);
    }
    t.sort((n, i) => {
      const o = n.startsWith("-"), s = i.startsWith("-");
      return o === s ? n < i ? -1 : 1 : s ? -1 : 1;
    }), r.sort();
    for (const n of t) yield n;
    for (const n of r) yield n;
  }
  *values() {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    for (const t of this.keys()) yield this.getAll(t);
  }
  *entries() {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    for (const t of this.keys()) yield [t, this.getAll(t)];
  }
  forEach(t) {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    const r = arguments[1];
    for (const [n, i] of this.entries()) t.call(r, i, n, this);
  }
  [Symbol.iterator]() {
    if (!(this instanceof oe)) throw new TypeError("Value of 'this' is not a StylePropertyMapReadOnly");
    return this.entries();
  }
}, Qe = class B extends Lt {
  _cache = /* @__PURE__ */ new Map();
  constructor(t, r) {
    if (super(null, t, r), r !== U) throw new TypeError("Illegal constructor");
  }
  get(t) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!G(r)) throw new TypeError(`Unsupported property: ${t}`);
    const n = this.style.getPropertyValue(t), i = this._cache.get(r);
    if (i && i.serialized === n) return i.values[0];
    if (i && this._cache.delete(r), !!n) {
      if (no.has(n.toLowerCase().trim())) return new V(n.trim());
      if (St(t, n, !1)) return new v(n, U);
      if (ge(r)) {
        if (n.toLowerCase().includes("var(")) try {
          const s = v.parseAll(t, n)[0];
          if (s)
            return s._associatedProperty = r, s;
        } catch {
        }
        const o = new v(n, U);
        return o._associatedProperty = r, o;
      }
      try {
        return v.parseAll(t, n)[0];
      } catch {
        return;
      }
    }
  }
  getAll(t) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!G(r)) throw new TypeError(`Unsupported property: ${t}`);
    const n = this.style.getPropertyValue(t), i = this._cache.get(r);
    if (i && i.serialized === n) return i.values;
    if (i && this._cache.delete(r), !n) return [];
    if (ge(r)) {
      if (n.toLowerCase().includes("var(")) try {
        const s = v.parseAll(t, n);
        for (const a of s) a._associatedProperty = r;
        return s;
      } catch {
      }
      const o = new v(n, U);
      return o._associatedProperty = r, [o];
    }
    try {
      return v.parseAll(t, n);
    } catch {
      return [];
    }
  }
  has(t) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    if (!G(t.toLowerCase())) throw new TypeError(`Unsupported property: ${t}`);
    return this.style.getPropertyValue(t) !== "";
  }
  get size() {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    return this.style.length;
  }
  *keys() {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (let t = 0; t < this.style.length; t++) yield this.style[t];
  }
  *values() {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (const t of this.keys()) yield this.getAll(t);
  }
  *entries() {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (const t of this.keys()) yield [t, this.getAll(t)];
  }
  forEach(t) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    const r = arguments[1];
    for (const [n, i] of this.entries()) t.call(r, i, n, this);
  }
  set(t, ...r) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const n = t.toLowerCase();
    if (!G(n)) throw new TypeError(`Unsupported property: ${t}`);
    if (ge(n)) {
      for (const o of r) if (typeof o != "string" && o.constructor !== v && o.constructor !== V && o.constructor !== He) throw new TypeError(`Cannot set shorthand property ${t} with ${o.constructor.name}`);
    }
    if (r.length === 0) {
      this.delete(t);
      return;
    }
    const i = si(t, r);
    this.style.setProperty(t, i);
    try {
      let o;
      const s = ge(n);
      if (St(t, i, !1)) {
        const a = new v(i, U);
        s && (a._associatedProperty = n), o = [a];
      } else try {
        o = v.parseAll(t, i), s && (o = o.map((a) => {
          if (a instanceof V || a instanceof He) return a;
          const l = new v(i, U);
          return l._associatedProperty = n, l;
        }));
      } catch (a) {
        if (s) {
          const l = new v(i, U);
          l._associatedProperty = n, o = [l];
        } else throw a;
      }
      this._cache.set(n, {
        values: o,
        serialized: this.style.getPropertyValue(t)
      });
    } catch {
      this._cache.delete(n);
    }
  }
  append(t, ...r) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const n = t.toLowerCase();
    if (!G(n)) throw new TypeError(`Unsupported property: ${t}`);
    if (ge(n)) throw new TypeError(`Cannot append to shorthand property: ${t}`);
    if (!Pn.has(n)) throw new TypeError(`Property is not list-valued: ${t}`);
    if (r.length === 0) return;
    for (const l of r) {
      if (l instanceof He) throw new TypeError("Cannot append CSSUnparsedValue");
      if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot append variable reference");
    }
    if (js(this.style, t)) throw new TypeError("Cannot append to a value containing variable references");
    const i = this.style.getPropertyValue(t), o = this._cache.get(n);
    let s = [];
    if (o && o.serialized === i) s = o.values;
    else if (i)
      if (St(t, i, !1)) s = [new v(i, U)];
      else try {
        s = v.parseAll(t, i);
      } catch {
        s = [i];
      }
    const a = si(t, [...s, ...r]);
    this.style.setProperty(t, a);
    try {
      let l;
      St(t, a, !1) ? l = [new v(a, U)] : l = v.parseAll(t, a), this._cache.set(n, {
        values: l,
        serialized: this.style.getPropertyValue(t)
      });
    } catch {
      this._cache.delete(n);
    }
  }
  delete(t) {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!G(r)) throw new TypeError(`Unsupported property: ${t}`);
    this.style.removeProperty(t), this._cache.delete(r);
  }
  clear() {
    if (!(this instanceof B)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    this.style.cssText = "", this._cache.clear();
  }
};
Lt.prototype[Symbol.iterator] = Lt.prototype.entries;
Qe.prototype[Symbol.iterator] = Qe.prototype.entries;
var yr = {
  transparent: [
    0,
    0,
    0,
    0
  ],
  black: [
    0,
    0,
    0
  ],
  silver: [
    192,
    192,
    192
  ],
  gray: [
    128,
    128,
    128
  ],
  white: [
    255,
    255,
    255
  ],
  maroon: [
    128,
    0,
    0
  ],
  red: [
    255,
    0,
    0
  ],
  purple: [
    128,
    0,
    128
  ],
  fuchsia: [
    255,
    0,
    255
  ],
  green: [
    0,
    128,
    0
  ],
  lime: [
    0,
    255,
    0
  ],
  olive: [
    128,
    128,
    0
  ],
  yellow: [
    255,
    255,
    0
  ],
  navy: [
    0,
    0,
    128
  ],
  blue: [
    0,
    0,
    255
  ],
  teal: [
    0,
    128,
    128
  ],
  aqua: [
    0,
    255,
    255
  ],
  orange: [
    255,
    165,
    0
  ]
};
function hn(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!G(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (i.startsWith("--")) return pn(Vt(n));
  if (!n.toLowerCase().includes("var(")) {
    const s = lt();
    s.cssText = "";
    try {
      if (s.setProperty(e, n), s.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${t}`);
    } catch {
      throw new TypeError(`Invalid value for property ${e}: ${t}`);
    }
  }
  try {
    return _n(n);
  } catch {
  }
  const o = Vt(n);
  if (o.length === 0) throw new TypeError("Invalid CSS value");
  if (o.some((s) => s instanceof $ && s.value.toLowerCase() === "var")) return pn(o);
  if (e.toLowerCase() === "transform" || Gs(o)) try {
    return Xs(o);
  } catch {
  }
  if (r && Ys(o, n)) try {
    return oo(o, n);
  } catch {
    return new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  }
  return Zs(o, n) ? new Li(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : o.length === 1 && o[0] instanceof ee ? yr[o[0].value.toLowerCase()] ? new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : new V(o[0].value) : new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
}
function io(e) {
  return e.map((t) => t instanceof Z ? " " : t instanceof N || t instanceof ee ? t.value : t instanceof $ ? `${t.value}(` : t instanceof H ? `${t.value}` : t instanceof $e ? `${t.value}%` : t instanceof te ? `${t.value}${t.unit}` : t instanceof be ? "," : t instanceof O ? "(" : t instanceof X ? ")" : t instanceof vt ? `url(${t.value})` : t instanceof an ? `"${t.value}"` : t instanceof Di ? `#${t.value}` : t instanceof Ii ? `@${t.value}` : "").join("").trim();
}
function Ws(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!G(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (!Pn.has(i)) return [hn(e, n, r)];
  if (!n.toLowerCase().includes("var(")) {
    const u = lt();
    u.cssText = "";
    try {
      if (u.setProperty(e, n), u.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${t}`);
    } catch {
      throw new TypeError(`Invalid value for property ${e}: ${t}`);
    }
  }
  const o = Vt(n), s = [];
  let a = [], l = 0;
  for (const u of o) u instanceof O || u instanceof $ ? (l++, a.push(u)) : u instanceof X ? (l--, a.push(u)) : u instanceof be && l === 0 ? (s.push(a), a = []) : a.push(u);
  return a.length > 0 && s.push(a), s.map((u) => hn(e, io(u), r));
}
Jo(hn, Ws);
Us(Ks);
function Ks(e) {
  const t = e.trim();
  return oo(Vt(t), t);
}
function Gs(e) {
  const t = /* @__PURE__ */ new Set([
    "translate",
    "translate3d",
    "translatex",
    "translatey",
    "translatez",
    "rotate",
    "rotate3d",
    "scale",
    "scale3d",
    "scalex",
    "scaley",
    "scalez",
    "skew",
    "skewx",
    "skewy",
    "perspective",
    "matrix",
    "matrix3d"
  ]);
  return e.some((r) => r instanceof $ && t.has(r.value.toLowerCase()));
}
function Ys(e, t) {
  if (t.startsWith("#") || e.length === 1 && e[0] instanceof ee && yr[e[0].value.toLowerCase()]) return !0;
  const r = /* @__PURE__ */ new Set([
    "rgb",
    "rgba",
    "hsl",
    "hsla",
    "hwb",
    "lab",
    "lch",
    "oklab",
    "oklch",
    "color"
  ]);
  return e.some((n) => n instanceof $ && r.has(n.value.toLowerCase()));
}
function Zs(e, t) {
  if (e.some((n) => n instanceof vt)) return !0;
  const r = /* @__PURE__ */ new Set([
    "url",
    "linear-gradient",
    "radial-gradient",
    "conic-gradient",
    "repeating-linear-gradient",
    "repeating-radial-gradient",
    "repeating-conic-gradient",
    "image",
    "element",
    "cross-fade",
    "image-set"
  ]);
  return e.some((n) => n instanceof $ && r.has(n.value.toLowerCase()));
}
function Xs(e) {
  const t = [];
  let r = 0;
  for (; r < e.length; ) {
    const n = e[r];
    if (n instanceof Z) {
      r++;
      continue;
    }
    if (!(n instanceof $)) throw new SyntaxError("Expected transform function");
    const i = n.value.toLowerCase(), o = [];
    r++;
    let s = 1;
    for (; r < e.length && s > 0; ) {
      const a = e[r];
      a instanceof O || a instanceof $ ? s++ : a instanceof X && s--, s > 0 && o.push(a), r++;
    }
    t.push(Qs(i, o));
  }
  return new ln(t);
}
var Cr = (e, t) => {
  if (!e || e.length === 0) throw new SyntaxError("Missing transform argument");
  if (e.length === 1) {
    const n = t(e[0]);
    if (n) return n;
  }
  const r = io(e);
  try {
    return _n(r);
  } catch {
    throw new SyntaxError("Invalid transform argument");
  }
}, je = (e) => Cr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "px");
    throw new TypeError("Expected length or percentage, got number");
  }
  return t instanceof $e ? new p(t.value, "percent") : t instanceof te ? new p(t.value, t.unit) : null;
}), _r = (e) => Cr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "px");
    throw new TypeError("Expected length, got number");
  }
  return t instanceof te ? new p(t.value, t.unit) : null;
}), ce = (e) => Cr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "deg");
    throw new TypeError("Expected angle, got number");
  }
  return t instanceof te ? new p(t.value, t.unit) : null;
}), F = (e) => Cr(e, (t) => t instanceof H ? new p(t.value, "number") : null);
function Qs(e, t) {
  const r = [];
  let n = [], i = 0;
  for (const o of t) o instanceof O || o instanceof $ ? (i++, n.push(o)) : o instanceof X ? (i--, n.push(o)) : o instanceof be && i === 0 ? (r.push(n), n = []) : o instanceof Z && n.length === 0 || n.push(o);
  switch (n.length > 0 && r.push(n), e) {
    case "translate":
      return new Ke(je(r[0]), r[1] ? je(r[1]) : new p(0, "px"));
    case "translate3d":
      return new Ke(je(r[0]), je(r[1]), _r(r[2]));
    case "translatex":
      return new Ke(je(r[0]), new p(0, "px"));
    case "translatey":
      return new Ke(new p(0, "px"), je(r[0]));
    case "translatez":
      return new Ke(new p(0, "px"), new p(0, "px"), _r(r[0]));
    case "rotate":
      return new Ge(ce(r[0]));
    case "rotate3d":
      return new Ge(F(r[0]), F(r[1]), F(r[2]), ce(r[3]));
    case "rotatex":
      return new Ge(1, 0, 0, ce(r[0]));
    case "rotatey":
      return new Ge(0, 1, 0, ce(r[0]));
    case "rotatez":
      return new Ge(0, 0, 1, ce(r[0]));
    case "scale":
      return new Ye(F(r[0]), r[1] ? F(r[1]) : F(r[0]));
    case "scale3d":
      return new Ye(F(r[0]), F(r[1]), F(r[2]));
    case "scalex":
      return new Ye(F(r[0]), 1);
    case "scaley":
      return new Ye(1, F(r[0]));
    case "scalez":
      return new Ye(1, 1, F(r[0]));
    case "skew":
      return new ji(ce(r[0]), r[1] ? ce(r[1]) : new p(0, "deg"));
    case "skewx":
      return new qi(ce(r[0]));
    case "skewy":
      return new Fi(ce(r[0]));
    case "perspective":
      return new Wi(r[0] && r[0][0] instanceof ee && r[0][0].value.toLowerCase() === "none" ? new V("none") : _r(r[0]));
    case "matrix": {
      const o = r.map((s) => {
        if (s.length !== 1 || !(s[0] instanceof H)) throw new SyntaxError("Invalid matrix argument");
        return s[0].value;
      });
      return new un(new DOMMatrix([
        o[0],
        o[1],
        o[2],
        o[3],
        o[4],
        o[5]
      ]));
    }
    case "matrix3d": {
      const o = r.map((s) => {
        if (s.length !== 1 || !(s[0] instanceof H)) throw new SyntaxError("Invalid matrix argument");
        return s[0].value;
      });
      return new un(new DOMMatrix(o));
    }
    default:
      throw new SyntaxError(`Unknown transform function: ${e}`);
  }
}
var Js = /* @__PURE__ */ new Set([
  "canvas",
  "canvastext",
  "linktext",
  "visitedtext",
  "activetext",
  "buttonface",
  "buttontext",
  "buttonborder",
  "field",
  "fieldtext",
  "highlight",
  "highlighttext",
  "selecteditem",
  "selecteditemtext",
  "mark",
  "marktext",
  "graytext"
]);
function oo(e, t) {
  if (t.startsWith("#")) {
    const r = t.slice(1);
    let n = 0, i = 0, o = 0, s = 1;
    if (r.length === 3 || r.length === 4)
      n = parseInt(r[0] + r[0], 16), i = parseInt(r[1] + r[1], 16), o = parseInt(r[2] + r[2], 16), r.length === 4 && (s = parseInt(r[3] + r[3], 16) / 255);
    else if (r.length === 6 || r.length === 8)
      n = parseInt(r.slice(0, 2), 16), i = parseInt(r.slice(2, 4), 16), o = parseInt(r.slice(4, 6), 16), r.length === 8 && (s = parseInt(r.slice(6, 8), 16) / 255);
    else throw new DOMException("Invalid hex color", "SyntaxError");
    return new sr(new p(n, "number"), new p(i, "number"), new p(o, "number"), s);
  }
  if (e.length === 1 && e[0] instanceof ee) {
    const r = e[0].value.toLowerCase();
    if (yr[r]) {
      const n = yr[r], i = n[3] !== void 0 ? n[3] : 1;
      return new sr(new p(n[0], "number"), new p(n[1], "number"), new p(n[2], "number"), i);
    }
    if (Js.has(r)) return new V(r);
  }
  if (e[0] instanceof $) {
    const r = e[0].value.toLowerCase();
    let n = 1, i = 1;
    for (; i < e.length && n > 0; ) {
      const c = e[i];
      c instanceof O || c instanceof $ ? n++ : c instanceof X && n--, i++;
    }
    if (n > 0) throw new DOMException("Unmatched parenthesis", "SyntaxError");
    for (let c = i; c < e.length; c++) if (!(e[c] instanceof Z)) throw new DOMException("Extra tokens after color function", "SyntaxError");
    const o = e.slice(1, i - 1).filter((c) => !(c instanceof Z || c instanceof be || c instanceof N && c.value === "/")), s = (c) => {
      if (!c) throw new DOMException("Missing color argument", "SyntaxError");
      if (c instanceof H) return new p(c.value, "number");
      if (c instanceof $e) return new p(c.value, "percent");
      if (c instanceof te) return new p(c.value, c.unit);
      if (c instanceof ee) return new V(c.value);
      throw new DOMException("Invalid color argument", "SyntaxError");
    }, a = (c, f) => {
      if (!c) {
        if (f !== void 0) return f;
        throw new DOMException("Missing argument", "SyntaxError");
      }
      return c instanceof H ? c.value : s(c);
    }, l = (c) => {
      if (!c) throw new DOMException("Missing hue", "SyntaxError");
      return c instanceof H ? c.value : s(c);
    }, u = (c) => {
      if (!c) throw new DOMException("Missing hue", "SyntaxError");
      if (c instanceof H) return new p(c.value, "deg");
      const f = s(c);
      if (!(f instanceof A)) throw new DOMException("Invalid hue", "SyntaxError");
      return f;
    };
    switch (r) {
      case "rgb":
      case "rgba":
        return new sr(s(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "hsl":
      case "hsla":
        return new Yi(l(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "hwb":
        return new Zi(u(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "lab":
        return new Xi(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "lch":
        return new Qi(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "oklab":
        return new Ji(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "oklch":
        return new eo(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "color": {
        const c = o[0], f = o.slice(1, 4).map(s), h = a(o[4], 1);
        return new to(new V(c.value), f, h);
      }
    }
  }
  throw new DOMException("Invalid color value", "SyntaxError");
}
function pn(e) {
  const t = [];
  let r = "", n = 0;
  for (; n < e.length; ) {
    const i = e[n];
    if (i instanceof $ && i.value.toLowerCase() === "var") {
      r !== "" && (t.push(r), r = ""), n++;
      const o = [];
      let s = 1;
      for (; n < e.length && s > 0; ) {
        const c = e[n];
        c instanceof O || c instanceof $ ? s++ : c instanceof X && s--, s > 0 && o.push(c), n++;
      }
      const a = o.filter((c) => !(c instanceof Z || c instanceof be))[0];
      if (!(a instanceof ee) || !a.value.startsWith("--")) throw new SyntaxError("var() first argument must be a custom property name");
      let l = null;
      const u = o.findIndex((c) => c instanceof be);
      u !== -1 && (l = pn(o.slice(u + 1))), t.push(new Vi(a.value, l));
    } else
      i instanceof Z ? r += " " : i instanceof N || i instanceof ee ? r += i.value : i instanceof $ ? r += `${i.value}(` : i instanceof H ? r += `${i.value}` : i instanceof $e ? r += `${i.value}%` : i instanceof te ? r += `${i.value}${i.unit}` : i instanceof be ? r += "," : i instanceof O ? r += "(" : i instanceof X && (r += ")"), n++;
  }
  return r !== "" && t.push(r), new He(t);
}
var ea = is, dn = {};
for (const e of ea) dn[e] = (t) => new p(t, e);
if (typeof window < "u") {
  const e = window, t = {
    CSSStyleValue: v,
    CSSKeywordValue: V,
    CSSVariableReferenceValue: Vi,
    CSSUnparsedValue: He,
    CSSImageValue: Li,
    CSSNumericValue: A,
    CSSUnitValue: p,
    CSSMathValue: ue,
    CSSMathSum: j,
    CSSMathProduct: we,
    CSSMathNegate: Ue,
    CSSMathInvert: ve,
    CSSMathMin: ae,
    CSSMathMax: Re,
    CSSMathClamp: Dt,
    CSSNumericArray: on,
    CSSTransformValue: ln,
    CSSTransformComponent: Te,
    CSSTranslate: Ke,
    CSSRotate: Ge,
    CSSScale: Ye,
    CSSSkew: ji,
    CSSSkewX: qi,
    CSSSkewY: Fi,
    CSSPerspective: Wi,
    CSSMatrixComponent: un,
    CSSColorValue: ke,
    CSSRGB: sr,
    CSSHSL: Yi,
    CSSHWB: Zi,
    CSSLab: Xi,
    CSSLCH: Qi,
    CSSOKLab: Ji,
    CSSOKLCH: eo,
    CSSColor: to,
    StylePropertyMapReadOnly: Lt,
    StylePropertyMap: Qe
  }, r = (u) => {
    if (u)
      for (const c of Object.getOwnPropertyNames(u)) {
        if (c === "constructor") continue;
        const f = Object.getOwnPropertyDescriptor(u, c);
        f && (f.enumerable = !0, Object.defineProperty(u, c, f));
      }
  }, n = (u) => {
    if (u)
      for (const c of Object.getOwnPropertyNames(u)) {
        if (c === "prototype" || c === "name" || c === "length") continue;
        const f = Object.getOwnPropertyDescriptor(u, c);
        f && (f.enumerable = !0, Object.defineProperty(u, c, f));
      }
  }, i = {
    CSSStyleValue: 0,
    StylePropertyMapReadOnly: 0,
    StylePropertyMap: 0,
    CSSNumericArray: 0,
    CSSTranslate: 2,
    CSSRotate: 1,
    CSSScale: 2,
    CSSMatrixComponent: 1,
    CSSImageValue: 0,
    CSSColorValue: 0,
    CSSMathValue: 0,
    CSSTransformComponent: 0,
    CSSVariableReferenceValue: 1,
    CSSRGB: 3,
    CSSHSL: 3,
    CSSHWB: 3,
    CSSLab: 3,
    CSSLCH: 3,
    CSSOKLab: 3,
    CSSOKLCH: 3,
    CSSColor: 2
  }, o = (u) => {
    const c = Object.getPrototypeOf(u);
    if (!(!c || c === Function.prototype || c === Object.prototype)) {
      o(c);
      for (const f of Object.getOwnPropertyNames(c))
        if (!(f === "prototype" || f === "name" || f === "length") && !Object.prototype.hasOwnProperty.call(u, f)) {
          const h = Object.getOwnPropertyDescriptor(c, f);
          h && Object.defineProperty(u, f, h);
        }
    }
  };
  for (const [u, c] of Object.entries(t)) {
    try {
      Object.defineProperty(e, u, {
        value: c,
        writable: !0,
        configurable: !0,
        enumerable: !1
      });
    } catch {
      e[u] = c;
    }
    if (c && c.name !== u && Object.defineProperty(c, "name", {
      value: u,
      configurable: !0
    }), c) {
      const f = i[u];
      f !== void 0 && Object.defineProperty(c, "length", {
        value: f,
        configurable: !0
      }), o(c), n(c), c.prototype && (Object.defineProperty(c.prototype, Symbol.toStringTag, {
        value: u,
        configurable: !0,
        writable: !1,
        enumerable: !1
      }), r(c.prototype));
    }
  }
  if (!e.CSS) e.CSS = {};
  else {
    let u = !0;
    try {
      e.CSS.__test = 1, e.CSS.__test !== 1 ? u = !1 : delete e.CSS.__test;
    } catch {
      u = !1;
    }
    if (!u) {
      const c = e.CSS, f = Object.create(Object.prototype);
      for (const h of Object.getOwnPropertyNames(c)) {
        const m = Object.getOwnPropertyDescriptor(c, h);
        Object.defineProperty(f, h, m);
      }
      for (const h of Object.getOwnPropertySymbols(c)) {
        const m = Object.getOwnPropertyDescriptor(c, h);
        Object.defineProperty(f, h, m);
      }
      e.CSS = f;
    }
  }
  for (const u of Object.keys(dn)) e.CSS[u] || (e.CSS[u] = dn[u]);
  Element.prototype.computedStyleMap || (Element.prototype.computedStyleMap = function() {
    if (!(this instanceof Element)) throw new TypeError("Value of 'this' is not an Element");
    return new Lt(this, window.getComputedStyle(this), /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  });
  const s = (u, c) => {
    u && Object.defineProperty(u, "attributeStyleMap", Object.getOwnPropertyDescriptor({ get attributeStyleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__attributeStyleMap;
      return h || (h = new Qe(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__attributeStyleMap = h), h;
    } }, "attributeStyleMap"));
  }, a = (u, c) => {
    u && Object.defineProperty(u, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__styleMap;
      return h || (h = new Qe(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__styleMap = h), h;
    } }, "styleMap"));
  };
  typeof HTMLElement < "u" && (s(HTMLElement.prototype, (u) => u instanceof HTMLElement), a(HTMLElement.prototype, (u) => u instanceof HTMLElement)), typeof SVGElement < "u" && (s(SVGElement.prototype, (u) => u instanceof SVGElement), a(SVGElement.prototype, (u) => u instanceof SVGElement)), typeof MathMLElement < "u" && (s(MathMLElement.prototype, (u) => u instanceof MathMLElement), a(MathMLElement.prototype, (u) => u instanceof MathMLElement)), typeof CSSStyleRule < "u" && Object.defineProperty(CSSStyleRule.prototype, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
    if (!(this instanceof CSSStyleRule)) throw new TypeError("Value of 'this' is not a CSSStyleRule");
    let u = this.__styleMap;
    return u || (u = new Qe(this.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), this.__styleMap = u), u;
  } }, "styleMap"));
  const l = (u) => {
    if (u) {
      for (const c of [
        "keys",
        "values",
        "entries",
        "forEach"
      ]) Object.defineProperty(u, c, {
        value: Array.prototype[c],
        writable: !0,
        configurable: !0,
        enumerable: !0
      });
      Object.defineProperty(u, Symbol.iterator, {
        value: Array.prototype[Symbol.iterator],
        writable: !0,
        configurable: !0,
        enumerable: !1
      });
    }
  };
  l(He.prototype), l(on.prototype), l(ln.prototype);
}
var T = (e, t) => globalThis[Symbol.for(e)] ??= t(), ht = T("dom.ts@blobURLMap", () => /* @__PURE__ */ new WeakMap()), _e = T("dom.ts@cacheMap", () => /* @__PURE__ */ new Map()), pt = T("dom.ts@cacheContentMap", () => /* @__PURE__ */ new Map()), qt = T("dom.ts@cacheBlobContentMap", () => /* @__PURE__ */ new WeakMap()), ai = T("dom.ts@adoptedSelectorMap", () => /* @__PURE__ */ new Map()), li = T("dom.ts@adoptedShadowSelectorMap", () => /* @__PURE__ */ new WeakMap()), ui = T("dom.ts@adoptedLayerMap", () => /* @__PURE__ */ new Map()), Ft = T("dom.ts@adoptedShadowLayerMap", () => /* @__PURE__ */ new WeakMap()), Q = T("dom.ts@adoptedMap", () => /* @__PURE__ */ new Map()), Je = T("dom.ts@adoptedBlobMap", () => /* @__PURE__ */ new WeakMap()), ot = T("dom.ts@adoptedAppliedText", () => /* @__PURE__ */ new WeakMap()), so = T("dom.ts@adoptedFilled", () => /* @__PURE__ */ new WeakSet()), Kl = T("dom.ts@layerCounter", () => 0), ao = T("dom.ts@styleTreeHooks", () => /* @__PURE__ */ new Set()), Ir = T("dom.ts@styleTreeObserved", () => /* @__PURE__ */ new WeakSet()), ta = T("dom.ts@styleTreeRoots", () => /* @__PURE__ */ new Set()), q = T("style-lib@bakedStyle", () => /* @__PURE__ */ new WeakMap()), Ae = T("style-lib@bakedLive", () => /* @__PURE__ */ new Set()), le = T("style-lib@bakedCache", () => /* @__PURE__ */ new Map()), yn = T("style-lib@rebakeBatch", () => /* @__PURE__ */ new Set()), bt = T("style-lib@bakedFollowers", () => /* @__PURE__ */ new WeakMap()), mn = T("lur.e@adoptedStyleSheetsCache", () => /* @__PURE__ */ new WeakMap()), ra = T("lur.e@styleCache", () => /* @__PURE__ */ new Map()), na = T("lur.e@styleElementCache", () => /* @__PURE__ */ new WeakMap()), Dr = T("style-lib@styleFlushPending", () => /* @__PURE__ */ new WeakSet()), ci = T("style-lib@registeredProperties", () => /* @__PURE__ */ new Set()), Hr = T("style.ts@animKeyframeRefs", () => /* @__PURE__ */ new Map()), ia = [
  "%",
  "px",
  "cm",
  "mm",
  "q",
  "in",
  "pc",
  "pt",
  "em",
  "ex",
  "ch",
  "cap",
  "ic",
  "lh",
  "rem",
  "rex",
  "rch",
  "rcap",
  "ric",
  "rlh",
  "vw",
  "vh",
  "vi",
  "vb",
  "vmin",
  "vmax",
  "svw",
  "svh",
  "svi",
  "svb",
  "svmin",
  "svmax",
  "lvw",
  "lvh",
  "lvi",
  "lvb",
  "lvmin",
  "lvmax",
  "dvw",
  "dvh",
  "dvi",
  "dvb",
  "dvmin",
  "dvmax",
  "cqw",
  "cqh",
  "cqi",
  "cqb",
  "cqmin",
  "cqmax",
  "deg",
  "grad",
  "rad",
  "turn",
  "s",
  "ms",
  "hz",
  "khz",
  "dpi",
  "dpcm",
  "dppx",
  "x",
  "fr"
], oa = new Set(ia), sa = {
  "%": "percent",
  q: "Q",
  hz: "Hz",
  khz: "kHz",
  fr: "flex"
}, lo = /^(%|[a-zA-Z]+)/, uo = [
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
  "stop-color"
], aa = [
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-stretch",
  "line-height",
  "letter-spacing",
  "word-spacing"
], la = [
  "transition-duration",
  "transition-timing-function",
  "animation-duration",
  "animation-timing-function"
], co = [
  "data-theme",
  "data-explorer-color-scheme",
  "data-color-scheme",
  "theme",
  "color-scheme"
], ua = [
  ...co,
  "style",
  "class"
], Gl = [
  "tokens",
  "colors",
  "typography",
  "motion"
], ca = [
  "tokens",
  "base",
  "layout",
  "components",
  "utilities",
  "theme",
  "overrides",
  "print"
], fa = ["ux-preload", "ux-layer"], ha = [
  "rs-md-base",
  "rs-md-system",
  "rs-md-modules",
  "rs-md-user",
  "rs-md-print",
  "rs-md-user-print"
], Yl = ha, pa = /^[a-zA-Z0-9_.-]+$/, da = /^@layer\s+([a-zA-Z0-9_.-]+)\s*\{/, Zl = "DOM", fi = "data-glit-host-css", fo = "ux-baked", ya = ["colors", "tokens"], In = 3e4, Ut = "screen", ma = [
  "ui-window-frame",
  "ui-modal",
  "app-box",
  ".ui-modal-dialog",
  ".ui-modal-panel"
], ho = [
  ".row.c2-surface",
  ".row.c2-surface[data-kind=directory]",
  ".row.c2-surface[data-kind=file]",
  ".row.c2-surface .c.name",
  ".fm-grid-header"
], po = [
  ".field",
  ".form-input",
  ".form-select",
  ".field-control"
], Sa = [...ho, ...po], yo = /* @__PURE__ */ Symbol.for("fest.animatable"), Xl = "ux-anim", qe = "--fest-t", xr = typeof CSSStyleValue < "u" && typeof CSSUnitValue < "u", wa = (e) => sa[e.toLowerCase()] ?? e.toLowerCase(), ga = (e) => e.toLowerCase() === "%" ? "percent" : e.toLowerCase(), Ql = (e) => pa.test(e), va = (e) => `@layer ${e} {}`, ba = (e) => {
  let t = String(e || "").trim();
  t = t.replace(/^(@charset\s+[^;]+;\s*)+/i, "");
  for (let r = 0; r < 8; r++) {
    const n = t.replace(/^\/\*[\s\S]*?\*\/\s*/, "");
    if (n === t) break;
    t = n.trim();
  }
  return t;
}, Sn = (e) => typeof CSSLayerBlockRule < "u" && e instanceof CSSLayerBlockRule, Dn = (e) => typeof CSSImportRule < "u" && e instanceof CSSImportRule, Ca = (e) => {
  if (!e) return !1;
  if (typeof CSSGroupingRule < "u" && e instanceof CSSGroupingRule) return !0;
  const t = e;
  return typeof t.cssRules < "u" && t.cssRules != null && typeof t.insertRule == "function" && typeof t.deleteRule == "function";
}, mo = (e) => typeof CSSLayerStatementRule < "u" && e instanceof CSSLayerStatementRule, ct = () => typeof globalThis < "u" && typeof globalThis.CSSStyleSheet == "function", hi = (e) => typeof e == "string" && /@import\b/i.test(e), So = (e, t) => typeof e?.then == "function" ? e?.then?.(t) : t(e), Ct = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot, pi = (e) => typeof Document < "u" && e instanceof Document, xa = (e) => typeof Element < "u" && e instanceof Element, di = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : Array.from(e).map((t) => `\\${t.codePointAt(0).toString(16)} `).join(""), Ea = 0, Ta = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `ux-${Date.now().toString(36)}-${(++Ea).toString(36)}`, ka = (e) => {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" && URL.canParse(e);
  } catch {
    return !1;
  }
}, Jl = async (e) => {
  const t = await crypto?.subtle?.digest("SHA-256", typeof e == "string" ? new TextEncoder().encode(e) : e instanceof ArrayBuffer ? e : await e?.arrayBuffer?.());
  return "sha256-" + btoa(String.fromCharCode.apply(null, new Uint8Array(t)));
}, yi = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t() : parseFloat(e), Ma = (e, t) => {
  const r = e.split(" ");
  return new DOMPoint(yi(r[0], () => t.clientWidth), yi(r[1], () => t.clientHeight));
}, ze = (e, t = 0) => {
  if (typeof e == "number") return e;
  if (!e) return t;
  const r = String(e).trim();
  return r.endsWith("ms") ? parseFloat(r) : r.endsWith("s") ? parseFloat(r) * 1e3 : parseFloat(r) || t;
}, wo = (e) => e === void 0 ? 1 : e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, Math.floor(e)), Va = (e) => e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, e ?? 1), xt = (e) => e != null && typeof e == "object" && e.kind === "scroll", Rt = (e) => e != null && typeof e == "object" && e.kind === "view", Pt = (e) => !e || e.nodeType !== 1 ? !1 : !!(String(e.localName || "").includes("-") || e.shadowRoot || e.styles != null), go = (e) => {
  try {
    return e.cssRules.length;
  } catch {
    return null;
  }
}, eu = (e) => {
  if (!e) return !0;
  const t = go(e);
  return t === null ? !1 : t === 0;
}, La = (e) => e === "--base-color" || e.startsWith("--color-") || e.endsWith("-color") || e.endsWith("-fg") || e.endsWith("-bg"), Ra = (e) => {
  if (!e.isConnected) return !1;
  if (typeof e.getClientRects != "function") return !0;
  try {
    return e.getClientRects().length > 0;
  } catch {
    return !0;
  }
}, Pa = (e) => Array.isArray(e) && typeof e[0] == "function", vo = (e) => {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return !0;
  for (const r of t.split(";")) {
    const n = r.trim();
    if (!n) continue;
    const i = n.indexOf(":");
    if (i < 0 || n.slice(i + 1).trim().length > 0) return !1;
  }
  return !0;
}, Aa = (e) => {
  if (e == null) return;
  const t = e.getAttribute("style");
  t != null && vo(t) && (e.style.cssText = "", e.removeAttribute("style"));
}, Oa = (e, t) => {
  if (vo(t)) {
    e.style.cssText = "", e.removeAttribute("style");
    return;
  }
  e.style.cssText = t;
}, Ee = (e) => {
  if (e == null || typeof e != "object") return !1;
  try {
    const t = globalThis.CSSStyleValue;
    if (typeof t == "function" && e instanceof t) return !0;
    for (let r = e; r; r = Object.getPrototypeOf(r)) if (r?.constructor?.name === "CSSStyleValue") return !0;
  } catch {
  }
  return !1;
}, Nt = (e) => {
  if (e == null || typeof e != "object" || Ee(e)) return !1;
  try {
    return "value" in e;
  } catch {
    return !1;
  }
}, mi = (e) => e == null || typeof e != "object" && typeof e != "function", At = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Si = (e, t) => new RegExp(`var\\(\\s*${At(t)}\\s*\\)`).test(e), $a = (e) => {
  const t = lo.exec(e);
  if (!t) return null;
  const r = t[0], n = r.toLowerCase();
  return oa.has(n) ? {
    authored: r,
    normalized: n,
    length: r.length
  } : null;
}, st = (e, t) => e?.[t] ?? globalThis?.[t], D = (e, t, r) => {
  const n = e?.CSS, i = wa(t), o = n?.[i];
  if (typeof o == "function") return o.call(n, r);
  const s = st(e, "CSSUnitValue");
  if (typeof s != "function") throw new TypeError(`Typed OM does not support CSS unit "${t}"`);
  return new s(r, ga(t));
}, tu = (e) => xr && e instanceof CSSStyleValue, Wt = (e) => xr && e instanceof CSSUnitValue, mr = (e, t) => {
  if (!e || !t) return null;
  const n = ((i) => {
    try {
      const o = i.querySelector?.(t);
      return o instanceof HTMLElement ? o : null;
    } catch {
      return null;
    }
  })(e);
  if (n) return n;
  if (e instanceof Element && e.shadowRoot) {
    const i = mr(e.shadowRoot, t);
    if (i) return i;
  }
  if (typeof e.querySelectorAll != "function") return null;
  for (const i of e.querySelectorAll("*")) {
    if (!i.shadowRoot) continue;
    const o = mr(i.shadowRoot, t);
    if (o) return o;
  }
  return null;
}, Hn = (...e) => {
  const t = /* @__PURE__ */ new Set(), r = [];
  for (const n of e) {
    if (n == null) continue;
    const i = typeof n == "string" ? [n] : n;
    for (const o of i) {
      const s = String(o || "").trim();
      !s || t.has(s) || (t.add(s), r.push(s));
    }
  }
  return r.length ? `@layer ${r.join(", ")};` : "";
}, ru = () => Hn(ca), nu = (e) => Hn(fa, e), Un = (e, t) => {
  const r = (t || "").trim();
  return !e || !r ? "" : `@layer ${e} {
${r}
}`;
}, Ur = (e, t) => t ? `@layer ${t} { ${e} }` : e, iu = (e, t) => {
  const r = (t || "").trim();
  return r ? /^@layer\b/.test(r) ? r : Un(e, r) : "";
}, _a = (e, t) => {
  const r = e.match(da);
  if (!r || t && r[1] !== t) return null;
  const n = r[0].lastIndexOf("{");
  let i = 0;
  for (let o = n; o < e.length; o++) {
    const s = e[o];
    if (s === "{") i++;
    else if (s === "}" && (i--, i === 0))
      return e.slice(o + 1).trim() ? null : e.slice(n + 1, o).trim();
  }
  return null;
}, ou = (e, t) => {
  const r = ba(e);
  return _a(r, t) ?? r;
}, Nn = (e, t = "") => `@import url("${e}") ${t && typeof t == "string" ? `layer(${t})` : ""};`, su = Un("ux-preload", ":host { box-sizing: border-box; }"), Er = (e, t) => {
  if (!e || !t) return;
  const r = Array.from(e.cssRules || []), n = r.find((i) => Sn(i) && i.name === t);
  if (n) return n;
  try {
    const i = e.insertRule(va(t), r.length), o = e.cssRules?.[i];
    return Sn(o) ? o : void 0;
  } catch {
    return;
  }
}, au = (e) => Array.from(e?.cssRules || []).filter((t) => Sn(t) ? !0 : Ca(t) ? !1 : typeof t?.name == "string" && typeof t?.cssRules < "u"), lu = (e) => {
  const t = Array.from(e?.cssRules || []), r = [];
  for (const n of t) {
    if (!mo(n)) continue;
    const i = String(n?.nameList || n?.nameText || "");
    for (const o of i.split(",")) {
      const s = o.trim();
      s && !r.includes(s) && r.push(s);
    }
  }
  return r;
}, zn = (e, t) => Er(e, t), uu = (e, t, r) => {
  const n = zn(e, t);
  if (!n) return;
  const i = String(r || "").trim();
  if (i)
    try {
      const o = n.insertRule(i, n.cssRules.length);
      return n.cssRules?.[o];
    } catch {
      return;
    }
}, cu = (e, t, r) => {
  const n = zn(e, t);
  if (!n || !Number.isInteger(r) || r < 0 || r >= n.cssRules.length) return !1;
  try {
    return n.deleteRule(r), !0;
  } catch {
    return !1;
  }
}, fu = (e, t, r) => {
  const n = zn(e, t);
  if (!n) return;
  const i = String(r || "").trim();
  if (i)
    return Array.from(n.cssRules || []).find((o) => String(o?.selectorText || "").trim() === i);
}, wn = (e) => e ? e?.styleSheet ?? null : null, bo = (e) => Array.from(e?.cssRules || []).filter((t) => Dn(t) || typeof t?.href == "string" && typeof t?.styleSheet < "u"), Co = (e, t) => {
  const r = String(t || "").trim();
  if (r)
    return bo(e).find((n) => String(n?.href || "").trim() === r);
}, Ia = (e) => {
  if (!e) return null;
  const t = e?.layerName;
  return t == null ? null : String(t).trim() || null;
}, hu = (e, t, r = "") => {
  const n = String(t || "").trim();
  if (!e || !n) return;
  const i = Nn(n, r);
  try {
    const o = e.insertRule(i, 0), s = e.cssRules?.[o];
    return Dn(s) ? s : void 0;
  } catch {
    return;
  }
}, Da = (e, t, r = "") => {
  const n = String(t || "").trim();
  if (!e || !n) return;
  const i = Array.from(e.cssRules || []);
  let o = 0;
  for (; o < i.length; ) {
    const s = i[o], a = Number(s?.type), l = String(s?.cssText || ""), u = a === 2 || /^\s*@charset\b/i.test(l), c = a === 1 || mo(s) && !s?.cssRules || /^\s*@layer\b[^;{]*;\s*$/i.test(l);
    if (!u && !c) break;
    o++;
  }
  try {
    const s = e.insertRule(Nn(n, r), o), a = e.cssRules?.[s];
    return Dn(a) ? a : void 0;
  } catch {
    return;
  }
}, pu = (e, t) => {
  if (!e || !Number.isInteger(t) || t < 0 || t >= e.cssRules.length) return !1;
  try {
    return e.deleteRule(t), !0;
  } catch {
    return !1;
  }
}, du = async (e) => {
  if (!e) return null;
  for (let t = 0; t < 50; t++) {
    const r = wn(e);
    if (r) return r;
    await new Promise((n) => setTimeout(n, 20));
  }
  return wn(e);
}, Ha = (e) => {
  const t = [];
  let r = 0;
  for (; r < e.length; ) {
    const n = e.slice(r), i = /^\s+/.exec(n);
    if (i) {
      r += i[0].length;
      continue;
    }
    const o = /^(?:\d*\.\d+|\d+\.?\d*)(?:[eE][+-]?\d+)?/.exec(n);
    if (o) {
      r += o[0].length;
      const l = lo.exec(e.slice(r)), u = l?.[0] ?? null;
      l && (r += l[0].length), t.push({
        kind: "number",
        value: Number(o[0]),
        unit: u == null ? null : u.toLowerCase()
      });
      continue;
    }
    const s = /^[a-zA-Z_][a-zA-Z0-9_-]*/.exec(n);
    if (s) {
      t.push({
        kind: "identifier",
        value: s[0].toLowerCase()
      }), r += s[0].length;
      continue;
    }
    const a = n[0];
    if ([
      "+",
      "-",
      "*",
      "/",
      "(",
      ")",
      ","
    ].includes(a)) {
      t.push({
        kind: "symbol",
        value: a
      }), r++;
      continue;
    }
    throw new SyntaxError(`Unsupported token near "${n}"`);
  }
  return t;
}, Ua = class {
  tokens;
  win;
  index = 0;
  constructor(e, t) {
    this.tokens = e, this.win = t;
  }
  parse() {
    const e = this.parseSum();
    if (this.index !== this.tokens.length) throw new SyntaxError("Unexpected trailing expression");
    return e;
  }
  current() {
    return this.tokens[this.index];
  }
  consume() {
    const e = this.tokens[this.index];
    if (!e) throw new SyntaxError("Unexpected end of expression");
    return this.index++, e;
  }
  consumeSymbol(e) {
    const t = this.consume();
    if (t.kind !== "symbol" || t.value !== e) throw new SyntaxError(`Expected "${e}"`);
  }
  matchesSymbol(e) {
    const t = this.current();
    return t?.kind === "symbol" && t.value === e;
  }
  createMath(e, ...t) {
    const r = st(this.win, e);
    if (typeof r != "function") throw new TypeError(`${e} is not supported`);
    return new r(...t);
  }
  parseSum() {
    let e = this.parseProduct();
    for (; this.matchesSymbol("+") || this.matchesSymbol("-"); ) {
      const t = this.consume(), r = this.parseProduct();
      if (t.kind !== "symbol") throw new SyntaxError("Expected sum operator");
      t.value === "+" ? e = this.createMath("CSSMathSum", e, r) : e = this.createMath("CSSMathSum", e, this.createMath("CSSMathNegate", r));
    }
    return e;
  }
  parseProduct() {
    let e = this.parseUnary();
    for (; this.matchesSymbol("*") || this.matchesSymbol("/"); ) {
      const t = this.consume(), r = this.parseUnary();
      if (t.kind !== "symbol") throw new SyntaxError("Expected product operator");
      t.value === "*" ? e = this.createMath("CSSMathProduct", e, r) : e = this.createMath("CSSMathProduct", e, this.createMath("CSSMathInvert", r));
    }
    return e;
  }
  parseUnary() {
    return this.matchesSymbol("+") ? (this.consume(), this.parseUnary()) : this.matchesSymbol("-") ? (this.consume(), this.createMath("CSSMathNegate", this.parseUnary())) : this.parsePrimary();
  }
  parsePrimary() {
    const e = this.consume();
    if (e.kind === "number") return D(this.win, e.unit ?? "number", e.value);
    if (e.kind === "symbol" && e.value === "(") {
      const t = this.parseSum();
      return this.consumeSymbol(")"), t;
    }
    if (e.kind === "identifier") return this.parseFunction(e.value);
    throw new SyntaxError("Expected a numeric value");
  }
  parseFunction(e) {
    if (this.consumeSymbol("("), e === "calc") {
      const r = this.parseSum();
      return this.consumeSymbol(")"), r;
    }
    const t = [];
    if (!this.matchesSymbol(")"))
      for (t.push(this.parseSum()); this.matchesSymbol(","); )
        this.consume(), t.push(this.parseSum());
    if (this.consumeSymbol(")"), e === "min") {
      if (t.length === 0) throw new SyntaxError("min() requires a value");
      return this.createMath("CSSMathMin", ...t);
    }
    if (e === "max") {
      if (t.length === 0) throw new SyntaxError("max() requires a value");
      return this.createMath("CSSMathMax", ...t);
    }
    if (e === "clamp") {
      if (t.length !== 3) throw new SyntaxError("clamp() requires three values");
      return this.createMath("CSSMathClamp", t[0], t[1], t[2]);
    }
    throw new SyntaxError(`Unsupported function "${e}"`);
  }
}, Na = (e, t) => {
  try {
    const r = Ha(e);
    return new Ua(r, t).parse();
  } catch {
    return null;
  }
}, Pe = (e, t, r, n = "") => {
  if (!(!e || !t)) {
    if (r == null) {
      e.getPropertyValue(t) !== "" && e.removeProperty(t);
      return;
    }
    e.getPropertyValue(t) !== r && e.setProperty(t, r, n);
  }
}, za = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style, s = e.attributeStyleMap ?? e.styleMap;
  if (!xr || !s) return xo(e, t, r, n);
  const a = e.ownerDocument?.defaultView ?? globalThis;
  let l = Tn(r) && Nt(r) ? r.value : r;
  if (l == null)
    return s.delete?.(i), o && Pe(o, i, null, n), e;
  if (Ee(l)) {
    const u = s.get(i);
    if (Wt(l) && Wt(u)) {
      if (u.value === l.value && u.unit === l.unit) return e;
    } else if (u === l) return e;
    return s.set(i, l), e;
  }
  if (typeof l == "number")
    if (CSS?.number && !i.startsWith("--")) {
      const u = CSS.number(l), c = s.get(i);
      return Wt(c) && c.value === u.value && c.unit === u.unit || s.set(i, u), e;
    } else
      return Pe(o, i, String(l), n), e;
  if (typeof l == "string") {
    if (/\b(calc|min|max|clamp)\s*\(/.test(l)) {
      const c = Na(l, a);
      if (c) try {
        return s.set(i, c), e;
      } catch {
      }
    }
    const u = Mi(l);
    if (typeof u == "number" && CSS?.number && !i.startsWith("--")) {
      const c = CSS.number(u), f = s.get(i);
      return Wt(f) && f.value === c.value && f.unit === c.unit || s.set(i, c), e;
    }
    return Pe(o, i, l, n), e;
  }
  return Pe(o, i, String(l), n), e;
}, xo = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style;
  if (!o) return e;
  let s = Tn(r) && Nt(r) ? r.value : r;
  return typeof s == "string" && !Ee(s) && (s = Mi(s) ?? s), s == null ? (Pe(o, i, null, n), e) : (Ee(s) || typeof s == "number", Pe(o, i, String(s), n), e);
}, Tr = (e, t, r, n = "") => xr ? za(e, t, r, n) : xo(e, t, r, n), wi = (e, t, r) => {
  const n = e?.style;
  return !t || typeof t != "string" || !e || !n || Wo(r, () => {
    Go(r) || Tn(r) || Yo(r) ? Tr(e, t, r) : r == null && e.style.removeProperty(It(t));
  }), e;
}, yu = (e, t, r) => Tr(jn(e), t, r), Ba = (e, t) => {
  const r = jn(e);
  return Object.entries(t).forEach(([n, i]) => Tr(r, n, i)), r;
}, Eo = (e, t, r = "", n) => {
  const i = Xa(e), o = typeof e == "string" && URL.canParse(e) ? e : i;
  return t?.[0] && (t[0].fetchPriority = "high"), t && o && typeof o == "string" && gi(t, o, r), t?.[0] && (!URL.canParse(e) || n) && t?.[0] instanceof HTMLLinkElement, So(i, (s) => {
    t?.[0] && s && (gi(t, s, r), t?.[0].setAttribute("loaded", ""));
  })?.catch?.((s) => {
    console.warn("Failed to load style sheet:", s);
  });
}, ja = (e) => {
  const t = typeof document < "u" ? document?.createElement?.("link") : null;
  return t && (t.fetchPriority = "high"), t ? (Object.assign(t, {
    rel: "stylesheet",
    type: "text/css",
    crossOrigin: "same-origin"
  }), t.dataset.owner = "DOM", Eo(e, [t, "href"]), typeof document < "u" && document.head.append(t), t) : null;
}, Le = (e, t = typeof document < "u" ? document?.head : null, r = "") => {
  const n = t?.querySelector?.("head") ?? t;
  if (typeof HTMLHeadElement < "u" && n instanceof HTMLHeadElement) return ja(e);
  const i = typeof document < "u" ? document?.createElement?.("style") : null;
  return i ? (i.dataset.owner = "DOM", Eo(e, [i, "innerHTML"], r), n?.prepend?.(i), i) : null;
}, mu = (e, t, r, n = "") => Tr(e, t, r, n), Su = (e) => To(e, ""), gn = (e, t) => {
  ot.set(e, t), so.add(e);
}, rt = (e) => {
  if (!e) return null;
  const t = ot.get(e);
  if (t) return t;
  for (const [r, n] of Q) if (n === e && typeof r == "string") return r;
  return null;
}, Ot = (e, t) => {
  if (!e) return !1;
  const r = t || rt(e), n = go(e);
  return n === null ? !1 : n > 0 ? (so.add(e), r && !ot.has(e) && ot.set(e, r), !0) : r && vn(e, r) ? (gn(e, r), !0) : !1;
}, vn = (e, t) => {
  if (!e || !t) return !1;
  try {
    return e.replaceSync(t), !0;
  } catch (r) {
    const n = String(r?.message || "").toLowerCase();
    return n.includes("@import rules are not allowed") || n.includes("@import") && n.includes("not allowed") || console.warn("[DOM] Failed to apply adopted stylesheet:", r), !1;
  }
}, qa = (e) => {
  let t = Je.get(e);
  return t || (t = new CSSStyleSheet(), Je.set(e, t)), t;
}, To = (e, t = null) => {
  try {
    return Fa(e, t);
  } catch (r) {
    return console.warn("[DOM] loadAsAdopted failed", r), typeof e == "string" && Le(e, void 0, t || ""), null;
  }
}, Fa = (e, t = null) => {
  if (!ct())
    return typeof e == "string" && Le(e, void 0, t || ""), null;
  if (typeof e == "string" && hi(e))
    return Le(e, void 0, t || ""), null;
  if (typeof e == "string" && Q?.has?.(e)) {
    const n = Q.get(e), i = ot.get(n) || Ur(e, t);
    return Ot(n, i), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if ((e instanceof Blob || e instanceof File) && Je?.has?.(e)) {
    const n = Je.get(e);
    return Ot(n), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if (!e) return null;
  const r = typeof e == "string" ? Ko(Q, e, () => new CSSStyleSheet()) : qa(e);
  if (typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r), typeof e == "string" && !ka(e)) {
    const n = Ur(e, t);
    return Q.set(e, r), vn(r, n) ? gn(r, n) : (Nr(r), Q.delete(e), Le(e)), r;
  } else So(Qa(e), (n) => {
    if (Q.set(n, r), n) {
      if (hi(n))
        return Nr(r), Q.delete(n), Je.delete(e), Le(n, void 0, t || ""), r;
      const i = Ur(n, t);
      return vn(r, i) ? gn(r, i) : (Nr(r), Q.delete(n), Je.delete(e), Le(n, void 0, t || "")), r;
    }
  });
  return r;
}, ko = (e, t) => {
  if (!(!e || e.nodeType === 3)) {
    if (e.nodeType === 11) {
      for (const r of e.childNodes || []) ko(r, t);
      return;
    }
    if (Pt(e) && t.add(e), typeof e.querySelectorAll == "function")
      try {
        for (const r of e.querySelectorAll("*")) Pt(r) && t.add(r);
      } catch {
      }
  }
}, Wa = (e, t = "tree") => {
  for (const r of e)
    if (Pt(r))
      for (const n of ao) n(r, t);
}, Mo = (e) => {
  typeof e == "function" && ao.add(e);
}, wu = (e) => {
  if (!e || typeof MutationObserver > "u" || Ir.has(e)) return e;
  Ir.add(e), ta.add(e);
  const t = new MutationObserver((r) => {
    const n = /* @__PURE__ */ new Set();
    for (const i of r) if (i.type === "childList") {
      for (const s of i.addedNodes) ko(s, n);
      const o = i.target?.getRootNode?.();
      if (o instanceof ShadowRoot && Pt(o.host)) {
        const s = o.adoptedStyleSheets;
        (!s || s.length === 0) && n.add(o.host);
      }
    } else i.type === "attributes" && i.target && Pt(i.target) && n.add(i.target);
    Wa(n, "mutation");
  });
  try {
    t.observe(e, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: [...co]
    });
  } catch {
    return Ir.delete(e), e;
  }
  return e;
}, gu = () => {
  if (typeof document > "u") return;
  const e = typeof URL < "u" && typeof URL.canParse == "function";
  for (const [t, r] of Q) {
    if (!r || typeof t != "string" || e && URL.canParse(t)) continue;
    const n = ot.get(r) || t;
    Ot(r, n), document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r);
  }
}, Nr = (e) => {
  if (!e) return !1;
  const t = typeof e == "string" ? Q.get(e) : e;
  if (!t || typeof document > "u") return !1;
  const r = document.adoptedStyleSheets, n = r.indexOf(t);
  return n !== -1 ? (r.splice(n, 1), !0) : !1;
}, vu = (e) => {
  if (e?.computedStyleMap) {
    const t = e.computedStyleMap().get("transform")?.toMatrix?.();
    if (t) return t;
  } else if (e) {
    const t = getComputedStyle(e);
    return new DOMMatrix(t?.getPropertyValue?.("transform"));
  }
  return new DOMMatrix();
}, bu = (e) => {
  const t = getComputedStyle(e)?.getPropertyValue?.("transform-origin") || "50% 50%";
  return Ma(t, e);
}, wt = (e, t) => {
  if ("computedStyleMap" in e) {
    const r = e?.computedStyleMap?.()?.get(t);
    return r instanceof CSSUnitValue ? r?.value || 0 : r?.toString?.();
  }
  if (e instanceof HTMLElement) {
    const r = getComputedStyle?.(e, "");
    return parseFloat(r?.getPropertyValue?.(t)?.replace?.("px", "")) || 0;
  }
  return parseFloat((e?.style ?? e).getPropertyValue?.(t)?.replace?.("px", "")) || 0;
}, Cu = (e) => {
  let t = 1, r = e;
  for (; r; ) {
    if ("currentCSSZoom" in r) {
      const i = r.currentCSSZoom;
      if (typeof i == "number") return t *= i;
    }
    const n = getComputedStyle(r);
    if (n.zoom && n.zoom !== "normal") return t *= parseFloat(n.zoom);
    if (n.zoom && n.zoom !== "normal" || "currentCSSZoom" in r) return t;
    r = r?.offsetParent ?? r?.parentElement;
  }
  return t;
}, xu = (e, t) => wt?.(e, t), Eu = (e, t) => t == "inline" ? wt(e, "padding-inline-start") + wt(e, "padding-inline-end") : wt(e, "padding-block-start") + wt(e, "padding-block-end"), xe = typeof document < "u" ? document?.createElement?.("style") : null;
xe && (document.querySelector("head")?.appendChild?.(xe), xe.dataset.owner = "DOM");
var gi = (e, t, r = "") => {
  e[0][e[1]] = e[1] == "innerHTML" ? Nn(t, r) : t;
}, Tu = (e) => e?.map?.((t) => Ba(...t)), Ka = (e, t) => (t ||= xe?.sheet, Er(t, e)), ku = (e, t) => {
  t ||= xe?.sheet;
  const r = Co(t, e);
  return wn(r);
}, Mu = (e, t) => (t ||= xe?.sheet, Ia(Co(t, e))), Vu = (e) => (e ||= xe?.sheet, bo(e)), Lu = (e, t = "", r) => (r ||= xe?.sheet, Da(r, e, t)), Bn = (e) => {
  if (e.id) return `#${di(e.id)}`;
  let t = e.getAttribute("data-style-id");
  return t || (t = Ta(), e.setAttribute("data-style-id", t)), `[data-style-id="${di(t)}"]`;
}, Ga = (e, t) => (t = t.trim(), e ? t ? t.startsWith("::") ? `${e}${t}` : `${e} ${t}` : e : t), Ya = (e, t, r, n) => {
  const i = Array.from(e?.cssRules || []), o = t.trim(), s = n.trim();
  return i.findIndex((a) => {
    if (!(a instanceof CSSStyleRule)) return !1;
    const l = a.selectorText?.trim?.() ?? "";
    return l === o ? !0 : s && l.endsWith(s) ? l.slice(0, l.length - s.length).trim() === r : !1;
  });
}, jn = (e, t, r = "ux-query", n = null) => {
  const i = Ct(n) || pi(n) ? n : n?.getRootNode?.() ?? (typeof document < "u" ? document : null), o = xa(n) ? n : null;
  let s = "";
  o ? s = Bn(o) : Ct(i) ? s = ":host" : pi(i) && (s = ":root");
  let a = null;
  if (Ct(i) ? (a = i.querySelector("style[data-ux-query]"), !a && typeof document < "u" && (a = document.createElement("style"), a.setAttribute("data-ux-query", ""), i.appendChild(a))) : a = Za(), t ||= a?.sheet, !t) return;
  if (r) return jn(e, Ka(r, t), null, n);
  const l = Ga(s, e);
  let u = Ya(t, l, s, e);
  return u === -1 && (u = t.insertRule(`${l} {}`)), t.cssRules?.[u];
};
function Za() {
  return xe ?? null;
}
var Xa = (e) => {
  if (!e) return null;
  if (_e.has(e)) return _e.get(e);
  if (e instanceof Blob || e instanceof File) {
    if (ht.has(e)) return ht.get(e);
    const t = URL.createObjectURL(e);
    return ht.set(e, t), _e.set(t, t), t;
  }
  if (URL.canParse(e) || e?.trim?.()?.startsWith?.("./")) {
    const t = fetch(e?.replace?.("?url", "?raw"), {
      cache: "force-cache",
      mode: "same-origin",
      priority: "high"
    })?.then?.(async (r) => {
      const n = await r.blob(), i = URL.createObjectURL(n);
      return ht.set(n, i), _e.set(e, i), _e.set(i, i), i;
    });
    return _e.set(e, t), t;
  }
  if (typeof e == "string") {
    const t = new Blob([e], { type: "text/css" }), r = URL.createObjectURL(t);
    return ht.set(t, r), _e.set(r, r), r;
  }
  return e;
}, Qa = (e) => {
  if (!e) return "";
  if (pt.has(e)) return pt.get(e) ?? "";
  if (e instanceof Blob || e instanceof File) {
    if (qt.has(e)) return qt.get(e) ?? "";
    const t = e?.text?.()?.then?.((r) => (qt.set(e, r), r));
    return qt.set(e, t), t;
  }
  if (URL.canParse(e) || e?.trim?.()?.startsWith?.("./")) {
    const t = fetch(e?.replace?.("?url", "?raw"), {
      cache: "force-cache",
      mode: "same-origin",
      priority: "high"
    })?.then?.(async (r) => {
      const n = await r.text();
      return pt.set(e, n), n;
    });
    return pt.set(e, t), t;
  }
  return typeof e == "string" && pt.set(e, e), e;
}, Ru = (e, t = "ux-query", r = null) => {
  if (!e || !ct()) return null;
  const n = Ct(r) ? r : r?.getRootNode ? r.getRootNode({ composed: !0 }) : null, i = Ct(n), o = i ? n.adoptedStyleSheets : typeof document < "u" ? document.adoptedStyleSheets : null;
  if (!o) return null;
  const s = `${t || ""}:${e}`;
  let a;
  if (i) {
    let c = li.get(n);
    c || (c = /* @__PURE__ */ new Map(), li.set(n, c)), a = c.get(s), a || (a = new CSSStyleSheet(), c.set(s, a), o.includes(a) || o.push(a));
  } else
    a = ai.get(s), a || (a = new CSSStyleSheet(), ai.set(s, a), o.includes(a) || o.push(a));
  if (t) {
    let c;
    if (i) {
      let f = Ft.get(n);
      f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), c = f.get(t);
    } else c = ui.get(t);
    if (!c && (c = Er(a, t), c))
      if (i) {
        let f = Ft.get(n);
        f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), f.set(t, c);
      } else ui.set(t, c);
    if (c) {
      let f = Array.from(c.cssRules || []).findIndex((h) => h instanceof CSSStyleRule && h.selectorText?.trim?.() === e?.trim?.());
      if (f === -1) try {
        f = c.insertRule(`${e} {}`, c.cssRules.length);
      } catch {
        return null;
      }
      return c.cssRules[f];
    }
  }
  let l = Array.from(a.cssRules || []).findIndex((c) => c instanceof CSSStyleRule && c.selectorText?.trim?.() === e?.trim?.());
  if (l === -1) try {
    l = a.insertRule(`${e} {}`, a.cssRules.length);
  } catch {
    return null;
  }
  const u = a.cssRules[l];
  return u instanceof CSSStyleRule ? u : null;
}, vi = !1, Et = "", bn = !1, Ja = (e) => {
  const t = [...e?.length ? e : ya];
  return [...new Set(t.filter(Boolean))];
}, bi = (e, t, r = Ut) => `${e}\0${[...t].sort().join(",")}\0${r === !1 ? "" : r}`, $t = (e = typeof document < "u" ? document.documentElement : null, t) => {
  if (!e || typeof getComputedStyle != "function") return "";
  const r = getComputedStyle(e), n = [
    e.getAttribute?.("data-theme") || e.getAttribute?.("theme") || "",
    e.getAttribute?.("data-color-scheme") || e.getAttribute?.("color-scheme") || r.colorScheme || "",
    r.getPropertyValue("--base-color").trim(),
    r.getPropertyValue("--color-primary").trim()
  ];
  if (t && t !== e) {
    const i = getComputedStyle(t);
    n.push(t.getAttribute?.("data-theme") || "", i.getPropertyValue("--base-color").trim());
  }
  return n.join("|");
}, Kt = (e, t, r) => {
  const n = t.getPropertyValue(r)?.trim();
  n && e.set(r, n);
}, el = new Set(uo), Ci = (e) => e.startsWith("--") ? 2 : el.has(e) ? 0 : 1, tl = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = new Set(t);
  if (n.has("colors")) for (const i of uo) Kt(r, e, i);
  if (n.has("typography")) for (const i of aa) Kt(r, e, i);
  if (n.has("motion")) for (const i of la) Kt(r, e, i);
  if (n.has("tokens") || n.has("colors")) for (let i = 0; i < e.length; i++) {
    const o = e.item(i);
    o.startsWith("--") && (n.has("tokens") || La(o)) && Kt(r, e, o);
  }
  return r;
}, rl = (e, t, r = fo, n = Ut) => {
  const i = [], o = [...t].sort((l, u) => Ci(l[0]) - Ci(u[0]));
  for (const [l, u] of o) {
    if (!l || !u) continue;
    const c = u.replace(/\s*!important\s*$/i, "").trim();
    c && i.push(`${l}: ${c} !important;`);
  }
  if (!i.length) return "";
  const s = `${e} {
${i.join(`
`)}
}`, a = n ? `@media ${n} {
${s}
}` : s;
  return [Hn(r), Un(r, a)].filter(Boolean).join("");
}, Vo = (e) => {
  if (!e || e.nodeType !== 1) return [];
  const t = /* @__PURE__ */ new Set([e]), r = e.closest?.(ma.join(", "));
  return r instanceof HTMLElement && t.add(r), [...t];
}, Lo = (e) => e ? e.classList?.contains("view-settings") || e.closest?.(".view-settings") ? po : e.classList?.contains("view-explorer") || e.closest?.(".view-explorer") || e.querySelector?.("ui-file-manager") ? ho : [] : [], nl = (e, t = Sa, r = !0) => {
  if (!e || !t.length) return [];
  const n = Bn(e), i = r ? mr : (s, a) => {
    try {
      const l = s.querySelector(a);
      return l instanceof HTMLElement ? l : null;
    } catch {
      return null;
    }
  }, o = /* @__PURE__ */ new Map();
  for (const s of t) {
    const a = String(s || "").trim();
    if (!a) continue;
    const l = i(e, a);
    if (!l || l === e) continue;
    const u = l.getRootNode() === e.getRootNode() ? `${n} ${a}` : a, c = o.get(l);
    c ? c.includes(u) || c.push(u) : o.set(l, [u]);
  }
  return [...o].map(([s, a]) => ({
    el: s,
    selector: a.join(", ")
  }));
}, Ro = (e) => {
  const t = e.getRootNode?.();
  return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.adoptedStyleSheets ?? null : typeof document < "u" ? document.adoptedStyleSheets ?? null : null;
}, Po = (e, t) => {
  const r = e.getRootNode?.();
  try {
    if (typeof ShadowRoot < "u" && r instanceof ShadowRoot) {
      r.adoptedStyleSheets = t;
      return;
    }
    typeof document < "u" && (document.adoptedStyleSheets = t);
  } catch {
  }
}, Ao = (e, t) => {
  if (t.sheet && ct()) {
    const r = Ro(e);
    if (!r) return;
    if (r.includes(t.sheet)) {
      t.adopted = !0;
      return;
    }
    try {
      r.push(t.sheet), t.adopted = !0;
      return;
    } catch {
      Po(e, [...r, t.sheet]), t.adopted = !0;
      return;
    }
  }
  t.styleEl && typeof document < "u" && (t.styleEl.isConnected || document.head?.append(t.styleEl), t.adopted = !0);
}, at = (e, t) => {
  if (t.sheet && ct()) {
    const r = Ro(e);
    if (r) {
      const n = r.indexOf(t.sheet);
      if (n !== -1) try {
        r.splice(n, 1);
      } catch {
        Po(e, r.filter((i) => i !== t.sheet));
      }
    }
  }
  t.styleEl?.remove(), t.adopted = !1;
}, Oo = (e, t) => {
  if (e.cssText = t, !t) return !1;
  if (e.sheet && ct()) try {
    return e.sheet.replaceSync(t), !0;
  } catch (r) {
    return console.warn("[style-lib] bake replaceSync failed", r), !1;
  }
  return e.styleEl ? (e.styleEl.textContent = t, !0) : !1;
}, qn = (e, t) => {
  const r = le.get(e.cacheKey);
  r?.timer && clearTimeout(r.timer);
  const n = {
    cssText: e.cssText,
    fingerprint: e.fingerprint,
    categories: e.categories,
    selector: e.selector,
    expires: Date.now() + t
  };
  t > 0 && typeof setTimeout == "function" && (n.timer = setTimeout(() => {
    le.get(e.cacheKey) === n && le.delete(e.cacheKey);
  }, t)), le.set(e.cacheKey, n);
}, $o = (e) => {
  const t = le.get(e);
  t?.timer && clearTimeout(t.timer), le.delete(e);
}, il = () => {
  for (const e of le.values()) e.timer && clearTimeout(e.timer);
  le.clear();
}, ol = (e, t = In) => {
  const r = q.get(e);
  r && (r.adopted && at(e, r), Ae.delete(e), r.cssText && qn(r, t));
}, sl = (e, t = In) => {
  const r = q.get(e);
  if (!r || !e.isConnected) return;
  const n = $t(void 0, e), i = le.get(r.cacheKey);
  if (!r.cssText && i && i.fingerprint === n && (Oo(r, i.cssText), r.fingerprint = i.fingerprint), !r.cssText || r.fingerprint !== n) {
    _t(e, {
      categories: r.categories,
      cacheMs: t,
      layer: fo
    });
    return;
  }
  Ao(e, r), Ae.add(e);
}, gt = null, al = () => (gt || typeof IntersectionObserver > "u" || (gt = new IntersectionObserver((e) => {
  for (const t of e) {
    const r = t.target;
    q.has(r) && (t.isIntersecting && r.isConnected ? sl(r) : ol(r));
  }
}, { threshold: 0 })), gt), ll = (e, t, r, n = Ut) => {
  let i = q.get(e);
  if (i)
    return i.selector = t, i.categories = r, i.media = n, i.cacheKey = bi(t, r, n), i;
  const o = ct();
  return i = {
    sheet: o ? new CSSStyleSheet() : null,
    styleEl: o || typeof document > "u" ? null : document.createElement("style"),
    selector: t,
    categories: r,
    cssText: "",
    fingerprint: "",
    adopted: !1,
    cacheKey: bi(t, r, n),
    media: n
  }, i.styleEl && (i.styleEl.dataset.uxBaked = "", i.styleEl.dataset.owner = "style-lib"), q.set(e, i), al()?.observe(e), i;
}, ul = () => {
  bn = !1;
  const e = [...yn];
  yn.clear();
  for (const t of e) {
    if (!t.isConnected || !q.has(t)) continue;
    const r = q.get(t);
    _t(t, r ? {
      categories: r.categories,
      selector: r.selector,
      media: r.media
    } : {});
  }
}, _o = (e) => {
  yn.add(e), !bn && (bn = !0, scheduler?.yield?.()?.then?.(ul));
}, zr = (e = "theme") => {
  const t = $t();
  if (!(e !== "force" && t === Et && Et)) {
    Et = t, il();
    for (const r of [...Ae]) {
      const n = q.get(r);
      if (!n) {
        Ae.delete(r);
        continue;
      }
      at(r, n), n.cssText = "", n.fingerprint = "", _o(r);
    }
  }
}, cl = () => {
  if (!(vi || typeof document > "u")) {
    vi = !0, Et = $t(), Mo((e) => {
      if ($t() !== Et) {
        zr("style-tree");
        return;
      }
      e instanceof HTMLElement && q.has(e) && _o(e);
    });
    try {
      new MutationObserver(() => zr("theme-attr")).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: [...ua]
      });
    } catch {
    }
    try {
      matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener?.("change", () => zr("color-scheme"));
    } catch {
    }
  }
}, _t = (e, t = {}) => {
  if (!e || e.nodeType !== 1 || typeof getComputedStyle != "function") return null;
  cl();
  const r = Ja(t.categories), n = t.layer || "ux-baked", i = t.cacheMs ?? 3e4, o = t.media === void 0 ? Ut : t.media, s = t.selector?.trim() || Bn(e), a = $t(void 0, e), l = ll(e, s, r, o);
  l.fingerprint = a;
  const u = le.get(l.cacheKey);
  let c = "";
  if (u && u.fingerprint === a && u.cssText) c = u.cssText;
  else {
    const f = getComputedStyle(e);
    c = rl(s, tl(f, r), n, o);
  }
  return c ? (Oo(l, c), qn(l, i), Ra(e) ? (Ao(e, l), Ae.add(e)) : (at(e, l), Ae.delete(e)), l) : (at(e, l), Ae.delete(e), l);
}, Cn = (e, t = !0) => {
  if (!e) return;
  const r = q.get(e);
  r && (at(e, r), Ae.delete(e), gt?.unobserve(e), t && r.cssText ? qn(r, In) : $o(r.cacheKey), q.delete(e));
}, Pu = (e, t) => {
  if (!e) return null;
  const r = q.get(e);
  return r && (at(e, r), r.cssText = "", $o(r.cacheKey)), _t(e, t ?? (r ? {
    categories: r.categories,
    selector: r.selector,
    media: r.media
  } : {}));
}, Au = (e) => e ? q.get(e) : void 0, fl = (e, t = {}) => {
  const r = {
    media: Ut,
    pierceShadow: t.pierceShadow !== !1,
    ...t
  }, n = Vo(e), i = nl(e, r.also ?? Lo(e), r.pierceShadow !== !1), o = [], s = /* @__PURE__ */ new Set();
  for (const a of n) {
    const l = _t(a, r);
    l && o.push(l);
  }
  for (const { el: a, selector: l } of i) {
    if (n.includes(a)) continue;
    const u = _t(a, {
      ...r,
      selector: l
    });
    u && o.push(u), s.add(a);
  }
  if (e) {
    const a = bt.get(e);
    if (a)
      for (const l of a) !s.has(l) && !n.includes(l) && Cn(l, !0);
    s.size ? bt.set(e, s) : bt.delete(e);
  }
  return o;
}, Ou = (e, t = !0) => {
  if (!e) return;
  const r = bt.get(e);
  bt.delete(e);
  for (const n of Vo(e)) Cn(n, t);
  if (r) for (const n of r) Cn(n, t);
}, $u = (e, t) => {
  const r = (n = !0) => {
    if (fl(e, t), !n || !e) return;
    const i = t?.also ?? Lo(e), o = t?.pierceShadow !== !1;
    i.length && i.some((s) => !(o ? mr(e, s) : e.querySelector(s))) && typeof requestAnimationFrame == "function" && requestAnimationFrame(() => r(!1));
  };
  if (!e || typeof requestAnimationFrame != "function") {
    r(!1);
    return;
  }
  requestAnimationFrame(() => r(!0));
}, Fn = (e) => {
  const t = e?.shadowRoot;
  if (!t) return;
  const r = mn.get(e) || [];
  for (const n of r) Ot(n);
  try {
    const n = t.adoptedStyleSheets || [];
    t.adoptedStyleSheets = [...r.filter((i) => !n.includes(i)), .../* @__PURE__ */ new Set([...n])];
  } catch {
  }
}, Br = (e, t) => {
  let r = mn.get(e);
  r || mn.set(e, r = []), t && r.indexOf(t) < 0 && r.push(t), Ot(t), Fn(e);
}, Tt = (e, t) => {
  const r = e?.shadowRoot;
  if (!r || !t) return null;
  let n = r.querySelector?.(`style[${fi}]`);
  return n ? n.textContent !== t && (n.textContent = t) : (n = Le(t, r, ""), n && n.setAttribute(fi, "")), n;
}, _u = (e = typeof document < "u" ? document : null) => {
  if (!e) return;
  const t = (n) => {
    n?.shadowRoot && (Tt(n, Io(n)), Fn(n));
  };
  e.nodeType === 1 && t(e);
  const r = (n) => {
    let i = [];
    try {
      i = n.querySelectorAll("*");
    } catch {
      return;
    }
    for (let o = 0; o < i.length; o++) {
      const s = i[o];
      s.shadowRoot && (t(s), r(s.shadowRoot));
    }
  };
  r(e);
}, Io = (e) => {
  const t = e?.styles;
  if (typeof t == "string") return t;
  if (typeof t == "function") try {
    const r = t.call(e);
    return typeof r == "string" ? r : rt(r);
  } catch {
    return null;
  }
  return rt(t);
}, hl = (e) => {
  e && (e.styles != null && Do(e, e.styles), Fn(e), Tt(e, Io(e)));
}, jr = [], qr = !1, pl = (e) => {
  !e || !(e instanceof Element) || Dr.has(e) || (Dr.add(e), jr.push(e), !qr && (qr = !0, scheduler?.yield?.()?.then?.(() => {
    qr = !1;
    const t = jr;
    jr = [];
    for (const r of t)
      Dr.delete(r), r.isConnected && hl(r);
  })));
};
Mo((e) => pl(e));
var Do = (e, t) => {
  if (!t) return null;
  let r = t;
  if (typeof t == "function") try {
    const a = new WeakRef(e);
    r = t.call(e, a);
  } catch (a) {
    return console.warn("Error calling styles function:", a), null;
  }
  if (r && typeof CSSStyleSheet < "u" && r instanceof CSSStyleSheet)
    return Br(e, r), Tt(e, rt(r));
  if (r instanceof Promise)
    return r.then((a) => {
      a instanceof CSSStyleSheet ? Br(e, a) : a != null && Do(e, a);
    }).catch((a) => {
      console.warn("Error loading adopted stylesheet:", a);
    }), null;
  if (typeof r == "string" || r instanceof Blob || r instanceof File) {
    const a = To(r, "");
    if (a) {
      const l = (u) => {
        Br(e, u);
      };
      return a instanceof Promise ? (a.then((u) => {
        l(u), Tt(e, typeof r == "string" ? r : rt(u));
      }).catch((u) => {
        console.warn("Error loading adopted stylesheet:", u);
      }), null) : (l(a), Tt(e, typeof r == "string" ? r : rt(a)));
    }
  }
  const n = typeof t == "function" || typeof t == "object" ? na : ra, i = n.get(t);
  let o = i?.styleElement, s = i?.vars;
  if (!i) {
    let a = "", l = [];
    typeof r == "string" ? a = r || "" : typeof r == "object" && r != null && (r instanceof HTMLStyleElement ? o = r : (a = typeof r.css == "string" ? r.css : typeof r == "string" ? r : String(r), l = r?.props ?? l, s = r?.vars ?? s)), !o && a && (o = Le(a, e, "ux-layer")), n.set(t, {
      css: a,
      props: l,
      vars: s,
      styleElement: o
    });
  }
  return o;
}, dl = (e) => !!e && typeof e == "object" && "ref" in e && typeof e?.unbind == "function", xn = (e, t, r, n) => {
  const i = dl(r) ? r : null;
  i && (i.bind?.(), r = i.ref), n?.(e, t, r);
  const o = Xn(e), s = Xn(r), a = Xo?.([r, "value"], (u) => {
    const c = Zn(o), f = Zn(s), h = Yn(f) ?? Yn(u);
    n?.(c, t, h);
  }), l = () => {
    i?.unbind?.(), a?.();
  };
  return Zo(r, Symbol.dispose, l), l;
}, yl = 0, Iu = (e = {}) => ({
  kind: "scroll",
  ...e
}), Du = (e = {}) => ({
  kind: "view",
  ...e
}), ml = class {
  [yo] = !0;
  id = yl++;
  #n;
  #e;
  #r;
  #i = /* @__PURE__ */ new Set();
  #o = /* @__PURE__ */ new Set();
  #s(e, t) {
    return e == null || e === "self" ? t : e === "root" ? t.ownerDocument.scrollingElement ?? t.ownerDocument.documentElement : typeof e == "object" && "value" in e && !(e instanceof Element) ? e.value ?? t : e;
  }
  #a(e) {
    for (let t = e.parentElement; t; t = t.parentElement) {
      const r = getComputedStyle(t);
      if (/(auto|scroll|overlay)/.test(r.overflow + r.overflowX + r.overflowY)) return t;
    }
    return e.ownerDocument.scrollingElement ?? e.ownerDocument.documentElement;
  }
  #f(e, t) {
    const r = e.ownerDocument.defaultView ?? globalThis;
    if (xt(t)) {
      const i = r.ScrollTimeline;
      return typeof i != "function" ? null : new i({
        source: t.source === "nearest" || t.source == null ? this.#a(e) : this.#s(t.source, e),
        axis: t.axis ?? "block"
      });
    }
    const n = r.ViewTimeline;
    return typeof n != "function" ? null : new n({
      subject: t.subject ? this.#s(t.subject, e) : e,
      axis: t.axis ?? "block",
      inset: t.inset
    });
  }
  #h(e, t, r, n) {
    const i = this.#f(e, n);
    if (!i) return this.#p(e, t, r, n);
    const o = this.#c(), s = e.animate(this.#u(r), {
      ...o,
      duration: "auto",
      delay: 0,
      endDelay: 0,
      iterations: 1,
      fill: this.#e.fill ?? "both",
      timeline: i
    });
    return n.rangeStart && (s.rangeStart = n.rangeStart), n.rangeEnd && (s.rangeEnd = n.rangeEnd), t.animation = s, () => s.cancel();
  }
  constructor(e, t = {}) {
    if (!Array.isArray(e) || e.length < 2) throw new TypeError("animatable() expects at least 2 steps");
    this.#n = e, this.#e = t, this.#r = this.#l(e[0]);
  }
  #p(e, t, r, n) {
    const o = e.animate(this.#u(r), {
      ...this.#c(),
      duration: 1e4,
      delay: 0,
      iterations: 1,
      fill: "both"
    });
    o.pause(), t.animation = o;
    const s = xt(n) ? n.source === "nearest" || n.source == null ? this.#a(e) : this.#s(n.source, e) : this.#a(e);
    let a = 0;
    const l = () => {
      if (Rt(n)) {
        const m = s === document.scrollingElement ? {
          top: 0,
          height: innerHeight
        } : s.getBoundingClientRect(), w = e.getBoundingClientRect(), y = m.height + w.height;
        return Math.min(1, Math.max(0, (m.top + m.height - w.top) / y));
      }
      const f = s, h = f.scrollHeight - f.clientHeight;
      return h > 0 ? f.scrollTop / h : 0;
    }, u = () => {
      cancelAnimationFrame(a), a = requestAnimationFrame(() => {
        o.currentTime = l() * 1e4;
      });
    }, c = s === document.scrollingElement ? window : s;
    return c.addEventListener("scroll", u, { passive: !0 }), u(), () => {
      cancelAnimationFrame(a), c.removeEventListener("scroll", u), o.cancel();
    };
  }
  get value() {
    return this.#r;
  }
  set value(e) {
    this.#r = e;
    for (const t of this.#i) t(e);
  }
  valueOf() {
    return this.#r;
  }
  toString() {
    const e = this.#r;
    return e == null ? "" : String(e);
  }
  [Symbol.toPrimitive](e) {
    if (e === "number") {
      const t = Number(this.#r);
      return Number.isFinite(t) ? t : 0;
    }
    return this.toString();
  }
  subscribe(e) {
    return this.#i.add(e), () => this.#i.delete(e);
  }
  get options() {
    return this.#e;
  }
  get steps() {
    return this.#n;
  }
  #l(e) {
    return e != null && typeof e == "object" && "value" in e ? e.value : e;
  }
  #u(e) {
    const t = this.#n.map((o) => this.#l(o)), r = t.length, n = this.#e.offsets, i = this.#e.easing;
    return t.map((o, s) => {
      const a = { offset: n?.[s] ?? (r > 1 ? s / (r - 1) : 0) };
      Array.isArray(i) && i[s] && (a.easing = i[s]);
      let l = o;
      return e.mode === "property" && e.unit != null && typeof o == "number" && (l = `${o}${e.unit}`), e.mode === "custom-property" && typeof o != "string" && (l = String(o)), a[e.target] = l, a;
    });
  }
  #c() {
    const e = this.#e;
    return {
      duration: ze(e.duration, 300),
      delay: ze(e.delay, 0),
      endDelay: e.endDelay ?? 0,
      iterations: Va(e.iterations),
      direction: e.direction ?? "normal",
      fill: e.fill ?? "both",
      composite: e.composite,
      easing: Array.isArray(e.easing) ? "linear" : e.easing ?? "linear"
    };
  }
  attach(e, t) {
    const r = {
      element: e,
      animation: null,
      cleanup: () => {
      }
    }, n = this.#e.trigger ?? "mount";
    let i;
    if (xt(n) || Rt(n)) i = this.#h(e, r, t, n);
    else {
      const o = () => {
        r.animation?.cancel();
        const s = e.animate(this.#u(t), this.#c());
        return r.animation = s, this.#d(s, t), s;
      };
      i = this.#y(e, r, o);
    }
    return this.#o.add(r), r.cleanup = () => {
      i(), this.#o.delete(r);
    }, r.cleanup;
  }
  #d(e, t) {
    e.finished.then(() => {
      const r = this.#l(this.#n[this.#n.length - 1]);
      this.value = r;
    }).catch(() => {
    });
  }
  #y(e, t, r) {
    const n = this.#e.trigger ?? "mount", i = this.#e.reverseOnExit ?? !0, o = () => {
      !t.animation || t.animation.playState === "idle" ? r() : (t.animation.playbackRate = Math.abs(t.animation.playbackRate || 1), t.animation.play());
    }, s = () => {
      t.animation && t.animation.reverse();
    };
    if (n === "mount")
      return r(), () => {
      };
    if (n === "manual") return () => {
    };
    if (n === "hover" || n === "focus") {
      const a = n === "hover" ? "pointerenter" : "focusin", l = n === "hover" ? "pointerleave" : "focusout", u = () => o(), c = () => {
        i && s();
      };
      return e.addEventListener(a, u), e.addEventListener(l, c), () => {
        e.removeEventListener(a, u), e.removeEventListener(l, c);
      };
    }
    if (n === "click") {
      let a = !0;
      const l = () => {
        a ? o() : s(), a = !a;
      };
      return e.addEventListener("click", l), () => e.removeEventListener("click", l);
    }
    if (n === "visible") {
      if (typeof IntersectionObserver != "function")
        return r(), () => {
        };
      const a = new IntersectionObserver((l) => {
        for (const u of l) u.isIntersecting ? o() : i && t.animation && s();
      }, this.#e.intersection);
      return a.observe(e), () => a.disconnect();
    }
    if (n != null && typeof n == "object" && "value" in n) {
      const a = (u) => u ? o() : s();
      a(n.value);
      const l = typeof n.subscribe == "function" ? n.subscribe(a) : null;
      return () => l?.();
    }
    if (n === "show" || n === "hide" || n === "remove") {
      const a = n === "show" ? "u2-before-show" : n === "hide" ? "u2-before-hide" : "u2-before-remove", l = n === "remove" ? "data-removing" : "data-hidden", u = n !== "show", c = (h) => {
        h.defaultPrevented || o();
      };
      e.addEventListener(a, c);
      const f = new MutationObserver(() => {
        e.hasAttribute(l) === u ? o() : i && t.animation && s();
      });
      return f.observe(e, {
        attributes: !0,
        attributeFilter: [l]
      }), () => {
        e.removeEventListener(a, c), f.disconnect();
      };
    }
    return () => {
    };
  }
  #t(e) {
    for (const t of this.#o) t.animation && e(t.animation);
    return this;
  }
  play() {
    return this.#t((e) => e.play());
  }
  pause() {
    return this.#t((e) => e.pause());
  }
  reverse() {
    return this.#t((e) => e.reverse());
  }
  cancel() {
    return this.#t((e) => e.cancel());
  }
  finish() {
    return this.#t((e) => e.finish());
  }
  set playbackRate(e) {
    this.#t((t) => {
      t.playbackRate = e;
    });
  }
  get finished() {
    const e = [];
    return this.#t((t) => e.push(t.finished.catch(() => {
    }))), Promise.all(e).then(() => {
    });
  }
}, Hu = (e, t) => new ml(e, t), Sl = (e) => e != null && typeof e == "object" && e[yo] === !0, wl = 0, kt = (e) => {
  const t = e.value?.value, r = typeof t == "number" ? t : Number(t);
  if (!Number.isFinite(r)) throw new TypeError(`Reactive CSS value "${String(t)}" is not finite`);
  return r;
}, gl = (e) => {
  const t = Number(e?.value);
  return Number.isFinite(t) ? t : 0;
}, xi = (e, t) => {
  let r = e;
  for (const n of t) r = r.replace(new RegExp(`var\\(\\s*${At(n.marker)}\\s*\\)`, "g"), String(n.value));
  return r;
}, Fr = (e, t) => {
  const r = At(t);
  return new RegExp(`^var\\(\\s*${r}\\s*\\)$`).test(e.trim());
}, Ei = (e, t) => {
  let r = e;
  return r != null && typeof r == "object" && "value" in r && !(r instanceof Element) && (r = r.value), r == null || r === "" ? t ? `0${t}` : "0" : t != null && typeof r == "number" ? `${r}${t}` : String(r);
}, Wr = (e, t, r) => {
  if (!r) return !1;
  const n = At(t), i = At(r);
  return new RegExp(`^calc\\(\\s*var\\(\\s*${n}\\s*\\)\\s*\\*\\s*1${i}\\s*\\)$`, "i").test(e.trim());
}, vl = (e, t, r, n) => {
  if (typeof t?.parseAll == "function") {
    const i = t.parseAll(r, n);
    e.set(r, ...i);
    return;
  }
  if (typeof t?.parse == "function") {
    e.set(r, t.parse(r, n));
    return;
  }
  e.set(r, n);
}, Ho = (e) => {
  const t = [];
  let r = 0;
  for (; r < e.length; ) {
    const n = e.slice(r), i = /^\s+/.exec(n);
    if (i) {
      r += i[0].length;
      continue;
    }
    const o = /^var\(\s*(--[a-zA-Z0-9_-]+)\s*\)/.exec(n);
    if (o) {
      t.push({
        kind: "variable",
        marker: o[1]
      }), r += o[0].length;
      continue;
    }
    const s = /^(?:\d*\.\d+|\d+\.?\d*)(?:[eE][+-]?\d+)?/.exec(n);
    if (s) {
      r += s[0].length;
      const u = /^(%|[a-zA-Z]+)/.exec(e.slice(r)), c = u?.[0] ?? null;
      u && (r += u[0].length), t.push({
        kind: "number",
        value: Number(s[0]),
        unit: c == null ? null : c.toLowerCase()
      });
      continue;
    }
    const a = /^[a-zA-Z_][a-zA-Z0-9_-]*/.exec(n);
    if (a) {
      t.push({
        kind: "identifier",
        value: a[0].toLowerCase()
      }), r += a[0].length;
      continue;
    }
    const l = n[0];
    if (l === "+" || l === "-" || l === "*" || l === "/" || l === "(" || l === ")" || l === ",") {
      t.push({
        kind: "symbol",
        value: l
      }), r++;
      continue;
    }
    throw new SyntaxError(`Unsupported Typed OM numeric token near "${n}"`);
  }
  return t;
}, Uo = class {
  tokens;
  win;
  reactiveByMarker;
  typedByMarker;
  index = 0;
  leaves = [];
  constructor(e, t, r, n) {
    this.tokens = e, this.win = t, this.reactiveByMarker = r, this.typedByMarker = n;
  }
  parse() {
    const e = this.parseSum();
    if (this.index !== this.tokens.length) throw new SyntaxError("Unexpected trailing Typed OM expression");
    return {
      root: e,
      leaves: this.leaves
    };
  }
  current() {
    return this.tokens[this.index];
  }
  consume() {
    const e = this.tokens[this.index];
    if (!e) throw new SyntaxError("Unexpected end of Typed OM expression");
    return this.index++, e;
  }
  consumeSymbol(e) {
    const t = this.consume();
    if (t.kind !== "symbol" || t.value !== e) throw new SyntaxError(`Expected "${e}"`);
  }
  matchesSymbol(e) {
    const t = this.current();
    return t?.kind === "symbol" && t.value === e;
  }
  createMath(e, ...t) {
    const r = st(this.win, e);
    if (typeof r != "function") throw new TypeError(`${e} is not supported`);
    return new r(...t);
  }
  parseSum() {
    let e = this.parseProduct();
    for (; this.matchesSymbol("+") || this.matchesSymbol("-"); ) {
      const t = this.consume(), r = this.parseProduct();
      if (t.kind !== "symbol") throw new SyntaxError("Expected a sum operator");
      t.value === "+" ? e = this.createMath("CSSMathSum", e, r) : e = this.createMath("CSSMathSum", e, this.createMath("CSSMathNegate", r));
    }
    return e;
  }
  parseProduct() {
    let e = this.parseUnary();
    for (; this.matchesSymbol("*") || this.matchesSymbol("/"); ) {
      const t = this.consume(), r = this.parseUnary();
      if (t.kind !== "symbol") throw new SyntaxError("Expected a product operator");
      t.value === "*" ? e = this.createMath("CSSMathProduct", e, r) : e = this.createMath("CSSMathProduct", e, this.createMath("CSSMathInvert", r));
    }
    return e;
  }
  parseUnary() {
    return this.matchesSymbol("+") ? (this.consume(), this.parseUnary()) : this.matchesSymbol("-") ? (this.consume(), this.createMath("CSSMathNegate", this.parseUnary())) : this.parsePrimary();
  }
  parsePrimary() {
    const e = this.consume();
    if (e.kind === "number") return D(this.win, e.unit ?? "number", e.value);
    if (e.kind === "variable") {
      const t = this.reactiveByMarker.get(e.marker);
      if (t) {
        if (this.matchesSymbol("*")) {
          const i = this.index;
          this.consume();
          const o = this.current();
          if (o?.kind === "number" && o.value === 1 && typeof o.unit == "string" && (!t.multipliedByUnit || t.multipliedByUnit === o.unit.toLowerCase())) {
            this.consume();
            const s = D(this.win, o.unit.toLowerCase(), kt(t));
            return this.leaves.push({
              slot: t,
              value: s
            }), s;
          }
          this.index = i;
        }
        const n = D(this.win, "number", kt(t));
        return this.leaves.push({
          slot: t,
          value: n
        }), n;
      }
      const r = this.typedByMarker.get(e.marker);
      if (r) return r.value;
      throw new SyntaxError(`Unknown style slot "${e.marker}"`);
    }
    if (e.kind === "symbol" && e.value === "(") {
      const t = this.parseSum();
      return this.consumeSymbol(")"), t;
    }
    if (e.kind === "identifier") return this.parseFunction(e.value);
    throw new SyntaxError("Expected a Typed OM numeric value");
  }
  parseFunction(e) {
    if (this.consumeSymbol("("), e === "calc") {
      const r = this.parseSum();
      return this.consumeSymbol(")"), r;
    }
    const t = [];
    if (!this.matchesSymbol(")"))
      for (t.push(this.parseSum()); this.matchesSymbol(","); )
        this.consume(), t.push(this.parseSum());
    if (this.consumeSymbol(")"), e === "min") {
      if (t.length === 0) throw new SyntaxError("min() requires a value");
      return this.createMath("CSSMathMin", ...t);
    }
    if (e === "max") {
      if (t.length === 0) throw new SyntaxError("max() requires a value");
      return this.createMath("CSSMathMax", ...t);
    }
    if (e === "clamp") {
      if (t.length !== 3) throw new SyntaxError("clamp() requires three values");
      return this.createMath("CSSMathClamp", t[0], t[1], t[2]);
    }
    throw new SyntaxError(`Unsupported Typed OM function "${e}"`);
  }
}, bl = (e, t, r, n) => {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of r) i.set(s.marker, s);
  for (const s of n) o.set(s.marker, s);
  return new Uo(Ho(e), t, i, o).parse();
}, Cl = (e) => e.trim().toLowerCase() === "transform", xl = (e, t, r, n) => {
  const i = Ho(e), o = [], s = [], a = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const g of r) a.set(g.marker, g);
  for (const g of n) l.set(g.marker, g);
  const u = () => D(t, "px", 0), c = () => D(t, "number", 1);
  let f = 0;
  const h = () => i[f], m = () => {
    const g = i[f];
    if (!g) throw new SyntaxError("Unexpected end of transform expression");
    return f++, g;
  }, w = (g) => {
    const d = m();
    if (d.kind !== "symbol" || d.value !== g) throw new SyntaxError(`Expected "${g}"`);
  }, y = () => {
    const g = f;
    let d = 0;
    for (; f < i.length; ) {
      const z = i[f];
      if (z.kind === "symbol" && z.value === "(") {
        d++, f++;
        continue;
      }
      if (z.kind === "symbol" && z.value === ")") {
        if (d === 0) break;
        d--, f++;
        continue;
      }
      if (z.kind === "symbol" && z.value === "," && d === 0) break;
      f++;
    }
    const E = i.slice(g, f);
    if (E.length === 0) throw new SyntaxError("Empty transform function argument");
    const b = new Uo(E, t, a, l).parse();
    return o.push(...b.leaves), b.root;
  }, S = () => {
    const g = [];
    if (w("("), !(h()?.kind === "symbol" && h()?.value === ")"))
      for (g.push(y()); h()?.kind === "symbol" && h()?.value === ","; )
        m(), g.push(y());
    return w(")"), g;
  }, x = (g, d) => {
    const E = (b) => {
      const z = st(t, b);
      if (typeof z != "function") throw new TypeError(`${b} is not supported`);
      return z;
    };
    switch (g) {
      case "translate": {
        const b = E("CSSTranslate");
        if (d.length === 1) return new b(d[0], u());
        if (d.length === 2) return new b(d[0], d[1]);
        if (d.length === 3) return new b(d[0], d[1], d[2]);
        throw new SyntaxError("translate() expects 1..3 args");
      }
      case "translatex":
        return new (E("CSSTranslate"))(d[0], u());
      case "translatey":
        return new (E("CSSTranslate"))(u(), d[0]);
      case "translatez":
        return new (E("CSSTranslate"))(u(), u(), d[0]);
      case "translate3d":
        if (d.length !== 3) throw new SyntaxError("translate3d() expects 3 args");
        return new (E("CSSTranslate"))(d[0], d[1], d[2]);
      case "scale": {
        const b = E("CSSScale");
        if (d.length === 1) return new b(d[0], d[0]);
        if (d.length === 2) return new b(d[0], d[1]);
        if (d.length === 3) return new b(d[0], d[1], d[2]);
        throw new SyntaxError("scale() expects 1..3 args");
      }
      case "scalex":
        return new (E("CSSScale"))(d[0], c());
      case "scaley":
        return new (E("CSSScale"))(c(), d[0]);
      case "scalez":
        return new (E("CSSScale"))(c(), c(), d[0]);
      case "scale3d":
        if (d.length !== 3) throw new SyntaxError("scale3d() expects 3 args");
        return new (E("CSSScale"))(d[0], d[1], d[2]);
      case "rotate": {
        const b = E("CSSRotate");
        if (d.length === 1) return new b(d[0]);
        if (d.length === 4) return new b(d[0], d[1], d[2], d[3]);
        throw new SyntaxError("rotate() expects 1 or 4 args");
      }
      case "rotatex":
        return new (E("CSSRotate"))(c(), D(t, "number", 0), D(t, "number", 0), d[0]);
      case "rotatey":
        return new (E("CSSRotate"))(D(t, "number", 0), c(), D(t, "number", 0), d[0]);
      case "rotatez":
        return new (E("CSSRotate"))(D(t, "number", 0), D(t, "number", 0), c(), d[0]);
      case "rotate3d":
        if (d.length !== 4) throw new SyntaxError("rotate3d() expects 4 args");
        return new (E("CSSRotate"))(d[0], d[1], d[2], d[3]);
      case "skew": {
        const b = E("CSSSkew");
        if (d.length === 1) return new b(d[0], D(t, "deg", 0));
        if (d.length === 2) return new b(d[0], d[1]);
        throw new SyntaxError("skew() expects 1..2 args");
      }
      case "skewx":
        return new (E("CSSSkewX"))(d[0]);
      case "skewy":
        return new (E("CSSSkewY"))(d[0]);
      case "perspective":
        return new (E("CSSPerspective"))(d[0]);
      default:
        throw new SyntaxError(`Unsupported transform function "${g}"`);
    }
  };
  for (; f < i.length; ) {
    const g = m();
    if (g.kind !== "identifier") throw new SyntaxError("Expected a transform function name");
    const d = S();
    s.push(x(g.value, d));
  }
  if (s.length === 0) throw new SyntaxError("Empty transform list");
  const I = st(t, "CSSTransformValue");
  if (typeof I != "function") throw new TypeError("CSSTransformValue is not supported");
  return {
    root: new I(s),
    leaves: o
  };
}, Ti = (e, t, r, n, i) => Cl(e) ? xl(t, r, n, i) : bl(t, r, n, i), Kr = (e, t) => {
  for (const r of t) {
    const n = e.get(r.slot.marker);
    n ? n.push(r) : e.set(r.slot.marker, [r]);
  }
}, Gr = (e, t, r) => e.map((n) => ({
  slot: n.slot,
  value: n.value,
  property: t,
  root: r
})), El = (e, t, r, n, i, o) => {
  const s = e.ownerDocument.createElement("span");
  s.style.cssText = t, Oa(e, "");
  const a = e, l = a.attributeStyleMap ?? a.styleMap, u = e.ownerDocument.defaultView ?? globalThis, c = u?.CSSStyleValue ?? globalThis.CSSStyleValue, f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), m = [], w = /* @__PURE__ */ new Set();
  for (const y of o) {
    let S = null;
    for (let x = 0; x < s.style.length; x++) {
      const I = s.style.item(x), g = s.style.getPropertyValue(I);
      if (Fr(g, y.marker)) {
        S = {
          mode: "property",
          target: I
        }, e.style.setProperty(I, Ei(y.value.value)), w.add(I);
        break;
      }
      if (Wr(g, y.marker, y.multipliedByUnit)) {
        S = {
          mode: "property",
          target: I,
          unit: y.multipliedByUnit
        }, e.style.setProperty(I, Ei(y.value.value, y.multipliedByUnit)), w.add(I);
        break;
      }
    }
    if (!S) {
      const x = Number(y.value.value) || 0;
      Ml(u, y.marker, x), e.style.setProperty(y.marker, String(x)), S = {
        mode: "custom-property",
        target: y.marker
      };
    }
    m.push(y.value.attach(e, S));
  }
  for (let y = 0; y < s.style.length; y++) {
    const S = s.style.item(y);
    if (w.has(S)) continue;
    const x = s.style.getPropertyValue(S), I = s.style.getPropertyPriority(S), g = r.filter((k) => Si(x, k.marker)), d = n.filter((k) => Si(x, k.marker));
    if (g.length === 0 && d.length === 0) {
      e.style.setProperty(S, x, I);
      continue;
    }
    const E = l?.set && !I && !S.startsWith("--");
    let b = !1;
    if (E && d.length > 0) try {
      const k = d.length === 1 && g.length === 0 ? d[0] : null;
      if (k && Wr(x, k.marker, k.multipliedByUnit)) {
        const P = D(u, k.multipliedByUnit, kt(k));
        l.set(S, P), Kr(f, Gr([{
          slot: k,
          value: P
        }], S, P)), b = !0;
      } else if (k && Fr(x, k.marker)) {
        const P = D(u, "number", kt(k));
        l.set(S, P), Kr(f, Gr([{
          slot: k,
          value: P
        }], S, P)), b = !0;
      } else {
        const P = Ti(S, x, u, d, g);
        l.set(S, P.root), Kr(f, Gr(P.leaves, S, P.root)), b = !0;
      }
    } catch {
    }
    if (b) continue;
    if (E && d.length === 0 && g.length > 0) try {
      const k = g.length === 1 ? g[0] : null;
      if (k && Fr(x, k.marker))
        l.set(S, k.value), b = !0;
      else if (k && Wr(x, k.marker, k.multipliedByUnit)) {
        const P = st(u, "CSSMathProduct");
        if (typeof P != "function") throw new TypeError("CSSMathProduct is not supported");
        const Fo = new P(k.value, D(u, k.multipliedByUnit, 1));
        l.set(S, Fo), b = !0;
      } else {
        try {
          const P = Ti(S, x, u, [], g);
          l.set(S, P.root);
        } catch {
          const P = xi(x, g);
          vl(l, c, S, P);
        }
        b = !0;
      }
    } catch {
    }
    if (b) continue;
    const z = xi(x, g);
    e.style.setProperty(S, z, I);
    for (const k of d) h.add(k.marker);
  }
  for (const y of n) {
    const S = f.get(y.marker) ?? [], x = h.has(y.marker);
    if (S.length === 0 && !x) continue;
    const I = xn(e, y.marker, y.value, function(...g) {
      if (S.length > 0) try {
        const d = kt(y), E = /* @__PURE__ */ new Map();
        for (const b of S)
          b.value.value = d, E.set(b.property, b.root);
        if (l?.set) for (const [b, z] of E) l.set(b, z);
      } catch {
      }
      x && wi.apply(this, g);
    });
    m.push(I);
  }
  for (const y of h) {
    if (n.some((x) => x.marker === y)) continue;
    const S = i.get(y);
    S != null && m.push(xn(e, y, S, wi));
  }
  return Aa(e), () => {
    for (const y of m) y?.();
  };
}, dt = (e) => {
  const [t, r, n] = e, i = document.createElement("div");
  return t(i), i.style.cssText;
}, En = (e, ...t) => {
  const r = wl++, n = [], i = /* @__PURE__ */ new Map(), o = [], s = [], a = [], l = [], u = new Array(e.length).fill(0);
  for (let f = 0; f < e.length; f++) {
    if (a.push(e[f].slice(u[f])), f >= t.length) continue;
    const h = t[f], m = e[f + 1] ?? "", w = $a(m);
    if (Ee(h)) {
      const y = `--fest-typed-${r}-${o.length}`;
      o.push({
        marker: y,
        value: h,
        multipliedByUnit: w?.normalized
      }), w ? (a.push(`calc(var(${y}) * 1${w.authored})`), u[f + 1] += w.length) : a.push(`var(${y})`);
      continue;
    }
    if (Sl(h)) {
      const y = `--fest-anim-${r}-${l.length}`;
      w ? (a.push(`calc(var(${y}) * 1${w.authored})`), u[f + 1] += w.length) : a.push(`var(${y})`), n.push(`@property ${y} { syntax: "<number>"; initial-value: ${Number(h.value) || 0}; inherits: false; };`), l.push({
        marker: y,
        value: h,
        multipliedByUnit: w?.normalized
      });
      continue;
    }
    if (Nt(h)) {
      const y = `--fest-ref-${r}-${s.length}`;
      s.push({
        marker: y,
        value: h,
        multipliedByUnit: w?.normalized
      }), w ? (a.push(`calc(var(${y}) * 1${w.authored})`), u[f + 1] += w.length) : a.push(`var(${y})`);
      const S = gl(h);
      n.push(`@property ${y} { syntax: "<number>"; initial-value: ${S}; inherits: true; };`), i.set(y, h);
      continue;
    }
    typeof h != "object" && typeof h != "function" && h != null && String(h).trim() !== "" && a.push(String(h));
  }
  const c = [
    (f) => El(f, a.join(""), o, s, i, l),
    n,
    i
  ];
  return c[Symbol.toStringTag] = () => dt(c), c[Symbol.toPrimitive] = (f) => f === "string" ? dt(c) : c[0], c.toString = () => dt(c), c.valueOf = () => dt(c), Object.defineProperty(c, "cssText", {
    get: () => dt(c),
    set: (f) => {
      console.log("set cssText", f);
      const [h, m, w] = c, y = document.createElement("div");
      h(y), y.style.cssText = f;
    },
    configurable: !0,
    enumerable: !0
  }), c;
}, Uu = (e, ...t) => En(e, ...t), Tl = (e, t) => {
  const r = [], n = [], i = /#\{(\d+)\}/g;
  let o = 0, s;
  for (; (s = i.exec(e)) != null; ) {
    const a = Number.parseInt(s[1], 10);
    !Number.isSafeInteger(a) || a < 0 || (r.push(e.slice(o, s.index)), n.push(t[a]), o = s.index + s[0].length);
  }
  return n.length === 0 ? null : (r.push(e.slice(o)), {
    strings: r,
    values: n
  });
}, kl = (e, t) => {
  let r = e[0] ?? "";
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    i != null && (r += String(i)), r += e[n + 1] ?? "";
  }
  return r;
}, Nu = (e, t) => {
  const r = Tl(e, t);
  if (!r) return null;
  const { strings: n, values: i } = r;
  return i.length === 1 && (n[0] ?? "").trim() === "" && (n[1] ?? "").trim() === "" && !mi(i[0]) && !Ee(i[0]) ? Pa(i[0]) ? {
    kind: "template",
    binding: i[0]
  } : {
    kind: "direct",
    value: i[0]
  } : i.some((o) => Nt(o) || Ee(o)) ? {
    kind: "template",
    binding: En(n, ...i)
  } : i.every(mi) ? {
    kind: "static",
    cssText: kl(n, i)
  } : {
    kind: "template",
    binding: En(n, ...i)
  };
}, zu = (e, t) => {
  const r = Array.isArray(t) ? t[0] : t;
  if (typeof r != "function") return () => {
  };
  const n = r(e);
  return () => {
    if (typeof n == "function") {
      n();
      return;
    }
    n?.unbind?.();
  };
}, Ml = (e, t, r) => {
  if (!ci.has(t)) {
    ci.add(t);
    try {
      (e?.CSS ?? CSS)?.registerProperty?.({
        name: t,
        syntax: "<number>",
        initialValue: String(r),
        inherits: !1
      });
    } catch {
    }
  }
}, Wn = (e, t) => {
  if (t instanceof Map && t.size > 0) return Array.from(t.values());
  const r = e.keyframes?.properties;
  if (r instanceof Map && r.size > 0) return Array.from(r.values());
  const n = [];
  if (typeof e.properties == "string") {
    const i = e.properties?.trim?.()?.split?.(";");
    return n.push(...Array.from(i || [])?.map?.((o) => {
      if (o?.includes?.(":")) {
        const s = (o?.split?.(":") ?? [])?.slice?.(1, -1)?.join?.(":");
        return {
          property: o?.[0]?.trim?.(),
          values: [s?.trim?.()]
        };
      }
      return null;
    })?.filter?.((o) => o != null) || []), n;
  }
  return Array.isArray(e.properties) ? e.properties.map((i, o) => {
    if (i && Array.isArray(i.values) && i.property) return i;
    const s = Object.entries(i || {}).filter(([l]) => l !== "offset" && l !== "easing"), a = s[0]?.[1];
    return {
      property: s[0]?.[0] ?? `p${o}`,
      values: a == null ? [] : Array.isArray(a) ? a : [a]
    };
  }) : e.properties && typeof e.properties == "object" ? Object.entries(e.properties).map(([i, o]) => ({
    property: i,
    values: Array.isArray(o) ? o : [o]
  })) : n;
}, Vl = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  let n = "";
  for (let o = 0; o < e.length; o++)
    n += e[o], o < t.length && (n += `__SLOT_${o}__`);
  const i = n.split(";").map((o) => o.trim()).filter(Boolean);
  for (const o of i) {
    const s = o.indexOf(":");
    if (s === -1) continue;
    const a = o.slice(0, s).trim(), l = o.slice(s + 1).trim(), u = /__SLOT_(\d+)__/.exec(l);
    if (!u) continue;
    const c = t[parseInt(u[1], 10)];
    if (!Array.isArray(c)) throw new TypeError(`A\`${a}\` expects an array of values, got ${typeof c}`);
    r.set(a, {
      property: a,
      values: c
    });
  }
  return { properties: r };
}, Kn = (e) => {
  const t = [], r = [];
  let n = !1;
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    Nt(o) ? (n = !0, r.push(i), t.push(o.value)) : (Ee(o), t.push(o));
  }
  return {
    resolved: t,
    hasReactive: n,
    reactiveIndices: r
  };
}, Sr = (e, t) => {
  const r = e?.offsets, n = Wn(e, t);
  if (n.length === 0) throw new Error("No animatable properties found in A template");
  const i = Math.max(...n.map((a) => a.values.length)), o = (r?.length > 1 ? r : null) || Array.from({ length: i }, (a, l) => l / (i - 1)), s = [];
  for (let a = 0; a < i; a++) {
    const l = { offset: o[a] ?? a / (i - 1) };
    for (const u of n) {
      const { resolved: c } = Kn(u.values), f = It(u.property);
      let h = c[Math.min(a, c.length - 1)];
      Ee(h) && (h = String(h)), l[f] = h;
    }
    s.push(l);
  }
  return s;
}, Gn = (e) => {
  const t = ze(e.duration ?? 300), r = ze(e.delay ?? 0), n = wo(e.iterationCount);
  return {
    duration: t,
    delay: r,
    composite: e.composite || "replace",
    iterations: n === "Infinity" ? 1 / 0 : n,
    fill: e.fillMode ?? "none",
    direction: e.direction ?? "normal",
    easing: typeof e.easing == "string" ? e.easing : "linear",
    timeline: e.timeline
  };
}, Ll = (e, t) => {
  const r = Wn(t), n = [], i = Sr(t), o = Gn(t), s = e.animate(i, o);
  for (const l of r) {
    const { hasReactive: u, reactiveIndices: c } = Kn(l.values);
    if (u)
      for (const f of c) {
        const h = l.values[f], m = xn(e, `--anim-${l.property}-${f}`, h, () => {
          const w = Sr(t), y = s.currentTime;
          s.effect = new KeyframeEffect(e, w, o), y !== null && (s.currentTime = y);
        });
        n.push(m);
      }
  }
  return {
    animation: s,
    cleanup: () => {
      s.cancel(), n.forEach((l) => l());
    }
  };
}, Bu = (e, ...t) => Vl(e, t), Be = (e, t, r) => {
  const n = e != null && typeof e.animate == "function";
  if (!(typeof Element < "u" && e instanceof Element) && !n) throw new TypeError("doAnimation requires an Element");
  if (Wn(t, r).some((l) => {
    const { hasReactive: u } = Kn(l.values);
    return u;
  })) return Ll(e, t);
  const i = Sr(t, r), o = Gn(t), s = e.animate(i, o);
  return {
    animation: s,
    cleanup: () => {
      s.cancel();
    }
  };
}, Rl = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = t.properties;
  if (n == null || typeof n == "string" || Array.isArray(n)) return Be(e, t);
  for (const [i, o] of Object.entries(n)) {
    if (!Array.isArray(o)) throw new TypeError(`animate() expects arrays of values, got ${typeof o} for ${i}`);
    r.set(i, {
      property: i,
      values: o
    });
  }
  return Be(e, { ...t }, r);
}, ju = (e) => (t) => Be(t, e), qu = async (e, t) => {
  for (const r of t) {
    const { animation: n } = Be(e, r);
    await n.finished;
  }
}, Fu = (e, t) => {
  const r = t.map((i) => Be(e, i)), n = () => {
    r.forEach((i) => i.cleanup());
  };
  return {
    animations: r.map((i) => i.animation),
    cleanup: n
  };
}, Wu = (e, t, r = 100) => e.map((n, i) => {
  const o = ze(t?.delay ?? 0) + i * r;
  return Be(n, {
    ...t,
    delay: o
  });
}), Pl = (e) => e != null && typeof e == "object" && !xt(e) && !Rt(e) && "value" in e, Al = (e) => {
  const t = e.keyframes?.properties;
  if (t instanceof Map) return Array.from(t.values());
  const r = e.properties;
  if (typeof r == "string") throw new TypeError("string properties are not used on the CSS compile path");
  if (Array.isArray(r)) return r.map((n, i) => {
    if (n && Array.isArray(n.values) && n.property) return n;
    const o = Object.entries(n || {}).filter(([s]) => s !== "offset" && s !== "easing");
    return {
      property: o[0]?.[0] ?? `p${i}`,
      values: o[0] ? [o[0][1]] : []
    };
  });
  if (r && typeof r == "object") return Object.entries(r).map(([n, i]) => ({
    property: n,
    values: Array.isArray(i) ? i : [i]
  }));
  throw new TypeError("No animatable properties");
}, Ol = (e) => {
  if (e == null) return "";
  const t = typeof Element < "u" && e instanceof Element;
  return typeof e == "object" && "value" in e && !t ? String(e.value ?? "") : String(e);
}, No = (e) => {
  const t = Al(e), r = Math.max(2, ...t.map((l) => l.values.length)), n = e.offsets ?? Array.from({ length: r }, (l, u) => u / (r - 1)), i = [];
  for (let l = 0; l < r; l++) {
    const u = [];
    for (const f of t) {
      const h = f.values[Math.min(l, f.values.length - 1)];
      u.push(`${It(f.property)}: ${Ol(h)}`);
    }
    const c = Math.round((n[l] ?? l / (r - 1)) * 100);
    i.push(`${c}% { ${u.join("; ")}; }`);
  }
  const o = i.join("|");
  let s = 0;
  for (let l = 0; l < o.length; l++) s = s * 31 + o.charCodeAt(l) | 0;
  const a = `fest-anim-${(s >>> 0).toString(36)}`;
  return {
    name: a,
    cssText: `@keyframes ${a} {
${i.join(`
`)}
}`,
    fingerprint: o
  };
}, $l = (e, t) => {
  const r = t.trigger ?? "mount";
  if (Pl(r)) throw new TypeError("reactive { value } trigger is not valid on the CSS path");
  const n = No(t), i = `${ze(t.duration, 300)}ms`, o = `${ze(t.delay, 0)}ms`, s = wo(t.iterationCount), a = {
    "animation-name": n.name,
    "animation-duration": i,
    "animation-delay": o,
    "animation-iteration-count": s === "Infinity" || s === 1 / 0 ? "infinite" : String(s),
    "animation-direction": t.direction ?? "normal",
    "animation-fill-mode": t.fillMode ?? "none",
    "animation-timing-function": typeof t.easing == "string" ? t.easing : "linear"
  };
  if (r === "hover")
    return t.reverseOnExit && (a["animation-trigger"] = `${qe} play-backwards`), {
      selector: `${e}:hover`,
      properties: a
    };
  if (r === "focus") return {
    selector: `${e}:focus`,
    properties: a
  };
  if (r === "show") return {
    selector: `${e}:not([data-hidden])`,
    properties: a
  };
  if (r === "hide") return {
    selector: `${e}[data-hidden]`,
    properties: a
  };
  if (r === "remove") return {
    selector: `${e}[data-removing]`,
    properties: a
  };
  if (r === "manual")
    return a["animation-play-state"] = "paused", {
      selector: e,
      properties: a
    };
  if (r === "click")
    return a["event-trigger"] = `${qe} click`, a["animation-trigger"] = `${qe} play`, {
      selector: e,
      properties: a
    };
  if (r === "visible")
    return a["timeline-trigger"] = `${qe} view contain`, a["animation-trigger"] = `${qe} play`, {
      selector: e,
      properties: a
    };
  if (xt(r) || Rt(r)) {
    const l = Rt(r) ? "view" : "scroll";
    return a["timeline-trigger"] = `${qe} ${l}`, r.rangeStart && (a["animation-range-start"] = r.rangeStart), r.rangeEnd && (a["animation-range-end"] = r.rangeEnd), {
      selector: e,
      properties: a
    };
  }
  return {
    selector: e,
    properties: a
  };
}, zo = (e, t) => {
  if (typeof Element < "u" && e instanceof Element) throw new TypeError("bindCssAnimation does not accept Element");
  if (typeof CSSStyleDeclaration < "u" && e instanceof CSSStyleDeclaration) {
    const r = e.parentRule;
    if (!r) throw new TypeError("CSSStyleDeclaration has no parentRule");
    return zo(r, t);
  }
  if (typeof CSSStyleRule < "u" && e instanceof CSSStyleRule) {
    const r = e.parentStyleSheet;
    if (!r) throw new TypeError("CSSStyleRule has no parentStyleSheet");
    return {
      sheet: r,
      rule: e,
      selector: e.selectorText
    };
  }
  if (typeof CSSStyleSheet < "u" && e instanceof CSSStyleSheet) {
    const r = t.selector;
    if (!r) throw new TypeError("CSSStyleSheet bind requires options.selector");
    return {
      sheet: e,
      rule: null,
      selector: r
    };
  }
  throw new TypeError("bindCssAnimation target must be a CSSStyleRule, CSSStyleSheet, or CSSStyleDeclaration");
}, _l = (e) => Object.entries(e).map(([t, r]) => `${t}: ${r};`).join(" "), Ku = (e, t) => {
  const r = No(t);
  let n, i;
  if (e && typeof e.insertRule == "function" && e.cssRules && t.selector)
    n = e, i = t.selector;
  else {
    const w = zo(e, t);
    n = w.sheet, i = w.selector;
  }
  const o = $l(i, t), s = Er(n, "ux-anim") ?? n, a = s.insertRule ? s : n;
  let l = Hr.get(r.fingerprint);
  if (l)
    l.hosts.has(a) || (a.insertRule(r.cssText, a.cssRules?.length ?? 0), l.keyframesRule || (l.keyframesRule = a.cssRules?.[a.cssRules.length - 1]));
  else {
    a.insertRule(r.cssText, a.cssRules?.length ?? 0);
    const w = a.cssRules?.[a.cssRules.length - 1];
    l = {
      name: r.name,
      count: 0,
      keyframesRule: w,
      hosts: /* @__PURE__ */ new Set(),
      hostCounts: /* @__PURE__ */ new Map()
    }, Hr.set(r.fingerprint, l);
  }
  l.hostCounts ??= /* @__PURE__ */ new Map(), l.count += 1, l.hosts.add(a), l.hostCounts.set(a, (l.hostCounts.get(a) ?? 0) + 1);
  const u = `${o.selector} { ${_l(o.properties)} }`, c = a.insertRule(u, a.cssRules?.length ?? 0), f = a.cssRules?.[c], h = (w) => {
    try {
      const y = Array.from(w.cssRules || []);
      let S = y.indexOf(l.keyframesRule);
      S < 0 && (S = y.findIndex((x) => String(x?.cssText || "").includes(`@keyframes ${l.name}`))), S >= 0 && w.deleteRule(S);
    } catch {
    }
  };
  let m = !1;
  return () => {
    if (m) return;
    m = !0;
    try {
      const y = Array.from(a.cssRules || []).indexOf(f);
      y >= 0 && a.deleteRule(y);
    } catch {
    }
    l.count -= 1;
    const w = (l.hostCounts?.get(a) ?? 1) - 1;
    if (w <= 0 ? (l.hostCounts?.delete(a), l.hosts.delete(a), h(a)) : l.hostCounts?.set(a, w), l.count <= 0) {
      for (const y of l.hosts) h(y);
      Hr.delete(r.fingerprint);
    }
  };
};
if (typeof globalThis.CustomEvent != "function") {
  class e {
    type;
    detail;
    bubbles;
    cancelable;
    defaultPrevented = !1;
    constructor(r, n) {
      this.type = r, this.detail = n?.detail, this.bubbles = !!n?.bubbles, this.cancelable = !!n?.cancelable;
    }
    preventDefault() {
      this.cancelable && (this.defaultPrevented = !0);
    }
  }
  globalThis.CustomEvent = e;
}
var Il = (e) => !!e && (e.properties != null || e.keyframes != null), Bo = (e) => e?.hasAttribute?.("data-instant") || typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, ki = (e, t) => e?.dispatchEvent?.(new CustomEvent(t, {
  detail: {},
  bubbles: !0,
  cancelable: !0
})) !== !1, Dl = async (e) => {
  if (Bo(e)) return;
  await new Promise((r) => {
    (globalThis.requestAnimationFrame ?? ((n) => setTimeout(() => n(0), 0)))(() => r());
  });
  const t = typeof e?.getAnimations == "function" ? e.getAnimations() : [];
  await Promise.all(t.filter((r) => r.playState === "running" || r.playState === "pending").map((r) => r.finished?.catch?.(() => {
  }) ?? Promise.resolve()));
}, Hl = (e) => !!e && typeof e == "object" && !Array.isArray(e), Gt = /* @__PURE__ */ new WeakMap(), Ul = (e, t) => {
  try {
    return (Hl(t.properties) ? Rl(e, t) : Be(e, t))?.animation ?? null;
  } catch (r) {
    const n = r instanceof Error ? r.message : String(r);
    if (!(r instanceof TypeError && /Element/i.test(n)) || typeof e.animate != "function") throw r;
    return e.animate(Sr(t), Gn(t));
  }
}, jo = async (e, t, r, n, i) => {
  if (typeof Element < "u" && !(e instanceof Element) && typeof e?.animate != "function") throw new TypeError("appear/disappear require an Element");
  if (!ki(e, n)) return !1;
  const o = Gt.get(e);
  o && o.kind !== r && o.cancel();
  let s = !1, a;
  const l = new Promise((f) => {
    a = f;
  });
  let u = null;
  const c = {
    kind: r,
    cancel() {
      if (!s) {
        s = !0;
        try {
          u?.cancel?.();
        } catch {
        }
        a();
      }
    }
  };
  Gt.set(e, c);
  try {
    return Il(t) && !Bo(e) && typeof e.animate == "function" && (u = Ul(e, t), u?.finished && await Promise.race([Promise.resolve(u.finished).catch(() => {
    }), l])), s || (await Promise.race([Dl(e), l]), s) ? !1 : (ki(e, i), !0);
  } finally {
    Gt.get(e) === c && Gt.delete(e);
  }
}, qo = /* @__PURE__ */ new WeakMap(), Nl = (e) => {
  qo.set(e, {
    inert: e.inert,
    ariaHidden: e.getAttribute("aria-hidden") || e.ariaHidden
  });
}, zl = (e) => {
  const t = qo.get(e);
  t && (e.inert = t.inert, e.setAttribute("aria-hidden", e.ariaHidden = t.ariaHidden));
}, Bl = (e, t) => jo(e, t, "show", "u2-before-show", "u2-appear")?.finally?.(() => zl(e)), jl = (e, t) => (Nl(e), e.inert = !0, e.setAttribute("aria-hidden", "true"), jo(e, t, "hide", "u2-before-hide", "u2-hidden")), Gu = {
  properties: {
    "--opacity": [
      0,
      0,
      1
    ],
    "--scale": [
      0.8,
      0.8,
      1
    ],
    display: [
      "none",
      "none",
      "revert-layer"
    ],
    pointerEvents: [
      "none",
      "none",
      "revert-layer"
    ]
  },
  duration: 80,
  easing: "linear"
}, Yu = {
  properties: {
    "--opacity": [
      1,
      0,
      0
    ],
    "--scale": [
      1,
      0.8,
      0.8
    ],
    display: [
      "revert-layer",
      "revert-layer",
      "none"
    ],
    pointerEvents: [
      "none",
      "none",
      "none"
    ]
  },
  duration: 120,
  easing: "linear"
}, Zu = async (e = typeof document < "u" ? document.body : null, t) => {
  e && Qo(e, "*", "data-hidden", (r) => {
    if (r.attributeName !== "data-hidden") return;
    const n = r.target;
    if (n.getAttribute("data-hidden") === r.oldValue) return;
    const i = n.getAttribute("data-hidden") != null, o = i ? t?.disappear : t?.appear;
    Promise.resolve(i ? jl(n, o) : Bl(n, o)).catch(console.warn);
  });
};
export {
  Bu as A,
  yo as ANIMATABLE_BRAND,
  Xl as ANIM_LAYER,
  qe as ANIM_TRIGGER_NAME,
  ml as AnimatableValue,
  Gl as BAKE_CATEGORIES,
  fo as BAKE_LAYER,
  Sa as BAKE_SCREEN_ALSO,
  ho as BAKE_SCREEN_ALSO_EXPLORER,
  po as BAKE_SCREEN_ALSO_SETTINGS,
  ma as BAKE_SCREEN_CHROME,
  Ut as BAKE_SCREEN_MEDIA,
  uo as CSS_COLOR_PROPERTIES,
  oa as CSS_DIMENSION_UNITS,
  ia as CSS_DIMENSION_UNITS_LIST,
  la as CSS_MOTION_PROPERTIES,
  aa as CSS_TYPOGRAPHY_PROPERTIES,
  sa as CSS_UNIT_FACTORY_ALIASES,
  lo as CSS_UNIT_TOKEN_RE,
  In as DEFAULT_CACHE_MS,
  ya as DEFAULT_CATEGORIES,
  fi as HOST_CSS_FALLBACK,
  pa as LAYER_NAME,
  da as LAYER_OPEN,
  Zl as OWNER,
  En as S,
  co as STYLE_THEME_ATTRS,
  ua as STYLE_THEME_OBSERVE_ATTRS,
  fa as UX_HOST_LAYERS,
  su as UX_PRELOAD_HOST_CSS,
  ca as VEELA_CASCADE_LAYERS,
  Yl as VIEWER_CSS_LAYER_ORDER,
  ha as VIEWER_RUNTIME_LAYERS,
  Br as addAdoptedSheetToElement,
  Lu as addStyleImport,
  ot as adoptedAppliedText,
  Je as adoptedBlobMap,
  so as adoptedFilled,
  ui as adoptedLayerMap,
  Q as adoptedMap,
  ai as adoptedSelectorMap,
  Ft as adoptedShadowLayerMap,
  li as adoptedShadowSelectorMap,
  mn as adoptedStyleSheetsCache,
  Hr as animKeyframeRefs,
  Hu as animatable,
  Rl as animate,
  Bl as appear,
  Oa as applyNormalizedInlineStyle,
  du as awaitImportRuleStyleSheet,
  Lo as bakeAlsoQueriesFor,
  _t as bakeComputedStyle,
  fl as bakeScreenColors,
  $t as bakeThemeFingerprint,
  le as bakedCache,
  bt as bakedFollowers,
  Ae as bakedLive,
  q as bakedStyles,
  Ku as bindCssAnimation,
  zu as bindStyle,
  ht as blobURLMap,
  Gn as buildAnimationTiming,
  rl as buildBakedCssText,
  Sr as buildWebAnimationKeyframes,
  qt as cacheBlobContentMap,
  pt as cacheContentMap,
  _e as cacheMap,
  nl as collectBakeAlsoHosts,
  Vo as collectBakeScreenHosts,
  tl as collectBakedDeclarations,
  Nu as compileInlineStyleAttribute,
  No as compileKeyframesCss,
  $l as compileTriggerCss,
  Si as containsMarker,
  Ta as createStyleId,
  D as createTypedUnitValue,
  Uu as css,
  va as cssEmptyLayerRule,
  Nn as cssImportWithLayer,
  Un as cssLayerBlock,
  Hn as cssLayerOrder,
  rt as cssTextForAdoptedSheet,
  hi as cssTextRequiresInlineStyleElement,
  ga as cssUnitConstructorName,
  wa as cssUnitFactoryName,
  Yu as decorHide,
  Gu as decorShow,
  ju as defineAnimation,
  pu as deleteImportRule,
  cu as deleteRuleFromLayer,
  jl as disappear,
  ki as dispatchLifecycleEvent,
  Be as doAnimation,
  Ot as ensureAdoptedSheetContent,
  hl as ensureHostStyles,
  zn as ensureLayerRule,
  Bn as ensureStyleScopeSelector,
  di as escapeCSSIdentifier,
  At as escapeRegExp,
  Xa as fetchAndCache,
  Qa as fetchAsInline,
  Co as findImportRule,
  fu as findStyleRuleInLayer,
  Ru as getAdoptedStyleRule,
  Au as getBakedStyle,
  Cu as getElementZoom,
  Ia as getImportRuleLayerName,
  wn as getImportRuleStyleSheet,
  Mu as getImportedLayerName,
  ku as getImportedStyleSheet,
  Er as getOrCreateLayerRule,
  Eu as getPadding,
  wt as getPropertyValue,
  xu as getPxValue,
  Vu as getStyleImports,
  Ka as getStyleLayer,
  jn as getStyleRule,
  vu as getTransform,
  bu as getTransformOrigin,
  st as getWindowConstructor,
  xr as hasTypedOM,
  Jl as hash,
  Zu as initVisibility,
  hu as insertImportRule,
  Da as insertImportRuleAfterPrologue,
  uu as insertRuleIntoLayer,
  zr as invalidateBakedStyles,
  eu as isAdoptedSheetEmpty,
  Sl as isAnimatableValue,
  La as isColorToken,
  xa as isCssElement,
  Ql as isCssLayerName,
  pi as isDocument,
  vo as isEffectivelyEmptyStyleText,
  Ra as isElementVisible,
  Ca as isGroupingRule,
  Dn as isImportRule,
  Sn as isLayerBlockRule,
  mo as isLayerStatementRule,
  Ee as isNativeCSSStyleValue,
  Nt as isReactiveStyleValue,
  Pl as isReactiveTrigger,
  xt as isScrollDriven,
  Ct as isShadowRoot,
  mi as isStaticStyleInterpolation,
  Pa as isStyleBinding,
  Pt as isStyleHost,
  tu as isStyleValue,
  Wt as isUnitValue,
  Rt as isViewDriven,
  Kl as layerCounter,
  bo as listImportRules,
  au as listLayerRules,
  lu as listLayerStatementNames,
  To as loadAsAdopted,
  ja as loadBlobStyle,
  Do as loadCachedStyles,
  Le as loadInlineStyle,
  Eo as loadStyleSheet,
  nu as makeHostLayerOrder,
  iu as normalizeCssForLayer,
  wo as normalizeIterationCount,
  Va as normalizeIterations,
  Wa as notifyStyleTreeHosts,
  wu as observeStyleTree,
  Iu as onScroll,
  Du as onView,
  Fu as parallelAnimations,
  yi as parseLength,
  Ma as parseOrigin,
  ze as parseTime,
  Su as preloadStyle,
  So as promiseOrDirect,
  Aa as pruneEmptyStyleAttribute,
  mr as queryFirstDeep,
  $a as readAttachedCSSUnit,
  go as readSheetRuleCount,
  yn as rebakeBatch,
  Pu as rebakeComputedStyle,
  Mo as registerStyleTreeHook,
  ci as registeredProperties,
  _u as rehydrateAdoptedStyleSheets,
  gu as rehydrateConstructableSheets,
  Nr as removeAdopted,
  zo as resolveCssAnimationTarget,
  $u as scheduleBakeScreenColors,
  pl as scheduleEnsureHostStyles,
  qu as sequenceAnimations,
  mu as setProperty,
  yu as setStyleInRule,
  Tr as setStyleProperty,
  xo as setStylePropertyFallback,
  za as setStylePropertyTyped,
  Ba as setStyleRule,
  Tu as setStyleRules,
  gi as setStyleURL,
  Wu as staggerAnimation,
  ba as stripCssPreamble,
  ra as styleCache,
  na as styleElementCache,
  Dr as styleFlushPending,
  ao as styleTreeHooks,
  Ir as styleTreeObserved,
  ta as styleTreeRoots,
  ct as supportsConstructableStylesheet,
  Cn as unbakeComputedStyle,
  Ou as unbakeScreenColors,
  ou as unwrapCssLayer,
  ka as urlCanParse,
  ru as veelaCascadeOrder,
  Dl as waitElementAnimations,
  Ur as wrapCssLayer
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3R5bGUtbGliLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyAkYXZvaWRUcmlnZ2VyLCAkZ2V0VmFsdWUsIGNhbWVsVG9LZWJhYiwgZGVyZWYsIGdldE9ySW5zZXJ0Q29tcHV0ZWQsIGhhc1ZhbHVlLCBpc1ZhbCwgaXNWYWx1ZVVuaXQsIHRvUmVmLCB0cnlTdHJpbmdBc051bWJlciB9IGZyb20gXCJAZmVzdC1saWIvY29yZVwiO1xuaW1wb3J0IHsgYWRkVG9DYWxsQ2hhaW4sIGFmZmVjdGVkIH0gZnJvbSBcIkBmZXN0LWxpYi9vYmplY3RcIjtcbmltcG9ydCB7IG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yIH0gZnJvbSBcIkBmZXN0LWxpYi9kb21cIjtcblxuLy8gLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy10eXBlZC1vbS9idWlsZC9pbmRleC5qc1xudmFyIHBhcnNlciA9IG51bGw7XG52YXIgYWxsUGFyc2VyID0gbnVsbDtcbmZ1bmN0aW9uIHJlZ2lzdGVyUGFyc2VycyhwLCBhcCkge1xuXHRwYXJzZXIgPSBwO1xuXHRhbGxQYXJzZXIgPSBhcDtcbn1cbnZhciBDU1NTdHlsZVZhbHVlJDEgPSBjbGFzcyBfQ1NTU3R5bGVWYWx1ZSB7XG5cdGNvbnN0cnVjdG9yKGNzc1RleHQsIHRva2VuKSB7XG5cdFx0dGhpcy5jc3NUZXh0ID0gY3NzVGV4dDtcblx0XHRpZiAodG9rZW4gIT09IC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikgJiYgdGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU1N0eWxlVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbGxlZ2FsIGNvbnN0cnVjdG9yXCIpO1xuXHR9XG5cdGNzc1RleHQ7XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gdGhpcy5jb25zdHJ1Y3Rvci5uYW1lO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU3R5bGVWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU3R5bGVWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5jc3NUZXh0IHx8IFwiXCI7XG5cdH1cblx0c3RhdGljIHBhcnNlKHByb3BlcnR5LCBjc3NUZXh0KSB7XG5cdFx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPCAyKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBGYWlsZWQgdG8gZXhlY3V0ZSAncGFyc2UnIG9uICdDU1NTdHlsZVZhbHVlJzogMiBhcmd1bWVudHMgcmVxdWlyZWQsIGJ1dCBvbmx5ICR7YXJndW1lbnRzLmxlbmd0aH0gcHJlc2VudC5gKTtcblx0XHRpZiAoIXBhcnNlcikgdGhyb3cgbmV3IEVycm9yKFwiQ1NTIFR5cGVkIE9NIHBhcnNlcnMgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gcGFyc2VyKHByb3BlcnR5LCBjc3NUZXh0KTtcblx0fVxuXHRzdGF0aWMgcGFyc2VBbGwocHJvcGVydHksIGNzc1RleHQpIHtcblx0XHRpZiAoYXJndW1lbnRzLmxlbmd0aCA8IDIpIHRocm93IG5ldyBUeXBlRXJyb3IoYEZhaWxlZCB0byBleGVjdXRlICdwYXJzZUFsbCcgb24gJ0NTU1N0eWxlVmFsdWUnOiAyIGFyZ3VtZW50cyByZXF1aXJlZCwgYnV0IG9ubHkgJHthcmd1bWVudHMubGVuZ3RofSBwcmVzZW50LmApO1xuXHRcdGlmICghYWxsUGFyc2VyKSB0aHJvdyBuZXcgRXJyb3IoXCJDU1MgVHlwZWQgT00gcGFyc2VycyBub3QgcmVnaXN0ZXJlZC4gTWFrZSBzdXJlIHRvIGltcG9ydCB0aGUgaW5kZXggZW50cnkgcG9pbnQuXCIpO1xuXHRcdHJldHVybiBhbGxQYXJzZXIocHJvcGVydHksIGNzc1RleHQpO1xuXHR9XG59O1xudmFyIENTU0tleXdvcmRWYWx1ZSA9IGNsYXNzIF9DU1NLZXl3b3JkVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRfdmFsdWU7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0Z2V0IHZhbHVlKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTS2V5d29yZFZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NLZXl3b3JkVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhbHVlO1xuXHR9XG5cdHNldCB2YWx1ZSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0tleXdvcmRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTS2V5d29yZFZhbHVlXCIpO1xuXHRcdGlmICh0eXBlb2YgdmFsICE9PSBcInN0cmluZ1wiIHx8IHZhbCA9PT0gXCJcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0tleXdvcmRWYWx1ZSB2YWx1ZSBtdXN0IGJlIGEgbm9uLWVtcHR5IHN0cmluZ1wiKTtcblx0XHR0aGlzLl92YWx1ZSA9IHZhbDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAodHlwZW9mIENTUyAhPT0gXCJ1bmRlZmluZWRcIiAmJiBDU1MuZXNjYXBlKSByZXR1cm4gQ1NTLmVzY2FwZSh0aGlzLnZhbHVlKTtcblx0XHRyZXR1cm4gdGhpcy52YWx1ZTtcblx0fVxufTtcbnZhciBDU1NWYXJpYWJsZVJlZmVyZW5jZVZhbHVlID0gY2xhc3MgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUge1xuXHRfdmFyaWFibGU7XG5cdF9mYWxsYmFjaztcblx0Y29uc3RydWN0b3IodmFyaWFibGUsIGZhbGxiYWNrID0gbnVsbCkge1xuXHRcdHRoaXMudmFyaWFibGUgPSB2YXJpYWJsZTtcblx0XHR0aGlzLl9mYWxsYmFjayA9IGZhbGxiYWNrO1xuXHR9XG5cdGdldCB2YXJpYWJsZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhcmlhYmxlO1xuXHR9XG5cdHNldCB2YXJpYWJsZSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWVcIik7XG5cdFx0aWYgKHR5cGVvZiB2YWwgIT09IFwic3RyaW5nXCIgfHwgIXZhbC5zdGFydHNXaXRoKFwiLS1cIikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NWYXJpYWJsZVJlZmVyZW5jZVZhbHVlIHZhcmlhYmxlIG11c3QgYmUgYSBjdXN0b20gcHJvcGVydHkgbmFtZSBzdGFydGluZyB3aXRoIFxcXCItLVxcXCJcIik7XG5cdFx0dGhpcy5fdmFyaWFibGUgPSB2YWw7XG5cdH1cblx0Z2V0IGZhbGxiYWNrKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fZmFsbGJhY2s7XG5cdH1cbn07XG52YXIgQ1NTVW5wYXJzZWRWYWx1ZSA9IGNsYXNzIGV4dGVuZHMgQ1NTU3R5bGVWYWx1ZSQxIHtcblx0X3NlZ21lbnRzO1xuXHRjb25zdHJ1Y3RvcihtZW1iZXJzKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl9zZWdtZW50cyA9IFsuLi5tZW1iZXJzXTtcblx0XHRyZXR1cm4gbmV3IFByb3h5KHRoaXMsIHtcblx0XHRcdGdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG5cdFx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRcdGNvbnN0IGluZGV4ID0gTnVtYmVyKHByb3ApO1xuXHRcdFx0XHRcdGlmIChOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSAmJiBpbmRleCA+PSAwICYmIGluZGV4IDwgdGFyZ2V0Ll9zZWdtZW50cy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX3NlZ21lbnRzW2luZGV4XTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcik7XG5cdFx0XHR9LFxuXHRcdFx0c2V0KHRhcmdldCwgcHJvcCwgdmFsdWUsIHJlY2VpdmVyKSB7XG5cdFx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRcdGNvbnN0IGluZGV4ID0gTnVtYmVyKHByb3ApO1xuXHRcdFx0XHRcdGlmIChOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSAmJiBpbmRleCA+PSAwKSB7XG5cdFx0XHRcdFx0XHRpZiAoaW5kZXggPiB0YXJnZXQuX3NlZ21lbnRzLmxlbmd0aCkgdGhyb3cgbmV3IFJhbmdlRXJyb3IoXCJJbmRleCBvdXQgb2YgcmFuZ2VcIik7XG5cdFx0XHRcdFx0XHR0YXJnZXQuX3NlZ21lbnRzW2luZGV4XSA9IHZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LnNldCh0YXJnZXQsIHByb3AsIHZhbHVlLCByZWNlaXZlcik7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGxlbmd0aCgpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2VnbWVudHMubGVuZ3RoO1xuXHR9XG5cdCpbU3ltYm9sLml0ZXJhdG9yXSgpIHtcblx0XHRmb3IgKGNvbnN0IHNlZ21lbnQgb2YgdGhpcy5fc2VnbWVudHMpIHlpZWxkIHNlZ21lbnQ7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0Y29uc3Qgc2VyaWFsaXplZFNlZ21lbnRzID0gdGhpcy5fc2VnbWVudHMubWFwKChzZWdtZW50KSA9PiB7XG5cdFx0XHRpZiAodHlwZW9mIHNlZ21lbnQgPT09IFwic3RyaW5nXCIpIHJldHVybiBzZWdtZW50O1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGNvbnN0IGZhbGxiYWNrU3RyID0gc2VnbWVudC5mYWxsYmFjayA/IGAsJHtzZWdtZW50LmZhbGxiYWNrLnRvU3RyaW5nKCl9YCA6IFwiXCI7XG5cdFx0XHRcdHJldHVybiBgdmFyKCR7c2VnbWVudC52YXJpYWJsZX0ke2ZhbGxiYWNrU3RyfSlgO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHRcdGlmIChzZXJpYWxpemVkU2VnbWVudHMubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcIjtcblx0XHRsZXQgcmVzdWx0ID0gc2VyaWFsaXplZFNlZ21lbnRzWzBdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgc2VyaWFsaXplZFNlZ21lbnRzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0ID0gc2VyaWFsaXplZFNlZ21lbnRzW2ldO1xuXHRcdFx0aWYgKHJlc3VsdCA9PT0gXCJcIiB8fCBuZXh0ID09PSBcIlwiKSB7XG5cdFx0XHRcdHJlc3VsdCArPSBuZXh0O1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGxhc3RDaGFyID0gcmVzdWx0W3Jlc3VsdC5sZW5ndGggLSAxXTtcblx0XHRcdGNvbnN0IGZpcnN0Q2hhciA9IG5leHRbMF07XG5cdFx0XHRpZiAoL1tcXHctXS8udGVzdChsYXN0Q2hhcikgJiYgL1tcXHctXS8udGVzdChmaXJzdENoYXIpKSByZXN1bHQgKz0gXCIvKiovXCI7XG5cdFx0XHRyZXN1bHQgKz0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxufTtcbnZhciBDU1NJbWFnZVZhbHVlID0gY2xhc3MgX0NTU0ltYWdlVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRjb25zdHJ1Y3Rvcihjc3NUZXh0LCB0b2tlbikge1xuXHRcdHN1cGVyKGNzc1RleHQsIHRva2VuKTtcblx0XHRpZiAodG9rZW4gIT09IC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikgJiYgdGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU0ltYWdlVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbGxlZ2FsIGNvbnN0cnVjdG9yXCIpO1xuXHR9XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gXCJDU1NJbWFnZVZhbHVlXCI7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIHRoaXMuY3NzVGV4dCB8fCBcIltvYmplY3QgQ1NTSW1hZ2VWYWx1ZV1cIjtcblx0fVxufTtcbnZhciBDU1NVbml0VmFsdWVDbGFzcyA9IG51bGw7XG52YXIgQ1NTTWF0aFN1bUNsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoUHJvZHVjdENsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoTmVnYXRlQ2xhc3MgPSBudWxsO1xudmFyIENTU01hdGhJbnZlcnRDbGFzcyA9IG51bGw7XG52YXIgQ1NTTWF0aE1pbkNsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoTWF4Q2xhc3MgPSBudWxsO1xudmFyIENTU01hdGhDbGFtcENsYXNzID0gbnVsbDtcbnZhciBwYXJzZUZuID0gbnVsbDtcbnZhciB0b0ZuID0gbnVsbDtcbnZhciB0b1N1bUZuID0gbnVsbDtcbmZ1bmN0aW9uIHJlZ2lzdGVyUGFyc2VyczIoZm5zKSB7XG5cdHBhcnNlRm4gPSBmbnMucGFyc2U7XG5cdHRvRm4gPSBmbnMudG87XG5cdHRvU3VtRm4gPSBmbnMudG9TdW07XG59XG5mdW5jdGlvbiByZWdpc3Rlck51bWVyaWNDbGFzc2VzKGNsYXNzZXMpIHtcblx0Q1NTVW5pdFZhbHVlQ2xhc3MgPSBjbGFzc2VzLlVuaXRWYWx1ZTtcblx0Q1NTTWF0aFN1bUNsYXNzID0gY2xhc3Nlcy5NYXRoU3VtO1xuXHRDU1NNYXRoUHJvZHVjdENsYXNzID0gY2xhc3Nlcy5NYXRoUHJvZHVjdDtcblx0Q1NTTWF0aE5lZ2F0ZUNsYXNzID0gY2xhc3Nlcy5NYXRoTmVnYXRlO1xuXHRDU1NNYXRoSW52ZXJ0Q2xhc3MgPSBjbGFzc2VzLk1hdGhJbnZlcnQ7XG5cdENTU01hdGhNaW5DbGFzcyA9IGNsYXNzZXMuTWF0aE1pbjtcblx0Q1NTTWF0aE1heENsYXNzID0gY2xhc3Nlcy5NYXRoTWF4O1xuXHRDU1NNYXRoQ2xhbXBDbGFzcyA9IGNsYXNzZXMuTWF0aENsYW1wO1xufVxuZnVuY3Rpb24gdG9OdW1lcmljVmFsdWUodmFsKSB7XG5cdGlmICh0eXBlb2YgdmFsID09PSBcIm51bWJlclwiKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHZhbCwgXCJudW1iZXJcIik7XG5cdHJldHVybiB2YWw7XG59XG5mdW5jdGlvbiBlcXVhbE51bWVyaWNWYWx1ZSh2MSwgdjIpIHtcblx0aWYgKHYxLmNvbnN0cnVjdG9yICE9PSB2Mi5jb25zdHJ1Y3RvcikgcmV0dXJuIGZhbHNlO1xuXHRpZiAodjEgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcyAmJiB2MiBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZUNsYXNzKSB7XG5cdFx0Y29uc3QgdTEgPSB2MTtcblx0XHRjb25zdCB1MiA9IHYyO1xuXHRcdHJldHVybiB1MS52YWx1ZSA9PT0gdTIudmFsdWUgJiYgdTEudW5pdCA9PT0gdTIudW5pdDtcblx0fVxuXHRpZiAodjEgaW5zdGFuY2VvZiBDU1NNYXRoU3VtQ2xhc3MgfHwgdjEgaW5zdGFuY2VvZiBDU1NNYXRoUHJvZHVjdENsYXNzIHx8IHYxIGluc3RhbmNlb2YgQ1NTTWF0aE1pbkNsYXNzIHx8IHYxIGluc3RhbmNlb2YgQ1NTTWF0aE1heENsYXNzKSB7XG5cdFx0Y29uc3QgbTEgPSB2MTtcblx0XHRjb25zdCBtMiA9IHYyO1xuXHRcdGNvbnN0IHZhbHVlczEgPSBtMS52YWx1ZXM7XG5cdFx0Y29uc3QgdmFsdWVzMiA9IG0yLnZhbHVlcztcblx0XHRpZiAodmFsdWVzMS5sZW5ndGggIT09IHZhbHVlczIubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMxLmxlbmd0aDsgaSsrKSBpZiAoIWVxdWFsTnVtZXJpY1ZhbHVlKHZhbHVlczFbaV0sIHZhbHVlczJbaV0pKSByZXR1cm4gZmFsc2U7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZUNsYXNzICYmIHYyIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZUNsYXNzKSByZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUodjEudmFsdWUsIHYyLnZhbHVlKTtcblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzICYmIHYyIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzKSByZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUodjEudmFsdWUsIHYyLnZhbHVlKTtcblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aENsYW1wQ2xhc3MgJiYgdjIgaW5zdGFuY2VvZiBDU1NNYXRoQ2xhbXBDbGFzcykge1xuXHRcdGNvbnN0IGMxID0gdjE7XG5cdFx0Y29uc3QgYzIgPSB2Mjtcblx0XHRyZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUoYzEudmFsdWUsIGMyLnZhbHVlKSAmJiBlcXVhbE51bWVyaWNWYWx1ZShjMS5sb3dlciwgYzIubG93ZXIpICYmIGVxdWFsTnVtZXJpY1ZhbHVlKGMxLnVwcGVyLCBjMi51cHBlcik7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufVxudmFyIENTU051bWVyaWNWYWx1ZSA9IGNsYXNzIF9DU1NOdW1lcmljVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRjb25zdHJ1Y3RvcigpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTTnVtZXJpY1ZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2VyaWFsaXplKGZhbHNlLCBmYWxzZSk7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTnVtZXJpY1ZhbHVlXCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBtZXRob2RcIik7XG5cdH1cblx0c3RhdGljIHBhcnNlKGNzc1RleHQpIHtcblx0XHRpZiAodGhpcyBpbnN0YW5jZW9mIENTU1N0eWxlVmFsdWUkMSAmJiBhcmd1bWVudHMubGVuZ3RoIDwgMikgdGhyb3cgbmV3IFR5cGVFcnJvcihgRmFpbGVkIHRvIGV4ZWN1dGUgJ3BhcnNlJyBvbiAnQ1NTU3R5bGVWYWx1ZSc6IDIgYXJndW1lbnRzIHJlcXVpcmVkLCBidXQgb25seSAke2FyZ3VtZW50cy5sZW5ndGh9IHByZXNlbnQuYCk7XG5cdFx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPCAxKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBGYWlsZWQgdG8gZXhlY3V0ZSAncGFyc2UnIG9uICdDU1NOdW1lcmljVmFsdWUnOiAxIGFyZ3VtZW50IHJlcXVpcmVkLCBidXQgb25seSAke2FyZ3VtZW50cy5sZW5ndGh9IHByZXNlbnQuYCk7XG5cdFx0aWYgKCFwYXJzZUZuKSB0aHJvdyBuZXcgRXJyb3IoXCJQYXJzZXJzIG5vdCByZWdpc3RlcmVkLiBNYWtlIHN1cmUgdG8gaW1wb3J0IHRoZSBpbmRleCBlbnRyeSBwb2ludC5cIik7XG5cdFx0cmV0dXJuIHBhcnNlRm4oY3NzVGV4dCk7XG5cdH1cblx0YWRkKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoU3VtQ2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJzdW1cIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBzdW0gPSBhbGxWYWx1ZXMucmVkdWNlKChhY2MsIHYpID0+IGFjYyArIHYudmFsdWUsIDApO1xuXHRcdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHN1bSwgZmlyc3RVbml0KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0bGV0IGN1cnJlbnRUeXBlID0gYWxsVmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IGFsbFZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgbmV4dFR5cGUgPSBhbGxWYWx1ZXNbaV0udHlwZSgpO1xuXHRcdFx0Y29uc3QgYWRkZWRUeXBlID0gYWRkVHlwZXMoY3VycmVudFR5cGUsIG5leHRUeXBlKTtcblx0XHRcdGlmICghYWRkZWRUeXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlcyBhcmUgbm90IG9mIGNvbXBhdGlibGUgdHlwZXMgZm9yIGFkZGl0aW9uXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aFN1bUNsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0c3ViKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgbmVnYXRlZCA9IG1hcE5lZ2F0ZSh2YWx1ZXMubWFwKHRvTnVtZXJpY1ZhbHVlKSk7XG5cdFx0cmV0dXJuIHRoaXMuYWRkKC4uLm5lZ2F0ZWQpO1xuXHR9XG5cdG11bCguLi52YWx1ZXMpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTnVtZXJpY1ZhbHVlXCIpO1xuXHRcdGNvbnN0IHJlY3RpZmllZFZhbHVlcyA9IHZhbHVlcy5tYXAodG9OdW1lcmljVmFsdWUpO1xuXHRcdGNvbnN0IGFsbFZhbHVlcyA9IFtdO1xuXHRcdGlmICh0aGlzIGluc3RhbmNlb2YgQ1NTTWF0aFByb2R1Y3RDbGFzcyB8fCB0aGlzLm9wZXJhdG9yID09PSBcInByb2R1Y3RcIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MgJiYgdi51bml0ID09PSBcIm51bWJlclwiKSkge1xuXHRcdFx0Y29uc3QgcHJvZHVjdCA9IGFsbFZhbHVlcy5yZWR1Y2UoKGFjYywgdikgPT4gYWNjICogdi52YWx1ZSwgMSk7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHByb2R1Y3QsIFwibnVtYmVyXCIpO1xuXHRcdH1cblx0XHRjb25zdCBub25OdW1iZXJWYWx1ZXMgPSBhbGxWYWx1ZXMuZmlsdGVyKCh2KSA9PiAhKHYgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcyAmJiB2LnVuaXQgPT09IFwibnVtYmVyXCIpKTtcblx0XHRpZiAobm9uTnVtYmVyVmFsdWVzLmxlbmd0aCA9PT0gMSAmJiBhbGxWYWx1ZXMuZXZlcnkoKHYpID0+IHYgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcykpIHtcblx0XHRcdGNvbnN0IHVuaXQgPSBub25OdW1iZXJWYWx1ZXNbMF0udW5pdDtcblx0XHRcdGNvbnN0IHByb2R1Y3QgPSBhbGxWYWx1ZXMucmVkdWNlKChhY2MsIHYpID0+IGFjYyAqIHYudmFsdWUsIDEpO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcyhwcm9kdWN0LCB1bml0KTtcblx0XHR9XG5cdFx0bGV0IGN1cnJlbnRUeXBlID0gYWxsVmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IGFsbFZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgbmV4dFR5cGUgPSBhbGxWYWx1ZXNbaV0udHlwZSgpO1xuXHRcdFx0Y29uc3QgbXVsdGlwbGllZFR5cGUgPSBtdWx0aXBseVR5cGVzKGN1cnJlbnRUeXBlLCBuZXh0VHlwZSk7XG5cdFx0XHRpZiAoIW11bHRpcGxpZWRUeXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlcyBhcmUgbm90IG9mIGNvbXBhdGlibGUgdHlwZXMgZm9yIG11bHRpcGxpY2F0aW9uXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBtdWx0aXBsaWVkVHlwZTtcblx0XHR9XG5cdFx0cmV0dXJuIG5ldyBDU1NNYXRoUHJvZHVjdENsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0ZGl2KC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgaW52ZXJ0ZWQgPSBtYXBJbnZlcnQodmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSkpO1xuXHRcdHJldHVybiB0aGlzLm11bCguLi5pbnZlcnRlZCk7XG5cdH1cblx0bWluKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoTWluQ2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJtaW5cIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBtaW5WYWwgPSBNYXRoLm1pbiguLi5hbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnZhbHVlKSk7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlQ2xhc3MobWluVmFsLCBmaXJzdFVuaXQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRsZXQgY3VycmVudFR5cGUgPSBhbGxWYWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYWxsVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IGFsbFZhbHVlc1tpXS50eXBlKCk7XG5cdFx0XHRjb25zdCBhZGRlZFR5cGUgPSBhZGRUeXBlcyhjdXJyZW50VHlwZSwgbmV4dFR5cGUpO1xuXHRcdFx0aWYgKCFhZGRlZFR5cGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWluXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aE1pbkNsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0bWF4KC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoTWF4Q2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJtYXhcIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBtYXhWYWwgPSBNYXRoLm1heCguLi5hbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnZhbHVlKSk7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlQ2xhc3MobWF4VmFsLCBmaXJzdFVuaXQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRsZXQgY3VycmVudFR5cGUgPSBhbGxWYWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYWxsVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IGFsbFZhbHVlc1tpXS50eXBlKCk7XG5cdFx0XHRjb25zdCBhZGRlZFR5cGUgPSBhZGRUeXBlcyhjdXJyZW50VHlwZSwgbmV4dFR5cGUpO1xuXHRcdFx0aWYgKCFhZGRlZFR5cGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWF4XCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aE1heENsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0ZXF1YWxzKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgbnVtZXJpY3MgPSB2YWx1ZXMubWFwKHRvTnVtZXJpY1ZhbHVlKTtcblx0XHRmb3IgKGNvbnN0IHZhbCBvZiBudW1lcmljcykgaWYgKCFlcXVhbE51bWVyaWNWYWx1ZSh0aGlzLCB2YWwpKSByZXR1cm4gZmFsc2U7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0dG8odW5pdCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0aWYgKCF0b0ZuKSB0aHJvdyBuZXcgRXJyb3IoXCJQYXJzZXJzIG5vdCByZWdpc3RlcmVkLiBNYWtlIHN1cmUgdG8gaW1wb3J0IHRoZSBpbmRleCBlbnRyeSBwb2ludC5cIik7XG5cdFx0cmV0dXJuIHRvRm4odGhpcywgdW5pdCk7XG5cdH1cblx0dG9TdW0oLi4udW5pdHMyKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NOdW1lcmljVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU051bWVyaWNWYWx1ZVwiKTtcblx0XHRpZiAoIXRvU3VtRm4pIHRocm93IG5ldyBFcnJvcihcIlBhcnNlcnMgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gdG9TdW1Gbih0aGlzLCAuLi51bml0czIpO1xuXHR9XG59O1xuZnVuY3Rpb24gY3JlYXRlRW1wdHlUeXBlKCkge1xuXHRyZXR1cm4ge1xuXHRcdGxlbmd0aDogMCxcblx0XHRhbmdsZTogMCxcblx0XHR0aW1lOiAwLFxuXHRcdGZyZXF1ZW5jeTogMCxcblx0XHRyZXNvbHV0aW9uOiAwLFxuXHRcdGZsZXg6IDAsXG5cdFx0cGVyY2VudDogMFxuXHR9O1xufVxuZnVuY3Rpb24gY2xlYW5UeXBlKHR5cGUpIHtcblx0Y29uc3QgcmVzdWx0ID0ge307XG5cdGZvciAoY29uc3QgayBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIixcblx0XHRcInBlcmNlbnRcIlxuXHRdKSBpZiAodHlwZVtrXSAhPT0gMCAmJiB0eXBlW2tdICE9PSB2b2lkIDApIHJlc3VsdFtrXSA9IHR5cGVba107XG5cdGlmICh0eXBlLnBlcmNlbnRIaW50ICE9PSB2b2lkIDApIHJlc3VsdC5wZXJjZW50SGludCA9IHR5cGUucGVyY2VudEhpbnQ7XG5cdHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiB0eXBlc0VxdWFsKHQxLCB0Mikge1xuXHRmb3IgKGNvbnN0IGsgb2YgW1xuXHRcdFwibGVuZ3RoXCIsXG5cdFx0XCJhbmdsZVwiLFxuXHRcdFwidGltZVwiLFxuXHRcdFwiZnJlcXVlbmN5XCIsXG5cdFx0XCJyZXNvbHV0aW9uXCIsXG5cdFx0XCJmbGV4XCIsXG5cdFx0XCJwZXJjZW50XCJcblx0XSkgaWYgKCh0MVtrXSB8fCAwKSAhPT0gKHQyW2tdIHx8IDApKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiB0MS5wZXJjZW50SGludCA9PT0gdDIucGVyY2VudEhpbnQ7XG59XG5mdW5jdGlvbiBhcHBseVBlcmNlbnRIaW50KHR5cGUsIGhpbnQpIHtcblx0Y29uc3QgcmVzdWx0ID0ge1xuXHRcdC4uLnR5cGUsXG5cdFx0cGVyY2VudEhpbnQ6IGhpbnRcblx0fTtcblx0Y29uc3QgcGVyY2VudCA9IHJlc3VsdC5wZXJjZW50IHx8IDA7XG5cdGlmIChoaW50ICE9PSBcInBlcmNlbnRcIiAmJiBwZXJjZW50ICE9PSAwKSB7XG5cdFx0Y29uc3Qga2V5ID0gaGludDtcblx0XHRyZXN1bHRba2V5XSA9IChyZXN1bHRba2V5XSB8fCAwKSArIHBlcmNlbnQ7XG5cdFx0cmVzdWx0LnBlcmNlbnQgPSAwO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBhZGRUeXBlcyh0MSwgdDIpIHtcblx0Y29uc3QgZmluYWxUeXBlID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdGNvbnN0IGgxID0gdDEucGVyY2VudEhpbnQ7XG5cdGNvbnN0IGgyID0gdDIucGVyY2VudEhpbnQ7XG5cdGxldCB0eXBlMSA9IHsgLi4udDEgfTtcblx0bGV0IHR5cGUyID0geyAuLi50MiB9O1xuXHRpZiAoaDEgJiYgaDIgJiYgaDEgIT09IGgyKSByZXR1cm4gbnVsbDtcblx0aWYgKGgxICYmICFoMikgdHlwZTIgPSBhcHBseVBlcmNlbnRIaW50KHR5cGUyLCBoMSk7XG5cdGVsc2UgaWYgKGgyICYmICFoMSkgdHlwZTEgPSBhcHBseVBlcmNlbnRIaW50KHR5cGUxLCBoMik7XG5cdGlmICh0eXBlc0VxdWFsKHtcblx0XHQuLi50eXBlMSxcblx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdH0sIHtcblx0XHQuLi50eXBlMixcblx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdH0pKSB7XG5cdFx0T2JqZWN0LmFzc2lnbihmaW5hbFR5cGUsIHR5cGUxKTtcblx0XHRmaW5hbFR5cGUucGVyY2VudEhpbnQgPSB0eXBlMS5wZXJjZW50SGludCB8fCB0eXBlMi5wZXJjZW50SGludDtcblx0XHRyZXR1cm4gY2xlYW5UeXBlKGZpbmFsVHlwZSk7XG5cdH1cblx0Y29uc3QgaGFzUGVyY2VudDEgPSAodHlwZTEucGVyY2VudCB8fCAwKSAhPT0gMDtcblx0Y29uc3QgaGFzUGVyY2VudDIgPSAodHlwZTIucGVyY2VudCB8fCAwKSAhPT0gMDtcblx0Y29uc3QgaGFzT3RoZXIxID0gaGFzT3RoZXJUaGFuUGVyY2VudCh0eXBlMSk7XG5cdGNvbnN0IGhhc090aGVyMiA9IGhhc090aGVyVGhhblBlcmNlbnQodHlwZTIpO1xuXHRpZiAoKGhhc1BlcmNlbnQxIHx8IGhhc1BlcmNlbnQyKSAmJiAoaGFzT3RoZXIxIHx8IGhhc090aGVyMikpIGZvciAoY29uc3QgaGludCBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIlxuXHRdKSB7XG5cdFx0Y29uc3QgcHJvdlR5cGUxID0gYXBwbHlQZXJjZW50SGludCh7IC4uLnR5cGUxIH0sIGhpbnQpO1xuXHRcdGNvbnN0IHByb3ZUeXBlMiA9IGFwcGx5UGVyY2VudEhpbnQoeyAuLi50eXBlMiB9LCBoaW50KTtcblx0XHRpZiAodHlwZXNFcXVhbCh7XG5cdFx0XHQuLi5wcm92VHlwZTEsXG5cdFx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdFx0fSwge1xuXHRcdFx0Li4ucHJvdlR5cGUyLFxuXHRcdFx0cGVyY2VudEhpbnQ6IHZvaWQgMFxuXHRcdH0pKSB7XG5cdFx0XHRPYmplY3QuYXNzaWduKGZpbmFsVHlwZSwgcHJvdlR5cGUxKTtcblx0XHRcdGZpbmFsVHlwZS5wZXJjZW50SGludCA9IGhpbnQ7XG5cdFx0XHRyZXR1cm4gY2xlYW5UeXBlKGZpbmFsVHlwZSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gbXVsdGlwbHlUeXBlcyh0MSwgdDIpIHtcblx0Y29uc3QgcmVzdWx0ID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdGZvciAoY29uc3QgayBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIixcblx0XHRcInBlcmNlbnRcIlxuXHRdKSByZXN1bHRba10gPSAodDFba10gfHwgMCkgKyAodDJba10gfHwgMCk7XG5cdGlmICh0MS5wZXJjZW50SGludCAmJiB0Mi5wZXJjZW50SGludCAmJiB0MS5wZXJjZW50SGludCAhPT0gdDIucGVyY2VudEhpbnQpIHJldHVybiBudWxsO1xuXHRyZXN1bHQucGVyY2VudEhpbnQgPSB0MS5wZXJjZW50SGludCB8fCB0Mi5wZXJjZW50SGludDtcblx0cmV0dXJuIGNsZWFuVHlwZShyZXN1bHQpO1xufVxuZnVuY3Rpb24gaGFzT3RoZXJUaGFuUGVyY2VudCh0eXBlKSB7XG5cdHJldHVybiAodHlwZS5sZW5ndGggfHwgMCkgIT09IDAgfHwgKHR5cGUuYW5nbGUgfHwgMCkgIT09IDAgfHwgKHR5cGUudGltZSB8fCAwKSAhPT0gMCB8fCAodHlwZS5mcmVxdWVuY3kgfHwgMCkgIT09IDAgfHwgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSAhPT0gMCB8fCAodHlwZS5mbGV4IHx8IDApICE9PSAwO1xufVxuZnVuY3Rpb24gbWF0Y2hlc0xlbmd0aCh0eXBlKSB7XG5cdHJldHVybiAodHlwZS5sZW5ndGggfHwgMCkgPT09IDEgJiYgKHR5cGUuYW5nbGUgfHwgMCkgPT09IDAgJiYgKHR5cGUudGltZSB8fCAwKSA9PT0gMCAmJiAodHlwZS5mcmVxdWVuY3kgfHwgMCkgPT09IDAgJiYgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSA9PT0gMCAmJiAodHlwZS5mbGV4IHx8IDApID09PSAwICYmICh0eXBlLnBlcmNlbnQgfHwgMCkgPT09IDAgJiYgKHR5cGUucGVyY2VudEhpbnQgPT09IG51bGwgfHwgdHlwZS5wZXJjZW50SGludCA9PT0gdm9pZCAwIHx8IHR5cGUucGVyY2VudEhpbnQgPT09IFwibGVuZ3RoXCIpO1xufVxuZnVuY3Rpb24gbWF0Y2hlc1BlcmNlbnRhZ2UodHlwZSkge1xuXHRyZXR1cm4gKHR5cGUucGVyY2VudCB8fCAwKSA9PT0gMSAmJiAodHlwZS5sZW5ndGggfHwgMCkgPT09IDAgJiYgKHR5cGUuYW5nbGUgfHwgMCkgPT09IDAgJiYgKHR5cGUudGltZSB8fCAwKSA9PT0gMCAmJiAodHlwZS5mcmVxdWVuY3kgfHwgMCkgPT09IDAgJiYgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSA9PT0gMCAmJiAodHlwZS5mbGV4IHx8IDApID09PSAwICYmICh0eXBlLnBlcmNlbnRIaW50ID09PSBudWxsIHx8IHR5cGUucGVyY2VudEhpbnQgPT09IHZvaWQgMCk7XG59XG5mdW5jdGlvbiBtYXRjaGVzTGVuZ3RoUGVyY2VudGFnZSh0eXBlKSB7XG5cdHJldHVybiBtYXRjaGVzTGVuZ3RoKHR5cGUpIHx8IG1hdGNoZXNQZXJjZW50YWdlKHR5cGUpO1xufVxuZnVuY3Rpb24gbWF0Y2hlc0FuZ2xlKHR5cGUpIHtcblx0cmV0dXJuICh0eXBlLmFuZ2xlIHx8IDApID09PSAxICYmICh0eXBlLmxlbmd0aCB8fCAwKSA9PT0gMCAmJiAodHlwZS50aW1lIHx8IDApID09PSAwICYmICh0eXBlLmZyZXF1ZW5jeSB8fCAwKSA9PT0gMCAmJiAodHlwZS5yZXNvbHV0aW9uIHx8IDApID09PSAwICYmICh0eXBlLmZsZXggfHwgMCkgPT09IDAgJiYgKHR5cGUucGVyY2VudCB8fCAwKSA9PT0gMCAmJiAodHlwZS5wZXJjZW50SGludCA9PT0gbnVsbCB8fCB0eXBlLnBlcmNlbnRIaW50ID09PSB2b2lkIDAgfHwgdHlwZS5wZXJjZW50SGludCA9PT0gXCJhbmdsZVwiKTtcbn1cbmZ1bmN0aW9uIG1hdGNoZXNOdW1iZXIodHlwZSkge1xuXHRyZXR1cm4gKHR5cGUubGVuZ3RoIHx8IDApID09PSAwICYmICh0eXBlLmFuZ2xlIHx8IDApID09PSAwICYmICh0eXBlLnRpbWUgfHwgMCkgPT09IDAgJiYgKHR5cGUuZnJlcXVlbmN5IHx8IDApID09PSAwICYmICh0eXBlLnJlc29sdXRpb24gfHwgMCkgPT09IDAgJiYgKHR5cGUuZmxleCB8fCAwKSA9PT0gMCAmJiAodHlwZS5wZXJjZW50IHx8IDApID09PSAwO1xufVxuZnVuY3Rpb24gbWFwTmVnYXRlKHZhbHVlcykge1xuXHRyZXR1cm4gdmFsdWVzLm1hcCgodmFsKSA9PiB7XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZUNsYXNzKSB7XG5cdFx0XHRjb25zdCB1ID0gdmFsO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcygtdS52YWx1ZSwgdS51bml0KTtcblx0XHR9XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU01hdGhOZWdhdGVDbGFzcykgcmV0dXJuIHZhbC52YWx1ZTtcblx0XHRyZXR1cm4gbmV3IENTU01hdGhOZWdhdGVDbGFzcyh2YWwpO1xuXHR9KTtcbn1cbmZ1bmN0aW9uIG1hcEludmVydCh2YWx1ZXMpIHtcblx0cmV0dXJuIHZhbHVlcy5tYXAoKHZhbCkgPT4ge1xuXHRcdGlmICh2YWwgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcykge1xuXHRcdFx0Y29uc3QgdSA9IHZhbDtcblx0XHRcdGlmICh1LnVuaXQgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdFx0aWYgKHUudmFsdWUgPT09IDApIHRocm93IG5ldyBSYW5nZUVycm9yKFwiRGl2aXNpb24gYnkgemVyb1wiKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcygxIC8gdS52YWx1ZSwgXCJudW1iZXJcIik7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmV3IENTU01hdGhJbnZlcnRDbGFzcyh2YWwpO1xuXHRcdH1cblx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzKSByZXR1cm4gdmFsLnZhbHVlO1xuXHRcdHJldHVybiBuZXcgQ1NTTWF0aEludmVydENsYXNzKHZhbCk7XG5cdH0pO1xufVxudmFyIEZBQ1RPUllfVU5JVFMgPSBbXG5cdFwibnVtYmVyXCIsXG5cdFwicGVyY2VudFwiLFxuXHRcImVtXCIsXG5cdFwicmVtXCIsXG5cdFwiZXhcIixcblx0XCJyZXhcIixcblx0XCJjYXBcIixcblx0XCJyY2FwXCIsXG5cdFwiY2hcIixcblx0XCJyY2hcIixcblx0XCJpY1wiLFxuXHRcInJpY1wiLFxuXHRcImxoXCIsXG5cdFwicmxoXCIsXG5cdFwidndcIixcblx0XCJ2aFwiLFxuXHRcInZpXCIsXG5cdFwidmJcIixcblx0XCJ2bWluXCIsXG5cdFwidm1heFwiLFxuXHRcInN2d1wiLFxuXHRcInN2aFwiLFxuXHRcInN2aVwiLFxuXHRcInN2YlwiLFxuXHRcInN2bWluXCIsXG5cdFwic3ZtYXhcIixcblx0XCJsdndcIixcblx0XCJsdmhcIixcblx0XCJsdmlcIixcblx0XCJsdmJcIixcblx0XCJsdm1pblwiLFxuXHRcImx2bWF4XCIsXG5cdFwiZHZ3XCIsXG5cdFwiZHZoXCIsXG5cdFwiZHZpXCIsXG5cdFwiZHZiXCIsXG5cdFwiZHZtaW5cIixcblx0XCJkdm1heFwiLFxuXHRcImNxd1wiLFxuXHRcImNxaFwiLFxuXHRcImNxaVwiLFxuXHRcImNxYlwiLFxuXHRcImNxbWluXCIsXG5cdFwiY3FtYXhcIixcblx0XCJjbVwiLFxuXHRcIm1tXCIsXG5cdFwiUVwiLFxuXHRcImluXCIsXG5cdFwicHRcIixcblx0XCJwY1wiLFxuXHRcInB4XCIsXG5cdFwiZGVnXCIsXG5cdFwiZ3JhZFwiLFxuXHRcInJhZFwiLFxuXHRcInR1cm5cIixcblx0XCJzXCIsXG5cdFwibXNcIixcblx0XCJIelwiLFxuXHRcImtIelwiLFxuXHRcImRwaVwiLFxuXHRcImRwY21cIixcblx0XCJkcHB4XCIsXG5cdFwiZnJcIlxuXTtcbnZhciB1bml0R3JvdXBzID0ge1xuXHRmb250UmVsYXRpdmVMZW5ndGhzOiB7IHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJlbVwiLFxuXHRcdFwicmVtXCIsXG5cdFx0XCJleFwiLFxuXHRcdFwicmV4XCIsXG5cdFx0XCJjYXBcIixcblx0XHRcInJjYXBcIixcblx0XHRcImNoXCIsXG5cdFx0XCJyY2hcIixcblx0XHRcImljXCIsXG5cdFx0XCJyaWNcIixcblx0XHRcImxoXCIsXG5cdFx0XCJybGhcIlxuXHRdKSB9LFxuXHR2aWV3cG9ydFJlbGF0aXZlTGVuZ3RoczogeyB1bml0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFwidndcIixcblx0XHRcImx2d1wiLFxuXHRcdFwic3Z3XCIsXG5cdFx0XCJkdndcIixcblx0XHRcInZoXCIsXG5cdFx0XCJsdmhcIixcblx0XHRcInN2aFwiLFxuXHRcdFwiZHZoXCIsXG5cdFx0XCJ2aVwiLFxuXHRcdFwibHZpXCIsXG5cdFx0XCJzdmlcIixcblx0XHRcImR2aVwiLFxuXHRcdFwidmJcIixcblx0XHRcImx2YlwiLFxuXHRcdFwic3ZiXCIsXG5cdFx0XCJkdmJcIixcblx0XHRcInZtaW5cIixcblx0XHRcImx2bWluXCIsXG5cdFx0XCJzdm1pblwiLFxuXHRcdFwiZHZtaW5cIixcblx0XHRcInZtYXhcIixcblx0XHRcImx2bWF4XCIsXG5cdFx0XCJzdm1heFwiLFxuXHRcdFwiZHZtYXhcIixcblx0XHRcImNxd1wiLFxuXHRcdFwiY3FoXCIsXG5cdFx0XCJjcWlcIixcblx0XHRcImNxYlwiLFxuXHRcdFwiY3FtaW5cIixcblx0XHRcImNxbWF4XCJcblx0XSkgfSxcblx0YWJzb2x1dGVMZW5ndGhzOiB7XG5cdFx0dW5pdHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XHRcdFwiY21cIixcblx0XHRcdFwibW1cIixcblx0XHRcdFwicVwiLFxuXHRcdFx0XCJpblwiLFxuXHRcdFx0XCJwdFwiLFxuXHRcdFx0XCJwY1wiLFxuXHRcdFx0XCJweFwiXG5cdFx0XSksXG5cdFx0Y29tcGF0aWJsZTogdHJ1ZSxcblx0XHRjYW5vbmljYWxVbml0OiBcInB4XCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcImNtXCI6IDk2IC8gMi41NCxcblx0XHRcdFwibW1cIjogOTYgLyAyLjU0IC8gMTAsXG5cdFx0XHRcInFcIjogOTYgLyAyLjU0IC8gNDAsXG5cdFx0XHRcImluXCI6IDk2LFxuXHRcdFx0XCJwY1wiOiAxNixcblx0XHRcdFwicHRcIjogOTYgLyA3Mixcblx0XHRcdFwicHhcIjogMVxuXHRcdH1cblx0fSxcblx0YW5nbGU6IHtcblx0XHR1bml0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFx0XCJkZWdcIixcblx0XHRcdFwiZ3JhZFwiLFxuXHRcdFx0XCJyYWRcIixcblx0XHRcdFwidHVyblwiXG5cdFx0XSksXG5cdFx0Y29tcGF0aWJsZTogdHJ1ZSxcblx0XHRjYW5vbmljYWxVbml0OiBcImRlZ1wiLFxuXHRcdHJhdGlvczoge1xuXHRcdFx0XCJkZWdcIjogMSxcblx0XHRcdFwiZ3JhZFwiOiAzNjAgLyA0MDAsXG5cdFx0XHRcInJhZFwiOiAxODAgLyBNYXRoLlBJLFxuXHRcdFx0XCJ0dXJuXCI6IDM2MFxuXHRcdH1cblx0fSxcblx0dGltZToge1xuXHRcdHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXCJzXCIsIFwibXNcIl0pLFxuXHRcdGNvbXBhdGlibGU6IHRydWUsXG5cdFx0Y2Fub25pY2FsVW5pdDogXCJzXCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcInNcIjogMSxcblx0XHRcdFwibXNcIjogMSAvIDFlM1xuXHRcdH1cblx0fSxcblx0ZnJlcXVlbmN5OiB7XG5cdFx0dW5pdHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcImh6XCIsIFwia2h6XCJdKSxcblx0XHRjb21wYXRpYmxlOiB0cnVlLFxuXHRcdGNhbm9uaWNhbFVuaXQ6IFwiaHpcIixcblx0XHRyYXRpb3M6IHtcblx0XHRcdFwiaHpcIjogMSxcblx0XHRcdFwia2h6XCI6IDFlM1xuXHRcdH1cblx0fSxcblx0cmVzb2x1dGlvbjoge1xuXHRcdHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XHRcImRwaVwiLFxuXHRcdFx0XCJkcGNtXCIsXG5cdFx0XHRcImRwcHhcIlxuXHRcdF0pLFxuXHRcdGNvbXBhdGlibGU6IHRydWUsXG5cdFx0Y2Fub25pY2FsVW5pdDogXCJkcHB4XCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcImRwaVwiOiAxIC8gOTYsXG5cdFx0XHRcImRwY21cIjogMi41NCAvIDk2LFxuXHRcdFx0XCJkcHB4XCI6IDFcblx0XHR9XG5cdH1cbn07XG52YXIgTEVOR1RIX1VOSVRTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHQuLi51bml0R3JvdXBzLmZvbnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMsXG5cdC4uLnVuaXRHcm91cHMudmlld3BvcnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMsXG5cdC4uLnVuaXRHcm91cHMuYWJzb2x1dGVMZW5ndGhzLnVuaXRzXG5dKTtcbnZhciBBTkdMRV9VTklUUyA9IHVuaXRHcm91cHMuYW5nbGUudW5pdHM7XG52YXIgVElNRV9VTklUUyA9IHVuaXRHcm91cHMudGltZS51bml0cztcbnZhciBGUkVRVUVOQ1lfVU5JVFMgPSB1bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cztcbnZhciBSRVNPTFVUSU9OX1VOSVRTID0gdW5pdEdyb3Vwcy5yZXNvbHV0aW9uLnVuaXRzO1xudmFyIEFCU09MVVRFX1VOSVRTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHQuLi51bml0R3JvdXBzLmFic29sdXRlTGVuZ3Rocy51bml0cyxcblx0Li4udW5pdEdyb3Vwcy5hbmdsZS51bml0cyxcblx0Li4udW5pdEdyb3Vwcy50aW1lLnVuaXRzLFxuXHQuLi51bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cyxcblx0Li4udW5pdEdyb3Vwcy5yZXNvbHV0aW9uLnVuaXRzXG5dKTtcbnZhciB1bml0VG9Db21wYXRpYmxlVW5pdHNNYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuZm9yIChjb25zdCBncm91cCBvZiBPYmplY3QudmFsdWVzKHVuaXRHcm91cHMpKSB7XG5cdGlmICghZ3JvdXAuY29tcGF0aWJsZSkgY29udGludWU7XG5cdGZvciAoY29uc3QgdW5pdCBvZiBncm91cC51bml0cykgdW5pdFRvQ29tcGF0aWJsZVVuaXRzTWFwLnNldCh1bml0LCBncm91cCk7XG59XG5mdW5jdGlvbiBnZXRTZXRPZkNvbXBhdGlibGVVbml0cyh1bml0KSB7XG5cdHJldHVybiB1bml0VG9Db21wYXRpYmxlVW5pdHNNYXAuZ2V0KHVuaXQudG9Mb3dlckNhc2UoKSk7XG59XG5mdW5jdGlvbiBjb252ZXJ0Q1NTVW5pdFZhbHVlKGNzc1VuaXRWYWx1ZSwgdW5pdCkge1xuXHRjb25zdCBub3JtYWxpemVkT2xkID0gY3NzVW5pdFZhbHVlLnVuaXQgPT09IFwiJVwiIHx8IGNzc1VuaXRWYWx1ZS51bml0ID09PSBcInBlcmNlbnRcIiA/IFwicGVyY2VudFwiIDogY3NzVW5pdFZhbHVlLnVuaXQudG9Mb3dlckNhc2UoKTtcblx0Y29uc3Qgbm9ybWFsaXplZE5ldyA9IHVuaXQgPT09IFwiJVwiIHx8IHVuaXQgPT09IFwicGVyY2VudFwiID8gXCJwZXJjZW50XCIgOiB1bml0LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChub3JtYWxpemVkT2xkID09PSBub3JtYWxpemVkTmV3KSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKGNzc1VuaXRWYWx1ZS52YWx1ZSwgdW5pdCk7XG5cdGNvbnN0IG9sZFVuaXQgPSBjc3NVbml0VmFsdWUudW5pdC50b0xvd2VyQ2FzZSgpO1xuXHRjb25zdCBvbGRWYWx1ZSA9IGNzc1VuaXRWYWx1ZS52YWx1ZTtcblx0Y29uc3Qgb2xkQ29tcGF0aWJsZVVuaXRHcm91cCA9IGdldFNldE9mQ29tcGF0aWJsZVVuaXRzKG9sZFVuaXQpO1xuXHRjb25zdCBjb21wYXRpYmxlVW5pdEdyb3VwID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHMobm9ybWFsaXplZE5ldyk7XG5cdGlmICghY29tcGF0aWJsZVVuaXRHcm91cCB8fCBvbGRDb21wYXRpYmxlVW5pdEdyb3VwICE9PSBjb21wYXRpYmxlVW5pdEdyb3VwKSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShvbGRWYWx1ZSAqIGNvbXBhdGlibGVVbml0R3JvdXAucmF0aW9zW29sZFVuaXRdIC8gY29tcGF0aWJsZVVuaXRHcm91cC5yYXRpb3Nbbm9ybWFsaXplZE5ld10sIHVuaXQpO1xufVxuZnVuY3Rpb24gY3JlYXRlQVR5cGUodW5pdCkge1xuXHRjb25zdCBsb3dlclVuaXQgPSB1bml0LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChsb3dlclVuaXQgPT09IFwibnVtYmVyXCIpIHJldHVybiB7fTtcblx0ZWxzZSBpZiAobG93ZXJVbml0ID09PSBcInBlcmNlbnRcIiB8fCBsb3dlclVuaXQgPT09IFwiJVwiKSByZXR1cm4geyBcInBlcmNlbnRcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmFic29sdXRlTGVuZ3Rocy51bml0cy5oYXMobG93ZXJVbml0KSB8fCB1bml0R3JvdXBzLmZvbnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMuaGFzKGxvd2VyVW5pdCkgfHwgdW5pdEdyb3Vwcy52aWV3cG9ydFJlbGF0aXZlTGVuZ3Rocy51bml0cy5oYXMobG93ZXJVbml0KSkgcmV0dXJuIHsgXCJsZW5ndGhcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmFuZ2xlLnVuaXRzLmhhcyhsb3dlclVuaXQpKSByZXR1cm4geyBcImFuZ2xlXCI6IDEgfTtcblx0ZWxzZSBpZiAodW5pdEdyb3Vwcy50aW1lLnVuaXRzLmhhcyhsb3dlclVuaXQpKSByZXR1cm4geyBcInRpbWVcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cy5oYXMobG93ZXJVbml0KSkgcmV0dXJuIHsgXCJmcmVxdWVuY3lcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLnJlc29sdXRpb24udW5pdHMuaGFzKGxvd2VyVW5pdCkpIHJldHVybiB7IFwicmVzb2x1dGlvblwiOiAxIH07XG5cdGVsc2UgaWYgKGxvd2VyVW5pdCA9PT0gXCJmclwiKSByZXR1cm4geyBcImZsZXhcIjogMSB9O1xuXHRlbHNlIHJldHVybiBudWxsO1xufVxudmFyIENTU1VuaXRWYWx1ZSQxID0gY2xhc3MgX0NTU1VuaXRWYWx1ZSBleHRlbmRzIENTU051bWVyaWNWYWx1ZSB7XG5cdF92YWx1ZTtcblx0X3VuaXQ7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB1bml0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAodHlwZW9mIHZhbHVlICE9PSBcIm51bWJlclwiIHx8IGlzTmFOKHZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1VuaXRWYWx1ZSB2YWx1ZSBtdXN0IGJlIGEgbnVtYmVyXCIpO1xuXHRcdGlmICh0eXBlb2YgdW5pdCAhPT0gXCJzdHJpbmdcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1VuaXRWYWx1ZSB1bml0IG11c3QgYmUgYSBzdHJpbmdcIik7XG5cdFx0dGhpcy5fdmFsdWUgPSB2YWx1ZTtcblx0XHR0aGlzLl91bml0ID0gdW5pdC50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmICghY3JlYXRlQVR5cGUodGhpcy5fdW5pdCkpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVua25vd24gdW5pdDogJHt1bml0fWApO1xuXHR9XG5cdGdldCB2YWx1ZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1VuaXRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVW5pdFZhbHVlXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZTtcblx0fVxuXHRzZXQgdmFsdWUodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1VuaXRWYWx1ZVwiKTtcblx0XHRpZiAodHlwZW9mIHZhbCAhPT0gXCJudW1iZXJcIiB8fCBpc05hTih2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTVW5pdFZhbHVlIHZhbHVlIG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5fdmFsdWUgPSB2YWw7XG5cdH1cblx0Z2V0IHVuaXQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1VuaXRWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdW5pdDtcblx0fVxuXHR0eXBlKCkge1xuXHRcdHJldHVybiBjcmVhdGVBVHlwZSh0aGlzLnVuaXQpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGxldCBzID0gXCJcIjtcblx0XHRsZXQgd3JhcEluQ2FsYyA9IGZhbHNlO1xuXHRcdGlmIChtaW5pbXVtIGluc3RhbmNlb2YgX0NTU1VuaXRWYWx1ZSkge1xuXHRcdFx0aWYgKHRoaXMudW5pdCA9PT0gbWluaW11bS51bml0KSB7XG5cdFx0XHRcdGlmICh0aGlzLnZhbHVlIDwgbWluaW11bS52YWx1ZSkgd3JhcEluQ2FsYyA9IHRydWU7XG5cdFx0XHR9IGVsc2UgaWYgKG1pbmltdW0udmFsdWUgPT09IDAgJiYgdGhpcy52YWx1ZSA8IDApIHdyYXBJbkNhbGMgPSB0cnVlO1xuXHRcdFx0ZWxzZSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKG1heGltdW0gaW5zdGFuY2VvZiBfQ1NTVW5pdFZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy51bml0ID09PSBtYXhpbXVtLnVuaXQpIHtcblx0XHRcdFx0aWYgKHRoaXMudmFsdWUgPiBtYXhpbXVtLnZhbHVlKSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSBpZiAobWF4aW11bS52YWx1ZSA9PT0gMCAmJiB0aGlzLnZhbHVlID4gMCkgd3JhcEluQ2FsYyA9IHRydWU7XG5cdFx0XHRlbHNlIHdyYXBJbkNhbGMgPSB0cnVlO1xuXHRcdH1cblx0XHRpZiAobWluaW11bSAmJiAhKG1pbmltdW0gaW5zdGFuY2VvZiBfQ1NTVW5pdFZhbHVlKSB8fCBtYXhpbXVtICYmICEobWF4aW11bSBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHRjb25zdCBuZWVkc1BhcmVucyA9ICF3cmFwSW5DYWxjICYmIGluUHJvZHVjdE5lZ2F0ZUludmVydCAmJiB0aGlzLnZhbHVlIDwgMDtcblx0XHRpZiAobmVlZHNQYXJlbnMpIHMgKz0gXCIoXCI7XG5cdFx0aWYgKHRoaXMudW5pdCA9PT0gXCJudW1iZXJcIikgcyArPSBgJHt0aGlzLnZhbHVlfWA7XG5cdFx0ZWxzZSBpZiAodGhpcy51bml0ID09PSBcInBlcmNlbnRcIikgcyArPSBgJHt0aGlzLnZhbHVlfSVgO1xuXHRcdGVsc2UgcyArPSBgJHt0aGlzLnZhbHVlfSR7dGhpcy51bml0fWA7XG5cdFx0aWYgKG5lZWRzUGFyZW5zKSBzICs9IFwiKVwiO1xuXHRcdGlmICh3cmFwSW5DYWxjKSByZXR1cm4gYGNhbGMoJHtzfSlgO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU051bWVyaWNBcnJheSA9IGNsYXNzIF9DU1NOdW1lcmljQXJyYXkge1xuXHRfdmFsdWVzO1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZXMpIHtcblx0XHR0aGlzLl92YWx1ZXMgPSBbLi4udmFsdWVzXTtcblx0fVxuXHRnZXQgbGVuZ3RoKCkge1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXMubGVuZ3RoO1xuXHR9XG5cdHN0YXRpYyBjcmVhdGUodmFsdWVzKSB7XG5cdFx0Y29uc3QgaW5zdGFuY2UgPSBuZXcgX0NTU051bWVyaWNBcnJheSh2YWx1ZXMpO1xuXHRcdHJldHVybiBuZXcgUHJveHkoaW5zdGFuY2UsIHsgZ2V0KHRhcmdldCwgcHJvcCwgcmVjZWl2ZXIpIHtcblx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRjb25zdCBpbmRleCA9IE51bWJlcihwcm9wKTtcblx0XHRcdFx0aWYgKE51bWJlci5pc0ludGVnZXIoaW5kZXgpICYmIGluZGV4ID49IDAgJiYgaW5kZXggPCB0YXJnZXQuX3ZhbHVlcy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX3ZhbHVlc1tpbmRleF07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcik7XG5cdFx0fSB9KTtcblx0fVxuXHQqW1N5bWJvbC5pdGVyYXRvcl0oKSB7XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdGhpcy5fdmFsdWVzKSB5aWVsZCB2YWw7XG5cdH1cblx0Zm9yRWFjaChjYWxsYmFja2ZuLCB0aGlzQXJnKSB7XG5cdFx0dGhpcy5fdmFsdWVzLmZvckVhY2goKHZhbCwgaW5kZXgpID0+IGNhbGxiYWNrZm4uY2FsbCh0aGlzQXJnLCB2YWwsIGluZGV4LCB0aGlzKSk7XG5cdH1cblx0ZW50cmllcygpIHtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzLmVudHJpZXMoKTtcblx0fVxuXHRrZXlzKCkge1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXMua2V5cygpO1xuXHR9XG5cdHZhbHVlcygpIHtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzLnZhbHVlcygpO1xuXHR9XG59O1xudmFyIENTU01hdGhWYWx1ZSA9IGNsYXNzIF9DU1NNYXRoVmFsdWUgZXh0ZW5kcyBDU1NOdW1lcmljVmFsdWUge1xuXHRjb25zdHJ1Y3RvcigpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTTWF0aFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTWF0aFZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRnZXQgb3BlcmF0b3IoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhWYWx1ZVwiKTtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKFwiQWJzdHJhY3QgcHJvcGVydHlcIik7XG5cdH1cbn07XG5mdW5jdGlvbiBjaGVja0FuZENyZWF0ZVZhbHVlcyhvcGVyYXRvck5hbWUsIGFyZ3MpIHtcblx0Y29uc3QgdmFsdWVzID0gYXJncy5tYXAodG9OdW1lcmljVmFsdWUpO1xuXHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgJHtvcGVyYXRvck5hbWV9IHJlcXVpcmVzIGF0IGxlYXN0IG9uZSBhcmd1bWVudGAsIFwiU3ludGF4RXJyb3JcIik7XG5cdHJldHVybiBDU1NOdW1lcmljQXJyYXkuY3JlYXRlKHZhbHVlcyk7XG59XG52YXIgY2Fub25pY2FsVW5pdHMgPSB7XG5cdGxlbmd0aDogXCJweFwiLFxuXHRhbmdsZTogXCJkZWdcIixcblx0dGltZTogXCJzXCIsXG5cdGZyZXF1ZW5jeTogXCJoelwiLFxuXHRyZXNvbHV0aW9uOiBcImRwcHhcIlxufTtcbmZ1bmN0aW9uIHRvQ2Fub25pY2FsKHZhbCkge1xuXHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgQUJTT0xVVEVfVU5JVFMuaGFzKHZhbC51bml0KSkge1xuXHRcdGNvbnN0IHR5cGUgPSB2YWwudHlwZSgpO1xuXHRcdGZvciAoY29uc3QgW2RpbSwgY2Fub25pY2FsXSBvZiBPYmplY3QuZW50cmllcyhjYW5vbmljYWxVbml0cykpIGlmICh0eXBlW2RpbV0gPT09IDEpIHRyeSB7XG5cdFx0XHRyZXR1cm4gdmFsLnRvKGNhbm9uaWNhbCk7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0cmV0dXJuIHZhbDtcblx0XHR9XG5cdH1cblx0cmV0dXJuIHZhbDtcbn1cbmZ1bmN0aW9uIGNvbXBhcmVUZXJtcyhhLCBiKSB7XG5cdGNvbnN0IGdldE9yZGVyID0gKHZhbCkgPT4ge1xuXHRcdGNvbnN0IHQgPSB2YWwudHlwZSgpO1xuXHRcdGlmIChPYmplY3Qua2V5cyh0KS5ldmVyeSgoaykgPT4ge1xuXHRcdFx0aWYgKGsgPT09IFwicGVyY2VudEhpbnRcIikgcmV0dXJuIHRba10gPT09IHZvaWQgMDtcblx0XHRcdHJldHVybiB0W2tdID09PSAwO1xuXHRcdH0pKSByZXR1cm4gMTtcblx0XHRpZiAodC5wZXJjZW50ID09PSAxKSByZXR1cm4gMjtcblx0XHRyZXR1cm4gMztcblx0fTtcblx0Y29uc3Qgb3JkZXJBID0gZ2V0T3JkZXIoYSk7XG5cdGNvbnN0IG9yZGVyQiA9IGdldE9yZGVyKGIpO1xuXHRpZiAob3JkZXJBICE9PSBvcmRlckIpIHJldHVybiBvcmRlckEgLSBvcmRlckI7XG5cdGlmIChhIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgYiBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0aWYgKG9yZGVyQSA9PT0gMykgcmV0dXJuIGEudW5pdC5sb2NhbGVDb21wYXJlKGIudW5pdCk7XG5cdH1cblx0cmV0dXJuIDA7XG59XG52YXIgQ1NTTWF0aFN1bSA9IGNsYXNzIF9DU1NNYXRoU3VtIGV4dGVuZHMgQ1NTTWF0aFZhbHVlIHtcblx0X3ZhbHVlcztcblx0Y29uc3RydWN0b3IoLi4uYXJncykge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5fdmFsdWVzID0gY2hlY2tBbmRDcmVhdGVWYWx1ZXMoXCJDU1NNYXRoU3VtXCIsIGFyZ3MpO1xuXHRcdHRoaXMudHlwZSgpO1xuXHR9XG5cdGdldCB2YWx1ZXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoU3VtKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoU3VtXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXM7XG5cdH1cblx0Z2V0IG9wZXJhdG9yKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aFN1bSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aFN1bVwiKTtcblx0XHRyZXR1cm4gXCJzdW1cIjtcblx0fVxuXHR0eXBlKCkge1xuXHRcdGxldCBjdXJyZW50VHlwZSA9IHRoaXMudmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHRoaXMudmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IHRoaXMudmFsdWVzW2ldLnR5cGUoKTtcblx0XHRcdGNvbnN0IGFkZGVkVHlwZSA9IGFkZFR5cGVzKGN1cnJlbnRUeXBlLCBuZXh0VHlwZSk7XG5cdFx0XHRpZiAoIWFkZGVkVHlwZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU051bWVyaWNWYWx1ZXMgYXJlIG5vdCBvZiBjb21wYXRpYmxlIHR5cGVzIGZvciBhZGRpdGlvblwiKTtcblx0XHRcdGN1cnJlbnRUeXBlID0gYWRkZWRUeXBlO1xuXHRcdH1cblx0XHRyZXR1cm4gY3VycmVudFR5cGU7XG5cdH1cblx0X3NlcmlhbGl6ZShuZXN0ZWQsIHBhcmVuTGVzcywgbWluaW11bSwgbWF4aW11bSwgaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoU3VtKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoU3VtXCIpO1xuXHRcdGxldCBzID0gXCJcIjtcblx0XHRpZiAocGFyZW5MZXNzKSB7fSBlbHNlIGlmIChuZXN0ZWQpIHMgKz0gXCIoXCI7XG5cdFx0ZWxzZSBzICs9IFwiY2FsYyhcIjtcblx0XHRjb25zdCBwcm9jZXNzZWRWYWx1ZXMgPSBBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAodG9DYW5vbmljYWwpLnNvcnQoY29tcGFyZVRlcm1zKTtcblx0XHRzICs9IHByb2Nlc3NlZFZhbHVlc1swXS5fc2VyaWFsaXplKHRydWUsIGZhbHNlLCB2b2lkIDAsIHZvaWQgMCwgZmFsc2UpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgcHJvY2Vzc2VkVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBhcmcgPSBwcm9jZXNzZWRWYWx1ZXNbaV07XG5cdFx0XHRpZiAoYXJnIGluc3RhbmNlb2YgQ1NTTWF0aFZhbHVlICYmIGFyZy5vcGVyYXRvciA9PT0gXCJuZWdhdGVcIikge1xuXHRcdFx0XHRzICs9IFwiIC0gXCI7XG5cdFx0XHRcdHMgKz0gYXJnLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9IGVsc2UgaWYgKFwidmFsdWVcIiBpbiBhcmcgJiYgXCJ1bml0XCIgaW4gYXJnICYmIHR5cGVvZiBhcmcudmFsdWUgPT09IFwibnVtYmVyXCIgJiYgYXJnLnZhbHVlIDwgMCkge1xuXHRcdFx0XHRzICs9IFwiIC0gXCI7XG5cdFx0XHRcdGNvbnN0IG5lZ2F0ZWQgPSBuZXcgYXJnLmNvbnN0cnVjdG9yKC1hcmcudmFsdWUsIGFyZy51bml0KTtcblx0XHRcdFx0cyArPSBuZWdhdGVkLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRzICs9IFwiICsgXCI7XG5cdFx0XHRcdHMgKz0gYXJnLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmICghcGFyZW5MZXNzKSBzICs9IFwiKVwiO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU01hdGhJbnZlcnQgPSBjbGFzcyBfQ1NTTWF0aEludmVydCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZTtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlID0gdG9OdW1lcmljVmFsdWUodmFsdWUpO1xuXHR9XG5cdGdldCB2YWx1ZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhbHVlO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0cmV0dXJuIFwiaW52ZXJ0XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRjb25zdCB0ID0gdGhpcy52YWx1ZS50eXBlKCk7XG5cdFx0Y29uc3QgcmVzdWx0ID0ge307XG5cdFx0Zm9yIChjb25zdCBrIG9mIFtcblx0XHRcdFwibGVuZ3RoXCIsXG5cdFx0XHRcImFuZ2xlXCIsXG5cdFx0XHRcInRpbWVcIixcblx0XHRcdFwiZnJlcXVlbmN5XCIsXG5cdFx0XHRcInJlc29sdXRpb25cIixcblx0XHRcdFwiZmxleFwiLFxuXHRcdFx0XCJwZXJjZW50XCJcblx0XHRdKSBpZiAodFtrXSAhPT0gdm9pZCAwICYmIHRba10gIT09IDApIHJlc3VsdFtrXSA9IC10W2tdO1xuXHRcdGlmICh0LnBlcmNlbnRIaW50ICE9PSB2b2lkIDApIHJlc3VsdC5wZXJjZW50SGludCA9IHQucGVyY2VudEhpbnQ7XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0bGV0IHMgPSBcIlwiO1xuXHRcdGlmIChwYXJlbkxlc3MpIHt9IGVsc2UgaWYgKG5lc3RlZCkgcyArPSBcIihcIjtcblx0XHRlbHNlIHMgKz0gXCJjYWxjKFwiO1xuXHRcdHMgKz0gXCIxIC8gXCI7XG5cdFx0cyArPSB0aGlzLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCB0cnVlKTtcblx0XHRpZiAoIXBhcmVuTGVzcykgcyArPSBcIilcIjtcblx0XHRyZXR1cm4gcztcblx0fVxufTtcbnZhciBDU1NNYXRoUHJvZHVjdCA9IGNsYXNzIF9DU1NNYXRoUHJvZHVjdCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aFByb2R1Y3RcIiwgYXJncyk7XG5cdFx0dGhpcy50eXBlKCk7XG5cdH1cblx0Z2V0IHZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhQcm9kdWN0KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoUHJvZHVjdFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhQcm9kdWN0KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoUHJvZHVjdFwiKTtcblx0XHRyZXR1cm4gXCJwcm9kdWN0XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdGhpcy52YWx1ZXMpIHtcblx0XHRcdGNvbnN0IG5leHRUeXBlID0gbXVsdGlwbHlUeXBlcyhyZXN1bHQsIHZhbC50eXBlKCkpO1xuXHRcdFx0aWYgKCFuZXh0VHlwZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkluY29tcGF0aWJsZSBwZXJjZW50IGhpbnRzXCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiByZXN1bHQ7XG5cdH1cblx0X3NlcmlhbGl6ZShuZXN0ZWQsIHBhcmVuTGVzcywgbWluaW11bSwgbWF4aW11bSwgaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoUHJvZHVjdCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aFByb2R1Y3RcIik7XG5cdFx0bGV0IHMgPSBcIlwiO1xuXHRcdGlmIChwYXJlbkxlc3MpIHt9IGVsc2UgaWYgKG5lc3RlZCkgcyArPSBcIihcIjtcblx0XHRlbHNlIHMgKz0gXCJjYWxjKFwiO1xuXHRcdGNvbnN0IHZhbHVlcyA9IEFycmF5LmZyb20odGhpcy52YWx1ZXMpLm1hcCh0b0Nhbm9uaWNhbCk7XG5cdFx0Y29uc3QgdW5pdFZhbHVlcyA9IFtdO1xuXHRcdGNvbnN0IG90aGVyVmFsdWVzID0gW107XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHZhbCA9IHZhbHVlc1tpXTtcblx0XHRcdGlmICh2YWwgaW5zdGFuY2VvZiBDU1NNYXRoVmFsdWUpIG90aGVyVmFsdWVzLnB1c2goe1xuXHRcdFx0XHR2YWwsXG5cdFx0XHRcdGluZGV4OiBpXG5cdFx0XHR9KTtcblx0XHRcdGVsc2UgdW5pdFZhbHVlcy5wdXNoKHtcblx0XHRcdFx0dmFsLFxuXHRcdFx0XHRpbmRleDogaVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdHVuaXRWYWx1ZXMuc29ydCgoYSwgYikgPT4gY29tcGFyZVRlcm1zKGEudmFsLCBiLnZhbCkpO1xuXHRcdGNvbnN0IHByb2Nlc3NlZFZhbHVlcyA9IG5ldyBBcnJheSh2YWx1ZXMubGVuZ3RoKTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2Ygb3RoZXJWYWx1ZXMpIHByb2Nlc3NlZFZhbHVlc1tpdGVtLmluZGV4XSA9IGl0ZW0udmFsO1xuXHRcdGxldCB1bml0SWR4ID0gMDtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHByb2Nlc3NlZFZhbHVlcy5sZW5ndGg7IGkrKykgaWYgKHByb2Nlc3NlZFZhbHVlc1tpXSA9PT0gdm9pZCAwKSB7XG5cdFx0XHRwcm9jZXNzZWRWYWx1ZXNbaV0gPSB1bml0VmFsdWVzW3VuaXRJZHhdLnZhbDtcblx0XHRcdHVuaXRJZHgrKztcblx0XHR9XG5cdFx0cyArPSBwcm9jZXNzZWRWYWx1ZXNbMF0uX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgcHJvY2Vzc2VkVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCB2YWwgPSBwcm9jZXNzZWRWYWx1ZXNbaV07XG5cdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydCkge1xuXHRcdFx0XHRzICs9IFwiIC8gXCI7XG5cdFx0XHRcdHMgKz0gdmFsLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCB0cnVlKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHMgKz0gXCIgKiBcIjtcblx0XHRcdFx0cyArPSB2YWwuX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAoIXBhcmVuTGVzcykgcyArPSBcIilcIjtcblx0XHRyZXR1cm4gcztcblx0fVxufTtcbnZhciBDU1NNYXRoTmVnYXRlID0gY2xhc3MgX0NTU01hdGhOZWdhdGUgZXh0ZW5kcyBDU1NNYXRoVmFsdWUge1xuXHRfdmFsdWU7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl92YWx1ZSA9IHRvTnVtZXJpY1ZhbHVlKHZhbHVlKTtcblx0fVxuXHRnZXQgdmFsdWUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoTmVnYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoTmVnYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZTtcblx0fVxuXHRnZXQgb3BlcmF0b3IoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoTmVnYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoTmVnYXRlXCIpO1xuXHRcdHJldHVybiBcIm5lZ2F0ZVwiO1xuXHR9XG5cdHR5cGUoKSB7XG5cdFx0cmV0dXJuIHRoaXMudmFsdWUudHlwZSgpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE5lZ2F0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE5lZ2F0ZVwiKTtcblx0XHRsZXQgcyA9IFwiXCI7XG5cdFx0aWYgKHBhcmVuTGVzcykge30gZWxzZSBpZiAobmVzdGVkKSBzICs9IFwiKFwiO1xuXHRcdGVsc2UgcyArPSBcImNhbGMoXCI7XG5cdFx0cyArPSBcIi1cIjtcblx0XHRzICs9IHRoaXMudmFsdWUuX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdGlmICghcGFyZW5MZXNzKSBzICs9IFwiKVwiO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU01hdGhNaW4gPSBjbGFzcyBfQ1NTTWF0aE1pbiBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aE1pblwiLCBhcmdzKTtcblx0XHR0aGlzLnR5cGUoKTtcblx0fVxuXHRnZXQgdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE1pbikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE1pblwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNaW4pKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNaW5cIik7XG5cdFx0cmV0dXJuIFwibWluXCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gdGhpcy52YWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy52YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IG5leHQgPSBhZGRUeXBlcyhyZXN1bHQsIHRoaXMudmFsdWVzW2ldLnR5cGUoKSk7XG5cdFx0XHRpZiAoIW5leHQpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWluXCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNaW4pKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNaW5cIik7XG5cdFx0cmV0dXJuIGBtaW4oJHtBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAoKHZhbCkgPT4gdmFsLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKSkuam9pbihcIiwgXCIpfSlgO1xuXHR9XG59O1xudmFyIENTU01hdGhNYXggPSBjbGFzcyBfQ1NTTWF0aE1heCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aE1heFwiLCBhcmdzKTtcblx0XHR0aGlzLnR5cGUoKTtcblx0fVxuXHRnZXQgdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE1heCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE1heFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNYXgpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNYXhcIik7XG5cdFx0cmV0dXJuIFwibWF4XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gdGhpcy52YWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy52YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IG5leHQgPSBhZGRUeXBlcyhyZXN1bHQsIHRoaXMudmFsdWVzW2ldLnR5cGUoKSk7XG5cdFx0XHRpZiAoIW5leHQpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWF4XCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNYXgpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNYXhcIik7XG5cdFx0cmV0dXJuIGBtYXgoJHtBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAoKHZhbCkgPT4gdmFsLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKSkuam9pbihcIiwgXCIpfSlgO1xuXHR9XG59O1xudmFyIENTU01hdGhDbGFtcCA9IGNsYXNzIF9DU1NNYXRoQ2xhbXAgZXh0ZW5kcyBDU1NNYXRoVmFsdWUge1xuXHRfbG93ZXI7XG5cdF92YWx1ZTtcblx0X3VwcGVyO1xuXHRjb25zdHJ1Y3Rvcihsb3dlciwgdmFsdWUsIHVwcGVyKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl9sb3dlciA9IHRvTnVtZXJpY1ZhbHVlKGxvd2VyKTtcblx0XHR0aGlzLl92YWx1ZSA9IHRvTnVtZXJpY1ZhbHVlKHZhbHVlKTtcblx0XHR0aGlzLl91cHBlciA9IHRvTnVtZXJpY1ZhbHVlKHVwcGVyKTtcblx0XHRjb25zdCB0TCA9IHRoaXMuX2xvd2VyLnR5cGUoKTtcblx0XHRjb25zdCB0ViA9IHRoaXMuX3ZhbHVlLnR5cGUoKTtcblx0XHRjb25zdCB0VSA9IHRoaXMuX3VwcGVyLnR5cGUoKTtcblx0XHRjb25zdCB0TFYgPSBhZGRUeXBlcyh0TCwgdFYpO1xuXHRcdGlmICghdExWIHx8ICFhZGRUeXBlcyh0TFYsIHRVKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU01hdGhDbGFtcCBhcmd1bWVudHMgbXVzdCBiZSBvZiBjb21wYXRpYmxlIHR5cGVzXCIpO1xuXHR9XG5cdGdldCBsb3dlcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhDbGFtcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aENsYW1wXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sb3dlcjtcblx0fVxuXHRnZXQgdmFsdWUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoQ2xhbXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhDbGFtcFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWU7XG5cdH1cblx0Z2V0IHVwcGVyKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aENsYW1wKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoQ2xhbXBcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3VwcGVyO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhDbGFtcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aENsYW1wXCIpO1xuXHRcdHJldHVybiBcImNsYW1wXCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRyZXR1cm4gYWRkVHlwZXMoYWRkVHlwZXModGhpcy5sb3dlci50eXBlKCksIHRoaXMudmFsdWUudHlwZSgpKSwgdGhpcy51cHBlci50eXBlKCkpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aENsYW1wKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoQ2xhbXBcIik7XG5cdFx0cmV0dXJuIGBjbGFtcCgke3RoaXMubG93ZXIuX3NlcmlhbGl6ZSh0cnVlLCB0cnVlLCB2b2lkIDAsIHZvaWQgMCwgZmFsc2UpfSwgJHt0aGlzLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKX0sICR7dGhpcy51cHBlci5fc2VyaWFsaXplKHRydWUsIHRydWUsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSl9KWA7XG5cdH1cbn07XG52YXIgVG9rZW4gPSBjbGFzcyB7fTtcbnZhciBJZGVudFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIEZ1bmN0aW9uVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMudmFsdWUgPSB2YWx1ZTtcblx0fVxuXHR2YWx1ZTtcbn07XG52YXIgQXRLZXl3b3JkVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMudmFsdWUgPSB2YWx1ZTtcblx0fVxuXHR2YWx1ZTtcbn07XG52YXIgSGFzaFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB0eXBlID0gXCJ1bnJlc3RyaWN0ZWRcIikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHRcdHRoaXMudHlwZSA9IHR5cGU7XG5cdH1cblx0dmFsdWU7XG5cdHR5cGU7XG59O1xudmFyIFN0cmluZ1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIEJhZFN0cmluZ1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBVcmxUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHR9XG5cdHZhbHVlO1xufTtcbnZhciBCYWRVcmxUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgRGVsaW1Ub2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHR9XG5cdHZhbHVlO1xufTtcbnZhciBOdW1iZXJUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSwgdHlwZSA9IFwiaW50ZWdlclwiKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy50eXBlID0gdHlwZTtcblx0fVxuXHR2YWx1ZTtcblx0dHlwZTtcbn07XG52YXIgUGVyY2VudGFnZVRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIERpbWVuc2lvblRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB0eXBlLCB1bml0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy50eXBlID0gdHlwZTtcblx0XHR0aGlzLnVuaXQgPSB1bml0O1xuXHR9XG5cdHZhbHVlO1xuXHR0eXBlO1xuXHR1bml0O1xufTtcbnZhciBXaGl0ZXNwYWNlVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIENET1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBDRENUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgQ29sb25Ub2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgU2VtaWNvbG9uVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIENvbW1hVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIExlZnRTcXVhcmVCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIFJpZ2h0U3F1YXJlQnJhY2tldFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBMZWZ0UGFyZW50aGVzaXNUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgUmlnaHRQYXJlbnRoZXNpc1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBMZWZ0Q3VybHlCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIFJpZ2h0Q3VybHlCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIElucHV0U3RyZWFtID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihpbnB1dCkge1xuXHRcdHRoaXMuaW5wdXQgPSBpbnB1dDtcblx0fVxuXHRpbnB1dDtcblx0aW5kZXggPSAwO1xuXHRjb25zdW1lKCkge1xuXHRcdGNvbnN0IGNvZGVQb2ludCA9IHRoaXMuaW5wdXQuY29kZVBvaW50QXQodGhpcy5pbmRleCk7XG5cdFx0aWYgKHR5cGVvZiBjb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHRoaXMuaW5kZXggKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoY29kZVBvaW50KS5sZW5ndGg7XG5cdFx0cmV0dXJuIGNvZGVQb2ludDtcblx0fVxuXHRyZWNvbnN1bWUoY29kZVBvaW50KSB7XG5cdFx0aWYgKHR5cGVvZiBjb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHRoaXMuaW5kZXggLT0gU3RyaW5nLmZyb21Db2RlUG9pbnQoY29kZVBvaW50KS5sZW5ndGg7XG5cdH1cblx0cGVlaygpIHtcblx0XHRjb25zdCBjb2RlUG9pbnRzID0gW107XG5cdFx0bGV0IHBvc2l0aW9uID0gdGhpcy5pbmRleDtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IDMgJiYgcG9zaXRpb24gPCB0aGlzLmlucHV0Lmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0Q29kZVBvaW50ID0gdGhpcy5pbnB1dC5jb2RlUG9pbnRBdChwb3NpdGlvbik7XG5cdFx0XHRjb2RlUG9pbnRzLnB1c2gobmV4dENvZGVQb2ludCk7XG5cdFx0XHRpZiAodHlwZW9mIG5leHRDb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHBvc2l0aW9uICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KG5leHRDb2RlUG9pbnQpLmxlbmd0aDtcblx0XHRcdGVsc2UgYnJlYWs7XG5cdFx0fVxuXHRcdHJldHVybiBjb2RlUG9pbnRzO1xuXHR9XG59O1xuZnVuY3Rpb24gaXNOZXdsaW5lKGNvZGVQb2ludCkge1xuXHRyZXR1cm4gY29kZVBvaW50ID09PSAxMDtcbn1cbmZ1bmN0aW9uIGlzV2hpdGVzcGFjZShjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzTmV3bGluZShjb2RlUG9pbnQpIHx8IGNvZGVQb2ludCA9PT0gOSB8fCBjb2RlUG9pbnQgPT09IDMyO1xufVxuZnVuY3Rpb24gaXNEaWdpdChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIHR5cGVvZiBjb2RlUG9pbnQgPT09IFwibnVtYmVyXCIgJiYgY29kZVBvaW50ID49IDQ4ICYmIGNvZGVQb2ludCA8PSA1Nztcbn1cbmZ1bmN0aW9uIGlzSGV4RGlnaXQoY29kZVBvaW50KSB7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ICE9PSBcIm51bWJlclwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBpc0RpZ2l0KGNvZGVQb2ludCkgfHwgY29kZVBvaW50ID49IDY1ICYmIGNvZGVQb2ludCA8PSA3MCB8fCBjb2RlUG9pbnQgPj0gOTcgJiYgY29kZVBvaW50IDw9IDEwMjtcbn1cbmZ1bmN0aW9uIGlzVXBwZXJjYXNlTGV0dGVyKGNvZGVQb2ludCkge1xuXHRyZXR1cm4gdHlwZW9mIGNvZGVQb2ludCA9PT0gXCJudW1iZXJcIiAmJiBjb2RlUG9pbnQgPj0gNjUgJiYgY29kZVBvaW50IDw9IDkwO1xufVxuZnVuY3Rpb24gaXNMb3dlcmNhc2VMZXR0ZXIoY29kZVBvaW50KSB7XG5cdHJldHVybiB0eXBlb2YgY29kZVBvaW50ID09PSBcIm51bWJlclwiICYmIGNvZGVQb2ludCA+PSA5NyAmJiBjb2RlUG9pbnQgPD0gMTIyO1xufVxuZnVuY3Rpb24gaXNMZXR0ZXIoY29kZVBvaW50KSB7XG5cdHJldHVybiBpc1VwcGVyY2FzZUxldHRlcihjb2RlUG9pbnQpIHx8IGlzTG93ZXJjYXNlTGV0dGVyKGNvZGVQb2ludCk7XG59XG5mdW5jdGlvbiBub25BU0NJSUNvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIHR5cGVvZiBjb2RlUG9pbnQgPT09IFwibnVtYmVyXCIgJiYgY29kZVBvaW50ID49IDEyODtcbn1cbmZ1bmN0aW9uIGlzSWRlbnRTdGFydENvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzTGV0dGVyKGNvZGVQb2ludCkgfHwgbm9uQVNDSUlDb2RlUG9pbnQoY29kZVBvaW50KSB8fCBjb2RlUG9pbnQgPT09IDk1O1xufVxuZnVuY3Rpb24gaXNJZGVudENvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzSWRlbnRTdGFydENvZGVQb2ludChjb2RlUG9pbnQpIHx8IGlzRGlnaXQoY29kZVBvaW50KSB8fCBjb2RlUG9pbnQgPT09IDQ1O1xufVxuZnVuY3Rpb24gaXNOb25QcmludGFibGVDb2RlUG9pbnQoY29kZVBvaW50KSB7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ICE9PSBcIm51bWJlclwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBjb2RlUG9pbnQgPj0gMCAmJiBjb2RlUG9pbnQgPD0gOCB8fCBjb2RlUG9pbnQgPT09IDExIHx8IGNvZGVQb2ludCA+PSAxNCAmJiBjb2RlUG9pbnQgPD0gMzEgfHwgY29kZVBvaW50ID09PSAxMjc7XG59XG5mdW5jdGlvbiB2YWxpZEVzY2FwZShmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50KSB7XG5cdHJldHVybiBmaXJzdENvZGVQb2ludCA9PT0gOTIgJiYgIWlzTmV3bGluZShzZWNvbmRDb2RlUG9pbnQpO1xufVxuZnVuY3Rpb24gc3RhcnRzSWRlbnRTZXF1ZW5jZShmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50LCB0aGlyZENvZGVQb2ludCkge1xuXHRpZiAoZmlyc3RDb2RlUG9pbnQgPT09IDQ1KSByZXR1cm4gaXNJZGVudFN0YXJ0Q29kZVBvaW50KHNlY29uZENvZGVQb2ludCkgfHwgc2Vjb25kQ29kZVBvaW50ID09PSA0NSB8fCB2YWxpZEVzY2FwZShzZWNvbmRDb2RlUG9pbnQsIHRoaXJkQ29kZVBvaW50KTtcblx0ZWxzZSBpZiAoaXNJZGVudFN0YXJ0Q29kZVBvaW50KGZpcnN0Q29kZVBvaW50KSkgcmV0dXJuIHRydWU7XG5cdGVsc2UgaWYgKGZpcnN0Q29kZVBvaW50ID09PSA5MikgcmV0dXJuIHZhbGlkRXNjYXBlKGZpcnN0Q29kZVBvaW50LCBzZWNvbmRDb2RlUG9pbnQpO1xuXHRlbHNlIHJldHVybiBmYWxzZTtcbn1cbmZ1bmN0aW9uIHN0YXJ0c051bWJlcihmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50LCB0aGlyZENvZGVQb2ludCkge1xuXHRpZiAoZmlyc3RDb2RlUG9pbnQgPT09IDQzIHx8IGZpcnN0Q29kZVBvaW50ID09PSA0NSkgcmV0dXJuIGlzRGlnaXQoc2Vjb25kQ29kZVBvaW50KSB8fCBzZWNvbmRDb2RlUG9pbnQgPT09IDQ2ICYmIGlzRGlnaXQodGhpcmRDb2RlUG9pbnQpO1xuXHRlbHNlIGlmIChmaXJzdENvZGVQb2ludCA9PT0gNDYpIHJldHVybiBpc0RpZ2l0KHNlY29uZENvZGVQb2ludCk7XG5cdGVsc2UgcmV0dXJuIGlzRGlnaXQoZmlyc3RDb2RlUG9pbnQpO1xufVxuZnVuY3Rpb24gY29uc3VtZUVzY2FwZWRDb2RlUG9pbnQoaW5wdXQpIHtcblx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRpZiAoaXNIZXhEaWdpdChjb2RlUG9pbnQpKSB7XG5cdFx0Y29uc3QgZGlnaXRzID0gW2NvZGVQb2ludF07XG5cdFx0d2hpbGUgKGlzSGV4RGlnaXQoaW5wdXQucGVlaygpWzBdKSAmJiBkaWdpdHMubGVuZ3RoIDwgNikgZGlnaXRzLnB1c2goaW5wdXQuY29uc3VtZSgpKTtcblx0XHRpZiAoaXNXaGl0ZXNwYWNlKGlucHV0LnBlZWsoKVswXSkpIGlucHV0LmNvbnN1bWUoKTtcblx0XHRjb25zdCBoZXhTdHIgPSBTdHJpbmcuZnJvbUNvZGVQb2ludCguLi5kaWdpdHMpO1xuXHRcdGNvbnN0IG51bVZhbHVlID0gcGFyc2VJbnQoaGV4U3RyLCAxNik7XG5cdFx0aWYgKG51bVZhbHVlID09PSAwIHx8IG51bVZhbHVlID4gMTExNDExMSkgcmV0dXJuIDY1NTMzO1xuXHRcdGVsc2UgcmV0dXJuIG51bVZhbHVlO1xuXHR9IGVsc2UgaWYgKHR5cGVvZiBjb2RlUG9pbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiA2NTUzMztcblx0ZWxzZSByZXR1cm4gY29kZVBvaW50O1xufVxuZnVuY3Rpb24gY29uc3VtZVN0cmluZ1Rva2VuKGlucHV0LCBlbmRpbmdDb2RlUG9pbnQpIHtcblx0bGV0IHZhbHVlID0gXCJcIjtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGNvZGVQb2ludCA9PT0gZW5kaW5nQ29kZVBvaW50KSByZXR1cm4gbmV3IFN0cmluZ1Rva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gbmV3IFN0cmluZ1Rva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDEwKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiBuZXcgQmFkU3RyaW5nVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gOTIpIHtcblx0XHRcdGNvbnN0IG5leHRDb2RlUG9pbnQgPSBpbnB1dC5wZWVrKClbMF07XG5cdFx0XHRpZiAodHlwZW9mIG5leHRDb2RlUG9pbnQgPT09IFwidW5kZWZpbmVkXCIpIHt9IGVsc2UgaWYgKGlzTmV3bGluZShuZXh0Q29kZVBvaW50KSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdFx0ZWxzZSB2YWx1ZSArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCkpO1xuXHRcdH0gZWxzZSB2YWx1ZSArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpO1xuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCkge1xuXHRsZXQgcmVzdWx0ID0gXCJcIjtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGlzSWRlbnRDb2RlUG9pbnQoY29kZVBvaW50KSkgcmVzdWx0ICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCk7XG5cdFx0ZWxzZSBpZiAodmFsaWRFc2NhcGUoY29kZVBvaW50LCBpbnB1dC5wZWVrKClbMF0pKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJlc3VsdCArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCkpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lTnVtYmVyKGlucHV0KSB7XG5cdGxldCB0eXBlID0gXCJpbnRlZ2VyXCI7XG5cdGxldCByZXByID0gXCJcIjtcblx0Y29uc3QgbmV4dDEgPSBpbnB1dC5wZWVrKClbMF07XG5cdGlmIChuZXh0MSA9PT0gNDMgfHwgbmV4dDEgPT09IDQ1KSByZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSk7XG5cdHdoaWxlIChpc0RpZ2l0KGlucHV0LnBlZWsoKVswXSkpIHJlcHIgKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoaW5wdXQuY29uc3VtZSgpKTtcblx0Y29uc3QgcGVlazIgPSBpbnB1dC5wZWVrKCk7XG5cdGlmIChwZWVrMlswXSA9PT0gNDYgJiYgaXNEaWdpdChwZWVrMlsxXSkpIHtcblx0XHRyZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSwgaW5wdXQuY29uc3VtZSgpKTtcblx0XHR0eXBlID0gXCJudW1iZXJcIjtcblx0XHR3aGlsZSAoaXNEaWdpdChpbnB1dC5wZWVrKClbMF0pKSByZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSk7XG5cdH1cblx0Y29uc3QgcGVlazMgPSBpbnB1dC5wZWVrKCk7XG5cdGlmIChwZWVrM1swXSA9PT0gNjkgfHwgcGVlazNbMF0gPT09IDEwMSkge1xuXHRcdGlmICgocGVlazNbMV0gPT09IDQ1IHx8IHBlZWszWzFdID09PSA0MykgJiYgaXNEaWdpdChwZWVrM1syXSkpIHtcblx0XHRcdHJlcHIgKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoaW5wdXQuY29uc3VtZSgpLCBpbnB1dC5jb25zdW1lKCksIGlucHV0LmNvbnN1bWUoKSk7XG5cdFx0XHR0eXBlID0gXCJudW1iZXJcIjtcblx0XHR9IGVsc2UgaWYgKGlzRGlnaXQocGVlazNbMV0pKSB7XG5cdFx0XHRyZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSwgaW5wdXQuY29uc3VtZSgpKTtcblx0XHRcdHR5cGUgPSBcIm51bWJlclwiO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4ge1xuXHRcdHZhbHVlOiBwYXJzZUZsb2F0KHJlcHIpLFxuXHRcdHR5cGVcblx0fTtcbn1cbmZ1bmN0aW9uIGNvbnN1bWVOdW1lcmljVG9rZW4oaW5wdXQpIHtcblx0Y29uc3QgbnVtID0gY29uc3VtZU51bWJlcihpbnB1dCk7XG5cdGNvbnN0IHBlZWszID0gaW5wdXQucGVlaygpO1xuXHRpZiAoc3RhcnRzSWRlbnRTZXF1ZW5jZShwZWVrM1swXSwgcGVlazNbMV0sIHBlZWszWzJdKSkge1xuXHRcdGNvbnN0IHVuaXQgPSBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCk7XG5cdFx0cmV0dXJuIG5ldyBEaW1lbnNpb25Ub2tlbihudW0udmFsdWUsIG51bS50eXBlLCB1bml0KTtcblx0fSBlbHNlIGlmIChpbnB1dC5wZWVrKClbMF0gPT09IDM3KSB7XG5cdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdHJldHVybiBuZXcgUGVyY2VudGFnZVRva2VuKG51bS52YWx1ZSk7XG5cdH0gZWxzZSByZXR1cm4gbmV3IE51bWJlclRva2VuKG51bS52YWx1ZSwgbnVtLnR5cGUpO1xufVxuZnVuY3Rpb24gY29uc3VtZVJlbW5hbnRzT2ZCYWRVcmwoaW5wdXQpIHtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGNvZGVQb2ludCA9PT0gNDEgfHwgdHlwZW9mIGNvZGVQb2ludCA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHRcdGVsc2UgaWYgKHZhbGlkRXNjYXBlKGNvZGVQb2ludCwgaW5wdXQucGVlaygpWzBdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCk7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lVXJsVG9rZW4oaW5wdXQpIHtcblx0bGV0IHZhbHVlID0gXCJcIjtcblx0d2hpbGUgKGlzV2hpdGVzcGFjZShpbnB1dC5wZWVrKClbMF0pKSBpbnB1dC5jb25zdW1lKCk7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRcdGlmIChjb2RlUG9pbnQgPT09IDQxKSByZXR1cm4gbmV3IFVybFRva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gbmV3IFVybFRva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmIChpc1doaXRlc3BhY2UoY29kZVBvaW50KSkge1xuXHRcdFx0d2hpbGUgKGlzV2hpdGVzcGFjZShpbnB1dC5wZWVrKClbMF0pKSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCBuZXh0ID0gaW5wdXQucGVlaygpWzBdO1xuXHRcdFx0aWYgKG5leHQgPT09IDQxIHx8IHR5cGVvZiBuZXh0ID09PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBVcmxUb2tlbih2YWx1ZSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjb25zdW1lUmVtbmFudHNPZkJhZFVybChpbnB1dCk7XG5cdFx0XHRcdHJldHVybiBuZXcgQmFkVXJsVG9rZW4oKTtcblx0XHRcdH1cblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gMzQgfHwgY29kZVBvaW50ID09PSAzOSB8fCBjb2RlUG9pbnQgPT09IDQwIHx8IGlzTm9uUHJpbnRhYmxlQ29kZVBvaW50KGNvZGVQb2ludCkpIHtcblx0XHRcdGNvbnN1bWVSZW1uYW50c09mQmFkVXJsKGlucHV0KTtcblx0XHRcdHJldHVybiBuZXcgQmFkVXJsVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gOTIpIHtcblx0XHRcdGlmICh2YWxpZEVzY2FwZShjb2RlUG9pbnQsIGlucHV0LnBlZWsoKVswXSkpIHZhbHVlICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvbnN1bWVFc2NhcGVkQ29kZVBvaW50KGlucHV0KSk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0Y29uc3VtZVJlbW5hbnRzT2ZCYWRVcmwoaW5wdXQpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IEJhZFVybFRva2VuKCk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHZhbHVlICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCkge1xuXHRjb25zdCBzdHIgPSBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCk7XG5cdGlmIChzdHIudG9Mb3dlckNhc2UoKSA9PT0gXCJ1cmxcIiAmJiBpbnB1dC5wZWVrKClbMF0gPT09IDQwKSB7XG5cdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdHdoaWxlIChpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzBdKSAmJiBpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzFdKSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdGNvbnN0IG5leHQgPSBpbnB1dC5wZWVrKClbMF07XG5cdFx0Y29uc3QgbmV4dDIgPSBpbnB1dC5wZWVrKClbMV07XG5cdFx0aWYgKG5leHQgPT09IDM0IHx8IG5leHQgPT09IDM5IHx8IGlzV2hpdGVzcGFjZShuZXh0KSAmJiAobmV4dDIgPT09IDM0IHx8IG5leHQyID09PSAzOSkpIHJldHVybiBuZXcgRnVuY3Rpb25Ub2tlbihzdHIpO1xuXHRcdGVsc2UgcmV0dXJuIGNvbnN1bWVVcmxUb2tlbihpbnB1dCk7XG5cdH0gZWxzZSBpZiAoaW5wdXQucGVlaygpWzBdID09PSA0MCkge1xuXHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRyZXR1cm4gbmV3IEZ1bmN0aW9uVG9rZW4oc3RyKTtcblx0fSBlbHNlIHJldHVybiBuZXcgSWRlbnRUb2tlbihzdHIpO1xufVxuZnVuY3Rpb24gY29uc3VtZVRva2VuKGlucHV0KSB7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgcGVlayA9IGlucHV0LnBlZWsoKTtcblx0XHRpZiAocGVla1swXSA9PT0gNDcgJiYgcGVla1sxXSA9PT0gNDIpIHtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdHdoaWxlICh0cnVlKSB7XG5cdFx0XHRcdGNvbnN0IGMgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRcdGlmICh0eXBlb2YgYyA9PT0gXCJ1bmRlZmluZWRcIikgYnJlYWs7XG5cdFx0XHRcdGlmIChjID09PSA0MiAmJiBpbnB1dC5wZWVrKClbMF0gPT09IDQ3KSB7XG5cdFx0XHRcdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0YnJlYWs7XG5cdH1cblx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRjb25zdCBsb29rYWhlYWQgPSBpbnB1dC5wZWVrKCk7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdGlmIChpc1doaXRlc3BhY2UoY29kZVBvaW50KSkge1xuXHRcdHdoaWxlIChpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzBdKSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdHJldHVybiBuZXcgV2hpdGVzcGFjZVRva2VuKCk7XG5cdH0gZWxzZSBpZiAoY29kZVBvaW50ID09PSAzNCkgcmV0dXJuIGNvbnN1bWVTdHJpbmdUb2tlbihpbnB1dCwgY29kZVBvaW50KTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSAzNSkge1xuXHRcdGlmIChpc0lkZW50Q29kZVBvaW50KGxvb2thaGVhZFswXSkgfHwgdmFsaWRFc2NhcGUobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0pKSB7XG5cdFx0XHRsZXQgdHlwZSA9IFwidW5yZXN0cmljdGVkXCI7XG5cdFx0XHRpZiAoc3RhcnRzSWRlbnRTZXF1ZW5jZShsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkgdHlwZSA9IFwiaWRcIjtcblx0XHRcdHJldHVybiBuZXcgSGFzaFRva2VuKGNvbnN1bWVJZGVudFNlcXVlbmNlKGlucHV0KSwgdHlwZSk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDM5KSByZXR1cm4gY29uc3VtZVN0cmluZ1Rva2VuKGlucHV0LCBjb2RlUG9pbnQpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQwKSByZXR1cm4gbmV3IExlZnRQYXJlbnRoZXNpc1Rva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDEpIHJldHVybiBuZXcgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDMpIHtcblx0XHRpZiAoc3RhcnRzTnVtYmVyKGxvb2thaGVhZFswXSwgbG9va2FoZWFkWzFdLCBsb29rYWhlYWRbMl0pKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiBjb25zdW1lTnVtZXJpY1Rva2VuKGlucHV0KTtcblx0XHR9IGVsc2UgcmV0dXJuIG5ldyBEZWxpbVRva2VuKFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCkpO1xuXHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDQpIHJldHVybiBuZXcgQ29tbWFUb2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQ1KSB7XG5cdFx0aWYgKHN0YXJ0c051bWJlcihsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRyZXR1cm4gY29uc3VtZU51bWVyaWNUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIGlmIChsb29rYWhlYWRbMF0gPT09IDQ1ICYmIGxvb2thaGVhZFsxXSA9PT0gNjIpIHtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdHJldHVybiBuZXcgQ0RDVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKHN0YXJ0c0lkZW50U2VxdWVuY2UobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0sIGxvb2thaGVhZFsyXSkpIHtcblx0XHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdFx0cmV0dXJuIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQ2KSB7XG5cdFx0aWYgKHN0YXJ0c051bWJlcihsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRyZXR1cm4gY29uc3VtZU51bWVyaWNUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDU4KSByZXR1cm4gbmV3IENvbG9uVG9rZW4oKTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSA1OSkgcmV0dXJuIG5ldyBTZW1pY29sb25Ub2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDYwKSB7XG5cdFx0aWYgKGxvb2thaGVhZFswXSA9PT0gMzMgJiYgbG9va2FoZWFkWzFdID09PSA0NSAmJiBsb29rYWhlYWRbMl0gPT09IDQ1KSB7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gbmV3IENET1Rva2VuKCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDY0KSB7XG5cdFx0aWYgKHN0YXJ0c0lkZW50U2VxdWVuY2UobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0sIGxvb2thaGVhZFsyXSkpIHJldHVybiBuZXcgQXRLZXl3b3JkVG9rZW4oY29uc3VtZUlkZW50U2VxdWVuY2UoaW5wdXQpKTtcblx0XHRlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDkxKSByZXR1cm4gbmV3IExlZnRTcXVhcmVCcmFja2V0VG9rZW4oKTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSA5Mikge1xuXHRcdGlmICh2YWxpZEVzY2FwZShsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSkpIHtcblx0XHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdFx0cmV0dXJuIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDkzKSByZXR1cm4gbmV3IFJpZ2h0U3F1YXJlQnJhY2tldFRva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gMTIzKSByZXR1cm4gbmV3IExlZnRDdXJseUJyYWNrZXRUb2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDEyNSkgcmV0dXJuIG5ldyBSaWdodEN1cmx5QnJhY2tldFRva2VuKCk7XG5cdGVsc2UgaWYgKGlzRGlnaXQoY29kZVBvaW50KSkge1xuXHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdHJldHVybiBjb25zdW1lTnVtZXJpY1Rva2VuKGlucHV0KTtcblx0fSBlbHNlIGlmIChpc0lkZW50U3RhcnRDb2RlUG9pbnQoY29kZVBvaW50KSkge1xuXHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdHJldHVybiBjb25zdW1lSWRlbnRMaWtlVG9rZW4oaW5wdXQpO1xuXHR9IGVsc2UgcmV0dXJuIG5ldyBEZWxpbVRva2VuKFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCkpO1xufVxuZnVuY3Rpb24gdG9rZW5pemVTdHJpbmcoc3RyKSB7XG5cdGNvbnN0IGlucHV0ID0gbmV3IElucHV0U3RyZWFtKHN0cik7XG5cdGNvbnN0IHRva2VucyA9IFtdO1xuXHR3aGlsZSAodHJ1ZSkge1xuXHRcdGNvbnN0IHRva2VuID0gY29uc3VtZVRva2VuKGlucHV0KTtcblx0XHRpZiAodHlwZW9mIHRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gdG9rZW5zO1xuXHRcdGVsc2UgdG9rZW5zLnB1c2godG9rZW4pO1xuXHR9XG59XG52YXIgY2Fub25pY2FsVW5pdHMyID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcInB4XCIsXG5cdFwiZGVnXCIsXG5cdFwic1wiLFxuXHRcImh6XCIsXG5cdFwiZHBweFwiLFxuXHRcIm51bWJlclwiLFxuXHRcImZyXCJcbl0pO1xudmFyIGxpc3RWYWx1ZWRQcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcImJhY2tncm91bmQtYXR0YWNobWVudFwiLFxuXHRcImJhY2tncm91bmQtYmxlbmQtbW9kZVwiLFxuXHRcImJhY2tncm91bmQtY2xpcFwiLFxuXHRcImJhY2tncm91bmQtaW1hZ2VcIixcblx0XCJiYWNrZ3JvdW5kLW9yaWdpblwiLFxuXHRcImJhY2tncm91bmQtcG9zaXRpb25cIixcblx0XCJiYWNrZ3JvdW5kLXJlcGVhdFwiLFxuXHRcImJhY2tncm91bmQtc2l6ZVwiLFxuXHRcImJveC1zaGFkb3dcIixcblx0XCJ0ZXh0LXNoYWRvd1wiLFxuXHRcInRyYW5zaXRpb24tcHJvcGVydHlcIixcblx0XCJ0cmFuc2l0aW9uLWR1cmF0aW9uXCIsXG5cdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XCJ0cmFuc2l0aW9uLWRlbGF5XCIsXG5cdFwiYW5pbWF0aW9uLW5hbWVcIixcblx0XCJhbmltYXRpb24tZHVyYXRpb25cIixcblx0XCJhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uXCIsXG5cdFwiYW5pbWF0aW9uLWRlbGF5XCIsXG5cdFwiYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudFwiLFxuXHRcImFuaW1hdGlvbi1kaXJlY3Rpb25cIixcblx0XCJhbmltYXRpb24tZmlsbC1tb2RlXCIsXG5cdFwiYW5pbWF0aW9uLXBsYXktc3RhdGVcIixcblx0XCJmb250LWZhbWlseVwiLFxuXHRcImZvbnQtZmVhdHVyZS1zZXR0aW5nc1wiLFxuXHRcImZvbnQtdmFyaWF0aW9uLXNldHRpbmdzXCIsXG5cdFwibWFzay1jbGlwXCIsXG5cdFwibWFzay1jb21wb3NpdGVcIixcblx0XCJtYXNrLWltYWdlXCIsXG5cdFwibWFzay1tb2RlXCIsXG5cdFwibWFzay1vcmlnaW5cIixcblx0XCJtYXNrLXBvc2l0aW9uXCIsXG5cdFwibWFzay1yZXBlYXRcIixcblx0XCJtYXNrLXNpemVcIlxuXSk7XG5mdW5jdGlvbiBpc0Nhbm9uaWNhbCh1bml0KSB7XG5cdHJldHVybiBjYW5vbmljYWxVbml0czIuaGFzKHVuaXQudG9Mb3dlckNhc2UoKSk7XG59XG52YXIgZHVtbXlTdHlsZSA9IG51bGw7XG5mdW5jdGlvbiBnZXREdW1teVN0eWxlKCkge1xuXHRpZiAoIWR1bW15U3R5bGUpIHtcblx0XHRpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4ge1xuXHRcdFx0Y3NzVGV4dDogXCJcIixcblx0XHRcdGxlbmd0aDogMCxcblx0XHRcdHNldFByb3BlcnR5KCkge30sXG5cdFx0XHRnZXRQcm9wZXJ0eVZhbHVlKCkge1xuXHRcdFx0XHRyZXR1cm4gXCJcIjtcblx0XHRcdH0sXG5cdFx0XHRyZW1vdmVQcm9wZXJ0eSgpIHt9XG5cdFx0fTtcblx0XHRkdW1teVN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKS5zdHlsZTtcblx0fVxuXHRyZXR1cm4gZHVtbXlTdHlsZTtcbn1cbmZ1bmN0aW9uIGtlYmFiVG9DYW1lbChzdHIpIHtcblx0cmV0dXJuIHN0ci5yZXBsYWNlKC8tKFthLXpdKS9nLCAoZykgPT4gZ1sxXS50b1VwcGVyQ2FzZSgpKTtcbn1cbmZ1bmN0aW9uIGlzU3VwcG9ydGVkUHJvcGVydHkocHJvcGVydHkpIHtcblx0aWYgKHByb3BlcnR5LnN0YXJ0c1dpdGgoXCItLVwiKSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IGR1bW15ID0gZ2V0RHVtbXlTdHlsZSgpO1xuXHRjb25zdCBjYW1lbCA9IGtlYmFiVG9DYW1lbChwcm9wZXJ0eSk7XG5cdGNvbnN0IGNhbWVsTG93ZXIgPSBjYW1lbC5jaGFyQXQoMCkudG9Mb3dlckNhc2UoKSArIGNhbWVsLnNsaWNlKDEpO1xuXHRyZXR1cm4gY2FtZWwgaW4gZHVtbXkgfHwgY2FtZWxMb3dlciBpbiBkdW1teTtcbn1cbmZ1bmN0aW9uIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcGVydHkpIHtcblx0aWYgKHByb3BlcnR5LnN0YXJ0c1dpdGgoXCItLVwiKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBwcm9wTG93ZXIgPSBwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpO1xuXHRpZiAocHJvcExvd2VyID09PSBcImFsbFwiKSByZXR1cm4gdHJ1ZTtcblx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgZHVtbXkgPSBnZXREdW1teVN0eWxlKCk7XG5cdGR1bW15LmNzc1RleHQgPSBcIlwiO1xuXHRkdW1teS5zZXRQcm9wZXJ0eShwcm9wTG93ZXIsIFwiaW5oZXJpdFwiKTtcblx0cmV0dXJuIGR1bW15Lmxlbmd0aCA+IDE7XG59XG5mdW5jdGlvbiBncm91cEJ5KGl0ZW1zLCBrZXkpIHtcblx0cmV0dXJuIGl0ZW1zLnJlZHVjZSgoZ3JvdXBzLCBpdGVtKSA9PiB7XG5cdFx0Y29uc3QgZ3JvdXBLZXkgPSBpdGVtW2tleV07XG5cdFx0aWYgKGdyb3Vwcy5oYXMoZ3JvdXBLZXkpKSBncm91cHMuZ2V0KGdyb3VwS2V5KS5wdXNoKGl0ZW0pO1xuXHRcdGVsc2UgZ3JvdXBzLnNldChncm91cEtleSwgW2l0ZW1dKTtcblx0XHRyZXR1cm4gZ3JvdXBzO1xuXHR9LCAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcbn1cbmZ1bmN0aW9uIHBhcnRpdGlvbihpdGVtcywgY2FsbGJhY2tGbikge1xuXHRjb25zdCBwYXJ0QSA9IFtdO1xuXHRjb25zdCBwYXJ0QiA9IFtdO1xuXHRmb3IgKGNvbnN0IGl0ZW0gb2YgaXRlbXMpIGlmIChjYWxsYmFja0ZuKGl0ZW0pKSBwYXJ0QS5wdXNoKGl0ZW0pO1xuXHRlbHNlIHBhcnRCLnB1c2goaXRlbSk7XG5cdHJldHVybiBbcGFydEEsIHBhcnRCXTtcbn1cbmZ1bmN0aW9uIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdCwgaW5mbyA9IHt9KSB7XG5cdGZ1bmN0aW9uIHNpbXBsaWZ5TnVtZXJpY0FycmF5KHZhbHVlcykge1xuXHRcdHJldHVybiBBcnJheS5mcm9tKHZhbHVlcykubWFwKCh2YWx1ZSkgPT4gc2ltcGxpZnlDYWxjdWxhdGlvbih2YWx1ZSwgaW5mbykpO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEpIHtcblx0XHRpZiAocm9vdC51bml0ID09PSBcInBlcmNlbnRcIiAmJiBpbmZvLnBlcmNlbnRhZ2VSZWZlcmVuY2UpIHtcblx0XHRcdGNvbnN0IHJlc29sdmVkVmFsdWUgPSByb290LnZhbHVlIC8gMTAwICogaW5mby5wZXJjZW50YWdlUmVmZXJlbmNlLnZhbHVlO1xuXHRcdFx0Y29uc3QgcmVzb2x2ZWRVbml0ID0gaW5mby5wZXJjZW50YWdlUmVmZXJlbmNlLnVuaXQ7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHJlc29sdmVkVmFsdWUsIHJlc29sdmVkVW5pdCk7XG5cdFx0fVxuXHRcdGlmIChyb290IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgcm9vdC51bml0ID09PSBcImVtXCIgJiYgaW5mby5mb250U2l6ZSkgcm9vdCA9IG5ldyBDU1NVbml0VmFsdWUkMShyb290LnZhbHVlICogaW5mby5mb250U2l6ZS52YWx1ZSwgaW5mby5mb250U2l6ZS51bml0KTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkge1xuXHRcdGlmIChyb290LnZhbHVlID09PSBcImVcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLkUsIFwibnVtYmVyXCIpO1xuXHRcdGVsc2UgaWYgKHJvb3QudmFsdWUgPT09IFwicGlcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLlBJLCBcIm51bWJlclwiKTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAoIXJvb3Qub3BlcmF0b3IpIHJldHVybiByb290O1xuXHRzd2l0Y2ggKHJvb3Qub3BlcmF0b3IpIHtcblx0XHRjYXNlIFwic3VtXCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhTdW0oLi4uc2ltcGxpZnlOdW1lcmljQXJyYXkocm9vdC52YWx1ZXMpKTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgXCJwcm9kdWN0XCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhQcm9kdWN0KC4uLnNpbXBsaWZ5TnVtZXJpY0FycmF5KHJvb3QudmFsdWVzKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwibmVnYXRlXCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhOZWdhdGUoc2ltcGxpZnlDYWxjdWxhdGlvbihyb290LnZhbHVlLCBpbmZvKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwiY2xhbXBcIjpcblx0XHRcdHJvb3QgPSBuZXcgQ1NTTWF0aENsYW1wKHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC5sb3dlciwgaW5mbyksIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC52YWx1ZSwgaW5mbyksIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC51cHBlciwgaW5mbykpO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSBcImludmVydFwiOlxuXHRcdFx0cm9vdCA9IG5ldyBDU1NNYXRoSW52ZXJ0KHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC52YWx1ZSwgaW5mbykpO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSBcIm1pblwiOlxuXHRcdFx0cm9vdCA9IG5ldyBDU1NNYXRoTWluKC4uLnNpbXBsaWZ5TnVtZXJpY0FycmF5KHJvb3QudmFsdWVzKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwibWF4XCI6IHJvb3QgPSBuZXcgQ1NTTWF0aE1heCguLi5zaW1wbGlmeU51bWVyaWNBcnJheShyb290LnZhbHVlcykpO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE1pbiB8fCByb290IGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGNoaWxkcmVuID0gQXJyYXkuZnJvbShyb290LnZhbHVlcyk7XG5cdFx0aWYgKGNoaWxkcmVuLmV2ZXJ5KChjaGlsZCkgPT4gY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBjaGlsZC51bml0ICE9PSBcInBlcmNlbnRcIiAmJiBpc0Nhbm9uaWNhbChjaGlsZC51bml0KSAmJiBjaGlsZC51bml0ID09PSBjaGlsZHJlblswXS51bml0KSkge1xuXHRcdFx0Y29uc3Qgb3AgPSByb290Lm9wZXJhdG9yO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoW29wXSguLi5jaGlsZHJlbi5tYXAoKGMpID0+IGMudmFsdWUpKSwgY2hpbGRyZW5bMF0udW5pdCk7XG5cdFx0fVxuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE1pbiB8fCByb290IGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGNoaWxkcmVuID0gQXJyYXkuZnJvbShyb290LnZhbHVlcyk7XG5cdFx0Y29uc3QgW251bWVyaWMsIHJlc3RdID0gcGFydGl0aW9uKGNoaWxkcmVuLCAoY2hpbGQpID0+IGNoaWxkIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgY2hpbGQudW5pdCAhPT0gXCJwZXJjZW50XCIpO1xuXHRcdGNvbnN0IHVuaXRHcm91cHMyID0gQXJyYXkuZnJvbShncm91cEJ5KG51bWVyaWMsIFwidW5pdFwiKS52YWx1ZXMoKSk7XG5cdFx0aWYgKHVuaXRHcm91cHMyLnNvbWUoKGdyb3VwKSA9PiBncm91cC5sZW5ndGggPiAwKSkge1xuXHRcdFx0Y29uc3Qgb3AgPSByb290Lm9wZXJhdG9yO1xuXHRcdFx0Y29uc3QgY29tYmluZWRHcm91cHMgPSB1bml0R3JvdXBzMi5tYXAoKGdyb3VwKSA9PiB7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoTWF0aFtvcF0oLi4uZ3JvdXAubWFwKCh7IHZhbHVlIH0pID0+IHZhbHVlKSksIGdyb3VwWzBdLnVuaXQpO1xuXHRcdFx0fSk7XG5cdFx0XHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU01hdGhNaW4pIHJvb3QgPSBuZXcgQ1NTTWF0aE1pbiguLi5jb21iaW5lZEdyb3VwcywgLi4ucmVzdCk7XG5cdFx0XHRlbHNlIHJvb3QgPSBuZXcgQ1NTTWF0aE1heCguLi5jb21iaW5lZEdyb3VwcywgLi4ucmVzdCk7XG5cdFx0fVxuXHRcdGlmIChjaGlsZHJlbi5sZW5ndGggPT09IDEpIHJldHVybiBjaGlsZHJlblswXTtcblx0XHRlbHNlIHJldHVybiByb290O1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZSkge1xuXHRcdGlmIChyb290LnZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZSkgcmV0dXJuIHJvb3QudmFsdWUudmFsdWU7XG5cdFx0ZWxzZSByZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQpIHtcblx0XHRpZiAocm9vdC52YWx1ZSBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQpIHJldHVybiByb290LnZhbHVlLnZhbHVlO1xuXHRcdGVsc2UgcmV0dXJuIHJvb3Q7XG5cdH1cblx0aWYgKHJvb3QgaW5zdGFuY2VvZiBDU1NNYXRoU3VtKSB7XG5cdFx0bGV0IHN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyID0gZnVuY3Rpb24odmFsdWVzKSB7XG5cdFx0XHRjb25zdCBudW1lcmljVmFsdWVzID0gdmFsdWVzLmZpbHRlcigoYykgPT4gYyBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKTtcblx0XHRcdGNvbnN0IG5vbk51bWVyaWNWYWx1ZXMgPSB2YWx1ZXMuZmlsdGVyKChjKSA9PiAhKGMgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkpO1xuXHRcdFx0Y29uc3QgZ3JvdXBzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdGZvciAoY29uc3QgdmFsIG9mIG51bWVyaWNWYWx1ZXMpIHtcblx0XHRcdFx0Y29uc3Qga2V5ID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHModmFsLnVuaXQpIHx8IHZhbC51bml0O1xuXHRcdFx0XHRpZiAoZ3JvdXBzLmhhcyhrZXkpKSBncm91cHMuZ2V0KGtleSkucHVzaCh2YWwpO1xuXHRcdFx0XHRlbHNlIGdyb3Vwcy5zZXQoa2V5LCBbdmFsXSk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBzdW1tZWROdW1lcmljVmFsdWVzID0gW107XG5cdFx0XHRmb3IgKGNvbnN0IFtrZXksIGdyb3VwVmFsdWVzXSBvZiBncm91cHMuZW50cmllcygpKSBpZiAodHlwZW9mIGtleSA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRjb25zdCBzdW0gPSBncm91cFZhbHVlcy5yZWR1Y2UoKGEsIHsgdmFsdWUgfSkgPT4gYSArIHZhbHVlLCAwKTtcblx0XHRcdFx0c3VtbWVkTnVtZXJpY1ZhbHVlcy5wdXNoKG5ldyBDU1NVbml0VmFsdWUkMShzdW0sIGtleSkpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gZ3JvdXBWYWx1ZXNbMF0udW5pdDtcblx0XHRcdFx0aWYgKGdyb3VwVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2LnVuaXQgPT09IGZpcnN0VW5pdCkpIHtcblx0XHRcdFx0XHRjb25zdCBzdW0gPSBncm91cFZhbHVlcy5yZWR1Y2UoKGEsIHsgdmFsdWUgfSkgPT4gYSArIHZhbHVlLCAwKTtcblx0XHRcdFx0XHRzdW1tZWROdW1lcmljVmFsdWVzLnB1c2gobmV3IENTU1VuaXRWYWx1ZSQxKHN1bSwgZmlyc3RVbml0KSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0Y29uc3QgY2Fub25pY2FsVW5pdCA9IGtleS5jYW5vbmljYWxVbml0O1xuXHRcdFx0XHRcdGNvbnN0IHN1bSA9IGdyb3VwVmFsdWVzLnJlZHVjZSgoYSwgdikgPT4ge1xuXHRcdFx0XHRcdFx0Y29uc3QgY29udmVydGVkID0gY29udmVydENTU1VuaXRWYWx1ZSh2LCBjYW5vbmljYWxVbml0KTtcblx0XHRcdFx0XHRcdHJldHVybiBhICsgKGNvbnZlcnRlZCA/IGNvbnZlcnRlZC52YWx1ZSA6IHYudmFsdWUpO1xuXHRcdFx0XHRcdH0sIDApO1xuXHRcdFx0XHRcdHN1bW1lZE51bWVyaWNWYWx1ZXMucHVzaChuZXcgQ1NTVW5pdFZhbHVlJDEoc3VtLCBjYW5vbmljYWxVbml0KSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBbLi4ubm9uTnVtZXJpY1ZhbHVlcywgLi4uc3VtbWVkTnVtZXJpY1ZhbHVlc107XG5cdFx0fTtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHRmb3IgKGNvbnN0IHZhbHVlIG9mIHJvb3QudmFsdWVzKSBpZiAodmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoU3VtKSBjaGlsZHJlbi5wdXNoKC4uLnZhbHVlLnZhbHVlcyk7XG5cdFx0ZWxzZSBjaGlsZHJlbi5wdXNoKHZhbHVlKTtcblx0XHRjaGlsZHJlbiA9IHN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyKGNoaWxkcmVuKTtcblx0XHRpZiAoY2hpbGRyZW4ubGVuZ3RoID09PSAxKSByZXR1cm4gY2hpbGRyZW5bMF07XG5cdFx0ZWxzZSByZXR1cm4gbmV3IENTU01hdGhTdW0oLi4uY2hpbGRyZW4pO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aFByb2R1Y3QpIHtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHRmb3IgKGNvbnN0IHZhbHVlIG9mIHJvb3QudmFsdWVzKSBpZiAodmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoUHJvZHVjdCkgY2hpbGRyZW4ucHVzaCguLi52YWx1ZS52YWx1ZXMpO1xuXHRcdGVsc2UgY2hpbGRyZW4ucHVzaCh2YWx1ZSk7XG5cdFx0Y29uc3QgW251bWJlcnMsIHJlc3RdID0gcGFydGl0aW9uKGNoaWxkcmVuLCAoY2hpbGQpID0+IGNoaWxkIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgY2hpbGQudW5pdCA9PT0gXCJudW1iZXJcIik7XG5cdFx0aWYgKG51bWJlcnMubGVuZ3RoID4gMSkgY2hpbGRyZW4gPSBbbmV3IENTU1VuaXRWYWx1ZSQxKG51bWJlcnMucmVkdWNlKChhLCBpdGVtKSA9PiBhICogaXRlbS52YWx1ZSwgMSksIFwibnVtYmVyXCIpLCAuLi5yZXN0XTtcblx0XHRpZiAoY2hpbGRyZW4ubGVuZ3RoID09PSAyKSB7XG5cdFx0XHRsZXQgbnVtZXJpYztcblx0XHRcdGxldCBzdW07XG5cdFx0XHRmb3IgKGNvbnN0IGNoaWxkIG9mIGNoaWxkcmVuKSBpZiAoY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBjaGlsZC51bml0ID09PSBcIm51bWJlclwiKSBudW1lcmljID0gY2hpbGQ7XG5cdFx0XHRlbHNlIGlmIChjaGlsZCBpbnN0YW5jZW9mIENTU01hdGhTdW0gJiYgQXJyYXkuZnJvbShjaGlsZC52YWx1ZXMpLmV2ZXJ5KChjKSA9PiBjIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEpKSBzdW0gPSBjaGlsZDtcblx0XHRcdGlmIChudW1lcmljICYmIHN1bSkgcmV0dXJuIG5ldyBDU1NNYXRoU3VtKC4uLkFycmF5LmZyb20oc3VtLnZhbHVlcykubWFwKCh2YWx1ZSkgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbHVlLnZhbHVlICogbnVtZXJpYy52YWx1ZSwgdmFsdWUudW5pdCkpKTtcblx0XHR9XG5cdFx0aWYgKGNoaWxkcmVuLmV2ZXJ5KChjaGlsZCkgPT4gY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBpc0Nhbm9uaWNhbChjaGlsZC51bml0KSB8fCBjaGlsZCBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQgJiYgY2hpbGQudmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBpc0Nhbm9uaWNhbChjaGlsZC52YWx1ZS51bml0KSkpIHRyeSB7XG5cdFx0XHRjb25zdCBzdW0gPSBuZXcgQ1NTTWF0aFByb2R1Y3QoLi4uY2hpbGRyZW4pLnRvU3VtKCk7XG5cdFx0XHRpZiAoc3VtICYmIHN1bS52YWx1ZXMubGVuZ3RoID09PSAxKSByZXR1cm4gc3VtLnZhbHVlc1swXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRpZiAoIShlIGluc3RhbmNlb2YgVHlwZUVycm9yKSkgdGhyb3cgZTtcblx0XHR9XG5cdFx0cmV0dXJuIG5ldyBDU1NNYXRoUHJvZHVjdCguLi5jaGlsZHJlbik7XG5cdH1cblx0cmV0dXJuIHJvb3Q7XG59XG5mdW5jdGlvbiBwcm9kdWN0T2ZUd29Vbml0TWFwcyh1bml0czEsIHVuaXRzMikge1xuXHRjb25zdCByZXN1bHQgPSB7IC4uLnVuaXRzMSB9O1xuXHRmb3IgKGNvbnN0IHVuaXQgb2YgT2JqZWN0LmtleXModW5pdHMyKSkge1xuXHRcdGNvbnN0IHZhbDIgPSB1bml0czJbdW5pdF07XG5cdFx0aWYgKHZhbDIgIT09IHZvaWQgMCkge1xuXHRcdFx0Y29uc3QgdmFsMSA9IHJlc3VsdFt1bml0XTtcblx0XHRcdGlmICh2YWwxICE9PSB2b2lkIDApIHtcblx0XHRcdFx0Y29uc3Qgc3VtID0gdmFsMSArIHZhbDI7XG5cdFx0XHRcdGlmIChzdW0gPT09IDApIGRlbGV0ZSByZXN1bHRbdW5pdF07XG5cdFx0XHRcdGVsc2UgcmVzdWx0W3VuaXRdID0gc3VtO1xuXHRcdFx0fSBlbHNlIGlmICh2YWwyICE9PSAwKSByZXN1bHRbdW5pdF0gPSB2YWwyO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gdW5pdE1hcHNFcXVhbChtMSwgbTIpIHtcblx0Y29uc3Qga2V5czEgPSBPYmplY3Qua2V5cyhtMSk7XG5cdGNvbnN0IGtleXMyID0gT2JqZWN0LmtleXMobTIpO1xuXHRpZiAoa2V5czEubGVuZ3RoICE9PSBrZXlzMi5sZW5ndGgpIHJldHVybiBmYWxzZTtcblx0Zm9yIChjb25zdCBrIG9mIGtleXMxKSBpZiAobTFba10gIT09IG0yW2tdKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiB0cnVlO1xufVxuZnVuY3Rpb24gbXVsdGlwbHlUeXBlczIodDEsIHQyKSB7XG5cdGNvbnN0IHJlc3VsdCA9IGNyZWF0ZUVtcHR5VHlwZSgpO1xuXHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhyZXN1bHQpKSB7XG5cdFx0aWYgKGtleSA9PT0gXCJwZXJjZW50SGludFwiKSBjb250aW51ZTtcblx0XHRyZXN1bHRba2V5XSA9ICh0MVtrZXldIHx8IDApICsgKHQyW2tleV0gfHwgMCk7XG5cdH1cblx0Y29uc3QgaDEgPSB0MS5wZXJjZW50SGludDtcblx0Y29uc3QgaDIgPSB0Mi5wZXJjZW50SGludDtcblx0aWYgKGgxICYmIGgyICYmIGgxICE9PSBoMikgcmV0dXJuIG51bGw7XG5cdHJlc3VsdC5wZXJjZW50SGludCA9IGgxIHx8IGgyO1xuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gY3JlYXRlVHlwZUZyb21Vbml0TWFwKHVuaXRNYXApIHtcblx0bGV0IHJlc3VsdCA9IGNyZWF0ZUVtcHR5VHlwZSgpO1xuXHRmb3IgKGNvbnN0IFt1bml0LCBwb3dlcl0gb2YgT2JqZWN0LmVudHJpZXModW5pdE1hcCkpIHtcblx0XHRjb25zdCByYXdUeXBlID0gY3JlYXRlQVR5cGUodW5pdCk7XG5cdFx0aWYgKHJhd1R5cGUgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdGNvbnN0IHR5cGUgPSBjcmVhdGVFbXB0eVR5cGUoKTtcblx0XHRmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhyYXdUeXBlKSkgdHlwZVtrXSA9IHYgKiBwb3dlcjtcblx0XHRjb25zdCBtdWx0aXBsaWVkID0gbXVsdGlwbHlUeXBlczIocmVzdWx0LCB0eXBlKTtcblx0XHRpZiAobXVsdGlwbGllZCA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cdFx0cmVzdWx0ID0gbXVsdGlwbGllZDtcblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlKSB7XG5cdGlmIChjc3NOdW1lcmljVmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkge1xuXHRcdGxldCB7IHVuaXQsIHZhbHVlIH0gPSBjc3NOdW1lcmljVmFsdWU7XG5cdFx0Y29uc3QgY29tcGF0aWJsZVVuaXRzID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHModW5pdCk7XG5cdFx0aWYgKGNvbXBhdGlibGVVbml0cyAmJiB1bml0ICE9PSBjb21wYXRpYmxlVW5pdHMuY2Fub25pY2FsVW5pdCkge1xuXHRcdFx0dmFsdWUgKj0gY29tcGF0aWJsZVVuaXRzLnJhdGlvc1t1bml0XTtcblx0XHRcdHVuaXQgPSBjb21wYXRpYmxlVW5pdHMuY2Fub25pY2FsVW5pdDtcblx0XHR9XG5cdFx0aWYgKHVuaXQgPT09IFwibnVtYmVyXCIpIHJldHVybiBbW3ZhbHVlLCB7fV1dO1xuXHRcdGVsc2UgcmV0dXJuIFtbdmFsdWUsIHsgW3VuaXRdOiAxIH1dXTtcblx0fSBlbHNlIGlmIChjc3NOdW1lcmljVmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoSW52ZXJ0KSB7XG5cdFx0Y29uc3QgdmFsdWVzID0gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlLnZhbHVlKTtcblx0XHRpZiAodmFsdWVzID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRpZiAodmFsdWVzLmxlbmd0aCA+IDEpIHJldHVybiBudWxsO1xuXHRcdGNvbnN0IGl0ZW0gPSB2YWx1ZXNbMF07XG5cdFx0Y29uc3QgdGVtcFVuaW9uTWFwID0ge307XG5cdFx0Zm9yIChjb25zdCBbdW5pdCwgcG93ZXJdIG9mIE9iamVjdC5lbnRyaWVzKGl0ZW1bMV0pKSB0ZW1wVW5pb25NYXBbdW5pdF0gPSAtMSAqIHBvd2VyO1xuXHRcdHZhbHVlc1swXSA9IFsxIC8gaXRlbVswXSwgdGVtcFVuaW9uTWFwXTtcblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhQcm9kdWN0KSB7XG5cdFx0bGV0IHZhbHVlcyA9IFtbMSwge31dXTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2YgY3NzTnVtZXJpY1ZhbHVlLnZhbHVlcykge1xuXHRcdFx0Y29uc3QgbmV3VmFsdWVzID0gY3JlYXRlU3VtVmFsdWUoaXRlbSk7XG5cdFx0XHRjb25zdCB0ZW1wID0gW107XG5cdFx0XHRpZiAobmV3VmFsdWVzID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdGZvciAoY29uc3QgaXRlbTEgb2YgdmFsdWVzKSBmb3IgKGNvbnN0IGl0ZW0yIG9mIG5ld1ZhbHVlcykgdGVtcC5wdXNoKFtpdGVtMVswXSAqIGl0ZW0yWzBdLCBwcm9kdWN0T2ZUd29Vbml0TWFwcyhpdGVtMVsxXSwgaXRlbTJbMV0pXSk7XG5cdFx0XHR2YWx1ZXMgPSB0ZW1wO1xuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhTdW0pIHtcblx0XHRjb25zdCB2YWx1ZXMgPSBbXTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2YgY3NzTnVtZXJpY1ZhbHVlLnZhbHVlcykge1xuXHRcdFx0Y29uc3QgdmFsID0gY3JlYXRlU3VtVmFsdWUoaXRlbSk7XG5cdFx0XHRpZiAodmFsID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdGZvciAoY29uc3Qgc3VidmFsdWUgb2YgdmFsKSB7XG5cdFx0XHRcdGNvbnN0IGV4aXN0aW5nID0gdmFsdWVzLmZpbmQoKHYpID0+IHVuaXRNYXBzRXF1YWwodlsxXSwgc3VidmFsdWVbMV0pKTtcblx0XHRcdFx0aWYgKGV4aXN0aW5nKSBleGlzdGluZ1swXSArPSBzdWJ2YWx1ZVswXTtcblx0XHRcdFx0ZWxzZSB2YWx1ZXMucHVzaChbc3VidmFsdWVbMF0sIHsgLi4uc3VidmFsdWVbMV0gfV0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAodmFsdWVzLmxlbmd0aCA+IDApIHtcblx0XHRcdGxldCBzdW1UeXBlID0gY3JlYXRlVHlwZUZyb21Vbml0TWFwKHZhbHVlc1swXVsxXSk7XG5cdFx0XHRpZiAoc3VtVHlwZSA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cdFx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRjb25zdCBuZXh0VHlwZSA9IGNyZWF0ZVR5cGVGcm9tVW5pdE1hcCh2YWx1ZXNbaV1bMV0pO1xuXHRcdFx0XHRpZiAobmV4dFR5cGUgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdFx0XHRjb25zdCBhZGRlZCA9IGFkZFR5cGVzKHN1bVR5cGUsIG5leHRUeXBlKTtcblx0XHRcdFx0aWYgKGFkZGVkID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdFx0c3VtVHlwZSA9IGFkZGVkO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhOZWdhdGUpIHtcblx0XHRjb25zdCB2YWx1ZXMgPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUudmFsdWUpO1xuXHRcdGlmICh2YWx1ZXMgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdGZvciAoY29uc3QgaXRlbSBvZiB2YWx1ZXMpIGl0ZW1bMF0gPSAtaXRlbVswXTtcblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhNaW4gfHwgY3NzTnVtZXJpY1ZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGlzTWluID0gY3NzTnVtZXJpY1ZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE1pbjtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0Zm9yIChjb25zdCBpdGVtIG9mIGNzc051bWVyaWNWYWx1ZS52YWx1ZXMpIHtcblx0XHRcdGNvbnN0IHZhbCA9IGNyZWF0ZVN1bVZhbHVlKGl0ZW0pO1xuXHRcdFx0aWYgKHZhbCA9PT0gbnVsbCB8fCB2YWwubGVuZ3RoID4gMSkgcmV0dXJuIG51bGw7XG5cdFx0XHRhcmdzLnB1c2godmFsKTtcblx0XHR9XG5cdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcblx0XHRjb25zdCBmaXJzdFVuaXRNYXAgPSBhcmdzWzBdWzBdWzFdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYXJncy5sZW5ndGg7IGkrKykgaWYgKCF1bml0TWFwc0VxdWFsKGZpcnN0VW5pdE1hcCwgYXJnc1tpXVswXVsxXSkpIHJldHVybiBudWxsO1xuXHRcdGxldCB0YXJnZXRBcmcgPSBhcmdzWzBdWzBdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYXJncy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgY3VycmVudCA9IGFyZ3NbaV1bMF07XG5cdFx0XHRpZiAoaXNNaW4pIHtcblx0XHRcdFx0aWYgKGN1cnJlbnRbMF0gPCB0YXJnZXRBcmdbMF0pIHRhcmdldEFyZyA9IGN1cnJlbnQ7XG5cdFx0XHR9IGVsc2UgaWYgKGN1cnJlbnRbMF0gPiB0YXJnZXRBcmdbMF0pIHRhcmdldEFyZyA9IGN1cnJlbnQ7XG5cdFx0fVxuXHRcdHJldHVybiBbW3RhcmdldEFyZ1swXSwgeyAuLi50YXJnZXRBcmdbMV0gfV1dO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhDbGFtcCkge1xuXHRcdGNvbnN0IGxvd2VyU3VtID0gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlLmxvd2VyKTtcblx0XHRjb25zdCB2YWx1ZVN1bSA9IGNyZWF0ZVN1bVZhbHVlKGNzc051bWVyaWNWYWx1ZS52YWx1ZSk7XG5cdFx0Y29uc3QgdXBwZXJTdW0gPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUudXBwZXIpO1xuXHRcdGlmIChsb3dlclN1bSA9PT0gbnVsbCB8fCBsb3dlclN1bS5sZW5ndGggPiAxIHx8IHZhbHVlU3VtID09PSBudWxsIHx8IHZhbHVlU3VtLmxlbmd0aCA+IDEgfHwgdXBwZXJTdW0gPT09IG51bGwgfHwgdXBwZXJTdW0ubGVuZ3RoID4gMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3QgbG93ZXJWYWwgPSBsb3dlclN1bVswXTtcblx0XHRjb25zdCB2YWx1ZVZhbCA9IHZhbHVlU3VtWzBdO1xuXHRcdGNvbnN0IHVwcGVyVmFsID0gdXBwZXJTdW1bMF07XG5cdFx0aWYgKCF1bml0TWFwc0VxdWFsKGxvd2VyVmFsWzFdLCB2YWx1ZVZhbFsxXSkgfHwgIXVuaXRNYXBzRXF1YWwodmFsdWVWYWxbMV0sIHVwcGVyVmFsWzFdKSkgcmV0dXJuIG51bGw7XG5cdFx0cmV0dXJuIFtbTWF0aC5tYXgobG93ZXJWYWxbMF0sIE1hdGgubWluKHZhbHVlVmFsWzBdLCB1cHBlclZhbFswXSkpLCB7IC4uLnZhbHVlVmFsWzFdIH1dXTtcblx0fSBlbHNlIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gdG8oY3NzTnVtZXJpY1ZhbHVlLCB1bml0KSB7XG5cdGlmIChjcmVhdGVBVHlwZSh1bml0KSA9PT0gbnVsbCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIlRoZSBzdHJpbmcgZGlkIG5vdCBtYXRjaCB0aGUgZXhwZWN0ZWQgcGF0dGVybi5cIiwgXCJTeW50YXhFcnJvclwiKTtcblx0Y29uc3Qgc3VtVmFsdWUgPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUpO1xuXHRpZiAoIXN1bVZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKCk7XG5cdGlmIChzdW1WYWx1ZS5sZW5ndGggPiAxKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiU3VtIGhhcyBtb3JlIHRoYW4gb25lIGl0ZW1cIik7XG5cdGNvbnN0IGl0ZW0gPSBjb252ZXJ0Q1NTVW5pdFZhbHVlKGNyZWF0ZUNTU1VuaXRWYWx1ZShzdW1WYWx1ZVswXSksIHVuaXQpO1xuXHRpZiAoaXRlbSA9PT0gbnVsbCkgdGhyb3cgbmV3IFR5cGVFcnJvcigpO1xuXHRyZXR1cm4gaXRlbTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZUNTU1VuaXRWYWx1ZShzdW1WYWx1ZUl0ZW0pIHtcblx0Y29uc3QgW3ZhbHVlLCB1bml0TWFwXSA9IHN1bVZhbHVlSXRlbTtcblx0Y29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKHVuaXRNYXApO1xuXHRpZiAoZW50cmllcy5sZW5ndGggPiAxKSByZXR1cm4gbnVsbDtcblx0aWYgKGVudHJpZXMubGVuZ3RoID09PSAwKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbHVlLCBcIm51bWJlclwiKTtcblx0Y29uc3QgZW50cnkgPSBlbnRyaWVzWzBdO1xuXHRpZiAoZW50cnlbMV0gIT09IDEpIHJldHVybiBudWxsO1xuXHRlbHNlIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodmFsdWUsIGVudHJ5WzBdKTtcbn1cbmZ1bmN0aW9uIHRvU3VtKGNzc051bWVyaWNWYWx1ZSwgLi4udW5pdHMyKSB7XG5cdGlmICh1bml0czIgJiYgdW5pdHMyLmxlbmd0aCkge1xuXHRcdGZvciAoY29uc3QgdW5pdCBvZiB1bml0czIpIGlmIChjcmVhdGVBVHlwZSh1bml0KSA9PT0gbnVsbCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgSW52YWxpZCB1bml0OiAke3VuaXR9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRpZiAobmV3IFNldCh1bml0czIpLnNpemUgIT09IHVuaXRzMi5sZW5ndGgpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJEdXBsaWNhdGUgdW5pdHMgYXJlIG5vdCBhbGxvd2VkXCIpO1xuXHR9XG5cdGNvbnN0IHN1bSA9IGNyZWF0ZVN1bVZhbHVlKGNzc051bWVyaWNWYWx1ZSk7XG5cdGlmICghc3VtKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRmFpbGVkIHRvIGNyZWF0ZSBzdW0gdmFsdWVcIik7XG5cdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRmb3IgKGNvbnN0IGl0ZW0gb2Ygc3VtKSB7XG5cdFx0Y29uc3QgdmFsID0gY3JlYXRlQ1NTVW5pdFZhbHVlKGl0ZW0pO1xuXHRcdGlmICh2YWwgPT09IG51bGwpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJGYWlsZWQgdG8gY3JlYXRlIENTU1VuaXRWYWx1ZSBmcm9tIHN1bSBpdGVtXCIpO1xuXHRcdHZhbHVlcy5wdXNoKHZhbCk7XG5cdH1cblx0aWYgKCF1bml0czIgfHwgdW5pdHMyLmxlbmd0aCA9PT0gMCkge1xuXHRcdHZhbHVlcy5zb3J0KChhLCBiKSA9PiBhLnVuaXQubG9jYWxlQ29tcGFyZShiLnVuaXQpKTtcblx0XHRyZXR1cm4gbmV3IENTU01hdGhTdW0oLi4udmFsdWVzKTtcblx0fVxuXHRjb25zdCByZXN1bHQgPSBbXTtcblx0Y29uc3QgcmVtYWluaW5nVmFsdWVzID0gWy4uLnZhbHVlc107XG5cdGZvciAoY29uc3QgdW5pdCBvZiB1bml0czIpIHtcblx0XHRsZXQgdGVtcFZhbHVlID0gMDtcblx0XHRmb3IgKGxldCBpID0gcmVtYWluaW5nVmFsdWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHJlbWFpbmluZ1ZhbHVlc1tpXTtcblx0XHRcdGNvbnN0IGNvbnZlcnRlZCA9IGNvbnZlcnRDU1NVbml0VmFsdWUodmFsdWUsIHVuaXQpO1xuXHRcdFx0aWYgKGNvbnZlcnRlZCAhPT0gbnVsbCkge1xuXHRcdFx0XHR0ZW1wVmFsdWUgKz0gY29udmVydGVkLnZhbHVlO1xuXHRcdFx0XHRyZW1haW5pbmdWYWx1ZXMuc3BsaWNlKGksIDEpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXN1bHQucHVzaChuZXcgQ1NTVW5pdFZhbHVlJDEodGVtcFZhbHVlLCB1bml0KSk7XG5cdH1cblx0aWYgKHJlbWFpbmluZ1ZhbHVlcy5sZW5ndGggPiAwKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiTGVmdG92ZXIgdW5pdHMgdGhhdCB3ZXJlIG5vdCBhc2tlZCBmb3JcIik7XG5cdHJldHVybiBuZXcgQ1NTTWF0aFN1bSguLi5yZXN1bHQpO1xufVxudmFyIENTU0Z1bmN0aW9uID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihuYW1lLCB2YWx1ZXMpIHtcblx0XHR0aGlzLm5hbWUgPSBuYW1lO1xuXHRcdHRoaXMudmFsdWVzID0gdmFsdWVzO1xuXHR9XG5cdG5hbWU7XG5cdHZhbHVlcztcbn07XG52YXIgQ1NTU2ltcGxlQmxvY2sgPSBjbGFzcyB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCBhc3NvY2lhdGVkVG9rZW4pIHtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy5hc3NvY2lhdGVkVG9rZW4gPSBhc3NvY2lhdGVkVG9rZW47XG5cdH1cblx0dmFsdWU7XG5cdGFzc29jaWF0ZWRUb2tlbjtcbn07XG5mdW5jdGlvbiBub3JtYWxpemVJbnRvVG9rZW5TdHJlYW0oaW5wdXQpIHtcblx0aWYgKEFycmF5LmlzQXJyYXkoaW5wdXQpKSByZXR1cm4gaW5wdXQ7XG5cdGlmICh0eXBlb2YgaW5wdXQgPT09IFwic3RyaW5nXCIpIHJldHVybiB0b2tlbml6ZVN0cmluZyhpbnB1dCk7XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgaW5wdXQgdHlwZSAke3R5cGVvZiBpbnB1dH1gKTtcbn1cbmZ1bmN0aW9uIGNvbnN1bWVGdW5jdGlvbih0b2tlbiwgdG9rZW5zKSB7XG5cdGNvbnN0IGZ1bmMgPSBuZXcgQ1NTRnVuY3Rpb24odG9rZW4udmFsdWUsIFtdKTtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBuZXh0VG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAobmV4dFRva2VuIGluc3RhbmNlb2YgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gZnVuYztcblx0XHRlbHNlIGlmICh0eXBlb2YgbmV4dFRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gZnVuYztcblx0XHRlbHNlIHtcblx0XHRcdHRva2Vucy51bnNoaWZ0KG5leHRUb2tlbik7XG5cdFx0XHRmdW5jLnZhbHVlcy5wdXNoKGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpKTtcblx0XHR9XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVTaW1wbGVCbG9jayh0b2tlbnMsIGN1cnJlbnRJbnB1dFRva2VuKSB7XG5cdGxldCBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yO1xuXHRpZiAoY3VycmVudElucHV0VG9rZW4gaW5zdGFuY2VvZiBMZWZ0Q3VybHlCcmFja2V0VG9rZW4pIGVuZGluZ1Rva2VuQ29uc3RydWN0b3IgPSBSaWdodEN1cmx5QnJhY2tldFRva2VuO1xuXHRlbHNlIGlmIChjdXJyZW50SW5wdXRUb2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yID0gUmlnaHRQYXJlbnRoZXNpc1Rva2VuO1xuXHRlbHNlIGlmIChjdXJyZW50SW5wdXRUb2tlbiBpbnN0YW5jZW9mIExlZnRTcXVhcmVCcmFja2V0VG9rZW4pIGVuZGluZ1Rva2VuQ29uc3RydWN0b3IgPSBSaWdodFNxdWFyZUJyYWNrZXRUb2tlbjtcblx0ZWxzZSByZXR1cm47XG5cdGNvbnN0IHNpbXBsZUJsb2NrID0gbmV3IENTU1NpbXBsZUJsb2NrKFtdLCBjdXJyZW50SW5wdXRUb2tlbik7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yKSByZXR1cm4gc2ltcGxlQmxvY2s7XG5cdFx0ZWxzZSBpZiAodHlwZW9mIHRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gc2ltcGxlQmxvY2s7XG5cdFx0ZWxzZSB7XG5cdFx0XHR0b2tlbnMudW5zaGlmdCh0b2tlbik7XG5cdFx0XHRzaW1wbGVCbG9jay52YWx1ZS5wdXNoKGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpKTtcblx0XHR9XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpIHtcblx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdEN1cmx5QnJhY2tldFRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgTGVmdFNxdWFyZUJyYWNrZXRUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gY29uc3VtZVNpbXBsZUJsb2NrKHRva2VucywgdG9rZW4pO1xuXHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHJldHVybiBjb25zdW1lRnVuY3Rpb24odG9rZW4sIHRva2Vucyk7XG5cdGVsc2UgcmV0dXJuIHRva2VuO1xufVxuZnVuY3Rpb24gcGFyc2VDb21wb25lbnRWYWx1ZShpbnB1dCkge1xuXHRjb25zdCB0b2tlbnMgPSBub3JtYWxpemVJbnRvVG9rZW5TdHJlYW0oaW5wdXQpO1xuXHR3aGlsZSAodG9rZW5zWzBdIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuKSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHR5cGVvZiB0b2tlbnNbMF0gPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBudWxsO1xuXHRjb25zdCByZXR1cm5WYWx1ZSA9IGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpO1xuXHR3aGlsZSAodG9rZW5zWzBdIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuKSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHR5cGVvZiB0b2tlbnNbMF0gPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiByZXR1cm5WYWx1ZTtcblx0ZWxzZSByZXR1cm4gbnVsbDtcbn1cbmZ1bmN0aW9uIHByZWNlZGVuY2UodG9rZW4pIHtcblx0aWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdG9rZW4gaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHJldHVybiA2O1xuXHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIERlbGltVG9rZW4pIHtcblx0XHRpZiAodG9rZW4uaXNVbmFyeSkgcmV0dXJuIDU7XG5cdFx0c3dpdGNoICh0b2tlbi52YWx1ZSkge1xuXHRcdFx0Y2FzZSBcIipcIjogcmV0dXJuIDQ7XG5cdFx0XHRjYXNlIFwiL1wiOiByZXR1cm4gNDtcblx0XHRcdGNhc2UgXCIrXCI6IHJldHVybiAyO1xuXHRcdFx0Y2FzZSBcIi1cIjogcmV0dXJuIDI7XG5cdFx0fVxuXHR9XG5cdHJldHVybiAwO1xufVxuZnVuY3Rpb24gbGFzdChpdGVtcykge1xuXHRyZXR1cm4gaXRlbXNbaXRlbXMubGVuZ3RoIC0gMV07XG59XG5mdW5jdGlvbiB0b05BcnlBc3ROb2RlKG9wZXJhdG9yVG9rZW4sIGZpcnN0LCBzZWNvbmQpIHtcblx0Y29uc3QgdHlwZSA9IFtcIitcIiwgXCItXCJdLmluY2x1ZGVzKG9wZXJhdG9yVG9rZW4udmFsdWUpID8gXCJBRERJVElPTlwiIDogXCJNVUxUSVBMSUNBVElPTlwiO1xuXHRjb25zdCBmaXJzdFZhbHVlcyA9IGZpcnN0ICYmIGZpcnN0LnR5cGUgPT09IHR5cGUgPyBmaXJzdC52YWx1ZXMgOiBbZmlyc3RdO1xuXHRjb25zdCBzZWNvbmRWYWx1ZXMgPSBzZWNvbmQgJiYgc2Vjb25kLnR5cGUgPT09IHR5cGUgPyBzZWNvbmQudmFsdWVzIDogW3NlY29uZF07XG5cdGlmIChvcGVyYXRvclRva2VuLnZhbHVlID09PSBcIi1cIikgc2Vjb25kVmFsdWVzWzBdID0ge1xuXHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0dmFsdWU6IHNlY29uZFZhbHVlc1swXVxuXHR9O1xuXHRlbHNlIGlmIChvcGVyYXRvclRva2VuLnZhbHVlID09PSBcIi9cIikgc2Vjb25kVmFsdWVzWzBdID0ge1xuXHRcdHR5cGU6IFwiSU5WRVJUXCIsXG5cdFx0dmFsdWU6IHNlY29uZFZhbHVlc1swXVxuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdHR5cGUsXG5cdFx0dmFsdWVzOiBbLi4uZmlyc3RWYWx1ZXMsIC4uLnNlY29uZFZhbHVlc11cblx0fTtcbn1cbmZ1bmN0aW9uIGNvbnZlcnRUb2tlbnNUb0FTVCh0b2tlbnMpIHtcblx0Y29uc3Qgb3BlcmF0b3JTdGFjayA9IFtdO1xuXHRjb25zdCB0cmVlID0gW107XG5cdGxldCBwcmV2Tm9uV2hpdGVzcGFjZSA9IG51bGw7XG5cdHdoaWxlICh0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBOdW1iZXJUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgUGVyY2VudGFnZVRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgQ1NTRnVuY3Rpb24gfHwgdG9rZW4gaW5zdGFuY2VvZiBDU1NTaW1wbGVCbG9jayB8fCB0b2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHtcblx0XHRcdHRyZWUucHVzaCh0b2tlbik7XG5cdFx0XHRwcmV2Tm9uV2hpdGVzcGFjZSA9IHRva2VuO1xuXHRcdH0gZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBEZWxpbVRva2VuICYmIFtcblx0XHRcdFwiKlwiLFxuXHRcdFx0XCIvXCIsXG5cdFx0XHRcIitcIixcblx0XHRcdFwiLVwiXG5cdFx0XS5pbmNsdWRlcyh0b2tlbi52YWx1ZSkpIHtcblx0XHRcdGlmIChwcmV2Tm9uV2hpdGVzcGFjZSA9PT0gbnVsbCB8fCBwcmV2Tm9uV2hpdGVzcGFjZSBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuIHx8IHByZXZOb25XaGl0ZXNwYWNlIGluc3RhbmNlb2YgRGVsaW1Ub2tlbiAmJiBbXG5cdFx0XHRcdFwiKlwiLFxuXHRcdFx0XHRcIi9cIixcblx0XHRcdFx0XCIrXCIsXG5cdFx0XHRcdFwiLVwiXG5cdFx0XHRdLmluY2x1ZGVzKHByZXZOb25XaGl0ZXNwYWNlLnZhbHVlKSkge1xuXHRcdFx0XHRpZiAodG9rZW4udmFsdWUgPT09IFwiLVwiKSB7XG5cdFx0XHRcdFx0dG9rZW4uaXNVbmFyeSA9IHRydWU7XG5cdFx0XHRcdFx0b3BlcmF0b3JTdGFjay5wdXNoKHRva2VuKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdHdoaWxlIChvcGVyYXRvclN0YWNrLmxlbmd0aCAmJiAhKGxhc3Qob3BlcmF0b3JTdGFjaykgaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikgJiYgcHJlY2VkZW5jZShsYXN0KG9wZXJhdG9yU3RhY2spKSA+IHByZWNlZGVuY2UodG9rZW4pKSB7XG5cdFx0XHRcdGNvbnN0IG8yID0gb3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdFx0XHRjb25zdCB2YWx1ZSA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0dHJlZS5wdXNoKHtcblx0XHRcdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdFx0XHR2YWx1ZVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGNvbnN0IHNlY29uZCA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZmlyc3QgPSB0cmVlLnBvcCgpO1xuXHRcdFx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdG9wZXJhdG9yU3RhY2sucHVzaCh0b2tlbik7XG5cdFx0XHRwcmV2Tm9uV2hpdGVzcGFjZSA9IHRva2VuO1xuXHRcdH0gZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdFx0b3BlcmF0b3JTdGFjay5wdXNoKHRva2VuKTtcblx0XHRcdHByZXZOb25XaGl0ZXNwYWNlID0gdG9rZW47XG5cdFx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdFx0aWYgKCFvcGVyYXRvclN0YWNrLmxlbmd0aCkgcmV0dXJuIG51bGw7XG5cdFx0XHR3aGlsZSAoIShsYXN0KG9wZXJhdG9yU3RhY2spIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4pKSB7XG5cdFx0XHRcdGNvbnN0IG8yID0gb3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdFx0XHRjb25zdCB2YWx1ZSA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0dHJlZS5wdXNoKHtcblx0XHRcdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdFx0XHR2YWx1ZVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGNvbnN0IHNlY29uZCA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZmlyc3QgPSB0cmVlLnBvcCgpO1xuXHRcdFx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmICghKGxhc3Qob3BlcmF0b3JTdGFjaykgaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikpIHJldHVybiBudWxsO1xuXHRcdFx0b3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdHByZXZOb25XaGl0ZXNwYWNlID0gdG9rZW47XG5cdFx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikge30gZWxzZSByZXR1cm4gbnVsbDtcblx0fVxuXHR3aGlsZSAob3BlcmF0b3JTdGFjay5sZW5ndGgpIHtcblx0XHRpZiAobGFzdChvcGVyYXRvclN0YWNrKSBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gbnVsbDtcblx0XHRjb25zdCBvMiA9IG9wZXJhdG9yU3RhY2sucG9wKCk7XG5cdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdGNvbnN0IHZhbHVlID0gdHJlZS5wb3AoKTtcblx0XHRcdHRyZWUucHVzaCh7XG5cdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdHZhbHVlXG5cdFx0XHR9KTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29uc3Qgc2Vjb25kID0gdHJlZS5wb3AoKTtcblx0XHRcdGNvbnN0IGZpcnN0ID0gdHJlZS5wb3AoKTtcblx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0cmVlWzBdO1xufVxuZnVuY3Rpb24gdHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUobm9kZSkge1xuXHRpZiAobm9kZS50eXBlID09PSBcIkFERElUSU9OXCIpIHJldHVybiBuZXcgQ1NTTWF0aFN1bSguLi5ub2RlLnZhbHVlcy5tYXAoKHZhbHVlKSA9PiB0cmFuc2Zvcm1Ub0NTU051bWVyaWNWYWx1ZSh2YWx1ZSkpKTtcblx0ZWxzZSBpZiAobm9kZS50eXBlID09PSBcIk1VTFRJUExJQ0FUSU9OXCIpIHJldHVybiBuZXcgQ1NTTWF0aFByb2R1Y3QoLi4ubm9kZS52YWx1ZXMubWFwKCh2YWx1ZSkgPT4gdHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUodmFsdWUpKSk7XG5cdGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gXCJORUdBVEVcIikgcmV0dXJuIG5ldyBDU1NNYXRoTmVnYXRlKHRyYW5zZm9ybVRvQ1NTTnVtZXJpY1ZhbHVlKG5vZGUudmFsdWUpKTtcblx0ZWxzZSBpZiAobm9kZS50eXBlID09PSBcIklOVkVSVFwiKSByZXR1cm4gbmV3IENTU01hdGhJbnZlcnQodHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUobm9kZS52YWx1ZSkpO1xuXHRlbHNlIGlmIChub2RlIGluc3RhbmNlb2YgQ1NTU2ltcGxlQmxvY2spIHJldHVybiByZWlmeU1hdGhFeHByZXNzaW9uKG5ldyBDU1NGdW5jdGlvbihcImNhbGNcIiwgbm9kZS52YWx1ZSkpO1xuXHRlbHNlIGlmIChub2RlIGluc3RhbmNlb2YgSWRlbnRUb2tlbikge1xuXHRcdGlmIChub2RlLnZhbHVlID09PSBcImVcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLkUsIFwibnVtYmVyXCIpO1xuXHRcdGVsc2UgaWYgKG5vZGUudmFsdWUgPT09IFwicGlcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLlBJLCBcIm51bWJlclwiKTtcblx0XHRlbHNlIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIG1hdGggZXhwcmVzc2lvblwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHR9IGVsc2UgcmV0dXJuIHJlaWZ5TnVtZXJpY1ZhbHVlKG5vZGUpO1xufVxuZnVuY3Rpb24gc3BsaXRUb2tlbnNCeUNvbW1hKHRva2Vucykge1xuXHRjb25zdCBhcmdzID0gW107XG5cdGxldCBjdXJyZW50QXJnID0gW107XG5cdGZvciAoY29uc3QgdG9rZW4gb2YgdG9rZW5zKSBpZiAodG9rZW4gaW5zdGFuY2VvZiBDb21tYVRva2VuKSB7XG5cdFx0YXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRcdGN1cnJlbnRBcmcgPSBbXTtcblx0fSBlbHNlIGN1cnJlbnRBcmcucHVzaCh0b2tlbik7XG5cdGFyZ3MucHVzaChjdXJyZW50QXJnKTtcblx0cmV0dXJuIGFyZ3M7XG59XG5mdW5jdGlvbiByZWlmeU1hdGhFeHByZXNzaW9uKG51bSkge1xuXHRpZiAobnVtLm5hbWUgPT09IFwibWluXCIgfHwgbnVtLm5hbWUgPT09IFwibWF4XCIgfHwgbnVtLm5hbWUgPT09IFwiY2xhbXBcIikge1xuXHRcdGNvbnN0IHBhcnNlZEFyZ3MgPSBzcGxpdFRva2Vuc0J5Q29tbWEobnVtLnZhbHVlcykubWFwKChhcmcpID0+IHtcblx0XHRcdGlmIChhcmcuZmlsdGVyKCh0KSA9PiAhKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pKS5sZW5ndGggPT09IDApIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJFbXB0eSBhcmd1bWVudCBpbiBtYXRoIGZ1bmN0aW9uXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRyZXR1cm4gc2ltcGxpZnlDYWxjdWxhdGlvbihyZWlmeU1hdGhFeHByZXNzaW9uKG5ldyBDU1NGdW5jdGlvbihcImNhbGNcIiwgYXJnKSkpO1xuXHRcdH0pO1xuXHRcdGlmIChudW0ubmFtZSA9PT0gXCJtaW5cIikgcmV0dXJuIG5ldyBDU1NNYXRoTWluKC4uLnBhcnNlZEFyZ3MpO1xuXHRcdGVsc2UgaWYgKG51bS5uYW1lID09PSBcIm1heFwiKSByZXR1cm4gbmV3IENTU01hdGhNYXgoLi4ucGFyc2VkQXJncyk7XG5cdFx0ZWxzZSB7XG5cdFx0XHRpZiAocGFyc2VkQXJncy5sZW5ndGggIT09IDMpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJjbGFtcCgpIHJlcXVpcmVzIGV4YWN0bHkgMyBhcmd1bWVudHNcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRcdHJldHVybiBuZXcgQ1NTTWF0aENsYW1wKHBhcnNlZEFyZ3NbMF0sIHBhcnNlZEFyZ3NbMV0sIHBhcnNlZEFyZ3NbMl0pO1xuXHRcdH1cblx0fVxuXHRpZiAobnVtLm5hbWUgIT09IFwiY2FsY1wiKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiRXhwZWN0ZWQgY2FsYygpLCBtaW4oKSwgbWF4KCkgb3IgY2xhbXAoKVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRjb25zdCBudW1lcmljVmFsdWUgPSB0cmFuc2Zvcm1Ub0NTU051bWVyaWNWYWx1ZShjb252ZXJ0VG9rZW5zVG9BU1QoWy4uLm51bS52YWx1ZXNdKSk7XG5cdGxldCBzaW1wbGlmaWVkVmFsdWU7XG5cdHRyeSB7XG5cdFx0c2ltcGxpZmllZFZhbHVlID0gc2ltcGxpZnlDYWxjdWxhdGlvbihudW1lcmljVmFsdWUpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIkZhaWxlZCB0byBzaW1wbGlmeSBjYWxjdWxhdGlvblwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHR9XG5cdGlmIChzaW1wbGlmaWVkVmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkgcmV0dXJuIG5ldyBDU1NNYXRoU3VtKHNpbXBsaWZpZWRWYWx1ZSk7XG5cdGVsc2UgcmV0dXJuIHNpbXBsaWZpZWRWYWx1ZTtcbn1cbmZ1bmN0aW9uIHJlaWZ5TnVtZXJpY1ZhbHVlKG51bSkge1xuXHRpZiAobnVtIGluc3RhbmNlb2YgQ1NTRnVuY3Rpb24gJiYgW1xuXHRcdFwiY2FsY1wiLFxuXHRcdFwibWluXCIsXG5cdFx0XCJtYXhcIixcblx0XHRcImNsYW1wXCJcblx0XS5pbmNsdWRlcyhudW0ubmFtZSkpIHJldHVybiByZWlmeU1hdGhFeHByZXNzaW9uKG51bSk7XG5cdGlmIChudW0gaW5zdGFuY2VvZiBOdW1iZXJUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShudW0udmFsdWUsIFwibnVtYmVyXCIpO1xuXHRlbHNlIGlmIChudW0gaW5zdGFuY2VvZiBQZXJjZW50YWdlVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEobnVtLnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdGVsc2UgaWYgKG51bSBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKG51bS52YWx1ZSwgbnVtLnVuaXQpO1xuXHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBudW1lcmljIHRva2VuXCIsIFwiU3ludGF4RXJyb3JcIik7XG59XG5mdW5jdGlvbiBwYXJzZUNTU051bWVyaWNWYWx1ZShjc3NUZXh0KSB7XG5cdGNvbnN0IHJlc3VsdCA9IHBhcnNlQ29tcG9uZW50VmFsdWUoY3NzVGV4dCk7XG5cdGlmIChyZXN1bHQgPT09IG51bGwpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIENTUyBudW1lcmljIHZhbHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdGlmICghKHJlc3VsdCBpbnN0YW5jZW9mIE51bWJlclRva2VuIHx8IHJlc3VsdCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbiB8fCByZXN1bHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbiB8fCByZXN1bHQgaW5zdGFuY2VvZiBDU1NGdW5jdGlvbikpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIENTUyBudW1lcmljIHZhbHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdGlmIChyZXN1bHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbikge1xuXHRcdGlmIChjcmVhdGVBVHlwZShyZXN1bHQudW5pdCkgPT09IG51bGwpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIHVuaXRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHR0cnkge1xuXHRcdHJldHVybiByZWlmeU51bWVyaWNWYWx1ZShyZXN1bHQpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKGUgaW5zdGFuY2VvZiBUeXBlRXJyb3IgfHwgZSBpbnN0YW5jZW9mIFJhbmdlRXJyb3IpIHRocm93IG5ldyBET01FeGNlcHRpb24oZS5tZXNzYWdlLCBcIlN5bnRheEVycm9yXCIpO1xuXHRcdHRocm93IGU7XG5cdH1cbn1cbnJlZ2lzdGVyTnVtZXJpY0NsYXNzZXMoe1xuXHRVbml0VmFsdWU6IENTU1VuaXRWYWx1ZSQxLFxuXHRNYXRoU3VtOiBDU1NNYXRoU3VtLFxuXHRNYXRoUHJvZHVjdDogQ1NTTWF0aFByb2R1Y3QsXG5cdE1hdGhOZWdhdGU6IENTU01hdGhOZWdhdGUsXG5cdE1hdGhJbnZlcnQ6IENTU01hdGhJbnZlcnQsXG5cdE1hdGhNaW46IENTU01hdGhNaW4sXG5cdE1hdGhNYXg6IENTU01hdGhNYXgsXG5cdE1hdGhDbGFtcDogQ1NTTWF0aENsYW1wXG59KTtcbnJlZ2lzdGVyUGFyc2VyczIoe1xuXHRwYXJzZTogcGFyc2VDU1NOdW1lcmljVmFsdWUsXG5cdHRvLFxuXHR0b1N1bVxufSk7XG52YXIgQ1NTVHJhbnNmb3JtQ29tcG9uZW50ID0gY2xhc3MgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTVHJhbnNmb3JtQ29tcG9uZW50KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTVHJhbnNmb3JtQ29tcG9uZW50IGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBwcm9wZXJ0eVwiKTtcblx0fVxuXHRzZXQgaXMyRCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBwcm9wZXJ0eVwiKTtcblx0fVxuXHR0b01hdHJpeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBtZXRob2RcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1Db21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zZm9ybUNvbXBvbmVudFwiKTtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKFwiQWJzdHJhY3QgbWV0aG9kXCIpO1xuXHR9XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gdGhpcy5jb25zdHJ1Y3Rvci5uYW1lO1xuXHR9XG59O1xuZnVuY3Rpb24gaXNOdW1iZXJWYWx1ZSh2YWwpIHtcblx0aWYgKHR5cGVvZiB2YWwgPT09IFwibnVtYmVyXCIpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gbWF0Y2hlc051bWJlcih2YWwudHlwZSgpKTtcbn1cbnZhciBDU1NUcmFuc2Zvcm1WYWx1ZSA9IGNsYXNzIF9DU1NUcmFuc2Zvcm1WYWx1ZSBleHRlbmRzIENTU1N0eWxlVmFsdWUkMSB7XG5cdF9jb21wb25lbnRzO1xuXHRjb25zdHJ1Y3Rvcih0cmFuc2Zvcm1zKSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAoIUFycmF5LmlzQXJyYXkodHJhbnNmb3JtcykgfHwgdHJhbnNmb3Jtcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2Zvcm1WYWx1ZSBjb25zdHJ1Y3RvciByZXF1aXJlcyBhIG5vbi1lbXB0eSBzZXF1ZW5jZSBvZiBDU1NUcmFuc2Zvcm1Db21wb25lbnRzXCIpO1xuXHRcdHRoaXMuX2NvbXBvbmVudHMgPSBbLi4udHJhbnNmb3Jtc107XG5cdFx0cmV0dXJuIG5ldyBQcm94eSh0aGlzLCB7XG5cdFx0XHRnZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcikge1xuXHRcdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3RyaW5nXCIpIHtcblx0XHRcdFx0XHRjb25zdCBpbmRleCA9IE51bWJlcihwcm9wKTtcblx0XHRcdFx0XHRpZiAoTnVtYmVyLmlzSW50ZWdlcihpbmRleCkgJiYgaW5kZXggPj0gMCAmJiBpbmRleCA8IHRhcmdldC5fY29tcG9uZW50cy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX2NvbXBvbmVudHNbaW5kZXhdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LmdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKTtcblx0XHRcdH0sXG5cdFx0XHRzZXQodGFyZ2V0LCBwcm9wLCB2YWx1ZSwgcmVjZWl2ZXIpIHtcblx0XHRcdFx0aWYgKHR5cGVvZiBwcm9wID09PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRcdFx0Y29uc3QgaW5kZXggPSBOdW1iZXIocHJvcCk7XG5cdFx0XHRcdFx0aWYgKE51bWJlci5pc0ludGVnZXIoaW5kZXgpICYmIGluZGV4ID49IDApIHtcblx0XHRcdFx0XHRcdGlmIChpbmRleCA+IHRhcmdldC5fY29tcG9uZW50cy5sZW5ndGgpIHRocm93IG5ldyBSYW5nZUVycm9yKFwiSW5kZXggb3V0IG9mIHJhbmdlXCIpO1xuXHRcdFx0XHRcdFx0dGFyZ2V0Ll9jb21wb25lbnRzW2luZGV4XSA9IHZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LnNldCh0YXJnZXQsIHByb3AsIHZhbHVlLCByZWNlaXZlcik7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGxlbmd0aCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY29tcG9uZW50cy5sZW5ndGg7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMuZXZlcnkoKGNvbXApID0+IGNvbXAuaXMyRCk7XG5cdH1cblx0dG9NYXRyaXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0bGV0IG1hdHJpeCA9IG5ldyBET01NYXRyaXgoKTtcblx0XHRmb3IgKGNvbnN0IGNvbXAgb2YgdGhpcy5fY29tcG9uZW50cykgbWF0cml4Lm11bHRpcGx5U2VsZihjb21wLnRvTWF0cml4KCkpO1xuXHRcdHJldHVybiBtYXRyaXg7XG5cdH1cblx0KltTeW1ib2wuaXRlcmF0b3JdKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNmb3JtVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zZm9ybVZhbHVlXCIpO1xuXHRcdGZvciAoY29uc3QgY29tcCBvZiB0aGlzLl9jb21wb25lbnRzKSB5aWVsZCBjb21wO1xuXHR9XG5cdGVudHJpZXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMuZW50cmllcygpO1xuXHR9XG5cdGtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMua2V5cygpO1xuXHR9XG5cdHZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY29tcG9uZW50cy52YWx1ZXMoKTtcblx0fVxuXHRmb3JFYWNoKGNhbGxiYWNrZm4sIHRoaXNBcmcpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHR0aGlzLl9jb21wb25lbnRzLmZvckVhY2goKHZhbCwgaW5kZXgpID0+IGNhbGxiYWNrZm4uY2FsbCh0aGlzQXJnLCB2YWwsIGluZGV4LCB0aGlzKSk7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMubWFwKChjb21wKSA9PiBjb21wLnRvU3RyaW5nKCkpLmpvaW4oXCIgXCIpO1xuXHR9XG59O1xudmFyIENTU1RyYW5zbGF0ZSA9IGNsYXNzIF9DU1NUcmFuc2xhdGUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfeDtcblx0X3k7XG5cdF96O1xuXHRfaXMyRDtcblx0Y29uc3RydWN0b3IoeCwgeSwgeikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy54ID0geDtcblx0XHR0aGlzLnkgPSB5O1xuXHRcdGlmICh6ICE9PSB2b2lkIDApIHtcblx0XHRcdHRoaXMueiA9IHo7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuX3ogPSBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKTtcblx0XHRcdHRoaXMuX2lzMkQgPSB0cnVlO1xuXHRcdH1cblx0fVxuXHRnZXQgeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl94O1xuXHR9XG5cdHNldCB4KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2xhdGUueCBtdXN0IGJlIGEgbGVuZ3RoIG9yIHBlcmNlbnRhZ2VcIik7XG5cdFx0dGhpcy5feCA9IHZhbDtcblx0fVxuXHRnZXQgeSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl95O1xuXHR9XG5cdHNldCB5KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2xhdGUueSBtdXN0IGJlIGEgbGVuZ3RoIG9yIHBlcmNlbnRhZ2VcIik7XG5cdFx0dGhpcy5feSA9IHZhbDtcblx0fVxuXHRnZXQgeigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl96O1xuXHR9XG5cdHNldCB6KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aCh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1RyYW5zbGF0ZS56IG11c3QgYmUgYSBsZW5ndGhcIik7XG5cdFx0dGhpcy5feiA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9pczJEO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2xhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zbGF0ZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB0aGlzLl96ID0gbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwicHhcIik7XG5cdH1cblx0dG9NYXRyaXgoKSB7XG5cdFx0aWYgKHRoaXMuaXMyRCkge1xuXHRcdFx0Y29uc3QgeFB4ID0gdGhpcy54LnRvKFwicHhcIikudmFsdWU7XG5cdFx0XHRjb25zdCB5UHggPSB0aGlzLnkudG8oXCJweFwiKS52YWx1ZTtcblx0XHRcdHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdFx0MSxcblx0XHRcdFx0MCxcblx0XHRcdFx0MCxcblx0XHRcdFx0MSxcblx0XHRcdFx0eFB4LFxuXHRcdFx0XHR5UHhcblx0XHRcdF0pO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb25zdCB4UHggPSB0aGlzLngudG8oXCJweFwiKS52YWx1ZTtcblx0XHRcdGNvbnN0IHlQeCA9IHRoaXMueS50byhcInB4XCIpLnZhbHVlO1xuXHRcdFx0Y29uc3QgelB4ID0gdGhpcy56LnRvKFwicHhcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS50cmFuc2xhdGVTZWxmKHhQeCwgeVB4LCB6UHgpO1xuXHRcdFx0cmV0dXJuIG07XG5cdFx0fVxuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKHRoaXMuaXMyRCkgcmV0dXJuIGB0cmFuc2xhdGUoJHt0aGlzLngudG9TdHJpbmcoKX0sICR7dGhpcy55LnRvU3RyaW5nKCl9KWA7XG5cdFx0cmV0dXJuIGB0cmFuc2xhdGUzZCgke3RoaXMueC50b1N0cmluZygpfSwgJHt0aGlzLnkudG9TdHJpbmcoKX0sICR7dGhpcy56LnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTUm90YXRlID0gY2xhc3MgX0NTU1JvdGF0ZSBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF94O1xuXHRfeTtcblx0X3o7XG5cdF9hbmdsZTtcblx0X2lzMkQ7XG5cdGNvbnN0cnVjdG9yKGEsIGIsIGMsIGQpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0eXBlb2YgYiA9PT0gXCJ1bmRlZmluZWRcIikge1xuXHRcdFx0dGhpcy5hbmdsZSA9IGE7XG5cdFx0XHR0aGlzLnggPSAwO1xuXHRcdFx0dGhpcy55ID0gMDtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0XHR0aGlzLl9pczJEID0gdHJ1ZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy54ID0gYTtcblx0XHRcdHRoaXMueSA9IGI7XG5cdFx0XHR0aGlzLnogPSBjO1xuXHRcdFx0dGhpcy5hbmdsZSA9IGQ7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fVxuXHR9XG5cdGdldCB4KCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUm90YXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSb3RhdGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3g7XG5cdH1cblx0c2V0IHgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRpZiAoIWlzTnVtYmVyVmFsdWUodmFsKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1JvdGF0ZS54IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feCA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5feTtcblx0fVxuXHRzZXQgeSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdGlmICghaXNOdW1iZXJWYWx1ZSh2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTUm90YXRlLnkgbXVzdCBiZSBhIG51bWJlclwiKTtcblx0XHR0aGlzLl95ID0gdG9OdW1lcmljVmFsdWUodmFsKTtcblx0fVxuXHRnZXQgeigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl96O1xuXHR9XG5cdHNldCB6KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUm90YXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSb3RhdGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NSb3RhdGUueiBtdXN0IGJlIGEgbnVtYmVyXCIpO1xuXHRcdHRoaXMuX3ogPSB0b051bWVyaWNWYWx1ZSh2YWwpO1xuXHR9XG5cdGdldCBhbmdsZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbmdsZTtcblx0fVxuXHRzZXQgYW5nbGUodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRpZiAoISh2YWwgaW5zdGFuY2VvZiBDU1NOdW1lcmljVmFsdWUpIHx8ICFtYXRjaGVzQW5nbGUodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NSb3RhdGUuYW5nbGUgbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9hbmdsZSA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9pczJEO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB7XG5cdFx0XHR0aGlzLnggPSAwO1xuXHRcdFx0dGhpcy55ID0gMDtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0fVxuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IGFuZ2xlRGVnID0gdGhpcy5hbmdsZS50byhcImRlZ1wiKS52YWx1ZTtcblx0XHRpZiAodGhpcy5pczJEKSB7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5yb3RhdGVTZWxmKGFuZ2xlRGVnKTtcblx0XHRcdHJldHVybiBtO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb25zdCB4VmFsID0gdG9OdW1lcmljVmFsdWUodGhpcy54KS50byhcIm51bWJlclwiKS52YWx1ZTtcblx0XHRcdGNvbnN0IHlWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLnkpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdFx0Y29uc3QgelZhbCA9IHRvTnVtZXJpY1ZhbHVlKHRoaXMueikudG8oXCJudW1iZXJcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5yb3RhdGVBeGlzQW5nbGVTZWxmKHhWYWwsIHlWYWwsIHpWYWwsIGFuZ2xlRGVnKTtcblx0XHRcdHJldHVybiBtO1xuXHRcdH1cblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBgcm90YXRlKCR7dGhpcy5hbmdsZS50b1N0cmluZygpfSlgO1xuXHRcdHJldHVybiBgcm90YXRlM2QoJHt0b051bWVyaWNWYWx1ZSh0aGlzLngpLnRvU3RyaW5nKCl9LCAke3RvTnVtZXJpY1ZhbHVlKHRoaXMueSkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy56KS50b1N0cmluZygpfSwgJHt0aGlzLmFuZ2xlLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTU2NhbGUgPSBjbGFzcyBfQ1NTU2NhbGUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfeDtcblx0X3k7XG5cdF96O1xuXHRfaXMyRDtcblx0Y29uc3RydWN0b3IoeCwgeSwgeikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy54ID0geDtcblx0XHR0aGlzLnkgPSB5O1xuXHRcdGlmICh6ICE9PSB2b2lkIDApIHtcblx0XHRcdHRoaXMueiA9IHo7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0XHR0aGlzLl9pczJEID0gdHJ1ZTtcblx0XHR9XG5cdH1cblx0Z2V0IHgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3g7XG5cdH1cblx0c2V0IHgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS54IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feCA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3k7XG5cdH1cblx0c2V0IHkodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS55IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feSA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHooKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3o7XG5cdH1cblx0c2V0IHoodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS56IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feiA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2lzMkQ7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NjYWxlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTY2FsZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB0aGlzLnogPSAxO1xuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IHhWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLngpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdGNvbnN0IHlWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLnkpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdHhWYWwsXG5cdFx0XHQwLFxuXHRcdFx0MCxcblx0XHRcdHlWYWwsXG5cdFx0XHQwLFxuXHRcdFx0MFxuXHRcdF0pO1xuXHRcdGVsc2Uge1xuXHRcdFx0Y29uc3QgelZhbCA9IHRvTnVtZXJpY1ZhbHVlKHRoaXMueikudG8oXCJudW1iZXJcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5zY2FsZVNlbGYoeFZhbCwgeVZhbCwgelZhbCk7XG5cdFx0XHRyZXR1cm4gbTtcblx0XHR9XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKHRoaXMuaXMyRCkgcmV0dXJuIGBzY2FsZSgke3RvTnVtZXJpY1ZhbHVlKHRoaXMueCkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy55KS50b1N0cmluZygpfSlgO1xuXHRcdHJldHVybiBgc2NhbGUzZCgke3RvTnVtZXJpY1ZhbHVlKHRoaXMueCkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy55KS50b1N0cmluZygpfSwgJHt0b051bWVyaWNWYWx1ZSh0aGlzLnopLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTU2tldyA9IGNsYXNzIF9DU1NTa2V3IGV4dGVuZHMgQ1NTVHJhbnNmb3JtQ29tcG9uZW50IHtcblx0X2F4O1xuXHRfYXk7XG5cdGNvbnN0cnVjdG9yKGF4LCBheSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5heCA9IGF4O1xuXHRcdHRoaXMuYXkgPSBheTtcblx0fVxuXHRnZXQgYXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdHJldHVybiB0aGlzLl9heDtcblx0fVxuXHRzZXQgYXgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXcuYXggbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9heCA9IHZhbDtcblx0fVxuXHRnZXQgYXkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdHJldHVybiB0aGlzLl9heTtcblx0fVxuXHRzZXQgYXkodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXcuYXkgbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9heSA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxuXHRzZXQgaXMyRCh2YWx1ZSkge31cblx0dG9NYXRyaXgoKSB7XG5cdFx0Y29uc3QgeERlZyA9IHRoaXMuYXgudG8oXCJkZWdcIikudmFsdWU7XG5cdFx0Y29uc3QgeURlZyA9IHRoaXMuYXkudG8oXCJkZWdcIikudmFsdWU7XG5cdFx0Y29uc3QgbSA9IG5ldyBET01NYXRyaXgoKTtcblx0XHRtLmIgPSBNYXRoLnRhbih5RGVnICogTWF0aC5QSSAvIDE4MCk7XG5cdFx0bS5jID0gTWF0aC50YW4oeERlZyAqIE1hdGguUEkgLyAxODApO1xuXHRcdHJldHVybiBtO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tldykpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2tld1wiKTtcblx0XHRpZiAodGhpcy5heSBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxICYmIHRoaXMuYXkudmFsdWUgPT09IDApIHJldHVybiBgc2tldygke3RoaXMuYXgudG9TdHJpbmcoKX0pYDtcblx0XHRyZXR1cm4gYHNrZXcoJHt0aGlzLmF4LnRvU3RyaW5nKCl9LCAke3RoaXMuYXkudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NTa2V3WCA9IGNsYXNzIF9DU1NTa2V3WCBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF9heDtcblx0Y29uc3RydWN0b3IoYXgpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuYXggPSBheDtcblx0fVxuXHRnZXQgYXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3WCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2tld1hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2F4O1xuXHR9XG5cdHNldCBheCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdYKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WFwiKTtcblx0XHRpZiAoISh2YWwgaW5zdGFuY2VvZiBDU1NOdW1lcmljVmFsdWUpIHx8ICFtYXRjaGVzQW5nbGUodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTa2V3WC5heCBtdXN0IGJlIGFuIGFuZ2xlXCIpO1xuXHRcdHRoaXMuX2F4ID0gdmFsO1xuXHR9XG5cdGdldCBpczJEKCkge1xuXHRcdHJldHVybiB0cnVlO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7fVxuXHR0b01hdHJpeCgpIHtcblx0XHRjb25zdCB4RGVnID0gdGhpcy5heC50byhcImRlZ1wiKS52YWx1ZTtcblx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdG0uYyA9IE1hdGgudGFuKHhEZWcgKiBNYXRoLlBJIC8gMTgwKTtcblx0XHRyZXR1cm4gbTtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdYKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WFwiKTtcblx0XHRyZXR1cm4gYHNrZXdYKCR7dGhpcy5heC50b1N0cmluZygpfSlgO1xuXHR9XG59O1xudmFyIENTU1NrZXdZID0gY2xhc3MgX0NTU1NrZXdZIGV4dGVuZHMgQ1NTVHJhbnNmb3JtQ29tcG9uZW50IHtcblx0X2F5O1xuXHRjb25zdHJ1Y3RvcihheSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5heSA9IGF5O1xuXHR9XG5cdGdldCBheSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdZKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYXk7XG5cdH1cblx0c2V0IGF5KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tld1kpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1NrZXdZXCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXdZLmF5IG11c3QgYmUgYW4gYW5nbGVcIik7XG5cdFx0dGhpcy5fYXkgPSB2YWw7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHt9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IHlEZWcgPSB0aGlzLmF5LnRvKFwiZGVnXCIpLnZhbHVlO1xuXHRcdGNvbnN0IG0gPSBuZXcgRE9NTWF0cml4KCk7XG5cdFx0bS5iID0gTWF0aC50YW4oeURlZyAqIE1hdGguUEkgLyAxODApO1xuXHRcdHJldHVybiBtO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tld1kpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1NrZXdZXCIpO1xuXHRcdHJldHVybiBgc2tld1koJHt0aGlzLmF5LnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTUGVyc3BlY3RpdmUgPSBjbGFzcyBfQ1NTUGVyc3BlY3RpdmUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfbGVuZ3RoO1xuXHRjb25zdHJ1Y3RvcihsZW5ndGgpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMubGVuZ3RoID0gbGVuZ3RoO1xuXHR9XG5cdGdldCBsZW5ndGgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NQZXJzcGVjdGl2ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUGVyc3BlY3RpdmVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2xlbmd0aDtcblx0fVxuXHRzZXQgbGVuZ3RoKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUGVyc3BlY3RpdmUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1BlcnNwZWN0aXZlXCIpO1xuXHRcdGxldCByZXNvbHZlZFZhbDtcblx0XHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0aWYgKHZhbC50b0xvd2VyQ2FzZSgpID09PSBcIm5vbmVcIikgcmVzb2x2ZWRWYWwgPSBuZXcgQ1NTS2V5d29yZFZhbHVlKFwibm9uZVwiKTtcblx0XHRcdGVsc2UgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1BlcnNwZWN0aXZlIGxlbmd0aCBtdXN0IGJlIGEgbGVuZ3RoIG9yIFxcXCJub25lXFxcIlwiKTtcblx0XHR9IGVsc2UgcmVzb2x2ZWRWYWwgPSB2YWw7XG5cdFx0aWYgKHJlc29sdmVkVmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSB7XG5cdFx0XHRpZiAocmVzb2x2ZWRWYWwudmFsdWUgIT09IFwibm9uZVwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTUGVyc3BlY3RpdmUgbGVuZ3RoIGtleXdvcmQgbXVzdCBiZSAnbm9uZSdcIik7XG5cdFx0fSBlbHNlIGlmIChyZXNvbHZlZFZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkge1xuXHRcdFx0aWYgKCFtYXRjaGVzTGVuZ3RoKHJlc29sdmVkVmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NQZXJzcGVjdGl2ZSBsZW5ndGggbXVzdCBiZSBhIGxlbmd0aFwiKTtcblx0XHR9IGVsc2UgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1BlcnNwZWN0aXZlIGxlbmd0aCBtdXN0IGJlIGEgbGVuZ3RoIG9yIFxcXCJub25lXFxcIlwiKTtcblx0XHR0aGlzLl9sZW5ndGggPSByZXNvbHZlZFZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHt9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IG0gPSBuZXcgRE9NTWF0cml4KCk7XG5cdFx0aWYgKHRoaXMubGVuZ3RoIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSByZXR1cm4gbTtcblx0XHRjb25zdCB2YWxQeCA9IHRoaXMubGVuZ3RoLnRvKFwicHhcIikudmFsdWU7XG5cdFx0aWYgKHZhbFB4ICE9PSAwKSBtLm0zNCA9IC0xIC8gdmFsUHg7XG5cdFx0cmV0dXJuIG07XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NQZXJzcGVjdGl2ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUGVyc3BlY3RpdmVcIik7XG5cdFx0aWYgKHRoaXMubGVuZ3RoIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB7XG5cdFx0XHRjb25zdCBtaW4gPSBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKTtcblx0XHRcdHJldHVybiBgcGVyc3BlY3RpdmUoJHt0aGlzLmxlbmd0aC5fc2VyaWFsaXplKGZhbHNlLCBmYWxzZSwgbWluKX0pYDtcblx0XHR9XG5cdFx0cmV0dXJuIGBwZXJzcGVjdGl2ZSgke3RoaXMubGVuZ3RoLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTTWF0cml4Q29tcG9uZW50ID0gY2xhc3MgX0NTU01hdHJpeENvbXBvbmVudCBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF9tYXRyaXg7XG5cdF9pczJEO1xuXHRjb25zdHJ1Y3RvcihtYXRyaXgsIG9wdGlvbnMpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMubWF0cml4ID0gRE9NTWF0cml4LmZyb21NYXRyaXgobWF0cml4KTtcblx0XHRsZXQgaXMyRCA9IHZvaWQgMDtcblx0XHRpZiAob3B0aW9ucyAmJiB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJvYmplY3RcIikgaXMyRCA9IG9wdGlvbnMuaXMyRDtcblx0XHR0aGlzLmlzMkQgPSB0eXBlb2YgaXMyRCA9PT0gXCJib29sZWFuXCIgPyBpczJEIDogbWF0cml4LmlzMkQ7XG5cdH1cblx0Z2V0IG1hdHJpeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdHJpeENvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0cml4Q29tcG9uZW50XCIpO1xuXHRcdHJldHVybiB0aGlzLl9tYXRyaXg7XG5cdH1cblx0c2V0IG1hdHJpeCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdHJpeENvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0cml4Q29tcG9uZW50XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIERPTU1hdHJpeCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NNYXRyaXhDb21wb25lbnQubWF0cml4IG11c3QgYmUgYSBET01NYXRyaXhcIik7XG5cdFx0dGhpcy5fbWF0cml4ID0gdmFsO1xuXHR9XG5cdGdldCBpczJEKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0cml4Q29tcG9uZW50KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRyaXhDb21wb25lbnRcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2lzMkQ7XG5cdH1cblx0c2V0IGlzMkQodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRyaXhDb21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdHJpeENvbXBvbmVudFwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsO1xuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdHRoaXMubWF0cml4LmEsXG5cdFx0XHR0aGlzLm1hdHJpeC5iLFxuXHRcdFx0dGhpcy5tYXRyaXguYyxcblx0XHRcdHRoaXMubWF0cml4LmQsXG5cdFx0XHR0aGlzLm1hdHJpeC5lLFxuXHRcdFx0dGhpcy5tYXRyaXguZlxuXHRcdF0pO1xuXHRcdHJldHVybiBET01NYXRyaXguZnJvbU1hdHJpeCh0aGlzLm1hdHJpeCk7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRyaXhDb21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdHJpeENvbXBvbmVudFwiKTtcblx0XHRpZiAodGhpcy5pczJEKSByZXR1cm4gYG1hdHJpeCgke3RoaXMubWF0cml4LmF9LCAke3RoaXMubWF0cml4LmJ9LCAke3RoaXMubWF0cml4LmN9LCAke3RoaXMubWF0cml4LmR9LCAke3RoaXMubWF0cml4LmV9LCAke3RoaXMubWF0cml4LmZ9KWA7XG5cdFx0cmV0dXJuIGBtYXRyaXgzZCgke3RoaXMubWF0cml4Lm0xMX0sICR7dGhpcy5tYXRyaXgubTEyfSwgJHt0aGlzLm1hdHJpeC5tMTN9LCAke3RoaXMubWF0cml4Lm0xNH0sICR7dGhpcy5tYXRyaXgubTIxfSwgJHt0aGlzLm1hdHJpeC5tMjJ9LCAke3RoaXMubWF0cml4Lm0yM30sICR7dGhpcy5tYXRyaXgubTI0fSwgJHt0aGlzLm1hdHJpeC5tMzF9LCAke3RoaXMubWF0cml4Lm0zMn0sICR7dGhpcy5tYXRyaXgubTMzfSwgJHt0aGlzLm1hdHJpeC5tMzR9LCAke3RoaXMubWF0cml4Lm00MX0sICR7dGhpcy5tYXRyaXgubTQyfSwgJHt0aGlzLm1hdHJpeC5tNDN9LCAke3RoaXMubWF0cml4Lm00NH0pYDtcblx0fVxufTtcbnZhciBjb2xvclBhcnNlciA9IG51bGw7XG5mdW5jdGlvbiByZWdpc3RlckNvbG9yUGFyc2VyKGNwKSB7XG5cdGNvbG9yUGFyc2VyID0gY3A7XG59XG52YXIgQ1NTQ29sb3JWYWx1ZSA9IGNsYXNzIF9DU1NDb2xvclZhbHVlIGV4dGVuZHMgQ1NTU3R5bGVWYWx1ZSQxIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAodGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU0NvbG9yVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NDb2xvclZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRzdGF0aWMgcGFyc2UoY3NzVGV4dCkge1xuXHRcdGlmIChhcmd1bWVudHMubGVuZ3RoIDwgMSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgRmFpbGVkIHRvIGV4ZWN1dGUgJ3BhcnNlJyBvbiAnQ1NTQ29sb3JWYWx1ZSc6IDEgYXJndW1lbnQgcmVxdWlyZWQsIGJ1dCBvbmx5ICR7YXJndW1lbnRzLmxlbmd0aH0gcHJlc2VudC5gKTtcblx0XHRpZiAoIWNvbG9yUGFyc2VyKSB0aHJvdyBuZXcgRXJyb3IoXCJDb2xvciBwYXJzZXIgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gY29sb3JQYXJzZXIoY3NzVGV4dCk7XG5cdH1cbn07XG5mdW5jdGlvbiB0b0NvbG9yQ29tcG9uZW50KHZhbCkge1xuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIG5ldyBDU1NLZXl3b3JkVmFsdWUodmFsKTtcblx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkgcmV0dXJuIHZhbDtcblx0cmV0dXJuIHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG59XG5mdW5jdGlvbiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgbmFtZSwgdHlwZUNoZWNrLCB0eXBlRXJyb3JNc2csIGNvbnZlcnROdW1iZXIsIGFsbG93ZWRLZXl3b3JkcyA9IFtcIm5vbmVcIl0pIHtcblx0aWYgKHZhbCA9PT0gdm9pZCAwKSB7XG5cdFx0aWYgKGFsbG93ZWRLZXl3b3Jkcy5pbmNsdWRlcyhcInVuZGVmaW5lZFwiKSkgcmV0dXJuIG5ldyBDU1NLZXl3b3JkVmFsdWUoXCJ1bmRlZmluZWRcIik7XG5cdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgJHtuYW1lfSBjYW5ub3QgYmUgdW5kZWZpbmVkYCwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikgdHJ5IHtcblx0XHRjb25zdCBwYXJzZWQgPSBDU1NOdW1lcmljVmFsdWUucGFyc2UodmFsKTtcblx0XHRpZiAoIXR5cGVDaGVjayhwYXJzZWQpKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKGAke25hbWV9ICR7dHlwZUVycm9yTXNnfWAsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0cmV0dXJuIHBhcnNlZDtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGNvbnN0IGxvd2VyID0gdmFsLnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKGFsbG93ZWRLZXl3b3Jkcy5pbmNsdWRlcyhsb3dlcikpIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKGxvd2VyKTtcblx0XHRpZiAoZSBpbnN0YW5jZW9mIERPTUV4Y2VwdGlvbiAmJiBlLm5hbWUgPT09IFwiU3ludGF4RXJyb3JcIikgdGhyb3cgZTtcblx0XHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKGBJbnZhbGlkIHN0cmluZyBmb3IgJHtuYW1lfTogJHt2YWx9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSByZXR1cm4gdmFsO1xuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJudW1iZXJcIikgcmV0dXJuIGNvbnZlcnROdW1iZXIodmFsKTtcblx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkge1xuXHRcdGlmICghdHlwZUNoZWNrKHZhbCkpIHRocm93IG5ldyBET01FeGNlcHRpb24oYCR7bmFtZX0gJHt0eXBlRXJyb3JNc2d9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRyZXR1cm4gdmFsO1xuXHR9XG5cdHRocm93IG5ldyBET01FeGNlcHRpb24oYEludmFsaWQgdmFsdWUgZm9yICR7bmFtZX1gLCBcIlN5bnRheEVycm9yXCIpO1xufVxuZnVuY3Rpb24gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgbmFtZSkge1xuXHRyZXR1cm4gdG9Db2xvckNvbXBvbmVudEhlbHBlcih2YWwsIG5hbWUsICh2KSA9PiBtYXRjaGVzUGVyY2VudGFnZSh2LnR5cGUoKSksIFwibXVzdCBiZSBhIHBlcmNlbnRcIiwgKHYpID0+IG5ldyBDU1NVbml0VmFsdWUkMSh2ICogMTAwLCBcInBlcmNlbnRcIikpO1xufVxuZnVuY3Rpb24gdG9SR0JDb21wb25lbnQodmFsLCBuYW1lKSB7XG5cdHJldHVybiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgbmFtZSwgKHYpID0+IG1hdGNoZXNQZXJjZW50YWdlKHYudHlwZSgpKSB8fCBtYXRjaGVzTnVtYmVyKHYudHlwZSgpKSwgXCJtdXN0IGJlIGEgbnVtYmVyIG9yIHBlcmNlbnRcIiwgKHYpID0+IG5ldyBDU1NVbml0VmFsdWUkMSh2ICogMTAwLCBcInBlcmNlbnRcIikpO1xufVxuZnVuY3Rpb24gdG9IU0xIdWVDb21wb25lbnQodmFsKSB7XG5cdHJldHVybiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgXCJDU1NIU0wuaFwiLCAodikgPT4gbWF0Y2hlc0FuZ2xlKHYudHlwZSgpKSB8fCBtYXRjaGVzTnVtYmVyKHYudHlwZSgpKSwgXCJtdXN0IGJlIGFuIGFuZ2xlIG9yIGEgbnVtYmVyXCIsICh2KSA9PiBuZXcgQ1NTVW5pdFZhbHVlJDEodiwgXCJkZWdcIiksIFtcIm5vbmVcIiwgXCJ1bmRlZmluZWRcIl0pO1xufVxuZnVuY3Rpb24gdG9IV0JIdWVDb21wb25lbnQodmFsKSB7XG5cdGlmICh2YWwgPT09IHZvaWQgMCB8fCB0eXBlb2YgdmFsID09PSBcIm51bWJlclwiIHx8IHR5cGVvZiB2YWwgPT09IFwic3RyaW5nXCIgfHwgdmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTSFdCLmggbXVzdCBiZSBhIENTU051bWVyaWNWYWx1ZVwiKTtcblx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0hXQi5oIG11c3QgYmUgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdGlmICghbWF0Y2hlc0FuZ2xlKHZhbC50eXBlKCkpKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiQ1NTSFdCLmggbXVzdCBiZSBhbiBhbmdsZVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRyZXR1cm4gdmFsO1xufVxuZnVuY3Rpb24gdG9MYWJDb2xvckNvbXBvbmVudCh2YWwsIG5hbWUpIHtcblx0cmV0dXJuIHRvQ29sb3JDb21wb25lbnRIZWxwZXIodmFsLCBuYW1lLCAodikgPT4gbWF0Y2hlc1BlcmNlbnRhZ2Uodi50eXBlKCkpIHx8IG1hdGNoZXNOdW1iZXIodi50eXBlKCkpLCBcIm11c3QgYmUgYSBudW1iZXIgb3IgcGVyY2VudFwiLCAodikgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHYsIFwibnVtYmVyXCIpKTtcbn1cbmZ1bmN0aW9uIHRvTENISHVlQ29tcG9uZW50KHZhbCkge1xuXHRyZXR1cm4gdG9Db2xvckNvbXBvbmVudEhlbHBlcih2YWwsIFwiQ1NTTENILmhcIiwgKHYpID0+IG1hdGNoZXNBbmdsZSh2LnR5cGUoKSksIFwibXVzdCBiZSBhbiBhbmdsZVwiLCAodikgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHYsIFwiZGVnXCIpKTtcbn1cbnZhciBDU1NSR0IgPSBjbGFzcyBfQ1NTUkdCIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9yO1xuXHRfZztcblx0X2I7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IociwgZywgYiwgYWxwaGEgPSAxKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnIgPSByO1xuXHRcdHRoaXMuZyA9IGc7XG5cdFx0dGhpcy5iID0gYjtcblx0XHR0aGlzLmFscGhhID0gYWxwaGE7XG5cdH1cblx0Z2V0IHIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fcjtcblx0fVxuXHRzZXQgcih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX3IgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLnJcIik7XG5cdH1cblx0Z2V0IGcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fZztcblx0fVxuXHRzZXQgZyh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2cgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLmdcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYjtcblx0fVxuXHRzZXQgYih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2IgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUkdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSR0JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NSR0IuYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0Y29uc3QgciA9IHRoaXMuci50b1N0cmluZygpO1xuXHRcdGNvbnN0IGcgPSB0aGlzLmcudG9TdHJpbmcoKTtcblx0XHRjb25zdCBiID0gdGhpcy5iLnRvU3RyaW5nKCk7XG5cdFx0bGV0IGFscGhhVmFsID0gMTtcblx0XHRpZiAodGhpcy5hbHBoYSBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0XHRpZiAodGhpcy5hbHBoYS51bml0ID09PSBcInBlcmNlbnRcIikgYWxwaGFWYWwgPSB0aGlzLmFscGhhLnZhbHVlIC8gMTAwO1xuXHRcdFx0ZWxzZSBpZiAodGhpcy5hbHBoYS51bml0ID09PSBcIm51bWJlclwiKSBhbHBoYVZhbCA9IHRoaXMuYWxwaGEudmFsdWU7XG5cdFx0fVxuXHRcdGlmIChhbHBoYVZhbCA9PT0gMSkgcmV0dXJuIGByZ2IoJHtyfSwgJHtnfSwgJHtifSlgO1xuXHRcdGVsc2UgcmV0dXJuIGByZ2JhKCR7cn0sICR7Z30sICR7Yn0sICR7YWxwaGFWYWx9KWA7XG5cdH1cbn07XG52YXIgQ1NTSFNMID0gY2xhc3MgX0NTU0hTTCBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfaDtcblx0X3M7XG5cdF9sO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGgsIHMsIGwsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLnMgPSBzO1xuXHRcdHRoaXMubCA9IGw7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBoKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFNMKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIU0xcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2g7XG5cdH1cblx0c2V0IGgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHR0aGlzLl9oID0gdG9IU0xIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHJldHVybiB0aGlzLl9zO1xuXHR9XG5cdHNldCBzKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFNMKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIU0xcIik7XG5cdFx0dGhpcy5fcyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFNMLnNcIik7XG5cdH1cblx0Z2V0IGwoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fbDtcblx0fVxuXHRzZXQgbCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0hTTC5sXCIpO1xuXHR9XG5cdGdldCBhbHBoYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFNMLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgaHNsKCR7dGhpcy5oLnRvU3RyaW5nKCl9ICR7dGhpcy5zLnRvU3RyaW5nKCl9ICR7dGhpcy5sLnRvU3RyaW5nKCl9IC8gJHt0aGlzLmFscGhhLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTSFdCID0gY2xhc3MgX0NTU0hXQiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfaDtcblx0X3c7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGgsIHcsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLncgPSB3O1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBoKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIV0JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2g7XG5cdH1cblx0c2V0IGgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHR0aGlzLl9oID0gdG9IV0JIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgdygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHJldHVybiB0aGlzLl93O1xuXHR9XG5cdHNldCB3KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIV0JcIik7XG5cdFx0dGhpcy5fdyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFdCLndcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYjtcblx0fVxuXHRzZXQgYih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHRoaXMuX2IgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0hXQi5iXCIpO1xuXHR9XG5cdGdldCBhbHBoYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFdCLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgaHdiKCR7dGhpcy5oLnRvU3RyaW5nKCl9ICR7dGhpcy53LnRvU3RyaW5nKCl9ICR7dGhpcy5iLnRvU3RyaW5nKCl9IC8gJHt0aGlzLmFscGhhLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTTGFiID0gY2xhc3MgX0NTU0xhYiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2E7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGEsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmEgPSBhO1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2w7XG5cdH1cblx0c2V0IGwodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xhYlwiKTtcblx0XHR0aGlzLl9sID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMYWIubFwiKTtcblx0fVxuXHRnZXQgYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hO1xuXHR9XG5cdHNldCBhKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0dGhpcy5fYSA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU0xhYi5hXCIpO1xuXHR9XG5cdGdldCBiKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2I7XG5cdH1cblx0c2V0IGIodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xhYlwiKTtcblx0XHR0aGlzLl9iID0gdG9MYWJDb2xvckNvbXBvbmVudCh2YWwsIFwiQ1NTTGFiLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTGFiXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMYWIuYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBsYWIoJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmEudG9TdHJpbmcoKX0gJHt0aGlzLmIudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NMQ0ggPSBjbGFzcyBfQ1NTTENIIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9sO1xuXHRfYztcblx0X2g7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IobCwgYywgaCwgYWxwaGEgPSAxKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLmwgPSBsO1xuXHRcdHRoaXMuYyA9IGM7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLmFscGhhID0gYWxwaGE7XG5cdH1cblx0Z2V0IGwoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xDSFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fbDtcblx0fVxuXHRzZXQgbCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0xDSC5sXCIpO1xuXHR9XG5cdGdldCBjKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2M7XG5cdH1cblx0c2V0IGModmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xDSFwiKTtcblx0XHR0aGlzLl9jID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMQ0guY1wiKTtcblx0fVxuXHRnZXQgaCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHJldHVybiB0aGlzLl9oO1xuXHR9XG5cdHNldCBoKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0dGhpcy5faCA9IHRvTENISHVlQ29tcG9uZW50KHZhbCk7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMQ0guYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBsY2goJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmMudG9TdHJpbmcoKX0gJHt0aGlzLmgudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NPS0xhYiA9IGNsYXNzIF9DU1NPS0xhYiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2E7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGEsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmEgPSBhO1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sO1xuXHR9XG5cdHNldCBsKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmxcIik7XG5cdH1cblx0Z2V0IGEoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2E7XG5cdH1cblx0c2V0IGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYSA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmFcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2I7XG5cdH1cblx0c2V0IGIodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYiA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYWxwaGEgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgb2tsYWIoJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmEudG9TdHJpbmcoKX0gJHt0aGlzLmIudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NPS0xDSCA9IGNsYXNzIF9DU1NPS0xDSCBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2M7XG5cdF9oO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGMsIGgsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmMgPSBjO1xuXHRcdHRoaXMuaCA9IGg7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTENIXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sO1xuXHR9XG5cdHNldCBsKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTENIXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTENILmxcIik7XG5cdH1cblx0Z2V0IGMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2M7XG5cdH1cblx0c2V0IGModmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0dGhpcy5fYyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTT0tMQ0guY1wiKTtcblx0fVxuXHRnZXQgaCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHRyZXR1cm4gdGhpcy5faDtcblx0fVxuXHRzZXQgaCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHR0aGlzLl9oID0gdG9MQ0hIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgYWxwaGEoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTT0tMQ0guYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBva2xjaCgke3RoaXMubC50b1N0cmluZygpfSAke3RoaXMuYy50b1N0cmluZygpfSAke3RoaXMuaC50b1N0cmluZygpfSAvICR7dGhpcy5hbHBoYS50b1N0cmluZygpfSlgO1xuXHR9XG59O1xudmFyIENTU0NvbG9yID0gY2xhc3MgX0NTU0NvbG9yIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9jb2xvclNwYWNlO1xuXHRfY2hhbm5lbHM7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IoY29sb3JTcGFjZSwgY2hhbm5lbHMsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5jb2xvclNwYWNlID0gdHlwZW9mIGNvbG9yU3BhY2UgPT09IFwic3RyaW5nXCIgPyBuZXcgQ1NTS2V5d29yZFZhbHVlKGNvbG9yU3BhY2UpIDogY29sb3JTcGFjZTtcblx0XHR0aGlzLl9jaGFubmVscyA9IGNoYW5uZWxzLm1hcCh0b0NvbG9yQ29tcG9uZW50KTtcblx0XHR0aGlzLmFscGhhID0gdG9Db2xvckNvbXBvbmVudChhbHBoYSk7XG5cdH1cblx0Z2V0IGNvbG9yU3BhY2UoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbG9yU3BhY2U7XG5cdH1cblx0c2V0IGNvbG9yU3BhY2UodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0NvbG9yLmNvbG9yU3BhY2UgbXVzdCBiZSBhIENTU0tleXdvcmRWYWx1ZVwiKTtcblx0XHR0aGlzLl9jb2xvclNwYWNlID0gdmFsO1xuXHR9XG5cdGdldCBjaGFubmVscygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0NvbG9yKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NDb2xvclwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbHM7XG5cdH1cblx0c2V0IGNoYW5uZWxzKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTQ29sb3IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0NvbG9yXCIpO1xuXHRcdGlmICghQXJyYXkuaXNBcnJheSh2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTQ29sb3IuY2hhbm5lbHMgbXVzdCBiZSBhbiBhcnJheVwiKTtcblx0XHR0aGlzLl9jaGFubmVscyA9IHZhbC5tYXAodG9Db2xvckNvbXBvbmVudCk7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTQ29sb3IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0NvbG9yXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSAmJiAhKHZhbCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NDb2xvci5hbHBoYSBtdXN0IGJlIGEgQ1NTTnVtZXJpY1ZhbHVlIG9yIENTU0tleXdvcmRWYWx1ZVwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHZhbDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRjb25zdCBjaGFubmVsU3RyID0gdGhpcy5jaGFubmVscy5tYXAoKGNoKSA9PiBjaC50b1N0cmluZygpKS5qb2luKFwiIFwiKTtcblx0XHRyZXR1cm4gYGNvbG9yKCR7dGhpcy5jb2xvclNwYWNlLnRvU3RyaW5nKCl9ICR7Y2hhbm5lbFN0cn0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbmZ1bmN0aW9uIHNob3VsZFdyYXBJbkNhbGMocHJvcGVydHksIHZhbCkge1xuXHRpZiAocHJvcGVydHkudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKFwiLS1cIikpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgdGVtcCA9IGdldER1bW15U3R5bGUoKTtcblx0dGVtcC5jc3NUZXh0ID0gXCJcIjtcblx0dHJ5IHtcblx0XHR0ZW1wLnNldFByb3BlcnR5KHByb3BlcnR5LCB2YWwudG9TdHJpbmcoKSk7XG5cdFx0aWYgKHRlbXAuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgIT09IFwiXCIpIHJldHVybiBmYWxzZTtcblx0fSBjYXRjaCAoZSkge31cblx0dGVtcC5jc3NUZXh0ID0gXCJcIjtcblx0dHJ5IHtcblx0XHR0ZW1wLnNldFByb3BlcnR5KHByb3BlcnR5LCBgY2FsYygke3ZhbC50b1N0cmluZygpfSlgKTtcblx0XHRyZXR1cm4gdGVtcC5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KSAhPT0gXCJcIjtcblx0fSBjYXRjaCAoZSkge31cblx0cmV0dXJuIGZhbHNlO1xufVxuZnVuY3Rpb24gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgdmFsdWVzKSB7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmICghbGlzdFZhbHVlZFByb3BlcnRpZXMuaGFzKHByb3BMb3dlcikgJiYgdmFsdWVzLmxlbmd0aCA+IDEpIHRocm93IG5ldyBUeXBlRXJyb3IoYFByb3BlcnR5ICR7cHJvcGVydHl9IGlzIG5vdCBsaXN0LXZhbHVlZCBhbmQgY2Fubm90IGFjY2VwdCBtdWx0aXBsZSB2YWx1ZXNgKTtcblx0aWYgKHZhbHVlcy5sZW5ndGggPiAxKSBmb3IgKGNvbnN0IHZhbCBvZiB2YWx1ZXMpIHtcblx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5wYXJzZWRWYWx1ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBtaXggQ1NTVW5wYXJzZWRWYWx1ZSB3aXRoIG90aGVyIHZhbHVlc1wiKTtcblx0XHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIiAmJiB2YWwudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDYW5ub3QgbWl4IHZhcmlhYmxlIHJlZmVyZW5jZXMgd2l0aCBvdGhlciB2YWx1ZXNcIik7XG5cdH1cblx0ZnVuY3Rpb24gZ2V0UmVwcmVzZW50YXRpdmUodmFsKSB7XG5cdFx0Y29uc3QgdW5pdCA9IHZhbC51bml0O1xuXHRcdGlmICh1bml0ID09PSBcIm51bWJlclwiKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKDEsIFwibnVtYmVyXCIpO1xuXHRcdGlmICh1bml0ID09PSBcInBlcmNlbnRcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcInBlcmNlbnRcIik7XG5cdFx0aWYgKExFTkdUSF9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJweFwiKTtcblx0XHRpZiAoQU5HTEVfVU5JVFMuaGFzKHVuaXQpKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKDEsIFwiZGVnXCIpO1xuXHRcdGlmIChUSU1FX1VOSVRTLmhhcyh1bml0KSkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcInNcIik7XG5cdFx0aWYgKEZSRVFVRU5DWV9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJIelwiKTtcblx0XHRpZiAoUkVTT0xVVElPTl9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJkcGlcIik7XG5cdFx0aWYgKHVuaXQgPT09IFwiZnJcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcImZyXCIpO1xuXHRcdHJldHVybiB2YWw7XG5cdH1cblx0Y29uc3QgdmFsU3RyaW5ncyA9IFtdO1xuXHRjb25zdCB2YWxpZGF0aW9uU3RyaW5ncyA9IFtdO1xuXHRmb3IgKGNvbnN0IHZhbCBvZiB2YWx1ZXMpIGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiKSB7XG5cdFx0dmFsU3RyaW5ncy5wdXNoKHZhbCk7XG5cdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaCh2YWwpO1xuXHR9IGVsc2Uge1xuXHRcdGlmICh2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSAmJiB2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSAhPT0gcHJvcExvd2VyKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBDU1NTdHlsZVZhbHVlIGlzIGFzc29jaWF0ZWQgd2l0aCAke3ZhbC5fYXNzb2NpYXRlZFByb3BlcnR5fSwgbm90ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0XHRpZiAoc2hvdWxkV3JhcEluQ2FsYyhwcm9wZXJ0eSwgdmFsKSkgdmFsU3RyaW5ncy5wdXNoKGBjYWxjKCR7dmFsLnRvU3RyaW5nKCl9KWApO1xuXHRcdFx0ZWxzZSB2YWxTdHJpbmdzLnB1c2godmFsLnRvU3RyaW5nKCkpO1xuXHRcdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaChnZXRSZXByZXNlbnRhdGl2ZSh2YWwpLnRvU3RyaW5nKCkpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR2YWxTdHJpbmdzLnB1c2godmFsLnRvU3RyaW5nKCkpO1xuXHRcdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaCh2YWwudG9TdHJpbmcoKSk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsU3RyaW5ncy5qb2luKFwiLCBcIik7XG5cdGNvbnN0IHZhbGlkYXRpb25TdHJpbmcgPSB2YWxpZGF0aW9uU3RyaW5ncy5qb2luKFwiLCBcIik7XG5cdGlmICghcHJvcExvd2VyLnN0YXJ0c1dpdGgoXCItLVwiKSkge1xuXHRcdGNvbnN0IGR1bW15ID0gZ2V0RHVtbXlTdHlsZSgpO1xuXHRcdGR1bW15LmNzc1RleHQgPSBcIlwiO1xuXHRcdGR1bW15LnNldFByb3BlcnR5KHByb3BlcnR5LCB2YWxpZGF0aW9uU3RyaW5nKTtcblx0XHRpZiAoZHVtbXkuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgPT09IFwiXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2ZpbmFsU3RyaW5nfWApO1xuXHR9XG5cdHJldHVybiBmaW5hbFN0cmluZztcbn1cbnZhciBzaG9ydGhhbmRUb0xvbmdoYW5kcyA9IHtcblx0XCJhbmltYXRpb25cIjogW1xuXHRcdFwiYW5pbWF0aW9uLW5hbWVcIixcblx0XHRcImFuaW1hdGlvbi1kdXJhdGlvblwiLFxuXHRcdFwiYW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvblwiLFxuXHRcdFwiYW5pbWF0aW9uLWRlbGF5XCIsXG5cdFx0XCJhbmltYXRpb24taXRlcmF0aW9uLWNvdW50XCIsXG5cdFx0XCJhbmltYXRpb24tZGlyZWN0aW9uXCIsXG5cdFx0XCJhbmltYXRpb24tZmlsbC1tb2RlXCIsXG5cdFx0XCJhbmltYXRpb24tcGxheS1zdGF0ZVwiXG5cdF0sXG5cdFwiYW5pbWF0aW9uLXJhbmdlXCI6IFtcImFuaW1hdGlvbi1yYW5nZS1zdGFydFwiLCBcImFuaW1hdGlvbi1yYW5nZS1lbmRcIl0sXG5cdFwiYmFja2dyb3VuZFwiOiBbXG5cdFx0XCJiYWNrZ3JvdW5kLWltYWdlXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLXBvc2l0aW9uXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLXNpemVcIixcblx0XHRcImJhY2tncm91bmQtcmVwZWF0XCIsXG5cdFx0XCJiYWNrZ3JvdW5kLW9yaWdpblwiLFxuXHRcdFwiYmFja2dyb3VuZC1jbGlwXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLWF0dGFjaG1lbnRcIixcblx0XHRcImJhY2tncm91bmQtY29sb3JcIlxuXHRdLFxuXHRcImJhY2tncm91bmQtcG9zaXRpb25cIjogW1wiYmFja2dyb3VuZC1wb3NpdGlvbi14XCIsIFwiYmFja2dyb3VuZC1wb3NpdGlvbi15XCJdLFxuXHRcImJvcmRlclwiOiBbXG5cdFx0XCJib3JkZXItd2lkdGhcIixcblx0XHRcImJvcmRlci1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItYmxvY2tcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0XCIsIFwiYm9yZGVyLWJsb2NrLWVuZFwiXSxcblx0XCJib3JkZXItYmxvY2stY29sb3JcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LWNvbG9yXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC1jb2xvclwiXSxcblx0XCJib3JkZXItYmxvY2stZW5kXCI6IFtcblx0XHRcImJvcmRlci1ibG9jay1lbmQtd2lkdGhcIixcblx0XHRcImJvcmRlci1ibG9jay1lbmQtc3R5bGVcIixcblx0XHRcImJvcmRlci1ibG9jay1lbmQtY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1ibG9jay1zdGFydFwiOiBbXG5cdFx0XCJib3JkZXItYmxvY2stc3RhcnQtd2lkdGhcIixcblx0XHRcImJvcmRlci1ibG9jay1zdGFydC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWJsb2NrLXN0YXJ0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItYmxvY2stc3R5bGVcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LXN0eWxlXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC1zdHlsZVwiXSxcblx0XCJib3JkZXItYmxvY2std2lkdGhcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LXdpZHRoXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC13aWR0aFwiXSxcblx0XCJib3JkZXItYm90dG9tXCI6IFtcblx0XHRcImJvcmRlci1ib3R0b20td2lkdGhcIixcblx0XHRcImJvcmRlci1ib3R0b20tc3R5bGVcIixcblx0XHRcImJvcmRlci1ib3R0b20tY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1jb2xvclwiOiBbXG5cdFx0XCJib3JkZXItdG9wLWNvbG9yXCIsXG5cdFx0XCJib3JkZXItcmlnaHQtY29sb3JcIixcblx0XHRcImJvcmRlci1ib3R0b20tY29sb3JcIixcblx0XHRcImJvcmRlci1sZWZ0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItaW1hZ2VcIjogW1xuXHRcdFwiYm9yZGVyLWltYWdlLXNvdXJjZVwiLFxuXHRcdFwiYm9yZGVyLWltYWdlLXNsaWNlXCIsXG5cdFx0XCJib3JkZXItaW1hZ2Utd2lkdGhcIixcblx0XHRcImJvcmRlci1pbWFnZS1vdXRzZXRcIixcblx0XHRcImJvcmRlci1pbWFnZS1yZXBlYXRcIlxuXHRdLFxuXHRcImJvcmRlci1pbmxpbmVcIjogW1wiYm9yZGVyLWlubGluZS1zdGFydFwiLCBcImJvcmRlci1pbmxpbmUtZW5kXCJdLFxuXHRcImJvcmRlci1pbmxpbmUtY29sb3JcIjogW1wiYm9yZGVyLWlubGluZS1zdGFydC1jb2xvclwiLCBcImJvcmRlci1pbmxpbmUtZW5kLWNvbG9yXCJdLFxuXHRcImJvcmRlci1pbmxpbmUtZW5kXCI6IFtcblx0XHRcImJvcmRlci1pbmxpbmUtZW5kLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItaW5saW5lLWVuZC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1lbmQtY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1pbmxpbmUtc3RhcnRcIjogW1xuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC13aWR0aFwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC1jb2xvclwiXG5cdF0sXG5cdFwiYm9yZGVyLWlubGluZS1zdHlsZVwiOiBbXCJib3JkZXItaW5saW5lLXN0YXJ0LXN0eWxlXCIsIFwiYm9yZGVyLWlubGluZS1lbmQtc3R5bGVcIl0sXG5cdFwiYm9yZGVyLWlubGluZS13aWR0aFwiOiBbXCJib3JkZXItaW5saW5lLXN0YXJ0LXdpZHRoXCIsIFwiYm9yZGVyLWlubGluZS1lbmQtd2lkdGhcIl0sXG5cdFwiYm9yZGVyLWxlZnRcIjogW1xuXHRcdFwiYm9yZGVyLWxlZnQtd2lkdGhcIixcblx0XHRcImJvcmRlci1sZWZ0LXN0eWxlXCIsXG5cdFx0XCJib3JkZXItbGVmdC1jb2xvclwiXG5cdF0sXG5cdFwiYm9yZGVyLXJhZGl1c1wiOiBbXG5cdFx0XCJib3JkZXItdG9wLWxlZnQtcmFkaXVzXCIsXG5cdFx0XCJib3JkZXItdG9wLXJpZ2h0LXJhZGl1c1wiLFxuXHRcdFwiYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXNcIixcblx0XHRcImJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXNcIlxuXHRdLFxuXHRcImJvcmRlci1yaWdodFwiOiBbXG5cdFx0XCJib3JkZXItcmlnaHQtd2lkdGhcIixcblx0XHRcImJvcmRlci1yaWdodC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItc3R5bGVcIjogW1xuXHRcdFwiYm9yZGVyLXRvcC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LXN0eWxlXCIsXG5cdFx0XCJib3JkZXItYm90dG9tLXN0eWxlXCIsXG5cdFx0XCJib3JkZXItbGVmdC1zdHlsZVwiXG5cdF0sXG5cdFwiYm9yZGVyLXRvcFwiOiBbXG5cdFx0XCJib3JkZXItdG9wLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItdG9wLXN0eWxlXCIsXG5cdFx0XCJib3JkZXItdG9wLWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItd2lkdGhcIjogW1xuXHRcdFwiYm9yZGVyLXRvcC13aWR0aFwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LXdpZHRoXCIsXG5cdFx0XCJib3JkZXItYm90dG9tLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItbGVmdC13aWR0aFwiXG5cdF0sXG5cdFwiY29sdW1uLXJ1bGVcIjogW1xuXHRcdFwiY29sdW1uLXJ1bGUtd2lkdGhcIixcblx0XHRcImNvbHVtbi1ydWxlLXN0eWxlXCIsXG5cdFx0XCJjb2x1bW4tcnVsZS1jb2xvclwiXG5cdF0sXG5cdFwiY29sdW1uc1wiOiBbXCJjb2x1bW4td2lkdGhcIiwgXCJjb2x1bW4tY291bnRcIl0sXG5cdFwiY3VlXCI6IFtcImN1ZS1iZWZvcmVcIiwgXCJjdWUtYWZ0ZXJcIl0sXG5cdFwiZXZlbnQtdHJpZ2dlclwiOiBbXCJldmVudC10cmlnZ2VyLW5hbWVcIiwgXCJldmVudC10cmlnZ2VyLXNvdXJjZVwiXSxcblx0XCJmbGV4XCI6IFtcblx0XHRcImZsZXgtZ3Jvd1wiLFxuXHRcdFwiZmxleC1zaHJpbmtcIixcblx0XHRcImZsZXgtYmFzaXNcIlxuXHRdLFxuXHRcImZsZXgtZmxvd1wiOiBbXCJmbGV4LWRpcmVjdGlvblwiLCBcImZsZXgtd3JhcFwiXSxcblx0XCJmb250XCI6IFtcblx0XHRcImZvbnQtc3R5bGVcIixcblx0XHRcImZvbnQtdmFyaWFudFwiLFxuXHRcdFwiZm9udC13ZWlnaHRcIixcblx0XHRcImZvbnQtc3RyZXRjaFwiLFxuXHRcdFwiZm9udC1zaXplXCIsXG5cdFx0XCJsaW5lLWhlaWdodFwiLFxuXHRcdFwiZm9udC1mYW1pbHlcIlxuXHRdLFxuXHRcImZvbnQtdmFyaWFudFwiOiBbXG5cdFx0XCJmb250LXZhcmlhbnQtbGlnYXR1cmVzXCIsXG5cdFx0XCJmb250LXZhcmlhbnQtYWx0ZXJuYXRlc1wiLFxuXHRcdFwiZm9udC12YXJpYW50LWNhcHNcIixcblx0XHRcImZvbnQtdmFyaWFudC1udW1lcmljXCIsXG5cdFx0XCJmb250LXZhcmlhbnQtZWFzdC1hc2lhblwiXG5cdF0sXG5cdFwiZ2FwXCI6IFtcInJvdy1nYXBcIiwgXCJjb2x1bW4tZ2FwXCJdLFxuXHRcImdyaWRcIjogW1xuXHRcdFwiZ3JpZC10ZW1wbGF0ZS1yb3dzXCIsXG5cdFx0XCJncmlkLXRlbXBsYXRlLWNvbHVtbnNcIixcblx0XHRcImdyaWQtdGVtcGxhdGUtYXJlYXNcIixcblx0XHRcImdyaWQtYXV0by1yb3dzXCIsXG5cdFx0XCJncmlkLWF1dG8tY29sdW1uc1wiLFxuXHRcdFwiZ3JpZC1hdXRvLWZsb3dcIlxuXHRdLFxuXHRcImdyaWQtYXJlYVwiOiBbXG5cdFx0XCJncmlkLXJvdy1zdGFydFwiLFxuXHRcdFwiZ3JpZC1jb2x1bW4tc3RhcnRcIixcblx0XHRcImdyaWQtcm93LWVuZFwiLFxuXHRcdFwiZ3JpZC1jb2x1bW4tZW5kXCJcblx0XSxcblx0XCJncmlkLWNvbHVtblwiOiBbXCJncmlkLWNvbHVtbi1zdGFydFwiLCBcImdyaWQtY29sdW1uLWVuZFwiXSxcblx0XCJncmlkLWdhcFwiOiBbXCJncmlkLXJvdy1nYXBcIiwgXCJncmlkLWNvbHVtbi1nYXBcIl0sXG5cdFwiZ3JpZC1yb3dcIjogW1wiZ3JpZC1yb3ctc3RhcnRcIiwgXCJncmlkLXJvdy1lbmRcIl0sXG5cdFwiZ3JpZC10ZW1wbGF0ZVwiOiBbXG5cdFx0XCJncmlkLXRlbXBsYXRlLXJvd3NcIixcblx0XHRcImdyaWQtdGVtcGxhdGUtY29sdW1uc1wiLFxuXHRcdFwiZ3JpZC10ZW1wbGF0ZS1hcmVhc1wiXG5cdF0sXG5cdFwiaW5zZXRcIjogW1xuXHRcdFwidG9wXCIsXG5cdFx0XCJyaWdodFwiLFxuXHRcdFwiYm90dG9tXCIsXG5cdFx0XCJsZWZ0XCJcblx0XSxcblx0XCJpbnNldC1ibG9ja1wiOiBbXCJpbnNldC1ibG9jay1zdGFydFwiLCBcImluc2V0LWJsb2NrLWVuZFwiXSxcblx0XCJpbnNldC1pbmxpbmVcIjogW1wiaW5zZXQtaW5saW5lLXN0YXJ0XCIsIFwiaW5zZXQtaW5saW5lLWVuZFwiXSxcblx0XCJsaXN0LXN0eWxlXCI6IFtcblx0XHRcImxpc3Qtc3R5bGUtdHlwZVwiLFxuXHRcdFwibGlzdC1zdHlsZS1wb3NpdGlvblwiLFxuXHRcdFwibGlzdC1zdHlsZS1pbWFnZVwiXG5cdF0sXG5cdFwibWFyZ2luXCI6IFtcblx0XHRcIm1hcmdpbi10b3BcIixcblx0XHRcIm1hcmdpbi1yaWdodFwiLFxuXHRcdFwibWFyZ2luLWJvdHRvbVwiLFxuXHRcdFwibWFyZ2luLWxlZnRcIlxuXHRdLFxuXHRcIm1hcmdpbi1ibG9ja1wiOiBbXCJtYXJnaW4tYmxvY2stc3RhcnRcIiwgXCJtYXJnaW4tYmxvY2stZW5kXCJdLFxuXHRcIm1hcmdpbi1pbmxpbmVcIjogW1wibWFyZ2luLWlubGluZS1zdGFydFwiLCBcIm1hcmdpbi1pbmxpbmUtZW5kXCJdLFxuXHRcIm1hc2tcIjogW1xuXHRcdFwibWFzay1pbWFnZVwiLFxuXHRcdFwibWFzay1tb2RlXCIsXG5cdFx0XCJtYXNrLXBvc2l0aW9uXCIsXG5cdFx0XCJtYXNrLXNpemVcIixcblx0XHRcIm1hc2stcmVwZWF0XCIsXG5cdFx0XCJtYXNrLW9yaWdpblwiLFxuXHRcdFwibWFzay1jbGlwXCJcblx0XSxcblx0XCJtYXNrLWJvcmRlclwiOiBbXG5cdFx0XCJtYXNrLWJvcmRlci1zb3VyY2VcIixcblx0XHRcIm1hc2stYm9yZGVyLXNsaWNlXCIsXG5cdFx0XCJtYXNrLWJvcmRlci13aWR0aFwiLFxuXHRcdFwibWFzay1ib3JkZXItb3V0c2V0XCIsXG5cdFx0XCJtYXNrLWJvcmRlci1yZXBlYXRcIixcblx0XHRcIm1hc2stYm9yZGVyLW1vZGVcIlxuXHRdLFxuXHRcIm9mZnNldFwiOiBbXG5cdFx0XCJvZmZzZXQtcG9zaXRpb25cIixcblx0XHRcIm9mZnNldC1wYXRoXCIsXG5cdFx0XCJvZmZzZXQtZGlzdGFuY2VcIixcblx0XHRcIm9mZnNldC1hbmNob3JcIixcblx0XHRcIm9mZnNldC1yb3RhdGVcIlxuXHRdLFxuXHRcIm91dGxpbmVcIjogW1xuXHRcdFwib3V0bGluZS13aWR0aFwiLFxuXHRcdFwib3V0bGluZS1zdHlsZVwiLFxuXHRcdFwib3V0bGluZS1jb2xvclwiXG5cdF0sXG5cdFwicGFkZGluZ1wiOiBbXG5cdFx0XCJwYWRkaW5nLXRvcFwiLFxuXHRcdFwicGFkZGluZy1yaWdodFwiLFxuXHRcdFwicGFkZGluZy1ib3R0b21cIixcblx0XHRcInBhZGRpbmctbGVmdFwiXG5cdF0sXG5cdFwicGFkZGluZy1ibG9ja1wiOiBbXCJwYWRkaW5nLWJsb2NrLXN0YXJ0XCIsIFwicGFkZGluZy1ibG9jay1lbmRcIl0sXG5cdFwicGFkZGluZy1pbmxpbmVcIjogW1wicGFkZGluZy1pbmxpbmUtc3RhcnRcIiwgXCJwYWRkaW5nLWlubGluZS1lbmRcIl0sXG5cdFwicGF1c2VcIjogW1wicGF1c2UtYmVmb3JlXCIsIFwicGF1c2UtYWZ0ZXJcIl0sXG5cdFwicGxhY2UtY29udGVudFwiOiBbXCJhbGlnbi1jb250ZW50XCIsIFwianVzdGlmeS1jb250ZW50XCJdLFxuXHRcInBsYWNlLWl0ZW1zXCI6IFtcImFsaWduLWl0ZW1zXCIsIFwianVzdGlmeS1pdGVtc1wiXSxcblx0XCJwbGFjZS1zZWxmXCI6IFtcImFsaWduLXNlbGZcIiwgXCJqdXN0aWZ5LXNlbGZcIl0sXG5cdFwicG9zaXRpb24tdHJ5XCI6IFtcInBvc2l0aW9uLXRyeS1vcmRlclwiLCBcInBvc2l0aW9uLXRyeS1mYWxsYmFja3NcIl0sXG5cdFwicmVzdFwiOiBbXCJyZXN0LWJlZm9yZVwiLCBcInJlc3QtYWZ0ZXJcIl0sXG5cdFwic2Nyb2xsLW1hcmdpblwiOiBbXG5cdFx0XCJzY3JvbGwtbWFyZ2luLXRvcFwiLFxuXHRcdFwic2Nyb2xsLW1hcmdpbi1yaWdodFwiLFxuXHRcdFwic2Nyb2xsLW1hcmdpbi1ib3R0b21cIixcblx0XHRcInNjcm9sbC1tYXJnaW4tbGVmdFwiXG5cdF0sXG5cdFwic2Nyb2xsLW1hcmdpbi1ibG9ja1wiOiBbXCJzY3JvbGwtbWFyZ2luLWJsb2NrLXN0YXJ0XCIsIFwic2Nyb2xsLW1hcmdpbi1ibG9jay1lbmRcIl0sXG5cdFwic2Nyb2xsLW1hcmdpbi1pbmxpbmVcIjogW1wic2Nyb2xsLW1hcmdpbi1pbmxpbmUtc3RhcnRcIiwgXCJzY3JvbGwtbWFyZ2luLWlubGluZS1lbmRcIl0sXG5cdFwic2Nyb2xsLXBhZGRpbmdcIjogW1xuXHRcdFwic2Nyb2xsLXBhZGRpbmctdG9wXCIsXG5cdFx0XCJzY3JvbGwtcGFkZGluZy1yaWdodFwiLFxuXHRcdFwic2Nyb2xsLXBhZGRpbmctYm90dG9tXCIsXG5cdFx0XCJzY3JvbGwtcGFkZGluZy1sZWZ0XCJcblx0XSxcblx0XCJzY3JvbGwtcGFkZGluZy1ibG9ja1wiOiBbXCJzY3JvbGwtcGFkZGluZy1ibG9jay1zdGFydFwiLCBcInNjcm9sbC1wYWRkaW5nLWJsb2NrLWVuZFwiXSxcblx0XCJzY3JvbGwtcGFkZGluZy1pbmxpbmVcIjogW1wic2Nyb2xsLXBhZGRpbmctaW5saW5lLXN0YXJ0XCIsIFwic2Nyb2xsLXBhZGRpbmctaW5saW5lLWVuZFwiXSxcblx0XCJzY3JvbGwtc25hcC1tYXJnaW5cIjogW1xuXHRcdFwic2Nyb2xsLXNuYXAtbWFyZ2luLXRvcFwiLFxuXHRcdFwic2Nyb2xsLXNuYXAtbWFyZ2luLXJpZ2h0XCIsXG5cdFx0XCJzY3JvbGwtc25hcC1tYXJnaW4tYm90dG9tXCIsXG5cdFx0XCJzY3JvbGwtc25hcC1tYXJnaW4tbGVmdFwiXG5cdF0sXG5cdFwic2Nyb2xsLXNuYXAtbWFyZ2luLWJsb2NrXCI6IFtcInNjcm9sbC1zbmFwLW1hcmdpbi1ibG9jay1zdGFydFwiLCBcInNjcm9sbC1zbmFwLW1hcmdpbi1ibG9jay1lbmRcIl0sXG5cdFwic2Nyb2xsLXNuYXAtbWFyZ2luLWlubGluZVwiOiBbXCJzY3JvbGwtc25hcC1tYXJnaW4taW5saW5lLXN0YXJ0XCIsIFwic2Nyb2xsLXNuYXAtbWFyZ2luLWlubGluZS1lbmRcIl0sXG5cdFwic2Nyb2xsLXRpbWVsaW5lXCI6IFtcInNjcm9sbC10aW1lbGluZS1uYW1lXCIsIFwic2Nyb2xsLXRpbWVsaW5lLWF4aXNcIl0sXG5cdFwidGV4dC1kZWNvcmF0aW9uXCI6IFtcblx0XHRcInRleHQtZGVjb3JhdGlvbi1saW5lXCIsXG5cdFx0XCJ0ZXh0LWRlY29yYXRpb24tc3R5bGVcIixcblx0XHRcInRleHQtZGVjb3JhdGlvbi1jb2xvclwiXG5cdF0sXG5cdFwidGV4dC1lbXBoYXNpc1wiOiBbXCJ0ZXh0LWVtcGhhc2lzLXN0eWxlXCIsIFwidGV4dC1lbXBoYXNpcy1jb2xvclwiXSxcblx0XCJ0aW1lbGluZS10cmlnZ2VyXCI6IFtcblx0XHRcInRpbWVsaW5lLXRyaWdnZXItbmFtZVwiLFxuXHRcdFwidGltZWxpbmUtdHJpZ2dlci1zb3VyY2VcIixcblx0XHRcInRpbWVsaW5lLXRyaWdnZXItYWN0aXZhdGlvbi1yYW5nZVwiLFxuXHRcdFwidGltZWxpbmUtdHJpZ2dlci1hY3RpdmUtcmFuZ2VcIlxuXHRdLFxuXHRcInRyYW5zaXRpb25cIjogW1xuXHRcdFwidHJhbnNpdGlvbi1wcm9wZXJ0eVwiLFxuXHRcdFwidHJhbnNpdGlvbi1kdXJhdGlvblwiLFxuXHRcdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XHRcInRyYW5zaXRpb24tZGVsYXlcIlxuXHRdLFxuXHRcInZpZXctdGltZWxpbmVcIjogW1widmlldy10aW1lbGluZS1uYW1lXCIsIFwidmlldy10aW1lbGluZS1heGlzXCJdXG59O1xudmFyIGxvbmdoYW5kVG9TaG9ydGhhbmRzID0ge307XG5mdW5jdGlvbiBleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoc2hvcnRoYW5kKSB7XG5cdGlmICghc2hvcnRoYW5kVG9Mb25naGFuZHNbc2hvcnRoYW5kXSkgcmV0dXJuIFtzaG9ydGhhbmRdO1xuXHRsZXQgcmVzdWx0ID0gW107XG5cdGZvciAoY29uc3QgY2hpbGQgb2Ygc2hvcnRoYW5kVG9Mb25naGFuZHNbc2hvcnRoYW5kXSkgcmVzdWx0ID0gcmVzdWx0LmNvbmNhdChleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoY2hpbGQpKTtcblx0cmV0dXJuIHJlc3VsdDtcbn1cbmZvciAoY29uc3Qgc2hvcnRoYW5kIG9mIE9iamVjdC5rZXlzKHNob3J0aGFuZFRvTG9uZ2hhbmRzKSkge1xuXHRjb25zdCBsb25naGFuZHMgPSBleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoc2hvcnRoYW5kKTtcblx0Zm9yIChjb25zdCBsb25naGFuZCBvZiBsb25naGFuZHMpIHtcblx0XHRpZiAobG9uZ2hhbmQgPT09IHNob3J0aGFuZCkgY29udGludWU7XG5cdFx0aWYgKCFsb25naGFuZFRvU2hvcnRoYW5kc1tsb25naGFuZF0pIGxvbmdoYW5kVG9TaG9ydGhhbmRzW2xvbmdoYW5kXSA9IFtdO1xuXHRcdGlmICghbG9uZ2hhbmRUb1Nob3J0aGFuZHNbbG9uZ2hhbmRdLmluY2x1ZGVzKHNob3J0aGFuZCkpIGxvbmdoYW5kVG9TaG9ydGhhbmRzW2xvbmdoYW5kXS5wdXNoKHNob3J0aGFuZCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGlzUGVuZGluZ1N1YnN0aXR1dGlvbihzdHlsZSwgcHJvcGVydHkpIHtcblx0aWYgKHN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSByZXR1cm4gdHJ1ZTtcblx0Y29uc3Qgc2hvcnRoYW5kcyA9IGxvbmdoYW5kVG9TaG9ydGhhbmRzW3Byb3BlcnR5LnRvTG93ZXJDYXNlKCldO1xuXHRpZiAoc2hvcnRoYW5kcykge1xuXHRcdGZvciAoY29uc3Qgc2hvcnRoYW5kIG9mIHNob3J0aGFuZHMpIGlmIChzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHNob3J0aGFuZCkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHJldHVybiB0cnVlO1xuXHR9XG5cdHJldHVybiBmYWxzZTtcbn1cbnZhciBjb3JuZXJSYWRpdXNQcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcImJvcmRlci10b3AtbGVmdC1yYWRpdXNcIixcblx0XCJib3JkZXItdG9wLXJpZ2h0LXJhZGl1c1wiLFxuXHRcImJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXNcIixcblx0XCJib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1c1wiXG5dKTtcbnZhciB1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJib3JkZXItaW1hZ2Utc2xpY2VcIixcblx0XCJib3JkZXItaW1hZ2Utd2lkdGhcIixcblx0XCJib3JkZXItaW1hZ2Utb3V0c2V0XCIsXG5cdFwiYm9yZGVyLWltYWdlLXJlcGVhdFwiLFxuXHRcImNvbHVtbi1ydWxlLXdpZHRoXCIsXG5cdFwiY29sdW1uLXJ1bGUtc3R5bGVcIixcblx0XCJjbGlwLXBhdGhcIixcblx0XCJjbGlwXCJcbl0pO1xudmFyIGNzc1dpZGVLZXl3b3JkcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJpbml0aWFsXCIsXG5cdFwiaW5oZXJpdFwiLFxuXHRcInVuc2V0XCIsXG5cdFwicmV2ZXJ0XCIsXG5cdFwicmV2ZXJ0LWxheWVyXCJcbl0pO1xuZnVuY3Rpb24gc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIHZhbHVlLCBpc0NvbXB1dGVkKSB7XG5cdGNvbnN0IHZhbHVlTG93ZXIgPSB2YWx1ZS50b0xvd2VyQ2FzZSgpLnRyaW0oKTtcblx0aWYgKGNzc1dpZGVLZXl3b3Jkcy5oYXModmFsdWVMb3dlcikpIHJldHVybiBmYWxzZTtcblx0aWYgKHZhbHVlTG93ZXIuaW5jbHVkZXMoXCJ2YXIoXCIpKSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChwcm9wTG93ZXIgPT09IFwiZmlsdGVyXCIgfHwgcHJvcExvd2VyID09PSBcImJhY2tkcm9wLWZpbHRlclwiKSByZXR1cm4gdmFsdWVMb3dlciAhPT0gXCJub25lXCI7XG5cdGlmIChwcm9wTG93ZXIgPT09IFwiY3Vyc29yXCIpIHJldHVybiB2YWx1ZUxvd2VyLmluY2x1ZGVzKFwidXJsKFwiKTtcblx0aWYgKHByb3BMb3dlciA9PT0gXCJ3aWxsLWNoYW5nZVwiKSByZXR1cm4gdmFsdWVMb3dlciAhPT0gXCJhdXRvXCI7XG5cdGlmIChpc0NvbXB1dGVkICYmIGNvcm5lclJhZGl1c1Byb3BlcnRpZXMuaGFzKHByb3BMb3dlcikpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gaXNDb21wdXRlZCAmJiB1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcy5oYXMocHJvcExvd2VyKTtcbn1cbnZhciBwcml2YXRlVG9rZW4gPSAvKiBAX19QVVJFX18gKi8gU3ltYm9sLmZvcihcImNzcy10eXBlZC1vbS1wb2x5ZmlsbC1wcml2YXRlLXRva2VuXCIpO1xudmFyIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seSA9IGNsYXNzIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkge1xuXHRjb25zdHJ1Y3RvcihlbGVtZW50LCBzdHlsZSwgdG9rZW4pIHtcblx0XHR0aGlzLmVsZW1lbnQgPSBlbGVtZW50O1xuXHRcdHRoaXMuc3R5bGUgPSBzdHlsZTtcblx0XHRpZiAodG9rZW4gIT09IHByaXZhdGVUb2tlbikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIklsbGVnYWwgY29uc3RydWN0b3JcIik7XG5cdH1cblx0ZWxlbWVudDtcblx0c3R5bGU7XG5cdGdldChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0bGV0IHZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRpZiAoIXZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5lbGVtZW50ICYmIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKFwiXCIsIHByaXZhdGVUb2tlbik7XG5cdFx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gdmFsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIHZhbHVlLCB0cnVlKSkgcmV0dXJuIG5ldyBDU1NTdHlsZVZhbHVlJDEodmFsdWUsIHByaXZhdGVUb2tlbik7XG5cdFx0aWYgKGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0aWYgKHZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCB2YWwyID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCB2YWx1ZSlbMF07XG5cdFx0XHRcdGlmICh2YWwyKSB7XG5cdFx0XHRcdFx0dmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRcdHJldHVybiB2YWwyO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdFx0Y29uc3QgdmFsID0gbmV3IENTU1N0eWxlVmFsdWUkMSh2YWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0cmV0dXJuIHZhbDtcblx0XHR9XG5cdFx0dHJ5IHtcblx0XHRcdHJldHVybiBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIHZhbHVlKVswXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cdGdldEFsbChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0bGV0IHZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRpZiAoIXZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5lbGVtZW50ICYmIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKFwiXCIsIHByaXZhdGVUb2tlbik7XG5cdFx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gW3ZhbF07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHRcdGlmIChpc1Nob3J0aGFuZFByb3BlcnR5KHByb3BMb3dlcikpIHtcblx0XHRcdGlmICh2YWx1ZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwidmFyKFwiKSkgdHJ5IHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0cyA9IENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgdmFsdWUpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHZhbDIgb2YgcmVzdWx0cykgdmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0cztcblx0XHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHZhbHVlLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0dmFsLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRyZXR1cm4gW3ZhbF07XG5cdFx0fVxuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCB2YWx1ZSk7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0cmV0dXJuIFtdO1xuXHRcdH1cblx0fVxuXHRoYXMocHJvcGVydHkpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0cmV0dXJuIHRoaXMuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgIT09IFwiXCI7XG5cdH1cblx0Z2V0IHNpemUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seVwiKTtcblx0XHRyZXR1cm4gdGhpcy5zdHlsZS5sZW5ndGg7XG5cdH1cblx0KmtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seVwiKTtcblx0XHRjb25zdCBzdGFuZGFyZFByb3BzID0gW107XG5cdFx0Y29uc3QgY3VzdG9tUHJvcHMgPSBbXTtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc3R5bGUubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHByb3AgPSB0aGlzLnN0eWxlW2ldO1xuXHRcdFx0aWYgKHByb3Auc3RhcnRzV2l0aChcIi0tXCIpKSBjdXN0b21Qcm9wcy5wdXNoKHByb3ApO1xuXHRcdFx0ZWxzZSBzdGFuZGFyZFByb3BzLnB1c2gocHJvcCk7XG5cdFx0fVxuXHRcdHN0YW5kYXJkUHJvcHMuc29ydCgoYSwgYikgPT4ge1xuXHRcdFx0Y29uc3QgYVByZWYgPSBhLnN0YXJ0c1dpdGgoXCItXCIpO1xuXHRcdFx0Y29uc3QgYlByZWYgPSBiLnN0YXJ0c1dpdGgoXCItXCIpO1xuXHRcdFx0aWYgKGFQcmVmID09PSBiUHJlZikgcmV0dXJuIGEgPCBiID8gLTEgOiAxO1xuXHRcdFx0cmV0dXJuIGJQcmVmID8gLTEgOiAxO1xuXHRcdH0pO1xuXHRcdGN1c3RvbVByb3BzLnNvcnQoKTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2Ygc3RhbmRhcmRQcm9wcykgeWllbGQgcHJvcDtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgY3VzdG9tUHJvcHMpIHlpZWxkIHByb3A7XG5cdH1cblx0KnZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGZvciAoY29uc3Qga2V5IG9mIHRoaXMua2V5cygpKSB5aWVsZCB0aGlzLmdldEFsbChrZXkpO1xuXHR9XG5cdCplbnRyaWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgdGhpcy5rZXlzKCkpIHlpZWxkIFtrZXksIHRoaXMuZ2V0QWxsKGtleSldO1xuXHR9XG5cdGZvckVhY2goY2FsbGJhY2spIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGNvbnN0IHRoaXNBcmcgPSBhcmd1bWVudHNbMV07XG5cdFx0Zm9yIChjb25zdCBba2V5LCB2YWxdIG9mIHRoaXMuZW50cmllcygpKSBjYWxsYmFjay5jYWxsKHRoaXNBcmcsIHZhbCwga2V5LCB0aGlzKTtcblx0fVxuXHRbU3ltYm9sLml0ZXJhdG9yXSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdHJldHVybiB0aGlzLmVudHJpZXMoKTtcblx0fVxufTtcbnZhciBTdHlsZVByb3BlcnR5TWFwID0gY2xhc3MgX1N0eWxlUHJvcGVydHlNYXAgZXh0ZW5kcyBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkge1xuXHRfY2FjaGUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdHJ1Y3RvcihzdHlsZSwgdG9rZW4pIHtcblx0XHRzdXBlcihudWxsLCBzdHlsZSwgdG9rZW4pO1xuXHRcdGlmICh0b2tlbiAhPT0gcHJpdmF0ZVRva2VuKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiSWxsZWdhbCBjb25zdHJ1Y3RvclwiKTtcblx0fVxuXHRnZXQocHJvcGVydHkpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0Y29uc3QgY3VycmVudFZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRjb25zdCBjYWNoZWQgPSB0aGlzLl9jYWNoZS5nZXQocHJvcExvd2VyKTtcblx0XHRpZiAoY2FjaGVkICYmIGNhY2hlZC5zZXJpYWxpemVkID09PSBjdXJyZW50VmFsdWUpIHJldHVybiBjYWNoZWQudmFsdWVzWzBdO1xuXHRcdGlmIChjYWNoZWQpIHRoaXMuX2NhY2hlLmRlbGV0ZShwcm9wTG93ZXIpO1xuXHRcdGlmICghY3VycmVudFZhbHVlKSByZXR1cm4gdm9pZCAwO1xuXHRcdGlmIChjc3NXaWRlS2V5d29yZHMuaGFzKGN1cnJlbnRWYWx1ZS50b0xvd2VyQ2FzZSgpLnRyaW0oKSkpIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKGN1cnJlbnRWYWx1ZS50cmltKCkpO1xuXHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgY3VycmVudFZhbHVlLCBmYWxzZSkpIHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGN1cnJlbnRWYWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRpZiAoaXNTaG9ydGhhbmRQcm9wZXJ0eShwcm9wTG93ZXIpKSB7XG5cdFx0XHRpZiAoY3VycmVudFZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCB2YWwyID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBjdXJyZW50VmFsdWUpWzBdO1xuXHRcdFx0XHRpZiAodmFsMikge1xuXHRcdFx0XHRcdHZhbDIuX2Fzc29jaWF0ZWRQcm9wZXJ0eSA9IHByb3BMb3dlcjtcblx0XHRcdFx0XHRyZXR1cm4gdmFsMjtcblx0XHRcdFx0fVxuXHRcdFx0fSBjYXRjaCAoZSkge31cblx0XHRcdGNvbnN0IHZhbCA9IG5ldyBDU1NTdHlsZVZhbHVlJDEoY3VycmVudFZhbHVlLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0dmFsLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRyZXR1cm4gdmFsO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgY3VycmVudFZhbHVlKVswXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cdGdldEFsbChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRpZiAoIXByb3BlcnR5KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiUHJvcGVydHkgbmFtZSBjYW5ub3QgYmUgbnVsbCBvciBlbXB0eVwiKTtcblx0XHRjb25zdCBwcm9wTG93ZXIgPSBwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wTG93ZXIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBVbnN1cHBvcnRlZCBwcm9wZXJ0eTogJHtwcm9wZXJ0eX1gKTtcblx0XHRjb25zdCBjdXJyZW50VmFsdWUgPSB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpO1xuXHRcdGNvbnN0IGNhY2hlZCA9IHRoaXMuX2NhY2hlLmdldChwcm9wTG93ZXIpO1xuXHRcdGlmIChjYWNoZWQgJiYgY2FjaGVkLnNlcmlhbGl6ZWQgPT09IGN1cnJlbnRWYWx1ZSkgcmV0dXJuIGNhY2hlZC52YWx1ZXM7XG5cdFx0aWYgKGNhY2hlZCkgdGhpcy5fY2FjaGUuZGVsZXRlKHByb3BMb3dlcik7XG5cdFx0aWYgKCFjdXJyZW50VmFsdWUpIHJldHVybiBbXTtcblx0XHRpZiAoaXNTaG9ydGhhbmRQcm9wZXJ0eShwcm9wTG93ZXIpKSB7XG5cdFx0XHRpZiAoY3VycmVudFZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCByZXN1bHRzID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBjdXJyZW50VmFsdWUpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHZhbDIgb2YgcmVzdWx0cykgdmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0cztcblx0XHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGN1cnJlbnRWYWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0cmV0dXJuIFt2YWxdO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgY3VycmVudFZhbHVlKTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHR9XG5cdGhhcyhwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRpZiAoIXByb3BlcnR5KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiUHJvcGVydHkgbmFtZSBjYW5ub3QgYmUgbnVsbCBvciBlbXB0eVwiKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcGVydHkudG9Mb3dlckNhc2UoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdHJldHVybiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpICE9PSBcIlwiO1xuXHR9XG5cdGdldCBzaXplKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRyZXR1cm4gdGhpcy5zdHlsZS5sZW5ndGg7XG5cdH1cblx0KmtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zdHlsZS5sZW5ndGg7IGkrKykgeWllbGQgdGhpcy5zdHlsZVtpXTtcblx0fVxuXHQqdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiB0aGlzLmtleXMoKSkgeWllbGQgdGhpcy5nZXRBbGwoa2V5KTtcblx0fVxuXHQqZW50cmllcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgdGhpcy5rZXlzKCkpIHlpZWxkIFtrZXksIHRoaXMuZ2V0QWxsKGtleSldO1xuXHR9XG5cdGZvckVhY2goY2FsbGJhY2spIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0Y29uc3QgdGhpc0FyZyA9IGFyZ3VtZW50c1sxXTtcblx0XHRmb3IgKGNvbnN0IFtrZXksIHZhbF0gb2YgdGhpcy5lbnRyaWVzKCkpIGNhbGxiYWNrLmNhbGwodGhpc0FyZywgdmFsLCBrZXksIHRoaXMpO1xuXHR9XG5cdHNldChwcm9wZXJ0eSwgLi4udmFsdWVzKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdGlmIChpc1Nob3J0aGFuZFByb3BlcnR5KHByb3BMb3dlcikpIHtcblx0XHRcdGZvciAoY29uc3QgdmFsIG9mIHZhbHVlcykgaWYgKHR5cGVvZiB2YWwgIT09IFwic3RyaW5nXCIgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NTdHlsZVZhbHVlJDEgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NLZXl3b3JkVmFsdWUgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NVbnBhcnNlZFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBDYW5ub3Qgc2V0IHNob3J0aGFuZCBwcm9wZXJ0eSAke3Byb3BlcnR5fSB3aXRoICR7dmFsLmNvbnN0cnVjdG9yLm5hbWV9YCk7XG5cdFx0fVxuXHRcdGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKSB7XG5cdFx0XHR0aGlzLmRlbGV0ZShwcm9wZXJ0eSk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgdmFsdWVzKTtcblx0XHR0aGlzLnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0dHJ5IHtcblx0XHRcdGxldCBwYXJzZWRWYWx1ZXM7XG5cdFx0XHRjb25zdCBpc1Nob3J0aGFuZCA9IGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKTtcblx0XHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgZmluYWxTdHJpbmcsIGZhbHNlKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0XHRpZiAoaXNTaG9ydGhhbmQpIHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBbdmFsXTtcblx0XHRcdH0gZWxzZSB0cnkge1xuXHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIGZpbmFsU3RyaW5nKTtcblx0XHRcdFx0aWYgKGlzU2hvcnRoYW5kKSBwYXJzZWRWYWx1ZXMgPSBwYXJzZWRWYWx1ZXMubWFwKCh2YWwpID0+IHtcblx0XHRcdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlIHx8IHZhbCBpbnN0YW5jZW9mIENTU1VucGFyc2VkVmFsdWUpIHJldHVybiB2YWw7XG5cdFx0XHRcdFx0Y29uc3QgZmFsbGJhY2sgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0XHRcdGZhbGxiYWNrLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRcdFx0cmV0dXJuIGZhbGxiYWNrO1xuXHRcdFx0XHR9KTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0aWYgKGlzU2hvcnRoYW5kKSB7XG5cdFx0XHRcdFx0Y29uc3QgdmFsID0gbmV3IENTU1N0eWxlVmFsdWUkMShmaW5hbFN0cmluZywgcHJpdmF0ZVRva2VuKTtcblx0XHRcdFx0XHR2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSA9IHByb3BMb3dlcjtcblx0XHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBbdmFsXTtcblx0XHRcdFx0fSBlbHNlIHRocm93IGU7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLl9jYWNoZS5zZXQocHJvcExvd2VyLCB7XG5cdFx0XHRcdHZhbHVlczogcGFyc2VkVmFsdWVzLFxuXHRcdFx0XHRzZXJpYWxpemVkOiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpXG5cdFx0XHR9KTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHR0aGlzLl9jYWNoZS5kZWxldGUocHJvcExvd2VyKTtcblx0XHR9XG5cdH1cblx0YXBwZW5kKHByb3BlcnR5LCAuLi52YWx1ZXMpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgQ2Fubm90IGFwcGVuZCB0byBzaG9ydGhhbmQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKCFsaXN0VmFsdWVkUHJvcGVydGllcy5oYXMocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgUHJvcGVydHkgaXMgbm90IGxpc3QtdmFsdWVkOiAke3Byb3BlcnR5fWApO1xuXHRcdGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdmFsdWVzKSB7XG5cdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5wYXJzZWRWYWx1ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgQ1NTVW5wYXJzZWRWYWx1ZVwiKTtcblx0XHRcdGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiICYmIHZhbC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwidmFyKFwiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgdmFyaWFibGUgcmVmZXJlbmNlXCIpO1xuXHRcdH1cblx0XHRpZiAoaXNQZW5kaW5nU3Vic3RpdHV0aW9uKHRoaXMuc3R5bGUsIHByb3BlcnR5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgdG8gYSB2YWx1ZSBjb250YWluaW5nIHZhcmlhYmxlIHJlZmVyZW5jZXNcIik7XG5cdFx0Y29uc3QgY3VycmVudFZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRjb25zdCBjYWNoZWQgPSB0aGlzLl9jYWNoZS5nZXQocHJvcExvd2VyKTtcblx0XHRsZXQgZXhpc3RpbmdWYWx1ZXMgPSBbXTtcblx0XHRpZiAoY2FjaGVkICYmIGNhY2hlZC5zZXJpYWxpemVkID09PSBjdXJyZW50VmFsdWUpIGV4aXN0aW5nVmFsdWVzID0gY2FjaGVkLnZhbHVlcztcblx0XHRlbHNlIGlmIChjdXJyZW50VmFsdWUpIHtcblx0XHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgY3VycmVudFZhbHVlLCBmYWxzZSkpIGV4aXN0aW5nVmFsdWVzID0gW25ldyBDU1NTdHlsZVZhbHVlJDEoY3VycmVudFZhbHVlLCBwcml2YXRlVG9rZW4pXTtcblx0XHRcdGVsc2UgdHJ5IHtcblx0XHRcdFx0ZXhpc3RpbmdWYWx1ZXMgPSBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIGN1cnJlbnRWYWx1ZSk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdGV4aXN0aW5nVmFsdWVzID0gW2N1cnJlbnRWYWx1ZV07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgWy4uLmV4aXN0aW5nVmFsdWVzLCAuLi52YWx1ZXNdKTtcblx0XHR0aGlzLnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0dHJ5IHtcblx0XHRcdGxldCBwYXJzZWRWYWx1ZXM7XG5cdFx0XHRpZiAoc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIGZpbmFsU3RyaW5nLCBmYWxzZSkpIHBhcnNlZFZhbHVlcyA9IFtuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pXTtcblx0XHRcdGVsc2UgcGFyc2VkVmFsdWVzID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0XHR0aGlzLl9jYWNoZS5zZXQocHJvcExvd2VyLCB7XG5cdFx0XHRcdHZhbHVlczogcGFyc2VkVmFsdWVzLFxuXHRcdFx0XHRzZXJpYWxpemVkOiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpXG5cdFx0XHR9KTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHR0aGlzLl9jYWNoZS5kZWxldGUocHJvcExvd2VyKTtcblx0XHR9XG5cdH1cblx0ZGVsZXRlKHByb3BlcnR5KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdHRoaXMuc3R5bGUucmVtb3ZlUHJvcGVydHkocHJvcGVydHkpO1xuXHRcdHRoaXMuX2NhY2hlLmRlbGV0ZShwcm9wTG93ZXIpO1xuXHR9XG5cdGNsZWFyKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHR0aGlzLnN0eWxlLmNzc1RleHQgPSBcIlwiO1xuXHRcdHRoaXMuX2NhY2hlLmNsZWFyKCk7XG5cdH1cbn07XG5TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkucHJvdG90eXBlW1N5bWJvbC5pdGVyYXRvcl0gPSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkucHJvdG90eXBlLmVudHJpZXM7XG5TdHlsZVByb3BlcnR5TWFwLnByb3RvdHlwZVtTeW1ib2wuaXRlcmF0b3JdID0gU3R5bGVQcm9wZXJ0eU1hcC5wcm90b3R5cGUuZW50cmllcztcbnZhciBjb2xvck5hbWVzID0ge1xuXHR0cmFuc3BhcmVudDogW1xuXHRcdDAsXG5cdFx0MCxcblx0XHQwLFxuXHRcdDBcblx0XSxcblx0YmxhY2s6IFtcblx0XHQwLFxuXHRcdDAsXG5cdFx0MFxuXHRdLFxuXHRzaWx2ZXI6IFtcblx0XHQxOTIsXG5cdFx0MTkyLFxuXHRcdDE5MlxuXHRdLFxuXHRncmF5OiBbXG5cdFx0MTI4LFxuXHRcdDEyOCxcblx0XHQxMjhcblx0XSxcblx0d2hpdGU6IFtcblx0XHQyNTUsXG5cdFx0MjU1LFxuXHRcdDI1NVxuXHRdLFxuXHRtYXJvb246IFtcblx0XHQxMjgsXG5cdFx0MCxcblx0XHQwXG5cdF0sXG5cdHJlZDogW1xuXHRcdDI1NSxcblx0XHQwLFxuXHRcdDBcblx0XSxcblx0cHVycGxlOiBbXG5cdFx0MTI4LFxuXHRcdDAsXG5cdFx0MTI4XG5cdF0sXG5cdGZ1Y2hzaWE6IFtcblx0XHQyNTUsXG5cdFx0MCxcblx0XHQyNTVcblx0XSxcblx0Z3JlZW46IFtcblx0XHQwLFxuXHRcdDEyOCxcblx0XHQwXG5cdF0sXG5cdGxpbWU6IFtcblx0XHQwLFxuXHRcdDI1NSxcblx0XHQwXG5cdF0sXG5cdG9saXZlOiBbXG5cdFx0MTI4LFxuXHRcdDEyOCxcblx0XHQwXG5cdF0sXG5cdHllbGxvdzogW1xuXHRcdDI1NSxcblx0XHQyNTUsXG5cdFx0MFxuXHRdLFxuXHRuYXZ5OiBbXG5cdFx0MCxcblx0XHQwLFxuXHRcdDEyOFxuXHRdLFxuXHRibHVlOiBbXG5cdFx0MCxcblx0XHQwLFxuXHRcdDI1NVxuXHRdLFxuXHR0ZWFsOiBbXG5cdFx0MCxcblx0XHQxMjgsXG5cdFx0MTI4XG5cdF0sXG5cdGFxdWE6IFtcblx0XHQwLFxuXHRcdDI1NSxcblx0XHQyNTVcblx0XSxcblx0b3JhbmdlOiBbXG5cdFx0MjU1LFxuXHRcdDE2NSxcblx0XHQwXG5cdF1cbn07XG5mdW5jdGlvbiBwYXJzZUNTU1ZhbHVlKHByb3BlcnR5LCBjc3NUZXh0LCBmb3JjZUNvbG9yVmFsdWUgPSBmYWxzZSkge1xuXHRjb25zdCB0cmltbWVkID0gY3NzVGV4dC50cmltKCk7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wTG93ZXIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBVbnN1cHBvcnRlZCBwcm9wZXJ0eTogJHtwcm9wZXJ0eX1gKTtcblx0aWYgKHRyaW1tZWQgPT09IFwiXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJFbXB0eSBDU1MgdGV4dFwiKTtcblx0aWYgKHByb3BMb3dlci5zdGFydHNXaXRoKFwiLS1cIikpIHJldHVybiBwYXJzZVVucGFyc2VkVmFsdWUodG9rZW5pemVTdHJpbmcodHJpbW1lZCkpO1xuXHRpZiAoIXRyaW1tZWQudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHtcblx0XHRjb25zdCBkdW1teSA9IGdldER1bW15U3R5bGUoKTtcblx0XHRkdW1teS5jc3NUZXh0ID0gXCJcIjtcblx0XHR0cnkge1xuXHRcdFx0ZHVtbXkuc2V0UHJvcGVydHkocHJvcGVydHksIHRyaW1tZWQpO1xuXHRcdFx0aWYgKGR1bW15LmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpID09PSBcIlwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBJbnZhbGlkIHZhbHVlIGZvciBwcm9wZXJ0eSAke3Byb3BlcnR5fTogJHtjc3NUZXh0fWApO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2Nzc1RleHR9YCk7XG5cdFx0fVxuXHR9XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHBhcnNlQ1NTTnVtZXJpY1ZhbHVlKHRyaW1tZWQpO1xuXHR9IGNhdGNoIChlKSB7fVxuXHRjb25zdCB0b2tlbnMgPSB0b2tlbml6ZVN0cmluZyh0cmltbWVkKTtcblx0aWYgKHRva2Vucy5sZW5ndGggPT09IDApIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbnZhbGlkIENTUyB2YWx1ZVwiKTtcblx0aWYgKHRva2Vucy5zb21lKCh0KSA9PiB0IGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiB0LnZhbHVlLnRvTG93ZXJDYXNlKCkgPT09IFwidmFyXCIpKSByZXR1cm4gcGFyc2VVbnBhcnNlZFZhbHVlKHRva2Vucyk7XG5cdGlmIChwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpID09PSBcInRyYW5zZm9ybVwiIHx8IGlzVHJhbnNmb3JtVmFsdWUodG9rZW5zKSkgdHJ5IHtcblx0XHRyZXR1cm4gcGFyc2VUcmFuc2Zvcm1WYWx1ZSh0b2tlbnMpO1xuXHR9IGNhdGNoIChlKSB7fVxuXHRpZiAoZm9yY2VDb2xvclZhbHVlICYmIGlzQ29sb3JWYWx1ZSh0b2tlbnMsIHRyaW1tZWQpKSB0cnkge1xuXHRcdHJldHVybiBwYXJzZUNvbG9yVmFsdWUodG9rZW5zLCB0cmltbWVkKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHR9XG5cdGlmIChpc0ltYWdlVmFsdWUodG9rZW5zLCB0cmltbWVkKSkgcmV0dXJuIG5ldyBDU1NJbWFnZVZhbHVlKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRpZiAodG9rZW5zLmxlbmd0aCA9PT0gMSAmJiB0b2tlbnNbMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuKSB7XG5cdFx0aWYgKGNvbG9yTmFtZXNbdG9rZW5zWzBdLnZhbHVlLnRvTG93ZXJDYXNlKCldKSByZXR1cm4gbmV3IENTU1N0eWxlVmFsdWUkMSh0cmltbWVkLCAvKiBAX19QVVJFX18gKi8gU3ltYm9sLmZvcihcImNzcy10eXBlZC1vbS1wb2x5ZmlsbC1wcml2YXRlLXRva2VuXCIpKTtcblx0XHRyZXR1cm4gbmV3IENTU0tleXdvcmRWYWx1ZSh0b2tlbnNbMF0udmFsdWUpO1xuXHR9XG5cdHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xufVxuZnVuY3Rpb24gdG9rZW5zVG9TdHJpbmcodG9rZW5zKSB7XG5cdHJldHVybiB0b2tlbnMubWFwKCh0KSA9PiB7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pIHJldHVybiBcIiBcIjtcblx0XHRpZiAodCBpbnN0YW5jZW9mIERlbGltVG9rZW4pIHJldHVybiB0LnZhbHVlO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgSWRlbnRUb2tlbikgcmV0dXJuIHQudmFsdWU7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0oYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX1gO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgUGVyY2VudGFnZVRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0lYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0ke3QudW5pdH1gO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgQ29tbWFUb2tlbikgcmV0dXJuIFwiLFwiO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4pIHJldHVybiBcIihcIjtcblx0XHRpZiAodCBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikgcmV0dXJuIFwiKVwiO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgVXJsVG9rZW4pIHJldHVybiBgdXJsKCR7dC52YWx1ZX0pYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIFN0cmluZ1Rva2VuKSByZXR1cm4gYFwiJHt0LnZhbHVlfVwiYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIEhhc2hUb2tlbikgcmV0dXJuIGAjJHt0LnZhbHVlfWA7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBBdEtleXdvcmRUb2tlbikgcmV0dXJuIGBAJHt0LnZhbHVlfWA7XG5cdFx0cmV0dXJuIFwiXCI7XG5cdH0pLmpvaW4oXCJcIikudHJpbSgpO1xufVxuZnVuY3Rpb24gcGFyc2VBbGxDU1NWYWx1ZXMocHJvcGVydHksIGNzc1RleHQsIGZvcmNlQ29sb3JWYWx1ZSA9IGZhbHNlKSB7XG5cdGNvbnN0IHRyaW1tZWQgPSBjc3NUZXh0LnRyaW0oKTtcblx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRpZiAodHJpbW1lZCA9PT0gXCJcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkVtcHR5IENTUyB0ZXh0XCIpO1xuXHRpZiAoIWxpc3RWYWx1ZWRQcm9wZXJ0aWVzLmhhcyhwcm9wTG93ZXIpKSByZXR1cm4gW3BhcnNlQ1NTVmFsdWUocHJvcGVydHksIHRyaW1tZWQsIGZvcmNlQ29sb3JWYWx1ZSldO1xuXHRpZiAoIXRyaW1tZWQudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHtcblx0XHRjb25zdCBkdW1teSA9IGdldER1bW15U3R5bGUoKTtcblx0XHRkdW1teS5jc3NUZXh0ID0gXCJcIjtcblx0XHR0cnkge1xuXHRcdFx0ZHVtbXkuc2V0UHJvcGVydHkocHJvcGVydHksIHRyaW1tZWQpO1xuXHRcdFx0aWYgKGR1bW15LmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpID09PSBcIlwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBJbnZhbGlkIHZhbHVlIGZvciBwcm9wZXJ0eSAke3Byb3BlcnR5fTogJHtjc3NUZXh0fWApO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2Nzc1RleHR9YCk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHRva2VucyA9IHRva2VuaXplU3RyaW5nKHRyaW1tZWQpO1xuXHRjb25zdCBwYXJ0cyA9IFtdO1xuXHRsZXQgY3VycmVudFBhcnQgPSBbXTtcblx0bGV0IHBhcmVuTGV2ZWwgPSAwO1xuXHRmb3IgKGNvbnN0IHRva2VuIG9mIHRva2VucykgaWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdG9rZW4gaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSB7XG5cdFx0cGFyZW5MZXZlbCsrO1xuXHRcdGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKSB7XG5cdFx0cGFyZW5MZXZlbC0tO1xuXHRcdGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgQ29tbWFUb2tlbiAmJiBwYXJlbkxldmVsID09PSAwKSB7XG5cdFx0cGFydHMucHVzaChjdXJyZW50UGFydCk7XG5cdFx0Y3VycmVudFBhcnQgPSBbXTtcblx0fSBlbHNlIGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHRpZiAoY3VycmVudFBhcnQubGVuZ3RoID4gMCkgcGFydHMucHVzaChjdXJyZW50UGFydCk7XG5cdHJldHVybiBwYXJ0cy5tYXAoKHBhcnQpID0+IHtcblx0XHRyZXR1cm4gcGFyc2VDU1NWYWx1ZShwcm9wZXJ0eSwgdG9rZW5zVG9TdHJpbmcocGFydCksIGZvcmNlQ29sb3JWYWx1ZSk7XG5cdH0pO1xufVxucmVnaXN0ZXJQYXJzZXJzKHBhcnNlQ1NTVmFsdWUsIHBhcnNlQWxsQ1NTVmFsdWVzKTtcbnJlZ2lzdGVyQ29sb3JQYXJzZXIocGFyc2VDb2xvcik7XG5mdW5jdGlvbiBwYXJzZUNvbG9yKGNzc1RleHQpIHtcblx0Y29uc3QgdHJpbW1lZCA9IGNzc1RleHQudHJpbSgpO1xuXHRyZXR1cm4gcGFyc2VDb2xvclZhbHVlKHRva2VuaXplU3RyaW5nKHRyaW1tZWQpLCB0cmltbWVkKTtcbn1cbmZ1bmN0aW9uIGlzVHJhbnNmb3JtVmFsdWUodG9rZW5zKSB7XG5cdGNvbnN0IHRyYW5zZm9ybUZuTmFtZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJ0cmFuc2xhdGVcIixcblx0XHRcInRyYW5zbGF0ZTNkXCIsXG5cdFx0XCJ0cmFuc2xhdGV4XCIsXG5cdFx0XCJ0cmFuc2xhdGV5XCIsXG5cdFx0XCJ0cmFuc2xhdGV6XCIsXG5cdFx0XCJyb3RhdGVcIixcblx0XHRcInJvdGF0ZTNkXCIsXG5cdFx0XCJzY2FsZVwiLFxuXHRcdFwic2NhbGUzZFwiLFxuXHRcdFwic2NhbGV4XCIsXG5cdFx0XCJzY2FsZXlcIixcblx0XHRcInNjYWxlelwiLFxuXHRcdFwic2tld1wiLFxuXHRcdFwic2tld3hcIixcblx0XHRcInNrZXd5XCIsXG5cdFx0XCJwZXJzcGVjdGl2ZVwiLFxuXHRcdFwibWF0cml4XCIsXG5cdFx0XCJtYXRyaXgzZFwiXG5cdF0pO1xuXHRyZXR1cm4gdG9rZW5zLnNvbWUoKHQpID0+IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuICYmIHRyYW5zZm9ybUZuTmFtZXMuaGFzKHQudmFsdWUudG9Mb3dlckNhc2UoKSkpO1xufVxuZnVuY3Rpb24gaXNDb2xvclZhbHVlKHRva2VucywgY3NzVGV4dCkge1xuXHRpZiAoY3NzVGV4dC5zdGFydHNXaXRoKFwiI1wiKSkgcmV0dXJuIHRydWU7XG5cdGlmICh0b2tlbnMubGVuZ3RoID09PSAxICYmIHRva2Vuc1swXSBpbnN0YW5jZW9mIElkZW50VG9rZW4gJiYgY29sb3JOYW1lc1t0b2tlbnNbMF0udmFsdWUudG9Mb3dlckNhc2UoKV0pIHJldHVybiB0cnVlO1xuXHRjb25zdCBjb2xvckZuTmFtZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJyZ2JcIixcblx0XHRcInJnYmFcIixcblx0XHRcImhzbFwiLFxuXHRcdFwiaHNsYVwiLFxuXHRcdFwiaHdiXCIsXG5cdFx0XCJsYWJcIixcblx0XHRcImxjaFwiLFxuXHRcdFwib2tsYWJcIixcblx0XHRcIm9rbGNoXCIsXG5cdFx0XCJjb2xvclwiXG5cdF0pO1xuXHRyZXR1cm4gdG9rZW5zLnNvbWUoKHQpID0+IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuICYmIGNvbG9yRm5OYW1lcy5oYXModC52YWx1ZS50b0xvd2VyQ2FzZSgpKSk7XG59XG5mdW5jdGlvbiBpc0ltYWdlVmFsdWUodG9rZW5zLCBjc3NUZXh0KSB7XG5cdGlmICh0b2tlbnMuc29tZSgodCkgPT4gdCBpbnN0YW5jZW9mIFVybFRva2VuKSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IGltYWdlRm5OYW1lcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XHRcInVybFwiLFxuXHRcdFwibGluZWFyLWdyYWRpZW50XCIsXG5cdFx0XCJyYWRpYWwtZ3JhZGllbnRcIixcblx0XHRcImNvbmljLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctbGluZWFyLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctcmFkaWFsLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctY29uaWMtZ3JhZGllbnRcIixcblx0XHRcImltYWdlXCIsXG5cdFx0XCJlbGVtZW50XCIsXG5cdFx0XCJjcm9zcy1mYWRlXCIsXG5cdFx0XCJpbWFnZS1zZXRcIlxuXHRdKTtcblx0cmV0dXJuIHRva2Vucy5zb21lKCh0KSA9PiB0IGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiBpbWFnZUZuTmFtZXMuaGFzKHQudmFsdWUudG9Mb3dlckNhc2UoKSkpO1xufVxuZnVuY3Rpb24gcGFyc2VUcmFuc2Zvcm1WYWx1ZSh0b2tlbnMpIHtcblx0Y29uc3QgY29tcG9uZW50cyA9IFtdO1xuXHRsZXQgaSA9IDA7XG5cdHdoaWxlIChpIDwgdG9rZW5zLmxlbmd0aCkge1xuXHRcdGNvbnN0IHRva2VuID0gdG9rZW5zW2ldO1xuXHRcdGlmICh0b2tlbiBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikge1xuXHRcdFx0aSsrO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmICghKHRva2VuIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbikpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIHRyYW5zZm9ybSBmdW5jdGlvblwiKTtcblx0XHRjb25zdCBuYW1lID0gdG9rZW4udmFsdWUudG9Mb3dlckNhc2UoKTtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0aSsrO1xuXHRcdGxldCBwYXJlbkxldmVsID0gMTtcblx0XHR3aGlsZSAoaSA8IHRva2Vucy5sZW5ndGggJiYgcGFyZW5MZXZlbCA+IDApIHtcblx0XHRcdGNvbnN0IGFyZ1Rva2VuID0gdG9rZW5zW2ldO1xuXHRcdFx0aWYgKGFyZ1Rva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgYXJnVG9rZW4gaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSBwYXJlbkxldmVsKys7XG5cdFx0XHRlbHNlIGlmIChhcmdUb2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikgcGFyZW5MZXZlbC0tO1xuXHRcdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSBhcmdzLnB1c2goYXJnVG9rZW4pO1xuXHRcdFx0aSsrO1xuXHRcdH1cblx0XHRjb21wb25lbnRzLnB1c2gocGFyc2VUcmFuc2Zvcm1Db21wb25lbnQobmFtZSwgYXJncykpO1xuXHR9XG5cdHJldHVybiBuZXcgQ1NTVHJhbnNmb3JtVmFsdWUoY29tcG9uZW50cyk7XG59XG52YXIgcmVpZnlHZW5lcmljID0gKHRva2VucywgZmFzdFBhdGgpID0+IHtcblx0aWYgKCF0b2tlbnMgfHwgdG9rZW5zLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiTWlzc2luZyB0cmFuc2Zvcm0gYXJndW1lbnRcIik7XG5cdGlmICh0b2tlbnMubGVuZ3RoID09PSAxKSB7XG5cdFx0Y29uc3QgcmVzID0gZmFzdFBhdGgodG9rZW5zWzBdKTtcblx0XHRpZiAocmVzKSByZXR1cm4gcmVzO1xuXHR9XG5cdGNvbnN0IGNzc1RleHQgPSB0b2tlbnNUb1N0cmluZyh0b2tlbnMpO1xuXHR0cnkge1xuXHRcdHJldHVybiBwYXJzZUNTU051bWVyaWNWYWx1ZShjc3NUZXh0KTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcIkludmFsaWQgdHJhbnNmb3JtIGFyZ3VtZW50XCIpO1xuXHR9XG59O1xudmFyIHJlaWZ5TGVuZ3RoUGVyY2VudCA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHtcblx0XHRpZiAodC52YWx1ZSA9PT0gMCkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJFeHBlY3RlZCBsZW5ndGggb3IgcGVyY2VudGFnZSwgZ290IG51bWJlclwiKTtcblx0fVxuXHRpZiAodCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdGlmICh0IGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgdC51bml0KTtcblx0cmV0dXJuIG51bGw7XG59KTtcbnZhciByZWlmeUxlbmd0aCA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHtcblx0XHRpZiAodC52YWx1ZSA9PT0gMCkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJFeHBlY3RlZCBsZW5ndGgsIGdvdCBudW1iZXJcIik7XG5cdH1cblx0aWYgKHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCB0LnVuaXQpO1xuXHRyZXR1cm4gbnVsbDtcbn0pO1xudmFyIHJlaWZ5QW5nbGUgPSAodG9rZW5zKSA9PiByZWlmeUdlbmVyaWModG9rZW5zLCAodCkgPT4ge1xuXHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSB7XG5cdFx0aWYgKHQudmFsdWUgPT09IDApIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJkZWdcIik7XG5cdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihcIkV4cGVjdGVkIGFuZ2xlLCBnb3QgbnVtYmVyXCIpO1xuXHR9XG5cdGlmICh0IGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgdC51bml0KTtcblx0cmV0dXJuIG51bGw7XG59KTtcbnZhciByZWlmeU51bWJlciA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgXCJudW1iZXJcIik7XG5cdHJldHVybiBudWxsO1xufSk7XG5mdW5jdGlvbiBwYXJzZVRyYW5zZm9ybUNvbXBvbmVudChuYW1lLCBhcmdUb2tlbnMpIHtcblx0Y29uc3QgYXJncyA9IFtdO1xuXHRsZXQgY3VycmVudEFyZyA9IFtdO1xuXHRsZXQgcGFyZW5MZXZlbCA9IDA7XG5cdGZvciAoY29uc3QgdG9rZW4gb2YgYXJnVG9rZW5zKSBpZiAodG9rZW4gaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHtcblx0XHRwYXJlbkxldmVsKys7XG5cdFx0Y3VycmVudEFyZy5wdXNoKHRva2VuKTtcblx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdHBhcmVuTGV2ZWwtLTtcblx0XHRjdXJyZW50QXJnLnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgQ29tbWFUb2tlbiAmJiBwYXJlbkxldmVsID09PSAwKSB7XG5cdFx0YXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRcdGN1cnJlbnRBcmcgPSBbXTtcblx0fSBlbHNlIGlmICghKHRva2VuIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuICYmIGN1cnJlbnRBcmcubGVuZ3RoID09PSAwKSkgY3VycmVudEFyZy5wdXNoKHRva2VuKTtcblx0aWYgKGN1cnJlbnRBcmcubGVuZ3RoID4gMCkgYXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRzd2l0Y2ggKG5hbWUpIHtcblx0XHRjYXNlIFwidHJhbnNsYXRlXCI6IHJldHVybiBuZXcgQ1NTVHJhbnNsYXRlKHJlaWZ5TGVuZ3RoUGVyY2VudChhcmdzWzBdKSwgYXJnc1sxXSA/IHJlaWZ5TGVuZ3RoUGVyY2VudChhcmdzWzFdKSA6IG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpKTtcblx0XHRjYXNlIFwidHJhbnNsYXRlM2RcIjogcmV0dXJuIG5ldyBDU1NUcmFuc2xhdGUocmVpZnlMZW5ndGhQZXJjZW50KGFyZ3NbMF0pLCByZWlmeUxlbmd0aFBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5TGVuZ3RoKGFyZ3NbMl0pKTtcblx0XHRjYXNlIFwidHJhbnNsYXRleFwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShyZWlmeUxlbmd0aFBlcmNlbnQoYXJnc1swXSksIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpKTtcblx0XHRjYXNlIFwidHJhbnNsYXRleVwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKSwgcmVpZnlMZW5ndGhQZXJjZW50KGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwidHJhbnNsYXRlelwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwicHhcIiksIHJlaWZ5TGVuZ3RoKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRlXCI6IHJldHVybiBuZXcgQ1NTUm90YXRlKHJlaWZ5QW5nbGUoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJyb3RhdGUzZFwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZShyZWlmeU51bWJlcihhcmdzWzBdKSwgcmVpZnlOdW1iZXIoYXJnc1sxXSksIHJlaWZ5TnVtYmVyKGFyZ3NbMl0pLCByZWlmeUFuZ2xlKGFyZ3NbM10pKTtcblx0XHRjYXNlIFwicm90YXRleFwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgxLCAwLCAwLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRleVwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgwLCAxLCAwLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRlelwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgwLCAwLCAxLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwic2NhbGVcIjogcmV0dXJuIG5ldyBDU1NTY2FsZShyZWlmeU51bWJlcihhcmdzWzBdKSwgYXJnc1sxXSA/IHJlaWZ5TnVtYmVyKGFyZ3NbMV0pIDogcmVpZnlOdW1iZXIoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJzY2FsZTNkXCI6IHJldHVybiBuZXcgQ1NTU2NhbGUocmVpZnlOdW1iZXIoYXJnc1swXSksIHJlaWZ5TnVtYmVyKGFyZ3NbMV0pLCByZWlmeU51bWJlcihhcmdzWzJdKSk7XG5cdFx0Y2FzZSBcInNjYWxleFwiOiByZXR1cm4gbmV3IENTU1NjYWxlKHJlaWZ5TnVtYmVyKGFyZ3NbMF0pLCAxKTtcblx0XHRjYXNlIFwic2NhbGV5XCI6IHJldHVybiBuZXcgQ1NTU2NhbGUoMSwgcmVpZnlOdW1iZXIoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJzY2FsZXpcIjogcmV0dXJuIG5ldyBDU1NTY2FsZSgxLCAxLCByZWlmeU51bWJlcihhcmdzWzBdKSk7XG5cdFx0Y2FzZSBcInNrZXdcIjogcmV0dXJuIG5ldyBDU1NTa2V3KHJlaWZ5QW5nbGUoYXJnc1swXSksIGFyZ3NbMV0gPyByZWlmeUFuZ2xlKGFyZ3NbMV0pIDogbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwiZGVnXCIpKTtcblx0XHRjYXNlIFwic2tld3hcIjogcmV0dXJuIG5ldyBDU1NTa2V3WChyZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwic2tld3lcIjogcmV0dXJuIG5ldyBDU1NTa2V3WShyZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicGVyc3BlY3RpdmVcIjogcmV0dXJuIG5ldyBDU1NQZXJzcGVjdGl2ZShhcmdzWzBdICYmIGFyZ3NbMF1bMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuICYmIGFyZ3NbMF1bMF0udmFsdWUudG9Mb3dlckNhc2UoKSA9PT0gXCJub25lXCIgPyBuZXcgQ1NTS2V5d29yZFZhbHVlKFwibm9uZVwiKSA6IHJlaWZ5TGVuZ3RoKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwibWF0cml4XCI6IHtcblx0XHRcdGNvbnN0IHZhbHMgPSBhcmdzLm1hcCgoYXJnKSA9PiB7XG5cdFx0XHRcdGlmIChhcmcubGVuZ3RoICE9PSAxIHx8ICEoYXJnWzBdIGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJJbnZhbGlkIG1hdHJpeCBhcmd1bWVudFwiKTtcblx0XHRcdFx0cmV0dXJuIGFyZ1swXS52YWx1ZTtcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NNYXRyaXhDb21wb25lbnQobmV3IERPTU1hdHJpeChbXG5cdFx0XHRcdHZhbHNbMF0sXG5cdFx0XHRcdHZhbHNbMV0sXG5cdFx0XHRcdHZhbHNbMl0sXG5cdFx0XHRcdHZhbHNbM10sXG5cdFx0XHRcdHZhbHNbNF0sXG5cdFx0XHRcdHZhbHNbNV1cblx0XHRcdF0pKTtcblx0XHR9XG5cdFx0Y2FzZSBcIm1hdHJpeDNkXCI6IHtcblx0XHRcdGNvbnN0IHZhbHMgPSBhcmdzLm1hcCgoYXJnKSA9PiB7XG5cdFx0XHRcdGlmIChhcmcubGVuZ3RoICE9PSAxIHx8ICEoYXJnWzBdIGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJJbnZhbGlkIG1hdHJpeCBhcmd1bWVudFwiKTtcblx0XHRcdFx0cmV0dXJuIGFyZ1swXS52YWx1ZTtcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NNYXRyaXhDb21wb25lbnQobmV3IERPTU1hdHJpeCh2YWxzKSk7XG5cdFx0fVxuXHRcdGRlZmF1bHQ6IHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5rbm93biB0cmFuc2Zvcm0gZnVuY3Rpb246ICR7bmFtZX1gKTtcblx0fVxufVxudmFyIHN5c3RlbUNvbG9ycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJjYW52YXNcIixcblx0XCJjYW52YXN0ZXh0XCIsXG5cdFwibGlua3RleHRcIixcblx0XCJ2aXNpdGVkdGV4dFwiLFxuXHRcImFjdGl2ZXRleHRcIixcblx0XCJidXR0b25mYWNlXCIsXG5cdFwiYnV0dG9udGV4dFwiLFxuXHRcImJ1dHRvbmJvcmRlclwiLFxuXHRcImZpZWxkXCIsXG5cdFwiZmllbGR0ZXh0XCIsXG5cdFwiaGlnaGxpZ2h0XCIsXG5cdFwiaGlnaGxpZ2h0dGV4dFwiLFxuXHRcInNlbGVjdGVkaXRlbVwiLFxuXHRcInNlbGVjdGVkaXRlbXRleHRcIixcblx0XCJtYXJrXCIsXG5cdFwibWFya3RleHRcIixcblx0XCJncmF5dGV4dFwiXG5dKTtcbmZ1bmN0aW9uIHBhcnNlQ29sb3JWYWx1ZSh0b2tlbnMsIGNzc1RleHQpIHtcblx0aWYgKGNzc1RleHQuc3RhcnRzV2l0aChcIiNcIikpIHtcblx0XHRjb25zdCBoZXggPSBjc3NUZXh0LnNsaWNlKDEpO1xuXHRcdGxldCByID0gMCwgZyA9IDAsIGIgPSAwLCBhID0gMTtcblx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gMyB8fCBoZXgubGVuZ3RoID09PSA0KSB7XG5cdFx0XHRyID0gcGFyc2VJbnQoaGV4WzBdICsgaGV4WzBdLCAxNik7XG5cdFx0XHRnID0gcGFyc2VJbnQoaGV4WzFdICsgaGV4WzFdLCAxNik7XG5cdFx0XHRiID0gcGFyc2VJbnQoaGV4WzJdICsgaGV4WzJdLCAxNik7XG5cdFx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gNCkgYSA9IHBhcnNlSW50KGhleFszXSArIGhleFszXSwgMTYpIC8gMjU1O1xuXHRcdH0gZWxzZSBpZiAoaGV4Lmxlbmd0aCA9PT0gNiB8fCBoZXgubGVuZ3RoID09PSA4KSB7XG5cdFx0XHRyID0gcGFyc2VJbnQoaGV4LnNsaWNlKDAsIDIpLCAxNik7XG5cdFx0XHRnID0gcGFyc2VJbnQoaGV4LnNsaWNlKDIsIDQpLCAxNik7XG5cdFx0XHRiID0gcGFyc2VJbnQoaGV4LnNsaWNlKDQsIDYpLCAxNik7XG5cdFx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gOCkgYSA9IHBhcnNlSW50KGhleC5zbGljZSg2LCA4KSwgMTYpIC8gMjU1O1xuXHRcdH0gZWxzZSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBoZXggY29sb3JcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRyZXR1cm4gbmV3IENTU1JHQihuZXcgQ1NTVW5pdFZhbHVlJDEociwgXCJudW1iZXJcIiksIG5ldyBDU1NVbml0VmFsdWUkMShnLCBcIm51bWJlclwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKGIsIFwibnVtYmVyXCIpLCBhKTtcblx0fVxuXHRpZiAodG9rZW5zLmxlbmd0aCA9PT0gMSAmJiB0b2tlbnNbMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuKSB7XG5cdFx0Y29uc3QgbmFtZSA9IHRva2Vuc1swXS52YWx1ZS50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmIChjb2xvck5hbWVzW25hbWVdKSB7XG5cdFx0XHRjb25zdCByZ2IgPSBjb2xvck5hbWVzW25hbWVdO1xuXHRcdFx0Y29uc3QgYWxwaGEgPSByZ2JbM10gIT09IHZvaWQgMCA/IHJnYlszXSA6IDE7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1JHQihuZXcgQ1NTVW5pdFZhbHVlJDEocmdiWzBdLCBcIm51bWJlclwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKHJnYlsxXSwgXCJudW1iZXJcIiksIG5ldyBDU1NVbml0VmFsdWUkMShyZ2JbMl0sIFwibnVtYmVyXCIpLCBhbHBoYSk7XG5cdFx0fVxuXHRcdGlmIChzeXN0ZW1Db2xvcnMuaGFzKG5hbWUpKSByZXR1cm4gbmV3IENTU0tleXdvcmRWYWx1ZShuYW1lKTtcblx0fVxuXHRpZiAodG9rZW5zWzBdIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbikge1xuXHRcdGNvbnN0IG5hbWUgPSB0b2tlbnNbMF0udmFsdWUudG9Mb3dlckNhc2UoKTtcblx0XHRsZXQgcGFyZW5MZXZlbCA9IDE7XG5cdFx0bGV0IGogPSAxO1xuXHRcdHdoaWxlIChqIDwgdG9rZW5zLmxlbmd0aCAmJiBwYXJlbkxldmVsID4gMCkge1xuXHRcdFx0Y29uc3QgdCA9IHRva2Vuc1tqXTtcblx0XHRcdGlmICh0IGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdCBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHBhcmVuTGV2ZWwrKztcblx0XHRcdGVsc2UgaWYgKHQgaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHBhcmVuTGV2ZWwtLTtcblx0XHRcdGorKztcblx0XHR9XG5cdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiVW5tYXRjaGVkIHBhcmVudGhlc2lzXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0Zm9yIChsZXQgayA9IGo7IGsgPCB0b2tlbnMubGVuZ3RoOyBrKyspIGlmICghKHRva2Vuc1trXSBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJFeHRyYSB0b2tlbnMgYWZ0ZXIgY29sb3IgZnVuY3Rpb25cIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRjb25zdCBhcmdzID0gdG9rZW5zLnNsaWNlKDEsIGogLSAxKS5maWx0ZXIoKHQpID0+ICEodCBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbiB8fCB0IGluc3RhbmNlb2YgQ29tbWFUb2tlbiB8fCB0IGluc3RhbmNlb2YgRGVsaW1Ub2tlbiAmJiB0LnZhbHVlID09PSBcIi9cIikpO1xuXHRcdGNvbnN0IHJlaWZ5QXJnID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgY29sb3IgYXJndW1lbnRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRcdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgXCJudW1iZXJcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHQudmFsdWUsIHQudW5pdCk7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKHQudmFsdWUpO1xuXHRcdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIkludmFsaWQgY29sb3IgYXJndW1lbnRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5UGVyY2VudCA9ICh0LCBkZWZhdWx0VmFsKSA9PiB7XG5cdFx0XHRpZiAoIXQpIHtcblx0XHRcdFx0aWYgKGRlZmF1bHRWYWwgIT09IHZvaWQgMCkgcmV0dXJuIGRlZmF1bHRWYWw7XG5cdFx0XHRcdHRocm93IG5ldyBET01FeGNlcHRpb24oXCJNaXNzaW5nIGFyZ3VtZW50XCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHR9XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gdC52YWx1ZTtcblx0XHRcdHJldHVybiByZWlmeUFyZyh0KTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5SFNMSHVlID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgaHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gdC52YWx1ZTtcblx0XHRcdHJldHVybiByZWlmeUFyZyh0KTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5SFdCSHVlID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgaHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHQudmFsdWUsIFwiZGVnXCIpO1xuXHRcdFx0Y29uc3QgciA9IHJlaWZ5QXJnKHQpO1xuXHRcdFx0aWYgKCEociBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIGh1ZVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRcdFx0cmV0dXJuIHI7XG5cdFx0fTtcblx0XHRzd2l0Y2ggKG5hbWUpIHtcblx0XHRcdGNhc2UgXCJyZ2JcIjpcblx0XHRcdGNhc2UgXCJyZ2JhXCI6IHJldHVybiBuZXcgQ1NTUkdCKHJlaWZ5QXJnKGFyZ3NbMF0pLCByZWlmeUFyZyhhcmdzWzFdKSwgcmVpZnlBcmcoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwiaHNsXCI6XG5cdFx0XHRjYXNlIFwiaHNsYVwiOiByZXR1cm4gbmV3IENTU0hTTChyZWlmeUhTTEh1ZShhcmdzWzBdKSwgcmVpZnlQZXJjZW50KGFyZ3NbMV0pLCByZWlmeVBlcmNlbnQoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwiaHdiXCI6IHJldHVybiBuZXcgQ1NTSFdCKHJlaWZ5SFdCSHVlKGFyZ3NbMF0pLCByZWlmeVBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5UGVyY2VudChhcmdzWzJdKSwgcmVpZnlQZXJjZW50KGFyZ3NbM10sIDEpKTtcblx0XHRcdGNhc2UgXCJsYWJcIjogcmV0dXJuIG5ldyBDU1NMYWIocmVpZnlQZXJjZW50KGFyZ3NbMF0pLCByZWlmeUFyZyhhcmdzWzFdKSwgcmVpZnlBcmcoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwibGNoXCI6IHJldHVybiBuZXcgQ1NTTENIKHJlaWZ5UGVyY2VudChhcmdzWzBdKSwgcmVpZnlQZXJjZW50KGFyZ3NbMV0pLCByZWlmeUhTTEh1ZShhcmdzWzJdKSwgcmVpZnlQZXJjZW50KGFyZ3NbM10sIDEpKTtcblx0XHRcdGNhc2UgXCJva2xhYlwiOiByZXR1cm4gbmV3IENTU09LTGFiKHJlaWZ5UGVyY2VudChhcmdzWzBdKSwgcmVpZnlBcmcoYXJnc1sxXSksIHJlaWZ5QXJnKGFyZ3NbMl0pLCByZWlmeVBlcmNlbnQoYXJnc1szXSwgMSkpO1xuXHRcdFx0Y2FzZSBcIm9rbGNoXCI6IHJldHVybiBuZXcgQ1NTT0tMQ0gocmVpZnlQZXJjZW50KGFyZ3NbMF0pLCByZWlmeVBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5SFNMSHVlKGFyZ3NbMl0pLCByZWlmeVBlcmNlbnQoYXJnc1szXSwgMSkpO1xuXHRcdFx0Y2FzZSBcImNvbG9yXCI6IHtcblx0XHRcdFx0Y29uc3QgY29sb3JTcGFjZSA9IGFyZ3NbMF07XG5cdFx0XHRcdGNvbnN0IGNoYW5uZWxzID0gYXJncy5zbGljZSgxLCA0KS5tYXAocmVpZnlBcmcpO1xuXHRcdFx0XHRjb25zdCBhbHBoYSA9IHJlaWZ5UGVyY2VudChhcmdzWzRdLCAxKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBDU1NDb2xvcihuZXcgQ1NTS2V5d29yZFZhbHVlKGNvbG9yU3BhY2UudmFsdWUpLCBjaGFubmVscywgYWxwaGEpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBjb2xvciB2YWx1ZVwiLCBcIlN5bnRheEVycm9yXCIpO1xufVxuZnVuY3Rpb24gcGFyc2VVbnBhcnNlZFZhbHVlKHRva2Vucykge1xuXHRjb25zdCBzZWdtZW50cyA9IFtdO1xuXHRsZXQgY3VycmVudFN0ciA9IFwiXCI7XG5cdGxldCBpID0gMDtcblx0d2hpbGUgKGkgPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnNbaV07XG5cdFx0aWYgKHRva2VuIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiB0b2tlbi52YWx1ZS50b0xvd2VyQ2FzZSgpID09PSBcInZhclwiKSB7XG5cdFx0XHRpZiAoY3VycmVudFN0ciAhPT0gXCJcIikge1xuXHRcdFx0XHRzZWdtZW50cy5wdXNoKGN1cnJlbnRTdHIpO1xuXHRcdFx0XHRjdXJyZW50U3RyID0gXCJcIjtcblx0XHRcdH1cblx0XHRcdGkrKztcblx0XHRcdGNvbnN0IHZhckFyZ3MgPSBbXTtcblx0XHRcdGxldCBwYXJlbkxldmVsID0gMTtcblx0XHRcdHdoaWxlIChpIDwgdG9rZW5zLmxlbmd0aCAmJiBwYXJlbkxldmVsID4gMCkge1xuXHRcdFx0XHRjb25zdCB0ID0gdG9rZW5zW2ldO1xuXHRcdFx0XHRpZiAodCBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuIHx8IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSBwYXJlbkxldmVsKys7XG5cdFx0XHRcdGVsc2UgaWYgKHQgaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHBhcmVuTGV2ZWwtLTtcblx0XHRcdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSB2YXJBcmdzLnB1c2godCk7XG5cdFx0XHRcdGkrKztcblx0XHRcdH1cblx0XHRcdGNvbnN0IHZhck5hbWVUb2tlbiA9IHZhckFyZ3MuZmlsdGVyKCh0KSA9PiAhKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4gfHwgdCBpbnN0YW5jZW9mIENvbW1hVG9rZW4pKVswXTtcblx0XHRcdGlmICghKHZhck5hbWVUb2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHx8ICF2YXJOYW1lVG9rZW4udmFsdWUuc3RhcnRzV2l0aChcIi0tXCIpKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ2YXIoKSBmaXJzdCBhcmd1bWVudCBtdXN0IGJlIGEgY3VzdG9tIHByb3BlcnR5IG5hbWVcIik7XG5cdFx0XHRsZXQgZmFsbGJhY2sgPSBudWxsO1xuXHRcdFx0Y29uc3QgY29tbWFJbmRleCA9IHZhckFyZ3MuZmluZEluZGV4KCh0KSA9PiB0IGluc3RhbmNlb2YgQ29tbWFUb2tlbik7XG5cdFx0XHRpZiAoY29tbWFJbmRleCAhPT0gLTEpIGZhbGxiYWNrID0gcGFyc2VVbnBhcnNlZFZhbHVlKHZhckFyZ3Muc2xpY2UoY29tbWFJbmRleCArIDEpKTtcblx0XHRcdHNlZ21lbnRzLnB1c2gobmV3IENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUodmFyTmFtZVRva2VuLnZhbHVlLCBmYWxsYmFjaykpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIgXCI7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIERlbGltVG9rZW4pIGN1cnJlbnRTdHIgKz0gdG9rZW4udmFsdWU7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIGN1cnJlbnRTdHIgKz0gdG9rZW4udmFsdWU7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIGN1cnJlbnRTdHIgKz0gYCR7dG9rZW4udmFsdWV9KGA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIE51bWJlclRva2VuKSBjdXJyZW50U3RyICs9IGAke3Rva2VuLnZhbHVlfWA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgY3VycmVudFN0ciArPSBgJHt0b2tlbi52YWx1ZX0lYDtcblx0XHRcdGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIGN1cnJlbnRTdHIgKz0gYCR7dG9rZW4udmFsdWV9JHt0b2tlbi51bml0fWA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIENvbW1hVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIsXCI7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSBjdXJyZW50U3RyICs9IFwiKFwiO1xuXHRcdFx0ZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIpXCI7XG5cdFx0XHRpKys7XG5cdFx0fVxuXHR9XG5cdGlmIChjdXJyZW50U3RyICE9PSBcIlwiKSBzZWdtZW50cy5wdXNoKGN1cnJlbnRTdHIpO1xuXHRyZXR1cm4gbmV3IENTU1VucGFyc2VkVmFsdWUoc2VnbWVudHMpO1xufVxudmFyIHVuaXRzID0gRkFDVE9SWV9VTklUUztcbnZhciBjc3NGYWN0b3JpZXMgPSB7fTtcbmZvciAoY29uc3QgdW5pdCBvZiB1bml0cykgY3NzRmFjdG9yaWVzW3VuaXRdID0gKHZhbCkgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbCwgdW5pdCk7XG5pZiAodHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIikge1xuXHRjb25zdCBnID0gd2luZG93O1xuXHRjb25zdCBjbGFzc2VzID0ge1xuXHRcdENTU1N0eWxlVmFsdWU6IENTU1N0eWxlVmFsdWUkMSxcblx0XHRDU1NLZXl3b3JkVmFsdWUsXG5cdFx0Q1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSxcblx0XHRDU1NVbnBhcnNlZFZhbHVlLFxuXHRcdENTU0ltYWdlVmFsdWUsXG5cdFx0Q1NTTnVtZXJpY1ZhbHVlLFxuXHRcdENTU1VuaXRWYWx1ZTogQ1NTVW5pdFZhbHVlJDEsXG5cdFx0Q1NTTWF0aFZhbHVlLFxuXHRcdENTU01hdGhTdW0sXG5cdFx0Q1NTTWF0aFByb2R1Y3QsXG5cdFx0Q1NTTWF0aE5lZ2F0ZSxcblx0XHRDU1NNYXRoSW52ZXJ0LFxuXHRcdENTU01hdGhNaW4sXG5cdFx0Q1NTTWF0aE1heCxcblx0XHRDU1NNYXRoQ2xhbXAsXG5cdFx0Q1NTTnVtZXJpY0FycmF5LFxuXHRcdENTU1RyYW5zZm9ybVZhbHVlLFxuXHRcdENTU1RyYW5zZm9ybUNvbXBvbmVudCxcblx0XHRDU1NUcmFuc2xhdGUsXG5cdFx0Q1NTUm90YXRlLFxuXHRcdENTU1NjYWxlLFxuXHRcdENTU1NrZXcsXG5cdFx0Q1NTU2tld1gsXG5cdFx0Q1NTU2tld1ksXG5cdFx0Q1NTUGVyc3BlY3RpdmUsXG5cdFx0Q1NTTWF0cml4Q29tcG9uZW50LFxuXHRcdENTU0NvbG9yVmFsdWUsXG5cdFx0Q1NTUkdCLFxuXHRcdENTU0hTTCxcblx0XHRDU1NIV0IsXG5cdFx0Q1NTTGFiLFxuXHRcdENTU0xDSCxcblx0XHRDU1NPS0xhYixcblx0XHRDU1NPS0xDSCxcblx0XHRDU1NDb2xvcixcblx0XHRTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHksXG5cdFx0U3R5bGVQcm9wZXJ0eU1hcFxuXHR9O1xuXHRjb25zdCBtYWtlUHJvdG90eXBlTWVtYmVyc0VudW1lcmFibGUgPSAocHJvdG8pID0+IHtcblx0XHRpZiAoIXByb3RvKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocHJvdG8pKSB7XG5cdFx0XHRpZiAoa2V5ID09PSBcImNvbnN0cnVjdG9yXCIpIGNvbnRpbnVlO1xuXHRcdFx0Y29uc3QgZGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIGtleSk7XG5cdFx0XHRpZiAoZGVzYykge1xuXHRcdFx0XHRkZXNjLmVudW1lcmFibGUgPSB0cnVlO1xuXHRcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIGtleSwgZGVzYyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBtYWtlU3RhdGljTWVtYmVyc0VudW1lcmFibGUgPSAoY2xzKSA9PiB7XG5cdFx0aWYgKCFjbHMpIHJldHVybjtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhjbHMpKSB7XG5cdFx0XHRpZiAoa2V5ID09PSBcInByb3RvdHlwZVwiIHx8IGtleSA9PT0gXCJuYW1lXCIgfHwga2V5ID09PSBcImxlbmd0aFwiKSBjb250aW51ZTtcblx0XHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKGNscywga2V5KTtcblx0XHRcdGlmIChkZXNjKSB7XG5cdFx0XHRcdGRlc2MuZW51bWVyYWJsZSA9IHRydWU7XG5cdFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjbHMsIGtleSwgZGVzYyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBleHBlY3RlZExlbmd0aHMgPSB7XG5cdFx0Q1NTU3R5bGVWYWx1ZTogMCxcblx0XHRTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHk6IDAsXG5cdFx0U3R5bGVQcm9wZXJ0eU1hcDogMCxcblx0XHRDU1NOdW1lcmljQXJyYXk6IDAsXG5cdFx0Q1NTVHJhbnNsYXRlOiAyLFxuXHRcdENTU1JvdGF0ZTogMSxcblx0XHRDU1NTY2FsZTogMixcblx0XHRDU1NNYXRyaXhDb21wb25lbnQ6IDEsXG5cdFx0Q1NTSW1hZ2VWYWx1ZTogMCxcblx0XHRDU1NDb2xvclZhbHVlOiAwLFxuXHRcdENTU01hdGhWYWx1ZTogMCxcblx0XHRDU1NUcmFuc2Zvcm1Db21wb25lbnQ6IDAsXG5cdFx0Q1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZTogMSxcblx0XHRDU1NSR0I6IDMsXG5cdFx0Q1NTSFNMOiAzLFxuXHRcdENTU0hXQjogMyxcblx0XHRDU1NMYWI6IDMsXG5cdFx0Q1NTTENIOiAzLFxuXHRcdENTU09LTGFiOiAzLFxuXHRcdENTU09LTENIOiAzLFxuXHRcdENTU0NvbG9yOiAyXG5cdH07XG5cdGNvbnN0IGNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzID0gKGNscykgPT4ge1xuXHRcdGNvbnN0IHBhcmVudCA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihjbHMpO1xuXHRcdGlmICghcGFyZW50IHx8IHBhcmVudCA9PT0gRnVuY3Rpb24ucHJvdG90eXBlIHx8IHBhcmVudCA9PT0gT2JqZWN0LnByb3RvdHlwZSkgcmV0dXJuO1xuXHRcdGNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzKHBhcmVudCk7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocGFyZW50KSkge1xuXHRcdFx0aWYgKGtleSA9PT0gXCJwcm90b3R5cGVcIiB8fCBrZXkgPT09IFwibmFtZVwiIHx8IGtleSA9PT0gXCJsZW5ndGhcIikgY29udGludWU7XG5cdFx0XHRpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChjbHMsIGtleSkpIHtcblx0XHRcdFx0Y29uc3QgZGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBrZXkpO1xuXHRcdFx0XHRpZiAoZGVzYykgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNscywga2V5LCBkZXNjKTtcblx0XHRcdH1cblx0XHR9XG5cdH07XG5cdGZvciAoY29uc3QgW25hbWUsIGNsc10gb2YgT2JqZWN0LmVudHJpZXMoY2xhc3NlcykpIHtcblx0XHR0cnkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGcsIG5hbWUsIHtcblx0XHRcdFx0dmFsdWU6IGNscyxcblx0XHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0ZW51bWVyYWJsZTogZmFsc2Vcblx0XHRcdH0pO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdGdbbmFtZV0gPSBjbHM7XG5cdFx0fVxuXHRcdGlmIChjbHMgJiYgY2xzLm5hbWUgIT09IG5hbWUpIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjbHMsIFwibmFtZVwiLCB7XG5cdFx0XHR2YWx1ZTogbmFtZSxcblx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZVxuXHRcdH0pO1xuXHRcdGlmIChjbHMpIHtcblx0XHRcdGNvbnN0IGxlbiA9IGV4cGVjdGVkTGVuZ3Roc1tuYW1lXTtcblx0XHRcdGlmIChsZW4gIT09IHZvaWQgMCkgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNscywgXCJsZW5ndGhcIiwge1xuXHRcdFx0XHR2YWx1ZTogbGVuLFxuXHRcdFx0XHRjb25maWd1cmFibGU6IHRydWVcblx0XHRcdH0pO1xuXHRcdFx0Y29weVN0YXRpY01ldGhvZHNUb1N1YmNsYXNzZXMoY2xzKTtcblx0XHRcdG1ha2VTdGF0aWNNZW1iZXJzRW51bWVyYWJsZShjbHMpO1xuXHRcdFx0aWYgKGNscy5wcm90b3R5cGUpIHtcblx0XHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGNscy5wcm90b3R5cGUsIFN5bWJvbC50b1N0cmluZ1RhZywge1xuXHRcdFx0XHRcdHZhbHVlOiBuYW1lLFxuXHRcdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0XHR3cml0YWJsZTogZmFsc2UsXG5cdFx0XHRcdFx0ZW51bWVyYWJsZTogZmFsc2Vcblx0XHRcdFx0fSk7XG5cdFx0XHRcdG1ha2VQcm90b3R5cGVNZW1iZXJzRW51bWVyYWJsZShjbHMucHJvdG90eXBlKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0aWYgKCFnLkNTUykgZy5DU1MgPSB7fTtcblx0ZWxzZSB7XG5cdFx0bGV0IGV4dGVuc2libGUgPSB0cnVlO1xuXHRcdHRyeSB7XG5cdFx0XHRnLkNTUy5fX3Rlc3QgPSAxO1xuXHRcdFx0aWYgKGcuQ1NTLl9fdGVzdCAhPT0gMSkgZXh0ZW5zaWJsZSA9IGZhbHNlO1xuXHRcdFx0ZWxzZSBkZWxldGUgZy5DU1MuX190ZXN0O1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdGV4dGVuc2libGUgPSBmYWxzZTtcblx0XHR9XG5cdFx0aWYgKCFleHRlbnNpYmxlKSB7XG5cdFx0XHRjb25zdCBvcmlnaW5hbENTUyA9IGcuQ1NTO1xuXHRcdFx0Y29uc3QgbmV3Q1NTID0gT2JqZWN0LmNyZWF0ZShPYmplY3QucHJvdG90eXBlKTtcblx0XHRcdGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKG9yaWdpbmFsQ1NTKSkge1xuXHRcdFx0XHRjb25zdCBkZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvcmlnaW5hbENTUywga2V5KTtcblx0XHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5ld0NTUywga2V5LCBkZXNjKTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3Qgc3ltIG9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMob3JpZ2luYWxDU1MpKSB7XG5cdFx0XHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9yaWdpbmFsQ1NTLCBzeW0pO1xuXHRcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobmV3Q1NTLCBzeW0sIGRlc2MpO1xuXHRcdFx0fVxuXHRcdFx0Zy5DU1MgPSBuZXdDU1M7XG5cdFx0fVxuXHR9XG5cdGZvciAoY29uc3QgbmFtZSBvZiBPYmplY3Qua2V5cyhjc3NGYWN0b3JpZXMpKSBpZiAoIWcuQ1NTW25hbWVdKSBnLkNTU1tuYW1lXSA9IGNzc0ZhY3Rvcmllc1tuYW1lXTtcblx0aWYgKCFFbGVtZW50LnByb3RvdHlwZS5jb21wdXRlZFN0eWxlTWFwKSBFbGVtZW50LnByb3RvdHlwZS5jb21wdXRlZFN0eWxlTWFwID0gZnVuY3Rpb24gY29tcHV0ZWRTdHlsZU1hcCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgRWxlbWVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGFuIEVsZW1lbnRcIik7XG5cdFx0cmV0dXJuIG5ldyBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkodGhpcywgd2luZG93LmdldENvbXB1dGVkU3R5bGUodGhpcyksIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHR9O1xuXHRjb25zdCBwYXRjaEF0dHJpYnV0ZVN0eWxlTWFwID0gKHByb3RvLCBicmFuZENoZWNrKSA9PiB7XG5cdFx0aWYgKHByb3RvKSBPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIFwiYXR0cmlidXRlU3R5bGVNYXBcIiwgT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcih7IGdldCBhdHRyaWJ1dGVTdHlsZU1hcCgpIHtcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0aWYgKCFicmFuZENoZWNrKHNlbGYpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBvZiBjb3JyZWN0IHR5cGVcIik7XG5cdFx0XHRsZXQgbWFwID0gc2VsZi5fX2F0dHJpYnV0ZVN0eWxlTWFwO1xuXHRcdFx0aWYgKCFtYXApIHtcblx0XHRcdFx0bWFwID0gbmV3IFN0eWxlUHJvcGVydHlNYXAoc2VsZi5zdHlsZSwgLyogQF9fUFVSRV9fICovIFN5bWJvbC5mb3IoXCJjc3MtdHlwZWQtb20tcG9seWZpbGwtcHJpdmF0ZS10b2tlblwiKSk7XG5cdFx0XHRcdHNlbGYuX19hdHRyaWJ1dGVTdHlsZU1hcCA9IG1hcDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBtYXA7XG5cdFx0fSB9LCBcImF0dHJpYnV0ZVN0eWxlTWFwXCIpKTtcblx0fTtcblx0Y29uc3QgcGF0Y2hTdHlsZU1hcCA9IChwcm90bywgYnJhbmRDaGVjaykgPT4ge1xuXHRcdGlmIChwcm90bykgT2JqZWN0LmRlZmluZVByb3BlcnR5KHByb3RvLCBcInN0eWxlTWFwXCIsIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoeyBnZXQgc3R5bGVNYXAoKSB7XG5cdFx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRcdGlmICghYnJhbmRDaGVjayhzZWxmKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3Qgb2YgY29ycmVjdCB0eXBlXCIpO1xuXHRcdFx0bGV0IG1hcCA9IHNlbGYuX19zdHlsZU1hcDtcblx0XHRcdGlmICghbWFwKSB7XG5cdFx0XHRcdG1hcCA9IG5ldyBTdHlsZVByb3BlcnR5TWFwKHNlbGYuc3R5bGUsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRcdFx0XHRzZWxmLl9fc3R5bGVNYXAgPSBtYXA7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbWFwO1xuXHRcdH0gfSwgXCJzdHlsZU1hcFwiKSk7XG5cdH07XG5cdGlmICh0eXBlb2YgSFRNTEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHtcblx0XHRwYXRjaEF0dHJpYnV0ZVN0eWxlTWFwKEhUTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpO1xuXHRcdHBhdGNoU3R5bGVNYXAoSFRNTEVsZW1lbnQucHJvdG90eXBlLCAob2JqKSA9PiBvYmogaW5zdGFuY2VvZiBIVE1MRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBTVkdFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0cGF0Y2hBdHRyaWJ1dGVTdHlsZU1hcChTVkdFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgU1ZHRWxlbWVudCk7XG5cdFx0cGF0Y2hTdHlsZU1hcChTVkdFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgU1ZHRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBNYXRoTUxFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0cGF0Y2hBdHRyaWJ1dGVTdHlsZU1hcChNYXRoTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgTWF0aE1MRWxlbWVudCk7XG5cdFx0cGF0Y2hTdHlsZU1hcChNYXRoTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgTWF0aE1MRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBDU1NTdHlsZVJ1bGUgIT09IFwidW5kZWZpbmVkXCIpIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShDU1NTdHlsZVJ1bGUucHJvdG90eXBlLCBcInN0eWxlTWFwXCIsIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoeyBnZXQgc3R5bGVNYXAoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIENTU1N0eWxlUnVsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU3R5bGVSdWxlXCIpO1xuXHRcdGxldCBtYXAgPSB0aGlzLl9fc3R5bGVNYXA7XG5cdFx0aWYgKCFtYXApIHtcblx0XHRcdG1hcCA9IG5ldyBTdHlsZVByb3BlcnR5TWFwKHRoaXMuc3R5bGUsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRcdFx0dGhpcy5fX3N0eWxlTWFwID0gbWFwO1xuXHRcdH1cblx0XHRyZXR1cm4gbWFwO1xuXHR9IH0sIFwic3R5bGVNYXBcIikpO1xuXHRjb25zdCBwYXRjaFZhbHVlSXRlcmFibGUgPSAocHJvdG8pID0+IHtcblx0XHRpZiAoIXByb3RvKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCBtZXRob2Qgb2YgW1xuXHRcdFx0XCJrZXlzXCIsXG5cdFx0XHRcInZhbHVlc1wiLFxuXHRcdFx0XCJlbnRyaWVzXCIsXG5cdFx0XHRcImZvckVhY2hcIlxuXHRcdF0pIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm90bywgbWV0aG9kLCB7XG5cdFx0XHR2YWx1ZTogQXJyYXkucHJvdG90eXBlW21ldGhvZF0sXG5cdFx0XHR3cml0YWJsZTogdHJ1ZSxcblx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdGVudW1lcmFibGU6IHRydWVcblx0XHR9KTtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIFN5bWJvbC5pdGVyYXRvciwge1xuXHRcdFx0dmFsdWU6IEFycmF5LnByb3RvdHlwZVtTeW1ib2wuaXRlcmF0b3JdLFxuXHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRjb25maWd1cmFibGU6IHRydWUsXG5cdFx0XHRlbnVtZXJhYmxlOiBmYWxzZVxuXHRcdH0pO1xuXHR9O1xuXHRwYXRjaFZhbHVlSXRlcmFibGUoQ1NTVW5wYXJzZWRWYWx1ZS5wcm90b3R5cGUpO1xuXHRwYXRjaFZhbHVlSXRlcmFibGUoQ1NTTnVtZXJpY0FycmF5LnByb3RvdHlwZSk7XG5cdHBhdGNoVmFsdWVJdGVyYWJsZShDU1NUcmFuc2Zvcm1WYWx1ZS5wcm90b3R5cGUpO1xufVxuXG4vLyBzcmMvbWFwcy50c1xudmFyIHNoYXJlZCA9IChrZXksIGNyZWF0ZSkgPT4gZ2xvYmFsVGhpc1tTeW1ib2wuZm9yKGtleSldID8/PSBjcmVhdGUoKTtcbnZhciBibG9iVVJMTWFwID0gc2hhcmVkKFwiZG9tLnRzQGJsb2JVUkxNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGNhY2hlTWFwID0gc2hhcmVkKFwiZG9tLnRzQGNhY2hlTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGNhY2hlQ29udGVudE1hcCA9IHNoYXJlZChcImRvbS50c0BjYWNoZUNvbnRlbnRNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG52YXIgY2FjaGVCbG9iQ29udGVudE1hcCA9IHNoYXJlZChcImRvbS50c0BjYWNoZUJsb2JDb250ZW50TWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkU2VsZWN0b3JNYXAgPSBzaGFyZWQoXCJkb20udHNAYWRvcHRlZFNlbGVjdG9yTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGFkb3B0ZWRTaGFkb3dTZWxlY3Rvck1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkU2hhZG93U2VsZWN0b3JNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGFkb3B0ZWRMYXllck1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkTGF5ZXJNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG52YXIgYWRvcHRlZFNoYWRvd0xheWVyTWFwID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRTaGFkb3dMYXllck1hcFwiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKSk7XG52YXIgYWRvcHRlZE1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGFkb3B0ZWRCbG9iTWFwID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRCbG9iTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkQXBwbGllZFRleHQgPSBzaGFyZWQoXCJkb20udHNAYWRvcHRlZEFwcGxpZWRUZXh0XCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkRmlsbGVkID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRGaWxsZWRcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCkpO1xudmFyIGxheWVyQ291bnRlciA9IHNoYXJlZChcImRvbS50c0BsYXllckNvdW50ZXJcIiwgKCkgPT4gMCk7XG52YXIgc3R5bGVUcmVlSG9va3MgPSBzaGFyZWQoXCJkb20udHNAc3R5bGVUcmVlSG9va3NcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgc3R5bGVUcmVlT2JzZXJ2ZWQgPSBzaGFyZWQoXCJkb20udHNAc3R5bGVUcmVlT2JzZXJ2ZWRcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCkpO1xudmFyIHN0eWxlVHJlZVJvb3RzID0gc2hhcmVkKFwiZG9tLnRzQHN0eWxlVHJlZVJvb3RzXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xudmFyIGJha2VkU3R5bGVzID0gc2hhcmVkKFwic3R5bGUtbGliQGJha2VkU3R5bGVcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGJha2VkTGl2ZSA9IHNoYXJlZChcInN0eWxlLWxpYkBiYWtlZExpdmVcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgYmFrZWRDYWNoZSA9IHNoYXJlZChcInN0eWxlLWxpYkBiYWtlZENhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIHJlYmFrZUJhdGNoID0gc2hhcmVkKFwic3R5bGUtbGliQHJlYmFrZUJhdGNoXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xudmFyIGJha2VkRm9sbG93ZXJzID0gc2hhcmVkKFwic3R5bGUtbGliQGJha2VkRm9sbG93ZXJzXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkU3R5bGVTaGVldHNDYWNoZSA9IHNoYXJlZChcImx1ci5lQGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBzdHlsZUNhY2hlID0gc2hhcmVkKFwibHVyLmVAc3R5bGVDYWNoZVwiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcbnZhciBzdHlsZUVsZW1lbnRDYWNoZSA9IHNoYXJlZChcImx1ci5lQHN0eWxlRWxlbWVudENhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBzdHlsZUZsdXNoUGVuZGluZyA9IHNoYXJlZChcInN0eWxlLWxpYkBzdHlsZUZsdXNoUGVuZGluZ1wiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSk7XG52YXIgcmVnaXN0ZXJlZFByb3BlcnRpZXMgPSBzaGFyZWQoXCJzdHlsZS1saWJAcmVnaXN0ZXJlZFByb3BlcnRpZXNcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgYW5pbUtleWZyYW1lUmVmcyA9IHNoYXJlZChcInN0eWxlLnRzQGFuaW1LZXlmcmFtZVJlZnNcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cbi8vIHNyYy9jb25zdGFudHMudHNcbnZhciBDU1NfRElNRU5TSU9OX1VOSVRTX0xJU1QgPSBbXG5cdFwiJVwiLFxuXHRcInB4XCIsXG5cdFwiY21cIixcblx0XCJtbVwiLFxuXHRcInFcIixcblx0XCJpblwiLFxuXHRcInBjXCIsXG5cdFwicHRcIixcblx0XCJlbVwiLFxuXHRcImV4XCIsXG5cdFwiY2hcIixcblx0XCJjYXBcIixcblx0XCJpY1wiLFxuXHRcImxoXCIsXG5cdFwicmVtXCIsXG5cdFwicmV4XCIsXG5cdFwicmNoXCIsXG5cdFwicmNhcFwiLFxuXHRcInJpY1wiLFxuXHRcInJsaFwiLFxuXHRcInZ3XCIsXG5cdFwidmhcIixcblx0XCJ2aVwiLFxuXHRcInZiXCIsXG5cdFwidm1pblwiLFxuXHRcInZtYXhcIixcblx0XCJzdndcIixcblx0XCJzdmhcIixcblx0XCJzdmlcIixcblx0XCJzdmJcIixcblx0XCJzdm1pblwiLFxuXHRcInN2bWF4XCIsXG5cdFwibHZ3XCIsXG5cdFwibHZoXCIsXG5cdFwibHZpXCIsXG5cdFwibHZiXCIsXG5cdFwibHZtaW5cIixcblx0XCJsdm1heFwiLFxuXHRcImR2d1wiLFxuXHRcImR2aFwiLFxuXHRcImR2aVwiLFxuXHRcImR2YlwiLFxuXHRcImR2bWluXCIsXG5cdFwiZHZtYXhcIixcblx0XCJjcXdcIixcblx0XCJjcWhcIixcblx0XCJjcWlcIixcblx0XCJjcWJcIixcblx0XCJjcW1pblwiLFxuXHRcImNxbWF4XCIsXG5cdFwiZGVnXCIsXG5cdFwiZ3JhZFwiLFxuXHRcInJhZFwiLFxuXHRcInR1cm5cIixcblx0XCJzXCIsXG5cdFwibXNcIixcblx0XCJoelwiLFxuXHRcImtoelwiLFxuXHRcImRwaVwiLFxuXHRcImRwY21cIixcblx0XCJkcHB4XCIsXG5cdFwieFwiLFxuXHRcImZyXCJcbl07XG52YXIgQ1NTX0RJTUVOU0lPTl9VTklUUyA9IG5ldyBTZXQoQ1NTX0RJTUVOU0lPTl9VTklUU19MSVNUKTtcbnZhciBDU1NfVU5JVF9GQUNUT1JZX0FMSUFTRVMgPSB7XG5cdFwiJVwiOiBcInBlcmNlbnRcIixcblx0cTogXCJRXCIsXG5cdGh6OiBcIkh6XCIsXG5cdGtoejogXCJrSHpcIixcblx0ZnI6IFwiZmxleFwiXG59O1xudmFyIENTU19VTklUX1RPS0VOX1JFID0gL14oJXxbYS16QS1aXSspLztcbnZhciBDU1NfQ09MT1JfUFJPUEVSVElFUyA9IFtcblx0XCJjb2xvclwiLFxuXHRcImJhY2tncm91bmQtY29sb3JcIixcblx0XCJib3JkZXItY29sb3JcIixcblx0XCJib3JkZXItdG9wLWNvbG9yXCIsXG5cdFwiYm9yZGVyLXJpZ2h0LWNvbG9yXCIsXG5cdFwiYm9yZGVyLWJvdHRvbS1jb2xvclwiLFxuXHRcImJvcmRlci1sZWZ0LWNvbG9yXCIsXG5cdFwib3V0bGluZS1jb2xvclwiLFxuXHRcImFjY2VudC1jb2xvclwiLFxuXHRcImNhcmV0LWNvbG9yXCIsXG5cdFwidGV4dC1kZWNvcmF0aW9uLWNvbG9yXCIsXG5cdFwiY29sdW1uLXJ1bGUtY29sb3JcIixcblx0XCJmaWxsXCIsXG5cdFwic3Ryb2tlXCIsXG5cdFwiZmxvb2QtY29sb3JcIixcblx0XCJsaWdodGluZy1jb2xvclwiLFxuXHRcInN0b3AtY29sb3JcIlxuXTtcbnZhciBDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTID0gW1xuXHRcImZvbnQtZmFtaWx5XCIsXG5cdFwiZm9udC1zaXplXCIsXG5cdFwiZm9udC13ZWlnaHRcIixcblx0XCJmb250LXN0eWxlXCIsXG5cdFwiZm9udC1zdHJldGNoXCIsXG5cdFwibGluZS1oZWlnaHRcIixcblx0XCJsZXR0ZXItc3BhY2luZ1wiLFxuXHRcIndvcmQtc3BhY2luZ1wiXG5dO1xudmFyIENTU19NT1RJT05fUFJPUEVSVElFUyA9IFtcblx0XCJ0cmFuc2l0aW9uLWR1cmF0aW9uXCIsXG5cdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XCJhbmltYXRpb24tZHVyYXRpb25cIixcblx0XCJhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uXCJcbl07XG52YXIgU1RZTEVfVEhFTUVfQVRUUlMgPSBbXG5cdFwiZGF0YS10aGVtZVwiLFxuXHRcImRhdGEtZXhwbG9yZXItY29sb3Itc2NoZW1lXCIsXG5cdFwiZGF0YS1jb2xvci1zY2hlbWVcIixcblx0XCJ0aGVtZVwiLFxuXHRcImNvbG9yLXNjaGVtZVwiXG5dO1xudmFyIFNUWUxFX1RIRU1FX09CU0VSVkVfQVRUUlMgPSBbXG5cdC4uLlNUWUxFX1RIRU1FX0FUVFJTLFxuXHRcInN0eWxlXCIsXG5cdFwiY2xhc3NcIlxuXTtcbnZhciBCQUtFX0NBVEVHT1JJRVMgPSBbXG5cdFwidG9rZW5zXCIsXG5cdFwiY29sb3JzXCIsXG5cdFwidHlwb2dyYXBoeVwiLFxuXHRcIm1vdGlvblwiXG5dO1xudmFyIFZFRUxBX0NBU0NBREVfTEFZRVJTID0gW1xuXHRcInRva2Vuc1wiLFxuXHRcImJhc2VcIixcblx0XCJsYXlvdXRcIixcblx0XCJjb21wb25lbnRzXCIsXG5cdFwidXRpbGl0aWVzXCIsXG5cdFwidGhlbWVcIixcblx0XCJvdmVycmlkZXNcIixcblx0XCJwcmludFwiXG5dO1xudmFyIFVYX0hPU1RfTEFZRVJTID0gW1widXgtcHJlbG9hZFwiLCBcInV4LWxheWVyXCJdO1xudmFyIFZJRVdFUl9SVU5USU1FX0xBWUVSUyA9IFtcblx0XCJycy1tZC1iYXNlXCIsXG5cdFwicnMtbWQtc3lzdGVtXCIsXG5cdFwicnMtbWQtbW9kdWxlc1wiLFxuXHRcInJzLW1kLXVzZXJcIixcblx0XCJycy1tZC1wcmludFwiLFxuXHRcInJzLW1kLXVzZXItcHJpbnRcIlxuXTtcbnZhciBWSUVXRVJfQ1NTX0xBWUVSX09SREVSID0gVklFV0VSX1JVTlRJTUVfTEFZRVJTO1xudmFyIExBWUVSX05BTUUgPSAvXlthLXpBLVowLTlfLi1dKyQvO1xudmFyIExBWUVSX09QRU4gPSAvXkBsYXllclxccysoW2EtekEtWjAtOV8uLV0rKVxccypcXHsvO1xudmFyIE9XTkVSID0gXCJET01cIjtcbnZhciBIT1NUX0NTU19GQUxMQkFDSyA9IFwiZGF0YS1nbGl0LWhvc3QtY3NzXCI7XG52YXIgQkFLRV9MQVlFUiA9IFwidXgtYmFrZWRcIjtcbnZhciBERUZBVUxUX0NBVEVHT1JJRVMgPSBbXCJjb2xvcnNcIiwgXCJ0b2tlbnNcIl07XG52YXIgREVGQVVMVF9DQUNIRV9NUyA9IDNlNDtcbnZhciBCQUtFX1NDUkVFTl9NRURJQSA9IFwic2NyZWVuXCI7XG52YXIgQkFLRV9TQ1JFRU5fQ0hST01FID0gW1xuXHRcInVpLXdpbmRvdy1mcmFtZVwiLFxuXHRcInVpLW1vZGFsXCIsXG5cdFwiYXBwLWJveFwiLFxuXHRcIi51aS1tb2RhbC1kaWFsb2dcIixcblx0XCIudWktbW9kYWwtcGFuZWxcIlxuXTtcbnZhciBCQUtFX1NDUkVFTl9BTFNPX0VYUExPUkVSID0gW1xuXHRcIi5yb3cuYzItc3VyZmFjZVwiLFxuXHRcIi5yb3cuYzItc3VyZmFjZVtkYXRhLWtpbmQ9ZGlyZWN0b3J5XVwiLFxuXHRcIi5yb3cuYzItc3VyZmFjZVtkYXRhLWtpbmQ9ZmlsZV1cIixcblx0XCIucm93LmMyLXN1cmZhY2UgLmMubmFtZVwiLFxuXHRcIi5mbS1ncmlkLWhlYWRlclwiXG5dO1xudmFyIEJBS0VfU0NSRUVOX0FMU09fU0VUVElOR1MgPSBbXG5cdFwiLmZpZWxkXCIsXG5cdFwiLmZvcm0taW5wdXRcIixcblx0XCIuZm9ybS1zZWxlY3RcIixcblx0XCIuZmllbGQtY29udHJvbFwiXG5dO1xudmFyIEJBS0VfU0NSRUVOX0FMU08gPSBbLi4uQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiwgLi4uQkFLRV9TQ1JFRU5fQUxTT19TRVRUSU5HU107XG52YXIgQU5JTUFUQUJMRV9CUkFORCA9IFN5bWJvbC5mb3IoXCJmZXN0LmFuaW1hdGFibGVcIik7XG52YXIgQU5JTV9MQVlFUiA9IFwidXgtYW5pbVwiO1xudmFyIEFOSU1fVFJJR0dFUl9OQU1FID0gXCItLWZlc3QtdFwiO1xudmFyIGhhc1R5cGVkT00gPSB0eXBlb2YgQ1NTU3R5bGVWYWx1ZSAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgQ1NTVW5pdFZhbHVlICE9PSBcInVuZGVmaW5lZFwiO1xuXG4vLyBzcmMvdXRpbHMudHNcbnZhciBjc3NVbml0RmFjdG9yeU5hbWUgPSAodW5pdCkgPT4gQ1NTX1VOSVRfRkFDVE9SWV9BTElBU0VTW3VuaXQudG9Mb3dlckNhc2UoKV0gPz8gdW5pdC50b0xvd2VyQ2FzZSgpO1xudmFyIGNzc1VuaXRDb25zdHJ1Y3Rvck5hbWUgPSAodW5pdCkgPT4gdW5pdC50b0xvd2VyQ2FzZSgpID09PSBcIiVcIiA/IFwicGVyY2VudFwiIDogdW5pdC50b0xvd2VyQ2FzZSgpO1xudmFyIGlzQ3NzTGF5ZXJOYW1lID0gKG5hbWUpID0+IExBWUVSX05BTUUudGVzdChuYW1lKTtcbnZhciBjc3NFbXB0eUxheWVyUnVsZSA9IChsYXllck5hbWUpID0+IGBAbGF5ZXIgJHtsYXllck5hbWV9IHt9YDtcbnZhciBzdHJpcENzc1ByZWFtYmxlID0gKGNzcykgPT4ge1xuXHRsZXQgb3V0ID0gU3RyaW5nKGNzcyB8fCBcIlwiKS50cmltKCk7XG5cdG91dCA9IG91dC5yZXBsYWNlKC9eKEBjaGFyc2V0XFxzK1teO10rO1xccyopKy9pLCBcIlwiKTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcblx0XHRjb25zdCBuZXh0ID0gb3V0LnJlcGxhY2UoL15cXC9cXCpbXFxzXFxTXSo/XFwqXFwvXFxzKi8sIFwiXCIpO1xuXHRcdGlmIChuZXh0ID09PSBvdXQpIGJyZWFrO1xuXHRcdG91dCA9IG5leHQudHJpbSgpO1xuXHR9XG5cdHJldHVybiBvdXQ7XG59O1xudmFyIGlzTGF5ZXJCbG9ja1J1bGUgPSAocnVsZSkgPT4gdHlwZW9mIENTU0xheWVyQmxvY2tSdWxlICE9PSBcInVuZGVmaW5lZFwiICYmIHJ1bGUgaW5zdGFuY2VvZiBDU1NMYXllckJsb2NrUnVsZTtcbnZhciBpc0ltcG9ydFJ1bGUgPSAocnVsZSkgPT4gdHlwZW9mIENTU0ltcG9ydFJ1bGUgIT09IFwidW5kZWZpbmVkXCIgJiYgcnVsZSBpbnN0YW5jZW9mIENTU0ltcG9ydFJ1bGU7XG52YXIgaXNHcm91cGluZ1J1bGUgPSAocnVsZSkgPT4ge1xuXHRpZiAoIXJ1bGUpIHJldHVybiBmYWxzZTtcblx0aWYgKHR5cGVvZiBDU1NHcm91cGluZ1J1bGUgIT09IFwidW5kZWZpbmVkXCIgJiYgcnVsZSBpbnN0YW5jZW9mIENTU0dyb3VwaW5nUnVsZSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IGNhbmRpZGF0ZSA9IHJ1bGU7XG5cdHJldHVybiB0eXBlb2YgY2FuZGlkYXRlLmNzc1J1bGVzICE9PSBcInVuZGVmaW5lZFwiICYmIGNhbmRpZGF0ZS5jc3NSdWxlcyAhPSBudWxsICYmIHR5cGVvZiBjYW5kaWRhdGUuaW5zZXJ0UnVsZSA9PT0gXCJmdW5jdGlvblwiICYmIHR5cGVvZiBjYW5kaWRhdGUuZGVsZXRlUnVsZSA9PT0gXCJmdW5jdGlvblwiO1xufTtcbnZhciBpc0xheWVyU3RhdGVtZW50UnVsZSA9IChydWxlKSA9PiB0eXBlb2YgQ1NTTGF5ZXJTdGF0ZW1lbnRSdWxlICE9PSBcInVuZGVmaW5lZFwiICYmIHJ1bGUgaW5zdGFuY2VvZiBDU1NMYXllclN0YXRlbWVudFJ1bGU7XG52YXIgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCA9ICgpID0+IHR5cGVvZiBnbG9iYWxUaGlzICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiBnbG9iYWxUaGlzLkNTU1N0eWxlU2hlZXQgPT09IFwiZnVuY3Rpb25cIjtcbnZhciBjc3NUZXh0UmVxdWlyZXNJbmxpbmVTdHlsZUVsZW1lbnQgPSAoY3NzKSA9PiB0eXBlb2YgY3NzID09PSBcInN0cmluZ1wiICYmIC9AaW1wb3J0XFxiL2kudGVzdChjc3MpO1xudmFyIHByb21pc2VPckRpcmVjdCA9IChwcm9taXNlLCBjYikgPT4ge1xuXHRpZiAodHlwZW9mIHByb21pc2U/LnRoZW4gPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gcHJvbWlzZT8udGhlbj8uKGNiKTtcblx0cmV0dXJuIGNiKHByb21pc2UpO1xufTtcbnZhciBpc1NoYWRvd1Jvb3QgPSAodmFsdWUpID0+IHR5cGVvZiBTaGFkb3dSb290ICE9PSBcInVuZGVmaW5lZFwiICYmIHZhbHVlIGluc3RhbmNlb2YgU2hhZG93Um9vdDtcbnZhciBpc0RvY3VtZW50ID0gKHZhbHVlKSA9PiB0eXBlb2YgRG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBEb2N1bWVudDtcbnZhciBpc0Nzc0VsZW1lbnQgPSAodmFsdWUpID0+IHR5cGVvZiBFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiICYmIHZhbHVlIGluc3RhbmNlb2YgRWxlbWVudDtcbnZhciBlc2NhcGVDU1NJZGVudGlmaWVyID0gKHZhbHVlKSA9PiB7XG5cdGlmICh0eXBlb2YgQ1NTICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiBDU1MuZXNjYXBlID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiBDU1MuZXNjYXBlKHZhbHVlKTtcblx0cmV0dXJuIEFycmF5LmZyb20odmFsdWUpLm1hcCgoY2hhcikgPT4gYFxcXFwke2NoYXIuY29kZVBvaW50QXQoMCkudG9TdHJpbmcoMTYpfSBgKS5qb2luKFwiXCIpO1xufTtcbnZhciBzdHlsZUlkQ291bnRlciA9IDA7XG52YXIgY3JlYXRlU3R5bGVJZCA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiBjcnlwdG8gIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIGNyeXB0by5yYW5kb21VVUlEID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiBjcnlwdG8ucmFuZG9tVVVJRCgpO1xuXHRyZXR1cm4gYHV4LSR7RGF0ZS5ub3coKS50b1N0cmluZygzNil9LSR7KCsrc3R5bGVJZENvdW50ZXIpLnRvU3RyaW5nKDM2KX1gO1xufTtcbnZhciB1cmxDYW5QYXJzZSA9ICh2YWx1ZSkgPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiB0eXBlb2YgVVJMICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiBVUkwuY2FuUGFyc2UgPT09IFwiZnVuY3Rpb25cIiAmJiBVUkwuY2FuUGFyc2UodmFsdWUpO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cbn07XG52YXIgaGFzaCA9IGFzeW5jIChzdHJpbmcpID0+IHtcblx0Y29uc3QgaGFzaEJ1ZmZlciA9IGF3YWl0IGNyeXB0bz8uc3VidGxlPy5kaWdlc3QoXCJTSEEtMjU2XCIsIHR5cGVvZiBzdHJpbmcgPT0gXCJzdHJpbmdcIiA/IG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShzdHJpbmcpIDogc3RyaW5nIGluc3RhbmNlb2YgQXJyYXlCdWZmZXIgPyBzdHJpbmcgOiBhd2FpdCBzdHJpbmc/LmFycmF5QnVmZmVyPy4oKSk7XG5cdHJldHVybiBcInNoYTI1Ni1cIiArIGJ0b2EoU3RyaW5nLmZyb21DaGFyQ29kZS5hcHBseShudWxsLCBuZXcgVWludDhBcnJheShoYXNoQnVmZmVyKSkpO1xufTtcbnZhciBwYXJzZUxlbmd0aCA9ICh2YWx1ZSwgc2l6ZSkgPT4ge1xuXHRpZiAodmFsdWUuZW5kc1dpdGgoXCIlXCIpKSByZXR1cm4gcGFyc2VGbG9hdCh2YWx1ZSkgLyAxMDAgKiBzaXplKCk7XG5cdHJldHVybiBwYXJzZUZsb2F0KHZhbHVlKTtcbn07XG52YXIgcGFyc2VPcmlnaW4gPSAob3JpZ2luLCBlbGVtZW50KSA9PiB7XG5cdGNvbnN0IHZhbHVlcyA9IG9yaWdpbi5zcGxpdChcIiBcIik7XG5cdHJldHVybiBuZXcgRE9NUG9pbnQocGFyc2VMZW5ndGgodmFsdWVzWzBdLCAoKSA9PiBlbGVtZW50LmNsaWVudFdpZHRoKSwgcGFyc2VMZW5ndGgodmFsdWVzWzFdLCAoKSA9PiBlbGVtZW50LmNsaWVudEhlaWdodCkpO1xufTtcbnZhciBwYXJzZVRpbWUgPSAodiwgZmFsbGJhY2sgPSAwKSA9PiB7XG5cdGlmICh0eXBlb2YgdiA9PT0gXCJudW1iZXJcIikgcmV0dXJuIHY7XG5cdGlmICghdikgcmV0dXJuIGZhbGxiYWNrO1xuXHRjb25zdCB0ID0gU3RyaW5nKHYpLnRyaW0oKTtcblx0aWYgKHQuZW5kc1dpdGgoXCJtc1wiKSkgcmV0dXJuIHBhcnNlRmxvYXQodCk7XG5cdGlmICh0LmVuZHNXaXRoKFwic1wiKSkgcmV0dXJuIHBhcnNlRmxvYXQodCkgKiAxZTM7XG5cdHJldHVybiBwYXJzZUZsb2F0KHQpIHx8IGZhbGxiYWNrO1xufTtcbnZhciBub3JtYWxpemVJdGVyYXRpb25Db3VudCA9IChjb3VudCkgPT4ge1xuXHRpZiAoY291bnQgPT09IHZvaWQgMCkgcmV0dXJuIDE7XG5cdGlmIChjb3VudCA9PT0gLTEgfHwgY291bnQgPT09IEluZmluaXR5KSByZXR1cm4gSW5maW5pdHk7XG5cdHJldHVybiBNYXRoLm1heCgxLCBNYXRoLmZsb29yKGNvdW50KSk7XG59O1xudmFyIG5vcm1hbGl6ZUl0ZXJhdGlvbnMgPSAobikgPT4gbiA9PT0gLTEgfHwgbiA9PT0gSW5maW5pdHkgPyBJbmZpbml0eSA6IE1hdGgubWF4KDEsIG4gPz8gMSk7XG52YXIgaXNTY3JvbGxEcml2ZW4gPSAodCkgPT4gdCAhPSBudWxsICYmIHR5cGVvZiB0ID09PSBcIm9iamVjdFwiICYmIHQua2luZCA9PT0gXCJzY3JvbGxcIjtcbnZhciBpc1ZpZXdEcml2ZW4gPSAodCkgPT4gdCAhPSBudWxsICYmIHR5cGVvZiB0ID09PSBcIm9iamVjdFwiICYmIHQua2luZCA9PT0gXCJ2aWV3XCI7XG52YXIgaXNTdHlsZUhvc3QgPSAobm9kZSkgPT4ge1xuXHRpZiAoIW5vZGUgfHwgbm9kZS5ub2RlVHlwZSAhPT0gMSkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoU3RyaW5nKG5vZGUubG9jYWxOYW1lIHx8IFwiXCIpLmluY2x1ZGVzKFwiLVwiKSkgcmV0dXJuIHRydWU7XG5cdGlmIChub2RlLnNoYWRvd1Jvb3QpIHJldHVybiB0cnVlO1xuXHRpZiAobm9kZS5zdHlsZXMgIT0gbnVsbCkgcmV0dXJuIHRydWU7XG5cdHJldHVybiBmYWxzZTtcbn07XG52YXIgcmVhZFNoZWV0UnVsZUNvdW50ID0gKHNoZWV0KSA9PiB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHNoZWV0LmNzc1J1bGVzLmxlbmd0aDtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cbn07XG52YXIgaXNBZG9wdGVkU2hlZXRFbXB0eSA9IChzaGVldCkgPT4ge1xuXHRpZiAoIXNoZWV0KSByZXR1cm4gdHJ1ZTtcblx0Y29uc3QgY291bnQgPSByZWFkU2hlZXRSdWxlQ291bnQoc2hlZXQpO1xuXHRpZiAoY291bnQgPT09IG51bGwpIHJldHVybiBmYWxzZTtcblx0cmV0dXJuIGNvdW50ID09PSAwO1xufTtcbnZhciBpc0NvbG9yVG9rZW4gPSAobmFtZSkgPT4gbmFtZSA9PT0gXCItLWJhc2UtY29sb3JcIiB8fCBuYW1lLnN0YXJ0c1dpdGgoXCItLWNvbG9yLVwiKSB8fCBuYW1lLmVuZHNXaXRoKFwiLWNvbG9yXCIpIHx8IG5hbWUuZW5kc1dpdGgoXCItZmdcIikgfHwgbmFtZS5lbmRzV2l0aChcIi1iZ1wiKTtcbnZhciBpc0VsZW1lbnRWaXNpYmxlID0gKGVsKSA9PiB7XG5cdGlmICghZWwuaXNDb25uZWN0ZWQpIHJldHVybiBmYWxzZTtcblx0aWYgKHR5cGVvZiBlbC5nZXRDbGllbnRSZWN0cyAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gdHJ1ZTtcblx0dHJ5IHtcblx0XHRyZXR1cm4gZWwuZ2V0Q2xpZW50UmVjdHMoKS5sZW5ndGggPiAwO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxufTtcbnZhciBpc1N0eWxlQmluZGluZyA9IChzdHlsZXMpID0+IHtcblx0cmV0dXJuIEFycmF5LmlzQXJyYXkoc3R5bGVzKSAmJiB0eXBlb2Ygc3R5bGVzWzBdID09PSBcImZ1bmN0aW9uXCI7XG59O1xudmFyIGlzRWZmZWN0aXZlbHlFbXB0eVN0eWxlVGV4dCA9IChjc3NUZXh0KSA9PiB7XG5cdGNvbnN0IHNvdXJjZSA9IHR5cGVvZiBjc3NUZXh0ID09PSBcInN0cmluZ1wiID8gY3NzVGV4dC50cmltKCkgOiBcIlwiO1xuXHRpZiAoIXNvdXJjZSkgcmV0dXJuIHRydWU7XG5cdGZvciAoY29uc3QgY2h1bmsgb2Ygc291cmNlLnNwbGl0KFwiO1wiKSkge1xuXHRcdGNvbnN0IGRlY2xhcmF0aW9uID0gY2h1bmsudHJpbSgpO1xuXHRcdGlmICghZGVjbGFyYXRpb24pIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGNvbG9uSW5kZXggPSBkZWNsYXJhdGlvbi5pbmRleE9mKFwiOlwiKTtcblx0XHRpZiAoY29sb25JbmRleCA8IDApIHJldHVybiBmYWxzZTtcblx0XHRpZiAoZGVjbGFyYXRpb24uc2xpY2UoY29sb25JbmRleCArIDEpLnRyaW0oKS5sZW5ndGggPiAwKSByZXR1cm4gZmFsc2U7XG5cdH1cblx0cmV0dXJuIHRydWU7XG59O1xudmFyIHBydW5lRW1wdHlTdHlsZUF0dHJpYnV0ZSA9IChlbGVtZW50KSA9PiB7XG5cdGlmIChlbGVtZW50ID09IG51bGwpIHJldHVybjtcblx0Y29uc3QgcmF3ID0gZWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJzdHlsZVwiKTtcblx0aWYgKHJhdyA9PSBudWxsKSByZXR1cm47XG5cdGlmIChpc0VmZmVjdGl2ZWx5RW1wdHlTdHlsZVRleHQocmF3KSkge1xuXHRcdGVsZW1lbnQuc3R5bGUuY3NzVGV4dCA9IFwiXCI7XG5cdFx0ZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoXCJzdHlsZVwiKTtcblx0fVxufTtcbnZhciBhcHBseU5vcm1hbGl6ZWRJbmxpbmVTdHlsZSA9IChlbGVtZW50LCBjc3NUZXh0KSA9PiB7XG5cdGlmIChpc0VmZmVjdGl2ZWx5RW1wdHlTdHlsZVRleHQoY3NzVGV4dCkpIHtcblx0XHRlbGVtZW50LnN0eWxlLmNzc1RleHQgPSBcIlwiO1xuXHRcdGVsZW1lbnQucmVtb3ZlQXR0cmlidXRlKFwic3R5bGVcIik7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGVsZW1lbnQuc3R5bGUuY3NzVGV4dCA9IGNzc1RleHQ7XG59O1xudmFyIGlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSA9ICh2YWx1ZSkgPT4ge1xuXHRpZiAodmFsdWUgPT0gbnVsbCB8fCB0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIpIHJldHVybiBmYWxzZTtcblx0dHJ5IHtcblx0XHRjb25zdCBDU1NTdHlsZVZhbHVlQ3RvciA9IGdsb2JhbFRoaXMuQ1NTU3R5bGVWYWx1ZTtcblx0XHRpZiAodHlwZW9mIENTU1N0eWxlVmFsdWVDdG9yID09PSBcImZ1bmN0aW9uXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBDU1NTdHlsZVZhbHVlQ3RvcikgcmV0dXJuIHRydWU7XG5cdFx0Zm9yIChsZXQgcHJvdG90eXBlID0gdmFsdWU7IHByb3RvdHlwZTsgcHJvdG90eXBlID0gT2JqZWN0LmdldFByb3RvdHlwZU9mKHByb3RvdHlwZSkpIGlmIChwcm90b3R5cGU/LmNvbnN0cnVjdG9yPy5uYW1lID09PSBcIkNTU1N0eWxlVmFsdWVcIikgcmV0dXJuIHRydWU7XG5cdH0gY2F0Y2gge31cblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciBpc1JlYWN0aXZlU3R5bGVWYWx1ZSA9ICh2YWx1ZSkgPT4ge1xuXHRpZiAodmFsdWUgPT0gbnVsbCB8fCB0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIgfHwgaXNOYXRpdmVDU1NTdHlsZVZhbHVlKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHR0cnkge1xuXHRcdHJldHVybiBcInZhbHVlXCIgaW4gdmFsdWU7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBpc1N0YXRpY1N0eWxlSW50ZXJwb2xhdGlvbiA9ICh2YWx1ZSkgPT4ge1xuXHRyZXR1cm4gdmFsdWUgPT0gbnVsbCB8fCB0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCI7XG59O1xudmFyIGVzY2FwZVJlZ0V4cCA9ICh2YWx1ZSkgPT4ge1xuXHRyZXR1cm4gdmFsdWUucmVwbGFjZSgvWy4qKz9eJHt9KCl8W1xcXVxcXFxdL2csIFwiXFxcXCQmXCIpO1xufTtcbnZhciBjb250YWluc01hcmtlciA9IChjc3NWYWx1ZSwgbWFya2VyKSA9PiB7XG5cdHJldHVybiBuZXcgUmVnRXhwKGB2YXJcXFxcKFxcXFxzKiR7ZXNjYXBlUmVnRXhwKG1hcmtlcil9XFxcXHMqXFxcXClgKS50ZXN0KGNzc1ZhbHVlKTtcbn07XG52YXIgcmVhZEF0dGFjaGVkQ1NTVW5pdCA9ICh0ZXh0KSA9PiB7XG5cdGNvbnN0IG1hdGNoID0gQ1NTX1VOSVRfVE9LRU5fUkUuZXhlYyh0ZXh0KTtcblx0aWYgKCFtYXRjaCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IGF1dGhvcmVkID0gbWF0Y2hbMF07XG5cdGNvbnN0IG5vcm1hbGl6ZWQgPSBhdXRob3JlZC50b0xvd2VyQ2FzZSgpO1xuXHRpZiAoIUNTU19ESU1FTlNJT05fVU5JVFMuaGFzKG5vcm1hbGl6ZWQpKSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIHtcblx0XHRhdXRob3JlZCxcblx0XHRub3JtYWxpemVkLFxuXHRcdGxlbmd0aDogYXV0aG9yZWQubGVuZ3RoXG5cdH07XG59O1xudmFyIGdldFdpbmRvd0NvbnN0cnVjdG9yID0gKHdpbiwgbmFtZSkgPT4ge1xuXHRyZXR1cm4gd2luPy5bbmFtZV0gPz8gZ2xvYmFsVGhpcz8uW25hbWVdO1xufTtcbnZhciBjcmVhdGVUeXBlZFVuaXRWYWx1ZSA9ICh3aW4sIHVuaXQsIHZhbHVlKSA9PiB7XG5cdGNvbnN0IENTU05hbWVzcGFjZSA9IHdpbj8uQ1NTO1xuXHRjb25zdCBmYWN0b3J5TmFtZSA9IGNzc1VuaXRGYWN0b3J5TmFtZSh1bml0KTtcblx0Y29uc3QgZmFjdG9yeSA9IENTU05hbWVzcGFjZT8uW2ZhY3RvcnlOYW1lXTtcblx0aWYgKHR5cGVvZiBmYWN0b3J5ID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWN0b3J5LmNhbGwoQ1NTTmFtZXNwYWNlLCB2YWx1ZSk7XG5cdGNvbnN0IENTU1VuaXRWYWx1ZUN0b3IgPSBnZXRXaW5kb3dDb25zdHJ1Y3Rvcih3aW4sIFwiQ1NTVW5pdFZhbHVlXCIpO1xuXHRpZiAodHlwZW9mIENTU1VuaXRWYWx1ZUN0b3IgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihgVHlwZWQgT00gZG9lcyBub3Qgc3VwcG9ydCBDU1MgdW5pdCBcIiR7dW5pdH1cImApO1xuXHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUN0b3IodmFsdWUsIGNzc1VuaXRDb25zdHJ1Y3Rvck5hbWUodW5pdCkpO1xufTtcbnZhciBpc1N0eWxlVmFsdWUgPSAodmFsKSA9PiBoYXNUeXBlZE9NICYmIHZhbCBpbnN0YW5jZW9mIENTU1N0eWxlVmFsdWU7XG52YXIgaXNVbml0VmFsdWUgPSAodmFsKSA9PiBoYXNUeXBlZE9NICYmIHZhbCBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZTtcbnZhciBxdWVyeUZpcnN0RGVlcCA9IChyb290LCBzZWxlY3RvcikgPT4ge1xuXHRpZiAoIXJvb3QgfHwgIXNlbGVjdG9yKSByZXR1cm4gbnVsbDtcblx0Y29uc3QgdHJ5UXVlcnkgPSAoc2NvcGUpID0+IHtcblx0XHR0cnkge1xuXHRcdFx0Y29uc3QgaGl0ID0gc2NvcGUucXVlcnlTZWxlY3Rvcj8uKHNlbGVjdG9yKTtcblx0XHRcdHJldHVybiBoaXQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCA/IGhpdCA6IG51bGw7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdH07XG5cdGNvbnN0IGRpcmVjdCA9IHRyeVF1ZXJ5KHJvb3QpO1xuXHRpZiAoZGlyZWN0KSByZXR1cm4gZGlyZWN0O1xuXHRpZiAocm9vdCBpbnN0YW5jZW9mIEVsZW1lbnQgJiYgcm9vdC5zaGFkb3dSb290KSB7XG5cdFx0Y29uc3QgaW5uZXIgPSBxdWVyeUZpcnN0RGVlcChyb290LnNoYWRvd1Jvb3QsIHNlbGVjdG9yKTtcblx0XHRpZiAoaW5uZXIpIHJldHVybiBpbm5lcjtcblx0fVxuXHRpZiAodHlwZW9mIHJvb3QucXVlcnlTZWxlY3RvckFsbCAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gbnVsbDtcblx0Zm9yIChjb25zdCBlbCBvZiByb290LnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpKSB7XG5cdFx0aWYgKCFlbC5zaGFkb3dSb290KSBjb250aW51ZTtcblx0XHRjb25zdCBoaXQgPSBxdWVyeUZpcnN0RGVlcChlbC5zaGFkb3dSb290LCBzZWxlY3Rvcik7XG5cdFx0aWYgKGhpdCkgcmV0dXJuIGhpdDtcblx0fVxuXHRyZXR1cm4gbnVsbDtcbn07XG5cbi8vIHNyYy9sYXllcnMudHNcbnZhciBjc3NMYXllck9yZGVyID0gKC4uLmdyb3VwcykgPT4ge1xuXHRjb25zdCBzZWVuID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0Y29uc3QgbmFtZXMgPSBbXTtcblx0Zm9yIChjb25zdCBncm91cCBvZiBncm91cHMpIHtcblx0XHRpZiAoZ3JvdXAgPT0gbnVsbCkgY29udGludWU7XG5cdFx0Y29uc3QgbGlzdCA9IHR5cGVvZiBncm91cCA9PT0gXCJzdHJpbmdcIiA/IFtncm91cF0gOiBncm91cDtcblx0XHRmb3IgKGNvbnN0IHJhdyBvZiBsaXN0KSB7XG5cdFx0XHRjb25zdCBuYW1lID0gU3RyaW5nKHJhdyB8fCBcIlwiKS50cmltKCk7XG5cdFx0XHRpZiAoIW5hbWUgfHwgc2Vlbi5oYXMobmFtZSkpIGNvbnRpbnVlO1xuXHRcdFx0c2Vlbi5hZGQobmFtZSk7XG5cdFx0XHRuYW1lcy5wdXNoKG5hbWUpO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gbmFtZXMubGVuZ3RoID8gYEBsYXllciAke25hbWVzLmpvaW4oXCIsIFwiKX07YCA6IFwiXCI7XG59O1xudmFyIHZlZWxhQ2FzY2FkZU9yZGVyID0gKCkgPT4gY3NzTGF5ZXJPcmRlcihWRUVMQV9DQVNDQURFX0xBWUVSUyk7XG52YXIgbWFrZUhvc3RMYXllck9yZGVyID0gKGV4dHJhKSA9PiBjc3NMYXllck9yZGVyKFVYX0hPU1RfTEFZRVJTLCBleHRyYSk7XG52YXIgY3NzTGF5ZXJCbG9jayA9IChsYXllck5hbWUsIGNzc1RleHQpID0+IHtcblx0Y29uc3QgYm9keSA9IChjc3NUZXh0IHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCFsYXllck5hbWUgfHwgIWJvZHkpIHJldHVybiBcIlwiO1xuXHRyZXR1cm4gYEBsYXllciAke2xheWVyTmFtZX0ge1xcbiR7Ym9keX1cXG59YDtcbn07XG52YXIgd3JhcENzc0xheWVyID0gKGNzc1RleHQsIGxheWVyTmFtZSkgPT4gbGF5ZXJOYW1lID8gYEBsYXllciAke2xheWVyTmFtZX0geyAke2Nzc1RleHR9IH1gIDogY3NzVGV4dDtcbnZhciBub3JtYWxpemVDc3NGb3JMYXllciA9IChsYXllck5hbWUsIGNzc1RleHQpID0+IHtcblx0Y29uc3QgdHJpbW1lZCA9IChjc3NUZXh0IHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCF0cmltbWVkKSByZXR1cm4gXCJcIjtcblx0aWYgKC9eQGxheWVyXFxiLy50ZXN0KHRyaW1tZWQpKSByZXR1cm4gdHJpbW1lZDtcblx0cmV0dXJuIGNzc0xheWVyQmxvY2sobGF5ZXJOYW1lLCB0cmltbWVkKTtcbn07XG52YXIgdW53cmFwT3V0ZXJMYXllckJsb2NrID0gKGNzcywgZXhwZWN0ZWROYW1lKSA9PiB7XG5cdGNvbnN0IG1hdGNoID0gY3NzLm1hdGNoKExBWUVSX09QRU4pO1xuXHRpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcblx0aWYgKGV4cGVjdGVkTmFtZSAmJiBtYXRjaFsxXSAhPT0gZXhwZWN0ZWROYW1lKSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgb3BlbiA9IG1hdGNoWzBdLmxhc3RJbmRleE9mKFwie1wiKTtcblx0bGV0IGRlcHRoID0gMDtcblx0Zm9yIChsZXQgaSA9IG9wZW47IGkgPCBjc3MubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBjaCA9IGNzc1tpXTtcblx0XHRpZiAoY2ggPT09IFwie1wiKSBkZXB0aCsrO1xuXHRcdGVsc2UgaWYgKGNoID09PSBcIn1cIikge1xuXHRcdFx0ZGVwdGgtLTtcblx0XHRcdGlmIChkZXB0aCA9PT0gMCkge1xuXHRcdFx0XHRpZiAoY3NzLnNsaWNlKGkgKyAxKS50cmltKCkpIHJldHVybiBudWxsO1xuXHRcdFx0XHRyZXR1cm4gY3NzLnNsaWNlKG9wZW4gKyAxLCBpKS50cmltKCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiBudWxsO1xufTtcbnZhciB1bndyYXBDc3NMYXllciA9IChjc3NUZXh0LCBsYXllck5hbWUpID0+IHtcblx0Y29uc3Qgc3RyaXBwZWQgPSBzdHJpcENzc1ByZWFtYmxlKGNzc1RleHQpO1xuXHRyZXR1cm4gdW53cmFwT3V0ZXJMYXllckJsb2NrKHN0cmlwcGVkLCBsYXllck5hbWUpID8/IHN0cmlwcGVkO1xufTtcbnZhciBjc3NJbXBvcnRXaXRoTGF5ZXIgPSAodXJsLCBsYXllciA9IFwiXCIpID0+IGBAaW1wb3J0IHVybChcIiR7dXJsfVwiKSAke2xheWVyICYmIHR5cGVvZiBsYXllciA9PT0gXCJzdHJpbmdcIiA/IGBsYXllcigke2xheWVyfSlgIDogXCJcIn07YDtcbnZhciBVWF9QUkVMT0FEX0hPU1RfQ1NTID0gY3NzTGF5ZXJCbG9jayhcInV4LXByZWxvYWRcIiwgXCI6aG9zdCB7IGJveC1zaXppbmc6IGJvcmRlci1ib3g7IH1cIik7XG52YXIgZ2V0T3JDcmVhdGVMYXllclJ1bGUgPSAoc2hlZXQsIGxheWVyTmFtZSkgPT4ge1xuXHRpZiAoIXNoZWV0IHx8ICFsYXllck5hbWUpIHJldHVybiB2b2lkIDA7XG5cdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldC5jc3NSdWxlcyB8fCBbXSk7XG5cdGNvbnN0IGV4aXN0aW5nID0gcnVsZXMuZmluZCgocnVsZSkgPT4gaXNMYXllckJsb2NrUnVsZShydWxlKSAmJiBydWxlLm5hbWUgPT09IGxheWVyTmFtZSk7XG5cdGlmIChleGlzdGluZykgcmV0dXJuIGV4aXN0aW5nO1xuXHR0cnkge1xuXHRcdGNvbnN0IHJ1bGVJbmRleCA9IHNoZWV0Lmluc2VydFJ1bGUoY3NzRW1wdHlMYXllclJ1bGUobGF5ZXJOYW1lKSwgcnVsZXMubGVuZ3RoKTtcblx0XHRjb25zdCBjcmVhdGVkID0gc2hlZXQuY3NzUnVsZXM/LltydWxlSW5kZXhdO1xuXHRcdHJldHVybiBpc0xheWVyQmxvY2tSdWxlKGNyZWF0ZWQpID8gY3JlYXRlZCA6IHZvaWQgMDtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuO1xuXHR9XG59O1xudmFyIGxpc3RMYXllclJ1bGVzID0gKHNoZWV0KSA9PiB7XG5cdHJldHVybiBBcnJheS5mcm9tKHNoZWV0Py5jc3NSdWxlcyB8fCBbXSkuZmlsdGVyKChydWxlKSA9PiB7XG5cdFx0aWYgKGlzTGF5ZXJCbG9ja1J1bGUocnVsZSkpIHJldHVybiB0cnVlO1xuXHRcdGlmIChpc0dyb3VwaW5nUnVsZShydWxlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdHJldHVybiB0eXBlb2YgcnVsZT8ubmFtZSA9PT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgcnVsZT8uY3NzUnVsZXMgIT09IFwidW5kZWZpbmVkXCI7XG5cdH0pO1xufTtcbnZhciBsaXN0TGF5ZXJTdGF0ZW1lbnROYW1lcyA9IChzaGVldCkgPT4ge1xuXHRjb25zdCBydWxlcyA9IEFycmF5LmZyb20oc2hlZXQ/LmNzc1J1bGVzIHx8IFtdKTtcblx0Y29uc3QgbmFtZXMgPSBbXTtcblx0Zm9yIChjb25zdCBydWxlIG9mIHJ1bGVzKSB7XG5cdFx0aWYgKCFpc0xheWVyU3RhdGVtZW50UnVsZShydWxlKSkgY29udGludWU7XG5cdFx0Y29uc3QgcmF3ID0gU3RyaW5nKHJ1bGU/Lm5hbWVMaXN0IHx8IHJ1bGU/Lm5hbWVUZXh0IHx8IFwiXCIpO1xuXHRcdGZvciAoY29uc3QgcGFydCBvZiByYXcuc3BsaXQoXCIsXCIpKSB7XG5cdFx0XHRjb25zdCBuYW1lID0gcGFydC50cmltKCk7XG5cdFx0XHRpZiAobmFtZSAmJiAhbmFtZXMuaW5jbHVkZXMobmFtZSkpIG5hbWVzLnB1c2gobmFtZSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBuYW1lcztcbn07XG52YXIgZW5zdXJlTGF5ZXJSdWxlID0gKHNoZWV0LCBsYXllck5hbWUpID0+IGdldE9yQ3JlYXRlTGF5ZXJSdWxlKHNoZWV0LCBsYXllck5hbWUpO1xudmFyIGluc2VydFJ1bGVJbnRvTGF5ZXIgPSAoc2hlZXQsIGxheWVyTmFtZSwgY3NzVGV4dCkgPT4ge1xuXHRjb25zdCBsYXllciA9IGVuc3VyZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcblx0aWYgKCFsYXllcikgcmV0dXJuIHZvaWQgMDtcblx0Y29uc3QgdGV4dCA9IFN0cmluZyhjc3NUZXh0IHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCF0ZXh0KSByZXR1cm4gdm9pZCAwO1xuXHR0cnkge1xuXHRcdGNvbnN0IGluZGV4ID0gbGF5ZXIuaW5zZXJ0UnVsZSh0ZXh0LCBsYXllci5jc3NSdWxlcy5sZW5ndGgpO1xuXHRcdHJldHVybiBsYXllci5jc3NSdWxlcz8uW2luZGV4XTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuO1xuXHR9XG59O1xudmFyIGRlbGV0ZVJ1bGVGcm9tTGF5ZXIgPSAoc2hlZXQsIGxheWVyTmFtZSwgaW5kZXgpID0+IHtcblx0Y29uc3QgbGF5ZXIgPSBlbnN1cmVMYXllclJ1bGUoc2hlZXQsIGxheWVyTmFtZSk7XG5cdGlmICghbGF5ZXIpIHJldHVybiBmYWxzZTtcblx0aWYgKCFOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSB8fCBpbmRleCA8IDAgfHwgaW5kZXggPj0gbGF5ZXIuY3NzUnVsZXMubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG5cdHRyeSB7XG5cdFx0bGF5ZXIuZGVsZXRlUnVsZShpbmRleCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBmaW5kU3R5bGVSdWxlSW5MYXllciA9IChzaGVldCwgbGF5ZXJOYW1lLCBzZWxlY3RvcikgPT4ge1xuXHRjb25zdCBsYXllciA9IGVuc3VyZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcblx0aWYgKCFsYXllcikgcmV0dXJuIHZvaWQgMDtcblx0Y29uc3Qgd2FudGVkID0gU3RyaW5nKHNlbGVjdG9yIHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCF3YW50ZWQpIHJldHVybiB2b2lkIDA7XG5cdHJldHVybiBBcnJheS5mcm9tKGxheWVyLmNzc1J1bGVzIHx8IFtdKS5maW5kKChydWxlKSA9PiBTdHJpbmcocnVsZT8uc2VsZWN0b3JUZXh0IHx8IFwiXCIpLnRyaW0oKSA9PT0gd2FudGVkKTtcbn07XG5cbi8vIHNyYy9pbXBvcnRzLnRzXG52YXIgZ2V0SW1wb3J0UnVsZVN0eWxlU2hlZXQgPSAocnVsZSkgPT4ge1xuXHRpZiAoIXJ1bGUpIHJldHVybiBudWxsO1xuXHRyZXR1cm4gcnVsZT8uc3R5bGVTaGVldCA/PyBudWxsO1xufTtcbnZhciBsaXN0SW1wb3J0UnVsZXMgPSAoc2hlZXQpID0+IHtcblx0cmV0dXJuIEFycmF5LmZyb20oc2hlZXQ/LmNzc1J1bGVzIHx8IFtdKS5maWx0ZXIoKHJ1bGUpID0+IGlzSW1wb3J0UnVsZShydWxlKSB8fCB0eXBlb2YgcnVsZT8uaHJlZiA9PT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgcnVsZT8uc3R5bGVTaGVldCAhPT0gXCJ1bmRlZmluZWRcIik7XG59O1xudmFyIGZpbmRJbXBvcnRSdWxlID0gKHNoZWV0LCBocmVmKSA9PiB7XG5cdGNvbnN0IHdhbnRlZCA9IFN0cmluZyhocmVmIHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCF3YW50ZWQpIHJldHVybiB2b2lkIDA7XG5cdHJldHVybiBsaXN0SW1wb3J0UnVsZXMoc2hlZXQpLmZpbmQoKHJ1bGUpID0+IFN0cmluZyhydWxlPy5ocmVmIHx8IFwiXCIpLnRyaW0oKSA9PT0gd2FudGVkKTtcbn07XG52YXIgZ2V0SW1wb3J0UnVsZUxheWVyTmFtZSA9IChydWxlKSA9PiB7XG5cdGlmICghcnVsZSkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHJhdyA9IHJ1bGU/LmxheWVyTmFtZTtcblx0aWYgKHJhdyA9PSBudWxsKSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIFN0cmluZyhyYXcpLnRyaW0oKSB8fCBudWxsO1xufTtcbnZhciBpbnNlcnRJbXBvcnRSdWxlID0gKHNoZWV0LCBocmVmLCBsYXllck5hbWUgPSBcIlwiKSA9PiB7XG5cdGNvbnN0IHVybCA9IFN0cmluZyhocmVmIHx8IFwiXCIpLnRyaW0oKTtcblx0aWYgKCFzaGVldCB8fCAhdXJsKSByZXR1cm4gdm9pZCAwO1xuXHRjb25zdCB0ZXh0ID0gY3NzSW1wb3J0V2l0aExheWVyKHVybCwgbGF5ZXJOYW1lKTtcblx0dHJ5IHtcblx0XHRjb25zdCBpbmRleCA9IHNoZWV0Lmluc2VydFJ1bGUodGV4dCwgMCk7XG5cdFx0Y29uc3QgY3JlYXRlZCA9IHNoZWV0LmNzc1J1bGVzPy5baW5kZXhdO1xuXHRcdHJldHVybiBpc0ltcG9ydFJ1bGUoY3JlYXRlZCkgPyBjcmVhdGVkIDogdm9pZCAwO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm47XG5cdH1cbn07XG52YXIgaW5zZXJ0SW1wb3J0UnVsZUFmdGVyUHJvbG9ndWUgPSAoc2hlZXQsIGhyZWYsIGxheWVyTmFtZSA9IFwiXCIpID0+IHtcblx0Y29uc3QgdXJsID0gU3RyaW5nKGhyZWYgfHwgXCJcIikudHJpbSgpO1xuXHRpZiAoIXNoZWV0IHx8ICF1cmwpIHJldHVybiB2b2lkIDA7XG5cdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldC5jc3NSdWxlcyB8fCBbXSk7XG5cdGxldCBpbmRleCA9IDA7XG5cdHdoaWxlIChpbmRleCA8IHJ1bGVzLmxlbmd0aCkge1xuXHRcdGNvbnN0IHJ1bGUgPSBydWxlc1tpbmRleF07XG5cdFx0Y29uc3QgdHlwZSA9IE51bWJlcihydWxlPy50eXBlKTtcblx0XHRjb25zdCB0ZXh0ID0gU3RyaW5nKHJ1bGU/LmNzc1RleHQgfHwgXCJcIik7XG5cdFx0Y29uc3QgaXNDaGFyc2V0ID0gdHlwZSA9PT0gMiB8fCAvXlxccypAY2hhcnNldFxcYi9pLnRlc3QodGV4dCk7XG5cdFx0Y29uc3QgaXNMYXllclN0YXRlbWVudCA9IHR5cGUgPT09IDEgfHwgaXNMYXllclN0YXRlbWVudFJ1bGUocnVsZSkgJiYgIXJ1bGU/LmNzc1J1bGVzIHx8IC9eXFxzKkBsYXllclxcYlteO3tdKjtcXHMqJC9pLnRlc3QodGV4dCk7XG5cdFx0aWYgKCFpc0NoYXJzZXQgJiYgIWlzTGF5ZXJTdGF0ZW1lbnQpIGJyZWFrO1xuXHRcdGluZGV4Kys7XG5cdH1cblx0dHJ5IHtcblx0XHRjb25zdCBpbnNlcnRlZCA9IHNoZWV0Lmluc2VydFJ1bGUoY3NzSW1wb3J0V2l0aExheWVyKHVybCwgbGF5ZXJOYW1lKSwgaW5kZXgpO1xuXHRcdGNvbnN0IGNyZWF0ZWQgPSBzaGVldC5jc3NSdWxlcz8uW2luc2VydGVkXTtcblx0XHRyZXR1cm4gaXNJbXBvcnRSdWxlKGNyZWF0ZWQpID8gY3JlYXRlZCA6IHZvaWQgMDtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuO1xuXHR9XG59O1xudmFyIGRlbGV0ZUltcG9ydFJ1bGUgPSAoc2hlZXQsIGluZGV4KSA9PiB7XG5cdGlmICghc2hlZXQpIHJldHVybiBmYWxzZTtcblx0aWYgKCFOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSB8fCBpbmRleCA8IDAgfHwgaW5kZXggPj0gc2hlZXQuY3NzUnVsZXMubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG5cdHRyeSB7XG5cdFx0c2hlZXQuZGVsZXRlUnVsZShpbmRleCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBhd2FpdEltcG9ydFJ1bGVTdHlsZVNoZWV0ID0gYXN5bmMgKHJ1bGUpID0+IHtcblx0aWYgKCFydWxlKSByZXR1cm4gbnVsbDtcblx0Zm9yIChsZXQgYXR0ZW1wdCA9IDA7IGF0dGVtcHQgPCA1MDsgYXR0ZW1wdCsrKSB7XG5cdFx0Y29uc3Qgc2hlZXQgPSBnZXRJbXBvcnRSdWxlU3R5bGVTaGVldChydWxlKTtcblx0XHRpZiAoc2hlZXQpIHJldHVybiBzaGVldDtcblx0XHRhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCAyMCkpO1xuXHR9XG5cdHJldHVybiBnZXRJbXBvcnRSdWxlU3R5bGVTaGVldChydWxlKTtcbn07XG5cbi8vIHNyYy9wcm9wZXJ0eS50c1xudmFyIHRva2VuaXplTnVtZXJpY0NTUyQxID0gKHNvdXJjZSkgPT4ge1xuXHRjb25zdCB0b2tlbnMgPSBbXTtcblx0bGV0IGN1cnNvciA9IDA7XG5cdHdoaWxlIChjdXJzb3IgPCBzb3VyY2UubGVuZ3RoKSB7XG5cdFx0Y29uc3QgcmVzdCA9IHNvdXJjZS5zbGljZShjdXJzb3IpO1xuXHRcdGNvbnN0IHdoaXRlc3BhY2UgPSAvXlxccysvLmV4ZWMocmVzdCk7XG5cdFx0aWYgKHdoaXRlc3BhY2UpIHtcblx0XHRcdGN1cnNvciArPSB3aGl0ZXNwYWNlWzBdLmxlbmd0aDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBudW1iZXIgPSAvXig/OlxcZCpcXC5cXGQrfFxcZCtcXC4/XFxkKikoPzpbZUVdWystXT9cXGQrKT8vLmV4ZWMocmVzdCk7XG5cdFx0aWYgKG51bWJlcikge1xuXHRcdFx0Y3Vyc29yICs9IG51bWJlclswXS5sZW5ndGg7XG5cdFx0XHRjb25zdCB1bml0TWF0Y2ggPSBDU1NfVU5JVF9UT0tFTl9SRS5leGVjKHNvdXJjZS5zbGljZShjdXJzb3IpKTtcblx0XHRcdGNvbnN0IHVuaXQgPSB1bml0TWF0Y2g/LlswXSA/PyBudWxsO1xuXHRcdFx0aWYgKHVuaXRNYXRjaCkgY3Vyc29yICs9IHVuaXRNYXRjaFswXS5sZW5ndGg7XG5cdFx0XHR0b2tlbnMucHVzaCh7XG5cdFx0XHRcdGtpbmQ6IFwibnVtYmVyXCIsXG5cdFx0XHRcdHZhbHVlOiBOdW1iZXIobnVtYmVyWzBdKSxcblx0XHRcdFx0dW5pdDogdW5pdCA9PSBudWxsID8gbnVsbCA6IHVuaXQudG9Mb3dlckNhc2UoKVxuXHRcdFx0fSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgaWRlbnRpZmllciA9IC9eW2EtekEtWl9dW2EtekEtWjAtOV8tXSovLmV4ZWMocmVzdCk7XG5cdFx0aWYgKGlkZW50aWZpZXIpIHtcblx0XHRcdHRva2Vucy5wdXNoKHtcblx0XHRcdFx0a2luZDogXCJpZGVudGlmaWVyXCIsXG5cdFx0XHRcdHZhbHVlOiBpZGVudGlmaWVyWzBdLnRvTG93ZXJDYXNlKClcblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yICs9IGlkZW50aWZpZXJbMF0ubGVuZ3RoO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGNvbnN0IHN5bWJvbCA9IHJlc3RbMF07XG5cdFx0aWYgKFtcblx0XHRcdFwiK1wiLFxuXHRcdFx0XCItXCIsXG5cdFx0XHRcIipcIixcblx0XHRcdFwiL1wiLFxuXHRcdFx0XCIoXCIsXG5cdFx0XHRcIilcIixcblx0XHRcdFwiLFwiXG5cdFx0XS5pbmNsdWRlcyhzeW1ib2wpKSB7XG5cdFx0XHR0b2tlbnMucHVzaCh7XG5cdFx0XHRcdGtpbmQ6IFwic3ltYm9sXCIsXG5cdFx0XHRcdHZhbHVlOiBzeW1ib2xcblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yKys7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0dGhyb3cgbmV3IFN5bnRheEVycm9yKGBVbnN1cHBvcnRlZCB0b2tlbiBuZWFyIFwiJHtyZXN0fVwiYCk7XG5cdH1cblx0cmV0dXJuIHRva2Vucztcbn07XG52YXIgTnVtZXJpY1R5cGVkT01QYXJzZXIkMSA9IGNsYXNzIHtcblx0dG9rZW5zO1xuXHR3aW47XG5cdGluZGV4ID0gMDtcblx0Y29uc3RydWN0b3IodG9rZW5zLCB3aW4pIHtcblx0XHR0aGlzLnRva2VucyA9IHRva2Vucztcblx0XHR0aGlzLndpbiA9IHdpbjtcblx0fVxuXHRwYXJzZSgpIHtcblx0XHRjb25zdCByb290ID0gdGhpcy5wYXJzZVN1bSgpO1xuXHRcdGlmICh0aGlzLmluZGV4ICE9PSB0aGlzLnRva2Vucy5sZW5ndGgpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgdHJhaWxpbmcgZXhwcmVzc2lvblwiKTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRjdXJyZW50KCkge1xuXHRcdHJldHVybiB0aGlzLnRva2Vuc1t0aGlzLmluZGV4XTtcblx0fVxuXHRjb25zdW1lKCkge1xuXHRcdGNvbnN0IHRva2VuID0gdGhpcy50b2tlbnNbdGhpcy5pbmRleF07XG5cdFx0aWYgKCF0b2tlbikgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgZXhwcmVzc2lvblwiKTtcblx0XHR0aGlzLmluZGV4Kys7XG5cdFx0cmV0dXJuIHRva2VuO1xuXHR9XG5cdGNvbnN1bWVTeW1ib2woc3ltYm9sKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLmNvbnN1bWUoKTtcblx0XHRpZiAodG9rZW4ua2luZCAhPT0gXCJzeW1ib2xcIiB8fCB0b2tlbi52YWx1ZSAhPT0gc3ltYm9sKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoYEV4cGVjdGVkIFwiJHtzeW1ib2x9XCJgKTtcblx0fVxuXHRtYXRjaGVzU3ltYm9sKHN5bWJvbCkge1xuXHRcdGNvbnN0IHRva2VuID0gdGhpcy5jdXJyZW50KCk7XG5cdFx0cmV0dXJuIHRva2VuPy5raW5kID09PSBcInN5bWJvbFwiICYmIHRva2VuLnZhbHVlID09PSBzeW1ib2w7XG5cdH1cblx0Y3JlYXRlTWF0aChuYW1lLCAuLi52YWx1ZXMpIHtcblx0XHRjb25zdCBDb25zdHJ1Y3RvciA9IGdldFdpbmRvd0NvbnN0cnVjdG9yKHRoaXMud2luLCBuYW1lKTtcblx0XHRpZiAodHlwZW9mIENvbnN0cnVjdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYCR7bmFtZX0gaXMgbm90IHN1cHBvcnRlZGApO1xuXHRcdHJldHVybiBuZXcgQ29uc3RydWN0b3IoLi4udmFsdWVzKTtcblx0fVxuXHRwYXJzZVN1bSgpIHtcblx0XHRsZXQgdmFsdWUgPSB0aGlzLnBhcnNlUHJvZHVjdCgpO1xuXHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIrXCIpIHx8IHRoaXMubWF0Y2hlc1N5bWJvbChcIi1cIikpIHtcblx0XHRcdGNvbnN0IG9wZXJhdG9yID0gdGhpcy5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCByaWdodCA9IHRoaXMucGFyc2VQcm9kdWN0KCk7XG5cdFx0XHRpZiAob3BlcmF0b3Iua2luZCAhPT0gXCJzeW1ib2xcIikgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiRXhwZWN0ZWQgc3VtIG9wZXJhdG9yXCIpO1xuXHRcdFx0aWYgKG9wZXJhdG9yLnZhbHVlID09PSBcIitcIikgdmFsdWUgPSB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoU3VtXCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFN1bVwiLCB2YWx1ZSwgdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCByaWdodCkpO1xuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWU7XG5cdH1cblx0cGFyc2VQcm9kdWN0KCkge1xuXHRcdGxldCB2YWx1ZSA9IHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIqXCIpIHx8IHRoaXMubWF0Y2hlc1N5bWJvbChcIi9cIikpIHtcblx0XHRcdGNvbnN0IG9wZXJhdG9yID0gdGhpcy5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCByaWdodCA9IHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdFx0aWYgKG9wZXJhdG9yLmtpbmQgIT09IFwic3ltYm9sXCIpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIHByb2R1Y3Qgb3BlcmF0b3JcIik7XG5cdFx0XHRpZiAob3BlcmF0b3IudmFsdWUgPT09IFwiKlwiKSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhQcm9kdWN0XCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFByb2R1Y3RcIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhJbnZlcnRcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlVW5hcnkoKSB7XG5cdFx0aWYgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikpIHtcblx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdH1cblx0XHRpZiAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCB0aGlzLnBhcnNlVW5hcnkoKSk7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnBhcnNlUHJpbWFyeSgpO1xuXHR9XG5cdHBhcnNlUHJpbWFyeSgpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcIm51bWJlclwiKSByZXR1cm4gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHRva2VuLnVuaXQgPz8gXCJudW1iZXJcIiwgdG9rZW4udmFsdWUpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcInN5bWJvbFwiICYmIHRva2VuLnZhbHVlID09PSBcIihcIikge1xuXHRcdFx0Y29uc3QgdmFsdWUgPSB0aGlzLnBhcnNlU3VtKCk7XG5cdFx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJpZGVudGlmaWVyXCIpIHJldHVybiB0aGlzLnBhcnNlRnVuY3Rpb24odG9rZW4udmFsdWUpO1xuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIGEgbnVtZXJpYyB2YWx1ZVwiKTtcblx0fVxuXHRwYXJzZUZ1bmN0aW9uKG5hbWUpIHtcblx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIoXCIpO1xuXHRcdGlmIChuYW1lID09PSBcImNhbGNcIikge1xuXHRcdFx0Y29uc3QgdmFsdWUgPSB0aGlzLnBhcnNlU3VtKCk7XG5cdFx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0XHRjb25zdCB2YWx1ZXMgPSBbXTtcblx0XHRpZiAoIXRoaXMubWF0Y2hlc1N5bWJvbChcIilcIikpIHtcblx0XHRcdHZhbHVlcy5wdXNoKHRoaXMucGFyc2VTdW0oKSk7XG5cdFx0XHR3aGlsZSAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLFwiKSkge1xuXHRcdFx0XHR0aGlzLmNvbnN1bWUoKTtcblx0XHRcdFx0dmFsdWVzLnB1c2godGhpcy5wYXJzZVN1bSgpKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5jb25zdW1lU3ltYm9sKFwiKVwiKTtcblx0XHRpZiAobmFtZSA9PT0gXCJtaW5cIikge1xuXHRcdFx0aWYgKHZhbHVlcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIm1pbigpIHJlcXVpcmVzIGEgdmFsdWVcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE1pblwiLCAuLi52YWx1ZXMpO1xuXHRcdH1cblx0XHRpZiAobmFtZSA9PT0gXCJtYXhcIikge1xuXHRcdFx0aWYgKHZhbHVlcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIm1heCgpIHJlcXVpcmVzIGEgdmFsdWVcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE1heFwiLCAuLi52YWx1ZXMpO1xuXHRcdH1cblx0XHRpZiAobmFtZSA9PT0gXCJjbGFtcFwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCAhPT0gMykgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiY2xhbXAoKSByZXF1aXJlcyB0aHJlZSB2YWx1ZXNcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aENsYW1wXCIsIHZhbHVlc1swXSwgdmFsdWVzWzFdLCB2YWx1ZXNbMl0pO1xuXHRcdH1cblx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoYFVuc3VwcG9ydGVkIGZ1bmN0aW9uIFwiJHtuYW1lfVwiYCk7XG5cdH1cbn07XG52YXIgcGFyc2VUb1R5cGVkT00gPSAoY3NzVmFsdWUsIHdpbikgPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IHRva2VucyA9IHRva2VuaXplTnVtZXJpY0NTUyQxKGNzc1ZhbHVlKTtcblx0XHRyZXR1cm4gbmV3IE51bWVyaWNUeXBlZE9NUGFyc2VyJDEodG9rZW5zLCB3aW4pLnBhcnNlKCk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIHNldFByb3BlcnR5SWZOb3RFcXVhbCA9IChzdHlsZVJlZiwga2ViYWIsIHZhbHVlLCBpbXBvcnRhbmNlID0gXCJcIikgPT4ge1xuXHRpZiAoIXN0eWxlUmVmIHx8ICFrZWJhYikgcmV0dXJuO1xuXHRpZiAodmFsdWUgPT0gbnVsbCkge1xuXHRcdGlmIChzdHlsZVJlZi5nZXRQcm9wZXJ0eVZhbHVlKGtlYmFiKSAhPT0gXCJcIikgc3R5bGVSZWYucmVtb3ZlUHJvcGVydHkoa2ViYWIpO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAoc3R5bGVSZWYuZ2V0UHJvcGVydHlWYWx1ZShrZWJhYikgIT09IHZhbHVlKSBzdHlsZVJlZi5zZXRQcm9wZXJ0eShrZWJhYiwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5VHlwZWQgPSAoZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdGlmICghZWxlbWVudCB8fCAhbmFtZSkgcmV0dXJuIGVsZW1lbnQ7XG5cdGNvbnN0IGtlYmFiID0gY2FtZWxUb0tlYmFiKG5hbWUpO1xuXHRjb25zdCBzdHlsZVJlZiA9IGVsZW1lbnQuc3R5bGU7XG5cdGNvbnN0IHN0eWxlTWFwUmVmID0gZWxlbWVudC5hdHRyaWJ1dGVTdHlsZU1hcCA/PyBlbGVtZW50LnN0eWxlTWFwO1xuXHRpZiAoIWhhc1R5cGVkT00gfHwgIXN0eWxlTWFwUmVmKSByZXR1cm4gc2V0U3R5bGVQcm9wZXJ0eUZhbGxiYWNrKGVsZW1lbnQsIG5hbWUsIHZhbHVlLCBpbXBvcnRhbmNlKTtcblx0Y29uc3Qgd2luID0gZWxlbWVudC5vd25lckRvY3VtZW50Py5kZWZhdWx0VmlldyA/PyBnbG9iYWxUaGlzO1xuXHRsZXQgdmFsID0gaGFzVmFsdWUodmFsdWUpICYmIGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSA/IHZhbHVlLnZhbHVlIDogdmFsdWU7XG5cdGlmICh2YWwgPT0gbnVsbCkge1xuXHRcdHN0eWxlTWFwUmVmLmRlbGV0ZT8uKGtlYmFiKTtcblx0XHRpZiAoc3R5bGVSZWYpIHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIG51bGwsIGltcG9ydGFuY2UpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkge1xuXHRcdGNvbnN0IG9sZCA9IHN0eWxlTWFwUmVmLmdldChrZWJhYik7XG5cdFx0aWYgKGlzVW5pdFZhbHVlKHZhbCkgJiYgaXNVbml0VmFsdWUob2xkKSkge1xuXHRcdFx0aWYgKG9sZC52YWx1ZSA9PT0gdmFsLnZhbHVlICYmIG9sZC51bml0ID09PSB2YWwudW5pdCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0fSBlbHNlIGlmIChvbGQgPT09IHZhbCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0c3R5bGVNYXBSZWYuc2V0KGtlYmFiLCB2YWwpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmICh0eXBlb2YgdmFsID09PSBcIm51bWJlclwiKSB7XG5cdFx0aWYgKENTUz8ubnVtYmVyICYmICFrZWJhYi5zdGFydHNXaXRoKFwiLS1cIikpIHtcblx0XHRcdGNvbnN0IG5ld1ZhbCA9IENTUy5udW1iZXIodmFsKTtcblx0XHRcdGNvbnN0IG9sZCA9IHN0eWxlTWFwUmVmLmdldChrZWJhYik7XG5cdFx0XHRpZiAoaXNVbml0VmFsdWUob2xkKSAmJiBvbGQudmFsdWUgPT09IG5ld1ZhbC52YWx1ZSAmJiBvbGQudW5pdCA9PT0gbmV3VmFsLnVuaXQpIHJldHVybiBlbGVtZW50O1xuXHRcdFx0c3R5bGVNYXBSZWYuc2V0KGtlYmFiLCBuZXdWYWwpO1xuXHRcdFx0cmV0dXJuIGVsZW1lbnQ7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRcdHJldHVybiBlbGVtZW50O1xuXHRcdH1cblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdGlmICgvXFxiKGNhbGN8bWlufG1heHxjbGFtcClcXHMqXFwoLy50ZXN0KHZhbCkpIHtcblx0XHRcdGNvbnN0IHBhcnNlZCA9IHBhcnNlVG9UeXBlZE9NKHZhbCwgd2luKTtcblx0XHRcdGlmIChwYXJzZWQpIHRyeSB7XG5cdFx0XHRcdHN0eWxlTWFwUmVmLnNldChrZWJhYiwgcGFyc2VkKTtcblx0XHRcdFx0cmV0dXJuIGVsZW1lbnQ7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0fVxuXHRcdGNvbnN0IG1heWJlTnVtID0gdHJ5U3RyaW5nQXNOdW1iZXIodmFsKTtcblx0XHRpZiAodHlwZW9mIG1heWJlTnVtID09PSBcIm51bWJlclwiICYmIENTUz8ubnVtYmVyICYmICFrZWJhYi5zdGFydHNXaXRoKFwiLS1cIikpIHtcblx0XHRcdGNvbnN0IG5ld1ZhbCA9IENTUy5udW1iZXIobWF5YmVOdW0pO1xuXHRcdFx0Y29uc3Qgb2xkID0gc3R5bGVNYXBSZWYuZ2V0KGtlYmFiKTtcblx0XHRcdGlmIChpc1VuaXRWYWx1ZShvbGQpICYmIG9sZC52YWx1ZSA9PT0gbmV3VmFsLnZhbHVlICYmIG9sZC51bml0ID09PSBuZXdWYWwudW5pdCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0XHRzdHlsZU1hcFJlZi5zZXQoa2ViYWIsIG5ld1ZhbCk7XG5cdFx0XHRyZXR1cm4gZWxlbWVudDtcblx0XHR9XG5cdFx0c2V0UHJvcGVydHlJZk5vdEVxdWFsKHN0eWxlUmVmLCBrZWJhYiwgdmFsLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRzZXRQcm9wZXJ0eUlmTm90RXF1YWwoc3R5bGVSZWYsIGtlYmFiLCBTdHJpbmcodmFsKSwgaW1wb3J0YW5jZSk7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5RmFsbGJhY2sgPSAoZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdGlmICghZWxlbWVudCB8fCAhbmFtZSkgcmV0dXJuIGVsZW1lbnQ7XG5cdGNvbnN0IGtlYmFiID0gY2FtZWxUb0tlYmFiKG5hbWUpO1xuXHRjb25zdCBzdHlsZVJlZiA9IGVsZW1lbnQuc3R5bGU7XG5cdGlmICghc3R5bGVSZWYpIHJldHVybiBlbGVtZW50O1xuXHRsZXQgdmFsID0gaGFzVmFsdWUodmFsdWUpICYmIGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSA/IHZhbHVlLnZhbHVlIDogdmFsdWU7XG5cdGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiICYmICFpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkgdmFsID0gdHJ5U3RyaW5nQXNOdW1iZXIodmFsKSA/PyB2YWw7XG5cdGlmICh2YWwgPT0gbnVsbCkge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIG51bGwsIGltcG9ydGFuY2UpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJudW1iZXJcIikge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRzZXRQcm9wZXJ0eUlmTm90RXF1YWwoc3R5bGVSZWYsIGtlYmFiLCBTdHJpbmcodmFsKSwgaW1wb3J0YW5jZSk7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5ID0gKGVsZW1lbnQsIG5hbWUsIHZhbHVlLCBpbXBvcnRhbmNlID0gXCJcIikgPT4ge1xuXHRyZXR1cm4gaGFzVHlwZWRPTSA/IHNldFN0eWxlUHJvcGVydHlUeXBlZChlbGVtZW50LCBuYW1lLCB2YWx1ZSwgaW1wb3J0YW5jZSkgOiBzZXRTdHlsZVByb3BlcnR5RmFsbGJhY2soZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBoYW5kbGVTdHlsZUNoYW5nZSA9IChlbCwgcHJvcCwgdmFsKSA9PiB7XG5cdGNvbnN0IHN0eWxlUmVmID0gZWw/LnN0eWxlO1xuXHRpZiAoIXByb3AgfHwgdHlwZW9mIHByb3AgIT09IFwic3RyaW5nXCIgfHwgIWVsIHx8ICFzdHlsZVJlZikgcmV0dXJuIGVsO1xuXHQkYXZvaWRUcmlnZ2VyKHZhbCwgKCkgPT4ge1xuXHRcdGlmIChpc1ZhbCh2YWwpIHx8IGhhc1ZhbHVlKHZhbCkgfHwgaXNWYWx1ZVVuaXQodmFsKSkgc2V0U3R5bGVQcm9wZXJ0eShlbCwgcHJvcCwgdmFsKTtcblx0XHRlbHNlIGlmICh2YWwgPT0gbnVsbCkgZWwuc3R5bGUucmVtb3ZlUHJvcGVydHkoY2FtZWxUb0tlYmFiKHByb3ApKTtcblx0fSk7XG5cdHJldHVybiBlbDtcbn07XG5cbi8vIHNyYy9zaGVldHMudHNcbnZhciBzZXRTdHlsZUluUnVsZSA9IChzZWxlY3RvciwgbmFtZSwgdmFsdWUpID0+IHtcblx0cmV0dXJuIHNldFN0eWxlUHJvcGVydHkoZ2V0U3R5bGVSdWxlKHNlbGVjdG9yKSwgbmFtZSwgdmFsdWUpO1xufTtcbnZhciBzZXRTdHlsZVJ1bGUgPSAoc2VsZWN0b3IsIHNoZWV0KSA9PiB7XG5cdGNvbnN0IHJ1bGUgPSBnZXRTdHlsZVJ1bGUoc2VsZWN0b3IpO1xuXHRPYmplY3QuZW50cmllcyhzaGVldCkuZm9yRWFjaCgoW3Byb3BOYW1lLCBwcm9wVmFsdWVdKSA9PiBzZXRTdHlsZVByb3BlcnR5KHJ1bGUsIHByb3BOYW1lLCBwcm9wVmFsdWUpKTtcblx0cmV0dXJuIHJ1bGU7XG59O1xudmFyIGxvYWRTdHlsZVNoZWV0ID0gKGlubGluZSwgYmFzZSwgbGF5ZXIgPSBcIlwiLCBpbnRlZ3JpdHkpID0+IHtcblx0Y29uc3QgbG9hZCA9IGZldGNoQW5kQ2FjaGUoaW5saW5lKTtcblx0Y29uc3QgdXJsID0gdHlwZW9mIGlubGluZSA9PSBcInN0cmluZ1wiID8gVVJMLmNhblBhcnNlKGlubGluZSkgPyBpbmxpbmUgOiBsb2FkIDogbG9hZDtcblx0aWYgKGJhc2U/LlswXSkgYmFzZVswXS5mZXRjaFByaW9yaXR5ID0gXCJoaWdoXCI7XG5cdGlmIChiYXNlICYmIHVybCAmJiB0eXBlb2YgdXJsID09IFwic3RyaW5nXCIpIHNldFN0eWxlVVJMKGJhc2UsIHVybCwgbGF5ZXIpO1xuXHRpZiAoYmFzZT8uWzBdICYmICghVVJMLmNhblBhcnNlKGlubGluZSkgfHwgaW50ZWdyaXR5KSAmJiBiYXNlPy5bMF0gaW5zdGFuY2VvZiBIVE1MTGlua0VsZW1lbnQpIHt9XG5cdHJldHVybiBwcm9taXNlT3JEaXJlY3QobG9hZCwgKHJlcykgPT4ge1xuXHRcdGlmIChiYXNlPy5bMF0gJiYgcmVzKSB7XG5cdFx0XHRzZXRTdHlsZVVSTChiYXNlLCByZXMsIGxheWVyKTtcblx0XHRcdGJhc2U/LlswXS5zZXRBdHRyaWJ1dGUoXCJsb2FkZWRcIiwgXCJcIik7XG5cdFx0fVxuXHR9KT8uY2F0Y2g/LigoZXJyb3IpID0+IHtcblx0XHRjb25zb2xlLndhcm4oXCJGYWlsZWQgdG8gbG9hZCBzdHlsZSBzaGVldDpcIiwgZXJyb3IpO1xuXHR9KTtcbn07XG52YXIgbG9hZEJsb2JTdHlsZSA9IChpbmxpbmUpID0+IHtcblx0Y29uc3Qgc3R5bGUgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5jcmVhdGVFbGVtZW50Py4oXCJsaW5rXCIpIDogbnVsbDtcblx0aWYgKHN0eWxlKSBzdHlsZS5mZXRjaFByaW9yaXR5ID0gXCJoaWdoXCI7XG5cdGlmIChzdHlsZSkge1xuXHRcdE9iamVjdC5hc3NpZ24oc3R5bGUsIHtcblx0XHRcdHJlbDogXCJzdHlsZXNoZWV0XCIsXG5cdFx0XHR0eXBlOiBcInRleHQvY3NzXCIsXG5cdFx0XHRjcm9zc09yaWdpbjogXCJzYW1lLW9yaWdpblwiXG5cdFx0fSk7XG5cdFx0c3R5bGUuZGF0YXNldC5vd25lciA9IFwiRE9NXCI7XG5cdFx0bG9hZFN0eWxlU2hlZXQoaW5saW5lLCBbc3R5bGUsIFwiaHJlZlwiXSk7XG5cdFx0dHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuaGVhZC5hcHBlbmQoc3R5bGUpO1xuXHRcdHJldHVybiBzdHlsZTtcblx0fVxuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgbG9hZElubGluZVN0eWxlID0gKGlubGluZSwgcm9vdEVsZW1lbnQgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5oZWFkIDogbnVsbCwgbGF5ZXIgPSBcIlwiKSA9PiB7XG5cdGNvbnN0IFBMQUNFID0gcm9vdEVsZW1lbnQ/LnF1ZXJ5U2VsZWN0b3I/LihcImhlYWRcIikgPz8gcm9vdEVsZW1lbnQ7XG5cdGlmICh0eXBlb2YgSFRNTEhlYWRFbGVtZW50ICE9IFwidW5kZWZpbmVkXCIgJiYgUExBQ0UgaW5zdGFuY2VvZiBIVE1MSGVhZEVsZW1lbnQpIHJldHVybiBsb2FkQmxvYlN0eWxlKGlubGluZSk7XG5cdGNvbnN0IHN0eWxlID0gdHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgPyBkb2N1bWVudD8uY3JlYXRlRWxlbWVudD8uKFwic3R5bGVcIikgOiBudWxsO1xuXHRpZiAoc3R5bGUpIHtcblx0XHRzdHlsZS5kYXRhc2V0Lm93bmVyID0gXCJET01cIjtcblx0XHRsb2FkU3R5bGVTaGVldChpbmxpbmUsIFtzdHlsZSwgXCJpbm5lckhUTUxcIl0sIGxheWVyKTtcblx0XHRQTEFDRT8ucHJlcGVuZD8uKHN0eWxlKTtcblx0XHRyZXR1cm4gc3R5bGU7XG5cdH1cblx0cmV0dXJuIG51bGw7XG59O1xudmFyIHNldFByb3BlcnR5ID0gKHRhcmdldCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdHJldHVybiBzZXRTdHlsZVByb3BlcnR5KHRhcmdldCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBwcmVsb2FkU3R5bGUgPSAoc3R5bGVzKSA9PiB7XG5cdHJldHVybiBsb2FkQXNBZG9wdGVkKHN0eWxlcywgXCJcIik7XG59O1xudmFyIHJlbWVtYmVyQWRvcHRlZFRleHQgPSAoc2hlZXQsIGNzc1RleHQpID0+IHtcblx0YWRvcHRlZEFwcGxpZWRUZXh0LnNldChzaGVldCwgY3NzVGV4dCk7XG5cdGFkb3B0ZWRGaWxsZWQuYWRkKHNoZWV0KTtcbn07XG52YXIgY3NzVGV4dEZvckFkb3B0ZWRTaGVldCA9IChzaGVldCkgPT4ge1xuXHRpZiAoIXNoZWV0KSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgc3RvcmVkID0gYWRvcHRlZEFwcGxpZWRUZXh0LmdldChzaGVldCk7XG5cdGlmIChzdG9yZWQpIHJldHVybiBzdG9yZWQ7XG5cdGZvciAoY29uc3QgW2tleSwgbWFwcGVkXSBvZiBhZG9wdGVkTWFwKSBpZiAobWFwcGVkID09PSBzaGVldCAmJiB0eXBlb2Yga2V5ID09PSBcInN0cmluZ1wiKSByZXR1cm4ga2V5O1xuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudCA9IChzaGVldCwgY3NzVGV4dCkgPT4ge1xuXHRpZiAoIXNoZWV0KSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHRleHQgPSBjc3NUZXh0IHx8IGNzc1RleHRGb3JBZG9wdGVkU2hlZXQoc2hlZXQpO1xuXHRjb25zdCBjb3VudCA9IHJlYWRTaGVldFJ1bGVDb3VudChzaGVldCk7XG5cdGlmIChjb3VudCA9PT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoY291bnQgPiAwKSB7XG5cdFx0YWRvcHRlZEZpbGxlZC5hZGQoc2hlZXQpO1xuXHRcdGlmICh0ZXh0ICYmICFhZG9wdGVkQXBwbGllZFRleHQuaGFzKHNoZWV0KSkgYWRvcHRlZEFwcGxpZWRUZXh0LnNldChzaGVldCwgdGV4dCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0aWYgKCF0ZXh0KSByZXR1cm4gZmFsc2U7XG5cdGlmIChhcHBseUFkb3B0ZWRTdHlsZVRleHQoc2hlZXQsIHRleHQpKSB7XG5cdFx0cmVtZW1iZXJBZG9wdGVkVGV4dChzaGVldCwgdGV4dCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciBhcHBseUFkb3B0ZWRTdHlsZVRleHQgPSAoc2hlZXQsIGNzc1RleHQpID0+IHtcblx0aWYgKCFzaGVldCB8fCAhY3NzVGV4dCkgcmV0dXJuIGZhbHNlO1xuXHR0cnkge1xuXHRcdHNoZWV0LnJlcGxhY2VTeW5jKGNzc1RleHQpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnN0IG1lc3NhZ2UgPSBTdHJpbmcoZXJyb3I/Lm1lc3NhZ2UgfHwgXCJcIikudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIShtZXNzYWdlLmluY2x1ZGVzKFwiQGltcG9ydCBydWxlcyBhcmUgbm90IGFsbG93ZWRcIikgfHwgbWVzc2FnZS5pbmNsdWRlcyhcIkBpbXBvcnRcIikgJiYgbWVzc2FnZS5pbmNsdWRlcyhcIm5vdCBhbGxvd2VkXCIpKSkgY29uc29sZS53YXJuKFwiW0RPTV0gRmFpbGVkIHRvIGFwcGx5IGFkb3B0ZWQgc3R5bGVzaGVldDpcIiwgZXJyb3IpO1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBzaGVldEZvckJsb2IgPSAoYmxvYikgPT4ge1xuXHRsZXQgc2hlZXQgPSBhZG9wdGVkQmxvYk1hcC5nZXQoYmxvYik7XG5cdGlmICghc2hlZXQpIHtcblx0XHRzaGVldCA9IG5ldyBDU1NTdHlsZVNoZWV0KCk7XG5cdFx0YWRvcHRlZEJsb2JNYXAuc2V0KGJsb2IsIHNoZWV0KTtcblx0fVxuXHRyZXR1cm4gc2hlZXQ7XG59O1xudmFyIGxvYWRBc0Fkb3B0ZWQgPSAoc3R5bGVzLCBsYXllck5hbWUgPSBudWxsKSA9PiB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIGxvYWRBc0Fkb3B0ZWRVbnNhZmUoc3R5bGVzLCBsYXllck5hbWUpO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnNvbGUud2FybihcIltET01dIGxvYWRBc0Fkb3B0ZWQgZmFpbGVkXCIsIGVycm9yKTtcblx0XHRpZiAodHlwZW9mIHN0eWxlcyA9PT0gXCJzdHJpbmdcIikgbG9hZElubGluZVN0eWxlKHN0eWxlcywgdm9pZCAwLCBsYXllck5hbWUgfHwgXCJcIik7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cbn07XG52YXIgbG9hZEFzQWRvcHRlZFVuc2FmZSA9IChzdHlsZXMsIGxheWVyTmFtZSA9IG51bGwpID0+IHtcblx0aWYgKCFzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0KCkpIHtcblx0XHRpZiAodHlwZW9mIHN0eWxlcyA9PT0gXCJzdHJpbmdcIikgbG9hZElubGluZVN0eWxlKHN0eWxlcywgdm9pZCAwLCBsYXllck5hbWUgfHwgXCJcIik7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblx0aWYgKHR5cGVvZiBzdHlsZXMgPT09IFwic3RyaW5nXCIgJiYgY3NzVGV4dFJlcXVpcmVzSW5saW5lU3R5bGVFbGVtZW50KHN0eWxlcykpIHtcblx0XHRsb2FkSW5saW5lU3R5bGUoc3R5bGVzLCB2b2lkIDAsIGxheWVyTmFtZSB8fCBcIlwiKTtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRpZiAodHlwZW9mIHN0eWxlcyA9PSBcInN0cmluZ1wiICYmIGFkb3B0ZWRNYXA/Lmhhcz8uKHN0eWxlcykpIHtcblx0XHRjb25zdCBjYWNoZWQgPSBhZG9wdGVkTWFwLmdldChzdHlsZXMpO1xuXHRcdGNvbnN0IGFwcGxpZWQgPSBhZG9wdGVkQXBwbGllZFRleHQuZ2V0KGNhY2hlZCkgfHwgd3JhcENzc0xheWVyKHN0eWxlcywgbGF5ZXJOYW1lKTtcblx0XHRlbnN1cmVBZG9wdGVkU2hlZXRDb250ZW50KGNhY2hlZCwgYXBwbGllZCk7XG5cdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgJiYgIWRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cy5pbmNsdWRlcyhjYWNoZWQpKSBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMucHVzaChjYWNoZWQpO1xuXHRcdHJldHVybiBjYWNoZWQ7XG5cdH1cblx0aWYgKChzdHlsZXMgaW5zdGFuY2VvZiBCbG9iIHx8IHN0eWxlcyBpbnN0YW5jZW9mIEZpbGUpICYmIGFkb3B0ZWRCbG9iTWFwPy5oYXM/LihzdHlsZXMpKSB7XG5cdFx0Y29uc3QgY2FjaGVkID0gYWRvcHRlZEJsb2JNYXAuZ2V0KHN0eWxlcyk7XG5cdFx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChjYWNoZWQpO1xuXHRcdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzICYmICFkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMuaW5jbHVkZXMoY2FjaGVkKSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goY2FjaGVkKTtcblx0XHRyZXR1cm4gY2FjaGVkO1xuXHR9XG5cdGlmICghc3R5bGVzKSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgc2hlZXQgPSB0eXBlb2Ygc3R5bGVzID09IFwic3RyaW5nXCIgPyBnZXRPckluc2VydENvbXB1dGVkKGFkb3B0ZWRNYXAsIHN0eWxlcywgKCkgPT4gbmV3IENTU1N0eWxlU2hlZXQoKSkgOiBzaGVldEZvckJsb2Ioc3R5bGVzKTtcblx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPSBcInVuZGVmaW5lZFwiICYmIGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cyAmJiAhZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goc2hlZXQpO1xuXHRpZiAodHlwZW9mIHN0eWxlcyA9PSBcInN0cmluZ1wiICYmICF1cmxDYW5QYXJzZShzdHlsZXMpKSB7XG5cdFx0Y29uc3QgbGF5ZXJXcmFwcGVkID0gd3JhcENzc0xheWVyKHN0eWxlcywgbGF5ZXJOYW1lKTtcblx0XHRhZG9wdGVkTWFwLnNldChzdHlsZXMsIHNoZWV0KTtcblx0XHRpZiAoIWFwcGx5QWRvcHRlZFN0eWxlVGV4dChzaGVldCwgbGF5ZXJXcmFwcGVkKSkge1xuXHRcdFx0cmVtb3ZlQWRvcHRlZChzaGVldCk7XG5cdFx0XHRhZG9wdGVkTWFwLmRlbGV0ZShzdHlsZXMpO1xuXHRcdFx0bG9hZElubGluZVN0eWxlKHN0eWxlcyk7XG5cdFx0fSBlbHNlIHJlbWVtYmVyQWRvcHRlZFRleHQoc2hlZXQsIGxheWVyV3JhcHBlZCk7XG5cdFx0cmV0dXJuIHNoZWV0O1xuXHR9IGVsc2UgcHJvbWlzZU9yRGlyZWN0KGZldGNoQXNJbmxpbmUoc3R5bGVzKSwgKGNhY2hlZCkgPT4ge1xuXHRcdGFkb3B0ZWRNYXAuc2V0KGNhY2hlZCwgc2hlZXQpO1xuXHRcdGlmIChjYWNoZWQpIHtcblx0XHRcdGlmIChjc3NUZXh0UmVxdWlyZXNJbmxpbmVTdHlsZUVsZW1lbnQoY2FjaGVkKSkge1xuXHRcdFx0XHRyZW1vdmVBZG9wdGVkKHNoZWV0KTtcblx0XHRcdFx0YWRvcHRlZE1hcC5kZWxldGUoY2FjaGVkKTtcblx0XHRcdFx0YWRvcHRlZEJsb2JNYXAuZGVsZXRlKHN0eWxlcyk7XG5cdFx0XHRcdGxvYWRJbmxpbmVTdHlsZShjYWNoZWQsIHZvaWQgMCwgbGF5ZXJOYW1lIHx8IFwiXCIpO1xuXHRcdFx0XHRyZXR1cm4gc2hlZXQ7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBsYXllcldyYXBwZWQgPSB3cmFwQ3NzTGF5ZXIoY2FjaGVkLCBsYXllck5hbWUpO1xuXHRcdFx0aWYgKCFhcHBseUFkb3B0ZWRTdHlsZVRleHQoc2hlZXQsIGxheWVyV3JhcHBlZCkpIHtcblx0XHRcdFx0cmVtb3ZlQWRvcHRlZChzaGVldCk7XG5cdFx0XHRcdGFkb3B0ZWRNYXAuZGVsZXRlKGNhY2hlZCk7XG5cdFx0XHRcdGFkb3B0ZWRCbG9iTWFwLmRlbGV0ZShzdHlsZXMpO1xuXHRcdFx0XHRsb2FkSW5saW5lU3R5bGUoY2FjaGVkLCB2b2lkIDAsIGxheWVyTmFtZSB8fCBcIlwiKTtcblx0XHRcdH0gZWxzZSByZW1lbWJlckFkb3B0ZWRUZXh0KHNoZWV0LCBsYXllcldyYXBwZWQpO1xuXHRcdFx0cmV0dXJuIHNoZWV0O1xuXHRcdH1cblx0fSk7XG5cdHJldHVybiBzaGVldDtcbn07XG52YXIgY29sbGVjdFN0eWxlSG9zdHMgPSAobm9kZSwgaW50bykgPT4ge1xuXHRpZiAoIW5vZGUgfHwgbm9kZS5ub2RlVHlwZSA9PT0gMykgcmV0dXJuO1xuXHRpZiAobm9kZS5ub2RlVHlwZSA9PT0gMTEpIHtcblx0XHRmb3IgKGNvbnN0IGNoaWxkIG9mIG5vZGUuY2hpbGROb2RlcyB8fCBbXSkgY29sbGVjdFN0eWxlSG9zdHMoY2hpbGQsIGludG8pO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAoaXNTdHlsZUhvc3Qobm9kZSkpIGludG8uYWRkKG5vZGUpO1xuXHRpZiAodHlwZW9mIG5vZGUucXVlcnlTZWxlY3RvckFsbCAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdHRyeSB7XG5cdFx0Zm9yIChjb25zdCBlbCBvZiBub2RlLnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpKSBpZiAoaXNTdHlsZUhvc3QoZWwpKSBpbnRvLmFkZChlbCk7XG5cdH0gY2F0Y2gge31cbn07XG52YXIgbm90aWZ5U3R5bGVUcmVlSG9zdHMgPSAoaG9zdHMsIHJlYXNvbiA9IFwidHJlZVwiKSA9PiB7XG5cdGZvciAoY29uc3QgZWwgb2YgaG9zdHMpIHtcblx0XHRpZiAoIWlzU3R5bGVIb3N0KGVsKSkgY29udGludWU7XG5cdFx0Zm9yIChjb25zdCBmbiBvZiBzdHlsZVRyZWVIb29rcykgZm4oZWwsIHJlYXNvbik7XG5cdH1cbn07XG52YXIgcmVnaXN0ZXJTdHlsZVRyZWVIb29rID0gKGZuKSA9PiB7XG5cdGlmICh0eXBlb2YgZm4gIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRzdHlsZVRyZWVIb29rcy5hZGQoZm4pO1xufTtcbnZhciBvYnNlcnZlU3R5bGVUcmVlID0gKHJvb3QpID0+IHtcblx0aWYgKCFyb290IHx8IHR5cGVvZiBNdXRhdGlvbk9ic2VydmVyID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gcm9vdDtcblx0aWYgKHN0eWxlVHJlZU9ic2VydmVkLmhhcyhyb290KSkgcmV0dXJuIHJvb3Q7XG5cdHN0eWxlVHJlZU9ic2VydmVkLmFkZChyb290KTtcblx0c3R5bGVUcmVlUm9vdHMuYWRkKHJvb3QpO1xuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKChyZWNvcmRzKSA9PiB7XG5cdFx0Y29uc3QgaG9zdHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRcdGZvciAoY29uc3QgcmVjIG9mIHJlY29yZHMpIGlmIChyZWMudHlwZSA9PT0gXCJjaGlsZExpc3RcIikge1xuXHRcdFx0Zm9yIChjb25zdCBub2RlIG9mIHJlYy5hZGRlZE5vZGVzKSBjb2xsZWN0U3R5bGVIb3N0cyhub2RlLCBob3N0cyk7XG5cdFx0XHRjb25zdCBzY29wZSA9IHJlYy50YXJnZXQ/LmdldFJvb3ROb2RlPy4oKTtcblx0XHRcdGlmIChzY29wZSBpbnN0YW5jZW9mIFNoYWRvd1Jvb3QgJiYgaXNTdHlsZUhvc3Qoc2NvcGUuaG9zdCkpIHtcblx0XHRcdFx0Y29uc3Qgc2hlZXRzID0gc2NvcGUuYWRvcHRlZFN0eWxlU2hlZXRzO1xuXHRcdFx0XHRpZiAoIXNoZWV0cyB8fCBzaGVldHMubGVuZ3RoID09PSAwKSBob3N0cy5hZGQoc2NvcGUuaG9zdCk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIGlmIChyZWMudHlwZSA9PT0gXCJhdHRyaWJ1dGVzXCIgJiYgcmVjLnRhcmdldCkge1xuXHRcdFx0aWYgKGlzU3R5bGVIb3N0KHJlYy50YXJnZXQpKSBob3N0cy5hZGQocmVjLnRhcmdldCk7XG5cdFx0fVxuXHRcdG5vdGlmeVN0eWxlVHJlZUhvc3RzKGhvc3RzLCBcIm11dGF0aW9uXCIpO1xuXHR9KTtcblx0dHJ5IHtcblx0XHRvYnNlcnZlci5vYnNlcnZlKHJvb3QsIHtcblx0XHRcdGNoaWxkTGlzdDogdHJ1ZSxcblx0XHRcdHN1YnRyZWU6IHRydWUsXG5cdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uU1RZTEVfVEhFTUVfQVRUUlNdXG5cdFx0fSk7XG5cdH0gY2F0Y2gge1xuXHRcdHN0eWxlVHJlZU9ic2VydmVkLmRlbGV0ZShyb290KTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRyZXR1cm4gcm9vdDtcbn07XG52YXIgcmVoeWRyYXRlQ29uc3RydWN0YWJsZVNoZWV0cyA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHRjb25zdCBjYW5QYXJzZSA9IHR5cGVvZiBVUkwgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIFVSTC5jYW5QYXJzZSA9PT0gXCJmdW5jdGlvblwiO1xuXHRmb3IgKGNvbnN0IFtrZXksIHNoZWV0XSBvZiBhZG9wdGVkTWFwKSB7XG5cdFx0aWYgKCFzaGVldCB8fCB0eXBlb2Yga2V5ICE9PSBcInN0cmluZ1wiKSBjb250aW51ZTtcblx0XHRpZiAoY2FuUGFyc2UgJiYgVVJMLmNhblBhcnNlKGtleSkpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHRleHQgPSBhZG9wdGVkQXBwbGllZFRleHQuZ2V0KHNoZWV0KSB8fCBrZXk7XG5cdFx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChzaGVldCwgdGV4dCk7XG5cdFx0aWYgKGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cyAmJiAhZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goc2hlZXQpO1xuXHR9XG59O1xudmFyIHJlbW92ZUFkb3B0ZWQgPSAoc2hlZXQpID0+IHtcblx0aWYgKCFzaGVldCkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCB0YXJnZXQgPSB0eXBlb2Ygc2hlZXQgPT09IFwic3RyaW5nXCIgPyBhZG9wdGVkTWFwLmdldChzaGVldCkgOiBzaGVldDtcblx0aWYgKCF0YXJnZXQgfHwgdHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHNoZWV0cyA9IGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cztcblx0Y29uc3QgaWR4ID0gc2hlZXRzLmluZGV4T2YodGFyZ2V0KTtcblx0aWYgKGlkeCAhPT0gLTEpIHtcblx0XHRzaGVldHMuc3BsaWNlKGlkeCwgMSk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciBnZXRUcmFuc2Zvcm0gPSAoZWwpID0+IHtcblx0aWYgKGVsPy5jb21wdXRlZFN0eWxlTWFwKSB7XG5cdFx0Y29uc3QgbWF0cml4ID0gZWwuY29tcHV0ZWRTdHlsZU1hcCgpLmdldChcInRyYW5zZm9ybVwiKT8udG9NYXRyaXg/LigpO1xuXHRcdGlmIChtYXRyaXgpIHJldHVybiBtYXRyaXg7XG5cdH0gZWxzZSBpZiAoZWwpIHtcblx0XHRjb25zdCBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRcdHJldHVybiBuZXcgRE9NTWF0cml4KHN0eWxlPy5nZXRQcm9wZXJ0eVZhbHVlPy4oXCJ0cmFuc2Zvcm1cIikpO1xuXHR9XG5cdHJldHVybiBuZXcgRE9NTWF0cml4KCk7XG59O1xudmFyIGdldFRyYW5zZm9ybU9yaWdpbiA9IChlbCkgPT4ge1xuXHRjb25zdCBjc3NPcmlnaW4gPSBnZXRDb21wdXRlZFN0eWxlKGVsKT8uZ2V0UHJvcGVydHlWYWx1ZT8uKFwidHJhbnNmb3JtLW9yaWdpblwiKSB8fCBgNTAlIDUwJWA7XG5cdHJldHVybiBwYXJzZU9yaWdpbihjc3NPcmlnaW4sIGVsKTtcbn07XG52YXIgZ2V0UHJvcGVydHlWYWx1ZSA9IChzcmMsIG5hbWUpID0+IHtcblx0aWYgKFwiY29tcHV0ZWRTdHlsZU1hcFwiIGluIHNyYykge1xuXHRcdGNvbnN0IHZhbCA9IHNyYz8uY29tcHV0ZWRTdHlsZU1hcD8uKCk/LmdldChuYW1lKTtcblx0XHRyZXR1cm4gdmFsIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlID8gdmFsPy52YWx1ZSB8fCAwIDogdmFsPy50b1N0cmluZz8uKCk7XG5cdH1cblx0aWYgKHNyYyBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSB7XG5cdFx0Y29uc3QgY3MgPSBnZXRDb21wdXRlZFN0eWxlPy4oc3JjLCBcIlwiKTtcblx0XHRyZXR1cm4gcGFyc2VGbG9hdChjcz8uZ2V0UHJvcGVydHlWYWx1ZT8uKG5hbWUpPy5yZXBsYWNlPy4oXCJweFwiLCBcIlwiKSkgfHwgMDtcblx0fVxuXHRyZXR1cm4gcGFyc2VGbG9hdCgoc3JjPy5zdHlsZSA/PyBzcmMpLmdldFByb3BlcnR5VmFsdWU/LihuYW1lKT8ucmVwbGFjZT8uKFwicHhcIiwgXCJcIikpIHx8IDA7XG59O1xudmFyIGdldEVsZW1lbnRab29tID0gKGVsZW1lbnQpID0+IHtcblx0bGV0IHpvb20gPSAxLCBjdXJyZW50RWxlbWVudCA9IGVsZW1lbnQ7XG5cdHdoaWxlIChjdXJyZW50RWxlbWVudCkge1xuXHRcdGlmIChcImN1cnJlbnRDU1Nab29tXCIgaW4gY3VycmVudEVsZW1lbnQpIHtcblx0XHRcdGNvbnN0IGN1cnJlbnRDU1Nab29tID0gY3VycmVudEVsZW1lbnQuY3VycmVudENTU1pvb207XG5cdFx0XHRpZiAodHlwZW9mIGN1cnJlbnRDU1Nab29tID09PSBcIm51bWJlclwiKSByZXR1cm4gem9vbSAqPSBjdXJyZW50Q1NTWm9vbTtcblx0XHR9XG5cdFx0Y29uc3Qgc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKGN1cnJlbnRFbGVtZW50KTtcblx0XHRpZiAoc3R5bGUuem9vbSAmJiBzdHlsZS56b29tICE9PSBcIm5vcm1hbFwiKSByZXR1cm4gem9vbSAqPSBwYXJzZUZsb2F0KHN0eWxlLnpvb20pO1xuXHRcdGlmIChzdHlsZS56b29tICYmIHN0eWxlLnpvb20gIT09IFwibm9ybWFsXCIgfHwgXCJjdXJyZW50Q1NTWm9vbVwiIGluIGN1cnJlbnRFbGVtZW50KSByZXR1cm4gem9vbTtcblx0XHRjdXJyZW50RWxlbWVudCA9IGN1cnJlbnRFbGVtZW50Py5vZmZzZXRQYXJlbnQgPz8gY3VycmVudEVsZW1lbnQ/LnBhcmVudEVsZW1lbnQ7XG5cdH1cblx0cmV0dXJuIHpvb207XG59O1xudmFyIGdldFB4VmFsdWUgPSAoZWxlbWVudCwgbmFtZSkgPT4ge1xuXHRyZXR1cm4gZ2V0UHJvcGVydHlWYWx1ZT8uKGVsZW1lbnQsIG5hbWUpO1xufTtcbnZhciBnZXRQYWRkaW5nID0gKHNyYywgYXhpcykgPT4ge1xuXHRpZiAoYXhpcyA9PSBcImlubGluZVwiKSByZXR1cm4gZ2V0UHJvcGVydHlWYWx1ZShzcmMsIFwicGFkZGluZy1pbmxpbmUtc3RhcnRcIikgKyBnZXRQcm9wZXJ0eVZhbHVlKHNyYywgXCJwYWRkaW5nLWlubGluZS1lbmRcIik7XG5cdHJldHVybiBnZXRQcm9wZXJ0eVZhbHVlKHNyYywgXCJwYWRkaW5nLWJsb2NrLXN0YXJ0XCIpICsgZ2V0UHJvcGVydHlWYWx1ZShzcmMsIFwicGFkZGluZy1ibG9jay1lbmRcIik7XG59O1xuXG4vLyBzcmMvY3Nzb20udHNcbnZhciBzdHlsZUVsZW1lbnQgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5jcmVhdGVFbGVtZW50Py4oXCJzdHlsZVwiKSA6IG51bGw7XG5pZiAoc3R5bGVFbGVtZW50KSB7XG5cdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJoZWFkXCIpPy5hcHBlbmRDaGlsZD8uKHN0eWxlRWxlbWVudCk7XG5cdHN0eWxlRWxlbWVudC5kYXRhc2V0Lm93bmVyID0gXCJET01cIjtcbn1cbnZhciBzZXRTdHlsZVVSTCA9IChiYXNlLCB1cmwsIGxheWVyID0gXCJcIikgPT4ge1xuXHRiYXNlWzBdW2Jhc2VbMV1dID0gYmFzZVsxXSA9PSBcImlubmVySFRNTFwiID8gY3NzSW1wb3J0V2l0aExheWVyKHVybCwgbGF5ZXIpIDogdXJsO1xufTtcbnZhciBzZXRTdHlsZVJ1bGVzID0gKGNsYXNzZXMpID0+IHtcblx0cmV0dXJuIGNsYXNzZXM/Lm1hcD8uKChhcmdzKSA9PiBzZXRTdHlsZVJ1bGUoLi4uYXJncykpO1xufTtcbnZhciBnZXRTdHlsZUxheWVyID0gKGxheWVyTmFtZSwgc2hlZXQpID0+IHtcblx0c2hlZXQgfHw9IHN0eWxlRWxlbWVudD8uc2hlZXQ7XG5cdHJldHVybiBnZXRPckNyZWF0ZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcbn07XG52YXIgZ2V0SW1wb3J0ZWRTdHlsZVNoZWV0ID0gKGhyZWYsIHNoZWV0KSA9PiB7XG5cdHNoZWV0IHx8PSBzdHlsZUVsZW1lbnQ/LnNoZWV0O1xuXHRjb25zdCBydWxlID0gZmluZEltcG9ydFJ1bGUoc2hlZXQsIGhyZWYpO1xuXHRyZXR1cm4gZ2V0SW1wb3J0UnVsZVN0eWxlU2hlZXQocnVsZSk7XG59O1xudmFyIGdldEltcG9ydGVkTGF5ZXJOYW1lID0gKGhyZWYsIHNoZWV0KSA9PiB7XG5cdHNoZWV0IHx8PSBzdHlsZUVsZW1lbnQ/LnNoZWV0O1xuXHRyZXR1cm4gZ2V0SW1wb3J0UnVsZUxheWVyTmFtZShmaW5kSW1wb3J0UnVsZShzaGVldCwgaHJlZikpO1xufTtcbnZhciBnZXRTdHlsZUltcG9ydHMgPSAoc2hlZXQpID0+IHtcblx0c2hlZXQgfHw9IHN0eWxlRWxlbWVudD8uc2hlZXQ7XG5cdHJldHVybiBsaXN0SW1wb3J0UnVsZXMoc2hlZXQpO1xufTtcbnZhciBhZGRTdHlsZUltcG9ydCA9IChocmVmLCBsYXllciA9IFwiXCIsIHNoZWV0KSA9PiB7XG5cdHNoZWV0IHx8PSBzdHlsZUVsZW1lbnQ/LnNoZWV0O1xuXHRyZXR1cm4gaW5zZXJ0SW1wb3J0UnVsZUFmdGVyUHJvbG9ndWUoc2hlZXQsIGhyZWYsIGxheWVyKTtcbn07XG52YXIgZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yID0gKGVsZW1lbnQpID0+IHtcblx0aWYgKGVsZW1lbnQuaWQpIHJldHVybiBgIyR7ZXNjYXBlQ1NTSWRlbnRpZmllcihlbGVtZW50LmlkKX1gO1xuXHRsZXQgc3R5bGVJZCA9IGVsZW1lbnQuZ2V0QXR0cmlidXRlKFwiZGF0YS1zdHlsZS1pZFwiKTtcblx0aWYgKCFzdHlsZUlkKSB7XG5cdFx0c3R5bGVJZCA9IGNyZWF0ZVN0eWxlSWQoKTtcblx0XHRlbGVtZW50LnNldEF0dHJpYnV0ZShcImRhdGEtc3R5bGUtaWRcIiwgc3R5bGVJZCk7XG5cdH1cblx0cmV0dXJuIGBbZGF0YS1zdHlsZS1pZD1cIiR7ZXNjYXBlQ1NTSWRlbnRpZmllcihzdHlsZUlkKX1cIl1gO1xufTtcbnZhciBqb2luU2NvcGVkU2VsZWN0b3IgPSAoc2NvcGUsIHNlbGVjdG9yKSA9PiB7XG5cdHNlbGVjdG9yID0gc2VsZWN0b3IudHJpbSgpO1xuXHRpZiAoIXNjb3BlKSByZXR1cm4gc2VsZWN0b3I7XG5cdGlmICghc2VsZWN0b3IpIHJldHVybiBzY29wZTtcblx0aWYgKHNlbGVjdG9yLnN0YXJ0c1dpdGgoXCI6OlwiKSkgcmV0dXJuIGAke3Njb3BlfSR7c2VsZWN0b3J9YDtcblx0cmV0dXJuIGAke3Njb3BlfSAke3NlbGVjdG9yfWA7XG59O1xudmFyIGZpbmRTdHlsZVJ1bGUgPSAoc2hlZXQsIGZ1bGxTZWxlY3Rvciwgc2NvcGUsIHNlbGVjdG9yKSA9PiB7XG5cdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldD8uY3NzUnVsZXMgfHwgW10pO1xuXHRjb25zdCBleHBlY3RlZCA9IGZ1bGxTZWxlY3Rvci50cmltKCk7XG5cdGNvbnN0IHJlcXVlc3RlZCA9IHNlbGVjdG9yLnRyaW0oKTtcblx0cmV0dXJuIHJ1bGVzLmZpbmRJbmRleCgocnVsZSkgPT4ge1xuXHRcdGlmICghKHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUpKSByZXR1cm4gZmFsc2U7XG5cdFx0Y29uc3QgYWN0dWFsID0gcnVsZS5zZWxlY3RvclRleHQ/LnRyaW0/LigpID8/IFwiXCI7XG5cdFx0aWYgKGFjdHVhbCA9PT0gZXhwZWN0ZWQpIHJldHVybiB0cnVlO1xuXHRcdGlmIChyZXF1ZXN0ZWQgJiYgYWN0dWFsLmVuZHNXaXRoKHJlcXVlc3RlZCkpIHJldHVybiBhY3R1YWwuc2xpY2UoMCwgYWN0dWFsLmxlbmd0aCAtIHJlcXVlc3RlZC5sZW5ndGgpLnRyaW0oKSA9PT0gc2NvcGU7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9KTtcbn07XG52YXIgZ2V0U3R5bGVSdWxlID0gKHNlbGVjdG9yLCBzaGVldCwgbGF5ZXJOYW1lID0gXCJ1eC1xdWVyeVwiLCBiYXNpcyA9IG51bGwpID0+IHtcblx0Y29uc3Qgcm9vdCA9IGlzU2hhZG93Um9vdChiYXNpcykgfHwgaXNEb2N1bWVudChiYXNpcykgPyBiYXNpcyA6IGJhc2lzPy5nZXRSb290Tm9kZT8uKCkgPz8gKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50IDogbnVsbCk7XG5cdGNvbnN0IGJhc2lzRWxlbWVudCA9IGlzQ3NzRWxlbWVudChiYXNpcykgPyBiYXNpcyA6IG51bGw7XG5cdGxldCBzY29wZSA9IFwiXCI7XG5cdGlmIChiYXNpc0VsZW1lbnQpIHNjb3BlID0gZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yKGJhc2lzRWxlbWVudCk7XG5cdGVsc2UgaWYgKGlzU2hhZG93Um9vdChyb290KSkgc2NvcGUgPSBcIjpob3N0XCI7XG5cdGVsc2UgaWYgKGlzRG9jdW1lbnQocm9vdCkpIHNjb3BlID0gXCI6cm9vdFwiO1xuXHRsZXQgc3R5bGVFbGVtZW50ID0gbnVsbDtcblx0aWYgKGlzU2hhZG93Um9vdChyb290KSkge1xuXHRcdHN0eWxlRWxlbWVudCA9IHJvb3QucXVlcnlTZWxlY3RvcihcInN0eWxlW2RhdGEtdXgtcXVlcnldXCIpO1xuXHRcdGlmICghc3R5bGVFbGVtZW50ICYmIHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikge1xuXHRcdFx0c3R5bGVFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuXHRcdFx0c3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcImRhdGEtdXgtcXVlcnlcIiwgXCJcIik7XG5cdFx0XHRyb290LmFwcGVuZENoaWxkKHN0eWxlRWxlbWVudCk7XG5cdFx0fVxuXHR9IGVsc2Ugc3R5bGVFbGVtZW50ID0gc3R5bGVFbGVtZW50R2xvYmFsKCk7XG5cdHNoZWV0IHx8PSBzdHlsZUVsZW1lbnQ/LnNoZWV0O1xuXHRpZiAoIXNoZWV0KSByZXR1cm47XG5cdGlmIChsYXllck5hbWUpIHJldHVybiBnZXRTdHlsZVJ1bGUoc2VsZWN0b3IsIGdldFN0eWxlTGF5ZXIobGF5ZXJOYW1lLCBzaGVldCksIG51bGwsIGJhc2lzKTtcblx0Y29uc3QgZnVsbFNlbGVjdG9yID0gam9pblNjb3BlZFNlbGVjdG9yKHNjb3BlLCBzZWxlY3Rvcik7XG5cdGxldCBydWxlSWQgPSBmaW5kU3R5bGVSdWxlKHNoZWV0LCBmdWxsU2VsZWN0b3IsIHNjb3BlLCBzZWxlY3Rvcik7XG5cdGlmIChydWxlSWQgPT09IC0xKSBydWxlSWQgPSBzaGVldC5pbnNlcnRSdWxlKGAke2Z1bGxTZWxlY3Rvcn0ge31gKTtcblx0cmV0dXJuIHNoZWV0LmNzc1J1bGVzPy5bcnVsZUlkXTtcbn07XG5mdW5jdGlvbiBzdHlsZUVsZW1lbnRHbG9iYWwoKSB7XG5cdHJldHVybiBzdHlsZUVsZW1lbnQgPz8gbnVsbDtcbn1cbnZhciBmZXRjaEFuZENhY2hlID0gKHVybCkgPT4ge1xuXHRpZiAoIXVybCkgcmV0dXJuIG51bGw7XG5cdGlmIChjYWNoZU1hcC5oYXModXJsKSkgcmV0dXJuIGNhY2hlTWFwLmdldCh1cmwpO1xuXHRpZiAodXJsIGluc3RhbmNlb2YgQmxvYiB8fCB1cmwgaW5zdGFuY2VvZiBGaWxlKSB7XG5cdFx0aWYgKGJsb2JVUkxNYXAuaGFzKHVybCkpIHJldHVybiBibG9iVVJMTWFwLmdldCh1cmwpO1xuXHRcdGNvbnN0IGJ1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKHVybCk7XG5cdFx0YmxvYlVSTE1hcC5zZXQodXJsLCBidXJsKTtcblx0XHRjYWNoZU1hcC5zZXQoYnVybCwgYnVybCk7XG5cdFx0cmV0dXJuIGJ1cmw7XG5cdH1cblx0aWYgKFVSTC5jYW5QYXJzZSh1cmwpIHx8IHVybD8udHJpbT8uKCk/LnN0YXJ0c1dpdGg/LihcIi4vXCIpKSB7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSBmZXRjaCh1cmw/LnJlcGxhY2U/LihcIj91cmxcIiwgXCI/cmF3XCIpLCB7XG5cdFx0XHRjYWNoZTogXCJmb3JjZS1jYWNoZVwiLFxuXHRcdFx0bW9kZTogXCJzYW1lLW9yaWdpblwiLFxuXHRcdFx0cHJpb3JpdHk6IFwiaGlnaFwiXG5cdFx0fSk/LnRoZW4/Lihhc3luYyAocmVzKSA9PiB7XG5cdFx0XHRjb25zdCBibG9iID0gYXdhaXQgcmVzLmJsb2IoKTtcblx0XHRcdGNvbnN0IGJ1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuXHRcdFx0YmxvYlVSTE1hcC5zZXQoYmxvYiwgYnVybCk7XG5cdFx0XHRjYWNoZU1hcC5zZXQodXJsLCBidXJsKTtcblx0XHRcdGNhY2hlTWFwLnNldChidXJsLCBidXJsKTtcblx0XHRcdHJldHVybiBidXJsO1xuXHRcdH0pO1xuXHRcdGNhY2hlTWFwLnNldCh1cmwsIHByb21pc2VkKTtcblx0XHRyZXR1cm4gcHJvbWlzZWQ7XG5cdH1cblx0aWYgKHR5cGVvZiB1cmwgPT0gXCJzdHJpbmdcIikge1xuXHRcdGNvbnN0IGJsb2IgPSBuZXcgQmxvYihbdXJsXSwgeyB0eXBlOiBcInRleHQvY3NzXCIgfSk7XG5cdFx0Y29uc3QgYnVybCA9IFVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7XG5cdFx0YmxvYlVSTE1hcC5zZXQoYmxvYiwgYnVybCk7XG5cdFx0Y2FjaGVNYXAuc2V0KGJ1cmwsIGJ1cmwpO1xuXHRcdHJldHVybiBidXJsO1xuXHR9XG5cdHJldHVybiB1cmw7XG59O1xudmFyIGZldGNoQXNJbmxpbmUgPSAodXJsKSA9PiB7XG5cdGlmICghdXJsKSByZXR1cm4gXCJcIjtcblx0aWYgKGNhY2hlQ29udGVudE1hcC5oYXModXJsKSkgcmV0dXJuIGNhY2hlQ29udGVudE1hcC5nZXQodXJsKSA/PyBcIlwiO1xuXHRpZiAodXJsIGluc3RhbmNlb2YgQmxvYiB8fCB1cmwgaW5zdGFuY2VvZiBGaWxlKSB7XG5cdFx0aWYgKGNhY2hlQmxvYkNvbnRlbnRNYXAuaGFzKHVybCkpIHJldHVybiBjYWNoZUJsb2JDb250ZW50TWFwLmdldCh1cmwpID8/IFwiXCI7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSB1cmw/LnRleHQ/LigpPy50aGVuPy4oKHRleHQpID0+IHtcblx0XHRcdGNhY2hlQmxvYkNvbnRlbnRNYXAuc2V0KHVybCwgdGV4dCk7XG5cdFx0XHRyZXR1cm4gdGV4dDtcblx0XHR9KTtcblx0XHRjYWNoZUJsb2JDb250ZW50TWFwLnNldCh1cmwsIHByb21pc2VkKTtcblx0XHRyZXR1cm4gcHJvbWlzZWQ7XG5cdH1cblx0aWYgKFVSTC5jYW5QYXJzZSh1cmwpIHx8IHVybD8udHJpbT8uKCk/LnN0YXJ0c1dpdGg/LihcIi4vXCIpKSB7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSBmZXRjaCh1cmw/LnJlcGxhY2U/LihcIj91cmxcIiwgXCI/cmF3XCIpLCB7XG5cdFx0XHRjYWNoZTogXCJmb3JjZS1jYWNoZVwiLFxuXHRcdFx0bW9kZTogXCJzYW1lLW9yaWdpblwiLFxuXHRcdFx0cHJpb3JpdHk6IFwiaGlnaFwiXG5cdFx0fSk/LnRoZW4/Lihhc3luYyAocmVzKSA9PiB7XG5cdFx0XHRjb25zdCB0ZXh0ID0gYXdhaXQgcmVzLnRleHQoKTtcblx0XHRcdGNhY2hlQ29udGVudE1hcC5zZXQodXJsLCB0ZXh0KTtcblx0XHRcdHJldHVybiB0ZXh0O1xuXHRcdH0pO1xuXHRcdGNhY2hlQ29udGVudE1hcC5zZXQodXJsLCBwcm9taXNlZCk7XG5cdFx0cmV0dXJuIHByb21pc2VkO1xuXHR9XG5cdGlmICh0eXBlb2YgdXJsID09IFwic3RyaW5nXCIpIHtcblx0XHRjYWNoZUNvbnRlbnRNYXAuc2V0KHVybCwgdXJsKTtcblx0XHRyZXR1cm4gdXJsO1xuXHR9XG5cdHJldHVybiB1cmw7XG59O1xudmFyIGdldEFkb3B0ZWRTdHlsZVJ1bGUgPSAoc2VsZWN0b3IsIGxheWVyTmFtZSA9IFwidXgtcXVlcnlcIiwgYmFzaXMgPSBudWxsKSA9PiB7XG5cdGlmICghc2VsZWN0b3IpIHJldHVybiBudWxsO1xuXHRpZiAoIXN1cHBvcnRzQ29uc3RydWN0YWJsZVN0eWxlc2hlZXQoKSkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHJvb3QgPSBpc1NoYWRvd1Jvb3QoYmFzaXMpID8gYmFzaXMgOiBiYXNpcz8uZ2V0Um9vdE5vZGUgPyBiYXNpcy5nZXRSb290Tm9kZSh7IGNvbXBvc2VkOiB0cnVlIH0pIDogbnVsbDtcblx0Y29uc3QgaW5TaGFkb3cgPSBpc1NoYWRvd1Jvb3Qocm9vdCk7XG5cdGNvbnN0IHRhcmdldEFkb3B0ZWRTaGVldHMgPSBpblNoYWRvdyA/IHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzIDogdHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgPyBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgOiBudWxsO1xuXHRpZiAoIXRhcmdldEFkb3B0ZWRTaGVldHMpIHJldHVybiBudWxsO1xuXHRjb25zdCBzZWxlY3RvcktleSA9IGAke2xheWVyTmFtZSB8fCBcIlwifToke3NlbGVjdG9yfWA7XG5cdGxldCBzaGVldDtcblx0aWYgKGluU2hhZG93KSB7XG5cdFx0bGV0IHNoYWRvd01hcCA9IGFkb3B0ZWRTaGFkb3dTZWxlY3Rvck1hcC5nZXQocm9vdCk7XG5cdFx0aWYgKCFzaGFkb3dNYXApIHtcblx0XHRcdHNoYWRvd01hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRhZG9wdGVkU2hhZG93U2VsZWN0b3JNYXAuc2V0KHJvb3QsIHNoYWRvd01hcCk7XG5cdFx0fVxuXHRcdHNoZWV0ID0gc2hhZG93TWFwLmdldChzZWxlY3RvcktleSk7XG5cdFx0aWYgKCFzaGVldCkge1xuXHRcdFx0c2hlZXQgPSBuZXcgQ1NTU3R5bGVTaGVldCgpO1xuXHRcdFx0c2hhZG93TWFwLnNldChzZWxlY3RvcktleSwgc2hlZXQpO1xuXHRcdFx0aWYgKCF0YXJnZXRBZG9wdGVkU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgdGFyZ2V0QWRvcHRlZFNoZWV0cy5wdXNoKHNoZWV0KTtcblx0XHR9XG5cdH0gZWxzZSB7XG5cdFx0c2hlZXQgPSBhZG9wdGVkU2VsZWN0b3JNYXAuZ2V0KHNlbGVjdG9yS2V5KTtcblx0XHRpZiAoIXNoZWV0KSB7XG5cdFx0XHRzaGVldCA9IG5ldyBDU1NTdHlsZVNoZWV0KCk7XG5cdFx0XHRhZG9wdGVkU2VsZWN0b3JNYXAuc2V0KHNlbGVjdG9yS2V5LCBzaGVldCk7XG5cdFx0XHRpZiAoIXRhcmdldEFkb3B0ZWRTaGVldHMuaW5jbHVkZXMoc2hlZXQpKSB0YXJnZXRBZG9wdGVkU2hlZXRzLnB1c2goc2hlZXQpO1xuXHRcdH1cblx0fVxuXHRpZiAobGF5ZXJOYW1lKSB7XG5cdFx0bGV0IGxheWVyUnVsZTtcblx0XHRpZiAoaW5TaGFkb3cpIHtcblx0XHRcdGxldCBzaGFkb3dMYXllck1hcCA9IGFkb3B0ZWRTaGFkb3dMYXllck1hcC5nZXQocm9vdCk7XG5cdFx0XHRpZiAoIXNoYWRvd0xheWVyTWFwKSB7XG5cdFx0XHRcdHNoYWRvd0xheWVyTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdFx0YWRvcHRlZFNoYWRvd0xheWVyTWFwLnNldChyb290LCBzaGFkb3dMYXllck1hcCk7XG5cdFx0XHR9XG5cdFx0XHRsYXllclJ1bGUgPSBzaGFkb3dMYXllck1hcC5nZXQobGF5ZXJOYW1lKTtcblx0XHR9IGVsc2UgbGF5ZXJSdWxlID0gYWRvcHRlZExheWVyTWFwLmdldChsYXllck5hbWUpO1xuXHRcdGlmICghbGF5ZXJSdWxlKSB7XG5cdFx0XHRsYXllclJ1bGUgPSBnZXRPckNyZWF0ZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcblx0XHRcdGlmIChsYXllclJ1bGUpIHtcblx0XHRcdFx0aWYgKGluU2hhZG93KSB7XG5cdFx0XHRcdFx0bGV0IHNoYWRvd0xheWVyTWFwID0gYWRvcHRlZFNoYWRvd0xheWVyTWFwLmdldChyb290KTtcblx0XHRcdFx0XHRpZiAoIXNoYWRvd0xheWVyTWFwKSB7XG5cdFx0XHRcdFx0XHRzaGFkb3dMYXllck1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRcdFx0XHRhZG9wdGVkU2hhZG93TGF5ZXJNYXAuc2V0KHJvb3QsIHNoYWRvd0xheWVyTWFwKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0c2hhZG93TGF5ZXJNYXAuc2V0KGxheWVyTmFtZSwgbGF5ZXJSdWxlKTtcblx0XHRcdFx0fSBlbHNlIGFkb3B0ZWRMYXllck1hcC5zZXQobGF5ZXJOYW1lLCBsYXllclJ1bGUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAobGF5ZXJSdWxlKSB7XG5cdFx0XHRsZXQgbGF5ZXJSdWxlSW5kZXggPSBBcnJheS5mcm9tKGxheWVyUnVsZS5jc3NSdWxlcyB8fCBbXSkuZmluZEluZGV4KChyKSA9PiByIGluc3RhbmNlb2YgQ1NTU3R5bGVSdWxlICYmIHIuc2VsZWN0b3JUZXh0Py50cmltPy4oKSA9PT0gc2VsZWN0b3I/LnRyaW0/LigpKTtcblx0XHRcdGlmIChsYXllclJ1bGVJbmRleCA9PT0gLTEpIHRyeSB7XG5cdFx0XHRcdGxheWVyUnVsZUluZGV4ID0gbGF5ZXJSdWxlLmluc2VydFJ1bGUoYCR7c2VsZWN0b3J9IHt9YCwgbGF5ZXJSdWxlLmNzc1J1bGVzLmxlbmd0aCk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGxheWVyUnVsZS5jc3NSdWxlc1tsYXllclJ1bGVJbmRleF07XG5cdFx0fVxuXHR9XG5cdGxldCBydWxlSW5kZXggPSBBcnJheS5mcm9tKHNoZWV0LmNzc1J1bGVzIHx8IFtdKS5maW5kSW5kZXgoKHJ1bGUpID0+IHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUgJiYgcnVsZS5zZWxlY3RvclRleHQ/LnRyaW0/LigpID09PSBzZWxlY3Rvcj8udHJpbT8uKCkpO1xuXHRpZiAocnVsZUluZGV4ID09PSAtMSkgdHJ5IHtcblx0XHRydWxlSW5kZXggPSBzaGVldC5pbnNlcnRSdWxlKGAke3NlbGVjdG9yfSB7fWAsIHNoZWV0LmNzc1J1bGVzLmxlbmd0aCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRjb25zdCBydWxlID0gc2hlZXQuY3NzUnVsZXNbcnVsZUluZGV4XTtcblx0aWYgKHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUpIHJldHVybiBydWxlO1xuXHRyZXR1cm4gbnVsbDtcbn07XG5cbi8vIHNyYy9iYWtlci50c1xudmFyIGludmFsaWRhdGlvblJlYWR5ID0gZmFsc2U7XG52YXIgbGFzdEZpbmdlcnByaW50ID0gXCJcIjtcbnZhciByZWJha2VRdWV1ZWQgPSBmYWxzZTtcbnZhciBub3JtYWxpemVDYXRlZ29yaWVzID0gKGNhdGVnb3JpZXMpID0+IHtcblx0Y29uc3QgbGlzdCA9IFsuLi5jYXRlZ29yaWVzPy5sZW5ndGggPyBjYXRlZ29yaWVzIDogREVGQVVMVF9DQVRFR09SSUVTXTtcblx0cmV0dXJuIFsuLi5uZXcgU2V0KGxpc3QuZmlsdGVyKEJvb2xlYW4pKV07XG59O1xudmFyIGNhY2hlS2V5Rm9yID0gKHNlbGVjdG9yLCBjYXRlZ29yaWVzLCBtZWRpYSA9IEJBS0VfU0NSRUVOX01FRElBKSA9PiBgJHtzZWxlY3Rvcn1cXDAke1suLi5jYXRlZ29yaWVzXS5zb3J0KCkuam9pbihcIixcIil9XFwwJHttZWRpYSA9PT0gZmFsc2UgPyBcIlwiIDogbWVkaWF9YDtcbnZhciBiYWtlVGhlbWVGaW5nZXJwcmludCA9IChyb290ID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50IDogbnVsbCwgZWwpID0+IHtcblx0aWYgKCFyb290IHx8IHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBcIlwiO1xuXHRjb25zdCBjcyA9IGdldENvbXB1dGVkU3R5bGUocm9vdCk7XG5cdGNvbnN0IHBhcnRzID0gW1xuXHRcdHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJkYXRhLXRoZW1lXCIpIHx8IHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJ0aGVtZVwiKSB8fCBcIlwiLFxuXHRcdHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJkYXRhLWNvbG9yLXNjaGVtZVwiKSB8fCByb290LmdldEF0dHJpYnV0ZT8uKFwiY29sb3Itc2NoZW1lXCIpIHx8IGNzLmNvbG9yU2NoZW1lIHx8IFwiXCIsXG5cdFx0Y3MuZ2V0UHJvcGVydHlWYWx1ZShcIi0tYmFzZS1jb2xvclwiKS50cmltKCksXG5cdFx0Y3MuZ2V0UHJvcGVydHlWYWx1ZShcIi0tY29sb3ItcHJpbWFyeVwiKS50cmltKClcblx0XTtcblx0aWYgKGVsICYmIGVsICE9PSByb290KSB7XG5cdFx0Y29uc3QgbG9jYWwgPSBnZXRDb21wdXRlZFN0eWxlKGVsKTtcblx0XHRwYXJ0cy5wdXNoKGVsLmdldEF0dHJpYnV0ZT8uKFwiZGF0YS10aGVtZVwiKSB8fCBcIlwiLCBsb2NhbC5nZXRQcm9wZXJ0eVZhbHVlKFwiLS1iYXNlLWNvbG9yXCIpLnRyaW0oKSk7XG5cdH1cblx0cmV0dXJuIHBhcnRzLmpvaW4oXCJ8XCIpO1xufTtcbnZhciB0YWtlUHJvcCA9IChpbnRvLCBjcywgbmFtZSkgPT4ge1xuXHRjb25zdCB2YWx1ZSA9IGNzLmdldFByb3BlcnR5VmFsdWUobmFtZSk/LnRyaW0oKTtcblx0aWYgKCF2YWx1ZSkgcmV0dXJuO1xuXHRpbnRvLnNldChuYW1lLCB2YWx1ZSk7XG59O1xudmFyIENPTE9SX1BST1BfU0VUID0gbmV3IFNldChDU1NfQ09MT1JfUFJPUEVSVElFUyk7XG52YXIgYmFrZURlY2xSYW5rID0gKG5hbWUpID0+IHtcblx0aWYgKG5hbWUuc3RhcnRzV2l0aChcIi0tXCIpKSByZXR1cm4gMjtcblx0aWYgKENPTE9SX1BST1BfU0VULmhhcyhuYW1lKSkgcmV0dXJuIDA7XG5cdHJldHVybiAxO1xufTtcbnZhciBjb2xsZWN0QmFrZWREZWNsYXJhdGlvbnMgPSAoY3MsIGNhdGVnb3JpZXMpID0+IHtcblx0Y29uc3QgaW50byA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IHNldCA9IG5ldyBTZXQoY2F0ZWdvcmllcyk7XG5cdGlmIChzZXQuaGFzKFwiY29sb3JzXCIpKSBmb3IgKGNvbnN0IG5hbWUgb2YgQ1NTX0NPTE9SX1BST1BFUlRJRVMpIHRha2VQcm9wKGludG8sIGNzLCBuYW1lKTtcblx0aWYgKHNldC5oYXMoXCJ0eXBvZ3JhcGh5XCIpKSBmb3IgKGNvbnN0IG5hbWUgb2YgQ1NTX1RZUE9HUkFQSFlfUFJPUEVSVElFUykgdGFrZVByb3AoaW50bywgY3MsIG5hbWUpO1xuXHRpZiAoc2V0LmhhcyhcIm1vdGlvblwiKSkgZm9yIChjb25zdCBuYW1lIG9mIENTU19NT1RJT05fUFJPUEVSVElFUykgdGFrZVByb3AoaW50bywgY3MsIG5hbWUpO1xuXHRpZiAoc2V0LmhhcyhcInRva2Vuc1wiKSB8fCBzZXQuaGFzKFwiY29sb3JzXCIpKSBmb3IgKGxldCBpID0gMDsgaSA8IGNzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgbmFtZSA9IGNzLml0ZW0oaSk7XG5cdFx0aWYgKCFuYW1lLnN0YXJ0c1dpdGgoXCItLVwiKSkgY29udGludWU7XG5cdFx0aWYgKHNldC5oYXMoXCJ0b2tlbnNcIikgfHwgaXNDb2xvclRva2VuKG5hbWUpKSB0YWtlUHJvcChpbnRvLCBjcywgbmFtZSk7XG5cdH1cblx0cmV0dXJuIGludG87XG59O1xudmFyIGJ1aWxkQmFrZWRDc3NUZXh0ID0gKHNlbGVjdG9yLCBkZWNsYXJhdGlvbnMsIGxheWVyID0gQkFLRV9MQVlFUiwgbWVkaWEgPSBCQUtFX1NDUkVFTl9NRURJQSkgPT4ge1xuXHRjb25zdCBib2R5ID0gW107XG5cdGNvbnN0IHJvd3MgPSBbLi4uZGVjbGFyYXRpb25zXS5zb3J0KChhLCBiKSA9PiBiYWtlRGVjbFJhbmsoYVswXSkgLSBiYWtlRGVjbFJhbmsoYlswXSkpO1xuXHRmb3IgKGNvbnN0IFtuYW1lLCB2YWx1ZV0gb2Ygcm93cykge1xuXHRcdGlmICghbmFtZSB8fCAhdmFsdWUpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGJha2VkID0gdmFsdWUucmVwbGFjZSgvXFxzKiFpbXBvcnRhbnRcXHMqJC9pLCBcIlwiKS50cmltKCk7XG5cdFx0aWYgKCFiYWtlZCkgY29udGludWU7XG5cdFx0Ym9keS5wdXNoKGAke25hbWV9OiAke2Jha2VkfSAhaW1wb3J0YW50O2ApO1xuXHR9XG5cdGlmICghYm9keS5sZW5ndGgpIHJldHVybiBcIlwiO1xuXHRjb25zdCBydWxlID0gYCR7c2VsZWN0b3J9IHtcXG4ke2JvZHkuam9pbihcIlxcblwiKX1cXG59YDtcblx0Y29uc3QgaW5uZXIgPSBtZWRpYSA/IGBAbWVkaWEgJHttZWRpYX0ge1xcbiR7cnVsZX1cXG59YCA6IHJ1bGU7XG5cdHJldHVybiBbY3NzTGF5ZXJPcmRlcihsYXllciksIGNzc0xheWVyQmxvY2sobGF5ZXIsIGlubmVyKV0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oXCJcIik7XG59O1xudmFyIGNvbGxlY3RCYWtlU2NyZWVuSG9zdHMgPSAocm9vdCkgPT4ge1xuXHRpZiAoIXJvb3QgfHwgcm9vdC5ub2RlVHlwZSAhPT0gMSkgcmV0dXJuIFtdO1xuXHRjb25zdCBob3N0cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtyb290XSk7XG5cdGNvbnN0IGNocm9tZSA9IHJvb3QuY2xvc2VzdD8uKEJBS0VfU0NSRUVOX0NIUk9NRS5qb2luKFwiLCBcIikpO1xuXHRpZiAoY2hyb21lIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIGhvc3RzLmFkZChjaHJvbWUpO1xuXHRyZXR1cm4gWy4uLmhvc3RzXTtcbn07XG52YXIgYmFrZUFsc29RdWVyaWVzRm9yID0gKHJvb3QpID0+IHtcblx0aWYgKCFyb290KSByZXR1cm4gW107XG5cdGlmIChyb290LmNsYXNzTGlzdD8uY29udGFpbnMoXCJ2aWV3LXNldHRpbmdzXCIpIHx8IHJvb3QuY2xvc2VzdD8uKFwiLnZpZXctc2V0dGluZ3NcIikpIHJldHVybiBCQUtFX1NDUkVFTl9BTFNPX1NFVFRJTkdTO1xuXHRpZiAocm9vdC5jbGFzc0xpc3Q/LmNvbnRhaW5zKFwidmlldy1leHBsb3JlclwiKSB8fCByb290LmNsb3Nlc3Q/LihcIi52aWV3LWV4cGxvcmVyXCIpIHx8IHJvb3QucXVlcnlTZWxlY3Rvcj8uKFwidWktZmlsZS1tYW5hZ2VyXCIpKSByZXR1cm4gQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUjtcblx0cmV0dXJuIFtdO1xufTtcbnZhciBjb2xsZWN0QmFrZUFsc29Ib3N0cyA9IChyb290LCBxdWVyaWVzID0gQkFLRV9TQ1JFRU5fQUxTTywgcGllcmNlU2hhZG93ID0gdHJ1ZSkgPT4ge1xuXHRpZiAoIXJvb3QgfHwgIXF1ZXJpZXMubGVuZ3RoKSByZXR1cm4gW107XG5cdGNvbnN0IHJvb3RTZWwgPSBlbnN1cmVTdHlsZVNjb3BlU2VsZWN0b3Iocm9vdCk7XG5cdGNvbnN0IGZpbmQgPSBwaWVyY2VTaGFkb3cgPyBxdWVyeUZpcnN0RGVlcCA6IChzY29wZSwgc2VsKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGhpdCA9IHNjb3BlLnF1ZXJ5U2VsZWN0b3Ioc2VsKTtcblx0XHRcdHJldHVybiBoaXQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCA/IGhpdCA6IG51bGw7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdH07XG5cdGNvbnN0IGdyb3VwZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRmb3IgKGNvbnN0IHF1ZXJ5IG9mIHF1ZXJpZXMpIHtcblx0XHRjb25zdCBxID0gU3RyaW5nKHF1ZXJ5IHx8IFwiXCIpLnRyaW0oKTtcblx0XHRpZiAoIXEpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGVsID0gZmluZChyb290LCBxKTtcblx0XHRpZiAoIWVsIHx8IGVsID09PSByb290KSBjb250aW51ZTtcblx0XHRjb25zdCBzZWwgPSBlbC5nZXRSb290Tm9kZSgpID09PSByb290LmdldFJvb3ROb2RlKCkgPyBgJHtyb290U2VsfSAke3F9YCA6IHE7XG5cdFx0Y29uc3QgbGlzdCA9IGdyb3VwZWQuZ2V0KGVsKTtcblx0XHRpZiAobGlzdCkge1xuXHRcdFx0aWYgKCFsaXN0LmluY2x1ZGVzKHNlbCkpIGxpc3QucHVzaChzZWwpO1xuXHRcdH0gZWxzZSBncm91cGVkLnNldChlbCwgW3NlbF0pO1xuXHR9XG5cdHJldHVybiBbLi4uZ3JvdXBlZF0ubWFwKChbZWwsIHNlbHNdKSA9PiAoe1xuXHRcdGVsLFxuXHRcdHNlbGVjdG9yOiBzZWxzLmpvaW4oXCIsIFwiKVxuXHR9KSk7XG59O1xudmFyIGFkb3B0ZWRMaXN0ID0gKGVsKSA9PiB7XG5cdGNvbnN0IHJvb3QgPSBlbC5nZXRSb290Tm9kZT8uKCk7XG5cdGlmICh0eXBlb2YgU2hhZG93Um9vdCAhPT0gXCJ1bmRlZmluZWRcIiAmJiByb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCkgcmV0dXJuIHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzID8/IG51bGw7XG5cdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgPz8gbnVsbDtcblx0cmV0dXJuIG51bGw7XG59O1xudmFyIGFzc2lnbkFkb3B0ZWQgPSAoZWwsIG5leHQpID0+IHtcblx0Y29uc3Qgcm9vdCA9IGVsLmdldFJvb3ROb2RlPy4oKTtcblx0dHJ5IHtcblx0XHRpZiAodHlwZW9mIFNoYWRvd1Jvb3QgIT09IFwidW5kZWZpbmVkXCIgJiYgcm9vdCBpbnN0YW5jZW9mIFNoYWRvd1Jvb3QpIHtcblx0XHRcdHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzID0gbmV4dDtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzID0gbmV4dDtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBhZG9wdFNoZWV0ID0gKGVsLCBiYWtlZCkgPT4ge1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB7XG5cdFx0Y29uc3QgbGlzdCA9IGFkb3B0ZWRMaXN0KGVsKTtcblx0XHRpZiAoIWxpc3QpIHJldHVybjtcblx0XHRpZiAobGlzdC5pbmNsdWRlcyhiYWtlZC5zaGVldCkpIHtcblx0XHRcdGJha2VkLmFkb3B0ZWQgPSB0cnVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0bGlzdC5wdXNoKGJha2VkLnNoZWV0KTtcblx0XHRcdGJha2VkLmFkb3B0ZWQgPSB0cnVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0YXNzaWduQWRvcHRlZChlbCwgWy4uLmxpc3QsIGJha2VkLnNoZWV0XSk7XG5cdFx0XHRiYWtlZC5hZG9wdGVkID0gdHJ1ZTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdH1cblx0aWYgKGJha2VkLnN0eWxlRWwgJiYgdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0aWYgKCFiYWtlZC5zdHlsZUVsLmlzQ29ubmVjdGVkKSBkb2N1bWVudC5oZWFkPy5hcHBlbmQoYmFrZWQuc3R5bGVFbCk7XG5cdFx0YmFrZWQuYWRvcHRlZCA9IHRydWU7XG5cdH1cbn07XG52YXIgdW5hZG9wdFNoZWV0ID0gKGVsLCBiYWtlZCkgPT4ge1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB7XG5cdFx0Y29uc3QgbGlzdCA9IGFkb3B0ZWRMaXN0KGVsKTtcblx0XHRpZiAobGlzdCkge1xuXHRcdFx0Y29uc3QgaWR4ID0gbGlzdC5pbmRleE9mKGJha2VkLnNoZWV0KTtcblx0XHRcdGlmIChpZHggIT09IC0xKSB0cnkge1xuXHRcdFx0XHRsaXN0LnNwbGljZShpZHgsIDEpO1xuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdGFzc2lnbkFkb3B0ZWQoZWwsIGxpc3QuZmlsdGVyKChzaGVldCkgPT4gc2hlZXQgIT09IGJha2VkLnNoZWV0KSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGJha2VkLnN0eWxlRWw/LnJlbW92ZSgpO1xuXHRiYWtlZC5hZG9wdGVkID0gZmFsc2U7XG59O1xudmFyIHdyaXRlQmFrZWRDc3MgPSAoYmFrZWQsIGNzc1RleHQpID0+IHtcblx0YmFrZWQuY3NzVGV4dCA9IGNzc1RleHQ7XG5cdGlmICghY3NzVGV4dCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB0cnkge1xuXHRcdGJha2VkLnNoZWV0LnJlcGxhY2VTeW5jKGNzc1RleHQpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnNvbGUud2FybihcIltzdHlsZS1saWJdIGJha2UgcmVwbGFjZVN5bmMgZmFpbGVkXCIsIGVycm9yKTtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblx0aWYgKGJha2VkLnN0eWxlRWwpIHtcblx0XHRiYWtlZC5zdHlsZUVsLnRleHRDb250ZW50ID0gY3NzVGV4dDtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxuXHRyZXR1cm4gZmFsc2U7XG59O1xudmFyIHJlbWVtYmVyQ2FjaGUgPSAoYmFrZWQsIGNhY2hlTXMpID0+IHtcblx0Y29uc3QgcHJldiA9IGJha2VkQ2FjaGUuZ2V0KGJha2VkLmNhY2hlS2V5KTtcblx0aWYgKHByZXY/LnRpbWVyKSBjbGVhclRpbWVvdXQocHJldi50aW1lcik7XG5cdGNvbnN0IGVudHJ5ID0ge1xuXHRcdGNzc1RleHQ6IGJha2VkLmNzc1RleHQsXG5cdFx0ZmluZ2VycHJpbnQ6IGJha2VkLmZpbmdlcnByaW50LFxuXHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0c2VsZWN0b3I6IGJha2VkLnNlbGVjdG9yLFxuXHRcdGV4cGlyZXM6IERhdGUubm93KCkgKyBjYWNoZU1zXG5cdH07XG5cdGlmIChjYWNoZU1zID4gMCAmJiB0eXBlb2Ygc2V0VGltZW91dCA9PT0gXCJmdW5jdGlvblwiKSBlbnRyeS50aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdGlmIChiYWtlZENhY2hlLmdldChiYWtlZC5jYWNoZUtleSkgPT09IGVudHJ5KSBiYWtlZENhY2hlLmRlbGV0ZShiYWtlZC5jYWNoZUtleSk7XG5cdH0sIGNhY2hlTXMpO1xuXHRiYWtlZENhY2hlLnNldChiYWtlZC5jYWNoZUtleSwgZW50cnkpO1xufTtcbnZhciBkcm9wQ2FjaGUgPSAoY2FjaGVLZXkpID0+IHtcblx0Y29uc3QgcHJldiA9IGJha2VkQ2FjaGUuZ2V0KGNhY2hlS2V5KTtcblx0aWYgKHByZXY/LnRpbWVyKSBjbGVhclRpbWVvdXQocHJldi50aW1lcik7XG5cdGJha2VkQ2FjaGUuZGVsZXRlKGNhY2hlS2V5KTtcbn07XG52YXIgY2xlYXJBbGxDYWNoZSA9ICgpID0+IHtcblx0Zm9yIChjb25zdCBlbnRyeSBvZiBiYWtlZENhY2hlLnZhbHVlcygpKSBpZiAoZW50cnkudGltZXIpIGNsZWFyVGltZW91dChlbnRyeS50aW1lcik7XG5cdGJha2VkQ2FjaGUuY2xlYXIoKTtcbn07XG52YXIgcGFya0Jha2VkID0gKGVsLCBjYWNoZU1zID0gREVGQVVMVF9DQUNIRV9NUykgPT4ge1xuXHRjb25zdCBiYWtlZCA9IGJha2VkU3R5bGVzLmdldChlbCk7XG5cdGlmICghYmFrZWQpIHJldHVybjtcblx0aWYgKGJha2VkLmFkb3B0ZWQpIHVuYWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0aWYgKGJha2VkLmNzc1RleHQpIHJlbWVtYmVyQ2FjaGUoYmFrZWQsIGNhY2hlTXMpO1xufTtcbnZhciByZXN1bWVCYWtlZCA9IChlbCwgY2FjaGVNcyA9IERFRkFVTFRfQ0FDSEVfTVMpID0+IHtcblx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoIWJha2VkIHx8ICFlbC5pc0Nvbm5lY3RlZCkgcmV0dXJuO1xuXHRjb25zdCBmaW5nZXJwcmludCA9IGJha2VUaGVtZUZpbmdlcnByaW50KHZvaWQgMCwgZWwpO1xuXHRjb25zdCBjYWNoZWQgPSBiYWtlZENhY2hlLmdldChiYWtlZC5jYWNoZUtleSk7XG5cdGlmICghYmFrZWQuY3NzVGV4dCAmJiBjYWNoZWQgJiYgY2FjaGVkLmZpbmdlcnByaW50ID09PSBmaW5nZXJwcmludCkge1xuXHRcdHdyaXRlQmFrZWRDc3MoYmFrZWQsIGNhY2hlZC5jc3NUZXh0KTtcblx0XHRiYWtlZC5maW5nZXJwcmludCA9IGNhY2hlZC5maW5nZXJwcmludDtcblx0fVxuXHRpZiAoIWJha2VkLmNzc1RleHQgfHwgYmFrZWQuZmluZ2VycHJpbnQgIT09IGZpbmdlcnByaW50KSB7XG5cdFx0YmFrZUNvbXB1dGVkU3R5bGUoZWwsIHtcblx0XHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0XHRjYWNoZU1zLFxuXHRcdFx0bGF5ZXI6IEJBS0VfTEFZRVJcblx0XHR9KTtcblx0XHRyZXR1cm47XG5cdH1cblx0YWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuYWRkKGVsKTtcbn07XG52YXIgYmFrZUlPID0gbnVsbDtcbnZhciBlbnN1cmVCYWtlSU8gPSAoKSA9PiB7XG5cdGlmIChiYWtlSU8gfHwgdHlwZW9mIEludGVyc2VjdGlvbk9ic2VydmVyID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gYmFrZUlPO1xuXHRiYWtlSU8gPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcblx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcblx0XHRcdGNvbnN0IGVsID0gZW50cnkudGFyZ2V0O1xuXHRcdFx0aWYgKCFiYWtlZFN0eWxlcy5oYXMoZWwpKSBjb250aW51ZTtcblx0XHRcdGlmIChlbnRyeS5pc0ludGVyc2VjdGluZyAmJiBlbC5pc0Nvbm5lY3RlZCkgcmVzdW1lQmFrZWQoZWwpO1xuXHRcdFx0ZWxzZSBwYXJrQmFrZWQoZWwpO1xuXHRcdH1cblx0fSwgeyB0aHJlc2hvbGQ6IDAgfSk7XG5cdHJldHVybiBiYWtlSU87XG59O1xudmFyIGVuc3VyZUJha2VkUmVjb3JkID0gKGVsLCBzZWxlY3RvciwgY2F0ZWdvcmllcywgbWVkaWEgPSBCQUtFX1NDUkVFTl9NRURJQSkgPT4ge1xuXHRsZXQgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoYmFrZWQpIHtcblx0XHRiYWtlZC5zZWxlY3RvciA9IHNlbGVjdG9yO1xuXHRcdGJha2VkLmNhdGVnb3JpZXMgPSBjYXRlZ29yaWVzO1xuXHRcdGJha2VkLm1lZGlhID0gbWVkaWE7XG5cdFx0YmFrZWQuY2FjaGVLZXkgPSBjYWNoZUtleUZvcihzZWxlY3RvciwgY2F0ZWdvcmllcywgbWVkaWEpO1xuXHRcdHJldHVybiBiYWtlZDtcblx0fVxuXHRjb25zdCBjYW5Db25zdHJ1Y3QgPSBzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0KCk7XG5cdGJha2VkID0ge1xuXHRcdHNoZWV0OiBjYW5Db25zdHJ1Y3QgPyBuZXcgQ1NTU3R5bGVTaGVldCgpIDogbnVsbCxcblx0XHRzdHlsZUVsOiBjYW5Db25zdHJ1Y3QgfHwgdHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiID8gbnVsbCA6IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKSxcblx0XHRzZWxlY3Rvcixcblx0XHRjYXRlZ29yaWVzLFxuXHRcdGNzc1RleHQ6IFwiXCIsXG5cdFx0ZmluZ2VycHJpbnQ6IFwiXCIsXG5cdFx0YWRvcHRlZDogZmFsc2UsXG5cdFx0Y2FjaGVLZXk6IGNhY2hlS2V5Rm9yKHNlbGVjdG9yLCBjYXRlZ29yaWVzLCBtZWRpYSksXG5cdFx0bWVkaWFcblx0fTtcblx0aWYgKGJha2VkLnN0eWxlRWwpIHtcblx0XHRiYWtlZC5zdHlsZUVsLmRhdGFzZXQudXhCYWtlZCA9IFwiXCI7XG5cdFx0YmFrZWQuc3R5bGVFbC5kYXRhc2V0Lm93bmVyID0gXCJzdHlsZS1saWJcIjtcblx0fVxuXHRiYWtlZFN0eWxlcy5zZXQoZWwsIGJha2VkKTtcblx0ZW5zdXJlQmFrZUlPKCk/Lm9ic2VydmUoZWwpO1xuXHRyZXR1cm4gYmFrZWQ7XG59O1xudmFyIGZsdXNoUmViYWtlID0gKCkgPT4ge1xuXHRyZWJha2VRdWV1ZWQgPSBmYWxzZTtcblx0Y29uc3QgYmF0Y2ggPSBbLi4ucmViYWtlQmF0Y2hdO1xuXHRyZWJha2VCYXRjaC5jbGVhcigpO1xuXHRmb3IgKGNvbnN0IGVsIG9mIGJhdGNoKSB7XG5cdFx0aWYgKCFlbC5pc0Nvbm5lY3RlZCB8fCAhYmFrZWRTdHlsZXMuaGFzKGVsKSkgY29udGludWU7XG5cdFx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRcdGJha2VDb21wdXRlZFN0eWxlKGVsLCBiYWtlZCA/IHtcblx0XHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0XHRzZWxlY3RvcjogYmFrZWQuc2VsZWN0b3IsXG5cdFx0XHRtZWRpYTogYmFrZWQubWVkaWFcblx0XHR9IDoge30pO1xuXHR9XG59O1xudmFyIHNjaGVkdWxlUmViYWtlID0gKGVsKSA9PiB7XG5cdHJlYmFrZUJhdGNoLmFkZChlbCk7XG5cdGlmIChyZWJha2VRdWV1ZWQpIHJldHVybjtcblx0cmViYWtlUXVldWVkID0gdHJ1ZTtcblx0c2NoZWR1bGVyPy55aWVsZD8uKCk/LnRoZW4/LihmbHVzaFJlYmFrZSk7XG59O1xudmFyIGludmFsaWRhdGVCYWtlZFN0eWxlcyA9IChyZWFzb24gPSBcInRoZW1lXCIpID0+IHtcblx0Y29uc3QgZmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCgpO1xuXHRpZiAocmVhc29uICE9PSBcImZvcmNlXCIgJiYgZmluZ2VycHJpbnQgPT09IGxhc3RGaW5nZXJwcmludCAmJiBsYXN0RmluZ2VycHJpbnQpIHJldHVybjtcblx0bGFzdEZpbmdlcnByaW50ID0gZmluZ2VycHJpbnQ7XG5cdGNsZWFyQWxsQ2FjaGUoKTtcblx0Zm9yIChjb25zdCBlbCBvZiBbLi4uYmFrZWRMaXZlXSkge1xuXHRcdGNvbnN0IGJha2VkID0gYmFrZWRTdHlsZXMuZ2V0KGVsKTtcblx0XHRpZiAoIWJha2VkKSB7XG5cdFx0XHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHR1bmFkb3B0U2hlZXQoZWwsIGJha2VkKTtcblx0XHRiYWtlZC5jc3NUZXh0ID0gXCJcIjtcblx0XHRiYWtlZC5maW5nZXJwcmludCA9IFwiXCI7XG5cdFx0c2NoZWR1bGVSZWJha2UoZWwpO1xuXHR9XG59O1xudmFyIGVuc3VyZUJha2VJbnZhbGlkYXRpb24gPSAoKSA9PiB7XG5cdGlmIChpbnZhbGlkYXRpb25SZWFkeSB8fCB0eXBlb2YgZG9jdW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0aW52YWxpZGF0aW9uUmVhZHkgPSB0cnVlO1xuXHRsYXN0RmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCgpO1xuXHRyZWdpc3RlclN0eWxlVHJlZUhvb2soKGhvc3QpID0+IHtcblx0XHRpZiAoYmFrZVRoZW1lRmluZ2VycHJpbnQoKSAhPT0gbGFzdEZpbmdlcnByaW50KSB7XG5cdFx0XHRpbnZhbGlkYXRlQmFrZWRTdHlsZXMoXCJzdHlsZS10cmVlXCIpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoaG9zdCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIGJha2VkU3R5bGVzLmhhcyhob3N0KSkgc2NoZWR1bGVSZWJha2UoaG9zdCk7XG5cdH0pO1xuXHR0cnkge1xuXHRcdG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IGludmFsaWRhdGVCYWtlZFN0eWxlcyhcInRoZW1lLWF0dHJcIikpLm9ic2VydmUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LCB7XG5cdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uU1RZTEVfVEhFTUVfT0JTRVJWRV9BVFRSU11cblx0XHR9KTtcblx0fSBjYXRjaCB7fVxuXHR0cnkge1xuXHRcdChtYXRjaE1lZGlhPy4oXCIocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspXCIpKT8uYWRkRXZlbnRMaXN0ZW5lcj8uKFwiY2hhbmdlXCIsICgpID0+IGludmFsaWRhdGVCYWtlZFN0eWxlcyhcImNvbG9yLXNjaGVtZVwiKSk7XG5cdH0gY2F0Y2gge31cbn07XG52YXIgYmFrZUNvbXB1dGVkU3R5bGUgPSAoZWwsIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRpZiAoIWVsIHx8IGVsLm5vZGVUeXBlICE9PSAxKSByZXR1cm4gbnVsbDtcblx0aWYgKHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBudWxsO1xuXHRlbnN1cmVCYWtlSW52YWxpZGF0aW9uKCk7XG5cdGNvbnN0IGNhdGVnb3JpZXMgPSBub3JtYWxpemVDYXRlZ29yaWVzKG9wdGlvbnMuY2F0ZWdvcmllcyk7XG5cdGNvbnN0IGxheWVyID0gb3B0aW9ucy5sYXllciB8fCBcInV4LWJha2VkXCI7XG5cdGNvbnN0IGNhY2hlTXMgPSBvcHRpb25zLmNhY2hlTXMgPz8gM2U0O1xuXHRjb25zdCBtZWRpYSA9IG9wdGlvbnMubWVkaWEgPT09IHZvaWQgMCA/IEJBS0VfU0NSRUVOX01FRElBIDogb3B0aW9ucy5tZWRpYTtcblx0Y29uc3Qgc2VsZWN0b3IgPSBvcHRpb25zLnNlbGVjdG9yPy50cmltKCkgfHwgZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yKGVsKTtcblx0Y29uc3QgZmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCh2b2lkIDAsIGVsKTtcblx0Y29uc3QgYmFrZWQgPSBlbnN1cmVCYWtlZFJlY29yZChlbCwgc2VsZWN0b3IsIGNhdGVnb3JpZXMsIG1lZGlhKTtcblx0YmFrZWQuZmluZ2VycHJpbnQgPSBmaW5nZXJwcmludDtcblx0Y29uc3QgY2FjaGVkID0gYmFrZWRDYWNoZS5nZXQoYmFrZWQuY2FjaGVLZXkpO1xuXHRsZXQgY3NzVGV4dCA9IFwiXCI7XG5cdGlmIChjYWNoZWQgJiYgY2FjaGVkLmZpbmdlcnByaW50ID09PSBmaW5nZXJwcmludCAmJiBjYWNoZWQuY3NzVGV4dCkgY3NzVGV4dCA9IGNhY2hlZC5jc3NUZXh0O1xuXHRlbHNlIHtcblx0XHRjb25zdCBjcyA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRcdGNzc1RleHQgPSBidWlsZEJha2VkQ3NzVGV4dChzZWxlY3RvciwgY29sbGVjdEJha2VkRGVjbGFyYXRpb25zKGNzLCBjYXRlZ29yaWVzKSwgbGF5ZXIsIG1lZGlhKTtcblx0fVxuXHRpZiAoIWNzc1RleHQpIHtcblx0XHR1bmFkb3B0U2hlZXQoZWwsIGJha2VkKTtcblx0XHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0XHRyZXR1cm4gYmFrZWQ7XG5cdH1cblx0d3JpdGVCYWtlZENzcyhiYWtlZCwgY3NzVGV4dCk7XG5cdHJlbWVtYmVyQ2FjaGUoYmFrZWQsIGNhY2hlTXMpO1xuXHRpZiAoaXNFbGVtZW50VmlzaWJsZShlbCkpIHtcblx0XHRhZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWRMaXZlLmFkZChlbCk7XG5cdH0gZWxzZSB7XG5cdFx0dW5hZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWRMaXZlLmRlbGV0ZShlbCk7XG5cdH1cblx0cmV0dXJuIGJha2VkO1xufTtcbnZhciB1bmJha2VDb21wdXRlZFN0eWxlID0gKGVsLCBrZWVwQ2FjaGUgPSB0cnVlKSA9PiB7XG5cdGlmICghZWwpIHJldHVybjtcblx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoIWJha2VkKSByZXR1cm47XG5cdHVuYWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0YmFrZUlPPy51bm9ic2VydmUoZWwpO1xuXHRpZiAoa2VlcENhY2hlICYmIGJha2VkLmNzc1RleHQpIHJlbWVtYmVyQ2FjaGUoYmFrZWQsIERFRkFVTFRfQ0FDSEVfTVMpO1xuXHRlbHNlIGRyb3BDYWNoZShiYWtlZC5jYWNoZUtleSk7XG5cdGJha2VkU3R5bGVzLmRlbGV0ZShlbCk7XG59O1xudmFyIHJlYmFrZUNvbXB1dGVkU3R5bGUgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0aWYgKCFlbCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IGJha2VkID0gYmFrZWRTdHlsZXMuZ2V0KGVsKTtcblx0aWYgKGJha2VkKSB7XG5cdFx0dW5hZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWQuY3NzVGV4dCA9IFwiXCI7XG5cdFx0ZHJvcENhY2hlKGJha2VkLmNhY2hlS2V5KTtcblx0fVxuXHRyZXR1cm4gYmFrZUNvbXB1dGVkU3R5bGUoZWwsIG9wdGlvbnMgPz8gKGJha2VkID8ge1xuXHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0c2VsZWN0b3I6IGJha2VkLnNlbGVjdG9yLFxuXHRcdG1lZGlhOiBiYWtlZC5tZWRpYVxuXHR9IDoge30pKTtcbn07XG52YXIgZ2V0QmFrZWRTdHlsZSA9IChlbCkgPT4gZWwgPyBiYWtlZFN0eWxlcy5nZXQoZWwpIDogdm9pZCAwO1xudmFyIGJha2VTY3JlZW5Db2xvcnMgPSAocm9vdCwgb3B0aW9ucyA9IHt9KSA9PiB7XG5cdGNvbnN0IG9wdHMgPSB7XG5cdFx0bWVkaWE6IEJBS0VfU0NSRUVOX01FRElBLFxuXHRcdHBpZXJjZVNoYWRvdzogb3B0aW9ucy5waWVyY2VTaGFkb3cgIT09IGZhbHNlLFxuXHRcdC4uLm9wdGlvbnNcblx0fTtcblx0Y29uc3QgaG9zdHMgPSBjb2xsZWN0QmFrZVNjcmVlbkhvc3RzKHJvb3QpO1xuXHRjb25zdCBleHRyYXMgPSBjb2xsZWN0QmFrZUFsc29Ib3N0cyhyb290LCBvcHRzLmFsc28gPz8gYmFrZUFsc29RdWVyaWVzRm9yKHJvb3QpLCBvcHRzLnBpZXJjZVNoYWRvdyAhPT0gZmFsc2UpO1xuXHRjb25zdCBvdXQgPSBbXTtcblx0Y29uc3QgZm9sbG93ZXJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0Zm9yIChjb25zdCBlbCBvZiBob3N0cykge1xuXHRcdGNvbnN0IGJha2VkID0gYmFrZUNvbXB1dGVkU3R5bGUoZWwsIG9wdHMpO1xuXHRcdGlmIChiYWtlZCkgb3V0LnB1c2goYmFrZWQpO1xuXHR9XG5cdGZvciAoY29uc3QgeyBlbCwgc2VsZWN0b3IgfSBvZiBleHRyYXMpIHtcblx0XHRpZiAoaG9zdHMuaW5jbHVkZXMoZWwpKSBjb250aW51ZTtcblx0XHRjb25zdCBiYWtlZCA9IGJha2VDb21wdXRlZFN0eWxlKGVsLCB7XG5cdFx0XHQuLi5vcHRzLFxuXHRcdFx0c2VsZWN0b3Jcblx0XHR9KTtcblx0XHRpZiAoYmFrZWQpIG91dC5wdXNoKGJha2VkKTtcblx0XHRmb2xsb3dlcnMuYWRkKGVsKTtcblx0fVxuXHRpZiAocm9vdCkge1xuXHRcdGNvbnN0IHByZXYgPSBiYWtlZEZvbGxvd2Vycy5nZXQocm9vdCk7XG5cdFx0aWYgKHByZXYpIHtcblx0XHRcdGZvciAoY29uc3QgZWwgb2YgcHJldikgaWYgKCFmb2xsb3dlcnMuaGFzKGVsKSAmJiAhaG9zdHMuaW5jbHVkZXMoZWwpKSB1bmJha2VDb21wdXRlZFN0eWxlKGVsLCB0cnVlKTtcblx0XHR9XG5cdFx0aWYgKGZvbGxvd2Vycy5zaXplKSBiYWtlZEZvbGxvd2Vycy5zZXQocm9vdCwgZm9sbG93ZXJzKTtcblx0XHRlbHNlIGJha2VkRm9sbG93ZXJzLmRlbGV0ZShyb290KTtcblx0fVxuXHRyZXR1cm4gb3V0O1xufTtcbnZhciB1bmJha2VTY3JlZW5Db2xvcnMgPSAocm9vdCwga2VlcENhY2hlID0gdHJ1ZSkgPT4ge1xuXHRpZiAoIXJvb3QpIHJldHVybjtcblx0Y29uc3QgZm9sbG93ZXJzID0gYmFrZWRGb2xsb3dlcnMuZ2V0KHJvb3QpO1xuXHRiYWtlZEZvbGxvd2Vycy5kZWxldGUocm9vdCk7XG5cdGZvciAoY29uc3QgZWwgb2YgY29sbGVjdEJha2VTY3JlZW5Ib3N0cyhyb290KSkgdW5iYWtlQ29tcHV0ZWRTdHlsZShlbCwga2VlcENhY2hlKTtcblx0aWYgKGZvbGxvd2VycykgZm9yIChjb25zdCBlbCBvZiBmb2xsb3dlcnMpIHVuYmFrZUNvbXB1dGVkU3R5bGUoZWwsIGtlZXBDYWNoZSk7XG59O1xudmFyIHNjaGVkdWxlQmFrZVNjcmVlbkNvbG9ycyA9IChyb290LCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IHJ1biA9IChyZXRyeU1pc3MgPSB0cnVlKSA9PiB7XG5cdFx0YmFrZVNjcmVlbkNvbG9ycyhyb290LCBvcHRpb25zKTtcblx0XHRpZiAoIXJldHJ5TWlzcyB8fCAhcm9vdCkgcmV0dXJuO1xuXHRcdGNvbnN0IHF1ZXJpZXMgPSBvcHRpb25zPy5hbHNvID8/IGJha2VBbHNvUXVlcmllc0Zvcihyb290KTtcblx0XHRjb25zdCBwaWVyY2UgPSBvcHRpb25zPy5waWVyY2VTaGFkb3cgIT09IGZhbHNlO1xuXHRcdGlmICghcXVlcmllcy5sZW5ndGgpIHJldHVybjtcblx0XHRpZiAocXVlcmllcy5zb21lKChzZWwpID0+ICEocGllcmNlID8gcXVlcnlGaXJzdERlZXAocm9vdCwgc2VsKSA6IHJvb3QucXVlcnlTZWxlY3RvcihzZWwpKSkgJiYgdHlwZW9mIHJlcXVlc3RBbmltYXRpb25GcmFtZSA9PT0gXCJmdW5jdGlvblwiKSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcnVuKGZhbHNlKSk7XG5cdH07XG5cdGlmICghcm9vdCB8fCB0eXBlb2YgcmVxdWVzdEFuaW1hdGlvbkZyYW1lICE9PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRydW4oZmFsc2UpO1xuXHRcdHJldHVybjtcblx0fVxuXHRyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcnVuKHRydWUpKTtcbn07XG5cbi8vIHNyYy9jb21wb25lbnQudHNcbnZhciBzeW5jQWRvcHRlZFNoZWV0c1RvU2hhZG93ID0gKGJUbykgPT4ge1xuXHRjb25zdCByb290ID0gYlRvPy5zaGFkb3dSb290O1xuXHRpZiAoIXJvb3QpIHJldHVybjtcblx0Y29uc3QgYWRvcHRlZFNoZWV0cyA9IGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLmdldChiVG8pIHx8IFtdO1xuXHRmb3IgKGNvbnN0IHNoZWV0IG9mIGFkb3B0ZWRTaGVldHMpIGVuc3VyZUFkb3B0ZWRTaGVldENvbnRlbnQoc2hlZXQpO1xuXHR0cnkge1xuXHRcdGNvbnN0IGxpdmUgPSByb290LmFkb3B0ZWRTdHlsZVNoZWV0cyB8fCBbXTtcblx0XHRyb290LmFkb3B0ZWRTdHlsZVNoZWV0cyA9IFsuLi5hZG9wdGVkU2hlZXRzLmZpbHRlcigocykgPT4gIWxpdmUuaW5jbHVkZXMocykpLCAuLi4vKiBAX19QVVJFX18gKi8gbmV3IFNldChbLi4ubGl2ZV0pXTtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBhZGRBZG9wdGVkU2hlZXRUb0VsZW1lbnQgPSAoYlRvLCBzaGVldCkgPT4ge1xuXHRsZXQgYWRvcHRlZFNoZWV0cyA9IGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLmdldChiVG8pO1xuXHRpZiAoIWFkb3B0ZWRTaGVldHMpIGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLnNldChiVG8sIGFkb3B0ZWRTaGVldHMgPSBbXSk7XG5cdGlmIChzaGVldCAmJiBhZG9wdGVkU2hlZXRzLmluZGV4T2Yoc2hlZXQpIDwgMCkgYWRvcHRlZFNoZWV0cy5wdXNoKHNoZWV0KTtcblx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChzaGVldCk7XG5cdHN5bmNBZG9wdGVkU2hlZXRzVG9TaGFkb3coYlRvKTtcbn07XG52YXIgZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2sgPSAoYlRvLCBjc3NUZXh0KSA9PiB7XG5cdGNvbnN0IHJvb3QgPSBiVG8/LnNoYWRvd1Jvb3Q7XG5cdGlmICghcm9vdCB8fCAhY3NzVGV4dCkgcmV0dXJuIG51bGw7XG5cdGxldCBzdHlsZSA9IHJvb3QucXVlcnlTZWxlY3Rvcj8uKGBzdHlsZVske0hPU1RfQ1NTX0ZBTExCQUNLfV1gKTtcblx0aWYgKCFzdHlsZSkge1xuXHRcdHN0eWxlID0gbG9hZElubGluZVN0eWxlKGNzc1RleHQsIHJvb3QsIFwiXCIpO1xuXHRcdGlmIChzdHlsZSkgc3R5bGUuc2V0QXR0cmlidXRlKEhPU1RfQ1NTX0ZBTExCQUNLLCBcIlwiKTtcblx0fSBlbHNlIGlmIChzdHlsZS50ZXh0Q29udGVudCAhPT0gY3NzVGV4dCkgc3R5bGUudGV4dENvbnRlbnQgPSBjc3NUZXh0O1xuXHRyZXR1cm4gc3R5bGU7XG59O1xudmFyIHJlaHlkcmF0ZUFkb3B0ZWRTdHlsZVNoZWV0cyA9IChyb290ID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQgOiBudWxsKSA9PiB7XG5cdGlmICghcm9vdCkgcmV0dXJuO1xuXHRjb25zdCByZXN0b3JlID0gKGhvc3QpID0+IHtcblx0XHRpZiAoIWhvc3Q/LnNoYWRvd1Jvb3QpIHJldHVybjtcblx0XHRlbnN1cmVTaGFkb3dDc3NGYWxsYmFjayhob3N0LCBob3N0Q3NzVGV4dChob3N0KSk7XG5cdFx0c3luY0Fkb3B0ZWRTaGVldHNUb1NoYWRvdyhob3N0KTtcblx0fTtcblx0aWYgKHJvb3Qubm9kZVR5cGUgPT09IDEpIHJlc3RvcmUocm9vdCk7XG5cdGNvbnN0IHZpc2l0ID0gKG5vZGUpID0+IHtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHR0cnkge1xuXHRcdFx0Y2hpbGRyZW4gPSBub2RlLnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBob3N0ID0gY2hpbGRyZW5baV07XG5cdFx0XHRpZiAoaG9zdC5zaGFkb3dSb290KSB7XG5cdFx0XHRcdHJlc3RvcmUoaG9zdCk7XG5cdFx0XHRcdHZpc2l0KGhvc3Quc2hhZG93Um9vdCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHR2aXNpdChyb290KTtcbn07XG52YXIgaG9zdENzc1RleHQgPSAoYlRvKSA9PiB7XG5cdGNvbnN0IHNyYyA9IGJUbz8uc3R5bGVzO1xuXHRpZiAodHlwZW9mIHNyYyA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIHNyYztcblx0aWYgKHR5cGVvZiBzcmMgPT09IFwiZnVuY3Rpb25cIikgdHJ5IHtcblx0XHRjb25zdCBvdXQgPSBzcmMuY2FsbChiVG8pO1xuXHRcdGlmICh0eXBlb2Ygb3V0ID09PSBcInN0cmluZ1wiKSByZXR1cm4gb3V0O1xuXHRcdHJldHVybiBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KG91dCk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cdHJldHVybiBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KHNyYyk7XG59O1xudmFyIGVuc3VyZUhvc3RTdHlsZXMgPSAoYlRvKSA9PiB7XG5cdGlmICghYlRvKSByZXR1cm47XG5cdGlmIChiVG8uc3R5bGVzICE9IG51bGwpIGxvYWRDYWNoZWRTdHlsZXMoYlRvLCBiVG8uc3R5bGVzKTtcblx0c3luY0Fkb3B0ZWRTaGVldHNUb1NoYWRvdyhiVG8pO1xuXHRlbnN1cmVTaGFkb3dDc3NGYWxsYmFjayhiVG8sIGhvc3RDc3NUZXh0KGJUbykpO1xufTtcbnZhciBzdHlsZUZsdXNoQmF0Y2ggPSBbXTtcbnZhciBzdHlsZUZsdXNoU2NoZWR1bGVkID0gZmFsc2U7XG52YXIgc2NoZWR1bGVFbnN1cmVIb3N0U3R5bGVzID0gKGJUbykgPT4ge1xuXHRpZiAoIWJUbyB8fCAhKGJUbyBpbnN0YW5jZW9mIEVsZW1lbnQpIHx8IHN0eWxlRmx1c2hQZW5kaW5nLmhhcyhiVG8pKSByZXR1cm47XG5cdHN0eWxlRmx1c2hQZW5kaW5nLmFkZChiVG8pO1xuXHRzdHlsZUZsdXNoQmF0Y2gucHVzaChiVG8pO1xuXHRpZiAoc3R5bGVGbHVzaFNjaGVkdWxlZCkgcmV0dXJuO1xuXHRzdHlsZUZsdXNoU2NoZWR1bGVkID0gdHJ1ZTtcblx0c2NoZWR1bGVyPy55aWVsZD8uKCk/LnRoZW4/LigoKSA9PiB7XG5cdFx0c3R5bGVGbHVzaFNjaGVkdWxlZCA9IGZhbHNlO1xuXHRcdGNvbnN0IGJhdGNoID0gc3R5bGVGbHVzaEJhdGNoO1xuXHRcdHN0eWxlRmx1c2hCYXRjaCA9IFtdO1xuXHRcdGZvciAoY29uc3QgaG9zdCBvZiBiYXRjaCkge1xuXHRcdFx0c3R5bGVGbHVzaFBlbmRpbmcuZGVsZXRlKGhvc3QpO1xuXHRcdFx0aWYgKGhvc3QuaXNDb25uZWN0ZWQpIGVuc3VyZUhvc3RTdHlsZXMoaG9zdCk7XG5cdFx0fVxuXHR9KTtcbn07XG5yZWdpc3RlclN0eWxlVHJlZUhvb2soKGVsKSA9PiBzY2hlZHVsZUVuc3VyZUhvc3RTdHlsZXMoZWwpKTtcbnZhciBsb2FkQ2FjaGVkU3R5bGVzID0gKGJUbywgc3JjKSA9PiB7XG5cdGlmICghc3JjKSByZXR1cm4gbnVsbDtcblx0bGV0IHJlc29sdmVkU3JjID0gc3JjO1xuXHRpZiAodHlwZW9mIHNyYyA9PSBcImZ1bmN0aW9uXCIpIHRyeSB7XG5cdFx0Y29uc3Qgd2VhayA9IG5ldyBXZWFrUmVmKGJUbyk7XG5cdFx0cmVzb2x2ZWRTcmMgPSBzcmMuY2FsbChiVG8sIHdlYWspO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Y29uc29sZS53YXJuKFwiRXJyb3IgY2FsbGluZyBzdHlsZXMgZnVuY3Rpb246XCIsIGUpO1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cdGlmIChyZXNvbHZlZFNyYyAmJiB0eXBlb2YgQ1NTU3R5bGVTaGVldCAhPSBcInVuZGVmaW5lZFwiICYmIHJlc29sdmVkU3JjIGluc3RhbmNlb2YgQ1NTU3R5bGVTaGVldCkge1xuXHRcdGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHJlc29sdmVkU3JjKTtcblx0XHRyZXR1cm4gZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KHJlc29sdmVkU3JjKSk7XG5cdH1cblx0aWYgKHJlc29sdmVkU3JjIGluc3RhbmNlb2YgUHJvbWlzZSkge1xuXHRcdHJlc29sdmVkU3JjLnRoZW4oKHJlc3VsdCkgPT4ge1xuXHRcdFx0aWYgKHJlc3VsdCBpbnN0YW5jZW9mIENTU1N0eWxlU2hlZXQpIGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHJlc3VsdCk7XG5cdFx0XHRlbHNlIGlmIChyZXN1bHQgIT0gbnVsbCkgbG9hZENhY2hlZFN0eWxlcyhiVG8sIHJlc3VsdCk7XG5cdFx0fSkuY2F0Y2goKGUpID0+IHtcblx0XHRcdGNvbnNvbGUud2FybihcIkVycm9yIGxvYWRpbmcgYWRvcHRlZCBzdHlsZXNoZWV0OlwiLCBlKTtcblx0XHR9KTtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIgfHwgcmVzb2x2ZWRTcmMgaW5zdGFuY2VvZiBCbG9iIHx8IHJlc29sdmVkU3JjIGluc3RhbmNlb2YgRmlsZSkge1xuXHRcdGNvbnN0IGFkb3B0ZWQgPSBsb2FkQXNBZG9wdGVkKHJlc29sdmVkU3JjLCBcIlwiKTtcblx0XHRpZiAoYWRvcHRlZCkge1xuXHRcdFx0Y29uc3QgYWRkQWRvcHRlZFNoZWV0ID0gKHNoZWV0KSA9PiB7XG5cdFx0XHRcdGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHNoZWV0KTtcblx0XHRcdH07XG5cdFx0XHRpZiAoYWRvcHRlZCBpbnN0YW5jZW9mIFByb21pc2UpIHtcblx0XHRcdFx0YWRvcHRlZC50aGVuKChzaGVldCkgPT4ge1xuXHRcdFx0XHRcdGFkZEFkb3B0ZWRTaGVldChzaGVldCk7XG5cdFx0XHRcdFx0ZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCB0eXBlb2YgcmVzb2x2ZWRTcmMgPT0gXCJzdHJpbmdcIiA/IHJlc29sdmVkU3JjIDogY3NzVGV4dEZvckFkb3B0ZWRTaGVldChzaGVldCkpO1xuXHRcdFx0XHR9KS5jYXRjaCgoZSkgPT4ge1xuXHRcdFx0XHRcdGNvbnNvbGUud2FybihcIkVycm9yIGxvYWRpbmcgYWRvcHRlZCBzdHlsZXNoZWV0OlwiLCBlKTtcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0YWRkQWRvcHRlZFNoZWV0KGFkb3B0ZWQpO1xuXHRcdFx0XHRyZXR1cm4gZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCB0eXBlb2YgcmVzb2x2ZWRTcmMgPT0gXCJzdHJpbmdcIiA/IHJlc29sdmVkU3JjIDogY3NzVGV4dEZvckFkb3B0ZWRTaGVldChhZG9wdGVkKSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHNvdXJjZSA9IHR5cGVvZiBzcmMgPT0gXCJmdW5jdGlvblwiIHx8IHR5cGVvZiBzcmMgPT0gXCJvYmplY3RcIiA/IHN0eWxlRWxlbWVudENhY2hlIDogc3R5bGVDYWNoZTtcblx0Y29uc3QgY2FjaGVkID0gc291cmNlLmdldChzcmMpO1xuXHRsZXQgc3R5bGVFbGVtZW50ID0gY2FjaGVkPy5zdHlsZUVsZW1lbnQ7XG5cdGxldCB2YXJzID0gY2FjaGVkPy52YXJzO1xuXHRpZiAoIWNhY2hlZCkge1xuXHRcdGxldCBzdHlsZXMgPSBgYDtcblx0XHRsZXQgcHJvcHMgPSBbXTtcblx0XHRpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIpIHN0eWxlcyA9IHJlc29sdmVkU3JjIHx8IFwiXCI7XG5cdFx0ZWxzZSBpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwib2JqZWN0XCIgJiYgcmVzb2x2ZWRTcmMgIT0gbnVsbCkge1xuXHRcdFx0aWYgKHJlc29sdmVkU3JjIGluc3RhbmNlb2YgSFRNTFN0eWxlRWxlbWVudCkgc3R5bGVFbGVtZW50ID0gcmVzb2x2ZWRTcmM7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0c3R5bGVzID0gdHlwZW9mIHJlc29sdmVkU3JjLmNzcyA9PSBcInN0cmluZ1wiID8gcmVzb2x2ZWRTcmMuY3NzIDogdHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIgPyByZXNvbHZlZFNyYyA6IFN0cmluZyhyZXNvbHZlZFNyYyk7XG5cdFx0XHRcdHByb3BzID0gcmVzb2x2ZWRTcmM/LnByb3BzID8/IHByb3BzO1xuXHRcdFx0XHR2YXJzID0gcmVzb2x2ZWRTcmM/LnZhcnMgPz8gdmFycztcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKCFzdHlsZUVsZW1lbnQgJiYgc3R5bGVzKSBzdHlsZUVsZW1lbnQgPSBsb2FkSW5saW5lU3R5bGUoc3R5bGVzLCBiVG8sIFwidXgtbGF5ZXJcIik7XG5cdFx0c291cmNlLnNldChzcmMsIHtcblx0XHRcdGNzczogc3R5bGVzLFxuXHRcdFx0cHJvcHMsXG5cdFx0XHR2YXJzLFxuXHRcdFx0c3R5bGVFbGVtZW50XG5cdFx0fSk7XG5cdH1cblx0cmV0dXJuIHN0eWxlRWxlbWVudDtcbn07XG5cbi8vIHNyYy9iaW5kLnRzXG52YXIgaXNMaW5rZXJMaWtlID0gKHZhbHVlKSA9PiAhIXZhbHVlICYmIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJiBcInJlZlwiIGluIHZhbHVlICYmIHR5cGVvZiB2YWx1ZT8udW5iaW5kID09PSBcImZ1bmN0aW9uXCI7XG52YXIgYmluZFdpdGggPSAoZWwsIHByb3AsIHZhbHVlLCBoYW5kbGVyKSA9PiB7XG5cdGNvbnN0IGxpbmtlciA9IGlzTGlua2VyTGlrZSh2YWx1ZSkgPyB2YWx1ZSA6IG51bGw7XG5cdGlmIChsaW5rZXIpIHtcblx0XHRsaW5rZXIuYmluZD8uKCk7XG5cdFx0dmFsdWUgPSBsaW5rZXIucmVmO1xuXHR9XG5cdGhhbmRsZXI/LihlbCwgcHJvcCwgdmFsdWUpO1xuXHRjb25zdCB3ZWwgPSB0b1JlZihlbCk7XG5cdGNvbnN0IHd2ID0gdG9SZWYodmFsdWUpO1xuXHRjb25zdCB1biA9IGFmZmVjdGVkPy4oW3ZhbHVlLCBcInZhbHVlXCJdLCAoY3VycikgPT4ge1xuXHRcdGNvbnN0IGVsZW1lbnRSZWYgPSBkZXJlZih3ZWwpO1xuXHRcdGNvbnN0IHZhbHVlUmVmID0gZGVyZWYod3YpO1xuXHRcdGNvbnN0IHYgPSAkZ2V0VmFsdWUodmFsdWVSZWYpID8/ICRnZXRWYWx1ZShjdXJyKTtcblx0XHRoYW5kbGVyPy4oZWxlbWVudFJlZiwgcHJvcCwgdik7XG5cdH0pO1xuXHRjb25zdCB1bnN1YiA9ICgpID0+IHtcblx0XHRsaW5rZXI/LnVuYmluZD8uKCk7XG5cdFx0dW4/LigpO1xuXHR9O1xuXHRhZGRUb0NhbGxDaGFpbih2YWx1ZSwgU3ltYm9sLmRpc3Bvc2UsIHVuc3ViKTtcblx0cmV0dXJuIHVuc3ViO1xufTtcblxuLy8gc3JjL0FuaW1hdGFibGUudHNcbnZhciBhbmltYXRhYmxlSWQgPSAwO1xudmFyIG9uU2Nyb2xsID0gKG8gPSB7fSkgPT4gKHtcblx0a2luZDogXCJzY3JvbGxcIixcblx0Li4ub1xufSk7XG52YXIgb25WaWV3ID0gKG8gPSB7fSkgPT4gKHtcblx0a2luZDogXCJ2aWV3XCIsXG5cdC4uLm9cbn0pO1xudmFyIEFuaW1hdGFibGVWYWx1ZSA9IGNsYXNzIHtcblx0W0FOSU1BVEFCTEVfQlJBTkRdID0gdHJ1ZTtcblx0aWQgPSBhbmltYXRhYmxlSWQrKztcblx0I3N0ZXBzO1xuXHQjb3B0aW9ucztcblx0I2N1cnJlbnQ7XG5cdCNzdWJzY3JpYmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdCNhdHRhY2htZW50cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdCNyZXNvbHZlRWxlbWVudFJlZih2LCBzZWxmKSB7XG5cdFx0aWYgKHYgPT0gbnVsbCB8fCB2ID09PSBcInNlbGZcIikgcmV0dXJuIHNlbGY7XG5cdFx0aWYgKHYgPT09IFwicm9vdFwiKSByZXR1cm4gc2VsZi5vd25lckRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgPz8gc2VsZi5vd25lckRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcblx0XHRpZiAodHlwZW9mIHYgPT09IFwib2JqZWN0XCIgJiYgXCJ2YWx1ZVwiIGluIHYgJiYgISh2IGluc3RhbmNlb2YgRWxlbWVudCkpIHJldHVybiB2LnZhbHVlID8/IHNlbGY7XG5cdFx0cmV0dXJuIHY7XG5cdH1cblx0I2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWwpIHtcblx0XHRmb3IgKGxldCBub2RlID0gZWwucGFyZW50RWxlbWVudDsgbm9kZTsgbm9kZSA9IG5vZGUucGFyZW50RWxlbWVudCkge1xuXHRcdFx0Y29uc3QgcyA9IGdldENvbXB1dGVkU3R5bGUobm9kZSk7XG5cdFx0XHRpZiAoLyhhdXRvfHNjcm9sbHxvdmVybGF5KS8udGVzdChzLm92ZXJmbG93ICsgcy5vdmVyZmxvd1ggKyBzLm92ZXJmbG93WSkpIHJldHVybiBub2RlO1xuXHRcdH1cblx0XHRyZXR1cm4gZWwub3duZXJEb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50ID8/IGVsLm93bmVyRG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuXHR9XG5cdCNjcmVhdGVUaW1lbGluZShlbGVtZW50LCB0cmlnZ2VyKSB7XG5cdFx0Y29uc3Qgd2luID0gZWxlbWVudC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3ID8/IGdsb2JhbFRoaXM7XG5cdFx0aWYgKGlzU2Nyb2xsRHJpdmVuKHRyaWdnZXIpKSB7XG5cdFx0XHRjb25zdCBTY3JvbGxUaW1lbGluZUN0b3IgPSB3aW4uU2Nyb2xsVGltZWxpbmU7XG5cdFx0XHRpZiAodHlwZW9mIFNjcm9sbFRpbWVsaW5lQ3RvciAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gbnVsbDtcblx0XHRcdHJldHVybiBuZXcgU2Nyb2xsVGltZWxpbmVDdG9yKHtcblx0XHRcdFx0c291cmNlOiB0cmlnZ2VyLnNvdXJjZSA9PT0gXCJuZWFyZXN0XCIgfHwgdHJpZ2dlci5zb3VyY2UgPT0gbnVsbCA/IHRoaXMuI2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWxlbWVudCkgOiB0aGlzLiNyZXNvbHZlRWxlbWVudFJlZih0cmlnZ2VyLnNvdXJjZSwgZWxlbWVudCksXG5cdFx0XHRcdGF4aXM6IHRyaWdnZXIuYXhpcyA/PyBcImJsb2NrXCJcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRjb25zdCBWaWV3VGltZWxpbmVDdG9yID0gd2luLlZpZXdUaW1lbGluZTtcblx0XHRpZiAodHlwZW9mIFZpZXdUaW1lbGluZUN0b3IgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIG51bGw7XG5cdFx0cmV0dXJuIG5ldyBWaWV3VGltZWxpbmVDdG9yKHtcblx0XHRcdHN1YmplY3Q6IHRyaWdnZXIuc3ViamVjdCA/IHRoaXMuI3Jlc29sdmVFbGVtZW50UmVmKHRyaWdnZXIuc3ViamVjdCwgZWxlbWVudCkgOiBlbGVtZW50LFxuXHRcdFx0YXhpczogdHJpZ2dlci5heGlzID8/IFwiYmxvY2tcIixcblx0XHRcdGluc2V0OiB0cmlnZ2VyLmluc2V0XG5cdFx0fSk7XG5cdH1cblx0I3N0YXJ0VGltZWxpbmVEcml2ZW4oZWxlbWVudCwgYXR0YWNobWVudCwgcGxhbiwgdHJpZ2dlcikge1xuXHRcdGNvbnN0IHRpbWVsaW5lID0gdGhpcy4jY3JlYXRlVGltZWxpbmUoZWxlbWVudCwgdHJpZ2dlcik7XG5cdFx0aWYgKCF0aW1lbGluZSkgcmV0dXJuIHRoaXMuI3N0YXJ0VGltZWxpbmVGYWxsYmFjayhlbGVtZW50LCBhdHRhY2htZW50LCBwbGFuLCB0cmlnZ2VyKTtcblx0XHRjb25zdCB0aW1pbmcgPSB0aGlzLiNidWlsZFRpbWluZygpO1xuXHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwge1xuXHRcdFx0Li4udGltaW5nLFxuXHRcdFx0ZHVyYXRpb246IFwiYXV0b1wiLFxuXHRcdFx0ZGVsYXk6IDAsXG5cdFx0XHRlbmREZWxheTogMCxcblx0XHRcdGl0ZXJhdGlvbnM6IDEsXG5cdFx0XHRmaWxsOiB0aGlzLiNvcHRpb25zLmZpbGwgPz8gXCJib3RoXCIsXG5cdFx0XHR0aW1lbGluZVxuXHRcdH0pO1xuXHRcdGlmICh0cmlnZ2VyLnJhbmdlU3RhcnQpIGFuaW1hdGlvbi5yYW5nZVN0YXJ0ID0gdHJpZ2dlci5yYW5nZVN0YXJ0O1xuXHRcdGlmICh0cmlnZ2VyLnJhbmdlRW5kKSBhbmltYXRpb24ucmFuZ2VFbmQgPSB0cmlnZ2VyLnJhbmdlRW5kO1xuXHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uID0gYW5pbWF0aW9uO1xuXHRcdHJldHVybiAoKSA9PiBhbmltYXRpb24uY2FuY2VsKCk7XG5cdH1cblx0Y29uc3RydWN0b3Ioc3RlcHMsIG9wdGlvbnMgPSB7fSkge1xuXHRcdGlmICghQXJyYXkuaXNBcnJheShzdGVwcykgfHwgc3RlcHMubGVuZ3RoIDwgMikgdGhyb3cgbmV3IFR5cGVFcnJvcihcImFuaW1hdGFibGUoKSBleHBlY3RzIGF0IGxlYXN0IDIgc3RlcHNcIik7XG5cdFx0dGhpcy4jc3RlcHMgPSBzdGVwcztcblx0XHR0aGlzLiNvcHRpb25zID0gb3B0aW9ucztcblx0XHR0aGlzLiNjdXJyZW50ID0gdGhpcy4jcmVzb2x2ZVN0ZXAoc3RlcHNbMF0pO1xuXHR9XG5cdCNzdGFydFRpbWVsaW5lRmFsbGJhY2soZWxlbWVudCwgYXR0YWNobWVudCwgcGxhbiwgdHJpZ2dlcikge1xuXHRcdGNvbnN0IERVUkFUSU9OID0gMWU0O1xuXHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwge1xuXHRcdFx0Li4udGhpcy4jYnVpbGRUaW1pbmcoKSxcblx0XHRcdGR1cmF0aW9uOiBEVVJBVElPTixcblx0XHRcdGRlbGF5OiAwLFxuXHRcdFx0aXRlcmF0aW9uczogMSxcblx0XHRcdGZpbGw6IFwiYm90aFwiXG5cdFx0fSk7XG5cdFx0YW5pbWF0aW9uLnBhdXNlKCk7XG5cdFx0YXR0YWNobWVudC5hbmltYXRpb24gPSBhbmltYXRpb247XG5cdFx0Y29uc3Qgc2Nyb2xsZXIgPSBpc1Njcm9sbERyaXZlbih0cmlnZ2VyKSA/IHRyaWdnZXIuc291cmNlID09PSBcIm5lYXJlc3RcIiB8fCB0cmlnZ2VyLnNvdXJjZSA9PSBudWxsID8gdGhpcy4jZmluZE5lYXJlc3RTY3JvbGxlcihlbGVtZW50KSA6IHRoaXMuI3Jlc29sdmVFbGVtZW50UmVmKHRyaWdnZXIuc291cmNlLCBlbGVtZW50KSA6IHRoaXMuI2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWxlbWVudCk7XG5cdFx0bGV0IHJhZklkID0gMDtcblx0XHRjb25zdCBjb21wdXRlUHJvZ3Jlc3MgPSAoKSA9PiB7XG5cdFx0XHRpZiAoaXNWaWV3RHJpdmVuKHRyaWdnZXIpKSB7XG5cdFx0XHRcdGNvbnN0IHZwID0gc2Nyb2xsZXIgPT09IGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgPyB7XG5cdFx0XHRcdFx0dG9wOiAwLFxuXHRcdFx0XHRcdGhlaWdodDogaW5uZXJIZWlnaHRcblx0XHRcdFx0fSA6IHNjcm9sbGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXHRcdFx0XHRjb25zdCByZWN0ID0gZWxlbWVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcblx0XHRcdFx0Y29uc3QgdG90YWwgPSB2cC5oZWlnaHQgKyByZWN0LmhlaWdodDtcblx0XHRcdFx0cmV0dXJuIE1hdGgubWluKDEsIE1hdGgubWF4KDAsICh2cC50b3AgKyB2cC5oZWlnaHQgLSByZWN0LnRvcCkgLyB0b3RhbCkpO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgZWwgPSBzY3JvbGxlcjtcblx0XHRcdGNvbnN0IG1heCA9IGVsLnNjcm9sbEhlaWdodCAtIGVsLmNsaWVudEhlaWdodDtcblx0XHRcdHJldHVybiBtYXggPiAwID8gZWwuc2Nyb2xsVG9wIC8gbWF4IDogMDtcblx0XHR9O1xuXHRcdGNvbnN0IG9uU2Nyb2xsID0gKCkgPT4ge1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUocmFmSWQpO1xuXHRcdFx0cmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuXHRcdFx0XHRhbmltYXRpb24uY3VycmVudFRpbWUgPSBjb21wdXRlUHJvZ3Jlc3MoKSAqIERVUkFUSU9OO1xuXHRcdFx0fSk7XG5cdFx0fTtcblx0XHRjb25zdCBsaXN0ZW5UYXJnZXQgPSBzY3JvbGxlciA9PT0gZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCA/IHdpbmRvdyA6IHNjcm9sbGVyO1xuXHRcdGxpc3RlblRhcmdldC5hZGRFdmVudExpc3RlbmVyKFwic2Nyb2xsXCIsIG9uU2Nyb2xsLCB7IHBhc3NpdmU6IHRydWUgfSk7XG5cdFx0b25TY3JvbGwoKTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUocmFmSWQpO1xuXHRcdFx0bGlzdGVuVGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgb25TY3JvbGwpO1xuXHRcdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHRcdH07XG5cdH1cblx0Z2V0IHZhbHVlKCkge1xuXHRcdHJldHVybiB0aGlzLiNjdXJyZW50O1xuXHR9XG5cdHNldCB2YWx1ZShuZXh0KSB7XG5cdFx0dGhpcy4jY3VycmVudCA9IG5leHQ7XG5cdFx0Zm9yIChjb25zdCBjYiBvZiB0aGlzLiNzdWJzY3JpYmVycykgY2IobmV4dCk7XG5cdH1cblx0dmFsdWVPZigpIHtcblx0XHRyZXR1cm4gdGhpcy4jY3VycmVudDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRjb25zdCB2ID0gdGhpcy4jY3VycmVudDtcblx0XHRyZXR1cm4gdiA9PSBudWxsID8gXCJcIiA6IFN0cmluZyh2KTtcblx0fVxuXHRbU3ltYm9sLnRvUHJpbWl0aXZlXShoaW50KSB7XG5cdFx0aWYgKGhpbnQgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdGNvbnN0IG4gPSBOdW1iZXIodGhpcy4jY3VycmVudCk7XG5cdFx0XHRyZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pID8gbiA6IDA7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnRvU3RyaW5nKCk7XG5cdH1cblx0c3Vic2NyaWJlKGNiKSB7XG5cdFx0dGhpcy4jc3Vic2NyaWJlcnMuYWRkKGNiKTtcblx0XHRyZXR1cm4gKCkgPT4gdGhpcy4jc3Vic2NyaWJlcnMuZGVsZXRlKGNiKTtcblx0fVxuXHRnZXQgb3B0aW9ucygpIHtcblx0XHRyZXR1cm4gdGhpcy4jb3B0aW9ucztcblx0fVxuXHRnZXQgc3RlcHMoKSB7XG5cdFx0cmV0dXJuIHRoaXMuI3N0ZXBzO1xuXHR9XG5cdCNyZXNvbHZlU3RlcChzdGVwKSB7XG5cdFx0aWYgKHN0ZXAgIT0gbnVsbCAmJiB0eXBlb2Ygc3RlcCA9PT0gXCJvYmplY3RcIiAmJiBcInZhbHVlXCIgaW4gc3RlcCkgcmV0dXJuIHN0ZXAudmFsdWU7XG5cdFx0cmV0dXJuIHN0ZXA7XG5cdH1cblx0I2J1aWxkS2V5ZnJhbWVzKHBsYW4pIHtcblx0XHRjb25zdCBzdGVwcyA9IHRoaXMuI3N0ZXBzLm1hcCgocykgPT4gdGhpcy4jcmVzb2x2ZVN0ZXAocykpO1xuXHRcdGNvbnN0IGNvdW50ID0gc3RlcHMubGVuZ3RoO1xuXHRcdGNvbnN0IG9mZnNldHMgPSB0aGlzLiNvcHRpb25zLm9mZnNldHM7XG5cdFx0Y29uc3QgZWFzaW5nID0gdGhpcy4jb3B0aW9ucy5lYXNpbmc7XG5cdFx0cmV0dXJuIHN0ZXBzLm1hcCgocmF3LCBpKSA9PiB7XG5cdFx0XHRjb25zdCBmcmFtZSA9IHsgb2Zmc2V0OiBvZmZzZXRzPy5baV0gPz8gKGNvdW50ID4gMSA/IGkgLyAoY291bnQgLSAxKSA6IDApIH07XG5cdFx0XHRpZiAoQXJyYXkuaXNBcnJheShlYXNpbmcpKSB7XG5cdFx0XHRcdGlmIChlYXNpbmdbaV0pIGZyYW1lLmVhc2luZyA9IGVhc2luZ1tpXTtcblx0XHRcdH1cblx0XHRcdGxldCB2YWx1ZSA9IHJhdztcblx0XHRcdGlmIChwbGFuLm1vZGUgPT09IFwicHJvcGVydHlcIiAmJiBwbGFuLnVuaXQgIT0gbnVsbCAmJiB0eXBlb2YgcmF3ID09PSBcIm51bWJlclwiKSB2YWx1ZSA9IGAke3Jhd30ke3BsYW4udW5pdH1gO1xuXHRcdFx0aWYgKHBsYW4ubW9kZSA9PT0gXCJjdXN0b20tcHJvcGVydHlcIiAmJiB0eXBlb2YgcmF3ICE9PSBcInN0cmluZ1wiKSB2YWx1ZSA9IFN0cmluZyhyYXcpO1xuXHRcdFx0ZnJhbWVbcGxhbi50YXJnZXRdID0gdmFsdWU7XG5cdFx0XHRyZXR1cm4gZnJhbWU7XG5cdFx0fSk7XG5cdH1cblx0I2J1aWxkVGltaW5nKCkge1xuXHRcdGNvbnN0IG8gPSB0aGlzLiNvcHRpb25zO1xuXHRcdHJldHVybiB7XG5cdFx0XHRkdXJhdGlvbjogcGFyc2VUaW1lKG8uZHVyYXRpb24sIDMwMCksXG5cdFx0XHRkZWxheTogcGFyc2VUaW1lKG8uZGVsYXksIDApLFxuXHRcdFx0ZW5kRGVsYXk6IG8uZW5kRGVsYXkgPz8gMCxcblx0XHRcdGl0ZXJhdGlvbnM6IG5vcm1hbGl6ZUl0ZXJhdGlvbnMoby5pdGVyYXRpb25zKSxcblx0XHRcdGRpcmVjdGlvbjogby5kaXJlY3Rpb24gPz8gXCJub3JtYWxcIixcblx0XHRcdGZpbGw6IG8uZmlsbCA/PyBcImJvdGhcIixcblx0XHRcdGNvbXBvc2l0ZTogby5jb21wb3NpdGUsXG5cdFx0XHRlYXNpbmc6IEFycmF5LmlzQXJyYXkoby5lYXNpbmcpID8gXCJsaW5lYXJcIiA6IG8uZWFzaW5nID8/IFwibGluZWFyXCJcblx0XHR9O1xuXHR9XG5cdGF0dGFjaChlbGVtZW50LCBwbGFuKSB7XG5cdFx0Y29uc3QgYXR0YWNobWVudCA9IHtcblx0XHRcdGVsZW1lbnQsXG5cdFx0XHRhbmltYXRpb246IG51bGwsXG5cdFx0XHRjbGVhbnVwOiAoKSA9PiB7fVxuXHRcdH07XG5cdFx0Y29uc3QgdHJpZ2dlciA9IHRoaXMuI29wdGlvbnMudHJpZ2dlciA/PyBcIm1vdW50XCI7XG5cdFx0bGV0IGlubmVyO1xuXHRcdGlmIChpc1Njcm9sbERyaXZlbih0cmlnZ2VyKSB8fCBpc1ZpZXdEcml2ZW4odHJpZ2dlcikpIGlubmVyID0gdGhpcy4jc3RhcnRUaW1lbGluZURyaXZlbihlbGVtZW50LCBhdHRhY2htZW50LCBwbGFuLCB0cmlnZ2VyKTtcblx0XHRlbHNlIHtcblx0XHRcdGNvbnN0IHN0YXJ0ID0gKCkgPT4ge1xuXHRcdFx0XHRhdHRhY2htZW50LmFuaW1hdGlvbj8uY2FuY2VsKCk7XG5cdFx0XHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwgdGhpcy4jYnVpbGRUaW1pbmcoKSk7XG5cdFx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uID0gYW5pbWF0aW9uO1xuXHRcdFx0XHR0aGlzLiN0cmFja1Byb2dyZXNzKGFuaW1hdGlvbiwgcGxhbik7XG5cdFx0XHRcdHJldHVybiBhbmltYXRpb247XG5cdFx0XHR9O1xuXHRcdFx0aW5uZXIgPSB0aGlzLiN3aXJlVHJpZ2dlcihlbGVtZW50LCBhdHRhY2htZW50LCBzdGFydCk7XG5cdFx0fVxuXHRcdHRoaXMuI2F0dGFjaG1lbnRzLmFkZChhdHRhY2htZW50KTtcblx0XHRhdHRhY2htZW50LmNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRpbm5lcigpO1xuXHRcdFx0dGhpcy4jYXR0YWNobWVudHMuZGVsZXRlKGF0dGFjaG1lbnQpO1xuXHRcdH07XG5cdFx0cmV0dXJuIGF0dGFjaG1lbnQuY2xlYW51cDtcblx0fVxuXHQjdHJhY2tQcm9ncmVzcyhhbmltYXRpb24sIHBsYW4pIHtcblx0XHRhbmltYXRpb24uZmluaXNoZWQudGhlbigoKSA9PiB7XG5cdFx0XHRjb25zdCBsYXN0ID0gdGhpcy4jcmVzb2x2ZVN0ZXAodGhpcy4jc3RlcHNbdGhpcy4jc3RlcHMubGVuZ3RoIC0gMV0pO1xuXHRcdFx0dGhpcy52YWx1ZSA9IGxhc3Q7XG5cdFx0fSkuY2F0Y2goKCkgPT4ge30pO1xuXHR9XG5cdCN3aXJlVHJpZ2dlcihlbGVtZW50LCBhdHRhY2htZW50LCBzdGFydCkge1xuXHRcdGNvbnN0IHRyaWdnZXIgPSB0aGlzLiNvcHRpb25zLnRyaWdnZXIgPz8gXCJtb3VudFwiO1xuXHRcdGNvbnN0IHJldmVyc2VPbkV4aXQgPSB0aGlzLiNvcHRpb25zLnJldmVyc2VPbkV4aXQgPz8gdHJ1ZTtcblx0XHRjb25zdCBwbGF5Rm9yd2FyZCA9ICgpID0+IHtcblx0XHRcdGlmICghYXR0YWNobWVudC5hbmltYXRpb24gfHwgYXR0YWNobWVudC5hbmltYXRpb24ucGxheVN0YXRlID09PSBcImlkbGVcIikgc3RhcnQoKTtcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRhdHRhY2htZW50LmFuaW1hdGlvbi5wbGF5YmFja1JhdGUgPSBNYXRoLmFicyhhdHRhY2htZW50LmFuaW1hdGlvbi5wbGF5YmFja1JhdGUgfHwgMSk7XG5cdFx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uLnBsYXkoKTtcblx0XHRcdH1cblx0XHR9O1xuXHRcdGNvbnN0IHBsYXlCYWNrd2FyZCA9ICgpID0+IHtcblx0XHRcdGlmICghYXR0YWNobWVudC5hbmltYXRpb24pIHJldHVybjtcblx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uLnJldmVyc2UoKTtcblx0XHR9O1xuXHRcdGlmICh0cmlnZ2VyID09PSBcIm1vdW50XCIpIHtcblx0XHRcdHN0YXJ0KCk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge307XG5cdFx0fVxuXHRcdGlmICh0cmlnZ2VyID09PSBcIm1hbnVhbFwiKSByZXR1cm4gKCkgPT4ge307XG5cdFx0aWYgKHRyaWdnZXIgPT09IFwiaG92ZXJcIiB8fCB0cmlnZ2VyID09PSBcImZvY3VzXCIpIHtcblx0XHRcdGNvbnN0IGVudGVyID0gdHJpZ2dlciA9PT0gXCJob3ZlclwiID8gXCJwb2ludGVyZW50ZXJcIiA6IFwiZm9jdXNpblwiO1xuXHRcdFx0Y29uc3QgbGVhdmUgPSB0cmlnZ2VyID09PSBcImhvdmVyXCIgPyBcInBvaW50ZXJsZWF2ZVwiIDogXCJmb2N1c291dFwiO1xuXHRcdFx0Y29uc3Qgb25FbnRlciA9ICgpID0+IHBsYXlGb3J3YXJkKCk7XG5cdFx0XHRjb25zdCBvbkxlYXZlID0gKCkgPT4ge1xuXHRcdFx0XHRpZiAocmV2ZXJzZU9uRXhpdCkgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9O1xuXHRcdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGVudGVyLCBvbkVudGVyKTtcblx0XHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihsZWF2ZSwgb25MZWF2ZSk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoZW50ZXIsIG9uRW50ZXIpO1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIobGVhdmUsIG9uTGVhdmUpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0aWYgKHRyaWdnZXIgPT09IFwiY2xpY2tcIikge1xuXHRcdFx0bGV0IGZvcndhcmQgPSB0cnVlO1xuXHRcdFx0Y29uc3Qgb25DbGljayA9ICgpID0+IHtcblx0XHRcdFx0Zm9yd2FyZCA/IHBsYXlGb3J3YXJkKCkgOiBwbGF5QmFja3dhcmQoKTtcblx0XHRcdFx0Zm9yd2FyZCA9ICFmb3J3YXJkO1xuXHRcdFx0fTtcblx0XHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIG9uQ2xpY2spO1xuXHRcdFx0cmV0dXJuICgpID0+IGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIG9uQ2xpY2spO1xuXHRcdH1cblx0XHRpZiAodHJpZ2dlciA9PT0gXCJ2aXNpYmxlXCIpIHtcblx0XHRcdGlmICh0eXBlb2YgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgIT09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRzdGFydCgpO1xuXHRcdFx0XHRyZXR1cm4gKCkgPT4ge307XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIGlmIChlbnRyeS5pc0ludGVyc2VjdGluZykgcGxheUZvcndhcmQoKTtcblx0XHRcdFx0ZWxzZSBpZiAocmV2ZXJzZU9uRXhpdCAmJiBhdHRhY2htZW50LmFuaW1hdGlvbikgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9LCB0aGlzLiNvcHRpb25zLmludGVyc2VjdGlvbik7XG5cdFx0XHRvYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQpO1xuXHRcdFx0cmV0dXJuICgpID0+IG9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcblx0XHR9XG5cdFx0aWYgKHRyaWdnZXIgIT0gbnVsbCAmJiB0eXBlb2YgdHJpZ2dlciA9PT0gXCJvYmplY3RcIiAmJiBcInZhbHVlXCIgaW4gdHJpZ2dlcikge1xuXHRcdFx0Y29uc3QgYXBwbHkgPSAodikgPT4gdiA/IHBsYXlGb3J3YXJkKCkgOiBwbGF5QmFja3dhcmQoKTtcblx0XHRcdGFwcGx5KHRyaWdnZXIudmFsdWUpO1xuXHRcdFx0Y29uc3QgdW5zdWJzY3JpYmUgPSB0eXBlb2YgdHJpZ2dlci5zdWJzY3JpYmUgPT09IFwiZnVuY3Rpb25cIiA/IHRyaWdnZXIuc3Vic2NyaWJlKGFwcGx5KSA6IG51bGw7XG5cdFx0XHRyZXR1cm4gKCkgPT4gdW5zdWJzY3JpYmU/LigpO1xuXHRcdH1cblx0XHRpZiAodHJpZ2dlciA9PT0gXCJzaG93XCIgfHwgdHJpZ2dlciA9PT0gXCJoaWRlXCIgfHwgdHJpZ2dlciA9PT0gXCJyZW1vdmVcIikge1xuXHRcdFx0Y29uc3QgZXZlbnROYW1lID0gdHJpZ2dlciA9PT0gXCJzaG93XCIgPyBcInUyLWJlZm9yZS1zaG93XCIgOiB0cmlnZ2VyID09PSBcImhpZGVcIiA/IFwidTItYmVmb3JlLWhpZGVcIiA6IFwidTItYmVmb3JlLXJlbW92ZVwiO1xuXHRcdFx0Y29uc3QgYXR0ciA9IHRyaWdnZXIgPT09IFwicmVtb3ZlXCIgPyBcImRhdGEtcmVtb3ZpbmdcIiA6IFwiZGF0YS1oaWRkZW5cIjtcblx0XHRcdGNvbnN0IHdhbnRQcmVzZW50ID0gdHJpZ2dlciAhPT0gXCJzaG93XCI7XG5cdFx0XHRjb25zdCBvbkV2ZW50ID0gKGV2KSA9PiB7XG5cdFx0XHRcdGlmIChldi5kZWZhdWx0UHJldmVudGVkKSByZXR1cm47XG5cdFx0XHRcdHBsYXlGb3J3YXJkKCk7XG5cdFx0XHR9O1xuXHRcdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgb25FdmVudCk7XG5cdFx0XHRjb25zdCBtbyA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcblx0XHRcdFx0aWYgKGVsZW1lbnQuaGFzQXR0cmlidXRlKGF0dHIpID09PSB3YW50UHJlc2VudCkgcGxheUZvcndhcmQoKTtcblx0XHRcdFx0ZWxzZSBpZiAocmV2ZXJzZU9uRXhpdCAmJiBhdHRhY2htZW50LmFuaW1hdGlvbikgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9KTtcblx0XHRcdG1vLm9ic2VydmUoZWxlbWVudCwge1xuXHRcdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0XHRhdHRyaWJ1dGVGaWx0ZXI6IFthdHRyXVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnROYW1lLCBvbkV2ZW50KTtcblx0XHRcdFx0bW8uZGlzY29ubmVjdCgpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0cmV0dXJuICgpID0+IHt9O1xuXHR9XG5cdCNlYWNoKGZuKSB7XG5cdFx0Zm9yIChjb25zdCBhdCBvZiB0aGlzLiNhdHRhY2htZW50cykgaWYgKGF0LmFuaW1hdGlvbikgZm4oYXQuYW5pbWF0aW9uKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fVxuXHRwbGF5KCkge1xuXHRcdHJldHVybiB0aGlzLiNlYWNoKChhKSA9PiBhLnBsYXkoKSk7XG5cdH1cblx0cGF1c2UoKSB7XG5cdFx0cmV0dXJuIHRoaXMuI2VhY2goKGEpID0+IGEucGF1c2UoKSk7XG5cdH1cblx0cmV2ZXJzZSgpIHtcblx0XHRyZXR1cm4gdGhpcy4jZWFjaCgoYSkgPT4gYS5yZXZlcnNlKCkpO1xuXHR9XG5cdGNhbmNlbCgpIHtcblx0XHRyZXR1cm4gdGhpcy4jZWFjaCgoYSkgPT4gYS5jYW5jZWwoKSk7XG5cdH1cblx0ZmluaXNoKCkge1xuXHRcdHJldHVybiB0aGlzLiNlYWNoKChhKSA9PiBhLmZpbmlzaCgpKTtcblx0fVxuXHRzZXQgcGxheWJhY2tSYXRlKHJhdGUpIHtcblx0XHR0aGlzLiNlYWNoKChhKSA9PiB7XG5cdFx0XHRhLnBsYXliYWNrUmF0ZSA9IHJhdGU7XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGZpbmlzaGVkKCkge1xuXHRcdGNvbnN0IGxpc3QgPSBbXTtcblx0XHR0aGlzLiNlYWNoKChhKSA9PiBsaXN0LnB1c2goYS5maW5pc2hlZC5jYXRjaCgoKSA9PiB7fSkpKTtcblx0XHRyZXR1cm4gUHJvbWlzZS5hbGwobGlzdCkudGhlbigoKSA9PiB7fSk7XG5cdH1cbn07XG52YXIgYW5pbWF0YWJsZSA9IChzdGVwcywgb3B0aW9ucykgPT4gbmV3IEFuaW1hdGFibGVWYWx1ZShzdGVwcywgb3B0aW9ucyk7XG52YXIgaXNBbmltYXRhYmxlVmFsdWUgPSAodmFsdWUpID0+IHZhbHVlICE9IG51bGwgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIHZhbHVlW0FOSU1BVEFCTEVfQlJBTkRdID09PSB0cnVlO1xuXG4vLyBzcmMvU3R5bGVzLnRzXG52YXIgc3R5bGVUZW1wbGF0ZUlkID0gMDtcbnZhciByZWFkUmVhY3RpdmVOdW1iZXIgPSAoc2xvdCkgPT4ge1xuXHRjb25zdCBjdXJyZW50ID0gc2xvdC52YWx1ZT8udmFsdWU7XG5cdGNvbnN0IG51bWJlciA9IHR5cGVvZiBjdXJyZW50ID09PSBcIm51bWJlclwiID8gY3VycmVudCA6IE51bWJlcihjdXJyZW50KTtcblx0aWYgKCFOdW1iZXIuaXNGaW5pdGUobnVtYmVyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgUmVhY3RpdmUgQ1NTIHZhbHVlIFwiJHtTdHJpbmcoY3VycmVudCl9XCIgaXMgbm90IGZpbml0ZWApO1xuXHRyZXR1cm4gbnVtYmVyO1xufTtcbnZhciBnZXRSZWFjdGl2ZUluaXRpYWxOdW1iZXIgPSAodmFsdWUpID0+IHtcblx0Y29uc3QgbnVtYmVyID0gTnVtYmVyKHZhbHVlPy52YWx1ZSk7XG5cdHJldHVybiBOdW1iZXIuaXNGaW5pdGUobnVtYmVyKSA/IG51bWJlciA6IDA7XG59O1xudmFyIHJlcGxhY2VUeXBlZE1hcmtlcnMgPSAoY3NzVmFsdWUsIHNsb3RzKSA9PiB7XG5cdGxldCByZXN1bHQgPSBjc3NWYWx1ZTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHNsb3RzKSByZXN1bHQgPSByZXN1bHQucmVwbGFjZShuZXcgUmVnRXhwKGB2YXJcXFxcKFxcXFxzKiR7ZXNjYXBlUmVnRXhwKHNsb3QubWFya2VyKX1cXFxccypcXFxcKWAsIFwiZ1wiKSwgU3RyaW5nKHNsb3QudmFsdWUpKTtcblx0cmV0dXJuIHJlc3VsdDtcbn07XG52YXIgaXNEaXJlY3RTbG90VmFsdWUgPSAoY3NzVmFsdWUsIG1hcmtlcikgPT4ge1xuXHRjb25zdCBlc2NhcGVkTWFya2VyID0gZXNjYXBlUmVnRXhwKG1hcmtlcik7XG5cdHJldHVybiBuZXcgUmVnRXhwKGBedmFyXFxcXChcXFxccyoke2VzY2FwZWRNYXJrZXJ9XFxcXHMqXFxcXCkkYCkudGVzdChjc3NWYWx1ZS50cmltKCkpO1xufTtcbnZhciBzZXJpYWxpemVBbmltYXRhYmxlQ3NzVmFsdWUgPSAocmF3LCB1bml0KSA9PiB7XG5cdGxldCB2YWx1ZSA9IHJhdztcblx0aWYgKHZhbHVlICE9IG51bGwgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIFwidmFsdWVcIiBpbiB2YWx1ZSAmJiAhKHZhbHVlIGluc3RhbmNlb2YgRWxlbWVudCkpIHZhbHVlID0gdmFsdWUudmFsdWU7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IHZhbHVlID09PSBcIlwiKSByZXR1cm4gdW5pdCA/IGAwJHt1bml0fWAgOiBcIjBcIjtcblx0aWYgKHVuaXQgIT0gbnVsbCAmJiB0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIpIHJldHVybiBgJHt2YWx1ZX0ke3VuaXR9YDtcblx0cmV0dXJuIFN0cmluZyh2YWx1ZSk7XG59O1xudmFyIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0ID0gKGNzc1ZhbHVlLCBtYXJrZXIsIHVuaXQpID0+IHtcblx0aWYgKCF1bml0KSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IGVzY2FwZWRNYXJrZXIgPSBlc2NhcGVSZWdFeHAobWFya2VyKTtcblx0Y29uc3QgZXNjYXBlZFVuaXQgPSBlc2NhcGVSZWdFeHAodW5pdCk7XG5cdHJldHVybiBuZXcgUmVnRXhwKGBeY2FsY1xcXFwoXFxcXHMqdmFyXFxcXChcXFxccyoke2VzY2FwZWRNYXJrZXJ9XFxcXHMqXFxcXClcXFxccypcXFxcKlxcXFxzKjEke2VzY2FwZWRVbml0fVxcXFxzKlxcXFwpJGAsIFwiaVwiKS50ZXN0KGNzc1ZhbHVlLnRyaW0oKSk7XG59O1xudmFyIHNldFBhcnNlZFR5cGVkVmFsdWUgPSAoc3R5bGVNYXAsIENTU1N0eWxlVmFsdWVDdG9yLCBwcm9wZXJ0eSwgY3NzVmFsdWUpID0+IHtcblx0aWYgKHR5cGVvZiBDU1NTdHlsZVZhbHVlQ3Rvcj8ucGFyc2VBbGwgPT09IFwiZnVuY3Rpb25cIikge1xuXHRcdGNvbnN0IHZhbHVlcyA9IENTU1N0eWxlVmFsdWVDdG9yLnBhcnNlQWxsKHByb3BlcnR5LCBjc3NWYWx1ZSk7XG5cdFx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCAuLi52YWx1ZXMpO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAodHlwZW9mIENTU1N0eWxlVmFsdWVDdG9yPy5wYXJzZSA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCBDU1NTdHlsZVZhbHVlQ3Rvci5wYXJzZShwcm9wZXJ0eSwgY3NzVmFsdWUpKTtcblx0XHRyZXR1cm47XG5cdH1cblx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCBjc3NWYWx1ZSk7XG59O1xudmFyIHRva2VuaXplTnVtZXJpY0NTUyA9IChzb3VyY2UpID0+IHtcblx0Y29uc3QgdG9rZW5zID0gW107XG5cdGxldCBjdXJzb3IgPSAwO1xuXHR3aGlsZSAoY3Vyc29yIDwgc291cmNlLmxlbmd0aCkge1xuXHRcdGNvbnN0IHJlc3QgPSBzb3VyY2Uuc2xpY2UoY3Vyc29yKTtcblx0XHRjb25zdCB3aGl0ZXNwYWNlID0gL15cXHMrLy5leGVjKHJlc3QpO1xuXHRcdGlmICh3aGl0ZXNwYWNlKSB7XG5cdFx0XHRjdXJzb3IgKz0gd2hpdGVzcGFjZVswXS5sZW5ndGg7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgdmFyaWFibGUgPSAvXnZhclxcKFxccyooLS1bYS16QS1aMC05Xy1dKylcXHMqXFwpLy5leGVjKHJlc3QpO1xuXHRcdGlmICh2YXJpYWJsZSkge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcInZhcmlhYmxlXCIsXG5cdFx0XHRcdG1hcmtlcjogdmFyaWFibGVbMV1cblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yICs9IHZhcmlhYmxlWzBdLmxlbmd0aDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBudW1iZXIgPSAvXig/OlxcZCpcXC5cXGQrfFxcZCtcXC4/XFxkKikoPzpbZUVdWystXT9cXGQrKT8vLmV4ZWMocmVzdCk7XG5cdFx0aWYgKG51bWJlcikge1xuXHRcdFx0Y3Vyc29yICs9IG51bWJlclswXS5sZW5ndGg7XG5cdFx0XHRjb25zdCB1bml0TWF0Y2ggPSAvXiglfFthLXpBLVpdKykvLmV4ZWMoc291cmNlLnNsaWNlKGN1cnNvcikpO1xuXHRcdFx0Y29uc3QgdW5pdCA9IHVuaXRNYXRjaD8uWzBdID8/IG51bGw7XG5cdFx0XHRpZiAodW5pdE1hdGNoKSBjdXJzb3IgKz0gdW5pdE1hdGNoWzBdLmxlbmd0aDtcblx0XHRcdHRva2Vucy5wdXNoKHtcblx0XHRcdFx0a2luZDogXCJudW1iZXJcIixcblx0XHRcdFx0dmFsdWU6IE51bWJlcihudW1iZXJbMF0pLFxuXHRcdFx0XHR1bml0OiB1bml0ID09IG51bGwgPyBudWxsIDogdW5pdC50b0xvd2VyQ2FzZSgpXG5cdFx0XHR9KTtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBpZGVudGlmaWVyID0gL15bYS16QS1aX11bYS16QS1aMC05Xy1dKi8uZXhlYyhyZXN0KTtcblx0XHRpZiAoaWRlbnRpZmllcikge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcImlkZW50aWZpZXJcIixcblx0XHRcdFx0dmFsdWU6IGlkZW50aWZpZXJbMF0udG9Mb3dlckNhc2UoKVxuXHRcdFx0fSk7XG5cdFx0XHRjdXJzb3IgKz0gaWRlbnRpZmllclswXS5sZW5ndGg7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3Qgc3ltYm9sID0gcmVzdFswXTtcblx0XHRpZiAoc3ltYm9sID09PSBcIitcIiB8fCBzeW1ib2wgPT09IFwiLVwiIHx8IHN5bWJvbCA9PT0gXCIqXCIgfHwgc3ltYm9sID09PSBcIi9cIiB8fCBzeW1ib2wgPT09IFwiKFwiIHx8IHN5bWJvbCA9PT0gXCIpXCIgfHwgc3ltYm9sID09PSBcIixcIikge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcInN5bWJvbFwiLFxuXHRcdFx0XHR2YWx1ZTogc3ltYm9sXG5cdFx0XHR9KTtcblx0XHRcdGN1cnNvcisrO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgVHlwZWQgT00gbnVtZXJpYyB0b2tlbiBuZWFyIFwiJHtyZXN0fVwiYCk7XG5cdH1cblx0cmV0dXJuIHRva2Vucztcbn07XG52YXIgTnVtZXJpY1R5cGVkT01QYXJzZXIgPSBjbGFzcyB7XG5cdHRva2Vucztcblx0d2luO1xuXHRyZWFjdGl2ZUJ5TWFya2VyO1xuXHR0eXBlZEJ5TWFya2VyO1xuXHRpbmRleCA9IDA7XG5cdGxlYXZlcyA9IFtdO1xuXHRjb25zdHJ1Y3Rvcih0b2tlbnMsIHdpbiwgcmVhY3RpdmVCeU1hcmtlciwgdHlwZWRCeU1hcmtlcikge1xuXHRcdHRoaXMudG9rZW5zID0gdG9rZW5zO1xuXHRcdHRoaXMud2luID0gd2luO1xuXHRcdHRoaXMucmVhY3RpdmVCeU1hcmtlciA9IHJlYWN0aXZlQnlNYXJrZXI7XG5cdFx0dGhpcy50eXBlZEJ5TWFya2VyID0gdHlwZWRCeU1hcmtlcjtcblx0fVxuXHRwYXJzZSgpIHtcblx0XHRjb25zdCByb290ID0gdGhpcy5wYXJzZVN1bSgpO1xuXHRcdGlmICh0aGlzLmluZGV4ICE9PSB0aGlzLnRva2Vucy5sZW5ndGgpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgdHJhaWxpbmcgVHlwZWQgT00gZXhwcmVzc2lvblwiKTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0cm9vdCxcblx0XHRcdGxlYXZlczogdGhpcy5sZWF2ZXNcblx0XHR9O1xuXHR9XG5cdGN1cnJlbnQoKSB7XG5cdFx0cmV0dXJuIHRoaXMudG9rZW5zW3RoaXMuaW5kZXhdO1xuXHR9XG5cdGNvbnN1bWUoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLnRva2Vuc1t0aGlzLmluZGV4XTtcblx0XHRpZiAoIXRva2VuKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBUeXBlZCBPTSBleHByZXNzaW9uXCIpO1xuXHRcdHRoaXMuaW5kZXgrKztcblx0XHRyZXR1cm4gdG9rZW47XG5cdH1cblx0Y29uc3VtZVN5bWJvbChzeW1ib2wpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kICE9PSBcInN5bWJvbFwiIHx8IHRva2VuLnZhbHVlICE9PSBzeW1ib2wpIHRocm93IG5ldyBTeW50YXhFcnJvcihgRXhwZWN0ZWQgXCIke3N5bWJvbH1cImApO1xuXHR9XG5cdG1hdGNoZXNTeW1ib2woc3ltYm9sKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLmN1cnJlbnQoKTtcblx0XHRyZXR1cm4gdG9rZW4/LmtpbmQgPT09IFwic3ltYm9sXCIgJiYgdG9rZW4udmFsdWUgPT09IHN5bWJvbDtcblx0fVxuXHRjcmVhdGVNYXRoKG5hbWUsIC4uLnZhbHVlcykge1xuXHRcdGNvbnN0IENvbnN0cnVjdG9yID0gZ2V0V2luZG93Q29uc3RydWN0b3IodGhpcy53aW4sIG5hbWUpO1xuXHRcdGlmICh0eXBlb2YgQ29uc3RydWN0b3IgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihgJHtuYW1lfSBpcyBub3Qgc3VwcG9ydGVkYCk7XG5cdFx0cmV0dXJuIG5ldyBDb25zdHJ1Y3RvciguLi52YWx1ZXMpO1xuXHR9XG5cdHBhcnNlU3VtKCkge1xuXHRcdGxldCB2YWx1ZSA9IHRoaXMucGFyc2VQcm9kdWN0KCk7XG5cdFx0d2hpbGUgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikgfHwgdGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0Y29uc3Qgb3BlcmF0b3IgPSB0aGlzLmNvbnN1bWUoKTtcblx0XHRcdGNvbnN0IHJpZ2h0ID0gdGhpcy5wYXJzZVByb2R1Y3QoKTtcblx0XHRcdGlmIChvcGVyYXRvci5raW5kICE9PSBcInN5bWJvbFwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHN1bSBvcGVyYXRvclwiKTtcblx0XHRcdGlmIChvcGVyYXRvci52YWx1ZSA9PT0gXCIrXCIpIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFN1bVwiLCB2YWx1ZSwgcmlnaHQpO1xuXHRcdFx0ZWxzZSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhTdW1cIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhOZWdhdGVcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlUHJvZHVjdCgpIHtcblx0XHRsZXQgdmFsdWUgPSB0aGlzLnBhcnNlVW5hcnkoKTtcblx0XHR3aGlsZSAodGhpcy5tYXRjaGVzU3ltYm9sKFwiKlwiKSB8fCB0aGlzLm1hdGNoZXNTeW1ib2woXCIvXCIpKSB7XG5cdFx0XHRjb25zdCBvcGVyYXRvciA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0Y29uc3QgcmlnaHQgPSB0aGlzLnBhcnNlVW5hcnkoKTtcblx0XHRcdGlmIChvcGVyYXRvci5raW5kICE9PSBcInN5bWJvbFwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHByb2R1Y3Qgb3BlcmF0b3JcIik7XG5cdFx0XHRpZiAob3BlcmF0b3IudmFsdWUgPT09IFwiKlwiKSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhQcm9kdWN0XCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFByb2R1Y3RcIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhJbnZlcnRcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlVW5hcnkoKSB7XG5cdFx0aWYgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikpIHtcblx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdH1cblx0XHRpZiAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCB0aGlzLnBhcnNlVW5hcnkoKSk7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnBhcnNlUHJpbWFyeSgpO1xuXHR9XG5cdHBhcnNlUHJpbWFyeSgpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcIm51bWJlclwiKSByZXR1cm4gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHRva2VuLnVuaXQgPz8gXCJudW1iZXJcIiwgdG9rZW4udmFsdWUpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcInZhcmlhYmxlXCIpIHtcblx0XHRcdGNvbnN0IHJlYWN0aXZlID0gdGhpcy5yZWFjdGl2ZUJ5TWFya2VyLmdldCh0b2tlbi5tYXJrZXIpO1xuXHRcdFx0aWYgKHJlYWN0aXZlKSB7XG5cdFx0XHRcdGlmICh0aGlzLm1hdGNoZXNTeW1ib2woXCIqXCIpKSB7XG5cdFx0XHRcdFx0Y29uc3QgY2hlY2twb2ludCA9IHRoaXMuaW5kZXg7XG5cdFx0XHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRcdFx0Y29uc3QgcmhzID0gdGhpcy5jdXJyZW50KCk7XG5cdFx0XHRcdFx0aWYgKHJocz8ua2luZCA9PT0gXCJudW1iZXJcIiAmJiByaHMudmFsdWUgPT09IDEgJiYgdHlwZW9mIHJocy51bml0ID09PSBcInN0cmluZ1wiICYmICghcmVhY3RpdmUubXVsdGlwbGllZEJ5VW5pdCB8fCByZWFjdGl2ZS5tdWx0aXBsaWVkQnlVbml0ID09PSByaHMudW5pdC50b0xvd2VyQ2FzZSgpKSkge1xuXHRcdFx0XHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRcdFx0XHRjb25zdCBsZWFmID0gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHJocy51bml0LnRvTG93ZXJDYXNlKCksIHJlYWRSZWFjdGl2ZU51bWJlcihyZWFjdGl2ZSkpO1xuXHRcdFx0XHRcdFx0dGhpcy5sZWF2ZXMucHVzaCh7XG5cdFx0XHRcdFx0XHRcdHNsb3Q6IHJlYWN0aXZlLFxuXHRcdFx0XHRcdFx0XHR2YWx1ZTogbGVhZlxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gbGVhZjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dGhpcy5pbmRleCA9IGNoZWNrcG9pbnQ7XG5cdFx0XHRcdH1cblx0XHRcdFx0Y29uc3QgbGVhZiA9IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHRoaXMud2luLCBcIm51bWJlclwiLCByZWFkUmVhY3RpdmVOdW1iZXIocmVhY3RpdmUpKTtcblx0XHRcdFx0dGhpcy5sZWF2ZXMucHVzaCh7XG5cdFx0XHRcdFx0c2xvdDogcmVhY3RpdmUsXG5cdFx0XHRcdFx0dmFsdWU6IGxlYWZcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHJldHVybiBsZWFmO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgdHlwZWQgPSB0aGlzLnR5cGVkQnlNYXJrZXIuZ2V0KHRva2VuLm1hcmtlcik7XG5cdFx0XHRpZiAodHlwZWQpIHJldHVybiB0eXBlZC52YWx1ZTtcblx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5rbm93biBzdHlsZSBzbG90IFwiJHt0b2tlbi5tYXJrZXJ9XCJgKTtcblx0XHR9XG5cdFx0aWYgKHRva2VuLmtpbmQgPT09IFwic3ltYm9sXCIgJiYgdG9rZW4udmFsdWUgPT09IFwiKFwiKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHRoaXMucGFyc2VTdW0oKTtcblx0XHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIilcIik7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHRcdGlmICh0b2tlbi5raW5kID09PSBcImlkZW50aWZpZXJcIikgcmV0dXJuIHRoaXMucGFyc2VGdW5jdGlvbih0b2tlbi52YWx1ZSk7XG5cdFx0dGhyb3cgbmV3IFN5bnRheEVycm9yKFwiRXhwZWN0ZWQgYSBUeXBlZCBPTSBudW1lcmljIHZhbHVlXCIpO1xuXHR9XG5cdHBhcnNlRnVuY3Rpb24obmFtZSkge1xuXHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIihcIik7XG5cdFx0aWYgKG5hbWUgPT09IFwiY2FsY1wiKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHRoaXMucGFyc2VTdW0oKTtcblx0XHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIilcIik7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHRcdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRcdGlmICghdGhpcy5tYXRjaGVzU3ltYm9sKFwiKVwiKSkge1xuXHRcdFx0dmFsdWVzLnB1c2godGhpcy5wYXJzZVN1bSgpKTtcblx0XHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIsXCIpKSB7XG5cdFx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0XHR2YWx1ZXMucHVzaCh0aGlzLnBhcnNlU3VtKCkpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdGlmIChuYW1lID09PSBcIm1pblwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwibWluKCkgcmVxdWlyZXMgYSB2YWx1ZVwiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoTWluXCIsIC4uLnZhbHVlcyk7XG5cdFx0fVxuXHRcdGlmIChuYW1lID09PSBcIm1heFwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwibWF4KCkgcmVxdWlyZXMgYSB2YWx1ZVwiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoTWF4XCIsIC4uLnZhbHVlcyk7XG5cdFx0fVxuXHRcdGlmIChuYW1lID09PSBcImNsYW1wXCIpIHtcblx0XHRcdGlmICh2YWx1ZXMubGVuZ3RoICE9PSAzKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJjbGFtcCgpIHJlcXVpcmVzIHRocmVlIHZhbHVlc1wiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoQ2xhbXBcIiwgdmFsdWVzWzBdLCB2YWx1ZXNbMV0sIHZhbHVlc1syXSk7XG5cdFx0fVxuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgVHlwZWQgT00gZnVuY3Rpb24gXCIke25hbWV9XCJgKTtcblx0fVxufTtcbnZhciBidWlsZE51bWVyaWNUeXBlZE9NVHJlZSA9IChjc3NWYWx1ZSwgd2luLCByZWFjdGl2ZVNsb3RzLCB0eXBlZFNsb3RzKSA9PiB7XG5cdGNvbnN0IHJlYWN0aXZlQnlNYXJrZXIgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCB0eXBlZEJ5TWFya2VyID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHJlYWN0aXZlU2xvdHMpIHJlYWN0aXZlQnlNYXJrZXIuc2V0KHNsb3QubWFya2VyLCBzbG90KTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHR5cGVkU2xvdHMpIHR5cGVkQnlNYXJrZXIuc2V0KHNsb3QubWFya2VyLCBzbG90KTtcblx0cmV0dXJuIG5ldyBOdW1lcmljVHlwZWRPTVBhcnNlcih0b2tlbml6ZU51bWVyaWNDU1MoY3NzVmFsdWUpLCB3aW4sIHJlYWN0aXZlQnlNYXJrZXIsIHR5cGVkQnlNYXJrZXIpLnBhcnNlKCk7XG59O1xudmFyIGlzVHJhbnNmb3JtU3R5bGVQcm9wZXJ0eSA9IChwcm9wZXJ0eSkgPT4ge1xuXHRyZXR1cm4gcHJvcGVydHkudHJpbSgpLnRvTG93ZXJDYXNlKCkgPT09IFwidHJhbnNmb3JtXCI7XG59O1xudmFyIGJ1aWxkVHJhbnNmb3JtVHlwZWRPTVRyZWUgPSAoY3NzVmFsdWUsIHdpbiwgcmVhY3RpdmVTbG90cywgdHlwZWRTbG90cykgPT4ge1xuXHRjb25zdCB0b2tlbnMgPSB0b2tlbml6ZU51bWVyaWNDU1MoY3NzVmFsdWUpO1xuXHRjb25zdCBsZWF2ZXMgPSBbXTtcblx0Y29uc3QgY29tcG9uZW50cyA9IFtdO1xuXHRjb25zdCByZWFjdGl2ZUJ5TWFya2VyID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgdHlwZWRCeU1hcmtlciA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGZvciAoY29uc3Qgc2xvdCBvZiByZWFjdGl2ZVNsb3RzKSByZWFjdGl2ZUJ5TWFya2VyLnNldChzbG90Lm1hcmtlciwgc2xvdCk7XG5cdGZvciAoY29uc3Qgc2xvdCBvZiB0eXBlZFNsb3RzKSB0eXBlZEJ5TWFya2VyLnNldChzbG90Lm1hcmtlciwgc2xvdCk7XG5cdGNvbnN0IHplcm9QeCA9ICgpID0+IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHdpbiwgXCJweFwiLCAwKTtcblx0Y29uc3Qgb25lTnVtYmVyID0gKCkgPT4gY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAxKTtcblx0bGV0IGluZGV4ID0gMDtcblx0Y29uc3QgY3VycmVudCA9ICgpID0+IHRva2Vuc1tpbmRleF07XG5cdGNvbnN0IGNvbnN1bWUgPSAoKSA9PiB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnNbaW5kZXhdO1xuXHRcdGlmICghdG9rZW4pIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIHRyYW5zZm9ybSBleHByZXNzaW9uXCIpO1xuXHRcdGluZGV4Kys7XG5cdFx0cmV0dXJuIHRva2VuO1xuXHR9O1xuXHRjb25zdCBjb25zdW1lU3ltYm9sID0gKHN5bWJvbCkgPT4ge1xuXHRcdGNvbnN0IHRva2VuID0gY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kICE9PSBcInN5bWJvbFwiIHx8IHRva2VuLnZhbHVlICE9PSBzeW1ib2wpIHRocm93IG5ldyBTeW50YXhFcnJvcihgRXhwZWN0ZWQgXCIke3N5bWJvbH1cImApO1xuXHR9O1xuXHRjb25zdCBwYXJzZUFyZ3VtZW50ID0gKCkgPT4ge1xuXHRcdGNvbnN0IHN0YXJ0ID0gaW5kZXg7XG5cdFx0bGV0IGRlcHRoID0gMDtcblx0XHR3aGlsZSAoaW5kZXggPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0XHRjb25zdCB0b2tlbiA9IHRva2Vuc1tpbmRleF07XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIoXCIpIHtcblx0XHRcdFx0ZGVwdGgrKztcblx0XHRcdFx0aW5kZXgrKztcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIpXCIpIHtcblx0XHRcdFx0aWYgKGRlcHRoID09PSAwKSBicmVhaztcblx0XHRcdFx0ZGVwdGgtLTtcblx0XHRcdFx0aW5kZXgrKztcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIsXCIgJiYgZGVwdGggPT09IDApIGJyZWFrO1xuXHRcdFx0aW5kZXgrKztcblx0XHR9XG5cdFx0Y29uc3Qgc2xpY2UgPSB0b2tlbnMuc2xpY2Uoc3RhcnQsIGluZGV4KTtcblx0XHRpZiAoc2xpY2UubGVuZ3RoID09PSAwKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFbXB0eSB0cmFuc2Zvcm0gZnVuY3Rpb24gYXJndW1lbnRcIik7XG5cdFx0Y29uc3QgdHJlZSA9IG5ldyBOdW1lcmljVHlwZWRPTVBhcnNlcihzbGljZSwgd2luLCByZWFjdGl2ZUJ5TWFya2VyLCB0eXBlZEJ5TWFya2VyKS5wYXJzZSgpO1xuXHRcdGxlYXZlcy5wdXNoKC4uLnRyZWUubGVhdmVzKTtcblx0XHRyZXR1cm4gdHJlZS5yb290O1xuXHR9O1xuXHRjb25zdCBwYXJzZUFyZ3VtZW50TGlzdCA9ICgpID0+IHtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0Y29uc3VtZVN5bWJvbChcIihcIik7XG5cdFx0aWYgKCEoY3VycmVudCgpPy5raW5kID09PSBcInN5bWJvbFwiICYmIGN1cnJlbnQoKT8udmFsdWUgPT09IFwiKVwiKSkge1xuXHRcdFx0YXJncy5wdXNoKHBhcnNlQXJndW1lbnQoKSk7XG5cdFx0XHR3aGlsZSAoY3VycmVudCgpPy5raW5kID09PSBcInN5bWJvbFwiICYmIGN1cnJlbnQoKT8udmFsdWUgPT09IFwiLFwiKSB7XG5cdFx0XHRcdGNvbnN1bWUoKTtcblx0XHRcdFx0YXJncy5wdXNoKHBhcnNlQXJndW1lbnQoKSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdHJldHVybiBhcmdzO1xuXHR9O1xuXHRjb25zdCBjcmVhdGVDb21wb25lbnQgPSAobmFtZSwgYXJncykgPT4ge1xuXHRcdGNvbnN0IGN0b3IgPSAoY2xhc3NOYW1lKSA9PiB7XG5cdFx0XHRjb25zdCBDdG9yID0gZ2V0V2luZG93Q29uc3RydWN0b3Iod2luLCBjbGFzc05hbWUpO1xuXHRcdFx0aWYgKHR5cGVvZiBDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYCR7Y2xhc3NOYW1lfSBpcyBub3Qgc3VwcG9ydGVkYCk7XG5cdFx0XHRyZXR1cm4gQ3Rvcjtcblx0XHR9O1xuXHRcdHN3aXRjaCAobmFtZSkge1xuXHRcdFx0Y2FzZSBcInRyYW5zbGF0ZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFRyYW5zbGF0ZSA9IGN0b3IoXCJDU1NUcmFuc2xhdGVcIik7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMSkgcmV0dXJuIG5ldyBUcmFuc2xhdGUoYXJnc1swXSwgemVyb1B4KCkpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDIpIHJldHVybiBuZXcgVHJhbnNsYXRlKGFyZ3NbMF0sIGFyZ3NbMV0pO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDMpIHJldHVybiBuZXcgVHJhbnNsYXRlKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ0cmFuc2xhdGUoKSBleHBlY3RzIDEuLjMgYXJnc1wiKTtcblx0XHRcdH1cblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV4XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKGFyZ3NbMF0sIHplcm9QeCgpKTtcblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV5XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKHplcm9QeCgpLCBhcmdzWzBdKTtcblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV6XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKHplcm9QeCgpLCB6ZXJvUHgoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwidHJhbnNsYXRlM2RcIjpcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoICE9PSAzKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ0cmFuc2xhdGUzZCgpIGV4cGVjdHMgMyBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTVHJhbnNsYXRlXCIpKShhcmdzWzBdLCBhcmdzWzFdLCBhcmdzWzJdKTtcblx0XHRcdGNhc2UgXCJzY2FsZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFNjYWxlID0gY3RvcihcIkNTU1NjYWxlXCIpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDEpIHJldHVybiBuZXcgU2NhbGUoYXJnc1swXSwgYXJnc1swXSk7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMikgcmV0dXJuIG5ldyBTY2FsZShhcmdzWzBdLCBhcmdzWzFdKTtcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAzKSByZXR1cm4gbmV3IFNjYWxlKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJzY2FsZSgpIGV4cGVjdHMgMS4uMyBhcmdzXCIpO1xuXHRcdFx0fVxuXHRcdFx0Y2FzZSBcInNjYWxleFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2NhbGVcIikpKGFyZ3NbMF0sIG9uZU51bWJlcigpKTtcblx0XHRcdGNhc2UgXCJzY2FsZXlcIjogcmV0dXJuIG5ldyAoY3RvcihcIkNTU1NjYWxlXCIpKShvbmVOdW1iZXIoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwic2NhbGV6XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NTY2FsZVwiKSkob25lTnVtYmVyKCksIG9uZU51bWJlcigpLCBhcmdzWzBdKTtcblx0XHRcdGNhc2UgXCJzY2FsZTNkXCI6XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCAhPT0gMykgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwic2NhbGUzZCgpIGV4cGVjdHMgMyBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2NhbGVcIikpKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0Y2FzZSBcInJvdGF0ZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFJvdGF0ZSA9IGN0b3IoXCJDU1NSb3RhdGVcIik7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMSkgcmV0dXJuIG5ldyBSb3RhdGUoYXJnc1swXSk7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gNCkgcmV0dXJuIG5ldyBSb3RhdGUoYXJnc1swXSwgYXJnc1sxXSwgYXJnc1syXSwgYXJnc1szXSk7XG5cdFx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcInJvdGF0ZSgpIGV4cGVjdHMgMSBvciA0IGFyZ3NcIik7XG5cdFx0XHR9XG5cdFx0XHRjYXNlIFwicm90YXRleFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShvbmVOdW1iZXIoKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRleVwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBvbmVOdW1iZXIoKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRlelwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBvbmVOdW1iZXIoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRlM2RcIjpcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoICE9PSA0KSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJyb3RhdGUzZCgpIGV4cGVjdHMgNCBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShhcmdzWzBdLCBhcmdzWzFdLCBhcmdzWzJdLCBhcmdzWzNdKTtcblx0XHRcdGNhc2UgXCJza2V3XCI6IHtcblx0XHRcdFx0Y29uc3QgU2tldyA9IGN0b3IoXCJDU1NTa2V3XCIpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDEpIHJldHVybiBuZXcgU2tldyhhcmdzWzBdLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwiZGVnXCIsIDApKTtcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAyKSByZXR1cm4gbmV3IFNrZXcoYXJnc1swXSwgYXJnc1sxXSk7XG5cdFx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcInNrZXcoKSBleHBlY3RzIDEuLjIgYXJnc1wiKTtcblx0XHRcdH1cblx0XHRcdGNhc2UgXCJza2V3eFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2tld1hcIikpKGFyZ3NbMF0pO1xuXHRcdFx0Y2FzZSBcInNrZXd5XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NTa2V3WVwiKSkoYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicGVyc3BlY3RpdmVcIjogcmV0dXJuIG5ldyAoY3RvcihcIkNTU1BlcnNwZWN0aXZlXCIpKShhcmdzWzBdKTtcblx0XHRcdGRlZmF1bHQ6IHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgdHJhbnNmb3JtIGZ1bmN0aW9uIFwiJHtuYW1lfVwiYCk7XG5cdFx0fVxuXHR9O1xuXHR3aGlsZSAoaW5kZXggPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSBjb25zdW1lKCk7XG5cdFx0aWYgKHRva2VuLmtpbmQgIT09IFwiaWRlbnRpZmllclwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHRyYW5zZm9ybSBmdW5jdGlvbiBuYW1lXCIpO1xuXHRcdGNvbnN0IGFyZ3MgPSBwYXJzZUFyZ3VtZW50TGlzdCgpO1xuXHRcdGNvbXBvbmVudHMucHVzaChjcmVhdGVDb21wb25lbnQodG9rZW4udmFsdWUsIGFyZ3MpKTtcblx0fVxuXHRpZiAoY29tcG9uZW50cy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkVtcHR5IHRyYW5zZm9ybSBsaXN0XCIpO1xuXHRjb25zdCBDU1NUcmFuc2Zvcm1WYWx1ZUN0b3IgPSBnZXRXaW5kb3dDb25zdHJ1Y3Rvcih3aW4sIFwiQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdGlmICh0eXBlb2YgQ1NTVHJhbnNmb3JtVmFsdWVDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2Zvcm1WYWx1ZSBpcyBub3Qgc3VwcG9ydGVkXCIpO1xuXHRyZXR1cm4ge1xuXHRcdHJvb3Q6IG5ldyBDU1NUcmFuc2Zvcm1WYWx1ZUN0b3IoY29tcG9uZW50cyksXG5cdFx0bGVhdmVzXG5cdH07XG59O1xudmFyIGJ1aWxkVHlwZWRPTVN0eWxlVmFsdWUgPSAocHJvcGVydHksIGNzc1ZhbHVlLCB3aW4sIHJlYWN0aXZlU2xvdHMsIHR5cGVkU2xvdHMpID0+IHtcblx0aWYgKGlzVHJhbnNmb3JtU3R5bGVQcm9wZXJ0eShwcm9wZXJ0eSkpIHJldHVybiBidWlsZFRyYW5zZm9ybVR5cGVkT01UcmVlKGNzc1ZhbHVlLCB3aW4sIHJlYWN0aXZlU2xvdHMsIHR5cGVkU2xvdHMpO1xuXHRyZXR1cm4gYnVpbGROdW1lcmljVHlwZWRPTVRyZWUoY3NzVmFsdWUsIHdpbiwgcmVhY3RpdmVTbG90cywgdHlwZWRTbG90cyk7XG59O1xudmFyIGFkZE11dGFibGVMZWF2ZXMgPSAodGFyZ2V0LCBsZWF2ZXMpID0+IHtcblx0Zm9yIChjb25zdCBsZWFmIG9mIGxlYXZlcykge1xuXHRcdGNvbnN0IGN1cnJlbnQgPSB0YXJnZXQuZ2V0KGxlYWYuc2xvdC5tYXJrZXIpO1xuXHRcdGlmIChjdXJyZW50KSBjdXJyZW50LnB1c2gobGVhZik7XG5cdFx0ZWxzZSB0YXJnZXQuc2V0KGxlYWYuc2xvdC5tYXJrZXIsIFtsZWFmXSk7XG5cdH1cbn07XG52YXIgYXR0YWNoTGVhZlRhcmdldHMgPSAobGVhdmVzLCBwcm9wZXJ0eSwgcm9vdCkgPT4ge1xuXHRyZXR1cm4gbGVhdmVzLm1hcCgobGVhZikgPT4gKHtcblx0XHRzbG90OiBsZWFmLnNsb3QsXG5cdFx0dmFsdWU6IGxlYWYudmFsdWUsXG5cdFx0cHJvcGVydHksXG5cdFx0cm9vdFxuXHR9KSk7XG59O1xudmFyIGFwcGx5U3R5bGVUZW1wbGF0ZSA9IChlbGVtZW50LCBjc3NUZXh0LCB0eXBlZFNsb3RzLCByZWFjdGl2ZVNsb3RzLCB2YXJpYWJsZXMsIGFuaW1hdGFibGVTbG90cykgPT4ge1xuXHRjb25zdCBwcm9iZSA9IGVsZW1lbnQub3duZXJEb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcblx0cHJvYmUuc3R5bGUuY3NzVGV4dCA9IGNzc1RleHQ7XG5cdGFwcGx5Tm9ybWFsaXplZElubGluZVN0eWxlKGVsZW1lbnQsIFwiXCIpO1xuXHRjb25zdCB0YXJnZXQgPSBlbGVtZW50O1xuXHRjb25zdCBzdHlsZU1hcCA9IHRhcmdldC5hdHRyaWJ1dGVTdHlsZU1hcCA/PyB0YXJnZXQuc3R5bGVNYXA7XG5cdGNvbnN0IHdpbiA9IGVsZW1lbnQub3duZXJEb2N1bWVudC5kZWZhdWx0VmlldyA/PyBnbG9iYWxUaGlzO1xuXHRjb25zdCBDU1NTdHlsZVZhbHVlQ3RvciA9IHdpbj8uQ1NTU3R5bGVWYWx1ZSA/PyBnbG9iYWxUaGlzLkNTU1N0eWxlVmFsdWU7XG5cdGNvbnN0IG11dGFibGVMZWF2ZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCByZXF1aXJlZENTU1ZhcmlhYmxlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdGNvbnN0IHN1YnNjcmlwdGlvbnMgPSBbXTtcblx0Y29uc3QgcHJvcGVydHlNb2RlT3duZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRmb3IgKGNvbnN0IHNsb3Qgb2YgYW5pbWF0YWJsZVNsb3RzKSB7XG5cdFx0bGV0IHBsYW4gPSBudWxsO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgcHJvYmUuc3R5bGUubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHByb3BlcnR5ID0gcHJvYmUuc3R5bGUuaXRlbShpKTtcblx0XHRcdGNvbnN0IHBhcnNlZFZhbHVlID0gcHJvYmUuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSk7XG5cdFx0XHRpZiAoaXNEaXJlY3RTbG90VmFsdWUocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSkge1xuXHRcdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRcdG1vZGU6IFwicHJvcGVydHlcIixcblx0XHRcdFx0XHR0YXJnZXQ6IHByb3BlcnR5XG5cdFx0XHRcdH07XG5cdFx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHNlcmlhbGl6ZUFuaW1hdGFibGVDc3NWYWx1ZShzbG90LnZhbHVlLnZhbHVlKSk7XG5cdFx0XHRcdHByb3BlcnR5TW9kZU93bmVkLmFkZChwcm9wZXJ0eSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0aWYgKGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBzbG90Lm1hcmtlciwgc2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRcdG1vZGU6IFwicHJvcGVydHlcIixcblx0XHRcdFx0XHR0YXJnZXQ6IHByb3BlcnR5LFxuXHRcdFx0XHRcdHVuaXQ6IHNsb3QubXVsdGlwbGllZEJ5VW5pdFxuXHRcdFx0XHR9O1xuXHRcdFx0XHRlbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBzZXJpYWxpemVBbmltYXRhYmxlQ3NzVmFsdWUoc2xvdC52YWx1ZS52YWx1ZSwgc2xvdC5tdWx0aXBsaWVkQnlVbml0KSk7XG5cdFx0XHRcdHByb3BlcnR5TW9kZU93bmVkLmFkZChwcm9wZXJ0eSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAoIXBsYW4pIHtcblx0XHRcdGNvbnN0IGluaXRpYWxOdW1iZXIgPSBOdW1iZXIoc2xvdC52YWx1ZS52YWx1ZSkgfHwgMDtcblx0XHRcdGVuc3VyZVJlZ2lzdGVyZWROdW1iZXJQcm9wZXJ0eSh3aW4sIHNsb3QubWFya2VyLCBpbml0aWFsTnVtYmVyKTtcblx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkoc2xvdC5tYXJrZXIsIFN0cmluZyhpbml0aWFsTnVtYmVyKSk7XG5cdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRtb2RlOiBcImN1c3RvbS1wcm9wZXJ0eVwiLFxuXHRcdFx0XHR0YXJnZXQ6IHNsb3QubWFya2VyXG5cdFx0XHR9O1xuXHRcdH1cblx0XHRzdWJzY3JpcHRpb25zLnB1c2goc2xvdC52YWx1ZS5hdHRhY2goZWxlbWVudCwgcGxhbikpO1xuXHR9XG5cdGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBwcm9iZS5zdHlsZS5sZW5ndGg7IGluZGV4KyspIHtcblx0XHRjb25zdCBwcm9wZXJ0eSA9IHByb2JlLnN0eWxlLml0ZW0oaW5kZXgpO1xuXHRcdGlmIChwcm9wZXJ0eU1vZGVPd25lZC5oYXMocHJvcGVydHkpKSBjb250aW51ZTtcblx0XHRjb25zdCBwYXJzZWRWYWx1ZSA9IHByb2JlLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpO1xuXHRcdGNvbnN0IHByaW9yaXR5ID0gcHJvYmUuc3R5bGUuZ2V0UHJvcGVydHlQcmlvcml0eShwcm9wZXJ0eSk7XG5cdFx0Y29uc3QgdXNlZFR5cGVkU2xvdHMgPSB0eXBlZFNsb3RzLmZpbHRlcigoc2xvdCkgPT4gY29udGFpbnNNYXJrZXIocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSk7XG5cdFx0Y29uc3QgdXNlZFJlYWN0aXZlU2xvdHMgPSByZWFjdGl2ZVNsb3RzLmZpbHRlcigoc2xvdCkgPT4gY29udGFpbnNNYXJrZXIocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSk7XG5cdFx0aWYgKHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA9PT0gMCAmJiB1c2VkUmVhY3RpdmVTbG90cy5sZW5ndGggPT09IDApIHtcblx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHBhcnNlZFZhbHVlLCBwcmlvcml0eSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgY2FuVXNlVHlwZWRPTSA9IHN0eWxlTWFwPy5zZXQgJiYgIXByaW9yaXR5ICYmICFwcm9wZXJ0eS5zdGFydHNXaXRoKFwiLS1cIik7XG5cdFx0bGV0IGFwcGxpZWRUaHJvdWdoVHlwZWRPTSA9IGZhbHNlO1xuXHRcdGlmIChjYW5Vc2VUeXBlZE9NICYmIHVzZWRSZWFjdGl2ZVNsb3RzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRjb25zdCBkaXJlY3RTbG90ID0gdXNlZFJlYWN0aXZlU2xvdHMubGVuZ3RoID09PSAxICYmIHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA9PT0gMCA/IHVzZWRSZWFjdGl2ZVNsb3RzWzBdIDogbnVsbDtcblx0XHRcdGlmIChkaXJlY3RTbG90ICYmIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBkaXJlY3RTbG90Lm1hcmtlciwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRjb25zdCBsaW5rZWRWYWx1ZSA9IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHdpbiwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0LCByZWFkUmVhY3RpdmVOdW1iZXIoZGlyZWN0U2xvdCkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGxpbmtlZFZhbHVlKTtcblx0XHRcdFx0YWRkTXV0YWJsZUxlYXZlcyhtdXRhYmxlTGVhdmVzLCBhdHRhY2hMZWFmVGFyZ2V0cyhbe1xuXHRcdFx0XHRcdHNsb3Q6IGRpcmVjdFNsb3QsXG5cdFx0XHRcdFx0dmFsdWU6IGxpbmtlZFZhbHVlXG5cdFx0XHRcdH1dLCBwcm9wZXJ0eSwgbGlua2VkVmFsdWUpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSBpZiAoZGlyZWN0U2xvdCAmJiBpc0RpcmVjdFNsb3RWYWx1ZShwYXJzZWRWYWx1ZSwgZGlyZWN0U2xvdC5tYXJrZXIpKSB7XG5cdFx0XHRcdGNvbnN0IGxpbmtlZFZhbHVlID0gY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCByZWFkUmVhY3RpdmVOdW1iZXIoZGlyZWN0U2xvdCkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGxpbmtlZFZhbHVlKTtcblx0XHRcdFx0YWRkTXV0YWJsZUxlYXZlcyhtdXRhYmxlTGVhdmVzLCBhdHRhY2hMZWFmVGFyZ2V0cyhbe1xuXHRcdFx0XHRcdHNsb3Q6IGRpcmVjdFNsb3QsXG5cdFx0XHRcdFx0dmFsdWU6IGxpbmtlZFZhbHVlXG5cdFx0XHRcdH1dLCBwcm9wZXJ0eSwgbGlua2VkVmFsdWUpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGNvbnN0IHRyZWUgPSBidWlsZFR5cGVkT01TdHlsZVZhbHVlKHByb3BlcnR5LCBwYXJzZWRWYWx1ZSwgd2luLCB1c2VkUmVhY3RpdmVTbG90cywgdXNlZFR5cGVkU2xvdHMpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHRyZWUucm9vdCk7XG5cdFx0XHRcdGFkZE11dGFibGVMZWF2ZXMobXV0YWJsZUxlYXZlcywgYXR0YWNoTGVhZlRhcmdldHModHJlZS5sZWF2ZXMsIHByb3BlcnR5LCB0cmVlLnJvb3QpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH1cblx0XHR9IGNhdGNoIHt9XG5cdFx0aWYgKGFwcGxpZWRUaHJvdWdoVHlwZWRPTSkgY29udGludWU7XG5cdFx0aWYgKGNhblVzZVR5cGVkT00gJiYgdXNlZFJlYWN0aXZlU2xvdHMubGVuZ3RoID09PSAwICYmIHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRjb25zdCBkaXJlY3RTbG90ID0gdXNlZFR5cGVkU2xvdHMubGVuZ3RoID09PSAxID8gdXNlZFR5cGVkU2xvdHNbMF0gOiBudWxsO1xuXHRcdFx0aWYgKGRpcmVjdFNsb3QgJiYgaXNEaXJlY3RTbG90VmFsdWUocGFyc2VkVmFsdWUsIGRpcmVjdFNsb3QubWFya2VyKSkge1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGRpcmVjdFNsb3QudmFsdWUpO1xuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fSBlbHNlIGlmIChkaXJlY3RTbG90ICYmIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBkaXJlY3RTbG90Lm1hcmtlciwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRjb25zdCBDU1NNYXRoUHJvZHVjdEN0b3IgPSBnZXRXaW5kb3dDb25zdHJ1Y3Rvcih3aW4sIFwiQ1NTTWF0aFByb2R1Y3RcIik7XG5cdFx0XHRcdGlmICh0eXBlb2YgQ1NTTWF0aFByb2R1Y3RDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NNYXRoUHJvZHVjdCBpcyBub3Qgc3VwcG9ydGVkXCIpO1xuXHRcdFx0XHRjb25zdCBwcm9kdWN0ID0gbmV3IENTU01hdGhQcm9kdWN0Q3RvcihkaXJlY3RTbG90LnZhbHVlLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIGRpcmVjdFNsb3QubXVsdGlwbGllZEJ5VW5pdCwgMSkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHByb2R1Y3QpO1xuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRjb25zdCB0cmVlID0gYnVpbGRUeXBlZE9NU3R5bGVWYWx1ZShwcm9wZXJ0eSwgcGFyc2VkVmFsdWUsIHdpbiwgW10sIHVzZWRUeXBlZFNsb3RzKTtcblx0XHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHRyZWUucm9vdCk7XG5cdFx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRcdGNvbnN0IHJlY29uc3RydWN0ZWQgPSByZXBsYWNlVHlwZWRNYXJrZXJzKHBhcnNlZFZhbHVlLCB1c2VkVHlwZWRTbG90cyk7XG5cdFx0XHRcdFx0c2V0UGFyc2VkVHlwZWRWYWx1ZShzdHlsZU1hcCwgQ1NTU3R5bGVWYWx1ZUN0b3IsIHByb3BlcnR5LCByZWNvbnN0cnVjdGVkKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH0gY2F0Y2gge31cblx0XHRpZiAoYXBwbGllZFRocm91Z2hUeXBlZE9NKSBjb250aW51ZTtcblx0XHRjb25zdCByZWNvbnN0cnVjdGVkID0gcmVwbGFjZVR5cGVkTWFya2VycyhwYXJzZWRWYWx1ZSwgdXNlZFR5cGVkU2xvdHMpO1xuXHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHJlY29uc3RydWN0ZWQsIHByaW9yaXR5KTtcblx0XHRmb3IgKGNvbnN0IHNsb3Qgb2YgdXNlZFJlYWN0aXZlU2xvdHMpIHJlcXVpcmVkQ1NTVmFyaWFibGVzLmFkZChzbG90Lm1hcmtlcik7XG5cdH1cblx0Zm9yIChjb25zdCBzbG90IG9mIHJlYWN0aXZlU2xvdHMpIHtcblx0XHRjb25zdCBsZWF2ZXMgPSBtdXRhYmxlTGVhdmVzLmdldChzbG90Lm1hcmtlcikgPz8gW107XG5cdFx0Y29uc3QgbmVlZHNDU1NWYXJpYWJsZSA9IHJlcXVpcmVkQ1NTVmFyaWFibGVzLmhhcyhzbG90Lm1hcmtlcik7XG5cdFx0aWYgKGxlYXZlcy5sZW5ndGggPT09IDAgJiYgIW5lZWRzQ1NTVmFyaWFibGUpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IGJpbmRXaXRoKGVsZW1lbnQsIHNsb3QubWFya2VyLCBzbG90LnZhbHVlLCBmdW5jdGlvbiguLi5hcmdzKSB7XG5cdFx0XHRpZiAobGVhdmVzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRcdGNvbnN0IG5leHRWYWx1ZSA9IHJlYWRSZWFjdGl2ZU51bWJlcihzbG90KTtcblx0XHRcdFx0Y29uc3QgZGlydHlSb290cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRcdGZvciAoY29uc3QgbGVhZiBvZiBsZWF2ZXMpIHtcblx0XHRcdFx0XHRsZWFmLnZhbHVlLnZhbHVlID0gbmV4dFZhbHVlO1xuXHRcdFx0XHRcdGRpcnR5Um9vdHMuc2V0KGxlYWYucHJvcGVydHksIGxlYWYucm9vdCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKHN0eWxlTWFwPy5zZXQpIGZvciAoY29uc3QgW3Byb3BlcnR5TmFtZSwgcm9vdF0gb2YgZGlydHlSb290cykgc3R5bGVNYXAuc2V0KHByb3BlcnR5TmFtZSwgcm9vdCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRpZiAobmVlZHNDU1NWYXJpYWJsZSkgaGFuZGxlU3R5bGVDaGFuZ2UuYXBwbHkodGhpcywgYXJncyk7XG5cdFx0fSk7XG5cdFx0c3Vic2NyaXB0aW9ucy5wdXNoKHN1YnNjcmlwdGlvbik7XG5cdH1cblx0Zm9yIChjb25zdCBuYW1lIG9mIHJlcXVpcmVkQ1NTVmFyaWFibGVzKSB7XG5cdFx0aWYgKHJlYWN0aXZlU2xvdHMuc29tZSgoc2xvdCkgPT4gc2xvdC5tYXJrZXIgPT09IG5hbWUpKSBjb250aW51ZTtcblx0XHRjb25zdCB2YWx1ZSA9IHZhcmlhYmxlcy5nZXQobmFtZSk7XG5cdFx0aWYgKHZhbHVlID09IG51bGwpIGNvbnRpbnVlO1xuXHRcdHN1YnNjcmlwdGlvbnMucHVzaChiaW5kV2l0aChlbGVtZW50LCBuYW1lLCB2YWx1ZSwgaGFuZGxlU3R5bGVDaGFuZ2UpKTtcblx0fVxuXHRwcnVuZUVtcHR5U3R5bGVBdHRyaWJ1dGUoZWxlbWVudCk7XG5cdHJldHVybiAoKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBzdWJzY3JpcHRpb24gb2Ygc3Vic2NyaXB0aW9ucykgc3Vic2NyaXB0aW9uPy4oKTtcblx0fTtcbn07XG52YXIgY29tcGxpbGVTdGF0aWNDU1NUZXh0ID0gKGZvclJldHVybikgPT4ge1xuXHRjb25zdCBbYXBwbHksIHByb3BlcnRpZXMsIHZhcmlhYmxlc10gPSBmb3JSZXR1cm47XG5cdGNvbnN0IGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXHRhcHBseShlbGVtZW50KTtcblx0cmV0dXJuIGVsZW1lbnQuc3R5bGUuY3NzVGV4dDtcbn07XG52YXIgUyA9IChzdHJpbmdzLCAuLi52YWx1ZXMpID0+IHtcblx0Y29uc3QgdGVtcGxhdGVJZCA9IHN0eWxlVGVtcGxhdGVJZCsrO1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gW107XG5cdGNvbnN0IHZhcmlhYmxlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IHR5cGVkU2xvdHMgPSBbXTtcblx0Y29uc3QgcmVhY3RpdmVTbG90cyA9IFtdO1xuXHRjb25zdCBwYXJ0cyA9IFtdO1xuXHRjb25zdCBhbmltYXRhYmxlU2xvdHMgPSBbXTtcblx0Y29uc3QgY29uc3VtZWQgPSBuZXcgQXJyYXkoc3RyaW5ncy5sZW5ndGgpLmZpbGwoMCk7XG5cdGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBzdHJpbmdzLmxlbmd0aDsgaW5kZXgrKykge1xuXHRcdHBhcnRzLnB1c2goc3RyaW5nc1tpbmRleF0uc2xpY2UoY29uc3VtZWRbaW5kZXhdKSk7XG5cdFx0aWYgKGluZGV4ID49IHZhbHVlcy5sZW5ndGgpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHZhbHVlID0gdmFsdWVzW2luZGV4XTtcblx0XHRjb25zdCBuZXh0VGV4dCA9IHN0cmluZ3NbaW5kZXggKyAxXSA/PyBcIlwiO1xuXHRcdGNvbnN0IGF0dGFjaGVkVW5pdCA9IHJlYWRBdHRhY2hlZENTU1VuaXQobmV4dFRleHQpO1xuXHRcdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsdWUpKSB7XG5cdFx0XHRjb25zdCBtYXJrZXIgPSBgLS1mZXN0LXR5cGVkLSR7dGVtcGxhdGVJZH0tJHt0eXBlZFNsb3RzLmxlbmd0aH1gO1xuXHRcdFx0dHlwZWRTbG90cy5wdXNoKHtcblx0XHRcdFx0bWFya2VyLFxuXHRcdFx0XHR2YWx1ZSxcblx0XHRcdFx0bXVsdGlwbGllZEJ5VW5pdDogYXR0YWNoZWRVbml0Py5ub3JtYWxpemVkXG5cdFx0XHR9KTtcblx0XHRcdGlmIChhdHRhY2hlZFVuaXQpIHtcblx0XHRcdFx0cGFydHMucHVzaChgY2FsYyh2YXIoJHttYXJrZXJ9KSAqIDEke2F0dGFjaGVkVW5pdC5hdXRob3JlZH0pYCk7XG5cdFx0XHRcdGNvbnN1bWVkW2luZGV4ICsgMV0gKz0gYXR0YWNoZWRVbml0Lmxlbmd0aDtcblx0XHRcdH0gZWxzZSBwYXJ0cy5wdXNoKGB2YXIoJHttYXJrZXJ9KWApO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmIChpc0FuaW1hdGFibGVWYWx1ZSh2YWx1ZSkpIHtcblx0XHRcdGNvbnN0IG1hcmtlciA9IGAtLWZlc3QtYW5pbS0ke3RlbXBsYXRlSWR9LSR7YW5pbWF0YWJsZVNsb3RzLmxlbmd0aH1gO1xuXHRcdFx0aWYgKGF0dGFjaGVkVW5pdCkge1xuXHRcdFx0XHRwYXJ0cy5wdXNoKGBjYWxjKHZhcigke21hcmtlcn0pICogMSR7YXR0YWNoZWRVbml0LmF1dGhvcmVkfSlgKTtcblx0XHRcdFx0Y29uc3VtZWRbaW5kZXggKyAxXSArPSBhdHRhY2hlZFVuaXQubGVuZ3RoO1xuXHRcdFx0fSBlbHNlIHBhcnRzLnB1c2goYHZhcigke21hcmtlcn0pYCk7XG5cdFx0XHRwcm9wZXJ0aWVzLnB1c2goYEBwcm9wZXJ0eSAke21hcmtlcn0geyBzeW50YXg6IFwiPG51bWJlcj5cIjsgaW5pdGlhbC12YWx1ZTogJHtOdW1iZXIodmFsdWUudmFsdWUpIHx8IDB9OyBpbmhlcml0czogZmFsc2U7IH07YCk7XG5cdFx0XHRhbmltYXRhYmxlU2xvdHMucHVzaCh7XG5cdFx0XHRcdG1hcmtlcixcblx0XHRcdFx0dmFsdWUsXG5cdFx0XHRcdG11bHRpcGxpZWRCeVVuaXQ6IGF0dGFjaGVkVW5pdD8ubm9ybWFsaXplZFxuXHRcdFx0fSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0aWYgKGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSkge1xuXHRcdFx0Y29uc3QgbWFya2VyID0gYC0tZmVzdC1yZWYtJHt0ZW1wbGF0ZUlkfS0ke3JlYWN0aXZlU2xvdHMubGVuZ3RofWA7XG5cdFx0XHRyZWFjdGl2ZVNsb3RzLnB1c2goe1xuXHRcdFx0XHRtYXJrZXIsXG5cdFx0XHRcdHZhbHVlLFxuXHRcdFx0XHRtdWx0aXBsaWVkQnlVbml0OiBhdHRhY2hlZFVuaXQ/Lm5vcm1hbGl6ZWRcblx0XHRcdH0pO1xuXHRcdFx0aWYgKGF0dGFjaGVkVW5pdCkge1xuXHRcdFx0XHRwYXJ0cy5wdXNoKGBjYWxjKHZhcigke21hcmtlcn0pICogMSR7YXR0YWNoZWRVbml0LmF1dGhvcmVkfSlgKTtcblx0XHRcdFx0Y29uc3VtZWRbaW5kZXggKyAxXSArPSBhdHRhY2hlZFVuaXQubGVuZ3RoO1xuXHRcdFx0fSBlbHNlIHBhcnRzLnB1c2goYHZhcigke21hcmtlcn0pYCk7XG5cdFx0XHRjb25zdCBpbml0aWFsVmFsdWUgPSBnZXRSZWFjdGl2ZUluaXRpYWxOdW1iZXIodmFsdWUpO1xuXHRcdFx0cHJvcGVydGllcy5wdXNoKGBAcHJvcGVydHkgJHttYXJrZXJ9IHsgc3ludGF4OiBcIjxudW1iZXI+XCI7IGluaXRpYWwtdmFsdWU6ICR7aW5pdGlhbFZhbHVlfTsgaW5oZXJpdHM6IHRydWU7IH07YCk7XG5cdFx0XHR2YXJpYWJsZXMuc2V0KG1hcmtlciwgdmFsdWUpO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCIgJiYgdmFsdWUgIT0gbnVsbCAmJiBTdHJpbmcodmFsdWUpLnRyaW0oKSAhPT0gXCJcIikgcGFydHMucHVzaChTdHJpbmcodmFsdWUpKTtcblx0fVxuXHRjb25zdCBmb3JSZXR1cm4gPSBbXG5cdFx0KGVsZW1lbnQpID0+IHtcblx0XHRcdHJldHVybiBhcHBseVN0eWxlVGVtcGxhdGUoZWxlbWVudCwgcGFydHMuam9pbihcIlwiKSwgdHlwZWRTbG90cywgcmVhY3RpdmVTbG90cywgdmFyaWFibGVzLCBhbmltYXRhYmxlU2xvdHMpO1xuXHRcdH0sXG5cdFx0cHJvcGVydGllcyxcblx0XHR2YXJpYWJsZXNcblx0XTtcblx0Zm9yUmV0dXJuW1N5bWJvbC50b1N0cmluZ1RhZ10gPSAoKSA9PiBjb21wbGlsZVN0YXRpY0NTU1RleHQoZm9yUmV0dXJuKTtcblx0Zm9yUmV0dXJuW1N5bWJvbC50b1ByaW1pdGl2ZV0gPSAodHlwZSkgPT4ge1xuXHRcdGlmICh0eXBlID09PSBcInN0cmluZ1wiKSByZXR1cm4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdFx0cmV0dXJuIGZvclJldHVyblswXTtcblx0fTtcblx0Zm9yUmV0dXJuLnRvU3RyaW5nID0gKCkgPT4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdGZvclJldHVybi52YWx1ZU9mID0gKCkgPT4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShmb3JSZXR1cm4sIFwiY3NzVGV4dFwiLCB7XG5cdFx0Z2V0OiAoKSA9PiBjb21wbGlsZVN0YXRpY0NTU1RleHQoZm9yUmV0dXJuKSxcblx0XHRzZXQ6ICh2YWx1ZSkgPT4ge1xuXHRcdFx0Y29uc29sZS5sb2coXCJzZXQgY3NzVGV4dFwiLCB2YWx1ZSk7XG5cdFx0XHRjb25zdCBbYXBwbHksIHByb3BlcnRpZXMsIHZhcmlhYmxlc10gPSBmb3JSZXR1cm47XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcblx0XHRcdGFwcGx5KGVsZW1lbnQpO1xuXHRcdFx0ZWxlbWVudC5zdHlsZS5jc3NUZXh0ID0gdmFsdWU7XG5cdFx0fSxcblx0XHRjb25maWd1cmFibGU6IHRydWUsXG5cdFx0ZW51bWVyYWJsZTogdHJ1ZVxuXHR9KTtcblx0cmV0dXJuIGZvclJldHVybjtcbn07XG52YXIgY3NzID0gKHN0cmluZ3MsIC4uLnZhbHVlcykgPT4ge1xuXHRyZXR1cm4gUyhzdHJpbmdzLCAuLi52YWx1ZXMpO1xufTtcbnZhciBzcGxpdElubGluZVN0eWxlUGxhY2Vob2xkZXJzID0gKHNvdXJjZSwgYXR0cmlidXRlcykgPT4ge1xuXHRjb25zdCBzdHJpbmdzID0gW107XG5cdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRjb25zdCBwYXR0ZXJuID0gLyNcXHsoXFxkKylcXH0vZztcblx0bGV0IGN1cnNvciA9IDA7XG5cdGxldCBtYXRjaDtcblx0d2hpbGUgKChtYXRjaCA9IHBhdHRlcm4uZXhlYyhzb3VyY2UpKSAhPSBudWxsKSB7XG5cdFx0Y29uc3QgYXR0cmlidXRlSW5kZXggPSBOdW1iZXIucGFyc2VJbnQobWF0Y2hbMV0sIDEwKTtcblx0XHRpZiAoIU51bWJlci5pc1NhZmVJbnRlZ2VyKGF0dHJpYnV0ZUluZGV4KSB8fCBhdHRyaWJ1dGVJbmRleCA8IDApIGNvbnRpbnVlO1xuXHRcdHN0cmluZ3MucHVzaChzb3VyY2Uuc2xpY2UoY3Vyc29yLCBtYXRjaC5pbmRleCkpO1xuXHRcdHZhbHVlcy5wdXNoKGF0dHJpYnV0ZXNbYXR0cmlidXRlSW5kZXhdKTtcblx0XHRjdXJzb3IgPSBtYXRjaC5pbmRleCArIG1hdGNoWzBdLmxlbmd0aDtcblx0fVxuXHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG5cdHN0cmluZ3MucHVzaChzb3VyY2Uuc2xpY2UoY3Vyc29yKSk7XG5cdHJldHVybiB7XG5cdFx0c3RyaW5ncyxcblx0XHR2YWx1ZXNcblx0fTtcbn07XG52YXIgam9pblN0YXRpY0lubGluZVN0eWxlID0gKHN0cmluZ3MsIHZhbHVlcykgPT4ge1xuXHRsZXQgcmVzdWx0ID0gc3RyaW5nc1swXSA/PyBcIlwiO1xuXHRmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgdmFsdWVzLmxlbmd0aDsgaW5kZXgrKykge1xuXHRcdGNvbnN0IHZhbHVlID0gdmFsdWVzW2luZGV4XTtcblx0XHRpZiAodmFsdWUgIT0gbnVsbCkgcmVzdWx0ICs9IFN0cmluZyh2YWx1ZSk7XG5cdFx0cmVzdWx0ICs9IHN0cmluZ3NbaW5kZXggKyAxXSA/PyBcIlwiO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59O1xudmFyIGNvbXBpbGVJbmxpbmVTdHlsZUF0dHJpYnV0ZSA9IChzb3VyY2UsIGF0dHJpYnV0ZXMpID0+IHtcblx0Y29uc3QgcGFyc2VkID0gc3BsaXRJbmxpbmVTdHlsZVBsYWNlaG9sZGVycyhzb3VyY2UsIGF0dHJpYnV0ZXMpO1xuXHRpZiAoIXBhcnNlZCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHsgc3RyaW5ncywgdmFsdWVzIH0gPSBwYXJzZWQ7XG5cdGlmICh2YWx1ZXMubGVuZ3RoID09PSAxICYmIChzdHJpbmdzWzBdID8/IFwiXCIpLnRyaW0oKSA9PT0gXCJcIiAmJiAoc3RyaW5nc1sxXSA/PyBcIlwiKS50cmltKCkgPT09IFwiXCIgJiYgIWlzU3RhdGljU3R5bGVJbnRlcnBvbGF0aW9uKHZhbHVlc1swXSkgJiYgIWlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSh2YWx1ZXNbMF0pKSB7XG5cdFx0aWYgKGlzU3R5bGVCaW5kaW5nKHZhbHVlc1swXSkpIHJldHVybiB7XG5cdFx0XHRraW5kOiBcInRlbXBsYXRlXCIsXG5cdFx0XHRiaW5kaW5nOiB2YWx1ZXNbMF1cblx0XHR9O1xuXHRcdHJldHVybiB7XG5cdFx0XHRraW5kOiBcImRpcmVjdFwiLFxuXHRcdFx0dmFsdWU6IHZhbHVlc1swXVxuXHRcdH07XG5cdH1cblx0aWYgKHZhbHVlcy5zb21lKCh2YWx1ZSkgPT4gaXNSZWFjdGl2ZVN0eWxlVmFsdWUodmFsdWUpIHx8IGlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSh2YWx1ZSkpKSByZXR1cm4ge1xuXHRcdGtpbmQ6IFwidGVtcGxhdGVcIixcblx0XHRiaW5kaW5nOiBTKHN0cmluZ3MsIC4uLnZhbHVlcylcblx0fTtcblx0aWYgKHZhbHVlcy5ldmVyeShpc1N0YXRpY1N0eWxlSW50ZXJwb2xhdGlvbikpIHJldHVybiB7XG5cdFx0a2luZDogXCJzdGF0aWNcIixcblx0XHRjc3NUZXh0OiBqb2luU3RhdGljSW5saW5lU3R5bGUoc3RyaW5ncywgdmFsdWVzKVxuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdGtpbmQ6IFwidGVtcGxhdGVcIixcblx0XHRiaW5kaW5nOiBTKHN0cmluZ3MsIC4uLnZhbHVlcylcblx0fTtcbn07XG52YXIgYmluZFN0eWxlID0gKGVsZW1lbnQsIHN0eWxlZCkgPT4ge1xuXHRjb25zdCBhcHBseSA9IEFycmF5LmlzQXJyYXkoc3R5bGVkKSA/IHN0eWxlZFswXSA6IHN0eWxlZDtcblx0aWYgKHR5cGVvZiBhcHBseSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKCkgPT4ge307XG5cdGNvbnN0IHJlc3VsdCA9IGFwcGx5KGVsZW1lbnQpO1xuXHRyZXR1cm4gKCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgcmVzdWx0ID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdHJlc3VsdCgpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRyZXN1bHQ/LnVuYmluZD8uKCk7XG5cdH07XG59O1xudmFyIGVuc3VyZVJlZ2lzdGVyZWROdW1iZXJQcm9wZXJ0eSA9ICh3aW4sIG5hbWUsIGluaXRpYWxWYWx1ZSkgPT4ge1xuXHRpZiAocmVnaXN0ZXJlZFByb3BlcnRpZXMuaGFzKG5hbWUpKSByZXR1cm47XG5cdHJlZ2lzdGVyZWRQcm9wZXJ0aWVzLmFkZChuYW1lKTtcblx0dHJ5IHtcblx0XHQod2luPy5DU1MgPz8gQ1NTKT8ucmVnaXN0ZXJQcm9wZXJ0eT8uKHtcblx0XHRcdG5hbWUsXG5cdFx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRcdGluaXRpYWxWYWx1ZTogU3RyaW5nKGluaXRpYWxWYWx1ZSksXG5cdFx0XHRpbmhlcml0czogZmFsc2Vcblx0XHR9KTtcblx0fSBjYXRjaCB7fVxufTtcblxuLy8gc3JjL0FuaW1hdGUudHNcbnZhciBwYXJzZVByb3BlcnR5TGlzdCA9IChvcHRpb25zLCBleHRyYSkgPT4ge1xuXHRpZiAoZXh0cmEgaW5zdGFuY2VvZiBNYXAgJiYgZXh0cmEuc2l6ZSA+IDApIHJldHVybiBBcnJheS5mcm9tKGV4dHJhLnZhbHVlcygpKTtcblx0Y29uc3QgZnJvbUtleWZyYW1lcyA9IG9wdGlvbnMua2V5ZnJhbWVzPy5wcm9wZXJ0aWVzO1xuXHRpZiAoZnJvbUtleWZyYW1lcyBpbnN0YW5jZW9mIE1hcCAmJiBmcm9tS2V5ZnJhbWVzLnNpemUgPiAwKSByZXR1cm4gQXJyYXkuZnJvbShmcm9tS2V5ZnJhbWVzLnZhbHVlcygpKTtcblx0Y29uc3QgZnJvbVN0cmluZyA9IFtdO1xuXHRpZiAodHlwZW9mIG9wdGlvbnMucHJvcGVydGllcyA9PSBcInN0cmluZ1wiKSB7XG5cdFx0Y29uc3QgcHJvcHMgPSBvcHRpb25zLnByb3BlcnRpZXM/LnRyaW0/LigpPy5zcGxpdD8uKFwiO1wiKTtcblx0XHRmcm9tU3RyaW5nLnB1c2goLi4uQXJyYXkuZnJvbShwcm9wcyB8fCBbXSk/Lm1hcD8uKCgkcGFpcikgPT4ge1xuXHRcdFx0aWYgKCRwYWlyPy5pbmNsdWRlcz8uKFwiOlwiKSkge1xuXHRcdFx0XHRjb25zdCB2YWx1ZSA9ICgkcGFpcj8uc3BsaXQ/LihcIjpcIikgPz8gW10pPy5zbGljZT8uKDEsIC0xKT8uam9pbj8uKFwiOlwiKTtcblx0XHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0XHRwcm9wZXJ0eTogKCRwYWlyPy5bMF0pPy50cmltPy4oKSxcblx0XHRcdFx0XHR2YWx1ZXM6IFt2YWx1ZT8udHJpbT8uKCldXG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9KT8uZmlsdGVyPy4oKGEpID0+IGEgIT0gbnVsbCkgfHwgW10pO1xuXHRcdHJldHVybiBmcm9tU3RyaW5nO1xuXHR9XG5cdGlmIChBcnJheS5pc0FycmF5KG9wdGlvbnMucHJvcGVydGllcykpIHJldHVybiBvcHRpb25zLnByb3BlcnRpZXMubWFwKChpdGVtLCBpKSA9PiB7XG5cdFx0aWYgKGl0ZW0gJiYgQXJyYXkuaXNBcnJheShpdGVtLnZhbHVlcykgJiYgaXRlbS5wcm9wZXJ0eSkgcmV0dXJuIGl0ZW07XG5cdFx0Y29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGl0ZW0gfHwge30pLmZpbHRlcigoW2tdKSA9PiBrICE9PSBcIm9mZnNldFwiICYmIGsgIT09IFwiZWFzaW5nXCIpO1xuXHRcdGNvbnN0IHZhbHVlID0gZW50cmllc1swXT8uWzFdO1xuXHRcdHJldHVybiB7XG5cdFx0XHRwcm9wZXJ0eTogZW50cmllc1swXT8uWzBdID8/IGBwJHtpfWAsXG5cdFx0XHR2YWx1ZXM6IHZhbHVlID09IG51bGwgPyBbXSA6IEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdXG5cdFx0fTtcblx0fSk7XG5cdGlmIChvcHRpb25zLnByb3BlcnRpZXMgJiYgdHlwZW9mIG9wdGlvbnMucHJvcGVydGllcyA9PT0gXCJvYmplY3RcIikgcmV0dXJuIE9iamVjdC5lbnRyaWVzKG9wdGlvbnMucHJvcGVydGllcykubWFwKChbcHJvcGVydHksIHZhbHVlc10pID0+ICh7XG5cdFx0cHJvcGVydHksXG5cdFx0dmFsdWVzOiBBcnJheS5pc0FycmF5KHZhbHVlcykgPyB2YWx1ZXMgOiBbdmFsdWVzXVxuXHR9KSk7XG5cdHJldHVybiBmcm9tU3RyaW5nO1xufTtcbnZhciBwYXJzZUFuaW1hdGlvblRlbXBsYXRlID0gKHN0cmluZ3MsIHZhbHVlcykgPT4ge1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0bGV0IGZ1bGxUZXh0ID0gXCJcIjtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzdHJpbmdzLmxlbmd0aDsgaSsrKSB7XG5cdFx0ZnVsbFRleHQgKz0gc3RyaW5nc1tpXTtcblx0XHRpZiAoaSA8IHZhbHVlcy5sZW5ndGgpIGZ1bGxUZXh0ICs9IGBfX1NMT1RfJHtpfV9fYDtcblx0fVxuXHRjb25zdCBkZWNsYXJhdGlvbnMgPSBmdWxsVGV4dC5zcGxpdChcIjtcIikubWFwKChzKSA9PiBzLnRyaW0oKSkuZmlsdGVyKEJvb2xlYW4pO1xuXHRmb3IgKGNvbnN0IGRlY2xhcmF0aW9uIG9mIGRlY2xhcmF0aW9ucykge1xuXHRcdGNvbnN0IGNvbG9uSW5kZXggPSBkZWNsYXJhdGlvbi5pbmRleE9mKFwiOlwiKTtcblx0XHRpZiAoY29sb25JbmRleCA9PT0gLTEpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHByb3BlcnR5ID0gZGVjbGFyYXRpb24uc2xpY2UoMCwgY29sb25JbmRleCkudHJpbSgpO1xuXHRcdGNvbnN0IHZhbHVlVGV4dCA9IGRlY2xhcmF0aW9uLnNsaWNlKGNvbG9uSW5kZXggKyAxKS50cmltKCk7XG5cdFx0Y29uc3Qgc2xvdE1hdGNoID0gL19fU0xPVF8oXFxkKylfXy8uZXhlYyh2YWx1ZVRleHQpO1xuXHRcdGlmICghc2xvdE1hdGNoKSBjb250aW51ZTtcblx0XHRjb25zdCBzbG90VmFsdWUgPSB2YWx1ZXNbcGFyc2VJbnQoc2xvdE1hdGNoWzFdLCAxMCldO1xuXHRcdGlmICghQXJyYXkuaXNBcnJheShzbG90VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBBXFxgJHtwcm9wZXJ0eX1cXGAgZXhwZWN0cyBhbiBhcnJheSBvZiB2YWx1ZXMsIGdvdCAke3R5cGVvZiBzbG90VmFsdWV9YCk7XG5cdFx0cHJvcGVydGllcy5zZXQocHJvcGVydHksIHtcblx0XHRcdHByb3BlcnR5LFxuXHRcdFx0dmFsdWVzOiBzbG90VmFsdWVcblx0XHR9KTtcblx0fVxuXHRyZXR1cm4geyBwcm9wZXJ0aWVzIH07XG59O1xudmFyIHByb2Nlc3NBbmltYXRpb25WYWx1ZXMgPSAodmFsdWVzKSA9PiB7XG5cdGNvbnN0IHJlc29sdmVkID0gW107XG5cdGNvbnN0IHJlYWN0aXZlSW5kaWNlcyA9IFtdO1xuXHRsZXQgaGFzUmVhY3RpdmUgPSBmYWxzZTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCB2YWx1ZSA9IHZhbHVlc1tpXTtcblx0XHRpZiAoaXNSZWFjdGl2ZVN0eWxlVmFsdWUodmFsdWUpKSB7XG5cdFx0XHRoYXNSZWFjdGl2ZSA9IHRydWU7XG5cdFx0XHRyZWFjdGl2ZUluZGljZXMucHVzaChpKTtcblx0XHRcdHJlc29sdmVkLnB1c2godmFsdWUudmFsdWUpO1xuXHRcdH0gZWxzZSBpZiAoaXNOYXRpdmVDU1NTdHlsZVZhbHVlKHZhbHVlKSkgcmVzb2x2ZWQucHVzaCh2YWx1ZSk7XG5cdFx0ZWxzZSByZXNvbHZlZC5wdXNoKHZhbHVlKTtcblx0fVxuXHRyZXR1cm4ge1xuXHRcdHJlc29sdmVkLFxuXHRcdGhhc1JlYWN0aXZlLFxuXHRcdHJlYWN0aXZlSW5kaWNlc1xuXHR9O1xufTtcbnZhciBidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcyA9IChvcHRpb25zLCBleHRyYSkgPT4ge1xuXHRjb25zdCBnbG9iYWxPZmZzZXRzID0gb3B0aW9ucz8ub2Zmc2V0cztcblx0Y29uc3QgcHJvcGVydHlMaXN0ID0gcGFyc2VQcm9wZXJ0eUxpc3Qob3B0aW9ucywgZXh0cmEpO1xuXHRpZiAocHJvcGVydHlMaXN0Lmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IEVycm9yKFwiTm8gYW5pbWF0YWJsZSBwcm9wZXJ0aWVzIGZvdW5kIGluIEEgdGVtcGxhdGVcIik7XG5cdGNvbnN0IG1heExlbmd0aCA9IE1hdGgubWF4KC4uLnByb3BlcnR5TGlzdC5tYXAoKHApID0+IHAudmFsdWVzLmxlbmd0aCkpO1xuXHRjb25zdCBvZmZzZXRzID0gKGdsb2JhbE9mZnNldHM/Lmxlbmd0aCA+IDEgPyBnbG9iYWxPZmZzZXRzIDogbnVsbCkgfHwgQXJyYXkuZnJvbSh7IGxlbmd0aDogbWF4TGVuZ3RoIH0sIChfLCBpKSA9PiBpIC8gKG1heExlbmd0aCAtIDEpKTtcblx0Y29uc3QgZnJhbWVzID0gW107XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgbWF4TGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBmcmFtZSA9IHsgb2Zmc2V0OiBvZmZzZXRzW2ldID8/IGkgLyAobWF4TGVuZ3RoIC0gMSkgfTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgcHJvcGVydHlMaXN0KSB7XG5cdFx0XHRjb25zdCB7IHJlc29sdmVkIH0gPSBwcm9jZXNzQW5pbWF0aW9uVmFsdWVzKHByb3AudmFsdWVzKTtcblx0XHRcdGNvbnN0IGtlYmFiUHJvcCA9IGNhbWVsVG9LZWJhYihwcm9wLnByb3BlcnR5KTtcblx0XHRcdGxldCB2YWx1ZSA9IHJlc29sdmVkW01hdGgubWluKGksIHJlc29sdmVkLmxlbmd0aCAtIDEpXTtcblx0XHRcdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsdWUpKSB2YWx1ZSA9IFN0cmluZyh2YWx1ZSk7XG5cdFx0XHRmcmFtZVtrZWJhYlByb3BdID0gdmFsdWU7XG5cdFx0fVxuXHRcdGZyYW1lcy5wdXNoKGZyYW1lKTtcblx0fVxuXHRyZXR1cm4gZnJhbWVzO1xufTtcbnZhciBidWlsZEFuaW1hdGlvblRpbWluZyA9IChvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGR1cmF0aW9uID0gcGFyc2VUaW1lKG9wdGlvbnMuZHVyYXRpb24gPz8gMzAwKTtcblx0Y29uc3QgZGVsYXkgPSBwYXJzZVRpbWUob3B0aW9ucy5kZWxheSA/PyAwKTtcblx0Y29uc3QgaXRlcmF0aW9ucyA9IG5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50KG9wdGlvbnMuaXRlcmF0aW9uQ291bnQpO1xuXHRyZXR1cm4ge1xuXHRcdGR1cmF0aW9uLFxuXHRcdGRlbGF5LFxuXHRcdGNvbXBvc2l0ZTogb3B0aW9ucy5jb21wb3NpdGUgfHwgXCJyZXBsYWNlXCIsXG5cdFx0aXRlcmF0aW9uczogaXRlcmF0aW9ucyA9PT0gXCJJbmZpbml0eVwiID8gSW5maW5pdHkgOiBpdGVyYXRpb25zLFxuXHRcdGZpbGw6IG9wdGlvbnMuZmlsbE1vZGUgPz8gXCJub25lXCIsXG5cdFx0ZGlyZWN0aW9uOiBvcHRpb25zLmRpcmVjdGlvbiA/PyBcIm5vcm1hbFwiLFxuXHRcdGVhc2luZzogdHlwZW9mIG9wdGlvbnMuZWFzaW5nID09PSBcInN0cmluZ1wiID8gb3B0aW9ucy5lYXNpbmcgOiBcImxpbmVhclwiLFxuXHRcdHRpbWVsaW5lOiBvcHRpb25zLnRpbWVsaW5lXG5cdH07XG59O1xudmFyIGNyZWF0ZVJlYWN0aXZlQW5pbWF0aW9uID0gKGVsZW1lbnQsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgcHJvcGVydHlMaXN0ID0gcGFyc2VQcm9wZXJ0eUxpc3Qob3B0aW9ucyk7XG5cdGNvbnN0IHN1YnNjcmlwdGlvbnMgPSBbXTtcblx0Y29uc3QgZnJhbWVzID0gYnVpbGRXZWJBbmltYXRpb25LZXlmcmFtZXMob3B0aW9ucyk7XG5cdGNvbnN0IHRpbWluZyA9IGJ1aWxkQW5pbWF0aW9uVGltaW5nKG9wdGlvbnMpO1xuXHRjb25zdCBhbmltYXRpb24gPSBlbGVtZW50LmFuaW1hdGUoZnJhbWVzLCB0aW1pbmcpO1xuXHRmb3IgKGNvbnN0IHByb3Agb2YgcHJvcGVydHlMaXN0KSB7XG5cdFx0Y29uc3QgeyBoYXNSZWFjdGl2ZSwgcmVhY3RpdmVJbmRpY2VzIH0gPSBwcm9jZXNzQW5pbWF0aW9uVmFsdWVzKHByb3AudmFsdWVzKTtcblx0XHRpZiAoIWhhc1JlYWN0aXZlKSBjb250aW51ZTtcblx0XHRmb3IgKGNvbnN0IGluZGV4IG9mIHJlYWN0aXZlSW5kaWNlcykge1xuXHRcdFx0Y29uc3QgcmVhY3RpdmVWYWx1ZSA9IHByb3AudmFsdWVzW2luZGV4XTtcblx0XHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IGJpbmRXaXRoKGVsZW1lbnQsIGAtLWFuaW0tJHtwcm9wLnByb3BlcnR5fS0ke2luZGV4fWAsIHJlYWN0aXZlVmFsdWUsICgpID0+IHtcblx0XHRcdFx0Y29uc3QgbmV3RnJhbWVzID0gYnVpbGRXZWJBbmltYXRpb25LZXlmcmFtZXMob3B0aW9ucyk7XG5cdFx0XHRcdGNvbnN0IGN1cnJlbnRUaW1lID0gYW5pbWF0aW9uLmN1cnJlbnRUaW1lO1xuXHRcdFx0XHRhbmltYXRpb24uZWZmZWN0ID0gbmV3IEtleWZyYW1lRWZmZWN0KGVsZW1lbnQsIG5ld0ZyYW1lcywgdGltaW5nKTtcblx0XHRcdFx0aWYgKGN1cnJlbnRUaW1lICE9PSBudWxsKSBhbmltYXRpb24uY3VycmVudFRpbWUgPSBjdXJyZW50VGltZTtcblx0XHRcdH0pO1xuXHRcdFx0c3Vic2NyaXB0aW9ucy5wdXNoKHN1YnNjcmlwdGlvbik7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHRcdHN1YnNjcmlwdGlvbnMuZm9yRWFjaCgoc3ViKSA9PiBzdWIoKSk7XG5cdH07XG5cdHJldHVybiB7XG5cdFx0YW5pbWF0aW9uLFxuXHRcdGNsZWFudXBcblx0fTtcbn07XG52YXIgQSA9IChzdHJpbmdzLCAuLi52YWx1ZXMpID0+IHtcblx0cmV0dXJuIHBhcnNlQW5pbWF0aW9uVGVtcGxhdGUoc3RyaW5ncywgdmFsdWVzKTtcbn07XG52YXIgZG9BbmltYXRpb24gPSAoZWxlbWVudCwgY29uZmlnLCBrZXlmcmFtZXMpID0+IHtcblx0Y29uc3QgY2FuQW5pbWF0ZSA9IGVsZW1lbnQgIT0gbnVsbCAmJiB0eXBlb2YgZWxlbWVudC5hbmltYXRlID09PSBcImZ1bmN0aW9uXCI7XG5cdGlmICghKHR5cGVvZiBFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiICYmIGVsZW1lbnQgaW5zdGFuY2VvZiBFbGVtZW50KSAmJiAhY2FuQW5pbWF0ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcImRvQW5pbWF0aW9uIHJlcXVpcmVzIGFuIEVsZW1lbnRcIik7XG5cdGlmIChwYXJzZVByb3BlcnR5TGlzdChjb25maWcsIGtleWZyYW1lcykuc29tZSgocHJvcCkgPT4ge1xuXHRcdGNvbnN0IHsgaGFzUmVhY3RpdmUgfSA9IHByb2Nlc3NBbmltYXRpb25WYWx1ZXMocHJvcC52YWx1ZXMpO1xuXHRcdHJldHVybiBoYXNSZWFjdGl2ZTtcblx0fSkpIHJldHVybiBjcmVhdGVSZWFjdGl2ZUFuaW1hdGlvbihlbGVtZW50LCBjb25maWcpO1xuXHRjb25zdCBmcmFtZXMgPSBidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcyhjb25maWcsIGtleWZyYW1lcyk7XG5cdGNvbnN0IHRpbWluZyA9IGJ1aWxkQW5pbWF0aW9uVGltaW5nKGNvbmZpZyk7XG5cdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZShmcmFtZXMsIHRpbWluZyk7XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdGFuaW1hdGlvbixcblx0XHRjbGVhbnVwXG5cdH07XG59O1xudmFyIGFuaW1hdGUgPSAoZWxlbWVudCwgb3B0aW9ucykgPT4ge1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgcmVjb3JkID0gb3B0aW9ucy5wcm9wZXJ0aWVzO1xuXHRpZiAocmVjb3JkID09IG51bGwgfHwgdHlwZW9mIHJlY29yZCA9PT0gXCJzdHJpbmdcIiB8fCBBcnJheS5pc0FycmF5KHJlY29yZCkpIHJldHVybiBkb0FuaW1hdGlvbihlbGVtZW50LCBvcHRpb25zKTtcblx0Zm9yIChjb25zdCBbcHJvcGVydHksIHZhbHVlc10gb2YgT2JqZWN0LmVudHJpZXMocmVjb3JkKSkge1xuXHRcdGlmICghQXJyYXkuaXNBcnJheSh2YWx1ZXMpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBhbmltYXRlKCkgZXhwZWN0cyBhcnJheXMgb2YgdmFsdWVzLCBnb3QgJHt0eXBlb2YgdmFsdWVzfSBmb3IgJHtwcm9wZXJ0eX1gKTtcblx0XHRwcm9wZXJ0aWVzLnNldChwcm9wZXJ0eSwge1xuXHRcdFx0cHJvcGVydHksXG5cdFx0XHR2YWx1ZXNcblx0XHR9KTtcblx0fVxuXHRyZXR1cm4gZG9BbmltYXRpb24oZWxlbWVudCwgeyAuLi5vcHRpb25zIH0sIHByb3BlcnRpZXMpO1xufTtcbnZhciBkZWZpbmVBbmltYXRpb24gPSAob3B0aW9ucykgPT4ge1xuXHRyZXR1cm4gKGVsZW1lbnQpID0+IHtcblx0XHRyZXR1cm4gZG9BbmltYXRpb24oZWxlbWVudCwgb3B0aW9ucyk7XG5cdH07XG59O1xudmFyIHNlcXVlbmNlQW5pbWF0aW9ucyA9IGFzeW5jIChlbGVtZW50LCBzZXF1ZW5jZSkgPT4ge1xuXHRmb3IgKGNvbnN0IGNvbmZpZyBvZiBzZXF1ZW5jZSkge1xuXHRcdGNvbnN0IHsgYW5pbWF0aW9uIH0gPSBkb0FuaW1hdGlvbihlbGVtZW50LCBjb25maWcpO1xuXHRcdGF3YWl0IGFuaW1hdGlvbi5maW5pc2hlZDtcblx0fVxufTtcbnZhciBwYXJhbGxlbEFuaW1hdGlvbnMgPSAoZWxlbWVudCwgYW5pbWF0aW9ucykgPT4ge1xuXHRjb25zdCByZXN1bHRzID0gYW5pbWF0aW9ucy5tYXAoKGNvbmZpZykgPT4gZG9BbmltYXRpb24oZWxlbWVudCwgY29uZmlnKSk7XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0cmVzdWx0cy5mb3JFYWNoKChyKSA9PiByLmNsZWFudXAoKSk7XG5cdH07XG5cdHJldHVybiB7XG5cdFx0YW5pbWF0aW9uczogcmVzdWx0cy5tYXAoKHIpID0+IHIuYW5pbWF0aW9uKSxcblx0XHRjbGVhbnVwXG5cdH07XG59O1xudmFyIHN0YWdnZXJBbmltYXRpb24gPSAoZWxlbWVudHMsIG9wdGlvbnMsIHN0YWdnZXJEZWxheSA9IDEwMCkgPT4ge1xuXHRyZXR1cm4gZWxlbWVudHMubWFwKChlbGVtZW50LCBpbmRleCkgPT4ge1xuXHRcdGNvbnN0IGRlbGF5ID0gcGFyc2VUaW1lKG9wdGlvbnM/LmRlbGF5ID8/IDApICsgaW5kZXggKiBzdGFnZ2VyRGVsYXk7XG5cdFx0cmV0dXJuIGRvQW5pbWF0aW9uKGVsZW1lbnQsIHtcblx0XHRcdC4uLm9wdGlvbnMsXG5cdFx0XHRkZWxheVxuXHRcdH0pO1xuXHR9KTtcbn07XG5cbi8vIHNyYy9jc3MtYW5pbWF0aW9uLnRzXG52YXIgaXNSZWFjdGl2ZVRyaWdnZXIgPSAodCkgPT4gdCAhPSBudWxsICYmIHR5cGVvZiB0ID09PSBcIm9iamVjdFwiICYmICFpc1Njcm9sbERyaXZlbih0KSAmJiAhaXNWaWV3RHJpdmVuKHQpICYmIFwidmFsdWVcIiBpbiB0O1xudmFyIGFzUHJvcGVydHlMaXN0ID0gKG9wdGlvbnMpID0+IHtcblx0Y29uc3Qga2YgPSBvcHRpb25zLmtleWZyYW1lcz8ucHJvcGVydGllcztcblx0aWYgKGtmIGluc3RhbmNlb2YgTWFwKSByZXR1cm4gQXJyYXkuZnJvbShrZi52YWx1ZXMoKSk7XG5cdGNvbnN0IHByb3BzID0gb3B0aW9ucy5wcm9wZXJ0aWVzO1xuXHRpZiAodHlwZW9mIHByb3BzID09PSBcInN0cmluZ1wiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwic3RyaW5nIHByb3BlcnRpZXMgYXJlIG5vdCB1c2VkIG9uIHRoZSBDU1MgY29tcGlsZSBwYXRoXCIpO1xuXHRpZiAoQXJyYXkuaXNBcnJheShwcm9wcykpIHJldHVybiBwcm9wcy5tYXAoKGl0ZW0sIGkpID0+IHtcblx0XHRpZiAoaXRlbSAmJiBBcnJheS5pc0FycmF5KGl0ZW0udmFsdWVzKSAmJiBpdGVtLnByb3BlcnR5KSByZXR1cm4gaXRlbTtcblx0XHRjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoaXRlbSB8fCB7fSkuZmlsdGVyKChba10pID0+IGsgIT09IFwib2Zmc2V0XCIgJiYgayAhPT0gXCJlYXNpbmdcIik7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHByb3BlcnR5OiBlbnRyaWVzWzBdPy5bMF0gPz8gYHAke2l9YCxcblx0XHRcdHZhbHVlczogZW50cmllc1swXSA/IFtlbnRyaWVzWzBdWzFdXSA6IFtdXG5cdFx0fTtcblx0fSk7XG5cdGlmIChwcm9wcyAmJiB0eXBlb2YgcHJvcHMgPT09IFwib2JqZWN0XCIpIHJldHVybiBPYmplY3QuZW50cmllcyhwcm9wcykubWFwKChbcHJvcGVydHksIHZhbHVlc10pID0+ICh7XG5cdFx0cHJvcGVydHksXG5cdFx0dmFsdWVzOiBBcnJheS5pc0FycmF5KHZhbHVlcykgPyB2YWx1ZXMgOiBbdmFsdWVzXVxuXHR9KSk7XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoXCJObyBhbmltYXRhYmxlIHByb3BlcnRpZXNcIik7XG59O1xudmFyIHNlcmlhbGl6ZVZhbHVlID0gKHZhbHVlKSA9PiB7XG5cdGlmICh2YWx1ZSA9PSBudWxsKSByZXR1cm4gXCJcIjtcblx0Y29uc3QgaXNFbGVtZW50ID0gdHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBFbGVtZW50O1xuXHRpZiAodHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIFwidmFsdWVcIiBpbiB2YWx1ZSAmJiAhaXNFbGVtZW50KSByZXR1cm4gU3RyaW5nKHZhbHVlLnZhbHVlID8/IFwiXCIpO1xuXHRyZXR1cm4gU3RyaW5nKHZhbHVlKTtcbn07XG52YXIgY29tcGlsZUtleWZyYW1lc0NzcyA9IChvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGxpc3QgPSBhc1Byb3BlcnR5TGlzdChvcHRpb25zKTtcblx0Y29uc3QgbWF4TGVuZ3RoID0gTWF0aC5tYXgoMiwgLi4ubGlzdC5tYXAoKHApID0+IHAudmFsdWVzLmxlbmd0aCkpO1xuXHRjb25zdCBvZmZzZXRzID0gb3B0aW9ucy5vZmZzZXRzID8/IEFycmF5LmZyb20oeyBsZW5ndGg6IG1heExlbmd0aCB9LCAoXywgaSkgPT4gaSAvIChtYXhMZW5ndGggLSAxKSk7XG5cdGNvbnN0IGZyYW1lcyA9IFtdO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IG1heExlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgZGVjbHMgPSBbXTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgbGlzdCkge1xuXHRcdFx0Y29uc3QgcmF3ID0gcHJvcC52YWx1ZXNbTWF0aC5taW4oaSwgcHJvcC52YWx1ZXMubGVuZ3RoIC0gMSldO1xuXHRcdFx0ZGVjbHMucHVzaChgJHtjYW1lbFRvS2ViYWIocHJvcC5wcm9wZXJ0eSl9OiAke3NlcmlhbGl6ZVZhbHVlKHJhdyl9YCk7XG5cdFx0fVxuXHRcdGNvbnN0IHBjdCA9IE1hdGgucm91bmQoKG9mZnNldHNbaV0gPz8gaSAvIChtYXhMZW5ndGggLSAxKSkgKiAxMDApO1xuXHRcdGZyYW1lcy5wdXNoKGAke3BjdH0lIHsgJHtkZWNscy5qb2luKFwiOyBcIil9OyB9YCk7XG5cdH1cblx0Y29uc3QgZmluZ2VycHJpbnQgPSBmcmFtZXMuam9pbihcInxcIik7XG5cdGxldCBoYXNoID0gMDtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBmaW5nZXJwcmludC5sZW5ndGg7IGkrKykgaGFzaCA9IGhhc2ggKiAzMSArIGZpbmdlcnByaW50LmNoYXJDb2RlQXQoaSkgfCAwO1xuXHRjb25zdCBuYW1lID0gYGZlc3QtYW5pbS0keyhoYXNoID4+PiAwKS50b1N0cmluZygzNil9YDtcblx0cmV0dXJuIHtcblx0XHRuYW1lLFxuXHRcdGNzc1RleHQ6IGBAa2V5ZnJhbWVzICR7bmFtZX0ge1xcbiR7ZnJhbWVzLmpvaW4oXCJcXG5cIil9XFxufWAsXG5cdFx0ZmluZ2VycHJpbnRcblx0fTtcbn07XG52YXIgY29tcGlsZVRyaWdnZXJDc3MgPSAoc2VsZWN0b3IsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgdHJpZ2dlciA9IG9wdGlvbnMudHJpZ2dlciA/PyBcIm1vdW50XCI7XG5cdGlmIChpc1JlYWN0aXZlVHJpZ2dlcih0cmlnZ2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlYWN0aXZlIHsgdmFsdWUgfSB0cmlnZ2VyIGlzIG5vdCB2YWxpZCBvbiB0aGUgQ1NTIHBhdGhcIik7XG5cdGNvbnN0IGNvbXBpbGVkID0gY29tcGlsZUtleWZyYW1lc0NzcyhvcHRpb25zKTtcblx0Y29uc3QgZHVyYXRpb24gPSBgJHtwYXJzZVRpbWUob3B0aW9ucy5kdXJhdGlvbiwgMzAwKX1tc2A7XG5cdGNvbnN0IGRlbGF5ID0gYCR7cGFyc2VUaW1lKG9wdGlvbnMuZGVsYXksIDApfW1zYDtcblx0Y29uc3QgaXRlcmF0aW9ucyA9IG5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50KG9wdGlvbnMuaXRlcmF0aW9uQ291bnQpO1xuXHRjb25zdCBwcm9wZXJ0aWVzID0ge1xuXHRcdFwiYW5pbWF0aW9uLW5hbWVcIjogY29tcGlsZWQubmFtZSxcblx0XHRcImFuaW1hdGlvbi1kdXJhdGlvblwiOiBkdXJhdGlvbixcblx0XHRcImFuaW1hdGlvbi1kZWxheVwiOiBkZWxheSxcblx0XHRcImFuaW1hdGlvbi1pdGVyYXRpb24tY291bnRcIjogaXRlcmF0aW9ucyA9PT0gXCJJbmZpbml0eVwiIHx8IGl0ZXJhdGlvbnMgPT09IEluZmluaXR5ID8gXCJpbmZpbml0ZVwiIDogU3RyaW5nKGl0ZXJhdGlvbnMpLFxuXHRcdFwiYW5pbWF0aW9uLWRpcmVjdGlvblwiOiBvcHRpb25zLmRpcmVjdGlvbiA/PyBcIm5vcm1hbFwiLFxuXHRcdFwiYW5pbWF0aW9uLWZpbGwtbW9kZVwiOiBvcHRpb25zLmZpbGxNb2RlID8/IFwibm9uZVwiLFxuXHRcdFwiYW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvblwiOiB0eXBlb2Ygb3B0aW9ucy5lYXNpbmcgPT09IFwic3RyaW5nXCIgPyBvcHRpb25zLmVhc2luZyA6IFwibGluZWFyXCJcblx0fTtcblx0aWYgKHRyaWdnZXIgPT09IFwiaG92ZXJcIikge1xuXHRcdGlmIChvcHRpb25zLnJldmVyc2VPbkV4aXQpIHByb3BlcnRpZXNbXCJhbmltYXRpb24tdHJpZ2dlclwiXSA9IGAke0FOSU1fVFJJR0dFUl9OQU1FfSBwbGF5LWJhY2t3YXJkc2A7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yOiBgJHtzZWxlY3Rvcn06aG92ZXJgLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwiZm9jdXNcIikgcmV0dXJuIHtcblx0XHRzZWxlY3RvcjogYCR7c2VsZWN0b3J9OmZvY3VzYCxcblx0XHRwcm9wZXJ0aWVzXG5cdH07XG5cdGlmICh0cmlnZ2VyID09PSBcInNob3dcIikgcmV0dXJuIHtcblx0XHRzZWxlY3RvcjogYCR7c2VsZWN0b3J9Om5vdChbZGF0YS1oaWRkZW5dKWAsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xuXHRpZiAodHJpZ2dlciA9PT0gXCJoaWRlXCIpIHJldHVybiB7XG5cdFx0c2VsZWN0b3I6IGAke3NlbGVjdG9yfVtkYXRhLWhpZGRlbl1gLFxuXHRcdHByb3BlcnRpZXNcblx0fTtcblx0aWYgKHRyaWdnZXIgPT09IFwicmVtb3ZlXCIpIHJldHVybiB7XG5cdFx0c2VsZWN0b3I6IGAke3NlbGVjdG9yfVtkYXRhLXJlbW92aW5nXWAsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xuXHRpZiAodHJpZ2dlciA9PT0gXCJtYW51YWxcIikge1xuXHRcdHByb3BlcnRpZXNbXCJhbmltYXRpb24tcGxheS1zdGF0ZVwiXSA9IFwicGF1c2VkXCI7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwiY2xpY2tcIikge1xuXHRcdHByb3BlcnRpZXNbXCJldmVudC10cmlnZ2VyXCJdID0gYCR7QU5JTV9UUklHR0VSX05BTUV9IGNsaWNrYDtcblx0XHRwcm9wZXJ0aWVzW1wiYW5pbWF0aW9uLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gcGxheWA7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwidmlzaWJsZVwiKSB7XG5cdFx0cHJvcGVydGllc1tcInRpbWVsaW5lLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gdmlldyBjb250YWluYDtcblx0XHRwcm9wZXJ0aWVzW1wiYW5pbWF0aW9uLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gcGxheWA7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKGlzU2Nyb2xsRHJpdmVuKHRyaWdnZXIpIHx8IGlzVmlld0RyaXZlbih0cmlnZ2VyKSkge1xuXHRcdGNvbnN0IGtpbmQgPSBpc1ZpZXdEcml2ZW4odHJpZ2dlcikgPyBcInZpZXdcIiA6IFwic2Nyb2xsXCI7XG5cdFx0cHJvcGVydGllc1tcInRpbWVsaW5lLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gJHtraW5kfWA7XG5cdFx0aWYgKHRyaWdnZXIucmFuZ2VTdGFydCkgcHJvcGVydGllc1tcImFuaW1hdGlvbi1yYW5nZS1zdGFydFwiXSA9IHRyaWdnZXIucmFuZ2VTdGFydDtcblx0XHRpZiAodHJpZ2dlci5yYW5nZUVuZCkgcHJvcGVydGllc1tcImFuaW1hdGlvbi1yYW5nZS1lbmRcIl0gPSB0cmlnZ2VyLnJhbmdlRW5kO1xuXHRcdHJldHVybiB7XG5cdFx0XHRzZWxlY3Rvcixcblx0XHRcdHByb3BlcnRpZXNcblx0XHR9O1xuXHR9XG5cdHJldHVybiB7XG5cdFx0c2VsZWN0b3IsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xufTtcbnZhciByZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0ID0gKHRhcmdldCwgb3B0aW9ucykgPT4ge1xuXHRpZiAodHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcImJpbmRDc3NBbmltYXRpb24gZG9lcyBub3QgYWNjZXB0IEVsZW1lbnRcIik7XG5cdGlmICh0eXBlb2YgQ1NTU3R5bGVEZWNsYXJhdGlvbiAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0YXJnZXQgaW5zdGFuY2VvZiBDU1NTdHlsZURlY2xhcmF0aW9uKSB7XG5cdFx0Y29uc3QgcnVsZSA9IHRhcmdldC5wYXJlbnRSdWxlO1xuXHRcdGlmICghcnVsZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1N0eWxlRGVjbGFyYXRpb24gaGFzIG5vIHBhcmVudFJ1bGVcIik7XG5cdFx0cmV0dXJuIHJlc29sdmVDc3NBbmltYXRpb25UYXJnZXQocnVsZSwgb3B0aW9ucyk7XG5cdH1cblx0aWYgKHR5cGVvZiBDU1NTdHlsZVJ1bGUgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgQ1NTU3R5bGVSdWxlKSB7XG5cdFx0Y29uc3Qgc2hlZXQgPSB0YXJnZXQucGFyZW50U3R5bGVTaGVldDtcblx0XHRpZiAoIXNoZWV0KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTU3R5bGVSdWxlIGhhcyBubyBwYXJlbnRTdHlsZVNoZWV0XCIpO1xuXHRcdHJldHVybiB7XG5cdFx0XHRzaGVldCxcblx0XHRcdHJ1bGU6IHRhcmdldCxcblx0XHRcdHNlbGVjdG9yOiB0YXJnZXQuc2VsZWN0b3JUZXh0XG5cdFx0fTtcblx0fVxuXHRpZiAodHlwZW9mIENTU1N0eWxlU2hlZXQgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgQ1NTU3R5bGVTaGVldCkge1xuXHRcdGNvbnN0IHNlbGVjdG9yID0gb3B0aW9ucy5zZWxlY3Rvcjtcblx0XHRpZiAoIXNlbGVjdG9yKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTU3R5bGVTaGVldCBiaW5kIHJlcXVpcmVzIG9wdGlvbnMuc2VsZWN0b3JcIik7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNoZWV0OiB0YXJnZXQsXG5cdFx0XHRydWxlOiBudWxsLFxuXHRcdFx0c2VsZWN0b3Jcblx0XHR9O1xuXHR9XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoXCJiaW5kQ3NzQW5pbWF0aW9uIHRhcmdldCBtdXN0IGJlIGEgQ1NTU3R5bGVSdWxlLCBDU1NTdHlsZVNoZWV0LCBvciBDU1NTdHlsZURlY2xhcmF0aW9uXCIpO1xufTtcbnZhciBkZWNsYXJhdGlvbnNUb1RleHQgPSAocHJvcGVydGllcykgPT4gT2JqZWN0LmVudHJpZXMocHJvcGVydGllcykubWFwKChbaywgdl0pID0+IGAke2t9OiAke3Z9O2ApLmpvaW4oXCIgXCIpO1xudmFyIGJpbmRDc3NBbmltYXRpb24gPSAodGFyZ2V0LCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGNvbXBpbGVkID0gY29tcGlsZUtleWZyYW1lc0NzcyhvcHRpb25zKTtcblx0bGV0IHNoZWV0O1xuXHRsZXQgc2VsZWN0b3I7XG5cdGlmICh0YXJnZXQgJiYgdHlwZW9mIHRhcmdldC5pbnNlcnRSdWxlID09PSBcImZ1bmN0aW9uXCIgJiYgdGFyZ2V0LmNzc1J1bGVzICYmIG9wdGlvbnMuc2VsZWN0b3IpIHtcblx0XHRzaGVldCA9IHRhcmdldDtcblx0XHRzZWxlY3RvciA9IG9wdGlvbnMuc2VsZWN0b3I7XG5cdH0gZWxzZSB7XG5cdFx0Y29uc3QgcmVzb2x2ZWQgPSByZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0KHRhcmdldCwgb3B0aW9ucyk7XG5cdFx0c2hlZXQgPSByZXNvbHZlZC5zaGVldDtcblx0XHRzZWxlY3RvciA9IHJlc29sdmVkLnNlbGVjdG9yO1xuXHR9XG5cdGNvbnN0IHRyaWdnZXIgPSBjb21waWxlVHJpZ2dlckNzcyhzZWxlY3Rvciwgb3B0aW9ucyk7XG5cdGNvbnN0IGxheWVyID0gZ2V0T3JDcmVhdGVMYXllclJ1bGUoc2hlZXQsIFwidXgtYW5pbVwiKSA/PyBzaGVldDtcblx0Y29uc3QgaG9zdCA9IGxheWVyLmluc2VydFJ1bGUgPyBsYXllciA6IHNoZWV0O1xuXHRsZXQgZW50cnkgPSBhbmltS2V5ZnJhbWVSZWZzLmdldChjb21waWxlZC5maW5nZXJwcmludCk7XG5cdGlmICghZW50cnkpIHtcblx0XHRob3N0Lmluc2VydFJ1bGUoY29tcGlsZWQuY3NzVGV4dCwgaG9zdC5jc3NSdWxlcz8ubGVuZ3RoID8/IDApO1xuXHRcdGNvbnN0IGtleWZyYW1lc1J1bGUgPSBob3N0LmNzc1J1bGVzPy5baG9zdC5jc3NSdWxlcy5sZW5ndGggLSAxXTtcblx0XHRlbnRyeSA9IHtcblx0XHRcdG5hbWU6IGNvbXBpbGVkLm5hbWUsXG5cdFx0XHRjb3VudDogMCxcblx0XHRcdGtleWZyYW1lc1J1bGUsXG5cdFx0XHRob3N0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0XHRcdGhvc3RDb3VudHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKClcblx0XHR9O1xuXHRcdGFuaW1LZXlmcmFtZVJlZnMuc2V0KGNvbXBpbGVkLmZpbmdlcnByaW50LCBlbnRyeSk7XG5cdH0gZWxzZSBpZiAoIWVudHJ5Lmhvc3RzLmhhcyhob3N0KSkge1xuXHRcdGhvc3QuaW5zZXJ0UnVsZShjb21waWxlZC5jc3NUZXh0LCBob3N0LmNzc1J1bGVzPy5sZW5ndGggPz8gMCk7XG5cdFx0aWYgKCFlbnRyeS5rZXlmcmFtZXNSdWxlKSBlbnRyeS5rZXlmcmFtZXNSdWxlID0gaG9zdC5jc3NSdWxlcz8uW2hvc3QuY3NzUnVsZXMubGVuZ3RoIC0gMV07XG5cdH1cblx0ZW50cnkuaG9zdENvdW50cyA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0ZW50cnkuY291bnQgKz0gMTtcblx0ZW50cnkuaG9zdHMuYWRkKGhvc3QpO1xuXHRlbnRyeS5ob3N0Q291bnRzLnNldChob3N0LCAoZW50cnkuaG9zdENvdW50cy5nZXQoaG9zdCkgPz8gMCkgKyAxKTtcblx0Y29uc3QgY29tcGFuaW9uVGV4dCA9IGAke3RyaWdnZXIuc2VsZWN0b3J9IHsgJHtkZWNsYXJhdGlvbnNUb1RleHQodHJpZ2dlci5wcm9wZXJ0aWVzKX0gfWA7XG5cdGNvbnN0IGNvbXBhbmlvbkluZGV4ID0gaG9zdC5pbnNlcnRSdWxlKGNvbXBhbmlvblRleHQsIGhvc3QuY3NzUnVsZXM/Lmxlbmd0aCA/PyAwKTtcblx0Y29uc3QgY29tcGFuaW9uUnVsZSA9IGhvc3QuY3NzUnVsZXM/Lltjb21wYW5pb25JbmRleF07XG5cdGNvbnN0IGRlbGV0ZUtleWZyYW1lc0Zyb20gPSAoc2hlZXRIb3N0KSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldEhvc3QuY3NzUnVsZXMgfHwgW10pO1xuXHRcdFx0bGV0IGlkeCA9IHJ1bGVzLmluZGV4T2YoZW50cnkua2V5ZnJhbWVzUnVsZSk7XG5cdFx0XHRpZiAoaWR4IDwgMCkgaWR4ID0gcnVsZXMuZmluZEluZGV4KChyKSA9PiBTdHJpbmcocj8uY3NzVGV4dCB8fCBcIlwiKS5pbmNsdWRlcyhgQGtleWZyYW1lcyAke2VudHJ5Lm5hbWV9YCkpO1xuXHRcdFx0aWYgKGlkeCA+PSAwKSBzaGVldEhvc3QuZGVsZXRlUnVsZShpZHgpO1xuXHRcdH0gY2F0Y2gge31cblx0fTtcblx0bGV0IGRlYWQgPSBmYWxzZTtcblx0cmV0dXJuICgpID0+IHtcblx0XHRpZiAoZGVhZCkgcmV0dXJuO1xuXHRcdGRlYWQgPSB0cnVlO1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBpZHggPSBBcnJheS5mcm9tKGhvc3QuY3NzUnVsZXMgfHwgW10pLmluZGV4T2YoY29tcGFuaW9uUnVsZSk7XG5cdFx0XHRpZiAoaWR4ID49IDApIGhvc3QuZGVsZXRlUnVsZShpZHgpO1xuXHRcdH0gY2F0Y2gge31cblx0XHRlbnRyeS5jb3VudCAtPSAxO1xuXHRcdGNvbnN0IG5leHRIb3N0Q291bnQgPSAoZW50cnkuaG9zdENvdW50cz8uZ2V0KGhvc3QpID8/IDEpIC0gMTtcblx0XHRpZiAobmV4dEhvc3RDb3VudCA8PSAwKSB7XG5cdFx0XHRlbnRyeS5ob3N0Q291bnRzPy5kZWxldGUoaG9zdCk7XG5cdFx0XHRlbnRyeS5ob3N0cy5kZWxldGUoaG9zdCk7XG5cdFx0XHRkZWxldGVLZXlmcmFtZXNGcm9tKGhvc3QpO1xuXHRcdH0gZWxzZSBlbnRyeS5ob3N0Q291bnRzPy5zZXQoaG9zdCwgbmV4dEhvc3RDb3VudCk7XG5cdFx0aWYgKGVudHJ5LmNvdW50IDw9IDApIHtcblx0XHRcdGZvciAoY29uc3QgbGVmdG92ZXIgb2YgZW50cnkuaG9zdHMpIGRlbGV0ZUtleWZyYW1lc0Zyb20obGVmdG92ZXIpO1xuXHRcdFx0YW5pbUtleWZyYW1lUmVmcy5kZWxldGUoY29tcGlsZWQuZmluZ2VycHJpbnQpO1xuXHRcdH1cblx0fTtcbn07XG5cbi8vIHNyYy9saWZlY3ljbGUudHNcbmlmICh0eXBlb2YgZ2xvYmFsVGhpcy5DdXN0b21FdmVudCAhPT0gXCJmdW5jdGlvblwiKSB7XG5cdGNsYXNzIFBvbHlmaWxsQ3VzdG9tRXZlbnQge1xuXHRcdHR5cGU7XG5cdFx0ZGV0YWlsO1xuXHRcdGJ1YmJsZXM7XG5cdFx0Y2FuY2VsYWJsZTtcblx0XHRkZWZhdWx0UHJldmVudGVkID0gZmFsc2U7XG5cdFx0Y29uc3RydWN0b3IodHlwZSwgaW5pdCkge1xuXHRcdFx0dGhpcy50eXBlID0gdHlwZTtcblx0XHRcdHRoaXMuZGV0YWlsID0gaW5pdD8uZGV0YWlsO1xuXHRcdFx0dGhpcy5idWJibGVzID0gISFpbml0Py5idWJibGVzO1xuXHRcdFx0dGhpcy5jYW5jZWxhYmxlID0gISFpbml0Py5jYW5jZWxhYmxlO1xuXHRcdH1cblx0XHRwcmV2ZW50RGVmYXVsdCgpIHtcblx0XHRcdGlmICh0aGlzLmNhbmNlbGFibGUpIHRoaXMuZGVmYXVsdFByZXZlbnRlZCA9IHRydWU7XG5cdFx0fVxuXHR9XG5cdGdsb2JhbFRoaXMuQ3VzdG9tRXZlbnQgPSBQb2x5ZmlsbEN1c3RvbUV2ZW50O1xufVxudmFyIGhhc1BheWxvYWQgPSAob3B0aW9ucykgPT4gISFvcHRpb25zICYmIChvcHRpb25zLnByb3BlcnRpZXMgIT0gbnVsbCB8fCBvcHRpb25zLmtleWZyYW1lcyAhPSBudWxsKTtcbnZhciByZWR1Y2VkID0gKGVsKSA9PiBlbD8uaGFzQXR0cmlidXRlPy4oXCJkYXRhLWluc3RhbnRcIikgfHwgdHlwZW9mIG1hdGNoTWVkaWEgPT09IFwiZnVuY3Rpb25cIiAmJiBtYXRjaE1lZGlhKFwiKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246IHJlZHVjZSlcIikubWF0Y2hlcztcbnZhciBkaXNwYXRjaExpZmVjeWNsZUV2ZW50ID0gKGVsLCB0eXBlKSA9PiBlbD8uZGlzcGF0Y2hFdmVudD8uKG5ldyBDdXN0b21FdmVudCh0eXBlLCB7XG5cdGRldGFpbDoge30sXG5cdGJ1YmJsZXM6IHRydWUsXG5cdGNhbmNlbGFibGU6IHRydWVcbn0pKSAhPT0gZmFsc2U7XG52YXIgd2FpdEVsZW1lbnRBbmltYXRpb25zID0gYXN5bmMgKGVsKSA9PiB7XG5cdGlmIChyZWR1Y2VkKGVsKSkgcmV0dXJuO1xuXHRhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdChnbG9iYWxUaGlzLnJlcXVlc3RBbmltYXRpb25GcmFtZSA/PyAoKGNiKSA9PiBzZXRUaW1lb3V0KCgpID0+IGNiKDApLCAwKSkpKCgpID0+IHJlc29sdmUoKSk7XG5cdH0pO1xuXHRjb25zdCBsaXN0ID0gdHlwZW9mIGVsPy5nZXRBbmltYXRpb25zID09PSBcImZ1bmN0aW9uXCIgPyBlbC5nZXRBbmltYXRpb25zKCkgOiBbXTtcblx0YXdhaXQgUHJvbWlzZS5hbGwobGlzdC5maWx0ZXIoKGEpID0+IGEucGxheVN0YXRlID09PSBcInJ1bm5pbmdcIiB8fCBhLnBsYXlTdGF0ZSA9PT0gXCJwZW5kaW5nXCIpLm1hcCgoYSkgPT4gYS5maW5pc2hlZD8uY2F0Y2g/LigoKSA9PiB7fSkgPz8gUHJvbWlzZS5yZXNvbHZlKCkpKTtcbn07XG52YXIgaXNSZWNvcmRQcm9wZXJ0aWVzID0gKHByb3BlcnRpZXMpID0+ICEhcHJvcGVydGllcyAmJiB0eXBlb2YgcHJvcGVydGllcyA9PT0gXCJvYmplY3RcIiAmJiAhQXJyYXkuaXNBcnJheShwcm9wZXJ0aWVzKTtcbnZhciBmbGlnaHRzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgc3RhcnRQbGF5ZXIgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gKGlzUmVjb3JkUHJvcGVydGllcyhvcHRpb25zLnByb3BlcnRpZXMpID8gYW5pbWF0ZShlbCwgb3B0aW9ucykgOiBkb0FuaW1hdGlvbihlbCwgb3B0aW9ucykpPy5hbmltYXRpb24gPz8gbnVsbDtcblx0fSBjYXRjaCAoZXJyKSB7XG5cdFx0Y29uc3QgbXNnID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpO1xuXHRcdGlmICghKGVyciBpbnN0YW5jZW9mIFR5cGVFcnJvciAmJiAvRWxlbWVudC9pLnRlc3QobXNnKSkgfHwgdHlwZW9mIGVsLmFuaW1hdGUgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgZXJyO1xuXHRcdHJldHVybiBlbC5hbmltYXRlKGJ1aWxkV2ViQW5pbWF0aW9uS2V5ZnJhbWVzKG9wdGlvbnMpLCBidWlsZEFuaW1hdGlvblRpbWluZyhvcHRpb25zKSk7XG5cdH1cbn07XG52YXIgcGxheSA9IGFzeW5jIChlbCwgb3B0aW9ucywga2luZCwgYmVmb3JlLCBhZnRlcikgPT4ge1xuXHRpZiAodHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgIShlbCBpbnN0YW5jZW9mIEVsZW1lbnQpICYmIHR5cGVvZiBlbD8uYW5pbWF0ZSAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiYXBwZWFyL2Rpc2FwcGVhciByZXF1aXJlIGFuIEVsZW1lbnRcIik7XG5cdGlmICghZGlzcGF0Y2hMaWZlY3ljbGVFdmVudChlbCwgYmVmb3JlKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBwcmlvciA9IGZsaWdodHMuZ2V0KGVsKTtcblx0aWYgKHByaW9yICYmIHByaW9yLmtpbmQgIT09IGtpbmQpIHByaW9yLmNhbmNlbCgpO1xuXHRsZXQgY2FuY2VsbGVkID0gZmFsc2U7XG5cdGxldCBzZXR0bGU7XG5cdGNvbnN0IGFib3J0ZWQgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdHNldHRsZSA9IHJlc29sdmU7XG5cdH0pO1xuXHRsZXQgcGxheWVyID0gbnVsbDtcblx0Y29uc3QgZmxpZ2h0ID0ge1xuXHRcdGtpbmQsXG5cdFx0Y2FuY2VsKCkge1xuXHRcdFx0aWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuXHRcdFx0Y2FuY2VsbGVkID0gdHJ1ZTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHBsYXllcj8uY2FuY2VsPy4oKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdHNldHRsZSgpO1xuXHRcdH1cblx0fTtcblx0ZmxpZ2h0cy5zZXQoZWwsIGZsaWdodCk7XG5cdHRyeSB7XG5cdFx0aWYgKGhhc1BheWxvYWQob3B0aW9ucykgJiYgIXJlZHVjZWQoZWwpICYmIHR5cGVvZiBlbC5hbmltYXRlID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdHBsYXllciA9IHN0YXJ0UGxheWVyKGVsLCBvcHRpb25zKTtcblx0XHRcdGlmIChwbGF5ZXI/LmZpbmlzaGVkKSBhd2FpdCBQcm9taXNlLnJhY2UoW1Byb21pc2UucmVzb2x2ZShwbGF5ZXIuZmluaXNoZWQpLmNhdGNoKCgpID0+IHt9KSwgYWJvcnRlZF0pO1xuXHRcdH1cblx0XHRpZiAoY2FuY2VsbGVkKSByZXR1cm4gZmFsc2U7XG5cdFx0YXdhaXQgUHJvbWlzZS5yYWNlKFt3YWl0RWxlbWVudEFuaW1hdGlvbnMoZWwpLCBhYm9ydGVkXSk7XG5cdFx0aWYgKGNhbmNlbGxlZCkgcmV0dXJuIGZhbHNlO1xuXHRcdGRpc3BhdGNoTGlmZWN5Y2xlRXZlbnQoZWwsIGFmdGVyKTtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fSBmaW5hbGx5IHtcblx0XHRpZiAoZmxpZ2h0cy5nZXQoZWwpID09PSBmbGlnaHQpIGZsaWdodHMuZGVsZXRlKGVsKTtcblx0fVxufTtcbnZhciBpbmVydFN0YXRlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIHNhdmVJbmVydFN0YXRlID0gKGVsKSA9PiB7XG5cdGluZXJ0U3RhdGVzLnNldChlbCwge1xuXHRcdGluZXJ0OiBlbC5pbmVydCxcblx0XHRhcmlhSGlkZGVuOiBlbC5nZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiKSB8fCBlbC5hcmlhSGlkZGVuXG5cdH0pO1xufTtcbnZhciByZXN0b3JlRnJvbUluZXJ0U3RhdGUgPSAoZWwpID0+IHtcblx0Y29uc3Qgc3RhdGUgPSBpbmVydFN0YXRlcy5nZXQoZWwpO1xuXHRpZiAoc3RhdGUpIHtcblx0XHRlbC5pbmVydCA9IHN0YXRlLmluZXJ0O1xuXHRcdGVsLnNldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIsIGVsLmFyaWFIaWRkZW4gPSBzdGF0ZS5hcmlhSGlkZGVuKTtcblx0fVxufTtcbnZhciBhcHBlYXIgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0cmV0dXJuIHBsYXkoZWwsIG9wdGlvbnMsIFwic2hvd1wiLCBcInUyLWJlZm9yZS1zaG93XCIsIFwidTItYXBwZWFyXCIpPy5maW5hbGx5Py4oKCkgPT4gcmVzdG9yZUZyb21JbmVydFN0YXRlKGVsKSk7XG59O1xudmFyIGRpc2FwcGVhciA9IChlbCwgb3B0aW9ucykgPT4ge1xuXHRzYXZlSW5lcnRTdGF0ZShlbCk7XG5cdGVsLmluZXJ0ID0gdHJ1ZTtcblx0ZWwuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuXHRyZXR1cm4gcGxheShlbCwgb3B0aW9ucywgXCJoaWRlXCIsIFwidTItYmVmb3JlLWhpZGVcIiwgXCJ1Mi1oaWRkZW5cIik7XG59O1xudmFyIGRlY29yU2hvdyA9IHtcblx0cHJvcGVydGllczoge1xuXHRcdFwiLS1vcGFjaXR5XCI6IFtcblx0XHRcdDAsXG5cdFx0XHQwLFxuXHRcdFx0MVxuXHRcdF0sXG5cdFx0XCItLXNjYWxlXCI6IFtcblx0XHRcdC44LFxuXHRcdFx0LjgsXG5cdFx0XHQxXG5cdFx0XSxcblx0XHRkaXNwbGF5OiBbXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwibm9uZVwiLFxuXHRcdFx0XCJyZXZlcnQtbGF5ZXJcIlxuXHRcdF0sXG5cdFx0cG9pbnRlckV2ZW50czogW1xuXHRcdFx0XCJub25lXCIsXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwicmV2ZXJ0LWxheWVyXCJcblx0XHRdXG5cdH0sXG5cdGR1cmF0aW9uOiA4MCxcblx0ZWFzaW5nOiBcImxpbmVhclwiXG59O1xudmFyIGRlY29ySGlkZSA9IHtcblx0cHJvcGVydGllczoge1xuXHRcdFwiLS1vcGFjaXR5XCI6IFtcblx0XHRcdDEsXG5cdFx0XHQwLFxuXHRcdFx0MFxuXHRcdF0sXG5cdFx0XCItLXNjYWxlXCI6IFtcblx0XHRcdDEsXG5cdFx0XHQuOCxcblx0XHRcdC44XG5cdFx0XSxcblx0XHRkaXNwbGF5OiBbXG5cdFx0XHRcInJldmVydC1sYXllclwiLFxuXHRcdFx0XCJyZXZlcnQtbGF5ZXJcIixcblx0XHRcdFwibm9uZVwiXG5cdFx0XSxcblx0XHRwb2ludGVyRXZlbnRzOiBbXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwibm9uZVwiLFxuXHRcdFx0XCJub25lXCJcblx0XHRdXG5cdH0sXG5cdGR1cmF0aW9uOiAxMjAsXG5cdGVhc2luZzogXCJsaW5lYXJcIlxufTtcbnZhciBpbml0VmlzaWJpbGl0eSA9IGFzeW5jIChST09UID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuYm9keSA6IG51bGwsIGFuaW1hdGlvbnMpID0+IHtcblx0aWYgKCFST09UKSByZXR1cm47XG5cdG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yKFJPT1QsIFwiKlwiLCBcImRhdGEtaGlkZGVuXCIsIChtdXRhdGlvbikgPT4ge1xuXHRcdGlmIChtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lICE9PSBcImRhdGEtaGlkZGVuXCIpIHJldHVybjtcblx0XHRjb25zdCB0YXJnZXQgPSBtdXRhdGlvbi50YXJnZXQ7XG5cdFx0aWYgKHRhcmdldC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWhpZGRlblwiKSA9PT0gbXV0YXRpb24ub2xkVmFsdWUpIHJldHVybjtcblx0XHRjb25zdCBoaWRkZW4gPSB0YXJnZXQuZ2V0QXR0cmlidXRlKFwiZGF0YS1oaWRkZW5cIikgIT0gbnVsbDtcblx0XHRjb25zdCBvcHRzID0gaGlkZGVuID8gYW5pbWF0aW9ucz8uZGlzYXBwZWFyIDogYW5pbWF0aW9ucz8uYXBwZWFyO1xuXHRcdFByb21pc2UucmVzb2x2ZShoaWRkZW4gPyBkaXNhcHBlYXIodGFyZ2V0LCBvcHRzKSA6IGFwcGVhcih0YXJnZXQsIG9wdHMpKS5jYXRjaChjb25zb2xlLndhcm4pO1xuXHR9KTtcbn07XG5cbmV4cG9ydCB7IEEsIEFOSU1BVEFCTEVfQlJBTkQsIEFOSU1fTEFZRVIsIEFOSU1fVFJJR0dFUl9OQU1FLCBBbmltYXRhYmxlVmFsdWUsIEJBS0VfQ0FURUdPUklFUywgQkFLRV9MQVlFUiwgQkFLRV9TQ1JFRU5fQUxTTywgQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiwgQkFLRV9TQ1JFRU5fQUxTT19TRVRUSU5HUywgQkFLRV9TQ1JFRU5fQ0hST01FLCBCQUtFX1NDUkVFTl9NRURJQSwgQ1NTX0NPTE9SX1BST1BFUlRJRVMsIENTU19ESU1FTlNJT05fVU5JVFMsIENTU19ESU1FTlNJT05fVU5JVFNfTElTVCwgQ1NTX01PVElPTl9QUk9QRVJUSUVTLCBDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTLCBDU1NfVU5JVF9GQUNUT1JZX0FMSUFTRVMsIENTU19VTklUX1RPS0VOX1JFLCBERUZBVUxUX0NBQ0hFX01TLCBERUZBVUxUX0NBVEVHT1JJRVMsIEhPU1RfQ1NTX0ZBTExCQUNLLCBMQVlFUl9OQU1FLCBMQVlFUl9PUEVOLCBPV05FUiwgUywgU1RZTEVfVEhFTUVfQVRUUlMsIFNUWUxFX1RIRU1FX09CU0VSVkVfQVRUUlMsIFVYX0hPU1RfTEFZRVJTLCBVWF9QUkVMT0FEX0hPU1RfQ1NTLCBWRUVMQV9DQVNDQURFX0xBWUVSUywgVklFV0VSX0NTU19MQVlFUl9PUkRFUiwgVklFV0VSX1JVTlRJTUVfTEFZRVJTLCBhZGRBZG9wdGVkU2hlZXRUb0VsZW1lbnQsIGFkZFN0eWxlSW1wb3J0LCBhZG9wdGVkQXBwbGllZFRleHQsIGFkb3B0ZWRCbG9iTWFwLCBhZG9wdGVkRmlsbGVkLCBhZG9wdGVkTGF5ZXJNYXAsIGFkb3B0ZWRNYXAsIGFkb3B0ZWRTZWxlY3Rvck1hcCwgYWRvcHRlZFNoYWRvd0xheWVyTWFwLCBhZG9wdGVkU2hhZG93U2VsZWN0b3JNYXAsIGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLCBhbmltS2V5ZnJhbWVSZWZzLCBhbmltYXRhYmxlLCBhbmltYXRlLCBhcHBlYXIsIGFwcGx5Tm9ybWFsaXplZElubGluZVN0eWxlLCBhd2FpdEltcG9ydFJ1bGVTdHlsZVNoZWV0LCBiYWtlQWxzb1F1ZXJpZXNGb3IsIGJha2VDb21wdXRlZFN0eWxlLCBiYWtlU2NyZWVuQ29sb3JzLCBiYWtlVGhlbWVGaW5nZXJwcmludCwgYmFrZWRDYWNoZSwgYmFrZWRGb2xsb3dlcnMsIGJha2VkTGl2ZSwgYmFrZWRTdHlsZXMsIGJpbmRDc3NBbmltYXRpb24sIGJpbmRTdHlsZSwgYmxvYlVSTE1hcCwgYnVpbGRBbmltYXRpb25UaW1pbmcsIGJ1aWxkQmFrZWRDc3NUZXh0LCBidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcywgY2FjaGVCbG9iQ29udGVudE1hcCwgY2FjaGVDb250ZW50TWFwLCBjYWNoZU1hcCwgY29sbGVjdEJha2VBbHNvSG9zdHMsIGNvbGxlY3RCYWtlU2NyZWVuSG9zdHMsIGNvbGxlY3RCYWtlZERlY2xhcmF0aW9ucywgY29tcGlsZUlubGluZVN0eWxlQXR0cmlidXRlLCBjb21waWxlS2V5ZnJhbWVzQ3NzLCBjb21waWxlVHJpZ2dlckNzcywgY29udGFpbnNNYXJrZXIsIGNyZWF0ZVN0eWxlSWQsIGNyZWF0ZVR5cGVkVW5pdFZhbHVlLCBjc3MsIGNzc0VtcHR5TGF5ZXJSdWxlLCBjc3NJbXBvcnRXaXRoTGF5ZXIsIGNzc0xheWVyQmxvY2ssIGNzc0xheWVyT3JkZXIsIGNzc1RleHRGb3JBZG9wdGVkU2hlZXQsIGNzc1RleHRSZXF1aXJlc0lubGluZVN0eWxlRWxlbWVudCwgY3NzVW5pdENvbnN0cnVjdG9yTmFtZSwgY3NzVW5pdEZhY3RvcnlOYW1lLCBkZWNvckhpZGUsIGRlY29yU2hvdywgZGVmaW5lQW5pbWF0aW9uLCBkZWxldGVJbXBvcnRSdWxlLCBkZWxldGVSdWxlRnJvbUxheWVyLCBkaXNhcHBlYXIsIGRpc3BhdGNoTGlmZWN5Y2xlRXZlbnQsIGRvQW5pbWF0aW9uLCBlbnN1cmVBZG9wdGVkU2hlZXRDb250ZW50LCBlbnN1cmVIb3N0U3R5bGVzLCBlbnN1cmVMYXllclJ1bGUsIGVuc3VyZVN0eWxlU2NvcGVTZWxlY3RvciwgZXNjYXBlQ1NTSWRlbnRpZmllciwgZXNjYXBlUmVnRXhwLCBmZXRjaEFuZENhY2hlLCBmZXRjaEFzSW5saW5lLCBmaW5kSW1wb3J0UnVsZSwgZmluZFN0eWxlUnVsZUluTGF5ZXIsIGdldEFkb3B0ZWRTdHlsZVJ1bGUsIGdldEJha2VkU3R5bGUsIGdldEVsZW1lbnRab29tLCBnZXRJbXBvcnRSdWxlTGF5ZXJOYW1lLCBnZXRJbXBvcnRSdWxlU3R5bGVTaGVldCwgZ2V0SW1wb3J0ZWRMYXllck5hbWUsIGdldEltcG9ydGVkU3R5bGVTaGVldCwgZ2V0T3JDcmVhdGVMYXllclJ1bGUsIGdldFBhZGRpbmcsIGdldFByb3BlcnR5VmFsdWUsIGdldFB4VmFsdWUsIGdldFN0eWxlSW1wb3J0cywgZ2V0U3R5bGVMYXllciwgZ2V0U3R5bGVSdWxlLCBnZXRUcmFuc2Zvcm0sIGdldFRyYW5zZm9ybU9yaWdpbiwgZ2V0V2luZG93Q29uc3RydWN0b3IsIGhhc1R5cGVkT00sIGhhc2gsIGluaXRWaXNpYmlsaXR5LCBpbnNlcnRJbXBvcnRSdWxlLCBpbnNlcnRJbXBvcnRSdWxlQWZ0ZXJQcm9sb2d1ZSwgaW5zZXJ0UnVsZUludG9MYXllciwgaW52YWxpZGF0ZUJha2VkU3R5bGVzLCBpc0Fkb3B0ZWRTaGVldEVtcHR5LCBpc0FuaW1hdGFibGVWYWx1ZSwgaXNDb2xvclRva2VuLCBpc0Nzc0VsZW1lbnQsIGlzQ3NzTGF5ZXJOYW1lLCBpc0RvY3VtZW50LCBpc0VmZmVjdGl2ZWx5RW1wdHlTdHlsZVRleHQsIGlzRWxlbWVudFZpc2libGUsIGlzR3JvdXBpbmdSdWxlLCBpc0ltcG9ydFJ1bGUsIGlzTGF5ZXJCbG9ja1J1bGUsIGlzTGF5ZXJTdGF0ZW1lbnRSdWxlLCBpc05hdGl2ZUNTU1N0eWxlVmFsdWUsIGlzUmVhY3RpdmVTdHlsZVZhbHVlLCBpc1JlYWN0aXZlVHJpZ2dlciwgaXNTY3JvbGxEcml2ZW4sIGlzU2hhZG93Um9vdCwgaXNTdGF0aWNTdHlsZUludGVycG9sYXRpb24sIGlzU3R5bGVCaW5kaW5nLCBpc1N0eWxlSG9zdCwgaXNTdHlsZVZhbHVlLCBpc1VuaXRWYWx1ZSwgaXNWaWV3RHJpdmVuLCBsYXllckNvdW50ZXIsIGxpc3RJbXBvcnRSdWxlcywgbGlzdExheWVyUnVsZXMsIGxpc3RMYXllclN0YXRlbWVudE5hbWVzLCBsb2FkQXNBZG9wdGVkLCBsb2FkQmxvYlN0eWxlLCBsb2FkQ2FjaGVkU3R5bGVzLCBsb2FkSW5saW5lU3R5bGUsIGxvYWRTdHlsZVNoZWV0LCBtYWtlSG9zdExheWVyT3JkZXIsIG5vcm1hbGl6ZUNzc0ZvckxheWVyLCBub3JtYWxpemVJdGVyYXRpb25Db3VudCwgbm9ybWFsaXplSXRlcmF0aW9ucywgbm90aWZ5U3R5bGVUcmVlSG9zdHMsIG9ic2VydmVTdHlsZVRyZWUsIG9uU2Nyb2xsLCBvblZpZXcsIHBhcmFsbGVsQW5pbWF0aW9ucywgcGFyc2VMZW5ndGgsIHBhcnNlT3JpZ2luLCBwYXJzZVRpbWUsIHByZWxvYWRTdHlsZSwgcHJvbWlzZU9yRGlyZWN0LCBwcnVuZUVtcHR5U3R5bGVBdHRyaWJ1dGUsIHF1ZXJ5Rmlyc3REZWVwLCByZWFkQXR0YWNoZWRDU1NVbml0LCByZWFkU2hlZXRSdWxlQ291bnQsIHJlYmFrZUJhdGNoLCByZWJha2VDb21wdXRlZFN0eWxlLCByZWdpc3RlclN0eWxlVHJlZUhvb2ssIHJlZ2lzdGVyZWRQcm9wZXJ0aWVzLCByZWh5ZHJhdGVBZG9wdGVkU3R5bGVTaGVldHMsIHJlaHlkcmF0ZUNvbnN0cnVjdGFibGVTaGVldHMsIHJlbW92ZUFkb3B0ZWQsIHJlc29sdmVDc3NBbmltYXRpb25UYXJnZXQsIHNjaGVkdWxlQmFrZVNjcmVlbkNvbG9ycywgc2NoZWR1bGVFbnN1cmVIb3N0U3R5bGVzLCBzZXF1ZW5jZUFuaW1hdGlvbnMsIHNldFByb3BlcnR5LCBzZXRTdHlsZUluUnVsZSwgc2V0U3R5bGVQcm9wZXJ0eSwgc2V0U3R5bGVQcm9wZXJ0eUZhbGxiYWNrLCBzZXRTdHlsZVByb3BlcnR5VHlwZWQsIHNldFN0eWxlUnVsZSwgc2V0U3R5bGVSdWxlcywgc2V0U3R5bGVVUkwsIHN0YWdnZXJBbmltYXRpb24sIHN0cmlwQ3NzUHJlYW1ibGUsIHN0eWxlQ2FjaGUsIHN0eWxlRWxlbWVudENhY2hlLCBzdHlsZUZsdXNoUGVuZGluZywgc3R5bGVUcmVlSG9va3MsIHN0eWxlVHJlZU9ic2VydmVkLCBzdHlsZVRyZWVSb290cywgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCwgdW5iYWtlQ29tcHV0ZWRTdHlsZSwgdW5iYWtlU2NyZWVuQ29sb3JzLCB1bndyYXBDc3NMYXllciwgdXJsQ2FuUGFyc2UsIHZlZWxhQ2FzY2FkZU9yZGVyLCB3YWl0RWxlbWVudEFuaW1hdGlvbnMsIHdyYXBDc3NMYXllciB9OyJdLAogICJtYXBwaW5ncyI6ICJBQUFBLFNBQVMsaUJBQUFBLElBQWUsYUFBQUMsSUFBVyxnQkFBQUMsSUFBYyxTQUFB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LEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0QsR0FDSUMsS0FBc0IsSUFBSSxJQUFJRCxFQUF3QixHQUN0REUsS0FBMkI7QUFBQSxFQUM5QixLQUFLO0FBQUEsRUFDTCxHQUFHO0FBQUEsRUFDSCxJQUFJO0FBQUEsRUFDSixLQUFLO0FBQUEsRUFDTCxJQUFJO0FBQ0wsR0FDSUMsS0FBb0Isa0JBQ3BCQyxLQUF1QjtBQUFBLEVBQzFCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNELEdBQ0lDLEtBQTRCO0FBQUEsRUFDL0I7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0QsR0FDSUMsS0FBd0I7QUFBQSxFQUMzQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNELEdBQ0lDLEtBQW9CO0FBQUEsRUFDdkI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0Qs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b0tlYmFiIiwgImRlcmVmIiwgImdldE9ySW5zZXJ0Q29tcHV0ZWQiLCAiaGFzVmFsdWUiLCAiaXNWYWwiLCAiaXNWYWx1ZVVuaXQiLCAidG9SZWYiLCAidHJ5U3RyaW5nQXNOdW1iZXIiLCAiYWRkVG9DYWxsQ2hhaW4iLCAiYWZmZWN0ZWQiLCAib2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IiLCAicGFyc2VyIiwgImFsbFBhcnNlciIsICJyZWdpc3RlclBhcnNlcnMiLCAicCIsICJhcCIsICJDU1NTdHlsZVZhbHVlJDEiLCAiX0NTU1N0eWxlVmFsdWUiLCAiY3NzVGV4dCIsICJ0b2tlbiIsICJwcm9wZXJ0eSIsICJDU1NLZXl3b3JkVmFsdWUiLCAiX0NTU0tleXdvcmRWYWx1ZSIsICJ2YWx1ZSIsICJ2YWwiLCAiQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSIsICJfQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSIsICJ2YXJpYWJsZSIsICJmYWxsYmFjayIsICJDU1NVbnBhcnNlZFZhbHVlIiwgIm1lbWJlcnMiLCAidGFyZ2V0IiwgInByb3AiLCAicmVjZWl2ZXIiLCAiaW5kZXgiLCAic2VnbWVudCIsICJzZXJpYWxpemVkU2VnbWVudHMiLCAiZmFsbGJhY2tTdHIiLCAicmVzdWx0IiwgImkiLCAibmV4dCIsICJsYXN0Q2hhciIsICJmaXJzdENoYXIiLCAiQ1NTSW1hZ2VWYWx1ZSIsICJfQ1NTSW1hZ2VWYWx1ZSIsICJDU1NVbml0VmFsdWVDbGFzcyIsICJDU1NNYXRoU3VtQ2xhc3MiLCAiQ1NTTWF0aFByb2R1Y3RDbGFzcyIsICJDU1NNYXRoTmVnYXRlQ2xhc3MiLCAiQ1NTTWF0aEludmVydENsYXNzIiwgIkNTU01hdGhNaW5DbGFzcyIsICJDU1NNYXRoTWF4Q2xhc3MiLCAiQ1NTTWF0aENsYW1wQ2xhc3MiLCAicGFyc2VGbiIsICJ0b0ZuIiwgInRvU3VtRm4iLCAicmVnaXN0ZXJQYXJzZXJzMiIsICJmbnMiLCAicmVnaXN0ZXJOdW1lcmljQ2xhc3NlcyIsICJjbGFzc2VzIiwgInRvTnVtZXJpY1ZhbHVlIiwgImVxdWFsTnVtZXJpY1ZhbHVlIiwgInYxIiwgInYyIiwgInUxIiwgInUyIiwgIm0xIiwgIm0yIiwgInZhbHVlczEiLCAidmFsdWVzMiIsICJjMSIsICJjMiIsICJDU1NOdW1lcmljVmFsdWUiLCAiX0NTU051bWVyaWNWYWx1ZSIsICJ2YWx1ZXMiLCAicmVjdGlmaWVkVmFsdWVzIiwgImFsbFZhbHVlcyIsICJ2IiwgInVuaXRzMiIsICJmaXJzdFVuaXQiLCAidSIsICJzdW0iLCAiYWNjIiwgImN1cnJlbnRUeXBlIiwgIm5leHRUeXBlIiwgImFkZGVkVHlwZSIsICJhZGRUeXBlcyIsICJuZWdhdGVkIiwgIm1hcE5lZ2F0ZSIsICJwcm9kdWN0IiwgIm5vbk51bWJlclZhbHVlcyIsICJ1bml0IiwgIm11bHRpcGxpZWRUeXBlIiwgIm11bHRpcGx5VHlwZXMiLCAiaW52ZXJ0ZWQiLCAibWFwSW52ZXJ0IiwgIm1pblZhbCIsICJtYXhWYWwiLCAibnVtZXJpY3MiLCAiY3JlYXRlRW1wdHlUeXBlIiwgImNsZWFuVHlwZSIsICJ0eXBlIiwgImsiLCAidHlwZXNFcXVhbCIsICJ0MSIsICJ0MiIsICJhcHBseVBlcmNlbnRIaW50IiwgImhpbnQiLCAicGVyY2VudCIsICJrZXkiLCAiZmluYWxUeXBlIiwgImgxIiwgImgyIiwgInR5cGUxIiwgInR5cGUyIiwgImhhc1BlcmNlbnQxIiwgImhhc1BlcmNlbnQyIiwgImhhc090aGVyMSIsICJoYXNPdGhlclRoYW5QZXJjZW50IiwgImhhc090aGVyMiIsICJwcm92VHlwZTEiLCAicHJvdlR5cGUyIiwgIm1hdGNoZXNMZW5ndGgiLCAibWF0Y2hlc1BlcmNlbnRhZ2UiLCAibWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UiLCAibWF0Y2hlc0FuZ2xlIiwgIm1hdGNoZXNOdW1iZXIiLCAiRkFDVE9SWV9VTklUUyIsICJ1bml0R3JvdXBzIiwgIkxFTkdUSF9VTklUUyIsICJBTkdMRV9VTklUUyIsICJUSU1FX1VOSVRTIiwgIkZSRVFVRU5DWV9VTklUUyIsICJSRVNPTFVUSU9OX1VOSVRTIiwgIkFCU09MVVRFX1VOSVRTIiwgInVuaXRUb0NvbXBhdGlibGVVbml0c01hcCIsICJncm91cCIsICJnZXRTZXRPZkNvbXBhdGlibGVVbml0cyIsICJjb252ZXJ0Q1NTVW5pdFZhbHVlIiwgImNzc1VuaXRWYWx1ZSIsICJub3JtYWxpemVkT2xkIiwgIm5vcm1hbGl6ZWROZXciLCAiQ1NTVW5pdFZhbHVlJDEiLCAib2xkVW5pdCIsICJvbGRWYWx1ZSIsICJvbGRDb21wYXRpYmxlVW5pdEdyb3VwIiwgImNvbXBhdGlibGVVbml0R3JvdXAiLCAiY3JlYXRlQVR5cGUiLCAibG93ZXJVbml0IiwgIl9DU1NVbml0VmFsdWUiLCAibmVzdGVkIiwgInBhcmVuTGVzcyIsICJtaW5pbXVtIiwgIm1heGltdW0iLCAiaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0IiwgIndyYXBJbkNhbGMiLCAibmVlZHNQYXJlbnMiLCAiQ1NTTnVtZXJpY0FycmF5IiwgIl9DU1NOdW1lcmljQXJyYXkiLCAiaW5zdGFuY2UiLCAiY2FsbGJhY2tmbiIsICJ0aGlzQXJnIiwgIkNTU01hdGhWYWx1ZSIsICJfQ1NTTWF0aFZhbHVlIiwgImNoZWNrQW5kQ3JlYXRlVmFsdWVzIiwgIm9wZXJhdG9yTmFtZSIsICJhcmdzIiwgImNhbm9uaWNhbFVuaXRzIiwgInRvQ2Fub25pY2FsIiwgImRpbSIsICJjYW5vbmljYWwiLCAiY29tcGFyZVRlcm1zIiwgImEiLCAiYiIsICJnZXRPcmRlciIsICJ0IiwgIm9yZGVyQSIsICJvcmRlckIiLCAiQ1NTTWF0aFN1bSIsICJfQ1NTTWF0aFN1bSIsICJwcm9jZXNzZWRWYWx1ZXMiLCAiYXJnIiwgIkNTU01hdGhJbnZlcnQiLCAiX0NTU01hdGhJbnZlcnQiLCAiQ1NTTWF0aFByb2R1Y3QiLCAiX0NTU01hdGhQcm9kdWN0IiwgInVuaXRWYWx1ZXMiLCAib3RoZXJWYWx1ZXMiLCAiaXRlbSIsICJ1bml0SWR4IiwgIkNTU01hdGhOZWdhdGUiLCAiX0NTU01hdGhOZWdhdGUiLCAiQ1NTTWF0aE1pbiIsICJfQ1NTTWF0aE1pbiIsICJDU1NNYXRoTWF4IiwgIl9DU1NNYXRoTWF4IiwgIkNTU01hdGhDbGFtcCIsICJfQ1NTTWF0aENsYW1wIiwgImxvd2VyIiwgInVwcGVyIiwgInRMIiwgInRWIiwgInRVIiwgInRMViIsICJUb2tlbiIsICJJZGVudFRva2VuIiwgIkZ1bmN0aW9uVG9rZW4iLCAiQXRLZXl3b3JkVG9rZW4iLCAiSGFzaFRva2VuIiwgIlN0cmluZ1Rva2VuIiwgIkJhZFN0cmluZ1Rva2VuIiwgIlVybFRva2VuIiwgIkJhZFVybFRva2VuIiwgIkRlbGltVG9rZW4iLCAiTnVtYmVyVG9rZW4iLCAiUGVyY2VudGFnZVRva2VuIiwgIkRpbWVuc2lvblRva2VuIiwgIldoaXRlc3BhY2VUb2tlbiIsICJDRE9Ub2tlbiIsICJDRENUb2tlbiIsICJDb2xvblRva2VuIiwgIlNlbWljb2xvblRva2VuIiwgIkNvbW1hVG9rZW4iLCAiTGVmdFNxdWFyZUJyYWNrZXRUb2tlbiIsICJSaWdodFNxdWFyZUJyYWNrZXRUb2tlbiIsICJMZWZ0UGFyZW50aGVzaXNUb2tlbiIsICJSaWdodFBhcmVudGhlc2lzVG9rZW4iLCAiTGVmdEN1cmx5QnJhY2tldFRva2VuIiwgIlJpZ2h0Q3VybHlCcmFja2V0VG9rZW4iLCAiSW5wdXRTdHJlYW0iLCAiaW5wdXQiLCAiY29kZVBvaW50IiwgImNvZGVQb2ludHMiLCAicG9zaXRpb24iLCAibmV4dENvZGVQb2ludCIsICJpc05ld2xpbmUiLCAiaXNXaGl0ZXNwYWNlIiwgImlzRGlnaXQiLCAiaXNIZXhEaWdpdCIsICJpc1VwcGVyY2FzZUxldHRlciIsICJpc0xvd2VyY2FzZUxldHRlciIsICJpc0xldHRlciIsICJub25BU0NJSUNvZGVQb2ludCIsICJpc0lkZW50U3RhcnRDb2RlUG9pbnQiLCAiaXNJZGVudENvZGVQb2ludCIsICJpc05vblByaW50YWJsZUNvZGVQb2ludCIsICJ2YWxpZEVzY2FwZSIsICJmaXJzdENvZGVQb2ludCIsICJzZWNvbmRDb2RlUG9pbnQiLCAic3RhcnRzSWRlbnRTZXF1ZW5jZSIsICJ0aGlyZENvZGVQb2ludCIsICJzdGFydHNOdW1iZXIiLCAiY29uc3VtZUVzY2FwZWRDb2RlUG9pbnQiLCAiZGlnaXRzIiwgImhleFN0ciIsICJudW1WYWx1ZSIsICJjb25zdW1lU3RyaW5nVG9rZW4iLCAiZW5kaW5nQ29kZVBvaW50IiwgImNvbnN1bWVJZGVudFNlcXVlbmNlIiwgImNvbnN1bWVOdW1iZXIiLCAicmVwciIsICJuZXh0MSIsICJwZWVrMiIsICJwZWVrMyIsICJjb25zdW1lTnVtZXJpY1Rva2VuIiwgIm51bSIsICJjb25zdW1lUmVtbmFudHNPZkJhZFVybCIsICJjb25zdW1lVXJsVG9rZW4iLCAiY29uc3VtZUlkZW50TGlrZVRva2VuIiwgInN0ciIsICJuZXh0MiIsICJjb25zdW1lVG9rZW4iLCAicGVlayIsICJjIiwgImxvb2thaGVhZCIsICJ0b2tlbml6ZVN0cmluZyIsICJ0b2tlbnMiLCAiY2Fub25pY2FsVW5pdHMyIiwgImxpc3RWYWx1ZWRQcm9wZXJ0aWVzIiwgImlzQ2Fub25pY2FsIiwgImR1bW15U3R5bGUiLCAiZ2V0RHVtbXlTdHlsZSIsICJrZWJhYlRvQ2FtZWwiLCAiZyIsICJpc1N1cHBvcnRlZFByb3BlcnR5IiwgImR1bW15IiwgImNhbWVsIiwgImNhbWVsTG93ZXIiLCAiaXNTaG9ydGhhbmRQcm9wZXJ0eSIsICJwcm9wTG93ZXIiLCAiZ3JvdXBCeSIsICJpdGVtcyIsICJncm91cHMiLCAiZ3JvdXBLZXkiLCAicGFydGl0aW9uIiwgImNhbGxiYWNrRm4iLCAicGFydEEiLCAicGFydEIiLCAic2ltcGxpZnlDYWxjdWxhdGlvbiIsICJyb290IiwgImluZm8iLCAic2ltcGxpZnlOdW1lcmljQXJyYXkiLCAicmVzb2x2ZWRWYWx1ZSIsICJyZXNvbHZlZFVuaXQiLCAiY2hpbGRyZW4iLCAiY2hpbGQiLCAib3AiLCAibnVtZXJpYyIsICJyZXN0IiwgInVuaXRHcm91cHMyIiwgImNvbWJpbmVkR3JvdXBzIiwgInN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyIiwgIm51bWVyaWNWYWx1ZXMiLCAibm9uTnVtZXJpY1ZhbHVlcyIsICJzdW1tZWROdW1lcmljVmFsdWVzIiwgImdyb3VwVmFsdWVzIiwgImNhbm9uaWNhbFVuaXQiLCAiY29udmVydGVkIiwgIm51bWJlcnMiLCAiZSIsICJwcm9kdWN0T2ZUd29Vbml0TWFwcyIsICJ1bml0czEiLCAidmFsMiIsICJ2YWwxIiwgInVuaXRNYXBzRXF1YWwiLCAia2V5czEiLCAia2V5czIiLCAibXVsdGlwbHlUeXBlczIiLCAiY3JlYXRlVHlwZUZyb21Vbml0TWFwIiwgInVuaXRNYXAiLCAicG93ZXIiLCAicmF3VHlwZSIsICJtdWx0aXBsaWVkIiwgImNyZWF0ZVN1bVZhbHVlIiwgImNzc051bWVyaWNWYWx1ZSIsICJjb21wYXRpYmxlVW5pdHMiLCAidGVtcFVuaW9uTWFwIiwgIm5ld1ZhbHVlcyIsICJ0ZW1wIiwgIml0ZW0xIiwgIml0ZW0yIiwgInN1YnZhbHVlIiwgImV4aXN0aW5nIiwgInN1bVR5cGUiLCAiYWRkZWQiLCAiaXNNaW4iLCAiZmlyc3RVbml0TWFwIiwgInRhcmdldEFyZyIsICJjdXJyZW50IiwgImxvd2VyU3VtIiwgInZhbHVlU3VtIiwgInVwcGVyU3VtIiwgImxvd2VyVmFsIiwgInZhbHVlVmFsIiwgInVwcGVyVmFsIiwgInRvIiwgInN1bVZhbHVlIiwgImNyZWF0ZUNTU1VuaXRWYWx1ZSIsICJzdW1WYWx1ZUl0ZW0iLCAiZW50cmllcyIsICJlbnRyeSIsICJ0b1N1bSIsICJyZW1haW5pbmdWYWx1ZXMiLCAidGVtcFZhbHVlIiwgIkNTU0Z1bmN0aW9uIiwgIm5hbWUiLCAiQ1NTU2ltcGxlQmxvY2siLCAiYXNzb2NpYXRlZFRva2VuIiwgIm5vcm1hbGl6ZUludG9Ub2tlblN0cmVhbSIsICJjb25zdW1lRnVuY3Rpb24iLCAiZnVuYyIsICJuZXh0VG9rZW4iLCAiY29uc3VtZUNvbXBvbmVudFZhbHVlIiwgImNvbnN1bWVTaW1wbGVCbG9jayIsICJjdXJyZW50SW5wdXRUb2tlbiIsICJlbmRpbmdUb2tlbkNvbnN0cnVjdG9yIiwgInNpbXBsZUJsb2NrIiwgInBhcnNlQ29tcG9uZW50VmFsdWUiLCAicmV0dXJuVmFsdWUiLCAicHJlY2VkZW5jZSIsICJsYXN0IiwgInRvTkFyeUFzdE5vZGUiLCAib3BlcmF0b3JUb2tlbiIsICJmaXJzdCIsICJzZWNvbmQiLCAiZmlyc3RWYWx1ZXMiLCAic2Vjb25kVmFsdWVzIiwgImNvbnZlcnRUb2tlbnNUb0FTVCIsICJvcGVyYXRvclN0YWNrIiwgInRyZWUiLCAicHJldk5vbldoaXRlc3BhY2UiLCAibzIiLCAidHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUiLCAibm9kZSIsICJyZWlmeU1hdGhFeHByZXNzaW9uIiwgInJlaWZ5TnVtZXJpY1ZhbHVlIiwgInNwbGl0VG9rZW5zQnlDb21tYSIsICJjdXJyZW50QXJnIiwgInBhcnNlZEFyZ3MiLCAibnVtZXJpY1ZhbHVlIiwgInNpbXBsaWZpZWRWYWx1ZSIsICJwYXJzZUNTU051bWVyaWNWYWx1ZSIsICJDU1NUcmFuc2Zvcm1Db21wb25lbnQiLCAiX0NTU1RyYW5zZm9ybUNvbXBvbmVudCIsICJpc051bWJlclZhbHVlIiwgIkNTU1RyYW5zZm9ybVZhbHVlIiwgIl9DU1NUcmFuc2Zvcm1WYWx1ZSIsICJ0cmFuc2Zvcm1zIiwgImNvbXAiLCAibWF0cml4IiwgIkNTU1RyYW5zbGF0ZSIsICJfQ1NTVHJhbnNsYXRlIiwgIngiLCAieSIsICJ6IiwgInhQeCIsICJ5UHgiLCAielB4IiwgIm0iLCAiQ1NTUm90YXRlIiwgIl9DU1NSb3RhdGUiLCAiZCIsICJhbmdsZURlZyIsICJ4VmFsIiwgInlWYWwiLCAielZhbCIsICJDU1NTY2FsZSIsICJfQ1NTU2NhbGUiLCAiQ1NTU2tldyIsICJfQ1NTU2tldyIsICJheCIsICJheSIsICJ4RGVnIiwgInlEZWciLCAiQ1NTU2tld1giLCAiX0NTU1NrZXdYIiwgIkNTU1NrZXdZIiwgIl9DU1NTa2V3WSIsICJDU1NQZXJzcGVjdGl2ZSIsICJfQ1NTUGVyc3BlY3RpdmUiLCAibGVuZ3RoIiwgInJlc29sdmVkVmFsIiwgInZhbFB4IiwgIm1pbiIsICJDU1NNYXRyaXhDb21wb25lbnQiLCAiX0NTU01hdHJpeENvbXBvbmVudCIsICJvcHRpb25zIiwgImlzMkQiLCAiY29sb3JQYXJzZXIiLCAicmVnaXN0ZXJDb2xvclBhcnNlciIsICJjcCIsICJDU1NDb2xvclZhbHVlIiwgIl9DU1NDb2xvclZhbHVlIiwgInRvQ29sb3JDb21wb25lbnQiLCAidG9Db2xvckNvbXBvbmVudEhlbHBlciIsICJ0eXBlQ2hlY2siLCAidHlwZUVycm9yTXNnIiwgImNvbnZlcnROdW1iZXIiLCAiYWxsb3dlZEtleXdvcmRzIiwgInBhcnNlZCIsICJ0b1BlcmNlbnRDb21wb25lbnQiLCAidG9SR0JDb21wb25lbnQiLCAidG9IU0xIdWVDb21wb25lbnQiLCAidG9IV0JIdWVDb21wb25lbnQiLCAidG9MYWJDb2xvckNvbXBvbmVudCIsICJ0b0xDSEh1ZUNvbXBvbmVudCIsICJDU1NSR0IiLCAiX0NTU1JHQiIsICJyIiwgImFscGhhIiwgImFscGhhVmFsIiwgIkNTU0hTTCIsICJfQ1NTSFNMIiwgImgiLCAicyIsICJsIiwgIkNTU0hXQiIsICJfQ1NTSFdCIiwgInciLCAiQ1NTTGFiIiwgIl9DU1NMYWIiLCAiQ1NTTENIIiwgIl9DU1NMQ0giLCAiQ1NTT0tMYWIiLCAiX0NTU09LTGFiIiwgIkNTU09LTENIIiwgIl9DU1NPS0xDSCIsICJDU1NDb2xvciIsICJfQ1NTQ29sb3IiLCAiY29sb3JTcGFjZSIsICJjaGFubmVscyIsICJjaGFubmVsU3RyIiwgImNoIiwgInNob3VsZFdyYXBJbkNhbGMiLCAidmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eSIsICJnZXRSZXByZXNlbnRhdGl2ZSIsICJ2YWxTdHJpbmdzIiwgInZhbGlkYXRpb25TdHJpbmdzIiwgImZpbmFsU3RyaW5nIiwgInZhbGlkYXRpb25TdHJpbmciLCAic2hvcnRoYW5kVG9Mb25naGFuZHMiLCAibG9uZ2hhbmRUb1Nob3J0aGFuZHMiLCAiZXhwYW5kU2hvcnRoYW5kUmVjdXJzaXZlIiwgInNob3J0aGFuZCIsICJsb25naGFuZHMiLCAibG9uZ2hhbmQiLCAiaXNQZW5kaW5nU3Vic3RpdHV0aW9uIiwgInN0eWxlIiwgInNob3J0aGFuZHMiLCAiY29ybmVyUmFkaXVzUHJvcGVydGllcyIsICJ1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcyIsICJjc3NXaWRlS2V5d29yZHMiLCAic2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUiLCAiaXNDb21wdXRlZCIsICJ2YWx1ZUxvd2VyIiwgInByaXZhdGVUb2tlbiIsICJTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkiLCAiX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSIsICJlbGVtZW50IiwgInJlc3VsdHMiLCAic3RhbmRhcmRQcm9wcyIsICJjdXN0b21Qcm9wcyIsICJhUHJlZiIsICJiUHJlZiIsICJjYWxsYmFjayIsICJTdHlsZVByb3BlcnR5TWFwIiwgIl9TdHlsZVByb3BlcnR5TWFwIiwgImN1cnJlbnRWYWx1ZSIsICJjYWNoZWQiLCAicGFyc2VkVmFsdWVzIiwgImlzU2hvcnRoYW5kIiwgImV4aXN0aW5nVmFsdWVzIiwgImNvbG9yTmFtZXMiLCAicGFyc2VDU1NWYWx1ZSIsICJmb3JjZUNvbG9yVmFsdWUiLCAidHJpbW1lZCIsICJwYXJzZVVucGFyc2VkVmFsdWUiLCAiaXNUcmFuc2Zvcm1WYWx1ZSIsICJwYXJzZVRyYW5zZm9ybVZhbHVlIiwgImlzQ29sb3JWYWx1ZSIsICJwYXJzZUNvbG9yVmFsdWUiLCAiaXNJbWFnZVZhbHVlIiwgInRva2Vuc1RvU3RyaW5nIiwgInBhcnNlQWxsQ1NTVmFsdWVzIiwgInBhcnRzIiwgImN1cnJlbnRQYXJ0IiwgInBhcmVuTGV2ZWwiLCAicGFydCIsICJwYXJzZUNvbG9yIiwgInRyYW5zZm9ybUZuTmFtZXMiLCAiY29sb3JGbk5hbWVzIiwgImltYWdlRm5OYW1lcyIsICJjb21wb25lbnRzIiwgImFyZ1Rva2VuIiwgInBhcnNlVHJhbnNmb3JtQ29tcG9uZW50IiwgInJlaWZ5R2VuZXJpYyIsICJmYXN0UGF0aCIsICJyZXMiLCAicmVpZnlMZW5ndGhQZXJjZW50IiwgInJlaWZ5TGVuZ3RoIiwgInJlaWZ5QW5nbGUiLCAicmVpZnlOdW1iZXIiLCAiYXJnVG9rZW5zIiwgInZhbHMiLCAic3lzdGVtQ29sb3JzIiwgImhleCIsICJyZ2IiLCAiaiIsICJyZWlmeUFyZyIsICJyZWlmeVBlcmNlbnQiLCAiZGVmYXVsdFZhbCIsICJyZWlmeUhTTEh1ZSIsICJyZWlmeUhXQkh1ZSIsICJzZWdtZW50cyIsICJjdXJyZW50U3RyIiwgInZhckFyZ3MiLCAidmFyTmFtZVRva2VuIiwgImNvbW1hSW5kZXgiLCAidW5pdHMiLCAiY3NzRmFjdG9yaWVzIiwgIm1ha2VQcm90b3R5cGVNZW1iZXJzRW51bWVyYWJsZSIsICJwcm90byIsICJkZXNjIiwgIm1ha2VTdGF0aWNNZW1iZXJzRW51bWVyYWJsZSIsICJjbHMiLCAiZXhwZWN0ZWRMZW5ndGhzIiwgImNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzIiwgInBhcmVudCIsICJsZW4iLCAiZXh0ZW5zaWJsZSIsICJvcmlnaW5hbENTUyIsICJuZXdDU1MiLCAic3ltIiwgInBhdGNoQXR0cmlidXRlU3R5bGVNYXAiLCAiYnJhbmRDaGVjayIsICJzZWxmIiwgIm1hcCIsICJwYXRjaFN0eWxlTWFwIiwgIm9iaiIsICJwYXRjaFZhbHVlSXRlcmFibGUiLCAibWV0aG9kIiwgInNoYXJlZCIsICJjcmVhdGUiLCAiYmxvYlVSTE1hcCIsICJjYWNoZU1hcCIsICJjYWNoZUNvbnRlbnRNYXAiLCAiY2FjaGVCbG9iQ29udGVudE1hcCIsICJhZG9wdGVkU2VsZWN0b3JNYXAiLCAiYWRvcHRlZFNoYWRvd1NlbGVjdG9yTWFwIiwgImFkb3B0ZWRMYXllck1hcCIsICJhZG9wdGVkU2hhZG93TGF5ZXJNYXAiLCAiYWRvcHRlZE1hcCIsICJhZG9wdGVkQmxvYk1hcCIsICJhZG9wdGVkQXBwbGllZFRleHQiLCAiYWRvcHRlZEZpbGxlZCIsICJsYXllckNvdW50ZXIiLCAic3R5bGVUcmVlSG9va3MiLCAic3R5bGVUcmVlT2JzZXJ2ZWQiLCAic3R5bGVUcmVlUm9vdHMiLCAiYmFrZWRTdHlsZXMiLCAiYmFrZWRMaXZlIiwgImJha2VkQ2FjaGUiLCAicmViYWtlQmF0Y2giLCAiYmFrZWRGb2xsb3dlcnMiLCAiYWRvcHRlZFN0eWxlU2hlZXRzQ2FjaGUiLCAic3R5bGVDYWNoZSIsICJzdHlsZUVsZW1lbnRDYWNoZSIsICJzdHlsZUZsdXNoUGVuZGluZyIsICJyZWdpc3RlcmVkUHJvcGVydGllcyIsICJhbmltS2V5ZnJhbWVSZWZzIiwgIkNTU19ESU1FTlNJT05fVU5JVFNfTElTVCIsICJDU1NfRElNRU5TSU9OX1VOSVRTIiwgIkNTU19VTklUX0ZBQ1RPUllfQUxJQVNFUyIsICJDU1NfVU5JVF9UT0tFTl9SRSIsICJDU1NfQ09MT1JfUFJPUEVSVElFUyIsICJDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTIiwgIkNTU19NT1RJT05fUFJPUEVSVElFUyIsICJTVFlMRV9USEVNRV9BVFRSUyIsICJTVFlMRV9USEVNRV9PQlNFUlZFX0FUVFJTIiwgIkJBS0VfQ0FURUdPUklFUyIsICJWRUVMQV9DQVNDQURFX0xBWUVSUyIsICJVWF9IT1NUX0xBWUVSUyIsICJWSUVXRVJfUlVOVElNRV9MQVlFUlMiLCAiVklFV0VSX0NTU19MQVlFUl9PUkRFUiIsICJMQVlFUl9OQU1FIiwgIkxBWUVSX09QRU4iLCAiT1dORVIiLCAiSE9TVF9DU1NfRkFMTEJBQ0siLCAiQkFLRV9MQVlFUiIsICJERUZBVUxUX0NBVEVHT1JJRVMiLCAiREVGQVVMVF9DQUNIRV9NUyIsICJCQUtFX1NDUkVFTl9NRURJQSIsICJCQUtFX1NDUkVFTl9DSFJPTUUiLCAiQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiIsICJCQUtFX1NDUkVFTl9BTFNPX1NFVFRJTkdTIiwgIkJBS0VfU0NSRUVOX0FMU08iLCAiQU5JTUFUQUJMRV9CUkFORCIsICJBTklNX0xBWUVSIiwgIkFOSU1fVFJJR0dFUl9OQU1FIiwgImhhc1R5cGVkT00iLCAiY3NzVW5pdEZhY3RvcnlOYW1lIiwgImNzc1VuaXRDb25zdHJ1Y3Rvck5hbWUiLCAiaXNDc3NMYXllck5hbWUiLCAiY3NzRW1wdHlMYXllclJ1bGUiLCAibGF5ZXJOYW1lIiwgInN0cmlwQ3NzUHJlYW1ibGUiLCAiY3NzIiwgIm91dCIsICJpc0xheWVyQmxvY2tSdWxlIiwgInJ1bGUiLCAiaXNJbXBvcnRSdWxlIiwgImlzR3JvdXBpbmdSdWxlIiwgImNhbmRpZGF0ZSIsICJpc0xheWVyU3RhdGVtZW50UnVsZSIsICJzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0IiwgImNzc1RleHRSZXF1aXJlc0lubGluZVN0eWxlRWxlbWVudCIsICJwcm9taXNlT3JEaXJlY3QiLCAicHJvbWlzZSIsICJjYiIsICJpc1NoYWRvd1Jvb3QiLCAiaXNEb2N1bWVudCIsICJpc0Nzc0VsZW1lbnQiLCAiZXNjYXBlQ1NTSWRlbnRpZmllciIsICJjaGFyIiwgInN0eWxlSWRDb3VudGVyIiwgImNyZWF0ZVN0eWxlSWQiLCAidXJsQ2FuUGFyc2UiLCAiaGFzaCIsICJzdHJpbmciLCAiaGFzaEJ1ZmZlciIsICJwYXJzZUxlbmd0aCIsICJzaXplIiwgInBhcnNlT3JpZ2luIiwgIm9yaWdpbiIsICJwYXJzZVRpbWUiLCAibm9ybWFsaXplSXRlcmF0aW9uQ291bnQiLCAiY291bnQiLCAibm9ybWFsaXplSXRlcmF0aW9ucyIsICJuIiwgImlzU2Nyb2xsRHJpdmVuIiwgImlzVmlld0RyaXZlbiIsICJpc1N0eWxlSG9zdCIsICJyZWFkU2hlZXRSdWxlQ291bnQiLCAic2hlZXQiLCAiaXNBZG9wdGVkU2hlZXRFbXB0eSIsICJpc0NvbG9yVG9rZW4iLCAiaXNFbGVtZW50VmlzaWJsZSIsICJlbCIsICJpc1N0eWxlQmluZGluZyIsICJzdHlsZXMiLCAiaXNFZmZlY3RpdmVseUVtcHR5U3R5bGVUZXh0IiwgInNvdXJjZSIsICJjaHVuayIsICJkZWNsYXJhdGlvbiIsICJjb2xvbkluZGV4IiwgInBydW5lRW1wdHlTdHlsZUF0dHJpYnV0ZSIsICJyYXciLCAiYXBwbHlOb3JtYWxpemVkSW5saW5lU3R5bGUiLCAiaXNOYXRpdmVDU1NTdHlsZVZhbHVlIiwgIkNTU1N0eWxlVmFsdWVDdG9yIiwgInByb3RvdHlwZSIsICJpc1JlYWN0aXZlU3R5bGVWYWx1ZSIsICJpc1N0YXRpY1N0eWxlSW50ZXJwb2xhdGlvbiIsICJlc2NhcGVSZWdFeHAiLCAiY29udGFpbnNNYXJrZXIiLCAiY3NzVmFsdWUiLCAibWFya2VyIiwgInJlYWRBdHRhY2hlZENTU1VuaXQiLCAidGV4dCIsICJtYXRjaCIsICJhdXRob3JlZCIsICJub3JtYWxpemVkIiwgImdldFdpbmRvd0NvbnN0cnVjdG9yIiwgIndpbiIsICJjcmVhdGVUeXBlZFVuaXRWYWx1ZSIsICJDU1NOYW1lc3BhY2UiLCAiZmFjdG9yeU5hbWUiLCAiZmFjdG9yeSIsICJDU1NVbml0VmFsdWVDdG9yIiwgImlzU3R5bGVWYWx1ZSIsICJpc1VuaXRWYWx1ZSIsICJxdWVyeUZpcnN0RGVlcCIsICJzZWxlY3RvciIsICJkaXJlY3QiLCAic2NvcGUiLCAiaGl0IiwgImlubmVyIiwgImNzc0xheWVyT3JkZXIiLCAic2VlbiIsICJuYW1lcyIsICJsaXN0IiwgInZlZWxhQ2FzY2FkZU9yZGVyIiwgIm1ha2VIb3N0TGF5ZXJPcmRlciIsICJleHRyYSIsICJjc3NMYXllckJsb2NrIiwgImJvZHkiLCAid3JhcENzc0xheWVyIiwgIm5vcm1hbGl6ZUNzc0ZvckxheWVyIiwgInVud3JhcE91dGVyTGF5ZXJCbG9jayIsICJleHBlY3RlZE5hbWUiLCAib3BlbiIsICJkZXB0aCIsICJ1bndyYXBDc3NMYXllciIsICJzdHJpcHBlZCIsICJjc3NJbXBvcnRXaXRoTGF5ZXIiLCAidXJsIiwgImxheWVyIiwgIlVYX1BSRUxPQURfSE9TVF9DU1MiLCAiZ2V0T3JDcmVhdGVMYXllclJ1bGUiLCAicnVsZXMiLCAicnVsZUluZGV4IiwgImNyZWF0ZWQiLCAibGlzdExheWVyUnVsZXMiLCAibGlzdExheWVyU3RhdGVtZW50TmFtZXMiLCAiZW5zdXJlTGF5ZXJSdWxlIiwgImluc2VydFJ1bGVJbnRvTGF5ZXIiLCAiZGVsZXRlUnVsZUZyb21MYXllciIsICJmaW5kU3R5bGVSdWxlSW5MYXllciIsICJ3YW50ZWQiLCAiZ2V0SW1wb3J0UnVsZVN0eWxlU2hlZXQiLCAibGlzdEltcG9ydFJ1bGVzIiwgImZpbmRJbXBvcnRSdWxlIiwgImhyZWYiLCAiZ2V0SW1wb3J0UnVsZUxheWVyTmFtZSIsICJpbnNlcnRJbXBvcnRSdWxlIiwgImluc2VydEltcG9ydFJ1bGVBZnRlclByb2xvZ3VlIiwgImlzQ2hhcnNldCIsICJpc0xheWVyU3RhdGVtZW50IiwgImluc2VydGVkIiwgImRlbGV0ZUltcG9ydFJ1bGUiLCAiYXdhaXRJbXBvcnRSdWxlU3R5bGVTaGVldCIsICJhdHRlbXB0IiwgInJlc29sdmUiLCAidG9rZW5pemVOdW1lcmljQ1NTJDEiLCAiY3Vyc29yIiwgIndoaXRlc3BhY2UiLCAibnVtYmVyIiwgInVuaXRNYXRjaCIsICJpZGVudGlmaWVyIiwgInN5bWJvbCIsICJOdW1lcmljVHlwZWRPTVBhcnNlciQxIiwgIkNvbnN0cnVjdG9yIiwgIm9wZXJhdG9yIiwgInJpZ2h0IiwgInBhcnNlVG9UeXBlZE9NIiwgInNldFByb3BlcnR5SWZOb3RFcXVhbCIsICJzdHlsZVJlZiIsICJrZWJhYiIsICJpbXBvcnRhbmNlIiwgInNldFN0eWxlUHJvcGVydHlUeXBlZCIsICJzdHlsZU1hcFJlZiIsICJzZXRTdHlsZVByb3BlcnR5RmFsbGJhY2siLCAib2xkIiwgIm5ld1ZhbCIsICJtYXliZU51bSIsICJzZXRTdHlsZVByb3BlcnR5IiwgImhhbmRsZVN0eWxlQ2hhbmdlIiwgInNldFN0eWxlSW5SdWxlIiwgImdldFN0eWxlUnVsZSIsICJzZXRTdHlsZVJ1bGUiLCAicHJvcE5hbWUiLCAicHJvcFZhbHVlIiwgImxvYWRTdHlsZVNoZWV0IiwgImlubGluZSIsICJiYXNlIiwgImludGVncml0eSIsICJsb2FkIiwgImZldGNoQW5kQ2FjaGUiLCAic2V0U3R5bGVVUkwiLCAiZXJyb3IiLCAibG9hZEJsb2JTdHlsZSIsICJsb2FkSW5saW5lU3R5bGUiLCAicm9vdEVsZW1lbnQiLCAiUExBQ0UiLCAic2V0UHJvcGVydHkiLCAicHJlbG9hZFN0eWxlIiwgImxvYWRBc0Fkb3B0ZWQiLCAicmVtZW1iZXJBZG9wdGVkVGV4dCIsICJjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0IiwgInN0b3JlZCIsICJtYXBwZWQiLCAiZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudCIsICJhcHBseUFkb3B0ZWRTdHlsZVRleHQiLCAibWVzc2FnZSIsICJzaGVldEZvckJsb2IiLCAiYmxvYiIsICJsb2FkQXNBZG9wdGVkVW5zYWZlIiwgImFwcGxpZWQiLCAibGF5ZXJXcmFwcGVkIiwgInJlbW92ZUFkb3B0ZWQiLCAiZmV0Y2hBc0lubGluZSIsICJjb2xsZWN0U3R5bGVIb3N0cyIsICJpbnRvIiwgIm5vdGlmeVN0eWxlVHJlZUhvc3RzIiwgImhvc3RzIiwgInJlYXNvbiIsICJmbiIsICJyZWdpc3RlclN0eWxlVHJlZUhvb2siLCAib2JzZXJ2ZVN0eWxlVHJlZSIsICJvYnNlcnZlciIsICJyZWNvcmRzIiwgInJlYyIsICJzaGVldHMiLCAicmVoeWRyYXRlQ29uc3RydWN0YWJsZVNoZWV0cyIsICJjYW5QYXJzZSIsICJpZHgiLCAiZ2V0VHJhbnNmb3JtIiwgImdldFRyYW5zZm9ybU9yaWdpbiIsICJjc3NPcmlnaW4iLCAiZ2V0UHJvcGVydHlWYWx1ZSIsICJzcmMiLCAiY3MiLCAiZ2V0RWxlbWVudFpvb20iLCAiem9vbSIsICJjdXJyZW50RWxlbWVudCIsICJjdXJyZW50Q1NTWm9vbSIsICJnZXRQeFZhbHVlIiwgImdldFBhZGRpbmciLCAiYXhpcyIsICJzdHlsZUVsZW1lbnQiLCAic2V0U3R5bGVSdWxlcyIsICJnZXRTdHlsZUxheWVyIiwgImdldEltcG9ydGVkU3R5bGVTaGVldCIsICJnZXRJbXBvcnRlZExheWVyTmFtZSIsICJnZXRTdHlsZUltcG9ydHMiLCAiYWRkU3R5bGVJbXBvcnQiLCAiZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yIiwgInN0eWxlSWQiLCAiam9pblNjb3BlZFNlbGVjdG9yIiwgImZpbmRTdHlsZVJ1bGUiLCAiZnVsbFNlbGVjdG9yIiwgImV4cGVjdGVkIiwgInJlcXVlc3RlZCIsICJhY3R1YWwiLCAiYmFzaXMiLCAiYmFzaXNFbGVtZW50IiwgInN0eWxlRWxlbWVudEdsb2JhbCIsICJydWxlSWQiLCAiYnVybCIsICJwcm9taXNlZCIsICJnZXRBZG9wdGVkU3R5bGVSdWxlIiwgImluU2hhZG93IiwgInRhcmdldEFkb3B0ZWRTaGVldHMiLCAic2VsZWN0b3JLZXkiLCAic2hhZG93TWFwIiwgImxheWVyUnVsZSIsICJzaGFkb3dMYXllck1hcCIsICJsYXllclJ1bGVJbmRleCIsICJpbnZhbGlkYXRpb25SZWFkeSIsICJsYXN0RmluZ2VycHJpbnQiLCAicmViYWtlUXVldWVkIiwgIm5vcm1hbGl6ZUNhdGVnb3JpZXMiLCAiY2F0ZWdvcmllcyIsICJjYWNoZUtleUZvciIsICJtZWRpYSIsICJiYWtlVGhlbWVGaW5nZXJwcmludCIsICJsb2NhbCIsICJ0YWtlUHJvcCIsICJDT0xPUl9QUk9QX1NFVCIsICJiYWtlRGVjbFJhbmsiLCAiY29sbGVjdEJha2VkRGVjbGFyYXRpb25zIiwgInNldCIsICJidWlsZEJha2VkQ3NzVGV4dCIsICJkZWNsYXJhdGlvbnMiLCAicm93cyIsICJiYWtlZCIsICJjb2xsZWN0QmFrZVNjcmVlbkhvc3RzIiwgImNocm9tZSIsICJiYWtlQWxzb1F1ZXJpZXNGb3IiLCAiY29sbGVjdEJha2VBbHNvSG9zdHMiLCAicXVlcmllcyIsICJwaWVyY2VTaGFkb3ciLCAicm9vdFNlbCIsICJmaW5kIiwgInNlbCIsICJncm91cGVkIiwgInF1ZXJ5IiwgInEiLCAic2VscyIsICJhZG9wdGVkTGlzdCIsICJhc3NpZ25BZG9wdGVkIiwgImFkb3B0U2hlZXQiLCAidW5hZG9wdFNoZWV0IiwgIndyaXRlQmFrZWRDc3MiLCAicmVtZW1iZXJDYWNoZSIsICJjYWNoZU1zIiwgInByZXYiLCAiZHJvcENhY2hlIiwgImNhY2hlS2V5IiwgImNsZWFyQWxsQ2FjaGUiLCAicGFya0Jha2VkIiwgInJlc3VtZUJha2VkIiwgImZpbmdlcnByaW50IiwgImJha2VDb21wdXRlZFN0eWxlIiwgImJha2VJTyIsICJlbnN1cmVCYWtlSU8iLCAiZW5zdXJlQmFrZWRSZWNvcmQiLCAiY2FuQ29uc3RydWN0IiwgImZsdXNoUmViYWtlIiwgImJhdGNoIiwgInNjaGVkdWxlUmViYWtlIiwgImludmFsaWRhdGVCYWtlZFN0eWxlcyIsICJlbnN1cmVCYWtlSW52YWxpZGF0aW9uIiwgImhvc3QiLCAidW5iYWtlQ29tcHV0ZWRTdHlsZSIsICJrZWVwQ2FjaGUiLCAicmViYWtlQ29tcHV0ZWRTdHlsZSIsICJnZXRCYWtlZFN0eWxlIiwgImJha2VTY3JlZW5Db2xvcnMiLCAib3B0cyIsICJleHRyYXMiLCAiZm9sbG93ZXJzIiwgInVuYmFrZVNjcmVlbkNvbG9ycyIsICJzY2hlZHVsZUJha2VTY3JlZW5Db2xvcnMiLCAicnVuIiwgInJldHJ5TWlzcyIsICJwaWVyY2UiLCAic3luY0Fkb3B0ZWRTaGVldHNUb1NoYWRvdyIsICJiVG8iLCAiYWRvcHRlZFNoZWV0cyIsICJsaXZlIiwgImFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudCIsICJlbnN1cmVTaGFkb3dDc3NGYWxsYmFjayIsICJyZWh5ZHJhdGVBZG9wdGVkU3R5bGVTaGVldHMiLCAicmVzdG9yZSIsICJob3N0Q3NzVGV4dCIsICJ2aXNpdCIsICJlbnN1cmVIb3N0U3R5bGVzIiwgImxvYWRDYWNoZWRTdHlsZXMiLCAic3R5bGVGbHVzaEJhdGNoIiwgInN0eWxlRmx1c2hTY2hlZHVsZWQiLCAic2NoZWR1bGVFbnN1cmVIb3N0U3R5bGVzIiwgInJlc29sdmVkU3JjIiwgIndlYWsiLCAiYWRvcHRlZCIsICJhZGRBZG9wdGVkU2hlZXQiLCAidmFycyIsICJwcm9wcyIsICJpc0xpbmtlckxpa2UiLCAiYmluZFdpdGgiLCAiaGFuZGxlciIsICJsaW5rZXIiLCAid2VsIiwgInd2IiwgInVuIiwgImN1cnIiLCAiZWxlbWVudFJlZiIsICJ2YWx1ZVJlZiIsICJ1bnN1YiIsICJhbmltYXRhYmxlSWQiLCAib25TY3JvbGwiLCAibyIsICJvblZpZXciLCAiQW5pbWF0YWJsZVZhbHVlIiwgIiNzdGVwcyIsICIjb3B0aW9ucyIsICIjY3VycmVudCIsICIjc3Vic2NyaWJlcnMiLCAiI2F0dGFjaG1lbnRzIiwgIiNyZXNvbHZlRWxlbWVudFJlZiIsICIjZmluZE5lYXJlc3RTY3JvbGxlciIsICIjY3JlYXRlVGltZWxpbmUiLCAidHJpZ2dlciIsICJTY3JvbGxUaW1lbGluZUN0b3IiLCAiVmlld1RpbWVsaW5lQ3RvciIsICIjc3RhcnRUaW1lbGluZURyaXZlbiIsICJhdHRhY2htZW50IiwgInBsYW4iLCAidGltZWxpbmUiLCAiI3N0YXJ0VGltZWxpbmVGYWxsYmFjayIsICJ0aW1pbmciLCAiI2J1aWxkVGltaW5nIiwgImFuaW1hdGlvbiIsICIjYnVpbGRLZXlmcmFtZXMiLCAic3RlcHMiLCAiI3Jlc29sdmVTdGVwIiwgInNjcm9sbGVyIiwgInJhZklkIiwgImNvbXB1dGVQcm9ncmVzcyIsICJ2cCIsICJyZWN0IiwgInRvdGFsIiwgIm1heCIsICJsaXN0ZW5UYXJnZXQiLCAic3RlcCIsICJvZmZzZXRzIiwgImVhc2luZyIsICJmcmFtZSIsICJzdGFydCIsICIjdHJhY2tQcm9ncmVzcyIsICIjd2lyZVRyaWdnZXIiLCAicmV2ZXJzZU9uRXhpdCIsICJwbGF5Rm9yd2FyZCIsICJwbGF5QmFja3dhcmQiLCAiZW50ZXIiLCAibGVhdmUiLCAib25FbnRlciIsICJvbkxlYXZlIiwgImZvcndhcmQiLCAib25DbGljayIsICJhcHBseSIsICJ1bnN1YnNjcmliZSIsICJldmVudE5hbWUiLCAiYXR0ciIsICJ3YW50UHJlc2VudCIsICJvbkV2ZW50IiwgImV2IiwgIm1vIiwgIiNlYWNoIiwgImF0IiwgInJhdGUiLCAiYW5pbWF0YWJsZSIsICJpc0FuaW1hdGFibGVWYWx1ZSIsICJzdHlsZVRlbXBsYXRlSWQiLCAicmVhZFJlYWN0aXZlTnVtYmVyIiwgInNsb3QiLCAiZ2V0UmVhY3RpdmVJbml0aWFsTnVtYmVyIiwgInJlcGxhY2VUeXBlZE1hcmtlcnMiLCAic2xvdHMiLCAiaXNEaXJlY3RTbG90VmFsdWUiLCAiZXNjYXBlZE1hcmtlciIsICJzZXJpYWxpemVBbmltYXRhYmxlQ3NzVmFsdWUiLCAiaXNEaXJlY3RTbG90VW5pdFByb2R1Y3QiLCAiZXNjYXBlZFVuaXQiLCAic2V0UGFyc2VkVHlwZWRWYWx1ZSIsICJzdHlsZU1hcCIsICJ0b2tlbml6ZU51bWVyaWNDU1MiLCAiTnVtZXJpY1R5cGVkT01QYXJzZXIiLCAicmVhY3RpdmVCeU1hcmtlciIsICJ0eXBlZEJ5TWFya2VyIiwgInJlYWN0aXZlIiwgImNoZWNrcG9pbnQiLCAicmhzIiwgImxlYWYiLCAidHlwZWQiLCAiYnVpbGROdW1lcmljVHlwZWRPTVRyZWUiLCAicmVhY3RpdmVTbG90cyIsICJ0eXBlZFNsb3RzIiwgImlzVHJhbnNmb3JtU3R5bGVQcm9wZXJ0eSIsICJidWlsZFRyYW5zZm9ybVR5cGVkT01UcmVlIiwgImxlYXZlcyIsICJ6ZXJvUHgiLCAib25lTnVtYmVyIiwgImNvbnN1bWUiLCAiY29uc3VtZVN5bWJvbCIsICJwYXJzZUFyZ3VtZW50IiwgInNsaWNlIiwgInBhcnNlQXJndW1lbnRMaXN0IiwgImNyZWF0ZUNvbXBvbmVudCIsICJjdG9yIiwgImNsYXNzTmFtZSIsICJDdG9yIiwgIlRyYW5zbGF0ZSIsICJTY2FsZSIsICJSb3RhdGUiLCAiU2tldyIsICJDU1NUcmFuc2Zvcm1WYWx1ZUN0b3IiLCAiYnVpbGRUeXBlZE9NU3R5bGVWYWx1ZSIsICJhZGRNdXRhYmxlTGVhdmVzIiwgImF0dGFjaExlYWZUYXJnZXRzIiwgImFwcGx5U3R5bGVUZW1wbGF0ZSIsICJ2YXJpYWJsZXMiLCAiYW5pbWF0YWJsZVNsb3RzIiwgInByb2JlIiwgIm11dGFibGVMZWF2ZXMiLCAicmVxdWlyZWRDU1NWYXJpYWJsZXMiLCAic3Vic2NyaXB0aW9ucyIsICJwcm9wZXJ0eU1vZGVPd25lZCIsICJwYXJzZWRWYWx1ZSIsICJpbml0aWFsTnVtYmVyIiwgImVuc3VyZVJlZ2lzdGVyZWROdW1iZXJQcm9wZXJ0eSIsICJwcmlvcml0eSIsICJ1c2VkVHlwZWRTbG90cyIsICJ1c2VkUmVhY3RpdmVTbG90cyIsICJjYW5Vc2VUeXBlZE9NIiwgImFwcGxpZWRUaHJvdWdoVHlwZWRPTSIsICJkaXJlY3RTbG90IiwgImxpbmtlZFZhbHVlIiwgIkNTU01hdGhQcm9kdWN0Q3RvciIsICJyZWNvbnN0cnVjdGVkIiwgIm5lZWRzQ1NTVmFyaWFibGUiLCAic3Vic2NyaXB0aW9uIiwgIm5leHRWYWx1ZSIsICJkaXJ0eVJvb3RzIiwgInByb3BlcnR5TmFtZSIsICJjb21wbGlsZVN0YXRpY0NTU1RleHQiLCAiZm9yUmV0dXJuIiwgInByb3BlcnRpZXMiLCAiUyIsICJzdHJpbmdzIiwgInRlbXBsYXRlSWQiLCAiY29uc3VtZWQiLCAibmV4dFRleHQiLCAiYXR0YWNoZWRVbml0IiwgImluaXRpYWxWYWx1ZSIsICJzcGxpdElubGluZVN0eWxlUGxhY2Vob2xkZXJzIiwgImF0dHJpYnV0ZXMiLCAicGF0dGVybiIsICJhdHRyaWJ1dGVJbmRleCIsICJqb2luU3RhdGljSW5saW5lU3R5bGUiLCAiY29tcGlsZUlubGluZVN0eWxlQXR0cmlidXRlIiwgImJpbmRTdHlsZSIsICJzdHlsZWQiLCAicGFyc2VQcm9wZXJ0eUxpc3QiLCAiZnJvbUtleWZyYW1lcyIsICJmcm9tU3RyaW5nIiwgIiRwYWlyIiwgInBhcnNlQW5pbWF0aW9uVGVtcGxhdGUiLCAiZnVsbFRleHQiLCAidmFsdWVUZXh0IiwgInNsb3RNYXRjaCIsICJzbG90VmFsdWUiLCAicHJvY2Vzc0FuaW1hdGlvblZhbHVlcyIsICJyZXNvbHZlZCIsICJyZWFjdGl2ZUluZGljZXMiLCAiaGFzUmVhY3RpdmUiLCAiYnVpbGRXZWJBbmltYXRpb25LZXlmcmFtZXMiLCAiZ2xvYmFsT2Zmc2V0cyIsICJwcm9wZXJ0eUxpc3QiLCAibWF4TGVuZ3RoIiwgIl8iLCAiZnJhbWVzIiwgImtlYmFiUHJvcCIsICJidWlsZEFuaW1hdGlvblRpbWluZyIsICJkdXJhdGlvbiIsICJkZWxheSIsICJpdGVyYXRpb25zIiwgImNyZWF0ZVJlYWN0aXZlQW5pbWF0aW9uIiwgInJlYWN0aXZlVmFsdWUiLCAibmV3RnJhbWVzIiwgImN1cnJlbnRUaW1lIiwgInN1YiIsICJBIiwgImRvQW5pbWF0aW9uIiwgImNvbmZpZyIsICJrZXlmcmFtZXMiLCAiY2FuQW5pbWF0ZSIsICJhbmltYXRlIiwgInJlY29yZCIsICJkZWZpbmVBbmltYXRpb24iLCAic2VxdWVuY2VBbmltYXRpb25zIiwgInNlcXVlbmNlIiwgInBhcmFsbGVsQW5pbWF0aW9ucyIsICJhbmltYXRpb25zIiwgImNsZWFudXAiLCAic3RhZ2dlckFuaW1hdGlvbiIsICJlbGVtZW50cyIsICJzdGFnZ2VyRGVsYXkiLCAiaXNSZWFjdGl2ZVRyaWdnZXIiLCAiYXNQcm9wZXJ0eUxpc3QiLCAia2YiLCAic2VyaWFsaXplVmFsdWUiLCAiaXNFbGVtZW50IiwgImNvbXBpbGVLZXlmcmFtZXNDc3MiLCAiZGVjbHMiLCAicGN0IiwgImNvbXBpbGVUcmlnZ2VyQ3NzIiwgImNvbXBpbGVkIiwgImtpbmQiLCAicmVzb2x2ZUNzc0FuaW1hdGlvblRhcmdldCIsICJkZWNsYXJhdGlvbnNUb1RleHQiLCAiYmluZENzc0FuaW1hdGlvbiIsICJrZXlmcmFtZXNSdWxlIiwgImNvbXBhbmlvblRleHQiLCAiY29tcGFuaW9uSW5kZXgiLCAiY29tcGFuaW9uUnVsZSIsICJkZWxldGVLZXlmcmFtZXNGcm9tIiwgInNoZWV0SG9zdCIsICJkZWFkIiwgIm5leHRIb3N0Q291bnQiLCAibGVmdG92ZXIiLCAiUG9seWZpbGxDdXN0b21FdmVudCIsICJpbml0IiwgImhhc1BheWxvYWQiLCAicmVkdWNlZCIsICJkaXNwYXRjaExpZmVjeWNsZUV2ZW50IiwgIndhaXRFbGVtZW50QW5pbWF0aW9ucyIsICJpc1JlY29yZFByb3BlcnRpZXMiLCAiZmxpZ2h0cyIsICJzdGFydFBsYXllciIsICJlcnIiLCAibXNnIiwgInBsYXkiLCAiYmVmb3JlIiwgImFmdGVyIiwgInByaW9yIiwgImNhbmNlbGxlZCIsICJzZXR0bGUiLCAiYWJvcnRlZCIsICJwbGF5ZXIiLCAiZmxpZ2h0IiwgImluZXJ0U3RhdGVzIiwgInNhdmVJbmVydFN0YXRlIiwgInJlc3RvcmVGcm9tSW5lcnRTdGF0ZSIsICJzdGF0ZSIsICJhcHBlYXIiLCAiZGlzYXBwZWFyIiwgImRlY29yU2hvdyIsICJkZWNvckhpZGUiLCAiaW5pdFZpc2liaWxpdHkiLCAiUk9PVCIsICJtdXRhdGlvbiIsICJoaWRkZW4iXQp9Cg==
