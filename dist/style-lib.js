import { $avoidTrigger as Go, $getValue as Jn, afterYield as Li, camelToKebab as It, deref as ei, getOrInsertComputed as Yo, hasValue as Mn, isVal as Zo, isValueUnit as Xo, registerDiagnostics as Qo, toRef as ti, tryStringAsNumber as Pi } from "@fest-lib/core";
import { addToCallChain as Jo, affected as es } from "@fest-lib/object";
import { observeAttributeBySelector as ts } from "@fest-lib/dom";
var Zr = null, Xr = null;
function rs(e, t) {
  Zr = e, Xr = t;
}
var v = class Qr {
  constructor(t, r) {
    if (this.cssText = t, r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === Qr) throw new TypeError("Illegal constructor");
  }
  cssText;
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
  toString() {
    if (!(this instanceof Qr)) throw new TypeError("Value of 'this' is not a CSSStyleValue");
    return this.cssText || "";
  }
  static parse(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parse' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Zr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Zr(t, r);
  }
  static parseAll(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parseAll' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Xr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Xr(t, r);
  }
}, V = class Jr extends v {
  _value;
  constructor(t) {
    super(), this.value = t;
  }
  get value() {
    if (!(this instanceof Jr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    return this._value;
  }
  set value(t) {
    if (!(this instanceof Jr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    if (typeof t != "string" || t === "") throw new TypeError("CSSKeywordValue value must be a non-empty string");
    this._value = t;
  }
  toString() {
    return typeof CSS < "u" && CSS.escape ? CSS.escape(this.value) : this.value;
  }
}, Ai = class Yt {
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
}, Ue = class extends v {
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
}, Oi = class $i extends v {
  constructor(t, r) {
    if (super(t, r), r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === $i) throw new TypeError("Illegal constructor");
  }
  get [Symbol.toStringTag]() {
    return "CSSImageValue";
  }
  toString() {
    return this.cssText || "[object CSSImageValue]";
  }
}, L = null, ar = null, lr = null, Vt = null, nt = null, ur = null, cr = null, en = null, tn = null, rn = null, nn = null;
function ns(e) {
  tn = e.parse, rn = e.to, nn = e.toSum;
}
function is(e) {
  L = e.UnitValue, ar = e.MathSum, lr = e.MathProduct, Vt = e.MathNegate, nt = e.MathInvert, ur = e.MathMin, cr = e.MathMax, en = e.MathClamp;
}
function C(e) {
  return typeof e == "number" ? new L(e, "number") : e;
}
function De(e, t) {
  if (e.constructor !== t.constructor) return !1;
  if (e instanceof L && t instanceof L) {
    const r = e, n = t;
    return r.value === n.value && r.unit === n.unit;
  }
  if (e instanceof ar || e instanceof lr || e instanceof ur || e instanceof cr) {
    const r = e, n = t, i = r.values, o = n.values;
    if (i.length !== o.length) return !1;
    for (let s = 0; s < i.length; s++) if (!De(i[s], o[s])) return !1;
    return !0;
  }
  if (e instanceof Vt && t instanceof Vt || e instanceof nt && t instanceof nt) return De(e.value, t.value);
  if (e instanceof en && t instanceof en) {
    const r = e, n = t;
    return De(r.value, n.value) && De(r.lower, n.lower) && De(r.upper, n.upper);
  }
  return !1;
}
var A = class K extends v {
  constructor() {
    if (super(), this.constructor === K) throw new TypeError("CSSNumericValue cannot be directly constructed");
  }
  toString() {
    return this._serialize(!1, !1);
  }
  type() {
    throw this instanceof K ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSNumericValue");
  }
  static parse(t) {
    if (this instanceof v && arguments.length < 2) throw new TypeError(`Failed to execute 'parse' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (arguments.length < 1) throw new TypeError(`Failed to execute 'parse' on 'CSSNumericValue': 1 argument required, but only ${arguments.length} present.`);
    if (!tn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return tn(t);
  }
  add(...t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ar || this.operator === "sum" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof L)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = n.reduce((l, u) => l + u.value, 0);
        return new L(a, s);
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
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = os(t.map(C));
    return this.add(...r);
  }
  mul(...t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof lr || this.operator === "product" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((s) => s instanceof L && s.unit === "number")) {
      const s = n.reduce((a, l) => a * l.value, 1);
      return new L(s, "number");
    }
    const i = n.filter((s) => !(s instanceof L && s.unit === "number"));
    if (i.length === 1 && n.every((s) => s instanceof L)) {
      const s = i[0].unit, a = n.reduce((l, u) => l * u.value, 1);
      return new L(a, s);
    }
    let o = n[0].type();
    for (let s = 1; s < n.length; s++) {
      const a = n[s].type(), l = _i(o, a);
      if (!l) throw new TypeError("CSSNumericValues are not of compatible types for multiplication");
      o = l;
    }
    return new lr(...n);
  }
  div(...t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = ss(t.map(C));
    return this.mul(...r);
  }
  min(...t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ur || this.operator === "min" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof L)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.min(...n.map((l) => l.value));
        return new L(a, s);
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
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof cr || this.operator === "max" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof L)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.max(...n.map((l) => l.value));
        return new L(a, s);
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
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C);
    for (const n of r) if (!De(this, n)) return !1;
    return !0;
  }
  to(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!rn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return rn(this, t);
  }
  toSum(...t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!nn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return nn(this, ...t);
  }
};
function st() {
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
function on(e) {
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
function ri(e, t) {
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
  const r = st(), n = e.percentHint, i = t.percentHint;
  let o = { ...e }, s = { ...t };
  if (n && i && n !== i) return null;
  if (n && !i ? s = zt(s, n) : i && !n && (o = zt(o, i)), ri({
    ...o,
    percentHint: void 0
  }, {
    ...s,
    percentHint: void 0
  }))
    return Object.assign(r, o), r.percentHint = o.percentHint || s.percentHint, on(r);
  const a = (o.percent || 0) !== 0, l = (s.percent || 0) !== 0, u = ni(o), c = ni(s);
  if ((a || l) && (u || c)) for (const f of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex"
  ]) {
    const h = zt({ ...o }, f), m = zt({ ...s }, f);
    if (ri({
      ...h,
      percentHint: void 0
    }, {
      ...m,
      percentHint: void 0
    }))
      return Object.assign(r, h), r.percentHint = f, on(r);
  }
  return null;
}
function _i(e, t) {
  const r = st();
  for (const n of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex",
    "percent"
  ]) r[n] = (e[n] || 0) + (t[n] || 0);
  return e.percentHint && t.percentHint && e.percentHint !== t.percentHint ? null : (r.percentHint = e.percentHint || t.percentHint, on(r));
}
function ni(e) {
  return (e.length || 0) !== 0 || (e.angle || 0) !== 0 || (e.time || 0) !== 0 || (e.frequency || 0) !== 0 || (e.resolution || 0) !== 0 || (e.flex || 0) !== 0;
}
function Vn(e) {
  return (e.length || 0) === 1 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "length");
}
function gr(e) {
  return (e.percent || 0) === 1 && (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percentHint === null || e.percentHint === void 0);
}
function ii(e) {
  return Vn(e) || gr(e);
}
function Oe(e) {
  return (e.angle || 0) === 1 && (e.length || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "angle");
}
function vr(e) {
  return (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0;
}
function os(e) {
  return e.map((t) => {
    if (t instanceof L) {
      const r = t;
      return new L(-r.value, r.unit);
    }
    return t instanceof Vt ? t.value : new Vt(t);
  });
}
function ss(e) {
  return e.map((t) => {
    if (t instanceof L) {
      const r = t;
      if (r.unit === "number") {
        if (r.value === 0) throw new RangeError("Division by zero");
        return new L(1 / r.value, "number");
      }
      return new nt(t);
    }
    return t instanceof nt ? t.value : new nt(t);
  });
}
var as = [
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
], R = {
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
      grad: 0.9,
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
      ms: 1e-3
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
}, ls = /* @__PURE__ */ new Set([
  ...R.fontRelativeLengths.units,
  ...R.viewportRelativeLengths.units,
  ...R.absoluteLengths.units
]), us = R.angle.units, cs = R.time.units, fs = R.frequency.units, hs = R.resolution.units, ps = /* @__PURE__ */ new Set([
  ...R.absoluteLengths.units,
  ...R.angle.units,
  ...R.time.units,
  ...R.frequency.units,
  ...R.resolution.units
]), Ii = /* @__PURE__ */ new Map();
for (const e of Object.values(R))
  if (e.compatible)
    for (const t of e.units) Ii.set(t, e);
function fr(e) {
  return Ii.get(e.toLowerCase());
}
function Rn(e, t) {
  const r = e.unit === "%" || e.unit === "percent" ? "percent" : e.unit.toLowerCase(), n = t === "%" || t === "percent" ? "percent" : t.toLowerCase();
  if (r === n) return new p(e.value, t);
  const i = e.unit.toLowerCase(), o = e.value, s = fr(i), a = fr(n);
  return !a || s !== a ? null : new p(o * a.ratios[i] / a.ratios[n], t);
}
function at(e) {
  const t = e.toLowerCase();
  return t === "number" ? {} : t === "percent" || t === "%" ? { percent: 1 } : R.absoluteLengths.units.has(t) || R.fontRelativeLengths.units.has(t) || R.viewportRelativeLengths.units.has(t) ? { length: 1 } : R.angle.units.has(t) ? { angle: 1 } : R.time.units.has(t) ? { time: 1 } : R.frequency.units.has(t) ? { frequency: 1 } : R.resolution.units.has(t) ? { resolution: 1 } : t === "fr" ? { flex: 1 } : null;
}
var p = class Me extends A {
  _value;
  _unit;
  constructor(t, r) {
    if (super(), typeof t != "number" || isNaN(t)) throw new TypeError("CSSUnitValue value must be a number");
    if (typeof r != "string") throw new TypeError("CSSUnitValue unit must be a string");
    if (this._value = t, this._unit = r.toLowerCase(), !at(this._unit)) throw new TypeError(`Unknown unit: ${r}`);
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
    return at(this.unit);
  }
  _serialize(t, r, n, i, o) {
    let s = "", a = !1;
    n instanceof Me && (this.unit === n.unit ? this.value < n.value && (a = !0) : (n.value === 0 && this.value < 0, a = !0)), i instanceof Me && (this.unit === i.unit ? this.value > i.value && (a = !0) : (i.value === 0 && this.value > 0, a = !0)), (n && !(n instanceof Me) || i && !(i instanceof Me)) && (a = !0);
    const l = !a && o && this.value < 0;
    return l && (s += "("), this.unit === "number" ? s += `${this.value}` : this.unit === "percent" ? s += `${this.value}%` : s += `${this.value}${this.unit}`, l && (s += ")"), a ? `calc(${s})` : s;
  }
}, sn = class Di {
  _values;
  constructor(t) {
    this._values = [...t];
  }
  get length() {
    return this._values.length;
  }
  static create(t) {
    const r = new Di(t);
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
}, ue = class an extends A {
  constructor() {
    if (super(), this.constructor === an) throw new TypeError("CSSMathValue cannot be directly constructed");
  }
  get operator() {
    throw this instanceof an ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSMathValue");
  }
};
function br(e, t) {
  const r = t.map(C);
  if (r.length === 0) throw new DOMException(`${e} requires at least one argument`, "SyntaxError");
  return sn.create(r);
}
var ds = {
  length: "px",
  angle: "deg",
  time: "s",
  frequency: "hz",
  resolution: "dppx"
};
function Hi(e) {
  if (e instanceof p && ps.has(e.unit)) {
    const t = e.type();
    for (const [r, n] of Object.entries(ds)) if (t[r] === 1) try {
      return e.to(n);
    } catch {
      return e;
    }
  }
  return e;
}
function Ui(e, t) {
  const r = (o) => {
    const s = o.type();
    return Object.keys(s).every((a) => a === "percentHint" ? s[a] === void 0 : s[a] === 0) ? 1 : s.percent === 1 ? 2 : 3;
  }, n = r(e), i = r(t);
  return n !== i ? n - i : e instanceof p && t instanceof p && n === 3 ? e.unit.localeCompare(t.unit) : 0;
}
var q = class Zt extends ue {
  _values;
  constructor(...t) {
    super(), this._values = br("CSSMathSum", t), this.type();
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
    const a = Array.from(this.values).map(Hi).sort(Ui);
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
    super(), this._values = br("CSSMathProduct", t), this.type();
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
    let t = st();
    for (const r of this.values) {
      const n = _i(t, r.type());
      if (!n) throw new TypeError("Incompatible percent hints");
      t = n;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Qt)) throw new TypeError("Value of 'this' is not a CSSMathProduct");
    let s = "";
    r || (t ? s += "(" : s += "calc(");
    const a = Array.from(this.values).map(Hi), l = [], u = [];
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
    l.sort((h, m) => Ui(h.val, m.val));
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
}, Ne = class Jt extends ue {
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
    super(), this._values = br("CSSMathMin", t), this.type();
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
}, Le = class tr extends ue {
  _values;
  constructor(...t) {
    super(), this._values = br("CSSMathMax", t), this.type();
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
}, Dt = class Ke extends ue {
  _lower;
  _value;
  _upper;
  constructor(t, r, n) {
    super(), this._lower = C(t), this._value = C(r), this._upper = C(n);
    const i = this._lower.type(), o = this._value.type(), s = this._upper.type(), a = J(i, o);
    if (!a || !J(a, s)) throw new TypeError("CSSMathClamp arguments must be of compatible types");
  }
  get lower() {
    if (!(this instanceof Ke)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._lower;
  }
  get value() {
    if (!(this instanceof Ke)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._value;
  }
  get upper() {
    if (!(this instanceof Ke)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._upper;
  }
  get operator() {
    if (!(this instanceof Ke)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return "clamp";
  }
  type() {
    return J(J(this.lower.type(), this.value.type()), this.upper.type());
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Ke)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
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
}, Ni = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, zi = class extends M {
  constructor(e, t = "unrestricted") {
    super(), this.value = e, this.type = t;
  }
  value;
  type;
}, ln = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, ys = class extends M {
}, bt = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, Mr = class extends M {
}, z = class extends M {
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
}, _e = class extends M {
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
}, X = class extends M {
}, ms = class extends M {
}, Ss = class extends M {
}, ws = class extends M {
}, gs = class extends M {
}, be = class extends M {
}, Ln = class extends M {
}, Bi = class extends M {
}, O = class extends M {
}, Q = class extends M {
}, Pn = class extends M {
}, ji = class extends M {
}, vs = class {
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
function An(e) {
  return e === 10;
}
function Ce(e) {
  return An(e) || e === 9 || e === 32;
}
function Z(e) {
  return typeof e == "number" && e >= 48 && e <= 57;
}
function oi(e) {
  return typeof e != "number" ? !1 : Z(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function bs(e) {
  return typeof e == "number" && e >= 65 && e <= 90;
}
function Cs(e) {
  return typeof e == "number" && e >= 97 && e <= 122;
}
function xs(e) {
  return bs(e) || Cs(e);
}
function Es(e) {
  return typeof e == "number" && e >= 128;
}
function hr(e) {
  return xs(e) || Es(e) || e === 95;
}
function qi(e) {
  return hr(e) || Z(e) || e === 45;
}
function Ts(e) {
  return typeof e != "number" ? !1 : e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function Be(e, t) {
  return e === 92 && !An(t);
}
function rr(e, t, r) {
  return e === 45 ? hr(t) || t === 45 || Be(t, r) : hr(e) ? !0 : e === 92 ? Be(e, t) : !1;
}
function Vr(e, t, r) {
  return e === 43 || e === 45 ? Z(t) || t === 46 && Z(r) : Z(e === 46 ? t : e);
}
function Cr(e) {
  const t = e.consume();
  if (oi(t)) {
    const r = [t];
    for (; oi(e.peek()[0]) && r.length < 6; ) r.push(e.consume());
    Ce(e.peek()[0]) && e.consume();
    const n = String.fromCodePoint(...r), i = parseInt(n, 16);
    return i === 0 || i > 1114111 ? 65533 : i;
  } else return typeof t > "u" ? 65533 : t;
}
function si(e, t) {
  let r = "";
  for (; ; ) {
    const n = e.consume();
    if (n === t) return new ln(r);
    if (typeof n > "u") return new ln(r);
    if (n === 10)
      return e.reconsume(n), new ys();
    if (n === 92) {
      const i = e.peek()[0];
      typeof i > "u" || (An(i) ? e.consume() : r += String.fromCodePoint(Cr(e)));
    } else r += String.fromCodePoint(n);
  }
}
function pr(e) {
  let t = "";
  for (; ; ) {
    const r = e.consume();
    if (qi(r)) t += String.fromCodePoint(r);
    else if (Be(r, e.peek()[0]))
      e.reconsume(r), t += String.fromCodePoint(Cr(e));
    else
      return e.reconsume(r), t;
  }
}
function ks(e) {
  let t = "integer", r = "";
  const n = e.peek()[0];
  for ((n === 43 || n === 45) && (r += String.fromCodePoint(e.consume())); Z(e.peek()[0]); ) r += String.fromCodePoint(e.consume());
  const i = e.peek();
  if (i[0] === 46 && Z(i[1]))
    for (r += String.fromCodePoint(e.consume(), e.consume()), t = "number"; Z(e.peek()[0]); ) r += String.fromCodePoint(e.consume());
  const o = e.peek();
  return (o[0] === 69 || o[0] === 101) && ((o[1] === 45 || o[1] === 43) && Z(o[2]) ? (r += String.fromCodePoint(e.consume(), e.consume(), e.consume()), t = "number") : Z(o[1]) && (r += String.fromCodePoint(e.consume(), e.consume()), t = "number")), {
    value: parseFloat(r),
    type: t
  };
}
function Bt(e) {
  const t = ks(e), r = e.peek();
  if (rr(r[0], r[1], r[2])) {
    const n = pr(e);
    return new te(t.value, t.type, n);
  } else return e.peek()[0] === 37 ? (e.consume(), new _e(t.value)) : new H(t.value, t.type);
}
function Rr(e) {
  for (; ; ) {
    const t = e.consume();
    if (t === 41 || typeof t > "u") return;
    Be(t, e.peek()[0]) && (e.reconsume(t), Cr(e));
  }
}
function Ms(e) {
  let t = "";
  for (; Ce(e.peek()[0]); ) e.consume();
  for (; ; ) {
    const r = e.consume();
    if (r === 41) return new bt(t);
    if (typeof r > "u") return new bt(t);
    if (Ce(r)) {
      for (; Ce(e.peek()[0]); ) e.consume();
      const n = e.peek()[0];
      return n === 41 || typeof n > "u" ? (e.consume(), new bt(t)) : (Rr(e), new Mr());
    } else {
      if (r === 34 || r === 39 || r === 40 || Ts(r))
        return Rr(e), new Mr();
      if (r === 92)
        if (Be(r, e.peek()[0])) t += String.fromCodePoint(Cr(e));
        else
          return Rr(e), new Mr();
      else t += String.fromCodePoint(r);
    }
  }
}
function Lr(e) {
  const t = pr(e);
  if (t.toLowerCase() === "url" && e.peek()[0] === 40) {
    for (e.consume(); Ce(e.peek()[0]) && Ce(e.peek()[1]); ) e.consume();
    const r = e.peek()[0], n = e.peek()[1];
    return r === 34 || r === 39 || Ce(r) && (n === 34 || n === 39) ? new $(t) : Ms(e);
  } else return e.peek()[0] === 40 ? (e.consume(), new $(t)) : new ee(t);
}
function Vs(e) {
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
      return new X();
    } else {
      if (t === 34) return si(e, t);
      if (t === 35)
        if (qi(r[0]) || Be(r[0], r[1])) {
          let n = "unrestricted";
          return rr(r[0], r[1], r[2]) && (n = "id"), new zi(pr(e), n);
        } else return new z(String.fromCodePoint(t));
      else return t === 39 ? si(e, t) : t === 40 ? new O() : t === 41 ? new Q() : t === 43 ? Vr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new z(String.fromCodePoint(t)) : t === 44 ? new be() : t === 45 ? Vr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : r[0] === 45 && r[1] === 62 ? (e.consume(), e.consume(), new Ss()) : rr(r[0], r[1], r[2]) ? (e.reconsume(t), Lr(e)) : new z(String.fromCodePoint(t)) : t === 46 ? Vr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new z(String.fromCodePoint(t)) : t === 58 ? new ws() : t === 59 ? new gs() : t === 60 ? r[0] === 33 && r[1] === 45 && r[2] === 45 ? (e.consume(), e.consume(), e.consume(), new ms()) : new z(String.fromCodePoint(t)) : t === 64 ? rr(r[0], r[1], r[2]) ? new Ni(pr(e)) : new z(String.fromCodePoint(t)) : t === 91 ? new Ln() : t === 92 ? Be(r[0], r[1]) ? (e.reconsume(t), Lr(e)) : new z(String.fromCodePoint(t)) : t === 93 ? new Bi() : t === 123 ? new Pn() : t === 125 ? new ji() : Z(t) ? (e.reconsume(t), Bt(e)) : hr(t) ? (e.reconsume(t), Lr(e)) : new z(String.fromCodePoint(t));
    }
}
function Rt(e) {
  const t = new vs(e), r = [];
  for (; ; ) {
    const n = Vs(t);
    if (typeof n > "u") return r;
    r.push(n);
  }
}
var Rs = /* @__PURE__ */ new Set([
  "px",
  "deg",
  "s",
  "hz",
  "dppx",
  "number",
  "fr"
]), On = /* @__PURE__ */ new Set([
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
function Pr(e) {
  return Rs.has(e.toLowerCase());
}
var Ar = null;
function ct() {
  if (!Ar) {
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
    Ar = document.createElement("div").style;
  }
  return Ar;
}
function Ls(e) {
  return e.replace(/-([a-z])/g, (t) => t[1].toUpperCase());
}
function Y(e) {
  if (e.startsWith("--")) return !0;
  const t = ct(), r = Ls(e), n = r.charAt(0).toLowerCase() + r.slice(1);
  return r in t || n in t;
}
function ge(e) {
  if (e.startsWith("--")) return !1;
  const t = e.toLowerCase();
  if (t === "all") return !0;
  if (!Y(t)) return !1;
  const r = ct();
  return r.cssText = "", r.setProperty(t, "inherit"), r.length > 1;
}
function Ps(e, t) {
  return e.reduce((r, n) => {
    const i = n[t];
    return r.has(i) ? r.get(i).push(n) : r.set(i, [n]), r;
  }, /* @__PURE__ */ new Map());
}
function ai(e, t) {
  const r = [], n = [];
  for (const i of e) t(i) ? r.push(i) : n.push(i);
  return [r, n];
}
function Ve(e, t = {}) {
  function r(n) {
    return Array.from(n).map((i) => Ve(i, t));
  }
  if (e instanceof p)
    return e.unit === "percent" && t.percentageReference ? new p(e.value / 100 * t.percentageReference.value, t.percentageReference.unit) : (e instanceof p && e.unit === "em" && t.fontSize && (e = new p(e.value * t.fontSize.value, t.fontSize.unit)), e);
  if (e instanceof V)
    return e.value === "e" ? new p(Math.E, "number") : e.value === "pi" ? new p(Math.PI, "number") : e;
  if (!e.operator) return e;
  switch (e.operator) {
    case "sum":
      e = new q(...r(e.values));
      break;
    case "product":
      e = new we(...r(e.values));
      break;
    case "negate":
      e = new Ne(Ve(e.value, t));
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
      e = new Le(...r(e.values));
  }
  if (e instanceof ae || e instanceof Le) {
    const n = Array.from(e.values);
    if (n.every((i) => i instanceof p && i.unit !== "percent" && Pr(i.unit) && i.unit === n[0].unit)) {
      const i = e.operator;
      return new p(Math[i](...n.map((o) => o.value)), n[0].unit);
    }
  }
  if (e instanceof ae || e instanceof Le) {
    const n = Array.from(e.values), [i, o] = ai(n, (a) => a instanceof p && a.unit !== "percent"), s = Array.from(Ps(i, "unit").values());
    if (s.some((a) => a.length > 0)) {
      const a = e.operator, l = s.map((u) => new p(Math[a](...u.map(({ value: c }) => c)), u[0].unit));
      e instanceof ae ? e = new ae(...l, ...o) : e = new Le(...l, ...o);
    }
    return n.length === 1 ? n[0] : e;
  }
  if (e instanceof Ne)
    return e.value instanceof Ne ? e.value.value : e;
  if (e instanceof ve)
    return e.value instanceof ve ? e.value.value : e;
  if (e instanceof q) {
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
            const x = Rn(S, m);
            return y + (x ? x.value : S.value);
          }, 0);
          u.push(new p(w, m));
        }
      }
      return [...a, ...u];
    }, i = [];
    for (const o of e.values) o instanceof q ? i.push(...o.values) : i.push(o);
    return i = n(i), i.length === 1 ? i[0] : new q(...i);
  }
  if (e instanceof we) {
    let n = [];
    for (const s of e.values) s instanceof we ? n.push(...s.values) : n.push(s);
    const [i, o] = ai(n, (s) => s instanceof p && s.unit === "number");
    if (i.length > 1 && (n = [new p(i.reduce((s, a) => s * a.value, 1), "number"), ...o]), n.length === 2) {
      let s, a;
      for (const l of n) l instanceof p && l.unit === "number" ? s = l : l instanceof q && Array.from(l.values).every((u) => u instanceof p) && (a = l);
      if (s && a) return new q(...Array.from(a.values).map((l) => new p(l.value * s.value, l.unit)));
    }
    if (n.every((s) => s instanceof p && Pr(s.unit) || s instanceof ve && s.value instanceof p && Pr(s.value.unit))) try {
      const s = new we(...n).toSum();
      if (s && s.values.length === 1) return s.values[0];
    } catch (s) {
      if (!(s instanceof TypeError)) throw s;
    }
    return new we(...n);
  }
  return e;
}
function As(e, t) {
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
function Os(e, t) {
  const r = st();
  for (const o of Object.keys(r))
    o !== "percentHint" && (r[o] = (e[o] || 0) + (t[o] || 0));
  const n = e.percentHint, i = t.percentHint;
  return n && i && n !== i ? null : (r.percentHint = n || i, r);
}
function li(e) {
  let t = st();
  for (const [r, n] of Object.entries(e)) {
    const i = at(r);
    if (i === null) return null;
    const o = st();
    for (const [a, l] of Object.entries(i)) o[a] = l * n;
    const s = Os(t, o);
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
      for (const o of t) for (const s of n) i.push([o[0] * s[0], As(o[1], s[1])]);
      t = i;
    }
    return t;
  } else if (e instanceof q) {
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
      let r = li(t[0][1]);
      if (r === null) return null;
      for (let n = 1; n < t.length; n++) {
        const i = li(t[n][1]);
        if (i === null) return null;
        const o = J(r, i);
        if (o === null) return null;
        r = o;
      }
    }
    return t;
  } else if (e instanceof Ne) {
    const t = se(e.value);
    if (t === null) return null;
    for (const r of t) r[0] = -r[0];
    return t;
  } else if (e instanceof ae || e instanceof Le) {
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
function $s(e, t) {
  if (at(t) === null) throw new DOMException("The string did not match the expected pattern.", "SyntaxError");
  const r = se(e);
  if (!r) throw new TypeError();
  if (r.length > 1) throw new TypeError("Sum has more than one item");
  const n = Rn(Fi(r[0]), t);
  if (n === null) throw new TypeError();
  return n;
}
function Fi(e) {
  const [t, r] = e, n = Object.entries(r);
  if (n.length > 1) return null;
  if (n.length === 0) return new p(t, "number");
  const i = n[0];
  return i[1] !== 1 ? null : new p(t, i[0]);
}
function _s(e, ...t) {
  if (t && t.length) {
    for (const s of t) if (at(s) === null) throw new DOMException(`Invalid unit: ${s}`, "SyntaxError");
    if (new Set(t).size !== t.length) throw new TypeError("Duplicate units are not allowed");
  }
  const r = se(e);
  if (!r) throw new TypeError("Failed to create sum value");
  const n = [];
  for (const s of r) {
    const a = Fi(s);
    if (a === null) throw new TypeError("Failed to create CSSUnitValue from sum item");
    n.push(a);
  }
  if (!t || t.length === 0)
    return n.sort((s, a) => s.unit.localeCompare(a.unit)), new q(...n);
  const i = [], o = [...n];
  for (const s of t) {
    let a = 0;
    for (let l = o.length - 1; l >= 0; l--) {
      const u = Rn(o[l], s);
      u !== null && (a += u.value, o.splice(l, 1));
    }
    i.push(new p(a, s));
  }
  if (o.length > 0) throw new TypeError("Leftover units that were not asked for");
  return new q(...i);
}
var ft = class {
  constructor(e, t) {
    this.name = e, this.values = t;
  }
  name;
  values;
}, $n = class {
  constructor(e, t) {
    this.value = e, this.associatedToken = t;
  }
  value;
  associatedToken;
};
function Is(e) {
  if (Array.isArray(e)) return e;
  if (typeof e == "string") return Rt(e);
  throw new TypeError(`Invalid input type ${typeof e}`);
}
function Ds(e, t) {
  const r = new ft(e.value, []);
  for (; ; ) {
    const n = t.shift();
    if (n instanceof Q) return r;
    if (typeof n > "u") return r;
    t.unshift(n), r.values.push(_n(t));
  }
}
function Hs(e, t) {
  let r;
  if (t instanceof Pn) r = ji;
  else if (t instanceof O) r = Q;
  else if (t instanceof Ln) r = Bi;
  else return;
  const n = new $n([], t);
  for (; ; ) {
    const i = e.shift();
    if (i instanceof r) return n;
    if (typeof i > "u") return n;
    e.unshift(i), n.value.push(_n(e));
  }
}
function _n(e) {
  const t = e.shift();
  return t instanceof Pn || t instanceof Ln || t instanceof O ? Hs(e, t) : t instanceof $ ? Ds(t, e) : t;
}
function Us(e) {
  const t = Is(e);
  for (; t[0] instanceof X; ) t.shift();
  if (typeof t[0] > "u") return null;
  const r = _n(t);
  for (; t[0] instanceof X; ) t.shift();
  return typeof t[0] > "u" ? r : null;
}
function ui(e) {
  if (e instanceof O || e instanceof Q) return 6;
  if (e instanceof z) {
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
function pt(e) {
  return e[e.length - 1];
}
function Or(e, t, r) {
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
function Ns(e) {
  const t = [], r = [];
  let n = null;
  for (; e.length; ) {
    const i = e.shift();
    if (i instanceof H || i instanceof te || i instanceof _e || i instanceof ft || i instanceof $n || i instanceof ee)
      r.push(i), n = i;
    else if (i instanceof z && [
      "*",
      "/",
      "+",
      "-"
    ].includes(i.value)) {
      if (n === null || n instanceof O || n instanceof z && [
        "*",
        "/",
        "+",
        "-"
      ].includes(n.value)) {
        i.value === "-" && (i.isUnary = !0, t.push(i));
        continue;
      }
      for (; t.length && !(pt(t) instanceof O) && ui(pt(t)) > ui(i); ) {
        const o = t.pop();
        if (o.isUnary) {
          const s = r.pop();
          r.push({
            type: "NEGATE",
            value: s
          });
        } else {
          const s = r.pop(), a = r.pop();
          r.push(Or(o, a, s));
        }
      }
      t.push(i), n = i;
    } else if (i instanceof O)
      t.push(i), n = i;
    else if (i instanceof Q) {
      if (!t.length) return null;
      for (; !(pt(t) instanceof O); ) {
        const o = t.pop();
        if (o.isUnary) {
          const s = r.pop();
          r.push({
            type: "NEGATE",
            value: s
          });
        } else {
          const s = r.pop(), a = r.pop();
          r.push(Or(o, a, s));
        }
      }
      if (!(pt(t) instanceof O)) return null;
      t.pop(), n = i;
    } else if (!(i instanceof X))
      return null;
  }
  for (; t.length; ) {
    if (pt(t) instanceof O) return null;
    const i = t.pop();
    if (i.isUnary) {
      const o = r.pop();
      r.push({
        type: "NEGATE",
        value: o
      });
    } else {
      const o = r.pop(), s = r.pop();
      r.push(Or(i, s, o));
    }
  }
  return r[0];
}
function St(e) {
  if (e.type === "ADDITION") return new q(...e.values.map((t) => St(t)));
  if (e.type === "MULTIPLICATION") return new we(...e.values.map((t) => St(t)));
  if (e.type === "NEGATE") return new Ne(St(e.value));
  if (e.type === "INVERT") return new ve(St(e.value));
  if (e instanceof $n) return In(new ft("calc", e.value));
  if (e instanceof ee) {
    if (e.value === "e") return new p(Math.E, "number");
    if (e.value === "pi") return new p(Math.PI, "number");
    throw new DOMException("Invalid math expression", "SyntaxError");
  } else return Wi(e);
}
function zs(e) {
  const t = [];
  let r = [];
  for (const n of e) n instanceof be ? (t.push(r), r = []) : r.push(n);
  return t.push(r), t;
}
function In(e) {
  if (e.name === "min" || e.name === "max" || e.name === "clamp") {
    const n = zs(e.values).map((i) => {
      if (i.filter((o) => !(o instanceof X)).length === 0) throw new DOMException("Empty argument in math function", "SyntaxError");
      return Ve(In(new ft("calc", i)));
    });
    if (e.name === "min") return new ae(...n);
    if (e.name === "max") return new Le(...n);
    if (n.length !== 3) throw new DOMException("clamp() requires exactly 3 arguments", "SyntaxError");
    return new Dt(n[0], n[1], n[2]);
  }
  if (e.name !== "calc") throw new DOMException("Expected calc(), min(), max() or clamp()", "SyntaxError");
  const t = St(Ns([...e.values]));
  let r;
  try {
    r = Ve(t);
  } catch {
    throw new DOMException("Failed to simplify calculation", "SyntaxError");
  }
  return r instanceof p ? new q(r) : r;
}
function Wi(e) {
  if (e instanceof ft && [
    "calc",
    "min",
    "max",
    "clamp"
  ].includes(e.name)) return In(e);
  if (e instanceof H) return new p(e.value, "number");
  if (e instanceof _e) return new p(e.value, "percent");
  if (e instanceof te) return new p(e.value, e.unit);
  throw new DOMException("Invalid numeric token", "SyntaxError");
}
function Dn(e) {
  const t = Us(e);
  if (t === null) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (!(t instanceof H || t instanceof _e || t instanceof te || t instanceof ft)) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (t instanceof te && at(t.unit) === null)
    throw new DOMException("Invalid unit", "SyntaxError");
  try {
    return Wi(t);
  } catch (r) {
    throw r instanceof TypeError || r instanceof RangeError ? new DOMException(r.message, "SyntaxError") : r;
  }
}
is({
  UnitValue: p,
  MathSum: q,
  MathProduct: we,
  MathNegate: Ne,
  MathInvert: ve,
  MathMin: ae,
  MathMax: Le,
  MathClamp: Dt
});
ns({
  parse: Dn,
  to: $s,
  toSum: _s
});
var Te = class Ge {
  constructor() {
    if (this.constructor === Ge) throw new TypeError("CSSTransformComponent cannot be directly constructed");
  }
  get is2D() {
    throw this instanceof Ge ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  set is2D(t) {
    throw this instanceof Ge ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toMatrix() {
    throw this instanceof Ge ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toString() {
    throw this instanceof Ge ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
};
function it(e) {
  return typeof e == "number" ? !0 : vr(e.type());
}
var un = class re extends v {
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
}, Ye = class ne extends Te {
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
    if (!(t instanceof A) || !ii(t.type())) throw new TypeError("CSSTranslate.x must be a length or percentage");
    this._x = t;
  }
  get y() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof A) || !ii(t.type())) throw new TypeError("CSSTranslate.y must be a length or percentage");
    this._y = t;
  }
  get z() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof A) || !Vn(t.type())) throw new TypeError("CSSTranslate.z must be a length");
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
}, Ze = class G extends Te {
  _x;
  _y;
  _z;
  _angle;
  _is2D;
  constructor(t, r, n, i) {
    super(), typeof r > "u" ? (this.angle = t, this.x = 0, this.y = 0, this.z = 1, this._is2D = !0) : (this.x = t, this.y = r, this.z = n, this.angle = i, this._is2D = !1);
  }
  get x() {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._x;
  }
  set x(t) {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!it(t)) throw new TypeError("CSSRotate.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!it(t)) throw new TypeError("CSSRotate.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!it(t)) throw new TypeError("CSSRotate.z must be a number");
    this._z = C(t);
  }
  get angle() {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._angle;
  }
  set angle(t) {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSRotate.angle must be an angle");
    this._angle = t;
  }
  get is2D() {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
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
    if (!(this instanceof G)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this.is2D ? `rotate(${this.angle.toString()})` : `rotate3d(${C(this.x).toString()}, ${C(this.y).toString()}, ${C(this.z).toString()}, ${this.angle.toString()})`;
  }
}, Xe = class ie extends Te {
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
    if (!it(t)) throw new TypeError("CSSScale.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!it(t)) throw new TypeError("CSSScale.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!it(t)) throw new TypeError("CSSScale.z must be a number");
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
}, Ki = class Qe extends Te {
  _ax;
  _ay;
  constructor(t, r) {
    super(), this.ax = t, this.ay = r;
  }
  get ax() {
    if (!(this instanceof Qe)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ax;
  }
  set ax(t) {
    if (!(this instanceof Qe)) throw new TypeError("Value of 'this' is not a CSSSkew");
    if (!(t instanceof A) || !Oe(t.type())) throw new TypeError("CSSSkew.ax must be an angle");
    this._ax = t;
  }
  get ay() {
    if (!(this instanceof Qe)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ay;
  }
  set ay(t) {
    if (!(this instanceof Qe)) throw new TypeError("Value of 'this' is not a CSSSkew");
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
    if (!(this instanceof Qe)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this.ay instanceof p && this.ay.value === 0 ? `skew(${this.ax.toString()})` : `skew(${this.ax.toString()}, ${this.ay.toString()})`;
  }
}, Gi = class nr extends Te {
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
}, Yi = class ir extends Te {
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
}, Zi = class or extends Te {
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
      if (!Vn(r.type())) throw new TypeError("CSSPerspective length must be a length");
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
}, cn = class Je extends Te {
  _matrix;
  _is2D;
  constructor(t, r) {
    super(), this.matrix = DOMMatrix.fromMatrix(t);
    let n;
    r && typeof r == "object" && (n = r.is2D), this.is2D = typeof n == "boolean" ? n : t.is2D;
  }
  get matrix() {
    if (!(this instanceof Je)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._matrix;
  }
  set matrix(t) {
    if (!(this instanceof Je)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    if (!(t instanceof DOMMatrix)) throw new TypeError("CSSMatrixComponent.matrix must be a DOMMatrix");
    this._matrix = t;
  }
  get is2D() {
    if (!(this instanceof Je)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof Je)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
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
    if (!(this instanceof Je)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this.is2D ? `matrix(${this.matrix.a}, ${this.matrix.b}, ${this.matrix.c}, ${this.matrix.d}, ${this.matrix.e}, ${this.matrix.f})` : `matrix3d(${this.matrix.m11}, ${this.matrix.m12}, ${this.matrix.m13}, ${this.matrix.m14}, ${this.matrix.m21}, ${this.matrix.m22}, ${this.matrix.m23}, ${this.matrix.m24}, ${this.matrix.m31}, ${this.matrix.m32}, ${this.matrix.m33}, ${this.matrix.m34}, ${this.matrix.m41}, ${this.matrix.m42}, ${this.matrix.m43}, ${this.matrix.m44})`;
  }
}, fn = null;
function Bs(e) {
  fn = e;
}
var ke = class Xi extends v {
  constructor() {
    if (super(), this.constructor === Xi) throw new TypeError("CSSColorValue cannot be directly constructed");
  }
  static parse(t) {
    if (arguments.length < 1) throw new TypeError(`Failed to execute 'parse' on 'CSSColorValue': 1 argument required, but only ${arguments.length} present.`);
    if (!fn) throw new Error("Color parser not registered. Make sure to import the index entry point.");
    return fn(t);
  }
};
function $r(e) {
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
  return Ht(e, t, (r) => gr(r.type()), "must be a percent", (r) => new p(r * 100, "percent"));
}
function _r(e, t) {
  return Ht(e, t, (r) => gr(r.type()) || vr(r.type()), "must be a number or percent", (r) => new p(r * 100, "percent"));
}
function js(e) {
  return Ht(e, "CSSHSL.h", (t) => Oe(t.type()) || vr(t.type()), "must be an angle or a number", (t) => new p(t, "deg"), ["none", "undefined"]);
}
function qs(e) {
  if (e === void 0 || typeof e == "number" || typeof e == "string" || e instanceof V) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!(e instanceof A)) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!Oe(e.type())) throw new DOMException("CSSHWB.h must be an angle", "SyntaxError");
  return e;
}
function dr(e, t) {
  return Ht(e, t, (r) => gr(r.type()) || vr(r.type()), "must be a number or percent", (r) => new p(r, "number"));
}
function Qi(e) {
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
    this._r = _r(t, "CSSRGB.r");
  }
  get g() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._g;
  }
  set g(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._g = _r(t, "CSSRGB.g");
  }
  get b() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._b = _r(t, "CSSRGB.b");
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
}, Ji = class he extends ke {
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
    this._h = js(t);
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
}, eo = class pe extends ke {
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
    this._h = qs(t);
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
}, to = class de extends ke {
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
}, ro = class ye extends ke {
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
    this._h = Qi(t);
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
}, no = class me extends ke {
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
}, io = class Se extends ke {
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
    this._h = Qi(t);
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
}, oo = class He extends ke {
  _colorSpace;
  _channels;
  _alpha;
  constructor(t, r, n = 1) {
    super(), this.colorSpace = typeof t == "string" ? new V(t) : t, this._channels = r.map($r), this.alpha = $r(n);
  }
  get colorSpace() {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._colorSpace;
  }
  set colorSpace(t) {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof V)) throw new TypeError("CSSColor.colorSpace must be a CSSKeywordValue");
    this._colorSpace = t;
  }
  get channels() {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._channels;
  }
  set channels(t) {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!Array.isArray(t)) throw new TypeError("CSSColor.channels must be an array");
    this._channels = t.map($r);
  }
  get alpha() {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof He)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof A) && !(t instanceof V)) throw new TypeError("CSSColor.alpha must be a CSSNumericValue or CSSKeywordValue");
    this._alpha = t;
  }
  toString() {
    const t = this.channels.map((r) => r.toString()).join(" ");
    return `color(${this.colorSpace.toString()} ${t} / ${this.alpha.toString()})`;
  }
};
function Fs(e, t) {
  if (e.toLowerCase().startsWith("--")) return !1;
  const r = ct();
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
function ci(e, t) {
  const r = e.toLowerCase();
  if (!On.has(r) && t.length > 1) throw new TypeError(`Property ${e} is not list-valued and cannot accept multiple values`);
  if (t.length > 1) for (const l of t) {
    if (l instanceof Ue) throw new TypeError("Cannot mix CSSUnparsedValue with other values");
    if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot mix variable references with other values");
  }
  function n(l) {
    const u = l.unit;
    return u === "number" ? new p(1, "number") : u === "percent" ? new p(1, "percent") : ls.has(u) ? new p(1, "px") : us.has(u) ? new p(1, "deg") : cs.has(u) ? new p(1, "s") : fs.has(u) ? new p(1, "Hz") : hs.has(u) ? new p(1, "dpi") : u === "fr" ? new p(1, "fr") : l;
  }
  const i = [], o = [];
  for (const l of t) if (typeof l == "string")
    i.push(l), o.push(l);
  else {
    if (l._associatedProperty && l._associatedProperty !== r) throw new TypeError(`CSSStyleValue is associated with ${l._associatedProperty}, not ${e}`);
    l instanceof p ? (Fs(e, l) ? i.push(`calc(${l.toString()})`) : i.push(l.toString()), o.push(n(l).toString())) : (i.push(l.toString()), o.push(l.toString()));
  }
  const s = i.join(", "), a = o.join(", ");
  if (!r.startsWith("--")) {
    const l = ct();
    if (l.cssText = "", l.setProperty(e, a), l.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${s}`);
  }
  return s;
}
var hn = {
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
}, wt = {};
function so(e) {
  if (!hn[e]) return [e];
  let t = [];
  for (const r of hn[e]) t = t.concat(so(r));
  return t;
}
for (const e of Object.keys(hn)) {
  const t = so(e);
  for (const r of t)
    r !== e && (wt[r] || (wt[r] = []), wt[r].includes(e) || wt[r].push(e));
}
function Ws(e, t) {
  if (e.getPropertyValue(t).toLowerCase().includes("var(")) return !0;
  const r = wt[t.toLowerCase()];
  if (r) {
    for (const n of r) if (e.getPropertyValue(n).toLowerCase().includes("var(")) return !0;
  }
  return !1;
}
var Ks = /* @__PURE__ */ new Set([
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius"
]), Gs = /* @__PURE__ */ new Set([
  "border-image-slice",
  "border-image-width",
  "border-image-outset",
  "border-image-repeat",
  "column-rule-width",
  "column-rule-style",
  "clip-path",
  "clip"
]), ao = /* @__PURE__ */ new Set([
  "initial",
  "inherit",
  "unset",
  "revert",
  "revert-layer"
]);
function gt(e, t, r) {
  const n = t.toLowerCase().trim();
  if (ao.has(n) || n.includes("var(")) return !1;
  const i = e.toLowerCase();
  return i === "filter" || i === "backdrop-filter" ? n !== "none" : i === "cursor" ? n.includes("url(") : i === "will-change" ? n !== "auto" : r && Ks.has(i) ? !0 : r && Gs.has(i);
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
    if (!Y(r)) throw new TypeError(`Unsupported property: ${t}`);
    let n = this.style.getPropertyValue(t);
    if (!n) {
      if (this.element && ge(r)) {
        const i = new v("", U);
        return i._associatedProperty = r, i;
      }
      return;
    }
    if (gt(t, n, !0)) return new v(n, U);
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
    if (!Y(r)) throw new TypeError(`Unsupported property: ${t}`);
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
    if (!Y(t.toLowerCase())) throw new TypeError(`Unsupported property: ${t}`);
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
}, et = class j extends Lt {
  _cache = /* @__PURE__ */ new Map();
  constructor(t, r) {
    if (super(null, t, r), r !== U) throw new TypeError("Illegal constructor");
  }
  get(t) {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!Y(r)) throw new TypeError(`Unsupported property: ${t}`);
    const n = this.style.getPropertyValue(t), i = this._cache.get(r);
    if (i && i.serialized === n) return i.values[0];
    if (i && this._cache.delete(r), !!n) {
      if (ao.has(n.toLowerCase().trim())) return new V(n.trim());
      if (gt(t, n, !1)) return new v(n, U);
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
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!Y(r)) throw new TypeError(`Unsupported property: ${t}`);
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
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    if (!Y(t.toLowerCase())) throw new TypeError(`Unsupported property: ${t}`);
    return this.style.getPropertyValue(t) !== "";
  }
  get size() {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    return this.style.length;
  }
  *keys() {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (let t = 0; t < this.style.length; t++) yield this.style[t];
  }
  *values() {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (const t of this.keys()) yield this.getAll(t);
  }
  *entries() {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    for (const t of this.keys()) yield [t, this.getAll(t)];
  }
  forEach(t) {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    const r = arguments[1];
    for (const [n, i] of this.entries()) t.call(r, i, n, this);
  }
  set(t, ...r) {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const n = t.toLowerCase();
    if (!Y(n)) throw new TypeError(`Unsupported property: ${t}`);
    if (ge(n)) {
      for (const o of r) if (typeof o != "string" && o.constructor !== v && o.constructor !== V && o.constructor !== Ue) throw new TypeError(`Cannot set shorthand property ${t} with ${o.constructor.name}`);
    }
    if (r.length === 0) {
      this.delete(t);
      return;
    }
    const i = ci(t, r);
    this.style.setProperty(t, i);
    try {
      let o;
      const s = ge(n);
      if (gt(t, i, !1)) {
        const a = new v(i, U);
        s && (a._associatedProperty = n), o = [a];
      } else try {
        o = v.parseAll(t, i), s && (o = o.map((a) => {
          if (a instanceof V || a instanceof Ue) return a;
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
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const n = t.toLowerCase();
    if (!Y(n)) throw new TypeError(`Unsupported property: ${t}`);
    if (ge(n)) throw new TypeError(`Cannot append to shorthand property: ${t}`);
    if (!On.has(n)) throw new TypeError(`Property is not list-valued: ${t}`);
    if (r.length === 0) return;
    for (const l of r) {
      if (l instanceof Ue) throw new TypeError("Cannot append CSSUnparsedValue");
      if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot append variable reference");
    }
    if (Ws(this.style, t)) throw new TypeError("Cannot append to a value containing variable references");
    const i = this.style.getPropertyValue(t), o = this._cache.get(n);
    let s = [];
    if (o && o.serialized === i) s = o.values;
    else if (i)
      if (gt(t, i, !1)) s = [new v(i, U)];
      else try {
        s = v.parseAll(t, i);
      } catch {
        s = [i];
      }
    const a = ci(t, [...s, ...r]);
    this.style.setProperty(t, a);
    try {
      let l;
      gt(t, a, !1) ? l = [new v(a, U)] : l = v.parseAll(t, a), this._cache.set(n, {
        values: l,
        serialized: this.style.getPropertyValue(t)
      });
    } catch {
      this._cache.delete(n);
    }
  }
  delete(t) {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    if (!t) throw new TypeError("Property name cannot be null or empty");
    const r = t.toLowerCase();
    if (!Y(r)) throw new TypeError(`Unsupported property: ${t}`);
    this.style.removeProperty(t), this._cache.delete(r);
  }
  clear() {
    if (!(this instanceof j)) throw new TypeError("Value of 'this' is not a StylePropertyMap");
    this.style.cssText = "", this._cache.clear();
  }
};
Lt.prototype[Symbol.iterator] = Lt.prototype.entries;
et.prototype[Symbol.iterator] = et.prototype.entries;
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
function pn(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!Y(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (i.startsWith("--")) return dn(Rt(n));
  if (!n.toLowerCase().includes("var(")) {
    const s = ct();
    s.cssText = "";
    try {
      if (s.setProperty(e, n), s.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${t}`);
    } catch {
      throw new TypeError(`Invalid value for property ${e}: ${t}`);
    }
  }
  try {
    return Dn(n);
  } catch {
  }
  const o = Rt(n);
  if (o.length === 0) throw new TypeError("Invalid CSS value");
  if (o.some((s) => s instanceof $ && s.value.toLowerCase() === "var")) return dn(o);
  if (e.toLowerCase() === "transform" || Xs(o)) try {
    return ea(o);
  } catch {
  }
  if (r && Qs(o, n)) try {
    return uo(o, n);
  } catch {
    return new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  }
  return Js(o, n) ? new Oi(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : o.length === 1 && o[0] instanceof ee ? yr[o[0].value.toLowerCase()] ? new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : new V(o[0].value) : new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
}
function lo(e) {
  return e.map((t) => t instanceof X ? " " : t instanceof z || t instanceof ee ? t.value : t instanceof $ ? `${t.value}(` : t instanceof H ? `${t.value}` : t instanceof _e ? `${t.value}%` : t instanceof te ? `${t.value}${t.unit}` : t instanceof be ? "," : t instanceof O ? "(" : t instanceof Q ? ")" : t instanceof bt ? `url(${t.value})` : t instanceof ln ? `"${t.value}"` : t instanceof zi ? `#${t.value}` : t instanceof Ni ? `@${t.value}` : "").join("").trim();
}
function Ys(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!Y(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (!On.has(i)) return [pn(e, n, r)];
  if (!n.toLowerCase().includes("var(")) {
    const u = ct();
    u.cssText = "";
    try {
      if (u.setProperty(e, n), u.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${t}`);
    } catch {
      throw new TypeError(`Invalid value for property ${e}: ${t}`);
    }
  }
  const o = Rt(n), s = [];
  let a = [], l = 0;
  for (const u of o) u instanceof O || u instanceof $ ? (l++, a.push(u)) : u instanceof Q ? (l--, a.push(u)) : u instanceof be && l === 0 ? (s.push(a), a = []) : a.push(u);
  return a.length > 0 && s.push(a), s.map((u) => pn(e, lo(u), r));
}
rs(pn, Ys);
Bs(Zs);
function Zs(e) {
  const t = e.trim();
  return uo(Rt(t), t);
}
function Xs(e) {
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
function Qs(e, t) {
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
function Js(e, t) {
  if (e.some((n) => n instanceof bt)) return !0;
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
function ea(e) {
  const t = [];
  let r = 0;
  for (; r < e.length; ) {
    const n = e[r];
    if (n instanceof X) {
      r++;
      continue;
    }
    if (!(n instanceof $)) throw new SyntaxError("Expected transform function");
    const i = n.value.toLowerCase(), o = [];
    r++;
    let s = 1;
    for (; r < e.length && s > 0; ) {
      const a = e[r];
      a instanceof O || a instanceof $ ? s++ : a instanceof Q && s--, s > 0 && o.push(a), r++;
    }
    t.push(ta(i, o));
  }
  return new un(t);
}
var xr = (e, t) => {
  if (!e || e.length === 0) throw new SyntaxError("Missing transform argument");
  if (e.length === 1) {
    const n = t(e[0]);
    if (n) return n;
  }
  const r = lo(e);
  try {
    return Dn(r);
  } catch {
    throw new SyntaxError("Invalid transform argument");
  }
}, Fe = (e) => xr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "px");
    throw new TypeError("Expected length or percentage, got number");
  }
  return t instanceof _e ? new p(t.value, "percent") : t instanceof te ? new p(t.value, t.unit) : null;
}), Ir = (e) => xr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "px");
    throw new TypeError("Expected length, got number");
  }
  return t instanceof te ? new p(t.value, t.unit) : null;
}), ce = (e) => xr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "deg");
    throw new TypeError("Expected angle, got number");
  }
  return t instanceof te ? new p(t.value, t.unit) : null;
}), W = (e) => xr(e, (t) => t instanceof H ? new p(t.value, "number") : null);
function ta(e, t) {
  const r = [];
  let n = [], i = 0;
  for (const o of t) o instanceof O || o instanceof $ ? (i++, n.push(o)) : o instanceof Q ? (i--, n.push(o)) : o instanceof be && i === 0 ? (r.push(n), n = []) : o instanceof X && n.length === 0 || n.push(o);
  switch (n.length > 0 && r.push(n), e) {
    case "translate":
      return new Ye(Fe(r[0]), r[1] ? Fe(r[1]) : new p(0, "px"));
    case "translate3d":
      return new Ye(Fe(r[0]), Fe(r[1]), Ir(r[2]));
    case "translatex":
      return new Ye(Fe(r[0]), new p(0, "px"));
    case "translatey":
      return new Ye(new p(0, "px"), Fe(r[0]));
    case "translatez":
      return new Ye(new p(0, "px"), new p(0, "px"), Ir(r[0]));
    case "rotate":
      return new Ze(ce(r[0]));
    case "rotate3d":
      return new Ze(W(r[0]), W(r[1]), W(r[2]), ce(r[3]));
    case "rotatex":
      return new Ze(1, 0, 0, ce(r[0]));
    case "rotatey":
      return new Ze(0, 1, 0, ce(r[0]));
    case "rotatez":
      return new Ze(0, 0, 1, ce(r[0]));
    case "scale":
      return new Xe(W(r[0]), r[1] ? W(r[1]) : W(r[0]));
    case "scale3d":
      return new Xe(W(r[0]), W(r[1]), W(r[2]));
    case "scalex":
      return new Xe(W(r[0]), 1);
    case "scaley":
      return new Xe(1, W(r[0]));
    case "scalez":
      return new Xe(1, 1, W(r[0]));
    case "skew":
      return new Ki(ce(r[0]), r[1] ? ce(r[1]) : new p(0, "deg"));
    case "skewx":
      return new Gi(ce(r[0]));
    case "skewy":
      return new Yi(ce(r[0]));
    case "perspective":
      return new Zi(r[0] && r[0][0] instanceof ee && r[0][0].value.toLowerCase() === "none" ? new V("none") : Ir(r[0]));
    case "matrix": {
      const o = r.map((s) => {
        if (s.length !== 1 || !(s[0] instanceof H)) throw new SyntaxError("Invalid matrix argument");
        return s[0].value;
      });
      return new cn(new DOMMatrix([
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
      return new cn(new DOMMatrix(o));
    }
    default:
      throw new SyntaxError(`Unknown transform function: ${e}`);
  }
}
var ra = /* @__PURE__ */ new Set([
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
function uo(e, t) {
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
    if (ra.has(r)) return new V(r);
  }
  if (e[0] instanceof $) {
    const r = e[0].value.toLowerCase();
    let n = 1, i = 1;
    for (; i < e.length && n > 0; ) {
      const c = e[i];
      c instanceof O || c instanceof $ ? n++ : c instanceof Q && n--, i++;
    }
    if (n > 0) throw new DOMException("Unmatched parenthesis", "SyntaxError");
    for (let c = i; c < e.length; c++) if (!(e[c] instanceof X)) throw new DOMException("Extra tokens after color function", "SyntaxError");
    const o = e.slice(1, i - 1).filter((c) => !(c instanceof X || c instanceof be || c instanceof z && c.value === "/")), s = (c) => {
      if (!c) throw new DOMException("Missing color argument", "SyntaxError");
      if (c instanceof H) return new p(c.value, "number");
      if (c instanceof _e) return new p(c.value, "percent");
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
        return new Ji(l(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "hwb":
        return new eo(u(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "lab":
        return new to(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "lch":
        return new ro(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "oklab":
        return new no(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "oklch":
        return new io(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "color": {
        const c = o[0], f = o.slice(1, 4).map(s), h = a(o[4], 1);
        return new oo(new V(c.value), f, h);
      }
    }
  }
  throw new DOMException("Invalid color value", "SyntaxError");
}
function dn(e) {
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
        c instanceof O || c instanceof $ ? s++ : c instanceof Q && s--, s > 0 && o.push(c), n++;
      }
      const a = o.filter((c) => !(c instanceof X || c instanceof be))[0];
      if (!(a instanceof ee) || !a.value.startsWith("--")) throw new SyntaxError("var() first argument must be a custom property name");
      let l = null;
      const u = o.findIndex((c) => c instanceof be);
      u !== -1 && (l = dn(o.slice(u + 1))), t.push(new Ai(a.value, l));
    } else
      i instanceof X ? r += " " : i instanceof z || i instanceof ee ? r += i.value : i instanceof $ ? r += `${i.value}(` : i instanceof H ? r += `${i.value}` : i instanceof _e ? r += `${i.value}%` : i instanceof te ? r += `${i.value}${i.unit}` : i instanceof be ? r += "," : i instanceof O ? r += "(" : i instanceof Q && (r += ")"), n++;
  }
  return r !== "" && t.push(r), new Ue(t);
}
var na = as, yn = {};
for (const e of na) yn[e] = (t) => new p(t, e);
if (typeof window < "u") {
  const e = window, t = {
    CSSStyleValue: v,
    CSSKeywordValue: V,
    CSSVariableReferenceValue: Ai,
    CSSUnparsedValue: Ue,
    CSSImageValue: Oi,
    CSSNumericValue: A,
    CSSUnitValue: p,
    CSSMathValue: ue,
    CSSMathSum: q,
    CSSMathProduct: we,
    CSSMathNegate: Ne,
    CSSMathInvert: ve,
    CSSMathMin: ae,
    CSSMathMax: Le,
    CSSMathClamp: Dt,
    CSSNumericArray: sn,
    CSSTransformValue: un,
    CSSTransformComponent: Te,
    CSSTranslate: Ye,
    CSSRotate: Ze,
    CSSScale: Xe,
    CSSSkew: Ki,
    CSSSkewX: Gi,
    CSSSkewY: Yi,
    CSSPerspective: Zi,
    CSSMatrixComponent: cn,
    CSSColorValue: ke,
    CSSRGB: sr,
    CSSHSL: Ji,
    CSSHWB: eo,
    CSSLab: to,
    CSSLCH: ro,
    CSSOKLab: no,
    CSSOKLCH: io,
    CSSColor: oo,
    StylePropertyMapReadOnly: Lt,
    StylePropertyMap: et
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
  for (const u of Object.keys(yn)) e.CSS[u] || (e.CSS[u] = yn[u]);
  Element.prototype.computedStyleMap || (Element.prototype.computedStyleMap = function() {
    if (!(this instanceof Element)) throw new TypeError("Value of 'this' is not an Element");
    return new Lt(this, window.getComputedStyle(this), /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  });
  const s = (u, c) => {
    u && Object.defineProperty(u, "attributeStyleMap", Object.getOwnPropertyDescriptor({ get attributeStyleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__attributeStyleMap;
      return h || (h = new et(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__attributeStyleMap = h), h;
    } }, "attributeStyleMap"));
  }, a = (u, c) => {
    u && Object.defineProperty(u, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__styleMap;
      return h || (h = new et(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__styleMap = h), h;
    } }, "styleMap"));
  };
  typeof HTMLElement < "u" && (s(HTMLElement.prototype, (u) => u instanceof HTMLElement), a(HTMLElement.prototype, (u) => u instanceof HTMLElement)), typeof SVGElement < "u" && (s(SVGElement.prototype, (u) => u instanceof SVGElement), a(SVGElement.prototype, (u) => u instanceof SVGElement)), typeof MathMLElement < "u" && (s(MathMLElement.prototype, (u) => u instanceof MathMLElement), a(MathMLElement.prototype, (u) => u instanceof MathMLElement)), typeof CSSStyleRule < "u" && Object.defineProperty(CSSStyleRule.prototype, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
    if (!(this instanceof CSSStyleRule)) throw new TypeError("Value of 'this' is not a CSSStyleRule");
    let u = this.__styleMap;
    return u || (u = new et(this.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), this.__styleMap = u), u;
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
  l(Ue.prototype), l(sn.prototype), l(un.prototype);
}
var T = (e, t) => globalThis[Symbol.for(e)] ??= t(), dt = T("dom.ts@blobURLMap", () => /* @__PURE__ */ new WeakMap()), Ie = T("dom.ts@cacheMap", () => /* @__PURE__ */ new Map()), yt = T("dom.ts@cacheContentMap", () => /* @__PURE__ */ new Map()), qt = T("dom.ts@cacheBlobContentMap", () => /* @__PURE__ */ new WeakMap()), fi = T("dom.ts@adoptedSelectorMap", () => /* @__PURE__ */ new Map()), hi = T("dom.ts@adoptedShadowSelectorMap", () => /* @__PURE__ */ new WeakMap()), pi = T("dom.ts@adoptedLayerMap", () => /* @__PURE__ */ new Map()), Ft = T("dom.ts@adoptedShadowLayerMap", () => /* @__PURE__ */ new WeakMap()), N = T("dom.ts@adoptedMap", () => /* @__PURE__ */ new Map()), tt = T("dom.ts@adoptedBlobMap", () => /* @__PURE__ */ new WeakMap()), $e = T("dom.ts@adoptedAppliedText", () => /* @__PURE__ */ new WeakMap()), mr = T("dom.ts@adoptedFilled", () => /* @__PURE__ */ new WeakSet()), Jl = T("dom.ts@layerCounter", () => 0), Hn = T("dom.ts@styleTreeHooks", () => /* @__PURE__ */ new Set()), Dr = T("dom.ts@styleTreeObserved", () => /* @__PURE__ */ new WeakSet()), ia = T("dom.ts@styleTreeRoots", () => /* @__PURE__ */ new Set()), F = T("style-lib@bakedStyle", () => /* @__PURE__ */ new WeakMap()), Ae = T("style-lib@bakedLive", () => /* @__PURE__ */ new Set()), le = T("style-lib@bakedCache", () => /* @__PURE__ */ new Map()), mn = T("style-lib@rebakeBatch", () => /* @__PURE__ */ new Set()), Ct = T("style-lib@bakedFollowers", () => /* @__PURE__ */ new WeakMap()), Sn = T("lur.e@adoptedStyleSheetsCache", () => /* @__PURE__ */ new WeakMap()), oa = T("lur.e@styleCache", () => /* @__PURE__ */ new Map()), sa = T("lur.e@styleElementCache", () => /* @__PURE__ */ new WeakMap()), Hr = T("style-lib@styleFlushPending", () => /* @__PURE__ */ new WeakSet()), wn = T("style-lib@registeredProperties", () => /* @__PURE__ */ new Set()), Ur = T("style.ts@animKeyframeRefs", () => /* @__PURE__ */ new Map()), aa = [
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
], la = new Set(aa), ua = {
  "%": "percent",
  q: "Q",
  hz: "Hz",
  khz: "kHz",
  fr: "flex"
}, co = /^(%|[a-zA-Z]+)/, fo = [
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
], ca = [
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-stretch",
  "line-height",
  "letter-spacing",
  "word-spacing"
], fa = [
  "transition-duration",
  "transition-timing-function",
  "animation-duration",
  "animation-timing-function"
], ho = [
  "data-theme",
  "data-explorer-color-scheme",
  "data-color-scheme",
  "theme",
  "color-scheme"
], ha = [
  ...ho,
  "style",
  "class"
], eu = [
  "tokens",
  "colors",
  "typography",
  "motion"
], pa = [
  "tokens",
  "base",
  "layout",
  "components",
  "utilities",
  "theme",
  "overrides",
  "print"
], da = ["ux-preload", "ux-layer"], ya = [
  "rs-md-base",
  "rs-md-system",
  "rs-md-modules",
  "rs-md-user",
  "rs-md-print",
  "rs-md-user-print"
], tu = ya, ma = /^[a-zA-Z0-9_.-]+$/, Sa = /^@layer\s+([a-zA-Z0-9_.-]+)\s*\{/, ru = "DOM", di = "data-glit-host-css", po = "ux-baked", wa = ["colors", "tokens"], Un = 3e4, Ut = "screen", ga = [
  "ui-window-frame",
  "ui-modal",
  "app-box",
  ".ui-modal-dialog",
  ".ui-modal-panel"
], yo = [
  ".row.c2-surface",
  ".row.c2-surface[data-kind=directory]",
  ".row.c2-surface[data-kind=file]",
  ".row.c2-surface .c.name",
  ".fm-grid-header"
], mo = [
  ".field",
  ".form-input",
  ".form-select",
  ".field-control"
], va = [...yo, ...mo], So = /* @__PURE__ */ Symbol.for("fest.animatable"), nu = "ux-anim", We = "--fest-t", Er = typeof CSSStyleValue < "u" && typeof CSSUnitValue < "u", ba = (e) => ua[e.toLowerCase()] ?? e.toLowerCase(), Ca = (e) => e.toLowerCase() === "%" ? "percent" : e.toLowerCase(), iu = (e) => ma.test(e), xa = (e) => `@layer ${e} {}`, Ea = (e) => {
  let t = String(e || "").trim();
  t = t.replace(/^(@charset\s+[^;]+;\s*)+/i, "");
  for (let r = 0; r < 8; r++) {
    const n = t.replace(/^\/\*[\s\S]*?\*\/\s*/, "");
    if (n === t) break;
    t = n.trim();
  }
  return t;
}, gn = (e) => typeof CSSLayerBlockRule < "u" && e instanceof CSSLayerBlockRule, Nn = (e) => typeof CSSImportRule < "u" && e instanceof CSSImportRule, Ta = (e) => {
  if (!e) return !1;
  if (typeof CSSGroupingRule < "u" && e instanceof CSSGroupingRule) return !0;
  const t = e;
  return typeof t.cssRules < "u" && t.cssRules != null && typeof t.insertRule == "function" && typeof t.deleteRule == "function";
}, wo = (e) => typeof CSSLayerStatementRule < "u" && e instanceof CSSLayerStatementRule, ht = () => typeof globalThis < "u" && typeof globalThis.CSSStyleSheet == "function", yi = (e) => typeof e == "string" && /@import\b/i.test(e), go = (e, t) => typeof e?.then == "function" ? e?.then?.(t) : t(e), xt = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot, mi = (e) => typeof Document < "u" && e instanceof Document, ka = (e) => typeof Element < "u" && e instanceof Element, Si = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : Array.from(e).map((t) => `\\${t.codePointAt(0).toString(16)} `).join(""), Ma = 0, Va = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `ux-${Date.now().toString(36)}-${(++Ma).toString(36)}`, Ra = (e) => {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" && URL.canParse(e);
  } catch {
    return !1;
  }
}, ou = async (e) => {
  const t = await crypto?.subtle?.digest("SHA-256", typeof e == "string" ? new TextEncoder().encode(e) : e instanceof ArrayBuffer ? e : await e?.arrayBuffer?.());
  return "sha256-" + btoa(String.fromCharCode.apply(null, new Uint8Array(t)));
}, wi = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t() : parseFloat(e), La = (e, t) => {
  const r = e.split(" ");
  return new DOMPoint(wi(r[0], () => t.clientWidth), wi(r[1], () => t.clientHeight));
}, je = (e, t = 0) => {
  if (typeof e == "number") return e;
  if (!e) return t;
  const r = String(e).trim();
  return r.endsWith("ms") ? parseFloat(r) : r.endsWith("s") ? parseFloat(r) * 1e3 : parseFloat(r) || t;
}, vo = (e) => e === void 0 ? 1 : e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, Math.floor(e)), Pa = (e) => e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, e ?? 1), Et = (e) => e != null && typeof e == "object" && e.kind === "scroll", Pt = (e) => e != null && typeof e == "object" && e.kind === "view", At = (e) => !e || e.nodeType !== 1 ? !1 : !!(String(e.localName || "").includes("-") || e.shadowRoot || e.styles != null), zn = (e) => {
  try {
    return e.cssRules.length;
  } catch {
    return null;
  }
}, su = (e) => {
  if (!e) return !0;
  const t = zn(e);
  return t === null ? !1 : t === 0;
}, Aa = (e) => e === "--base-color" || e.startsWith("--color-") || e.endsWith("-color") || e.endsWith("-fg") || e.endsWith("-bg"), Oa = (e) => {
  if (!e.isConnected) return !1;
  if (typeof e.getClientRects != "function") return !0;
  try {
    return e.getClientRects().length > 0;
  } catch {
    return !0;
  }
}, $a = (e) => Array.isArray(e) && typeof e[0] == "function", bo = (e) => {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return !0;
  for (const r of t.split(";")) {
    const n = r.trim();
    if (!n) continue;
    const i = n.indexOf(":");
    if (i < 0 || n.slice(i + 1).trim().length > 0) return !1;
  }
  return !0;
}, _a = (e) => {
  if (e == null) return;
  const t = e.getAttribute("style");
  t != null && bo(t) && (e.style.cssText = "", e.removeAttribute("style"));
}, Ia = (e, t) => {
  if (bo(t)) {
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
}, gi = (e) => e == null || typeof e != "object" && typeof e != "function", Ot = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), vi = (e, t) => new RegExp(`var\\(\\s*${Ot(t)}\\s*\\)`).test(e), Da = (e) => {
  const t = co.exec(e);
  if (!t) return null;
  const r = t[0], n = r.toLowerCase();
  return la.has(n) ? {
    authored: r,
    normalized: n,
    length: r.length
  } : null;
}, lt = (e, t) => e?.[t] ?? globalThis?.[t], D = (e, t, r) => {
  const n = e?.CSS, i = ba(t), o = n?.[i];
  if (typeof o == "function") return o.call(n, r);
  const s = lt(e, "CSSUnitValue");
  if (typeof s != "function") throw new TypeError(`Typed OM does not support CSS unit "${t}"`);
  return new s(r, Ca(t));
}, au = (e) => Er && e instanceof CSSStyleValue, Wt = (e) => Er && e instanceof CSSUnitValue, Sr = (e, t) => {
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
    const i = Sr(e.shadowRoot, t);
    if (i) return i;
  }
  if (typeof e.querySelectorAll != "function") return null;
  for (const i of e.querySelectorAll("*")) {
    if (!i.shadowRoot) continue;
    const o = Sr(i.shadowRoot, t);
    if (o) return o;
  }
  return null;
}, Bn = (...e) => {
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
}, lu = () => Bn(pa), uu = (e) => Bn(da, e), jn = (e, t) => {
  const r = (t || "").trim();
  return !e || !r ? "" : `@layer ${e} {
${r}
}`;
}, Nr = (e, t) => t ? `@layer ${t} { ${e} }` : e, cu = (e, t) => {
  const r = (t || "").trim();
  return r ? /^@layer\b/.test(r) ? r : jn(e, r) : "";
}, Ha = (e, t) => {
  const r = e.match(Sa);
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
}, fu = (e, t) => {
  const r = Ea(e);
  return Ha(r, t) ?? r;
}, qn = (e, t = "") => `@import url("${e}") ${t && typeof t == "string" ? `layer(${t})` : ""};`, hu = jn("ux-preload", ":host { box-sizing: border-box; }"), Tr = (e, t) => {
  if (!e || !t) return;
  const r = Array.from(e.cssRules || []), n = r.find((i) => gn(i) && i.name === t);
  if (n) return n;
  try {
    const i = e.insertRule(xa(t), r.length), o = e.cssRules?.[i];
    return gn(o) ? o : void 0;
  } catch {
    return;
  }
}, pu = (e) => Array.from(e?.cssRules || []).filter((t) => gn(t) ? !0 : Ta(t) ? !1 : typeof t?.name == "string" && typeof t?.cssRules < "u"), du = (e) => {
  const t = Array.from(e?.cssRules || []), r = [];
  for (const n of t) {
    if (!wo(n)) continue;
    const i = String(n?.nameList || n?.nameText || "");
    for (const o of i.split(",")) {
      const s = o.trim();
      s && !r.includes(s) && r.push(s);
    }
  }
  return r;
}, Fn = (e, t) => Tr(e, t), yu = (e, t, r) => {
  const n = Fn(e, t);
  if (!n) return;
  const i = String(r || "").trim();
  if (i)
    try {
      const o = n.insertRule(i, n.cssRules.length);
      return n.cssRules?.[o];
    } catch {
      return;
    }
}, mu = (e, t, r) => {
  const n = Fn(e, t);
  if (!n || !Number.isInteger(r) || r < 0 || r >= n.cssRules.length) return !1;
  try {
    return n.deleteRule(r), !0;
  } catch {
    return !1;
  }
}, Su = (e, t, r) => {
  const n = Fn(e, t);
  if (!n) return;
  const i = String(r || "").trim();
  if (i)
    return Array.from(n.cssRules || []).find((o) => String(o?.selectorText || "").trim() === i);
}, vn = (e) => e ? e?.styleSheet ?? null : null, Co = (e) => Array.from(e?.cssRules || []).filter((t) => Nn(t) || typeof t?.href == "string" && typeof t?.styleSheet < "u"), xo = (e, t) => {
  const r = String(t || "").trim();
  if (r)
    return Co(e).find((n) => String(n?.href || "").trim() === r);
}, Ua = (e) => {
  if (!e) return null;
  const t = e?.layerName;
  return t == null ? null : String(t).trim() || null;
}, wu = (e, t, r = "") => {
  const n = String(t || "").trim();
  if (!e || !n) return;
  const i = qn(n, r);
  try {
    const o = e.insertRule(i, 0), s = e.cssRules?.[o];
    return Nn(s) ? s : void 0;
  } catch {
    return;
  }
}, Na = (e, t, r = "") => {
  const n = String(t || "").trim();
  if (!e || !n) return;
  const i = Array.from(e.cssRules || []);
  let o = 0;
  for (; o < i.length; ) {
    const s = i[o], a = Number(s?.type), l = String(s?.cssText || ""), u = a === 2 || /^\s*@charset\b/i.test(l), c = a === 1 || wo(s) || /^\s*@layer\b[^;{]*;\s*$/i.test(l);
    if (!u && !c) break;
    o++;
  }
  try {
    const s = e.insertRule(qn(n, r), o), a = e.cssRules?.[s];
    return Nn(a) ? a : void 0;
  } catch {
    return;
  }
}, gu = (e, t) => {
  if (!e || !Number.isInteger(t) || t < 0 || t >= e.cssRules.length) return !1;
  try {
    return e.deleteRule(t), !0;
  } catch {
    return !1;
  }
}, vu = async (e) => {
  if (!e) return null;
  for (let t = 0; t < 50; t++) {
    const r = vn(e);
    if (r) return r;
    await new Promise((n) => setTimeout(n, 20));
  }
  return vn(e);
}, za = (e) => {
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
      const l = co.exec(e.slice(r)), u = l?.[0] ?? null;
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
}, Ba = class {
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
    const r = lt(this.win, e);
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
}, ja = (e, t) => {
  try {
    const r = za(e);
    return new Ba(r, t).parse();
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
}, qa = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style, s = e.attributeStyleMap ?? e.styleMap;
  if (!Er || !s) return Eo(e, t, r, n);
  const a = e.ownerDocument?.defaultView ?? globalThis;
  let l = Mn(r) && Nt(r) ? r.value : r;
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
      const c = ja(l, a);
      if (c) try {
        return s.set(i, c), e;
      } catch {
      }
    }
    const u = Pi(l);
    if (typeof u == "number" && CSS?.number && !i.startsWith("--")) {
      const c = CSS.number(u), f = s.get(i);
      return Wt(f) && f.value === c.value && f.unit === c.unit || s.set(i, c), e;
    }
    return Pe(o, i, l, n), e;
  }
  return Pe(o, i, String(l), n), e;
}, Eo = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style;
  if (!o) return e;
  let s = Mn(r) && Nt(r) ? r.value : r;
  return typeof s == "string" && !Ee(s) && (s = Pi(s) ?? s), s == null ? (Pe(o, i, null, n), e) : (Ee(s) || typeof s == "number", Pe(o, i, String(s), n), e);
}, kr = (e, t, r, n = "") => Er ? qa(e, t, r, n) : Eo(e, t, r, n), bi = (e, t, r) => {
  const n = e?.style;
  return !t || typeof t != "string" || !e || !n || Go(r, () => {
    Zo(r) || Mn(r) || Xo(r) ? kr(e, t, r) : r == null && e.style.removeProperty(It(t));
  }), e;
}, bu = (e, t, r) => kr(Kn(e), t, r), Fa = (e, t) => {
  const r = Kn(e);
  return Object.entries(t).forEach(([n, i]) => kr(r, n, i)), r;
}, To = (e, t, r = "", n) => {
  const i = tl(e), o = typeof e == "string" && URL.canParse(e) ? e : i;
  return t?.[0] && (t[0].fetchPriority = "high"), t && o && typeof o == "string" && Ci(t, o, r), t?.[0] && (!URL.canParse(e) || n) && t?.[0] instanceof HTMLLinkElement, go(i, (s) => {
    t?.[0] && s && (Ci(t, s, r), t?.[0].setAttribute("loaded", ""));
  })?.catch?.((s) => {
    console.warn("Failed to load style sheet:", s);
  });
}, Wa = (e) => {
  const t = typeof document < "u" ? document?.createElement?.("link") : null;
  return t && (t.fetchPriority = "high"), t ? (Object.assign(t, {
    rel: "stylesheet",
    type: "text/css",
    crossOrigin: "same-origin"
  }), t.dataset.owner = "DOM", To(e, [t, "href"]), typeof document < "u" && document.head.append(t), t) : null;
}, Re = (e, t = typeof document < "u" ? document?.head : null, r = "") => {
  const n = t?.querySelector?.("head") ?? t;
  if (typeof HTMLHeadElement < "u" && n instanceof HTMLHeadElement) return Wa(e);
  const i = typeof document < "u" ? document?.createElement?.("style") : null;
  return i ? (i.dataset.owner = "DOM", To(e, [i, "innerHTML"], r), n?.prepend?.(i), i) : null;
}, Cu = (e, t, r, n = "") => kr(e, t, r, n), xu = (e) => ko(e, ""), bn = (e, t) => {
  $e.set(e, t), mr.add(e);
}, ot = (e) => {
  if (!e) return null;
  const t = $e.get(e);
  if (t) return t;
  for (const [r, n] of N) if (n === e && typeof r == "string") return r;
  return null;
}, ut = (e, t) => {
  if (!e) return !1;
  const r = t || ot(e), n = zn(e);
  return n === null ? !1 : n > 0 ? (mr.add(e), r && !$e.has(e) && $e.set(e, r), !0) : r && Cn(e, r) ? (bn(e, r), !0) : !1;
}, Cn = (e, t) => {
  if (!e || !t) return !1;
  try {
    return e.replaceSync(t), !0;
  } catch (r) {
    const n = String(r?.message || "").toLowerCase();
    return n.includes("@import rules are not allowed") || n.includes("@import") && n.includes("not allowed") || console.warn("[DOM] Failed to apply adopted stylesheet:", r), !1;
  }
}, Ka = (e) => {
  let t = tt.get(e);
  return t || (t = new CSSStyleSheet(), tt.set(e, t)), t;
}, ko = (e, t = null) => {
  try {
    return Ga(e, t);
  } catch (r) {
    return console.warn("[DOM] loadAsAdopted failed", r), typeof e == "string" && Re(e, void 0, t || ""), null;
  }
}, Ga = (e, t = null) => {
  if (!ht())
    return typeof e == "string" && Re(e, void 0, t || ""), null;
  if (typeof e == "string" && yi(e))
    return Re(e, void 0, t || ""), null;
  if (typeof e == "string" && N?.has?.(e)) {
    const n = N.get(e), i = $e.get(n) || Nr(e, t);
    return ut(n, i), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if ((e instanceof Blob || e instanceof File) && tt?.has?.(e)) {
    const n = tt.get(e);
    return ut(n), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if (!e) return null;
  const r = typeof e == "string" ? Yo(N, e, () => new CSSStyleSheet()) : Ka(e);
  if (typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r), typeof e == "string" && !Ra(e)) {
    const n = Nr(e, t);
    return N.set(e, r), Cn(r, n) ? bn(r, n) : (zr(r), N.delete(e), Re(e)), r;
  } else go(rl(e), (n) => {
    if (N.set(n, r), n) {
      if (yi(n))
        return zr(r), N.delete(n), tt.delete(e), Re(n, void 0, t || ""), r;
      const i = Nr(n, t);
      return Cn(r, i) ? bn(r, i) : (zr(r), N.delete(n), tt.delete(e), Re(n, void 0, t || "")), r;
    }
  });
  return r;
}, Mo = (e, t) => {
  if (!(!e || e.nodeType === 3)) {
    if (e.nodeType === 11) {
      for (const r of e.childNodes || []) Mo(r, t);
      return;
    }
    if (At(e) && t.add(e), typeof e.querySelectorAll == "function")
      try {
        for (const r of e.querySelectorAll("*")) At(r) && t.add(r);
      } catch {
      }
  }
}, Ya = (e, t = "tree") => {
  for (const r of e)
    if (At(r))
      for (const n of Hn) n(r, t);
}, Vo = (e) => {
  typeof e == "function" && Hn.add(e);
}, Eu = (e) => {
  if (!e || typeof MutationObserver > "u" || Dr.has(e)) return e;
  Dr.add(e), ia.add(e);
  const t = new MutationObserver((r) => {
    const n = /* @__PURE__ */ new Set();
    for (const i of r) if (i.type === "childList") {
      for (const s of i.addedNodes) Mo(s, n);
      const o = i.target?.getRootNode?.();
      if (o instanceof ShadowRoot && At(o.host)) {
        const s = o.adoptedStyleSheets;
        (!s || s.length === 0) && n.add(o.host);
      }
    } else i.type === "attributes" && i.target && At(i.target) && n.add(i.target);
    Ya(n, "mutation");
  });
  try {
    t.observe(e, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: [...ho]
    });
  } catch {
    return Dr.delete(e), e;
  }
  return e;
}, Za = () => {
  if (typeof document > "u") return;
  const e = typeof URL < "u" && typeof URL.canParse == "function";
  for (const [t, r] of N) {
    if (!r || typeof t != "string" || e && URL.canParse(t)) continue;
    const n = $e.get(r) || t;
    ut(r, n), document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r);
  }
}, zr = (e) => {
  if (!e) return !1;
  const t = typeof e == "string" ? N.get(e) : e;
  if (!t || typeof document > "u") return !1;
  const r = document.adoptedStyleSheets, n = r.indexOf(t);
  return n !== -1 ? (r.splice(n, 1), !0) : !1;
}, Tu = (e) => {
  if (e?.computedStyleMap) {
    const t = e.computedStyleMap().get("transform")?.toMatrix?.();
    if (t) return t;
  } else if (e) {
    const t = getComputedStyle(e);
    return new DOMMatrix(t?.getPropertyValue?.("transform"));
  }
  return new DOMMatrix();
}, ku = (e) => {
  const t = getComputedStyle(e)?.getPropertyValue?.("transform-origin") || "50% 50%";
  return La(t, e);
}, vt = (e, t) => {
  if ("computedStyleMap" in e) {
    const r = e?.computedStyleMap?.()?.get(t);
    return r instanceof CSSUnitValue ? r?.value || 0 : r?.toString?.();
  }
  if (e instanceof HTMLElement) {
    const r = getComputedStyle?.(e, "");
    return parseFloat(r?.getPropertyValue?.(t)?.replace?.("px", "")) || 0;
  }
  return parseFloat((e?.style ?? e).getPropertyValue?.(t)?.replace?.("px", "")) || 0;
}, Mu = (e) => {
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
}, Vu = (e, t) => vt?.(e, t), Ru = (e, t) => t == "inline" ? vt(e, "padding-inline-start") + vt(e, "padding-inline-end") : vt(e, "padding-block-start") + vt(e, "padding-block-end"), xe = typeof document < "u" ? document?.createElement?.("style") : null;
xe && (document.querySelector("head")?.appendChild?.(xe), xe.dataset.owner = "DOM");
var Ci = (e, t, r = "") => {
  e[0][e[1]] = e[1] == "innerHTML" ? qn(t, r) : t;
}, Lu = (e) => e?.map?.((t) => Fa(...t)), Xa = (e, t) => (t ||= xe?.sheet, Tr(t, e)), Pu = (e, t) => {
  t ||= xe?.sheet;
  const r = xo(t, e);
  return vn(r);
}, Au = (e, t) => (t ||= xe?.sheet, Ua(xo(t, e))), Ou = (e) => (e ||= xe?.sheet, Co(e)), $u = (e, t = "", r) => (r ||= xe?.sheet, Na(r, e, t)), Wn = (e) => {
  if (e.id) return `#${Si(e.id)}`;
  let t = e.getAttribute("data-style-id");
  return t || (t = Va(), e.setAttribute("data-style-id", t)), `[data-style-id="${Si(t)}"]`;
}, Qa = (e, t) => (t = t.trim(), e ? t ? t.startsWith("::") ? `${e}${t}` : `${e} ${t}` : e : t), Ja = (e, t, r, n) => {
  const i = Array.from(e?.cssRules || []), o = t.trim(), s = n.trim();
  return i.findIndex((a) => {
    if (!(a instanceof CSSStyleRule)) return !1;
    const l = a.selectorText?.trim?.() ?? "";
    return l === o ? !0 : s && l.endsWith(s) ? l.slice(0, l.length - s.length).trim() === r : !1;
  });
}, Kn = (e, t, r = "ux-query", n = null) => {
  const i = xt(n) || mi(n) ? n : n?.getRootNode?.() ?? (typeof document < "u" ? document : null), o = ka(n) ? n : null;
  let s = "";
  o ? s = Wn(o) : xt(i) ? s = ":host" : mi(i) && (s = ":root");
  let a = null;
  if (xt(i) ? (a = i.querySelector("style[data-ux-query]"), !a && typeof document < "u" && (a = document.createElement("style"), a.setAttribute("data-ux-query", ""), i.appendChild(a))) : a = el(), t ||= a?.sheet, !t) return;
  if (r) return Kn(e, Xa(r, t), null, n);
  const l = Qa(s, e);
  let u = Ja(t, l, s, e);
  return u === -1 && (u = t.insertRule(`${l} {}`)), t.cssRules?.[u];
};
function el() {
  return xe ?? null;
}
var tl = (e) => {
  if (!e) return null;
  if (Ie.has(e)) return Ie.get(e);
  if (e instanceof Blob || e instanceof File) {
    if (dt.has(e)) return dt.get(e);
    const t = URL.createObjectURL(e);
    return dt.set(e, t), Ie.set(t, t), t;
  }
  if (URL.canParse(e) || e?.trim?.()?.startsWith?.("./")) {
    const t = fetch(e?.replace?.("?url", "?raw"), {
      cache: "force-cache",
      mode: "same-origin",
      priority: "high"
    })?.then?.(async (r) => {
      const n = await r.blob(), i = URL.createObjectURL(n);
      return dt.set(n, i), Ie.set(e, i), Ie.set(i, i), i;
    });
    return Ie.set(e, t), t;
  }
  if (typeof e == "string") {
    const t = new Blob([e], { type: "text/css" }), r = URL.createObjectURL(t);
    return dt.set(t, r), Ie.set(r, r), r;
  }
  return e;
}, rl = (e) => {
  if (!e) return "";
  if (yt.has(e)) return yt.get(e) ?? "";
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
      return yt.set(e, n), n;
    });
    return yt.set(e, t), t;
  }
  return typeof e == "string" && yt.set(e, e), e;
}, _u = (e, t = "ux-query", r = null) => {
  if (!e || !ht()) return null;
  const n = xt(r) ? r : r?.getRootNode ? r.getRootNode({ composed: !0 }) : null, i = xt(n), o = i ? n.adoptedStyleSheets : typeof document < "u" ? document.adoptedStyleSheets : null;
  if (!o) return null;
  const s = `${t || ""}:${e}`;
  let a;
  if (i) {
    let c = hi.get(n);
    c || (c = /* @__PURE__ */ new Map(), hi.set(n, c)), a = c.get(s), a || (a = new CSSStyleSheet(), c.set(s, a), o.includes(a) || o.push(a));
  } else
    a = fi.get(s), a || (a = new CSSStyleSheet(), fi.set(s, a), o.includes(a) || o.push(a));
  if (t) {
    let c;
    if (i) {
      let f = Ft.get(n);
      f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), c = f.get(t);
    } else c = pi.get(t);
    if (!c && (c = Tr(a, t), c))
      if (i) {
        let f = Ft.get(n);
        f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), f.set(t, c);
      } else pi.set(t, c);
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
}, nl = {
  package: "@fest-lib/style-lib",
  check() {
    const e = [], t = [];
    for (const [n, i] of N)
      typeof n != "string" || !i || zn(i) === 0 && $e.get(i) && t.push(n.slice(0, 80));
    t.length && e.push({
      code: "style.adopted-sheet-emptied",
      severity: "error",
      message: `${t.length} adopted stylesheet(s) lost their rules while their source text is still cached — styles are not applied.`,
      repairable: !0,
      detail: { sheets: t }
    });
    let r = 0;
    for (const n of N.values()) n && !mr.has(n) && r++;
    return r && e.push({
      code: "style.adopted-sheet-unfilled",
      severity: "warning",
      message: `${r} adopted stylesheet(s) were never marked as filled.`,
      repairable: !0
    }), e;
  },
  repair() {
    const e = [], t = [];
    try {
      Za(), e.push("style.adopted-sheet-emptied");
      let r = 0;
      for (const [n, i] of N) {
        if (typeof n != "string" || !i) continue;
        const o = $e.get(i) ?? n;
        ut(i, o) && r++;
      }
      r && e.push("style.adopted-sheet-unfilled");
    } catch (r) {
      t.push({
        code: "style.adopted-sheet-emptied",
        reason: String(r?.message ?? r)
      });
    }
    return {
      fixed: [...new Set(e)],
      failed: t
    };
  },
  inspect() {
    let e = 0, t = 0;
    for (const r of N.values())
      r && (t++, mr.has(r) && e++);
    return {
      adoptedSheets: t,
      adoptedFilled: e,
      registeredProperties: wn.size,
      styleTreeHooks: Hn.size
    };
  }
}, il = () => Qo(nl), xi = !1, Tt = "", xn = !1, ol = (e) => {
  const t = [...e?.length ? e : wa];
  return [...new Set(t.filter(Boolean))];
}, Ei = (e, t, r = Ut) => `${e}\0${[...t].sort().join(",")}\0${r === !1 ? "" : r}`, $t = (e = typeof document < "u" ? document.documentElement : null, t) => {
  if (!e || typeof getComputedStyle != "function") return "";
  const r = getComputedStyle(e), n = [
    e.getAttribute?.("data-theme") || e.getAttribute?.("theme") || "",
    e.getAttribute?.("data-color-scheme") || e.getAttribute?.("color-scheme") || r.colorScheme || "",
    r.getPropertyValue("--base-color").trim(),
    r.getPropertyValue("--color-primary").trim()
  ];
  if (t && t !== e) {
    const i = getComputedStyle(t);
    n.push(t.getAttribute?.("data-theme") || "", i.getPropertyValue("--base-color").trim(), i.getPropertyValue("--color-on-surface").trim(), i.colorScheme || "");
  }
  return n.join("|");
}, Kt = (e, t, r) => {
  const n = t.getPropertyValue(r)?.trim();
  n && e.set(r, n);
}, sl = new Set(fo), Ti = (e) => e.startsWith("--") ? 2 : sl.has(e) ? 0 : 1, al = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = new Set(t);
  if (n.has("colors")) for (const i of fo) Kt(r, e, i);
  if (n.has("typography")) for (const i of ca) Kt(r, e, i);
  if (n.has("motion")) for (const i of fa) Kt(r, e, i);
  if (n.has("tokens") || n.has("colors")) for (let i = 0; i < e.length; i++) {
    const o = e.item(i);
    o.startsWith("--") && (n.has("tokens") || Aa(o)) && Kt(r, e, o);
  }
  return r;
}, ll = (e, t, r = po, n = Ut) => {
  const i = [], o = [...t].sort((l, u) => Ti(l[0]) - Ti(u[0]));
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
  return [Bn(r), jn(r, a)].filter(Boolean).join("");
}, Ro = (e) => {
  if (!e || e.nodeType !== 1) return [];
  const t = /* @__PURE__ */ new Set([e]), r = e.closest?.(ga.join(", "));
  return r instanceof HTMLElement && t.add(r), [...t];
}, Lo = (e) => e ? e.classList?.contains("view-settings") || e.closest?.(".view-settings") ? mo : e.classList?.contains("view-explorer") || e.closest?.(".view-explorer") || e.querySelector?.("ui-file-manager") ? yo : [] : [], ul = (e, t = va, r = !0) => {
  if (!e || !t.length) return [];
  const n = Wn(e), i = r ? Sr : (s, a) => {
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
}, Po = (e) => {
  const t = e.getRootNode?.();
  return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t : typeof document < "u" ? t instanceof Document ? t : document : null;
}, Ao = (e) => {
  if (!e) return null;
  try {
    return e.adoptedStyleSheets ?? null;
  } catch {
    return null;
  }
}, Oo = (e, t) => {
  if (e)
    try {
      e.adoptedStyleSheets = t;
    } catch {
    }
}, $o = (e, t) => {
  if (t.sheet && ht()) {
    const r = Po(e);
    if (!r) return;
    const n = Ao(r);
    if (!n) return;
    if (t.adoptedRoot = r, n.includes(t.sheet)) {
      t.adopted = !0;
      return;
    }
    try {
      n.push(t.sheet), t.adopted = !0;
      return;
    } catch {
      Oo(r, [...n, t.sheet]), t.adopted = !0;
      return;
    }
  }
  t.styleEl && typeof document < "u" && (t.styleEl.isConnected || document.head?.append(t.styleEl), t.adopted = !0);
}, ze = (e, t) => {
  if (t.sheet && ht()) {
    const r = t.adoptedRoot ?? Po(e), n = Ao(r);
    if (n) {
      const i = n.indexOf(t.sheet);
      if (i !== -1) try {
        n.splice(i, 1);
      } catch {
        Oo(r, n.filter((o) => o !== t.sheet));
      }
    }
    t.adoptedRoot = null;
  }
  t.styleEl?.remove(), t.adopted = !1;
}, _o = (e, t) => {
  if (e.cssText = t, !t) return !1;
  if (e.sheet && ht()) try {
    return e.sheet.replaceSync(t), !0;
  } catch (r) {
    return console.warn("[style-lib] bake replaceSync failed", r), !1;
  }
  return e.styleEl ? (e.styleEl.textContent = t, !0) : !1;
}, Gn = (e, t) => {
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
}, Io = (e) => {
  const t = le.get(e);
  t?.timer && clearTimeout(t.timer), le.delete(e);
}, cl = () => {
  for (const e of le.values()) e.timer && clearTimeout(e.timer);
  le.clear();
}, fl = (e, t = Un) => {
  const r = F.get(e);
  r && (r.adopted && ze(e, r), Ae.delete(e), r.cssText && Gn(r, t));
}, hl = (e, t = Un) => {
  const r = F.get(e);
  if (!r || !e.isConnected) return;
  const n = $t(void 0, e), i = le.get(r.cacheKey);
  if (!r.cssText && i && i.fingerprint === n && (_o(r, i.cssText), r.fingerprint = i.fingerprint), !r.cssText || r.fingerprint !== n) {
    _t(e, {
      categories: r.categories,
      cacheMs: t,
      layer: po
    });
    return;
  }
  $o(e, r), Ae.add(e);
}, rt = null, pl = () => (rt || typeof IntersectionObserver > "u" || (rt = new IntersectionObserver((e) => {
  for (const t of e) {
    const r = t.target;
    F.has(r) && (t.isIntersecting && r.isConnected ? hl(r) : fl(r));
  }
}, { threshold: 0 })), rt), dl = (e, t, r, n = Ut, i = !1) => {
  let o = F.get(e);
  if (o)
    return o.selector = t, o.categories = r, o.media = n, o.cacheKey = Ei(t, r, n), i && (o.pinned = !0, rt?.unobserve(e)), o;
  const s = ht();
  return o = {
    sheet: s ? new CSSStyleSheet() : null,
    styleEl: s || typeof document > "u" ? null : document.createElement("style"),
    selector: t,
    categories: r,
    cssText: "",
    fingerprint: "",
    adopted: !1,
    pinned: i,
    cacheKey: Ei(t, r, n),
    media: n
  }, o.styleEl && (o.styleEl.dataset.uxBaked = "", o.styleEl.dataset.owner = "style-lib"), F.set(e, o), i || pl()?.observe(e), o;
}, yl = () => {
  xn = !1;
  const e = [...mn];
  mn.clear();
  for (const t of e) {
    if (!t.isConnected || !F.has(t)) continue;
    const r = F.get(t);
    _t(t, r ? {
      categories: r.categories,
      selector: r.selector,
      media: r.media
    } : {});
  }
}, Do = (e) => {
  mn.add(e), !xn && (xn = !0, Li(yl));
}, Br = (e = "theme") => {
  const t = $t();
  if (!(e !== "force" && t === Tt && Tt)) {
    Tt = t, cl();
    for (const r of [...Ae]) {
      const n = F.get(r);
      if (!n) {
        Ae.delete(r);
        continue;
      }
      ze(r, n), n.cssText = "", n.fingerprint = "", Do(r);
    }
  }
}, ml = () => {
  if (!(xi || typeof document > "u")) {
    xi = !0, Tt = $t(), Vo((e) => {
      if ($t() !== Tt) {
        Br("style-tree");
        return;
      }
      e instanceof HTMLElement && F.has(e) && Do(e);
    });
    try {
      new MutationObserver(() => Br("theme-attr")).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: [...ha]
      });
    } catch {
    }
    try {
      matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener?.("change", () => Br("color-scheme"));
    } catch {
    }
  }
}, _t = (e, t = {}) => {
  if (!e || e.nodeType !== 1 || typeof getComputedStyle != "function") return null;
  ml();
  const r = ol(t.categories), n = t.layer || "ux-baked", i = t.cacheMs ?? 3e4, o = t.media === void 0 ? Ut : t.media, s = t.selector?.trim() || Wn(e), a = $t(void 0, e), l = t.pin === !0, u = dl(e, s, r, o, l);
  u.fingerprint = a;
  const c = le.get(u.cacheKey);
  let f = "";
  if (c && c.fingerprint === a && c.cssText) f = c.cssText;
  else {
    u.adopted && ze(e, u);
    const h = getComputedStyle(e);
    f = ll(s, al(h, r), n, o);
  }
  return f ? (_o(u, f), Gn(u, i), u.pinned || Oa(e) ? ($o(e, u), Ae.add(e)) : (ze(e, u), Ae.delete(e)), u) : (ze(e, u), Ae.delete(e), u);
}, En = (e, t = !0) => {
  if (!e) return;
  const r = F.get(e);
  r && (ze(e, r), Ae.delete(e), rt?.unobserve(e), t && r.cssText ? Gn(r, Un) : Io(r.cacheKey), F.delete(e));
}, Iu = (e, t) => {
  if (!e) return null;
  const r = F.get(e);
  return r && (ze(e, r), r.cssText = "", Io(r.cacheKey)), _t(e, t ?? (r ? {
    categories: r.categories,
    selector: r.selector,
    media: r.media
  } : {}));
}, Du = (e) => e ? F.get(e) : void 0, Sl = (e, t = {}) => {
  const r = {
    media: Ut,
    pierceShadow: t.pierceShadow !== !1,
    ...t
  }, n = Ro(e), i = ul(e, r.also ?? Lo(e), r.pierceShadow !== !1), o = [], s = /* @__PURE__ */ new Set();
  for (const a of n) {
    const l = _t(a, r);
    l && o.push(l);
  }
  for (const { el: a, selector: l } of i) {
    if (n.includes(a)) continue;
    const u = _t(a, {
      ...r,
      selector: l,
      pin: !0
    });
    u && o.push(u), s.add(a);
  }
  if (e) {
    const a = Ct.get(e);
    if (a)
      for (const l of a) !s.has(l) && !n.includes(l) && En(l, !0);
    s.size ? Ct.set(e, s) : Ct.delete(e);
  }
  return o;
}, Hu = (e, t = !0) => {
  if (!e) return;
  const r = Ct.get(e);
  Ct.delete(e);
  for (const n of Ro(e)) En(n, t);
  if (r) for (const n of r) En(n, t);
}, Uu = (e, t) => {
  const r = (n = !0) => {
    if (Sl(e, t), !n || !e) return;
    const i = t?.also ?? Lo(e), o = t?.pierceShadow !== !1;
    i.length && i.some((s) => !(o ? Sr(e, s) : e.querySelector(s))) && typeof requestAnimationFrame == "function" && requestAnimationFrame(() => r(!1));
  };
  if (!e || typeof requestAnimationFrame != "function") {
    r(!1);
    return;
  }
  requestAnimationFrame(() => r(!0));
}, Yn = (e) => {
  const t = e?.shadowRoot;
  if (!t) return;
  const r = Sn.get(e) || [];
  for (const n of r) ut(n);
  try {
    const n = t.adoptedStyleSheets || [];
    t.adoptedStyleSheets = [...r.filter((i) => !n.includes(i)), .../* @__PURE__ */ new Set([...n])];
  } catch {
  }
}, jr = (e, t) => {
  let r = Sn.get(e);
  r || Sn.set(e, r = []), t && r.indexOf(t) < 0 && r.push(t), ut(t), Yn(e);
}, kt = (e, t) => {
  const r = e?.shadowRoot;
  if (!r || !t) return null;
  let n = r.querySelector?.(`style[${di}]`);
  return n ? n.textContent !== t && (n.textContent = t) : (n = Re(t, r, ""), n && n.setAttribute(di, "")), n;
}, Nu = (e = typeof document < "u" ? document : null) => {
  if (!e) return;
  const t = (n) => {
    n?.shadowRoot && (kt(n, Ho(n)), Yn(n));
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
}, Ho = (e) => {
  const t = e?.styles;
  if (typeof t == "string") return t;
  if (typeof t == "function") try {
    const r = t.call(e);
    return typeof r == "string" ? r : ot(r);
  } catch {
    return null;
  }
  return ot(t);
}, wl = (e) => {
  e && (e.styles != null && Uo(e, e.styles), Yn(e), kt(e, Ho(e)));
}, qr = [], Fr = !1, gl = (e) => {
  !e || !(e instanceof Element) || Hr.has(e) || (Hr.add(e), qr.push(e), !Fr && (Fr = !0, Li(() => {
    Fr = !1;
    const t = qr;
    qr = [];
    for (const r of t)
      Hr.delete(r), r.isConnected && wl(r);
  })));
};
Vo((e) => gl(e));
var Uo = (e, t) => {
  if (!t) return null;
  let r = t;
  if (typeof t == "function") try {
    const a = new WeakRef(e);
    r = t.call(e, a);
  } catch (a) {
    return console.warn("Error calling styles function:", a), null;
  }
  if (r && typeof CSSStyleSheet < "u" && r instanceof CSSStyleSheet)
    return jr(e, r), kt(e, ot(r));
  if (r instanceof Promise)
    return r.then((a) => {
      a instanceof CSSStyleSheet ? jr(e, a) : a != null && Uo(e, a);
    }).catch((a) => {
      console.warn("Error loading adopted stylesheet:", a);
    }), null;
  if (typeof r == "string" || r instanceof Blob || r instanceof File) {
    const a = ko(r, "");
    if (a) {
      const l = (u) => {
        jr(e, u);
      };
      return a instanceof Promise ? (a.then((u) => {
        l(u), kt(e, typeof r == "string" ? r : ot(u));
      }).catch((u) => {
        console.warn("Error loading adopted stylesheet:", u);
      }), null) : (l(a), kt(e, typeof r == "string" ? r : ot(a)));
    }
  }
  const n = typeof t == "function" || typeof t == "object" ? sa : oa, i = n.get(t);
  let o = i?.styleElement, s = i?.vars;
  if (!i) {
    let a = "", l = [];
    typeof r == "string" ? a = r || "" : typeof r == "object" && r != null && (r instanceof HTMLStyleElement ? o = r : (a = typeof r.css == "string" ? r.css : typeof r == "string" ? r : String(r), l = r?.props ?? l, s = r?.vars ?? s)), !o && a && (o = Re(a, e, "ux-layer")), n.set(t, {
      css: a,
      props: l,
      vars: s,
      styleElement: o
    });
  }
  return o;
}, vl = (e) => !!e && typeof e == "object" && "ref" in e && typeof e?.unbind == "function", Tn = (e, t, r, n) => {
  const i = vl(r) ? r : null;
  i && (i.bind?.(), r = i.ref), n?.(e, t, r);
  const o = ti(e), s = ti(r), a = es?.([r, "value"], (u) => {
    const c = ei(o), f = ei(s), h = Jn(f) ?? Jn(u);
    n?.(c, t, h);
  }), l = () => {
    i?.unbind?.(), a?.();
  };
  return Jo(r, Symbol.dispose, l), l;
}, bl = 0, zu = (e = {}) => ({
  kind: "scroll",
  ...e
}), Bu = (e = {}) => ({
  kind: "view",
  ...e
}), Cl = class {
  [So] = !0;
  id = bl++;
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
    if (Et(t)) {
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
    const s = Et(n) ? n.source === "nearest" || n.source == null ? this.#a(e) : this.#s(n.source, e) : this.#a(e);
    let a = 0;
    const l = () => {
      if (Pt(n)) {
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
      duration: je(e.duration, 300),
      delay: je(e.delay, 0),
      endDelay: e.endDelay ?? 0,
      iterations: Pa(e.iterations),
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
    if (Et(n) || Pt(n)) i = this.#h(e, r, t, n);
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
}, ju = (e, t) => new Cl(e, t), xl = (e) => e != null && typeof e == "object" && e[So] === !0, El = 0, Mt = (e) => {
  const t = e.value?.value, r = typeof t == "number" ? t : Number(t);
  if (!Number.isFinite(r)) throw new TypeError(`Reactive CSS value "${String(t)}" is not finite`);
  return r;
}, Tl = (e) => {
  const t = Number(e?.value);
  return Number.isFinite(t) ? t : 0;
}, ki = (e, t) => {
  let r = e;
  for (const n of t) r = r.replace(new RegExp(`var\\(\\s*${Ot(n.marker)}\\s*\\)`, "g"), String(n.value));
  return r;
}, Wr = (e, t) => {
  const r = Ot(t);
  return new RegExp(`^var\\(\\s*${r}\\s*\\)$`).test(e.trim());
}, Mi = (e, t) => {
  let r = e;
  return r != null && typeof r == "object" && "value" in r && !(r instanceof Element) && (r = r.value), r == null || r === "" ? t ? `0${t}` : "0" : t != null && typeof r == "number" ? `${r}${t}` : String(r);
}, Kr = (e, t, r) => {
  if (!r) return !1;
  const n = Ot(t), i = Ot(r);
  return new RegExp(`^calc\\(\\s*var\\(\\s*${n}\\s*\\)\\s*\\*\\s*1${i}\\s*\\)$`, "i").test(e.trim());
}, kl = (e, t, r, n) => {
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
}, No = (e) => {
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
}, zo = class {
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
    const r = lt(this.win, e);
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
            const s = D(this.win, o.unit.toLowerCase(), Mt(t));
            return this.leaves.push({
              slot: t,
              value: s
            }), s;
          }
          this.index = i;
        }
        const n = D(this.win, "number", Mt(t));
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
}, Ml = (e, t, r, n) => {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of r) i.set(s.marker, s);
  for (const s of n) o.set(s.marker, s);
  return new zo(No(e), t, i, o).parse();
}, Vl = (e) => e.trim().toLowerCase() === "transform", Rl = (e, t, r, n) => {
  const i = No(e), o = [], s = [], a = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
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
      const B = i[f];
      if (B.kind === "symbol" && B.value === "(") {
        d++, f++;
        continue;
      }
      if (B.kind === "symbol" && B.value === ")") {
        if (d === 0) break;
        d--, f++;
        continue;
      }
      if (B.kind === "symbol" && B.value === "," && d === 0) break;
      f++;
    }
    const E = i.slice(g, f);
    if (E.length === 0) throw new SyntaxError("Empty transform function argument");
    const b = new zo(E, t, a, l).parse();
    return o.push(...b.leaves), b.root;
  }, S = () => {
    const g = [];
    if (w("("), !(h()?.kind === "symbol" && h()?.value === ")"))
      for (g.push(y()); h()?.kind === "symbol" && h()?.value === ","; )
        m(), g.push(y());
    return w(")"), g;
  }, x = (g, d) => {
    const E = (b) => {
      const B = lt(t, b);
      if (typeof B != "function") throw new TypeError(`${b} is not supported`);
      return B;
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
  const I = lt(t, "CSSTransformValue");
  if (typeof I != "function") throw new TypeError("CSSTransformValue is not supported");
  return {
    root: new I(s),
    leaves: o
  };
}, Vi = (e, t, r, n, i) => Vl(e) ? Rl(t, r, n, i) : Ml(t, r, n, i), Gr = (e, t) => {
  for (const r of t) {
    const n = e.get(r.slot.marker);
    n ? n.push(r) : e.set(r.slot.marker, [r]);
  }
}, Yr = (e, t, r) => e.map((n) => ({
  slot: n.slot,
  value: n.value,
  property: t,
  root: r
})), Ll = (e, t, r, n, i, o) => {
  const s = e.ownerDocument.createElement("span");
  s.style.cssText = t, Ia(e, "");
  const a = e, l = a.attributeStyleMap ?? a.styleMap, u = e.ownerDocument.defaultView ?? globalThis, c = u?.CSSStyleValue ?? globalThis.CSSStyleValue, f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), m = [], w = /* @__PURE__ */ new Set();
  for (const y of o) {
    let S = null;
    for (let x = 0; x < s.style.length; x++) {
      const I = s.style.item(x), g = s.style.getPropertyValue(I);
      if (Wr(g, y.marker)) {
        S = {
          mode: "property",
          target: I
        }, e.style.setProperty(I, Mi(y.value.value)), w.add(I);
        break;
      }
      if (Kr(g, y.marker, y.multipliedByUnit)) {
        S = {
          mode: "property",
          target: I,
          unit: y.multipliedByUnit
        }, e.style.setProperty(I, Mi(y.value.value, y.multipliedByUnit)), w.add(I);
        break;
      }
    }
    if (!S) {
      const x = Number(y.value.value) || 0;
      Ol(u, y.marker, x), e.style.setProperty(y.marker, String(x)), S = {
        mode: "custom-property",
        target: y.marker
      };
    }
    m.push(y.value.attach(e, S));
  }
  for (let y = 0; y < s.style.length; y++) {
    const S = s.style.item(y);
    if (w.has(S)) continue;
    const x = s.style.getPropertyValue(S), I = s.style.getPropertyPriority(S), g = r.filter((k) => vi(x, k.marker)), d = n.filter((k) => vi(x, k.marker));
    if (g.length === 0 && d.length === 0) {
      e.style.setProperty(S, x, I);
      continue;
    }
    const E = l?.set && !I && !S.startsWith("--");
    let b = !1;
    if (E && d.length > 0) try {
      const k = d.length === 1 && g.length === 0 ? d[0] : null;
      if (k && Kr(x, k.marker, k.multipliedByUnit)) {
        const P = D(u, k.multipliedByUnit, Mt(k));
        l.set(S, P), Gr(f, Yr([{
          slot: k,
          value: P
        }], S, P)), b = !0;
      } else if (k && Wr(x, k.marker)) {
        const P = D(u, "number", Mt(k));
        l.set(S, P), Gr(f, Yr([{
          slot: k,
          value: P
        }], S, P)), b = !0;
      } else {
        const P = Vi(S, x, u, d, g);
        l.set(S, P.root), Gr(f, Yr(P.leaves, S, P.root)), b = !0;
      }
    } catch {
    }
    if (b) continue;
    if (E && d.length === 0 && g.length > 0) try {
      const k = g.length === 1 ? g[0] : null;
      if (k && Wr(x, k.marker))
        l.set(S, k.value), b = !0;
      else if (k && Kr(x, k.marker, k.multipliedByUnit)) {
        const P = lt(u, "CSSMathProduct");
        if (typeof P != "function") throw new TypeError("CSSMathProduct is not supported");
        const Ko = new P(k.value, D(u, k.multipliedByUnit, 1));
        l.set(S, Ko), b = !0;
      } else {
        try {
          const P = Vi(S, x, u, [], g);
          l.set(S, P.root);
        } catch {
          const P = ki(x, g);
          kl(l, c, S, P);
        }
        b = !0;
      }
    } catch {
    }
    if (b) continue;
    const B = ki(x, g);
    e.style.setProperty(S, B, I);
    for (const k of d) h.add(k.marker);
  }
  for (const y of n) {
    const S = f.get(y.marker) ?? [], x = h.has(y.marker);
    if (S.length === 0 && !x) continue;
    const I = Tn(e, y.marker, y.value, function(...g) {
      if (S.length > 0) try {
        const d = Mt(y), E = /* @__PURE__ */ new Map();
        for (const b of S)
          b.value.value = d, E.set(b.property, b.root);
        if (l?.set) for (const [b, B] of E) l.set(b, B);
      } catch {
      }
      x && bi.apply(this, g);
    });
    m.push(I);
  }
  for (const y of h) {
    if (n.some((x) => x.marker === y)) continue;
    const S = i.get(y);
    S != null && m.push(Tn(e, y, S, bi));
  }
  return _a(e), () => {
    for (const y of m) y?.();
  };
}, mt = (e) => {
  const [t, r, n] = e, i = document.createElement("div");
  return t(i), i.style.cssText;
}, kn = (e, ...t) => {
  const r = El++, n = [], i = /* @__PURE__ */ new Map(), o = [], s = [], a = [], l = [], u = new Array(e.length).fill(0);
  for (let f = 0; f < e.length; f++) {
    if (a.push(e[f].slice(u[f])), f >= t.length) continue;
    const h = t[f], m = e[f + 1] ?? "", w = Da(m);
    if (Ee(h)) {
      const y = `--fest-typed-${r}-${o.length}`;
      o.push({
        marker: y,
        value: h,
        multipliedByUnit: w?.normalized
      }), w ? (a.push(`calc(var(${y}) * 1${w.authored})`), u[f + 1] += w.length) : a.push(`var(${y})`);
      continue;
    }
    if (xl(h)) {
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
      const S = Tl(h);
      n.push(`@property ${y} { syntax: "<number>"; initial-value: ${S}; inherits: true; };`), i.set(y, h);
      continue;
    }
    typeof h != "object" && typeof h != "function" && h != null && String(h).trim() !== "" && a.push(String(h));
  }
  const c = [
    (f) => Ll(f, a.join(""), o, s, i, l),
    n,
    i
  ];
  return c[Symbol.toStringTag] = () => mt(c), c[Symbol.toPrimitive] = (f) => f === "string" ? mt(c) : c[0], c.toString = () => mt(c), c.valueOf = () => mt(c), Object.defineProperty(c, "cssText", {
    get: () => mt(c),
    set: (f) => {
      console.log("set cssText", f);
      const [h, m, w] = c, y = document.createElement("div");
      h(y), y.style.cssText = f;
    },
    configurable: !0,
    enumerable: !0
  }), c;
}, qu = (e, ...t) => kn(e, ...t), Pl = (e, t) => {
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
}, Al = (e, t) => {
  let r = e[0] ?? "";
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    i != null && (r += String(i)), r += e[n + 1] ?? "";
  }
  return r;
}, Fu = (e, t) => {
  const r = Pl(e, t);
  if (!r) return null;
  const { strings: n, values: i } = r;
  return i.length === 1 && (n[0] ?? "").trim() === "" && (n[1] ?? "").trim() === "" && !gi(i[0]) && !Ee(i[0]) ? $a(i[0]) ? {
    kind: "template",
    binding: i[0]
  } : {
    kind: "direct",
    value: i[0]
  } : i.some((o) => Nt(o) || Ee(o)) ? {
    kind: "template",
    binding: kn(n, ...i)
  } : i.every(gi) ? {
    kind: "static",
    cssText: Al(n, i)
  } : {
    kind: "template",
    binding: kn(n, ...i)
  };
}, Wu = (e, t) => {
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
}, Ol = (e, t, r) => {
  if (!wn.has(t)) {
    wn.add(t);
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
}, Zn = (e, t) => {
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
}, $l = (e, t) => {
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
}, Xn = (e) => {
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
}, wr = (e, t) => {
  const r = e?.offsets, n = Zn(e, t);
  if (n.length === 0) throw new Error("No animatable properties found in A template");
  const i = Math.max(...n.map((a) => a.values.length)), o = (r?.length > 1 ? r : null) || Array.from({ length: i }, (a, l) => l / (i - 1)), s = [];
  for (let a = 0; a < i; a++) {
    const l = { offset: o[a] ?? a / (i - 1) };
    for (const u of n) {
      const { resolved: c } = Xn(u.values), f = It(u.property);
      let h = c[Math.min(a, c.length - 1)];
      Ee(h) && (h = String(h)), l[f] = h;
    }
    s.push(l);
  }
  return s;
}, Qn = (e) => {
  const t = je(e.duration ?? 300), r = je(e.delay ?? 0), n = vo(e.iterationCount);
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
}, _l = (e, t) => {
  const r = Zn(t), n = [], i = wr(t), o = Qn(t), s = e.animate(i, o);
  for (const l of r) {
    const { hasReactive: u, reactiveIndices: c } = Xn(l.values);
    if (u)
      for (const f of c) {
        const h = l.values[f], m = Tn(e, `--anim-${l.property}-${f}`, h, () => {
          const w = wr(t), y = s.currentTime;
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
}, Ku = (e, ...t) => $l(e, t), qe = (e, t, r) => {
  const n = e != null && typeof e.animate == "function";
  if (!(typeof Element < "u" && e instanceof Element) && !n) throw new TypeError("doAnimation requires an Element");
  if (Zn(t, r).some((l) => {
    const { hasReactive: u } = Xn(l.values);
    return u;
  })) return _l(e, t);
  const i = wr(t, r), o = Qn(t), s = e.animate(i, o);
  return {
    animation: s,
    cleanup: () => {
      s.cancel();
    }
  };
}, Il = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = t.properties;
  if (n == null || typeof n == "string" || Array.isArray(n)) return qe(e, t);
  for (const [i, o] of Object.entries(n)) {
    if (!Array.isArray(o)) throw new TypeError(`animate() expects arrays of values, got ${typeof o} for ${i}`);
    r.set(i, {
      property: i,
      values: o
    });
  }
  return qe(e, { ...t }, r);
}, Gu = (e) => (t) => qe(t, e), Yu = async (e, t) => {
  for (const r of t) {
    const { animation: n } = qe(e, r);
    await n.finished;
  }
}, Zu = (e, t) => {
  const r = t.map((i) => qe(e, i)), n = () => {
    r.forEach((i) => i.cleanup());
  };
  return {
    animations: r.map((i) => i.animation),
    cleanup: n
  };
}, Xu = (e, t, r = 100) => e.map((n, i) => {
  const o = je(t?.delay ?? 0) + i * r;
  return qe(n, {
    ...t,
    delay: o
  });
}), Dl = (e) => e != null && typeof e == "object" && !Et(e) && !Pt(e) && "value" in e, Hl = (e) => {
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
}, Ul = (e) => {
  if (e == null) return "";
  const t = typeof Element < "u" && e instanceof Element;
  return typeof e == "object" && "value" in e && !t ? String(e.value ?? "") : String(e);
}, Bo = (e) => {
  const t = Hl(e), r = Math.max(2, ...t.map((l) => l.values.length)), n = e.offsets ?? Array.from({ length: r }, (l, u) => u / (r - 1)), i = [];
  for (let l = 0; l < r; l++) {
    const u = [];
    for (const f of t) {
      const h = f.values[Math.min(l, f.values.length - 1)];
      u.push(`${It(f.property)}: ${Ul(h)}`);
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
}, Nl = (e, t) => {
  const r = t.trigger ?? "mount";
  if (Dl(r)) throw new TypeError("reactive { value } trigger is not valid on the CSS path");
  const n = Bo(t), i = `${je(t.duration, 300)}ms`, o = `${je(t.delay, 0)}ms`, s = vo(t.iterationCount), a = {
    "animation-name": n.name,
    "animation-duration": i,
    "animation-delay": o,
    "animation-iteration-count": s === "Infinity" || s === 1 / 0 ? "infinite" : String(s),
    "animation-direction": t.direction ?? "normal",
    "animation-fill-mode": t.fillMode ?? "none",
    "animation-timing-function": typeof t.easing == "string" ? t.easing : "linear"
  };
  if (r === "hover")
    return t.reverseOnExit && (a["animation-trigger"] = `${We} play-backwards`), {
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
    return a["event-trigger"] = `${We} click`, a["animation-trigger"] = `${We} play`, {
      selector: e,
      properties: a
    };
  if (r === "visible")
    return a["timeline-trigger"] = `${We} view contain`, a["animation-trigger"] = `${We} play`, {
      selector: e,
      properties: a
    };
  if (Et(r) || Pt(r)) {
    const l = Pt(r) ? "view" : "scroll";
    return a["timeline-trigger"] = `${We} ${l}`, r.rangeStart && (a["animation-range-start"] = r.rangeStart), r.rangeEnd && (a["animation-range-end"] = r.rangeEnd), {
      selector: e,
      properties: a
    };
  }
  return {
    selector: e,
    properties: a
  };
}, jo = (e, t) => {
  if (typeof Element < "u" && e instanceof Element) throw new TypeError("bindCssAnimation does not accept Element");
  if (typeof CSSStyleDeclaration < "u" && e instanceof CSSStyleDeclaration) {
    const r = e.parentRule;
    if (!r) throw new TypeError("CSSStyleDeclaration has no parentRule");
    return jo(r, t);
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
}, zl = (e) => Object.entries(e).map(([t, r]) => `${t}: ${r};`).join(" "), Qu = (e, t) => {
  const r = Bo(t);
  let n, i;
  if (e && typeof e.insertRule == "function" && e.cssRules && t.selector)
    n = e, i = t.selector;
  else {
    const w = jo(e, t);
    n = w.sheet, i = w.selector;
  }
  const o = Nl(i, t), s = Tr(n, "ux-anim") ?? n, a = s.insertRule ? s : n;
  let l = Ur.get(r.fingerprint);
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
    }, Ur.set(r.fingerprint, l);
  }
  l.hostCounts ??= /* @__PURE__ */ new Map(), l.count += 1, l.hosts.add(a), l.hostCounts.set(a, (l.hostCounts.get(a) ?? 0) + 1);
  const u = `${o.selector} { ${zl(o.properties)} }`, c = a.insertRule(u, a.cssRules?.length ?? 0), f = a.cssRules?.[c], h = (w) => {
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
      Ur.delete(r.fingerprint);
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
var Bl = (e) => !!e && (e.properties != null || e.keyframes != null), qo = (e) => e?.hasAttribute?.("data-instant") || typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Ri = (e, t) => e?.dispatchEvent?.(new CustomEvent(t, {
  detail: {},
  bubbles: !0,
  cancelable: !0
})) !== !1, jl = async (e) => {
  if (qo(e)) return;
  await new Promise((r) => {
    (globalThis.requestAnimationFrame ?? ((n) => setTimeout(() => n(0), 0)))(() => r());
  });
  const t = typeof e?.getAnimations == "function" ? e.getAnimations() : [];
  await Promise.all(t.filter((r) => r.playState === "running" || r.playState === "pending").map((r) => r.finished?.catch?.(() => {
  }) ?? Promise.resolve()));
}, ql = (e) => !!e && typeof e == "object" && !Array.isArray(e), Gt = /* @__PURE__ */ new WeakMap(), Fl = (e, t) => {
  try {
    return (ql(t.properties) ? Il(e, t) : qe(e, t))?.animation ?? null;
  } catch (r) {
    const n = r instanceof Error ? r.message : String(r);
    if (!(r instanceof TypeError && /Element/i.test(n)) || typeof e.animate != "function") throw r;
    return e.animate(wr(t), Qn(t));
  }
}, Fo = async (e, t, r, n, i) => {
  if (typeof Element < "u" && !(e instanceof Element) && typeof e?.animate != "function") throw new TypeError("appear/disappear require an Element");
  if (!Ri(e, n)) return !1;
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
    return Bl(t) && !qo(e) && typeof e.animate == "function" && (u = Fl(e, t), u?.finished && await Promise.race([Promise.resolve(u.finished).catch(() => {
    }), l])), s || (await Promise.race([jl(e), l]), s) ? !1 : (Ri(e, i), !0);
  } finally {
    Gt.get(e) === c && Gt.delete(e);
  }
}, Wo = /* @__PURE__ */ new WeakMap(), Wl = (e) => {
  Wo.set(e, {
    inert: e.inert,
    ariaHidden: e.getAttribute("aria-hidden") || e.ariaHidden
  });
}, Kl = (e) => {
  const t = Wo.get(e);
  t && (e.inert = t.inert, e.setAttribute("aria-hidden", e.ariaHidden = t.ariaHidden));
}, Gl = (e, t) => Fo(e, t, "show", "u2-before-show", "u2-appear")?.finally?.(() => Kl(e)), Yl = (e, t) => (Wl(e), e.inert = !0, e.setAttribute("aria-hidden", "true"), Fo(e, t, "hide", "u2-before-hide", "u2-hidden")), Ju = {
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
}, ec = {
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
}, tc = async (e = typeof document < "u" ? document.body : null, t) => {
  e && ts(e, "*", "data-hidden", (r) => {
    if (r.attributeName !== "data-hidden") return;
    const n = r.target;
    if (n.getAttribute("data-hidden") === r.oldValue) return;
    const i = n.getAttribute("data-hidden") != null, o = i ? t?.disappear : t?.appear;
    Promise.resolve(i ? Yl(n, o) : Gl(n, o)).catch(console.warn);
  });
};
il();
export {
  Ku as A,
  So as ANIMATABLE_BRAND,
  nu as ANIM_LAYER,
  We as ANIM_TRIGGER_NAME,
  Cl as AnimatableValue,
  eu as BAKE_CATEGORIES,
  po as BAKE_LAYER,
  va as BAKE_SCREEN_ALSO,
  yo as BAKE_SCREEN_ALSO_EXPLORER,
  mo as BAKE_SCREEN_ALSO_SETTINGS,
  ga as BAKE_SCREEN_CHROME,
  Ut as BAKE_SCREEN_MEDIA,
  fo as CSS_COLOR_PROPERTIES,
  la as CSS_DIMENSION_UNITS,
  aa as CSS_DIMENSION_UNITS_LIST,
  fa as CSS_MOTION_PROPERTIES,
  ca as CSS_TYPOGRAPHY_PROPERTIES,
  ua as CSS_UNIT_FACTORY_ALIASES,
  co as CSS_UNIT_TOKEN_RE,
  Un as DEFAULT_CACHE_MS,
  wa as DEFAULT_CATEGORIES,
  di as HOST_CSS_FALLBACK,
  ma as LAYER_NAME,
  Sa as LAYER_OPEN,
  ru as OWNER,
  kn as S,
  ho as STYLE_THEME_ATTRS,
  ha as STYLE_THEME_OBSERVE_ATTRS,
  da as UX_HOST_LAYERS,
  hu as UX_PRELOAD_HOST_CSS,
  pa as VEELA_CASCADE_LAYERS,
  tu as VIEWER_CSS_LAYER_ORDER,
  ya as VIEWER_RUNTIME_LAYERS,
  jr as addAdoptedSheetToElement,
  $u as addStyleImport,
  $e as adoptedAppliedText,
  tt as adoptedBlobMap,
  mr as adoptedFilled,
  pi as adoptedLayerMap,
  N as adoptedMap,
  fi as adoptedSelectorMap,
  Ft as adoptedShadowLayerMap,
  hi as adoptedShadowSelectorMap,
  Sn as adoptedStyleSheetsCache,
  Ur as animKeyframeRefs,
  ju as animatable,
  Il as animate,
  Gl as appear,
  Ia as applyNormalizedInlineStyle,
  vu as awaitImportRuleStyleSheet,
  Lo as bakeAlsoQueriesFor,
  _t as bakeComputedStyle,
  Sl as bakeScreenColors,
  $t as bakeThemeFingerprint,
  le as bakedCache,
  Ct as bakedFollowers,
  Ae as bakedLive,
  F as bakedStyles,
  Qu as bindCssAnimation,
  Wu as bindStyle,
  dt as blobURLMap,
  Qn as buildAnimationTiming,
  ll as buildBakedCssText,
  wr as buildWebAnimationKeyframes,
  qt as cacheBlobContentMap,
  yt as cacheContentMap,
  Ie as cacheMap,
  ul as collectBakeAlsoHosts,
  Ro as collectBakeScreenHosts,
  al as collectBakedDeclarations,
  Fu as compileInlineStyleAttribute,
  Bo as compileKeyframesCss,
  Nl as compileTriggerCss,
  vi as containsMarker,
  Va as createStyleId,
  D as createTypedUnitValue,
  qu as css,
  xa as cssEmptyLayerRule,
  qn as cssImportWithLayer,
  jn as cssLayerBlock,
  Bn as cssLayerOrder,
  ot as cssTextForAdoptedSheet,
  yi as cssTextRequiresInlineStyleElement,
  Ca as cssUnitConstructorName,
  ba as cssUnitFactoryName,
  ec as decorHide,
  Ju as decorShow,
  Gu as defineAnimation,
  gu as deleteImportRule,
  mu as deleteRuleFromLayer,
  Yl as disappear,
  Ri as dispatchLifecycleEvent,
  qe as doAnimation,
  ut as ensureAdoptedSheetContent,
  wl as ensureHostStyles,
  Fn as ensureLayerRule,
  Wn as ensureStyleScopeSelector,
  Si as escapeCSSIdentifier,
  Ot as escapeRegExp,
  tl as fetchAndCache,
  rl as fetchAsInline,
  xo as findImportRule,
  Su as findStyleRuleInLayer,
  _u as getAdoptedStyleRule,
  Du as getBakedStyle,
  Mu as getElementZoom,
  Ua as getImportRuleLayerName,
  vn as getImportRuleStyleSheet,
  Au as getImportedLayerName,
  Pu as getImportedStyleSheet,
  Tr as getOrCreateLayerRule,
  Ru as getPadding,
  vt as getPropertyValue,
  Vu as getPxValue,
  Ou as getStyleImports,
  Xa as getStyleLayer,
  Kn as getStyleRule,
  Tu as getTransform,
  ku as getTransformOrigin,
  lt as getWindowConstructor,
  Er as hasTypedOM,
  ou as hash,
  tc as initVisibility,
  wu as insertImportRule,
  Na as insertImportRuleAfterPrologue,
  yu as insertRuleIntoLayer,
  il as installStyleDiagnostics,
  Br as invalidateBakedStyles,
  su as isAdoptedSheetEmpty,
  xl as isAnimatableValue,
  Aa as isColorToken,
  ka as isCssElement,
  iu as isCssLayerName,
  mi as isDocument,
  bo as isEffectivelyEmptyStyleText,
  Oa as isElementVisible,
  Ta as isGroupingRule,
  Nn as isImportRule,
  gn as isLayerBlockRule,
  wo as isLayerStatementRule,
  Ee as isNativeCSSStyleValue,
  Nt as isReactiveStyleValue,
  Dl as isReactiveTrigger,
  Et as isScrollDriven,
  xt as isShadowRoot,
  gi as isStaticStyleInterpolation,
  $a as isStyleBinding,
  At as isStyleHost,
  au as isStyleValue,
  Wt as isUnitValue,
  Pt as isViewDriven,
  Jl as layerCounter,
  Co as listImportRules,
  pu as listLayerRules,
  du as listLayerStatementNames,
  ko as loadAsAdopted,
  Wa as loadBlobStyle,
  Uo as loadCachedStyles,
  Re as loadInlineStyle,
  To as loadStyleSheet,
  uu as makeHostLayerOrder,
  cu as normalizeCssForLayer,
  vo as normalizeIterationCount,
  Pa as normalizeIterations,
  Ya as notifyStyleTreeHosts,
  Eu as observeStyleTree,
  zu as onScroll,
  Bu as onView,
  Zu as parallelAnimations,
  wi as parseLength,
  La as parseOrigin,
  je as parseTime,
  xu as preloadStyle,
  go as promiseOrDirect,
  _a as pruneEmptyStyleAttribute,
  Sr as queryFirstDeep,
  Da as readAttachedCSSUnit,
  zn as readSheetRuleCount,
  mn as rebakeBatch,
  Iu as rebakeComputedStyle,
  Vo as registerStyleTreeHook,
  wn as registeredProperties,
  Nu as rehydrateAdoptedStyleSheets,
  Za as rehydrateConstructableSheets,
  zr as removeAdopted,
  jo as resolveCssAnimationTarget,
  Uu as scheduleBakeScreenColors,
  gl as scheduleEnsureHostStyles,
  Yu as sequenceAnimations,
  Cu as setProperty,
  bu as setStyleInRule,
  kr as setStyleProperty,
  Eo as setStylePropertyFallback,
  qa as setStylePropertyTyped,
  Fa as setStyleRule,
  Lu as setStyleRules,
  Ci as setStyleURL,
  Xu as staggerAnimation,
  Ea as stripCssPreamble,
  oa as styleCache,
  nl as styleDiagnostic,
  sa as styleElementCache,
  Hr as styleFlushPending,
  Hn as styleTreeHooks,
  Dr as styleTreeObserved,
  ia as styleTreeRoots,
  ht as supportsConstructableStylesheet,
  En as unbakeComputedStyle,
  Hu as unbakeScreenColors,
  fu as unwrapCssLayer,
  Ra as urlCanParse,
  lu as veelaCascadeOrder,
  jl as waitElementAnimations,
  Nr as wrapCssLayer
};

//# sourceMappingURL=style-lib.js.map