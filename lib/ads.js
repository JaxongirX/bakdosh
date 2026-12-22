import crypto from "node:crypto";
import { q, Bad } from "./core.js";
import { tg, adText, adGone, commands } from "./bot.js";

// Admin panelning "Telegram bot" bo'limi: obunachilar hisobi va botga xabar (reklama) yuborish.
// users.joined: botni boshlagan vaqti (0 = hisob yuritilishidan oldin), off: botni to'xtatgan vaqti, noads: reklama olmaydi.
const LANGS = ["uz", "ru", "en", "ky", "kk", "tg"];
const DAY = 864e5, LIVE = "joined IS NOT NULL AND off IS NULL AND id<5e15", s = (v, n) => String(v ?? "").trim().slice(0, n + 1);
const TO = `${LIVE} AND NOT noads AND ($1='' OR coalesce(lang,'uz')=$1)`;

const code = id => crypto.createHmac("sha256", process.env.SETUP_KEY || crypto.randomBytes(32)).update("ad:" + id).digest("hex").slice(0, 12);

/** Botdagi odamlar, yangilari tepada, 10 tadan */
const people = from => q(`SELECT u.id::text uid,p.name,p.username,p.phone,coalesce(u.lang,'uz') lang,u.joined,CASE WHEN u.joined=0 THEN '-' ELSE coalesce(u.src,'') END src,u.off,u.noads
  FROM users u LEFT JOIN profiles p ON p.uid=u.id WHERE u.joined IS NOT NULL AND u.id<5e15 ORDER BY u.joined DESC,u.id LIMIT 10 OFFSET $1`, [from]);
async function stats() {
  const today = Math.floor((Date.now() + 18e6) / DAY) * DAY - 18e6; // Toshkent kuni boshi
  const [[n], langs, srcs, days, ads, who] = await Promise.all([
    q(`SELECT count(*)::int total, count(*) FILTER (WHERE off IS NULL)::int live, count(*) FILTER (WHERE off IS NULL AND noads)::int noads, count(*) FILTER (WHERE joined>=$1)::int today,
      count(*) FILTER (WHERE joined>=$1-6*${DAY}::float8)::int d7, count(*) FILTER (WHERE joined>=$1-29*${DAY}::float8)::int d30, count(*) FILTER (WHERE off>=$1-29*${DAY}::float8)::int left30 FROM users WHERE joined IS NOT NULL`, [today]),
    q(`SELECT coalesce(lang,'uz') lang,count(*)::int n FROM users WHERE ${LIVE} GROUP BY 1 ORDER BY 2 DESC`),
    q("SELECT CASE WHEN joined=0 THEN '-' ELSE coalesce(src,'') END src,count(*)::int n,count(off)::int gone FROM users WHERE joined IS NOT NULL GROUP BY 1 ORDER BY 2 DESC LIMIT 50"),
    q("SELECT to_char(to_timestamp(joined/1000) AT TIME ZONE 'Asia/Tashkent','YYYY-MM-DD') d,count(*)::int n FROM users WHERE joined>=$1 GROUP BY 1", [today - 29 * DAY]),
    q(`SELECT id,text,btn,url,lang,at,done,n,sent,failed,del,gone,(SELECT count(*)::int FROM ad_msgs m WHERE m.aid=ads.id) "left" FROM ads ORDER BY at DESC LIMIT 20`), people(0)]);
  for (const a of ads) if (a.done && a.sent && !a.left && !a.del) a.code = code(a.id); // raqami saqlanmagan eski reklama
  return { ...n, langs, srcs, days, ads, who };
}
function valid(b) {
  const text = s(b.text, 1000), btn = s(b.btn, 40), url = s(b.url, 300), lang = LANGS.includes(b.lang) ? b.lang : "";
  if (!text) throw new Bad("Xabar matnini yozing", "field");
  if (text.length > 1000 || btn.length > 40 || url.length > 300) throw new Bad("Matn juda uzun", "field");
  if (!btn !== !url) throw new Bad("Tugma uchun yozuv ham, havola ham kerak", "field");
  if (url && !/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Bad("Havola https:// bilan boshlansin", "field");
  return { text, btn, url, lang };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
/** Telegram "sekinroq" desa (429), bir marta kutib qayta yuboradi */
async function call(method, data) {
  const one = () => tg(method, data).catch(() => ({ ok: false })), r = await one();
  if (r.error_code !== 429) return r;
  await wait(Math.min(20, r.parameters?.retry_after || 3) * 1000); return one();
}
async function post(uid, l, ad) {
  const r = await call("sendMessage", { chat_id: Number(uid), ...adText(ad, l) });
  if (r.ok && r.result?.message_id) await q("INSERT INTO ad_msgs(aid,uid,mid) VALUES($1,$2,$3) ON CONFLICT DO NOTHING", [ad.id, uid, r.result.message_id]);
  if (r.error_code === 403) await q("UPDATE users SET off=$2 WHERE id=$1", [uid, Date.now()]); // botni to'xtatgan
  return !!r.ok;
}
/** Navbatdagi odamlarga yuboradi. Har odam avval band qilinadi, shuning uchun ikki marta bosilsa ham xabar takrorlanmaydi. */
async function go(aid) {
  const t0 = Date.now();
  for (;;) {
    const [ad] = await q("SELECT *,cur::text cur FROM ads WHERE id=$1", [aid]);
    if (!ad) throw new Bad("Xabar topilmadi");
    if (ad.done || Date.now() - t0 > 12e3) return { done: !!ad.done, n: ad.n, sent: ad.sent, failed: ad.failed };
    const list = await q(`SELECT id::text id,coalesce(lang,'uz') lang FROM users WHERE ${TO} AND id>$2 AND joined<$3 AND NOT EXISTS(SELECT 1 FROM ad_msgs m WHERE m.aid=$4 AND m.uid=users.id) ORDER BY users.id LIMIT 20`, [ad.lang, ad.cur, ad.at, aid]); // users.id: "id" matn bo'lib saralanardi va qisqa raqamli odamlar tushib qolardi
    if (!list.length) { await q("UPDATE ads SET done=$2 WHERE id=$1 AND done IS NULL", [aid, Date.now()]); continue; }
    if (!(await q("UPDATE ads SET cur=$3 WHERE id=$1 AND cur=$2 AND done IS NULL RETURNING id", [aid, ad.cur, list.at(-1).id])).length) { await wait(300); continue; }
    const t = Date.now(), ok = (await Promise.all(list.map(u => post(u.id, u.lang, ad)))).filter(Boolean).length;
    await q("UPDATE ads SET sent=sent+$2,failed=failed+$3 WHERE id=$1", [aid, ok, list.length - ok]);
    await wait(Math.max(0, 1000 - (Date.now() - t))); // Telegram chegarasi: sekundiga 30 tagacha
  }
}
/** Reklamani hamma chatdan o'chiradi. Telegram 48 soatdan eski xabarni o'chirtirmaydi: unda matni va tugmalari olib tashlanadi. */
async function undo(aid) {
  const t0 = Date.now();
  await q("UPDATE ads SET del=coalesce(del,$2),done=coalesce(done,$2) WHERE id=$1", [aid, Date.now()]);
  for (;;) {
    const list = Date.now() - t0 > 12e3 ? [] : await q(`DELETE FROM ad_msgs WHERE aid=$1 AND uid IN (SELECT uid FROM ad_msgs WHERE aid=$1 ORDER BY uid LIMIT 20) RETURNING uid::text uid,mid::text mid,(SELECT lang FROM users u WHERE u.id=ad_msgs.uid) lang`, [aid]);
    if (!list.length) return (await q('SELECT gone,(SELECT count(*)::int FROM ad_msgs WHERE aid=$1) "left" FROM ads WHERE id=$1', [aid]))[0] || { gone: 0, left: 0 };
    const t = Date.now(), ok = (await Promise.all(list.map(async m => {
      const to = { chat_id: Number(m.uid), message_id: Number(m.mid) };
      return (await call("deleteMessage", to)).ok || (await call("editMessageText", { ...to, text: adGone(m.lang) })).ok;
    }))).filter(Boolean).length;
    await q("UPDATE ads SET gone=gone+$2 WHERE id=$1", [aid, ok]);
    await wait(Math.max(0, 1000 - (Date.now() - t)));
  }
}
/** Raqami saqlanmagan eski reklama: admin o'z chatidagi nusxasiga paneldagi kod bilan javob yozadi. Bir vaqtda ketgan xabarlarning raqami yonma-yon
 *  bo'ladi: yonidagilar bittadan tekshiriladi va faqat matni aynan shu reklama bo'lsa o'chiriladi. Kodi noto'g'ri bo'lsa null qaytadi. */
export async function undoOld(uid, key, re) {
  const ad = (await q("SELECT * FROM ads WHERE done IS NOT NULL AND del IS NULL AND sent>0 ORDER BY at DESC LIMIT 20")).find(a => code(a.id) === key);
  if (!ad) return null;
  const same = m => m?.text?.startsWith(ad.text + "\n\n");
  if (!re?.from?.is_bot || !same(re)) return { reply: true };
  const t0 = Date.now(), save = (u, mid) => q("INSERT INTO ad_msgs(aid,uid,mid) VALUES($1,$2,$3) ON CONFLICT DO NOTHING", [ad.id, u, mid]);
  let left = (await q(`SELECT id::text id FROM users WHERE ${LIVE} AND joined<$1 AND id<>$2 AND ($3='' OR coalesce(lang,'uz')=$3) ORDER BY id LIMIT 20`, [ad.at, uid, ad.lang])).map(u => u.id);
  await save(uid, re.message_id);
  for (let d = 1; d <= 30 && left.length && Date.now() - t0 < 7e3; d++) {
    const hit = await Promise.all(left.flatMap(u => [d, -d].map(async k => {
      const r = await call("forwardMessage", { chat_id: uid, from_chat_id: Number(u), message_id: re.message_id + k, disable_notification: true });
      if (!r.ok) return;
      await call("deleteMessage", { chat_id: uid, message_id: r.result.message_id });
      if (same(r.result)) { await save(u, re.message_id + k); return u; }
    })));
    left = left.filter(u => !hit.includes(u));
  }
  return { ...(await undo(ad.id)), sent: ad.sent };
}
export async function botAdmin(b, log, origin) {
  switch (b.do) {
    case "bot": if (process.env.BOT_TOKEN) await commands(origin).catch(e => console.error(e)); return stats();
    case "bot.who": return { list: await people(Math.max(0, Math.floor(Number(b.from)) || 0)) };
    case "ad.count": return (await q(`SELECT count(*)::int n FROM users WHERE ${TO}`, [LANGS.includes(b.lang) ? b.lang : ""]))[0];
    case "ad.test": {
      const ad = valid(b), to = await q("SELECT uid::text uid FROM admins WHERE uid<5e15");
      if (!to.length) throw new Bad("Avval Sozlamalarda Telegram profilingizni admin qiling");
      let n = 0; for (const u of to) if ((await tg("sendMessage", { chat_id: Number(u.uid), ...adText(ad, ad.lang || "uz") })).ok) n++;
      if (!n) throw new Bad("Yetib bormadi: botga /start yozing"); return { n };
    }
    case "ad.new": {
      const ad = valid(b), [{ n }] = await q(`SELECT count(*)::int n FROM users WHERE ${TO}`, [ad.lang]);
      if (!n) throw new Bad("Bu tilda obunachi yo'q");
      if ((await q("SELECT 1 FROM ads WHERE done IS NULL")).length) throw new Bad("Avvalgi xabar hali tugamagan");
      await q("DELETE FROM ad_msgs WHERE aid IN (SELECT id FROM ads WHERE at<$1)", [Date.now() - 60 * DAY]);
      const aid = "d" + crypto.randomBytes(9).toString("base64url"); await q("INSERT INTO ads(id,text,btn,url,lang,at,n) VALUES($1,$2,$3,$4,$5,$6,$7)", [aid, ad.text, ad.btn, ad.url, ad.lang, Date.now(), n]);
      await log("botga xabar yuborildi", n + " kishi: " + ad.text.slice(0, 60)); return { id: aid, n };
    }
    case "ad.more": { // yetmay qolganlarga: olganlar ad_msgs'da turadi, ularga takror bormaydi
      if ((await q("SELECT 1 FROM ads WHERE done IS NULL")).length) throw new Bad("Avvalgi xabar hali tugamagan");
      const r = await q("UPDATE ads SET done=NULL,cur=0,failed=0 WHERE id=$1 AND del IS NULL AND at>$2 AND EXISTS(SELECT 1 FROM ad_msgs m WHERE m.aid=ads.id) RETURNING id", [String(b.id), Date.now() - DAY]);
      if (!r.length) throw new Bad("Bu xabar eskirgan yoki o'chirilgan"); return { ok: true };
    }
    case "ad.go": return go(String(b.id));
    case "ad.del": { const r = await undo(String(b.id)); if (!r.left) await log("reklama chatlardan o'chirildi", r.gone + " ta"); return r; }
    case "ad.stop": await q("UPDATE ads SET done=$2 WHERE id=$1 AND done IS NULL", [String(b.id), Date.now()]); await log("botga xabar to'xtatildi", b.id); return { ok: true };
  }
}
