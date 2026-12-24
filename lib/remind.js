// "Mening mashinam" eslatmalari: muddati yaqinlashganda faqat o'zi so'ragan odamga (tell) xabar boradi. Matn va qoidalar: garage.js.
import { q, Bad, WEB } from "./core.js";
import { tell } from "./push.js";
import { tg } from "./bot.js";
import "../garage.js";

const G = globalThis.BKGar, HOUR = 36e5;
export const today = (now = Date.now()) => new Date(now + 5 * HOUR).toISOString().slice(0, 10); // Toshkent kuni
const esc = s => String(s).replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[x]);
const dm = d => d.split("-").reverse().join(".");
const when = r => [r.date && dm(r.date), r.odo != null && G.money(r.odo) + " km"].filter(Boolean).join(" · ");

async function one(uid, id) {
  const [i] = await q("SELECT i.id,i.data,(c.spec->>'odo')::float8 odo FROM items i LEFT JOIN cars c ON c.id=i.car AND c.uid=i.uid WHERE i.id=$1 AND i.uid=$2 AND i.type='remind'", [String(id), uid]);
  if (!i) throw new Bad("Noto'g'ri ma'lumot", "gone");
  return i;
}
/** Bajarildi: takrorlansa keyingi muddatga o'tadi. */
export async function done(uid, id) {
  const i = await one(uid, id);
  if (i.data.done) return i.data;
  const n = G.next(i.data, i.odo, today());
  // Tugma ikki marta bosilsa, muddat ikki marta surilmaydi
  await q("UPDATE items SET data=$3 WHERE id=$1 AND uid=$2 AND data=$4::jsonb", [i.id, uid, JSON.stringify(n), JSON.stringify(i.data)]);
  return n;
}
/** Botdagi tugmalar: g:d:<id>:<belgi> bajarildi, g:n:<id> xabar kerak emas. Belgi: eski xabardagi tugma keyingi muddatni surib yubormasin. */
export async function button(uid, op, id, mark, l) {
  const t = G.s(l);
  try {
    const i = await one(uid, id);
    if (op === "n") { await q("UPDATE items SET data=data||'{\"tell\":false}' WHERE id=$1 AND uid=$2", [i.id, uid]); return { note: t.okOff, text: `🔕 ${esc(i.data.title)}\n${t.okOff}` }; }
    const n = mark === stamp(i.data) ? await done(uid, id) : i.data;
    return { note: t.okDone, text: `✅ <b>${esc(n.title)}</b>${n.done ? "" : `\n${t.next}: ${when(n)}`}` };
  } catch (e) { if (e.code !== "gone") throw e; return { note: t.gone, text: t.gone }; }
}
const stamp = r => `${(r.date || "").replaceAll("-", "")}.${r.odo ?? ""}`;
/** Bir muddat uchun har bosqichda (yaqin, keldi) bitta xabar. Sana yoki km o'zgarsa, belgi ham o'zgaradi. */
const key = (r, st) => `${st}|${stamp(r)}`;

async function send(x, l, origin) {
  const t = G.s(l), r = x.data, left = G.left(x.st, l);
  const j = await tg("sendMessage", { chat_id: Number(x.uid), parse_mode: "HTML",
    text: `${G.icon(r)} <b>${esc(r.title)}</b>${x.car ? "\n" + esc(x.car) : ""}\n${x.st.st === "due" ? "❗️" : "⏳"} ${t[x.st.st]}${left ? ": " + left : ""}\n${when(r)}`,
    reply_markup: { inline_keyboard: [[{ text: t.bDone, callback_data: `g:d:${x.id}:${stamp(r)}` }, { text: t.bOpen, web_app: { url: `${origin}/?go=remind&l=${l}` } }], [{ text: t.bOff, callback_data: `g:n:${x.id}` }]] } });
  return j.ok || (j.error_code >= 400 && j.error_code < 500 && j.error_code !== 429); // bot bloklangan bo'lsa ham qayta urinilmaydi
}

const PER = 5, RUN = 45e3;
/** Kunlik ish. Ikki marta chaqirilsa ham hech kimga takror xabar bormaydi. */
export async function run(origin, now = Date.now()) {
  const h = new Date(now + 5 * HOUR).getUTCHours();
  if (h < 8 || h >= 21) return { skip: "tun" }; // kechasi hech kim bezovta qilinmaydi
  const lock = await q("INSERT INTO settings(k,v) VALUES('remind_at',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE settings.v::float8<$2 RETURNING k", [String(now), now - 10 * 6e4]);
  if (!lock.length) return { skip: "yaqinda ishlagan" };
  const day = today(now), end = Date.now() + RUN, per = {}, out = { sent: 0, failed: 0 };
  const rows = await q(`SELECT i.id,i.uid::text uid,i.data,c.brand||' '||c.model car,(c.spec->>'odo')::float8 odo,u.lang,u.off FROM items i
    LEFT JOIN cars c ON c.id=i.car AND c.uid=i.uid LEFT JOIN users u ON u.id=i.uid
    WHERE i.type='remind' AND i.data->>'tell'='true' AND coalesce(i.data->>'done','')<>'true'
      AND (i.data->>'date'<=$1 OR (i.data->>'odo')::float8-(c.spec->>'odo')::float8<=$2) ORDER BY i.data->>'date' NULLS LAST,i.id`, [new Date(Date.parse(day) + G.SOON_D * 864e5).toISOString().slice(0, 10), G.SOON_KM]);
  for (const x of rows) {
    x.st = G.due(x.data, x.odo, day);
    const k = key(x.data, x.st.st);
    if (!x.st.st || x.data.sent === k || (per[x.uid] || 0) >= PER) continue;
    if (Date.now() > end) { out.rest = true; break; } // qolganlari ertaga
    // Avval belgilanadi, keyin yuboriladi: server yarim yo'lda to'xtasa, takror xabar bormaydi
    const got = await q("UPDATE items SET data=data||jsonb_build_object('sent',$2::text) WHERE id=$1 AND data=$3::jsonb RETURNING id", [x.id, k, JSON.stringify(x.data)]);
    if (!got.length) continue;
    per[x.uid] = (per[x.uid] || 0) + 1;
    try {
      const l = Object.hasOwn(LANG, x.lang) ? x.lang : "uz";
      if (Number(x.uid) < WEB && !x.off && !(await send(x, l, origin))) throw Error("telegram");
      await tell([x.uid], { k: "remind", st: x.st.st, name: x.data.title }).catch(e => console.error("remind", e.message));
      out.sent++;
    } catch (e) {
      console.error("remind", e.message); out.failed++;
      await q("UPDATE items SET data=CASE WHEN $3::text IS NULL THEN data-'sent' ELSE data||jsonb_build_object('sent',$3::text) END WHERE id=$1 AND data->>'sent'=$2", [x.id, k, x.data.sent ?? null]);
    }
    await new Promise(r => setTimeout(r, 40)); // Telegram chegarasi: sekundiga 30 ta
  }
  return out;
}
const LANG = { uz: 1, ru: 1, en: 1, ky: 1, kk: 1, tg: 1 };
