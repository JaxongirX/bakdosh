// Yangiliklar, umumiy chat va murojaatlar (support).
import crypto from "node:crypto";
import { q, Bad, WEB } from "./core.js";
import { chatReply, tg, sendReply, saveLang } from "./bot.js";
import { tell, unseen, notices, publicKey, subscribe, unsubscribe } from "./push.js";

const id = p => p + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
const text = (v, n) => String(v ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, n).replace(/[\ud800-\udbff]$/, "");
const html = s => String(s).replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[x]);
const DAY = 864e5, KEEP = 30 * DAY, HIDE_AT = 3;
const LINK = /(https?:\/\/|www\.|t\.me\/|@[a-z]\w{4,}|\b[\w-]+\.(com|uz|ru|net|org|io|me|bot|xyz|top|site|shop|link|info|online|click)\b)/i;

export const news = (limit = 30) => q(`SELECT id,title,text,url,pinned,at,cat,(SELECT at FROM news_pics p WHERE p.nid=n.id) pic,(SELECT count(*)::int FROM news_views v WHERE v.nid=n.id) views,
  COALESCE((SELECT jsonb_object_agg(r,c) FROM (SELECT r,count(*)::int c FROM news_reacts x WHERE x.nid=n.id GROUP BY r) y),'{}'::jsonb) re FROM news n ORDER BY pinned DESC,at DESC LIMIT $1`, [limit]);
const REACT = ["like", "love", "wow", "sad", "angry"];
/** Ko'rishlarni yozadi (bitta qurilma bitta yangilikka bir marta) va yangi sonlarni, shu odamning reaksiyalarini qaytaradi. */
/** Yangilik rasmi. Manzilda vaqti (v) bor, shuning uchun uzoq keshlanadi. */
export const newsPic = async nid => { const [p] = await q("SELECT data FROM news_pics WHERE nid=$1", [String(nid)]); return p && Buffer.from(p.data, "base64"); };
export async function newsSeen(b, uid, allowed) {
  const ids = (Array.isArray(b.ids) ? b.ids : []).slice(0, 30).map(String), vid = String(b.vid || "");
  if (ids.length && /^[a-z0-9]{16,40}$/.test(vid) && await allowed()) await q("INSERT INTO news_views(nid,vid) SELECT id,$2 FROM news WHERE id=ANY($1::text[]) ON CONFLICT DO NOTHING", [ids, vid]);
  const mine = uid ? await q("SELECT nid,r FROM news_reacts WHERE uid=$1", [uid]) : [];
  return { list: await news(), mine: Object.fromEntries(mine.map(m => [m.nid, m.r])) };
}
const chatOn = async () => (await q("SELECT v FROM settings WHERE k='chat'"))[0]?.v !== "0";
const blocked = async uid => (await q("SELECT 1 FROM blocked WHERE uid=$1", [uid])).length > 0;

// Chatda muallifning ID yoki taxallusi yuborilmaydi: aks holda ismidan qaysi narxni yozganini bilib olish mumkin.
// h: ilova so'nggi marta olgan ro'yxatning izi. O'zgarmagan bo'lsa, 100 ta xabar bazadan qayta chiqmaydi.
async function room(uid, h) {
  const [r] = await q(`WITH l AS (SELECT m.id,m.text,m.at,p.name,m.uid=$1 mine,a.uid IS NOT NULL admin,EXISTS(SELECT 1 FROM chat_reports r WHERE r.mid=m.id AND r.uid=$1) told,
      CASE WHEN m.re IS NOT NULL THEN jsonb_build_object('id',o.id,'name',op.name,'text',left(o.text,140),'mine',coalesce(o.uid=$1,false)) END re
    FROM chat m LEFT JOIN chat o ON o.id=m.re AND NOT o.hidden AND o.gone IS NULL LEFT JOIN profiles op ON op.uid=o.uid LEFT JOIN profiles p ON p.uid=m.uid LEFT JOIN admins a ON a.uid=m.uid
    WHERE NOT m.hidden AND m.gone IS NULL AND m.at>$2 ORDER BY m.at DESC LIMIT 100), j AS (SELECT coalesce(json_agg(l ORDER BY l.at),'[]') j FROM l), z AS (SELECT j, md5(j::text) h FROM j)
    SELECT h, CASE WHEN h=$3 THEN NULL ELSE j END list FROM z`, [uid, Date.now() - KEEP, String(h || "")]);
  return { on: await chatOn(), h: r.h, ...(r.list ? { list: r.list } : { same: true }) };
}
const thread = uid => q("SELECT id,admin,text,at FROM support WHERE uid=$1 ORDER BY at DESC LIMIT 100", [uid]).then(r => r.reverse());

/** Foydalanuvchi so'rovlari. uid Telegram imzosidan olinadi. */
export async function social(uid, b, origin) {
  const now = Date.now();
  switch (b.do) {
    case "badge": return { ...(await q("SELECT count(*)::int support FROM support WHERE uid=$1 AND admin AND NOT seen", [uid]))[0], notes: await unseen(uid) };
    case "react": {
      if (b.r && !REACT.includes(b.r)) throw new Bad("Noma'lum so'rov");
      if (await blocked(uid)) throw new Bad("Sizga yozish vaqtincha yopilgan", "blocked", 403);
      if (b.r) await q("INSERT INTO news_reacts(nid,uid,r) SELECT id,$2,$3 FROM news WHERE id=$1 ON CONFLICT(nid,uid) DO UPDATE SET r=excluded.r", [String(b.id), uid, b.r]);
      else await q("DELETE FROM news_reacts WHERE nid=$1 AND uid=$2", [String(b.id), uid]);
      return newsSeen({}, uid);
    }
    case "notices": return { list: await notices(uid) };
    case "push.key": return { key: await publicKey() };
    case "push.on": await subscribe(uid, b.endpoint); return { ok: true };
    case "push.off": await unsubscribe(uid, b.endpoint); return { ok: true };
    case "chat": await q("UPDATE notices SET seen=true WHERE uid=$1 AND NOT seen AND data->>'k'='chat'", [uid]); return room(uid, b.h);
    case "chat.send": {
      const s = text(b.text, 500);
      if (!s) throw new Bad("Xabar bo'sh", "field");
      if (!(await chatOn())) throw new Bad("Chat vaqtincha yopiq", "off", 403);
      if (!(await q("SELECT 1 FROM profiles WHERE uid=$1", [uid])).length) throw new Bad("Avval ro'yxatdan o'ting", "reg", 403);
      if (await blocked(uid)) throw new Bad("Sizga yozish vaqtincha yopilgan", "blocked", 403);
      const admin = (await q("SELECT 1 FROM admins WHERE uid=$1", [uid])).length > 0;
      if (!admin && LINK.test(s)) throw new Bad("Chatda havola va @username yozib bo'lmaydi", "field");
      const [c] = await q("SELECT count(*) FILTER (WHERE at>$2)::int AS fast,count(*)::int AS day,bool_or(text=$4 AND at>$3) AS same FROM chat WHERE uid=$1 AND at>$5", [uid, now - 3e4, now - 6e5, s, now - DAY]);
      if (c.fast >= 5 || c.day >= 200) throw new Bad("Biroz sekinroq yozing", "limit", 429);
      if (c.same) throw new Bad("Bu xabarni hozirgina yozdingiz", "limit", 429);
      const [o] = b.re ? await q("SELECT id,uid::text uid FROM chat WHERE id=$1 AND NOT hidden AND gone IS NULL", [String(b.re)]) : [];
      if (b.re && !o) throw new Bad("Javob berilayotgan xabar o'chirilgan", "field");
      await q("INSERT INTO chat(id,uid,text,at,re) VALUES($1,$2,$3,$4,$5)", [id("m"), uid, s, now, o?.id ?? null]);
      if (o && Number(o.uid) !== Number(uid)) { // savol egasiga xabar: saytda bildirishnoma, Telegram'da bot orqali
        const [p] = await q("SELECT name FROM profiles WHERE uid=$1", [uid]);
        await Promise.allSettled([tell([o.uid], { k: "chat", name: p.name }), Number(o.uid) < WEB && chatReply(o.uid, p.name, s, origin)]);
      }
      if (c.day === 0) await q("DELETE FROM chat WHERE at<$1", [now - KEEP]);
      return room(uid);
    }
    case "chat.del": await q("UPDATE chat SET gone=$3,gone_by='user' WHERE id=$1 AND uid=$2 AND gone IS NULL", [String(b.id), uid, now]); return room(uid);
    case "chat.report": {
      if (!(await q("SELECT 1 FROM profiles WHERE uid=$1", [uid])).length) throw new Bad("Avval ro'yxatdan o'ting", "reg", 403);
      const [m] = await q("SELECT uid FROM chat WHERE id=$1 AND uid<>$2 AND gone IS NULL", [String(b.id), uid]);
      if (m) {
        await q("INSERT INTO chat_reports(mid,uid,at) VALUES($1,$2,$3) ON CONFLICT DO NOTHING", [String(b.id), uid, now]);
        // Admin tekshirib "joyida" degan xabar qayta yashirilmaydi
        await q("UPDATE chat SET hidden=true WHERE id=$1 AND NOT checked AND (SELECT count(*) FROM chat_reports WHERE mid=$1)>=$2", [String(b.id), HIDE_AT]);
      }
      return room(uid);
    }
    case "support": await q("UPDATE support SET seen=true WHERE uid=$1 AND admin AND NOT seen", [uid]); await q("UPDATE notices SET seen=true WHERE uid=$1 AND data->>'k'='reply'", [uid]); return { list: await thread(uid) };
    case "support.send": {
      const s = text(b.text, 2000);
      if (s.length < 2) throw new Bad("Xabaringizni yozing", "field");
      const [c] = await q("SELECT count(*) FILTER (WHERE at>$2)::int AS hour,count(*)::int AS day FROM support WHERE uid=$1 AND NOT admin AND at>$3", [uid, now - 36e5, now - DAY]);
      if (c.hour >= 10 || c.day >= 30) throw new Bad("Xabaringiz yetib bordi. Javobni kuting.", "limit", 429);
      await q("INSERT INTO support(id,uid,admin,text,at,seen) VALUES($1,$2,false,$3,$4,false)", [id("s"), uid, s, now]);
      await saveLang(uid, b.lang).catch(e => console.error(e));
      if (c.hour === 0) { // har xabarga emas, yangi suhbatga bitta bildirishnoma
        const [p] = await q("SELECT name FROM profiles WHERE uid=$1", [uid]), ad = await q("SELECT uid::text uid FROM admins LIMIT 10");
        await Promise.allSettled(ad.filter(a => Number(a.uid) < WEB).map(a => tg("sendMessage", { chat_id: a.uid, parse_mode: "HTML", text: `💬 <b>Yangi murojaat</b>\n${html(p?.name || "Ro'yxatdan o'tmagan foydalanuvchi")}:\n${html(s.slice(0, 500))}`,
          reply_markup: { inline_keyboard: [[{ text: "Javob berish", web_app: { url: origin + "/admin.html" } }]] } })));
        await tell(ad.map(a => a.uid), { k: "inbox" }).catch(e => console.error(e));
      }
      return { list: await thread(uid) };
    }
  }
  throw new Bad("Noma'lum so'rov");
}

const uidOf = v => { if (!/^\d{1,16}$/.test(String(v))) throw new Bad("Foydalanuvchi topilmadi"); return String(v); };
/** Admin so'rovlari. Tanilmasa undefined qaytaradi. */
export async function socialAdmin(b, log, origin) {
  const now = Date.now();
  switch (b.do) {
    case "news": return { list: await news(100) };
    case "news.save": {
      const cat = ["price", "promo", "info", "road"].includes(b.cat) ? b.cat : "info";
      const title = text(b.title, 120), body = text(b.text, 4000), url = text(b.url, 300);
      if (!title) throw new Bad("Sarlavhani yozing", "field");
      if (url && !/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Bad("Havola https:// bilan boshlansin", "field");
      const pic = String(b.pic ?? ""), nid = b.id ? String(b.id) : id("n"); // pic: yo'q bo'lsa rasm o'zgarmaydi, bo'sh bo'lsa olib tashlanadi
      if (pic && !(pic.length <= 240000 && /^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(pic))) throw new Bad("Rasmni ochib bo'lmadi, boshqasini tanlang", "field");
      if (b.id) await q("UPDATE news SET title=$2,text=$3,url=$4,pinned=$5,cat=$6 WHERE id=$1", [String(b.id), title, body, url, !!b.pinned, cat]);
      else await q("INSERT INTO news(id,title,text,url,pinned,at,cat) VALUES($1,$2,$3,$4,$5,$6,$7)", [nid, title, body, url, !!b.pinned, now, cat]);
      if (pic) await q("INSERT INTO news_pics VALUES($1,$2,$3) ON CONFLICT(nid) DO UPDATE SET data=excluded.data,at=excluded.at", [nid, pic, now]);
      else if (b.pic === "") await q("DELETE FROM news_pics WHERE nid=$1", [nid]);
      await log("yangilik saqlandi", title); return { ok: true };
    }
    case "news.del": await q("DELETE FROM news WHERE id=$1", [String(b.id)]); await q("DELETE FROM news_views WHERE nid=$1", [String(b.id)]); await q("DELETE FROM news_reacts WHERE nid=$1", [String(b.id)]); await q("DELETE FROM news_pics WHERE nid=$1", [String(b.id)]); await log("yangilik o'chirildi", b.id); return { ok: true };
    case "chat.list": return { on: await chatOn(), list: await q(`SELECT m.id,m.uid::text uid,m.text,m.at,m.hidden,p.name,b.uid IS NOT NULL blocked,(SELECT count(*)::int FROM chat_reports r WHERE r.mid=m.id) reports
      FROM chat m LEFT JOIN profiles p ON p.uid=m.uid LEFT JOIN blocked b ON b.uid=m.uid WHERE m.gone IS NULL AND (NOT $1 OR (NOT m.checked AND EXISTS(SELECT 1 FROM chat_reports r WHERE r.mid=m.id))) ORDER BY m.at DESC LIMIT 200`, [!!b.told]) };
    case "deleted": {
      await q("DELETE FROM chat WHERE at<$1", [now - KEEP]);
      if (b.what === "people") return { list: await q("SELECT at,since,n FROM gone ORDER BY at DESC LIMIT 200") };
      return { list: await q(`SELECT m.id,m.uid::text uid,m.text,m.at,m.gone,m.gone_by,p.name,bl.uid IS NOT NULL blocked,(SELECT count(*)::int FROM chat_reports r WHERE r.mid=m.id) reports
        FROM chat m LEFT JOIN profiles p ON p.uid=m.uid LEFT JOIN blocked bl ON bl.uid=m.uid WHERE m.gone IS NOT NULL ORDER BY m.gone DESC LIMIT 200`) };
    }
    case "chat.drop": // birinchi marta "O'chirilganlar"ga o'tadi, u yerdan o'chirilsa butunlay ketadi
      if ((await q("UPDATE chat SET gone=$2,gone_by='admin' WHERE id=$1 AND gone IS NULL RETURNING id", [String(b.id), now])).length) { await log("chat xabari o'chirildi", b.id); return { ok: true }; }
      await q("DELETE FROM chat WHERE id=$1", [String(b.id)]); await q("DELETE FROM chat_reports WHERE mid=$1", [String(b.id)]); await log("chat xabari o'chirildi", b.id); return { ok: true };
    case "chat.ok": await q("UPDATE chat SET hidden=false,checked=true WHERE id=$1", [String(b.id)]); await log("chat xabari joyida deb topildi", b.id); return { ok: true };
    case "chat.set": await q("INSERT INTO settings(k,v) VALUES('chat',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [b.on ? "1" : "0"]); await log("chat", b.on ? "ochildi" : "yopildi"); return { ok: true };
    case "inbox": return { list: await q(`SELECT DISTINCT ON (s.uid) s.uid::text uid,s.text,s.at,s.admin,p.name,p.username,(SELECT count(*)::int FROM support x WHERE x.uid=s.uid AND NOT x.admin AND NOT x.seen) fresh
      FROM support s LEFT JOIN profiles p ON p.uid=s.uid ORDER BY s.uid,s.at DESC`).then(r => r.sort((x, y) => (y.fresh > 0) - (x.fresh > 0) || y.at - x.at).slice(0, 200)) };
    case "thread": { const u = uidOf(b.uid); await q("UPDATE support SET seen=true WHERE uid=$1 AND NOT admin AND NOT seen", [u]);
      const [p] = await q("SELECT name,username FROM profiles WHERE uid=$1", [u]); return { uid: u, profile: p || null, list: await thread(u) }; }
    case "reply": {
      const u = uidOf(b.uid), s = text(b.text, 2000);
      if (!s) throw new Bad("Javobni yozing", "field");
      if (!(await q("SELECT 1 FROM support WHERE uid=$1 LIMIT 1", [u])).length) throw new Bad("Murojaat topilmadi");
      await q("INSERT INTO support(id,uid,admin,text,at,seen) VALUES($1,$2,true,$3,$4,false)", [id("s"), u, s, now]);
      await log("murojaatga javob", u);
      await tell([u], { k: "reply" }).catch(e => console.error(e));
      if (Number(u) >= WEB) return { sent: false, web: true };
      const r = await sendReply(u, s, origin).catch(() => null);
      return { sent: !!r?.ok };
    }
    case "todo": return (await q(`SELECT (SELECT count(DISTINCT uid)::int FROM support WHERE NOT admin AND NOT seen) inbox,(SELECT count(*)::int FROM chat m WHERE m.gone IS NULL AND NOT m.checked AND EXISTS(SELECT 1 FROM chat_reports r WHERE r.mid=m.id)) told,(SELECT count(*)::int FROM proposals WHERE state='') props,(SELECT v::float8 FROM settings WHERE k='backup_at') backup`))[0];
  }
}
