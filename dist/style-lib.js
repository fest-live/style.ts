import { $avoidTrigger as Uo, $getValue as qn, camelToKebab as It, deref as Fn, getOrInsertComputed as No, hasValue as Cn, isVal as zo, isValueUnit as Bo, toRef as Wn, tryStringAsNumber as xi } from "@fest-lib/core";
import { addToCallChain as jo, affected as qo } from "@fest-lib/object";
import { observeAttributeBySelector as Fo } from "@fest-lib/dom";
var Gr = null, Yr = null;
function Wo(e, t) {
  Gr = e, Yr = t;
}
var v = class Zr {
  constructor(t, r) {
    if (this.cssText = t, r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === Zr) throw new TypeError("Illegal constructor");
  }
  cssText;
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
  toString() {
    if (!(this instanceof Zr)) throw new TypeError("Value of 'this' is not a CSSStyleValue");
    return this.cssText || "";
  }
  static parse(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parse' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Gr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Gr(t, r);
  }
  static parseAll(t, r) {
    if (arguments.length < 2) throw new TypeError(`Failed to execute 'parseAll' on 'CSSStyleValue': 2 arguments required, but only ${arguments.length} present.`);
    if (!Yr) throw new Error("CSS Typed OM parsers not registered. Make sure to import the index entry point.");
    return Yr(t, r);
  }
}, V = class Xr extends v {
  _value;
  constructor(t) {
    super(), this.value = t;
  }
  get value() {
    if (!(this instanceof Xr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    return this._value;
  }
  set value(t) {
    if (!(this instanceof Xr)) throw new TypeError("Value of 'this' is not a CSSKeywordValue");
    if (typeof t != "string" || t === "") throw new TypeError("CSSKeywordValue value must be a non-empty string");
    this._value = t;
  }
  toString() {
    return typeof CSS < "u" && CSS.escape ? CSS.escape(this.value) : this.value;
  }
}, Ei = class Yt {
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
}, De = class extends v {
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
}, Ti = class ki extends v {
  constructor(t, r) {
    if (super(t, r), r !== /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token") && this.constructor === ki) throw new TypeError("Illegal constructor");
  }
  get [Symbol.toStringTag]() {
    return "CSSImageValue";
  }
  toString() {
    return this.cssText || "[object CSSImageValue]";
  }
}, P = null, ar = null, lr = null, Mt = null, Je = null, ur = null, cr = null, Qr = null, Jr = null, en = null, tn = null;
function Ko(e) {
  Jr = e.parse, en = e.to, tn = e.toSum;
}
function Go(e) {
  P = e.UnitValue, ar = e.MathSum, lr = e.MathProduct, Mt = e.MathNegate, Je = e.MathInvert, ur = e.MathMin, cr = e.MathMax, Qr = e.MathClamp;
}
function C(e) {
  return typeof e == "number" ? new P(e, "number") : e;
}
function _e(e, t) {
  if (e.constructor !== t.constructor) return !1;
  if (e instanceof P && t instanceof P) {
    const r = e, n = t;
    return r.value === n.value && r.unit === n.unit;
  }
  if (e instanceof ar || e instanceof lr || e instanceof ur || e instanceof cr) {
    const r = e, n = t, i = r.values, o = n.values;
    if (i.length !== o.length) return !1;
    for (let s = 0; s < i.length; s++) if (!_e(i[s], o[s])) return !1;
    return !0;
  }
  if (e instanceof Mt && t instanceof Mt || e instanceof Je && t instanceof Je) return _e(e.value, t.value);
  if (e instanceof Qr && t instanceof Qr) {
    const r = e, n = t;
    return _e(r.value, n.value) && _e(r.lower, n.lower) && _e(r.upper, n.upper);
  }
  return !1;
}
var R = class W extends v {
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
    if (!Jr) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return Jr(t);
  }
  add(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ar || this.operator === "sum" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof P)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = n.reduce((l, u) => l + u.value, 0);
        return new P(a, s);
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
    const r = Yo(t.map(C));
    return this.add(...r);
  }
  mul(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof lr || this.operator === "product" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((s) => s instanceof P && s.unit === "number")) {
      const s = n.reduce((a, l) => a * l.value, 1);
      return new P(s, "number");
    }
    const i = n.filter((s) => !(s instanceof P && s.unit === "number"));
    if (i.length === 1 && n.every((s) => s instanceof P)) {
      const s = i[0].unit, a = n.reduce((l, u) => l * u.value, 1);
      return new P(a, s);
    }
    let o = n[0].type();
    for (let s = 1; s < n.length; s++) {
      const a = n[s].type(), l = Mi(o, a);
      if (!l) throw new TypeError("CSSNumericValues are not of compatible types for multiplication");
      o = l;
    }
    return new lr(...n);
  }
  div(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = Zo(t.map(C));
    return this.mul(...r);
  }
  min(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    const r = t.map(C), n = [];
    if (this instanceof ur || this.operator === "min" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof P)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.min(...n.map((l) => l.value));
        return new P(a, s);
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
    if (this instanceof cr || this.operator === "max" ? n.push(...this.values) : n.push(this), n.push(...r), n.every((o) => o instanceof P)) {
      const o = n.map((a) => a.unit), s = o[0];
      if (o.every((a) => a === s)) {
        const a = Math.max(...n.map((l) => l.value));
        return new P(a, s);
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
    for (const n of r) if (!_e(this, n)) return !1;
    return !0;
  }
  to(t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!en) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return en(this, t);
  }
  toSum(...t) {
    if (!(this instanceof W)) throw new TypeError("Value of 'this' is not a CSSNumericValue");
    if (!tn) throw new Error("Parsers not registered. Make sure to import the index entry point.");
    return tn(this, ...t);
  }
};
function rt() {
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
function rn(e) {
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
function Kn(e, t) {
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
  const r = rt(), n = e.percentHint, i = t.percentHint;
  let o = { ...e }, s = { ...t };
  if (n && i && n !== i) return null;
  if (n && !i ? s = zt(s, n) : i && !n && (o = zt(o, i)), Kn({
    ...o,
    percentHint: void 0
  }, {
    ...s,
    percentHint: void 0
  }))
    return Object.assign(r, o), r.percentHint = o.percentHint || s.percentHint, rn(r);
  const a = (o.percent || 0) !== 0, l = (s.percent || 0) !== 0, u = Gn(o), c = Gn(s);
  if ((a || l) && (u || c)) for (const f of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex"
  ]) {
    const h = zt({ ...o }, f), m = zt({ ...s }, f);
    if (Kn({
      ...h,
      percentHint: void 0
    }, {
      ...m,
      percentHint: void 0
    }))
      return Object.assign(r, h), r.percentHint = f, rn(r);
  }
  return null;
}
function Mi(e, t) {
  const r = rt();
  for (const n of [
    "length",
    "angle",
    "time",
    "frequency",
    "resolution",
    "flex",
    "percent"
  ]) r[n] = (e[n] || 0) + (t[n] || 0);
  return e.percentHint && t.percentHint && e.percentHint !== t.percentHint ? null : (r.percentHint = e.percentHint || t.percentHint, rn(r));
}
function Gn(e) {
  return (e.length || 0) !== 0 || (e.angle || 0) !== 0 || (e.time || 0) !== 0 || (e.frequency || 0) !== 0 || (e.resolution || 0) !== 0 || (e.flex || 0) !== 0;
}
function xn(e) {
  return (e.length || 0) === 1 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "length");
}
function wr(e) {
  return (e.percent || 0) === 1 && (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percentHint === null || e.percentHint === void 0);
}
function Yn(e) {
  return xn(e) || wr(e);
}
function Re(e) {
  return (e.angle || 0) === 1 && (e.length || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0 && (e.percentHint === null || e.percentHint === void 0 || e.percentHint === "angle");
}
function gr(e) {
  return (e.length || 0) === 0 && (e.angle || 0) === 0 && (e.time || 0) === 0 && (e.frequency || 0) === 0 && (e.resolution || 0) === 0 && (e.flex || 0) === 0 && (e.percent || 0) === 0;
}
function Yo(e) {
  return e.map((t) => {
    if (t instanceof P) {
      const r = t;
      return new P(-r.value, r.unit);
    }
    return t instanceof Mt ? t.value : new Mt(t);
  });
}
function Zo(e) {
  return e.map((t) => {
    if (t instanceof P) {
      const r = t;
      if (r.unit === "number") {
        if (r.value === 0) throw new RangeError("Division by zero");
        return new P(1 / r.value, "number");
      }
      return new Je(t);
    }
    return t instanceof Je ? t.value : new Je(t);
  });
}
var Xo = [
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
}, Qo = /* @__PURE__ */ new Set([
  ...L.fontRelativeLengths.units,
  ...L.viewportRelativeLengths.units,
  ...L.absoluteLengths.units
]), Jo = L.angle.units, es = L.time.units, ts = L.frequency.units, rs = L.resolution.units, ns = /* @__PURE__ */ new Set([
  ...L.absoluteLengths.units,
  ...L.angle.units,
  ...L.time.units,
  ...L.frequency.units,
  ...L.resolution.units
]), Vi = /* @__PURE__ */ new Map();
for (const e of Object.values(L))
  if (e.compatible)
    for (const t of e.units) Vi.set(t, e);
function fr(e) {
  return Vi.get(e.toLowerCase());
}
function En(e, t) {
  const r = e.unit === "%" || e.unit === "percent" ? "percent" : e.unit.toLowerCase(), n = t === "%" || t === "percent" ? "percent" : t.toLowerCase();
  if (r === n) return new p(e.value, t);
  const i = e.unit.toLowerCase(), o = e.value, s = fr(i), a = fr(n);
  return !a || s !== a ? null : new p(o * a.ratios[i] / a.ratios[n], t);
}
function nt(e) {
  const t = e.toLowerCase();
  return t === "number" ? {} : t === "percent" || t === "%" ? { percent: 1 } : L.absoluteLengths.units.has(t) || L.fontRelativeLengths.units.has(t) || L.viewportRelativeLengths.units.has(t) ? { length: 1 } : L.angle.units.has(t) ? { angle: 1 } : L.time.units.has(t) ? { time: 1 } : L.frequency.units.has(t) ? { frequency: 1 } : L.resolution.units.has(t) ? { resolution: 1 } : t === "fr" ? { flex: 1 } : null;
}
var p = class ke extends R {
  _value;
  _unit;
  constructor(t, r) {
    if (super(), typeof t != "number" || isNaN(t)) throw new TypeError("CSSUnitValue value must be a number");
    if (typeof r != "string") throw new TypeError("CSSUnitValue unit must be a string");
    if (this._value = t, this._unit = r.toLowerCase(), !nt(this._unit)) throw new TypeError(`Unknown unit: ${r}`);
  }
  get value() {
    if (!(this instanceof ke)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    return this._value;
  }
  set value(t) {
    if (!(this instanceof ke)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    if (typeof t != "number" || isNaN(t)) throw new TypeError("CSSUnitValue value must be a number");
    this._value = t;
  }
  get unit() {
    if (!(this instanceof ke)) throw new TypeError("Value of 'this' is not a CSSUnitValue");
    return this._unit;
  }
  type() {
    return nt(this.unit);
  }
  _serialize(t, r, n, i, o) {
    let s = "", a = !1;
    n instanceof ke && (this.unit === n.unit ? this.value < n.value && (a = !0) : (n.value === 0 && this.value < 0, a = !0)), i instanceof ke && (this.unit === i.unit ? this.value > i.value && (a = !0) : (i.value === 0 && this.value > 0, a = !0)), (n && !(n instanceof ke) || i && !(i instanceof ke)) && (a = !0);
    const l = !a && o && this.value < 0;
    return l && (s += "("), this.unit === "number" ? s += `${this.value}` : this.unit === "percent" ? s += `${this.value}%` : s += `${this.value}${this.unit}`, l && (s += ")"), a ? `calc(${s})` : s;
  }
}, nn = class Li {
  _values;
  constructor(t) {
    this._values = [...t];
  }
  get length() {
    return this._values.length;
  }
  static create(t) {
    const r = new Li(t);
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
}, ue = class on extends R {
  constructor() {
    if (super(), this.constructor === on) throw new TypeError("CSSMathValue cannot be directly constructed");
  }
  get operator() {
    throw this instanceof on ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSMathValue");
  }
};
function vr(e, t) {
  const r = t.map(C);
  if (r.length === 0) throw new DOMException(`${e} requires at least one argument`, "SyntaxError");
  return nn.create(r);
}
var is = {
  length: "px",
  angle: "deg",
  time: "s",
  frequency: "hz",
  resolution: "dppx"
};
function Pi(e) {
  if (e instanceof p && ns.has(e.unit)) {
    const t = e.type();
    for (const [r, n] of Object.entries(is)) if (t[r] === 1) try {
      return e.to(n);
    } catch {
      return e;
    }
  }
  return e;
}
function Ai(e, t) {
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
    const a = Array.from(this.values).map(Pi).sort(Ai);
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
    let t = rt();
    for (const r of this.values) {
      const n = Mi(t, r.type());
      if (!n) throw new TypeError("Incompatible percent hints");
      t = n;
    }
    return t;
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof Qt)) throw new TypeError("Value of 'this' is not a CSSMathProduct");
    let s = "";
    r || (t ? s += "(" : s += "calc(");
    const a = Array.from(this.values).map(Pi), l = [], u = [];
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
    l.sort((h, m) => Ai(h.val, m.val));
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
}, He = class Jt extends ue {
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
}, Le = class tr extends ue {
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
}, Dt = class qe extends ue {
  _lower;
  _value;
  _upper;
  constructor(t, r, n) {
    super(), this._lower = C(t), this._value = C(r), this._upper = C(n);
    const i = this._lower.type(), o = this._value.type(), s = this._upper.type(), a = J(i, o);
    if (!a || !J(a, s)) throw new TypeError("CSSMathClamp arguments must be of compatible types");
  }
  get lower() {
    if (!(this instanceof qe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._lower;
  }
  get value() {
    if (!(this instanceof qe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._value;
  }
  get upper() {
    if (!(this instanceof qe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return this._upper;
  }
  get operator() {
    if (!(this instanceof qe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
    return "clamp";
  }
  type() {
    return J(J(this.lower.type(), this.value.type()), this.upper.type());
  }
  _serialize(t, r, n, i, o) {
    if (!(this instanceof qe)) throw new TypeError("Value of 'this' is not a CSSMathClamp");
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
}, Ri = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, Oi = class extends M {
  constructor(e, t = "unrestricted") {
    super(), this.value = e, this.type = t;
  }
  value;
  type;
}, sn = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, os = class extends M {
}, gt = class extends M {
  constructor(e) {
    super(), this.value = e;
  }
  value;
}, Tr = class extends M {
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
}, Oe = class extends M {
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
}, ss = class extends M {
}, as = class extends M {
}, ls = class extends M {
}, us = class extends M {
}, be = class extends M {
}, Tn = class extends M {
}, $i = class extends M {
}, O = class extends M {
}, X = class extends M {
}, kn = class extends M {
}, _i = class extends M {
}, cs = class {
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
function Mn(e) {
  return e === 10;
}
function Ce(e) {
  return Mn(e) || e === 9 || e === 32;
}
function Y(e) {
  return typeof e == "number" && e >= 48 && e <= 57;
}
function Zn(e) {
  return typeof e != "number" ? !1 : Y(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function fs(e) {
  return typeof e == "number" && e >= 65 && e <= 90;
}
function hs(e) {
  return typeof e == "number" && e >= 97 && e <= 122;
}
function ps(e) {
  return fs(e) || hs(e);
}
function ds(e) {
  return typeof e == "number" && e >= 128;
}
function hr(e) {
  return ps(e) || ds(e) || e === 95;
}
function Ii(e) {
  return hr(e) || Y(e) || e === 45;
}
function ys(e) {
  return typeof e != "number" ? !1 : e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function Ue(e, t) {
  return e === 92 && !Mn(t);
}
function rr(e, t, r) {
  return e === 45 ? hr(t) || t === 45 || Ue(t, r) : hr(e) ? !0 : e === 92 ? Ue(e, t) : !1;
}
function kr(e, t, r) {
  return e === 43 || e === 45 ? Y(t) || t === 46 && Y(r) : Y(e === 46 ? t : e);
}
function br(e) {
  const t = e.consume();
  if (Zn(t)) {
    const r = [t];
    for (; Zn(e.peek()[0]) && r.length < 6; ) r.push(e.consume());
    Ce(e.peek()[0]) && e.consume();
    const n = String.fromCodePoint(...r), i = parseInt(n, 16);
    return i === 0 || i > 1114111 ? 65533 : i;
  } else return typeof t > "u" ? 65533 : t;
}
function Xn(e, t) {
  let r = "";
  for (; ; ) {
    const n = e.consume();
    if (n === t) return new sn(r);
    if (typeof n > "u") return new sn(r);
    if (n === 10)
      return e.reconsume(n), new os();
    if (n === 92) {
      const i = e.peek()[0];
      typeof i > "u" || (Mn(i) ? e.consume() : r += String.fromCodePoint(br(e)));
    } else r += String.fromCodePoint(n);
  }
}
function pr(e) {
  let t = "";
  for (; ; ) {
    const r = e.consume();
    if (Ii(r)) t += String.fromCodePoint(r);
    else if (Ue(r, e.peek()[0]))
      e.reconsume(r), t += String.fromCodePoint(br(e));
    else
      return e.reconsume(r), t;
  }
}
function ms(e) {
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
  const t = ms(e), r = e.peek();
  if (rr(r[0], r[1], r[2])) {
    const n = pr(e);
    return new te(t.value, t.type, n);
  } else return e.peek()[0] === 37 ? (e.consume(), new Oe(t.value)) : new H(t.value, t.type);
}
function Mr(e) {
  for (; ; ) {
    const t = e.consume();
    if (t === 41 || typeof t > "u") return;
    Ue(t, e.peek()[0]) && (e.reconsume(t), br(e));
  }
}
function Ss(e) {
  let t = "";
  for (; Ce(e.peek()[0]); ) e.consume();
  for (; ; ) {
    const r = e.consume();
    if (r === 41) return new gt(t);
    if (typeof r > "u") return new gt(t);
    if (Ce(r)) {
      for (; Ce(e.peek()[0]); ) e.consume();
      const n = e.peek()[0];
      return n === 41 || typeof n > "u" ? (e.consume(), new gt(t)) : (Mr(e), new Tr());
    } else {
      if (r === 34 || r === 39 || r === 40 || ys(r))
        return Mr(e), new Tr();
      if (r === 92)
        if (Ue(r, e.peek()[0])) t += String.fromCodePoint(br(e));
        else
          return Mr(e), new Tr();
      else t += String.fromCodePoint(r);
    }
  }
}
function Vr(e) {
  const t = pr(e);
  if (t.toLowerCase() === "url" && e.peek()[0] === 40) {
    for (e.consume(); Ce(e.peek()[0]) && Ce(e.peek()[1]); ) e.consume();
    const r = e.peek()[0], n = e.peek()[1];
    return r === 34 || r === 39 || Ce(r) && (n === 34 || n === 39) ? new $(t) : Ss(e);
  } else return e.peek()[0] === 40 ? (e.consume(), new $(t)) : new ee(t);
}
function ws(e) {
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
      if (t === 34) return Xn(e, t);
      if (t === 35)
        if (Ii(r[0]) || Ue(r[0], r[1])) {
          let n = "unrestricted";
          return rr(r[0], r[1], r[2]) && (n = "id"), new Oi(pr(e), n);
        } else return new N(String.fromCodePoint(t));
      else return t === 39 ? Xn(e, t) : t === 40 ? new O() : t === 41 ? new X() : t === 43 ? kr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new N(String.fromCodePoint(t)) : t === 44 ? new be() : t === 45 ? kr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : r[0] === 45 && r[1] === 62 ? (e.consume(), e.consume(), new as()) : rr(r[0], r[1], r[2]) ? (e.reconsume(t), Vr(e)) : new N(String.fromCodePoint(t)) : t === 46 ? kr(r[0], r[1], r[2]) ? (e.reconsume(t), Bt(e)) : new N(String.fromCodePoint(t)) : t === 58 ? new ls() : t === 59 ? new us() : t === 60 ? r[0] === 33 && r[1] === 45 && r[2] === 45 ? (e.consume(), e.consume(), e.consume(), new ss()) : new N(String.fromCodePoint(t)) : t === 64 ? rr(r[0], r[1], r[2]) ? new Ri(pr(e)) : new N(String.fromCodePoint(t)) : t === 91 ? new Tn() : t === 92 ? Ue(r[0], r[1]) ? (e.reconsume(t), Vr(e)) : new N(String.fromCodePoint(t)) : t === 93 ? new $i() : t === 123 ? new kn() : t === 125 ? new _i() : Y(t) ? (e.reconsume(t), Bt(e)) : hr(t) ? (e.reconsume(t), Vr(e)) : new N(String.fromCodePoint(t));
    }
}
function Vt(e) {
  const t = new cs(e), r = [];
  for (; ; ) {
    const n = ws(t);
    if (typeof n > "u") return r;
    r.push(n);
  }
}
var gs = /* @__PURE__ */ new Set([
  "px",
  "deg",
  "s",
  "hz",
  "dppx",
  "number",
  "fr"
]), Vn = /* @__PURE__ */ new Set([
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
function Lr(e) {
  return gs.has(e.toLowerCase());
}
var Pr = null;
function at() {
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
function vs(e) {
  return e.replace(/-([a-z])/g, (t) => t[1].toUpperCase());
}
function G(e) {
  if (e.startsWith("--")) return !0;
  const t = at(), r = vs(e), n = r.charAt(0).toLowerCase() + r.slice(1);
  return r in t || n in t;
}
function ge(e) {
  if (e.startsWith("--")) return !1;
  const t = e.toLowerCase();
  if (t === "all") return !0;
  if (!G(t)) return !1;
  const r = at();
  return r.cssText = "", r.setProperty(t, "inherit"), r.length > 1;
}
function bs(e, t) {
  return e.reduce((r, n) => {
    const i = n[t];
    return r.has(i) ? r.get(i).push(n) : r.set(i, [n]), r;
  }, /* @__PURE__ */ new Map());
}
function Qn(e, t) {
  const r = [], n = [];
  for (const i of e) t(i) ? r.push(i) : n.push(i);
  return [r, n];
}
function Me(e, t = {}) {
  function r(n) {
    return Array.from(n).map((i) => Me(i, t));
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
      e = new He(Me(e.value, t));
      break;
    case "clamp":
      e = new Dt(Me(e.lower, t), Me(e.value, t), Me(e.upper, t));
      break;
    case "invert":
      e = new ve(Me(e.value, t));
      break;
    case "min":
      e = new ae(...r(e.values));
      break;
    case "max":
      e = new Le(...r(e.values));
  }
  if (e instanceof ae || e instanceof Le) {
    const n = Array.from(e.values);
    if (n.every((i) => i instanceof p && i.unit !== "percent" && Lr(i.unit) && i.unit === n[0].unit)) {
      const i = e.operator;
      return new p(Math[i](...n.map((o) => o.value)), n[0].unit);
    }
  }
  if (e instanceof ae || e instanceof Le) {
    const n = Array.from(e.values), [i, o] = Qn(n, (a) => a instanceof p && a.unit !== "percent"), s = Array.from(bs(i, "unit").values());
    if (s.some((a) => a.length > 0)) {
      const a = e.operator, l = s.map((u) => new p(Math[a](...u.map(({ value: c }) => c)), u[0].unit));
      e instanceof ae ? e = new ae(...l, ...o) : e = new Le(...l, ...o);
    }
    return n.length === 1 ? n[0] : e;
  }
  if (e instanceof He)
    return e.value instanceof He ? e.value.value : e;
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
            const x = En(S, m);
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
    const [i, o] = Qn(n, (s) => s instanceof p && s.unit === "number");
    if (i.length > 1 && (n = [new p(i.reduce((s, a) => s * a.value, 1), "number"), ...o]), n.length === 2) {
      let s, a;
      for (const l of n) l instanceof p && l.unit === "number" ? s = l : l instanceof j && Array.from(l.values).every((u) => u instanceof p) && (a = l);
      if (s && a) return new j(...Array.from(a.values).map((l) => new p(l.value * s.value, l.unit)));
    }
    if (n.every((s) => s instanceof p && Lr(s.unit) || s instanceof ve && s.value instanceof p && Lr(s.value.unit))) try {
      const s = new we(...n).toSum();
      if (s && s.values.length === 1) return s.values[0];
    } catch (s) {
      if (!(s instanceof TypeError)) throw s;
    }
    return new we(...n);
  }
  return e;
}
function Cs(e, t) {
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
function xs(e, t) {
  const r = rt();
  for (const o of Object.keys(r))
    o !== "percentHint" && (r[o] = (e[o] || 0) + (t[o] || 0));
  const n = e.percentHint, i = t.percentHint;
  return n && i && n !== i ? null : (r.percentHint = n || i, r);
}
function Jn(e) {
  let t = rt();
  for (const [r, n] of Object.entries(e)) {
    const i = nt(r);
    if (i === null) return null;
    const o = rt();
    for (const [a, l] of Object.entries(i)) o[a] = l * n;
    const s = xs(t, o);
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
      for (const o of t) for (const s of n) i.push([o[0] * s[0], Cs(o[1], s[1])]);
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
      let r = Jn(t[0][1]);
      if (r === null) return null;
      for (let n = 1; n < t.length; n++) {
        const i = Jn(t[n][1]);
        if (i === null) return null;
        const o = J(r, i);
        if (o === null) return null;
        r = o;
      }
    }
    return t;
  } else if (e instanceof He) {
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
function Es(e, t) {
  if (nt(t) === null) throw new DOMException("The string did not match the expected pattern.", "SyntaxError");
  const r = se(e);
  if (!r) throw new TypeError();
  if (r.length > 1) throw new TypeError("Sum has more than one item");
  const n = En(Di(r[0]), t);
  if (n === null) throw new TypeError();
  return n;
}
function Di(e) {
  const [t, r] = e, n = Object.entries(r);
  if (n.length > 1) return null;
  if (n.length === 0) return new p(t, "number");
  const i = n[0];
  return i[1] !== 1 ? null : new p(t, i[0]);
}
function Ts(e, ...t) {
  if (t && t.length) {
    for (const s of t) if (nt(s) === null) throw new DOMException(`Invalid unit: ${s}`, "SyntaxError");
    if (new Set(t).size !== t.length) throw new TypeError("Duplicate units are not allowed");
  }
  const r = se(e);
  if (!r) throw new TypeError("Failed to create sum value");
  const n = [];
  for (const s of r) {
    const a = Di(s);
    if (a === null) throw new TypeError("Failed to create CSSUnitValue from sum item");
    n.push(a);
  }
  if (!t || t.length === 0)
    return n.sort((s, a) => s.unit.localeCompare(a.unit)), new j(...n);
  const i = [], o = [...n];
  for (const s of t) {
    let a = 0;
    for (let l = o.length - 1; l >= 0; l--) {
      const u = o[l], c = En(u, s);
      c !== null && (a += c.value, o.splice(l, 1));
    }
    i.push(new p(a, s));
  }
  if (o.length > 0) throw new TypeError("Leftover units that were not asked for");
  return new j(...i);
}
var lt = class {
  constructor(e, t) {
    this.name = e, this.values = t;
  }
  name;
  values;
}, Ln = class {
  constructor(e, t) {
    this.value = e, this.associatedToken = t;
  }
  value;
  associatedToken;
};
function ks(e) {
  if (Array.isArray(e)) return e;
  if (typeof e == "string") return Vt(e);
  throw new TypeError(`Invalid input type ${typeof e}`);
}
function Ms(e, t) {
  const r = new lt(e.value, []);
  for (; ; ) {
    const n = t.shift();
    if (n instanceof X) return r;
    if (typeof n > "u") return r;
    t.unshift(n), r.values.push(Pn(t));
  }
}
function Vs(e, t) {
  let r;
  if (t instanceof kn) r = _i;
  else if (t instanceof O) r = X;
  else if (t instanceof Tn) r = $i;
  else return;
  const n = new Ln([], t);
  for (; ; ) {
    const i = e.shift();
    if (i instanceof r) return n;
    if (typeof i > "u") return n;
    e.unshift(i), n.value.push(Pn(e));
  }
}
function Pn(e) {
  const t = e.shift();
  return t instanceof kn || t instanceof Tn || t instanceof O ? Vs(e, t) : t instanceof $ ? Ms(t, e) : t;
}
function Ls(e) {
  const t = ks(e);
  for (; t[0] instanceof Z; ) t.shift();
  if (typeof t[0] > "u") return null;
  const r = Pn(t);
  for (; t[0] instanceof Z; ) t.shift();
  return typeof t[0] > "u" ? r : null;
}
function ei(e) {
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
function ct(e) {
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
function Ps(e) {
  const t = [], r = [];
  let n = null;
  for (; e.length; ) {
    const i = e.shift();
    if (i instanceof H || i instanceof te || i instanceof Oe || i instanceof lt || i instanceof Ln || i instanceof ee)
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
      for (; t.length && !(ct(t) instanceof O) && ei(ct(t)) > ei(i); ) {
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
      for (; !(ct(t) instanceof O); ) {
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
      if (!(ct(t) instanceof O)) return null;
      t.pop(), n = i;
    } else if (!(i instanceof Z))
      return null;
  }
  for (; t.length; ) {
    if (ct(t) instanceof O) return null;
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
function dt(e) {
  if (e.type === "ADDITION") return new j(...e.values.map((t) => dt(t)));
  if (e.type === "MULTIPLICATION") return new we(...e.values.map((t) => dt(t)));
  if (e.type === "NEGATE") return new He(dt(e.value));
  if (e.type === "INVERT") return new ve(dt(e.value));
  if (e instanceof Ln) return An(new lt("calc", e.value));
  if (e instanceof ee) {
    if (e.value === "e") return new p(Math.E, "number");
    if (e.value === "pi") return new p(Math.PI, "number");
    throw new DOMException("Invalid math expression", "SyntaxError");
  } else return Hi(e);
}
function As(e) {
  const t = [];
  let r = [];
  for (const n of e) n instanceof be ? (t.push(r), r = []) : r.push(n);
  return t.push(r), t;
}
function An(e) {
  if (e.name === "min" || e.name === "max" || e.name === "clamp") {
    const n = As(e.values).map((i) => {
      if (i.filter((o) => !(o instanceof Z)).length === 0) throw new DOMException("Empty argument in math function", "SyntaxError");
      return Me(An(new lt("calc", i)));
    });
    if (e.name === "min") return new ae(...n);
    if (e.name === "max") return new Le(...n);
    if (n.length !== 3) throw new DOMException("clamp() requires exactly 3 arguments", "SyntaxError");
    return new Dt(n[0], n[1], n[2]);
  }
  if (e.name !== "calc") throw new DOMException("Expected calc(), min(), max() or clamp()", "SyntaxError");
  const t = dt(Ps([...e.values]));
  let r;
  try {
    r = Me(t);
  } catch {
    throw new DOMException("Failed to simplify calculation", "SyntaxError");
  }
  return r instanceof p ? new j(r) : r;
}
function Hi(e) {
  if (e instanceof lt && [
    "calc",
    "min",
    "max",
    "clamp"
  ].includes(e.name)) return An(e);
  if (e instanceof H) return new p(e.value, "number");
  if (e instanceof Oe) return new p(e.value, "percent");
  if (e instanceof te) return new p(e.value, e.unit);
  throw new DOMException("Invalid numeric token", "SyntaxError");
}
function Rn(e) {
  const t = Ls(e);
  if (t === null) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (!(t instanceof H || t instanceof Oe || t instanceof te || t instanceof lt)) throw new DOMException("Invalid CSS numeric value", "SyntaxError");
  if (t instanceof te && nt(t.unit) === null)
    throw new DOMException("Invalid unit", "SyntaxError");
  try {
    return Hi(t);
  } catch (r) {
    throw r instanceof TypeError || r instanceof RangeError ? new DOMException(r.message, "SyntaxError") : r;
  }
}
Go({
  UnitValue: p,
  MathSum: j,
  MathProduct: we,
  MathNegate: He,
  MathInvert: ve,
  MathMin: ae,
  MathMax: Le,
  MathClamp: Dt
});
Ko({
  parse: Rn,
  to: Es,
  toSum: Ts
});
var Ee = class Fe {
  constructor() {
    if (this.constructor === Fe) throw new TypeError("CSSTransformComponent cannot be directly constructed");
  }
  get is2D() {
    throw this instanceof Fe ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  set is2D(t) {
    throw this instanceof Fe ? new TypeError("Abstract property") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toMatrix() {
    throw this instanceof Fe ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  toString() {
    throw this instanceof Fe ? new TypeError("Abstract method") : new TypeError("Value of 'this' is not a CSSTransformComponent");
  }
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
};
function et(e) {
  return typeof e == "number" ? !0 : gr(e.type());
}
var an = class re extends v {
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
}, We = class ne extends Ee {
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
    if (!(t instanceof R) || !Yn(t.type())) throw new TypeError("CSSTranslate.x must be a length or percentage");
    this._x = t;
  }
  get y() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof R) || !Yn(t.type())) throw new TypeError("CSSTranslate.y must be a length or percentage");
    this._y = t;
  }
  get z() {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ne)) throw new TypeError("Value of 'this' is not a CSSTranslate");
    if (!(t instanceof R) || !xn(t.type())) throw new TypeError("CSSTranslate.z must be a length");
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
}, Ke = class K extends Ee {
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
    if (!et(t)) throw new TypeError("CSSRotate.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!et(t)) throw new TypeError("CSSRotate.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!et(t)) throw new TypeError("CSSRotate.z must be a number");
    this._z = C(t);
  }
  get angle() {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    return this._angle;
  }
  set angle(t) {
    if (!(this instanceof K)) throw new TypeError("Value of 'this' is not a CSSRotate");
    if (!(t instanceof R) || !Re(t.type())) throw new TypeError("CSSRotate.angle must be an angle");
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
}, Ge = class ie extends Ee {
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
    if (!et(t)) throw new TypeError("CSSScale.x must be a number");
    this._x = C(t);
  }
  get y() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._y;
  }
  set y(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!et(t)) throw new TypeError("CSSScale.y must be a number");
    this._y = C(t);
  }
  get z() {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    return this._z;
  }
  set z(t) {
    if (!(this instanceof ie)) throw new TypeError("Value of 'this' is not a CSSScale");
    if (!et(t)) throw new TypeError("CSSScale.z must be a number");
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
}, Ui = class Ye extends Ee {
  _ax;
  _ay;
  constructor(t, r) {
    super(), this.ax = t, this.ay = r;
  }
  get ax() {
    if (!(this instanceof Ye)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ax;
  }
  set ax(t) {
    if (!(this instanceof Ye)) throw new TypeError("Value of 'this' is not a CSSSkew");
    if (!(t instanceof R) || !Re(t.type())) throw new TypeError("CSSSkew.ax must be an angle");
    this._ax = t;
  }
  get ay() {
    if (!(this instanceof Ye)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this._ay;
  }
  set ay(t) {
    if (!(this instanceof Ye)) throw new TypeError("Value of 'this' is not a CSSSkew");
    if (!(t instanceof R) || !Re(t.type())) throw new TypeError("CSSSkew.ay must be an angle");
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
    if (!(this instanceof Ye)) throw new TypeError("Value of 'this' is not a CSSSkew");
    return this.ay instanceof p && this.ay.value === 0 ? `skew(${this.ax.toString()})` : `skew(${this.ax.toString()}, ${this.ay.toString()})`;
  }
}, Ni = class nr extends Ee {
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
    if (!(t instanceof R) || !Re(t.type())) throw new TypeError("CSSSkewX.ax must be an angle");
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
}, zi = class ir extends Ee {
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
    if (!(t instanceof R) || !Re(t.type())) throw new TypeError("CSSSkewY.ay must be an angle");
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
}, Bi = class or extends Ee {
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
    } else if (r instanceof R) {
      if (!xn(r.type())) throw new TypeError("CSSPerspective length must be a length");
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
    if (this.length instanceof R) {
      const t = new p(0, "px");
      return `perspective(${this.length._serialize(!1, !1, t)})`;
    }
    return `perspective(${this.length.toString()})`;
  }
}, ln = class Ze extends Ee {
  _matrix;
  _is2D;
  constructor(t, r) {
    super(), this.matrix = DOMMatrix.fromMatrix(t);
    let n;
    r && typeof r == "object" && (n = r.is2D), this.is2D = typeof n == "boolean" ? n : t.is2D;
  }
  get matrix() {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._matrix;
  }
  set matrix(t) {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    if (!(t instanceof DOMMatrix)) throw new TypeError("CSSMatrixComponent.matrix must be a DOMMatrix");
    this._matrix = t;
  }
  get is2D() {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this._is2D;
  }
  set is2D(t) {
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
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
    if (!(this instanceof Ze)) throw new TypeError("Value of 'this' is not a CSSMatrixComponent");
    return this.is2D ? `matrix(${this.matrix.a}, ${this.matrix.b}, ${this.matrix.c}, ${this.matrix.d}, ${this.matrix.e}, ${this.matrix.f})` : `matrix3d(${this.matrix.m11}, ${this.matrix.m12}, ${this.matrix.m13}, ${this.matrix.m14}, ${this.matrix.m21}, ${this.matrix.m22}, ${this.matrix.m23}, ${this.matrix.m24}, ${this.matrix.m31}, ${this.matrix.m32}, ${this.matrix.m33}, ${this.matrix.m34}, ${this.matrix.m41}, ${this.matrix.m42}, ${this.matrix.m43}, ${this.matrix.m44})`;
  }
}, un = null;
function Rs(e) {
  un = e;
}
var Te = class ji extends v {
  constructor() {
    if (super(), this.constructor === ji) throw new TypeError("CSSColorValue cannot be directly constructed");
  }
  static parse(t) {
    if (arguments.length < 1) throw new TypeError(`Failed to execute 'parse' on 'CSSColorValue': 1 argument required, but only ${arguments.length} present.`);
    if (!un) throw new Error("Color parser not registered. Make sure to import the index entry point.");
    return un(t);
  }
};
function Rr(e) {
  return typeof e == "string" ? new V(e) : e instanceof V ? e : C(e);
}
function Ht(e, t, r, n, i, o = ["none"]) {
  if (e === void 0) {
    if (o.includes("undefined")) return new V("undefined");
    throw new DOMException(`${t} cannot be undefined`, "SyntaxError");
  }
  if (typeof e == "string") try {
    const s = R.parse(e);
    if (!r(s)) throw new DOMException(`${t} ${n}`, "SyntaxError");
    return s;
  } catch (s) {
    const a = e.toLowerCase();
    if (o.includes(a)) return new V(a);
    throw s instanceof DOMException && s.name === "SyntaxError" ? s : new DOMException(`Invalid string for ${t}: ${e}`, "SyntaxError");
  }
  if (e instanceof V) return e;
  if (typeof e == "number") return i(e);
  if (e instanceof R) {
    if (!r(e)) throw new DOMException(`${t} ${n}`, "SyntaxError");
    return e;
  }
  throw new DOMException(`Invalid value for ${t}`, "SyntaxError");
}
function _(e, t) {
  return Ht(e, t, (r) => wr(r.type()), "must be a percent", (r) => new p(r * 100, "percent"));
}
function Or(e, t) {
  return Ht(e, t, (r) => wr(r.type()) || gr(r.type()), "must be a number or percent", (r) => new p(r * 100, "percent"));
}
function Os(e) {
  return Ht(e, "CSSHSL.h", (t) => Re(t.type()) || gr(t.type()), "must be an angle or a number", (t) => new p(t, "deg"), ["none", "undefined"]);
}
function $s(e) {
  if (e === void 0 || typeof e == "number" || typeof e == "string" || e instanceof V) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!(e instanceof R)) throw new TypeError("CSSHWB.h must be a CSSNumericValue");
  if (!Re(e.type())) throw new DOMException("CSSHWB.h must be an angle", "SyntaxError");
  return e;
}
function dr(e, t) {
  return Ht(e, t, (r) => wr(r.type()) || gr(r.type()), "must be a number or percent", (r) => new p(r, "number"));
}
function qi(e) {
  return Ht(e, "CSSLCH.h", (t) => Re(t.type()), "must be an angle", (t) => new p(t, "deg"));
}
var sr = class fe extends Te {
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
    this._r = Or(t, "CSSRGB.r");
  }
  get g() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._g;
  }
  set g(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._g = Or(t, "CSSRGB.g");
  }
  get b() {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    return this._b;
  }
  set b(t) {
    if (!(this instanceof fe)) throw new TypeError("Value of 'this' is not a CSSRGB");
    this._b = Or(t, "CSSRGB.b");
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
}, Fi = class he extends Te {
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
    this._h = Os(t);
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
}, Wi = class pe extends Te {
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
    this._h = $s(t);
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
}, Ki = class de extends Te {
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
}, Gi = class ye extends Te {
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
    this._h = qi(t);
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
}, Yi = class me extends Te {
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
}, Zi = class Se extends Te {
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
    this._h = qi(t);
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
}, Xi = class Ie extends Te {
  _colorSpace;
  _channels;
  _alpha;
  constructor(t, r, n = 1) {
    super(), this.colorSpace = typeof t == "string" ? new V(t) : t, this._channels = r.map(Rr), this.alpha = Rr(n);
  }
  get colorSpace() {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._colorSpace;
  }
  set colorSpace(t) {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof V)) throw new TypeError("CSSColor.colorSpace must be a CSSKeywordValue");
    this._colorSpace = t;
  }
  get channels() {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._channels;
  }
  set channels(t) {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!Array.isArray(t)) throw new TypeError("CSSColor.channels must be an array");
    this._channels = t.map(Rr);
  }
  get alpha() {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    return this._alpha;
  }
  set alpha(t) {
    if (!(this instanceof Ie)) throw new TypeError("Value of 'this' is not a CSSColor");
    if (!(t instanceof R) && !(t instanceof V)) throw new TypeError("CSSColor.alpha must be a CSSNumericValue or CSSKeywordValue");
    this._alpha = t;
  }
  toString() {
    const t = this.channels.map((r) => r.toString()).join(" ");
    return `color(${this.colorSpace.toString()} ${t} / ${this.alpha.toString()})`;
  }
};
function _s(e, t) {
  if (e.toLowerCase().startsWith("--")) return !1;
  const r = at();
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
function ti(e, t) {
  const r = e.toLowerCase();
  if (!Vn.has(r) && t.length > 1) throw new TypeError(`Property ${e} is not list-valued and cannot accept multiple values`);
  if (t.length > 1) for (const l of t) {
    if (l instanceof De) throw new TypeError("Cannot mix CSSUnparsedValue with other values");
    if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot mix variable references with other values");
  }
  function n(l) {
    const u = l.unit;
    return u === "number" ? new p(1, "number") : u === "percent" ? new p(1, "percent") : Qo.has(u) ? new p(1, "px") : Jo.has(u) ? new p(1, "deg") : es.has(u) ? new p(1, "s") : ts.has(u) ? new p(1, "Hz") : rs.has(u) ? new p(1, "dpi") : u === "fr" ? new p(1, "fr") : l;
  }
  const i = [], o = [];
  for (const l of t) if (typeof l == "string")
    i.push(l), o.push(l);
  else {
    if (l._associatedProperty && l._associatedProperty !== r) throw new TypeError(`CSSStyleValue is associated with ${l._associatedProperty}, not ${e}`);
    l instanceof p ? (_s(e, l) ? i.push(`calc(${l.toString()})`) : i.push(l.toString()), o.push(n(l).toString())) : (i.push(l.toString()), o.push(l.toString()));
  }
  const s = i.join(", "), a = o.join(", ");
  if (!r.startsWith("--")) {
    const l = at();
    if (l.cssText = "", l.setProperty(e, a), l.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${s}`);
  }
  return s;
}
var cn = {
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
}, yt = {};
function Qi(e) {
  if (!cn[e]) return [e];
  let t = [];
  for (const r of cn[e]) t = t.concat(Qi(r));
  return t;
}
for (const e of Object.keys(cn)) {
  const t = Qi(e);
  for (const r of t)
    r !== e && (yt[r] || (yt[r] = []), yt[r].includes(e) || yt[r].push(e));
}
function Is(e, t) {
  if (e.getPropertyValue(t).toLowerCase().includes("var(")) return !0;
  const r = yt[t.toLowerCase()];
  if (r) {
    for (const n of r) if (e.getPropertyValue(n).toLowerCase().includes("var(")) return !0;
  }
  return !1;
}
var Ds = /* @__PURE__ */ new Set([
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius"
]), Hs = /* @__PURE__ */ new Set([
  "border-image-slice",
  "border-image-width",
  "border-image-outset",
  "border-image-repeat",
  "column-rule-width",
  "column-rule-style",
  "clip-path",
  "clip"
]), Ji = /* @__PURE__ */ new Set([
  "initial",
  "inherit",
  "unset",
  "revert",
  "revert-layer"
]);
function mt(e, t, r) {
  const n = t.toLowerCase().trim();
  if (Ji.has(n) || n.includes("var(")) return !1;
  const i = e.toLowerCase();
  return i === "filter" || i === "backdrop-filter" ? n !== "none" : i === "cursor" ? n.includes("url(") : i === "will-change" ? n !== "auto" : r && Ds.has(i) ? !0 : r && Hs.has(i);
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
    if (mt(t, n, !0)) return new v(n, U);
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
}, Xe = class B extends Lt {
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
      if (Ji.has(n.toLowerCase().trim())) return new V(n.trim());
      if (mt(t, n, !1)) return new v(n, U);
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
      for (const o of r) if (typeof o != "string" && o.constructor !== v && o.constructor !== V && o.constructor !== De) throw new TypeError(`Cannot set shorthand property ${t} with ${o.constructor.name}`);
    }
    if (r.length === 0) {
      this.delete(t);
      return;
    }
    const i = ti(t, r);
    this.style.setProperty(t, i);
    try {
      let o;
      const s = ge(n);
      if (mt(t, i, !1)) {
        const a = new v(i, U);
        s && (a._associatedProperty = n), o = [a];
      } else try {
        o = v.parseAll(t, i), s && (o = o.map((a) => {
          if (a instanceof V || a instanceof De) return a;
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
    if (!Vn.has(n)) throw new TypeError(`Property is not list-valued: ${t}`);
    if (r.length === 0) return;
    for (const l of r) {
      if (l instanceof De) throw new TypeError("Cannot append CSSUnparsedValue");
      if (typeof l == "string" && l.toLowerCase().includes("var(")) throw new TypeError("Cannot append variable reference");
    }
    if (Is(this.style, t)) throw new TypeError("Cannot append to a value containing variable references");
    const i = this.style.getPropertyValue(t), o = this._cache.get(n);
    let s = [];
    if (o && o.serialized === i) s = o.values;
    else if (i)
      if (mt(t, i, !1)) s = [new v(i, U)];
      else try {
        s = v.parseAll(t, i);
      } catch {
        s = [i];
      }
    const a = ti(t, [...s, ...r]);
    this.style.setProperty(t, a);
    try {
      let l;
      mt(t, a, !1) ? l = [new v(a, U)] : l = v.parseAll(t, a), this._cache.set(n, {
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
Xe.prototype[Symbol.iterator] = Xe.prototype.entries;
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
function fn(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!G(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (i.startsWith("--")) return hn(Vt(n));
  if (!n.toLowerCase().includes("var(")) {
    const s = at();
    s.cssText = "";
    try {
      if (s.setProperty(e, n), s.getPropertyValue(e) === "") throw new TypeError(`Invalid value for property ${e}: ${t}`);
    } catch {
      throw new TypeError(`Invalid value for property ${e}: ${t}`);
    }
  }
  try {
    return Rn(n);
  } catch {
  }
  const o = Vt(n);
  if (o.length === 0) throw new TypeError("Invalid CSS value");
  if (o.some((s) => s instanceof $ && s.value.toLowerCase() === "var")) return hn(o);
  if (e.toLowerCase() === "transform" || zs(o)) try {
    return qs(o);
  } catch {
  }
  if (r && Bs(o, n)) try {
    return to(o, n);
  } catch {
    return new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  }
  return js(o, n) ? new Ti(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : o.length === 1 && o[0] instanceof ee ? yr[o[0].value.toLowerCase()] ? new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")) : new V(o[0].value) : new v(n, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
}
function eo(e) {
  return e.map((t) => t instanceof Z ? " " : t instanceof N || t instanceof ee ? t.value : t instanceof $ ? `${t.value}(` : t instanceof H ? `${t.value}` : t instanceof Oe ? `${t.value}%` : t instanceof te ? `${t.value}${t.unit}` : t instanceof be ? "," : t instanceof O ? "(" : t instanceof X ? ")" : t instanceof gt ? `url(${t.value})` : t instanceof sn ? `"${t.value}"` : t instanceof Oi ? `#${t.value}` : t instanceof Ri ? `@${t.value}` : "").join("").trim();
}
function Us(e, t, r = !1) {
  const n = t.trim(), i = e.toLowerCase();
  if (!G(i)) throw new TypeError(`Unsupported property: ${e}`);
  if (n === "") throw new TypeError("Empty CSS text");
  if (!Vn.has(i)) return [fn(e, n, r)];
  if (!n.toLowerCase().includes("var(")) {
    const u = at();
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
  return a.length > 0 && s.push(a), s.map((u) => fn(e, eo(u), r));
}
Wo(fn, Us);
Rs(Ns);
function Ns(e) {
  const t = e.trim();
  return to(Vt(t), t);
}
function zs(e) {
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
function Bs(e, t) {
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
function js(e, t) {
  if (e.some((n) => n instanceof gt)) return !0;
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
function qs(e) {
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
    t.push(Fs(i, o));
  }
  return new an(t);
}
var Cr = (e, t) => {
  if (!e || e.length === 0) throw new SyntaxError("Missing transform argument");
  if (e.length === 1) {
    const n = t(e[0]);
    if (n) return n;
  }
  const r = eo(e);
  try {
    return Rn(r);
  } catch {
    throw new SyntaxError("Invalid transform argument");
  }
}, Be = (e) => Cr(e, (t) => {
  if (t instanceof H) {
    if (t.value === 0) return new p(0, "px");
    throw new TypeError("Expected length or percentage, got number");
  }
  return t instanceof Oe ? new p(t.value, "percent") : t instanceof te ? new p(t.value, t.unit) : null;
}), $r = (e) => Cr(e, (t) => {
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
function Fs(e, t) {
  const r = [];
  let n = [], i = 0;
  for (const o of t) o instanceof O || o instanceof $ ? (i++, n.push(o)) : o instanceof X ? (i--, n.push(o)) : o instanceof be && i === 0 ? (r.push(n), n = []) : o instanceof Z && n.length === 0 || n.push(o);
  switch (n.length > 0 && r.push(n), e) {
    case "translate":
      return new We(Be(r[0]), r[1] ? Be(r[1]) : new p(0, "px"));
    case "translate3d":
      return new We(Be(r[0]), Be(r[1]), $r(r[2]));
    case "translatex":
      return new We(Be(r[0]), new p(0, "px"));
    case "translatey":
      return new We(new p(0, "px"), Be(r[0]));
    case "translatez":
      return new We(new p(0, "px"), new p(0, "px"), $r(r[0]));
    case "rotate":
      return new Ke(ce(r[0]));
    case "rotate3d":
      return new Ke(F(r[0]), F(r[1]), F(r[2]), ce(r[3]));
    case "rotatex":
      return new Ke(1, 0, 0, ce(r[0]));
    case "rotatey":
      return new Ke(0, 1, 0, ce(r[0]));
    case "rotatez":
      return new Ke(0, 0, 1, ce(r[0]));
    case "scale":
      return new Ge(F(r[0]), r[1] ? F(r[1]) : F(r[0]));
    case "scale3d":
      return new Ge(F(r[0]), F(r[1]), F(r[2]));
    case "scalex":
      return new Ge(F(r[0]), 1);
    case "scaley":
      return new Ge(1, F(r[0]));
    case "scalez":
      return new Ge(1, 1, F(r[0]));
    case "skew":
      return new Ui(ce(r[0]), r[1] ? ce(r[1]) : new p(0, "deg"));
    case "skewx":
      return new Ni(ce(r[0]));
    case "skewy":
      return new zi(ce(r[0]));
    case "perspective":
      return new Bi(r[0] && r[0][0] instanceof ee && r[0][0].value.toLowerCase() === "none" ? new V("none") : $r(r[0]));
    case "matrix": {
      const o = r.map((s) => {
        if (s.length !== 1 || !(s[0] instanceof H)) throw new SyntaxError("Invalid matrix argument");
        return s[0].value;
      });
      return new ln(new DOMMatrix([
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
      return new ln(new DOMMatrix(o));
    }
    default:
      throw new SyntaxError(`Unknown transform function: ${e}`);
  }
}
var Ws = /* @__PURE__ */ new Set([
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
function to(e, t) {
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
    if (Ws.has(r)) return new V(r);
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
      if (c instanceof Oe) return new p(c.value, "percent");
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
      if (!(f instanceof R)) throw new DOMException("Invalid hue", "SyntaxError");
      return f;
    };
    switch (r) {
      case "rgb":
      case "rgba":
        return new sr(s(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "hsl":
      case "hsla":
        return new Fi(l(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "hwb":
        return new Wi(u(o[0]), a(o[1]), a(o[2]), a(o[3], 1));
      case "lab":
        return new Ki(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "lch":
        return new Gi(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "oklab":
        return new Yi(a(o[0]), s(o[1]), s(o[2]), a(o[3], 1));
      case "oklch":
        return new Zi(a(o[0]), a(o[1]), l(o[2]), a(o[3], 1));
      case "color": {
        const c = o[0], f = o.slice(1, 4).map(s), h = a(o[4], 1);
        return new Xi(new V(c.value), f, h);
      }
    }
  }
  throw new DOMException("Invalid color value", "SyntaxError");
}
function hn(e) {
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
      u !== -1 && (l = hn(o.slice(u + 1))), t.push(new Ei(a.value, l));
    } else
      i instanceof Z ? r += " " : i instanceof N || i instanceof ee ? r += i.value : i instanceof $ ? r += `${i.value}(` : i instanceof H ? r += `${i.value}` : i instanceof Oe ? r += `${i.value}%` : i instanceof te ? r += `${i.value}${i.unit}` : i instanceof be ? r += "," : i instanceof O ? r += "(" : i instanceof X && (r += ")"), n++;
  }
  return r !== "" && t.push(r), new De(t);
}
var Ks = Xo, pn = {};
for (const e of Ks) pn[e] = (t) => new p(t, e);
if (typeof window < "u") {
  const e = window, t = {
    CSSStyleValue: v,
    CSSKeywordValue: V,
    CSSVariableReferenceValue: Ei,
    CSSUnparsedValue: De,
    CSSImageValue: Ti,
    CSSNumericValue: R,
    CSSUnitValue: p,
    CSSMathValue: ue,
    CSSMathSum: j,
    CSSMathProduct: we,
    CSSMathNegate: He,
    CSSMathInvert: ve,
    CSSMathMin: ae,
    CSSMathMax: Le,
    CSSMathClamp: Dt,
    CSSNumericArray: nn,
    CSSTransformValue: an,
    CSSTransformComponent: Ee,
    CSSTranslate: We,
    CSSRotate: Ke,
    CSSScale: Ge,
    CSSSkew: Ui,
    CSSSkewX: Ni,
    CSSSkewY: zi,
    CSSPerspective: Bi,
    CSSMatrixComponent: ln,
    CSSColorValue: Te,
    CSSRGB: sr,
    CSSHSL: Fi,
    CSSHWB: Wi,
    CSSLab: Ki,
    CSSLCH: Gi,
    CSSOKLab: Yi,
    CSSOKLCH: Zi,
    CSSColor: Xi,
    StylePropertyMapReadOnly: Lt,
    StylePropertyMap: Xe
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
  for (const u of Object.keys(pn)) e.CSS[u] || (e.CSS[u] = pn[u]);
  Element.prototype.computedStyleMap || (Element.prototype.computedStyleMap = function() {
    if (!(this instanceof Element)) throw new TypeError("Value of 'this' is not an Element");
    return new Lt(this, window.getComputedStyle(this), /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token"));
  });
  const s = (u, c) => {
    u && Object.defineProperty(u, "attributeStyleMap", Object.getOwnPropertyDescriptor({ get attributeStyleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__attributeStyleMap;
      return h || (h = new Xe(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__attributeStyleMap = h), h;
    } }, "attributeStyleMap"));
  }, a = (u, c) => {
    u && Object.defineProperty(u, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
      const f = this;
      if (!c(f)) throw new TypeError("Value of 'this' is not of correct type");
      let h = f.__styleMap;
      return h || (h = new Xe(f.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), f.__styleMap = h), h;
    } }, "styleMap"));
  };
  typeof HTMLElement < "u" && (s(HTMLElement.prototype, (u) => u instanceof HTMLElement), a(HTMLElement.prototype, (u) => u instanceof HTMLElement)), typeof SVGElement < "u" && (s(SVGElement.prototype, (u) => u instanceof SVGElement), a(SVGElement.prototype, (u) => u instanceof SVGElement)), typeof MathMLElement < "u" && (s(MathMLElement.prototype, (u) => u instanceof MathMLElement), a(MathMLElement.prototype, (u) => u instanceof MathMLElement)), typeof CSSStyleRule < "u" && Object.defineProperty(CSSStyleRule.prototype, "styleMap", Object.getOwnPropertyDescriptor({ get styleMap() {
    if (!(this instanceof CSSStyleRule)) throw new TypeError("Value of 'this' is not a CSSStyleRule");
    let u = this.__styleMap;
    return u || (u = new Xe(this.style, /* @__PURE__ */ Symbol.for("css-typed-om-polyfill-private-token")), this.__styleMap = u), u;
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
  l(De.prototype), l(nn.prototype), l(an.prototype);
}
var T = (e, t) => globalThis[Symbol.for(e)] ??= t(), ft = T("dom.ts@blobURLMap", () => /* @__PURE__ */ new WeakMap()), $e = T("dom.ts@cacheMap", () => /* @__PURE__ */ new Map()), ht = T("dom.ts@cacheContentMap", () => /* @__PURE__ */ new Map()), qt = T("dom.ts@cacheBlobContentMap", () => /* @__PURE__ */ new WeakMap()), ri = T("dom.ts@adoptedSelectorMap", () => /* @__PURE__ */ new Map()), ni = T("dom.ts@adoptedShadowSelectorMap", () => /* @__PURE__ */ new WeakMap()), ii = T("dom.ts@adoptedLayerMap", () => /* @__PURE__ */ new Map()), Ft = T("dom.ts@adoptedShadowLayerMap", () => /* @__PURE__ */ new WeakMap()), Q = T("dom.ts@adoptedMap", () => /* @__PURE__ */ new Map()), Qe = T("dom.ts@adoptedBlobMap", () => /* @__PURE__ */ new WeakMap()), it = T("dom.ts@adoptedAppliedText", () => /* @__PURE__ */ new WeakMap()), ro = T("dom.ts@adoptedFilled", () => /* @__PURE__ */ new WeakSet()), Hl = T("dom.ts@layerCounter", () => 0), no = T("dom.ts@styleTreeHooks", () => /* @__PURE__ */ new Set()), _r = T("dom.ts@styleTreeObserved", () => /* @__PURE__ */ new WeakSet()), Gs = T("dom.ts@styleTreeRoots", () => /* @__PURE__ */ new Set()), q = T("style-lib@bakedStyle", () => /* @__PURE__ */ new WeakMap()), Ae = T("style-lib@bakedLive", () => /* @__PURE__ */ new Set()), le = T("style-lib@bakedCache", () => /* @__PURE__ */ new Map()), dn = T("style-lib@rebakeBatch", () => /* @__PURE__ */ new Set()), vt = T("style-lib@bakedFollowers", () => /* @__PURE__ */ new WeakMap()), yn = T("lur.e@adoptedStyleSheetsCache", () => /* @__PURE__ */ new WeakMap()), Ys = T("lur.e@styleCache", () => /* @__PURE__ */ new Map()), Zs = T("lur.e@styleElementCache", () => /* @__PURE__ */ new WeakMap()), Ir = T("style-lib@styleFlushPending", () => /* @__PURE__ */ new WeakSet()), oi = T("style-lib@registeredProperties", () => /* @__PURE__ */ new Set()), Dr = T("style.ts@animKeyframeRefs", () => /* @__PURE__ */ new Map()), Xs = [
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
], Qs = new Set(Xs), Js = {
  "%": "percent",
  q: "Q",
  hz: "Hz",
  khz: "kHz",
  fr: "flex"
}, io = /^(%|[a-zA-Z]+)/, oo = [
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
], ea = [
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-stretch",
  "line-height",
  "letter-spacing",
  "word-spacing"
], ta = [
  "transition-duration",
  "transition-timing-function",
  "animation-duration",
  "animation-timing-function"
], so = [
  "data-theme",
  "data-explorer-color-scheme",
  "data-color-scheme",
  "theme",
  "color-scheme"
], ra = [
  ...so,
  "style",
  "class"
], Ul = [
  "tokens",
  "colors",
  "typography",
  "motion"
], na = [
  "tokens",
  "base",
  "layout",
  "components",
  "utilities",
  "theme",
  "overrides",
  "print"
], ia = ["ux-preload", "ux-layer"], oa = [
  "rs-md-base",
  "rs-md-system",
  "rs-md-modules",
  "rs-md-user",
  "rs-md-print",
  "rs-md-user-print"
], Nl = oa, sa = /^[a-zA-Z0-9_.-]+$/, aa = /^@layer\s+([a-zA-Z0-9_.-]+)\s*\{/, zl = "DOM", si = "data-glit-host-css", ao = "ux-baked", la = ["colors", "tokens"], On = 3e4, Ut = "screen", ua = [
  "ui-window-frame",
  "ui-modal",
  "app-box",
  ".ui-modal-dialog",
  ".ui-modal-panel"
], lo = [
  ".row.c2-surface",
  ".row.c2-surface[data-kind=directory]",
  ".row.c2-surface[data-kind=file]",
  ".row.c2-surface .c.name",
  ".fm-grid-header"
], uo = [
  ".field",
  ".form-input",
  ".form-select",
  ".field-control"
], ca = [...lo, ...uo], co = /* @__PURE__ */ Symbol.for("fest.animatable"), Bl = "ux-anim", je = "--fest-t", xr = typeof CSSStyleValue < "u" && typeof CSSUnitValue < "u", fa = (e) => Js[e.toLowerCase()] ?? e.toLowerCase(), ha = (e) => e.toLowerCase() === "%" ? "percent" : e.toLowerCase(), jl = (e) => sa.test(e), pa = (e) => `@layer ${e} {}`, da = (e) => {
  let t = String(e || "").trim();
  t = t.replace(/^(@charset\s+[^;]+;\s*)+/i, "");
  for (let r = 0; r < 8; r++) {
    const n = t.replace(/^\/\*[\s\S]*?\*\/\s*/, "");
    if (n === t) break;
    t = n.trim();
  }
  return t;
}, ai = (e) => typeof CSSLayerBlockRule < "u" && e instanceof CSSLayerBlockRule, ut = () => typeof globalThis < "u" && typeof globalThis.CSSStyleSheet == "function", li = (e) => typeof e == "string" && /@import\b/i.test(e), fo = (e, t) => typeof e?.then == "function" ? e?.then?.(t) : t(e), bt = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot, ui = (e) => typeof Document < "u" && e instanceof Document, ya = (e) => typeof Element < "u" && e instanceof Element, ci = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : Array.from(e).map((t) => `\\${t.codePointAt(0).toString(16)} `).join(""), ma = 0, Sa = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `ux-${Date.now().toString(36)}-${(++ma).toString(36)}`, wa = (e) => {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" && URL.canParse(e);
  } catch {
    return !1;
  }
}, ql = async (e) => {
  const t = await crypto?.subtle?.digest("SHA-256", typeof e == "string" ? new TextEncoder().encode(e) : e instanceof ArrayBuffer ? e : await e?.arrayBuffer?.());
  return "sha256-" + btoa(String.fromCharCode.apply(null, new Uint8Array(t)));
}, fi = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t() : parseFloat(e), ga = (e, t) => {
  const r = e.split(" ");
  return new DOMPoint(fi(r[0], () => t.clientWidth), fi(r[1], () => t.clientHeight));
}, Ne = (e, t = 0) => {
  if (typeof e == "number") return e;
  if (!e) return t;
  const r = String(e).trim();
  return r.endsWith("ms") ? parseFloat(r) : r.endsWith("s") ? parseFloat(r) * 1e3 : parseFloat(r) || t;
}, ho = (e) => e === void 0 ? 1 : e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, Math.floor(e)), va = (e) => e === -1 || e === 1 / 0 ? 1 / 0 : Math.max(1, e ?? 1), Ct = (e) => e != null && typeof e == "object" && e.kind === "scroll", Pt = (e) => e != null && typeof e == "object" && e.kind === "view", At = (e) => !e || e.nodeType !== 1 ? !1 : !!(String(e.localName || "").includes("-") || e.shadowRoot || e.styles != null), po = (e) => {
  try {
    return e.cssRules.length;
  } catch {
    return null;
  }
}, Fl = (e) => {
  if (!e) return !0;
  const t = po(e);
  return t === null ? !1 : t === 0;
}, ba = (e) => e === "--base-color" || e.startsWith("--color-") || e.endsWith("-color") || e.endsWith("-fg") || e.endsWith("-bg"), Ca = (e) => {
  if (!e.isConnected) return !1;
  if (typeof e.getClientRects != "function") return !0;
  try {
    return e.getClientRects().length > 0;
  } catch {
    return !0;
  }
}, xa = (e) => Array.isArray(e) && typeof e[0] == "function", yo = (e) => {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return !0;
  for (const r of t.split(";")) {
    const n = r.trim();
    if (!n) continue;
    const i = n.indexOf(":");
    if (i < 0 || n.slice(i + 1).trim().length > 0) return !1;
  }
  return !0;
}, Ea = (e) => {
  if (e == null) return;
  const t = e.getAttribute("style");
  t != null && yo(t) && (e.style.cssText = "", e.removeAttribute("style"));
}, Ta = (e, t) => {
  if (yo(t)) {
    e.style.cssText = "", e.removeAttribute("style");
    return;
  }
  e.style.cssText = t;
}, xe = (e) => {
  if (e == null || typeof e != "object") return !1;
  try {
    const t = globalThis.CSSStyleValue;
    if (typeof t == "function" && e instanceof t) return !0;
    for (let r = e; r; r = Object.getPrototypeOf(r)) if (r?.constructor?.name === "CSSStyleValue") return !0;
  } catch {
  }
  return !1;
}, Nt = (e) => {
  if (e == null || typeof e != "object" || xe(e)) return !1;
  try {
    return "value" in e;
  } catch {
    return !1;
  }
}, hi = (e) => e == null || typeof e != "object" && typeof e != "function", Rt = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), pi = (e, t) => new RegExp(`var\\(\\s*${Rt(t)}\\s*\\)`).test(e), ka = (e) => {
  const t = io.exec(e);
  if (!t) return null;
  const r = t[0], n = r.toLowerCase();
  return Qs.has(n) ? {
    authored: r,
    normalized: n,
    length: r.length
  } : null;
}, ot = (e, t) => e?.[t] ?? globalThis?.[t], D = (e, t, r) => {
  const n = e?.CSS, i = fa(t), o = n?.[i];
  if (typeof o == "function") return o.call(n, r);
  const s = ot(e, "CSSUnitValue");
  if (typeof s != "function") throw new TypeError(`Typed OM does not support CSS unit "${t}"`);
  return new s(r, ha(t));
}, Wl = (e) => xr && e instanceof CSSStyleValue, Wt = (e) => xr && e instanceof CSSUnitValue, mr = (e, t) => {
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
}, $n = (...e) => {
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
}, Kl = () => $n(na), Gl = (e) => $n(ia, e), _n = (e, t) => {
  const r = (t || "").trim();
  return !e || !r ? "" : `@layer ${e} {
${r}
}`;
}, Hr = (e, t) => t ? `@layer ${t} { ${e} }` : e, Yl = (e, t) => {
  const r = (t || "").trim();
  return r ? /^@layer\b/.test(r) ? r : _n(e, r) : "";
}, Ma = (e, t) => {
  const r = e.match(aa);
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
}, Zl = (e, t) => {
  const r = da(e);
  return Ma(r, t) ?? r;
}, Va = (e, t = "") => `@import url("${e}") ${t && typeof t == "string" ? `layer(${t})` : ""};`, Xl = _n("ux-preload", ":host { box-sizing: border-box; }"), In = (e, t) => {
  if (!e || !t) return;
  const r = Array.from(e.cssRules || []), n = r.find((i) => ai(i) && i.name === t);
  if (n) return n;
  try {
    const i = e.insertRule(pa(t), r.length), o = e.cssRules?.[i];
    return ai(o) ? o : void 0;
  } catch {
    return;
  }
}, La = (e) => {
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
      const l = io.exec(e.slice(r)), u = l?.[0] ?? null;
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
}, Pa = class {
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
    const r = ot(this.win, e);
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
}, Aa = (e, t) => {
  try {
    const r = La(e);
    return new Pa(r, t).parse();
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
}, Ra = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style, s = e.attributeStyleMap ?? e.styleMap;
  if (!xr || !s) return mo(e, t, r, n);
  const a = e.ownerDocument?.defaultView ?? globalThis;
  let l = Cn(r) && Nt(r) ? r.value : r;
  if (l == null)
    return s.delete?.(i), o && Pe(o, i, null, n), e;
  if (xe(l)) {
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
      const c = Aa(l, a);
      if (c) try {
        return s.set(i, c), e;
      } catch {
      }
    }
    const u = xi(l);
    if (typeof u == "number" && CSS?.number && !i.startsWith("--")) {
      const c = CSS.number(u), f = s.get(i);
      return Wt(f) && f.value === c.value && f.unit === c.unit || s.set(i, c), e;
    }
    return Pe(o, i, l, n), e;
  }
  return Pe(o, i, String(l), n), e;
}, mo = (e, t, r, n = "") => {
  if (!e || !t) return e;
  const i = It(t), o = e.style;
  if (!o) return e;
  let s = Cn(r) && Nt(r) ? r.value : r;
  return typeof s == "string" && !xe(s) && (s = xi(s) ?? s), s == null ? (Pe(o, i, null, n), e) : (xe(s) || typeof s == "number", Pe(o, i, String(s), n), e);
}, Er = (e, t, r, n = "") => xr ? Ra(e, t, r, n) : mo(e, t, r, n), di = (e, t, r) => {
  const n = e?.style;
  return !t || typeof t != "string" || !e || !n || Uo(r, () => {
    zo(r) || Cn(r) || Bo(r) ? Er(e, t, r) : r == null && e.style.removeProperty(It(t));
  }), e;
}, Ql = (e, t, r) => Er(Hn(e), t, r), Oa = (e, t) => {
  const r = Hn(e);
  return Object.entries(t).forEach(([n, i]) => Er(r, n, i)), r;
}, So = (e, t, r = "", n) => {
  const i = Ba(e), o = typeof e == "string" && URL.canParse(e) ? e : i;
  return t?.[0] && (t[0].fetchPriority = "high"), t && o && typeof o == "string" && yi(t, o, r), t?.[0] && (!URL.canParse(e) || n) && t?.[0] instanceof HTMLLinkElement, fo(i, (s) => {
    t?.[0] && s && (yi(t, s, r), t?.[0].setAttribute("loaded", ""));
  })?.catch?.((s) => {
    console.warn("Failed to load style sheet:", s);
  });
}, $a = (e) => {
  const t = typeof document < "u" ? document?.createElement?.("link") : null;
  return t && (t.fetchPriority = "high"), t ? (Object.assign(t, {
    rel: "stylesheet",
    type: "text/css",
    crossOrigin: "same-origin"
  }), t.dataset.owner = "DOM", So(e, [t, "href"]), typeof document < "u" && document.head.append(t), t) : null;
}, Ve = (e, t = typeof document < "u" ? document?.head : null, r = "") => {
  const n = t?.querySelector?.("head") ?? t;
  if (typeof HTMLHeadElement < "u" && n instanceof HTMLHeadElement) return $a(e);
  const i = typeof document < "u" ? document?.createElement?.("style") : null;
  return i ? (i.dataset.owner = "DOM", So(e, [i, "innerHTML"], r), n?.prepend?.(i), i) : null;
}, Jl = (e, t, r, n = "") => Er(e, t, r, n), eu = (e) => wo(e, ""), mn = (e, t) => {
  it.set(e, t), ro.add(e);
}, tt = (e) => {
  if (!e) return null;
  const t = it.get(e);
  if (t) return t;
  for (const [r, n] of Q) if (n === e && typeof r == "string") return r;
  return null;
}, Ot = (e, t) => {
  if (!e) return !1;
  const r = t || tt(e), n = po(e);
  return n === null ? !1 : n > 0 ? (ro.add(e), r && !it.has(e) && it.set(e, r), !0) : r && Sn(e, r) ? (mn(e, r), !0) : !1;
}, Sn = (e, t) => {
  if (!e || !t) return !1;
  try {
    return e.replaceSync(t), !0;
  } catch (r) {
    const n = String(r?.message || "").toLowerCase();
    return n.includes("@import rules are not allowed") || n.includes("@import") && n.includes("not allowed") || console.warn("[DOM] Failed to apply adopted stylesheet:", r), !1;
  }
}, _a = (e) => {
  let t = Qe.get(e);
  return t || (t = new CSSStyleSheet(), Qe.set(e, t)), t;
}, wo = (e, t = null) => {
  try {
    return Ia(e, t);
  } catch (r) {
    return console.warn("[DOM] loadAsAdopted failed", r), typeof e == "string" && Ve(e, void 0, t || ""), null;
  }
}, Ia = (e, t = null) => {
  if (!ut())
    return typeof e == "string" && Ve(e, void 0, t || ""), null;
  if (typeof e == "string" && li(e))
    return Ve(e, void 0, t || ""), null;
  if (typeof e == "string" && Q?.has?.(e)) {
    const n = Q.get(e), i = it.get(n) || Hr(e, t);
    return Ot(n, i), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if ((e instanceof Blob || e instanceof File) && Qe?.has?.(e)) {
    const n = Qe.get(e);
    return Ot(n), typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(n) && document.adoptedStyleSheets.push(n), n;
  }
  if (!e) return null;
  const r = typeof e == "string" ? No(Q, e, () => new CSSStyleSheet()) : _a(e);
  if (typeof document < "u" && document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r), typeof e == "string" && !wa(e)) {
    const n = Hr(e, t);
    return Q.set(e, r), Sn(r, n) ? mn(r, n) : (Ur(r), Q.delete(e), Ve(e)), r;
  } else fo(ja(e), (n) => {
    if (Q.set(n, r), n) {
      if (li(n))
        return Ur(r), Q.delete(n), Qe.delete(e), Ve(n, void 0, t || ""), r;
      const i = Hr(n, t);
      return Sn(r, i) ? mn(r, i) : (Ur(r), Q.delete(n), Qe.delete(e), Ve(n, void 0, t || "")), r;
    }
  });
  return r;
}, go = (e, t) => {
  if (!(!e || e.nodeType === 3)) {
    if (e.nodeType === 11) {
      for (const r of e.childNodes || []) go(r, t);
      return;
    }
    if (At(e) && t.add(e), typeof e.querySelectorAll == "function")
      try {
        for (const r of e.querySelectorAll("*")) At(r) && t.add(r);
      } catch {
      }
  }
}, Da = (e, t = "tree") => {
  for (const r of e)
    if (At(r))
      for (const n of no) n(r, t);
}, vo = (e) => {
  typeof e == "function" && no.add(e);
}, tu = (e) => {
  if (!e || typeof MutationObserver > "u" || _r.has(e)) return e;
  _r.add(e), Gs.add(e);
  const t = new MutationObserver((r) => {
    const n = /* @__PURE__ */ new Set();
    for (const i of r) if (i.type === "childList") {
      for (const s of i.addedNodes) go(s, n);
      const o = i.target?.getRootNode?.();
      if (o instanceof ShadowRoot && At(o.host)) {
        const s = o.adoptedStyleSheets;
        (!s || s.length === 0) && n.add(o.host);
      }
    } else i.type === "attributes" && i.target && At(i.target) && n.add(i.target);
    Da(n, "mutation");
  });
  try {
    t.observe(e, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: [...so]
    });
  } catch {
    return _r.delete(e), e;
  }
  return e;
}, ru = () => {
  if (typeof document > "u") return;
  const e = typeof URL < "u" && typeof URL.canParse == "function";
  for (const [t, r] of Q) {
    if (!r || typeof t != "string" || e && URL.canParse(t)) continue;
    const n = it.get(r) || t;
    Ot(r, n), document.adoptedStyleSheets && !document.adoptedStyleSheets.includes(r) && document.adoptedStyleSheets.push(r);
  }
}, Ur = (e) => {
  if (!e) return !1;
  const t = typeof e == "string" ? Q.get(e) : e;
  if (!t || typeof document > "u") return !1;
  const r = document.adoptedStyleSheets, n = r.indexOf(t);
  return n !== -1 ? (r.splice(n, 1), !0) : !1;
}, nu = (e) => {
  if (e?.computedStyleMap) {
    const t = e.computedStyleMap().get("transform")?.toMatrix?.();
    if (t) return t;
  } else if (e) {
    const t = getComputedStyle(e);
    return new DOMMatrix(t?.getPropertyValue?.("transform"));
  }
  return new DOMMatrix();
}, iu = (e) => {
  const t = getComputedStyle(e)?.getPropertyValue?.("transform-origin") || "50% 50%";
  return ga(t, e);
}, St = (e, t) => {
  if ("computedStyleMap" in e) {
    const r = e?.computedStyleMap?.()?.get(t);
    return r instanceof CSSUnitValue ? r?.value || 0 : r?.toString?.();
  }
  if (e instanceof HTMLElement) {
    const r = getComputedStyle?.(e, "");
    return parseFloat(r?.getPropertyValue?.(t)?.replace?.("px", "")) || 0;
  }
  return parseFloat((e?.style ?? e).getPropertyValue?.(t)?.replace?.("px", "")) || 0;
}, ou = (e) => {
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
}, su = (e, t) => St?.(e, t), au = (e, t) => t == "inline" ? St(e, "padding-inline-start") + St(e, "padding-inline-end") : St(e, "padding-block-start") + St(e, "padding-block-end"), xt = typeof document < "u" ? document?.createElement?.("style") : null;
xt && (document.querySelector("head")?.appendChild?.(xt), xt.dataset.owner = "DOM");
var yi = (e, t, r = "") => {
  e[0][e[1]] = e[1] == "innerHTML" ? Va(t, r) : t;
}, lu = (e) => e?.map?.((t) => Oa(...t)), Ha = (e, t) => (t ||= xt?.sheet, In(t, e)), Dn = (e) => {
  if (e.id) return `#${ci(e.id)}`;
  let t = e.getAttribute("data-style-id");
  return t || (t = Sa(), e.setAttribute("data-style-id", t)), `[data-style-id="${ci(t)}"]`;
}, Ua = (e, t) => (t = t.trim(), e ? t ? t.startsWith("::") ? `${e}${t}` : `${e} ${t}` : e : t), Na = (e, t, r, n) => {
  const i = Array.from(e?.cssRules || []), o = t.trim(), s = n.trim();
  return i.findIndex((a) => {
    if (!(a instanceof CSSStyleRule)) return !1;
    const l = a.selectorText?.trim?.() ?? "";
    return l === o ? !0 : s && l.endsWith(s) ? l.slice(0, l.length - s.length).trim() === r : !1;
  });
}, Hn = (e, t, r = "ux-query", n = null) => {
  const i = bt(n) || ui(n) ? n : n?.getRootNode?.() ?? (typeof document < "u" ? document : null), o = ya(n) ? n : null;
  let s = "";
  o ? s = Dn(o) : bt(i) ? s = ":host" : ui(i) && (s = ":root");
  let a = null;
  if (bt(i) ? (a = i.querySelector("style[data-ux-query]"), !a && typeof document < "u" && (a = document.createElement("style"), a.setAttribute("data-ux-query", ""), i.appendChild(a))) : a = za(), t ||= a?.sheet, !t) return;
  if (r) return Hn(e, Ha(r, t), null, n);
  const l = Ua(s, e);
  let u = Na(t, l, s, e);
  return u === -1 && (u = t.insertRule(`${l} {}`)), t.cssRules?.[u];
};
function za() {
  return xt ?? null;
}
var Ba = (e) => {
  if (!e) return null;
  if ($e.has(e)) return $e.get(e);
  if (e instanceof Blob || e instanceof File) {
    if (ft.has(e)) return ft.get(e);
    const t = URL.createObjectURL(e);
    return ft.set(e, t), $e.set(t, t), t;
  }
  if (URL.canParse(e) || e?.trim?.()?.startsWith?.("./")) {
    const t = fetch(e?.replace?.("?url", "?raw"), {
      cache: "force-cache",
      mode: "same-origin",
      priority: "high"
    })?.then?.(async (r) => {
      const n = await r.blob(), i = URL.createObjectURL(n);
      return ft.set(n, i), $e.set(e, i), $e.set(i, i), i;
    });
    return $e.set(e, t), t;
  }
  if (typeof e == "string") {
    const t = new Blob([e], { type: "text/css" }), r = URL.createObjectURL(t);
    return ft.set(t, r), $e.set(r, r), r;
  }
  return e;
}, ja = (e) => {
  if (!e) return "";
  if (ht.has(e)) return ht.get(e) ?? "";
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
      return ht.set(e, n), n;
    });
    return ht.set(e, t), t;
  }
  return typeof e == "string" && ht.set(e, e), e;
}, uu = (e, t = "ux-query", r = null) => {
  if (!e || !ut()) return null;
  const n = bt(r) ? r : r?.getRootNode ? r.getRootNode({ composed: !0 }) : null, i = bt(n), o = i ? n.adoptedStyleSheets : typeof document < "u" ? document.adoptedStyleSheets : null;
  if (!o) return null;
  const s = `${t || ""}:${e}`;
  let a;
  if (i) {
    let c = ni.get(n);
    c || (c = /* @__PURE__ */ new Map(), ni.set(n, c)), a = c.get(s), a || (a = new CSSStyleSheet(), c.set(s, a), o.includes(a) || o.push(a));
  } else
    a = ri.get(s), a || (a = new CSSStyleSheet(), ri.set(s, a), o.includes(a) || o.push(a));
  if (t) {
    let c;
    if (i) {
      let f = Ft.get(n);
      f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), c = f.get(t);
    } else c = ii.get(t);
    if (!c && (c = In(a, t), c))
      if (i) {
        let f = Ft.get(n);
        f || (f = /* @__PURE__ */ new Map(), Ft.set(n, f)), f.set(t, c);
      } else ii.set(t, c);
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
}, mi = !1, Et = "", wn = !1, qa = (e) => {
  const t = [...e?.length ? e : la];
  return [...new Set(t.filter(Boolean))];
}, Si = (e, t, r = Ut) => `${e}\0${[...t].sort().join(",")}\0${r === !1 ? "" : r}`, $t = (e = typeof document < "u" ? document.documentElement : null, t) => {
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
}, Fa = new Set(oo), wi = (e) => e.startsWith("--") ? 2 : Fa.has(e) ? 0 : 1, Wa = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = new Set(t);
  if (n.has("colors")) for (const i of oo) Kt(r, e, i);
  if (n.has("typography")) for (const i of ea) Kt(r, e, i);
  if (n.has("motion")) for (const i of ta) Kt(r, e, i);
  if (n.has("tokens") || n.has("colors")) for (let i = 0; i < e.length; i++) {
    const o = e.item(i);
    o.startsWith("--") && (n.has("tokens") || ba(o)) && Kt(r, e, o);
  }
  return r;
}, Ka = (e, t, r = ao, n = Ut) => {
  const i = [], o = [...t].sort((l, u) => wi(l[0]) - wi(u[0]));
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
  return [$n(r), _n(r, a)].filter(Boolean).join("");
}, bo = (e) => {
  if (!e || e.nodeType !== 1) return [];
  const t = /* @__PURE__ */ new Set([e]), r = e.closest?.(ua.join(", "));
  return r instanceof HTMLElement && t.add(r), [...t];
}, Co = (e) => e ? e.classList?.contains("view-settings") || e.closest?.(".view-settings") ? uo : e.classList?.contains("view-explorer") || e.closest?.(".view-explorer") || e.querySelector?.("ui-file-manager") ? lo : [] : [], Ga = (e, t = ca, r = !0) => {
  if (!e || !t.length) return [];
  const n = Dn(e), i = r ? mr : (s, a) => {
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
}, xo = (e) => {
  const t = e.getRootNode?.();
  return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.adoptedStyleSheets ?? null : typeof document < "u" ? document.adoptedStyleSheets ?? null : null;
}, Eo = (e, t) => {
  const r = e.getRootNode?.();
  try {
    if (typeof ShadowRoot < "u" && r instanceof ShadowRoot) {
      r.adoptedStyleSheets = t;
      return;
    }
    typeof document < "u" && (document.adoptedStyleSheets = t);
  } catch {
  }
}, To = (e, t) => {
  if (t.sheet && ut()) {
    const r = xo(e);
    if (!r) return;
    if (r.includes(t.sheet)) {
      t.adopted = !0;
      return;
    }
    try {
      r.push(t.sheet), t.adopted = !0;
      return;
    } catch {
      Eo(e, [...r, t.sheet]), t.adopted = !0;
      return;
    }
  }
  t.styleEl && typeof document < "u" && (t.styleEl.isConnected || document.head?.append(t.styleEl), t.adopted = !0);
}, st = (e, t) => {
  if (t.sheet && ut()) {
    const r = xo(e);
    if (r) {
      const n = r.indexOf(t.sheet);
      if (n !== -1) try {
        r.splice(n, 1);
      } catch {
        Eo(e, r.filter((i) => i !== t.sheet));
      }
    }
  }
  t.styleEl?.remove(), t.adopted = !1;
}, ko = (e, t) => {
  if (e.cssText = t, !t) return !1;
  if (e.sheet && ut()) try {
    return e.sheet.replaceSync(t), !0;
  } catch (r) {
    return console.warn("[style-lib] bake replaceSync failed", r), !1;
  }
  return e.styleEl ? (e.styleEl.textContent = t, !0) : !1;
}, Un = (e, t) => {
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
}, Mo = (e) => {
  const t = le.get(e);
  t?.timer && clearTimeout(t.timer), le.delete(e);
}, Ya = () => {
  for (const e of le.values()) e.timer && clearTimeout(e.timer);
  le.clear();
}, Za = (e, t = On) => {
  const r = q.get(e);
  r && (r.adopted && st(e, r), Ae.delete(e), r.cssText && Un(r, t));
}, Xa = (e, t = On) => {
  const r = q.get(e);
  if (!r || !e.isConnected) return;
  const n = $t(void 0, e), i = le.get(r.cacheKey);
  if (!r.cssText && i && i.fingerprint === n && (ko(r, i.cssText), r.fingerprint = i.fingerprint), !r.cssText || r.fingerprint !== n) {
    _t(e, {
      categories: r.categories,
      cacheMs: t,
      layer: ao
    });
    return;
  }
  To(e, r), Ae.add(e);
}, wt = null, Qa = () => (wt || typeof IntersectionObserver > "u" || (wt = new IntersectionObserver((e) => {
  for (const t of e) {
    const r = t.target;
    q.has(r) && (t.isIntersecting && r.isConnected ? Xa(r) : Za(r));
  }
}, { threshold: 0 })), wt), Ja = (e, t, r, n = Ut) => {
  let i = q.get(e);
  if (i)
    return i.selector = t, i.categories = r, i.media = n, i.cacheKey = Si(t, r, n), i;
  const o = ut();
  return i = {
    sheet: o ? new CSSStyleSheet() : null,
    styleEl: o || typeof document > "u" ? null : document.createElement("style"),
    selector: t,
    categories: r,
    cssText: "",
    fingerprint: "",
    adopted: !1,
    cacheKey: Si(t, r, n),
    media: n
  }, i.styleEl && (i.styleEl.dataset.uxBaked = "", i.styleEl.dataset.owner = "style-lib"), q.set(e, i), Qa()?.observe(e), i;
}, el = () => {
  wn = !1;
  const e = [...dn];
  dn.clear();
  for (const t of e) {
    if (!t.isConnected || !q.has(t)) continue;
    const r = q.get(t);
    _t(t, r ? {
      categories: r.categories,
      selector: r.selector,
      media: r.media
    } : {});
  }
}, Vo = (e) => {
  dn.add(e), !wn && (wn = !0, scheduler?.yield?.()?.then?.(el));
}, Nr = (e = "theme") => {
  const t = $t();
  if (!(e !== "force" && t === Et && Et)) {
    Et = t, Ya();
    for (const r of [...Ae]) {
      const n = q.get(r);
      if (!n) {
        Ae.delete(r);
        continue;
      }
      st(r, n), n.cssText = "", n.fingerprint = "", Vo(r);
    }
  }
}, tl = () => {
  if (!(mi || typeof document > "u")) {
    mi = !0, Et = $t(), vo((e) => {
      if ($t() !== Et) {
        Nr("style-tree");
        return;
      }
      e instanceof HTMLElement && q.has(e) && Vo(e);
    });
    try {
      new MutationObserver(() => Nr("theme-attr")).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: [...ra]
      });
    } catch {
    }
    try {
      matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener?.("change", () => Nr("color-scheme"));
    } catch {
    }
  }
}, _t = (e, t = {}) => {
  if (!e || e.nodeType !== 1 || typeof getComputedStyle != "function") return null;
  tl();
  const r = qa(t.categories), n = t.layer || "ux-baked", i = t.cacheMs ?? 3e4, o = t.media === void 0 ? Ut : t.media, s = t.selector?.trim() || Dn(e), a = $t(void 0, e), l = Ja(e, s, r, o);
  l.fingerprint = a;
  const u = le.get(l.cacheKey);
  let c = "";
  if (u && u.fingerprint === a && u.cssText) c = u.cssText;
  else {
    const f = getComputedStyle(e);
    c = Ka(s, Wa(f, r), n, o);
  }
  return c ? (ko(l, c), Un(l, i), Ca(e) ? (To(e, l), Ae.add(e)) : (st(e, l), Ae.delete(e)), l) : (st(e, l), Ae.delete(e), l);
}, gn = (e, t = !0) => {
  if (!e) return;
  const r = q.get(e);
  r && (st(e, r), Ae.delete(e), wt?.unobserve(e), t && r.cssText ? Un(r, On) : Mo(r.cacheKey), q.delete(e));
}, cu = (e, t) => {
  if (!e) return null;
  const r = q.get(e);
  return r && (st(e, r), r.cssText = "", Mo(r.cacheKey)), _t(e, t ?? (r ? {
    categories: r.categories,
    selector: r.selector,
    media: r.media
  } : {}));
}, fu = (e) => e ? q.get(e) : void 0, rl = (e, t = {}) => {
  const r = {
    media: Ut,
    pierceShadow: t.pierceShadow !== !1,
    ...t
  }, n = bo(e), i = Ga(e, r.also ?? Co(e), r.pierceShadow !== !1), o = [], s = /* @__PURE__ */ new Set();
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
    const a = vt.get(e);
    if (a)
      for (const l of a) !s.has(l) && !n.includes(l) && gn(l, !0);
    s.size ? vt.set(e, s) : vt.delete(e);
  }
  return o;
}, hu = (e, t = !0) => {
  if (!e) return;
  const r = vt.get(e);
  vt.delete(e);
  for (const n of bo(e)) gn(n, t);
  if (r) for (const n of r) gn(n, t);
}, pu = (e, t) => {
  const r = (n = !0) => {
    if (rl(e, t), !n || !e) return;
    const i = t?.also ?? Co(e), o = t?.pierceShadow !== !1;
    i.length && i.some((s) => !(o ? mr(e, s) : e.querySelector(s))) && typeof requestAnimationFrame == "function" && requestAnimationFrame(() => r(!1));
  };
  if (!e || typeof requestAnimationFrame != "function") {
    r(!1);
    return;
  }
  requestAnimationFrame(() => r(!0));
}, Nn = (e) => {
  const t = e?.shadowRoot;
  if (!t) return;
  const r = yn.get(e) || [];
  for (const n of r) Ot(n);
  try {
    const n = t.adoptedStyleSheets || [];
    t.adoptedStyleSheets = [...r.filter((i) => !n.includes(i)), .../* @__PURE__ */ new Set([...n])];
  } catch {
  }
}, zr = (e, t) => {
  let r = yn.get(e);
  r || yn.set(e, r = []), t && r.indexOf(t) < 0 && r.push(t), Ot(t), Nn(e);
}, Tt = (e, t) => {
  const r = e?.shadowRoot;
  if (!r || !t) return null;
  let n = r.querySelector?.(`style[${si}]`);
  return n ? n.textContent !== t && (n.textContent = t) : (n = Ve(t, r, ""), n && n.setAttribute(si, "")), n;
}, du = (e = typeof document < "u" ? document : null) => {
  if (!e) return;
  const t = (n) => {
    n?.shadowRoot && (Tt(n, Lo(n)), Nn(n));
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
}, Lo = (e) => {
  const t = e?.styles;
  if (typeof t == "string") return t;
  if (typeof t == "function") try {
    const r = t.call(e);
    return typeof r == "string" ? r : tt(r);
  } catch {
    return null;
  }
  return tt(t);
}, nl = (e) => {
  e && (e.styles != null && Po(e, e.styles), Nn(e), Tt(e, Lo(e)));
}, Br = [], jr = !1, il = (e) => {
  !e || !(e instanceof Element) || Ir.has(e) || (Ir.add(e), Br.push(e), !jr && (jr = !0, scheduler?.yield?.()?.then?.(() => {
    jr = !1;
    const t = Br;
    Br = [];
    for (const r of t)
      Ir.delete(r), r.isConnected && nl(r);
  })));
};
vo((e) => il(e));
var Po = (e, t) => {
  if (!t) return null;
  let r = t;
  if (typeof t == "function") try {
    const a = new WeakRef(e);
    r = t.call(e, a);
  } catch (a) {
    return console.warn("Error calling styles function:", a), null;
  }
  if (r && typeof CSSStyleSheet < "u" && r instanceof CSSStyleSheet)
    return zr(e, r), Tt(e, tt(r));
  if (r instanceof Promise)
    return r.then((a) => {
      a instanceof CSSStyleSheet ? zr(e, a) : a != null && Po(e, a);
    }).catch((a) => {
      console.warn("Error loading adopted stylesheet:", a);
    }), null;
  if (typeof r == "string" || r instanceof Blob || r instanceof File) {
    const a = wo(r, "");
    if (a) {
      const l = (u) => {
        zr(e, u);
      };
      return a instanceof Promise ? (a.then((u) => {
        l(u), Tt(e, typeof r == "string" ? r : tt(u));
      }).catch((u) => {
        console.warn("Error loading adopted stylesheet:", u);
      }), null) : (l(a), Tt(e, typeof r == "string" ? r : tt(a)));
    }
  }
  const n = typeof t == "function" || typeof t == "object" ? Zs : Ys, i = n.get(t);
  let o = i?.styleElement, s = i?.vars;
  if (!i) {
    let a = "", l = [];
    typeof r == "string" ? a = r || "" : typeof r == "object" && r != null && (r instanceof HTMLStyleElement ? o = r : (a = typeof r.css == "string" ? r.css : typeof r == "string" ? r : String(r), l = r?.props ?? l, s = r?.vars ?? s)), !o && a && (o = Ve(a, e, "ux-layer")), n.set(t, {
      css: a,
      props: l,
      vars: s,
      styleElement: o
    });
  }
  return o;
}, ol = (e) => !!e && typeof e == "object" && "ref" in e && typeof e?.unbind == "function", vn = (e, t, r, n) => {
  const i = ol(r) ? r : null;
  i && (i.bind?.(), r = i.ref), n?.(e, t, r);
  const o = Wn(e), s = Wn(r), a = qo?.([r, "value"], (u) => {
    const c = Fn(o), f = Fn(s), h = qn(f) ?? qn(u);
    n?.(c, t, h);
  }), l = () => {
    i?.unbind?.(), a?.();
  };
  return jo(r, Symbol.dispose, l), l;
}, sl = 0, yu = (e = {}) => ({
  kind: "scroll",
  ...e
}), mu = (e = {}) => ({
  kind: "view",
  ...e
}), al = class {
  [co] = !0;
  id = sl++;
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
    if (Ct(t)) {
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
    const s = Ct(n) ? n.source === "nearest" || n.source == null ? this.#a(e) : this.#s(n.source, e) : this.#a(e);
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
      duration: Ne(e.duration, 300),
      delay: Ne(e.delay, 0),
      endDelay: e.endDelay ?? 0,
      iterations: va(e.iterations),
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
    if (Ct(n) || Pt(n)) i = this.#h(e, r, t, n);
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
}, Su = (e, t) => new al(e, t), ll = (e) => e != null && typeof e == "object" && e[co] === !0, ul = 0, kt = (e) => {
  const t = e.value?.value, r = typeof t == "number" ? t : Number(t);
  if (!Number.isFinite(r)) throw new TypeError(`Reactive CSS value "${String(t)}" is not finite`);
  return r;
}, cl = (e) => {
  const t = Number(e?.value);
  return Number.isFinite(t) ? t : 0;
}, gi = (e, t) => {
  let r = e;
  for (const n of t) r = r.replace(new RegExp(`var\\(\\s*${Rt(n.marker)}\\s*\\)`, "g"), String(n.value));
  return r;
}, qr = (e, t) => {
  const r = Rt(t);
  return new RegExp(`^var\\(\\s*${r}\\s*\\)$`).test(e.trim());
}, vi = (e, t) => {
  let r = e;
  return r != null && typeof r == "object" && "value" in r && !(r instanceof Element) && (r = r.value), r == null || r === "" ? t ? `0${t}` : "0" : t != null && typeof r == "number" ? `${r}${t}` : String(r);
}, Fr = (e, t, r) => {
  if (!r) return !1;
  const n = Rt(t), i = Rt(r);
  return new RegExp(`^calc\\(\\s*var\\(\\s*${n}\\s*\\)\\s*\\*\\s*1${i}\\s*\\)$`, "i").test(e.trim());
}, fl = (e, t, r, n) => {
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
}, Ao = (e) => {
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
}, Ro = class {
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
    const r = ot(this.win, e);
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
}, hl = (e, t, r, n) => {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of r) i.set(s.marker, s);
  for (const s of n) o.set(s.marker, s);
  return new Ro(Ao(e), t, i, o).parse();
}, pl = (e) => e.trim().toLowerCase() === "transform", dl = (e, t, r, n) => {
  const i = Ao(e), o = [], s = [], a = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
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
    const b = new Ro(E, t, a, l).parse();
    return o.push(...b.leaves), b.root;
  }, S = () => {
    const g = [];
    if (w("("), !(h()?.kind === "symbol" && h()?.value === ")"))
      for (g.push(y()); h()?.kind === "symbol" && h()?.value === ","; )
        m(), g.push(y());
    return w(")"), g;
  }, x = (g, d) => {
    const E = (b) => {
      const z = ot(t, b);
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
  const I = ot(t, "CSSTransformValue");
  if (typeof I != "function") throw new TypeError("CSSTransformValue is not supported");
  return {
    root: new I(s),
    leaves: o
  };
}, bi = (e, t, r, n, i) => pl(e) ? dl(t, r, n, i) : hl(t, r, n, i), Wr = (e, t) => {
  for (const r of t) {
    const n = e.get(r.slot.marker);
    n ? n.push(r) : e.set(r.slot.marker, [r]);
  }
}, Kr = (e, t, r) => e.map((n) => ({
  slot: n.slot,
  value: n.value,
  property: t,
  root: r
})), yl = (e, t, r, n, i, o) => {
  const s = e.ownerDocument.createElement("span");
  s.style.cssText = t, Ta(e, "");
  const a = e, l = a.attributeStyleMap ?? a.styleMap, u = e.ownerDocument.defaultView ?? globalThis, c = u?.CSSStyleValue ?? globalThis.CSSStyleValue, f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), m = [], w = /* @__PURE__ */ new Set();
  for (const y of o) {
    let S = null;
    for (let x = 0; x < s.style.length; x++) {
      const I = s.style.item(x), g = s.style.getPropertyValue(I);
      if (qr(g, y.marker)) {
        S = {
          mode: "property",
          target: I
        }, e.style.setProperty(I, vi(y.value.value)), w.add(I);
        break;
      }
      if (Fr(g, y.marker, y.multipliedByUnit)) {
        S = {
          mode: "property",
          target: I,
          unit: y.multipliedByUnit
        }, e.style.setProperty(I, vi(y.value.value, y.multipliedByUnit)), w.add(I);
        break;
      }
    }
    if (!S) {
      const x = Number(y.value.value) || 0;
      wl(u, y.marker, x), e.style.setProperty(y.marker, String(x)), S = {
        mode: "custom-property",
        target: y.marker
      };
    }
    m.push(y.value.attach(e, S));
  }
  for (let y = 0; y < s.style.length; y++) {
    const S = s.style.item(y);
    if (w.has(S)) continue;
    const x = s.style.getPropertyValue(S), I = s.style.getPropertyPriority(S), g = r.filter((k) => pi(x, k.marker)), d = n.filter((k) => pi(x, k.marker));
    if (g.length === 0 && d.length === 0) {
      e.style.setProperty(S, x, I);
      continue;
    }
    const E = l?.set && !I && !S.startsWith("--");
    let b = !1;
    if (E && d.length > 0) try {
      const k = d.length === 1 && g.length === 0 ? d[0] : null;
      if (k && Fr(x, k.marker, k.multipliedByUnit)) {
        const A = D(u, k.multipliedByUnit, kt(k));
        l.set(S, A), Wr(f, Kr([{
          slot: k,
          value: A
        }], S, A)), b = !0;
      } else if (k && qr(x, k.marker)) {
        const A = D(u, "number", kt(k));
        l.set(S, A), Wr(f, Kr([{
          slot: k,
          value: A
        }], S, A)), b = !0;
      } else {
        const A = bi(S, x, u, d, g);
        l.set(S, A.root), Wr(f, Kr(A.leaves, S, A.root)), b = !0;
      }
    } catch {
    }
    if (b) continue;
    if (E && d.length === 0 && g.length > 0) try {
      const k = g.length === 1 ? g[0] : null;
      if (k && qr(x, k.marker))
        l.set(S, k.value), b = !0;
      else if (k && Fr(x, k.marker, k.multipliedByUnit)) {
        const A = ot(u, "CSSMathProduct");
        if (typeof A != "function") throw new TypeError("CSSMathProduct is not supported");
        const Ho = new A(k.value, D(u, k.multipliedByUnit, 1));
        l.set(S, Ho), b = !0;
      } else {
        try {
          const A = bi(S, x, u, [], g);
          l.set(S, A.root);
        } catch {
          const A = gi(x, g);
          fl(l, c, S, A);
        }
        b = !0;
      }
    } catch {
    }
    if (b) continue;
    const z = gi(x, g);
    e.style.setProperty(S, z, I);
    for (const k of d) h.add(k.marker);
  }
  for (const y of n) {
    const S = f.get(y.marker) ?? [], x = h.has(y.marker);
    if (S.length === 0 && !x) continue;
    const I = vn(e, y.marker, y.value, function(...g) {
      if (S.length > 0) try {
        const d = kt(y), E = /* @__PURE__ */ new Map();
        for (const b of S)
          b.value.value = d, E.set(b.property, b.root);
        if (l?.set) for (const [b, z] of E) l.set(b, z);
      } catch {
      }
      x && di.apply(this, g);
    });
    m.push(I);
  }
  for (const y of h) {
    if (n.some((x) => x.marker === y)) continue;
    const S = i.get(y);
    S != null && m.push(vn(e, y, S, di));
  }
  return Ea(e), () => {
    for (const y of m) y?.();
  };
}, pt = (e) => {
  const [t, r, n] = e, i = document.createElement("div");
  return t(i), i.style.cssText;
}, bn = (e, ...t) => {
  const r = ul++, n = [], i = /* @__PURE__ */ new Map(), o = [], s = [], a = [], l = [], u = new Array(e.length).fill(0);
  for (let f = 0; f < e.length; f++) {
    if (a.push(e[f].slice(u[f])), f >= t.length) continue;
    const h = t[f], m = e[f + 1] ?? "", w = ka(m);
    if (xe(h)) {
      const y = `--fest-typed-${r}-${o.length}`;
      o.push({
        marker: y,
        value: h,
        multipliedByUnit: w?.normalized
      }), w ? (a.push(`calc(var(${y}) * 1${w.authored})`), u[f + 1] += w.length) : a.push(`var(${y})`);
      continue;
    }
    if (ll(h)) {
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
      const S = cl(h);
      n.push(`@property ${y} { syntax: "<number>"; initial-value: ${S}; inherits: true; };`), i.set(y, h);
      continue;
    }
    typeof h != "object" && typeof h != "function" && h != null && String(h).trim() !== "" && a.push(String(h));
  }
  const c = [
    (f) => yl(f, a.join(""), o, s, i, l),
    n,
    i
  ];
  return c[Symbol.toStringTag] = () => pt(c), c[Symbol.toPrimitive] = (f) => f === "string" ? pt(c) : c[0], c.toString = () => pt(c), c.valueOf = () => pt(c), Object.defineProperty(c, "cssText", {
    get: () => pt(c),
    set: (f) => {
      console.log("set cssText", f);
      const [h, m, w] = c, y = document.createElement("div");
      h(y), y.style.cssText = f;
    },
    configurable: !0,
    enumerable: !0
  }), c;
}, wu = (e, ...t) => bn(e, ...t), ml = (e, t) => {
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
}, Sl = (e, t) => {
  let r = e[0] ?? "";
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    i != null && (r += String(i)), r += e[n + 1] ?? "";
  }
  return r;
}, gu = (e, t) => {
  const r = ml(e, t);
  if (!r) return null;
  const { strings: n, values: i } = r;
  return i.length === 1 && (n[0] ?? "").trim() === "" && (n[1] ?? "").trim() === "" && !hi(i[0]) && !xe(i[0]) ? xa(i[0]) ? {
    kind: "template",
    binding: i[0]
  } : {
    kind: "direct",
    value: i[0]
  } : i.some((o) => Nt(o) || xe(o)) ? {
    kind: "template",
    binding: bn(n, ...i)
  } : i.every(hi) ? {
    kind: "static",
    cssText: Sl(n, i)
  } : {
    kind: "template",
    binding: bn(n, ...i)
  };
}, vu = (e, t) => {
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
}, wl = (e, t, r) => {
  if (!oi.has(t)) {
    oi.add(t);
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
}, zn = (e, t) => {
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
}, gl = (e, t) => {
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
}, Bn = (e) => {
  const t = [], r = [];
  let n = !1;
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    Nt(o) ? (n = !0, r.push(i), t.push(o.value)) : (xe(o), t.push(o));
  }
  return {
    resolved: t,
    hasReactive: n,
    reactiveIndices: r
  };
}, Sr = (e, t) => {
  const r = e?.offsets, n = zn(e, t);
  if (n.length === 0) throw new Error("No animatable properties found in A template");
  const i = Math.max(...n.map((a) => a.values.length)), o = (r?.length > 1 ? r : null) || Array.from({ length: i }, (a, l) => l / (i - 1)), s = [];
  for (let a = 0; a < i; a++) {
    const l = { offset: o[a] ?? a / (i - 1) };
    for (const u of n) {
      const { resolved: c } = Bn(u.values), f = It(u.property);
      let h = c[Math.min(a, c.length - 1)];
      xe(h) && (h = String(h)), l[f] = h;
    }
    s.push(l);
  }
  return s;
}, jn = (e) => {
  const t = Ne(e.duration ?? 300), r = Ne(e.delay ?? 0), n = ho(e.iterationCount);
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
}, vl = (e, t) => {
  const r = zn(t), n = [], i = Sr(t), o = jn(t), s = e.animate(i, o);
  for (const l of r) {
    const { hasReactive: u, reactiveIndices: c } = Bn(l.values);
    if (u)
      for (const f of c) {
        const h = l.values[f], m = vn(e, `--anim-${l.property}-${f}`, h, () => {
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
}, bu = (e, ...t) => gl(e, t), ze = (e, t, r) => {
  const n = e != null && typeof e.animate == "function";
  if (!(typeof Element < "u" && e instanceof Element) && !n) throw new TypeError("doAnimation requires an Element");
  if (zn(t, r).some((l) => {
    const { hasReactive: u } = Bn(l.values);
    return u;
  })) return vl(e, t);
  const i = Sr(t, r), o = jn(t), s = e.animate(i, o);
  return {
    animation: s,
    cleanup: () => {
      s.cancel();
    }
  };
}, bl = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = t.properties;
  if (n == null || typeof n == "string" || Array.isArray(n)) return ze(e, t);
  for (const [i, o] of Object.entries(n)) {
    if (!Array.isArray(o)) throw new TypeError(`animate() expects arrays of values, got ${typeof o} for ${i}`);
    r.set(i, {
      property: i,
      values: o
    });
  }
  return ze(e, { ...t }, r);
}, Cu = (e) => (t) => ze(t, e), xu = async (e, t) => {
  for (const r of t) {
    const { animation: n } = ze(e, r);
    await n.finished;
  }
}, Eu = (e, t) => {
  const r = t.map((i) => ze(e, i)), n = () => {
    r.forEach((i) => i.cleanup());
  };
  return {
    animations: r.map((i) => i.animation),
    cleanup: n
  };
}, Tu = (e, t, r = 100) => e.map((n, i) => {
  const o = Ne(t?.delay ?? 0) + i * r;
  return ze(n, {
    ...t,
    delay: o
  });
}), Cl = (e) => e != null && typeof e == "object" && !Ct(e) && !Pt(e) && "value" in e, xl = (e) => {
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
}, El = (e) => {
  if (e == null) return "";
  const t = typeof Element < "u" && e instanceof Element;
  return typeof e == "object" && "value" in e && !t ? String(e.value ?? "") : String(e);
}, Oo = (e) => {
  const t = xl(e), r = Math.max(2, ...t.map((l) => l.values.length)), n = e.offsets ?? Array.from({ length: r }, (l, u) => u / (r - 1)), i = [];
  for (let l = 0; l < r; l++) {
    const u = [];
    for (const f of t) {
      const h = f.values[Math.min(l, f.values.length - 1)];
      u.push(`${It(f.property)}: ${El(h)}`);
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
}, Tl = (e, t) => {
  const r = t.trigger ?? "mount";
  if (Cl(r)) throw new TypeError("reactive { value } trigger is not valid on the CSS path");
  const n = Oo(t), i = `${Ne(t.duration, 300)}ms`, o = `${Ne(t.delay, 0)}ms`, s = ho(t.iterationCount), a = {
    "animation-name": n.name,
    "animation-duration": i,
    "animation-delay": o,
    "animation-iteration-count": s === "Infinity" || s === 1 / 0 ? "infinite" : String(s),
    "animation-direction": t.direction ?? "normal",
    "animation-fill-mode": t.fillMode ?? "none",
    "animation-timing-function": typeof t.easing == "string" ? t.easing : "linear"
  };
  if (r === "hover")
    return t.reverseOnExit && (a["animation-trigger"] = `${je} play-backwards`), {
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
    return a["event-trigger"] = `${je} click`, a["animation-trigger"] = `${je} play`, {
      selector: e,
      properties: a
    };
  if (r === "visible")
    return a["timeline-trigger"] = `${je} view contain`, a["animation-trigger"] = `${je} play`, {
      selector: e,
      properties: a
    };
  if (Ct(r) || Pt(r)) {
    const l = Pt(r) ? "view" : "scroll";
    return a["timeline-trigger"] = `${je} ${l}`, r.rangeStart && (a["animation-range-start"] = r.rangeStart), r.rangeEnd && (a["animation-range-end"] = r.rangeEnd), {
      selector: e,
      properties: a
    };
  }
  return {
    selector: e,
    properties: a
  };
}, $o = (e, t) => {
  if (typeof Element < "u" && e instanceof Element) throw new TypeError("bindCssAnimation does not accept Element");
  if (typeof CSSStyleDeclaration < "u" && e instanceof CSSStyleDeclaration) {
    const r = e.parentRule;
    if (!r) throw new TypeError("CSSStyleDeclaration has no parentRule");
    return $o(r, t);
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
}, kl = (e) => Object.entries(e).map(([t, r]) => `${t}: ${r};`).join(" "), ku = (e, t) => {
  const r = Oo(t);
  let n, i;
  if (e && typeof e.insertRule == "function" && e.cssRules && t.selector)
    n = e, i = t.selector;
  else {
    const w = $o(e, t);
    n = w.sheet, i = w.selector;
  }
  const o = Tl(i, t), s = In(n, "ux-anim") ?? n, a = s.insertRule ? s : n;
  let l = Dr.get(r.fingerprint);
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
    }, Dr.set(r.fingerprint, l);
  }
  l.hostCounts ??= /* @__PURE__ */ new Map(), l.count += 1, l.hosts.add(a), l.hostCounts.set(a, (l.hostCounts.get(a) ?? 0) + 1);
  const u = `${o.selector} { ${kl(o.properties)} }`, c = a.insertRule(u, a.cssRules?.length ?? 0), f = a.cssRules?.[c], h = (w) => {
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
      Dr.delete(r.fingerprint);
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
var Ml = (e) => !!e && (e.properties != null || e.keyframes != null), _o = (e) => e?.hasAttribute?.("data-instant") || typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Ci = (e, t) => e?.dispatchEvent?.(new CustomEvent(t, {
  detail: {},
  bubbles: !0,
  cancelable: !0
})) !== !1, Vl = async (e) => {
  if (_o(e)) return;
  await new Promise((r) => {
    (globalThis.requestAnimationFrame ?? ((n) => setTimeout(() => n(0), 0)))(() => r());
  });
  const t = typeof e?.getAnimations == "function" ? e.getAnimations() : [];
  await Promise.all(t.filter((r) => r.playState === "running" || r.playState === "pending").map((r) => r.finished?.catch?.(() => {
  }) ?? Promise.resolve()));
}, Ll = (e) => !!e && typeof e == "object" && !Array.isArray(e), Gt = /* @__PURE__ */ new WeakMap(), Pl = (e, t) => {
  try {
    return (Ll(t.properties) ? bl(e, t) : ze(e, t))?.animation ?? null;
  } catch (r) {
    const n = r instanceof Error ? r.message : String(r);
    if (!(r instanceof TypeError && /Element/i.test(n)) || typeof e.animate != "function") throw r;
    return e.animate(Sr(t), jn(t));
  }
}, Io = async (e, t, r, n, i) => {
  if (typeof Element < "u" && !(e instanceof Element) && typeof e?.animate != "function") throw new TypeError("appear/disappear require an Element");
  if (!Ci(e, n)) return !1;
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
    return Ml(t) && !_o(e) && typeof e.animate == "function" && (u = Pl(e, t), u?.finished && await Promise.race([Promise.resolve(u.finished).catch(() => {
    }), l])), s || (await Promise.race([Vl(e), l]), s) ? !1 : (Ci(e, i), !0);
  } finally {
    Gt.get(e) === c && Gt.delete(e);
  }
}, Do = /* @__PURE__ */ new WeakMap(), Al = (e) => {
  Do.set(e, {
    inert: e.inert,
    ariaHidden: e.getAttribute("aria-hidden") || e.ariaHidden
  });
}, Rl = (e) => {
  const t = Do.get(e);
  t && (e.inert = t.inert, e.setAttribute("aria-hidden", e.ariaHidden = t.ariaHidden));
}, Ol = (e, t) => Io(e, t, "show", "u2-before-show", "u2-appear")?.finally?.(() => Rl(e)), $l = (e, t) => (Al(e), e.inert = !0, e.setAttribute("aria-hidden", "true"), Io(e, t, "hide", "u2-before-hide", "u2-hidden")), Mu = {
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
}, Vu = {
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
}, Lu = async (e = typeof document < "u" ? document.body : null, t) => {
  e && Fo(e, "*", "data-hidden", (r) => {
    if (r.attributeName !== "data-hidden") return;
    const n = r.target;
    if (n.getAttribute("data-hidden") === r.oldValue) return;
    const i = n.getAttribute("data-hidden") != null, o = i ? t?.disappear : t?.appear;
    Promise.resolve(i ? $l(n, o) : Ol(n, o)).catch(console.warn);
  });
};
export {
  bu as A,
  co as ANIMATABLE_BRAND,
  Bl as ANIM_LAYER,
  je as ANIM_TRIGGER_NAME,
  al as AnimatableValue,
  Ul as BAKE_CATEGORIES,
  ao as BAKE_LAYER,
  ca as BAKE_SCREEN_ALSO,
  lo as BAKE_SCREEN_ALSO_EXPLORER,
  uo as BAKE_SCREEN_ALSO_SETTINGS,
  ua as BAKE_SCREEN_CHROME,
  Ut as BAKE_SCREEN_MEDIA,
  oo as CSS_COLOR_PROPERTIES,
  Qs as CSS_DIMENSION_UNITS,
  Xs as CSS_DIMENSION_UNITS_LIST,
  ta as CSS_MOTION_PROPERTIES,
  ea as CSS_TYPOGRAPHY_PROPERTIES,
  Js as CSS_UNIT_FACTORY_ALIASES,
  io as CSS_UNIT_TOKEN_RE,
  On as DEFAULT_CACHE_MS,
  la as DEFAULT_CATEGORIES,
  si as HOST_CSS_FALLBACK,
  sa as LAYER_NAME,
  aa as LAYER_OPEN,
  zl as OWNER,
  bn as S,
  so as STYLE_THEME_ATTRS,
  ra as STYLE_THEME_OBSERVE_ATTRS,
  ia as UX_HOST_LAYERS,
  Xl as UX_PRELOAD_HOST_CSS,
  na as VEELA_CASCADE_LAYERS,
  Nl as VIEWER_CSS_LAYER_ORDER,
  oa as VIEWER_RUNTIME_LAYERS,
  zr as addAdoptedSheetToElement,
  it as adoptedAppliedText,
  Qe as adoptedBlobMap,
  ro as adoptedFilled,
  ii as adoptedLayerMap,
  Q as adoptedMap,
  ri as adoptedSelectorMap,
  Ft as adoptedShadowLayerMap,
  ni as adoptedShadowSelectorMap,
  yn as adoptedStyleSheetsCache,
  Dr as animKeyframeRefs,
  Su as animatable,
  bl as animate,
  Ol as appear,
  Ta as applyNormalizedInlineStyle,
  Co as bakeAlsoQueriesFor,
  _t as bakeComputedStyle,
  rl as bakeScreenColors,
  $t as bakeThemeFingerprint,
  le as bakedCache,
  vt as bakedFollowers,
  Ae as bakedLive,
  q as bakedStyles,
  ku as bindCssAnimation,
  vu as bindStyle,
  ft as blobURLMap,
  jn as buildAnimationTiming,
  Ka as buildBakedCssText,
  Sr as buildWebAnimationKeyframes,
  qt as cacheBlobContentMap,
  ht as cacheContentMap,
  $e as cacheMap,
  Ga as collectBakeAlsoHosts,
  bo as collectBakeScreenHosts,
  Wa as collectBakedDeclarations,
  gu as compileInlineStyleAttribute,
  Oo as compileKeyframesCss,
  Tl as compileTriggerCss,
  pi as containsMarker,
  Sa as createStyleId,
  D as createTypedUnitValue,
  wu as css,
  pa as cssEmptyLayerRule,
  Va as cssImportWithLayer,
  _n as cssLayerBlock,
  $n as cssLayerOrder,
  tt as cssTextForAdoptedSheet,
  li as cssTextRequiresInlineStyleElement,
  ha as cssUnitConstructorName,
  fa as cssUnitFactoryName,
  Vu as decorHide,
  Mu as decorShow,
  Cu as defineAnimation,
  $l as disappear,
  Ci as dispatchLifecycleEvent,
  ze as doAnimation,
  Ot as ensureAdoptedSheetContent,
  nl as ensureHostStyles,
  Dn as ensureStyleScopeSelector,
  ci as escapeCSSIdentifier,
  Rt as escapeRegExp,
  Ba as fetchAndCache,
  ja as fetchAsInline,
  uu as getAdoptedStyleRule,
  fu as getBakedStyle,
  ou as getElementZoom,
  In as getOrCreateLayerRule,
  au as getPadding,
  St as getPropertyValue,
  su as getPxValue,
  Ha as getStyleLayer,
  Hn as getStyleRule,
  nu as getTransform,
  iu as getTransformOrigin,
  ot as getWindowConstructor,
  xr as hasTypedOM,
  ql as hash,
  Lu as initVisibility,
  Nr as invalidateBakedStyles,
  Fl as isAdoptedSheetEmpty,
  ll as isAnimatableValue,
  ba as isColorToken,
  ya as isCssElement,
  jl as isCssLayerName,
  ui as isDocument,
  yo as isEffectivelyEmptyStyleText,
  Ca as isElementVisible,
  ai as isLayerBlockRule,
  xe as isNativeCSSStyleValue,
  Nt as isReactiveStyleValue,
  Cl as isReactiveTrigger,
  Ct as isScrollDriven,
  bt as isShadowRoot,
  hi as isStaticStyleInterpolation,
  xa as isStyleBinding,
  At as isStyleHost,
  Wl as isStyleValue,
  Wt as isUnitValue,
  Pt as isViewDriven,
  Hl as layerCounter,
  wo as loadAsAdopted,
  $a as loadBlobStyle,
  Po as loadCachedStyles,
  Ve as loadInlineStyle,
  So as loadStyleSheet,
  Gl as makeHostLayerOrder,
  Yl as normalizeCssForLayer,
  ho as normalizeIterationCount,
  va as normalizeIterations,
  Da as notifyStyleTreeHosts,
  tu as observeStyleTree,
  yu as onScroll,
  mu as onView,
  Eu as parallelAnimations,
  fi as parseLength,
  ga as parseOrigin,
  Ne as parseTime,
  eu as preloadStyle,
  fo as promiseOrDirect,
  Ea as pruneEmptyStyleAttribute,
  mr as queryFirstDeep,
  ka as readAttachedCSSUnit,
  po as readSheetRuleCount,
  dn as rebakeBatch,
  cu as rebakeComputedStyle,
  vo as registerStyleTreeHook,
  oi as registeredProperties,
  du as rehydrateAdoptedStyleSheets,
  ru as rehydrateConstructableSheets,
  Ur as removeAdopted,
  $o as resolveCssAnimationTarget,
  pu as scheduleBakeScreenColors,
  il as scheduleEnsureHostStyles,
  xu as sequenceAnimations,
  Jl as setProperty,
  Ql as setStyleInRule,
  Er as setStyleProperty,
  mo as setStylePropertyFallback,
  Ra as setStylePropertyTyped,
  Oa as setStyleRule,
  lu as setStyleRules,
  yi as setStyleURL,
  Tu as staggerAnimation,
  da as stripCssPreamble,
  Ys as styleCache,
  Zs as styleElementCache,
  Ir as styleFlushPending,
  no as styleTreeHooks,
  _r as styleTreeObserved,
  Gs as styleTreeRoots,
  ut as supportsConstructableStylesheet,
  gn as unbakeComputedStyle,
  hu as unbakeScreenColors,
  Zl as unwrapCssLayer,
  wa as urlCanParse,
  Kl as veelaCascadeOrder,
  Vl as waitElementAnimations,
  Hr as wrapCssLayer
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3R5bGUtbGliLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyAkYXZvaWRUcmlnZ2VyLCAkZ2V0VmFsdWUsIGNhbWVsVG9LZWJhYiwgZGVyZWYsIGdldE9ySW5zZXJ0Q29tcHV0ZWQsIGhhc1ZhbHVlLCBpc1ZhbCwgaXNWYWx1ZVVuaXQsIHRvUmVmLCB0cnlTdHJpbmdBc051bWJlciB9IGZyb20gXCJAZmVzdC1saWIvY29yZVwiO1xuaW1wb3J0IHsgYWRkVG9DYWxsQ2hhaW4sIGFmZmVjdGVkIH0gZnJvbSBcIkBmZXN0LWxpYi9vYmplY3RcIjtcbmltcG9ydCB7IG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yIH0gZnJvbSBcIkBmZXN0LWxpYi9kb21cIjtcblxuLy8gLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy10eXBlZC1vbS9idWlsZC9pbmRleC5qc1xudmFyIHBhcnNlciA9IG51bGw7XG52YXIgYWxsUGFyc2VyID0gbnVsbDtcbmZ1bmN0aW9uIHJlZ2lzdGVyUGFyc2VycyhwLCBhcCkge1xuXHRwYXJzZXIgPSBwO1xuXHRhbGxQYXJzZXIgPSBhcDtcbn1cbnZhciBDU1NTdHlsZVZhbHVlJDEgPSBjbGFzcyBfQ1NTU3R5bGVWYWx1ZSB7XG5cdGNvbnN0cnVjdG9yKGNzc1RleHQsIHRva2VuKSB7XG5cdFx0dGhpcy5jc3NUZXh0ID0gY3NzVGV4dDtcblx0XHRpZiAodG9rZW4gIT09IC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikgJiYgdGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU1N0eWxlVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbGxlZ2FsIGNvbnN0cnVjdG9yXCIpO1xuXHR9XG5cdGNzc1RleHQ7XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gdGhpcy5jb25zdHJ1Y3Rvci5uYW1lO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU3R5bGVWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU3R5bGVWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5jc3NUZXh0IHx8IFwiXCI7XG5cdH1cblx0c3RhdGljIHBhcnNlKHByb3BlcnR5LCBjc3NUZXh0KSB7XG5cdFx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPCAyKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBGYWlsZWQgdG8gZXhlY3V0ZSAncGFyc2UnIG9uICdDU1NTdHlsZVZhbHVlJzogMiBhcmd1bWVudHMgcmVxdWlyZWQsIGJ1dCBvbmx5ICR7YXJndW1lbnRzLmxlbmd0aH0gcHJlc2VudC5gKTtcblx0XHRpZiAoIXBhcnNlcikgdGhyb3cgbmV3IEVycm9yKFwiQ1NTIFR5cGVkIE9NIHBhcnNlcnMgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gcGFyc2VyKHByb3BlcnR5LCBjc3NUZXh0KTtcblx0fVxuXHRzdGF0aWMgcGFyc2VBbGwocHJvcGVydHksIGNzc1RleHQpIHtcblx0XHRpZiAoYXJndW1lbnRzLmxlbmd0aCA8IDIpIHRocm93IG5ldyBUeXBlRXJyb3IoYEZhaWxlZCB0byBleGVjdXRlICdwYXJzZUFsbCcgb24gJ0NTU1N0eWxlVmFsdWUnOiAyIGFyZ3VtZW50cyByZXF1aXJlZCwgYnV0IG9ubHkgJHthcmd1bWVudHMubGVuZ3RofSBwcmVzZW50LmApO1xuXHRcdGlmICghYWxsUGFyc2VyKSB0aHJvdyBuZXcgRXJyb3IoXCJDU1MgVHlwZWQgT00gcGFyc2VycyBub3QgcmVnaXN0ZXJlZC4gTWFrZSBzdXJlIHRvIGltcG9ydCB0aGUgaW5kZXggZW50cnkgcG9pbnQuXCIpO1xuXHRcdHJldHVybiBhbGxQYXJzZXIocHJvcGVydHksIGNzc1RleHQpO1xuXHR9XG59O1xudmFyIENTU0tleXdvcmRWYWx1ZSA9IGNsYXNzIF9DU1NLZXl3b3JkVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRfdmFsdWU7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0Z2V0IHZhbHVlKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTS2V5d29yZFZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NLZXl3b3JkVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhbHVlO1xuXHR9XG5cdHNldCB2YWx1ZSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0tleXdvcmRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTS2V5d29yZFZhbHVlXCIpO1xuXHRcdGlmICh0eXBlb2YgdmFsICE9PSBcInN0cmluZ1wiIHx8IHZhbCA9PT0gXCJcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0tleXdvcmRWYWx1ZSB2YWx1ZSBtdXN0IGJlIGEgbm9uLWVtcHR5IHN0cmluZ1wiKTtcblx0XHR0aGlzLl92YWx1ZSA9IHZhbDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAodHlwZW9mIENTUyAhPT0gXCJ1bmRlZmluZWRcIiAmJiBDU1MuZXNjYXBlKSByZXR1cm4gQ1NTLmVzY2FwZSh0aGlzLnZhbHVlKTtcblx0XHRyZXR1cm4gdGhpcy52YWx1ZTtcblx0fVxufTtcbnZhciBDU1NWYXJpYWJsZVJlZmVyZW5jZVZhbHVlID0gY2xhc3MgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUge1xuXHRfdmFyaWFibGU7XG5cdF9mYWxsYmFjaztcblx0Y29uc3RydWN0b3IodmFyaWFibGUsIGZhbGxiYWNrID0gbnVsbCkge1xuXHRcdHRoaXMudmFyaWFibGUgPSB2YXJpYWJsZTtcblx0XHR0aGlzLl9mYWxsYmFjayA9IGZhbGxiYWNrO1xuXHR9XG5cdGdldCB2YXJpYWJsZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhcmlhYmxlO1xuXHR9XG5cdHNldCB2YXJpYWJsZSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWVcIik7XG5cdFx0aWYgKHR5cGVvZiB2YWwgIT09IFwic3RyaW5nXCIgfHwgIXZhbC5zdGFydHNXaXRoKFwiLS1cIikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NWYXJpYWJsZVJlZmVyZW5jZVZhbHVlIHZhcmlhYmxlIG11c3QgYmUgYSBjdXN0b20gcHJvcGVydHkgbmFtZSBzdGFydGluZyB3aXRoIFxcXCItLVxcXCJcIik7XG5cdFx0dGhpcy5fdmFyaWFibGUgPSB2YWw7XG5cdH1cblx0Z2V0IGZhbGxiYWNrKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fZmFsbGJhY2s7XG5cdH1cbn07XG52YXIgQ1NTVW5wYXJzZWRWYWx1ZSA9IGNsYXNzIGV4dGVuZHMgQ1NTU3R5bGVWYWx1ZSQxIHtcblx0X3NlZ21lbnRzO1xuXHRjb25zdHJ1Y3RvcihtZW1iZXJzKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl9zZWdtZW50cyA9IFsuLi5tZW1iZXJzXTtcblx0XHRyZXR1cm4gbmV3IFByb3h5KHRoaXMsIHtcblx0XHRcdGdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG5cdFx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRcdGNvbnN0IGluZGV4ID0gTnVtYmVyKHByb3ApO1xuXHRcdFx0XHRcdGlmIChOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSAmJiBpbmRleCA+PSAwICYmIGluZGV4IDwgdGFyZ2V0Ll9zZWdtZW50cy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX3NlZ21lbnRzW2luZGV4XTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcik7XG5cdFx0XHR9LFxuXHRcdFx0c2V0KHRhcmdldCwgcHJvcCwgdmFsdWUsIHJlY2VpdmVyKSB7XG5cdFx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRcdGNvbnN0IGluZGV4ID0gTnVtYmVyKHByb3ApO1xuXHRcdFx0XHRcdGlmIChOdW1iZXIuaXNJbnRlZ2VyKGluZGV4KSAmJiBpbmRleCA+PSAwKSB7XG5cdFx0XHRcdFx0XHRpZiAoaW5kZXggPiB0YXJnZXQuX3NlZ21lbnRzLmxlbmd0aCkgdGhyb3cgbmV3IFJhbmdlRXJyb3IoXCJJbmRleCBvdXQgb2YgcmFuZ2VcIik7XG5cdFx0XHRcdFx0XHR0YXJnZXQuX3NlZ21lbnRzW2luZGV4XSA9IHZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LnNldCh0YXJnZXQsIHByb3AsIHZhbHVlLCByZWNlaXZlcik7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGxlbmd0aCgpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2VnbWVudHMubGVuZ3RoO1xuXHR9XG5cdCpbU3ltYm9sLml0ZXJhdG9yXSgpIHtcblx0XHRmb3IgKGNvbnN0IHNlZ21lbnQgb2YgdGhpcy5fc2VnbWVudHMpIHlpZWxkIHNlZ21lbnQ7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0Y29uc3Qgc2VyaWFsaXplZFNlZ21lbnRzID0gdGhpcy5fc2VnbWVudHMubWFwKChzZWdtZW50KSA9PiB7XG5cdFx0XHRpZiAodHlwZW9mIHNlZ21lbnQgPT09IFwic3RyaW5nXCIpIHJldHVybiBzZWdtZW50O1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGNvbnN0IGZhbGxiYWNrU3RyID0gc2VnbWVudC5mYWxsYmFjayA/IGAsJHtzZWdtZW50LmZhbGxiYWNrLnRvU3RyaW5nKCl9YCA6IFwiXCI7XG5cdFx0XHRcdHJldHVybiBgdmFyKCR7c2VnbWVudC52YXJpYWJsZX0ke2ZhbGxiYWNrU3RyfSlgO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHRcdGlmIChzZXJpYWxpemVkU2VnbWVudHMubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcIjtcblx0XHRsZXQgcmVzdWx0ID0gc2VyaWFsaXplZFNlZ21lbnRzWzBdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgc2VyaWFsaXplZFNlZ21lbnRzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0ID0gc2VyaWFsaXplZFNlZ21lbnRzW2ldO1xuXHRcdFx0aWYgKHJlc3VsdCA9PT0gXCJcIiB8fCBuZXh0ID09PSBcIlwiKSB7XG5cdFx0XHRcdHJlc3VsdCArPSBuZXh0O1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGxhc3RDaGFyID0gcmVzdWx0W3Jlc3VsdC5sZW5ndGggLSAxXTtcblx0XHRcdGNvbnN0IGZpcnN0Q2hhciA9IG5leHRbMF07XG5cdFx0XHRpZiAoL1tcXHctXS8udGVzdChsYXN0Q2hhcikgJiYgL1tcXHctXS8udGVzdChmaXJzdENoYXIpKSByZXN1bHQgKz0gXCIvKiovXCI7XG5cdFx0XHRyZXN1bHQgKz0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxufTtcbnZhciBDU1NJbWFnZVZhbHVlID0gY2xhc3MgX0NTU0ltYWdlVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRjb25zdHJ1Y3Rvcihjc3NUZXh0LCB0b2tlbikge1xuXHRcdHN1cGVyKGNzc1RleHQsIHRva2VuKTtcblx0XHRpZiAodG9rZW4gIT09IC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikgJiYgdGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU0ltYWdlVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbGxlZ2FsIGNvbnN0cnVjdG9yXCIpO1xuXHR9XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gXCJDU1NJbWFnZVZhbHVlXCI7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIHRoaXMuY3NzVGV4dCB8fCBcIltvYmplY3QgQ1NTSW1hZ2VWYWx1ZV1cIjtcblx0fVxufTtcbnZhciBDU1NVbml0VmFsdWVDbGFzcyA9IG51bGw7XG52YXIgQ1NTTWF0aFN1bUNsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoUHJvZHVjdENsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoTmVnYXRlQ2xhc3MgPSBudWxsO1xudmFyIENTU01hdGhJbnZlcnRDbGFzcyA9IG51bGw7XG52YXIgQ1NTTWF0aE1pbkNsYXNzID0gbnVsbDtcbnZhciBDU1NNYXRoTWF4Q2xhc3MgPSBudWxsO1xudmFyIENTU01hdGhDbGFtcENsYXNzID0gbnVsbDtcbnZhciBwYXJzZUZuID0gbnVsbDtcbnZhciB0b0ZuID0gbnVsbDtcbnZhciB0b1N1bUZuID0gbnVsbDtcbmZ1bmN0aW9uIHJlZ2lzdGVyUGFyc2VyczIoZm5zKSB7XG5cdHBhcnNlRm4gPSBmbnMucGFyc2U7XG5cdHRvRm4gPSBmbnMudG87XG5cdHRvU3VtRm4gPSBmbnMudG9TdW07XG59XG5mdW5jdGlvbiByZWdpc3Rlck51bWVyaWNDbGFzc2VzKGNsYXNzZXMpIHtcblx0Q1NTVW5pdFZhbHVlQ2xhc3MgPSBjbGFzc2VzLlVuaXRWYWx1ZTtcblx0Q1NTTWF0aFN1bUNsYXNzID0gY2xhc3Nlcy5NYXRoU3VtO1xuXHRDU1NNYXRoUHJvZHVjdENsYXNzID0gY2xhc3Nlcy5NYXRoUHJvZHVjdDtcblx0Q1NTTWF0aE5lZ2F0ZUNsYXNzID0gY2xhc3Nlcy5NYXRoTmVnYXRlO1xuXHRDU1NNYXRoSW52ZXJ0Q2xhc3MgPSBjbGFzc2VzLk1hdGhJbnZlcnQ7XG5cdENTU01hdGhNaW5DbGFzcyA9IGNsYXNzZXMuTWF0aE1pbjtcblx0Q1NTTWF0aE1heENsYXNzID0gY2xhc3Nlcy5NYXRoTWF4O1xuXHRDU1NNYXRoQ2xhbXBDbGFzcyA9IGNsYXNzZXMuTWF0aENsYW1wO1xufVxuZnVuY3Rpb24gdG9OdW1lcmljVmFsdWUodmFsKSB7XG5cdGlmICh0eXBlb2YgdmFsID09PSBcIm51bWJlclwiKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHZhbCwgXCJudW1iZXJcIik7XG5cdHJldHVybiB2YWw7XG59XG5mdW5jdGlvbiBlcXVhbE51bWVyaWNWYWx1ZSh2MSwgdjIpIHtcblx0aWYgKHYxLmNvbnN0cnVjdG9yICE9PSB2Mi5jb25zdHJ1Y3RvcikgcmV0dXJuIGZhbHNlO1xuXHRpZiAodjEgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcyAmJiB2MiBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZUNsYXNzKSB7XG5cdFx0Y29uc3QgdTEgPSB2MTtcblx0XHRjb25zdCB1MiA9IHYyO1xuXHRcdHJldHVybiB1MS52YWx1ZSA9PT0gdTIudmFsdWUgJiYgdTEudW5pdCA9PT0gdTIudW5pdDtcblx0fVxuXHRpZiAodjEgaW5zdGFuY2VvZiBDU1NNYXRoU3VtQ2xhc3MgfHwgdjEgaW5zdGFuY2VvZiBDU1NNYXRoUHJvZHVjdENsYXNzIHx8IHYxIGluc3RhbmNlb2YgQ1NTTWF0aE1pbkNsYXNzIHx8IHYxIGluc3RhbmNlb2YgQ1NTTWF0aE1heENsYXNzKSB7XG5cdFx0Y29uc3QgbTEgPSB2MTtcblx0XHRjb25zdCBtMiA9IHYyO1xuXHRcdGNvbnN0IHZhbHVlczEgPSBtMS52YWx1ZXM7XG5cdFx0Y29uc3QgdmFsdWVzMiA9IG0yLnZhbHVlcztcblx0XHRpZiAodmFsdWVzMS5sZW5ndGggIT09IHZhbHVlczIubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMxLmxlbmd0aDsgaSsrKSBpZiAoIWVxdWFsTnVtZXJpY1ZhbHVlKHZhbHVlczFbaV0sIHZhbHVlczJbaV0pKSByZXR1cm4gZmFsc2U7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZUNsYXNzICYmIHYyIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZUNsYXNzKSByZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUodjEudmFsdWUsIHYyLnZhbHVlKTtcblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzICYmIHYyIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzKSByZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUodjEudmFsdWUsIHYyLnZhbHVlKTtcblx0aWYgKHYxIGluc3RhbmNlb2YgQ1NTTWF0aENsYW1wQ2xhc3MgJiYgdjIgaW5zdGFuY2VvZiBDU1NNYXRoQ2xhbXBDbGFzcykge1xuXHRcdGNvbnN0IGMxID0gdjE7XG5cdFx0Y29uc3QgYzIgPSB2Mjtcblx0XHRyZXR1cm4gZXF1YWxOdW1lcmljVmFsdWUoYzEudmFsdWUsIGMyLnZhbHVlKSAmJiBlcXVhbE51bWVyaWNWYWx1ZShjMS5sb3dlciwgYzIubG93ZXIpICYmIGVxdWFsTnVtZXJpY1ZhbHVlKGMxLnVwcGVyLCBjMi51cHBlcik7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufVxudmFyIENTU051bWVyaWNWYWx1ZSA9IGNsYXNzIF9DU1NOdW1lcmljVmFsdWUgZXh0ZW5kcyBDU1NTdHlsZVZhbHVlJDEge1xuXHRjb25zdHJ1Y3RvcigpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTTnVtZXJpY1ZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2VyaWFsaXplKGZhbHNlLCBmYWxzZSk7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTnVtZXJpY1ZhbHVlXCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBtZXRob2RcIik7XG5cdH1cblx0c3RhdGljIHBhcnNlKGNzc1RleHQpIHtcblx0XHRpZiAodGhpcyBpbnN0YW5jZW9mIENTU1N0eWxlVmFsdWUkMSAmJiBhcmd1bWVudHMubGVuZ3RoIDwgMikgdGhyb3cgbmV3IFR5cGVFcnJvcihgRmFpbGVkIHRvIGV4ZWN1dGUgJ3BhcnNlJyBvbiAnQ1NTU3R5bGVWYWx1ZSc6IDIgYXJndW1lbnRzIHJlcXVpcmVkLCBidXQgb25seSAke2FyZ3VtZW50cy5sZW5ndGh9IHByZXNlbnQuYCk7XG5cdFx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPCAxKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBGYWlsZWQgdG8gZXhlY3V0ZSAncGFyc2UnIG9uICdDU1NOdW1lcmljVmFsdWUnOiAxIGFyZ3VtZW50IHJlcXVpcmVkLCBidXQgb25seSAke2FyZ3VtZW50cy5sZW5ndGh9IHByZXNlbnQuYCk7XG5cdFx0aWYgKCFwYXJzZUZuKSB0aHJvdyBuZXcgRXJyb3IoXCJQYXJzZXJzIG5vdCByZWdpc3RlcmVkLiBNYWtlIHN1cmUgdG8gaW1wb3J0IHRoZSBpbmRleCBlbnRyeSBwb2ludC5cIik7XG5cdFx0cmV0dXJuIHBhcnNlRm4oY3NzVGV4dCk7XG5cdH1cblx0YWRkKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoU3VtQ2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJzdW1cIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBzdW0gPSBhbGxWYWx1ZXMucmVkdWNlKChhY2MsIHYpID0+IGFjYyArIHYudmFsdWUsIDApO1xuXHRcdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHN1bSwgZmlyc3RVbml0KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0bGV0IGN1cnJlbnRUeXBlID0gYWxsVmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IGFsbFZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgbmV4dFR5cGUgPSBhbGxWYWx1ZXNbaV0udHlwZSgpO1xuXHRcdFx0Y29uc3QgYWRkZWRUeXBlID0gYWRkVHlwZXMoY3VycmVudFR5cGUsIG5leHRUeXBlKTtcblx0XHRcdGlmICghYWRkZWRUeXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlcyBhcmUgbm90IG9mIGNvbXBhdGlibGUgdHlwZXMgZm9yIGFkZGl0aW9uXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aFN1bUNsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0c3ViKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgbmVnYXRlZCA9IG1hcE5lZ2F0ZSh2YWx1ZXMubWFwKHRvTnVtZXJpY1ZhbHVlKSk7XG5cdFx0cmV0dXJuIHRoaXMuYWRkKC4uLm5lZ2F0ZWQpO1xuXHR9XG5cdG11bCguLi52YWx1ZXMpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTnVtZXJpY1ZhbHVlXCIpO1xuXHRcdGNvbnN0IHJlY3RpZmllZFZhbHVlcyA9IHZhbHVlcy5tYXAodG9OdW1lcmljVmFsdWUpO1xuXHRcdGNvbnN0IGFsbFZhbHVlcyA9IFtdO1xuXHRcdGlmICh0aGlzIGluc3RhbmNlb2YgQ1NTTWF0aFByb2R1Y3RDbGFzcyB8fCB0aGlzLm9wZXJhdG9yID09PSBcInByb2R1Y3RcIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MgJiYgdi51bml0ID09PSBcIm51bWJlclwiKSkge1xuXHRcdFx0Y29uc3QgcHJvZHVjdCA9IGFsbFZhbHVlcy5yZWR1Y2UoKGFjYywgdikgPT4gYWNjICogdi52YWx1ZSwgMSk7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZUNsYXNzKHByb2R1Y3QsIFwibnVtYmVyXCIpO1xuXHRcdH1cblx0XHRjb25zdCBub25OdW1iZXJWYWx1ZXMgPSBhbGxWYWx1ZXMuZmlsdGVyKCh2KSA9PiAhKHYgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcyAmJiB2LnVuaXQgPT09IFwibnVtYmVyXCIpKTtcblx0XHRpZiAobm9uTnVtYmVyVmFsdWVzLmxlbmd0aCA9PT0gMSAmJiBhbGxWYWx1ZXMuZXZlcnkoKHYpID0+IHYgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcykpIHtcblx0XHRcdGNvbnN0IHVuaXQgPSBub25OdW1iZXJWYWx1ZXNbMF0udW5pdDtcblx0XHRcdGNvbnN0IHByb2R1Y3QgPSBhbGxWYWx1ZXMucmVkdWNlKChhY2MsIHYpID0+IGFjYyAqIHYudmFsdWUsIDEpO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcyhwcm9kdWN0LCB1bml0KTtcblx0XHR9XG5cdFx0bGV0IGN1cnJlbnRUeXBlID0gYWxsVmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IGFsbFZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgbmV4dFR5cGUgPSBhbGxWYWx1ZXNbaV0udHlwZSgpO1xuXHRcdFx0Y29uc3QgbXVsdGlwbGllZFR5cGUgPSBtdWx0aXBseVR5cGVzKGN1cnJlbnRUeXBlLCBuZXh0VHlwZSk7XG5cdFx0XHRpZiAoIW11bHRpcGxpZWRUeXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTnVtZXJpY1ZhbHVlcyBhcmUgbm90IG9mIGNvbXBhdGlibGUgdHlwZXMgZm9yIG11bHRpcGxpY2F0aW9uXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBtdWx0aXBsaWVkVHlwZTtcblx0XHR9XG5cdFx0cmV0dXJuIG5ldyBDU1NNYXRoUHJvZHVjdENsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0ZGl2KC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgaW52ZXJ0ZWQgPSBtYXBJbnZlcnQodmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSkpO1xuXHRcdHJldHVybiB0aGlzLm11bCguLi5pbnZlcnRlZCk7XG5cdH1cblx0bWluKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoTWluQ2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJtaW5cIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBtaW5WYWwgPSBNYXRoLm1pbiguLi5hbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnZhbHVlKSk7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlQ2xhc3MobWluVmFsLCBmaXJzdFVuaXQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRsZXQgY3VycmVudFR5cGUgPSBhbGxWYWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYWxsVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IGFsbFZhbHVlc1tpXS50eXBlKCk7XG5cdFx0XHRjb25zdCBhZGRlZFR5cGUgPSBhZGRUeXBlcyhjdXJyZW50VHlwZSwgbmV4dFR5cGUpO1xuXHRcdFx0aWYgKCFhZGRlZFR5cGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWluXCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aE1pbkNsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0bWF4KC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgcmVjdGlmaWVkVmFsdWVzID0gdmFsdWVzLm1hcCh0b051bWVyaWNWYWx1ZSk7XG5cdFx0Y29uc3QgYWxsVmFsdWVzID0gW107XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBDU1NNYXRoTWF4Q2xhc3MgfHwgdGhpcy5vcGVyYXRvciA9PT0gXCJtYXhcIikgYWxsVmFsdWVzLnB1c2goLi4udGhpcy52YWx1ZXMpO1xuXHRcdGVsc2UgYWxsVmFsdWVzLnB1c2godGhpcyk7XG5cdFx0YWxsVmFsdWVzLnB1c2goLi4ucmVjdGlmaWVkVmFsdWVzKTtcblx0XHRpZiAoYWxsVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlQ2xhc3MpKSB7XG5cdFx0XHRjb25zdCB1bml0czIgPSBhbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnVuaXQpO1xuXHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gdW5pdHMyWzBdO1xuXHRcdFx0aWYgKHVuaXRzMi5ldmVyeSgodSkgPT4gdSA9PT0gZmlyc3RVbml0KSkge1xuXHRcdFx0XHRjb25zdCBtYXhWYWwgPSBNYXRoLm1heCguLi5hbGxWYWx1ZXMubWFwKCh2KSA9PiB2LnZhbHVlKSk7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlQ2xhc3MobWF4VmFsLCBmaXJzdFVuaXQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRsZXQgY3VycmVudFR5cGUgPSBhbGxWYWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYWxsVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IGFsbFZhbHVlc1tpXS50eXBlKCk7XG5cdFx0XHRjb25zdCBhZGRlZFR5cGUgPSBhZGRUeXBlcyhjdXJyZW50VHlwZSwgbmV4dFR5cGUpO1xuXHRcdFx0aWYgKCFhZGRlZFR5cGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWF4XCIpO1xuXHRcdFx0Y3VycmVudFR5cGUgPSBhZGRlZFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiBuZXcgQ1NTTWF0aE1heENsYXNzKC4uLmFsbFZhbHVlcyk7XG5cdH1cblx0ZXF1YWxzKC4uLnZhbHVlcykge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0Y29uc3QgbnVtZXJpY3MgPSB2YWx1ZXMubWFwKHRvTnVtZXJpY1ZhbHVlKTtcblx0XHRmb3IgKGNvbnN0IHZhbCBvZiBudW1lcmljcykgaWYgKCFlcXVhbE51bWVyaWNWYWx1ZSh0aGlzLCB2YWwpKSByZXR1cm4gZmFsc2U7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0dG8odW5pdCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdFx0aWYgKCF0b0ZuKSB0aHJvdyBuZXcgRXJyb3IoXCJQYXJzZXJzIG5vdCByZWdpc3RlcmVkLiBNYWtlIHN1cmUgdG8gaW1wb3J0IHRoZSBpbmRleCBlbnRyeSBwb2ludC5cIik7XG5cdFx0cmV0dXJuIHRvRm4odGhpcywgdW5pdCk7XG5cdH1cblx0dG9TdW0oLi4udW5pdHMyKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NOdW1lcmljVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU051bWVyaWNWYWx1ZVwiKTtcblx0XHRpZiAoIXRvU3VtRm4pIHRocm93IG5ldyBFcnJvcihcIlBhcnNlcnMgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gdG9TdW1Gbih0aGlzLCAuLi51bml0czIpO1xuXHR9XG59O1xuZnVuY3Rpb24gY3JlYXRlRW1wdHlUeXBlKCkge1xuXHRyZXR1cm4ge1xuXHRcdGxlbmd0aDogMCxcblx0XHRhbmdsZTogMCxcblx0XHR0aW1lOiAwLFxuXHRcdGZyZXF1ZW5jeTogMCxcblx0XHRyZXNvbHV0aW9uOiAwLFxuXHRcdGZsZXg6IDAsXG5cdFx0cGVyY2VudDogMFxuXHR9O1xufVxuZnVuY3Rpb24gY2xlYW5UeXBlKHR5cGUpIHtcblx0Y29uc3QgcmVzdWx0ID0ge307XG5cdGZvciAoY29uc3QgayBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIixcblx0XHRcInBlcmNlbnRcIlxuXHRdKSBpZiAodHlwZVtrXSAhPT0gMCAmJiB0eXBlW2tdICE9PSB2b2lkIDApIHJlc3VsdFtrXSA9IHR5cGVba107XG5cdGlmICh0eXBlLnBlcmNlbnRIaW50ICE9PSB2b2lkIDApIHJlc3VsdC5wZXJjZW50SGludCA9IHR5cGUucGVyY2VudEhpbnQ7XG5cdHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiB0eXBlc0VxdWFsKHQxLCB0Mikge1xuXHRmb3IgKGNvbnN0IGsgb2YgW1xuXHRcdFwibGVuZ3RoXCIsXG5cdFx0XCJhbmdsZVwiLFxuXHRcdFwidGltZVwiLFxuXHRcdFwiZnJlcXVlbmN5XCIsXG5cdFx0XCJyZXNvbHV0aW9uXCIsXG5cdFx0XCJmbGV4XCIsXG5cdFx0XCJwZXJjZW50XCJcblx0XSkgaWYgKCh0MVtrXSB8fCAwKSAhPT0gKHQyW2tdIHx8IDApKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiB0MS5wZXJjZW50SGludCA9PT0gdDIucGVyY2VudEhpbnQ7XG59XG5mdW5jdGlvbiBhcHBseVBlcmNlbnRIaW50KHR5cGUsIGhpbnQpIHtcblx0Y29uc3QgcmVzdWx0ID0ge1xuXHRcdC4uLnR5cGUsXG5cdFx0cGVyY2VudEhpbnQ6IGhpbnRcblx0fTtcblx0Y29uc3QgcGVyY2VudCA9IHJlc3VsdC5wZXJjZW50IHx8IDA7XG5cdGlmIChoaW50ICE9PSBcInBlcmNlbnRcIiAmJiBwZXJjZW50ICE9PSAwKSB7XG5cdFx0Y29uc3Qga2V5ID0gaGludDtcblx0XHRyZXN1bHRba2V5XSA9IChyZXN1bHRba2V5XSB8fCAwKSArIHBlcmNlbnQ7XG5cdFx0cmVzdWx0LnBlcmNlbnQgPSAwO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBhZGRUeXBlcyh0MSwgdDIpIHtcblx0Y29uc3QgZmluYWxUeXBlID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdGNvbnN0IGgxID0gdDEucGVyY2VudEhpbnQ7XG5cdGNvbnN0IGgyID0gdDIucGVyY2VudEhpbnQ7XG5cdGxldCB0eXBlMSA9IHsgLi4udDEgfTtcblx0bGV0IHR5cGUyID0geyAuLi50MiB9O1xuXHRpZiAoaDEgJiYgaDIgJiYgaDEgIT09IGgyKSByZXR1cm4gbnVsbDtcblx0aWYgKGgxICYmICFoMikgdHlwZTIgPSBhcHBseVBlcmNlbnRIaW50KHR5cGUyLCBoMSk7XG5cdGVsc2UgaWYgKGgyICYmICFoMSkgdHlwZTEgPSBhcHBseVBlcmNlbnRIaW50KHR5cGUxLCBoMik7XG5cdGlmICh0eXBlc0VxdWFsKHtcblx0XHQuLi50eXBlMSxcblx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdH0sIHtcblx0XHQuLi50eXBlMixcblx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdH0pKSB7XG5cdFx0T2JqZWN0LmFzc2lnbihmaW5hbFR5cGUsIHR5cGUxKTtcblx0XHRmaW5hbFR5cGUucGVyY2VudEhpbnQgPSB0eXBlMS5wZXJjZW50SGludCB8fCB0eXBlMi5wZXJjZW50SGludDtcblx0XHRyZXR1cm4gY2xlYW5UeXBlKGZpbmFsVHlwZSk7XG5cdH1cblx0Y29uc3QgaGFzUGVyY2VudDEgPSAodHlwZTEucGVyY2VudCB8fCAwKSAhPT0gMDtcblx0Y29uc3QgaGFzUGVyY2VudDIgPSAodHlwZTIucGVyY2VudCB8fCAwKSAhPT0gMDtcblx0Y29uc3QgaGFzT3RoZXIxID0gaGFzT3RoZXJUaGFuUGVyY2VudCh0eXBlMSk7XG5cdGNvbnN0IGhhc090aGVyMiA9IGhhc090aGVyVGhhblBlcmNlbnQodHlwZTIpO1xuXHRpZiAoKGhhc1BlcmNlbnQxIHx8IGhhc1BlcmNlbnQyKSAmJiAoaGFzT3RoZXIxIHx8IGhhc090aGVyMikpIGZvciAoY29uc3QgaGludCBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIlxuXHRdKSB7XG5cdFx0Y29uc3QgcHJvdlR5cGUxID0gYXBwbHlQZXJjZW50SGludCh7IC4uLnR5cGUxIH0sIGhpbnQpO1xuXHRcdGNvbnN0IHByb3ZUeXBlMiA9IGFwcGx5UGVyY2VudEhpbnQoeyAuLi50eXBlMiB9LCBoaW50KTtcblx0XHRpZiAodHlwZXNFcXVhbCh7XG5cdFx0XHQuLi5wcm92VHlwZTEsXG5cdFx0XHRwZXJjZW50SGludDogdm9pZCAwXG5cdFx0fSwge1xuXHRcdFx0Li4ucHJvdlR5cGUyLFxuXHRcdFx0cGVyY2VudEhpbnQ6IHZvaWQgMFxuXHRcdH0pKSB7XG5cdFx0XHRPYmplY3QuYXNzaWduKGZpbmFsVHlwZSwgcHJvdlR5cGUxKTtcblx0XHRcdGZpbmFsVHlwZS5wZXJjZW50SGludCA9IGhpbnQ7XG5cdFx0XHRyZXR1cm4gY2xlYW5UeXBlKGZpbmFsVHlwZSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gbXVsdGlwbHlUeXBlcyh0MSwgdDIpIHtcblx0Y29uc3QgcmVzdWx0ID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdGZvciAoY29uc3QgayBvZiBbXG5cdFx0XCJsZW5ndGhcIixcblx0XHRcImFuZ2xlXCIsXG5cdFx0XCJ0aW1lXCIsXG5cdFx0XCJmcmVxdWVuY3lcIixcblx0XHRcInJlc29sdXRpb25cIixcblx0XHRcImZsZXhcIixcblx0XHRcInBlcmNlbnRcIlxuXHRdKSByZXN1bHRba10gPSAodDFba10gfHwgMCkgKyAodDJba10gfHwgMCk7XG5cdGlmICh0MS5wZXJjZW50SGludCAmJiB0Mi5wZXJjZW50SGludCAmJiB0MS5wZXJjZW50SGludCAhPT0gdDIucGVyY2VudEhpbnQpIHJldHVybiBudWxsO1xuXHRyZXN1bHQucGVyY2VudEhpbnQgPSB0MS5wZXJjZW50SGludCB8fCB0Mi5wZXJjZW50SGludDtcblx0cmV0dXJuIGNsZWFuVHlwZShyZXN1bHQpO1xufVxuZnVuY3Rpb24gaGFzT3RoZXJUaGFuUGVyY2VudCh0eXBlKSB7XG5cdHJldHVybiAodHlwZS5sZW5ndGggfHwgMCkgIT09IDAgfHwgKHR5cGUuYW5nbGUgfHwgMCkgIT09IDAgfHwgKHR5cGUudGltZSB8fCAwKSAhPT0gMCB8fCAodHlwZS5mcmVxdWVuY3kgfHwgMCkgIT09IDAgfHwgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSAhPT0gMCB8fCAodHlwZS5mbGV4IHx8IDApICE9PSAwO1xufVxuZnVuY3Rpb24gbWF0Y2hlc0xlbmd0aCh0eXBlKSB7XG5cdHJldHVybiAodHlwZS5sZW5ndGggfHwgMCkgPT09IDEgJiYgKHR5cGUuYW5nbGUgfHwgMCkgPT09IDAgJiYgKHR5cGUudGltZSB8fCAwKSA9PT0gMCAmJiAodHlwZS5mcmVxdWVuY3kgfHwgMCkgPT09IDAgJiYgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSA9PT0gMCAmJiAodHlwZS5mbGV4IHx8IDApID09PSAwICYmICh0eXBlLnBlcmNlbnQgfHwgMCkgPT09IDAgJiYgKHR5cGUucGVyY2VudEhpbnQgPT09IG51bGwgfHwgdHlwZS5wZXJjZW50SGludCA9PT0gdm9pZCAwIHx8IHR5cGUucGVyY2VudEhpbnQgPT09IFwibGVuZ3RoXCIpO1xufVxuZnVuY3Rpb24gbWF0Y2hlc1BlcmNlbnRhZ2UodHlwZSkge1xuXHRyZXR1cm4gKHR5cGUucGVyY2VudCB8fCAwKSA9PT0gMSAmJiAodHlwZS5sZW5ndGggfHwgMCkgPT09IDAgJiYgKHR5cGUuYW5nbGUgfHwgMCkgPT09IDAgJiYgKHR5cGUudGltZSB8fCAwKSA9PT0gMCAmJiAodHlwZS5mcmVxdWVuY3kgfHwgMCkgPT09IDAgJiYgKHR5cGUucmVzb2x1dGlvbiB8fCAwKSA9PT0gMCAmJiAodHlwZS5mbGV4IHx8IDApID09PSAwICYmICh0eXBlLnBlcmNlbnRIaW50ID09PSBudWxsIHx8IHR5cGUucGVyY2VudEhpbnQgPT09IHZvaWQgMCk7XG59XG5mdW5jdGlvbiBtYXRjaGVzTGVuZ3RoUGVyY2VudGFnZSh0eXBlKSB7XG5cdHJldHVybiBtYXRjaGVzTGVuZ3RoKHR5cGUpIHx8IG1hdGNoZXNQZXJjZW50YWdlKHR5cGUpO1xufVxuZnVuY3Rpb24gbWF0Y2hlc0FuZ2xlKHR5cGUpIHtcblx0cmV0dXJuICh0eXBlLmFuZ2xlIHx8IDApID09PSAxICYmICh0eXBlLmxlbmd0aCB8fCAwKSA9PT0gMCAmJiAodHlwZS50aW1lIHx8IDApID09PSAwICYmICh0eXBlLmZyZXF1ZW5jeSB8fCAwKSA9PT0gMCAmJiAodHlwZS5yZXNvbHV0aW9uIHx8IDApID09PSAwICYmICh0eXBlLmZsZXggfHwgMCkgPT09IDAgJiYgKHR5cGUucGVyY2VudCB8fCAwKSA9PT0gMCAmJiAodHlwZS5wZXJjZW50SGludCA9PT0gbnVsbCB8fCB0eXBlLnBlcmNlbnRIaW50ID09PSB2b2lkIDAgfHwgdHlwZS5wZXJjZW50SGludCA9PT0gXCJhbmdsZVwiKTtcbn1cbmZ1bmN0aW9uIG1hdGNoZXNOdW1iZXIodHlwZSkge1xuXHRyZXR1cm4gKHR5cGUubGVuZ3RoIHx8IDApID09PSAwICYmICh0eXBlLmFuZ2xlIHx8IDApID09PSAwICYmICh0eXBlLnRpbWUgfHwgMCkgPT09IDAgJiYgKHR5cGUuZnJlcXVlbmN5IHx8IDApID09PSAwICYmICh0eXBlLnJlc29sdXRpb24gfHwgMCkgPT09IDAgJiYgKHR5cGUuZmxleCB8fCAwKSA9PT0gMCAmJiAodHlwZS5wZXJjZW50IHx8IDApID09PSAwO1xufVxuZnVuY3Rpb24gbWFwTmVnYXRlKHZhbHVlcykge1xuXHRyZXR1cm4gdmFsdWVzLm1hcCgodmFsKSA9PiB7XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZUNsYXNzKSB7XG5cdFx0XHRjb25zdCB1ID0gdmFsO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcygtdS52YWx1ZSwgdS51bml0KTtcblx0XHR9XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU01hdGhOZWdhdGVDbGFzcykgcmV0dXJuIHZhbC52YWx1ZTtcblx0XHRyZXR1cm4gbmV3IENTU01hdGhOZWdhdGVDbGFzcyh2YWwpO1xuXHR9KTtcbn1cbmZ1bmN0aW9uIG1hcEludmVydCh2YWx1ZXMpIHtcblx0cmV0dXJuIHZhbHVlcy5tYXAoKHZhbCkgPT4ge1xuXHRcdGlmICh2YWwgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWVDbGFzcykge1xuXHRcdFx0Y29uc3QgdSA9IHZhbDtcblx0XHRcdGlmICh1LnVuaXQgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdFx0aWYgKHUudmFsdWUgPT09IDApIHRocm93IG5ldyBSYW5nZUVycm9yKFwiRGl2aXNpb24gYnkgemVyb1wiKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWVDbGFzcygxIC8gdS52YWx1ZSwgXCJudW1iZXJcIik7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmV3IENTU01hdGhJbnZlcnRDbGFzcyh2YWwpO1xuXHRcdH1cblx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydENsYXNzKSByZXR1cm4gdmFsLnZhbHVlO1xuXHRcdHJldHVybiBuZXcgQ1NTTWF0aEludmVydENsYXNzKHZhbCk7XG5cdH0pO1xufVxudmFyIEZBQ1RPUllfVU5JVFMgPSBbXG5cdFwibnVtYmVyXCIsXG5cdFwicGVyY2VudFwiLFxuXHRcImVtXCIsXG5cdFwicmVtXCIsXG5cdFwiZXhcIixcblx0XCJyZXhcIixcblx0XCJjYXBcIixcblx0XCJyY2FwXCIsXG5cdFwiY2hcIixcblx0XCJyY2hcIixcblx0XCJpY1wiLFxuXHRcInJpY1wiLFxuXHRcImxoXCIsXG5cdFwicmxoXCIsXG5cdFwidndcIixcblx0XCJ2aFwiLFxuXHRcInZpXCIsXG5cdFwidmJcIixcblx0XCJ2bWluXCIsXG5cdFwidm1heFwiLFxuXHRcInN2d1wiLFxuXHRcInN2aFwiLFxuXHRcInN2aVwiLFxuXHRcInN2YlwiLFxuXHRcInN2bWluXCIsXG5cdFwic3ZtYXhcIixcblx0XCJsdndcIixcblx0XCJsdmhcIixcblx0XCJsdmlcIixcblx0XCJsdmJcIixcblx0XCJsdm1pblwiLFxuXHRcImx2bWF4XCIsXG5cdFwiZHZ3XCIsXG5cdFwiZHZoXCIsXG5cdFwiZHZpXCIsXG5cdFwiZHZiXCIsXG5cdFwiZHZtaW5cIixcblx0XCJkdm1heFwiLFxuXHRcImNxd1wiLFxuXHRcImNxaFwiLFxuXHRcImNxaVwiLFxuXHRcImNxYlwiLFxuXHRcImNxbWluXCIsXG5cdFwiY3FtYXhcIixcblx0XCJjbVwiLFxuXHRcIm1tXCIsXG5cdFwiUVwiLFxuXHRcImluXCIsXG5cdFwicHRcIixcblx0XCJwY1wiLFxuXHRcInB4XCIsXG5cdFwiZGVnXCIsXG5cdFwiZ3JhZFwiLFxuXHRcInJhZFwiLFxuXHRcInR1cm5cIixcblx0XCJzXCIsXG5cdFwibXNcIixcblx0XCJIelwiLFxuXHRcImtIelwiLFxuXHRcImRwaVwiLFxuXHRcImRwY21cIixcblx0XCJkcHB4XCIsXG5cdFwiZnJcIlxuXTtcbnZhciB1bml0R3JvdXBzID0ge1xuXHRmb250UmVsYXRpdmVMZW5ndGhzOiB7IHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJlbVwiLFxuXHRcdFwicmVtXCIsXG5cdFx0XCJleFwiLFxuXHRcdFwicmV4XCIsXG5cdFx0XCJjYXBcIixcblx0XHRcInJjYXBcIixcblx0XHRcImNoXCIsXG5cdFx0XCJyY2hcIixcblx0XHRcImljXCIsXG5cdFx0XCJyaWNcIixcblx0XHRcImxoXCIsXG5cdFx0XCJybGhcIlxuXHRdKSB9LFxuXHR2aWV3cG9ydFJlbGF0aXZlTGVuZ3RoczogeyB1bml0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFwidndcIixcblx0XHRcImx2d1wiLFxuXHRcdFwic3Z3XCIsXG5cdFx0XCJkdndcIixcblx0XHRcInZoXCIsXG5cdFx0XCJsdmhcIixcblx0XHRcInN2aFwiLFxuXHRcdFwiZHZoXCIsXG5cdFx0XCJ2aVwiLFxuXHRcdFwibHZpXCIsXG5cdFx0XCJzdmlcIixcblx0XHRcImR2aVwiLFxuXHRcdFwidmJcIixcblx0XHRcImx2YlwiLFxuXHRcdFwic3ZiXCIsXG5cdFx0XCJkdmJcIixcblx0XHRcInZtaW5cIixcblx0XHRcImx2bWluXCIsXG5cdFx0XCJzdm1pblwiLFxuXHRcdFwiZHZtaW5cIixcblx0XHRcInZtYXhcIixcblx0XHRcImx2bWF4XCIsXG5cdFx0XCJzdm1heFwiLFxuXHRcdFwiZHZtYXhcIixcblx0XHRcImNxd1wiLFxuXHRcdFwiY3FoXCIsXG5cdFx0XCJjcWlcIixcblx0XHRcImNxYlwiLFxuXHRcdFwiY3FtaW5cIixcblx0XHRcImNxbWF4XCJcblx0XSkgfSxcblx0YWJzb2x1dGVMZW5ndGhzOiB7XG5cdFx0dW5pdHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XHRcdFwiY21cIixcblx0XHRcdFwibW1cIixcblx0XHRcdFwicVwiLFxuXHRcdFx0XCJpblwiLFxuXHRcdFx0XCJwdFwiLFxuXHRcdFx0XCJwY1wiLFxuXHRcdFx0XCJweFwiXG5cdFx0XSksXG5cdFx0Y29tcGF0aWJsZTogdHJ1ZSxcblx0XHRjYW5vbmljYWxVbml0OiBcInB4XCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcImNtXCI6IDk2IC8gMi41NCxcblx0XHRcdFwibW1cIjogOTYgLyAyLjU0IC8gMTAsXG5cdFx0XHRcInFcIjogOTYgLyAyLjU0IC8gNDAsXG5cdFx0XHRcImluXCI6IDk2LFxuXHRcdFx0XCJwY1wiOiAxNixcblx0XHRcdFwicHRcIjogOTYgLyA3Mixcblx0XHRcdFwicHhcIjogMVxuXHRcdH1cblx0fSxcblx0YW5nbGU6IHtcblx0XHR1bml0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFx0XCJkZWdcIixcblx0XHRcdFwiZ3JhZFwiLFxuXHRcdFx0XCJyYWRcIixcblx0XHRcdFwidHVyblwiXG5cdFx0XSksXG5cdFx0Y29tcGF0aWJsZTogdHJ1ZSxcblx0XHRjYW5vbmljYWxVbml0OiBcImRlZ1wiLFxuXHRcdHJhdGlvczoge1xuXHRcdFx0XCJkZWdcIjogMSxcblx0XHRcdFwiZ3JhZFwiOiAzNjAgLyA0MDAsXG5cdFx0XHRcInJhZFwiOiAxODAgLyBNYXRoLlBJLFxuXHRcdFx0XCJ0dXJuXCI6IDM2MFxuXHRcdH1cblx0fSxcblx0dGltZToge1xuXHRcdHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXCJzXCIsIFwibXNcIl0pLFxuXHRcdGNvbXBhdGlibGU6IHRydWUsXG5cdFx0Y2Fub25pY2FsVW5pdDogXCJzXCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcInNcIjogMSxcblx0XHRcdFwibXNcIjogMSAvIDFlM1xuXHRcdH1cblx0fSxcblx0ZnJlcXVlbmN5OiB7XG5cdFx0dW5pdHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcImh6XCIsIFwia2h6XCJdKSxcblx0XHRjb21wYXRpYmxlOiB0cnVlLFxuXHRcdGNhbm9uaWNhbFVuaXQ6IFwiaHpcIixcblx0XHRyYXRpb3M6IHtcblx0XHRcdFwiaHpcIjogMSxcblx0XHRcdFwia2h6XCI6IDFlM1xuXHRcdH1cblx0fSxcblx0cmVzb2x1dGlvbjoge1xuXHRcdHVuaXRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XHRcImRwaVwiLFxuXHRcdFx0XCJkcGNtXCIsXG5cdFx0XHRcImRwcHhcIlxuXHRcdF0pLFxuXHRcdGNvbXBhdGlibGU6IHRydWUsXG5cdFx0Y2Fub25pY2FsVW5pdDogXCJkcHB4XCIsXG5cdFx0cmF0aW9zOiB7XG5cdFx0XHRcImRwaVwiOiAxIC8gOTYsXG5cdFx0XHRcImRwY21cIjogMi41NCAvIDk2LFxuXHRcdFx0XCJkcHB4XCI6IDFcblx0XHR9XG5cdH1cbn07XG52YXIgTEVOR1RIX1VOSVRTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHQuLi51bml0R3JvdXBzLmZvbnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMsXG5cdC4uLnVuaXRHcm91cHMudmlld3BvcnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMsXG5cdC4uLnVuaXRHcm91cHMuYWJzb2x1dGVMZW5ndGhzLnVuaXRzXG5dKTtcbnZhciBBTkdMRV9VTklUUyA9IHVuaXRHcm91cHMuYW5nbGUudW5pdHM7XG52YXIgVElNRV9VTklUUyA9IHVuaXRHcm91cHMudGltZS51bml0cztcbnZhciBGUkVRVUVOQ1lfVU5JVFMgPSB1bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cztcbnZhciBSRVNPTFVUSU9OX1VOSVRTID0gdW5pdEdyb3Vwcy5yZXNvbHV0aW9uLnVuaXRzO1xudmFyIEFCU09MVVRFX1VOSVRTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHQuLi51bml0R3JvdXBzLmFic29sdXRlTGVuZ3Rocy51bml0cyxcblx0Li4udW5pdEdyb3Vwcy5hbmdsZS51bml0cyxcblx0Li4udW5pdEdyb3Vwcy50aW1lLnVuaXRzLFxuXHQuLi51bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cyxcblx0Li4udW5pdEdyb3Vwcy5yZXNvbHV0aW9uLnVuaXRzXG5dKTtcbnZhciB1bml0VG9Db21wYXRpYmxlVW5pdHNNYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuZm9yIChjb25zdCBncm91cCBvZiBPYmplY3QudmFsdWVzKHVuaXRHcm91cHMpKSB7XG5cdGlmICghZ3JvdXAuY29tcGF0aWJsZSkgY29udGludWU7XG5cdGZvciAoY29uc3QgdW5pdCBvZiBncm91cC51bml0cykgdW5pdFRvQ29tcGF0aWJsZVVuaXRzTWFwLnNldCh1bml0LCBncm91cCk7XG59XG5mdW5jdGlvbiBnZXRTZXRPZkNvbXBhdGlibGVVbml0cyh1bml0KSB7XG5cdHJldHVybiB1bml0VG9Db21wYXRpYmxlVW5pdHNNYXAuZ2V0KHVuaXQudG9Mb3dlckNhc2UoKSk7XG59XG5mdW5jdGlvbiBjb252ZXJ0Q1NTVW5pdFZhbHVlKGNzc1VuaXRWYWx1ZSwgdW5pdCkge1xuXHRjb25zdCBub3JtYWxpemVkT2xkID0gY3NzVW5pdFZhbHVlLnVuaXQgPT09IFwiJVwiIHx8IGNzc1VuaXRWYWx1ZS51bml0ID09PSBcInBlcmNlbnRcIiA/IFwicGVyY2VudFwiIDogY3NzVW5pdFZhbHVlLnVuaXQudG9Mb3dlckNhc2UoKTtcblx0Y29uc3Qgbm9ybWFsaXplZE5ldyA9IHVuaXQgPT09IFwiJVwiIHx8IHVuaXQgPT09IFwicGVyY2VudFwiID8gXCJwZXJjZW50XCIgOiB1bml0LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChub3JtYWxpemVkT2xkID09PSBub3JtYWxpemVkTmV3KSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKGNzc1VuaXRWYWx1ZS52YWx1ZSwgdW5pdCk7XG5cdGNvbnN0IG9sZFVuaXQgPSBjc3NVbml0VmFsdWUudW5pdC50b0xvd2VyQ2FzZSgpO1xuXHRjb25zdCBvbGRWYWx1ZSA9IGNzc1VuaXRWYWx1ZS52YWx1ZTtcblx0Y29uc3Qgb2xkQ29tcGF0aWJsZVVuaXRHcm91cCA9IGdldFNldE9mQ29tcGF0aWJsZVVuaXRzKG9sZFVuaXQpO1xuXHRjb25zdCBjb21wYXRpYmxlVW5pdEdyb3VwID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHMobm9ybWFsaXplZE5ldyk7XG5cdGlmICghY29tcGF0aWJsZVVuaXRHcm91cCB8fCBvbGRDb21wYXRpYmxlVW5pdEdyb3VwICE9PSBjb21wYXRpYmxlVW5pdEdyb3VwKSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShvbGRWYWx1ZSAqIGNvbXBhdGlibGVVbml0R3JvdXAucmF0aW9zW29sZFVuaXRdIC8gY29tcGF0aWJsZVVuaXRHcm91cC5yYXRpb3Nbbm9ybWFsaXplZE5ld10sIHVuaXQpO1xufVxuZnVuY3Rpb24gY3JlYXRlQVR5cGUodW5pdCkge1xuXHRjb25zdCBsb3dlclVuaXQgPSB1bml0LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChsb3dlclVuaXQgPT09IFwibnVtYmVyXCIpIHJldHVybiB7fTtcblx0ZWxzZSBpZiAobG93ZXJVbml0ID09PSBcInBlcmNlbnRcIiB8fCBsb3dlclVuaXQgPT09IFwiJVwiKSByZXR1cm4geyBcInBlcmNlbnRcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmFic29sdXRlTGVuZ3Rocy51bml0cy5oYXMobG93ZXJVbml0KSB8fCB1bml0R3JvdXBzLmZvbnRSZWxhdGl2ZUxlbmd0aHMudW5pdHMuaGFzKGxvd2VyVW5pdCkgfHwgdW5pdEdyb3Vwcy52aWV3cG9ydFJlbGF0aXZlTGVuZ3Rocy51bml0cy5oYXMobG93ZXJVbml0KSkgcmV0dXJuIHsgXCJsZW5ndGhcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmFuZ2xlLnVuaXRzLmhhcyhsb3dlclVuaXQpKSByZXR1cm4geyBcImFuZ2xlXCI6IDEgfTtcblx0ZWxzZSBpZiAodW5pdEdyb3Vwcy50aW1lLnVuaXRzLmhhcyhsb3dlclVuaXQpKSByZXR1cm4geyBcInRpbWVcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLmZyZXF1ZW5jeS51bml0cy5oYXMobG93ZXJVbml0KSkgcmV0dXJuIHsgXCJmcmVxdWVuY3lcIjogMSB9O1xuXHRlbHNlIGlmICh1bml0R3JvdXBzLnJlc29sdXRpb24udW5pdHMuaGFzKGxvd2VyVW5pdCkpIHJldHVybiB7IFwicmVzb2x1dGlvblwiOiAxIH07XG5cdGVsc2UgaWYgKGxvd2VyVW5pdCA9PT0gXCJmclwiKSByZXR1cm4geyBcImZsZXhcIjogMSB9O1xuXHRlbHNlIHJldHVybiBudWxsO1xufVxudmFyIENTU1VuaXRWYWx1ZSQxID0gY2xhc3MgX0NTU1VuaXRWYWx1ZSBleHRlbmRzIENTU051bWVyaWNWYWx1ZSB7XG5cdF92YWx1ZTtcblx0X3VuaXQ7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB1bml0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAodHlwZW9mIHZhbHVlICE9PSBcIm51bWJlclwiIHx8IGlzTmFOKHZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1VuaXRWYWx1ZSB2YWx1ZSBtdXN0IGJlIGEgbnVtYmVyXCIpO1xuXHRcdGlmICh0eXBlb2YgdW5pdCAhPT0gXCJzdHJpbmdcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1VuaXRWYWx1ZSB1bml0IG11c3QgYmUgYSBzdHJpbmdcIik7XG5cdFx0dGhpcy5fdmFsdWUgPSB2YWx1ZTtcblx0XHR0aGlzLl91bml0ID0gdW5pdC50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmICghY3JlYXRlQVR5cGUodGhpcy5fdW5pdCkpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVua25vd24gdW5pdDogJHt1bml0fWApO1xuXHR9XG5cdGdldCB2YWx1ZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1VuaXRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVW5pdFZhbHVlXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZTtcblx0fVxuXHRzZXQgdmFsdWUodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1VuaXRWYWx1ZVwiKTtcblx0XHRpZiAodHlwZW9mIHZhbCAhPT0gXCJudW1iZXJcIiB8fCBpc05hTih2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTVW5pdFZhbHVlIHZhbHVlIG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5fdmFsdWUgPSB2YWw7XG5cdH1cblx0Z2V0IHVuaXQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1VuaXRWYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdW5pdDtcblx0fVxuXHR0eXBlKCkge1xuXHRcdHJldHVybiBjcmVhdGVBVHlwZSh0aGlzLnVuaXQpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGxldCBzID0gXCJcIjtcblx0XHRsZXQgd3JhcEluQ2FsYyA9IGZhbHNlO1xuXHRcdGlmIChtaW5pbXVtIGluc3RhbmNlb2YgX0NTU1VuaXRWYWx1ZSkge1xuXHRcdFx0aWYgKHRoaXMudW5pdCA9PT0gbWluaW11bS51bml0KSB7XG5cdFx0XHRcdGlmICh0aGlzLnZhbHVlIDwgbWluaW11bS52YWx1ZSkgd3JhcEluQ2FsYyA9IHRydWU7XG5cdFx0XHR9IGVsc2UgaWYgKG1pbmltdW0udmFsdWUgPT09IDAgJiYgdGhpcy52YWx1ZSA8IDApIHdyYXBJbkNhbGMgPSB0cnVlO1xuXHRcdFx0ZWxzZSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKG1heGltdW0gaW5zdGFuY2VvZiBfQ1NTVW5pdFZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy51bml0ID09PSBtYXhpbXVtLnVuaXQpIHtcblx0XHRcdFx0aWYgKHRoaXMudmFsdWUgPiBtYXhpbXVtLnZhbHVlKSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSBpZiAobWF4aW11bS52YWx1ZSA9PT0gMCAmJiB0aGlzLnZhbHVlID4gMCkgd3JhcEluQ2FsYyA9IHRydWU7XG5cdFx0XHRlbHNlIHdyYXBJbkNhbGMgPSB0cnVlO1xuXHRcdH1cblx0XHRpZiAobWluaW11bSAmJiAhKG1pbmltdW0gaW5zdGFuY2VvZiBfQ1NTVW5pdFZhbHVlKSB8fCBtYXhpbXVtICYmICEobWF4aW11bSBpbnN0YW5jZW9mIF9DU1NVbml0VmFsdWUpKSB3cmFwSW5DYWxjID0gdHJ1ZTtcblx0XHRjb25zdCBuZWVkc1BhcmVucyA9ICF3cmFwSW5DYWxjICYmIGluUHJvZHVjdE5lZ2F0ZUludmVydCAmJiB0aGlzLnZhbHVlIDwgMDtcblx0XHRpZiAobmVlZHNQYXJlbnMpIHMgKz0gXCIoXCI7XG5cdFx0aWYgKHRoaXMudW5pdCA9PT0gXCJudW1iZXJcIikgcyArPSBgJHt0aGlzLnZhbHVlfWA7XG5cdFx0ZWxzZSBpZiAodGhpcy51bml0ID09PSBcInBlcmNlbnRcIikgcyArPSBgJHt0aGlzLnZhbHVlfSVgO1xuXHRcdGVsc2UgcyArPSBgJHt0aGlzLnZhbHVlfSR7dGhpcy51bml0fWA7XG5cdFx0aWYgKG5lZWRzUGFyZW5zKSBzICs9IFwiKVwiO1xuXHRcdGlmICh3cmFwSW5DYWxjKSByZXR1cm4gYGNhbGMoJHtzfSlgO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU051bWVyaWNBcnJheSA9IGNsYXNzIF9DU1NOdW1lcmljQXJyYXkge1xuXHRfdmFsdWVzO1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZXMpIHtcblx0XHR0aGlzLl92YWx1ZXMgPSBbLi4udmFsdWVzXTtcblx0fVxuXHRnZXQgbGVuZ3RoKCkge1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXMubGVuZ3RoO1xuXHR9XG5cdHN0YXRpYyBjcmVhdGUodmFsdWVzKSB7XG5cdFx0Y29uc3QgaW5zdGFuY2UgPSBuZXcgX0NTU051bWVyaWNBcnJheSh2YWx1ZXMpO1xuXHRcdHJldHVybiBuZXcgUHJveHkoaW5zdGFuY2UsIHsgZ2V0KHRhcmdldCwgcHJvcCwgcmVjZWl2ZXIpIHtcblx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRjb25zdCBpbmRleCA9IE51bWJlcihwcm9wKTtcblx0XHRcdFx0aWYgKE51bWJlci5pc0ludGVnZXIoaW5kZXgpICYmIGluZGV4ID49IDAgJiYgaW5kZXggPCB0YXJnZXQuX3ZhbHVlcy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX3ZhbHVlc1tpbmRleF07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcik7XG5cdFx0fSB9KTtcblx0fVxuXHQqW1N5bWJvbC5pdGVyYXRvcl0oKSB7XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdGhpcy5fdmFsdWVzKSB5aWVsZCB2YWw7XG5cdH1cblx0Zm9yRWFjaChjYWxsYmFja2ZuLCB0aGlzQXJnKSB7XG5cdFx0dGhpcy5fdmFsdWVzLmZvckVhY2goKHZhbCwgaW5kZXgpID0+IGNhbGxiYWNrZm4uY2FsbCh0aGlzQXJnLCB2YWwsIGluZGV4LCB0aGlzKSk7XG5cdH1cblx0ZW50cmllcygpIHtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzLmVudHJpZXMoKTtcblx0fVxuXHRrZXlzKCkge1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXMua2V5cygpO1xuXHR9XG5cdHZhbHVlcygpIHtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzLnZhbHVlcygpO1xuXHR9XG59O1xudmFyIENTU01hdGhWYWx1ZSA9IGNsYXNzIF9DU1NNYXRoVmFsdWUgZXh0ZW5kcyBDU1NOdW1lcmljVmFsdWUge1xuXHRjb25zdHJ1Y3RvcigpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTTWF0aFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTTWF0aFZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRnZXQgb3BlcmF0b3IoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhWYWx1ZVwiKTtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKFwiQWJzdHJhY3QgcHJvcGVydHlcIik7XG5cdH1cbn07XG5mdW5jdGlvbiBjaGVja0FuZENyZWF0ZVZhbHVlcyhvcGVyYXRvck5hbWUsIGFyZ3MpIHtcblx0Y29uc3QgdmFsdWVzID0gYXJncy5tYXAodG9OdW1lcmljVmFsdWUpO1xuXHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgJHtvcGVyYXRvck5hbWV9IHJlcXVpcmVzIGF0IGxlYXN0IG9uZSBhcmd1bWVudGAsIFwiU3ludGF4RXJyb3JcIik7XG5cdHJldHVybiBDU1NOdW1lcmljQXJyYXkuY3JlYXRlKHZhbHVlcyk7XG59XG52YXIgY2Fub25pY2FsVW5pdHMgPSB7XG5cdGxlbmd0aDogXCJweFwiLFxuXHRhbmdsZTogXCJkZWdcIixcblx0dGltZTogXCJzXCIsXG5cdGZyZXF1ZW5jeTogXCJoelwiLFxuXHRyZXNvbHV0aW9uOiBcImRwcHhcIlxufTtcbmZ1bmN0aW9uIHRvQ2Fub25pY2FsKHZhbCkge1xuXHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgQUJTT0xVVEVfVU5JVFMuaGFzKHZhbC51bml0KSkge1xuXHRcdGNvbnN0IHR5cGUgPSB2YWwudHlwZSgpO1xuXHRcdGZvciAoY29uc3QgW2RpbSwgY2Fub25pY2FsXSBvZiBPYmplY3QuZW50cmllcyhjYW5vbmljYWxVbml0cykpIGlmICh0eXBlW2RpbV0gPT09IDEpIHRyeSB7XG5cdFx0XHRyZXR1cm4gdmFsLnRvKGNhbm9uaWNhbCk7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0cmV0dXJuIHZhbDtcblx0XHR9XG5cdH1cblx0cmV0dXJuIHZhbDtcbn1cbmZ1bmN0aW9uIGNvbXBhcmVUZXJtcyhhLCBiKSB7XG5cdGNvbnN0IGdldE9yZGVyID0gKHZhbCkgPT4ge1xuXHRcdGNvbnN0IHQgPSB2YWwudHlwZSgpO1xuXHRcdGlmIChPYmplY3Qua2V5cyh0KS5ldmVyeSgoaykgPT4ge1xuXHRcdFx0aWYgKGsgPT09IFwicGVyY2VudEhpbnRcIikgcmV0dXJuIHRba10gPT09IHZvaWQgMDtcblx0XHRcdHJldHVybiB0W2tdID09PSAwO1xuXHRcdH0pKSByZXR1cm4gMTtcblx0XHRpZiAodC5wZXJjZW50ID09PSAxKSByZXR1cm4gMjtcblx0XHRyZXR1cm4gMztcblx0fTtcblx0Y29uc3Qgb3JkZXJBID0gZ2V0T3JkZXIoYSk7XG5cdGNvbnN0IG9yZGVyQiA9IGdldE9yZGVyKGIpO1xuXHRpZiAob3JkZXJBICE9PSBvcmRlckIpIHJldHVybiBvcmRlckEgLSBvcmRlckI7XG5cdGlmIChhIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgYiBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0aWYgKG9yZGVyQSA9PT0gMykgcmV0dXJuIGEudW5pdC5sb2NhbGVDb21wYXJlKGIudW5pdCk7XG5cdH1cblx0cmV0dXJuIDA7XG59XG52YXIgQ1NTTWF0aFN1bSA9IGNsYXNzIF9DU1NNYXRoU3VtIGV4dGVuZHMgQ1NTTWF0aFZhbHVlIHtcblx0X3ZhbHVlcztcblx0Y29uc3RydWN0b3IoLi4uYXJncykge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5fdmFsdWVzID0gY2hlY2tBbmRDcmVhdGVWYWx1ZXMoXCJDU1NNYXRoU3VtXCIsIGFyZ3MpO1xuXHRcdHRoaXMudHlwZSgpO1xuXHR9XG5cdGdldCB2YWx1ZXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoU3VtKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoU3VtXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZXM7XG5cdH1cblx0Z2V0IG9wZXJhdG9yKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aFN1bSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aFN1bVwiKTtcblx0XHRyZXR1cm4gXCJzdW1cIjtcblx0fVxuXHR0eXBlKCkge1xuXHRcdGxldCBjdXJyZW50VHlwZSA9IHRoaXMudmFsdWVzWzBdLnR5cGUoKTtcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHRoaXMudmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0VHlwZSA9IHRoaXMudmFsdWVzW2ldLnR5cGUoKTtcblx0XHRcdGNvbnN0IGFkZGVkVHlwZSA9IGFkZFR5cGVzKGN1cnJlbnRUeXBlLCBuZXh0VHlwZSk7XG5cdFx0XHRpZiAoIWFkZGVkVHlwZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU051bWVyaWNWYWx1ZXMgYXJlIG5vdCBvZiBjb21wYXRpYmxlIHR5cGVzIGZvciBhZGRpdGlvblwiKTtcblx0XHRcdGN1cnJlbnRUeXBlID0gYWRkZWRUeXBlO1xuXHRcdH1cblx0XHRyZXR1cm4gY3VycmVudFR5cGU7XG5cdH1cblx0X3NlcmlhbGl6ZShuZXN0ZWQsIHBhcmVuTGVzcywgbWluaW11bSwgbWF4aW11bSwgaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoU3VtKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoU3VtXCIpO1xuXHRcdGxldCBzID0gXCJcIjtcblx0XHRpZiAocGFyZW5MZXNzKSB7fSBlbHNlIGlmIChuZXN0ZWQpIHMgKz0gXCIoXCI7XG5cdFx0ZWxzZSBzICs9IFwiY2FsYyhcIjtcblx0XHRjb25zdCBwcm9jZXNzZWRWYWx1ZXMgPSBBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAodG9DYW5vbmljYWwpLnNvcnQoY29tcGFyZVRlcm1zKTtcblx0XHRzICs9IHByb2Nlc3NlZFZhbHVlc1swXS5fc2VyaWFsaXplKHRydWUsIGZhbHNlLCB2b2lkIDAsIHZvaWQgMCwgZmFsc2UpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgcHJvY2Vzc2VkVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBhcmcgPSBwcm9jZXNzZWRWYWx1ZXNbaV07XG5cdFx0XHRpZiAoYXJnIGluc3RhbmNlb2YgQ1NTTWF0aFZhbHVlICYmIGFyZy5vcGVyYXRvciA9PT0gXCJuZWdhdGVcIikge1xuXHRcdFx0XHRzICs9IFwiIC0gXCI7XG5cdFx0XHRcdHMgKz0gYXJnLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9IGVsc2UgaWYgKFwidmFsdWVcIiBpbiBhcmcgJiYgXCJ1bml0XCIgaW4gYXJnICYmIHR5cGVvZiBhcmcudmFsdWUgPT09IFwibnVtYmVyXCIgJiYgYXJnLnZhbHVlIDwgMCkge1xuXHRcdFx0XHRzICs9IFwiIC0gXCI7XG5cdFx0XHRcdGNvbnN0IG5lZ2F0ZWQgPSBuZXcgYXJnLmNvbnN0cnVjdG9yKC1hcmcudmFsdWUsIGFyZy51bml0KTtcblx0XHRcdFx0cyArPSBuZWdhdGVkLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRzICs9IFwiICsgXCI7XG5cdFx0XHRcdHMgKz0gYXJnLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmICghcGFyZW5MZXNzKSBzICs9IFwiKVwiO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU01hdGhJbnZlcnQgPSBjbGFzcyBfQ1NTTWF0aEludmVydCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZTtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlID0gdG9OdW1lcmljVmFsdWUodmFsdWUpO1xuXHR9XG5cdGdldCB2YWx1ZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3ZhbHVlO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0cmV0dXJuIFwiaW52ZXJ0XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRjb25zdCB0ID0gdGhpcy52YWx1ZS50eXBlKCk7XG5cdFx0Y29uc3QgcmVzdWx0ID0ge307XG5cdFx0Zm9yIChjb25zdCBrIG9mIFtcblx0XHRcdFwibGVuZ3RoXCIsXG5cdFx0XHRcImFuZ2xlXCIsXG5cdFx0XHRcInRpbWVcIixcblx0XHRcdFwiZnJlcXVlbmN5XCIsXG5cdFx0XHRcInJlc29sdXRpb25cIixcblx0XHRcdFwiZmxleFwiLFxuXHRcdFx0XCJwZXJjZW50XCJcblx0XHRdKSBpZiAodFtrXSAhPT0gdm9pZCAwICYmIHRba10gIT09IDApIHJlc3VsdFtrXSA9IC10W2tdO1xuXHRcdGlmICh0LnBlcmNlbnRIaW50ICE9PSB2b2lkIDApIHJlc3VsdC5wZXJjZW50SGludCA9IHQucGVyY2VudEhpbnQ7XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhJbnZlcnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhJbnZlcnRcIik7XG5cdFx0bGV0IHMgPSBcIlwiO1xuXHRcdGlmIChwYXJlbkxlc3MpIHt9IGVsc2UgaWYgKG5lc3RlZCkgcyArPSBcIihcIjtcblx0XHRlbHNlIHMgKz0gXCJjYWxjKFwiO1xuXHRcdHMgKz0gXCIxIC8gXCI7XG5cdFx0cyArPSB0aGlzLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCB0cnVlKTtcblx0XHRpZiAoIXBhcmVuTGVzcykgcyArPSBcIilcIjtcblx0XHRyZXR1cm4gcztcblx0fVxufTtcbnZhciBDU1NNYXRoUHJvZHVjdCA9IGNsYXNzIF9DU1NNYXRoUHJvZHVjdCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aFByb2R1Y3RcIiwgYXJncyk7XG5cdFx0dGhpcy50eXBlKCk7XG5cdH1cblx0Z2V0IHZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhQcm9kdWN0KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoUHJvZHVjdFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhQcm9kdWN0KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoUHJvZHVjdFwiKTtcblx0XHRyZXR1cm4gXCJwcm9kdWN0XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gY3JlYXRlRW1wdHlUeXBlKCk7XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdGhpcy52YWx1ZXMpIHtcblx0XHRcdGNvbnN0IG5leHRUeXBlID0gbXVsdGlwbHlUeXBlcyhyZXN1bHQsIHZhbC50eXBlKCkpO1xuXHRcdFx0aWYgKCFuZXh0VHlwZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkluY29tcGF0aWJsZSBwZXJjZW50IGhpbnRzXCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dFR5cGU7XG5cdFx0fVxuXHRcdHJldHVybiByZXN1bHQ7XG5cdH1cblx0X3NlcmlhbGl6ZShuZXN0ZWQsIHBhcmVuTGVzcywgbWluaW11bSwgbWF4aW11bSwgaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoUHJvZHVjdCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aFByb2R1Y3RcIik7XG5cdFx0bGV0IHMgPSBcIlwiO1xuXHRcdGlmIChwYXJlbkxlc3MpIHt9IGVsc2UgaWYgKG5lc3RlZCkgcyArPSBcIihcIjtcblx0XHRlbHNlIHMgKz0gXCJjYWxjKFwiO1xuXHRcdGNvbnN0IHZhbHVlcyA9IEFycmF5LmZyb20odGhpcy52YWx1ZXMpLm1hcCh0b0Nhbm9uaWNhbCk7XG5cdFx0Y29uc3QgdW5pdFZhbHVlcyA9IFtdO1xuXHRcdGNvbnN0IG90aGVyVmFsdWVzID0gW107XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHZhbCA9IHZhbHVlc1tpXTtcblx0XHRcdGlmICh2YWwgaW5zdGFuY2VvZiBDU1NNYXRoVmFsdWUpIG90aGVyVmFsdWVzLnB1c2goe1xuXHRcdFx0XHR2YWwsXG5cdFx0XHRcdGluZGV4OiBpXG5cdFx0XHR9KTtcblx0XHRcdGVsc2UgdW5pdFZhbHVlcy5wdXNoKHtcblx0XHRcdFx0dmFsLFxuXHRcdFx0XHRpbmRleDogaVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdHVuaXRWYWx1ZXMuc29ydCgoYSwgYikgPT4gY29tcGFyZVRlcm1zKGEudmFsLCBiLnZhbCkpO1xuXHRcdGNvbnN0IHByb2Nlc3NlZFZhbHVlcyA9IG5ldyBBcnJheSh2YWx1ZXMubGVuZ3RoKTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2Ygb3RoZXJWYWx1ZXMpIHByb2Nlc3NlZFZhbHVlc1tpdGVtLmluZGV4XSA9IGl0ZW0udmFsO1xuXHRcdGxldCB1bml0SWR4ID0gMDtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHByb2Nlc3NlZFZhbHVlcy5sZW5ndGg7IGkrKykgaWYgKHByb2Nlc3NlZFZhbHVlc1tpXSA9PT0gdm9pZCAwKSB7XG5cdFx0XHRwcm9jZXNzZWRWYWx1ZXNbaV0gPSB1bml0VmFsdWVzW3VuaXRJZHhdLnZhbDtcblx0XHRcdHVuaXRJZHgrKztcblx0XHR9XG5cdFx0cyArPSBwcm9jZXNzZWRWYWx1ZXNbMF0uX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgcHJvY2Vzc2VkVmFsdWVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCB2YWwgPSBwcm9jZXNzZWRWYWx1ZXNbaV07XG5cdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTTWF0aEludmVydCkge1xuXHRcdFx0XHRzICs9IFwiIC8gXCI7XG5cdFx0XHRcdHMgKz0gdmFsLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgZmFsc2UsIHZvaWQgMCwgdm9pZCAwLCB0cnVlKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHMgKz0gXCIgKiBcIjtcblx0XHRcdFx0cyArPSB2YWwuX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAoIXBhcmVuTGVzcykgcyArPSBcIilcIjtcblx0XHRyZXR1cm4gcztcblx0fVxufTtcbnZhciBDU1NNYXRoTmVnYXRlID0gY2xhc3MgX0NTU01hdGhOZWdhdGUgZXh0ZW5kcyBDU1NNYXRoVmFsdWUge1xuXHRfdmFsdWU7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl92YWx1ZSA9IHRvTnVtZXJpY1ZhbHVlKHZhbHVlKTtcblx0fVxuXHRnZXQgdmFsdWUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoTmVnYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoTmVnYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl92YWx1ZTtcblx0fVxuXHRnZXQgb3BlcmF0b3IoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoTmVnYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoTmVnYXRlXCIpO1xuXHRcdHJldHVybiBcIm5lZ2F0ZVwiO1xuXHR9XG5cdHR5cGUoKSB7XG5cdFx0cmV0dXJuIHRoaXMudmFsdWUudHlwZSgpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE5lZ2F0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE5lZ2F0ZVwiKTtcblx0XHRsZXQgcyA9IFwiXCI7XG5cdFx0aWYgKHBhcmVuTGVzcykge30gZWxzZSBpZiAobmVzdGVkKSBzICs9IFwiKFwiO1xuXHRcdGVsc2UgcyArPSBcImNhbGMoXCI7XG5cdFx0cyArPSBcIi1cIjtcblx0XHRzICs9IHRoaXMudmFsdWUuX3NlcmlhbGl6ZSh0cnVlLCBmYWxzZSwgdm9pZCAwLCB2b2lkIDAsIHRydWUpO1xuXHRcdGlmICghcGFyZW5MZXNzKSBzICs9IFwiKVwiO1xuXHRcdHJldHVybiBzO1xuXHR9XG59O1xudmFyIENTU01hdGhNaW4gPSBjbGFzcyBfQ1NTTWF0aE1pbiBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aE1pblwiLCBhcmdzKTtcblx0XHR0aGlzLnR5cGUoKTtcblx0fVxuXHRnZXQgdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE1pbikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE1pblwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNaW4pKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNaW5cIik7XG5cdFx0cmV0dXJuIFwibWluXCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gdGhpcy52YWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy52YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IG5leHQgPSBhZGRUeXBlcyhyZXN1bHQsIHRoaXMudmFsdWVzW2ldLnR5cGUoKSk7XG5cdFx0XHRpZiAoIW5leHQpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWluXCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNaW4pKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNaW5cIik7XG5cdFx0cmV0dXJuIGBtaW4oJHtBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAoKHZhbCkgPT4gdmFsLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKSkuam9pbihcIiwgXCIpfSlgO1xuXHR9XG59O1xudmFyIENTU01hdGhNYXggPSBjbGFzcyBfQ1NTTWF0aE1heCBleHRlbmRzIENTU01hdGhWYWx1ZSB7XG5cdF92YWx1ZXM7XG5cdGNvbnN0cnVjdG9yKC4uLmFyZ3MpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuX3ZhbHVlcyA9IGNoZWNrQW5kQ3JlYXRlVmFsdWVzKFwiQ1NTTWF0aE1heFwiLCBhcmdzKTtcblx0XHR0aGlzLnR5cGUoKTtcblx0fVxuXHRnZXQgdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aE1heCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aE1heFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWVzO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNYXgpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNYXhcIik7XG5cdFx0cmV0dXJuIFwibWF4XCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRsZXQgcmVzdWx0ID0gdGhpcy52YWx1ZXNbMF0udHlwZSgpO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy52YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IG5leHQgPSBhZGRUeXBlcyhyZXN1bHQsIHRoaXMudmFsdWVzW2ldLnR5cGUoKSk7XG5cdFx0XHRpZiAoIW5leHQpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NOdW1lcmljVmFsdWVzIGFyZSBub3Qgb2YgY29tcGF0aWJsZSB0eXBlcyBmb3IgbWF4XCIpO1xuXHRcdFx0cmVzdWx0ID0gbmV4dDtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fVxuXHRfc2VyaWFsaXplKG5lc3RlZCwgcGFyZW5MZXNzLCBtaW5pbXVtLCBtYXhpbXVtLCBpblByb2R1Y3ROZWdhdGVJbnZlcnQpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhNYXgpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhNYXhcIik7XG5cdFx0cmV0dXJuIGBtYXgoJHtBcnJheS5mcm9tKHRoaXMudmFsdWVzKS5tYXAoKHZhbCkgPT4gdmFsLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKSkuam9pbihcIiwgXCIpfSlgO1xuXHR9XG59O1xudmFyIENTU01hdGhDbGFtcCA9IGNsYXNzIF9DU1NNYXRoQ2xhbXAgZXh0ZW5kcyBDU1NNYXRoVmFsdWUge1xuXHRfbG93ZXI7XG5cdF92YWx1ZTtcblx0X3VwcGVyO1xuXHRjb25zdHJ1Y3Rvcihsb3dlciwgdmFsdWUsIHVwcGVyKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLl9sb3dlciA9IHRvTnVtZXJpY1ZhbHVlKGxvd2VyKTtcblx0XHR0aGlzLl92YWx1ZSA9IHRvTnVtZXJpY1ZhbHVlKHZhbHVlKTtcblx0XHR0aGlzLl91cHBlciA9IHRvTnVtZXJpY1ZhbHVlKHVwcGVyKTtcblx0XHRjb25zdCB0TCA9IHRoaXMuX2xvd2VyLnR5cGUoKTtcblx0XHRjb25zdCB0ViA9IHRoaXMuX3ZhbHVlLnR5cGUoKTtcblx0XHRjb25zdCB0VSA9IHRoaXMuX3VwcGVyLnR5cGUoKTtcblx0XHRjb25zdCB0TFYgPSBhZGRUeXBlcyh0TCwgdFYpO1xuXHRcdGlmICghdExWIHx8ICFhZGRUeXBlcyh0TFYsIHRVKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU01hdGhDbGFtcCBhcmd1bWVudHMgbXVzdCBiZSBvZiBjb21wYXRpYmxlIHR5cGVzXCIpO1xuXHR9XG5cdGdldCBsb3dlcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhDbGFtcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aENsYW1wXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sb3dlcjtcblx0fVxuXHRnZXQgdmFsdWUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRoQ2xhbXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdGhDbGFtcFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fdmFsdWU7XG5cdH1cblx0Z2V0IHVwcGVyKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aENsYW1wKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoQ2xhbXBcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3VwcGVyO1xuXHR9XG5cdGdldCBvcGVyYXRvcigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdGhDbGFtcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0aENsYW1wXCIpO1xuXHRcdHJldHVybiBcImNsYW1wXCI7XG5cdH1cblx0dHlwZSgpIHtcblx0XHRyZXR1cm4gYWRkVHlwZXMoYWRkVHlwZXModGhpcy5sb3dlci50eXBlKCksIHRoaXMudmFsdWUudHlwZSgpKSwgdGhpcy51cHBlci50eXBlKCkpO1xuXHR9XG5cdF9zZXJpYWxpemUobmVzdGVkLCBwYXJlbkxlc3MsIG1pbmltdW0sIG1heGltdW0sIGluUHJvZHVjdE5lZ2F0ZUludmVydCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0aENsYW1wKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRoQ2xhbXBcIik7XG5cdFx0cmV0dXJuIGBjbGFtcCgke3RoaXMubG93ZXIuX3NlcmlhbGl6ZSh0cnVlLCB0cnVlLCB2b2lkIDAsIHZvaWQgMCwgZmFsc2UpfSwgJHt0aGlzLnZhbHVlLl9zZXJpYWxpemUodHJ1ZSwgdHJ1ZSwgdm9pZCAwLCB2b2lkIDAsIGZhbHNlKX0sICR7dGhpcy51cHBlci5fc2VyaWFsaXplKHRydWUsIHRydWUsIHZvaWQgMCwgdm9pZCAwLCBmYWxzZSl9KWA7XG5cdH1cbn07XG52YXIgVG9rZW4gPSBjbGFzcyB7fTtcbnZhciBJZGVudFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIEZ1bmN0aW9uVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMudmFsdWUgPSB2YWx1ZTtcblx0fVxuXHR2YWx1ZTtcbn07XG52YXIgQXRLZXl3b3JkVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHtcblx0Y29uc3RydWN0b3IodmFsdWUpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMudmFsdWUgPSB2YWx1ZTtcblx0fVxuXHR2YWx1ZTtcbn07XG52YXIgSGFzaFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB0eXBlID0gXCJ1bnJlc3RyaWN0ZWRcIikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHRcdHRoaXMudHlwZSA9IHR5cGU7XG5cdH1cblx0dmFsdWU7XG5cdHR5cGU7XG59O1xudmFyIFN0cmluZ1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIEJhZFN0cmluZ1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBVcmxUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHR9XG5cdHZhbHVlO1xufTtcbnZhciBCYWRVcmxUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgRGVsaW1Ub2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHR9XG5cdHZhbHVlO1xufTtcbnZhciBOdW1iZXJUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSwgdHlwZSA9IFwiaW50ZWdlclwiKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy50eXBlID0gdHlwZTtcblx0fVxuXHR2YWx1ZTtcblx0dHlwZTtcbn07XG52YXIgUGVyY2VudGFnZVRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdH1cblx0dmFsdWU7XG59O1xudmFyIERpbWVuc2lvblRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCB0eXBlLCB1bml0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy50eXBlID0gdHlwZTtcblx0XHR0aGlzLnVuaXQgPSB1bml0O1xuXHR9XG5cdHZhbHVlO1xuXHR0eXBlO1xuXHR1bml0O1xufTtcbnZhciBXaGl0ZXNwYWNlVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIENET1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBDRENUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgQ29sb25Ub2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgU2VtaWNvbG9uVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIENvbW1hVG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIExlZnRTcXVhcmVCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIFJpZ2h0U3F1YXJlQnJhY2tldFRva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBMZWZ0UGFyZW50aGVzaXNUb2tlbiA9IGNsYXNzIGV4dGVuZHMgVG9rZW4ge307XG52YXIgUmlnaHRQYXJlbnRoZXNpc1Rva2VuID0gY2xhc3MgZXh0ZW5kcyBUb2tlbiB7fTtcbnZhciBMZWZ0Q3VybHlCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIFJpZ2h0Q3VybHlCcmFja2V0VG9rZW4gPSBjbGFzcyBleHRlbmRzIFRva2VuIHt9O1xudmFyIElucHV0U3RyZWFtID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihpbnB1dCkge1xuXHRcdHRoaXMuaW5wdXQgPSBpbnB1dDtcblx0fVxuXHRpbnB1dDtcblx0aW5kZXggPSAwO1xuXHRjb25zdW1lKCkge1xuXHRcdGNvbnN0IGNvZGVQb2ludCA9IHRoaXMuaW5wdXQuY29kZVBvaW50QXQodGhpcy5pbmRleCk7XG5cdFx0aWYgKHR5cGVvZiBjb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHRoaXMuaW5kZXggKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoY29kZVBvaW50KS5sZW5ndGg7XG5cdFx0cmV0dXJuIGNvZGVQb2ludDtcblx0fVxuXHRyZWNvbnN1bWUoY29kZVBvaW50KSB7XG5cdFx0aWYgKHR5cGVvZiBjb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHRoaXMuaW5kZXggLT0gU3RyaW5nLmZyb21Db2RlUG9pbnQoY29kZVBvaW50KS5sZW5ndGg7XG5cdH1cblx0cGVlaygpIHtcblx0XHRjb25zdCBjb2RlUG9pbnRzID0gW107XG5cdFx0bGV0IHBvc2l0aW9uID0gdGhpcy5pbmRleDtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IDMgJiYgcG9zaXRpb24gPCB0aGlzLmlucHV0Lmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBuZXh0Q29kZVBvaW50ID0gdGhpcy5pbnB1dC5jb2RlUG9pbnRBdChwb3NpdGlvbik7XG5cdFx0XHRjb2RlUG9pbnRzLnB1c2gobmV4dENvZGVQb2ludCk7XG5cdFx0XHRpZiAodHlwZW9mIG5leHRDb2RlUG9pbnQgIT09IFwidW5kZWZpbmVkXCIpIHBvc2l0aW9uICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KG5leHRDb2RlUG9pbnQpLmxlbmd0aDtcblx0XHRcdGVsc2UgYnJlYWs7XG5cdFx0fVxuXHRcdHJldHVybiBjb2RlUG9pbnRzO1xuXHR9XG59O1xuZnVuY3Rpb24gaXNOZXdsaW5lKGNvZGVQb2ludCkge1xuXHRyZXR1cm4gY29kZVBvaW50ID09PSAxMDtcbn1cbmZ1bmN0aW9uIGlzV2hpdGVzcGFjZShjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzTmV3bGluZShjb2RlUG9pbnQpIHx8IGNvZGVQb2ludCA9PT0gOSB8fCBjb2RlUG9pbnQgPT09IDMyO1xufVxuZnVuY3Rpb24gaXNEaWdpdChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIHR5cGVvZiBjb2RlUG9pbnQgPT09IFwibnVtYmVyXCIgJiYgY29kZVBvaW50ID49IDQ4ICYmIGNvZGVQb2ludCA8PSA1Nztcbn1cbmZ1bmN0aW9uIGlzSGV4RGlnaXQoY29kZVBvaW50KSB7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ICE9PSBcIm51bWJlclwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBpc0RpZ2l0KGNvZGVQb2ludCkgfHwgY29kZVBvaW50ID49IDY1ICYmIGNvZGVQb2ludCA8PSA3MCB8fCBjb2RlUG9pbnQgPj0gOTcgJiYgY29kZVBvaW50IDw9IDEwMjtcbn1cbmZ1bmN0aW9uIGlzVXBwZXJjYXNlTGV0dGVyKGNvZGVQb2ludCkge1xuXHRyZXR1cm4gdHlwZW9mIGNvZGVQb2ludCA9PT0gXCJudW1iZXJcIiAmJiBjb2RlUG9pbnQgPj0gNjUgJiYgY29kZVBvaW50IDw9IDkwO1xufVxuZnVuY3Rpb24gaXNMb3dlcmNhc2VMZXR0ZXIoY29kZVBvaW50KSB7XG5cdHJldHVybiB0eXBlb2YgY29kZVBvaW50ID09PSBcIm51bWJlclwiICYmIGNvZGVQb2ludCA+PSA5NyAmJiBjb2RlUG9pbnQgPD0gMTIyO1xufVxuZnVuY3Rpb24gaXNMZXR0ZXIoY29kZVBvaW50KSB7XG5cdHJldHVybiBpc1VwcGVyY2FzZUxldHRlcihjb2RlUG9pbnQpIHx8IGlzTG93ZXJjYXNlTGV0dGVyKGNvZGVQb2ludCk7XG59XG5mdW5jdGlvbiBub25BU0NJSUNvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIHR5cGVvZiBjb2RlUG9pbnQgPT09IFwibnVtYmVyXCIgJiYgY29kZVBvaW50ID49IDEyODtcbn1cbmZ1bmN0aW9uIGlzSWRlbnRTdGFydENvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzTGV0dGVyKGNvZGVQb2ludCkgfHwgbm9uQVNDSUlDb2RlUG9pbnQoY29kZVBvaW50KSB8fCBjb2RlUG9pbnQgPT09IDk1O1xufVxuZnVuY3Rpb24gaXNJZGVudENvZGVQb2ludChjb2RlUG9pbnQpIHtcblx0cmV0dXJuIGlzSWRlbnRTdGFydENvZGVQb2ludChjb2RlUG9pbnQpIHx8IGlzRGlnaXQoY29kZVBvaW50KSB8fCBjb2RlUG9pbnQgPT09IDQ1O1xufVxuZnVuY3Rpb24gaXNOb25QcmludGFibGVDb2RlUG9pbnQoY29kZVBvaW50KSB7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ICE9PSBcIm51bWJlclwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBjb2RlUG9pbnQgPj0gMCAmJiBjb2RlUG9pbnQgPD0gOCB8fCBjb2RlUG9pbnQgPT09IDExIHx8IGNvZGVQb2ludCA+PSAxNCAmJiBjb2RlUG9pbnQgPD0gMzEgfHwgY29kZVBvaW50ID09PSAxMjc7XG59XG5mdW5jdGlvbiB2YWxpZEVzY2FwZShmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50KSB7XG5cdHJldHVybiBmaXJzdENvZGVQb2ludCA9PT0gOTIgJiYgIWlzTmV3bGluZShzZWNvbmRDb2RlUG9pbnQpO1xufVxuZnVuY3Rpb24gc3RhcnRzSWRlbnRTZXF1ZW5jZShmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50LCB0aGlyZENvZGVQb2ludCkge1xuXHRpZiAoZmlyc3RDb2RlUG9pbnQgPT09IDQ1KSByZXR1cm4gaXNJZGVudFN0YXJ0Q29kZVBvaW50KHNlY29uZENvZGVQb2ludCkgfHwgc2Vjb25kQ29kZVBvaW50ID09PSA0NSB8fCB2YWxpZEVzY2FwZShzZWNvbmRDb2RlUG9pbnQsIHRoaXJkQ29kZVBvaW50KTtcblx0ZWxzZSBpZiAoaXNJZGVudFN0YXJ0Q29kZVBvaW50KGZpcnN0Q29kZVBvaW50KSkgcmV0dXJuIHRydWU7XG5cdGVsc2UgaWYgKGZpcnN0Q29kZVBvaW50ID09PSA5MikgcmV0dXJuIHZhbGlkRXNjYXBlKGZpcnN0Q29kZVBvaW50LCBzZWNvbmRDb2RlUG9pbnQpO1xuXHRlbHNlIHJldHVybiBmYWxzZTtcbn1cbmZ1bmN0aW9uIHN0YXJ0c051bWJlcihmaXJzdENvZGVQb2ludCwgc2Vjb25kQ29kZVBvaW50LCB0aGlyZENvZGVQb2ludCkge1xuXHRpZiAoZmlyc3RDb2RlUG9pbnQgPT09IDQzIHx8IGZpcnN0Q29kZVBvaW50ID09PSA0NSkgcmV0dXJuIGlzRGlnaXQoc2Vjb25kQ29kZVBvaW50KSB8fCBzZWNvbmRDb2RlUG9pbnQgPT09IDQ2ICYmIGlzRGlnaXQodGhpcmRDb2RlUG9pbnQpO1xuXHRlbHNlIGlmIChmaXJzdENvZGVQb2ludCA9PT0gNDYpIHJldHVybiBpc0RpZ2l0KHNlY29uZENvZGVQb2ludCk7XG5cdGVsc2UgcmV0dXJuIGlzRGlnaXQoZmlyc3RDb2RlUG9pbnQpO1xufVxuZnVuY3Rpb24gY29uc3VtZUVzY2FwZWRDb2RlUG9pbnQoaW5wdXQpIHtcblx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRpZiAoaXNIZXhEaWdpdChjb2RlUG9pbnQpKSB7XG5cdFx0Y29uc3QgZGlnaXRzID0gW2NvZGVQb2ludF07XG5cdFx0d2hpbGUgKGlzSGV4RGlnaXQoaW5wdXQucGVlaygpWzBdKSAmJiBkaWdpdHMubGVuZ3RoIDwgNikgZGlnaXRzLnB1c2goaW5wdXQuY29uc3VtZSgpKTtcblx0XHRpZiAoaXNXaGl0ZXNwYWNlKGlucHV0LnBlZWsoKVswXSkpIGlucHV0LmNvbnN1bWUoKTtcblx0XHRjb25zdCBoZXhTdHIgPSBTdHJpbmcuZnJvbUNvZGVQb2ludCguLi5kaWdpdHMpO1xuXHRcdGNvbnN0IG51bVZhbHVlID0gcGFyc2VJbnQoaGV4U3RyLCAxNik7XG5cdFx0aWYgKG51bVZhbHVlID09PSAwIHx8IG51bVZhbHVlID4gMTExNDExMSkgcmV0dXJuIDY1NTMzO1xuXHRcdGVsc2UgcmV0dXJuIG51bVZhbHVlO1xuXHR9IGVsc2UgaWYgKHR5cGVvZiBjb2RlUG9pbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiA2NTUzMztcblx0ZWxzZSByZXR1cm4gY29kZVBvaW50O1xufVxuZnVuY3Rpb24gY29uc3VtZVN0cmluZ1Rva2VuKGlucHV0LCBlbmRpbmdDb2RlUG9pbnQpIHtcblx0bGV0IHZhbHVlID0gXCJcIjtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGNvZGVQb2ludCA9PT0gZW5kaW5nQ29kZVBvaW50KSByZXR1cm4gbmV3IFN0cmluZ1Rva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gbmV3IFN0cmluZ1Rva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDEwKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiBuZXcgQmFkU3RyaW5nVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gOTIpIHtcblx0XHRcdGNvbnN0IG5leHRDb2RlUG9pbnQgPSBpbnB1dC5wZWVrKClbMF07XG5cdFx0XHRpZiAodHlwZW9mIG5leHRDb2RlUG9pbnQgPT09IFwidW5kZWZpbmVkXCIpIHt9IGVsc2UgaWYgKGlzTmV3bGluZShuZXh0Q29kZVBvaW50KSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdFx0ZWxzZSB2YWx1ZSArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCkpO1xuXHRcdH0gZWxzZSB2YWx1ZSArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpO1xuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCkge1xuXHRsZXQgcmVzdWx0ID0gXCJcIjtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGlzSWRlbnRDb2RlUG9pbnQoY29kZVBvaW50KSkgcmVzdWx0ICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCk7XG5cdFx0ZWxzZSBpZiAodmFsaWRFc2NhcGUoY29kZVBvaW50LCBpbnB1dC5wZWVrKClbMF0pKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJlc3VsdCArPSBTdHJpbmcuZnJvbUNvZGVQb2ludChjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCkpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lTnVtYmVyKGlucHV0KSB7XG5cdGxldCB0eXBlID0gXCJpbnRlZ2VyXCI7XG5cdGxldCByZXByID0gXCJcIjtcblx0Y29uc3QgbmV4dDEgPSBpbnB1dC5wZWVrKClbMF07XG5cdGlmIChuZXh0MSA9PT0gNDMgfHwgbmV4dDEgPT09IDQ1KSByZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSk7XG5cdHdoaWxlIChpc0RpZ2l0KGlucHV0LnBlZWsoKVswXSkpIHJlcHIgKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoaW5wdXQuY29uc3VtZSgpKTtcblx0Y29uc3QgcGVlazIgPSBpbnB1dC5wZWVrKCk7XG5cdGlmIChwZWVrMlswXSA9PT0gNDYgJiYgaXNEaWdpdChwZWVrMlsxXSkpIHtcblx0XHRyZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSwgaW5wdXQuY29uc3VtZSgpKTtcblx0XHR0eXBlID0gXCJudW1iZXJcIjtcblx0XHR3aGlsZSAoaXNEaWdpdChpbnB1dC5wZWVrKClbMF0pKSByZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSk7XG5cdH1cblx0Y29uc3QgcGVlazMgPSBpbnB1dC5wZWVrKCk7XG5cdGlmIChwZWVrM1swXSA9PT0gNjkgfHwgcGVlazNbMF0gPT09IDEwMSkge1xuXHRcdGlmICgocGVlazNbMV0gPT09IDQ1IHx8IHBlZWszWzFdID09PSA0MykgJiYgaXNEaWdpdChwZWVrM1syXSkpIHtcblx0XHRcdHJlcHIgKz0gU3RyaW5nLmZyb21Db2RlUG9pbnQoaW5wdXQuY29uc3VtZSgpLCBpbnB1dC5jb25zdW1lKCksIGlucHV0LmNvbnN1bWUoKSk7XG5cdFx0XHR0eXBlID0gXCJudW1iZXJcIjtcblx0XHR9IGVsc2UgaWYgKGlzRGlnaXQocGVlazNbMV0pKSB7XG5cdFx0XHRyZXByICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGlucHV0LmNvbnN1bWUoKSwgaW5wdXQuY29uc3VtZSgpKTtcblx0XHRcdHR5cGUgPSBcIm51bWJlclwiO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4ge1xuXHRcdHZhbHVlOiBwYXJzZUZsb2F0KHJlcHIpLFxuXHRcdHR5cGVcblx0fTtcbn1cbmZ1bmN0aW9uIGNvbnN1bWVOdW1lcmljVG9rZW4oaW5wdXQpIHtcblx0Y29uc3QgbnVtID0gY29uc3VtZU51bWJlcihpbnB1dCk7XG5cdGNvbnN0IHBlZWszID0gaW5wdXQucGVlaygpO1xuXHRpZiAoc3RhcnRzSWRlbnRTZXF1ZW5jZShwZWVrM1swXSwgcGVlazNbMV0sIHBlZWszWzJdKSkge1xuXHRcdGNvbnN0IHVuaXQgPSBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCk7XG5cdFx0cmV0dXJuIG5ldyBEaW1lbnNpb25Ub2tlbihudW0udmFsdWUsIG51bS50eXBlLCB1bml0KTtcblx0fSBlbHNlIGlmIChpbnB1dC5wZWVrKClbMF0gPT09IDM3KSB7XG5cdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdHJldHVybiBuZXcgUGVyY2VudGFnZVRva2VuKG51bS52YWx1ZSk7XG5cdH0gZWxzZSByZXR1cm4gbmV3IE51bWJlclRva2VuKG51bS52YWx1ZSwgbnVtLnR5cGUpO1xufVxuZnVuY3Rpb24gY29uc3VtZVJlbW5hbnRzT2ZCYWRVcmwoaW5wdXQpIHtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBjb2RlUG9pbnQgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0aWYgKGNvZGVQb2ludCA9PT0gNDEgfHwgdHlwZW9mIGNvZGVQb2ludCA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHRcdGVsc2UgaWYgKHZhbGlkRXNjYXBlKGNvZGVQb2ludCwgaW5wdXQucGVlaygpWzBdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRjb25zdW1lRXNjYXBlZENvZGVQb2ludChpbnB1dCk7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiBjb25zdW1lVXJsVG9rZW4oaW5wdXQpIHtcblx0bGV0IHZhbHVlID0gXCJcIjtcblx0d2hpbGUgKGlzV2hpdGVzcGFjZShpbnB1dC5wZWVrKClbMF0pKSBpbnB1dC5jb25zdW1lKCk7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRcdGlmIChjb2RlUG9pbnQgPT09IDQxKSByZXR1cm4gbmV3IFVybFRva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gbmV3IFVybFRva2VuKHZhbHVlKTtcblx0XHRlbHNlIGlmIChpc1doaXRlc3BhY2UoY29kZVBvaW50KSkge1xuXHRcdFx0d2hpbGUgKGlzV2hpdGVzcGFjZShpbnB1dC5wZWVrKClbMF0pKSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCBuZXh0ID0gaW5wdXQucGVlaygpWzBdO1xuXHRcdFx0aWYgKG5leHQgPT09IDQxIHx8IHR5cGVvZiBuZXh0ID09PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBVcmxUb2tlbih2YWx1ZSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjb25zdW1lUmVtbmFudHNPZkJhZFVybChpbnB1dCk7XG5cdFx0XHRcdHJldHVybiBuZXcgQmFkVXJsVG9rZW4oKTtcblx0XHRcdH1cblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gMzQgfHwgY29kZVBvaW50ID09PSAzOSB8fCBjb2RlUG9pbnQgPT09IDQwIHx8IGlzTm9uUHJpbnRhYmxlQ29kZVBvaW50KGNvZGVQb2ludCkpIHtcblx0XHRcdGNvbnN1bWVSZW1uYW50c09mQmFkVXJsKGlucHV0KTtcblx0XHRcdHJldHVybiBuZXcgQmFkVXJsVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gOTIpIHtcblx0XHRcdGlmICh2YWxpZEVzY2FwZShjb2RlUG9pbnQsIGlucHV0LnBlZWsoKVswXSkpIHZhbHVlICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvbnN1bWVFc2NhcGVkQ29kZVBvaW50KGlucHV0KSk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0Y29uc3VtZVJlbW5hbnRzT2ZCYWRVcmwoaW5wdXQpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IEJhZFVybFRva2VuKCk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHZhbHVlICs9IFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCkge1xuXHRjb25zdCBzdHIgPSBjb25zdW1lSWRlbnRTZXF1ZW5jZShpbnB1dCk7XG5cdGlmIChzdHIudG9Mb3dlckNhc2UoKSA9PT0gXCJ1cmxcIiAmJiBpbnB1dC5wZWVrKClbMF0gPT09IDQwKSB7XG5cdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdHdoaWxlIChpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzBdKSAmJiBpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzFdKSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdGNvbnN0IG5leHQgPSBpbnB1dC5wZWVrKClbMF07XG5cdFx0Y29uc3QgbmV4dDIgPSBpbnB1dC5wZWVrKClbMV07XG5cdFx0aWYgKG5leHQgPT09IDM0IHx8IG5leHQgPT09IDM5IHx8IGlzV2hpdGVzcGFjZShuZXh0KSAmJiAobmV4dDIgPT09IDM0IHx8IG5leHQyID09PSAzOSkpIHJldHVybiBuZXcgRnVuY3Rpb25Ub2tlbihzdHIpO1xuXHRcdGVsc2UgcmV0dXJuIGNvbnN1bWVVcmxUb2tlbihpbnB1dCk7XG5cdH0gZWxzZSBpZiAoaW5wdXQucGVlaygpWzBdID09PSA0MCkge1xuXHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRyZXR1cm4gbmV3IEZ1bmN0aW9uVG9rZW4oc3RyKTtcblx0fSBlbHNlIHJldHVybiBuZXcgSWRlbnRUb2tlbihzdHIpO1xufVxuZnVuY3Rpb24gY29uc3VtZVRva2VuKGlucHV0KSB7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgcGVlayA9IGlucHV0LnBlZWsoKTtcblx0XHRpZiAocGVla1swXSA9PT0gNDcgJiYgcGVla1sxXSA9PT0gNDIpIHtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdHdoaWxlICh0cnVlKSB7XG5cdFx0XHRcdGNvbnN0IGMgPSBpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRcdGlmICh0eXBlb2YgYyA9PT0gXCJ1bmRlZmluZWRcIikgYnJlYWs7XG5cdFx0XHRcdGlmIChjID09PSA0MiAmJiBpbnB1dC5wZWVrKClbMF0gPT09IDQ3KSB7XG5cdFx0XHRcdFx0aW5wdXQuY29uc3VtZSgpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0YnJlYWs7XG5cdH1cblx0Y29uc3QgY29kZVBvaW50ID0gaW5wdXQuY29uc3VtZSgpO1xuXHRjb25zdCBsb29rYWhlYWQgPSBpbnB1dC5wZWVrKCk7XG5cdGlmICh0eXBlb2YgY29kZVBvaW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdGlmIChpc1doaXRlc3BhY2UoY29kZVBvaW50KSkge1xuXHRcdHdoaWxlIChpc1doaXRlc3BhY2UoaW5wdXQucGVlaygpWzBdKSkgaW5wdXQuY29uc3VtZSgpO1xuXHRcdHJldHVybiBuZXcgV2hpdGVzcGFjZVRva2VuKCk7XG5cdH0gZWxzZSBpZiAoY29kZVBvaW50ID09PSAzNCkgcmV0dXJuIGNvbnN1bWVTdHJpbmdUb2tlbihpbnB1dCwgY29kZVBvaW50KTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSAzNSkge1xuXHRcdGlmIChpc0lkZW50Q29kZVBvaW50KGxvb2thaGVhZFswXSkgfHwgdmFsaWRFc2NhcGUobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0pKSB7XG5cdFx0XHRsZXQgdHlwZSA9IFwidW5yZXN0cmljdGVkXCI7XG5cdFx0XHRpZiAoc3RhcnRzSWRlbnRTZXF1ZW5jZShsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkgdHlwZSA9IFwiaWRcIjtcblx0XHRcdHJldHVybiBuZXcgSGFzaFRva2VuKGNvbnN1bWVJZGVudFNlcXVlbmNlKGlucHV0KSwgdHlwZSk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDM5KSByZXR1cm4gY29uc3VtZVN0cmluZ1Rva2VuKGlucHV0LCBjb2RlUG9pbnQpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQwKSByZXR1cm4gbmV3IExlZnRQYXJlbnRoZXNpc1Rva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDEpIHJldHVybiBuZXcgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDMpIHtcblx0XHRpZiAoc3RhcnRzTnVtYmVyKGxvb2thaGVhZFswXSwgbG9va2FoZWFkWzFdLCBsb29rYWhlYWRbMl0pKSB7XG5cdFx0XHRpbnB1dC5yZWNvbnN1bWUoY29kZVBvaW50KTtcblx0XHRcdHJldHVybiBjb25zdW1lTnVtZXJpY1Rva2VuKGlucHV0KTtcblx0XHR9IGVsc2UgcmV0dXJuIG5ldyBEZWxpbVRva2VuKFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCkpO1xuXHR9IGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gNDQpIHJldHVybiBuZXcgQ29tbWFUb2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQ1KSB7XG5cdFx0aWYgKHN0YXJ0c051bWJlcihsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRyZXR1cm4gY29uc3VtZU51bWVyaWNUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIGlmIChsb29rYWhlYWRbMF0gPT09IDQ1ICYmIGxvb2thaGVhZFsxXSA9PT0gNjIpIHtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdGlucHV0LmNvbnN1bWUoKTtcblx0XHRcdHJldHVybiBuZXcgQ0RDVG9rZW4oKTtcblx0XHR9IGVsc2UgaWYgKHN0YXJ0c0lkZW50U2VxdWVuY2UobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0sIGxvb2thaGVhZFsyXSkpIHtcblx0XHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdFx0cmV0dXJuIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDQ2KSB7XG5cdFx0aWYgKHN0YXJ0c051bWJlcihsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSwgbG9va2FoZWFkWzJdKSkge1xuXHRcdFx0aW5wdXQucmVjb25zdW1lKGNvZGVQb2ludCk7XG5cdFx0XHRyZXR1cm4gY29uc3VtZU51bWVyaWNUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDU4KSByZXR1cm4gbmV3IENvbG9uVG9rZW4oKTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSA1OSkgcmV0dXJuIG5ldyBTZW1pY29sb25Ub2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDYwKSB7XG5cdFx0aWYgKGxvb2thaGVhZFswXSA9PT0gMzMgJiYgbG9va2FoZWFkWzFdID09PSA0NSAmJiBsb29rYWhlYWRbMl0gPT09IDQ1KSB7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRpbnB1dC5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gbmV3IENET1Rva2VuKCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDY0KSB7XG5cdFx0aWYgKHN0YXJ0c0lkZW50U2VxdWVuY2UobG9va2FoZWFkWzBdLCBsb29rYWhlYWRbMV0sIGxvb2thaGVhZFsyXSkpIHJldHVybiBuZXcgQXRLZXl3b3JkVG9rZW4oY29uc3VtZUlkZW50U2VxdWVuY2UoaW5wdXQpKTtcblx0XHRlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDkxKSByZXR1cm4gbmV3IExlZnRTcXVhcmVCcmFja2V0VG9rZW4oKTtcblx0ZWxzZSBpZiAoY29kZVBvaW50ID09PSA5Mikge1xuXHRcdGlmICh2YWxpZEVzY2FwZShsb29rYWhlYWRbMF0sIGxvb2thaGVhZFsxXSkpIHtcblx0XHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdFx0cmV0dXJuIGNvbnN1bWVJZGVudExpa2VUb2tlbihpbnB1dCk7XG5cdFx0fSBlbHNlIHJldHVybiBuZXcgRGVsaW1Ub2tlbihTdHJpbmcuZnJvbUNvZGVQb2ludChjb2RlUG9pbnQpKTtcblx0fSBlbHNlIGlmIChjb2RlUG9pbnQgPT09IDkzKSByZXR1cm4gbmV3IFJpZ2h0U3F1YXJlQnJhY2tldFRva2VuKCk7XG5cdGVsc2UgaWYgKGNvZGVQb2ludCA9PT0gMTIzKSByZXR1cm4gbmV3IExlZnRDdXJseUJyYWNrZXRUb2tlbigpO1xuXHRlbHNlIGlmIChjb2RlUG9pbnQgPT09IDEyNSkgcmV0dXJuIG5ldyBSaWdodEN1cmx5QnJhY2tldFRva2VuKCk7XG5cdGVsc2UgaWYgKGlzRGlnaXQoY29kZVBvaW50KSkge1xuXHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdHJldHVybiBjb25zdW1lTnVtZXJpY1Rva2VuKGlucHV0KTtcblx0fSBlbHNlIGlmIChpc0lkZW50U3RhcnRDb2RlUG9pbnQoY29kZVBvaW50KSkge1xuXHRcdGlucHV0LnJlY29uc3VtZShjb2RlUG9pbnQpO1xuXHRcdHJldHVybiBjb25zdW1lSWRlbnRMaWtlVG9rZW4oaW5wdXQpO1xuXHR9IGVsc2UgcmV0dXJuIG5ldyBEZWxpbVRva2VuKFN0cmluZy5mcm9tQ29kZVBvaW50KGNvZGVQb2ludCkpO1xufVxuZnVuY3Rpb24gdG9rZW5pemVTdHJpbmcoc3RyKSB7XG5cdGNvbnN0IGlucHV0ID0gbmV3IElucHV0U3RyZWFtKHN0cik7XG5cdGNvbnN0IHRva2VucyA9IFtdO1xuXHR3aGlsZSAodHJ1ZSkge1xuXHRcdGNvbnN0IHRva2VuID0gY29uc3VtZVRva2VuKGlucHV0KTtcblx0XHRpZiAodHlwZW9mIHRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gdG9rZW5zO1xuXHRcdGVsc2UgdG9rZW5zLnB1c2godG9rZW4pO1xuXHR9XG59XG52YXIgY2Fub25pY2FsVW5pdHMyID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcInB4XCIsXG5cdFwiZGVnXCIsXG5cdFwic1wiLFxuXHRcImh6XCIsXG5cdFwiZHBweFwiLFxuXHRcIm51bWJlclwiLFxuXHRcImZyXCJcbl0pO1xudmFyIGxpc3RWYWx1ZWRQcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcImJhY2tncm91bmQtYXR0YWNobWVudFwiLFxuXHRcImJhY2tncm91bmQtYmxlbmQtbW9kZVwiLFxuXHRcImJhY2tncm91bmQtY2xpcFwiLFxuXHRcImJhY2tncm91bmQtaW1hZ2VcIixcblx0XCJiYWNrZ3JvdW5kLW9yaWdpblwiLFxuXHRcImJhY2tncm91bmQtcG9zaXRpb25cIixcblx0XCJiYWNrZ3JvdW5kLXJlcGVhdFwiLFxuXHRcImJhY2tncm91bmQtc2l6ZVwiLFxuXHRcImJveC1zaGFkb3dcIixcblx0XCJ0ZXh0LXNoYWRvd1wiLFxuXHRcInRyYW5zaXRpb24tcHJvcGVydHlcIixcblx0XCJ0cmFuc2l0aW9uLWR1cmF0aW9uXCIsXG5cdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XCJ0cmFuc2l0aW9uLWRlbGF5XCIsXG5cdFwiYW5pbWF0aW9uLW5hbWVcIixcblx0XCJhbmltYXRpb24tZHVyYXRpb25cIixcblx0XCJhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uXCIsXG5cdFwiYW5pbWF0aW9uLWRlbGF5XCIsXG5cdFwiYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudFwiLFxuXHRcImFuaW1hdGlvbi1kaXJlY3Rpb25cIixcblx0XCJhbmltYXRpb24tZmlsbC1tb2RlXCIsXG5cdFwiYW5pbWF0aW9uLXBsYXktc3RhdGVcIixcblx0XCJmb250LWZhbWlseVwiLFxuXHRcImZvbnQtZmVhdHVyZS1zZXR0aW5nc1wiLFxuXHRcImZvbnQtdmFyaWF0aW9uLXNldHRpbmdzXCIsXG5cdFwibWFzay1jbGlwXCIsXG5cdFwibWFzay1jb21wb3NpdGVcIixcblx0XCJtYXNrLWltYWdlXCIsXG5cdFwibWFzay1tb2RlXCIsXG5cdFwibWFzay1vcmlnaW5cIixcblx0XCJtYXNrLXBvc2l0aW9uXCIsXG5cdFwibWFzay1yZXBlYXRcIixcblx0XCJtYXNrLXNpemVcIlxuXSk7XG5mdW5jdGlvbiBpc0Nhbm9uaWNhbCh1bml0KSB7XG5cdHJldHVybiBjYW5vbmljYWxVbml0czIuaGFzKHVuaXQudG9Mb3dlckNhc2UoKSk7XG59XG52YXIgZHVtbXlTdHlsZSA9IG51bGw7XG5mdW5jdGlvbiBnZXREdW1teVN0eWxlKCkge1xuXHRpZiAoIWR1bW15U3R5bGUpIHtcblx0XHRpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4ge1xuXHRcdFx0Y3NzVGV4dDogXCJcIixcblx0XHRcdGxlbmd0aDogMCxcblx0XHRcdHNldFByb3BlcnR5KCkge30sXG5cdFx0XHRnZXRQcm9wZXJ0eVZhbHVlKCkge1xuXHRcdFx0XHRyZXR1cm4gXCJcIjtcblx0XHRcdH0sXG5cdFx0XHRyZW1vdmVQcm9wZXJ0eSgpIHt9XG5cdFx0fTtcblx0XHRkdW1teVN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKS5zdHlsZTtcblx0fVxuXHRyZXR1cm4gZHVtbXlTdHlsZTtcbn1cbmZ1bmN0aW9uIGtlYmFiVG9DYW1lbChzdHIpIHtcblx0cmV0dXJuIHN0ci5yZXBsYWNlKC8tKFthLXpdKS9nLCAoZykgPT4gZ1sxXS50b1VwcGVyQ2FzZSgpKTtcbn1cbmZ1bmN0aW9uIGlzU3VwcG9ydGVkUHJvcGVydHkocHJvcGVydHkpIHtcblx0aWYgKHByb3BlcnR5LnN0YXJ0c1dpdGgoXCItLVwiKSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IGR1bW15ID0gZ2V0RHVtbXlTdHlsZSgpO1xuXHRjb25zdCBjYW1lbCA9IGtlYmFiVG9DYW1lbChwcm9wZXJ0eSk7XG5cdGNvbnN0IGNhbWVsTG93ZXIgPSBjYW1lbC5jaGFyQXQoMCkudG9Mb3dlckNhc2UoKSArIGNhbWVsLnNsaWNlKDEpO1xuXHRyZXR1cm4gY2FtZWwgaW4gZHVtbXkgfHwgY2FtZWxMb3dlciBpbiBkdW1teTtcbn1cbmZ1bmN0aW9uIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcGVydHkpIHtcblx0aWYgKHByb3BlcnR5LnN0YXJ0c1dpdGgoXCItLVwiKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBwcm9wTG93ZXIgPSBwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpO1xuXHRpZiAocHJvcExvd2VyID09PSBcImFsbFwiKSByZXR1cm4gdHJ1ZTtcblx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgZHVtbXkgPSBnZXREdW1teVN0eWxlKCk7XG5cdGR1bW15LmNzc1RleHQgPSBcIlwiO1xuXHRkdW1teS5zZXRQcm9wZXJ0eShwcm9wTG93ZXIsIFwiaW5oZXJpdFwiKTtcblx0cmV0dXJuIGR1bW15Lmxlbmd0aCA+IDE7XG59XG5mdW5jdGlvbiBncm91cEJ5KGl0ZW1zLCBrZXkpIHtcblx0cmV0dXJuIGl0ZW1zLnJlZHVjZSgoZ3JvdXBzLCBpdGVtKSA9PiB7XG5cdFx0Y29uc3QgZ3JvdXBLZXkgPSBpdGVtW2tleV07XG5cdFx0aWYgKGdyb3Vwcy5oYXMoZ3JvdXBLZXkpKSBncm91cHMuZ2V0KGdyb3VwS2V5KS5wdXNoKGl0ZW0pO1xuXHRcdGVsc2UgZ3JvdXBzLnNldChncm91cEtleSwgW2l0ZW1dKTtcblx0XHRyZXR1cm4gZ3JvdXBzO1xuXHR9LCAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcbn1cbmZ1bmN0aW9uIHBhcnRpdGlvbihpdGVtcywgY2FsbGJhY2tGbikge1xuXHRjb25zdCBwYXJ0QSA9IFtdO1xuXHRjb25zdCBwYXJ0QiA9IFtdO1xuXHRmb3IgKGNvbnN0IGl0ZW0gb2YgaXRlbXMpIGlmIChjYWxsYmFja0ZuKGl0ZW0pKSBwYXJ0QS5wdXNoKGl0ZW0pO1xuXHRlbHNlIHBhcnRCLnB1c2goaXRlbSk7XG5cdHJldHVybiBbcGFydEEsIHBhcnRCXTtcbn1cbmZ1bmN0aW9uIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdCwgaW5mbyA9IHt9KSB7XG5cdGZ1bmN0aW9uIHNpbXBsaWZ5TnVtZXJpY0FycmF5KHZhbHVlcykge1xuXHRcdHJldHVybiBBcnJheS5mcm9tKHZhbHVlcykubWFwKCh2YWx1ZSkgPT4gc2ltcGxpZnlDYWxjdWxhdGlvbih2YWx1ZSwgaW5mbykpO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEpIHtcblx0XHRpZiAocm9vdC51bml0ID09PSBcInBlcmNlbnRcIiAmJiBpbmZvLnBlcmNlbnRhZ2VSZWZlcmVuY2UpIHtcblx0XHRcdGNvbnN0IHJlc29sdmVkVmFsdWUgPSByb290LnZhbHVlIC8gMTAwICogaW5mby5wZXJjZW50YWdlUmVmZXJlbmNlLnZhbHVlO1xuXHRcdFx0Y29uc3QgcmVzb2x2ZWRVbml0ID0gaW5mby5wZXJjZW50YWdlUmVmZXJlbmNlLnVuaXQ7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHJlc29sdmVkVmFsdWUsIHJlc29sdmVkVW5pdCk7XG5cdFx0fVxuXHRcdGlmIChyb290IGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgcm9vdC51bml0ID09PSBcImVtXCIgJiYgaW5mby5mb250U2l6ZSkgcm9vdCA9IG5ldyBDU1NVbml0VmFsdWUkMShyb290LnZhbHVlICogaW5mby5mb250U2l6ZS52YWx1ZSwgaW5mby5mb250U2l6ZS51bml0KTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkge1xuXHRcdGlmIChyb290LnZhbHVlID09PSBcImVcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLkUsIFwibnVtYmVyXCIpO1xuXHRcdGVsc2UgaWYgKHJvb3QudmFsdWUgPT09IFwicGlcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLlBJLCBcIm51bWJlclwiKTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAoIXJvb3Qub3BlcmF0b3IpIHJldHVybiByb290O1xuXHRzd2l0Y2ggKHJvb3Qub3BlcmF0b3IpIHtcblx0XHRjYXNlIFwic3VtXCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhTdW0oLi4uc2ltcGxpZnlOdW1lcmljQXJyYXkocm9vdC52YWx1ZXMpKTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgXCJwcm9kdWN0XCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhQcm9kdWN0KC4uLnNpbXBsaWZ5TnVtZXJpY0FycmF5KHJvb3QudmFsdWVzKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwibmVnYXRlXCI6XG5cdFx0XHRyb290ID0gbmV3IENTU01hdGhOZWdhdGUoc2ltcGxpZnlDYWxjdWxhdGlvbihyb290LnZhbHVlLCBpbmZvKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwiY2xhbXBcIjpcblx0XHRcdHJvb3QgPSBuZXcgQ1NTTWF0aENsYW1wKHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC5sb3dlciwgaW5mbyksIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC52YWx1ZSwgaW5mbyksIHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC51cHBlciwgaW5mbykpO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSBcImludmVydFwiOlxuXHRcdFx0cm9vdCA9IG5ldyBDU1NNYXRoSW52ZXJ0KHNpbXBsaWZ5Q2FsY3VsYXRpb24ocm9vdC52YWx1ZSwgaW5mbykpO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSBcIm1pblwiOlxuXHRcdFx0cm9vdCA9IG5ldyBDU1NNYXRoTWluKC4uLnNpbXBsaWZ5TnVtZXJpY0FycmF5KHJvb3QudmFsdWVzKSk7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwibWF4XCI6IHJvb3QgPSBuZXcgQ1NTTWF0aE1heCguLi5zaW1wbGlmeU51bWVyaWNBcnJheShyb290LnZhbHVlcykpO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE1pbiB8fCByb290IGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGNoaWxkcmVuID0gQXJyYXkuZnJvbShyb290LnZhbHVlcyk7XG5cdFx0aWYgKGNoaWxkcmVuLmV2ZXJ5KChjaGlsZCkgPT4gY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBjaGlsZC51bml0ICE9PSBcInBlcmNlbnRcIiAmJiBpc0Nhbm9uaWNhbChjaGlsZC51bml0KSAmJiBjaGlsZC51bml0ID09PSBjaGlsZHJlblswXS51bml0KSkge1xuXHRcdFx0Y29uc3Qgb3AgPSByb290Lm9wZXJhdG9yO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoW29wXSguLi5jaGlsZHJlbi5tYXAoKGMpID0+IGMudmFsdWUpKSwgY2hpbGRyZW5bMF0udW5pdCk7XG5cdFx0fVxuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE1pbiB8fCByb290IGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGNoaWxkcmVuID0gQXJyYXkuZnJvbShyb290LnZhbHVlcyk7XG5cdFx0Y29uc3QgW251bWVyaWMsIHJlc3RdID0gcGFydGl0aW9uKGNoaWxkcmVuLCAoY2hpbGQpID0+IGNoaWxkIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgY2hpbGQudW5pdCAhPT0gXCJwZXJjZW50XCIpO1xuXHRcdGNvbnN0IHVuaXRHcm91cHMyID0gQXJyYXkuZnJvbShncm91cEJ5KG51bWVyaWMsIFwidW5pdFwiKS52YWx1ZXMoKSk7XG5cdFx0aWYgKHVuaXRHcm91cHMyLnNvbWUoKGdyb3VwKSA9PiBncm91cC5sZW5ndGggPiAwKSkge1xuXHRcdFx0Y29uc3Qgb3AgPSByb290Lm9wZXJhdG9yO1xuXHRcdFx0Y29uc3QgY29tYmluZWRHcm91cHMgPSB1bml0R3JvdXBzMi5tYXAoKGdyb3VwKSA9PiB7XG5cdFx0XHRcdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoTWF0aFtvcF0oLi4uZ3JvdXAubWFwKCh7IHZhbHVlIH0pID0+IHZhbHVlKSksIGdyb3VwWzBdLnVuaXQpO1xuXHRcdFx0fSk7XG5cdFx0XHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU01hdGhNaW4pIHJvb3QgPSBuZXcgQ1NTTWF0aE1pbiguLi5jb21iaW5lZEdyb3VwcywgLi4ucmVzdCk7XG5cdFx0XHRlbHNlIHJvb3QgPSBuZXcgQ1NTTWF0aE1heCguLi5jb21iaW5lZEdyb3VwcywgLi4ucmVzdCk7XG5cdFx0fVxuXHRcdGlmIChjaGlsZHJlbi5sZW5ndGggPT09IDEpIHJldHVybiBjaGlsZHJlblswXTtcblx0XHRlbHNlIHJldHVybiByb290O1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZSkge1xuXHRcdGlmIChyb290LnZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE5lZ2F0ZSkgcmV0dXJuIHJvb3QudmFsdWUudmFsdWU7XG5cdFx0ZWxzZSByZXR1cm4gcm9vdDtcblx0fVxuXHRpZiAocm9vdCBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQpIHtcblx0XHRpZiAocm9vdC52YWx1ZSBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQpIHJldHVybiByb290LnZhbHVlLnZhbHVlO1xuXHRcdGVsc2UgcmV0dXJuIHJvb3Q7XG5cdH1cblx0aWYgKHJvb3QgaW5zdGFuY2VvZiBDU1NNYXRoU3VtKSB7XG5cdFx0bGV0IHN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyID0gZnVuY3Rpb24odmFsdWVzKSB7XG5cdFx0XHRjb25zdCBudW1lcmljVmFsdWVzID0gdmFsdWVzLmZpbHRlcigoYykgPT4gYyBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKTtcblx0XHRcdGNvbnN0IG5vbk51bWVyaWNWYWx1ZXMgPSB2YWx1ZXMuZmlsdGVyKChjKSA9PiAhKGMgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkpO1xuXHRcdFx0Y29uc3QgZ3JvdXBzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdGZvciAoY29uc3QgdmFsIG9mIG51bWVyaWNWYWx1ZXMpIHtcblx0XHRcdFx0Y29uc3Qga2V5ID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHModmFsLnVuaXQpIHx8IHZhbC51bml0O1xuXHRcdFx0XHRpZiAoZ3JvdXBzLmhhcyhrZXkpKSBncm91cHMuZ2V0KGtleSkucHVzaCh2YWwpO1xuXHRcdFx0XHRlbHNlIGdyb3Vwcy5zZXQoa2V5LCBbdmFsXSk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBzdW1tZWROdW1lcmljVmFsdWVzID0gW107XG5cdFx0XHRmb3IgKGNvbnN0IFtrZXksIGdyb3VwVmFsdWVzXSBvZiBncm91cHMuZW50cmllcygpKSBpZiAodHlwZW9mIGtleSA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0XHRjb25zdCBzdW0gPSBncm91cFZhbHVlcy5yZWR1Y2UoKGEsIHsgdmFsdWUgfSkgPT4gYSArIHZhbHVlLCAwKTtcblx0XHRcdFx0c3VtbWVkTnVtZXJpY1ZhbHVlcy5wdXNoKG5ldyBDU1NVbml0VmFsdWUkMShzdW0sIGtleSkpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y29uc3QgZmlyc3RVbml0ID0gZ3JvdXBWYWx1ZXNbMF0udW5pdDtcblx0XHRcdFx0aWYgKGdyb3VwVmFsdWVzLmV2ZXJ5KCh2KSA9PiB2LnVuaXQgPT09IGZpcnN0VW5pdCkpIHtcblx0XHRcdFx0XHRjb25zdCBzdW0gPSBncm91cFZhbHVlcy5yZWR1Y2UoKGEsIHsgdmFsdWUgfSkgPT4gYSArIHZhbHVlLCAwKTtcblx0XHRcdFx0XHRzdW1tZWROdW1lcmljVmFsdWVzLnB1c2gobmV3IENTU1VuaXRWYWx1ZSQxKHN1bSwgZmlyc3RVbml0KSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0Y29uc3QgY2Fub25pY2FsVW5pdCA9IGtleS5jYW5vbmljYWxVbml0O1xuXHRcdFx0XHRcdGNvbnN0IHN1bSA9IGdyb3VwVmFsdWVzLnJlZHVjZSgoYSwgdikgPT4ge1xuXHRcdFx0XHRcdFx0Y29uc3QgY29udmVydGVkID0gY29udmVydENTU1VuaXRWYWx1ZSh2LCBjYW5vbmljYWxVbml0KTtcblx0XHRcdFx0XHRcdHJldHVybiBhICsgKGNvbnZlcnRlZCA/IGNvbnZlcnRlZC52YWx1ZSA6IHYudmFsdWUpO1xuXHRcdFx0XHRcdH0sIDApO1xuXHRcdFx0XHRcdHN1bW1lZE51bWVyaWNWYWx1ZXMucHVzaChuZXcgQ1NTVW5pdFZhbHVlJDEoc3VtLCBjYW5vbmljYWxVbml0KSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBbLi4ubm9uTnVtZXJpY1ZhbHVlcywgLi4uc3VtbWVkTnVtZXJpY1ZhbHVlc107XG5cdFx0fTtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHRmb3IgKGNvbnN0IHZhbHVlIG9mIHJvb3QudmFsdWVzKSBpZiAodmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoU3VtKSBjaGlsZHJlbi5wdXNoKC4uLnZhbHVlLnZhbHVlcyk7XG5cdFx0ZWxzZSBjaGlsZHJlbi5wdXNoKHZhbHVlKTtcblx0XHRjaGlsZHJlbiA9IHN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyKGNoaWxkcmVuKTtcblx0XHRpZiAoY2hpbGRyZW4ubGVuZ3RoID09PSAxKSByZXR1cm4gY2hpbGRyZW5bMF07XG5cdFx0ZWxzZSByZXR1cm4gbmV3IENTU01hdGhTdW0oLi4uY2hpbGRyZW4pO1xuXHR9XG5cdGlmIChyb290IGluc3RhbmNlb2YgQ1NTTWF0aFByb2R1Y3QpIHtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHRmb3IgKGNvbnN0IHZhbHVlIG9mIHJvb3QudmFsdWVzKSBpZiAodmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoUHJvZHVjdCkgY2hpbGRyZW4ucHVzaCguLi52YWx1ZS52YWx1ZXMpO1xuXHRcdGVsc2UgY2hpbGRyZW4ucHVzaCh2YWx1ZSk7XG5cdFx0Y29uc3QgW251bWJlcnMsIHJlc3RdID0gcGFydGl0aW9uKGNoaWxkcmVuLCAoY2hpbGQpID0+IGNoaWxkIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEgJiYgY2hpbGQudW5pdCA9PT0gXCJudW1iZXJcIik7XG5cdFx0aWYgKG51bWJlcnMubGVuZ3RoID4gMSkgY2hpbGRyZW4gPSBbbmV3IENTU1VuaXRWYWx1ZSQxKG51bWJlcnMucmVkdWNlKChhLCBpdGVtKSA9PiBhICogaXRlbS52YWx1ZSwgMSksIFwibnVtYmVyXCIpLCAuLi5yZXN0XTtcblx0XHRpZiAoY2hpbGRyZW4ubGVuZ3RoID09PSAyKSB7XG5cdFx0XHRsZXQgbnVtZXJpYztcblx0XHRcdGxldCBzdW07XG5cdFx0XHRmb3IgKGNvbnN0IGNoaWxkIG9mIGNoaWxkcmVuKSBpZiAoY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBjaGlsZC51bml0ID09PSBcIm51bWJlclwiKSBudW1lcmljID0gY2hpbGQ7XG5cdFx0XHRlbHNlIGlmIChjaGlsZCBpbnN0YW5jZW9mIENTU01hdGhTdW0gJiYgQXJyYXkuZnJvbShjaGlsZC52YWx1ZXMpLmV2ZXJ5KChjKSA9PiBjIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlJDEpKSBzdW0gPSBjaGlsZDtcblx0XHRcdGlmIChudW1lcmljICYmIHN1bSkgcmV0dXJuIG5ldyBDU1NNYXRoU3VtKC4uLkFycmF5LmZyb20oc3VtLnZhbHVlcykubWFwKCh2YWx1ZSkgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbHVlLnZhbHVlICogbnVtZXJpYy52YWx1ZSwgdmFsdWUudW5pdCkpKTtcblx0XHR9XG5cdFx0aWYgKGNoaWxkcmVuLmV2ZXJ5KChjaGlsZCkgPT4gY2hpbGQgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBpc0Nhbm9uaWNhbChjaGlsZC51bml0KSB8fCBjaGlsZCBpbnN0YW5jZW9mIENTU01hdGhJbnZlcnQgJiYgY2hpbGQudmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSAmJiBpc0Nhbm9uaWNhbChjaGlsZC52YWx1ZS51bml0KSkpIHRyeSB7XG5cdFx0XHRjb25zdCBzdW0gPSBuZXcgQ1NTTWF0aFByb2R1Y3QoLi4uY2hpbGRyZW4pLnRvU3VtKCk7XG5cdFx0XHRpZiAoc3VtICYmIHN1bS52YWx1ZXMubGVuZ3RoID09PSAxKSByZXR1cm4gc3VtLnZhbHVlc1swXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRpZiAoIShlIGluc3RhbmNlb2YgVHlwZUVycm9yKSkgdGhyb3cgZTtcblx0XHR9XG5cdFx0cmV0dXJuIG5ldyBDU1NNYXRoUHJvZHVjdCguLi5jaGlsZHJlbik7XG5cdH1cblx0cmV0dXJuIHJvb3Q7XG59XG5mdW5jdGlvbiBwcm9kdWN0T2ZUd29Vbml0TWFwcyh1bml0czEsIHVuaXRzMikge1xuXHRjb25zdCByZXN1bHQgPSB7IC4uLnVuaXRzMSB9O1xuXHRmb3IgKGNvbnN0IHVuaXQgb2YgT2JqZWN0LmtleXModW5pdHMyKSkge1xuXHRcdGNvbnN0IHZhbDIgPSB1bml0czJbdW5pdF07XG5cdFx0aWYgKHZhbDIgIT09IHZvaWQgMCkge1xuXHRcdFx0Y29uc3QgdmFsMSA9IHJlc3VsdFt1bml0XTtcblx0XHRcdGlmICh2YWwxICE9PSB2b2lkIDApIHtcblx0XHRcdFx0Y29uc3Qgc3VtID0gdmFsMSArIHZhbDI7XG5cdFx0XHRcdGlmIChzdW0gPT09IDApIGRlbGV0ZSByZXN1bHRbdW5pdF07XG5cdFx0XHRcdGVsc2UgcmVzdWx0W3VuaXRdID0gc3VtO1xuXHRcdFx0fSBlbHNlIGlmICh2YWwyICE9PSAwKSByZXN1bHRbdW5pdF0gPSB2YWwyO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gdW5pdE1hcHNFcXVhbChtMSwgbTIpIHtcblx0Y29uc3Qga2V5czEgPSBPYmplY3Qua2V5cyhtMSk7XG5cdGNvbnN0IGtleXMyID0gT2JqZWN0LmtleXMobTIpO1xuXHRpZiAoa2V5czEubGVuZ3RoICE9PSBrZXlzMi5sZW5ndGgpIHJldHVybiBmYWxzZTtcblx0Zm9yIChjb25zdCBrIG9mIGtleXMxKSBpZiAobTFba10gIT09IG0yW2tdKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiB0cnVlO1xufVxuZnVuY3Rpb24gbXVsdGlwbHlUeXBlczIodDEsIHQyKSB7XG5cdGNvbnN0IHJlc3VsdCA9IGNyZWF0ZUVtcHR5VHlwZSgpO1xuXHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhyZXN1bHQpKSB7XG5cdFx0aWYgKGtleSA9PT0gXCJwZXJjZW50SGludFwiKSBjb250aW51ZTtcblx0XHRyZXN1bHRba2V5XSA9ICh0MVtrZXldIHx8IDApICsgKHQyW2tleV0gfHwgMCk7XG5cdH1cblx0Y29uc3QgaDEgPSB0MS5wZXJjZW50SGludDtcblx0Y29uc3QgaDIgPSB0Mi5wZXJjZW50SGludDtcblx0aWYgKGgxICYmIGgyICYmIGgxICE9PSBoMikgcmV0dXJuIG51bGw7XG5cdHJlc3VsdC5wZXJjZW50SGludCA9IGgxIHx8IGgyO1xuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gY3JlYXRlVHlwZUZyb21Vbml0TWFwKHVuaXRNYXApIHtcblx0bGV0IHJlc3VsdCA9IGNyZWF0ZUVtcHR5VHlwZSgpO1xuXHRmb3IgKGNvbnN0IFt1bml0LCBwb3dlcl0gb2YgT2JqZWN0LmVudHJpZXModW5pdE1hcCkpIHtcblx0XHRjb25zdCByYXdUeXBlID0gY3JlYXRlQVR5cGUodW5pdCk7XG5cdFx0aWYgKHJhd1R5cGUgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdGNvbnN0IHR5cGUgPSBjcmVhdGVFbXB0eVR5cGUoKTtcblx0XHRmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhyYXdUeXBlKSkgdHlwZVtrXSA9IHYgKiBwb3dlcjtcblx0XHRjb25zdCBtdWx0aXBsaWVkID0gbXVsdGlwbHlUeXBlczIocmVzdWx0LCB0eXBlKTtcblx0XHRpZiAobXVsdGlwbGllZCA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cdFx0cmVzdWx0ID0gbXVsdGlwbGllZDtcblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlKSB7XG5cdGlmIChjc3NOdW1lcmljVmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkge1xuXHRcdGxldCB7IHVuaXQsIHZhbHVlIH0gPSBjc3NOdW1lcmljVmFsdWU7XG5cdFx0Y29uc3QgY29tcGF0aWJsZVVuaXRzID0gZ2V0U2V0T2ZDb21wYXRpYmxlVW5pdHModW5pdCk7XG5cdFx0aWYgKGNvbXBhdGlibGVVbml0cyAmJiB1bml0ICE9PSBjb21wYXRpYmxlVW5pdHMuY2Fub25pY2FsVW5pdCkge1xuXHRcdFx0dmFsdWUgKj0gY29tcGF0aWJsZVVuaXRzLnJhdGlvc1t1bml0XTtcblx0XHRcdHVuaXQgPSBjb21wYXRpYmxlVW5pdHMuY2Fub25pY2FsVW5pdDtcblx0XHR9XG5cdFx0aWYgKHVuaXQgPT09IFwibnVtYmVyXCIpIHJldHVybiBbW3ZhbHVlLCB7fV1dO1xuXHRcdGVsc2UgcmV0dXJuIFtbdmFsdWUsIHsgW3VuaXRdOiAxIH1dXTtcblx0fSBlbHNlIGlmIChjc3NOdW1lcmljVmFsdWUgaW5zdGFuY2VvZiBDU1NNYXRoSW52ZXJ0KSB7XG5cdFx0Y29uc3QgdmFsdWVzID0gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlLnZhbHVlKTtcblx0XHRpZiAodmFsdWVzID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRpZiAodmFsdWVzLmxlbmd0aCA+IDEpIHJldHVybiBudWxsO1xuXHRcdGNvbnN0IGl0ZW0gPSB2YWx1ZXNbMF07XG5cdFx0Y29uc3QgdGVtcFVuaW9uTWFwID0ge307XG5cdFx0Zm9yIChjb25zdCBbdW5pdCwgcG93ZXJdIG9mIE9iamVjdC5lbnRyaWVzKGl0ZW1bMV0pKSB0ZW1wVW5pb25NYXBbdW5pdF0gPSAtMSAqIHBvd2VyO1xuXHRcdHZhbHVlc1swXSA9IFsxIC8gaXRlbVswXSwgdGVtcFVuaW9uTWFwXTtcblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhQcm9kdWN0KSB7XG5cdFx0bGV0IHZhbHVlcyA9IFtbMSwge31dXTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2YgY3NzTnVtZXJpY1ZhbHVlLnZhbHVlcykge1xuXHRcdFx0Y29uc3QgbmV3VmFsdWVzID0gY3JlYXRlU3VtVmFsdWUoaXRlbSk7XG5cdFx0XHRjb25zdCB0ZW1wID0gW107XG5cdFx0XHRpZiAobmV3VmFsdWVzID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdGZvciAoY29uc3QgaXRlbTEgb2YgdmFsdWVzKSBmb3IgKGNvbnN0IGl0ZW0yIG9mIG5ld1ZhbHVlcykgdGVtcC5wdXNoKFtpdGVtMVswXSAqIGl0ZW0yWzBdLCBwcm9kdWN0T2ZUd29Vbml0TWFwcyhpdGVtMVsxXSwgaXRlbTJbMV0pXSk7XG5cdFx0XHR2YWx1ZXMgPSB0ZW1wO1xuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhTdW0pIHtcblx0XHRjb25zdCB2YWx1ZXMgPSBbXTtcblx0XHRmb3IgKGNvbnN0IGl0ZW0gb2YgY3NzTnVtZXJpY1ZhbHVlLnZhbHVlcykge1xuXHRcdFx0Y29uc3QgdmFsID0gY3JlYXRlU3VtVmFsdWUoaXRlbSk7XG5cdFx0XHRpZiAodmFsID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdGZvciAoY29uc3Qgc3VidmFsdWUgb2YgdmFsKSB7XG5cdFx0XHRcdGNvbnN0IGV4aXN0aW5nID0gdmFsdWVzLmZpbmQoKHYpID0+IHVuaXRNYXBzRXF1YWwodlsxXSwgc3VidmFsdWVbMV0pKTtcblx0XHRcdFx0aWYgKGV4aXN0aW5nKSBleGlzdGluZ1swXSArPSBzdWJ2YWx1ZVswXTtcblx0XHRcdFx0ZWxzZSB2YWx1ZXMucHVzaChbc3VidmFsdWVbMF0sIHsgLi4uc3VidmFsdWVbMV0gfV0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAodmFsdWVzLmxlbmd0aCA+IDApIHtcblx0XHRcdGxldCBzdW1UeXBlID0gY3JlYXRlVHlwZUZyb21Vbml0TWFwKHZhbHVlc1swXVsxXSk7XG5cdFx0XHRpZiAoc3VtVHlwZSA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cdFx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHZhbHVlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRjb25zdCBuZXh0VHlwZSA9IGNyZWF0ZVR5cGVGcm9tVW5pdE1hcCh2YWx1ZXNbaV1bMV0pO1xuXHRcdFx0XHRpZiAobmV4dFR5cGUgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdFx0XHRjb25zdCBhZGRlZCA9IGFkZFR5cGVzKHN1bVR5cGUsIG5leHRUeXBlKTtcblx0XHRcdFx0aWYgKGFkZGVkID09PSBudWxsKSByZXR1cm4gbnVsbDtcblx0XHRcdFx0c3VtVHlwZSA9IGFkZGVkO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhOZWdhdGUpIHtcblx0XHRjb25zdCB2YWx1ZXMgPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUudmFsdWUpO1xuXHRcdGlmICh2YWx1ZXMgPT09IG51bGwpIHJldHVybiBudWxsO1xuXHRcdGZvciAoY29uc3QgaXRlbSBvZiB2YWx1ZXMpIGl0ZW1bMF0gPSAtaXRlbVswXTtcblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhNaW4gfHwgY3NzTnVtZXJpY1ZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE1heCkge1xuXHRcdGNvbnN0IGlzTWluID0gY3NzTnVtZXJpY1ZhbHVlIGluc3RhbmNlb2YgQ1NTTWF0aE1pbjtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0Zm9yIChjb25zdCBpdGVtIG9mIGNzc051bWVyaWNWYWx1ZS52YWx1ZXMpIHtcblx0XHRcdGNvbnN0IHZhbCA9IGNyZWF0ZVN1bVZhbHVlKGl0ZW0pO1xuXHRcdFx0aWYgKHZhbCA9PT0gbnVsbCB8fCB2YWwubGVuZ3RoID4gMSkgcmV0dXJuIG51bGw7XG5cdFx0XHRhcmdzLnB1c2godmFsKTtcblx0XHR9XG5cdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcblx0XHRjb25zdCBmaXJzdFVuaXRNYXAgPSBhcmdzWzBdWzBdWzFdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYXJncy5sZW5ndGg7IGkrKykgaWYgKCF1bml0TWFwc0VxdWFsKGZpcnN0VW5pdE1hcCwgYXJnc1tpXVswXVsxXSkpIHJldHVybiBudWxsO1xuXHRcdGxldCB0YXJnZXRBcmcgPSBhcmdzWzBdWzBdO1xuXHRcdGZvciAobGV0IGkgPSAxOyBpIDwgYXJncy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3QgY3VycmVudCA9IGFyZ3NbaV1bMF07XG5cdFx0XHRpZiAoaXNNaW4pIHtcblx0XHRcdFx0aWYgKGN1cnJlbnRbMF0gPCB0YXJnZXRBcmdbMF0pIHRhcmdldEFyZyA9IGN1cnJlbnQ7XG5cdFx0XHR9IGVsc2UgaWYgKGN1cnJlbnRbMF0gPiB0YXJnZXRBcmdbMF0pIHRhcmdldEFyZyA9IGN1cnJlbnQ7XG5cdFx0fVxuXHRcdHJldHVybiBbW3RhcmdldEFyZ1swXSwgeyAuLi50YXJnZXRBcmdbMV0gfV1dO1xuXHR9IGVsc2UgaWYgKGNzc051bWVyaWNWYWx1ZSBpbnN0YW5jZW9mIENTU01hdGhDbGFtcCkge1xuXHRcdGNvbnN0IGxvd2VyU3VtID0gY3JlYXRlU3VtVmFsdWUoY3NzTnVtZXJpY1ZhbHVlLmxvd2VyKTtcblx0XHRjb25zdCB2YWx1ZVN1bSA9IGNyZWF0ZVN1bVZhbHVlKGNzc051bWVyaWNWYWx1ZS52YWx1ZSk7XG5cdFx0Y29uc3QgdXBwZXJTdW0gPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUudXBwZXIpO1xuXHRcdGlmIChsb3dlclN1bSA9PT0gbnVsbCB8fCBsb3dlclN1bS5sZW5ndGggPiAxIHx8IHZhbHVlU3VtID09PSBudWxsIHx8IHZhbHVlU3VtLmxlbmd0aCA+IDEgfHwgdXBwZXJTdW0gPT09IG51bGwgfHwgdXBwZXJTdW0ubGVuZ3RoID4gMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3QgbG93ZXJWYWwgPSBsb3dlclN1bVswXTtcblx0XHRjb25zdCB2YWx1ZVZhbCA9IHZhbHVlU3VtWzBdO1xuXHRcdGNvbnN0IHVwcGVyVmFsID0gdXBwZXJTdW1bMF07XG5cdFx0aWYgKCF1bml0TWFwc0VxdWFsKGxvd2VyVmFsWzFdLCB2YWx1ZVZhbFsxXSkgfHwgIXVuaXRNYXBzRXF1YWwodmFsdWVWYWxbMV0sIHVwcGVyVmFsWzFdKSkgcmV0dXJuIG51bGw7XG5cdFx0cmV0dXJuIFtbTWF0aC5tYXgobG93ZXJWYWxbMF0sIE1hdGgubWluKHZhbHVlVmFsWzBdLCB1cHBlclZhbFswXSkpLCB7IC4uLnZhbHVlVmFsWzFdIH1dXTtcblx0fSBlbHNlIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gdG8oY3NzTnVtZXJpY1ZhbHVlLCB1bml0KSB7XG5cdGlmIChjcmVhdGVBVHlwZSh1bml0KSA9PT0gbnVsbCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIlRoZSBzdHJpbmcgZGlkIG5vdCBtYXRjaCB0aGUgZXhwZWN0ZWQgcGF0dGVybi5cIiwgXCJTeW50YXhFcnJvclwiKTtcblx0Y29uc3Qgc3VtVmFsdWUgPSBjcmVhdGVTdW1WYWx1ZShjc3NOdW1lcmljVmFsdWUpO1xuXHRpZiAoIXN1bVZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKCk7XG5cdGlmIChzdW1WYWx1ZS5sZW5ndGggPiAxKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiU3VtIGhhcyBtb3JlIHRoYW4gb25lIGl0ZW1cIik7XG5cdGNvbnN0IGl0ZW0gPSBjb252ZXJ0Q1NTVW5pdFZhbHVlKGNyZWF0ZUNTU1VuaXRWYWx1ZShzdW1WYWx1ZVswXSksIHVuaXQpO1xuXHRpZiAoaXRlbSA9PT0gbnVsbCkgdGhyb3cgbmV3IFR5cGVFcnJvcigpO1xuXHRyZXR1cm4gaXRlbTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZUNTU1VuaXRWYWx1ZShzdW1WYWx1ZUl0ZW0pIHtcblx0Y29uc3QgW3ZhbHVlLCB1bml0TWFwXSA9IHN1bVZhbHVlSXRlbTtcblx0Y29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKHVuaXRNYXApO1xuXHRpZiAoZW50cmllcy5sZW5ndGggPiAxKSByZXR1cm4gbnVsbDtcblx0aWYgKGVudHJpZXMubGVuZ3RoID09PSAwKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbHVlLCBcIm51bWJlclwiKTtcblx0Y29uc3QgZW50cnkgPSBlbnRyaWVzWzBdO1xuXHRpZiAoZW50cnlbMV0gIT09IDEpIHJldHVybiBudWxsO1xuXHRlbHNlIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodmFsdWUsIGVudHJ5WzBdKTtcbn1cbmZ1bmN0aW9uIHRvU3VtKGNzc051bWVyaWNWYWx1ZSwgLi4udW5pdHMyKSB7XG5cdGlmICh1bml0czIgJiYgdW5pdHMyLmxlbmd0aCkge1xuXHRcdGZvciAoY29uc3QgdW5pdCBvZiB1bml0czIpIGlmIChjcmVhdGVBVHlwZSh1bml0KSA9PT0gbnVsbCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgSW52YWxpZCB1bml0OiAke3VuaXR9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRpZiAobmV3IFNldCh1bml0czIpLnNpemUgIT09IHVuaXRzMi5sZW5ndGgpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJEdXBsaWNhdGUgdW5pdHMgYXJlIG5vdCBhbGxvd2VkXCIpO1xuXHR9XG5cdGNvbnN0IHN1bSA9IGNyZWF0ZVN1bVZhbHVlKGNzc051bWVyaWNWYWx1ZSk7XG5cdGlmICghc3VtKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRmFpbGVkIHRvIGNyZWF0ZSBzdW0gdmFsdWVcIik7XG5cdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRmb3IgKGNvbnN0IGl0ZW0gb2Ygc3VtKSB7XG5cdFx0Y29uc3QgdmFsID0gY3JlYXRlQ1NTVW5pdFZhbHVlKGl0ZW0pO1xuXHRcdGlmICh2YWwgPT09IG51bGwpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJGYWlsZWQgdG8gY3JlYXRlIENTU1VuaXRWYWx1ZSBmcm9tIHN1bSBpdGVtXCIpO1xuXHRcdHZhbHVlcy5wdXNoKHZhbCk7XG5cdH1cblx0aWYgKCF1bml0czIgfHwgdW5pdHMyLmxlbmd0aCA9PT0gMCkge1xuXHRcdHZhbHVlcy5zb3J0KChhLCBiKSA9PiBhLnVuaXQubG9jYWxlQ29tcGFyZShiLnVuaXQpKTtcblx0XHRyZXR1cm4gbmV3IENTU01hdGhTdW0oLi4udmFsdWVzKTtcblx0fVxuXHRjb25zdCByZXN1bHQgPSBbXTtcblx0Y29uc3QgcmVtYWluaW5nVmFsdWVzID0gWy4uLnZhbHVlc107XG5cdGZvciAoY29uc3QgdW5pdCBvZiB1bml0czIpIHtcblx0XHRsZXQgdGVtcFZhbHVlID0gMDtcblx0XHRmb3IgKGxldCBpID0gcmVtYWluaW5nVmFsdWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHJlbWFpbmluZ1ZhbHVlc1tpXTtcblx0XHRcdGNvbnN0IGNvbnZlcnRlZCA9IGNvbnZlcnRDU1NVbml0VmFsdWUodmFsdWUsIHVuaXQpO1xuXHRcdFx0aWYgKGNvbnZlcnRlZCAhPT0gbnVsbCkge1xuXHRcdFx0XHR0ZW1wVmFsdWUgKz0gY29udmVydGVkLnZhbHVlO1xuXHRcdFx0XHRyZW1haW5pbmdWYWx1ZXMuc3BsaWNlKGksIDEpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZXN1bHQucHVzaChuZXcgQ1NTVW5pdFZhbHVlJDEodGVtcFZhbHVlLCB1bml0KSk7XG5cdH1cblx0aWYgKHJlbWFpbmluZ1ZhbHVlcy5sZW5ndGggPiAwKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiTGVmdG92ZXIgdW5pdHMgdGhhdCB3ZXJlIG5vdCBhc2tlZCBmb3JcIik7XG5cdHJldHVybiBuZXcgQ1NTTWF0aFN1bSguLi5yZXN1bHQpO1xufVxudmFyIENTU0Z1bmN0aW9uID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihuYW1lLCB2YWx1ZXMpIHtcblx0XHR0aGlzLm5hbWUgPSBuYW1lO1xuXHRcdHRoaXMudmFsdWVzID0gdmFsdWVzO1xuXHR9XG5cdG5hbWU7XG5cdHZhbHVlcztcbn07XG52YXIgQ1NTU2ltcGxlQmxvY2sgPSBjbGFzcyB7XG5cdGNvbnN0cnVjdG9yKHZhbHVlLCBhc3NvY2lhdGVkVG9rZW4pIHtcblx0XHR0aGlzLnZhbHVlID0gdmFsdWU7XG5cdFx0dGhpcy5hc3NvY2lhdGVkVG9rZW4gPSBhc3NvY2lhdGVkVG9rZW47XG5cdH1cblx0dmFsdWU7XG5cdGFzc29jaWF0ZWRUb2tlbjtcbn07XG5mdW5jdGlvbiBub3JtYWxpemVJbnRvVG9rZW5TdHJlYW0oaW5wdXQpIHtcblx0aWYgKEFycmF5LmlzQXJyYXkoaW5wdXQpKSByZXR1cm4gaW5wdXQ7XG5cdGlmICh0eXBlb2YgaW5wdXQgPT09IFwic3RyaW5nXCIpIHJldHVybiB0b2tlbml6ZVN0cmluZyhpbnB1dCk7XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgaW5wdXQgdHlwZSAke3R5cGVvZiBpbnB1dH1gKTtcbn1cbmZ1bmN0aW9uIGNvbnN1bWVGdW5jdGlvbih0b2tlbiwgdG9rZW5zKSB7XG5cdGNvbnN0IGZ1bmMgPSBuZXcgQ1NTRnVuY3Rpb24odG9rZW4udmFsdWUsIFtdKTtcblx0d2hpbGUgKHRydWUpIHtcblx0XHRjb25zdCBuZXh0VG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAobmV4dFRva2VuIGluc3RhbmNlb2YgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gZnVuYztcblx0XHRlbHNlIGlmICh0eXBlb2YgbmV4dFRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gZnVuYztcblx0XHRlbHNlIHtcblx0XHRcdHRva2Vucy51bnNoaWZ0KG5leHRUb2tlbik7XG5cdFx0XHRmdW5jLnZhbHVlcy5wdXNoKGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpKTtcblx0XHR9XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVTaW1wbGVCbG9jayh0b2tlbnMsIGN1cnJlbnRJbnB1dFRva2VuKSB7XG5cdGxldCBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yO1xuXHRpZiAoY3VycmVudElucHV0VG9rZW4gaW5zdGFuY2VvZiBMZWZ0Q3VybHlCcmFja2V0VG9rZW4pIGVuZGluZ1Rva2VuQ29uc3RydWN0b3IgPSBSaWdodEN1cmx5QnJhY2tldFRva2VuO1xuXHRlbHNlIGlmIChjdXJyZW50SW5wdXRUb2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yID0gUmlnaHRQYXJlbnRoZXNpc1Rva2VuO1xuXHRlbHNlIGlmIChjdXJyZW50SW5wdXRUb2tlbiBpbnN0YW5jZW9mIExlZnRTcXVhcmVCcmFja2V0VG9rZW4pIGVuZGluZ1Rva2VuQ29uc3RydWN0b3IgPSBSaWdodFNxdWFyZUJyYWNrZXRUb2tlbjtcblx0ZWxzZSByZXR1cm47XG5cdGNvbnN0IHNpbXBsZUJsb2NrID0gbmV3IENTU1NpbXBsZUJsb2NrKFtdLCBjdXJyZW50SW5wdXRUb2tlbik7XG5cdHdoaWxlICh0cnVlKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBlbmRpbmdUb2tlbkNvbnN0cnVjdG9yKSByZXR1cm4gc2ltcGxlQmxvY2s7XG5cdFx0ZWxzZSBpZiAodHlwZW9mIHRva2VuID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gc2ltcGxlQmxvY2s7XG5cdFx0ZWxzZSB7XG5cdFx0XHR0b2tlbnMudW5zaGlmdCh0b2tlbik7XG5cdFx0XHRzaW1wbGVCbG9jay52YWx1ZS5wdXNoKGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpKTtcblx0XHR9XG5cdH1cbn1cbmZ1bmN0aW9uIGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpIHtcblx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdEN1cmx5QnJhY2tldFRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgTGVmdFNxdWFyZUJyYWNrZXRUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gY29uc3VtZVNpbXBsZUJsb2NrKHRva2VucywgdG9rZW4pO1xuXHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHJldHVybiBjb25zdW1lRnVuY3Rpb24odG9rZW4sIHRva2Vucyk7XG5cdGVsc2UgcmV0dXJuIHRva2VuO1xufVxuZnVuY3Rpb24gcGFyc2VDb21wb25lbnRWYWx1ZShpbnB1dCkge1xuXHRjb25zdCB0b2tlbnMgPSBub3JtYWxpemVJbnRvVG9rZW5TdHJlYW0oaW5wdXQpO1xuXHR3aGlsZSAodG9rZW5zWzBdIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuKSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHR5cGVvZiB0b2tlbnNbMF0gPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBudWxsO1xuXHRjb25zdCByZXR1cm5WYWx1ZSA9IGNvbnN1bWVDb21wb25lbnRWYWx1ZSh0b2tlbnMpO1xuXHR3aGlsZSAodG9rZW5zWzBdIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuKSB0b2tlbnMuc2hpZnQoKTtcblx0aWYgKHR5cGVvZiB0b2tlbnNbMF0gPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiByZXR1cm5WYWx1ZTtcblx0ZWxzZSByZXR1cm4gbnVsbDtcbn1cbmZ1bmN0aW9uIHByZWNlZGVuY2UodG9rZW4pIHtcblx0aWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdG9rZW4gaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHJldHVybiA2O1xuXHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIERlbGltVG9rZW4pIHtcblx0XHRpZiAodG9rZW4uaXNVbmFyeSkgcmV0dXJuIDU7XG5cdFx0c3dpdGNoICh0b2tlbi52YWx1ZSkge1xuXHRcdFx0Y2FzZSBcIipcIjogcmV0dXJuIDQ7XG5cdFx0XHRjYXNlIFwiL1wiOiByZXR1cm4gNDtcblx0XHRcdGNhc2UgXCIrXCI6IHJldHVybiAyO1xuXHRcdFx0Y2FzZSBcIi1cIjogcmV0dXJuIDI7XG5cdFx0fVxuXHR9XG5cdHJldHVybiAwO1xufVxuZnVuY3Rpb24gbGFzdChpdGVtcykge1xuXHRyZXR1cm4gaXRlbXNbaXRlbXMubGVuZ3RoIC0gMV07XG59XG5mdW5jdGlvbiB0b05BcnlBc3ROb2RlKG9wZXJhdG9yVG9rZW4sIGZpcnN0LCBzZWNvbmQpIHtcblx0Y29uc3QgdHlwZSA9IFtcIitcIiwgXCItXCJdLmluY2x1ZGVzKG9wZXJhdG9yVG9rZW4udmFsdWUpID8gXCJBRERJVElPTlwiIDogXCJNVUxUSVBMSUNBVElPTlwiO1xuXHRjb25zdCBmaXJzdFZhbHVlcyA9IGZpcnN0ICYmIGZpcnN0LnR5cGUgPT09IHR5cGUgPyBmaXJzdC52YWx1ZXMgOiBbZmlyc3RdO1xuXHRjb25zdCBzZWNvbmRWYWx1ZXMgPSBzZWNvbmQgJiYgc2Vjb25kLnR5cGUgPT09IHR5cGUgPyBzZWNvbmQudmFsdWVzIDogW3NlY29uZF07XG5cdGlmIChvcGVyYXRvclRva2VuLnZhbHVlID09PSBcIi1cIikgc2Vjb25kVmFsdWVzWzBdID0ge1xuXHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0dmFsdWU6IHNlY29uZFZhbHVlc1swXVxuXHR9O1xuXHRlbHNlIGlmIChvcGVyYXRvclRva2VuLnZhbHVlID09PSBcIi9cIikgc2Vjb25kVmFsdWVzWzBdID0ge1xuXHRcdHR5cGU6IFwiSU5WRVJUXCIsXG5cdFx0dmFsdWU6IHNlY29uZFZhbHVlc1swXVxuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdHR5cGUsXG5cdFx0dmFsdWVzOiBbLi4uZmlyc3RWYWx1ZXMsIC4uLnNlY29uZFZhbHVlc11cblx0fTtcbn1cbmZ1bmN0aW9uIGNvbnZlcnRUb2tlbnNUb0FTVCh0b2tlbnMpIHtcblx0Y29uc3Qgb3BlcmF0b3JTdGFjayA9IFtdO1xuXHRjb25zdCB0cmVlID0gW107XG5cdGxldCBwcmV2Tm9uV2hpdGVzcGFjZSA9IG51bGw7XG5cdHdoaWxlICh0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnMuc2hpZnQoKTtcblx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBOdW1iZXJUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgUGVyY2VudGFnZVRva2VuIHx8IHRva2VuIGluc3RhbmNlb2YgQ1NTRnVuY3Rpb24gfHwgdG9rZW4gaW5zdGFuY2VvZiBDU1NTaW1wbGVCbG9jayB8fCB0b2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHtcblx0XHRcdHRyZWUucHVzaCh0b2tlbik7XG5cdFx0XHRwcmV2Tm9uV2hpdGVzcGFjZSA9IHRva2VuO1xuXHRcdH0gZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBEZWxpbVRva2VuICYmIFtcblx0XHRcdFwiKlwiLFxuXHRcdFx0XCIvXCIsXG5cdFx0XHRcIitcIixcblx0XHRcdFwiLVwiXG5cdFx0XS5pbmNsdWRlcyh0b2tlbi52YWx1ZSkpIHtcblx0XHRcdGlmIChwcmV2Tm9uV2hpdGVzcGFjZSA9PT0gbnVsbCB8fCBwcmV2Tm9uV2hpdGVzcGFjZSBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuIHx8IHByZXZOb25XaGl0ZXNwYWNlIGluc3RhbmNlb2YgRGVsaW1Ub2tlbiAmJiBbXG5cdFx0XHRcdFwiKlwiLFxuXHRcdFx0XHRcIi9cIixcblx0XHRcdFx0XCIrXCIsXG5cdFx0XHRcdFwiLVwiXG5cdFx0XHRdLmluY2x1ZGVzKHByZXZOb25XaGl0ZXNwYWNlLnZhbHVlKSkge1xuXHRcdFx0XHRpZiAodG9rZW4udmFsdWUgPT09IFwiLVwiKSB7XG5cdFx0XHRcdFx0dG9rZW4uaXNVbmFyeSA9IHRydWU7XG5cdFx0XHRcdFx0b3BlcmF0b3JTdGFjay5wdXNoKHRva2VuKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdHdoaWxlIChvcGVyYXRvclN0YWNrLmxlbmd0aCAmJiAhKGxhc3Qob3BlcmF0b3JTdGFjaykgaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikgJiYgcHJlY2VkZW5jZShsYXN0KG9wZXJhdG9yU3RhY2spKSA+IHByZWNlZGVuY2UodG9rZW4pKSB7XG5cdFx0XHRcdGNvbnN0IG8yID0gb3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdFx0XHRjb25zdCB2YWx1ZSA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0dHJlZS5wdXNoKHtcblx0XHRcdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdFx0XHR2YWx1ZVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGNvbnN0IHNlY29uZCA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZmlyc3QgPSB0cmVlLnBvcCgpO1xuXHRcdFx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdG9wZXJhdG9yU3RhY2sucHVzaCh0b2tlbik7XG5cdFx0XHRwcmV2Tm9uV2hpdGVzcGFjZSA9IHRva2VuO1xuXHRcdH0gZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdFx0b3BlcmF0b3JTdGFjay5wdXNoKHRva2VuKTtcblx0XHRcdHByZXZOb25XaGl0ZXNwYWNlID0gdG9rZW47XG5cdFx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdFx0aWYgKCFvcGVyYXRvclN0YWNrLmxlbmd0aCkgcmV0dXJuIG51bGw7XG5cdFx0XHR3aGlsZSAoIShsYXN0KG9wZXJhdG9yU3RhY2spIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4pKSB7XG5cdFx0XHRcdGNvbnN0IG8yID0gb3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdFx0XHRjb25zdCB2YWx1ZSA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0dHJlZS5wdXNoKHtcblx0XHRcdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdFx0XHR2YWx1ZVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGNvbnN0IHNlY29uZCA9IHRyZWUucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZmlyc3QgPSB0cmVlLnBvcCgpO1xuXHRcdFx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmICghKGxhc3Qob3BlcmF0b3JTdGFjaykgaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbikpIHJldHVybiBudWxsO1xuXHRcdFx0b3BlcmF0b3JTdGFjay5wb3AoKTtcblx0XHRcdHByZXZOb25XaGl0ZXNwYWNlID0gdG9rZW47XG5cdFx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikge30gZWxzZSByZXR1cm4gbnVsbDtcblx0fVxuXHR3aGlsZSAob3BlcmF0b3JTdGFjay5sZW5ndGgpIHtcblx0XHRpZiAobGFzdChvcGVyYXRvclN0YWNrKSBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSByZXR1cm4gbnVsbDtcblx0XHRjb25zdCBvMiA9IG9wZXJhdG9yU3RhY2sucG9wKCk7XG5cdFx0aWYgKG8yLmlzVW5hcnkpIHtcblx0XHRcdGNvbnN0IHZhbHVlID0gdHJlZS5wb3AoKTtcblx0XHRcdHRyZWUucHVzaCh7XG5cdFx0XHRcdHR5cGU6IFwiTkVHQVRFXCIsXG5cdFx0XHRcdHZhbHVlXG5cdFx0XHR9KTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29uc3Qgc2Vjb25kID0gdHJlZS5wb3AoKTtcblx0XHRcdGNvbnN0IGZpcnN0ID0gdHJlZS5wb3AoKTtcblx0XHRcdHRyZWUucHVzaCh0b05BcnlBc3ROb2RlKG8yLCBmaXJzdCwgc2Vjb25kKSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0cmVlWzBdO1xufVxuZnVuY3Rpb24gdHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUobm9kZSkge1xuXHRpZiAobm9kZS50eXBlID09PSBcIkFERElUSU9OXCIpIHJldHVybiBuZXcgQ1NTTWF0aFN1bSguLi5ub2RlLnZhbHVlcy5tYXAoKHZhbHVlKSA9PiB0cmFuc2Zvcm1Ub0NTU051bWVyaWNWYWx1ZSh2YWx1ZSkpKTtcblx0ZWxzZSBpZiAobm9kZS50eXBlID09PSBcIk1VTFRJUExJQ0FUSU9OXCIpIHJldHVybiBuZXcgQ1NTTWF0aFByb2R1Y3QoLi4ubm9kZS52YWx1ZXMubWFwKCh2YWx1ZSkgPT4gdHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUodmFsdWUpKSk7XG5cdGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gXCJORUdBVEVcIikgcmV0dXJuIG5ldyBDU1NNYXRoTmVnYXRlKHRyYW5zZm9ybVRvQ1NTTnVtZXJpY1ZhbHVlKG5vZGUudmFsdWUpKTtcblx0ZWxzZSBpZiAobm9kZS50eXBlID09PSBcIklOVkVSVFwiKSByZXR1cm4gbmV3IENTU01hdGhJbnZlcnQodHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUobm9kZS52YWx1ZSkpO1xuXHRlbHNlIGlmIChub2RlIGluc3RhbmNlb2YgQ1NTU2ltcGxlQmxvY2spIHJldHVybiByZWlmeU1hdGhFeHByZXNzaW9uKG5ldyBDU1NGdW5jdGlvbihcImNhbGNcIiwgbm9kZS52YWx1ZSkpO1xuXHRlbHNlIGlmIChub2RlIGluc3RhbmNlb2YgSWRlbnRUb2tlbikge1xuXHRcdGlmIChub2RlLnZhbHVlID09PSBcImVcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLkUsIFwibnVtYmVyXCIpO1xuXHRcdGVsc2UgaWYgKG5vZGUudmFsdWUgPT09IFwicGlcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShNYXRoLlBJLCBcIm51bWJlclwiKTtcblx0XHRlbHNlIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIG1hdGggZXhwcmVzc2lvblwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHR9IGVsc2UgcmV0dXJuIHJlaWZ5TnVtZXJpY1ZhbHVlKG5vZGUpO1xufVxuZnVuY3Rpb24gc3BsaXRUb2tlbnNCeUNvbW1hKHRva2Vucykge1xuXHRjb25zdCBhcmdzID0gW107XG5cdGxldCBjdXJyZW50QXJnID0gW107XG5cdGZvciAoY29uc3QgdG9rZW4gb2YgdG9rZW5zKSBpZiAodG9rZW4gaW5zdGFuY2VvZiBDb21tYVRva2VuKSB7XG5cdFx0YXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRcdGN1cnJlbnRBcmcgPSBbXTtcblx0fSBlbHNlIGN1cnJlbnRBcmcucHVzaCh0b2tlbik7XG5cdGFyZ3MucHVzaChjdXJyZW50QXJnKTtcblx0cmV0dXJuIGFyZ3M7XG59XG5mdW5jdGlvbiByZWlmeU1hdGhFeHByZXNzaW9uKG51bSkge1xuXHRpZiAobnVtLm5hbWUgPT09IFwibWluXCIgfHwgbnVtLm5hbWUgPT09IFwibWF4XCIgfHwgbnVtLm5hbWUgPT09IFwiY2xhbXBcIikge1xuXHRcdGNvbnN0IHBhcnNlZEFyZ3MgPSBzcGxpdFRva2Vuc0J5Q29tbWEobnVtLnZhbHVlcykubWFwKChhcmcpID0+IHtcblx0XHRcdGlmIChhcmcuZmlsdGVyKCh0KSA9PiAhKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pKS5sZW5ndGggPT09IDApIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJFbXB0eSBhcmd1bWVudCBpbiBtYXRoIGZ1bmN0aW9uXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRyZXR1cm4gc2ltcGxpZnlDYWxjdWxhdGlvbihyZWlmeU1hdGhFeHByZXNzaW9uKG5ldyBDU1NGdW5jdGlvbihcImNhbGNcIiwgYXJnKSkpO1xuXHRcdH0pO1xuXHRcdGlmIChudW0ubmFtZSA9PT0gXCJtaW5cIikgcmV0dXJuIG5ldyBDU1NNYXRoTWluKC4uLnBhcnNlZEFyZ3MpO1xuXHRcdGVsc2UgaWYgKG51bS5uYW1lID09PSBcIm1heFwiKSByZXR1cm4gbmV3IENTU01hdGhNYXgoLi4ucGFyc2VkQXJncyk7XG5cdFx0ZWxzZSB7XG5cdFx0XHRpZiAocGFyc2VkQXJncy5sZW5ndGggIT09IDMpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJjbGFtcCgpIHJlcXVpcmVzIGV4YWN0bHkgMyBhcmd1bWVudHNcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRcdHJldHVybiBuZXcgQ1NTTWF0aENsYW1wKHBhcnNlZEFyZ3NbMF0sIHBhcnNlZEFyZ3NbMV0sIHBhcnNlZEFyZ3NbMl0pO1xuXHRcdH1cblx0fVxuXHRpZiAobnVtLm5hbWUgIT09IFwiY2FsY1wiKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiRXhwZWN0ZWQgY2FsYygpLCBtaW4oKSwgbWF4KCkgb3IgY2xhbXAoKVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRjb25zdCBudW1lcmljVmFsdWUgPSB0cmFuc2Zvcm1Ub0NTU051bWVyaWNWYWx1ZShjb252ZXJ0VG9rZW5zVG9BU1QoWy4uLm51bS52YWx1ZXNdKSk7XG5cdGxldCBzaW1wbGlmaWVkVmFsdWU7XG5cdHRyeSB7XG5cdFx0c2ltcGxpZmllZFZhbHVlID0gc2ltcGxpZnlDYWxjdWxhdGlvbihudW1lcmljVmFsdWUpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIkZhaWxlZCB0byBzaW1wbGlmeSBjYWxjdWxhdGlvblwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHR9XG5cdGlmIChzaW1wbGlmaWVkVmFsdWUgaW5zdGFuY2VvZiBDU1NVbml0VmFsdWUkMSkgcmV0dXJuIG5ldyBDU1NNYXRoU3VtKHNpbXBsaWZpZWRWYWx1ZSk7XG5cdGVsc2UgcmV0dXJuIHNpbXBsaWZpZWRWYWx1ZTtcbn1cbmZ1bmN0aW9uIHJlaWZ5TnVtZXJpY1ZhbHVlKG51bSkge1xuXHRpZiAobnVtIGluc3RhbmNlb2YgQ1NTRnVuY3Rpb24gJiYgW1xuXHRcdFwiY2FsY1wiLFxuXHRcdFwibWluXCIsXG5cdFx0XCJtYXhcIixcblx0XHRcImNsYW1wXCJcblx0XS5pbmNsdWRlcyhudW0ubmFtZSkpIHJldHVybiByZWlmeU1hdGhFeHByZXNzaW9uKG51bSk7XG5cdGlmIChudW0gaW5zdGFuY2VvZiBOdW1iZXJUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMShudW0udmFsdWUsIFwibnVtYmVyXCIpO1xuXHRlbHNlIGlmIChudW0gaW5zdGFuY2VvZiBQZXJjZW50YWdlVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEobnVtLnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdGVsc2UgaWYgKG51bSBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKG51bS52YWx1ZSwgbnVtLnVuaXQpO1xuXHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBudW1lcmljIHRva2VuXCIsIFwiU3ludGF4RXJyb3JcIik7XG59XG5mdW5jdGlvbiBwYXJzZUNTU051bWVyaWNWYWx1ZShjc3NUZXh0KSB7XG5cdGNvbnN0IHJlc3VsdCA9IHBhcnNlQ29tcG9uZW50VmFsdWUoY3NzVGV4dCk7XG5cdGlmIChyZXN1bHQgPT09IG51bGwpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIENTUyBudW1lcmljIHZhbHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdGlmICghKHJlc3VsdCBpbnN0YW5jZW9mIE51bWJlclRva2VuIHx8IHJlc3VsdCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbiB8fCByZXN1bHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbiB8fCByZXN1bHQgaW5zdGFuY2VvZiBDU1NGdW5jdGlvbikpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIENTUyBudW1lcmljIHZhbHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdGlmIChyZXN1bHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbikge1xuXHRcdGlmIChjcmVhdGVBVHlwZShyZXN1bHQudW5pdCkgPT09IG51bGwpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIHVuaXRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHR0cnkge1xuXHRcdHJldHVybiByZWlmeU51bWVyaWNWYWx1ZShyZXN1bHQpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKGUgaW5zdGFuY2VvZiBUeXBlRXJyb3IgfHwgZSBpbnN0YW5jZW9mIFJhbmdlRXJyb3IpIHRocm93IG5ldyBET01FeGNlcHRpb24oZS5tZXNzYWdlLCBcIlN5bnRheEVycm9yXCIpO1xuXHRcdHRocm93IGU7XG5cdH1cbn1cbnJlZ2lzdGVyTnVtZXJpY0NsYXNzZXMoe1xuXHRVbml0VmFsdWU6IENTU1VuaXRWYWx1ZSQxLFxuXHRNYXRoU3VtOiBDU1NNYXRoU3VtLFxuXHRNYXRoUHJvZHVjdDogQ1NTTWF0aFByb2R1Y3QsXG5cdE1hdGhOZWdhdGU6IENTU01hdGhOZWdhdGUsXG5cdE1hdGhJbnZlcnQ6IENTU01hdGhJbnZlcnQsXG5cdE1hdGhNaW46IENTU01hdGhNaW4sXG5cdE1hdGhNYXg6IENTU01hdGhNYXgsXG5cdE1hdGhDbGFtcDogQ1NTTWF0aENsYW1wXG59KTtcbnJlZ2lzdGVyUGFyc2VyczIoe1xuXHRwYXJzZTogcGFyc2VDU1NOdW1lcmljVmFsdWUsXG5cdHRvLFxuXHR0b1N1bVxufSk7XG52YXIgQ1NTVHJhbnNmb3JtQ29tcG9uZW50ID0gY2xhc3MgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdGlmICh0aGlzLmNvbnN0cnVjdG9yID09PSBfQ1NTVHJhbnNmb3JtQ29tcG9uZW50KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTVHJhbnNmb3JtQ29tcG9uZW50IGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBwcm9wZXJ0eVwiKTtcblx0fVxuXHRzZXQgaXMyRCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBwcm9wZXJ0eVwiKTtcblx0fVxuXHR0b01hdHJpeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybUNvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtQ29tcG9uZW50XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJBYnN0cmFjdCBtZXRob2RcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1Db21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zZm9ybUNvbXBvbmVudFwiKTtcblx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKFwiQWJzdHJhY3QgbWV0aG9kXCIpO1xuXHR9XG5cdGdldCBbU3ltYm9sLnRvU3RyaW5nVGFnXSgpIHtcblx0XHRyZXR1cm4gdGhpcy5jb25zdHJ1Y3Rvci5uYW1lO1xuXHR9XG59O1xuZnVuY3Rpb24gaXNOdW1iZXJWYWx1ZSh2YWwpIHtcblx0aWYgKHR5cGVvZiB2YWwgPT09IFwibnVtYmVyXCIpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gbWF0Y2hlc051bWJlcih2YWwudHlwZSgpKTtcbn1cbnZhciBDU1NUcmFuc2Zvcm1WYWx1ZSA9IGNsYXNzIF9DU1NUcmFuc2Zvcm1WYWx1ZSBleHRlbmRzIENTU1N0eWxlVmFsdWUkMSB7XG5cdF9jb21wb25lbnRzO1xuXHRjb25zdHJ1Y3Rvcih0cmFuc2Zvcm1zKSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAoIUFycmF5LmlzQXJyYXkodHJhbnNmb3JtcykgfHwgdHJhbnNmb3Jtcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2Zvcm1WYWx1ZSBjb25zdHJ1Y3RvciByZXF1aXJlcyBhIG5vbi1lbXB0eSBzZXF1ZW5jZSBvZiBDU1NUcmFuc2Zvcm1Db21wb25lbnRzXCIpO1xuXHRcdHRoaXMuX2NvbXBvbmVudHMgPSBbLi4udHJhbnNmb3Jtc107XG5cdFx0cmV0dXJuIG5ldyBQcm94eSh0aGlzLCB7XG5cdFx0XHRnZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcikge1xuXHRcdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3RyaW5nXCIpIHtcblx0XHRcdFx0XHRjb25zdCBpbmRleCA9IE51bWJlcihwcm9wKTtcblx0XHRcdFx0XHRpZiAoTnVtYmVyLmlzSW50ZWdlcihpbmRleCkgJiYgaW5kZXggPj0gMCAmJiBpbmRleCA8IHRhcmdldC5fY29tcG9uZW50cy5sZW5ndGgpIHJldHVybiB0YXJnZXQuX2NvbXBvbmVudHNbaW5kZXhdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LmdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKTtcblx0XHRcdH0sXG5cdFx0XHRzZXQodGFyZ2V0LCBwcm9wLCB2YWx1ZSwgcmVjZWl2ZXIpIHtcblx0XHRcdFx0aWYgKHR5cGVvZiBwcm9wID09PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRcdFx0Y29uc3QgaW5kZXggPSBOdW1iZXIocHJvcCk7XG5cdFx0XHRcdFx0aWYgKE51bWJlci5pc0ludGVnZXIoaW5kZXgpICYmIGluZGV4ID49IDApIHtcblx0XHRcdFx0XHRcdGlmIChpbmRleCA+IHRhcmdldC5fY29tcG9uZW50cy5sZW5ndGgpIHRocm93IG5ldyBSYW5nZUVycm9yKFwiSW5kZXggb3V0IG9mIHJhbmdlXCIpO1xuXHRcdFx0XHRcdFx0dGFyZ2V0Ll9jb21wb25lbnRzW2luZGV4XSA9IHZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LnNldCh0YXJnZXQsIHByb3AsIHZhbHVlLCByZWNlaXZlcik7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGxlbmd0aCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY29tcG9uZW50cy5sZW5ndGg7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMuZXZlcnkoKGNvbXApID0+IGNvbXAuaXMyRCk7XG5cdH1cblx0dG9NYXRyaXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0bGV0IG1hdHJpeCA9IG5ldyBET01NYXRyaXgoKTtcblx0XHRmb3IgKGNvbnN0IGNvbXAgb2YgdGhpcy5fY29tcG9uZW50cykgbWF0cml4Lm11bHRpcGx5U2VsZihjb21wLnRvTWF0cml4KCkpO1xuXHRcdHJldHVybiBtYXRyaXg7XG5cdH1cblx0KltTeW1ib2wuaXRlcmF0b3JdKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNmb3JtVmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zZm9ybVZhbHVlXCIpO1xuXHRcdGZvciAoY29uc3QgY29tcCBvZiB0aGlzLl9jb21wb25lbnRzKSB5aWVsZCBjb21wO1xuXHR9XG5cdGVudHJpZXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMuZW50cmllcygpO1xuXHR9XG5cdGtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMua2V5cygpO1xuXHR9XG5cdHZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY29tcG9uZW50cy52YWx1ZXMoKTtcblx0fVxuXHRmb3JFYWNoKGNhbGxiYWNrZm4sIHRoaXNBcmcpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zZm9ybVZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2Zvcm1WYWx1ZVwiKTtcblx0XHR0aGlzLl9jb21wb25lbnRzLmZvckVhY2goKHZhbCwgaW5kZXgpID0+IGNhbGxiYWNrZm4uY2FsbCh0aGlzQXJnLCB2YWwsIGluZGV4LCB0aGlzKSk7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2Zvcm1WYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbXBvbmVudHMubWFwKChjb21wKSA9PiBjb21wLnRvU3RyaW5nKCkpLmpvaW4oXCIgXCIpO1xuXHR9XG59O1xudmFyIENTU1RyYW5zbGF0ZSA9IGNsYXNzIF9DU1NUcmFuc2xhdGUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfeDtcblx0X3k7XG5cdF96O1xuXHRfaXMyRDtcblx0Y29uc3RydWN0b3IoeCwgeSwgeikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy54ID0geDtcblx0XHR0aGlzLnkgPSB5O1xuXHRcdGlmICh6ICE9PSB2b2lkIDApIHtcblx0XHRcdHRoaXMueiA9IHo7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuX3ogPSBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKTtcblx0XHRcdHRoaXMuX2lzMkQgPSB0cnVlO1xuXHRcdH1cblx0fVxuXHRnZXQgeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl94O1xuXHR9XG5cdHNldCB4KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2xhdGUueCBtdXN0IGJlIGEgbGVuZ3RoIG9yIHBlcmNlbnRhZ2VcIik7XG5cdFx0dGhpcy5feCA9IHZhbDtcblx0fVxuXHRnZXQgeSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl95O1xuXHR9XG5cdHNldCB5KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2xhdGUueSBtdXN0IGJlIGEgbGVuZ3RoIG9yIHBlcmNlbnRhZ2VcIik7XG5cdFx0dGhpcy5feSA9IHZhbDtcblx0fVxuXHRnZXQgeigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl96O1xuXHR9XG5cdHNldCB6KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB8fCAhbWF0Y2hlc0xlbmd0aCh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1RyYW5zbGF0ZS56IG11c3QgYmUgYSBsZW5ndGhcIik7XG5cdFx0dGhpcy5feiA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1RyYW5zbGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTVHJhbnNsYXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9pczJEO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NUcmFuc2xhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1RyYW5zbGF0ZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB0aGlzLl96ID0gbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwicHhcIik7XG5cdH1cblx0dG9NYXRyaXgoKSB7XG5cdFx0aWYgKHRoaXMuaXMyRCkge1xuXHRcdFx0Y29uc3QgeFB4ID0gdGhpcy54LnRvKFwicHhcIikudmFsdWU7XG5cdFx0XHRjb25zdCB5UHggPSB0aGlzLnkudG8oXCJweFwiKS52YWx1ZTtcblx0XHRcdHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdFx0MSxcblx0XHRcdFx0MCxcblx0XHRcdFx0MCxcblx0XHRcdFx0MSxcblx0XHRcdFx0eFB4LFxuXHRcdFx0XHR5UHhcblx0XHRcdF0pO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb25zdCB4UHggPSB0aGlzLngudG8oXCJweFwiKS52YWx1ZTtcblx0XHRcdGNvbnN0IHlQeCA9IHRoaXMueS50byhcInB4XCIpLnZhbHVlO1xuXHRcdFx0Y29uc3QgelB4ID0gdGhpcy56LnRvKFwicHhcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS50cmFuc2xhdGVTZWxmKHhQeCwgeVB4LCB6UHgpO1xuXHRcdFx0cmV0dXJuIG07XG5cdFx0fVxuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTVHJhbnNsYXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NUcmFuc2xhdGVcIik7XG5cdFx0aWYgKHRoaXMuaXMyRCkgcmV0dXJuIGB0cmFuc2xhdGUoJHt0aGlzLngudG9TdHJpbmcoKX0sICR7dGhpcy55LnRvU3RyaW5nKCl9KWA7XG5cdFx0cmV0dXJuIGB0cmFuc2xhdGUzZCgke3RoaXMueC50b1N0cmluZygpfSwgJHt0aGlzLnkudG9TdHJpbmcoKX0sICR7dGhpcy56LnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTUm90YXRlID0gY2xhc3MgX0NTU1JvdGF0ZSBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF94O1xuXHRfeTtcblx0X3o7XG5cdF9hbmdsZTtcblx0X2lzMkQ7XG5cdGNvbnN0cnVjdG9yKGEsIGIsIGMsIGQpIHtcblx0XHRzdXBlcigpO1xuXHRcdGlmICh0eXBlb2YgYiA9PT0gXCJ1bmRlZmluZWRcIikge1xuXHRcdFx0dGhpcy5hbmdsZSA9IGE7XG5cdFx0XHR0aGlzLnggPSAwO1xuXHRcdFx0dGhpcy55ID0gMDtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0XHR0aGlzLl9pczJEID0gdHJ1ZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy54ID0gYTtcblx0XHRcdHRoaXMueSA9IGI7XG5cdFx0XHR0aGlzLnogPSBjO1xuXHRcdFx0dGhpcy5hbmdsZSA9IGQ7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fVxuXHR9XG5cdGdldCB4KCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUm90YXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSb3RhdGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3g7XG5cdH1cblx0c2V0IHgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRpZiAoIWlzTnVtYmVyVmFsdWUodmFsKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1JvdGF0ZS54IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feCA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRyZXR1cm4gdGhpcy5feTtcblx0fVxuXHRzZXQgeSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdGlmICghaXNOdW1iZXJWYWx1ZSh2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTUm90YXRlLnkgbXVzdCBiZSBhIG51bWJlclwiKTtcblx0XHR0aGlzLl95ID0gdG9OdW1lcmljVmFsdWUodmFsKTtcblx0fVxuXHRnZXQgeigpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl96O1xuXHR9XG5cdHNldCB6KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUm90YXRlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSb3RhdGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NSb3RhdGUueiBtdXN0IGJlIGEgbnVtYmVyXCIpO1xuXHRcdHRoaXMuX3ogPSB0b051bWVyaWNWYWx1ZSh2YWwpO1xuXHR9XG5cdGdldCBhbmdsZSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbmdsZTtcblx0fVxuXHRzZXQgYW5nbGUodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHRpZiAoISh2YWwgaW5zdGFuY2VvZiBDU1NOdW1lcmljVmFsdWUpIHx8ICFtYXRjaGVzQW5nbGUodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NSb3RhdGUuYW5nbGUgbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9hbmdsZSA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdHJldHVybiB0aGlzLl9pczJEO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSb3RhdGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JvdGF0ZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB7XG5cdFx0XHR0aGlzLnggPSAwO1xuXHRcdFx0dGhpcy55ID0gMDtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0fVxuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IGFuZ2xlRGVnID0gdGhpcy5hbmdsZS50byhcImRlZ1wiKS52YWx1ZTtcblx0XHRpZiAodGhpcy5pczJEKSB7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5yb3RhdGVTZWxmKGFuZ2xlRGVnKTtcblx0XHRcdHJldHVybiBtO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb25zdCB4VmFsID0gdG9OdW1lcmljVmFsdWUodGhpcy54KS50byhcIm51bWJlclwiKS52YWx1ZTtcblx0XHRcdGNvbnN0IHlWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLnkpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdFx0Y29uc3QgelZhbCA9IHRvTnVtZXJpY1ZhbHVlKHRoaXMueikudG8oXCJudW1iZXJcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5yb3RhdGVBeGlzQW5nbGVTZWxmKHhWYWwsIHlWYWwsIHpWYWwsIGFuZ2xlRGVnKTtcblx0XHRcdHJldHVybiBtO1xuXHRcdH1cblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JvdGF0ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUm90YXRlXCIpO1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBgcm90YXRlKCR7dGhpcy5hbmdsZS50b1N0cmluZygpfSlgO1xuXHRcdHJldHVybiBgcm90YXRlM2QoJHt0b051bWVyaWNWYWx1ZSh0aGlzLngpLnRvU3RyaW5nKCl9LCAke3RvTnVtZXJpY1ZhbHVlKHRoaXMueSkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy56KS50b1N0cmluZygpfSwgJHt0aGlzLmFuZ2xlLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTU2NhbGUgPSBjbGFzcyBfQ1NTU2NhbGUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfeDtcblx0X3k7XG5cdF96O1xuXHRfaXMyRDtcblx0Y29uc3RydWN0b3IoeCwgeSwgeikge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy54ID0geDtcblx0XHR0aGlzLnkgPSB5O1xuXHRcdGlmICh6ICE9PSB2b2lkIDApIHtcblx0XHRcdHRoaXMueiA9IHo7XG5cdFx0XHR0aGlzLl9pczJEID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMueiA9IDE7XG5cdFx0XHR0aGlzLl9pczJEID0gdHJ1ZTtcblx0XHR9XG5cdH1cblx0Z2V0IHgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3g7XG5cdH1cblx0c2V0IHgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS54IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feCA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3k7XG5cdH1cblx0c2V0IHkodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS55IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feSA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IHooKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX3o7XG5cdH1cblx0c2V0IHoodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKCFpc051bWJlclZhbHVlKHZhbCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTY2FsZS56IG11c3QgYmUgYSBudW1iZXJcIik7XG5cdFx0dGhpcy5feiA9IHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2lzMkQ7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NjYWxlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTY2FsZVwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsdWU7XG5cdFx0aWYgKHZhbHVlKSB0aGlzLnogPSAxO1xuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IHhWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLngpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdGNvbnN0IHlWYWwgPSB0b051bWVyaWNWYWx1ZSh0aGlzLnkpLnRvKFwibnVtYmVyXCIpLnZhbHVlO1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdHhWYWwsXG5cdFx0XHQwLFxuXHRcdFx0MCxcblx0XHRcdHlWYWwsXG5cdFx0XHQwLFxuXHRcdFx0MFxuXHRcdF0pO1xuXHRcdGVsc2Uge1xuXHRcdFx0Y29uc3QgelZhbCA9IHRvTnVtZXJpY1ZhbHVlKHRoaXMueikudG8oXCJudW1iZXJcIikudmFsdWU7XG5cdFx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdFx0bS5zY2FsZVNlbGYoeFZhbCwgeVZhbCwgelZhbCk7XG5cdFx0XHRyZXR1cm4gbTtcblx0XHR9XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTY2FsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2NhbGVcIik7XG5cdFx0aWYgKHRoaXMuaXMyRCkgcmV0dXJuIGBzY2FsZSgke3RvTnVtZXJpY1ZhbHVlKHRoaXMueCkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy55KS50b1N0cmluZygpfSlgO1xuXHRcdHJldHVybiBgc2NhbGUzZCgke3RvTnVtZXJpY1ZhbHVlKHRoaXMueCkudG9TdHJpbmcoKX0sICR7dG9OdW1lcmljVmFsdWUodGhpcy55KS50b1N0cmluZygpfSwgJHt0b051bWVyaWNWYWx1ZSh0aGlzLnopLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTU2tldyA9IGNsYXNzIF9DU1NTa2V3IGV4dGVuZHMgQ1NTVHJhbnNmb3JtQ29tcG9uZW50IHtcblx0X2F4O1xuXHRfYXk7XG5cdGNvbnN0cnVjdG9yKGF4LCBheSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5heCA9IGF4O1xuXHRcdHRoaXMuYXkgPSBheTtcblx0fVxuXHRnZXQgYXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdHJldHVybiB0aGlzLl9heDtcblx0fVxuXHRzZXQgYXgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXcuYXggbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9heCA9IHZhbDtcblx0fVxuXHRnZXQgYXkoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdHJldHVybiB0aGlzLl9heTtcblx0fVxuXHRzZXQgYXkodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXcuYXkgbXVzdCBiZSBhbiBhbmdsZVwiKTtcblx0XHR0aGlzLl9heSA9IHZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxuXHRzZXQgaXMyRCh2YWx1ZSkge31cblx0dG9NYXRyaXgoKSB7XG5cdFx0Y29uc3QgeERlZyA9IHRoaXMuYXgudG8oXCJkZWdcIikudmFsdWU7XG5cdFx0Y29uc3QgeURlZyA9IHRoaXMuYXkudG8oXCJkZWdcIikudmFsdWU7XG5cdFx0Y29uc3QgbSA9IG5ldyBET01NYXRyaXgoKTtcblx0XHRtLmIgPSBNYXRoLnRhbih5RGVnICogTWF0aC5QSSAvIDE4MCk7XG5cdFx0bS5jID0gTWF0aC50YW4oeERlZyAqIE1hdGguUEkgLyAxODApO1xuXHRcdHJldHVybiBtO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tldykpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2tld1wiKTtcblx0XHRpZiAodGhpcy5heSBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxICYmIHRoaXMuYXkudmFsdWUgPT09IDApIHJldHVybiBgc2tldygke3RoaXMuYXgudG9TdHJpbmcoKX0pYDtcblx0XHRyZXR1cm4gYHNrZXcoJHt0aGlzLmF4LnRvU3RyaW5nKCl9LCAke3RoaXMuYXkudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NTa2V3WCA9IGNsYXNzIF9DU1NTa2V3WCBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF9heDtcblx0Y29uc3RydWN0b3IoYXgpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuYXggPSBheDtcblx0fVxuXHRnZXQgYXgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NTa2V3WCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU2tld1hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2F4O1xuXHR9XG5cdHNldCBheCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdYKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WFwiKTtcblx0XHRpZiAoISh2YWwgaW5zdGFuY2VvZiBDU1NOdW1lcmljVmFsdWUpIHx8ICFtYXRjaGVzQW5nbGUodmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NTa2V3WC5heCBtdXN0IGJlIGFuIGFuZ2xlXCIpO1xuXHRcdHRoaXMuX2F4ID0gdmFsO1xuXHR9XG5cdGdldCBpczJEKCkge1xuXHRcdHJldHVybiB0cnVlO1xuXHR9XG5cdHNldCBpczJEKHZhbHVlKSB7fVxuXHR0b01hdHJpeCgpIHtcblx0XHRjb25zdCB4RGVnID0gdGhpcy5heC50byhcImRlZ1wiKS52YWx1ZTtcblx0XHRjb25zdCBtID0gbmV3IERPTU1hdHJpeCgpO1xuXHRcdG0uYyA9IE1hdGgudGFuKHhEZWcgKiBNYXRoLlBJIC8gMTgwKTtcblx0XHRyZXR1cm4gbTtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdYKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WFwiKTtcblx0XHRyZXR1cm4gYHNrZXdYKCR7dGhpcy5heC50b1N0cmluZygpfSlgO1xuXHR9XG59O1xudmFyIENTU1NrZXdZID0gY2xhc3MgX0NTU1NrZXdZIGV4dGVuZHMgQ1NTVHJhbnNmb3JtQ29tcG9uZW50IHtcblx0X2F5O1xuXHRjb25zdHJ1Y3RvcihheSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5heSA9IGF5O1xuXHR9XG5cdGdldCBheSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1NrZXdZKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NTa2V3WVwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYXk7XG5cdH1cblx0c2V0IGF5KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tld1kpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1NrZXdZXCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkgfHwgIW1hdGNoZXNBbmdsZSh2YWwudHlwZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1NrZXdZLmF5IG11c3QgYmUgYW4gYW5nbGVcIik7XG5cdFx0dGhpcy5fYXkgPSB2YWw7XG5cdH1cblx0Z2V0IGlzMkQoKSB7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHt9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IHlEZWcgPSB0aGlzLmF5LnRvKFwiZGVnXCIpLnZhbHVlO1xuXHRcdGNvbnN0IG0gPSBuZXcgRE9NTWF0cml4KCk7XG5cdFx0bS5iID0gTWF0aC50YW4oeURlZyAqIE1hdGguUEkgLyAxODApO1xuXHRcdHJldHVybiBtO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTU2tld1kpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1NrZXdZXCIpO1xuXHRcdHJldHVybiBgc2tld1koJHt0aGlzLmF5LnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTUGVyc3BlY3RpdmUgPSBjbGFzcyBfQ1NTUGVyc3BlY3RpdmUgZXh0ZW5kcyBDU1NUcmFuc2Zvcm1Db21wb25lbnQge1xuXHRfbGVuZ3RoO1xuXHRjb25zdHJ1Y3RvcihsZW5ndGgpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMubGVuZ3RoID0gbGVuZ3RoO1xuXHR9XG5cdGdldCBsZW5ndGgoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NQZXJzcGVjdGl2ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUGVyc3BlY3RpdmVcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2xlbmd0aDtcblx0fVxuXHRzZXQgbGVuZ3RoKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUGVyc3BlY3RpdmUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1BlcnNwZWN0aXZlXCIpO1xuXHRcdGxldCByZXNvbHZlZFZhbDtcblx0XHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0aWYgKHZhbC50b0xvd2VyQ2FzZSgpID09PSBcIm5vbmVcIikgcmVzb2x2ZWRWYWwgPSBuZXcgQ1NTS2V5d29yZFZhbHVlKFwibm9uZVwiKTtcblx0XHRcdGVsc2UgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1BlcnNwZWN0aXZlIGxlbmd0aCBtdXN0IGJlIGEgbGVuZ3RoIG9yIFxcXCJub25lXFxcIlwiKTtcblx0XHR9IGVsc2UgcmVzb2x2ZWRWYWwgPSB2YWw7XG5cdFx0aWYgKHJlc29sdmVkVmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSB7XG5cdFx0XHRpZiAocmVzb2x2ZWRWYWwudmFsdWUgIT09IFwibm9uZVwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTUGVyc3BlY3RpdmUgbGVuZ3RoIGtleXdvcmQgbXVzdCBiZSAnbm9uZSdcIik7XG5cdFx0fSBlbHNlIGlmIChyZXNvbHZlZFZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkge1xuXHRcdFx0aWYgKCFtYXRjaGVzTGVuZ3RoKHJlc29sdmVkVmFsLnR5cGUoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NQZXJzcGVjdGl2ZSBsZW5ndGggbXVzdCBiZSBhIGxlbmd0aFwiKTtcblx0XHR9IGVsc2UgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1BlcnNwZWN0aXZlIGxlbmd0aCBtdXN0IGJlIGEgbGVuZ3RoIG9yIFxcXCJub25lXFxcIlwiKTtcblx0XHR0aGlzLl9sZW5ndGggPSByZXNvbHZlZFZhbDtcblx0fVxuXHRnZXQgaXMyRCgpIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblx0c2V0IGlzMkQodmFsdWUpIHt9XG5cdHRvTWF0cml4KCkge1xuXHRcdGNvbnN0IG0gPSBuZXcgRE9NTWF0cml4KCk7XG5cdFx0aWYgKHRoaXMubGVuZ3RoIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSByZXR1cm4gbTtcblx0XHRjb25zdCB2YWxQeCA9IHRoaXMubGVuZ3RoLnRvKFwicHhcIikudmFsdWU7XG5cdFx0aWYgKHZhbFB4ICE9PSAwKSBtLm0zNCA9IC0xIC8gdmFsUHg7XG5cdFx0cmV0dXJuIG07XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NQZXJzcGVjdGl2ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUGVyc3BlY3RpdmVcIik7XG5cdFx0aWYgKHRoaXMubGVuZ3RoIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSB7XG5cdFx0XHRjb25zdCBtaW4gPSBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKTtcblx0XHRcdHJldHVybiBgcGVyc3BlY3RpdmUoJHt0aGlzLmxlbmd0aC5fc2VyaWFsaXplKGZhbHNlLCBmYWxzZSwgbWluKX0pYDtcblx0XHR9XG5cdFx0cmV0dXJuIGBwZXJzcGVjdGl2ZSgke3RoaXMubGVuZ3RoLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTTWF0cml4Q29tcG9uZW50ID0gY2xhc3MgX0NTU01hdHJpeENvbXBvbmVudCBleHRlbmRzIENTU1RyYW5zZm9ybUNvbXBvbmVudCB7XG5cdF9tYXRyaXg7XG5cdF9pczJEO1xuXHRjb25zdHJ1Y3RvcihtYXRyaXgsIG9wdGlvbnMpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMubWF0cml4ID0gRE9NTWF0cml4LmZyb21NYXRyaXgobWF0cml4KTtcblx0XHRsZXQgaXMyRCA9IHZvaWQgMDtcblx0XHRpZiAob3B0aW9ucyAmJiB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJvYmplY3RcIikgaXMyRCA9IG9wdGlvbnMuaXMyRDtcblx0XHR0aGlzLmlzMkQgPSB0eXBlb2YgaXMyRCA9PT0gXCJib29sZWFuXCIgPyBpczJEIDogbWF0cml4LmlzMkQ7XG5cdH1cblx0Z2V0IG1hdHJpeCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdHJpeENvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0cml4Q29tcG9uZW50XCIpO1xuXHRcdHJldHVybiB0aGlzLl9tYXRyaXg7XG5cdH1cblx0c2V0IG1hdHJpeCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU01hdHJpeENvbXBvbmVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTWF0cml4Q29tcG9uZW50XCIpO1xuXHRcdGlmICghKHZhbCBpbnN0YW5jZW9mIERPTU1hdHJpeCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NNYXRyaXhDb21wb25lbnQubWF0cml4IG11c3QgYmUgYSBET01NYXRyaXhcIik7XG5cdFx0dGhpcy5fbWF0cml4ID0gdmFsO1xuXHR9XG5cdGdldCBpczJEKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTWF0cml4Q29tcG9uZW50KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NNYXRyaXhDb21wb25lbnRcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2lzMkQ7XG5cdH1cblx0c2V0IGlzMkQodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRyaXhDb21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdHJpeENvbXBvbmVudFwiKTtcblx0XHR0aGlzLl9pczJEID0gdmFsO1xuXHR9XG5cdHRvTWF0cml4KCkge1xuXHRcdGlmICh0aGlzLmlzMkQpIHJldHVybiBuZXcgRE9NTWF0cml4KFtcblx0XHRcdHRoaXMubWF0cml4LmEsXG5cdFx0XHR0aGlzLm1hdHJpeC5iLFxuXHRcdFx0dGhpcy5tYXRyaXguYyxcblx0XHRcdHRoaXMubWF0cml4LmQsXG5cdFx0XHR0aGlzLm1hdHJpeC5lLFxuXHRcdFx0dGhpcy5tYXRyaXguZlxuXHRcdF0pO1xuXHRcdHJldHVybiBET01NYXRyaXguZnJvbU1hdHJpeCh0aGlzLm1hdHJpeCk7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NNYXRyaXhDb21wb25lbnQpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU01hdHJpeENvbXBvbmVudFwiKTtcblx0XHRpZiAodGhpcy5pczJEKSByZXR1cm4gYG1hdHJpeCgke3RoaXMubWF0cml4LmF9LCAke3RoaXMubWF0cml4LmJ9LCAke3RoaXMubWF0cml4LmN9LCAke3RoaXMubWF0cml4LmR9LCAke3RoaXMubWF0cml4LmV9LCAke3RoaXMubWF0cml4LmZ9KWA7XG5cdFx0cmV0dXJuIGBtYXRyaXgzZCgke3RoaXMubWF0cml4Lm0xMX0sICR7dGhpcy5tYXRyaXgubTEyfSwgJHt0aGlzLm1hdHJpeC5tMTN9LCAke3RoaXMubWF0cml4Lm0xNH0sICR7dGhpcy5tYXRyaXgubTIxfSwgJHt0aGlzLm1hdHJpeC5tMjJ9LCAke3RoaXMubWF0cml4Lm0yM30sICR7dGhpcy5tYXRyaXgubTI0fSwgJHt0aGlzLm1hdHJpeC5tMzF9LCAke3RoaXMubWF0cml4Lm0zMn0sICR7dGhpcy5tYXRyaXgubTMzfSwgJHt0aGlzLm1hdHJpeC5tMzR9LCAke3RoaXMubWF0cml4Lm00MX0sICR7dGhpcy5tYXRyaXgubTQyfSwgJHt0aGlzLm1hdHJpeC5tNDN9LCAke3RoaXMubWF0cml4Lm00NH0pYDtcblx0fVxufTtcbnZhciBjb2xvclBhcnNlciA9IG51bGw7XG5mdW5jdGlvbiByZWdpc3RlckNvbG9yUGFyc2VyKGNwKSB7XG5cdGNvbG9yUGFyc2VyID0gY3A7XG59XG52YXIgQ1NTQ29sb3JWYWx1ZSA9IGNsYXNzIF9DU1NDb2xvclZhbHVlIGV4dGVuZHMgQ1NTU3R5bGVWYWx1ZSQxIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoKTtcblx0XHRpZiAodGhpcy5jb25zdHJ1Y3RvciA9PT0gX0NTU0NvbG9yVmFsdWUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NDb2xvclZhbHVlIGNhbm5vdCBiZSBkaXJlY3RseSBjb25zdHJ1Y3RlZFwiKTtcblx0fVxuXHRzdGF0aWMgcGFyc2UoY3NzVGV4dCkge1xuXHRcdGlmIChhcmd1bWVudHMubGVuZ3RoIDwgMSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgRmFpbGVkIHRvIGV4ZWN1dGUgJ3BhcnNlJyBvbiAnQ1NTQ29sb3JWYWx1ZSc6IDEgYXJndW1lbnQgcmVxdWlyZWQsIGJ1dCBvbmx5ICR7YXJndW1lbnRzLmxlbmd0aH0gcHJlc2VudC5gKTtcblx0XHRpZiAoIWNvbG9yUGFyc2VyKSB0aHJvdyBuZXcgRXJyb3IoXCJDb2xvciBwYXJzZXIgbm90IHJlZ2lzdGVyZWQuIE1ha2Ugc3VyZSB0byBpbXBvcnQgdGhlIGluZGV4IGVudHJ5IHBvaW50LlwiKTtcblx0XHRyZXR1cm4gY29sb3JQYXJzZXIoY3NzVGV4dCk7XG5cdH1cbn07XG5mdW5jdGlvbiB0b0NvbG9yQ29tcG9uZW50KHZhbCkge1xuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIG5ldyBDU1NLZXl3b3JkVmFsdWUodmFsKTtcblx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkgcmV0dXJuIHZhbDtcblx0cmV0dXJuIHRvTnVtZXJpY1ZhbHVlKHZhbCk7XG59XG5mdW5jdGlvbiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgbmFtZSwgdHlwZUNoZWNrLCB0eXBlRXJyb3JNc2csIGNvbnZlcnROdW1iZXIsIGFsbG93ZWRLZXl3b3JkcyA9IFtcIm5vbmVcIl0pIHtcblx0aWYgKHZhbCA9PT0gdm9pZCAwKSB7XG5cdFx0aWYgKGFsbG93ZWRLZXl3b3Jkcy5pbmNsdWRlcyhcInVuZGVmaW5lZFwiKSkgcmV0dXJuIG5ldyBDU1NLZXl3b3JkVmFsdWUoXCJ1bmRlZmluZWRcIik7XG5cdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihgJHtuYW1lfSBjYW5ub3QgYmUgdW5kZWZpbmVkYCwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikgdHJ5IHtcblx0XHRjb25zdCBwYXJzZWQgPSBDU1NOdW1lcmljVmFsdWUucGFyc2UodmFsKTtcblx0XHRpZiAoIXR5cGVDaGVjayhwYXJzZWQpKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKGAke25hbWV9ICR7dHlwZUVycm9yTXNnfWAsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0cmV0dXJuIHBhcnNlZDtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGNvbnN0IGxvd2VyID0gdmFsLnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKGFsbG93ZWRLZXl3b3Jkcy5pbmNsdWRlcyhsb3dlcikpIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKGxvd2VyKTtcblx0XHRpZiAoZSBpbnN0YW5jZW9mIERPTUV4Y2VwdGlvbiAmJiBlLm5hbWUgPT09IFwiU3ludGF4RXJyb3JcIikgdGhyb3cgZTtcblx0XHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKGBJbnZhbGlkIHN0cmluZyBmb3IgJHtuYW1lfTogJHt2YWx9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0fVxuXHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSByZXR1cm4gdmFsO1xuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJudW1iZXJcIikgcmV0dXJuIGNvbnZlcnROdW1iZXIodmFsKTtcblx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkge1xuXHRcdGlmICghdHlwZUNoZWNrKHZhbCkpIHRocm93IG5ldyBET01FeGNlcHRpb24oYCR7bmFtZX0gJHt0eXBlRXJyb3JNc2d9YCwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRyZXR1cm4gdmFsO1xuXHR9XG5cdHRocm93IG5ldyBET01FeGNlcHRpb24oYEludmFsaWQgdmFsdWUgZm9yICR7bmFtZX1gLCBcIlN5bnRheEVycm9yXCIpO1xufVxuZnVuY3Rpb24gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgbmFtZSkge1xuXHRyZXR1cm4gdG9Db2xvckNvbXBvbmVudEhlbHBlcih2YWwsIG5hbWUsICh2KSA9PiBtYXRjaGVzUGVyY2VudGFnZSh2LnR5cGUoKSksIFwibXVzdCBiZSBhIHBlcmNlbnRcIiwgKHYpID0+IG5ldyBDU1NVbml0VmFsdWUkMSh2ICogMTAwLCBcInBlcmNlbnRcIikpO1xufVxuZnVuY3Rpb24gdG9SR0JDb21wb25lbnQodmFsLCBuYW1lKSB7XG5cdHJldHVybiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgbmFtZSwgKHYpID0+IG1hdGNoZXNQZXJjZW50YWdlKHYudHlwZSgpKSB8fCBtYXRjaGVzTnVtYmVyKHYudHlwZSgpKSwgXCJtdXN0IGJlIGEgbnVtYmVyIG9yIHBlcmNlbnRcIiwgKHYpID0+IG5ldyBDU1NVbml0VmFsdWUkMSh2ICogMTAwLCBcInBlcmNlbnRcIikpO1xufVxuZnVuY3Rpb24gdG9IU0xIdWVDb21wb25lbnQodmFsKSB7XG5cdHJldHVybiB0b0NvbG9yQ29tcG9uZW50SGVscGVyKHZhbCwgXCJDU1NIU0wuaFwiLCAodikgPT4gbWF0Y2hlc0FuZ2xlKHYudHlwZSgpKSB8fCBtYXRjaGVzTnVtYmVyKHYudHlwZSgpKSwgXCJtdXN0IGJlIGFuIGFuZ2xlIG9yIGEgbnVtYmVyXCIsICh2KSA9PiBuZXcgQ1NTVW5pdFZhbHVlJDEodiwgXCJkZWdcIiksIFtcIm5vbmVcIiwgXCJ1bmRlZmluZWRcIl0pO1xufVxuZnVuY3Rpb24gdG9IV0JIdWVDb21wb25lbnQodmFsKSB7XG5cdGlmICh2YWwgPT09IHZvaWQgMCB8fCB0eXBlb2YgdmFsID09PSBcIm51bWJlclwiIHx8IHR5cGVvZiB2YWwgPT09IFwic3RyaW5nXCIgfHwgdmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTSFdCLmggbXVzdCBiZSBhIENTU051bWVyaWNWYWx1ZVwiKTtcblx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0hXQi5oIG11c3QgYmUgYSBDU1NOdW1lcmljVmFsdWVcIik7XG5cdGlmICghbWF0Y2hlc0FuZ2xlKHZhbC50eXBlKCkpKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiQ1NTSFdCLmggbXVzdCBiZSBhbiBhbmdsZVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRyZXR1cm4gdmFsO1xufVxuZnVuY3Rpb24gdG9MYWJDb2xvckNvbXBvbmVudCh2YWwsIG5hbWUpIHtcblx0cmV0dXJuIHRvQ29sb3JDb21wb25lbnRIZWxwZXIodmFsLCBuYW1lLCAodikgPT4gbWF0Y2hlc1BlcmNlbnRhZ2Uodi50eXBlKCkpIHx8IG1hdGNoZXNOdW1iZXIodi50eXBlKCkpLCBcIm11c3QgYmUgYSBudW1iZXIgb3IgcGVyY2VudFwiLCAodikgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHYsIFwibnVtYmVyXCIpKTtcbn1cbmZ1bmN0aW9uIHRvTENISHVlQ29tcG9uZW50KHZhbCkge1xuXHRyZXR1cm4gdG9Db2xvckNvbXBvbmVudEhlbHBlcih2YWwsIFwiQ1NTTENILmhcIiwgKHYpID0+IG1hdGNoZXNBbmdsZSh2LnR5cGUoKSksIFwibXVzdCBiZSBhbiBhbmdsZVwiLCAodikgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHYsIFwiZGVnXCIpKTtcbn1cbnZhciBDU1NSR0IgPSBjbGFzcyBfQ1NTUkdCIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9yO1xuXHRfZztcblx0X2I7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IociwgZywgYiwgYWxwaGEgPSAxKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLnIgPSByO1xuXHRcdHRoaXMuZyA9IGc7XG5cdFx0dGhpcy5iID0gYjtcblx0XHR0aGlzLmFscGhhID0gYWxwaGE7XG5cdH1cblx0Z2V0IHIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fcjtcblx0fVxuXHRzZXQgcih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX3IgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLnJcIik7XG5cdH1cblx0Z2V0IGcoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fZztcblx0fVxuXHRzZXQgZyh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2cgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLmdcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NSR0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU1JHQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYjtcblx0fVxuXHRzZXQgYih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2IgPSB0b1JHQkNvbXBvbmVudCh2YWwsIFwiQ1NTUkdCLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTUkdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NSR0JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU1JHQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTUkdCXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NSR0IuYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0Y29uc3QgciA9IHRoaXMuci50b1N0cmluZygpO1xuXHRcdGNvbnN0IGcgPSB0aGlzLmcudG9TdHJpbmcoKTtcblx0XHRjb25zdCBiID0gdGhpcy5iLnRvU3RyaW5nKCk7XG5cdFx0bGV0IGFscGhhVmFsID0gMTtcblx0XHRpZiAodGhpcy5hbHBoYSBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0XHRpZiAodGhpcy5hbHBoYS51bml0ID09PSBcInBlcmNlbnRcIikgYWxwaGFWYWwgPSB0aGlzLmFscGhhLnZhbHVlIC8gMTAwO1xuXHRcdFx0ZWxzZSBpZiAodGhpcy5hbHBoYS51bml0ID09PSBcIm51bWJlclwiKSBhbHBoYVZhbCA9IHRoaXMuYWxwaGEudmFsdWU7XG5cdFx0fVxuXHRcdGlmIChhbHBoYVZhbCA9PT0gMSkgcmV0dXJuIGByZ2IoJHtyfSwgJHtnfSwgJHtifSlgO1xuXHRcdGVsc2UgcmV0dXJuIGByZ2JhKCR7cn0sICR7Z30sICR7Yn0sICR7YWxwaGFWYWx9KWA7XG5cdH1cbn07XG52YXIgQ1NTSFNMID0gY2xhc3MgX0NTU0hTTCBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfaDtcblx0X3M7XG5cdF9sO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGgsIHMsIGwsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLnMgPSBzO1xuXHRcdHRoaXMubCA9IGw7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBoKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFNMKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIU0xcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2g7XG5cdH1cblx0c2V0IGgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHR0aGlzLl9oID0gdG9IU0xIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHJldHVybiB0aGlzLl9zO1xuXHR9XG5cdHNldCBzKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFNMKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIU0xcIik7XG5cdFx0dGhpcy5fcyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFNMLnNcIik7XG5cdH1cblx0Z2V0IGwoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fbDtcblx0fVxuXHRzZXQgbCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0hTTC5sXCIpO1xuXHR9XG5cdGdldCBhbHBoYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hTTCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFNMXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIU0wpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hTTFwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFNMLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgaHNsKCR7dGhpcy5oLnRvU3RyaW5nKCl9ICR7dGhpcy5zLnRvU3RyaW5nKCl9ICR7dGhpcy5sLnRvU3RyaW5nKCl9IC8gJHt0aGlzLmFscGhhLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTSFdCID0gY2xhc3MgX0NTU0hXQiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfaDtcblx0X3c7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGgsIHcsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLncgPSB3O1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBoKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIV0JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2g7XG5cdH1cblx0c2V0IGgodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHR0aGlzLl9oID0gdG9IV0JIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgdygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHJldHVybiB0aGlzLl93O1xuXHR9XG5cdHNldCB3KHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTSFdCKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NIV0JcIik7XG5cdFx0dGhpcy5fdyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFdCLndcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHRyZXR1cm4gdGhpcy5fYjtcblx0fVxuXHRzZXQgYih2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHRoaXMuX2IgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0hXQi5iXCIpO1xuXHR9XG5cdGdldCBhbHBoYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0hXQikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTSFdCXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NIV0IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0hXQlwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTSFdCLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgaHdiKCR7dGhpcy5oLnRvU3RyaW5nKCl9ICR7dGhpcy53LnRvU3RyaW5nKCl9ICR7dGhpcy5iLnRvU3RyaW5nKCl9IC8gJHt0aGlzLmFscGhhLnRvU3RyaW5nKCl9KWA7XG5cdH1cbn07XG52YXIgQ1NTTGFiID0gY2xhc3MgX0NTU0xhYiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2E7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGEsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmEgPSBhO1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2w7XG5cdH1cblx0c2V0IGwodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xhYlwiKTtcblx0XHR0aGlzLl9sID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMYWIubFwiKTtcblx0fVxuXHRnZXQgYSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hO1xuXHR9XG5cdHNldCBhKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0dGhpcy5fYSA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU0xhYi5hXCIpO1xuXHR9XG5cdGdldCBiKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2I7XG5cdH1cblx0c2V0IGIodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xhYlwiKTtcblx0XHR0aGlzLl9iID0gdG9MYWJDb2xvckNvbXBvbmVudCh2YWwsIFwiQ1NTTGFiLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTGFiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTGFiXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMYWIuYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBsYWIoJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmEudG9TdHJpbmcoKX0gJHt0aGlzLmIudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NMQ0ggPSBjbGFzcyBfQ1NTTENIIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9sO1xuXHRfYztcblx0X2g7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IobCwgYywgaCwgYWxwaGEgPSAxKSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLmwgPSBsO1xuXHRcdHRoaXMuYyA9IGM7XG5cdFx0dGhpcy5oID0gaDtcblx0XHR0aGlzLmFscGhhID0gYWxwaGE7XG5cdH1cblx0Z2V0IGwoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xDSFwiKTtcblx0XHRyZXR1cm4gdGhpcy5fbDtcblx0fVxuXHRzZXQgbCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU0xDSC5sXCIpO1xuXHR9XG5cdGdldCBjKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2M7XG5cdH1cblx0c2V0IGModmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0xDSFwiKTtcblx0XHR0aGlzLl9jID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMQ0guY1wiKTtcblx0fVxuXHRnZXQgaCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHJldHVybiB0aGlzLl9oO1xuXHR9XG5cdHNldCBoKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0dGhpcy5faCA9IHRvTENISHVlQ29tcG9uZW50KHZhbCk7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTTENIXCIpO1xuXHRcdHRoaXMuX2FscGhhID0gdG9QZXJjZW50Q29tcG9uZW50KHZhbCwgXCJDU1NMQ0guYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBsY2goJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmMudG9TdHJpbmcoKX0gJHt0aGlzLmgudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NPS0xhYiA9IGNsYXNzIF9DU1NPS0xhYiBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2E7XG5cdF9iO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGEsIGIsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmEgPSBhO1xuXHRcdHRoaXMuYiA9IGI7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sO1xuXHR9XG5cdHNldCBsKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmxcIik7XG5cdH1cblx0Z2V0IGEoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2E7XG5cdH1cblx0c2V0IGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYSA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmFcIik7XG5cdH1cblx0Z2V0IGIoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2I7XG5cdH1cblx0c2V0IGIodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYiA9IHRvTGFiQ29sb3JDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmJcIik7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMYWIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTGFiXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xhYikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMYWJcIik7XG5cdFx0dGhpcy5fYWxwaGEgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTGFiLmFscGhhXCIpO1xuXHR9XG5cdHRvU3RyaW5nKCkge1xuXHRcdHJldHVybiBgb2tsYWIoJHt0aGlzLmwudG9TdHJpbmcoKX0gJHt0aGlzLmEudG9TdHJpbmcoKX0gJHt0aGlzLmIudG9TdHJpbmcoKX0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbnZhciBDU1NPS0xDSCA9IGNsYXNzIF9DU1NPS0xDSCBleHRlbmRzIENTU0NvbG9yVmFsdWUge1xuXHRfbDtcblx0X2M7XG5cdF9oO1xuXHRfYWxwaGE7XG5cdGNvbnN0cnVjdG9yKGwsIGMsIGgsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5sID0gbDtcblx0XHR0aGlzLmMgPSBjO1xuXHRcdHRoaXMuaCA9IGg7XG5cdFx0dGhpcy5hbHBoYSA9IGFscGhhO1xuXHR9XG5cdGdldCBsKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTENIXCIpO1xuXHRcdHJldHVybiB0aGlzLl9sO1xuXHR9XG5cdHNldCBsKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTT0tMQ0gpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU09LTENIXCIpO1xuXHRcdHRoaXMuX2wgPSB0b1BlcmNlbnRDb21wb25lbnQodmFsLCBcIkNTU09LTENILmxcIik7XG5cdH1cblx0Z2V0IGMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2M7XG5cdH1cblx0c2V0IGModmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0dGhpcy5fYyA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTT0tMQ0guY1wiKTtcblx0fVxuXHRnZXQgaCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHRyZXR1cm4gdGhpcy5faDtcblx0fVxuXHRzZXQgaCh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHR0aGlzLl9oID0gdG9MQ0hIdWVDb21wb25lbnQodmFsKTtcblx0fVxuXHRnZXQgYWxwaGEoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NPS0xDSCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTT0tMQ0hcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2FscGhhO1xuXHR9XG5cdHNldCBhbHBoYSh2YWwpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU09LTENIKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NPS0xDSFwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHRvUGVyY2VudENvbXBvbmVudCh2YWwsIFwiQ1NTT0tMQ0guYWxwaGFcIik7XG5cdH1cblx0dG9TdHJpbmcoKSB7XG5cdFx0cmV0dXJuIGBva2xjaCgke3RoaXMubC50b1N0cmluZygpfSAke3RoaXMuYy50b1N0cmluZygpfSAke3RoaXMuaC50b1N0cmluZygpfSAvICR7dGhpcy5hbHBoYS50b1N0cmluZygpfSlgO1xuXHR9XG59O1xudmFyIENTU0NvbG9yID0gY2xhc3MgX0NTU0NvbG9yIGV4dGVuZHMgQ1NTQ29sb3JWYWx1ZSB7XG5cdF9jb2xvclNwYWNlO1xuXHRfY2hhbm5lbHM7XG5cdF9hbHBoYTtcblx0Y29uc3RydWN0b3IoY29sb3JTcGFjZSwgY2hhbm5lbHMsIGFscGhhID0gMSkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5jb2xvclNwYWNlID0gdHlwZW9mIGNvbG9yU3BhY2UgPT09IFwic3RyaW5nXCIgPyBuZXcgQ1NTS2V5d29yZFZhbHVlKGNvbG9yU3BhY2UpIDogY29sb3JTcGFjZTtcblx0XHR0aGlzLl9jaGFubmVscyA9IGNoYW5uZWxzLm1hcCh0b0NvbG9yQ29tcG9uZW50KTtcblx0XHR0aGlzLmFscGhhID0gdG9Db2xvckNvbXBvbmVudChhbHBoYSk7XG5cdH1cblx0Z2V0IGNvbG9yU3BhY2UoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0cmV0dXJuIHRoaXMuX2NvbG9yU3BhY2U7XG5cdH1cblx0c2V0IGNvbG9yU3BhY2UodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU0NvbG9yLmNvbG9yU3BhY2UgbXVzdCBiZSBhIENTU0tleXdvcmRWYWx1ZVwiKTtcblx0XHR0aGlzLl9jb2xvclNwYWNlID0gdmFsO1xuXHR9XG5cdGdldCBjaGFubmVscygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX0NTU0NvbG9yKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBDU1NDb2xvclwiKTtcblx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbHM7XG5cdH1cblx0c2V0IGNoYW5uZWxzKHZhbCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTQ29sb3IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0NvbG9yXCIpO1xuXHRcdGlmICghQXJyYXkuaXNBcnJheSh2YWwpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTQ29sb3IuY2hhbm5lbHMgbXVzdCBiZSBhbiBhcnJheVwiKTtcblx0XHR0aGlzLl9jaGFubmVscyA9IHZhbC5tYXAodG9Db2xvckNvbXBvbmVudCk7XG5cdH1cblx0Z2V0IGFscGhhKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfQ1NTQ29sb3IpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIENTU0NvbG9yXCIpO1xuXHRcdHJldHVybiB0aGlzLl9hbHBoYTtcblx0fVxuXHRzZXQgYWxwaGEodmFsKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9DU1NDb2xvcikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTQ29sb3JcIik7XG5cdFx0aWYgKCEodmFsIGluc3RhbmNlb2YgQ1NTTnVtZXJpY1ZhbHVlKSAmJiAhKHZhbCBpbnN0YW5jZW9mIENTU0tleXdvcmRWYWx1ZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NDb2xvci5hbHBoYSBtdXN0IGJlIGEgQ1NTTnVtZXJpY1ZhbHVlIG9yIENTU0tleXdvcmRWYWx1ZVwiKTtcblx0XHR0aGlzLl9hbHBoYSA9IHZhbDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRjb25zdCBjaGFubmVsU3RyID0gdGhpcy5jaGFubmVscy5tYXAoKGNoKSA9PiBjaC50b1N0cmluZygpKS5qb2luKFwiIFwiKTtcblx0XHRyZXR1cm4gYGNvbG9yKCR7dGhpcy5jb2xvclNwYWNlLnRvU3RyaW5nKCl9ICR7Y2hhbm5lbFN0cn0gLyAke3RoaXMuYWxwaGEudG9TdHJpbmcoKX0pYDtcblx0fVxufTtcbmZ1bmN0aW9uIHNob3VsZFdyYXBJbkNhbGMocHJvcGVydHksIHZhbCkge1xuXHRpZiAocHJvcGVydHkudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKFwiLS1cIikpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgdGVtcCA9IGdldER1bW15U3R5bGUoKTtcblx0dGVtcC5jc3NUZXh0ID0gXCJcIjtcblx0dHJ5IHtcblx0XHR0ZW1wLnNldFByb3BlcnR5KHByb3BlcnR5LCB2YWwudG9TdHJpbmcoKSk7XG5cdFx0aWYgKHRlbXAuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgIT09IFwiXCIpIHJldHVybiBmYWxzZTtcblx0fSBjYXRjaCAoZSkge31cblx0dGVtcC5jc3NUZXh0ID0gXCJcIjtcblx0dHJ5IHtcblx0XHR0ZW1wLnNldFByb3BlcnR5KHByb3BlcnR5LCBgY2FsYygke3ZhbC50b1N0cmluZygpfSlgKTtcblx0XHRyZXR1cm4gdGVtcC5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KSAhPT0gXCJcIjtcblx0fSBjYXRjaCAoZSkge31cblx0cmV0dXJuIGZhbHNlO1xufVxuZnVuY3Rpb24gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgdmFsdWVzKSB7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmICghbGlzdFZhbHVlZFByb3BlcnRpZXMuaGFzKHByb3BMb3dlcikgJiYgdmFsdWVzLmxlbmd0aCA+IDEpIHRocm93IG5ldyBUeXBlRXJyb3IoYFByb3BlcnR5ICR7cHJvcGVydHl9IGlzIG5vdCBsaXN0LXZhbHVlZCBhbmQgY2Fubm90IGFjY2VwdCBtdWx0aXBsZSB2YWx1ZXNgKTtcblx0aWYgKHZhbHVlcy5sZW5ndGggPiAxKSBmb3IgKGNvbnN0IHZhbCBvZiB2YWx1ZXMpIHtcblx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5wYXJzZWRWYWx1ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBtaXggQ1NTVW5wYXJzZWRWYWx1ZSB3aXRoIG90aGVyIHZhbHVlc1wiKTtcblx0XHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIiAmJiB2YWwudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDYW5ub3QgbWl4IHZhcmlhYmxlIHJlZmVyZW5jZXMgd2l0aCBvdGhlciB2YWx1ZXNcIik7XG5cdH1cblx0ZnVuY3Rpb24gZ2V0UmVwcmVzZW50YXRpdmUodmFsKSB7XG5cdFx0Y29uc3QgdW5pdCA9IHZhbC51bml0O1xuXHRcdGlmICh1bml0ID09PSBcIm51bWJlclwiKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKDEsIFwibnVtYmVyXCIpO1xuXHRcdGlmICh1bml0ID09PSBcInBlcmNlbnRcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcInBlcmNlbnRcIik7XG5cdFx0aWYgKExFTkdUSF9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJweFwiKTtcblx0XHRpZiAoQU5HTEVfVU5JVFMuaGFzKHVuaXQpKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKDEsIFwiZGVnXCIpO1xuXHRcdGlmIChUSU1FX1VOSVRTLmhhcyh1bml0KSkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcInNcIik7XG5cdFx0aWYgKEZSRVFVRU5DWV9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJIelwiKTtcblx0XHRpZiAoUkVTT0xVVElPTl9VTklUUy5oYXModW5pdCkpIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMSwgXCJkcGlcIik7XG5cdFx0aWYgKHVuaXQgPT09IFwiZnJcIikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgxLCBcImZyXCIpO1xuXHRcdHJldHVybiB2YWw7XG5cdH1cblx0Y29uc3QgdmFsU3RyaW5ncyA9IFtdO1xuXHRjb25zdCB2YWxpZGF0aW9uU3RyaW5ncyA9IFtdO1xuXHRmb3IgKGNvbnN0IHZhbCBvZiB2YWx1ZXMpIGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiKSB7XG5cdFx0dmFsU3RyaW5ncy5wdXNoKHZhbCk7XG5cdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaCh2YWwpO1xuXHR9IGVsc2Uge1xuXHRcdGlmICh2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSAmJiB2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSAhPT0gcHJvcExvd2VyKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBDU1NTdHlsZVZhbHVlIGlzIGFzc29jaWF0ZWQgd2l0aCAke3ZhbC5fYXNzb2NpYXRlZFByb3BlcnR5fSwgbm90ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKHZhbCBpbnN0YW5jZW9mIENTU1VuaXRWYWx1ZSQxKSB7XG5cdFx0XHRpZiAoc2hvdWxkV3JhcEluQ2FsYyhwcm9wZXJ0eSwgdmFsKSkgdmFsU3RyaW5ncy5wdXNoKGBjYWxjKCR7dmFsLnRvU3RyaW5nKCl9KWApO1xuXHRcdFx0ZWxzZSB2YWxTdHJpbmdzLnB1c2godmFsLnRvU3RyaW5nKCkpO1xuXHRcdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaChnZXRSZXByZXNlbnRhdGl2ZSh2YWwpLnRvU3RyaW5nKCkpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR2YWxTdHJpbmdzLnB1c2godmFsLnRvU3RyaW5nKCkpO1xuXHRcdFx0dmFsaWRhdGlvblN0cmluZ3MucHVzaCh2YWwudG9TdHJpbmcoKSk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsU3RyaW5ncy5qb2luKFwiLCBcIik7XG5cdGNvbnN0IHZhbGlkYXRpb25TdHJpbmcgPSB2YWxpZGF0aW9uU3RyaW5ncy5qb2luKFwiLCBcIik7XG5cdGlmICghcHJvcExvd2VyLnN0YXJ0c1dpdGgoXCItLVwiKSkge1xuXHRcdGNvbnN0IGR1bW15ID0gZ2V0RHVtbXlTdHlsZSgpO1xuXHRcdGR1bW15LmNzc1RleHQgPSBcIlwiO1xuXHRcdGR1bW15LnNldFByb3BlcnR5KHByb3BlcnR5LCB2YWxpZGF0aW9uU3RyaW5nKTtcblx0XHRpZiAoZHVtbXkuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgPT09IFwiXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2ZpbmFsU3RyaW5nfWApO1xuXHR9XG5cdHJldHVybiBmaW5hbFN0cmluZztcbn1cbnZhciBzaG9ydGhhbmRUb0xvbmdoYW5kcyA9IHtcblx0XCJhbmltYXRpb25cIjogW1xuXHRcdFwiYW5pbWF0aW9uLW5hbWVcIixcblx0XHRcImFuaW1hdGlvbi1kdXJhdGlvblwiLFxuXHRcdFwiYW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvblwiLFxuXHRcdFwiYW5pbWF0aW9uLWRlbGF5XCIsXG5cdFx0XCJhbmltYXRpb24taXRlcmF0aW9uLWNvdW50XCIsXG5cdFx0XCJhbmltYXRpb24tZGlyZWN0aW9uXCIsXG5cdFx0XCJhbmltYXRpb24tZmlsbC1tb2RlXCIsXG5cdFx0XCJhbmltYXRpb24tcGxheS1zdGF0ZVwiXG5cdF0sXG5cdFwiYW5pbWF0aW9uLXJhbmdlXCI6IFtcImFuaW1hdGlvbi1yYW5nZS1zdGFydFwiLCBcImFuaW1hdGlvbi1yYW5nZS1lbmRcIl0sXG5cdFwiYmFja2dyb3VuZFwiOiBbXG5cdFx0XCJiYWNrZ3JvdW5kLWltYWdlXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLXBvc2l0aW9uXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLXNpemVcIixcblx0XHRcImJhY2tncm91bmQtcmVwZWF0XCIsXG5cdFx0XCJiYWNrZ3JvdW5kLW9yaWdpblwiLFxuXHRcdFwiYmFja2dyb3VuZC1jbGlwXCIsXG5cdFx0XCJiYWNrZ3JvdW5kLWF0dGFjaG1lbnRcIixcblx0XHRcImJhY2tncm91bmQtY29sb3JcIlxuXHRdLFxuXHRcImJhY2tncm91bmQtcG9zaXRpb25cIjogW1wiYmFja2dyb3VuZC1wb3NpdGlvbi14XCIsIFwiYmFja2dyb3VuZC1wb3NpdGlvbi15XCJdLFxuXHRcImJvcmRlclwiOiBbXG5cdFx0XCJib3JkZXItd2lkdGhcIixcblx0XHRcImJvcmRlci1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItYmxvY2tcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0XCIsIFwiYm9yZGVyLWJsb2NrLWVuZFwiXSxcblx0XCJib3JkZXItYmxvY2stY29sb3JcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LWNvbG9yXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC1jb2xvclwiXSxcblx0XCJib3JkZXItYmxvY2stZW5kXCI6IFtcblx0XHRcImJvcmRlci1ibG9jay1lbmQtd2lkdGhcIixcblx0XHRcImJvcmRlci1ibG9jay1lbmQtc3R5bGVcIixcblx0XHRcImJvcmRlci1ibG9jay1lbmQtY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1ibG9jay1zdGFydFwiOiBbXG5cdFx0XCJib3JkZXItYmxvY2stc3RhcnQtd2lkdGhcIixcblx0XHRcImJvcmRlci1ibG9jay1zdGFydC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWJsb2NrLXN0YXJ0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItYmxvY2stc3R5bGVcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LXN0eWxlXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC1zdHlsZVwiXSxcblx0XCJib3JkZXItYmxvY2std2lkdGhcIjogW1wiYm9yZGVyLWJsb2NrLXN0YXJ0LXdpZHRoXCIsIFwiYm9yZGVyLWJsb2NrLWVuZC13aWR0aFwiXSxcblx0XCJib3JkZXItYm90dG9tXCI6IFtcblx0XHRcImJvcmRlci1ib3R0b20td2lkdGhcIixcblx0XHRcImJvcmRlci1ib3R0b20tc3R5bGVcIixcblx0XHRcImJvcmRlci1ib3R0b20tY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1jb2xvclwiOiBbXG5cdFx0XCJib3JkZXItdG9wLWNvbG9yXCIsXG5cdFx0XCJib3JkZXItcmlnaHQtY29sb3JcIixcblx0XHRcImJvcmRlci1ib3R0b20tY29sb3JcIixcblx0XHRcImJvcmRlci1sZWZ0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItaW1hZ2VcIjogW1xuXHRcdFwiYm9yZGVyLWltYWdlLXNvdXJjZVwiLFxuXHRcdFwiYm9yZGVyLWltYWdlLXNsaWNlXCIsXG5cdFx0XCJib3JkZXItaW1hZ2Utd2lkdGhcIixcblx0XHRcImJvcmRlci1pbWFnZS1vdXRzZXRcIixcblx0XHRcImJvcmRlci1pbWFnZS1yZXBlYXRcIlxuXHRdLFxuXHRcImJvcmRlci1pbmxpbmVcIjogW1wiYm9yZGVyLWlubGluZS1zdGFydFwiLCBcImJvcmRlci1pbmxpbmUtZW5kXCJdLFxuXHRcImJvcmRlci1pbmxpbmUtY29sb3JcIjogW1wiYm9yZGVyLWlubGluZS1zdGFydC1jb2xvclwiLCBcImJvcmRlci1pbmxpbmUtZW5kLWNvbG9yXCJdLFxuXHRcImJvcmRlci1pbmxpbmUtZW5kXCI6IFtcblx0XHRcImJvcmRlci1pbmxpbmUtZW5kLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItaW5saW5lLWVuZC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1lbmQtY29sb3JcIlxuXHRdLFxuXHRcImJvcmRlci1pbmxpbmUtc3RhcnRcIjogW1xuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC13aWR0aFwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLWlubGluZS1zdGFydC1jb2xvclwiXG5cdF0sXG5cdFwiYm9yZGVyLWlubGluZS1zdHlsZVwiOiBbXCJib3JkZXItaW5saW5lLXN0YXJ0LXN0eWxlXCIsIFwiYm9yZGVyLWlubGluZS1lbmQtc3R5bGVcIl0sXG5cdFwiYm9yZGVyLWlubGluZS13aWR0aFwiOiBbXCJib3JkZXItaW5saW5lLXN0YXJ0LXdpZHRoXCIsIFwiYm9yZGVyLWlubGluZS1lbmQtd2lkdGhcIl0sXG5cdFwiYm9yZGVyLWxlZnRcIjogW1xuXHRcdFwiYm9yZGVyLWxlZnQtd2lkdGhcIixcblx0XHRcImJvcmRlci1sZWZ0LXN0eWxlXCIsXG5cdFx0XCJib3JkZXItbGVmdC1jb2xvclwiXG5cdF0sXG5cdFwiYm9yZGVyLXJhZGl1c1wiOiBbXG5cdFx0XCJib3JkZXItdG9wLWxlZnQtcmFkaXVzXCIsXG5cdFx0XCJib3JkZXItdG9wLXJpZ2h0LXJhZGl1c1wiLFxuXHRcdFwiYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXNcIixcblx0XHRcImJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXNcIlxuXHRdLFxuXHRcImJvcmRlci1yaWdodFwiOiBbXG5cdFx0XCJib3JkZXItcmlnaHQtd2lkdGhcIixcblx0XHRcImJvcmRlci1yaWdodC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItc3R5bGVcIjogW1xuXHRcdFwiYm9yZGVyLXRvcC1zdHlsZVwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LXN0eWxlXCIsXG5cdFx0XCJib3JkZXItYm90dG9tLXN0eWxlXCIsXG5cdFx0XCJib3JkZXItbGVmdC1zdHlsZVwiXG5cdF0sXG5cdFwiYm9yZGVyLXRvcFwiOiBbXG5cdFx0XCJib3JkZXItdG9wLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItdG9wLXN0eWxlXCIsXG5cdFx0XCJib3JkZXItdG9wLWNvbG9yXCJcblx0XSxcblx0XCJib3JkZXItd2lkdGhcIjogW1xuXHRcdFwiYm9yZGVyLXRvcC13aWR0aFwiLFxuXHRcdFwiYm9yZGVyLXJpZ2h0LXdpZHRoXCIsXG5cdFx0XCJib3JkZXItYm90dG9tLXdpZHRoXCIsXG5cdFx0XCJib3JkZXItbGVmdC13aWR0aFwiXG5cdF0sXG5cdFwiY29sdW1uLXJ1bGVcIjogW1xuXHRcdFwiY29sdW1uLXJ1bGUtd2lkdGhcIixcblx0XHRcImNvbHVtbi1ydWxlLXN0eWxlXCIsXG5cdFx0XCJjb2x1bW4tcnVsZS1jb2xvclwiXG5cdF0sXG5cdFwiY29sdW1uc1wiOiBbXCJjb2x1bW4td2lkdGhcIiwgXCJjb2x1bW4tY291bnRcIl0sXG5cdFwiY3VlXCI6IFtcImN1ZS1iZWZvcmVcIiwgXCJjdWUtYWZ0ZXJcIl0sXG5cdFwiZXZlbnQtdHJpZ2dlclwiOiBbXCJldmVudC10cmlnZ2VyLW5hbWVcIiwgXCJldmVudC10cmlnZ2VyLXNvdXJjZVwiXSxcblx0XCJmbGV4XCI6IFtcblx0XHRcImZsZXgtZ3Jvd1wiLFxuXHRcdFwiZmxleC1zaHJpbmtcIixcblx0XHRcImZsZXgtYmFzaXNcIlxuXHRdLFxuXHRcImZsZXgtZmxvd1wiOiBbXCJmbGV4LWRpcmVjdGlvblwiLCBcImZsZXgtd3JhcFwiXSxcblx0XCJmb250XCI6IFtcblx0XHRcImZvbnQtc3R5bGVcIixcblx0XHRcImZvbnQtdmFyaWFudFwiLFxuXHRcdFwiZm9udC13ZWlnaHRcIixcblx0XHRcImZvbnQtc3RyZXRjaFwiLFxuXHRcdFwiZm9udC1zaXplXCIsXG5cdFx0XCJsaW5lLWhlaWdodFwiLFxuXHRcdFwiZm9udC1mYW1pbHlcIlxuXHRdLFxuXHRcImZvbnQtdmFyaWFudFwiOiBbXG5cdFx0XCJmb250LXZhcmlhbnQtbGlnYXR1cmVzXCIsXG5cdFx0XCJmb250LXZhcmlhbnQtYWx0ZXJuYXRlc1wiLFxuXHRcdFwiZm9udC12YXJpYW50LWNhcHNcIixcblx0XHRcImZvbnQtdmFyaWFudC1udW1lcmljXCIsXG5cdFx0XCJmb250LXZhcmlhbnQtZWFzdC1hc2lhblwiXG5cdF0sXG5cdFwiZ2FwXCI6IFtcInJvdy1nYXBcIiwgXCJjb2x1bW4tZ2FwXCJdLFxuXHRcImdyaWRcIjogW1xuXHRcdFwiZ3JpZC10ZW1wbGF0ZS1yb3dzXCIsXG5cdFx0XCJncmlkLXRlbXBsYXRlLWNvbHVtbnNcIixcblx0XHRcImdyaWQtdGVtcGxhdGUtYXJlYXNcIixcblx0XHRcImdyaWQtYXV0by1yb3dzXCIsXG5cdFx0XCJncmlkLWF1dG8tY29sdW1uc1wiLFxuXHRcdFwiZ3JpZC1hdXRvLWZsb3dcIlxuXHRdLFxuXHRcImdyaWQtYXJlYVwiOiBbXG5cdFx0XCJncmlkLXJvdy1zdGFydFwiLFxuXHRcdFwiZ3JpZC1jb2x1bW4tc3RhcnRcIixcblx0XHRcImdyaWQtcm93LWVuZFwiLFxuXHRcdFwiZ3JpZC1jb2x1bW4tZW5kXCJcblx0XSxcblx0XCJncmlkLWNvbHVtblwiOiBbXCJncmlkLWNvbHVtbi1zdGFydFwiLCBcImdyaWQtY29sdW1uLWVuZFwiXSxcblx0XCJncmlkLWdhcFwiOiBbXCJncmlkLXJvdy1nYXBcIiwgXCJncmlkLWNvbHVtbi1nYXBcIl0sXG5cdFwiZ3JpZC1yb3dcIjogW1wiZ3JpZC1yb3ctc3RhcnRcIiwgXCJncmlkLXJvdy1lbmRcIl0sXG5cdFwiZ3JpZC10ZW1wbGF0ZVwiOiBbXG5cdFx0XCJncmlkLXRlbXBsYXRlLXJvd3NcIixcblx0XHRcImdyaWQtdGVtcGxhdGUtY29sdW1uc1wiLFxuXHRcdFwiZ3JpZC10ZW1wbGF0ZS1hcmVhc1wiXG5cdF0sXG5cdFwiaW5zZXRcIjogW1xuXHRcdFwidG9wXCIsXG5cdFx0XCJyaWdodFwiLFxuXHRcdFwiYm90dG9tXCIsXG5cdFx0XCJsZWZ0XCJcblx0XSxcblx0XCJpbnNldC1ibG9ja1wiOiBbXCJpbnNldC1ibG9jay1zdGFydFwiLCBcImluc2V0LWJsb2NrLWVuZFwiXSxcblx0XCJpbnNldC1pbmxpbmVcIjogW1wiaW5zZXQtaW5saW5lLXN0YXJ0XCIsIFwiaW5zZXQtaW5saW5lLWVuZFwiXSxcblx0XCJsaXN0LXN0eWxlXCI6IFtcblx0XHRcImxpc3Qtc3R5bGUtdHlwZVwiLFxuXHRcdFwibGlzdC1zdHlsZS1wb3NpdGlvblwiLFxuXHRcdFwibGlzdC1zdHlsZS1pbWFnZVwiXG5cdF0sXG5cdFwibWFyZ2luXCI6IFtcblx0XHRcIm1hcmdpbi10b3BcIixcblx0XHRcIm1hcmdpbi1yaWdodFwiLFxuXHRcdFwibWFyZ2luLWJvdHRvbVwiLFxuXHRcdFwibWFyZ2luLWxlZnRcIlxuXHRdLFxuXHRcIm1hcmdpbi1ibG9ja1wiOiBbXCJtYXJnaW4tYmxvY2stc3RhcnRcIiwgXCJtYXJnaW4tYmxvY2stZW5kXCJdLFxuXHRcIm1hcmdpbi1pbmxpbmVcIjogW1wibWFyZ2luLWlubGluZS1zdGFydFwiLCBcIm1hcmdpbi1pbmxpbmUtZW5kXCJdLFxuXHRcIm1hc2tcIjogW1xuXHRcdFwibWFzay1pbWFnZVwiLFxuXHRcdFwibWFzay1tb2RlXCIsXG5cdFx0XCJtYXNrLXBvc2l0aW9uXCIsXG5cdFx0XCJtYXNrLXNpemVcIixcblx0XHRcIm1hc2stcmVwZWF0XCIsXG5cdFx0XCJtYXNrLW9yaWdpblwiLFxuXHRcdFwibWFzay1jbGlwXCJcblx0XSxcblx0XCJtYXNrLWJvcmRlclwiOiBbXG5cdFx0XCJtYXNrLWJvcmRlci1zb3VyY2VcIixcblx0XHRcIm1hc2stYm9yZGVyLXNsaWNlXCIsXG5cdFx0XCJtYXNrLWJvcmRlci13aWR0aFwiLFxuXHRcdFwibWFzay1ib3JkZXItb3V0c2V0XCIsXG5cdFx0XCJtYXNrLWJvcmRlci1yZXBlYXRcIixcblx0XHRcIm1hc2stYm9yZGVyLW1vZGVcIlxuXHRdLFxuXHRcIm9mZnNldFwiOiBbXG5cdFx0XCJvZmZzZXQtcG9zaXRpb25cIixcblx0XHRcIm9mZnNldC1wYXRoXCIsXG5cdFx0XCJvZmZzZXQtZGlzdGFuY2VcIixcblx0XHRcIm9mZnNldC1hbmNob3JcIixcblx0XHRcIm9mZnNldC1yb3RhdGVcIlxuXHRdLFxuXHRcIm91dGxpbmVcIjogW1xuXHRcdFwib3V0bGluZS13aWR0aFwiLFxuXHRcdFwib3V0bGluZS1zdHlsZVwiLFxuXHRcdFwib3V0bGluZS1jb2xvclwiXG5cdF0sXG5cdFwicGFkZGluZ1wiOiBbXG5cdFx0XCJwYWRkaW5nLXRvcFwiLFxuXHRcdFwicGFkZGluZy1yaWdodFwiLFxuXHRcdFwicGFkZGluZy1ib3R0b21cIixcblx0XHRcInBhZGRpbmctbGVmdFwiXG5cdF0sXG5cdFwicGFkZGluZy1ibG9ja1wiOiBbXCJwYWRkaW5nLWJsb2NrLXN0YXJ0XCIsIFwicGFkZGluZy1ibG9jay1lbmRcIl0sXG5cdFwicGFkZGluZy1pbmxpbmVcIjogW1wicGFkZGluZy1pbmxpbmUtc3RhcnRcIiwgXCJwYWRkaW5nLWlubGluZS1lbmRcIl0sXG5cdFwicGF1c2VcIjogW1wicGF1c2UtYmVmb3JlXCIsIFwicGF1c2UtYWZ0ZXJcIl0sXG5cdFwicGxhY2UtY29udGVudFwiOiBbXCJhbGlnbi1jb250ZW50XCIsIFwianVzdGlmeS1jb250ZW50XCJdLFxuXHRcInBsYWNlLWl0ZW1zXCI6IFtcImFsaWduLWl0ZW1zXCIsIFwianVzdGlmeS1pdGVtc1wiXSxcblx0XCJwbGFjZS1zZWxmXCI6IFtcImFsaWduLXNlbGZcIiwgXCJqdXN0aWZ5LXNlbGZcIl0sXG5cdFwicG9zaXRpb24tdHJ5XCI6IFtcInBvc2l0aW9uLXRyeS1vcmRlclwiLCBcInBvc2l0aW9uLXRyeS1mYWxsYmFja3NcIl0sXG5cdFwicmVzdFwiOiBbXCJyZXN0LWJlZm9yZVwiLCBcInJlc3QtYWZ0ZXJcIl0sXG5cdFwic2Nyb2xsLW1hcmdpblwiOiBbXG5cdFx0XCJzY3JvbGwtbWFyZ2luLXRvcFwiLFxuXHRcdFwic2Nyb2xsLW1hcmdpbi1yaWdodFwiLFxuXHRcdFwic2Nyb2xsLW1hcmdpbi1ib3R0b21cIixcblx0XHRcInNjcm9sbC1tYXJnaW4tbGVmdFwiXG5cdF0sXG5cdFwic2Nyb2xsLW1hcmdpbi1ibG9ja1wiOiBbXCJzY3JvbGwtbWFyZ2luLWJsb2NrLXN0YXJ0XCIsIFwic2Nyb2xsLW1hcmdpbi1ibG9jay1lbmRcIl0sXG5cdFwic2Nyb2xsLW1hcmdpbi1pbmxpbmVcIjogW1wic2Nyb2xsLW1hcmdpbi1pbmxpbmUtc3RhcnRcIiwgXCJzY3JvbGwtbWFyZ2luLWlubGluZS1lbmRcIl0sXG5cdFwic2Nyb2xsLXBhZGRpbmdcIjogW1xuXHRcdFwic2Nyb2xsLXBhZGRpbmctdG9wXCIsXG5cdFx0XCJzY3JvbGwtcGFkZGluZy1yaWdodFwiLFxuXHRcdFwic2Nyb2xsLXBhZGRpbmctYm90dG9tXCIsXG5cdFx0XCJzY3JvbGwtcGFkZGluZy1sZWZ0XCJcblx0XSxcblx0XCJzY3JvbGwtcGFkZGluZy1ibG9ja1wiOiBbXCJzY3JvbGwtcGFkZGluZy1ibG9jay1zdGFydFwiLCBcInNjcm9sbC1wYWRkaW5nLWJsb2NrLWVuZFwiXSxcblx0XCJzY3JvbGwtcGFkZGluZy1pbmxpbmVcIjogW1wic2Nyb2xsLXBhZGRpbmctaW5saW5lLXN0YXJ0XCIsIFwic2Nyb2xsLXBhZGRpbmctaW5saW5lLWVuZFwiXSxcblx0XCJzY3JvbGwtc25hcC1tYXJnaW5cIjogW1xuXHRcdFwic2Nyb2xsLXNuYXAtbWFyZ2luLXRvcFwiLFxuXHRcdFwic2Nyb2xsLXNuYXAtbWFyZ2luLXJpZ2h0XCIsXG5cdFx0XCJzY3JvbGwtc25hcC1tYXJnaW4tYm90dG9tXCIsXG5cdFx0XCJzY3JvbGwtc25hcC1tYXJnaW4tbGVmdFwiXG5cdF0sXG5cdFwic2Nyb2xsLXNuYXAtbWFyZ2luLWJsb2NrXCI6IFtcInNjcm9sbC1zbmFwLW1hcmdpbi1ibG9jay1zdGFydFwiLCBcInNjcm9sbC1zbmFwLW1hcmdpbi1ibG9jay1lbmRcIl0sXG5cdFwic2Nyb2xsLXNuYXAtbWFyZ2luLWlubGluZVwiOiBbXCJzY3JvbGwtc25hcC1tYXJnaW4taW5saW5lLXN0YXJ0XCIsIFwic2Nyb2xsLXNuYXAtbWFyZ2luLWlubGluZS1lbmRcIl0sXG5cdFwic2Nyb2xsLXRpbWVsaW5lXCI6IFtcInNjcm9sbC10aW1lbGluZS1uYW1lXCIsIFwic2Nyb2xsLXRpbWVsaW5lLWF4aXNcIl0sXG5cdFwidGV4dC1kZWNvcmF0aW9uXCI6IFtcblx0XHRcInRleHQtZGVjb3JhdGlvbi1saW5lXCIsXG5cdFx0XCJ0ZXh0LWRlY29yYXRpb24tc3R5bGVcIixcblx0XHRcInRleHQtZGVjb3JhdGlvbi1jb2xvclwiXG5cdF0sXG5cdFwidGV4dC1lbXBoYXNpc1wiOiBbXCJ0ZXh0LWVtcGhhc2lzLXN0eWxlXCIsIFwidGV4dC1lbXBoYXNpcy1jb2xvclwiXSxcblx0XCJ0aW1lbGluZS10cmlnZ2VyXCI6IFtcblx0XHRcInRpbWVsaW5lLXRyaWdnZXItbmFtZVwiLFxuXHRcdFwidGltZWxpbmUtdHJpZ2dlci1zb3VyY2VcIixcblx0XHRcInRpbWVsaW5lLXRyaWdnZXItYWN0aXZhdGlvbi1yYW5nZVwiLFxuXHRcdFwidGltZWxpbmUtdHJpZ2dlci1hY3RpdmUtcmFuZ2VcIlxuXHRdLFxuXHRcInRyYW5zaXRpb25cIjogW1xuXHRcdFwidHJhbnNpdGlvbi1wcm9wZXJ0eVwiLFxuXHRcdFwidHJhbnNpdGlvbi1kdXJhdGlvblwiLFxuXHRcdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XHRcInRyYW5zaXRpb24tZGVsYXlcIlxuXHRdLFxuXHRcInZpZXctdGltZWxpbmVcIjogW1widmlldy10aW1lbGluZS1uYW1lXCIsIFwidmlldy10aW1lbGluZS1heGlzXCJdXG59O1xudmFyIGxvbmdoYW5kVG9TaG9ydGhhbmRzID0ge307XG5mdW5jdGlvbiBleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoc2hvcnRoYW5kKSB7XG5cdGlmICghc2hvcnRoYW5kVG9Mb25naGFuZHNbc2hvcnRoYW5kXSkgcmV0dXJuIFtzaG9ydGhhbmRdO1xuXHRsZXQgcmVzdWx0ID0gW107XG5cdGZvciAoY29uc3QgY2hpbGQgb2Ygc2hvcnRoYW5kVG9Mb25naGFuZHNbc2hvcnRoYW5kXSkgcmVzdWx0ID0gcmVzdWx0LmNvbmNhdChleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoY2hpbGQpKTtcblx0cmV0dXJuIHJlc3VsdDtcbn1cbmZvciAoY29uc3Qgc2hvcnRoYW5kIG9mIE9iamVjdC5rZXlzKHNob3J0aGFuZFRvTG9uZ2hhbmRzKSkge1xuXHRjb25zdCBsb25naGFuZHMgPSBleHBhbmRTaG9ydGhhbmRSZWN1cnNpdmUoc2hvcnRoYW5kKTtcblx0Zm9yIChjb25zdCBsb25naGFuZCBvZiBsb25naGFuZHMpIHtcblx0XHRpZiAobG9uZ2hhbmQgPT09IHNob3J0aGFuZCkgY29udGludWU7XG5cdFx0aWYgKCFsb25naGFuZFRvU2hvcnRoYW5kc1tsb25naGFuZF0pIGxvbmdoYW5kVG9TaG9ydGhhbmRzW2xvbmdoYW5kXSA9IFtdO1xuXHRcdGlmICghbG9uZ2hhbmRUb1Nob3J0aGFuZHNbbG9uZ2hhbmRdLmluY2x1ZGVzKHNob3J0aGFuZCkpIGxvbmdoYW5kVG9TaG9ydGhhbmRzW2xvbmdoYW5kXS5wdXNoKHNob3J0aGFuZCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGlzUGVuZGluZ1N1YnN0aXR1dGlvbihzdHlsZSwgcHJvcGVydHkpIHtcblx0aWYgKHN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSByZXR1cm4gdHJ1ZTtcblx0Y29uc3Qgc2hvcnRoYW5kcyA9IGxvbmdoYW5kVG9TaG9ydGhhbmRzW3Byb3BlcnR5LnRvTG93ZXJDYXNlKCldO1xuXHRpZiAoc2hvcnRoYW5kcykge1xuXHRcdGZvciAoY29uc3Qgc2hvcnRoYW5kIG9mIHNob3J0aGFuZHMpIGlmIChzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHNob3J0aGFuZCkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHJldHVybiB0cnVlO1xuXHR9XG5cdHJldHVybiBmYWxzZTtcbn1cbnZhciBjb3JuZXJSYWRpdXNQcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcImJvcmRlci10b3AtbGVmdC1yYWRpdXNcIixcblx0XCJib3JkZXItdG9wLXJpZ2h0LXJhZGl1c1wiLFxuXHRcImJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXNcIixcblx0XCJib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1c1wiXG5dKTtcbnZhciB1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJib3JkZXItaW1hZ2Utc2xpY2VcIixcblx0XCJib3JkZXItaW1hZ2Utd2lkdGhcIixcblx0XCJib3JkZXItaW1hZ2Utb3V0c2V0XCIsXG5cdFwiYm9yZGVyLWltYWdlLXJlcGVhdFwiLFxuXHRcImNvbHVtbi1ydWxlLXdpZHRoXCIsXG5cdFwiY29sdW1uLXJ1bGUtc3R5bGVcIixcblx0XCJjbGlwLXBhdGhcIixcblx0XCJjbGlwXCJcbl0pO1xudmFyIGNzc1dpZGVLZXl3b3JkcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJpbml0aWFsXCIsXG5cdFwiaW5oZXJpdFwiLFxuXHRcInVuc2V0XCIsXG5cdFwicmV2ZXJ0XCIsXG5cdFwicmV2ZXJ0LWxheWVyXCJcbl0pO1xuZnVuY3Rpb24gc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIHZhbHVlLCBpc0NvbXB1dGVkKSB7XG5cdGNvbnN0IHZhbHVlTG93ZXIgPSB2YWx1ZS50b0xvd2VyQ2FzZSgpLnRyaW0oKTtcblx0aWYgKGNzc1dpZGVLZXl3b3Jkcy5oYXModmFsdWVMb3dlcikpIHJldHVybiBmYWxzZTtcblx0aWYgKHZhbHVlTG93ZXIuaW5jbHVkZXMoXCJ2YXIoXCIpKSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmIChwcm9wTG93ZXIgPT09IFwiZmlsdGVyXCIgfHwgcHJvcExvd2VyID09PSBcImJhY2tkcm9wLWZpbHRlclwiKSByZXR1cm4gdmFsdWVMb3dlciAhPT0gXCJub25lXCI7XG5cdGlmIChwcm9wTG93ZXIgPT09IFwiY3Vyc29yXCIpIHJldHVybiB2YWx1ZUxvd2VyLmluY2x1ZGVzKFwidXJsKFwiKTtcblx0aWYgKHByb3BMb3dlciA9PT0gXCJ3aWxsLWNoYW5nZVwiKSByZXR1cm4gdmFsdWVMb3dlciAhPT0gXCJhdXRvXCI7XG5cdGlmIChpc0NvbXB1dGVkICYmIGNvcm5lclJhZGl1c1Byb3BlcnRpZXMuaGFzKHByb3BMb3dlcikpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gaXNDb21wdXRlZCAmJiB1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcy5oYXMocHJvcExvd2VyKTtcbn1cbnZhciBwcml2YXRlVG9rZW4gPSAvKiBAX19QVVJFX18gKi8gU3ltYm9sLmZvcihcImNzcy10eXBlZC1vbS1wb2x5ZmlsbC1wcml2YXRlLXRva2VuXCIpO1xudmFyIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seSA9IGNsYXNzIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkge1xuXHRjb25zdHJ1Y3RvcihlbGVtZW50LCBzdHlsZSwgdG9rZW4pIHtcblx0XHR0aGlzLmVsZW1lbnQgPSBlbGVtZW50O1xuXHRcdHRoaXMuc3R5bGUgPSBzdHlsZTtcblx0XHRpZiAodG9rZW4gIT09IHByaXZhdGVUb2tlbikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIklsbGVnYWwgY29uc3RydWN0b3JcIik7XG5cdH1cblx0ZWxlbWVudDtcblx0c3R5bGU7XG5cdGdldChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0bGV0IHZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRpZiAoIXZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5lbGVtZW50ICYmIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKFwiXCIsIHByaXZhdGVUb2tlbik7XG5cdFx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gdmFsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIHZhbHVlLCB0cnVlKSkgcmV0dXJuIG5ldyBDU1NTdHlsZVZhbHVlJDEodmFsdWUsIHByaXZhdGVUb2tlbik7XG5cdFx0aWYgKGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0aWYgKHZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCB2YWwyID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCB2YWx1ZSlbMF07XG5cdFx0XHRcdGlmICh2YWwyKSB7XG5cdFx0XHRcdFx0dmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRcdHJldHVybiB2YWwyO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdFx0Y29uc3QgdmFsID0gbmV3IENTU1N0eWxlVmFsdWUkMSh2YWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0cmV0dXJuIHZhbDtcblx0XHR9XG5cdFx0dHJ5IHtcblx0XHRcdHJldHVybiBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIHZhbHVlKVswXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cdGdldEFsbChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0bGV0IHZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRpZiAoIXZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5lbGVtZW50ICYmIGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKFwiXCIsIHByaXZhdGVUb2tlbik7XG5cdFx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gW3ZhbF07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHRcdGlmIChpc1Nob3J0aGFuZFByb3BlcnR5KHByb3BMb3dlcikpIHtcblx0XHRcdGlmICh2YWx1ZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwidmFyKFwiKSkgdHJ5IHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0cyA9IENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgdmFsdWUpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHZhbDIgb2YgcmVzdWx0cykgdmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0cztcblx0XHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHZhbHVlLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0dmFsLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRyZXR1cm4gW3ZhbF07XG5cdFx0fVxuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCB2YWx1ZSk7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0cmV0dXJuIFtdO1xuXHRcdH1cblx0fVxuXHRoYXMocHJvcGVydHkpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0cmV0dXJuIHRoaXMuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSkgIT09IFwiXCI7XG5cdH1cblx0Z2V0IHNpemUoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seVwiKTtcblx0XHRyZXR1cm4gdGhpcy5zdHlsZS5sZW5ndGg7XG5cdH1cblx0KmtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBSZWFkT25seVwiKTtcblx0XHRjb25zdCBzdGFuZGFyZFByb3BzID0gW107XG5cdFx0Y29uc3QgY3VzdG9tUHJvcHMgPSBbXTtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc3R5bGUubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHByb3AgPSB0aGlzLnN0eWxlW2ldO1xuXHRcdFx0aWYgKHByb3Auc3RhcnRzV2l0aChcIi0tXCIpKSBjdXN0b21Qcm9wcy5wdXNoKHByb3ApO1xuXHRcdFx0ZWxzZSBzdGFuZGFyZFByb3BzLnB1c2gocHJvcCk7XG5cdFx0fVxuXHRcdHN0YW5kYXJkUHJvcHMuc29ydCgoYSwgYikgPT4ge1xuXHRcdFx0Y29uc3QgYVByZWYgPSBhLnN0YXJ0c1dpdGgoXCItXCIpO1xuXHRcdFx0Y29uc3QgYlByZWYgPSBiLnN0YXJ0c1dpdGgoXCItXCIpO1xuXHRcdFx0aWYgKGFQcmVmID09PSBiUHJlZikgcmV0dXJuIGEgPCBiID8gLTEgOiAxO1xuXHRcdFx0cmV0dXJuIGJQcmVmID8gLTEgOiAxO1xuXHRcdH0pO1xuXHRcdGN1c3RvbVByb3BzLnNvcnQoKTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2Ygc3RhbmRhcmRQcm9wcykgeWllbGQgcHJvcDtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgY3VzdG9tUHJvcHMpIHlpZWxkIHByb3A7XG5cdH1cblx0KnZhbHVlcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGZvciAoY29uc3Qga2V5IG9mIHRoaXMua2V5cygpKSB5aWVsZCB0aGlzLmdldEFsbChrZXkpO1xuXHR9XG5cdCplbnRyaWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHlcIik7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgdGhpcy5rZXlzKCkpIHlpZWxkIFtrZXksIHRoaXMuZ2V0QWxsKGtleSldO1xuXHR9XG5cdGZvckVhY2goY2FsbGJhY2spIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdGNvbnN0IHRoaXNBcmcgPSBhcmd1bWVudHNbMV07XG5cdFx0Zm9yIChjb25zdCBba2V5LCB2YWxdIG9mIHRoaXMuZW50cmllcygpKSBjYWxsYmFjay5jYWxsKHRoaXNBcmcsIHZhbCwga2V5LCB0aGlzKTtcblx0fVxuXHRbU3ltYm9sLml0ZXJhdG9yXSgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFJlYWRPbmx5XCIpO1xuXHRcdHJldHVybiB0aGlzLmVudHJpZXMoKTtcblx0fVxufTtcbnZhciBTdHlsZVByb3BlcnR5TWFwID0gY2xhc3MgX1N0eWxlUHJvcGVydHlNYXAgZXh0ZW5kcyBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkge1xuXHRfY2FjaGUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdHJ1Y3RvcihzdHlsZSwgdG9rZW4pIHtcblx0XHRzdXBlcihudWxsLCBzdHlsZSwgdG9rZW4pO1xuXHRcdGlmICh0b2tlbiAhPT0gcHJpdmF0ZVRva2VuKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiSWxsZWdhbCBjb25zdHJ1Y3RvclwiKTtcblx0fVxuXHRnZXQocHJvcGVydHkpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0Y29uc3QgY3VycmVudFZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRjb25zdCBjYWNoZWQgPSB0aGlzLl9jYWNoZS5nZXQocHJvcExvd2VyKTtcblx0XHRpZiAoY2FjaGVkICYmIGNhY2hlZC5zZXJpYWxpemVkID09PSBjdXJyZW50VmFsdWUpIHJldHVybiBjYWNoZWQudmFsdWVzWzBdO1xuXHRcdGlmIChjYWNoZWQpIHRoaXMuX2NhY2hlLmRlbGV0ZShwcm9wTG93ZXIpO1xuXHRcdGlmICghY3VycmVudFZhbHVlKSByZXR1cm4gdm9pZCAwO1xuXHRcdGlmIChjc3NXaWRlS2V5d29yZHMuaGFzKGN1cnJlbnRWYWx1ZS50b0xvd2VyQ2FzZSgpLnRyaW0oKSkpIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKGN1cnJlbnRWYWx1ZS50cmltKCkpO1xuXHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgY3VycmVudFZhbHVlLCBmYWxzZSkpIHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGN1cnJlbnRWYWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRpZiAoaXNTaG9ydGhhbmRQcm9wZXJ0eShwcm9wTG93ZXIpKSB7XG5cdFx0XHRpZiAoY3VycmVudFZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCB2YWwyID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBjdXJyZW50VmFsdWUpWzBdO1xuXHRcdFx0XHRpZiAodmFsMikge1xuXHRcdFx0XHRcdHZhbDIuX2Fzc29jaWF0ZWRQcm9wZXJ0eSA9IHByb3BMb3dlcjtcblx0XHRcdFx0XHRyZXR1cm4gdmFsMjtcblx0XHRcdFx0fVxuXHRcdFx0fSBjYXRjaCAoZSkge31cblx0XHRcdGNvbnN0IHZhbCA9IG5ldyBDU1NTdHlsZVZhbHVlJDEoY3VycmVudFZhbHVlLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0dmFsLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRyZXR1cm4gdmFsO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgY3VycmVudFZhbHVlKVswXTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cdGdldEFsbChwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRpZiAoIXByb3BlcnR5KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiUHJvcGVydHkgbmFtZSBjYW5ub3QgYmUgbnVsbCBvciBlbXB0eVwiKTtcblx0XHRjb25zdCBwcm9wTG93ZXIgPSBwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wTG93ZXIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBVbnN1cHBvcnRlZCBwcm9wZXJ0eTogJHtwcm9wZXJ0eX1gKTtcblx0XHRjb25zdCBjdXJyZW50VmFsdWUgPSB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpO1xuXHRcdGNvbnN0IGNhY2hlZCA9IHRoaXMuX2NhY2hlLmdldChwcm9wTG93ZXIpO1xuXHRcdGlmIChjYWNoZWQgJiYgY2FjaGVkLnNlcmlhbGl6ZWQgPT09IGN1cnJlbnRWYWx1ZSkgcmV0dXJuIGNhY2hlZC52YWx1ZXM7XG5cdFx0aWYgKGNhY2hlZCkgdGhpcy5fY2FjaGUuZGVsZXRlKHByb3BMb3dlcik7XG5cdFx0aWYgKCFjdXJyZW50VmFsdWUpIHJldHVybiBbXTtcblx0XHRpZiAoaXNTaG9ydGhhbmRQcm9wZXJ0eShwcm9wTG93ZXIpKSB7XG5cdFx0XHRpZiAoY3VycmVudFZhbHVlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJ2YXIoXCIpKSB0cnkge1xuXHRcdFx0XHRjb25zdCByZXN1bHRzID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBjdXJyZW50VmFsdWUpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHZhbDIgb2YgcmVzdWx0cykgdmFsMi5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRyZXR1cm4gcmVzdWx0cztcblx0XHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGN1cnJlbnRWYWx1ZSwgcHJpdmF0ZVRva2VuKTtcblx0XHRcdHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0cmV0dXJuIFt2YWxdO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIENTU1N0eWxlVmFsdWUkMS5wYXJzZUFsbChwcm9wZXJ0eSwgY3VycmVudFZhbHVlKTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHR9XG5cdGhhcyhwcm9wZXJ0eSkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRpZiAoIXByb3BlcnR5KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiUHJvcGVydHkgbmFtZSBjYW5ub3QgYmUgbnVsbCBvciBlbXB0eVwiKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcGVydHkudG9Mb3dlckNhc2UoKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdHJldHVybiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpICE9PSBcIlwiO1xuXHR9XG5cdGdldCBzaXplKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRyZXR1cm4gdGhpcy5zdHlsZS5sZW5ndGg7XG5cdH1cblx0KmtleXMoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zdHlsZS5sZW5ndGg7IGkrKykgeWllbGQgdGhpcy5zdHlsZVtpXTtcblx0fVxuXHQqdmFsdWVzKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiB0aGlzLmtleXMoKSkgeWllbGQgdGhpcy5nZXRBbGwoa2V5KTtcblx0fVxuXHQqZW50cmllcygpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgdGhpcy5rZXlzKCkpIHlpZWxkIFtrZXksIHRoaXMuZ2V0QWxsKGtleSldO1xuXHR9XG5cdGZvckVhY2goY2FsbGJhY2spIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0Y29uc3QgdGhpc0FyZyA9IGFyZ3VtZW50c1sxXTtcblx0XHRmb3IgKGNvbnN0IFtrZXksIHZhbF0gb2YgdGhpcy5lbnRyaWVzKCkpIGNhbGxiYWNrLmNhbGwodGhpc0FyZywgdmFsLCBrZXksIHRoaXMpO1xuXHR9XG5cdHNldChwcm9wZXJ0eSwgLi4udmFsdWVzKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdGlmIChpc1Nob3J0aGFuZFByb3BlcnR5KHByb3BMb3dlcikpIHtcblx0XHRcdGZvciAoY29uc3QgdmFsIG9mIHZhbHVlcykgaWYgKHR5cGVvZiB2YWwgIT09IFwic3RyaW5nXCIgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NTdHlsZVZhbHVlJDEgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NLZXl3b3JkVmFsdWUgJiYgdmFsLmNvbnN0cnVjdG9yICE9PSBDU1NVbnBhcnNlZFZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBDYW5ub3Qgc2V0IHNob3J0aGFuZCBwcm9wZXJ0eSAke3Byb3BlcnR5fSB3aXRoICR7dmFsLmNvbnN0cnVjdG9yLm5hbWV9YCk7XG5cdFx0fVxuXHRcdGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKSB7XG5cdFx0XHR0aGlzLmRlbGV0ZShwcm9wZXJ0eSk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgdmFsdWVzKTtcblx0XHR0aGlzLnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0dHJ5IHtcblx0XHRcdGxldCBwYXJzZWRWYWx1ZXM7XG5cdFx0XHRjb25zdCBpc1Nob3J0aGFuZCA9IGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKTtcblx0XHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgZmluYWxTdHJpbmcsIGZhbHNlKSkge1xuXHRcdFx0XHRjb25zdCB2YWwgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0XHRpZiAoaXNTaG9ydGhhbmQpIHZhbC5fYXNzb2NpYXRlZFByb3BlcnR5ID0gcHJvcExvd2VyO1xuXHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBbdmFsXTtcblx0XHRcdH0gZWxzZSB0cnkge1xuXHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIGZpbmFsU3RyaW5nKTtcblx0XHRcdFx0aWYgKGlzU2hvcnRoYW5kKSBwYXJzZWRWYWx1ZXMgPSBwYXJzZWRWYWx1ZXMubWFwKCh2YWwpID0+IHtcblx0XHRcdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTS2V5d29yZFZhbHVlIHx8IHZhbCBpbnN0YW5jZW9mIENTU1VucGFyc2VkVmFsdWUpIHJldHVybiB2YWw7XG5cdFx0XHRcdFx0Y29uc3QgZmFsbGJhY2sgPSBuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pO1xuXHRcdFx0XHRcdGZhbGxiYWNrLl9hc3NvY2lhdGVkUHJvcGVydHkgPSBwcm9wTG93ZXI7XG5cdFx0XHRcdFx0cmV0dXJuIGZhbGxiYWNrO1xuXHRcdFx0XHR9KTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0aWYgKGlzU2hvcnRoYW5kKSB7XG5cdFx0XHRcdFx0Y29uc3QgdmFsID0gbmV3IENTU1N0eWxlVmFsdWUkMShmaW5hbFN0cmluZywgcHJpdmF0ZVRva2VuKTtcblx0XHRcdFx0XHR2YWwuX2Fzc29jaWF0ZWRQcm9wZXJ0eSA9IHByb3BMb3dlcjtcblx0XHRcdFx0XHRwYXJzZWRWYWx1ZXMgPSBbdmFsXTtcblx0XHRcdFx0fSBlbHNlIHRocm93IGU7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLl9jYWNoZS5zZXQocHJvcExvd2VyLCB7XG5cdFx0XHRcdHZhbHVlczogcGFyc2VkVmFsdWVzLFxuXHRcdFx0XHRzZXJpYWxpemVkOiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpXG5cdFx0XHR9KTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHR0aGlzLl9jYWNoZS5kZWxldGUocHJvcExvd2VyKTtcblx0XHR9XG5cdH1cblx0YXBwZW5kKHByb3BlcnR5LCAuLi52YWx1ZXMpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgX1N0eWxlUHJvcGVydHlNYXApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBhIFN0eWxlUHJvcGVydHlNYXBcIik7XG5cdFx0aWYgKCFwcm9wZXJ0eSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb3BlcnR5IG5hbWUgY2Fubm90IGJlIG51bGwgb3IgZW1wdHlcIik7XG5cdFx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIWlzU3VwcG9ydGVkUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgVW5zdXBwb3J0ZWQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKGlzU2hvcnRoYW5kUHJvcGVydHkocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgQ2Fubm90IGFwcGVuZCB0byBzaG9ydGhhbmQgcHJvcGVydHk6ICR7cHJvcGVydHl9YCk7XG5cdFx0aWYgKCFsaXN0VmFsdWVkUHJvcGVydGllcy5oYXMocHJvcExvd2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgUHJvcGVydHkgaXMgbm90IGxpc3QtdmFsdWVkOiAke3Byb3BlcnR5fWApO1xuXHRcdGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCB2YWwgb2YgdmFsdWVzKSB7XG5cdFx0XHRpZiAodmFsIGluc3RhbmNlb2YgQ1NTVW5wYXJzZWRWYWx1ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgQ1NTVW5wYXJzZWRWYWx1ZVwiKTtcblx0XHRcdGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiICYmIHZhbC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwidmFyKFwiKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgdmFyaWFibGUgcmVmZXJlbmNlXCIpO1xuXHRcdH1cblx0XHRpZiAoaXNQZW5kaW5nU3Vic3RpdHV0aW9uKHRoaXMuc3R5bGUsIHByb3BlcnR5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNhbm5vdCBhcHBlbmQgdG8gYSB2YWx1ZSBjb250YWluaW5nIHZhcmlhYmxlIHJlZmVyZW5jZXNcIik7XG5cdFx0Y29uc3QgY3VycmVudFZhbHVlID0gdGhpcy5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKHByb3BlcnR5KTtcblx0XHRjb25zdCBjYWNoZWQgPSB0aGlzLl9jYWNoZS5nZXQocHJvcExvd2VyKTtcblx0XHRsZXQgZXhpc3RpbmdWYWx1ZXMgPSBbXTtcblx0XHRpZiAoY2FjaGVkICYmIGNhY2hlZC5zZXJpYWxpemVkID09PSBjdXJyZW50VmFsdWUpIGV4aXN0aW5nVmFsdWVzID0gY2FjaGVkLnZhbHVlcztcblx0XHRlbHNlIGlmIChjdXJyZW50VmFsdWUpIHtcblx0XHRcdGlmIChzaG91bGRGYWxsYmFja1RvQ1NTU3R5bGVWYWx1ZShwcm9wZXJ0eSwgY3VycmVudFZhbHVlLCBmYWxzZSkpIGV4aXN0aW5nVmFsdWVzID0gW25ldyBDU1NTdHlsZVZhbHVlJDEoY3VycmVudFZhbHVlLCBwcml2YXRlVG9rZW4pXTtcblx0XHRcdGVsc2UgdHJ5IHtcblx0XHRcdFx0ZXhpc3RpbmdWYWx1ZXMgPSBDU1NTdHlsZVZhbHVlJDEucGFyc2VBbGwocHJvcGVydHksIGN1cnJlbnRWYWx1ZSk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdGV4aXN0aW5nVmFsdWVzID0gW2N1cnJlbnRWYWx1ZV07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNvbnN0IGZpbmFsU3RyaW5nID0gdmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eShwcm9wZXJ0eSwgWy4uLmV4aXN0aW5nVmFsdWVzLCAuLi52YWx1ZXNdKTtcblx0XHR0aGlzLnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0dHJ5IHtcblx0XHRcdGxldCBwYXJzZWRWYWx1ZXM7XG5cdFx0XHRpZiAoc2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUocHJvcGVydHksIGZpbmFsU3RyaW5nLCBmYWxzZSkpIHBhcnNlZFZhbHVlcyA9IFtuZXcgQ1NTU3R5bGVWYWx1ZSQxKGZpbmFsU3RyaW5nLCBwcml2YXRlVG9rZW4pXTtcblx0XHRcdGVsc2UgcGFyc2VkVmFsdWVzID0gQ1NTU3R5bGVWYWx1ZSQxLnBhcnNlQWxsKHByb3BlcnR5LCBmaW5hbFN0cmluZyk7XG5cdFx0XHR0aGlzLl9jYWNoZS5zZXQocHJvcExvd2VyLCB7XG5cdFx0XHRcdHZhbHVlczogcGFyc2VkVmFsdWVzLFxuXHRcdFx0XHRzZXJpYWxpemVkOiB0aGlzLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpXG5cdFx0XHR9KTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHR0aGlzLl9jYWNoZS5kZWxldGUocHJvcExvd2VyKTtcblx0XHR9XG5cdH1cblx0ZGVsZXRlKHByb3BlcnR5KSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIF9TdHlsZVByb3BlcnR5TWFwKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3QgYSBTdHlsZVByb3BlcnR5TWFwXCIpO1xuXHRcdGlmICghcHJvcGVydHkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJQcm9wZXJ0eSBuYW1lIGNhbm5vdCBiZSBudWxsIG9yIGVtcHR5XCIpO1xuXHRcdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdFx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRcdHRoaXMuc3R5bGUucmVtb3ZlUHJvcGVydHkocHJvcGVydHkpO1xuXHRcdHRoaXMuX2NhY2hlLmRlbGV0ZShwcm9wTG93ZXIpO1xuXHR9XG5cdGNsZWFyKCkge1xuXHRcdGlmICghKHRoaXMgaW5zdGFuY2VvZiBfU3R5bGVQcm9wZXJ0eU1hcCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgU3R5bGVQcm9wZXJ0eU1hcFwiKTtcblx0XHR0aGlzLnN0eWxlLmNzc1RleHQgPSBcIlwiO1xuXHRcdHRoaXMuX2NhY2hlLmNsZWFyKCk7XG5cdH1cbn07XG5TdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkucHJvdG90eXBlW1N5bWJvbC5pdGVyYXRvcl0gPSBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkucHJvdG90eXBlLmVudHJpZXM7XG5TdHlsZVByb3BlcnR5TWFwLnByb3RvdHlwZVtTeW1ib2wuaXRlcmF0b3JdID0gU3R5bGVQcm9wZXJ0eU1hcC5wcm90b3R5cGUuZW50cmllcztcbnZhciBjb2xvck5hbWVzID0ge1xuXHR0cmFuc3BhcmVudDogW1xuXHRcdDAsXG5cdFx0MCxcblx0XHQwLFxuXHRcdDBcblx0XSxcblx0YmxhY2s6IFtcblx0XHQwLFxuXHRcdDAsXG5cdFx0MFxuXHRdLFxuXHRzaWx2ZXI6IFtcblx0XHQxOTIsXG5cdFx0MTkyLFxuXHRcdDE5MlxuXHRdLFxuXHRncmF5OiBbXG5cdFx0MTI4LFxuXHRcdDEyOCxcblx0XHQxMjhcblx0XSxcblx0d2hpdGU6IFtcblx0XHQyNTUsXG5cdFx0MjU1LFxuXHRcdDI1NVxuXHRdLFxuXHRtYXJvb246IFtcblx0XHQxMjgsXG5cdFx0MCxcblx0XHQwXG5cdF0sXG5cdHJlZDogW1xuXHRcdDI1NSxcblx0XHQwLFxuXHRcdDBcblx0XSxcblx0cHVycGxlOiBbXG5cdFx0MTI4LFxuXHRcdDAsXG5cdFx0MTI4XG5cdF0sXG5cdGZ1Y2hzaWE6IFtcblx0XHQyNTUsXG5cdFx0MCxcblx0XHQyNTVcblx0XSxcblx0Z3JlZW46IFtcblx0XHQwLFxuXHRcdDEyOCxcblx0XHQwXG5cdF0sXG5cdGxpbWU6IFtcblx0XHQwLFxuXHRcdDI1NSxcblx0XHQwXG5cdF0sXG5cdG9saXZlOiBbXG5cdFx0MTI4LFxuXHRcdDEyOCxcblx0XHQwXG5cdF0sXG5cdHllbGxvdzogW1xuXHRcdDI1NSxcblx0XHQyNTUsXG5cdFx0MFxuXHRdLFxuXHRuYXZ5OiBbXG5cdFx0MCxcblx0XHQwLFxuXHRcdDEyOFxuXHRdLFxuXHRibHVlOiBbXG5cdFx0MCxcblx0XHQwLFxuXHRcdDI1NVxuXHRdLFxuXHR0ZWFsOiBbXG5cdFx0MCxcblx0XHQxMjgsXG5cdFx0MTI4XG5cdF0sXG5cdGFxdWE6IFtcblx0XHQwLFxuXHRcdDI1NSxcblx0XHQyNTVcblx0XSxcblx0b3JhbmdlOiBbXG5cdFx0MjU1LFxuXHRcdDE2NSxcblx0XHQwXG5cdF1cbn07XG5mdW5jdGlvbiBwYXJzZUNTU1ZhbHVlKHByb3BlcnR5LCBjc3NUZXh0LCBmb3JjZUNvbG9yVmFsdWUgPSBmYWxzZSkge1xuXHRjb25zdCB0cmltbWVkID0gY3NzVGV4dC50cmltKCk7XG5cdGNvbnN0IHByb3BMb3dlciA9IHByb3BlcnR5LnRvTG93ZXJDYXNlKCk7XG5cdGlmICghaXNTdXBwb3J0ZWRQcm9wZXJ0eShwcm9wTG93ZXIpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBVbnN1cHBvcnRlZCBwcm9wZXJ0eTogJHtwcm9wZXJ0eX1gKTtcblx0aWYgKHRyaW1tZWQgPT09IFwiXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJFbXB0eSBDU1MgdGV4dFwiKTtcblx0aWYgKHByb3BMb3dlci5zdGFydHNXaXRoKFwiLS1cIikpIHJldHVybiBwYXJzZVVucGFyc2VkVmFsdWUodG9rZW5pemVTdHJpbmcodHJpbW1lZCkpO1xuXHRpZiAoIXRyaW1tZWQudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHtcblx0XHRjb25zdCBkdW1teSA9IGdldER1bW15U3R5bGUoKTtcblx0XHRkdW1teS5jc3NUZXh0ID0gXCJcIjtcblx0XHR0cnkge1xuXHRcdFx0ZHVtbXkuc2V0UHJvcGVydHkocHJvcGVydHksIHRyaW1tZWQpO1xuXHRcdFx0aWYgKGR1bW15LmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpID09PSBcIlwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBJbnZhbGlkIHZhbHVlIGZvciBwcm9wZXJ0eSAke3Byb3BlcnR5fTogJHtjc3NUZXh0fWApO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2Nzc1RleHR9YCk7XG5cdFx0fVxuXHR9XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHBhcnNlQ1NTTnVtZXJpY1ZhbHVlKHRyaW1tZWQpO1xuXHR9IGNhdGNoIChlKSB7fVxuXHRjb25zdCB0b2tlbnMgPSB0b2tlbml6ZVN0cmluZyh0cmltbWVkKTtcblx0aWYgKHRva2Vucy5sZW5ndGggPT09IDApIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbnZhbGlkIENTUyB2YWx1ZVwiKTtcblx0aWYgKHRva2Vucy5zb21lKCh0KSA9PiB0IGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiB0LnZhbHVlLnRvTG93ZXJDYXNlKCkgPT09IFwidmFyXCIpKSByZXR1cm4gcGFyc2VVbnBhcnNlZFZhbHVlKHRva2Vucyk7XG5cdGlmIChwcm9wZXJ0eS50b0xvd2VyQ2FzZSgpID09PSBcInRyYW5zZm9ybVwiIHx8IGlzVHJhbnNmb3JtVmFsdWUodG9rZW5zKSkgdHJ5IHtcblx0XHRyZXR1cm4gcGFyc2VUcmFuc2Zvcm1WYWx1ZSh0b2tlbnMpO1xuXHR9IGNhdGNoIChlKSB7fVxuXHRpZiAoZm9yY2VDb2xvclZhbHVlICYmIGlzQ29sb3JWYWx1ZSh0b2tlbnMsIHRyaW1tZWQpKSB0cnkge1xuXHRcdHJldHVybiBwYXJzZUNvbG9yVmFsdWUodG9rZW5zLCB0cmltbWVkKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHR9XG5cdGlmIChpc0ltYWdlVmFsdWUodG9rZW5zLCB0cmltbWVkKSkgcmV0dXJuIG5ldyBDU1NJbWFnZVZhbHVlKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRpZiAodG9rZW5zLmxlbmd0aCA9PT0gMSAmJiB0b2tlbnNbMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuKSB7XG5cdFx0aWYgKGNvbG9yTmFtZXNbdG9rZW5zWzBdLnZhbHVlLnRvTG93ZXJDYXNlKCldKSByZXR1cm4gbmV3IENTU1N0eWxlVmFsdWUkMSh0cmltbWVkLCAvKiBAX19QVVJFX18gKi8gU3ltYm9sLmZvcihcImNzcy10eXBlZC1vbS1wb2x5ZmlsbC1wcml2YXRlLXRva2VuXCIpKTtcblx0XHRyZXR1cm4gbmV3IENTU0tleXdvcmRWYWx1ZSh0b2tlbnNbMF0udmFsdWUpO1xuXHR9XG5cdHJldHVybiBuZXcgQ1NTU3R5bGVWYWx1ZSQxKHRyaW1tZWQsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xufVxuZnVuY3Rpb24gdG9rZW5zVG9TdHJpbmcodG9rZW5zKSB7XG5cdHJldHVybiB0b2tlbnMubWFwKCh0KSA9PiB7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pIHJldHVybiBcIiBcIjtcblx0XHRpZiAodCBpbnN0YW5jZW9mIERlbGltVG9rZW4pIHJldHVybiB0LnZhbHVlO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgSWRlbnRUb2tlbikgcmV0dXJuIHQudmFsdWU7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0oYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX1gO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgUGVyY2VudGFnZVRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0lYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gYCR7dC52YWx1ZX0ke3QudW5pdH1gO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgQ29tbWFUb2tlbikgcmV0dXJuIFwiLFwiO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4pIHJldHVybiBcIihcIjtcblx0XHRpZiAodCBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikgcmV0dXJuIFwiKVwiO1xuXHRcdGlmICh0IGluc3RhbmNlb2YgVXJsVG9rZW4pIHJldHVybiBgdXJsKCR7dC52YWx1ZX0pYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIFN0cmluZ1Rva2VuKSByZXR1cm4gYFwiJHt0LnZhbHVlfVwiYDtcblx0XHRpZiAodCBpbnN0YW5jZW9mIEhhc2hUb2tlbikgcmV0dXJuIGAjJHt0LnZhbHVlfWA7XG5cdFx0aWYgKHQgaW5zdGFuY2VvZiBBdEtleXdvcmRUb2tlbikgcmV0dXJuIGBAJHt0LnZhbHVlfWA7XG5cdFx0cmV0dXJuIFwiXCI7XG5cdH0pLmpvaW4oXCJcIikudHJpbSgpO1xufVxuZnVuY3Rpb24gcGFyc2VBbGxDU1NWYWx1ZXMocHJvcGVydHksIGNzc1RleHQsIGZvcmNlQ29sb3JWYWx1ZSA9IGZhbHNlKSB7XG5cdGNvbnN0IHRyaW1tZWQgPSBjc3NUZXh0LnRyaW0oKTtcblx0Y29uc3QgcHJvcExvd2VyID0gcHJvcGVydHkudG9Mb3dlckNhc2UoKTtcblx0aWYgKCFpc1N1cHBvcnRlZFByb3BlcnR5KHByb3BMb3dlcikpIHRocm93IG5ldyBUeXBlRXJyb3IoYFVuc3VwcG9ydGVkIHByb3BlcnR5OiAke3Byb3BlcnR5fWApO1xuXHRpZiAodHJpbW1lZCA9PT0gXCJcIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkVtcHR5IENTUyB0ZXh0XCIpO1xuXHRpZiAoIWxpc3RWYWx1ZWRQcm9wZXJ0aWVzLmhhcyhwcm9wTG93ZXIpKSByZXR1cm4gW3BhcnNlQ1NTVmFsdWUocHJvcGVydHksIHRyaW1tZWQsIGZvcmNlQ29sb3JWYWx1ZSldO1xuXHRpZiAoIXRyaW1tZWQudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcInZhcihcIikpIHtcblx0XHRjb25zdCBkdW1teSA9IGdldER1bW15U3R5bGUoKTtcblx0XHRkdW1teS5jc3NUZXh0ID0gXCJcIjtcblx0XHR0cnkge1xuXHRcdFx0ZHVtbXkuc2V0UHJvcGVydHkocHJvcGVydHksIHRyaW1tZWQpO1xuXHRcdFx0aWYgKGR1bW15LmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpID09PSBcIlwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBJbnZhbGlkIHZhbHVlIGZvciBwcm9wZXJ0eSAke3Byb3BlcnR5fTogJHtjc3NUZXh0fWApO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgdmFsdWUgZm9yIHByb3BlcnR5ICR7cHJvcGVydHl9OiAke2Nzc1RleHR9YCk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHRva2VucyA9IHRva2VuaXplU3RyaW5nKHRyaW1tZWQpO1xuXHRjb25zdCBwYXJ0cyA9IFtdO1xuXHRsZXQgY3VycmVudFBhcnQgPSBbXTtcblx0bGV0IHBhcmVuTGV2ZWwgPSAwO1xuXHRmb3IgKGNvbnN0IHRva2VuIG9mIHRva2VucykgaWYgKHRva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdG9rZW4gaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSB7XG5cdFx0cGFyZW5MZXZlbCsrO1xuXHRcdGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgUmlnaHRQYXJlbnRoZXNpc1Rva2VuKSB7XG5cdFx0cGFyZW5MZXZlbC0tO1xuXHRcdGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgQ29tbWFUb2tlbiAmJiBwYXJlbkxldmVsID09PSAwKSB7XG5cdFx0cGFydHMucHVzaChjdXJyZW50UGFydCk7XG5cdFx0Y3VycmVudFBhcnQgPSBbXTtcblx0fSBlbHNlIGN1cnJlbnRQYXJ0LnB1c2godG9rZW4pO1xuXHRpZiAoY3VycmVudFBhcnQubGVuZ3RoID4gMCkgcGFydHMucHVzaChjdXJyZW50UGFydCk7XG5cdHJldHVybiBwYXJ0cy5tYXAoKHBhcnQpID0+IHtcblx0XHRyZXR1cm4gcGFyc2VDU1NWYWx1ZShwcm9wZXJ0eSwgdG9rZW5zVG9TdHJpbmcocGFydCksIGZvcmNlQ29sb3JWYWx1ZSk7XG5cdH0pO1xufVxucmVnaXN0ZXJQYXJzZXJzKHBhcnNlQ1NTVmFsdWUsIHBhcnNlQWxsQ1NTVmFsdWVzKTtcbnJlZ2lzdGVyQ29sb3JQYXJzZXIocGFyc2VDb2xvcik7XG5mdW5jdGlvbiBwYXJzZUNvbG9yKGNzc1RleHQpIHtcblx0Y29uc3QgdHJpbW1lZCA9IGNzc1RleHQudHJpbSgpO1xuXHRyZXR1cm4gcGFyc2VDb2xvclZhbHVlKHRva2VuaXplU3RyaW5nKHRyaW1tZWQpLCB0cmltbWVkKTtcbn1cbmZ1bmN0aW9uIGlzVHJhbnNmb3JtVmFsdWUodG9rZW5zKSB7XG5cdGNvbnN0IHRyYW5zZm9ybUZuTmFtZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJ0cmFuc2xhdGVcIixcblx0XHRcInRyYW5zbGF0ZTNkXCIsXG5cdFx0XCJ0cmFuc2xhdGV4XCIsXG5cdFx0XCJ0cmFuc2xhdGV5XCIsXG5cdFx0XCJ0cmFuc2xhdGV6XCIsXG5cdFx0XCJyb3RhdGVcIixcblx0XHRcInJvdGF0ZTNkXCIsXG5cdFx0XCJzY2FsZVwiLFxuXHRcdFwic2NhbGUzZFwiLFxuXHRcdFwic2NhbGV4XCIsXG5cdFx0XCJzY2FsZXlcIixcblx0XHRcInNjYWxlelwiLFxuXHRcdFwic2tld1wiLFxuXHRcdFwic2tld3hcIixcblx0XHRcInNrZXd5XCIsXG5cdFx0XCJwZXJzcGVjdGl2ZVwiLFxuXHRcdFwibWF0cml4XCIsXG5cdFx0XCJtYXRyaXgzZFwiXG5cdF0pO1xuXHRyZXR1cm4gdG9rZW5zLnNvbWUoKHQpID0+IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuICYmIHRyYW5zZm9ybUZuTmFtZXMuaGFzKHQudmFsdWUudG9Mb3dlckNhc2UoKSkpO1xufVxuZnVuY3Rpb24gaXNDb2xvclZhbHVlKHRva2VucywgY3NzVGV4dCkge1xuXHRpZiAoY3NzVGV4dC5zdGFydHNXaXRoKFwiI1wiKSkgcmV0dXJuIHRydWU7XG5cdGlmICh0b2tlbnMubGVuZ3RoID09PSAxICYmIHRva2Vuc1swXSBpbnN0YW5jZW9mIElkZW50VG9rZW4gJiYgY29sb3JOYW1lc1t0b2tlbnNbMF0udmFsdWUudG9Mb3dlckNhc2UoKV0pIHJldHVybiB0cnVlO1xuXHRjb25zdCBjb2xvckZuTmFtZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldChbXG5cdFx0XCJyZ2JcIixcblx0XHRcInJnYmFcIixcblx0XHRcImhzbFwiLFxuXHRcdFwiaHNsYVwiLFxuXHRcdFwiaHdiXCIsXG5cdFx0XCJsYWJcIixcblx0XHRcImxjaFwiLFxuXHRcdFwib2tsYWJcIixcblx0XHRcIm9rbGNoXCIsXG5cdFx0XCJjb2xvclwiXG5cdF0pO1xuXHRyZXR1cm4gdG9rZW5zLnNvbWUoKHQpID0+IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuICYmIGNvbG9yRm5OYW1lcy5oYXModC52YWx1ZS50b0xvd2VyQ2FzZSgpKSk7XG59XG5mdW5jdGlvbiBpc0ltYWdlVmFsdWUodG9rZW5zLCBjc3NUZXh0KSB7XG5cdGlmICh0b2tlbnMuc29tZSgodCkgPT4gdCBpbnN0YW5jZW9mIFVybFRva2VuKSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IGltYWdlRm5OYW1lcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XHRcInVybFwiLFxuXHRcdFwibGluZWFyLWdyYWRpZW50XCIsXG5cdFx0XCJyYWRpYWwtZ3JhZGllbnRcIixcblx0XHRcImNvbmljLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctbGluZWFyLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctcmFkaWFsLWdyYWRpZW50XCIsXG5cdFx0XCJyZXBlYXRpbmctY29uaWMtZ3JhZGllbnRcIixcblx0XHRcImltYWdlXCIsXG5cdFx0XCJlbGVtZW50XCIsXG5cdFx0XCJjcm9zcy1mYWRlXCIsXG5cdFx0XCJpbWFnZS1zZXRcIlxuXHRdKTtcblx0cmV0dXJuIHRva2Vucy5zb21lKCh0KSA9PiB0IGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiBpbWFnZUZuTmFtZXMuaGFzKHQudmFsdWUudG9Mb3dlckNhc2UoKSkpO1xufVxuZnVuY3Rpb24gcGFyc2VUcmFuc2Zvcm1WYWx1ZSh0b2tlbnMpIHtcblx0Y29uc3QgY29tcG9uZW50cyA9IFtdO1xuXHRsZXQgaSA9IDA7XG5cdHdoaWxlIChpIDwgdG9rZW5zLmxlbmd0aCkge1xuXHRcdGNvbnN0IHRva2VuID0gdG9rZW5zW2ldO1xuXHRcdGlmICh0b2tlbiBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikge1xuXHRcdFx0aSsrO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmICghKHRva2VuIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbikpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIHRyYW5zZm9ybSBmdW5jdGlvblwiKTtcblx0XHRjb25zdCBuYW1lID0gdG9rZW4udmFsdWUudG9Mb3dlckNhc2UoKTtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0aSsrO1xuXHRcdGxldCBwYXJlbkxldmVsID0gMTtcblx0XHR3aGlsZSAoaSA8IHRva2Vucy5sZW5ndGggJiYgcGFyZW5MZXZlbCA+IDApIHtcblx0XHRcdGNvbnN0IGFyZ1Rva2VuID0gdG9rZW5zW2ldO1xuXHRcdFx0aWYgKGFyZ1Rva2VuIGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgYXJnVG9rZW4gaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSBwYXJlbkxldmVsKys7XG5cdFx0XHRlbHNlIGlmIChhcmdUb2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikgcGFyZW5MZXZlbC0tO1xuXHRcdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSBhcmdzLnB1c2goYXJnVG9rZW4pO1xuXHRcdFx0aSsrO1xuXHRcdH1cblx0XHRjb21wb25lbnRzLnB1c2gocGFyc2VUcmFuc2Zvcm1Db21wb25lbnQobmFtZSwgYXJncykpO1xuXHR9XG5cdHJldHVybiBuZXcgQ1NTVHJhbnNmb3JtVmFsdWUoY29tcG9uZW50cyk7XG59XG52YXIgcmVpZnlHZW5lcmljID0gKHRva2VucywgZmFzdFBhdGgpID0+IHtcblx0aWYgKCF0b2tlbnMgfHwgdG9rZW5zLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiTWlzc2luZyB0cmFuc2Zvcm0gYXJndW1lbnRcIik7XG5cdGlmICh0b2tlbnMubGVuZ3RoID09PSAxKSB7XG5cdFx0Y29uc3QgcmVzID0gZmFzdFBhdGgodG9rZW5zWzBdKTtcblx0XHRpZiAocmVzKSByZXR1cm4gcmVzO1xuXHR9XG5cdGNvbnN0IGNzc1RleHQgPSB0b2tlbnNUb1N0cmluZyh0b2tlbnMpO1xuXHR0cnkge1xuXHRcdHJldHVybiBwYXJzZUNTU051bWVyaWNWYWx1ZShjc3NUZXh0KTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcIkludmFsaWQgdHJhbnNmb3JtIGFyZ3VtZW50XCIpO1xuXHR9XG59O1xudmFyIHJlaWZ5TGVuZ3RoUGVyY2VudCA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHtcblx0XHRpZiAodC52YWx1ZSA9PT0gMCkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJFeHBlY3RlZCBsZW5ndGggb3IgcGVyY2VudGFnZSwgZ290IG51bWJlclwiKTtcblx0fVxuXHRpZiAodCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdGlmICh0IGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgdC51bml0KTtcblx0cmV0dXJuIG51bGw7XG59KTtcbnZhciByZWlmeUxlbmd0aCA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHtcblx0XHRpZiAodC52YWx1ZSA9PT0gMCkgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpO1xuXHRcdHRocm93IG5ldyBUeXBlRXJyb3IoXCJFeHBlY3RlZCBsZW5ndGgsIGdvdCBudW1iZXJcIik7XG5cdH1cblx0aWYgKHQgaW5zdGFuY2VvZiBEaW1lbnNpb25Ub2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCB0LnVuaXQpO1xuXHRyZXR1cm4gbnVsbDtcbn0pO1xudmFyIHJlaWZ5QW5nbGUgPSAodG9rZW5zKSA9PiByZWlmeUdlbmVyaWModG9rZW5zLCAodCkgPT4ge1xuXHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSB7XG5cdFx0aWYgKHQudmFsdWUgPT09IDApIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJkZWdcIik7XG5cdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihcIkV4cGVjdGVkIGFuZ2xlLCBnb3QgbnVtYmVyXCIpO1xuXHR9XG5cdGlmICh0IGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgdC51bml0KTtcblx0cmV0dXJuIG51bGw7XG59KTtcbnZhciByZWlmeU51bWJlciA9ICh0b2tlbnMpID0+IHJlaWZ5R2VuZXJpYyh0b2tlbnMsICh0KSA9PiB7XG5cdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgXCJudW1iZXJcIik7XG5cdHJldHVybiBudWxsO1xufSk7XG5mdW5jdGlvbiBwYXJzZVRyYW5zZm9ybUNvbXBvbmVudChuYW1lLCBhcmdUb2tlbnMpIHtcblx0Y29uc3QgYXJncyA9IFtdO1xuXHRsZXQgY3VycmVudEFyZyA9IFtdO1xuXHRsZXQgcGFyZW5MZXZlbCA9IDA7XG5cdGZvciAoY29uc3QgdG9rZW4gb2YgYXJnVG9rZW5zKSBpZiAodG9rZW4gaW5zdGFuY2VvZiBMZWZ0UGFyZW50aGVzaXNUb2tlbiB8fCB0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHtcblx0XHRwYXJlbkxldmVsKys7XG5cdFx0Y3VycmVudEFyZy5wdXNoKHRva2VuKTtcblx0fSBlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFJpZ2h0UGFyZW50aGVzaXNUb2tlbikge1xuXHRcdHBhcmVuTGV2ZWwtLTtcblx0XHRjdXJyZW50QXJnLnB1c2godG9rZW4pO1xuXHR9IGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgQ29tbWFUb2tlbiAmJiBwYXJlbkxldmVsID09PSAwKSB7XG5cdFx0YXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRcdGN1cnJlbnRBcmcgPSBbXTtcblx0fSBlbHNlIGlmICghKHRva2VuIGluc3RhbmNlb2YgV2hpdGVzcGFjZVRva2VuICYmIGN1cnJlbnRBcmcubGVuZ3RoID09PSAwKSkgY3VycmVudEFyZy5wdXNoKHRva2VuKTtcblx0aWYgKGN1cnJlbnRBcmcubGVuZ3RoID4gMCkgYXJncy5wdXNoKGN1cnJlbnRBcmcpO1xuXHRzd2l0Y2ggKG5hbWUpIHtcblx0XHRjYXNlIFwidHJhbnNsYXRlXCI6IHJldHVybiBuZXcgQ1NTVHJhbnNsYXRlKHJlaWZ5TGVuZ3RoUGVyY2VudChhcmdzWzBdKSwgYXJnc1sxXSA/IHJlaWZ5TGVuZ3RoUGVyY2VudChhcmdzWzFdKSA6IG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpKTtcblx0XHRjYXNlIFwidHJhbnNsYXRlM2RcIjogcmV0dXJuIG5ldyBDU1NUcmFuc2xhdGUocmVpZnlMZW5ndGhQZXJjZW50KGFyZ3NbMF0pLCByZWlmeUxlbmd0aFBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5TGVuZ3RoKGFyZ3NbMl0pKTtcblx0XHRjYXNlIFwidHJhbnNsYXRleFwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShyZWlmeUxlbmd0aFBlcmNlbnQoYXJnc1swXSksIG5ldyBDU1NVbml0VmFsdWUkMSgwLCBcInB4XCIpKTtcblx0XHRjYXNlIFwidHJhbnNsYXRleVwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKSwgcmVpZnlMZW5ndGhQZXJjZW50KGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwidHJhbnNsYXRlelwiOiByZXR1cm4gbmV3IENTU1RyYW5zbGF0ZShuZXcgQ1NTVW5pdFZhbHVlJDEoMCwgXCJweFwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwicHhcIiksIHJlaWZ5TGVuZ3RoKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRlXCI6IHJldHVybiBuZXcgQ1NTUm90YXRlKHJlaWZ5QW5nbGUoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJyb3RhdGUzZFwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZShyZWlmeU51bWJlcihhcmdzWzBdKSwgcmVpZnlOdW1iZXIoYXJnc1sxXSksIHJlaWZ5TnVtYmVyKGFyZ3NbMl0pLCByZWlmeUFuZ2xlKGFyZ3NbM10pKTtcblx0XHRjYXNlIFwicm90YXRleFwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgxLCAwLCAwLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRleVwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgwLCAxLCAwLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicm90YXRlelwiOiByZXR1cm4gbmV3IENTU1JvdGF0ZSgwLCAwLCAxLCByZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwic2NhbGVcIjogcmV0dXJuIG5ldyBDU1NTY2FsZShyZWlmeU51bWJlcihhcmdzWzBdKSwgYXJnc1sxXSA/IHJlaWZ5TnVtYmVyKGFyZ3NbMV0pIDogcmVpZnlOdW1iZXIoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJzY2FsZTNkXCI6IHJldHVybiBuZXcgQ1NTU2NhbGUocmVpZnlOdW1iZXIoYXJnc1swXSksIHJlaWZ5TnVtYmVyKGFyZ3NbMV0pLCByZWlmeU51bWJlcihhcmdzWzJdKSk7XG5cdFx0Y2FzZSBcInNjYWxleFwiOiByZXR1cm4gbmV3IENTU1NjYWxlKHJlaWZ5TnVtYmVyKGFyZ3NbMF0pLCAxKTtcblx0XHRjYXNlIFwic2NhbGV5XCI6IHJldHVybiBuZXcgQ1NTU2NhbGUoMSwgcmVpZnlOdW1iZXIoYXJnc1swXSkpO1xuXHRcdGNhc2UgXCJzY2FsZXpcIjogcmV0dXJuIG5ldyBDU1NTY2FsZSgxLCAxLCByZWlmeU51bWJlcihhcmdzWzBdKSk7XG5cdFx0Y2FzZSBcInNrZXdcIjogcmV0dXJuIG5ldyBDU1NTa2V3KHJlaWZ5QW5nbGUoYXJnc1swXSksIGFyZ3NbMV0gPyByZWlmeUFuZ2xlKGFyZ3NbMV0pIDogbmV3IENTU1VuaXRWYWx1ZSQxKDAsIFwiZGVnXCIpKTtcblx0XHRjYXNlIFwic2tld3hcIjogcmV0dXJuIG5ldyBDU1NTa2V3WChyZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwic2tld3lcIjogcmV0dXJuIG5ldyBDU1NTa2V3WShyZWlmeUFuZ2xlKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwicGVyc3BlY3RpdmVcIjogcmV0dXJuIG5ldyBDU1NQZXJzcGVjdGl2ZShhcmdzWzBdICYmIGFyZ3NbMF1bMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuICYmIGFyZ3NbMF1bMF0udmFsdWUudG9Mb3dlckNhc2UoKSA9PT0gXCJub25lXCIgPyBuZXcgQ1NTS2V5d29yZFZhbHVlKFwibm9uZVwiKSA6IHJlaWZ5TGVuZ3RoKGFyZ3NbMF0pKTtcblx0XHRjYXNlIFwibWF0cml4XCI6IHtcblx0XHRcdGNvbnN0IHZhbHMgPSBhcmdzLm1hcCgoYXJnKSA9PiB7XG5cdFx0XHRcdGlmIChhcmcubGVuZ3RoICE9PSAxIHx8ICEoYXJnWzBdIGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJJbnZhbGlkIG1hdHJpeCBhcmd1bWVudFwiKTtcblx0XHRcdFx0cmV0dXJuIGFyZ1swXS52YWx1ZTtcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NNYXRyaXhDb21wb25lbnQobmV3IERPTU1hdHJpeChbXG5cdFx0XHRcdHZhbHNbMF0sXG5cdFx0XHRcdHZhbHNbMV0sXG5cdFx0XHRcdHZhbHNbMl0sXG5cdFx0XHRcdHZhbHNbM10sXG5cdFx0XHRcdHZhbHNbNF0sXG5cdFx0XHRcdHZhbHNbNV1cblx0XHRcdF0pKTtcblx0XHR9XG5cdFx0Y2FzZSBcIm1hdHJpeDNkXCI6IHtcblx0XHRcdGNvbnN0IHZhbHMgPSBhcmdzLm1hcCgoYXJnKSA9PiB7XG5cdFx0XHRcdGlmIChhcmcubGVuZ3RoICE9PSAxIHx8ICEoYXJnWzBdIGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJJbnZhbGlkIG1hdHJpeCBhcmd1bWVudFwiKTtcblx0XHRcdFx0cmV0dXJuIGFyZ1swXS52YWx1ZTtcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIG5ldyBDU1NNYXRyaXhDb21wb25lbnQobmV3IERPTU1hdHJpeCh2YWxzKSk7XG5cdFx0fVxuXHRcdGRlZmF1bHQ6IHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5rbm93biB0cmFuc2Zvcm0gZnVuY3Rpb246ICR7bmFtZX1gKTtcblx0fVxufVxudmFyIHN5c3RlbUNvbG9ycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtcblx0XCJjYW52YXNcIixcblx0XCJjYW52YXN0ZXh0XCIsXG5cdFwibGlua3RleHRcIixcblx0XCJ2aXNpdGVkdGV4dFwiLFxuXHRcImFjdGl2ZXRleHRcIixcblx0XCJidXR0b25mYWNlXCIsXG5cdFwiYnV0dG9udGV4dFwiLFxuXHRcImJ1dHRvbmJvcmRlclwiLFxuXHRcImZpZWxkXCIsXG5cdFwiZmllbGR0ZXh0XCIsXG5cdFwiaGlnaGxpZ2h0XCIsXG5cdFwiaGlnaGxpZ2h0dGV4dFwiLFxuXHRcInNlbGVjdGVkaXRlbVwiLFxuXHRcInNlbGVjdGVkaXRlbXRleHRcIixcblx0XCJtYXJrXCIsXG5cdFwibWFya3RleHRcIixcblx0XCJncmF5dGV4dFwiXG5dKTtcbmZ1bmN0aW9uIHBhcnNlQ29sb3JWYWx1ZSh0b2tlbnMsIGNzc1RleHQpIHtcblx0aWYgKGNzc1RleHQuc3RhcnRzV2l0aChcIiNcIikpIHtcblx0XHRjb25zdCBoZXggPSBjc3NUZXh0LnNsaWNlKDEpO1xuXHRcdGxldCByID0gMCwgZyA9IDAsIGIgPSAwLCBhID0gMTtcblx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gMyB8fCBoZXgubGVuZ3RoID09PSA0KSB7XG5cdFx0XHRyID0gcGFyc2VJbnQoaGV4WzBdICsgaGV4WzBdLCAxNik7XG5cdFx0XHRnID0gcGFyc2VJbnQoaGV4WzFdICsgaGV4WzFdLCAxNik7XG5cdFx0XHRiID0gcGFyc2VJbnQoaGV4WzJdICsgaGV4WzJdLCAxNik7XG5cdFx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gNCkgYSA9IHBhcnNlSW50KGhleFszXSArIGhleFszXSwgMTYpIC8gMjU1O1xuXHRcdH0gZWxzZSBpZiAoaGV4Lmxlbmd0aCA9PT0gNiB8fCBoZXgubGVuZ3RoID09PSA4KSB7XG5cdFx0XHRyID0gcGFyc2VJbnQoaGV4LnNsaWNlKDAsIDIpLCAxNik7XG5cdFx0XHRnID0gcGFyc2VJbnQoaGV4LnNsaWNlKDIsIDQpLCAxNik7XG5cdFx0XHRiID0gcGFyc2VJbnQoaGV4LnNsaWNlKDQsIDYpLCAxNik7XG5cdFx0XHRpZiAoaGV4Lmxlbmd0aCA9PT0gOCkgYSA9IHBhcnNlSW50KGhleC5zbGljZSg2LCA4KSwgMTYpIC8gMjU1O1xuXHRcdH0gZWxzZSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBoZXggY29sb3JcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRyZXR1cm4gbmV3IENTU1JHQihuZXcgQ1NTVW5pdFZhbHVlJDEociwgXCJudW1iZXJcIiksIG5ldyBDU1NVbml0VmFsdWUkMShnLCBcIm51bWJlclwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKGIsIFwibnVtYmVyXCIpLCBhKTtcblx0fVxuXHRpZiAodG9rZW5zLmxlbmd0aCA9PT0gMSAmJiB0b2tlbnNbMF0gaW5zdGFuY2VvZiBJZGVudFRva2VuKSB7XG5cdFx0Y29uc3QgbmFtZSA9IHRva2Vuc1swXS52YWx1ZS50b0xvd2VyQ2FzZSgpO1xuXHRcdGlmIChjb2xvck5hbWVzW25hbWVdKSB7XG5cdFx0XHRjb25zdCByZ2IgPSBjb2xvck5hbWVzW25hbWVdO1xuXHRcdFx0Y29uc3QgYWxwaGEgPSByZ2JbM10gIT09IHZvaWQgMCA/IHJnYlszXSA6IDE7XG5cdFx0XHRyZXR1cm4gbmV3IENTU1JHQihuZXcgQ1NTVW5pdFZhbHVlJDEocmdiWzBdLCBcIm51bWJlclwiKSwgbmV3IENTU1VuaXRWYWx1ZSQxKHJnYlsxXSwgXCJudW1iZXJcIiksIG5ldyBDU1NVbml0VmFsdWUkMShyZ2JbMl0sIFwibnVtYmVyXCIpLCBhbHBoYSk7XG5cdFx0fVxuXHRcdGlmIChzeXN0ZW1Db2xvcnMuaGFzKG5hbWUpKSByZXR1cm4gbmV3IENTU0tleXdvcmRWYWx1ZShuYW1lKTtcblx0fVxuXHRpZiAodG9rZW5zWzBdIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbikge1xuXHRcdGNvbnN0IG5hbWUgPSB0b2tlbnNbMF0udmFsdWUudG9Mb3dlckNhc2UoKTtcblx0XHRsZXQgcGFyZW5MZXZlbCA9IDE7XG5cdFx0bGV0IGogPSAxO1xuXHRcdHdoaWxlIChqIDwgdG9rZW5zLmxlbmd0aCAmJiBwYXJlbkxldmVsID4gMCkge1xuXHRcdFx0Y29uc3QgdCA9IHRva2Vuc1tqXTtcblx0XHRcdGlmICh0IGluc3RhbmNlb2YgTGVmdFBhcmVudGhlc2lzVG9rZW4gfHwgdCBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIHBhcmVuTGV2ZWwrKztcblx0XHRcdGVsc2UgaWYgKHQgaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHBhcmVuTGV2ZWwtLTtcblx0XHRcdGorKztcblx0XHR9XG5cdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiVW5tYXRjaGVkIHBhcmVudGhlc2lzXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0Zm9yIChsZXQgayA9IGo7IGsgPCB0b2tlbnMubGVuZ3RoOyBrKyspIGlmICghKHRva2Vuc1trXSBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbikpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJFeHRyYSB0b2tlbnMgYWZ0ZXIgY29sb3IgZnVuY3Rpb25cIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRjb25zdCBhcmdzID0gdG9rZW5zLnNsaWNlKDEsIGogLSAxKS5maWx0ZXIoKHQpID0+ICEodCBpbnN0YW5jZW9mIFdoaXRlc3BhY2VUb2tlbiB8fCB0IGluc3RhbmNlb2YgQ29tbWFUb2tlbiB8fCB0IGluc3RhbmNlb2YgRGVsaW1Ub2tlbiAmJiB0LnZhbHVlID09PSBcIi9cIikpO1xuXHRcdGNvbnN0IHJlaWZ5QXJnID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgY29sb3IgYXJndW1lbnRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHRcdGlmICh0IGluc3RhbmNlb2YgTnVtYmVyVG9rZW4pIHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlJDEodC52YWx1ZSwgXCJudW1iZXJcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgcmV0dXJuIG5ldyBDU1NVbml0VmFsdWUkMSh0LnZhbHVlLCBcInBlcmNlbnRcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIERpbWVuc2lvblRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHQudmFsdWUsIHQudW5pdCk7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHJldHVybiBuZXcgQ1NTS2V5d29yZFZhbHVlKHQudmFsdWUpO1xuXHRcdFx0dGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIkludmFsaWQgY29sb3IgYXJndW1lbnRcIiwgXCJTeW50YXhFcnJvclwiKTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5UGVyY2VudCA9ICh0LCBkZWZhdWx0VmFsKSA9PiB7XG5cdFx0XHRpZiAoIXQpIHtcblx0XHRcdFx0aWYgKGRlZmF1bHRWYWwgIT09IHZvaWQgMCkgcmV0dXJuIGRlZmF1bHRWYWw7XG5cdFx0XHRcdHRocm93IG5ldyBET01FeGNlcHRpb24oXCJNaXNzaW5nIGFyZ3VtZW50XCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHR9XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gdC52YWx1ZTtcblx0XHRcdHJldHVybiByZWlmeUFyZyh0KTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5SFNMSHVlID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgaHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gdC52YWx1ZTtcblx0XHRcdHJldHVybiByZWlmeUFyZyh0KTtcblx0XHR9O1xuXHRcdGNvbnN0IHJlaWZ5SFdCSHVlID0gKHQpID0+IHtcblx0XHRcdGlmICghdCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIk1pc3NpbmcgaHVlXCIsIFwiU3ludGF4RXJyb3JcIik7XG5cdFx0XHRpZiAodCBpbnN0YW5jZW9mIE51bWJlclRva2VuKSByZXR1cm4gbmV3IENTU1VuaXRWYWx1ZSQxKHQudmFsdWUsIFwiZGVnXCIpO1xuXHRcdFx0Y29uc3QgciA9IHJlaWZ5QXJnKHQpO1xuXHRcdFx0aWYgKCEociBpbnN0YW5jZW9mIENTU051bWVyaWNWYWx1ZSkpIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJJbnZhbGlkIGh1ZVwiLCBcIlN5bnRheEVycm9yXCIpO1xuXHRcdFx0cmV0dXJuIHI7XG5cdFx0fTtcblx0XHRzd2l0Y2ggKG5hbWUpIHtcblx0XHRcdGNhc2UgXCJyZ2JcIjpcblx0XHRcdGNhc2UgXCJyZ2JhXCI6IHJldHVybiBuZXcgQ1NTUkdCKHJlaWZ5QXJnKGFyZ3NbMF0pLCByZWlmeUFyZyhhcmdzWzFdKSwgcmVpZnlBcmcoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwiaHNsXCI6XG5cdFx0XHRjYXNlIFwiaHNsYVwiOiByZXR1cm4gbmV3IENTU0hTTChyZWlmeUhTTEh1ZShhcmdzWzBdKSwgcmVpZnlQZXJjZW50KGFyZ3NbMV0pLCByZWlmeVBlcmNlbnQoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwiaHdiXCI6IHJldHVybiBuZXcgQ1NTSFdCKHJlaWZ5SFdCSHVlKGFyZ3NbMF0pLCByZWlmeVBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5UGVyY2VudChhcmdzWzJdKSwgcmVpZnlQZXJjZW50KGFyZ3NbM10sIDEpKTtcblx0XHRcdGNhc2UgXCJsYWJcIjogcmV0dXJuIG5ldyBDU1NMYWIocmVpZnlQZXJjZW50KGFyZ3NbMF0pLCByZWlmeUFyZyhhcmdzWzFdKSwgcmVpZnlBcmcoYXJnc1syXSksIHJlaWZ5UGVyY2VudChhcmdzWzNdLCAxKSk7XG5cdFx0XHRjYXNlIFwibGNoXCI6IHJldHVybiBuZXcgQ1NTTENIKHJlaWZ5UGVyY2VudChhcmdzWzBdKSwgcmVpZnlQZXJjZW50KGFyZ3NbMV0pLCByZWlmeUhTTEh1ZShhcmdzWzJdKSwgcmVpZnlQZXJjZW50KGFyZ3NbM10sIDEpKTtcblx0XHRcdGNhc2UgXCJva2xhYlwiOiByZXR1cm4gbmV3IENTU09LTGFiKHJlaWZ5UGVyY2VudChhcmdzWzBdKSwgcmVpZnlBcmcoYXJnc1sxXSksIHJlaWZ5QXJnKGFyZ3NbMl0pLCByZWlmeVBlcmNlbnQoYXJnc1szXSwgMSkpO1xuXHRcdFx0Y2FzZSBcIm9rbGNoXCI6IHJldHVybiBuZXcgQ1NTT0tMQ0gocmVpZnlQZXJjZW50KGFyZ3NbMF0pLCByZWlmeVBlcmNlbnQoYXJnc1sxXSksIHJlaWZ5SFNMSHVlKGFyZ3NbMl0pLCByZWlmeVBlcmNlbnQoYXJnc1szXSwgMSkpO1xuXHRcdFx0Y2FzZSBcImNvbG9yXCI6IHtcblx0XHRcdFx0Y29uc3QgY29sb3JTcGFjZSA9IGFyZ3NbMF07XG5cdFx0XHRcdGNvbnN0IGNoYW5uZWxzID0gYXJncy5zbGljZSgxLCA0KS5tYXAocmVpZnlBcmcpO1xuXHRcdFx0XHRjb25zdCBhbHBoYSA9IHJlaWZ5UGVyY2VudChhcmdzWzRdLCAxKTtcblx0XHRcdFx0cmV0dXJuIG5ldyBDU1NDb2xvcihuZXcgQ1NTS2V5d29yZFZhbHVlKGNvbG9yU3BhY2UudmFsdWUpLCBjaGFubmVscywgYWxwaGEpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXHR0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiSW52YWxpZCBjb2xvciB2YWx1ZVwiLCBcIlN5bnRheEVycm9yXCIpO1xufVxuZnVuY3Rpb24gcGFyc2VVbnBhcnNlZFZhbHVlKHRva2Vucykge1xuXHRjb25zdCBzZWdtZW50cyA9IFtdO1xuXHRsZXQgY3VycmVudFN0ciA9IFwiXCI7XG5cdGxldCBpID0gMDtcblx0d2hpbGUgKGkgPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnNbaV07XG5cdFx0aWYgKHRva2VuIGluc3RhbmNlb2YgRnVuY3Rpb25Ub2tlbiAmJiB0b2tlbi52YWx1ZS50b0xvd2VyQ2FzZSgpID09PSBcInZhclwiKSB7XG5cdFx0XHRpZiAoY3VycmVudFN0ciAhPT0gXCJcIikge1xuXHRcdFx0XHRzZWdtZW50cy5wdXNoKGN1cnJlbnRTdHIpO1xuXHRcdFx0XHRjdXJyZW50U3RyID0gXCJcIjtcblx0XHRcdH1cblx0XHRcdGkrKztcblx0XHRcdGNvbnN0IHZhckFyZ3MgPSBbXTtcblx0XHRcdGxldCBwYXJlbkxldmVsID0gMTtcblx0XHRcdHdoaWxlIChpIDwgdG9rZW5zLmxlbmd0aCAmJiBwYXJlbkxldmVsID4gMCkge1xuXHRcdFx0XHRjb25zdCB0ID0gdG9rZW5zW2ldO1xuXHRcdFx0XHRpZiAodCBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuIHx8IHQgaW5zdGFuY2VvZiBGdW5jdGlvblRva2VuKSBwYXJlbkxldmVsKys7XG5cdFx0XHRcdGVsc2UgaWYgKHQgaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIHBhcmVuTGV2ZWwtLTtcblx0XHRcdFx0aWYgKHBhcmVuTGV2ZWwgPiAwKSB2YXJBcmdzLnB1c2godCk7XG5cdFx0XHRcdGkrKztcblx0XHRcdH1cblx0XHRcdGNvbnN0IHZhck5hbWVUb2tlbiA9IHZhckFyZ3MuZmlsdGVyKCh0KSA9PiAhKHQgaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4gfHwgdCBpbnN0YW5jZW9mIENvbW1hVG9rZW4pKVswXTtcblx0XHRcdGlmICghKHZhck5hbWVUb2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIHx8ICF2YXJOYW1lVG9rZW4udmFsdWUuc3RhcnRzV2l0aChcIi0tXCIpKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ2YXIoKSBmaXJzdCBhcmd1bWVudCBtdXN0IGJlIGEgY3VzdG9tIHByb3BlcnR5IG5hbWVcIik7XG5cdFx0XHRsZXQgZmFsbGJhY2sgPSBudWxsO1xuXHRcdFx0Y29uc3QgY29tbWFJbmRleCA9IHZhckFyZ3MuZmluZEluZGV4KCh0KSA9PiB0IGluc3RhbmNlb2YgQ29tbWFUb2tlbik7XG5cdFx0XHRpZiAoY29tbWFJbmRleCAhPT0gLTEpIGZhbGxiYWNrID0gcGFyc2VVbnBhcnNlZFZhbHVlKHZhckFyZ3Muc2xpY2UoY29tbWFJbmRleCArIDEpKTtcblx0XHRcdHNlZ21lbnRzLnB1c2gobmV3IENTU1ZhcmlhYmxlUmVmZXJlbmNlVmFsdWUodmFyTmFtZVRva2VuLnZhbHVlLCBmYWxsYmFjaykpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpZiAodG9rZW4gaW5zdGFuY2VvZiBXaGl0ZXNwYWNlVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIgXCI7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIERlbGltVG9rZW4pIGN1cnJlbnRTdHIgKz0gdG9rZW4udmFsdWU7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIElkZW50VG9rZW4pIGN1cnJlbnRTdHIgKz0gdG9rZW4udmFsdWU7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIEZ1bmN0aW9uVG9rZW4pIGN1cnJlbnRTdHIgKz0gYCR7dG9rZW4udmFsdWV9KGA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIE51bWJlclRva2VuKSBjdXJyZW50U3RyICs9IGAke3Rva2VuLnZhbHVlfWA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIFBlcmNlbnRhZ2VUb2tlbikgY3VycmVudFN0ciArPSBgJHt0b2tlbi52YWx1ZX0lYDtcblx0XHRcdGVsc2UgaWYgKHRva2VuIGluc3RhbmNlb2YgRGltZW5zaW9uVG9rZW4pIGN1cnJlbnRTdHIgKz0gYCR7dG9rZW4udmFsdWV9JHt0b2tlbi51bml0fWA7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIENvbW1hVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIsXCI7XG5cdFx0XHRlbHNlIGlmICh0b2tlbiBpbnN0YW5jZW9mIExlZnRQYXJlbnRoZXNpc1Rva2VuKSBjdXJyZW50U3RyICs9IFwiKFwiO1xuXHRcdFx0ZWxzZSBpZiAodG9rZW4gaW5zdGFuY2VvZiBSaWdodFBhcmVudGhlc2lzVG9rZW4pIGN1cnJlbnRTdHIgKz0gXCIpXCI7XG5cdFx0XHRpKys7XG5cdFx0fVxuXHR9XG5cdGlmIChjdXJyZW50U3RyICE9PSBcIlwiKSBzZWdtZW50cy5wdXNoKGN1cnJlbnRTdHIpO1xuXHRyZXR1cm4gbmV3IENTU1VucGFyc2VkVmFsdWUoc2VnbWVudHMpO1xufVxudmFyIHVuaXRzID0gRkFDVE9SWV9VTklUUztcbnZhciBjc3NGYWN0b3JpZXMgPSB7fTtcbmZvciAoY29uc3QgdW5pdCBvZiB1bml0cykgY3NzRmFjdG9yaWVzW3VuaXRdID0gKHZhbCkgPT4gbmV3IENTU1VuaXRWYWx1ZSQxKHZhbCwgdW5pdCk7XG5pZiAodHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIikge1xuXHRjb25zdCBnID0gd2luZG93O1xuXHRjb25zdCBjbGFzc2VzID0ge1xuXHRcdENTU1N0eWxlVmFsdWU6IENTU1N0eWxlVmFsdWUkMSxcblx0XHRDU1NLZXl3b3JkVmFsdWUsXG5cdFx0Q1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSxcblx0XHRDU1NVbnBhcnNlZFZhbHVlLFxuXHRcdENTU0ltYWdlVmFsdWUsXG5cdFx0Q1NTTnVtZXJpY1ZhbHVlLFxuXHRcdENTU1VuaXRWYWx1ZTogQ1NTVW5pdFZhbHVlJDEsXG5cdFx0Q1NTTWF0aFZhbHVlLFxuXHRcdENTU01hdGhTdW0sXG5cdFx0Q1NTTWF0aFByb2R1Y3QsXG5cdFx0Q1NTTWF0aE5lZ2F0ZSxcblx0XHRDU1NNYXRoSW52ZXJ0LFxuXHRcdENTU01hdGhNaW4sXG5cdFx0Q1NTTWF0aE1heCxcblx0XHRDU1NNYXRoQ2xhbXAsXG5cdFx0Q1NTTnVtZXJpY0FycmF5LFxuXHRcdENTU1RyYW5zZm9ybVZhbHVlLFxuXHRcdENTU1RyYW5zZm9ybUNvbXBvbmVudCxcblx0XHRDU1NUcmFuc2xhdGUsXG5cdFx0Q1NTUm90YXRlLFxuXHRcdENTU1NjYWxlLFxuXHRcdENTU1NrZXcsXG5cdFx0Q1NTU2tld1gsXG5cdFx0Q1NTU2tld1ksXG5cdFx0Q1NTUGVyc3BlY3RpdmUsXG5cdFx0Q1NTTWF0cml4Q29tcG9uZW50LFxuXHRcdENTU0NvbG9yVmFsdWUsXG5cdFx0Q1NTUkdCLFxuXHRcdENTU0hTTCxcblx0XHRDU1NIV0IsXG5cdFx0Q1NTTGFiLFxuXHRcdENTU0xDSCxcblx0XHRDU1NPS0xhYixcblx0XHRDU1NPS0xDSCxcblx0XHRDU1NDb2xvcixcblx0XHRTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHksXG5cdFx0U3R5bGVQcm9wZXJ0eU1hcFxuXHR9O1xuXHRjb25zdCBtYWtlUHJvdG90eXBlTWVtYmVyc0VudW1lcmFibGUgPSAocHJvdG8pID0+IHtcblx0XHRpZiAoIXByb3RvKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocHJvdG8pKSB7XG5cdFx0XHRpZiAoa2V5ID09PSBcImNvbnN0cnVjdG9yXCIpIGNvbnRpbnVlO1xuXHRcdFx0Y29uc3QgZGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIGtleSk7XG5cdFx0XHRpZiAoZGVzYykge1xuXHRcdFx0XHRkZXNjLmVudW1lcmFibGUgPSB0cnVlO1xuXHRcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIGtleSwgZGVzYyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBtYWtlU3RhdGljTWVtYmVyc0VudW1lcmFibGUgPSAoY2xzKSA9PiB7XG5cdFx0aWYgKCFjbHMpIHJldHVybjtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhjbHMpKSB7XG5cdFx0XHRpZiAoa2V5ID09PSBcInByb3RvdHlwZVwiIHx8IGtleSA9PT0gXCJuYW1lXCIgfHwga2V5ID09PSBcImxlbmd0aFwiKSBjb250aW51ZTtcblx0XHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKGNscywga2V5KTtcblx0XHRcdGlmIChkZXNjKSB7XG5cdFx0XHRcdGRlc2MuZW51bWVyYWJsZSA9IHRydWU7XG5cdFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjbHMsIGtleSwgZGVzYyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBleHBlY3RlZExlbmd0aHMgPSB7XG5cdFx0Q1NTU3R5bGVWYWx1ZTogMCxcblx0XHRTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHk6IDAsXG5cdFx0U3R5bGVQcm9wZXJ0eU1hcDogMCxcblx0XHRDU1NOdW1lcmljQXJyYXk6IDAsXG5cdFx0Q1NTVHJhbnNsYXRlOiAyLFxuXHRcdENTU1JvdGF0ZTogMSxcblx0XHRDU1NTY2FsZTogMixcblx0XHRDU1NNYXRyaXhDb21wb25lbnQ6IDEsXG5cdFx0Q1NTSW1hZ2VWYWx1ZTogMCxcblx0XHRDU1NDb2xvclZhbHVlOiAwLFxuXHRcdENTU01hdGhWYWx1ZTogMCxcblx0XHRDU1NUcmFuc2Zvcm1Db21wb25lbnQ6IDAsXG5cdFx0Q1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZTogMSxcblx0XHRDU1NSR0I6IDMsXG5cdFx0Q1NTSFNMOiAzLFxuXHRcdENTU0hXQjogMyxcblx0XHRDU1NMYWI6IDMsXG5cdFx0Q1NTTENIOiAzLFxuXHRcdENTU09LTGFiOiAzLFxuXHRcdENTU09LTENIOiAzLFxuXHRcdENTU0NvbG9yOiAyXG5cdH07XG5cdGNvbnN0IGNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzID0gKGNscykgPT4ge1xuXHRcdGNvbnN0IHBhcmVudCA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihjbHMpO1xuXHRcdGlmICghcGFyZW50IHx8IHBhcmVudCA9PT0gRnVuY3Rpb24ucHJvdG90eXBlIHx8IHBhcmVudCA9PT0gT2JqZWN0LnByb3RvdHlwZSkgcmV0dXJuO1xuXHRcdGNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzKHBhcmVudCk7XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocGFyZW50KSkge1xuXHRcdFx0aWYgKGtleSA9PT0gXCJwcm90b3R5cGVcIiB8fCBrZXkgPT09IFwibmFtZVwiIHx8IGtleSA9PT0gXCJsZW5ndGhcIikgY29udGludWU7XG5cdFx0XHRpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChjbHMsIGtleSkpIHtcblx0XHRcdFx0Y29uc3QgZGVzYyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBrZXkpO1xuXHRcdFx0XHRpZiAoZGVzYykgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNscywga2V5LCBkZXNjKTtcblx0XHRcdH1cblx0XHR9XG5cdH07XG5cdGZvciAoY29uc3QgW25hbWUsIGNsc10gb2YgT2JqZWN0LmVudHJpZXMoY2xhc3NlcykpIHtcblx0XHR0cnkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGcsIG5hbWUsIHtcblx0XHRcdFx0dmFsdWU6IGNscyxcblx0XHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0ZW51bWVyYWJsZTogZmFsc2Vcblx0XHRcdH0pO1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdGdbbmFtZV0gPSBjbHM7XG5cdFx0fVxuXHRcdGlmIChjbHMgJiYgY2xzLm5hbWUgIT09IG5hbWUpIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjbHMsIFwibmFtZVwiLCB7XG5cdFx0XHR2YWx1ZTogbmFtZSxcblx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZVxuXHRcdH0pO1xuXHRcdGlmIChjbHMpIHtcblx0XHRcdGNvbnN0IGxlbiA9IGV4cGVjdGVkTGVuZ3Roc1tuYW1lXTtcblx0XHRcdGlmIChsZW4gIT09IHZvaWQgMCkgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNscywgXCJsZW5ndGhcIiwge1xuXHRcdFx0XHR2YWx1ZTogbGVuLFxuXHRcdFx0XHRjb25maWd1cmFibGU6IHRydWVcblx0XHRcdH0pO1xuXHRcdFx0Y29weVN0YXRpY01ldGhvZHNUb1N1YmNsYXNzZXMoY2xzKTtcblx0XHRcdG1ha2VTdGF0aWNNZW1iZXJzRW51bWVyYWJsZShjbHMpO1xuXHRcdFx0aWYgKGNscy5wcm90b3R5cGUpIHtcblx0XHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGNscy5wcm90b3R5cGUsIFN5bWJvbC50b1N0cmluZ1RhZywge1xuXHRcdFx0XHRcdHZhbHVlOiBuYW1lLFxuXHRcdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0XHR3cml0YWJsZTogZmFsc2UsXG5cdFx0XHRcdFx0ZW51bWVyYWJsZTogZmFsc2Vcblx0XHRcdFx0fSk7XG5cdFx0XHRcdG1ha2VQcm90b3R5cGVNZW1iZXJzRW51bWVyYWJsZShjbHMucHJvdG90eXBlKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0aWYgKCFnLkNTUykgZy5DU1MgPSB7fTtcblx0ZWxzZSB7XG5cdFx0bGV0IGV4dGVuc2libGUgPSB0cnVlO1xuXHRcdHRyeSB7XG5cdFx0XHRnLkNTUy5fX3Rlc3QgPSAxO1xuXHRcdFx0aWYgKGcuQ1NTLl9fdGVzdCAhPT0gMSkgZXh0ZW5zaWJsZSA9IGZhbHNlO1xuXHRcdFx0ZWxzZSBkZWxldGUgZy5DU1MuX190ZXN0O1xuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdGV4dGVuc2libGUgPSBmYWxzZTtcblx0XHR9XG5cdFx0aWYgKCFleHRlbnNpYmxlKSB7XG5cdFx0XHRjb25zdCBvcmlnaW5hbENTUyA9IGcuQ1NTO1xuXHRcdFx0Y29uc3QgbmV3Q1NTID0gT2JqZWN0LmNyZWF0ZShPYmplY3QucHJvdG90eXBlKTtcblx0XHRcdGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKG9yaWdpbmFsQ1NTKSkge1xuXHRcdFx0XHRjb25zdCBkZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvcmlnaW5hbENTUywga2V5KTtcblx0XHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5ld0NTUywga2V5LCBkZXNjKTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3Qgc3ltIG9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMob3JpZ2luYWxDU1MpKSB7XG5cdFx0XHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9yaWdpbmFsQ1NTLCBzeW0pO1xuXHRcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobmV3Q1NTLCBzeW0sIGRlc2MpO1xuXHRcdFx0fVxuXHRcdFx0Zy5DU1MgPSBuZXdDU1M7XG5cdFx0fVxuXHR9XG5cdGZvciAoY29uc3QgbmFtZSBvZiBPYmplY3Qua2V5cyhjc3NGYWN0b3JpZXMpKSBpZiAoIWcuQ1NTW25hbWVdKSBnLkNTU1tuYW1lXSA9IGNzc0ZhY3Rvcmllc1tuYW1lXTtcblx0aWYgKCFFbGVtZW50LnByb3RvdHlwZS5jb21wdXRlZFN0eWxlTWFwKSBFbGVtZW50LnByb3RvdHlwZS5jb21wdXRlZFN0eWxlTWFwID0gZnVuY3Rpb24gY29tcHV0ZWRTdHlsZU1hcCgpIHtcblx0XHRpZiAoISh0aGlzIGluc3RhbmNlb2YgRWxlbWVudCkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGFuIEVsZW1lbnRcIik7XG5cdFx0cmV0dXJuIG5ldyBTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkodGhpcywgd2luZG93LmdldENvbXB1dGVkU3R5bGUodGhpcyksIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHR9O1xuXHRjb25zdCBwYXRjaEF0dHJpYnV0ZVN0eWxlTWFwID0gKHByb3RvLCBicmFuZENoZWNrKSA9PiB7XG5cdFx0aWYgKHByb3RvKSBPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIFwiYXR0cmlidXRlU3R5bGVNYXBcIiwgT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcih7IGdldCBhdHRyaWJ1dGVTdHlsZU1hcCgpIHtcblx0XHRcdGNvbnN0IHNlbGYgPSB0aGlzO1xuXHRcdFx0aWYgKCFicmFuZENoZWNrKHNlbGYpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiVmFsdWUgb2YgJ3RoaXMnIGlzIG5vdCBvZiBjb3JyZWN0IHR5cGVcIik7XG5cdFx0XHRsZXQgbWFwID0gc2VsZi5fX2F0dHJpYnV0ZVN0eWxlTWFwO1xuXHRcdFx0aWYgKCFtYXApIHtcblx0XHRcdFx0bWFwID0gbmV3IFN0eWxlUHJvcGVydHlNYXAoc2VsZi5zdHlsZSwgLyogQF9fUFVSRV9fICovIFN5bWJvbC5mb3IoXCJjc3MtdHlwZWQtb20tcG9seWZpbGwtcHJpdmF0ZS10b2tlblwiKSk7XG5cdFx0XHRcdHNlbGYuX19hdHRyaWJ1dGVTdHlsZU1hcCA9IG1hcDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBtYXA7XG5cdFx0fSB9LCBcImF0dHJpYnV0ZVN0eWxlTWFwXCIpKTtcblx0fTtcblx0Y29uc3QgcGF0Y2hTdHlsZU1hcCA9IChwcm90bywgYnJhbmRDaGVjaykgPT4ge1xuXHRcdGlmIChwcm90bykgT2JqZWN0LmRlZmluZVByb3BlcnR5KHByb3RvLCBcInN0eWxlTWFwXCIsIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoeyBnZXQgc3R5bGVNYXAoKSB7XG5cdFx0XHRjb25zdCBzZWxmID0gdGhpcztcblx0XHRcdGlmICghYnJhbmRDaGVjayhzZWxmKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlZhbHVlIG9mICd0aGlzJyBpcyBub3Qgb2YgY29ycmVjdCB0eXBlXCIpO1xuXHRcdFx0bGV0IG1hcCA9IHNlbGYuX19zdHlsZU1hcDtcblx0XHRcdGlmICghbWFwKSB7XG5cdFx0XHRcdG1hcCA9IG5ldyBTdHlsZVByb3BlcnR5TWFwKHNlbGYuc3R5bGUsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRcdFx0XHRzZWxmLl9fc3R5bGVNYXAgPSBtYXA7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbWFwO1xuXHRcdH0gfSwgXCJzdHlsZU1hcFwiKSk7XG5cdH07XG5cdGlmICh0eXBlb2YgSFRNTEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHtcblx0XHRwYXRjaEF0dHJpYnV0ZVN0eWxlTWFwKEhUTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpO1xuXHRcdHBhdGNoU3R5bGVNYXAoSFRNTEVsZW1lbnQucHJvdG90eXBlLCAob2JqKSA9PiBvYmogaW5zdGFuY2VvZiBIVE1MRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBTVkdFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0cGF0Y2hBdHRyaWJ1dGVTdHlsZU1hcChTVkdFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgU1ZHRWxlbWVudCk7XG5cdFx0cGF0Y2hTdHlsZU1hcChTVkdFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgU1ZHRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBNYXRoTUxFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0cGF0Y2hBdHRyaWJ1dGVTdHlsZU1hcChNYXRoTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgTWF0aE1MRWxlbWVudCk7XG5cdFx0cGF0Y2hTdHlsZU1hcChNYXRoTUxFbGVtZW50LnByb3RvdHlwZSwgKG9iaikgPT4gb2JqIGluc3RhbmNlb2YgTWF0aE1MRWxlbWVudCk7XG5cdH1cblx0aWYgKHR5cGVvZiBDU1NTdHlsZVJ1bGUgIT09IFwidW5kZWZpbmVkXCIpIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShDU1NTdHlsZVJ1bGUucHJvdG90eXBlLCBcInN0eWxlTWFwXCIsIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoeyBnZXQgc3R5bGVNYXAoKSB7XG5cdFx0aWYgKCEodGhpcyBpbnN0YW5jZW9mIENTU1N0eWxlUnVsZSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJWYWx1ZSBvZiAndGhpcycgaXMgbm90IGEgQ1NTU3R5bGVSdWxlXCIpO1xuXHRcdGxldCBtYXAgPSB0aGlzLl9fc3R5bGVNYXA7XG5cdFx0aWYgKCFtYXApIHtcblx0XHRcdG1hcCA9IG5ldyBTdHlsZVByb3BlcnR5TWFwKHRoaXMuc3R5bGUsIC8qIEBfX1BVUkVfXyAqLyBTeW1ib2wuZm9yKFwiY3NzLXR5cGVkLW9tLXBvbHlmaWxsLXByaXZhdGUtdG9rZW5cIikpO1xuXHRcdFx0dGhpcy5fX3N0eWxlTWFwID0gbWFwO1xuXHRcdH1cblx0XHRyZXR1cm4gbWFwO1xuXHR9IH0sIFwic3R5bGVNYXBcIikpO1xuXHRjb25zdCBwYXRjaFZhbHVlSXRlcmFibGUgPSAocHJvdG8pID0+IHtcblx0XHRpZiAoIXByb3RvKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCBtZXRob2Qgb2YgW1xuXHRcdFx0XCJrZXlzXCIsXG5cdFx0XHRcInZhbHVlc1wiLFxuXHRcdFx0XCJlbnRyaWVzXCIsXG5cdFx0XHRcImZvckVhY2hcIlxuXHRcdF0pIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm90bywgbWV0aG9kLCB7XG5cdFx0XHR2YWx1ZTogQXJyYXkucHJvdG90eXBlW21ldGhvZF0sXG5cdFx0XHR3cml0YWJsZTogdHJ1ZSxcblx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdGVudW1lcmFibGU6IHRydWVcblx0XHR9KTtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sIFN5bWJvbC5pdGVyYXRvciwge1xuXHRcdFx0dmFsdWU6IEFycmF5LnByb3RvdHlwZVtTeW1ib2wuaXRlcmF0b3JdLFxuXHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRjb25maWd1cmFibGU6IHRydWUsXG5cdFx0XHRlbnVtZXJhYmxlOiBmYWxzZVxuXHRcdH0pO1xuXHR9O1xuXHRwYXRjaFZhbHVlSXRlcmFibGUoQ1NTVW5wYXJzZWRWYWx1ZS5wcm90b3R5cGUpO1xuXHRwYXRjaFZhbHVlSXRlcmFibGUoQ1NTTnVtZXJpY0FycmF5LnByb3RvdHlwZSk7XG5cdHBhdGNoVmFsdWVJdGVyYWJsZShDU1NUcmFuc2Zvcm1WYWx1ZS5wcm90b3R5cGUpO1xufVxuXG4vLyBzcmMvbWFwcy50c1xudmFyIHNoYXJlZCA9IChrZXksIGNyZWF0ZSkgPT4gZ2xvYmFsVGhpc1tTeW1ib2wuZm9yKGtleSldID8/PSBjcmVhdGUoKTtcbnZhciBibG9iVVJMTWFwID0gc2hhcmVkKFwiZG9tLnRzQGJsb2JVUkxNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGNhY2hlTWFwID0gc2hhcmVkKFwiZG9tLnRzQGNhY2hlTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGNhY2hlQ29udGVudE1hcCA9IHNoYXJlZChcImRvbS50c0BjYWNoZUNvbnRlbnRNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG52YXIgY2FjaGVCbG9iQ29udGVudE1hcCA9IHNoYXJlZChcImRvbS50c0BjYWNoZUJsb2JDb250ZW50TWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkU2VsZWN0b3JNYXAgPSBzaGFyZWQoXCJkb20udHNAYWRvcHRlZFNlbGVjdG9yTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGFkb3B0ZWRTaGFkb3dTZWxlY3Rvck1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkU2hhZG93U2VsZWN0b3JNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGFkb3B0ZWRMYXllck1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkTGF5ZXJNYXBcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG52YXIgYWRvcHRlZFNoYWRvd0xheWVyTWFwID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRTaGFkb3dMYXllck1hcFwiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKSk7XG52YXIgYWRvcHRlZE1hcCA9IHNoYXJlZChcImRvbS50c0BhZG9wdGVkTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIGFkb3B0ZWRCbG9iTWFwID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRCbG9iTWFwXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkQXBwbGllZFRleHQgPSBzaGFyZWQoXCJkb20udHNAYWRvcHRlZEFwcGxpZWRUZXh0XCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkRmlsbGVkID0gc2hhcmVkKFwiZG9tLnRzQGFkb3B0ZWRGaWxsZWRcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCkpO1xudmFyIGxheWVyQ291bnRlciA9IHNoYXJlZChcImRvbS50c0BsYXllckNvdW50ZXJcIiwgKCkgPT4gMCk7XG52YXIgc3R5bGVUcmVlSG9va3MgPSBzaGFyZWQoXCJkb20udHNAc3R5bGVUcmVlSG9va3NcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgc3R5bGVUcmVlT2JzZXJ2ZWQgPSBzaGFyZWQoXCJkb20udHNAc3R5bGVUcmVlT2JzZXJ2ZWRcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCkpO1xudmFyIHN0eWxlVHJlZVJvb3RzID0gc2hhcmVkKFwiZG9tLnRzQHN0eWxlVHJlZVJvb3RzXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xudmFyIGJha2VkU3R5bGVzID0gc2hhcmVkKFwic3R5bGUtbGliQGJha2VkU3R5bGVcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGJha2VkTGl2ZSA9IHNoYXJlZChcInN0eWxlLWxpYkBiYWtlZExpdmVcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgYmFrZWRDYWNoZSA9IHNoYXJlZChcInN0eWxlLWxpYkBiYWtlZENhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIHJlYmFrZUJhdGNoID0gc2hhcmVkKFwic3R5bGUtbGliQHJlYmFrZUJhdGNoXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xudmFyIGJha2VkRm9sbG93ZXJzID0gc2hhcmVkKFwic3R5bGUtbGliQGJha2VkRm9sbG93ZXJzXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBhZG9wdGVkU3R5bGVTaGVldHNDYWNoZSA9IHNoYXJlZChcImx1ci5lQGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBzdHlsZUNhY2hlID0gc2hhcmVkKFwibHVyLmVAc3R5bGVDYWNoZVwiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcbnZhciBzdHlsZUVsZW1lbnRDYWNoZSA9IHNoYXJlZChcImx1ci5lQHN0eWxlRWxlbWVudENhY2hlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBzdHlsZUZsdXNoUGVuZGluZyA9IHNoYXJlZChcInN0eWxlLWxpYkBzdHlsZUZsdXNoUGVuZGluZ1wiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSk7XG52YXIgcmVnaXN0ZXJlZFByb3BlcnRpZXMgPSBzaGFyZWQoXCJzdHlsZS1saWJAcmVnaXN0ZXJlZFByb3BlcnRpZXNcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSk7XG52YXIgYW5pbUtleWZyYW1lUmVmcyA9IHNoYXJlZChcInN0eWxlLnRzQGFuaW1LZXlmcmFtZVJlZnNcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cbi8vIHNyYy9jb25zdGFudHMudHNcbnZhciBDU1NfRElNRU5TSU9OX1VOSVRTX0xJU1QgPSBbXG5cdFwiJVwiLFxuXHRcInB4XCIsXG5cdFwiY21cIixcblx0XCJtbVwiLFxuXHRcInFcIixcblx0XCJpblwiLFxuXHRcInBjXCIsXG5cdFwicHRcIixcblx0XCJlbVwiLFxuXHRcImV4XCIsXG5cdFwiY2hcIixcblx0XCJjYXBcIixcblx0XCJpY1wiLFxuXHRcImxoXCIsXG5cdFwicmVtXCIsXG5cdFwicmV4XCIsXG5cdFwicmNoXCIsXG5cdFwicmNhcFwiLFxuXHRcInJpY1wiLFxuXHRcInJsaFwiLFxuXHRcInZ3XCIsXG5cdFwidmhcIixcblx0XCJ2aVwiLFxuXHRcInZiXCIsXG5cdFwidm1pblwiLFxuXHRcInZtYXhcIixcblx0XCJzdndcIixcblx0XCJzdmhcIixcblx0XCJzdmlcIixcblx0XCJzdmJcIixcblx0XCJzdm1pblwiLFxuXHRcInN2bWF4XCIsXG5cdFwibHZ3XCIsXG5cdFwibHZoXCIsXG5cdFwibHZpXCIsXG5cdFwibHZiXCIsXG5cdFwibHZtaW5cIixcblx0XCJsdm1heFwiLFxuXHRcImR2d1wiLFxuXHRcImR2aFwiLFxuXHRcImR2aVwiLFxuXHRcImR2YlwiLFxuXHRcImR2bWluXCIsXG5cdFwiZHZtYXhcIixcblx0XCJjcXdcIixcblx0XCJjcWhcIixcblx0XCJjcWlcIixcblx0XCJjcWJcIixcblx0XCJjcW1pblwiLFxuXHRcImNxbWF4XCIsXG5cdFwiZGVnXCIsXG5cdFwiZ3JhZFwiLFxuXHRcInJhZFwiLFxuXHRcInR1cm5cIixcblx0XCJzXCIsXG5cdFwibXNcIixcblx0XCJoelwiLFxuXHRcImtoelwiLFxuXHRcImRwaVwiLFxuXHRcImRwY21cIixcblx0XCJkcHB4XCIsXG5cdFwieFwiLFxuXHRcImZyXCJcbl07XG52YXIgQ1NTX0RJTUVOU0lPTl9VTklUUyA9IG5ldyBTZXQoQ1NTX0RJTUVOU0lPTl9VTklUU19MSVNUKTtcbnZhciBDU1NfVU5JVF9GQUNUT1JZX0FMSUFTRVMgPSB7XG5cdFwiJVwiOiBcInBlcmNlbnRcIixcblx0cTogXCJRXCIsXG5cdGh6OiBcIkh6XCIsXG5cdGtoejogXCJrSHpcIixcblx0ZnI6IFwiZmxleFwiXG59O1xudmFyIENTU19VTklUX1RPS0VOX1JFID0gL14oJXxbYS16QS1aXSspLztcbnZhciBDU1NfQ09MT1JfUFJPUEVSVElFUyA9IFtcblx0XCJjb2xvclwiLFxuXHRcImJhY2tncm91bmQtY29sb3JcIixcblx0XCJib3JkZXItY29sb3JcIixcblx0XCJib3JkZXItdG9wLWNvbG9yXCIsXG5cdFwiYm9yZGVyLXJpZ2h0LWNvbG9yXCIsXG5cdFwiYm9yZGVyLWJvdHRvbS1jb2xvclwiLFxuXHRcImJvcmRlci1sZWZ0LWNvbG9yXCIsXG5cdFwib3V0bGluZS1jb2xvclwiLFxuXHRcImFjY2VudC1jb2xvclwiLFxuXHRcImNhcmV0LWNvbG9yXCIsXG5cdFwidGV4dC1kZWNvcmF0aW9uLWNvbG9yXCIsXG5cdFwiY29sdW1uLXJ1bGUtY29sb3JcIixcblx0XCJmaWxsXCIsXG5cdFwic3Ryb2tlXCIsXG5cdFwiZmxvb2QtY29sb3JcIixcblx0XCJsaWdodGluZy1jb2xvclwiLFxuXHRcInN0b3AtY29sb3JcIlxuXTtcbnZhciBDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTID0gW1xuXHRcImZvbnQtZmFtaWx5XCIsXG5cdFwiZm9udC1zaXplXCIsXG5cdFwiZm9udC13ZWlnaHRcIixcblx0XCJmb250LXN0eWxlXCIsXG5cdFwiZm9udC1zdHJldGNoXCIsXG5cdFwibGluZS1oZWlnaHRcIixcblx0XCJsZXR0ZXItc3BhY2luZ1wiLFxuXHRcIndvcmQtc3BhY2luZ1wiXG5dO1xudmFyIENTU19NT1RJT05fUFJPUEVSVElFUyA9IFtcblx0XCJ0cmFuc2l0aW9uLWR1cmF0aW9uXCIsXG5cdFwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cIixcblx0XCJhbmltYXRpb24tZHVyYXRpb25cIixcblx0XCJhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uXCJcbl07XG52YXIgU1RZTEVfVEhFTUVfQVRUUlMgPSBbXG5cdFwiZGF0YS10aGVtZVwiLFxuXHRcImRhdGEtZXhwbG9yZXItY29sb3Itc2NoZW1lXCIsXG5cdFwiZGF0YS1jb2xvci1zY2hlbWVcIixcblx0XCJ0aGVtZVwiLFxuXHRcImNvbG9yLXNjaGVtZVwiXG5dO1xudmFyIFNUWUxFX1RIRU1FX09CU0VSVkVfQVRUUlMgPSBbXG5cdC4uLlNUWUxFX1RIRU1FX0FUVFJTLFxuXHRcInN0eWxlXCIsXG5cdFwiY2xhc3NcIlxuXTtcbnZhciBCQUtFX0NBVEVHT1JJRVMgPSBbXG5cdFwidG9rZW5zXCIsXG5cdFwiY29sb3JzXCIsXG5cdFwidHlwb2dyYXBoeVwiLFxuXHRcIm1vdGlvblwiXG5dO1xudmFyIFZFRUxBX0NBU0NBREVfTEFZRVJTID0gW1xuXHRcInRva2Vuc1wiLFxuXHRcImJhc2VcIixcblx0XCJsYXlvdXRcIixcblx0XCJjb21wb25lbnRzXCIsXG5cdFwidXRpbGl0aWVzXCIsXG5cdFwidGhlbWVcIixcblx0XCJvdmVycmlkZXNcIixcblx0XCJwcmludFwiXG5dO1xudmFyIFVYX0hPU1RfTEFZRVJTID0gW1widXgtcHJlbG9hZFwiLCBcInV4LWxheWVyXCJdO1xudmFyIFZJRVdFUl9SVU5USU1FX0xBWUVSUyA9IFtcblx0XCJycy1tZC1iYXNlXCIsXG5cdFwicnMtbWQtc3lzdGVtXCIsXG5cdFwicnMtbWQtbW9kdWxlc1wiLFxuXHRcInJzLW1kLXVzZXJcIixcblx0XCJycy1tZC1wcmludFwiLFxuXHRcInJzLW1kLXVzZXItcHJpbnRcIlxuXTtcbnZhciBWSUVXRVJfQ1NTX0xBWUVSX09SREVSID0gVklFV0VSX1JVTlRJTUVfTEFZRVJTO1xudmFyIExBWUVSX05BTUUgPSAvXlthLXpBLVowLTlfLi1dKyQvO1xudmFyIExBWUVSX09QRU4gPSAvXkBsYXllclxccysoW2EtekEtWjAtOV8uLV0rKVxccypcXHsvO1xudmFyIE9XTkVSID0gXCJET01cIjtcbnZhciBIT1NUX0NTU19GQUxMQkFDSyA9IFwiZGF0YS1nbGl0LWhvc3QtY3NzXCI7XG52YXIgQkFLRV9MQVlFUiA9IFwidXgtYmFrZWRcIjtcbnZhciBERUZBVUxUX0NBVEVHT1JJRVMgPSBbXCJjb2xvcnNcIiwgXCJ0b2tlbnNcIl07XG52YXIgREVGQVVMVF9DQUNIRV9NUyA9IDNlNDtcbnZhciBCQUtFX1NDUkVFTl9NRURJQSA9IFwic2NyZWVuXCI7XG52YXIgQkFLRV9TQ1JFRU5fQ0hST01FID0gW1xuXHRcInVpLXdpbmRvdy1mcmFtZVwiLFxuXHRcInVpLW1vZGFsXCIsXG5cdFwiYXBwLWJveFwiLFxuXHRcIi51aS1tb2RhbC1kaWFsb2dcIixcblx0XCIudWktbW9kYWwtcGFuZWxcIlxuXTtcbnZhciBCQUtFX1NDUkVFTl9BTFNPX0VYUExPUkVSID0gW1xuXHRcIi5yb3cuYzItc3VyZmFjZVwiLFxuXHRcIi5yb3cuYzItc3VyZmFjZVtkYXRhLWtpbmQ9ZGlyZWN0b3J5XVwiLFxuXHRcIi5yb3cuYzItc3VyZmFjZVtkYXRhLWtpbmQ9ZmlsZV1cIixcblx0XCIucm93LmMyLXN1cmZhY2UgLmMubmFtZVwiLFxuXHRcIi5mbS1ncmlkLWhlYWRlclwiXG5dO1xudmFyIEJBS0VfU0NSRUVOX0FMU09fU0VUVElOR1MgPSBbXG5cdFwiLmZpZWxkXCIsXG5cdFwiLmZvcm0taW5wdXRcIixcblx0XCIuZm9ybS1zZWxlY3RcIixcblx0XCIuZmllbGQtY29udHJvbFwiXG5dO1xudmFyIEJBS0VfU0NSRUVOX0FMU08gPSBbLi4uQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiwgLi4uQkFLRV9TQ1JFRU5fQUxTT19TRVRUSU5HU107XG52YXIgQU5JTUFUQUJMRV9CUkFORCA9IFN5bWJvbC5mb3IoXCJmZXN0LmFuaW1hdGFibGVcIik7XG52YXIgQU5JTV9MQVlFUiA9IFwidXgtYW5pbVwiO1xudmFyIEFOSU1fVFJJR0dFUl9OQU1FID0gXCItLWZlc3QtdFwiO1xudmFyIGhhc1R5cGVkT00gPSB0eXBlb2YgQ1NTU3R5bGVWYWx1ZSAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgQ1NTVW5pdFZhbHVlICE9PSBcInVuZGVmaW5lZFwiO1xuXG4vLyBzcmMvdXRpbHMudHNcbnZhciBjc3NVbml0RmFjdG9yeU5hbWUgPSAodW5pdCkgPT4gQ1NTX1VOSVRfRkFDVE9SWV9BTElBU0VTW3VuaXQudG9Mb3dlckNhc2UoKV0gPz8gdW5pdC50b0xvd2VyQ2FzZSgpO1xudmFyIGNzc1VuaXRDb25zdHJ1Y3Rvck5hbWUgPSAodW5pdCkgPT4gdW5pdC50b0xvd2VyQ2FzZSgpID09PSBcIiVcIiA/IFwicGVyY2VudFwiIDogdW5pdC50b0xvd2VyQ2FzZSgpO1xudmFyIGlzQ3NzTGF5ZXJOYW1lID0gKG5hbWUpID0+IExBWUVSX05BTUUudGVzdChuYW1lKTtcbnZhciBjc3NFbXB0eUxheWVyUnVsZSA9IChsYXllck5hbWUpID0+IGBAbGF5ZXIgJHtsYXllck5hbWV9IHt9YDtcbnZhciBzdHJpcENzc1ByZWFtYmxlID0gKGNzcykgPT4ge1xuXHRsZXQgb3V0ID0gU3RyaW5nKGNzcyB8fCBcIlwiKS50cmltKCk7XG5cdG91dCA9IG91dC5yZXBsYWNlKC9eKEBjaGFyc2V0XFxzK1teO10rO1xccyopKy9pLCBcIlwiKTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcblx0XHRjb25zdCBuZXh0ID0gb3V0LnJlcGxhY2UoL15cXC9cXCpbXFxzXFxTXSo/XFwqXFwvXFxzKi8sIFwiXCIpO1xuXHRcdGlmIChuZXh0ID09PSBvdXQpIGJyZWFrO1xuXHRcdG91dCA9IG5leHQudHJpbSgpO1xuXHR9XG5cdHJldHVybiBvdXQ7XG59O1xudmFyIGlzTGF5ZXJCbG9ja1J1bGUgPSAocnVsZSkgPT4gdHlwZW9mIENTU0xheWVyQmxvY2tSdWxlICE9PSBcInVuZGVmaW5lZFwiICYmIHJ1bGUgaW5zdGFuY2VvZiBDU1NMYXllckJsb2NrUnVsZTtcbnZhciBzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0ID0gKCkgPT4gdHlwZW9mIGdsb2JhbFRoaXMgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIGdsb2JhbFRoaXMuQ1NTU3R5bGVTaGVldCA9PT0gXCJmdW5jdGlvblwiO1xudmFyIGNzc1RleHRSZXF1aXJlc0lubGluZVN0eWxlRWxlbWVudCA9IChjc3MpID0+IHR5cGVvZiBjc3MgPT09IFwic3RyaW5nXCIgJiYgL0BpbXBvcnRcXGIvaS50ZXN0KGNzcyk7XG52YXIgcHJvbWlzZU9yRGlyZWN0ID0gKHByb21pc2UsIGNiKSA9PiB7XG5cdGlmICh0eXBlb2YgcHJvbWlzZT8udGhlbiA9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBwcm9taXNlPy50aGVuPy4oY2IpO1xuXHRyZXR1cm4gY2IocHJvbWlzZSk7XG59O1xudmFyIGlzU2hhZG93Um9vdCA9ICh2YWx1ZSkgPT4gdHlwZW9mIFNoYWRvd1Jvb3QgIT09IFwidW5kZWZpbmVkXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBTaGFkb3dSb290O1xudmFyIGlzRG9jdW1lbnQgPSAodmFsdWUpID0+IHR5cGVvZiBEb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB2YWx1ZSBpbnN0YW5jZW9mIERvY3VtZW50O1xudmFyIGlzQ3NzRWxlbWVudCA9ICh2YWx1ZSkgPT4gdHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBFbGVtZW50O1xudmFyIGVzY2FwZUNTU0lkZW50aWZpZXIgPSAodmFsdWUpID0+IHtcblx0aWYgKHR5cGVvZiBDU1MgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIENTUy5lc2NhcGUgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIENTUy5lc2NhcGUodmFsdWUpO1xuXHRyZXR1cm4gQXJyYXkuZnJvbSh2YWx1ZSkubWFwKChjaGFyKSA9PiBgXFxcXCR7Y2hhci5jb2RlUG9pbnRBdCgwKS50b1N0cmluZygxNil9IGApLmpvaW4oXCJcIik7XG59O1xudmFyIHN0eWxlSWRDb3VudGVyID0gMDtcbnZhciBjcmVhdGVTdHlsZUlkID0gKCkgPT4ge1xuXHRpZiAodHlwZW9mIGNyeXB0byAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgY3J5cHRvLnJhbmRvbVVVSUQgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGNyeXB0by5yYW5kb21VVUlEKCk7XG5cdHJldHVybiBgdXgtJHtEYXRlLm5vdygpLnRvU3RyaW5nKDM2KX0tJHsoKytzdHlsZUlkQ291bnRlcikudG9TdHJpbmcoMzYpfWA7XG59O1xudmFyIHVybENhblBhcnNlID0gKHZhbHVlKSA9PiB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHR5cGVvZiBVUkwgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIFVSTC5jYW5QYXJzZSA9PT0gXCJmdW5jdGlvblwiICYmIFVSTC5jYW5QYXJzZSh2YWx1ZSk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBoYXNoID0gYXN5bmMgKHN0cmluZykgPT4ge1xuXHRjb25zdCBoYXNoQnVmZmVyID0gYXdhaXQgY3J5cHRvPy5zdWJ0bGU/LmRpZ2VzdChcIlNIQS0yNTZcIiwgdHlwZW9mIHN0cmluZyA9PSBcInN0cmluZ1wiID8gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKHN0cmluZykgOiBzdHJpbmcgaW5zdGFuY2VvZiBBcnJheUJ1ZmZlciA/IHN0cmluZyA6IGF3YWl0IHN0cmluZz8uYXJyYXlCdWZmZXI/LigpKTtcblx0cmV0dXJuIFwic2hhMjU2LVwiICsgYnRvYShTdHJpbmcuZnJvbUNoYXJDb2RlLmFwcGx5KG51bGwsIG5ldyBVaW50OEFycmF5KGhhc2hCdWZmZXIpKSk7XG59O1xudmFyIHBhcnNlTGVuZ3RoID0gKHZhbHVlLCBzaXplKSA9PiB7XG5cdGlmICh2YWx1ZS5lbmRzV2l0aChcIiVcIikpIHJldHVybiBwYXJzZUZsb2F0KHZhbHVlKSAvIDEwMCAqIHNpemUoKTtcblx0cmV0dXJuIHBhcnNlRmxvYXQodmFsdWUpO1xufTtcbnZhciBwYXJzZU9yaWdpbiA9IChvcmlnaW4sIGVsZW1lbnQpID0+IHtcblx0Y29uc3QgdmFsdWVzID0gb3JpZ2luLnNwbGl0KFwiIFwiKTtcblx0cmV0dXJuIG5ldyBET01Qb2ludChwYXJzZUxlbmd0aCh2YWx1ZXNbMF0sICgpID0+IGVsZW1lbnQuY2xpZW50V2lkdGgpLCBwYXJzZUxlbmd0aCh2YWx1ZXNbMV0sICgpID0+IGVsZW1lbnQuY2xpZW50SGVpZ2h0KSk7XG59O1xudmFyIHBhcnNlVGltZSA9ICh2LCBmYWxsYmFjayA9IDApID0+IHtcblx0aWYgKHR5cGVvZiB2ID09PSBcIm51bWJlclwiKSByZXR1cm4gdjtcblx0aWYgKCF2KSByZXR1cm4gZmFsbGJhY2s7XG5cdGNvbnN0IHQgPSBTdHJpbmcodikudHJpbSgpO1xuXHRpZiAodC5lbmRzV2l0aChcIm1zXCIpKSByZXR1cm4gcGFyc2VGbG9hdCh0KTtcblx0aWYgKHQuZW5kc1dpdGgoXCJzXCIpKSByZXR1cm4gcGFyc2VGbG9hdCh0KSAqIDFlMztcblx0cmV0dXJuIHBhcnNlRmxvYXQodCkgfHwgZmFsbGJhY2s7XG59O1xudmFyIG5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50ID0gKGNvdW50KSA9PiB7XG5cdGlmIChjb3VudCA9PT0gdm9pZCAwKSByZXR1cm4gMTtcblx0aWYgKGNvdW50ID09PSAtMSB8fCBjb3VudCA9PT0gSW5maW5pdHkpIHJldHVybiBJbmZpbml0eTtcblx0cmV0dXJuIE1hdGgubWF4KDEsIE1hdGguZmxvb3IoY291bnQpKTtcbn07XG52YXIgbm9ybWFsaXplSXRlcmF0aW9ucyA9IChuKSA9PiBuID09PSAtMSB8fCBuID09PSBJbmZpbml0eSA/IEluZmluaXR5IDogTWF0aC5tYXgoMSwgbiA/PyAxKTtcbnZhciBpc1Njcm9sbERyaXZlbiA9ICh0KSA9PiB0ICE9IG51bGwgJiYgdHlwZW9mIHQgPT09IFwib2JqZWN0XCIgJiYgdC5raW5kID09PSBcInNjcm9sbFwiO1xudmFyIGlzVmlld0RyaXZlbiA9ICh0KSA9PiB0ICE9IG51bGwgJiYgdHlwZW9mIHQgPT09IFwib2JqZWN0XCIgJiYgdC5raW5kID09PSBcInZpZXdcIjtcbnZhciBpc1N0eWxlSG9zdCA9IChub2RlKSA9PiB7XG5cdGlmICghbm9kZSB8fCBub2RlLm5vZGVUeXBlICE9PSAxKSByZXR1cm4gZmFsc2U7XG5cdGlmIChTdHJpbmcobm9kZS5sb2NhbE5hbWUgfHwgXCJcIikuaW5jbHVkZXMoXCItXCIpKSByZXR1cm4gdHJ1ZTtcblx0aWYgKG5vZGUuc2hhZG93Um9vdCkgcmV0dXJuIHRydWU7XG5cdGlmIChub2RlLnN0eWxlcyAhPSBudWxsKSByZXR1cm4gdHJ1ZTtcblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciByZWFkU2hlZXRSdWxlQ291bnQgPSAoc2hlZXQpID0+IHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gc2hlZXQuY3NzUnVsZXMubGVuZ3RoO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxufTtcbnZhciBpc0Fkb3B0ZWRTaGVldEVtcHR5ID0gKHNoZWV0KSA9PiB7XG5cdGlmICghc2hlZXQpIHJldHVybiB0cnVlO1xuXHRjb25zdCBjb3VudCA9IHJlYWRTaGVldFJ1bGVDb3VudChzaGVldCk7XG5cdGlmIChjb3VudCA9PT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuXHRyZXR1cm4gY291bnQgPT09IDA7XG59O1xudmFyIGlzQ29sb3JUb2tlbiA9IChuYW1lKSA9PiBuYW1lID09PSBcIi0tYmFzZS1jb2xvclwiIHx8IG5hbWUuc3RhcnRzV2l0aChcIi0tY29sb3ItXCIpIHx8IG5hbWUuZW5kc1dpdGgoXCItY29sb3JcIikgfHwgbmFtZS5lbmRzV2l0aChcIi1mZ1wiKSB8fCBuYW1lLmVuZHNXaXRoKFwiLWJnXCIpO1xudmFyIGlzRWxlbWVudFZpc2libGUgPSAoZWwpID0+IHtcblx0aWYgKCFlbC5pc0Nvbm5lY3RlZCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAodHlwZW9mIGVsLmdldENsaWVudFJlY3RzICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiB0cnVlO1xuXHR0cnkge1xuXHRcdHJldHVybiBlbC5nZXRDbGllbnRSZWN0cygpLmxlbmd0aCA+IDA7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiB0cnVlO1xuXHR9XG59O1xudmFyIGlzU3R5bGVCaW5kaW5nID0gKHN0eWxlcykgPT4ge1xuXHRyZXR1cm4gQXJyYXkuaXNBcnJheShzdHlsZXMpICYmIHR5cGVvZiBzdHlsZXNbMF0gPT09IFwiZnVuY3Rpb25cIjtcbn07XG52YXIgaXNFZmZlY3RpdmVseUVtcHR5U3R5bGVUZXh0ID0gKGNzc1RleHQpID0+IHtcblx0Y29uc3Qgc291cmNlID0gdHlwZW9mIGNzc1RleHQgPT09IFwic3RyaW5nXCIgPyBjc3NUZXh0LnRyaW0oKSA6IFwiXCI7XG5cdGlmICghc291cmNlKSByZXR1cm4gdHJ1ZTtcblx0Zm9yIChjb25zdCBjaHVuayBvZiBzb3VyY2Uuc3BsaXQoXCI7XCIpKSB7XG5cdFx0Y29uc3QgZGVjbGFyYXRpb24gPSBjaHVuay50cmltKCk7XG5cdFx0aWYgKCFkZWNsYXJhdGlvbikgY29udGludWU7XG5cdFx0Y29uc3QgY29sb25JbmRleCA9IGRlY2xhcmF0aW9uLmluZGV4T2YoXCI6XCIpO1xuXHRcdGlmIChjb2xvbkluZGV4IDwgMCkgcmV0dXJuIGZhbHNlO1xuXHRcdGlmIChkZWNsYXJhdGlvbi5zbGljZShjb2xvbkluZGV4ICsgMSkudHJpbSgpLmxlbmd0aCA+IDApIHJldHVybiBmYWxzZTtcblx0fVxuXHRyZXR1cm4gdHJ1ZTtcbn07XG52YXIgcHJ1bmVFbXB0eVN0eWxlQXR0cmlidXRlID0gKGVsZW1lbnQpID0+IHtcblx0aWYgKGVsZW1lbnQgPT0gbnVsbCkgcmV0dXJuO1xuXHRjb25zdCByYXcgPSBlbGVtZW50LmdldEF0dHJpYnV0ZShcInN0eWxlXCIpO1xuXHRpZiAocmF3ID09IG51bGwpIHJldHVybjtcblx0aWYgKGlzRWZmZWN0aXZlbHlFbXB0eVN0eWxlVGV4dChyYXcpKSB7XG5cdFx0ZWxlbWVudC5zdHlsZS5jc3NUZXh0ID0gXCJcIjtcblx0XHRlbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShcInN0eWxlXCIpO1xuXHR9XG59O1xudmFyIGFwcGx5Tm9ybWFsaXplZElubGluZVN0eWxlID0gKGVsZW1lbnQsIGNzc1RleHQpID0+IHtcblx0aWYgKGlzRWZmZWN0aXZlbHlFbXB0eVN0eWxlVGV4dChjc3NUZXh0KSkge1xuXHRcdGVsZW1lbnQuc3R5bGUuY3NzVGV4dCA9IFwiXCI7XG5cdFx0ZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoXCJzdHlsZVwiKTtcblx0XHRyZXR1cm47XG5cdH1cblx0ZWxlbWVudC5zdHlsZS5jc3NUZXh0ID0gY3NzVGV4dDtcbn07XG52YXIgaXNOYXRpdmVDU1NTdHlsZVZhbHVlID0gKHZhbHVlKSA9PiB7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IHR5cGVvZiB2YWx1ZSAhPT0gXCJvYmplY3RcIikgcmV0dXJuIGZhbHNlO1xuXHR0cnkge1xuXHRcdGNvbnN0IENTU1N0eWxlVmFsdWVDdG9yID0gZ2xvYmFsVGhpcy5DU1NTdHlsZVZhbHVlO1xuXHRcdGlmICh0eXBlb2YgQ1NTU3R5bGVWYWx1ZUN0b3IgPT09IFwiZnVuY3Rpb25cIiAmJiB2YWx1ZSBpbnN0YW5jZW9mIENTU1N0eWxlVmFsdWVDdG9yKSByZXR1cm4gdHJ1ZTtcblx0XHRmb3IgKGxldCBwcm90b3R5cGUgPSB2YWx1ZTsgcHJvdG90eXBlOyBwcm90b3R5cGUgPSBPYmplY3QuZ2V0UHJvdG90eXBlT2YocHJvdG90eXBlKSkgaWYgKHByb3RvdHlwZT8uY29uc3RydWN0b3I/Lm5hbWUgPT09IFwiQ1NTU3R5bGVWYWx1ZVwiKSByZXR1cm4gdHJ1ZTtcblx0fSBjYXRjaCB7fVxuXHRyZXR1cm4gZmFsc2U7XG59O1xudmFyIGlzUmVhY3RpdmVTdHlsZVZhbHVlID0gKHZhbHVlKSA9PiB7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IHR5cGVvZiB2YWx1ZSAhPT0gXCJvYmplY3RcIiB8fCBpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsdWUpKSByZXR1cm4gZmFsc2U7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIFwidmFsdWVcIiBpbiB2YWx1ZTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG59O1xudmFyIGlzU3RhdGljU3R5bGVJbnRlcnBvbGF0aW9uID0gKHZhbHVlKSA9PiB7XG5cdHJldHVybiB2YWx1ZSA9PSBudWxsIHx8IHR5cGVvZiB2YWx1ZSAhPT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsdWUgIT09IFwiZnVuY3Rpb25cIjtcbn07XG52YXIgZXNjYXBlUmVnRXhwID0gKHZhbHVlKSA9PiB7XG5cdHJldHVybiB2YWx1ZS5yZXBsYWNlKC9bLiorP14ke30oKXxbXFxdXFxcXF0vZywgXCJcXFxcJCZcIik7XG59O1xudmFyIGNvbnRhaW5zTWFya2VyID0gKGNzc1ZhbHVlLCBtYXJrZXIpID0+IHtcblx0cmV0dXJuIG5ldyBSZWdFeHAoYHZhclxcXFwoXFxcXHMqJHtlc2NhcGVSZWdFeHAobWFya2VyKX1cXFxccypcXFxcKWApLnRlc3QoY3NzVmFsdWUpO1xufTtcbnZhciByZWFkQXR0YWNoZWRDU1NVbml0ID0gKHRleHQpID0+IHtcblx0Y29uc3QgbWF0Y2ggPSBDU1NfVU5JVF9UT0tFTl9SRS5leGVjKHRleHQpO1xuXHRpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcblx0Y29uc3QgYXV0aG9yZWQgPSBtYXRjaFswXTtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IGF1dGhvcmVkLnRvTG93ZXJDYXNlKCk7XG5cdGlmICghQ1NTX0RJTUVOU0lPTl9VTklUUy5oYXMobm9ybWFsaXplZCkpIHJldHVybiBudWxsO1xuXHRyZXR1cm4ge1xuXHRcdGF1dGhvcmVkLFxuXHRcdG5vcm1hbGl6ZWQsXG5cdFx0bGVuZ3RoOiBhdXRob3JlZC5sZW5ndGhcblx0fTtcbn07XG52YXIgZ2V0V2luZG93Q29uc3RydWN0b3IgPSAod2luLCBuYW1lKSA9PiB7XG5cdHJldHVybiB3aW4/LltuYW1lXSA/PyBnbG9iYWxUaGlzPy5bbmFtZV07XG59O1xudmFyIGNyZWF0ZVR5cGVkVW5pdFZhbHVlID0gKHdpbiwgdW5pdCwgdmFsdWUpID0+IHtcblx0Y29uc3QgQ1NTTmFtZXNwYWNlID0gd2luPy5DU1M7XG5cdGNvbnN0IGZhY3RvcnlOYW1lID0gY3NzVW5pdEZhY3RvcnlOYW1lKHVuaXQpO1xuXHRjb25zdCBmYWN0b3J5ID0gQ1NTTmFtZXNwYWNlPy5bZmFjdG9yeU5hbWVdO1xuXHRpZiAodHlwZW9mIGZhY3RvcnkgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGZhY3RvcnkuY2FsbChDU1NOYW1lc3BhY2UsIHZhbHVlKTtcblx0Y29uc3QgQ1NTVW5pdFZhbHVlQ3RvciA9IGdldFdpbmRvd0NvbnN0cnVjdG9yKHdpbiwgXCJDU1NVbml0VmFsdWVcIik7XG5cdGlmICh0eXBlb2YgQ1NTVW5pdFZhbHVlQ3RvciAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBUeXBlZCBPTSBkb2VzIG5vdCBzdXBwb3J0IENTUyB1bml0IFwiJHt1bml0fVwiYCk7XG5cdHJldHVybiBuZXcgQ1NTVW5pdFZhbHVlQ3Rvcih2YWx1ZSwgY3NzVW5pdENvbnN0cnVjdG9yTmFtZSh1bml0KSk7XG59O1xudmFyIGlzU3R5bGVWYWx1ZSA9ICh2YWwpID0+IGhhc1R5cGVkT00gJiYgdmFsIGluc3RhbmNlb2YgQ1NTU3R5bGVWYWx1ZTtcbnZhciBpc1VuaXRWYWx1ZSA9ICh2YWwpID0+IGhhc1R5cGVkT00gJiYgdmFsIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlO1xudmFyIHF1ZXJ5Rmlyc3REZWVwID0gKHJvb3QsIHNlbGVjdG9yKSA9PiB7XG5cdGlmICghcm9vdCB8fCAhc2VsZWN0b3IpIHJldHVybiBudWxsO1xuXHRjb25zdCB0cnlRdWVyeSA9IChzY29wZSkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBoaXQgPSBzY29wZS5xdWVyeVNlbGVjdG9yPy4oc2VsZWN0b3IpO1xuXHRcdFx0cmV0dXJuIGhpdCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ID8gaGl0IDogbnVsbDtcblx0XHR9IGNhdGNoIHtcblx0XHRcdHJldHVybiBudWxsO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgZGlyZWN0ID0gdHJ5UXVlcnkocm9vdCk7XG5cdGlmIChkaXJlY3QpIHJldHVybiBkaXJlY3Q7XG5cdGlmIChyb290IGluc3RhbmNlb2YgRWxlbWVudCAmJiByb290LnNoYWRvd1Jvb3QpIHtcblx0XHRjb25zdCBpbm5lciA9IHF1ZXJ5Rmlyc3REZWVwKHJvb3Quc2hhZG93Um9vdCwgc2VsZWN0b3IpO1xuXHRcdGlmIChpbm5lcikgcmV0dXJuIGlubmVyO1xuXHR9XG5cdGlmICh0eXBlb2Ygcm9vdC5xdWVyeVNlbGVjdG9yQWxsICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBudWxsO1xuXHRmb3IgKGNvbnN0IGVsIG9mIHJvb3QucXVlcnlTZWxlY3RvckFsbChcIipcIikpIHtcblx0XHRpZiAoIWVsLnNoYWRvd1Jvb3QpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGhpdCA9IHF1ZXJ5Rmlyc3REZWVwKGVsLnNoYWRvd1Jvb3QsIHNlbGVjdG9yKTtcblx0XHRpZiAoaGl0KSByZXR1cm4gaGl0O1xuXHR9XG5cdHJldHVybiBudWxsO1xufTtcblxuLy8gc3JjL2xheWVycy50c1xudmFyIGNzc0xheWVyT3JkZXIgPSAoLi4uZ3JvdXBzKSA9PiB7XG5cdGNvbnN0IHNlZW4gPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRjb25zdCBuYW1lcyA9IFtdO1xuXHRmb3IgKGNvbnN0IGdyb3VwIG9mIGdyb3Vwcykge1xuXHRcdGlmIChncm91cCA9PSBudWxsKSBjb250aW51ZTtcblx0XHRjb25zdCBsaXN0ID0gdHlwZW9mIGdyb3VwID09PSBcInN0cmluZ1wiID8gW2dyb3VwXSA6IGdyb3VwO1xuXHRcdGZvciAoY29uc3QgcmF3IG9mIGxpc3QpIHtcblx0XHRcdGNvbnN0IG5hbWUgPSBTdHJpbmcocmF3IHx8IFwiXCIpLnRyaW0oKTtcblx0XHRcdGlmICghbmFtZSB8fCBzZWVuLmhhcyhuYW1lKSkgY29udGludWU7XG5cdFx0XHRzZWVuLmFkZChuYW1lKTtcblx0XHRcdG5hbWVzLnB1c2gobmFtZSk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBuYW1lcy5sZW5ndGggPyBgQGxheWVyICR7bmFtZXMuam9pbihcIiwgXCIpfTtgIDogXCJcIjtcbn07XG52YXIgdmVlbGFDYXNjYWRlT3JkZXIgPSAoKSA9PiBjc3NMYXllck9yZGVyKFZFRUxBX0NBU0NBREVfTEFZRVJTKTtcbnZhciBtYWtlSG9zdExheWVyT3JkZXIgPSAoZXh0cmEpID0+IGNzc0xheWVyT3JkZXIoVVhfSE9TVF9MQVlFUlMsIGV4dHJhKTtcbnZhciBjc3NMYXllckJsb2NrID0gKGxheWVyTmFtZSwgY3NzVGV4dCkgPT4ge1xuXHRjb25zdCBib2R5ID0gKGNzc1RleHQgfHwgXCJcIikudHJpbSgpO1xuXHRpZiAoIWxheWVyTmFtZSB8fCAhYm9keSkgcmV0dXJuIFwiXCI7XG5cdHJldHVybiBgQGxheWVyICR7bGF5ZXJOYW1lfSB7XFxuJHtib2R5fVxcbn1gO1xufTtcbnZhciB3cmFwQ3NzTGF5ZXIgPSAoY3NzVGV4dCwgbGF5ZXJOYW1lKSA9PiBsYXllck5hbWUgPyBgQGxheWVyICR7bGF5ZXJOYW1lfSB7ICR7Y3NzVGV4dH0gfWAgOiBjc3NUZXh0O1xudmFyIG5vcm1hbGl6ZUNzc0ZvckxheWVyID0gKGxheWVyTmFtZSwgY3NzVGV4dCkgPT4ge1xuXHRjb25zdCB0cmltbWVkID0gKGNzc1RleHQgfHwgXCJcIikudHJpbSgpO1xuXHRpZiAoIXRyaW1tZWQpIHJldHVybiBcIlwiO1xuXHRpZiAoL15AbGF5ZXJcXGIvLnRlc3QodHJpbW1lZCkpIHJldHVybiB0cmltbWVkO1xuXHRyZXR1cm4gY3NzTGF5ZXJCbG9jayhsYXllck5hbWUsIHRyaW1tZWQpO1xufTtcbnZhciB1bndyYXBPdXRlckxheWVyQmxvY2sgPSAoY3NzLCBleHBlY3RlZE5hbWUpID0+IHtcblx0Y29uc3QgbWF0Y2ggPSBjc3MubWF0Y2goTEFZRVJfT1BFTik7XG5cdGlmICghbWF0Y2gpIHJldHVybiBudWxsO1xuXHRpZiAoZXhwZWN0ZWROYW1lICYmIG1hdGNoWzFdICE9PSBleHBlY3RlZE5hbWUpIHJldHVybiBudWxsO1xuXHRjb25zdCBvcGVuID0gbWF0Y2hbMF0ubGFzdEluZGV4T2YoXCJ7XCIpO1xuXHRsZXQgZGVwdGggPSAwO1xuXHRmb3IgKGxldCBpID0gb3BlbjsgaSA8IGNzcy5sZW5ndGg7IGkrKykge1xuXHRcdGNvbnN0IGNoID0gY3NzW2ldO1xuXHRcdGlmIChjaCA9PT0gXCJ7XCIpIGRlcHRoKys7XG5cdFx0ZWxzZSBpZiAoY2ggPT09IFwifVwiKSB7XG5cdFx0XHRkZXB0aC0tO1xuXHRcdFx0aWYgKGRlcHRoID09PSAwKSB7XG5cdFx0XHRcdGlmIChjc3Muc2xpY2UoaSArIDEpLnRyaW0oKSkgcmV0dXJuIG51bGw7XG5cdFx0XHRcdHJldHVybiBjc3Muc2xpY2Uob3BlbiArIDEsIGkpLnRyaW0oKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIG51bGw7XG59O1xudmFyIHVud3JhcENzc0xheWVyID0gKGNzc1RleHQsIGxheWVyTmFtZSkgPT4ge1xuXHRjb25zdCBzdHJpcHBlZCA9IHN0cmlwQ3NzUHJlYW1ibGUoY3NzVGV4dCk7XG5cdHJldHVybiB1bndyYXBPdXRlckxheWVyQmxvY2soc3RyaXBwZWQsIGxheWVyTmFtZSkgPz8gc3RyaXBwZWQ7XG59O1xudmFyIGNzc0ltcG9ydFdpdGhMYXllciA9ICh1cmwsIGxheWVyID0gXCJcIikgPT4gYEBpbXBvcnQgdXJsKFwiJHt1cmx9XCIpICR7bGF5ZXIgJiYgdHlwZW9mIGxheWVyID09PSBcInN0cmluZ1wiID8gYGxheWVyKCR7bGF5ZXJ9KWAgOiBcIlwifTtgO1xudmFyIFVYX1BSRUxPQURfSE9TVF9DU1MgPSBjc3NMYXllckJsb2NrKFwidXgtcHJlbG9hZFwiLCBcIjpob3N0IHsgYm94LXNpemluZzogYm9yZGVyLWJveDsgfVwiKTtcbnZhciBnZXRPckNyZWF0ZUxheWVyUnVsZSA9IChzaGVldCwgbGF5ZXJOYW1lKSA9PiB7XG5cdGlmICghc2hlZXQgfHwgIWxheWVyTmFtZSkgcmV0dXJuIHZvaWQgMDtcblx0Y29uc3QgcnVsZXMgPSBBcnJheS5mcm9tKHNoZWV0LmNzc1J1bGVzIHx8IFtdKTtcblx0Y29uc3QgZXhpc3RpbmcgPSBydWxlcy5maW5kKChydWxlKSA9PiBpc0xheWVyQmxvY2tSdWxlKHJ1bGUpICYmIHJ1bGUubmFtZSA9PT0gbGF5ZXJOYW1lKTtcblx0aWYgKGV4aXN0aW5nKSByZXR1cm4gZXhpc3Rpbmc7XG5cdHRyeSB7XG5cdFx0Y29uc3QgcnVsZUluZGV4ID0gc2hlZXQuaW5zZXJ0UnVsZShjc3NFbXB0eUxheWVyUnVsZShsYXllck5hbWUpLCBydWxlcy5sZW5ndGgpO1xuXHRcdGNvbnN0IGNyZWF0ZWQgPSBzaGVldC5jc3NSdWxlcz8uW3J1bGVJbmRleF07XG5cdFx0cmV0dXJuIGlzTGF5ZXJCbG9ja1J1bGUoY3JlYXRlZCkgPyBjcmVhdGVkIDogdm9pZCAwO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm47XG5cdH1cbn07XG5cbi8vIHNyYy9wcm9wZXJ0eS50c1xudmFyIHRva2VuaXplTnVtZXJpY0NTUyQxID0gKHNvdXJjZSkgPT4ge1xuXHRjb25zdCB0b2tlbnMgPSBbXTtcblx0bGV0IGN1cnNvciA9IDA7XG5cdHdoaWxlIChjdXJzb3IgPCBzb3VyY2UubGVuZ3RoKSB7XG5cdFx0Y29uc3QgcmVzdCA9IHNvdXJjZS5zbGljZShjdXJzb3IpO1xuXHRcdGNvbnN0IHdoaXRlc3BhY2UgPSAvXlxccysvLmV4ZWMocmVzdCk7XG5cdFx0aWYgKHdoaXRlc3BhY2UpIHtcblx0XHRcdGN1cnNvciArPSB3aGl0ZXNwYWNlWzBdLmxlbmd0aDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBudW1iZXIgPSAvXig/OlxcZCpcXC5cXGQrfFxcZCtcXC4/XFxkKikoPzpbZUVdWystXT9cXGQrKT8vLmV4ZWMocmVzdCk7XG5cdFx0aWYgKG51bWJlcikge1xuXHRcdFx0Y3Vyc29yICs9IG51bWJlclswXS5sZW5ndGg7XG5cdFx0XHRjb25zdCB1bml0TWF0Y2ggPSBDU1NfVU5JVF9UT0tFTl9SRS5leGVjKHNvdXJjZS5zbGljZShjdXJzb3IpKTtcblx0XHRcdGNvbnN0IHVuaXQgPSB1bml0TWF0Y2g/LlswXSA/PyBudWxsO1xuXHRcdFx0aWYgKHVuaXRNYXRjaCkgY3Vyc29yICs9IHVuaXRNYXRjaFswXS5sZW5ndGg7XG5cdFx0XHR0b2tlbnMucHVzaCh7XG5cdFx0XHRcdGtpbmQ6IFwibnVtYmVyXCIsXG5cdFx0XHRcdHZhbHVlOiBOdW1iZXIobnVtYmVyWzBdKSxcblx0XHRcdFx0dW5pdDogdW5pdCA9PSBudWxsID8gbnVsbCA6IHVuaXQudG9Mb3dlckNhc2UoKVxuXHRcdFx0fSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgaWRlbnRpZmllciA9IC9eW2EtekEtWl9dW2EtekEtWjAtOV8tXSovLmV4ZWMocmVzdCk7XG5cdFx0aWYgKGlkZW50aWZpZXIpIHtcblx0XHRcdHRva2Vucy5wdXNoKHtcblx0XHRcdFx0a2luZDogXCJpZGVudGlmaWVyXCIsXG5cdFx0XHRcdHZhbHVlOiBpZGVudGlmaWVyWzBdLnRvTG93ZXJDYXNlKClcblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yICs9IGlkZW50aWZpZXJbMF0ubGVuZ3RoO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGNvbnN0IHN5bWJvbCA9IHJlc3RbMF07XG5cdFx0aWYgKFtcblx0XHRcdFwiK1wiLFxuXHRcdFx0XCItXCIsXG5cdFx0XHRcIipcIixcblx0XHRcdFwiL1wiLFxuXHRcdFx0XCIoXCIsXG5cdFx0XHRcIilcIixcblx0XHRcdFwiLFwiXG5cdFx0XS5pbmNsdWRlcyhzeW1ib2wpKSB7XG5cdFx0XHR0b2tlbnMucHVzaCh7XG5cdFx0XHRcdGtpbmQ6IFwic3ltYm9sXCIsXG5cdFx0XHRcdHZhbHVlOiBzeW1ib2xcblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yKys7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0dGhyb3cgbmV3IFN5bnRheEVycm9yKGBVbnN1cHBvcnRlZCB0b2tlbiBuZWFyIFwiJHtyZXN0fVwiYCk7XG5cdH1cblx0cmV0dXJuIHRva2Vucztcbn07XG52YXIgTnVtZXJpY1R5cGVkT01QYXJzZXIkMSA9IGNsYXNzIHtcblx0dG9rZW5zO1xuXHR3aW47XG5cdGluZGV4ID0gMDtcblx0Y29uc3RydWN0b3IodG9rZW5zLCB3aW4pIHtcblx0XHR0aGlzLnRva2VucyA9IHRva2Vucztcblx0XHR0aGlzLndpbiA9IHdpbjtcblx0fVxuXHRwYXJzZSgpIHtcblx0XHRjb25zdCByb290ID0gdGhpcy5wYXJzZVN1bSgpO1xuXHRcdGlmICh0aGlzLmluZGV4ICE9PSB0aGlzLnRva2Vucy5sZW5ndGgpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgdHJhaWxpbmcgZXhwcmVzc2lvblwiKTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRjdXJyZW50KCkge1xuXHRcdHJldHVybiB0aGlzLnRva2Vuc1t0aGlzLmluZGV4XTtcblx0fVxuXHRjb25zdW1lKCkge1xuXHRcdGNvbnN0IHRva2VuID0gdGhpcy50b2tlbnNbdGhpcy5pbmRleF07XG5cdFx0aWYgKCF0b2tlbikgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgZXhwcmVzc2lvblwiKTtcblx0XHR0aGlzLmluZGV4Kys7XG5cdFx0cmV0dXJuIHRva2VuO1xuXHR9XG5cdGNvbnN1bWVTeW1ib2woc3ltYm9sKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLmNvbnN1bWUoKTtcblx0XHRpZiAodG9rZW4ua2luZCAhPT0gXCJzeW1ib2xcIiB8fCB0b2tlbi52YWx1ZSAhPT0gc3ltYm9sKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoYEV4cGVjdGVkIFwiJHtzeW1ib2x9XCJgKTtcblx0fVxuXHRtYXRjaGVzU3ltYm9sKHN5bWJvbCkge1xuXHRcdGNvbnN0IHRva2VuID0gdGhpcy5jdXJyZW50KCk7XG5cdFx0cmV0dXJuIHRva2VuPy5raW5kID09PSBcInN5bWJvbFwiICYmIHRva2VuLnZhbHVlID09PSBzeW1ib2w7XG5cdH1cblx0Y3JlYXRlTWF0aChuYW1lLCAuLi52YWx1ZXMpIHtcblx0XHRjb25zdCBDb25zdHJ1Y3RvciA9IGdldFdpbmRvd0NvbnN0cnVjdG9yKHRoaXMud2luLCBuYW1lKTtcblx0XHRpZiAodHlwZW9mIENvbnN0cnVjdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYCR7bmFtZX0gaXMgbm90IHN1cHBvcnRlZGApO1xuXHRcdHJldHVybiBuZXcgQ29uc3RydWN0b3IoLi4udmFsdWVzKTtcblx0fVxuXHRwYXJzZVN1bSgpIHtcblx0XHRsZXQgdmFsdWUgPSB0aGlzLnBhcnNlUHJvZHVjdCgpO1xuXHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIrXCIpIHx8IHRoaXMubWF0Y2hlc1N5bWJvbChcIi1cIikpIHtcblx0XHRcdGNvbnN0IG9wZXJhdG9yID0gdGhpcy5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCByaWdodCA9IHRoaXMucGFyc2VQcm9kdWN0KCk7XG5cdFx0XHRpZiAob3BlcmF0b3Iua2luZCAhPT0gXCJzeW1ib2xcIikgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiRXhwZWN0ZWQgc3VtIG9wZXJhdG9yXCIpO1xuXHRcdFx0aWYgKG9wZXJhdG9yLnZhbHVlID09PSBcIitcIikgdmFsdWUgPSB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoU3VtXCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFN1bVwiLCB2YWx1ZSwgdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCByaWdodCkpO1xuXHRcdH1cblx0XHRyZXR1cm4gdmFsdWU7XG5cdH1cblx0cGFyc2VQcm9kdWN0KCkge1xuXHRcdGxldCB2YWx1ZSA9IHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIqXCIpIHx8IHRoaXMubWF0Y2hlc1N5bWJvbChcIi9cIikpIHtcblx0XHRcdGNvbnN0IG9wZXJhdG9yID0gdGhpcy5jb25zdW1lKCk7XG5cdFx0XHRjb25zdCByaWdodCA9IHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdFx0aWYgKG9wZXJhdG9yLmtpbmQgIT09IFwic3ltYm9sXCIpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIHByb2R1Y3Qgb3BlcmF0b3JcIik7XG5cdFx0XHRpZiAob3BlcmF0b3IudmFsdWUgPT09IFwiKlwiKSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhQcm9kdWN0XCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFByb2R1Y3RcIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhJbnZlcnRcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlVW5hcnkoKSB7XG5cdFx0aWYgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikpIHtcblx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdH1cblx0XHRpZiAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCB0aGlzLnBhcnNlVW5hcnkoKSk7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnBhcnNlUHJpbWFyeSgpO1xuXHR9XG5cdHBhcnNlUHJpbWFyeSgpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcIm51bWJlclwiKSByZXR1cm4gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHRva2VuLnVuaXQgPz8gXCJudW1iZXJcIiwgdG9rZW4udmFsdWUpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcInN5bWJvbFwiICYmIHRva2VuLnZhbHVlID09PSBcIihcIikge1xuXHRcdFx0Y29uc3QgdmFsdWUgPSB0aGlzLnBhcnNlU3VtKCk7XG5cdFx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJpZGVudGlmaWVyXCIpIHJldHVybiB0aGlzLnBhcnNlRnVuY3Rpb24odG9rZW4udmFsdWUpO1xuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcIkV4cGVjdGVkIGEgbnVtZXJpYyB2YWx1ZVwiKTtcblx0fVxuXHRwYXJzZUZ1bmN0aW9uKG5hbWUpIHtcblx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIoXCIpO1xuXHRcdGlmIChuYW1lID09PSBcImNhbGNcIikge1xuXHRcdFx0Y29uc3QgdmFsdWUgPSB0aGlzLnBhcnNlU3VtKCk7XG5cdFx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0XHRjb25zdCB2YWx1ZXMgPSBbXTtcblx0XHRpZiAoIXRoaXMubWF0Y2hlc1N5bWJvbChcIilcIikpIHtcblx0XHRcdHZhbHVlcy5wdXNoKHRoaXMucGFyc2VTdW0oKSk7XG5cdFx0XHR3aGlsZSAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLFwiKSkge1xuXHRcdFx0XHR0aGlzLmNvbnN1bWUoKTtcblx0XHRcdFx0dmFsdWVzLnB1c2godGhpcy5wYXJzZVN1bSgpKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5jb25zdW1lU3ltYm9sKFwiKVwiKTtcblx0XHRpZiAobmFtZSA9PT0gXCJtaW5cIikge1xuXHRcdFx0aWYgKHZhbHVlcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIm1pbigpIHJlcXVpcmVzIGEgdmFsdWVcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE1pblwiLCAuLi52YWx1ZXMpO1xuXHRcdH1cblx0XHRpZiAobmFtZSA9PT0gXCJtYXhcIikge1xuXHRcdFx0aWYgKHZhbHVlcy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIm1heCgpIHJlcXVpcmVzIGEgdmFsdWVcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE1heFwiLCAuLi52YWx1ZXMpO1xuXHRcdH1cblx0XHRpZiAobmFtZSA9PT0gXCJjbGFtcFwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCAhPT0gMykgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwiY2xhbXAoKSByZXF1aXJlcyB0aHJlZSB2YWx1ZXNcIik7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aENsYW1wXCIsIHZhbHVlc1swXSwgdmFsdWVzWzFdLCB2YWx1ZXNbMl0pO1xuXHRcdH1cblx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoYFVuc3VwcG9ydGVkIGZ1bmN0aW9uIFwiJHtuYW1lfVwiYCk7XG5cdH1cbn07XG52YXIgcGFyc2VUb1R5cGVkT00gPSAoY3NzVmFsdWUsIHdpbikgPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IHRva2VucyA9IHRva2VuaXplTnVtZXJpY0NTUyQxKGNzc1ZhbHVlKTtcblx0XHRyZXR1cm4gbmV3IE51bWVyaWNUeXBlZE9NUGFyc2VyJDEodG9rZW5zLCB3aW4pLnBhcnNlKCk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIHNldFByb3BlcnR5SWZOb3RFcXVhbCA9IChzdHlsZVJlZiwga2ViYWIsIHZhbHVlLCBpbXBvcnRhbmNlID0gXCJcIikgPT4ge1xuXHRpZiAoIXN0eWxlUmVmIHx8ICFrZWJhYikgcmV0dXJuO1xuXHRpZiAodmFsdWUgPT0gbnVsbCkge1xuXHRcdGlmIChzdHlsZVJlZi5nZXRQcm9wZXJ0eVZhbHVlKGtlYmFiKSAhPT0gXCJcIikgc3R5bGVSZWYucmVtb3ZlUHJvcGVydHkoa2ViYWIpO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAoc3R5bGVSZWYuZ2V0UHJvcGVydHlWYWx1ZShrZWJhYikgIT09IHZhbHVlKSBzdHlsZVJlZi5zZXRQcm9wZXJ0eShrZWJhYiwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5VHlwZWQgPSAoZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdGlmICghZWxlbWVudCB8fCAhbmFtZSkgcmV0dXJuIGVsZW1lbnQ7XG5cdGNvbnN0IGtlYmFiID0gY2FtZWxUb0tlYmFiKG5hbWUpO1xuXHRjb25zdCBzdHlsZVJlZiA9IGVsZW1lbnQuc3R5bGU7XG5cdGNvbnN0IHN0eWxlTWFwUmVmID0gZWxlbWVudC5hdHRyaWJ1dGVTdHlsZU1hcCA/PyBlbGVtZW50LnN0eWxlTWFwO1xuXHRpZiAoIWhhc1R5cGVkT00gfHwgIXN0eWxlTWFwUmVmKSByZXR1cm4gc2V0U3R5bGVQcm9wZXJ0eUZhbGxiYWNrKGVsZW1lbnQsIG5hbWUsIHZhbHVlLCBpbXBvcnRhbmNlKTtcblx0Y29uc3Qgd2luID0gZWxlbWVudC5vd25lckRvY3VtZW50Py5kZWZhdWx0VmlldyA/PyBnbG9iYWxUaGlzO1xuXHRsZXQgdmFsID0gaGFzVmFsdWUodmFsdWUpICYmIGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSA/IHZhbHVlLnZhbHVlIDogdmFsdWU7XG5cdGlmICh2YWwgPT0gbnVsbCkge1xuXHRcdHN0eWxlTWFwUmVmLmRlbGV0ZT8uKGtlYmFiKTtcblx0XHRpZiAoc3R5bGVSZWYpIHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIG51bGwsIGltcG9ydGFuY2UpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkge1xuXHRcdGNvbnN0IG9sZCA9IHN0eWxlTWFwUmVmLmdldChrZWJhYik7XG5cdFx0aWYgKGlzVW5pdFZhbHVlKHZhbCkgJiYgaXNVbml0VmFsdWUob2xkKSkge1xuXHRcdFx0aWYgKG9sZC52YWx1ZSA9PT0gdmFsLnZhbHVlICYmIG9sZC51bml0ID09PSB2YWwudW5pdCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0fSBlbHNlIGlmIChvbGQgPT09IHZhbCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0c3R5bGVNYXBSZWYuc2V0KGtlYmFiLCB2YWwpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmICh0eXBlb2YgdmFsID09PSBcIm51bWJlclwiKSB7XG5cdFx0aWYgKENTUz8ubnVtYmVyICYmICFrZWJhYi5zdGFydHNXaXRoKFwiLS1cIikpIHtcblx0XHRcdGNvbnN0IG5ld1ZhbCA9IENTUy5udW1iZXIodmFsKTtcblx0XHRcdGNvbnN0IG9sZCA9IHN0eWxlTWFwUmVmLmdldChrZWJhYik7XG5cdFx0XHRpZiAoaXNVbml0VmFsdWUob2xkKSAmJiBvbGQudmFsdWUgPT09IG5ld1ZhbC52YWx1ZSAmJiBvbGQudW5pdCA9PT0gbmV3VmFsLnVuaXQpIHJldHVybiBlbGVtZW50O1xuXHRcdFx0c3R5bGVNYXBSZWYuc2V0KGtlYmFiLCBuZXdWYWwpO1xuXHRcdFx0cmV0dXJuIGVsZW1lbnQ7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRcdHJldHVybiBlbGVtZW50O1xuXHRcdH1cblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdGlmICgvXFxiKGNhbGN8bWlufG1heHxjbGFtcClcXHMqXFwoLy50ZXN0KHZhbCkpIHtcblx0XHRcdGNvbnN0IHBhcnNlZCA9IHBhcnNlVG9UeXBlZE9NKHZhbCwgd2luKTtcblx0XHRcdGlmIChwYXJzZWQpIHRyeSB7XG5cdFx0XHRcdHN0eWxlTWFwUmVmLnNldChrZWJhYiwgcGFyc2VkKTtcblx0XHRcdFx0cmV0dXJuIGVsZW1lbnQ7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0fVxuXHRcdGNvbnN0IG1heWJlTnVtID0gdHJ5U3RyaW5nQXNOdW1iZXIodmFsKTtcblx0XHRpZiAodHlwZW9mIG1heWJlTnVtID09PSBcIm51bWJlclwiICYmIENTUz8ubnVtYmVyICYmICFrZWJhYi5zdGFydHNXaXRoKFwiLS1cIikpIHtcblx0XHRcdGNvbnN0IG5ld1ZhbCA9IENTUy5udW1iZXIobWF5YmVOdW0pO1xuXHRcdFx0Y29uc3Qgb2xkID0gc3R5bGVNYXBSZWYuZ2V0KGtlYmFiKTtcblx0XHRcdGlmIChpc1VuaXRWYWx1ZShvbGQpICYmIG9sZC52YWx1ZSA9PT0gbmV3VmFsLnZhbHVlICYmIG9sZC51bml0ID09PSBuZXdWYWwudW5pdCkgcmV0dXJuIGVsZW1lbnQ7XG5cdFx0XHRzdHlsZU1hcFJlZi5zZXQoa2ViYWIsIG5ld1ZhbCk7XG5cdFx0XHRyZXR1cm4gZWxlbWVudDtcblx0XHR9XG5cdFx0c2V0UHJvcGVydHlJZk5vdEVxdWFsKHN0eWxlUmVmLCBrZWJhYiwgdmFsLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRzZXRQcm9wZXJ0eUlmTm90RXF1YWwoc3R5bGVSZWYsIGtlYmFiLCBTdHJpbmcodmFsKSwgaW1wb3J0YW5jZSk7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5RmFsbGJhY2sgPSAoZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdGlmICghZWxlbWVudCB8fCAhbmFtZSkgcmV0dXJuIGVsZW1lbnQ7XG5cdGNvbnN0IGtlYmFiID0gY2FtZWxUb0tlYmFiKG5hbWUpO1xuXHRjb25zdCBzdHlsZVJlZiA9IGVsZW1lbnQuc3R5bGU7XG5cdGlmICghc3R5bGVSZWYpIHJldHVybiBlbGVtZW50O1xuXHRsZXQgdmFsID0gaGFzVmFsdWUodmFsdWUpICYmIGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSA/IHZhbHVlLnZhbHVlIDogdmFsdWU7XG5cdGlmICh0eXBlb2YgdmFsID09PSBcInN0cmluZ1wiICYmICFpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkgdmFsID0gdHJ5U3RyaW5nQXNOdW1iZXIodmFsKSA/PyB2YWw7XG5cdGlmICh2YWwgPT0gbnVsbCkge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIG51bGwsIGltcG9ydGFuY2UpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9XG5cdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsKSkge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRpZiAodHlwZW9mIHZhbCA9PT0gXCJudW1iZXJcIikge1xuXHRcdHNldFByb3BlcnR5SWZOb3RFcXVhbChzdHlsZVJlZiwga2ViYWIsIFN0cmluZyh2YWwpLCBpbXBvcnRhbmNlKTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fVxuXHRzZXRQcm9wZXJ0eUlmTm90RXF1YWwoc3R5bGVSZWYsIGtlYmFiLCBTdHJpbmcodmFsKSwgaW1wb3J0YW5jZSk7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBzZXRTdHlsZVByb3BlcnR5ID0gKGVsZW1lbnQsIG5hbWUsIHZhbHVlLCBpbXBvcnRhbmNlID0gXCJcIikgPT4ge1xuXHRyZXR1cm4gaGFzVHlwZWRPTSA/IHNldFN0eWxlUHJvcGVydHlUeXBlZChlbGVtZW50LCBuYW1lLCB2YWx1ZSwgaW1wb3J0YW5jZSkgOiBzZXRTdHlsZVByb3BlcnR5RmFsbGJhY2soZWxlbWVudCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBoYW5kbGVTdHlsZUNoYW5nZSA9IChlbCwgcHJvcCwgdmFsKSA9PiB7XG5cdGNvbnN0IHN0eWxlUmVmID0gZWw/LnN0eWxlO1xuXHRpZiAoIXByb3AgfHwgdHlwZW9mIHByb3AgIT09IFwic3RyaW5nXCIgfHwgIWVsIHx8ICFzdHlsZVJlZikgcmV0dXJuIGVsO1xuXHQkYXZvaWRUcmlnZ2VyKHZhbCwgKCkgPT4ge1xuXHRcdGlmIChpc1ZhbCh2YWwpIHx8IGhhc1ZhbHVlKHZhbCkgfHwgaXNWYWx1ZVVuaXQodmFsKSkgc2V0U3R5bGVQcm9wZXJ0eShlbCwgcHJvcCwgdmFsKTtcblx0XHRlbHNlIGlmICh2YWwgPT0gbnVsbCkgZWwuc3R5bGUucmVtb3ZlUHJvcGVydHkoY2FtZWxUb0tlYmFiKHByb3ApKTtcblx0fSk7XG5cdHJldHVybiBlbDtcbn07XG5cbi8vIHNyYy9zaGVldHMudHNcbnZhciBzZXRTdHlsZUluUnVsZSA9IChzZWxlY3RvciwgbmFtZSwgdmFsdWUpID0+IHtcblx0cmV0dXJuIHNldFN0eWxlUHJvcGVydHkoZ2V0U3R5bGVSdWxlKHNlbGVjdG9yKSwgbmFtZSwgdmFsdWUpO1xufTtcbnZhciBzZXRTdHlsZVJ1bGUgPSAoc2VsZWN0b3IsIHNoZWV0KSA9PiB7XG5cdGNvbnN0IHJ1bGUgPSBnZXRTdHlsZVJ1bGUoc2VsZWN0b3IpO1xuXHRPYmplY3QuZW50cmllcyhzaGVldCkuZm9yRWFjaCgoW3Byb3BOYW1lLCBwcm9wVmFsdWVdKSA9PiBzZXRTdHlsZVByb3BlcnR5KHJ1bGUsIHByb3BOYW1lLCBwcm9wVmFsdWUpKTtcblx0cmV0dXJuIHJ1bGU7XG59O1xudmFyIGxvYWRTdHlsZVNoZWV0ID0gKGlubGluZSwgYmFzZSwgbGF5ZXIgPSBcIlwiLCBpbnRlZ3JpdHkpID0+IHtcblx0Y29uc3QgbG9hZCA9IGZldGNoQW5kQ2FjaGUoaW5saW5lKTtcblx0Y29uc3QgdXJsID0gdHlwZW9mIGlubGluZSA9PSBcInN0cmluZ1wiID8gVVJMLmNhblBhcnNlKGlubGluZSkgPyBpbmxpbmUgOiBsb2FkIDogbG9hZDtcblx0aWYgKGJhc2U/LlswXSkgYmFzZVswXS5mZXRjaFByaW9yaXR5ID0gXCJoaWdoXCI7XG5cdGlmIChiYXNlICYmIHVybCAmJiB0eXBlb2YgdXJsID09IFwic3RyaW5nXCIpIHNldFN0eWxlVVJMKGJhc2UsIHVybCwgbGF5ZXIpO1xuXHRpZiAoYmFzZT8uWzBdICYmICghVVJMLmNhblBhcnNlKGlubGluZSkgfHwgaW50ZWdyaXR5KSAmJiBiYXNlPy5bMF0gaW5zdGFuY2VvZiBIVE1MTGlua0VsZW1lbnQpIHt9XG5cdHJldHVybiBwcm9taXNlT3JEaXJlY3QobG9hZCwgKHJlcykgPT4ge1xuXHRcdGlmIChiYXNlPy5bMF0gJiYgcmVzKSB7XG5cdFx0XHRzZXRTdHlsZVVSTChiYXNlLCByZXMsIGxheWVyKTtcblx0XHRcdGJhc2U/LlswXS5zZXRBdHRyaWJ1dGUoXCJsb2FkZWRcIiwgXCJcIik7XG5cdFx0fVxuXHR9KT8uY2F0Y2g/LigoZXJyb3IpID0+IHtcblx0XHRjb25zb2xlLndhcm4oXCJGYWlsZWQgdG8gbG9hZCBzdHlsZSBzaGVldDpcIiwgZXJyb3IpO1xuXHR9KTtcbn07XG52YXIgbG9hZEJsb2JTdHlsZSA9IChpbmxpbmUpID0+IHtcblx0Y29uc3Qgc3R5bGUgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5jcmVhdGVFbGVtZW50Py4oXCJsaW5rXCIpIDogbnVsbDtcblx0aWYgKHN0eWxlKSBzdHlsZS5mZXRjaFByaW9yaXR5ID0gXCJoaWdoXCI7XG5cdGlmIChzdHlsZSkge1xuXHRcdE9iamVjdC5hc3NpZ24oc3R5bGUsIHtcblx0XHRcdHJlbDogXCJzdHlsZXNoZWV0XCIsXG5cdFx0XHR0eXBlOiBcInRleHQvY3NzXCIsXG5cdFx0XHRjcm9zc09yaWdpbjogXCJzYW1lLW9yaWdpblwiXG5cdFx0fSk7XG5cdFx0c3R5bGUuZGF0YXNldC5vd25lciA9IFwiRE9NXCI7XG5cdFx0bG9hZFN0eWxlU2hlZXQoaW5saW5lLCBbc3R5bGUsIFwiaHJlZlwiXSk7XG5cdFx0dHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuaGVhZC5hcHBlbmQoc3R5bGUpO1xuXHRcdHJldHVybiBzdHlsZTtcblx0fVxuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgbG9hZElubGluZVN0eWxlID0gKGlubGluZSwgcm9vdEVsZW1lbnQgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5oZWFkIDogbnVsbCwgbGF5ZXIgPSBcIlwiKSA9PiB7XG5cdGNvbnN0IFBMQUNFID0gcm9vdEVsZW1lbnQ/LnF1ZXJ5U2VsZWN0b3I/LihcImhlYWRcIikgPz8gcm9vdEVsZW1lbnQ7XG5cdGlmICh0eXBlb2YgSFRNTEhlYWRFbGVtZW50ICE9IFwidW5kZWZpbmVkXCIgJiYgUExBQ0UgaW5zdGFuY2VvZiBIVE1MSGVhZEVsZW1lbnQpIHJldHVybiBsb2FkQmxvYlN0eWxlKGlubGluZSk7XG5cdGNvbnN0IHN0eWxlID0gdHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgPyBkb2N1bWVudD8uY3JlYXRlRWxlbWVudD8uKFwic3R5bGVcIikgOiBudWxsO1xuXHRpZiAoc3R5bGUpIHtcblx0XHRzdHlsZS5kYXRhc2V0Lm93bmVyID0gXCJET01cIjtcblx0XHRsb2FkU3R5bGVTaGVldChpbmxpbmUsIFtzdHlsZSwgXCJpbm5lckhUTUxcIl0sIGxheWVyKTtcblx0XHRQTEFDRT8ucHJlcGVuZD8uKHN0eWxlKTtcblx0XHRyZXR1cm4gc3R5bGU7XG5cdH1cblx0cmV0dXJuIG51bGw7XG59O1xudmFyIHNldFByb3BlcnR5ID0gKHRhcmdldCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UgPSBcIlwiKSA9PiB7XG5cdHJldHVybiBzZXRTdHlsZVByb3BlcnR5KHRhcmdldCwgbmFtZSwgdmFsdWUsIGltcG9ydGFuY2UpO1xufTtcbnZhciBwcmVsb2FkU3R5bGUgPSAoc3R5bGVzKSA9PiB7XG5cdHJldHVybiBsb2FkQXNBZG9wdGVkKHN0eWxlcywgXCJcIik7XG59O1xudmFyIHJlbWVtYmVyQWRvcHRlZFRleHQgPSAoc2hlZXQsIGNzc1RleHQpID0+IHtcblx0YWRvcHRlZEFwcGxpZWRUZXh0LnNldChzaGVldCwgY3NzVGV4dCk7XG5cdGFkb3B0ZWRGaWxsZWQuYWRkKHNoZWV0KTtcbn07XG52YXIgY3NzVGV4dEZvckFkb3B0ZWRTaGVldCA9IChzaGVldCkgPT4ge1xuXHRpZiAoIXNoZWV0KSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgc3RvcmVkID0gYWRvcHRlZEFwcGxpZWRUZXh0LmdldChzaGVldCk7XG5cdGlmIChzdG9yZWQpIHJldHVybiBzdG9yZWQ7XG5cdGZvciAoY29uc3QgW2tleSwgbWFwcGVkXSBvZiBhZG9wdGVkTWFwKSBpZiAobWFwcGVkID09PSBzaGVldCAmJiB0eXBlb2Yga2V5ID09PSBcInN0cmluZ1wiKSByZXR1cm4ga2V5O1xuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudCA9IChzaGVldCwgY3NzVGV4dCkgPT4ge1xuXHRpZiAoIXNoZWV0KSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHRleHQgPSBjc3NUZXh0IHx8IGNzc1RleHRGb3JBZG9wdGVkU2hlZXQoc2hlZXQpO1xuXHRjb25zdCBjb3VudCA9IHJlYWRTaGVldFJ1bGVDb3VudChzaGVldCk7XG5cdGlmIChjb3VudCA9PT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoY291bnQgPiAwKSB7XG5cdFx0YWRvcHRlZEZpbGxlZC5hZGQoc2hlZXQpO1xuXHRcdGlmICh0ZXh0ICYmICFhZG9wdGVkQXBwbGllZFRleHQuaGFzKHNoZWV0KSkgYWRvcHRlZEFwcGxpZWRUZXh0LnNldChzaGVldCwgdGV4dCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0aWYgKCF0ZXh0KSByZXR1cm4gZmFsc2U7XG5cdGlmIChhcHBseUFkb3B0ZWRTdHlsZVRleHQoc2hlZXQsIHRleHQpKSB7XG5cdFx0cmVtZW1iZXJBZG9wdGVkVGV4dChzaGVldCwgdGV4dCk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciBhcHBseUFkb3B0ZWRTdHlsZVRleHQgPSAoc2hlZXQsIGNzc1RleHQpID0+IHtcblx0aWYgKCFzaGVldCB8fCAhY3NzVGV4dCkgcmV0dXJuIGZhbHNlO1xuXHR0cnkge1xuXHRcdHNoZWV0LnJlcGxhY2VTeW5jKGNzc1RleHQpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnN0IG1lc3NhZ2UgPSBTdHJpbmcoZXJyb3I/Lm1lc3NhZ2UgfHwgXCJcIikudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIShtZXNzYWdlLmluY2x1ZGVzKFwiQGltcG9ydCBydWxlcyBhcmUgbm90IGFsbG93ZWRcIikgfHwgbWVzc2FnZS5pbmNsdWRlcyhcIkBpbXBvcnRcIikgJiYgbWVzc2FnZS5pbmNsdWRlcyhcIm5vdCBhbGxvd2VkXCIpKSkgY29uc29sZS53YXJuKFwiW0RPTV0gRmFpbGVkIHRvIGFwcGx5IGFkb3B0ZWQgc3R5bGVzaGVldDpcIiwgZXJyb3IpO1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBzaGVldEZvckJsb2IgPSAoYmxvYikgPT4ge1xuXHRsZXQgc2hlZXQgPSBhZG9wdGVkQmxvYk1hcC5nZXQoYmxvYik7XG5cdGlmICghc2hlZXQpIHtcblx0XHRzaGVldCA9IG5ldyBDU1NTdHlsZVNoZWV0KCk7XG5cdFx0YWRvcHRlZEJsb2JNYXAuc2V0KGJsb2IsIHNoZWV0KTtcblx0fVxuXHRyZXR1cm4gc2hlZXQ7XG59O1xudmFyIGxvYWRBc0Fkb3B0ZWQgPSAoc3R5bGVzLCBsYXllck5hbWUgPSBudWxsKSA9PiB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIGxvYWRBc0Fkb3B0ZWRVbnNhZmUoc3R5bGVzLCBsYXllck5hbWUpO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnNvbGUud2FybihcIltET01dIGxvYWRBc0Fkb3B0ZWQgZmFpbGVkXCIsIGVycm9yKTtcblx0XHRpZiAodHlwZW9mIHN0eWxlcyA9PT0gXCJzdHJpbmdcIikgbG9hZElubGluZVN0eWxlKHN0eWxlcywgdm9pZCAwLCBsYXllck5hbWUgfHwgXCJcIik7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cbn07XG52YXIgbG9hZEFzQWRvcHRlZFVuc2FmZSA9IChzdHlsZXMsIGxheWVyTmFtZSA9IG51bGwpID0+IHtcblx0aWYgKCFzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0KCkpIHtcblx0XHRpZiAodHlwZW9mIHN0eWxlcyA9PT0gXCJzdHJpbmdcIikgbG9hZElubGluZVN0eWxlKHN0eWxlcywgdm9pZCAwLCBsYXllck5hbWUgfHwgXCJcIik7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblx0aWYgKHR5cGVvZiBzdHlsZXMgPT09IFwic3RyaW5nXCIgJiYgY3NzVGV4dFJlcXVpcmVzSW5saW5lU3R5bGVFbGVtZW50KHN0eWxlcykpIHtcblx0XHRsb2FkSW5saW5lU3R5bGUoc3R5bGVzLCB2b2lkIDAsIGxheWVyTmFtZSB8fCBcIlwiKTtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRpZiAodHlwZW9mIHN0eWxlcyA9PSBcInN0cmluZ1wiICYmIGFkb3B0ZWRNYXA/Lmhhcz8uKHN0eWxlcykpIHtcblx0XHRjb25zdCBjYWNoZWQgPSBhZG9wdGVkTWFwLmdldChzdHlsZXMpO1xuXHRcdGNvbnN0IGFwcGxpZWQgPSBhZG9wdGVkQXBwbGllZFRleHQuZ2V0KGNhY2hlZCkgfHwgd3JhcENzc0xheWVyKHN0eWxlcywgbGF5ZXJOYW1lKTtcblx0XHRlbnN1cmVBZG9wdGVkU2hlZXRDb250ZW50KGNhY2hlZCwgYXBwbGllZCk7XG5cdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgJiYgIWRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cy5pbmNsdWRlcyhjYWNoZWQpKSBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMucHVzaChjYWNoZWQpO1xuXHRcdHJldHVybiBjYWNoZWQ7XG5cdH1cblx0aWYgKChzdHlsZXMgaW5zdGFuY2VvZiBCbG9iIHx8IHN0eWxlcyBpbnN0YW5jZW9mIEZpbGUpICYmIGFkb3B0ZWRCbG9iTWFwPy5oYXM/LihzdHlsZXMpKSB7XG5cdFx0Y29uc3QgY2FjaGVkID0gYWRvcHRlZEJsb2JNYXAuZ2V0KHN0eWxlcyk7XG5cdFx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChjYWNoZWQpO1xuXHRcdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzICYmICFkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMuaW5jbHVkZXMoY2FjaGVkKSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goY2FjaGVkKTtcblx0XHRyZXR1cm4gY2FjaGVkO1xuXHR9XG5cdGlmICghc3R5bGVzKSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgc2hlZXQgPSB0eXBlb2Ygc3R5bGVzID09IFwic3RyaW5nXCIgPyBnZXRPckluc2VydENvbXB1dGVkKGFkb3B0ZWRNYXAsIHN0eWxlcywgKCkgPT4gbmV3IENTU1N0eWxlU2hlZXQoKSkgOiBzaGVldEZvckJsb2Ioc3R5bGVzKTtcblx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPSBcInVuZGVmaW5lZFwiICYmIGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cyAmJiAhZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goc2hlZXQpO1xuXHRpZiAodHlwZW9mIHN0eWxlcyA9PSBcInN0cmluZ1wiICYmICF1cmxDYW5QYXJzZShzdHlsZXMpKSB7XG5cdFx0Y29uc3QgbGF5ZXJXcmFwcGVkID0gd3JhcENzc0xheWVyKHN0eWxlcywgbGF5ZXJOYW1lKTtcblx0XHRhZG9wdGVkTWFwLnNldChzdHlsZXMsIHNoZWV0KTtcblx0XHRpZiAoIWFwcGx5QWRvcHRlZFN0eWxlVGV4dChzaGVldCwgbGF5ZXJXcmFwcGVkKSkge1xuXHRcdFx0cmVtb3ZlQWRvcHRlZChzaGVldCk7XG5cdFx0XHRhZG9wdGVkTWFwLmRlbGV0ZShzdHlsZXMpO1xuXHRcdFx0bG9hZElubGluZVN0eWxlKHN0eWxlcyk7XG5cdFx0fSBlbHNlIHJlbWVtYmVyQWRvcHRlZFRleHQoc2hlZXQsIGxheWVyV3JhcHBlZCk7XG5cdFx0cmV0dXJuIHNoZWV0O1xuXHR9IGVsc2UgcHJvbWlzZU9yRGlyZWN0KGZldGNoQXNJbmxpbmUoc3R5bGVzKSwgKGNhY2hlZCkgPT4ge1xuXHRcdGFkb3B0ZWRNYXAuc2V0KGNhY2hlZCwgc2hlZXQpO1xuXHRcdGlmIChjYWNoZWQpIHtcblx0XHRcdGlmIChjc3NUZXh0UmVxdWlyZXNJbmxpbmVTdHlsZUVsZW1lbnQoY2FjaGVkKSkge1xuXHRcdFx0XHRyZW1vdmVBZG9wdGVkKHNoZWV0KTtcblx0XHRcdFx0YWRvcHRlZE1hcC5kZWxldGUoY2FjaGVkKTtcblx0XHRcdFx0YWRvcHRlZEJsb2JNYXAuZGVsZXRlKHN0eWxlcyk7XG5cdFx0XHRcdGxvYWRJbmxpbmVTdHlsZShjYWNoZWQsIHZvaWQgMCwgbGF5ZXJOYW1lIHx8IFwiXCIpO1xuXHRcdFx0XHRyZXR1cm4gc2hlZXQ7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBsYXllcldyYXBwZWQgPSB3cmFwQ3NzTGF5ZXIoY2FjaGVkLCBsYXllck5hbWUpO1xuXHRcdFx0aWYgKCFhcHBseUFkb3B0ZWRTdHlsZVRleHQoc2hlZXQsIGxheWVyV3JhcHBlZCkpIHtcblx0XHRcdFx0cmVtb3ZlQWRvcHRlZChzaGVldCk7XG5cdFx0XHRcdGFkb3B0ZWRNYXAuZGVsZXRlKGNhY2hlZCk7XG5cdFx0XHRcdGFkb3B0ZWRCbG9iTWFwLmRlbGV0ZShzdHlsZXMpO1xuXHRcdFx0XHRsb2FkSW5saW5lU3R5bGUoY2FjaGVkLCB2b2lkIDAsIGxheWVyTmFtZSB8fCBcIlwiKTtcblx0XHRcdH0gZWxzZSByZW1lbWJlckFkb3B0ZWRUZXh0KHNoZWV0LCBsYXllcldyYXBwZWQpO1xuXHRcdFx0cmV0dXJuIHNoZWV0O1xuXHRcdH1cblx0fSk7XG5cdHJldHVybiBzaGVldDtcbn07XG52YXIgY29sbGVjdFN0eWxlSG9zdHMgPSAobm9kZSwgaW50bykgPT4ge1xuXHRpZiAoIW5vZGUgfHwgbm9kZS5ub2RlVHlwZSA9PT0gMykgcmV0dXJuO1xuXHRpZiAobm9kZS5ub2RlVHlwZSA9PT0gMTEpIHtcblx0XHRmb3IgKGNvbnN0IGNoaWxkIG9mIG5vZGUuY2hpbGROb2RlcyB8fCBbXSkgY29sbGVjdFN0eWxlSG9zdHMoY2hpbGQsIGludG8pO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAoaXNTdHlsZUhvc3Qobm9kZSkpIGludG8uYWRkKG5vZGUpO1xuXHRpZiAodHlwZW9mIG5vZGUucXVlcnlTZWxlY3RvckFsbCAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdHRyeSB7XG5cdFx0Zm9yIChjb25zdCBlbCBvZiBub2RlLnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpKSBpZiAoaXNTdHlsZUhvc3QoZWwpKSBpbnRvLmFkZChlbCk7XG5cdH0gY2F0Y2gge31cbn07XG52YXIgbm90aWZ5U3R5bGVUcmVlSG9zdHMgPSAoaG9zdHMsIHJlYXNvbiA9IFwidHJlZVwiKSA9PiB7XG5cdGZvciAoY29uc3QgZWwgb2YgaG9zdHMpIHtcblx0XHRpZiAoIWlzU3R5bGVIb3N0KGVsKSkgY29udGludWU7XG5cdFx0Zm9yIChjb25zdCBmbiBvZiBzdHlsZVRyZWVIb29rcykgZm4oZWwsIHJlYXNvbik7XG5cdH1cbn07XG52YXIgcmVnaXN0ZXJTdHlsZVRyZWVIb29rID0gKGZuKSA9PiB7XG5cdGlmICh0eXBlb2YgZm4gIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRzdHlsZVRyZWVIb29rcy5hZGQoZm4pO1xufTtcbnZhciBvYnNlcnZlU3R5bGVUcmVlID0gKHJvb3QpID0+IHtcblx0aWYgKCFyb290IHx8IHR5cGVvZiBNdXRhdGlvbk9ic2VydmVyID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gcm9vdDtcblx0aWYgKHN0eWxlVHJlZU9ic2VydmVkLmhhcyhyb290KSkgcmV0dXJuIHJvb3Q7XG5cdHN0eWxlVHJlZU9ic2VydmVkLmFkZChyb290KTtcblx0c3R5bGVUcmVlUm9vdHMuYWRkKHJvb3QpO1xuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKChyZWNvcmRzKSA9PiB7XG5cdFx0Y29uc3QgaG9zdHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRcdGZvciAoY29uc3QgcmVjIG9mIHJlY29yZHMpIGlmIChyZWMudHlwZSA9PT0gXCJjaGlsZExpc3RcIikge1xuXHRcdFx0Zm9yIChjb25zdCBub2RlIG9mIHJlYy5hZGRlZE5vZGVzKSBjb2xsZWN0U3R5bGVIb3N0cyhub2RlLCBob3N0cyk7XG5cdFx0XHRjb25zdCBzY29wZSA9IHJlYy50YXJnZXQ/LmdldFJvb3ROb2RlPy4oKTtcblx0XHRcdGlmIChzY29wZSBpbnN0YW5jZW9mIFNoYWRvd1Jvb3QgJiYgaXNTdHlsZUhvc3Qoc2NvcGUuaG9zdCkpIHtcblx0XHRcdFx0Y29uc3Qgc2hlZXRzID0gc2NvcGUuYWRvcHRlZFN0eWxlU2hlZXRzO1xuXHRcdFx0XHRpZiAoIXNoZWV0cyB8fCBzaGVldHMubGVuZ3RoID09PSAwKSBob3N0cy5hZGQoc2NvcGUuaG9zdCk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIGlmIChyZWMudHlwZSA9PT0gXCJhdHRyaWJ1dGVzXCIgJiYgcmVjLnRhcmdldCkge1xuXHRcdFx0aWYgKGlzU3R5bGVIb3N0KHJlYy50YXJnZXQpKSBob3N0cy5hZGQocmVjLnRhcmdldCk7XG5cdFx0fVxuXHRcdG5vdGlmeVN0eWxlVHJlZUhvc3RzKGhvc3RzLCBcIm11dGF0aW9uXCIpO1xuXHR9KTtcblx0dHJ5IHtcblx0XHRvYnNlcnZlci5vYnNlcnZlKHJvb3QsIHtcblx0XHRcdGNoaWxkTGlzdDogdHJ1ZSxcblx0XHRcdHN1YnRyZWU6IHRydWUsXG5cdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uU1RZTEVfVEhFTUVfQVRUUlNdXG5cdFx0fSk7XG5cdH0gY2F0Y2gge1xuXHRcdHN0eWxlVHJlZU9ic2VydmVkLmRlbGV0ZShyb290KTtcblx0XHRyZXR1cm4gcm9vdDtcblx0fVxuXHRyZXR1cm4gcm9vdDtcbn07XG52YXIgcmVoeWRyYXRlQ29uc3RydWN0YWJsZVNoZWV0cyA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHRjb25zdCBjYW5QYXJzZSA9IHR5cGVvZiBVUkwgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIFVSTC5jYW5QYXJzZSA9PT0gXCJmdW5jdGlvblwiO1xuXHRmb3IgKGNvbnN0IFtrZXksIHNoZWV0XSBvZiBhZG9wdGVkTWFwKSB7XG5cdFx0aWYgKCFzaGVldCB8fCB0eXBlb2Yga2V5ICE9PSBcInN0cmluZ1wiKSBjb250aW51ZTtcblx0XHRpZiAoY2FuUGFyc2UgJiYgVVJMLmNhblBhcnNlKGtleSkpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHRleHQgPSBhZG9wdGVkQXBwbGllZFRleHQuZ2V0KHNoZWV0KSB8fCBrZXk7XG5cdFx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChzaGVldCwgdGV4dCk7XG5cdFx0aWYgKGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cyAmJiAhZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzLnB1c2goc2hlZXQpO1xuXHR9XG59O1xudmFyIHJlbW92ZUFkb3B0ZWQgPSAoc2hlZXQpID0+IHtcblx0aWYgKCFzaGVldCkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCB0YXJnZXQgPSB0eXBlb2Ygc2hlZXQgPT09IFwic3RyaW5nXCIgPyBhZG9wdGVkTWFwLmdldChzaGVldCkgOiBzaGVldDtcblx0aWYgKCF0YXJnZXQgfHwgdHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHNoZWV0cyA9IGRvY3VtZW50LmFkb3B0ZWRTdHlsZVNoZWV0cztcblx0Y29uc3QgaWR4ID0gc2hlZXRzLmluZGV4T2YodGFyZ2V0KTtcblx0aWYgKGlkeCAhPT0gLTEpIHtcblx0XHRzaGVldHMuc3BsaWNlKGlkeCwgMSk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0cmV0dXJuIGZhbHNlO1xufTtcbnZhciBnZXRUcmFuc2Zvcm0gPSAoZWwpID0+IHtcblx0aWYgKGVsPy5jb21wdXRlZFN0eWxlTWFwKSB7XG5cdFx0Y29uc3QgbWF0cml4ID0gZWwuY29tcHV0ZWRTdHlsZU1hcCgpLmdldChcInRyYW5zZm9ybVwiKT8udG9NYXRyaXg/LigpO1xuXHRcdGlmIChtYXRyaXgpIHJldHVybiBtYXRyaXg7XG5cdH0gZWxzZSBpZiAoZWwpIHtcblx0XHRjb25zdCBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRcdHJldHVybiBuZXcgRE9NTWF0cml4KHN0eWxlPy5nZXRQcm9wZXJ0eVZhbHVlPy4oXCJ0cmFuc2Zvcm1cIikpO1xuXHR9XG5cdHJldHVybiBuZXcgRE9NTWF0cml4KCk7XG59O1xudmFyIGdldFRyYW5zZm9ybU9yaWdpbiA9IChlbCkgPT4ge1xuXHRjb25zdCBjc3NPcmlnaW4gPSBnZXRDb21wdXRlZFN0eWxlKGVsKT8uZ2V0UHJvcGVydHlWYWx1ZT8uKFwidHJhbnNmb3JtLW9yaWdpblwiKSB8fCBgNTAlIDUwJWA7XG5cdHJldHVybiBwYXJzZU9yaWdpbihjc3NPcmlnaW4sIGVsKTtcbn07XG52YXIgZ2V0UHJvcGVydHlWYWx1ZSA9IChzcmMsIG5hbWUpID0+IHtcblx0aWYgKFwiY29tcHV0ZWRTdHlsZU1hcFwiIGluIHNyYykge1xuXHRcdGNvbnN0IHZhbCA9IHNyYz8uY29tcHV0ZWRTdHlsZU1hcD8uKCk/LmdldChuYW1lKTtcblx0XHRyZXR1cm4gdmFsIGluc3RhbmNlb2YgQ1NTVW5pdFZhbHVlID8gdmFsPy52YWx1ZSB8fCAwIDogdmFsPy50b1N0cmluZz8uKCk7XG5cdH1cblx0aWYgKHNyYyBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSB7XG5cdFx0Y29uc3QgY3MgPSBnZXRDb21wdXRlZFN0eWxlPy4oc3JjLCBcIlwiKTtcblx0XHRyZXR1cm4gcGFyc2VGbG9hdChjcz8uZ2V0UHJvcGVydHlWYWx1ZT8uKG5hbWUpPy5yZXBsYWNlPy4oXCJweFwiLCBcIlwiKSkgfHwgMDtcblx0fVxuXHRyZXR1cm4gcGFyc2VGbG9hdCgoc3JjPy5zdHlsZSA/PyBzcmMpLmdldFByb3BlcnR5VmFsdWU/LihuYW1lKT8ucmVwbGFjZT8uKFwicHhcIiwgXCJcIikpIHx8IDA7XG59O1xudmFyIGdldEVsZW1lbnRab29tID0gKGVsZW1lbnQpID0+IHtcblx0bGV0IHpvb20gPSAxLCBjdXJyZW50RWxlbWVudCA9IGVsZW1lbnQ7XG5cdHdoaWxlIChjdXJyZW50RWxlbWVudCkge1xuXHRcdGlmIChcImN1cnJlbnRDU1Nab29tXCIgaW4gY3VycmVudEVsZW1lbnQpIHtcblx0XHRcdGNvbnN0IGN1cnJlbnRDU1Nab29tID0gY3VycmVudEVsZW1lbnQuY3VycmVudENTU1pvb207XG5cdFx0XHRpZiAodHlwZW9mIGN1cnJlbnRDU1Nab29tID09PSBcIm51bWJlclwiKSByZXR1cm4gem9vbSAqPSBjdXJyZW50Q1NTWm9vbTtcblx0XHR9XG5cdFx0Y29uc3Qgc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKGN1cnJlbnRFbGVtZW50KTtcblx0XHRpZiAoc3R5bGUuem9vbSAmJiBzdHlsZS56b29tICE9PSBcIm5vcm1hbFwiKSByZXR1cm4gem9vbSAqPSBwYXJzZUZsb2F0KHN0eWxlLnpvb20pO1xuXHRcdGlmIChzdHlsZS56b29tICYmIHN0eWxlLnpvb20gIT09IFwibm9ybWFsXCIgfHwgXCJjdXJyZW50Q1NTWm9vbVwiIGluIGN1cnJlbnRFbGVtZW50KSByZXR1cm4gem9vbTtcblx0XHRjdXJyZW50RWxlbWVudCA9IGN1cnJlbnRFbGVtZW50Py5vZmZzZXRQYXJlbnQgPz8gY3VycmVudEVsZW1lbnQ/LnBhcmVudEVsZW1lbnQ7XG5cdH1cblx0cmV0dXJuIHpvb207XG59O1xudmFyIGdldFB4VmFsdWUgPSAoZWxlbWVudCwgbmFtZSkgPT4ge1xuXHRyZXR1cm4gZ2V0UHJvcGVydHlWYWx1ZT8uKGVsZW1lbnQsIG5hbWUpO1xufTtcbnZhciBnZXRQYWRkaW5nID0gKHNyYywgYXhpcykgPT4ge1xuXHRpZiAoYXhpcyA9PSBcImlubGluZVwiKSByZXR1cm4gZ2V0UHJvcGVydHlWYWx1ZShzcmMsIFwicGFkZGluZy1pbmxpbmUtc3RhcnRcIikgKyBnZXRQcm9wZXJ0eVZhbHVlKHNyYywgXCJwYWRkaW5nLWlubGluZS1lbmRcIik7XG5cdHJldHVybiBnZXRQcm9wZXJ0eVZhbHVlKHNyYywgXCJwYWRkaW5nLWJsb2NrLXN0YXJ0XCIpICsgZ2V0UHJvcGVydHlWYWx1ZShzcmMsIFwicGFkZGluZy1ibG9jay1lbmRcIik7XG59O1xuXG4vLyBzcmMvY3Nzb20udHNcbnZhciBzdHlsZUVsZW1lbnQgPSB0eXBlb2YgZG9jdW1lbnQgIT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50Py5jcmVhdGVFbGVtZW50Py4oXCJzdHlsZVwiKSA6IG51bGw7XG5pZiAoc3R5bGVFbGVtZW50KSB7XG5cdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJoZWFkXCIpPy5hcHBlbmRDaGlsZD8uKHN0eWxlRWxlbWVudCk7XG5cdHN0eWxlRWxlbWVudC5kYXRhc2V0Lm93bmVyID0gXCJET01cIjtcbn1cbnZhciBzZXRTdHlsZVVSTCA9IChiYXNlLCB1cmwsIGxheWVyID0gXCJcIikgPT4ge1xuXHRiYXNlWzBdW2Jhc2VbMV1dID0gYmFzZVsxXSA9PSBcImlubmVySFRNTFwiID8gY3NzSW1wb3J0V2l0aExheWVyKHVybCwgbGF5ZXIpIDogdXJsO1xufTtcbnZhciBzZXRTdHlsZVJ1bGVzID0gKGNsYXNzZXMpID0+IHtcblx0cmV0dXJuIGNsYXNzZXM/Lm1hcD8uKChhcmdzKSA9PiBzZXRTdHlsZVJ1bGUoLi4uYXJncykpO1xufTtcbnZhciBnZXRTdHlsZUxheWVyID0gKGxheWVyTmFtZSwgc2hlZXQpID0+IHtcblx0c2hlZXQgfHw9IHN0eWxlRWxlbWVudD8uc2hlZXQ7XG5cdHJldHVybiBnZXRPckNyZWF0ZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcbn07XG52YXIgZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yID0gKGVsZW1lbnQpID0+IHtcblx0aWYgKGVsZW1lbnQuaWQpIHJldHVybiBgIyR7ZXNjYXBlQ1NTSWRlbnRpZmllcihlbGVtZW50LmlkKX1gO1xuXHRsZXQgc3R5bGVJZCA9IGVsZW1lbnQuZ2V0QXR0cmlidXRlKFwiZGF0YS1zdHlsZS1pZFwiKTtcblx0aWYgKCFzdHlsZUlkKSB7XG5cdFx0c3R5bGVJZCA9IGNyZWF0ZVN0eWxlSWQoKTtcblx0XHRlbGVtZW50LnNldEF0dHJpYnV0ZShcImRhdGEtc3R5bGUtaWRcIiwgc3R5bGVJZCk7XG5cdH1cblx0cmV0dXJuIGBbZGF0YS1zdHlsZS1pZD1cIiR7ZXNjYXBlQ1NTSWRlbnRpZmllcihzdHlsZUlkKX1cIl1gO1xufTtcbnZhciBqb2luU2NvcGVkU2VsZWN0b3IgPSAoc2NvcGUsIHNlbGVjdG9yKSA9PiB7XG5cdHNlbGVjdG9yID0gc2VsZWN0b3IudHJpbSgpO1xuXHRpZiAoIXNjb3BlKSByZXR1cm4gc2VsZWN0b3I7XG5cdGlmICghc2VsZWN0b3IpIHJldHVybiBzY29wZTtcblx0aWYgKHNlbGVjdG9yLnN0YXJ0c1dpdGgoXCI6OlwiKSkgcmV0dXJuIGAke3Njb3BlfSR7c2VsZWN0b3J9YDtcblx0cmV0dXJuIGAke3Njb3BlfSAke3NlbGVjdG9yfWA7XG59O1xudmFyIGZpbmRTdHlsZVJ1bGUgPSAoc2hlZXQsIGZ1bGxTZWxlY3Rvciwgc2NvcGUsIHNlbGVjdG9yKSA9PiB7XG5cdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldD8uY3NzUnVsZXMgfHwgW10pO1xuXHRjb25zdCBleHBlY3RlZCA9IGZ1bGxTZWxlY3Rvci50cmltKCk7XG5cdGNvbnN0IHJlcXVlc3RlZCA9IHNlbGVjdG9yLnRyaW0oKTtcblx0cmV0dXJuIHJ1bGVzLmZpbmRJbmRleCgocnVsZSkgPT4ge1xuXHRcdGlmICghKHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUpKSByZXR1cm4gZmFsc2U7XG5cdFx0Y29uc3QgYWN0dWFsID0gcnVsZS5zZWxlY3RvclRleHQ/LnRyaW0/LigpID8/IFwiXCI7XG5cdFx0aWYgKGFjdHVhbCA9PT0gZXhwZWN0ZWQpIHJldHVybiB0cnVlO1xuXHRcdGlmIChyZXF1ZXN0ZWQgJiYgYWN0dWFsLmVuZHNXaXRoKHJlcXVlc3RlZCkpIHJldHVybiBhY3R1YWwuc2xpY2UoMCwgYWN0dWFsLmxlbmd0aCAtIHJlcXVlc3RlZC5sZW5ndGgpLnRyaW0oKSA9PT0gc2NvcGU7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9KTtcbn07XG52YXIgZ2V0U3R5bGVSdWxlID0gKHNlbGVjdG9yLCBzaGVldCwgbGF5ZXJOYW1lID0gXCJ1eC1xdWVyeVwiLCBiYXNpcyA9IG51bGwpID0+IHtcblx0Y29uc3Qgcm9vdCA9IGlzU2hhZG93Um9vdChiYXNpcykgfHwgaXNEb2N1bWVudChiYXNpcykgPyBiYXNpcyA6IGJhc2lzPy5nZXRSb290Tm9kZT8uKCkgPz8gKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50IDogbnVsbCk7XG5cdGNvbnN0IGJhc2lzRWxlbWVudCA9IGlzQ3NzRWxlbWVudChiYXNpcykgPyBiYXNpcyA6IG51bGw7XG5cdGxldCBzY29wZSA9IFwiXCI7XG5cdGlmIChiYXNpc0VsZW1lbnQpIHNjb3BlID0gZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yKGJhc2lzRWxlbWVudCk7XG5cdGVsc2UgaWYgKGlzU2hhZG93Um9vdChyb290KSkgc2NvcGUgPSBcIjpob3N0XCI7XG5cdGVsc2UgaWYgKGlzRG9jdW1lbnQocm9vdCkpIHNjb3BlID0gXCI6cm9vdFwiO1xuXHRsZXQgc3R5bGVFbGVtZW50ID0gbnVsbDtcblx0aWYgKGlzU2hhZG93Um9vdChyb290KSkge1xuXHRcdHN0eWxlRWxlbWVudCA9IHJvb3QucXVlcnlTZWxlY3RvcihcInN0eWxlW2RhdGEtdXgtcXVlcnldXCIpO1xuXHRcdGlmICghc3R5bGVFbGVtZW50ICYmIHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikge1xuXHRcdFx0c3R5bGVFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuXHRcdFx0c3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcImRhdGEtdXgtcXVlcnlcIiwgXCJcIik7XG5cdFx0XHRyb290LmFwcGVuZENoaWxkKHN0eWxlRWxlbWVudCk7XG5cdFx0fVxuXHR9IGVsc2Ugc3R5bGVFbGVtZW50ID0gc3R5bGVFbGVtZW50R2xvYmFsKCk7XG5cdHNoZWV0IHx8PSBzdHlsZUVsZW1lbnQ/LnNoZWV0O1xuXHRpZiAoIXNoZWV0KSByZXR1cm47XG5cdGlmIChsYXllck5hbWUpIHJldHVybiBnZXRTdHlsZVJ1bGUoc2VsZWN0b3IsIGdldFN0eWxlTGF5ZXIobGF5ZXJOYW1lLCBzaGVldCksIG51bGwsIGJhc2lzKTtcblx0Y29uc3QgZnVsbFNlbGVjdG9yID0gam9pblNjb3BlZFNlbGVjdG9yKHNjb3BlLCBzZWxlY3Rvcik7XG5cdGxldCBydWxlSWQgPSBmaW5kU3R5bGVSdWxlKHNoZWV0LCBmdWxsU2VsZWN0b3IsIHNjb3BlLCBzZWxlY3Rvcik7XG5cdGlmIChydWxlSWQgPT09IC0xKSBydWxlSWQgPSBzaGVldC5pbnNlcnRSdWxlKGAke2Z1bGxTZWxlY3Rvcn0ge31gKTtcblx0cmV0dXJuIHNoZWV0LmNzc1J1bGVzPy5bcnVsZUlkXTtcbn07XG5mdW5jdGlvbiBzdHlsZUVsZW1lbnRHbG9iYWwoKSB7XG5cdHJldHVybiBzdHlsZUVsZW1lbnQgPz8gbnVsbDtcbn1cbnZhciBmZXRjaEFuZENhY2hlID0gKHVybCkgPT4ge1xuXHRpZiAoIXVybCkgcmV0dXJuIG51bGw7XG5cdGlmIChjYWNoZU1hcC5oYXModXJsKSkgcmV0dXJuIGNhY2hlTWFwLmdldCh1cmwpO1xuXHRpZiAodXJsIGluc3RhbmNlb2YgQmxvYiB8fCB1cmwgaW5zdGFuY2VvZiBGaWxlKSB7XG5cdFx0aWYgKGJsb2JVUkxNYXAuaGFzKHVybCkpIHJldHVybiBibG9iVVJMTWFwLmdldCh1cmwpO1xuXHRcdGNvbnN0IGJ1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKHVybCk7XG5cdFx0YmxvYlVSTE1hcC5zZXQodXJsLCBidXJsKTtcblx0XHRjYWNoZU1hcC5zZXQoYnVybCwgYnVybCk7XG5cdFx0cmV0dXJuIGJ1cmw7XG5cdH1cblx0aWYgKFVSTC5jYW5QYXJzZSh1cmwpIHx8IHVybD8udHJpbT8uKCk/LnN0YXJ0c1dpdGg/LihcIi4vXCIpKSB7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSBmZXRjaCh1cmw/LnJlcGxhY2U/LihcIj91cmxcIiwgXCI/cmF3XCIpLCB7XG5cdFx0XHRjYWNoZTogXCJmb3JjZS1jYWNoZVwiLFxuXHRcdFx0bW9kZTogXCJzYW1lLW9yaWdpblwiLFxuXHRcdFx0cHJpb3JpdHk6IFwiaGlnaFwiXG5cdFx0fSk/LnRoZW4/Lihhc3luYyAocmVzKSA9PiB7XG5cdFx0XHRjb25zdCBibG9iID0gYXdhaXQgcmVzLmJsb2IoKTtcblx0XHRcdGNvbnN0IGJ1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuXHRcdFx0YmxvYlVSTE1hcC5zZXQoYmxvYiwgYnVybCk7XG5cdFx0XHRjYWNoZU1hcC5zZXQodXJsLCBidXJsKTtcblx0XHRcdGNhY2hlTWFwLnNldChidXJsLCBidXJsKTtcblx0XHRcdHJldHVybiBidXJsO1xuXHRcdH0pO1xuXHRcdGNhY2hlTWFwLnNldCh1cmwsIHByb21pc2VkKTtcblx0XHRyZXR1cm4gcHJvbWlzZWQ7XG5cdH1cblx0aWYgKHR5cGVvZiB1cmwgPT0gXCJzdHJpbmdcIikge1xuXHRcdGNvbnN0IGJsb2IgPSBuZXcgQmxvYihbdXJsXSwgeyB0eXBlOiBcInRleHQvY3NzXCIgfSk7XG5cdFx0Y29uc3QgYnVybCA9IFVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7XG5cdFx0YmxvYlVSTE1hcC5zZXQoYmxvYiwgYnVybCk7XG5cdFx0Y2FjaGVNYXAuc2V0KGJ1cmwsIGJ1cmwpO1xuXHRcdHJldHVybiBidXJsO1xuXHR9XG5cdHJldHVybiB1cmw7XG59O1xudmFyIGZldGNoQXNJbmxpbmUgPSAodXJsKSA9PiB7XG5cdGlmICghdXJsKSByZXR1cm4gXCJcIjtcblx0aWYgKGNhY2hlQ29udGVudE1hcC5oYXModXJsKSkgcmV0dXJuIGNhY2hlQ29udGVudE1hcC5nZXQodXJsKSA/PyBcIlwiO1xuXHRpZiAodXJsIGluc3RhbmNlb2YgQmxvYiB8fCB1cmwgaW5zdGFuY2VvZiBGaWxlKSB7XG5cdFx0aWYgKGNhY2hlQmxvYkNvbnRlbnRNYXAuaGFzKHVybCkpIHJldHVybiBjYWNoZUJsb2JDb250ZW50TWFwLmdldCh1cmwpID8/IFwiXCI7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSB1cmw/LnRleHQ/LigpPy50aGVuPy4oKHRleHQpID0+IHtcblx0XHRcdGNhY2hlQmxvYkNvbnRlbnRNYXAuc2V0KHVybCwgdGV4dCk7XG5cdFx0XHRyZXR1cm4gdGV4dDtcblx0XHR9KTtcblx0XHRjYWNoZUJsb2JDb250ZW50TWFwLnNldCh1cmwsIHByb21pc2VkKTtcblx0XHRyZXR1cm4gcHJvbWlzZWQ7XG5cdH1cblx0aWYgKFVSTC5jYW5QYXJzZSh1cmwpIHx8IHVybD8udHJpbT8uKCk/LnN0YXJ0c1dpdGg/LihcIi4vXCIpKSB7XG5cdFx0Y29uc3QgcHJvbWlzZWQgPSBmZXRjaCh1cmw/LnJlcGxhY2U/LihcIj91cmxcIiwgXCI/cmF3XCIpLCB7XG5cdFx0XHRjYWNoZTogXCJmb3JjZS1jYWNoZVwiLFxuXHRcdFx0bW9kZTogXCJzYW1lLW9yaWdpblwiLFxuXHRcdFx0cHJpb3JpdHk6IFwiaGlnaFwiXG5cdFx0fSk/LnRoZW4/Lihhc3luYyAocmVzKSA9PiB7XG5cdFx0XHRjb25zdCB0ZXh0ID0gYXdhaXQgcmVzLnRleHQoKTtcblx0XHRcdGNhY2hlQ29udGVudE1hcC5zZXQodXJsLCB0ZXh0KTtcblx0XHRcdHJldHVybiB0ZXh0O1xuXHRcdH0pO1xuXHRcdGNhY2hlQ29udGVudE1hcC5zZXQodXJsLCBwcm9taXNlZCk7XG5cdFx0cmV0dXJuIHByb21pc2VkO1xuXHR9XG5cdGlmICh0eXBlb2YgdXJsID09IFwic3RyaW5nXCIpIHtcblx0XHRjYWNoZUNvbnRlbnRNYXAuc2V0KHVybCwgdXJsKTtcblx0XHRyZXR1cm4gdXJsO1xuXHR9XG5cdHJldHVybiB1cmw7XG59O1xudmFyIGdldEFkb3B0ZWRTdHlsZVJ1bGUgPSAoc2VsZWN0b3IsIGxheWVyTmFtZSA9IFwidXgtcXVlcnlcIiwgYmFzaXMgPSBudWxsKSA9PiB7XG5cdGlmICghc2VsZWN0b3IpIHJldHVybiBudWxsO1xuXHRpZiAoIXN1cHBvcnRzQ29uc3RydWN0YWJsZVN0eWxlc2hlZXQoKSkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHJvb3QgPSBpc1NoYWRvd1Jvb3QoYmFzaXMpID8gYmFzaXMgOiBiYXNpcz8uZ2V0Um9vdE5vZGUgPyBiYXNpcy5nZXRSb290Tm9kZSh7IGNvbXBvc2VkOiB0cnVlIH0pIDogbnVsbDtcblx0Y29uc3QgaW5TaGFkb3cgPSBpc1NoYWRvd1Jvb3Qocm9vdCk7XG5cdGNvbnN0IHRhcmdldEFkb3B0ZWRTaGVldHMgPSBpblNoYWRvdyA/IHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzIDogdHlwZW9mIGRvY3VtZW50ICE9IFwidW5kZWZpbmVkXCIgPyBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgOiBudWxsO1xuXHRpZiAoIXRhcmdldEFkb3B0ZWRTaGVldHMpIHJldHVybiBudWxsO1xuXHRjb25zdCBzZWxlY3RvcktleSA9IGAke2xheWVyTmFtZSB8fCBcIlwifToke3NlbGVjdG9yfWA7XG5cdGxldCBzaGVldDtcblx0aWYgKGluU2hhZG93KSB7XG5cdFx0bGV0IHNoYWRvd01hcCA9IGFkb3B0ZWRTaGFkb3dTZWxlY3Rvck1hcC5nZXQocm9vdCk7XG5cdFx0aWYgKCFzaGFkb3dNYXApIHtcblx0XHRcdHNoYWRvd01hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRhZG9wdGVkU2hhZG93U2VsZWN0b3JNYXAuc2V0KHJvb3QsIHNoYWRvd01hcCk7XG5cdFx0fVxuXHRcdHNoZWV0ID0gc2hhZG93TWFwLmdldChzZWxlY3RvcktleSk7XG5cdFx0aWYgKCFzaGVldCkge1xuXHRcdFx0c2hlZXQgPSBuZXcgQ1NTU3R5bGVTaGVldCgpO1xuXHRcdFx0c2hhZG93TWFwLnNldChzZWxlY3RvcktleSwgc2hlZXQpO1xuXHRcdFx0aWYgKCF0YXJnZXRBZG9wdGVkU2hlZXRzLmluY2x1ZGVzKHNoZWV0KSkgdGFyZ2V0QWRvcHRlZFNoZWV0cy5wdXNoKHNoZWV0KTtcblx0XHR9XG5cdH0gZWxzZSB7XG5cdFx0c2hlZXQgPSBhZG9wdGVkU2VsZWN0b3JNYXAuZ2V0KHNlbGVjdG9yS2V5KTtcblx0XHRpZiAoIXNoZWV0KSB7XG5cdFx0XHRzaGVldCA9IG5ldyBDU1NTdHlsZVNoZWV0KCk7XG5cdFx0XHRhZG9wdGVkU2VsZWN0b3JNYXAuc2V0KHNlbGVjdG9yS2V5LCBzaGVldCk7XG5cdFx0XHRpZiAoIXRhcmdldEFkb3B0ZWRTaGVldHMuaW5jbHVkZXMoc2hlZXQpKSB0YXJnZXRBZG9wdGVkU2hlZXRzLnB1c2goc2hlZXQpO1xuXHRcdH1cblx0fVxuXHRpZiAobGF5ZXJOYW1lKSB7XG5cdFx0bGV0IGxheWVyUnVsZTtcblx0XHRpZiAoaW5TaGFkb3cpIHtcblx0XHRcdGxldCBzaGFkb3dMYXllck1hcCA9IGFkb3B0ZWRTaGFkb3dMYXllck1hcC5nZXQocm9vdCk7XG5cdFx0XHRpZiAoIXNoYWRvd0xheWVyTWFwKSB7XG5cdFx0XHRcdHNoYWRvd0xheWVyTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdFx0YWRvcHRlZFNoYWRvd0xheWVyTWFwLnNldChyb290LCBzaGFkb3dMYXllck1hcCk7XG5cdFx0XHR9XG5cdFx0XHRsYXllclJ1bGUgPSBzaGFkb3dMYXllck1hcC5nZXQobGF5ZXJOYW1lKTtcblx0XHR9IGVsc2UgbGF5ZXJSdWxlID0gYWRvcHRlZExheWVyTWFwLmdldChsYXllck5hbWUpO1xuXHRcdGlmICghbGF5ZXJSdWxlKSB7XG5cdFx0XHRsYXllclJ1bGUgPSBnZXRPckNyZWF0ZUxheWVyUnVsZShzaGVldCwgbGF5ZXJOYW1lKTtcblx0XHRcdGlmIChsYXllclJ1bGUpIHtcblx0XHRcdFx0aWYgKGluU2hhZG93KSB7XG5cdFx0XHRcdFx0bGV0IHNoYWRvd0xheWVyTWFwID0gYWRvcHRlZFNoYWRvd0xheWVyTWFwLmdldChyb290KTtcblx0XHRcdFx0XHRpZiAoIXNoYWRvd0xheWVyTWFwKSB7XG5cdFx0XHRcdFx0XHRzaGFkb3dMYXllck1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRcdFx0XHRhZG9wdGVkU2hhZG93TGF5ZXJNYXAuc2V0KHJvb3QsIHNoYWRvd0xheWVyTWFwKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0c2hhZG93TGF5ZXJNYXAuc2V0KGxheWVyTmFtZSwgbGF5ZXJSdWxlKTtcblx0XHRcdFx0fSBlbHNlIGFkb3B0ZWRMYXllck1hcC5zZXQobGF5ZXJOYW1lLCBsYXllclJ1bGUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAobGF5ZXJSdWxlKSB7XG5cdFx0XHRsZXQgbGF5ZXJSdWxlSW5kZXggPSBBcnJheS5mcm9tKGxheWVyUnVsZS5jc3NSdWxlcyB8fCBbXSkuZmluZEluZGV4KChyKSA9PiByIGluc3RhbmNlb2YgQ1NTU3R5bGVSdWxlICYmIHIuc2VsZWN0b3JUZXh0Py50cmltPy4oKSA9PT0gc2VsZWN0b3I/LnRyaW0/LigpKTtcblx0XHRcdGlmIChsYXllclJ1bGVJbmRleCA9PT0gLTEpIHRyeSB7XG5cdFx0XHRcdGxheWVyUnVsZUluZGV4ID0gbGF5ZXJSdWxlLmluc2VydFJ1bGUoYCR7c2VsZWN0b3J9IHt9YCwgbGF5ZXJSdWxlLmNzc1J1bGVzLmxlbmd0aCk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGxheWVyUnVsZS5jc3NSdWxlc1tsYXllclJ1bGVJbmRleF07XG5cdFx0fVxuXHR9XG5cdGxldCBydWxlSW5kZXggPSBBcnJheS5mcm9tKHNoZWV0LmNzc1J1bGVzIHx8IFtdKS5maW5kSW5kZXgoKHJ1bGUpID0+IHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUgJiYgcnVsZS5zZWxlY3RvclRleHQ/LnRyaW0/LigpID09PSBzZWxlY3Rvcj8udHJpbT8uKCkpO1xuXHRpZiAocnVsZUluZGV4ID09PSAtMSkgdHJ5IHtcblx0XHRydWxlSW5kZXggPSBzaGVldC5pbnNlcnRSdWxlKGAke3NlbGVjdG9yfSB7fWAsIHNoZWV0LmNzc1J1bGVzLmxlbmd0aCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRjb25zdCBydWxlID0gc2hlZXQuY3NzUnVsZXNbcnVsZUluZGV4XTtcblx0aWYgKHJ1bGUgaW5zdGFuY2VvZiBDU1NTdHlsZVJ1bGUpIHJldHVybiBydWxlO1xuXHRyZXR1cm4gbnVsbDtcbn07XG5cbi8vIHNyYy9iYWtlci50c1xudmFyIGludmFsaWRhdGlvblJlYWR5ID0gZmFsc2U7XG52YXIgbGFzdEZpbmdlcnByaW50ID0gXCJcIjtcbnZhciByZWJha2VRdWV1ZWQgPSBmYWxzZTtcbnZhciBub3JtYWxpemVDYXRlZ29yaWVzID0gKGNhdGVnb3JpZXMpID0+IHtcblx0Y29uc3QgbGlzdCA9IFsuLi5jYXRlZ29yaWVzPy5sZW5ndGggPyBjYXRlZ29yaWVzIDogREVGQVVMVF9DQVRFR09SSUVTXTtcblx0cmV0dXJuIFsuLi5uZXcgU2V0KGxpc3QuZmlsdGVyKEJvb2xlYW4pKV07XG59O1xudmFyIGNhY2hlS2V5Rm9yID0gKHNlbGVjdG9yLCBjYXRlZ29yaWVzLCBtZWRpYSA9IEJBS0VfU0NSRUVOX01FRElBKSA9PiBgJHtzZWxlY3Rvcn1cXDAke1suLi5jYXRlZ29yaWVzXS5zb3J0KCkuam9pbihcIixcIil9XFwwJHttZWRpYSA9PT0gZmFsc2UgPyBcIlwiIDogbWVkaWF9YDtcbnZhciBiYWtlVGhlbWVGaW5nZXJwcmludCA9IChyb290ID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50IDogbnVsbCwgZWwpID0+IHtcblx0aWYgKCFyb290IHx8IHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBcIlwiO1xuXHRjb25zdCBjcyA9IGdldENvbXB1dGVkU3R5bGUocm9vdCk7XG5cdGNvbnN0IHBhcnRzID0gW1xuXHRcdHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJkYXRhLXRoZW1lXCIpIHx8IHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJ0aGVtZVwiKSB8fCBcIlwiLFxuXHRcdHJvb3QuZ2V0QXR0cmlidXRlPy4oXCJkYXRhLWNvbG9yLXNjaGVtZVwiKSB8fCByb290LmdldEF0dHJpYnV0ZT8uKFwiY29sb3Itc2NoZW1lXCIpIHx8IGNzLmNvbG9yU2NoZW1lIHx8IFwiXCIsXG5cdFx0Y3MuZ2V0UHJvcGVydHlWYWx1ZShcIi0tYmFzZS1jb2xvclwiKS50cmltKCksXG5cdFx0Y3MuZ2V0UHJvcGVydHlWYWx1ZShcIi0tY29sb3ItcHJpbWFyeVwiKS50cmltKClcblx0XTtcblx0aWYgKGVsICYmIGVsICE9PSByb290KSB7XG5cdFx0Y29uc3QgbG9jYWwgPSBnZXRDb21wdXRlZFN0eWxlKGVsKTtcblx0XHRwYXJ0cy5wdXNoKGVsLmdldEF0dHJpYnV0ZT8uKFwiZGF0YS10aGVtZVwiKSB8fCBcIlwiLCBsb2NhbC5nZXRQcm9wZXJ0eVZhbHVlKFwiLS1iYXNlLWNvbG9yXCIpLnRyaW0oKSk7XG5cdH1cblx0cmV0dXJuIHBhcnRzLmpvaW4oXCJ8XCIpO1xufTtcbnZhciB0YWtlUHJvcCA9IChpbnRvLCBjcywgbmFtZSkgPT4ge1xuXHRjb25zdCB2YWx1ZSA9IGNzLmdldFByb3BlcnR5VmFsdWUobmFtZSk/LnRyaW0oKTtcblx0aWYgKCF2YWx1ZSkgcmV0dXJuO1xuXHRpbnRvLnNldChuYW1lLCB2YWx1ZSk7XG59O1xudmFyIENPTE9SX1BST1BfU0VUID0gbmV3IFNldChDU1NfQ09MT1JfUFJPUEVSVElFUyk7XG52YXIgYmFrZURlY2xSYW5rID0gKG5hbWUpID0+IHtcblx0aWYgKG5hbWUuc3RhcnRzV2l0aChcIi0tXCIpKSByZXR1cm4gMjtcblx0aWYgKENPTE9SX1BST1BfU0VULmhhcyhuYW1lKSkgcmV0dXJuIDA7XG5cdHJldHVybiAxO1xufTtcbnZhciBjb2xsZWN0QmFrZWREZWNsYXJhdGlvbnMgPSAoY3MsIGNhdGVnb3JpZXMpID0+IHtcblx0Y29uc3QgaW50byA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IHNldCA9IG5ldyBTZXQoY2F0ZWdvcmllcyk7XG5cdGlmIChzZXQuaGFzKFwiY29sb3JzXCIpKSBmb3IgKGNvbnN0IG5hbWUgb2YgQ1NTX0NPTE9SX1BST1BFUlRJRVMpIHRha2VQcm9wKGludG8sIGNzLCBuYW1lKTtcblx0aWYgKHNldC5oYXMoXCJ0eXBvZ3JhcGh5XCIpKSBmb3IgKGNvbnN0IG5hbWUgb2YgQ1NTX1RZUE9HUkFQSFlfUFJPUEVSVElFUykgdGFrZVByb3AoaW50bywgY3MsIG5hbWUpO1xuXHRpZiAoc2V0LmhhcyhcIm1vdGlvblwiKSkgZm9yIChjb25zdCBuYW1lIG9mIENTU19NT1RJT05fUFJPUEVSVElFUykgdGFrZVByb3AoaW50bywgY3MsIG5hbWUpO1xuXHRpZiAoc2V0LmhhcyhcInRva2Vuc1wiKSB8fCBzZXQuaGFzKFwiY29sb3JzXCIpKSBmb3IgKGxldCBpID0gMDsgaSA8IGNzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgbmFtZSA9IGNzLml0ZW0oaSk7XG5cdFx0aWYgKCFuYW1lLnN0YXJ0c1dpdGgoXCItLVwiKSkgY29udGludWU7XG5cdFx0aWYgKHNldC5oYXMoXCJ0b2tlbnNcIikgfHwgaXNDb2xvclRva2VuKG5hbWUpKSB0YWtlUHJvcChpbnRvLCBjcywgbmFtZSk7XG5cdH1cblx0cmV0dXJuIGludG87XG59O1xudmFyIGJ1aWxkQmFrZWRDc3NUZXh0ID0gKHNlbGVjdG9yLCBkZWNsYXJhdGlvbnMsIGxheWVyID0gQkFLRV9MQVlFUiwgbWVkaWEgPSBCQUtFX1NDUkVFTl9NRURJQSkgPT4ge1xuXHRjb25zdCBib2R5ID0gW107XG5cdGNvbnN0IHJvd3MgPSBbLi4uZGVjbGFyYXRpb25zXS5zb3J0KChhLCBiKSA9PiBiYWtlRGVjbFJhbmsoYVswXSkgLSBiYWtlRGVjbFJhbmsoYlswXSkpO1xuXHRmb3IgKGNvbnN0IFtuYW1lLCB2YWx1ZV0gb2Ygcm93cykge1xuXHRcdGlmICghbmFtZSB8fCAhdmFsdWUpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGJha2VkID0gdmFsdWUucmVwbGFjZSgvXFxzKiFpbXBvcnRhbnRcXHMqJC9pLCBcIlwiKS50cmltKCk7XG5cdFx0aWYgKCFiYWtlZCkgY29udGludWU7XG5cdFx0Ym9keS5wdXNoKGAke25hbWV9OiAke2Jha2VkfSAhaW1wb3J0YW50O2ApO1xuXHR9XG5cdGlmICghYm9keS5sZW5ndGgpIHJldHVybiBcIlwiO1xuXHRjb25zdCBydWxlID0gYCR7c2VsZWN0b3J9IHtcXG4ke2JvZHkuam9pbihcIlxcblwiKX1cXG59YDtcblx0Y29uc3QgaW5uZXIgPSBtZWRpYSA/IGBAbWVkaWEgJHttZWRpYX0ge1xcbiR7cnVsZX1cXG59YCA6IHJ1bGU7XG5cdHJldHVybiBbY3NzTGF5ZXJPcmRlcihsYXllciksIGNzc0xheWVyQmxvY2sobGF5ZXIsIGlubmVyKV0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oXCJcIik7XG59O1xudmFyIGNvbGxlY3RCYWtlU2NyZWVuSG9zdHMgPSAocm9vdCkgPT4ge1xuXHRpZiAoIXJvb3QgfHwgcm9vdC5ub2RlVHlwZSAhPT0gMSkgcmV0dXJuIFtdO1xuXHRjb25zdCBob3N0cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtyb290XSk7XG5cdGNvbnN0IGNocm9tZSA9IHJvb3QuY2xvc2VzdD8uKEJBS0VfU0NSRUVOX0NIUk9NRS5qb2luKFwiLCBcIikpO1xuXHRpZiAoY2hyb21lIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIGhvc3RzLmFkZChjaHJvbWUpO1xuXHRyZXR1cm4gWy4uLmhvc3RzXTtcbn07XG52YXIgYmFrZUFsc29RdWVyaWVzRm9yID0gKHJvb3QpID0+IHtcblx0aWYgKCFyb290KSByZXR1cm4gW107XG5cdGlmIChyb290LmNsYXNzTGlzdD8uY29udGFpbnMoXCJ2aWV3LXNldHRpbmdzXCIpIHx8IHJvb3QuY2xvc2VzdD8uKFwiLnZpZXctc2V0dGluZ3NcIikpIHJldHVybiBCQUtFX1NDUkVFTl9BTFNPX1NFVFRJTkdTO1xuXHRpZiAocm9vdC5jbGFzc0xpc3Q/LmNvbnRhaW5zKFwidmlldy1leHBsb3JlclwiKSB8fCByb290LmNsb3Nlc3Q/LihcIi52aWV3LWV4cGxvcmVyXCIpIHx8IHJvb3QucXVlcnlTZWxlY3Rvcj8uKFwidWktZmlsZS1tYW5hZ2VyXCIpKSByZXR1cm4gQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUjtcblx0cmV0dXJuIFtdO1xufTtcbnZhciBjb2xsZWN0QmFrZUFsc29Ib3N0cyA9IChyb290LCBxdWVyaWVzID0gQkFLRV9TQ1JFRU5fQUxTTywgcGllcmNlU2hhZG93ID0gdHJ1ZSkgPT4ge1xuXHRpZiAoIXJvb3QgfHwgIXF1ZXJpZXMubGVuZ3RoKSByZXR1cm4gW107XG5cdGNvbnN0IHJvb3RTZWwgPSBlbnN1cmVTdHlsZVNjb3BlU2VsZWN0b3Iocm9vdCk7XG5cdGNvbnN0IGZpbmQgPSBwaWVyY2VTaGFkb3cgPyBxdWVyeUZpcnN0RGVlcCA6IChzY29wZSwgc2VsKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGhpdCA9IHNjb3BlLnF1ZXJ5U2VsZWN0b3Ioc2VsKTtcblx0XHRcdHJldHVybiBoaXQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCA/IGhpdCA6IG51bGw7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdH07XG5cdGNvbnN0IGdyb3VwZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRmb3IgKGNvbnN0IHF1ZXJ5IG9mIHF1ZXJpZXMpIHtcblx0XHRjb25zdCBxID0gU3RyaW5nKHF1ZXJ5IHx8IFwiXCIpLnRyaW0oKTtcblx0XHRpZiAoIXEpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGVsID0gZmluZChyb290LCBxKTtcblx0XHRpZiAoIWVsIHx8IGVsID09PSByb290KSBjb250aW51ZTtcblx0XHRjb25zdCBzZWwgPSBlbC5nZXRSb290Tm9kZSgpID09PSByb290LmdldFJvb3ROb2RlKCkgPyBgJHtyb290U2VsfSAke3F9YCA6IHE7XG5cdFx0Y29uc3QgbGlzdCA9IGdyb3VwZWQuZ2V0KGVsKTtcblx0XHRpZiAobGlzdCkge1xuXHRcdFx0aWYgKCFsaXN0LmluY2x1ZGVzKHNlbCkpIGxpc3QucHVzaChzZWwpO1xuXHRcdH0gZWxzZSBncm91cGVkLnNldChlbCwgW3NlbF0pO1xuXHR9XG5cdHJldHVybiBbLi4uZ3JvdXBlZF0ubWFwKChbZWwsIHNlbHNdKSA9PiAoe1xuXHRcdGVsLFxuXHRcdHNlbGVjdG9yOiBzZWxzLmpvaW4oXCIsIFwiKVxuXHR9KSk7XG59O1xudmFyIGFkb3B0ZWRMaXN0ID0gKGVsKSA9PiB7XG5cdGNvbnN0IHJvb3QgPSBlbC5nZXRSb290Tm9kZT8uKCk7XG5cdGlmICh0eXBlb2YgU2hhZG93Um9vdCAhPT0gXCJ1bmRlZmluZWRcIiAmJiByb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCkgcmV0dXJuIHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzID8/IG51bGw7XG5cdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBkb2N1bWVudC5hZG9wdGVkU3R5bGVTaGVldHMgPz8gbnVsbDtcblx0cmV0dXJuIG51bGw7XG59O1xudmFyIGFzc2lnbkFkb3B0ZWQgPSAoZWwsIG5leHQpID0+IHtcblx0Y29uc3Qgcm9vdCA9IGVsLmdldFJvb3ROb2RlPy4oKTtcblx0dHJ5IHtcblx0XHRpZiAodHlwZW9mIFNoYWRvd1Jvb3QgIT09IFwidW5kZWZpbmVkXCIgJiYgcm9vdCBpbnN0YW5jZW9mIFNoYWRvd1Jvb3QpIHtcblx0XHRcdHJvb3QuYWRvcHRlZFN0eWxlU2hlZXRzID0gbmV4dDtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikgZG9jdW1lbnQuYWRvcHRlZFN0eWxlU2hlZXRzID0gbmV4dDtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBhZG9wdFNoZWV0ID0gKGVsLCBiYWtlZCkgPT4ge1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB7XG5cdFx0Y29uc3QgbGlzdCA9IGFkb3B0ZWRMaXN0KGVsKTtcblx0XHRpZiAoIWxpc3QpIHJldHVybjtcblx0XHRpZiAobGlzdC5pbmNsdWRlcyhiYWtlZC5zaGVldCkpIHtcblx0XHRcdGJha2VkLmFkb3B0ZWQgPSB0cnVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0bGlzdC5wdXNoKGJha2VkLnNoZWV0KTtcblx0XHRcdGJha2VkLmFkb3B0ZWQgPSB0cnVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0YXNzaWduQWRvcHRlZChlbCwgWy4uLmxpc3QsIGJha2VkLnNoZWV0XSk7XG5cdFx0XHRiYWtlZC5hZG9wdGVkID0gdHJ1ZTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdH1cblx0aWYgKGJha2VkLnN0eWxlRWwgJiYgdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0aWYgKCFiYWtlZC5zdHlsZUVsLmlzQ29ubmVjdGVkKSBkb2N1bWVudC5oZWFkPy5hcHBlbmQoYmFrZWQuc3R5bGVFbCk7XG5cdFx0YmFrZWQuYWRvcHRlZCA9IHRydWU7XG5cdH1cbn07XG52YXIgdW5hZG9wdFNoZWV0ID0gKGVsLCBiYWtlZCkgPT4ge1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB7XG5cdFx0Y29uc3QgbGlzdCA9IGFkb3B0ZWRMaXN0KGVsKTtcblx0XHRpZiAobGlzdCkge1xuXHRcdFx0Y29uc3QgaWR4ID0gbGlzdC5pbmRleE9mKGJha2VkLnNoZWV0KTtcblx0XHRcdGlmIChpZHggIT09IC0xKSB0cnkge1xuXHRcdFx0XHRsaXN0LnNwbGljZShpZHgsIDEpO1xuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdGFzc2lnbkFkb3B0ZWQoZWwsIGxpc3QuZmlsdGVyKChzaGVldCkgPT4gc2hlZXQgIT09IGJha2VkLnNoZWV0KSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGJha2VkLnN0eWxlRWw/LnJlbW92ZSgpO1xuXHRiYWtlZC5hZG9wdGVkID0gZmFsc2U7XG59O1xudmFyIHdyaXRlQmFrZWRDc3MgPSAoYmFrZWQsIGNzc1RleHQpID0+IHtcblx0YmFrZWQuY3NzVGV4dCA9IGNzc1RleHQ7XG5cdGlmICghY3NzVGV4dCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoYmFrZWQuc2hlZXQgJiYgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCgpKSB0cnkge1xuXHRcdGJha2VkLnNoZWV0LnJlcGxhY2VTeW5jKGNzc1RleHQpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdGNvbnNvbGUud2FybihcIltzdHlsZS1saWJdIGJha2UgcmVwbGFjZVN5bmMgZmFpbGVkXCIsIGVycm9yKTtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblx0aWYgKGJha2VkLnN0eWxlRWwpIHtcblx0XHRiYWtlZC5zdHlsZUVsLnRleHRDb250ZW50ID0gY3NzVGV4dDtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxuXHRyZXR1cm4gZmFsc2U7XG59O1xudmFyIHJlbWVtYmVyQ2FjaGUgPSAoYmFrZWQsIGNhY2hlTXMpID0+IHtcblx0Y29uc3QgcHJldiA9IGJha2VkQ2FjaGUuZ2V0KGJha2VkLmNhY2hlS2V5KTtcblx0aWYgKHByZXY/LnRpbWVyKSBjbGVhclRpbWVvdXQocHJldi50aW1lcik7XG5cdGNvbnN0IGVudHJ5ID0ge1xuXHRcdGNzc1RleHQ6IGJha2VkLmNzc1RleHQsXG5cdFx0ZmluZ2VycHJpbnQ6IGJha2VkLmZpbmdlcnByaW50LFxuXHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0c2VsZWN0b3I6IGJha2VkLnNlbGVjdG9yLFxuXHRcdGV4cGlyZXM6IERhdGUubm93KCkgKyBjYWNoZU1zXG5cdH07XG5cdGlmIChjYWNoZU1zID4gMCAmJiB0eXBlb2Ygc2V0VGltZW91dCA9PT0gXCJmdW5jdGlvblwiKSBlbnRyeS50aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdGlmIChiYWtlZENhY2hlLmdldChiYWtlZC5jYWNoZUtleSkgPT09IGVudHJ5KSBiYWtlZENhY2hlLmRlbGV0ZShiYWtlZC5jYWNoZUtleSk7XG5cdH0sIGNhY2hlTXMpO1xuXHRiYWtlZENhY2hlLnNldChiYWtlZC5jYWNoZUtleSwgZW50cnkpO1xufTtcbnZhciBkcm9wQ2FjaGUgPSAoY2FjaGVLZXkpID0+IHtcblx0Y29uc3QgcHJldiA9IGJha2VkQ2FjaGUuZ2V0KGNhY2hlS2V5KTtcblx0aWYgKHByZXY/LnRpbWVyKSBjbGVhclRpbWVvdXQocHJldi50aW1lcik7XG5cdGJha2VkQ2FjaGUuZGVsZXRlKGNhY2hlS2V5KTtcbn07XG52YXIgY2xlYXJBbGxDYWNoZSA9ICgpID0+IHtcblx0Zm9yIChjb25zdCBlbnRyeSBvZiBiYWtlZENhY2hlLnZhbHVlcygpKSBpZiAoZW50cnkudGltZXIpIGNsZWFyVGltZW91dChlbnRyeS50aW1lcik7XG5cdGJha2VkQ2FjaGUuY2xlYXIoKTtcbn07XG52YXIgcGFya0Jha2VkID0gKGVsLCBjYWNoZU1zID0gREVGQVVMVF9DQUNIRV9NUykgPT4ge1xuXHRjb25zdCBiYWtlZCA9IGJha2VkU3R5bGVzLmdldChlbCk7XG5cdGlmICghYmFrZWQpIHJldHVybjtcblx0aWYgKGJha2VkLmFkb3B0ZWQpIHVuYWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0aWYgKGJha2VkLmNzc1RleHQpIHJlbWVtYmVyQ2FjaGUoYmFrZWQsIGNhY2hlTXMpO1xufTtcbnZhciByZXN1bWVCYWtlZCA9IChlbCwgY2FjaGVNcyA9IERFRkFVTFRfQ0FDSEVfTVMpID0+IHtcblx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoIWJha2VkIHx8ICFlbC5pc0Nvbm5lY3RlZCkgcmV0dXJuO1xuXHRjb25zdCBmaW5nZXJwcmludCA9IGJha2VUaGVtZUZpbmdlcnByaW50KHZvaWQgMCwgZWwpO1xuXHRjb25zdCBjYWNoZWQgPSBiYWtlZENhY2hlLmdldChiYWtlZC5jYWNoZUtleSk7XG5cdGlmICghYmFrZWQuY3NzVGV4dCAmJiBjYWNoZWQgJiYgY2FjaGVkLmZpbmdlcnByaW50ID09PSBmaW5nZXJwcmludCkge1xuXHRcdHdyaXRlQmFrZWRDc3MoYmFrZWQsIGNhY2hlZC5jc3NUZXh0KTtcblx0XHRiYWtlZC5maW5nZXJwcmludCA9IGNhY2hlZC5maW5nZXJwcmludDtcblx0fVxuXHRpZiAoIWJha2VkLmNzc1RleHQgfHwgYmFrZWQuZmluZ2VycHJpbnQgIT09IGZpbmdlcnByaW50KSB7XG5cdFx0YmFrZUNvbXB1dGVkU3R5bGUoZWwsIHtcblx0XHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0XHRjYWNoZU1zLFxuXHRcdFx0bGF5ZXI6IEJBS0VfTEFZRVJcblx0XHR9KTtcblx0XHRyZXR1cm47XG5cdH1cblx0YWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuYWRkKGVsKTtcbn07XG52YXIgYmFrZUlPID0gbnVsbDtcbnZhciBlbnN1cmVCYWtlSU8gPSAoKSA9PiB7XG5cdGlmIChiYWtlSU8gfHwgdHlwZW9mIEludGVyc2VjdGlvbk9ic2VydmVyID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gYmFrZUlPO1xuXHRiYWtlSU8gPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcblx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcblx0XHRcdGNvbnN0IGVsID0gZW50cnkudGFyZ2V0O1xuXHRcdFx0aWYgKCFiYWtlZFN0eWxlcy5oYXMoZWwpKSBjb250aW51ZTtcblx0XHRcdGlmIChlbnRyeS5pc0ludGVyc2VjdGluZyAmJiBlbC5pc0Nvbm5lY3RlZCkgcmVzdW1lQmFrZWQoZWwpO1xuXHRcdFx0ZWxzZSBwYXJrQmFrZWQoZWwpO1xuXHRcdH1cblx0fSwgeyB0aHJlc2hvbGQ6IDAgfSk7XG5cdHJldHVybiBiYWtlSU87XG59O1xudmFyIGVuc3VyZUJha2VkUmVjb3JkID0gKGVsLCBzZWxlY3RvciwgY2F0ZWdvcmllcywgbWVkaWEgPSBCQUtFX1NDUkVFTl9NRURJQSkgPT4ge1xuXHRsZXQgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoYmFrZWQpIHtcblx0XHRiYWtlZC5zZWxlY3RvciA9IHNlbGVjdG9yO1xuXHRcdGJha2VkLmNhdGVnb3JpZXMgPSBjYXRlZ29yaWVzO1xuXHRcdGJha2VkLm1lZGlhID0gbWVkaWE7XG5cdFx0YmFrZWQuY2FjaGVLZXkgPSBjYWNoZUtleUZvcihzZWxlY3RvciwgY2F0ZWdvcmllcywgbWVkaWEpO1xuXHRcdHJldHVybiBiYWtlZDtcblx0fVxuXHRjb25zdCBjYW5Db25zdHJ1Y3QgPSBzdXBwb3J0c0NvbnN0cnVjdGFibGVTdHlsZXNoZWV0KCk7XG5cdGJha2VkID0ge1xuXHRcdHNoZWV0OiBjYW5Db25zdHJ1Y3QgPyBuZXcgQ1NTU3R5bGVTaGVldCgpIDogbnVsbCxcblx0XHRzdHlsZUVsOiBjYW5Db25zdHJ1Y3QgfHwgdHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiID8gbnVsbCA6IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKSxcblx0XHRzZWxlY3Rvcixcblx0XHRjYXRlZ29yaWVzLFxuXHRcdGNzc1RleHQ6IFwiXCIsXG5cdFx0ZmluZ2VycHJpbnQ6IFwiXCIsXG5cdFx0YWRvcHRlZDogZmFsc2UsXG5cdFx0Y2FjaGVLZXk6IGNhY2hlS2V5Rm9yKHNlbGVjdG9yLCBjYXRlZ29yaWVzLCBtZWRpYSksXG5cdFx0bWVkaWFcblx0fTtcblx0aWYgKGJha2VkLnN0eWxlRWwpIHtcblx0XHRiYWtlZC5zdHlsZUVsLmRhdGFzZXQudXhCYWtlZCA9IFwiXCI7XG5cdFx0YmFrZWQuc3R5bGVFbC5kYXRhc2V0Lm93bmVyID0gXCJzdHlsZS1saWJcIjtcblx0fVxuXHRiYWtlZFN0eWxlcy5zZXQoZWwsIGJha2VkKTtcblx0ZW5zdXJlQmFrZUlPKCk/Lm9ic2VydmUoZWwpO1xuXHRyZXR1cm4gYmFrZWQ7XG59O1xudmFyIGZsdXNoUmViYWtlID0gKCkgPT4ge1xuXHRyZWJha2VRdWV1ZWQgPSBmYWxzZTtcblx0Y29uc3QgYmF0Y2ggPSBbLi4ucmViYWtlQmF0Y2hdO1xuXHRyZWJha2VCYXRjaC5jbGVhcigpO1xuXHRmb3IgKGNvbnN0IGVsIG9mIGJhdGNoKSB7XG5cdFx0aWYgKCFlbC5pc0Nvbm5lY3RlZCB8fCAhYmFrZWRTdHlsZXMuaGFzKGVsKSkgY29udGludWU7XG5cdFx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRcdGJha2VDb21wdXRlZFN0eWxlKGVsLCBiYWtlZCA/IHtcblx0XHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0XHRzZWxlY3RvcjogYmFrZWQuc2VsZWN0b3IsXG5cdFx0XHRtZWRpYTogYmFrZWQubWVkaWFcblx0XHR9IDoge30pO1xuXHR9XG59O1xudmFyIHNjaGVkdWxlUmViYWtlID0gKGVsKSA9PiB7XG5cdHJlYmFrZUJhdGNoLmFkZChlbCk7XG5cdGlmIChyZWJha2VRdWV1ZWQpIHJldHVybjtcblx0cmViYWtlUXVldWVkID0gdHJ1ZTtcblx0c2NoZWR1bGVyPy55aWVsZD8uKCk/LnRoZW4/LihmbHVzaFJlYmFrZSk7XG59O1xudmFyIGludmFsaWRhdGVCYWtlZFN0eWxlcyA9IChyZWFzb24gPSBcInRoZW1lXCIpID0+IHtcblx0Y29uc3QgZmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCgpO1xuXHRpZiAocmVhc29uICE9PSBcImZvcmNlXCIgJiYgZmluZ2VycHJpbnQgPT09IGxhc3RGaW5nZXJwcmludCAmJiBsYXN0RmluZ2VycHJpbnQpIHJldHVybjtcblx0bGFzdEZpbmdlcnByaW50ID0gZmluZ2VycHJpbnQ7XG5cdGNsZWFyQWxsQ2FjaGUoKTtcblx0Zm9yIChjb25zdCBlbCBvZiBbLi4uYmFrZWRMaXZlXSkge1xuXHRcdGNvbnN0IGJha2VkID0gYmFrZWRTdHlsZXMuZ2V0KGVsKTtcblx0XHRpZiAoIWJha2VkKSB7XG5cdFx0XHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHR1bmFkb3B0U2hlZXQoZWwsIGJha2VkKTtcblx0XHRiYWtlZC5jc3NUZXh0ID0gXCJcIjtcblx0XHRiYWtlZC5maW5nZXJwcmludCA9IFwiXCI7XG5cdFx0c2NoZWR1bGVSZWJha2UoZWwpO1xuXHR9XG59O1xudmFyIGVuc3VyZUJha2VJbnZhbGlkYXRpb24gPSAoKSA9PiB7XG5cdGlmIChpbnZhbGlkYXRpb25SZWFkeSB8fCB0eXBlb2YgZG9jdW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0aW52YWxpZGF0aW9uUmVhZHkgPSB0cnVlO1xuXHRsYXN0RmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCgpO1xuXHRyZWdpc3RlclN0eWxlVHJlZUhvb2soKGhvc3QpID0+IHtcblx0XHRpZiAoYmFrZVRoZW1lRmluZ2VycHJpbnQoKSAhPT0gbGFzdEZpbmdlcnByaW50KSB7XG5cdFx0XHRpbnZhbGlkYXRlQmFrZWRTdHlsZXMoXCJzdHlsZS10cmVlXCIpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRpZiAoaG9zdCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIGJha2VkU3R5bGVzLmhhcyhob3N0KSkgc2NoZWR1bGVSZWJha2UoaG9zdCk7XG5cdH0pO1xuXHR0cnkge1xuXHRcdG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IGludmFsaWRhdGVCYWtlZFN0eWxlcyhcInRoZW1lLWF0dHJcIikpLm9ic2VydmUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LCB7XG5cdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uU1RZTEVfVEhFTUVfT0JTRVJWRV9BVFRSU11cblx0XHR9KTtcblx0fSBjYXRjaCB7fVxuXHR0cnkge1xuXHRcdChtYXRjaE1lZGlhPy4oXCIocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspXCIpKT8uYWRkRXZlbnRMaXN0ZW5lcj8uKFwiY2hhbmdlXCIsICgpID0+IGludmFsaWRhdGVCYWtlZFN0eWxlcyhcImNvbG9yLXNjaGVtZVwiKSk7XG5cdH0gY2F0Y2gge31cbn07XG52YXIgYmFrZUNvbXB1dGVkU3R5bGUgPSAoZWwsIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRpZiAoIWVsIHx8IGVsLm5vZGVUeXBlICE9PSAxKSByZXR1cm4gbnVsbDtcblx0aWYgKHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBudWxsO1xuXHRlbnN1cmVCYWtlSW52YWxpZGF0aW9uKCk7XG5cdGNvbnN0IGNhdGVnb3JpZXMgPSBub3JtYWxpemVDYXRlZ29yaWVzKG9wdGlvbnMuY2F0ZWdvcmllcyk7XG5cdGNvbnN0IGxheWVyID0gb3B0aW9ucy5sYXllciB8fCBcInV4LWJha2VkXCI7XG5cdGNvbnN0IGNhY2hlTXMgPSBvcHRpb25zLmNhY2hlTXMgPz8gM2U0O1xuXHRjb25zdCBtZWRpYSA9IG9wdGlvbnMubWVkaWEgPT09IHZvaWQgMCA/IEJBS0VfU0NSRUVOX01FRElBIDogb3B0aW9ucy5tZWRpYTtcblx0Y29uc3Qgc2VsZWN0b3IgPSBvcHRpb25zLnNlbGVjdG9yPy50cmltKCkgfHwgZW5zdXJlU3R5bGVTY29wZVNlbGVjdG9yKGVsKTtcblx0Y29uc3QgZmluZ2VycHJpbnQgPSBiYWtlVGhlbWVGaW5nZXJwcmludCh2b2lkIDAsIGVsKTtcblx0Y29uc3QgYmFrZWQgPSBlbnN1cmVCYWtlZFJlY29yZChlbCwgc2VsZWN0b3IsIGNhdGVnb3JpZXMsIG1lZGlhKTtcblx0YmFrZWQuZmluZ2VycHJpbnQgPSBmaW5nZXJwcmludDtcblx0Y29uc3QgY2FjaGVkID0gYmFrZWRDYWNoZS5nZXQoYmFrZWQuY2FjaGVLZXkpO1xuXHRsZXQgY3NzVGV4dCA9IFwiXCI7XG5cdGlmIChjYWNoZWQgJiYgY2FjaGVkLmZpbmdlcnByaW50ID09PSBmaW5nZXJwcmludCAmJiBjYWNoZWQuY3NzVGV4dCkgY3NzVGV4dCA9IGNhY2hlZC5jc3NUZXh0O1xuXHRlbHNlIHtcblx0XHRjb25zdCBjcyA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRcdGNzc1RleHQgPSBidWlsZEJha2VkQ3NzVGV4dChzZWxlY3RvciwgY29sbGVjdEJha2VkRGVjbGFyYXRpb25zKGNzLCBjYXRlZ29yaWVzKSwgbGF5ZXIsIG1lZGlhKTtcblx0fVxuXHRpZiAoIWNzc1RleHQpIHtcblx0XHR1bmFkb3B0U2hlZXQoZWwsIGJha2VkKTtcblx0XHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0XHRyZXR1cm4gYmFrZWQ7XG5cdH1cblx0d3JpdGVCYWtlZENzcyhiYWtlZCwgY3NzVGV4dCk7XG5cdHJlbWVtYmVyQ2FjaGUoYmFrZWQsIGNhY2hlTXMpO1xuXHRpZiAoaXNFbGVtZW50VmlzaWJsZShlbCkpIHtcblx0XHRhZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWRMaXZlLmFkZChlbCk7XG5cdH0gZWxzZSB7XG5cdFx0dW5hZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWRMaXZlLmRlbGV0ZShlbCk7XG5cdH1cblx0cmV0dXJuIGJha2VkO1xufTtcbnZhciB1bmJha2VDb21wdXRlZFN0eWxlID0gKGVsLCBrZWVwQ2FjaGUgPSB0cnVlKSA9PiB7XG5cdGlmICghZWwpIHJldHVybjtcblx0Y29uc3QgYmFrZWQgPSBiYWtlZFN0eWxlcy5nZXQoZWwpO1xuXHRpZiAoIWJha2VkKSByZXR1cm47XG5cdHVuYWRvcHRTaGVldChlbCwgYmFrZWQpO1xuXHRiYWtlZExpdmUuZGVsZXRlKGVsKTtcblx0YmFrZUlPPy51bm9ic2VydmUoZWwpO1xuXHRpZiAoa2VlcENhY2hlICYmIGJha2VkLmNzc1RleHQpIHJlbWVtYmVyQ2FjaGUoYmFrZWQsIERFRkFVTFRfQ0FDSEVfTVMpO1xuXHRlbHNlIGRyb3BDYWNoZShiYWtlZC5jYWNoZUtleSk7XG5cdGJha2VkU3R5bGVzLmRlbGV0ZShlbCk7XG59O1xudmFyIHJlYmFrZUNvbXB1dGVkU3R5bGUgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0aWYgKCFlbCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IGJha2VkID0gYmFrZWRTdHlsZXMuZ2V0KGVsKTtcblx0aWYgKGJha2VkKSB7XG5cdFx0dW5hZG9wdFNoZWV0KGVsLCBiYWtlZCk7XG5cdFx0YmFrZWQuY3NzVGV4dCA9IFwiXCI7XG5cdFx0ZHJvcENhY2hlKGJha2VkLmNhY2hlS2V5KTtcblx0fVxuXHRyZXR1cm4gYmFrZUNvbXB1dGVkU3R5bGUoZWwsIG9wdGlvbnMgPz8gKGJha2VkID8ge1xuXHRcdGNhdGVnb3JpZXM6IGJha2VkLmNhdGVnb3JpZXMsXG5cdFx0c2VsZWN0b3I6IGJha2VkLnNlbGVjdG9yLFxuXHRcdG1lZGlhOiBiYWtlZC5tZWRpYVxuXHR9IDoge30pKTtcbn07XG52YXIgZ2V0QmFrZWRTdHlsZSA9IChlbCkgPT4gZWwgPyBiYWtlZFN0eWxlcy5nZXQoZWwpIDogdm9pZCAwO1xudmFyIGJha2VTY3JlZW5Db2xvcnMgPSAocm9vdCwgb3B0aW9ucyA9IHt9KSA9PiB7XG5cdGNvbnN0IG9wdHMgPSB7XG5cdFx0bWVkaWE6IEJBS0VfU0NSRUVOX01FRElBLFxuXHRcdHBpZXJjZVNoYWRvdzogb3B0aW9ucy5waWVyY2VTaGFkb3cgIT09IGZhbHNlLFxuXHRcdC4uLm9wdGlvbnNcblx0fTtcblx0Y29uc3QgaG9zdHMgPSBjb2xsZWN0QmFrZVNjcmVlbkhvc3RzKHJvb3QpO1xuXHRjb25zdCBleHRyYXMgPSBjb2xsZWN0QmFrZUFsc29Ib3N0cyhyb290LCBvcHRzLmFsc28gPz8gYmFrZUFsc29RdWVyaWVzRm9yKHJvb3QpLCBvcHRzLnBpZXJjZVNoYWRvdyAhPT0gZmFsc2UpO1xuXHRjb25zdCBvdXQgPSBbXTtcblx0Y29uc3QgZm9sbG93ZXJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0Zm9yIChjb25zdCBlbCBvZiBob3N0cykge1xuXHRcdGNvbnN0IGJha2VkID0gYmFrZUNvbXB1dGVkU3R5bGUoZWwsIG9wdHMpO1xuXHRcdGlmIChiYWtlZCkgb3V0LnB1c2goYmFrZWQpO1xuXHR9XG5cdGZvciAoY29uc3QgeyBlbCwgc2VsZWN0b3IgfSBvZiBleHRyYXMpIHtcblx0XHRpZiAoaG9zdHMuaW5jbHVkZXMoZWwpKSBjb250aW51ZTtcblx0XHRjb25zdCBiYWtlZCA9IGJha2VDb21wdXRlZFN0eWxlKGVsLCB7XG5cdFx0XHQuLi5vcHRzLFxuXHRcdFx0c2VsZWN0b3Jcblx0XHR9KTtcblx0XHRpZiAoYmFrZWQpIG91dC5wdXNoKGJha2VkKTtcblx0XHRmb2xsb3dlcnMuYWRkKGVsKTtcblx0fVxuXHRpZiAocm9vdCkge1xuXHRcdGNvbnN0IHByZXYgPSBiYWtlZEZvbGxvd2Vycy5nZXQocm9vdCk7XG5cdFx0aWYgKHByZXYpIHtcblx0XHRcdGZvciAoY29uc3QgZWwgb2YgcHJldikgaWYgKCFmb2xsb3dlcnMuaGFzKGVsKSAmJiAhaG9zdHMuaW5jbHVkZXMoZWwpKSB1bmJha2VDb21wdXRlZFN0eWxlKGVsLCB0cnVlKTtcblx0XHR9XG5cdFx0aWYgKGZvbGxvd2Vycy5zaXplKSBiYWtlZEZvbGxvd2Vycy5zZXQocm9vdCwgZm9sbG93ZXJzKTtcblx0XHRlbHNlIGJha2VkRm9sbG93ZXJzLmRlbGV0ZShyb290KTtcblx0fVxuXHRyZXR1cm4gb3V0O1xufTtcbnZhciB1bmJha2VTY3JlZW5Db2xvcnMgPSAocm9vdCwga2VlcENhY2hlID0gdHJ1ZSkgPT4ge1xuXHRpZiAoIXJvb3QpIHJldHVybjtcblx0Y29uc3QgZm9sbG93ZXJzID0gYmFrZWRGb2xsb3dlcnMuZ2V0KHJvb3QpO1xuXHRiYWtlZEZvbGxvd2Vycy5kZWxldGUocm9vdCk7XG5cdGZvciAoY29uc3QgZWwgb2YgY29sbGVjdEJha2VTY3JlZW5Ib3N0cyhyb290KSkgdW5iYWtlQ29tcHV0ZWRTdHlsZShlbCwga2VlcENhY2hlKTtcblx0aWYgKGZvbGxvd2VycykgZm9yIChjb25zdCBlbCBvZiBmb2xsb3dlcnMpIHVuYmFrZUNvbXB1dGVkU3R5bGUoZWwsIGtlZXBDYWNoZSk7XG59O1xudmFyIHNjaGVkdWxlQmFrZVNjcmVlbkNvbG9ycyA9IChyb290LCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IHJ1biA9IChyZXRyeU1pc3MgPSB0cnVlKSA9PiB7XG5cdFx0YmFrZVNjcmVlbkNvbG9ycyhyb290LCBvcHRpb25zKTtcblx0XHRpZiAoIXJldHJ5TWlzcyB8fCAhcm9vdCkgcmV0dXJuO1xuXHRcdGNvbnN0IHF1ZXJpZXMgPSBvcHRpb25zPy5hbHNvID8/IGJha2VBbHNvUXVlcmllc0Zvcihyb290KTtcblx0XHRjb25zdCBwaWVyY2UgPSBvcHRpb25zPy5waWVyY2VTaGFkb3cgIT09IGZhbHNlO1xuXHRcdGlmICghcXVlcmllcy5sZW5ndGgpIHJldHVybjtcblx0XHRpZiAocXVlcmllcy5zb21lKChzZWwpID0+ICEocGllcmNlID8gcXVlcnlGaXJzdERlZXAocm9vdCwgc2VsKSA6IHJvb3QucXVlcnlTZWxlY3RvcihzZWwpKSkgJiYgdHlwZW9mIHJlcXVlc3RBbmltYXRpb25GcmFtZSA9PT0gXCJmdW5jdGlvblwiKSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcnVuKGZhbHNlKSk7XG5cdH07XG5cdGlmICghcm9vdCB8fCB0eXBlb2YgcmVxdWVzdEFuaW1hdGlvbkZyYW1lICE9PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRydW4oZmFsc2UpO1xuXHRcdHJldHVybjtcblx0fVxuXHRyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcnVuKHRydWUpKTtcbn07XG5cbi8vIHNyYy9jb21wb25lbnQudHNcbnZhciBzeW5jQWRvcHRlZFNoZWV0c1RvU2hhZG93ID0gKGJUbykgPT4ge1xuXHRjb25zdCByb290ID0gYlRvPy5zaGFkb3dSb290O1xuXHRpZiAoIXJvb3QpIHJldHVybjtcblx0Y29uc3QgYWRvcHRlZFNoZWV0cyA9IGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLmdldChiVG8pIHx8IFtdO1xuXHRmb3IgKGNvbnN0IHNoZWV0IG9mIGFkb3B0ZWRTaGVldHMpIGVuc3VyZUFkb3B0ZWRTaGVldENvbnRlbnQoc2hlZXQpO1xuXHR0cnkge1xuXHRcdGNvbnN0IGxpdmUgPSByb290LmFkb3B0ZWRTdHlsZVNoZWV0cyB8fCBbXTtcblx0XHRyb290LmFkb3B0ZWRTdHlsZVNoZWV0cyA9IFsuLi5hZG9wdGVkU2hlZXRzLmZpbHRlcigocykgPT4gIWxpdmUuaW5jbHVkZXMocykpLCAuLi4vKiBAX19QVVJFX18gKi8gbmV3IFNldChbLi4ubGl2ZV0pXTtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBhZGRBZG9wdGVkU2hlZXRUb0VsZW1lbnQgPSAoYlRvLCBzaGVldCkgPT4ge1xuXHRsZXQgYWRvcHRlZFNoZWV0cyA9IGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLmdldChiVG8pO1xuXHRpZiAoIWFkb3B0ZWRTaGVldHMpIGFkb3B0ZWRTdHlsZVNoZWV0c0NhY2hlLnNldChiVG8sIGFkb3B0ZWRTaGVldHMgPSBbXSk7XG5cdGlmIChzaGVldCAmJiBhZG9wdGVkU2hlZXRzLmluZGV4T2Yoc2hlZXQpIDwgMCkgYWRvcHRlZFNoZWV0cy5wdXNoKHNoZWV0KTtcblx0ZW5zdXJlQWRvcHRlZFNoZWV0Q29udGVudChzaGVldCk7XG5cdHN5bmNBZG9wdGVkU2hlZXRzVG9TaGFkb3coYlRvKTtcbn07XG52YXIgZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2sgPSAoYlRvLCBjc3NUZXh0KSA9PiB7XG5cdGNvbnN0IHJvb3QgPSBiVG8/LnNoYWRvd1Jvb3Q7XG5cdGlmICghcm9vdCB8fCAhY3NzVGV4dCkgcmV0dXJuIG51bGw7XG5cdGxldCBzdHlsZSA9IHJvb3QucXVlcnlTZWxlY3Rvcj8uKGBzdHlsZVske0hPU1RfQ1NTX0ZBTExCQUNLfV1gKTtcblx0aWYgKCFzdHlsZSkge1xuXHRcdHN0eWxlID0gbG9hZElubGluZVN0eWxlKGNzc1RleHQsIHJvb3QsIFwiXCIpO1xuXHRcdGlmIChzdHlsZSkgc3R5bGUuc2V0QXR0cmlidXRlKEhPU1RfQ1NTX0ZBTExCQUNLLCBcIlwiKTtcblx0fSBlbHNlIGlmIChzdHlsZS50ZXh0Q29udGVudCAhPT0gY3NzVGV4dCkgc3R5bGUudGV4dENvbnRlbnQgPSBjc3NUZXh0O1xuXHRyZXR1cm4gc3R5bGU7XG59O1xudmFyIHJlaHlkcmF0ZUFkb3B0ZWRTdHlsZVNoZWV0cyA9IChyb290ID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQgOiBudWxsKSA9PiB7XG5cdGlmICghcm9vdCkgcmV0dXJuO1xuXHRjb25zdCByZXN0b3JlID0gKGhvc3QpID0+IHtcblx0XHRpZiAoIWhvc3Q/LnNoYWRvd1Jvb3QpIHJldHVybjtcblx0XHRlbnN1cmVTaGFkb3dDc3NGYWxsYmFjayhob3N0LCBob3N0Q3NzVGV4dChob3N0KSk7XG5cdFx0c3luY0Fkb3B0ZWRTaGVldHNUb1NoYWRvdyhob3N0KTtcblx0fTtcblx0aWYgKHJvb3Qubm9kZVR5cGUgPT09IDEpIHJlc3RvcmUocm9vdCk7XG5cdGNvbnN0IHZpc2l0ID0gKG5vZGUpID0+IHtcblx0XHRsZXQgY2hpbGRyZW4gPSBbXTtcblx0XHR0cnkge1xuXHRcdFx0Y2hpbGRyZW4gPSBub2RlLnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBob3N0ID0gY2hpbGRyZW5baV07XG5cdFx0XHRpZiAoaG9zdC5zaGFkb3dSb290KSB7XG5cdFx0XHRcdHJlc3RvcmUoaG9zdCk7XG5cdFx0XHRcdHZpc2l0KGhvc3Quc2hhZG93Um9vdCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHR2aXNpdChyb290KTtcbn07XG52YXIgaG9zdENzc1RleHQgPSAoYlRvKSA9PiB7XG5cdGNvbnN0IHNyYyA9IGJUbz8uc3R5bGVzO1xuXHRpZiAodHlwZW9mIHNyYyA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIHNyYztcblx0aWYgKHR5cGVvZiBzcmMgPT09IFwiZnVuY3Rpb25cIikgdHJ5IHtcblx0XHRjb25zdCBvdXQgPSBzcmMuY2FsbChiVG8pO1xuXHRcdGlmICh0eXBlb2Ygb3V0ID09PSBcInN0cmluZ1wiKSByZXR1cm4gb3V0O1xuXHRcdHJldHVybiBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KG91dCk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cdHJldHVybiBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KHNyYyk7XG59O1xudmFyIGVuc3VyZUhvc3RTdHlsZXMgPSAoYlRvKSA9PiB7XG5cdGlmICghYlRvKSByZXR1cm47XG5cdGlmIChiVG8uc3R5bGVzICE9IG51bGwpIGxvYWRDYWNoZWRTdHlsZXMoYlRvLCBiVG8uc3R5bGVzKTtcblx0c3luY0Fkb3B0ZWRTaGVldHNUb1NoYWRvdyhiVG8pO1xuXHRlbnN1cmVTaGFkb3dDc3NGYWxsYmFjayhiVG8sIGhvc3RDc3NUZXh0KGJUbykpO1xufTtcbnZhciBzdHlsZUZsdXNoQmF0Y2ggPSBbXTtcbnZhciBzdHlsZUZsdXNoU2NoZWR1bGVkID0gZmFsc2U7XG52YXIgc2NoZWR1bGVFbnN1cmVIb3N0U3R5bGVzID0gKGJUbykgPT4ge1xuXHRpZiAoIWJUbyB8fCAhKGJUbyBpbnN0YW5jZW9mIEVsZW1lbnQpIHx8IHN0eWxlRmx1c2hQZW5kaW5nLmhhcyhiVG8pKSByZXR1cm47XG5cdHN0eWxlRmx1c2hQZW5kaW5nLmFkZChiVG8pO1xuXHRzdHlsZUZsdXNoQmF0Y2gucHVzaChiVG8pO1xuXHRpZiAoc3R5bGVGbHVzaFNjaGVkdWxlZCkgcmV0dXJuO1xuXHRzdHlsZUZsdXNoU2NoZWR1bGVkID0gdHJ1ZTtcblx0c2NoZWR1bGVyPy55aWVsZD8uKCk/LnRoZW4/LigoKSA9PiB7XG5cdFx0c3R5bGVGbHVzaFNjaGVkdWxlZCA9IGZhbHNlO1xuXHRcdGNvbnN0IGJhdGNoID0gc3R5bGVGbHVzaEJhdGNoO1xuXHRcdHN0eWxlRmx1c2hCYXRjaCA9IFtdO1xuXHRcdGZvciAoY29uc3QgaG9zdCBvZiBiYXRjaCkge1xuXHRcdFx0c3R5bGVGbHVzaFBlbmRpbmcuZGVsZXRlKGhvc3QpO1xuXHRcdFx0aWYgKGhvc3QuaXNDb25uZWN0ZWQpIGVuc3VyZUhvc3RTdHlsZXMoaG9zdCk7XG5cdFx0fVxuXHR9KTtcbn07XG5yZWdpc3RlclN0eWxlVHJlZUhvb2soKGVsKSA9PiBzY2hlZHVsZUVuc3VyZUhvc3RTdHlsZXMoZWwpKTtcbnZhciBsb2FkQ2FjaGVkU3R5bGVzID0gKGJUbywgc3JjKSA9PiB7XG5cdGlmICghc3JjKSByZXR1cm4gbnVsbDtcblx0bGV0IHJlc29sdmVkU3JjID0gc3JjO1xuXHRpZiAodHlwZW9mIHNyYyA9PSBcImZ1bmN0aW9uXCIpIHRyeSB7XG5cdFx0Y29uc3Qgd2VhayA9IG5ldyBXZWFrUmVmKGJUbyk7XG5cdFx0cmVzb2x2ZWRTcmMgPSBzcmMuY2FsbChiVG8sIHdlYWspO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Y29uc29sZS53YXJuKFwiRXJyb3IgY2FsbGluZyBzdHlsZXMgZnVuY3Rpb246XCIsIGUpO1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cdGlmIChyZXNvbHZlZFNyYyAmJiB0eXBlb2YgQ1NTU3R5bGVTaGVldCAhPSBcInVuZGVmaW5lZFwiICYmIHJlc29sdmVkU3JjIGluc3RhbmNlb2YgQ1NTU3R5bGVTaGVldCkge1xuXHRcdGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHJlc29sdmVkU3JjKTtcblx0XHRyZXR1cm4gZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCBjc3NUZXh0Rm9yQWRvcHRlZFNoZWV0KHJlc29sdmVkU3JjKSk7XG5cdH1cblx0aWYgKHJlc29sdmVkU3JjIGluc3RhbmNlb2YgUHJvbWlzZSkge1xuXHRcdHJlc29sdmVkU3JjLnRoZW4oKHJlc3VsdCkgPT4ge1xuXHRcdFx0aWYgKHJlc3VsdCBpbnN0YW5jZW9mIENTU1N0eWxlU2hlZXQpIGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHJlc3VsdCk7XG5cdFx0XHRlbHNlIGlmIChyZXN1bHQgIT0gbnVsbCkgbG9hZENhY2hlZFN0eWxlcyhiVG8sIHJlc3VsdCk7XG5cdFx0fSkuY2F0Y2goKGUpID0+IHtcblx0XHRcdGNvbnNvbGUud2FybihcIkVycm9yIGxvYWRpbmcgYWRvcHRlZCBzdHlsZXNoZWV0OlwiLCBlKTtcblx0XHR9KTtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXHRpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIgfHwgcmVzb2x2ZWRTcmMgaW5zdGFuY2VvZiBCbG9iIHx8IHJlc29sdmVkU3JjIGluc3RhbmNlb2YgRmlsZSkge1xuXHRcdGNvbnN0IGFkb3B0ZWQgPSBsb2FkQXNBZG9wdGVkKHJlc29sdmVkU3JjLCBcIlwiKTtcblx0XHRpZiAoYWRvcHRlZCkge1xuXHRcdFx0Y29uc3QgYWRkQWRvcHRlZFNoZWV0ID0gKHNoZWV0KSA9PiB7XG5cdFx0XHRcdGFkZEFkb3B0ZWRTaGVldFRvRWxlbWVudChiVG8sIHNoZWV0KTtcblx0XHRcdH07XG5cdFx0XHRpZiAoYWRvcHRlZCBpbnN0YW5jZW9mIFByb21pc2UpIHtcblx0XHRcdFx0YWRvcHRlZC50aGVuKChzaGVldCkgPT4ge1xuXHRcdFx0XHRcdGFkZEFkb3B0ZWRTaGVldChzaGVldCk7XG5cdFx0XHRcdFx0ZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCB0eXBlb2YgcmVzb2x2ZWRTcmMgPT0gXCJzdHJpbmdcIiA/IHJlc29sdmVkU3JjIDogY3NzVGV4dEZvckFkb3B0ZWRTaGVldChzaGVldCkpO1xuXHRcdFx0XHR9KS5jYXRjaCgoZSkgPT4ge1xuXHRcdFx0XHRcdGNvbnNvbGUud2FybihcIkVycm9yIGxvYWRpbmcgYWRvcHRlZCBzdHlsZXNoZWV0OlwiLCBlKTtcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0YWRkQWRvcHRlZFNoZWV0KGFkb3B0ZWQpO1xuXHRcdFx0XHRyZXR1cm4gZW5zdXJlU2hhZG93Q3NzRmFsbGJhY2soYlRvLCB0eXBlb2YgcmVzb2x2ZWRTcmMgPT0gXCJzdHJpbmdcIiA/IHJlc29sdmVkU3JjIDogY3NzVGV4dEZvckFkb3B0ZWRTaGVldChhZG9wdGVkKSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHNvdXJjZSA9IHR5cGVvZiBzcmMgPT0gXCJmdW5jdGlvblwiIHx8IHR5cGVvZiBzcmMgPT0gXCJvYmplY3RcIiA/IHN0eWxlRWxlbWVudENhY2hlIDogc3R5bGVDYWNoZTtcblx0Y29uc3QgY2FjaGVkID0gc291cmNlLmdldChzcmMpO1xuXHRsZXQgc3R5bGVFbGVtZW50ID0gY2FjaGVkPy5zdHlsZUVsZW1lbnQ7XG5cdGxldCB2YXJzID0gY2FjaGVkPy52YXJzO1xuXHRpZiAoIWNhY2hlZCkge1xuXHRcdGxldCBzdHlsZXMgPSBgYDtcblx0XHRsZXQgcHJvcHMgPSBbXTtcblx0XHRpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIpIHN0eWxlcyA9IHJlc29sdmVkU3JjIHx8IFwiXCI7XG5cdFx0ZWxzZSBpZiAodHlwZW9mIHJlc29sdmVkU3JjID09IFwib2JqZWN0XCIgJiYgcmVzb2x2ZWRTcmMgIT0gbnVsbCkge1xuXHRcdFx0aWYgKHJlc29sdmVkU3JjIGluc3RhbmNlb2YgSFRNTFN0eWxlRWxlbWVudCkgc3R5bGVFbGVtZW50ID0gcmVzb2x2ZWRTcmM7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0c3R5bGVzID0gdHlwZW9mIHJlc29sdmVkU3JjLmNzcyA9PSBcInN0cmluZ1wiID8gcmVzb2x2ZWRTcmMuY3NzIDogdHlwZW9mIHJlc29sdmVkU3JjID09IFwic3RyaW5nXCIgPyByZXNvbHZlZFNyYyA6IFN0cmluZyhyZXNvbHZlZFNyYyk7XG5cdFx0XHRcdHByb3BzID0gcmVzb2x2ZWRTcmM/LnByb3BzID8/IHByb3BzO1xuXHRcdFx0XHR2YXJzID0gcmVzb2x2ZWRTcmM/LnZhcnMgPz8gdmFycztcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKCFzdHlsZUVsZW1lbnQgJiYgc3R5bGVzKSBzdHlsZUVsZW1lbnQgPSBsb2FkSW5saW5lU3R5bGUoc3R5bGVzLCBiVG8sIFwidXgtbGF5ZXJcIik7XG5cdFx0c291cmNlLnNldChzcmMsIHtcblx0XHRcdGNzczogc3R5bGVzLFxuXHRcdFx0cHJvcHMsXG5cdFx0XHR2YXJzLFxuXHRcdFx0c3R5bGVFbGVtZW50XG5cdFx0fSk7XG5cdH1cblx0cmV0dXJuIHN0eWxlRWxlbWVudDtcbn07XG5cbi8vIHNyYy9iaW5kLnRzXG52YXIgaXNMaW5rZXJMaWtlID0gKHZhbHVlKSA9PiAhIXZhbHVlICYmIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJiBcInJlZlwiIGluIHZhbHVlICYmIHR5cGVvZiB2YWx1ZT8udW5iaW5kID09PSBcImZ1bmN0aW9uXCI7XG52YXIgYmluZFdpdGggPSAoZWwsIHByb3AsIHZhbHVlLCBoYW5kbGVyKSA9PiB7XG5cdGNvbnN0IGxpbmtlciA9IGlzTGlua2VyTGlrZSh2YWx1ZSkgPyB2YWx1ZSA6IG51bGw7XG5cdGlmIChsaW5rZXIpIHtcblx0XHRsaW5rZXIuYmluZD8uKCk7XG5cdFx0dmFsdWUgPSBsaW5rZXIucmVmO1xuXHR9XG5cdGhhbmRsZXI/LihlbCwgcHJvcCwgdmFsdWUpO1xuXHRjb25zdCB3ZWwgPSB0b1JlZihlbCk7XG5cdGNvbnN0IHd2ID0gdG9SZWYodmFsdWUpO1xuXHRjb25zdCB1biA9IGFmZmVjdGVkPy4oW3ZhbHVlLCBcInZhbHVlXCJdLCAoY3VycikgPT4ge1xuXHRcdGNvbnN0IGVsZW1lbnRSZWYgPSBkZXJlZih3ZWwpO1xuXHRcdGNvbnN0IHZhbHVlUmVmID0gZGVyZWYod3YpO1xuXHRcdGNvbnN0IHYgPSAkZ2V0VmFsdWUodmFsdWVSZWYpID8/ICRnZXRWYWx1ZShjdXJyKTtcblx0XHRoYW5kbGVyPy4oZWxlbWVudFJlZiwgcHJvcCwgdik7XG5cdH0pO1xuXHRjb25zdCB1bnN1YiA9ICgpID0+IHtcblx0XHRsaW5rZXI/LnVuYmluZD8uKCk7XG5cdFx0dW4/LigpO1xuXHR9O1xuXHRhZGRUb0NhbGxDaGFpbih2YWx1ZSwgU3ltYm9sLmRpc3Bvc2UsIHVuc3ViKTtcblx0cmV0dXJuIHVuc3ViO1xufTtcblxuLy8gc3JjL0FuaW1hdGFibGUudHNcbnZhciBhbmltYXRhYmxlSWQgPSAwO1xudmFyIG9uU2Nyb2xsID0gKG8gPSB7fSkgPT4gKHtcblx0a2luZDogXCJzY3JvbGxcIixcblx0Li4ub1xufSk7XG52YXIgb25WaWV3ID0gKG8gPSB7fSkgPT4gKHtcblx0a2luZDogXCJ2aWV3XCIsXG5cdC4uLm9cbn0pO1xudmFyIEFuaW1hdGFibGVWYWx1ZSA9IGNsYXNzIHtcblx0W0FOSU1BVEFCTEVfQlJBTkRdID0gdHJ1ZTtcblx0aWQgPSBhbmltYXRhYmxlSWQrKztcblx0I3N0ZXBzO1xuXHQjb3B0aW9ucztcblx0I2N1cnJlbnQ7XG5cdCNzdWJzY3JpYmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdCNhdHRhY2htZW50cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdCNyZXNvbHZlRWxlbWVudFJlZih2LCBzZWxmKSB7XG5cdFx0aWYgKHYgPT0gbnVsbCB8fCB2ID09PSBcInNlbGZcIikgcmV0dXJuIHNlbGY7XG5cdFx0aWYgKHYgPT09IFwicm9vdFwiKSByZXR1cm4gc2VsZi5vd25lckRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgPz8gc2VsZi5vd25lckRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcblx0XHRpZiAodHlwZW9mIHYgPT09IFwib2JqZWN0XCIgJiYgXCJ2YWx1ZVwiIGluIHYgJiYgISh2IGluc3RhbmNlb2YgRWxlbWVudCkpIHJldHVybiB2LnZhbHVlID8/IHNlbGY7XG5cdFx0cmV0dXJuIHY7XG5cdH1cblx0I2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWwpIHtcblx0XHRmb3IgKGxldCBub2RlID0gZWwucGFyZW50RWxlbWVudDsgbm9kZTsgbm9kZSA9IG5vZGUucGFyZW50RWxlbWVudCkge1xuXHRcdFx0Y29uc3QgcyA9IGdldENvbXB1dGVkU3R5bGUobm9kZSk7XG5cdFx0XHRpZiAoLyhhdXRvfHNjcm9sbHxvdmVybGF5KS8udGVzdChzLm92ZXJmbG93ICsgcy5vdmVyZmxvd1ggKyBzLm92ZXJmbG93WSkpIHJldHVybiBub2RlO1xuXHRcdH1cblx0XHRyZXR1cm4gZWwub3duZXJEb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50ID8/IGVsLm93bmVyRG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuXHR9XG5cdCNjcmVhdGVUaW1lbGluZShlbGVtZW50LCB0cmlnZ2VyKSB7XG5cdFx0Y29uc3Qgd2luID0gZWxlbWVudC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3ID8/IGdsb2JhbFRoaXM7XG5cdFx0aWYgKGlzU2Nyb2xsRHJpdmVuKHRyaWdnZXIpKSB7XG5cdFx0XHRjb25zdCBTY3JvbGxUaW1lbGluZUN0b3IgPSB3aW4uU2Nyb2xsVGltZWxpbmU7XG5cdFx0XHRpZiAodHlwZW9mIFNjcm9sbFRpbWVsaW5lQ3RvciAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gbnVsbDtcblx0XHRcdHJldHVybiBuZXcgU2Nyb2xsVGltZWxpbmVDdG9yKHtcblx0XHRcdFx0c291cmNlOiB0cmlnZ2VyLnNvdXJjZSA9PT0gXCJuZWFyZXN0XCIgfHwgdHJpZ2dlci5zb3VyY2UgPT0gbnVsbCA/IHRoaXMuI2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWxlbWVudCkgOiB0aGlzLiNyZXNvbHZlRWxlbWVudFJlZih0cmlnZ2VyLnNvdXJjZSwgZWxlbWVudCksXG5cdFx0XHRcdGF4aXM6IHRyaWdnZXIuYXhpcyA/PyBcImJsb2NrXCJcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRjb25zdCBWaWV3VGltZWxpbmVDdG9yID0gd2luLlZpZXdUaW1lbGluZTtcblx0XHRpZiAodHlwZW9mIFZpZXdUaW1lbGluZUN0b3IgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIG51bGw7XG5cdFx0cmV0dXJuIG5ldyBWaWV3VGltZWxpbmVDdG9yKHtcblx0XHRcdHN1YmplY3Q6IHRyaWdnZXIuc3ViamVjdCA/IHRoaXMuI3Jlc29sdmVFbGVtZW50UmVmKHRyaWdnZXIuc3ViamVjdCwgZWxlbWVudCkgOiBlbGVtZW50LFxuXHRcdFx0YXhpczogdHJpZ2dlci5heGlzID8/IFwiYmxvY2tcIixcblx0XHRcdGluc2V0OiB0cmlnZ2VyLmluc2V0XG5cdFx0fSk7XG5cdH1cblx0I3N0YXJ0VGltZWxpbmVEcml2ZW4oZWxlbWVudCwgYXR0YWNobWVudCwgcGxhbiwgdHJpZ2dlcikge1xuXHRcdGNvbnN0IHRpbWVsaW5lID0gdGhpcy4jY3JlYXRlVGltZWxpbmUoZWxlbWVudCwgdHJpZ2dlcik7XG5cdFx0aWYgKCF0aW1lbGluZSkgcmV0dXJuIHRoaXMuI3N0YXJ0VGltZWxpbmVGYWxsYmFjayhlbGVtZW50LCBhdHRhY2htZW50LCBwbGFuLCB0cmlnZ2VyKTtcblx0XHRjb25zdCB0aW1pbmcgPSB0aGlzLiNidWlsZFRpbWluZygpO1xuXHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwge1xuXHRcdFx0Li4udGltaW5nLFxuXHRcdFx0ZHVyYXRpb246IFwiYXV0b1wiLFxuXHRcdFx0ZGVsYXk6IDAsXG5cdFx0XHRlbmREZWxheTogMCxcblx0XHRcdGl0ZXJhdGlvbnM6IDEsXG5cdFx0XHRmaWxsOiB0aGlzLiNvcHRpb25zLmZpbGwgPz8gXCJib3RoXCIsXG5cdFx0XHR0aW1lbGluZVxuXHRcdH0pO1xuXHRcdGlmICh0cmlnZ2VyLnJhbmdlU3RhcnQpIGFuaW1hdGlvbi5yYW5nZVN0YXJ0ID0gdHJpZ2dlci5yYW5nZVN0YXJ0O1xuXHRcdGlmICh0cmlnZ2VyLnJhbmdlRW5kKSBhbmltYXRpb24ucmFuZ2VFbmQgPSB0cmlnZ2VyLnJhbmdlRW5kO1xuXHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uID0gYW5pbWF0aW9uO1xuXHRcdHJldHVybiAoKSA9PiBhbmltYXRpb24uY2FuY2VsKCk7XG5cdH1cblx0Y29uc3RydWN0b3Ioc3RlcHMsIG9wdGlvbnMgPSB7fSkge1xuXHRcdGlmICghQXJyYXkuaXNBcnJheShzdGVwcykgfHwgc3RlcHMubGVuZ3RoIDwgMikgdGhyb3cgbmV3IFR5cGVFcnJvcihcImFuaW1hdGFibGUoKSBleHBlY3RzIGF0IGxlYXN0IDIgc3RlcHNcIik7XG5cdFx0dGhpcy4jc3RlcHMgPSBzdGVwcztcblx0XHR0aGlzLiNvcHRpb25zID0gb3B0aW9ucztcblx0XHR0aGlzLiNjdXJyZW50ID0gdGhpcy4jcmVzb2x2ZVN0ZXAoc3RlcHNbMF0pO1xuXHR9XG5cdCNzdGFydFRpbWVsaW5lRmFsbGJhY2soZWxlbWVudCwgYXR0YWNobWVudCwgcGxhbiwgdHJpZ2dlcikge1xuXHRcdGNvbnN0IERVUkFUSU9OID0gMWU0O1xuXHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwge1xuXHRcdFx0Li4udGhpcy4jYnVpbGRUaW1pbmcoKSxcblx0XHRcdGR1cmF0aW9uOiBEVVJBVElPTixcblx0XHRcdGRlbGF5OiAwLFxuXHRcdFx0aXRlcmF0aW9uczogMSxcblx0XHRcdGZpbGw6IFwiYm90aFwiXG5cdFx0fSk7XG5cdFx0YW5pbWF0aW9uLnBhdXNlKCk7XG5cdFx0YXR0YWNobWVudC5hbmltYXRpb24gPSBhbmltYXRpb247XG5cdFx0Y29uc3Qgc2Nyb2xsZXIgPSBpc1Njcm9sbERyaXZlbih0cmlnZ2VyKSA/IHRyaWdnZXIuc291cmNlID09PSBcIm5lYXJlc3RcIiB8fCB0cmlnZ2VyLnNvdXJjZSA9PSBudWxsID8gdGhpcy4jZmluZE5lYXJlc3RTY3JvbGxlcihlbGVtZW50KSA6IHRoaXMuI3Jlc29sdmVFbGVtZW50UmVmKHRyaWdnZXIuc291cmNlLCBlbGVtZW50KSA6IHRoaXMuI2ZpbmROZWFyZXN0U2Nyb2xsZXIoZWxlbWVudCk7XG5cdFx0bGV0IHJhZklkID0gMDtcblx0XHRjb25zdCBjb21wdXRlUHJvZ3Jlc3MgPSAoKSA9PiB7XG5cdFx0XHRpZiAoaXNWaWV3RHJpdmVuKHRyaWdnZXIpKSB7XG5cdFx0XHRcdGNvbnN0IHZwID0gc2Nyb2xsZXIgPT09IGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgPyB7XG5cdFx0XHRcdFx0dG9wOiAwLFxuXHRcdFx0XHRcdGhlaWdodDogaW5uZXJIZWlnaHRcblx0XHRcdFx0fSA6IHNjcm9sbGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXHRcdFx0XHRjb25zdCByZWN0ID0gZWxlbWVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcblx0XHRcdFx0Y29uc3QgdG90YWwgPSB2cC5oZWlnaHQgKyByZWN0LmhlaWdodDtcblx0XHRcdFx0cmV0dXJuIE1hdGgubWluKDEsIE1hdGgubWF4KDAsICh2cC50b3AgKyB2cC5oZWlnaHQgLSByZWN0LnRvcCkgLyB0b3RhbCkpO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgZWwgPSBzY3JvbGxlcjtcblx0XHRcdGNvbnN0IG1heCA9IGVsLnNjcm9sbEhlaWdodCAtIGVsLmNsaWVudEhlaWdodDtcblx0XHRcdHJldHVybiBtYXggPiAwID8gZWwuc2Nyb2xsVG9wIC8gbWF4IDogMDtcblx0XHR9O1xuXHRcdGNvbnN0IG9uU2Nyb2xsID0gKCkgPT4ge1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUocmFmSWQpO1xuXHRcdFx0cmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuXHRcdFx0XHRhbmltYXRpb24uY3VycmVudFRpbWUgPSBjb21wdXRlUHJvZ3Jlc3MoKSAqIERVUkFUSU9OO1xuXHRcdFx0fSk7XG5cdFx0fTtcblx0XHRjb25zdCBsaXN0ZW5UYXJnZXQgPSBzY3JvbGxlciA9PT0gZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCA/IHdpbmRvdyA6IHNjcm9sbGVyO1xuXHRcdGxpc3RlblRhcmdldC5hZGRFdmVudExpc3RlbmVyKFwic2Nyb2xsXCIsIG9uU2Nyb2xsLCB7IHBhc3NpdmU6IHRydWUgfSk7XG5cdFx0b25TY3JvbGwoKTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUocmFmSWQpO1xuXHRcdFx0bGlzdGVuVGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgb25TY3JvbGwpO1xuXHRcdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHRcdH07XG5cdH1cblx0Z2V0IHZhbHVlKCkge1xuXHRcdHJldHVybiB0aGlzLiNjdXJyZW50O1xuXHR9XG5cdHNldCB2YWx1ZShuZXh0KSB7XG5cdFx0dGhpcy4jY3VycmVudCA9IG5leHQ7XG5cdFx0Zm9yIChjb25zdCBjYiBvZiB0aGlzLiNzdWJzY3JpYmVycykgY2IobmV4dCk7XG5cdH1cblx0dmFsdWVPZigpIHtcblx0XHRyZXR1cm4gdGhpcy4jY3VycmVudDtcblx0fVxuXHR0b1N0cmluZygpIHtcblx0XHRjb25zdCB2ID0gdGhpcy4jY3VycmVudDtcblx0XHRyZXR1cm4gdiA9PSBudWxsID8gXCJcIiA6IFN0cmluZyh2KTtcblx0fVxuXHRbU3ltYm9sLnRvUHJpbWl0aXZlXShoaW50KSB7XG5cdFx0aWYgKGhpbnQgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdGNvbnN0IG4gPSBOdW1iZXIodGhpcy4jY3VycmVudCk7XG5cdFx0XHRyZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pID8gbiA6IDA7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnRvU3RyaW5nKCk7XG5cdH1cblx0c3Vic2NyaWJlKGNiKSB7XG5cdFx0dGhpcy4jc3Vic2NyaWJlcnMuYWRkKGNiKTtcblx0XHRyZXR1cm4gKCkgPT4gdGhpcy4jc3Vic2NyaWJlcnMuZGVsZXRlKGNiKTtcblx0fVxuXHRnZXQgb3B0aW9ucygpIHtcblx0XHRyZXR1cm4gdGhpcy4jb3B0aW9ucztcblx0fVxuXHRnZXQgc3RlcHMoKSB7XG5cdFx0cmV0dXJuIHRoaXMuI3N0ZXBzO1xuXHR9XG5cdCNyZXNvbHZlU3RlcChzdGVwKSB7XG5cdFx0aWYgKHN0ZXAgIT0gbnVsbCAmJiB0eXBlb2Ygc3RlcCA9PT0gXCJvYmplY3RcIiAmJiBcInZhbHVlXCIgaW4gc3RlcCkgcmV0dXJuIHN0ZXAudmFsdWU7XG5cdFx0cmV0dXJuIHN0ZXA7XG5cdH1cblx0I2J1aWxkS2V5ZnJhbWVzKHBsYW4pIHtcblx0XHRjb25zdCBzdGVwcyA9IHRoaXMuI3N0ZXBzLm1hcCgocykgPT4gdGhpcy4jcmVzb2x2ZVN0ZXAocykpO1xuXHRcdGNvbnN0IGNvdW50ID0gc3RlcHMubGVuZ3RoO1xuXHRcdGNvbnN0IG9mZnNldHMgPSB0aGlzLiNvcHRpb25zLm9mZnNldHM7XG5cdFx0Y29uc3QgZWFzaW5nID0gdGhpcy4jb3B0aW9ucy5lYXNpbmc7XG5cdFx0cmV0dXJuIHN0ZXBzLm1hcCgocmF3LCBpKSA9PiB7XG5cdFx0XHRjb25zdCBmcmFtZSA9IHsgb2Zmc2V0OiBvZmZzZXRzPy5baV0gPz8gKGNvdW50ID4gMSA/IGkgLyAoY291bnQgLSAxKSA6IDApIH07XG5cdFx0XHRpZiAoQXJyYXkuaXNBcnJheShlYXNpbmcpKSB7XG5cdFx0XHRcdGlmIChlYXNpbmdbaV0pIGZyYW1lLmVhc2luZyA9IGVhc2luZ1tpXTtcblx0XHRcdH1cblx0XHRcdGxldCB2YWx1ZSA9IHJhdztcblx0XHRcdGlmIChwbGFuLm1vZGUgPT09IFwicHJvcGVydHlcIiAmJiBwbGFuLnVuaXQgIT0gbnVsbCAmJiB0eXBlb2YgcmF3ID09PSBcIm51bWJlclwiKSB2YWx1ZSA9IGAke3Jhd30ke3BsYW4udW5pdH1gO1xuXHRcdFx0aWYgKHBsYW4ubW9kZSA9PT0gXCJjdXN0b20tcHJvcGVydHlcIiAmJiB0eXBlb2YgcmF3ICE9PSBcInN0cmluZ1wiKSB2YWx1ZSA9IFN0cmluZyhyYXcpO1xuXHRcdFx0ZnJhbWVbcGxhbi50YXJnZXRdID0gdmFsdWU7XG5cdFx0XHRyZXR1cm4gZnJhbWU7XG5cdFx0fSk7XG5cdH1cblx0I2J1aWxkVGltaW5nKCkge1xuXHRcdGNvbnN0IG8gPSB0aGlzLiNvcHRpb25zO1xuXHRcdHJldHVybiB7XG5cdFx0XHRkdXJhdGlvbjogcGFyc2VUaW1lKG8uZHVyYXRpb24sIDMwMCksXG5cdFx0XHRkZWxheTogcGFyc2VUaW1lKG8uZGVsYXksIDApLFxuXHRcdFx0ZW5kRGVsYXk6IG8uZW5kRGVsYXkgPz8gMCxcblx0XHRcdGl0ZXJhdGlvbnM6IG5vcm1hbGl6ZUl0ZXJhdGlvbnMoby5pdGVyYXRpb25zKSxcblx0XHRcdGRpcmVjdGlvbjogby5kaXJlY3Rpb24gPz8gXCJub3JtYWxcIixcblx0XHRcdGZpbGw6IG8uZmlsbCA/PyBcImJvdGhcIixcblx0XHRcdGNvbXBvc2l0ZTogby5jb21wb3NpdGUsXG5cdFx0XHRlYXNpbmc6IEFycmF5LmlzQXJyYXkoby5lYXNpbmcpID8gXCJsaW5lYXJcIiA6IG8uZWFzaW5nID8/IFwibGluZWFyXCJcblx0XHR9O1xuXHR9XG5cdGF0dGFjaChlbGVtZW50LCBwbGFuKSB7XG5cdFx0Y29uc3QgYXR0YWNobWVudCA9IHtcblx0XHRcdGVsZW1lbnQsXG5cdFx0XHRhbmltYXRpb246IG51bGwsXG5cdFx0XHRjbGVhbnVwOiAoKSA9PiB7fVxuXHRcdH07XG5cdFx0Y29uc3QgdHJpZ2dlciA9IHRoaXMuI29wdGlvbnMudHJpZ2dlciA/PyBcIm1vdW50XCI7XG5cdFx0bGV0IGlubmVyO1xuXHRcdGlmIChpc1Njcm9sbERyaXZlbih0cmlnZ2VyKSB8fCBpc1ZpZXdEcml2ZW4odHJpZ2dlcikpIGlubmVyID0gdGhpcy4jc3RhcnRUaW1lbGluZURyaXZlbihlbGVtZW50LCBhdHRhY2htZW50LCBwbGFuLCB0cmlnZ2VyKTtcblx0XHRlbHNlIHtcblx0XHRcdGNvbnN0IHN0YXJ0ID0gKCkgPT4ge1xuXHRcdFx0XHRhdHRhY2htZW50LmFuaW1hdGlvbj8uY2FuY2VsKCk7XG5cdFx0XHRcdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZSh0aGlzLiNidWlsZEtleWZyYW1lcyhwbGFuKSwgdGhpcy4jYnVpbGRUaW1pbmcoKSk7XG5cdFx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uID0gYW5pbWF0aW9uO1xuXHRcdFx0XHR0aGlzLiN0cmFja1Byb2dyZXNzKGFuaW1hdGlvbiwgcGxhbik7XG5cdFx0XHRcdHJldHVybiBhbmltYXRpb247XG5cdFx0XHR9O1xuXHRcdFx0aW5uZXIgPSB0aGlzLiN3aXJlVHJpZ2dlcihlbGVtZW50LCBhdHRhY2htZW50LCBzdGFydCk7XG5cdFx0fVxuXHRcdHRoaXMuI2F0dGFjaG1lbnRzLmFkZChhdHRhY2htZW50KTtcblx0XHRhdHRhY2htZW50LmNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRpbm5lcigpO1xuXHRcdFx0dGhpcy4jYXR0YWNobWVudHMuZGVsZXRlKGF0dGFjaG1lbnQpO1xuXHRcdH07XG5cdFx0cmV0dXJuIGF0dGFjaG1lbnQuY2xlYW51cDtcblx0fVxuXHQjdHJhY2tQcm9ncmVzcyhhbmltYXRpb24sIHBsYW4pIHtcblx0XHRhbmltYXRpb24uZmluaXNoZWQudGhlbigoKSA9PiB7XG5cdFx0XHRjb25zdCBsYXN0ID0gdGhpcy4jcmVzb2x2ZVN0ZXAodGhpcy4jc3RlcHNbdGhpcy4jc3RlcHMubGVuZ3RoIC0gMV0pO1xuXHRcdFx0dGhpcy52YWx1ZSA9IGxhc3Q7XG5cdFx0fSkuY2F0Y2goKCkgPT4ge30pO1xuXHR9XG5cdCN3aXJlVHJpZ2dlcihlbGVtZW50LCBhdHRhY2htZW50LCBzdGFydCkge1xuXHRcdGNvbnN0IHRyaWdnZXIgPSB0aGlzLiNvcHRpb25zLnRyaWdnZXIgPz8gXCJtb3VudFwiO1xuXHRcdGNvbnN0IHJldmVyc2VPbkV4aXQgPSB0aGlzLiNvcHRpb25zLnJldmVyc2VPbkV4aXQgPz8gdHJ1ZTtcblx0XHRjb25zdCBwbGF5Rm9yd2FyZCA9ICgpID0+IHtcblx0XHRcdGlmICghYXR0YWNobWVudC5hbmltYXRpb24gfHwgYXR0YWNobWVudC5hbmltYXRpb24ucGxheVN0YXRlID09PSBcImlkbGVcIikgc3RhcnQoKTtcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRhdHRhY2htZW50LmFuaW1hdGlvbi5wbGF5YmFja1JhdGUgPSBNYXRoLmFicyhhdHRhY2htZW50LmFuaW1hdGlvbi5wbGF5YmFja1JhdGUgfHwgMSk7XG5cdFx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uLnBsYXkoKTtcblx0XHRcdH1cblx0XHR9O1xuXHRcdGNvbnN0IHBsYXlCYWNrd2FyZCA9ICgpID0+IHtcblx0XHRcdGlmICghYXR0YWNobWVudC5hbmltYXRpb24pIHJldHVybjtcblx0XHRcdGF0dGFjaG1lbnQuYW5pbWF0aW9uLnJldmVyc2UoKTtcblx0XHR9O1xuXHRcdGlmICh0cmlnZ2VyID09PSBcIm1vdW50XCIpIHtcblx0XHRcdHN0YXJ0KCk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge307XG5cdFx0fVxuXHRcdGlmICh0cmlnZ2VyID09PSBcIm1hbnVhbFwiKSByZXR1cm4gKCkgPT4ge307XG5cdFx0aWYgKHRyaWdnZXIgPT09IFwiaG92ZXJcIiB8fCB0cmlnZ2VyID09PSBcImZvY3VzXCIpIHtcblx0XHRcdGNvbnN0IGVudGVyID0gdHJpZ2dlciA9PT0gXCJob3ZlclwiID8gXCJwb2ludGVyZW50ZXJcIiA6IFwiZm9jdXNpblwiO1xuXHRcdFx0Y29uc3QgbGVhdmUgPSB0cmlnZ2VyID09PSBcImhvdmVyXCIgPyBcInBvaW50ZXJsZWF2ZVwiIDogXCJmb2N1c291dFwiO1xuXHRcdFx0Y29uc3Qgb25FbnRlciA9ICgpID0+IHBsYXlGb3J3YXJkKCk7XG5cdFx0XHRjb25zdCBvbkxlYXZlID0gKCkgPT4ge1xuXHRcdFx0XHRpZiAocmV2ZXJzZU9uRXhpdCkgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9O1xuXHRcdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGVudGVyLCBvbkVudGVyKTtcblx0XHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihsZWF2ZSwgb25MZWF2ZSk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoZW50ZXIsIG9uRW50ZXIpO1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIobGVhdmUsIG9uTGVhdmUpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0aWYgKHRyaWdnZXIgPT09IFwiY2xpY2tcIikge1xuXHRcdFx0bGV0IGZvcndhcmQgPSB0cnVlO1xuXHRcdFx0Y29uc3Qgb25DbGljayA9ICgpID0+IHtcblx0XHRcdFx0Zm9yd2FyZCA/IHBsYXlGb3J3YXJkKCkgOiBwbGF5QmFja3dhcmQoKTtcblx0XHRcdFx0Zm9yd2FyZCA9ICFmb3J3YXJkO1xuXHRcdFx0fTtcblx0XHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIG9uQ2xpY2spO1xuXHRcdFx0cmV0dXJuICgpID0+IGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIG9uQ2xpY2spO1xuXHRcdH1cblx0XHRpZiAodHJpZ2dlciA9PT0gXCJ2aXNpYmxlXCIpIHtcblx0XHRcdGlmICh0eXBlb2YgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgIT09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRzdGFydCgpO1xuXHRcdFx0XHRyZXR1cm4gKCkgPT4ge307XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIGlmIChlbnRyeS5pc0ludGVyc2VjdGluZykgcGxheUZvcndhcmQoKTtcblx0XHRcdFx0ZWxzZSBpZiAocmV2ZXJzZU9uRXhpdCAmJiBhdHRhY2htZW50LmFuaW1hdGlvbikgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9LCB0aGlzLiNvcHRpb25zLmludGVyc2VjdGlvbik7XG5cdFx0XHRvYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQpO1xuXHRcdFx0cmV0dXJuICgpID0+IG9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcblx0XHR9XG5cdFx0aWYgKHRyaWdnZXIgIT0gbnVsbCAmJiB0eXBlb2YgdHJpZ2dlciA9PT0gXCJvYmplY3RcIiAmJiBcInZhbHVlXCIgaW4gdHJpZ2dlcikge1xuXHRcdFx0Y29uc3QgYXBwbHkgPSAodikgPT4gdiA/IHBsYXlGb3J3YXJkKCkgOiBwbGF5QmFja3dhcmQoKTtcblx0XHRcdGFwcGx5KHRyaWdnZXIudmFsdWUpO1xuXHRcdFx0Y29uc3QgdW5zdWJzY3JpYmUgPSB0eXBlb2YgdHJpZ2dlci5zdWJzY3JpYmUgPT09IFwiZnVuY3Rpb25cIiA/IHRyaWdnZXIuc3Vic2NyaWJlKGFwcGx5KSA6IG51bGw7XG5cdFx0XHRyZXR1cm4gKCkgPT4gdW5zdWJzY3JpYmU/LigpO1xuXHRcdH1cblx0XHRpZiAodHJpZ2dlciA9PT0gXCJzaG93XCIgfHwgdHJpZ2dlciA9PT0gXCJoaWRlXCIgfHwgdHJpZ2dlciA9PT0gXCJyZW1vdmVcIikge1xuXHRcdFx0Y29uc3QgZXZlbnROYW1lID0gdHJpZ2dlciA9PT0gXCJzaG93XCIgPyBcInUyLWJlZm9yZS1zaG93XCIgOiB0cmlnZ2VyID09PSBcImhpZGVcIiA/IFwidTItYmVmb3JlLWhpZGVcIiA6IFwidTItYmVmb3JlLXJlbW92ZVwiO1xuXHRcdFx0Y29uc3QgYXR0ciA9IHRyaWdnZXIgPT09IFwicmVtb3ZlXCIgPyBcImRhdGEtcmVtb3ZpbmdcIiA6IFwiZGF0YS1oaWRkZW5cIjtcblx0XHRcdGNvbnN0IHdhbnRQcmVzZW50ID0gdHJpZ2dlciAhPT0gXCJzaG93XCI7XG5cdFx0XHRjb25zdCBvbkV2ZW50ID0gKGV2KSA9PiB7XG5cdFx0XHRcdGlmIChldi5kZWZhdWx0UHJldmVudGVkKSByZXR1cm47XG5cdFx0XHRcdHBsYXlGb3J3YXJkKCk7XG5cdFx0XHR9O1xuXHRcdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgb25FdmVudCk7XG5cdFx0XHRjb25zdCBtbyA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcblx0XHRcdFx0aWYgKGVsZW1lbnQuaGFzQXR0cmlidXRlKGF0dHIpID09PSB3YW50UHJlc2VudCkgcGxheUZvcndhcmQoKTtcblx0XHRcdFx0ZWxzZSBpZiAocmV2ZXJzZU9uRXhpdCAmJiBhdHRhY2htZW50LmFuaW1hdGlvbikgcGxheUJhY2t3YXJkKCk7XG5cdFx0XHR9KTtcblx0XHRcdG1vLm9ic2VydmUoZWxlbWVudCwge1xuXHRcdFx0XHRhdHRyaWJ1dGVzOiB0cnVlLFxuXHRcdFx0XHRhdHRyaWJ1dGVGaWx0ZXI6IFthdHRyXVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnROYW1lLCBvbkV2ZW50KTtcblx0XHRcdFx0bW8uZGlzY29ubmVjdCgpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0cmV0dXJuICgpID0+IHt9O1xuXHR9XG5cdCNlYWNoKGZuKSB7XG5cdFx0Zm9yIChjb25zdCBhdCBvZiB0aGlzLiNhdHRhY2htZW50cykgaWYgKGF0LmFuaW1hdGlvbikgZm4oYXQuYW5pbWF0aW9uKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fVxuXHRwbGF5KCkge1xuXHRcdHJldHVybiB0aGlzLiNlYWNoKChhKSA9PiBhLnBsYXkoKSk7XG5cdH1cblx0cGF1c2UoKSB7XG5cdFx0cmV0dXJuIHRoaXMuI2VhY2goKGEpID0+IGEucGF1c2UoKSk7XG5cdH1cblx0cmV2ZXJzZSgpIHtcblx0XHRyZXR1cm4gdGhpcy4jZWFjaCgoYSkgPT4gYS5yZXZlcnNlKCkpO1xuXHR9XG5cdGNhbmNlbCgpIHtcblx0XHRyZXR1cm4gdGhpcy4jZWFjaCgoYSkgPT4gYS5jYW5jZWwoKSk7XG5cdH1cblx0ZmluaXNoKCkge1xuXHRcdHJldHVybiB0aGlzLiNlYWNoKChhKSA9PiBhLmZpbmlzaCgpKTtcblx0fVxuXHRzZXQgcGxheWJhY2tSYXRlKHJhdGUpIHtcblx0XHR0aGlzLiNlYWNoKChhKSA9PiB7XG5cdFx0XHRhLnBsYXliYWNrUmF0ZSA9IHJhdGU7XG5cdFx0fSk7XG5cdH1cblx0Z2V0IGZpbmlzaGVkKCkge1xuXHRcdGNvbnN0IGxpc3QgPSBbXTtcblx0XHR0aGlzLiNlYWNoKChhKSA9PiBsaXN0LnB1c2goYS5maW5pc2hlZC5jYXRjaCgoKSA9PiB7fSkpKTtcblx0XHRyZXR1cm4gUHJvbWlzZS5hbGwobGlzdCkudGhlbigoKSA9PiB7fSk7XG5cdH1cbn07XG52YXIgYW5pbWF0YWJsZSA9IChzdGVwcywgb3B0aW9ucykgPT4gbmV3IEFuaW1hdGFibGVWYWx1ZShzdGVwcywgb3B0aW9ucyk7XG52YXIgaXNBbmltYXRhYmxlVmFsdWUgPSAodmFsdWUpID0+IHZhbHVlICE9IG51bGwgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIHZhbHVlW0FOSU1BVEFCTEVfQlJBTkRdID09PSB0cnVlO1xuXG4vLyBzcmMvU3R5bGVzLnRzXG52YXIgc3R5bGVUZW1wbGF0ZUlkID0gMDtcbnZhciByZWFkUmVhY3RpdmVOdW1iZXIgPSAoc2xvdCkgPT4ge1xuXHRjb25zdCBjdXJyZW50ID0gc2xvdC52YWx1ZT8udmFsdWU7XG5cdGNvbnN0IG51bWJlciA9IHR5cGVvZiBjdXJyZW50ID09PSBcIm51bWJlclwiID8gY3VycmVudCA6IE51bWJlcihjdXJyZW50KTtcblx0aWYgKCFOdW1iZXIuaXNGaW5pdGUobnVtYmVyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihgUmVhY3RpdmUgQ1NTIHZhbHVlIFwiJHtTdHJpbmcoY3VycmVudCl9XCIgaXMgbm90IGZpbml0ZWApO1xuXHRyZXR1cm4gbnVtYmVyO1xufTtcbnZhciBnZXRSZWFjdGl2ZUluaXRpYWxOdW1iZXIgPSAodmFsdWUpID0+IHtcblx0Y29uc3QgbnVtYmVyID0gTnVtYmVyKHZhbHVlPy52YWx1ZSk7XG5cdHJldHVybiBOdW1iZXIuaXNGaW5pdGUobnVtYmVyKSA/IG51bWJlciA6IDA7XG59O1xudmFyIHJlcGxhY2VUeXBlZE1hcmtlcnMgPSAoY3NzVmFsdWUsIHNsb3RzKSA9PiB7XG5cdGxldCByZXN1bHQgPSBjc3NWYWx1ZTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHNsb3RzKSByZXN1bHQgPSByZXN1bHQucmVwbGFjZShuZXcgUmVnRXhwKGB2YXJcXFxcKFxcXFxzKiR7ZXNjYXBlUmVnRXhwKHNsb3QubWFya2VyKX1cXFxccypcXFxcKWAsIFwiZ1wiKSwgU3RyaW5nKHNsb3QudmFsdWUpKTtcblx0cmV0dXJuIHJlc3VsdDtcbn07XG52YXIgaXNEaXJlY3RTbG90VmFsdWUgPSAoY3NzVmFsdWUsIG1hcmtlcikgPT4ge1xuXHRjb25zdCBlc2NhcGVkTWFya2VyID0gZXNjYXBlUmVnRXhwKG1hcmtlcik7XG5cdHJldHVybiBuZXcgUmVnRXhwKGBedmFyXFxcXChcXFxccyoke2VzY2FwZWRNYXJrZXJ9XFxcXHMqXFxcXCkkYCkudGVzdChjc3NWYWx1ZS50cmltKCkpO1xufTtcbnZhciBzZXJpYWxpemVBbmltYXRhYmxlQ3NzVmFsdWUgPSAocmF3LCB1bml0KSA9PiB7XG5cdGxldCB2YWx1ZSA9IHJhdztcblx0aWYgKHZhbHVlICE9IG51bGwgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIFwidmFsdWVcIiBpbiB2YWx1ZSAmJiAhKHZhbHVlIGluc3RhbmNlb2YgRWxlbWVudCkpIHZhbHVlID0gdmFsdWUudmFsdWU7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IHZhbHVlID09PSBcIlwiKSByZXR1cm4gdW5pdCA/IGAwJHt1bml0fWAgOiBcIjBcIjtcblx0aWYgKHVuaXQgIT0gbnVsbCAmJiB0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIpIHJldHVybiBgJHt2YWx1ZX0ke3VuaXR9YDtcblx0cmV0dXJuIFN0cmluZyh2YWx1ZSk7XG59O1xudmFyIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0ID0gKGNzc1ZhbHVlLCBtYXJrZXIsIHVuaXQpID0+IHtcblx0aWYgKCF1bml0KSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IGVzY2FwZWRNYXJrZXIgPSBlc2NhcGVSZWdFeHAobWFya2VyKTtcblx0Y29uc3QgZXNjYXBlZFVuaXQgPSBlc2NhcGVSZWdFeHAodW5pdCk7XG5cdHJldHVybiBuZXcgUmVnRXhwKGBeY2FsY1xcXFwoXFxcXHMqdmFyXFxcXChcXFxccyoke2VzY2FwZWRNYXJrZXJ9XFxcXHMqXFxcXClcXFxccypcXFxcKlxcXFxzKjEke2VzY2FwZWRVbml0fVxcXFxzKlxcXFwpJGAsIFwiaVwiKS50ZXN0KGNzc1ZhbHVlLnRyaW0oKSk7XG59O1xudmFyIHNldFBhcnNlZFR5cGVkVmFsdWUgPSAoc3R5bGVNYXAsIENTU1N0eWxlVmFsdWVDdG9yLCBwcm9wZXJ0eSwgY3NzVmFsdWUpID0+IHtcblx0aWYgKHR5cGVvZiBDU1NTdHlsZVZhbHVlQ3Rvcj8ucGFyc2VBbGwgPT09IFwiZnVuY3Rpb25cIikge1xuXHRcdGNvbnN0IHZhbHVlcyA9IENTU1N0eWxlVmFsdWVDdG9yLnBhcnNlQWxsKHByb3BlcnR5LCBjc3NWYWx1ZSk7XG5cdFx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCAuLi52YWx1ZXMpO1xuXHRcdHJldHVybjtcblx0fVxuXHRpZiAodHlwZW9mIENTU1N0eWxlVmFsdWVDdG9yPy5wYXJzZSA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCBDU1NTdHlsZVZhbHVlQ3Rvci5wYXJzZShwcm9wZXJ0eSwgY3NzVmFsdWUpKTtcblx0XHRyZXR1cm47XG5cdH1cblx0c3R5bGVNYXAuc2V0KHByb3BlcnR5LCBjc3NWYWx1ZSk7XG59O1xudmFyIHRva2VuaXplTnVtZXJpY0NTUyA9IChzb3VyY2UpID0+IHtcblx0Y29uc3QgdG9rZW5zID0gW107XG5cdGxldCBjdXJzb3IgPSAwO1xuXHR3aGlsZSAoY3Vyc29yIDwgc291cmNlLmxlbmd0aCkge1xuXHRcdGNvbnN0IHJlc3QgPSBzb3VyY2Uuc2xpY2UoY3Vyc29yKTtcblx0XHRjb25zdCB3aGl0ZXNwYWNlID0gL15cXHMrLy5leGVjKHJlc3QpO1xuXHRcdGlmICh3aGl0ZXNwYWNlKSB7XG5cdFx0XHRjdXJzb3IgKz0gd2hpdGVzcGFjZVswXS5sZW5ndGg7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgdmFyaWFibGUgPSAvXnZhclxcKFxccyooLS1bYS16QS1aMC05Xy1dKylcXHMqXFwpLy5leGVjKHJlc3QpO1xuXHRcdGlmICh2YXJpYWJsZSkge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcInZhcmlhYmxlXCIsXG5cdFx0XHRcdG1hcmtlcjogdmFyaWFibGVbMV1cblx0XHRcdH0pO1xuXHRcdFx0Y3Vyc29yICs9IHZhcmlhYmxlWzBdLmxlbmd0aDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBudW1iZXIgPSAvXig/OlxcZCpcXC5cXGQrfFxcZCtcXC4/XFxkKikoPzpbZUVdWystXT9cXGQrKT8vLmV4ZWMocmVzdCk7XG5cdFx0aWYgKG51bWJlcikge1xuXHRcdFx0Y3Vyc29yICs9IG51bWJlclswXS5sZW5ndGg7XG5cdFx0XHRjb25zdCB1bml0TWF0Y2ggPSAvXiglfFthLXpBLVpdKykvLmV4ZWMoc291cmNlLnNsaWNlKGN1cnNvcikpO1xuXHRcdFx0Y29uc3QgdW5pdCA9IHVuaXRNYXRjaD8uWzBdID8/IG51bGw7XG5cdFx0XHRpZiAodW5pdE1hdGNoKSBjdXJzb3IgKz0gdW5pdE1hdGNoWzBdLmxlbmd0aDtcblx0XHRcdHRva2Vucy5wdXNoKHtcblx0XHRcdFx0a2luZDogXCJudW1iZXJcIixcblx0XHRcdFx0dmFsdWU6IE51bWJlcihudW1iZXJbMF0pLFxuXHRcdFx0XHR1bml0OiB1bml0ID09IG51bGwgPyBudWxsIDogdW5pdC50b0xvd2VyQ2FzZSgpXG5cdFx0XHR9KTtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRjb25zdCBpZGVudGlmaWVyID0gL15bYS16QS1aX11bYS16QS1aMC05Xy1dKi8uZXhlYyhyZXN0KTtcblx0XHRpZiAoaWRlbnRpZmllcikge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcImlkZW50aWZpZXJcIixcblx0XHRcdFx0dmFsdWU6IGlkZW50aWZpZXJbMF0udG9Mb3dlckNhc2UoKVxuXHRcdFx0fSk7XG5cdFx0XHRjdXJzb3IgKz0gaWRlbnRpZmllclswXS5sZW5ndGg7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3Qgc3ltYm9sID0gcmVzdFswXTtcblx0XHRpZiAoc3ltYm9sID09PSBcIitcIiB8fCBzeW1ib2wgPT09IFwiLVwiIHx8IHN5bWJvbCA9PT0gXCIqXCIgfHwgc3ltYm9sID09PSBcIi9cIiB8fCBzeW1ib2wgPT09IFwiKFwiIHx8IHN5bWJvbCA9PT0gXCIpXCIgfHwgc3ltYm9sID09PSBcIixcIikge1xuXHRcdFx0dG9rZW5zLnB1c2goe1xuXHRcdFx0XHRraW5kOiBcInN5bWJvbFwiLFxuXHRcdFx0XHR2YWx1ZTogc3ltYm9sXG5cdFx0XHR9KTtcblx0XHRcdGN1cnNvcisrO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgVHlwZWQgT00gbnVtZXJpYyB0b2tlbiBuZWFyIFwiJHtyZXN0fVwiYCk7XG5cdH1cblx0cmV0dXJuIHRva2Vucztcbn07XG52YXIgTnVtZXJpY1R5cGVkT01QYXJzZXIgPSBjbGFzcyB7XG5cdHRva2Vucztcblx0d2luO1xuXHRyZWFjdGl2ZUJ5TWFya2VyO1xuXHR0eXBlZEJ5TWFya2VyO1xuXHRpbmRleCA9IDA7XG5cdGxlYXZlcyA9IFtdO1xuXHRjb25zdHJ1Y3Rvcih0b2tlbnMsIHdpbiwgcmVhY3RpdmVCeU1hcmtlciwgdHlwZWRCeU1hcmtlcikge1xuXHRcdHRoaXMudG9rZW5zID0gdG9rZW5zO1xuXHRcdHRoaXMud2luID0gd2luO1xuXHRcdHRoaXMucmVhY3RpdmVCeU1hcmtlciA9IHJlYWN0aXZlQnlNYXJrZXI7XG5cdFx0dGhpcy50eXBlZEJ5TWFya2VyID0gdHlwZWRCeU1hcmtlcjtcblx0fVxuXHRwYXJzZSgpIHtcblx0XHRjb25zdCByb290ID0gdGhpcy5wYXJzZVN1bSgpO1xuXHRcdGlmICh0aGlzLmluZGV4ICE9PSB0aGlzLnRva2Vucy5sZW5ndGgpIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgdHJhaWxpbmcgVHlwZWQgT00gZXhwcmVzc2lvblwiKTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0cm9vdCxcblx0XHRcdGxlYXZlczogdGhpcy5sZWF2ZXNcblx0XHR9O1xuXHR9XG5cdGN1cnJlbnQoKSB7XG5cdFx0cmV0dXJuIHRoaXMudG9rZW5zW3RoaXMuaW5kZXhdO1xuXHR9XG5cdGNvbnN1bWUoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLnRva2Vuc1t0aGlzLmluZGV4XTtcblx0XHRpZiAoIXRva2VuKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBUeXBlZCBPTSBleHByZXNzaW9uXCIpO1xuXHRcdHRoaXMuaW5kZXgrKztcblx0XHRyZXR1cm4gdG9rZW47XG5cdH1cblx0Y29uc3VtZVN5bWJvbChzeW1ib2wpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kICE9PSBcInN5bWJvbFwiIHx8IHRva2VuLnZhbHVlICE9PSBzeW1ib2wpIHRocm93IG5ldyBTeW50YXhFcnJvcihgRXhwZWN0ZWQgXCIke3N5bWJvbH1cImApO1xuXHR9XG5cdG1hdGNoZXNTeW1ib2woc3ltYm9sKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0aGlzLmN1cnJlbnQoKTtcblx0XHRyZXR1cm4gdG9rZW4/LmtpbmQgPT09IFwic3ltYm9sXCIgJiYgdG9rZW4udmFsdWUgPT09IHN5bWJvbDtcblx0fVxuXHRjcmVhdGVNYXRoKG5hbWUsIC4uLnZhbHVlcykge1xuXHRcdGNvbnN0IENvbnN0cnVjdG9yID0gZ2V0V2luZG93Q29uc3RydWN0b3IodGhpcy53aW4sIG5hbWUpO1xuXHRcdGlmICh0eXBlb2YgQ29uc3RydWN0b3IgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihgJHtuYW1lfSBpcyBub3Qgc3VwcG9ydGVkYCk7XG5cdFx0cmV0dXJuIG5ldyBDb25zdHJ1Y3RvciguLi52YWx1ZXMpO1xuXHR9XG5cdHBhcnNlU3VtKCkge1xuXHRcdGxldCB2YWx1ZSA9IHRoaXMucGFyc2VQcm9kdWN0KCk7XG5cdFx0d2hpbGUgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikgfHwgdGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0Y29uc3Qgb3BlcmF0b3IgPSB0aGlzLmNvbnN1bWUoKTtcblx0XHRcdGNvbnN0IHJpZ2h0ID0gdGhpcy5wYXJzZVByb2R1Y3QoKTtcblx0XHRcdGlmIChvcGVyYXRvci5raW5kICE9PSBcInN5bWJvbFwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHN1bSBvcGVyYXRvclwiKTtcblx0XHRcdGlmIChvcGVyYXRvci52YWx1ZSA9PT0gXCIrXCIpIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFN1bVwiLCB2YWx1ZSwgcmlnaHQpO1xuXHRcdFx0ZWxzZSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhTdW1cIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhOZWdhdGVcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlUHJvZHVjdCgpIHtcblx0XHRsZXQgdmFsdWUgPSB0aGlzLnBhcnNlVW5hcnkoKTtcblx0XHR3aGlsZSAodGhpcy5tYXRjaGVzU3ltYm9sKFwiKlwiKSB8fCB0aGlzLm1hdGNoZXNTeW1ib2woXCIvXCIpKSB7XG5cdFx0XHRjb25zdCBvcGVyYXRvciA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0Y29uc3QgcmlnaHQgPSB0aGlzLnBhcnNlVW5hcnkoKTtcblx0XHRcdGlmIChvcGVyYXRvci5raW5kICE9PSBcInN5bWJvbFwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHByb2R1Y3Qgb3BlcmF0b3JcIik7XG5cdFx0XHRpZiAob3BlcmF0b3IudmFsdWUgPT09IFwiKlwiKSB2YWx1ZSA9IHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhQcm9kdWN0XCIsIHZhbHVlLCByaWdodCk7XG5cdFx0XHRlbHNlIHZhbHVlID0gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aFByb2R1Y3RcIiwgdmFsdWUsIHRoaXMuY3JlYXRlTWF0aChcIkNTU01hdGhJbnZlcnRcIiwgcmlnaHQpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHBhcnNlVW5hcnkoKSB7XG5cdFx0aWYgKHRoaXMubWF0Y2hlc1N5bWJvbChcIitcIikpIHtcblx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMucGFyc2VVbmFyeSgpO1xuXHRcdH1cblx0XHRpZiAodGhpcy5tYXRjaGVzU3ltYm9sKFwiLVwiKSkge1xuXHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5jcmVhdGVNYXRoKFwiQ1NTTWF0aE5lZ2F0ZVwiLCB0aGlzLnBhcnNlVW5hcnkoKSk7XG5cdFx0fVxuXHRcdHJldHVybiB0aGlzLnBhcnNlUHJpbWFyeSgpO1xuXHR9XG5cdHBhcnNlUHJpbWFyeSgpIHtcblx0XHRjb25zdCB0b2tlbiA9IHRoaXMuY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcIm51bWJlclwiKSByZXR1cm4gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHRva2VuLnVuaXQgPz8gXCJudW1iZXJcIiwgdG9rZW4udmFsdWUpO1xuXHRcdGlmICh0b2tlbi5raW5kID09PSBcInZhcmlhYmxlXCIpIHtcblx0XHRcdGNvbnN0IHJlYWN0aXZlID0gdGhpcy5yZWFjdGl2ZUJ5TWFya2VyLmdldCh0b2tlbi5tYXJrZXIpO1xuXHRcdFx0aWYgKHJlYWN0aXZlKSB7XG5cdFx0XHRcdGlmICh0aGlzLm1hdGNoZXNTeW1ib2woXCIqXCIpKSB7XG5cdFx0XHRcdFx0Y29uc3QgY2hlY2twb2ludCA9IHRoaXMuaW5kZXg7XG5cdFx0XHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRcdFx0Y29uc3QgcmhzID0gdGhpcy5jdXJyZW50KCk7XG5cdFx0XHRcdFx0aWYgKHJocz8ua2luZCA9PT0gXCJudW1iZXJcIiAmJiByaHMudmFsdWUgPT09IDEgJiYgdHlwZW9mIHJocy51bml0ID09PSBcInN0cmluZ1wiICYmICghcmVhY3RpdmUubXVsdGlwbGllZEJ5VW5pdCB8fCByZWFjdGl2ZS5tdWx0aXBsaWVkQnlVbml0ID09PSByaHMudW5pdC50b0xvd2VyQ2FzZSgpKSkge1xuXHRcdFx0XHRcdFx0dGhpcy5jb25zdW1lKCk7XG5cdFx0XHRcdFx0XHRjb25zdCBsZWFmID0gY3JlYXRlVHlwZWRVbml0VmFsdWUodGhpcy53aW4sIHJocy51bml0LnRvTG93ZXJDYXNlKCksIHJlYWRSZWFjdGl2ZU51bWJlcihyZWFjdGl2ZSkpO1xuXHRcdFx0XHRcdFx0dGhpcy5sZWF2ZXMucHVzaCh7XG5cdFx0XHRcdFx0XHRcdHNsb3Q6IHJlYWN0aXZlLFxuXHRcdFx0XHRcdFx0XHR2YWx1ZTogbGVhZlxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gbGVhZjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dGhpcy5pbmRleCA9IGNoZWNrcG9pbnQ7XG5cdFx0XHRcdH1cblx0XHRcdFx0Y29uc3QgbGVhZiA9IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHRoaXMud2luLCBcIm51bWJlclwiLCByZWFkUmVhY3RpdmVOdW1iZXIocmVhY3RpdmUpKTtcblx0XHRcdFx0dGhpcy5sZWF2ZXMucHVzaCh7XG5cdFx0XHRcdFx0c2xvdDogcmVhY3RpdmUsXG5cdFx0XHRcdFx0dmFsdWU6IGxlYWZcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHJldHVybiBsZWFmO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgdHlwZWQgPSB0aGlzLnR5cGVkQnlNYXJrZXIuZ2V0KHRva2VuLm1hcmtlcik7XG5cdFx0XHRpZiAodHlwZWQpIHJldHVybiB0eXBlZC52YWx1ZTtcblx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5rbm93biBzdHlsZSBzbG90IFwiJHt0b2tlbi5tYXJrZXJ9XCJgKTtcblx0XHR9XG5cdFx0aWYgKHRva2VuLmtpbmQgPT09IFwic3ltYm9sXCIgJiYgdG9rZW4udmFsdWUgPT09IFwiKFwiKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHRoaXMucGFyc2VTdW0oKTtcblx0XHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIilcIik7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHRcdGlmICh0b2tlbi5raW5kID09PSBcImlkZW50aWZpZXJcIikgcmV0dXJuIHRoaXMucGFyc2VGdW5jdGlvbih0b2tlbi52YWx1ZSk7XG5cdFx0dGhyb3cgbmV3IFN5bnRheEVycm9yKFwiRXhwZWN0ZWQgYSBUeXBlZCBPTSBudW1lcmljIHZhbHVlXCIpO1xuXHR9XG5cdHBhcnNlRnVuY3Rpb24obmFtZSkge1xuXHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIihcIik7XG5cdFx0aWYgKG5hbWUgPT09IFwiY2FsY1wiKSB7XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHRoaXMucGFyc2VTdW0oKTtcblx0XHRcdHRoaXMuY29uc3VtZVN5bWJvbChcIilcIik7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHRcdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRcdGlmICghdGhpcy5tYXRjaGVzU3ltYm9sKFwiKVwiKSkge1xuXHRcdFx0dmFsdWVzLnB1c2godGhpcy5wYXJzZVN1bSgpKTtcblx0XHRcdHdoaWxlICh0aGlzLm1hdGNoZXNTeW1ib2woXCIsXCIpKSB7XG5cdFx0XHRcdHRoaXMuY29uc3VtZSgpO1xuXHRcdFx0XHR2YWx1ZXMucHVzaCh0aGlzLnBhcnNlU3VtKCkpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLmNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdGlmIChuYW1lID09PSBcIm1pblwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwibWluKCkgcmVxdWlyZXMgYSB2YWx1ZVwiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoTWluXCIsIC4uLnZhbHVlcyk7XG5cdFx0fVxuXHRcdGlmIChuYW1lID09PSBcIm1heFwiKSB7XG5cdFx0XHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwibWF4KCkgcmVxdWlyZXMgYSB2YWx1ZVwiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoTWF4XCIsIC4uLnZhbHVlcyk7XG5cdFx0fVxuXHRcdGlmIChuYW1lID09PSBcImNsYW1wXCIpIHtcblx0XHRcdGlmICh2YWx1ZXMubGVuZ3RoICE9PSAzKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJjbGFtcCgpIHJlcXVpcmVzIHRocmVlIHZhbHVlc1wiKTtcblx0XHRcdHJldHVybiB0aGlzLmNyZWF0ZU1hdGgoXCJDU1NNYXRoQ2xhbXBcIiwgdmFsdWVzWzBdLCB2YWx1ZXNbMV0sIHZhbHVlc1syXSk7XG5cdFx0fVxuXHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgVHlwZWQgT00gZnVuY3Rpb24gXCIke25hbWV9XCJgKTtcblx0fVxufTtcbnZhciBidWlsZE51bWVyaWNUeXBlZE9NVHJlZSA9IChjc3NWYWx1ZSwgd2luLCByZWFjdGl2ZVNsb3RzLCB0eXBlZFNsb3RzKSA9PiB7XG5cdGNvbnN0IHJlYWN0aXZlQnlNYXJrZXIgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCB0eXBlZEJ5TWFya2VyID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHJlYWN0aXZlU2xvdHMpIHJlYWN0aXZlQnlNYXJrZXIuc2V0KHNsb3QubWFya2VyLCBzbG90KTtcblx0Zm9yIChjb25zdCBzbG90IG9mIHR5cGVkU2xvdHMpIHR5cGVkQnlNYXJrZXIuc2V0KHNsb3QubWFya2VyLCBzbG90KTtcblx0cmV0dXJuIG5ldyBOdW1lcmljVHlwZWRPTVBhcnNlcih0b2tlbml6ZU51bWVyaWNDU1MoY3NzVmFsdWUpLCB3aW4sIHJlYWN0aXZlQnlNYXJrZXIsIHR5cGVkQnlNYXJrZXIpLnBhcnNlKCk7XG59O1xudmFyIGlzVHJhbnNmb3JtU3R5bGVQcm9wZXJ0eSA9IChwcm9wZXJ0eSkgPT4ge1xuXHRyZXR1cm4gcHJvcGVydHkudHJpbSgpLnRvTG93ZXJDYXNlKCkgPT09IFwidHJhbnNmb3JtXCI7XG59O1xudmFyIGJ1aWxkVHJhbnNmb3JtVHlwZWRPTVRyZWUgPSAoY3NzVmFsdWUsIHdpbiwgcmVhY3RpdmVTbG90cywgdHlwZWRTbG90cykgPT4ge1xuXHRjb25zdCB0b2tlbnMgPSB0b2tlbml6ZU51bWVyaWNDU1MoY3NzVmFsdWUpO1xuXHRjb25zdCBsZWF2ZXMgPSBbXTtcblx0Y29uc3QgY29tcG9uZW50cyA9IFtdO1xuXHRjb25zdCByZWFjdGl2ZUJ5TWFya2VyID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgdHlwZWRCeU1hcmtlciA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGZvciAoY29uc3Qgc2xvdCBvZiByZWFjdGl2ZVNsb3RzKSByZWFjdGl2ZUJ5TWFya2VyLnNldChzbG90Lm1hcmtlciwgc2xvdCk7XG5cdGZvciAoY29uc3Qgc2xvdCBvZiB0eXBlZFNsb3RzKSB0eXBlZEJ5TWFya2VyLnNldChzbG90Lm1hcmtlciwgc2xvdCk7XG5cdGNvbnN0IHplcm9QeCA9ICgpID0+IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHdpbiwgXCJweFwiLCAwKTtcblx0Y29uc3Qgb25lTnVtYmVyID0gKCkgPT4gY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAxKTtcblx0bGV0IGluZGV4ID0gMDtcblx0Y29uc3QgY3VycmVudCA9ICgpID0+IHRva2Vuc1tpbmRleF07XG5cdGNvbnN0IGNvbnN1bWUgPSAoKSA9PiB7XG5cdFx0Y29uc3QgdG9rZW4gPSB0b2tlbnNbaW5kZXhdO1xuXHRcdGlmICghdG9rZW4pIHRocm93IG5ldyBTeW50YXhFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIHRyYW5zZm9ybSBleHByZXNzaW9uXCIpO1xuXHRcdGluZGV4Kys7XG5cdFx0cmV0dXJuIHRva2VuO1xuXHR9O1xuXHRjb25zdCBjb25zdW1lU3ltYm9sID0gKHN5bWJvbCkgPT4ge1xuXHRcdGNvbnN0IHRva2VuID0gY29uc3VtZSgpO1xuXHRcdGlmICh0b2tlbi5raW5kICE9PSBcInN5bWJvbFwiIHx8IHRva2VuLnZhbHVlICE9PSBzeW1ib2wpIHRocm93IG5ldyBTeW50YXhFcnJvcihgRXhwZWN0ZWQgXCIke3N5bWJvbH1cImApO1xuXHR9O1xuXHRjb25zdCBwYXJzZUFyZ3VtZW50ID0gKCkgPT4ge1xuXHRcdGNvbnN0IHN0YXJ0ID0gaW5kZXg7XG5cdFx0bGV0IGRlcHRoID0gMDtcblx0XHR3aGlsZSAoaW5kZXggPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0XHRjb25zdCB0b2tlbiA9IHRva2Vuc1tpbmRleF07XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIoXCIpIHtcblx0XHRcdFx0ZGVwdGgrKztcblx0XHRcdFx0aW5kZXgrKztcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIpXCIpIHtcblx0XHRcdFx0aWYgKGRlcHRoID09PSAwKSBicmVhaztcblx0XHRcdFx0ZGVwdGgtLTtcblx0XHRcdFx0aW5kZXgrKztcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAodG9rZW4ua2luZCA9PT0gXCJzeW1ib2xcIiAmJiB0b2tlbi52YWx1ZSA9PT0gXCIsXCIgJiYgZGVwdGggPT09IDApIGJyZWFrO1xuXHRcdFx0aW5kZXgrKztcblx0XHR9XG5cdFx0Y29uc3Qgc2xpY2UgPSB0b2tlbnMuc2xpY2Uoc3RhcnQsIGluZGV4KTtcblx0XHRpZiAoc2xpY2UubGVuZ3RoID09PSAwKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFbXB0eSB0cmFuc2Zvcm0gZnVuY3Rpb24gYXJndW1lbnRcIik7XG5cdFx0Y29uc3QgdHJlZSA9IG5ldyBOdW1lcmljVHlwZWRPTVBhcnNlcihzbGljZSwgd2luLCByZWFjdGl2ZUJ5TWFya2VyLCB0eXBlZEJ5TWFya2VyKS5wYXJzZSgpO1xuXHRcdGxlYXZlcy5wdXNoKC4uLnRyZWUubGVhdmVzKTtcblx0XHRyZXR1cm4gdHJlZS5yb290O1xuXHR9O1xuXHRjb25zdCBwYXJzZUFyZ3VtZW50TGlzdCA9ICgpID0+IHtcblx0XHRjb25zdCBhcmdzID0gW107XG5cdFx0Y29uc3VtZVN5bWJvbChcIihcIik7XG5cdFx0aWYgKCEoY3VycmVudCgpPy5raW5kID09PSBcInN5bWJvbFwiICYmIGN1cnJlbnQoKT8udmFsdWUgPT09IFwiKVwiKSkge1xuXHRcdFx0YXJncy5wdXNoKHBhcnNlQXJndW1lbnQoKSk7XG5cdFx0XHR3aGlsZSAoY3VycmVudCgpPy5raW5kID09PSBcInN5bWJvbFwiICYmIGN1cnJlbnQoKT8udmFsdWUgPT09IFwiLFwiKSB7XG5cdFx0XHRcdGNvbnN1bWUoKTtcblx0XHRcdFx0YXJncy5wdXNoKHBhcnNlQXJndW1lbnQoKSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNvbnN1bWVTeW1ib2woXCIpXCIpO1xuXHRcdHJldHVybiBhcmdzO1xuXHR9O1xuXHRjb25zdCBjcmVhdGVDb21wb25lbnQgPSAobmFtZSwgYXJncykgPT4ge1xuXHRcdGNvbnN0IGN0b3IgPSAoY2xhc3NOYW1lKSA9PiB7XG5cdFx0XHRjb25zdCBDdG9yID0gZ2V0V2luZG93Q29uc3RydWN0b3Iod2luLCBjbGFzc05hbWUpO1xuXHRcdFx0aWYgKHR5cGVvZiBDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoYCR7Y2xhc3NOYW1lfSBpcyBub3Qgc3VwcG9ydGVkYCk7XG5cdFx0XHRyZXR1cm4gQ3Rvcjtcblx0XHR9O1xuXHRcdHN3aXRjaCAobmFtZSkge1xuXHRcdFx0Y2FzZSBcInRyYW5zbGF0ZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFRyYW5zbGF0ZSA9IGN0b3IoXCJDU1NUcmFuc2xhdGVcIik7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMSkgcmV0dXJuIG5ldyBUcmFuc2xhdGUoYXJnc1swXSwgemVyb1B4KCkpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDIpIHJldHVybiBuZXcgVHJhbnNsYXRlKGFyZ3NbMF0sIGFyZ3NbMV0pO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDMpIHJldHVybiBuZXcgVHJhbnNsYXRlKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ0cmFuc2xhdGUoKSBleHBlY3RzIDEuLjMgYXJnc1wiKTtcblx0XHRcdH1cblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV4XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKGFyZ3NbMF0sIHplcm9QeCgpKTtcblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV5XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKHplcm9QeCgpLCBhcmdzWzBdKTtcblx0XHRcdGNhc2UgXCJ0cmFuc2xhdGV6XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NUcmFuc2xhdGVcIikpKHplcm9QeCgpLCB6ZXJvUHgoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwidHJhbnNsYXRlM2RcIjpcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoICE9PSAzKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJ0cmFuc2xhdGUzZCgpIGV4cGVjdHMgMyBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTVHJhbnNsYXRlXCIpKShhcmdzWzBdLCBhcmdzWzFdLCBhcmdzWzJdKTtcblx0XHRcdGNhc2UgXCJzY2FsZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFNjYWxlID0gY3RvcihcIkNTU1NjYWxlXCIpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDEpIHJldHVybiBuZXcgU2NhbGUoYXJnc1swXSwgYXJnc1swXSk7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMikgcmV0dXJuIG5ldyBTY2FsZShhcmdzWzBdLCBhcmdzWzFdKTtcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAzKSByZXR1cm4gbmV3IFNjYWxlKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0XHR0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJzY2FsZSgpIGV4cGVjdHMgMS4uMyBhcmdzXCIpO1xuXHRcdFx0fVxuXHRcdFx0Y2FzZSBcInNjYWxleFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2NhbGVcIikpKGFyZ3NbMF0sIG9uZU51bWJlcigpKTtcblx0XHRcdGNhc2UgXCJzY2FsZXlcIjogcmV0dXJuIG5ldyAoY3RvcihcIkNTU1NjYWxlXCIpKShvbmVOdW1iZXIoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwic2NhbGV6XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NTY2FsZVwiKSkob25lTnVtYmVyKCksIG9uZU51bWJlcigpLCBhcmdzWzBdKTtcblx0XHRcdGNhc2UgXCJzY2FsZTNkXCI6XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCAhPT0gMykgdGhyb3cgbmV3IFN5bnRheEVycm9yKFwic2NhbGUzZCgpIGV4cGVjdHMgMyBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2NhbGVcIikpKGFyZ3NbMF0sIGFyZ3NbMV0sIGFyZ3NbMl0pO1xuXHRcdFx0Y2FzZSBcInJvdGF0ZVwiOiB7XG5cdFx0XHRcdGNvbnN0IFJvdGF0ZSA9IGN0b3IoXCJDU1NSb3RhdGVcIik7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gMSkgcmV0dXJuIG5ldyBSb3RhdGUoYXJnc1swXSk7XG5cdFx0XHRcdGlmIChhcmdzLmxlbmd0aCA9PT0gNCkgcmV0dXJuIG5ldyBSb3RhdGUoYXJnc1swXSwgYXJnc1sxXSwgYXJnc1syXSwgYXJnc1szXSk7XG5cdFx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcInJvdGF0ZSgpIGV4cGVjdHMgMSBvciA0IGFyZ3NcIik7XG5cdFx0XHR9XG5cdFx0XHRjYXNlIFwicm90YXRleFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShvbmVOdW1iZXIoKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRleVwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBvbmVOdW1iZXIoKSwgY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCAwKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRlelwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwibnVtYmVyXCIsIDApLCBvbmVOdW1iZXIoKSwgYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicm90YXRlM2RcIjpcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoICE9PSA0KSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJyb3RhdGUzZCgpIGV4cGVjdHMgNCBhcmdzXCIpO1xuXHRcdFx0XHRyZXR1cm4gbmV3IChjdG9yKFwiQ1NTUm90YXRlXCIpKShhcmdzWzBdLCBhcmdzWzFdLCBhcmdzWzJdLCBhcmdzWzNdKTtcblx0XHRcdGNhc2UgXCJza2V3XCI6IHtcblx0XHRcdFx0Y29uc3QgU2tldyA9IGN0b3IoXCJDU1NTa2V3XCIpO1xuXHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPT09IDEpIHJldHVybiBuZXcgU2tldyhhcmdzWzBdLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIFwiZGVnXCIsIDApKTtcblx0XHRcdFx0aWYgKGFyZ3MubGVuZ3RoID09PSAyKSByZXR1cm4gbmV3IFNrZXcoYXJnc1swXSwgYXJnc1sxXSk7XG5cdFx0XHRcdHRocm93IG5ldyBTeW50YXhFcnJvcihcInNrZXcoKSBleHBlY3RzIDEuLjIgYXJnc1wiKTtcblx0XHRcdH1cblx0XHRcdGNhc2UgXCJza2V3eFwiOiByZXR1cm4gbmV3IChjdG9yKFwiQ1NTU2tld1hcIikpKGFyZ3NbMF0pO1xuXHRcdFx0Y2FzZSBcInNrZXd5XCI6IHJldHVybiBuZXcgKGN0b3IoXCJDU1NTa2V3WVwiKSkoYXJnc1swXSk7XG5cdFx0XHRjYXNlIFwicGVyc3BlY3RpdmVcIjogcmV0dXJuIG5ldyAoY3RvcihcIkNTU1BlcnNwZWN0aXZlXCIpKShhcmdzWzBdKTtcblx0XHRcdGRlZmF1bHQ6IHRocm93IG5ldyBTeW50YXhFcnJvcihgVW5zdXBwb3J0ZWQgdHJhbnNmb3JtIGZ1bmN0aW9uIFwiJHtuYW1lfVwiYCk7XG5cdFx0fVxuXHR9O1xuXHR3aGlsZSAoaW5kZXggPCB0b2tlbnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdG9rZW4gPSBjb25zdW1lKCk7XG5cdFx0aWYgKHRva2VuLmtpbmQgIT09IFwiaWRlbnRpZmllclwiKSB0aHJvdyBuZXcgU3ludGF4RXJyb3IoXCJFeHBlY3RlZCBhIHRyYW5zZm9ybSBmdW5jdGlvbiBuYW1lXCIpO1xuXHRcdGNvbnN0IGFyZ3MgPSBwYXJzZUFyZ3VtZW50TGlzdCgpO1xuXHRcdGNvbXBvbmVudHMucHVzaChjcmVhdGVDb21wb25lbnQodG9rZW4udmFsdWUsIGFyZ3MpKTtcblx0fVxuXHRpZiAoY29tcG9uZW50cy5sZW5ndGggPT09IDApIHRocm93IG5ldyBTeW50YXhFcnJvcihcIkVtcHR5IHRyYW5zZm9ybSBsaXN0XCIpO1xuXHRjb25zdCBDU1NUcmFuc2Zvcm1WYWx1ZUN0b3IgPSBnZXRXaW5kb3dDb25zdHJ1Y3Rvcih3aW4sIFwiQ1NTVHJhbnNmb3JtVmFsdWVcIik7XG5cdGlmICh0eXBlb2YgQ1NTVHJhbnNmb3JtVmFsdWVDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NUcmFuc2Zvcm1WYWx1ZSBpcyBub3Qgc3VwcG9ydGVkXCIpO1xuXHRyZXR1cm4ge1xuXHRcdHJvb3Q6IG5ldyBDU1NUcmFuc2Zvcm1WYWx1ZUN0b3IoY29tcG9uZW50cyksXG5cdFx0bGVhdmVzXG5cdH07XG59O1xudmFyIGJ1aWxkVHlwZWRPTVN0eWxlVmFsdWUgPSAocHJvcGVydHksIGNzc1ZhbHVlLCB3aW4sIHJlYWN0aXZlU2xvdHMsIHR5cGVkU2xvdHMpID0+IHtcblx0aWYgKGlzVHJhbnNmb3JtU3R5bGVQcm9wZXJ0eShwcm9wZXJ0eSkpIHJldHVybiBidWlsZFRyYW5zZm9ybVR5cGVkT01UcmVlKGNzc1ZhbHVlLCB3aW4sIHJlYWN0aXZlU2xvdHMsIHR5cGVkU2xvdHMpO1xuXHRyZXR1cm4gYnVpbGROdW1lcmljVHlwZWRPTVRyZWUoY3NzVmFsdWUsIHdpbiwgcmVhY3RpdmVTbG90cywgdHlwZWRTbG90cyk7XG59O1xudmFyIGFkZE11dGFibGVMZWF2ZXMgPSAodGFyZ2V0LCBsZWF2ZXMpID0+IHtcblx0Zm9yIChjb25zdCBsZWFmIG9mIGxlYXZlcykge1xuXHRcdGNvbnN0IGN1cnJlbnQgPSB0YXJnZXQuZ2V0KGxlYWYuc2xvdC5tYXJrZXIpO1xuXHRcdGlmIChjdXJyZW50KSBjdXJyZW50LnB1c2gobGVhZik7XG5cdFx0ZWxzZSB0YXJnZXQuc2V0KGxlYWYuc2xvdC5tYXJrZXIsIFtsZWFmXSk7XG5cdH1cbn07XG52YXIgYXR0YWNoTGVhZlRhcmdldHMgPSAobGVhdmVzLCBwcm9wZXJ0eSwgcm9vdCkgPT4ge1xuXHRyZXR1cm4gbGVhdmVzLm1hcCgobGVhZikgPT4gKHtcblx0XHRzbG90OiBsZWFmLnNsb3QsXG5cdFx0dmFsdWU6IGxlYWYudmFsdWUsXG5cdFx0cHJvcGVydHksXG5cdFx0cm9vdFxuXHR9KSk7XG59O1xudmFyIGFwcGx5U3R5bGVUZW1wbGF0ZSA9IChlbGVtZW50LCBjc3NUZXh0LCB0eXBlZFNsb3RzLCByZWFjdGl2ZVNsb3RzLCB2YXJpYWJsZXMsIGFuaW1hdGFibGVTbG90cykgPT4ge1xuXHRjb25zdCBwcm9iZSA9IGVsZW1lbnQub3duZXJEb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcblx0cHJvYmUuc3R5bGUuY3NzVGV4dCA9IGNzc1RleHQ7XG5cdGFwcGx5Tm9ybWFsaXplZElubGluZVN0eWxlKGVsZW1lbnQsIFwiXCIpO1xuXHRjb25zdCB0YXJnZXQgPSBlbGVtZW50O1xuXHRjb25zdCBzdHlsZU1hcCA9IHRhcmdldC5hdHRyaWJ1dGVTdHlsZU1hcCA/PyB0YXJnZXQuc3R5bGVNYXA7XG5cdGNvbnN0IHdpbiA9IGVsZW1lbnQub3duZXJEb2N1bWVudC5kZWZhdWx0VmlldyA/PyBnbG9iYWxUaGlzO1xuXHRjb25zdCBDU1NTdHlsZVZhbHVlQ3RvciA9IHdpbj8uQ1NTU3R5bGVWYWx1ZSA/PyBnbG9iYWxUaGlzLkNTU1N0eWxlVmFsdWU7XG5cdGNvbnN0IG11dGFibGVMZWF2ZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCByZXF1aXJlZENTU1ZhcmlhYmxlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdGNvbnN0IHN1YnNjcmlwdGlvbnMgPSBbXTtcblx0Y29uc3QgcHJvcGVydHlNb2RlT3duZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRmb3IgKGNvbnN0IHNsb3Qgb2YgYW5pbWF0YWJsZVNsb3RzKSB7XG5cdFx0bGV0IHBsYW4gPSBudWxsO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgcHJvYmUuc3R5bGUubGVuZ3RoOyBpKyspIHtcblx0XHRcdGNvbnN0IHByb3BlcnR5ID0gcHJvYmUuc3R5bGUuaXRlbShpKTtcblx0XHRcdGNvbnN0IHBhcnNlZFZhbHVlID0gcHJvYmUuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShwcm9wZXJ0eSk7XG5cdFx0XHRpZiAoaXNEaXJlY3RTbG90VmFsdWUocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSkge1xuXHRcdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRcdG1vZGU6IFwicHJvcGVydHlcIixcblx0XHRcdFx0XHR0YXJnZXQ6IHByb3BlcnR5XG5cdFx0XHRcdH07XG5cdFx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHNlcmlhbGl6ZUFuaW1hdGFibGVDc3NWYWx1ZShzbG90LnZhbHVlLnZhbHVlKSk7XG5cdFx0XHRcdHByb3BlcnR5TW9kZU93bmVkLmFkZChwcm9wZXJ0eSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0aWYgKGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBzbG90Lm1hcmtlciwgc2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRcdG1vZGU6IFwicHJvcGVydHlcIixcblx0XHRcdFx0XHR0YXJnZXQ6IHByb3BlcnR5LFxuXHRcdFx0XHRcdHVuaXQ6IHNsb3QubXVsdGlwbGllZEJ5VW5pdFxuXHRcdFx0XHR9O1xuXHRcdFx0XHRlbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KHByb3BlcnR5LCBzZXJpYWxpemVBbmltYXRhYmxlQ3NzVmFsdWUoc2xvdC52YWx1ZS52YWx1ZSwgc2xvdC5tdWx0aXBsaWVkQnlVbml0KSk7XG5cdFx0XHRcdHByb3BlcnR5TW9kZU93bmVkLmFkZChwcm9wZXJ0eSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAoIXBsYW4pIHtcblx0XHRcdGNvbnN0IGluaXRpYWxOdW1iZXIgPSBOdW1iZXIoc2xvdC52YWx1ZS52YWx1ZSkgfHwgMDtcblx0XHRcdGVuc3VyZVJlZ2lzdGVyZWROdW1iZXJQcm9wZXJ0eSh3aW4sIHNsb3QubWFya2VyLCBpbml0aWFsTnVtYmVyKTtcblx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkoc2xvdC5tYXJrZXIsIFN0cmluZyhpbml0aWFsTnVtYmVyKSk7XG5cdFx0XHRwbGFuID0ge1xuXHRcdFx0XHRtb2RlOiBcImN1c3RvbS1wcm9wZXJ0eVwiLFxuXHRcdFx0XHR0YXJnZXQ6IHNsb3QubWFya2VyXG5cdFx0XHR9O1xuXHRcdH1cblx0XHRzdWJzY3JpcHRpb25zLnB1c2goc2xvdC52YWx1ZS5hdHRhY2goZWxlbWVudCwgcGxhbikpO1xuXHR9XG5cdGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBwcm9iZS5zdHlsZS5sZW5ndGg7IGluZGV4KyspIHtcblx0XHRjb25zdCBwcm9wZXJ0eSA9IHByb2JlLnN0eWxlLml0ZW0oaW5kZXgpO1xuXHRcdGlmIChwcm9wZXJ0eU1vZGVPd25lZC5oYXMocHJvcGVydHkpKSBjb250aW51ZTtcblx0XHRjb25zdCBwYXJzZWRWYWx1ZSA9IHByb2JlLnN0eWxlLmdldFByb3BlcnR5VmFsdWUocHJvcGVydHkpO1xuXHRcdGNvbnN0IHByaW9yaXR5ID0gcHJvYmUuc3R5bGUuZ2V0UHJvcGVydHlQcmlvcml0eShwcm9wZXJ0eSk7XG5cdFx0Y29uc3QgdXNlZFR5cGVkU2xvdHMgPSB0eXBlZFNsb3RzLmZpbHRlcigoc2xvdCkgPT4gY29udGFpbnNNYXJrZXIocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSk7XG5cdFx0Y29uc3QgdXNlZFJlYWN0aXZlU2xvdHMgPSByZWFjdGl2ZVNsb3RzLmZpbHRlcigoc2xvdCkgPT4gY29udGFpbnNNYXJrZXIocGFyc2VkVmFsdWUsIHNsb3QubWFya2VyKSk7XG5cdFx0aWYgKHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA9PT0gMCAmJiB1c2VkUmVhY3RpdmVTbG90cy5sZW5ndGggPT09IDApIHtcblx0XHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHBhcnNlZFZhbHVlLCBwcmlvcml0eSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0Y29uc3QgY2FuVXNlVHlwZWRPTSA9IHN0eWxlTWFwPy5zZXQgJiYgIXByaW9yaXR5ICYmICFwcm9wZXJ0eS5zdGFydHNXaXRoKFwiLS1cIik7XG5cdFx0bGV0IGFwcGxpZWRUaHJvdWdoVHlwZWRPTSA9IGZhbHNlO1xuXHRcdGlmIChjYW5Vc2VUeXBlZE9NICYmIHVzZWRSZWFjdGl2ZVNsb3RzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRjb25zdCBkaXJlY3RTbG90ID0gdXNlZFJlYWN0aXZlU2xvdHMubGVuZ3RoID09PSAxICYmIHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA9PT0gMCA/IHVzZWRSZWFjdGl2ZVNsb3RzWzBdIDogbnVsbDtcblx0XHRcdGlmIChkaXJlY3RTbG90ICYmIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBkaXJlY3RTbG90Lm1hcmtlciwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRjb25zdCBsaW5rZWRWYWx1ZSA9IGNyZWF0ZVR5cGVkVW5pdFZhbHVlKHdpbiwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0LCByZWFkUmVhY3RpdmVOdW1iZXIoZGlyZWN0U2xvdCkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGxpbmtlZFZhbHVlKTtcblx0XHRcdFx0YWRkTXV0YWJsZUxlYXZlcyhtdXRhYmxlTGVhdmVzLCBhdHRhY2hMZWFmVGFyZ2V0cyhbe1xuXHRcdFx0XHRcdHNsb3Q6IGRpcmVjdFNsb3QsXG5cdFx0XHRcdFx0dmFsdWU6IGxpbmtlZFZhbHVlXG5cdFx0XHRcdH1dLCBwcm9wZXJ0eSwgbGlua2VkVmFsdWUpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSBpZiAoZGlyZWN0U2xvdCAmJiBpc0RpcmVjdFNsb3RWYWx1ZShwYXJzZWRWYWx1ZSwgZGlyZWN0U2xvdC5tYXJrZXIpKSB7XG5cdFx0XHRcdGNvbnN0IGxpbmtlZFZhbHVlID0gY3JlYXRlVHlwZWRVbml0VmFsdWUod2luLCBcIm51bWJlclwiLCByZWFkUmVhY3RpdmVOdW1iZXIoZGlyZWN0U2xvdCkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGxpbmtlZFZhbHVlKTtcblx0XHRcdFx0YWRkTXV0YWJsZUxlYXZlcyhtdXRhYmxlTGVhdmVzLCBhdHRhY2hMZWFmVGFyZ2V0cyhbe1xuXHRcdFx0XHRcdHNsb3Q6IGRpcmVjdFNsb3QsXG5cdFx0XHRcdFx0dmFsdWU6IGxpbmtlZFZhbHVlXG5cdFx0XHRcdH1dLCBwcm9wZXJ0eSwgbGlua2VkVmFsdWUpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGNvbnN0IHRyZWUgPSBidWlsZFR5cGVkT01TdHlsZVZhbHVlKHByb3BlcnR5LCBwYXJzZWRWYWx1ZSwgd2luLCB1c2VkUmVhY3RpdmVTbG90cywgdXNlZFR5cGVkU2xvdHMpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHRyZWUucm9vdCk7XG5cdFx0XHRcdGFkZE11dGFibGVMZWF2ZXMobXV0YWJsZUxlYXZlcywgYXR0YWNoTGVhZlRhcmdldHModHJlZS5sZWF2ZXMsIHByb3BlcnR5LCB0cmVlLnJvb3QpKTtcblx0XHRcdFx0YXBwbGllZFRocm91Z2hUeXBlZE9NID0gdHJ1ZTtcblx0XHRcdH1cblx0XHR9IGNhdGNoIHt9XG5cdFx0aWYgKGFwcGxpZWRUaHJvdWdoVHlwZWRPTSkgY29udGludWU7XG5cdFx0aWYgKGNhblVzZVR5cGVkT00gJiYgdXNlZFJlYWN0aXZlU2xvdHMubGVuZ3RoID09PSAwICYmIHVzZWRUeXBlZFNsb3RzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRjb25zdCBkaXJlY3RTbG90ID0gdXNlZFR5cGVkU2xvdHMubGVuZ3RoID09PSAxID8gdXNlZFR5cGVkU2xvdHNbMF0gOiBudWxsO1xuXHRcdFx0aWYgKGRpcmVjdFNsb3QgJiYgaXNEaXJlY3RTbG90VmFsdWUocGFyc2VkVmFsdWUsIGRpcmVjdFNsb3QubWFya2VyKSkge1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIGRpcmVjdFNsb3QudmFsdWUpO1xuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fSBlbHNlIGlmIChkaXJlY3RTbG90ICYmIGlzRGlyZWN0U2xvdFVuaXRQcm9kdWN0KHBhcnNlZFZhbHVlLCBkaXJlY3RTbG90Lm1hcmtlciwgZGlyZWN0U2xvdC5tdWx0aXBsaWVkQnlVbml0KSkge1xuXHRcdFx0XHRjb25zdCBDU1NNYXRoUHJvZHVjdEN0b3IgPSBnZXRXaW5kb3dDb25zdHJ1Y3Rvcih3aW4sIFwiQ1NTTWF0aFByb2R1Y3RcIik7XG5cdFx0XHRcdGlmICh0eXBlb2YgQ1NTTWF0aFByb2R1Y3RDdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDU1NNYXRoUHJvZHVjdCBpcyBub3Qgc3VwcG9ydGVkXCIpO1xuXHRcdFx0XHRjb25zdCBwcm9kdWN0ID0gbmV3IENTU01hdGhQcm9kdWN0Q3RvcihkaXJlY3RTbG90LnZhbHVlLCBjcmVhdGVUeXBlZFVuaXRWYWx1ZSh3aW4sIGRpcmVjdFNsb3QubXVsdGlwbGllZEJ5VW5pdCwgMSkpO1xuXHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHByb2R1Y3QpO1xuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRjb25zdCB0cmVlID0gYnVpbGRUeXBlZE9NU3R5bGVWYWx1ZShwcm9wZXJ0eSwgcGFyc2VkVmFsdWUsIHdpbiwgW10sIHVzZWRUeXBlZFNsb3RzKTtcblx0XHRcdFx0XHRzdHlsZU1hcC5zZXQocHJvcGVydHksIHRyZWUucm9vdCk7XG5cdFx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRcdGNvbnN0IHJlY29uc3RydWN0ZWQgPSByZXBsYWNlVHlwZWRNYXJrZXJzKHBhcnNlZFZhbHVlLCB1c2VkVHlwZWRTbG90cyk7XG5cdFx0XHRcdFx0c2V0UGFyc2VkVHlwZWRWYWx1ZShzdHlsZU1hcCwgQ1NTU3R5bGVWYWx1ZUN0b3IsIHByb3BlcnR5LCByZWNvbnN0cnVjdGVkKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRhcHBsaWVkVGhyb3VnaFR5cGVkT00gPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH0gY2F0Y2gge31cblx0XHRpZiAoYXBwbGllZFRocm91Z2hUeXBlZE9NKSBjb250aW51ZTtcblx0XHRjb25zdCByZWNvbnN0cnVjdGVkID0gcmVwbGFjZVR5cGVkTWFya2VycyhwYXJzZWRWYWx1ZSwgdXNlZFR5cGVkU2xvdHMpO1xuXHRcdGVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkocHJvcGVydHksIHJlY29uc3RydWN0ZWQsIHByaW9yaXR5KTtcblx0XHRmb3IgKGNvbnN0IHNsb3Qgb2YgdXNlZFJlYWN0aXZlU2xvdHMpIHJlcXVpcmVkQ1NTVmFyaWFibGVzLmFkZChzbG90Lm1hcmtlcik7XG5cdH1cblx0Zm9yIChjb25zdCBzbG90IG9mIHJlYWN0aXZlU2xvdHMpIHtcblx0XHRjb25zdCBsZWF2ZXMgPSBtdXRhYmxlTGVhdmVzLmdldChzbG90Lm1hcmtlcikgPz8gW107XG5cdFx0Y29uc3QgbmVlZHNDU1NWYXJpYWJsZSA9IHJlcXVpcmVkQ1NTVmFyaWFibGVzLmhhcyhzbG90Lm1hcmtlcik7XG5cdFx0aWYgKGxlYXZlcy5sZW5ndGggPT09IDAgJiYgIW5lZWRzQ1NTVmFyaWFibGUpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IGJpbmRXaXRoKGVsZW1lbnQsIHNsb3QubWFya2VyLCBzbG90LnZhbHVlLCBmdW5jdGlvbiguLi5hcmdzKSB7XG5cdFx0XHRpZiAobGVhdmVzLmxlbmd0aCA+IDApIHRyeSB7XG5cdFx0XHRcdGNvbnN0IG5leHRWYWx1ZSA9IHJlYWRSZWFjdGl2ZU51bWJlcihzbG90KTtcblx0XHRcdFx0Y29uc3QgZGlydHlSb290cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRcdGZvciAoY29uc3QgbGVhZiBvZiBsZWF2ZXMpIHtcblx0XHRcdFx0XHRsZWFmLnZhbHVlLnZhbHVlID0gbmV4dFZhbHVlO1xuXHRcdFx0XHRcdGRpcnR5Um9vdHMuc2V0KGxlYWYucHJvcGVydHksIGxlYWYucm9vdCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKHN0eWxlTWFwPy5zZXQpIGZvciAoY29uc3QgW3Byb3BlcnR5TmFtZSwgcm9vdF0gb2YgZGlydHlSb290cykgc3R5bGVNYXAuc2V0KHByb3BlcnR5TmFtZSwgcm9vdCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRpZiAobmVlZHNDU1NWYXJpYWJsZSkgaGFuZGxlU3R5bGVDaGFuZ2UuYXBwbHkodGhpcywgYXJncyk7XG5cdFx0fSk7XG5cdFx0c3Vic2NyaXB0aW9ucy5wdXNoKHN1YnNjcmlwdGlvbik7XG5cdH1cblx0Zm9yIChjb25zdCBuYW1lIG9mIHJlcXVpcmVkQ1NTVmFyaWFibGVzKSB7XG5cdFx0aWYgKHJlYWN0aXZlU2xvdHMuc29tZSgoc2xvdCkgPT4gc2xvdC5tYXJrZXIgPT09IG5hbWUpKSBjb250aW51ZTtcblx0XHRjb25zdCB2YWx1ZSA9IHZhcmlhYmxlcy5nZXQobmFtZSk7XG5cdFx0aWYgKHZhbHVlID09IG51bGwpIGNvbnRpbnVlO1xuXHRcdHN1YnNjcmlwdGlvbnMucHVzaChiaW5kV2l0aChlbGVtZW50LCBuYW1lLCB2YWx1ZSwgaGFuZGxlU3R5bGVDaGFuZ2UpKTtcblx0fVxuXHRwcnVuZUVtcHR5U3R5bGVBdHRyaWJ1dGUoZWxlbWVudCk7XG5cdHJldHVybiAoKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBzdWJzY3JpcHRpb24gb2Ygc3Vic2NyaXB0aW9ucykgc3Vic2NyaXB0aW9uPy4oKTtcblx0fTtcbn07XG52YXIgY29tcGxpbGVTdGF0aWNDU1NUZXh0ID0gKGZvclJldHVybikgPT4ge1xuXHRjb25zdCBbYXBwbHksIHByb3BlcnRpZXMsIHZhcmlhYmxlc10gPSBmb3JSZXR1cm47XG5cdGNvbnN0IGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXHRhcHBseShlbGVtZW50KTtcblx0cmV0dXJuIGVsZW1lbnQuc3R5bGUuY3NzVGV4dDtcbn07XG52YXIgUyA9IChzdHJpbmdzLCAuLi52YWx1ZXMpID0+IHtcblx0Y29uc3QgdGVtcGxhdGVJZCA9IHN0eWxlVGVtcGxhdGVJZCsrO1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gW107XG5cdGNvbnN0IHZhcmlhYmxlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IHR5cGVkU2xvdHMgPSBbXTtcblx0Y29uc3QgcmVhY3RpdmVTbG90cyA9IFtdO1xuXHRjb25zdCBwYXJ0cyA9IFtdO1xuXHRjb25zdCBhbmltYXRhYmxlU2xvdHMgPSBbXTtcblx0Y29uc3QgY29uc3VtZWQgPSBuZXcgQXJyYXkoc3RyaW5ncy5sZW5ndGgpLmZpbGwoMCk7XG5cdGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBzdHJpbmdzLmxlbmd0aDsgaW5kZXgrKykge1xuXHRcdHBhcnRzLnB1c2goc3RyaW5nc1tpbmRleF0uc2xpY2UoY29uc3VtZWRbaW5kZXhdKSk7XG5cdFx0aWYgKGluZGV4ID49IHZhbHVlcy5sZW5ndGgpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHZhbHVlID0gdmFsdWVzW2luZGV4XTtcblx0XHRjb25zdCBuZXh0VGV4dCA9IHN0cmluZ3NbaW5kZXggKyAxXSA/PyBcIlwiO1xuXHRcdGNvbnN0IGF0dGFjaGVkVW5pdCA9IHJlYWRBdHRhY2hlZENTU1VuaXQobmV4dFRleHQpO1xuXHRcdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsdWUpKSB7XG5cdFx0XHRjb25zdCBtYXJrZXIgPSBgLS1mZXN0LXR5cGVkLSR7dGVtcGxhdGVJZH0tJHt0eXBlZFNsb3RzLmxlbmd0aH1gO1xuXHRcdFx0dHlwZWRTbG90cy5wdXNoKHtcblx0XHRcdFx0bWFya2VyLFxuXHRcdFx0XHR2YWx1ZSxcblx0XHRcdFx0bXVsdGlwbGllZEJ5VW5pdDogYXR0YWNoZWRVbml0Py5ub3JtYWxpemVkXG5cdFx0XHR9KTtcblx0XHRcdGlmIChhdHRhY2hlZFVuaXQpIHtcblx0XHRcdFx0cGFydHMucHVzaChgY2FsYyh2YXIoJHttYXJrZXJ9KSAqIDEke2F0dGFjaGVkVW5pdC5hdXRob3JlZH0pYCk7XG5cdFx0XHRcdGNvbnN1bWVkW2luZGV4ICsgMV0gKz0gYXR0YWNoZWRVbml0Lmxlbmd0aDtcblx0XHRcdH0gZWxzZSBwYXJ0cy5wdXNoKGB2YXIoJHttYXJrZXJ9KWApO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmIChpc0FuaW1hdGFibGVWYWx1ZSh2YWx1ZSkpIHtcblx0XHRcdGNvbnN0IG1hcmtlciA9IGAtLWZlc3QtYW5pbS0ke3RlbXBsYXRlSWR9LSR7YW5pbWF0YWJsZVNsb3RzLmxlbmd0aH1gO1xuXHRcdFx0aWYgKGF0dGFjaGVkVW5pdCkge1xuXHRcdFx0XHRwYXJ0cy5wdXNoKGBjYWxjKHZhcigke21hcmtlcn0pICogMSR7YXR0YWNoZWRVbml0LmF1dGhvcmVkfSlgKTtcblx0XHRcdFx0Y29uc3VtZWRbaW5kZXggKyAxXSArPSBhdHRhY2hlZFVuaXQubGVuZ3RoO1xuXHRcdFx0fSBlbHNlIHBhcnRzLnB1c2goYHZhcigke21hcmtlcn0pYCk7XG5cdFx0XHRwcm9wZXJ0aWVzLnB1c2goYEBwcm9wZXJ0eSAke21hcmtlcn0geyBzeW50YXg6IFwiPG51bWJlcj5cIjsgaW5pdGlhbC12YWx1ZTogJHtOdW1iZXIodmFsdWUudmFsdWUpIHx8IDB9OyBpbmhlcml0czogZmFsc2U7IH07YCk7XG5cdFx0XHRhbmltYXRhYmxlU2xvdHMucHVzaCh7XG5cdFx0XHRcdG1hcmtlcixcblx0XHRcdFx0dmFsdWUsXG5cdFx0XHRcdG11bHRpcGxpZWRCeVVuaXQ6IGF0dGFjaGVkVW5pdD8ubm9ybWFsaXplZFxuXHRcdFx0fSk7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdFx0aWYgKGlzUmVhY3RpdmVTdHlsZVZhbHVlKHZhbHVlKSkge1xuXHRcdFx0Y29uc3QgbWFya2VyID0gYC0tZmVzdC1yZWYtJHt0ZW1wbGF0ZUlkfS0ke3JlYWN0aXZlU2xvdHMubGVuZ3RofWA7XG5cdFx0XHRyZWFjdGl2ZVNsb3RzLnB1c2goe1xuXHRcdFx0XHRtYXJrZXIsXG5cdFx0XHRcdHZhbHVlLFxuXHRcdFx0XHRtdWx0aXBsaWVkQnlVbml0OiBhdHRhY2hlZFVuaXQ/Lm5vcm1hbGl6ZWRcblx0XHRcdH0pO1xuXHRcdFx0aWYgKGF0dGFjaGVkVW5pdCkge1xuXHRcdFx0XHRwYXJ0cy5wdXNoKGBjYWxjKHZhcigke21hcmtlcn0pICogMSR7YXR0YWNoZWRVbml0LmF1dGhvcmVkfSlgKTtcblx0XHRcdFx0Y29uc3VtZWRbaW5kZXggKyAxXSArPSBhdHRhY2hlZFVuaXQubGVuZ3RoO1xuXHRcdFx0fSBlbHNlIHBhcnRzLnB1c2goYHZhcigke21hcmtlcn0pYCk7XG5cdFx0XHRjb25zdCBpbml0aWFsVmFsdWUgPSBnZXRSZWFjdGl2ZUluaXRpYWxOdW1iZXIodmFsdWUpO1xuXHRcdFx0cHJvcGVydGllcy5wdXNoKGBAcHJvcGVydHkgJHttYXJrZXJ9IHsgc3ludGF4OiBcIjxudW1iZXI+XCI7IGluaXRpYWwtdmFsdWU6ICR7aW5pdGlhbFZhbHVlfTsgaW5oZXJpdHM6IHRydWU7IH07YCk7XG5cdFx0XHR2YXJpYWJsZXMuc2V0KG1hcmtlciwgdmFsdWUpO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCIgJiYgdmFsdWUgIT0gbnVsbCAmJiBTdHJpbmcodmFsdWUpLnRyaW0oKSAhPT0gXCJcIikgcGFydHMucHVzaChTdHJpbmcodmFsdWUpKTtcblx0fVxuXHRjb25zdCBmb3JSZXR1cm4gPSBbXG5cdFx0KGVsZW1lbnQpID0+IHtcblx0XHRcdHJldHVybiBhcHBseVN0eWxlVGVtcGxhdGUoZWxlbWVudCwgcGFydHMuam9pbihcIlwiKSwgdHlwZWRTbG90cywgcmVhY3RpdmVTbG90cywgdmFyaWFibGVzLCBhbmltYXRhYmxlU2xvdHMpO1xuXHRcdH0sXG5cdFx0cHJvcGVydGllcyxcblx0XHR2YXJpYWJsZXNcblx0XTtcblx0Zm9yUmV0dXJuW1N5bWJvbC50b1N0cmluZ1RhZ10gPSAoKSA9PiBjb21wbGlsZVN0YXRpY0NTU1RleHQoZm9yUmV0dXJuKTtcblx0Zm9yUmV0dXJuW1N5bWJvbC50b1ByaW1pdGl2ZV0gPSAodHlwZSkgPT4ge1xuXHRcdGlmICh0eXBlID09PSBcInN0cmluZ1wiKSByZXR1cm4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdFx0cmV0dXJuIGZvclJldHVyblswXTtcblx0fTtcblx0Zm9yUmV0dXJuLnRvU3RyaW5nID0gKCkgPT4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdGZvclJldHVybi52YWx1ZU9mID0gKCkgPT4gY29tcGxpbGVTdGF0aWNDU1NUZXh0KGZvclJldHVybik7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShmb3JSZXR1cm4sIFwiY3NzVGV4dFwiLCB7XG5cdFx0Z2V0OiAoKSA9PiBjb21wbGlsZVN0YXRpY0NTU1RleHQoZm9yUmV0dXJuKSxcblx0XHRzZXQ6ICh2YWx1ZSkgPT4ge1xuXHRcdFx0Y29uc29sZS5sb2coXCJzZXQgY3NzVGV4dFwiLCB2YWx1ZSk7XG5cdFx0XHRjb25zdCBbYXBwbHksIHByb3BlcnRpZXMsIHZhcmlhYmxlc10gPSBmb3JSZXR1cm47XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcblx0XHRcdGFwcGx5KGVsZW1lbnQpO1xuXHRcdFx0ZWxlbWVudC5zdHlsZS5jc3NUZXh0ID0gdmFsdWU7XG5cdFx0fSxcblx0XHRjb25maWd1cmFibGU6IHRydWUsXG5cdFx0ZW51bWVyYWJsZTogdHJ1ZVxuXHR9KTtcblx0cmV0dXJuIGZvclJldHVybjtcbn07XG52YXIgY3NzID0gKHN0cmluZ3MsIC4uLnZhbHVlcykgPT4ge1xuXHRyZXR1cm4gUyhzdHJpbmdzLCAuLi52YWx1ZXMpO1xufTtcbnZhciBzcGxpdElubGluZVN0eWxlUGxhY2Vob2xkZXJzID0gKHNvdXJjZSwgYXR0cmlidXRlcykgPT4ge1xuXHRjb25zdCBzdHJpbmdzID0gW107XG5cdGNvbnN0IHZhbHVlcyA9IFtdO1xuXHRjb25zdCBwYXR0ZXJuID0gLyNcXHsoXFxkKylcXH0vZztcblx0bGV0IGN1cnNvciA9IDA7XG5cdGxldCBtYXRjaDtcblx0d2hpbGUgKChtYXRjaCA9IHBhdHRlcm4uZXhlYyhzb3VyY2UpKSAhPSBudWxsKSB7XG5cdFx0Y29uc3QgYXR0cmlidXRlSW5kZXggPSBOdW1iZXIucGFyc2VJbnQobWF0Y2hbMV0sIDEwKTtcblx0XHRpZiAoIU51bWJlci5pc1NhZmVJbnRlZ2VyKGF0dHJpYnV0ZUluZGV4KSB8fCBhdHRyaWJ1dGVJbmRleCA8IDApIGNvbnRpbnVlO1xuXHRcdHN0cmluZ3MucHVzaChzb3VyY2Uuc2xpY2UoY3Vyc29yLCBtYXRjaC5pbmRleCkpO1xuXHRcdHZhbHVlcy5wdXNoKGF0dHJpYnV0ZXNbYXR0cmlidXRlSW5kZXhdKTtcblx0XHRjdXJzb3IgPSBtYXRjaC5pbmRleCArIG1hdGNoWzBdLmxlbmd0aDtcblx0fVxuXHRpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG5cdHN0cmluZ3MucHVzaChzb3VyY2Uuc2xpY2UoY3Vyc29yKSk7XG5cdHJldHVybiB7XG5cdFx0c3RyaW5ncyxcblx0XHR2YWx1ZXNcblx0fTtcbn07XG52YXIgam9pblN0YXRpY0lubGluZVN0eWxlID0gKHN0cmluZ3MsIHZhbHVlcykgPT4ge1xuXHRsZXQgcmVzdWx0ID0gc3RyaW5nc1swXSA/PyBcIlwiO1xuXHRmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgdmFsdWVzLmxlbmd0aDsgaW5kZXgrKykge1xuXHRcdGNvbnN0IHZhbHVlID0gdmFsdWVzW2luZGV4XTtcblx0XHRpZiAodmFsdWUgIT0gbnVsbCkgcmVzdWx0ICs9IFN0cmluZyh2YWx1ZSk7XG5cdFx0cmVzdWx0ICs9IHN0cmluZ3NbaW5kZXggKyAxXSA/PyBcIlwiO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59O1xudmFyIGNvbXBpbGVJbmxpbmVTdHlsZUF0dHJpYnV0ZSA9IChzb3VyY2UsIGF0dHJpYnV0ZXMpID0+IHtcblx0Y29uc3QgcGFyc2VkID0gc3BsaXRJbmxpbmVTdHlsZVBsYWNlaG9sZGVycyhzb3VyY2UsIGF0dHJpYnV0ZXMpO1xuXHRpZiAoIXBhcnNlZCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHsgc3RyaW5ncywgdmFsdWVzIH0gPSBwYXJzZWQ7XG5cdGlmICh2YWx1ZXMubGVuZ3RoID09PSAxICYmIChzdHJpbmdzWzBdID8/IFwiXCIpLnRyaW0oKSA9PT0gXCJcIiAmJiAoc3RyaW5nc1sxXSA/PyBcIlwiKS50cmltKCkgPT09IFwiXCIgJiYgIWlzU3RhdGljU3R5bGVJbnRlcnBvbGF0aW9uKHZhbHVlc1swXSkgJiYgIWlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSh2YWx1ZXNbMF0pKSB7XG5cdFx0aWYgKGlzU3R5bGVCaW5kaW5nKHZhbHVlc1swXSkpIHJldHVybiB7XG5cdFx0XHRraW5kOiBcInRlbXBsYXRlXCIsXG5cdFx0XHRiaW5kaW5nOiB2YWx1ZXNbMF1cblx0XHR9O1xuXHRcdHJldHVybiB7XG5cdFx0XHRraW5kOiBcImRpcmVjdFwiLFxuXHRcdFx0dmFsdWU6IHZhbHVlc1swXVxuXHRcdH07XG5cdH1cblx0aWYgKHZhbHVlcy5zb21lKCh2YWx1ZSkgPT4gaXNSZWFjdGl2ZVN0eWxlVmFsdWUodmFsdWUpIHx8IGlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSh2YWx1ZSkpKSByZXR1cm4ge1xuXHRcdGtpbmQ6IFwidGVtcGxhdGVcIixcblx0XHRiaW5kaW5nOiBTKHN0cmluZ3MsIC4uLnZhbHVlcylcblx0fTtcblx0aWYgKHZhbHVlcy5ldmVyeShpc1N0YXRpY1N0eWxlSW50ZXJwb2xhdGlvbikpIHJldHVybiB7XG5cdFx0a2luZDogXCJzdGF0aWNcIixcblx0XHRjc3NUZXh0OiBqb2luU3RhdGljSW5saW5lU3R5bGUoc3RyaW5ncywgdmFsdWVzKVxuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdGtpbmQ6IFwidGVtcGxhdGVcIixcblx0XHRiaW5kaW5nOiBTKHN0cmluZ3MsIC4uLnZhbHVlcylcblx0fTtcbn07XG52YXIgYmluZFN0eWxlID0gKGVsZW1lbnQsIHN0eWxlZCkgPT4ge1xuXHRjb25zdCBhcHBseSA9IEFycmF5LmlzQXJyYXkoc3R5bGVkKSA/IHN0eWxlZFswXSA6IHN0eWxlZDtcblx0aWYgKHR5cGVvZiBhcHBseSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKCkgPT4ge307XG5cdGNvbnN0IHJlc3VsdCA9IGFwcGx5KGVsZW1lbnQpO1xuXHRyZXR1cm4gKCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgcmVzdWx0ID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdHJlc3VsdCgpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRyZXN1bHQ/LnVuYmluZD8uKCk7XG5cdH07XG59O1xudmFyIGVuc3VyZVJlZ2lzdGVyZWROdW1iZXJQcm9wZXJ0eSA9ICh3aW4sIG5hbWUsIGluaXRpYWxWYWx1ZSkgPT4ge1xuXHRpZiAocmVnaXN0ZXJlZFByb3BlcnRpZXMuaGFzKG5hbWUpKSByZXR1cm47XG5cdHJlZ2lzdGVyZWRQcm9wZXJ0aWVzLmFkZChuYW1lKTtcblx0dHJ5IHtcblx0XHQod2luPy5DU1MgPz8gQ1NTKT8ucmVnaXN0ZXJQcm9wZXJ0eT8uKHtcblx0XHRcdG5hbWUsXG5cdFx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRcdGluaXRpYWxWYWx1ZTogU3RyaW5nKGluaXRpYWxWYWx1ZSksXG5cdFx0XHRpbmhlcml0czogZmFsc2Vcblx0XHR9KTtcblx0fSBjYXRjaCB7fVxufTtcblxuLy8gc3JjL0FuaW1hdGUudHNcbnZhciBwYXJzZVByb3BlcnR5TGlzdCA9IChvcHRpb25zLCBleHRyYSkgPT4ge1xuXHRpZiAoZXh0cmEgaW5zdGFuY2VvZiBNYXAgJiYgZXh0cmEuc2l6ZSA+IDApIHJldHVybiBBcnJheS5mcm9tKGV4dHJhLnZhbHVlcygpKTtcblx0Y29uc3QgZnJvbUtleWZyYW1lcyA9IG9wdGlvbnMua2V5ZnJhbWVzPy5wcm9wZXJ0aWVzO1xuXHRpZiAoZnJvbUtleWZyYW1lcyBpbnN0YW5jZW9mIE1hcCAmJiBmcm9tS2V5ZnJhbWVzLnNpemUgPiAwKSByZXR1cm4gQXJyYXkuZnJvbShmcm9tS2V5ZnJhbWVzLnZhbHVlcygpKTtcblx0Y29uc3QgZnJvbVN0cmluZyA9IFtdO1xuXHRpZiAodHlwZW9mIG9wdGlvbnMucHJvcGVydGllcyA9PSBcInN0cmluZ1wiKSB7XG5cdFx0Y29uc3QgcHJvcHMgPSBvcHRpb25zLnByb3BlcnRpZXM/LnRyaW0/LigpPy5zcGxpdD8uKFwiO1wiKTtcblx0XHRmcm9tU3RyaW5nLnB1c2goLi4uQXJyYXkuZnJvbShwcm9wcyB8fCBbXSk/Lm1hcD8uKCgkcGFpcikgPT4ge1xuXHRcdFx0aWYgKCRwYWlyPy5pbmNsdWRlcz8uKFwiOlwiKSkge1xuXHRcdFx0XHRjb25zdCB2YWx1ZSA9ICgkcGFpcj8uc3BsaXQ/LihcIjpcIikgPz8gW10pPy5zbGljZT8uKDEsIC0xKT8uam9pbj8uKFwiOlwiKTtcblx0XHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0XHRwcm9wZXJ0eTogKCRwYWlyPy5bMF0pPy50cmltPy4oKSxcblx0XHRcdFx0XHR2YWx1ZXM6IFt2YWx1ZT8udHJpbT8uKCldXG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9KT8uZmlsdGVyPy4oKGEpID0+IGEgIT0gbnVsbCkgfHwgW10pO1xuXHRcdHJldHVybiBmcm9tU3RyaW5nO1xuXHR9XG5cdGlmIChBcnJheS5pc0FycmF5KG9wdGlvbnMucHJvcGVydGllcykpIHJldHVybiBvcHRpb25zLnByb3BlcnRpZXMubWFwKChpdGVtLCBpKSA9PiB7XG5cdFx0aWYgKGl0ZW0gJiYgQXJyYXkuaXNBcnJheShpdGVtLnZhbHVlcykgJiYgaXRlbS5wcm9wZXJ0eSkgcmV0dXJuIGl0ZW07XG5cdFx0Y29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGl0ZW0gfHwge30pLmZpbHRlcigoW2tdKSA9PiBrICE9PSBcIm9mZnNldFwiICYmIGsgIT09IFwiZWFzaW5nXCIpO1xuXHRcdGNvbnN0IHZhbHVlID0gZW50cmllc1swXT8uWzFdO1xuXHRcdHJldHVybiB7XG5cdFx0XHRwcm9wZXJ0eTogZW50cmllc1swXT8uWzBdID8/IGBwJHtpfWAsXG5cdFx0XHR2YWx1ZXM6IHZhbHVlID09IG51bGwgPyBbXSA6IEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdXG5cdFx0fTtcblx0fSk7XG5cdGlmIChvcHRpb25zLnByb3BlcnRpZXMgJiYgdHlwZW9mIG9wdGlvbnMucHJvcGVydGllcyA9PT0gXCJvYmplY3RcIikgcmV0dXJuIE9iamVjdC5lbnRyaWVzKG9wdGlvbnMucHJvcGVydGllcykubWFwKChbcHJvcGVydHksIHZhbHVlc10pID0+ICh7XG5cdFx0cHJvcGVydHksXG5cdFx0dmFsdWVzOiBBcnJheS5pc0FycmF5KHZhbHVlcykgPyB2YWx1ZXMgOiBbdmFsdWVzXVxuXHR9KSk7XG5cdHJldHVybiBmcm9tU3RyaW5nO1xufTtcbnZhciBwYXJzZUFuaW1hdGlvblRlbXBsYXRlID0gKHN0cmluZ3MsIHZhbHVlcykgPT4ge1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0bGV0IGZ1bGxUZXh0ID0gXCJcIjtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzdHJpbmdzLmxlbmd0aDsgaSsrKSB7XG5cdFx0ZnVsbFRleHQgKz0gc3RyaW5nc1tpXTtcblx0XHRpZiAoaSA8IHZhbHVlcy5sZW5ndGgpIGZ1bGxUZXh0ICs9IGBfX1NMT1RfJHtpfV9fYDtcblx0fVxuXHRjb25zdCBkZWNsYXJhdGlvbnMgPSBmdWxsVGV4dC5zcGxpdChcIjtcIikubWFwKChzKSA9PiBzLnRyaW0oKSkuZmlsdGVyKEJvb2xlYW4pO1xuXHRmb3IgKGNvbnN0IGRlY2xhcmF0aW9uIG9mIGRlY2xhcmF0aW9ucykge1xuXHRcdGNvbnN0IGNvbG9uSW5kZXggPSBkZWNsYXJhdGlvbi5pbmRleE9mKFwiOlwiKTtcblx0XHRpZiAoY29sb25JbmRleCA9PT0gLTEpIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHByb3BlcnR5ID0gZGVjbGFyYXRpb24uc2xpY2UoMCwgY29sb25JbmRleCkudHJpbSgpO1xuXHRcdGNvbnN0IHZhbHVlVGV4dCA9IGRlY2xhcmF0aW9uLnNsaWNlKGNvbG9uSW5kZXggKyAxKS50cmltKCk7XG5cdFx0Y29uc3Qgc2xvdE1hdGNoID0gL19fU0xPVF8oXFxkKylfXy8uZXhlYyh2YWx1ZVRleHQpO1xuXHRcdGlmICghc2xvdE1hdGNoKSBjb250aW51ZTtcblx0XHRjb25zdCBzbG90VmFsdWUgPSB2YWx1ZXNbcGFyc2VJbnQoc2xvdE1hdGNoWzFdLCAxMCldO1xuXHRcdGlmICghQXJyYXkuaXNBcnJheShzbG90VmFsdWUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBBXFxgJHtwcm9wZXJ0eX1cXGAgZXhwZWN0cyBhbiBhcnJheSBvZiB2YWx1ZXMsIGdvdCAke3R5cGVvZiBzbG90VmFsdWV9YCk7XG5cdFx0cHJvcGVydGllcy5zZXQocHJvcGVydHksIHtcblx0XHRcdHByb3BlcnR5LFxuXHRcdFx0dmFsdWVzOiBzbG90VmFsdWVcblx0XHR9KTtcblx0fVxuXHRyZXR1cm4geyBwcm9wZXJ0aWVzIH07XG59O1xudmFyIHByb2Nlc3NBbmltYXRpb25WYWx1ZXMgPSAodmFsdWVzKSA9PiB7XG5cdGNvbnN0IHJlc29sdmVkID0gW107XG5cdGNvbnN0IHJlYWN0aXZlSW5kaWNlcyA9IFtdO1xuXHRsZXQgaGFzUmVhY3RpdmUgPSBmYWxzZTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCB2YWx1ZSA9IHZhbHVlc1tpXTtcblx0XHRpZiAoaXNSZWFjdGl2ZVN0eWxlVmFsdWUodmFsdWUpKSB7XG5cdFx0XHRoYXNSZWFjdGl2ZSA9IHRydWU7XG5cdFx0XHRyZWFjdGl2ZUluZGljZXMucHVzaChpKTtcblx0XHRcdHJlc29sdmVkLnB1c2godmFsdWUudmFsdWUpO1xuXHRcdH0gZWxzZSBpZiAoaXNOYXRpdmVDU1NTdHlsZVZhbHVlKHZhbHVlKSkgcmVzb2x2ZWQucHVzaCh2YWx1ZSk7XG5cdFx0ZWxzZSByZXNvbHZlZC5wdXNoKHZhbHVlKTtcblx0fVxuXHRyZXR1cm4ge1xuXHRcdHJlc29sdmVkLFxuXHRcdGhhc1JlYWN0aXZlLFxuXHRcdHJlYWN0aXZlSW5kaWNlc1xuXHR9O1xufTtcbnZhciBidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcyA9IChvcHRpb25zLCBleHRyYSkgPT4ge1xuXHRjb25zdCBnbG9iYWxPZmZzZXRzID0gb3B0aW9ucz8ub2Zmc2V0cztcblx0Y29uc3QgcHJvcGVydHlMaXN0ID0gcGFyc2VQcm9wZXJ0eUxpc3Qob3B0aW9ucywgZXh0cmEpO1xuXHRpZiAocHJvcGVydHlMaXN0Lmxlbmd0aCA9PT0gMCkgdGhyb3cgbmV3IEVycm9yKFwiTm8gYW5pbWF0YWJsZSBwcm9wZXJ0aWVzIGZvdW5kIGluIEEgdGVtcGxhdGVcIik7XG5cdGNvbnN0IG1heExlbmd0aCA9IE1hdGgubWF4KC4uLnByb3BlcnR5TGlzdC5tYXAoKHApID0+IHAudmFsdWVzLmxlbmd0aCkpO1xuXHRjb25zdCBvZmZzZXRzID0gKGdsb2JhbE9mZnNldHM/Lmxlbmd0aCA+IDEgPyBnbG9iYWxPZmZzZXRzIDogbnVsbCkgfHwgQXJyYXkuZnJvbSh7IGxlbmd0aDogbWF4TGVuZ3RoIH0sIChfLCBpKSA9PiBpIC8gKG1heExlbmd0aCAtIDEpKTtcblx0Y29uc3QgZnJhbWVzID0gW107XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgbWF4TGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBmcmFtZSA9IHsgb2Zmc2V0OiBvZmZzZXRzW2ldID8/IGkgLyAobWF4TGVuZ3RoIC0gMSkgfTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgcHJvcGVydHlMaXN0KSB7XG5cdFx0XHRjb25zdCB7IHJlc29sdmVkIH0gPSBwcm9jZXNzQW5pbWF0aW9uVmFsdWVzKHByb3AudmFsdWVzKTtcblx0XHRcdGNvbnN0IGtlYmFiUHJvcCA9IGNhbWVsVG9LZWJhYihwcm9wLnByb3BlcnR5KTtcblx0XHRcdGxldCB2YWx1ZSA9IHJlc29sdmVkW01hdGgubWluKGksIHJlc29sdmVkLmxlbmd0aCAtIDEpXTtcblx0XHRcdGlmIChpc05hdGl2ZUNTU1N0eWxlVmFsdWUodmFsdWUpKSB2YWx1ZSA9IFN0cmluZyh2YWx1ZSk7XG5cdFx0XHRmcmFtZVtrZWJhYlByb3BdID0gdmFsdWU7XG5cdFx0fVxuXHRcdGZyYW1lcy5wdXNoKGZyYW1lKTtcblx0fVxuXHRyZXR1cm4gZnJhbWVzO1xufTtcbnZhciBidWlsZEFuaW1hdGlvblRpbWluZyA9IChvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGR1cmF0aW9uID0gcGFyc2VUaW1lKG9wdGlvbnMuZHVyYXRpb24gPz8gMzAwKTtcblx0Y29uc3QgZGVsYXkgPSBwYXJzZVRpbWUob3B0aW9ucy5kZWxheSA/PyAwKTtcblx0Y29uc3QgaXRlcmF0aW9ucyA9IG5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50KG9wdGlvbnMuaXRlcmF0aW9uQ291bnQpO1xuXHRyZXR1cm4ge1xuXHRcdGR1cmF0aW9uLFxuXHRcdGRlbGF5LFxuXHRcdGNvbXBvc2l0ZTogb3B0aW9ucy5jb21wb3NpdGUgfHwgXCJyZXBsYWNlXCIsXG5cdFx0aXRlcmF0aW9uczogaXRlcmF0aW9ucyA9PT0gXCJJbmZpbml0eVwiID8gSW5maW5pdHkgOiBpdGVyYXRpb25zLFxuXHRcdGZpbGw6IG9wdGlvbnMuZmlsbE1vZGUgPz8gXCJub25lXCIsXG5cdFx0ZGlyZWN0aW9uOiBvcHRpb25zLmRpcmVjdGlvbiA/PyBcIm5vcm1hbFwiLFxuXHRcdGVhc2luZzogdHlwZW9mIG9wdGlvbnMuZWFzaW5nID09PSBcInN0cmluZ1wiID8gb3B0aW9ucy5lYXNpbmcgOiBcImxpbmVhclwiLFxuXHRcdHRpbWVsaW5lOiBvcHRpb25zLnRpbWVsaW5lXG5cdH07XG59O1xudmFyIGNyZWF0ZVJlYWN0aXZlQW5pbWF0aW9uID0gKGVsZW1lbnQsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgcHJvcGVydHlMaXN0ID0gcGFyc2VQcm9wZXJ0eUxpc3Qob3B0aW9ucyk7XG5cdGNvbnN0IHN1YnNjcmlwdGlvbnMgPSBbXTtcblx0Y29uc3QgZnJhbWVzID0gYnVpbGRXZWJBbmltYXRpb25LZXlmcmFtZXMob3B0aW9ucyk7XG5cdGNvbnN0IHRpbWluZyA9IGJ1aWxkQW5pbWF0aW9uVGltaW5nKG9wdGlvbnMpO1xuXHRjb25zdCBhbmltYXRpb24gPSBlbGVtZW50LmFuaW1hdGUoZnJhbWVzLCB0aW1pbmcpO1xuXHRmb3IgKGNvbnN0IHByb3Agb2YgcHJvcGVydHlMaXN0KSB7XG5cdFx0Y29uc3QgeyBoYXNSZWFjdGl2ZSwgcmVhY3RpdmVJbmRpY2VzIH0gPSBwcm9jZXNzQW5pbWF0aW9uVmFsdWVzKHByb3AudmFsdWVzKTtcblx0XHRpZiAoIWhhc1JlYWN0aXZlKSBjb250aW51ZTtcblx0XHRmb3IgKGNvbnN0IGluZGV4IG9mIHJlYWN0aXZlSW5kaWNlcykge1xuXHRcdFx0Y29uc3QgcmVhY3RpdmVWYWx1ZSA9IHByb3AudmFsdWVzW2luZGV4XTtcblx0XHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IGJpbmRXaXRoKGVsZW1lbnQsIGAtLWFuaW0tJHtwcm9wLnByb3BlcnR5fS0ke2luZGV4fWAsIHJlYWN0aXZlVmFsdWUsICgpID0+IHtcblx0XHRcdFx0Y29uc3QgbmV3RnJhbWVzID0gYnVpbGRXZWJBbmltYXRpb25LZXlmcmFtZXMob3B0aW9ucyk7XG5cdFx0XHRcdGNvbnN0IGN1cnJlbnRUaW1lID0gYW5pbWF0aW9uLmN1cnJlbnRUaW1lO1xuXHRcdFx0XHRhbmltYXRpb24uZWZmZWN0ID0gbmV3IEtleWZyYW1lRWZmZWN0KGVsZW1lbnQsIG5ld0ZyYW1lcywgdGltaW5nKTtcblx0XHRcdFx0aWYgKGN1cnJlbnRUaW1lICE9PSBudWxsKSBhbmltYXRpb24uY3VycmVudFRpbWUgPSBjdXJyZW50VGltZTtcblx0XHRcdH0pO1xuXHRcdFx0c3Vic2NyaXB0aW9ucy5wdXNoKHN1YnNjcmlwdGlvbik7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHRcdHN1YnNjcmlwdGlvbnMuZm9yRWFjaCgoc3ViKSA9PiBzdWIoKSk7XG5cdH07XG5cdHJldHVybiB7XG5cdFx0YW5pbWF0aW9uLFxuXHRcdGNsZWFudXBcblx0fTtcbn07XG52YXIgQSA9IChzdHJpbmdzLCAuLi52YWx1ZXMpID0+IHtcblx0cmV0dXJuIHBhcnNlQW5pbWF0aW9uVGVtcGxhdGUoc3RyaW5ncywgdmFsdWVzKTtcbn07XG52YXIgZG9BbmltYXRpb24gPSAoZWxlbWVudCwgY29uZmlnLCBrZXlmcmFtZXMpID0+IHtcblx0Y29uc3QgY2FuQW5pbWF0ZSA9IGVsZW1lbnQgIT0gbnVsbCAmJiB0eXBlb2YgZWxlbWVudC5hbmltYXRlID09PSBcImZ1bmN0aW9uXCI7XG5cdGlmICghKHR5cGVvZiBFbGVtZW50ICE9PSBcInVuZGVmaW5lZFwiICYmIGVsZW1lbnQgaW5zdGFuY2VvZiBFbGVtZW50KSAmJiAhY2FuQW5pbWF0ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcImRvQW5pbWF0aW9uIHJlcXVpcmVzIGFuIEVsZW1lbnRcIik7XG5cdGlmIChwYXJzZVByb3BlcnR5TGlzdChjb25maWcsIGtleWZyYW1lcykuc29tZSgocHJvcCkgPT4ge1xuXHRcdGNvbnN0IHsgaGFzUmVhY3RpdmUgfSA9IHByb2Nlc3NBbmltYXRpb25WYWx1ZXMocHJvcC52YWx1ZXMpO1xuXHRcdHJldHVybiBoYXNSZWFjdGl2ZTtcblx0fSkpIHJldHVybiBjcmVhdGVSZWFjdGl2ZUFuaW1hdGlvbihlbGVtZW50LCBjb25maWcpO1xuXHRjb25zdCBmcmFtZXMgPSBidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcyhjb25maWcsIGtleWZyYW1lcyk7XG5cdGNvbnN0IHRpbWluZyA9IGJ1aWxkQW5pbWF0aW9uVGltaW5nKGNvbmZpZyk7XG5cdGNvbnN0IGFuaW1hdGlvbiA9IGVsZW1lbnQuYW5pbWF0ZShmcmFtZXMsIHRpbWluZyk7XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0YW5pbWF0aW9uLmNhbmNlbCgpO1xuXHR9O1xuXHRyZXR1cm4ge1xuXHRcdGFuaW1hdGlvbixcblx0XHRjbGVhbnVwXG5cdH07XG59O1xudmFyIGFuaW1hdGUgPSAoZWxlbWVudCwgb3B0aW9ucykgPT4ge1xuXHRjb25zdCBwcm9wZXJ0aWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgcmVjb3JkID0gb3B0aW9ucy5wcm9wZXJ0aWVzO1xuXHRpZiAocmVjb3JkID09IG51bGwgfHwgdHlwZW9mIHJlY29yZCA9PT0gXCJzdHJpbmdcIiB8fCBBcnJheS5pc0FycmF5KHJlY29yZCkpIHJldHVybiBkb0FuaW1hdGlvbihlbGVtZW50LCBvcHRpb25zKTtcblx0Zm9yIChjb25zdCBbcHJvcGVydHksIHZhbHVlc10gb2YgT2JqZWN0LmVudHJpZXMocmVjb3JkKSkge1xuXHRcdGlmICghQXJyYXkuaXNBcnJheSh2YWx1ZXMpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBhbmltYXRlKCkgZXhwZWN0cyBhcnJheXMgb2YgdmFsdWVzLCBnb3QgJHt0eXBlb2YgdmFsdWVzfSBmb3IgJHtwcm9wZXJ0eX1gKTtcblx0XHRwcm9wZXJ0aWVzLnNldChwcm9wZXJ0eSwge1xuXHRcdFx0cHJvcGVydHksXG5cdFx0XHR2YWx1ZXNcblx0XHR9KTtcblx0fVxuXHRyZXR1cm4gZG9BbmltYXRpb24oZWxlbWVudCwgeyAuLi5vcHRpb25zIH0sIHByb3BlcnRpZXMpO1xufTtcbnZhciBkZWZpbmVBbmltYXRpb24gPSAob3B0aW9ucykgPT4ge1xuXHRyZXR1cm4gKGVsZW1lbnQpID0+IHtcblx0XHRyZXR1cm4gZG9BbmltYXRpb24oZWxlbWVudCwgb3B0aW9ucyk7XG5cdH07XG59O1xudmFyIHNlcXVlbmNlQW5pbWF0aW9ucyA9IGFzeW5jIChlbGVtZW50LCBzZXF1ZW5jZSkgPT4ge1xuXHRmb3IgKGNvbnN0IGNvbmZpZyBvZiBzZXF1ZW5jZSkge1xuXHRcdGNvbnN0IHsgYW5pbWF0aW9uIH0gPSBkb0FuaW1hdGlvbihlbGVtZW50LCBjb25maWcpO1xuXHRcdGF3YWl0IGFuaW1hdGlvbi5maW5pc2hlZDtcblx0fVxufTtcbnZhciBwYXJhbGxlbEFuaW1hdGlvbnMgPSAoZWxlbWVudCwgYW5pbWF0aW9ucykgPT4ge1xuXHRjb25zdCByZXN1bHRzID0gYW5pbWF0aW9ucy5tYXAoKGNvbmZpZykgPT4gZG9BbmltYXRpb24oZWxlbWVudCwgY29uZmlnKSk7XG5cdGNvbnN0IGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0cmVzdWx0cy5mb3JFYWNoKChyKSA9PiByLmNsZWFudXAoKSk7XG5cdH07XG5cdHJldHVybiB7XG5cdFx0YW5pbWF0aW9uczogcmVzdWx0cy5tYXAoKHIpID0+IHIuYW5pbWF0aW9uKSxcblx0XHRjbGVhbnVwXG5cdH07XG59O1xudmFyIHN0YWdnZXJBbmltYXRpb24gPSAoZWxlbWVudHMsIG9wdGlvbnMsIHN0YWdnZXJEZWxheSA9IDEwMCkgPT4ge1xuXHRyZXR1cm4gZWxlbWVudHMubWFwKChlbGVtZW50LCBpbmRleCkgPT4ge1xuXHRcdGNvbnN0IGRlbGF5ID0gcGFyc2VUaW1lKG9wdGlvbnM/LmRlbGF5ID8/IDApICsgaW5kZXggKiBzdGFnZ2VyRGVsYXk7XG5cdFx0cmV0dXJuIGRvQW5pbWF0aW9uKGVsZW1lbnQsIHtcblx0XHRcdC4uLm9wdGlvbnMsXG5cdFx0XHRkZWxheVxuXHRcdH0pO1xuXHR9KTtcbn07XG5cbi8vIHNyYy9jc3MtYW5pbWF0aW9uLnRzXG52YXIgaXNSZWFjdGl2ZVRyaWdnZXIgPSAodCkgPT4gdCAhPSBudWxsICYmIHR5cGVvZiB0ID09PSBcIm9iamVjdFwiICYmICFpc1Njcm9sbERyaXZlbih0KSAmJiAhaXNWaWV3RHJpdmVuKHQpICYmIFwidmFsdWVcIiBpbiB0O1xudmFyIGFzUHJvcGVydHlMaXN0ID0gKG9wdGlvbnMpID0+IHtcblx0Y29uc3Qga2YgPSBvcHRpb25zLmtleWZyYW1lcz8ucHJvcGVydGllcztcblx0aWYgKGtmIGluc3RhbmNlb2YgTWFwKSByZXR1cm4gQXJyYXkuZnJvbShrZi52YWx1ZXMoKSk7XG5cdGNvbnN0IHByb3BzID0gb3B0aW9ucy5wcm9wZXJ0aWVzO1xuXHRpZiAodHlwZW9mIHByb3BzID09PSBcInN0cmluZ1wiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwic3RyaW5nIHByb3BlcnRpZXMgYXJlIG5vdCB1c2VkIG9uIHRoZSBDU1MgY29tcGlsZSBwYXRoXCIpO1xuXHRpZiAoQXJyYXkuaXNBcnJheShwcm9wcykpIHJldHVybiBwcm9wcy5tYXAoKGl0ZW0sIGkpID0+IHtcblx0XHRpZiAoaXRlbSAmJiBBcnJheS5pc0FycmF5KGl0ZW0udmFsdWVzKSAmJiBpdGVtLnByb3BlcnR5KSByZXR1cm4gaXRlbTtcblx0XHRjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoaXRlbSB8fCB7fSkuZmlsdGVyKChba10pID0+IGsgIT09IFwib2Zmc2V0XCIgJiYgayAhPT0gXCJlYXNpbmdcIik7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHByb3BlcnR5OiBlbnRyaWVzWzBdPy5bMF0gPz8gYHAke2l9YCxcblx0XHRcdHZhbHVlczogZW50cmllc1swXSA/IFtlbnRyaWVzWzBdWzFdXSA6IFtdXG5cdFx0fTtcblx0fSk7XG5cdGlmIChwcm9wcyAmJiB0eXBlb2YgcHJvcHMgPT09IFwib2JqZWN0XCIpIHJldHVybiBPYmplY3QuZW50cmllcyhwcm9wcykubWFwKChbcHJvcGVydHksIHZhbHVlc10pID0+ICh7XG5cdFx0cHJvcGVydHksXG5cdFx0dmFsdWVzOiBBcnJheS5pc0FycmF5KHZhbHVlcykgPyB2YWx1ZXMgOiBbdmFsdWVzXVxuXHR9KSk7XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoXCJObyBhbmltYXRhYmxlIHByb3BlcnRpZXNcIik7XG59O1xudmFyIHNlcmlhbGl6ZVZhbHVlID0gKHZhbHVlKSA9PiB7XG5cdGlmICh2YWx1ZSA9PSBudWxsKSByZXR1cm4gXCJcIjtcblx0Y29uc3QgaXNFbGVtZW50ID0gdHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdmFsdWUgaW5zdGFuY2VvZiBFbGVtZW50O1xuXHRpZiAodHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIFwidmFsdWVcIiBpbiB2YWx1ZSAmJiAhaXNFbGVtZW50KSByZXR1cm4gU3RyaW5nKHZhbHVlLnZhbHVlID8/IFwiXCIpO1xuXHRyZXR1cm4gU3RyaW5nKHZhbHVlKTtcbn07XG52YXIgY29tcGlsZUtleWZyYW1lc0NzcyA9IChvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGxpc3QgPSBhc1Byb3BlcnR5TGlzdChvcHRpb25zKTtcblx0Y29uc3QgbWF4TGVuZ3RoID0gTWF0aC5tYXgoMiwgLi4ubGlzdC5tYXAoKHApID0+IHAudmFsdWVzLmxlbmd0aCkpO1xuXHRjb25zdCBvZmZzZXRzID0gb3B0aW9ucy5vZmZzZXRzID8/IEFycmF5LmZyb20oeyBsZW5ndGg6IG1heExlbmd0aCB9LCAoXywgaSkgPT4gaSAvIChtYXhMZW5ndGggLSAxKSk7XG5cdGNvbnN0IGZyYW1lcyA9IFtdO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IG1heExlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgZGVjbHMgPSBbXTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgbGlzdCkge1xuXHRcdFx0Y29uc3QgcmF3ID0gcHJvcC52YWx1ZXNbTWF0aC5taW4oaSwgcHJvcC52YWx1ZXMubGVuZ3RoIC0gMSldO1xuXHRcdFx0ZGVjbHMucHVzaChgJHtjYW1lbFRvS2ViYWIocHJvcC5wcm9wZXJ0eSl9OiAke3NlcmlhbGl6ZVZhbHVlKHJhdyl9YCk7XG5cdFx0fVxuXHRcdGNvbnN0IHBjdCA9IE1hdGgucm91bmQoKG9mZnNldHNbaV0gPz8gaSAvIChtYXhMZW5ndGggLSAxKSkgKiAxMDApO1xuXHRcdGZyYW1lcy5wdXNoKGAke3BjdH0lIHsgJHtkZWNscy5qb2luKFwiOyBcIil9OyB9YCk7XG5cdH1cblx0Y29uc3QgZmluZ2VycHJpbnQgPSBmcmFtZXMuam9pbihcInxcIik7XG5cdGxldCBoYXNoID0gMDtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBmaW5nZXJwcmludC5sZW5ndGg7IGkrKykgaGFzaCA9IGhhc2ggKiAzMSArIGZpbmdlcnByaW50LmNoYXJDb2RlQXQoaSkgfCAwO1xuXHRjb25zdCBuYW1lID0gYGZlc3QtYW5pbS0keyhoYXNoID4+PiAwKS50b1N0cmluZygzNil9YDtcblx0cmV0dXJuIHtcblx0XHRuYW1lLFxuXHRcdGNzc1RleHQ6IGBAa2V5ZnJhbWVzICR7bmFtZX0ge1xcbiR7ZnJhbWVzLmpvaW4oXCJcXG5cIil9XFxufWAsXG5cdFx0ZmluZ2VycHJpbnRcblx0fTtcbn07XG52YXIgY29tcGlsZVRyaWdnZXJDc3MgPSAoc2VsZWN0b3IsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgdHJpZ2dlciA9IG9wdGlvbnMudHJpZ2dlciA/PyBcIm1vdW50XCI7XG5cdGlmIChpc1JlYWN0aXZlVHJpZ2dlcih0cmlnZ2VyKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlYWN0aXZlIHsgdmFsdWUgfSB0cmlnZ2VyIGlzIG5vdCB2YWxpZCBvbiB0aGUgQ1NTIHBhdGhcIik7XG5cdGNvbnN0IGNvbXBpbGVkID0gY29tcGlsZUtleWZyYW1lc0NzcyhvcHRpb25zKTtcblx0Y29uc3QgZHVyYXRpb24gPSBgJHtwYXJzZVRpbWUob3B0aW9ucy5kdXJhdGlvbiwgMzAwKX1tc2A7XG5cdGNvbnN0IGRlbGF5ID0gYCR7cGFyc2VUaW1lKG9wdGlvbnMuZGVsYXksIDApfW1zYDtcblx0Y29uc3QgaXRlcmF0aW9ucyA9IG5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50KG9wdGlvbnMuaXRlcmF0aW9uQ291bnQpO1xuXHRjb25zdCBwcm9wZXJ0aWVzID0ge1xuXHRcdFwiYW5pbWF0aW9uLW5hbWVcIjogY29tcGlsZWQubmFtZSxcblx0XHRcImFuaW1hdGlvbi1kdXJhdGlvblwiOiBkdXJhdGlvbixcblx0XHRcImFuaW1hdGlvbi1kZWxheVwiOiBkZWxheSxcblx0XHRcImFuaW1hdGlvbi1pdGVyYXRpb24tY291bnRcIjogaXRlcmF0aW9ucyA9PT0gXCJJbmZpbml0eVwiIHx8IGl0ZXJhdGlvbnMgPT09IEluZmluaXR5ID8gXCJpbmZpbml0ZVwiIDogU3RyaW5nKGl0ZXJhdGlvbnMpLFxuXHRcdFwiYW5pbWF0aW9uLWRpcmVjdGlvblwiOiBvcHRpb25zLmRpcmVjdGlvbiA/PyBcIm5vcm1hbFwiLFxuXHRcdFwiYW5pbWF0aW9uLWZpbGwtbW9kZVwiOiBvcHRpb25zLmZpbGxNb2RlID8/IFwibm9uZVwiLFxuXHRcdFwiYW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvblwiOiB0eXBlb2Ygb3B0aW9ucy5lYXNpbmcgPT09IFwic3RyaW5nXCIgPyBvcHRpb25zLmVhc2luZyA6IFwibGluZWFyXCJcblx0fTtcblx0aWYgKHRyaWdnZXIgPT09IFwiaG92ZXJcIikge1xuXHRcdGlmIChvcHRpb25zLnJldmVyc2VPbkV4aXQpIHByb3BlcnRpZXNbXCJhbmltYXRpb24tdHJpZ2dlclwiXSA9IGAke0FOSU1fVFJJR0dFUl9OQU1FfSBwbGF5LWJhY2t3YXJkc2A7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yOiBgJHtzZWxlY3Rvcn06aG92ZXJgLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwiZm9jdXNcIikgcmV0dXJuIHtcblx0XHRzZWxlY3RvcjogYCR7c2VsZWN0b3J9OmZvY3VzYCxcblx0XHRwcm9wZXJ0aWVzXG5cdH07XG5cdGlmICh0cmlnZ2VyID09PSBcInNob3dcIikgcmV0dXJuIHtcblx0XHRzZWxlY3RvcjogYCR7c2VsZWN0b3J9Om5vdChbZGF0YS1oaWRkZW5dKWAsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xuXHRpZiAodHJpZ2dlciA9PT0gXCJoaWRlXCIpIHJldHVybiB7XG5cdFx0c2VsZWN0b3I6IGAke3NlbGVjdG9yfVtkYXRhLWhpZGRlbl1gLFxuXHRcdHByb3BlcnRpZXNcblx0fTtcblx0aWYgKHRyaWdnZXIgPT09IFwicmVtb3ZlXCIpIHJldHVybiB7XG5cdFx0c2VsZWN0b3I6IGAke3NlbGVjdG9yfVtkYXRhLXJlbW92aW5nXWAsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xuXHRpZiAodHJpZ2dlciA9PT0gXCJtYW51YWxcIikge1xuXHRcdHByb3BlcnRpZXNbXCJhbmltYXRpb24tcGxheS1zdGF0ZVwiXSA9IFwicGF1c2VkXCI7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwiY2xpY2tcIikge1xuXHRcdHByb3BlcnRpZXNbXCJldmVudC10cmlnZ2VyXCJdID0gYCR7QU5JTV9UUklHR0VSX05BTUV9IGNsaWNrYDtcblx0XHRwcm9wZXJ0aWVzW1wiYW5pbWF0aW9uLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gcGxheWA7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKHRyaWdnZXIgPT09IFwidmlzaWJsZVwiKSB7XG5cdFx0cHJvcGVydGllc1tcInRpbWVsaW5lLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gdmlldyBjb250YWluYDtcblx0XHRwcm9wZXJ0aWVzW1wiYW5pbWF0aW9uLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gcGxheWA7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNlbGVjdG9yLFxuXHRcdFx0cHJvcGVydGllc1xuXHRcdH07XG5cdH1cblx0aWYgKGlzU2Nyb2xsRHJpdmVuKHRyaWdnZXIpIHx8IGlzVmlld0RyaXZlbih0cmlnZ2VyKSkge1xuXHRcdGNvbnN0IGtpbmQgPSBpc1ZpZXdEcml2ZW4odHJpZ2dlcikgPyBcInZpZXdcIiA6IFwic2Nyb2xsXCI7XG5cdFx0cHJvcGVydGllc1tcInRpbWVsaW5lLXRyaWdnZXJcIl0gPSBgJHtBTklNX1RSSUdHRVJfTkFNRX0gJHtraW5kfWA7XG5cdFx0aWYgKHRyaWdnZXIucmFuZ2VTdGFydCkgcHJvcGVydGllc1tcImFuaW1hdGlvbi1yYW5nZS1zdGFydFwiXSA9IHRyaWdnZXIucmFuZ2VTdGFydDtcblx0XHRpZiAodHJpZ2dlci5yYW5nZUVuZCkgcHJvcGVydGllc1tcImFuaW1hdGlvbi1yYW5nZS1lbmRcIl0gPSB0cmlnZ2VyLnJhbmdlRW5kO1xuXHRcdHJldHVybiB7XG5cdFx0XHRzZWxlY3Rvcixcblx0XHRcdHByb3BlcnRpZXNcblx0XHR9O1xuXHR9XG5cdHJldHVybiB7XG5cdFx0c2VsZWN0b3IsXG5cdFx0cHJvcGVydGllc1xuXHR9O1xufTtcbnZhciByZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0ID0gKHRhcmdldCwgb3B0aW9ucykgPT4ge1xuXHRpZiAodHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcImJpbmRDc3NBbmltYXRpb24gZG9lcyBub3QgYWNjZXB0IEVsZW1lbnRcIik7XG5cdGlmICh0eXBlb2YgQ1NTU3R5bGVEZWNsYXJhdGlvbiAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0YXJnZXQgaW5zdGFuY2VvZiBDU1NTdHlsZURlY2xhcmF0aW9uKSB7XG5cdFx0Y29uc3QgcnVsZSA9IHRhcmdldC5wYXJlbnRSdWxlO1xuXHRcdGlmICghcnVsZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkNTU1N0eWxlRGVjbGFyYXRpb24gaGFzIG5vIHBhcmVudFJ1bGVcIik7XG5cdFx0cmV0dXJuIHJlc29sdmVDc3NBbmltYXRpb25UYXJnZXQocnVsZSwgb3B0aW9ucyk7XG5cdH1cblx0aWYgKHR5cGVvZiBDU1NTdHlsZVJ1bGUgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgQ1NTU3R5bGVSdWxlKSB7XG5cdFx0Y29uc3Qgc2hlZXQgPSB0YXJnZXQucGFyZW50U3R5bGVTaGVldDtcblx0XHRpZiAoIXNoZWV0KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTU3R5bGVSdWxlIGhhcyBubyBwYXJlbnRTdHlsZVNoZWV0XCIpO1xuXHRcdHJldHVybiB7XG5cdFx0XHRzaGVldCxcblx0XHRcdHJ1bGU6IHRhcmdldCxcblx0XHRcdHNlbGVjdG9yOiB0YXJnZXQuc2VsZWN0b3JUZXh0XG5cdFx0fTtcblx0fVxuXHRpZiAodHlwZW9mIENTU1N0eWxlU2hlZXQgIT09IFwidW5kZWZpbmVkXCIgJiYgdGFyZ2V0IGluc3RhbmNlb2YgQ1NTU3R5bGVTaGVldCkge1xuXHRcdGNvbnN0IHNlbGVjdG9yID0gb3B0aW9ucy5zZWxlY3Rvcjtcblx0XHRpZiAoIXNlbGVjdG9yKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ1NTU3R5bGVTaGVldCBiaW5kIHJlcXVpcmVzIG9wdGlvbnMuc2VsZWN0b3JcIik7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHNoZWV0OiB0YXJnZXQsXG5cdFx0XHRydWxlOiBudWxsLFxuXHRcdFx0c2VsZWN0b3Jcblx0XHR9O1xuXHR9XG5cdHRocm93IG5ldyBUeXBlRXJyb3IoXCJiaW5kQ3NzQW5pbWF0aW9uIHRhcmdldCBtdXN0IGJlIGEgQ1NTU3R5bGVSdWxlLCBDU1NTdHlsZVNoZWV0LCBvciBDU1NTdHlsZURlY2xhcmF0aW9uXCIpO1xufTtcbnZhciBkZWNsYXJhdGlvbnNUb1RleHQgPSAocHJvcGVydGllcykgPT4gT2JqZWN0LmVudHJpZXMocHJvcGVydGllcykubWFwKChbaywgdl0pID0+IGAke2t9OiAke3Z9O2ApLmpvaW4oXCIgXCIpO1xudmFyIGJpbmRDc3NBbmltYXRpb24gPSAodGFyZ2V0LCBvcHRpb25zKSA9PiB7XG5cdGNvbnN0IGNvbXBpbGVkID0gY29tcGlsZUtleWZyYW1lc0NzcyhvcHRpb25zKTtcblx0bGV0IHNoZWV0O1xuXHRsZXQgc2VsZWN0b3I7XG5cdGlmICh0YXJnZXQgJiYgdHlwZW9mIHRhcmdldC5pbnNlcnRSdWxlID09PSBcImZ1bmN0aW9uXCIgJiYgdGFyZ2V0LmNzc1J1bGVzICYmIG9wdGlvbnMuc2VsZWN0b3IpIHtcblx0XHRzaGVldCA9IHRhcmdldDtcblx0XHRzZWxlY3RvciA9IG9wdGlvbnMuc2VsZWN0b3I7XG5cdH0gZWxzZSB7XG5cdFx0Y29uc3QgcmVzb2x2ZWQgPSByZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0KHRhcmdldCwgb3B0aW9ucyk7XG5cdFx0c2hlZXQgPSByZXNvbHZlZC5zaGVldDtcblx0XHRzZWxlY3RvciA9IHJlc29sdmVkLnNlbGVjdG9yO1xuXHR9XG5cdGNvbnN0IHRyaWdnZXIgPSBjb21waWxlVHJpZ2dlckNzcyhzZWxlY3Rvciwgb3B0aW9ucyk7XG5cdGNvbnN0IGxheWVyID0gZ2V0T3JDcmVhdGVMYXllclJ1bGUoc2hlZXQsIFwidXgtYW5pbVwiKSA/PyBzaGVldDtcblx0Y29uc3QgaG9zdCA9IGxheWVyLmluc2VydFJ1bGUgPyBsYXllciA6IHNoZWV0O1xuXHRsZXQgZW50cnkgPSBhbmltS2V5ZnJhbWVSZWZzLmdldChjb21waWxlZC5maW5nZXJwcmludCk7XG5cdGlmICghZW50cnkpIHtcblx0XHRob3N0Lmluc2VydFJ1bGUoY29tcGlsZWQuY3NzVGV4dCwgaG9zdC5jc3NSdWxlcz8ubGVuZ3RoID8/IDApO1xuXHRcdGNvbnN0IGtleWZyYW1lc1J1bGUgPSBob3N0LmNzc1J1bGVzPy5baG9zdC5jc3NSdWxlcy5sZW5ndGggLSAxXTtcblx0XHRlbnRyeSA9IHtcblx0XHRcdG5hbWU6IGNvbXBpbGVkLm5hbWUsXG5cdFx0XHRjb3VudDogMCxcblx0XHRcdGtleWZyYW1lc1J1bGUsXG5cdFx0XHRob3N0czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0XHRcdGhvc3RDb3VudHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKClcblx0XHR9O1xuXHRcdGFuaW1LZXlmcmFtZVJlZnMuc2V0KGNvbXBpbGVkLmZpbmdlcnByaW50LCBlbnRyeSk7XG5cdH0gZWxzZSBpZiAoIWVudHJ5Lmhvc3RzLmhhcyhob3N0KSkge1xuXHRcdGhvc3QuaW5zZXJ0UnVsZShjb21waWxlZC5jc3NUZXh0LCBob3N0LmNzc1J1bGVzPy5sZW5ndGggPz8gMCk7XG5cdFx0aWYgKCFlbnRyeS5rZXlmcmFtZXNSdWxlKSBlbnRyeS5rZXlmcmFtZXNSdWxlID0gaG9zdC5jc3NSdWxlcz8uW2hvc3QuY3NzUnVsZXMubGVuZ3RoIC0gMV07XG5cdH1cblx0ZW50cnkuaG9zdENvdW50cyA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0ZW50cnkuY291bnQgKz0gMTtcblx0ZW50cnkuaG9zdHMuYWRkKGhvc3QpO1xuXHRlbnRyeS5ob3N0Q291bnRzLnNldChob3N0LCAoZW50cnkuaG9zdENvdW50cy5nZXQoaG9zdCkgPz8gMCkgKyAxKTtcblx0Y29uc3QgY29tcGFuaW9uVGV4dCA9IGAke3RyaWdnZXIuc2VsZWN0b3J9IHsgJHtkZWNsYXJhdGlvbnNUb1RleHQodHJpZ2dlci5wcm9wZXJ0aWVzKX0gfWA7XG5cdGNvbnN0IGNvbXBhbmlvbkluZGV4ID0gaG9zdC5pbnNlcnRSdWxlKGNvbXBhbmlvblRleHQsIGhvc3QuY3NzUnVsZXM/Lmxlbmd0aCA/PyAwKTtcblx0Y29uc3QgY29tcGFuaW9uUnVsZSA9IGhvc3QuY3NzUnVsZXM/Lltjb21wYW5pb25JbmRleF07XG5cdGNvbnN0IGRlbGV0ZUtleWZyYW1lc0Zyb20gPSAoc2hlZXRIb3N0KSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IHJ1bGVzID0gQXJyYXkuZnJvbShzaGVldEhvc3QuY3NzUnVsZXMgfHwgW10pO1xuXHRcdFx0bGV0IGlkeCA9IHJ1bGVzLmluZGV4T2YoZW50cnkua2V5ZnJhbWVzUnVsZSk7XG5cdFx0XHRpZiAoaWR4IDwgMCkgaWR4ID0gcnVsZXMuZmluZEluZGV4KChyKSA9PiBTdHJpbmcocj8uY3NzVGV4dCB8fCBcIlwiKS5pbmNsdWRlcyhgQGtleWZyYW1lcyAke2VudHJ5Lm5hbWV9YCkpO1xuXHRcdFx0aWYgKGlkeCA+PSAwKSBzaGVldEhvc3QuZGVsZXRlUnVsZShpZHgpO1xuXHRcdH0gY2F0Y2gge31cblx0fTtcblx0bGV0IGRlYWQgPSBmYWxzZTtcblx0cmV0dXJuICgpID0+IHtcblx0XHRpZiAoZGVhZCkgcmV0dXJuO1xuXHRcdGRlYWQgPSB0cnVlO1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBpZHggPSBBcnJheS5mcm9tKGhvc3QuY3NzUnVsZXMgfHwgW10pLmluZGV4T2YoY29tcGFuaW9uUnVsZSk7XG5cdFx0XHRpZiAoaWR4ID49IDApIGhvc3QuZGVsZXRlUnVsZShpZHgpO1xuXHRcdH0gY2F0Y2gge31cblx0XHRlbnRyeS5jb3VudCAtPSAxO1xuXHRcdGNvbnN0IG5leHRIb3N0Q291bnQgPSAoZW50cnkuaG9zdENvdW50cz8uZ2V0KGhvc3QpID8/IDEpIC0gMTtcblx0XHRpZiAobmV4dEhvc3RDb3VudCA8PSAwKSB7XG5cdFx0XHRlbnRyeS5ob3N0Q291bnRzPy5kZWxldGUoaG9zdCk7XG5cdFx0XHRlbnRyeS5ob3N0cy5kZWxldGUoaG9zdCk7XG5cdFx0XHRkZWxldGVLZXlmcmFtZXNGcm9tKGhvc3QpO1xuXHRcdH0gZWxzZSBlbnRyeS5ob3N0Q291bnRzPy5zZXQoaG9zdCwgbmV4dEhvc3RDb3VudCk7XG5cdFx0aWYgKGVudHJ5LmNvdW50IDw9IDApIHtcblx0XHRcdGZvciAoY29uc3QgbGVmdG92ZXIgb2YgZW50cnkuaG9zdHMpIGRlbGV0ZUtleWZyYW1lc0Zyb20obGVmdG92ZXIpO1xuXHRcdFx0YW5pbUtleWZyYW1lUmVmcy5kZWxldGUoY29tcGlsZWQuZmluZ2VycHJpbnQpO1xuXHRcdH1cblx0fTtcbn07XG5cbi8vIHNyYy9saWZlY3ljbGUudHNcbmlmICh0eXBlb2YgZ2xvYmFsVGhpcy5DdXN0b21FdmVudCAhPT0gXCJmdW5jdGlvblwiKSB7XG5cdGNsYXNzIFBvbHlmaWxsQ3VzdG9tRXZlbnQge1xuXHRcdHR5cGU7XG5cdFx0ZGV0YWlsO1xuXHRcdGJ1YmJsZXM7XG5cdFx0Y2FuY2VsYWJsZTtcblx0XHRkZWZhdWx0UHJldmVudGVkID0gZmFsc2U7XG5cdFx0Y29uc3RydWN0b3IodHlwZSwgaW5pdCkge1xuXHRcdFx0dGhpcy50eXBlID0gdHlwZTtcblx0XHRcdHRoaXMuZGV0YWlsID0gaW5pdD8uZGV0YWlsO1xuXHRcdFx0dGhpcy5idWJibGVzID0gISFpbml0Py5idWJibGVzO1xuXHRcdFx0dGhpcy5jYW5jZWxhYmxlID0gISFpbml0Py5jYW5jZWxhYmxlO1xuXHRcdH1cblx0XHRwcmV2ZW50RGVmYXVsdCgpIHtcblx0XHRcdGlmICh0aGlzLmNhbmNlbGFibGUpIHRoaXMuZGVmYXVsdFByZXZlbnRlZCA9IHRydWU7XG5cdFx0fVxuXHR9XG5cdGdsb2JhbFRoaXMuQ3VzdG9tRXZlbnQgPSBQb2x5ZmlsbEN1c3RvbUV2ZW50O1xufVxudmFyIGhhc1BheWxvYWQgPSAob3B0aW9ucykgPT4gISFvcHRpb25zICYmIChvcHRpb25zLnByb3BlcnRpZXMgIT0gbnVsbCB8fCBvcHRpb25zLmtleWZyYW1lcyAhPSBudWxsKTtcbnZhciByZWR1Y2VkID0gKGVsKSA9PiBlbD8uaGFzQXR0cmlidXRlPy4oXCJkYXRhLWluc3RhbnRcIikgfHwgdHlwZW9mIG1hdGNoTWVkaWEgPT09IFwiZnVuY3Rpb25cIiAmJiBtYXRjaE1lZGlhKFwiKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246IHJlZHVjZSlcIikubWF0Y2hlcztcbnZhciBkaXNwYXRjaExpZmVjeWNsZUV2ZW50ID0gKGVsLCB0eXBlKSA9PiBlbD8uZGlzcGF0Y2hFdmVudD8uKG5ldyBDdXN0b21FdmVudCh0eXBlLCB7XG5cdGRldGFpbDoge30sXG5cdGJ1YmJsZXM6IHRydWUsXG5cdGNhbmNlbGFibGU6IHRydWVcbn0pKSAhPT0gZmFsc2U7XG52YXIgd2FpdEVsZW1lbnRBbmltYXRpb25zID0gYXN5bmMgKGVsKSA9PiB7XG5cdGlmIChyZWR1Y2VkKGVsKSkgcmV0dXJuO1xuXHRhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdChnbG9iYWxUaGlzLnJlcXVlc3RBbmltYXRpb25GcmFtZSA/PyAoKGNiKSA9PiBzZXRUaW1lb3V0KCgpID0+IGNiKDApLCAwKSkpKCgpID0+IHJlc29sdmUoKSk7XG5cdH0pO1xuXHRjb25zdCBsaXN0ID0gdHlwZW9mIGVsPy5nZXRBbmltYXRpb25zID09PSBcImZ1bmN0aW9uXCIgPyBlbC5nZXRBbmltYXRpb25zKCkgOiBbXTtcblx0YXdhaXQgUHJvbWlzZS5hbGwobGlzdC5maWx0ZXIoKGEpID0+IGEucGxheVN0YXRlID09PSBcInJ1bm5pbmdcIiB8fCBhLnBsYXlTdGF0ZSA9PT0gXCJwZW5kaW5nXCIpLm1hcCgoYSkgPT4gYS5maW5pc2hlZD8uY2F0Y2g/LigoKSA9PiB7fSkgPz8gUHJvbWlzZS5yZXNvbHZlKCkpKTtcbn07XG52YXIgaXNSZWNvcmRQcm9wZXJ0aWVzID0gKHByb3BlcnRpZXMpID0+ICEhcHJvcGVydGllcyAmJiB0eXBlb2YgcHJvcGVydGllcyA9PT0gXCJvYmplY3RcIiAmJiAhQXJyYXkuaXNBcnJheShwcm9wZXJ0aWVzKTtcbnZhciBmbGlnaHRzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgc3RhcnRQbGF5ZXIgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gKGlzUmVjb3JkUHJvcGVydGllcyhvcHRpb25zLnByb3BlcnRpZXMpID8gYW5pbWF0ZShlbCwgb3B0aW9ucykgOiBkb0FuaW1hdGlvbihlbCwgb3B0aW9ucykpPy5hbmltYXRpb24gPz8gbnVsbDtcblx0fSBjYXRjaCAoZXJyKSB7XG5cdFx0Y29uc3QgbXNnID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpO1xuXHRcdGlmICghKGVyciBpbnN0YW5jZW9mIFR5cGVFcnJvciAmJiAvRWxlbWVudC9pLnRlc3QobXNnKSkgfHwgdHlwZW9mIGVsLmFuaW1hdGUgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgZXJyO1xuXHRcdHJldHVybiBlbC5hbmltYXRlKGJ1aWxkV2ViQW5pbWF0aW9uS2V5ZnJhbWVzKG9wdGlvbnMpLCBidWlsZEFuaW1hdGlvblRpbWluZyhvcHRpb25zKSk7XG5cdH1cbn07XG52YXIgcGxheSA9IGFzeW5jIChlbCwgb3B0aW9ucywga2luZCwgYmVmb3JlLCBhZnRlcikgPT4ge1xuXHRpZiAodHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgIShlbCBpbnN0YW5jZW9mIEVsZW1lbnQpICYmIHR5cGVvZiBlbD8uYW5pbWF0ZSAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiYXBwZWFyL2Rpc2FwcGVhciByZXF1aXJlIGFuIEVsZW1lbnRcIik7XG5cdGlmICghZGlzcGF0Y2hMaWZlY3ljbGVFdmVudChlbCwgYmVmb3JlKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBwcmlvciA9IGZsaWdodHMuZ2V0KGVsKTtcblx0aWYgKHByaW9yICYmIHByaW9yLmtpbmQgIT09IGtpbmQpIHByaW9yLmNhbmNlbCgpO1xuXHRsZXQgY2FuY2VsbGVkID0gZmFsc2U7XG5cdGxldCBzZXR0bGU7XG5cdGNvbnN0IGFib3J0ZWQgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdHNldHRsZSA9IHJlc29sdmU7XG5cdH0pO1xuXHRsZXQgcGxheWVyID0gbnVsbDtcblx0Y29uc3QgZmxpZ2h0ID0ge1xuXHRcdGtpbmQsXG5cdFx0Y2FuY2VsKCkge1xuXHRcdFx0aWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuXHRcdFx0Y2FuY2VsbGVkID0gdHJ1ZTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHBsYXllcj8uY2FuY2VsPy4oKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdHNldHRsZSgpO1xuXHRcdH1cblx0fTtcblx0ZmxpZ2h0cy5zZXQoZWwsIGZsaWdodCk7XG5cdHRyeSB7XG5cdFx0aWYgKGhhc1BheWxvYWQob3B0aW9ucykgJiYgIXJlZHVjZWQoZWwpICYmIHR5cGVvZiBlbC5hbmltYXRlID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdHBsYXllciA9IHN0YXJ0UGxheWVyKGVsLCBvcHRpb25zKTtcblx0XHRcdGlmIChwbGF5ZXI/LmZpbmlzaGVkKSBhd2FpdCBQcm9taXNlLnJhY2UoW1Byb21pc2UucmVzb2x2ZShwbGF5ZXIuZmluaXNoZWQpLmNhdGNoKCgpID0+IHt9KSwgYWJvcnRlZF0pO1xuXHRcdH1cblx0XHRpZiAoY2FuY2VsbGVkKSByZXR1cm4gZmFsc2U7XG5cdFx0YXdhaXQgUHJvbWlzZS5yYWNlKFt3YWl0RWxlbWVudEFuaW1hdGlvbnMoZWwpLCBhYm9ydGVkXSk7XG5cdFx0aWYgKGNhbmNlbGxlZCkgcmV0dXJuIGZhbHNlO1xuXHRcdGRpc3BhdGNoTGlmZWN5Y2xlRXZlbnQoZWwsIGFmdGVyKTtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fSBmaW5hbGx5IHtcblx0XHRpZiAoZmxpZ2h0cy5nZXQoZWwpID09PSBmbGlnaHQpIGZsaWdodHMuZGVsZXRlKGVsKTtcblx0fVxufTtcbnZhciBpbmVydFN0YXRlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIHNhdmVJbmVydFN0YXRlID0gKGVsKSA9PiB7XG5cdGluZXJ0U3RhdGVzLnNldChlbCwge1xuXHRcdGluZXJ0OiBlbC5pbmVydCxcblx0XHRhcmlhSGlkZGVuOiBlbC5nZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiKSB8fCBlbC5hcmlhSGlkZGVuXG5cdH0pO1xufTtcbnZhciByZXN0b3JlRnJvbUluZXJ0U3RhdGUgPSAoZWwpID0+IHtcblx0Y29uc3Qgc3RhdGUgPSBpbmVydFN0YXRlcy5nZXQoZWwpO1xuXHRpZiAoc3RhdGUpIHtcblx0XHRlbC5pbmVydCA9IHN0YXRlLmluZXJ0O1xuXHRcdGVsLnNldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIsIGVsLmFyaWFIaWRkZW4gPSBzdGF0ZS5hcmlhSGlkZGVuKTtcblx0fVxufTtcbnZhciBhcHBlYXIgPSAoZWwsIG9wdGlvbnMpID0+IHtcblx0cmV0dXJuIHBsYXkoZWwsIG9wdGlvbnMsIFwic2hvd1wiLCBcInUyLWJlZm9yZS1zaG93XCIsIFwidTItYXBwZWFyXCIpPy5maW5hbGx5Py4oKCkgPT4gcmVzdG9yZUZyb21JbmVydFN0YXRlKGVsKSk7XG59O1xudmFyIGRpc2FwcGVhciA9IChlbCwgb3B0aW9ucykgPT4ge1xuXHRzYXZlSW5lcnRTdGF0ZShlbCk7XG5cdGVsLmluZXJ0ID0gdHJ1ZTtcblx0ZWwuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuXHRyZXR1cm4gcGxheShlbCwgb3B0aW9ucywgXCJoaWRlXCIsIFwidTItYmVmb3JlLWhpZGVcIiwgXCJ1Mi1oaWRkZW5cIik7XG59O1xudmFyIGRlY29yU2hvdyA9IHtcblx0cHJvcGVydGllczoge1xuXHRcdFwiLS1vcGFjaXR5XCI6IFtcblx0XHRcdDAsXG5cdFx0XHQwLFxuXHRcdFx0MVxuXHRcdF0sXG5cdFx0XCItLXNjYWxlXCI6IFtcblx0XHRcdC44LFxuXHRcdFx0LjgsXG5cdFx0XHQxXG5cdFx0XSxcblx0XHRkaXNwbGF5OiBbXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwibm9uZVwiLFxuXHRcdFx0XCJyZXZlcnQtbGF5ZXJcIlxuXHRcdF0sXG5cdFx0cG9pbnRlckV2ZW50czogW1xuXHRcdFx0XCJub25lXCIsXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwicmV2ZXJ0LWxheWVyXCJcblx0XHRdXG5cdH0sXG5cdGR1cmF0aW9uOiA4MCxcblx0ZWFzaW5nOiBcImxpbmVhclwiXG59O1xudmFyIGRlY29ySGlkZSA9IHtcblx0cHJvcGVydGllczoge1xuXHRcdFwiLS1vcGFjaXR5XCI6IFtcblx0XHRcdDEsXG5cdFx0XHQwLFxuXHRcdFx0MFxuXHRcdF0sXG5cdFx0XCItLXNjYWxlXCI6IFtcblx0XHRcdDEsXG5cdFx0XHQuOCxcblx0XHRcdC44XG5cdFx0XSxcblx0XHRkaXNwbGF5OiBbXG5cdFx0XHRcInJldmVydC1sYXllclwiLFxuXHRcdFx0XCJyZXZlcnQtbGF5ZXJcIixcblx0XHRcdFwibm9uZVwiXG5cdFx0XSxcblx0XHRwb2ludGVyRXZlbnRzOiBbXG5cdFx0XHRcIm5vbmVcIixcblx0XHRcdFwibm9uZVwiLFxuXHRcdFx0XCJub25lXCJcblx0XHRdXG5cdH0sXG5cdGR1cmF0aW9uOiAxMjAsXG5cdGVhc2luZzogXCJsaW5lYXJcIlxufTtcbnZhciBpbml0VmlzaWJpbGl0eSA9IGFzeW5jIChST09UID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuYm9keSA6IG51bGwsIGFuaW1hdGlvbnMpID0+IHtcblx0aWYgKCFST09UKSByZXR1cm47XG5cdG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yKFJPT1QsIFwiKlwiLCBcImRhdGEtaGlkZGVuXCIsIChtdXRhdGlvbikgPT4ge1xuXHRcdGlmIChtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lICE9PSBcImRhdGEtaGlkZGVuXCIpIHJldHVybjtcblx0XHRjb25zdCB0YXJnZXQgPSBtdXRhdGlvbi50YXJnZXQ7XG5cdFx0aWYgKHRhcmdldC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWhpZGRlblwiKSA9PT0gbXV0YXRpb24ub2xkVmFsdWUpIHJldHVybjtcblx0XHRjb25zdCBoaWRkZW4gPSB0YXJnZXQuZ2V0QXR0cmlidXRlKFwiZGF0YS1oaWRkZW5cIikgIT0gbnVsbDtcblx0XHRjb25zdCBvcHRzID0gaGlkZGVuID8gYW5pbWF0aW9ucz8uZGlzYXBwZWFyIDogYW5pbWF0aW9ucz8uYXBwZWFyO1xuXHRcdFByb21pc2UucmVzb2x2ZShoaWRkZW4gPyBkaXNhcHBlYXIodGFyZ2V0LCBvcHRzKSA6IGFwcGVhcih0YXJnZXQsIG9wdHMpKS5jYXRjaChjb25zb2xlLndhcm4pO1xuXHR9KTtcbn07XG5cbmV4cG9ydCB7IEEsIEFOSU1BVEFCTEVfQlJBTkQsIEFOSU1fTEFZRVIsIEFOSU1fVFJJR0dFUl9OQU1FLCBBbmltYXRhYmxlVmFsdWUsIEJBS0VfQ0FURUdPUklFUywgQkFLRV9MQVlFUiwgQkFLRV9TQ1JFRU5fQUxTTywgQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiwgQkFLRV9TQ1JFRU5fQUxTT19TRVRUSU5HUywgQkFLRV9TQ1JFRU5fQ0hST01FLCBCQUtFX1NDUkVFTl9NRURJQSwgQ1NTX0NPTE9SX1BST1BFUlRJRVMsIENTU19ESU1FTlNJT05fVU5JVFMsIENTU19ESU1FTlNJT05fVU5JVFNfTElTVCwgQ1NTX01PVElPTl9QUk9QRVJUSUVTLCBDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTLCBDU1NfVU5JVF9GQUNUT1JZX0FMSUFTRVMsIENTU19VTklUX1RPS0VOX1JFLCBERUZBVUxUX0NBQ0hFX01TLCBERUZBVUxUX0NBVEVHT1JJRVMsIEhPU1RfQ1NTX0ZBTExCQUNLLCBMQVlFUl9OQU1FLCBMQVlFUl9PUEVOLCBPV05FUiwgUywgU1RZTEVfVEhFTUVfQVRUUlMsIFNUWUxFX1RIRU1FX09CU0VSVkVfQVRUUlMsIFVYX0hPU1RfTEFZRVJTLCBVWF9QUkVMT0FEX0hPU1RfQ1NTLCBWRUVMQV9DQVNDQURFX0xBWUVSUywgVklFV0VSX0NTU19MQVlFUl9PUkRFUiwgVklFV0VSX1JVTlRJTUVfTEFZRVJTLCBhZGRBZG9wdGVkU2hlZXRUb0VsZW1lbnQsIGFkb3B0ZWRBcHBsaWVkVGV4dCwgYWRvcHRlZEJsb2JNYXAsIGFkb3B0ZWRGaWxsZWQsIGFkb3B0ZWRMYXllck1hcCwgYWRvcHRlZE1hcCwgYWRvcHRlZFNlbGVjdG9yTWFwLCBhZG9wdGVkU2hhZG93TGF5ZXJNYXAsIGFkb3B0ZWRTaGFkb3dTZWxlY3Rvck1hcCwgYWRvcHRlZFN0eWxlU2hlZXRzQ2FjaGUsIGFuaW1LZXlmcmFtZVJlZnMsIGFuaW1hdGFibGUsIGFuaW1hdGUsIGFwcGVhciwgYXBwbHlOb3JtYWxpemVkSW5saW5lU3R5bGUsIGJha2VBbHNvUXVlcmllc0ZvciwgYmFrZUNvbXB1dGVkU3R5bGUsIGJha2VTY3JlZW5Db2xvcnMsIGJha2VUaGVtZUZpbmdlcnByaW50LCBiYWtlZENhY2hlLCBiYWtlZEZvbGxvd2VycywgYmFrZWRMaXZlLCBiYWtlZFN0eWxlcywgYmluZENzc0FuaW1hdGlvbiwgYmluZFN0eWxlLCBibG9iVVJMTWFwLCBidWlsZEFuaW1hdGlvblRpbWluZywgYnVpbGRCYWtlZENzc1RleHQsIGJ1aWxkV2ViQW5pbWF0aW9uS2V5ZnJhbWVzLCBjYWNoZUJsb2JDb250ZW50TWFwLCBjYWNoZUNvbnRlbnRNYXAsIGNhY2hlTWFwLCBjb2xsZWN0QmFrZUFsc29Ib3N0cywgY29sbGVjdEJha2VTY3JlZW5Ib3N0cywgY29sbGVjdEJha2VkRGVjbGFyYXRpb25zLCBjb21waWxlSW5saW5lU3R5bGVBdHRyaWJ1dGUsIGNvbXBpbGVLZXlmcmFtZXNDc3MsIGNvbXBpbGVUcmlnZ2VyQ3NzLCBjb250YWluc01hcmtlciwgY3JlYXRlU3R5bGVJZCwgY3JlYXRlVHlwZWRVbml0VmFsdWUsIGNzcywgY3NzRW1wdHlMYXllclJ1bGUsIGNzc0ltcG9ydFdpdGhMYXllciwgY3NzTGF5ZXJCbG9jaywgY3NzTGF5ZXJPcmRlciwgY3NzVGV4dEZvckFkb3B0ZWRTaGVldCwgY3NzVGV4dFJlcXVpcmVzSW5saW5lU3R5bGVFbGVtZW50LCBjc3NVbml0Q29uc3RydWN0b3JOYW1lLCBjc3NVbml0RmFjdG9yeU5hbWUsIGRlY29ySGlkZSwgZGVjb3JTaG93LCBkZWZpbmVBbmltYXRpb24sIGRpc2FwcGVhciwgZGlzcGF0Y2hMaWZlY3ljbGVFdmVudCwgZG9BbmltYXRpb24sIGVuc3VyZUFkb3B0ZWRTaGVldENvbnRlbnQsIGVuc3VyZUhvc3RTdHlsZXMsIGVuc3VyZVN0eWxlU2NvcGVTZWxlY3RvciwgZXNjYXBlQ1NTSWRlbnRpZmllciwgZXNjYXBlUmVnRXhwLCBmZXRjaEFuZENhY2hlLCBmZXRjaEFzSW5saW5lLCBnZXRBZG9wdGVkU3R5bGVSdWxlLCBnZXRCYWtlZFN0eWxlLCBnZXRFbGVtZW50Wm9vbSwgZ2V0T3JDcmVhdGVMYXllclJ1bGUsIGdldFBhZGRpbmcsIGdldFByb3BlcnR5VmFsdWUsIGdldFB4VmFsdWUsIGdldFN0eWxlTGF5ZXIsIGdldFN0eWxlUnVsZSwgZ2V0VHJhbnNmb3JtLCBnZXRUcmFuc2Zvcm1PcmlnaW4sIGdldFdpbmRvd0NvbnN0cnVjdG9yLCBoYXNUeXBlZE9NLCBoYXNoLCBpbml0VmlzaWJpbGl0eSwgaW52YWxpZGF0ZUJha2VkU3R5bGVzLCBpc0Fkb3B0ZWRTaGVldEVtcHR5LCBpc0FuaW1hdGFibGVWYWx1ZSwgaXNDb2xvclRva2VuLCBpc0Nzc0VsZW1lbnQsIGlzQ3NzTGF5ZXJOYW1lLCBpc0RvY3VtZW50LCBpc0VmZmVjdGl2ZWx5RW1wdHlTdHlsZVRleHQsIGlzRWxlbWVudFZpc2libGUsIGlzTGF5ZXJCbG9ja1J1bGUsIGlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSwgaXNSZWFjdGl2ZVN0eWxlVmFsdWUsIGlzUmVhY3RpdmVUcmlnZ2VyLCBpc1Njcm9sbERyaXZlbiwgaXNTaGFkb3dSb290LCBpc1N0YXRpY1N0eWxlSW50ZXJwb2xhdGlvbiwgaXNTdHlsZUJpbmRpbmcsIGlzU3R5bGVIb3N0LCBpc1N0eWxlVmFsdWUsIGlzVW5pdFZhbHVlLCBpc1ZpZXdEcml2ZW4sIGxheWVyQ291bnRlciwgbG9hZEFzQWRvcHRlZCwgbG9hZEJsb2JTdHlsZSwgbG9hZENhY2hlZFN0eWxlcywgbG9hZElubGluZVN0eWxlLCBsb2FkU3R5bGVTaGVldCwgbWFrZUhvc3RMYXllck9yZGVyLCBub3JtYWxpemVDc3NGb3JMYXllciwgbm9ybWFsaXplSXRlcmF0aW9uQ291bnQsIG5vcm1hbGl6ZUl0ZXJhdGlvbnMsIG5vdGlmeVN0eWxlVHJlZUhvc3RzLCBvYnNlcnZlU3R5bGVUcmVlLCBvblNjcm9sbCwgb25WaWV3LCBwYXJhbGxlbEFuaW1hdGlvbnMsIHBhcnNlTGVuZ3RoLCBwYXJzZU9yaWdpbiwgcGFyc2VUaW1lLCBwcmVsb2FkU3R5bGUsIHByb21pc2VPckRpcmVjdCwgcHJ1bmVFbXB0eVN0eWxlQXR0cmlidXRlLCBxdWVyeUZpcnN0RGVlcCwgcmVhZEF0dGFjaGVkQ1NTVW5pdCwgcmVhZFNoZWV0UnVsZUNvdW50LCByZWJha2VCYXRjaCwgcmViYWtlQ29tcHV0ZWRTdHlsZSwgcmVnaXN0ZXJTdHlsZVRyZWVIb29rLCByZWdpc3RlcmVkUHJvcGVydGllcywgcmVoeWRyYXRlQWRvcHRlZFN0eWxlU2hlZXRzLCByZWh5ZHJhdGVDb25zdHJ1Y3RhYmxlU2hlZXRzLCByZW1vdmVBZG9wdGVkLCByZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0LCBzY2hlZHVsZUJha2VTY3JlZW5Db2xvcnMsIHNjaGVkdWxlRW5zdXJlSG9zdFN0eWxlcywgc2VxdWVuY2VBbmltYXRpb25zLCBzZXRQcm9wZXJ0eSwgc2V0U3R5bGVJblJ1bGUsIHNldFN0eWxlUHJvcGVydHksIHNldFN0eWxlUHJvcGVydHlGYWxsYmFjaywgc2V0U3R5bGVQcm9wZXJ0eVR5cGVkLCBzZXRTdHlsZVJ1bGUsIHNldFN0eWxlUnVsZXMsIHNldFN0eWxlVVJMLCBzdGFnZ2VyQW5pbWF0aW9uLCBzdHJpcENzc1ByZWFtYmxlLCBzdHlsZUNhY2hlLCBzdHlsZUVsZW1lbnRDYWNoZSwgc3R5bGVGbHVzaFBlbmRpbmcsIHN0eWxlVHJlZUhvb2tzLCBzdHlsZVRyZWVPYnNlcnZlZCwgc3R5bGVUcmVlUm9vdHMsIHN1cHBvcnRzQ29uc3RydWN0YWJsZVN0eWxlc2hlZXQsIHVuYmFrZUNvbXB1dGVkU3R5bGUsIHVuYmFrZVNjcmVlbkNvbG9ycywgdW53cmFwQ3NzTGF5ZXIsIHVybENhblBhcnNlLCB2ZWVsYUNhc2NhZGVPcmRlciwgd2FpdEVsZW1lbnRBbmltYXRpb25zLCB3cmFwQ3NzTGF5ZXIgfTsiXSwKICAibWFwcGluZ3MiOiAiQUFBQSxTQUFTLGlCQUFBQSxJQUFlLGFBQUFDLElBQVcsZ0JBQUFDLElBQWMsU0FBQUMsSUFBTyx1QkFBQUMsSUFBcUIsWUFBQUMsSUFBVSxTQUFBQyxJQUFPLGVBQUFDLElBQWEsU0FBQUMsSUFBTyxxQkFBQUMsVUFBeUI7QUFDM0ksU0FBUyxrQkFBQUMsSUFBZ0IsWUFBQUMsVUFBZ0I7QUFDekMsU0FBUyw4QkFBQUMsVUFBa0M7QUFHM0MsSUFBSUMsS0FBUyxNQUNUQyxLQUFZO0FBQ2hCLFNBQVNDLEdBQWdCQyxHQUFHQyxHQUFJO0FBQy9CLEVBQUFKLEtBQVNHLEdBQ1RGLEtBQVlHO0FBQ2I7QUFDQSxJQUFJQyxJQUFrQixNQUFNQyxHQUFlO0FBQUEsRUFDMUMsWUFBWUMsR0FBU0MsR0FBTztBQUUzQixRQURBLEtBQUssVUFBVUQsR0FDWEMsTUFBMEIsdUJBQU8sSUFBSSxxQ0FBcUMsS0FBSyxLQUFLLGdCQUFnQkYsR0FBZ0IsT0FBTSxJQUFJLFVBQVUscUJBQXFCO0FBQUEsRUFDbEs7QUFBQSxFQUNBO0FBQUEsRUFDQSxLQUFLLE9BQU8sV0FBVyxJQUFJO0FBQzFCLFdBQU8sS0FBSyxZQUFZO0FBQUEsRUFDekI7QUFBQSxFQUNBLFdBQVc7QUFDVixRQUFJLEVBQUUsZ0JBQWdCQSxJQUFpQixPQUFNLElBQUksVUFBVSx3Q0FBd0M7QUFDbkcsV0FBTyxLQUFLLFdBQVc7QUFBQSxFQUN4QjtBQUFBLEVBQ0EsT0FBTyxNQUFNRyxHQUFVRixHQUFTO0FBQy9CLFFBQUksVUFBVSxTQUFTLEVBQUcsT0FBTSxJQUFJLFVBQVUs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YTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ1A7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUNBLE1BQU07QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ1A7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUNBLEtBQUs7QUFBQSxJQUNKO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDUDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNOO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxNQUFNO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsT0FBTztBQUFBLElBQ047QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUNBLFFBQVE7QUFBQSxJQUNQO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxNQUFNO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsTUFBTTtBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUNBLE1BQU07QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUEsRUFDQSxNQUFNO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRDtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ1A7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Q7QUFDRDtBQUNBLFNBQVNDLEdBQWNqZ0IsR0FBVUYsR0FBU29nQixJQUFrQixJQUFPO0FBQ2xFLFFBQU1DLElBQVVyZ0IsRUFBUSxLQUFLLEdBQ3ZCK1EsSUFBWTdRLEVBQVMsWUFBWTtBQUN2QyxNQUFJLENBQUN3USxFQUFvQkssQ0FBUyxFQUFHLE9BQU0sSUFBSSxVQUFVLHlCQUF5QjdRLENBQVEsRUFBRTtBQUM1RixNQUFJbWdCLE1BQVksR0FBSSxPQUFNLElBQUksVUFBVSxnQkFBZ0I7QUFDeEQsTUFBSXRQLEVBQVUsV0FBVyxJQUFJLEVBQUcsUUFBT3VQLEdBQW1CclEsR0FBZW9RLENBQU8sQ0FBQztBQUNqRixNQUFJLENBQUNBLEVBQVEsWUFBWSxFQUFFLFNBQVMsTUFBTSxHQUFHO0FBQzVDLFVBQU0xUCxJQUFRSixHQUFjO0FBQzVCLElBQUFJLEVBQU0sVUFBVTtBQUNoQixRQUFJO0FBRUgsVUFEQUEsRUFBTSxZQUFZelEsR0FBVW1nQixDQUFPLEdBQy9CMVAsRUFBTSxpQkFBaUJ6USxDQUFRLE1BQU0sR0FBSSxPQUFNLElBQUksVUFBVSw4QkFBOEJBLENBQVEsS0FBS0YsQ0FBTyxFQUFFO0FBQUEsSUFDdEgsUUFBWTtBQUNYLFlBQU0sSUFBSSxVQUFVLDhCQUE4QkUsQ0FBUSxLQUFLRixDQUFPLEVBQUU7QUFBQSxJQUN6RTtBQUFBLEVBQ0Q7QUFDQSxNQUFJO0FBQ0gsV0FBTytYLEdBQXFCc0ksQ0FBTztBQUFBLEVBQ3BDLFFBQVk7QUFBQSxFQUFDO0FBQ2IsUUFBTW5RLElBQVNELEdBQWVvUSxDQUFPO0FBQ3JDLE1BQUluUSxFQUFPLFdBQVcsRUFBRyxPQUFNLElBQUksVUFBVSxtQkFBbUI7QUFDaEUsTUFBSUEsRUFBTyxLQUFLLENBQUNyRyxNQUFNQSxhQUFhK0IsS0FBaUIvQixFQUFFLE1BQU0sWUFBWSxNQUFNLEtBQUssRUFBRyxRQUFPeVcsR0FBbUJwUSxDQUFNO0FBQ3ZILE1BQUloUSxFQUFTLFlBQVksTUFBTSxlQUFlcWdCLEdBQWlCclEsQ0FBTSxFQUFHLEtBQUk7QUFDM0UsV0FBT3NRLEdBQW9CdFEsQ0FBTTtBQUFBLEVBQ2xDLFFBQVk7QUFBQSxFQUFDO0FBQ2IsTUFBSWtRLEtBQW1CSyxHQUFhdlEsR0FBUW1RLENBQU8sRUFBRyxLQUFJO0FBQ3pELFdBQU9LLEdBQWdCeFEsR0FBUW1RLENBQU87QUFBQSxFQUN2QyxRQUFZO0FBQ1gsV0FBTyxJQUFJdmdCLEVBQWdCdWdCLEdBQXlCLHVCQUFPLElBQUkscUNBQXFDLENBQUM7QUFBQSxFQUN0RztBQUNBLFNBQUlNLEdBQWF6USxHQUFRbVEsQ0FBTyxJQUFVLElBQUk1ZSxHQUFjNGUsR0FBeUIsdUJBQU8sSUFBSSxxQ0FBcUMsQ0FBQyxJQUNsSW5RLEVBQU8sV0FBVyxLQUFLQSxFQUFPLENBQUMsYUFBYXZFLEtBQzNDdVUsR0FBV2hRLEVBQU8sQ0FBQyxFQUFFLE1BQU0sWUFBWSxDQUFDLElBQVUsSUFBSXBRLEVBQWdCdWdCLEdBQXlCLHVCQUFPLElBQUkscUNBQXFDLENBQUMsSUFDN0ksSUFBSWxnQixFQUFnQitQLEVBQU8sQ0FBQyxFQUFFLEtBQUssSUFFcEMsSUFBSXBRLEVBQWdCdWdCLEdBQXlCLHVCQUFPLElBQUkscUNBQXFDLENBQUM7QUFDdEc7QUFDQSxTQUFTTyxHQUFlMVEsR0FBUTtBQUMvQixTQUFPQSxFQUFPLElBQUksQ0FBQyxNQUNkLGFBQWEzRCxJQUF3QixNQUNyQyxhQUFhSixLQUNiLGFBQWFSLEtBQW1CLEVBQUUsUUFDbEMsYUFBYUMsSUFBc0IsR0FBRyxFQUFFLEtBQUssTUFDN0MsYUFBYVEsSUFBb0IsR0FBRyxFQUFFLEtBQUssS0FDM0MsYUFBYUMsS0FBd0IsR0FBRyxFQUFFLEtBQUssTUFDL0MsYUFBYUMsS0FBdUIsR0FBRyxFQUFFLEtBQUssR0FBRyxFQUFFLElBQUksS0FDdkQsYUFBYU0sS0FBbUIsTUFDaEMsYUFBYUcsSUFBNkIsTUFDMUMsYUFBYUMsSUFBOEIsTUFDM0MsYUFBYWYsS0FBaUIsT0FBTyxFQUFFLEtBQUssTUFDNUMsYUFBYUYsS0FBb0IsSUFBSSxFQUFFLEtBQUssTUFDNUMsYUFBYUQsS0FBa0IsSUFBSSxFQUFFLEtBQUssS0FDMUMsYUFBYUQsS0FBdUIsSUFBSSxFQUFFLEtBQUssS0FDNUMsRUFDUCxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUs7QUFDbEI7QUFDQSxTQUFTZ1YsR0FBa0IzZ0IsR0FBVUYsR0FBU29nQixJQUFrQixJQUFPO0FBQ3RFLFFBQU1DLElBQVVyZ0IsRUFBUSxLQUFLLEdBQ3ZCK1EsSUFBWTdRLEVBQVMsWUFBWTtBQUN2QyxNQUFJLENBQUN3USxFQUFvQkssQ0FBUyxFQUFHLE9BQU0sSUFBSSxVQUFVLHlCQUF5QjdRLENBQVEsRUFBRTtBQUM1RixNQUFJbWdCLE1BQVksR0FBSSxPQUFNLElBQUksVUFBVSxnQkFBZ0I7QUFDeEQsTUFBSSxDQUFDalEsR0FBcUIsSUFBSVcsQ0FBUyxFQUFHLFFBQU8sQ0FBQ29QLEdBQWNqZ0IsR0FBVW1nQixHQUFTRCxDQUFlLENBQUM7QUFDbkcsTUFBSSxDQUFDQyxFQUFRLFlBQVksRUFBRSxTQUFTLE1BQU0sR0FBRztBQUM1QyxVQUFNMVAsSUFBUUosR0FBYztBQUM1QixJQUFBSSxFQUFNLFVBQVU7QUFDaEIsUUFBSTtBQUVILFVBREFBLEVBQU0sWUFBWXpRLEdBQVVtZ0IsQ0FBTyxHQUMvQjFQLEVBQU0saUJBQWlCelEsQ0FBUSxNQUFNLEdBQUksT0FBTSxJQUFJLFVBQVUsOEJBQThCQSxDQUFRLEtBQUtGLENBQU8sRUFBRTtBQUFBLElBQ3RILFFBQVk7QUFDWCxZQUFNLElBQUksVUFBVSw4QkFBOEJFLENBQVEsS0FBS0YsQ0FBTyxFQUFFO0FBQUEsSUFDekU7QUFBQSxFQUNEO0FBQ0EsUUFBTWtRLElBQVNELEdBQWVvUSxDQUFPLEdBQy9CUyxJQUFRLENBQUM7QUFDZixNQUFJQyxJQUFjLENBQUMsR0FDZkMsSUFBYTtBQUNqQixhQUFXL2dCLEtBQVNpUSxFQUFRLENBQUlqUSxhQUFpQjhNLEtBQXdCOU0sYUFBaUIyTCxLQUN6Rm9WLEtBQ0FELEVBQVksS0FBSzlnQixDQUFLLEtBQ1pBLGFBQWlCK00sS0FDM0JnVSxLQUNBRCxFQUFZLEtBQUs5Z0IsQ0FBSyxLQUNaQSxhQUFpQjJNLE1BQWNvVSxNQUFlLEtBQ3hERixFQUFNLEtBQUtDLENBQVcsR0FDdEJBLElBQWMsQ0FBQyxLQUNUQSxFQUFZLEtBQUs5Z0IsQ0FBSztBQUM3QixTQUFJOGdCLEVBQVksU0FBUyxLQUFHRCxFQUFNLEtBQUtDLENBQVcsR0FDM0NELEVBQU0sSUFBSSxDQUFDRyxNQUNWZCxHQUFjamdCLEdBQVUwZ0IsR0FBZUssQ0FBSSxHQUFHYixDQUFlLENBQ3BFO0FBQ0Y7QUFDQXpnQixHQUFnQndnQixJQUFlVSxFQUFpQjtBQUNoRDlGLEdBQW9CbUcsRUFBVTtBQUM5QixTQUFTQSxHQUFXbGhCLEdBQVM7QUFDNUIsUUFBTXFnQixJQUFVcmdCLEVBQVEsS0FBSztBQUM3QixTQUFPMGdCLEdBQWdCelEsR0FBZW9RLENBQU8sR0FBR0EsQ0FBTztBQUN4RDtBQUNBLFNBQVNFLEdBQWlCclEsR0FBUTtBQUNqQyxRQUFNaVIsSUFBbUMsb0JBQUksSUFBSTtBQUFBLElBQ2hEO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNELENBQUM7QUFDRCxTQUFPalIsRUFBTyxLQUFLLENBQUNyRyxNQUFNQSxhQUFhK0IsS0FBaUJ1VixFQUFpQixJQUFJdFgsRUFBRSxNQUFNLFlBQVksQ0FBQyxDQUFDO0FBQ3BHO0FBQ0EsU0FBUzRXLEdBQWF2USxHQUFRbFEsR0FBUztBQUV0QyxNQURJQSxFQUFRLFdBQVcsR0FBRyxLQUN0QmtRLEVBQU8sV0FBVyxLQUFLQSxFQUFPLENBQUMsYUFBYXZFLE1BQWN1VSxHQUFXaFEsRUFBTyxDQUFDLEVBQUUsTUFBTSxZQUFZLENBQUMsRUFBRyxRQUFPO0FBQ2hILFFBQU1rUixJQUErQixvQkFBSSxJQUFJO0FBQUEsSUFDNUM7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNELENBQUM7QUFDRCxTQUFPbFIsRUFBTyxLQUFLLENBQUNyRyxNQUFNQSxhQUFhK0IsS0FBaUJ3VixFQUFhLElBQUl2WCxFQUFFLE1BQU0sWUFBWSxDQUFDLENBQUM7QUFDaEc7QUFDQSxTQUFTOFcsR0FBYXpRLEdBQVFsUSxHQUFTO0FBQ3RDLE1BQUlrUSxFQUFPLEtBQUssQ0FBQ3JHLE1BQU1BLGFBQWFvQyxFQUFRLEVBQUcsUUFBTztBQUN0RCxRQUFNb1YsSUFBK0Isb0JBQUksSUFBSTtBQUFBLElBQzVDO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0QsQ0FBQztBQUNELFNBQU9uUixFQUFPLEtBQUssQ0FBQ3JHLE1BQU1BLGFBQWErQixLQUFpQnlWLEVBQWEsSUFBSXhYLEVBQUUsTUFBTSxZQUFZLENBQUMsQ0FBQztBQUNoRztBQUNBLFNBQVMyVyxHQUFvQnRRLEdBQVE7QUFDcEMsUUFBTW9SLElBQWEsQ0FBQztBQUNwQixNQUFJamdCLElBQUk7QUFDUixTQUFPQSxJQUFJNk8sRUFBTyxVQUFRO0FBQ3pCLFVBQU1qUSxJQUFRaVEsRUFBTzdPLENBQUM7QUFDdEIsUUFBSXBCLGFBQWlCc00sR0FBaUI7QUFDckMsTUFBQWxMO0FBQ0E7QUFBQSxJQUNEO0FBQ0EsUUFBSSxFQUFFcEIsYUFBaUIyTCxHQUFnQixPQUFNLElBQUksWUFBWSw2QkFBNkI7QUFDMUYsVUFBTStKLElBQU8xVixFQUFNLE1BQU0sWUFBWSxHQUMvQm1KLElBQU8sQ0FBQztBQUNkLElBQUEvSDtBQUNBLFFBQUkyZixJQUFhO0FBQ2pCLFdBQU8zZixJQUFJNk8sRUFBTyxVQUFVOFEsSUFBYSxLQUFHO0FBQzNDLFlBQU1PLElBQVdyUixFQUFPN08sQ0FBQztBQUN6QixNQUFJa2dCLGFBQW9CeFUsS0FBd0J3VSxhQUFvQjNWLElBQWVvVixNQUMxRU8sYUFBb0J2VSxLQUF1QmdVLEtBQ2hEQSxJQUFhLEtBQUc1WCxFQUFLLEtBQUttWSxDQUFRLEdBQ3RDbGdCO0FBQUEsSUFDRDtBQUNBLElBQUFpZ0IsRUFBVyxLQUFLRSxHQUF3QjdMLEdBQU12TSxDQUFJLENBQUM7QUFBQSxFQUNwRDtBQUNBLFNBQU8sSUFBSStPLEdBQWtCbUosQ0FBVTtBQUN4QztBQUNBLElBQUlHLEtBQWUsQ0FBQ3ZSLEdBQVF3UixNQUFhO0FBQ3hDLE1BQUksQ0FBQ3hSLEtBQVVBLEVBQU8sV0FBVyxFQUFHLE9BQU0sSUFBSSxZQUFZLDRCQUE0QjtBQUN0RixNQUFJQSxFQUFPLFdBQVcsR0FBRztBQUN4QixVQUFNeVIsSUFBTUQsRUFBU3hSLEVBQU8sQ0FBQyxDQUFDO0FBQzlCLFFBQUl5UixFQUFLLFFBQU9BO0FBQUEsRUFDakI7QUFDQSxRQUFNM2hCLElBQVU0Z0IsR0FBZTFRLENBQU07QUFDckMsTUFBSTtBQUNILFdBQU82SCxHQUFxQi9YLENBQU87QUFBQSxFQUNwQyxRQUFZO0FBQ1gsVUFBTSxJQUFJLFlBQVksNEJBQTRCO0FBQUEsRUFDbkQ7QUFDRCxHQUNJNGhCLEtBQXFCLENBQUMxUixNQUFXdVIsR0FBYXZSLEdBQVEsQ0FBQyxNQUFNO0FBQ2hFLE1BQUksYUFBYTlELEdBQWE7QUFDN0IsUUFBSSxFQUFFLFVBQVUsRUFBRyxRQUFPLElBQUl4RSxFQUFlLEdBQUcsSUFBSTtBQUNwRCxVQUFNLElBQUksVUFBVSwyQ0FBMkM7QUFBQSxFQUNoRTtBQUNBLFNBQUksYUFBYXlFLEtBQXdCLElBQUl6RSxFQUFlLEVBQUUsT0FBTyxTQUFTLElBQzFFLGFBQWEwRSxLQUF1QixJQUFJMUUsRUFBZSxFQUFFLE9BQU8sRUFBRSxJQUFJLElBQ25FO0FBQ1IsQ0FBQyxHQUNHaWEsS0FBYyxDQUFDM1IsTUFBV3VSLEdBQWF2UixHQUFRLENBQUMsTUFBTTtBQUN6RCxNQUFJLGFBQWE5RCxHQUFhO0FBQzdCLFFBQUksRUFBRSxVQUFVLEVBQUcsUUFBTyxJQUFJeEUsRUFBZSxHQUFHLElBQUk7QUFDcEQsVUFBTSxJQUFJLFVBQVUsNkJBQTZCO0FBQUEsRUFDbEQ7QUFDQSxTQUFJLGFBQWEwRSxLQUF1QixJQUFJMUUsRUFBZSxFQUFFLE9BQU8sRUFBRSxJQUFJLElBQ25FO0FBQ1IsQ0FBQyxHQUNHa2EsS0FBYSxDQUFDNVIsTUFBV3VSLEdBQWF2UixHQUFRLENBQUMsTUFBTTtBQUN4RCxNQUFJLGFBQWE5RCxHQUFhO0FBQzdCLFFBQUksRUFBRSxVQUFVLEVBQUcsUUFBTyxJQUFJeEUsRUFBZSxHQUFHLEtBQUs7QUFDckQsVUFBTSxJQUFJLFVBQVUsNEJBQTRCO0FBQUEsRUFDakQ7QUFDQSxTQUFJLGFBQWEwRSxLQUF1QixJQUFJMUUsRUFBZSxFQUFFLE9BQU8sRUFBRSxJQUFJLElBQ25FO0FBQ1IsQ0FBQyxHQUNHbWEsSUFBYyxDQUFDN1IsTUFBV3VSLEdBQWF2UixHQUFRLENBQUMsTUFDL0MsYUFBYTlELElBQW9CLElBQUl4RSxFQUFlLEVBQUUsT0FBTyxRQUFRLElBQ2xFLElBQ1A7QUFDRCxTQUFTNFosR0FBd0I3TCxHQUFNcU0sR0FBVztBQUNqRCxRQUFNNVksSUFBTyxDQUFDO0FBQ2QsTUFBSXVPLElBQWEsQ0FBQyxHQUNkcUosSUFBYTtBQUNqQixhQUFXL2dCLEtBQVMraEIsRUFBVyxDQUFJL2hCLGFBQWlCOE0sS0FBd0I5TSxhQUFpQjJMLEtBQzVGb1YsS0FDQXJKLEVBQVcsS0FBSzFYLENBQUssS0FDWEEsYUFBaUIrTSxLQUMzQmdVLEtBQ0FySixFQUFXLEtBQUsxWCxDQUFLLEtBQ1hBLGFBQWlCMk0sTUFBY29VLE1BQWUsS0FDeEQ1WCxFQUFLLEtBQUt1TyxDQUFVLEdBQ3BCQSxJQUFhLENBQUMsS0FDRjFYLGFBQWlCc00sS0FBbUJvTCxFQUFXLFdBQVcsS0FBSUEsRUFBVyxLQUFLMVgsQ0FBSztBQUVoRyxVQURJMFgsRUFBVyxTQUFTLEtBQUd2TyxFQUFLLEtBQUt1TyxDQUFVLEdBQ3ZDaEMsR0FBTTtBQUFBLElBQ2IsS0FBSztBQUFhLGFBQU8sSUFBSTZDLEdBQWFvSixHQUFtQnhZLEVBQUssQ0FBQyxDQUFDLEdBQUdBLEVBQUssQ0FBQyxJQUFJd1ksR0FBbUJ4WSxFQUFLLENBQUMsQ0FBQyxJQUFJLElBQUl4QixFQUFlLEdBQUcsSUFBSSxDQUFDO0FBQUEsSUFDMUksS0FBSztBQUFlLGFBQU8sSUFBSTRRLEdBQWFvSixHQUFtQnhZLEVBQUssQ0FBQyxDQUFDLEdBQUd3WSxHQUFtQnhZLEVBQUssQ0FBQyxDQUFDLEdBQUd5WSxHQUFZelksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQzFILEtBQUs7QUFBYyxhQUFPLElBQUlvUCxHQUFhb0osR0FBbUJ4WSxFQUFLLENBQUMsQ0FBQyxHQUFHLElBQUl4QixFQUFlLEdBQUcsSUFBSSxDQUFDO0FBQUEsSUFDbkcsS0FBSztBQUFjLGFBQU8sSUFBSTRRLEdBQWEsSUFBSTVRLEVBQWUsR0FBRyxJQUFJLEdBQUdnYSxHQUFtQnhZLEVBQUssQ0FBQyxDQUFDLENBQUM7QUFBQSxJQUNuRyxLQUFLO0FBQWMsYUFBTyxJQUFJb1AsR0FBYSxJQUFJNVEsRUFBZSxHQUFHLElBQUksR0FBRyxJQUFJQSxFQUFlLEdBQUcsSUFBSSxHQUFHaWEsR0FBWXpZLEVBQUssQ0FBQyxDQUFDLENBQUM7QUFBQSxJQUN6SCxLQUFLO0FBQVUsYUFBTyxJQUFJNlAsR0FBVTZJLEdBQVcxWSxFQUFLLENBQUMsQ0FBQyxDQUFDO0FBQUEsSUFDdkQsS0FBSztBQUFZLGFBQU8sSUFBSTZQLEdBQVU4SSxFQUFZM1ksRUFBSyxDQUFDLENBQUMsR0FBRzJZLEVBQVkzWSxFQUFLLENBQUMsQ0FBQyxHQUFHMlksRUFBWTNZLEVBQUssQ0FBQyxDQUFDLEdBQUcwWSxHQUFXMVksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQzNILEtBQUs7QUFBVyxhQUFPLElBQUk2UCxHQUFVLEdBQUcsR0FBRyxHQUFHNkksR0FBVzFZLEVBQUssQ0FBQyxDQUFDLENBQUM7QUFBQSxJQUNqRSxLQUFLO0FBQVcsYUFBTyxJQUFJNlAsR0FBVSxHQUFHLEdBQUcsR0FBRzZJLEdBQVcxWSxFQUFLLENBQUMsQ0FBQyxDQUFDO0FBQUEsSUFDakUsS0FBSztBQUFXLGFBQU8sSUFBSTZQLEdBQVUsR0FBRyxHQUFHLEdBQUc2SSxHQUFXMVksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQ2pFLEtBQUs7QUFBUyxhQUFPLElBQUlvUSxHQUFTdUksRUFBWTNZLEVBQUssQ0FBQyxDQUFDLEdBQUdBLEVBQUssQ0FBQyxJQUFJMlksRUFBWTNZLEVBQUssQ0FBQyxDQUFDLElBQUkyWSxFQUFZM1ksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQzdHLEtBQUs7QUFBVyxhQUFPLElBQUlvUSxHQUFTdUksRUFBWTNZLEVBQUssQ0FBQyxDQUFDLEdBQUcyWSxFQUFZM1ksRUFBSyxDQUFDLENBQUMsR0FBRzJZLEVBQVkzWSxFQUFLLENBQUMsQ0FBQyxDQUFDO0FBQUEsSUFDcEcsS0FBSztBQUFVLGFBQU8sSUFBSW9RLEdBQVN1SSxFQUFZM1ksRUFBSyxDQUFDLENBQUMsR0FBRyxDQUFDO0FBQUEsSUFDMUQsS0FBSztBQUFVLGFBQU8sSUFBSW9RLEdBQVMsR0FBR3VJLEVBQVkzWSxFQUFLLENBQUMsQ0FBQyxDQUFDO0FBQUEsSUFDMUQsS0FBSztBQUFVLGFBQU8sSUFBSW9RLEdBQVMsR0FBRyxHQUFHdUksRUFBWTNZLEVBQUssQ0FBQyxDQUFDLENBQUM7QUFBQSxJQUM3RCxLQUFLO0FBQVEsYUFBTyxJQUFJc1EsR0FBUW9JLEdBQVcxWSxFQUFLLENBQUMsQ0FBQyxHQUFHQSxFQUFLLENBQUMsSUFBSTBZLEdBQVcxWSxFQUFLLENBQUMsQ0FBQyxJQUFJLElBQUl4QixFQUFlLEdBQUcsS0FBSyxDQUFDO0FBQUEsSUFDakgsS0FBSztBQUFTLGFBQU8sSUFBSW9TLEdBQVM4SCxHQUFXMVksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQ3JELEtBQUs7QUFBUyxhQUFPLElBQUk4USxHQUFTNEgsR0FBVzFZLEVBQUssQ0FBQyxDQUFDLENBQUM7QUFBQSxJQUNyRCxLQUFLO0FBQWUsYUFBTyxJQUFJZ1IsR0FBZWhSLEVBQUssQ0FBQyxLQUFLQSxFQUFLLENBQUMsRUFBRSxDQUFDLGFBQWF1QyxNQUFjdkMsRUFBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLE1BQU0sWUFBWSxNQUFNLFNBQVMsSUFBSWpKLEVBQWdCLE1BQU0sSUFBSTBoQixHQUFZelksRUFBSyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQzNMLEtBQUssVUFBVTtBQUNkLFlBQU02WSxJQUFPN1ksRUFBSyxJQUFJLENBQUNlLE1BQVE7QUFDOUIsWUFBSUEsRUFBSSxXQUFXLEtBQUssRUFBRUEsRUFBSSxDQUFDLGFBQWFpQyxHQUFjLE9BQU0sSUFBSSxZQUFZLHlCQUF5QjtBQUN6RyxlQUFPakMsRUFBSSxDQUFDLEVBQUU7QUFBQSxNQUNmLENBQUM7QUFDRCxhQUFPLElBQUl1USxHQUFtQixJQUFJLFVBQVU7QUFBQSxRQUMzQ3VILEVBQUssQ0FBQztBQUFBLFFBQ05BLEVBQUssQ0FBQztBQUFBLFFBQ05BLEVBQUssQ0FBQztBQUFBLFFBQ05BLEVBQUssQ0FBQztBQUFBLFFBQ05BLEVBQUssQ0FBQztBQUFBLFFBQ05BLEVBQUssQ0FBQztBQUFBLE1BQ1AsQ0FBQyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBQ0EsS0FBSyxZQUFZO0FBQ2hCLFlBQU1BLElBQU83WSxFQUFLLElBQUksQ0FBQ2UsTUFBUTtBQUM5QixZQUFJQSxFQUFJLFdBQVcsS0FBSyxFQUFFQSxFQUFJLENBQUMsYUFBYWlDLEdBQWMsT0FBTSxJQUFJLFlBQVkseUJBQXlCO0FBQ3pHLGVBQU9qQyxFQUFJLENBQUMsRUFBRTtBQUFBLE1BQ2YsQ0FBQztBQUNELGFBQU8sSUFBSXVRLEdBQW1CLElBQUksVUFBVXVILENBQUksQ0FBQztBQUFBLElBQ2xEO0FBQUEsSUFDQTtBQUFTLFlBQU0sSUFBSSxZQUFZLCtCQUErQnRNLENBQUksRUFBRTtBQUFBLEVBQ3JFO0FBQ0Q7QUFDQSxJQUFJdU0sS0FBK0Isb0JBQUksSUFBSTtBQUFBLEVBQzFDO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNELENBQUM7QUFDRCxTQUFTeEIsR0FBZ0J4USxHQUFRbFEsR0FBUztBQUN6QyxNQUFJQSxFQUFRLFdBQVcsR0FBRyxHQUFHO0FBQzVCLFVBQU1taUIsSUFBTW5pQixFQUFRLE1BQU0sQ0FBQztBQUMzQixRQUFJa2MsSUFBSSxHQUFHekwsSUFBSSxHQUFHOUcsSUFBSSxHQUFHRCxJQUFJO0FBQzdCLFFBQUl5WSxFQUFJLFdBQVcsS0FBS0EsRUFBSSxXQUFXO0FBQ3RDLE1BQUFqRyxJQUFJLFNBQVNpRyxFQUFJLENBQUMsSUFBSUEsRUFBSSxDQUFDLEdBQUcsRUFBRSxHQUNoQzFSLElBQUksU0FBUzBSLEVBQUksQ0FBQyxJQUFJQSxFQUFJLENBQUMsR0FBRyxFQUFFLEdBQ2hDeFksSUFBSSxTQUFTd1ksRUFBSSxDQUFDLElBQUlBLEVBQUksQ0FBQyxHQUFHLEVBQUUsR0FDNUJBLEVBQUksV0FBVyxNQUFHelksSUFBSSxTQUFTeVksRUFBSSxDQUFDLElBQUlBLEVBQUksQ0FBQyxHQUFHLEVBQUUsSUFBSTtBQUFBLGFBQ2hEQSxFQUFJLFdBQVcsS0FBS0EsRUFBSSxXQUFXO0FBQzdDLE1BQUFqRyxJQUFJLFNBQVNpRyxFQUFJLE1BQU0sR0FBRyxDQUFDLEdBQUcsRUFBRSxHQUNoQzFSLElBQUksU0FBUzBSLEVBQUksTUFBTSxHQUFHLENBQUMsR0FBRyxFQUFFLEdBQ2hDeFksSUFBSSxTQUFTd1ksRUFBSSxNQUFNLEdBQUcsQ0FBQyxHQUFHLEVBQUUsR0FDNUJBLEVBQUksV0FBVyxNQUFHelksSUFBSSxTQUFTeVksRUFBSSxNQUFNLEdBQUcsQ0FBQyxHQUFHLEVBQUUsSUFBSTtBQUFBLFFBQ3BELE9BQU0sSUFBSSxhQUFhLHFCQUFxQixhQUFhO0FBQ2hFLFdBQU8sSUFBSW5HLEdBQU8sSUFBSXBVLEVBQWVzVSxHQUFHLFFBQVEsR0FBRyxJQUFJdFUsRUFBZTZJLEdBQUcsUUFBUSxHQUFHLElBQUk3SSxFQUFlK0IsR0FBRyxRQUFRLEdBQUdELENBQUM7QUFBQSxFQUN2SDtBQUNBLE1BQUl3RyxFQUFPLFdBQVcsS0FBS0EsRUFBTyxDQUFDLGFBQWF2RSxJQUFZO0FBQzNELFVBQU1nSyxJQUFPekYsRUFBTyxDQUFDLEVBQUUsTUFBTSxZQUFZO0FBQ3pDLFFBQUlnUSxHQUFXdkssQ0FBSSxHQUFHO0FBQ3JCLFlBQU15TSxJQUFNbEMsR0FBV3ZLLENBQUksR0FDckJ3RyxJQUFRaUcsRUFBSSxDQUFDLE1BQU0sU0FBU0EsRUFBSSxDQUFDLElBQUk7QUFDM0MsYUFBTyxJQUFJcEcsR0FBTyxJQUFJcFUsRUFBZXdhLEVBQUksQ0FBQyxHQUFHLFFBQVEsR0FBRyxJQUFJeGEsRUFBZXdhLEVBQUksQ0FBQyxHQUFHLFFBQVEsR0FBRyxJQUFJeGEsRUFBZXdhLEVBQUksQ0FBQyxHQUFHLFFBQVEsR0FBR2pHLENBQUs7QUFBQSxJQUMxSTtBQUNBLFFBQUkrRixHQUFhLElBQUl2TSxDQUFJLEVBQUcsUUFBTyxJQUFJeFYsRUFBZ0J3VixDQUFJO0FBQUEsRUFDNUQ7QUFDQSxNQUFJekYsRUFBTyxDQUFDLGFBQWF0RSxHQUFlO0FBQ3ZDLFVBQU0rSixJQUFPekYsRUFBTyxDQUFDLEVBQUUsTUFBTSxZQUFZO0FBQ3pDLFFBQUk4USxJQUFhLEdBQ2JxQixJQUFJO0FBQ1IsV0FBT0EsSUFBSW5TLEVBQU8sVUFBVThRLElBQWEsS0FBRztBQUMzQyxZQUFNblgsSUFBSXFHLEVBQU9tUyxDQUFDO0FBQ2xCLE1BQUl4WSxhQUFha0QsS0FBd0JsRCxhQUFhK0IsSUFBZW9WLE1BQzVEblgsYUFBYW1ELEtBQXVCZ1UsS0FDN0NxQjtBQUFBLElBQ0Q7QUFDQSxRQUFJckIsSUFBYSxFQUFHLE9BQU0sSUFBSSxhQUFhLHlCQUF5QixhQUFhO0FBQ2pGLGFBQVM1YixJQUFJaWQsR0FBR2pkLElBQUk4SyxFQUFPLFFBQVE5SyxJQUFLLEtBQUksRUFBRThLLEVBQU85SyxDQUFDLGFBQWFtSCxHQUFrQixPQUFNLElBQUksYUFBYSxxQ0FBcUMsYUFBYTtBQUM5SixVQUFNbkQsSUFBTzhHLEVBQU8sTUFBTSxHQUFHbVMsSUFBSSxDQUFDLEVBQUUsT0FBTyxDQUFDeFksTUFBTSxFQUFFQSxhQUFhMEMsS0FBbUIxQyxhQUFhK0MsTUFBYy9DLGFBQWFzQyxLQUFjdEMsRUFBRSxVQUFVLElBQUksR0FDcEp5WSxJQUFXLENBQUN6WSxNQUFNO0FBQ3ZCLFVBQUksQ0FBQ0EsRUFBRyxPQUFNLElBQUksYUFBYSwwQkFBMEIsYUFBYTtBQUN0RSxVQUFJQSxhQUFhdUMsRUFBYSxRQUFPLElBQUl4RSxFQUFlaUMsRUFBRSxPQUFPLFFBQVE7QUFDekUsVUFBSUEsYUFBYXdDLEdBQWlCLFFBQU8sSUFBSXpFLEVBQWVpQyxFQUFFLE9BQU8sU0FBUztBQUM5RSxVQUFJQSxhQUFheUMsR0FBZ0IsUUFBTyxJQUFJMUUsRUFBZWlDLEVBQUUsT0FBT0EsRUFBRSxJQUFJO0FBQzFFLFVBQUlBLGFBQWE4QixHQUFZLFFBQU8sSUFBSXhMLEVBQWdCMEosRUFBRSxLQUFLO0FBQy9ELFlBQU0sSUFBSSxhQUFhLDBCQUEwQixhQUFhO0FBQUEsSUFDL0QsR0FDTTBZLElBQWUsQ0FBQzFZLEdBQUcyWSxNQUFlO0FBQ3ZDLFVBQUksQ0FBQzNZLEdBQUc7QUFDUCxZQUFJMlksTUFBZSxPQUFRLFFBQU9BO0FBQ2xDLGNBQU0sSUFBSSxhQUFhLG9CQUFvQixhQUFhO0FBQUEsTUFDekQ7QUFDQSxhQUFJM1ksYUFBYXVDLElBQW9CdkMsRUFBRSxRQUNoQ3lZLEVBQVN6WSxDQUFDO0FBQUEsSUFDbEIsR0FDTTRZLElBQWMsQ0FBQzVZLE1BQU07QUFDMUIsVUFBSSxDQUFDQSxFQUFHLE9BQU0sSUFBSSxhQUFhLGVBQWUsYUFBYTtBQUMzRCxhQUFJQSxhQUFhdUMsSUFBb0J2QyxFQUFFLFFBQ2hDeVksRUFBU3pZLENBQUM7QUFBQSxJQUNsQixHQUNNNlksSUFBYyxDQUFDN1ksTUFBTTtBQUMxQixVQUFJLENBQUNBLEVBQUcsT0FBTSxJQUFJLGFBQWEsZUFBZSxhQUFhO0FBQzNELFVBQUlBLGFBQWF1QyxFQUFhLFFBQU8sSUFBSXhFLEVBQWVpQyxFQUFFLE9BQU8sS0FBSztBQUN0RSxZQUFNcVMsSUFBSW9HLEVBQVN6WSxDQUFDO0FBQ3BCLFVBQUksRUFBRXFTLGFBQWE1WSxHQUFrQixPQUFNLElBQUksYUFBYSxlQUFlLGFBQWE7QUFDeEYsYUFBTzRZO0FBQUEsSUFDUjtBQUNBLFlBQVF2RyxHQUFNO0FBQUEsTUFDYixLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQVEsZUFBTyxJQUFJcUcsR0FBT3NHLEVBQVNsWixFQUFLLENBQUMsQ0FBQyxHQUFHa1osRUFBU2xaLEVBQUssQ0FBQyxDQUFDLEdBQUdrWixFQUFTbFosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUNoSCxLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQVEsZUFBTyxJQUFJaVQsR0FBT29HLEVBQVlyWixFQUFLLENBQUMsQ0FBQyxHQUFHbVosRUFBYW5aLEVBQUssQ0FBQyxDQUFDLEdBQUdtWixFQUFhblosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUMzSCxLQUFLO0FBQU8sZUFBTyxJQUFJc1QsR0FBT2dHLEVBQVl0WixFQUFLLENBQUMsQ0FBQyxHQUFHbVosRUFBYW5aLEVBQUssQ0FBQyxDQUFDLEdBQUdtWixFQUFhblosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUMxSCxLQUFLO0FBQU8sZUFBTyxJQUFJeVQsR0FBTzBGLEVBQWFuWixFQUFLLENBQUMsQ0FBQyxHQUFHa1osRUFBU2xaLEVBQUssQ0FBQyxDQUFDLEdBQUdrWixFQUFTbFosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUNuSCxLQUFLO0FBQU8sZUFBTyxJQUFJMlQsR0FBT3dGLEVBQWFuWixFQUFLLENBQUMsQ0FBQyxHQUFHbVosRUFBYW5aLEVBQUssQ0FBQyxDQUFDLEdBQUdxWixFQUFZclosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUMxSCxLQUFLO0FBQVMsZUFBTyxJQUFJNlQsR0FBU3NGLEVBQWFuWixFQUFLLENBQUMsQ0FBQyxHQUFHa1osRUFBU2xaLEVBQUssQ0FBQyxDQUFDLEdBQUdrWixFQUFTbFosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUN2SCxLQUFLO0FBQVMsZUFBTyxJQUFJK1QsR0FBU29GLEVBQWFuWixFQUFLLENBQUMsQ0FBQyxHQUFHbVosRUFBYW5aLEVBQUssQ0FBQyxDQUFDLEdBQUdxWixFQUFZclosRUFBSyxDQUFDLENBQUMsR0FBR21aLEVBQWFuWixFQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7QUFBQSxNQUM5SCxLQUFLLFNBQVM7QUFDYixjQUFNbVUsSUFBYW5VLEVBQUssQ0FBQyxHQUNuQm9VLElBQVdwVSxFQUFLLE1BQU0sR0FBRyxDQUFDLEVBQUUsSUFBSWtaLENBQVEsR0FDeENuRyxJQUFRb0csRUFBYW5aLEVBQUssQ0FBQyxHQUFHLENBQUM7QUFDckMsZUFBTyxJQUFJaVUsR0FBUyxJQUFJbGQsRUFBZ0JvZCxFQUFXLEtBQUssR0FBR0MsR0FBVXJCLENBQUs7QUFBQSxNQUMzRTtBQUFBLElBQ0Q7QUFBQSxFQUNEO0FBQ0EsUUFBTSxJQUFJLGFBQWEsdUJBQXVCLGFBQWE7QUFDNUQ7QUFDQSxTQUFTbUUsR0FBbUJwUSxHQUFRO0FBQ25DLFFBQU15UyxJQUFXLENBQUM7QUFDbEIsTUFBSUMsSUFBYSxJQUNidmhCLElBQUk7QUFDUixTQUFPQSxJQUFJNk8sRUFBTyxVQUFRO0FBQ3pCLFVBQU1qUSxJQUFRaVEsRUFBTzdPLENBQUM7QUFDdEIsUUFBSXBCLGFBQWlCMkwsS0FBaUIzTCxFQUFNLE1BQU0sWUFBWSxNQUFNLE9BQU87QUFDMUUsTUFBSTJpQixNQUFlLE9BQ2xCRCxFQUFTLEtBQUtDLENBQVUsR0FDeEJBLElBQWEsS0FFZHZoQjtBQUNBLFlBQU13aEIsSUFBVSxDQUFDO0FBQ2pCLFVBQUk3QixJQUFhO0FBQ2pCLGFBQU8zZixJQUFJNk8sRUFBTyxVQUFVOFEsSUFBYSxLQUFHO0FBQzNDLGNBQU1uWCxJQUFJcUcsRUFBTzdPLENBQUM7QUFDbEIsUUFBSXdJLGFBQWFrRCxLQUF3QmxELGFBQWErQixJQUFlb1YsTUFDNURuWCxhQUFhbUQsS0FBdUJnVSxLQUN6Q0EsSUFBYSxLQUFHNkIsRUFBUSxLQUFLaFosQ0FBQyxHQUNsQ3hJO0FBQUEsTUFDRDtBQUNBLFlBQU15aEIsSUFBZUQsRUFBUSxPQUFPLENBQUNoWixNQUFNLEVBQUVBLGFBQWEwQyxLQUFtQjFDLGFBQWErQyxHQUFXLEVBQUUsQ0FBQztBQUN4RyxVQUFJLEVBQUVrVyxhQUF3Qm5YLE9BQWUsQ0FBQ21YLEVBQWEsTUFBTSxXQUFXLElBQUksRUFBRyxPQUFNLElBQUksWUFBWSxxREFBcUQ7QUFDOUosVUFBSXBpQixJQUFXO0FBQ2YsWUFBTXFpQixJQUFhRixFQUFRLFVBQVUsQ0FBQ2haLE1BQU1BLGFBQWErQyxFQUFVO0FBQ25FLE1BQUltVyxNQUFlLE9BQUlyaUIsSUFBVzRmLEdBQW1CdUMsRUFBUSxNQUFNRSxJQUFhLENBQUMsQ0FBQyxJQUNsRkosRUFBUyxLQUFLLElBQUlwaUIsR0FBMEJ1aUIsRUFBYSxPQUFPcGlCLENBQVEsQ0FBQztBQUFBLElBQzFFO0FBQ0MsTUFBSVQsYUFBaUJzTSxJQUFpQnFXLEtBQWMsTUFDM0MzaUIsYUFBaUJrTSxLQUNqQmxNLGFBQWlCMEwsS0FEWWlYLEtBQWMzaUIsRUFBTSxRQUVqREEsYUFBaUIyTCxJQUFlZ1gsS0FBYyxHQUFHM2lCLEVBQU0sS0FBSyxNQUM1REEsYUFBaUJtTSxJQUFhd1csS0FBYyxHQUFHM2lCLEVBQU0sS0FBSyxLQUMxREEsYUFBaUJvTSxLQUFpQnVXLEtBQWMsR0FBRzNpQixFQUFNLEtBQUssTUFDOURBLGFBQWlCcU0sS0FBZ0JzVyxLQUFjLEdBQUczaUIsRUFBTSxLQUFLLEdBQUdBLEVBQU0sSUFBSSxLQUMxRUEsYUFBaUIyTSxLQUFZZ1csS0FBYyxNQUMzQzNpQixhQUFpQjhNLElBQXNCNlYsS0FBYyxNQUNyRDNpQixhQUFpQitNLE1BQXVCNFYsS0FBYyxNQUMvRHZoQjtBQUFBLEVBRUY7QUFDQSxTQUFJdWhCLE1BQWUsTUFBSUQsRUFBUyxLQUFLQyxDQUFVLEdBQ3hDLElBQUlqaUIsR0FBaUJnaUIsQ0FBUTtBQUNyQztBQUNBLElBQUlLLEtBQVFuYyxJQUNSb2MsS0FBZSxDQUFDO0FBQ3BCLFdBQVd4ZSxLQUFRdWUsR0FBTyxDQUFBQyxHQUFheGUsQ0FBSSxJQUFJLENBQUNuRSxNQUFRLElBQUlzSCxFQUFldEgsR0FBS21FLENBQUk7QUFDcEYsSUFBSSxPQUFPLFNBQVcsS0FBYTtBQUNsQyxRQUFNZ00sSUFBSSxRQUNKaE8sSUFBVTtBQUFBLElBQ2YsZUFBZTNDO0FBQUEsSUFDZixpQkFBQUs7QUFBQSxJQUNBLDJCQUFBSTtBQUFBLElBQ0Esa0JBQUFJO0FBQUEsSUFDQSxlQUFBYztBQUFBLElBQ0EsaUJBQUE2QjtBQUFBLElBQ0EsY0FBY3NFO0FBQUEsSUFDZCxjQUFBb0I7QUFBQSxJQUNBLFlBQUFnQjtBQUFBLElBQ0EsZ0JBQUFNO0FBQUEsSUFDQSxlQUFBTTtBQUFBLElBQ0EsZUFBQVI7QUFBQSxJQUNBLFlBQUFVO0FBQUEsSUFDQSxZQUFBRTtBQUFBLElBQ0EsY0FBQUU7QUFBQSxJQUNBLGlCQUFBdkM7QUFBQSxJQUNBLG1CQUFBd1A7QUFBQSxJQUNBLHVCQUFBSDtBQUFBLElBQ0EsY0FBQVE7QUFBQSxJQUNBLFdBQUFTO0FBQUEsSUFDQSxVQUFBTztBQUFBLElBQ0EsU0FBQUU7QUFBQSxJQUNBLFVBQUFNO0FBQUEsSUFDQSxVQUFBRTtBQUFBLElBQ0EsZ0JBQUFFO0FBQUEsSUFDQSxvQkFBQU07QUFBQSxJQUNBLGVBQUFPO0FBQUEsSUFDQSxRQUFBZTtBQUFBLElBQ0EsUUFBQUs7QUFBQSxJQUNBLFFBQUFLO0FBQUEsSUFDQSxRQUFBRztBQUFBLElBQ0EsUUFBQUU7QUFBQSxJQUNBLFVBQUFFO0FBQUEsSUFDQSxVQUFBRTtBQUFBLElBQ0EsVUFBQUU7QUFBQSxJQUNBLDBCQUFBNkI7QUFBQSxJQUNBLGtCQUFBUztBQUFBLEVBQ0QsR0FDTXVELElBQWlDLENBQUNDLE1BQVU7QUFDakQsUUFBS0E7QUFDTCxpQkFBV3hkLEtBQU8sT0FBTyxvQkFBb0J3ZCxDQUFLLEdBQUc7QUFDcEQsWUFBSXhkLE1BQVEsY0FBZTtBQUMzQixjQUFNeWQsSUFBTyxPQUFPLHlCQUF5QkQsR0FBT3hkLENBQUc7QUFDdkQsUUFBSXlkLE1BQ0hBLEVBQUssYUFBYSxJQUNsQixPQUFPLGVBQWVELEdBQU94ZCxHQUFLeWQsQ0FBSTtBQUFBLE1BRXhDO0FBQUEsRUFDRCxHQUNNQyxJQUE4QixDQUFDQyxNQUFRO0FBQzVDLFFBQUtBO0FBQ0wsaUJBQVczZCxLQUFPLE9BQU8sb0JBQW9CMmQsQ0FBRyxHQUFHO0FBQ2xELFlBQUkzZCxNQUFRLGVBQWVBLE1BQVEsVUFBVUEsTUFBUSxTQUFVO0FBQy9ELGNBQU15ZCxJQUFPLE9BQU8seUJBQXlCRSxHQUFLM2QsQ0FBRztBQUNyRCxRQUFJeWQsTUFDSEEsRUFBSyxhQUFhLElBQ2xCLE9BQU8sZUFBZUUsR0FBSzNkLEdBQUt5ZCxDQUFJO0FBQUEsTUFFdEM7QUFBQSxFQUNELEdBQ01HLElBQWtCO0FBQUEsSUFDdkIsZUFBZTtBQUFBLElBQ2YsMEJBQTBCO0FBQUEsSUFDMUIsa0JBQWtCO0FBQUEsSUFDbEIsaUJBQWlCO0FBQUEsSUFDakIsY0FBYztBQUFBLElBQ2QsV0FBVztBQUFBLElBQ1gsVUFBVTtBQUFBLElBQ1Ysb0JBQW9CO0FBQUEsSUFDcEIsZUFBZTtBQUFBLElBQ2YsZUFBZTtBQUFBLElBQ2YsY0FBYztBQUFBLElBQ2QsdUJBQXVCO0FBQUEsSUFDdkIsMkJBQTJCO0FBQUEsSUFDM0IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLEVBQ1gsR0FDTUMsSUFBZ0MsQ0FBQ0YsTUFBUTtBQUM5QyxVQUFNRyxJQUFTLE9BQU8sZUFBZUgsQ0FBRztBQUN4QyxRQUFJLEdBQUNHLEtBQVVBLE1BQVcsU0FBUyxhQUFhQSxNQUFXLE9BQU8sWUFDbEU7QUFBQSxNQUFBRCxFQUE4QkMsQ0FBTTtBQUNwQyxpQkFBVzlkLEtBQU8sT0FBTyxvQkFBb0I4ZCxDQUFNO0FBQ2xELFlBQUksRUFBQTlkLE1BQVEsZUFBZUEsTUFBUSxVQUFVQSxNQUFRLGFBQ2pELENBQUMsT0FBTyxVQUFVLGVBQWUsS0FBSzJkLEdBQUszZCxDQUFHLEdBQUc7QUFDcEQsZ0JBQU15ZCxJQUFPLE9BQU8seUJBQXlCSyxHQUFROWQsQ0FBRztBQUN4RCxVQUFJeWQsS0FBTSxPQUFPLGVBQWVFLEdBQUszZCxHQUFLeWQsQ0FBSTtBQUFBLFFBQy9DO0FBQUE7QUFBQSxFQUVGO0FBQ0EsYUFBVyxDQUFDek4sR0FBTTJOLENBQUcsS0FBSyxPQUFPLFFBQVE3Z0IsQ0FBTyxHQUFHO0FBQ2xELFFBQUk7QUFDSCxhQUFPLGVBQWVnTyxHQUFHa0YsR0FBTTtBQUFBLFFBQzlCLE9BQU8yTjtBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsY0FBYztBQUFBLFFBQ2QsWUFBWTtBQUFBLE1BQ2IsQ0FBQztBQUFBLElBQ0YsUUFBWTtBQUNYLE1BQUE3UyxFQUFFa0YsQ0FBSSxJQUFJMk47QUFBQSxJQUNYO0FBS0EsUUFKSUEsS0FBT0EsRUFBSSxTQUFTM04sS0FBTSxPQUFPLGVBQWUyTixHQUFLLFFBQVE7QUFBQSxNQUNoRSxPQUFPM047QUFBQSxNQUNQLGNBQWM7QUFBQSxJQUNmLENBQUMsR0FDRzJOLEdBQUs7QUFDUixZQUFNSSxJQUFNSCxFQUFnQjVOLENBQUk7QUFDaEMsTUFBSStOLE1BQVEsVUFBUSxPQUFPLGVBQWVKLEdBQUssVUFBVTtBQUFBLFFBQ3hELE9BQU9JO0FBQUEsUUFDUCxjQUFjO0FBQUEsTUFDZixDQUFDLEdBQ0RGLEVBQThCRixDQUFHLEdBQ2pDRCxFQUE0QkMsQ0FBRyxHQUMzQkEsRUFBSSxjQUNQLE9BQU8sZUFBZUEsRUFBSSxXQUFXLE9BQU8sYUFBYTtBQUFBLFFBQ3hELE9BQU8zTjtBQUFBLFFBQ1AsY0FBYztBQUFBLFFBQ2QsVUFBVTtBQUFBLFFBQ1YsWUFBWTtBQUFBLE1BQ2IsQ0FBQyxHQUNEdU4sRUFBK0JJLEVBQUksU0FBUztBQUFBLElBRTlDO0FBQUEsRUFDRDtBQUNBLE1BQUksQ0FBQzdTLEVBQUUsSUFBSyxDQUFBQSxFQUFFLE1BQU0sQ0FBQztBQUFBLE9BQ2hCO0FBQ0osUUFBSWtULElBQWE7QUFDakIsUUFBSTtBQUNILE1BQUFsVCxFQUFFLElBQUksU0FBUyxHQUNYQSxFQUFFLElBQUksV0FBVyxJQUFHa1QsSUFBYSxLQUNoQyxPQUFPbFQsRUFBRSxJQUFJO0FBQUEsSUFDbkIsUUFBWTtBQUNYLE1BQUFrVCxJQUFhO0FBQUEsSUFDZDtBQUNBLFFBQUksQ0FBQ0EsR0FBWTtBQUNoQixZQUFNQyxJQUFjblQsRUFBRSxLQUNoQm9ULElBQVMsT0FBTyxPQUFPLE9BQU8sU0FBUztBQUM3QyxpQkFBV2xlLEtBQU8sT0FBTyxvQkFBb0JpZSxDQUFXLEdBQUc7QUFDMUQsY0FBTVIsSUFBTyxPQUFPLHlCQUF5QlEsR0FBYWplLENBQUc7QUFDN0QsZUFBTyxlQUFla2UsR0FBUWxlLEdBQUt5ZCxDQUFJO0FBQUEsTUFDeEM7QUFDQSxpQkFBV1UsS0FBTyxPQUFPLHNCQUFzQkYsQ0FBVyxHQUFHO0FBQzVELGNBQU1SLElBQU8sT0FBTyx5QkFBeUJRLEdBQWFFLENBQUc7QUFDN0QsZUFBTyxlQUFlRCxHQUFRQyxHQUFLVixDQUFJO0FBQUEsTUFDeEM7QUFDQSxNQUFBM1MsRUFBRSxNQUFNb1Q7QUFBQSxJQUNUO0FBQUEsRUFDRDtBQUNBLGFBQVdsTyxLQUFRLE9BQU8sS0FBS3NOLEVBQVksRUFBRyxDQUFLeFMsRUFBRSxJQUFJa0YsQ0FBSSxNQUFHbEYsRUFBRSxJQUFJa0YsQ0FBSSxJQUFJc04sR0FBYXROLENBQUk7QUFDL0YsRUFBSyxRQUFRLFVBQVUscUJBQWtCLFFBQVEsVUFBVSxtQkFBbUIsV0FBNEI7QUFDekcsUUFBSSxFQUFFLGdCQUFnQixTQUFVLE9BQU0sSUFBSSxVQUFVLG1DQUFtQztBQUN2RixXQUFPLElBQUl1SixHQUF5QixNQUFNLE9BQU8saUJBQWlCLElBQUksR0FBbUIsdUJBQU8sSUFBSSxxQ0FBcUMsQ0FBQztBQUFBLEVBQzNJO0FBQ0EsUUFBTTZFLElBQXlCLENBQUNaLEdBQU9hLE1BQWU7QUFDckQsSUFBSWIsS0FBTyxPQUFPLGVBQWVBLEdBQU8scUJBQXFCLE9BQU8seUJBQXlCLEVBQUUsSUFBSSxvQkFBb0I7QUFDdEgsWUFBTWMsSUFBTztBQUNiLFVBQUksQ0FBQ0QsRUFBV0MsQ0FBSSxFQUFHLE9BQU0sSUFBSSxVQUFVLHdDQUF3QztBQUNuRixVQUFJQyxJQUFNRCxFQUFLO0FBQ2YsYUFBS0MsTUFDSkEsSUFBTSxJQUFJdkUsR0FBaUJzRSxFQUFLLE9BQXVCLHVCQUFPLElBQUkscUNBQXFDLENBQUMsR0FDeEdBLEVBQUssc0JBQXNCQyxJQUVyQkE7QUFBQSxJQUNSLEVBQUUsR0FBRyxtQkFBbUIsQ0FBQztBQUFBLEVBQzFCLEdBQ01DLElBQWdCLENBQUNoQixHQUFPYSxNQUFlO0FBQzVDLElBQUliLEtBQU8sT0FBTyxlQUFlQSxHQUFPLFlBQVksT0FBTyx5QkFBeUIsRUFBRSxJQUFJLFdBQVc7QUFDcEcsWUFBTWMsSUFBTztBQUNiLFVBQUksQ0FBQ0QsRUFBV0MsQ0FBSSxFQUFHLE9BQU0sSUFBSSxVQUFVLHdDQUF3QztBQUNuRixVQUFJQyxJQUFNRCxFQUFLO0FBQ2YsYUFBS0MsTUFDSkEsSUFBTSxJQUFJdkUsR0FBaUJzRSxFQUFLLE9BQXVCLHVCQUFPLElBQUkscUNBQXFDLENBQUMsR0FDeEdBLEVBQUssYUFBYUMsSUFFWkE7QUFBQSxJQUNSLEVBQUUsR0FBRyxVQUFVLENBQUM7QUFBQSxFQUNqQjtBQUNBLEVBQUksT0FBTyxjQUFnQixRQUMxQkgsRUFBdUIsWUFBWSxXQUFXLENBQUNLLE1BQVFBLGFBQWUsV0FBVyxHQUNqRkQsRUFBYyxZQUFZLFdBQVcsQ0FBQ0MsTUFBUUEsYUFBZSxXQUFXLElBRXJFLE9BQU8sYUFBZSxRQUN6QkwsRUFBdUIsV0FBVyxXQUFXLENBQUNLLE1BQVFBLGFBQWUsVUFBVSxHQUMvRUQsRUFBYyxXQUFXLFdBQVcsQ0FBQ0MsTUFBUUEsYUFBZSxVQUFVLElBRW5FLE9BQU8sZ0JBQWtCLFFBQzVCTCxFQUF1QixjQUFjLFdBQVcsQ0FBQ0ssTUFBUUEsYUFBZSxhQUFhLEdBQ3JGRCxFQUFjLGNBQWMsV0FBVyxDQUFDQyxNQUFRQSxhQUFlLGFBQWEsSUFFekUsT0FBTyxlQUFpQixPQUFhLE9BQU8sZUFBZSxhQUFhLFdBQVcsWUFBWSxPQUFPLHlCQUF5QixFQUFFLElBQUksV0FBVztBQUNuSixRQUFJLEVBQUUsZ0JBQWdCLGNBQWUsT0FBTSxJQUFJLFVBQVUsdUNBQXVDO0FBQ2hHLFFBQUlGLElBQU0sS0FBSztBQUNmLFdBQUtBLE1BQ0pBLElBQU0sSUFBSXZFLEdBQWlCLEtBQUssT0FBdUIsdUJBQU8sSUFBSSxxQ0FBcUMsQ0FBQyxHQUN4RyxLQUFLLGFBQWF1RSxJQUVaQTtBQUFBLEVBQ1IsRUFBRSxHQUFHLFVBQVUsQ0FBQztBQUNoQixRQUFNRyxJQUFxQixDQUFDbEIsTUFBVTtBQUNyQyxRQUFLQSxHQUNMO0FBQUEsaUJBQVdtQixLQUFVO0FBQUEsUUFDcEI7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNELEVBQUcsUUFBTyxlQUFlbkIsR0FBT21CLEdBQVE7QUFBQSxRQUN2QyxPQUFPLE1BQU0sVUFBVUEsQ0FBTTtBQUFBLFFBQzdCLFVBQVU7QUFBQSxRQUNWLGNBQWM7QUFBQSxRQUNkLFlBQVk7QUFBQSxNQUNiLENBQUM7QUFDRCxhQUFPLGVBQWVuQixHQUFPLE9BQU8sVUFBVTtBQUFBLFFBQzdDLE9BQU8sTUFBTSxVQUFVLE9BQU8sUUFBUTtBQUFBLFFBQ3RDLFVBQVU7QUFBQSxRQUNWLGNBQWM7QUFBQSxRQUNkLFlBQVk7QUFBQSxNQUNiLENBQUM7QUFBQTtBQUFBLEVBQ0Y7QUFDQSxFQUFBa0IsRUFBbUIxakIsR0FBaUIsU0FBUyxHQUM3QzBqQixFQUFtQjFiLEdBQWdCLFNBQVMsR0FDNUMwYixFQUFtQmxNLEdBQWtCLFNBQVM7QUFDL0M7QUFHQSxJQUFJb00sSUFBUyxDQUFDNWUsR0FBSzZlLE1BQVcsV0FBVyxPQUFPLElBQUk3ZSxDQUFHLENBQUMsTUFBTTZlLEVBQU8sR0FDakVDLEtBQWFGLEVBQU8scUJBQXFCLE1BQXNCLG9CQUFJLFFBQVEsQ0FBQyxHQUM1RUcsS0FBV0gsRUFBTyxtQkFBbUIsTUFBc0Isb0JBQUksSUFBSSxDQUFDLEdBQ3BFSSxLQUFrQkosRUFBTywwQkFBMEIsTUFBc0Isb0JBQUksSUFBSSxDQUFDLEdBQ2xGSyxLQUFzQkwsRUFBTyw4QkFBOEIsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQzlGTSxLQUFxQk4sRUFBTyw2QkFBNkIsTUFBc0Isb0JBQUksSUFBSSxDQUFDLEdBQ3hGTyxLQUEyQlAsRUFBTyxtQ0FBbUMsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQ3hHUSxLQUFrQlIsRUFBTywwQkFBMEIsTUFBc0Isb0JBQUksSUFBSSxDQUFDLEdBQ2xGUyxLQUF3QlQsRUFBTyxnQ0FBZ0MsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQ2xHVSxJQUFhVixFQUFPLHFCQUFxQixNQUFzQixvQkFBSSxJQUFJLENBQUMsR0FDeEVXLEtBQWlCWCxFQUFPLHlCQUF5QixNQUFzQixvQkFBSSxRQUFRLENBQUMsR0FDcEZZLEtBQXFCWixFQUFPLDZCQUE2QixNQUFzQixvQkFBSSxRQUFRLENBQUMsR0FDNUZhLEtBQWdCYixFQUFPLHdCQUF3QixNQUFzQixvQkFBSSxRQUFRLENBQUMsR0FDbEZjLEtBQWVkLEVBQU8sdUJBQXVCLE1BQU0sQ0FBQyxHQUNwRGUsS0FBaUJmLEVBQU8seUJBQXlCLE1BQXNCLG9CQUFJLElBQUksQ0FBQyxHQUNoRmdCLEtBQW9CaEIsRUFBTyw0QkFBNEIsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQzFGaUIsS0FBaUJqQixFQUFPLHlCQUF5QixNQUFzQixvQkFBSSxJQUFJLENBQUMsR0FDaEZrQixJQUFjbEIsRUFBTyx3QkFBd0IsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQ2hGbUIsS0FBWW5CLEVBQU8sdUJBQXVCLE1BQXNCLG9CQUFJLElBQUksQ0FBQyxHQUN6RW9CLEtBQWFwQixFQUFPLHdCQUF3QixNQUFzQixvQkFBSSxJQUFJLENBQUMsR0FDM0VxQixLQUFjckIsRUFBTyx5QkFBeUIsTUFBc0Isb0JBQUksSUFBSSxDQUFDLEdBQzdFc0IsS0FBaUJ0QixFQUFPLDRCQUE0QixNQUFzQixvQkFBSSxRQUFRLENBQUMsR0FDdkZ1QixLQUEwQnZCLEVBQU8saUNBQWlDLE1BQXNCLG9CQUFJLFFBQVEsQ0FBQyxHQUNyR3dCLEtBQWF4QixFQUFPLG9CQUFvQixNQUFzQixvQkFBSSxJQUFJLENBQUMsR0FDdkV5QixLQUFvQnpCLEVBQU8sMkJBQTJCLE1BQXNCLG9CQUFJLFFBQVEsQ0FBQyxHQUN6RjBCLEtBQW9CMUIsRUFBTywrQkFBK0IsTUFBc0Isb0JBQUksUUFBUSxDQUFDLEdBQzdGMkIsS0FBdUIzQixFQUFPLGtDQUFrQyxNQUFzQixvQkFBSSxJQUFJLENBQUMsR0FDL0Y0QixLQUFtQjVCLEVBQU8sNkJBQTZCLE1BQXNCLG9CQUFJLElBQUksQ0FBQyxHQUd0RjZCLEtBQTJCO0FBQUEsRUFDOUI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNELEdBQ0lDLEtBQXNCLElBQUksSUFBSUQsRUFBd0IsR0FDdERFLEtBQTJCO0FBQUEsRUFDOUIsS0FBSztBQUFBLEVBQ0wsR0FBRztBQUFBLEVBQ0gsSUFBSTtBQUFBLEVBQ0osS0FBSztBQUFBLEVBQ0wsSUFBSTtBQUNMLEdBQ0lDLEtBQW9CLGtCQUNwQkMsS0FBdUI7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVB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QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNSO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNEO0FBQUEsSUFDQSxlQUFlO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRDtBQUFBLEVBQ0Q7QUFBQSxFQUNBLFVBQVU7QUFBQSxFQUNWLFFBQVE7QUFDVCxHQUNJQyxLQUFpQixPQUFPQyxJQUFPLE9BQU8sV0FBYSxNQUFjLFNBQVMsT0FBTyxNQUFNMUQsTUFBZTtBQUN6RyxFQUFLMEQsS0FDTHRzQyxHQUEyQnNzQyxHQUFNLEtBQUssZUFBZSxDQUFDQyxNQUFhO0FBQ2xFLFFBQUlBLEVBQVMsa0JBQWtCLGNBQWU7QUFDOUMsVUFBTWxyQyxJQUFTa3JDLEVBQVM7QUFDeEIsUUFBSWxyQyxFQUFPLGFBQWEsYUFBYSxNQUFNa3JDLEVBQVMsU0FBVTtBQUM5RCxVQUFNQyxJQUFTbnJDLEVBQU8sYUFBYSxhQUFhLEtBQUssTUFDL0M2NEIsSUFBT3NTLElBQVM1RCxHQUFZLFlBQVlBLEdBQVk7QUFDMUQsWUFBUSxRQUFRNEQsSUFBU04sR0FBVTdxQyxHQUFRNjRCLENBQUksSUFBSStSLEdBQU81cUMsR0FBUTY0QixDQUFJLENBQUMsRUFBRSxNQUFNLFFBQVEsSUFBSTtBQUFBLEVBQzVGLENBQUM7QUFDRjsiLAogICJuYW1lcyI6IFsiJGF2b2lkVHJpZ2dlciIsICIkZ2V0VmFsdWUiLCAiY2FtZWxUb0tlYmFiIiwgImRlcmVmIiwgImdldE9ySW5zZXJ0Q29tcHV0ZWQiLCAiaGFzVmFsdWUiLCAiaXNWYWwiLCAiaXNWYWx1ZVVuaXQiLCAidG9SZWYiLCAidHJ5U3RyaW5nQXNOdW1iZXIiLCAiYWRkVG9DYWxsQ2hhaW4iLCAiYWZmZWN0ZWQiLCAib2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IiLCAicGFyc2VyIiwgImFsbFBhcnNlciIsICJyZWdpc3RlclBhcnNlcnMiLCAicCIsICJhcCIsICJDU1NTdHlsZVZhbHVlJDEiLCAiX0NTU1N0eWxlVmFsdWUiLCAiY3NzVGV4dCIsICJ0b2tlbiIsICJwcm9wZXJ0eSIsICJDU1NLZXl3b3JkVmFsdWUiLCAiX0NTU0tleXdvcmRWYWx1ZSIsICJ2YWx1ZSIsICJ2YWwiLCAiQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSIsICJfQ1NTVmFyaWFibGVSZWZlcmVuY2VWYWx1ZSIsICJ2YXJpYWJsZSIsICJmYWxsYmFjayIsICJDU1NVbnBhcnNlZFZhbHVlIiwgIm1lbWJlcnMiLCAidGFyZ2V0IiwgInByb3AiLCAicmVjZWl2ZXIiLCAiaW5kZXgiLCAic2VnbWVudCIsICJzZXJpYWxpemVkU2VnbWVudHMiLCAiZmFsbGJhY2tTdHIiLCAicmVzdWx0IiwgImkiLCAibmV4dCIsICJsYXN0Q2hhciIsICJmaXJzdENoYXIiLCAiQ1NTSW1hZ2VWYWx1ZSIsICJfQ1NTSW1hZ2VWYWx1ZSIsICJDU1NVbml0VmFsdWVDbGFzcyIsICJDU1NNYXRoU3VtQ2xhc3MiLCAiQ1NTTWF0aFByb2R1Y3RDbGFzcyIsICJDU1NNYXRoTmVnYXRlQ2xhc3MiLCAiQ1NTTWF0aEludmVydENsYXNzIiwgIkNTU01hdGhNaW5DbGFzcyIsICJDU1NNYXRoTWF4Q2xhc3MiLCAiQ1NTTWF0aENsYW1wQ2xhc3MiLCAicGFyc2VGbiIsICJ0b0ZuIiwgInRvU3VtRm4iLCAicmVnaXN0ZXJQYXJzZXJzMiIsICJmbnMiLCAicmVnaXN0ZXJOdW1lcmljQ2xhc3NlcyIsICJjbGFzc2VzIiwgInRvTnVtZXJpY1ZhbHVlIiwgImVxdWFsTnVtZXJpY1ZhbHVlIiwgInYxIiwgInYyIiwgInUxIiwgInUyIiwgIm0xIiwgIm0yIiwgInZhbHVlczEiLCAidmFsdWVzMiIsICJjMSIsICJjMiIsICJDU1NOdW1lcmljVmFsdWUiLCAiX0NTU051bWVyaWNWYWx1ZSIsICJ2YWx1ZXMiLCAicmVjdGlmaWVkVmFsdWVzIiwgImFsbFZhbHVlcyIsICJ2IiwgInVuaXRzMiIsICJmaXJzdFVuaXQiLCAidSIsICJzdW0iLCAiYWNjIiwgImN1cnJlbnRUeXBlIiwgIm5leHRUeXBlIiwgImFkZGVkVHlwZSIsICJhZGRUeXBlcyIsICJuZWdhdGVkIiwgIm1hcE5lZ2F0ZSIsICJwcm9kdWN0IiwgIm5vbk51bWJlclZhbHVlcyIsICJ1bml0IiwgIm11bHRpcGxpZWRUeXBlIiwgIm11bHRpcGx5VHlwZXMiLCAiaW52ZXJ0ZWQiLCAibWFwSW52ZXJ0IiwgIm1pblZhbCIsICJtYXhWYWwiLCAibnVtZXJpY3MiLCAiY3JlYXRlRW1wdHlUeXBlIiwgImNsZWFuVHlwZSIsICJ0eXBlIiwgImsiLCAidHlwZXNFcXVhbCIsICJ0MSIsICJ0MiIsICJhcHBseVBlcmNlbnRIaW50IiwgImhpbnQiLCAicGVyY2VudCIsICJrZXkiLCAiZmluYWxUeXBlIiwgImgxIiwgImgyIiwgInR5cGUxIiwgInR5cGUyIiwgImhhc1BlcmNlbnQxIiwgImhhc1BlcmNlbnQyIiwgImhhc090aGVyMSIsICJoYXNPdGhlclRoYW5QZXJjZW50IiwgImhhc090aGVyMiIsICJwcm92VHlwZTEiLCAicHJvdlR5cGUyIiwgIm1hdGNoZXNMZW5ndGgiLCAibWF0Y2hlc1BlcmNlbnRhZ2UiLCAibWF0Y2hlc0xlbmd0aFBlcmNlbnRhZ2UiLCAibWF0Y2hlc0FuZ2xlIiwgIm1hdGNoZXNOdW1iZXIiLCAiRkFDVE9SWV9VTklUUyIsICJ1bml0R3JvdXBzIiwgIkxFTkdUSF9VTklUUyIsICJBTkdMRV9VTklUUyIsICJUSU1FX1VOSVRTIiwgIkZSRVFVRU5DWV9VTklUUyIsICJSRVNPTFVUSU9OX1VOSVRTIiwgIkFCU09MVVRFX1VOSVRTIiwgInVuaXRUb0NvbXBhdGlibGVVbml0c01hcCIsICJncm91cCIsICJnZXRTZXRPZkNvbXBhdGlibGVVbml0cyIsICJjb252ZXJ0Q1NTVW5pdFZhbHVlIiwgImNzc1VuaXRWYWx1ZSIsICJub3JtYWxpemVkT2xkIiwgIm5vcm1hbGl6ZWROZXciLCAiQ1NTVW5pdFZhbHVlJDEiLCAib2xkVW5pdCIsICJvbGRWYWx1ZSIsICJvbGRDb21wYXRpYmxlVW5pdEdyb3VwIiwgImNvbXBhdGlibGVVbml0R3JvdXAiLCAiY3JlYXRlQVR5cGUiLCAibG93ZXJVbml0IiwgIl9DU1NVbml0VmFsdWUiLCAibmVzdGVkIiwgInBhcmVuTGVzcyIsICJtaW5pbXVtIiwgIm1heGltdW0iLCAiaW5Qcm9kdWN0TmVnYXRlSW52ZXJ0IiwgIndyYXBJbkNhbGMiLCAibmVlZHNQYXJlbnMiLCAiQ1NTTnVtZXJpY0FycmF5IiwgIl9DU1NOdW1lcmljQXJyYXkiLCAiaW5zdGFuY2UiLCAiY2FsbGJhY2tmbiIsICJ0aGlzQXJnIiwgIkNTU01hdGhWYWx1ZSIsICJfQ1NTTWF0aFZhbHVlIiwgImNoZWNrQW5kQ3JlYXRlVmFsdWVzIiwgIm9wZXJhdG9yTmFtZSIsICJhcmdzIiwgImNhbm9uaWNhbFVuaXRzIiwgInRvQ2Fub25pY2FsIiwgImRpbSIsICJjYW5vbmljYWwiLCAiY29tcGFyZVRlcm1zIiwgImEiLCAiYiIsICJnZXRPcmRlciIsICJ0IiwgIm9yZGVyQSIsICJvcmRlckIiLCAiQ1NTTWF0aFN1bSIsICJfQ1NTTWF0aFN1bSIsICJwcm9jZXNzZWRWYWx1ZXMiLCAiYXJnIiwgIkNTU01hdGhJbnZlcnQiLCAiX0NTU01hdGhJbnZlcnQiLCAiQ1NTTWF0aFByb2R1Y3QiLCAiX0NTU01hdGhQcm9kdWN0IiwgInVuaXRWYWx1ZXMiLCAib3RoZXJWYWx1ZXMiLCAiaXRlbSIsICJ1bml0SWR4IiwgIkNTU01hdGhOZWdhdGUiLCAiX0NTU01hdGhOZWdhdGUiLCAiQ1NTTWF0aE1pbiIsICJfQ1NTTWF0aE1pbiIsICJDU1NNYXRoTWF4IiwgIl9DU1NNYXRoTWF4IiwgIkNTU01hdGhDbGFtcCIsICJfQ1NTTWF0aENsYW1wIiwgImxvd2VyIiwgInVwcGVyIiwgInRMIiwgInRWIiwgInRVIiwgInRMViIsICJUb2tlbiIsICJJZGVudFRva2VuIiwgIkZ1bmN0aW9uVG9rZW4iLCAiQXRLZXl3b3JkVG9rZW4iLCAiSGFzaFRva2VuIiwgIlN0cmluZ1Rva2VuIiwgIkJhZFN0cmluZ1Rva2VuIiwgIlVybFRva2VuIiwgIkJhZFVybFRva2VuIiwgIkRlbGltVG9rZW4iLCAiTnVtYmVyVG9rZW4iLCAiUGVyY2VudGFnZVRva2VuIiwgIkRpbWVuc2lvblRva2VuIiwgIldoaXRlc3BhY2VUb2tlbiIsICJDRE9Ub2tlbiIsICJDRENUb2tlbiIsICJDb2xvblRva2VuIiwgIlNlbWljb2xvblRva2VuIiwgIkNvbW1hVG9rZW4iLCAiTGVmdFNxdWFyZUJyYWNrZXRUb2tlbiIsICJSaWdodFNxdWFyZUJyYWNrZXRUb2tlbiIsICJMZWZ0UGFyZW50aGVzaXNUb2tlbiIsICJSaWdodFBhcmVudGhlc2lzVG9rZW4iLCAiTGVmdEN1cmx5QnJhY2tldFRva2VuIiwgIlJpZ2h0Q3VybHlCcmFja2V0VG9rZW4iLCAiSW5wdXRTdHJlYW0iLCAiaW5wdXQiLCAiY29kZVBvaW50IiwgImNvZGVQb2ludHMiLCAicG9zaXRpb24iLCAibmV4dENvZGVQb2ludCIsICJpc05ld2xpbmUiLCAiaXNXaGl0ZXNwYWNlIiwgImlzRGlnaXQiLCAiaXNIZXhEaWdpdCIsICJpc1VwcGVyY2FzZUxldHRlciIsICJpc0xvd2VyY2FzZUxldHRlciIsICJpc0xldHRlciIsICJub25BU0NJSUNvZGVQb2ludCIsICJpc0lkZW50U3RhcnRDb2RlUG9pbnQiLCAiaXNJZGVudENvZGVQb2ludCIsICJpc05vblByaW50YWJsZUNvZGVQb2ludCIsICJ2YWxpZEVzY2FwZSIsICJmaXJzdENvZGVQb2ludCIsICJzZWNvbmRDb2RlUG9pbnQiLCAic3RhcnRzSWRlbnRTZXF1ZW5jZSIsICJ0aGlyZENvZGVQb2ludCIsICJzdGFydHNOdW1iZXIiLCAiY29uc3VtZUVzY2FwZWRDb2RlUG9pbnQiLCAiZGlnaXRzIiwgImhleFN0ciIsICJudW1WYWx1ZSIsICJjb25zdW1lU3RyaW5nVG9rZW4iLCAiZW5kaW5nQ29kZVBvaW50IiwgImNvbnN1bWVJZGVudFNlcXVlbmNlIiwgImNvbnN1bWVOdW1iZXIiLCAicmVwciIsICJuZXh0MSIsICJwZWVrMiIsICJwZWVrMyIsICJjb25zdW1lTnVtZXJpY1Rva2VuIiwgIm51bSIsICJjb25zdW1lUmVtbmFudHNPZkJhZFVybCIsICJjb25zdW1lVXJsVG9rZW4iLCAiY29uc3VtZUlkZW50TGlrZVRva2VuIiwgInN0ciIsICJuZXh0MiIsICJjb25zdW1lVG9rZW4iLCAicGVlayIsICJjIiwgImxvb2thaGVhZCIsICJ0b2tlbml6ZVN0cmluZyIsICJ0b2tlbnMiLCAiY2Fub25pY2FsVW5pdHMyIiwgImxpc3RWYWx1ZWRQcm9wZXJ0aWVzIiwgImlzQ2Fub25pY2FsIiwgImR1bW15U3R5bGUiLCAiZ2V0RHVtbXlTdHlsZSIsICJrZWJhYlRvQ2FtZWwiLCAiZyIsICJpc1N1cHBvcnRlZFByb3BlcnR5IiwgImR1bW15IiwgImNhbWVsIiwgImNhbWVsTG93ZXIiLCAiaXNTaG9ydGhhbmRQcm9wZXJ0eSIsICJwcm9wTG93ZXIiLCAiZ3JvdXBCeSIsICJpdGVtcyIsICJncm91cHMiLCAiZ3JvdXBLZXkiLCAicGFydGl0aW9uIiwgImNhbGxiYWNrRm4iLCAicGFydEEiLCAicGFydEIiLCAic2ltcGxpZnlDYWxjdWxhdGlvbiIsICJyb290IiwgImluZm8iLCAic2ltcGxpZnlOdW1lcmljQXJyYXkiLCAicmVzb2x2ZWRWYWx1ZSIsICJyZXNvbHZlZFVuaXQiLCAiY2hpbGRyZW4iLCAiY2hpbGQiLCAib3AiLCAibnVtZXJpYyIsICJyZXN0IiwgInVuaXRHcm91cHMyIiwgImNvbWJpbmVkR3JvdXBzIiwgInN1bVZhbHVlc1dpdGhDb21wYXRpYmxlVW5pdHMyIiwgIm51bWVyaWNWYWx1ZXMiLCAibm9uTnVtZXJpY1ZhbHVlcyIsICJzdW1tZWROdW1lcmljVmFsdWVzIiwgImdyb3VwVmFsdWVzIiwgImNhbm9uaWNhbFVuaXQiLCAiY29udmVydGVkIiwgIm51bWJlcnMiLCAiZSIsICJwcm9kdWN0T2ZUd29Vbml0TWFwcyIsICJ1bml0czEiLCAidmFsMiIsICJ2YWwxIiwgInVuaXRNYXBzRXF1YWwiLCAia2V5czEiLCAia2V5czIiLCAibXVsdGlwbHlUeXBlczIiLCAiY3JlYXRlVHlwZUZyb21Vbml0TWFwIiwgInVuaXRNYXAiLCAicG93ZXIiLCAicmF3VHlwZSIsICJtdWx0aXBsaWVkIiwgImNyZWF0ZVN1bVZhbHVlIiwgImNzc051bWVyaWNWYWx1ZSIsICJjb21wYXRpYmxlVW5pdHMiLCAidGVtcFVuaW9uTWFwIiwgIm5ld1ZhbHVlcyIsICJ0ZW1wIiwgIml0ZW0xIiwgIml0ZW0yIiwgInN1YnZhbHVlIiwgImV4aXN0aW5nIiwgInN1bVR5cGUiLCAiYWRkZWQiLCAiaXNNaW4iLCAiZmlyc3RVbml0TWFwIiwgInRhcmdldEFyZyIsICJjdXJyZW50IiwgImxvd2VyU3VtIiwgInZhbHVlU3VtIiwgInVwcGVyU3VtIiwgImxvd2VyVmFsIiwgInZhbHVlVmFsIiwgInVwcGVyVmFsIiwgInRvIiwgInN1bVZhbHVlIiwgImNyZWF0ZUNTU1VuaXRWYWx1ZSIsICJzdW1WYWx1ZUl0ZW0iLCAiZW50cmllcyIsICJlbnRyeSIsICJ0b1N1bSIsICJyZW1haW5pbmdWYWx1ZXMiLCAidGVtcFZhbHVlIiwgIkNTU0Z1bmN0aW9uIiwgIm5hbWUiLCAiQ1NTU2ltcGxlQmxvY2siLCAiYXNzb2NpYXRlZFRva2VuIiwgIm5vcm1hbGl6ZUludG9Ub2tlblN0cmVhbSIsICJjb25zdW1lRnVuY3Rpb24iLCAiZnVuYyIsICJuZXh0VG9rZW4iLCAiY29uc3VtZUNvbXBvbmVudFZhbHVlIiwgImNvbnN1bWVTaW1wbGVCbG9jayIsICJjdXJyZW50SW5wdXRUb2tlbiIsICJlbmRpbmdUb2tlbkNvbnN0cnVjdG9yIiwgInNpbXBsZUJsb2NrIiwgInBhcnNlQ29tcG9uZW50VmFsdWUiLCAicmV0dXJuVmFsdWUiLCAicHJlY2VkZW5jZSIsICJsYXN0IiwgInRvTkFyeUFzdE5vZGUiLCAib3BlcmF0b3JUb2tlbiIsICJmaXJzdCIsICJzZWNvbmQiLCAiZmlyc3RWYWx1ZXMiLCAic2Vjb25kVmFsdWVzIiwgImNvbnZlcnRUb2tlbnNUb0FTVCIsICJvcGVyYXRvclN0YWNrIiwgInRyZWUiLCAicHJldk5vbldoaXRlc3BhY2UiLCAibzIiLCAidHJhbnNmb3JtVG9DU1NOdW1lcmljVmFsdWUiLCAibm9kZSIsICJyZWlmeU1hdGhFeHByZXNzaW9uIiwgInJlaWZ5TnVtZXJpY1ZhbHVlIiwgInNwbGl0VG9rZW5zQnlDb21tYSIsICJjdXJyZW50QXJnIiwgInBhcnNlZEFyZ3MiLCAibnVtZXJpY1ZhbHVlIiwgInNpbXBsaWZpZWRWYWx1ZSIsICJwYXJzZUNTU051bWVyaWNWYWx1ZSIsICJDU1NUcmFuc2Zvcm1Db21wb25lbnQiLCAiX0NTU1RyYW5zZm9ybUNvbXBvbmVudCIsICJpc051bWJlclZhbHVlIiwgIkNTU1RyYW5zZm9ybVZhbHVlIiwgIl9DU1NUcmFuc2Zvcm1WYWx1ZSIsICJ0cmFuc2Zvcm1zIiwgImNvbXAiLCAibWF0cml4IiwgIkNTU1RyYW5zbGF0ZSIsICJfQ1NTVHJhbnNsYXRlIiwgIngiLCAieSIsICJ6IiwgInhQeCIsICJ5UHgiLCAielB4IiwgIm0iLCAiQ1NTUm90YXRlIiwgIl9DU1NSb3RhdGUiLCAiZCIsICJhbmdsZURlZyIsICJ4VmFsIiwgInlWYWwiLCAielZhbCIsICJDU1NTY2FsZSIsICJfQ1NTU2NhbGUiLCAiQ1NTU2tldyIsICJfQ1NTU2tldyIsICJheCIsICJheSIsICJ4RGVnIiwgInlEZWciLCAiQ1NTU2tld1giLCAiX0NTU1NrZXdYIiwgIkNTU1NrZXdZIiwgIl9DU1NTa2V3WSIsICJDU1NQZXJzcGVjdGl2ZSIsICJfQ1NTUGVyc3BlY3RpdmUiLCAibGVuZ3RoIiwgInJlc29sdmVkVmFsIiwgInZhbFB4IiwgIm1pbiIsICJDU1NNYXRyaXhDb21wb25lbnQiLCAiX0NTU01hdHJpeENvbXBvbmVudCIsICJvcHRpb25zIiwgImlzMkQiLCAiY29sb3JQYXJzZXIiLCAicmVnaXN0ZXJDb2xvclBhcnNlciIsICJjcCIsICJDU1NDb2xvclZhbHVlIiwgIl9DU1NDb2xvclZhbHVlIiwgInRvQ29sb3JDb21wb25lbnQiLCAidG9Db2xvckNvbXBvbmVudEhlbHBlciIsICJ0eXBlQ2hlY2siLCAidHlwZUVycm9yTXNnIiwgImNvbnZlcnROdW1iZXIiLCAiYWxsb3dlZEtleXdvcmRzIiwgInBhcnNlZCIsICJ0b1BlcmNlbnRDb21wb25lbnQiLCAidG9SR0JDb21wb25lbnQiLCAidG9IU0xIdWVDb21wb25lbnQiLCAidG9IV0JIdWVDb21wb25lbnQiLCAidG9MYWJDb2xvckNvbXBvbmVudCIsICJ0b0xDSEh1ZUNvbXBvbmVudCIsICJDU1NSR0IiLCAiX0NTU1JHQiIsICJyIiwgImFscGhhIiwgImFscGhhVmFsIiwgIkNTU0hTTCIsICJfQ1NTSFNMIiwgImgiLCAicyIsICJsIiwgIkNTU0hXQiIsICJfQ1NTSFdCIiwgInciLCAiQ1NTTGFiIiwgIl9DU1NMYWIiLCAiQ1NTTENIIiwgIl9DU1NMQ0giLCAiQ1NTT0tMYWIiLCAiX0NTU09LTGFiIiwgIkNTU09LTENIIiwgIl9DU1NPS0xDSCIsICJDU1NDb2xvciIsICJfQ1NTQ29sb3IiLCAiY29sb3JTcGFjZSIsICJjaGFubmVscyIsICJjaGFubmVsU3RyIiwgImNoIiwgInNob3VsZFdyYXBJbkNhbGMiLCAidmFsaWRhdGVWYWx1ZXNGb3JQcm9wZXJ0eSIsICJnZXRSZXByZXNlbnRhdGl2ZSIsICJ2YWxTdHJpbmdzIiwgInZhbGlkYXRpb25TdHJpbmdzIiwgImZpbmFsU3RyaW5nIiwgInZhbGlkYXRpb25TdHJpbmciLCAic2hvcnRoYW5kVG9Mb25naGFuZHMiLCAibG9uZ2hhbmRUb1Nob3J0aGFuZHMiLCAiZXhwYW5kU2hvcnRoYW5kUmVjdXJzaXZlIiwgInNob3J0aGFuZCIsICJsb25naGFuZHMiLCAibG9uZ2hhbmQiLCAiaXNQZW5kaW5nU3Vic3RpdHV0aW9uIiwgInN0eWxlIiwgInNob3J0aGFuZHMiLCAiY29ybmVyUmFkaXVzUHJvcGVydGllcyIsICJ1bnN1cHBvcnRlZENvbXB1dGVkUHJvcGVydGllcyIsICJjc3NXaWRlS2V5d29yZHMiLCAic2hvdWxkRmFsbGJhY2tUb0NTU1N0eWxlVmFsdWUiLCAiaXNDb21wdXRlZCIsICJ2YWx1ZUxvd2VyIiwgInByaXZhdGVUb2tlbiIsICJTdHlsZVByb3BlcnR5TWFwUmVhZE9ubHkiLCAiX1N0eWxlUHJvcGVydHlNYXBSZWFkT25seSIsICJlbGVtZW50IiwgInJlc3VsdHMiLCAic3RhbmRhcmRQcm9wcyIsICJjdXN0b21Qcm9wcyIsICJhUHJlZiIsICJiUHJlZiIsICJjYWxsYmFjayIsICJTdHlsZVByb3BlcnR5TWFwIiwgIl9TdHlsZVByb3BlcnR5TWFwIiwgImN1cnJlbnRWYWx1ZSIsICJjYWNoZWQiLCAicGFyc2VkVmFsdWVzIiwgImlzU2hvcnRoYW5kIiwgImV4aXN0aW5nVmFsdWVzIiwgImNvbG9yTmFtZXMiLCAicGFyc2VDU1NWYWx1ZSIsICJmb3JjZUNvbG9yVmFsdWUiLCAidHJpbW1lZCIsICJwYXJzZVVucGFyc2VkVmFsdWUiLCAiaXNUcmFuc2Zvcm1WYWx1ZSIsICJwYXJzZVRyYW5zZm9ybVZhbHVlIiwgImlzQ29sb3JWYWx1ZSIsICJwYXJzZUNvbG9yVmFsdWUiLCAiaXNJbWFnZVZhbHVlIiwgInRva2Vuc1RvU3RyaW5nIiwgInBhcnNlQWxsQ1NTVmFsdWVzIiwgInBhcnRzIiwgImN1cnJlbnRQYXJ0IiwgInBhcmVuTGV2ZWwiLCAicGFydCIsICJwYXJzZUNvbG9yIiwgInRyYW5zZm9ybUZuTmFtZXMiLCAiY29sb3JGbk5hbWVzIiwgImltYWdlRm5OYW1lcyIsICJjb21wb25lbnRzIiwgImFyZ1Rva2VuIiwgInBhcnNlVHJhbnNmb3JtQ29tcG9uZW50IiwgInJlaWZ5R2VuZXJpYyIsICJmYXN0UGF0aCIsICJyZXMiLCAicmVpZnlMZW5ndGhQZXJjZW50IiwgInJlaWZ5TGVuZ3RoIiwgInJlaWZ5QW5nbGUiLCAicmVpZnlOdW1iZXIiLCAiYXJnVG9rZW5zIiwgInZhbHMiLCAic3lzdGVtQ29sb3JzIiwgImhleCIsICJyZ2IiLCAiaiIsICJyZWlmeUFyZyIsICJyZWlmeVBlcmNlbnQiLCAiZGVmYXVsdFZhbCIsICJyZWlmeUhTTEh1ZSIsICJyZWlmeUhXQkh1ZSIsICJzZWdtZW50cyIsICJjdXJyZW50U3RyIiwgInZhckFyZ3MiLCAidmFyTmFtZVRva2VuIiwgImNvbW1hSW5kZXgiLCAidW5pdHMiLCAiY3NzRmFjdG9yaWVzIiwgIm1ha2VQcm90b3R5cGVNZW1iZXJzRW51bWVyYWJsZSIsICJwcm90byIsICJkZXNjIiwgIm1ha2VTdGF0aWNNZW1iZXJzRW51bWVyYWJsZSIsICJjbHMiLCAiZXhwZWN0ZWRMZW5ndGhzIiwgImNvcHlTdGF0aWNNZXRob2RzVG9TdWJjbGFzc2VzIiwgInBhcmVudCIsICJsZW4iLCAiZXh0ZW5zaWJsZSIsICJvcmlnaW5hbENTUyIsICJuZXdDU1MiLCAic3ltIiwgInBhdGNoQXR0cmlidXRlU3R5bGVNYXAiLCAiYnJhbmRDaGVjayIsICJzZWxmIiwgIm1hcCIsICJwYXRjaFN0eWxlTWFwIiwgIm9iaiIsICJwYXRjaFZhbHVlSXRlcmFibGUiLCAibWV0aG9kIiwgInNoYXJlZCIsICJjcmVhdGUiLCAiYmxvYlVSTE1hcCIsICJjYWNoZU1hcCIsICJjYWNoZUNvbnRlbnRNYXAiLCAiY2FjaGVCbG9iQ29udGVudE1hcCIsICJhZG9wdGVkU2VsZWN0b3JNYXAiLCAiYWRvcHRlZFNoYWRvd1NlbGVjdG9yTWFwIiwgImFkb3B0ZWRMYXllck1hcCIsICJhZG9wdGVkU2hhZG93TGF5ZXJNYXAiLCAiYWRvcHRlZE1hcCIsICJhZG9wdGVkQmxvYk1hcCIsICJhZG9wdGVkQXBwbGllZFRleHQiLCAiYWRvcHRlZEZpbGxlZCIsICJsYXllckNvdW50ZXIiLCAic3R5bGVUcmVlSG9va3MiLCAic3R5bGVUcmVlT2JzZXJ2ZWQiLCAic3R5bGVUcmVlUm9vdHMiLCAiYmFrZWRTdHlsZXMiLCAiYmFrZWRMaXZlIiwgImJha2VkQ2FjaGUiLCAicmViYWtlQmF0Y2giLCAiYmFrZWRGb2xsb3dlcnMiLCAiYWRvcHRlZFN0eWxlU2hlZXRzQ2FjaGUiLCAic3R5bGVDYWNoZSIsICJzdHlsZUVsZW1lbnRDYWNoZSIsICJzdHlsZUZsdXNoUGVuZGluZyIsICJyZWdpc3RlcmVkUHJvcGVydGllcyIsICJhbmltS2V5ZnJhbWVSZWZzIiwgIkNTU19ESU1FTlNJT05fVU5JVFNfTElTVCIsICJDU1NfRElNRU5TSU9OX1VOSVRTIiwgIkNTU19VTklUX0ZBQ1RPUllfQUxJQVNFUyIsICJDU1NfVU5JVF9UT0tFTl9SRSIsICJDU1NfQ09MT1JfUFJPUEVSVElFUyIsICJDU1NfVFlQT0dSQVBIWV9QUk9QRVJUSUVTIiwgIkNTU19NT1RJT05fUFJPUEVSVElFUyIsICJTVFlMRV9USEVNRV9BVFRSUyIsICJTVFlMRV9USEVNRV9PQlNFUlZFX0FUVFJTIiwgIkJBS0VfQ0FURUdPUklFUyIsICJWRUVMQV9DQVNDQURFX0xBWUVSUyIsICJVWF9IT1NUX0xBWUVSUyIsICJWSUVXRVJfUlVOVElNRV9MQVlFUlMiLCAiVklFV0VSX0NTU19MQVlFUl9PUkRFUiIsICJMQVlFUl9OQU1FIiwgIkxBWUVSX09QRU4iLCAiT1dORVIiLCAiSE9TVF9DU1NfRkFMTEJBQ0siLCAiQkFLRV9MQVlFUiIsICJERUZBVUxUX0NBVEVHT1JJRVMiLCAiREVGQVVMVF9DQUNIRV9NUyIsICJCQUtFX1NDUkVFTl9NRURJQSIsICJCQUtFX1NDUkVFTl9DSFJPTUUiLCAiQkFLRV9TQ1JFRU5fQUxTT19FWFBMT1JFUiIsICJCQUtFX1NDUkVFTl9BTFNPX1NFVFRJTkdTIiwgIkJBS0VfU0NSRUVOX0FMU08iLCAiQU5JTUFUQUJMRV9CUkFORCIsICJBTklNX0xBWUVSIiwgIkFOSU1fVFJJR0dFUl9OQU1FIiwgImhhc1R5cGVkT00iLCAiY3NzVW5pdEZhY3RvcnlOYW1lIiwgImNzc1VuaXRDb25zdHJ1Y3Rvck5hbWUiLCAiaXNDc3NMYXllck5hbWUiLCAiY3NzRW1wdHlMYXllclJ1bGUiLCAibGF5ZXJOYW1lIiwgInN0cmlwQ3NzUHJlYW1ibGUiLCAiY3NzIiwgIm91dCIsICJpc0xheWVyQmxvY2tSdWxlIiwgInJ1bGUiLCAic3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldCIsICJjc3NUZXh0UmVxdWlyZXNJbmxpbmVTdHlsZUVsZW1lbnQiLCAicHJvbWlzZU9yRGlyZWN0IiwgInByb21pc2UiLCAiY2IiLCAiaXNTaGFkb3dSb290IiwgImlzRG9jdW1lbnQiLCAiaXNDc3NFbGVtZW50IiwgImVzY2FwZUNTU0lkZW50aWZpZXIiLCAiY2hhciIsICJzdHlsZUlkQ291bnRlciIsICJjcmVhdGVTdHlsZUlkIiwgInVybENhblBhcnNlIiwgImhhc2giLCAic3RyaW5nIiwgImhhc2hCdWZmZXIiLCAicGFyc2VMZW5ndGgiLCAic2l6ZSIsICJwYXJzZU9yaWdpbiIsICJvcmlnaW4iLCAicGFyc2VUaW1lIiwgIm5vcm1hbGl6ZUl0ZXJhdGlvbkNvdW50IiwgImNvdW50IiwgIm5vcm1hbGl6ZUl0ZXJhdGlvbnMiLCAibiIsICJpc1Njcm9sbERyaXZlbiIsICJpc1ZpZXdEcml2ZW4iLCAiaXNTdHlsZUhvc3QiLCAicmVhZFNoZWV0UnVsZUNvdW50IiwgInNoZWV0IiwgImlzQWRvcHRlZFNoZWV0RW1wdHkiLCAiaXNDb2xvclRva2VuIiwgImlzRWxlbWVudFZpc2libGUiLCAiZWwiLCAiaXNTdHlsZUJpbmRpbmciLCAic3R5bGVzIiwgImlzRWZmZWN0aXZlbHlFbXB0eVN0eWxlVGV4dCIsICJzb3VyY2UiLCAiY2h1bmsiLCAiZGVjbGFyYXRpb24iLCAiY29sb25JbmRleCIsICJwcnVuZUVtcHR5U3R5bGVBdHRyaWJ1dGUiLCAicmF3IiwgImFwcGx5Tm9ybWFsaXplZElubGluZVN0eWxlIiwgImlzTmF0aXZlQ1NTU3R5bGVWYWx1ZSIsICJDU1NTdHlsZVZhbHVlQ3RvciIsICJwcm90b3R5cGUiLCAiaXNSZWFjdGl2ZVN0eWxlVmFsdWUiLCAiaXNTdGF0aWNTdHlsZUludGVycG9sYXRpb24iLCAiZXNjYXBlUmVnRXhwIiwgImNvbnRhaW5zTWFya2VyIiwgImNzc1ZhbHVlIiwgIm1hcmtlciIsICJyZWFkQXR0YWNoZWRDU1NVbml0IiwgInRleHQiLCAibWF0Y2giLCAiYXV0aG9yZWQiLCAibm9ybWFsaXplZCIsICJnZXRXaW5kb3dDb25zdHJ1Y3RvciIsICJ3aW4iLCAiY3JlYXRlVHlwZWRVbml0VmFsdWUiLCAiQ1NTTmFtZXNwYWNlIiwgImZhY3RvcnlOYW1lIiwgImZhY3RvcnkiLCAiQ1NTVW5pdFZhbHVlQ3RvciIsICJpc1N0eWxlVmFsdWUiLCAiaXNVbml0VmFsdWUiLCAicXVlcnlGaXJzdERlZXAiLCAic2VsZWN0b3IiLCAiZGlyZWN0IiwgInNjb3BlIiwgImhpdCIsICJpbm5lciIsICJjc3NMYXllck9yZGVyIiwgInNlZW4iLCAibmFtZXMiLCAibGlzdCIsICJ2ZWVsYUNhc2NhZGVPcmRlciIsICJtYWtlSG9zdExheWVyT3JkZXIiLCAiZXh0cmEiLCAiY3NzTGF5ZXJCbG9jayIsICJib2R5IiwgIndyYXBDc3NMYXllciIsICJub3JtYWxpemVDc3NGb3JMYXllciIsICJ1bndyYXBPdXRlckxheWVyQmxvY2siLCAiZXhwZWN0ZWROYW1lIiwgIm9wZW4iLCAiZGVwdGgiLCAidW53cmFwQ3NzTGF5ZXIiLCAic3RyaXBwZWQiLCAiY3NzSW1wb3J0V2l0aExheWVyIiwgInVybCIsICJsYXllciIsICJVWF9QUkVMT0FEX0hPU1RfQ1NTIiwgImdldE9yQ3JlYXRlTGF5ZXJSdWxlIiwgInJ1bGVzIiwgInJ1bGVJbmRleCIsICJjcmVhdGVkIiwgInRva2VuaXplTnVtZXJpY0NTUyQxIiwgImN1cnNvciIsICJ3aGl0ZXNwYWNlIiwgIm51bWJlciIsICJ1bml0TWF0Y2giLCAiaWRlbnRpZmllciIsICJzeW1ib2wiLCAiTnVtZXJpY1R5cGVkT01QYXJzZXIkMSIsICJDb25zdHJ1Y3RvciIsICJvcGVyYXRvciIsICJyaWdodCIsICJwYXJzZVRvVHlwZWRPTSIsICJzZXRQcm9wZXJ0eUlmTm90RXF1YWwiLCAic3R5bGVSZWYiLCAia2ViYWIiLCAiaW1wb3J0YW5jZSIsICJzZXRTdHlsZVByb3BlcnR5VHlwZWQiLCAic3R5bGVNYXBSZWYiLCAic2V0U3R5bGVQcm9wZXJ0eUZhbGxiYWNrIiwgIm9sZCIsICJuZXdWYWwiLCAibWF5YmVOdW0iLCAic2V0U3R5bGVQcm9wZXJ0eSIsICJoYW5kbGVTdHlsZUNoYW5nZSIsICJzZXRTdHlsZUluUnVsZSIsICJnZXRTdHlsZVJ1bGUiLCAic2V0U3R5bGVSdWxlIiwgInByb3BOYW1lIiwgInByb3BWYWx1ZSIsICJsb2FkU3R5bGVTaGVldCIsICJpbmxpbmUiLCAiYmFzZSIsICJpbnRlZ3JpdHkiLCAibG9hZCIsICJmZXRjaEFuZENhY2hlIiwgInNldFN0eWxlVVJMIiwgImVycm9yIiwgImxvYWRCbG9iU3R5bGUiLCAibG9hZElubGluZVN0eWxlIiwgInJvb3RFbGVtZW50IiwgIlBMQUNFIiwgInNldFByb3BlcnR5IiwgInByZWxvYWRTdHlsZSIsICJsb2FkQXNBZG9wdGVkIiwgInJlbWVtYmVyQWRvcHRlZFRleHQiLCAiY3NzVGV4dEZvckFkb3B0ZWRTaGVldCIsICJzdG9yZWQiLCAibWFwcGVkIiwgImVuc3VyZUFkb3B0ZWRTaGVldENvbnRlbnQiLCAiYXBwbHlBZG9wdGVkU3R5bGVUZXh0IiwgIm1lc3NhZ2UiLCAic2hlZXRGb3JCbG9iIiwgImJsb2IiLCAibG9hZEFzQWRvcHRlZFVuc2FmZSIsICJhcHBsaWVkIiwgImxheWVyV3JhcHBlZCIsICJyZW1vdmVBZG9wdGVkIiwgImZldGNoQXNJbmxpbmUiLCAiY29sbGVjdFN0eWxlSG9zdHMiLCAiaW50byIsICJub3RpZnlTdHlsZVRyZWVIb3N0cyIsICJob3N0cyIsICJyZWFzb24iLCAiZm4iLCAicmVnaXN0ZXJTdHlsZVRyZWVIb29rIiwgIm9ic2VydmVTdHlsZVRyZWUiLCAib2JzZXJ2ZXIiLCAicmVjb3JkcyIsICJyZWMiLCAic2hlZXRzIiwgInJlaHlkcmF0ZUNvbnN0cnVjdGFibGVTaGVldHMiLCAiY2FuUGFyc2UiLCAiaWR4IiwgImdldFRyYW5zZm9ybSIsICJnZXRUcmFuc2Zvcm1PcmlnaW4iLCAiY3NzT3JpZ2luIiwgImdldFByb3BlcnR5VmFsdWUiLCAic3JjIiwgImNzIiwgImdldEVsZW1lbnRab29tIiwgInpvb20iLCAiY3VycmVudEVsZW1lbnQiLCAiY3VycmVudENTU1pvb20iLCAiZ2V0UHhWYWx1ZSIsICJnZXRQYWRkaW5nIiwgImF4aXMiLCAic3R5bGVFbGVtZW50IiwgInNldFN0eWxlUnVsZXMiLCAiZ2V0U3R5bGVMYXllciIsICJlbnN1cmVTdHlsZVNjb3BlU2VsZWN0b3IiLCAic3R5bGVJZCIsICJqb2luU2NvcGVkU2VsZWN0b3IiLCAiZmluZFN0eWxlUnVsZSIsICJmdWxsU2VsZWN0b3IiLCAiZXhwZWN0ZWQiLCAicmVxdWVzdGVkIiwgImFjdHVhbCIsICJiYXNpcyIsICJiYXNpc0VsZW1lbnQiLCAic3R5bGVFbGVtZW50R2xvYmFsIiwgInJ1bGVJZCIsICJidXJsIiwgInByb21pc2VkIiwgImdldEFkb3B0ZWRTdHlsZVJ1bGUiLCAiaW5TaGFkb3ciLCAidGFyZ2V0QWRvcHRlZFNoZWV0cyIsICJzZWxlY3RvcktleSIsICJzaGFkb3dNYXAiLCAibGF5ZXJSdWxlIiwgInNoYWRvd0xheWVyTWFwIiwgImxheWVyUnVsZUluZGV4IiwgImludmFsaWRhdGlvblJlYWR5IiwgImxhc3RGaW5nZXJwcmludCIsICJyZWJha2VRdWV1ZWQiLCAibm9ybWFsaXplQ2F0ZWdvcmllcyIsICJjYXRlZ29yaWVzIiwgImNhY2hlS2V5Rm9yIiwgIm1lZGlhIiwgImJha2VUaGVtZUZpbmdlcnByaW50IiwgImxvY2FsIiwgInRha2VQcm9wIiwgIkNPTE9SX1BST1BfU0VUIiwgImJha2VEZWNsUmFuayIsICJjb2xsZWN0QmFrZWREZWNsYXJhdGlvbnMiLCAic2V0IiwgImJ1aWxkQmFrZWRDc3NUZXh0IiwgImRlY2xhcmF0aW9ucyIsICJyb3dzIiwgImJha2VkIiwgImNvbGxlY3RCYWtlU2NyZWVuSG9zdHMiLCAiY2hyb21lIiwgImJha2VBbHNvUXVlcmllc0ZvciIsICJjb2xsZWN0QmFrZUFsc29Ib3N0cyIsICJxdWVyaWVzIiwgInBpZXJjZVNoYWRvdyIsICJyb290U2VsIiwgImZpbmQiLCAic2VsIiwgImdyb3VwZWQiLCAicXVlcnkiLCAicSIsICJzZWxzIiwgImFkb3B0ZWRMaXN0IiwgImFzc2lnbkFkb3B0ZWQiLCAiYWRvcHRTaGVldCIsICJ1bmFkb3B0U2hlZXQiLCAid3JpdGVCYWtlZENzcyIsICJyZW1lbWJlckNhY2hlIiwgImNhY2hlTXMiLCAicHJldiIsICJkcm9wQ2FjaGUiLCAiY2FjaGVLZXkiLCAiY2xlYXJBbGxDYWNoZSIsICJwYXJrQmFrZWQiLCAicmVzdW1lQmFrZWQiLCAiZmluZ2VycHJpbnQiLCAiYmFrZUNvbXB1dGVkU3R5bGUiLCAiYmFrZUlPIiwgImVuc3VyZUJha2VJTyIsICJlbnN1cmVCYWtlZFJlY29yZCIsICJjYW5Db25zdHJ1Y3QiLCAiZmx1c2hSZWJha2UiLCAiYmF0Y2giLCAic2NoZWR1bGVSZWJha2UiLCAiaW52YWxpZGF0ZUJha2VkU3R5bGVzIiwgImVuc3VyZUJha2VJbnZhbGlkYXRpb24iLCAiaG9zdCIsICJ1bmJha2VDb21wdXRlZFN0eWxlIiwgImtlZXBDYWNoZSIsICJyZWJha2VDb21wdXRlZFN0eWxlIiwgImdldEJha2VkU3R5bGUiLCAiYmFrZVNjcmVlbkNvbG9ycyIsICJvcHRzIiwgImV4dHJhcyIsICJmb2xsb3dlcnMiLCAidW5iYWtlU2NyZWVuQ29sb3JzIiwgInNjaGVkdWxlQmFrZVNjcmVlbkNvbG9ycyIsICJydW4iLCAicmV0cnlNaXNzIiwgInBpZXJjZSIsICJzeW5jQWRvcHRlZFNoZWV0c1RvU2hhZG93IiwgImJUbyIsICJhZG9wdGVkU2hlZXRzIiwgImxpdmUiLCAiYWRkQWRvcHRlZFNoZWV0VG9FbGVtZW50IiwgImVuc3VyZVNoYWRvd0Nzc0ZhbGxiYWNrIiwgInJlaHlkcmF0ZUFkb3B0ZWRTdHlsZVNoZWV0cyIsICJyZXN0b3JlIiwgImhvc3RDc3NUZXh0IiwgInZpc2l0IiwgImVuc3VyZUhvc3RTdHlsZXMiLCAibG9hZENhY2hlZFN0eWxlcyIsICJzdHlsZUZsdXNoQmF0Y2giLCAic3R5bGVGbHVzaFNjaGVkdWxlZCIsICJzY2hlZHVsZUVuc3VyZUhvc3RTdHlsZXMiLCAicmVzb2x2ZWRTcmMiLCAid2VhayIsICJhZG9wdGVkIiwgImFkZEFkb3B0ZWRTaGVldCIsICJ2YXJzIiwgInByb3BzIiwgImlzTGlua2VyTGlrZSIsICJiaW5kV2l0aCIsICJoYW5kbGVyIiwgImxpbmtlciIsICJ3ZWwiLCAid3YiLCAidW4iLCAiY3VyciIsICJlbGVtZW50UmVmIiwgInZhbHVlUmVmIiwgInVuc3ViIiwgImFuaW1hdGFibGVJZCIsICJvblNjcm9sbCIsICJvIiwgIm9uVmlldyIsICJBbmltYXRhYmxlVmFsdWUiLCAiI3N0ZXBzIiwgIiNvcHRpb25zIiwgIiNjdXJyZW50IiwgIiNzdWJzY3JpYmVycyIsICIjYXR0YWNobWVudHMiLCAiI3Jlc29sdmVFbGVtZW50UmVmIiwgIiNmaW5kTmVhcmVzdFNjcm9sbGVyIiwgIiNjcmVhdGVUaW1lbGluZSIsICJ0cmlnZ2VyIiwgIlNjcm9sbFRpbWVsaW5lQ3RvciIsICJWaWV3VGltZWxpbmVDdG9yIiwgIiNzdGFydFRpbWVsaW5lRHJpdmVuIiwgImF0dGFjaG1lbnQiLCAicGxhbiIsICJ0aW1lbGluZSIsICIjc3RhcnRUaW1lbGluZUZhbGxiYWNrIiwgInRpbWluZyIsICIjYnVpbGRUaW1pbmciLCAiYW5pbWF0aW9uIiwgIiNidWlsZEtleWZyYW1lcyIsICJzdGVwcyIsICIjcmVzb2x2ZVN0ZXAiLCAic2Nyb2xsZXIiLCAicmFmSWQiLCAiY29tcHV0ZVByb2dyZXNzIiwgInZwIiwgInJlY3QiLCAidG90YWwiLCAibWF4IiwgImxpc3RlblRhcmdldCIsICJzdGVwIiwgIm9mZnNldHMiLCAiZWFzaW5nIiwgImZyYW1lIiwgInN0YXJ0IiwgIiN0cmFja1Byb2dyZXNzIiwgIiN3aXJlVHJpZ2dlciIsICJyZXZlcnNlT25FeGl0IiwgInBsYXlGb3J3YXJkIiwgInBsYXlCYWNrd2FyZCIsICJlbnRlciIsICJsZWF2ZSIsICJvbkVudGVyIiwgIm9uTGVhdmUiLCAiZm9yd2FyZCIsICJvbkNsaWNrIiwgImFwcGx5IiwgInVuc3Vic2NyaWJlIiwgImV2ZW50TmFtZSIsICJhdHRyIiwgIndhbnRQcmVzZW50IiwgIm9uRXZlbnQiLCAiZXYiLCAibW8iLCAiI2VhY2giLCAiYXQiLCAicmF0ZSIsICJhbmltYXRhYmxlIiwgImlzQW5pbWF0YWJsZVZhbHVlIiwgInN0eWxlVGVtcGxhdGVJZCIsICJyZWFkUmVhY3RpdmVOdW1iZXIiLCAic2xvdCIsICJnZXRSZWFjdGl2ZUluaXRpYWxOdW1iZXIiLCAicmVwbGFjZVR5cGVkTWFya2VycyIsICJzbG90cyIsICJpc0RpcmVjdFNsb3RWYWx1ZSIsICJlc2NhcGVkTWFya2VyIiwgInNlcmlhbGl6ZUFuaW1hdGFibGVDc3NWYWx1ZSIsICJpc0RpcmVjdFNsb3RVbml0UHJvZHVjdCIsICJlc2NhcGVkVW5pdCIsICJzZXRQYXJzZWRUeXBlZFZhbHVlIiwgInN0eWxlTWFwIiwgInRva2VuaXplTnVtZXJpY0NTUyIsICJOdW1lcmljVHlwZWRPTVBhcnNlciIsICJyZWFjdGl2ZUJ5TWFya2VyIiwgInR5cGVkQnlNYXJrZXIiLCAicmVhY3RpdmUiLCAiY2hlY2twb2ludCIsICJyaHMiLCAibGVhZiIsICJ0eXBlZCIsICJidWlsZE51bWVyaWNUeXBlZE9NVHJlZSIsICJyZWFjdGl2ZVNsb3RzIiwgInR5cGVkU2xvdHMiLCAiaXNUcmFuc2Zvcm1TdHlsZVByb3BlcnR5IiwgImJ1aWxkVHJhbnNmb3JtVHlwZWRPTVRyZWUiLCAibGVhdmVzIiwgInplcm9QeCIsICJvbmVOdW1iZXIiLCAiY29uc3VtZSIsICJjb25zdW1lU3ltYm9sIiwgInBhcnNlQXJndW1lbnQiLCAic2xpY2UiLCAicGFyc2VBcmd1bWVudExpc3QiLCAiY3JlYXRlQ29tcG9uZW50IiwgImN0b3IiLCAiY2xhc3NOYW1lIiwgIkN0b3IiLCAiVHJhbnNsYXRlIiwgIlNjYWxlIiwgIlJvdGF0ZSIsICJTa2V3IiwgIkNTU1RyYW5zZm9ybVZhbHVlQ3RvciIsICJidWlsZFR5cGVkT01TdHlsZVZhbHVlIiwgImFkZE11dGFibGVMZWF2ZXMiLCAiYXR0YWNoTGVhZlRhcmdldHMiLCAiYXBwbHlTdHlsZVRlbXBsYXRlIiwgInZhcmlhYmxlcyIsICJhbmltYXRhYmxlU2xvdHMiLCAicHJvYmUiLCAibXV0YWJsZUxlYXZlcyIsICJyZXF1aXJlZENTU1ZhcmlhYmxlcyIsICJzdWJzY3JpcHRpb25zIiwgInByb3BlcnR5TW9kZU93bmVkIiwgInBhcnNlZFZhbHVlIiwgImluaXRpYWxOdW1iZXIiLCAiZW5zdXJlUmVnaXN0ZXJlZE51bWJlclByb3BlcnR5IiwgInByaW9yaXR5IiwgInVzZWRUeXBlZFNsb3RzIiwgInVzZWRSZWFjdGl2ZVNsb3RzIiwgImNhblVzZVR5cGVkT00iLCAiYXBwbGllZFRocm91Z2hUeXBlZE9NIiwgImRpcmVjdFNsb3QiLCAibGlua2VkVmFsdWUiLCAiQ1NTTWF0aFByb2R1Y3RDdG9yIiwgInJlY29uc3RydWN0ZWQiLCAibmVlZHNDU1NWYXJpYWJsZSIsICJzdWJzY3JpcHRpb24iLCAibmV4dFZhbHVlIiwgImRpcnR5Um9vdHMiLCAicHJvcGVydHlOYW1lIiwgImNvbXBsaWxlU3RhdGljQ1NTVGV4dCIsICJmb3JSZXR1cm4iLCAicHJvcGVydGllcyIsICJTIiwgInN0cmluZ3MiLCAidGVtcGxhdGVJZCIsICJjb25zdW1lZCIsICJuZXh0VGV4dCIsICJhdHRhY2hlZFVuaXQiLCAiaW5pdGlhbFZhbHVlIiwgInNwbGl0SW5saW5lU3R5bGVQbGFjZWhvbGRlcnMiLCAiYXR0cmlidXRlcyIsICJwYXR0ZXJuIiwgImF0dHJpYnV0ZUluZGV4IiwgImpvaW5TdGF0aWNJbmxpbmVTdHlsZSIsICJjb21waWxlSW5saW5lU3R5bGVBdHRyaWJ1dGUiLCAiYmluZFN0eWxlIiwgInN0eWxlZCIsICJwYXJzZVByb3BlcnR5TGlzdCIsICJmcm9tS2V5ZnJhbWVzIiwgImZyb21TdHJpbmciLCAiJHBhaXIiLCAicGFyc2VBbmltYXRpb25UZW1wbGF0ZSIsICJmdWxsVGV4dCIsICJ2YWx1ZVRleHQiLCAic2xvdE1hdGNoIiwgInNsb3RWYWx1ZSIsICJwcm9jZXNzQW5pbWF0aW9uVmFsdWVzIiwgInJlc29sdmVkIiwgInJlYWN0aXZlSW5kaWNlcyIsICJoYXNSZWFjdGl2ZSIsICJidWlsZFdlYkFuaW1hdGlvbktleWZyYW1lcyIsICJnbG9iYWxPZmZzZXRzIiwgInByb3BlcnR5TGlzdCIsICJtYXhMZW5ndGgiLCAiXyIsICJmcmFtZXMiLCAia2ViYWJQcm9wIiwgImJ1aWxkQW5pbWF0aW9uVGltaW5nIiwgImR1cmF0aW9uIiwgImRlbGF5IiwgIml0ZXJhdGlvbnMiLCAiY3JlYXRlUmVhY3RpdmVBbmltYXRpb24iLCAicmVhY3RpdmVWYWx1ZSIsICJuZXdGcmFtZXMiLCAiY3VycmVudFRpbWUiLCAic3ViIiwgIkEiLCAiZG9BbmltYXRpb24iLCAiY29uZmlnIiwgImtleWZyYW1lcyIsICJjYW5BbmltYXRlIiwgImFuaW1hdGUiLCAicmVjb3JkIiwgImRlZmluZUFuaW1hdGlvbiIsICJzZXF1ZW5jZUFuaW1hdGlvbnMiLCAic2VxdWVuY2UiLCAicGFyYWxsZWxBbmltYXRpb25zIiwgImFuaW1hdGlvbnMiLCAiY2xlYW51cCIsICJzdGFnZ2VyQW5pbWF0aW9uIiwgImVsZW1lbnRzIiwgInN0YWdnZXJEZWxheSIsICJpc1JlYWN0aXZlVHJpZ2dlciIsICJhc1Byb3BlcnR5TGlzdCIsICJrZiIsICJzZXJpYWxpemVWYWx1ZSIsICJpc0VsZW1lbnQiLCAiY29tcGlsZUtleWZyYW1lc0NzcyIsICJkZWNscyIsICJwY3QiLCAiY29tcGlsZVRyaWdnZXJDc3MiLCAiY29tcGlsZWQiLCAia2luZCIsICJyZXNvbHZlQ3NzQW5pbWF0aW9uVGFyZ2V0IiwgImRlY2xhcmF0aW9uc1RvVGV4dCIsICJiaW5kQ3NzQW5pbWF0aW9uIiwgImtleWZyYW1lc1J1bGUiLCAiY29tcGFuaW9uVGV4dCIsICJjb21wYW5pb25JbmRleCIsICJjb21wYW5pb25SdWxlIiwgImRlbGV0ZUtleWZyYW1lc0Zyb20iLCAic2hlZXRIb3N0IiwgImRlYWQiLCAibmV4dEhvc3RDb3VudCIsICJsZWZ0b3ZlciIsICJQb2x5ZmlsbEN1c3RvbUV2ZW50IiwgImluaXQiLCAiaGFzUGF5bG9hZCIsICJyZWR1Y2VkIiwgImRpc3BhdGNoTGlmZWN5Y2xlRXZlbnQiLCAid2FpdEVsZW1lbnRBbmltYXRpb25zIiwgInJlc29sdmUiLCAiaXNSZWNvcmRQcm9wZXJ0aWVzIiwgImZsaWdodHMiLCAic3RhcnRQbGF5ZXIiLCAiZXJyIiwgIm1zZyIsICJwbGF5IiwgImJlZm9yZSIsICJhZnRlciIsICJwcmlvciIsICJjYW5jZWxsZWQiLCAic2V0dGxlIiwgImFib3J0ZWQiLCAicGxheWVyIiwgImZsaWdodCIsICJpbmVydFN0YXRlcyIsICJzYXZlSW5lcnRTdGF0ZSIsICJyZXN0b3JlRnJvbUluZXJ0U3RhdGUiLCAic3RhdGUiLCAiYXBwZWFyIiwgImRpc2FwcGVhciIsICJkZWNvclNob3ciLCAiZGVjb3JIaWRlIiwgImluaXRWaXNpYmlsaXR5IiwgIlJPT1QiLCAibXV0YXRpb24iLCAiaGlkZGVuIl0KfQo=
