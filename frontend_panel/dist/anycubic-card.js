!function (t) {
  var e = function (t, i) {
    return e = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, e) {
      t.__proto__ = e;
    } || function (t, e) {
      for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
    }, e(t, i);
  };
  function i(t, i) {
    if ("function" != typeof i && null !== i) throw new TypeError("Class extends value " + String(i) + " is not a constructor or null");
    function r() {
      this.constructor = t;
    }
    e(t, i), t.prototype = null === i ? Object.create(i) : (r.prototype = i.prototype, new r());
  }
  var r = function () {
    return r = Object.assign || function (t) {
      for (var e, i = 1, r = arguments.length; i < r; i++) for (var a in e = arguments[i]) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
      return t;
    }, r.apply(this, arguments);
  };
  function a(t, e, i, r) {
    var a,
      n = arguments.length,
      s = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, r);else for (var o = t.length - 1; o >= 0; o--) (a = t[o]) && (s = (n < 3 ? a(s) : n > 3 ? a(e, i, s) : a(e, i)) || s);
    return n > 3 && s && Object.defineProperty(e, i, s), s;
  }
  function n(t, e, i) {
    if (i || 2 === arguments.length) for (var r, a = 0, n = e.length; a < n; a++) !r && a in e || (r || (r = Array.prototype.slice.call(e, 0, a)), r[a] = e[a]);
    return t.concat(r || Array.prototype.slice.call(e));
  }
  "function" == typeof SuppressedError && SuppressedError;
  /**
       * @license
       * Copyright 2019 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const s = globalThis,
    o = s.ShadowRoot && (void 0 === s.ShadyCSS || s.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype,
    l = Symbol(),
    c = new WeakMap();
  class d {
    constructor(t, e, i) {
      if (this._$cssResult$ = !0, i !== l) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t, this.t = e;
    }
    get styleSheet() {
      let t = this.o;
      const e = this.t;
      if (o && void 0 === t) {
        const i = void 0 !== e && 1 === e.length;
        i && (t = c.get(e)), void 0 === t && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && c.set(e, t));
      }
      return t;
    }
    toString() {
      return this.cssText;
    }
  }
  const h = t => new d("string" == typeof t ? t : t + "", void 0, l),
    p = (t, ...e) => {
      const i = 1 === t.length ? t[0] : e.reduce((e, i, r) => e + (t => {
        if (!0 === t._$cssResult$) return t.cssText;
        if ("number" == typeof t) return t;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(i) + t[r + 1], t[0]);
      return new d(i, t, l);
    },
    u = o ? t => t : t => t instanceof CSSStyleSheet ? (t => {
      let e = "";
      for (const i of t.cssRules) e += i.cssText;
      return h(e);
    })(t) : t
    /**
         * @license
         * Copyright 2017 Google LLC
         * SPDX-License-Identifier: BSD-3-Clause
         */,
    {
      is: g,
      defineProperty: b,
      getOwnPropertyDescriptor: m,
      getOwnPropertyNames: _,
      getOwnPropertySymbols: v,
      getPrototypeOf: f
    } = Object,
    y = globalThis,
    w = y.trustedTypes,
    x = w ? w.emptyScript : "",
    $ = y.reactiveElementPolyfillSupport,
    E = (t, e) => t,
    C = {
      toAttribute(t, e) {
        switch (e) {
          case Boolean:
            t = t ? x : null;
            break;
          case Object:
          case Array:
            t = null == t ? t : JSON.stringify(t);
        }
        return t;
      },
      fromAttribute(t, e) {
        let i = t;
        switch (e) {
          case Boolean:
            i = null !== t;
            break;
          case Number:
            i = null === t ? null : Number(t);
            break;
          case Object:
          case Array:
            try {
              i = JSON.parse(t);
            } catch (t) {
              i = null;
            }
        }
        return i;
      }
    },
    S = (t, e) => !g(t, e),
    k = {
      attribute: !0,
      type: String,
      converter: C,
      reflect: !1,
      hasChanged: S
    };
  Symbol.metadata ??= Symbol("metadata"), y.litPropertyMetadata ??= new WeakMap();
  class A extends HTMLElement {
    static addInitializer(t) {
      this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t, e = k) {
      if (e.state && (e.attribute = !1), this._$Ei(), this.elementProperties.set(t, e), !e.noAccessor) {
        const i = Symbol(),
          r = this.getPropertyDescriptor(t, i, e);
        void 0 !== r && b(this.prototype, t, r);
      }
    }
    static getPropertyDescriptor(t, e, i) {
      const {
        get: r,
        set: a
      } = m(this.prototype, t) ?? {
        get() {
          return this[e];
        },
        set(t) {
          this[e] = t;
        }
      };
      return {
        get() {
          return r?.call(this);
        },
        set(e) {
          const n = r?.call(this);
          a.call(this, e), this.requestUpdate(t, n, i);
        },
        configurable: !0,
        enumerable: !0
      };
    }
    static getPropertyOptions(t) {
      return this.elementProperties.get(t) ?? k;
    }
    static _$Ei() {
      if (this.hasOwnProperty(E("elementProperties"))) return;
      const t = f(this);
      t.finalize(), void 0 !== t.l && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(E("finalized"))) return;
      if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(E("properties"))) {
        const t = this.properties,
          e = [..._(t), ...v(t)];
        for (const i of e) this.createProperty(i, t[i]);
      }
      const t = this[Symbol.metadata];
      if (null !== t) {
        const e = litPropertyMetadata.get(t);
        if (void 0 !== e) for (const [t, i] of e) this.elementProperties.set(t, i);
      }
      this._$Eh = new Map();
      for (const [t, e] of this.elementProperties) {
        const i = this._$Eu(t, e);
        void 0 !== i && this._$Eh.set(i, t);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(t) {
      const e = [];
      if (Array.isArray(t)) {
        const i = new Set(t.flat(1 / 0).reverse());
        for (const t of i) e.unshift(u(t));
      } else void 0 !== t && e.push(u(t));
      return e;
    }
    static _$Eu(t, e) {
      const i = e.attribute;
      return !1 === i ? void 0 : "string" == typeof i ? i : "string" == typeof t ? t.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise(t => this.enableUpdating = t), this._$AL = new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(t => t(this));
    }
    addController(t) {
      (this._$EO ??= new Set()).add(t), void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.();
    }
    removeController(t) {
      this._$EO?.delete(t);
    }
    _$E_() {
      const t = new Map(),
        e = this.constructor.elementProperties;
      for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
      t.size > 0 && (this._$Ep = t);
    }
    createRenderRoot() {
      const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return ((t, e) => {
        if (o) t.adoptedStyleSheets = e.map(t => t instanceof CSSStyleSheet ? t : t.styleSheet);else for (const i of e) {
          const e = document.createElement("style"),
            r = s.litNonce;
          void 0 !== r && e.setAttribute("nonce", r), e.textContent = i.cssText, t.appendChild(e);
        }
      })(t, this.constructor.elementStyles), t;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(t => t.hostConnected?.());
    }
    enableUpdating(t) {}
    disconnectedCallback() {
      this._$EO?.forEach(t => t.hostDisconnected?.());
    }
    attributeChangedCallback(t, e, i) {
      this._$AK(t, i);
    }
    _$EC(t, e) {
      const i = this.constructor.elementProperties.get(t),
        r = this.constructor._$Eu(t, i);
      if (void 0 !== r && !0 === i.reflect) {
        const a = (void 0 !== i.converter?.toAttribute ? i.converter : C).toAttribute(e, i.type);
        this._$Em = t, null == a ? this.removeAttribute(r) : this.setAttribute(r, a), this._$Em = null;
      }
    }
    _$AK(t, e) {
      const i = this.constructor,
        r = i._$Eh.get(t);
      if (void 0 !== r && this._$Em !== r) {
        const t = i.getPropertyOptions(r),
          a = "function" == typeof t.converter ? {
            fromAttribute: t.converter
          } : void 0 !== t.converter?.fromAttribute ? t.converter : C;
        this._$Em = r, this[r] = a.fromAttribute(e, t.type), this._$Em = null;
      }
    }
    requestUpdate(t, e, i) {
      if (void 0 !== t) {
        if (i ??= this.constructor.getPropertyOptions(t), !(i.hasChanged ?? S)(this[t], e)) return;
        this.P(t, e, i);
      }
      !1 === this.isUpdatePending && (this._$ES = this._$ET());
    }
    P(t, e, i) {
      this._$AL.has(t) || this._$AL.set(t, e), !0 === i.reflect && this._$Em !== t && (this._$Ej ??= new Set()).add(t);
    }
    async _$ET() {
      this.isUpdatePending = !0;
      try {
        await this._$ES;
      } catch (t) {
        Promise.reject(t);
      }
      const t = this.scheduleUpdate();
      return null != t && (await t), !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [t, e] of this._$Ep) this[t] = e;
          this._$Ep = void 0;
        }
        const t = this.constructor.elementProperties;
        if (t.size > 0) for (const [e, i] of t) !0 !== i.wrapped || this._$AL.has(e) || void 0 === this[e] || this.P(e, this[e], i);
      }
      let t = !1;
      const e = this._$AL;
      try {
        t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach(t => t.hostUpdate?.()), this.update(e)) : this._$EU();
      } catch (e) {
        throw t = !1, this._$EU(), e;
      }
      t && this._$AE(e);
    }
    willUpdate(t) {}
    _$AE(t) {
      this._$EO?.forEach(t => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
    }
    _$EU() {
      this._$AL = new Map(), this.isUpdatePending = !1;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t) {
      return !0;
    }
    update(t) {
      this._$Ej &&= this._$Ej.forEach(t => this._$EC(t, this[t])), this._$EU();
    }
    updated(t) {}
    firstUpdated(t) {}
  }
  A.elementStyles = [], A.shadowRootOptions = {
    mode: "open"
  }, A[E("elementProperties")] = new Map(), A[E("finalized")] = new Map(), $?.({
    ReactiveElement: A
  }), (y.reactiveElementVersions ??= []).push("2.0.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const P = globalThis,
    T = P.trustedTypes,
    M = T ? T.createPolicy("lit-html", {
      createHTML: t => t
    }) : void 0,
    H = "$lit$",
    I = `lit$${Math.random().toFixed(9).slice(2)}$`,
    L = "?" + I,
    F = `<${L}>`,
    B = document,
    D = () => B.createComment(""),
    z = t => null === t || "object" != typeof t && "function" != typeof t,
    O = Array.isArray,
    N = t => O(t) || "function" == typeof t?.[Symbol.iterator],
    j = "[ \t\n\f\r]",
    U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
    V = /-->/g,
    R = />/g,
    G = RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"),
    Z = /'/g,
    K = /"/g,
    Y = /^(?:script|style|textarea|title)$/i,
    q = t => (e, ...i) => ({
      _$litType$: t,
      strings: e,
      values: i
    }),
    W = q(1),
    X = q(2),
    Q = Symbol.for("lit-noChange"),
    J = Symbol.for("lit-nothing"),
    tt = new WeakMap(),
    et = B.createTreeWalker(B, 129);
  function it(t, e) {
    if (!Array.isArray(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== M ? M.createHTML(e) : e;
  }
  const rt = (t, e) => {
    const i = t.length - 1,
      r = [];
    let a,
      n = 2 === e ? "<svg>" : "",
      s = U;
    for (let e = 0; e < i; e++) {
      const i = t[e];
      let o,
        l,
        c = -1,
        d = 0;
      for (; d < i.length && (s.lastIndex = d, l = s.exec(i), null !== l);) d = s.lastIndex, s === U ? "!--" === l[1] ? s = V : void 0 !== l[1] ? s = R : void 0 !== l[2] ? (Y.test(l[2]) && (a = RegExp("</" + l[2], "g")), s = G) : void 0 !== l[3] && (s = G) : s === G ? ">" === l[0] ? (s = a ?? U, c = -1) : void 0 === l[1] ? c = -2 : (c = s.lastIndex - l[2].length, o = l[1], s = void 0 === l[3] ? G : '"' === l[3] ? K : Z) : s === K || s === Z ? s = G : s === V || s === R ? s = U : (s = G, a = void 0);
      const h = s === G && t[e + 1].startsWith("/>") ? " " : "";
      n += s === U ? i + F : c >= 0 ? (r.push(o), i.slice(0, c) + H + i.slice(c) + I + h) : i + I + (-2 === c ? e : h);
    }
    return [it(t, n + (t[i] || "<?>") + (2 === e ? "</svg>" : "")), r];
  };
  class at {
    constructor({
      strings: t,
      _$litType$: e
    }, i) {
      let r;
      this.parts = [];
      let a = 0,
        n = 0;
      const s = t.length - 1,
        o = this.parts,
        [l, c] = rt(t, e);
      if (this.el = at.createElement(l, i), et.currentNode = this.el.content, 2 === e) {
        const t = this.el.content.firstChild;
        t.replaceWith(...t.childNodes);
      }
      for (; null !== (r = et.nextNode()) && o.length < s;) {
        if (1 === r.nodeType) {
          if (r.hasAttributes()) for (const t of r.getAttributeNames()) if (t.endsWith(H)) {
            const e = c[n++],
              i = r.getAttribute(t).split(I),
              s = /([.?@])?(.*)/.exec(e);
            o.push({
              type: 1,
              index: a,
              name: s[2],
              strings: i,
              ctor: "." === s[1] ? ct : "?" === s[1] ? dt : "@" === s[1] ? ht : lt
            }), r.removeAttribute(t);
          } else t.startsWith(I) && (o.push({
            type: 6,
            index: a
          }), r.removeAttribute(t));
          if (Y.test(r.tagName)) {
            const t = r.textContent.split(I),
              e = t.length - 1;
            if (e > 0) {
              r.textContent = T ? T.emptyScript : "";
              for (let i = 0; i < e; i++) r.append(t[i], D()), et.nextNode(), o.push({
                type: 2,
                index: ++a
              });
              r.append(t[e], D());
            }
          }
        } else if (8 === r.nodeType) if (r.data === L) o.push({
          type: 2,
          index: a
        });else {
          let t = -1;
          for (; -1 !== (t = r.data.indexOf(I, t + 1));) o.push({
            type: 7,
            index: a
          }), t += I.length - 1;
        }
        a++;
      }
    }
    static createElement(t, e) {
      const i = B.createElement("template");
      return i.innerHTML = t, i;
    }
  }
  function nt(t, e, i = t, r) {
    if (e === Q) return e;
    let a = void 0 !== r ? i._$Co?.[r] : i._$Cl;
    const n = z(e) ? void 0 : e._$litDirective$;
    return a?.constructor !== n && (a?._$AO?.(!1), void 0 === n ? a = void 0 : (a = new n(t), a._$AT(t, i, r)), void 0 !== r ? (i._$Co ??= [])[r] = a : i._$Cl = a), void 0 !== a && (e = nt(t, a._$AS(t, e.values), a, r)), e;
  }
  class st {
    constructor(t, e) {
      this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t) {
      const {
          el: {
            content: e
          },
          parts: i
        } = this._$AD,
        r = (t?.creationScope ?? B).importNode(e, !0);
      et.currentNode = r;
      let a = et.nextNode(),
        n = 0,
        s = 0,
        o = i[0];
      for (; void 0 !== o;) {
        if (n === o.index) {
          let e;
          2 === o.type ? e = new ot(a, a.nextSibling, this, t) : 1 === o.type ? e = new o.ctor(a, o.name, o.strings, this, t) : 6 === o.type && (e = new pt(a, this, t)), this._$AV.push(e), o = i[++s];
        }
        n !== o?.index && (a = et.nextNode(), n++);
      }
      return et.currentNode = B, r;
    }
    p(t) {
      let e = 0;
      for (const i of this._$AV) void 0 !== i && (void 0 !== i.strings ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
    }
  }
  class ot {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, e, i, r) {
      this.type = 2, this._$AH = J, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = r, this._$Cv = r?.isConnected ?? !0;
    }
    get parentNode() {
      let t = this._$AA.parentNode;
      const e = this._$AM;
      return void 0 !== e && 11 === t?.nodeType && (t = e.parentNode), t;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t, e = this) {
      t = nt(this, t, e), z(t) ? t === J || null == t || "" === t ? (this._$AH !== J && this._$AR(), this._$AH = J) : t !== this._$AH && t !== Q && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : N(t) ? this.k(t) : this._(t);
    }
    S(t) {
      return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
      this._$AH !== t && (this._$AR(), this._$AH = this.S(t));
    }
    _(t) {
      this._$AH !== J && z(this._$AH) ? this._$AA.nextSibling.data = t : this.T(B.createTextNode(t)), this._$AH = t;
    }
    $(t) {
      const {
          values: e,
          _$litType$: i
        } = t,
        r = "number" == typeof i ? this._$AC(t) : (void 0 === i.el && (i.el = at.createElement(it(i.h, i.h[0]), this.options)), i);
      if (this._$AH?._$AD === r) this._$AH.p(e);else {
        const t = new st(r, this),
          i = t.u(this.options);
        t.p(e), this.T(i), this._$AH = t;
      }
    }
    _$AC(t) {
      let e = tt.get(t.strings);
      return void 0 === e && tt.set(t.strings, e = new at(t)), e;
    }
    k(t) {
      O(this._$AH) || (this._$AH = [], this._$AR());
      const e = this._$AH;
      let i,
        r = 0;
      for (const a of t) r === e.length ? e.push(i = new ot(this.S(D()), this.S(D()), this, this.options)) : i = e[r], i._$AI(a), r++;
      r < e.length && (this._$AR(i && i._$AB.nextSibling, r), e.length = r);
    }
    _$AR(t = this._$AA.nextSibling, e) {
      for (this._$AP?.(!1, !0, e); t && t !== this._$AB;) {
        const e = t.nextSibling;
        t.remove(), t = e;
      }
    }
    setConnected(t) {
      void 0 === this._$AM && (this._$Cv = t, this._$AP?.(t));
    }
  }
  class lt {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t, e, i, r, a) {
      this.type = 1, this._$AH = J, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = a, i.length > 2 || "" !== i[0] || "" !== i[1] ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = J;
    }
    _$AI(t, e = this, i, r) {
      const a = this.strings;
      let n = !1;
      if (void 0 === a) t = nt(this, t, e, 0), n = !z(t) || t !== this._$AH && t !== Q, n && (this._$AH = t);else {
        const r = t;
        let s, o;
        for (t = a[0], s = 0; s < a.length - 1; s++) o = nt(this, r[i + s], e, s), o === Q && (o = this._$AH[s]), n ||= !z(o) || o !== this._$AH[s], o === J ? t = J : t !== J && (t += (o ?? "") + a[s + 1]), this._$AH[s] = o;
      }
      n && !r && this.j(t);
    }
    j(t) {
      t === J ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
  }
  class ct extends lt {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t) {
      this.element[this.name] = t === J ? void 0 : t;
    }
  }
  class dt extends lt {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t) {
      this.element.toggleAttribute(this.name, !!t && t !== J);
    }
  }
  class ht extends lt {
    constructor(t, e, i, r, a) {
      super(t, e, i, r, a), this.type = 5;
    }
    _$AI(t, e = this) {
      if ((t = nt(this, t, e, 0) ?? J) === Q) return;
      const i = this._$AH,
        r = t === J && i !== J || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive,
        a = t !== J && (i === J || r);
      r && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
    }
    handleEvent(t) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
    }
  }
  class pt {
    constructor(t, e, i) {
      this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t) {
      nt(this, t);
    }
  }
  const ut = {
      P: H,
      A: I,
      C: L,
      M: 1,
      L: rt,
      R: st,
      D: N,
      V: nt,
      I: ot,
      H: lt,
      N: dt,
      U: ht,
      B: ct,
      F: pt
    },
    gt = P.litHtmlPolyfillSupport;
  gt?.(at, ot), (P.litHtmlVersions ??= []).push("3.1.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  class bt extends A {
    constructor() {
      super(...arguments), this.renderOptions = {
        host: this
      }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t.firstChild, t;
    }
    update(t) {
      const e = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ((t, e, i) => {
        const r = i?.renderBefore ?? e;
        let a = r._$litPart$;
        if (void 0 === a) {
          const t = i?.renderBefore ?? null;
          r._$litPart$ = a = new ot(e.insertBefore(D(), t), t, void 0, i ?? {});
        }
        return a._$AI(t), a;
      })(e, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(!0);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(!1);
    }
    render() {
      return Q;
    }
  }
  bt._$litElement$ = !0, bt.finalized = !0, globalThis.litElementHydrateSupport?.({
    LitElement: bt
  });
  const mt = globalThis.litElementPolyfillSupport;
  mt?.({
    LitElement: bt
  }), (globalThis.litElementVersions ??= []).push("4.0.6");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const _t = {
      attribute: !0,
      type: String,
      converter: C,
      reflect: !1,
      hasChanged: S
    },
    vt = (t = _t, e, i) => {
      const {
        kind: r,
        metadata: a
      } = i;
      let n = globalThis.litPropertyMetadata.get(a);
      if (void 0 === n && globalThis.litPropertyMetadata.set(a, n = new Map()), n.set(i.name, t), "accessor" === r) {
        const {
          name: r
        } = i;
        return {
          set(i) {
            const a = e.get.call(this);
            e.set.call(this, i), this.requestUpdate(r, a, t);
          },
          init(e) {
            return void 0 !== e && this.P(r, void 0, t), e;
          }
        };
      }
      if ("setter" === r) {
        const {
          name: r
        } = i;
        return function (i) {
          const a = this[r];
          e.call(this, i), this.requestUpdate(r, a, t);
        };
      }
      throw Error("Unsupported decorator location: " + r);
    };
  function ft(t) {
    return (e, i) => "object" == typeof i ? vt(t, e, i) : ((t, e, i) => {
      const r = e.hasOwnProperty(i);
      return e.constructor.createProperty(i, r ? {
        ...t,
        wrapped: !0
      } : t), r ? Object.getOwnPropertyDescriptor(e, i) : void 0;
    })(t, e, i);
  }
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function yt(t) {
    return ft({
      ...t,
      state: !0,
      attribute: !1
    });
  }
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const wt = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && "object" != typeof e && Object.defineProperty(t, e, i), i)
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */;
  function xt(t, e) {
    return (i, r, a) => {
      const n = e => e.renderRoot?.querySelector(t) ?? null;
      if (e) {
        const {
          get: t,
          set: e
        } = "object" == typeof r ? i : a ?? (() => {
          const t = Symbol();
          return {
            get() {
              return this[t];
            },
            set(e) {
              this[t] = e;
            }
          };
        })();
        return wt(i, r, {
          get() {
            let i = t.call(this);
            return void 0 === i && (i = n(this), (null !== i || this.hasUpdated) && e.call(this, i)), i;
          }
        });
      }
      return wt(i, r, {
        get() {
          return n(this);
        }
      });
    };
  }
  const $t = t => e => "function" == typeof e ? ((t, e) => (window.customElements.get(t) || window.customElements.define(t, e), e))(t, e) : ((t, e) => {
    const {
      kind: i,
      elements: r
    } = e;
    return {
      kind: i,
      elements: r,
      finisher(e) {
        window.customElements.get(t) || window.customElements.define(t, e);
      }
    };
  })(t, e);
  var Et, Ct, St, kt, At, Pt;
  !function (t) {
    t.ETA = "ETA", t.Elapsed = "Elapsed", t.Remaining = "Remaining";
  }(Et || (Et = {})), function (t) {
    t.F = "F", t.C = "C";
  }(Ct || (Ct = {})), function (t) {
    t.Status = "Status", t.PrinterOnline = "Online", t.Availability = "Availability", t.ProjectName = "Project", t.CurrentLayer = "Layer";
  }(St || (St = {})), function (t) {
    t.HotendCurrent = "Hotend", t.BedCurrent = "Bed", t.HotendTarget = "T Hotend", t.BedTarget = "T Bed", t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time", t.SpeedMode = "Speed Mode", t.FanSpeed = "Fan Speed";
  }(kt || (kt = {})), function (t) {
    t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time";
  }(At || (At = {})), function (t) {
    t.OnTime = "On Time", t.OffTime = "Off Time", t.BottomTime = "Bottom Time", t.ModelHeight = "Model Height", t.BottomLayers = "Bottom Layers", t.ZUpHeight = "Z Up Height", t.ZUpSpeed = "Z Up Speed", t.ZDownSpeed = "Z Down Speed";
  }(Pt || (Pt = {}));
  const Tt = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, Et), St), kt), At), Pt);
  var Mt, Ht, It, Lt, Ft;
  !function (t) {
    t.Auto = "auto", t.Camera = "camera", t.Preview = "preview", t.Printer = "printer", t.PrinterModel = "printer_model", t.None = "none";
  }(Mt || (Mt = {})), function (t) {
    t.Auto = "auto", t.KobraS1 = "kobra_s1", t.KobraS1Combo = "kobra_s1_combo", t.Kobra3 = "kobra_3", t.Resin = "resin", t.FDM = "fdm";
  }(Ht || (Ht = {})), function (t) {
    t.Filament = "filament", t.Move = "move", t.Insights = "insights";
  }(It || (It = {})), function (t) {
    t.PLA = "PLA", t.PETG = "PETG", t.ABS = "ABS", t.PACF = "PACF", t.PC = "PC", t.ASA = "ASA", t.HIPS = "HIPS", t.PA = "PA", t.PLA_SE = "PLA_SE";
  }(Lt || (Lt = {})), function (t) {
    t.PAUSE = "pause", t.RESUME = "resume", t.CANCEL = "cancel";
  }(Ft || (Ft = {}));
  const Bt = 6048e5,
    Dt = 864e5,
    zt = 6e4,
    Ot = 36e5,
    Nt = Symbol.for("constructDateFrom");
  function jt(t, e) {
    return "function" == typeof t ? t(e) : t && "object" == typeof t && Nt in t ? t[Nt](e) : t instanceof Date ? new t.constructor(e) : new Date(e);
  }
  function Ut(t, e) {
    return jt(e || t, t);
  }
  function Vt(t, e, i) {
    const {
        years: r = 0,
        months: a = 0,
        weeks: n = 0,
        days: s = 0,
        hours: o = 0,
        minutes: l = 0,
        seconds: c = 0
      } = e,
      d = Ut(t, i?.in),
      h = a || r ? function (t, e, i) {
        const r = Ut(t, i?.in);
        if (isNaN(e)) return jt(i?.in || t, NaN);
        if (!e) return r;
        const a = r.getDate(),
          n = jt(i?.in || t, r.getTime());
        return n.setMonth(r.getMonth() + e + 1, 0), a >= n.getDate() ? n : (r.setFullYear(n.getFullYear(), n.getMonth(), a), r);
      }(d, a + 12 * r) : d,
      p = s || n ? function (t, e, i) {
        const r = Ut(t, i?.in);
        return isNaN(e) ? jt(i?.in || t, NaN) : e ? (r.setDate(r.getDate() + e), r) : r;
      }(h, s + 7 * n) : h,
      u = 1e3 * (c + 60 * (l + 60 * o));
    return jt(i?.in || t, +p + u);
  }
  let Rt = {};
  function Gt() {
    return Rt;
  }
  function Zt(t, e) {
    const i = Gt(),
      r = e?.weekStartsOn ?? e?.locale?.options?.weekStartsOn ?? i.weekStartsOn ?? i.locale?.options?.weekStartsOn ?? 0,
      a = Ut(t, e?.in),
      n = a.getDay(),
      s = (n < r ? 7 : 0) + n - r;
    return a.setDate(a.getDate() - s), a.setHours(0, 0, 0, 0), a;
  }
  function Kt(t, e) {
    return Zt(t, {
      ...e,
      weekStartsOn: 1
    });
  }
  function Yt(t, e) {
    const i = Ut(t, e?.in),
      r = i.getFullYear(),
      a = jt(i, 0);
    a.setFullYear(r + 1, 0, 4), a.setHours(0, 0, 0, 0);
    const n = Kt(a),
      s = jt(i, 0);
    s.setFullYear(r, 0, 4), s.setHours(0, 0, 0, 0);
    const o = Kt(s);
    return i.getTime() >= n.getTime() ? r + 1 : i.getTime() >= o.getTime() ? r : r - 1;
  }
  function qt(t) {
    const e = Ut(t),
      i = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
    return i.setUTCFullYear(e.getFullYear()), +t - +i;
  }
  function Wt(t, ...e) {
    const i = jt.bind(null, t || e.find(t => "object" == typeof t));
    return e.map(i);
  }
  function Xt(t, e) {
    const i = Ut(t, e?.in);
    return i.setHours(0, 0, 0, 0), i;
  }
  function Qt(t, e, i) {
    const [r, a] = Wt(i?.in, t, e),
      n = Xt(r),
      s = Xt(a),
      o = +n - qt(n),
      l = +s - qt(s);
    return Math.round((o - l) / Dt);
  }
  function Jt(t, e) {
    const i = +Ut(t) - +Ut(e);
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function te(t) {
    return !(!((e = t) instanceof Date || "object" == typeof e && "[object Date]" === Object.prototype.toString.call(e)) && "number" != typeof t || isNaN(+Ut(t)));
    var e;
  }
  function ee(t, e) {
    const i = t.getFullYear() - e.getFullYear() || t.getMonth() - e.getMonth() || t.getDate() - e.getDate() || t.getHours() - e.getHours() || t.getMinutes() - e.getMinutes() || t.getSeconds() - e.getSeconds() || t.getMilliseconds() - e.getMilliseconds();
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function ie(t) {
    return e => {
      const i = (t ? Math[t] : Math.trunc)(e);
      return 0 === i ? 0 : i;
    };
  }
  function re(t, e) {
    return +Ut(t) - +Ut(e);
  }
  function ae(t, e) {
    const i = Ut(t, e?.in);
    return +function (t, e) {
      const i = Ut(t, e?.in);
      return i.setHours(23, 59, 59, 999), i;
    }(i, e) == +function (t, e) {
      const i = Ut(t, e?.in),
        r = i.getMonth();
      return i.setFullYear(i.getFullYear(), r + 1, 0), i.setHours(23, 59, 59, 999), i;
    }(i, e);
  }
  function ne(t, e, i) {
    const [r, a, n] = Wt(i?.in, t, t, e),
      s = Jt(a, n),
      o = Math.abs(function (t, e, i) {
        const [r, a] = Wt(i?.in, t, e);
        return 12 * (r.getFullYear() - a.getFullYear()) + (r.getMonth() - a.getMonth());
      }(a, n));
    if (o < 1) return 0;
    1 === a.getMonth() && a.getDate() > 27 && a.setDate(30), a.setMonth(a.getMonth() - s * o);
    let l = Jt(a, n) === -s;
    ae(r) && 1 === o && 1 === Jt(r, n) && (l = !1);
    const c = s * (o - +l);
    return 0 === c ? 0 : c;
  }
  function se(t, e, i) {
    const [r, a] = Wt(i?.in, t, e),
      n = Jt(r, a),
      s = Math.abs(function (t, e, i) {
        const [r, a] = Wt(i?.in, t, e);
        return r.getFullYear() - a.getFullYear();
      }(r, a));
    r.setFullYear(1584), a.setFullYear(1584);
    const o = n * (s - +(Jt(r, a) === -n));
    return 0 === o ? 0 : o;
  }
  const oe = {
    lessThanXSeconds: {
      one: "less than a second",
      other: "less than {{count}} seconds"
    },
    xSeconds: {
      one: "1 second",
      other: "{{count}} seconds"
    },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
      one: "less than a minute",
      other: "less than {{count}} minutes"
    },
    xMinutes: {
      one: "1 minute",
      other: "{{count}} minutes"
    },
    aboutXHours: {
      one: "about 1 hour",
      other: "about {{count}} hours"
    },
    xHours: {
      one: "1 hour",
      other: "{{count}} hours"
    },
    xDays: {
      one: "1 day",
      other: "{{count}} days"
    },
    aboutXWeeks: {
      one: "about 1 week",
      other: "about {{count}} weeks"
    },
    xWeeks: {
      one: "1 week",
      other: "{{count}} weeks"
    },
    aboutXMonths: {
      one: "about 1 month",
      other: "about {{count}} months"
    },
    xMonths: {
      one: "1 month",
      other: "{{count}} months"
    },
    aboutXYears: {
      one: "about 1 year",
      other: "about {{count}} years"
    },
    xYears: {
      one: "1 year",
      other: "{{count}} years"
    },
    overXYears: {
      one: "over 1 year",
      other: "over {{count}} years"
    },
    almostXYears: {
      one: "almost 1 year",
      other: "almost {{count}} years"
    }
  };
  function le(t) {
    return (e = {}) => {
      const i = e.width ? String(e.width) : t.defaultWidth;
      return t.formats[i] || t.formats[t.defaultWidth];
    };
  }
  const ce = {
      date: le({
        formats: {
          full: "EEEE, MMMM do, y",
          long: "MMMM do, y",
          medium: "MMM d, y",
          short: "MM/dd/yyyy"
        },
        defaultWidth: "full"
      }),
      time: le({
        formats: {
          full: "h:mm:ss a zzzz",
          long: "h:mm:ss a z",
          medium: "h:mm:ss a",
          short: "h:mm a"
        },
        defaultWidth: "full"
      }),
      dateTime: le({
        formats: {
          full: "{{date}} 'at' {{time}}",
          long: "{{date}} 'at' {{time}}",
          medium: "{{date}}, {{time}}",
          short: "{{date}}, {{time}}"
        },
        defaultWidth: "full"
      })
    },
    de = {
      lastWeek: "'last' eeee 'at' p",
      yesterday: "'yesterday at' p",
      today: "'today at' p",
      tomorrow: "'tomorrow at' p",
      nextWeek: "eeee 'at' p",
      other: "P"
    };
  function he(t) {
    return (e, i) => {
      let r;
      if ("formatting" === (i?.context ? String(i.context) : "standalone") && t.formattingValues) {
        const e = t.defaultFormattingWidth || t.defaultWidth,
          a = i?.width ? String(i.width) : e;
        r = t.formattingValues[a] || t.formattingValues[e];
      } else {
        const e = t.defaultWidth,
          a = i?.width ? String(i.width) : t.defaultWidth;
        r = t.values[a] || t.values[e];
      }
      return r[t.argumentCallback ? t.argumentCallback(e) : e];
    };
  }
  function pe(t) {
    return (e, i = {}) => {
      const r = i.width,
        a = r && t.matchPatterns[r] || t.matchPatterns[t.defaultMatchWidth],
        n = e.match(a);
      if (!n) return null;
      const s = n[0],
        o = r && t.parsePatterns[r] || t.parsePatterns[t.defaultParseWidth],
        l = Array.isArray(o) ? function (t, e) {
          for (let i = 0; i < t.length; i++) if (e(t[i])) return i;
          return;
        }(o, t => t.test(s)) : function (t, e) {
          for (const i in t) if (Object.prototype.hasOwnProperty.call(t, i) && e(t[i])) return i;
          return;
        }(o, t => t.test(s));
      let c;
      c = t.valueCallback ? t.valueCallback(l) : l, c = i.valueCallback ? i.valueCallback(c) : c;
      return {
        value: c,
        rest: e.slice(s.length)
      };
    };
  }
  var ue;
  const ge = {
    code: "en-US",
    formatDistance: (t, e, i) => {
      let r;
      const a = oe[t];
      return r = "string" == typeof a ? a : 1 === e ? a.one : a.other.replace("{{count}}", e.toString()), i?.addSuffix ? i.comparison && i.comparison > 0 ? "in " + r : r + " ago" : r;
    },
    formatLong: ce,
    formatRelative: (t, e, i, r) => de[t],
    localize: {
      ordinalNumber: (t, e) => {
        const i = Number(t),
          r = i % 100;
        if (r > 20 || r < 10) switch (r % 10) {
          case 1:
            return i + "st";
          case 2:
            return i + "nd";
          case 3:
            return i + "rd";
        }
        return i + "th";
      },
      era: he({
        values: {
          narrow: ["B", "A"],
          abbreviated: ["BC", "AD"],
          wide: ["Before Christ", "Anno Domini"]
        },
        defaultWidth: "wide"
      }),
      quarter: he({
        values: {
          narrow: ["1", "2", "3", "4"],
          abbreviated: ["Q1", "Q2", "Q3", "Q4"],
          wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
        },
        defaultWidth: "wide",
        argumentCallback: t => t - 1
      }),
      month: he({
        values: {
          narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        },
        defaultWidth: "wide"
      }),
      day: he({
        values: {
          narrow: ["S", "M", "T", "W", "T", "F", "S"],
          short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
          abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },
        defaultWidth: "wide"
      }),
      dayPeriod: he({
        values: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          }
        },
        defaultWidth: "wide",
        formattingValues: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          }
        },
        defaultFormattingWidth: "wide"
      })
    },
    match: {
      ordinalNumber: (ue = {
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: t => parseInt(t, 10)
      }, (t, e = {}) => {
        const i = t.match(ue.matchPattern);
        if (!i) return null;
        const r = i[0],
          a = t.match(ue.parsePattern);
        if (!a) return null;
        let n = ue.valueCallback ? ue.valueCallback(a[0]) : a[0];
        return n = e.valueCallback ? e.valueCallback(n) : n, {
          value: n,
          rest: t.slice(r.length)
        };
      }),
      era: pe({
        matchPatterns: {
          narrow: /^(b|a)/i,
          abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
          wide: /^(before christ|before common era|anno domini|common era)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/^b/i, /^(a|c)/i]
        },
        defaultParseWidth: "any"
      }),
      quarter: pe({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^q[1234]/i,
          wide: /^[1234](th|st|nd|rd)? quarter/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/1/i, /2/i, /3/i, /4/i]
        },
        defaultParseWidth: "any",
        valueCallback: t => t + 1
      }),
      month: pe({
        matchPatterns: {
          narrow: /^[jfmasond]/i,
          abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
          wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
          any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
        },
        defaultParseWidth: "any"
      }),
      day: pe({
        matchPatterns: {
          narrow: /^[smtwf]/i,
          short: /^(su|mo|tu|we|th|fr|sa)/i,
          abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
          wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
          any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
        },
        defaultParseWidth: "any"
      }),
      dayPeriod: pe({
        matchPatterns: {
          narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
          any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
        },
        defaultMatchWidth: "any",
        parsePatterns: {
          any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i
          }
        },
        defaultParseWidth: "any"
      })
    },
    options: {
      weekStartsOn: 0,
      firstWeekContainsDate: 1
    }
  };
  function be(t, e) {
    const i = Ut(t, e?.in),
      r = Qt(i, function (t, e) {
        const i = Ut(t, e?.in);
        return i.setFullYear(i.getFullYear(), 0, 1), i.setHours(0, 0, 0, 0), i;
      }(i));
    return r + 1;
  }
  function me(t, e) {
    const i = Ut(t, e?.in),
      r = +Kt(i) - +function (t, e) {
        const i = Yt(t, e),
          r = jt(e?.in || t, 0);
        return r.setFullYear(i, 0, 4), r.setHours(0, 0, 0, 0), Kt(r);
      }(i);
    return Math.round(r / Bt) + 1;
  }
  function _e(t, e) {
    const i = Ut(t, e?.in),
      r = i.getFullYear(),
      a = Gt(),
      n = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? a.firstWeekContainsDate ?? a.locale?.options?.firstWeekContainsDate ?? 1,
      s = jt(e?.in || t, 0);
    s.setFullYear(r + 1, 0, n), s.setHours(0, 0, 0, 0);
    const o = Zt(s, e),
      l = jt(e?.in || t, 0);
    l.setFullYear(r, 0, n), l.setHours(0, 0, 0, 0);
    const c = Zt(l, e);
    return +i >= +o ? r + 1 : +i >= +c ? r : r - 1;
  }
  function ve(t, e) {
    const i = Ut(t, e?.in),
      r = +Zt(i, e) - +function (t, e) {
        const i = Gt(),
          r = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1,
          a = _e(t, e),
          n = jt(e?.in || t, 0);
        return n.setFullYear(a, 0, r), n.setHours(0, 0, 0, 0), Zt(n, e);
      }(i, e);
    return Math.round(r / Bt) + 1;
  }
  function fe(t, e) {
    return (t < 0 ? "-" : "") + Math.abs(t).toString().padStart(e, "0");
  }
  const ye = {
      y(t, e) {
        const i = t.getFullYear(),
          r = i > 0 ? i : 1 - i;
        return fe("yy" === e ? r % 100 : r, e.length);
      },
      M(t, e) {
        const i = t.getMonth();
        return "M" === e ? String(i + 1) : fe(i + 1, 2);
      },
      d: (t, e) => fe(t.getDate(), e.length),
      a(t, e) {
        const i = t.getHours() / 12 >= 1 ? "pm" : "am";
        switch (e) {
          case "a":
          case "aa":
            return i.toUpperCase();
          case "aaa":
            return i;
          case "aaaaa":
            return i[0];
          default:
            return "am" === i ? "a.m." : "p.m.";
        }
      },
      h: (t, e) => fe(t.getHours() % 12 || 12, e.length),
      H: (t, e) => fe(t.getHours(), e.length),
      m: (t, e) => fe(t.getMinutes(), e.length),
      s: (t, e) => fe(t.getSeconds(), e.length),
      S(t, e) {
        const i = e.length,
          r = t.getMilliseconds();
        return fe(Math.trunc(r * Math.pow(10, i - 3)), e.length);
      }
    },
    we = "midnight",
    xe = "noon",
    $e = "morning",
    Ee = "afternoon",
    Ce = "evening",
    Se = "night",
    ke = {
      G: function (t, e, i) {
        const r = t.getFullYear() > 0 ? 1 : 0;
        switch (e) {
          case "G":
          case "GG":
          case "GGG":
            return i.era(r, {
              width: "abbreviated"
            });
          case "GGGGG":
            return i.era(r, {
              width: "narrow"
            });
          default:
            return i.era(r, {
              width: "wide"
            });
        }
      },
      y: function (t, e, i) {
        if ("yo" === e) {
          const e = t.getFullYear(),
            r = e > 0 ? e : 1 - e;
          return i.ordinalNumber(r, {
            unit: "year"
          });
        }
        return ye.y(t, e);
      },
      Y: function (t, e, i, r) {
        const a = _e(t, r),
          n = a > 0 ? a : 1 - a;
        if ("YY" === e) {
          return fe(n % 100, 2);
        }
        return "Yo" === e ? i.ordinalNumber(n, {
          unit: "year"
        }) : fe(n, e.length);
      },
      R: function (t, e) {
        return fe(Yt(t), e.length);
      },
      u: function (t, e) {
        return fe(t.getFullYear(), e.length);
      },
      Q: function (t, e, i) {
        const r = Math.ceil((t.getMonth() + 1) / 3);
        switch (e) {
          case "Q":
            return String(r);
          case "QQ":
            return fe(r, 2);
          case "Qo":
            return i.ordinalNumber(r, {
              unit: "quarter"
            });
          case "QQQ":
            return i.quarter(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "QQQQQ":
            return i.quarter(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.quarter(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      q: function (t, e, i) {
        const r = Math.ceil((t.getMonth() + 1) / 3);
        switch (e) {
          case "q":
            return String(r);
          case "qq":
            return fe(r, 2);
          case "qo":
            return i.ordinalNumber(r, {
              unit: "quarter"
            });
          case "qqq":
            return i.quarter(r, {
              width: "abbreviated",
              context: "standalone"
            });
          case "qqqqq":
            return i.quarter(r, {
              width: "narrow",
              context: "standalone"
            });
          default:
            return i.quarter(r, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      M: function (t, e, i) {
        const r = t.getMonth();
        switch (e) {
          case "M":
          case "MM":
            return ye.M(t, e);
          case "Mo":
            return i.ordinalNumber(r + 1, {
              unit: "month"
            });
          case "MMM":
            return i.month(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "MMMMM":
            return i.month(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.month(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      L: function (t, e, i) {
        const r = t.getMonth();
        switch (e) {
          case "L":
            return String(r + 1);
          case "LL":
            return fe(r + 1, 2);
          case "Lo":
            return i.ordinalNumber(r + 1, {
              unit: "month"
            });
          case "LLL":
            return i.month(r, {
              width: "abbreviated",
              context: "standalone"
            });
          case "LLLLL":
            return i.month(r, {
              width: "narrow",
              context: "standalone"
            });
          default:
            return i.month(r, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      w: function (t, e, i, r) {
        const a = ve(t, r);
        return "wo" === e ? i.ordinalNumber(a, {
          unit: "week"
        }) : fe(a, e.length);
      },
      I: function (t, e, i) {
        const r = me(t);
        return "Io" === e ? i.ordinalNumber(r, {
          unit: "week"
        }) : fe(r, e.length);
      },
      d: function (t, e, i) {
        return "do" === e ? i.ordinalNumber(t.getDate(), {
          unit: "date"
        }) : ye.d(t, e);
      },
      D: function (t, e, i) {
        const r = be(t);
        return "Do" === e ? i.ordinalNumber(r, {
          unit: "dayOfYear"
        }) : fe(r, e.length);
      },
      E: function (t, e, i) {
        const r = t.getDay();
        switch (e) {
          case "E":
          case "EE":
          case "EEE":
            return i.day(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "EEEEE":
            return i.day(r, {
              width: "narrow",
              context: "formatting"
            });
          case "EEEEEE":
            return i.day(r, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      e: function (t, e, i, r) {
        const a = t.getDay(),
          n = (a - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "e":
            return String(n);
          case "ee":
            return fe(n, 2);
          case "eo":
            return i.ordinalNumber(n, {
              unit: "day"
            });
          case "eee":
            return i.day(a, {
              width: "abbreviated",
              context: "formatting"
            });
          case "eeeee":
            return i.day(a, {
              width: "narrow",
              context: "formatting"
            });
          case "eeeeee":
            return i.day(a, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(a, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      c: function (t, e, i, r) {
        const a = t.getDay(),
          n = (a - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "c":
            return String(n);
          case "cc":
            return fe(n, e.length);
          case "co":
            return i.ordinalNumber(n, {
              unit: "day"
            });
          case "ccc":
            return i.day(a, {
              width: "abbreviated",
              context: "standalone"
            });
          case "ccccc":
            return i.day(a, {
              width: "narrow",
              context: "standalone"
            });
          case "cccccc":
            return i.day(a, {
              width: "short",
              context: "standalone"
            });
          default:
            return i.day(a, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      i: function (t, e, i) {
        const r = t.getDay(),
          a = 0 === r ? 7 : r;
        switch (e) {
          case "i":
            return String(a);
          case "ii":
            return fe(a, e.length);
          case "io":
            return i.ordinalNumber(a, {
              unit: "day"
            });
          case "iii":
            return i.day(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "iiiii":
            return i.day(r, {
              width: "narrow",
              context: "formatting"
            });
          case "iiiiii":
            return i.day(r, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      a: function (t, e, i) {
        const r = t.getHours() / 12 >= 1 ? "pm" : "am";
        switch (e) {
          case "a":
          case "aa":
            return i.dayPeriod(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "aaa":
            return i.dayPeriod(r, {
              width: "abbreviated",
              context: "formatting"
            }).toLowerCase();
          case "aaaaa":
            return i.dayPeriod(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      b: function (t, e, i) {
        const r = t.getHours();
        let a;
        switch (a = 12 === r ? xe : 0 === r ? we : r / 12 >= 1 ? "pm" : "am", e) {
          case "b":
          case "bb":
            return i.dayPeriod(a, {
              width: "abbreviated",
              context: "formatting"
            });
          case "bbb":
            return i.dayPeriod(a, {
              width: "abbreviated",
              context: "formatting"
            }).toLowerCase();
          case "bbbbb":
            return i.dayPeriod(a, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(a, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      B: function (t, e, i) {
        const r = t.getHours();
        let a;
        switch (a = r >= 17 ? Ce : r >= 12 ? Ee : r >= 4 ? $e : Se, e) {
          case "B":
          case "BB":
          case "BBB":
            return i.dayPeriod(a, {
              width: "abbreviated",
              context: "formatting"
            });
          case "BBBBB":
            return i.dayPeriod(a, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(a, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      h: function (t, e, i) {
        if ("ho" === e) {
          let e = t.getHours() % 12;
          return 0 === e && (e = 12), i.ordinalNumber(e, {
            unit: "hour"
          });
        }
        return ye.h(t, e);
      },
      H: function (t, e, i) {
        return "Ho" === e ? i.ordinalNumber(t.getHours(), {
          unit: "hour"
        }) : ye.H(t, e);
      },
      K: function (t, e, i) {
        const r = t.getHours() % 12;
        return "Ko" === e ? i.ordinalNumber(r, {
          unit: "hour"
        }) : fe(r, e.length);
      },
      k: function (t, e, i) {
        let r = t.getHours();
        return 0 === r && (r = 24), "ko" === e ? i.ordinalNumber(r, {
          unit: "hour"
        }) : fe(r, e.length);
      },
      m: function (t, e, i) {
        return "mo" === e ? i.ordinalNumber(t.getMinutes(), {
          unit: "minute"
        }) : ye.m(t, e);
      },
      s: function (t, e, i) {
        return "so" === e ? i.ordinalNumber(t.getSeconds(), {
          unit: "second"
        }) : ye.s(t, e);
      },
      S: function (t, e) {
        return ye.S(t, e);
      },
      X: function (t, e, i) {
        const r = t.getTimezoneOffset();
        if (0 === r) return "Z";
        switch (e) {
          case "X":
            return Pe(r);
          case "XXXX":
          case "XX":
            return Te(r);
          default:
            return Te(r, ":");
        }
      },
      x: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "x":
            return Pe(r);
          case "xxxx":
          case "xx":
            return Te(r);
          default:
            return Te(r, ":");
        }
      },
      O: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "O":
          case "OO":
          case "OOO":
            return "GMT" + Ae(r, ":");
          default:
            return "GMT" + Te(r, ":");
        }
      },
      z: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "z":
          case "zz":
          case "zzz":
            return "GMT" + Ae(r, ":");
          default:
            return "GMT" + Te(r, ":");
        }
      },
      t: function (t, e, i) {
        return fe(Math.trunc(+t / 1e3), e.length);
      },
      T: function (t, e, i) {
        return fe(+t, e.length);
      }
    };
  function Ae(t, e = "") {
    const i = t > 0 ? "-" : "+",
      r = Math.abs(t),
      a = Math.trunc(r / 60),
      n = r % 60;
    return 0 === n ? i + String(a) : i + String(a) + e + fe(n, 2);
  }
  function Pe(t, e) {
    if (t % 60 == 0) {
      return (t > 0 ? "-" : "+") + fe(Math.abs(t) / 60, 2);
    }
    return Te(t, e);
  }
  function Te(t, e = "") {
    const i = t > 0 ? "-" : "+",
      r = Math.abs(t);
    return i + fe(Math.trunc(r / 60), 2) + e + fe(r % 60, 2);
  }
  const Me = (t, e) => {
      switch (t) {
        case "P":
          return e.date({
            width: "short"
          });
        case "PP":
          return e.date({
            width: "medium"
          });
        case "PPP":
          return e.date({
            width: "long"
          });
        default:
          return e.date({
            width: "full"
          });
      }
    },
    He = (t, e) => {
      switch (t) {
        case "p":
          return e.time({
            width: "short"
          });
        case "pp":
          return e.time({
            width: "medium"
          });
        case "ppp":
          return e.time({
            width: "long"
          });
        default:
          return e.time({
            width: "full"
          });
      }
    },
    Ie = {
      p: He,
      P: (t, e) => {
        const i = t.match(/(P+)(p+)?/) || [],
          r = i[1],
          a = i[2];
        if (!a) return Me(t, e);
        let n;
        switch (r) {
          case "P":
            n = e.dateTime({
              width: "short"
            });
            break;
          case "PP":
            n = e.dateTime({
              width: "medium"
            });
            break;
          case "PPP":
            n = e.dateTime({
              width: "long"
            });
            break;
          default:
            n = e.dateTime({
              width: "full"
            });
        }
        return n.replace("{{date}}", Me(r, e)).replace("{{time}}", He(a, e));
      }
    },
    Le = /^D+$/,
    Fe = /^Y+$/,
    Be = ["D", "DD", "YY", "YYYY"];
  const De = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    ze = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    Oe = /^'([^]*?)'?$/,
    Ne = /''/g,
    je = /[a-zA-Z]/;
  function Ue(t, e, i) {
    const r = Gt(),
      a = i?.locale ?? r.locale ?? ge,
      n = i?.firstWeekContainsDate ?? i?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1,
      s = i?.weekStartsOn ?? i?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0,
      o = Ut(t, i?.in);
    if (!te(o)) throw new RangeError("Invalid time value");
    let l = e.match(ze).map(t => {
      const e = t[0];
      if ("p" === e || "P" === e) {
        return (0, Ie[e])(t, a.formatLong);
      }
      return t;
    }).join("").match(De).map(t => {
      if ("''" === t) return {
        isToken: !1,
        value: "'"
      };
      const e = t[0];
      if ("'" === e) return {
        isToken: !1,
        value: Ve(t)
      };
      if (ke[e]) return {
        isToken: !0,
        value: t
      };
      if (e.match(je)) throw new RangeError("Format string contains an unescaped latin alphabet character `" + e + "`");
      return {
        isToken: !1,
        value: t
      };
    });
    a.localize.preprocessor && (l = a.localize.preprocessor(o, l));
    const c = {
      firstWeekContainsDate: n,
      weekStartsOn: s,
      locale: a
    };
    return l.map(r => {
      if (!r.isToken) return r.value;
      const n = r.value;
      (!i?.useAdditionalWeekYearTokens && function (t) {
        return Fe.test(t);
      }(n) || !i?.useAdditionalDayOfYearTokens && function (t) {
        return Le.test(t);
      }(n)) && function (t, e, i) {
        const r = function (t, e, i) {
          const r = "Y" === t[0] ? "years" : "days of the month";
          return `Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${r} to the input \`${i}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
        }(t, e, i);
        if (console.warn(r), Be.includes(t)) throw new RangeError(r);
      }(n, e, String(t));
      return (0, ke[n[0]])(o, n, a.localize, c);
    }).join("");
  }
  function Ve(t) {
    const e = t.match(Oe);
    return e ? e[1].replace(Ne, "'") : t;
  }
  function Re(t, e) {
    const {
        start: i,
        end: r
      } = function (t, e) {
        const [i, r] = Wt(t, e.start, e.end);
        return {
          start: i,
          end: r
        };
      }(e?.in, t),
      a = {},
      n = se(r, i);
    n && (a.years = n);
    const s = Vt(i, {
        years: a.years
      }),
      o = ne(r, s);
    o && (a.months = o);
    const l = Vt(s, {
        months: a.months
      }),
      c = function (t, e, i) {
        const [r, a] = Wt(i?.in, t, e),
          n = ee(r, a),
          s = Math.abs(Qt(r, a));
        r.setDate(r.getDate() - n * s);
        const o = n * (s - Number(ee(r, a) === -n));
        return 0 === o ? 0 : o;
      }(r, l);
    c && (a.days = c);
    const d = Vt(l, {
        days: a.days
      }),
      h = function (t, e, i) {
        const [r, a] = Wt(i?.in, t, e),
          n = (+r - +a) / Ot;
        return ie(i?.roundingMethod)(n);
      }(r, d);
    h && (a.hours = h);
    const p = Vt(d, {
        hours: a.hours
      }),
      u = function (t, e, i) {
        const r = re(t, e) / zt;
        return ie(i?.roundingMethod)(r);
      }(r, p);
    u && (a.minutes = u);
    const g = function (t, e, i) {
      const r = re(t, e) / 1e3;
      return ie(i?.roundingMethod)(r);
    }(r, Vt(p, {
      minutes: a.minutes
    }));
    return g && (a.seconds = g), a;
  }
  const Ge = "anycubic_cloud",
    Ze = ["light"],
    Ke = ["switch"],
    Ye = ["camera"],
    qe = (t, e, i, r) => {
      const a = r || {},
        n = i ?? {},
        s = new Event(e, {
          bubbles: void 0 === a.bubbles || a.bubbles,
          cancelable: Boolean(a.cancelable),
          composed: void 0 === a.composed || a.composed
        });
      return s.detail = n, t.dispatchEvent(s), s;
    },
    We = "—";
  function Xe(t) {
    return {
      state: t.state,
      attributes: t.attributes,
      entity_id: "invalid_domain.invalid_entity",
      last_changed: "",
      last_updated: "",
      context: {
        id: "",
        parent_id: null,
        user_id: null
      }
    };
  }
  function Qe(t) {
    return t.toLowerCase().split(" ").map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
  }
  function Je(t, e) {
    return e ? t.states[e.entity_id] : void 0;
  }
  function ti(t, e, i, r) {
    const a = function (t, e) {
      const i = Je(t, e);
      return i ? String(i.state) : "";
    }(t, e);
    return "on" === a ? i : r;
  }
  function ei(t) {
    const e = new Set();
    for (const i in t.entities) {
      const r = t.entities[i];
      r.platform === Ge && r.device_id && e.add(r.device_id);
    }
    const i = {};
    for (const r in t.devices) {
      const a = t.devices[r];
      "Anycubic" === a.manufacturer && !a.via_device_id && e.has(a.id) && (i[a.id] = a);
    }
    return i;
  }
  function ii(t, e) {
    var i;
    return null === (i = function (t, e) {
      for (const i in t) if (t[i].translation_key === e) return t[i];
    }(t, e)) || void 0 === i ? void 0 : i.entity_id;
  }
  function ri(t, e, i) {
    const r = ii(e, i);
    return r ? t.states[r] : void 0;
  }
  function ai(t, e, i) {
    const r = ri(t, e, i);
    if (!r || "unavailable" === r.state || "unknown" === r.state) return;
    const a = parseFloat(r.state);
    return isNaN(a) ? void 0 : a;
  }
  function ni(t, e) {
    const i = [];
    for (const r in e) {
      if (!r.startsWith("camera.")) continue;
      const a = t.states[r];
      i.push({
        entity_id: r,
        isCloud: "cloud_camera" === e[r].translation_key || r.endsWith("cloud_camera"),
        available: void 0 !== a && "unavailable" !== a.state
      });
    }
    return i.sort((t, e) => Number(t.isCloud) - Number(e.isCloud));
  }
  function si(t, e) {
    var i, r;
    return e ? null !== (i = t.find(t => t.entity_id === e)) && void 0 !== i ? i : {
      entity_id: e,
      isCloud: e.endsWith("cloud_camera"),
      available: !0
    } : null !== (r = t.find(t => t.available)) && void 0 !== r ? r : t[0];
  }
  function oi(t, e) {
    const i = {};
    if (e) {
      const r = new Set([e]);
      for (const i in t.devices) t.devices[i].via_device_id === e && r.add(t.devices[i].id);
      for (const e in t.entities) {
        const a = t.entities[e];
        a.device_id && r.has(a.device_id) && (i[a.entity_id] = a);
      }
    }
    return i;
  }
  const li = {
    nozzle_temperature: "curr_nozzle_temp",
    hotbed_temperature: "curr_hotbed_temp",
    target_nozzle_temperature: "target_nozzle_temp",
    target_hotbed_temperature: "target_hotbed_temp",
    fan_speed: "fan_speed_pct",
    drying_active: "dry_status_is_drying",
    drying_remaining_time: "dry_status_remaining_time",
    drying_total_duration: "dry_status_total_duration",
    job_preview: "job_image_url",
    printer_firmware: "fw_version",
    ace_firmware: "multi_color_box_fw_version"
  };
  function ci(t, e, i, r) {
    return function (t, e, i, r) {
      let a, n;
      for (const s in t) {
        const o = t[s],
          l = s.split(".");
        if (l[0] !== e) continue;
        const c = l[1];
        if (o.translation_key !== i && o.translation_key !== li[i]) n || (r ? c.split(r)[1] === i : c.endsWith(i)) && (n = o);else {
          if (!r || c.startsWith(r)) return o;
          a = null != a ? a : o;
        }
      }
      return null != a ? a : n;
    }(t, i, r, e || void 0);
  }
  function di(t) {
    let e;
    for (const i in t) {
      const t = i.split(".")[1];
      if (void 0 === e) {
        e = t;
        continue;
      }
      let r = 0;
      for (; r < e.length && r < t.length && e[r] === t[r];) r++;
      if (e = e.slice(0, r), "" === e) return;
    }
    if (!e) return;
    const i = e.lastIndexOf("_");
    return i <= 0 ? void 0 : e.slice(0, i + 1);
  }
  function hi(t, e, i, r) {
    return function (t, e, i, r, a = "unavailable", n = {}) {
      return Je(t, ci(e, i, "button", r)) || Xe({
        state: String(a),
        attributes: n
      });
    }(t, e, i, r, "unavailable", {
      duration: 0,
      temperature: 0
    });
  }
  function pi(t) {
    return !["unavailable"].includes(t.state);
  }
  function ui(t, e, i, r) {
    const a = Je(t, ci(e, i, "image", r));
    return a ? function (t) {
      const e = t.attributes.access_token;
      return `${window.location.origin}/api/image_proxy/${t.entity_id}?token=${e}`;
    }(a) : void 0;
  }
  function gi(t, e, i, r, a = "unavailable", n = {}) {
    return Je(t, ci(e, i, "sensor", r)) || Xe({
      state: String(a),
      attributes: n
    });
  }
  function bi(t, e, i, r, a, n, s = void 0) {
    const o = ci(e, i, "binary_sensor", r);
    return o ? ti(t, o, a, n) : s;
  }
  function mi(t) {
    return ["printing", "preheating", "paused", "downloading", "checking"].includes(t);
  }
  function _i(t) {
    return "preheating" === t || "busy" === t ? "#ffc107" : mi(t) ? "#4caf50" : "unknown" === t ? "#f44336" : "operational" === t || "finished" === t || "available" === t || "idle" === t || "free" === t ? "#00bcd4" : "#f44336";
  }
  function vi(t) {
    return e = 1e3 * t, Re({
      start: new Date(0),
      end: new Date(e)
    });
    var e;
  }
  const fi = (t, e) => {
      if (0 !== t && (!t || isNaN(t))) return We;
      const i = vi(e ? 60 * Math.ceil(Number(t) / 60) : Number(t)),
        r = [];
      return i.days && r.push(`${i.days}d`), i.hours && r.length < 2 && r.push(`${i.hours}h`), i.minutes && r.length < 2 && !i.days && r.push(`${i.minutes}m`), i.seconds && r.length < 2 && !i.days && !i.hours && !e && r.push(`${i.seconds}s`), r.length ? r.join(" ") : e ? "0m" : "0s";
    },
    yi = (t, e, i = !1, r = !1) => {
      switch (e) {
        case Et.Remaining:
          return fi(t, i);
        case Et.ETA:
          return ((t, e, i) => {
            if (0 !== t && (!t || isNaN(t))) return We;
            const r = e ? "" : ":ss",
              a = i ? `HH:mm${r}` : `h:mm${r} a`,
              n = new Date();
            return n.setSeconds(n.getSeconds() + Number(t)), Ue(n, a);
          })(t, i, r);
        case Et.Elapsed:
          return fi(t, i);
        default:
          return We;
      }
    };
  const wi = {
      [Ct.C]: {
        [Ct.C]: t => t,
        [Ct.F]: t => 9 * t / 5 + 32
      },
      [Ct.F]: {
        [Ct.C]: t => 5 * (t - 32) / 9,
        [Ct.F]: t => t
      }
    },
    xi = (t, e, i = !1) => {
      const r = parseFloat(t.state);
      if (isNaN(r)) return We;
      const a = (t => {
          switch (t.attributes.unit_of_measurement) {
            case "°C":
            default:
              return Ct.C;
            case "°F":
              return Ct.F;
          }
        })(t),
        n = (s = r, l = e || a, wi[o = a] && wi[o][l] ? wi[o][l](s) : -1);
      var s, o, l;
      return `${i ? Math.round(n) : n.toFixed(2)}°${e || a}`;
    };
  function $i() {
    return [Tt.Status, Tt.ETA, Tt.Elapsed, Tt.Remaining];
  }
  function Ei() {
    return {
      vertical: !1,
      round: !0,
      use_24hr: !0,
      temperatureUnit: Ct.C,
      monitoredStats: $i(),
      scaleFactor: 1,
      slotColors: [],
      showSettingsButton: !1,
      alwaysShow: !1,
      mediaView: Mt.Auto,
      printerArt: Ht.Auto,
      showMoveButtons: !1,
      showControls: !0,
      sections: [It.Filament]
    };
  }
  function Ci(t, e) {
    return void 0 === t ? e : t;
  }
  function Si(t) {
    var e;
    return (null !== (e = t.attributes.available_modes) && void 0 !== e ? e : []).reduce((t, e) => Object.assign(Object.assign({}, t), {
      [e.mode]: e.description
    }), {});
  }
  function ki(t) {
    return t && Object.values(Lt).includes(t) ? Lt[t.toUpperCase()] : void 0;
  }
  var Ai = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z",
    Pi = "M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z",
    Ti = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
    Mi = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
    Hi = "M2.5,3.77L6.87,8.14L5,10V13H3V10H1V18H3V15H5V18H8L10,20H18V19.27L21.23,22.5L22.5,21.22L3.78,2.5L2.5,3.77M16,18H11L9,16H7V11L8,10H8.73L16,17.27V18M23,9V19H22.82L16,12.18V10H13.82L7.82,4H15V6H12V8H18V12H20V9H23Z",
    Ii = "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
    Li = "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z",
    Fi = "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
    Bi = "M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",
    Di = "M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z",
    zi = "M7,10L12,15L17,10H7Z",
    Oi = "M7,15L12,10L17,15H7Z",
    Ni = "M14,19H18V5H14M6,19H10V5H6V19Z",
    ji = "M8,5.14V19.14L19,12.14L8,5.14Z",
    Ui = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
    Vi = "M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z",
    Ri = "M18,18H6V6H18V18Z",
    Gi = "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const Zi = 1,
    Ki = 2,
    Yi = t => (...e) => ({
      _$litDirective$: t,
      values: e
    });
  class qi {
    constructor(t) {}
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AT(t, e, i) {
      this._$Ct = t, this._$AM = e, this._$Ci = i;
    }
    _$AS(t, e) {
      return this.update(t, e);
    }
    update(t, e) {
      return this.render(...e);
    }
  }
  /**
       * @license
       * Copyright 2018 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const Wi = Yi(class extends qi {
      constructor(t) {
        if (super(t), t.type !== Zi || "class" !== t.name || t.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
      }
      render(t) {
        return " " + Object.keys(t).filter(e => t[e]).join(" ") + " ";
      }
      update(t, [e]) {
        if (void 0 === this.st) {
          this.st = new Set(), void 0 !== t.strings && (this.nt = new Set(t.strings.join(" ").split(/\s/).filter(t => "" !== t)));
          for (const t in e) e[t] && !this.nt?.has(t) && this.st.add(t);
          return this.render(e);
        }
        const i = t.element.classList;
        for (const t of this.st) t in e || (i.remove(t), this.st.delete(t));
        for (const t in e) {
          const r = !!e[t];
          r === this.st.has(t) || this.nt?.has(t) || (r ? (i.add(t), this.st.add(t)) : (i.remove(t), this.st.delete(t)));
        }
        return Q;
      }
    }),
    Xi = "important",
    Qi = " !" + Xi,
    Ji = Yi(class extends qi {
      constructor(t) {
        if (super(t), t.type !== Zi || "style" !== t.name || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
      }
      render(t) {
        return Object.keys(t).reduce((e, i) => {
          const r = t[i];
          return null == r ? e : e + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
        }, "");
      }
      update(t, [e]) {
        const {
          style: i
        } = t.element;
        if (void 0 === this.ft) return this.ft = new Set(Object.keys(e)), this.render(e);
        for (const t of this.ft) null == e[t] && (this.ft.delete(t), t.includes("-") ? i.removeProperty(t) : i[t] = null);
        for (const t in e) {
          const r = e[t];
          if (null != r) {
            this.ft.add(t);
            const e = "string" == typeof r && r.endsWith(Qi);
            t.includes("-") || e ? i.setProperty(t, e ? r.slice(0, -11) : r, e ? Xi : "") : i[t] = r;
          }
        }
        return Q;
      }
    });
  /**
       * @license
       * Copyright 2018 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  var tr,
    er,
    ir,
    rr = "Anycubic Cloud",
    ar = {
      actions: {
        cancel: "Abbrechen",
        pause: "Pausieren",
        print: "Drucken",
        resume: "Fortsetzen",
        yes: "Ja",
        no: "Nein",
        save: "Speichern"
      },
      messages: {
        mqtt_unsupported: "Diese Funktion benötigt MQTT zum Abrufen der Daten, mit der eingestellten Authentifizierungsmethode wird MQTT leider nicht unterstützt."
      }
    },
    nr = {
      workbench: {
        title: "Anycubic Workbench",
        no_printer: "Kein Anycubic-Drucker gefunden. Bitte zuerst die Integration „Anycubic Cloud & LAN“ einrichten oder aktivieren.",
        power: "Druckerstrom",
        panels: {
          print_task: "Druckauftrag",
          control: "Steuerung",
          device_info: "Geräteinfo",
          camera: "Kamera",
          material: "Materialverwaltung",
          axis_move: "Achsen bewegen"
        },
        print_task: {
          no_job: "Kein aktiver Druck",
          layers: "Schichten",
          remaining: "Verbleibend",
          eta: "Fertig ca.",
          pause: "Pause",
          resume: "Fortsetzen",
          stop: "Beenden",
          confirm_stop: "Beenden bestätigen"
        },
        task_details: {
          title: "Auftragsdetails",
          file_information: "Dateiinformationen",
          parameters: "Parameter",
          dimensions: "Abmessungen",
          layers: "Schichten",
          estimated_time: "Geschätzte Zeit",
          estimated_consumption: "Geschätzter Verbrauch",
          basic: "Basis",
          layer_height: "Schichthöhe",
          infill: "Füllung",
          brim_type: "Betthaftung",
          slicer: "Slicer",
          printer_profile: "Druckerprofil",
          temperature: "Temperatur",
          hotbed: "Heizbett",
          nozzle: "Düse",
          cooling_fan: "Bauteillüfter",
          speed: "Geschwindigkeit",
          travel_speed: "Verfahrgeschwindigkeit",
          print_speed: "Druckgeschwindigkeit",
          close: "Schließen",
          no_details: "Für diesen Auftrag sind keine Slicer-Details verfügbar."
        },
        control: {
          nozzle: "Düse",
          hotbed: "Heizbett",
          box_light: "Gehäuselicht",
          on: "EIN",
          off: "AUS",
          model_fan: "Bauteillüfter",
          aux_fan: "Zusatzlüfter",
          circulation: "Umluft",
          chamber: "Bauraum",
          speed_mode: "Geschwindigkeit"
        },
        device_info: {
          model: "Modell",
          serial: "Drucker-ID",
          firmware: "Firmware",
          update_available: "Update verfügbar",
          ready: "Bereit",
          temperature: "Temperatur",
          humidity: "Luftfeuchte",
          previous: "Vorheriges Gerät",
          next: "Nächstes Gerät",
          page: "Seite"
        },
        camera: {
          none: "Keine Kamera-Entität gefunden. LAN-Modus nutzen oder Anycubic Cloud & LAN auf v2.9.11+ aktualisieren (AWS-IVS-Cloudkameras).",
          start: "Livebild starten",
          stop: "Livebild stoppen",
          fullscreen: "Vollbild",
          local: "LAN",
          cloud: "Cloud",
          preview_alt: "Druckvorschau",
          insecure: "Die Cloudkamera nutzt WebRTC und benötigt HTTPS oder localhost. Bitte Home Assistant über HTTPS öffnen.",
          unavailable: "Kamera nicht verfügbar",
          hint_cloud: "Auf Play tippen, um den Livestream zu starten. Anycubic Slicer Next oder die Handy-App schließen, falls er nicht startet — Anycubic gibt die Kamera an die zuletzt anfragende Sitzung."
        },
        material: {
          no_ace: "Keine ACE-Materialeinheit erkannt.",
          drying: "Trocknen",
          drying_on: "Trocknen",
          drying_settings: "Trocknungseinstellungen"
        },
        axis: {
          home_all: "Alle Achsen nullen",
          release: "Motoren lösen",
          request_position: "Kopfposition abfragen",
          home_xy: "X und Y nullen",
          home_z: "Z-Achse nullen",
          z_up: "Z nach oben",
          z_down: "Z nach unten",
          position: "Position",
          printing_disabled: "Achsenbewegungen sind während des Drucks deaktiviert.",
          refused: "Letzte Bewegung abgelehnt. Z zuerst separat nullen.",
          moving: "Bewegt…",
          note: "Die Achsensteuerung aktiviert die Fernüberwachung. Auf Düsen-Bett-Abstand achten, um eine Kollision zu vermeiden."
        },
        configure: {
          labels: {
            printer_id: "Drucker",
            cameraEntityId: "Kamera-Entität (optional)",
            lightEntityId: "Licht-Entität (Fallback)",
            powerEntityId: "Stromschalter (optional)",
            cameraAutoStart: "Kamera automatisch starten",
            showPrintTask: "Panel „Druckauftrag“ anzeigen",
            showControl: "Panel „Steuerung“ anzeigen",
            showDeviceInfo: "Panel „Geräteinfo“ anzeigen",
            showCamera: "Panel „Kamera“ anzeigen",
            showMaterial: "Panel „Materialverwaltung“ anzeigen",
            showAxisMove: "Panel „Achsen bewegen“ anzeigen",
            use_24hr: "24-Stunden-Zeit verwenden",
            round: "Werte runden",
            temperatureUnit: "Temperatureinheit"
          },
          helpers: {
            cameraAutoStart: "Startet den Livestream sofort beim Laden der Karte. Die Cloudkamera kann den Stream dem Slicer oder der Handy-App wegnehmen, daher ist dies standardmäßig aus."
          }
        }
      },
      buttons: {
        print_settings: "Druckeinstellungen",
        dry: "Trocknen",
        runout_refill: "Nachfüllen"
      },
      configure: {
        tabs: {
          main: "Allgemein",
          stats: "Statistik",
          colours: "ACE-Farbvoreinstellungen"
        },
        labels: {
          printer_id: "Drucker auswählen",
          vertical: "Vertikales Layout?",
          round: "Werte runden?",
          use_24hr: "24-Stunden-Format verwenden?",
          show_settings_button: "Schaltfläche für Druckeinstellungen immer anzeigen?",
          always_show: "Karte immer anzeigen?",
          temperature_unit: "Temperatureinheit",
          light_entity_id: "Licht-Entität",
          power_entity_id: "Strom-Entität",
          camera_entity_id: "Kamera-Entität",
          scale_factor: "Skalierungsfaktor",
          slot_colors: "Farbvoreinstellungen der Fächer",
          media_view: "Hauptansicht",
          printer_art: "Druckergrafik",
          show_controls: "Steuerungsschaltflächen anzeigen",
          show_move_buttons: "Bewegungsschaltflächen anzeigen",
          sections: "Ausklappbare Bereiche"
        },
        helpers: {
          light_entity_id: "Optional. Fügt der Kopfzeile der Karte einen Licht-Schalter hinzu — normalerweise die Entität „Druckerlicht“ des Druckers.",
          power_entity_id: "Optional. Fügt der Kopfzeile der Karte einen Ein/Aus-Schalter hinzu. Der Drucker hat keinen eigenen Netzschalter, hier gehört also eine smarte Steckdose hin, an der er hängt. Leer lassen, wenn du keine verwendest.",
          camera_entity_id: "Optional. Legt fest, welche Kamera die Karte zeigt. Leer lassen, damit die Karte selbst wählt."
        },
        options: {
          printer_art: {
            auto: "Automatisch (erkennen)",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon / Harz",
            fdm: "FDM (allgemein)"
          },
          media_view: {
            auto: "Automatisch",
            camera: "Kamera",
            preview: "Druckvorschau",
            printer: "Druckergrafik",
            printer_model: "Druckergrafik + Modell",
            none: "Ausgeblendet"
          },
          sections: {
            filament: "Filament",
            insights: "Einblicke"
          }
        }
      },
      print_settings: {
        confirm_message: "{action}: Sind Sie sicher?",
        label_nozzle_temp: "Düsentemperatur",
        label_hotbed_temp: "Betttemperatur",
        label_fan_speed: "Lüftergeschwindigkeit",
        label_aux_fan_speed: "Zusatzlüfter",
        label_box_fan_speed: "ACE-Boxlüfter",
        print_pause: "Druck pausieren",
        print_resume: "Druck fortsetzen",
        print_cancel: "Druck abbrechen",
        save_speed_mode: "Geschwindigkeitsmodus speichern",
        save_target_nozzle: "Solltemperatur Düse speichern",
        save_target_hotbed: "Solltemperatur Bett speichern",
        save_fan_speed: "Lüftergeschwindigkeit speichern",
        save_aux_fan_speed: "Zusatzlüfter speichern",
        save_box_fan_speed: "ACE-Boxlüfter speichern"
      },
      drying_settings: {
        heading: "Trocknungsoptionen",
        button_preset: "Voreinstellung",
        button_stop_drying: "Trocknen stoppen",
        button_minutes: "Min."
      },
      spool_settings: {
        heading: "Fach bearbeiten",
        label_select_material: "Material auswählen",
        label_select_colour: "Farbe manuell auswählen"
      },
      monitored_stats: {
        ETA: "Voraussichtliches Ende",
        Elapsed: "Verstrichene Zeit",
        Remaining: "Restzeit",
        Status: "Status",
        Online: "Online",
        Availability: "Verfügbarkeit",
        Project: "Druckauftrag",
        Layer: "Schicht",
        Hotend: "Düse",
        Bed: "Bett",
        "T Hotend": "Soll Düse",
        "T Bed": "Soll Bett",
        "Dry Status": "Trocknungsstatus",
        "Dry Time": "Trocknungszeit",
        "Speed Mode": "Geschwindigkeitsmodus",
        "Fan Speed": "Lüftergeschwindigkeit",
        "On Time": "Belichtungszeit",
        "Off Time": "Pausenzeit",
        "Bottom Time": "Belichtungszeit Basisschichten",
        "Model Height": "Modellhöhe",
        "Bottom Layers": "Basisschichten",
        "Z Up Height": "Z-Hubhöhe",
        "Z Up Speed": "Z-Hubgeschwindigkeit",
        "Z Down Speed": "Z-Senkgeschwindigkeit"
      },
      media_view: {
        tabs: {
          camera: "Kamera",
          preview: "Vorschau",
          printer: "Drucker",
          printer_model: "Drucker + Modell"
        }
      }
    },
    sr = {
      initial: {
        printer_select: "Bitte wählen Sie einen Drucker."
      },
      main: {
        title: "Übersicht",
        cards: {
          main: {
            description: "Allgemeine Informationen zum Drucker.",
            fields: {
              printer_name: "Name",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Modell",
              printer_fw_version: "Firmware-Version",
              printer_fw_update_available: "Firmware-Status",
              printer_online: "Online",
              printer_available: "Verfügbar",
              curr_nozzle_temp: "Aktuelle Düsentemperatur",
              curr_hotbed_temp: "Aktuelle Betttemperatur",
              target_nozzle_temp: "Solltemperatur Düse",
              target_hotbed_temp: "Solltemperatur Bett",
              job_state: "Druckstatus",
              job_progress: "Druckfortschritt",
              ace_fw_version: "ACE-Firmware-Version",
              ace_fw_update_available: "ACE-Firmware-Status",
              drying_active: "ACE-Trocknungsstatus",
              drying_progress: "ACE-Trocknungsfortschritt"
            }
          }
        },
        groups: {
          machine: "Gerät",
          ace: "ACE",
          diagnostics: "Kennungen"
        },
        presets: {
          title: "Auf dem eigenen Dashboard nachbauen",
          lede: "Jede davon ist dieselbe Karte wie oben, nur anders eingestellt – in der Breite gezeigt, die eine Dashboard-Spalte ihr gibt. Vorschauen öffnen nie die Kamera; hier steht die Druckergrafik dafür. Kopieren und in eine manuelle Karte einfügen.",
          full: "Vollständig",
          compact: "Kompakte Kachel",
          copy: "Kopieren",
          copied: "Kopiert",
          model: "Drucker + Modell",
          vertical: "Vertikal"
        }
      },
      files_cloud: {
        title: "Cloud-Dateien",
        cards: {}
      },
      files_local: {
        title: "Lokale Dateien",
        cards: {}
      },
      files_udisk: {
        title: "USB-Dateien",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Drucken (in Ihrer Cloud speichern)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Drucken (ohne Cloud-Speicherung)",
        cards: {}
      },
      debug: {
        title: "Debug",
        cards: {}
      }
    },
    or = {
      title: rr,
      common: ar,
      card: nr,
      panels: sr
    },
    lr = Object.freeze({
      __proto__: null,
      title: rr,
      common: ar,
      card: nr,
      panels: sr,
      default: or
    }),
    cr = "Anycubic Cloud",
    dr = {
      actions: {
        cancel: "Cancel",
        pause: "Pause",
        print: "Print",
        resume: "Resume",
        yes: "Yes",
        no: "No",
        save: "Save"
      },
      messages: {
        mqtt_unsupported: "This feature requires MQTT to retrieve data but unfortunately MQTT is not supported with the configured authentication mode."
      }
    },
    hr = {
      workbench: {
        title: "Anycubic Workbench",
        no_printer: "No Anycubic printer found. Add or enable the Anycubic Cloud & LAN integration first.",
        power: "Printer power",
        panels: {
          print_task: "Print task",
          control: "Control",
          device_info: "Device Info",
          camera: "Camera",
          material: "Material Management",
          axis_move: "Axis Move"
        },
        print_task: {
          no_job: "No active print",
          layers: "Layers",
          remaining: "Remaining",
          eta: "Est. Completion",
          pause: "Pause",
          resume: "Resume",
          stop: "End",
          confirm_stop: "Confirm end"
        },
        task_details: {
          title: "Task details",
          file_information: "File Information",
          parameters: "Parameters",
          dimensions: "Dimensions",
          layers: "Layers",
          estimated_time: "Estimated Time",
          estimated_consumption: "Estimated Consumption",
          basic: "Basic",
          layer_height: "Layer Height",
          infill: "Infill",
          brim_type: "Bed Adhesion",
          slicer: "Slicer",
          printer_profile: "Printer Profile",
          temperature: "Temperature",
          hotbed: "Hotbed",
          nozzle: "Nozzle",
          cooling_fan: "Cooling Fan",
          speed: "Speed",
          travel_speed: "Travel Speed",
          print_speed: "Print Speed",
          close: "Close",
          no_details: "No slicer details are available for this job."
        },
        control: {
          nozzle: "Nozzle",
          hotbed: "Hotbed",
          box_light: "Box Light",
          on: "ON",
          off: "OFF",
          model_fan: "Model Fan",
          aux_fan: "Aux. Fan",
          circulation: "Circulation",
          chamber: "Chamber",
          speed_mode: "Speed Mode"
        },
        device_info: {
          model: "Model",
          serial: "Printer ID",
          firmware: "Firmware",
          update_available: "Update available",
          ready: "Ready",
          temperature: "Temperature",
          humidity: "Humidity",
          previous: "Previous device",
          next: "Next device",
          page: "Page"
        },
        camera: {
          none: "No camera entity found. Use LAN Mode, or update Anycubic Cloud & LAN to v2.9.11+ for AWS IVS cloud cameras.",
          start: "Start live view",
          stop: "Stop live view",
          fullscreen: "Fullscreen",
          local: "LAN",
          cloud: "Cloud",
          preview_alt: "Print preview",
          insecure: "The cloud camera uses WebRTC and needs HTTPS or localhost. Open Home Assistant via HTTPS.",
          unavailable: "Camera unavailable",
          hint_cloud: "Tap play to start the live stream. Close Anycubic Slicer Next or the phone app if it does not start — Anycubic gives the camera to whichever session asked last."
        },
        material: {
          no_ace: "No ACE material unit detected.",
          drying: "Drying",
          drying_on: "Drying",
          drying_settings: "Drying settings"
        },
        axis: {
          home_all: "Home all axes",
          release: "Release motors",
          request_position: "Request head position",
          home_xy: "Home X and Y",
          home_z: "Home Z axis",
          z_up: "Move Z up",
          z_down: "Move Z down",
          position: "Position",
          printing_disabled: "Axis moves are disabled while printing.",
          refused: "Last move was refused. Home Z on its own before moving Z.",
          moving: "Moving…",
          note: "Axis control enables remote monitoring. Watch the nozzle-bed distance to avoid collision."
        },
        configure: {
          labels: {
            printer_id: "Printer",
            cameraEntityId: "Camera entity (optional)",
            lightEntityId: "Light entity (fallback)",
            powerEntityId: "Power switch (optional)",
            cameraAutoStart: "Start camera automatically",
            showPrintTask: "Show Print task panel",
            showControl: "Show Control panel",
            showDeviceInfo: "Show Device Info panel",
            showCamera: "Show Camera panel",
            showMaterial: "Show Material Management panel",
            showAxisMove: "Show Axis Move panel",
            use_24hr: "Use 24-hour time",
            round: "Round values",
            temperatureUnit: "Temperature unit"
          },
          helpers: {
            cameraAutoStart: "Starts the live stream as soon as the card loads. The cloud camera can take the stream away from the slicer or phone app, so this is off by default."
          }
        }
      },
      buttons: {
        print_settings: "Print Settings",
        dry: "Dry",
        runout_refill: "Refill"
      },
      configure: {
        tabs: {
          main: "Main",
          stats: "Stats",
          colours: "ACE Colour Presets"
        },
        labels: {
          printer_id: "Select Printer",
          vertical: "Vertical Layout?",
          round: "Round Stats?",
          use_24hr: "Use 24hr Time?",
          show_settings_button: "Always show print settings button?",
          always_show: "Always show card?",
          temperature_unit: "Temperature Unit",
          light_entity_id: "Light Entity",
          power_entity_id: "Power Entity",
          camera_entity_id: "Camera Entity",
          scale_factor: "Scale Factor",
          slot_colors: "Slot Colour Presets",
          media_view: "Main view",
          printer_art: "Printer artwork",
          show_controls: "Show control buttons",
          show_move_buttons: "Show move buttons",
          sections: "Expandable sections"
        },
        helpers: {
          light_entity_id: "Optional. Adds a light toggle to the card header — usually the printer's own Printer Light entity.",
          power_entity_id: "Optional. Adds a power toggle to the card header. The printer has no power switch of its own, so this is for a smart plug you have it plugged into. Leave it empty if you don't use one.",
          camera_entity_id: "Optional. Overrides which camera the card shows. Leave it empty to let the card choose."
        },
        options: {
          printer_art: {
            auto: "Automatic (detect)",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon / resin",
            fdm: "Generic FDM"
          },
          media_view: {
            auto: "Automatic",
            camera: "Camera",
            preview: "Job preview",
            printer: "Printer graphic",
            printer_model: "Printer graphic + model",
            none: "Hidden"
          },
          sections: {
            filament: "Filament",
            insights: "Insights"
          }
        }
      },
      print_settings: {
        confirm_message: "Are you sure you want to {action} the print?",
        label_nozzle_temp: "Nozzle Temperature",
        label_hotbed_temp: "Hotbed Temperature",
        label_fan_speed: "Fan Speed",
        label_aux_fan_speed: "AUX Fan Speed",
        label_box_fan_speed: "Box Fan Speed",
        print_pause: "Pause Print",
        print_resume: "Resume Print",
        print_cancel: "Cancel Print",
        save_speed_mode: "Save Speed Mode",
        save_target_nozzle: "Save Target Nozzle",
        save_target_hotbed: "Save Target Hotbed",
        save_fan_speed: "Save Fan Speed",
        save_aux_fan_speed: "Save AUX Fan Speed",
        save_box_fan_speed: "Save Box Fan Speed"
      },
      drying_settings: {
        heading: "Drying Options",
        button_preset: "Preset",
        button_stop_drying: "Stop Drying",
        button_minutes: "Mins"
      },
      spool_settings: {
        heading: "Editing Slot",
        label_select_material: "Select Material",
        label_select_colour: "Manually select colour"
      },
      monitored_stats: {
        ETA: "ETA",
        Elapsed: "Elapsed",
        Remaining: "Remaining",
        Status: "Status",
        Online: "Online",
        Availability: "Availability",
        Project: "Project",
        Layer: "Layer",
        Hotend: "Hotend",
        Bed: "Bed",
        "T Hotend": "T Hotend",
        "T Bed": "T Bed",
        "Dry Status": "Dry Status",
        "Dry Time": "Dry Time",
        "Speed Mode": "Speed Mode",
        "Fan Speed": "Fan Speed",
        "On Time": "On Time",
        "Off Time": "Off Time",
        "Bottom Time": "Bottom Time",
        "Model Height": "Model Height",
        "Bottom Layers": "Bottom Layers",
        "Z Up Height": "Z Up Height",
        "Z Up Speed": "Z Up Speed",
        "Z Down Speed": "Z Down Speed"
      },
      media_view: {
        tabs: {
          camera: "Camera",
          preview: "Preview",
          printer: "Printer",
          printer_model: "Printer + model"
        }
      }
    },
    pr = {
      initial: {
        printer_select: "Select a printer."
      },
      main: {
        title: "Main",
        cards: {
          main: {
            description: "General information about the printer.",
            fields: {
              printer_name: "Name",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Model",
              printer_fw_version: "FW Version",
              printer_fw_update_available: "FW Status",
              printer_online: "Online",
              printer_available: "Available",
              curr_nozzle_temp: "Current Nozzle Temperature",
              curr_hotbed_temp: "Current Hotbed Temperature",
              target_nozzle_temp: "Target Nozzle Temperature",
              target_hotbed_temp: "Target Hotbed Temperature",
              job_state: "Job State",
              job_progress: "Job Progress",
              ace_fw_version: "ACE FW Version",
              ace_fw_update_available: "ACE FW Status",
              drying_active: "ACE Drying Status",
              drying_progress: "ACE Drying Progress"
            }
          }
        },
        groups: {
          machine: "Machine",
          ace: "ACE",
          diagnostics: "Identifiers"
        },
        presets: {
          title: "Build this on your own dashboard",
          lede: "Each of these is the same card as above, set up differently — shown at the width a dashboard column gives it. Previews never open the camera, so the printer graphic stands in for it here. Copy one and paste it into a Manual card.",
          full: "Full",
          compact: "Compact tile",
          copy: "Copy",
          copied: "Copied",
          model: "Printer + model",
          vertical: "Vertical"
        }
      },
      files_cloud: {
        title: "Cloud Files",
        cards: {}
      },
      files_local: {
        title: "Local Files",
        cards: {}
      },
      files_udisk: {
        title: "USB Files",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Print (Save in user cloud)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Print (No Cloud Save)",
        cards: {}
      },
      debug: {
        title: "Debug",
        cards: {}
      }
    },
    ur = {
      title: cr,
      common: dr,
      card: hr,
      panels: pr
    },
    gr = Object.freeze({
      __proto__: null,
      title: cr,
      common: dr,
      card: hr,
      panels: pr,
      default: ur
    }),
    br = "Anycubic Cloud",
    mr = {
      actions: {
        cancel: "Cancelar",
        pause: "Pausar",
        print: "Imprimir",
        resume: "Reanudar",
        yes: "Sí",
        no: "No",
        save: "Guardar"
      },
      messages: {
        mqtt_unsupported: "Esta función necesita MQTT para obtener los datos, pero lamentablemente MQTT no es compatible con el modo de autenticación configurado."
      }
    },
    _r = {
      buttons: {
        print_settings: "Ajustes de impresión",
        dry: "Secar",
        runout_refill: "Recargar"
      },
      configure: {
        tabs: {
          main: "General",
          stats: "Estadísticas",
          colours: "Colores predefinidos del ACE"
        },
        labels: {
          printer_id: "Seleccionar impresora",
          vertical: "¿Diseño vertical?",
          round: "¿Redondear valores?",
          use_24hr: "¿Usar formato de 24 h?",
          show_settings_button: "¿Mostrar siempre el botón de ajustes de impresión?",
          always_show: "¿Mostrar siempre la tarjeta?",
          temperature_unit: "Unidad de temperatura",
          light_entity_id: "Entidad de luz",
          power_entity_id: "Entidad de alimentación",
          camera_entity_id: "Entidad de cámara",
          scale_factor: "Factor de escala",
          slot_colors: "Colores predefinidos de las ranuras",
          media_view: "Vista principal",
          printer_art: "Ilustración de la impresora",
          show_controls: "Mostrar botones de control",
          show_move_buttons: "Mostrar botones de movimiento",
          sections: "Secciones desplegables"
        },
        helpers: {
          light_entity_id: "Opcional. Añade un interruptor de luz en la cabecera de la tarjeta; normalmente la entidad «Luz de la impresora» de la propia impresora.",
          power_entity_id: "Opcional. Añade un interruptor de alimentación en la cabecera de la tarjeta. La impresora no tiene interruptor de encendido propio, así que es para el enchufe inteligente al que la tengas conectada. Déjalo vacío si no usas ninguno.",
          camera_entity_id: "Opcional. Cambia la cámara que muestra la tarjeta. Déjalo vacío para que la tarjeta la elija."
        },
        options: {
          printer_art: {
            auto: "Automático (detectar)",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon / resina",
            fdm: "FDM genérica"
          },
          media_view: {
            auto: "Automática",
            camera: "Cámara",
            preview: "Vista previa del trabajo",
            printer: "Gráfico de la impresora",
            printer_model: "Gráfico de la impresora + modelo",
            none: "Oculta"
          },
          sections: {
            filament: "Filamento",
            insights: "Análisis"
          }
        }
      },
      print_settings: {
        confirm_message: "{action}: ¿estás seguro?",
        label_nozzle_temp: "Temperatura de la boquilla",
        label_hotbed_temp: "Temperatura de la cama caliente",
        label_fan_speed: "Velocidad del ventilador",
        label_aux_fan_speed: "Velocidad del ventilador AUX",
        label_box_fan_speed: "Velocidad del ventilador de la carcasa",
        print_pause: "Pausar impresión",
        print_resume: "Reanudar impresión",
        print_cancel: "Cancelar impresión",
        save_speed_mode: "Guardar modo de velocidad",
        save_target_nozzle: "Guardar temperatura objetivo de la boquilla",
        save_target_hotbed: "Guardar temperatura objetivo de la cama caliente",
        save_fan_speed: "Guardar velocidad del ventilador",
        save_aux_fan_speed: "Guardar velocidad del ventilador AUX",
        save_box_fan_speed: "Guardar velocidad del ventilador de la carcasa"
      },
      drying_settings: {
        heading: "Opciones de secado",
        button_preset: "Predefinido",
        button_stop_drying: "Detener secado",
        button_minutes: "min"
      },
      spool_settings: {
        heading: "Editando ranura",
        label_select_material: "Seleccionar material",
        label_select_colour: "Seleccionar color manualmente"
      },
      monitored_stats: {
        ETA: "Hora estimada",
        Elapsed: "Transcurrido",
        Remaining: "Restante",
        Status: "Estado",
        Online: "En línea",
        Availability: "Disponibilidad",
        Project: "Proyecto",
        Layer: "Capa",
        Hotend: "Hotend",
        Bed: "Cama",
        "T Hotend": "T. hotend",
        "T Bed": "T. cama",
        "Dry Status": "Estado de secado",
        "Dry Time": "Tiempo de secado",
        "Speed Mode": "Modo de velocidad",
        "Fan Speed": "Velocidad del ventilador",
        "On Time": "Tiempo de exposición",
        "Off Time": "Tiempo de apagado",
        "Bottom Time": "Tiempo de capas base",
        "Model Height": "Altura del modelo",
        "Bottom Layers": "Capas base",
        "Z Up Height": "Altura de elevación Z",
        "Z Up Speed": "Velocidad de subida Z",
        "Z Down Speed": "Velocidad de bajada Z"
      },
      media_view: {
        tabs: {
          camera: "Cámara",
          preview: "Vista previa",
          printer: "Impresora",
          printer_model: "Impresora + modelo"
        }
      }
    },
    vr = {
      initial: {
        printer_select: "Selecciona una impresora."
      },
      main: {
        title: "General",
        cards: {
          main: {
            description: "Información general de la impresora.",
            fields: {
              printer_name: "Nombre",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Modelo",
              printer_fw_version: "Versión de firmware",
              printer_fw_update_available: "Estado del firmware",
              printer_online: "En línea",
              printer_available: "Disponible",
              curr_nozzle_temp: "Temperatura actual de la boquilla",
              curr_hotbed_temp: "Temperatura actual de la cama caliente",
              target_nozzle_temp: "Temperatura objetivo de la boquilla",
              target_hotbed_temp: "Temperatura objetivo de la cama caliente",
              job_state: "Estado del trabajo",
              job_progress: "Progreso del trabajo",
              ace_fw_version: "Versión de firmware del ACE",
              ace_fw_update_available: "Estado del firmware del ACE",
              drying_active: "Estado de secado del ACE",
              drying_progress: "Progreso de secado del ACE"
            }
          }
        },
        groups: {
          machine: "Máquina",
          ace: "ACE",
          diagnostics: "Identificadores"
        },
        presets: {
          title: "Crea esto en tu propio panel",
          lede: "Cada una es la misma tarjeta de arriba, configurada de otra forma y mostrada con el ancho que le da una columna del panel. Las vistas previas nunca abren la cámara, así que aquí la sustituye el gráfico de la impresora. Copia una y pégala en una tarjeta Manual.",
          full: "Completa",
          compact: "Mosaico compacto",
          copy: "Copiar",
          copied: "Copiado",
          model: "Impresora + modelo",
          vertical: "Vertical"
        }
      },
      files_cloud: {
        title: "Archivos en la nube",
        cards: {}
      },
      files_local: {
        title: "Archivos locales",
        cards: {}
      },
      files_udisk: {
        title: "Archivos USB",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Imprimir (guardar en la nube del usuario)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Imprimir (sin guardar en la nube)",
        cards: {}
      },
      debug: {
        title: "Depuración",
        cards: {}
      }
    },
    fr = {
      title: br,
      common: mr,
      card: _r,
      panels: vr
    },
    yr = Object.freeze({
      __proto__: null,
      title: br,
      common: mr,
      card: _r,
      panels: vr,
      default: fr
    }),
    wr = "Anycubic Cloud",
    xr = {
      actions: {
        cancel: "Annuler",
        pause: "Pause",
        print: "Imprimer",
        resume: "Reprendre",
        yes: "Oui",
        no: "Non",
        save: "Enregistrer"
      },
      messages: {
        mqtt_unsupported: "Cette fonctionnalité nécessite MQTT pour récupérer les données, mais MQTT n'est malheureusement pas pris en charge par le mode d'authentification configuré."
      }
    },
    $r = {
      buttons: {
        print_settings: "Paramètres d'impression",
        dry: "Sécher",
        runout_refill: "Recharger"
      },
      configure: {
        tabs: {
          main: "Général",
          stats: "Statistiques",
          colours: "Préréglages de couleurs ACE"
        },
        labels: {
          printer_id: "Sélectionner l'imprimante",
          vertical: "Disposition verticale ?",
          round: "Arrondir les valeurs ?",
          use_24hr: "Format 24 h ?",
          show_settings_button: "Toujours afficher le bouton des paramètres d'impression ?",
          always_show: "Toujours afficher la carte ?",
          temperature_unit: "Unité de température",
          light_entity_id: "Entité lumière",
          power_entity_id: "Entité alimentation",
          camera_entity_id: "Entité caméra",
          scale_factor: "Facteur d'échelle",
          slot_colors: "Préréglages de couleurs des emplacements",
          media_view: "Vue principale",
          printer_art: "Illustration de l'imprimante",
          show_controls: "Afficher les boutons de contrôle",
          show_move_buttons: "Afficher les boutons de déplacement",
          sections: "Sections dépliables"
        },
        helpers: {
          light_entity_id: "Facultatif. Ajoute un bouton d'éclairage à l'en-tête de la carte — en général l'entité « Lumière de l'imprimante ».",
          power_entity_id: "Facultatif. Ajoute un bouton d'alimentation à l'en-tête de la carte. L'imprimante n'a pas d'interrupteur propre : indiquez ici la prise connectée sur laquelle elle est branchée. Laissez vide si vous n'en utilisez pas.",
          camera_entity_id: "Facultatif. Choisit la caméra affichée par la carte. Laissez vide pour laisser la carte décider."
        },
        options: {
          printer_art: {
            auto: "Automatique (détection)",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon / résine",
            fdm: "FDM générique"
          },
          media_view: {
            auto: "Automatique",
            camera: "Caméra",
            preview: "Aperçu du travail",
            printer: "Illustration de l'imprimante",
            printer_model: "Illustration + modèle",
            none: "Masqué"
          },
          sections: {
            filament: "Filament",
            insights: "Aperçus"
          }
        }
      },
      print_settings: {
        confirm_message: "{action} : êtes-vous sûr ?",
        label_nozzle_temp: "Température de la buse",
        label_hotbed_temp: "Température du plateau",
        label_fan_speed: "Vitesse du ventilateur",
        label_aux_fan_speed: "Ventilateur AUX",
        label_box_fan_speed: "Ventilateur boîtier ACE",
        print_pause: "Mettre l'impression en pause",
        print_resume: "Reprendre l'impression",
        print_cancel: "Annuler l'impression",
        save_speed_mode: "Enregistrer le mode de vitesse",
        save_target_nozzle: "Enregistrer la consigne buse",
        save_target_hotbed: "Enregistrer la consigne plateau",
        save_fan_speed: "Enregistrer le ventilateur",
        save_aux_fan_speed: "Enregistrer le ventilateur AUX",
        save_box_fan_speed: "Enregistrer le ventilateur boîtier"
      },
      drying_settings: {
        heading: "Options de séchage",
        button_preset: "Préréglage",
        button_stop_drying: "Arrêter le séchage",
        button_minutes: "min"
      },
      spool_settings: {
        heading: "Modifier l'emplacement",
        label_select_material: "Sélectionner le matériau",
        label_select_colour: "Choisir la couleur manuellement"
      },
      monitored_stats: {
        ETA: "Fin prévue",
        Elapsed: "Écoulé",
        Remaining: "Restant",
        Status: "État",
        Online: "En ligne",
        Availability: "Disponibilité",
        Project: "Tâche",
        Layer: "Couche",
        Hotend: "Buse",
        Bed: "Plateau",
        "T Hotend": "Buse cible",
        "T Bed": "Plateau cible",
        "Dry Status": "État du séchage",
        "Dry Time": "Durée de séchage",
        "Speed Mode": "Mode de vitesse",
        "Fan Speed": "Vitesse ventilateur",
        "On Time": "Temps d'exposition",
        "Off Time": "Temps de pause",
        "Bottom Time": "Exposition des couches de base",
        "Model Height": "Hauteur du modèle",
        "Bottom Layers": "Couches de base",
        "Z Up Height": "Hauteur de levée Z",
        "Z Up Speed": "Vitesse de montée Z",
        "Z Down Speed": "Vitesse de descente Z"
      },
      media_view: {
        tabs: {
          camera: "Caméra",
          preview: "Aperçu",
          printer: "Imprimante",
          printer_model: "Imprimante + modèle"
        }
      }
    },
    Er = {
      initial: {
        printer_select: "Sélectionnez une imprimante."
      },
      main: {
        title: "Aperçu",
        cards: {
          main: {
            description: "Informations générales sur l'imprimante.",
            fields: {
              printer_name: "Nom",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Modèle",
              printer_fw_version: "Version du firmware",
              printer_fw_update_available: "État du firmware",
              printer_online: "En ligne",
              printer_available: "Disponible",
              curr_nozzle_temp: "Température actuelle de la buse",
              curr_hotbed_temp: "Température actuelle du plateau",
              target_nozzle_temp: "Température cible de la buse",
              target_hotbed_temp: "Température cible du plateau",
              job_state: "État de la tâche",
              job_progress: "Progression de la tâche",
              ace_fw_version: "Version du firmware ACE",
              ace_fw_update_available: "État du firmware ACE",
              drying_active: "État du séchage ACE",
              drying_progress: "Progression du séchage ACE"
            }
          }
        },
        groups: {
          machine: "Machine",
          ace: "ACE",
          diagnostics: "Identifiants"
        },
        presets: {
          title: "Reproduire ceci sur votre tableau de bord",
          lede: "Chacune est la même carte que ci-dessus, réglée autrement, à la largeur qu'une colonne de tableau de bord lui donne. Les aperçus n'ouvrent jamais la caméra : l'illustration de l'imprimante la remplace ici. Copiez-en une et collez-la dans une carte manuelle.",
          full: "Complète",
          compact: "Tuile compacte",
          copy: "Copier",
          copied: "Copié",
          model: "Imprimante + modèle",
          vertical: "Verticale"
        }
      },
      files_cloud: {
        title: "Fichiers cloud",
        cards: {}
      },
      files_local: {
        title: "Fichiers locaux",
        cards: {}
      },
      files_udisk: {
        title: "Fichiers USB",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Imprimer (enregistrer dans votre cloud)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Imprimer (sans enregistrement cloud)",
        cards: {}
      },
      debug: {
        title: "Débogage",
        cards: {}
      }
    },
    Cr = {
      title: wr,
      common: xr,
      card: $r,
      panels: Er
    },
    Sr = Object.freeze({
      __proto__: null,
      title: wr,
      common: xr,
      card: $r,
      panels: Er,
      default: Cr
    }),
    kr = "Anycubic Cloud",
    Ar = {
      actions: {
        cancel: "Annuleren",
        pause: "Pauzeren",
        print: "Printen",
        resume: "Hervatten",
        yes: "Ja",
        no: "Nee",
        save: "Opslaan"
      },
      messages: {
        mqtt_unsupported: "Deze functie heeft MQTT nodig om gegevens op te halen, maar MQTT wordt helaas niet ondersteund door de ingestelde authenticatiemethode."
      }
    },
    Pr = {
      buttons: {
        print_settings: "Printinstellingen",
        dry: "Drogen",
        runout_refill: "Bijvullen"
      },
      configure: {
        tabs: {
          main: "Algemeen",
          stats: "Statistieken",
          colours: "ACE-kleurvoorinstellingen"
        },
        labels: {
          printer_id: "Printer selecteren",
          vertical: "Verticale indeling?",
          round: "Waarden afronden?",
          use_24hr: "24-uursnotatie gebruiken?",
          show_settings_button: "Knop printinstellingen altijd tonen?",
          always_show: "Kaart altijd tonen?",
          temperature_unit: "Temperatuureenheid",
          light_entity_id: "Licht-entiteit",
          power_entity_id: "Stroom-entiteit",
          camera_entity_id: "Camera-entiteit",
          scale_factor: "Schaalfactor",
          slot_colors: "Kleurvoorinstellingen per slot",
          media_view: "Hoofdweergave",
          printer_art: "Printerafbeelding",
          show_controls: "Bedieningsknoppen tonen",
          show_move_buttons: "Verplaatsknoppen tonen",
          sections: "Uitklapbare secties"
        },
        helpers: {
          light_entity_id: "Optioneel. Voegt een lichtknop toe aan de kop van de kaart — meestal de entiteit ‘Printerlicht’ van de printer zelf.",
          power_entity_id: "Optioneel. Voegt een aan/uit-knop toe aan de kop van de kaart. De printer heeft zelf geen schakelaar, dus dit is voor een slimme stekker waarop hij is aangesloten. Laat leeg als je er geen gebruikt.",
          camera_entity_id: "Optioneel. Bepaalt welke camera de kaart toont. Laat leeg om de kaart te laten kiezen."
        },
        options: {
          printer_art: {
            auto: "Automatisch (detecteren)",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon / hars",
            fdm: "Algemene FDM"
          },
          media_view: {
            auto: "Automatisch",
            camera: "Camera",
            preview: "Afdrukvoorbeeld",
            printer: "Printerafbeelding",
            printer_model: "Printerafbeelding + model",
            none: "Verborgen"
          },
          sections: {
            filament: "Filament",
            insights: "Inzichten"
          }
        }
      },
      print_settings: {
        confirm_message: "{action}: weet u het zeker?",
        label_nozzle_temp: "Nozzletemperatuur",
        label_hotbed_temp: "Bedtemperatuur",
        label_fan_speed: "Ventilatorsnelheid",
        label_aux_fan_speed: "Hulpventilator",
        label_box_fan_speed: "ACE-boxventilator",
        print_pause: "Print pauzeren",
        print_resume: "Print hervatten",
        print_cancel: "Print annuleren",
        save_speed_mode: "Snelheidsmodus opslaan",
        save_target_nozzle: "Doeltemperatuur nozzle opslaan",
        save_target_hotbed: "Doeltemperatuur bed opslaan",
        save_fan_speed: "Ventilatorsnelheid opslaan",
        save_aux_fan_speed: "Hulpventilator opslaan",
        save_box_fan_speed: "ACE-boxventilator opslaan"
      },
      drying_settings: {
        heading: "Droogopties",
        button_preset: "Voorinstelling",
        button_stop_drying: "Drogen stoppen",
        button_minutes: "min"
      },
      spool_settings: {
        heading: "Slot bewerken",
        label_select_material: "Materiaal selecteren",
        label_select_colour: "Kleur handmatig selecteren"
      },
      monitored_stats: {
        ETA: "Verwacht einde",
        Elapsed: "Verstreken",
        Remaining: "Resterend",
        Status: "Status",
        Online: "Online",
        Availability: "Beschikbaarheid",
        Project: "Printtaak",
        Layer: "Laag",
        Hotend: "Nozzle",
        Bed: "Bed",
        "T Hotend": "Doel nozzle",
        "T Bed": "Doel bed",
        "Dry Status": "Droogstatus",
        "Dry Time": "Droogtijd",
        "Speed Mode": "Snelheidsmodus",
        "Fan Speed": "Ventilatorsnelheid",
        "On Time": "Belichtingstijd",
        "Off Time": "Wachttijd",
        "Bottom Time": "Belichting bodemlagen",
        "Model Height": "Modelhoogte",
        "Bottom Layers": "Bodemlagen",
        "Z Up Height": "Z-hefhoogte",
        "Z Up Speed": "Z-hefsnelheid",
        "Z Down Speed": "Z-daalsnelheid"
      },
      media_view: {
        tabs: {
          camera: "Camera",
          preview: "Voorbeeld",
          printer: "Printer",
          printer_model: "Printer + model"
        }
      }
    },
    Tr = {
      initial: {
        printer_select: "Selecteer een printer."
      },
      main: {
        title: "Overzicht",
        cards: {
          main: {
            description: "Algemene informatie over de printer.",
            fields: {
              printer_name: "Naam",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Model",
              printer_fw_version: "Firmwareversie",
              printer_fw_update_available: "Firmwarestatus",
              printer_online: "Online",
              printer_available: "Beschikbaar",
              curr_nozzle_temp: "Huidige nozzletemperatuur",
              curr_hotbed_temp: "Huidige bedtemperatuur",
              target_nozzle_temp: "Doeltemperatuur nozzle",
              target_hotbed_temp: "Doeltemperatuur bed",
              job_state: "Taakstatus",
              job_progress: "Taakvoortgang",
              ace_fw_version: "ACE-firmwareversie",
              ace_fw_update_available: "ACE-firmwarestatus",
              drying_active: "ACE-droogstatus",
              drying_progress: "ACE-droogvoortgang"
            }
          }
        },
        groups: {
          machine: "Machine",
          ace: "ACE",
          diagnostics: "Identificatie"
        },
        presets: {
          title: "Bouw dit op je eigen dashboard",
          lede: "Elk hiervan is dezelfde kaart als hierboven, anders ingesteld, op de breedte die een dashboardkolom geeft. Voorbeelden openen nooit de camera; de printerafbeelding staat hier in de plaats. Kopieer er een en plak die in een handmatige kaart.",
          full: "Volledig",
          compact: "Compacte tegel",
          copy: "Kopiëren",
          copied: "Gekopieerd",
          model: "Printer + model",
          vertical: "Verticaal"
        }
      },
      files_cloud: {
        title: "Cloudbestanden",
        cards: {}
      },
      files_local: {
        title: "Lokale bestanden",
        cards: {}
      },
      files_udisk: {
        title: "USB-bestanden",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Printen (opslaan in uw cloud)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Printen (niet in cloud opslaan)",
        cards: {}
      },
      debug: {
        title: "Debug",
        cards: {}
      }
    },
    Mr = {
      title: kr,
      common: Ar,
      card: Pr,
      panels: Tr
    },
    Hr = Object.freeze({
      __proto__: null,
      title: kr,
      common: Ar,
      card: Pr,
      panels: Tr,
      default: Mr
    }),
    Ir = "Anycubic Cloud",
    Lr = {
      actions: {
        cancel: "取消",
        pause: "暂停",
        print: "打印",
        resume: "恢复",
        yes: "是",
        no: "否",
        save: "保存"
      },
      messages: {
        mqtt_unsupported: "此功能需要通过 MQTT 获取数据，但当前配置的认证方式不支持 MQTT。"
      }
    },
    Fr = {
      buttons: {
        print_settings: "打印设置",
        dry: "烘干",
        runout_refill: "续料"
      },
      configure: {
        tabs: {
          main: "常规",
          stats: "统计",
          colours: "ACE 颜色预设"
        },
        labels: {
          printer_id: "选择打印机",
          vertical: "垂直布局？",
          round: "统计数据取整？",
          use_24hr: "使用 24 小时制？",
          show_settings_button: "始终显示打印设置按钮？",
          always_show: "始终显示卡片？",
          temperature_unit: "温度单位",
          light_entity_id: "灯光实体",
          power_entity_id: "电源实体",
          camera_entity_id: "摄像头实体",
          scale_factor: "缩放比例",
          slot_colors: "槽位颜色预设",
          media_view: "主视图",
          printer_art: "打印机图形",
          show_controls: "显示控制按钮",
          show_move_buttons: "显示移动按钮",
          sections: "可展开区块"
        },
        helpers: {
          light_entity_id: "可选。在卡片顶部添加灯光开关，通常选择打印机自带的「打印机灯光」实体。",
          power_entity_id: "可选。在卡片顶部添加电源开关。打印机本身没有电源开关，这里应选择它所连接的智能插座。不使用可留空。",
          camera_entity_id: "可选。指定卡片显示哪个摄像头。留空则由卡片自动选择。"
        },
        options: {
          printer_art: {
            auto: "自动（检测）",
            kobra_s1: "Kobra S1",
            kobra_s1_combo: "Kobra S1 Combo",
            kobra_3: "Kobra 3 / Kobra 2",
            resin: "Photon（树脂）",
            fdm: "通用 FDM"
          },
          media_view: {
            auto: "自动",
            camera: "摄像头",
            preview: "打印预览",
            printer: "打印机图形",
            printer_model: "打印机图形 + 模型",
            none: "隐藏"
          },
          sections: {
            filament: "耗材",
            insights: "洞察"
          }
        }
      },
      print_settings: {
        confirm_message: "确定要{action}当前打印吗？",
        label_nozzle_temp: "喷嘴温度",
        label_hotbed_temp: "热床温度",
        label_fan_speed: "风扇转速",
        label_aux_fan_speed: "辅助风扇转速",
        label_box_fan_speed: "料盒风扇转速",
        print_pause: "暂停打印",
        print_resume: "恢复打印",
        print_cancel: "取消打印",
        save_speed_mode: "保存速度模式",
        save_target_nozzle: "保存目标喷嘴",
        save_target_hotbed: "保存目标热床",
        save_fan_speed: "保存风扇转速",
        save_aux_fan_speed: "保存辅助风扇转速",
        save_box_fan_speed: "保存料盒风扇转速"
      },
      drying_settings: {
        heading: "烘干选项",
        button_preset: "预设",
        button_stop_drying: "停止烘干",
        button_minutes: "分钟"
      },
      spool_settings: {
        heading: "编辑槽位",
        label_select_material: "选择材料",
        label_select_colour: "手动选择颜色"
      },
      monitored_stats: {
        ETA: "预计完成",
        Elapsed: "已用时间",
        Remaining: "剩余时间",
        Status: "状态",
        Online: "在线",
        Availability: "可用性",
        Project: "打印任务",
        Layer: "层数",
        Hotend: "喷嘴",
        Bed: "热床",
        "T Hotend": "目标喷嘴",
        "T Bed": "目标热床",
        "Dry Status": "烘干状态",
        "Dry Time": "烘干时间",
        "Speed Mode": "速度模式",
        "Fan Speed": "风扇转速",
        "On Time": "曝光时间",
        "Off Time": "关光时间",
        "Bottom Time": "底层曝光",
        "Model Height": "模型高度",
        "Bottom Layers": "底层层数",
        "Z Up Height": "Z 抬升高度",
        "Z Up Speed": "Z 抬升速度",
        "Z Down Speed": "Z 下降速度"
      },
      media_view: {
        tabs: {
          camera: "摄像头",
          preview: "预览",
          printer: "打印机",
          printer_model: "打印机 + 模型"
        }
      }
    },
    Br = {
      initial: {
        printer_select: "请选择打印机。"
      },
      main: {
        title: "概览",
        cards: {
          main: {
            description: "打印机的基本信息。",
            fields: {
              printer_name: "名称",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "型号",
              printer_fw_version: "固件版本",
              printer_fw_update_available: "固件状态",
              printer_online: "在线",
              printer_available: "可用",
              curr_nozzle_temp: "当前喷嘴温度",
              curr_hotbed_temp: "当前热床温度",
              target_nozzle_temp: "目标喷嘴温度",
              target_hotbed_temp: "目标热床温度",
              job_state: "任务状态",
              job_progress: "任务进度",
              ace_fw_version: "ACE 固件版本",
              ace_fw_update_available: "ACE 固件状态",
              drying_active: "ACE 烘干状态",
              drying_progress: "ACE 烘干进度"
            }
          }
        },
        groups: {
          machine: "设备",
          ace: "ACE",
          diagnostics: "标识信息"
        },
        presets: {
          title: "在你自己的仪表板上搭建",
          lede: "下面每一张都是上方的同一张卡片，只是设置不同，并按仪表板栏位的宽度显示。预览不会打开摄像头，此处以打印机图形代替。复制一段并粘贴到手动卡片中。",
          full: "完整",
          compact: "紧凑磁贴",
          copy: "复制",
          copied: "已复制",
          model: "打印机 + 模型",
          vertical: "竖向"
        }
      },
      files_cloud: {
        title: "云端文件",
        cards: {}
      },
      files_local: {
        title: "本地文件",
        cards: {}
      },
      files_udisk: {
        title: "U 盘文件",
        cards: {}
      },
      print_save_in_cloud: {
        title: "打印（保存到用户云端）",
        cards: {}
      },
      print_no_cloud_save: {
        title: "打印（不保存到云端）",
        cards: {}
      },
      debug: {
        title: "调试",
        cards: {}
      }
    },
    Dr = {
      title: Ir,
      common: Lr,
      card: Fr,
      panels: Br
    },
    zr = Object.freeze({
      __proto__: null,
      title: Ir,
      common: Lr,
      card: Fr,
      panels: Br,
      default: Dr
    });
  function Or(t) {
    return t.type === er.literal;
  }
  function Nr(t) {
    return t.type === er.argument;
  }
  function jr(t) {
    return t.type === er.number;
  }
  function Ur(t) {
    return t.type === er.date;
  }
  function Vr(t) {
    return t.type === er.time;
  }
  function Rr(t) {
    return t.type === er.select;
  }
  function Gr(t) {
    return t.type === er.plural;
  }
  function Zr(t) {
    return t.type === er.pound;
  }
  function Kr(t) {
    return t.type === er.tag;
  }
  function Yr(t) {
    return !(!t || "object" != typeof t || t.type !== ir.number);
  }
  function qr(t) {
    return !(!t || "object" != typeof t || t.type !== ir.dateTime);
  }
  !function (t) {
    t[t.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", t[t.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", t[t.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", t[t.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", t[t.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", t[t.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", t[t.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", t[t.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", t[t.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", t[t.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", t[t.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", t[t.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", t[t.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", t[t.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", t[t.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", t[t.INVALID_TAG = 23] = "INVALID_TAG", t[t.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", t[t.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", t[t.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
  }(tr || (tr = {})), function (t) {
    t[t.literal = 0] = "literal", t[t.argument = 1] = "argument", t[t.number = 2] = "number", t[t.date = 3] = "date", t[t.time = 4] = "time", t[t.select = 5] = "select", t[t.plural = 6] = "plural", t[t.pound = 7] = "pound", t[t.tag = 8] = "tag";
  }(er || (er = {})), function (t) {
    t[t.number = 0] = "number", t[t.dateTime = 1] = "dateTime";
  }(ir || (ir = {}));
  var Wr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
    Xr = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
  function Qr(t) {
    var e = {};
    return t.replace(Xr, function (t) {
      var i = t.length;
      switch (t[0]) {
        case "G":
          e.era = 4 === i ? "long" : 5 === i ? "narrow" : "short";
          break;
        case "y":
          e.year = 2 === i ? "2-digit" : "numeric";
          break;
        case "Y":
        case "u":
        case "U":
        case "r":
          throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
        case "q":
        case "Q":
          throw new RangeError("`q/Q` (quarter) patterns are not supported");
        case "M":
        case "L":
          e.month = ["numeric", "2-digit", "short", "long", "narrow"][i - 1];
          break;
        case "w":
        case "W":
          throw new RangeError("`w/W` (week) patterns are not supported");
        case "d":
          e.day = ["numeric", "2-digit"][i - 1];
          break;
        case "D":
        case "F":
        case "g":
          throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
        case "E":
          e.weekday = 4 === i ? "long" : 5 === i ? "narrow" : "short";
          break;
        case "e":
          if (i < 4) throw new RangeError("`e..eee` (weekday) patterns are not supported");
          e.weekday = ["short", "long", "narrow", "short"][i - 4];
          break;
        case "c":
          if (i < 4) throw new RangeError("`c..ccc` (weekday) patterns are not supported");
          e.weekday = ["short", "long", "narrow", "short"][i - 4];
          break;
        case "a":
          e.hour12 = !0;
          break;
        case "b":
        case "B":
          throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
        case "h":
          e.hourCycle = "h12", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "H":
          e.hourCycle = "h23", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "K":
          e.hourCycle = "h11", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "k":
          e.hourCycle = "h24", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "j":
        case "J":
        case "C":
          throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
        case "m":
          e.minute = ["numeric", "2-digit"][i - 1];
          break;
        case "s":
          e.second = ["numeric", "2-digit"][i - 1];
          break;
        case "S":
        case "A":
          throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
        case "z":
          e.timeZoneName = i < 4 ? "short" : "long";
          break;
        case "Z":
        case "O":
        case "v":
        case "V":
        case "X":
        case "x":
          throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
      }
      return "";
    }), e;
  }
  var Jr = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
  var ta = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,
    ea = /^(@+)?(\+|#+)?[rs]?$/g,
    ia = /(\*)(0+)|(#+)(0+)|(0+)/g,
    ra = /^(0+)$/;
  function aa(t) {
    var e = {};
    return "r" === t[t.length - 1] ? e.roundingPriority = "morePrecision" : "s" === t[t.length - 1] && (e.roundingPriority = "lessPrecision"), t.replace(ea, function (t, i, r) {
      return "string" != typeof r ? (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length) : "+" === r ? e.minimumSignificantDigits = i.length : "#" === i[0] ? e.maximumSignificantDigits = i.length : (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length + ("string" == typeof r ? r.length : 0)), "";
    }), e;
  }
  function na(t) {
    switch (t) {
      case "sign-auto":
        return {
          signDisplay: "auto"
        };
      case "sign-accounting":
      case "()":
        return {
          currencySign: "accounting"
        };
      case "sign-always":
      case "+!":
        return {
          signDisplay: "always"
        };
      case "sign-accounting-always":
      case "()!":
        return {
          signDisplay: "always",
          currencySign: "accounting"
        };
      case "sign-except-zero":
      case "+?":
        return {
          signDisplay: "exceptZero"
        };
      case "sign-accounting-except-zero":
      case "()?":
        return {
          signDisplay: "exceptZero",
          currencySign: "accounting"
        };
      case "sign-never":
      case "+_":
        return {
          signDisplay: "never"
        };
    }
  }
  function sa(t) {
    var e;
    if ("E" === t[0] && "E" === t[1] ? (e = {
      notation: "engineering"
    }, t = t.slice(2)) : "E" === t[0] && (e = {
      notation: "scientific"
    }, t = t.slice(1)), e) {
      var i = t.slice(0, 2);
      if ("+!" === i ? (e.signDisplay = "always", t = t.slice(2)) : "+?" === i && (e.signDisplay = "exceptZero", t = t.slice(2)), !ra.test(t)) throw new Error("Malformed concise eng/scientific notation");
      e.minimumIntegerDigits = t.length;
    }
    return e;
  }
  function oa(t) {
    var e = na(t);
    return e || {};
  }
  function la(t) {
    for (var e = {}, i = 0, a = t; i < a.length; i++) {
      var n = a[i];
      switch (n.stem) {
        case "percent":
        case "%":
          e.style = "percent";
          continue;
        case "%x100":
          e.style = "percent", e.scale = 100;
          continue;
        case "currency":
          e.style = "currency", e.currency = n.options[0];
          continue;
        case "group-off":
        case ",_":
          e.useGrouping = !1;
          continue;
        case "precision-integer":
        case ".":
          e.maximumFractionDigits = 0;
          continue;
        case "measure-unit":
        case "unit":
          e.style = "unit", e.unit = n.options[0].replace(/^(.*?)-/, "");
          continue;
        case "compact-short":
        case "K":
          e.notation = "compact", e.compactDisplay = "short";
          continue;
        case "compact-long":
        case "KK":
          e.notation = "compact", e.compactDisplay = "long";
          continue;
        case "scientific":
          e = r(r(r({}, e), {
            notation: "scientific"
          }), n.options.reduce(function (t, e) {
            return r(r({}, t), oa(e));
          }, {}));
          continue;
        case "engineering":
          e = r(r(r({}, e), {
            notation: "engineering"
          }), n.options.reduce(function (t, e) {
            return r(r({}, t), oa(e));
          }, {}));
          continue;
        case "notation-simple":
          e.notation = "standard";
          continue;
        case "unit-width-narrow":
          e.currencyDisplay = "narrowSymbol", e.unitDisplay = "narrow";
          continue;
        case "unit-width-short":
          e.currencyDisplay = "code", e.unitDisplay = "short";
          continue;
        case "unit-width-full-name":
          e.currencyDisplay = "name", e.unitDisplay = "long";
          continue;
        case "unit-width-iso-code":
          e.currencyDisplay = "symbol";
          continue;
        case "scale":
          e.scale = parseFloat(n.options[0]);
          continue;
        case "rounding-mode-floor":
          e.roundingMode = "floor";
          continue;
        case "rounding-mode-ceiling":
          e.roundingMode = "ceil";
          continue;
        case "rounding-mode-down":
          e.roundingMode = "trunc";
          continue;
        case "rounding-mode-up":
          e.roundingMode = "expand";
          continue;
        case "rounding-mode-half-even":
          e.roundingMode = "halfEven";
          continue;
        case "rounding-mode-half-down":
          e.roundingMode = "halfTrunc";
          continue;
        case "rounding-mode-half-up":
          e.roundingMode = "halfExpand";
          continue;
        case "integer-width":
          if (n.options.length > 1) throw new RangeError("integer-width stems only accept a single optional option");
          n.options[0].replace(ia, function (t, i, r, a, n, s) {
            if (i) e.minimumIntegerDigits = r.length;else {
              if (a && n) throw new Error("We currently do not support maximum integer digits");
              if (s) throw new Error("We currently do not support exact integer digits");
            }
            return "";
          });
          continue;
      }
      if (ra.test(n.stem)) e.minimumIntegerDigits = n.stem.length;else if (ta.test(n.stem)) {
        if (n.options.length > 1) throw new RangeError("Fraction-precision stems only accept a single optional option");
        n.stem.replace(ta, function (t, i, r, a, n, s) {
          return "*" === r ? e.minimumFractionDigits = i.length : a && "#" === a[0] ? e.maximumFractionDigits = a.length : n && s ? (e.minimumFractionDigits = n.length, e.maximumFractionDigits = n.length + s.length) : (e.minimumFractionDigits = i.length, e.maximumFractionDigits = i.length), "";
        });
        var s = n.options[0];
        "w" === s ? e = r(r({}, e), {
          trailingZeroDisplay: "stripIfInteger"
        }) : s && (e = r(r({}, e), aa(s)));
      } else if (ea.test(n.stem)) e = r(r({}, e), aa(n.stem));else {
        var o = na(n.stem);
        o && (e = r(r({}, e), o));
        var l = sa(n.stem);
        l && (e = r(r({}, e), l));
      }
    }
    return e;
  }
  var ca,
    da = {
      "001": ["H", "h"],
      AC: ["H", "h", "hb", "hB"],
      AD: ["H", "hB"],
      AE: ["h", "hB", "hb", "H"],
      AF: ["H", "hb", "hB", "h"],
      AG: ["h", "hb", "H", "hB"],
      AI: ["H", "h", "hb", "hB"],
      AL: ["h", "H", "hB"],
      AM: ["H", "hB"],
      AO: ["H", "hB"],
      AR: ["H", "h", "hB", "hb"],
      AS: ["h", "H"],
      AT: ["H", "hB"],
      AU: ["h", "hb", "H", "hB"],
      AW: ["H", "hB"],
      AX: ["H"],
      AZ: ["H", "hB", "h"],
      BA: ["H", "hB", "h"],
      BB: ["h", "hb", "H", "hB"],
      BD: ["h", "hB", "H"],
      BE: ["H", "hB"],
      BF: ["H", "hB"],
      BG: ["H", "hB", "h"],
      BH: ["h", "hB", "hb", "H"],
      BI: ["H", "h"],
      BJ: ["H", "hB"],
      BL: ["H", "hB"],
      BM: ["h", "hb", "H", "hB"],
      BN: ["hb", "hB", "h", "H"],
      BO: ["H", "hB", "h", "hb"],
      BQ: ["H"],
      BR: ["H", "hB"],
      BS: ["h", "hb", "H", "hB"],
      BT: ["h", "H"],
      BW: ["H", "h", "hb", "hB"],
      BY: ["H", "h"],
      BZ: ["H", "h", "hb", "hB"],
      CA: ["h", "hb", "H", "hB"],
      CC: ["H", "h", "hb", "hB"],
      CD: ["hB", "H"],
      CF: ["H", "h", "hB"],
      CG: ["H", "hB"],
      CH: ["H", "hB", "h"],
      CI: ["H", "hB"],
      CK: ["H", "h", "hb", "hB"],
      CL: ["H", "h", "hB", "hb"],
      CM: ["H", "h", "hB"],
      CN: ["H", "hB", "hb", "h"],
      CO: ["h", "H", "hB", "hb"],
      CP: ["H"],
      CR: ["H", "h", "hB", "hb"],
      CU: ["H", "h", "hB", "hb"],
      CV: ["H", "hB"],
      CW: ["H", "hB"],
      CX: ["H", "h", "hb", "hB"],
      CY: ["h", "H", "hb", "hB"],
      CZ: ["H"],
      DE: ["H", "hB"],
      DG: ["H", "h", "hb", "hB"],
      DJ: ["h", "H"],
      DK: ["H"],
      DM: ["h", "hb", "H", "hB"],
      DO: ["h", "H", "hB", "hb"],
      DZ: ["h", "hB", "hb", "H"],
      EA: ["H", "h", "hB", "hb"],
      EC: ["H", "hB", "h", "hb"],
      EE: ["H", "hB"],
      EG: ["h", "hB", "hb", "H"],
      EH: ["h", "hB", "hb", "H"],
      ER: ["h", "H"],
      ES: ["H", "hB", "h", "hb"],
      ET: ["hB", "hb", "h", "H"],
      FI: ["H"],
      FJ: ["h", "hb", "H", "hB"],
      FK: ["H", "h", "hb", "hB"],
      FM: ["h", "hb", "H", "hB"],
      FO: ["H", "h"],
      FR: ["H", "hB"],
      GA: ["H", "hB"],
      GB: ["H", "h", "hb", "hB"],
      GD: ["h", "hb", "H", "hB"],
      GE: ["H", "hB", "h"],
      GF: ["H", "hB"],
      GG: ["H", "h", "hb", "hB"],
      GH: ["h", "H"],
      GI: ["H", "h", "hb", "hB"],
      GL: ["H", "h"],
      GM: ["h", "hb", "H", "hB"],
      GN: ["H", "hB"],
      GP: ["H", "hB"],
      GQ: ["H", "hB", "h", "hb"],
      GR: ["h", "H", "hb", "hB"],
      GT: ["H", "h", "hB", "hb"],
      GU: ["h", "hb", "H", "hB"],
      GW: ["H", "hB"],
      GY: ["h", "hb", "H", "hB"],
      HK: ["h", "hB", "hb", "H"],
      HN: ["H", "h", "hB", "hb"],
      HR: ["H", "hB"],
      HU: ["H", "h"],
      IC: ["H", "h", "hB", "hb"],
      ID: ["H"],
      IE: ["H", "h", "hb", "hB"],
      IL: ["H", "hB"],
      IM: ["H", "h", "hb", "hB"],
      IN: ["h", "H"],
      IO: ["H", "h", "hb", "hB"],
      IQ: ["h", "hB", "hb", "H"],
      IR: ["hB", "H"],
      IS: ["H"],
      IT: ["H", "hB"],
      JE: ["H", "h", "hb", "hB"],
      JM: ["h", "hb", "H", "hB"],
      JO: ["h", "hB", "hb", "H"],
      JP: ["H", "K", "h"],
      KE: ["hB", "hb", "H", "h"],
      KG: ["H", "h", "hB", "hb"],
      KH: ["hB", "h", "H", "hb"],
      KI: ["h", "hb", "H", "hB"],
      KM: ["H", "h", "hB", "hb"],
      KN: ["h", "hb", "H", "hB"],
      KP: ["h", "H", "hB", "hb"],
      KR: ["h", "H", "hB", "hb"],
      KW: ["h", "hB", "hb", "H"],
      KY: ["h", "hb", "H", "hB"],
      KZ: ["H", "hB"],
      LA: ["H", "hb", "hB", "h"],
      LB: ["h", "hB", "hb", "H"],
      LC: ["h", "hb", "H", "hB"],
      LI: ["H", "hB", "h"],
      LK: ["H", "h", "hB", "hb"],
      LR: ["h", "hb", "H", "hB"],
      LS: ["h", "H"],
      LT: ["H", "h", "hb", "hB"],
      LU: ["H", "h", "hB"],
      LV: ["H", "hB", "hb", "h"],
      LY: ["h", "hB", "hb", "H"],
      MA: ["H", "h", "hB", "hb"],
      MC: ["H", "hB"],
      MD: ["H", "hB"],
      ME: ["H", "hB", "h"],
      MF: ["H", "hB"],
      MG: ["H", "h"],
      MH: ["h", "hb", "H", "hB"],
      MK: ["H", "h", "hb", "hB"],
      ML: ["H"],
      MM: ["hB", "hb", "H", "h"],
      MN: ["H", "h", "hb", "hB"],
      MO: ["h", "hB", "hb", "H"],
      MP: ["h", "hb", "H", "hB"],
      MQ: ["H", "hB"],
      MR: ["h", "hB", "hb", "H"],
      MS: ["H", "h", "hb", "hB"],
      MT: ["H", "h"],
      MU: ["H", "h"],
      MV: ["H", "h"],
      MW: ["h", "hb", "H", "hB"],
      MX: ["H", "h", "hB", "hb"],
      MY: ["hb", "hB", "h", "H"],
      MZ: ["H", "hB"],
      NA: ["h", "H", "hB", "hb"],
      NC: ["H", "hB"],
      NE: ["H"],
      NF: ["H", "h", "hb", "hB"],
      NG: ["H", "h", "hb", "hB"],
      NI: ["H", "h", "hB", "hb"],
      NL: ["H", "hB"],
      NO: ["H", "h"],
      NP: ["H", "h", "hB"],
      NR: ["H", "h", "hb", "hB"],
      NU: ["H", "h", "hb", "hB"],
      NZ: ["h", "hb", "H", "hB"],
      OM: ["h", "hB", "hb", "H"],
      PA: ["h", "H", "hB", "hb"],
      PE: ["H", "hB", "h", "hb"],
      PF: ["H", "h", "hB"],
      PG: ["h", "H"],
      PH: ["h", "hB", "hb", "H"],
      PK: ["h", "hB", "H"],
      PL: ["H", "h"],
      PM: ["H", "hB"],
      PN: ["H", "h", "hb", "hB"],
      PR: ["h", "H", "hB", "hb"],
      PS: ["h", "hB", "hb", "H"],
      PT: ["H", "hB"],
      PW: ["h", "H"],
      PY: ["H", "h", "hB", "hb"],
      QA: ["h", "hB", "hb", "H"],
      RE: ["H", "hB"],
      RO: ["H", "hB"],
      RS: ["H", "hB", "h"],
      RU: ["H"],
      RW: ["H", "h"],
      SA: ["h", "hB", "hb", "H"],
      SB: ["h", "hb", "H", "hB"],
      SC: ["H", "h", "hB"],
      SD: ["h", "hB", "hb", "H"],
      SE: ["H"],
      SG: ["h", "hb", "H", "hB"],
      SH: ["H", "h", "hb", "hB"],
      SI: ["H", "hB"],
      SJ: ["H"],
      SK: ["H"],
      SL: ["h", "hb", "H", "hB"],
      SM: ["H", "h", "hB"],
      SN: ["H", "h", "hB"],
      SO: ["h", "H"],
      SR: ["H", "hB"],
      SS: ["h", "hb", "H", "hB"],
      ST: ["H", "hB"],
      SV: ["H", "h", "hB", "hb"],
      SX: ["H", "h", "hb", "hB"],
      SY: ["h", "hB", "hb", "H"],
      SZ: ["h", "hb", "H", "hB"],
      TA: ["H", "h", "hb", "hB"],
      TC: ["h", "hb", "H", "hB"],
      TD: ["h", "H", "hB"],
      TF: ["H", "h", "hB"],
      TG: ["H", "hB"],
      TH: ["H", "h"],
      TJ: ["H", "h"],
      TL: ["H", "hB", "hb", "h"],
      TM: ["H", "h"],
      TN: ["h", "hB", "hb", "H"],
      TO: ["h", "H"],
      TR: ["H", "hB"],
      TT: ["h", "hb", "H", "hB"],
      TW: ["hB", "hb", "h", "H"],
      TZ: ["hB", "hb", "H", "h"],
      UA: ["H", "hB", "h"],
      UG: ["hB", "hb", "H", "h"],
      UM: ["h", "hb", "H", "hB"],
      US: ["h", "hb", "H", "hB"],
      UY: ["H", "h", "hB", "hb"],
      UZ: ["H", "hB", "h"],
      VA: ["H", "h", "hB"],
      VC: ["h", "hb", "H", "hB"],
      VE: ["h", "H", "hB", "hb"],
      VG: ["h", "hb", "H", "hB"],
      VI: ["h", "hb", "H", "hB"],
      VN: ["H", "h"],
      VU: ["h", "H"],
      WF: ["H", "hB"],
      WS: ["h", "H"],
      XK: ["H", "hB", "h"],
      YE: ["h", "hB", "hb", "H"],
      YT: ["H", "hB"],
      ZA: ["H", "h", "hb", "hB"],
      ZM: ["h", "hb", "H", "hB"],
      ZW: ["H", "h"],
      "af-ZA": ["H", "h", "hB", "hb"],
      "ar-001": ["h", "hB", "hb", "H"],
      "ca-ES": ["H", "h", "hB"],
      "en-001": ["h", "hb", "H", "hB"],
      "es-BO": ["H", "h", "hB", "hb"],
      "es-BR": ["H", "h", "hB", "hb"],
      "es-EC": ["H", "h", "hB", "hb"],
      "es-ES": ["H", "h", "hB", "hb"],
      "es-GQ": ["H", "h", "hB", "hb"],
      "es-PE": ["H", "h", "hB", "hb"],
      "fr-CA": ["H", "h", "hB"],
      "gl-ES": ["H", "h", "hB"],
      "gu-IN": ["hB", "hb", "h", "H"],
      "hi-IN": ["hB", "h", "H"],
      "it-CH": ["H", "h", "hB"],
      "it-IT": ["H", "h", "hB"],
      "kn-IN": ["hB", "h", "H"],
      "ml-IN": ["hB", "h", "H"],
      "mr-IN": ["hB", "hb", "h", "H"],
      "pa-IN": ["hB", "hb", "h", "H"],
      "ta-IN": ["hB", "h", "hb", "H"],
      "te-IN": ["hB", "h", "H"],
      "zu-ZA": ["H", "hB", "hb", "h"]
    };
  function ha(t) {
    var e = t.hourCycle;
    if (void 0 === e && t.hourCycles && t.hourCycles.length && (e = t.hourCycles[0]), e) switch (e) {
      case "h24":
        return "k";
      case "h23":
        return "H";
      case "h12":
        return "h";
      case "h11":
        return "K";
      default:
        throw new Error("Invalid hourCycle");
    }
    var i,
      r = t.language;
    return "root" !== r && (i = t.maximize().region), (da[i || ""] || da[r || ""] || da["".concat(r, "-001")] || da["001"])[0];
  }
  var pa = new RegExp("^".concat(Wr.source, "*")),
    ua = new RegExp("".concat(Wr.source, "*$"));
  function ga(t, e) {
    return {
      start: t,
      end: e
    };
  }
  var ba = !!String.prototype.startsWith && "_a".startsWith("a", 1),
    ma = !!String.fromCodePoint,
    _a = !!Object.fromEntries,
    va = !!String.prototype.codePointAt,
    fa = !!String.prototype.trimStart,
    ya = !!String.prototype.trimEnd,
    wa = !!Number.isSafeInteger ? Number.isSafeInteger : function (t) {
      return "number" == typeof t && isFinite(t) && Math.floor(t) === t && Math.abs(t) <= 9007199254740991;
    },
    xa = !0;
  try {
    xa = "a" === (null === (ca = Ta("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu").exec("a")) || void 0 === ca ? void 0 : ca[0]);
  } catch (R) {
    xa = !1;
  }
  var $a,
    Ea = ba ? function (t, e, i) {
      return t.startsWith(e, i);
    } : function (t, e, i) {
      return t.slice(i, i + e.length) === e;
    },
    Ca = ma ? String.fromCodePoint : function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      for (var i, r = "", a = t.length, n = 0; a > n;) {
        if ((i = t[n++]) > 1114111) throw RangeError(i + " is not a valid code point");
        r += i < 65536 ? String.fromCharCode(i) : String.fromCharCode(55296 + ((i -= 65536) >> 10), i % 1024 + 56320);
      }
      return r;
    },
    Sa = _a ? Object.fromEntries : function (t) {
      for (var e = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i],
          n = a[0],
          s = a[1];
        e[n] = s;
      }
      return e;
    },
    ka = va ? function (t, e) {
      return t.codePointAt(e);
    } : function (t, e) {
      var i = t.length;
      if (!(e < 0 || e >= i)) {
        var r,
          a = t.charCodeAt(e);
        return a < 55296 || a > 56319 || e + 1 === i || (r = t.charCodeAt(e + 1)) < 56320 || r > 57343 ? a : r - 56320 + (a - 55296 << 10) + 65536;
      }
    },
    Aa = fa ? function (t) {
      return t.trimStart();
    } : function (t) {
      return t.replace(pa, "");
    },
    Pa = ya ? function (t) {
      return t.trimEnd();
    } : function (t) {
      return t.replace(ua, "");
    };
  function Ta(t, e) {
    return new RegExp(t, e);
  }
  if (xa) {
    var Ma = Ta("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
    $a = function (t, e) {
      var i;
      return Ma.lastIndex = e, null !== (i = Ma.exec(t)[1]) && void 0 !== i ? i : "";
    };
  } else $a = function (t, e) {
    for (var i = [];;) {
      var r = ka(t, e);
      if (void 0 === r || Fa(r) || Ba(r)) break;
      i.push(r), e += r >= 65536 ? 2 : 1;
    }
    return Ca.apply(void 0, i);
  };
  var Ha = function () {
    function t(t, e) {
      void 0 === e && (e = {}), this.message = t, this.position = {
        offset: 0,
        line: 1,
        column: 1
      }, this.ignoreTag = !!e.ignoreTag, this.locale = e.locale, this.requiresOtherClause = !!e.requiresOtherClause, this.shouldParseSkeletons = !!e.shouldParseSkeletons;
    }
    return t.prototype.parse = function () {
      if (0 !== this.offset()) throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, t.prototype.parseMessage = function (t, e, i) {
      for (var r = []; !this.isEOF();) {
        var a = this.char();
        if (123 === a) {
          if ((n = this.parseArgument(t, i)).err) return n;
          r.push(n.val);
        } else {
          if (125 === a && t > 0) break;
          if (35 !== a || "plural" !== e && "selectordinal" !== e) {
            if (60 === a && !this.ignoreTag && 47 === this.peek()) {
              if (i) break;
              return this.error(tr.UNMATCHED_CLOSING_TAG, ga(this.clonePosition(), this.clonePosition()));
            }
            if (60 === a && !this.ignoreTag && Ia(this.peek() || 0)) {
              if ((n = this.parseTag(t, e)).err) return n;
              r.push(n.val);
            } else {
              var n;
              if ((n = this.parseLiteral(t, e)).err) return n;
              r.push(n.val);
            }
          } else {
            var s = this.clonePosition();
            this.bump(), r.push({
              type: er.pound,
              location: ga(s, this.clonePosition())
            });
          }
        }
      }
      return {
        val: r,
        err: null
      };
    }, t.prototype.parseTag = function (t, e) {
      var i = this.clonePosition();
      this.bump();
      var r = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>")) return {
        val: {
          type: er.literal,
          value: "<".concat(r, "/>"),
          location: ga(i, this.clonePosition())
        },
        err: null
      };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, e, !0);
        if (a.err) return a;
        var n = a.val,
          s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Ia(this.char())) return this.error(tr.INVALID_TAG, ga(s, this.clonePosition()));
          var o = this.clonePosition();
          return r !== this.parseTagName() ? this.error(tr.UNMATCHED_CLOSING_TAG, ga(o, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: er.tag,
              value: r,
              children: n,
              location: ga(i, this.clonePosition())
            },
            err: null
          } : this.error(tr.INVALID_TAG, ga(s, this.clonePosition())));
        }
        return this.error(tr.UNCLOSED_TAG, ga(i, this.clonePosition()));
      }
      return this.error(tr.INVALID_TAG, ga(i, this.clonePosition()));
    }, t.prototype.parseTagName = function () {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && La(this.char());) this.bump();
      return this.message.slice(t, this.offset());
    }, t.prototype.parseLiteral = function (t, e) {
      for (var i = this.clonePosition(), r = "";;) {
        var a = this.tryParseQuote(e);
        if (a) r += a;else {
          var n = this.tryParseUnquoted(t, e);
          if (n) r += n;else {
            var s = this.tryParseLeftAngleBracket();
            if (!s) break;
            r += s;
          }
        }
      }
      var o = ga(i, this.clonePosition());
      return {
        val: {
          type: er.literal,
          value: r,
          location: o
        },
        err: null
      };
    }, t.prototype.tryParseLeftAngleBracket = function () {
      return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (Ia(t = this.peek() || 0) || 47 === t) ? null : (this.bump(), "<");
      var t;
    }, t.prototype.tryParseQuote = function (t) {
      if (this.isEOF() || 39 !== this.char()) return null;
      switch (this.peek()) {
        case 39:
          return this.bump(), this.bump(), "'";
        case 123:
        case 60:
        case 62:
        case 125:
          break;
        case 35:
          if ("plural" === t || "selectordinal" === t) break;
          return null;
        default:
          return null;
      }
      this.bump();
      var e = [this.char()];
      for (this.bump(); !this.isEOF();) {
        var i = this.char();
        if (39 === i) {
          if (39 !== this.peek()) {
            this.bump();
            break;
          }
          e.push(39), this.bump();
        } else e.push(i);
        this.bump();
      }
      return Ca.apply(void 0, e);
    }, t.prototype.tryParseUnquoted = function (t, e) {
      if (this.isEOF()) return null;
      var i = this.char();
      return 60 === i || 123 === i || 35 === i && ("plural" === e || "selectordinal" === e) || 125 === i && t > 0 ? null : (this.bump(), Ca(i));
    }, t.prototype.parseArgument = function (t, e) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(tr.EXPECT_ARGUMENT_CLOSING_BRACE, ga(i, this.clonePosition()));
      if (125 === this.char()) return this.bump(), this.error(tr.EMPTY_ARGUMENT, ga(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r) return this.error(tr.MALFORMED_ARGUMENT, ga(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF()) return this.error(tr.EXPECT_ARGUMENT_CLOSING_BRACE, ga(i, this.clonePosition()));
      switch (this.char()) {
        case 125:
          return this.bump(), {
            val: {
              type: er.argument,
              value: r,
              location: ga(i, this.clonePosition())
            },
            err: null
          };
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(tr.EXPECT_ARGUMENT_CLOSING_BRACE, ga(i, this.clonePosition())) : this.parseArgumentOptions(t, e, r, i);
        default:
          return this.error(tr.MALFORMED_ARGUMENT, ga(i, this.clonePosition()));
      }
    }, t.prototype.parseIdentifierIfPossible = function () {
      var t = this.clonePosition(),
        e = this.offset(),
        i = $a(this.message, e),
        r = e + i.length;
      return this.bumpTo(r), {
        value: i,
        location: ga(t, this.clonePosition())
      };
    }, t.prototype.parseArgumentOptions = function (t, e, i, a) {
      var n,
        s = this.clonePosition(),
        o = this.parseIdentifierIfPossible().value,
        l = this.clonePosition();
      switch (o) {
        case "":
          return this.error(tr.EXPECT_ARGUMENT_TYPE, ga(s, l));
        case "number":
        case "date":
        case "time":
          this.bumpSpace();
          var c = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var d = this.clonePosition();
            if ((v = this.parseSimpleArgStyleIfPossible()).err) return v;
            if (0 === (g = Pa(v.val)).length) return this.error(tr.EXPECT_ARGUMENT_STYLE, ga(this.clonePosition(), this.clonePosition()));
            c = {
              style: g,
              styleLocation: ga(d, this.clonePosition())
            };
          }
          if ((f = this.tryParseArgumentClose(a)).err) return f;
          var h = ga(a, this.clonePosition());
          if (c && Ea(null == c ? void 0 : c.style, "::", 0)) {
            var p = Aa(c.style.slice(2));
            if ("number" === o) return (v = this.parseNumberSkeletonFromString(p, c.styleLocation)).err ? v : {
              val: {
                type: er.number,
                value: i,
                location: h,
                style: v.val
              },
              err: null
            };
            if (0 === p.length) return this.error(tr.EXPECT_DATE_TIME_SKELETON, h);
            var u = p;
            this.locale && (u = function (t, e) {
              for (var i = "", r = 0; r < t.length; r++) {
                var a = t.charAt(r);
                if ("j" === a) {
                  for (var n = 0; r + 1 < t.length && t.charAt(r + 1) === a;) n++, r++;
                  var s = 1 + (1 & n),
                    o = n < 2 ? 1 : 3 + (n >> 1),
                    l = ha(e);
                  for ("H" != l && "k" != l || (o = 0); o-- > 0;) i += "a";
                  for (; s-- > 0;) i = l + i;
                } else i += "J" === a ? "H" : a;
              }
              return i;
            }(p, this.locale));
            var g = {
              type: ir.dateTime,
              pattern: u,
              location: c.styleLocation,
              parsedOptions: this.shouldParseSkeletons ? Qr(u) : {}
            };
            return {
              val: {
                type: "date" === o ? er.date : er.time,
                value: i,
                location: h,
                style: g
              },
              err: null
            };
          }
          return {
            val: {
              type: "number" === o ? er.number : "date" === o ? er.date : er.time,
              value: i,
              location: h,
              style: null !== (n = null == c ? void 0 : c.style) && void 0 !== n ? n : null
            },
            err: null
          };
        case "plural":
        case "selectordinal":
        case "select":
          var b = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(",")) return this.error(tr.EXPECT_SELECT_ARGUMENT_OPTIONS, ga(b, r({}, b)));
          this.bumpSpace();
          var m = this.parseIdentifierIfPossible(),
            _ = 0;
          if ("select" !== o && "offset" === m.value) {
            if (!this.bumpIf(":")) return this.error(tr.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ga(this.clonePosition(), this.clonePosition()));
            var v;
            if (this.bumpSpace(), (v = this.tryParseDecimalInteger(tr.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, tr.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE)).err) return v;
            this.bumpSpace(), m = this.parseIdentifierIfPossible(), _ = v.val;
          }
          var f,
            y = this.tryParsePluralOrSelectOptions(t, o, e, m);
          if (y.err) return y;
          if ((f = this.tryParseArgumentClose(a)).err) return f;
          var w = ga(a, this.clonePosition());
          return "select" === o ? {
            val: {
              type: er.select,
              value: i,
              options: Sa(y.val),
              location: w
            },
            err: null
          } : {
            val: {
              type: er.plural,
              value: i,
              options: Sa(y.val),
              offset: _,
              pluralType: "plural" === o ? "cardinal" : "ordinal",
              location: w
            },
            err: null
          };
        default:
          return this.error(tr.INVALID_ARGUMENT_TYPE, ga(s, l));
      }
    }, t.prototype.tryParseArgumentClose = function (t) {
      return this.isEOF() || 125 !== this.char() ? this.error(tr.EXPECT_ARGUMENT_CLOSING_BRACE, ga(t, this.clonePosition())) : (this.bump(), {
        val: !0,
        err: null
      });
    }, t.prototype.parseSimpleArgStyleIfPossible = function () {
      for (var t = 0, e = this.clonePosition(); !this.isEOF();) {
        switch (this.char()) {
          case 39:
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'")) return this.error(tr.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, ga(i, this.clonePosition()));
            this.bump();
            break;
          case 123:
            t += 1, this.bump();
            break;
          case 125:
            if (!(t > 0)) return {
              val: this.message.slice(e.offset, this.offset()),
              err: null
            };
            t -= 1;
            break;
          default:
            this.bump();
        }
      }
      return {
        val: this.message.slice(e.offset, this.offset()),
        err: null
      };
    }, t.prototype.parseNumberSkeletonFromString = function (t, e) {
      var i = [];
      try {
        i = function (t) {
          if (0 === t.length) throw new Error("Number skeleton cannot be empty");
          for (var e = t.split(Jr).filter(function (t) {
              return t.length > 0;
            }), i = [], r = 0, a = e; r < a.length; r++) {
            var n = a[r].split("/");
            if (0 === n.length) throw new Error("Invalid number skeleton");
            for (var s = n[0], o = n.slice(1), l = 0, c = o; l < c.length; l++) if (0 === c[l].length) throw new Error("Invalid number skeleton");
            i.push({
              stem: s,
              options: o
            });
          }
          return i;
        }(t);
      } catch (t) {
        return this.error(tr.INVALID_NUMBER_SKELETON, e);
      }
      return {
        val: {
          type: ir.number,
          tokens: i,
          location: e,
          parsedOptions: this.shouldParseSkeletons ? la(i) : {}
        },
        err: null
      };
    }, t.prototype.tryParsePluralOrSelectOptions = function (t, e, i, r) {
      for (var a, n = !1, s = [], o = new Set(), l = r.value, c = r.location;;) {
        if (0 === l.length) {
          var d = this.clonePosition();
          if ("select" === e || !this.bumpIf("=")) break;
          var h = this.tryParseDecimalInteger(tr.EXPECT_PLURAL_ARGUMENT_SELECTOR, tr.INVALID_PLURAL_ARGUMENT_SELECTOR);
          if (h.err) return h;
          c = ga(d, this.clonePosition()), l = this.message.slice(d.offset, this.offset());
        }
        if (o.has(l)) return this.error("select" === e ? tr.DUPLICATE_SELECT_ARGUMENT_SELECTOR : tr.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        "other" === l && (n = !0), this.bumpSpace();
        var p = this.clonePosition();
        if (!this.bumpIf("{")) return this.error("select" === e ? tr.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : tr.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, ga(this.clonePosition(), this.clonePosition()));
        var u = this.parseMessage(t + 1, e, i);
        if (u.err) return u;
        var g = this.tryParseArgumentClose(p);
        if (g.err) return g;
        s.push([l, {
          value: u.val,
          location: ga(p, this.clonePosition())
        }]), o.add(l), this.bumpSpace(), l = (a = this.parseIdentifierIfPossible()).value, c = a.location;
      }
      return 0 === s.length ? this.error("select" === e ? tr.EXPECT_SELECT_ARGUMENT_SELECTOR : tr.EXPECT_PLURAL_ARGUMENT_SELECTOR, ga(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !n ? this.error(tr.MISSING_OTHER_CLAUSE, ga(this.clonePosition(), this.clonePosition())) : {
        val: s,
        err: null
      };
    }, t.prototype.tryParseDecimalInteger = function (t, e) {
      var i = 1,
        r = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var a = !1, n = 0; !this.isEOF();) {
        var s = this.char();
        if (!(s >= 48 && s <= 57)) break;
        a = !0, n = 10 * n + (s - 48), this.bump();
      }
      var o = ga(r, this.clonePosition());
      return a ? wa(n *= i) ? {
        val: n,
        err: null
      } : this.error(e, o) : this.error(t, o);
    }, t.prototype.offset = function () {
      return this.position.offset;
    }, t.prototype.isEOF = function () {
      return this.offset() === this.message.length;
    }, t.prototype.clonePosition = function () {
      return {
        offset: this.position.offset,
        line: this.position.line,
        column: this.position.column
      };
    }, t.prototype.char = function () {
      var t = this.position.offset;
      if (t >= this.message.length) throw Error("out of bound");
      var e = ka(this.message, t);
      if (void 0 === e) throw Error("Offset ".concat(t, " is at invalid UTF-16 code unit boundary"));
      return e;
    }, t.prototype.error = function (t, e) {
      return {
        val: null,
        err: {
          kind: t,
          message: this.message,
          location: e
        }
      };
    }, t.prototype.bump = function () {
      if (!this.isEOF()) {
        var t = this.char();
        10 === t ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += t < 65536 ? 1 : 2);
      }
    }, t.prototype.bumpIf = function (t) {
      if (Ea(this.message, t, this.offset())) {
        for (var e = 0; e < t.length; e++) this.bump();
        return !0;
      }
      return !1;
    }, t.prototype.bumpUntil = function (t) {
      var e = this.offset(),
        i = this.message.indexOf(t, e);
      return i >= 0 ? (this.bumpTo(i), !0) : (this.bumpTo(this.message.length), !1);
    }, t.prototype.bumpTo = function (t) {
      if (this.offset() > t) throw Error("targetOffset ".concat(t, " must be greater than or equal to the current offset ").concat(this.offset()));
      for (t = Math.min(t, this.message.length);;) {
        var e = this.offset();
        if (e === t) break;
        if (e > t) throw Error("targetOffset ".concat(t, " is at invalid UTF-16 code unit boundary"));
        if (this.bump(), this.isEOF()) break;
      }
    }, t.prototype.bumpSpace = function () {
      for (; !this.isEOF() && Fa(this.char());) this.bump();
    }, t.prototype.peek = function () {
      if (this.isEOF()) return null;
      var t = this.char(),
        e = this.offset(),
        i = this.message.charCodeAt(e + (t >= 65536 ? 2 : 1));
      return null != i ? i : null;
    }, t;
  }();
  function Ia(t) {
    return t >= 97 && t <= 122 || t >= 65 && t <= 90;
  }
  function La(t) {
    return 45 === t || 46 === t || t >= 48 && t <= 57 || 95 === t || t >= 97 && t <= 122 || t >= 65 && t <= 90 || 183 == t || t >= 192 && t <= 214 || t >= 216 && t <= 246 || t >= 248 && t <= 893 || t >= 895 && t <= 8191 || t >= 8204 && t <= 8205 || t >= 8255 && t <= 8256 || t >= 8304 && t <= 8591 || t >= 11264 && t <= 12271 || t >= 12289 && t <= 55295 || t >= 63744 && t <= 64975 || t >= 65008 && t <= 65533 || t >= 65536 && t <= 983039;
  }
  function Fa(t) {
    return t >= 9 && t <= 13 || 32 === t || 133 === t || t >= 8206 && t <= 8207 || 8232 === t || 8233 === t;
  }
  function Ba(t) {
    return t >= 33 && t <= 35 || 36 === t || t >= 37 && t <= 39 || 40 === t || 41 === t || 42 === t || 43 === t || 44 === t || 45 === t || t >= 46 && t <= 47 || t >= 58 && t <= 59 || t >= 60 && t <= 62 || t >= 63 && t <= 64 || 91 === t || 92 === t || 93 === t || 94 === t || 96 === t || 123 === t || 124 === t || 125 === t || 126 === t || 161 === t || t >= 162 && t <= 165 || 166 === t || 167 === t || 169 === t || 171 === t || 172 === t || 174 === t || 176 === t || 177 === t || 182 === t || 187 === t || 191 === t || 215 === t || 247 === t || t >= 8208 && t <= 8213 || t >= 8214 && t <= 8215 || 8216 === t || 8217 === t || 8218 === t || t >= 8219 && t <= 8220 || 8221 === t || 8222 === t || 8223 === t || t >= 8224 && t <= 8231 || t >= 8240 && t <= 8248 || 8249 === t || 8250 === t || t >= 8251 && t <= 8254 || t >= 8257 && t <= 8259 || 8260 === t || 8261 === t || 8262 === t || t >= 8263 && t <= 8273 || 8274 === t || 8275 === t || t >= 8277 && t <= 8286 || t >= 8592 && t <= 8596 || t >= 8597 && t <= 8601 || t >= 8602 && t <= 8603 || t >= 8604 && t <= 8607 || 8608 === t || t >= 8609 && t <= 8610 || 8611 === t || t >= 8612 && t <= 8613 || 8614 === t || t >= 8615 && t <= 8621 || 8622 === t || t >= 8623 && t <= 8653 || t >= 8654 && t <= 8655 || t >= 8656 && t <= 8657 || 8658 === t || 8659 === t || 8660 === t || t >= 8661 && t <= 8691 || t >= 8692 && t <= 8959 || t >= 8960 && t <= 8967 || 8968 === t || 8969 === t || 8970 === t || 8971 === t || t >= 8972 && t <= 8991 || t >= 8992 && t <= 8993 || t >= 8994 && t <= 9e3 || 9001 === t || 9002 === t || t >= 9003 && t <= 9083 || 9084 === t || t >= 9085 && t <= 9114 || t >= 9115 && t <= 9139 || t >= 9140 && t <= 9179 || t >= 9180 && t <= 9185 || t >= 9186 && t <= 9254 || t >= 9255 && t <= 9279 || t >= 9280 && t <= 9290 || t >= 9291 && t <= 9311 || t >= 9472 && t <= 9654 || 9655 === t || t >= 9656 && t <= 9664 || 9665 === t || t >= 9666 && t <= 9719 || t >= 9720 && t <= 9727 || t >= 9728 && t <= 9838 || 9839 === t || t >= 9840 && t <= 10087 || 10088 === t || 10089 === t || 10090 === t || 10091 === t || 10092 === t || 10093 === t || 10094 === t || 10095 === t || 10096 === t || 10097 === t || 10098 === t || 10099 === t || 10100 === t || 10101 === t || t >= 10132 && t <= 10175 || t >= 10176 && t <= 10180 || 10181 === t || 10182 === t || t >= 10183 && t <= 10213 || 10214 === t || 10215 === t || 10216 === t || 10217 === t || 10218 === t || 10219 === t || 10220 === t || 10221 === t || 10222 === t || 10223 === t || t >= 10224 && t <= 10239 || t >= 10240 && t <= 10495 || t >= 10496 && t <= 10626 || 10627 === t || 10628 === t || 10629 === t || 10630 === t || 10631 === t || 10632 === t || 10633 === t || 10634 === t || 10635 === t || 10636 === t || 10637 === t || 10638 === t || 10639 === t || 10640 === t || 10641 === t || 10642 === t || 10643 === t || 10644 === t || 10645 === t || 10646 === t || 10647 === t || 10648 === t || t >= 10649 && t <= 10711 || 10712 === t || 10713 === t || 10714 === t || 10715 === t || t >= 10716 && t <= 10747 || 10748 === t || 10749 === t || t >= 10750 && t <= 11007 || t >= 11008 && t <= 11055 || t >= 11056 && t <= 11076 || t >= 11077 && t <= 11078 || t >= 11079 && t <= 11084 || t >= 11085 && t <= 11123 || t >= 11124 && t <= 11125 || t >= 11126 && t <= 11157 || 11158 === t || t >= 11159 && t <= 11263 || t >= 11776 && t <= 11777 || 11778 === t || 11779 === t || 11780 === t || 11781 === t || t >= 11782 && t <= 11784 || 11785 === t || 11786 === t || 11787 === t || 11788 === t || 11789 === t || t >= 11790 && t <= 11798 || 11799 === t || t >= 11800 && t <= 11801 || 11802 === t || 11803 === t || 11804 === t || 11805 === t || t >= 11806 && t <= 11807 || 11808 === t || 11809 === t || 11810 === t || 11811 === t || 11812 === t || 11813 === t || 11814 === t || 11815 === t || 11816 === t || 11817 === t || t >= 11818 && t <= 11822 || 11823 === t || t >= 11824 && t <= 11833 || t >= 11834 && t <= 11835 || t >= 11836 && t <= 11839 || 11840 === t || 11841 === t || 11842 === t || t >= 11843 && t <= 11855 || t >= 11856 && t <= 11857 || 11858 === t || t >= 11859 && t <= 11903 || t >= 12289 && t <= 12291 || 12296 === t || 12297 === t || 12298 === t || 12299 === t || 12300 === t || 12301 === t || 12302 === t || 12303 === t || 12304 === t || 12305 === t || t >= 12306 && t <= 12307 || 12308 === t || 12309 === t || 12310 === t || 12311 === t || 12312 === t || 12313 === t || 12314 === t || 12315 === t || 12316 === t || 12317 === t || t >= 12318 && t <= 12319 || 12320 === t || 12336 === t || 64830 === t || 64831 === t || t >= 65093 && t <= 65094;
  }
  function Da(t) {
    t.forEach(function (t) {
      if (delete t.location, Rr(t) || Gr(t)) for (var e in t.options) delete t.options[e].location, Da(t.options[e].value);else jr(t) && Yr(t.style) || (Ur(t) || Vr(t)) && qr(t.style) ? delete t.style.location : Kr(t) && Da(t.children);
    });
  }
  function za(t, e) {
    void 0 === e && (e = {}), e = r({
      shouldParseSkeletons: !0,
      requiresOtherClause: !0
    }, e);
    var i = new Ha(t, e).parse();
    if (i.err) {
      var a = SyntaxError(tr[i.err.kind]);
      throw a.location = i.err.location, a.originalMessage = i.err.message, a;
    }
    return (null == e ? void 0 : e.captureLocation) || Da(i.val), i.val;
  }
  function Oa(t, e) {
    var i = e && e.cache ? e.cache : Ka,
      r = e && e.serializer ? e.serializer : Ra;
    return (e && e.strategy ? e.strategy : Va)(t, {
      cache: i,
      serializer: r
    });
  }
  function Na(t, e, i, r) {
    var a,
      n = null == (a = r) || "number" == typeof a || "boolean" == typeof a ? r : i(r),
      s = e.get(n);
    return void 0 === s && (s = t.call(this, r), e.set(n, s)), s;
  }
  function ja(t, e, i) {
    var r = Array.prototype.slice.call(arguments, 3),
      a = i(r),
      n = e.get(a);
    return void 0 === n && (n = t.apply(this, r), e.set(a, n)), n;
  }
  function Ua(t, e, i, r, a) {
    return i.bind(e, t, r, a);
  }
  function Va(t, e) {
    return Ua(t, this, 1 === t.length ? Na : ja, e.cache.create(), e.serializer);
  }
  var Ra = function () {
    return JSON.stringify(arguments);
  };
  function Ga() {
    this.cache = Object.create(null);
  }
  Ga.prototype.get = function (t) {
    return this.cache[t];
  }, Ga.prototype.set = function (t, e) {
    this.cache[t] = e;
  };
  var Za,
    Ka = {
      create: function () {
        return new Ga();
      }
    },
    Ya = {
      variadic: function (t, e) {
        return Ua(t, this, ja, e.cache.create(), e.serializer);
      },
      monadic: function (t, e) {
        return Ua(t, this, Na, e.cache.create(), e.serializer);
      }
    };
  !function (t) {
    t.MISSING_VALUE = "MISSING_VALUE", t.INVALID_VALUE = "INVALID_VALUE", t.MISSING_INTL_API = "MISSING_INTL_API";
  }(Za || (Za = {}));
  var qa,
    Wa = function (t) {
      function e(e, i, r) {
        var a = t.call(this, e) || this;
        return a.code = i, a.originalMessage = r, a;
      }
      return i(e, t), e.prototype.toString = function () {
        return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
      }, e;
    }(Error),
    Xa = function (t) {
      function e(e, i, r, a) {
        return t.call(this, 'Invalid values for "'.concat(e, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), Za.INVALID_VALUE, a) || this;
      }
      return i(e, t), e;
    }(Wa),
    Qa = function (t) {
      function e(e, i, r) {
        return t.call(this, 'Value for "'.concat(e, '" must be of type ').concat(i), Za.INVALID_VALUE, r) || this;
      }
      return i(e, t), e;
    }(Wa),
    Ja = function (t) {
      function e(e, i) {
        return t.call(this, 'The intl string context variable "'.concat(e, '" was not provided to the string "').concat(i, '"'), Za.MISSING_VALUE, i) || this;
      }
      return i(e, t), e;
    }(Wa);
  function tn(t) {
    return "function" == typeof t;
  }
  function en(t, e, i, r, a, n, s) {
    if (1 === t.length && Or(t[0])) return [{
      type: qa.literal,
      value: t[0].value
    }];
    for (var o = [], l = 0, c = t; l < c.length; l++) {
      var d = c[l];
      if (Or(d)) o.push({
        type: qa.literal,
        value: d.value
      });else if (Zr(d)) "number" == typeof n && o.push({
        type: qa.literal,
        value: i.getNumberFormat(e).format(n)
      });else {
        var h = d.value;
        if (!a || !(h in a)) throw new Ja(h, s);
        var p = a[h];
        if (Nr(d)) p && "string" != typeof p && "number" != typeof p || (p = "string" == typeof p || "number" == typeof p ? String(p) : ""), o.push({
          type: "string" == typeof p ? qa.literal : qa.object,
          value: p
        });else if (Ur(d)) {
          var u = "string" == typeof d.style ? r.date[d.style] : qr(d.style) ? d.style.parsedOptions : void 0;
          o.push({
            type: qa.literal,
            value: i.getDateTimeFormat(e, u).format(p)
          });
        } else if (Vr(d)) {
          u = "string" == typeof d.style ? r.time[d.style] : qr(d.style) ? d.style.parsedOptions : r.time.medium;
          o.push({
            type: qa.literal,
            value: i.getDateTimeFormat(e, u).format(p)
          });
        } else if (jr(d)) {
          (u = "string" == typeof d.style ? r.number[d.style] : Yr(d.style) ? d.style.parsedOptions : void 0) && u.scale && (p *= u.scale || 1), o.push({
            type: qa.literal,
            value: i.getNumberFormat(e, u).format(p)
          });
        } else {
          if (Kr(d)) {
            var g = d.children,
              b = d.value,
              m = a[b];
            if (!tn(m)) throw new Qa(b, "function", s);
            var _ = m(en(g, e, i, r, a, n).map(function (t) {
              return t.value;
            }));
            Array.isArray(_) || (_ = [_]), o.push.apply(o, _.map(function (t) {
              return {
                type: "string" == typeof t ? qa.literal : qa.object,
                value: t
              };
            }));
          }
          if (Rr(d)) {
            if (!(v = d.options[p] || d.options.other)) throw new Xa(d.value, p, Object.keys(d.options), s);
            o.push.apply(o, en(v.value, e, i, r, a));
          } else if (Gr(d)) {
            var v;
            if (!(v = d.options["=".concat(p)])) {
              if (!Intl.PluralRules) throw new Wa('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', Za.MISSING_INTL_API, s);
              var f = i.getPluralRules(e, {
                type: d.pluralType
              }).select(p - (d.offset || 0));
              v = d.options[f] || d.options.other;
            }
            if (!v) throw new Xa(d.value, p, Object.keys(d.options), s);
            o.push.apply(o, en(v.value, e, i, r, a, p - (d.offset || 0)));
          } else ;
        }
      }
    }
    return function (t) {
      return t.length < 2 ? t : t.reduce(function (t, e) {
        var i = t[t.length - 1];
        return i && i.type === qa.literal && e.type === qa.literal ? i.value += e.value : t.push(e), t;
      }, []);
    }(o);
  }
  function rn(t, e) {
    return e ? Object.keys(t).reduce(function (i, a) {
      var n, s;
      return i[a] = (n = t[a], (s = e[a]) ? r(r(r({}, n || {}), s || {}), Object.keys(n).reduce(function (t, e) {
        return t[e] = r(r({}, n[e]), s[e] || {}), t;
      }, {})) : n), i;
    }, r({}, t)) : t;
  }
  function an(t) {
    return {
      create: function () {
        return {
          get: function (e) {
            return t[e];
          },
          set: function (e, i) {
            t[e] = i;
          }
        };
      }
    };
  }
  !function (t) {
    t[t.literal = 0] = "literal", t[t.object = 1] = "object";
  }(qa || (qa = {}));
  var nn = function () {
      function t(e, i, a, s) {
        var o,
          l = this;
        if (void 0 === i && (i = t.defaultLocale), this.formatterCache = {
          number: {},
          dateTime: {},
          pluralRules: {}
        }, this.format = function (t) {
          var e = l.formatToParts(t);
          if (1 === e.length) return e[0].value;
          var i = e.reduce(function (t, e) {
            return t.length && e.type === qa.literal && "string" == typeof t[t.length - 1] ? t[t.length - 1] += e.value : t.push(e.value), t;
          }, []);
          return i.length <= 1 ? i[0] || "" : i;
        }, this.formatToParts = function (t) {
          return en(l.ast, l.locales, l.formatters, l.formats, t, void 0, l.message);
        }, this.resolvedOptions = function () {
          var t;
          return {
            locale: (null === (t = l.resolvedLocale) || void 0 === t ? void 0 : t.toString()) || Intl.NumberFormat.supportedLocalesOf(l.locales)[0]
          };
        }, this.getAst = function () {
          return l.ast;
        }, this.locales = i, this.resolvedLocale = t.resolveLocale(i), "string" == typeof e) {
          if (this.message = e, !t.__parse) throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
          var c = s || {};
          c.formatters;
          var d = function (t, e) {
            var i = {};
            for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (i[r] = t[r]);
            if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
              var a = 0;
              for (r = Object.getOwnPropertySymbols(t); a < r.length; a++) e.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[a]) && (i[r[a]] = t[r[a]]);
            }
            return i;
          }(c, ["formatters"]);
          this.ast = t.__parse(e, r(r({}, d), {
            locale: this.resolvedLocale
          }));
        } else this.ast = e;
        if (!Array.isArray(this.ast)) throw new TypeError("A message must be provided as a String or AST.");
        this.formats = rn(t.formats, a), this.formatters = s && s.formatters || (void 0 === (o = this.formatterCache) && (o = {
          number: {},
          dateTime: {},
          pluralRules: {}
        }), {
          getNumberFormat: Oa(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.NumberFormat).bind.apply(t, n([void 0], e, !1)))();
          }, {
            cache: an(o.number),
            strategy: Ya.variadic
          }),
          getDateTimeFormat: Oa(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.DateTimeFormat).bind.apply(t, n([void 0], e, !1)))();
          }, {
            cache: an(o.dateTime),
            strategy: Ya.variadic
          }),
          getPluralRules: Oa(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.PluralRules).bind.apply(t, n([void 0], e, !1)))();
          }, {
            cache: an(o.pluralRules),
            strategy: Ya.variadic
          })
        });
      }
      return Object.defineProperty(t, "defaultLocale", {
        get: function () {
          return t.memoizedDefaultLocale || (t.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), t.memoizedDefaultLocale;
        },
        enumerable: !1,
        configurable: !0
      }), t.memoizedDefaultLocale = null, t.resolveLocale = function (t) {
        if (void 0 !== Intl.Locale) {
          var e = Intl.NumberFormat.supportedLocalesOf(t);
          return e.length > 0 ? new Intl.Locale(e[0]) : new Intl.Locale("string" == typeof t ? t : t[0]);
        }
      }, t.__parse = za, t.formats = {
        number: {
          integer: {
            maximumFractionDigits: 0
          },
          currency: {
            style: "currency"
          },
          percent: {
            style: "percent"
          }
        },
        date: {
          short: {
            month: "numeric",
            day: "numeric",
            year: "2-digit"
          },
          medium: {
            month: "short",
            day: "numeric",
            year: "numeric"
          },
          long: {
            month: "long",
            day: "numeric",
            year: "numeric"
          },
          full: {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
          }
        },
        time: {
          short: {
            hour: "numeric",
            minute: "numeric"
          },
          medium: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric"
          },
          long: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            timeZoneName: "short"
          },
          full: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            timeZoneName: "short"
          }
        }
      }, t;
    }(),
    sn = nn,
    on = {
      de: lr,
      en: gr,
      es: yr,
      fr: Sr,
      nl: Hr,
      "zh-Hans": zr
    };
  function ln(t, e, ...i) {
    const r = e.replace(/['"]+/g, "");
    var a;
    try {
      a = t.split(".").reduce((t, e) => t[e], on[r]);
    } catch (e) {
      a = t.split(".").reduce((t, e) => t[e], on.en);
    }
    if (void 0 === a && (a = t.split(".").reduce((t, e) => t[e], on.en)), !i.length) return a;
    const n = {};
    for (let t = 0; t < i.length; t += 2) {
      let e = i[t];
      e = e.replace(/^{([^}]+)?}$/, "$1"), n[e] = i[t + 1];
    }
    try {
      return new sn(a, e).format(n);
    } catch (t) {
      return "Translation " + t;
    }
  }
  const cn = {
    top: {
      width: 340,
      height: 20
    },
    bottom: {
      width: 340,
      height: 52.3
    },
    left: {
      width: 30,
      height: 400
    },
    right: {
      width: 30,
      height: 380
    },
    buildplate: {
      maxWidth: 250,
      maxHeight: 260,
      verticalOffset: 55
    },
    xAxis: {
      stepper: !0,
      width: 400,
      offsetLeft: -30,
      height: 30,
      extruder: {
        width: 60,
        height: 100
      }
    }
  };
  let dn;
  let hn = class extends bt {
    constructor() {
      super(...arguments), this._elementReady = !!customElements.get("ha-camera-stream"), this._loadFailed = !1;
    }
    willUpdate(t) {
      super.willUpdate(t), this._elementReady || this._loadFailed || !this.cameraEntityId || async function (t) {
        customElements.get("ha-camera-stream") || (dn || (dn = (async () => {
          const e = await window.loadCardHelpers().then(t => t);
          e.createCardElement({
            type: "picture-entity",
            entity: t,
            camera_view: "live"
          }), await customElements.whenDefined("ha-camera-stream");
        })()), await dn);
      }(this.cameraEntityId).then(() => {
        this._elementReady = !0;
      }, () => {
        this._loadFailed = !0;
      });
    }
    _stateObj() {
      return this.cameraEntityId ? this.hass.states[this.cameraEntityId] : void 0;
    }
    render() {
      const t = this._stateObj();
      return this._loadFailed ? W`<div class="ac-cam-message">Video player unavailable</div>` : t && "unavailable" !== t.state ? this._elementReady ? W`
      <ha-camera-stream
        muted
        .stateObj=${t}
        .fitMode=${"cover"}
      ></ha-camera-stream>
    ` : W`<div class="ac-cam-message">Starting video…</div>` : W`<div class="ac-cam-message">Camera unavailable</div>`;
    }
    static get styles() {
      return p`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        /* ha-camera-stream has its own shadow root, so its internal <video>
           cannot be styled from here and sizes itself to the stream's own
           aspect ratio. Without this it escapes the box entirely -- in the
           printer card that meant the video spilling out past the chassis
           instead of sitting inside the build chamber. */
        overflow: hidden;
      }

      ha-camera-stream {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .ac-cam-message {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        color: var(--secondary-text-color);
        font-size: 14px;
      }
    `;
    }
  };
  a([ft()], hn.prototype, "hass", void 0), a([ft({
    attribute: "camera-entity-id"
  })], hn.prototype, "cameraEntityId", void 0), a([yt()], hn.prototype, "_elementReady", void 0), a([yt()], hn.prototype, "_loadFailed", void 0), hn = a([$t("anycubic-printercard-camera_stream")], hn);
  const pn = [66.5, 102, 137.5, 173],
    un = ["#d94a3d", "#2f7fd1", "#e8b33a", "#3aa87a"],
    gn = (t, e, i, r, a = !0) => X`
  ${t && a ? X`
        <g class="ac-apr-wash" fill="var(--ac-printer-light, #ffd88a)">
          <rect x="${e + 3}" y="${i + 3}" width="${r - 6}" height="34" opacity="0.055"></rect>
          <rect x="${e + 3}" y="${i + 3}" width="${r - 6}" height="18" opacity="0.075"></rect>
          <rect x="${e + 3}" y="${i + 3}" width="${r - 6}" height="8" opacity="0.1"></rect>
        </g>` : J}
  <rect x="${e}" y="${i}" width="${r}" height="3" rx="1.5"
        fill="${t ? "var(--ac-printer-light, #ffd88a)" : "currentColor"}"
        opacity="${t ? .95 : .3}"></rect>
  ${t ? X`<rect x="${(e + .18 * r).toFixed(1)}" y="${i + .7}" width="${(.64 * r).toFixed(1)}" height="1.2" rx="0.6"
              fill="#ffffff" opacity="0.6"></rect>` : J}`,
    bn = t => {
      if (!t || !/^#[0-9a-f]{6}$/i.test(t)) return "rgba(255,255,255,0.35)";
      const e = parseInt(t.slice(1), 16);
      return (.299 * (e >> 16 & 255) + .587 * (e >> 8 & 255) + .114 * (255 & e)) / 255 < .45 ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.45)";
    },
    mn = (t, e, i, r, a, n, s, o) => {
      if (!t || e <= .005) return J;
      if (o) {
        const t = Math.min(1, e),
          l = n,
          c = Math.min(r, l),
          d = i + (r - c) / 2,
          h = a - l,
          p = l * t,
          u = ((t, ...e) => {
            const i = `${t}|${e.map(t => t.toFixed(2)).join(",")}`;
            let r = 0;
            for (let t = 0; t < i.length; t++) r = 31 * r + i.charCodeAt(t) | 0;
            return `acm${(r >>> 0).toString(36)}`;
          })(o, d, h, c, l, p);
        return X`
      <g class="ac-apr-print">
        <defs>
          <!-- mask-type:alpha, not a filter and not a luminance mask. The
               render is a transparent PNG of a near-black object, so its
               ALPHA is the silhouette and its luminance is nothing: a default
               luminance mask renders it almost invisible. Masking a plain
               rect of the filament colour gives the part's real outline in
               the colour it is actually being printed in. -->
          <mask id="${u}m" style="mask-type:alpha">
            <image href="${o}" x="${d.toFixed(1)}" y="${h.toFixed(1)}"
                   width="${c.toFixed(1)}" height="${l.toFixed(1)}"
                   preserveAspectRatio="xMidYMax meet"></image>
          </mask>
          <clipPath id="${u}c">
            <rect x="${d.toFixed(1)}" y="${(a - p).toFixed(1)}"
                  width="${c.toFixed(1)}" height="${p.toFixed(1)}"></rect>
          </clipPath>
        </defs>
        <g clip-path="url(#${u}c)">
          <!-- A halo of the same silhouette, very slightly larger, in the
               contrasting edge colour. The live printer is loaded with PLA+
               at #1A1A1A and the chamber is darker still, so without this the
               part is a black shape on a black background. Scaling about the
               shape's own centre keeps it registered. -->
          <g transform="translate(${(d + c / 2).toFixed(1)} ${(h + l / 2).toFixed(1)}) scale(1.035) translate(${(-d - c / 2).toFixed(1)} ${(-h - l / 2).toFixed(1)})">
            <rect x="${d.toFixed(1)}" y="${h.toFixed(1)}"
                  width="${c.toFixed(1)}" height="${l.toFixed(1)}"
                  fill="${bn(s)}" mask="url(#${u}m)"></rect>
          </g>
          <rect x="${d.toFixed(1)}" y="${h.toFixed(1)}"
                width="${c.toFixed(1)}" height="${l.toFixed(1)}"
                fill="${s}" mask="url(#${u}m)"></rect>
        </g>
        <rect x="${d.toFixed(1)}" y="${(a - p).toFixed(1)}"
              width="${c.toFixed(1)}" height="1.4"
              fill="var(--ac-printer-card-bg, #fff)" opacity="0.55"></rect>
      </g>`;
      }
      const l = Math.min(1, e) * n,
        c = .22 * r,
        d = Math.min(6, .25 * l),
        h = i + c,
        p = r - 2 * c,
        u = [];
      for (let t = a - 4; t > a - l + 1; t -= 4) {
        const e = d * ((a - t) / Math.max(1, l));
        u.push(X`<line x1="${(h + e).toFixed(1)}" y1="${t.toFixed(1)}"
                x2="${(h + p - e).toFixed(1)}" y2="${t.toFixed(1)}"
                stroke="var(--ac-printer-card-bg, #fff)" stroke-opacity="0.14"
                stroke-width="0.8"></line>`);
      }
      return X`
    <g class="ac-apr-print">
      <path d="M${h} ${a} L${h + d} ${a - l} L${h + p - d} ${a - l} L${h + p} ${a} Z"
            fill="${s}" opacity="0.9"></path>
      ${u}
      <path d="M${h} ${a} L${h + d} ${a - l} L${h + d + .32 * p} ${a - l} L${h + .32 * p} ${a} Z"
            fill="var(--ac-printer-card-bg, #fff)" opacity="0.07"></path>
      <rect x="${h + d}" y="${(a - l).toFixed(1)}" width="${(p - 2 * d).toFixed(1)}" height="1.6"
            fill="var(--ac-printer-card-bg, #fff)" opacity="0.5"></rect>
    </g>`;
    },
    _n = t => {
      const e = Math.max(0, Math.min(1, t)),
        i = (t, i) => Math.round(t + (i - t) * e);
      return `rgb(${i(255, 255)},${i(180, 79)},${i(84, 33)})`;
    },
    vn = (t, e, i) => t <= .02 ? J : X`
      <g class="ac-apr-ember">
        <rect x="${e - 11}" y="${i}" width="22" height="10" rx="5"
              fill="${_n(t)}" opacity="${(.18 * t).toFixed(2)}"></rect>
        <rect x="${e - 15}" y="${i - 1.5}" width="30" height="3" rx="1.5"
              fill="${_n(t)}" opacity="${(.3 + .6 * t).toFixed(2)}"></rect>
      </g>`,
    fn = (t, e, i, r, a) => t <= .02 ? J : X`
      <rect class="ac-apr-bedember" x="${e}" y="${i}" width="${r}" height="${a}" rx="${a / 2}"
            fill="${_n(t)}" opacity="${(.25 + .6 * t).toFixed(2)}"></rect>`,
    yn = (t, e, i, r) => X`
  <g opacity="${t ? .9 : .3}">
    <circle cx="${e}" cy="${i}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.3"></circle>
    <g class="${t ? "ac-apr-fan" : ""}">
      <path d="M${e} ${i - .7 * r} A${.7 * r} ${.7 * r} 0 0 1 ${e + .61 * r} ${i + .35 * r} L${e} ${i} Z" fill="currentColor"></path>
      <path d="M${e + .61 * r} ${i + .35 * r} A${.7 * r} ${.7 * r} 0 0 1 ${e - .61 * r} ${i + .35 * r} L${e} ${i} Z" fill="currentColor" opacity="0.7"></path>
      <path d="M${e - .61 * r} ${i + .35 * r} A${.7 * r} ${.7 * r} 0 0 1 ${e} ${i - .7 * r} L${e} ${i} Z" fill="currentColor" opacity="0.45"></path>
    </g>
  </g>`,
    wn = (t, e, i, r) => {
      if ("paused" === t) {
        const t = .32 * r;
        return X`<g>
      <rect x="${e - 1.9 * t}" y="${i - .75 * r}" width="${t}" height="${1.5 * r}" rx="${.3 * t}" fill="#e8b33a"></rect>
      <rect x="${e + .9 * t}" y="${i - .75 * r}" width="${t}" height="${1.5 * r}" rx="${.3 * t}" fill="#e8b33a"></rect>
    </g>`;
      }
      return "error" === t ? X`<g>
      <path d="M${e} ${i - r} L${e + r} ${i + .72 * r} L${e - r} ${i + .72 * r} Z"
            fill="none" stroke="#e05252" stroke-width="${.24 * r}" stroke-linejoin="round"></path>
      <rect x="${e - .1 * r}" y="${i - .3 * r}" width="${.2 * r}" height="${.62 * r}" rx="${.1 * r}" fill="#e05252"></rect>
    </g>` : ((t, e, i) => {
        const r = .575 * i;
        return X`
    <g class="ac-apr-logo">
      <path d="M${t} ${e - 1.05 * i} L${t + i} ${e - .9 * r} L${t} ${e + .2 * r} L${t - i} ${e - .9 * r} Z"
            fill="#403f44"></path>
      <path d="M${t - i} ${e - .9 * r} L${t} ${e + .2 * r} L${t} ${e + 1.05 * i} L${t - i} ${e + 1.1 * r} Z"
            fill="#2b262c"></path>
      <path d="M${t + i} ${e - .9 * r} L${t + i} ${e + 1.1 * r} L${t} ${e + 1.05 * i} L${t} ${e + .2 * r} Z"
            fill="#41649a"></path>
    </g>`;
      })(e, i, r);
    },
    xn = (t, e = 0, i = "M188 88 C 216 94 214 116 196 122", r = !0, a = 0, n = []) => {
      var s;
      return X`
  <g id="ace-${a}">
    <rect x="45" y="6" width="149" height="95" rx="11" fill="currentColor"></rect>
    <rect x="45" y="6" width="149" height="16" rx="8" fill="currentColor"></rect>
    <rect x="56" y="21" width="127" height="2" rx="1" fill="var(--ac-printer-card-bg, #fff)" opacity="0.28"></rect>
    <rect x="103" y="9" width="34" height="4" rx="2" fill="var(--ac-printer-card-bg, #fff)" opacity="0.22"></rect>
    ${pn.map((e, i) => X`
      <rect x="${e - 15}" y="38" width="30" height="40" rx="4" fill="var(--ac-printer-card-bg, #fff)" opacity="0.9"></rect>
      ${((t, e, i) => {
        const r = null != e ? e : "var(--ac-printer-rail, currentColor)",
          a = 11 + 21 * (void 0 === i ? 1 : Math.max(0, Math.min(1, i)));
        return X`
    <rect x="${t - 9}" y="${(42 + (32 - a) / 2).toFixed(1)}" width="18" height="${a.toFixed(1)}" rx="2" fill="${r}"
          stroke="${bn(e)}" stroke-width="0.75"></rect>
    <rect x="${t - 9}" y="55" width="18" height="5" fill="var(--ac-printer-card-bg, #fff)" opacity="0.25"></rect>`;
      })(e, t[i], n[i])}
      <rect x="${e - 13.5}" y="40" width="4.5" height="36" rx="2" fill="currentColor" opacity="0.9"></rect>
      <rect x="${e + 9}" y="40" width="4.5" height="36" rx="2" fill="currentColor" opacity="0.9"></rect>`)}
    ${void 0 === pn[e] ? J : X`<rect x="${pn[e] - 17}" y="36" width="34" height="44" rx="5" fill="none"
                stroke="${null !== (s = t[e]) && void 0 !== s ? s : "currentColor"}" stroke-width="2"></rect>`}
    <rect x="56" y="86" width="127" height="7" rx="3.5" fill="var(--ac-printer-card-bg, #fff)" opacity="0.18"></rect>
    <circle cx="186" cy="16" r="2.6" fill="var(--ac-printer-accent, currentColor)"></circle>
  </g>
  <path d="${i}" stroke="${r && t[e] || "var(--ac-printer-rail, currentColor)"}"
        stroke-opacity="0.9" stroke-width="4.5" stroke-linecap="round" fill="none"></path>`;
    },
    $n = {
      kobra_s1: {
        kind: "kobra_s1",
        park: 36,
        viewBox: "0 0 240 240",
        chamber: [16.7, 19.6, 20, 19.2],
        travel: 104,
        body: ({
          gantry: t,
          nozzle: e,
          tip: i = "var(--ac-printer-accent, currentColor)",
          lightOn: r = !1,
          progress: a = 0,
          chamberBusy: n = !1,
          previewUrl: s,
          nozzleHeat: o = 0,
          bedHeat: l = 0,
          fanOn: c = !1,
          status: d = "idle"
        }) => X`
  <g fill="currentColor">
    <rect x="38" y="20" width="163" height="20" rx="5"></rect>
    <rect x="38" y="34" width="11" height="162"></rect>
    <rect x="190" y="34" width="11" height="162"></rect>
    <rect x="38" y="188" width="163" height="26" rx="5"></rect>
    <rect x="47" y="214" width="20" height="7" rx="3" opacity="0.7"></rect>
    <rect x="172" y="214" width="20" height="7" rx="3" opacity="0.7"></rect>
  </g>
  <rect x="54" y="24" width="94" height="2" rx="1" fill="var(--ac-printer-card-bg, #fff)" opacity="0.3"></rect>
  <g>
    <rect x="149" y="2" width="46" height="22" rx="3" fill="currentColor"></rect>
    <rect x="152.5" y="5" width="39" height="16" rx="2" fill="#101216"></rect>
    ${wn(d, 172, 13, 7.5)}
  </g>
  <rect x="146" y="22" width="12" height="6" rx="2" fill="currentColor" opacity="0.85"></rect>
  ${gn(r, 56, 42, 127, !n)}
  <rect x="49" y="40" width="141" height="148" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.6" fill="none"></rect>
  <g fill="currentColor" opacity="0.75">
    <rect x="46" y="56" width="5" height="15" rx="2"></rect>
    <rect x="46" y="155" width="5" height="15" rx="2"></rect>
  </g>
  ${yn(c, 195.5, 114, 7.5)}
  <path d="M58 46 L82 46 L60 104 L58 104 Z" fill="currentColor" opacity="0.05"></path>
  <path d="M90 46 L100 46 L74 118 L68 118 Z" fill="currentColor" opacity="0.04"></path>
  <g fill="currentColor" opacity="0.22">
    <rect x="47" y="194" width="42" height="2.5" rx="1"></rect>
    <rect x="47" y="200" width="42" height="2.5" rx="1"></rect>
    <rect x="47" y="206" width="42" height="2.5" rx="1"></rect>
  </g>
  <rect x="56" y="178" width="128" height="8" rx="1.5" fill="var(--ac-printer-plate, currentColor)" opacity="0.8"></rect>
  <rect x="64" y="186" width="112" height="3" rx="1.5" fill="currentColor" opacity="0.35"></rect>
  ${fn(n ? 0 : l, 64, 186, 112, 3)}
  ${mn(!n, a, 56, 128, 178, 66, i, s)}
  <g transform="${t}"
     style="${n ? "display:none" : ""}">
    <rect x="49" y="48" width="141" height="1.6" fill="currentColor" opacity="0.2"></rect>
    <rect x="49" y="52" width="141" height="6" rx="2" fill="var(--ac-printer-rail, currentColor)" opacity="0.65"></rect>
    <g fill="currentColor" opacity="0.9">
      <rect x="49" y="44" width="13" height="20" rx="2"></rect>
      <rect x="177" y="44" width="13" height="20" rx="2"></rect>
    </g>
    <g class="ac-apr-nozzle" transform="${e}">
      <rect x="102" y="40" width="36" height="25" rx="3" fill="currentColor"></rect>
      <g fill="var(--ac-printer-card-bg, #fff)" opacity="0.28">
        <rect x="107" y="45" width="20" height="2" rx="1"></rect>
        <rect x="107" y="50" width="20" height="2" rx="1"></rect>
        <rect x="107" y="55" width="20" height="2" rx="1"></rect>
      </g>
      <rect x="130" y="44" width="5" height="14" rx="2" fill="var(--ac-printer-accent, currentColor)" opacity="0.7"></rect>
      <path d="M113 65 h13 l-2.9 8 h-7.2 Z" fill="currentColor"></path>
      <path d="M115.9 73 h7.2 l-0.6 3 h-6 Z" fill="${i}"></path>
      ${vn(o, 119.5, 65)}
    </g>
  </g>`
      },
      kobra_3: {
        kind: "kobra_3",
        park: 36,
        viewBox: "0 0 240 240",
        chamber: [19, 24, 30, 24],
        travel: 92,
        body: ({
          gantry: t,
          nozzle: e,
          tip: i = "var(--ac-printer-accent, currentColor)",
          lightOn: r = !1,
          progress: a = 0,
          chamberBusy: n = !1,
          previewUrl: s,
          nozzleHeat: o = 0,
          bedHeat: l = 0,
          fanOn: c = !1,
          status: d = "idle"
        }) => X`
      <g fill="currentColor">
        <rect x="20" y="176" width="200" height="38" rx="7"></rect>
        <rect x="40" y="42" width="18" height="136" rx="3"></rect>
        <rect x="182" y="42" width="18" height="136" rx="3"></rect>
        <rect x="40" y="30" width="160" height="16" rx="5"></rect>
        <rect x="36" y="214" width="24" height="8" rx="3" opacity="0.8"></rect>
        <rect x="180" y="214" width="24" height="8" rx="3" opacity="0.8"></rect>
      </g>
      <g fill="var(--ac-printer-card-bg, #fff)" opacity="0.2">
        <rect x="46" y="52" width="6" height="120" rx="3"></rect>
        <rect x="188" y="52" width="6" height="120" rx="3"></rect>
        <rect x="52" y="35" width="136" height="5" rx="2.5"></rect>
      </g>
      <g fill="currentColor" opacity="0.85">
        <circle cx="52" cy="38" r="5"></circle>
        <circle cx="188" cy="38" r="5"></circle>
      </g>
      <g fill="currentColor" opacity="0.22">
        <rect x="34" y="184" width="44" height="2.5" rx="1"></rect>
        <rect x="34" y="190" width="44" height="2.5" rx="1"></rect>
        <rect x="34" y="196" width="44" height="2.5" rx="1"></rect>
      </g>
      <rect x="146" y="29" width="50" height="15" rx="3" fill="currentColor" opacity="0.9"></rect>
      <rect x="150" y="32" width="42" height="9" rx="2" fill="#101216"></rect>
      ${wn(d, 171, 36.5, 5)}
      ${gn(r, 52, 47, 136, !n)}
      <rect x="54" y="177" width="132" height="3" rx="1.5" fill="var(--ac-printer-rail, currentColor)" opacity="0.5"></rect>
      <rect x="62" y="166" width="116" height="8" rx="1.5" fill="var(--ac-printer-plate, currentColor)" opacity="0.8"></rect>
      <rect x="70" y="174" width="100" height="4" rx="2" fill="currentColor" opacity="0.35"></rect>
      ${fn(n ? 0 : l, 70, 174, 100, 4)}
      ${mn(!n, a, 62, 116, 166, 58, i, s)}
      ${yn(c, 30, 196, 7)}
      <g transform="${t}"
     style="${n ? "display:none" : ""}">
        <rect x="42" y="54" width="156" height="1.6" fill="currentColor" opacity="0.2"></rect>
        <rect x="42" y="58" width="156" height="6" rx="2" fill="var(--ac-printer-rail, currentColor)" opacity="0.65"></rect>
        <g fill="currentColor" opacity="0.9">
          <rect x="42" y="50" width="12" height="20" rx="2"></rect>
          <rect x="186" y="50" width="12" height="20" rx="2"></rect>
        </g>
        <g class="ac-apr-nozzle" transform="${e}">
          <rect x="102" y="46" width="36" height="25" rx="3" fill="currentColor"></rect>
          <g fill="var(--ac-printer-card-bg, #fff)" opacity="0.28">
            <rect x="107" y="51" width="20" height="2" rx="1"></rect>
            <rect x="107" y="56" width="20" height="2" rx="1"></rect>
            <rect x="107" y="61" width="20" height="2" rx="1"></rect>
          </g>
          <rect x="130" y="50" width="5" height="14" rx="2" fill="var(--ac-printer-accent, currentColor)" opacity="0.7"></rect>
          <path d="M113 71 h13 l-2.9 8 h-7.2 Z" fill="currentColor"></path>
          <path d="M115.9 79 h7.2 l-0.6 3 h-6 Z" fill="${i}"></path>
          ${vn(o, 119.5, 71)}
        </g>
      </g>`
      },
      fdm: {
        kind: "fdm",
        park: 34,
        viewBox: "0 0 240 240",
        chamber: [20, 19.2, 29, 19.2],
        travel: 92,
        body: ({
          gantry: t,
          nozzle: e,
          tip: i = "var(--ac-printer-accent, currentColor)",
          lightOn: r = !1,
          progress: a = 0,
          chamberBusy: n = !1,
          previewUrl: s,
          nozzleHeat: o = 0,
          bedHeat: l = 0,
          fanOn: c = !1,
          status: d = "idle"
        }) => X`
      <g fill="currentColor">
        <rect x="24" y="178" width="192" height="34" rx="6"></rect>
        <rect x="30" y="46" width="16" height="132" rx="3"></rect>
        <rect x="194" y="46" width="16" height="132" rx="3"></rect>
        <rect x="30" y="34" width="180" height="14" rx="4"></rect>
      </g>
      <rect x="46" y="52" width="148" height="126" stroke="currentColor" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="5 6" fill="none"></rect>
      <g fill="var(--ac-printer-card-bg, #fff)" opacity="0.18">
        <rect x="35" y="52" width="6" height="120" rx="3"></rect>
        <rect x="199" y="52" width="6" height="120" rx="3"></rect>
      </g>
      <rect x="60" y="170" width="120" height="8" rx="1.5" fill="var(--ac-printer-plate, currentColor)" opacity="0.8"></rect>
      <rect x="68" y="178" width="104" height="4" rx="2" fill="currentColor" opacity="0.35"></rect>
      ${fn(n ? 0 : l, 68, 178, 104, 4)}
      ${mn(!n, a, 60, 120, 170, 60, i, s)}
      ${yn(c, 34, 200, 6.5)}
      <rect x="154" y="33" width="50" height="16" rx="3" fill="currentColor" opacity="0.9"></rect>
      <rect x="158" y="36" width="42" height="10" rx="2" fill="#101216"></rect>
      ${wn(d, 179, 41, 5)}
      ${gn(r, 46, 52, 148, !n)}
      <g fill="currentColor" opacity="0.2">
        <rect x="36" y="188" width="40" height="2.5" rx="1"></rect>
        <rect x="36" y="194" width="40" height="2.5" rx="1"></rect>
      </g>
      <g transform="${t}"
     style="${n ? "display:none" : ""}">
        <rect x="32" y="60" width="176" height="6" rx="2" fill="var(--ac-printer-rail, currentColor)" opacity="0.65"></rect>
        <g fill="currentColor" opacity="0.9">
          <rect x="32" y="52" width="12" height="20" rx="2"></rect>
          <rect x="196" y="52" width="12" height="20" rx="2"></rect>
        </g>
        <g class="ac-apr-nozzle" transform="${e}">
          <rect x="104" y="48" width="32" height="24" rx="3" fill="currentColor"></rect>
          <g fill="var(--ac-printer-card-bg, #fff)" opacity="0.26">
            <rect x="109" y="53" width="18" height="2" rx="1"></rect>
            <rect x="109" y="58" width="18" height="2" rx="1"></rect>
            <rect x="109" y="63" width="18" height="2" rx="1"></rect>
          </g>
          <path d="M113 72 h13 l-3 7.5 h-7 Z" fill="currentColor"></path>
          <path d="M116 79.5 h7 l-0.5 2.5 h-6 Z" fill="${i}"></path>
          ${vn(o, 119.5, 72)}
        </g>
      </g>`
      },
      resin: {
        kind: "resin",
        park: 0,
        viewBox: "0 0 240 240",
        chamber: [16, 26, 38, 26],
        travel: 76,
        body: ({
          gantry: t,
          tip: e = "var(--ac-printer-accent, currentColor)",
          progress: i = 0,
          chamberBusy: r = !1,
          status: a = "idle"
        }) => X`
      <path d="M74 34 h92 a8 8 0 0 1 8 8 v108 h-108 v-108 a8 8 0 0 1 8 -8 Z" stroke="currentColor" stroke-opacity="0.45" stroke-width="4" fill="none"></path>
      <g fill="currentColor">
        <rect x="36" y="150" width="168" height="62" rx="8"></rect>
        <rect x="52" y="212" width="24" height="8" rx="3" opacity="0.8"></rect>
        <rect x="164" y="212" width="24" height="8" rx="3" opacity="0.8"></rect>
        <rect x="58" y="40" width="16" height="110" rx="4"></rect>
      </g>
      <rect x="104" y="26" width="36" height="6" rx="3" fill="currentColor" opacity="0.5"></rect>
      <rect x="63" y="46" width="5" height="100" rx="2.5" fill="var(--ac-printer-card-bg, #fff)" opacity="0.22"></rect>
      <rect x="130" y="162" width="60" height="26" rx="5" fill="currentColor" opacity="0.9"></rect>
      <rect x="136" y="168" width="48" height="14" rx="3" fill="#101216"></rect>
      ${wn(a, 160, 175, 5.5)}
      <g fill="currentColor" opacity="0.2">
        <rect x="50" y="176" width="46" height="2.5" rx="1"></rect>
        <rect x="50" y="182" width="46" height="2.5" rx="1"></rect>
        <rect x="50" y="188" width="46" height="2.5" rx="1"></rect>
      </g>
      <path d="M80 126 h84 l-6 24 h-72 Z" fill="currentColor" opacity="0.28"></path>
      <path d="M85 137 h74" stroke="${e}" stroke-opacity="0.75" stroke-width="3"></path>
      <rect x="78" y="118" width="96" height="8" rx="2" fill="var(--ac-printer-plate, currentColor)" opacity="0.8"></rect>
      <g transform="${t}">
        <rect x="70" y="46" width="14" height="10" rx="2" fill="var(--ac-printer-rail, currentColor)" opacity="0.7"></rect>
        <g>
          <rect x="84" y="48" width="66" height="6" rx="2" fill="currentColor"></rect>
          <rect x="96" y="54" width="42" height="14" rx="2" fill="var(--ac-printer-accent, currentColor)" opacity="0.8"></rect>
        </g>
        ${((t, e, i) => {
          if (!t || e <= .005) return J;
          const r = 40 * Math.min(1, e),
            a = 106;
          return X`
    <g class="ac-apr-print">
      <path d="M${a} ${68} L${128} ${68} L${124} ${(68 + r).toFixed(1)} L${110} ${(68 + r).toFixed(1)} Z"
            fill="${i}" opacity="0.8"></path>
    </g>`;
        })(!r, i, e)}
      </g>`
      }
    },
    En = [["kobra s1", "kobra_s1"], ["kobra 3", "kobra_3"], ["kobra 2", "kobra_3"], ["photon", "resin"], ["mono", "resin"], ["m5s", "resin"], ["m7", "resin"], ["kobra", "kobra_3"]],
    Cn = (t, e, i) => i ? `translate(0 ${-t.park})` : `translate(0 ${(t.travel * (1 - e / 100)).toFixed(1)})`,
    Sn = (t, e = 48) => `translate(${(t * e).toFixed(1)} 0)`;
  const kn = {
      black: "#1c1c1e",
      white: "#f2f2f0",
      grey: "#8a9099",
      gray: "#8a9099",
      silver: "#c2c7cc",
      red: "#d94a3d",
      orange: "#e07a2f",
      yellow: "#e8b33a",
      green: "#3aa87a",
      blue: "#2f7fd1",
      purple: "#7a5cd1",
      pink: "#d9679b",
      brown: "#8a5a3b",
      clear: "#cfd8de",
      natural: "#e6ded2",
      transparent: "#cfd8de"
    },
    An = "var(--ac-printer-accent, currentColor)";
  const Pn = t => {
      const [,, e, i] = t.viewBox.split(/\s+/).map(Number);
      return `${e} / ${i}`;
    },
    Tn = t => t.chamber.map(t => `${t}%`).join(" "),
    Mn = (t, e, i = un, r = 0, a = []) => e > 0 ? function (t, e, i = un, r = 0, a = []) {
      if (e < 1) return t;
      const n = 101 * e + 14,
        s = 221 + n + 8,
        [o, l, c, d] = t.chamber,
        h = o / 100 * 240,
        p = 240 - c / 100 * 240;
      return Object.assign(Object.assign({}, t), {
        kind: "kobra_s1" === t.kind ? "kobra_s1_combo" : t.kind,
        viewBox: `0 0 240 ${s}`,
        chamber: [+((h + n) / s * 100).toFixed(2), l, +((s - (p + n)) / s * 100).toFixed(2), d],
        body: s => X`
      ${Array.from({
          length: e
        }, (t, s) => {
          const o = n - 101 * s,
            l = Math.floor(r / 4) === s,
            c = 0 === s && 2 === e ? `M188 88 C 214 94 219 106 219 130 L 219 ${o + 8} C 219 ${o + 17} 210 ${o + 21} 200 ${o + 22}` : `M188 88 C 216 94 214 ${o + 12} 196 ${o + 22}`,
            d = i.slice(4 * s, 4 * s + 4),
            h = a.slice(4 * s, 4 * s + 4);
          return X`<g transform="translate(0 ${101 * s})">
          ${xn(d, l ? r - 4 * s : -1, c, l, s, h)}
        </g>`;
        })}
      <g transform="translate(0 ${n})">${t.body(s)}</g>`
      });
    }(t, e, i, r, a) : Object.assign(Object.assign({}, t), {
      body: e => X`
          ${((t = "var(--ac-printer-accent, currentColor)", e = 70, i = 219.5) => X`
  <g>
    <path d="M${i - 7.5} ${e - 12} C ${i - 7.5} ${e - 26} ${i - 13.5} ${e - 34} ${i - 31.5} ${e - 32}" stroke="${t}"
          stroke-opacity="0.9" stroke-width="3.5" stroke-linecap="round" fill="none"></path>
    <rect x="${i - 23.5}" y="${e - 3}" width="16" height="6" rx="3" fill="currentColor" opacity="0.85"></rect>
    <rect x="${i - 8.5}" y="${e - 18}" width="17" height="36" rx="2" fill="${t}"
          stroke="${bn(t)}" stroke-width="0.75"></rect>
    <!-- Wound filament: a couple of banded highlights so the reel reads as
         coiled material rather than a solid block of colour. -->
    <rect x="${i - 8.5}" y="${e - 13}" width="17" height="1.2" fill="var(--ac-printer-card-bg, #fff)" opacity="0.16"></rect>
    <rect x="${i - 8.5}" y="${e + 10}" width="17" height="1.2" fill="#000" opacity="0.14"></rect>
    <!-- The hub, which is what makes it a reel seen edge-on and not a pill. -->
    <rect x="${i - 8.5}" y="${e - 4.5}" width="17" height="9" rx="1"
          fill="var(--ac-printer-card-bg, #fff)" opacity="0.30"></rect>
    <rect x="${i - 2.2}" y="${e - 3}" width="4.4" height="6" rx="1"
          fill="currentColor" opacity="0.55"></rect>
    <rect x="${i - 12.5}" y="${e - 23}" width="5" height="46" rx="2.5" fill="currentColor" opacity="0.9"></rect>
    <rect x="${i + 7.5}" y="${e - 23}" width="5" height="46" rx="2.5" fill="currentColor" opacity="0.9"></rect>
  </g>`)(e.tip, "kobra_3" === t.kind ? 80 : 70, "fdm" === t.kind ? 222 : 219.5)}
          ${t.body(e)}`
    });
  let Hn = class extends bt {
    constructor() {
      super(...arguments), this._progressNum = 0, this._isPrinting = !1, this._lightOn = !1;
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), !t.has("hass") && !t.has("printerEntities") && !t.has("printerEntityIdPart")) return;
      const i = ui(this.hass, this.printerEntities, this.printerEntityIdPart, "job_preview");
      this.imagePreviewUrl !== i && (this.imagePreviewUrl = i, this.imagePreviewBgUrl = i ? `url('${i}')` : void 0);
      const r = Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", 0).state);
      this._progressNum = Number.isFinite(r) ? r / 100 : 0, this._isPrinting = mi(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state").state.toLowerCase()), this._lightOn = "on" === (null === (e = ri(this.hass, this.printerEntities, "printer_light")) || void 0 === e ? void 0 : e.state);
    }
    _machineName() {
      var t;
      for (const e in this.printerEntities) {
        const i = this.printerEntities[e].device_id,
          r = i ? this.hass.devices[i] : void 0;
        if (r) return null !== (t = r.model) && void 0 !== t ? t : r.name;
      }
    }
    _spoolState() {
      var t;
      const e = t => {
          const e = ri(this.hass, this.printerEntities, t),
            i = null == e ? void 0 : e.attributes.spool_info;
          return Array.isArray(i) ? i : [];
        },
        i = e("ace_spools"),
        r = e("secondary_ace_spools"),
        a = r.length ? 2 : i.length ? 1 : 0,
        n = [...i, ...r],
        s = n.map(t => {
          var e, i;
          return function (t) {
            var e;
            if (!t) return An;
            const i = String(t).trim();
            return /^#[0-9a-f]{8}$/i.test(i) ? i.slice(0, 7) : /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(i) ? i : /^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(i) ? "#" + i.slice(0, 6) : /^(rgb|hsl)a?\(/i.test(i) ? i : null !== (e = kn[i.toLowerCase()]) && void 0 !== e ? e : An;
          }(null !== (e = t.color_hex) && void 0 !== e ? e : (i = t.color, Array.isArray(i) && i.length >= 3 ? "#" + i.slice(0, 3).map(t => Math.max(0, Math.min(255, Math.round(t))).toString(16).padStart(2, "0")).join("") : void 0));
        }),
        o = n.map(t => "number" == typeof t.consumables_percent ? Math.max(0, Math.min(1, t.consumables_percent / 100)) : void 0),
        l = null === (t = ri(this.hass, this.printerEntities, "ace_spools")) || void 0 === t ? void 0 : t.attributes.box_info,
        c = null == l ? void 0 : l.loaded_slot;
      return {
        spools: s,
        active: "number" == typeof c && c > 0 ? c - 1 : 0,
        units: a,
        remaining: o
      };
    }
    _heat(t, e) {
      const i = t => Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, t, 0).state),
        r = i(e);
      if (!Number.isFinite(r) || r <= 0) return 0;
      const a = i(t);
      return Number.isFinite(a) ? Math.max(0, Math.min(1, (a - 20) / Math.max(1, r - 20))) : 0;
    }
    _status() {
      var t;
      if ("on" === (null === (t = ri(this.hass, this.printerEntities, "job_is_paused")) || void 0 === t ? void 0 : t.state)) return "paused";
      const e = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state").state.toLowerCase();
      return e.includes("fail") || e.includes("error") ? "error" : this._isPrinting ? "printing" : "idle";
    }
    _art() {
      var t;
      const {
        spools: e,
        active: i,
        units: r,
        remaining: a
      } = this._spoolState();
      return function (t, e = 0, i, r, a = 0, n = []) {
        const s = (null != t ? t : "").toLowerCase();
        let o = "fdm",
          l = e;
        if ("kobra_s1_combo" === i) o = "kobra_s1", l = l > 0 ? l : 1;else if (i && Object.prototype.hasOwnProperty.call($n, i)) o = i;else for (const [t, e] of En) if (s.includes(t)) {
          o = e;
          break;
        }
        const c = $n[o];
        return "resin" === o ? c : Mn(c, l, r, a, n);
      }(this._machineName(), r, null !== (t = this.printerArt) && void 0 !== t ? t : null, e, i, a);
    }
    render() {
      var t;
      const e = this._art(),
        {
          spools: i,
          active: r
        } = this._spoolState(),
        a = null !== (t = i[r]) && void 0 !== t ? t : void 0,
        n = Boolean(this.cameraEntityId);
      return W`
      <div
        class="ac-printercard-animatedprinter"
        style=${Ji({
        "--ac-apr-chamber": Tn(e),
        "--ac-apr-aspect": Pn(e)
      })}
      >
        ${n ? W`
              <anycubic-printercard-camera_stream
                class="ac-apr-camera"
                .hass=${this.hass}
                .cameraEntityId=${this.cameraEntityId}
              ></anycubic-printercard-camera_stream>
            ` : J}
        ${((t, e = {}) => {
        var i, r;
        return W` <svg
    class="ac-apr-svg"
    viewBox=${t.viewBox}
    fill="none"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    ${t.body(Object.assign(Object.assign({}, e), {
          gantry: Cn(t, 100 * (null !== (i = e.progress) && void 0 !== i ? i : 0), !!e.cameraLive),
          chamberBusy: !!e.cameraLive,
          nozzle: Sn(null !== (r = e.nozzleX) && void 0 !== r ? r : 0)
        }))}
  </svg>`;
      })(e, {
        progress: this._progressNum,
        cameraLive: n,
        previewUrl: n ? void 0 : this.imagePreviewUrl,
        tip: a,
        lightOn: this._lightOn,
        nozzleHeat: this._heat("nozzle_temperature", "target_nozzle_temperature"),
        bedHeat: this._heat("hotbed_temperature", "target_hotbed_temperature"),
        fanOn: Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed", 0).state) > 0,
        status: this._status()
      })}
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        /* Without this the host has no definite height for max-height to
           resolve against, and the cap silently does nothing. */
        min-height: 0;
      }

      /* The wrapper carries the drawing's own aspect ratio, and is capped by
         BOTH dimensions of whatever box the card gives it.

         This is what stops the printer rendering enormous. width:100% on the
         SVG alone means its height just follows the aspect ratio with nothing
         to cap it, and a Combo with two ACE units is nearly twice as tall as
         it is wide. Constraining the wrapper rather than letting the SVG
         letterbox inside it also keeps the camera aligned: the stream is
         positioned by percentage inset OF THIS BOX, so if the drawing did not
         fill it exactly, the chamber hole would stop lining up with the video
         behind it. */
      .ac-printercard-animatedprinter {
        position: relative;
        aspect-ratio: var(--ac-apr-aspect, 1 / 1);
        max-width: 100%;
        max-height: 100%;
        margin: 0 auto;
        box-sizing: border-box;
        overflow: hidden;
      }

      /* Both of these fill exactly the chamber hole in the artwork, which is
         negative space, so the SVG frames them rather than covering them.
         The inset comes from the art itself because it moves with ACE count. */
      /* The chamber is a hole in the artwork, so whatever sits behind it must
         be clipped to that hole. The stream is the reason: its <video> is in a
         shadow root we cannot reach and sizes itself, so without clipping here
         it renders at its own aspect ratio and spills out past the chassis. */
      .ac-apr-camera,
      .ac-apr-imgprev {
        position: absolute;
        inset: var(--ac-apr-chamber, 0);
        z-index: 0;
        overflow: hidden;
        /* The camera is a custom element whose own :host sets width and height
           to 100%. An explicit size beats the four inset edges, so without
           these the stream filled the whole wrapper instead of the chamber
           hole -- measured on the live card as 115x165 against a chamber that
           should be about 71x105. Styles from here outrank :host, so auto
           hands sizing back to the insets. */
        width: auto;
        height: auto;
      }

      /* The stream is 16:9 and the chamber hole is nearly square, so filling
         the hole meant object-fit: cover cropping away about 46% of the
         width -- you saw a narrow centre slice of the bed, heavily zoomed in.
         The <video> lives in ha-camera-stream's shadow root and cannot be
         restyled from here, so the BOX is matched to the stream instead: at
         16:9 inside the hole, cover and contain agree and nothing is cropped.
         Centred with margin:auto against the four inset edges. */
      .ac-apr-camera {
        background-color: #000;
        aspect-ratio: 16 / 9;
        max-width: 100%;
        max-height: 100%;
        margin: auto;
      }

      .ac-apr-imgprev {
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center bottom;
      }

      /* Sits over the stream, and must never swallow clicks meant for the
         card underneath. */
      .ac-apr-svg {
        position: relative;
        z-index: 1;
        pointer-events: none;
        display: block;
        width: 100%;
        height: 100%;
        color: var(--primary-text-color);
        --ac-printer-accent: var(
          --state-icon-active-color,
          var(--primary-color)
        );
        --ac-printer-rail: var(--secondary-text-color);
        --ac-printer-plate: var(--divider-color);
        --ac-printer-card-bg: var(
          --ha-card-background,
          var(--card-background-color, #fff)
        );
        --ac-printer-light: #ffd88a;
      }

      /* The head sweeps only while a job is running. Driven from CSS rather
         than axis data, which the printer does not report often enough to
         animate from -- when it is wired, replace this with nozzleTransform.

         Targeted by CLASS, not id. It was an id, and an unrelated cleanup that
         removed the artwork's document-global ids silently killed the sweep:
         the rule kept matching nothing and the head simply stopped moving. A
         class cannot collide between two cards, so it satisfies both. */
      .ac-apr-svg .ac-apr-nozzle {
        transform-box: fill-box;
        transform-origin: center;
      }

      :host([printing]) .ac-apr-svg .ac-apr-nozzle {
        animation: ac-apr-sweep 4.4s ease-in-out infinite;
      }

      @keyframes ac-apr-sweep {
        0%,
        100% {
          transform: translateX(-46px);
        }
        50% {
          transform: translateX(46px);
        }
      }

      .ac-apr-svg .ac-apr-fan {
        transform-box: fill-box;
        transform-origin: center;
        animation: ac-apr-spin 1.1s linear infinite;
      }

      @keyframes ac-apr-spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* Motion is the whole point of both of these, so under reduced-motion
         they stop rather than slow: the fan still reads as running from its
         opacity, and the head from its position. */
      @media (prefers-reduced-motion: reduce) {
        :host([printing]) .ac-apr-svg .ac-apr-nozzle,
        .ac-apr-svg .ac-apr-fan {
          animation: none;
        }
      }
    `;
    }
    updated(t) {
      super.updated(t), this.toggleAttribute("printing", this._isPrinting);
    }
  };
  a([ft()], Hn.prototype, "hass", void 0), a([ft({
    attribute: "scale-factor"
  })], Hn.prototype, "scaleFactor", void 0), a([ft({
    attribute: "printer-config"
  })], Hn.prototype, "printerConfig", void 0), a([ft({
    attribute: "printer-entities"
  })], Hn.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], Hn.prototype, "printerEntityIdPart", void 0), a([ft({
    attribute: "camera-entity-id"
  })], Hn.prototype, "cameraEntityId", void 0), a([ft({
    attribute: "printer-art"
  })], Hn.prototype, "printerArt", void 0), a([yt()], Hn.prototype, "_progressNum", void 0), a([yt()], Hn.prototype, "_isPrinting", void 0), a([yt()], Hn.prototype, "_lightOn", void 0), a([yt()], Hn.prototype, "imagePreviewUrl", void 0), a([yt()], Hn.prototype, "imagePreviewBgUrl", void 0), Hn = a([$t("anycubic-printercard-animated_printer")], Hn);
  let In = class extends bt {
    constructor() {
      super(...arguments), this._viewClick = () => {
        this.toggleVideo && this.toggleVideo();
      };
    }
    render() {
      return W`
      <div class="ac-printercard-printerview" @click=${this._viewClick}>
        <anycubic-printercard-animated_printer
          .hass=${this.hass}
          .scaleFactor=${this.scaleFactor}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
          .printerConfig=${cn}
          .cameraEntityId=${this.cameraEntityId}
          .printerArt=${this.printerArt === Ht.Auto ? void 0 : this.printerArt}
        ></anycubic-printercard-animated_printer>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printercard-printerview {
        height: 100%;
        box-sizing: border-box;
      }
    `;
    }
  };
  a([ft()], In.prototype, "hass", void 0), a([ft({
    attribute: "toggle-video",
    type: Function
  })], In.prototype, "toggleVideo", void 0), a([ft({
    attribute: "printer-entities"
  })], In.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], In.prototype, "printerEntityIdPart", void 0), a([ft({
    attribute: "scale-factor"
  })], In.prototype, "scaleFactor", void 0), a([ft({
    attribute: "camera-entity-id"
  })], In.prototype, "cameraEntityId", void 0), a([ft({
    attribute: "printer-art"
  })], In.prototype, "printerArt", void 0), In = a([$t("anycubic-printercard-printer_view")], In);
  let Ln = class extends bt {
    constructor() {
      super(...arguments), this.mediaView = Mt.Auto, this.noCamera = !1, this.language = "en", this.isPrinting = !1, this._previewFailed = !1, this._previewLoadFailed = () => {
        this._previewFailed = !0, this._selected === Mt.Preview && (this._selected = void 0);
      }, this._selectTab = t => {
        this._selected = t.currentTarget.tabKey;
      };
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("hass") || t.has("printerEntityIdPart")) {
        const t = ui(this.hass, this.printerEntities, this.printerEntityIdPart, "job_preview");
        t !== this._previewUrl && (this._previewUrl = t, this._previewFailed = !1);
      }
    }
    _defaultTab() {
      return this._usablePreview() ? Mt.Preview : Mt.Printer;
    }
    _usablePreview() {
      return !!this._previewUrl && !this._previewFailed;
    }
    _availableTabs() {
      const t = [];
      return this.camera && !this.noCamera && t.push({
        key: Mt.Camera,
        icon: "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z",
        label: ln("card.media_view.tabs.camera", this.language)
      }), this._usablePreview() && t.push({
        key: Mt.Preview,
        icon: "M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z",
        label: ln("card.media_view.tabs.preview", this.language)
      }), t.push({
        key: Mt.Printer,
        icon: "M19,6A1,1 0 0,0 20,5A1,1 0 0,0 19,4A1,1 0 0,0 18,5A1,1 0 0,0 19,6M19,2A3,3 0 0,1 22,5V11H18V7H6V11H2V5A3,3 0 0,1 5,2H19M18,18.25C18,18.63 17.79,18.96 17.47,19.13L12.57,21.82C12.4,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L6.53,19.13C6.21,18.96 6,18.63 6,18.25V13C6,12.62 6.21,12.29 6.53,12.12L11.43,9.68C11.59,9.56 11.79,9.5 12,9.5C12.21,9.5 12.4,9.56 12.57,9.68L17.47,12.12C17.79,12.29 18,12.62 18,13V18.25M12,11.65L9.04,13L12,14.6L14.96,13L12,11.65M8,17.66L11,19.29V16.33L8,14.71V17.66M16,17.66V14.71L13,16.33V19.29L16,17.66Z",
        label: ln("card.media_view.tabs.printer", this.language)
      }), this._usablePreview() && this.camera && t.push({
        key: Mt.PrinterModel,
        icon: "M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15Z",
        label: ln("card.media_view.tabs.printer_model", this.language)
      }), t;
    }
    _activeTab() {
      var t;
      const e = this._availableTabs(),
        i = null !== (t = this._selected) && void 0 !== t ? t : this.mediaView === Mt.Auto ? this._defaultTab() : this.mediaView;
      return e.some(t => t.key === i) ? i : Mt.Printer;
    }
    _renderTabs(t, e) {
      return t.map(t => W`
        <button
          class="ac-media-tab ${Wi({
        "ac-media-tab-active": t.key === e
      })}"
          title=${t.label}
          aria-label=${t.label}
          aria-pressed=${t.key === e ? "true" : "false"}
          .tabKey=${t.key}
          @click=${this._selectTab}
        >
          <ha-svg-icon .path=${t.icon}></ha-svg-icon>
        </button>
      `);
    }
    render() {
      var t;
      if (this.mediaView === Mt.None) return J;
      const e = this._activeTab(),
        i = this._availableTabs();
      return W`
      <div
        class="ac-media ${Wi({
        "ac-media-tall": e === Mt.Printer || e === Mt.PrinterModel
      })}"
      >
        <div class="ac-media-surface">${this._renderSurface(e)}</div>
        ${i.length > 1 ? W`
              <div class="ac-media-tabs">${this._renderTabs(i, e)}</div>
            ` : J}
        ${e === Mt.Camera && (null === (t = this.camera) || void 0 === t ? void 0 : t.isCloud) ? W`<div class="ac-media-badge">LIVE</div>` : J}
      </div>
    `;
    }
    _renderSurface(t) {
      return t === Mt.Camera && this.camera && !this.noCamera ? W`
        <anycubic-printercard-camera_stream
          .hass=${this.hass}
          .cameraEntityId=${this.camera.entity_id}
        ></anycubic-printercard-camera_stream>
      ` : t === Mt.Preview && this._usablePreview() ? W`
        <img
          class="ac-media-preview"
          src=${this._previewUrl}
          alt="Job preview"
          @error=${this._previewLoadFailed}
        />
      ` : W`
      <anycubic-printercard-printer_view
        .hass=${this.hass}
        .printerEntities=${this.printerEntities}
        .printerEntityIdPart=${this.printerEntityIdPart}
        .scaleFactor=${1}
        .cameraEntityId=${this._insetCameraEntityId()}
        .printerArt=${this.printerArt}
      ></anycubic-printercard-printer_view>
    `;
    }
    _insetCameraEntityId() {
      if (this.noCamera || !this.camera || !this.camera.available) return;
      if (this._activeTab() === Mt.PrinterModel) return;
      return this._selected === Mt.Printer || this.mediaView === Mt.Printer ? this.camera.entity_id : void 0;
    }
    static get styles() {
      return p`
      :host {
        display: block;
      }

      .ac-media {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 12px;
        overflow: hidden;
        background: var(--ac-media-background);
        box-sizing: border-box;
      }

      /* The printer silhouette is drawn tall; 16:9 crops its frame. It also
         reads better standing on the card than boxed in a panel. */
      .ac-media-tall {
        aspect-ratio: 4 / 3;
        background: transparent;
      }

      .ac-media-tall .ac-media-surface {
        padding: 8px 0;
      }

      .ac-media-tall .ac-media-tabs {
        background: var(--ac-overlay-background-solid);
      }

      .ac-media-surface {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ac-media-preview {
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: var(--ac-media-background);
      }

      anycubic-printercard-printer_view {
        width: 100%;
        height: 100%;
      }

      .ac-media-tabs {
        position: absolute;
        left: 8px;
        bottom: 8px;
        display: flex;
        flex-direction: row;
        gap: 2px;
        padding: 2px;
        border-radius: 999px;
        background: var(--ac-overlay-background);
        backdrop-filter: blur(8px);
      }

      .ac-media-tab {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: var(--ac-overlay-text);
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition: background-color 150ms ease-in-out;
      }

      .ac-media-tab:hover {
        background: var(--ac-overlay-hover);
      }

      .ac-media-tab-active {
        background: var(--ac-overlay-active);
        color: var(--ac-overlay-active-text);
      }

      .ac-media-badge {
        position: absolute;
        right: 8px;
        top: 8px;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #fff;
        background: #e5484d;
      }
    `;
    }
  };
  /**
       * @license
       * Copyright 2021 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function* Fn(t, e) {
    if (void 0 !== t) {
      let i = 0;
      for (const r of t) yield e(r, i++);
    }
  }
  a([ft()], Ln.prototype, "hass", void 0), a([ft({
    attribute: "printer-entities"
  })], Ln.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], Ln.prototype, "printerEntityIdPart", void 0), a([ft({
    attribute: "media-view"
  })], Ln.prototype, "mediaView", void 0), a([ft({
    attribute: "printer-art"
  })], Ln.prototype, "printerArt", void 0), a([ft({
    attribute: "no-camera",
    type: Boolean
  })], Ln.prototype, "noCamera", void 0), a([ft()], Ln.prototype, "language", void 0), a([ft({
    attribute: !1
  })], Ln.prototype, "camera", void 0), a([ft({
    attribute: "is-printing",
    type: Boolean
  })], Ln.prototype, "isPrinting", void 0), a([yt()], Ln.prototype, "_selected", void 0), a([yt()], Ln.prototype, "_previewUrl", void 0), a([yt()], Ln.prototype, "_previewFailed", void 0), Ln = a([$t("anycubic-printercard-media_view")], Ln);
  const Bn = "secondary_",
    Dn = "ace_run_out_refill",
    zn = Bn + Dn,
    On = "ace_spools",
    Nn = Bn + On;
  let jn = class extends bt {
    constructor() {
      super(...arguments), this.box_id = 0, this._runoutRefillId = Dn, this._spoolsEntityId = On, this.spoolList = [], this.selectedIndex = -1, this.selectedMaterialType = "", this.selectedColor = [0, 0, 0], this._changingRunout = !1, this._openDryingModal = () => {
        qe(this, "ac-mcbdry-modal", {
          modalOpen: !0,
          box_id: this.box_id
        });
      }, this._handleRunoutRefillChanged = t => {
        var e;
        if (this._changingRunout) return;
        const i = null === (e = ci(this.printerEntities, this.printerEntityIdPart, "switch", this._runoutRefillId)) || void 0 === e ? void 0 : e.entity_id;
        i && (this._changingRunout = !0, this.hass.callService("switch", "toggle", {
          entity_id: i
        }).then(() => {
          this._changingRunout = !1;
        }).catch(t => {
          this._changingRunout = !1;
        }));
      }, this._editSpool = t => {
        const e = t.currentTarget.index,
          i = t.currentTarget.material_type,
          r = t.currentTarget.color;
        qe(this, "ac-mcb-modal", {
          modalOpen: !0,
          box_id: this.box_id,
          spool_index: e,
          material_type: i,
          color: r
        });
      };
    }
    willUpdate(t) {
      var e, i, r, a;
      super.willUpdate(t), t.has("language") && (this._buttonRefill = ln("card.buttons.runout_refill", this.language), this._buttonDry = ln("card.buttons.dry", this.language)), t.has("box_id") && (1 === this.box_id ? (this._runoutRefillId = zn, this._spoolsEntityId = Nn) : (this._runoutRefillId = Dn, this._spoolsEntityId = On)), (t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) && (this.spoolList = gi(this.hass, this.printerEntities, this.printerEntityIdPart, this._spoolsEntityId, "not loaded", {
        spool_info: []
      }).attributes.spool_info, this._runoutRefillState = (e = this.hass, i = this.printerEntities, r = this.printerEntityIdPart, a = this._runoutRefillId, Je(e, ci(i, r, "switch", a))));
    }
    render() {
      return W`
      <div class="ac-printercard-mcbview">
        <div class="ac-printercard-mcbmenu ac-printercard-menuleft">
          <div class="ac-switch" @click=${this._handleRunoutRefillChanged}>
            <div class="ac-switch-label">${this._buttonRefill}</div>
            <ha-entity-toggle
              .hass=${this.hass}
              .stateObj=${this._runoutRefillState}
            ></ha-entity-toggle>
          </div>
        </div>
        <div class="ac-printercard-spoolcont">${this._renderSpools()}</div>
        <div class="ac-printercard-mcbmenu ac-printercard-menuright">
          <ha-control-button @click=${this._openDryingModal}>
            <ha-svg-icon .path=${Vi}></ha-svg-icon>
            ${this._buttonDry}
          </ha-control-button>
        </div>
      </div>
    `;
    }
    _renderSpools() {
      return Fn(this.spoolList, (t, e) => {
        const i = {
          "background-color": t.spool_loaded ? `rgb(${t.color[0]}, ${t.color[1]}, ${t.color[2]})` : "#aaa"
        };
        return W`
          <div
            class="ac-spool-info"
            .index=${e}
            .material_type=${t.material_type}
            .color=${t.color}
            @click=${this._editSpool}
          >
            <div class="ac-spool-color-ring-cont">
              <div
                class="ac-spool-color-ring-inner"
                style=${Ji(i)}
              >
                <div class="ac-spool-color-num">${e + 1}</div>
              </div>
            </div>
            <div class="ac-spool-material-type">
              ${t.spool_loaded ? t.material_type : "---"}
            </div>
          </div>
        `;
      });
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printercard-mcbview {
        height: 100%;
        display: flex;
        justify-content: space-around;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printercard-mcbmenu {
        height: 100%;
        position: relative;
        width: 10.42%;
      }

      .ac-printercard-spoolcont {
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        width: 62.5%;
      }

      .ac-spool-info {
        box-sizing: border-box;
        height: auto;
        cursor: pointer;
        width: 25%;
        padding: 5px;
      }

      .ac-spool-color-ring-cont {
        position: relative;
        width: 100%;
        box-sizing: border-box;
      }

      .ac-spool-color-ring-cont:before {
        content: "";
        display: block;
        padding-top: 100%;
      }

      .ac-spool-color-ring-inner {
        position: absolute;
        top: 0px;
        left: 0px;
        bottom: 0px;
        right: 0px;
        background-color: #aaa;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .ac-spool-color-num {
        font-weight: 900;
        box-sizing: border-box;
        border-radius: 50%;
        background-color: #eee;
        width: 46.5%;
        height: 46.5%;
        color: #222;
        text-align: center;
      }

      .ac-spool-color-num:before {
        content: "";
        display: inline-block;
        height: 100%;
        vertical-align: middle;
        padding-top: 2.5px;
      }

      .ac-spool-material-type {
        height: auto;
        text-align: center;
        font-weight: 900;
      }

      .ac-printercard-mcbmenu ha-control-button {
        font-size: 12px;
        margin: 0px;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        min-width: 48px;
        min-height: 48px;
        width: 100%;
      }

      .ac-printercard-menuright ha-control-button {
        right: 0px;
      }

      .ac-printercard-mcbmenu .ac-switch-label {
        font-size: 12px;
      }

      .ac-printercard-mcbmenu .ac-switch {
        display: flex;
        flex-wrap: wrap;
        text-align: center;
        margin: 0px;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
        box-sizing: border-box;
        padding: 4px 4px;
        justify-content: center;
        background-color: #8686862e;
        border-radius: 8px;
      }

      .ac-printercard-mcbmenu .ac-switch:hover {
        background-color: #86868669;
      }
    `;
    }
  };
  a([ft()], jn.prototype, "hass", void 0), a([ft()], jn.prototype, "language", void 0), a([ft({
    attribute: "printer-entities"
  })], jn.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], jn.prototype, "printerEntityIdPart", void 0), a([ft()], jn.prototype, "box_id", void 0), a([yt()], jn.prototype, "_runoutRefillId", void 0), a([yt()], jn.prototype, "_spoolsEntityId", void 0), a([yt()], jn.prototype, "spoolList", void 0), a([yt()], jn.prototype, "selectedIndex", void 0), a([yt()], jn.prototype, "selectedMaterialType", void 0), a([yt()], jn.prototype, "selectedColor", void 0), a([yt()], jn.prototype, "_runoutRefillState", void 0), a([yt()], jn.prototype, "_buttonRefill", void 0), a([yt()], jn.prototype, "_buttonDry", void 0), a([yt()], jn.prototype, "_changingRunout", void 0), jn = a([$t("anycubic-printercard-multicolorbox_view")], jn);
  /**
       * @license
       * Copyright 2020 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const {
      I: Un
    } = ut,
    Vn = () => document.createComment(""),
    Rn = (t, e, i) => {
      const r = t._$AA.parentNode,
        a = void 0 === e ? t._$AB : e._$AA;
      if (void 0 === i) {
        const e = r.insertBefore(Vn(), a),
          n = r.insertBefore(Vn(), a);
        i = new Un(e, n, t, t.options);
      } else {
        const e = i._$AB.nextSibling,
          n = i._$AM,
          s = n !== t;
        if (s) {
          let e;
          i._$AQ?.(t), i._$AM = t, void 0 !== i._$AP && (e = t._$AU) !== n._$AU && i._$AP(e);
        }
        if (e !== a || s) {
          let t = i._$AA;
          for (; t !== e;) {
            const e = t.nextSibling;
            r.insertBefore(t, a), t = e;
          }
        }
      }
      return i;
    },
    Gn = (t, e, i = t) => (t._$AI(e, i), t),
    Zn = {},
    Kn = t => {
      t._$AP?.(!1, !0);
      let e = t._$AA;
      const i = t._$AB.nextSibling;
      for (; e !== i;) {
        const t = e.nextSibling;
        e.remove(), e = t;
      }
    },
    Yn = (t, e, i) => {
      const r = new Map();
      for (let a = e; a <= i; a++) r.set(t[a], a);
      return r;
    },
    qn = Yi(class extends qi {
      constructor(t) {
        if (super(t), t.type !== Ki) throw Error("repeat() can only be used in text expressions");
      }
      dt(t, e, i) {
        let r;
        void 0 === i ? i = e : void 0 !== e && (r = e);
        const a = [],
          n = [];
        let s = 0;
        for (const e of t) a[s] = r ? r(e, s) : s, n[s] = i(e, s), s++;
        return {
          values: n,
          keys: a
        };
      }
      render(t, e, i) {
        return this.dt(t, e, i).values;
      }
      update(t, [e, i, r]) {
        const a = (t => t._$AH)(t),
          {
            values: n,
            keys: s
          } = this.dt(e, i, r);
        if (!Array.isArray(a)) return this.ut = s, n;
        const o = this.ut ??= [],
          l = [];
        let c,
          d,
          h = 0,
          p = a.length - 1,
          u = 0,
          g = n.length - 1;
        for (; h <= p && u <= g;) if (null === a[h]) h++;else if (null === a[p]) p--;else if (o[h] === s[u]) l[u] = Gn(a[h], n[u]), h++, u++;else if (o[p] === s[g]) l[g] = Gn(a[p], n[g]), p--, g--;else if (o[h] === s[g]) l[g] = Gn(a[h], n[g]), Rn(t, l[g + 1], a[h]), h++, g--;else if (o[p] === s[u]) l[u] = Gn(a[p], n[u]), Rn(t, a[h], a[p]), p--, u++;else if (void 0 === c && (c = Yn(s, u, g), d = Yn(o, h, p)), c.has(o[h])) {
          if (c.has(o[p])) {
            const e = d.get(s[u]),
              i = void 0 !== e ? a[e] : null;
            if (null === i) {
              const e = Rn(t, a[h]);
              Gn(e, n[u]), l[u] = e;
            } else l[u] = Gn(i, n[u]), Rn(t, a[h], i), a[e] = null;
            u++;
          } else Kn(a[p]), p--;
        } else Kn(a[h]), h++;
        for (; u <= g;) {
          const e = Rn(t, l[g + 1]);
          Gn(e, n[u]), l[u++] = e;
        }
        for (; h <= p;) {
          const t = a[h++];
          null !== t && Kn(t);
        }
        return this.ut = s, ((t, e = Zn) => {
          t._$AH = e;
        })(t, l), Q;
      }
    });
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  let Wn = class extends bt {
    render() {
      const t = {
        width: String(this.progress) + "%"
      };
      return W`
      <div class="ac-stat-line">
        <p class="ac-stat-heading">${this.name}</p>
        <div class="ac-stat-value">
          <div class="ac-progress-bar">
            <div class="ac-stat-text">${this.value}</div>
            <div
              class="ac-progress-line"
              style=${Ji(t)}
            ></div>
          </div>
        </div>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stat-line {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0;
      }

      .ac-stat-value {
        margin: 0;
        display: inline-block;
        max-width: calc(100% - 120px);
        width: 100%;
        position: relative;
      }

      .ac-stat-text {
        margin: 0;
        font-size: 16px;
        display: block;
        position: relative;
        top: 3px;
        left: 0px;
        z-index: 1;
        text-align: center;
      }

      .ac-stat-heading {
        margin: 0;
        font-size: 16px;
        display: block;
        font-weight: bold;
      }

      .ac-progress-bar {
        display: block;
        width: 100%;
        height: 30px;
        background-color: #8b8b8b6e;
        position: relative;
      }

      .ac-progress-line {
        position: absolute;
        top: 0px;
        left: 0px;
        display: block;
        height: 100%;
        background-color: #ee8f36e6;
        border-right: 2px solid #ffd151e6;
        box-shadow: 4px 0px 6px 0px rgb(255 245 126 / 25%);
      }
    `;
    }
  };
  a([ft({
    type: String
  })], Wn.prototype, "name", void 0), a([ft({
    type: Number
  })], Wn.prototype, "value", void 0), a([ft({
    type: Number
  })], Wn.prototype, "progress", void 0), Wn = a([$t("anycubic-printercard-progress-line")], Wn);
  let Xn = class extends bt {
    constructor() {
      super(...arguments), this.unit = "";
    }
    render() {
      return W`
      <div class="ac-stat-line">
        <p class="ac-stat-text ac-stat-heading">${this.name}</p>
        <p class="ac-stat-text">${this.value}${this.unit}</p>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stat-line {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0;
      }

      .ac-stat-text {
        margin: 0;
        font-size: 16px;
        display: inline-block;
        max-width: calc(100% - 120px);
        text-align: right;
        word-wrap: break-word;
      }

      .ac-stat-heading {
        font-weight: bold;
        max-width: unset;
        overflow: unset;
      }
    `;
    }
  };
  a([ft({
    type: String
  })], Xn.prototype, "name", void 0), a([ft({
    type: String
  })], Xn.prototype, "value", void 0), a([ft({
    type: String
  })], Xn.prototype, "unit", void 0), Xn = a([$t("anycubic-printercard-stat-line")], Xn);
  let Qn = class extends bt {
    render() {
      return W`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${xi(this.temperatureEntity, this.temperatureUnit, this.round)}
    ></anycubic-printercard-stat-line>`;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  a([ft({
    type: String
  })], Qn.prototype, "name", void 0), a([ft({
    attribute: "temperature-entity"
  })], Qn.prototype, "temperatureEntity", void 0), a([ft({
    type: Boolean
  })], Qn.prototype, "round", void 0), a([ft({
    attribute: "temperature-unit",
    type: String
  })], Qn.prototype, "temperatureUnit", void 0), Qn = a([$t("anycubic-printercard-stat-temperature")], Qn);
  let Jn = class extends bt {
    constructor() {
      super(...arguments), this.running = !1, this.currentTime = 0, this.lastIntervalId = -1;
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("timeEntity") && (-1 !== this.lastIntervalId && clearInterval(this.lastIntervalId), this.currentTime = function (t, e = !1) {
        let i;
        if (t.state) {
          if (t.state.includes(", ")) {
            const [e, r] = t.state.split(", "),
              [a, n, s] = r.split(":"),
              o = e.match(/\d+/);
            i = 60 * +(o ? o[0] : 0) * 60 * 24 + 60 * +a * 60 + 60 * +n + +s;
          } else if (t.state.includes(":")) {
            const [e, r, a] = t.state.split(":");
            i = 60 * +e * 60 + 60 * +r + +a;
          } else i = e ? +t.state : 60 * +t.state;
        } else i = 0;
        return i;
      }(this.timeEntity), this.lastIntervalId = setInterval(() => {
        this._incTime();
      }, 1e3));
    }
    connectedCallback() {
      super.connectedCallback(), -1 === this.lastIntervalId && (this.lastIntervalId = setInterval(() => {
        this._incTime();
      }, 1e3));
    }
    disconnectedCallback() {
      super.disconnectedCallback(), -1 !== this.lastIntervalId && (clearInterval(this.lastIntervalId), this.lastIntervalId = -1);
    }
    render() {
      return W`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${yi(this.currentTime, this.timeType, this.round, this.use_24hr)}
    ></anycubic-printercard-stat-line>`;
    }
    _incTime() {
      if (this.running && (0 === this.currentTime || this.currentTime && !isNaN(this.currentTime))) {
        const t = Number(this.currentTime) + this.direction;
        this.currentTime = t < 0 ? 0 : t;
      }
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  a([ft({
    attribute: "time-entity"
  })], Jn.prototype, "timeEntity", void 0), a([ft({
    attribute: "time-type"
  })], Jn.prototype, "timeType", void 0), a([ft({
    type: String
  })], Jn.prototype, "name", void 0), a([ft({
    type: Number
  })], Jn.prototype, "direction", void 0), a([ft({
    type: Boolean
  })], Jn.prototype, "round", void 0), a([ft({
    type: Boolean
  })], Jn.prototype, "use_24hr", void 0), a([ft({
    attribute: "is-seconds",
    type: Boolean
  })], Jn.prototype, "isSeconds", void 0), a([ft({
    type: Boolean
  })], Jn.prototype, "running", void 0), a([yt()], Jn.prototype, "currentTime", void 0), a([yt()], Jn.prototype, "lastIntervalId", void 0), Jn = a([$t("anycubic-printercard-stat-time")], Jn);
  let ts = class extends bt {
    constructor() {
      super(...arguments), this.round = !0, this.temperatureUnit = Ct.C, this.progressPercent = 0, this._jobRunning = !1, this._valDryProgress = 0;
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        const t = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state", "unknown").state.toLowerCase();
        this._jobRunning = mi(t) && "paused" !== t, this._entETA = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entElapsed = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_elapsed"), this._entRemaining = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entBedCurrent = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "hotbed_temperature"), this._entHotendCurrent = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "nozzle_temperature"), this._entBedTarget = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature"), this._entHotendTarget = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature"), this._valStatus = Qe("unavailable" === t || "unknown" === t ? gi(this.hass, this.printerEntities, this.printerEntityIdPart, "current_status", "unknown").state : t), this._valOnline = bi(this.hass, this.printerEntities, this.printerEntityIdPart, "printer_online", "Online", "Offline", "unknown"), this._valAvailability = Qe(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "current_status").state), this._valJobName = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_name").state, this._valCurrentLayer = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_current_layer").state;
        const i = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            print_speed_mode_code: -1
          }),
          r = Si(i),
          a = null !== (e = i.attributes.print_speed_mode_code) && void 0 !== e ? e : 0;
        this._valSpeedMode = a >= 0 && a in r ? r[a] : "Unknown", this._valFanSpeed = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed", 0).state, this._valDryStatus = bi(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_active", "Drying", "Not Drying", "unknown");
        const n = Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_total_duration", 0).state),
          s = Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_remaining_time", 0).state);
        this._valDryRemain = isNaN(s) ? "" : `${s} Mins`, this._valDryProgress = !isNaN(n) && n > 0 && !isNaN(s) ? Math.min(100, Math.max(0, 100 * (1 - s / n))) : 0, this._valOnTime = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_on_time", 0).state, this._valOffTime = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_off_time", 0).state, this._valBottomTime = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_time", 0).state, this._valModelHeight = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_model_height", 0).state, this._valBottomLayers = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_layers", 0).state, this._valZUpHeight = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_height", 0).state, this._valZUpSpeed = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_speed", 0).state, this._valZDownSpeed = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_down_speed", 0).state;
      }
      (t.has("language") || t.has("monitoredStats")) && (this._statTranslations = this.monitoredStats.reduce((t, e) => (t[e] = ln(`card.monitored_stats.${e}`, this.language), t), {}));
    }
    render() {
      return W`
      <div class="ac-stats-box ac-stats-section">
        ${this.showPercent ? W`
              <div class="ac-stats-box ac-stats-part-percent">
                <p class="ac-stats-part-percent-text">
                  ${this.round ? Math.round(this.progressPercent) : this.progressPercent}%
                </p>
              </div>
            ` : null}
        <div class="ac-stats-box ac-stats-section">${this._renderStats()}</div>
      </div>
    `;
    }
    _renderStats() {
      return qn(this.monitoredStats, t => t, (t, e) => {
        switch (t) {
          case Tt.Status:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ETA:
            return W`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entETA}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${0}
                .running=${this._jobRunning}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
              ></anycubic-printercard-stat-time>
            `;
          case Tt.Elapsed:
            return W`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entElapsed}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${1}
                .running=${this._jobRunning}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
              ></anycubic-printercard-stat-time>
            `;
          case Tt.Remaining:
            return W`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entRemaining}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${-1}
                .running=${this._jobRunning}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
              ></anycubic-printercard-stat-time>
            `;
          case Tt.BedCurrent:
            return W`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Tt.HotendCurrent:
            return W`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Tt.BedTarget:
            return W`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Tt.HotendTarget:
            return W`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Tt.PrinterOnline:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnline}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.Availability:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valAvailability}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ProjectName:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valJobName}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.CurrentLayer:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valCurrentLayer}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.SpeedMode:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valSpeedMode}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.FanSpeed:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valFanSpeed}
                .unit=${"%"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.DryingStatus:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.DryingTime:
            return W`
              <anycubic-printercard-progress-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryRemain}
                .progress=${this._valDryProgress}
              ></anycubic-printercard-progress-line>
            `;
          case Tt.OnTime:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.OffTime:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOffTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.BottomTime:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ModelHeight:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valModelHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.BottomLayers:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomLayers}
                .unit=${"layers"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ZUpHeight:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ZUpSpeed:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpSpeed}
              ></anycubic-printercard-stat-line>
            `;
          case Tt.ZDownSpeed:
            return W`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZDownSpeed}
              ></anycubic-printercard-stat-line>
            `;
          default:
            return W`
              <anycubic-printercard-stat-line
                .name=${"Unknown"}
                .value=${"<unknown>"}
              ></anycubic-printercard-stat-line>
            `;
        }
      });
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stats-box {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
      }

      .ac-stats-section {
        flex-direction: column;
        justify-content: center;
      }

      .ac-stats-part-percent {
        justify-content: center;
        margin-bottom: 20px;
      }
      .ac-stats-part-percent-text {
        margin: 0px;
        font-size: 42px;
        font-weight: bold;
        height: 44px;
        line-height: 44px;
      }
    `;
    }
  };
  a([ft()], ts.prototype, "hass", void 0), a([ft()], ts.prototype, "language", void 0), a([ft({
    attribute: "monitored-stats"
  })], ts.prototype, "monitoredStats", void 0), a([ft({
    attribute: "show-percent",
    type: Boolean
  })], ts.prototype, "showPercent", void 0), a([ft({
    type: Boolean
  })], ts.prototype, "round", void 0), a([ft({
    type: Boolean
  })], ts.prototype, "use_24hr", void 0), a([ft({
    attribute: "temperature-unit",
    type: String
  })], ts.prototype, "temperatureUnit", void 0), a([ft({
    attribute: "printer-entities"
  })], ts.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], ts.prototype, "printerEntityIdPart", void 0), a([ft({
    attribute: "progress-percent"
  })], ts.prototype, "progressPercent", void 0), a([yt()], ts.prototype, "_statTranslations", void 0), a([yt()], ts.prototype, "_jobRunning", void 0), a([yt()], ts.prototype, "_entETA", void 0), a([yt()], ts.prototype, "_entElapsed", void 0), a([yt()], ts.prototype, "_entRemaining", void 0), a([yt()], ts.prototype, "_entBedCurrent", void 0), a([yt()], ts.prototype, "_entHotendCurrent", void 0), a([yt()], ts.prototype, "_entBedTarget", void 0), a([yt()], ts.prototype, "_entHotendTarget", void 0), a([yt()], ts.prototype, "_valStatus", void 0), a([yt()], ts.prototype, "_valOnline", void 0), a([yt()], ts.prototype, "_valAvailability", void 0), a([yt()], ts.prototype, "_valJobName", void 0), a([yt()], ts.prototype, "_valCurrentLayer", void 0), a([yt()], ts.prototype, "_valSpeedMode", void 0), a([yt()], ts.prototype, "_valFanSpeed", void 0), a([yt()], ts.prototype, "_valDryStatus", void 0), a([yt()], ts.prototype, "_valDryRemain", void 0), a([yt()], ts.prototype, "_valDryProgress", void 0), a([yt()], ts.prototype, "_valOnTime", void 0), a([yt()], ts.prototype, "_valOffTime", void 0), a([yt()], ts.prototype, "_valBottomTime", void 0), a([yt()], ts.prototype, "_valModelHeight", void 0), a([yt()], ts.prototype, "_valBottomLayers", void 0), a([yt()], ts.prototype, "_valZUpHeight", void 0), a([yt()], ts.prototype, "_valZUpSpeed", void 0), a([yt()], ts.prototype, "_valZDownSpeed", void 0), ts = a([$t("anycubic-printercard-stats-component")], ts);
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const es = (t, e) => {
      const i = t._$AN;
      if (void 0 === i) return !1;
      for (const t of i) t._$AO?.(e, !1), es(t, e);
      return !0;
    },
    is = t => {
      let e, i;
      do {
        if (void 0 === (e = t._$AM)) break;
        i = e._$AN, i.delete(t), t = e;
      } while (0 === i?.size);
    },
    rs = t => {
      for (let e; e = t._$AM; t = e) {
        let i = e._$AN;
        if (void 0 === i) e._$AN = i = new Set();else if (i.has(t)) break;
        i.add(t), ss(e);
      }
    };
  function as(t) {
    void 0 !== this._$AN ? (is(this), this._$AM = t, rs(this)) : this._$AM = t;
  }
  function ns(t, e = !1, i = 0) {
    const r = this._$AH,
      a = this._$AN;
    if (void 0 !== a && 0 !== a.size) if (e) {
      if (Array.isArray(r)) for (let t = i; t < r.length; t++) es(r[t], !1), is(r[t]);else null != r && (es(r, !1), is(r));
    } else es(this, t);
  }
  const ss = t => {
    t.type == Ki && (t._$AP ??= ns, t._$AQ ??= as);
  };
  class os extends qi {
    constructor() {
      super(...arguments), this._$AN = void 0;
    }
    _$AT(t, e, i) {
      super._$AT(t, e, i), rs(this), this.isConnected = t._$AU;
    }
    _$AO(t, e = !0) {
      t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), e && (es(this, t), is(this));
    }
    setValue(t) {
      if ((t => void 0 === t.strings)(this._$Ct)) this._$Ct._$AI(t, this);else {
        const e = [...this._$Ct._$AH];
        e[this._$Ci] = t, this._$Ct._$AI(e, this, 0);
      }
    }
    disconnected() {}
    reconnected() {}
  }
  const ls = new WeakMap();
  let cs = 0;
  const ds = new Map(),
    hs = new WeakSet(),
    ps = () => new Promise(t => requestAnimationFrame(t)),
    us = (t, e) => {
      const i = t - e;
      return 0 === i ? void 0 : i;
    },
    gs = (t, e) => {
      const i = t / e;
      return 1 === i ? void 0 : i;
    },
    bs = {
      left: (t, e) => {
        const i = us(t, e);
        return {
          value: i,
          transform: null == i || isNaN(i) ? void 0 : `translateX(${i}px)`
        };
      },
      top: (t, e) => {
        const i = us(t, e);
        return {
          value: i,
          transform: null == i || isNaN(i) ? void 0 : `translateY(${i}px)`
        };
      },
      width: (t, e) => {
        let i;
        0 === e && (e = 1, i = {
          width: "1px"
        });
        const r = gs(t, e);
        return {
          value: r,
          overrideFrom: i,
          transform: null == r || isNaN(r) ? void 0 : `scaleX(${r})`
        };
      },
      height: (t, e) => {
        let i;
        0 === e && (e = 1, i = {
          height: "1px"
        });
        const r = gs(t, e);
        return {
          value: r,
          overrideFrom: i,
          transform: null == r || isNaN(r) ? void 0 : `scaleY(${r})`
        };
      }
    },
    ms = {
      duration: 333,
      easing: "ease-in-out"
    },
    _s = ["left", "top", "width", "height", "opacity", "color", "background"],
    vs = new WeakMap();
  const fs = Yi(class extends os {
      constructor(t) {
        if (super(t), this.t = !1, this.i = null, this.o = null, this.h = !0, this.shouldLog = !1, t.type === Ki) throw Error("The `animate` directive must be used in attribute position.");
        this.createFinished();
      }
      createFinished() {
        this.resolveFinished?.(), this.finished = new Promise(t => {
          this.l = t;
        });
      }
      async resolveFinished() {
        this.l?.(), this.l = void 0;
      }
      render(t) {
        return J;
      }
      getController() {
        return ls.get(this.u);
      }
      isDisabled() {
        return this.options.disabled || this.getController()?.disabled;
      }
      update(t, [e]) {
        const i = void 0 === this.u;
        return i && (this.u = t.options?.host, this.u.addController(this), this.u.updateComplete.then(t => this.t = !0), this.element = t.element, vs.set(this.element, this)), this.optionsOrCallback = e, (i || "function" != typeof e) && this.p(e), this.render(e);
      }
      p(t) {
        t = t ?? {};
        const e = this.getController();
        void 0 !== e && ((t = {
          ...e.defaultOptions,
          ...t
        }).keyframeOptions = {
          ...e.defaultOptions.keyframeOptions,
          ...t.keyframeOptions
        }), t.properties ??= _s, this.options = t;
      }
      m() {
        const t = {},
          e = this.element.getBoundingClientRect(),
          i = getComputedStyle(this.element);
        return this.options.properties.forEach(r => {
          const a = e[r] ?? (bs[r] ? void 0 : i[r]),
            n = Number(a);
          t[r] = isNaN(n) ? a + "" : n;
        }), t;
      }
      v() {
        let t,
          e = !0;
        return this.options.guard && (t = this.options.guard(), e = ((t, e) => {
          if (Array.isArray(t)) {
            if (Array.isArray(e) && e.length === t.length && t.every((t, i) => t === e[i])) return !1;
          } else if (e === t) return !1;
          return !0;
        })(t, this._)), this.h = this.t && !this.isDisabled() && !this.isAnimating() && e && this.element.isConnected, this.h && (this._ = Array.isArray(t) ? Array.from(t) : t), this.h;
      }
      hostUpdate() {
        "function" == typeof this.optionsOrCallback && this.p(this.optionsOrCallback()), this.v() && (this.A = this.m(), this.i = this.i ?? this.element.parentNode, this.o = this.element.nextSibling);
      }
      async hostUpdated() {
        if (!this.h || !this.element.isConnected || this.options.skipInitial && !this.isHostRendered) return;
        let t;
        this.prepare(), await ps;
        const e = this.O(),
          i = this.j(this.options.keyframeOptions, e),
          r = this.m();
        if (void 0 !== this.A) {
          const {
            from: i,
            to: a
          } = this.N(this.A, r, e);
          this.log("measured", [this.A, r, i, a]), t = this.calculateKeyframes(i, a);
        } else {
          const i = ds.get(this.options.inId);
          if (i) {
            ds.delete(this.options.inId);
            const {
              from: a,
              to: n
            } = this.N(i, r, e);
            t = this.calculateKeyframes(a, n), t = this.options.in ? [{
              ...this.options.in[0],
              ...t[0]
            }, ...this.options.in.slice(1), t[1]] : t, cs++, t.forEach(t => t.zIndex = cs);
          } else this.options.in && (t = [...this.options.in, {}]);
        }
        this.animate(t, i);
      }
      resetStyles() {
        void 0 !== this.P && (this.element.setAttribute("style", this.P ?? ""), this.P = void 0);
      }
      commitStyles() {
        this.P = this.element.getAttribute("style"), this.webAnimation?.commitStyles(), this.webAnimation?.cancel();
      }
      reconnected() {}
      async disconnected() {
        if (!this.h) return;
        if (void 0 !== this.options.id && ds.set(this.options.id, this.A), void 0 === this.options.out) return;
        if (this.prepare(), await ps(), this.i?.isConnected) {
          const t = this.o && this.o.parentNode === this.i ? this.o : null;
          if (this.i.insertBefore(this.element, t), this.options.stabilizeOut) {
            const t = this.m();
            this.log("stabilizing out");
            const e = this.A.left - t.left,
              i = this.A.top - t.top;
            !("static" === getComputedStyle(this.element).position) || 0 === e && 0 === i || (this.element.style.position = "relative"), 0 !== e && (this.element.style.left = e + "px"), 0 !== i && (this.element.style.top = i + "px");
          }
        }
        const t = this.j(this.options.keyframeOptions);
        await this.animate(this.options.out, t), this.element.remove();
      }
      prepare() {
        this.createFinished();
      }
      start() {
        this.options.onStart?.(this);
      }
      didFinish(t) {
        t && this.options.onComplete?.(this), this.A = void 0, this.animatingProperties = void 0, this.frames = void 0, this.resolveFinished();
      }
      O() {
        const t = [];
        for (let e = this.element.parentNode; e; e = e?.parentNode) {
          const i = vs.get(e);
          i && !i.isDisabled() && i && t.push(i);
        }
        return t;
      }
      get isHostRendered() {
        const t = hs.has(this.u);
        return t || this.u.updateComplete.then(() => {
          hs.add(this.u);
        }), t;
      }
      j(t, e = this.O()) {
        const i = {
          ...ms
        };
        return e.forEach(t => Object.assign(i, t.options.keyframeOptions)), Object.assign(i, t), i;
      }
      N(t, e, i) {
        t = {
          ...t
        }, e = {
          ...e
        };
        const r = i.map(t => t.animatingProperties).filter(t => void 0 !== t);
        let a = 1,
          n = 1;
        return r.length > 0 && (r.forEach(t => {
          t.width && (a /= t.width), t.height && (n /= t.height);
        }), void 0 !== t.left && void 0 !== e.left && (t.left = a * t.left, e.left = a * e.left), void 0 !== t.top && void 0 !== e.top && (t.top = n * t.top, e.top = n * e.top)), {
          from: t,
          to: e
        };
      }
      calculateKeyframes(t, e, i = !1) {
        const r = {},
          a = {};
        let n = !1;
        const s = {};
        for (const i in e) {
          const o = t[i],
            l = e[i];
          if (i in bs) {
            const t = bs[i];
            if (void 0 === o || void 0 === l) continue;
            const e = t(o, l);
            void 0 !== e.transform && (s[i] = e.value, n = !0, r.transform = `${r.transform ?? ""} ${e.transform}`, void 0 !== e.overrideFrom && Object.assign(r, e.overrideFrom));
          } else o !== l && void 0 !== o && void 0 !== l && (n = !0, r[i] = o, a[i] = l);
        }
        return r.transformOrigin = a.transformOrigin = i ? "center center" : "top left", this.animatingProperties = s, n ? [r, a] : void 0;
      }
      async animate(t, e = this.options.keyframeOptions) {
        this.start(), this.frames = t;
        let i = !1;
        if (!this.isAnimating() && !this.isDisabled() && (this.options.onFrames && (this.frames = t = this.options.onFrames(this), this.log("modified frames", t)), void 0 !== t)) {
          this.log("animate", [t, e]), i = !0, this.webAnimation = this.element.animate(t, e);
          const r = this.getController();
          r?.add(this);
          try {
            await this.webAnimation.finished;
          } catch (t) {}
          r?.remove(this);
        }
        return this.didFinish(i), i;
      }
      isAnimating() {
        return "running" === this.webAnimation?.playState || this.webAnimation?.pending;
      }
      log(t, e) {
        this.shouldLog && !this.isDisabled() && console.log(t, this.options.id, e);
      }
    }),
    ys = p`
  :host {
    display: none;
    position: fixed;
    z-index: 10;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgb(0, 0, 0);
    background-color: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(3px);
  }

  .ac-modal-container {
    border-radius: 16px;
    background-color: var(--primary-background-color);
    margin: auto;
    padding: 50px;
    width: 80%;
    min-height: 150px;
    max-width: 600px;
    margin-top: 50px;
    box-shadow: 0px 0px 15px 5px rgba(0, 0, 0, 0.3);
  }

  .ac-modal-card {
    padding: 20px;
  }
  .ac-modal-close {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
  }

  .ac-modal-close:hover,
  .ac-modal-close:focus {
    color: black;
    text-decoration: none;
    cursor: pointer;
  }

  .ac-modal-label {
  }

  @media (max-width: 599px) {
    .ac-modal-container {
      width: 95%;
      padding: 6px;
    }
  }
`;
  let ws = class extends bt {
    constructor() {
      super(...arguments), this._isActive = !1, this._setActive = () => {
        this._isActive = !0;
      }, this._setInactive = () => {
        this._isActive = !1;
      };
    }
    render() {
      const t = {
        filter: this._isActive ? "brightness(80%)" : "brightness(100%)"
      };
      return W`
      <button
        class="ac-ui-seld-select"
        style=${Ji(t)}
        @mouseenter=${this._setActive}
        @mousedown=${this._setActive}
        @mouseup=${this._setInactive}
        @mouseleave=${this._setInactive}
      >
        ${this.item}
      </button>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-ui-seld-select {
        width: 100%;
        border: none;
        outline: none;
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        padding: 0 16px;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
        line-height: 48px;
        text-align: left;
        cursor: pointer;
        color: var(--primary-text-color);
      }
    `;
    }
  };
  a([ft()], ws.prototype, "item", void 0), a([yt()], ws.prototype, "_isActive", void 0), ws = a([$t("anycubic-ui-select-dropdown-item")], ws);
  let xs = class extends bt {
    constructor() {
      super(...arguments), this._active = !1, this._hidden = !1, this._showOptions = () => {
        this._hidden = !1;
      }, this._hideOptions = () => {
        this._hidden = !0;
      }, this._setActive = () => {
        this._active = !0;
      }, this._setInactive = () => {
        this._active = !1;
      }, this._selectItem = t => {
        if (!this.availableOptions) return;
        const e = t.currentTarget.item_key;
        this._selectedItem = this.availableOptions[e], qe(this, "ac-select-dropdown", {
          key: e,
          value: this.availableOptions[e]
        }), this._hidden = !0;
      };
    }
    async firstUpdated() {
      this._selectedItem = this.initialItem, this._hidden = !0, this._active = !1, this.requestUpdate();
    }
    render() {
      const t = {
          backgroundColor: this._active ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.15)"
        },
        e = {
          opacity: this._hidden ? 0 : 1,
          transform: this._hidden ? "scaleY(0.0)" : "scaleY(1.0)"
        };
      return this.availableOptions ? W`
          <button
            class="ac-ui-select-button"
            style=${Ji(t)}
            @click=${this._showOptions}
            @mouseenter=${this._setActive}
            @mouseleave=${this._setInactive}
          >
            ${this._selectedItem ? this._selectedItem : this.placeholder}
            <ha-svg-icon .path=${Ti}></ha-svg-icon>
          </button>
          <div class="ac-ui-select-options" style=${Ji(e)}>
            ${this._renderOptions()}
          </div>
        ` : J;
    }
    _renderOptions() {
      return Fn(Object.keys(this.availableOptions), (t, e) => W`
          <anycubic-ui-select-dropdown-item
            .item=${this.availableOptions[t]}
            .item_key=${t}
            @click=${this._selectItem}
          ></anycubic-ui-select-dropdown-item>
        `);
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
        position: relative;
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        border-radius: 8px;
      }

      .ac-ui-select-button {
        width: 100%;
        border: none;
        outline: none;
        padding: 0 16px;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
        line-height: 48px;
        border-radius: 8px;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        background-color: rgba(0, 0, 0, 0.05);
        align-items: center;
        color: var(--primary-text-color);
      }

      .ac-ui-select-options {
        width: 100%;
        position: absolute;
        top: 0px;
        left: 0px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        border-radius: 8px;
        overflow: hidden;
        box-shadow:
          0px 10px 20px rgba(0, 0, 0, 0.19),
          0px 6px 6px rgba(0, 0, 0, 0.23);
        z-index: 11;
        opacity: 0;
        transform: scaleY(0);
        transform-origin: top center;
      }
    `;
    }
  };
  a([ft({
    attribute: "available-options"
  })], xs.prototype, "availableOptions", void 0), a([ft()], xs.prototype, "placeholder", void 0), a([ft({
    attribute: "initial-item"
  })], xs.prototype, "initialItem", void 0), a([yt()], xs.prototype, "_selectedItem", void 0), a([yt()], xs.prototype, "_active", void 0), a([yt()], xs.prototype, "_hidden", void 0), xs = a([$t("anycubic-ui-select-dropdown")], xs);
  const $s = {
      keyframeOptions: {
        duration: 250,
        direction: "alternate",
        easing: "ease-in-out"
      },
      properties: ["height", "opacity", "scale"]
    },
    Es = "drying_preset_1",
    Cs = "drying_preset_2",
    Ss = "drying_preset_3",
    ks = "drying_preset_4",
    As = "drying_stop",
    Ps = "secondary_",
    Ts = Ps + Es,
    Ms = Ps + Cs,
    Hs = Ps + Ss,
    Is = Ps + ks,
    Ls = Ps + As;
  let Fs = class extends bt {
    constructor() {
      super(...arguments), this.box_id = 0, this._dryingPresetId1 = Es, this._dryingPresetId2 = Cs, this._dryingPresetId3 = Ss, this._dryingPresetId4 = ks, this._dryingStopId = As, this._hasDryingPreset1 = !1, this._hasDryingPreset2 = !1, this._hasDryingPreset3 = !1, this._hasDryingPreset4 = !1, this._hasDryingStop = !1, this._dryingPresetTemp1 = "", this._dryingPresetDur1 = "", this._dryingPresetTemp2 = "", this._dryingPresetDur2 = "", this._dryingPresetTemp3 = "", this._dryingPresetDur3 = "", this._dryingPresetTemp4 = "", this._dryingPresetDur4 = "", this._isOpen = !1, this._handleDryingPreset1 = () => {
        this._pressHassButton(this._dryingPresetId1), this._closeModal();
      }, this._handleDryingPreset2 = () => {
        this._pressHassButton(this._dryingPresetId2), this._closeModal();
      }, this._handleDryingPreset3 = () => {
        this._pressHassButton(this._dryingPresetId3), this._closeModal();
      }, this._handleDryingPreset4 = () => {
        this._pressHassButton(this._dryingPresetId4), this._closeModal();
      }, this._handleDryingStop = () => {
        this._pressHassButton(this._dryingStopId), this._closeModal();
      }, this._handleModalEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.modalOpen && (this._isOpen = !0, this.box_id = Number(e.detail.box_id));
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this.box_id = 0;
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("click", t => {
        this._closeModal(t);
      });
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-mcbdry-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-mcbdry-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("language") && (this._heading = ln("card.drying_settings.heading", this.language), this._buttonTextPreset = ln("card.drying_settings.button_preset", this.language), this._buttonTextMinutes = ln("card.drying_settings.button_minutes", this.language), this._buttonStopDrying = ln("card.drying_settings.button_stop_drying", this.language)), t.has("box_id") && (1 === this.box_id ? (this._dryingPresetId1 = Ts, this._dryingPresetId2 = Ms, this._dryingPresetId3 = Hs, this._dryingPresetId4 = Is, this._dryingStopId = Ls) : (this._dryingPresetId1 = Es, this._dryingPresetId2 = Cs, this._dryingPresetId3 = Ss, this._dryingPresetId4 = ks, this._dryingStopId = As)), t.has("hass") || t.has("selectedPrinterDevice") || t.has("box_id")) {
        const t = hi(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId1);
        this._hasDryingPreset1 = pi(t), this._dryingPresetTemp1 = String(t.attributes.temperature), this._dryingPresetDur1 = String(t.attributes.duration);
        const e = hi(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId2);
        this._hasDryingPreset2 = pi(e), this._dryingPresetTemp2 = String(e.attributes.temperature), this._dryingPresetDur2 = String(e.attributes.duration);
        const i = hi(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId3);
        this._hasDryingPreset3 = pi(i), this._dryingPresetTemp3 = String(i.attributes.temperature), this._dryingPresetDur3 = String(i.attributes.duration);
        const r = hi(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId4);
        this._hasDryingPreset4 = pi(r), this._dryingPresetTemp4 = String(r.attributes.temperature), this._dryingPresetDur4 = String(r.attributes.duration);
        const a = hi(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingStopId);
        this._hasDryingStop = pi(a);
      }
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return W`
      <div
        class="ac-modal-container"
        style=${Ji({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${fs(Object.assign({}, $s))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this._renderCard()}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return W`
      <div>
        <div class="ac-drying-header">${this._heading}</div>
        <div class="ac-drying-buttonscont">
          ${this._hasDryingPreset1 ? W`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset1}>
                    ${this._buttonTextPreset} 1<br />
                    ${this._dryingPresetDur1} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp1}°C
                  </ha-control-button>
                </div>
              ` : J}
          ${this._hasDryingPreset2 ? W`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset2}>
                    ${this._buttonTextPreset} 2<br />
                    ${this._dryingPresetDur2} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp2}°C
                  </ha-control-button>
                </div>
              ` : J}
          ${this._hasDryingPreset3 ? W`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset3}>
                    ${this._buttonTextPreset} 3<br />
                    ${this._dryingPresetDur3} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp3}°C
                  </ha-control-button>
                </div>
              ` : J}
          ${this._hasDryingPreset4 ? W`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset4}>
                    ${this._buttonTextPreset} 4<br />
                    ${this._dryingPresetDur4} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp4}°C
                  </ha-control-button>
                </div>
              ` : J}
          ${this._hasDryingStop ? W`
                <div class="ac-flex-break"></div>
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingStop}>
                    ${this._buttonStopDrying}
                  </ha-control-button>
                </div>
              ` : J}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      var e;
      const i = null === (e = ci(this.printerEntities, this.printerEntityIdPart, "button", t)) || void 0 === e ? void 0 : e.entity_id;
      i && this.hass.callService("button", "press", {
        entity_id: i
      }).then().catch(t => {});
    }
    static get styles() {
      return p`
      ${ys}

      .ac-drying-header {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
      }

      ha-control-button {
        min-width: 150px;
        font-size: 14px;
        min-height: 55px;
        width: 100%;
        box-sizing: border-box;
      }

      .ac-flex-break {
        flex-basis: 100%;
        height: 0;
      }

      .ac-drying-buttonscont {
        display: flex;
        flex-wrap: wrap;
        margin-top: 30px;
        align-items: center;
        justify-content: center;
      }

      .ac-drying-buttoncont {
        width: 50%;
        margin: 0;
        position: relative;
        box-sizing: border-box;
        padding: 10px;
      }
    `;
    }
  };
  a([ft()], Fs.prototype, "hass", void 0), a([ft()], Fs.prototype, "language", void 0), a([ft({
    attribute: "selected-printer-device"
  })], Fs.prototype, "selectedPrinterDevice", void 0), a([ft({
    attribute: "printer-entities"
  })], Fs.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], Fs.prototype, "printerEntityIdPart", void 0), a([yt()], Fs.prototype, "box_id", void 0), a([yt()], Fs.prototype, "_dryingPresetId1", void 0), a([yt()], Fs.prototype, "_dryingPresetId2", void 0), a([yt()], Fs.prototype, "_dryingPresetId3", void 0), a([yt()], Fs.prototype, "_dryingPresetId4", void 0), a([yt()], Fs.prototype, "_dryingStopId", void 0), a([yt()], Fs.prototype, "_hasDryingPreset1", void 0), a([yt()], Fs.prototype, "_hasDryingPreset2", void 0), a([yt()], Fs.prototype, "_hasDryingPreset3", void 0), a([yt()], Fs.prototype, "_hasDryingPreset4", void 0), a([yt()], Fs.prototype, "_hasDryingStop", void 0), a([yt()], Fs.prototype, "_dryingPresetTemp1", void 0), a([yt()], Fs.prototype, "_dryingPresetDur1", void 0), a([yt()], Fs.prototype, "_dryingPresetTemp2", void 0), a([yt()], Fs.prototype, "_dryingPresetDur2", void 0), a([yt()], Fs.prototype, "_dryingPresetTemp3", void 0), a([yt()], Fs.prototype, "_dryingPresetDur3", void 0), a([yt()], Fs.prototype, "_dryingPresetTemp4", void 0), a([yt()], Fs.prototype, "_dryingPresetDur4", void 0), a([yt()], Fs.prototype, "_isOpen", void 0), a([yt()], Fs.prototype, "_heading", void 0), a([yt()], Fs.prototype, "_buttonTextPreset", void 0), a([yt()], Fs.prototype, "_buttonTextMinutes", void 0), a([yt()], Fs.prototype, "_buttonStopDrying", void 0), Fs = a([$t("anycubic-printercard-multicolorbox_modal_drying")], Fs);
  const Bs = t => Os(255, Math.round(Number(t))),
    Ds = t => Bs(255 * t),
    zs = t => Os(1, t / 255),
    Os = (t, e) => Math.max(0, Math.min(t, e)),
    Ns = t => void 0 === t ? 1 : ("string" == typeof t && t.indexOf("%") > 0 && (t = Number(t.split("%")[0]) / 100), t = Number(Number(t).toFixed(3)), isNaN(t) ? 1 : Os(1, t)),
    js = {
      aliceblue: "#F0F8FF",
      antiquewhite: "#FAEBD7",
      aqua: "#00FFFF",
      aquamarine: "#7FFFD4",
      azure: "#F0FFFF",
      beige: "#F5F5DC",
      bisque: "#FFE4C4",
      black: "#000000",
      blanchedalmond: "#FFEBCD",
      blue: "#0000FF",
      blueviolet: "#8A2BE2",
      brown: "#A52A2A",
      burlywood: "#DEB887",
      cadetblue: "#5F9EA0",
      chartreuse: "#7FFF00",
      chocolate: "#D2691E",
      coral: "#FF7F50",
      cornflowerblue: "#6495ED",
      cornsilk: "#FFF8DC",
      crimson: "#DC143C",
      cyan: "#00FFFF",
      darkblue: "#00008B",
      darkcyan: "#008B8B",
      darkgoldenrod: "#B8860B",
      darkgray: "#A9A9A9",
      darkgrey: "#A9A9A9",
      darkgreen: "#006400",
      darkkhaki: "#BDB76B",
      darkmagenta: "#8B008B",
      darkolivegreen: "#556B2F",
      darkorange: "#FF8C00",
      darkorchid: "#9932CC",
      darkred: "#8B0000",
      darksalmon: "#E9967A",
      darkseagreen: "#8FBC8F",
      darkslateblue: "#483D8B",
      darkslategray: "#2F4F4F",
      darkslategrey: "#2F4F4F",
      darkturquoise: "#00CED1",
      darkviolet: "#9400D3",
      deeppink: "#FF1493",
      deepskyblue: "#00BFFF",
      dimgray: "#696969",
      dimgrey: "#696969",
      dodgerblue: "#1E90FF",
      firebrick: "#B22222",
      floralwhite: "#FFFAF0",
      forestgreen: "#228B22",
      fuchsia: "#FF00FF",
      gainsboro: "#DCDCDC",
      ghostwhite: "#F8F8FF",
      gold: "#FFD700",
      goldenrod: "#DAA520",
      gray: "#808080",
      grey: "#808080",
      green: "#008000",
      greenyellow: "#ADFF2F",
      honeydew: "#F0FFF0",
      hotpink: "#FF69B4",
      indianred: "#CD5C5C",
      indigo: "#4B0082",
      ivory: "#FFFFF0",
      khaki: "#F0E68C",
      lavender: "#E6E6FA",
      lavenderblush: "#FFF0F5",
      lawngreen: "#7CFC00",
      lemonchiffon: "#FFFACD",
      lightblue: "#ADD8E6",
      lightcoral: "#F08080",
      lightcyan: "#E0FFFF",
      lightgoldenrodyellow: "#FAFAD2",
      lightgray: "#D3D3D3",
      lightgrey: "#D3D3D3",
      lightgreen: "#90EE90",
      lightpink: "#FFB6C1",
      lightsalmon: "#FFA07A",
      lightseagreen: "#20B2AA",
      lightskyblue: "#87CEFA",
      lightslategray: "#778899",
      lightslategrey: "#778899",
      lightsteelblue: "#B0C4DE",
      lightyellow: "#FFFFE0",
      lime: "#00FF00",
      limegreen: "#32CD32",
      linen: "#FAF0E6",
      magenta: "#FF00FF",
      maroon: "#800000",
      mediumaquamarine: "#66CDAA",
      mediumblue: "#0000CD",
      mediumorchid: "#BA55D3",
      mediumpurple: "#9370DB",
      mediumseagreen: "#3CB371",
      mediumslateblue: "#7B68EE",
      mediumspringgreen: "#00FA9A",
      mediumturquoise: "#48D1CC",
      mediumvioletred: "#C71585",
      midnightblue: "#191970",
      mintcream: "#F5FFFA",
      mistyrose: "#FFE4E1",
      moccasin: "#FFE4B5",
      navajowhite: "#FFDEAD",
      navy: "#000080",
      oldlace: "#FDF5E6",
      olive: "#808000",
      olivedrab: "#6B8E23",
      orange: "#FFA500",
      orangered: "#FF4500",
      orchid: "#DA70D6",
      palegoldenrod: "#EEE8AA",
      palegreen: "#98FB98",
      paleturquoise: "#AFEEEE",
      palevioletred: "#DB7093",
      papayawhip: "#FFEFD5",
      peachpuff: "#FFDAB9",
      peru: "#CD853F",
      pink: "#FFC0CB",
      plum: "#DDA0DD",
      powderblue: "#B0E0E6",
      purple: "#800080",
      rebeccapurple: "#663399",
      red: "#FF0000",
      rosybrown: "#BC8F8F",
      royalblue: "#4169E1",
      saddlebrown: "#8B4513",
      salmon: "#FA8072",
      sandybrown: "#F4A460",
      seagreen: "#2E8B57",
      seashell: "#FFF5EE",
      sienna: "#A0522D",
      silver: "#C0C0C0",
      skyblue: "#87CEEB",
      slateblue: "#6A5ACD",
      slategray: "#708090",
      slategrey: "#708090",
      snow: "#FFFAFA",
      springgreen: "#00FF7F",
      steelblue: "#4682B4",
      tan: "#D2B48C",
      teal: "#008080",
      thistle: "#D8BFD8",
      tomato: "#FF6347",
      turquoise: "#40E0D0",
      violet: "#EE82EE",
      wheat: "#F5DEB3",
      white: "#FFFFFF",
      whitesmoke: "#F5F5F5",
      yellow: "#FFFF00",
      yellowgreen: "#9ACD32"
    };
  class Us {
    constructor(t, e, i, r) {
      return Us.isBaseConstructor(t) ? (this.r = Bs(t.r), this.g = Bs(t.g), this.b = Bs(t.b), void 0 !== t.a && (this.a = Ns(t.a)), this) : Us.parse(t, e, i, r);
    }
    static parse(t, e, i, r) {
      if (Us.isBaseConstructor(t)) return new Us(t);
      if (void 0 !== e && void 0 !== i) {
        let a = Bs(t);
        return e = Bs(e), i = Bs(i), void 0 !== r && (r = Ns(r)), new Us({
          r: a,
          g: e,
          b: i,
          a: r
        });
      }
      if (Array.isArray(t)) return Us.fromArray(t);
      if ("string" == typeof t) {
        let i;
        if (void 0 !== e && Number(e) <= 1 && Number(e) >= 0 && (i = Number(e)), t.startsWith("#")) return Us.fromHex(t, i);
        if (js[t.toLowerCase()]) return Us.fromNamed(t, i);
        if (t.startsWith("rgb")) return Us.fromRgbString(t);
        if ("transparent" === t) {
          let t, e, i, r;
          return t = e = i = r = 0, new Us({
            r: t,
            g: e,
            b: i,
            a: r
          });
        }
        return null;
      }
      if ("object" == typeof t) {
        if (void 0 !== t.a && (this.a = Ns(t.a)), void 0 !== t.h) {
          let e = {};
          if (void 0 !== t.v) e = Us.fromHsv(t);else {
            if (void 0 === t.l) return Us.fromArray([0, 0, 0]);
            e = Us.fromHsl(t);
          }
          return e.a = void 0 !== t.a ? Ns(t.a) : void 0, new Us(e);
        }
        return void 0 !== t.c ? Us.fromCMYK(t) : this;
      }
      return Us.fromArray([0, 0, 0]);
    }
    static isBaseConstructor(t) {
      return "object" == typeof t && void 0 !== t.r && void 0 !== t.g && void 0 !== t.b;
    }
    static fromNamed(t, e) {
      return Us.fromHex(js[t.toLowerCase()], e);
    }
    static fromArray(t) {
      t = t.filter(t => "" !== t && isFinite(t));
      const e = {
        r: Bs(t[0]),
        g: Bs(t[1]),
        b: Bs(t[2])
      };
      return void 0 !== t[3] && (e.a = Ns(t[3])), new Us(e);
    }
    static fromHex(t, e) {
      3 !== (t = t.replace("#", "")).length && 4 !== t.length || (t = t.split("").map(t => t + t).join(""));
      let i = t.match(/[A-Za-z0-9]{2}/g).map(t => parseInt(t, 16));
      return 4 === i.length ? i[3] /= 255 : void 0 !== e && (i[3] = e), Us.fromArray(i);
    }
    static fromRgbString(t) {
      if (t.includes(",")) return Us.fromArray(t.split("(")[1].split(")")[0].split(","));
      const e = t.replace("/", " ").split("(")[1].replace(")", "").split(" ").filter(t => "" !== t && isFinite(Number(t)));
      return Us.fromArray(e);
    }
    static fromHsv({
      h: t,
      s: e,
      v: i
    }) {
      e /= 100, i /= 100;
      const r = Math.floor(t / 60 % 6),
        a = t / 60 - r,
        n = i * (1 - e),
        s = i * (1 - a * e),
        o = i * (1 - (1 - a) * e),
        l = [[i, o, n], [s, i, n], [n, i, o], [n, s, i], [o, n, i], [i, n, s]][r].map(t => Math.round(256 * t));
      return new Us({
        r: Bs(l[0]),
        g: Bs(l[1]),
        b: Bs(l[2])
      });
    }
    static fromHsl({
      h: t,
      s: e,
      l: i
    }) {
      e /= 100, i /= 100;
      const r = (1 - Math.abs(2 * i - 1)) * e,
        a = r * (1 - Math.abs(t / 60 % 2 - 1)),
        n = i - r / 2;
      let s = 0,
        o = 0,
        l = 0;
      return 0 <= t && t < 60 ? (s = r, o = a, l = 0) : 60 <= t && t < 120 ? (s = a, o = r, l = 0) : 120 <= t && t < 180 ? (s = 0, o = r, l = a) : 180 <= t && t < 240 ? (s = 0, o = a, l = r) : 240 <= t && t < 300 ? (s = a, o = 0, l = r) : 300 <= t && t < 360 && (s = r, o = 0, l = a), new Us({
        r: Ds(n + s),
        g: Ds(n + o),
        b: Ds(n + l)
      });
    }
    static fromCMYK({
      c: t,
      m: e,
      y: i,
      k: r,
      a
    }) {
      const n = t => Ds(1 - Math.min(1, t / 100 * (1 - r) + r));
      return new Us({
        r: n(t),
        b: n(e),
        g: n(i),
        a
      });
    }
    get alpha() {
      return void 0 === this.a ? 1 : this.a;
    }
    get rgb() {
      return [this.r, this.g, this.b];
    }
    get rgba() {
      return [this.r, this.g, this.b, this.alpha];
    }
    get rgbObj() {
      let {
        r: t,
        g: e,
        b: i
      } = this;
      return {
        r: t,
        g: e,
        b: i,
        a: this.alpha
      };
    }
    get css() {
      return this.rgbString;
    }
    get rgbString() {
      return void 0 === this.a ? `rgb(${this.rgb.join(",")})` : `rgba(${this.rgba.join(",")})`;
    }
    get rgbaString() {
      return `rgba(${this.rgba.join(",")})`;
    }
    get hex() {
      return `#${this.rgb.map(t => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    }
    get hexa() {
      return this.rgbaHex;
    }
    get rgbaHex() {
      let t = this.rgba;
      return t[3] = Ds(t[3]), `#${t.map(t => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    }
    get hsv() {
      const t = zs(this.r),
        e = zs(this.g),
        i = zs(this.b),
        r = Math.min(t, e, i),
        a = Math.max(t, e, i);
      let n;
      const s = a,
        o = a - r;
      n = 0 === o ? 0 : a === t ? (e - i) / o * 60 % 360 : a === e ? (i - t) / o * 60 + 120 : a === i ? (t - e) / o * 60 + 240 : 0, n < 0 && (n += 360);
      const l = 0 === a ? 0 : 1 - r / a;
      return {
        h: Math.round(n),
        s: Math.round(100 * l),
        v: Math.round(100 * s),
        a: this.alpha
      };
    }
    get hsl() {
      const t = zs(this.r),
        e = zs(this.g),
        i = zs(this.b),
        r = Math.max(t, e, i),
        a = Math.min(t, e, i);
      let n, s;
      const o = (r + a) / 2;
      if (r === a) n = s = 0;else {
        const l = r - a;
        switch (s = o > .5 ? l / (2 - r - a) : l / (r + a), r) {
          case t:
            n = (e - i) / l + (e < i ? 6 : 0);
            break;
          case e:
            n = (i - t) / l + 2;
            break;
          case i:
            n = (t - e) / l + 4;
        }
        n /= 6;
      }
      return {
        h: Math.round(360 * n),
        s: Math.round(100 * s),
        l: Math.round(100 * o),
        a: this.alpha
      };
    }
    get cmyk() {
      let t, e, i, r;
      const a = parseFloat(this.r) / 255,
        n = parseFloat(this.g) / 255,
        s = parseFloat(this.b) / 255;
      return r = 1 - Math.max(a, n, s), 1 === r ? t = e = i = 0 : (t = (1 - a - r) / (1 - r), e = (1 - n - r) / (1 - r), i = (1 - s - r) / (1 - r)), t = Math.round(100 * t), e = Math.round(100 * e), i = Math.round(100 * i), r = Math.round(100 * r), this.alpha ? {
        c: t,
        m: e,
        y: i,
        k: r,
        a: this.alpha
      } : {
        c: t,
        m: e,
        y: i,
        k: r
      };
    }
    get hslString() {
      const t = this.hsl;
      return `hsl(${t.h}, ${t.s}%, ${t.l}%)`;
    }
    get hslaString() {
      const t = this.hsl;
      return `hsla(${t.h}, ${t.s}%, ${t.l}%, ${t.a})`;
    }
    get cmykString() {
      const t = this.cmyk;
      return `cmyk(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%)`;
    }
    get cmykaString() {
      const t = this.cmyk;
      return `cmyka(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%, ${t.a})`;
    }
    toString(t = "rgb") {
      let e;
      switch (t) {
        case "rgb":
        default:
          e = this.rgbString;
          break;
        case "hex":
          e = this.hex;
          break;
        case "rgbaHex":
          e = this.hexa;
          break;
        case "hsl":
          e = this.hslString;
          break;
        case "hsla":
          e = this.hslaString;
          break;
        case "cmyk":
          e = this.cmykString;
          break;
        case "cmyka":
          e = this.cmykaString;
      }
      return e;
    }
    mix(t, e = .5) {
      const i = this.rgba;
      i[3] = Ds(i[3]);
      const r = new Us(t).rgba;
      r[3] = Ds(r[3]), e = Ns(e);
      const a = i.map((t, i) => {
        const a = r[i],
          n = a < t,
          s = n ? t - a : a - t,
          o = Math.round(s * e);
        return n ? t - o : o + t;
      });
      return a[3] = zs(a[3]), Us.fromArray(a);
    }
    adjustSatLum(t, e, i) {
      const r = this.hsl;
      let a = r[t],
        n = (i ? a : 100 - a) * e;
      return r[t] = Os(100, i ? a - n : a + n), r.a = this.a, new Us(r);
    }
    lighten(t, e = !1) {
      return this.adjustSatLum("l", t, e);
    }
    darken(t) {
      return this.lighten(t, !0);
    }
    saturate(t, e = !1) {
      return this.adjustSatLum("s", t, e);
    }
    desaturate(t) {
      return this.saturate(t, !0);
    }
    grayscale() {
      return this.desaturate(1);
    }
    rotate(t) {
      return this.hue(t);
    }
    hue(t) {
      const e = this.hsl;
      return e.h = Math.round(e.h + t) % 360, e.a = this.a, new Us(e);
    }
    fadeIn(t, e) {
      let i = this.alpha;
      const {
        r,
        g: a,
        b: n
      } = this;
      let s = (1 - i) * t;
      return i = e ? i - s : i + s, Us({
        r,
        g: a,
        b: n,
        a: i
      });
    }
    fadeOut(t) {
      return this.fadeIn(t, !0);
    }
    negate() {
      let t = this.rgb.map(t => 255 - t);
      return void 0 !== this.a && t.push(this.alpha), Us.fromArray(t);
    }
  }
  const Vs = (t, e, i = "color-update") => {
      const r = i.includes("color") ? {
          color: e
        } : e,
        a = new CustomEvent(i, {
          bubbles: !0,
          composed: !0,
          detail: r
        });
      t.dispatchEvent(a);
    },
    Rs = (t = 3, e) => {
      let i = 0,
        r = 100,
        a = 50,
        n = null,
        s = !1;
      e && (r = e.s, e.hasOwnProperty("v") ? (n = e.v, a = null, s = !0) : a = e.l);
      const o = [];
      let l, c;
      const d = (t, e) => `${t.css} ${(100 * e).toFixed(1)}%`;
      for (; i < 360;) l = Us.parse(s ? {
        h: i,
        s: r,
        v: n
      } : {
        h: i,
        s: r,
        l: a
      }), c = i / 360, o.push(d(l, c)), i += t;
      return i = 359, l = Us.parse(s ? {
        h: i,
        s: r,
        v: n
      } : {
        h: i,
        s: r,
        l: a
      }), c = 1, o.push(d(l, c)), o.join(", ");
    },
    Gs = W`<svg
  stroke="currentColor"
  fill="none"
  stroke-width="0"
  viewBox="0 0 24 24"
>
  <path d="M13 7H7V5H13V7Z" fill="currentColor"></path>
  <path d="M13 11H7V9H13V11Z" fill="currentColor"></path>
  <path d="M7 15H13V13H7V15Z" fill="currentColor"></path>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M3 19V1H17V5H21V23H7V19H3ZM15 17V3H5V17H15ZM17 7V19H9V21H19V7H17Z"
    fill="currentColor"
  ></path>
</svg>`;
  class Zs extends bt {
    static properties = {
      hue: {
        type: Number
      },
      color: {
        type: Object
      },
      gradient: {
        type: String,
        attribute: !1
      },
      sliderStyle: {
        type: String,
        attribute: !1
      },
      sliderBounds: {
        type: Object
      },
      width: {
        type: Number,
        attribute: !1
      }
    };
    static styles = p`
    :host > div {
      display: block;
      width: ${h(this.width)}px;
      height: 15px;
      cursor: pointer;
      position: relative;
    }

    :host .slider {
      position: absolute;
      top: -1px;
      height: 17px;
      width: 8px;
      margin-left: -4px;
      box-shadow:
        0 0 3px #111,
        inset 0 0 2px white;
    }
  `;
    constructor() {
      super(), this.gradient = {
        backgroundImage: `linear-gradient(90deg, ${Rs(24)})`
      }, this.width = 400, this.sliderStyle = {
        display: "none"
      };
    }
    firstUpdated() {
      const t = this.renderRoot.querySelector("lit-movable");
      t.onmovestart = () => {
        Vs(this.renderRoot, {
          sliding: !0
        }, "sliding-hue");
      }, t.onmoveend = () => {
        Vs(this.renderRoot, {
          sliding: !1
        }, "sliding-hue");
      }, t.onmove = ({
        posLeft: t
      }) => this.selectHue({
        offsetX: t
      }), this.sliderStyle = this.sliderCss(this.hue);
    }
    get sliderBounds() {
      const t = this.width / 360,
        e = Number(this.hue) * t;
      return {
        min: 0 - e,
        max: this.width - e,
        posLeft: e
      };
    }
    get sliderCss() {
      return t => {
        this.color.hsx && (t = this.color.hsx.h), void 0 === t && (t = this.color.hsl.h);
        return {
          backgroundColor: Us.parse({
            h: t,
            s: 100,
            l: 50
          }).css
        };
      };
    }
    willUpdate(t) {
      if (t.get("hue") && isFinite(this.hue)) {
        if (this.color?.hsx) return;
        const t = this.hue;
        this.sliderStyle = this.sliderCss(t);
      }
    }
    selectHue(t) {
      const e = 360 / this.width,
        i = t.offsetX,
        r = Math.max(0, Math.min(359, Math.round(i * e))),
        a = this.renderRoot.querySelector("a"),
        n = new CustomEvent("hue-update", {
          bubbles: !0,
          composed: !0,
          detail: {
            h: r
          }
        });
      a.dispatchEvent(n), this.sliderStyle = this.sliderCss(r);
    }
    render() {
      return W` <div
      style=${Ji(this.gradient)}
      class="bar"
      @click="${this.selectHue}"
    >
      <lit-movable
        horizontal="${this.sliderBounds.min}, ${this.sliderBounds.max}"
        posLeft="${this.sliderBounds.posLeft}"
      >
        <a class="slider" style=${Ji(this.sliderCss(this.h))}></a>
      </lit-movable>
    </div>`;
    }
  }
  customElements.get("hue-bar") || customElements.define("hue-bar", Zs);
  const Ks = p`
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: -1;
  background: linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.125) 25%,
      transparent 0,
      transparent 75%,
      rgba(0, 0, 0, 0.125) 0,
      rgba(0, 0, 0, 0.125) 0
    ),
    linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.125) 25%,
      transparent 0,
      transparent 75%,
      rgba(0, 0, 0, 0.125) 0,
      rgba(0, 0, 0, 0.125) 0
    ),
    #fff;
  background-repeat: repeat, repeat;
  background-position:
    0 0,
    6px 6px;
  background-size:
    12px 12px,
    12px 12px;
`,
    Ys = p`
  display: inline-block;
  width: 69px;
  padding: 0.325rem 0.5rem;
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.5;
  color: var(--input-color);
  appearance: none;
  background-color: var(--input-bg);
  background-clip: padding-box;
  border: 1px solid var(--form-border-color);
  border-radius: 3px;
  transition:
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
`,
    qs = p`
  color: var(--input-active-color);
  background-color: var(--input-active-bg);
  border-color: var(--input-active-border-color);
  outline: 0;
  box-shadow: var(--input-active-box-shadow);
`,
    Ws = p`
  :host {
    --font-fam: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue",
      "Noto Sans", "Liberation Sans", Arial, sans-serif, "Apple Color Emoji",
      "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
    --bg-color: rgb(30 41 59);
    --label-color: #ccc;
    --form-border-color: #495057;
    --input-active-border-color: #86b7fe;
    --input-bg: #020617;
    --input-active-bg: #4682b4;
    --input-color: #ccc;
    --input-active-color: #333;
    --input-active-box-shadow: 0 2px 5px #ccc;
    --button-active-bg: #0c5b9d;
    --button-active-color: white;
    --outer-box-shadow: 0 4px 12px #111;
  }
  :host > .outer {
    position: relative;
    background-color: var(--bg-color);
    height: 250px;
    width: 400px;
    display: block;
    padding: 10px;
    margin: 10px;
    box-shadow: var(--outer-box-shadow);
  }
  .d-flex {
    display: flex;
    width: 100%;
    margin-top: 15px;
  }
  .w-30 {
    width: 30%;
  }
  .w-40 {
    width: 40%;
    position: relative;
    height: 210px;
  }
  :host .form-control {
    ${Ys}
  }
  :host .form-control:focus {
    ${qs}
  }
  :host label {
    width: 12px;
    display: inline-block;
    color: var(--label-color);
    font-family: var(--font-fam);
  }
  :host .hsl-mode {
    padding-left: 16px;
    margin-top: 18px;
  }
  :host .button {
    padding: 0.325rem 0.5rem;
    background-color: var(--input-bg);
    border: 1px solid var(--form-border-color);
    font-family: var(--font-fam);
    color: var(--input-color);
    cursor: pointer;
    font-size: 0.9rem;
  }
  :host div.hex {
    margin-top: 27px;
    white-space: nowrap;
    position: relative;
  }
  :host dialog {
    opacity: 0;
    width: 177px;
    position: absolute;
    bottom: 30px;
    left: 0px;
    z-index: 3;
    border: 1px solid transparent;
    outline: transparent;
    box-shadow: var(--outer-box-shadow);
    background-color: var(--input-bg);
    transition: opacity 0.3s;
  }
  :host dialog.open {
    opacity: 1;
  }
  :host dialog * {
    color: var(--input-color);
  }
  :host dialog a.copy-item {
    margin-bottom: 5px;
    white-space: nowrap;
    display: block;
    width: 180px;
    cursor: pointer;
  }
  :host dialog input.form-control {
    font-size: 12px;
    display: inline-block;
    vertical-align: middle;
    width: 132px;
    padding-bottom: 2px;
    border-bottom-right-radius: 4px;
    border-top-right-radius: 4px;
    pointer-events: none;
  }
  :host dialog button.button {
    display: inline-block;
    vertical-align: middle;
    margin-left: -5px;
    font-size: 12px;
    height: 27px;
    width: 27px;
    border-bottom-right-radius: 3px;
    border-top-right-radius: 3px;
    box-sizing: border-box;
    overflow: hidden;
    outline: none;
    background-color: transparent;
  }
  :host dialog a.copy-item:hover .button,
  :host dialog a.copy-item:hover input.form-control,
  :host dialog a.copy-item:hover path {
    color: var(--button-active-color);
    background-color: var(--button-active-bg);
    fill: var(--button-active-color);
    cursor: pointer;
  }
  :host dialog .button svg {
    height: 15px;
    width: 15px;
    margin-left: -3px;
  }
  :host div.hex input {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
    vertical-align: middle;
    display: inline-block;
  }
  :host .button.copy {
    padding: 8px 6px 5px 5px;
    position: relative;
    position: relative;
    border-left: 0;
    border-bottom-right-radius: 3px;
    border-top-right-radius: 3px;
    height: 34px;
    display: inline-block;
    box-sizing: border-box;
    overflow: hidden;
    vertical-align: middle;
  }
  :host .button.copy svg {
    height: 16px;
    width: 15px;
    margin-right: -2px;
  }
  :host .button.copy span {
    font-size: 10px;
    position: relative;
    top: -3px;
  }
  :host a.button.l {
    border-top-left-radius: 3px;
    border-bottom-left-radius: 3px;
  }
  :host a.button.r {
    border-top-right-radius: 3px;
    border-bottom-right-radius: 3px;
    border-left: none;
  }
  :host a.button.active {
    color: #eee;
    background-color: var(--button-active-bg);
    cursor: default;
  }
  :host .ok {
    position: absolute;
    bottom: 0;
    right: 0;
  }
  :host .ok a {
    border-radius: 3px;
    padding: 6px 12px;
  }
  :host .swatch {
    height: 14px;
    width: 14px;
    display: inline-block;
    position: relative;
    top: 2px;
    margin-left: 3px;
  }
  :host .swatch span {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
  }
  :host .swatch span.checky {
    ${Ks}
    z-index: 0;
  }
`,
    Xs = p`
  :host > div {
    margin-bottom: 8px;
    display: block;
    position: relative;
  }

  :host label {
    width: 12px;
    display: inline-block;
    color: var(--label-color);
    font-family: var(--font-fam);
  }

  :host .form-control {
    ${Ys}
  }

  :host .form-control:focus {
    ${qs}
  }

  :host .preview-bar {
    height: 4px;
    width: 85.5px;
    position: absolute;
    bottom: 0px;
    right: 17.5px;
    --pct: 0;
    pointer-events: none;
    z-index: 2;
  }

  :host .preview-bar:after {
    position: absolute;
    content: "";
    background-image: var(--preview);
    background-color: transparent;
    border-bottom-left-radius: 3px;
    border-bottom-right-radius: 3px;
    box-shadow: inset 0 -1px 1px var(--form-border-color);
    height: 100%;
    width: 100%;
  }

  :host > div.active .preview-bar {
    width: 128px;
    bottom: -23px;
    right: -9px;
    height: 10px;
    border: 8px solid var(--input-bg);
    box-shadow: var(--input-active-box-shadow);
    pointer-events: all;
    z-index: 2;
    cursor: pointer;
  }
  :host > div.active .preview-bar:after {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
  :host .preview-bar .pct {
    bottom: -3px;
    margin-top: -0.75px;
    position: absolute;
    width: 3px;
    height: 11px;
    background: 0 0;
    left: var(--pct);
    display: inline-block;
    z-index: 3;
    pointer-events: none;
  }

  :host .preview-bar .pct:before {
    content: "";
    height: 7px;
    width: 5px;
    position: absolute;
    left: -2.5px;
    top: 2.5px;
    background-color: #fff;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
  :host .active .preview-bar .pct:before {
    width: 7px;
    height: 11px;
    left: -3.5px;
    top: -1px;
  }
  :host .transparent-checks {
    ${Ks}
    border-bottom-left-radius: 3px;
    border-bottom-right-radius: 3px;
  }
  :host div.active .transparent-checks {
    border-bottom-left-radius: 0px;
    border-bottom-right-radius: 0px;
  }
`,
    Qs = {
      r: "R (red) channel",
      g: "G (green) channel",
      b: "B (blue) channel",
      h: "H (hue) channel",
      s: "S (saturation) channel",
      v: "V (value / brightness) channel",
      l: "L (luminosity) channel",
      a: "A (alpha / opacity) channel"
    };
  class Js extends bt {
    static properties = {
      group: {
        type: String
      },
      channel: {
        type: String
      },
      color: {
        type: Object
      },
      isHsl: {
        type: Boolean
      },
      c: {
        type: Object,
        state: !0,
        attribute: !1
      },
      previewGradient: {
        type: Object,
        state: !0,
        attribute: !1
      },
      active: {
        type: Boolean,
        state: !0,
        attribute: !1
      },
      max: {
        type: Number,
        state: !0,
        attribute: !1
      },
      v: {
        type: Number,
        state: !0,
        attribute: !1
      }
    };
    static styles = Xs;
    clickPreview(t) {
      const e = Math.max(0, Math.min(t.offsetX, 128));
      let i = Math.round(e / 128 * this.max);
      "a" === this.channel && (i = Number((e / 127).toFixed(2))), this.valueChange(null, i), this.setActive(!1);
    }
    valueChange = (t, e = null) => {
      e = e ?? Number(this.renderRoot.querySelector("input").value), "a" === this.channel && (e /= 100), this.c[this.channel] = e;
      const i = Us.parse(this.c);
      "rgb" !== this.group && (i.hsx = this.c), this.c = "rgb" === this.group ? this.color.rgbObj : this.isHsl ? this.color.hsl : this.color.hsv, Vs(this.renderRoot, i);
    };
    setActive(t) {
      this.active = t, t && this.renderRoot.querySelector("input").select();
    }
    constructor() {
      super();
    }
    setPreviewGradient() {
      let t;
      t = "rgb" === this.group ? this.color.rgbObj : this.color.hsx ? this.color.hsx : this.isHsl ? this.color.hsl : this.color.hsv, this.c = t;
      const e = this.group,
        i = this.channel,
        r = "a" === i;
      this.v = t[i], r && (this.v *= 100);
      let a,
        n,
        s = 255;
      if ("rgb" !== e || "a" === i) {
        if ("h" === i) return s = this.max = 359, void (this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${Rs(24, t)})`,
          "--pct": t.h / s * 100 + "%"
        });
        s = r ? 1 : 100;
      }
      if (this.max = s, a = {
        ...t
      }, n = a, a[this.channel] = 0, a = Us.parse(a), n[this.channel] = s, n = Us.parse(n), "l" === this.channel) {
        const e = {
          ...t
        };
        e.l = 50, this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${a.hex}, ${Us.parse(e).hex}, ${n.hex})`,
          "--pct": t[this.channel] / s * 100 + "%"
        };
      } else this.previewGradient = {
        "--preview": `linear-gradient(90deg, ${r ? a.css : a.hex}, ${r ? n.css : n.hex})`,
        "--pct": t[this.channel] / s * 100 + "%"
      };
    }
    willUpdate(t) {
      this.setPreviewGradient();
    }
    render() {
      const t = "a" === this.channel ? W`<div class="transparent-checks"></div>` : null,
        e = "a" === this.channel ? 100 : this.max;
      return W` <div class="${Wi({
        active: this.active
      })}">
      <label for="channel_${this.ch}">${this.channel.toUpperCase()}</label>
      <input
        id="channel_${this.ch}"
        aria-label="${Qs[this.channel]}"
        class="form-control"
        .value="${Math.round(this.v)}"
        type="number"
        min="0"
        max="${e}"
        @input="${this.valueChange}"
        @focus="${() => this.setActive(!0)}"
        @blur="${() => this.setActive(!1)}"
      />
      <div
        class="preview-bar"
        style="${Ji(this.previewGradient)}"
        @mousedown="${this.clickPreview}"
      >
        <div class="pct"></div>
        ${t}
      </div>
    </div>`;
    }
  }
  customElements.get("color-input-channel") || customElements.define("color-input-channel", Js);
  class to extends bt {
    static properties = {
      color: {
        type: Object
      },
      isHsl: {
        type: Boolean
      },
      size: {
        type: Number
      },
      debounceMode: {
        type: Boolean
      },
      ctx: {
        type: Object,
        state: !0,
        attribute: !1
      },
      hsw: {
        type: Object,
        state: !0,
        attribute: !1
      },
      circlePos: {
        type: Object,
        state: !0,
        attribute: !1
      }
    };
    static styles = p`
    :host .outer {
      position: absolute;
      top: 0;
      right: 0;
    }

    :host .outer canvas {
      height: inherit;
      width: inherit;
      cursor: pointer;
    }

    :host .circle {
      height: 12px;
      width: 12px;
      border: solid 2px #eee;
      border-radius: 50%;
      box-shadow:
        0 0 3px #000,
        inset 0 0 1px #fff;
      position: absolute;
      margin: -8px;
      mix-blend-mode: difference;
    }
  `;
    constructor() {
      super(), this.isHsl = !0, this.circlePos = {
        top: 0,
        left: 0,
        bounds: {
          x: "",
          y: ""
        }
      }, this.size = 160;
    }
    setColor(t) {
      Vs(this.renderRoot, t);
    }
    setCircleCss(t, e) {
      const i = `${t}`,
        r = `${e}`,
        a = {
          x: `0, ${this.size}`,
          y: `0,${this.size}`
        };
      this.circlePos = {
        top: r,
        left: i,
        bounds: a
      };
    }
    pickCoord({
      offsetX: t,
      offsetY: e
    }) {
      const i = t,
        r = e,
        {
          size: a,
          hsw: n,
          isHsl: s,
          color: o
        } = this;
      let l = (a - r) / a;
      l = Math.round(100 * l);
      const c = Math.round(i / a * 100),
        d = {
          h: n.h,
          s: c,
          [s ? "l" : "v"]: l
        },
        h = s ? Us.fromHsl(d) : Us.fromHsv(d);
      this.setCircleCss(i, r), h.a = o.alpha, h.hsx = d, h.fromHSLCanvas = !0, this.setColor(h);
    }
    debouncePaintDetail(t) {
      clearTimeout(this.bouncer), this.bouncer = setTimeout(() => this.paintHSL(t, !0), 50), this.paintHSL(t, !1);
    }
    paintHSL(t, e = null) {
      if (this.debounceMode && null === e) return this.debouncePaintDetail(t);
      const {
        ctx: i,
        color: r,
        isHsl: a,
        size: n
      } = this;
      if (!i) return;
      const s = r;
      (t = t ?? a ? s.hsl : s.hsv).w = a ? t.l : t.v;
      const {
          h: o,
          s: l,
          w: c
        } = t,
        d = this.hsw = {
          h: o,
          s: l,
          w: c
        },
        h = n / 100,
        p = a ? (t, e, i) => `hsl(${t}, ${e}%, ${100 - i}%)` : (t, e, i) => Us.fromHsv({
          h: t,
          s: e,
          v: 100 - i
        }).hex,
        u = !1 === e ? 4 : 1;
      for (let t = 0; t < 100; t += u) for (let e = 0; e < 100; e += u) i.fillStyle = p(o, t, e), i.fillRect(t, e, t + u, e + u);
      this.setCircleCss(d.s * h, n - t.w * h);
    }
    willUpdate(t) {
      if (t.has("color") || t.has("isHsl")) {
        if (this.color?.hsx) return this.color.fromHSLCanvas ? void delete this.color.fromHSLCanvas : this.paintHSL(this.color.hsx);
        this.paintHSL();
      }
    }
    firstUpdated(t) {
      const e = this.renderRoot.querySelector("canvas");
      this.ctx = e.getContext("2d"), this.paintHSL();
    }
    circleMove({
      posTop: t,
      posLeft: e
    }) {
      this.pickCoord({
        offsetX: e,
        offsetY: t
      });
    }
    render() {
      const t = {
          height: this.size + "p",
          width: this.size + "px"
        },
        {
          top: e,
          left: i,
          bounds: r
        } = this.circlePos;
      return W` <div
      class="outer"
      @click="${this.pickCoord}"
      style="${Ji(t)}"
    >
      <canvas height="100" width="100"></canvas>
      <lit-movable
        boundsX="${r.x}"
        boundsY="${r.y}"
        posTop="${e}"
        posLeft="${i}"
        .onmove="${t => this.circleMove(t)}"
      >
        <div class="circle"></div>
      </lit-movable>
    </div>`;
    }
  }
  customElements.get("hsl-canvas") || customElements.define("hsl-canvas", to);
  const eo = t => isFinite(t) ? Number(t) : Number(t.replace(/[^0-9.\-]/g, "")),
    io = t => (t = Number(t), (isNaN(t) || [void 0, null].includes(t)) && (t = 0), t);
  class ro {
    constructor(t, e) {
      this.x = io(t), this.y = io(e);
    }
    static fromPointerEvent(t) {
      const {
        pageX: e,
        pageY: i
      } = t;
      return new ro(e, i);
    }
    static fromElementStyle(t) {
      const e = eo(t.style.left ?? 0),
        i = eo(t.style.top ?? 0);
      return new ro(e, i);
    }
    static fromObject({
      x: t,
      y: e
    }) {
      return new ro(t, e);
    }
    get top() {
      return this.y;
    }
    set top(t) {
      this.y = t;
    }
    get left() {
      return this.x;
    }
    set left(t) {
      this.x = t;
    }
  }
  class ao {
    constructor(t = -1 / 0, e = 1 / 0) {
      this.min = t, this.max = e, this.attr = "";
    }
    get constrained() {
      return this.min === this.max;
    }
    get unconstrained() {
      return this.min === -1 / 0 && this.max === 1 / 0;
    }
    static fromString(t = null, e = 0) {
      if (!t) return new ao();
      if ("null" === t) return new ao(0, 0);
      const [i, r] = t.split(",").map(t => Number(t.trim()) + e),
        a = new ao(i, r);
      return a.attr = t, a;
    }
  }
  class no extends bt {
    _target;
    _targetSelector = null;
    _boundsX = new ao();
    _boundsY = new ao();
    isMoving = !1;
    moveState = {};
    _vertical = null;
    _horizontal = null;
    _posTop = null;
    _posLeft = null;
    _grid = 1;
    pointerId;
    constructor() {
      super();
    }
    get vertical() {
      return this._vertical;
    }
    set vertical(t) {
      this.boundsY = t, this.boundsX = "null", this._vertical = t;
    }
    get horizontal() {
      return this._horizontal;
    }
    set horizontal(t) {
      this.boundsX = t, this.boundsY = "null", this._horizontal = t;
    }
    set posTop(t) {
      t = Number(t), this._posTop = t, this.target && (this.target.style.top = t + "px");
    }
    get posTop() {
      return this._posTop;
    }
    set posLeft(t) {
      t = Number(t), this._posLeft = t, this.target && (this.target.style.left = t + "px");
    }
    get posLeft() {
      return this._posLeft;
    }
    get grid() {
      return this._grid;
    }
    set grid(t) {
      this._grid = t > 0 && t < 1 / 0 ? t : 1;
    }
    get bounds() {
      return {
        left: this._boundsX,
        top: this._boundsY
      };
    }
    set targetSelector(t) {
      this._targetSelector = t, this._retryTarget = null === document.querySelector(t), this._target = document.querySelector(t);
    }
    get targetSelector() {
      return this._targetSelector;
    }
    get target() {
      return this._target ?? this;
    }
    set target(t) {
      this._target = t;
    }
    get boundsX() {
      return this._boundsX;
    }
    set boundsX(t) {
      this._boundsX = ao.fromString(t, eo(this.target?.style.left ?? 0)), this.bounds.left = this._boundsX;
    }
    get boundsY() {
      return this._boundsY;
    }
    set boundsY(t) {
      this._boundsY = ao.fromString(t, eo(this.target?.style.top ?? 0)), this.bounds.top = this._boundsY;
    }
    static properties = {
      posLeft: {
        type: Number
      },
      posTop: {
        type: Number
      },
      target: {
        type: Object,
        attribute: !1,
        state: !0
      },
      targetSelector: {
        type: String
      },
      bounds: {
        type: Object,
        attribute: !1,
        state: !0
      },
      boundsX: {
        type: String
      },
      boundsY: {
        type: String
      },
      vertical: {
        type: String
      },
      horizontal: {
        type: String
      },
      grid: {
        type: Number
      },
      shiftBehavior: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      eventsOnly: {
        type: Boolean
      },
      listening: {
        type: Boolean
      },
      onmovestart: {
        type: Object
      },
      onmoveend: {
        type: Object
      },
      onmove: {
        type: Object
      }
    };
    firstUpdated(t) {
      this._retryTarget && (this.target = document.querySelector(this.targetSelector));
      const {
          bounds: e,
          target: i,
          posTop: r,
          posLeft: a
        } = this,
        {
          offsetLeft: n,
          offsetTop: s,
          style: {
            left: o,
            top: l
          }
        } = this.target;
      i.classList.add("--movable-base"), this.renderRoot.addEventListener("pointerdown", t => this.pointerdown(t)), i.style.position = "absolute", i.style.cursor = "pointer", a ? i.style.left = a + "px" : !o && n && (i.style.left = n + "px", e.left.constrained && (e.left.min = e.left.max = n)), r ? i.style.top = r + "px" : !l && s && (i.style.top = s + "px", e.top.constrained && (e.top.min = e.top.max = s));
    }
    reposition(t) {
      if ("object" == typeof t) {
        const {
          eventsOnly: e,
          target: i
        } = this;
        this.posTop = t.top, this.posLeft = t.left, i && !e && (i.style.left = t.left + "px", i.style.top = t.top + "px");
      } else this.isMoving = t;
    }
    moveInit(t) {
      const e = this.moveState,
        {
          target: i,
          bounds: r
        } = this;
      e.mouseCoord = ro.fromPointerEvent(t), e.startCoord = ro.fromElementStyle(i), e.moveDist = new ro(0, 0), e.totalDist = new ro(0, 0), e.clickOffset = (t => {
        const e = ro.fromPointerEvent(t),
          i = t.target.getBoundingClientRect(),
          r = e.x - (i.left + document.body.scrollLeft),
          a = e.y - (i.top + document.body.scrollTop);
        return new ro(r, a);
      })(t), e.coords = ro.fromObject(e.startCoord), e.maxX = isFinite(r.left.min) && isFinite(r.left.max) ? r.left.min + r.left.max : 1 / 0, e.maxY = isFinite(r.top.min) && isFinite(r.top.max) ? r.top.min + r.top.max : 1 / 0, this.isMoving = !0, this.reposition(!0), this.eventBroker("movestart", t);
    }
    eventBroker(t, e) {
      this.moveState.posTop = this.posTop, this.moveState.posLeft = this.posLeft;
      const i = new CustomEvent(t, {
        bubbles: !0,
        composed: !0,
        detail: {
          ...e,
          ...this.moveState,
          element: this
        }
      });
      this.renderRoot.dispatchEvent(i);
      const r = this[`on${t}`];
      r && r({
        ...e,
        ...this.moveState,
        me: this
      });
    }
    unbind(t) {
      this.pointerId = null, document.body.removeEventListener("pointermove", t => this.motionHandler(t)), this.moveEnd(t);
    }
    moveEnd(t) {
      this.isMoving && (this.isMoving = this.moveState.isMoving = !1, this.reposition(!1), this.eventBroker("moveend", t));
    }
    motionHandler(t) {
      t.stopPropagation();
      const e = ro.fromPointerEvent(t),
        i = this.moveState,
        {
          grid: r,
          bounds: a,
          shiftBehavior: n,
          boundsX: s,
          boundsY: o
        } = this;
      if (i.moveDist = ro.fromObject({
        x: e.x - i.mouseCoord.x,
        y: e.y - i.mouseCoord.y
      }), i.mouseCoord = e, i.totalDist = ro.fromObject({
        x: i.totalDist.x + i.moveDist.x,
        y: i.totalDist.y + i.moveDist.y
      }), i.coords = ro.fromObject({
        x: Math.round(i.totalDist.x / r) * r + i.startCoord.x,
        y: Math.round(i.totalDist.y / r) * r + i.startCoord.y
      }), n && t.shiftKey && s.unconstrained && o.unconstrained) {
        const {
          x: t,
          y: e
        } = i.totalDist;
        Math.abs(t) > Math.abs(e) ? i.coords.top = i.startCoord.y : i.coords.left = i.startCoord.x;
      } else i.coords.y = Math.min(Math.max(a.top.min, i.coords.top), a.top.max), i.coords.x = Math.min(Math.max(a.left.min, i.coords.left), a.left.max);
      isFinite(i.maxX) && (i.pctX = Math.max(a.left.min, i.coords.left) / i.maxX), isFinite(i.maxY) && (i.pctY = Math.max(a.top.min, i.coords.top) / i.maxY), this.reposition(i.coords), this.eventBroker("move", t);
    }
    pointerdown(t) {
      document.body.setPointerCapture(t.pointerId), t.preventDefault(), t.stopPropagation(), void 0 !== t.pointerId && (this.pointerId = t.pointerId), this.listening || (document.body.addEventListener("pointerup", t => {
        this.isMoving && this.unbind(t);
      }, !1), document.body.addEventListener("pointermove", t => {
        void 0 !== this.pointerId && t.pointerId === this.pointerId && this.motionHandler(t);
      }, !1)), this.listening = !0, this.moveInit(t);
    }
    render() {
      return W`<slot></slot>`;
    }
  }
  window.customElements.get("lit-movable") || window.customElements.define("lit-movable", no);
  class so extends bt {
    static properties = {
      color: {
        type: Object,
        state: !0,
        attribute: !1
      },
      hex: {
        type: String,
        state: !0,
        attribute: !1
      },
      value: {
        type: String
      },
      isHsl: {
        type: Boolean,
        state: !0,
        attribute: !1
      },
      copied: {
        type: String
      },
      debounceMode: {
        type: Boolean
      },
      buttonDisabled: {
        attribute: "button-disabled",
        type: Boolean
      }
    };
    static styles = Ws;
    _color;
    constructor() {
      super(), this._color = Us.parse(js.slateblue), this.isHsl = !0, this.buttonDisabled = !1;
    }
    firstUpdated(t) {
      this.debounceMode = !1, t.has("value") && (this.color = Us.parse(this.value));
    }
    get color() {
      return this._color;
    }
    set color(t) {
      (t = t.hsx ? t : t.rgba ? Us.parse(...t.rgba) : Us.parse(t)) && (this.hex = t.hex, this._color = t, Vs(this.renderRoot, t, "colorchanged"));
    }
    updateColor({
      detail: {
        color: t
      }
    }) {
      this.color = t;
    }
    setColor(t) {
      const e = this.renderRoot.querySelector("input#hex").value,
        i = Us.parse(e);
      i ? this.color = i : console.log(`ignored unparsable input: ${e}`);
    }
    setHue({
      detail: {
        h: t
      }
    }) {
      let {
        s: e,
        l: i,
        a: r
      } = this.color.hsl;
      1 === r && (r = void 0), this.color = {
        h: t,
        s: e,
        l: i,
        a: r
      };
    }
    setHsl(t) {
      this.isHsl = t;
    }
    okColor() {
      Vs(this.renderRoot, this.color, "colorpicked");
    }
    showCopyDialog() {
      if (this.copied = null, this.dlg = this.dlg ?? this.renderRoot.querySelector("dialog"), this.dlg.open) return this.dlg.classList.remove("open"), this.dlg.close();
      this.dlg.show(), this.dlg.classList.add("open");
    }
    clipboard(t) {
      const e = this.color.toString(t),
        i = window.navigator.clipboard;
      i && i.writeText ? i.writeText(e).then(() => this.hideCopyDialog(e), () => this.hideCopyDialog(e)) : this.hideCopyDialog(e);
    }
    hideCopyDialog(t) {
      if (t) return this.copied = t, setTimeout(() => this.dlg.classList.remove("open"), 400), void setTimeout(() => this.hideCopyDialog(), 1200);
      this.dlg.classList.remove("open"), this.dlg.close(), this.copied = null;
    }
    setSliding({
      detail: t
    }) {
      this.debounceMode = t.sliding;
    }
    render() {
      const t = this.isHsl ? ["h", "s", "l"] : ["h", "s", "v"],
        e = {
          button: !0,
          active: !this.isHsl,
          l: !0
        },
        i = {
          button: !0,
          active: this.isHsl,
          r: !0
        },
        r = {
          backgroundColor: this.color
        },
        a = this.copied ? {
          textAlign: "center",
          display: "block"
        } : {
          display: "none"
        },
        n = this.debounceMode;
      return W` <div class="outer">
      <hue-bar
        @sliding-hue="${this.setSliding}"
        hue="${this.color.hsx ? this.color.hsx.h : this.color.hsl.h}"
        @hue-update="${this.setHue}"
        .color="${this.color}"
      ></hue-bar>
      <div class="d-flex">
        <div class="col w-30">
          ${["r", "g", "b", "a"].map(t => W`
              <color-input-channel
                group="rgb"
                channel="${t}"
                isHsl="${this.isHsl}"
                .color="${this.color}"
                @color-update="${this.updateColor}"
              />
            `)}
          <div class="hex">
            <dialog @blur="${() => this.hideCopyDialog()}" tabindex="0">
              <sub class="copied" style="${Ji(a)}"
                >copied <em>${this.copied}</em></sub
              >
              ${this.copied ? W`` : W`
                    <a
                      class="copy-item"
                      @click=${t => this.clipboard("hex", t)}
                      id="copyHex"
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.hex}"
                      />
                      <button
                        title="Copy HEX String"
                        class="button"
                        tabindex="0"
                      >
                        ${Gs}
                      </button>
                    </a>
                    <a
                      class="copy-item"
                      @click=${t => this.clipboard("css", t)}
                      id="copyRgb"
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.css}"
                      />
                      <button
                        title="Copy RGB String"
                        class="button"
                        tabindex="0"
                      >
                        ${Gs}
                      </button>
                    </a>
                    <a
                      class="copy-item"
                      id="copyHsl"
                      @click=${t => this.clipboard(this.color.alpha < 1 ? "hsla" : "hsl", t)}
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.toString(this.color.alpha < 1 ? "hsla" : "hsl")}"
                      />
                      <button
                        title="Copy HSL String"
                        class="button"
                        tabindex="0"
                      >
                        ${Gs}
                      </button>
                    </a>
                  `}
            </dialog>
            <label for="hex">#</label>
            <input
              aria-label="Hexadecimal value (editable - accepts any valid color string)"
              @input="${this.setColor}"
              class="form-control"
              id="hex"
              placeholder="Set color"
              value="${this.hex}"
            /><a
              title="Show copy to clipboard menu"
              @click="${this.showCopyDialog}"
              class="button copy"
            >
              ${Gs}
              <span>&#11205;</span>
            </a>
          </div>
        </div>
        <div class="col w-30">
          ${t.map(t => W`
              <color-input-channel
                group="hsl"
                channel="${t}"
                .isHsl="${this.isHsl}"
                .color="${this.color}"
                @color-update="${this.updateColor}"
              />
            `)}
          <div class="hsl-mode">
            <a
              title="Use hue / saturation / value (brightness) mode"
              class="${Wi(e)}"
              @click="${() => this.setHsl(!1)}"
              >HSV</a
            ><a
              title="Use hue / saturation / luminosity mode"
              class="${Wi(i)}"
              @click="${() => this.setHsl(!0)}"
              >HSL</a
            >
          </div>
        </div>
        <div class="w-40">
          <hsl-canvas
            .debounceMode="${n}"
            size="${160}"
            .isHsl="${this.isHsl}"
            .color="${this.color}"
            @color-update="${this.updateColor}"
          ></hsl-canvas>
          <div class="ok">
            <a
              class="button"
              .disabled=${this.buttonDisabled}
              @click="${this.okColor}"
              >OK
              <span class="swatch">
                <span style="${Ji(r)}"></span>
                <span class="checky"></span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>`;
    }
  }
  window.customElements.get("color-picker") || window.customElements.define("color-picker", so);
  const oo = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let lo = class extends bt {
    constructor() {
      super(...arguments), this.box_id = 0, this.spoolList = [], this.spool_index = -1, this._isOpen = !1, this._changingSlot = !1, this._colourPresetChange = t => {
        this.color = t.currentTarget.preset, this._elColorPicker && (this._elColorPicker.color = this.color);
      }, this._handleModalEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.modalOpen && (this._isOpen = !0, this.box_id = Number(e.detail.box_id), this.spool_index = Number(e.detail.spool_index), this.material_type = ki(e.detail.material_type), this.color = e.detail.color);
      }, this._handleDropdownEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.value && (this.material_type = ki(e.detail.value));
      }, this._handleColourEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.color && (this.color = e.detail.color.rgb);
      }, this._handleColourPickEvent = t => {
        this._handleColourEvent(t), this._changingSlot || this._submitSlotChanges();
      }, this._handleSaveButton = () => {
        this._submitSlotChanges();
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this.spool_index = -1, this.material_type = void 0, this.color = void 0, this.box_id = 0;
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("click", t => {
        this._closeModal(t);
      }), this.addEventListener("ac-select-dropdown", this._handleDropdownEvent), this.addEventListener("colorchanged", this._handleColourEvent), this.addEventListener("colorpicked", this._handleColourPickEvent);
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-mcb-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-mcb-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("language") && (this._heading = ln("card.spool_settings.heading", this.language), this._labelSelectMaterial = ln("card.spool_settings.label_select_material", this.language), this._labelSelectColour = ln("card.spool_settings.label_select_colour", this.language), this._buttonSave = ln("common.actions.save", this.language));
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return W`
      <div
        class="ac-modal-container"
        style=${Ji({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${fs(Object.assign({}, oo))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this.color ? this._renderCard() : J}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return this.spool_index >= 0 ? W`
          <div>
            <div class="ac-slot-title">
              ${this._heading}: ${this.spool_index + 1}
            </div>
            <div>
              <div>
                <p class="ac-modal-label">${this._labelSelectMaterial}:</p>
                <anycubic-ui-select-dropdown
                  .availableOptions=${Lt}
                  .placeholder=${Lt.PLA}
                  .initialItem=${this.material_type}
                ></anycubic-ui-select-dropdown>
              </div>
              ${this._renderPresets()}
              <div>
                <p class="ac-modal-label">${this._labelSelectColour}:</p>
                <color-picker .value=${this.color}></color-picker>
              </div>
            </div>
            <div class="ac-save-settings">
              <ha-control-button
                .disabled=${this._changingSlot}
                @click=${this._handleSaveButton}
              >
                ${this._buttonSave}
              </ha-control-button>
            </div>
          </div>
        ` : J;
    }
    _renderPresets() {
      return W`
      <div>
        <p class="ac-modal-label">Choose Preset Colour:</p>
        <div class="ac-mcb-presets">
          ${this.slotColors ? Fn(this.slotColors, (t, e) => W`
                  <div
                    class="ac-mcb-preset-color"
                    style=${Ji({
        "background-color": t
      })}
                    .preset=${t}
                    @click=${this._colourPresetChange}
                  >
                    &nbsp;
                  </div>
                `) : J}
        </div>
      </div>
    `;
    }
    _submitSlotChanges() {
      if (this.selectedPrinterDevice && this.material_type && this.spool_index >= 0 && this.color && this.color.length >= 3) {
        const t = `multi_color_box_set_slot_${this.material_type.toLowerCase()}`;
        this._changingSlot = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          box_id: this.box_id,
          slot_number: this.spool_index + 1,
          slot_color_red: this.color[0],
          slot_color_green: this.color[1],
          slot_color_blue: this.color[2]
        }).then(() => {
          this._changingSlot = !1;
        }).catch(t => {
          this._changingSlot = !1;
        }), this._closeModal();
      }
    }
    static get styles() {
      return p`
      ${ys}

      .ac-slot-title {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
      }

      .ac-mcb-presets {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
      }

      .ac-mcb-preset-color {
        width: 30px;
        height: 30px;
        border-radius: 15px;
        margin: 20px 10px;
      }

      ha-control-button {
        min-width: 150px;
        margin: 30px auto 0px;
        font-size: 14px;
      }

      color-picker {
        --font-fam: var(--token-font-family-primary);
        --bg-color: var(--ha-card-background);
        --label-color: var(--secondary-text-color);
        --form-border-color: var(--ha-card-background);
        --input-active-border-color: var(--primary-color);
        --input-bg: var(--primary-background-color);
        --input-active-bg: var(--ha-card-background);
        --input-color: var(--secondary-text-color);
        --input-active-color: var(--primary-text-color);
        --input-active-box-shadow: 0 2px 5px #ccc;
        --button-active-bg: var(--state-active-color);
        --button-active-color: var(--token-color-icon-primary);
        --outer-box-shadow: 0 4px 12px #111;
      }
    `;
    }
  };
  a([xt("color-picker")], lo.prototype, "_elColorPicker", void 0), a([ft()], lo.prototype, "hass", void 0), a([ft()], lo.prototype, "language", void 0), a([ft({
    attribute: "selected-printer-device"
  })], lo.prototype, "selectedPrinterDevice", void 0), a([ft({
    attribute: "slot-colors"
  })], lo.prototype, "slotColors", void 0), a([yt()], lo.prototype, "box_id", void 0), a([yt()], lo.prototype, "spoolList", void 0), a([yt()], lo.prototype, "spool_index", void 0), a([yt()], lo.prototype, "material_type", void 0), a([yt()], lo.prototype, "color", void 0), a([yt()], lo.prototype, "_isOpen", void 0), a([yt()], lo.prototype, "_heading", void 0), a([yt()], lo.prototype, "_labelSelectMaterial", void 0), a([yt()], lo.prototype, "_labelSelectColour", void 0), a([yt()], lo.prototype, "_buttonSave", void 0), a([yt()], lo.prototype, "_changingSlot", void 0), lo = a([$t("anycubic-printercard-multicolorbox_modal_spool")], lo);
  const co = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let ho = class extends bt {
    constructor() {
      super(...arguments), this.availableSpeedModes = {}, this.isFDM = !1, this.currentSpeedModeKey = 0, this.currentSpeedModeDescr = void 0, this._userEditSpeedMode = !1, this.currentFanSpeed = 0, this._userEditFanSpeed = !1, this.currentAuxFanSpeed = 0, this._userEditAuxFanSpeed = !1, this.currentBoxFanSpeed = 0, this._userEditBoxFanSpeed = !1, this.currentTargetTempNozzle = 0, this.minTargetTempNozzle = 0, this.maxTargetTempNozzle = 0, this._userEditTargetTempNozzle = !1, this.currentTargetTempHotbed = 0, this.minTargetTempHotbed = 0, this.maxTargetTempHotbed = 0, this._userEditTargetTempHotbed = !1, this._isOpen = !1, this._changingSettings = !1, this._setConfirmationMode = t => {
        this._confirmationType = t.currentTarget.confirmation_type, this._confirmMessage = ln("card.print_settings.confirm_message", this.language, "action", ln("common.actions." + this._confirmationType, this.language));
      }, this._handleConfirmApprove = () => {
        switch (this._confirmationType) {
          case Ft.PAUSE:
            this._pressHassButton("pause_print");
            break;
          case Ft.RESUME:
            this._pressHassButton("resume_print");
            break;
          case Ft.CANCEL:
            this._pressHassButton("cancel_print");
        }
        this._confirmationType = void 0, this._closeModal();
      }, this._handleConfirmCancel = () => {
        this._confirmationType = void 0;
      }, this._handleFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentFanSpeed = Number(e), this._userEditFanSpeed = !0;
      }, this._handleAuxFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentAuxFanSpeed = Number(e), this._userEditAuxFanSpeed = !0;
      }, this._handleBoxFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentBoxFanSpeed = Number(e), this._userEditBoxFanSpeed = !0;
      }, this._handleFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedFanSpeed()) : this._userEditFanSpeed = !0;
      }, this._handleAuxFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedAuxFanSpeed()) : this._userEditAuxFanSpeed = !0;
      }, this._handleBoxFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedBoxFanSpeed()) : this._userEditBoxFanSpeed = !0;
      }, this._handleTargetTempNozzleChange = t => {
        const e = t.currentTarget.value;
        this.currentTargetTempNozzle = Number(e), this._userEditTargetTempNozzle = !0;
      }, this._handleTargetTempHotbedChange = t => {
        const e = t.currentTarget.value;
        this.currentTargetTempHotbed = Number(e), this._userEditTargetTempHotbed = !0;
      }, this._handleTargetTempNozzleKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedTargetTempNozzle()) : this._userEditTargetTempNozzle = !0;
      }, this._handleTargetTempHotbedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedTargetTempHotbed()) : this._userEditTargetTempHotbed = !0;
      }, this._handleModalEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.modalOpen && (this._isOpen = !0, this._resetUserEdits());
      }, this._handleDropdownEvent = t => {
        const e = t;
        e.stopPropagation(), this._userEditSpeedMode = !0, void 0 !== e.detail.key && (this.currentSpeedModeKey = e.detail.key, this.currentSpeedModeDescr = this.currentSpeedModeKey >= 0 && this.currentSpeedModeKey in this.availableSpeedModes ? this.availableSpeedModes[this.currentSpeedModeKey] : void 0);
      }, this._handleSaveFanSpeedButton = () => {
        this._submitChangedFanSpeed(), this._resetUserEdits();
      }, this._handleSaveAuxFanSpeedButton = () => {
        this._submitChangedAuxFanSpeed(), this._resetUserEdits();
      }, this._handleSaveBoxFanSpeedButton = () => {
        this._submitChangedBoxFanSpeed(), this._resetUserEdits();
      }, this._handleSaveSpeedModeButton = () => {
        this._submitChangedSpeedMode(), this._resetUserEdits();
      }, this._handleSaveTargetTempNozzleButton = () => {
        this._submitChangedTargetTempNozzle(), this._resetUserEdits();
      }, this._handleSaveTargetTempHotbedButton = () => {
        this._submitChangedTargetTempHotbed(), this._resetUserEdits();
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this._resetUserEdits();
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("ac-select-dropdown", this._handleDropdownEvent), this.addEventListener("click", t => {
        this._closeModal(t);
      });
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-printset-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-printset-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("language") && (this._labelNozzleTemperature = ln("card.print_settings.label_nozzle_temp", this.language), this._labelHotbedTemperature = ln("card.print_settings.label_hotbed_temp", this.language), this._labelFanSpeed = ln("card.print_settings.label_fan_speed", this.language), this._labelAuxFanSpeed = ln("card.print_settings.label_aux_fan_speed", this.language), this._labelBoxFanSpeed = ln("card.print_settings.label_box_fan_speed", this.language), this._buttonYes = ln("common.actions.yes", this.language), this._buttonNo = ln("common.actions.no", this.language), this._buttonPrintPause = ln("card.print_settings.print_pause", this.language), this._buttonPrintResume = ln("card.print_settings.print_resume", this.language), this._buttonPrintCancel = ln("card.print_settings.print_cancel", this.language), this._buttonSaveSpeedMode = ln("card.print_settings.save_speed_mode", this.language), this._buttonSaveTargetNozzle = ln("card.print_settings.save_target_nozzle", this.language), this._buttonSaveTargetHotbed = ln("card.print_settings.save_target_hotbed", this.language), this._buttonSaveFanSpeed = ln("card.print_settings.save_fan_speed", this.language), this._buttonSaveAuxFanSpeed = ln("card.print_settings.save_aux_fan_speed", this.language), this._buttonSaveBoxFanSpeed = ln("card.print_settings.save_box_fan_speed", this.language)), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        if (this.isFDM = (e = this.hass, i = this.printerEntities, r = this.printerEntityIdPart, "Filament" === gi(e, i, r, "current_status").attributes.material_type), this._userEditFanSpeed || (this.currentFanSpeed = Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed", 0).state)), !this._userEditTargetTempNozzle) {
          const t = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempNozzle = Number(t.state), this.minTargetTempNozzle = t.attributes.limit_min, this.maxTargetTempNozzle = t.attributes.limit_max;
        }
        if (!this._userEditTargetTempHotbed) {
          const t = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempHotbed = Number(t.state), this.minTargetTempHotbed = t.attributes.limit_min, this.maxTargetTempHotbed = t.attributes.limit_max;
        }
        if (!this._userEditSpeedMode) {
          const t = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            job_speed_mode_code: -1
          });
          this.availableSpeedModes = Si(t), this.currentSpeedModeKey = t.attributes.print_speed_mode_code, this.currentSpeedModeDescr = this.currentSpeedModeKey >= 0 && this.currentSpeedModeKey in this.availableSpeedModes ? this.availableSpeedModes[this.currentSpeedModeKey] : void 0;
        }
      }
      var e, i, r;
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return W`
      <div
        class="ac-modal-container"
        style=${Ji({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${fs(Object.assign({}, co))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this._renderCard()}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return this._confirmationType ? this._renderConfirm() : this._renderSettings();
    }
    _renderConfirm() {
      return W`
      <div>
        <div class="ac-settings-header">Confirm Action</div>
        <div>
          <div class="ac-confirm-description">${this._confirmMessage}</div>
          <div class="ac-confirm-buttons">
            <ha-control-button
              @click=${this._handleConfirmApprove}
              .disabled=${this._changingSettings}
            >
              ${this._buttonYes}
            </ha-control-button>
            <ha-control-button @click=${this._handleConfirmCancel}>
              ${this._buttonNo}
            </ha-control-button>
          </div>
        </div>
      </div>
    `;
    }
    _renderSettings() {
      return W`
      <div>
        <div class="ac-settings-header">Print Settings</div>
        <div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Ft.PAUSE}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintPause}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Ft.RESUME}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintResume}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Ft.CANCEL}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintCancel}
            </ha-control-button>
          </div>
          ${this.isFDM ? W`
                <div class="ac-settings-row">
                  <anycubic-ui-select-dropdown
                    .availableOptions=${this.availableSpeedModes}
                    .placeholder=${this.currentSpeedModeDescr}
                    .initialItem=${this.currentSpeedModeDescr}
                  ></anycubic-ui-select-dropdown>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveSpeedModeButton}
                  >
                    ${this._buttonSaveSpeedMode}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentTargetTempNozzle}
                    .placeholder=${this.currentTargetTempNozzle}
                    .label=${this._labelNozzleTemperature}
                    .type=${"number"}
                    .min=${this.minTargetTempNozzle}
                    .max=${this.maxTargetTempNozzle}
                    @input=${this._handleTargetTempNozzleChange}
                    @keydown=${this._handleTargetTempNozzleKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveTargetTempNozzleButton}
                  >
                    ${this._buttonSaveTargetNozzle}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentTargetTempHotbed}
                    .placeholder=${this.currentTargetTempHotbed}
                    .label=${this._labelHotbedTemperature}
                    .type=${"number"}
                    .min=${this.minTargetTempHotbed}
                    .max=${this.maxTargetTempHotbed}
                    @input=${this._handleTargetTempHotbedChange}
                    @keydown=${this._handleTargetTempHotbedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveTargetTempHotbedButton}
                  >
                    ${this._buttonSaveTargetHotbed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentFanSpeed}
                    .placeholder=${this.currentFanSpeed}
                    .label=${this._labelFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleFanSpeedChange}
                    @keydown=${this._handleFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveFanSpeedButton}
                  >
                    ${this._buttonSaveFanSpeed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row ac-disabled-feature">
                  <ha-textfield
                    .value=${this.currentAuxFanSpeed}
                    .placeholder=${this.currentAuxFanSpeed}
                    .label=${this._labelAuxFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleAuxFanSpeedChange}
                    @keydown=${this._handleAuxFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveAuxFanSpeedButton}
                  >
                    ${this._buttonSaveAuxFanSpeed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row ac-disabled-feature">
                  <ha-textfield
                    .value=${this.currentBoxFanSpeed}
                    .placeholder=${this.currentBoxFanSpeed}
                    .label=${this._labelBoxFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleBoxFanSpeedChange}
                    @keydown=${this._handleBoxFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveBoxFanSpeedButton}
                  >
                    ${this._buttonSaveBoxFanSpeed}
                  </ha-control-button>
                </div>
              ` : J}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      var e;
      const i = null === (e = ci(this.printerEntities, this.printerEntityIdPart, "button", t)) || void 0 === e ? void 0 : e.entity_id;
      i && (this._changingSettings = !0, this.hass.callService("button", "press", {
        entity_id: i
      }).then(() => {
        this._changingSettings = !1;
      }).catch(t => {
        this._changingSettings = !1;
      }));
    }
    _resetUserEdits() {
      this._userEditFanSpeed = !1, this._userEditAuxFanSpeed = !1, this._userEditBoxFanSpeed = !1, this._userEditTargetTempNozzle = !1, this._userEditTargetTempHotbed = !1, this._userEditSpeedMode = !1;
    }
    _submitChangedSpeedMode() {
      if (this._userEditSpeedMode && this.selectedPrinterDevice) {
        const t = "change_print_speed_mode";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed_mode: this.currentSpeedModeKey
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedFanSpeed() {
      if (this._userEditFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_fan_speed";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedAuxFanSpeed() {
      if (this._userEditAuxFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_aux_fan_speed";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentAuxFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedBoxFanSpeed() {
      if (this._userEditBoxFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_box_fan_speed";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentBoxFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedTargetTempNozzle() {
      if (this._userEditTargetTempNozzle && this.selectedPrinterDevice) {
        const t = "change_print_target_nozzle_temperature";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          temperature: this.currentTargetTempNozzle
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedTargetTempHotbed() {
      if (this._userEditTargetTempHotbed && this.selectedPrinterDevice) {
        const t = "change_print_target_hotbed_temperature";
        this._changingSettings = !0, this.hass.callService(Ge, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          temperature: this.currentTargetTempHotbed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    static get styles() {
      return p`
      ${ys}

      .ac-settings-header {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
        margin-bottom: 20px;
      }

      .ac-settings-row {
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
      }

      .ac-disabled-feature {
        display: none;
      }

      ha-textfield {
        min-width: 150px;
        width: 100%;
      }

      ha-control-button {
        min-width: 150px;
        margin: 8px 0px 0px 8px;
        font-size: 14px;
      }

      .ac-settings-buttonrow ha-control-button {
        min-width: 100%;
        margin: 8px 0px 0px 8px;
        font-size: 14px;
      }

      .ac-confirm-description {
        font-size: 16px;
        text-align: center;
      }

      .ac-confirm-buttons {
        display: flex;
        justify-content: center;
      }

      .ac-confirm-buttons ha-control-button {
        margin: 20px 30px 0px 30px;
      }
    `;
    }
  };
  a([ft()], ho.prototype, "hass", void 0), a([ft()], ho.prototype, "language", void 0), a([ft({
    attribute: "selected-printer-device"
  })], ho.prototype, "selectedPrinterDevice", void 0), a([ft({
    attribute: "printer-entities"
  })], ho.prototype, "printerEntities", void 0), a([ft({
    attribute: "printer-entity-id-part"
  })], ho.prototype, "printerEntityIdPart", void 0), a([yt()], ho.prototype, "availableSpeedModes", void 0), a([yt()], ho.prototype, "isFDM", void 0), a([yt()], ho.prototype, "currentSpeedModeKey", void 0), a([yt()], ho.prototype, "currentSpeedModeDescr", void 0), a([yt()], ho.prototype, "_userEditSpeedMode", void 0), a([yt()], ho.prototype, "currentFanSpeed", void 0), a([yt()], ho.prototype, "_userEditFanSpeed", void 0), a([yt()], ho.prototype, "currentAuxFanSpeed", void 0), a([yt()], ho.prototype, "_userEditAuxFanSpeed", void 0), a([yt()], ho.prototype, "currentBoxFanSpeed", void 0), a([yt()], ho.prototype, "_userEditBoxFanSpeed", void 0), a([yt()], ho.prototype, "currentTargetTempNozzle", void 0), a([yt()], ho.prototype, "minTargetTempNozzle", void 0), a([yt()], ho.prototype, "maxTargetTempNozzle", void 0), a([yt()], ho.prototype, "_userEditTargetTempNozzle", void 0), a([yt()], ho.prototype, "currentTargetTempHotbed", void 0), a([yt()], ho.prototype, "minTargetTempHotbed", void 0), a([yt()], ho.prototype, "maxTargetTempHotbed", void 0), a([yt()], ho.prototype, "_userEditTargetTempHotbed", void 0), a([yt()], ho.prototype, "_confirmationType", void 0), a([yt()], ho.prototype, "_isOpen", void 0), a([yt()], ho.prototype, "_confirmMessage", void 0), a([yt()], ho.prototype, "_labelNozzleTemperature", void 0), a([yt()], ho.prototype, "_labelHotbedTemperature", void 0), a([yt()], ho.prototype, "_labelFanSpeed", void 0), a([yt()], ho.prototype, "_labelAuxFanSpeed", void 0), a([yt()], ho.prototype, "_labelBoxFanSpeed", void 0), a([yt()], ho.prototype, "_buttonYes", void 0), a([yt()], ho.prototype, "_buttonNo", void 0), a([yt()], ho.prototype, "_buttonPrintPause", void 0), a([yt()], ho.prototype, "_buttonPrintResume", void 0), a([yt()], ho.prototype, "_buttonPrintCancel", void 0), a([yt()], ho.prototype, "_buttonSaveSpeedMode", void 0), a([yt()], ho.prototype, "_buttonSaveTargetNozzle", void 0), a([yt()], ho.prototype, "_buttonSaveTargetHotbed", void 0), a([yt()], ho.prototype, "_buttonSaveFanSpeed", void 0), a([yt()], ho.prototype, "_buttonSaveAuxFanSpeed", void 0), a([yt()], ho.prototype, "_buttonSaveBoxFanSpeed", void 0), a([yt()], ho.prototype, "_changingSettings", void 0), ho = a([$t("anycubic-printercard-printsettings_modal")], ho);
  const po = $i();
  let uo = class extends bt {
    constructor() {
      super(...arguments), this.monitoredStats = po, this.round = !0, this.temperatureUnit = Ct.C, this.mediaView = Mt.Auto, this.printerArt = Ht.Auto, this.noCamera = !1, this.showControls = !0, this.showMoveButtons = !1, this.isHidden = !1, this.isPrinting = !1, this.isPaused = !1, this.hiddenOverride = !1, this.hasColorbox = !1, this.hasSecondaryColorbox = !1, this.lightIsOn = !1, this.statusColor = "#ffc107", this.printStateString = "unknown", this.progressPercent = 0, this._togglingLight = !1, this._togglingPower = !1, this._pressButtonEvent = t => {
        const e = t.currentTarget.entityId;
        e && this.hass.callService("button", "press", {
          entity_id: e
        });
      }, this._selectOptionEvent = t => {
        const e = t.currentTarget.entityId;
        e && this.hass.callService("select", "select_option", {
          entity_id: e,
          option: t.currentTarget.option
        });
      }, this._toggleSection = t => {
        const e = t.currentTarget.sectionKey;
        this._openSection = this._openSection === e ? void 0 : e;
      }, this._openPrintSettingsModal = () => {
        qe(this._printerCardContainer, "ac-printset-modal", {
          modalOpen: !0
        });
      }, this._toggleLightEntity = () => {
        this.lightEntityId && (this._togglingLight = !0, this.hass.callService("homeassistant", "toggle", {
          entity_id: this.lightEntityId
        }).then(() => {
          this._togglingLight = !1;
        }).catch(t => {
          this._togglingLight = !1;
        }));
      }, this._togglePowerEntity = () => {
        this.powerEntityId && (this._togglingPower = !0, this.hass.callService("homeassistant", "toggle", {
          entity_id: this.powerEntityId
        }).then(() => {
          this._togglingPower = !1;
        }).catch(t => {
          this._togglingPower = !1;
        }));
      }, this._toggleHiddenOveride = () => {
        this.hiddenOverride = !this.hiddenOverride;
      };
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("language") && (this._buttonPrintSettings = ln("card.buttons.print_settings", this.language)), t.has("monitoredStats") && (this.monitoredStats = Ci(this.monitoredStats, po)), t.has("selectedPrinterID") && (this.printerEntities = oi(this.hass, this.selectedPrinterID), this.printerEntityIdPart = di(this.printerEntities)), t.has("hass") || t.has("alwaysShow") || t.has("hiddenOverride") || t.has("cameraEntityId") || t.has("selectedPrinterID")) {
        this.progressPercent = this._percentComplete(), this.hasColorbox = "active" === gi(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_spools", "inactive").state, this.hasSecondaryColorbox = "active" === gi(this.hass, this.printerEntities, this.printerEntityIdPart, "secondary_ace_spools", "inactive").state, this.camera = si(ni(this.hass, this.printerEntities), this.cameraEntityId), this.lightIsOn = ti(this.hass, {
          entity_id: null !== (e = this.lightEntityId) && void 0 !== e ? e : ""
        }, !0, !1);
        const t = gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state", "unknown").state.toLowerCase(),
          i = "unavailable" !== t && "unknown" !== t;
        this.printStateString = i ? t : this._printerAvailability(), this.isPrinting = i && mi(t), this.isPaused = "paused" === t, this.isHidden = !this.alwaysShow && !this.hiddenOverride && !this.isPrinting, this.statusColor = _i(this.printStateString);
      }
    }
    render() {
      return W`
      <ha-card class="ac-printer-card">
        ${this._renderHeader()}
        <div
          class="ac-body ${Wi({
        "ac-body-hidden": this.isHidden
      })}"
          aria-hidden=${this.isHidden ? "true" : "false"}
        >
          <div
            class="ac-main ${Wi({
        "ac-main-stacked": !!this.vertical
      })}"
            style=${Ji(this._mainColumnStyles())}
          >
            ${this._renderMedia()}
            <div class="ac-summary">
              ${this._renderProgress()} ${this._renderStats()}
            </div>
          </div>
          ${this._renderControls()} ${this._renderMove()}
          ${this._renderSections()}
        </div>
        <anycubic-printercard-multicolorbox_modal_spool
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .slotColors=${this.slotColors}
        ></anycubic-printercard-multicolorbox_modal_spool>
        <anycubic-printercard-printsettings_modal
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
        ></anycubic-printercard-printsettings_modal>
        <anycubic-printercard-multicolorbox_modal_drying
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
        ></anycubic-printercard-multicolorbox_modal_drying>
      </ha-card>
    `;
    }
    _renderHeader() {
      var t, e;
      const i = {
        "background-color": this.statusColor
      };
      return W`
      <div class="ac-header">
        <button
          class="ac-header-identity"
          @click=${this._toggleHiddenOveride}
          title=${this.alwaysShow ? "" : "Show or hide the card body"}
        >
          <span class="ac-status-dot" style=${Ji(i)}></span>
          <span class="ac-header-text">
            <span class="ac-header-name"
              >${null !== (e = null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : "Anycubic printer"}</span
            >
            <span class="ac-header-state"
              >${Qe(this.printStateString)}</span
            >
          </span>
        </button>
        <div class="ac-header-actions">
          ${this.lightEntityId ? W`
                <button
                  class="ac-icon-button ${Wi({
        "ac-icon-button-on": this.lightIsOn
      })}"
                  .disabled=${this._togglingLight}
                  title="Printer light"
                  aria-label="Printer light"
                  @click=${this._toggleLightEntity}
                >
                  <ha-svg-icon
                    .path=${this.lightIsOn ? Di : Bi}
                  ></ha-svg-icon>
                </button>
              ` : J}
          ${this.powerEntityId ? W`
                <button
                  class="ac-icon-button"
                  .disabled=${this._togglingPower}
                  title="Printer power"
                  aria-label="Printer power"
                  @click=${this._togglePowerEntity}
                >
                  <ha-svg-icon .path=${Ui}></ha-svg-icon>
                </button>
              ` : J}
        </div>
      </div>
    `;
    }
    _mainColumnStyles() {
      return {
        "grid-template-columns": `minmax(0, ${this.scaleFactor && this.scaleFactor > 0 ? this.scaleFactor : 1}fr) minmax(0, 1fr)`
      };
    }
    _renderMedia() {
      return this.mediaView === Mt.None ? J : W`
      <anycubic-printercard-media_view
        .hass=${this.hass}
        .language=${this.language}
        .printerEntities=${this.printerEntities}
        .printerEntityIdPart=${this.printerEntityIdPart}
        .mediaView=${this.mediaView}
        .printerArt=${this.printerArt}
        .noCamera=${this.noCamera}
        .camera=${this.camera}
        .isPrinting=${this.isPrinting}
      ></anycubic-printercard-media_view>
    `;
    }
    _renderProgress() {
      if (!isFinite(this.progressPercent) || this.progressPercent < 0) return J;
      const t = Math.max(0, Math.min(100, this.progressPercent)),
        e = ai(this.hass, this.printerEntities, "job_current_layer"),
        i = ai(this.hass, this.printerEntities, "job_total_layers");
      return W`
      <div class="ac-progress">
        <div class="ac-progress-head">
          <span class="ac-progress-pct"
            >${this.round ? Math.round(t) : t}%</span
          >
          ${void 0 !== e && void 0 !== i ? W`<span class="ac-progress-layers"
                >Layer ${e} / ${i}</span
              >` : J}
        </div>
        <div class="ac-progress-track">
          <div
            class="ac-progress-fill"
            style=${Ji({
        width: `${t}%`,
        "background-color": this.statusColor
      })}
          ></div>
        </div>
      </div>
    `;
    }
    _renderStats() {
      return W`
      <anycubic-printercard-stats-component
        .hass=${this.hass}
        .language=${this.language}
        .monitoredStats=${this.monitoredStats}
        .printerEntities=${this.printerEntities}
        .printerEntityIdPart=${this.printerEntityIdPart}
        .progressPercent=${this.progressPercent}
        .showPercent=${!1}
        .round=${this.round}
        .use_24hr=${this.use_24hr}
        .temperatureUnit=${this.temperatureUnit}
      ></anycubic-printercard-stats-component>
    `;
    }
    _renderControls() {
      if (!this.showControls) return J;
      const t = [];
      return this.isPrinting && (t.push(this.isPaused ? this._renderActionButton("Resume", ji, "resume_print") : this._renderActionButton("Pause", Ni, "pause_print")), t.push(this._renderActionButton("Cancel", Ri, "cancel_print", !0))), (this.showSettingsButton || this.isPrinting) && t.push(W`
        <button class="ac-button" @click=${this._openPrintSettingsModal}>
          <ha-svg-icon .path=${"M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"}></ha-svg-icon>
          <span>${this._buttonPrintSettings}</span>
        </button>
      `), t.length ? W`<div class="ac-controls">${t}</div>` : J;
    }
    _renderActionButton(t, e, i, r = !1) {
      const a = ii(this.printerEntities, i),
        n = a ? this.hass.states[a] : void 0,
        s = !a || "unavailable" === (null == n ? void 0 : n.state);
      return W`
      <button
        class="ac-button ${Wi({
        "ac-button-danger": r
      })}"
        .disabled=${s}
        .entityId=${a}
        @click=${this._pressButtonEvent}
      >
        <ha-svg-icon .path=${e}></ha-svg-icon>
        <span>${t}</span>
      </button>
    `;
    }
    _renderMove() {
      return this.showMoveButtons ? W`<div class="ac-move-panel">${this._renderMoveSection()}</div>` : J;
    }
    _renderSections() {
      var t;
      const e = null !== (t = this.sections) && void 0 !== t ? t : [It.Filament],
        i = [];
      return e.includes(It.Filament) && this.hasColorbox && i.push(this._renderSection(It.Filament, "Filament", this._renderFilamentSection())), e.includes(It.Insights) && i.push(this._renderSection(It.Insights, "Insights", this._renderInsightsSection())), i.length ? W`${i}` : J;
    }
    _renderSection(t, e, i) {
      const r = this._openSection === t;
      return W`
      <div class="ac-section">
        <button
          class="ac-section-head"
          aria-expanded=${r ? "true" : "false"}
          .sectionKey=${t}
          @click=${this._toggleSection}
        >
          <span>${e}</span>
          <ha-svg-icon
            class="ac-section-chevron ${Wi({
        "ac-section-chevron-open": r
      })}"
            .path=${Ti}
          ></ha-svg-icon>
        </button>
        ${r ? W`<div class="ac-section-body">${i}</div>` : J}
      </div>
    `;
    }
    _renderFilamentSection() {
      return W`
      <anycubic-printercard-multicolorbox_view
        .hass=${this.hass}
        .language=${this.language}
        .printerEntities=${this.printerEntities}
        .printerEntityIdPart=${this.printerEntityIdPart}
        .box_id=${0}
      ></anycubic-printercard-multicolorbox_view>
      ${this.hasSecondaryColorbox ? W`
            <anycubic-printercard-multicolorbox_view
              .hass=${this.hass}
              .language=${this.language}
              .printerEntities=${this.printerEntities}
              .printerEntityIdPart=${this.printerEntityIdPart}
              .box_id=${1}
            ></anycubic-printercard-multicolorbox_view>
          ` : J}
    `;
    }
    _renderMoveSection() {
      var t, e;
      const i = ii(this.printerEntities, "axis_step"),
        r = i ? this.hass.states[i] : void 0,
        a = "on" === (null === (t = ri(this.hass, this.printerEntities, "axis_moving")) || void 0 === t ? void 0 : t.state),
        n = "on" === (null === (e = ri(this.hass, this.printerEntities, "axis_move_failed")) || void 0 === e ? void 0 : e.state);
      return W`
      ${r ? W`
            <div class="ac-step-segmented">
              ${this._renderStepOptions(i, r)}
            </div>
          ` : J}
      <div class="ac-move">
        <div class="ac-move-col">
          ${this._renderSquareButton("axis_home_all", Fi, "Home all axes")}
          ${this._renderSquareButton("axis_motors_off", Hi, "Release motors")}
        </div>

        <div class="ac-dial">
          ${this._renderWedge("axis_move_y_plus", Oi, "Y+", "up")}
          ${this._renderWedge("axis_move_x_minus", "M14,7L9,12L14,17V7Z", "X-", "left")}
          ${this._renderWedge("axis_move_x_plus", "M10,17L15,12L10,7V17Z", "X+", "right")}
          ${this._renderWedge("axis_move_y_minus", zi, "Y-", "down")}
          ${this._renderDialCentre()}
        </div>

        <div class="ac-move-col">
          ${this._renderSquareButton("axis_move_z_plus", Oi, "Z up", "Z+")}
          ${this._renderSquareButton("axis_home_z", Fi, "Home Z", "", !0)}
          ${this._renderSquareButton("axis_move_z_minus", zi, "Z down", "Z-")}
        </div>
      </div>
      ${a ? W`<p class="ac-note">Moving…</p>` : n ? W`<p class="ac-note ac-note-warn">
              Last move was refused. Z has to be homed on its own before it will
              move.
            </p>` : J}
    `;
    }
    _renderWedge(t, e, i, r) {
      const a = ii(this.printerEntities, t),
        n = a ? this.hass.states[a] : void 0,
        s = !a || "unavailable" === (null == n ? void 0 : n.state);
      return W`
      <button
        class="ac-wedge ac-wedge-${r}"
        .disabled=${s}
        title=${i}
        aria-label=${i}
        .entityId=${a}
        @click=${this._pressButtonEvent}
      >
        <span class="ac-wedge-inner">
          <ha-svg-icon .path=${e}></ha-svg-icon>
          <span class="ac-wedge-label">${i}</span>
        </span>
      </button>
    `;
    }
    _renderDialCentre() {
      const t = ii(this.printerEntities, "axis_home_xy"),
        e = t ? this.hass.states[t] : void 0,
        i = !t || "unavailable" === (null == e ? void 0 : e.state);
      return W`
      <button
        class="ac-dial-centre"
        .disabled=${i}
        title="Home X and Y"
        aria-label="Home X and Y"
        .entityId=${t}
        @click=${this._pressButtonEvent}
      >
        <ha-svg-icon .path=${Fi}></ha-svg-icon>
      </button>
    `;
    }
    _renderSquareButton(t, e, i, r = "", a = !1) {
      const n = ii(this.printerEntities, t),
        s = n ? this.hass.states[n] : void 0,
        o = !n || "unavailable" === (null == s ? void 0 : s.state);
      return W`
      <button
        class="ac-square ${Wi({
        "ac-square-accent": a
      })}"
        .disabled=${o}
        title=${i}
        aria-label=${i}
        .entityId=${n}
        @click=${this._pressButtonEvent}
      >
        ${r ? W`<span class="ac-square-label">${r}</span>` : J}
        <ha-svg-icon .path=${e}></ha-svg-icon>
      </button>
    `;
    }
    _renderStepOptions(t, e) {
      var i;
      return (null !== (i = e.attributes.options) && void 0 !== i ? i : []).map(i => W`
        <button
          class="ac-chip-button ${Wi({
        "ac-chip-button-active": e.state === i
      })}"
          .entityId=${t}
          .option=${i}
          @click=${this._selectOptionEvent}
        >
          ${i}
        </button>
      `);
    }
    _renderInsightsSection() {
      var t;
      const e = null !== (t = this.hass.config.currency) && void 0 !== t ? t : "",
        i = [],
        r = (t, e) => {
          void 0 !== e && i.push({
            label: t,
            value: e
          });
        },
        a = t => {
          const i = ai(this.hass, this.printerEntities, t);
          if (void 0 !== i) {
            if (!e) return i.toFixed(2);
            try {
              return new Intl.NumberFormat(this.hass.language, {
                style: "currency",
                currency: e
              }).format(i);
            } catch (t) {
              return `${i.toFixed(2)} ${e}`;
            }
          }
        },
        n = t => {
          const e = ai(this.hass, this.printerEntities, t);
          return void 0 === e ? void 0 : `${Math.round(e)} g`;
        };
      r("This job", a("job_cost")), r("Last job", a("last_job_cost")), r("Filament spend", a("filament_cost_total")), r("Job needs", n("job_filament_required")), r("Shortfall", n("job_filament_shortfall"));
      const s = ai(this.hass, this.printerEntities, "nozzle_wear_percent");
      r("Nozzle wear", void 0 === s ? void 0 : `${s.toFixed(1)}%`), r("Spools left", n("spool_inventory_remaining"));
      const o = ri(this.hass, this.printerEntities, "job_filament_insufficient");
      return i.length ? W`
      ${"on" === (null == o ? void 0 : o.state) ? W`<p class="ac-note ac-note-warn">
            Not enough filament loaded to finish this job.
          </p>` : J}
      <div class="ac-insights">${this._renderInsightRows(i)}</div>
    ` : W`<p class="ac-note">
        Nothing to report yet. Cost and forecast figures appear once a job has
        run and spool weights are set.
      </p>`;
    }
    _renderInsightRows(t) {
      return t.map(t => W`
        <div class="ac-insight">
          <span class="ac-insight-label">${t.label}</span>
          <span class="ac-insight-value">${t.value}</span>
        </div>
      `);
    }
    _printerAvailability() {
      const t = ri(this.hass, this.printerEntities, "printer_online");
      if ("off" === (null == t ? void 0 : t.state)) return "offline";
      return gi(this.hass, this.printerEntities, this.printerEntityIdPart, "current_status", "unknown").state.toLowerCase();
    }
    _percentComplete() {
      return Number(gi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", -1).state);
    }
    static get styles() {
      return p`
      :host {
        display: block;

        --ac-gap: 12px;
        --ac-radius: 12px;
        --ac-media-background: color-mix(
          in srgb,
          var(--primary-text-color) 8%,
          transparent
        );
        --ac-overlay-background: rgba(0, 0, 0, 0.45);
        /* The tab strip sits on the card itself in the printer view, where a
           translucent scrim has nothing behind it to soften. */
        --ac-overlay-background-solid: rgba(0, 0, 0, 0.72);
        --ac-overlay-hover: rgba(255, 255, 255, 0.14);
        --ac-overlay-active: rgba(255, 255, 255, 0.92);
        --ac-overlay-active-text: #111;
        --ac-overlay-text: #fff;
        --ac-subtle: color-mix(
          in srgb,
          var(--primary-text-color) 6%,
          transparent
        );
        --ac-pressed: color-mix(
          in srgb,
          var(--primary-text-color) 12%,
          transparent
        );
        --ac-border: var(--divider-color, rgba(127, 127, 127, 0.3));
      }

      .ac-printer-card {
        display: block;
        box-sizing: border-box;
        padding: 12px;
        overflow: hidden;
        /* Lets the layout answer to the space the card was actually given,
           rather than to the width of the browser window. */
        container-type: inline-size;
      }

      /* Header ------------------------------------------------------------ */

      .ac-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .ac-header-identity {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        flex: 1 1 auto;
        min-width: 0;
        padding: 4px;
        border: none;
        border-radius: 8px;
        background: transparent;
        cursor: pointer;
        text-align: left;
        color: inherit;
        font: inherit;
      }

      .ac-status-dot {
        flex: 0 0 auto;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      .ac-header-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .ac-header-name {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .ac-header-state {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .ac-header-actions {
        display: flex;
        flex-direction: row;
        gap: 2px;
        flex: 0 0 auto;
      }

      .ac-icon-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 20px;
        transition:
          background-color 150ms ease-in-out,
          color 150ms ease-in-out;
      }

      .ac-icon-button:hover:not(:disabled) {
        background: var(--ac-subtle);
      }

      .ac-icon-button:disabled {
        opacity: 0.5;
        cursor: default;
      }

      .ac-icon-button-on {
        color: var(--state-light-active-color, #fdd835);
      }

      /* Body -------------------------------------------------------------- */

      .ac-body {
        display: flex;
        flex-direction: column;
        gap: var(--ac-gap);
        padding-top: var(--ac-gap);
        max-height: 2400px;
        transition:
          opacity 200ms ease-in-out,
          max-height 250ms ease-in-out;
        overflow: hidden;
      }

      .ac-body-hidden {
        max-height: 0;
        opacity: 0;
        padding-top: 0;
        pointer-events: none;
      }

      .ac-main {
        display: flex;
        flex-direction: column;
        gap: var(--ac-gap);
      }

      .ac-summary {
        display: flex;
        flex-direction: column;
        gap: var(--ac-gap);
        min-width: 0;
      }

      /* Side by side once the card is wide enough to earn it, unless the
         config asked for a stacked layout. */
      @container (min-width: 480px) {
        /* The column ratio itself is set inline from scaleFactor; grid-template
           cannot be assembled from a custom property in plain CSS. It is inert
           while this element is display:flex on a narrow card. */
        .ac-main:not(.ac-main-stacked) {
          display: grid;
          align-items: start;
        }

        .ac-main:not(.ac-main-stacked) .ac-summary {
          justify-content: center;
        }
      }

      /* Progress ---------------------------------------------------------- */

      .ac-progress {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .ac-progress-head {
        display: flex;
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
      }

      .ac-progress-pct {
        font-size: 22px;
        font-weight: 700;
        color: var(--primary-text-color);
        font-variant-numeric: tabular-nums;
      }

      .ac-progress-layers {
        font-size: 12px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      .ac-progress-track {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--ac-subtle);
        overflow: hidden;
      }

      .ac-progress-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 400ms ease-in-out;
      }

      /* Controls ---------------------------------------------------------- */

      .ac-controls {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 8px;
      }

      .ac-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        flex: 1 1 auto;
        min-height: 38px;
        padding: 0 14px;
        border: 1px solid var(--ac-border);
        border-radius: 999px;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition: background-color 150ms ease-in-out;
      }

      .ac-button:hover:not(:disabled) {
        background: var(--ac-subtle);
      }

      .ac-button:disabled {
        opacity: 0.45;
        cursor: default;
      }

      .ac-button-danger {
        color: var(--error-color, #db4437);
        border-color: color-mix(
          in srgb,
          var(--error-color, #db4437) 45%,
          transparent
        );
      }

      /* Sections ---------------------------------------------------------- */

      .ac-section {
        border-top: 1px solid var(--ac-border);
      }

      .ac-section-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 10px 2px;
        border: none;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }

      .ac-section-chevron {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        transition: transform 200ms ease-in-out;
      }

      .ac-section-chevron-open {
        transform: rotate(180deg);
      }

      .ac-section-body {
        padding: 4px 0 12px 0;
      }

      /* Same breathing room the move pad had as a section body, so promoting
         it out of the accordion does not change its spacing. */
      .ac-move-panel {
        padding: 4px 0 12px 0;
      }

      /* Move -------------------------------------------------------------- */

      .ac-chip-button {
        padding: 4px 10px;
        border: 1px solid var(--ac-border);
        border-radius: 999px;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 12px;
        cursor: pointer;
        white-space: nowrap;
        transition:
          background-color 150ms ease-in-out,
          border-color 150ms ease-in-out,
          color 150ms ease-in-out;
      }

      .ac-chip-button:hover:not(.ac-chip-button-active) {
        background: var(--ac-subtle);
      }

      .ac-chip-button-active {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }

      .ac-step-segmented {
        display: flex;
        flex-direction: row;
        gap: 6px;
        margin-bottom: 18px;
      }

      .ac-step-segmented .ac-chip-button {
        flex: 1 1 0;
        min-height: 34px;
        font-size: 13px;
        font-weight: 600;
        border-radius: 10px;
      }

      .ac-move {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      .ac-move-col {
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 0 0 auto;
      }

      .ac-square {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0;
        width: 46px;
        height: 46px;
        padding: 0;
        border: 1px solid var(--ac-border);
        border-radius: 12px;
        background: transparent;
        color: var(--primary-color);
        cursor: pointer;
        --mdc-icon-size: 22px;
        transition:
          background-color 150ms ease-in-out,
          border-color 150ms ease-in-out;
      }

      .ac-square:hover:not(:disabled) {
        background: var(--ac-subtle);
      }

      .ac-square:active:not(:disabled) {
        background: var(--ac-pressed);
      }

      .ac-square:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .ac-square-accent {
        border-color: var(--primary-color);
      }

      .ac-square-label {
        font-size: 10px;
        font-weight: 700;
        line-height: 1;
        color: var(--secondary-text-color);
      }

      /* The XY dial: four quadrants clipped out of one circle, with a home
         button sitting in the middle. */
      .ac-dial {
        position: relative;
        flex: 0 0 auto;
        width: 148px;
        height: 148px;
        border-radius: 50%;
        background: var(--ac-subtle);
        overflow: hidden;
      }

      .ac-wedge {
        position: absolute;
        inset: 0;
        display: flex;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--primary-color);
        cursor: pointer;
        --mdc-icon-size: 16px;
        transition: background-color 150ms ease-in-out;
      }

      .ac-wedge:hover:not(:disabled) {
        background: var(--ac-subtle);
      }

      .ac-wedge:active:not(:disabled) {
        background: var(--ac-pressed);
      }

      .ac-wedge:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .ac-wedge-up {
        clip-path: polygon(0 0, 100% 0, 50% 50%);
        align-items: flex-start;
        justify-content: center;
        padding-top: 10px;
      }

      .ac-wedge-right {
        clip-path: polygon(100% 0, 100% 100%, 50% 50%);
        align-items: center;
        justify-content: flex-end;
        padding-right: 8px;
      }

      .ac-wedge-down {
        clip-path: polygon(0 100%, 100% 100%, 50% 50%);
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 10px;
      }

      .ac-wedge-left {
        clip-path: polygon(0 0, 0 100%, 50% 50%);
        align-items: center;
        justify-content: flex-start;
        padding-left: 8px;
      }

      .ac-wedge-inner {
        display: flex;
        align-items: center;
        gap: 1px;
      }

      .ac-wedge-up .ac-wedge-inner,
      .ac-wedge-down .ac-wedge-inner {
        flex-direction: column;
      }

      .ac-wedge-down .ac-wedge-inner {
        flex-direction: column-reverse;
      }

      .ac-wedge-right .ac-wedge-inner {
        flex-direction: row-reverse;
      }

      .ac-wedge-label {
        font-size: 11px;
        font-weight: 600;
        color: var(--secondary-text-color);
      }

      .ac-dial-centre {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        padding: 0;
        border: 1px solid var(--ac-border);
        border-radius: 50%;
        background: var(
          --ha-card-background,
          var(--card-background-color, #fff)
        );
        color: var(--primary-color);
        cursor: pointer;
        --mdc-icon-size: 22px;
        transition: background-color 150ms ease-in-out;
      }

      .ac-dial-centre:hover:not(:disabled) {
        background: var(--ac-subtle);
      }

      .ac-dial-centre:disabled {
        opacity: 0.35;
        cursor: default;
      }

      /* Insights ---------------------------------------------------------- */

      .ac-insights {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }

      .ac-insight {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--ac-subtle);
      }

      .ac-insight-label {
        font-size: 11px;
        color: var(--secondary-text-color);
      }

      .ac-insight-value {
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        font-variant-numeric: tabular-nums;
      }

      /* Notes ------------------------------------------------------------- */

      .ac-note {
        margin: 8px 0 0 0;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .ac-note-warn {
        color: var(--warning-color, #ffa600);
      }

      @media (max-width: 420px) {
        .ac-move {
          gap: 12px;
        }
      }
    `;
    }
  };
  a([xt(".ac-printer-card")], uo.prototype, "_printerCardContainer", void 0), a([ft()], uo.prototype, "hass", void 0), a([ft()], uo.prototype, "language", void 0), a([ft({
    attribute: "monitored-stats"
  })], uo.prototype, "monitoredStats", void 0), a([ft({
    attribute: "selected-printer-id"
  })], uo.prototype, "selectedPrinterID", void 0), a([ft({
    attribute: "selected-printer-device"
  })], uo.prototype, "selectedPrinterDevice", void 0), a([ft({
    type: Boolean
  })], uo.prototype, "round", void 0), a([ft({
    type: Boolean
  })], uo.prototype, "use_24hr", void 0), a([ft({
    attribute: "show-settings-button",
    type: Boolean
  })], uo.prototype, "showSettingsButton", void 0), a([ft({
    attribute: "always-show",
    type: Boolean
  })], uo.prototype, "alwaysShow", void 0), a([ft({
    attribute: "temperature-unit",
    type: String
  })], uo.prototype, "temperatureUnit", void 0), a([ft({
    attribute: "light-entity-id",
    type: String
  })], uo.prototype, "lightEntityId", void 0), a([ft({
    attribute: "power-entity-id",
    type: String
  })], uo.prototype, "powerEntityId", void 0), a([ft({
    attribute: "camera-entity-id",
    type: String
  })], uo.prototype, "cameraEntityId", void 0), a([ft({
    type: Boolean
  })], uo.prototype, "vertical", void 0), a([ft({
    attribute: "scale-factor"
  })], uo.prototype, "scaleFactor", void 0), a([ft({
    attribute: "slot-colors"
  })], uo.prototype, "slotColors", void 0), a([ft({
    attribute: "media-view"
  })], uo.prototype, "mediaView", void 0), a([ft({
    attribute: "printer-art"
  })], uo.prototype, "printerArt", void 0), a([ft({
    attribute: "no-camera",
    type: Boolean
  })], uo.prototype, "noCamera", void 0), a([ft({
    attribute: "show-controls",
    type: Boolean
  })], uo.prototype, "showControls", void 0), a([ft({
    attribute: "show-move-buttons",
    type: Boolean
  })], uo.prototype, "showMoveButtons", void 0), a([ft({
    attribute: !1
  })], uo.prototype, "sections", void 0), a([yt()], uo.prototype, "isHidden", void 0), a([yt()], uo.prototype, "isPrinting", void 0), a([yt()], uo.prototype, "isPaused", void 0), a([yt()], uo.prototype, "hiddenOverride", void 0), a([yt()], uo.prototype, "hasColorbox", void 0), a([yt()], uo.prototype, "hasSecondaryColorbox", void 0), a([yt()], uo.prototype, "lightIsOn", void 0), a([yt()], uo.prototype, "statusColor", void 0), a([yt()], uo.prototype, "printStateString", void 0), a([yt()], uo.prototype, "printerEntities", void 0), a([yt()], uo.prototype, "printerEntityIdPart", void 0), a([yt()], uo.prototype, "progressPercent", void 0), a([yt()], uo.prototype, "camera", void 0), a([yt()], uo.prototype, "_buttonPrintSettings", void 0), a([yt()], uo.prototype, "_togglingLight", void 0), a([yt()], uo.prototype, "_togglingPower", void 0), a([yt()], uo.prototype, "_openSection", void 0), uo = a([$t("anycubic-printercard-card")], uo);
  let go = class extends bt {
    constructor() {
      super(...arguments), this._toggle_item = () => {
        this.toggle(this.item);
      }, this._reorder_item = t => {
        this._isActive && this.reorder(this.item, t.currentTarget.direction);
      };
    }
    willUpdate(t) {
      super.willUpdate(t), (t.has("selectedItems") || t.has("item")) && (this._isActive = this.selectedItems.includes(this.item));
    }
    update(t) {
      super.update(t), (t.has("_isActive") || t.has("selectedItems") || t.has("unusedItems") || t.has("item")) && (this.style.top = String(this._isActive ? 56 * this.selectedItems.indexOf(this.item) : 56 * (this.selectedItems.length + this.unusedItems.indexOf(this.item))) + "px");
    }
    render() {
      const t = {
        "ac-ui-deselected": !this._isActive
      };
      return W`
      <button class="ac-ui-msr-select" @click=${this._toggle_item}>
        ${this._isActive ? W`<ha-svg-icon .path=${"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"}></ha-svg-icon>` : J}
      </button>
      <p class="ac-ui-msr-itemtext ${Wi(t)}">
        ${this.item}
      </p>
      <div>
        <button
          class="ac-ui-msr-position"
          .direction=${1}
          @click=${this._reorder_item}
        >
          <ha-svg-icon .path=${Ti}></ha-svg-icon>
        </button>
        <button
          class="ac-ui-msr-position"
          .direction=${-1}
          @click=${this._reorder_item}
        >
          <ha-svg-icon .path=${"M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z"}></ha-svg-icon>
        </button>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
        position: absolute;
        top: 0px;
        left: 0px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .ac-ui-msr-itemtext {
        flex-grow: 1;
        font-size: 16px;
        font-weight: bold;
        line-height: 24px;
      }

      .ac-ui-msr-select {
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        border-radius: 8px;
        background-color: rgba(0, 0, 0, 0.1);
        outline: none;
        border: none;
        margin-right: 16px;
        padding: 0px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--primary-text-color);
        cursor: pointer;
      }

      .ac-ui-msr-position {
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        border-radius: 8px;
        background-color: transparent;
        outline: none;
        border: none;
        margin-left: 16px;
        color: var(--primary-text-color);
        cursor: pointer;
      }
    `;
    }
  };
  a([ft()], go.prototype, "item", void 0), a([ft({
    attribute: "selected-items"
  })], go.prototype, "selectedItems", void 0), a([ft({
    attribute: "unused-items"
  })], go.prototype, "unusedItems", void 0), a([ft()], go.prototype, "reorder", void 0), a([ft()], go.prototype, "toggle", void 0), a([yt()], go.prototype, "_isActive", void 0), go = a([$t("anycubic-ui-multi-select-reorder-item")], go);
  let bo = class extends bt {
    constructor() {
      super(...arguments), this._reorder = (t, e) => {
        const i = this._selectedItems.indexOf(t),
          r = i + e;
        if (r < 0 || r > this._selectedItems.length - 1) return;
        const a = this._selectedItems.slice(0),
          n = a[r];
        a[r] = t, a[i] = n, this._setSelectedItems(a);
      }, this._toggle = t => {
        if (this._selectedItems.includes(t)) {
          const e = this._selectedItems.indexOf(t);
          this._setSelectedItems([...this._selectedItems.slice(0, e), ...this._selectedItems.slice(e + 1)]), this._unusedItems = [t, ...this._unusedItems];
        } else {
          const e = this._unusedItems.indexOf(t);
          this._unusedItems = [...this._unusedItems.slice(0, e), ...this._unusedItems.slice(e + 1)], this._setSelectedItems([...this._selectedItems, t]);
        }
      };
    }
    async firstUpdated() {
      this._allOptions = Object.values(this.availableOptions), this._setSelectedItems([...this.initialItems].filter(t => this._allOptions.includes(t))), this._unusedItems = this._allOptions.filter(t => !this.initialItems.includes(t)), this.requestUpdate();
    }
    willUpdate(t) {
      super.willUpdate(t);
    }
    render() {
      const t = {
        height: this._allOptions ? String(56 * this._allOptions.length) + "px" : "0px"
      };
      return this._allOptions ? W`
          <div style=${Ji(t)}>
            ${Fn(this._allOptions, (t, e) => W`
                <anycubic-ui-multi-select-reorder-item
                  .item=${t}
                  .selectedItems=${this._selectedItems}
                  .unusedItems=${this._unusedItems}
                  .reorder=${this._reorder}
                  .toggle=${this._toggle}
                ></anycubic-ui-multi-select-reorder-item>
              `)}
          </div>
        ` : J;
    }
    _setSelectedItems(t) {
      this._selectedItems = t, this.onChange(this._selectedItems);
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
        display: flex;
        flex-direction: column;
        position: relative;
      }
    `;
    }
  };
  a([ft({
    attribute: "available-options"
  })], bo.prototype, "availableOptions", void 0), a([ft({
    attribute: "initial-items"
  })], bo.prototype, "initialItems", void 0), a([ft({
    attribute: "on-change"
  })], bo.prototype, "onChange", void 0), a([yt()], bo.prototype, "_allOptions", void 0), a([yt()], bo.prototype, "_selectedItems", void 0), a([yt()], bo.prototype, "_unusedItems", void 0), bo = a([$t("anycubic-ui-multi-select-reorder")], bo);
  const mo = Ei();
  let _o = class extends bt {
    constructor() {
      super(...arguments), this.configPage = "main", this.availableStats = {}, this.formSchemaMain = [], this.formSchemaColours = [], this.hasColorbox = !1, this.isLCD = !1, this._handlePageSelected = t => {
        const e = t.detail.item.getAttribute("page-name");
        e !== this.configPage && (this.configPage = e);
      }, this._selectedStatsChanged = t => {
        this.cardConfig.monitoredStats = t, this._configChanged(this.cardConfig);
      }, this._formValueChanged = t => {
        this.cardConfig = t.detail.value, this._configChanged(this.cardConfig);
      }, this._computeHelper = t => {
        switch (t.name) {
          case "lightEntityId":
            return this._helperLightEntityId;
          case "powerEntityId":
            return this._helperPowerEntityId;
          case "cameraEntityId":
            return this._helperCameraEntityId;
          default:
            return;
        }
      }, this._computeLabel = t => {
        switch (t.name) {
          case "printer_id":
          default:
            return this._labelPrinter_id;
          case "vertical":
            return this._labelVertical;
          case "round":
            return this._labelRound;
          case "use_24hr":
            return this._labelUse_24hr;
          case "showSettingsButton":
            return this._labelShowSettingsButton;
          case "alwaysShow":
            return this._labelAlwaysShow;
          case "temperatureUnit":
            return this._labelTemperatureUnit;
          case "lightEntityId":
            return this._labelLightEntityId;
          case "powerEntityId":
            return this._labelPowerEntityId;
          case "cameraEntityId":
            return this._labelCameraEntityId;
          case "scaleFactor":
            return this._labelScaleFactor;
          case "slotColors":
            return this._labelSlotColors;
          case "mediaView":
            return this._labelMediaView;
          case "printerArt":
            return this._labelPrinterArt;
          case "showControls":
            return this._labelShowControls;
          case "showMoveButtons":
            return this._labelShowMoveButtons;
          case "sections":
            return this._labelSections;
        }
      }, this._optPrinterArt = t => ln(`card.configure.options.printer_art.${t}`, this.language), this._opt = (t, e) => ln(`card.configure.options.${t}.${e}`, this.language);
    }
    willUpdate(t) {
      var e, i, r;
      super.willUpdate(t), t.has("language") && (this._tabMain = ln("card.configure.tabs.main", this.language), this._tabStats = ln("card.configure.tabs.stats", this.language), this._tabColours = ln("card.configure.tabs.colours", this.language), this._labelPrinter_id = ln("card.configure.labels.printer_id", this.language), this._labelVertical = ln("card.configure.labels.vertical", this.language), this._labelRound = ln("card.configure.labels.round", this.language), this._labelUse_24hr = ln("card.configure.labels.use_24hr", this.language), this._labelShowSettingsButton = ln("card.configure.labels.show_settings_button", this.language), this._labelAlwaysShow = ln("card.configure.labels.always_show", this.language), this._labelTemperatureUnit = ln("card.configure.labels.temperature_unit", this.language), this._labelLightEntityId = ln("card.configure.labels.light_entity_id", this.language), this._labelPowerEntityId = ln("card.configure.labels.power_entity_id", this.language), this._labelCameraEntityId = ln("card.configure.labels.camera_entity_id", this.language), this._helperLightEntityId = ln("card.configure.helpers.light_entity_id", this.language), this._helperPowerEntityId = ln("card.configure.helpers.power_entity_id", this.language), this._helperCameraEntityId = ln("card.configure.helpers.camera_entity_id", this.language), this._labelScaleFactor = ln("card.configure.labels.scale_factor", this.language), this._labelSlotColors = ln("card.configure.labels.slot_colors", this.language), this._labelMediaView = ln("card.configure.labels.media_view", this.language), this._labelShowControls = ln("card.configure.labels.show_controls", this.language), this._labelShowMoveButtons = ln("card.configure.labels.show_move_buttons", this.language), this._labelSections = ln("card.configure.labels.sections", this.language), this._labelPrinterArt = ln("card.configure.labels.printer_art", this.language)), (t.has("hass") || t.has("cardConfig")) && (this.printerEntities = oi(this.hass, this.cardConfig.printer_id), this.printerEntityIdPart = di(this.printerEntities), this.isLCD = (e = this.hass, i = this.printerEntities, r = this.printerEntityIdPart, "Resin" === gi(e, i, r, "current_status").attributes.material_type), this.hasColorbox = "active" === gi(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_spools", "inactive").state, this.availableStats = Object.assign(Object.assign({}, St), Et), this.isLCD ? this.availableStats = Object.assign(Object.assign({}, this.availableStats), Pt) : this.availableStats = Object.assign(Object.assign({}, this.availableStats), kt), this.hasColorbox && (this.availableStats = Object.assign(Object.assign({}, this.availableStats), At))), (t.has("printers") || t.has("language")) && (this.formSchemaMain = this._computeSchemaMain(), this.formSchemaColours = this._computeSchemaColours());
    }
    render() {
      return W`
      <div class="ac-printer-card-configure-cont">
        ${this._renderMenu()} ${this._renderConfMain()}
        ${this._renderConfColours()} ${this._renderConfStats()}
      </div>
    `;
    }
    _renderConfMain() {
      return "main" === this.configPage ? W`
          <div class="ac-printer-card-configure-conf">
            <ha-form
              .hass=${this.hass}
              .data=${this.cardConfig}
              .schema=${this.formSchemaMain}
              .computeLabel=${this._computeLabel}
              .computeHelper=${this._computeHelper}
              @value-changed=${this._formValueChanged}
            ></ha-form>
          </div>
        ` : J;
    }
    _renderConfStats() {
      return "stats" === this.configPage ? W`
          <div class="ac-printer-card-configure-conf">
            <p class="ac-cconf-label">Choose Monitored Stats</p>
            <anycubic-ui-multi-select-reorder
              .availableOptions=${this.availableStats}
              .initialItems=${this.cardConfig.monitoredStats}
              .onChange=${this._selectedStatsChanged}
            ></anycubic-ui-multi-select-reorder>
          </div>
        ` : J;
    }
    _renderConfColours() {
      return "colours" === this.configPage ? W`
          <div class="ac-printer-card-configure-conf">
            <ha-form
              .hass=${this.hass}
              .data=${this.cardConfig}
              .schema=${this.formSchemaColours}
              .computeLabel=${this._computeLabel}
              .computeHelper=${this._computeHelper}
              @value-changed=${this._formValueChanged}
            ></ha-form>
          </div>
        ` : J;
    }
    _renderMenu() {
      return W`
      <div class="header">
        <ha-tabs
          scrollable
          attr-for-selected="page-name"
          .selected=${this.configPage}
          @iron-activate=${this._handlePageSelected}
        >
          <paper-tab page-name="main">${this._tabMain}</paper-tab>
          <paper-tab page-name="stats">${this._tabStats}</paper-tab>
          ${this.hasColorbox ? W`<paper-tab page-name="colours">
                ${this._tabColours}
              </paper-tab>` : J}
        </ha-tabs>
      </div>
    `;
    }
    _configChanged(t) {
      const e = Object.keys(t).filter(e => t[e] !== mo[e]).reduce((e, i) => (e[i] = t[i], e), {});
      qe(this, "config-changed", {
        config: e
      });
    }
    _computeSchemaMain() {
      if (!this.printers) return [];
      return [{
        name: "printer_id",
        selector: {
          select: {
            options: Object.keys(this.printers).map((t, e) => ({
              value: t,
              label: this.printers[t].name
            })),
            mode: "dropdown",
            multiple: !1
          }
        }
      }, {
        name: "vertical",
        selector: {
          boolean: {}
        }
      }, {
        name: "round",
        selector: {
          boolean: {}
        }
      }, {
        name: "use_24hr",
        selector: {
          boolean: {}
        }
      }, {
        name: "temperatureUnit",
        selector: {
          select: {
            options: [{
              value: Ct.C,
              label: `°${Ct.C}`
            }, {
              value: Ct.F,
              label: `°${Ct.F}`
            }],
            mode: "list",
            multiple: !1
          }
        }
      }, {
        name: "alwaysShow",
        selector: {
          boolean: {}
        }
      }, {
        name: "showSettingsButton",
        selector: {
          boolean: {}
        }
      }, {
        name: "scaleFactor",
        selector: {
          select: {
            options: [{
              value: 1,
              label: "1"
            }, {
              value: .75,
              label: "0.75"
            }, {
              value: .5,
              label: "0.5"
            }],
            mode: "list",
            multiple: !1
          }
        }
      }, {
        name: "lightEntityId",
        selector: {
          entity: {
            domain: Ze
          }
        }
      }, {
        name: "powerEntityId",
        selector: {
          entity: {
            domain: Ke
          }
        }
      }, {
        name: "cameraEntityId",
        selector: {
          entity: {
            domain: Ye
          }
        }
      }, {
        name: "mediaView",
        selector: {
          select: {
            options: [{
              value: Mt.Auto,
              label: this._opt("media_view", "auto")
            }, {
              value: Mt.Camera,
              label: this._opt("media_view", "camera")
            }, {
              value: Mt.Preview,
              label: this._opt("media_view", "preview")
            }, {
              value: Mt.Printer,
              label: this._opt("media_view", "printer")
            }, {
              value: Mt.PrinterModel,
              label: this._opt("media_view", "printer_model")
            }, {
              value: Mt.None,
              label: this._opt("media_view", "none")
            }],
            mode: "dropdown",
            multiple: !1
          }
        }
      }, {
        name: "printerArt",
        selector: {
          select: {
            options: [{
              value: Ht.Auto,
              label: this._optPrinterArt(Ht.Auto)
            }, {
              value: Ht.KobraS1,
              label: this._optPrinterArt(Ht.KobraS1)
            }, {
              value: Ht.KobraS1Combo,
              label: this._optPrinterArt(Ht.KobraS1Combo)
            }, {
              value: Ht.Kobra3,
              label: this._optPrinterArt(Ht.Kobra3)
            }, {
              value: Ht.Resin,
              label: this._optPrinterArt(Ht.Resin)
            }, {
              value: Ht.FDM,
              label: this._optPrinterArt(Ht.FDM)
            }],
            mode: "dropdown",
            multiple: !1
          }
        }
      }, {
        name: "showControls",
        selector: {
          boolean: {}
        }
      }, {
        name: "showMoveButtons",
        selector: {
          boolean: {}
        }
      }, {
        name: "sections",
        selector: {
          select: {
            options: [{
              value: It.Filament,
              label: this._opt("sections", "filament")
            }, {
              value: It.Insights,
              label: this._opt("sections", "insights")
            }],
            mode: "list",
            multiple: !0
          }
        }
      }];
    }
    _computeSchemaColours() {
      return this.printers ? [{
        name: "slotColors",
        selector: {
          text: {
            multiple: !0
          }
        }
      }] : [];
    }
    static get styles() {
      return p`
      :host {
        display: block;
      }

      .header {
        color: var(--primary-text-color);
      }

      ha-tabs {
        margin-left: max(env(safe-area-inset-left), 24px);
        margin-right: max(env(safe-area-inset-right), 24px);
        --paper-tabs-selection-bar-color: var(--primary-color);
        text-transform: uppercase;
      }

      .ac-printer-card-configure-conf {
        margin-top: 10px;
      }

      .ac-cconf-label {
        margin-bottom: 4px;
        font-weight: bold;
        font-size: 14px;
      }
    `;
    }
  };
  a([ft()], _o.prototype, "hass", void 0), a([ft()], _o.prototype, "language", void 0), a([ft({
    attribute: "card-config"
  })], _o.prototype, "cardConfig", void 0), a([ft()], _o.prototype, "printers", void 0), a([yt()], _o.prototype, "configPage", void 0), a([yt()], _o.prototype, "availableStats", void 0), a([yt()], _o.prototype, "formSchemaMain", void 0), a([yt()], _o.prototype, "formSchemaColours", void 0), a([yt()], _o.prototype, "printerEntities", void 0), a([yt()], _o.prototype, "printerEntityIdPart", void 0), a([yt()], _o.prototype, "hasColorbox", void 0), a([yt()], _o.prototype, "isLCD", void 0), a([yt()], _o.prototype, "_tabMain", void 0), a([yt()], _o.prototype, "_tabStats", void 0), a([yt()], _o.prototype, "_tabColours", void 0), a([yt()], _o.prototype, "_labelPrinter_id", void 0), a([yt()], _o.prototype, "_labelVertical", void 0), a([yt()], _o.prototype, "_labelRound", void 0), a([yt()], _o.prototype, "_labelUse_24hr", void 0), a([yt()], _o.prototype, "_labelShowSettingsButton", void 0), a([yt()], _o.prototype, "_labelAlwaysShow", void 0), a([yt()], _o.prototype, "_labelTemperatureUnit", void 0), a([yt()], _o.prototype, "_labelLightEntityId", void 0), a([yt()], _o.prototype, "_labelPowerEntityId", void 0), a([yt()], _o.prototype, "_labelCameraEntityId", void 0), a([yt()], _o.prototype, "_helperLightEntityId", void 0), a([yt()], _o.prototype, "_helperPowerEntityId", void 0), a([yt()], _o.prototype, "_helperCameraEntityId", void 0), a([yt()], _o.prototype, "_labelScaleFactor", void 0), a([yt()], _o.prototype, "_labelSlotColors", void 0), a([yt()], _o.prototype, "_labelMediaView", void 0), a([yt()], _o.prototype, "_labelShowControls", void 0), a([yt()], _o.prototype, "_labelShowMoveButtons", void 0), a([yt()], _o.prototype, "_labelSections", void 0), a([yt()], _o.prototype, "_labelPrinterArt", void 0), _o = a([$t("anycubic-printercard-configure")], _o);
  const vo = ["camera"],
    fo = ["light", "switch"],
    yo = ["switch"];
  function wo(t, e) {
    return "boolean" == typeof t ? t : e;
  }
  function xo(t) {
    return void 0 === t ? "—" : `${Math.round(t)}`;
  }
  function $o(t) {
    return !t || t.length < 3 ? "rgb(150, 155, 160)" : `rgb(${Math.round(t[0])}, ${Math.round(t[1])}, ${Math.round(t[2])})`;
  }
  function Eo(t) {
    return String(t).padStart(2, "0");
  }
  let Co = class extends bt {
    constructor() {
      super(...arguments), this.config = {}, this._language = "en", this._printerEntities = {}, this._cameraActive = !1, this._cameraPosterFailed = !1, this._previewFailed = !1, this._isFullscreen = !1, this._cancelArmed = !1, this._lightBusy = !1, this._taskDetailsOpen = !1, this._devicePage = 0, this._onPressButtonClick = t => {
        const e = t.currentTarget;
        this._pressButton(e.entityId);
      }, this._onTileClick = t => {
        const e = t.currentTarget;
        this._showMoreInfo(e.targetEntityId);
      }, this._onStepClick = t => {
        const e = t.currentTarget;
        e.option && this._selectOption(e.targetEntityId, e.option);
      }, this._onSpeedModeChange = t => {
        const e = t.currentTarget;
        this._selectOption(e.dataset.entityId, e.value);
      }, this._onLightClick = t => {
        if (!t || this._lightBusy) return;
        this._lightBusy = !0;
        const e = () => {
          this._lightBusy = !1;
        };
        this.hass.callService("homeassistant", "toggle", {
          entity_id: t
        }).then(e, e);
      }, this._onCancelClick = t => {
        const e = t.currentTarget;
        if (e.entityId) {
          if (!this._cancelArmed) return this._cancelArmed = !0, "number" == typeof this._cancelTimer && window.clearTimeout(this._cancelTimer), void (this._cancelTimer = window.setTimeout(() => {
            this._cancelArmed = !1;
          }, 4e3));
          this._cancelArmed = !1, "number" == typeof this._cancelTimer && window.clearTimeout(this._cancelTimer), this._pressButton(e.entityId);
        }
      }, this._onFullscreenChange = () => {
        this._isFullscreen = !!this._cameraBox && document.fullscreenElement === this._cameraBox;
      }, this._onPowerClick = () => {
        this._toggleEntity(this.config.powerEntityId);
      }, this._onPreviewError = () => {
        this._previewFailed = !0;
      }, this._openTaskDetails = () => {
        this._taskDetailsOpen = !0;
      }, this._closeTaskDetails = () => {
        this._taskDetailsOpen = !1;
      }, this._stopClick = t => {
        t.stopPropagation();
      }, this._onLightTileClick = () => {
        this._onLightClick(this._lightEntityId());
      }, this._onDevicePrev = () => {
        this._devicePage = Math.max(0, this._devicePage - 1);
      }, this._onDeviceNext = () => {
        const t = 1 + this._aceDevices().length;
        this._devicePage = Math.min(t - 1, this._devicePage + 1);
      }, this._onDeviceDot = t => {
        const e = t.currentTarget;
        "number" == typeof e.pageIndex && (this._devicePage = e.pageIndex);
      }, this._onCameraPick = t => {
        const e = t.currentTarget;
        e.cameraEntityId && (this._cameraPick = e.cameraEntityId, this._cameraPosterFailed = !1);
      }, this._onCameraPosterError = () => {
        this._cameraPosterFailed = !0;
      }, this._onSpoolClick = t => {
        const e = t.currentTarget;
        e.spool && "number" == typeof e.boxId && "number" == typeof e.spoolIndex && this._editSpool(e.boxId, e.spoolIndex, e.spool);
      }, this._onDryingSettingsClick = t => {
        const e = t.currentTarget;
        "number" == typeof e.boxId && this._openDryingModal(e.boxId);
      }, this._onDryingToggleClick = t => {
        const e = t.currentTarget;
        "number" == typeof e.boxId && this._toggleDrying(e.boxId);
      }, this._startCamera = () => {
        const t = this._selectedCamera(ni(this.hass, this._printerEntities));
        !t || t.isCloud && !window.isSecureContext || (this._cameraActive = !0);
      }, this._stopCamera = () => {
        this._cameraActive = !1;
      }, this._toggleFullscreen = () => {
        const t = this._cameraBox;
        t && (document.fullscreenElement ? document.exitFullscreen() : t.requestFullscreen());
      }, this._editSpool = (t, e, i) => {
        qe(this._root, "ac-mcb-modal", {
          modalOpen: !0,
          box_id: t,
          spool_index: e,
          material_type: i.material_type,
          color: i.color
        });
      }, this._openDryingModal = t => {
        qe(this._root, "ac-mcbdry-modal", {
          modalOpen: !0,
          box_id: t
        });
      };
    }
    connectedCallback() {
      super.connectedCallback(), document.addEventListener("fullscreenchange", this._onFullscreenChange);
    }
    disconnectedCallback() {
      document.removeEventListener("fullscreenchange", this._onFullscreenChange), "number" == typeof this._cancelTimer && window.clearTimeout(this._cancelTimer), super.disconnectedCallback();
    }
    setConfig(t) {
      this.config = Object.assign({}, t);
    }
    async firstUpdated() {
      this._printers = ei(this.hass), this._syncSelectedPrinter();
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("hass") && this.hass.language && this.hass.language !== this._language && (this._language = this.hass.language), t.has("hass") && !this._printers && (this._printers = ei(this.hass)), t.has("config") && void 0 !== t.get("config") && (this._cameraPick = void 0, this._cameraPosterFailed = !1, this._previewFailed = !1, this._cameraActive = wo(this.config.cameraAutoStart, !1), this._taskDetailsOpen = !1), (t.has("config") || t.has("hass")) && this._syncSelectedPrinter();
    }
    _syncSelectedPrinter() {
      var t;
      const e = null !== (t = this._printers) && void 0 !== t ? t : ei(this.hass),
        i = [this.config.printer_id, this._selectedPrinterID, Object.keys(e)[0]].find(t => !!t && t in e),
        r = i !== this._selectedPrinterID;
      if (!r && this.hass.entities === this._entitiesRef) return;
      this._entitiesRef = this.hass.entities;
      const a = i ? oi(this.hass, i) : {};
      r && (this._selectedPrinterID = i, this._selectedPrinterDevice = i ? e[i] : void 0, this._cameraPick = void 0, this._cameraActive = wo(this.config.cameraAutoStart, !1), this._cameraPosterFailed = !1, this._previewFailed = !1, this._cancelArmed = !1, this._taskDetailsOpen = !1, this._devicePage = 0), (r || Object.keys(a).length !== Object.keys(this._printerEntities).length) && (this._printerEntities = a, this._printerEntityIdPart = di(a));
    }
    _entityId(t) {
      return ii(this._printerEntities, t);
    }
    _stateFor(t) {
      return t ? this.hass.states[t] : void 0;
    }
    _stateObj(t) {
      return ri(this.hass, this._printerEntities, t);
    }
    _float(t) {
      return ai(this.hass, this._printerEntities, t);
    }
    _isOn(t) {
      var e;
      return "on" === (null === (e = this._stateObj(t)) || void 0 === e ? void 0 : e.state);
    }
    _jobState() {
      var t, e, i;
      const r = gi(this.hass, this._printerEntities, this._printerEntityIdPart, "job_state", "unknown").state.toLowerCase(),
        a = (null !== (e = null === (t = this._stateObj("current_status")) || void 0 === t ? void 0 : t.state) && void 0 !== e ? e : "").toLowerCase(),
        n = null === (i = this._stateObj("printer_online")) || void 0 === i ? void 0 : i.state,
        s = t => !!t && "unknown" !== t && "unavailable" !== t;
      return s(r) ? "idle" === r && s(a) && "idle" !== a && "free" !== a ? a : r : s(a) ? a : "off" === n ? "offline" : "on" === n ? "idle" : "unknown";
    }
    _isPaused() {
      return this._isOn("job_is_paused") || "paused" === this._jobState();
    }
    _jobInProgress() {
      const t = this._jobState();
      return this._isOn("job_in_progress") || mi(t) || "busy" === t;
    }
    _statusColor() {
      return _i(this._jobState());
    }
    _statusText() {
      return Qe(this._jobState());
    }
    _pressButton(t) {
      t && this.hass.callService("button", "press", {
        entity_id: t
      });
    }
    _selectOption(t, e) {
      t && this.hass.callService("select", "select_option", {
        entity_id: t,
        option: e
      });
    }
    _showMoreInfo(t) {
      t && qe(this, "hass-more-info", {
        entityId: t
      });
    }
    _toggleEntity(t) {
      t && this.hass.callService("homeassistant", "toggle", {
        entity_id: t
      });
    }
    _selectedCamera(t) {
      if (this._cameraPick) {
        const e = t.find(t => t.entity_id === this._cameraPick);
        if (e) return e;
      }
      return si(t, this.config.cameraEntityId);
    }
    _toggleDrying(t) {
      var e;
      const i = 1 === t ? "secondary_" : "",
        r = "on" === (null === (e = this._stateObj(`${i}dry_status_is_drying`)) || void 0 === e ? void 0 : e.state),
        a = this._entityId(`${i}${r ? "drying_stop" : "drying_start"}`),
        n = this._stateFor(a);
      a && n && "unavailable" !== n.state ? this._pressButton(a) : this._openDryingModal(t);
    }
    _spools(t) {
      const e = 1 === t ? "secondary_" : "",
        i = gi(this.hass, this._printerEntities, this._printerEntityIdPart, `${e}ace_spools`, "inactive", {
          spool_info: []
        }).attributes.spool_info;
      return Array.isArray(i) ? i : [];
    }
    _acePresent(t) {
      const e = 1 === t ? "secondary_" : "";
      return "active" === gi(this.hass, this._printerEntities, this._printerEntityIdPart, `${e}ace_spools`, "inactive").state || this._spools(t).length > 0;
    }
    _lightEntityId() {
      var t;
      return null !== (t = this._entityId("printer_light")) && void 0 !== t ? t : this.config.lightEntityId;
    }
    _formatEta() {
      var t;
      const e = null === (t = this._stateObj("job_eta")) || void 0 === t ? void 0 : t.state;
      if (!e || "unknown" === e || "unavailable" === e) return "--";
      const i = new Date(e);
      if (isNaN(i.getTime())) return e;
      const r = wo(this.config.use_24hr, !0),
        a = `${Eo(i.getMonth() + 1)}-${Eo(i.getDate())}`;
      if (r) return `${a} ${Eo(i.getHours())}:${Eo(i.getMinutes())}`;
      const n = i.getHours() % 12 || 12,
        s = i.getHours() >= 12 ? "PM" : "AM";
      return `${a} ${n}:${Eo(i.getMinutes())} ${s}`;
    }
    _formatRemaining() {
      const t = this._float("job_time_remaining");
      return void 0 === t ? "--" : fi(60 * t, !1);
    }
    _unitFor(...t) {
      var e;
      for (const i of t) {
        const t = null === (e = this._stateObj(i)) || void 0 === e ? void 0 : e.attributes.unit_of_measurement;
        if (t) return t;
      }
      return "°C";
    }
    _formatTemp(t) {
      const e = this._float(t);
      if (void 0 === e) return "—";
      return `${wo(this.config.round, !0) ? Math.round(e) : e}${this._unitFor(t)}`;
    }
    _targetTemp(t, e) {
      var i;
      const r = null !== (i = this._float(t)) && void 0 !== i ? i : this._float(e);
      if (void 0 === r) return "—";
      return `${wo(this.config.round, !0) ? Math.round(r) : r}${this._unitFor(t, e)}`;
    }
    _formatPercent(t) {
      const e = this._float(t);
      return void 0 === e ? "—" : `${Math.round(e)}%`;
    }
    _panel(t, e, i, r) {
      return W`
      <section class="wb-panel wb-panel-${t}">
        <div class="wb-panel-head">
          <h3 class="wb-panel-title">
            ${ln(`card.workbench.panels.${e}`, this._language)}
          </h3>
          ${null != r ? r : J}
        </div>
        <div class="wb-panel-body">${i}</div>
      </section>
    `;
    }
    render() {
      if (!this._selectedPrinterID) return W`
        <ha-card class="wb-card">
          <div class="wb-root">
            <div class="wb-empty">
              ${ln("card.workbench.no_printer", this._language)}
            </div>
          </div>
        </ha-card>
      `;
      const t = wo(this.config.showPrintTask, !0),
        e = wo(this.config.showControl, !0),
        i = wo(this.config.showDeviceInfo, !0),
        r = wo(this.config.showCamera, !0),
        a = wo(this.config.showMaterial, !0),
        n = wo(this.config.showAxisMove, !0);
      return W`
      <ha-card class="wb-card">
        <div class="wb-root">
          ${this._renderHeader()}
          <div class="wb-grid">
            ${t ? this._renderPrintTask() : J}
            ${e ? this._renderControl() : J}
            ${i ? this._renderDeviceInfo() : J}
            ${r && !this.config.noCamera ? this._renderCamera() : J}
            ${a ? this._renderMaterial() : J}
            ${n ? this._renderAxisMove() : J}
          </div>
          <anycubic-printercard-multicolorbox_modal_spool
            .hass=${this.hass}
            .language=${this._language}
            .selectedPrinterDevice=${this._selectedPrinterDevice}
            .slotColors=${this.config.slotColors}
          ></anycubic-printercard-multicolorbox_modal_spool>
          <anycubic-printercard-multicolorbox_modal_drying
            .hass=${this.hass}
            .language=${this._language}
            .selectedPrinterDevice=${this._selectedPrinterDevice}
            .printerEntities=${this._printerEntities}
            .printerEntityIdPart=${this._printerEntityIdPart}
          ></anycubic-printercard-multicolorbox_modal_drying>
          ${this._taskDetailsOpen ? this._renderTaskDetails() : J}
        </div>
      </ha-card>
    `;
    }
    _renderHeader() {
      var t, e;
      return W`
      <div class="wb-header">
        <div class="wb-header-identity">
          <span
            class="wb-status-dot"
            style=${Ji({
        "background-color": this._statusColor()
      })}
          ></span>
          <span class="wb-header-name">
            ${null !== (e = null === (t = this._selectedPrinterDevice) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : "Anycubic printer"}
          </span>
          <span class="wb-header-state">${this._statusText()}</span>
        </div>
        <div class="wb-header-actions">
          ${this.config.powerEntityId ? W`
                <button
                  class="wb-icon-button"
                  type="button"
                  title=${ln("card.workbench.power", this._language)}
                  aria-label=${ln("card.workbench.power", this._language)}
                  @click=${this._onPowerClick}
                >
                  <ha-svg-icon .path=${Ui}></ha-svg-icon>
                </button>
              ` : J}
        </div>
      </div>
    `;
    }
    _renderPrintTask() {
      const t = gi(this.hass, this._printerEntities, this._printerEntityIdPart, "job_name", "").state,
        e = !!t && "unavailable" !== t && "unknown" !== t,
        i = e ? t : "",
        r = this._float("job_progress"),
        a = "number" == typeof r && isFinite(r) ? Math.max(0, Math.min(100, r)) : 0,
        n = this._float("job_current_layer"),
        s = this._float("job_total_layers"),
        o = this._jobInProgress(),
        l = this._isPaused(),
        c = ui(this.hass, this._printerEntities, this._printerEntityIdPart, "job_preview"),
        d = !!c && !this._previewFailed,
        h = l ? "resume_print" : "pause_print",
        p = ln(l ? "card.workbench.print_task.resume" : "card.workbench.print_task.pause", this._language),
        u = this._cancelArmed ? ln("card.workbench.print_task.confirm_stop", this._language) : ln("card.workbench.print_task.stop", this._language),
        g = W`
      <div class="wb-task-head">
        <div class="wb-task-thumb">
          ${d ? W`<img
                src=${c}
                alt=${ln("card.workbench.camera.preview_alt", this._language)}
                @error=${this._onPreviewError}
              />` : W`<ha-svg-icon .path=${"M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"}></ha-svg-icon>`}
        </div>
        <div class="wb-task-info">
          <div class="wb-task-name">
            ${e ? i : ln("card.workbench.print_task.no_job", this._language)}
          </div>
          <div class="wb-task-meta">
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${ln("card.workbench.print_task.layers", this._language)}</span
              >
              <span class="wb-meta-value"
                >${"number" == typeof n ? Math.round(n) : "--"}
                /
                ${"number" == typeof s ? Math.round(s) : "--"}</span
              >
            </div>
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${ln("card.workbench.print_task.remaining", this._language)}</span
              >
              <span class="wb-meta-value">${this._formatRemaining()}</span>
            </div>
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${ln("card.workbench.print_task.eta", this._language)}</span
              >
              <span class="wb-meta-value">${this._formatEta()}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="wb-task-progress">
        <div class="wb-task-status-row">
          <span class="wb-task-state">${this._statusText()}…</span>
        </div>
        <div class="wb-progress-track">
          <div
            class="wb-progress-fill"
            style=${Ji({
          width: `${a}%`
        })}
          ></div>
        </div>
        <div class="wb-task-footer">
          <span class="wb-task-pct">${Math.round(a)}%</span>
          <div class="wb-task-actions">
            ${o ? W`
                  <button
                    class="wb-action-btn wb-action-accent"
                    type="button"
                    .disabled=${!this._entityId(h)}
                    .entityId=${this._entityId(h)}
                    @click=${this._onPressButtonClick}
                  >
                    <ha-svg-icon
                      .path=${l ? ji : Ni}
                    ></ha-svg-icon>
                    <span>${p}</span>
                  </button>
                  <button
                    class="wb-action-btn wb-action-danger ${Wi({
          "wb-action-armed": this._cancelArmed
        })}"
                    type="button"
                    .disabled=${!this._entityId("cancel_print")}
                    .entityId=${this._entityId("cancel_print")}
                    @click=${this._onCancelClick}
                  >
                    <ha-svg-icon .path=${Ri}></ha-svg-icon>
                    <span>${u}</span>
                  </button>
                ` : J}
          </div>
        </div>
      </div>
    `,
        b = W`
      <button
        class="wb-panel-action"
        type="button"
        title=${ln("card.workbench.task_details.title", this._language)}
        aria-label=${ln("card.workbench.task_details.title", this._language)}
        @click=${this._openTaskDetails}
      >
        <ha-svg-icon .path=${Mi}></ha-svg-icon>
      </button>
    `;
      return this._panel("print", "print_task", g, b);
    }
    _attr(t, e) {
      const i = t[e];
      return "string" == typeof i && i.length || "number" == typeof i && isFinite(i) ? i : void 0;
    }
    _attrNumber(t, e) {
      const i = t[e];
      if ("number" == typeof i && isFinite(i)) return i;
      if ("string" == typeof i && "" !== i.trim()) {
        const t = Number(i.replace("%", "").replace("mm", "").trim());
        return isNaN(t) ? void 0 : t;
      }
    }
    _detailRow(t, e) {
      return e ? W`<div class="wb-detail-row">
          <span>${t}</span><span>${e}</span>
        </div>` : J;
    }
    _renderTaskDetails() {
      var t, e;
      const i = gi(this.hass, this._printerEntities, this._printerEntityIdPart, "job_name", "").state,
        r = !!i && "unavailable" !== i && "unknown" !== i,
        a = null !== (e = null === (t = this._stateObj("job_name")) || void 0 === t ? void 0 : t.attributes) && void 0 !== e ? e : {},
        n = this._attr(a, "file_name"),
        s = "string" == typeof n ? n : r ? i : ln("card.workbench.print_task.no_job", this._language),
        o = this._float("job_progress"),
        l = "number" == typeof o && isFinite(o) ? Math.max(0, Math.min(100, o)) : 0,
        c = this._float("job_current_layer"),
        d = this._float("job_total_layers"),
        h = a.model_size_mm;
      let p;
      if (Array.isArray(h) && h.length >= 3) {
        const t = h.slice(0, 3).map(t => Number(t));
        t.every(t => !isNaN(t)) && (p = `${t.map(t => Number(t.toFixed(2))).join(" × ")} mm`);
      }
      const u = this._attrNumber(a, "print_total_time_minutes"),
        g = "number" == typeof u ? fi(60 * u, !1) : "string" == typeof this._attr(a, "print_total_time_dhm") ? String(this._attr(a, "print_total_time_dhm")) : this._formatRemaining(),
        b = this._attrNumber(a, "estimated_filament"),
        m = null != b ? b : this._attrNumber(a, "print_supplies_usage");
      let _;
      if ("number" == typeof m) {
        const t = .002982 * m;
        _ = `${Math.round(m)} mm (≈ ${t.toFixed(1)} g)`;
      }
      const v = a.filament_types,
        f = Array.isArray(v) ? v.map(t => String(t)).filter(t => t.length > 0) : [],
        y = f.map(t => {
          const e = 1 === f.length && "number" == typeof m ? ` | ${(.002982 * m).toFixed(1)} g` : "";
          return W`<span class="wb-filament-chip">${t}${e}</span>`;
        }),
        w = this._attr(a, "layer_height"),
        x = this._attr(a, "fill_density"),
        $ = this._attr(a, "brim_type"),
        E = this._attr(a, "slicer"),
        C = this._attr(a, "printer_profile"),
        S = this._attrNumber(a, "bed_temperature"),
        k = this._attrNumber(a, "nozzle_temperature"),
        A = this._attrNumber(a, "travel_speed"),
        P = this._float("fan_speed_pct"),
        T = this._float("print_speed_pct"),
        M = [this._detailRow(ln("card.workbench.task_details.layer_height", this._language), void 0 !== w ? `${w} mm` : void 0), this._detailRow(ln("card.workbench.task_details.infill", this._language), void 0 !== x ? /%$/.test(String(x)) ? String(x) : `${String(x)}%` : void 0), this._detailRow(ln("card.workbench.task_details.brim_type", this._language), void 0 !== $ ? String($) : void 0), this._detailRow(ln("card.workbench.task_details.slicer", this._language), void 0 !== E ? String(E) : void 0), this._detailRow(ln("card.workbench.task_details.printer_profile", this._language), void 0 !== C ? String(C) : void 0)].filter(t => t !== J),
        H = [this._detailRow(ln("card.workbench.task_details.hotbed", this._language), "number" == typeof S ? `${Math.round(S)}°C` : void 0), this._detailRow(ln("card.workbench.task_details.nozzle", this._language), "number" == typeof k ? `${Math.round(k)}°C` : void 0), this._detailRow(ln("card.workbench.task_details.cooling_fan", this._language), "number" == typeof P ? `${Math.round(P)}%` : void 0)].filter(t => t !== J),
        I = [this._detailRow(ln("card.workbench.task_details.travel_speed", this._language), "number" == typeof A ? `${Math.round(A)} mm/s` : void 0), this._detailRow(ln("card.workbench.task_details.print_speed", this._language), "number" == typeof T ? `${Math.round(T)}%` : void 0)].filter(t => t !== J),
        L = M.length > 0 || H.length > 0 || I.length > 0;
      return W`
      <div class="wb-modal-backdrop" @click=${this._closeTaskDetails}>
        <div
          class="wb-modal"
          role="dialog"
          aria-modal="true"
          @click=${this._stopClick}
        >
          <div class="wb-modal-head">
            <span
              >${ln("card.workbench.task_details.title", this._language)}</span
            >
            <button
              class="wb-modal-close"
              type="button"
              aria-label=${ln("card.workbench.task_details.close", this._language)}
              @click=${this._closeTaskDetails}
            >
              <ha-svg-icon .path=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"}></ha-svg-icon>
            </button>
          </div>
          <div class="wb-modal-grid">
            <div class="wb-modal-col">
              <div class="wb-detail-job">
                <div class="wb-detail-file">
                  <ha-svg-icon .path=${Li}></ha-svg-icon>
                  <span>${s}</span>
                </div>
                <div class="wb-detail-job-meta">
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${ln("card.workbench.print_task.layers", this._language)}</span
                    >
                    <span class="wb-meta-value"
                      >${"number" == typeof c ? Math.round(c) : "--"}
                      /
                      ${"number" == typeof d ? Math.round(d) : "--"}</span
                    >
                  </div>
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${ln("card.workbench.print_task.remaining", this._language)}</span
                    >
                    <span class="wb-meta-value"
                      >${this._formatRemaining()}</span
                    >
                  </div>
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${ln("card.workbench.print_task.eta", this._language)}</span
                    >
                    <span class="wb-meta-value">${this._formatEta()}</span>
                  </div>
                </div>
                <div class="wb-task-progress">
                  <div class="wb-task-status-row">
                    <span class="wb-task-state">${this._statusText()}…</span>
                  </div>
                  <div class="wb-progress-track">
                    <div
                      class="wb-progress-fill"
                      style=${Ji({
        width: `${l}%`
      })}
                    ></div>
                  </div>
                  <div class="wb-task-footer">
                    <span class="wb-task-pct">${Math.round(l)}%</span>
                  </div>
                </div>
              </div>

              <div class="wb-detail-box">
                <div class="wb-detail-title">
                  <ha-svg-icon .path=${Li}></ha-svg-icon>
                  <span
                    >${ln("card.workbench.task_details.file_information", this._language)}</span
                  >
                </div>
                ${this._detailRow(ln("card.workbench.task_details.dimensions", this._language), p)}
                ${this._detailRow(ln("card.workbench.task_details.layers", this._language), "number" == typeof d ? String(Math.round(d)) : void 0)}
                ${this._detailRow(ln("card.workbench.task_details.estimated_time", this._language), g)}
                ${this._detailRow(ln("card.workbench.task_details.estimated_consumption", this._language), _)}
                ${y.length ? W`<div class="wb-filament-chips">${y}</div>` : J}
              </div>
            </div>

            <div class="wb-detail-box">
              <div class="wb-detail-title">
                <ha-svg-icon .path=${Li}></ha-svg-icon>
                <span
                  >${ln("card.workbench.task_details.parameters", this._language)}</span
                >
              </div>
              ${L ? W`
                    ${M.length ? W`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${ln("card.workbench.task_details.basic", this._language)}
                          </div>
                          ${M}
                        </div>` : J}
                    ${H.length ? W`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${ln("card.workbench.task_details.temperature", this._language)}
                          </div>
                          ${H}
                        </div>` : J}
                    ${I.length ? W`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${ln("card.workbench.task_details.speed", this._language)}
                          </div>
                          ${I}
                        </div>` : J}
                  ` : W`<p class="wb-hint">
                    ${ln("card.workbench.task_details.no_details", this._language)}
                  </p>`}
            </div>
          </div>
        </div>
      </div>
    `;
    }
    _renderTile(t, e, i, r = {}) {
      const a = !!r.targetEntityId && !r.disabled,
        n = Wi({
          "wb-tile-wide": !!r.wide,
          "wb-tile-clickable": a,
          "wb-tile-active": !!r.active
        });
      return W`
      <button
        class="wb-tile ${n}"
        type="button"
        .disabled=${!a}
        .targetEntityId=${r.targetEntityId}
        @click=${this._onTileClick}
      >
        <span class="wb-tile-top">
          <ha-svg-icon .path=${t}></ha-svg-icon>
          <span class="wb-tile-label">${e}</span>
        </span>
        <span class="wb-tile-value">${i}</span>
      </button>
    `;
    }
    _renderControl() {
      var t;
      const e = this._entityId("set_target_nozzle_temp"),
        i = this._entityId("set_target_hotbed_temp"),
        r = this._lightEntityId(),
        a = this._stateFor(r),
        n = "on" === (null == a ? void 0 : a.state),
        s = !!r && !!a && "unavailable" !== a.state,
        o = `${this._formatTemp("curr_nozzle_temp")} / ${this._targetTemp("target_nozzle_temp", "set_target_nozzle_temp")}`,
        l = `${this._formatTemp("curr_hotbed_temp")} / ${this._targetTemp("target_hotbed_temp", "set_target_hotbed_temp")}`,
        c = this._entityId("set_speed_mode"),
        d = this._stateFor(c),
        h = null !== (t = null == d ? void 0 : d.attributes.options) && void 0 !== t ? t : [],
        p = null == d ? void 0 : d.state,
        u = !!c && !!d && "unavailable" !== d.state && h.length > 0,
        g = W`
      <div class="wb-control-grid">
        ${this._renderTile("M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z", ln("card.workbench.control.nozzle", this._language), o, {
          targetEntityId: null != e ? e : this._entityId("curr_nozzle_temp")
        })}
        ${this._renderTile(Gi, ln("card.workbench.control.hotbed", this._language), l, {
          targetEntityId: null != i ? i : this._entityId("curr_hotbed_temp")
        })}
        <button
          class="wb-tile wb-tile-clickable ${Wi({
          "wb-tile-active": n
        })}"
          type="button"
          .disabled=${!s || this._lightBusy}
          @click=${this._onLightTileClick}
        >
          <span class="wb-tile-top">
            <ha-svg-icon
              .path=${n ? Di : Bi}
            ></ha-svg-icon>
            <span class="wb-tile-label"
              >${ln("card.workbench.control.box_light", this._language)}</span
            >
          </span>
          <span class="wb-tile-toggle">
            <span class="wb-tile-value"
              >${ln(n ? "card.workbench.control.on" : "card.workbench.control.off", this._language)}</span
            >
            <span class="wb-switch ${Wi({
          on: n
        })}"
              ><span class="wb-switch-knob"></span
            ></span>
          </span>
        </button>
        ${this._renderTile(Ii, ln("card.workbench.control.model_fan", this._language), this._formatPercent("fan_speed_pct"), {
          targetEntityId: this._entityId("set_fan_speed_pct")
        })}
        ${this._renderTile("M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z", ln("card.workbench.control.aux_fan", this._language), this._formatPercent("aux_fan_speed_pct"), {
          targetEntityId: this._entityId("set_aux_fan_speed_pct")
        })}
        ${this._renderTile(Ii, ln("card.workbench.control.circulation", this._language), this._formatPercent("box_fan_level"), {
          targetEntityId: this._entityId("set_box_fan_level")
        })}
        ${this._renderTile(Gi, ln("card.workbench.control.chamber", this._language), this._formatTemp("chamber_temperature"))}
        <div class="wb-tile wb-tile-wide wb-speed-tile">
          <span class="wb-tile-top">
            <ha-svg-icon .path=${"M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z"}></ha-svg-icon>
            <span class="wb-tile-label"
              >${ln("card.workbench.control.speed_mode", this._language)}</span
            >
          </span>
          <select
            class="wb-speed-select"
            data-entity-id=${null != c ? c : ""}
            .disabled=${!u}
            .value=${u && null != p ? p : ""}
            @change=${this._onSpeedModeChange}
          >
            ${u ? h.map(t => W`
                    <option value=${t} .selected=${t === p}>
                      ${t}
                    </option>
                  `) : W`<option value="" .selected=${!0}>
                  ${p && "unknown" !== p && "unavailable" !== p ? p : "—"}
                </option>`}
          </select>
        </div>
      </div>
    `;
      return this._panel("control", "control", g);
    }
    _aceDevices() {
      return Object.values(this.hass.devices).filter(t => t.via_device_id === this._selectedPrinterID && "Anycubic" === t.manufacturer).map(t => {
        let e = 0;
        for (const i of Object.values(this._printerEntities)) i.device_id === t.id && "secondary_ace_spools" === i.translation_key && (e = 1);
        return {
          device: t,
          boxId: e
        };
      }).sort((t, e) => t.boxId - e.boxId);
    }
    _renderAceArt(t) {
      const e = this._spools(t),
        i = [0, 1, 2, 3].map(t => e[t] ? $o(e[t].color) : "#3b3e43");
      return W`
      <svg class="wb-ace-art" viewBox="0 0 132 96" role="img" aria-label="ACE">
        <rect
          x="4"
          y="24"
          width="124"
          height="66"
          rx="10"
          fill="#2b2e33"
          stroke="#4c5157"
          stroke-width="1.5"
        />
        <rect x="10" y="10" width="112" height="20" rx="7" fill="#d7dbdf" />
        <rect x="16" y="15" width="100" height="5" rx="2.5" fill="#8d9399" />
        <rect x="12" y="34" width="108" height="34" rx="6" fill="#1f2226" />
        <circle
          cx="29"
          cy="51"
          r="11"
          fill=${i[0]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="53"
          cy="51"
          r="11"
          fill=${i[1]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="77"
          cy="51"
          r="11"
          fill=${i[2]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="101"
          cy="51"
          r="11"
          fill=${i[3]}
          stroke="#111"
          stroke-width="3"
        />
        <circle cx="29" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="53" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="77" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="101" cy="51" r="3.5" fill="#1f2226" />
        <rect x="44" y="76" width="44" height="6" rx="3" fill="#15171a" />
      </svg>
    `;
    }
    _renderPrinterInfoPage() {
      var t, e, i, r;
      const a = this._selectedPrinterDevice,
        n = (s = a) ? s.serial_number : void 0;
      var s;
      const o = function (t) {
          return t && t.connections.length > 0 && t.connections[0].length > 1 ? t.connections[0][1] : null;
        }(a),
        l = null == a ? void 0 : a.sw_version,
        c = ci(this._printerEntities, this._printerEntityIdPart, "update", "fw_version"),
        d = "on" === (null === (t = this._stateFor(null == c ? void 0 : c.entity_id)) || void 0 === t ? void 0 : t.state),
        h = l ? /^v/i.test(l) ? l : `V${l}` : "—";
      return W`
      <div class="wb-device-top">
        <div class="wb-device-art">
          <anycubic-printercard-printer_view
            .hass=${this.hass}
            .printerEntities=${this._printerEntities}
            .printerEntityIdPart=${this._printerEntityIdPart}
            .scaleFactor=${.8}
            .printerArt=${null !== (e = this.config.printerArt) && void 0 !== e ? e : Ht.Auto}
          ></anycubic-printercard-printer_view>
        </div>
        <div class="wb-device-summary">
          <div class="wb-device-name">
            ${null !== (i = null == a ? void 0 : a.name) && void 0 !== i ? i : ln("card.workbench.title", this._language)}
          </div>
          <span class="wb-status-pill">
            <span
              class="wb-status-dot"
              style=${Ji({
        "background-color": this._statusColor()
      })}
            ></span>
            ${this._statusText()}
          </span>
          ${d ? W`<span class="wb-update-badge"
                >${ln("card.workbench.device_info.update_available", this._language)}</span
              >` : J}
          ${"string" == typeof o && o ? W`<span class="wb-device-mac">${o}</span>` : J}
        </div>
      </div>
      <div class="wb-device-rows">
        <div class="wb-kv">
          <span
            >${ln("card.workbench.device_info.model", this._language)}</span
          >
          <span>${null !== (r = null == a ? void 0 : a.model) && void 0 !== r ? r : "—"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${ln("card.workbench.device_info.serial", this._language)}</span
          >
          <span>${null != n ? n : "—"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${ln("card.workbench.device_info.firmware", this._language)}</span
          >
          <span>${h}</span>
        </div>
      </div>
    `;
    }
    _renderAceInfoPage(t, e) {
      var i, r;
      const a = 1 === e ? "secondary_" : "",
        n = this._float(`${a}ace_current_temperature`),
        s = this._float(`${a}ace_humidity`),
        o = "on" === (null === (i = this._stateObj(`${a}dry_status_is_drying`)) || void 0 === i ? void 0 : i.state),
        l = t.sw_version;
      return W`
      <div class="wb-device-top">
        <div class="wb-device-art">${this._renderAceArt(e)}</div>
        <div class="wb-device-summary">
          <div class="wb-device-name">${t.name}</div>
          <span class="wb-status-pill">
            <span
              class="wb-status-dot"
              style=${Ji({
        "background-color": o ? "#ffa600" : "#4caf50"
      })}
            ></span>
            ${ln(o ? "card.workbench.material.drying_on" : "card.workbench.device_info.ready", this._language)}
          </span>
        </div>
      </div>
      <div class="wb-device-rows">
        <div class="wb-kv">
          <span
            >${ln("card.workbench.device_info.model", this._language)}</span
          >
          <span>${null !== (r = t.model) && void 0 !== r ? r : "—"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${ln("card.workbench.device_info.firmware", this._language)}</span
          >
          <span>${null != l ? l : "—"}</span>
        </div>
        ${"number" == typeof n ? W`<div class="wb-kv">
              <span
                >${ln("card.workbench.device_info.temperature", this._language)}</span
              >
              <span>${Math.round(n)}°C</span>
            </div>` : J}
        ${"number" == typeof s ? W`<div class="wb-kv">
              <span
                >${ln("card.workbench.device_info.humidity", this._language)}</span
              >
              <span>${Math.round(s)}%</span>
            </div>` : J}
      </div>
    `;
    }
    _renderDeviceInfo() {
      const t = this._aceDevices(),
        e = 1 + t.length,
        i = Math.max(0, Math.min(this._devicePage, e - 1)),
        r = 0 === i ? this._renderPrinterInfoPage() : this._renderAceInfoPage(t[i - 1].device, t[i - 1].boxId),
        a = W`
      <div class="wb-device-carousel">
        <button
          class="wb-device-nav wb-device-nav-prev ${Wi({
          hidden: i <= 0
        })}"
          type="button"
          aria-label=${ln("card.workbench.device_info.previous", this._language)}
          @click=${this._onDevicePrev}
        >
          <ha-svg-icon .path=${"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"}></ha-svg-icon>
        </button>
        <div class="wb-device-page">${r}</div>
        <button
          class="wb-device-nav wb-device-nav-next ${Wi({
          hidden: i >= e - 1
        })}"
          type="button"
          aria-label=${ln("card.workbench.device_info.next", this._language)}
          @click=${this._onDeviceNext}
        >
          <ha-svg-icon .path=${Mi}></ha-svg-icon>
        </button>
      </div>
      ${e > 1 ? W`
            <div class="wb-device-dots">
              ${this._renderDeviceDots(e, i)}
            </div>
          ` : J}
    `;
      return this._panel("device", "device_info", a);
    }
    _renderDeviceDots(t, e) {
      const i = Array.from({
        length: t
      }, (t, i) => W`
        <button
          class="wb-device-dot ${Wi({
        active: i === e
      })}"
          type="button"
          aria-label=${`${ln("card.workbench.device_info.page", this._language)} ${i + 1}`}
          .pageIndex=${i}
          @click=${this._onDeviceDot}
        ></button>
      `);
      return W`${i}`;
    }
    _renderCameraTabs(t, e) {
      const i = t.map(t => W`
        <button
          class="wb-mini-chip ${Wi({
        active: t.entity_id === e
      })}"
          type="button"
          .cameraEntityId=${t.entity_id}
          @click=${this._onCameraPick}
        >
          <ha-svg-icon
            .path=${t.isCloud ? "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20M6.5 18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18M12 12Z" : "M10,2C8.89,2 8,2.89 8,4V7C8,8.11 8.89,9 10,9H11V11H2V13H6V15H5C3.89,15 3,15.89 3,17V20C3,21.11 3.89,22 5,22H9C10.11,22 11,21.11 11,20V17C11,15.89 10.11,15 9,15H8V13H16V15H15C13.89,15 13,15.89 13,17V20C13,21.11 13.89,22 15,22H19C20.11,22 21,21.11 21,20V17C21,15.89 20.11,15 19,15H18V13H22V11H13V9H14C15.11,9 16,8.11 16,7V4C16,2.89 15.11,2 14,2H10M10,4H14V7H10V4M5,17H9V20H5V17M15,17H19V20H15V17Z"}
          ></ha-svg-icon>
          ${t.isCloud ? ln("card.workbench.camera.cloud", this._language) : ln("card.workbench.camera.local", this._language)}
        </button>
      `);
      return W`${i}`;
    }
    _cameraPoster(t) {
      const e = this._stateFor(t.entity_id),
        i = null == e ? void 0 : e.attributes;
      return (null == i ? void 0 : i.entity_picture) ? i.entity_picture : (null == i ? void 0 : i.access_token) ? `/api/camera_proxy/${t.entity_id}?token=${i.access_token}` : void 0;
    }
    _renderCamera() {
      const t = ni(this.hass, this._printerEntities),
        e = this._selectedCamera(t);
      if (!e) return this._panel("camera", "camera", W`<p class="wb-empty">
          ${ln("card.workbench.camera.none", this._language)}
        </p>`);
      const i = this._stateFor(e.entity_id),
        r = !!i && "unavailable" !== i.state,
        a = e.isCloud && !window.isSecureContext,
        n = this._cameraActive && r && !a,
        s = this._cameraPoster(e),
        o = !!s && !this._cameraPosterFailed,
        l = t.length > 1 && !this.config.cameraEntityId,
        c = W`
      ${l ? W`
            <div class="wb-camera-tabs">
              ${this._renderCameraTabs(t, e.entity_id)}
            </div>
          ` : J}
      <div class="wb-camera-box">
        ${n ? W`
              <anycubic-printercard-camera_stream
                .hass=${this.hass}
                .cameraEntityId=${e.entity_id}
              ></anycubic-printercard-camera_stream>
            ` : o ? W`<img
                class="wb-camera-poster"
                src=${s}
                alt=${ln("card.workbench.camera.preview_alt", this._language)}
                @error=${this._onCameraPosterError}
              />` : W`<div class="wb-camera-empty">
                <ha-svg-icon .path=${"M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z"}></ha-svg-icon>
              </div>`}
        ${n || !r || a ? J : W`
              <button
                class="wb-camera-play"
                type="button"
                title=${ln("card.workbench.camera.start", this._language)}
                aria-label=${ln("card.workbench.camera.start", this._language)}
                @click=${this._startCamera}
              >
                <ha-svg-icon .path=${ji}></ha-svg-icon>
              </button>
            `}
        ${n ? W`
              <span class="wb-camera-live">LIVE</span>
              <button
                class="wb-camera-stop"
                type="button"
                title=${ln("card.workbench.camera.stop", this._language)}
                aria-label=${ln("card.workbench.camera.stop", this._language)}
                @click=${this._stopCamera}
              >
                <ha-svg-icon .path=${Ri}></ha-svg-icon>
              </button>
            ` : J}
        ${r && !a ? W`
              <button
                class="wb-camera-fullscreen"
                type="button"
                title=${ln("card.workbench.camera.fullscreen", this._language)}
                aria-label=${ln("card.workbench.camera.fullscreen", this._language)}
                @click=${this._toggleFullscreen}
              >
                <ha-svg-icon
                  .path=${this._isFullscreen ? "M14,14H19V16H16V19H14V14M5,14H10V19H8V16H5V14M8,5H10V10H5V8H8V5M19,8V10H14V5H16V8H19Z" : "M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z"}
                ></ha-svg-icon>
              </button>
            ` : J}
        ${a ? W`
              <div class="wb-camera-overlay-msg">
                <ha-svg-icon .path=${"M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"}></ha-svg-icon>
                <span
                  >${ln("card.workbench.camera.insecure", this._language)}</span
                >
              </div>
            ` : r ? J : W`
                <div class="wb-camera-overlay-msg">
                  <ha-svg-icon .path=${"M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z"}></ha-svg-icon>
                  <span
                    >${ln("card.workbench.camera.unavailable", this._language)}</span
                  >
                </div>
              `}
      </div>
      ${!e.isCloud || n || a ? J : W`<p class="wb-hint">
            ${ln("card.workbench.camera.hint_cloud", this._language)}
          </p>`}
    `;
      return this._panel("camera", "camera", c);
    }
    _renderSpoolSlots(t, e, i) {
      const r = e.map((e, r) => {
        const a = e && 0 === t ? this._float(`ace_slot_${r + 1}_filament_remaining_percent`) : void 0;
        return W`
        <button
          class="wb-spool ${Wi({
          "wb-spool-loaded": !!e && (e.spool_loaded || i === r + 1),
          "wb-spool-empty": !e
        })}"
          type="button"
          ?disabled=${!e}
          .boxId=${t}
          .spoolIndex=${r}
          .spool=${e}
          @click=${this._onSpoolClick}
        >
          <span
            class="wb-spool-reel"
            style=${Ji({
          "background-color": e ? $o(e.color) : "transparent",
          "border-color": e ? "transparent" : "var(--wb-border)"
        })}
          >
            <span class="wb-spool-hole">${r + 1}</span>
          </span>
          <span class="wb-spool-material">
            ${e && e.material_type ? e.material_type : "—"}
          </span>
          ${"number" == typeof a ? W`<span class="wb-spool-remain"
                >${Math.round(a)}%</span
              >` : J}
        </button>
      `;
      });
      return W`${r}`;
    }
    _renderAce(t) {
      var e, i;
      const r = 1 === t ? "secondary_" : "",
        a = this._spools(t),
        n = this._float(`${r}ace_loaded_slot`),
        s = "on" === (null === (e = this._stateObj(`${r}dry_status_is_drying`)) || void 0 === e ? void 0 : e.state),
        o = null !== (i = this._float(`${r}dry_status_target_temperature`)) && void 0 !== i ? i : this._float(`${r}ace_current_temperature`),
        l = this._float(`${r}dry_status_remaining_time`),
        c = this._float(`${r}ace_humidity`),
        d = [0, 1, 2, 3].map(t => a[t]);
      return W`
      <div class="wb-ace">
        <div class="wb-ace-head">
          <span class="wb-ace-chip">ACE ${t + 1}</span>
          ${"number" == typeof c ? W`<span class="wb-ace-humidity">
                <ha-svg-icon .path=${"M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z"}></ha-svg-icon>
                ${Math.round(c)}%
              </span>` : J}
        </div>
        <div class="wb-spool-grid">
          ${this._renderSpoolSlots(t, d, n)}
        </div>
        <div class="wb-dry-row">
          <button
            class="wb-dry-label"
            type="button"
            title=${ln("card.workbench.material.drying_settings", this._language)}
            .boxId=${t}
            @click=${this._onDryingSettingsClick}
          >
            <ha-svg-icon .path=${Vi}></ha-svg-icon>
            <span
              >${ln(s ? "card.workbench.material.drying_on" : "card.workbench.material.drying", this._language)}</span
            >
            ${"number" == typeof o ? W`<span class="wb-dry-temp">${Math.round(o)}°C</span>` : J}
            ${s && "number" == typeof l ? W`<span class="wb-dry-rem"
                  >${fi(60 * l, !1)}</span
                >` : J}
          </button>
          <button
            class="wb-switch ${Wi({
        on: s
      })}"
            type="button"
            role="switch"
            aria-checked=${s ? "true" : "false"}
            title=${ln("card.workbench.material.drying_settings", this._language)}
            .boxId=${t}
            @click=${this._onDryingToggleClick}
          >
            <span class="wb-switch-knob"></span>
          </button>
        </div>
      </div>
    `;
    }
    _renderMaterialBoxes(t) {
      const e = t.map(t => this._renderAce(t));
      return W`${e}`;
    }
    _renderMaterial() {
      const t = [0, 1].filter(t => this._acePresent(t));
      if (!t.length) return this._panel("material", "material", W`<p class="wb-empty">
          ${ln("card.workbench.material.no_ace", this._language)}
        </p>`);
      const e = W`${this._renderMaterialBoxes(t)}`;
      return this._panel("material", "material", e);
    }
    _renderMoveButton(t, e, i, r = {}) {
      const a = this._entityId(t),
        n = this._stateFor(a),
        s = !!r.disabled || !a || !n || "unavailable" === n.state;
      return W`
      <button
        class="wb-move-btn ${Wi({
        "wb-move-btn-accent": !!r.accent
      })}"
        type="button"
        title=${i}
        aria-label=${i}
        .disabled=${s}
        .entityId=${a}
        @click=${this._onPressButtonClick}
      >
        <ha-svg-icon .path=${e}></ha-svg-icon>
        ${r.label ? W`<span class="wb-move-label">${r.label}</span>` : J}
      </button>
    `;
    }
    _renderMoveWedge(t, e, i, r, a) {
      const n = this._entityId(t),
        s = this._stateFor(n),
        o = a || !n || !s || "unavailable" === s.state;
      return W`
      <button
        class="wb-wedge wb-wedge-${r}"
        type="button"
        title=${i}
        aria-label=${i}
        .disabled=${o}
        .entityId=${n}
        @click=${this._onPressButtonClick}
      >
        <span class="wb-wedge-inner">
          <ha-svg-icon .path=${e}></ha-svg-icon>
          <span class="wb-wedge-label">${i}</span>
        </span>
      </button>
    `;
    }
    _renderStepButtons(t, e, i) {
      const r = i.map(i => W`
        <button
          class="wb-step-btn ${Wi({
        active: (null == e ? void 0 : e.state) === i
      })}"
          type="button"
          .disabled=${!t || !e || "unavailable" === e.state}
          .targetEntityId=${t}
          .option=${i}
          @click=${this._onStepClick}
        >
          ${i.replace(" ", "")}
        </button>
      `);
      return W`${r}`;
    }
    _renderAxisMove() {
      var t, e;
      const i = this._entityId("axis_step"),
        r = this._stateFor(i),
        a = null !== (t = null == r ? void 0 : r.attributes.options) && void 0 !== t ? t : ["1 mm", "15 mm", "50 mm"],
        n = this._jobInProgress(),
        s = "off" !== (null === (e = this._stateObj("printer_online")) || void 0 === e ? void 0 : e.state),
        o = n || !s,
        l = this._isOn("axis_moving"),
        c = this._isOn("axis_move_failed"),
        d = this._entityId("axis_home_xy"),
        h = this._stateFor(d),
        p = o || !d || !h || "unavailable" === h.state,
        u = this._float("axis_position_x"),
        g = this._float("axis_position_y"),
        b = this._float("axis_position_z"),
        m = "number" == typeof u || "number" == typeof g || "number" == typeof b,
        _ = W`
      <div class="wb-step-row">
        ${this._renderStepButtons(i, r, a)}
      </div>
      <div class="wb-axis-layout">
        <div class="wb-axis-col">
          ${this._renderMoveButton("axis_home_all", Fi, ln("card.workbench.axis.home_all", this._language), {
          disabled: o
        })}
          ${this._renderMoveButton("axis_motors_off", Hi, ln("card.workbench.axis.release", this._language), {
          disabled: n || !s
        })}
          ${this._renderMoveButton("request_axis_position", "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", ln("card.workbench.axis.request_position", this._language), {
          disabled: !s
        })}
        </div>
        <div class="wb-dial">
          ${this._renderMoveWedge("axis_move_y_plus", Pi, "Y+", "up", o)}
          ${this._renderMoveWedge("axis_move_x_minus", "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", "X-", "left", o)}
          ${this._renderMoveWedge("axis_move_x_plus", "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z", "X+", "right", o)}
          ${this._renderMoveWedge("axis_move_y_minus", Ai, "Y-", "down", o)}
          <button
            class="wb-dial-centre"
            type="button"
            title=${ln("card.workbench.axis.home_xy", this._language)}
            aria-label=${ln("card.workbench.axis.home_xy", this._language)}
            .disabled=${p}
            .entityId=${d}
            @click=${this._onPressButtonClick}
          >
            <ha-svg-icon .path=${Fi}></ha-svg-icon>
          </button>
        </div>
        <div class="wb-axis-col">
          ${this._renderMoveButton("axis_move_z_plus", Pi, `${ln("card.workbench.axis.z_up", this._language)} (Z+)`, {
          label: "Z+",
          disabled: o
        })}
          ${this._renderMoveButton("axis_home_z", Fi, ln("card.workbench.axis.home_z", this._language), {
          accent: !0,
          disabled: o
        })}
          ${this._renderMoveButton("axis_move_z_minus", Ai, `${ln("card.workbench.axis.z_down", this._language)} (Z-)`, {
          label: "Z-",
          disabled: o
        })}
        </div>
      </div>
      ${m ? W`
            <div class="wb-axis-pos">
              <span
                >${ln("card.workbench.axis.position", this._language)}</span
              >
              <span>X ${xo(u)}</span>
              <span>Y ${xo(g)}</span>
              <span>Z ${xo(b)}</span>
            </div>
          ` : J}
      ${n ? W`<p class="wb-note wb-note-warn">
            ${ln("card.workbench.axis.printing_disabled", this._language)}
          </p>` : c ? W`<p class="wb-note wb-note-warn">
              ${ln("card.workbench.axis.refused", this._language)}
            </p>` : l ? W`<p class="wb-note">
                ${ln("card.workbench.axis.moving", this._language)}
              </p>` : J}
      <p class="wb-note">
        ${ln("card.workbench.axis.note", this._language)}
      </p>
    `;
      return this._panel("axis", "axis_move", _);
    }
    getCardSize() {
      return 10;
    }
    getGridOptions() {
      return {
        columns: 12,
        min_columns: 6,
        rows: "auto"
      };
    }
    static getConfigElement() {
      return document.createElement("anycubic-workbench-card-editor");
    }
    static getStubConfig(t, e, i) {
      return {
        printer_id: Object.keys(ei(t))[0]
      };
    }
    static get styles() {
      return p`
      :host {
        display: block;
      }

      .wb-card {
        display: block;
        overflow: hidden;
      }

      .wb-root {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 12px;
        box-sizing: border-box;

        --wb-gap: 12px;
        --wb-radius: 14px;
        --wb-text: var(--primary-text-color);
        --wb-muted: var(--secondary-text-color);
        --wb-subtle: color-mix(
          in srgb,
          var(--primary-text-color) 6%,
          transparent
        );
        --wb-pressed: color-mix(
          in srgb,
          var(--primary-text-color) 12%,
          transparent
        );
        --wb-border: color-mix(
          in srgb,
          var(--primary-text-color) 10%,
          transparent
        );
        --wb-panel-bg: color-mix(
          in srgb,
          var(--primary-text-color) 4%,
          transparent
        );
        --wb-accent: var(--primary-color, #2196f3);
      }

      .wb-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 2px 4px;
      }

      .wb-header-identity {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .wb-status-dot {
        flex: 0 0 auto;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      .wb-header-name {
        font-size: 17px;
        font-weight: 650;
        color: var(--wb-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-header-state {
        font-size: 12px;
        color: var(--wb-muted);
        white-space: nowrap;
      }

      .wb-header-actions {
        display: flex;
        gap: 4px;
        flex: 0 0 auto;
      }

      .wb-icon-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-icon-button:hover {
        background: var(--wb-subtle);
      }

      .wb-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-areas:
          "task control device"
          "camera material axis";
        gap: var(--wb-gap);
        align-items: stretch;
      }

      .wb-panel-print {
        grid-area: task;
      }

      .wb-panel-control {
        grid-area: control;
      }

      .wb-panel-device {
        grid-area: device;
      }

      .wb-panel-camera {
        grid-area: camera;
      }

      .wb-panel-material {
        grid-area: material;
      }

      .wb-panel-axis {
        grid-area: axis;
      }

      @container (max-width: 980px) {
        .wb-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-areas:
            "task control"
            "camera device"
            "material axis";
        }
      }

      @container (max-width: 620px) {
        .wb-grid {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas:
            "task"
            "camera"
            "control"
            "material"
            "device"
            "axis";
        }
      }

      .wb-panel {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        box-sizing: border-box;
        padding: 14px;
        border: 1px solid var(--wb-border);
        border-radius: var(--wb-radius);
        background: var(--wb-panel-bg);
      }

      .wb-panel-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 28px;
      }

      .wb-panel-title {
        margin: 0;
        font-size: 15px;
        font-weight: 650;
        color: var(--wb-text);
        line-height: 1.2;
      }

      .wb-panel-action {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-panel-action:hover {
        background: var(--wb-subtle);
        color: var(--wb-text);
      }

      .wb-panel-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1 1 auto;
        min-width: 0;
      }

      .wb-empty {
        margin: 0;
        padding: 10px 4px;
        color: var(--wb-muted);
        font-size: 13px;
        text-align: center;
        line-height: 1.4;
      }

      /* Print task ------------------------------------------------------- */

      .wb-task-head {
        display: flex;
        flex-direction: row;
        gap: 12px;
        align-items: center;
        min-width: 0;
      }

      .wb-task-thumb {
        flex: 0 0 auto;
        width: 96px;
        height: 96px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: 10px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        --mdc-icon-size: 42px;
      }

      .wb-task-thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .wb-task-info {
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
      }

      .wb-task-name {
        font-size: 14px;
        font-weight: 600;
        color: var(--wb-text);
        line-height: 1.25;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .wb-task-meta {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-meta {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .wb-meta-label {
        font-size: 10px;
        color: var(--wb-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-meta-value {
        font-size: 12px;
        font-weight: 600;
        color: var(--wb-text);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .wb-task-progress {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: auto;
      }

      .wb-task-status-row {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-task-state {
        color: #4f8ef7;
        font-weight: 650;
      }

      .wb-progress-track {
        width: 100%;
        height: 8px;
        overflow: hidden;
        border-radius: 999px;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 10%,
          transparent
        );
      }

      .wb-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #4f8ef7 0%, #8c6cf5 100%);
        transition: width 400ms ease-in-out;
      }

      .wb-task-footer {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }

      .wb-task-pct {
        font-size: 14px;
        font-weight: 700;
        color: #4f8ef7;
        font-variant-numeric: tabular-nums;
      }

      .wb-task-actions {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2px;
        flex-wrap: wrap;
      }

      .wb-action-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding: 0 8px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 650;
        cursor: pointer;
        --mdc-icon-size: 18px;
      }

      .wb-action-btn + .wb-action-btn {
        border-left: 1px solid var(--wb-border);
        border-radius: 0 8px 8px 0;
      }

      .wb-action-btn:hover:not(:disabled) {
        background: var(--wb-subtle);
      }

      .wb-action-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .wb-action-accent {
        color: #4f8ef7;
      }

      .wb-action-danger {
        color: #e5484d;
      }

      .wb-action-armed {
        background: color-mix(in srgb, #e5484d 18%, transparent);
      }

      /* Control ---------------------------------------------------------- */

      .wb-control-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-tile {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        min-width: 0;
        min-height: 64px;
        box-sizing: border-box;
        padding: 9px 10px;
        border: 1px solid transparent;
        border-radius: 11px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-family: inherit;
        text-align: left;
      }

      .wb-tile-clickable {
        cursor: pointer;
      }

      .wb-tile-clickable:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-tile:disabled {
        opacity: 0.55;
        cursor: default;
      }

      .wb-tile-active {
        border-color: color-mix(in srgb, var(--wb-accent) 45%, transparent);
      }

      .wb-tile-wide {
        grid-column: span 2;
      }

      .wb-tile-top {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 5px;
        width: 100%;
        min-width: 0;
        font-size: 10.5px;
        color: var(--wb-muted);
        --mdc-icon-size: 15px;
      }

      .wb-tile-label {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-tile-value {
        font-size: 14px;
        font-weight: 650;
        line-height: 1.15;
        color: var(--wb-text);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .wb-tile-toggle {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        width: 100%;
      }

      .wb-switch {
        position: relative;
        flex: 0 0 auto;
        width: 36px;
        height: 20px;
        padding: 0;
        border: none;
        border-radius: 999px;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 18%,
          transparent
        );
        cursor: pointer;
        transition: background-color 150ms ease-in-out;
      }

      .wb-switch.on {
        background: var(--wb-accent);
      }

      .wb-switch-knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 150ms ease-in-out;
      }

      .wb-switch.on .wb-switch-knob {
        transform: translateX(16px);
      }

      .wb-speed-tile {
        justify-content: space-between;
      }

      .wb-speed-select {
        width: 100%;
        padding: 0;
        border: none;
        outline: none;
        background: transparent;
        color: var(--wb-text);
        font-family: inherit;
        font-size: 15px;
        font-weight: 650;
        cursor: pointer;
      }

      .wb-speed-select:disabled {
        opacity: 0.7;
        cursor: default;
      }

      /* Device info ------------------------------------------------------ */

      .wb-device-carousel {
        position: relative;
        padding: 0 20px;
      }

      .wb-device-page {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      .wb-device-nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 18px;
      }

      .wb-device-nav:hover {
        background: var(--wb-pressed);
        color: var(--wb-text);
      }

      .wb-device-nav-prev {
        left: -2px;
      }

      .wb-device-nav-next {
        right: -2px;
      }

      .wb-device-nav.hidden {
        visibility: hidden;
        pointer-events: none;
      }

      .wb-device-dots {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding-top: 2px;
      }

      .wb-device-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 25%,
          transparent
        );
        cursor: pointer;
      }

      .wb-device-dot.active {
        background: var(--wb-text);
      }

      .wb-ace-art {
        width: 100%;
        height: auto;
        max-height: 100%;
        display: block;
      }

      .wb-device-top {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }

      .wb-device-art {
        flex: 0 0 auto;
        width: 96px;
        height: 112px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .wb-device-art anycubic-printercard-printer_view {
        width: 100%;
        height: 100%;
      }

      .wb-device-summary {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        min-width: 0;
      }

      .wb-device-name {
        font-size: 16px;
        font-weight: 700;
        color: var(--wb-text);
        line-height: 1.2;
        overflow-wrap: anywhere;
      }

      .wb-status-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-size: 11px;
        font-weight: 600;
      }

      .wb-status-pill .wb-status-dot {
        width: 8px;
        height: 8px;
      }

      .wb-device-mac {
        font-size: 10.5px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }

      .wb-update-badge {
        font-size: 11px;
        font-weight: 600;
        color: var(--warning-color, #ffa600);
      }

      .wb-device-rows {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .wb-kv {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-kv span:last-child {
        color: var(--wb-text);
        font-weight: 600;
        text-align: right;
        overflow-wrap: anywhere;
      }

      /* Camera ----------------------------------------------------------- */

      .wb-camera-tabs {
        display: flex;
        flex-direction: row;
        gap: 6px;
      }

      .wb-mini-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border: 1px solid var(--wb-border);
        border-radius: 999px;
        background: transparent;
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        --mdc-icon-size: 14px;
      }

      .wb-mini-chip.active {
        border-color: var(--wb-accent);
        background: var(--wb-accent);
        color: var(--text-primary-color, #fff);
      }

      .wb-camera-box {
        position: relative;
        width: 100%;
        flex: 1 1 auto;
        min-height: 190px;
        border-radius: 12px;
        overflow: hidden;
        background: #0b0d10;
      }

      .wb-camera-box anycubic-printercard-camera_stream {
        display: block;
        width: 100%;
        height: 100%;
      }

      .wb-camera-poster {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .wb-camera-empty {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        min-height: 190px;
        color: rgba(255, 255, 255, 0.35);
        --mdc-icon-size: 42px;
      }

      .wb-camera-play,
      .wb-camera-stop,
      .wb-camera-fullscreen {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-camera-play {
        left: 10px;
        bottom: 10px;
        width: 38px;
        height: 38px;
        background: var(--wb-accent);
        color: #fff;
        --mdc-icon-size: 22px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
      }

      .wb-camera-stop {
        left: 10px;
        top: 10px;
        width: 30px;
        height: 30px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        --mdc-icon-size: 16px;
      }

      .wb-camera-fullscreen {
        right: 10px;
        bottom: 10px;
        width: 32px;
        height: 32px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        --mdc-icon-size: 18px;
      }

      .wb-camera-live {
        position: absolute;
        right: 10px;
        top: 10px;
        padding: 2px 8px;
        border-radius: 999px;
        background: #e5484d;
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.06em;
      }

      .wb-camera-overlay-msg {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 18px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: 12px;
        line-height: 1.4;
        text-align: center;
        --mdc-icon-size: 28px;
      }

      .wb-hint {
        margin: 0;
        font-size: 11px;
        line-height: 1.35;
        color: var(--wb-muted);
      }

      /* Material management ---------------------------------------------- */

      .wb-ace + .wb-ace {
        margin-top: 8px;
        padding-top: 10px;
        border-top: 1px solid var(--wb-border);
      }

      .wb-ace-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
        font-size: 11px;
        color: var(--wb-muted);
      }

      .wb-ace-chip {
        padding: 2px 8px;
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-weight: 650;
      }

      .wb-ace-humidity {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 14px;
      }

      .wb-spool-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-spool {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        padding: 8px 4px;
        border: 1px solid transparent;
        border-radius: 12px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-family: inherit;
        cursor: pointer;
      }

      .wb-spool:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-spool:disabled {
        cursor: default;
      }

      .wb-spool-empty {
        opacity: 0.55;
      }

      .wb-spool-loaded {
        border-color: var(--wb-accent);
        box-shadow: inset 0 0 0 1px var(--wb-accent);
      }

      .wb-spool-reel {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        max-width: 46px;
        aspect-ratio: 1;
        box-sizing: border-box;
        border: 1px dashed var(--wb-border);
        border-radius: 50%;
        box-shadow:
          inset 0 0 0 4px rgba(0, 0, 0, 0.35),
          inset 0 0 0 7px rgba(255, 255, 255, 0.12);
      }

      .wb-spool-hole {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36%;
        height: 36%;
        border-radius: 50%;
        background: var(--ha-card-background, #222);
        color: var(--primary-text-color);
        font-size: 10px;
        font-weight: 700;
      }

      .wb-spool-material {
        max-width: 100%;
        font-size: 10.5px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-spool-remain {
        font-size: 10px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
      }

      .wb-dry-row {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--wb-border);
      }

      .wb-dry-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px;
        border: none;
        background: transparent;
        color: var(--wb-text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        --mdc-icon-size: 16px;
      }

      .wb-dry-temp {
        padding: 1px 6px;
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-size: 10.5px;
        font-weight: 600;
      }

      .wb-dry-rem {
        font-size: 10.5px;
        color: var(--wb-muted);
      }

      /* Axis move -------------------------------------------------------- */

      .wb-step-row {
        display: flex;
        flex-direction: row;
        gap: 6px;
      }

      .wb-step-btn {
        flex: 1 1 0;
        height: 30px;
        border: none;
        border-radius: 9px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 650;
        cursor: pointer;
      }

      .wb-step-btn:hover:not(:disabled):not(.active) {
        background: var(--wb-pressed);
      }

      .wb-step-btn.active {
        background: var(--wb-accent);
        color: var(--text-primary-color, #fff);
      }

      .wb-step-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .wb-axis-layout {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 4px 0;
      }

      .wb-axis-col {
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 0 0 auto;
      }

      .wb-move-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 42px;
        height: 42px;
        padding: 0;
        border: 1px solid var(--wb-border);
        border-radius: 11px;
        background: transparent;
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-move-btn:hover:not(:disabled) {
        background: var(--wb-subtle);
      }

      .wb-move-btn:active:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-move-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-move-btn-accent {
        border-color: var(--wb-accent);
      }

      .wb-move-label {
        font-size: 9px;
        font-weight: 700;
        line-height: 1;
        color: var(--wb-muted);
      }

      .wb-dial {
        position: relative;
        flex: 0 0 auto;
        width: 138px;
        height: 138px;
        border-radius: 50%;
        background: var(--wb-subtle);
        overflow: hidden;
      }

      .wb-wedge {
        position: absolute;
        inset: 0;
        display: flex;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 16px;
      }

      .wb-wedge:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-wedge:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-wedge-up {
        clip-path: polygon(0 0, 100% 0, 50% 50%);
        align-items: flex-start;
        justify-content: center;
        padding-top: 9px;
      }

      .wb-wedge-right {
        clip-path: polygon(100% 0, 100% 100%, 50% 50%);
        align-items: center;
        justify-content: flex-end;
        padding-right: 7px;
      }

      .wb-wedge-down {
        clip-path: polygon(0 100%, 100% 100%, 50% 50%);
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 9px;
      }

      .wb-wedge-left {
        clip-path: polygon(0 0, 0 100%, 50% 50%);
        align-items: center;
        justify-content: flex-start;
        padding-left: 7px;
      }

      .wb-wedge-inner {
        display: flex;
        align-items: center;
        gap: 1px;
      }

      .wb-wedge-up .wb-wedge-inner,
      .wb-wedge-down .wb-wedge-inner {
        flex-direction: column;
      }

      .wb-wedge-down .wb-wedge-inner {
        flex-direction: column-reverse;
      }

      .wb-wedge-right .wb-wedge-inner {
        flex-direction: row-reverse;
      }

      .wb-wedge-label {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--wb-muted);
      }

      .wb-dial-centre {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        padding: 0;
        border: 1px solid var(--wb-border);
        border-radius: 50%;
        background: var(
          --ha-card-background,
          var(--card-background-color, #fff)
        );
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-dial-centre:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-dial-centre:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-axis-pos {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 11px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
      }

      .wb-note {
        margin: 0;
        font-size: 11px;
        line-height: 1.35;
        color: var(--wb-muted);
      }

      .wb-note-warn {
        color: var(--warning-color, #ffa600);
      }

      /* Task details dialog ---------------------------------------------- */

      .wb-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.55);
      }

      .wb-modal {
        width: min(860px, 100%);
        max-height: 90vh;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        box-sizing: border-box;
        border-radius: 14px;
        background: var(
          --ha-card-background,
          var(--card-background-color, #1c1c1e)
        );
        color: var(--primary-text-color);
        box-shadow: 0 12px 42px rgba(0, 0, 0, 0.5);
      }

      .wb-modal-head {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2px 36px 10px;
        border-bottom: 1px solid var(--wb-border);
        font-size: 16px;
        font-weight: 700;
      }

      .wb-modal-close {
        position: absolute;
        right: 0;
        top: -2px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-modal-close:hover {
        background: var(--wb-subtle);
      }

      .wb-modal-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 14px;
        align-items: start;
      }

      .wb-modal-col {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }

      .wb-detail-job {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .wb-detail-file {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 14px;
        font-weight: 650;
        color: var(--wb-text);
        overflow-wrap: anywhere;
        --mdc-icon-size: 18px;
      }

      .wb-detail-job-meta {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .wb-detail-box {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        border: 1px solid var(--wb-border);
        border-radius: 12px;
        background: var(--wb-panel-bg);
      }

      .wb-detail-title {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 650;
        color: var(--wb-text);
        --mdc-icon-size: 17px;
      }

      .wb-detail-group {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .wb-detail-group + .wb-detail-group {
        margin-top: 4px;
      }

      .wb-detail-group-title {
        margin-top: 2px;
        font-size: 12px;
        font-weight: 650;
        color: var(--wb-text);
      }

      .wb-detail-row {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-detail-row span:last-child {
        color: var(--wb-text);
        font-weight: 600;
        text-align: right;
        overflow-wrap: anywhere;
      }

      .wb-filament-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 2px;
      }

      .wb-filament-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border: 1px solid var(--wb-border);
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-size: 11px;
        font-weight: 600;
      }

      @container (max-width: 700px) {
        .wb-modal-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `;
    }
  };
  a([ft()], Co.prototype, "hass", void 0), a([ft()], Co.prototype, "config", void 0), a([xt(".wb-root")], Co.prototype, "_root", void 0), a([xt(".wb-camera-box")], Co.prototype, "_cameraBox", void 0), a([yt()], Co.prototype, "_printers", void 0), a([yt()], Co.prototype, "_language", void 0), a([yt()], Co.prototype, "_selectedPrinterID", void 0), a([yt()], Co.prototype, "_selectedPrinterDevice", void 0), a([yt()], Co.prototype, "_printerEntities", void 0), a([yt()], Co.prototype, "_printerEntityIdPart", void 0), a([yt()], Co.prototype, "_cameraPick", void 0), a([yt()], Co.prototype, "_cameraActive", void 0), a([yt()], Co.prototype, "_cameraPosterFailed", void 0), a([yt()], Co.prototype, "_previewFailed", void 0), a([yt()], Co.prototype, "_isFullscreen", void 0), a([yt()], Co.prototype, "_cancelArmed", void 0), a([yt()], Co.prototype, "_lightBusy", void 0), a([yt()], Co.prototype, "_taskDetailsOpen", void 0), a([yt()], Co.prototype, "_devicePage", void 0), Co = a([$t("anycubic-workbench-card")], Co);
  let So = class extends bt {
    constructor() {
      super(...arguments), this.config = {}, this._language = "en", this._label = t => {
        var e;
        return ln(`card.workbench.configure.labels.${null !== (e = t.name) && void 0 !== e ? e : ""}`, this._language);
      }, this._helper = t => "cameraAutoStart" === t.name ? ln("card.workbench.configure.helpers.camera_autostart", this._language) : void 0, this._valueChanged = t => {
        t.stopPropagation();
        const e = t.detail;
        qe(this, "config-changed", {
          config: e.value
        });
      };
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("hass") && (this._language = this.hass.language, this._printers || (this._printers = ei(this.hass)));
    }
    setConfig(t) {
      this.config = Object.assign({}, t);
    }
    _schema() {
      var t;
      const e = null !== (t = this._printers) && void 0 !== t ? t : {};
      return [{
        name: "printer_id",
        selector: {
          select: {
            options: Object.keys(e).map(t => ({
              value: t,
              label: e[t].name
            })),
            mode: "dropdown",
            multiple: !1
          }
        }
      }, {
        name: "cameraEntityId",
        selector: {
          entity: {
            domain: vo
          }
        }
      }, {
        name: "lightEntityId",
        selector: {
          entity: {
            domain: fo
          }
        }
      }, {
        name: "powerEntityId",
        selector: {
          entity: {
            domain: yo
          }
        }
      }, {
        name: "cameraAutoStart",
        selector: {
          boolean: {}
        }
      }, {
        name: "showPrintTask",
        selector: {
          boolean: {}
        }
      }, {
        name: "showControl",
        selector: {
          boolean: {}
        }
      }, {
        name: "showDeviceInfo",
        selector: {
          boolean: {}
        }
      }, {
        name: "showCamera",
        selector: {
          boolean: {}
        }
      }, {
        name: "showMaterial",
        selector: {
          boolean: {}
        }
      }, {
        name: "showAxisMove",
        selector: {
          boolean: {}
        }
      }, {
        name: "use_24hr",
        selector: {
          boolean: {}
        }
      }, {
        name: "round",
        selector: {
          boolean: {}
        }
      }, {
        name: "temperatureUnit",
        selector: {
          select: {
            options: [{
              value: Ct.C,
              label: `°${Ct.C}`
            }, {
              value: Ct.F,
              label: `°${Ct.F}`
            }],
            mode: "list",
            multiple: !1
          }
        }
      }];
    }
    render() {
      return W`
      <div class="wb-editor">
        <ha-form
          .hass=${this.hass}
          .data=${this.config}
          .schema=${this._schema()}
          .computeLabel=${this._label}
          .computeHelper=${this._helper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      </div>
    `;
    }
    static get styles() {
      return p`
      .wb-editor {
        padding: 8px 0;
      }
    `;
    }
  };
  a([ft()], So.prototype, "hass", void 0), a([ft()], So.prototype, "config", void 0), a([yt()], So.prototype, "_printers", void 0), a([yt()], So.prototype, "_language", void 0), So = a([$t("anycubic-workbench-card-editor")], So);
  const ko = window;
  ko.customCards = ko.customCards || [], ko.customCards.push({
    type: "anycubic-workbench-card",
    name: "Anycubic Workbench Card",
    preview: !0,
    description: "Slicer Next Workbench layout: print task, control, device info, camera, material management and axis move."
  }), window.console.info("%c ANYCUBIC-CARD %c v0.3.0 ", "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");
  const Ao = Ei();
  function Po(t) {
    var e, i;
    return "boolean" == typeof t.showMoveButtons ? t.showMoveButtons : null !== (i = null === (e = t.sections) || void 0 === e ? void 0 : e.includes(It.Move)) && void 0 !== i && i;
  }
  t.AnycubicPrintercardEditor = class extends bt {
    constructor() {
      super(...arguments), this.config = {};
    }
    async firstUpdated() {
      this.printers = ei(this.hass);
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("hass") && this.hass.language !== this.language && (this.language = this.hass.language), t.has("config") && (this.config.vertical = Ci(this.config.vertical, Ao.vertical), this.config.round = Ci(this.config.round, Ao.round), this.config.use_24hr = Ci(this.config.use_24hr, Ao.use_24hr), this.config.alwaysShow = Ci(this.config.alwaysShow, Ao.alwaysShow), this.config.showSettingsButton = Ci(this.config.showSettingsButton, Ao.showSettingsButton), this.config.temperatureUnit = Ci(this.config.temperatureUnit, Ao.temperatureUnit), this.config.monitoredStats = Ci(this.config.monitoredStats, Ao.monitoredStats), this.config.slotColors = Ci(this.config.slotColors, Ao.slotColors), this.config.scaleFactor = Ci(this.config.scaleFactor, Ao.scaleFactor), this.config.mediaView = Ci(this.config.mediaView, Ao.mediaView), this.config.printerArt = Ci(this.config.printerArt, Ao.printerArt), this.config.showControls = Ci(this.config.showControls, Ao.showControls), this.config.showMoveButtons = Po(this.config), this.config.sections = Ci(this.config.sections, Ao.sections));
    }
    setConfig(t) {
      this.config = Object.assign({}, t);
    }
    render() {
      return W`
      <anycubic-printercard-configure
        .hass=${this.hass}
        .language=${this.language}
        .printers=${this.printers}
        .cardConfig=${this.config}
      ></anycubic-printercard-configure>
    `;
    }
  }, a([ft()], t.AnycubicPrintercardEditor.prototype, "hass", void 0), a([ft()], t.AnycubicPrintercardEditor.prototype, "config", void 0), a([yt()], t.AnycubicPrintercardEditor.prototype, "printers", void 0), a([yt()], t.AnycubicPrintercardEditor.prototype, "language", void 0), t.AnycubicPrintercardEditor = a([$t("anycubic-card-editor")], t.AnycubicPrintercardEditor), t.AnycubicCard = class extends bt {
    constructor() {
      super(...arguments), this.config = {};
    }
    async firstUpdated() {
      this.printers = ei(this.hass), this.requestUpdate();
    }
    willUpdate(t) {
      var e, i;
      super.willUpdate(t), t.has("hass") && this.hass.language !== this.language && (this.language = this.hass.language), (t.has("config") || t.has("printers")) && (this.vertical = Ci(this.config.vertical, Ao.vertical), this.round = Ci(this.config.round, Ao.round), this.use_24hr = Ci(this.config.use_24hr, Ao.use_24hr), this.alwaysShow = Ci(this.config.alwaysShow, Ao.alwaysShow), this.showSettingsButton = Ci(this.config.showSettingsButton, Ao.showSettingsButton), this.temperatureUnit = Ci(this.config.temperatureUnit, Ao.temperatureUnit), this.lightEntityId = this.config.lightEntityId, this.powerEntityId = this.config.powerEntityId, this.cameraEntityId = this.config.cameraEntityId, this.scaleFactor = this.config.scaleFactor, this.slotColors = this.config.slotColors, this.monitoredStats = this.config.monitoredStats, this.mediaView = Ci(this.config.mediaView, Ao.mediaView), this.printerArt = Ci(this.config.printerArt, Ao.printerArt), this.showControls = Ci(this.config.showControls, Ao.showControls), this.showMoveButtons = Po(this.config), this.sections = Ci(this.config.sections, Ao.sections), this.config.printer_id && this.printers && (this.selectedPrinterID = this.config.printer_id, this.selectedPrinterDevice = (e = this.printers, i = this.config.printer_id, e && i ? e[i] : void 0)));
    }
    setConfig(t) {
      this.config = Object.assign({}, t);
    }
    render() {
      return W`
      <anycubic-printercard-card
        .hass=${this.hass}
        .language=${this.language}
        .monitoredStats=${this.config.monitoredStats}
        .selectedPrinterID=${this.selectedPrinterID}
        .selectedPrinterDevice=${this.selectedPrinterDevice}
        .vertical=${this.vertical}
        .round=${this.round}
        .use_24hr=${this.use_24hr}
        .showSettingsButton=${this.showSettingsButton}
        .alwaysShow=${this.alwaysShow}
        .temperatureUnit=${this.temperatureUnit}
        .lightEntityId=${this.lightEntityId}
        .powerEntityId=${this.powerEntityId}
        .cameraEntityId=${this.cameraEntityId}
        .scaleFactor=${this.scaleFactor}
        .slotColors=${this.slotColors}
        .mediaView=${this.mediaView}
        .printerArt=${this.printerArt}
        .showControls=${this.showControls}
        .showMoveButtons=${this.showMoveButtons}
        .sections=${this.sections}
      ></anycubic-printercard-card>
    `;
    }
    getCardSize() {
      return this.config.mediaView === Mt.None ? 4 : 8;
    }
    getGridOptions() {
      return {
        columns: 12,
        min_columns: 6,
        rows: "auto"
      };
    }
    static getConfigElement() {
      return document.createElement("anycubic-card-editor");
    }
    static getStubConfig(t, e, i) {
      return {
        printer_id: Object.keys(ei(t))[0]
      };
    }
  }, a([ft()], t.AnycubicCard.prototype, "hass", void 0), a([ft()], t.AnycubicCard.prototype, "config", void 0), a([yt()], t.AnycubicCard.prototype, "printers", void 0), a([yt()], t.AnycubicCard.prototype, "language", void 0), a([yt()], t.AnycubicCard.prototype, "selectedPrinterID", void 0), a([yt()], t.AnycubicCard.prototype, "selectedPrinterDevice", void 0), a([yt()], t.AnycubicCard.prototype, "vertical", void 0), a([yt()], t.AnycubicCard.prototype, "round", void 0), a([yt()], t.AnycubicCard.prototype, "use_24hr", void 0), a([yt()], t.AnycubicCard.prototype, "showSettingsButton", void 0), a([yt()], t.AnycubicCard.prototype, "alwaysShow", void 0), a([yt()], t.AnycubicCard.prototype, "temperatureUnit", void 0), a([yt()], t.AnycubicCard.prototype, "lightEntityId", void 0), a([yt()], t.AnycubicCard.prototype, "powerEntityId", void 0), a([yt()], t.AnycubicCard.prototype, "cameraEntityId", void 0), a([yt()], t.AnycubicCard.prototype, "scaleFactor", void 0), a([yt()], t.AnycubicCard.prototype, "slotColors", void 0), a([yt()], t.AnycubicCard.prototype, "monitoredStats", void 0), a([yt()], t.AnycubicCard.prototype, "mediaView", void 0), a([yt()], t.AnycubicCard.prototype, "printerArt", void 0), a([yt()], t.AnycubicCard.prototype, "showControls", void 0), a([yt()], t.AnycubicCard.prototype, "showMoveButtons", void 0), a([yt()], t.AnycubicCard.prototype, "sections", void 0), t.AnycubicCard = a([$t("anycubic-card")], t.AnycubicCard);
  const To = window;
  To.customCards = To.customCards || [], To.customCards.push({
    type: "anycubic-card",
    name: "Anycubic Card",
    preview: !0,
    description: "Anycubic Cloud Integration Card"
  }), Object.defineProperty(t, "__esModule", {
    value: !0
  });
}({});
