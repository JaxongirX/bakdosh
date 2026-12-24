// Profil, mashina, xizmatlar va admin panel uchun baza amallari.
import crypto from "node:crypto";
import { q, Bad, WEB, FUELS, saveStations, alias, points, same, docs, add, snapshot, dropped, ADM } from "./core.js";
import { socialAdmin } from "./social.js";
import { resetPass, who, phoneOf } from "./login.js";
import { tell } from "./push.js";
import { backup } from "./backup.js";
import { visits } from "./visits.js";
import { notify } from "./bot.js";
import { botAdmin } from "./ads.js";
import { done } from "./remind.js";
import { regions, inRegion, whereIs, clash } from "./geo.js";
import { forgetUses } from "./usta.js";

const id = p => p + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
const txt = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, n).replace(/[\ud800-\udbff]$/, ""); // emoji yarmidan kesilmasin
const long = (v, n) => String(v ?? "").replace(/\u0000/g, "").trim().slice(0, n).replace(/[\ud800-\udbff]$/, "");
/** Bo'sh bo'lsa null, chegaradan chiqsa xato. */
function num(v, lo, hi, name) {
  if (v === "" || v == null) return null;
  const n = Number(String(v).replace(/\s/g, "").replace(",", "."));
  if (!Number.isFinite(n) || n < lo || n > hi) throw new Bad(`${name}: ${lo} dan ${hi} gacha bo'lsin`, "field");
  return n;
}
const fuels = v => (Array.isArray(v) ? v : []).filter(f => Object.hasOwn(FUELS, f));
const day = (v, name) => { const s = txt(v, 10); if (!s) return null; if (!/^\d{4}-\d\d-\d\d$/.test(s) || isNaN(Date.parse(s))) throw new Bad(name + " noto'g'ri", "field"); return s; };

export const setting = async k => (await q("SELECT v FROM settings WHERE k=$1", [k]))[0]?.v ?? null;

// ---- Foydalanuvchi ----
const SPEC = { year: [1950, 2100, "Yil"], engine: [0.1, 10, "Dvigatel hajmi"], power: [1, 2000, "Quvvat"], tank: [1, 500, "Bak hajmi"], gas: [1, 500, "Gaz balloni"],
  odo: [0, 5000000, "Yurgan yo'li"], oilvol: [0.5, 30, "Moy hajmi"], press: [0.5, 10, "Shina bosimi"], batt: [10, 300, "Akkumulyator"], kwh: [1, 400, "Batareya"], use: [0.5, 100, "Yoqilg'i sarfi"] };
const SPEC_TXT = { oil: 40, tire: 30, note: 500 };
function car(b) {
  const brand = txt(b.brand, 40), model = txt(b.model, 40), f = fuels(b.fuels), spec = {};
  if (!brand || !model) throw new Bad("Marka va modelni yozing", "field");
  if (!f.length) throw new Bad("Yoqilg'i turini tanlang", "field");
  for (const [k, a] of Object.entries(SPEC)) { const n = num(b.spec?.[k], ...a); if (n != null) spec[k] = n; }
  for (const [k, n] of Object.entries(SPEC_TXT)) { const s = txt(b.spec?.[k], n); if (s) spec[k] = s; }
  if (["mt", "at", "cvt", "robot"].includes(b.spec?.gear)) spec.gear = b.spec.gear;
  if (["sedan", "hatch", "wagon", "suv", "van", "pickup"].includes(b.spec?.body)) spec.body = b.spec.body;
  const plate = txt(b.spec?.plate, 20).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  if (plate) spec.plate = plate;
  return { brand, model, fuels: f.join(","), spec };
}
const JPG = d => d.length <= 160000 && /^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(d);
const PICS = 3;
/** Rasmlar ro'yxati: qoladiganlari {id}, yangilari {d} (JPEG, base64). */
function pics(v) {
  if (!Array.isArray(v)) return null;
  const add = v.filter(p => p?.d).map(p => String(p.d)), keep = v.filter(p => p?.id).map(p => String(p.id));
  if (add.length + keep.length > PICS) throw new Bad("Ko'pi bilan 3 ta rasm qo'shiladi", "field");
  for (const d of add) if (!JPG(d)) throw new Bad("Rasmni ochib bo'lmadi, boshqasini tanlang", "field");
  return { add, keep };
}
export const carPics = (uid, car) => q("SELECT id,data d FROM car_pics WHERE uid=$1 AND car=$2 ORDER BY at,id", [uid, String(car)]);
// Xizmatlar saqlaydigan yozuvlar. Yangi xizmat qo'shish uchun shu yerga tekshiruv yozing.
const ITEMS = {
  log: d => { const r = { date: day(d.date, "Sana"), fuel: d.fuel, vol: num(d.vol, 0.1, 1000, "Miqdor"), sum: num(d.sum, 100, 100000000, "Summa"), odo: num(d.odo, 0, 5000000, "Yurgan yo'li") };
    if (!r.date || !Object.hasOwn(FUELS, r.fuel) || !r.vol || !r.sum) throw new Bad("Sana, yoqilg'i, miqdor va summani yozing", "field"); return r; },
  remind: d => { const r = { title: txt(d.title, 80), date: day(d.date, "Sana"), odo: num(d.odo, 0, 5000000, "Yurgan yo'li"), done: d.done === true, tell: d.tell === true || d.tell === "on",
      ...(Object.hasOwn(globalThis.BKGar.KIND, d.kind ?? "") && { kind: d.kind }), em: Math.round(num(d.em, 1, 120, "Sana")) || null, ekm: Math.round(num(d.ekm, 100, 500000, "Yurgan yo'li")) || null };
    if (!r.date) r.em = null; if (r.odo == null) r.ekm = null;
    if (!r.title || (!r.date && r.odo == null)) throw new Bad("Nomi va sana yoki kilometrni yozing", "field"); return r; },
  note: d => { const r = { title: txt(d.title, 80), text: long(d.text, 2000) }; if (!r.title && !r.text) throw new Bad("Qayd bo'sh", "field"); return r; },
  fav: d => { if (!/^[a-z]\w{1,24}$/.test(d.sid || "")) throw new Bad("Shoxobcha topilmadi", "field"); return { sid: d.sid }; },
};

export async function profile(uid) {
  const [p] = await q("SELECT name,city,phone,created_at,(SELECT login FROM logins l WHERE l.uid=profiles.uid) login,(SELECT data FROM avatars a WHERE a.uid=profiles.uid) photo FROM profiles WHERE uid=$1", [uid]);
  if (!p) return { profile: null, admin: await isAdmin(uid) };
  await q("UPDATE profiles SET seen_at=$2 WHERE uid=$1", [uid, Date.now()]);
  const [cars, items, n, pts, admin] = await Promise.all([
    q("SELECT id,brand,model,fuels,spec,(SELECT count(*)::int FROM car_pics p WHERE p.car=cars.id AND p.uid=cars.uid) pics FROM cars WHERE uid=$1 ORDER BY at", [uid]),
    q("SELECT id,type,car,data,at FROM items WHERE uid=$1 ORDER BY at DESC LIMIT 1000", [uid]),
    q("SELECT kind,count(*)::int n FROM events WHERE uid=$1 GROUP BY kind", [uid]), points(uid), isAdmin(uid)]);
  return { profile: { ...p, points: pts, counts: Object.fromEntries(n.map(x => [x.kind, x.n])) }, cars: cars.map(c => ({ ...c, fuels: c.fuels.split(",") })), items, admin };
}
const need = async uid => { if (!(await q("SELECT 1 FROM profiles WHERE uid=$1", [uid])).length) throw new Bad("Avval ro'yxatdan o'ting", "reg", 403); };

// Qirg'iziston shaharlari (cabinet.js dagi CITY bilan bir xil). Qirg'iziston Raqamli kodeksi (2025, 89-modda): ma'lumotni chet elga
// (bizda AQShdagi Vercel/Neon serverlari) o'tkazish uchun alohida, aniq rozilik kerak. Shuning uchun bu foydalanuvchilardan alohida katakcha so'raladi.
export const KG_CITY = new Set(["Bishkek", "Chuy", "O'sh", "Jalolobod", "Botken", "Issiqko'l", "Narin", "Talas"]);
const ABROAD = "Ma'lumotingiz AQShdagi serverda saqlanishiga alohida rozilik bering (Qirg'iziston qonuni talabi)";
const isKg = (city, phone) => KG_CITY.has(city) || String(phone || "").startsWith("+996");
/** Ism, shahar va rozilikni tekshiradi. */
export function person(b, fresh, phone) {
  const name = txt(b.name, 60), city = txt(b.city, 40);
  if (name.length < 2) throw new Bad("Ismingizni yozing", "field");
  if (fresh && b.agree !== true) throw new Bad("Ma'lumot saqlanishiga rozilik bering", "field");
  if (fresh && isKg(city, phone) && b.abroad !== true) throw new Bad(ABROAD, "abroad");
  return { name, city };
}
/** phone: bot qabul qilgan yoki saytdagi formada yozilgan raqam. Raqamsiz yangi profil ochilmaydi. */
export async function act(uid, b, tgUser, phone = "") {
  if (b.do === "register") {
    const { name, city } = person(b);
    const [old] = await q("SELECT abroad_at,phone FROM profiles WHERE uid=$1", [uid]);
    if (!old && b.agree !== true) throw new Bad("Ma'lumot saqlanishiga rozilik bering", "field");
    if (!old && !phone) throw new Bad("Ro'yxatdan o'tish uchun telefon raqamingizni yuboring", "phone");
    if (isKg(city, phone || old?.phone) && b.abroad !== true && !old?.abroad_at) throw new Bad(ABROAD, "abroad");
    const now = Date.now();
    await q(`INSERT INTO profiles(uid,name,city,username,agreed_at,created_at,seen_at,phone,abroad_at) VALUES($1,$2,$3,$4,$5,$5,$5,$6,$7)
      ON CONFLICT(uid) DO UPDATE SET name=excluded.name,city=excluded.city,username=COALESCE(NULLIF(excluded.username,''),profiles.username),seen_at=excluded.seen_at,abroad_at=COALESCE(profiles.abroad_at,excluded.abroad_at)`, [uid, name, city, txt(tgUser?.username, 40), now, phone, b.abroad === true ? now : null]);
  } else if (b.do === "phone") { // Telegram profilida raqamni faqat bot yozadi: u haqiqiy
    await need(uid);
    const n = phoneOf(b.phone);
    if (uid < WEB) throw new Bad("Raqamni Telegram tugmasi bilan yuboring", "field");
    if (!n) throw new Bad("Telefon raqamingizni to'liq yozing, masalan +998 90 123 45 67", "field");
    const [p] = await q("SELECT phone FROM profiles WHERE uid=$1", [uid]);
    await q("UPDATE profiles SET phone=$2 WHERE uid=$1", [uid, n]);
    if (p.phone && p.phone !== n) await q("UPDATE logins SET login=$3 WHERE uid=$1 AND login=$2 AND NOT EXISTS(SELECT 1 FROM logins WHERE login=$3)", [uid, p.phone.slice(1), n.slice(1)]); // login ham shu raqam bo'lsa
  } else if (b.do === "forget") {
    // Kim bo'lgani yozilmaydi: faqat qachon o'chirilgani va sonlar. Shikoyat tushgan chat xabarlari ismsiz 30 kungacha qoladi.
    await q(`INSERT INTO gone(at,since,n) SELECT $2,p.created_at,jsonb_build_object('prices',(SELECT count(*) FROM events WHERE uid=$1 AND kind='prices'),'reports',(SELECT count(*) FROM events WHERE uid=$1 AND kind='reports'),
      'chat',(SELECT count(*) FROM chat WHERE uid=$1),'told',(SELECT count(*) FROM chat m WHERE uid=$1 AND EXISTS(SELECT 1 FROM chat_reports r WHERE r.mid=m.id)),'blocked',EXISTS(SELECT 1 FROM blocked WHERE uid=$1)) FROM profiles p WHERE p.uid=$1`, [uid, Date.now()]);
    await q("UPDATE chat m SET uid=0,gone=coalesce(gone,$2),gone_by='profile' WHERE uid=$1 AND EXISTS(SELECT 1 FROM chat_reports r WHERE r.mid=m.id)", [uid, Date.now()]);
    for (const t of ["items", "cars", "car_pics", "avatars", "events", "subs", "chat", "chat_reports", "support", "logins", "sessions", "proposals", "notices", "push_subs", "news_reacts", "ad_msgs", "geo", "geo_loc", "morning", "profiles"]) await q(`DELETE FROM ${t} WHERE uid=$1`, [uid]);
    await q("DELETE FROM users WHERE id=$1", [uid]);
    await forgetUses(uid);
  } else {
    await need(uid);
    if (b.do === "car") {
      const c = car(b), pc = pics(b.pics), cid = b.id ? String(b.id) : id("c");
      if (b.id) await q("UPDATE cars SET brand=$3,model=$4,fuels=$5,spec=$6 WHERE id=$1 AND uid=$2", [String(b.id), uid, c.brand, c.model, c.fuels, JSON.stringify(c.spec)]);
      else {
        if ((await q("SELECT count(*)::int n FROM cars WHERE uid=$1", [uid]))[0].n >= 5) throw new Bad("Ko'pi bilan 5 ta mashina saqlanadi", "limit");
        await q("INSERT INTO cars(id,uid,brand,model,fuels,spec,at) VALUES($1,$2,$3,$4,$5,$6,$7)", [cid, uid, c.brand, c.model, c.fuels, JSON.stringify(c.spec), Date.now()]);
      }
      if (pc) {
        await q("DELETE FROM car_pics WHERE car=$1 AND uid=$2 AND NOT id=ANY($3::text[])", [cid, uid, pc.keep]);
        if (pc.add.length) await q(`INSERT INTO car_pics(id,car,uid,data,at) SELECT x.id,c.id,c.uid,x.d,$5::float8+x.n FROM unnest($3::text[],$4::text[]) WITH ORDINALITY x(id,d,n), cars c
          WHERE c.id=$1 AND c.uid=$2 AND x.n+(SELECT count(*) FROM car_pics WHERE car=$1)<=${PICS}`, [cid, uid, pc.add.map(() => id("p")), pc.add, Date.now()]);
      }
    } else if (b.do === "photo") {
      const d = String(b.d ?? "");
      if (d && !JPG(d)) throw new Bad("Rasmni ochib bo'lmadi, boshqasini tanlang", "field");
      if (d) await q("INSERT INTO avatars VALUES($1,$2) ON CONFLICT(uid) DO UPDATE SET data=excluded.data", [uid, d]);
      else await q("DELETE FROM avatars WHERE uid=$1", [uid]);
    } else if (b.do === "propose") {
      const lat = num(b.lat, 37, 46, "Joylashuv"), lon = num(b.lon, 55, 74, "Joylashuv"), f = fuels(b.fuels), name = txt(b.name, 80);
      if (lat == null || lon == null) throw new Bad("Joyni xaritada belgilang", "field");
      if (!f.length) throw new Bad("Turini tanlang", "field");
      if ((await q("SELECT 1 FROM blocked WHERE uid=$1", [uid])).length) throw new Bad("Sizga yozish vaqtincha yopilgan", "blocked", 403);
      if ((await q("SELECT count(*)::int n FROM proposals WHERE uid=$1 AND at>$2", [uid, Date.now() - 864e5]))[0].n >= 10) throw new Bad("Bugun 10 ta joy qo'shdingiz, ertaga davom eting", "limit", 429);
      await q("INSERT INTO proposals(id,uid,name,lat,lon,fuels,plugs,note,at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)", [id("q"), uid, name, lat, lon, f.join(","), f.includes("ev") ? txt(b.plugs, 120) : "", txt(b.note, 300), Date.now()]);
    } else if (b.do === "car.del") {
      await q("DELETE FROM items WHERE car=$1 AND uid=$2", [String(b.id), uid]);
      await q("DELETE FROM cars WHERE id=$1 AND uid=$2", [String(b.id), uid]);
      await q("DELETE FROM car_pics WHERE car=$1 AND uid=$2", [String(b.id), uid]);
    } else if (b.do === "item") {
      if (!Object.hasOwn(ITEMS, b.type)) throw new Bad("Noma'lum xizmat");
      const d = ITEMS[b.type](b.data || {});
      let c = null;
      if (b.car) { c = String(b.car); if (!(await q("SELECT 1 FROM cars WHERE id=$1 AND uid=$2", [c, uid])).length) throw new Bad("Mashina topilmadi"); }
      if (b.id) await q("UPDATE items SET data=$3::jsonb||jsonb_strip_nulls(jsonb_build_object('sent',data->'sent')),car=$4 WHERE id=$1 AND uid=$2 AND type=$5", [String(b.id), uid, JSON.stringify(d), c, b.type]);
      else {
        if ((await q("SELECT count(*)::int n FROM items WHERE uid=$1", [uid]))[0].n >= 1000) throw new Bad("Joy to'ldi: eski yozuvlarni o'chiring", "limit");
        if (b.type === "fav" && (await q("SELECT 1 FROM items WHERE uid=$1 AND type='fav' AND data->>'sid'=$2", [uid, d.sid])).length) return profile(uid);
        await q("INSERT INTO items(id,uid,type,car,data,at) VALUES($1,$2,$3,$4,$5,$6)", [id("i"), uid, b.type, c, JSON.stringify(d), Date.now()]);
      }
      if (b.type === "log" && c && d.odo) await q("UPDATE cars SET spec=jsonb_set(spec,'{odo}',to_jsonb($3::float8)) WHERE id=$1 AND uid=$2 AND coalesce((spec->>'odo')::float8,0)<$3::float8", [c, uid, d.odo]);
    } else if (b.do === "odo" || b.do === "remind.done") { // yurgan yo'l; "Bajarildi" bilan birga ham yuboriladi
      const odo = num(b.odo, 0, 5000000, "Yurgan yo'li");
      if (b.do === "odo" && odo == null) throw new Bad("Noto'g'ri ma'lumot", "field");
      if (odo != null) await q("UPDATE cars SET spec=jsonb_set(spec,'{odo}',to_jsonb($3::float8)) WHERE id=$1 AND uid=$2", [String(b.car), uid, odo]);
      if (b.do === "remind.done") await done(uid, b.id);
    } else if (b.do === "item.del") await q("DELETE FROM items WHERE id=$1 AND uid=$2", [String(b.id), uid]);
    else throw new Bad("Noma'lum so'rov");
  }
  return profile(uid);
}
export const features = all => q(`SELECT id,kind,icon,title,text,url,active,sort FROM features ${all ? "" : "WHERE active"} ORDER BY sort,id`);

// ---- Admin ----
export const isAdmin = async uid => !!uid && (await q("SELECT 1 FROM admins WHERE uid=$1", [uid])).length > 0;

/** Telegram'dagi admin yoki SETUP_KEY paroli. Noto'g'ri parol urinishlari cheklanadi. */
/** SETUP_KEY ni tekshiradi. Urinish oldindan yoziladi: bir vaqtda yuborilgan so'rovlar ham sanaladi. Admin panel va setup uchun hisob bitta. */
export async function checkKey(req, key) {
  const real = process.env.SETUP_KEY || "";
  if (real.length < 8) throw new Bad("Vercel'da SETUP_KEY yo'q yoki 8 belgidan qisqa. Qo'shgach, Redeploy qiling.", "nokey", 503);
  const ip = String(req.headers["x-real-ip"] || "?").slice(0, 60), now = Date.now(), at = now + Math.random(), since = now - 15 * 6e4;
  await q("DELETE FROM fails WHERE at<$1", [since]);
  await q("INSERT INTO fails(ip,at) VALUES($1,$2)", [ip, at]);
  const [{ mine, all }] = await q("SELECT count(*) FILTER (WHERE ip=$1)::int mine, count(*)::int \"all\" FROM fails WHERE at>$2", [ip, since]);
  if (mine > 8 || all > 60) { await q("DELETE FROM fails WHERE ip=$1 AND at=$2", [ip, at]); throw new Bad("Ko'p noto'g'ri urinish. 15 daqiqadan keyin qayta kiring.", "wait", 429); }
  if (!same(String(key || ""), real)) throw new Bad("Parol noto'g'ri", "auth", 401);
  await q("DELETE FROM fails WHERE ip=$1 AND at=$2", [ip, at]);
}
// Admin qurilmasi: parol bir marta yoziladi, keyin 60 kun cookie bilan kiradi. Xesh SETUP_KEY bilan bog'langan: kalit almashsa, hamma qurilma chiqib ketadi.
const DEV = -1, DEV_DAYS = 60, devTok = req => /(?:^|;\s*)bk_a=([\w-]{43})(?:;|$)/.exec(req.headers.cookie || "")?.[1];
const devId = t => crypto.createHash("sha256").update(`adm:${process.env.SETUP_KEY}:${t}`).digest("hex");
const devCookie = (res, v, age) => res.setHeader("Set-Cookie", `bk_a=${v}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`);
/** Qurilmani eslab qolish, undan chiqish va hamma qurilmani chiqarish */
export async function device(req, res, a, what) {
  const t = devTok(req);
  if (what === "dev.keep") {
    if (a.who !== "dev") { const n = crypto.randomBytes(32).toString("base64url"); await q("INSERT INTO sessions(id,uid,exp) VALUES($1,$2,$3)", [devId(n), DEV, Date.now() + DEV_DAYS * 864e5]); devCookie(res, n, DEV_DAYS * 86400); await log(a, "admin qurilmasi eslab qolindi", String(req.headers["user-agent"] || "").replace(/^Mozilla\S* /, "")); }
  } else { await q("DELETE FROM sessions WHERE uid=$1 AND ($2::text IS NULL OR id=$2)", [DEV, what === "dev.all" ? null : t ? devId(t) : ""]); devCookie(res, "", 0); if (what === "dev.all") await log(a, "admin qurilmalari chiqarildi", "hammasi"); }
  return { ok: true };
}
export async function adminAuth(req) {
  const uid = await who(req), key = String(req.headers["x-admin-key"] || "");
  if (await isAdmin(uid)) return { uid, who: "tg" };
  const t = devTok(req);
  if (!key && t && /^application\/json/i.test(req.headers["content-type"] || "") && (await q("SELECT 1 FROM sessions WHERE id=$1 AND uid=$2 AND exp>$3", [devId(t), DEV, Date.now()])).length) return { uid, who: "dev" };
  if (!key) throw new Bad("Admin parolini kiriting", "auth", 401);
  await checkKey(req, key);
  return { uid, who: "key" };
}
const log = (a, what, target) => q("INSERT INTO admin_log(at,uid,what,target) VALUES($1,$2,$3,$4)", [Date.now(), a.uid, what, String(target ?? "").slice(0, 120)]);
const DAY = 864e5, like = s => "%" + txt(s, 60).replace(/[\\%_]/g, "\\$&") + "%";

/** Yoqilg'i bo'yicha o'rtacha (mediana) narx. 3 tadan kam narx bo'lsa, solishtirilmaydi. */
/** Har davlat alohida: {uz: {ai92: 13500}, kg: {ai92: 8790}}. Qirg'iziston narxi tiyinda. */
async function medians() {
  const out = { uz: {}, kg: {} };
  for (const r of await q("SELECT COALESCE(s.cc,'uz') cc,e.fuel,percentile_cont(0.5) WITHIN GROUP (ORDER BY e.p)::float8 m,count(*)::int n FROM events e LEFT JOIN stations s ON s.id=e.sid WHERE e.kind='prices' AND e.at>$1 AND e.p BETWEEN ($2::jsonb->COALESCE(s.cc,'uz')->e.fuel->>0)::int AND ($2::jsonb->COALESCE(s.cc,'uz')->e.fuel->>1)::int GROUP BY 1,2", [Date.now() - 14 * DAY, JSON.stringify(globalThis.BKT.RANGES)]))
    if (r.n >= 3 && out[r.cc]) out[r.cc][r.fuel] = r.m;
  return out;
}
async function events({ uid, kind, limit = 100, odd }) {
  const med = await medians();
  const rows = await q(`SELECT e.id,e.kind,e.uid::text uid,e.at,e.sid,e.fuel,e.s,e.q,e.geo,e.p,s.name,s.brand,s.addr,COALESCE(s.cc,'uz') cc,CASE WHEN e.uid=${ADM} THEN 'Admin' ELSE pr.name END who,b.uid IS NOT NULL blocked,
     (SELECT count(*)::int FROM events c WHERE c.rid=e.id AND c.ok) yes,(SELECT count(*)::int FROM events c WHERE c.rid=e.id AND NOT c.ok) bad
    FROM events e LEFT JOIN stations s ON s.id=e.sid LEFT JOIN profiles pr ON pr.uid=e.uid LEFT JOIN blocked b ON b.uid=e.uid
    WHERE e.kind IN ('reports','prices') AND ($1::bigint IS NULL OR e.uid=$1) AND ($2::text IS NULL OR e.kind=$2) ORDER BY e.at DESC LIMIT $3`, [uid ?? null, kind || null, odd ? 1000 : Math.min(300, limit)]);
  for (const r of rows) { const m = (med[r.cc] || med.uz)[r.fuel]; r.odd = (r.kind === "prices" && m > 0 && Math.abs(r.p / m - 1) > 0.3) || (r.kind === "prices" && !globalThis.BKT.fair(r.fuel, r.p, r.cc)) || r.bad > r.yes; if (m) r.med = Math.round(m); }
  return odd ? rows.filter(r => r.odd).slice(0, 200) : rows;
}
/** Boshqaruv panelidagi "Oxirgi faoliyat": narx va holat xabarlari, joy takliflari, shikoyatlar bitta ro'yxatda. */
async function feed(f) {
  const N = 12, out = [], since = Date.now() - 30 * DAY;
  let ev = [], bad = [];
  if (!f || f === "prices") ev = await q(`SELECT e.id,e.kind,e.uid::text uid,e.at,e.sid,e.fuel,e.s,e.p,s.name,s.brand,s.addr,s.city FROM events e LEFT JOIN stations s ON s.id=e.sid
    WHERE e.kind='prices' OR ($1 AND e.kind='reports') ORDER BY e.at DESC LIMIT ${N}`, [!f]);
  if (!f || f === "told") {
    bad = await q(`SELECT e.id,e.kind,e.uid::text uid,c.at,c.n,e.sid,e.fuel,e.s,e.p,s.name,s.brand,s.addr,s.city FROM (SELECT rid,max(at) at,count(*)::int n FROM events WHERE kind='confirms' AND NOT ok AND at>$1 GROUP BY rid) c
      JOIN events e ON e.id=c.rid LEFT JOIN stations s ON s.id=e.sid ORDER BY c.at DESC LIMIT ${N}`, [since]);
    for (const m of await q(`SELECT m.uid::text uid,m.text,m.gone,m.checked,max(r.at) at,count(*)::int n FROM chat_reports r JOIN chat m ON m.id=r.mid GROUP BY m.id ORDER BY 5 DESC LIMIT ${N}`))
      out.push({ t: "chat", uid: m.uid, at: m.at, n: m.n, text: m.text.slice(0, 120), v: m.gone ? "gone" : m.checked ? "ok" : "wait" });
  }
  if (!f || f === "props") for (const p of await q(`SELECT uid::text uid,name,fuels,at,state FROM proposals ORDER BY at DESC LIMIT ${N}`)) out.push({ t: "prop", uid: p.uid, at: p.at, name: p.name, fuels: p.fuels, v: { ok: "ok", no: "gone" }[p.state] || "wait" });
  const all = [...ev, ...bad];
  if (all.length) { // holatini saytdagi bilan bir xil qoida (trust.js) aniqlaydi
    const d = { prices: [], reports: [], confirms: [] };
    const rows = await q("SELECT * FROM events WHERE id=ANY($1) OR rid=ANY($1) OR (kind='prices' AND sid=ANY($2) AND at>$3)", [all.map(e => e.id), all.map(e => e.sid), since]);
    docs(rows).forEach((x, i) => d[rows[i].kind].push(x));
    const V = e => globalThis.BKT.of(d, e).v;
    for (const e of ev) out.push({ t: e.kind, ...e, v: V(e) });
    for (const e of bad) out.push({ ...e, t: "bad", v: V(e) });
  }
  const list = out.sort((x, y) => y.at - x.at).slice(0, N), ids = [...new Set(list.map(x => x.uid))];
  const nm = Object.fromEntries((await q("SELECT uid::text uid,name FROM profiles WHERE uid=ANY($1::bigint[])", [ids])).map(p => [p.uid, p.name])), pt = Object.fromEntries(await Promise.all(ids.map(async i => [i, await points(i)])));
  return list.map(x => ({ ...x, who: Number(x.uid) === ADM ? "Admin" : nm[x.uid], pts: pt[x.uid] }));
}
const uidOf = v => { if (!/^\d{1,16}$/.test(String(v))) throw new Bad("Foydalanuvchi topilmadi"); return String(v); };

export async function admin(a, b, origin) {
  const s = await socialAdmin(b, (what, target) => log(a, what, target), origin);
  if (s) return s;
  const t = await botAdmin(b, (what, target) => log(a, what, target), origin);
  if (t) return t;
  switch (b.do) {
    case "hello": return { who: a.who, tg: !!a.uid, admin: await isAdmin(a.uid) };
    case "claim": // parol bilan kirgan odam Telegram akkauntini admin qiladi
      if (!a.uid) throw new Bad("Avval saytda yoki Telegramda profilingizga kiring");
      await q("INSERT INTO admins(uid,at) VALUES($1,$2) ON CONFLICT DO NOTHING", [a.uid, Date.now()]); await log(a, "admin qo'shildi", a.uid); return { ok: true };
    case "admin.del": await q("DELETE FROM admins WHERE uid=$1", [uidOf(b.uid)]); await log(a, "admin olib tashlandi", b.uid); return { ok: true };
    case "nav": {
      const [n] = await q("SELECT (SELECT count(*)::int FROM profiles) users,(SELECT count(*)::int FROM users WHERE joined IS NOT NULL AND off IS NULL AND id<5e15) bot,(SELECT name FROM profiles WHERE uid=$1) me", [a.uid || null]);
      return { ...await socialAdmin({ do: "todo" }), ...n, odd: (await events({ odd: true })).length };
    }
    case "feed": return { list: await feed(["prices", "props", "told"].includes(b.f) ? b.f : "") };
    case "visits": return visits(Number(b.p));
    case "stats": {
      const per = b.per === 7 ? 7 : 30, now = Date.now(), from = now - per * DAY, was = from - per * DAY, one = async (s, p) => (await q(s, p))[0];
      const [users, act, cars, stations, days, fuel, top] = await Promise.all([
        one("SELECT count(*)::int n, count(*) FILTER (WHERE created_at>$1)::int fresh FROM profiles", [from]),
        one(`SELECT count(DISTINCT uid) FILTER (WHERE at>$1)::int who, count(DISTINCT uid) FILTER (WHERE at<=$1)::int who0,
          count(*) FILTER (WHERE at>$1 AND kind<>'confirms')::int msg, count(*) FILTER (WHERE at<=$1 AND kind<>'confirms')::int msg0 FROM events WHERE at>$2`, [from, was]),
        one("SELECT count(*)::int n FROM cars"), one("SELECT count(*) FILTER (WHERE NOT hidden)::int n, count(*) FILTER (WHERE NOT hidden AND fuels='')::int unk FROM stations"),
        q("SELECT to_char(to_timestamp(at/1000) AT TIME ZONE 'Asia/Tashkent','YYYY-MM-DD') d, count(DISTINCT uid)::int who, count(*) FILTER (WHERE kind='prices')::int p, count(*) FILTER (WHERE kind='reports')::int r FROM events WHERE at>$1 GROUP BY 1", [from - DAY]),
        q("SELECT fuel,count(*)::int n,percentile_cont(0.5) WITHIN GROUP (ORDER BY p)::int med,min(p) lo,max(p) hi FROM events WHERE kind='prices' AND at>$1 AND NOT EXISTS(SELECT 1 FROM stations s WHERE s.id=events.sid AND s.cc<>'uz') AND p BETWEEN ($2::jsonb->fuel->>0)::int AND ($2::jsonb->fuel->>1)::int GROUP BY fuel ORDER BY n DESC", [now - 14 * DAY, JSON.stringify(globalThis.BKT.RANGE)]),
        q("SELECT brand||' '||model car,count(*)::int n FROM cars GROUP BY 1 ORDER BY 2 DESC LIMIT 5")]);
      return { per, users, act, cars: cars.n, stations, days, fuel, top };
    }
    case "regions": return regions(b.by, b.days);
    case "users": { const odd = await clash(b.days); return { list: (await q(`WITH a AS (SELECT uid FROM profiles UNION SELECT uid FROM events WHERE uid<>${ADM} UNION SELECT uid FROM blocked)
      SELECT a.uid::text uid,p.name,p.username,p.phone,(SELECT login FROM logins l WHERE l.uid=a.uid) login,p.city,p.created_at,p.seen_at,b.uid IS NOT NULL blocked,
       (SELECT count(*)::int FROM events e WHERE e.uid=a.uid AND e.kind<>'confirms') events,(SELECT max(at) FROM events e WHERE e.uid=a.uid) last,(SELECT count(*)::int FROM cars c WHERE c.uid=a.uid) cars
      FROM a LEFT JOIN profiles p ON p.uid=a.uid LEFT JOIN blocked b ON b.uid=a.uid
      WHERE ($3::bigint[] IS NULL OR a.uid=ANY($3)) AND ($1='' OR p.name ILIKE $2 OR p.username ILIKE $2 OR (p.phone<>'' AND p.phone LIKE $2) OR a.uid::text=$1 OR EXISTS(SELECT 1 FROM logins l WHERE l.uid=a.uid AND l.login ILIKE $2)) ORDER BY CASE WHEN $4 THEN p.created_at END DESC NULLS LAST,greatest(coalesce(p.seen_at,0),coalesce((SELECT max(at) FROM events e WHERE e.uid=a.uid),0)) DESC LIMIT 200`, [txt(b.find, 60).replace(/^@/, ""), like(txt(b.find, 60).replace(/^@/, "")), await inRegion(b, odd), !!b.days])).map(u => odd.has(u.uid) ? { ...u, clash: true } : u) }; }
    case "user": {
      const uid = uidOf(b.uid);
      const [p] = await q("SELECT name,username,phone,city,created_at,seen_at FROM profiles WHERE uid=$1", [uid]), [bl] = await q("SELECT why,at FROM blocked WHERE uid=$1", [uid]);
      return { uid, geo: await whereIs(uid), login: (await q("SELECT login FROM logins WHERE uid=$1", [uid]))[0]?.login, profile: p || null, blocked: bl || null, admin: await isAdmin(uid), points: await points(uid), cars: await q("SELECT brand,model,fuels,spec-'plate' spec FROM cars WHERE uid=$1 ORDER BY at", [uid]),
        items: (await q("SELECT type,count(*)::int n FROM items WHERE uid=$1 GROUP BY type", [uid])), events: await events({ uid, limit: 50 }) }; // qaydlar matni admin uchun ham yopiq
    }
    case "block": {
      const uid = uidOf(b.uid);
      if (b.on) {
        if (await isAdmin(uid)) throw new Bad("Adminni bloklab bo'lmaydi");
        await q("INSERT INTO blocked(uid,why,at) VALUES($1,$2,$3) ON CONFLICT(uid) DO UPDATE SET why=excluded.why", [uid, txt(b.why, 200), Date.now()]);
        if (b.clean) { await q("DELETE FROM events WHERE uid=$1", [uid]); await dropped(); await q("DELETE FROM chat WHERE uid=$1", [uid]); }
      } else await q("DELETE FROM blocked WHERE uid=$1", [uid]);
      await log(a, b.on ? "bloklandi" + (b.clean ? ", xabarlari o'chirildi" : "") : "blokdan chiqarildi", uid); return { ok: true };
    }
    case "events": return { list: await events({ kind: ["reports", "prices"].includes(b.kind) ? b.kind : null, odd: !!b.odd }) };
    case "event.del": await q("DELETE FROM events WHERE id=$1 OR rid=$1", [String(b.id)]); await dropped(); await log(a, "xabar o'chirildi", b.id); return { ok: true };
    case "stations": return { list: await q(`SELECT * FROM stations WHERE ($1='' OR name ILIKE $2 OR brand ILIKE $2 OR addr ILIKE $2 OR city ILIKE $2 OR id=$1) AND (NOT $3 OR hidden) AND (NOT $4 OR fuels='') AND ($5='' OR cc=$5)
      ORDER BY locked DESC,name='',name LIMIT 100`, [txt(b.find, 60), like(b.find), !!b.hidden, !!b.unknown, b.cc === "kg" || b.cc === "uz" ? b.cc : ""]) };
    case "station.now": { // shoxobchadagi hozirgi narx va holat
      const d = await snapshot(), T = globalThis.BKT, sid = String(b.id);
      return { now: Object.fromEntries(Object.keys(FUELS).map(f => { const s = T.status(d, sid, f), p = T.price(d, sid, f); return [f, { k: s.k, q: s.qi, at: s.at, p: p?.p || null, pat: p?.at || null }]; })) };
    }
    case "station.put": { // admin istalgan joydan yozadi
      const rows = (Array.isArray(b.rows) ? b.rows : []).slice(0, 10), todo = [], uid = a.uid || ADM;
      for (const r of rows) {
        if (/^[012]$/.test(r.s) || r.s === "yoq") todo.push({ kind: "reports", sid: b.id, fuel: r.fuel, s: r.s === "yoq" ? "yoq" : "bor", q: Number(r.s) });
        if (txt(r.p, 20)) todo.push({ kind: "prices", sid: b.id, fuel: r.fuel, p: r.p });
      }
      if (!todo.length) throw new Bad("Holatni tanlang yoki narx yozing", "field");
      for (const x of todo.sort((m, n) => (m.kind < n.kind ? -1 : 1))) { const r = await add(uid, x, null, true); await notify(r, uid).catch(e => console.error(e)); }
      await log(a, "narx/holat yozildi", String(b.id) + " " + todo.map(x => x.fuel + ":" + (x.p || x.s)).join(", ")); return { n: todo.length };
    }
    case "station": {
      const name = txt(b.name, 80), lat = num(b.lat, 37, 46, "Kenglik"), lon = num(b.lon, 55, 74, "Uzunlik");
      if (lat == null || lon == null) throw new Bad("Joylashuvni yozing", "field");
      const v = [name, lat, lon, fuels(b.fuels).join(","), txt(b.brand, 80), txt(b.addr, 120), txt(b.city, 60), !!b.hidden, txt(b.plugs, 120)]; let sid = b.id && String(b.id);
      if (sid) { if (!(await q("UPDATE stations SET name=$2,lat=$3,lon=$4,fuels=$5,brand=$6,addr=$7,city=$8,hidden=$9,plugs=$10,locked=true WHERE id=$1 RETURNING id", [sid, ...v])).length) throw new Bad("Shoxobcha topilmadi"); }
      else { if (!name) throw new Bad("Nomini yozing", "field"); sid = "a" + Date.now(); await q("INSERT INTO stations(id,name,lat,lon,fuels,brand,addr,city,hidden,plugs,locked) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,true)", [sid, ...v]); }
      await log(a, b.id ? "shoxobcha o'zgartirildi" : "shoxobcha qo'shildi", sid + " " + name); return { id: sid };
    }
    case "props": return { list: await q("SELECT r.*,r.uid::text uid,p.name who FROM proposals r LEFT JOIN profiles p ON p.uid=r.uid WHERE r.state='' ORDER BY r.at LIMIT 100") };
    case "prop.ok": {
      const [p] = await q("UPDATE proposals SET state='ok' WHERE id=$1 AND state='' RETURNING *", [String(b.id)]);
      if (!p) throw new Bad("Bu taklif allaqachon ko'rilgan");
      const sid = "u" + p.id.slice(1);
      await q("INSERT INTO stations(id,name,lat,lon,fuels,brand,addr,city,plugs,locked) VALUES($1,$2,$3,$4,$5,'','','',$6,true)", [sid, p.name, p.lat, p.lon, p.fuels, p.plugs]);
      await log(a, "taklif qabul qilindi", sid + " " + p.name);
      await tell([p.uid], { k: "added", sid, name: p.name || (p.fuels === "ev" ? "⚡" : "⛽") }).catch(e => console.error(e));
      return { ok: true };
    }
    case "prop.no": await q("UPDATE proposals SET state='no' WHERE id=$1 AND state=''", [String(b.id)]); await log(a, "taklif rad etildi", b.id); return { ok: true };
    case "import": { // brauzer OpenStreetMap'dan olib bergan ro'yxat
      if (!Array.isArray(b.list) || b.list.length > 1000) throw new Bad("Ro'yxat noto'g'ri");
      const n = await saveStations(b.list); await log(a, "ro'yxat yuklandi", n + " ta"); return { saved: n };
    }
    case "features": return { list: await features(true) };
    case "feature": {
      const url = txt(b.url, 300), title = txt(b.title, 40), v = [txt(b.icon, 8) || "⭐", title, txt(b.text, 200), !!b.active, num(b.sort, 0, 999, "Tartib") ?? 50];
      if (!title && !b.id) throw new Bad("Nomini yozing", "field");
      if (b.id) { const [f] = await q("SELECT kind FROM features WHERE id=$1", [String(b.id)]); if (!f) throw new Bad("Topilmadi");
        if (!title && f.kind === "link") throw new Bad("Nomini yozing", "field");
        if (f.kind === "link" && url && !/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Bad("Havola https:// bilan boshlansin", "field");
        await q("UPDATE features SET icon=$2,title=$3,text=$4,active=$5,sort=$6,url=$7 WHERE id=$1", [String(b.id), ...v, f.kind === "link" ? url : ""]); }
      else { if (url && !/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Bad("Havola https:// bilan boshlansin", "field");
        await q("INSERT INTO features(id,kind,icon,title,text,active,sort,url) VALUES($1,'link',$2,$3,$4,$5,$6,$7)", [id("f"), ...v, url]); }
      await log(a, "xizmat saqlandi", title); return { ok: true };
    }
    case "feature.del": await q("DELETE FROM features WHERE id=$1 AND kind='link'", [String(b.id)]); await log(a, "xizmat o'chirildi", b.id); return { ok: true };
    case "pass.reset": { const uid = uidOf(b.uid), pass = await resetPass(uid); await log(a, "parol yangilandi", uid); return { pass }; }
    case "web.set": await q("INSERT INTO settings(k,v) VALUES('web',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [b.on ? "1" : "0"]); await log(a, "saytda ro'yxatdan o'tish", b.on ? "ochildi" : "yopildi"); return { ok: true };
    case "backup": {
      const r = await backup(process.env.SETUP_KEY);
      await q("INSERT INTO settings(k,v) VALUES('backup_at',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [String(Date.now())]);
      await log(a, "zaxira nusxa olindi", r.rows + " ta yozuv"); return r;
    }
    case "settings": return { devs: (await q("SELECT count(*)::int n FROM sessions WHERE uid=$1 AND exp>$2", [DEV, Date.now()]))[0].n, backup: Number(await setting("backup_at")) || 0, reg: (await setting("reg")) === "1", web: (await setting("web")) !== "0", admins: await q("SELECT a.uid::text uid,p.name,p.username FROM admins a LEFT JOIN profiles p ON p.uid=a.uid ORDER BY a.at"),
      log: await q("SELECT l.at,l.what,l.target,p.name who FROM admin_log l LEFT JOIN profiles p ON p.uid=l.uid ORDER BY l.at DESC LIMIT 60") };
    case "set": await q("INSERT INTO settings(k,v) VALUES('reg',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [b.reg ? "1" : "0"]); await log(a, "ro'yxatdan o'tish sharti", b.reg ? "yoqildi" : "o'chirildi"); return { ok: true };
  }
  throw new Bad("Noma'lum so'rov");
}
