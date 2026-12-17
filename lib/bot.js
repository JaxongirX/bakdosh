import * as c from "./core.js";
import { tell } from "./push.js";
const ICON = { go: "🟢", wait: "🟡", no: "🔴", old: "⚪️", none: "⚪️" };
const TXT = { go: "Bor", wait: "Navbat katta", no: "Yo'q", old: "Eski xabar" };
const REP = [["🟢 Bor, navbat yo'q", "bor0"], ["🟢 Bor, navbat o'rtacha", "bor1"], ["🟡 Bor, navbat katta", "bor2"], ["🔴 Yo'q", "yoq"]];
const esc = s => String(s).replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[x]);
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
const unit = f => f === "metan" ? "m³" : f === "ev" ? "kVt·soat" : "litr";
const ago = at => { const m = Math.floor((Date.now() - at) / 6e4); return m < 1 ? "hozirgina" : m < 60 ? m + " daq oldin" : m < 1440 ? Math.floor(m / 60) + " soat oldin" : Math.floor(m / 1440) + " kun oldin"; };

export async function tg(method, data) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(8000) });
  const j = await r.json();
  if (!j.ok) console.warn(method, j.description);
  return j;
}
const send = (chat_id, text, reply_markup) => tg("sendMessage", { chat_id, text, parse_mode: "HTML", ...(reply_markup && { reply_markup }) });

function card(s, d) {
  const lines = Object.entries(c.FUELS).map(([f, n]) => {
    const x = c.status(d, s.id, f), p = c.price(d, s.id, f);
    if (!x.at && !p) return "";
    return `${ICON[x.k]} ${n}: ` + [x.at && `${f === "ev" ? { go: "Ishlayapti", no: "Ishlamayapti" }[x.k] || TXT[x.k] : TXT[x.k]} (${ago(x.at)})`, p && `${money(p.p)} so'm/${unit(f)} (${ago(p.at)})`].filter(Boolean).join(", ");
  }).filter(Boolean);
  return `${s.fuels === "ev" ? "⚡️" : "⛽️"} <b>${esc(s.name || s.brand || (s.fuels === "ev" ? "Elektr zaryadlash joyi" : "Yoqilg'i shoxobchasi"))}</b>${s.km == null ? "" : ` · ${s.km.toFixed(1)} km`}${s.addr ? "\n" + esc(s.addr) : ""}${s.plugs ? "\n🔌 " + esc(s.plugs) : ""}\n${lines.join("\n") || "Hali xabar yo'q"}`;
}
const keys = s => ({ inline_keyboard: [
  [{ text: "✍️ Holatini aytish", callback_data: "s:" + s.id }, { text: "💰 Narx yozish", callback_data: "n:" + s.id }],
  [{ text: "🧭 Yo'l", url: `https://yandex.uz/maps/?rtext=~${s.lat},${s.lon}&rtt=auto` }]] });

/** Yoqilg'i paydo bo'lsa, kutayotganlarga bir marta yozadi. */
export async function notify(r, uid) {
  if (!r.arrived) return;
  const subs = await c.q("DELETE FROM subs WHERE sid=$1 AND fuel=$2 AND uid<>$3 RETURNING uid", [r.doc.sid, r.doc.fuel, uid]);
  if (!subs.length) return;
  const s = await c.station(r.doc.sid), text = `🔔 ${r.doc.fuel === "ev" ? "Zaryadlash joyi ishlayapti" : c.FUELS[r.doc.fuel] + " paydo bo'ldi"}!\n\n` + card(s, await c.snapshot());
  await tell(subs.map(u => u.uid), { k: "arrived", sid: s.id, fuel: r.doc.fuel, name: s.name || s.brand || (s.fuels === "ev" ? "⚡" : "⛽") }).catch(e => console.error(e));
  await Promise.allSettled(subs.filter(u => Number(u.uid) < c.WEB).slice(0, 200).map(u => send(Number(u.uid), text, keys(s))));
}

const FRESH = 15 * 6e4; // joylashuv 15 daqiqadan ortiq ishlatilmaydi
async function spot(uid) {
  const [u] = await c.q("SELECT lat,lon FROM users WHERE id=$1 AND loc_at>$2", [uid, Date.now() - FRESH]);
  return u ? [u.lat, u.lon] : null;
}

async function onMessage(m, origin) {
  const chat = m.chat.id, uid = m.from.id, text = m.text || "";
  if (m.chat.type !== "private") return;
  if (m.location) {
    const { latitude: lat, longitude: lon } = m.location;
    await c.q("UPDATE users SET lat=NULL,lon=NULL,loc_at=NULL WHERE loc_at<$1", [Date.now() - FRESH]);
    await c.q(`INSERT INTO users(id,lat,lon,loc_at) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE
      SET lat=excluded.lat,lon=excluded.lon,loc_at=excluded.loc_at,ask_sid=NULL`, [uid, lat, lon, Date.now()]);
    const list = await c.nearest(lat, lon), d = await c.snapshot();
    if (!list.length) return send(chat, "Yaqin atrofda shoxobcha topilmadi.");
    for (const s of list) await send(chat, card(s, d), keys(s));
    return;
  }
  if (text && !text.startsWith("/")) {
    const [u] = await c.q("SELECT ask_sid,ask_fuel FROM users WHERE id=$1 AND ask_sid IS NOT NULL", [uid]);
    if (u) {
      const r = await c.add(uid, { kind: "prices", sid: u.ask_sid, fuel: u.ask_fuel, p: text });
      await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
      const s = await c.station(u.ask_sid);
      return send(chat, `Rahmat! ${c.FUELS[u.ask_fuel]}: ${money(r.doc.p)} so'm/${unit(u.ask_fuel)}, +5 ball\n\n` + card(s, await c.snapshot()), keys(s));
    }
  }
  await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
  if (text.startsWith("/admin")) return send(chat, "Admin panel:", { inline_keyboard: [[{ text: "🛠 Ochish", web_app: { url: origin + "/admin.html" } }]] });
  await send(chat, "Assalomu alaykum! Men Bakdoshman. Yaqin shoxobchalarda metan, propan, benzin yoki elektr zaryadlash bor-yo'qligini va narxini ko'rsataman.\n\nPastdagi tugma bilan joylashuvingizni yuboring. Shoxobchada bo'lsangiz, holatini belgilang: boshqa haydovchilar bekorga bormaydi.",
    { resize_keyboard: true, keyboard: [[{ text: "📍 Yaqin shoxobchalar", request_location: true }]] });
  await send(chat, "Xarita ilovada:", { inline_keyboard: [[{ text: "🗺 Xaritani ochish", web_app: { url: origin } }]] });
}

async function onCallback(cb) {
  const answer = text => tg("answerCallbackQuery", { callback_query_id: cb.id, text });
  if (!cb.message) return answer();
  const [op, sid, fuel, v] = String(cb.data).split(":"), uid = cb.from.id, s = await c.station(sid);
  let markup, note;
  if (op === "s" || op === "n") {
    const b = Object.entries(c.FUELS).filter(([f]) => s.fuels !== "ev" || f === "ev").map(([f, n]) => ({ text: n, callback_data: `${op === "s" ? "f" : "p"}:${sid}:${f}` }));
    markup = { inline_keyboard: [b.slice(0, 3), b.slice(3)].filter(x => x.length) }; note = "Qaysi yoqilg'i?";
  } else if (!Object.hasOwn(c.FUELS, fuel)) return answer();
  else if (op === "f") { markup = { inline_keyboard: REP.map(([text, k]) => [{ text, callback_data: `r:${sid}:${fuel}:${k}` }]) }; note = c.FUELS[fuel]; }
  else if (op === "p") {
    await c.q("INSERT INTO users(id,ask_sid,ask_fuel) VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET ask_sid=excluded.ask_sid,ask_fuel=excluded.ask_fuel", [uid, sid, fuel]);
    await answer();
    return send(cb.message.chat.id, `${c.FUELS[fuel]} narxini yozing: 1 ${unit(fuel)} necha so'm? Masalan: 5900`, { force_reply: true });
  } else if (op === "r" && REP.some(x => x[1] === v)) {
    const r = await c.add(uid, { kind: "reports", sid, fuel, s: v.slice(0, 3), q: Number(v[3]) }, await spot(uid));
    await notify(r, uid);
    markup = keys(s); note = "Rahmat! +10 ball";
  } else return answer();
  await answer(note);
  await tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: card(s, await c.snapshot()), parse_mode: "HTML", reply_markup: markup });
}

export async function update(u, origin) {
  const chat = u.message?.chat.id ?? u.callback_query?.from.id;
  try {
    if (u.message?.from) await onMessage(u.message, origin);
    else if (u.callback_query) await onCallback(u.callback_query);
  } catch (e) {
    if (!(e instanceof c.Bad)) console.error(e);
    if (u.callback_query) await tg("answerCallbackQuery", { callback_query_id: u.callback_query.id }).catch(() => {});
    if (chat) await send(chat, e instanceof c.Bad ? esc(e.message) : "Xatolik bo'ldi, birozdan keyin urinib ko'ring.").catch(() => {});
  }
}
