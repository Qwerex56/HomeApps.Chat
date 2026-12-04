import { A as e, B as t, C as n, D as r, E as i, F as a, G as o, H as s, I as c, K as l, L as u, M as d, N as f, O as p, P as m, R as h, S as g, T as _, U as v, V as y, W as b, a as x, b as S, d as C, f as w, i as T, j as E, k as D, l as O, m as k, o as A, p as j, s as M, t as N, u as P, v as F, w as I, x as L, y as R, z } from "./_plugin-vue_export-helper-Cnf7ZIW1.js";
// \0homeapps-shared:vue-router
var B = globalThis.__HOMEAPPS_SHARED__?.["vue-router"];
if (!B) throw Error("HomeApps does not share vue-router; is this plugin loaded by the HomeApps web app?");
B.default;
var { NavigationFailureType: V, RouterLink: H, RouterView: U, START_LOCATION: W, _decode: ee, _encodeHash: G, _encodeParam: K, _encodePath: q, _encodeQueryKey: J, _encodeQueryValue: te, _parseURL: Y, _shouldHandleLinkClick: X, _stringifyURL: Z, _stripBase: Q, createMemoryHistory: ne, createRouter: $, createRouterMatcher: re, createWebHashHistory: ie, createWebHistory: ae, isNavigationFailure: oe, loadRouteLocation: se, matchedRouteKey: ce, onBeforeRouteLeave: le, onBeforeRouteUpdate: ue, parseQuery: de, routeLocationKey: fe, routerKey: pe, routerViewLocationKey: me, stringifyQuery: he, useLink: ge, useRoute: _e, useRouter: ve, viewDepthKey: ye } = B, be = ["aria-label"], xe = {
	key: 0,
	class: "chat-list__actions"
}, Se = { key: 0 }, Ce = ["onClick"], we = { class: "chat-list__name" }, Te = ["title"], Ee = {
	key: 4,
	class: "chat-list__when"
}, De = {
	key: 1,
	class: "chat-list__assistant"
}, Oe = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "ConversationList",
	props: {
		chat: {},
		conversations: {},
		selectedId: {},
		formatWhen: { type: Function }
	},
	emits: [
		"select",
		"newRoom",
		"newDirect"
	],
	setup(e, { emit: t }) {
		let i = e, a = t, { host: o, titleOf: l, otherOf: f, avatarOf: m, initialOf: v, canRooms: b, canDirect: x, canSettings: S, assistantOn: C, changeSettings: w } = i.chat, T = u(!1);
		async function E(e) {
			T.value = !0;
			try {
				await w({ assistant: e });
			} catch (e) {
				o.notify("error", o.errorMessage(e));
			} finally {
				T.value = !1;
			}
		}
		let D = (e, t) => (t.lastMessageAt ?? t.createdAt).localeCompare(e.lastMessageAt ?? e.createdAt), O = L(() => i.conversations.filter((e) => e.kind === "Household")), k = L(() => i.conversations.filter((e) => e.kind === "Room" && !e.archived).sort(D)), A = L(() => i.conversations.filter((e) => e.kind === "Direct").sort(D)), j = L(() => i.conversations.filter((e) => e.kind === "Room" && e.archived).sort(D)), M = u(!1), N = L(() => [
			{
				key: "home",
				label: null,
				items: O.value
			},
			{
				key: "rooms",
				label: o.t("list.rooms"),
				items: k.value
			},
			{
				key: "direct",
				label: o.t("list.direct"),
				items: A.value
			},
			{
				key: "archived",
				label: null,
				items: M.value ? j.value : []
			}
		].filter((e) => e.items.length));
		return (t, i) => {
			let u = z("Button"), w = z("Avatar"), D = z("Badge"), O = z("ToggleSwitch");
			return c(), I("nav", {
				class: "chat-list",
				"aria-label": s(o).t("list.title")
			}, [
				s(b) || s(x) ? (c(), I("div", xe, [s(b) ? (c(), g(u, {
					key: 0,
					label: s(o).t("room.new"),
					icon: "pi pi-plus",
					size: "small",
					severity: "secondary",
					outlined: "",
					onClick: i[0] ||= (e) => a("newRoom")
				}, null, 8, ["label"])) : n("", !0), s(x) ? (c(), g(u, {
					key: 1,
					label: s(o).t("direct.new"),
					icon: "pi pi-user",
					size: "small",
					severity: "secondary",
					outlined: "",
					onClick: i[1] ||= (e) => a("newDirect")
				}, null, 8, ["label"])) : n("", !0)])) : n("", !0),
				(c(!0), I(R, null, h(N.value, (t) => (c(), I(R, { key: t.key }, [t.label ? (c(), I("h3", Se, y(t.label), 1)) : n("", !0), (c(!0), I(R, null, h(t.items, (t) => (c(), I("button", {
					key: t.id,
					type: "button",
					class: d(["chat-list__item", {
						active: t.id === e.selectedId,
						unread: t.unread > 0
					}]),
					onClick: (e) => a("select", t.id)
				}, [
					t.kind === "Direct" ? (c(), g(w, {
						key: 0,
						image: s(m)(s(f)(t)) ?? void 0,
						label: s(m)(s(f)(t)) ? void 0 : s(v)(s(f)(t)),
						shape: "circle"
					}, null, 8, ["image", "label"])) : (c(), g(w, {
						key: 1,
						icon: t.kind === "Household" ? "pi pi-home" : t.archived ? "pi pi-inbox" : "pi pi-hashtag",
						shape: "circle"
					}, null, 8, ["icon"])),
					_("span", we, y(s(l)(t)), 1),
					t.muted ? (c(), I("i", {
						key: 2,
						class: "pi pi-bell-slash chat-list__muted",
						title: s(o).t("mute.muted"),
						"aria-hidden": "true"
					}, null, 8, Te)) : n("", !0),
					t.unread ? (c(), g(D, {
						key: 3,
						value: t.unread > 99 ? "99+" : t.unread,
						severity: t.muted ? "secondary" : void 0
					}, null, 8, ["value", "severity"])) : t.lastMessageAt ? (c(), I("span", Ee, y(e.formatWhen(t.lastMessageAt)), 1)) : n("", !0)
				], 10, Ce))), 128))], 64))), 128)),
				s(S) ? (c(), I("label", De, [p(O, {
					"model-value": s(C),
					disabled: T.value,
					"onUpdate:modelValue": E
				}, null, 8, ["model-value", "disabled"]), _("span", null, y(s(o).t("assistant.setting")), 1)])) : n("", !0),
				j.value.length ? (c(), I("button", {
					key: 2,
					type: "button",
					class: "chat-list__archive",
					onClick: i[2] ||= (e) => M.value = !M.value
				}, [_("i", {
					class: d(["pi", M.value ? "pi-chevron-up" : "pi-chevron-down"]),
					"aria-hidden": "true"
				}, null, 2), r(" " + y(s(o).t("list.archived", { count: j.value.length })), 1)])) : n("", !0)
			], 8, be);
		};
	}
}), [["__scopeId", "data-v-aa2fc833"]]);
// src/useThread.ts
function ke(e, n, r) {
	let i = t([]), a = u([]), o = u([]), s = u(!1), c = u(!1), l = u(!1), d = u(!1), f = 0, p = Promise.resolve(), m = /* @__PURE__ */ new Set(), h = (e, t) => {
		let n = new Set(e.map((e) => e.id));
		return [...e, ...t.filter((e) => !n.has(e.id))];
	}, g = () => {
		let e = new Set(i.value.map((e) => e.clientMessageId));
		a.value = a.value.filter((t) => !e.has(t.clientMessageId));
	};
	async function _() {
		let t = n.value, c = ++f;
		if (i.value = [], a.value = [], o.value = [], l.value = !1, d.value = !1, m.clear(), t) {
			s.value = !0;
			try {
				let n = await e.value.messages(t);
				if (c !== f) return;
				i.value = n, l.value = n.length === 50;
			} catch (e) {
				if (c !== f) return;
				d.value = !0, r(e);
			} finally {
				c === f && (s.value = !1);
			}
		}
	}
	b(n, _, { immediate: !0 });
	async function v() {
		let t = n.value, a = i.value[0];
		if (!t || !a || !l.value || c.value) return;
		let o = f;
		c.value = !0;
		try {
			let n = await e.value.messages(t, { before: a.id });
			if (o !== f) return;
			let r = new Set(i.value.map((e) => e.id));
			i.value = [...n.filter((e) => !r.has(e.id)), ...i.value], l.value = n.length === 50;
		} catch (e) {
			o === f && r(e);
		} finally {
			c.value = !1;
		}
	}
	function y() {
		return p = p.then(async () => {
			let t = n.value, r = f;
			if (t && !s.value) try {
				for (;;) {
					let n = i.value[i.value.length - 1], a = await e.value.messages(t, n ? { after: n.id } : {});
					if (r !== f) return;
					if (i.value = h(i.value, a), n || (l.value = a.length === 50), !n || a.length < 50) break;
				}
				g();
			} catch {}
		}), p;
	}
	async function x(t) {
		if (!i.value.some((e) => e.id === t)) return;
		let n = f;
		try {
			let r = await e.value.message(t);
			if (n !== f) return;
			i.value = i.value.map((e) => e.id === t ? r : e);
		} catch {}
	}
	function S(e) {
		m.has(e) || (m.add(e), x(e));
	}
	async function C(t) {
		let i = n.value;
		if (!i) return;
		let o = f;
		t.failed = !1;
		try {
			await e.value.send(i, {
				clientMessageId: t.clientMessageId,
				text: t.text,
				attachmentIds: t.attachments.map((e) => e.id),
				replyToId: t.replyTo?.id ?? null
			}), o === f && await y();
		} catch (e) {
			if (o !== f) return;
			let n = a.value.find((e) => e.clientMessageId === t.clientMessageId);
			n && (n.failed = !0), r(e);
		}
	}
	function w(e, t, n) {
		let r = {
			clientMessageId: M(),
			text: e,
			attachments: t,
			replyTo: n,
			sentAt: (/* @__PURE__ */ new Date()).toISOString(),
			failed: !1
		};
		a.value.push(r), C(a.value[a.value.length - 1]);
	}
	let T = (e) => void C(e), E = (e) => {
		a.value = a.value.filter((t) => t.clientMessageId !== e.clientMessageId);
	};
	function D(e) {
		o.value.push({
			id: M(),
			text: e,
			at: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	return {
		messages: i,
		outgoing: a,
		notices: o,
		loading: s,
		loadingOlder: c,
		hasOlder: l,
		failed: d,
		load: _,
		loadOlder: v,
		catchUp: y,
		refresh: x,
		refreshMedia: S,
		send: w,
		retry: T,
		discard: E,
		notice: D
	};
}
// src/MediaGallery.vue?vue&type=script&setup=true&lang.ts
var Ae = ["aria-label"], je = ["src", "poster"], Me = ["src", "alt"], Ne = { class: "chat-gallery__bar" }, Pe = { key: 0 }, Fe = ["href"], Ie = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "MediaGallery",
	props: {
		items: {},
		start: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, o = F(), d = u(r.start), f = L(() => r.items[d.value]), h = (e) => d.value = (d.value + e + r.items.length) % r.items.length;
		function v(e) {
			e.key === "Escape" ? i("close") : e.key === "ArrowLeft" ? h(-1) : e.key === "ArrowRight" && h(1);
		}
		return m(() => window.addEventListener("keydown", v)), a(() => window.removeEventListener("keydown", v)), (t, r) => {
			let a = z("Button");
			return c(), g(S, { to: "body" }, [_("div", {
				class: "chat-gallery",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": s(o).t("media.gallery"),
				onClick: r[3] ||= l((e) => i("close"), ["self"])
			}, [
				f.value ? (c(), I(R, { key: 0 }, [f.value.kind === "Video" ? (c(), I("video", {
					key: f.value.id,
					class: "chat-gallery__media",
					src: f.value.originalUrl ?? void 0,
					poster: f.value.thumbUrl ?? void 0,
					controls: "",
					autoplay: "",
					playsinline: ""
				}, null, 8, je)) : (c(), I("img", {
					key: `i-${f.value.id}`,
					class: "chat-gallery__media",
					src: f.value.previewUrl ?? f.value.originalUrl ?? void 0,
					alt: f.value.description ?? s(o).t("media.photo")
				}, null, 8, Me))], 64)) : n("", !0),
				_("div", Ne, [
					e.items.length > 1 ? (c(), I("span", Pe, y(d.value + 1) + " / " + y(e.items.length), 1)) : n("", !0),
					f.value?.originalUrl ? (c(), I("a", {
						key: 1,
						href: f.value.originalUrl,
						target: "_blank",
						rel: "noopener noreferrer"
					}, y(s(o).t("media.original")), 9, Fe)) : n("", !0),
					p(a, {
						icon: "pi pi-times",
						rounded: "",
						severity: "secondary",
						"aria-label": s(o).t("close"),
						onClick: r[0] ||= (e) => i("close")
					}, null, 8, ["aria-label"])
				]),
				e.items.length > 1 ? (c(), I(R, { key: 1 }, [p(a, {
					class: "chat-gallery__prev",
					icon: "pi pi-chevron-left",
					rounded: "",
					severity: "secondary",
					"aria-label": s(o).t("media.previous"),
					onClick: r[1] ||= (e) => h(-1)
				}, null, 8, ["aria-label"]), p(a, {
					class: "chat-gallery__next",
					icon: "pi pi-chevron-right",
					rounded: "",
					severity: "secondary",
					"aria-label": s(o).t("media.next"),
					onClick: r[2] ||= (e) => h(1)
				}, null, 8, ["aria-label"])], 64)) : n("", !0)
			], 8, Ae)]);
		};
	}
}), [["__scopeId", "data-v-f00cc410"]]);
// src/mention.ts
function Le(e, t) {
	let n = e.slice(0, t), r = /(^|[^\p{L}\p{N}_@])@([\p{L}\p{N}_]*)$/u.exec(n);
	if (!r) return null;
	let i = r[2] ?? "";
	return {
		start: t - i.length - 1,
		query: i
	};
}
function Re(e, t, n, r) {
	let i = `@${r} `, a = e.slice(n).replace(/^[\p{L}\p{N}_]*/u, "");
	return {
		text: e.slice(0, t.start) + i + a.replace(/^ /, ""),
		caret: t.start + i.length
	};
}
var ze = (e) => e.type.startsWith("video/"), Be = (e) => e.type.startsWith("image/");
function Ve(e) {
	return new Promise((t) => {
		let n = URL.createObjectURL(e), r = document.createElement("video"), i = (e) => {
			URL.revokeObjectURL(n), t(e);
		};
		r.preload = "metadata", r.onloadedmetadata = () => i(Number.isFinite(r.duration) ? r.duration : null), r.onerror = () => i(null), r.src = n;
	});
}
async function He(e, t = Ve) {
	if (!Be(e) && !ze(e)) return "unsupported";
	if (e.size > 20971520) return "tooLarge";
	if (ze(e)) {
		let n = await t(e);
		if (n !== null && n > 30.5) return "tooLong";
	}
	return null;
}
function Ue(e) {
	switch (e) {
		case "attachment.too_large": return "tooLarge";
		case "attachment.too_long": return "tooLong";
		case "attachment.unsupported":
		case "attachment.unreadable": return "unsupported";
		default: return null;
	}
}
// src/MessageComposer.vue?vue&type=script&setup=true&lang.ts
var We = { class: "chat-composer" }, Ge = {
	key: 0,
	class: "chat-composer__context"
}, Ke = {
	key: 1,
	class: "chat-composer__context"
}, qe = {
	key: 2,
	class: "chat-composer__uploads"
}, Je = { class: "chat-upload__preview" }, Ye = ["src"], Xe = ["aria-valuenow"], Ze = {
	key: 0,
	class: "chat-upload__problem"
}, Qe = {
	key: 1,
	class: "chat-upload__note"
}, $e = { class: "chat-composer__row" }, et = 4e3, tt = "Jarvis", nt = 3e3, rt = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "MessageComposer",
	props: {
		api: {},
		hub: {},
		replyTo: {},
		editing: {},
		nameOf: { type: Function },
		assistant: { type: Boolean }
	},
	emits: [
		"send",
		"save",
		"cancelReply",
		"cancelEdit",
		"typing"
	],
	setup(e, { emit: t }) {
		let i = e, o = t, m = F(), v = u(""), x = u(0), S = L(() => {
			if (!i.assistant || i.editing) return null;
			let e = Le(v.value, x.value);
			return e && tt.toLowerCase().startsWith(e.query.toLowerCase()) ? e : null;
		});
		function C() {
			let e = N();
			if (!S.value || !e) return;
			let t = Re(v.value, S.value, x.value, tt);
			v.value = t.text, x.value = t.caret, E(() => {
				e.focus(), e.setSelectionRange(t.caret, t.caret);
			});
		}
		let T = () => x.value = N()?.selectionStart ?? v.value.length, D = u([]), O = u(null), k = u(null), j = u(null), N = () => O.value?.$el ?? null, B = L(() => D.value.some((e) => e.state === "uploading" || e.state === "processing")), V = L(() => D.value.filter((e) => e.state === "ready" && e.attachment)), H = L(() => B.value ? !1 : i.editing ? v.value.trim().length > 0 : v.value.trim().length > 0 || V.value.length > 0);
		b(() => i.editing, (e, t) => {
			e ? v.value = e.text ?? "" : t && (v.value = ""), E(() => N()?.focus());
		}), b(() => i.replyTo, (e) => e && void E(() => N()?.focus()));
		let U = (e) => m.t(`upload.${e ?? "failed"}`);
		async function W(e) {
			if (e) for (let t of [...e]) {
				if (D.value.length >= 10) {
					m.notify("warn", m.t("upload.tooMany", { count: 10 }));
					break;
				}
				let e = {
					key: M(),
					name: t.name,
					video: ze(t),
					localUrl: t.type.startsWith("image/") ? URL.createObjectURL(t) : null,
					progress: 0,
					state: "uploading",
					problem: null,
					attachment: null,
					abort: new AbortController()
				};
				D.value.push(e), ee(D.value[D.value.length - 1], t);
			}
		}
		async function ee(e, t) {
			let n = await He(t);
			if (n) e.state = "failed", e.problem = U(n);
			else try {
				G(e, await i.api.upload(t, (t) => e.progress = t, e.abort.signal));
			} catch (t) {
				if (e.abort.signal.aborted) return;
				e.state = "failed";
				let n = A(t);
				e.problem = n === "chat.storage_full" ? m.t("upload.storageFull") : Ue(n) ? U(Ue(n)) : m.errorMessage(t);
			}
		}
		function G(e, t) {
			e.attachment = t, t.status === "Failed" ? (e.state = "failed", e.problem = U(Ue(t.failureCode))) : e.state = t.status === "Pending" ? "processing" : "ready";
		}
		async function K(e) {
			if (e.attachment) try {
				G(e, await i.api.attachment(e.attachment.id));
			} catch {}
		}
		w(i.hub, "AttachmentChanged", (e) => {
			let t = D.value.find((t) => t.attachment?.id === e.attachmentId);
			t && K(t);
		});
		let q = setInterval(() => D.value.filter((e) => e.state === "processing").forEach((e) => void K(e)), nt);
		function J(e) {
			e.localUrl && URL.revokeObjectURL(e.localUrl);
		}
		function te(e) {
			e.abort.abort(), J(e), D.value = D.value.filter((t) => t.key !== e.key);
		}
		a(() => {
			clearInterval(q), D.value.forEach((e) => {
				e.abort.abort(), J(e);
			});
		});
		function Y() {
			if (!H.value) return;
			let e = v.value.trim();
			i.editing ? o("save", e) : (o("send", e || null, V.value.map((e) => e.attachment)), D.value.forEach(J), D.value = [], v.value = "");
		}
		let X = 0;
		function Z() {
			T();
			let e = Date.now();
			i.editing || e - X < 3e3 || !v.value || (X = e, o("typing"));
		}
		function Q(e) {
			if (e.key === "Tab" && S.value) {
				e.preventDefault(), C();
				return;
			}
			if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
				e.preventDefault(), Y();
				return;
			}
			if (e.key === "Escape") {
				i.editing ? o("cancelEdit") : i.replyTo && o("cancelReply");
				return;
			}
			let t = (e.ctrlKey || e.metaKey) && !e.altKey ? {
				b: "**",
				i: "_"
			}[e.key.toLowerCase()] : void 0, n = N();
			if (!t || !n) return;
			e.preventDefault();
			let r = P(v.value, n.selectionStart, n.selectionEnd, t);
			v.value = r.text, E(() => n.setSelectionRange(r.start, r.end));
		}
		function ne(e) {
			let t = e.target;
			W(t.files), t.value = "";
		}
		function $(e) {
			!i.editing && e.clipboardData?.files.length && (e.preventDefault(), W(e.clipboardData.files));
		}
		return (t, i) => {
			let a = z("Button"), u = z("ProgressSpinner"), b = z("Textarea");
			return c(), I("div", We, [
				e.editing ? (c(), I("div", Ge, [
					i[5] ||= _("i", {
						class: "pi pi-pencil",
						"aria-hidden": "true"
					}, null, -1),
					_("span", null, y(s(m).t("composer.editing")), 1),
					p(a, {
						icon: "pi pi-times",
						text: "",
						rounded: "",
						size: "small",
						severity: "secondary",
						"aria-label": s(m).t("cancel"),
						onClick: i[0] ||= (e) => o("cancelEdit")
					}, null, 8, ["aria-label"])
				])) : e.replyTo ? (c(), I("div", Ke, [
					i[6] ||= _("i", {
						class: "pi pi-reply",
						"aria-hidden": "true"
					}, null, -1),
					_("span", null, [_("strong", null, y(e.nameOf(e.replyTo.authorId)), 1), r(" " + y(e.replyTo.text || s(m).t("media.count", { count: e.replyTo.attachments.length })), 1)]),
					p(a, {
						icon: "pi pi-times",
						text: "",
						rounded: "",
						size: "small",
						severity: "secondary",
						"aria-label": s(m).t("cancel"),
						onClick: i[1] ||= (e) => o("cancelReply")
					}, null, 8, ["aria-label"])
				])) : n("", !0),
				D.value.length ? (c(), I("ul", qe, [(c(!0), I(R, null, h(D.value, (e) => (c(), I("li", {
					key: e.key,
					class: d(`chat-upload chat-upload--${e.state}`)
				}, [
					_("div", Je, [
						e.attachment?.thumbUrl || e.localUrl ? (c(), I("img", {
							key: 0,
							src: e.attachment?.thumbUrl ?? e.localUrl ?? void 0,
							alt: ""
						}, null, 8, Ye)) : (c(), I("i", {
							key: 1,
							class: d(["pi", e.video ? "pi-video" : "pi-image"]),
							"aria-hidden": "true"
						}, null, 2)),
						e.state === "processing" ? (c(), g(u, {
							key: 2,
							class: "chat-upload__spinner",
							"stroke-width": "6"
						})) : n("", !0),
						e.state === "uploading" ? (c(), I("div", {
							key: 3,
							class: "chat-upload__bar",
							role: "progressbar",
							"aria-valuenow": Math.round(e.progress * 100)
						}, [_("div", { style: f({ width: `${Math.round(e.progress * 100)}%` }) }, null, 4)], 8, Xe)) : n("", !0)
					]),
					e.state === "failed" ? (c(), I("p", Ze, y(e.problem), 1)) : e.state === "processing" ? (c(), I("p", Qe, y(s(m).t("upload.processing")), 1)) : n("", !0),
					p(a, {
						class: "chat-upload__remove",
						icon: "pi pi-times",
						rounded: "",
						size: "small",
						severity: "secondary",
						"aria-label": s(m).t("upload.remove", { name: e.name }),
						onClick: (t) => te(e)
					}, null, 8, ["aria-label", "onClick"])
				], 2))), 128))])) : n("", !0),
				_("div", $e, [
					e.editing ? n("", !0) : (c(), I(R, { key: 0 }, [
						_("input", {
							ref_key: "fileInput",
							ref: k,
							type: "file",
							accept: "image/*,video/*",
							multiple: "",
							hidden: "",
							onChange: ne
						}, null, 544),
						_("input", {
							ref_key: "cameraInput",
							ref: j,
							type: "file",
							accept: "image/*,video/*",
							capture: "environment",
							hidden: "",
							onChange: ne
						}, null, 544),
						p(a, {
							icon: "pi pi-paperclip",
							text: "",
							rounded: "",
							severity: "secondary",
							"aria-label": s(m).t("composer.attach"),
							onClick: i[2] ||= (e) => k.value?.click()
						}, null, 8, ["aria-label"]),
						p(a, {
							class: "chat-composer__camera",
							icon: "pi pi-camera",
							text: "",
							rounded: "",
							severity: "secondary",
							"aria-label": s(m).t("composer.camera"),
							onClick: i[3] ||= (e) => j.value?.click()
						}, null, 8, ["aria-label"])
					], 64)),
					S.value ? (c(), I("button", {
						key: 1,
						type: "button",
						class: "chat-composer__mention",
						onMousedown: l(C, ["prevent"])
					}, [
						i[7] ||= _("i", {
							class: "pi pi-sparkles",
							"aria-hidden": "true"
						}, null, -1),
						r(" @" + y(tt) + " "),
						_("span", null, y(s(m).t("assistant.mentionHint")), 1)
					], 32)) : n("", !0),
					p(b, {
						ref_key: "field",
						ref: O,
						modelValue: v.value,
						"onUpdate:modelValue": i[4] ||= (e) => v.value = e,
						class: "chat-composer__field",
						rows: "1",
						"auto-resize": "",
						maxlength: et,
						placeholder: s(m).t("composer.placeholder"),
						"aria-label": s(m).t("composer.placeholder"),
						onKeydown: Q,
						onInput: Z,
						onClick: T,
						onKeyup: T,
						onPaste: $
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					]),
					p(a, {
						icon: e.editing ? "pi pi-check" : "pi pi-send",
						rounded: "",
						disabled: !H.value,
						"aria-label": s(m).t(e.editing ? "save" : "composer.send"),
						onClick: Y
					}, null, 8, [
						"icon",
						"disabled",
						"aria-label"
					])
				])
			]);
		};
	}
}), [["__scopeId", "data-v-d09c1cfd"]]), it = ["aria-label"], at = { class: "chat-card__line" }, ot = { class: "chat-card__text" }, st = { class: "chat-card__status" }, ct = {
	key: 0,
	class: "chat-card__decide"
}, lt = {
	key: 0,
	class: "chat-card__until"
}, ut = {
	key: 1,
	class: "chat-card__until"
}, dt = {
	key: 2,
	class: "chat-card__until"
}, ft = {
	key: 3,
	class: "chat-card__until"
}, pt = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "ActionCard",
	props: {
		actions: {},
		canDecide: { type: Boolean },
		canApprove: { type: Boolean },
		time: { type: Function }
	},
	emits: ["decide"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = F(), o = u(null), l = u(!0), f = {
			Done: "pi pi-check-circle",
			Failed: "pi pi-times-circle",
			NeedsConfirmation: "pi pi-question-circle",
			Denied: "pi pi-ban",
			Expired: "pi pi-clock",
			NeedsApproval: "pi pi-question-circle",
			Approved: "pi pi-check-circle",
			Rejected: "pi pi-ban",
			Superseded: "pi pi-clock"
		}, m = (e) => e.status === "NeedsConfirmation" && e.confirmBy && Date.parse(e.confirmBy) < Date.now() ? "Expired" : e.status, g = (e) => e === "NeedsConfirmation" || e === "NeedsApproval";
		function v(e, t) {
			e.confirmationId && (o.value = e.confirmationId, l.value = t, i("decide", e.confirmationId, t, () => o.value = null));
		}
		return b(() => r.actions.map((e) => e.status).join(), () => {
			let e = r.actions.find((e) => e.confirmationId === o.value);
			e && g(e.status) || (o.value = null);
		}), (t, i) => {
			let u = z("Button");
			return c(), I("ul", {
				class: "chat-card",
				"aria-label": s(a).t("assistant.actions")
			}, [(c(!0), I(R, null, h(r.actions, (t, r) => (c(), I("li", {
				key: t.confirmationId ?? r,
				class: d(`chat-card__line--${m(t)}`)
			}, [_("div", at, [
				_("i", {
					class: d(f[m(t)] ?? "pi pi-circle"),
					"aria-hidden": "true"
				}, null, 2),
				_("span", ot, y(t.description), 1),
				_("span", st, y(s(a).t(`assistant.status.${m(t)}`)), 1)
			]), m(t) === "NeedsConfirmation" && e.canDecide || m(t) === "NeedsApproval" && e.canApprove && t.requestedAt ? (c(), I("div", ct, [
				p(u, {
					label: s(a).t(t.status === "NeedsApproval" ? "assistant.approve" : "assistant.confirm"),
					size: "small",
					loading: o.value === t.confirmationId && l.value,
					onClick: (e) => v(t, !0)
				}, null, 8, [
					"label",
					"loading",
					"onClick"
				]),
				p(u, {
					label: s(a).t(t.status === "NeedsApproval" ? "assistant.reject" : "assistant.cancel"),
					size: "small",
					severity: "secondary",
					loading: o.value === t.confirmationId && !l.value,
					disabled: o.value === t.confirmationId,
					onClick: (e) => v(t, !1)
				}, null, 8, [
					"label",
					"loading",
					"disabled",
					"onClick"
				]),
				t.confirmBy ? (c(), I("span", lt, y(s(a).t("assistant.until", { time: e.time(t.confirmBy) })), 1)) : n("", !0)
			])) : m(t) === "NeedsConfirmation" ? (c(), I("p", ut, y(s(a).t("assistant.waitsForAsker")), 1)) : m(t) === "NeedsApproval" ? (c(), I("p", dt, y(s(a).t(t.requestedAt ? "assistant.waitsForAdmin" : "assistant.approveInPanel")), 1)) : m(t) === "Expired" ? (c(), I("p", ft, y(s(a).t("assistant.expired")), 1)) : n("", !0)], 2))), 128))], 8, it);
		};
	}
}), [["__scopeId", "data-v-474fd90b"]]), mt = { class: "chat-message__avatar" }, ht = { class: "chat-message__body" }, gt = {
	key: 0,
	class: "chat-message__author"
}, _t = { class: "chat-message__row" }, vt = {
	key: 0,
	class: "chat-message__quote"
}, yt = { key: 0 }, bt = ["aria-label", "onClick"], xt = ["src", "alt"], St = {
	key: 0,
	class: "chat-message__play"
}, Ct = ["innerHTML"], wt = { class: "chat-message__meta" }, Tt = { key: 0 }, Et = { key: 1 }, Dt = {
	key: 2,
	class: "chat-message__reactions"
}, Ot = [
	"title",
	"disabled",
	"onClick"
], kt = {
	key: 3,
	class: "chat-message__seen"
}, At = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "MessageItem",
	props: {
		message: {},
		mine: { type: Boolean },
		lead: { type: Boolean },
		showAuthor: { type: Boolean },
		userId: {},
		time: {},
		nameOf: { type: Function },
		avatarOf: { type: Function },
		canAct: { type: Boolean },
		canReact: { type: Boolean },
		canApprove: { type: Boolean },
		seen: { type: Boolean },
		timeOf: { type: Function }
	},
	emits: [
		"menu",
		"react",
		"media",
		"stale",
		"decide"
	],
	setup(e, { emit: t }) {
		let i = e, a = t, o = F(), l = L(() => i.message.text ? O(i.message.text) : ""), u = L(() => i.message.attachments.filter((e) => e.thumbUrl || e.originalUrl)), p = L(() => i.message.replyTo), m = L(() => {
			let e = p.value;
			return e ? e.visible ? e.deleted ? o.t("message.deleted") : e.text || o.t("media.count", { count: e.attachments }) : o.t("quote.hidden") : "";
		}), v = (e) => u.value.length === 1 && e.width && e.height ? `${e.width} / ${e.height}` : "1 / 1", b = L(() => i.message.authorKind === "Assistant"), x = L(() => b.value && !!i.userId && p.value?.authorId === i.userId), S = (e) => e.map((e) => i.nameOf(e)).join(", ");
		return (t, i) => {
			let C = z("Avatar"), w = z("Button");
			return c(), I("div", { class: d(["chat-message", {
				"chat-message--mine": e.mine,
				"chat-message--lead": e.lead
			}]) }, [_("div", mt, [e.lead && b.value ? (c(), g(C, {
				key: 0,
				icon: "pi pi-sparkles",
				shape: "circle",
				class: "chat-message__assistant"
			})) : e.lead && !e.mine ? (c(), g(C, {
				key: 1,
				image: e.avatarOf(e.message.authorId) ?? void 0,
				label: e.avatarOf(e.message.authorId) ? void 0 : e.nameOf(e.message.authorId).charAt(0).toUpperCase(),
				shape: "circle"
			}, null, 8, ["image", "label"])) : n("", !0)]), _("div", ht, [
				e.lead && e.showAuthor && !e.mine ? (c(), I("div", gt, y(e.nameOf(e.message.authorId)), 1)) : n("", !0),
				_("div", _t, [_("div", { class: d(["chat-message__bubble", { "chat-message__bubble--deleted": e.message.deleted }]) }, [e.message.deleted ? (c(), I(R, { key: 0 }, [r(y(s(o).t("message.deleted")), 1)], 64)) : (c(), I(R, { key: 1 }, [
					p.value ? (c(), I("div", vt, [p.value.visible && p.value.authorId ? (c(), I("strong", yt, y(e.nameOf(p.value.authorId)), 1)) : n("", !0), _("span", null, y(m.value), 1)])) : n("", !0),
					u.value.length ? (c(), I("div", {
						key: 1,
						class: d(["chat-message__media", `chat-message__media--${Math.min(u.value.length, 3)}`])
					}, [(c(!0), I(R, null, h(u.value, (e, t) => (c(), I("button", {
						key: e.id,
						type: "button",
						class: "chat-message__thumb",
						style: f({ aspectRatio: v(e) }),
						"aria-label": s(o).t(e.kind === "Video" ? "media.openVideo" : "media.openPhoto"),
						onClick: (e) => a("media", u.value, t)
					}, [_("img", {
						src: e.thumbUrl ?? void 0,
						alt: e.description ?? "",
						loading: "lazy",
						onError: i[0] ||= (e) => a("stale")
					}, null, 40, xt), e.kind === "Video" ? (c(), I("span", St, [...i[3] ||= [_("i", {
						class: "pi pi-play",
						"aria-hidden": "true"
					}, null, -1)]])) : n("", !0)], 12, bt))), 128))], 2)) : n("", !0),
					l.value ? (c(), I("div", {
						key: 2,
						class: "chat-message__text",
						innerHTML: l.value
					}, null, 8, Ct)) : n("", !0)
				], 64)), _("div", wt, [
					e.message.sentVia === "Mcp" && !e.message.deleted ? (c(), I("span", Tt, y(s(o).t("message.viaAssistant")) + " · ", 1)) : n("", !0),
					e.message.editedAt && !e.message.deleted ? (c(), I("span", Et, y(s(o).t("message.edited")) + " · ", 1)) : n("", !0),
					r(y(e.time), 1)
				])], 2), e.canAct && !e.message.deleted ? (c(), g(w, {
					key: 0,
					class: "chat-message__more",
					icon: "pi pi-ellipsis-h",
					text: "",
					rounded: "",
					size: "small",
					severity: "secondary",
					"aria-label": s(o).t("message.actions"),
					onClick: i[1] ||= (e) => a("menu", e)
				}, null, 8, ["aria-label"])) : n("", !0)]),
				e.message.actions.length && !e.message.deleted ? (c(), g(pt, {
					key: 1,
					actions: e.message.actions,
					"can-decide": x.value,
					"can-approve": e.canApprove,
					time: e.timeOf,
					onDecide: i[2] ||= (e, t, n) => a("decide", e, t, n)
				}, null, 8, [
					"actions",
					"can-decide",
					"can-approve",
					"time"
				])) : n("", !0),
				e.message.reactions.length && !e.message.deleted ? (c(), I("div", Dt, [(c(!0), I(R, null, h(e.message.reactions, (t) => (c(), I("button", {
					key: t.emoji,
					type: "button",
					class: d({ active: !!e.userId && t.userIds.includes(e.userId) }),
					title: S(t.userIds),
					disabled: !e.canReact,
					onClick: (n) => a("react", t.emoji, !!e.userId && t.userIds.includes(e.userId))
				}, [r(y(t.emoji) + " ", 1), _("span", null, y(t.userIds.length), 1)], 10, Ot))), 128))])) : n("", !0),
				e.seen ? (c(), I("div", kt, [i[4] ||= _("i", {
					class: "pi pi-check",
					"aria-hidden": "true"
				}, null, -1), r(" " + y(s(o).t("message.seen")), 1)])) : n("", !0)
			])], 2);
		};
	}
}), [["__scopeId", "data-v-b59a87cc"]]), jt = { class: "chat-picker" }, Mt = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "MemberPicker",
	props: /*@__PURE__*/ e({ members: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		function n(e) {
			t.value = t.value.includes(e) ? t.value.filter((t) => t !== e) : [...t.value, e];
		}
		return (r, i) => {
			let a = z("Checkbox"), o = z("Avatar");
			return c(), I("ul", jt, [(c(!0), I(R, null, h(e.members, (e) => (c(), I("li", { key: e.userId }, [_("label", null, [
				p(a, {
					"model-value": t.value.includes(e.userId),
					binary: "",
					"onUpdate:modelValue": (t) => n(e.userId)
				}, null, 8, ["model-value", "onUpdate:modelValue"]),
				p(o, {
					image: e.avatarUrl ?? void 0,
					label: e.avatarUrl ? void 0 : e.name.charAt(0).toUpperCase(),
					shape: "circle"
				}, null, 8, ["image", "label"]),
				_("span", null, y(e.name), 1)
			])]))), 128))]);
		};
	}
}), [["__scopeId", "data-v-a6c6a27e"]]), Nt = {
	key: 0,
	class: "chat-room-dialog__field"
}, Pt = { class: "chat-room-dialog__field" }, Ft = {
	key: 1,
	class: "chat-room-dialog__empty"
}, It = { class: "chat-room-dialog__actions" }, Lt = 60, Rt = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "RoomDialog",
	props: {
		mode: {},
		members: {},
		busy: { type: Boolean }
	},
	emits: ["submit", "close"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = F(), d = u(""), f = u([]), m = L(() => r.mode === "add" ? f.value.length > 0 : d.value.trim().length > 0);
		function h() {
			m.value && !r.busy && i("submit", d.value.trim(), f.value);
		}
		return (t, r) => {
			let u = z("InputText"), v = z("Button"), b = z("Dialog");
			return c(), g(b, {
				visible: "",
				modal: "",
				header: s(a).t(e.mode === "create" ? "room.new" : "room.addPeople"),
				style: {
					width: "24rem",
					maxWidth: "95vw"
				},
				"onUpdate:visible": r[3] ||= (e) => i("close")
			}, {
				default: o(() => [_("form", {
					class: "chat-room-dialog",
					onSubmit: l(h, ["prevent"])
				}, [
					e.mode === "create" ? (c(), I("label", Nt, [_("span", null, y(s(a).t("room.name")), 1), p(u, {
						modelValue: d.value,
						"onUpdate:modelValue": r[0] ||= (e) => d.value = e,
						maxlength: Lt,
						autofocus: ""
					}, null, 8, ["modelValue"])])) : n("", !0),
					_("div", Pt, [_("span", null, y(s(a).t("room.people")), 1), e.members.length ? (c(), g(Mt, {
						key: 0,
						modelValue: f.value,
						"onUpdate:modelValue": r[1] ||= (e) => f.value = e,
						members: e.members
					}, null, 8, ["modelValue", "members"])) : (c(), I("p", Ft, y(s(a).t("room.nobodyToAdd")), 1))]),
					_("div", It, [p(v, {
						type: "button",
						label: s(a).t("cancel"),
						severity: "secondary",
						text: "",
						onClick: r[2] ||= (e) => i("close")
					}, null, 8, ["label"]), p(v, {
						type: "submit",
						label: s(a).t(e.mode === "create" ? "create" : "add"),
						disabled: !m.value,
						loading: e.busy
					}, null, 8, [
						"label",
						"disabled",
						"loading"
					])])
				], 32)]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__scopeId", "data-v-cd6c8d45"]]), zt = { class: "chat-room" }, Bt = { class: "chat-room__people" }, Vt = { class: "chat-room__person" }, Ht = {
	key: 2,
	class: "chat-room__danger"
}, Ut = { key: 0 }, Wt = { key: 1 }, Gt = { class: "chat-room__buttons" }, Kt = { class: "chat-room__buttons" }, qt = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "RoomPanel",
	props: {
		conversation: {},
		chat: {}
	},
	emits: ["close", "left"],
	setup(e, { emit: t }) {
		let i = e, a = t, { host: d, userId: f, nameOf: m, avatarOf: v, initialOf: x, canRooms: S } = i.chat, C = L(() => i.conversation.keeperId === f.value), w = L(() => !i.conversation.archived), T = L(() => i.conversation.participantIds.filter((e) => e !== f.value)), E = L(() => (i.chat.members.data.value ?? []).filter((e) => !i.conversation.participantIds.includes(e.userId))), D = u(!1);
		async function O(e, t) {
			D.value = !0;
			try {
				await e(i.chat.api.value), t?.();
			} catch (e) {
				d.notify("error", d.errorMessage(e));
			} finally {
				D.value = !1, i.chat.refreshConversations();
			}
		}
		let k = u(i.conversation.name ?? "");
		b(() => i.conversation.name, (e) => k.value = e ?? "");
		let A = L(() => k.value.trim().length > 0 && k.value.trim() !== i.conversation.name), j = () => A.value && O((e) => e.renameRoom(i.conversation.id, k.value.trim())), M = u(!1), N = (e) => O((t) => t.addParticipants(i.conversation.id, e), () => M.value = !1), P = (e) => O((t) => t.removeParticipant(i.conversation.id, e)), F = u(!1), B = u(null), V = L(() => C.value && T.value.length > 0), H = L(() => T.value.map((e) => ({
			id: e,
			name: m(e)
		}))), U = () => O((e) => e.leaveRoom(i.conversation.id, V.value ? B.value : null), () => a("left")), W = u(!1), ee = () => O((e) => e.archiveRoom(i.conversation.id), () => W.value = !1);
		return (t, i) => {
			let u = z("Message"), b = z("InputText"), O = z("Button"), L = z("Avatar"), G = z("Tag"), K = z("Select"), q = z("Drawer");
			return c(), g(q, {
				visible: "",
				position: "right",
				header: e.conversation.name ?? "",
				class: "chat-room-drawer",
				"onUpdate:visible": i[9] ||= (e) => a("close")
			}, {
				default: o(() => [_("div", zt, [
					e.conversation.archived ? (c(), g(u, {
						key: 0,
						severity: "secondary",
						closable: !1
					}, {
						default: o(() => [r(y(s(d).t("room.archivedNote")), 1)]),
						_: 1
					})) : n("", !0),
					C.value && w.value ? (c(), I("form", {
						key: 1,
						class: "chat-room__rename",
						onSubmit: l(j, ["prevent"])
					}, [_("label", null, [_("span", null, y(s(d).t("room.name")), 1), p(b, {
						modelValue: k.value,
						"onUpdate:modelValue": i[0] ||= (e) => k.value = e,
						maxlength: "60"
					}, null, 8, ["modelValue"])]), p(O, {
						type: "submit",
						label: s(d).t("save"),
						disabled: !A.value,
						loading: D.value
					}, null, 8, [
						"label",
						"disabled",
						"loading"
					])], 32)) : n("", !0),
					_("section", null, [
						_("h3", null, y(s(d).t("room.participants", { count: e.conversation.participantIds.length })), 1),
						_("ul", Bt, [(c(!0), I(R, null, h(e.conversation.participantIds, (t) => (c(), I("li", { key: t }, [
							p(L, {
								image: s(v)(t) ?? void 0,
								label: s(v)(t) ? void 0 : s(x)(t),
								shape: "circle"
							}, null, 8, ["image", "label"]),
							_("span", Vt, [r(y(s(m)(t)), 1), t === s(f) ? (c(), I(R, { key: 0 }, [r(" (" + y(s(d).t("you")) + ")", 1)], 64)) : n("", !0)]),
							t === e.conversation.keeperId ? (c(), g(G, {
								key: 0,
								value: s(d).t("room.keeper"),
								severity: "secondary"
							}, null, 8, ["value"])) : C.value && w.value ? (c(), g(O, {
								key: 1,
								icon: "pi pi-user-minus",
								text: "",
								rounded: "",
								size: "small",
								severity: "secondary",
								"aria-label": s(d).t("room.remove", { name: s(m)(t) }),
								disabled: D.value,
								onClick: (e) => P(t)
							}, null, 8, [
								"aria-label",
								"disabled",
								"onClick"
							])) : n("", !0)
						]))), 128))]),
						s(S) && w.value ? (c(), g(O, {
							key: 0,
							label: s(d).t("room.addPeople"),
							icon: "pi pi-user-plus",
							severity: "secondary",
							outlined: "",
							size: "small",
							onClick: i[1] ||= (e) => M.value = !0
						}, null, 8, ["label"])) : n("", !0)
					]),
					e.conversation.participantIds.includes(s(f) ?? "") ? (c(), I("section", Ht, [F.value ? (c(), I(R, { key: 0 }, [V.value ? (c(), I("label", Ut, [_("span", null, y(s(d).t("room.successor")), 1), p(K, {
						modelValue: B.value,
						"onUpdate:modelValue": i[2] ||= (e) => B.value = e,
						options: H.value,
						"option-label": "name",
						"option-value": "id",
						placeholder: s(d).t("room.successorPlaceholder")
					}, null, 8, [
						"modelValue",
						"options",
						"placeholder"
					])])) : (c(), I("p", Wt, y(s(d).t(T.value.length ? "room.leaveConfirm" : "room.leaveLastConfirm")), 1)), _("div", Gt, [p(O, {
						label: s(d).t("cancel"),
						severity: "secondary",
						text: "",
						onClick: i[3] ||= (e) => F.value = !1
					}, null, 8, ["label"]), p(O, {
						label: s(d).t("room.leave"),
						severity: "danger",
						disabled: V.value && !B.value,
						loading: D.value,
						onClick: U
					}, null, 8, [
						"label",
						"disabled",
						"loading"
					])])], 64)) : W.value ? (c(), I(R, { key: 1 }, [_("p", null, y(s(d).t("room.archiveConfirm")), 1), _("div", Kt, [p(O, {
						label: s(d).t("cancel"),
						severity: "secondary",
						text: "",
						onClick: i[4] ||= (e) => W.value = !1
					}, null, 8, ["label"]), p(O, {
						label: s(d).t("room.archive"),
						severity: "danger",
						loading: D.value,
						onClick: ee
					}, null, 8, ["label", "loading"])])], 64)) : (c(), I(R, { key: 2 }, [p(O, {
						label: s(d).t("room.leave"),
						icon: "pi pi-sign-out",
						severity: "danger",
						outlined: "",
						size: "small",
						onClick: i[5] ||= (e) => F.value = !0
					}, null, 8, ["label"]), C.value && w.value ? (c(), g(O, {
						key: 0,
						label: s(d).t("room.archive"),
						icon: "pi pi-inbox",
						severity: "secondary",
						outlined: "",
						size: "small",
						onClick: i[6] ||= (e) => W.value = !0
					}, null, 8, ["label"])) : n("", !0)], 64))])) : n("", !0)
				]), M.value ? (c(), g(Rt, {
					key: 0,
					mode: "add",
					members: E.value,
					busy: D.value,
					onSubmit: i[7] ||= (e, t) => N(t),
					onClose: i[8] ||= (e) => M.value = !1
				}, null, 8, ["members", "busy"])) : n("", !0)]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__scopeId", "data-v-02583563"]]), Jt = ["aria-label"], Yt = { class: "chat-pane__header" }, Xt = { class: "chat-pane__title" }, Zt = { key: 0 }, Qt = {
	key: 0,
	class: "chat-pane__loading"
}, $t = {
	key: 0,
	class: "chat-pane__older"
}, en = {
	key: 1,
	class: "chat-pane__note"
}, tn = {
	key: 2,
	class: "chat-pane__note"
}, nn = {
	key: 3,
	class: "chat-pane__note"
}, rn = {
	key: 0,
	class: "chat-pane__day"
}, an = {
	key: 1,
	class: "chat-pane__new"
}, on = {
	key: 2,
	class: "chat-pane__notice"
}, sn = { class: "chat-outgoing__bubble" }, cn = {
	key: 0,
	class: "chat-outgoing__media"
}, ln = ["src"], un = ["innerHTML"], dn = { class: "chat-outgoing__state" }, fn = {
	key: 4,
	class: "chat-pane__typing",
	"aria-live": "polite"
}, pn = {
	key: 2,
	class: "chat-pane__readonly"
}, mn = { class: "chat-reactions" }, hn = ["aria-label", "onClick"], gn = { class: "chat-pane__confirm" }, _n = 288e5, vn = 80, yn = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "ConversationPane",
	props: {
		chat: {},
		hub: {},
		conversation: {},
		typing: {},
		phone: { type: Boolean }
	},
	emits: ["back", "left"],
	setup(e, { emit: t }) {
		let l = e, f = t, { host: v, api: x, userId: S, nameOf: C, avatarOf: T, initialOf: D, otherOf: A, titleOf: M, canWrite: N, canModerate: P, assistantOn: F } = l.chat, B = j(), V = [
			"👍",
			"❤️",
			"😂",
			"😮",
			"😢",
			"🎉"
		], H = L(() => l.conversation.id), U = (e) => v.notify("error", v.errorMessage(e)), W = ke(x, H, U), ee = L(() => l.conversation.kind === "Household"), G = L(() => l.conversation.kind === "Room"), K = L(() => N.value && !l.conversation.archived), q = l.conversation.unread > 0 ? l.conversation.lastReadMessageId : null, J = L(() => k(W.messages.value, W.outgoing.value, W.notices.value, S.value, q)), te = L(() => {
			let e = l.conversation.otherReadMessageId;
			if (l.conversation.kind !== "Direct" || !e) return null;
			let t = W.messages.value;
			for (let n = t.findIndex((t) => t.id === e); n >= 0; n--) if (t[n].authorId === S.value) return t[n].id;
			return null;
		}), Y = u(null), X = u(!0), Z = u(0), Q = () => {
			let e = Y.value;
			e && (e.scrollTop = e.scrollHeight), X.value = !0, Z.value = 0;
		}, ne = l.conversation.lastReadMessageId;
		function $() {
			let e = W.messages.value[W.messages.value.length - 1];
			e && e.id !== ne && X.value && document.visibilityState === "visible" && (ne = e.id, x.value.markRead(l.conversation.id, e.id).then(() => l.chat.refreshConversations()).catch(() => void 0));
		}
		async function re() {
			let e = Y.value;
			if (!e || !W.hasOlder.value || W.loadingOlder.value) return;
			let t = e.scrollHeight;
			await W.loadOlder(), await E(), e.scrollTop += e.scrollHeight - t;
		}
		function ie() {
			let e = Y.value;
			e && (X.value = e.scrollHeight - e.scrollTop - e.clientHeight < vn, X.value && (Z.value = 0, $()), e.scrollTop < 160 && re());
		}
		b(W.loading, async (e) => {
			if (e) return;
			await E();
			let t = Y.value?.querySelector(".chat-pane__new");
			t ? t.scrollIntoView({ block: "center" }) : Q(), ie();
		}), b(() => W.messages.value[W.messages.value.length - 1]?.id, async (e, t) => {
			if (!e || !t || W.loading.value) return;
			let n = X.value;
			await E(), n ? (Q(), $()) : Z.value++;
		}), b(() => W.outgoing.value.length + W.notices.value.length, async (e, t) => {
			e <= t || (await E(), Q());
		}), b(() => l.typing.length, async () => {
			X.value && (await E(), Q());
		});
		let ae = () => $();
		m(() => document.addEventListener("visibilitychange", ae)), a(() => document.removeEventListener("visibilitychange", ae));
		let oe = (e) => e.conversationId === l.conversation.id;
		w(l.hub, "MessageSent", (e) => oe(e) && void W.catchUp()), w(l.hub, "MessageEdited", (e) => oe(e) && void W.refresh(e.messageId)), w(l.hub, "MessageDeleted", (e) => oe(e) && void W.refresh(e.messageId)), w(l.hub, "ReactionChanged", (e) => oe(e) && void W.refresh(e.messageId)), a(l.hub.onReconnected(() => void W.catchUp())), b(() => l.conversation.lastMessageAt, () => void W.catchUp()), b(() => l.conversation, (e, t) => {
			if (e.kind === "Room") {
				e.name !== t.name && W.notice(v.t("notice.renamed", { name: e.name }));
				for (let n of e.participantIds.filter((e) => !t.participantIds.includes(e))) W.notice(v.t("notice.joined", { name: C(n) }));
				for (let n of t.participantIds.filter((t) => !e.participantIds.includes(t))) W.notice(v.t("notice.left", { name: C(n) }));
				e.keeperId !== t.keeperId && e.keeperId && W.notice(v.t("notice.keeper", { name: C(e.keeperId) })), e.archived && !t.archived && W.notice(v.t("notice.archived"));
			}
		});
		async function se(e, t, n, r) {
			try {
				await (e.actions.some((e) => e.confirmationId === t && e.status === "NeedsApproval") ? x.value.decideAutomation : x.value.decide)(e.id, t, n);
			} catch (t) {
				U(t), W.refresh(e.id), r();
			}
		}
		let ce = u(null), le = u(null);
		function ue(e, t) {
			W.send(e, t, ce.value), ce.value = null;
		}
		async function de(e) {
			let t = le.value;
			if (t) try {
				e !== t.text && await x.value.edit(t.id, e), le.value = null, W.refresh(t.id);
			} catch (e) {
				U(e);
			}
		}
		async function fe(e, t, n) {
			try {
				await (n ? x.value.unreact(e.id, t) : x.value.react(e.id, t)), W.refresh(e.id);
			} catch (e) {
				U(e);
			}
		}
		let pe = u(null);
		async function me() {
			let e = pe.value;
			if (pe.value = null, e) try {
				await x.value.remove(e.id), W.refresh(e.id);
			} catch (e) {
				U(e);
			}
		}
		let he = u(null), ge = u(null), _e = (e) => !l.conversation.archived && (e.authorId === S.value ? N.value : ee.value && P.value), ve = (e) => K.value || _e(e), ye = L(() => {
			let e = ge.value;
			if (!e) return [];
			let t = e.authorId === S.value;
			return [
				...K.value ? [{
					label: v.t("message.reply"),
					icon: "pi pi-reply",
					command: () => (le.value = null, ce.value = e)
				}] : [],
				...K.value && t ? [{
					label: v.t("message.edit"),
					icon: "pi pi-pencil",
					command: () => (ce.value = null, le.value = e)
				}] : [],
				..._e(e) ? [{
					label: v.t("message.delete"),
					icon: "pi pi-trash",
					command: () => pe.value = e
				}] : []
			];
		});
		function be(e, t) {
			ge.value = e, he.value?.toggle(t);
		}
		function xe(e) {
			let t = ge.value;
			he.value?.hide(), t && fe(t, e, t.reactions.some((t) => t.emoji === e && !!S.value && t.userIds.includes(S.value)));
		}
		let Se = u(null);
		async function Ce(e) {
			try {
				await (e === !1 ? x.value.unmute(l.conversation.id) : x.value.mute(l.conversation.id, e)), l.chat.refreshConversations();
			} catch (e) {
				U(e);
			}
		}
		let we = L(() => l.conversation.muted ? [{
			label: v.t("mute.off"),
			icon: "pi pi-bell",
			command: () => Ce(!1)
		}] : [{
			label: v.t("mute.eightHours"),
			icon: "pi pi-clock",
			command: () => Ce(new Date(Date.now() + _n).toISOString())
		}, {
			label: v.t("mute.forever"),
			icon: "pi pi-bell-slash",
			command: () => Ce(null)
		}]), Te = u(!1), Ee = L(() => l.conversation.archived ? v.t("room.archived") : G.value ? v.t("room.participants", { count: l.conversation.participantIds.length }) : null), De = L(() => {
			let e = l.typing.map((e) => C(e));
			return e.length ? e.length === 1 ? v.t("typing.one", { name: e[0] }) : v.t("typing.many", { names: e.join(", ") }) : null;
		}), Oe = u(null);
		return (t, a) => {
			let l = z("Button"), u = z("Avatar"), m = z("Menu"), b = z("Skeleton"), w = z("ProgressSpinner"), E = z("Dialog");
			return c(), I("section", {
				class: "chat-pane",
				"aria-label": s(M)(e.conversation)
			}, [
				_("header", Yt, [
					e.phone ? (c(), g(l, {
						key: 0,
						icon: "pi pi-arrow-left",
						text: "",
						rounded: "",
						severity: "secondary",
						"aria-label": s(v).t("back"),
						onClick: a[0] ||= (e) => f("back")
					}, null, 8, ["aria-label"])) : n("", !0),
					e.conversation.kind === "Direct" ? (c(), g(u, {
						key: 1,
						image: s(T)(s(A)(e.conversation)) ?? void 0,
						label: s(T)(s(A)(e.conversation)) ? void 0 : s(D)(s(A)(e.conversation)),
						shape: "circle"
					}, null, 8, ["image", "label"])) : (c(), g(u, {
						key: 2,
						icon: ee.value ? "pi pi-home" : "pi pi-hashtag",
						shape: "circle"
					}, null, 8, ["icon"])),
					_("div", Xt, [_("h2", null, y(s(M)(e.conversation)), 1), Ee.value ? (c(), I("p", Zt, y(Ee.value), 1)) : n("", !0)]),
					p(l, {
						icon: e.conversation.muted ? "pi pi-bell-slash" : "pi pi-bell",
						text: "",
						rounded: "",
						severity: "secondary",
						"aria-label": s(v).t(e.conversation.muted ? "mute.muted" : "mute.title"),
						onClick: a[1] ||= (e) => Se.value?.toggle(e)
					}, null, 8, ["icon", "aria-label"]),
					p(m, {
						ref_key: "muteMenu",
						ref: Se,
						model: we.value,
						popup: ""
					}, null, 8, ["model"]),
					G.value ? (c(), g(l, {
						key: 3,
						icon: "pi pi-users",
						text: "",
						rounded: "",
						severity: "secondary",
						"aria-label": s(v).t("room.details"),
						onClick: a[2] ||= (e) => Te.value = !0
					}, null, 8, ["aria-label"])) : n("", !0)
				]),
				_("div", {
					ref_key: "scroller",
					ref: Y,
					class: "chat-pane__history",
					onScrollPassive: ie
				}, [s(W).loading.value ? (c(), I("div", Qt, [(c(), I(R, null, h(4, (e) => p(b, {
					key: e,
					height: "2.5rem",
					width: e % 2 ? "60%" : "40%"
				}, null, 8, ["width"])), 64))])) : (c(), I(R, { key: 1 }, [
					s(W).loadingOlder.value ? (c(), I("div", $t, [p(w, {
						style: {
							width: "1.5rem",
							height: "1.5rem"
						},
						"stroke-width": "6"
					})])) : !s(W).hasOlder.value && e.conversation.readsFrom ? (c(), I("p", en, y(s(v).t("guest.readsFrom")), 1)) : n("", !0),
					s(W).failed.value ? (c(), I("p", tn, [r(y(s(v).t("loadFailed")) + " ", 1), p(l, {
						label: s(v).t("retry"),
						text: "",
						size: "small",
						onClick: a[3] ||= (e) => s(W).load()
					}, null, 8, ["label"])])) : J.value.length ? n("", !0) : (c(), I("p", nn, y(s(v).t(K.value ? "empty.writable" : "empty.readOnly")), 1)),
					(c(!0), I(R, null, h(J.value, (t) => (c(), I(R, { key: t.key }, [t.kind === "day" ? (c(), I("div", rn, [_("span", null, y(s(B).day(t.date)), 1)])) : t.kind === "new" ? (c(), I("div", an, [_("span", null, y(s(v).t("newMessages")), 1)])) : t.kind === "notice" ? (c(), I("div", on, y(t.text), 1)) : t.kind === "message" ? (c(), g(At, {
						key: 3,
						message: t.message,
						mine: t.mine,
						lead: t.lead,
						"show-author": e.conversation.kind !== "Direct",
						"user-id": s(S),
						time: s(B).time(t.message.sentAt),
						"name-of": s(C),
						"avatar-of": s(T),
						"can-act": ve(t.message),
						"can-react": K.value,
						"can-approve": s(P),
						seen: t.message.id === te.value,
						"time-of": s(B).time,
						onMenu: (e) => be(t.message, e),
						onReact: (e, n) => fe(t.message, e, n),
						onMedia: a[4] ||= (e, t) => Oe.value = {
							items: e,
							index: t
						},
						onStale: (e) => s(W).refreshMedia(t.message.id),
						onDecide: (e, n, r) => se(t.message, e, n, r)
					}, null, 8, [
						"message",
						"mine",
						"lead",
						"show-author",
						"user-id",
						"time",
						"name-of",
						"avatar-of",
						"can-act",
						"can-react",
						"can-approve",
						"seen",
						"time-of",
						"onMenu",
						"onReact",
						"onStale",
						"onDecide"
					])) : (c(), I("div", {
						key: 4,
						class: d(["chat-outgoing", {
							"chat-outgoing--failed": t.message.failed,
							"chat-outgoing--lead": t.lead
						}])
					}, [_("div", sn, [t.message.attachments.length ? (c(), I("div", cn, [(c(!0), I(R, null, h(t.message.attachments, (e) => (c(), I("img", {
						key: e.id,
						src: e.thumbUrl ?? void 0,
						alt: ""
					}, null, 8, ln))), 128))])) : n("", !0), t.message.text ? (c(), I("div", {
						key: 1,
						innerHTML: s(O)(t.message.text)
					}, null, 8, un)) : n("", !0)]), _("div", dn, [t.message.failed ? (c(), I(R, { key: 0 }, [
						a[14] ||= _("i", {
							class: "pi pi-exclamation-circle",
							"aria-hidden": "true"
						}, null, -1),
						r(" " + y(s(v).t("send.failed")) + " ", 1),
						p(l, {
							label: s(v).t("retry"),
							text: "",
							size: "small",
							onClick: (e) => s(W).retry(t.message)
						}, null, 8, ["label", "onClick"]),
						p(l, {
							label: s(v).t("send.discard"),
							text: "",
							size: "small",
							severity: "secondary",
							onClick: (e) => s(W).discard(t.message)
						}, null, 8, ["label", "onClick"])
					], 64)) : (c(), I(R, { key: 1 }, [r(y(s(v).t("send.sending")), 1)], 64))])], 2))], 64))), 128)),
					De.value ? (c(), I("p", fn, y(De.value), 1)) : n("", !0)
				], 64))], 544),
				Z.value ? (c(), g(l, {
					key: 0,
					class: "chat-pane__down",
					label: s(v).t("newMessages"),
					icon: "pi pi-arrow-down",
					size: "small",
					rounded: "",
					onClick: a[5] ||= (e) => (Q(), $())
				}, null, 8, ["label"])) : n("", !0),
				K.value ? (c(), g(rt, {
					key: 1,
					api: s(x),
					hub: e.hub,
					"reply-to": ce.value,
					editing: le.value,
					"name-of": s(C),
					assistant: s(F) && e.conversation.kind !== "Direct",
					onSend: ue,
					onSave: de,
					onCancelReply: a[6] ||= (e) => ce.value = null,
					onCancelEdit: a[7] ||= (e) => le.value = null,
					onTyping: a[8] ||= (t) => e.hub.typing(e.conversation.id)
				}, null, 8, [
					"api",
					"hub",
					"reply-to",
					"editing",
					"name-of",
					"assistant"
				])) : (c(), I("p", pn, y(s(v).t(e.conversation.archived ? "room.archivedNote" : "guest.readOnly")), 1)),
				p(m, {
					ref_key: "menu",
					ref: he,
					model: ye.value,
					popup: ""
				}, i({ _: 2 }, [K.value ? {
					name: "start",
					fn: o(() => [_("div", mn, [(c(), I(R, null, h(V, (e) => _("button", {
						key: e,
						type: "button",
						"aria-label": s(v).t("message.react", { emoji: e }),
						onClick: (t) => xe(e)
					}, y(e), 9, hn)), 64))])]),
					key: "0"
				} : void 0]), 1032, ["model"]),
				p(E, {
					visible: !!pe.value,
					modal: "",
					header: s(v).t("message.delete"),
					style: {
						width: "22rem",
						maxWidth: "95vw"
					},
					"onUpdate:visible": a[10] ||= (e) => pe.value = null
				}, {
					footer: o(() => [p(l, {
						label: s(v).t("cancel"),
						severity: "secondary",
						text: "",
						onClick: a[9] ||= (e) => pe.value = null
					}, null, 8, ["label"]), p(l, {
						label: s(v).t("message.delete"),
						severity: "danger",
						onClick: me
					}, null, 8, ["label"])]),
					default: o(() => [_("p", gn, y(s(v).t("message.deleteConfirm")), 1)]),
					_: 1
				}, 8, ["visible", "header"]),
				Te.value && G.value ? (c(), g(qt, {
					key: 3,
					conversation: e.conversation,
					chat: e.chat,
					onClose: a[11] ||= (e) => Te.value = !1,
					onLeft: a[12] ||= (e) => f("left")
				}, null, 8, ["conversation", "chat"])) : n("", !0),
				Oe.value ? (c(), g(Ie, {
					key: 4,
					items: Oe.value.items,
					start: Oe.value.index,
					onClose: a[13] ||= (e) => Oe.value = null
				}, null, 8, ["items", "start"])) : n("", !0)
			], 8, Jt);
		};
	}
}), [["__scopeId", "data-v-86cf31e6"]]), bn = {
	key: 1,
	class: "chat-page__loading"
}, xn = {
	key: 1,
	class: "chat-page__pane"
}, Sn = {
	key: 0,
	class: "chat-page__people"
}, Cn = ["disabled", "onClick"], wn = {
	key: 1,
	class: "chat-page__nobody"
}, Tn = 5e3, En = 12e4, Dn = /*#__PURE__*/ N(/* @__PURE__ */ D({
	__name: "ChatPage",
	setup(e) {
		let t = F(), i = T(() => t.household.value.id), { conversations: l, members: v, userId: S, nameOf: w, avatarOf: E, initialOf: D } = i, O = j(), k = _e(), A = ve(), M = C(t.manifest.endpoints.realtime ?? "/plugins/chat/hub", t.accessToken, t.household.value.id);
		a(() => M.stop());
		let N = window.matchMedia("(max-width: 767px)"), P = u(N.matches), B = () => P.value = N.matches;
		N.addEventListener("change", B), a(() => N.removeEventListener("change", B));
		let V = L(() => l.data.value ?? []), H = L(() => typeof k.query.c == "string" ? k.query.c : null), U = L(() => V.value.find((e) => e.id === H.value) ?? (P.value ? null : V.value.find((e) => e.kind === "Household") ?? null));
		function W(e) {
			let { c: t, ...n } = k.query, r = e ? {
				...n,
				c: e
			} : n;
			e && P.value && !H.value ? A.push({ query: r }) : A.replace({ query: r });
		}
		let ee = u(document.visibilityState === "visible"), G = () => ee.value = document.visibilityState === "visible";
		document.addEventListener("visibilitychange", G), a(() => document.removeEventListener("visibilitychange", G)), b([() => U.value?.id ?? null, ee], ([e, t]) => M.open(t ? e : null), { immediate: !0 });
		let K = u([]), q = (e, t) => K.value = K.value.filter((n) => n.conversationId !== e || n.userId !== t), J = (e) => K.value.filter((t) => t.conversationId === e).map((e) => e.userId), te = [
			M.on("MessageSent", (e) => {
				e.authorId && q(e.conversationId, e.authorId), i.refreshConversations();
			}),
			M.on("ReadMarkerMoved", () => void i.refreshConversations()),
			M.on("ConversationChanged", () => void i.refreshConversations()),
			M.on("AccessChanged", () => {
				i.refreshConversations(), i.refreshMembers();
			}),
			M.on("Typing", (e) => {
				if (e.userId === S.value) return;
				q(e.conversationId, e.userId);
				let t = Date.now() + Tn;
				K.value.push({
					conversationId: e.conversationId,
					userId: e.userId,
					until: t
				}), setTimeout(() => K.value = K.value.filter((e) => e.until > Date.now()), 5050);
			}),
			M.on("AssistantWorking", (e) => {
				q(e.conversationId, x);
				let t = Date.now() + En;
				K.value.push({
					conversationId: e.conversationId,
					userId: x,
					until: t
				}), setTimeout(() => K.value = K.value.filter((e) => e.until > Date.now()), 120050);
			}),
			M.onReconnected(() => void i.refreshConversations())
		];
		a(() => te.forEach((e) => e()));
		let Y = L(() => (v.data.value ?? []).filter((e) => e.userId !== S.value)), X = u(null), Z = u(!1);
		async function Q(e) {
			Z.value = !0;
			try {
				let t = await e();
				await i.refreshConversations(), X.value = null, W(t);
			} catch (e) {
				t.notify("error", t.errorMessage(e));
			} finally {
				Z.value = !1;
			}
		}
		let ne = (e, t) => Q(() => i.api.value.createRoom(e, t)), $ = (e) => Q(() => i.api.value.startDirect(e)), re = u(null), ie = u(0), ae = () => re.value && (ie.value = re.value.getBoundingClientRect().top + window.scrollY);
		m(() => {
			ae(), window.addEventListener("resize", ae);
		}), a(() => window.removeEventListener("resize", ae));
		let oe = L(() => P.value ? void 0 : `max(26rem, calc(100dvh - ${Math.round(ie.value)}px - 1.5rem))`);
		return (e, a) => {
			let u = z("Message"), m = z("Skeleton"), v = z("Avatar"), b = z("Dialog");
			return c(), I("div", {
				ref_key: "root",
				ref: re,
				class: d(["chat-page", {
					"chat-page--phone": P.value,
					"chat-page--open": !!U.value
				}]),
				style: f({ height: oe.value })
			}, [
				s(l).isError.value ? (c(), g(u, {
					key: 0,
					severity: "error",
					closable: !1
				}, {
					default: o(() => [r(y(s(t).errorMessage(s(l).error.value)), 1)]),
					_: 1
				})) : s(l).isPending.value ? (c(), I("div", bn, [(c(), I(R, null, h(4, (e) => p(m, {
					key: e,
					height: "2.5rem"
				})), 64))])) : (c(), I(R, { key: 2 }, [!P.value || !U.value ? (c(), g(Oe, {
					key: 0,
					class: "chat-page__list",
					chat: s(i),
					conversations: V.value,
					"selected-id": U.value?.id ?? null,
					"format-when": s(O).when,
					onSelect: W,
					onNewRoom: a[0] ||= (e) => X.value = "room",
					onNewDirect: a[1] ||= (e) => X.value = "direct"
				}, null, 8, [
					"chat",
					"conversations",
					"selected-id",
					"format-when"
				])) : n("", !0), U.value ? (c(), I("div", xn, [(c(), g(yn, {
					key: U.value.id,
					chat: s(i),
					hub: s(M),
					conversation: U.value,
					typing: J(U.value.id),
					phone: P.value,
					onBack: a[2] ||= (e) => W(null),
					onLeft: a[3] ||= (e) => W(null)
				}, null, 8, [
					"chat",
					"hub",
					"conversation",
					"typing",
					"phone"
				]))])) : n("", !0)], 64)),
				X.value === "room" ? (c(), g(Rt, {
					key: 3,
					mode: "create",
					members: Y.value,
					busy: Z.value,
					onSubmit: ne,
					onClose: a[4] ||= (e) => X.value = null
				}, null, 8, ["members", "busy"])) : n("", !0),
				p(b, {
					visible: X.value === "direct",
					modal: "",
					header: s(t).t("direct.new"),
					style: {
						width: "22rem",
						maxWidth: "95vw"
					},
					"onUpdate:visible": a[5] ||= (e) => X.value = null
				}, {
					default: o(() => [Y.value.length ? (c(), I("ul", Sn, [(c(!0), I(R, null, h(Y.value, (e) => (c(), I("li", { key: e.userId }, [_("button", {
						type: "button",
						disabled: Z.value,
						onClick: (t) => $(e.userId)
					}, [p(v, {
						image: s(E)(e.userId) ?? void 0,
						label: s(E)(e.userId) ? void 0 : s(D)(e.userId),
						shape: "circle"
					}, null, 8, ["image", "label"]), _("span", null, y(s(w)(e.userId)), 1)], 8, Cn)]))), 128))])) : (c(), I("p", wn, y(s(t).t("direct.empty")), 1))]),
					_: 1
				}, 8, ["visible", "header"])
			], 6);
		};
	}
}), [["__scopeId", "data-v-0c535ff8"]]);
export { Dn as default };
