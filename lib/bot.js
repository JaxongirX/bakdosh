import * as c from "./core.js";
import { L, T, pick, fuelWord } from "./i18n.js";

const ICON = { go: "🟢", wait: "🟡", no: "🔴", old: "⚪️", none: "⚪️" };
const REPK = ["bor0", "bor1", "bor2", "yoq"];
const FK = Object.keys(c.FUELS);
const HOUR = 36e5, FRESH = 15 * 6e4; // joylashuv 15 daqiqadan ortiq ishlatilmaydi
const esc = s => String(s).replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[x]);
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const admin = () => Number(process.env.ADMIN_ID) || 0;
const sname = (s, t) => s.name || s.brand || t.station;

export async function tg(method, data) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(8000) });
  const j = await r.json();
  if (!j.ok) console.warn(method, j.description);
  return j;
}
const send = (chat_id, text, reply_markup) => tg("sendMessage", { chat_id, text, parse_mode: "HTML", disable_web_page_preview: true, ...(reply_markup && { reply_markup }) });
const edit = (m, text, reply_markup) => tg("editMessageText", { chat_id: m.chat.id, message_id: m.message_id, text, parse_mode: "HTML", disable_web_page_preview: true, ...(reply_markup && { reply_markup }) });

/** Ko'p odamga yozish: Telegram sekundiga ~30 xabar o'tkazadi, shuning uchun 25 talik guruhlarda. */
export async function sendMany(list) {
  let ok = 0;
  for (let i = 0; i < list.length; i += 25) {
    if (i) await sleep(1100);
    const r = await Promise.allSettled(list.slice(i, i + 25).map(([chat, text, kb]) => send(chat, text, kb)));
    ok += r.filter(x => x.status === "fulfilled" && x.value.ok).length;
  }
  return ok;
}

function fuelLine(s, d, f, t) {
  const x = c.status(d, s.id, f), p = c.price(d, s.id, f);
  if (!x.at && !p) return "";
  return `${ICON[x.k]} ${t.fuel[f]}: ` + [x.at && `${t.st[x.k]} (${t.ago(x.at)})`, p && `${money(p.p)} ${t.cur}/${t.unit(f)}${p.o ? " " + t.official : ""} (${t.ago(p.at)})`].filter(Boolean).join(", ");
}
function card(s, d, t) {
  const lines = FK.map(f => fuelLine(s, d, f, t)).filter(Boolean);
  return `⛽️ <b>${esc(sname(s, t))}</b>${s.km == null ? "" : ` · ${s.km.toFixed(1)} km`}${s.addr ? "\n" + esc(s.addr) : ""}\n${lines.join("\n") || t.noReports}`;
}
const keys = (s, t) => ({ inline_keyboard: [
  [{ text: t.report, callback_data: "s:" + s.id }, { text: t.price, callback_data: "n:" + s.id }],
  [{ text: t.route, url: `https://yandex.uz/maps/?rtext=~${s.lat},${s.lon}&rtt=auto` }, { text: t.watch, callback_data: "w:" + s.id }]] });
const fuelKeys = (op, sid, t) => { const b = FK.map(f => ({ text: t.fuel[f], callback_data: `${op}:${sid}:${f}` })); return { inline_keyboard: [b.slice(0, 3), b.slice(3)] }; };

/** Yoqilg'i paydo bo'lsa, kutayotganlarga bir marta yozadi. */
export async function notify(r, uid) {
  if (!r.arrived) return;
  const subs = await c.q(`DELETE FROM subs s WHERE sid=$1 AND fuel=$2 AND uid<>$3 RETURNING uid,
    (SELECT lang FROM users WHERE id=s.uid) lang, (SELECT tl FROM users WHERE id=s.uid) tl`, [r.doc.sid, r.doc.fuel, uid]);
  if (!subs.length) return;
  const s = await c.station(r.doc.sid), d = await c.snapshotFor([s.id]);
  await sendMany(subs.slice(0, 500).map(u => { const t = T(u.lang, u.tl); return [Number(u.uid), t.appeared(t.fuel[r.doc.fuel]) + "\n\n" + card(s, d, t), keys(s, t)]; }));
}

// ---- Yaqin shoxobchalar: bitta xabar, yoqilg'i filtri va saralash ----
async function nearList(lat, lon, fuel, sort, t) {
  const cand = await c.nearest(lat, lon, 40), d = await c.snapshotFor(cand.map(s => s.id));
  const has = s => fuel === "all" || (s.fuels || "").split(",").includes(fuel) || c.status(d, s.id, fuel).at || c.price(d, s.id, fuel);
  let list = cand.filter(s => s.km <= 30 && has(s));
  if (sort === "c" && fuel !== "all") list.sort((a, b) => (c.price(d, a.id, fuel)?.p ?? 1e9) - (c.price(d, b.id, fuel)?.p ?? 1e9) || a.km - b.km);
  list = list.slice(0, 6);
  const row = (s, i) => {
    let info;
    if (fuel === "all") { const f = FK.map(f => [f, c.status(d, s.id, f)]).filter(x => x[1].at).sort((a, b) => b[1].at - a[1].at)[0]; info = f ? fuelLine(s, d, f[0], t) : ""; }
    else info = fuelLine(s, d, fuel, t);
    return `<b>${i + 1}. ${esc(sname(s, t))}</b> · ${s.km.toFixed(1)} km\n${info || "⚪️ " + t.st.none}`;
  };
  const text = `${t.list.title(fuel === "all" ? t.list.all : t.fuel[fuel])}\n\n` + (list.length ? list.map(row).join("\n\n") : t.list.none);
  const fb = ["all", ...FK].map(f => ({ text: (f === fuel ? "• " : "") + (f === "all" ? t.list.all : t.fuel[f]), callback_data: `l:${f}:${sort}` }));
  const kb = [
    list.map((s, i) => ({ text: `${i + 1} ⛽️`, callback_data: "v:" + s.id })),
    fb.slice(0, 4), fb.slice(4),
    ...(fuel === "all" ? [] : [[{ text: (sort === "c" ? "• " : "") + t.list.cheap, callback_data: `l:${fuel}:c` }, { text: (sort === "c" ? "" : "• ") + t.list.near, callback_data: `l:${fuel}:n` }]]),
  ].filter(r => r.length);
  return { text, kb: { inline_keyboard: kb } };
}
async function spot(uid) {
  const [u] = await c.q("SELECT lat,lon FROM users WHERE id=$1 AND loc_at>$2", [uid, Date.now() - FRESH]);
  return u && u.lat != null ? [u.lat, u.lon] : null;
}
async function carFuel(uid) {
  const p = await c.getProfile(uid).catch(() => null);
  return p && p.car && Object.hasOwn(c.FUELS, p.car.fuel) ? p.car.fuel : "all";
}

// ---- Buyruqlar ----
const askLoc = (chat, t) => send(chat, t.sendLoc, { resize_keyboard: true, keyboard: [[{ text: t.locBtn, request_location: true }]] });

async function hello(chat, t, origin) {
  await send(chat, t.hello, { resize_keyboard: true, keyboard: [[{ text: t.locBtn, request_location: true }]] });
  await send(chat, t.mapIn, { inline_keyboard: [[{ text: t.mapBtn, web_app: { url: origin } }]] });
}

export function profileSummary(p, t, today = tashkentDay()) {
  if (!p) return null;
  const car = p.car || {}, out = [];
  const name = [car.make, car.model, car.year].filter(Boolean).join(" ");
  if (name || car.plate) out.push(`<b>${esc(name || "—")}</b>${car.plate ? " · " + esc(car.plate) : ""}${car.odo ? `\n${money(car.odo)} km` : ""}`);
  for (const k of ["osago", "insp", "gas"]) { const v = p.due && p.due[k]; if (v) { const n = daysBetween(today, v); out.push(`${n < 0 ? "🔴" : n <= 30 ? "🟡" : "🟢"} ${t.prof[k]}: ${v}, ${t.prof.days(n)}`); } }
  const oil = nextOil(p);
  if (oil) out.push(t.prof.oil(money(oil.next), oil.left == null ? null : oil.left));
  const unpaid = (p.fines || []).filter(f => !f.paid).reduce((a, f) => a + (f.sum || 0), 0);
  if (unpaid) out.push(t.prof.unpaid(money(unpaid)));
  return out.length ? out.join("\n") : null;
}
async function profileCmd(chat, uid, t, origin) {
  const sum = profileSummary(await c.getProfile(uid), t);
  await send(chat, `${t.prof.title}\n\n${sum || t.prof.empty}`, { inline_keyboard: [[{ text: t.prof.open, web_app: { url: origin + "/#profil" } }]] });
}

async function subsView(uid, t) {
  const rows = await c.q("SELECT s.sid, s.fuel, st.name, st.brand FROM subs s JOIN stations st ON st.id=s.sid WHERE s.uid=$1 ORDER BY st.name LIMIT 30", [uid]);
  if (!rows.length) return { text: t.subs.none, kb: null };
  return { text: t.subs.title + "\n\n" + rows.map((r, i) => `${i + 1}. ${esc(r.name || r.brand || t.station)} · ${t.fuel[r.fuel]}`).join("\n"),
    kb: { inline_keyboard: rows.map((r, i) => [{ text: `✕ ${i + 1}. ${(r.name || r.brand || t.station).slice(0, 24)} · ${t.fuel[r.fuel]}`, callback_data: `u:${r.sid}:${r.fuel}` }]) } };
}

const WEEK = 7 * 24 * HOUR;
const PTS_SQL = `sum(CASE kind WHEN 'reports' THEN ${c.PTS.reports} WHEN 'prices' THEN ${c.PTS.prices} ELSE ${c.PTS.confirms} END)::int`;
async function topCmd(chat, uid, t) {
  const since = Date.now() - WEEK;
  const top = await c.q(`SELECT e.uid, ${PTS_SQL} p, u.name FROM events e LEFT JOIN users u ON u.id=e.uid WHERE e.at>$1 GROUP BY e.uid, u.name ORDER BY p DESC LIMIT 10`, [since]);
  const [me] = await c.q(`SELECT ${PTS_SQL} p FROM events WHERE uid=$1 AND at>$2`, [uid, since]);
  const medal = ["🥇", "🥈", "🥉"];
  let text = t.top.title + "\n\n" + (top.length ? top.map((r, i) => `${medal[i] || i + 1 + "."} ${esc(r.name || t.top.driver)}${Number(r.uid) === uid ? " ⭐️" : ""} · ${r.p} ${t.top.pts}`).join("\n") : t.top.empty);
  if (me && me.p) {
    const [{ n }] = await c.q(`SELECT count(*)::int n FROM (SELECT uid, ${PTS_SQL} p FROM events WHERE at>$1 GROUP BY uid) x WHERE p>$2`, [since, me.p]);
    text += "\n\n" + t.top.me(me.p, n + 1);
  } else if (top.length) text += "\n\n" + t.top.meNone;
  await send(chat, text);
}

async function statsCmd(chat) {
  const now = Date.now(), d1 = now - 24 * HOUR, d7 = now - WEEK;
  const [u] = await c.q("SELECT count(*)::int total, count(*) FILTER (WHERE seen>$1)::int d1, count(*) FILTER (WHERE seen>$2)::int d7 FROM users", [d1, d7]);
  const ev = await c.q("SELECT kind, count(*)::int n FROM events WHERE at>$1 GROUP BY kind", [d1]);
  const [x] = await c.q("SELECT (SELECT count(*) FROM subs)::int subs, (SELECT count(*) FROM profiles)::int profiles, (SELECT count(*) FROM owners)::int owners, (SELECT count(*) FROM stations)::int stations");
  const city = await c.q(`SELECT COALESCE(NULLIF(st.city,''),'?') city, count(*)::int n FROM events e JOIN stations st ON st.id=e.sid WHERE e.at>$1 AND e.kind IN ('reports','prices') GROUP BY 1 ORDER BY n DESC LIMIT 5`, [d7]);
  const k = Object.fromEntries(ev.map(r => [r.kind, r.n]));
  await send(chat, `📊 <b>Bakdosh</b>\n\n👥 Foydalanuvchilar: ${u.total}\nFaol 24 soatda: ${u.d1} · 7 kunda: ${u.d7}\n\n✍️ 24 soatda: xabar ${k.reports || 0}, narx ${k.prices || 0}, tasdiq ${k.confirms || 0}\n🔔 Kuzatuvlar: ${x.subs}\n🚗 Profillar: ${x.profiles}\n✓ Egalar: ${x.owners}\n⛽️ Shoxobchalar: ${x.stations}` +
    (city.length ? "\n\n🏙 7 kunda faol hududlar:\n" + city.map(r => `${esc(r.city)}: ${r.n}`).join("\n") : ""));
}

async function onMessage(m, origin) {
  if (m.chat.type !== "private") return;
  const chat = m.chat.id, uid = m.from.id, text = m.text || "", u = await c.touch(m.from), t = T(u && u.lang, m.from.language_code);
  if (m.location) {
    const { latitude: lat, longitude: lon } = m.location;
    await c.q("UPDATE users SET lat=NULL,lon=NULL,loc_at=NULL WHERE loc_at<$1", [Date.now() - FRESH]);
    await c.q("UPDATE users SET lat=$2,lon=$3,loc_at=$4,ask_sid=NULL WHERE id=$1", [uid, lat, lon, Date.now()]);
    const v = await nearList(lat, lon, await carFuel(uid), "n", t);
    return send(chat, v.text, v.kb);
  }
  const cmd = /^\/([a-z_]+)(?:@\w+)?(?:\s+(.*))?$/i.exec(text.trim());
  if (cmd) {
    await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
    const [, name, arg = ""] = cmd, n = name.toLowerCase();
    if (n === "start" && arg.startsWith("own_")) {
      const s = await c.station(arg.slice(4));
      return send(chat, t.own.ask(esc(sname(s, t))), { inline_keyboard: [[{ text: t.own.yes, callback_data: "oq:" + s.id }]] });
    }
    if (n === "yaqin" || (n === "start" && arg === "loc")) {
      const p = await spot(uid);
      if (!p) return askLoc(chat, t);
      const v = await nearList(p[0], p[1], await carFuel(uid), "n", t);
      return send(chat, v.text, v.kb);
    }
    if (n === "profil") return profileCmd(chat, uid, t, origin);
    if (n === "kuzat") { const v = await subsView(uid, t); return send(chat, v.text, v.kb); }
    if (n === "top") return topCmd(chat, uid, t);
    if (n === "til") return send(chat, t.lang.ask, { inline_keyboard: [Object.entries(L).map(([k, x]) => ({ text: x.name, callback_data: "L:" + k }))] });
    if (n === "stats" && uid === admin()) return statsCmd(chat);
    return hello(chat, t, origin);
  }
  if (text) {
    const [w] = await c.q("SELECT ask_sid,ask_fuel FROM users WHERE id=$1 AND ask_sid IS NOT NULL", [uid]);
    if (w) {
      await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
      const r = await c.add(uid, { kind: "prices", sid: w.ask_sid, fuel: w.ask_fuel, p: text });
      const s = await c.station(w.ask_sid);
      return send(chat, t.priceThanks(t.fuel[w.ask_fuel], money(r.doc.p), t.unit(w.ask_fuel)) + "\n\n" + card(s, await c.snapshotFor([s.id]), t), keys(s, t));
    }
  }
  await hello(chat, t, origin);
}

async function onCallback(cb, origin) {
  const answer = (text, alert) => tg("answerCallbackQuery", { callback_query_id: cb.id, ...(text && { text }), ...(alert && { show_alert: true }) });
  const m = cb.message;
  if (!m) return answer();
  const u = await c.touch(cb.from), t = T(u && u.lang, cb.from.language_code), uid = cb.from.id;
  const [op, a, b, v] = String(cb.data).split(":");

  if (op === "L" && L[a]) {
    await c.q("UPDATE users SET lang=$2 WHERE id=$1", [uid, a]);
    await answer(L[a].lang.set);
    return edit(m, L[a].lang.set);
  }
  if (op === "l") {
    const p = await spot(uid);
    if (!p) { await answer(t.list.old, true); return askLoc(m.chat.id, t); }
    const fuel = a === "all" || Object.hasOwn(c.FUELS, a) ? a : "all", list = await nearList(p[0], p[1], fuel, b === "c" ? "c" : "n", t);
    await answer();
    return edit(m, list.text, list.kb);
  }
  if (op === "u") {
    await c.q("DELETE FROM subs WHERE sid=$1 AND fuel=$2 AND uid=$3", [a, b, uid]);
    const s = await subsView(uid, t);
    await answer(t.watchOff);
    return edit(m, s.text, s.kb || undefined);
  }
  if (op === "oq") {
    const s = await c.station(a);
    if (!admin()) return answer(t.own.na, true);
    const who = `${esc(cb.from.first_name || "")} ${esc(cb.from.last_name || "")}`.trim() + (cb.from.username ? " @" + esc(cb.from.username) : "") + ` (id ${uid})`;
    await send(admin(), `🏪 Egalik so'rovi\n\n${who}\n⛽️ <b>${esc(sname(s, L.uz))}</b> (${esc(s.id)})${s.addr ? "\n" + esc(s.addr) : ""}${s.city ? ", " + esc(s.city) : ""}\n\nTasdiqlashdan oldin u bilan bog'lanib, haqiqatan egasi ekanini tekshiring.`,
      { inline_keyboard: [[{ text: "✅ Tasdiqlash", callback_data: `oa:${s.id}:${uid}:y` }, { text: "❌ Rad etish", callback_data: `oa:${s.id}:${uid}:n` }]] });
    await answer();
    return edit(m, t.own.sent);
  }
  if (op === "oa") {
    if (uid !== admin()) return answer();
    const s = await c.station(a), who = Number(b);
    if (!Number.isSafeInteger(who)) return answer();
    const [w] = await c.q("SELECT lang, tl FROM users WHERE id=$1", [who]), wt = T(w && w.lang, w && w.tl), nm = esc(sname(s, wt));
    if (v === "y") { await c.q("INSERT INTO owners(sid,uid,at) VALUES($1,$2,$3) ON CONFLICT DO NOTHING", [s.id, who, Date.now()]); await c.owners(true); }
    await send(who, v === "y" ? wt.own.ok(nm) : wt.own.no(nm));
    await answer("OK");
    return edit(m, (m.text ? esc(m.text) : "") + "\n\n" + (v === "y" ? "✅ Tasdiqlandi" : "❌ Rad etildi"));
  }

  const s = await c.station(a);
  if (op === "v") { await answer(); return send(m.chat.id, card({ ...s, km: null }, await c.snapshotFor([s.id]), t), keys(s, t)); }
  let markup, note;
  if (op === "s" || op === "n" || op === "w") { markup = fuelKeys(op === "s" ? "f" : op === "n" ? "p" : "W", a, t); note = t.whichFuel; }
  else if (!Object.hasOwn(c.FUELS, b)) return answer();
  else if (op === "f") { markup = { inline_keyboard: t.rep.map((text, i) => [{ text, callback_data: `r:${a}:${b}:${REPK[i]}` }]) }; note = t.fuel[b]; }
  else if (op === "p") {
    await c.q("UPDATE users SET ask_sid=$2,ask_fuel=$3 WHERE id=$1", [uid, a, b]);
    await answer();
    return send(m.chat.id, t.askPrice(t.fuel[b], t.unit(b)), { force_reply: true });
  } else if (op === "W") {
    const on = await c.q("INSERT INTO subs VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING 1", [a, b, uid]);
    if (!on.length) await c.q("DELETE FROM subs WHERE sid=$1 AND fuel=$2 AND uid=$3", [a, b, uid]);
    markup = keys(s, t); note = on.length ? t.watchOn(t.fuel[b]) : t.watchOff;
  } else if (op === "r" && REPK.includes(v)) {
    const r = await c.add(uid, { kind: "reports", sid: a, fuel: b, s: v.slice(0, 3), q: Number(v[3]) }, await spot(uid));
    await notify(r, uid);
    markup = keys(s, t); note = t.thanks;
  } else return answer();
  await answer(note);
  await edit(m, card({ ...s, km: null }, await c.snapshotFor([s.id]), t), markup);
}

// ---- Inline rejim: istalgan chatda "@bakdosh_bot metan" ----
async function onInline(iq) {
  const t = T(null, iq.from.language_code), fuel = fuelWord(iq.query) || "all";
  const loc = iq.location ? [iq.location.latitude, iq.location.longitude] : await spot(iq.from.id).catch(() => null);
  if (!loc) return tg("answerInlineQuery", { inline_query_id: iq.id, results: [], cache_time: 5, is_personal: true, button: { text: t.inline.needLoc, start_parameter: "loc" } });
  const cand = await c.nearest(loc[0], loc[1], 30), d = await c.snapshotFor(cand.map(s => s.id));
  const list = cand.filter(s => s.km <= 30 && (fuel === "all" || (s.fuels || "").split(",").includes(fuel) || c.status(d, s.id, fuel).at || c.price(d, s.id, fuel))).slice(0, 15);
  await tg("answerInlineQuery", { inline_query_id: iq.id, cache_time: 30, is_personal: true,
    ...(!list.length && { button: { text: t.inline.nothing, start_parameter: "loc" } }),
    results: list.map(s => ({ type: "article", id: s.id, title: `${sname(s, t)} · ${s.km.toFixed(1)} km`,
      description: (fuel === "all" ? FK.map(f => fuelLine(s, d, f, t)).filter(Boolean)[0] : fuelLine(s, d, fuel, t)) || t.st.none,
      input_message_content: { message_text: card(s, d, t), parse_mode: "HTML" },
      reply_markup: { inline_keyboard: [[{ text: t.route, url: `https://yandex.uz/maps/?rtext=~${s.lat},${s.lon}&rtt=auto` }]] } })) });
}

/** Telegram bitta xabarni qayta yuborsa (javob kechiksa), ikkinchi marta bajarilmaydi. */
async function firstTime(id) {
  if (!Number.isSafeInteger(id)) return true;
  const r = await c.q("INSERT INTO updates(id,at) VALUES($1,$2) ON CONFLICT DO NOTHING RETURNING id", [id, Date.now()]);
  if (Math.random() < 0.01) await c.q("DELETE FROM updates WHERE at<$1", [Date.now() - 3 * 24 * HOUR]);
  return r.length > 0;
}

export async function update(u, origin) {
  const from = u.message?.from || u.callback_query?.from || u.inline_query?.from;
  const chat = u.message?.chat.id ?? u.callback_query?.from.id;
  try {
    await c.ready();
    if (!(await firstTime(u.update_id))) return;
    if (u.message?.from) await onMessage(u.message, origin);
    else if (u.callback_query) await onCallback(u.callback_query, origin);
    else if (u.inline_query) await onInline(u.inline_query);
  } catch (e) {
    if (!(e instanceof c.Bad)) console.error(e);
    if (u.callback_query) await tg("answerCallbackQuery", { callback_query_id: u.callback_query.id }).catch(() => {});
    if (chat && !u.inline_query) await send(chat, e instanceof c.Bad ? esc(e.message) : T(null, from && from.language_code).err).catch(() => {});
  }
}

/** Buyruqlar menyusi uch tilda (setup chaqiradi). */
export async function setCommands() {
  for (const [lang, x] of Object.entries(L)) {
    const commands = x.cmds.map(([command, description]) => ({ command, description }));
    await tg("setMyCommands", { commands, ...(lang !== "uz" && { language_code: lang }) });
  }
}

// ---- Eslatmalar: har kuni bir marta (Vercel Cron) ----
export const tashkentDay = (now = Date.now()) => new Date(now + 5 * HOUR).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
function nextOil(p) {
  const last = (p.log || []).filter(x => x.type === "oil" && x.km).sort((a, b) => b.km - a.km)[0];
  if (!last) return null;
  const next = last.km + (p.oilEvery || 10000);
  return { last, next, left: p.car && p.car.odo ? next - p.car.odo : null };
}
const DUE_DAYS = [30, 7, 3, 1, 0, -1];

/** Bitta profil uchun bugungi eslatmalar: [kalit, matn]. Kalit bir eslatma ikki marta ketmasligi uchun. */
export function dueReminders(p, t, today = tashkentDay()) {
  const out = [];
  for (const k of ["osago", "insp", "gas"]) {
    const v = p.due && p.due[k];
    if (!v) continue;
    const n = daysBetween(today, v);
    if (DUE_DAYS.includes(n)) out.push([`${k}:${v}:${n}`, t.remind.due(t.prof[k], n, v)]);
  }
  const oil = nextOil(p);
  if (oil && oil.left != null && oil.left <= 500) out.push([`oil:${oil.next}`, t.remind.oil(money(oil.next), oil.left)]);
  if (oil && oil.last.d && daysBetween(oil.last.d, today) >= 182) out.push([`oilt:${oil.last.d}`, t.remind.oilTime(oil.last.d)]);
  return out;
}

export async function reminders(origin, now = Date.now()) {
  await c.ready();
  const today = tashkentDay(now), msgs = [];
  for (const r of await c.q("SELECT p.uid, p.data, u.lang, u.tl FROM profiles p LEFT JOIN users u ON u.id=p.uid")) {
    const t = T(r.lang, r.tl), due = dueReminders(r.data || {}, t, today);
    if (!due.length) continue;
    const fresh = [];
    for (const [key, text] of due) if ((await c.q("INSERT INTO reminders(uid,key,at) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING 1", [r.uid, key, now])).length) fresh.push([key, text]);
    if (!fresh.length) continue;
    const oil = fresh.some(([k]) => k.startsWith("oil"));
    msgs.push([Number(r.uid), `${t.remind.head}\n\n${fresh.map(x => x[1]).join("\n")}${oil ? "\n\n" + t.remind.odo : ""}`,
      { inline_keyboard: [[{ text: t.prof.open, web_app: { url: origin + "/#profil" } }]] }]);
  }
  await c.q("DELETE FROM reminders WHERE at<$1", [now - 400 * 24 * HOUR]);
  return { users: msgs.length, sent: await sendMany(msgs) };
}
