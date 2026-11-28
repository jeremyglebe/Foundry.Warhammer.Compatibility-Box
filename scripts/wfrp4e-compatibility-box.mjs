// src/module/constants.ts
var e = "wfrp4e-compatibility-box", t = "Drowsy's WFRP4e Compatibility Box", n = e, r = t;
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function i(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var a = {}, o = [], s = () => {}, c = () => !1, l = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), u = (e) => e.startsWith("onUpdate:"), d = Object.assign, f = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, p = Object.prototype.hasOwnProperty, m = (e, t) => p.call(e, t), h = Array.isArray, g = (e) => te(e) === "[object Map]", _ = (e) => te(e) === "[object Set]", v = (e) => te(e) === "[object Date]", y = (e) => typeof e == "function", b = (e) => typeof e == "string", x = (e) => typeof e == "symbol", S = (e) => typeof e == "object" && !!e, C = (e) => (S(e) || y(e)) && y(e.then) && y(e.catch), ee = Object.prototype.toString, te = (e) => ee.call(e), ne = (e) => te(e).slice(8, -1), re = (e) => te(e) === "[object Object]", ie = (e) => b(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ae = /* @__PURE__ */ i(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), oe = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, se = /-\w/g, w = /* @__PURE__ */ oe((e) => e.replace(se, (e) => e.slice(1).toUpperCase())), ce = /\B([A-Z])/g, le = /* @__PURE__ */ oe((e) => e.replace(ce, "-$1").toLowerCase()), T = /* @__PURE__ */ oe((e) => e.charAt(0).toUpperCase() + e.slice(1)), ue = /* @__PURE__ */ oe((e) => e ? `on${T(e)}` : ""), E = (e, t) => !Object.is(e, t), de = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, fe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, pe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, me, he = () => me ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ge(e) {
	if (h(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = b(r) ? be(r) : ge(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (b(e) || S(e)) return e;
}
var _e = /;(?![^(]*\))/g, ve = /:([^]+)/, ye = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function be(e) {
	let t = {};
	return e.replace(ye, (e) => e.startsWith("/*") ? "" : e).split(_e).forEach((e) => {
		if (e) {
			let n = e.split(ve);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function xe(e) {
	let t = "";
	if (b(e)) t = e;
	else if (h(e)) for (let n = 0; n < e.length; n++) {
		let r = xe(e[n]);
		r && (t += r + " ");
	}
	else if (S(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Se = /* @__PURE__ */ i("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Ce(e) {
	return !!e || e === "";
}
function we(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Oe(e[i], t[i], n);
	return r;
}
function Te(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Oe(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ee(e, t, n) {
	let r = g(e), i = g(t);
	if (r || i || (r = _(e), i = _(t), r || i)) return r && i ? Te(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Oe(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function De(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Oe(e, t, n) {
	if (e === t) return !0;
	let r = v(e), i = v(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = x(e), i = x(t), r || i ? e === t : (r = h(e), i = h(t), r || i ? r && i ? De(e, t, n, we) : !1 : (r = S(e), i = S(t), r || i ? !r || !i ? !1 : De(e, t, n, Ee) : String(e) === String(t))));
}
function ke(e, t) {
	return e.findIndex((e) => Oe(e, t));
}
var Ae = (e) => !!(e && e.__v_isRef === !0), je = (e) => b(e) ? e : e == null ? "" : h(e) || S(e) && (e.toString === ee || !y(e.toString)) ? Ae(e) ? je(e.value) : JSON.stringify(e, Me, 2) : String(e), Me = (e, t) => Ae(t) ? Me(e, t.value) : g(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ne(t, r) + " =>"] = n, e), {}) } : _(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ne(e)) } : x(t) ? Ne(t) : S(t) && !h(t) && !re(t) ? String(t) : t, Ne = (e, t = "") => x(e) ? `Symbol(${e.description ?? t})` : e, D, Pe = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && D && (D.active ? (this.parent = D, this.index = (D.scopes || (D.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = D;
			try {
				return D = this, e();
			} finally {
				D = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = D, D = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (D === this) D = this.prevScope;
			else {
				let e = D;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Fe(e) {
	return new Pe(e);
}
function Ie() {
	return D;
}
var O, Le = /* @__PURE__ */ new WeakSet(), Re = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, D && (D.active ? D.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Le.has(this) && (Le.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || He(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, tt(this), Ge(this);
		let e = O, t = Ze;
		O = this, Ze = !0;
		try {
			return this.fn();
		} finally {
			Ke(this), O = e, Ze = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ye(e);
			this.deps = this.depsTail = void 0, tt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Le.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		qe(this) && this.run();
	}
	get dirty() {
		return qe(this);
	}
}, ze = 0, Be, Ve;
function He(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ve, Ve = e) : (e.next = Be, Be = e);
}
function Ue() {
	ze++;
}
function We() {
	if (--ze > 0) return;
	if (Ve) {
		let e = Ve;
		for (Ve = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Be;) {
		let t = Be;
		for (Be = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ke(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ye(r), Xe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function qe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Je(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Je(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === nt) || (e.globalVersion = nt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !qe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = O, r = Ze;
	O = e, Ze = !0;
	try {
		Ge(e);
		let n = e.fn(e._value);
		(t.version === 0 || E(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		O = n, Ze = r, Ke(e), e.flags &= -3;
	}
}
function Ye(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ye(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ze = !0, Qe = [];
function $e() {
	Qe.push(Ze), Ze = !1;
}
function et() {
	let e = Qe.pop();
	Ze = e === void 0 || e;
}
function tt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = O;
		O = void 0;
		try {
			t();
		} finally {
			O = e;
		}
	}
}
var nt = 0, rt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, it = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!O || !Ze || O === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== O) t = this.activeLink = new rt(O, this), O.deps ? (t.prevDep = O.depsTail, O.depsTail.nextDep = t, O.depsTail = t) : O.deps = O.depsTail = t, at(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = O.depsTail, t.nextDep = void 0, O.depsTail.nextDep = t, O.depsTail = t, O.deps === t && (O.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, nt++, this.notify(e);
	}
	notify(e) {
		Ue();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			We();
		}
	}
};
function at(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) at(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ot = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ Symbol(""), ct = /* @__PURE__ */ Symbol(""), lt = /* @__PURE__ */ Symbol("");
function k(e, t, n) {
	if (Ze && O) {
		let t = ot.get(e);
		t || ot.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new it()), r.map = t, r.key = n), r.track();
	}
}
function ut(e, t, n, r, i, a) {
	let o = ot.get(e);
	if (!o) {
		nt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ue(), t === "clear") o.forEach(s);
	else {
		let i = h(e), a = i && ie(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === lt || !x(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(lt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(st)), g(e) && s(o.get(ct)));
				break;
			case "delete":
				i || (s(o.get(st)), g(e) && s(o.get(ct)));
				break;
			case "set": g(e) && s(o.get(st));
		}
	}
	We();
}
function dt(e) {
	let t = /* @__PURE__ */ j(e);
	return t === e || (k(t, "iterate", lt), /* @__PURE__ */ A(e)) ? t : /* @__PURE__ */ Xt(e) ? /* @__PURE__ */ Yt(e) ? t.map((e) => $t(M(e))) : t.map($t) : t.map(M);
}
function ft(e) {
	return k(e = /* @__PURE__ */ j(e), "iterate", lt), e;
}
function pt(e, t) {
	return /* @__PURE__ */ Xt(e) ? $t(/* @__PURE__ */ Yt(e) ? M(t) : t) : M(t);
}
var mt = {
	__proto__: null,
	[Symbol.iterator]() {
		return ht(this, Symbol.iterator, (e) => pt(this, e));
	},
	concat(...e) {
		return dt(this).concat(...e.map((e) => h(e) ? dt(e) : e));
	},
	entries() {
		return ht(this, "entries", (e) => (e[1] = pt(this, e[1]), e));
	},
	every(e, t) {
		return vt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return vt(this, "filter", e, t, (e) => e.map((e) => pt(this, e)), arguments);
	},
	find(e, t) {
		return vt(this, "find", e, t, (e) => pt(this, e), arguments);
	},
	findIndex(e, t) {
		return vt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return vt(this, "findLast", e, t, (e) => pt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return vt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return vt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return bt(this, "includes", e);
	},
	indexOf(...e) {
		return bt(this, "indexOf", e);
	},
	join(e) {
		return dt(this).join(e);
	},
	lastIndexOf(...e) {
		return bt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return vt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return xt(this, "pop");
	},
	push(...e) {
		return xt(this, "push", e);
	},
	reduce(e, ...t) {
		return yt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return yt(this, "reduceRight", e, t);
	},
	shift() {
		return xt(this, "shift");
	},
	some(e, t) {
		return vt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return xt(this, "splice", e);
	},
	toReversed() {
		return dt(this).toReversed();
	},
	toSorted(e) {
		return dt(this).toSorted(e);
	},
	toSpliced(...e) {
		return dt(this).toSpliced(...e);
	},
	unshift(...e) {
		return xt(this, "unshift", e);
	},
	values() {
		return ht(this, "values", (e) => pt(this, e));
	}
};
function ht(e, t, n) {
	let r = ft(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ A(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => gt(a.next(), n), i !== _t[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => gt(a._next(), n);
	}
	return a;
}
function gt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var _t = Array.prototype;
function vt(e, t, n, r, i, a) {
	let o = ft(e), s = o !== e && !/* @__PURE__ */ A(e), c = o[t];
	if (c !== _t[t]) {
		let t = c.apply(e, a);
		return s ? M(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, pt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function yt(e, t, n, r) {
	let i = ft(e), a = i !== e && !/* @__PURE__ */ A(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = pt(e, t)), n.call(this, t, pt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? pt(e, c) : c;
}
function bt(e, t, n) {
	let r = /* @__PURE__ */ j(e);
	k(r, "iterate", lt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Zt(n[0]) ? (n[0] = /* @__PURE__ */ j(n[0]), r[t](...n)) : i;
}
function xt(e, t, n = []) {
	$e(), Ue();
	let r = (/* @__PURE__ */ j(e))[t].apply(e, n);
	return We(), et(), r;
}
var St = /* @__PURE__ */ i("__proto__,__v_isRef,__isVue"), Ct = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(x));
function wt(e) {
	x(e) || (e = String(e));
	let t = /* @__PURE__ */ j(this);
	return k(t, "has", e), t.hasOwnProperty(e);
}
var Tt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ut : Ht : i ? Vt : Bt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = h(e);
		if (!r) {
			let e;
			if (a && (e = mt[t])) return e;
			if (t === "hasOwnProperty") return wt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ N(e) ? e : n);
		if ((x(t) ? Ct.has(t) : St(t)) || (r || k(e, "get", t), i)) return o;
		if (/* @__PURE__ */ N(o)) {
			let e = a && ie(t) ? o : o.value;
			return r && S(e) ? /* @__PURE__ */ qt(e) : e;
		}
		return S(o) ? r ? /* @__PURE__ */ qt(o) : /* @__PURE__ */ Gt(o) : o;
	}
}, Et = class extends Tt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = h(e) && ie(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Xt(i);
			if (!/* @__PURE__ */ A(n) && !/* @__PURE__ */ Xt(n) && (i = /* @__PURE__ */ j(i), n = /* @__PURE__ */ j(n)), !a && /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : m(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ N(e) ? e : r);
		return e === /* @__PURE__ */ j(r) && s && (o ? E(n, i) && ut(e, "set", t, n, i) : ut(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = m(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ut(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return x(t) && Ct.has(t) || k(e, "has", t), n;
	}
	ownKeys(e) {
		return k(e, "iterate", h(e) ? "length" : st), Reflect.ownKeys(e);
	}
}, Dt = class extends Tt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Ot = /* @__PURE__ */ new Et(), kt = /* @__PURE__ */ new Dt(), At = /* @__PURE__ */ new Et(!0), jt = (e) => e, Mt = (e) => Reflect.getPrototypeOf(e);
function Nt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ j(i), o = g(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? jt : t ? $t : M;
		return !t && k(a, "iterate", c ? ct : st), d(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function Pt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ft(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ j(r), a = /* @__PURE__ */ j(n);
			e || (E(n, a) && k(i, "get", n), k(i, "get", a));
			let { has: o } = Mt(i), s = t ? jt : e ? $t : M;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && k(/* @__PURE__ */ j(t), "iterate", st), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ j(n), i = /* @__PURE__ */ j(t);
			return e || (E(t, i) && k(r, "has", t), k(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ j(a), s = t ? jt : e ? $t : M;
			return !e && k(o, "iterate", st), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return d(n, e ? {
		add: Pt("add"),
		set: Pt("set"),
		delete: Pt("delete"),
		clear: Pt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ j(this), r = Mt(n), i = /* @__PURE__ */ j(e), a = !t && !/* @__PURE__ */ A(e) && !/* @__PURE__ */ Xt(e) ? i : e;
			return r.has.call(n, a) || E(e, a) && r.has.call(n, e) || E(i, a) && r.has.call(n, i) || (n.add(a), ut(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ A(n) || /* @__PURE__ */ Xt(n) || (n = /* @__PURE__ */ j(n));
			let r = /* @__PURE__ */ j(this), { has: i, get: a } = Mt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ j(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? E(n, s) && ut(r, "set", e, n, s) : ut(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ j(this), { has: n, get: r } = Mt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ j(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ut(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ j(this), t = e.size !== 0, n = e.clear();
			return t && ut(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Nt(r, e, t);
	}), n;
}
function It(e, t) {
	let n = Ft(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(m(n, i) && i in r ? n : r, i, a);
}
var Lt = { get: /* @__PURE__ */ It(!1, !1) }, Rt = { get: /* @__PURE__ */ It(!1, !0) }, zt = { get: /* @__PURE__ */ It(!0, !1) }, Bt = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap();
function Wt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return /* @__PURE__ */ Xt(e) ? e : Jt(e, !1, Ot, Lt, Bt);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return Jt(e, !1, At, Rt, Vt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Jt(e, !0, kt, zt, Ht);
}
function Jt(e, t, n, r, i) {
	if (!S(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Wt(ne(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return /* @__PURE__ */ Xt(e) ? /* @__PURE__ */ Yt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function A(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ j(t) : e;
}
function Qt(e) {
	return !m(e, "__v_skip") && Object.isExtensible(e) && fe(e, "__v_skip", !0), e;
}
var M = (e) => S(e) ? /* @__PURE__ */ Gt(e) : e, $t = (e) => S(e) ? /* @__PURE__ */ qt(e) : e;
// @__NO_SIDE_EFFECTS__
function N(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function en(e) {
	return tn(e, !1);
}
function tn(e, t) {
	return /* @__PURE__ */ N(e) ? e : new nn(e, t);
}
var nn = class {
	constructor(e, t) {
		this.dep = new it(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ j(e), this._value = t ? e : M(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ A(e) || /* @__PURE__ */ Xt(e);
		e = n ? e : /* @__PURE__ */ j(e), E(e, t) && (this._rawValue = e, this._value = n ? e : M(e), this.dep.trigger());
	}
};
function rn(e) {
	return /* @__PURE__ */ N(e) ? e.value : e;
}
var an = {
	get: (e, t, n) => t === "__v_raw" ? e : rn(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function on(e) {
	return /* @__PURE__ */ Yt(e) ? e : new Proxy(e, an);
}
var sn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new it(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function cn(e) {
	return new sn(e);
}
var ln = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new it(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = nt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && O !== this) return He(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Je(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function un(e, t, n = !1) {
	let r, i;
	return y(e) ? r = e : (r = e.get, i = e.set), new ln(r, i, n);
}
var dn = {}, fn = /* @__PURE__ */ new WeakMap(), pn = void 0;
function mn(e, t = !1, n = pn) {
	if (n) {
		let t = fn.get(n);
		t || fn.set(n, t = []), t.push(e);
	}
}
function hn(e, t, n = a) {
	let { immediate: r, deep: i, once: o, scheduler: c, augmentJob: l, call: u } = n, d = (e) => i ? e : /* @__PURE__ */ A(e) || i === !1 || i === 0 ? gn(e, 1) : gn(e), p, m, g, _, v = !1, b = !1;
	if (/* @__PURE__ */ N(e) ? (m = () => e.value, v = /* @__PURE__ */ A(e)) : /* @__PURE__ */ Yt(e) ? (m = () => d(e), v = !0) : h(e) ? (b = !0, v = e.some((e) => /* @__PURE__ */ Yt(e) || /* @__PURE__ */ A(e)), m = () => e.map((e) => {
		if (/* @__PURE__ */ N(e)) return e.value;
		if (/* @__PURE__ */ Yt(e)) return d(e);
		if (y(e)) return u ? u(e, 2) : e();
	})) : m = y(e) ? t ? u ? () => u(e, 2) : e : () => {
		if (g) {
			$e();
			try {
				g();
			} finally {
				et();
			}
		}
		let t = pn;
		pn = p;
		try {
			return u ? u(e, 3, [_]) : e(_);
		} finally {
			pn = t;
		}
	} : s, t && i) {
		let e = m, t = i === !0 ? Infinity : i;
		m = () => gn(e(), t);
	}
	let x = Ie(), S = () => {
		p.stop(), x && x.active && f(x.effects, p);
	};
	if (o && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(dn) : dn, ee = (e) => {
		if (p.flags & 1 && (p.dirty || e)) {
			if (t) {
				let n = p.run();
				if (e || i || v || (b ? n.some((e, t) => E(e, C[t])) : E(n, C))) {
					let e = pn;
					$e();
					try {
						g && g(), pn = p;
						let e = [
							n,
							C === dn ? void 0 : b && C[0] === dn ? [] : C,
							_
						];
						C = n, u ? u(t, 3, e) : t(...e);
					} finally {
						pn = e, et();
					}
				}
			} else p.run();
		}
	};
	return l && l(ee), p = new Re(m), p.scheduler = c ? () => c(ee, !1) : ee, _ = (e) => mn(e, !1, p), g = p.onStop = () => {
		let e = fn.get(p);
		if (e) {
			if (u) u(e, 4);
			else for (let t of e) t();
			fn.delete(p);
		}
	}, t ? r ? ee(!0) : C = p.run() : c ? c(ee.bind(null, !0), !0) : p.run(), S.pause = p.pause.bind(p), S.resume = p.resume.bind(p), S.stop = S, S;
}
function gn(e, t = Infinity, n) {
	if (t <= 0 || !S(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ N(e)) gn(e.value, t, n);
	else if (h(e)) for (let r = 0; r < e.length; r++) gn(e[r], t, n);
	else if (_(e) || g(e)) e.forEach((e) => {
		gn(e, t, n);
	});
	else if (re(e)) {
		for (let r in e) gn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && gn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function _n(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		yn(e, t, n);
	}
}
function vn(e, t, n, r) {
	if (y(e)) {
		let i = _n(e, t, n, r);
		return i && C(i) && i.catch((e) => {
			yn(e, t, n, void 0, !0);
		}), i;
	}
	if (h(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(vn(e[a], t, n, r));
		return i;
	}
}
function yn(e, t, n, r = !0, i = !1) {
	let o = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = t && t.appContext.config || a;
	if (t) {
		let r = t.parent, a = t.proxy, o = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, o) === !1) return;
			}
			r = r.parent;
		}
		if (s) {
			$e(), _n(s, null, 10, [
				e,
				a,
				o
			]), et();
			return;
		}
	}
	bn(e, n, o, r, c);
}
function bn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var P = [], xn = -1, Sn = [], Cn = null, wn = 0, Tn = /* @__PURE__ */ Promise.resolve(), En = null;
function Dn(e) {
	let t = En || Tn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function On(e) {
	let t = xn + 1, n = P.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = P[r], a = In(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function kn(e) {
	if (!(e.flags & 1)) {
		let t = In(e), n = P[P.length - 1];
		!n || !(e.flags & 2) && t >= In(n) ? P.push(e) : P.splice(On(t), 0, e), e.flags |= 1, An();
	}
}
function An() {
	En ||= Tn.then(Ln);
}
function jn(e) {
	if (!h(e)) Cn && e.id === -1 ? Cn.splice(wn + 1, 0, e) : e.flags & 1 || (Sn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Sn.push(e[t]);
	An();
}
function Mn(e, t, n, r = xn + 1) {
	for (; r < P.length; r++) {
		let n = P[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			P.splice(r, 1), r = e ? r - 1 : xn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Nn(e, t, n = 0) {
	if (Sn.length) {
		let e = Sn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Sn.length; i++) {
				let a = Sn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Sn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => In(e) - In(t));
		if (Sn.length = r, Cn) {
			for (let e = 0; e < i.length; e++) Cn.push(i[e]);
			return;
		}
		for (Cn = i, wn = 0; wn < Cn.length; wn++) {
			let e = Cn[wn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Cn = null, wn = 0;
	}
}
var Pn = !1;
function Fn(e, t) {
	if (Pn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Sn);
	e(), Pn = !0;
	try {
		Mn(void 0, t), Nn(void 0, n, t);
	} finally {
		Pn = !1;
	}
}
var In = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Ln(e) {
	try {
		for (xn = 0; xn < P.length; xn++) {
			let e = P[xn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), _n(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; xn < P.length; xn++) {
			let e = P[xn];
			e && (e.flags &= -2);
		}
		xn = -1, P.length = 0, Nn(e), En = null, (P.length || Sn.length) && Ln(e);
	}
}
var F = null, Rn = null;
function zn(e) {
	let t = F;
	return F = e, Rn = e && e.type.__scopeId || null, t;
}
function Bn(e, t = F, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && $i(-1);
		let i = zn(t), a = Xi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Xi.length; e > a; e--) Zi();
			zn(i), r._d && $i(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Vn(e, t) {
	if (F === null) return e;
	let n = Fa(F), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, o, s, c = a] = t[e];
		i && (y(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && gn(o), r.push({
			dir: i,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Hn(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = d({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && ($e(), vn(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), et());
	}
}
function Un(e, t) {
	if (U) {
		let n = U.provides, r = U.parent && U.parent.provides;
		r === n && (n = U.provides = Object.create(r)), n[e] = t;
	}
}
function Wn(e, t, n = !1) {
	let r = xa();
	if (r || ei) {
		let i = ei ? ei._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && y(t) ? t.call(r && r.proxy) : t;
	}
}
var Gn = /* @__PURE__ */ Symbol.for("v-scx"), Kn = () => Wn(Gn);
function qn(e, t) {
	return Yn(e, null, { flush: "sync" });
}
function Jn(e, t, n) {
	return Yn(e, t, n);
}
function Yn(e, t, n = a) {
	let { immediate: r, deep: i, flush: o, once: c } = n, l = d({}, n), u = t && r || !t && o !== "post", f;
	if (Da) {
		if (o === "sync") {
			let e = Kn();
			f = e.__watcherHandles ||= [];
		} else if (!u) {
			let e = () => {};
			return e.stop = s, e.resume = s, e.pause = s, e;
		}
	}
	let p = U;
	l.call = (e, t, n) => vn(e, p, t, n);
	let m = !1;
	o === "post" ? l.scheduler = (e) => {
		e.i = p, L(e, p && p.suspense);
	} : o !== "sync" && (m = !0, l.scheduler = (e, t) => {
		t ? e() : kn(e);
	}), l.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = hn(e, t, l);
	return Da && (f ? f.push(h) : u && h()), h;
}
function Xn(e, t, n) {
	let r = this.proxy, i = b(e) ? e.includes(".") ? Zn(r, e) : () => r[e] : e.bind(r, r), a;
	y(t) ? a = t : (a = t.handler, n = t);
	let o = wa(this), s = Yn(i, a.bind(r), n);
	return o(), s;
}
function Zn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Qn = /* @__PURE__ */ Symbol("_vte"), $n = (e) => e.__isTeleport, er = /* @__PURE__ */ Symbol("_leaveCb");
function tr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Ji) {
			t = n;
			break;
		}
	}
	return t;
}
function nr(e) {
	if (!fr(e)) return $n(e.type) && e.children ? tr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && y(n.default)) return n.default();
	}
}
function rr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		rr($n(n.type) && nr(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && rr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === R && h(e.children)) {
		let n = ci(e.children, !1);
		n && rr(n, t);
	}
}
function ir(e) {
	if (e.component) return ir(e.component.subTree);
	if (e.type === R) {
		let t = h(e.children) && ci(e.children, !1);
		return t ? ir(t) : void 0;
	}
	if (e.type !== Ji) return e;
}
// @__NO_SIDE_EFFECTS__
function ar(e, t) {
	return y(e) ? /* @__PURE__ */ d({ name: e.name }, t, { setup: e }) : e;
}
function or(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function sr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var cr = /* @__PURE__ */ new WeakMap();
function lr(e, t, n, r, i = !1) {
	if (h(e)) {
		e.forEach((e, a) => lr(e, t && (h(t) ? t[a] : t), n, r, i));
		return;
	}
	if (dr(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && lr(e, t, n, r.component.subTree);
		return;
	}
	let o = r.shapeFlag & 4 ? Fa(r.component) : r.el, s = i ? null : o, { i: l, r: u } = e, d = t && t.r, p = l.refs === a ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ j(g), v = g === a ? c : (e) => !sr(p, e) && m(_, e), x = (e, t) => !(t && sr(p, t));
	if (d != null && d !== u) {
		if (ur(t), b(d)) p[d] = null, v(d) && (g[d] = null);
		else if (/* @__PURE__ */ N(d)) {
			let e = t;
			x(d, e.k) && (d.value = null), e.k && (p[e.k] = null);
		}
	}
	if (y(u)) _n(u, l, 12, [s, p]);
	else {
		let t = b(u), r = /* @__PURE__ */ N(u);
		if (t || r) {
			let a = () => {
				if (e.f) {
					let n = t ? v(u) ? g[u] : p[u] : x(u) || !e.k ? u.value : p[e.k];
					if (i) h(n) && f(n, o);
					else if (h(n)) n.includes(o) || n.push(o);
					else if (t) p[u] = [o], v(u) && (g[u] = p[u]);
					else {
						let t = [o];
						x(u, e.k) && (u.value = t), e.k && (p[e.k] = t);
					}
				} else t ? (p[u] = s, v(u) && (g[u] = s)) : r && (x(u, e.k) && (u.value = s), e.k && (p[e.k] = s));
			};
			if (s) {
				let t = () => {
					a(), cr.delete(e);
				};
				t.id = -1, cr.set(e, t), L(t, n);
			} else ur(e), a();
		}
	}
}
function ur(e) {
	let t = cr.get(e);
	t && (t.flags |= 8, cr.delete(e));
}
he().requestIdleCallback, he().cancelIdleCallback;
var dr = (e) => !!e.type.__asyncLoader, fr = (e) => e.type.__isKeepAlive;
function pr(e, t) {
	hr(e, "a", t);
}
function mr(e, t) {
	hr(e, "da", t);
}
function hr(e, t, n = U) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (_r(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) fr(e.parent.vnode) && gr(r, t, n, e), e = e.parent;
	}
}
function gr(e, t, n, r) {
	let i = _r(t, e, r, !0), a = _r("um", () => f(r[t], i), n);
	a.flags = 16;
}
function _r(e, t, n = U, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			$e();
			let i = wa(n), a = vn(t, n, e, r);
			return i(), et(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var vr = (e) => (t, n = U) => {
	Da && e !== "sp" || _r(e, (...e) => t(...e), n);
}, yr = vr("bm"), br = vr("m"), xr = vr("bu"), Sr = vr("u"), Cr = vr("bum"), wr = vr("um"), Tr = vr("sp"), Er = vr("rtg"), Dr = vr("rtc");
function Or(e, t = U) {
	_r("ec", e, t);
}
var kr = /* @__PURE__ */ Symbol.for("v-ndc");
function Ar(e, t, n, r) {
	let i, a = n && n[r], o = h(e);
	if (o || b(e)) {
		let n = o && /* @__PURE__ */ Yt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ A(e), s = /* @__PURE__ */ Xt(e), e = ft(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? $t(M(e[n])) : M(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (S(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var jr = (e) => e ? Ea(e) ? Fa(e) : jr(e.parent) : null, Mr = /* @__PURE__ */ d(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => jr(e.parent),
	$root: (e) => jr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Hr(e),
	$forceUpdate: (e) => e.f ||= () => {
		kn(e.update);
	},
	$nextTick: (e) => e.n ||= Dn.bind(e.proxy),
	$watch: (e) => Xn.bind(e)
}), Nr = (e, t) => e !== a && !e.__isScriptSetup && m(e, t), Pr = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (Nr(r, t)) return s[t] = 1, r[t];
			else if (i !== a && m(i, t)) return s[t] = 2, i[t];
			else if (m(o, t)) return s[t] = 3, o[t];
			else if (n !== a && m(n, t)) return s[t] = 4, n[t];
			else Lr && (s[t] = 0);
		}
		let u = Mr[t], d, f;
		if (u) return t === "$attrs" && k(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== a && m(n, t)) return s[t] = 4, n[t];
		if (f = l.config.globalProperties, m(f, t)) return f[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: o } = e;
		return Nr(i, t) ? (i[t] = n, !0) : r !== a && m(r, t) ? (r[t] = n, !0) : m(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== a && c[0] !== "$" && m(e, c) || Nr(t, c) || m(o, c) || m(r, c) || m(Mr, c) || m(i.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? m(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Fr(e) {
	return h(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Ir(e, t) {
	return !e || !t ? e || t : h(e) && h(t) ? e.concat(t) : d({}, Fr(e), Fr(t));
}
var Lr = !0;
function Rr(e) {
	let t = Hr(e), n = e.proxy, r = e.ctx;
	Lr = !1, t.beforeCreate && Br(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: p, beforeUpdate: m, updated: g, activated: _, deactivated: v, beforeDestroy: b, beforeUnmount: x, destroyed: C, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: oe, inheritAttrs: se, components: w, directives: ce, filters: le } = t;
	if (u && zr(u, r, null), o) for (let e in o) {
		let t = o[e];
		y(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		S(t) && (e.data = /* @__PURE__ */ Gt(t));
	}
	if (Lr = !0, a) for (let e in a) {
		let t = a[e], i = La({
			get: y(t) ? t.bind(n, n) : y(t.get) ? t.get.bind(n, n) : s,
			set: !y(t) && y(t.set) ? t.set.bind(n) : s
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) Vr(c[e], r, n, e);
	if (l) {
		let e = y(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Un(t, e[t]);
		});
	}
	d && Br(d, e, "c");
	function T(e, t) {
		h(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (T(yr, f), T(br, p), T(xr, m), T(Sr, g), T(pr, _), T(mr, v), T(Or, ie), T(Dr, ne), T(Er, re), T(Cr, x), T(wr, ee), T(Tr, ae), h(oe)) {
		if (oe.length) {
			let t = e.exposed ||= {};
			oe.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	te && e.render === s && (e.render = te), se != null && (e.inheritAttrs = se), w && (e.components = w), ce && (e.directives = ce), ae && or(e);
}
function zr(e, t, n = s) {
	h(e) && (e = qr(e));
	for (let n in e) {
		let r = e[n], i;
		i = S(r) ? "default" in r ? Wn(r.from || n, r.default, !0) : Wn(r.from || n) : Wn(r), /* @__PURE__ */ N(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Br(e, t, n) {
	vn(h(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Vr(e, t, n, r) {
	let i = r.includes(".") ? Zn(n, r) : () => n[r];
	if (b(e)) {
		let n = t[e];
		y(n) && Jn(i, n);
	} else if (y(e)) Jn(i, e.bind(n));
	else if (S(e)) {
		if (h(e)) e.forEach((e) => Vr(e, t, n, r));
		else {
			let r = y(e.handler) ? e.handler.bind(n) : t[e.handler];
			y(r) && Jn(i, r, e);
		}
	}
}
function Hr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ur(c, e, o, !0)), Ur(c, t, o)), S(t) && a.set(t, c), c;
}
function Ur(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ur(e, a, n, !0), i && i.forEach((t) => Ur(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Wr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Wr = {
	data: Gr,
	props: Yr,
	emits: Yr,
	methods: Jr,
	computed: Jr,
	beforeCreate: I,
	created: I,
	beforeMount: I,
	mounted: I,
	beforeUpdate: I,
	updated: I,
	beforeDestroy: I,
	beforeUnmount: I,
	destroyed: I,
	unmounted: I,
	activated: I,
	deactivated: I,
	errorCaptured: I,
	serverPrefetch: I,
	components: Jr,
	directives: Jr,
	watch: Xr,
	provide: Gr,
	inject: Kr
};
function Gr(e, t) {
	return t ? e ? function() {
		return d(y(e) ? e.call(this, this) : e, y(t) ? t.call(this, this) : t);
	} : t : e;
}
function Kr(e, t) {
	return Jr(qr(e), qr(t));
}
function qr(e) {
	if (h(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function I(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Jr(e, t) {
	return e ? d(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Yr(e, t) {
	return e ? h(e) && h(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : d(/* @__PURE__ */ Object.create(null), Fr(e), Fr(t ?? {})) : t;
}
function Xr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = d(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = I(e[r], t[r]);
	return n;
}
function Zr() {
	return {
		app: null,
		config: {
			isNativeTag: c,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Qr = 0;
function $r(e, t) {
	return function(n, r = null) {
		y(n) || (n = d({}, n)), r != null && !S(r) && (r = null);
		let i = Zr(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Qr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ra,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && y(e.install) ? (a.add(e), e.install(c, ...t)) : y(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || oa(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Fa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (vn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = ei;
				ei = c;
				try {
					return e();
				} finally {
					ei = t;
				}
			}
		};
		return c;
	};
}
var ei = null;
function ti(e, t, n = a) {
	let r = xa(), i = w(t), o = le(t), s = ni(e, i), c = cn((s, c) => {
		let l, u = a, d;
		return qn(() => {
			let t = e[i];
			E(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!E(s, l) && !(u !== a && E(e, u))) return;
				let f = r.vnode.props, p = !!(f && (t in f || i in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${i}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), r.emit(`update:${t}`, s), E(e, u) && (E(e, s) && !E(s, d) || p && u !== a && !E(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || a : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var ni = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${le(t)}Modifiers`];
function ri(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || a, i = n, o = t.startsWith("update:"), s = o && ni(r, t.slice(7));
	s && (s.trim && (i = n.map((e) => b(e) ? e.trim() : e)), s.number && (i = i.map(pe)));
	let c, l = r[c = ue(t)] || r[c = ue(w(t))];
	!l && o && (l = r[c = ue(le(t))]), l && vn(l, e, 6, i);
	let u = r[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, vn(u, e, 6, i);
	}
}
var ii = /* @__PURE__ */ new WeakMap();
function ai(e, t, n = !1) {
	let r = n ? ii : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!y(e)) {
		let r = (e) => {
			let n = ai(e, t, !0);
			n && (s = !0, d(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (S(e) && r.set(e, null), null) : (h(a) ? a.forEach((e) => o[e] = null) : d(o, a), S(e) && r.set(e, o), o);
}
function oi(e, t) {
	return !e || !l(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), m(e, t[0].toLowerCase() + t.slice(1)) || m(e, le(t)) || m(e, t));
}
function si(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = zn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = fa(l.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = fa(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(f, null)), y = t.props ? s : li(s);
		}
	} catch (t) {
		Xi.length = 0, yn(t, e, 1), v = oa(Ji);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(u) && (y = di(y, a)), b = la(b, y, !1, !0));
	}
	return n.dirs && (b = la(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && rr($n(b.type) && nr(b) || b, n.transition), v = b, zn(_), v;
}
function ci(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (na(r)) {
			if (r.type !== Ji || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var li = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || l(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, di = (e, t) => {
	let n = {};
	for (let r in e) u(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function fi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? pi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (mi(o, r, n) && !oi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || pi(r, o, l) : !!o;
	return !1;
}
function pi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!m(e, a) || mi(t, e, a) && !oi(n, a)) return !0;
	}
	return !1;
}
function mi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && S(r) && S(i) ? !Oe(r, i) : r !== i;
}
function hi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var gi = {}, _i = () => Object.create(gi), vi = (e) => Object.getPrototypeOf(e) === gi;
function yi(e, t, n, r = !1) {
	let i = {}, a = _i();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), xi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Kt(i) : e.type.props ? i : a, e.attrs = a;
}
function bi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ j(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (oi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (m(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = w(o);
						i[t] = Si(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		xi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (m(t, a) || (r = le(a)) !== a && m(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Si(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && m(t, e) || (delete a[e], l = !0);
	}
	l && ut(e.attrs, "set", "");
}
function xi(e, t, n, r) {
	let [i, o] = e.propsOptions, s = !1, c;
	if (t) for (let a in t) {
		if (ae(a)) continue;
		let l = t[a], u;
		i && m(i, u = w(a)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : oi(e.emitsOptions, a) || a in r && l === r[a] || (r[a] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ j(n), r = c || a;
		for (let a = 0; a < o.length; a++) {
			let s = o[a];
			n[s] = Si(i, t, s, r[s], e, !m(r, s));
		}
	}
	return s;
}
function Si(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = m(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && y(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = wa(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === le(n)) && (r = !0));
	}
	return r;
}
var Ci = /* @__PURE__ */ new WeakMap();
function wi(e, t, n = !1) {
	let r = n ? Ci : t.propsCache, i = r.get(e);
	if (i) return i;
	let s = e.props, c = {}, l = [], u = !1;
	if (!y(e)) {
		let r = (e) => {
			u = !0;
			let [n, r] = wi(e, t, !0);
			d(c, n), r && l.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !u) return S(e) && r.set(e, o), o;
	if (h(s)) for (let e = 0; e < s.length; e++) {
		let t = w(s[e]);
		Ti(t) && (c[t] = a);
	}
	else if (s) for (let e in s) {
		let t = w(e);
		if (Ti(t)) {
			let n = s[e], r = c[t] = h(n) || y(n) ? { type: n } : d({}, n), i = r.type, a = !1, o = !0;
			if (h(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = y(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = y(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || m(r, "default")) && l.push(t);
		}
	}
	let f = [c, l];
	return S(e) && r.set(e, f), f;
}
function Ti(e) {
	return e[0] !== "$" && !ae(e);
}
var Ei = (e) => e === "_" || e === "_ctx" || e === "$stable", Di = (e) => h(e) ? e.map(fa) : [fa(e)], Oi = (e, t, n) => {
	if (t._n) return t;
	let r = Bn((...e) => Di(t(...e)), n);
	return r._c = !1, r;
}, ki = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ei(n)) continue;
		let i = e[n];
		if (y(i)) t[n] = Oi(n, i, r);
		else if (i != null) {
			let e = Di(i);
			t[n] = () => e;
		}
	}
}, Ai = (e, t) => {
	let n = Di(t);
	e.slots.default = () => n;
}, ji = (e, t, n) => {
	for (let r in t) (n || !Ei(r)) && (e[r] = t[r]);
}, Mi = (e, t, n) => {
	let r = e.slots = _i();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ji(r, t, n), n && fe(r, "_", e, !0)) : ki(t, r);
	} else t && Ai(e, t);
}, Ni = (e, t, n) => {
	let { vnode: r, slots: i } = e, o = !0, s = a;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : ji(i, t, n) : (o = !t.$stable, ki(t, i)), s = t;
	} else t && (Ai(e, t), s = { default: 1 });
	if (o) for (let e in i) !Ei(e) && s[e] == null && delete i[e];
}, L = Ki;
function Pi(e) {
	return Fi(e);
}
function Fi(e, t) {
	let n = he();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = s, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ra(e, t) && (r = Se(e), _e(e, i, a, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === o && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case qi:
				y(e, t, n, r);
				break;
			case Ji:
				b(e, t, n, r);
				break;
			case Yi:
				e ?? x(t, n, r, s);
				break;
			case R:
				w(e, t, n, r, i, a, s, c, l);
				break;
			default: f & 1 ? ee(e, t, n, r, i, a, s, c, l) : f & 6 ? ce(e, t, n, r, i, a, s, c, l) : (f & 64 || f & 128) && u.process(e, t, n, r, i, a, s, c, l, we);
		}
		d != null && i ? lr(d, e && e.ref, a, t || e, !t) : d == null && e && e.ref != null && lr(e.ref, null, a, e, !0);
	}, y = (e, t, n, i) => {
		if (e == null) r(t.el = u(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, i) => {
		e == null ? r(t.el = d(t.children || ""), n, i) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = h(e), r(e, n, i), e = a;
		r(t, n, i);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), i(e), e = n;
		i(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ie(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, i, a, o, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, o, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && re(e.children, d, null, i, a, Ii(e, o), s, u), _ && Hn(e, null, i, "created"), ne(d, e, e.scopeId, s, i), m) {
			for (let e in m) e !== "value" && !ae(e) && c(d, e, null, m[e], o, i);
			"value" in m && c(d, "value", null, m.value, o), (f = m.onVnodeBeforeMount) && ga(f, i, e);
		}
		_ && Hn(e, null, i, "beforeMount");
		let v = Ri(a, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Gi] = !0), r(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && L(() => {
			try {
				f && ga(f, i, e), v && g.enter(d), _ && Hn(e, null, i, "mounted");
			} finally {}
		}, a);
	}, ne = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Wi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, re = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? pa(e[l]) : fa(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ie = (e, t, n, r, i, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || a, h = t.props || a, g;
		if (n && Li(n, !1), (g = h.onVnodeBeforeUpdate) && ga(g, n, t, e), f && Hn(t, e, n, "beforeUpdate"), n && Li(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? oe(e.dynamicChildren, d, l, n, r, Ii(t, i), o) : s || fe(e, t, l, null, n, r, Ii(t, i), o, !1), u > 0) {
			if (u & 16) se(l, m, h, n, i);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, i), u & 4 && c(l, "style", m.style, h.style, i), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], a = m[r], o = h[r];
					(o !== a || r === "value") && c(l, r, a, o, i, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && se(l, m, h, n, i);
		((g = h.onVnodeUpdated) || f) && L(() => {
			g && ga(g, n, t, e), f && Hn(t, e, n, "updated");
		}, r);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ui(c), d = u && (c.type === R || !ra(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, se = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== a) for (let a in t) !ae(a) && !(a in n) && c(e, a, t[a], null, i, r);
			for (let a in n) {
				if (ae(a)) continue;
				let o = n[a], s = t[a];
				o !== s && a !== "value" && c(e, a, s, o, i, r);
			}
			"value" in n && c(e, "value", t.value, n.value, i);
		}
	}, w = (e, t, n, i, a, o, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), re(t.children || [], n, f, a, o, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, a, o, s, c), (t.key != null || a && t === a.subTree) && zi(e, t, !0)) : fe(e, t, n, f, a, o, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : T(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = ba(e, r, i);
		if (fr(e) && (s.ctx.renderer = we), Oa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ue, o, a), !e.el) {
				let r = s.subTree = oa(Ji);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
	}, T = (e, t, n) => {
		let r = t.component = e.component;
		if (fi(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, E(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ue = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Vi(e);
					if (n) {
						t && (t.el = c.el, E(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? L(t, i) : l());
							};
							t.flags = 48, L(t, i);
						});
						return;
					}
				}
				let u = t, d;
				Li(e, !1), t ? (t.el = c.el, E(e, t, o)) : t = c, n && de(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ga(d, s, t, c), Li(e, !0);
				let f = si(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Ui(p)), Se(p), e, i, a), t.el = f.el, u === null && hi(e, f.el), r && L(r, i), (d = t.props && t.props.onVnodeUpdated) && L(() => ga(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = dr(t);
				if (Li(e, !1), l && de(l), !m && (o = c && c.onVnodeBeforeMount) && ga(o, d, t), Li(e, !0), s && Ee) {
					let t = () => {
						e.subTree = si(e), Ee(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = si(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && L(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					L(() => ga(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && dr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && L(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Re(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => kn(u), Li(e, !0), l();
	}, E = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, bi(e, t.props, r, n), Ni(e, t.children, n), $e(), Mn(e), et();
	}, fe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && xe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? me(l, d, n, r, i, a, o, s, c) : xe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && re(d, n, r, i, a, o, s, c));
	}, pe = (e, t, n, r, i, a, s, c, l) => {
		e ||= o, t ||= o;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let r = t[p] = l ? pa(t[p]) : fa(t[p]);
			v(e[p], r, n, null, i, a, s, c, l);
		}
		u > d ? xe(e, i, a, !0, !1, f) : re(t, n, r, i, a, s, c, l, f);
	}, me = (e, t, n, r, i, a, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], o = t[u] = l ? pa(t[u]) : fa(t[u]);
			if (ra(r, o)) v(r, o, n, null, i, a, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], o = t[p] = l ? pa(t[p]) : fa(t[p]);
			if (ra(r, o)) v(r, o, n, null, i, a, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, o = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? pa(t[u]) : fa(t[u]), n, o, i, a, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) _e(e[u], i, a, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? pa(t[u]) : fa(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					_e(r, i, a, !0);
					continue;
				}
				let o;
				if (r.key != null) o = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ra(r, t[_])) {
					o = _;
					break;
				}
				o === void 0 ? _e(r, i, a, !0) : (C[o - h] = u + 1, o >= S ? S = o : x = !0, v(r, t[o], n, null, i, a, s, c, l), y++);
			}
			let ee = x ? Bi(C) : o;
			for (_ = ee.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, o = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ui(f) : r;
				C[u] === 0 ? v(null, o, n, p, i, a, s, c, l) : x && (_ < 0 || u !== ee[_] ? ge(o, n, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, we);
		else if (c === R) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Yi) S(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[er] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), L(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[er];
					s._isLeaving && s[er](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && ($e(), lr(s, null, n, e, !0), et()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !dr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ga(_, t, e), u & 6) be(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Hn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== R || d > 0 && d & 64) ? xe(l, t, n, !1, !0) : (a === R && d & 384 || !i && u & 16) && xe(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && L(() => {
			_ && ga(_, t, e), h && Hn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === R;
		if (o && !a) {
			ye(n, r);
			return;
		}
		if (t === Yi) {
			C(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ir(e) : e, c = () => {
			o ? m(n) && ye(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ye = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), i(e), e = n;
		i(t);
	}, be = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Hi(c), Hi(l), r && de(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && L(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, L(u, t);
	}, xe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Qn];
		return n ? h(n) : t;
	}, Ce = (e, t, n) => {
		Fn(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ya());
	}, we = {
		p: v,
		um: _e,
		m: ge,
		r: ve,
		mt: le,
		mc: re,
		pc: fe,
		pbc: oe,
		n: Se,
		o: e
	}, Te, Ee;
	return t && ([Te, Ee] = t(we)), {
		render: Ce,
		hydrate: Te,
		createApp: $r(Ce, Te)
	};
}
function Ii({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Li({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ri(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function zi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (h(r) && h(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = pa(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && zi(t, a)), a.type === qi && (a.patchFlag === -1 && (a = i[e] = pa(a)), a.el = t.el), a.type === Ji && !a.el && (a.el = t.el);
	}
}
function Bi(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Vi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Vi(t);
}
function Hi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ui(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ui(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ui(n.activeBranch) : null;
}
var Wi = (e) => e.__isSuspense, Gi = /* @__PURE__ */ Symbol("_deferredEnter");
function Ki(e, t) {
	t && t.pendingBranch ? h(e) ? t.effects.push(...e) : t.effects.push(e) : jn(e);
}
var R = /* @__PURE__ */ Symbol.for("v-fgt"), qi = /* @__PURE__ */ Symbol.for("v-txt"), Ji = /* @__PURE__ */ Symbol.for("v-cmt"), Yi = /* @__PURE__ */ Symbol.for("v-stc"), Xi = [], z = null;
function B(e = !1) {
	Xi.push(z = e ? null : []);
}
function Zi() {
	Xi.pop(), z = Xi[Xi.length - 1] || null;
}
var Qi = 1;
function $i(e, t = !1) {
	Qi += e, e < 0 && z && t && (z.hasOnce = !0);
}
function ea(e) {
	return e.dynamicChildren = Qi > 0 ? z || o : null, Zi(), Qi > 0 && z && z.push(e), e;
}
function V(e, t, n, r, i, a) {
	return ea(H(e, t, n, r, i, a, !0));
}
function ta(e, t, n, r, i) {
	return ea(oa(e, t, n, r, i, !0));
}
function na(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ra(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ia = ({ key: e }) => e ?? null, aa = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : b(e) || /* @__PURE__ */ N(e) || y(e) ? {
	i: F,
	r: e,
	k: t,
	f: !!n
} : e);
function H(e, t = null, n = null, r = 0, i = null, a = e === R ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ia(t),
		ref: t && aa(t),
		scopeId: Rn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: F
	};
	return s ? (ma(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= b(n) ? 8 : 16), Qi > 0 && !o && z && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && z.push(c), c;
}
var oa = sa;
function sa(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== kr || (e = Ji), na(e)) {
		let r = la(e, t, !0);
		return n && ma(r, n), Qi > 0 && !a && z && (r.shapeFlag & 6 ? z[z.indexOf(e)] = r : z.push(r)), r.patchFlag = -2, r;
	}
	if (Ia(e) && (e = e.__vccOpts), t) {
		t = ca(t);
		let { class: e, style: n } = t;
		e && !b(e) && (t.class = xe(e)), S(n) && (/* @__PURE__ */ Zt(n) && !h(n) && (n = d({}, n)), t.style = ge(n));
	}
	let o = b(e) ? 1 : Wi(e) ? 128 : $n(e) ? 64 : S(e) ? 4 : y(e) ? 2 : 0;
	return H(e, t, n, r, i, o, a, !0);
}
function ca(e) {
	return e ? /* @__PURE__ */ Zt(e) ? d({}, e) : vi(e) ? d({}, e[Ma] || e) : e : null;
}
function la(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ha(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ia(l),
		ref: t && t.ref ? n && a ? h(a) ? a.concat(aa(t)) : [a, aa(t)] : aa(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== R ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && la(e.ssContent),
		ssFallback: e.ssFallback && la(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && rr(u, c.clone(u)), u;
}
function ua(e = " ", t = 0) {
	return oa(qi, null, e, t);
}
function da(e = "", t = !1) {
	return t ? (B(), ta(Ji, null, e)) : oa(Ji, null, e);
}
function fa(e) {
	return e == null || typeof e == "boolean" ? oa(Ji) : h(e) ? oa(R, null, e.slice()) : na(e) ? pa(e) : oa(qi, null, String(e));
}
function pa(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : la(e);
}
function ma(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (h(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ma(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !vi(t) ? t._ctx = F : r === 3 && F && (F.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (y(t)) {
		if (r & 65) {
			ma(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: F
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [ua(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ha(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = xe([t.class, r.class]));
		else if (e === "style") t.style = ge([t.style, r.style]);
		else if (l(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(h(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !u(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ga(e, t, n, r = null) {
	vn(e, t, 7, [n, r]);
}
var _a = /* @__PURE__ */ Zr(), va = 0;
function ya() {
	return va;
}
function ba(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || _a, o = {
		uid: va++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Pe(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: wi(r, i),
		emitsOptions: ai(r, i),
		emit: null,
		emitted: null,
		propsDefaults: a,
		inheritAttrs: r.inheritAttrs,
		ctx: a,
		data: a,
		props: a,
		attrs: a,
		slots: a,
		refs: a,
		setupState: a,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = ri.bind(null, o), e.ce && e.ce(o), o;
}
var U = null, xa = () => U || F, Sa, Ca;
{
	let e = he(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Sa = t("__VUE_INSTANCE_SETTERS__", (e) => U = e), Ca = t("__VUE_SSR_SETTERS__", (e) => Da = e);
}
var wa = (e) => {
	let t = U;
	return Sa(e), e.scope.on(), () => {
		e.scope.off(), Sa(t);
	};
}, Ta = () => {
	U && U.scope.off(), Sa(null);
};
function Ea(e) {
	return e.vnode.shapeFlag & 4;
}
var Da = !1;
function Oa(e, t = !1, n = !1) {
	t && Ca(t);
	let { props: r, children: i } = e.vnode, a = Ea(e);
	yi(e, r, a, t), Mi(e, i, n || t);
	let o = a ? ka(e, t) : void 0;
	return t && Ca(!1), o;
}
function ka(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Pr);
	let { setup: r } = n;
	if (r) {
		$e();
		let n = e.setupContext = r.length > 1 ? Pa(e) : null, i = wa(e), a = _n(r, e, 0, [e.props, n]), o = C(a);
		if (et(), i(), (o || e.sp) && !dr(e) && or(e), o) {
			if (a.then(Ta, Ta), t) return a.then((n) => {
				Ca(!0);
				try {
					Aa(e, n, t);
				} finally {
					Ca(!1);
				}
			}).catch((t) => {
				yn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Aa(e, a, t);
	} else ja(e, t);
}
function Aa(e, t, n) {
	y(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : S(t) && (e.setupState = on(t)), ja(e, n);
}
function ja(e, t, n) {
	let r = e.type;
	e.render ||= r.render || s;
	{
		let t = wa(e);
		$e();
		try {
			Rr(e);
		} finally {
			et(), t();
		}
	}
}
var Ma = /* @__PURE__ */ Symbol(), Na = { get(e, t) {
	return k(e, "get", ""), t === Ma ? e : e[t];
} };
function Pa(e) {
	return {
		attrs: new Proxy(e.attrs, Na),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Fa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(on(Qt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Mr) return Mr[n](e);
		},
		has(e, t) {
			return t in e || t in Mr;
		}
	}) : e.proxy;
}
function Ia(e) {
	return y(e) && "__vccOpts" in e;
}
var La = (e, t) => /* @__PURE__ */ un(e, t, Da), Ra = "3.5.45", za = void 0, Ba = typeof window < "u" && window.trustedTypes;
if (Ba) try {
	za = /* @__PURE__ */ Ba.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Va = za ? (e) => za.createHTML(e) : (e) => e, Ha = "http://www.w3.org/2000/svg", Ua = "http://www.w3.org/1998/Math/MathML", Wa = typeof document < "u" ? document : null, Ga = Wa && /* @__PURE__ */ Wa.createElement("template"), Ka = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Wa.createElementNS(Ha, e) : t === "mathml" ? Wa.createElementNS(Ua, e) : n ? Wa.createElement(e, { is: n }) : Wa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Wa.createTextNode(e),
	createComment: (e) => Wa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Wa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ga.innerHTML = Va(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ga.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, qa = /* @__PURE__ */ Symbol("_vtc");
function Ja(e, t, n) {
	let r = e[qa];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ya = /* @__PURE__ */ Symbol("_vod"), Xa = /* @__PURE__ */ Symbol("_vsh"), Za = /* @__PURE__ */ Symbol(""), Qa = /(?:^|;)\s*display\s*:/;
function $a(e, t, n) {
	let r = e.style, i = b(n), a = !1;
	if (n && !i) {
		if (t) {
			if (b(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? to(r, t, "");
			}
			else for (let e in t) n[e] ?? to(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? to(r, i, "") : ao(e, i, !b(t) && t ? t[i] : void 0, o) || to(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Za];
			e && (n += ";" + e), r.cssText = n, a = Qa.test(n);
		}
	} else t && e.removeAttribute("style");
	Ya in e && (i && t === n || (e[Ya] = a ? r.display : ""), e[Xa] && (r.display = "none"));
}
var eo = /\s*!important$/;
function to(e, t, n) {
	if (h(n)) n.forEach((n) => to(e, t, n));
	else if (n ??= "", t.startsWith("--")) eo.test(n) ? e.setProperty(t, n.replace(eo, ""), "important") : e.setProperty(t, n);
	else {
		let r = io(e, t);
		eo.test(n) ? e.setProperty(le(r), n.replace(eo, ""), "important") : e[r] = n;
	}
}
var no = [
	"Webkit",
	"Moz",
	"ms"
], ro = {};
function io(e, t) {
	let n = ro[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return ro[t] = r;
	r = T(r);
	for (let n = 0; n < no.length; n++) {
		let i = no[n] + r;
		if (i in e) return ro[t] = i;
	}
	return t;
}
function ao(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && b(r) && n === r;
}
var oo = "http://www.w3.org/1999/xlink";
function so(e, t, n, r, i, a = Se(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(oo, t.slice(6, t.length)) : e.setAttributeNS(oo, t, n) : n == null || a && !Ce(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : x(n) ? String(n) : n);
}
function co(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Va(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Ce(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function lo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function uo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var fo = /* @__PURE__ */ Symbol("_vei");
function po(e, t, n, r, i = null) {
	let a = e[fo] || (e[fo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = go(t);
		r ? lo(e, n, a[t] = bo(r, i), s) : o && (uo(e, n, o, s), a[t] = void 0);
	}
}
var mo = /(Once|Passive|Capture)$/, ho = /^on:?(?:Once|Passive|Capture)$/;
function go(e) {
	let t, n;
	for (; (n = e.match(mo)) && !ho.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : le(e.slice(2)), t];
}
var _o = 0, vo = /* @__PURE__ */ Promise.resolve(), yo = () => _o ||= (vo.then(() => _o = 0), Date.now());
function bo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (h(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && vn(e, t, 5, a);
			}
		} else vn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = yo(), n;
}
var xo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, So = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Ja(e, r, o) : t === "style" ? $a(e, n, r) : l(t) ? u(t) || po(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Co(e, t, r, o)) ? (co(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || so(e, t, r, o, a, t !== "value")) : e._isVueCE && (wo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !b(r))) ? co(e, w(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), so(e, t, r, o));
};
function Co(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && xo(t) && y(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return xo(t) && b(n) ? !1 : t in e;
}
function wo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var To = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return h(t) ? (e) => de(t, e) : t;
};
function Eo(e) {
	e.target.composing = !0;
}
function Do(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Oo = /* @__PURE__ */ Symbol("_assign"), ko = /* @__PURE__ */ Symbol("_initialValue");
function Ao(e, t, n) {
	return t && (e = e.trim()), n && (e = pe(e)), e;
}
var jo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[ko] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ko] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Oo] = To(i);
		let a = r || i.props && i.props.type === "number";
		lo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Oo](Ao(e.value, n, a));
		}), (n || a) && lo(e, "change", () => {
			e.value = Ao(e.value, n, a);
		}), t || (lo(e, "compositionstart", Eo), lo(e, "compositionend", Do), lo(e, "change", Do));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[ko];
		delete e[ko], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Oo](Ao(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Oo] = To(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? pe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Mo = {
	deep: !0,
	created(e, t, n) {
		e[Oo] = To(n), lo(e, "change", () => {
			let t = e._modelValue, n = Lo(e), r = e.checked, i = e[Oo];
			if (h(t)) {
				let e = ke(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (_(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Ro(e, r));
		});
	},
	mounted: No,
	beforeUpdate(e, t, n) {
		e[Oo] = To(n), No(e, t, n);
	}
};
function No(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (h(t)) i = ke(t, r.props.value) > -1;
	else if (_(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Oe(t, Ro(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Po = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, lo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? pe(Lo(e)) : Lo(e)), r = e.multiple, i = r ? _(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? h(i) ? t.slice() : t : i];
			try {
				e[Oo](i);
			} finally {
				Dn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Oo] = To(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Io(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Oo] = To(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && Fo(t, r[1], r[0]) || Io(e, t, n);
	}
};
function Fo(e, t, n) {
	if (!n || h(e)) return Oe(e, t);
	if (_(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Io(e, t, n = !1) {
	let r = e.multiple, i = h(t);
	if (!r || i || _(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = Lo(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : ke(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(pe(s));
			} else if (Oe(Lo(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Lo(e) {
	return "_value" in e ? e._value : e.value;
}
function Ro(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var zo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Bo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => zo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Bo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Ho = /* @__PURE__ */ d({ patchProp: So }, Ka), Uo;
function Wo() {
	return Uo ||= Pi(Ho);
}
var Go = ((...e) => {
	let t = Wo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = qo(e);
		if (!r) return;
		let i = t._component;
		y(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ko(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ko(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function qo(e) {
	return b(e) ? document.querySelector(e) : e;
}
// node_modules/pinia/dist/pinia.mjs
var Jo = typeof window < "u", Yo = Symbol(), Xo;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Xo ||= {});
var Zo = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Qo(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function $o(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		is(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function es(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ts(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var ns = typeof navigator == "object" ? navigator : { userAgent: "" }, rs = /Macintosh/.test(ns.userAgent) && /AppleWebKit/.test(ns.userAgent) && !/Safari/.test(ns.userAgent), is = Jo ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !rs ? as : "msSaveOrOpenBlob" in ns ? os : ss : () => {};
function as(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ts(r) : es(r.href) ? $o(e, t, n) : (r.target = "_blank", ts(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ts(r);
	}, 0));
}
function os(e, t = "download", n) {
	if (typeof e == "string") {
		if (es(e)) $o(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				ts(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Qo(e, n), t);
}
function ss(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return $o(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Zo.HTMLElement)) || "safari" in Zo, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || rs) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: cs } = Object;
function ls() {
	let e = Fe(!0), t = e.run(() => /* @__PURE__ */ en({})), n = [], r = [], i = Qt({
		install(e) {
			i._a = e, e.provide(Yo, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
var { assign: us } = Object, ds = class {
	#e;
	createRoot() {
		let e = document.createElement("div");
		return e.classList.add("wfrp4e-compatibility-box-root"), e.dataset.theme = "wfrp4e-compatibility-box", e;
	}
	mount(e, t, n, r) {
		this.unmount(), t.classList.add("wfrp4e-compatibility-box-app"), t.replaceChildren(e), this.#e = Go(n, r), this.#e.use(ls()), this.#e.mount(e);
	}
	unmount() {
		this.#e?.unmount(), this.#e = void 0;
	}
}, fs = class extends foundry.applications.api.ApplicationV2 {
	#e = new ds();
	getVueProps() {}
	async _renderHTML(e, t) {
		return this.#e.createRoot();
	}
	_replaceHTML(e, t, n) {
		this.#e.mount(e, t, this.getVueComponent(), this.getVueProps() ?? {});
	}
	async _preClose(e) {
		this.#e.unmount(), await super._preClose(e);
	}
};
// src/module/foundry/notifications/notify-user.ts
function ps(e, t) {
	t === void 0 ? console.error(e) : console.error(e, t);
}
function ms(e, t) {
	ps(e, t), ui?.notifications?.error(e);
}
// src/module/foundry/integrations/is-module-active.ts
function W(e) {
	if (typeof game > "u" || !game) throw Error("Optional module integrations require an initialized Foundry game.");
	return game.modules.get(e)?.active === !0;
}
// src/module/foundry/settings/optional-features.ts
var hs = {
	simpleCalendar: {
		settingKey: "simpleCalendarEnabled",
		targetModuleIds: ["foundryvtt-simple-calendar-reborn"]
	},
	simpleTimekeeping: {
		settingKey: "simpleTimekeepingEnabled",
		targetModuleIds: ["simple-timekeeping"]
	},
	healthEstimate: {
		settingKey: "healthEstimateEnabled",
		targetModuleIds: ["healthEstimate"]
	},
	bossBar: {
		settingKey: null,
		targetModuleIds: ["bossbar"]
	},
	argonCombatHud: {
		settingKey: "argonCombatHudEnabled",
		targetModuleIds: ["enhancedcombathud"]
	},
	paperDoll: {
		settingKey: "paperDollEnabled",
		targetModuleIds: ["fvtt-paper-doll-ui"]
	},
	paperDollArgonBridge: {
		settingKey: "paperDollArgonBridgeEnabled",
		targetModuleIds: ["fvtt-paper-doll-ui", "enhancedcombathud"]
	}
};
function gs(e) {
	return hs[e].targetModuleIds.every((e) => W(e));
}
// src/module/foundry/integrations/bossbar/constants.ts
var _s = "bossbar", vs = {
	automatic: "bossBarAutoSelect",
	frameless: "bossBarRemoveFrame",
	stacked: "bossBarStackWounds",
	woundsStyle: "bossBarWoundsStyle",
	ignorePrompt: "bossBarIgnorePresetPrompt"
}, ys = [
	"automatic",
	"frameless",
	"stacked"
], bs = {
	integrations: {
		title: "Integrations",
		hint: "Choose optional compatibility features and configure their behavior.",
		icon: "fa-solid fa-puzzle-piece"
	},
	calendars: {
		title: "Calendars",
		hint: "Set up the Imperial calendar, migrate existing dates, and import WFRP events.",
		icon: "fa-solid fa-calendar-days"
	},
	presets: {
		title: "Presets",
		hint: "Review recommended module settings, manage setup prompts, and export presets.",
		icon: "fa-solid fa-sliders"
	},
	world: {
		title: "World Tools",
		hint: "Organize WFRP content and inspect compatibility fixes.",
		icon: "fa-solid fa-toolbox"
	}
}, xs = /* @__PURE__ */ new Map();
function Ss(e) {
	for (let [t, n] of xs) n.group === e && xs.delete(t);
}
function Cs(e, t, n) {
	xs.set(t, {
		group: e,
		action: n
	});
}
function ws(e) {
	return [...xs].filter(([, t]) => t.group === e).map(([e, t]) => [e, t.action]);
}
// src/module/foundry/settings/groups/controls.ts
function Ts(e) {
	for (let t of [
		"presets",
		"calendars",
		"world",
		"integrations"
	]) if (ws(t).some(([, t]) => t.settingKey === e)) return t;
	if (["simpleCalendarEnabled", "simpleTimekeepingEnabled"].includes(e) || /^ignoreSettingsPreset-(foundryvtt-simple-calendar-reborn|simple-timekeeping)$/.test(e)) return "calendars";
	if (e.startsWith("ignoreSettingsPreset-")) return "presets";
	if ([
		"keepWfrpImportedContentTidy",
		"keepWfrpCompendiumsTidy",
		"keepImportedContentTidy"
	].includes(e)) return "world";
	if ([
		...Object.values(hs).map((e) => e.settingKey),
		...Object.values(vs),
		"argonCombatItemPatterns"
	].includes(e)) return "integrations";
}
function Es(t) {
	return [...game?.settings.settings ?? []].flatMap(([n, r]) => {
		if (!n.startsWith("wfrp4e-compatibility-box.")) return [];
		let i = n.slice(e.length + 1);
		if (Ts(i) !== t) return [];
		let a = r;
		if (![Boolean, String].includes(a.type)) return [];
		let o = typeof a.choices == "function" ? a.choices() : a.choices;
		return [{
			key: i,
			name: game.i18n.localize(a.name),
			hint: game.i18n.localize(a.hint),
			type: a.type,
			value: game.settings.get(e, i),
			requiresReload: !!a.requiresReload,
			...o ? { choices: o } : {}
		}];
	});
}
function Ds() {
	if (!game?.ready || !game.user?.isGM) throw Error("A GM in a loaded world is required to configure Compatibility Box.");
}
async function Os(t, n, r) {
	Ds();
	let i = Es(t), a = n.filter((e) => r[e.key] !== e.value);
	for (let e of a) {
		let t = i.find((t) => t.key === e.key);
		if (!t || t.value !== e.value) throw Error("These settings changed in another window. Reopen this window before saving.");
		let n = r[e.key];
		if (e.type === Boolean && typeof n != "boolean" || e.type === String && typeof n != "string" || t.choices && !Object.hasOwn(t.choices, String(n))) throw Error(`Choose a valid value for ${e.name}.`);
	}
	for (let t of a) Ds(), await game.settings.set(e, t.key, r[t.key]);
	return a.some((e) => e.requiresReload);
}
// src/module/functions/settings/groups/layout.ts
function ks(e, t) {
	let n = new Set(t.map(([, e]) => e.settingKey));
	return {
		controls: e.filter((e) => !n.has(e.key)),
		actions: t.map(([t, { name: n, label: r, hint: i, icon: a, settingKey: o }]) => ({
			key: t,
			name: n,
			label: r,
			hint: i,
			icon: a,
			controls: e.filter((e) => e.key === o)
		}))
	};
}
function As(e) {
	return Object.fromEntries([...e.controls, ...e.actions.flatMap((e) => e.controls)].map((e) => [e.key, e.value]));
}
// src/module/apps/settings-groups/view/SettingControl.vue?vue&type=script&setup=true&lang.ts
var js = { class: "tw:flex tw:flex-col tw:gap-1" }, Ms = { class: "tw:font-semibold" }, Ns = ["value"], Ps = { class: "tw:text-sm tw:opacity-80" }, Fs = /* @__PURE__ */ ar({
	__name: "SettingControl",
	props: /*@__PURE__*/ Ir({ control: {} }, {
		modelValue: {
			type: [Boolean, String],
			required: !0
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = ti(e, "modelValue"), r = `wfrp-group-${t.control.key}`;
		return (t, i) => (B(), V("div", js, [e.control.type === Boolean ? (B(), V("label", {
			key: 0,
			for: r,
			class: "tw:flex tw:items-center tw:gap-2"
		}, [Vn(H("input", {
			id: r,
			"onUpdate:modelValue": i[0] ||= (e) => n.value = e,
			type: "checkbox",
			class: "tw:dui-checkbox tw:dui-checkbox-sm"
		}, null, 512), [[Mo, n.value]]), H("span", Ms, je(e.control.name), 1)])) : (B(), V(R, { key: 1 }, [H("label", {
			for: r,
			class: "tw:font-semibold"
		}, je(e.control.name), 1), e.control.choices ? Vn((B(), V("select", {
			key: 0,
			id: r,
			"onUpdate:modelValue": i[1] ||= (e) => n.value = e,
			class: "tw:dui-select tw:dui-select-sm tw:w-full tw:min-w-0"
		}, [(B(!0), V(R, null, Ar(e.control.choices, (e, t) => (B(), V("option", {
			key: t,
			value: t
		}, je(e), 9, Ns))), 128))], 512)), [[Po, n.value]]) : Vn((B(), V("input", {
			key: 1,
			id: r,
			"onUpdate:modelValue": i[2] ||= (e) => n.value = e,
			type: "text",
			class: "tw:dui-input tw:dui-input-sm tw:w-full tw:min-w-0"
		}, null, 512)), [[jo, n.value]])], 64)), H("p", Ps, je(e.control.hint) + je(e.control.requiresReload && !/reload/i.test(e.control.hint) ? " Requires a reload." : ""), 1)]));
	}
}), Is = { class: "tw:flex tw:min-h-0 tw:flex-1 tw:flex-col tw:gap-4 tw:overflow-auto" }, Ls = { class: "tw:dui-fieldset-legend" }, Rs = { class: "tw:text-sm tw:opacity-80" }, zs = ["disabled", "onClick"], Bs = { key: 0 }, Vs = { role: "status" }, Hs = { class: "tw:flex tw:gap-2" }, Us = ["disabled"], Ws = ["disabled"], Gs = /* @__PURE__ */ ar({
	__name: "SettingsGroupApp",
	props: {
		hint: {},
		layout: {},
		reloadRequired: { type: Boolean },
		save: { type: Function },
		runAction: { type: Function },
		reload: { type: Function }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Gt(As(t.layout)), r = t.layout.controls.length > 0 || t.layout.actions.some((e) => e.controls.length > 0), i = /* @__PURE__ */ en(!1), a = /* @__PURE__ */ en(!1);
		async function o() {
			a.value = !0, await t.save({ ...n });
		}
		async function s(e) {
			a.value = !0;
			try {
				await t.runAction(e);
			} finally {
				a.value = !1;
			}
		}
		return (t, c) => (B(), V("form", {
			class: "tw:flex tw:h-full tw:min-h-0 tw:flex-col tw:gap-3",
			onSubmit: c[1] ||= Vo(() => {}, ["prevent"]),
			onChange: c[2] ||= (e) => i.value = !0,
			onInput: c[3] ||= (e) => i.value = !0
		}, [
			H("p", null, je(e.hint), 1),
			H("section", Is, [
				(B(!0), V(R, null, Ar(e.layout.controls, (e) => (B(), ta(Fs, {
					key: e.key,
					modelValue: n[e.key],
					"onUpdate:modelValue": (t) => n[e.key] = t,
					control: e
				}, null, 8, [
					"modelValue",
					"onUpdate:modelValue",
					"control"
				]))), 128)),
				(B(!0), V(R, null, Ar(e.layout.actions, (e) => (B(), V("fieldset", {
					key: e.key,
					class: "tw:dui-fieldset tw:flex tw:flex-col tw:gap-2"
				}, [
					H("legend", Ls, je(e.name), 1),
					H("p", Rs, je(e.hint), 1),
					H("button", {
						type: "button",
						class: "tw:dui-btn tw:dui-btn-sm tw:self-start",
						disabled: a.value || i.value,
						onClick: (t) => s(e.key)
					}, [H("i", {
						class: xe(e.icon),
						"aria-hidden": "true"
					}, null, 2), ua(" " + je(e.label), 1)], 8, zs),
					(B(!0), V(R, null, Ar(e.controls, (e) => (B(), ta(Fs, {
						key: e.key,
						modelValue: n[e.key],
						"onUpdate:modelValue": (t) => n[e.key] = t,
						control: e
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"control"
					]))), 128))
				]))), 128)),
				!rn(r) && !e.layout.actions.length ? (B(), V("p", Bs, " No supported modules are currently available for this group. ")) : da("", !0)
			]),
			H("p", Vs, je(i.value ? "Unsaved changes. Save before running a setup action, or close to discard." : e.reloadRequired ? "Saved. Reload connected clients to activate feature changes." : "Changes take effect when you save. Setup actions open their own review."), 1),
			H("div", Hs, [rn(r) ? (B(), V("button", {
				key: 0,
				type: "button",
				class: "tw:dui-btn tw:dui-btn-primary tw:flex-1",
				disabled: a.value,
				onClick: o
			}, " Save Settings ", 8, Us)) : da("", !0), e.reloadRequired ? (B(), V("button", {
				key: 1,
				type: "button",
				class: "tw:dui-btn tw:flex-1",
				disabled: a.value,
				onClick: c[0] ||= (...t) => e.reload && e.reload(...t)
			}, " Reload Foundry ", 8, Ws)) : da("", !0)])
		], 32));
	}
});
// src/module/apps/settings-groups/view/SettingsGroupApplication.ts
function Ks(e) {
	let t = bs[e];
	return class extends fs {
		static DEFAULT_OPTIONS = {
			id: `wfrp-settings-${e}`,
			window: {
				title: `Compatibility Box — ${t.title}`,
				icon: t.icon,
				resizable: !0
			},
			position: {
				width: 740,
				height: 650
			}
		};
		#e = !1;
		getVueComponent() {
			return Gs;
		}
		getVueProps() {
			Ds();
			let n = Es(e), r = ws(e);
			return {
				hint: t.hint,
				layout: ks(n, r),
				reloadRequired: this.#e,
				save: async (t) => {
					try {
						this.#e = await Os(e, n, t) || this.#e, ui?.notifications?.info(this.#e ? "Settings saved. Reload connected clients to activate feature changes." : "Compatibility Box settings saved.");
					} catch (e) {
						ms(e instanceof Error ? e.message : String(e), e);
					}
					await this.render(!0);
				},
				runAction: async (e) => {
					try {
						Ds();
						let t = r.find(([t]) => t === e)?.[1];
						t && await new t.type().render(!0);
					} catch (e) {
						ms(e instanceof Error ? e.message : String(e), e);
					}
				},
				reload: async () => {
					Ds(), await foundry.applications.settings.SettingsConfig.reloadConfirm({ world: !0 });
				}
			};
		}
	};
}
// src/module/foundry/settings/groups/window.ts
function qs() {
	Hooks.once("setup", () => {
		for (let t of Object.keys(bs)) {
			let n = bs[t];
			game?.settings.registerMenu(e, `settings-${t}`, {
				name: n.title,
				label: `Configure ${n.title}`,
				hint: n.hint,
				icon: n.icon,
				restricted: !0,
				type: Ks(t)
			});
		}
	});
}
var Js = {
	calendar: {
		title: "Warhammer Wiki — Imperial Calendar",
		url: "https://warhammerfantasy.fandom.com/wiki/Imperial_Calendar"
	},
	moons: {
		title: "Warhammer Wiki — Morrslieb",
		url: "https://warhammerfantasy.fandom.com/wiki/Morrslieb"
	},
	altdorf: {
		title: "Altdorf: Crown of the Empire — Festivals of Altdorf",
		uuid: "Compendium.wfrp4e-altdorf.journals.JournalEntry.rSRadYoaNXkEq8gs.JournalEntryPage.Jx2wjk3sLXroZ7XW"
	},
	middenheim: {
		title: "Middenheim: City of the White Wolf — Komission of Public Works",
		uuid: "Compendium.wfrp4e-middenheim.journals.JournalEntry.PuIrlGBOjxuWpK3P.JournalEntryPage.QpoN5fivtBT60AY1"
	},
	"ubersreik-festivals": {
		title: "Starter Set, A Guide to Ubersreik — Ubersreik: A Visitor's Guide",
		uuid: "Compendium.wfrp4e-starter-set.journals.JournalEntry.TSyoR9nSk7cehypG.JournalEntryPage.zeGI8affMTVI0ot3"
	},
	"ubersreik-history": {
		title: "Starter Set, A Guide to Ubersreik — Timeline of Ubersreik",
		uuid: "Compendium.wfrp4e-starter-set.journals.JournalEntry.TSyoR9nSk7cehypG.JournalEntryPage.ggwMQ8BscTFnFJli"
	},
	"ua3-occupation": {
		title: "Ubersreik Adventures III — A Tragic Tale of Upheaval: The Occupation (2512–2513 IC)",
		uuid: "Compendium.wfrp4e-ua3.journals.JournalEntry.rhVi4yeShlY5CqxI.JournalEntryPage.5fWdZeiNJ0VYNqin"
	},
	"ua2-blessings": {
		title: "Ubersreik Adventures II — The Blessings that Drew Blood: Killing Times",
		uuid: "Compendium.wfrp4e-ua2.journals.JournalEntry.A8R3vahlFHvd7zz1.JournalEntryPage.l5I1ak5rLfWsxQ8C"
	},
	goldgather: {
		title: "Warhammer Wiki — Goldgather’s End (citing Signs of Faith, p. 31)",
		url: "https://warhammerfantasy.fandom.com/wiki/Goldgather%27s_End"
	},
	schaffenfest: {
		title: "Enemy in Shadows — The Boatman Inn, Handout 6: The Schaffenfest",
		uuid: "Compendium.wfrp4e-eis.journals.JournalEntry.IjGUv51IPhj79Wxt.JournalEntryPage.E8nLFVw3Mmc024dc"
	},
	carnival: {
		title: "Power Behind the Throne — Chapter 5: Carnival Events",
		uuid: "Compendium.wfrp4e-pbtt.journals.JournalEntry.qnddoqf7stZdPo0E.JournalEntryPage.7jIcZdeBQ3C33ewh"
	},
	"carnival-default": { title: "Middenheim: City of Chaos (WFRP 1e) — Snotball & Other Pastimes: first week of Brauzeit" },
	"carnival-timing": {
		title: "Power Behind the Throne — The Carnival: deliberately flexible timing",
		uuid: "Compendium.wfrp4e-pbtt.journals.JournalEntry.qnddoqf7stZdPo0E.JournalEntryPage.AFepPfcG3XjWyshD"
	},
	"ubersreik-seizure": {
		title: "Starter Set, A Guide to Ubersreik — Welcome to Ubersreik: The Emperor Strikes Back",
		uuid: "Compendium.wfrp4e-starter-set.journals.JournalEntry.TSyoR9nSk7cehypG.JournalEntryPage.FZ6VFcaXq1EzHmXF"
	},
	"ubersreik-wiki": {
		title: "Warhammer Wiki — Ubersreik",
		url: "https://warhammerfantasy.fandom.com/wiki/Ubersreik"
	},
	"ranald-painting": {
		title: "Deft Steps, Light Fingers — The Cult of Ranald (p. 4)",
		uuid: "Compendium.wfrp4e-dslf.journals.JournalEntry.iGJbarHnUGTU2SKc.JournalEntryPage.A1r1CnpmdO9JKHEP"
	},
	"moot-delegation": {
		title: "Archives of the Empire I — Timeline of Halflings in the Old World",
		uuid: "Compendium.wfrp4e-archives1.journals.JournalEntry.g948GZpNWZCMRFup.JournalEntryPage.fA3pUspAyy2oRSNy"
	},
	"ubersreik-aftermath": {
		title: "Ubersreik Adventures III — The Aftermath (2513 and beyond)",
		uuid: "Compendium.wfrp4e-ua3.journals.JournalEntry.rhVi4yeShlY5CqxI.JournalEntryPage.OLHeFfPS3NTKAs3R"
	},
	"deposition-default": { title: "Package convention — 5 Nachexen 2512 IC, adopted from House of Joy by explicit GM request; exact published date unverified" },
	"ua2-lena-arrival": {
		title: "Ubersreik Adventures II — Bridge House Inn",
		uuid: "Compendium.wfrp4e-ua2.journals.JournalEntry.A8R3vahlFHvd7zz1.JournalEntryPage.F5mbAIF8BssmJ3GF"
	}
}, Ys = [
	{
		id: "hexenstag",
		name: "Hexenstag",
		month: 0,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The year opens with Witching Day. Its ill-omened night is associated with both moons being full and households sheltering behind protective charms.",
		sources: ["calendar", "moons"],
		endMonth: 0
	},
	{
		id: "year-blessing",
		name: "Year Blessing",
		month: 1,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "A holy day of Verena. In Altdorf, a procession from her temple-library concludes with food distributed to people in need.",
		sources: ["altdorf"],
		endMonth: 1
	},
	{
		id: "brynkulti",
		name: "Brynkulti",
		month: 2,
		day: 1,
		endDay: 1,
		region: "Ubersreik",
		summary: "Ubersreik celebrates Dwarf goldwork with a trade fair showcasing ornaments from Dawihafen and the Grey Mountains.",
		sources: ["ubersreik-festivals"],
		endMonth: 2
	},
	{
		id: "mitterfruhl",
		name: "Mitterfruhl",
		month: 3,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The spring equinox, outside the ordinary week. Local celebrations include fairs and rites welcoming growth.",
		sources: ["calendar", "altdorf"],
		endMonth: 3
	},
	{
		id: "schaffenfest",
		name: "Schaffenfest",
		month: 3,
		day: 1,
		endMonth: 4,
		endDay: 2,
		region: "Bögenhafen",
		summary: "The annual livestock fair opens on Mitterfruhl and lasts three days: the festival day and the first two days of Pflugzeit. Markets, sideshows and a tourney attract visitors from across the Reikland.",
		sources: ["schaffenfest"]
	},
	{
		id: "first-quaff",
		name: "First Quaff",
		month: 4,
		day: 33,
		endDay: 33,
		region: "Dwarf communities; also observed in Altdorf",
		summary: "Dwarf brewers open the first batch of the year. Elders judge the beer and the prospects it may foretell.",
		sources: ["altdorf"],
		endMonth: 4
	},
	{
		id: "magnustag",
		name: "Magnustag",
		month: 5,
		day: 10,
		endDay: 10,
		region: "Ubersreik",
		summary: "A carnival honouring Magnus the Pious. Ubersreik districts compete to build especially large effigies known as Maggies.",
		sources: ["ubersreik-festivals"],
		endMonth: 5
	},
	{
		id: "sigmartag",
		name: "Sigmartag",
		month: 5,
		day: 18,
		endDay: 18,
		region: "Empire",
		summary: "Sigmar’s principal holy day and traditional birthday. Processions, worship and civic celebrations mark the occasion.",
		sources: ["altdorf", "middenheim"],
		endMonth: 5
	},
	{
		id: "silburmesse",
		name: "Silburmesse",
		month: 6,
		day: 5,
		endDay: 5,
		region: "Ubersreik",
		summary: "Ubersreik’s silverwork fair brings customers and revenue to the town’s renowned silver trade.",
		sources: ["ubersreik-festivals"],
		endMonth: 6
	},
	{
		id: "sonnstill",
		name: "Sonnstill",
		month: 7,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The summer solstice, a festival day outside the ordinary week. Middenheim also marks its founding on this day, calling it Arturtag.",
		sources: ["calendar", "middenheim"],
		endMonth: 7
	},
	{
		id: "goldgathers-end",
		name: "Goldgather’s End",
		month: 8,
		day: 23,
		endMonth: 8,
		endDay: 23,
		region: "Empire",
		summary: "Celebrates the death of Emperor Boris Goldgather. Customs include gifts, wine drunk from a skull, and indignities visited upon misers; some observe a preceding fast.",
		sources: ["goldgather"]
	},
	{
		id: "saga",
		name: "Saga",
		month: 8,
		day: 33,
		endDay: 33,
		region: "Dwarf communities",
		summary: "Dwarf communities honour their ancestors through recitations of family history and great deeds.",
		sources: ["altdorf"],
		endMonth: 8
	},
	{
		id: "geheimnistag",
		name: "Geheimnistag",
		month: 9,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The Day of Mystery and its feared night fall outside the ordinary week. Both moons are associated with fullness, and many people avoid travelling after dark.",
		sources: ["calendar", "moons"],
		endMonth: 9
	},
	{
		id: "pie-week",
		name: "Pie Week",
		month: 11,
		day: 1,
		endDay: 8,
		region: "Empire",
		summary: "Eight days of Halfling baking traditions, pie markets and eating contests, enjoyed well beyond Halfling communities.",
		sources: ["altdorf"],
		endMonth: 11
	},
	{
		id: "mittherbst",
		name: "Mittherbst",
		month: 12,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The autumn equinox, outside the ordinary week. Communities mark the harvest and the approach of darker months.",
		sources: ["calendar", "altdorf"],
		endMonth: 12
	},
	{
		id: "middenheim-carnival",
		name: "Middenheim Carnival",
		month: 13,
		day: 1,
		endMonth: 13,
		endDay: 8,
		region: "Middenheim",
		summary: "Eight days of entertainments, contests, feasts, and festivities. This package uses 1–8 Brauzeit, the first-week-of-Brauzeit schedule in Middenheim: City of Chaos. Later books describe a rotating seasonal Carnival and deliberately leave its adventure date flexible; the packaged annual date is a default that can be moved.",
		sources: [
			"carnival-default",
			"carnival-timing",
			"middenheim",
			"carnival"
		]
	},
	{
		id: "second-breach",
		name: "Second Breach",
		month: 13,
		day: 33,
		endDay: 33,
		region: "Dwarf communities; also observed in Altdorf",
		summary: "A Dwarf drinking festival with renewed tasting of clan beer and remembrance of ancestors. Also called Second Breech in some references.",
		sources: ["altdorf"],
		endMonth: 13
	},
	{
		id: "mondstille",
		name: "Mondstille",
		month: 16,
		day: 1,
		endDay: 1,
		region: "Empire",
		summary: "The winter solstice, outside the ordinary week. Fires and rites honour endurance through winter and the eventual return of growth.",
		sources: ["calendar", "altdorf"],
		endMonth: 16
	},
	{
		id: "keg-end",
		name: "Keg End",
		month: 17,
		day: 33,
		endDay: 33,
		region: "Dwarf communities",
		summary: "The final Dwarf drinking festival of the year, when remaining old beer is consumed before it spoils.",
		sources: ["altdorf"],
		endMonth: 17
	}
], Xs = [
	{
		id: "foundation",
		title: "Founding of Übersreichdorf",
		year: -500,
		endYear: -500,
		approximate: !0,
		precision: "year",
		summary: "An Unberogen settlement develops in the Grey Mountain foothills; its name eventually becomes Ubersreik.",
		sources: ["ubersreik-history"]
	},
	{
		id: "sigmar-birth-tradition",
		title: "A disputed birthplace of Sigmar",
		year: -30,
		endYear: -30,
		approximate: !1,
		precision: "year",
		summary: "Vorbergland tradition places Sigmar’s birth in Ubersreik. Altdorf’s cult contests this claim; it is recorded here as a local tradition, not a settled fact.",
		sources: ["ubersreik-history"]
	},
	{
		id: "sigmar-temple",
		title: "Temple of Sigmar consecrated",
		year: 82,
		endYear: 82,
		approximate: !1,
		precision: "year",
		summary: "Johann Helstrum consecrates Ubersreik’s temple, the third temple dedicated to Sigmar.",
		sources: ["ubersreik-history"]
	},
	{
		id: "jungfreud-rise",
		title: "Rise of the Junge Frewida",
		year: 150,
		endYear: 150,
		approximate: !0,
		precision: "year",
		summary: "The branch of the Frewida clan later associated with House Jungfreud gains local prominence.",
		sources: ["ubersreik-history"]
	},
	{
		id: "odalrich",
		title: "Odalrich takes Ubersreik",
		year: 197,
		endYear: 197,
		approximate: !1,
		precision: "year",
		summary: "Odalrich von Jungefrewida claims the town and a ducal title; House Jungfreud traces its ancestry to him.",
		sources: ["ubersreik-history"]
	},
	{
		id: "azgaraz-emissaries",
		title: "Karak Azgaraz sends emissaries",
		year: 828,
		endYear: 828,
		approximate: !1,
		precision: "year",
		summary: "Dwarf records put the growing town at roughly ten thousand inhabitants; emissaries arrive to maintain relations.",
		sources: ["ubersreik-history"]
	},
	{
		id: "first-parravon",
		title: "First Parravon War",
		year: 881,
		endYear: 970,
		approximate: !1,
		precision: "year-range",
		summary: "Fighting over lands beyond the Grey Lady Pass ends with the Empire losing its foothold south of the mountains.",
		sources: ["ubersreik-history"]
	},
	{
		id: "black-plague",
		title: "The Black Plague",
		year: 1111,
		endYear: 1115,
		approximate: !1,
		precision: "year-range",
		summary: "The plague devastates Ubersreik. The ruling Jungfreuds withdraw to their mountain holdings.",
		sources: ["ubersreik-history"]
	},
	{
		id: "skaven-sack",
		title: "Skaven raze Ubersreik",
		year: 1121,
		endYear: 1121,
		approximate: !1,
		precision: "year",
		summary: "Skaven emerge from the Teufel and use the ruined town as a base for further raids.",
		sources: ["ubersreik-history"]
	},
	{
		id: "mandred",
		title: "Mandred liberates the ruins",
		year: 1124,
		endYear: 1124,
		approximate: !1,
		precision: "year",
		summary: "Mandred’s forces free Ubersreik. The town remains devastated.",
		sources: ["ubersreik-history"]
	},
	{
		id: "rebuilding",
		title: "Rebuilding with Karak Azgaraz",
		year: 1221,
		endYear: 1221,
		approximate: !1,
		precision: "year",
		summary: "Dwarf assistance restores the town and provides an extensive sewer system. House Bruner takes power.",
		sources: ["ubersreik-history"]
	},
	{
		id: "restless-dead",
		title: "Night of the Restless Dead",
		year: 1681,
		endYear: 1681,
		approximate: !1,
		precision: "year",
		summary: "The rising dead devastate the population. Duke Lambert orders burial grounds moved outside the town walls.",
		sources: ["ubersreik-history"]
	},
	{
		id: "gorkil",
		title: "Waaagh Gorkil!",
		year: 1707,
		endYear: 1707,
		approximate: !1,
		precision: "year",
		summary: "Greenskins destroy Ubersreik after Dwarf reinforcements fail to break through.",
		sources: ["ubersreik-history"]
	},
	{
		id: "black-rock-castle",
		title: "Black Rock Castle built",
		year: 1714,
		endYear: 1714,
		approximate: !1,
		precision: "year",
		summary: "House Bruner funds a new fortress above the ruins, using stone bought from Jungfreud holdings.",
		sources: ["ubersreik-history"]
	},
	{
		id: "red-pox",
		title: "Grey Lady Pass closed",
		year: 1813,
		endYear: 1813,
		approximate: !1,
		precision: "year",
		summary: "The pass is sealed against the spread of Red Pox from Bretonnia.",
		sources: ["ubersreik-history"]
	},
	{
		id: "poisoned-feast",
		title: "The Poisoned Feast",
		year: 1940,
		endYear: 1940,
		approximate: !1,
		precision: "year",
		summary: "Drachenfels destroys the ruling Bruner line at his feast. House Jungfreud retakes Ubersreik and its castle.",
		sources: ["ubersreik-history"]
	}
], Zs = [
	{
		id: "recognition",
		title: "Jungfreud rule formally recognised",
		year: 2009,
		endYear: 2009,
		approximate: !1,
		precision: "year",
		summary: "The Reikland Diet recognises House Jungfreud’s claim, provoking opposition from House Walfen.",
		sources: ["ubersreik-history"]
	},
	{
		id: "walfen-siege",
		title: "Walfen besieges Ubersreik",
		year: 2012,
		endYear: 2012,
		approximate: !1,
		precision: "year",
		summary: "The Jungfreuds retain their lands by accepting Duke Wiprecht’s overlordship and surrendering hostages.",
		sources: ["ubersreik-history"]
	},
	{
		id: "vlad",
		title: "Vlad von Carstein sacks Ubersreik",
		year: 2049,
		endYear: 2049,
		approximate: !1,
		precision: "season",
		summary: "The city falls during the First Vampire Wars. The source specifies early autumn, but no month or day.",
		sources: ["ubersreik-history"]
	},
	{
		id: "second-parravon",
		title: "Second Parravon War",
		year: 2141,
		endYear: 2149,
		approximate: !1,
		precision: "year-range",
		summary: "Parravon attacks while Ubersreik troops serve elsewhere. The town is sacked twice, but Black Rock Castle holds.",
		sources: ["ubersreik-history"]
	},
	{
		id: "great-rift",
		title: "The Great Rift",
		year: 2203,
		endYear: 2203,
		approximate: !1,
		precision: "year",
		summary: "A rift at Castle Drachenfels unleashes a week of daemonic devastation that sharply reduces Ubersreik’s population.",
		sources: ["ubersreik-history"]
	},
	{
		id: "great-war",
		title: "Troops leave for the Great War",
		year: 2302,
		endYear: 2302,
		approximate: !1,
		precision: "year",
		summary: "Ubersreik contributes soldiers to Magnus Bildhofen’s campaign against Chaos in Kislev.",
		sources: ["ubersreik-history"]
	},
	{
		id: "zzadrag",
		title: "Waaagh Zzadrag!",
		year: 2303,
		endYear: 2303,
		approximate: !1,
		precision: "year",
		summary: "Before those soldiers return, Greenskins destroy Ubersreik and continue into Böhrn.",
		sources: ["ubersreik-history"]
	},
	{
		id: "zaladrin",
		title: "Zaladrin agrees to rebuild",
		year: 2304,
		endYear: 2304,
		approximate: !1,
		precision: "year",
		summary: "Karak Azgaraz agrees to help rebuild Ubersreik and its defences following negotiations with Emperor Magnus.",
		sources: ["ubersreik-history"]
	},
	{
		id: "third-parravon",
		title: "Third Parravon War",
		year: 2308,
		endYear: 2310,
		approximate: !1,
		precision: "year-range",
		summary: "War spreads through the Grey Lady Pass before King Zaladrin brokers peace.",
		sources: ["ubersreik-history"]
	},
	{
		id: "fourth-parravon",
		title: "Fourth Parravon War",
		year: 2401,
		endYear: 2405,
		approximate: !1,
		precision: "year-range",
		summary: "Ubersreik survives repeated sieges at enormous cost to its population.",
		sources: ["ubersreik-history"]
	},
	{
		id: "grom",
		title: "Waaagh Grom!",
		year: 2420,
		endYear: 2422,
		approximate: !1,
		precision: "year-range",
		summary: "Greenskin attacks and sieges further exhaust the town and surrounding Vorbergland.",
		sources: ["ubersreik-history"]
	},
	{
		id: "fifth-parravon",
		title: "Fifth Parravon War",
		year: 2474,
		endYear: 2474,
		approximate: !1,
		precision: "season",
		summary: "Duc Gaston attacks in spring; six months of fighting precede his withdrawal. Exact dates are not supplied.",
		sources: ["ubersreik-history"]
	},
	{
		id: "maisontaal",
		title: "Battle for la Maisontaal",
		year: 2491,
		endYear: 2491,
		approximate: !1,
		precision: "year",
		summary: "An invasion of the Grey Lady Pass worsens relations with Parravon when Ubersreik fails to assist.",
		sources: ["ubersreik-history"]
	},
	{
		id: "sigismund-inherits",
		title: "Sigismund inherits the duchy",
		year: 2495,
		endYear: 2495,
		approximate: !1,
		precision: "year",
		summary: "Sigismund von Jungfreud inherits Ubersreik and moves his court into Black Rock Castle.",
		sources: ["ubersreik-history"]
	},
	{
		id: "deposition",
		title: "Imperial seizure of Ubersreik",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (provisional package default)",
		summary: "Karl-Franz’s midnight edict removes Jungfreud rule. Altdorf troops march towards Ubersreik at dawn the next day, and Sigismund retreats to Black Rock. This entry dates the deposition; it does not assign the same date to every stage of the occupation.",
		sources: [
			"ubersreik-history",
			"ua3-occupation",
			"ubersreik-seizure",
			"deposition-default"
		],
		date: {
			month: 1,
			day: 5,
			basis: "5 Nachexen is the package’s provisional date, adopted from House of Joy by explicit GM request. Published sources establish early 2512 IC; their exact day remains unverified."
		}
	},
	{
		id: "bruner-ranald-painting",
		title: "Gustav von Bruner commissions a painting of Ranald and Shallya",
		year: 2226,
		endYear: 2226,
		approximate: !1,
		precision: "year",
		summary: "Baron Gustav von Bruner of Ubersreik commissions the Tilean artist Grottio to depict Ranald and Shallya, hoping the offering will improve his gambling fortunes.",
		sources: ["ranald-painting", "ubersreik-wiki"]
	},
	{
		id: "moot-exploratory-committee",
		title: "The Moot sends an exploratory committee to Ubersreik",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "year",
		summary: "News of Ubersreik’s self-government prompts a semi-official visit from the Moot, whose representatives are exploring possibilities for their own independence.",
		sources: ["moot-delegation"]
	},
	{
		id: "freiburg-charter",
		title: "Ubersreik receives a Freiburg charter",
		year: 2516,
		endYear: 2516,
		approximate: !1,
		precision: "year (published future chronology)",
		summary: "In the published future chronology, Sigismund grants Ubersreik a Freiburg charter, retaining lordship of the duchy while a guild council governs within the city. This is a possible campaign future, subject to player actions and GM changes.",
		sources: ["ubersreik-aftermath"]
	}
], Qs = [
	{
		id: "blessings-patti-durst",
		title: "Patti Durst murdered",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 5,
			day: 16,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The Rhyan victim is killed at a coaching inn near Ubersreik.",
		sources: ["ua2-blessings"]
	},
	{
		id: "blessings-lena-arrives",
		title: "Lena Stein arrives in Ubersreik",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 5,
			day: 17,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The musician reaches Ubersreik with her luggage and takes lodgings at the Theatre Varieté.",
		sources: ["ua2-lena-arrival", "ua2-blessings"]
	},
	{
		id: "blessings-yan-traum",
		title: "Yan Traum murdered",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 6,
			day: 17,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The Ulrican zealot is killed while sleeping at the chapel of Ulric.",
		sources: ["ua2-blessings"]
	},
	{
		id: "blessings-werner-klep",
		title: "Werner Klep murdered",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 6,
			day: 29,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The devotee of Ranald is killed at the docks.",
		sources: ["ua2-blessings"]
	},
	{
		id: "blessings-klein-calvin",
		title: "Klein Calvin murdered",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 8,
			day: 27,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The Sigmarite victim is killed at a Sigmarite-sponsored orphanage.",
		sources: ["ua2-blessings"]
	},
	{
		id: "blessings-katherine-hartung",
		title: "Katherine Hartung murdered",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 8,
			day: 30,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The Shallyan priestess becomes the latest victim immediately before the investigation begins.",
		sources: ["ua2-blessings"]
	},
	{
		id: "blessings-investigation-start",
		title: "The Blessings that Drew Blood — assumed adventure start",
		year: 2512,
		endYear: 2512,
		approximate: !1,
		precision: "day (scenario default; year assumed)",
		date: {
			month: 8,
			day: 31,
			basis: "Published month/day from The Blessings that Drew Blood; 2512 IC is the package’s assumed campaign year. The adventure explicitly permits moving the schedule when its starting date changes."
		},
		summary: "The adventure assumes that the investigation starts on this date, with two days remaining for the killer to find her final victim.",
		sources: ["ua2-blessings"]
	}
], $s = [
	{
		title: "Zwiebelfest",
		text: "The Starter Set places Ubersreik’s onion festival in the second week of winter. No exact day is assigned here.",
		sources: ["ubersreik-festivals"]
	},
	{
		title: "Adventure-relative dates",
		text: "The Blessings that Drew Blood assumes a start on 31 Vorgeheim. Its seven dated setup events are included as GM-only, non-repeating entries using 2512 IC as the package’s assumed year. They are labelled scenario defaults; move them if the adventure starts at another time.",
		sources: ["ua2-blessings"]
	},
	{
		title: "Deposition date audit",
		text: "The package uses 5 Nachexen 2512 IC for the deposition, adopting the House of Joy date at the GM’s explicit request. This is provisional, not a verified canonical day. The Starter Set establishes early 2512 IC; UA III describes the midnight decree and an army march the following dawn. Replace the provisional day if a precise published date is established.",
		sources: [
			"ubersreik-seizure",
			"ua3-occupation",
			"deposition-default"
		]
	},
	{
		title: "Middenheim Carnival — packaged default",
		text: "The older Middenheim: City of Chaos account places Carnival in the first week of Brauzeit, immediately after Mittherbst. This package therefore includes an annual 1–8 Brauzeit event with no date prompt. Power Behind the Throne deliberately leaves the date open to suit the adventure, and the fourth-edition city book describes a four-year seasonal rotation. The default is a sourced convention, not a claim that every edition uses the same schedule.",
		sources: [
			"carnival-default",
			"carnival-timing",
			"middenheim",
			"carnival"
		]
	},
	{
		title: "Ubersreik wiki and edition context",
		text: "The wiki’s 2226 IC painting commission is corroborated by Deft Steps, Light Fingers. Its accounts of freetown status mix editions and use relative phrases such as “two years ago”; those are not converted into new absolute dates. The 2516 Freiburg charter is recorded separately as the fourth-edition published future chronology.",
		sources: [
			"ubersreik-wiki",
			"ranald-painting",
			"ubersreik-aftermath"
		]
	}
], ec = {
	sources: Js,
	holidays: Ys,
	history: [
		...Xs,
		...Zs,
		...Qs
	].sort((e, t) => e.year - t.year),
	researchNotes: $s
}, tc = {
	months: [
		{
			name: "Hexenstag",
			abbreviation: "Hex",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -1
		},
		{
			name: "Nachexen",
			abbreviation: "Nac",
			numberOfDays: 32,
			intercalary: !1,
			numericRepresentation: 1
		},
		{
			name: "Jahrdrung",
			abbreviation: "Jah",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 2
		},
		{
			name: "Mitterfruhl",
			abbreviation: "Mit",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -2
		},
		{
			name: "Pflugzeit",
			abbreviation: "Pfl",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 3
		},
		{
			name: "Sigmarzeit",
			abbreviation: "Sig",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 4
		},
		{
			name: "Sommerzeit",
			abbreviation: "Som",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 5
		},
		{
			name: "Sonnstill",
			abbreviation: "Son",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -3
		},
		{
			name: "Vorgeheim",
			abbreviation: "Vor",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 6
		},
		{
			name: "Geheimnistag",
			abbreviation: "Geh",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -4
		},
		{
			name: "Nachgeheim",
			abbreviation: "Nac",
			numberOfDays: 32,
			intercalary: !1,
			numericRepresentation: 7
		},
		{
			name: "Erntezeit",
			abbreviation: "Ern",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 8
		},
		{
			name: "Mittherbst",
			abbreviation: "Mit",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -5
		},
		{
			name: "Brauzeit",
			abbreviation: "Bra",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 9
		},
		{
			name: "Kaldezeit",
			abbreviation: "Kal",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 10
		},
		{
			name: "Ulriczeit",
			abbreviation: "Ulr",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 11
		},
		{
			name: "Mondstille",
			abbreviation: "Mon",
			numberOfDays: 1,
			intercalary: !0,
			numericRepresentation: -6
		},
		{
			name: "Vorhexen",
			abbreviation: "Vor",
			numberOfDays: 33,
			intercalary: !1,
			numericRepresentation: 12
		}
	],
	weekdays: [
		{
			name: "Wellentag",
			abbreviation: "We"
		},
		{
			name: "Aubentag",
			abbreviation: "Au"
		},
		{
			name: "Marktag",
			abbreviation: "Ma"
		},
		{
			name: "Backertag",
			abbreviation: "Ba"
		},
		{
			name: "Bezahltag",
			abbreviation: "Be"
		},
		{
			name: "Konistag",
			abbreviation: "Ko"
		},
		{
			name: "Angestag",
			abbreviation: "An"
		},
		{
			name: "Festag",
			abbreviation: "Fe"
		}
	]
}, nc = "wfrp4e-compatibility-box-imperial", G = tc.months, rc = tc.weekdays, ic = 86400, ac = (e, t) => (e % t + t) % t;
function oc(e) {
	if (!Number.isFinite(e) || Math.abs(e) > 2 ** 53 - 1) throw Error("Calendar timestamp is outside the supported range.");
	e = Math.floor(e);
	let t = Math.floor(e / ic), n = Math.floor(t / 400), r = n + 1, i = ac(t, 400), a = 0, o = n * 394;
	for (; i >= G[a].numberOfDays;) {
		let e = G[a++];
		i -= e.numberOfDays, e.intercalary || (o += e.numberOfDays);
	}
	let s = ac(e, ic);
	return {
		year: r,
		month: a,
		day: i,
		hour: Math.floor(s / 3600),
		minute: Math.floor(s / 60) % 60,
		second: s % 60,
		weekday: ac(o + i, 8)
	};
}
function sc(e) {
	let t = G[e.month];
	if (!Object.values(e).every(Number.isSafeInteger) || !t || e.day < 0 || e.day >= t.numberOfDays || e.hour < 0 || e.hour >= 24 || e.minute < 0 || e.minute >= 60 || e.second < 0 || e.second >= 60) throw Error("Choose a valid Imperial calendar date and time.");
	let n = ((e.year - 1) * 400 + G.slice(0, e.month).reduce((e, t) => e + t.numberOfDays, 0) + e.day) * ic + e.hour * 3600 + e.minute * 60 + e.second;
	if (!Number.isSafeInteger(n)) throw Error("Calendar date is outside the supported range.");
	return n;
}
function cc(e, t = !1) {
	let n = oc(e), r = G[n.month], i = (e) => String(e).padStart(2, "0");
	return t ? `${n.year} ${r.name} ${i(n.day + 1)} ${i(n.hour)}:${i(n.minute)}:${i(n.second)}` : `${r.intercalary ? "" : `${rc[n.weekday].name}, `}${r.name} ${i(n.day + 1)}, ${n.year}`;
}
function lc() {
	return {
		id: nc,
		name: "WFRP Imperial Calendar",
		description: "Compatibility Box: 400 days, eight weekdays, six festivals outside the week; timestamp zero displays IC year 1.",
		years: {
			yearZero: 0,
			firstWeekday: 0
		},
		months: { values: G.map((e) => ({
			name: e.name,
			abbreviation: e.abbreviation,
			ordinal: Math.max(1, e.numericRepresentation),
			days: e.numberOfDays,
			intercalary: e.intercalary,
			startingWeekday: null
		})) },
		days: {
			values: rc.map((e, t) => ({
				...e,
				ordinal: t + 1
			})),
			daysPerYear: 400,
			hoursPerDay: 24,
			minutesPerHour: 60,
			secondsPerMinute: 60
		},
		seasons: { values: [
			{
				name: "Spring",
				dayStart: 17,
				dayEnd: 116
			},
			{
				name: "Summer",
				dayStart: 117,
				dayEnd: 216
			},
			{
				name: "Fall",
				dayStart: 217,
				dayEnd: 316
			},
			{
				name: "Winter",
				dayStart: 317,
				dayEnd: 16
			}
		] }
	};
}
// src/module/functions/calendars/content.ts
var K = "foundryvtt-simple-calendar-reborn", q = "simple-timekeeping", J = (e) => e.replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function uc(e) {
	let t = 2166136261, n = 5381;
	for (let r of e) t = Math.imul(t ^ r.charCodeAt(0), 16777619), n = Math.imul(n, 33) ^ r.charCodeAt(0);
	return (t >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function dc(e) {
	return `<p><strong>Sources:</strong> ${e.map((e) => {
		let t = ec.sources[e];
		if (!t) throw Error(`Unknown calendar source: ${e}`);
		return t.uuid ? `@UUID[${t.uuid}]{${t.title}}` : t.url ? `<a href="${J(t.url)}">${J(t.title)}</a>` : J(t.title);
	}).join("; ")}</p>`;
}
function fc(e) {
	let t = G[e.month], n = `${t.intercalary ? "" : `${e.day} `}${t.name}`;
	return e.month === e.endMonth && e.day === e.endDay ? n : `${n} – ${e.endDay} ${G[e.endMonth].name}`;
}
function pc(e) {
	let t = e.date ? `${e.date.day} ${G[e.date.month].name} ` : "";
	return `${e.approximate ? "c. " : ""}${t}${e.year}${e.endYear === e.year ? "" : `–${e.endYear}`} IC (${e.precision})`;
}
function mc(e, t, n, r, i) {
	return {
		_id: uc(`${e}:${t}`),
		name: n,
		folder: null,
		ownership: { default: i },
		flags: { [e]: { calendarContent: {
			id: t,
			version: 1
		} } },
		pages: [{
			_id: uc(`${e}:${t}:details`),
			name: n,
			type: "text",
			text: {
				format: 1,
				content: r
			},
			ownership: { default: -1 },
			flags: {}
		}]
	};
}
function hc(e, t, n, r, i, a) {
	if (i) {
		let a = (e) => {
			let { year: t, month: n, day: r, hour: i, minute: a, second: o } = oc(e);
			return {
				year: t,
				month: n,
				day: r,
				hour: i,
				minute: a,
				seconds: o
			};
		};
		e.flags[K] = { noteData: {
			calendarId: i,
			startDate: a(t),
			endDate: a(n),
			allDay: t % 86400 == 0 && (n + 1) % 86400 == 0,
			repeats: r ? 3 : 0,
			order: 0,
			categories: [],
			remindUsers: [],
			macro: "none",
			fromPredefined: !1
		} }, e.flags.core = { sheetClass: `${K}.NoteSheet` };
	}
	a && (e.pages[0].flags[q] = {
		allDay: t % 86400 == 0 && (n + 1) % 86400 == 0,
		notify: "none",
		eventTime: t,
		eventEnd: n,
		repeat: r ? "year" : ""
	});
}
function gc(e, t, n, r) {
	let i = [];
	if (t.holidays !== !1) for (let t of ec.holidays) {
		let a = sc({
			year: r,
			month: t.month,
			day: t.day - 1,
			hour: 0,
			minute: 0,
			second: 0
		}), o = sc({
			year: r,
			month: t.endMonth,
			day: t.endDay - 1,
			hour: 23,
			minute: 59,
			second: 59
		}), s = mc(e, t.id, t.name, `<p><strong>${J(fc(t))}</strong> · ${J(t.region)} · Annual observance</p><p>${J(t.summary)}</p>${dc(t.sources)}`, 2);
		hc(s, a, o, !0, n.calendarId, n.timekeeping), i.push(s);
	}
	if (t.history !== !1) {
		let t = mc(e, "ubersreik-history", "Ubersreik — Historical Almanac", `<p>GM reference. Published years and ranges are retained. Exact-date entries identify their date basis: published scenario dates use an assumed campaign year, and the deposition uses the explicitly approved provisional date of 5 Nachexen 2512 IC.</p><table><thead><tr><th>Date and precision</th><th>Event</th></tr></thead><tbody>${ec.history.map((e) => `<tr><td>${J(pc(e))}</td><td><strong>${J(e.title)}</strong><p>${J(e.summary)}</p>${e.date ? `<p><strong>Date basis:</strong> ${J(e.date.basis)}</p>` : ""}${dc(e.sources)}</td></tr>`).join("")}</tbody></table><h2>Dating notes and movable festivals</h2>${ec.researchNotes.map((e) => `<h3>${J(e.title)}</h3><p>${J(e.text)}</p>${dc(e.sources)}`).join("")}`, 0);
		i.push(t);
		for (let t of ec.history) {
			if (!t.date) continue;
			let r = sc({
				year: t.year,
				month: t.date.month,
				day: t.date.day - 1,
				hour: 0,
				minute: 0,
				second: 0
			}), a = mc(e, `history-${t.id}`, t.title, `<p><strong>${J(pc(t))}</strong></p><p>${J(t.summary)}</p><p><strong>Date basis:</strong> ${J(t.date.basis)}</p>${dc(t.sources)}`, 0);
			hc(a, r, r + 86400 - 1, !1, n.calendarId, n.timekeeping), i.push(a);
		}
	}
	return i;
}
// src/module/foundry/integrations/imperial-calendar/event-refresh.ts
var _c = !1;
function vc(e) {
	e.flags["foundryvtt-simple-calendar-reborn"]?.noteData && !_c && (_c = !0, queueMicrotask(() => {
		_c = !1;
		let e = ui?.windows;
		for (let t of Object.values(e ?? {})) t.id === "fsc-if" && t.render(!1);
	}));
}
// src/module/functions/calendars/recurrence.ts
var yc = (e, t, n) => sc({
	year: e,
	month: t,
	day: n,
	hour: 0,
	minute: 0,
	second: 0
});
function bc(e, t, n, r) {
	let i = e.isVisible, a = e.getDisplayDate;
	e.isVisible = function(e, n, r, a) {
		let o = t(this.entryId, e);
		if (!o) return i.call(this, e, n, r, a);
		if (!this.canUserView()) return !1;
		let s = yc(n, r, a);
		return o.occurrences(s, s + 86400).length > 0;
	}, e.getDisplayDate = function(e) {
		let i = t(this.entryId);
		if (!i || !this.canUserView()) return a.call(this, e);
		let o = n(), s = i.occurrences(o, o + 86400)[0];
		if (!s) return a.call(this, e);
		let c = i.allDay ? s.end - 1 : s.end, l = r(s.start, i.allDay), u = r(c, i.allDay);
		return l === u ? l : `${l} – ${u}`;
	};
}
// src/module/foundry/settings/is-optional-feature-enabled.ts
function Y(e) {
	if (!gs(e)) return !1;
	if (e === "bossBar") return game?.system.id === "wfrp4e" && ys.some((e) => game?.settings.get("wfrp4e-compatibility-box", vs[e]) === !0);
	let t = hs[e].settingKey;
	return t !== null && game?.settings.get("wfrp4e-compatibility-box", t) !== !1;
}
// src/module/functions/settings-presets/values.ts
function xc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function X(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => X(e, t[n]));
	if (xc(e) && xc(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && X(e[n], t[n]));
	}
	return e === t;
}
function Sc(e) {
	if (e !== void 0) try {
		let t = JSON.stringify(e);
		return t === void 0 ? String(e) : JSON.parse(t);
	} catch {
		return String(e);
	}
}
function Cc(e) {
	return e === void 0 ? "(not set)" : JSON.stringify(e, null, 2) ?? String(e);
}
function wc(e) {
	if (e.length < 2 || !e.every(xc)) return null;
	let t = e;
	return [...new Set(t.flatMap((e) => Object.keys(e)))].sort().filter((e) => t.some((n) => Object.hasOwn(n, e) !== Object.hasOwn(t[0], e) || !X(n[e], t[0][e])));
}
function Tc(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => Tc(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Tc(t, n)]));
}
// src/module/foundry/integrations/simple-timekeeping/calendar.ts
function Ec(e, t) {
	let n = Object.getPrototypeOf(e.calendar), r = n.timeToComponents;
	n.timeToComponents = function(e = 0) {
		let n = r.call(this, e);
		return t() ? {
			...n,
			dayOfWeek: oc(e).weekday
		} : n;
	}, e.initializeCalendar();
}
// src/module/functions/calendars/configuration.ts
function Dc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Calendar configuration is unavailable or invalid.");
	return structuredClone(e);
}
function Oc(e, t) {
	let n = Dc(e), r = Dc(t), i = lc(), a = r[i.id], o = a ? Dc(a) : {}, s = {
		...o,
		...i
	}, c = o.months?.values;
	return Array.isArray(c) && (s.months.values = i.months.values.map((e) => ({
		...c.find((t) => t && typeof t == "object" && !Array.isArray(t) && t.name === e.name),
		...e
	}))), {
		configuration: {
			...n,
			calendar: i.id
		},
		customCalendars: {
			...r,
			[i.id]: s
		}
	};
}
function kc(e, t, n, r) {
	if (!Array.isArray(e)) throw Error("Simple Calendar configuration is unavailable.");
	if (!e.some((e) => e?.id === t)) throw Error("Choose an active Simple Calendar before applying the Imperial preset.");
	return e.map((e) => {
		let i = Dc(e);
		if (i.id !== t) return i;
		let a = Array.isArray(i.months) ? i.months : [], o = (e, t) => e.find((e) => e && typeof e == "object" && !Array.isArray(e) && e.name === t) ?? {}, s = G.map((e, t) => {
			let n = o(a, e.name);
			return {
				...n,
				...e,
				id: n.id ?? `wfrp-month-${t}`,
				description: n.description ?? "",
				numericRepresentationOffset: 0,
				numberOfLeapYearDays: e.numberOfDays,
				intercalaryInclude: !1,
				startingWeekday: null
			};
		}), c = Array.isArray(i.weekdays) ? i.weekdays : [], l = rc.map((e, t) => {
			let n = o(c, e.name);
			return {
				...n,
				...e,
				id: n.id ?? `wfrp-weekday-${t}`,
				numericRepresentation: t + 1
			};
		}), u = {
			...Dc(i.year),
			yearZero: 1,
			firstWeekday: 0
		}, d = {
			...Dc(i.leapYear),
			rule: "none",
			customMod: 0,
			startingYear: 0
		}, f = {
			...Dc(i.time),
			hoursInDay: 24,
			minutesInHour: 60,
			secondsInMinute: 60,
			...r ? { gameTimeRatio: 0 } : {}
		}, p = {
			...Dc(i.general),
			gameWorldTimeIntegration: r ? "third-party" : "mixed"
		}, m = {
			...i,
			name: "WFRP Imperial Calendar",
			months: s,
			weekdays: l,
			year: u,
			leapYear: d,
			time: f,
			general: p
		};
		if (!X(m, i)) {
			let e = oc(n);
			m.currentDate = {
				year: e.year,
				month: e.month,
				day: e.day,
				seconds: (n % 86400 + 86400) % 86400
			};
		}
		return m;
	});
}
// src/module/foundry/integrations/simple-timekeeping/preset.ts
var Ac = "simple-timekeeping", jc = {
	title: "Simple Timekeeping & Calendar — WFRP Imperial Calendar",
	enabled: () => game?.system.id === "wfrp4e" && Y("simpleTimekeeping"),
	additionalSettings: () => {
		let e = Oc(game?.settings.get(Ac, "configuration"), game?.settings.get(Ac, "customCalendars"));
		return [{
			namespace: Ac,
			key: "customCalendars",
			value: e.customCalendars
		}, {
			namespace: Ac,
			key: "configuration",
			value: e.configuration
		}];
	}
};
// src/module/foundry/integrations/simple-timekeeping/register-integration.ts
function Mc() {
	if (game?.system.id !== "wfrp4e" || !Y("simpleTimekeeping")) return !1;
	let e = game.settings.get(Ac, "configuration"), t = game.settings.get(Ac, "customCalendars"), n = lc(), r = t?.[e.calendar ?? ""];
	return !r || e.calendar !== n.id ? !1 : X(r.years, n.years) && X(r.days, n.days) && r.months.values.length === n.months.values.length && n.months.values.every((e, t) => Object.entries(e).every(([e, n]) => X(r.months.values[t]?.[e], n)));
}
function Nc() {
	W("simple-timekeeping") && Y("simpleTimekeeping") && game?.system.id === "wfrp4e" && Hooks.once("initSimpleTimekeeping", () => {
		Ec(game.time, Mc);
	});
}
// src/module/foundry/integrations/imperial-calendar/recurrence.ts
var Pc = /* @__PURE__ */ new WeakSet(), Fc = /* @__PURE__ */ new WeakSet(), Ic, Lc = !1, Rc = () => [...game.journal];
function zc() {
	if (!game?.ready || !Y("simpleCalendar") || !Mc()) return !1;
	let e = game.settings.get(K, "active-calendar");
	return game.settings.get(K, "calendar-configuration")?.find((t) => t.id === e)?.year.yearZero === 1;
}
function Bc(t, n) {
	if (!zc()) return;
	let r = Rc().find((e) => e.id === t), i = r?.flags[K]?.noteData, a = r?.flags[e]?.calendarSync;
	if (!a || !i || n && n !== i.calendarId || i.calendarId !== game.settings.get("foundryvtt-simple-calendar-reborn", "active-calendar")) return;
	let o = Rc().find((e) => e.id === a.journal)?.pages?.contents.find((e) => e.id === a.page), s = ui?.simpleTimekeeping;
	if (o && Number.isFinite(o.flags["simple-timekeeping"]?.eventTime) && s?.getEventOccurrences) return {
		allDay: !!o.flags[q]?.allDay,
		occurrences: (e, t) => s.getEventOccurrences(o, e, t)
	};
}
function Vc() {
	let e = Ic.visibleCalendar, t = e.getMonthAndDayIndex("selected"), n = t.month === void 0 ? e.getMonthAndDayIndex() : t;
	return yc(t.month === void 0 ? e.year.numericRepresentation : e.year.selectedYear, n.month ?? 0, n.day ?? 0);
}
function Hc() {
	if (Lc || !zc()) return;
	let e = game.settings.menus?.get(`${K}.calendar-main-app`)?.type;
	if (!e) return;
	Ic ??= new e();
	let t = Ic.visibleCalendar;
	for (let e of Rc()) {
		let n = e.flags[K]?.noteData;
		if (!n || n.calendarId !== t.id) continue;
		let r = t.clone();
		r.year.selectedYear = n.startDate.year, r.getMonthAndDayIndex = () => ({
			month: n.startDate.month,
			day: n.startDate.day
		});
		let i = r.toTemplate().selectedDay.notes[0];
		if (!i) continue;
		let a = Object.getPrototypeOf(i);
		if (Pc.has(a)) return;
		Pc.add(a), Lc = !0;
		let o = globalThis.SimpleCalendar.api;
		bc(a, Bc, Vc, (e, t) => o.formatTimestamp(e, t ? "MMMM DD, YYYY" : "MMMM DD, YYYY HH:mm:ss"));
		let s = e.sheet;
		s?.updateNoteRepeatDropdown && Wc(s), Ic.render(!1);
		return;
	}
}
function Uc(e) {
	let t = Bc(e.object.id), n = e.journalData.flags[K]?.noteData.repeats;
	if (!t && n !== 4) return;
	let r = e.appWindow?.querySelector(`#scNoteRepeats_${e.object.id}`);
	r && ((t ? [
		"Never",
		"Weekly",
		"Monthly",
		"Yearly",
		"Daily"
	] : [
		"",
		"",
		"",
		"",
		"Daily"
	]).forEach((e, t) => {
		e && !r.querySelector(`option[value="${t}"]`) && r.add(new Option(e, String(t)));
	}), r.value = String(e.journalData.flags[K].noteData.repeats));
}
function Wc(e) {
	let t = Object.getPrototypeOf(e);
	if (!Fc.has(t)) {
		Fc.add(t);
		let n = t.getData, r = t.updateNoteRepeatDropdown;
		t.getData = async function() {
			let e = await n.call(this);
			return (Bc(this.object.id) || this.journalData.flags["foundryvtt-simple-calendar-reborn"]?.noteData.repeats === 4) && (e.edit.repeatOptions[4] = "Daily", this.journalData.flags["foundryvtt-simple-calendar-reborn"]?.noteData.repeats === 4 && (e.display.repeatsDisplay = "Daily")), e;
		}, t.updateNoteRepeatDropdown = function() {
			r.call(this), Uc(this);
		}, e.render(!1);
	}
	Uc(e);
}
function Gc() {
	Hooks.on("simple-calendar-ready", Hc), Hooks.on("ready", Hc), Hooks.on("renderMainApp", Hc), Hooks.on("createJournalEntry", () => queueMicrotask(Hc)), Hooks.on("updateJournalEntry", () => queueMicrotask(Hc)), Hooks.on("updateJournalEntryPage", (t) => {
		let n = t;
		for (let t of Rc()) {
			let r = t.flags[e]?.calendarSync;
			r?.journal === n.parent?.id && r?.page === n.id && vc(t);
		}
	}), Hooks.on("renderNoteSheet", (e) => Wc(e));
}
// src/module/functions/calendars/event-sync.ts
var Kc = [
	"",
	"week",
	"month",
	"year",
	"day"
], qc = (e) => sc({
	...e,
	second: e.seconds
}), Jc = (e) => {
	let { year: t, month: n, day: r, hour: i, minute: a, second: o } = oc(e);
	return {
		year: t,
		month: n,
		day: r,
		hour: i,
		minute: a,
		seconds: o
	};
};
function Yc(e) {
	let t = Kc[e.repeats];
	if (t === void 0) throw Error("Unsupported Simple Calendar recurrence");
	let n = qc(e.startDate), r = qc(e.endDate);
	if (e.allDay && (n = Math.floor(n / 86400) * 86400, r = Math.floor(r / 86400) * 86400 + 86399), !Number.isFinite(n) || !Number.isFinite(r) || r < n) throw Error("Invalid calendar event dates");
	return {
		eventTime: n,
		eventEnd: r,
		allDay: e.allDay,
		repeat: t
	};
}
function Xc(e, t) {
	let n = Kc.indexOf(e.repeat ?? "");
	if (n < 0) throw Error(`Simple Calendar cannot represent ${e.repeat} recurrence`);
	let r = e.eventTime, i = e.eventEnd || r;
	if (e.allDay && (r = Math.floor(r / 86400) * 86400, i = Math.floor(Math.max(i, r) / 86400) * 86400 + 86399), !Number.isFinite(r) || !Number.isFinite(i) || i < r) throw Error("Invalid calendar event dates");
	return {
		calendarId: t,
		startDate: Jc(r),
		endDate: Jc(i),
		allDay: !!e.allDay,
		repeats: n
	};
}
function Zc(e, t) {
	return Object.fromEntries([.../* @__PURE__ */ new Set([
		"default",
		...Object.keys(e),
		...Object.keys(t)
	])].map((n) => {
		let r = t[n] ?? t.default ?? -1;
		return [n, r < 0 ? e[n] ?? e.default ?? 0 : r];
	}));
}
// src/module/functions/calendars/migration.ts
function Qc(e) {
	return `${e.day + 1} ${e.monthName} ${e.year}, ${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.seconds).padStart(2, "0")}`;
}
function $c(e) {
	let t = G.findIndex((t) => t.name.toLocaleLowerCase() === e.monthName.trim().toLocaleLowerCase());
	if (t < 0) throw Error(`No Imperial month matches “${e.monthName}”. Choose elapsed time or adjust the source calendar.`);
	return sc({
		year: e.year,
		month: t,
		day: e.day,
		hour: e.hour,
		minute: e.minute,
		second: e.seconds
	});
}
var el = (e) => `${e.journal}/${e.page ?? ""}`;
function tl(e, t) {
	let n = {
		snapshot: e,
		choices: t,
		time: e.time,
		settings: [],
		writes: [],
		changes: [],
		errors: []
	};
	if (![
		"elapsed",
		"scr",
		"st"
	].includes(t.clock) || !["dates", "elapsed"].includes(t.events) || !["scr", "st"].includes(t.authority)) throw Error("Invalid calendar migration choice.");
	let r = (t, n) => e.settings.find((e) => e.namespace === t && e.key === n)?.value;
	try {
		if (t.clock !== "elapsed") {
			let r = e.sources.find((e) => e.id === t.clock);
			if (!r) throw Error("The chosen calendar is unavailable.");
			n.time = $c(r.current);
		}
		if (e.sources.some((e) => e.id === "st")) {
			let e = Dc(r(q, "configuration")), t = Dc(r(q, "customCalendars")), i = t[String(e.calendar)];
			i && (t[nc] = i);
			let a = Oc(e, t);
			n.settings.push({
				namespace: q,
				key: "customCalendars",
				value: a.customCalendars
			}, {
				namespace: q,
				key: "configuration",
				value: a.configuration
			});
		}
		if (e.activeId) {
			let t = kc(r(K, "calendar-configuration"), e.activeId, n.time, e.sources.some((e) => e.id === "st")), i = Xc({ eventTime: n.time }, e.activeId).startDate;
			for (let n of t) n && typeof n == "object" && !Array.isArray(n) && n.id === e.activeId && (n.currentDate = {
				year: i.year,
				month: i.month,
				day: i.day,
				seconds: i.hour * 3600 + i.minute * 60 + i.seconds
			});
			n.settings.push({
				namespace: K,
				key: "calendar-configuration",
				value: t
			});
		}
	} catch (e) {
		n.errors.push(String(e instanceof Error ? e.message : e));
	}
	let i = /* @__PURE__ */ new Map();
	for (let r of e.events) try {
		if (r.note && ![
			0,
			1,
			2,
			3,
			4
		].includes(r.note.repeats)) throw Error("Unsupported Simple Calendar recurrence.");
		let [e, n] = t.events === "elapsed" ? r.times : r.dates.map($c);
		if (!Number.isSafeInteger(e) || !Number.isSafeInteger(n) || n < e) throw Error("Invalid event date range.");
		i.set(el(r), {
			start: e,
			end: n,
			source: r
		});
	} catch (e) {
		n.errors.push(`${r.name}: ${e instanceof Error ? e.message : e}`);
	}
	for (let r of e.events) {
		let e = i.get(el(r)), a = r.linked ? i.get(r.linked) : void 0, o = a && (t.authority === "st" && a.source.event || t.authority === "scr" && a.source.note) ? a : e;
		if (!o) continue;
		let s = o.source.event ?? (o.source.note ? {
			repeat: [
				"",
				"week",
				"month",
				"year",
				"day"
			][o.source.note.repeats],
			allDay: o.source.note.allDay
		} : {});
		try {
			let e = {
				eventTime: o.start,
				eventEnd: o.end,
				repeat: s.repeat ?? "",
				allDay: !!s.allDay
			}, t = r.note ? {
				...r.note,
				...Xc(e, r.note.calendarId)
			} : {
				...r.event,
				...e
			};
			n.writes.push({
				journal: r.journal,
				...r.page ? { page: r.page } : {},
				key: r.note ? `flags.${K}.noteData` : `flags.${q}`,
				before: r.note ?? r.event,
				after: t
			}), n.changes.push({
				name: r.name,
				before: `${Qc(r.dates[0])} → ${Qc(r.dates[1])}`,
				after: `${cc(o.start, !0)} → ${cc(o.end, !0)}`
			});
		} catch (e) {
			n.errors.push(`${r.name}: ${e instanceof Error ? e.message : e}`);
		}
	}
	return n;
}
// src/module/foundry/settings/preset-runtime/presentation.ts
function Z(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
var nl = "style=\"white-space:pre-wrap;overflow-wrap:anywhere;margin:2px 0 8px\"";
function rl(e) {
	let t = Z, n = e.map(({ label: e, value: t }) => ({
		label: e,
		value: Sc(t)
	})), r = (e) => `<pre ${nl}>${t(Cc(e))}</pre>`, i = n.map(({ label: e, value: n }) => `<div><strong>${t(e)}</strong>${r(n)}</div>`).join(""), a = wc(n.map(({ value: e }) => e));
	if (!a) return i;
	let o = n, s = new Set(o.flatMap(({ value: e }) => Object.keys(e))).size;
	return `${a.length ? `<p>${a.length} of ${s} fields differ:</p><ul>${a.map((e) => `<li><strong>${t(e)}</strong>${o.map(({ label: n, value: i }) => `<div>${t(n)}${r(Object.hasOwn(i, e) ? i[e] : void 0)}</div>`).join("")}</li>`).join("")}</ul>` : `<p>All ${s} fields match.</p>`}<details><summary>Full values</summary>${i}</details>`;
}
function il(e) {
	let t = Z, n = e.changes.map(({ label: e, current: n, value: r }) => `<li><strong>${t(e)}</strong>${rl([{
		label: "Current",
		value: n
	}, {
		label: "Preset",
		value: r
	}])}</li>`).join(""), r = [
		...e.skipped,
		...e.failed,
		...e.conflicts
	].map(({ id: e, reason: n }) => `<li>${t(e)}: ${t(n)}</li>`).join("");
	return `<p>${e.changes.length} changes; ${e.unchanged.length} already set; ${e.excluded.length} left to the GM's current settings.</p><div class="scrollable" style="max-height:45vh"><details><summary>Review setting changes</summary><ul>${n}</ul></details>${r ? `<p>Resolve these issues before applying:</p><ul>${r}</ul>` : ""}${e.missingTables.length ? `<p>Import these missing rule tables first: ${t(e.missingTables.join(", "))}</p>` : ""}</div>${e.requiresReload ? "<p>A reload is required for these changes.</p>" : ""}`;
}
async function al(e, t) {
	let n = `${e}: ${t.updated.length} updated, ${t.unchanged.length} already set, ${t.excluded.length} left unchanged by conflict choices.`;
	t.blocked && (n += " Nothing was applied because preflight found unresolved issues.");
	let r = [
		...t.skipped,
		...t.failed,
		...t.conflicts
	];
	r.length && (n += ` ${r.map(({ id: e, reason: t }) => `${e}: ${t}`).join("; ")}.`), t.missingTables.length && (n += ` Missing rule tables: ${t.missingTables.join(", ")}.`), t.failed.length && t.updated.length && (n += " Earlier successful changes remain applied; review before retrying."), t.blocked || t.failed.length ? ui?.notifications?.error(Z(n), { permanent: !0 }) : ui?.notifications?.info(Z(n)), t.requiresReload && !t.automaticReload && await foundry.applications.settings.SettingsConfig.reloadConfirm({ world: !0 });
}
// src/module/foundry/integrations/imperial-calendar/migration/snapshot.ts
var ol = () => [...game.journal];
function sl() {
	if (!game?.ready || !game.user?.isGM || game.system.id !== "wfrp4e") throw Error("A ready WFRP GM session is required.");
}
function cl() {
	sl();
	let t = {
		time: game.time.worldTime,
		journalIds: ol().map((e) => e.id),
		settings: [],
		sources: [],
		events: []
	}, n = (e, n) => {
		let r = JSON.parse(JSON.stringify(game.settings.get(e, n)));
		return t.settings.push({
			namespace: e,
			key: n,
			value: r
		}), r;
	}, r = ol();
	if (Y("simpleCalendar")) {
		let i = globalThis.SimpleCalendar?.api;
		if (!i) throw Error("Simple Calendar is not ready. Reload before migrating.");
		let a = n(K, "calendar-configuration"), o = a.length ? a : JSON.parse(JSON.stringify(i.getAllCalendars()));
		t.settings[0].value = o;
		let s = String(n(K, "active-calendar")), c = o.find((e) => e.id === s);
		if (!c) throw Error("Select a Simple Calendar before migrating.");
		t.activeId = s;
		let l = (e) => ({
			...e,
			monthName: c.months[e.month]?.name ?? "Unknown month"
		});
		t.sources.push({
			id: "scr",
			name: c.name,
			epoch: c.year.yearZero,
			months: c.months.map((e) => ({
				name: e.name,
				days: e.numberOfDays
			})),
			current: l(i.currentDateTime(s))
		});
		for (let n of r) {
			let r = n.flags[K]?.noteData;
			if (!r || r.calendarId !== s) continue;
			let a = n.flags[e]?.calendarSync, o = {
				...r.startDate,
				...r.allDay ? {
					hour: 0,
					minute: 0,
					seconds: 0
				} : {}
			}, c = {
				...r.endDate,
				...r.allDay ? {
					hour: 23,
					minute: 59,
					seconds: 59
				} : {}
			};
			t.events.push({
				journal: n.id,
				name: `${n.name} (SCR)`,
				note: structuredClone(r),
				dates: [l(o), l(c)],
				times: [i.dateToTimestamp(o, s), i.dateToTimestamp(c, s)],
				...a ? { linked: `${a.journal}/${a.page}` } : {}
			});
		}
	}
	if (Y("simpleTimekeeping")) {
		n(q, "configuration"), n(q, "customCalendars");
		let e = game.time.calendar, i = (t) => {
			let n = e.timeToComponents(t);
			return {
				year: n.year + 1,
				month: n.month,
				monthName: e.months.values[n.month]?.name ?? "Unknown month",
				day: n.dayOfMonth,
				hour: n.hour,
				minute: n.minute,
				seconds: n.second
			};
		};
		t.sources.push({
			id: "st",
			name: "Simple Timekeeping & Calendar",
			epoch: e.years.yearZero,
			months: e.months.values.map((e) => ({
				name: e.name,
				days: e.days
			})),
			current: i(t.time)
		});
		for (let e of r) for (let n of e.pages?.contents ?? []) {
			let r = n.flags[q];
			if (r?.eventTime === void 0) continue;
			let a = t.events.find((t) => t.linked === `${e.id}/${n.id}`), o = !a && e.pages?.contents.filter((e) => e.flags["simple-timekeeping"]?.eventTime !== void 0).length === 1 ? t.events.find((t) => t.journal === e.id && !t.linked) : void 0, s = a ?? o;
			s && (s.linked = `${e.id}/${n.id}`);
			let c = r.eventEnd ?? r.eventTime;
			t.events.push({
				journal: e.id,
				page: n.id,
				name: `${n.name} (ST&C)`,
				event: structuredClone(r),
				dates: [i(r.eventTime), i(c)],
				times: [r.eventTime, c],
				...s ? { linked: `${s.journal}/` } : {}
			});
		}
	}
	if (!t.sources.length) throw Error("Enable a supported calendar compatibility feature first.");
	return t;
}
// src/module/foundry/integrations/imperial-calendar/migration/state.ts
var ll = "calendarMigrationRecovery";
function ul() {
	return game?.settings.settings?.has("wfrp4e-compatibility-box.calendarMigrationRecovery") ? game.settings.get(e, ll) : null;
}
function dl() {
	let t = ul();
	if (!t) return null;
	let n = [...game.journal].find((e) => e.id === t.journal)?.flags[e]?.calendarMigrationPlan;
	if (!n) throw Error("The GM recovery journal is unavailable. Restore access to that journal before continuing.");
	return {
		status: t.status,
		created: t.created,
		plan: n
	};
}
function fl() {
	let e = ul()?.status;
	return e === "applying" || e === "failed";
}
// src/module/foundry/integrations/imperial-calendar/content.ts
function pl(e, t) {
	let n = game, r;
	if (e) {
		r = String(n.settings.get(K, "active-calendar"));
		let e = n.settings.get(K, "calendar-configuration")?.find((e) => e.id === r);
		if (!e || e.year?.yearZero !== 1 || e.year.firstWeekday !== 0 || e.leapYear?.rule !== "none" || e.time?.hoursInDay !== 24 || e.time.minutesInHour !== 60 || e.time.secondsInMinute !== 60 || e.months?.length !== G.length || e.weekdays?.length !== rc.length || !G.every((t, n) => e.months[n]?.name === t.name && e.months[n]?.numberOfDays === t.numberOfDays && e.months[n]?.intercalary === t.intercalary && e.months[n]?.intercalaryInclude === !1 && e.months[n]?.startingWeekday === null) || !rc.every((t, n) => e.weekdays[n]?.name === t.name)) return { problem: "Apply the Simple Calendar WFRP Imperial preset before importing dated content." };
	}
	return t && (!Mc() || n.time.calendar.componentsToTime({
		year: 1,
		day: 0,
		hour: 0,
		minute: 0,
		second: 0
	}) !== 3456e4) ? { problem: "Apply the ST&C WFRP Imperial preset and reload before importing dated content." } : r ? { calendarId: r } : {};
}
function ml(e) {
	if (!game?.ready || !game.user?.isGM || game.system.id !== "wfrp4e") throw Error("A ready WFRP GM session is required to import calendar content.");
	let t = Y("simpleCalendar"), n = Y("simpleTimekeeping");
	if (!t && !n) throw Error("Enable a supported calendar compatibility feature first.");
	if (e.holidays === !1 && e.history === !1) return { timekeeping: !1 };
	let { calendarId: r, problem: i } = pl(t, n);
	if (i) throw Error(i);
	return {
		...r ? { calendarId: r } : {},
		timekeeping: n
	};
}
function hl(t) {
	return t.flags[e]?.calendarContent?.id;
}
function gl(e) {
	return [...game.journal].find((t) => hl(t) === hl(e));
}
function _l(e) {
	return [...game.journal].find((t) => t.id === e._id || t.name.toLocaleLowerCase() === e.name.toLocaleLowerCase());
}
function vl(t = {}) {
	let n = ml(t), r = gc(e, t, n, oc(game.time.worldTime).year);
	return {
		targets: n,
		drafts: r,
		entries: r.map((e) => ({
			name: e.name,
			status: gl(e) ? "Keep existing content; connect missing calendar support" : _l(e) ? "Skip: matching name or document ID already exists" : "Create"
		}))
	};
}
var yl = !1;
async function bl(e = {}, t) {
	if (yl) throw Error("A calendar content import is already running.");
	let n = vl(e);
	if (t && (t.calendarId !== n.targets.calendarId || t.timekeeping !== n.targets.timekeeping)) throw Error("Calendar availability changed after review. Review the content again.");
	yl = !0;
	let r = {
		created: [],
		connected: [],
		skipped: []
	};
	try {
		let t, i = async () => {
			if (t) return t;
			let e = n.targets.calendarId ? [...game.folders].find((e) => e.type === "JournalEntry" && e.flags?.["foundryvtt-simple-calendar-reborn"]?.root) : void 0;
			if (n.targets.calendarId && !e) throw Error("Simple Calendar's notes folder is not ready. Reload and try again.");
			let r = [...game.folders].find((t) => t.type === "JournalEntry" && t.flags?.["wfrp4e-compatibility-box"]?.calendarContentFolder && (t.folder?.id ?? null) === (e?.id ?? null)) ?? await CONFIG.Folder.documentClass.create({
				name: "WFRP Calendar",
				type: "JournalEntry",
				folder: e?.id ?? null,
				flags: { "wfrp4e-compatibility-box": { calendarContentFolder: !0 } }
			});
			if (!r) throw Error("Could not create the WFRP Calendar folder.");
			return t = r.id, t;
		};
		for (let t of n.drafts) {
			let a = ml(e);
			if (a.calendarId !== n.targets.calendarId || a.timekeeping !== n.targets.timekeeping) throw Error("Calendar availability changed during import. Review the remaining content again.");
			let o = gl(t);
			if (o) {
				let e = {}, a = o.pages.contents.find((e) => e.id === t.pages[0]._id), s = o.flags[K]?.noteData, c = a?.flags[q];
				if (s && s.calendarId !== n.targets.calendarId && n.targets.calendarId) {
					r.skipped.push(`${t.name}: already connected to another Simple Calendar`);
					continue;
				}
				try {
					if (s && n.targets.timekeeping && c?.eventTime === void 0) {
						if (![0, 3].includes(s.repeats)) throw Error("unsupported repetition");
						let e = (e, t = !1) => sc({
							year: e.year,
							month: e.month,
							day: e.day,
							hour: s.allDay ? t ? 23 : 0 : e.hour,
							minute: s.allDay ? t ? 59 : 0 : e.minute,
							second: s.allDay ? t ? 59 : 0 : e.seconds
						});
						hc(t, e(s.startDate), e(s.endDate, !0), s.repeats === 3, void 0, !0);
					} else if (!s && t.flags["foundryvtt-simple-calendar-reborn"] && c?.eventTime !== void 0) {
						if (!["", "year"].includes(String(c.repeat ?? ""))) throw Error("unsupported repetition");
						let e = Number(c.eventTime);
						hc(t, e, Number(c.eventEnd ?? e), c.repeat === "year", n.targets.calendarId, !1);
					}
				} catch {
					r.skipped.push(`${t.name}: existing date or repetition cannot be connected safely`);
					continue;
				}
				let l = t.flags[K], u = t.pages[0].flags[q];
				l && !s && (e[`flags.${K}.noteData`] = l.noteData, e["flags.core.sheetClass"] = `${K}.NoteSheet`, e.folder = await i()), Object.keys(e).length && await o.update(e);
				let d = !!u && !!a && a.flags["simple-timekeeping"]?.eventTime === void 0;
				d && await o.updateEmbeddedDocuments("JournalEntryPage", [{
					_id: a.id,
					[`flags.${q}`]: u
				}]), Object.keys(e).length || d ? r.connected.push(t.name) : r.skipped.push(`${t.name}: existing content preserved`);
			} else if (_l(t)) r.skipped.push(`${t.name}: matching name or document ID exists`);
			else {
				if (t.folder = await i(), !await CONFIG.JournalEntry.documentClass.create(t, {
					keepId: !0,
					keepEmbeddedIds: !0
				})) throw Error(`Could not create ${t.name}. Earlier successful imports are retained; retry safely.`);
				r.created.push(t.name);
			}
		}
		return r;
	} finally {
		yl = !1;
	}
}
// src/module/foundry/integrations/imperial-calendar/event-sync.ts
var xl = () => ({ calendarSync: !0 }), Sl = (t) => t.flags[e]?.calendarSync, Cl = (e) => e.flags[K]?.noteData, wl = (e) => e.flags[q], Tl = () => [...game.journal], El = (e) => Tl().find((t) => t.id === e.journal)?.pages?.contents.find((t) => t.id === e.page), Dl = (e) => Tl().find((t) => {
	let n = Sl(t);
	return n?.journal === e.parent?.id && n?.page === e.id;
});
function Ol() {
	if (!game?.ready || fl() || !game.user?.isActiveGM || !Y("simpleCalendar") || !Mc()) return;
	let e = pl(!0, Y("simpleTimekeeping"));
	return e.problem ? void 0 : e.calendarId;
}
async function kl(e, t) {
	let n = e, r = Object.fromEntries(Object.entries(t).filter(([e, t]) => !X(e.split(".").reduce((e, t) => e?.[t], n), t)));
	if (t.ownership) for (let n of Object.keys(e.ownership)) Object.hasOwn(t.ownership, n) || (r[`ownership.-=${n}`] = null);
	Object.keys(r).length && await e.update(r, xl());
}
function Al(e, t, n) {
	return {
		journal: t.parent?.id ?? e.id,
		page: t.id,
		mirror: n
	};
}
function jl() {
	let e = [...game.folders].find((e) => e.type === "JournalEntry" && e.flags?.["foundryvtt-simple-calendar-reborn"]?.root);
	if (!e) throw Error("Simple Calendar notes folder is not ready");
	return e.id;
}
async function Ml(t, n) {
	let r = wl(t), i = Dl(t);
	if (!Number.isFinite(r?.eventTime)) {
		i && Sl(i)?.mirror ? await i.delete(xl()) : i && await i.update({
			[`flags.${K}.-=noteData`]: null,
			[`flags.${e}.-=calendarSync`]: null
		}, xl());
		return;
	}
	let a = Xc(r, n);
	if (i) {
		if (Cl(i)?.calendarId !== n) return;
		let e = {
			name: t.name,
			ownership: Zc(t.parent.ownership, t.ownership),
			[`flags.${K}.noteData`]: {
				...Cl(i),
				...a
			}
		};
		if (Sl(i)?.mirror) {
			let e = i.pages?.contents[0];
			e && t.text && await kl(e, {
				name: t.name,
				text: t.text
			});
		}
		await kl(i, e);
		return;
	}
	let o = t.parent;
	Cl(o)?.calendarId === n && !Sl(o) && o.pages?.contents.filter((e) => Number.isFinite(wl(e)?.eventTime)).length === 1 ? await kl(o, {
		[`flags.${e}.calendarSync`]: Al(o, t, !1),
		[`flags.${K}.noteData`]: {
			...Cl(o),
			...a
		}
	}) : await CONFIG.JournalEntry.documentClass.create({
		_id: uc(`${e}:event:${o.id}:${t.id}`),
		name: t.name,
		folder: jl(),
		ownership: {
			default: 0,
			...Zc(o.ownership, t.ownership)
		},
		flags: {
			[e]: { calendarSync: Al(o, t, !0) },
			[K]: { noteData: {
				order: 0,
				categories: [],
				remindUsers: [],
				macro: "none",
				fromPredefined: !1,
				...a
			} },
			core: { sheetClass: `${K}.NoteSheet` }
		},
		pages: [{
			name: t.name,
			type: "text",
			text: {
				content: "",
				format: 1,
				...t.text
			},
			ownership: { default: -1 },
			flags: {}
		}]
	}, {
		...xl(),
		keepId: !0
	});
}
async function Nl(t, n) {
	let r = Cl(t);
	if (!r || r.calendarId !== n) return;
	let i = Yc(r), a = Sl(t), o = a ? El(a) : t.pages?.contents.find((e) => e.type === "text" && !Number.isFinite(wl(e)?.eventTime));
	if (a && !o) return;
	if (o || ([o] = await t.createEmbeddedDocuments("JournalEntryPage", [{
		name: t.name,
		type: "text",
		text: {
			content: "",
			format: 1
		}
	}], xl())), !o) throw Error("Could not create calendar event page");
	let s = {
		name: t.name,
		ownership: t.ownership,
		[`flags.${q}`]: {
			notify: "none",
			...wl(o),
			...i
		}
	};
	if (a?.mirror) {
		let e = t.pages?.contents[0];
		e?.text && (s.text = e.text);
	}
	await kl(o, s), a || await kl(t, { [`flags.${e}.calendarSync`]: Al(t, o, !1) });
}
var Pl = Promise.resolve(), Fl = /* @__PURE__ */ new Set();
function Il(t) {
	Pl = Pl.then(async () => {
		let e = Ol();
		e && await t(e);
	}).catch((t) => {
		console.error(`${e} | Calendar event synchronization`, t);
		let n = t instanceof Error ? t.message : String(t);
		Fl.has(n) || (Fl.add(n), ui?.notifications?.warn(`Calendar event synchronization: ${n}. The event could not be fully synchronized.`));
	});
}
function Ll() {
	Il(async (e) => {
		let t = Tl();
		for (let n of t) if (!Sl(n)?.mirror) {
			for (let t of n.pages?.contents ?? []) if (Number.isFinite(wl(t)?.eventTime)) try {
				await Ml(t, e);
			} catch (e) {
				Il(async () => {
					throw e;
				});
			}
			if (Cl(n) && !Sl(n) && !n.pages?.contents.some((e) => Number.isFinite(wl(e)?.eventTime))) try {
				await Nl(n, e);
			} catch (e) {
				Il(async () => {
					throw e;
				});
			}
		}
	});
}
function Rl() {
	let t = (e, t) => Hooks.on(e, t);
	t("ready", Ll), t("simple-calendar-ready", Ll), t("updateUser", Ll), t("updateSetting", (e) => {
		let t = e.key ?? "";
		[
			"foundryvtt-simple-calendar-reborn",
			"simple-timekeeping",
			"wfrp4e-compatibility-box"
		].some((e) => t.startsWith(e + ".")) && Ll();
	});
	for (let e of ["create", "update"]) t(`${e}JournalEntry`, (...t) => {
		let n = t[0];
		vc(n), t[e === "create" ? 1 : 2]?.calendarSync || Il(async (t) => {
			let r = n.pages?.contents.filter((e) => Number.isFinite(wl(e)?.eventTime)) ?? [];
			if (e === "create" && r.length) for (let e of r) await Ml(e, t);
			else if (Cl(n)) await Nl(n, t);
			else for (let e of n.pages?.contents ?? []) await Ml(e, t);
		});
	}), t(`${e}JournalEntryPage`, (...t) => {
		let n = t[0];
		t[e === "create" ? 1 : 2]?.calendarSync || Il(async (e) => {
			Sl(n.parent)?.mirror ? await Nl(n.parent, e) : await Ml(n, e);
		});
	});
	t("deleteJournalEntryPage", (t, n) => {
		if (n?.calendarSync) return;
		let r = t;
		Il(async () => {
			let t = Dl(r);
			t && Sl(t)?.mirror ? await t.delete(xl()) : t && await t.update({
				[`flags.${K}.-=noteData`]: null,
				[`flags.${e}.-=calendarSync`]: null
			}, xl());
		});
	}), t("deleteJournalEntry", (e, t) => {
		if (vc(e), t?.calendarSync) return;
		let n = e;
		Il(async () => {
			let e = Sl(n);
			e?.mirror && await El(e)?.delete(xl());
			for (let e of Tl()) {
				let t = Sl(e);
				t?.mirror && t.journal === n.id && await e.delete(xl());
			}
		});
	});
}
async function zl() {
	let e;
	do
		e = Pl, await e;
	while (e !== Pl);
}
// src/module/foundry/integrations/imperial-calendar/migration/restore.ts
async function Bl(t) {
	let n = new Set(t.snapshot.events.filter((e) => e.note).map((e) => e.journal)), r = new Set(t.snapshot.events.filter((e) => e.event).map((e) => `${e.journal}/${e.page}`));
	for (let i of ol()) {
		let a = i.flags[e]?.calendarSync;
		if (!a) continue;
		let o = `${a.journal}/${a.page}`;
		if (a.mirror && !t.snapshot.journalIds.includes(i.id) && r.has(o)) await i.delete({ calendarSync: !0 });
		else if (!a.mirror && n.has(i.id) && !r.has(o) && a.journal === i.id) {
			let t = i.pages?.contents.find((e) => e.id === a.page);
			t && await t.update({ [`flags.-=${q}`]: null }, { calendarSync: !0 }), await i.update({ [`flags.${e}.-=calendarSync`]: null }, { calendarSync: !0 });
		}
	}
}
// src/module/foundry/integrations/imperial-calendar/migration/apply.ts
var Vl = !1;
async function Hl(t, n = ul()?.journal) {
	if (!n) throw Error("The recovery journal is missing.");
	await game.settings.set(e, ll, {
		status: t.status,
		created: t.created,
		journal: n
	});
}
async function Ul(e, t) {
	for (let n of e.writes) {
		sl();
		let e = ol().find((e) => e.id === n.journal), r = n.page ? e?.pages?.contents.find((e) => e.id === n.page) : e;
		if (!r) throw Error(`Calendar document ${n.journal}/${n.page ?? ""} is missing.`);
		let i = t ? n.before : n.after, a = t ? n.after : n.before, o = { [n.key]: i };
		for (let e of Object.keys(a)) e in i || (o[`${n.key}.-=${e}`] = null);
		await r.update(o, { calendarSync: !0 });
	}
	for (let n of t ? e.snapshot.settings : e.settings) sl(), await game.settings.set(n.namespace, n.key, n.value);
	let n = t ? e.snapshot.time : e.time;
	n !== game.time.worldTime && await game.time.set(n, { calendarMigration: !0 });
}
async function Wl(t) {
	if (sl(), Vl || fl()) throw Error("A calendar migration needs recovery before another can begin.");
	if (t.errors.length) throw Error("Resolve the migration preview errors first.");
	let n = cl();
	if (!X(n, t.snapshot) || !X(tl(n, t.choices), t)) throw Error("Calendar data or time changed during review. Preview again before applying.");
	Vl = !0;
	let r = ul(), i = {
		status: "applying",
		created: (/* @__PURE__ */ new Date()).toISOString(),
		plan: t
	}, a, o = !1;
	try {
		let n = await CONFIG.JournalEntry.documentClass.create({
			name: `Calendar migration recovery — ${i.created}`,
			folder: null,
			ownership: { default: 0 },
			flags: { [e]: { calendarMigrationPlan: t } },
			pages: []
		}, { calendarSync: !0 });
		if (!n) throw Error("Could not create the GM recovery journal.");
		a = n.id, await Hl(i, a), await zl();
		let r = cl();
		if (r.journalIds = r.journalIds.filter((e) => e !== a), !X(r, t.snapshot)) throw Error("Calendar data changed while pausing synchronization. Preview again.");
		if (ul()?.journal !== a) throw Error("Another GM started a calendar migration. Reopen the migration menu.");
		o = !0, await Ul(t, !1), await Hl({
			...i,
			status: "complete"
		});
	} catch (t) {
		throw o ? (a && await Hl({
			...i,
			status: "failed"
		}, a), Error(`Migration stopped: ${t instanceof Error ? t.message : t}. Event synchronization is paused. Use Restore Previous Calendar in the migration menu, then reload.`, { cause: t })) : (a && ul()?.journal === a && await game.settings.set(e, ll, r), t);
	} finally {
		Vl = !1;
	}
}
async function Gl() {
	sl();
	let e = dl();
	if (!e || e.status === "restored") throw Error("No migration is available to restore.");
	if (Vl) throw Error("A migration is already running.");
	Vl = !0;
	try {
		await Hl({
			...e,
			status: "applying"
		}), await zl(), await Ul(e.plan, !0), await Bl(e.plan), await Hl({
			...e,
			status: "restored"
		});
	} catch (t) {
		throw await Hl({
			...e,
			status: "failed"
		}), t;
	} finally {
		Vl = !1;
	}
}
// src/module/foundry/integrations/imperial-calendar/migration/menu.ts
async function Kl() {
	if (!game?.user?.isGM) throw Error("GM permission is required to migrate calendars.");
	let e = dl();
	if (e && e.status !== "restored") {
		let t = await foundry.applications.api.DialogV2.wait({
			window: { title: "Previous Calendar Migration" },
			content: `<p>Last migration: ${Z(e.created)} (${Z(e.status)}).</p><p>Restore replaces the affected calendar settings, event dates and world time with the saved values. Later edits to those values will be overwritten. Other journal content is retained.</p>`,
			buttons: [
				{
					action: "restore",
					label: "Restore Previous Calendar"
				},
				{
					action: "download",
					label: "Download Recovery Snapshot"
				},
				...fl() ? [] : [{
					action: "next",
					label: "New Migration"
				}],
				{
					action: "close",
					label: "Close"
				}
			],
			rejectClose: !1
		});
		if (t === "download") {
			foundry.utils.saveDataToFile(JSON.stringify(e, null, 2), "application/json", "calendar-migration-recovery.json");
			return;
		}
		if (t === "restore") {
			await Gl(), ui?.notifications?.info("Previous calendar restored. Reload to refresh both calendars.");
			return;
		}
		if (t !== "next") return;
	}
	let t = cl(), n = t.sources.map((e) => {
		let t = e.months.length === G.length && e.months.every((e, t) => e.name === G[t]?.name && e.days === G[t]?.numberOfDays);
		return `<li><strong>${Z(e.name)}</strong>: ${Z(Qc(e.current))}; stored year zero ${Z(String(e.epoch))}. ${t ? "Month names and lengths match." : "Month names, order or lengths differ."} ${e.id === "st" ? "ST&C displays internal year + 1." : "Target SCR year zero: 1."}</li>`;
	}).join(""), r = await foundry.applications.api.DialogV2.input({
		window: { title: "Migrate Existing WFRP Calendars" },
		position: { width: 760 },
		content: `<p>Move the active calendars to Compatibility Box’s Imperial calendar: 400 days, eight weekdays and six festival days outside the week. Timestamp zero displays IC year 1.</p><ul>${n}</ul>
    <div class="form-group"><label>Current world date</label><select name="clock"><option value="elapsed">Keep elapsed world time (dates may change)</option>${t.sources.map((e) => `<option value="${e.id}">Keep ${Z(e.name)}’s displayed date</option>`).join("")}</select></div>
    <div class="form-group"><label>Existing events</label><select name="events"><option value="dates">Keep named dates (year, month name, day and time)</option><option value="elapsed">Keep elapsed timestamps (dates may change)</option></select></div>
    <div class="form-group"><label>Linked events use dates from</label><select name="authority"><option value="st">Simple Timekeeping &amp; Calendar</option><option value="scr">Simple Calendar Reborn</option></select></div>
    <p>Only explicitly linked events and dual-format journals share a source. Separate events remain separate, including duplicates. Unmatched month names and impossible dates appear as errors in the preview. Inactive SCR calendars are left alone.</p><p>Moon settings are retained; moon phase alignment is not migrated in this version. Moving world time can affect other time-based modules.</p>`,
		ok: { label: "Preview Migration" },
		rejectClose: !1
	});
	if (!r) return;
	let i = tl(t, {
		clock: r.clock,
		events: r.events,
		authority: r.authority
	});
	await foundry.applications.api.DialogV2.wait({
		window: { title: "Review Calendar Migration" },
		position: { width: 850 },
		content: `<p><strong>New world date:</strong> ${Z(cc(i.time, !0))}. World time changes by ${Z(String(i.time - t.time))} seconds.</p><p>${i.settings.length} calendar settings and ${i.writes.length} event records reviewed. Recurrence and event permissions remain intact; linked dates and recurrence follow the selected source.</p>${i.errors.length ? `<h3>Resolve before applying</h3><ul>${i.errors.map((e) => `<li>${Z(e)}</li>`).join("")}</ul>` : ""}<div class="scrollable" style="max-height:45vh"><table><thead><tr><th>Event</th><th>Before</th><th>After</th></tr></thead><tbody>${i.changes.map((e) => `<tr><td>${Z(e.name)}</td><td>${Z(e.before)}</td><td>${Z(e.after)}</td></tr>`).join("")}</tbody></table></div><p>A recovery snapshot is saved before changes. Reload afterward. If time or event data changes during review, the migration must be previewed again.</p>`,
		buttons: [...i.errors.length ? [] : [{
			action: "apply",
			label: "Apply Migration"
		}], {
			action: "close",
			label: "Close"
		}],
		rejectClose: !1
	}) === "apply" && (await Wl(i), ui?.notifications?.info("Calendar migration complete. Reload to refresh both calendars and reconcile events."));
}
function ql() {
	game?.settings.register(e, ll, {
		name: "Calendar migration recovery",
		hint: "Status and GM journal reference for the most recent calendar migration.",
		scope: "world",
		config: !1,
		type: Object,
		default: null
	}), Hooks.once("setup", () => Cs("calendars", "calendarMigration", {
		name: "Existing world calendars",
		label: "Migrate Existing WFRP Calendars",
		hint: "Preview calendar differences and choose how world time and events move to the shared Imperial calendar.",
		icon: "fa-solid fa-calendar-check",
		restricted: !0,
		type: class extends foundry.applications.api.ApplicationV2 {
			async render() {
				try {
					await Kl();
				} catch (e) {
					ms(e instanceof Error ? e.message : String(e), e);
				}
				return this;
			}
		}
	}));
}
// src/module/foundry/integrations/imperial-calendar/register-content.ts
async function Jl() {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	let e = Z, t = await foundry.applications.api.DialogV2.wait({
		window: { title: "WFRP Calendar Content" },
		position: { width: 720 },
		content: `<p>Import sourced WFRP observances and Ubersreik history. Holidays are visible to players; the historical almanac and dated historical/scenario events are GM-only. Existing notes, dates and text are preserved. No macros or chat reminders are enabled.</p><table><thead><tr><th>Observance</th><th>Date</th><th>Region</th></tr></thead><tbody>${ec.holidays.map((t) => `<tr><td>${e(t.name)}</td><td>${e(fc(t))}</td><td>${e(t.region)}</td></tr>`).join("")}</tbody></table><p><strong>Ubersreik history:</strong> ${ec.history.length} sourced entries with year, range and uncertainty labels. Year-only history stays in the reference journal. Eight dated events are included without annual repetition: the provisional deposition date (5 Nachexen 2512 IC) and seven labelled scenario defaults from The Blessings that Drew Blood.</p><p><strong>Middenheim Carnival:</strong> included with holidays on 1–8 Brauzeit, using the older published default. Later books leave its seasonal timing flexible; you can adjust the imported event.</p>`,
		buttons: [
			{
				action: "both",
				label: "Holidays + History",
				default: !0
			},
			{
				action: "holidays",
				label: "Holidays Only"
			},
			{
				action: "history",
				label: "History Only"
			},
			{
				action: "close",
				label: "Close"
			}
		],
		rejectClose: !1
	});
	if (!t || t === "close") return;
	let n = {
		holidays: t === "both" || t === "holidays",
		history: t === "both" || t === "history"
	}, r = vl(n);
	if (await foundry.applications.api.DialogV2.wait({
		window: { title: "Import WFRP Calendar Content" },
		position: { width: 650 },
		content: `<p>${r.targets.calendarId ? "Simple Calendar notes" : r.targets.timekeeping ? "" : "GM reference journal"}${r.targets.calendarId && r.targets.timekeeping ? " and " : ""}${r.targets.timekeeping ? "ST&C events" : ""}. Existing documents keep their text and dates. Newly enabled calendar support may be attached to managed notes. Reload afterward to refresh both calendar displays.</p><ul>${r.entries.map((t) => `<li><strong>${e(t.name)}</strong>: ${e(t.status)}</li>`).join("")}</ul>`,
		buttons: [{
			action: "import",
			label: "Import Content",
			default: !0
		}, {
			action: "cancel",
			label: "Cancel"
		}],
		rejectClose: !1
	}) !== "import") return;
	let i = await bl(n, r.targets);
	ui?.notifications?.info(`Calendar content: ${i.created.length} created, ${i.connected.length} connected, ${i.skipped.length} preserved or skipped. Reload to refresh the calendars.`);
}
function Yl() {
	game?.system.id === "wfrp4e" && (Y("simpleCalendar") || Y("simpleTimekeeping")) && Hooks.once("setup", () => Cs("calendars", "calendarContent", {
		name: "WFRP calendar content",
		label: "Import WFRP Calendar Content",
		hint: "Review Imperial and Ubersreik holidays, including Middenheim Carnival, and import the historical almanac.",
		icon: "fa-solid fa-calendar-days",
		restricted: !0,
		type: class extends foundry.applications.api.ApplicationV2 {
			async render() {
				try {
					await Jl();
				} catch (e) {
					ms(e instanceof Error ? e.message : String(e), e);
				}
				return this;
			}
		}
	}));
}
// src/module/functions/integrations/health-estimate/estimations.ts
var Xl = {
	wounds: "Compatibility Box: WFRP Wounds",
	unconscious: "Compatibility Box: WFRP Unconscious",
	dead: "Compatibility Box: WFRP Dead"
};
function Zl(e, t) {
	if (!Array.isArray(e) || !e.length) throw Error("Health Estimate must have a default estimation table before applying its preset.");
	let n = Tc(e);
	for (let e of n) if (!e || typeof e != "object" || Array.isArray(e) || typeof e.name != "string" || !Array.isArray(e.estimates) || !Array.isArray(e.actorTypes) || !Array.isArray(e.statusEffects)) throw Error("Health Estimate's estimation tables do not match the supported version 36 schema.");
	let r = new Set(Object.values(Xl)), [i, ...a] = n.filter((e) => !r.has(e.name));
	if (!i || i.actorTypes.length || i.statusEffects.length) throw Error("Health Estimate's first table must remain its unfiltered default table.");
	let o = [
		"character",
		"npc",
		"creature"
	], s = {
		name: Xl.wounds,
		ignoreColor: !1,
		actorTypes: o,
		statusEffects: [],
		estimates: [
			{
				value: 0,
				label: t ? "Mortal Peril!" : "Unconscious"
			},
			{
				value: 25,
				label: t ? "Desperate!" : "Clinging On..."
			},
			{
				value: 50,
				label: "Bloodied"
			},
			{
				value: 75,
				label: "Wounded"
			},
			{
				value: 99,
				label: "Grazed"
			},
			{
				value: 100,
				label: "Unharmed"
			}
		]
	}, c = (e, t, n) => ({
		name: e,
		ignoreColor: !0,
		actorTypes: o,
		statusEffects: [t],
		estimates: [{
			value: 100,
			label: n
		}]
	});
	return $l([i, ...a], [
		s,
		c(Xl.unconscious, "unconscious", "Unconscious"),
		c(Xl.dead, "dead", "Gone to Morr...")
	]);
}
function Ql(e) {
	let t = e && typeof e == "object" && !Array.isArray(e) ? e.name : null;
	return Object.values(Xl).includes(t);
}
function $l(e, t) {
	return e.length ? [
		e[0],
		...t,
		...e.slice(1)
	] : t;
}
var eu = {
	select: (e) => Array.isArray(e) ? e.filter(Ql) : e,
	merge: (e, t) => Array.isArray(e) && Array.isArray(t) ? $l(e.filter((e) => !Ql(e)), t.filter(Ql)) : t
};
// src/module/foundry/settings/preset-runtime/values.ts
function tu(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), Tc(t);
}
function nu(e, t) {
	let n = e.type, r = Tc(t);
	if (n instanceof foundry.data.fields.DataField) r = Tc(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = Tc(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!X(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/integrations/health-estimate/preset.ts
var ru = "healthEstimate", iu = "core.estimations", au = {
	title: "Health Estimate",
	watchSettings: ["wfrp4e.uiaCrits"],
	settingParts: { [`${ru}.${iu}`]: eu },
	enabled: () => {
		let e = game?.modules.get(ru)?.version;
		return Y("healthEstimate") && game?.system.id === "wfrp4e" && !!e && !foundry.utils.isNewerVersion("36.1.0", e);
	},
	additionalSettings: () => {
		let e = game?.settings.settings?.get(`${ru}.${iu}`);
		if (!e) throw Error("Health Estimate's estimation setting is unavailable. Version 36.1.0 or newer is required.");
		let t = tu(e, game?.settings.get(ru, iu)), n = game?.settings.get("wfrp4e", "uiaCrits") === !0;
		return [...n ? [{
			namespace: ru,
			key: "core.NPCsJustDie",
			value: !1
		}] : [], {
			namespace: ru,
			key: iu,
			value: Zl(t, n)
		}];
	}
}, ou = /* @__PURE__ */ new WeakSet(), su = !1;
function cu(t) {
	if (!au.enabled?.()) return;
	let n = game && Reflect.get(game, "healthEstimate");
	if (!n || typeof n.isDead != "function") {
		if (t === "ready" && !su) {
			su = !0;
			let t = "Compatibility Box: Health Estimate's death check (game.healthEstimate.isDead) is unavailable, so WFRP death detection was not installed. Health Estimate is using its own death detection.";
			console.error(`${e} | ${t}`), game?.user?.isGM && ui?.notifications?.error(t, { permanent: !0 });
		}
		return;
	}
	if (ou.has(n)) return;
	let r = n.isDead;
	n.isDead = function(e, t) {
		return e.actor && [
			"character",
			"npc",
			"creature"
		].includes(e.actor.type) ? e.actor.statuses.has("dead") : r.call(this, e, t);
	}, ou.add(n);
}
// src/module/foundry/integrations/foundryvtt-simple-calendar-reborn/preset.ts
var lu = "foundryvtt-simple-calendar-reborn";
function uu() {
	let e = game?.settings.get(lu, "calendar-configuration");
	if (!Array.isArray(e) || e.length) return e;
	let t = globalThis.SimpleCalendar?.api;
	return JSON.parse(JSON.stringify(t?.getAllCalendars() ?? e));
}
var du = {
	title: "Simple Calendar Reborn — WFRP Imperial Calendar",
	enabled: () => game?.system.id === "wfrp4e" && Y("simpleCalendar"),
	additionalSettings: () => [{
		namespace: lu,
		key: "calendar-configuration",
		value: kc(uu(), game?.settings.get(lu, "active-calendar"), game.time.worldTime, Y("simpleTimekeeping"))
	}]
};
// src/module/foundry/integrations/bossbar/legacy-preferences.ts
function fu(t) {
	return game?.settings.storage?.get("world")?.getSetting(`${e}.${t}`)?.value;
}
function pu() {
	return fu("bossBarEnabled") === !1;
}
// src/module/foundry/integrations/bossbar/preset.ts
function mu() {
	return game?.settings.get("wfrp4e", "uiaCrits") === !0;
}
var hu = {
	title: "Boss Bar",
	watchSettings: ["wfrp4e.uiaCrits"],
	ignoreSetting: vs.ignorePrompt,
	defaultIgnorePrompt: () => pu() || fu("bossBarIgnoreSetupPrompt") === !0,
	enabled: () => game?.system.id === "wfrp4e",
	additionalSettings: () => {
		if (!mu() || game?.settings.get("wfrp4e-compatibility-box", vs.stacked) !== !0) return [];
		let e = game?.settings.get(_s, "barStyles"), t = e.find((e) => e.id === "segmented");
		return t && e[0] !== t ? [{
			namespace: _s,
			key: "barStyles",
			value: [t, ...e.filter((e) => e !== t)]
		}] : [];
	}
}, gu = "#a51414d8", _u = "#7e1717dc", vu = "#b31f18d8", yu = "#b01832d8", bu = "#861a24d8", xu = "#541e1ed8", Su = "#6a0e0ed8", Cu = "#6f3518e0", wu = "#621010e0", Tu = "#771616dc", Eu = "#440707d8", Du = "#14101490", Ou = "#0b080de8", ku = [
	["Jabberslythe", "#78d61be8"],
	["Chameleon Skink", Su],
	["Kroxigor", Su],
	["Saurus", Su],
	["Suarus", Su],
	["Skink", Su],
	["Slann", Su],
	["Reptile", Su],
	["Ogre Gorger", xu],
	["Gorger", xu],
	["Orca", gu],
	["Bloodletter", Ou],
	["Chaos Fury", Ou],
	["Blue Horror", Ou],
	["Pink Horror", Ou],
	["Nurgling", Ou],
	["Greater Daemon", Ou],
	["Daemon Prince", Ou],
	["Lesser Demon", Ou],
	["Daemon", Ou],
	["Demon", Ou],
	["Rat Ogre", Tu],
	["Wolf Rat", Tu],
	["Skaven", Tu],
	["Bray Shaman", wu],
	["Beastman", wu],
	["Beastmen", wu],
	["Bestigor", wu],
	["Minotaur", wu],
	["Pestigor", wu],
	["Razorgor", wu],
	["Ungor", wu],
	["Gor", wu],
	["Greenskin", Cu],
	["Forest Goblin", Cu],
	["Night Goblin", Cu],
	["Hobgoblin", Cu],
	["Goblin", Cu],
	["Black Orc", Cu],
	["Orc", Cu],
	["Snotling", Cu],
	["Squig", Cu],
	["Skeleton", Du],
	["Ghost", Du],
	["Tomb Banshee", Du],
	["Banshee", Du],
	["Undead", Eu],
	["Vampire", Eu],
	["Ghoul", Eu],
	["Wight", Eu],
	["Liche", Eu],
	["Maurngul", Eu],
	["Mourngul", Eu],
	["Human", gu],
	["Dwarf", _u],
	["Halfling", vu],
	["High Elf", yu],
	["helf", yu],
	["Wood Elf", bu],
	["welf", bu],
	["Ogre", xu]
];
function Au() {
	let e = {};
	for (let [t, n] of ku) e[t] = n, e[t.toLowerCase()] ??= n;
	return e;
}
function ju(e) {
	return !e || typeof e != "object" || Array.isArray(e) ? {} : Object.fromEntries(Object.entries(e).filter((e) => e[0].length > 0 && typeof e[1] == "string"));
}
function Mu(e = {}) {
	let t = Au();
	for (let [n, r] of Object.entries(e)) {
		let e = t[n] ?? (r ? t[r] : void 0) ?? gu;
		t[n] ??= e, r && (t[r] ??= e);
	}
	return t;
}
function Nu(e, t = {}) {
	let n = ju(e);
	for (let [e, r] of Object.entries(Mu(t))) n[e] ??= r;
	return n;
}
// src/module/foundry/integrations/splatter/constants.ts
var Pu = "splatter", Fu = "BloodSheetData", Iu = {
	title: "Splatter",
	ignoreSetting: "splatterIgnoreSetupPrompt",
	menuKey: "configureSplatter",
	additionalSettings: () => [{
		namespace: Pu,
		key: Fu,
		value: Nu(game?.settings.get(Pu, Fu), game?.wfrp4e?.config.species ?? {})
	}]
}, Lu = {
	currentHpPath: "status.wounds.value",
	maxHpPath: "status.wounds.max",
	woundsSystem: !1
}, Ru = {}, zu = {
	"core.deathState": !0,
	"core.deathStateName": "Gone to Morr..."
}, Bu = {}, Vu = {
	creatureType: "details.species.value",
	creatureTypeCustom: "",
	currentHp: "status.wounds.value",
	maxHp: "status.wounds.max",
	useWounds: !1,
	useBloodsheet: !0
}, Hu = {
	bossbar: { description: "Use WFRP Wounds paths and the compatible stacked-bar configuration." },
	splatter: { description: "Use WFRP Wounds and species for blood effects while preserving custom colors." },
	healthEstimate: { description: "Use WFRP Wounds labels: Unconscious at zero under core rules, Mortal Peril! under Up in Arms, Bloodied at 50%, and Gone to Morr... for the Dead condition. Preserve custom and vehicle tables. Recommend disabling NPCs Just Die only under Up in Arms; leave it alone under core." },
	"simple-timekeeping": { description: "Install the standard 400-day Imperial calendar. Keeps world time, events, macros, weather and display preferences. Reload after applying. Pause running clocks during setup and apply the Simple Calendar preset too if using both." },
	"foundryvtt-simple-calendar-reborn": { description: "Replace the active calendar with the standard 400-day Imperial calendar at the current Foundry world timestamp. Existing dates may display differently; timestamps and notes are not migrated. Keeps other calendars and note categories. With ST&C enabled, its clock controls advance time and Simple Calendar follows Foundry time in third-party mode with automatic clock speed zero; use ST&C to change dates and advance time. Pause running clocks during setup." }
};
// src/module/functions/settings-presets/sources.ts
function Uu(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, Tc(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function Wu(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings preset metadata must be an object.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!t.includes(e)) throw Error(`Metadata has no settings source: ${e}`);
		if (!n || typeof n != "object" || Array.isArray(n)) throw Error(`Invalid metadata for ${e}`);
		let r = n;
		for (let [t, n] of Object.entries(r)) if (t === "promptOnStartup" ? typeof n != "boolean" : !["title", "description"].includes(t) || typeof n != "string") throw Error(`Invalid preset metadata: ${e}.${t}`);
		return [e, r];
	}));
}
// src/module/foundry/settings/presets/sources.ts
var Gu = Uu(/* #__PURE__ */ Object.assign({
	"/src/settings/bossbar.json": Lu,
	"/src/settings/foundryvtt-simple-calendar-reborn.json": Ru,
	"/src/settings/healthEstimate.json": zu,
	"/src/settings/simple-timekeeping.json": Bu,
	"/src/settings/splatter.json": Vu
})), Ku = Wu(Object.values([Hu])[0] ?? {}, Object.keys(Gu)), qu = {
	"foundryvtt-simple-calendar-reborn": du,
	"simple-timekeeping": jc,
	bossbar: hu,
	healthEstimate: au,
	splatter: Iu
};
function Ju(e) {
	if (!Object.hasOwn(Gu, e)) throw Error(`No settings preset exists for ${e}.`);
	return {
		namespace: e,
		values: Gu[e],
		...qu[e],
		...Ku[e]
	};
}
function Yu() {
	return Object.keys(Gu).sort().map(Ju);
}
// src/module/functions/settings-presets/wfrp.ts
function Xu(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(Zu(e)) - Number(Zu(t))) : [...e];
}
function Zu({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function Qu({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function $u({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function ed() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function td(e, t) {
	return ed()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function nd(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await ed()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function rd(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function id(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let n = td(e, t), r = {
		changes: [],
		unchanged: [],
		skipped: [],
		failed: [],
		conflicts: n.conflicts,
		excluded: n.excluded,
		missingTables: [],
		requiresReload: !1,
		automaticReload: !1
	};
	for (let e of n.entries) {
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t);
		if (!rd(e.namespace) || !n || n.scope !== "world") r.skipped.push({
			id: t,
			reason: "World setting is unavailable or its namespace is not active"
		});
		else try {
			nu(n, e.value), game.system.id === "wfrp4e" && r.missingTables.push(...$u(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
			let i = tu(n, game.settings.get(e.namespace, e.key));
			if (X(i, e.value)) {
				r.unchanged.push(t);
				continue;
			}
			r.changes.push({
				...e,
				current: i,
				label: n.name ? game.i18n.localize(n.name) : t
			}), r.requiresReload ||= !!n.requiresReload || game.system.id === "wfrp4e" && (Qu(e) || Zu(e)), r.automaticReload ||= game.system.id === "wfrp4e" && Zu(e);
		} catch (e) {
			r.failed.push({
				id: t,
				reason: e instanceof Error ? e.message : String(e)
			});
		}
	}
	return r.missingTables = [...new Set(r.missingTables)], r;
}
var ad = !1;
async function od(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (ad) throw Error("A settings preset is already being applied.");
	ad = !0;
	try {
		let n = id(e, t), r = {
			...n,
			updated: [],
			blocked: !!(n.failed.length || n.skipped.length || n.conflicts.length || n.missingTables.length),
			requiresReload: !1,
			automaticReload: !1
		};
		if (r.blocked) return r;
		for (let i of Xu(n.changes, game.system.id)) {
			let n = `${i.namespace}.${i.key}`;
			try {
				if (!game.user?.isGM || !rd(i.namespace)) throw Error("Preset permissions or availability changed.");
				let a = td(e, t), o = a.entries.find((e) => e.namespace === i.namespace && e.key === i.key);
				if (a.conflicts.length || !o || !X(o.value, i.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(n);
				if (!s || s.scope !== "world") throw Error("World setting is unavailable.");
				if (nu(s, i.value), await game.settings.set(i.namespace, i.key, structuredClone(i.value)), r.requiresReload ||= !!s.requiresReload || game.system.id === "wfrp4e" && (Qu(i) || Zu(i)), r.automaticReload ||= game.system.id === "wfrp4e" && Zu(i), !X(tu(s, game.settings.get(i.namespace, i.key)), i.value)) throw Error("Foundry did not retain the complete preset value.");
				r.updated.push(n);
			} catch (e) {
				r.failed.push({
					id: n,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		return r;
	} finally {
		ad = !1;
	}
}
// src/module/foundry/settings/presets/engine.ts
function sd(e) {
	return rd(e.namespace) && (e.enabled?.() ?? !0);
}
function cd(e) {
	if (!sd(e)) throw Error("Preset is not active.");
	return [...Object.entries(e.values).map(([t, n]) => ({
		namespace: e.namespace,
		key: t,
		value: n
	})), ...e.additionalSettings?.() ?? []];
}
function ld(t) {
	if (!sd(t)) return {
		changes: [],
		unavailable: [`${t.namespace}: system, module, or integration is not active`]
	};
	let n = id(e, cd(t));
	return {
		changes: n.changes.map((e) => ({
			...e,
			requiresReload: n.requiresReload
		})),
		unavailable: [
			...n.skipped,
			...n.failed,
			...n.conflicts
		].map((e) => `${e.id}: ${e.reason}`)
	};
}
async function ud(t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (!sd(t)) throw Error("Preset is not active.");
	let n = await od(e, cd(t));
	if (n.blocked || n.failed.length) throw Error(`${n.updated.length} settings updated. ${[
		...n.skipped,
		...n.failed,
		...n.conflicts
	].map((e) => `${e.id}: ${e.reason}`).join("; ")}${n.missingTables.length ? ` Missing rule tables: ${n.missingTables.join(", ")}` : ""}`);
	return n;
}
// src/module/foundry/settings/preset-runtime/review.ts
var dd = Promise.resolve(), fd = /* @__PURE__ */ new Map();
function pd(e) {
	let t = `${e.owner}:${e.ignoreKey ?? e.title}`;
	if (e.startup && fd.has(t)) return fd.get(t);
	let n = dd.then(() => md(e)).finally(() => {
		e.startup && fd.delete(t);
	});
	return e.startup && fd.set(t, n), dd = n.catch(() => {}), n;
}
async function md(e) {
	if (!game?.ready || !game.user?.isGM || e.startup && game.users?.activeGM && game.users.activeGM.id !== game.user.id || e.startup && e.ignoreKey && game.settings.get(e.owner, e.ignoreKey) === !0 || !await nd(e.owner, e.entries())) return null;
	let t = id(e.owner, e.entries());
	if (e.startup && !t.changes.length && !t.skipped.length && !t.failed.length && !t.conflicts.length && !t.missingTables.length) return null;
	let n = !!(t.skipped.length || t.failed.length || t.conflicts.length || t.missingTables.length), r = await foundry.applications.api.DialogV2.wait({
		window: { title: e.title },
		position: { width: 650 },
		content: `${e.description ? `<p>${Z(e.description)}</p>` : ""}${il(t)}`,
		buttons: [
			...!n && t.changes.length ? [{
				action: "configure",
				label: "Apply Preset",
				default: !0
			}] : [],
			...e.startup && e.ignoreKey ? [{
				action: "keep",
				label: "Keep My Settings and Ignore"
			}] : [],
			{
				action: "later",
				label: e.startup ? "Ask Next Time" : "Close"
			}
		],
		rejectClose: !1
	});
	if (!game.user?.isGM) throw Error("GM permission changed.");
	if (r === "keep" && e.ignoreKey && await game.settings.set(e.owner, e.ignoreKey, !0), r !== "configure" || n) return null;
	if (!X(id(e.owner, e.entries()), t)) throw Error("Settings or preset choices changed during review; reopen the action before applying.");
	let i = await od(e.owner, e.entries());
	return await al(e.title, i), i;
}
// src/module/foundry/settings/presets/interface.ts
var hd = (e) => [K, q].includes(e.namespace), gd = !1;
function _d(e) {
	return e.title ?? game?.modules.get(e.namespace)?.title ?? e.namespace;
}
function vd(e) {
	return e.ignoreSetting ?? `ignoreSettingsPreset-${e.namespace}`;
}
function yd(e) {
	ms(Z(`Settings preset could not be completed: ${e instanceof Error ? e.message : String(e)}`), e);
}
async function bd(t) {
	if (!sd(t)) throw Error("Preset is not active.");
	if (hd(t)) return Kl();
	await pd({
		owner: e,
		title: _d(t),
		entries: () => cd(t),
		...t.description ? { description: t.description } : {}
	});
}
async function xd(t, n = !1) {
	if (sd(t) && game?.system.id === "wfrp4e" && (t.promptOnStartup !== !1 || n)) {
		if (hd(t)) {
			if (gd || !game?.user?.isGM || game.users?.activeGM && game.users.activeGM.id !== game.user.id || game.settings.get("wfrp4e-compatibility-box", vd(t)) === !0 || !ld(t).changes.length) return;
			gd = !0;
			let n = await foundry.applications.api.DialogV2.wait({
				window: { title: "WFRP Calendar Setup" },
				content: "<p>Your calendars differ from the shared Imperial calendar. Review a migration to choose what happens to world time and existing events.</p>",
				buttons: [
					{
						action: "review",
						label: "Review Migration"
					},
					{
						action: "ignore",
						label: "Keep My Calendars"
					},
					{
						action: "close",
						label: "Later"
					}
				],
				rejectClose: !1
			});
			if (n === "review" && await Kl(), n === "ignore") for (let n of [K, q]) {
				let r = vd({
					...t,
					namespace: n
				});
				game.settings.settings?.has(`wfrp4e-compatibility-box.${r}`) && await game.settings.set(e, r, !0);
			}
		} else await pd({
			owner: e,
			title: _d(t),
			entries: () => cd(t),
			startup: !0,
			ignoreKey: vd(t),
			...t.description ? { description: t.description } : {}
		});
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function Sd(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!rd(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, tu(r, game?.settings.get(e, t))];
		} catch (n) {
			throw Error(`${e}.${t}: ${n instanceof Error ? n.message : String(n)}`, { cause: n });
		}
	}));
	return {
		namespace: e,
		filename: `${e}.json`,
		values: r
	};
}
function Cd(e, t) {
	return [...game?.settings.settings?.values() ?? []].filter((n) => n.namespace === e && n.scope === "world" && (n.config || t)).sort((e, t) => e.key.localeCompare(t.key));
}
function wd(e, t) {
	let n = foundry.utils.escapeHTML, r = game?.i18n.localize(e.name || e.key) ?? e.key, i, a = !1;
	try {
		let t = tu(e, game?.settings.get(e.namespace, e.key)), n = JSON.stringify(t);
		i = n.length > 160 ? `${n.slice(0, 160)}…` : n;
	} catch (e) {
		a = !0, i = `Cannot export: ${e instanceof Error ? e.message : String(e)}`;
	}
	return `<div class="form-group"><label>
    <input type="checkbox" name="setting-${t}" ${a ? "disabled" : ""}>
    ${n(r)}${e.config ? "" : " (hidden)"}
    </label><p class="hint"><code>${n(`${e.namespace}.${e.key}`)}</code><br>${n(i)}</p></div>`;
}
async function Td(e = "src/settings/") {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	let t = [...new Set([...game.settings.settings?.values() ?? []].filter((e) => e.scope === "world" && rd(e.namespace)).map((e) => e.namespace))].sort();
	if (!t.length) return ui?.notifications?.info("There are no registered world settings to export."), null;
	let n = foundry.utils.escapeHTML, r = await foundry.applications.api.DialogV2.input({
		window: { title: "Export Settings Preset" },
		content: `<p>Select the system or module whose world preferences you want to save.</p>
      <div class="form-group"><label>System or module</label><select name="namespace">
      ${t.map((e) => `<option value="${n(e)}">${n(e)}</option>`).join("")}</select></div>
      <div class="form-group"><label><input type="checkbox" name="includeHidden"> Include hidden world settings</label>
      <p class="hint">Hidden settings may contain migration data or world state. Select only the preferences you want to reuse.</p></div>`,
		ok: { label: "Choose Settings" },
		rejectClose: !1
	});
	if (!r) return null;
	let i = String(r.namespace);
	if (!t.includes(i)) throw Error("Select an available settings namespace.");
	let a = r.includeHidden === !0, o = Cd(i, a);
	if (!o.length) return ui?.notifications?.info("This namespace has no settings matching that selection."), null;
	let s = await foundry.applications.api.DialogV2.input({
		window: { title: `Export ${i} Settings` },
		content: `<p>Select the preferences to include in <strong>${n(i)}.json</strong>.</p>
      <div class="scrollable" style="max-height: 50vh">${o.map(wd).join("")}</div>
      <p class="hint">Save the downloaded file in <code>${n(e)}</code>, then rebuild the module to add its import button.</p>`,
		ok: { label: "Download JSON" },
		rejectClose: !1
	});
	if (!s) return null;
	let c = o.filter((e, t) => s[`setting-${t}`] === !0).map(({ key: e }) => e);
	if (!c.length) return ui?.notifications?.info("No settings selected; nothing was exported."), null;
	let l = Sd(i, c, a);
	return foundry.utils.saveDataToFile(`${JSON.stringify(l.values, null, 2)}\n`, "application/json", l.filename), ui?.notifications?.info(`Exported ${c.length} settings to ${n(l.filename)}.`), l;
}
// src/module/foundry/settings/presets/api.ts
function Ed(e) {
	let t = e === void 0 ? Yu().filter(sd) : [Ju(e)];
	if (t.some((e) => !sd(e))) throw Error("Preset is not active.");
	return t.flatMap(cd);
}
var Dd = {
	version: 1,
	getPresets: () => Yu().filter(sd).map((e) => ({
		namespace: e.namespace,
		title: _d(e),
		entries: cd(e)
	})),
	inspect: (t) => id(e, Ed(t)),
	apply: async (t) => od(e, Ed(t)),
	resolve: async (t) => nd(e, Ed(t)),
	capture: Sd
};
// src/module/functions/settings-presets/conflicts.ts
function Od(e) {
	return Array.isArray(e) ? e.map(Od) : e && typeof e == "object" ? Object.fromEntries(Object.keys(e).sort().map((t) => [t, Od(e[t])])) : e;
}
function kd(e, t, n, r) {
	let i = r[t.source]?.[e] ?? r[n.source]?.[e];
	return i ? X(i.select(t.value), i.select(n.value)) : X(t.value, n.value);
}
function Ad(e, t, n) {
	let r = n[t.source]?.[e];
	return Od(r ? r.select(t.value) : t.value);
}
function jd(e, t = {}) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.entries) {
		let r = `${e.namespace}.${e.key}`, i = n.get(r) ?? {
			id: r,
			namespace: e.namespace,
			key: e.key,
			candidates: [],
			signature: ""
		}, a = i.candidates.find((e) => e.source === t.source);
		if (a && !X(a.value, e.value)) throw Error(`Preset ${t.source} proposes two values for ${r}.`);
		a || i.candidates.push({
			source: t.source,
			title: t.title,
			value: e.value
		}), n.set(r, i);
	}
	return [...n.values()].filter((e) => e.candidates.some((n, r) => e.candidates.slice(r + 1).some((r) => !kd(e.id, n, r, t)))).map((e) => (e.candidates.sort((e, t) => e.source.localeCompare(t.source)), e.signature = JSON.stringify(e.candidates.map((n) => [n.source, Ad(e.id, n, t)])), e)).sort((e, t) => e.id.localeCompare(t.id));
}
function Md(e, t, n, r = {}) {
	let i = {
		entries: [],
		excluded: [],
		conflicts: []
	};
	for (let a of e) {
		let e = `${a.namespace}.${a.key}`, o = t.find((t) => t.id === e);
		if (!o) {
			i.entries.push(a);
			continue;
		}
		let s = Object.hasOwn(n, e) ? n[e] : void 0;
		if (!s || s.signature !== o.signature || s.source !== null && !o.candidates.some((e) => e.source === s.source)) {
			i.conflicts.push({
				id: e,
				reason: "Conflicting presets need a GM choice in Compatibility Box"
			});
			continue;
		}
		if (s.source === null) {
			i.excluded.push(e);
			continue;
		}
		let c = o.candidates.find((e) => e.source === s.source), l = r[c.source]?.[e];
		i.entries.push({
			...a,
			value: l ? l.merge(a.value, c.value) : c.value
		});
	}
	return i;
}
// src/module/foundry/settings/conflicts/sources.ts
function Nd() {
	return Object.fromEntries(Yu().filter((e) => e.settingParts).map((t) => [`${e}:${t.namespace}`, t.settingParts]));
}
function Pd(e, t) {
	let n = [];
	for (let [e, t] of game?.modules.entries() ?? []) {
		if (!t.active) continue;
		let r = t.api?.settingsPresets;
		if (r?.version === 1) for (let i of r.getPresets()) n.push({
			source: `${e}:${i.namespace}`,
			title: `${t.title ?? e} — ${i.title}`,
			entries: i.entries.map((e) => ({
				...e,
				value: Tc(e.value)
			}))
		});
	}
	for (let r of t) n.some((t) => t.source.startsWith(`${e}:`) && t.entries.some((e) => e.namespace === r.namespace && e.key === r.key)) || n.push({
		source: `${e}:${r.namespace}`,
		title: game?.modules.get(e)?.title ?? e,
		entries: [r]
	});
	let r = new Set(t.map((e) => `${e.namespace}.${e.key}`));
	return jd(n, Nd()).filter((e) => r.has(e.id));
}
// src/module/foundry/settings/conflicts/coordinator.ts
var Fd = "settingsPresetConflictChoices";
function Id() {
	return game?.settings.get("wfrp4e-compatibility-box", "settingsPresetConflictChoices") ?? {};
}
var Ld = Promise.resolve(), Rd = {
	version: 1,
	inspect: Pd,
	decide: Bd,
	async reset() {
		if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
		await game.settings.set(e, Fd, {});
	},
	plan(e, t) {
		return Md(t, Pd(e, t), Id(), Nd());
	},
	resolve(e, t) {
		let n = Ld.then(() => zd(e, t));
		return Ld = n.catch(() => {}), n;
	}
};
async function zd(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to resolve preset conflicts.");
	let n = Pd(e, t), r = new Set(Rd.plan(e, t).conflicts.map((e) => e.id)), i = {};
	for (let e of n.filter((e) => r.has(e.id))) {
		let t = Z, n = await foundry.applications.api.DialogV2.input({
			window: { title: "Resolve Settings Preset Conflict" },
			content: `<p>Multiple packages recommend different values for <strong>${t(e.id)}</strong>. Choose which recommendation all cooperating presets should follow.</p><div class="scrollable" style="max-height:45vh">${rl([{
				label: "Current",
				value: game.settings.get(e.namespace, e.key)
			}, ...e.candidates.map(({ title: e, value: t }) => ({
				label: e,
				value: t
			}))])}</div><div class="form-group"><label>Preferred settings source</label><select name="source"><option value="">Leave this setting under my control</option>${e.candidates.map((e, n) => `<option value="${n}">${t(e.title)}</option>`).join("")}</select></div><p>This saves your preference without applying settings. You will review changes next. Updated competing values will ask again.</p>`,
			ok: { label: "Use This Choice" },
			rejectClose: !1
		});
		if (!n) return !1;
		let r = String(n.source ?? ""), a = e.candidates.find((e, t) => String(t) === r);
		if (r !== "" && !a) throw Error("Choose a listed settings source.");
		i[e.id] = {
			signature: e.signature,
			source: a?.source ?? null
		};
	}
	return await Bd(e, t, i), !0;
}
async function Bd(t, n, r) {
	if (!game?.ready || !game.user?.isGM) throw Error("GM permission changed.");
	if (!Object.keys(r).length) return;
	let i = Pd(t, n);
	for (let [e, t] of Object.entries(r)) {
		let n = i.find((t) => t.id === e);
		if (!n || n.signature !== t.signature) throw Error("Competing presets changed during review; reopen the action.");
		if (t.source !== null && !n.candidates.some((e) => e.source === t.source)) throw Error("Choose a listed settings source.");
	}
	await game.settings.set(e, Fd, {
		...Id(),
		...r
	});
}
// src/types/integrations/fvtt-paper-doll-ui/Equipment.ts
var Vd = [
	"HEAD",
	"BODY",
	"GLOVES",
	"BOOTS"
], Hd = ["MAIN_LEFT", "MAIN_RIGHT"], Ud = [
	"head",
	"lArm",
	"rArm",
	"lLeg",
	"rLeg",
	"body"
], Wd = {
	BODY: ["body"],
	BOOTS: ["lLeg", "rLeg"],
	GLOVES: ["lArm", "rArm"],
	HEAD: ["head"]
};
function Gd(e, t) {
	return t.coverage - e.coverage || t.points - e.points || e.item.name.localeCompare(t.item.name) || e.item.id.localeCompare(t.item.id);
}
function Kd(e, t) {
	return Math.max(...Wd[t].map((t) => e.armourPoints[t]));
}
function qd(e, t) {
	return Wd[t].filter((t) => e.armourPoints[t] > 0).length;
}
function Jd(e, t, n) {
	return Kd(n.item, e) - Kd(t.item, e) || qd(n.item, e) - qd(t.item, e) || Gd(t, n);
}
function Yd(e) {
	return e.type === "armour" && e.equipped;
}
function Xd(e) {
	let t = e.armourPoints, n = Ud.filter((e) => t[e] > 0);
	return {
		coverage: n.length,
		item: e,
		points: n.reduce((e, n) => e + t[n], 0)
	};
}
function Zd(e) {
	let t = e.filter(Yd).map(Xd);
	return Vd.flatMap((e) => {
		let n = t.filter((t) => Kd(t.item, e) > 0).sort((t, n) => Jd(e, t, n))[0];
		return n ? [{
			slotId: e,
			uuid: n.item.uuid
		}] : [];
	});
}
function Qd(e, t) {
	return e.twoHanded ? "both" : e.offhand ? t === "l" ? "r" : "l" : t;
}
function $d(e, t) {
	return Number(t.twoHanded) - Number(e.twoHanded) || e.name.localeCompare(t.name) || e.id.localeCompare(t.id);
}
function ef(e, t) {
	let n = e.filter((e) => e.type === "weapon" && e.equipped).sort($d);
	return Hd.flatMap((e) => {
		let r = e === "MAIN_LEFT" ? "l" : "r", i = n.find((e) => {
			let n = Qd(e, t);
			return n === "both" || n === r;
		});
		return i ? [{
			slotId: e,
			uuid: i.uuid
		}] : [];
	});
}
function tf(e, t) {
	return [...Zd(e), ...ef(e, t)];
}
// src/module/functions/integrations/fvtt-paper-doll-ui/derive-paper-doll-slot-state.ts
function nf(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, { ...t }]));
}
function rf(e, t, n, r) {
	let i = nf(e), a = new Map(t.map((e) => [e.slotId, e.uuid]));
	for (let e of [...Vd, ...Hd]) {
		if (!r.has(e)) continue;
		let t = i[e]?.["0"] ?? null, o = a.get(e) ?? null;
		o ? (i[e] ??= {}, i[e][0] = o) : t && n.has(t) && (i[e] ??= {}, i[e][0] = null);
	}
	return i;
}
function af(e, t, n) {
	let r = new Map(t.map((e) => [e.uuid, e])), i = nf(e);
	for (let e of Object.values(i)) for (let [t, i] of Object.entries(e)) i && !n.has(i) && r.get(i)?.equipped === !1 && (e[t] = null);
	return i;
}
function of(e, t, n, r, i) {
	return af(rf(e, t, n, r), i, n);
}
function sf(e, t) {
	return JSON.stringify(e) === JSON.stringify(t);
}
// src/module/functions/integrations/fvtt-paper-doll-ui/is-paper-doll-slot-state.ts
function cf(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function lf(e) {
	return /^(0|[1-9]\d*)$/.test(e);
}
function uf(e) {
	return e == null || typeof e == "string" && e.length > 0;
}
function df(e) {
	return cf(e) && Object.entries(e).every(([e, t]) => e.length > 0 && cf(t) && Object.entries(t).every(([e, t]) => lf(e) && uf(t)));
}
// src/module/functions/integrations/fvtt-paper-doll-ui/equipment-update.ts
function ff(e) {
	return e.slotId === "MAIN_LEFT" ? "l" : e.slotId === "MAIN_RIGHT" ? "r" : null;
}
function pf(e, t, n, r) {
	if (t === null) return {};
	let i = {};
	if (t || (i["system.equipped.value"] = !0), e?.type !== "weapon") return i;
	if (!r) throw Error(`Weapon ${e.uuid} requires the actor's main hand.`);
	let a = ff(n), o = e.twoHanded ? !1 : a ? a !== r : void 0;
	return o !== void 0 && e.offhand !== o && (i["system.offhand.value"] = o), i;
}
function mf(e) {
	return e === !0 ? { "system.equipped.value": !1 } : {};
}
// src/module/functions/integrations/fvtt-paper-doll-ui/is-item-allowed-in-slot.ts
function hf(e, t) {
	switch (t) {
		case "HEAD": return e.armourPoints.head > 0;
		case "BODY": return e.armourPoints.body > 0;
		case "GLOVES": return e.armourPoints.lArm > 0 || e.armourPoints.rArm > 0;
		case "BOOTS": return e.armourPoints.lLeg > 0 || e.armourPoints.rLeg > 0;
		default: return !1;
	}
}
function gf(e, t, n) {
	return n === "MAIN_LEFT" || n === "MAIN_RIGHT" ? t?.type === "weapon" : n === "HEAD" || n === "BODY" || n === "GLOVES" || n === "BOOTS" ? t?.type === "armour" && hf(t, n) : e !== "weapon" && e !== "armour";
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/wfrp-runtime-types.ts
var _f = /* @__PURE__ */ new Set([
	"character",
	"npc",
	"creature"
]);
function Q(e) {
	return typeof e == "object" && !!e;
}
function vf(e) {
	return Q(e) ? typeof e.getFlag == "function" && e.items !== void 0 && typeof e.setFlag == "function" && typeof e.type == "string" && typeof e.uuid == "string" : !1;
}
function yf(e) {
	return vf(e) && _f.has(e.type);
}
function bf(e) {
	return Q(e) ? typeof e.id == "string" && typeof e.name == "string" && typeof e.type == "string" && typeof e.update == "function" && typeof e.uuid == "string" : !1;
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/wfrp-equipment.ts
var xf = [
	"head",
	"lArm",
	"rArm",
	"lLeg",
	"rLeg",
	"body"
];
function Sf(e) {
	if (!Q(e.system)) throw Error(`WFRP item ${e.uuid} has no usable system data.`);
	return e.system;
}
function Cf(e, t) {
	let n = Sf(e)[t];
	if (n === void 0) return null;
	if (!Q(n) || typeof n.value != "boolean") throw Error(`WFRP item ${e.uuid} has an invalid ${t} field.`);
	return n.value;
}
function wf(e, t) {
	let n = Cf(e, t);
	if (n === null) throw Error(`WFRP item ${e.uuid} is missing its ${t} field.`);
	return n;
}
function Tf(e) {
	return Cf(e, "equipped");
}
function Ef(e) {
	return Tf(e) !== null;
}
function Df(e) {
	let t = Sf(e).AP;
	if (!Q(t)) throw Error(`WFRP armour ${e.uuid} has no usable AP data.`);
	return Object.fromEntries(xf.map((n) => {
		let r = t[n];
		if (typeof r != "number" || !Number.isFinite(r)) throw Error(`WFRP armour ${e.uuid} has an invalid AP.${n} value.`);
		return [n, r];
	}));
}
function Of(e) {
	if (!Q(e.system) || !Q(e.system.details)) throw Error(`WFRP actor ${e.uuid} has no usable details data.`);
	let t = e.system.details.mainHand;
	if (t !== "l" && t !== "r") throw Error(`WFRP actor ${e.uuid} has an invalid details.mainHand value.`);
	return t;
}
function kf(e) {
	if (e.type !== "armour" && e.type !== "weapon") return null;
	let t = {
		equipped: wf(e, "equipped"),
		id: e.id,
		name: e.name,
		uuid: e.uuid
	};
	return e.type === "armour" ? {
		...t,
		armourPoints: Df(e),
		type: "armour"
	} : {
		...t,
		offhand: wf(e, "offhand"),
		twoHanded: wf(e, "twohanded"),
		type: "weapon"
	};
}
function Af(e, t) {
	return gf(e.type, kf(e), t);
}
async function jf(e, t, n) {
	let r = kf(t), i = pf(r, r?.equipped ?? Tf(t), n, r?.type === "weapon" ? Of(e) : null);
	Object.keys(i).length && await t.update(i);
}
async function Mf(e) {
	let t = mf(kf(e)?.equipped ?? Tf(e));
	Object.keys(t).length && await e.update(t);
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/report-paper-doll-error.ts
function Nf(e) {
	return e instanceof Error ? e.message : String(e);
}
function Pf(e, n) {
	ms(`${t}: ${e}. ${Nf(n)}`, n);
}
function Ff(e, t) {
	e.catch((e) => Pf(t, e));
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/synchronize-paper-doll.ts
var If = "fvtt-paper-doll-ui", Lf = "slots", Rf = /* @__PURE__ */ new Map(), zf = /* @__PURE__ */ new Set();
function Bf(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, { ...t }]));
}
function Vf(e) {
	let t = e.getFlag(If, Lf);
	if (t === void 0) return {};
	if (!df(t)) throw Error("Paper Doll's existing slot flag has an invalid shape.");
	return Bf(t);
}
function Hf() {
	let e = game?.settings.get(If, "globalConfig"), t = /* @__PURE__ */ new Set([...Vd, ...Hd]);
	if (Q(e) && Object.keys(e).length === 0) return t;
	if (!Q(e) || !Q(e.SLOTS)) throw Error("Paper Doll's global slot configuration has an invalid shape.");
	let n = Object.values(e.SLOTS);
	if (!n.every(Q)) throw Error("Paper Doll's global slot configuration contains an invalid column.");
	let r = new Set(n.flatMap((e) => Object.keys(e)));
	return r.size ? r : t;
}
function Uf(e) {
	return Rf.has(e.uuid);
}
function Wf(e) {
	if (!vf(e)) throw Error("Paper Doll synchronization requires a WFRP actor document.");
}
function Gf(e) {
	if (!e || e.system.id !== "wfrp4e") throw Error("Paper Doll synchronization is only available in a WFRP4e world.");
}
async function Kf(e) {
	let t = Vf(e), n = Array.from(e.items), r = n.map(kf).filter((e) => e !== null), i = new Set(r.map((e) => e.uuid)), a = n.map((e) => ({
		equipped: Tf(e),
		uuid: e.uuid
	})), o = of(t, tf(r, Of(e)), i, Hf(), a);
	return sf(t, o) ? "unchanged" : (await e.setFlag(If, Lf, o), "synchronized");
}
async function qf(e) {
	Wf(e), Gf(game);
	let t = e;
	if (!yf(t) || !t.isOwner || game.modules.get("fvtt-paper-doll-ui")?.active !== !0 || !Y("paperDoll")) return "unavailable";
	let n = Rf.get(t.uuid);
	if (n) return await n, qf(t);
	let r = Kf(t).finally(() => {
		Rf.get(t.uuid) === r && Rf.delete(t.uuid);
	});
	return Rf.set(t.uuid, r), r;
}
function Jf(e) {
	yf(e) && e.isOwner && (zf.has(e.uuid) || (zf.add(e.uuid), queueMicrotask(() => {
		zf.delete(e.uuid), Ff(qf(e), `could not synchronize equipped items for ${e.uuid}`);
	})));
}
async function Yf() {
	return Gf(game), Promise.all(Array.from(game.actors).filter(yf).map(qf));
}
// src/module/foundry/settings/get-optional-feature-statuses.ts
function Xf() {
	return Object.entries(hs).map(([e, t]) => ({
		available: gs(e),
		enabled: Y(e),
		id: e,
		targetModuleId: t.targetModuleIds[0],
		targetModuleIds: t.targetModuleIds
	}));
}
// src/module/functions/integrations/paper-doll-argon/bridge.ts
var Zf = ["TRINKET", "WRIST_RIGHT"];
function Qf(e, t) {
	let n = Number(e), r = Number(t);
	return Number.isInteger(n) && Number.isInteger(r) ? n - r : e.localeCompare(t);
}
function $f(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Zf) {
		let r = e[n] ?? {};
		for (let e of Object.keys(r).sort(Qf)) {
			let n = r[e];
			n && t.add(n);
		}
	}
	return [...t];
}
function ep(e) {
	return {
		left: e.MAIN_LEFT?.["0"] ?? null,
		right: e.MAIN_RIGHT?.["0"] ?? null
	};
}
function tp({ activeSetId: e, mainHand: t, mainSlots: n, weaponSets: r }) {
	let i = t === "l" ? n.left : n.right, a = t === "l" ? n.right : n.left, o = a === i ? null : a;
	return {
		...r,
		[e]: {
			...r[e],
			primary: i,
			secondary: o
		}
	};
}
function np(e, t) {
	return JSON.stringify(e) === JSON.stringify(t);
}
// src/module/foundry/integrations/enhancedcombathud/constants.ts
var rp = "enhancedcombathud", ip = e, ap = "enhancedcombathud-wfrp4e", op = "modules/wfrp4e-compatibility-box/templates/argon-actor-config.hbs", sp = "modules/enhancedcombathud/icons", cp = [
	"ws",
	"bs",
	"s",
	"t",
	"i",
	"ag",
	"dex",
	"int",
	"wp",
	"fel"
], lp = [{
	key: "ws",
	icon: `${sp}/crossed-swords.webp`
}, {
	key: "bs",
	icon: `${sp}/bolt-spell-cast.webp`
}], up = [
	{
		fallback: "Dodge",
		nameKey: "Dodge"
	},
	{
		fallback: "Cool",
		nameKey: "Cool"
	},
	{
		fallback: "Endurance",
		nameKey: "Endurance"
	},
	{
		fallback: "Athletics",
		nameKey: "Athletics"
	},
	{
		fallback: "Language",
		nameKey: "Language",
		specFallback: "Battle",
		specKey: "SPEC.Battle",
		trained: !0
	},
	{
		fallback: "Heal",
		nameKey: "Heal",
		trained: !0
	}
];
// src/module/foundry/integrations/enhancedcombathud/refresh.ts
async function dp() {
	let e = ui?.ARGON;
	if (e) {
		if (typeof e.refresh != "function") throw Error("Argon's mounted HUD does not expose its required refresh API.");
		await e.refresh.call(e);
	}
}
// src/module/functions/integrations/fvtt-paper-doll-ui/find-slot-changes.ts
function fp(e, t, n) {
	return e[t]?.[n] ?? null;
}
function pp(e, t) {
	let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]), r = [];
	for (let i of n) {
		let n = /* @__PURE__ */ new Set([...Object.keys(e[i] ?? {}), ...Object.keys(t[i] ?? {})]);
		for (let a of n) {
			let n = fp(e, i, a), o = fp(t, i, a);
			n !== o && r.push({
				from: n,
				slotId: i,
				slotIndex: Number(a),
				to: o
			});
		}
	}
	return r;
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/enforce-paper-doll-equipped-state.ts
var mp = Symbol.for("paper-doll-wfrp4e.equipped-state");
function hp() {
	return globalThis.ui?.paperDoll?.prototype ?? null;
}
function gp(e, t, n) {
	if (!e || typeof t != "function" || typeof n != "function") throw Error("Paper Doll's required equip integration API is unavailable.");
}
function _p(e) {
	if (!Q(e) || typeof e.slotId != "string") return null;
	let t = Number(e.slotIndex);
	return Number.isInteger(t) ? {
		slotId: e.slotId,
		slotIndex: t
	} : null;
}
function vp() {
	return Promise.resolve();
}
function yp() {
	let e = hp(), t = e?.equip, n = globalThis.fromUuid;
	if (gp(e, t, n), !n) throw Error("Foundry UUID resolution is unavailable.");
	if (e[mp] === !0) return;
	let r = t;
	e.equip = async function(e, t, i) {
		let a = await n(e);
		if (!bf(a) || vf(this.actor) && !yf(this.actor)) return r.call(this, e, t, i);
		let o = _p(i);
		if (!t) return vp();
		if (!yf(this.actor)) throw Error(`Paper Doll did not provide a WFRP actor while equipping ${a.uuid}.`);
		if (!o) throw Error(`Paper Doll did not provide a valid slot while equipping ${a.uuid}.`);
		if (!Af(a, o.slotId)) throw Error(`Paper Doll attempted to equip ${a.uuid} in incompatible ${o.slotId} slot.`);
		try {
			await jf(this.actor, a, o);
		} catch (e) {
			Pf(`could not equip ${a.name} from Paper Doll`, e);
			try {
				await qf(this.actor);
			} catch (e) {
				Pf(`could not restore ${a.name}'s Paper Doll slot`, e);
			}
			throw e;
		}
	}, e[mp] = !0;
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/enforce-paper-doll-slot-types.ts
var bp = Symbol.for("paper-doll-wfrp4e.slot-type-filter");
function xp() {
	return globalThis.ui?.paperDoll?.prototype ?? null;
}
function Sp(e, t) {
	if (!e || typeof t != "function") throw Error("Paper Doll's required filterItems integration API is unavailable.");
}
function Cp() {
	let e = xp(), t = e?.filterItems;
	if (Sp(e, t), e[bp] === !0) return;
	let n = t;
	e.filterItems = function(e, t, r) {
		return n.call(this, e, t, r).filter((e) => bf(e) && Af(e, t));
	}, e[bp] = !0;
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/slot-tooltips.ts
var wp = ".paper-doll .paper-doll-slot", Tp = `data-${e}-drag-tooltip`, Ep = `data-${e}-tooltip`, Dp = `data-${e}-original-tooltip`, Op = {
	HEAD: {
		key: `${e}.SlotTooltip.Head`,
		fallback: "Head armour"
	},
	CAPE: {
		key: `${e}.SlotTooltip.Cape`,
		fallback: "Aesthetic Item"
	},
	BODY: {
		key: `${e}.SlotTooltip.Body`,
		fallback: "Body armour"
	},
	GLOVES: {
		key: `${e}.SlotTooltip.Gloves`,
		fallback: "Arm armour"
	},
	BOOTS: {
		key: `${e}.SlotTooltip.Boots`,
		fallback: "Leg armour"
	},
	TRINKET: {
		key: `${e}.SlotTooltip.Trinket`,
		fallback: "Ready Item"
	},
	PENDANT: {
		key: `${e}.SlotTooltip.Pendant`,
		fallback: "Amulet"
	},
	RING: {
		key: `${e}.SlotTooltip.Ring`,
		fallback: "Worn Item"
	},
	WRIST_LEFT: {
		key: `${e}.SlotTooltip.WristLeft`,
		fallback: "Light Source"
	},
	WRIST_RIGHT: {
		key: `${e}.SlotTooltip.WristRight`,
		fallback: "Quick Use Item"
	},
	MAIN_LEFT: {
		key: `${e}.SlotTooltip.MainLeft`,
		fallback: "Main hand"
	},
	MAIN_RIGHT: {
		key: `${e}.SlotTooltip.MainRight`,
		fallback: "Off hand"
	}
}, kp = !1;
function Ap(e) {
	if (!(e instanceof Element)) return null;
	let t = e.closest(wp);
	return t?.closest(".paper-doll") ? t : null;
}
function jp() {
	document.querySelectorAll(`[${Ep}]`).forEach((e) => {
		let t = e.getAttribute(Dp);
		t ? e.dataset.tooltip = t : e.removeAttribute("data-tooltip"), e.removeAttribute(Ep), e.removeAttribute(Dp);
	});
}
function Mp() {
	document.querySelectorAll(wp).forEach((e) => {
		let t = e.getAttribute("data-tooltip");
		t && (e.setAttribute(Tp, t), e.removeAttribute("data-tooltip"));
	});
}
function Np() {
	document.querySelectorAll(`[${Tp}]`).forEach((e) => {
		let t = e.getAttribute(Tp);
		t && (e.dataset.tooltip = t), e.removeAttribute(Tp);
	});
}
function Pp(e) {
	if (kp || e.hasAttribute(Ep)) return;
	let t = Op[e.dataset.id ?? ""];
	if (!t || !game) return;
	let n = game.i18n.localize(t.key), r = n === t.key ? t.fallback : n, i = e.dataset.tooltip;
	i && e.setAttribute(Dp, i), e.dataset.tooltip = i ? `${r}: ${i}` : r, e.setAttribute(Ep, "");
}
function Fp(e) {
	let t = Ap(e.target);
	t && Pp(t);
}
function Ip() {
	kp = !0, jp(), Mp();
}
function Lp() {
	kp = !1, Np();
}
function Rp() {
	document.addEventListener("pointerover", Fp, !0), document.addEventListener("dragstart", Ip, !0), document.addEventListener("dragend", Lp, !0);
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/hooks.ts
var zp = /* @__PURE__ */ new Map();
function Bp() {
	return game?.system.id === "wfrp4e" && game.modules.get("fvtt-paper-doll-ui")?.active === !0 && Y("paperDoll");
}
function Vp(e) {
	if (!Q(e) || !("flags" in e)) return { kind: "absent" };
	let t = e.flags;
	if (!Q(t)) return {
		kind: "malformed",
		reason: "the flags update is not an object"
	};
	if (!("fvtt-paper-doll-ui" in t)) return { kind: "absent" };
	let n = t[If];
	return Q(n) ? "slots" in n ? df(n.slots) ? {
		kind: "valid",
		state: n[Lf]
	} : {
		kind: "malformed",
		reason: "the Paper Doll slots update has an invalid shape"
	} : { kind: "absent" } : {
		kind: "malformed",
		reason: "the Paper Doll flag update is not an object"
	};
}
function Hp(e) {
	let t = Vp(e);
	if (t.kind === "malformed") throw Error(`Paper Doll slot update cannot be synchronized: ${t.reason}.`);
	return t.kind === "valid" ? t.state : null;
}
function Up(e, t) {
	return Array.from(e.items).find((e) => e.uuid === t) ?? null;
}
function Wp(e, t) {
	let n = zp.get(e.uuid) ?? /* @__PURE__ */ new Set();
	n.add(t), zp.set(e.uuid, n);
}
function Gp(e) {
	if (!Q(e) || typeof e.slotId != "string") return null;
	let t = Number(e.slotIndex);
	return Number.isInteger(t) ? {
		slotId: e.slotId,
		slotIndex: t
	} : null;
}
async function Kp(e, t, n) {
	let r = (await Promise.allSettled(t)).flatMap((e) => e.status === "rejected" ? [e.reason] : []);
	r.length && (Pf(n, AggregateError(r, n)), await qf(e));
}
function qp(e, t, n) {
	if (!Bp() || !yf(e)) return;
	let r = [];
	for (let i of [t, n]) {
		if (!Q(i) || typeof i.item != "string") continue;
		let t = Gp(i);
		if (!t) throw Error(`Paper Doll swap for ${i.item} has an invalid slot address.`);
		let n = Up(e, i.item);
		if (!n) throw Error(`Paper Doll swap references item ${i.item} outside the actor.`);
		if (!Af(n, t.slotId)) throw Error(`Paper Doll swap placed ${n.uuid} in incompatible ${t.slotId} slot.`);
		r.push(jf(e, n, t));
	}
	r.length && Ff(Kp(e, r, "one or more Paper Doll slot-swap equipment updates failed"), `could not restore Paper Doll slots after a failed slot swap for ${e.uuid}`);
}
function Jp(e, t) {
	if (!Bp() || !yf(e) || Uf(e)) return;
	let n = Hp(t);
	if (!n) return;
	let r = e.getFlag(If, Lf);
	if (r !== void 0) {
		if (!df(r)) throw Error("Paper Doll's existing slot flag has an invalid shape.");
		for (let t of pp(r, n)) {
			if (!t.from) continue;
			let n = Up(e, t.from);
			if (!n) throw Error(`Paper Doll removed slot item ${t.from}, but the actor does not own it.`);
			t.to && n.type === "armour" || Wp(e, n.uuid);
		}
	}
}
function Yp(e, t) {
	if (!Bp() || !yf(e) || !Hp(t)) return;
	let n = zp.get(e.uuid);
	zp.delete(e.uuid), n?.size && Ff(Kp(e, Array.from(n, (t) => {
		let n = Up(e, t);
		if (!n) throw Error(`Queued Paper Doll unequip item ${t} is no longer owned by the actor.`);
		return n;
	}).map(Mf), `one or more Paper Doll unequip updates failed for ${e.uuid}`), `could not restore Paper Doll slots after a failed unequip for ${e.uuid}`);
}
function Xp(e) {
	Bp() && bf(e) && (e.type === "armour" || e.type === "weapon" || Ef(e)) && yf(e.parent) && Jf(e.parent);
}
function Zp() {
	Rp(), Hooks.on("paper-doll-swap", qp), Hooks.on("preUpdateActor", Jp), Hooks.on("updateActor", Yp), Hooks.on("updateItem", Xp), Hooks.once("ready", () => {
		if (Bp()) {
			try {
				Cp(), yp();
			} catch (e) {
				throw Pf("could not initialize the required Paper Doll integration", e), e;
			}
			Ff(Yf(), "could not synchronize all equipped items at startup");
		}
	});
}
// src/module/foundry/integrations/fvtt-paper-doll-ui/register-integration.ts
var Qp = "fvtt-paper-doll-ui", $p = "wfrp4e-compatibility-box-paper-doll";
function em() {
	W("fvtt-paper-doll-ui") && Y("paperDoll") && (document.body.classList.add($p), Zp());
}
// src/module/foundry/integrations/paper-doll-argon/bridge-runtime.ts
var tm = "activeWeaponSet", nm = "slots", rm = "weaponSets";
function im(e) {
	let t = e.getFlag(Qp, nm);
	if (t === void 0) return {};
	if (!df(t)) throw Error(`Paper Doll slots for ${e.uuid} have an invalid shape.`);
	return t;
}
function am(e) {
	let t = e.getFlag(rp, tm);
	if (t === void 0) return "1";
	if (typeof t != "string" || !t.trim()) throw Error(`Argon's active weapon set for ${e.uuid} is invalid.`);
	return t;
}
function om(e, t) {
	if (e == null || typeof e == "string" && e.length > 0) return e;
	throw Error(`${t} must contain an item UUID, null, or be absent.`);
}
function sm(e) {
	let t = e.getFlag(rp, rm);
	if (t === void 0) return {};
	if (!Q(t)) throw Error(`Argon weapon sets for ${e.uuid} have an invalid shape.`);
	return Object.fromEntries(Object.entries(t).map(([e, t]) => {
		if (!e || !Q(t)) throw Error(`Argon weapon set ${e || "<empty>"} has an invalid shape.`);
		return [e, {
			primary: om(t.primary, `Argon weapon set ${e} primary slot`),
			secondary: om(t.secondary, `Argon weapon set ${e} secondary slot`)
		}];
	}));
}
async function cm(e, t) {
	let n = sm(e), r = tp({
		activeSetId: am(e),
		mainHand: Of(e),
		mainSlots: ep(t),
		weaponSets: n
	}), i = !np(n, r);
	return i && await e.setFlag(rp, rm, r), await dp(), i ? "synchronized" : "unchanged";
}
function lm(e) {
	if (!vf(e)) throw Error("Paper Doll quick items require a WFRP actor document.");
	let t = new Map(Array.from(e.items, (e) => [e.uuid, e]));
	return $f(im(e)).map((n) => {
		let r = t.get(n);
		if (!r) throw Error(`Paper Doll quick slot item ${n} is not owned by ${e.uuid}.`);
		if (r.type === "weapon" || r.type === "armour") throw Error(`Paper Doll quick slot ${n} contains ${r.type} equipment.`);
		return r;
	});
}
function um(e) {
	if (!Q(e) || !("flags" in e)) return null;
	let t = e.flags;
	if (!Q(t) || !("fvtt-paper-doll-ui" in t)) return null;
	let n = t[Qp];
	if (!Q(n) || !(nm in n)) return null;
	let r = n[nm];
	if (!df(r)) throw Error("The updated Paper Doll slots have an invalid shape.");
	return r;
}
async function dm(e) {
	if (!vf(e)) throw Error("Paper Doll–Argon synchronization requires a WFRP actor document.");
	return yf(e) ? e.isOwner ? !Y("paperDoll") || !Y("argonCombatHud") || !Y("paperDollArgonBridge") ? "unavailable" : e.getFlag("fvtt-paper-doll-ui", nm) === void 0 ? (await dp(), "unchanged") : cm(e, im(e)) : (await dp(), "unavailable") : "unavailable";
}
// src/module/foundry/integrations/splatter/configure-splatter.ts
async function fm() {
	let e = Ju(Pu);
	return await ud(e), {
		automaticBloodColors: game?.settings.get(Pu, "useBloodsheet") === !0,
		bloodColorCount: Object.keys(game?.settings.get(Pu, Fu)).length,
		speciesPath: e.values.creatureType
	};
}
// src/module/foundry/integrations/bossbar/configuration.ts
function pm(e) {
	return game?.i18n.localize(`wfrp4e-compatibility-box.BossBar.${e}`) ?? e;
}
function mm(t) {
	console.error(`${e} | Boss Bar integration failed.`, t), ui?.notifications?.error(pm("Error"));
}
function hm() {
	return {
		currentHpPath: game?.settings.get(_s, "currentHpPath"),
		maxHpPath: game?.settings.get(_s, "maxHpPath"),
		woundsSystem: game?.settings.get(_s, "woundsSystem")
	};
}
async function gm() {
	return await ud(Ju(_s)), ui?.notifications?.info(pm("Configured")), hm();
}
// src/module/foundry/folders/queue.ts
var _m = /* @__PURE__ */ new WeakMap();
async function vm(e, t) {
	let n = (_m.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	_m.set(e, n);
	try {
		return await n;
	} finally {
		_m.get(e) === n && _m.delete(e);
	}
}
// src/module/wfrp/folders/merge.ts
async function ym(e, t, n, r) {
	let i = (e) => t.filter((t) => t.folder?.id === e.id), a = (e) => n.filter((t) => t.folder?.id === e.id), o = async (e, t) => {
		if (await e.update({ folder: t?.id ?? null }), (e.folder?.id ?? null) !== (t?.id ?? null)) throw Error(`Could not move WFRP folder content ${e.id}.`);
	}, s = async (e, n) => {
		for (let t of a(e)) await o(t, n);
		for (let t of i(e)) await o(t, n);
		if (!await e.delete({
			deleteSubfolders: !1,
			deleteContents: !1
		})) throw Error(`Could not delete empty duplicate WFRP folder ${e.name}.`);
		t.splice(t.indexOf(e), 1);
	}, c = (e) => r(e) || a(e).some(r) || i(e).some(c), l = async (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of i(e).sort((e, t) => e.id.localeCompare(t.id))) {
			let e = t.get(n.name);
			e ? await s(n, e) : t.set(n.name, n);
		}
		for (let t of a(e)) r(t) || await o(t, null);
		for (let t of i(e)) c(t) ? await l(t) : await o(t, null);
	}, u = e[0];
	if (u) {
		for (let t of e.slice(1)) await s(t, u);
		await l(u);
	}
}
// src/module/functions/wfrp/folders.ts
function bm(e, t) {
	return e.startsWith("wfrp4e-") && [...t].some((e) => /cubicle\s*7/i.test(e.name));
}
function xm(e, t, n) {
	let r = e["warhammer-lib"], i = e.core, a = [
		r?.source,
		e.source,
		t?.startsWith("Compendium.") ? t.split(".")[1] : void 0,
		i?.sourceId?.startsWith("Compendium.") ? i.sourceId.split(".")[1] : void 0
	];
	for (let [t, n] of Object.entries(e)) n && typeof n == "object" && "initialization-folder" in n && a.push(t);
	return a.find((e) => typeof e == "string" && n.has(e));
}
function Sm(e, t) {
	if (t < 1) throw Error("WFRP folders need at least one available level.");
	return e.length <= t ? [...e] : [...e.slice(0, t - 1), e.slice(t - 1).join("/")];
}
function Cm(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = (e) => {
		let t = [];
		for (; e;) {
			if (t.some((t) => t.id === e)) throw Error("Cycle in the WFRP folder hierarchy.");
			let n = i.get(e);
			if (!n) break;
			t.unshift(n), e = n.parent;
		}
		return t;
	}, o = (e) => a(e).some((e) => e.id === n), s = (t) => e.filter((e) => e.parent === t), c = (e) => {
		let r = t.filter((t) => t.parent === e.id), i = s(e.id);
		return (e.official || r.some((e) => e.official) || i.length > 0) && r.every((e) => e.official) && i.every((e) => e.id !== n && c(e));
	};
	for (let t of e) a(t.id);
	let l = e.filter((e) => !o(e.id) && c(e)), u = new Set(l.map((e) => e.id)), d = l.filter((e) => !a(e.parent).some((e) => u.has(e.id))), f = {
		folders: [],
		entries: []
	}, p = /* @__PURE__ */ new Set();
	for (let t of d) {
		let i = e.map((e) => ({
			folder: e,
			path: a(e.id)
		})).filter(({ path: e }) => e.some((e) => e.id === t.id)).map(({ folder: e, path: n }) => ({
			folder: e,
			path: n.slice(n.findIndex((e) => e.id === t.id))
		})).sort((e, t) => t.path.length - e.path.length);
		for (let { folder: e, path: t } of i) {
			p.add(e.id);
			let i = Sm(t.map((e) => e.name), r - 1).at(-1), a = t.length === 1 || r === 2 ? n : t[Math.min(t.length - 2, r - 3)].id;
			(e.parent !== a || e.name !== i) && f.folders.push({
				id: e.id,
				parent: a,
				name: i
			});
		}
	}
	for (let e of t) {
		if (!e.official || o(e.parent) || e.parent && p.has(e.parent)) continue;
		let t = a(e.parent).map((e) => e.name);
		f.entries.push({
			id: e.id,
			path: Sm(t.length ? t : e.fallbackPath ?? [e.fallback], r - 1)
		});
	}
	return f;
}
var wm = ["keepWfrpImportedContentTidy", "keepWfrpCompendiumsTidy"];
function Tm(t) {
	if (!game?.user) throw Error("Foundry user is unavailable during WFRP setting registration.");
	for (let n of wm) game.settings.register(e, n, {
		name: `${e}.Settings.WfrpFolders.${n}.Name`,
		hint: `${e}.Settings.WfrpFolders.${n}.Hint`,
		config: !1,
		default: !0,
		scope: "world",
		type: Boolean,
		onChange: t
	});
}
// src/module/wfrp/folders/migration.ts
var Em = "whence-they-hang";
async function Dm(t) {
	if (!t.ready || !t.user?.isGM) return;
	let n = t.settings.storage.get("world");
	if (!n) throw Error("World settings storage is unavailable during WFRP migration.");
	for (let r of wm) {
		if (n.getSetting(`wfrp4e-compatibility-box.${r}`)) continue;
		let i = n.getSetting(`${Em}.${r}`)?.value;
		typeof i == "boolean" && await t.settings.set(e, r, i);
	}
}
// src/module/functions/wfrp/folder-defaults.ts
function Om(e) {
	return e.replace(/^(?:WFRP(?:4e|5e)?|Warhammer Fantasy Roleplay)\s*[-–—:]\s*/i, "");
}
function km(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let [r, i] of e) {
		let e = (i, a) => {
			let o = Om(i.name), s = [...a, o];
			i.color != null && t.set(o, i.color.toString());
			for (let e of i.packs ?? []) n.set(`${r}.${e}`, s);
			for (let t of i.folders ?? []) e(t, s);
		};
		for (let t of i) e(t, []);
	}
	return {
		colors: t,
		packPaths: n
	};
}
// src/module/wfrp/folders/tidy.ts
var Am = "__wfrp_tidy_root__", jm = "Warhammer Fantasy Roleplay";
async function Mm(e, t) {
	await vm(e, () => Nm(e, t));
}
async function Nm(e, t) {
	if (!e.ready || !e.user?.isGM || e.system.id !== "wfrp4e") return;
	await Dm(e);
	let n = new Set([...e.modules.entries()].filter(([e, t]) => bm(e, t.authors ?? [])).map(([e]) => e));
	n.add("wfrp4e");
	let r = (e) => xm(e.flags ?? {}, e._stats?.compendiumSource, n), i = new Map([...e.modules.entries()].map(([e, t]) => [e, t.title ?? e])), a = km([["wfrp4e", e.system.packFolders ?? []], ...[...e.modules.entries()].filter(([e]) => n.has(e)).map(([e, t]) => [e, t.packFolders ?? []])]), o = async (n, o) => {
		let s = [...e.folders].filter((e) => e.type === n), c = new Set([...s, ...o].map((e) => e.folder?.id)), l = s.filter((e) => !e.folder && (e.name === jm || e.name === "WFRP")).sort((e, t) => Number(c.has(t.id)) - Number(c.has(e.id)) || e.id.localeCompare(t.id)), u = l[0];
		await ym(l, s, o, (e) => !!r(e)), u && u.name !== jm && await u.update({ name: jm });
		let d = Cm(s.map((e) => ({
			id: e.id,
			name: e.name,
			parent: e.folder?.id ?? null,
			official: !!r(e)
		})), o.map((e) => ({
			id: e.id,
			parent: e.folder?.id ?? null,
			official: !!r(e),
			fallback: Om(i.get(r(e)) ?? "Content"),
			fallbackPath: n === "Compendium" ? a.packPaths.get(e.id) : void 0
		})), u?.id ?? Am, t);
		if (!u && !d.folders.length && !d.entries.length) return;
		let f = async (e, t, r) => {
			let i = await CONFIG.Folder.documentClass.create({
				name: e,
				type: n,
				folder: t,
				sorting: "a",
				...r ? { color: r } : {}
			});
			if (!i) throw Error(`Could not create ${n} folder ${e}.`);
			return s.push(i), i;
		};
		u ??= await f(jm, null);
		for (let e of d.folders) await s.find((t) => t.id === e.id).update({
			name: e.name,
			folder: e.parent === Am ? u.id : e.parent
		});
		for (let e of d.entries) {
			let n = u, r = o.find((t) => t.id === e.id), i = /* @__PURE__ */ new Map(), c = [];
			for (let e = r.folder; e; e = e.folder) c.unshift(e);
			for (let [e, n] of c.entries()) {
				let r = Sm(c.slice(0, e + 1).map((e) => e.name), t - 1).at(-1);
				n.color != null && i.set(Om(r), n.color.toString());
			}
			for (let t of e.path) {
				let e = s.filter((e) => Om(e.name) === Om(t) && e.folder?.id === n.id).sort((e, t) => e.id.localeCompare(t.id)), r = Om(t);
				n = e[0] ?? await f(r, n.id, a.colors.get(r) ?? i.get(r));
			}
			await r.update({ folder: n.id });
		}
		let p = async (e) => {
			for (let t of s.filter((t) => t.folder?.id === e.id)) {
				let e = Om(t.name), n = a.colors.get(e), r = {};
				e !== t.name && (r.name = e), n && n.toLowerCase() !== t.color?.toString().toLowerCase() && (r.color = n), Object.keys(r).length && await t.update(r), await p(t);
			}
		};
		await p(u), await ym([u], s, o, (e) => !!r(e));
	};
	if (e.settings.get("wfrp4e-compatibility-box", "keepWfrpImportedContentTidy")) for (let [t, n] of e.collections.entries()) t !== "Folder" && n.documentClass.schema.has("folder") && await o(t, [...n]);
	e.settings.get("wfrp4e-compatibility-box", "keepWfrpCompendiumsTidy") && await o("Compendium", [...e.packs.entries()].map(([t, n]) => ({
		id: t,
		get folder() {
			return n.folder;
		},
		flags: { source: n.metadata?.packageName },
		update: async (t) => {
			let r = t.folder === null ? null : [...e.folders].find((e) => e.id === t.folder);
			await n.setFolder(r);
		}
	})));
}
async function Pm() {
	game && await Mm(game, CONST.FOLDER_MAX_DEPTH);
}
// src/module/functions/folders/empty.ts
function Fm(e, t) {
	let n = new Set(e.map((e) => e.id)), r = [];
	for (; n.size;) {
		let i = new Set(e.filter((e) => n.has(e.id)).map((e) => e.parent)), a = e.filter((e) => n.has(e.id) && !t.has(e.id) && !i.has(e.id));
		if (!a.length) break;
		for (let e of a) r.push(e), n.delete(e.id);
	}
	return r;
}
// src/module/foundry/folders/empty.ts
function Im() {
	if (!game?.ready || !game.user?.isGM) throw Error("Only a GM in a loaded world can purge folders.");
	return game;
}
async function Lm(e) {
	let t = Im();
	if (![
		"world",
		"compendiums",
		"both"
	].includes(e)) throw Error("Invalid folder scope.");
	let n = [], r = () => [...t.packs.entries()].map(([, e]) => e), i = 0;
	if (e !== "compendiums") for (let [e, r] of t.collections.entries()) e !== "Folder" && r.documentClass.schema.has("folder") && n.push({
		label: `World: ${e}`,
		folders: () => [...t.folders].filter((t) => t.type === e),
		occupied: () => new Set([...r].flatMap((e) => e.folder ? [e.folder.id] : [])),
		editable: () => !0
	});
	if (e !== "world") {
		n.push({
			label: "Compendium sidebar",
			folders: () => [...t.folders].filter((e) => e.type === "Compendium"),
			occupied: () => new Set(r().flatMap((e) => e.folder ? [e.folder.id] : [])),
			editable: () => !0
		});
		for (let e of r()) e.locked ? i++ : (await e.getIndex({ fields: ["folder"] }), n.push({
			label: `Compendium: ${e.title}`,
			folders: () => [...e.folders],
			occupied: () => new Set([...e.index].flatMap((e) => e.folder ? [e.folder] : [])),
			editable: () => !e.locked && r().includes(e)
		}));
	}
	return {
		skippedPacks: i,
		candidates: n.flatMap((e) => Fm(e.folders().map((e) => ({
			id: e.id,
			name: e.name,
			parent: e.folder?.id ?? null
		})), e.occupied()).map((t) => ({
			group: e,
			id: t.id,
			name: t.name
		})))
	};
}
async function Rm(e) {
	let t = Im(), n = {
		deleted: 0,
		skipped: 0
	};
	return await vm(t, async () => {
		for (let t of e.candidates) {
			Im();
			let { group: e, id: r } = t, i = e.folders(), a = i.find((e) => e.id === r);
			if (!a || !e.editable() || e.occupied().has(r) || i.some((e) => e.folder?.id === r)) n.skipped++;
			else {
				if (!await a.delete({
					deleteSubfolders: !1,
					deleteContents: !1
				}) || e.folders().some((e) => e.id === r)) throw Error(`Could not remove empty folder "${a.name}". ${n.deleted} folders removed before stopping.`);
				n.deleted++;
			}
		}
	}), n;
}
// src/module/foundry/folders/purge-dialog.ts
var zm = "Purge Empty Folders";
function Bm(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
async function Vm() {
	if (!game?.ready || !game.user?.isGM) ui?.notifications?.warn("Only a GM in a loaded world can purge empty folders.");
	else try {
		let e = await foundry.applications.api.DialogV2.wait({
			window: { title: zm },
			content: "<p>Search for empty folders in world directories, compendiums, or both. Compendium cleanup includes the sidebar and folders inside unlocked packs. Locked packs are skipped.</p><p>All empty folders in the selected scope qualify, including non-WFRP folders. You will review the list before deletion.</p>",
			buttons: [
				{
					action: "world",
					label: "World folders"
				},
				{
					action: "compendiums",
					label: "Compendium folders"
				},
				{
					action: "both",
					label: "Both"
				},
				{
					action: "cancel",
					label: "Cancel",
					default: !0
				}
			],
			rejectClose: !1
		});
		if (e !== "world" && e !== "compendiums" && e !== "both") return;
		let t = await Lm(e), n = t.skippedPacks ? ` Skipped ${t.skippedPacks} locked packs.` : "";
		if (!t.candidates.length) {
			ui?.notifications?.info(`No empty folders found.${n}`);
			return;
		}
		let r = t.candidates.map(({ group: e, name: t }) => `<li>${Bm(e.label)}: ${Bm(t)}</li>`).join("");
		if (await foundry.applications.api.DialogV2.wait({
			window: { title: zm },
			position: { width: 600 },
			content: `<p>Remove ${t.candidates.length} empty folders, including parents left empty after their children are removed?${n}</p><p>Folders are rechecked before deletion. Documents and compendium packs are never deleted.</p><details><summary>Review folders</summary><ul>${r}</ul></details>`,
			buttons: [{
				action: "purge",
				label: "Purge Empty Folders"
			}, {
				action: "cancel",
				label: "Cancel",
				default: !0
			}],
			rejectClose: !1
		}) !== "purge") return;
		let i = await Rm(t);
		ui?.notifications?.info(`Removed ${i.deleted} empty folders. Skipped ${i.skipped} folders that changed.${n}`);
	} catch (e) {
		ms(`${zm} stopped. Some folders may already have been removed. See the console for details.`, e);
	}
}
// src/module/foundry/diagnostics/startup-report.ts
var Hm = {
	rollModes: ["Roll-mode configuration", "wfrp4e"],
	migrationReturns: ["Actor/Item migration returns", "wfrp4e"],
	effectSchema: ["Active Effect changes schema", "wfrp4e"],
	orphanedChat: ["Orphaned chat-card fallback", "wfrp4e"],
	journalCompendiumLinks: ["Journal compendium links", "wfrp4e"],
	mapPinCompendiumLinks: ["Map pin compendium links", "wfrp4e"],
	rollTableCompendiumLookup: ["Compendium lookup for chat table rolls", "wfrp4e"],
	actorlessRuler: ["Actorless-token ruler guard", "wfrp4e"],
	dualWielder: ["Dual Wielder turn-start cleanup", "wfrp4e"],
	scenePacker: ["MAD prefab exclusions", "scene-packer"],
	forgeOwner: ["Forge world-owner detection", "fa-nexus"],
	simpleQuestBox: ["Boxed Text editor preservation", "simple-quest"],
	simpleQuestContent: ["Empty-page template insertion", "simple-quest"],
	argonLegacy: ["Argon legacy module check", "enhancedcombathud"],
	imageContext: ["Token HUD condition image-menu exclusion", "image-context"]
}, Um = /* @__PURE__ */ new Map(), Wm = [];
function Gm() {
	Um.clear(), Wm.length = 0;
}
function $(e, t, n) {
	Um.set(e, {
		status: t,
		detail: n
	});
}
function Km(t, n, r, i) {
	try {
		n() ? $(t, "applied", r) : Um.get(t)?.status !== "applied" && $(t, i.status, i.detail);
	} catch (n) {
		$(t, "failed", n instanceof Error ? n.message : String(n)), console.error(`${e} | ${Hm[t][0]} could not initialize.`, n);
	}
}
function qm(t, n) {
	Wm.push(n.catch((n) => {
		$(t, "failed", n instanceof Error ? n.message : String(n)), console.error(`${e} | ${Hm[t][0]} startup task failed.`, n);
	}));
}
function Jm() {
	return {
		foundryVersion: game?.version ?? "unknown",
		systemId: game?.system.id ?? "unknown",
		systemVersion: game?.system.version ?? "unknown",
		fixes: Object.entries(Hm).map(([e, [t, n]]) => ({
			id: e,
			label: t,
			packageId: n,
			version: (n === game?.system.id ? game.system.version : game?.modules.get(n)?.version) ?? "not installed",
			...Um.get(e) ?? {
				status: "pending",
				detail: "Installation has not reported a result yet."
			}
		}))
	};
}
async function Ym() {
	await Promise.allSettled(Wm);
	for (let e of Object.keys(Hm)) Um.has(e) || $(e, "unavailable", "The startup registration did not report a result.");
	let t = Jm();
	console.groupCollapsed(`${e} | Startup fixes | Foundry ${t.foundryVersion}, ${t.systemId} ${t.systemVersion}`), console.table(t.fixes.map(({ label: e, version: t, status: n, detail: r }) => ({
		fix: e,
		version: t,
		status: n,
		detail: r
	}))), console.groupEnd();
	let n = t.fixes.filter((e) => [
		"unsupported",
		"unavailable",
		"failed"
	].includes(e.status));
	n.length && game?.user?.isGM && ui?.notifications?.warn(`Compatibility Box: ${n.length} startup fix${n.length === 1 ? " needs" : "es need"} attention. Open Game Settings → Compatibility Box → Startup Fix Report for details.`);
}
// src/module/foundry/diagnostics/register-diagnostics.ts
var Xm = {
	applied: "Applied",
	"not-needed": "Not needed",
	inactive: "Inactive",
	unsupported: "Unsupported version",
	unavailable: "Unavailable API",
	failed: "Failed",
	pending: "Pending"
};
async function Zm() {
	if (!game?.ready || !game.user?.isGM) {
		ui?.notifications?.warn("Only a GM in a loaded world can open the startup fix report.");
		return;
	}
	let e = Jm(), t = foundry.utils.escapeHTML, n = e.fixes.map((e) => `<tr><td>${t(e.label)}<br><small>${t(e.packageId)} ${t(e.version)}</small></td><td>${Xm[e.status]}</td><td>${t(e.detail)}</td></tr>`).join("");
	await foundry.applications.api.DialogV2.wait({
		window: { title: "Compatibility Box — Startup Fix Report" },
		position: { width: 850 },
		content: `<p>Foundry ${t(e.foundryVersion)} · ${t(e.systemId)} ${t(e.systemVersion)}</p><p>Applied means the patch or guard was installed on this client. It does not mean an affected document was found or repaired. This report covers automatic bug fixes, including Argon's legacy check; optional feature switches and preset choices are separate.</p><div class="scrollable" style="max-height:55vh"><table><thead><tr><th>Fix / package</th><th>Status</th><th>Reason</th></tr></thead><tbody>${n}</tbody></table></div>`,
		buttons: [{
			action: "close",
			label: "Close",
			default: !0
		}],
		rejectClose: !1
	});
}
function Qm() {
	Gm(), Hooks.once("setup", () => {
		Cs("world", "startupFixReport", {
			name: "Startup compatibility fixes",
			label: "Startup Fix Report",
			hint: "Review applied fixes, upstream corrections, unsupported versions, and missing APIs on this client.",
			icon: "fa-solid fa-clipboard-check",
			restricted: !0,
			type: class extends foundry.applications.api.ApplicationV2 {
				async render() {
					return await Zm(), this;
				}
			}
		});
	}), Hooks.once("ready", Ym);
}
// src/module/foundry/api/create-module-api.ts
function $m() {
	return {
		getStartupReport: Jm,
		reviewCalendarMigration: Kl,
		showStartupReport: Zm,
		importCalendarContent: bl,
		reviewCalendarContent: Jl,
		settingsPresets: Dd,
		settingsPresetCoordinator: Rd,
		configureBossBar: gm,
		configureSplatter: fm,
		purgeEmptyFolders: Vm,
		getOptionalFeatures: Xf,
		syncAllPaperDollActors: Yf,
		syncPaperDollArgonActor: dm,
		syncPaperDollActor: qf,
		tidyWfrpContent: Pm
	};
}
// src/module/foundry/api/register-module-api.ts
function eh() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let n = t;
	n.api = $m();
}
// src/module/functions/integrations/bossbar/selection.ts
function th(e) {
	let t = e.filter((e) => e.enemy), n = (e, t) => e.traits.some((e) => e.trim().toLowerCase() === t), r = t.filter((e) => n(e, "boss"));
	if (r.length) return r;
	let i = t.filter((e) => e.maxWounds >= 30 && n(e, "grim") && (n(e, "leader") || n(e, "champion"))).sort((e, t) => t.maxWounds - e.maxWounds || t.weaponSkill - e.weaponSkill || t.strength - e.strength), a = i[0];
	if (!a) return [];
	let o = i.filter((e) => e.maxWounds === a.maxWounds && e.weaponSkill === a.weaponSkill && e.strength === a.strength);
	return o.length <= 2 ? o : [];
}
// src/module/functions/integrations/bossbar/health.ts
var nh = {
	currentHpPath: "status.wounds.value",
	maxHpPath: "status.wounds.max",
	woundsSystem: !1
};
function rh(e) {
	return Object.entries(nh).every(([t, n]) => e[t] === n);
}
function ih(e, t) {
	return !Number.isFinite(e) || !Number.isFinite(t) || t <= 0 ? 0 : Math.min(100, Math.max(0, 100 * e / t));
}
function ah(e) {
	let t = Number.isFinite(e.maxCriticals) ? Math.max(0, Math.floor(e.maxCriticals)) : 0;
	return {
		max: t,
		remaining: Math.max(0, t - Math.max(0, e.criticals))
	};
}
function oh(e) {
	return (typeof e == "number" || typeof e == "string" && e.trim() !== "") && Number.isFinite(Number(e));
}
// src/module/foundry/integrations/bossbar/runtime.ts
function sh() {
	return ui && Reflect.get(ui, "bossBar");
}
function ch(e) {
	return Array.from(e.combatants).flatMap(({ actor: e, token: t }) => e ? [{
		uuid: e.uuid,
		enemy: t?.disposition === -1 && !e.hasPlayerOwner,
		traits: Array.from(e.items).filter((e) => e.type === "trait").map((e) => e.name),
		maxWounds: e.system.status?.wounds?.max ?? 0,
		weaponSkill: e.system.characteristics?.ws?.value ?? 0,
		strength: e.system.characteristics?.s?.value ?? 0
	}] : []);
}
function lh(e) {
	return {
		wounds: e.system.status?.wounds?.value ?? 0,
		maxWounds: e.system.status?.wounds?.max ?? 0,
		maxCriticals: e.system.status?.criticalWounds?.max ?? 0,
		criticals: Array.from(e.items).filter((e) => e.type === "critical" && oh(e.system?.wounds?.value)).length
	};
}
// src/module/foundry/integrations/bossbar/combat.ts
var uh = /* @__PURE__ */ new WeakSet();
async function dh(e) {
	if (!game?.user?.isGM || game.system.id !== "wfrp4e" || !W("bossbar") || !game.settings.get("wfrp4e-compatibility-box", vs.automatic) || !e.scene || uh.has(e)) return;
	let t = th(ch(e)), n = e.scene.getFlag("bossbar", "actors") ?? [], r = new Set(n.map((e) => e.uuid)), i = game.settings.get(_s, "barStyles"), a = t.filter((e) => !r.has(e.uuid) && (r.add(e.uuid), !0)).map((e) => ({
		uuid: e.uuid,
		style: i[0]?.id ?? "default",
		hideName: !1
	}));
	if (a.length) {
		uh.add(e);
		try {
			await e.scene.setFlag(_s, "actors", [...n, ...a]);
		} finally {
			uh.delete(e);
		}
	}
}
// src/module/foundry/integrations/bossbar/critical-segments.ts
var fh = "wfrp-bossbar-segments", ph = "http://www.w3.org/2000/svg", mh = [
	"background",
	"bar",
	"foreground"
], hh = [
	"bg",
	"bar",
	"fg"
];
function gh(e, t) {
	let n = mh.map((t) => e.querySelector(`:scope > .bar-${t}`)), r = n.map((e) => e?.querySelector(":scope > img")), i = r.every((e, t) => e?.getAttribute("src")?.split(/[?#]/)[0]?.endsWith(`/bossbar/resources/matching-images/segmented/${hh[t]}.png`)), a = t !== void 0 && i ? String(t) : void 0;
	if (e.dataset.wfrpBossbarSegments === a) return;
	e.querySelectorAll(`.${fh}`).forEach((e) => e.remove()), e.classList.toggle("wfrp-bossbar-segmented", a !== void 0);
	let o = e.closest(".bar-list-item");
	if (o?.classList.toggle("wfrp-bossbar-segmented-row", a !== void 0), a === void 0) o?.style.removeProperty("--wfrp-bossbar-segment-count"), delete e.dataset.wfrpBossbarSegments;
	else {
		o?.style.setProperty("--wfrp-bossbar-segment-count", a), e.dataset.wfrpBossbarSegments = a;
		for (let [t, i] of n.entries()) {
			let n = r[t];
			if (!i || !n) continue;
			let o = e.ownerDocument.createElement("div");
			o.className = fh, o.setAttribute("aria-hidden", "true"), o.style.gridTemplateColumns = a === "0" ? "none" : `repeat(${a}, minmax(0, 1fr))`;
			for (let t = 0; t < Number(a); t++) o.append(_h(e.ownerDocument, n.src));
			i.append(o);
		}
	}
}
function _h(e, t) {
	let n = e.createElementNS(ph, "svg");
	n.setAttribute("viewBox", "829 0 787 361"), n.setAttribute("preserveAspectRatio", "xMidYMid meet");
	let r = e.createElementNS(ph, "image");
	return r.setAttribute("href", t), r.setAttribute("width", "7967"), r.setAttribute("height", "361"), n.append(r), n;
}
// src/module/foundry/integrations/bossbar/fitted-width.ts
var vh = "wfrp-bossbar-fitted", yh = "--wfrp-bossbar-reference-width", bh = "--wfrp-bossbar-fitted-width", xh = 10, Sh = /* @__PURE__ */ new WeakSet();
function Ch(e) {
	let t = e.element;
	Sh.has(e) || (Sh.add(e), e.addEventListener("position", () => Ch(e)));
	let n = Array.from(t.querySelectorAll(".bar-list-item")), r = n.map((e) => e.style.getPropertyValue("--wfrp-bossbar-segment-count")), { width: i } = e.position, a = n[0];
	if (!a || r.some((e) => e === "") || typeof i != "number") {
		t.classList.remove(vh), t.style.removeProperty(yh), t.style.removeProperty(bh);
		return;
	}
	let { paddingLeft: o, paddingRight: s } = getComputedStyle(a), c = a.clientWidth - (parseFloat(o) || 0) - (parseFloat(s) || 0), l = t.offsetWidth - c, u = Math.max(0, i - l), d = Math.max(1, ...r.map(Number)), f = l + u * Math.min(1, d / xh);
	t.style.setProperty(yh, `${u}px`), t.style.setProperty(bh, `${f}px`), t.classList.add(vh);
}
// src/module/foundry/integrations/bossbar/wounds-bar.ts
function wh(e, t) {
	let n = e.createElement("div");
	n.className = `boss-bar-container ${t.type === 1 ? "matching-images" : "classic"} wfrp-bossbar-wounds`, n.style.setProperty("--bar-height", `${Math.max(4, t.barHeight * .3)}px`), n.style.setProperty("--bar-temp-color", t.tempBarColor), n.style.setProperty("--bar-temp-alpha", String(t.tempBarAlpha));
	for (let [r, i] of [
		["background", t.background],
		["bar", t.bar],
		["foreground", t.foreground]
	]) {
		let a = e.createElement("div");
		if (a.className = `bar-component bar-${r}`, t.type === 1) {
			if (i) {
				let t = e.createElement("img");
				t.src = i, t.alt = "", a.append(t);
			}
		} else {
			let t = r === "bar" ? e.createElement("div") : a;
			t !== a && (t.className = "inner", a.append(t)), t.style.backgroundImage = i ? `url(${JSON.stringify(i)})` : "none";
		}
		n.append(a);
	}
	return n;
}
function Th(e, t) {
	return e.find((e) => e.id === t) ?? e[0];
}
// src/module/foundry/integrations/bossbar/display.ts
var Eh = "wfrp4e-compatibility-box-bossbar";
function Dh(t = sh()) {
	if (!t?.element || t.id !== "boss-bar") return;
	let n = t.element;
	n.classList.toggle("wfrp4e-compatibility-box-bossbar-frameless", game?.settings.get(e, vs.frameless) === !0);
	let r = mu() && game?.settings.get("wfrp4e-compatibility-box", vs.stacked) === !0 && rh(hm());
	if (!r && !n.classList.contains(Eh)) {
		Ch(t);
		return;
	}
	let i = game?.settings.get(_s, "barStyles"), a = game?.settings.get(e, vs.woundsStyle), o = Th(i, a);
	n.classList.toggle(Eh, r && !!o);
	for (let e of n.querySelectorAll(".bar-list-item")) {
		let n = t.bars.find((t) => t.actor.uuid === e.dataset.uuid)?.actor;
		if (!n) continue;
		let i = e.querySelector(".boss-bar-container:not(.wfrp-bossbar-wounds)");
		if (!i) continue;
		if (!r || !o) {
			gh(i), e.querySelectorAll("[data-wfrp-bossbar-extra]").forEach((e) => e.remove()), i.dataset.wfrpBossbarPrimary && (i.style.removeProperty("--bar-percent"), i.removeAttribute("role"), i.removeAttribute("aria-label"), i.removeAttribute("aria-valuenow"), i.removeAttribute("aria-valuemax"), i.removeAttribute("aria-valuemin"), delete i.dataset.wfrpBossbarPrimary);
			continue;
		}
		let a = lh(n), s = ah(a);
		gh(i, s.max), i.dataset.wfrpBossbarPrimary = "true", i.style.setProperty("--bar-percent", `${ih(s.remaining, s.max)}%`), Oh(i, pm("CriticalCapacity"), s.remaining, s.max);
		let c = e.querySelector(".wfrp-bossbar-wounds");
		c?.dataset.style !== o.id && (e.querySelectorAll("[data-wfrp-bossbar-extra]").forEach((e) => e.remove()), c = wh(e.ownerDocument, o), c.dataset.wfrpBossbarExtra = "", c.dataset.style = o.id, i.before(c)), c && (c.style.setProperty("--bar-percent", `${ih(a.wounds, a.maxWounds)}%`), c.classList.toggle("wfrp-bossbar-threat", a.wounds <= 0), Oh(c, pm("Wounds"), Math.max(0, a.wounds), a.maxWounds));
	}
	Ch(t);
}
function Oh(e, t, n, r) {
	e.setAttribute("role", "progressbar"), e.setAttribute("aria-label", t), e.setAttribute("aria-valuemin", "0"), e.setAttribute("aria-valuemax", String(Math.max(0, r))), e.setAttribute("aria-valuenow", String(Math.min(n, Math.max(0, r))));
}
var kh = !1;
function Ah() {
	kh || (kh = !0, queueMicrotask(() => {
		kh = !1;
		let e = sh();
		if (e?.element?.isConnected) try {
			(game?.settings.get("wfrp4e-compatibility-box", vs.stacked) === !0 || e.element.classList.contains(Eh)) && e.updateBars(), Dh(e);
		} catch (e) {
			mm(e);
		}
	}));
}
// src/module/foundry/integrations/bossbar/settings.ts
function jh() {
	if (!game) return;
	let t = {
		automatic: fu("bossBarAutomatic") !== !1,
		frameless: !0,
		stacked: fu("bossBarStacked") !== !1
	}, n = pu();
	for (let r of ys) game.settings.register(e, vs[r], {
		name: `${e}.BossBar.Settings.${r}.Name`,
		hint: `${e}.BossBar.Settings.${r}.Hint`,
		config: !1,
		default: !n && t[r],
		scope: "world",
		type: Boolean
	});
	game.settings.register(e, vs.woundsStyle, {
		name: `${e}.BossBar.Settings.woundsStyle.Name`,
		hint: `${e}.BossBar.Settings.woundsStyle.Hint`,
		config: !1,
		default: "default-grass",
		scope: "world",
		type: String,
		choices: () => Object.fromEntries((game?.settings.get(_s, "barStyles")).map((e) => [e.id, e.name]))
	});
}
function Mh(e) {
	if (!game?.user?.isGM || !Y("bossBar")) return;
	let t = e.querySelector(`[name="${_s}.currentHpPath"]`)?.closest(".form-group");
	if (!t || e.querySelector("[data-wfrp-bossbar-setup]")) return;
	let n = e.ownerDocument.createElement("div");
	n.className = "form-group", n.dataset.wfrpBossbarSetup = "";
	let r = e.ownerDocument.createElement("button");
	r.type = "button", r.textContent = pm("Configure"), r.addEventListener("click", async () => {
		r.disabled = !0;
		try {
			let t = await gm();
			for (let [n, r] of Object.entries(t)) {
				let t = e.querySelector(`[name="bossbar.${n}"]`);
				t && (typeof r == "boolean" ? t.checked = r : t.value = r);
			}
		} catch (e) {
			mm(e);
		} finally {
			r.disabled = !1;
		}
	}), n.append(r), t.insertAdjacentElement("beforebegin", n);
}
// src/module/foundry/integrations/bossbar/register-integration.ts
function Nh() {
	if (game?.system.id === "wfrp4e" && W("bossbar")) {
		jh(), Hooks.on("combatStart", (e) => void dh(e).catch(mm)), Hooks.on("renderBossBar", (e) => Dh(e)), Hooks.on("renderSettingsConfig", (e, t) => {
			t instanceof HTMLElement && Mh(t);
		});
		for (let e of [
			"updateActor",
			"createItem",
			"updateItem",
			"deleteItem",
			"createActiveEffect",
			"updateActiveEffect",
			"deleteActiveEffect"
		]) Hooks.on(e, Ah);
		Hooks.on("updateSetting", (e) => {
			let t = e.key;
			[
				"bossbar.currentHpPath",
				"bossbar.maxHpPath",
				"bossbar.woundsSystem"
			].includes(t) && game?.settings.get("wfrp4e-compatibility-box", vs.stacked) === !0 && sh()?.render(!0).catch(mm), (t.startsWith("bossbar.") || t.startsWith("wfrp4e-compatibility-box.bossBar") || t === "wfrp4e.uiaCrits") && Ah();
		});
	}
}
// src/module/functions/integrations/enhancedcombathud/argon-logic.ts
var Ph = /* @__PURE__ */ new Set([
	"weapon",
	"bite",
	"horn",
	"horns"
]);
function Fh(e) {
	if (e.type !== "skill" || typeof e.advances != "number" || typeof e.advanced != "string" || typeof e.grouped != "string") throw Error(`Argon skill snapshot ${e.id} is missing its classification fields.`);
}
function Ih(e) {
	if (e.type !== "spell" || typeof e.lore != "string" || typeof e.memorized != "boolean") throw Error(`Argon spell snapshot ${e.id} is missing its visibility fields.`);
}
function Lh(e) {
	if (e.type !== "trait" || typeof e.disabled != "boolean" || typeof e.rollable != "boolean" || typeof e.traitBaseName != "string") throw Error(`Argon trait snapshot ${e.id} is missing its action fields.`);
}
function Rh(e) {
	return e.trim().toLowerCase();
}
function zh(e) {
	return e.replace(/\s*\([^)]*\)\s*$/, "").trim();
}
function Bh(e) {
	return e.type === "trait" && (Lh(e), e.rollable && !e.disabled && Ph.has(e.traitBaseName.toLowerCase()));
}
function Vh(e) {
	return e.type === "weapon" || Bh(e);
}
function Hh(e) {
	return e.type === "weapon";
}
function Uh(e) {
	return Fh(e), e.advanced === "adv" || e.grouped === "isSpec";
}
function Wh(e) {
	return Fh(e), e.advances > 0;
}
function Gh(e, t) {
	return e.forEach(Fh), t === "basic" ? e.filter((e) => !Uh(e)).map((e) => e.id) : t === "advanced" ? e.filter(Uh).map((e) => e.id) : t === "trained" ? e.filter(Wh).map((e) => e.id) : e.map((e) => e.id);
}
function Kh(e, t) {
	return e.forEach(Ih), (t === "memorized" ? e.filter((e) => e.lore === "petty" || e.memorized) : e).map((e) => e.id);
}
function qh(e) {
	return e.filter((e) => e.type === "weapon" || Bh(e)).map((e) => e.id);
}
function Jh(e) {
	return e.filter((e) => e.type === "trait" && (Lh(e), e.rollable && !e.disabled)).map((e) => e.id);
}
function Yh(e, t) {
	return e.forEach(Fh), t.flatMap((t) => {
		let n = Rh(t.name), r = e.find((e) => Rh(e.name) === n);
		return !r || t.trained && !Wh(r) ? [] : [r.id];
	});
}
function Xh(e) {
	return e.split(/[\n,;]+/).map((e) => e.trim()).filter(Boolean);
}
function Zh(e, t) {
	let n = t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
	return RegExp(`^${n}$`, "i").test(e);
}
function Qh(e, t) {
	return t.length ? e.filter((e) => ![
		"skill",
		"weapon",
		"trait",
		"spell",
		"prayer"
	].includes(e.type) && (e.quantity === null || e.quantity > 0) && t.some((t) => Zh(e.name, t))).map((e) => e.id) : [];
}
function $h(e) {
	let t = [];
	return (e.type === "weapon" || Bh(e)) && t.push({
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Damage",
		value: e.damage
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Range",
		value: e.range ?? e.reach
	}), e.type === "skill" && t.push({
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Total",
		value: e.total
	}), e.type === "spell" && t.push({
		label: "wfrp4e-compatibility-box.Argon.Tooltip.CastingNumber",
		value: e.castingNumber
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Range",
		value: e.range
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Target",
		value: e.target
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Duration",
		value: e.duration
	}), e.type === "prayer" && t.push({
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Range",
		value: e.range
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Target",
		value: e.target
	}, {
		label: "wfrp4e-compatibility-box.Argon.Tooltip.Duration",
		value: e.duration
	}), t.filter((e) => e.value !== void 0 && e.value !== "");
}
function eg(e, t) {
	let n = e.find((e) => e.id === t);
	if (!n) throw Error(`Argon weapon set ${t} does not exist.`);
	let r = new Map(n.items.map((e) => [e.id, e])), i = new Map(e.filter((e) => e.id !== t).flatMap((e) => e.items).filter((e) => !r.has(e.id)).map((e) => [e.id, e]));
	return [...Array.from(r.values(), (e) => e.equipped ? [] : [{
		_id: e.id,
		"system.equipped.value": !0
	}]).flat(), ...Array.from(i.values(), (e) => e.equipped ? [{
		_id: e.id,
		"system.equipped.value": !1
	}] : []).flat()];
}
// src/module/foundry/settings/register-module-settings.ts
var tg = "argonCombatItemPatterns", ng = "*Draught*, *Potion*";
function rg(t, n) {
	let r = hs[n];
	r.settingKey && gs(n) && t.register(e, r.settingKey, {
		config: !1,
		default: !0,
		hint: `${e}.Settings.Features.${n}.Hint`,
		name: `${e}.Settings.Features.${n}.Name`,
		requiresReload: !0,
		scope: "world",
		type: Boolean
	});
}
function ig(t) {
	gs("argonCombatHud") && t.register(e, tg, {
		config: !1,
		default: ng,
		hint: `${e}.Settings.ArgonCombatItemPatterns.Hint`,
		name: `${e}.Settings.ArgonCombatItemPatterns.Name`,
		onChange: dp,
		scope: "world",
		type: String
	});
}
function ag() {
	if (!game) throw Error(`${e} | Foundry game is unavailable during settings registration.`);
	rg(game.settings, "argonCombatHud"), rg(game.settings, "healthEstimate"), rg(game.settings, "paperDoll"), rg(game.settings, "paperDollArgonBridge"), rg(game.settings, "simpleCalendar"), rg(game.settings, "simpleTimekeeping"), ig(game.settings);
}
// src/module/foundry/integrations/enhancedcombathud/actor-flags.ts
var og = [
	"skillVisibility",
	"spellVisibility",
	"switchEquip"
];
function sg(e, t) {
	return e.flags?.[ap]?.[t];
}
function cg(e, t) {
	return e.getFlag("wfrp4e-compatibility-box", t) ?? sg(e, t);
}
async function lg(t) {
	let n = {};
	for (let r of og) {
		if (t.getFlag("wfrp4e-compatibility-box", r) !== void 0) continue;
		let i = sg(t, r);
		i !== void 0 && (n[`flags.${e}.${r}`] = i);
	}
	Object.keys(n).length && await t.update(n);
}
// src/module/foundry/integrations/enhancedcombathud/argon-helpers.ts
function ug(t, n) {
	if (typeof t != "object" || !t) throw Error(`${e} | ${n} must be an object.`);
	return t;
}
function dg(t, n) {
	if (typeof t != "string" || !t.trim()) throw Error(`${e} | ${n} must be a non-empty string.`);
	return t;
}
function fg(t, n) {
	if (typeof t != "boolean") throw Error(`${e} | ${n} must be a boolean.`);
	return t;
}
function pg(t, n) {
	if (!Number.isNumeric(t)) throw Error(`${e} | ${n} must be numeric.`);
	return Number(t);
}
function mg(e) {
	return e == null || e === "" ? null : pg(e, "item quantity");
}
function hg(t, n, r, i) {
	let a = cg(t, n);
	if (a === void 0) return i;
	if (!r.includes(a)) throw Error(`${e} | Argon actor flag ${ip}.${n} has invalid value ${String(a)}.`);
	return a;
}
function gg(e, t, n) {
	(n === "weapon" || n === "trait") && (e.damage = t.DamageString, e.range = fg(t.isRanged, `${n} ${e.name} ranged state`) ? t.Range : void 0, e.reach = t.Reach), n === "skill" && (e.total = t.total?.value), n === "spell" && (e.castingNumber = t.cn?.value), (n === "spell" || n === "prayer") && (e.duration = t.Duration, e.range = t.Range, e.target = t.Target);
}
function _g(e, t = !1) {
	let n = ug(e, "Argon item"), r = dg(n.type, "Argon item type"), i = dg(n.name, `${r} item name`), a = {
		id: dg(n.id, `${r} ${i} id`),
		name: i,
		quantity: mg(n.quantity?.value ?? n.system?.quantity?.value),
		type: r
	};
	return r === "skill" && (a.advanced = dg(n.advanced?.value, `${i} advanced classification`), a.grouped = dg(n.grouped?.value, `${i} grouped classification`), a.advances = pg(n.advances?.value ?? n.system?.advances?.value, `${i} advances`)), r === "spell" && (a.lore = dg(n.lore?.value, `${i} lore`), a.memorized = fg(n.memorized?.value, `${i} memorized state`)), r === "trait" && (a.disabled = fg(n.system?.disabled, `${i} disabled state`), a.rollable = fg(n.rollable?.value, `${i} rollable state`), a.traitBaseName = zh(i)), t && gg(a, n, r), a;
}
function vg(e) {
	return [...e].map((e) => _g(e));
}
function yg(t, n) {
	let r = new Map([...t].map((e) => [e.id, e]));
	return n.map((t) => {
		let n = r.get(t);
		if (!n) throw Error(`${e} | Selected Argon item ${t} is no longer available.`);
		return n;
	});
}
function bg(e) {
	return $h(_g(e, !0));
}
function xg(e) {
	let t = hg(e, "skillVisibility", [
		"all",
		"basic",
		"advanced",
		"trained"
	], "all"), n = [...e.itemTypes.skill];
	return yg(n, Gh(vg(n), t));
}
function Sg(e) {
	let t = hg(e, "spellVisibility", ["all", "memorized"], "all"), n = [...e.itemTypes.spell];
	return yg(n, Kh(vg(n), t));
}
function Cg(e) {
	let t = [...e.itemTypes.weapon, ...e.itemTypes.trait];
	return yg(t, qh(vg(t)));
}
function wg(e) {
	let t = [...e.itemTypes.trait];
	return yg(t, Jh(vg(t)));
}
function Tg(e) {
	let t = lp.map((e) => ({
		...e,
		type: "characteristic"
	})), n = up.map((e) => ({
		name: Eg(e),
		trained: !!e.trained
	})), r = [...e.itemTypes.skill], i = yg(r, Yh(vg(r), n));
	return [...t, ...i.map((e) => ({
		item: e,
		type: "skill"
	}))];
}
function Eg({ nameKey: e, fallback: t, specKey: n, specFallback: r }) {
	let i = jg(`NAME.${e}`, t);
	return n ? `${i} (${jg(n, r)})` : i;
}
function Dg(e) {
	let t = game.settings.get("wfrp4e-compatibility-box", "argonCombatItemPatterns") ?? "*Draught*, *Potion*", n = Xh(String(t)), r = [...e.items];
	return yg(r, Qh(vg(r), n));
}
function Og(e) {
	return Number(e?.quantity?.value ?? e?.system?.quantity?.value);
}
function kg(e) {
	return Vh(_g(e));
}
function Ag(e) {
	return Hh(_g(e));
}
function jg(e, t) {
	let n = game.i18n.localize(e);
	return n === e ? t : n;
}
// src/module/foundry/integrations/enhancedcombathud/buttons.ts
function Mg(e) {
	let t = e.ARGON;
	class n extends t.MAIN.BUTTONS.ItemButton {
		get hasTooltip() {
			return !!this.item;
		}
		get quantity() {
			return this.item?.type === "weapon" ? this.item.weaponGroup.value === "throwing" ? this.item.quantity.value : this.item.ammo?.quantity.value ?? null : null;
		}
		async _onLeftClick(e) {
			ui.ARGON.interceptNextDialog(e.currentTarget);
			let t = this.item.type === "spell" ? await this.actor.sheet.castOrChannelPrompt(this.item) : await this.actor.setupItem(this.item.id);
			t && await t.roll();
		}
		async _onRightClick() {
			this.item.sheet.render(!0);
		}
		async getTooltipData() {
			let e = await foundry.applications.ux.TextEditor.implementation.enrichHTML(this.item.description?.value ?? "", { relativeTo: this.item });
			return {
				title: this.item.name,
				description: e,
				details: bg(this.item)
			};
		}
	}
	class r extends n {
		get quantity() {
			let e = Og(this.item);
			return Number.isNumeric(e) ? e : null;
		}
		async _onLeftClick(e) {
			ui.ARGON.interceptNextDialog(e.currentTarget), this.item.system?.usable && typeof this.item.system.use == "function" ? await this.item.system.use({ event: e }) : typeof this.item.postItem == "function" ? await this.item.postItem() : this.item.sheet.render(!0);
		}
	}
	class i extends t.MAIN.BUTTONS.ItemButton {
		constructor({ key: e, icon: t }) {
			super({ item: {
				img: t,
				name: e
			} }), this.key = e, this._icon = t;
		}
		get label() {
			return game.i18n.localize(game.wfrp4e.config.characteristics[this.key]);
		}
		get icon() {
			return this._icon;
		}
		async _onLeftClick(e) {
			ui.ARGON.interceptNextDialog(e.currentTarget);
			let t = await this.actor.setupCharacteristic(this.key);
			t && await t.roll();
		}
	}
	class a extends t.MAIN.BUTTONS.ActionButton {
		get item() {
			return game.wfrp4e.config.systemItems.unarmed;
		}
		get label() {
			return this.item.name;
		}
		get icon() {
			return this.item.img;
		}
		async _onLeftClick(e) {
			ui.ARGON.interceptNextDialog(e.currentTarget), await (await this.actor.setupWeapon(this.item)).roll();
		}
	}
	class o extends t.MAIN.BUTTONS.ButtonPanelButton {
		constructor({ id: e, label: t, items: r = [], buttons: i = null, icon: a = null, buttonClass: o = n }) {
			super(), this.id = e, this._label = t, this.items = r, this._buttons = i, this._icon = a, this.buttonClass = o;
		}
		get label() {
			return this._label;
		}
		get icon() {
			return this._icon ?? this.items[0]?.img ?? "";
		}
		async _getPanel() {
			let e = this._buttons ?? this.items.map((e) => new this.buttonClass({ item: e }));
			return new t.MAIN.BUTTON_PANELS.ButtonPanel({
				id: this.id,
				buttons: e
			});
		}
	}
	class s extends t.MAIN.ActionPanel {
		get label() {
			return "wfrp4e-compatibility-box.Argon.Panel.Actions";
		}
		async _getButtons() {
			let e = Sg(this.actor), t = Cg(this.actor), s = wg(this.actor), c = Tg(this.actor).map((e) => e.type === "characteristic" ? new i(e) : new n({ item: e.item })), l = Dg(this.actor), u = [
				new n({
					item: null,
					isWeaponSet: !0,
					isPrimary: !0,
					inActionPanel: !0
				}),
				new n({
					item: null,
					isWeaponSet: !0,
					isPrimary: !1,
					inActionPanel: !0
				}),
				new a()
			], d = [
				[
					"weapons",
					"wfrp4e-compatibility-box.Argon.Group.Weapons",
					t
				],
				[
					"spells",
					"wfrp4e-compatibility-box.Argon.Group.Spells",
					e
				],
				[
					"prayers",
					"wfrp4e-compatibility-box.Argon.Group.Prayers",
					this.actor.itemTypes.prayer
				],
				[
					"traits",
					"wfrp4e-compatibility-box.Argon.Group.Traits",
					s
				]
			];
			for (let [e, t, n] of d) n.length && u.push(new o({
				id: e,
				label: t,
				items: n
			}));
			return c.length && u.push(new o({
				id: "combat-skills",
				label: "wfrp4e-compatibility-box.Argon.Group.Skills",
				buttons: c,
				icon: `${sp}/dodging.webp`
			})), l.length && u.push(new o({
				id: "combat-items",
				label: "wfrp4e-compatibility-box.Argon.Group.Items",
				items: l,
				icon: `${sp}/drink-me.webp`,
				buttonClass: r
			})), u;
		}
	}
	return {
		WFRPActionPanel: s,
		WFRPCombatItemButton: r
	};
}
// src/module/foundry/integrations/enhancedcombathud/legacy-module-check.ts
function Ng() {
	let e = CONFIG.ARGON?.CORE?.CoreHud;
	if (!e || typeof e.prototype.performModuleCheck != "function") throw Error("Argon CoreHud.performModuleCheck is unavailable.");
	let t = e.prototype.performModuleCheck;
	e.prototype.performModuleCheck = function(...e) {
		if (!Y("argonCombatHud")) return t.apply(this, e);
	};
}
// src/module/functions/integrations/enhancedcombathud/movement.ts
function Pg(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`Argon movement ${t} must be a finite, non-negative number.`);
}
function Fg(e, t, n) {
	Pg(e, "move score"), Pg(t, "maximum distance"), Pg(n, "used distance");
	let r = Math.max(Math.round(e), 1), i = t > 0 ? t / r : 0, a = t ? Math.floor(n / t) : 0, o = t ? n % t : 0, s = i ? Math.min(Math.ceil(o / i), r) : 0, c = (a + 1) * t;
	return {
		availableBubbles: Math.max(r - s, 0),
		blockLimit: c,
		bubbleDistance: i,
		movementBlock: a,
		remainingDistance: Math.max(c - n, 0),
		usedBubbles: s
	};
}
function Ig(e) {
	return Pg(e, "display distance"), Number.isInteger(e) ? String(e) : e.toFixed(1);
}
// src/module/foundry/integrations/enhancedcombathud/panels.ts
function Lg(e, t) {
	let n = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
	if (!Number.isFinite(n)) throw Error(`WFRP actor movement ${t} must be numeric.`);
	return n;
}
function Rg(e) {
	if (typeof e != "string" || !e.trim()) throw Error("The active scene must define movement units for the Argon movement HUD.");
	return e;
}
function zg(e) {
	let t = e.ARGON;
	class n extends t.PORTRAIT.PortraitPanel {
		get configurationTemplate() {
			return op;
		}
		async _getButtons() {
			let e = await super._getButtons(), t = e.find((e) => e.id === "open-sheet");
			return t && (t.icon = "fas fa-user", t.label = "Open Actor Sheet"), e;
		}
		async _onConfigure(e) {
			await lg(this.actor), await super._onConfigure(e);
		}
		get description() {
			return this.actor.type === "character" ? this.actor.details.career.value : this.actor.details.species.value;
		}
		get isDead() {
			return !!this.actor.hasCondition("dead");
		}
		async getStatBlocks() {
			let e = this.actor.status.wounds, t = this.actor.status.advantage.value, n = e.max ? e.value / e.max : 0, r = n > .5 ? "#00ff64" : n > .25 ? "#ffc800" : "#ff3232";
			return [[
				{ text: `${game.i18n.localize("wfrp4e-compatibility-box.Argon.Portrait.Wounds")}: ` },
				{
					text: e.value,
					color: r
				},
				{ text: ` / ${e.max}` }
			], [{ text: `${game.i18n.localize("wfrp4e-compatibility-box.Argon.Portrait.Advantage")}: ` }, { text: t }]];
		}
	}
	class r extends t.DRAWER.DrawerPanel {
		get title() {
			return "wfrp4e-compatibility-box.Argon.Drawer.Title";
		}
		get categories() {
			let e = cp.map((e) => {
				let n = this.actor.characteristics[e], r = async () => {
					await (await this.actor.setupCharacteristic(e)).roll();
				};
				return new t.DRAWER.DrawerButton([
					{
						label: game.i18n.localize(game.wfrp4e.config.characteristics[e]),
						onClick: r
					},
					{
						label: n.value,
						onClick: r
					},
					{
						label: n.bonus,
						onClick: r
					}
				]);
			}), n = xg(this.actor).sort((e, t) => e.name.localeCompare(t.name)).map((e) => {
				let n = async () => {
					await (await this.actor.setupSkill(e)).roll();
				};
				return new t.DRAWER.DrawerButton([
					{
						label: e.name,
						onClick: n
					},
					{
						label: e.total.value,
						onClick: n
					},
					{
						label: game.i18n.localize(game.wfrp4e.config.characteristicsAbbrev[e.characteristic.value]),
						onClick: n
					}
				]);
			});
			return [{
				gridCols: "3fr 1fr 1fr",
				captions: [
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.Characteristics",
						align: "left"
					},
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.Value",
						align: "center"
					},
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.Bonus",
						align: "center"
					}
				],
				buttons: e
			}, {
				gridCols: "minmax(0, 3fr) minmax(3.5rem, 1fr) minmax(3.5rem, 1fr)",
				captions: [
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.Skills",
						align: "left"
					},
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.Value",
						align: "center"
					},
					{
						label: "wfrp4e-compatibility-box.Argon.Drawer.CharacteristicShort",
						align: "center"
					}
				],
				buttons: n
			}];
		}
	}
	class i extends t.MovementHud {
		get moveScore() {
			return Lg(this.actor.details.move.value, "value");
		}
		get movementMax() {
			return Lg(this.actor.details.move.run, "run distance");
		}
		get movementUnits() {
			return Rg(canvas.scene.grid.units);
		}
		get movementColor() {
			return this.movementMax ? super.movementColor : "base-movement";
		}
		updateMovementUsed() {
			let e = this.token.document.movementHistory;
			if (!Array.isArray(e)) throw Error("The active token must expose movement history for the Argon movement HUD.");
			this.movementUsed = Math.round(e.reduce((e, t, n) => (e += Lg(t?.cost, `history entry ${n + 1} cost`), e), 0));
		}
		updateMovement() {
			this.updateMovementUsed();
			let e = this.movementMax, t = Fg(this.moveScore, e, this.movementUsed), n = this.movementColor, r = game.i18n.localize(t.movementBlock === 0 ? "wfrp4e-compatibility-box.Argon.Movement.Run" : "wfrp4e-compatibility-box.Argon.Movement.Sprint"), i = this.element.querySelector(".movement-spaces"), a = "";
			for (let e = 0; e < t.availableBubbles; e++) a += `<div class="movement-space ${n}"></div>`;
			for (let e = 0; e < t.usedBubbles; e++) a += "<div class=\"movement-space\"></div>";
			this.element.querySelector(".movement-current").innerText = `${r} ${Ig(t.remainingDistance)} ${this.movementUnits}`, this.element.querySelector(".movement-max").innerText = `${Ig(t.blockLimit)} ${this.movementUnits}`, this.element.title = game.i18n.format("wfrp4e-compatibility-box.Argon.Movement.Hint", {
				move: this.moveScore,
				distance: Ig(t.bubbleDistance),
				units: this.movementUnits
			}), i.innerHTML = a;
		}
	}
	return {
		WFRPDrawerPanel: r,
		WFRPMovementHud: i,
		WFRPPortraitPanel: n
	};
}
// src/module/foundry/integrations/enhancedcombathud/weapon-sets.ts
function Bg(t) {
	let n = t.ARGON;
	class r extends n.WeaponSets {
		async getDefaultSets() {
			let e = this.actor.itemTypes.weapon.filter((e) => e.isEquipped);
			return {
				1: {
					primary: e[0]?.uuid ?? null,
					secondary: e[1]?.uuid ?? null
				},
				2: {
					primary: null,
					secondary: null
				},
				3: {
					primary: null,
					secondary: null
				}
			};
		}
		async _onDrop(t) {
			t.preventDefault(), t.stopPropagation();
			let n = JSON.parse(t.dataTransfer.getData("text/plain"));
			if (n.type !== "Item") return;
			let r = await fromUuid(n.uuid);
			if (!kg(r) || r.actor !== this.actor) throw Error(`${e} | Weapon sets only accept weapons or weapon-like traits owned by the active actor.`);
			let i = t.currentTarget.dataset.set, a = t.currentTarget.dataset.slot;
			if (!i || !a) throw Error(`${e} | Argon weapon-set drop target has no set or slot identifier.`);
			let o = foundry.utils.deepClone(this.actor.getFlag("enhancedcombathud", "weaponSets") ?? {});
			o[i] ??= {}, o[i][a] = r.uuid, await this.actor.setFlag("enhancedcombathud", "weaponSets", o), await this.render();
		}
		async _onSetChange({ sets: e, active: t }) {
			if (!cg(this.actor, "switchEquip")) return;
			let n = eg(Object.entries(e).map(([e, t]) => ({
				id: e,
				items: Object.values(t).filter(Boolean).filter(Ag).map((e) => ({
					equipped: !!e.isEquipped,
					id: e.id
				}))
			})), String(t));
			n.length && await this.actor.updateEmbeddedDocuments("Item", n);
		}
	}
	return r;
}
// src/module/foundry/integrations/enhancedcombathud/register-integration.ts
function Vg() {
	W("enhancedcombathud") ? Y("argonCombatHud") ? (Km("argonLegacy", () => (Ng(), !0), "Legacy enhancedcombathud-wfrp4e package check bypass installed.", {
		status: "unavailable",
		detail: "Argon's legacy module-check API is unavailable."
	}), Hooks.on("argonInit", (e) => {
		let { WFRPActionPanel: t } = Mg(e), { WFRPDrawerPanel: n, WFRPMovementHud: r, WFRPPortraitPanel: i } = zg(e), a = Bg(e);
		e.definePortraitPanel(i), e.defineDrawerPanel(n), e.defineMainPanels([t, e.ARGON.PREFAB.PassTurnPanel]), e.defineMovementHud(r), e.defineWeaponSets(a), e.defineSupportedActorTypes([
			"character",
			"npc",
			"creature"
		]);
	})) : $("argonLegacy", "inactive", "Argon compatibility is disabled.") : $("argonLegacy", "inactive", "Argon Combat HUD is not active.");
}
// src/module/foundry/integrations/paper-doll-argon/panels.ts
function Hg(e) {
	let t = e.ARGON, { WFRPCombatItemButton: n } = Mg(e);
	class r extends t.MAIN.ActionPanel {
		get label() {
			return "wfrp4e-compatibility-box.PaperDollArgon.Panel.QuickItems";
		}
		async _getButtons() {
			return lm(this.actor).map((e) => new n({ item: e }));
		}
	}
	return { PaperDollQuickItemsPanel: r };
}
// src/module/foundry/integrations/paper-doll-argon/report-bridge-error.ts
function Ug(e) {
	return e instanceof Error ? e.message : String(e);
}
function Wg(e, n) {
	ms(`${t}: ${e}. ${Ug(n)}`, n);
}
function Gg(e, t) {
	e.catch((e) => Wg(t, e));
}
// src/module/foundry/integrations/paper-doll-argon/register-integration.ts
function Kg() {
	return Y("paperDoll") && Y("argonCombatHud") && Y("paperDollArgonBridge");
}
function qg(e, t) {
	Kg() && yf(e) && um(t) && Gg(dm(e), `could not synchronize Paper Doll slots with Argon for ${e.uuid}`);
}
function Jg() {
	W("fvtt-paper-doll-ui") && W("enhancedcombathud") && Kg() && (Hooks.on("argonInit", (e) => {
		if (!e || typeof e != "object" && typeof e != "function" || !("defineMainPanels" in e) || typeof e.defineMainPanels != "function") throw Error("Argon main panel registration API is unavailable.");
		let { PaperDollQuickItemsPanel: t } = Hg(e);
		e.defineMainPanels([t]);
	}), Hooks.on("updateActor", qg));
}
// src/module/foundry/settings/conflicts/register.ts
function Yg() {
	Hooks.once("setup", () => {
		game?.settings.register(e, Fd, {
			name: "Settings preset conflict choices",
			hint: "Preferred sources for conflicting settings presets.",
			scope: "world",
			config: !1,
			default: {},
			type: Object
		}), Cs("presets", "resetPresetConflictChoices", {
			name: "Settings preset conflicts",
			label: "Reset Conflict Choices",
			hint: "Forget preferred sources and review conflicts again the next time presets are checked or applied.",
			icon: "fa-solid fa-code-compare",
			restricted: !0,
			type: class extends foundry.applications.api.ApplicationV2 {
				async render() {
					if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
					return await foundry.applications.api.DialogV2.wait({
						window: { title: "Reset Preset Conflict Choices?" },
						content: "<p>Forget saved conflict choices? Current world settings will remain unchanged.</p>",
						buttons: [{
							action: "reset",
							label: "Reset Choices"
						}, {
							action: "cancel",
							label: "Cancel",
							default: !0
						}],
						rejectClose: !1
					}) === "reset" && await Rd.reset(), this;
				}
			}
		});
	});
}
// src/module/foundry/settings/presets/register.ts
function Xg() {
	Ss("presets"), Yg();
	let t = Yu().filter(sd);
	Hooks.once("setup", () => {
		Cs("presets", "exportSettingsPreset", {
			name: "Settings presets",
			label: "Export Settings Preset",
			hint: "Choose exact world settings to download as namespace JSON.",
			icon: "fa-solid fa-file-export",
			restricted: !0,
			type: class extends foundry.applications.api.ApplicationV2 {
				async render() {
					try {
						await Td();
					} catch (e) {
						yd(e);
					}
					return this;
				}
			}
		});
		for (let n of t) {
			let t = _d(n);
			game?.settings.register(e, vd(n), {
				name: `Ignore ${t} setup prompts`,
				hint: `Do not prompt when ${t} settings differ from the included preset. Uncheck to resume startup checks for all GMs in this world.`,
				config: !1,
				default: n.defaultIgnorePrompt?.() ?? !1,
				scope: "world",
				type: Boolean
			}), ["foundryvtt-simple-calendar-reborn", "simple-timekeeping"].includes(n.namespace) || Cs("presets", n.menuKey ?? `configureSettingsPreset-${n.namespace}`, {
				name: `${t} settings preset`,
				settingKey: vd(n),
				label: `Apply ${t} Preset`,
				hint: `Apply only the settings included in Compatibility Box's ${t} preset.`,
				icon: "fa-solid fa-gears",
				restricted: !0,
				type: class extends foundry.applications.api.ApplicationV2 {
					async render() {
						try {
							await bd(n);
						} catch (e) {
							yd(e);
						}
						return this;
					}
				}
			});
		}
	}), Hooks.on("updateSetting", (e) => {
		let n = e.key;
		for (let e of t.filter((e) => e.watchSettings?.includes(n))) xd(e, !0).catch(yd);
	}), Hooks.once("ready", async () => {
		for (let e of t) try {
			await xd(e);
		} catch (e) {
			yd(e);
		}
	});
}
// src/module/foundry/integrations/scene-packer/repair-mad-prefab-exclusions.ts
var Zg = /* @__PURE__ */ new WeakSet();
function Qg(t) {
	if (Zg.has(t)) return !1;
	let n = t.Initialise, r = /* @__PURE__ */ new Set();
	return t.Initialise = function(t, ...i) {
		let a = t?.moduleName, o = a ? game?.modules.get(a) : void 0, s = t?.ignoredCompendiumPacks;
		if (!a?.startsWith("mad-") || !o?.active || !o.packs) return n.call(this, t, ...i);
		let c = `${a}-prefabs`;
		return !Array.isArray(s) || !s.includes(c) || Array.from(o.packs).some((e) => e.name === c) ? n.call(this, t, ...i) : (r.has(a) || (r.add(a), console.warn(`${e} | ${a}: skipped unavailable Scene Packer exclusion ${c}.`)), n.call(this, {
			...t,
			ignoredCompendiumPacks: s.filter((e) => e !== c)
		}, ...i));
	}, Zg.add(t), !0;
}
// src/module/foundry/integrations/scene-packer/register-integration.ts
function $g() {
	W("scene-packer") ? game?.system.id === "wfrp4e" ? typeof ScenePacker > "u" || typeof ScenePacker.Initialise != "function" ? $("scenePacker", "unavailable", "Scene Packer is active but its initialization API is unavailable at init.") : Km("scenePacker", () => Qg(ScenePacker), "Guard installed for unavailable MAD prefab exclusions.", {
		status: "not-needed",
		detail: "The exclusion guard was already installed."
	}) : $("scenePacker", "inactive", "Requires a WFRP4e world.") : $("scenePacker", "inactive", "Scene Packer is not active.");
}
// src/module/foundry/integrations/fa-nexus/repair-forge-owner-detection.ts
var e_ = /* @__PURE__ */ new WeakSet();
function t_(e, t) {
	if (e_.has(e)) return !1;
	let n = e._detectForgeAccountId;
	return e._detectForgeAccountId = async function() {
		let e = t();
		return this.isRunningOnForge() && typeof e == "string" && /^[a-zA-Z0-9_-]+$/.test(e) && e !== "bazaar" ? (this.forgeAccountId = e, !0) : n.call(this);
	}, e_.add(e), !0;
}
// src/module/foundry/integrations/fa-nexus/register-integration.ts
async function n_() {
	if (!W("fa-nexus")) {
		$("forgeOwner", "inactive", "FA Nexus is not active.");
		return;
	}
	if (game?.system.id !== "wfrp4e" || typeof ForgeAPI > "u") {
		$("forgeOwner", "inactive", "Requires WFRP4e with Forge's API present.");
		return;
	}
	let t = Array.from(document.querySelectorAll("script[type=\"module\"][src]")).find((e) => {
		let t = new URL(e.src).pathname;
		return /\/modules\/fa-nexus\/(?:[^/]+\/)?scripts\/core\/forge-integration\.js$/.test(t);
	});
	if (!t) $("forgeOwner", "unavailable", "The loaded FA Nexus Forge integration script could not be located."), console.warn(`${e} | FA Nexus Forge integration script was not found; patch skipped.`);
	else try {
		let e = (await import(
			/* @vite-ignore */
			t.src
)).forgeIntegration;
		if (typeof e?._detectForgeAccountId != "function" || typeof e.isRunningOnForge != "function") throw Error("FA Nexus Forge integration API is unavailable.");
		t_(e, () => ForgeAPI.lastStatus?.ownerUserId), $("forgeOwner", "applied", "Forge owner-metadata fallback installed on the loaded Nexus service.");
	} catch (t) {
		$("forgeOwner", "failed", t instanceof Error ? t.message : String(t)), console.error(`${e} | Could not install FA Nexus Forge compatibility.`, t);
	}
}
// src/module/foundry/integrations/simple-quest/journal-theme.ts
function r_() {
	let e = /* @__PURE__ */ new WeakMap(), t = (t) => {
		e.get(t)?.disconnect(), e.delete(t);
	};
	Hooks.on("renderJournalEntrySheet", (n, r) => {
		let i = n, a = r;
		t(i);
		let o = !1, s = () => {
			if ((i.pageId ? i.document.pages.get(i.pageId) : void 0)?.type.startsWith("simple-quest.")) o = !0, a.classList.contains("no-theme") || a.classList.add("no-theme"), a.classList.contains("classic-font") && a.classList.remove("classic-font");
			else if (o) {
				o = !1;
				let e = game?.settings.get("wfrp4e", "theme");
				a.classList.toggle("no-theme", e?.journal.enabled === !1), a.classList.toggle("classic-font", e?.journal.enabled === !0 && e.journal.font === "classic");
			}
		};
		s();
		let c = i.isMultiple ? a.querySelector(".toc") : null;
		if (!o && !c) return;
		let l = new MutationObserver(s), u = { attributeFilter: ["class"] };
		c && l.observe(c, {
			...u,
			subtree: !0
		}), l.observe(a, u), e.set(i, l);
	}), Hooks.on("closeJournalEntrySheet", (e) => t(e));
}
// src/module/foundry/integrations/simple-quest/apply-template.ts
var i_ = "https://source.unsplash.com/random", a_ = "<div style=\"background:#9ca7a5;border-top:2px solid #252525;border-bottom:2px solid #252525;padding:0 0.5em\">\n<p><span style=\"color:#252525;text-transform:uppercase\"><strong>Lorem Ipsum</strong></span></p>\n<p><span style=\"color:#252525\">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magni asperiores dicta vitae veritatis. Aut atque nobis voluptatem at alias, quam similique corrupti mollitia nihil laboriosam, consequuntur quibusdam ut, quos nesciunt.</span></p>\n</div>";
function o_(e) {
	return new Promise((t, n) => {
		let r = new e.applications.apps.FilePicker.implementation({
			type: "image",
			callback: t
		}), i = r.close;
		r.close = async function(...e) {
			return t(null), i.apply(this, e);
		}, Promise.resolve(r.browse()).catch(n);
	});
}
async function s_(e, t, n) {
	await t.close({ force: !0 });
	try {
		let r = t.document.text?.content ?? "", i = new URL(e, document.baseURI).pathname.endsWith("/modules/simple-quest/templates/JournalTemplates/boxed-text.html") ? a_ : await fetch(e).then((e) => {
			if (!e.ok) throw Error(`Simple Quest template request failed: ${e.status}`);
			return e.text();
		}), a = i.match(/https:\/\/source\.unsplash\.com\/random/g) ?? [], o = [];
		for (let e of a) o.push(await o_(n));
		let s = 0;
		i = i.replaceAll(i_, () => o[s++] || i_), await t.document.update({ "text.content": r + "\n" + i });
	} finally {
		t.render(!0);
	}
}
// src/module/foundry/integrations/simple-quest/template-dialog.ts
var c_ = {
	banner: "fad fa-scroll-old",
	character: "fad fa-user",
	"dynamic-columns": "fad fa-columns",
	"image-text-left": "fad fa-image",
	"image-text-right": "fad fa-image",
	location: "fad fa-place-of-worship",
	"boxed-text": "fad fa-paragraph",
	"description-text": "fad fa-text",
	"character-grid-1x2": "fad fa-user",
	"character-grid-1x3": "fad fa-user",
	wiki: "fad fa-book",
	event: "fad fa-calendar"
};
async function l_(e, t) {
	let n = t.applications.apps.FilePicker.implementation, r = (await n.browse("data", "modules/simple-quest/templates/JournalTemplates")).files, i = [];
	try {
		i = (await n.browse("user", "modules/simple-quest/storage", { extensions: [".html"] })).files;
	} catch (e) {
		console.error(e);
	}
	let a = r.concat(i).map((n) => {
		let r = n.split("/").pop().split(".").slice(0, -1).join(".");
		return {
			action: r,
			label: r.split("-").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" "),
			icon: c_[r] ?? "fad fa-file-invoice",
			callback: () => s_(n, e, t)
		};
	});
	(await new t.applications.api.DialogV2({
		window: { title: game.i18n.localize("simple-quest.page-template.label") },
		content: game.i18n.localize("simple-quest.page-template.description"),
		position: { width: 600 },
		buttons: a
	}).render({ force: !0 })).classList.add("simple-quest-dialog", "page-template-dialog");
}
// src/module/foundry/integrations/simple-quest/register-integration.ts
var u_ = ["simpleQuestBox", "simpleQuestContent"];
function d_() {
	if (!W("simple-quest")) for (let e of u_) $(e, "inactive", "Simple Quest is not active.");
	else if (game?.system.id !== "wfrp4e") for (let e of u_) $(e, "inactive", "Requires a WFRP4e world.");
	else if (r_(), ![
		"5.3.0",
		"5.4.5",
		"5.4.7"
	].includes(game.modules.get("simple-quest")?.version ?? "") || !["14.368", "14.369"].includes(game.version)) {
		for (let e of u_) $(e, "unsupported", "Requires SQ 5.3.0, 5.4.5 or 5.4.7 on Foundry 14.368 or 14.369.");
		console.warn(`${e} | Simple Quest page-template fixes skipped for unverified versions.`);
	} else {
		Hooks.on("getHeaderControlsJournalEntryPageHandlebarsSheet", (e, t) => {
			let n = e;
			if (!n?.document || !Array.isArray(t)) return;
			let r = t.find((e) => e.class === "simple-quest-page-template");
			r && typeof r.onClick == "function" && (r.onClick = () => l_(n, foundry));
		});
		for (let e of u_) $(e, "applied", "Replacement Page Template action registered for the supported versions.");
	}
}
// src/module/foundry/integrations/image-context/register-integration.ts
var f_ = /* @__PURE__ */ new WeakSet(), p_ = "#token-hud .status-effects .effect-control[data-status-id], #token-hud .condition-effects .effect-control[data-status-id]";
function m_() {
	if (!W("image-context")) {
		$("imageContext", "inactive", "Image Context is not active.");
		return;
	}
	if (game?.system.id !== "wfrp4e") {
		$("imageContext", "inactive", "Requires a WFRP4e world.");
		return;
	}
	if (typeof ImageContext > "u" || typeof ImageContext.onContextMenu != "function") {
		$("imageContext", "unavailable", "Image Context is active but its context-menu API is unavailable at init.");
		return;
	}
	if (f_.has(ImageContext)) {
		$("imageContext", "applied", "The token HUD condition exclusion is already installed.");
		return;
	}
	let e = ImageContext.onContextMenu;
	ImageContext.onContextMenu = function(t) {
		if (!(t.target instanceof Element && t.target.closest(p_))) return e.call(this, t);
	}, f_.add(ImageContext), $("imageContext", "applied", "Image menus are excluded only from WFRP token HUD condition controls.");
}
// src/module/functions/patches/wfrp4e/migration-return-support.ts
function h_(e) {
	if ([
		"9.6.1",
		"9.6.2",
		"9.6.3",
		"9.6.4"
	].includes(e)) return "affected";
	let t = /^(\d+)\.\d+\.\d+$/.exec(e);
	return t && Number(t[1]) >= 10 ? "fixed" : "unknown";
}
// src/module/foundry/patches/wfrp4e/repair-data-model-migrations.ts
var g_ = /* @__PURE__ */ new WeakSet();
function __(e) {
	let t = e.migrateData;
	return typeof t != "function" || g_.has(e) ? !1 : (e.migrateData = function(e) {
		let n = t.call(this, e);
		return n === void 0 ? e : n;
	}, g_.add(e), !0);
}
function v_() {
	return game?.system.id !== "wfrp4e" || h_(game.system.version) !== "affected" ? 0 : [...Object.values(CONFIG.Actor.dataModels), ...Object.values(CONFIG.Item.dataModels)].reduce((e, t) => e + Number(__(t)), 0);
}
// src/module/foundry/patches/wfrp4e/repair-roll-modes.ts
function y_() {
	let e = game?.wfrp4e?.config, t = CONFIG.ChatMessage.modes;
	return !e || !t ? !1 : (e.rollModes = foundry.utils.deepClone(t), !0);
}
// src/module/functions/patches/wfrp4e/chat-card-references.ts
function b_(e) {
	return typeof e == "object" && e ? e : {};
}
function x_(e) {
	return typeof e == "string" ? e : "";
}
function S_(e) {
	let t = b_(e);
	return {
		kind: "speaker",
		actor: x_(t.actor),
		scene: x_(t.scene),
		token: x_(t.token)
	};
}
function C_(e) {
	return S_(b_(b_(e).context).speaker);
}
function w_(e) {
	let t = e.system ?? {};
	switch (e.type) {
		case "test": return [C_(t.testData)];
		case "opposed": {
			let e = b_(t.opposedTestData);
			return [C_(e.attackerTestData), C_(e.defenderTestData)];
		}
		case "magic": {
			let e = b_(t.sourceData), n = [{
				kind: "uuid",
				uuid: x_(e.actor)
			}];
			return e.test && n.push({
				kind: "message",
				id: x_(e.test),
				required: !1
			}), n;
		}
		case "handler": {
			let e = b_(t.opposedData), n = [{
				kind: "message",
				id: x_(e.attackerMessageId),
				required: !0
			}];
			return e.targetSpeakerData && n.push(S_(e.targetSpeakerData)), e.defenderMessageId && n.push({
				kind: "message",
				id: x_(e.defenderMessageId),
				required: !0
			}), n;
		}
		default: return [];
	}
}
// src/module/foundry/patches/wfrp4e/chat-card-text.ts
function T_(e) {
	let t = new DOMParser().parseFromString(e, "text/html").body;
	for (let e of t.querySelectorAll("script, style, template, button, input, select, textarea, .chat-button, a[data-action], [role='button'], .dice-tooltip, .applied-breakdown, .secret:not(.revealed), [hidden], [aria-hidden='true']")) e.remove();
	for (let e of t.querySelectorAll("img")) e.replaceWith(t.ownerDocument.createTextNode(e.alt ? ` ${e.alt} ` : ""));
	for (let e of t.querySelectorAll("br, p, div, li, tr, h1, h2, h3, h4, h5, h6")) e.append(t.ownerDocument.createTextNode("\n"));
	for (let e of t.querySelectorAll("td, th")) e.append(t.ownerDocument.createTextNode(" "));
	return (t.textContent ?? "").split("\n").map((e) => e.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}
function E_(e) {
	let t = document.createElement("p");
	return t.textContent = e, t.style.whiteSpace = "pre-line", t;
}
// src/module/foundry/patches/wfrp4e/render-orphaned-chat-cards.ts
var D_ = /* @__PURE__ */ new WeakSet();
function O_(e) {
	if (!game) return !1;
	switch (e.kind) {
		case "speaker": return e.scene && e.token ? !!game.scenes.get(e.scene)?.tokens.get(e.token)?.actor : !!(e.actor && game.actors.get(e.actor));
		case "uuid": return !!(e.uuid && fromUuidSync(e.uuid)?.documentName === "Actor");
		case "message": {
			let t = game.messages.get(e.id);
			return t ? t._source.type === "test" && w_(t._source).every(O_) : !e.required;
		}
	}
}
async function k_(e, t) {
	let n = e.toObject(), r = e.visible && e.isContentVisible, i = r ? T_(n.content) : "", a = new foundry.documents.ChatMessage({
		...n,
		type: "base",
		system: {},
		flags: {},
		content: E_(i).outerHTML
	}), o = await a.renderHTML(t), s = o.querySelector(".message-content");
	if (s) {
		let e = r && a.isContentVisible ? i : T_(s.innerHTML);
		s.replaceChildren(E_(e));
	}
	return o.addEventListener("contextmenu", (e) => e.stopPropagation(), { capture: !0 }), o;
}
function A_() {
	let e = CONFIG.ChatMessage.documentClass?.prototype;
	if (!e || typeof e.renderHTML != "function" || D_.has(e)) return !1;
	let t = e.renderHTML;
	return e.renderHTML = function(e) {
		return w_(this._source).some((e) => !O_(e)) ? k_(this, e) : t.call(this, e);
	}, D_.add(e), !0;
}
// src/module/foundry/patches/wfrp4e/active-effect-schema.ts
function j_(e) {
	let t = e.schema;
	if (t.fields.changes) return !1;
	let n = e.defineSchema;
	return e.defineSchema = function() {
		let e = n.call(this);
		return e.changes ||= foundry.data.ActiveEffectTypeDataModel.defineSchema().changes, e;
	}, t.extendFields({ changes: foundry.data.ActiveEffectTypeDataModel.defineSchema().changes }), !0;
}
function M_() {
	return Object.values(CONFIG.ActiveEffect?.dataModels ?? {}).reduce((e, t) => e + Number(j_(t)), 0);
}
// src/module/foundry/patches/wfrp4e/guard-actorless-token-ruler.ts
var N_ = /* @__PURE__ */ new WeakSet(), P_ = /* @__PURE__ */ new WeakSet();
function F_() {
	let e = CONFIG.Token?.rulerClass?.prototype, t = foundry.canvas?.placeables?.tokens?.TokenRuler?.prototype;
	if (!e || !t || e === t || !Object.prototype.isPrototypeOf.call(t, e) || typeof e._getSegmentStyle != "function" || typeof t._getSegmentStyle != "function" || N_.has(e)) return !1;
	let n = e._getSegmentStyle, r = t._getSegmentStyle;
	return e._getSegmentStyle = function(...e) {
		if (this.token.actor) return n.apply(this, e);
		if (!P_.has(this.token)) {
			P_.add(this.token);
			let { uuid: e, actorId: t, actorLink: n } = this.token.document;
			console.warn("WFRP4e Compatibility Box | Token has no actor; using the core ruler style.", {
				tokenUuid: e,
				actorId: t,
				actorLink: n,
				worldActorExists: !!(t && game?.actors.get(t))
			});
		}
		return r.apply(this, e);
	}, N_.add(e), !0;
}
// src/module/foundry/patches/wfrp4e/official-compendiums.ts
function I_(e, t) {
	return [...e.packs.entries()].flatMap(([n, r]) => {
		let i = r.metadata?.packageName;
		if (r.documentName !== t || !r.visible || !i) return [];
		let a = e.modules.get(i);
		return i === "wfrp4e" || a?.active && bm(i, a.authors ?? []) ? [{
			key: n,
			pack: r,
			packageId: i
		}] : [];
	}).sort((e, t) => e.key.localeCompare(t.key));
}
function L_(e, t, n, r) {
	let i = I_(e, t).filter(({ pack: e }) => e.index.has(n)), a = r?.pack?.split(".")[0] ?? xm(r?.flags ?? {}, r?._stats?.compendiumSource, new Set(i.map(({ packageId: e }) => e)));
	return i.sort((e, t) => Number(t.packageId === a) - Number(e.packageId === a));
}
// src/module/foundry/patches/wfrp4e/journal-compendium-links.ts
var R_ = /^(Actor|Item|JournalEntry|RollTable|Scene|Macro|Playlist|Cards)\.([a-z\d]{16})((?:\.[a-z]+\.[a-z\d]{16})*)$/i, z_ = /* @__PURE__ */ new WeakSet();
async function B_(e, t, n) {
	let r = t.relativeTo, i = r?.documentName === "JournalEntryPage" ? r.parent : r;
	if (i?.documentName !== "JournalEntry") return null;
	let [, a, o, s = ""] = R_.exec(n) ?? [];
	if (!a || !o) return null;
	for (let { pack: t } of L_(e, a, o, i)) {
		let e = await foundry.utils.fromUuid(t.getUuid(o) + s);
		if (e && t.visible) return e;
	}
	return null;
}
function V_() {
	let e = CONFIG.ux?.TextEditor;
	if (!e || typeof e._createContentLink != "function" || typeof e._embedContent != "function" || typeof e._parseEmbedConfig != "function" || typeof foundry.utils.fromUuid != "function" || z_.has(e)) return !1;
	let t = e._createContentLink, n = e._embedContent;
	return e._createContentLink = async function(e, n = {}) {
		let r = await t.call(this, e, n);
		if (!game || !r.matches("a.content-link.broken")) return r;
		let [, i, a, o, s] = e;
		return a ? (await B_(game, n, i === "UUID" ? a : `${i}.${a}`))?.toAnchor({
			name: s,
			dataset: { hash: o }
		}) ?? r : r;
	}, e._embedContent = async function(e, t = {}) {
		let r = await n.call(this, e, t), i = e.groups?.config;
		if (!game || !i || !r?.matches("p.broken.content-embed")) return r;
		let a = this._parseEmbedConfig(i, { relative: t.relativeTo });
		if (!a.uuid) return r;
		let o = await B_(game, t, a.uuid);
		return o ? await o.toEmbed({
			label: e.groups?.label,
			...a,
			uuid: o.uuid
		}, t) ?? r : r;
	}, z_.add(e), !0;
}
// src/module/foundry/patches/wfrp4e/map-pin-compendium-links.ts
var H_ = /* @__PURE__ */ new WeakSet();
function U_() {
	let t = CONFIG.Note?.documentClass?.prototype, n = CONFIG.Note?.objectClass?.prototype;
	if (!t || !n || H_.has(t) || typeof foundry.utils.fromUuid != "function") return !1;
	let r = Object.getOwnPropertyDescriptor(t, "entry"), i = n._draw;
	if (!r?.get || typeof i != "function") return !1;
	let a = r.get, o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new Map();
	function c(e) {
		let t = s.get(e);
		return t || (t = foundry.utils.fromUuid(e).finally(() => s.delete(e)), s.set(e, t)), t;
	}
	async function l(e) {
		o.delete(e);
		let { entryId: t, pageId: n } = e;
		if (game && t && !a.call(e)) for (let { pack: r } of L_(game, "JournalEntry", t, e.parent)) {
			let i = await c(r.getUuid(t));
			if (e.entryId !== t || e.pageId !== n) return;
			if (i?.pages && r.visible && (!n || i.pages.get(n))) {
				o.set(e, {
					entryId: t,
					pageId: n,
					journal: i,
					pack: r
				});
				return;
			}
		}
	}
	return Object.defineProperty(t, "entry", {
		...r,
		get() {
			let e = a.call(this);
			if (e) return e;
			let t = o.get(this);
			return t?.pack.visible && t.entryId === this.entryId && t.pageId === this.pageId ? t.journal : e;
		}
	}), n._draw = async function(t) {
		try {
			await l(this.document);
		} catch (t) {
			console.warn(`${e} | Could not resolve map pin ${this.document.entryId}.`, t);
		}
		return i.call(this, t);
	}, Hooks.on("updateNote", (t, n) => {
		n && typeof n == "object" && ("entryId" in n || "pageId" in n) && t.object?.draw().catch((t) => {
			console.error(`${e} | Could not redraw the updated map pin.`, t);
		});
	}), H_.add(t), !0;
}
// src/module/foundry/patches/wfrp4e/roll-table-compendium-lookup.ts
var W_ = /* @__PURE__ */ new Set([
	"menu",
	"scatter",
	"hitloc"
]), G_ = ["flags.wfrp4e.key", "flags.wfrp4e.column"], K_ = /* @__PURE__ */ new WeakSet(), q_ = /* @__PURE__ */ new WeakMap();
function J_(e) {
	let t = q_.get(e);
	return t || (t = e.getIndex({ fields: G_ }).finally(() => q_.delete(e)), q_.set(e, t)), t;
}
function Y_(e, t, n) {
	return e.settings.get("wfrp4e", "tableSettings")?.[n ? `${t}-${n}` : t]?.split(",").filter(Boolean) ?? [];
}
function X_(e) {
	return e.getFlag("wfrp4e", "column");
}
function Z_(e, t, n) {
	let r = e.find((e) => (n(e) || null) === (t || null));
	if (r) return [r];
	if (t) return [];
	let i = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = n(t);
		e && !i.has(e) && i.set(e, t);
	}
	return [...i.values()];
}
function Q_(e) {
	let t = e[0];
	return t && e.length > 1 ? {
		name: t.name.split("-")[0].trim(),
		columns: e
	} : t;
}
function $_(e, t, n, r) {
	let i = Y_(e, n, r), a = i.length > 1 ? i.map((t) => e.tables.get(t)) : [], o = a.includes(void 0);
	if (!o) return {
		stale: o,
		table: t.findTable(n, r)
	};
	let s = a.filter((e) => e !== void 0);
	return {
		stale: o,
		table: Q_(Z_(s.length ? s : [...e.tables].filter((e) => e.getFlag("wfrp4e", "key") === n), r, X_))
	};
}
async function ev(e, t, n) {
	let r = I_(e, "RollTable").sort((e, t) => Number(t.packageId === "wfrp4e-core") - Number(e.packageId === "wfrp4e-core")), i = (await Promise.all(r.map(async ({ pack: e }) => ({
		pack: e,
		index: await J_(e)
	})))).filter(({ pack: e }) => e.visible).map(({ pack: e, index: t }) => [...t].map((t) => ({
		pack: e,
		id: t._id,
		name: t.name,
		key: t.flags?.wfrp4e?.key,
		column: t.flags?.wfrp4e?.column
	}))), a = Y_(e, t, n), o = a.length ? a : n ? Y_(e, t, null) : [];
	if (o.length) {
		let e = i.flat(), t = o.flatMap((t) => {
			let r = e.find((e) => e.id === t && (!n || a.length > 0 || e.column === n));
			return r ? [r] : [];
		}), r = n && t.length > 1 ? Z_(t, n, (e) => e.column) : t;
		if (r.length) return r;
	}
	for (let e of i) {
		let r = Z_(e.filter((e) => e.key === t), n, (e) => e.column);
		if (r.length) return r;
	}
	return [];
}
function tv() {
	let e = game?.wfrp4e?.tables;
	if (!e || K_.has(e) || typeof e.formatChatRoll != "function" || typeof e.findTable != "function" || typeof e.generalizeTable != "function" || typeof foundry.utils.fromUuid != "function") return !1;
	let t = e.formatChatRoll;
	e.formatChatRoll = async function(e, n, r) {
		if (!game) return t.call(this, e, n, r);
		let i = this.generalizeTable(e);
		if (W_.has(i)) return t.call(this, e, n, r);
		let a = game, o = $_(a, this, i, r);
		if (o.table && !o.stale) return t.call(this, e, n, r);
		let s = o.table ? [] : await ev(a, i, r), c = Q_((await Promise.all(s.map(async ({ pack: e, id: t }) => {
			if (!e.visible) return null;
			let n = await foundry.utils.fromUuid(e.getUuid(t));
			return e.visible ? n : null;
		}))).filter((e) => e !== null));
		if (!c && !o.stale) return t.call(this, e, n, r);
		let l = $_(a, this, i, r).table ?? c, u = Object.create(this);
		return u.findTable = (e, t) => e === i && (t ?? null) === (r ?? null) ? l : this.findTable(e, t), t.call(u, e, n, r);
	};
	let n = CONFIG.TextEditor?.enrichers.find(({ pattern: e }) => e.source.startsWith("@Table\\["));
	if (n) {
		let t = n.enricher;
		n.enricher = async function(n, r) {
			let [i, a] = n[1]?.split(",") ?? [];
			if (!game || !i || n[2]) return t.call(this, n, r);
			let o = e.generalizeTable(i), s = $_(game, e, o, null).table, c = s || W_.has(o) ? [] : await ev(game, o, null), l = s?.name ?? (c.length > 1 ? c[0]?.name.split("-")[0]?.trim() : c[0]?.name) ?? i, u = document.createElement("a");
			u.className = "action-link", Object.assign(u.dataset, {
				action: "clickTable",
				table: i,
				modifier: a || "0"
			});
			let d = document.createElement("i");
			return d.className = "fas fa-list", u.append(d, l), u;
		};
	}
	return K_.add(e), !0;
}
// src/module/foundry/patches/wfrp4e/dual-wielder-cleanup.ts
function nv(e) {
	return typeof e == "object" && !!e;
}
var rv = /* @__PURE__ */ new WeakSet(), iv = [
	"10.0.3",
	"10.1.2",
	"10.2.0"
];
function av() {
	if (!game || !iv.includes(game.system.version)) return !1;
	let e = CONFIG.Actor.documentClass;
	if (typeof e != "function") return !1;
	let t = e.prototype;
	if (!nv(t) || typeof t.getScripts != "function") return !1;
	let n = t;
	if (rv.has(n)) return !1;
	let r = n.getScripts;
	return n.getScripts = function(e, ...t) {
		let n = r.call(this, e, ...t);
		return e === "startTurn" ? n.filter((e) => !(e.context?.effect?.statuses.has("dualwielder") && /^this\.effect\.delete\(\);?$/.test(e.script.trim()))) : n;
	}, rv.add(n), !0;
}
// src/module/foundry/patches/wfrp4e/apply-compatibility-patches.ts
function ov() {
	if (game?.system.id !== "wfrp4e") {
		for (let e of [
			"rollModes",
			"migrationReturns",
			"effectSchema",
			"orphanedChat",
			"journalCompendiumLinks",
			"mapPinCompendiumLinks",
			"rollTableCompendiumLookup",
			"actorlessRuler",
			"dualWielder"
		]) $(e, "inactive", "Requires a WFRP4e world.");
		return;
	}
	Km("rollModes", y_, "WFRP received an independent copy of core roll modes.", {
		status: "unavailable",
		detail: "WFRP configuration or core Chat Message roll modes are unavailable."
	});
	let e = h_(game.system.version);
	e === "fixed" ? $("migrationReturns", "not-needed", "WFRP 10.0.0+ returns migrated data natively; no wrapper installed.") : e === "unknown" ? $("migrationReturns", "unsupported", "Migration fallback is verified only for WFRP 9.6.1–9.6.4; inspect this version.") : Km("migrationReturns", v_, "Fallback installed for WFRP 9.6.1–9.6.4 Actor/Item migration returns.", {
		status: "unavailable",
		detail: "No callable Actor/Item migration methods were available."
	}), Object.keys(CONFIG.ActiveEffect?.dataModels ?? {}).length ? Km("effectSchema", M_, "Missing changes fields supplied using Foundry's schema factory.", {
		status: "not-needed",
		detail: "All registered effect models already define changes."
	}) : $("effectSchema", "unavailable", "Active Effect data-model registry is unavailable or empty."), Km("orphanedChat", A_, "Text fallback installed for chat cards with missing actor/token references.", {
		status: "unavailable",
		detail: "The chat document renderer is unavailable."
	}), Km("journalCompendiumLinks", V_, "Compendium fallback installed for missing journal links and embeds.", {
		status: "unavailable",
		detail: "Foundry's text enrichment or UUID resolution API is unavailable."
	}), Km("mapPinCompendiumLinks", U_, "Compendium fallback installed for map pins with missing world journals.", {
		status: "unavailable",
		detail: "Foundry's map note or UUID resolution API is unavailable."
	}), Km("rollTableCompendiumLookup", tv, "Compendium fallback installed for WFRP chat table rolls.", {
		status: "unavailable",
		detail: "WFRP's chat table or Foundry's UUID resolution API is unavailable."
	});
	let t = CONFIG.Token?.rulerClass?.prototype === foundry.canvas?.placeables?.tokens?.TokenRuler?.prototype;
	Km("actorlessRuler", F_, "Core-style fallback installed for tokens without actors.", {
		status: t && CONFIG.Token?.rulerClass ? "not-needed" : "unavailable",
		detail: t && CONFIG.Token?.rulerClass ? "The world uses Foundry's core ruler." : "The expected WFRP/core ruler methods are unavailable."
	}), iv.includes(game.system.version) ? Km("dualWielder", av, "Duplicate status deletion filtered; the unique GM retains turn-start cleanup.", {
		status: "unavailable",
		detail: "Actor script collection is unavailable."
	}) : $("dualWielder", "unsupported", "Cleanup is verified for WFRP 10.0.3, 10.1.2 and 10.2.0; inspect this version before enabling.");
}
// src/module/wfrp/folders/hooks.ts
var sv, cv = !1, lv = !1;
function uv() {
	game?.ready && game.user?.isActiveGM && (cv ? lv = !0 : (clearTimeout(sv), sv = setTimeout(() => {
		dv();
	}, 1e3)));
}
async function dv() {
	if (game?.ready && game.user?.isActiveGM && !cv) {
		cv = !0, lv = !1;
		try {
			await Pm();
		} catch (e) {
			console.error(`${t}: WFRP folder cleanup failed.`, e), ui?.notifications?.error(`${t}: WFRP cleanup failed and may be incomplete. See the console for details.`, {
				console: !1,
				permanent: !0
			});
		} finally {
			cv = !1, lv && uv();
		}
	}
}
function fv() {
	for (let e of [
		"Folder",
		"Actor",
		"Item",
		"JournalEntry",
		"Scene",
		"RollTable",
		"Macro",
		"Cards",
		"Playlist"
	]) for (let t of [
		"create",
		"update",
		"delete"
	]) Hooks.on(`${t}${e}`, (e) => {
		let t = e;
		!t.pack && !t.parent && uv();
	});
	Hooks.on("updateSetting", (e) => {
		let t = e;
		(t.key === "core.compendiumConfiguration" || t.key?.startsWith("wfrp4e-compatibility-box.keepWfrp")) && uv();
	}), Hooks.on("updateUser", uv), Hooks.on("userConnected", uv), Hooks.once("ready", uv);
}
// src/module/functions/imported-content/folders.ts
function pv(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
	function s(e) {
		if (e === null) return [];
		let t = a.get(e);
		if (t) return t;
		let n = i.get(e);
		if (!n) return [];
		if (o.has(e)) throw Error(`Cycle in world folder ancestry at ${e}.`);
		o.add(e);
		let r = [...s(n.folder?.id ?? null), n];
		return o.delete(e), a.set(e, r), r;
	}
	let c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of s(e.folderId)) (e.imported ? c : l).add(t.id);
	let u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = s(t.id);
		for (let r of e) u.set(r.id, Math.max(u.get(r.id) ?? 0, e.length)), c.has(t.id) && t.id !== n || l.add(r.id);
	}
	let d = /* @__PURE__ */ new Map(), f = [];
	for (let e of t) {
		if (!e.imported) continue;
		let t = s(e.folderId);
		if (t.some(({ id: e }) => e === n)) continue;
		let i = t.findIndex(({ id: e }) => !l.has(e) && (u.get(e) ?? 0) < r);
		i === -1 ? f.push({
			id: e.id,
			path: t
		}) : d.set(t[i], t.slice(0, i));
	}
	return {
		branches: d,
		documents: f
	};
}
// src/module/functions/imported-content/source.ts
function mv(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function hv(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return mv(n, t);
	let r = e.flags?.core;
	return mv(r?.sourceId, t);
}
// src/module/foundry/imported-content/settings.ts
var gv = "keepImportedContentTidy";
function _v(t) {
	game?.settings.register(e, gv, {
		name: `${e}.Settings.ImportedContent.${gv}.Name`,
		hint: `${e}.Settings.ImportedContent.${gv}.Hint`,
		config: !1,
		default: !1,
		onChange: t,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/imported-content/tidy.ts
var vv = "importedContentRoot";
function yv(e) {
	return e;
}
function bv(e) {
	return e?.ready === !0 && e.user?.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("wfrp4e-compatibility-box", "keepImportedContentTidy") === !0;
}
function xv(e) {
	return e.flags?.[n]?.[vv] === !0;
}
async function Sv(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) !== n && (await e.update({ folder: n }), (e.folder?.id ?? null) !== n)) throw Error(`Could not move ${e.name}.`);
}
async function Cv(e, t) {
	let r = (yv(e).collections.get(t)?.contents ?? []).filter((e) => !e.pack && !e.parent), i = new Map(r.map((e) => [e.id, e])), a = r.map((e) => ({
		id: e.id,
		folderId: e.folder?.id ?? null,
		imported: hv(e, n)
	}));
	if (!a.some((e) => e.imported)) return;
	let o = [...yv(e).folders].filter((e) => e.type === t), s = o.filter(xv), c = s.find((e) => !e.folder) ?? s[0];
	c?.folder && await Sv(c, null);
	let l = CONST.FOLDER_MAX_DEPTH, u = pv(o, a, c?.id, l);
	if (!u.branches.size && !u.documents.length) return;
	async function d(e) {
		let n = await CONFIG.Folder.documentClass.create({
			type: t,
			...e
		});
		if (!n) throw Error(`Could not create ${t} folder ${String(e.name)}.`);
		return o.push(n), n;
	}
	let f = c ?? await d({
		name: "Drowsy's WFRP4e Compatibility Box",
		sorting: "a",
		flags: { "wfrp4e-compatibility-box": { [vv]: !0 } }
	});
	async function p(e) {
		let t = f, n = Math.min(e.length, l - 1);
		for (let r = 0; r < n; r++) {
			let n = e[r], i = r === l - 2 ? e.slice(r).map((e) => e.name).join("/") : n.name;
			t = o.find((e) => e.folder?.id === t.id && e.name === i) ?? await d({
				name: i,
				folder: t.id,
				sorting: n.sorting,
				color: n.color?.toString() ?? null
			});
		}
		return t;
	}
	for (let [e, t] of u.branches) await Sv(e, await p(t));
	for (let { id: e, path: t } of u.documents) await Sv(i.get(e), await p(t));
}
async function wv() {
	let e = game;
	e && bv(e) && await vm(e, async () => {
		if (bv(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await Cv(e, t);
	});
}
// src/module/hooks/imported-content.ts
function Tv(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Ev, Dv = !1, Ov = !1;
function kv() {
	bv(game) && (Dv ? Ov = !0 : (clearTimeout(Ev), Ev = setTimeout(() => void Av(), 1e3)));
}
async function Av() {
	Dv = !0, Ov = !1;
	try {
		await wv();
	} catch (e) {
		console.error(`${r}: Imported content cleanup failed.`, e), ui?.notifications?.error(`${r}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		Dv = !1, Ov && kv();
	}
}
function jv(e) {
	let t = e;
	!t.pack && !t.parent && hv(t, "wfrp4e-compatibility-box") && kv();
}
function Mv() {
	Hooks.once("setup", () => _v(kv)), Hooks.once("ready", kv), Hooks.on("userConnected", kv), Hooks.on("updateUser", kv);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, jv), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && jv(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		let n = e;
		n.type !== "Compendium" && !n.pack && Object.hasOwn(t, "folder") && kv();
	}), Hooks.on("deleteFolder", (e) => {
		let t = e;
		t.type !== "Compendium" && !t.pack && kv();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		let i = e, a = n, o = r;
		if (mv(i.uuid, "wfrp4e-compatibility-box")) for (let e of CONST.FOLDER_DOCUMENT_TYPES) for (let t of [...a[e] ?? [], ...o[e] ?? []]) {
			let e = t._stats;
			t._stats = {
				...Tv(e) ? e : {},
				compendiumSource: i.uuid
			};
		}
	}), Hooks.on("importAdventure", kv);
}
// src/module/hooks/register-module-hooks.ts
function Nv() {
	qs(), Qm(), Hooks.once("setup", () => Tm(uv)), fv(), Mv(), Hooks.once("canvasInit", () => cu("canvasInit")), Hooks.once("ready", () => cu("ready")), Hooks.once("init", () => {
		ov(), ag(), ql(), Nc(), Yl(), Gc(), Rl(), $g(), qm("forgeOwner", n_()), d_(), m_(), eh(), Nh(), Vg(), em(), Jg(), Xg();
	});
}
// src/module/init/index.ts
Nv();

//# sourceMappingURL=wfrp4e-compatibility-box.mjs.map