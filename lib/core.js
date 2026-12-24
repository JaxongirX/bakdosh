import crypto from "node:crypto";
import "../trust.js";

export const FUELS = { metan: "Metan", propan: "Propan", ev: "Elektr", ai80: "AI-80", ai92: "AI-92", ai95: "AI-95", diesel: "Dizel" };
export const PTS = { reports: 10, prices: 5, confirms: 2 };
/** Saytda ochilgan profillar ID si shundan boshlanadi: Telegram ID lari 2^52 dan kichik, to'qnashmaydi. */
export const WEB = 5e15;
const HOUR = 36e5, DAY = 24 * HOUR;
export const REPORTS_MS = 48 * HOUR, PRICES_MS = 14 * DAY, LIMIT_MS = 6e5, NEAR_KM = 0.3;

/** Foydalanuvchiga ko'rsatiladigan xato. */
export class Bad extends Error { constructor(msg, code = "bad", status = 400) { super(msg); this.code = code; this.status = status; } }

let pool, ready;
export async function q(sql, params) {
  if (!pool) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw Object.assign(Error("no db"), { code: "NO_DB" });
    const pg = (await import("pg")).default;
    pool = new pg.Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000 });
    pool.on("error", e => console.error("db", e.message));
  }
  // Yangi jadvallar o'zi qo'shiladi, setup.html ni qayta ochish shart emas.
  await (ready ??= migrate().catch(e => { ready = null; throw e; }));
  return (await pool.query(sql, params)).rows;
}
export const useDb = (p, keep = false) => { pool = p; ready = null; ev = null; evOn = keep; }; // sinov uchun

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS stations(id text PRIMARY KEY, name text NOT NULL, lat float8 NOT NULL, lon float8 NOT NULL,
     fuels text NOT NULL, brand text NOT NULL, addr text NOT NULL, city text NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS events(id text PRIMARY KEY, kind text NOT NULL, uid bigint NOT NULL, at float8 NOT NULL,
     sid text, fuel text, s text, q int, geo bool, p int, rid text, ok bool)`,
  `CREATE INDEX IF NOT EXISTS events_at ON events(kind, at)`,
  `CREATE INDEX IF NOT EXISTS events_uid ON events(uid, at)`,
  `CREATE TABLE IF NOT EXISTS users(id bigint PRIMARY KEY, lat float8, lon float8, loc_at float8, ask_sid text, ask_fuel text)`,
  `CREATE TABLE IF NOT EXISTS subs(sid text, fuel text, uid bigint, PRIMARY KEY(sid, fuel, uid))`,
  // 2-versiya: profil, mashina, xizmatlar, admin
  `ALTER TABLE stations ADD COLUMN IF NOT EXISTS hidden bool NOT NULL DEFAULT false`,
  `ALTER TABLE stations ADD COLUMN IF NOT EXISTS locked bool NOT NULL DEFAULT false`,
  `CREATE TABLE IF NOT EXISTS profiles(uid bigint PRIMARY KEY, name text NOT NULL, city text NOT NULL, username text NOT NULL, agreed_at float8 NOT NULL, created_at float8 NOT NULL, seen_at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS cars(id text PRIMARY KEY, uid bigint NOT NULL, brand text NOT NULL, model text NOT NULL, fuels text NOT NULL, spec jsonb NOT NULL, at float8 NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS cars_uid ON cars(uid)`,
  `CREATE TABLE IF NOT EXISTS items(id text PRIMARY KEY, uid bigint NOT NULL, type text NOT NULL, car text, data jsonb NOT NULL, at float8 NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS items_uid ON items(uid, at)`,
  `CREATE TABLE IF NOT EXISTS features(id text PRIMARY KEY, kind text NOT NULL, icon text NOT NULL, title text NOT NULL, text text NOT NULL, url text NOT NULL DEFAULT '', active bool NOT NULL, sort float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS admins(uid bigint PRIMARY KEY, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS blocked(uid bigint PRIMARY KEY, why text NOT NULL, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings(k text PRIMARY KEY, v text NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS fails(ip text NOT NULL, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS admin_log(at float8 NOT NULL, uid bigint, what text NOT NULL, target text NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS events_rid ON events(rid)`,
  // 3-versiya: yangiliklar, chat, support
  `CREATE TABLE IF NOT EXISTS news(id text PRIMARY KEY, title text NOT NULL, text text NOT NULL, url text NOT NULL, pinned bool NOT NULL, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS chat(id text PRIMARY KEY, uid bigint NOT NULL, text text NOT NULL, at float8 NOT NULL, hidden bool NOT NULL DEFAULT false, checked bool NOT NULL DEFAULT false)`,
  `CREATE INDEX IF NOT EXISTS chat_at ON chat(at)`,
  `CREATE TABLE IF NOT EXISTS chat_reports(mid text NOT NULL, uid bigint NOT NULL, at float8 NOT NULL, PRIMARY KEY(mid, uid))`,
  `CREATE TABLE IF NOT EXISTS support(id text PRIMARY KEY, uid bigint NOT NULL, admin bool NOT NULL, text text NOT NULL, at float8 NOT NULL, seen bool NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS support_uid ON support(uid, at)`,
  // 4-versiya: saytdan login va parol bilan kirish
  `CREATE TABLE IF NOT EXISTS logins(login text PRIMARY KEY, uid bigint NOT NULL UNIQUE, hash text NOT NULL, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions(id text PRIMARY KEY, uid bigint NOT NULL, exp float8 NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessions_uid ON sessions(uid)`,
  `CREATE TABLE IF NOT EXISTS tries(k text NOT NULL, at float8 NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS tries_k ON tries(k, at)`,
  // 5-versiya: elektr zaryadlash, taklif qilingan joylar, sayt bildirishnomalari, tiklash kodi
  `ALTER TABLE stations ADD COLUMN IF NOT EXISTS plugs text NOT NULL DEFAULT ''`,
  `ALTER TABLE logins ADD COLUMN IF NOT EXISTS rec text`,
  `CREATE TABLE IF NOT EXISTS proposals(id text PRIMARY KEY, uid bigint NOT NULL, name text NOT NULL, lat float8 NOT NULL, lon float8 NOT NULL, fuels text NOT NULL, plugs text NOT NULL, note text NOT NULL, at float8 NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS notices(id text PRIMARY KEY, uid bigint NOT NULL, data jsonb NOT NULL, at float8 NOT NULL, seen bool NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS notices_uid ON notices(uid, at)`,
  `CREATE TABLE IF NOT EXISTS push_subs(endpoint text PRIMARY KEY, uid bigint NOT NULL, at float8 NOT NULL)`,
  // 6-versiya: bot tili
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS lang text`,
  // 7-versiya: yangilik ko'rishlari va reaksiyalari
  `CREATE TABLE IF NOT EXISTS news_views(nid text NOT NULL, vid text NOT NULL, PRIMARY KEY(nid, vid))`,
  `CREATE TABLE IF NOT EXISTS news_reacts(nid text NOT NULL, uid bigint NOT NULL, r text NOT NULL, PRIMARY KEY(nid, uid))`,
  // 8-versiya: saytga Telegram bot orqali kirish (5 daqiqalik bir martalik so'rovlar)
  `CREATE TABLE IF NOT EXISTS tg_logins(id text PRIMARY KEY, poll text NOT NULL UNIQUE, num int NOT NULL, uid bigint, at float8 NOT NULL)`,
  // 9-versiya: yangilik turi
  `ALTER TABLE news ADD COLUMN IF NOT EXISTS cat text NOT NULL DEFAULT 'info'`,
  // 10-versiya: mashina rasmlari (brauzer kichraytirib yuboradi)
  `CREATE TABLE IF NOT EXISTS car_pics(id text PRIMARY KEY, car text NOT NULL, uid bigint NOT NULL, data text NOT NULL, at float8 NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS car_pics_uid ON car_pics(uid, car)`,
  // 11-versiya: profil rasmi
  `CREATE TABLE IF NOT EXISTS avatars(uid bigint PRIMARY KEY, data text NOT NULL)`,
  // 12-versiya: chatda xabarga javob
  `ALTER TABLE chat ADD COLUMN IF NOT EXISTS re text`,
  // 13-versiya: o'chirilgan chat xabarlari 30 kungacha adminga ko'rinadi, o'chirilgan profillar ismsiz qayd etiladi
  `ALTER TABLE chat ADD COLUMN IF NOT EXISTS gone float8`,
  `ALTER TABLE chat ADD COLUMN IF NOT EXISTS gone_by text`,
  `CREATE TABLE IF NOT EXISTS gone(at float8 NOT NULL, since float8, n jsonb NOT NULL)`,
  // 14-versiya: ko'rib chiqilgan takliflar ham admin panelda qoladi (state: '' | ok | no)
  `ALTER TABLE proposals ADD COLUMN IF NOT EXISTS state text NOT NULL DEFAULT ''`,
  // 15-versiya: bot obunachilari hisobi va botga xabar yuborish. joined=0: hisob yuritilishidan oldin qo'shilgan
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS joined float8`,
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS src text`,
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS off float8`,
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS noads bool NOT NULL DEFAULT false`,
  `UPDATE users SET joined=0 WHERE joined IS NULL AND NOT EXISTS(SELECT 1 FROM settings WHERE k='bot_stats')`,
  `INSERT INTO settings(k,v) VALUES('bot_stats','1') ON CONFLICT DO NOTHING`,
  `CREATE TABLE IF NOT EXISTS ads(id text PRIMARY KEY, text text NOT NULL, btn text NOT NULL, url text NOT NULL, lang text NOT NULL, at float8 NOT NULL, done float8, n int NOT NULL, sent int NOT NULL DEFAULT 0, failed int NOT NULL DEFAULT 0, cur bigint NOT NULL DEFAULT 0)`,
  // 16-versiya: Telegram tugmasi bilan ro'yxatdan o'tish. phone: odam o'zi yuborgan raqam, nxt: ro'yxatdan keyin ko'rsatiladigan xabar
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT ''`,
  // 5-versiya: Qirg'iziston. Shoxobcha qaysi davlatda (narx shu davlat pulida), chet elda saqlashga alohida rozilik vaqti
  `ALTER TABLE stations ADD COLUMN IF NOT EXISTS cc text NOT NULL DEFAULT 'uz'`,
  `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS abroad_at float8`,
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS nxt text`,
  // 17-versiya: yuborilgan reklamani hamma chatdan o'chirish uchun xabar raqamlari saqlanadi
  `CREATE TABLE IF NOT EXISTS ad_msgs(aid text NOT NULL, uid bigint NOT NULL, mid bigint NOT NULL, PRIMARY KEY(aid, uid))`,
  `ALTER TABLE ads ADD COLUMN IF NOT EXISTS del float8`,
  `ALTER TABLE ads ADD COLUMN IF NOT EXISTS gone int NOT NULL DEFAULT 0`,
  // 18-versiya: saytga kirganlar hisobi. d: Toshkent kuni, ch: tg | app | web, at: shu kungi birinchi kirish, n: necha marta kirgani
  `CREATE TABLE IF NOT EXISTS visits(d text NOT NULL, vid text NOT NULL, ch text NOT NULL, at float8 NOT NULL, n int NOT NULL DEFAULT 1, PRIMARY KEY(d, vid))`,
  // 19-versiya: admin yozgan narx va holat belgisi
  `ALTER TABLE events ADD COLUMN IF NOT EXISTS adm bool`,
  // 20-versiya: yangilikning o'z rasmi (JPEG, base64)
  `CREATE TABLE IF NOT EXISTS news_pics(nid text PRIMARY KEY, data text NOT NULL, at float8 NOT NULL)`,
  // 21-versiya: botda insofga chaqiriq oxirgi marta qachon tasdiqlangani
  `ALTER TABLE users ADD COLUMN IF NOT EXISTS vow float8`,
  // 23-versiya: IP bo'yicha taxminiy davlat va hudud (IP ning o'zi emas), faqat admin panel uchun. Zaxiraga kirmaydi
  `CREATE TABLE IF NOT EXISTS geo(uid bigint PRIMARY KEY, cc text NOT NULL, reg text NOT NULL, at float8 NOT NULL)`,
  // 24-versiya: botga yuborilgan joylashuvdan aniqlangan hudud (aniq joy emas), faqat admin panel uchun. Zaxiraga kirmaydi
  `CREATE TABLE IF NOT EXISTS geo_loc(uid bigint PRIMARY KEY, cc text NOT NULL, reg text NOT NULL, at float8 NOT NULL)`,
  // 25-versiya: OpenStreetMap'da yo'q shoxobchalar (Sariosiyo, joyi Yandex xaritadan). Bo'sh bazaga yozilmaydi, aks holda api/stations.js OpenStreetMap ro'yxatini yuklamay qo'yadi.
  // Admin keyin o'zgartirsa yoki yashirsa, ustidan yozilmaydi
  `INSERT INTO stations(id,name,lat,lon,fuels,brand,addr,city,locked) SELECT v.* FROM (VALUES
    ('asariosiyo1','Metan Shahriobod',38.42926::float8,67.968115::float8,'metan','','Shahriobod mahallasi','Sariosiyo',true),
    ('asariosiyo2','Metan Xonim',38.39498,67.971762,'metan','','Xonim qishlog''i','Sariosiyo',true)) v
    WHERE EXISTS(SELECT 1 FROM stations) ON CONFLICT(id) DO NOTHING`,
  `INSERT INTO features(id,kind,icon,title,text,active,sort) VALUES('log','log','⛽','','',true,10),('remind','remind','🔔','','',true,20),('note','note','📝','','',true,30),('fav','fav','⭐','','',true,40) ON CONFLICT DO NOTHING`,
  // 28-versiya: hamkorlar (moyka, servis, shinomontaj) va chegirmasi. until: chegirmaning oxirgi kuni, bo'sh bo'lsa muddatsiz
  `CREATE TABLE IF NOT EXISTS partners(id text PRIMARY KEY, kind text NOT NULL, name text NOT NULL, lat float8 NOT NULL, lon float8 NOT NULL, addr text NOT NULL, phone text NOT NULL, hours text NOT NULL,
     pct int, deal text NOT NULL, until text NOT NULL, cc text NOT NULL, active bool NOT NULL, at float8 NOT NULL)`,
];
const VERSION = "28"; // 22: stations.cc (davlat) va profiles.abroad_at (chet elda saqlashga rozilik), 23: geo, 24: geo_loc, 25: Sariosiyo shoxobchalari, 28: partners. Jadval faqat bu raqam bazadagidan farq qilsa qo'shiladi: birlashtirganda yangi raqam qo'ying
async function migrate() {
  try { if ((await pool.query("SELECT v FROM settings WHERE k='schema'")).rows[0]?.v === VERSION) return; } catch (e) { if (e.code !== "42P01") throw e; }
  for (const s of SCHEMA) try { await pool.query(s); } catch (e) { if (!["23505", "42P07", "42701"].includes(e.code)) throw e; } // bir vaqtda ikki server ishga tushsa
  await pool.query("INSERT INTO settings(k,v) VALUES('schema',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [VERSION]);
}

export function km(a, b, c, d) {
  const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(x)));
}
export const same = (a, b) => { const h = x => crypto.createHash("sha256").update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const mac = (text, n) => crypto.createHmac("sha256", process.env.BOT_TOKEN || "").update(text).digest("hex").slice(0, n);
export const hookSecret = () => mac("bakdosh-webhook");
/** Foydalanuvchining o'z yozuvlari (ochiq ID lari): sayt "o'zingiz yozgansiz" deb ko'rsatishi va o'z xabarini tasdiqlatmasligi uchun. Faqat egasiga beriladi. */
export async function mine(uid) {
  const now = Date.now();
  return (await q(`SELECT e.*, t.sid tsid FROM events e LEFT JOIN events t ON t.id=e.rid WHERE e.uid=$1 AND e.at>$2 ORDER BY e.at DESC LIMIT 3000`, [uid, now - PRICES_MS]))
    .map(e => doc(e, e.tsid ?? undefined).id);
}
/** Telegram ID saytda ochiq ko'rinmasligi uchun taxallus. Faqat bazadagi tasdiq ID sida ishlatiladi, ochiq javobga chiqmaydi. */
export const alias = uid => "u" + mac("uid:" + uid, 14);
/** Ochiq /api/data dagi taxallus: har shoxobcha uchun boshqa. Bir shoxobchada kim kim bilan bir xil yozganini ajratish (trust.js) uchun yetadi,
    lekin bitta odamning turli shoxobchalardagi yozuvlarini bir-biriga bog'lab, qayerlarda yurganini kuzatib bo'lmaydi. */
const pub = (uid, sid) => "u" + mac("pub:" + uid + ":" + sid, 14);

/** Telegram Mini App imzosini tekshiradi: foydalanuvchi ID yoki null. */
export function checkInitData(raw, token, maxAge = 86400) {
  try {
    if (!raw || !token) return null;
    const p = new URLSearchParams(raw), hash = p.get("hash") || "";
    p.delete("hash");
    const text = [...p].map(([k, v]) => `${k}=${v}`).sort().join("\n");
    const key = crypto.createHmac("sha256", "WebAppData").update(token).digest();
    const id = JSON.parse(p.get("user")).id, age = Date.now() / 1000 - Number(p.get("auth_date"));
    return same(crypto.createHmac("sha256", key).update(text).digest("hex"), hash) && age <= maxAge && Number.isSafeInteger(id) ? id : null;
  } catch { return null; }
}

const row = { reports: e => ({ id: e.id, sid: e.sid, fuel: e.fuel, s: e.s, q: e.q, geo: e.geo, ...(e.adm && { adm: true }), at: e.at, uid: pub(e.uid, e.sid) }),
  prices: e => ({ id: e.id, sid: e.sid, fuel: e.fuel, p: e.p, geo: !!e.geo, ...(e.adm && { adm: true }), at: e.at, uid: pub(e.uid, e.sid) }),
  confirms: (e, sid) => { const u = pub(e.uid, sid ?? e.rid); return { id: e.rid + "_" + u, rid: e.rid, ok: e.ok, w: e.q || 1, at: e.at, uid: u }; } };
/** Ochiq ko'rinish. Tasdiq uchun sid: tasdiqlangan xabarning shoxobchasi (taxallus shu xabar egasinikiga mos bo'lishi uchun). */
export const doc = (e, sid) => row[e.kind](e, sid);
/** Ro'yxatdagi hamma yozuvning ochiq ko'rinishi: tasdiqlarga xabarning shoxobchasi topib beriladi. */
export const docs = list => { const at = new Map(list.filter(e => e.kind !== "confirms").map(e => [e.id, e.sid])); return list.map(e => doc(e, at.get(e.rid))); };

// Bazadan chiqadigan trafik cheklangan (bepul tarifda oyiga 5 GB). Shuning uchun har server o'qiganini xotirada saqlaydi va keyin faqat yangi yozuvlarni so'raydi.
// Yozuv o'chirilsa "evv" belgisi o'zgaradi (dropped) va hamma server ro'yxatni boshidan o'qiydi.
let ev = null, evOn = true; // { v, at, full, rows: Map }
const EV = "SELECT * FROM events WHERE (kind='reports' AND at>$1) OR (kind IN ('prices','confirms') AND at>$2) ORDER BY at DESC LIMIT 8000";
export const dropped = () => q("INSERT INTO settings(k,v) VALUES('evv',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v", [crypto.randomUUID()]);
export async function snapshot() {
  const now = Date.now(), r0 = now - REPORTS_MS, p0 = now - PRICES_MS, out = { reports: [], prices: [], confirms: [] };
  const v = (await q("SELECT v FROM settings WHERE k='evv'"))[0]?.v || "", old = evOn && ev && ev.v === v && now - ev.full < 36e5 ? ev : null;
  const from = old ? old.at - 12e4 : 0, rows = new Map(old?.rows);
  for (const e of await q(EV, [Math.max(r0, from), Math.max(p0, from)])) rows.set(e.id, e);
  for (const [k, e] of rows) if (e.at <= (e.kind === "reports" ? r0 : p0)) rows.delete(k);
  if (evOn) ev = { v, at: now, full: old ? old.full : now, rows };
  const seen = new Map(), stale = e => { if (e.kind !== "reports" || now - e.at < 4 * HOUR) return false; const k = e.sid + "|" + e.fuel, n = (seen.get(k) || 0) + 1; seen.set(k, n); return n > 4; }; // eskisidan har shoxobcha va yoqilg'iga oxirgi 4 tasi yetadi
  const sids = new Map([...rows.values()].filter(e => e.kind !== "confirms").map(e => [e.id, e.sid]));
  for (const e of [...rows.values()].sort((a, b) => b.at - a.at).slice(0, 8000)) if (!stale(e)) if (e.kind !== "prices" || globalThis.BKT.fair(e.fuel, e.p)) out[e.kind].push(doc(e, sids.get(e.rid)));
  return out;
}

// Ishonch qoidalari trust.js da, sayt bilan bitta.
export const { status, price } = globalThis.BKT;

/** OpenStreetMap ro'yxatini bazaga yozadi (borini yangilaydi). */
export async function saveStations(list) {
  const rows = list.filter(s => Array.isArray(s) && /^[nwr]\d+$/.test(s[0]) && Number.isFinite(s[2]) && Number.isFinite(s[3])).map(s => ({ id: s[0],
    name: String(s[1] || "").slice(0, 80), lat: s[2], lon: s[3], fuels: (s[4] || []).filter(f => Object.hasOwn(FUELS, f)).join(","),
    brand: String(s[5] || "").slice(0, 80), addr: String(s[6] || "").slice(0, 120), city: String(s[7] || "").slice(0, 60), plugs: String(s[8] || "").slice(0, 120), cc: s[9] === "kg" ? "kg" : "uz" }));
  await q(`INSERT INTO stations(id,name,lat,lon,fuels,brand,addr,city,plugs,cc) SELECT id,name,lat,lon,fuels,brand,addr,city,plugs,cc
    FROM json_to_recordset($1::json) AS x(id text,name text,lat float8,lon float8,fuels text,brand text,addr text,city text,plugs text,cc text)
    ON CONFLICT(id) DO UPDATE SET name=excluded.name,lat=excluded.lat,lon=excluded.lon,fuels=excluded.fuels,brand=excluded.brand,addr=excluded.addr,city=excluded.city,plugs=excluded.plugs,cc=excluded.cc WHERE NOT stations.locked`, [JSON.stringify(rows)]);
  return rows.length;
}
export async function station(sid) {
  const [s] = await q("SELECT * FROM stations WHERE id=$1", [String(sid)]);
  if (!s) throw new Bad("Shoxobcha topilmadi", "station");
  return s;
}
export async function nearest(lat, lon, n = 5) {
  return (await q("SELECT * FROM stations WHERE lat BETWEEN $1::float8-0.7 AND $1::float8+0.7 AND lon BETWEEN $2::float8-0.9 AND $2::float8+0.9 AND NOT hidden ORDER BY (lat-$1::float8)^2+((lon-$2::float8)*cos(radians($1::float8)))^2 LIMIT $3", [lat, lon, n + 10]))
    .map(s => ({ ...s, km: km(lat, lon, s.lat, s.lon) })).sort((a, b) => a.km - b.km)
    .filter((s, _, a) => (s.cc || "uz") === (a[0].cc || "uz")).slice(0, n); // chegara yonida ham faqat eng yaqin shoxobcha turgan davlatniki
}
export async function points(uid) {
  return (await q(`SELECT kind, count(*)::int n FROM events e WHERE uid=$1 AND (kind='confirms' OR NOT EXISTS(SELECT 1 FROM events c WHERE c.rid=e.id
    HAVING count(*) FILTER (WHERE NOT ok)>=2 AND count(*) FILTER (WHERE NOT ok)>count(*) FILTER (WHERE ok))) GROUP BY kind`, [uid])).reduce((a, r) => a + r.n * PTS[r.kind], 0);
}
/** cc: shoxobcha davlati. O'zbekistonda butun so'm, Qirg'izistonda tiyin (87.90 som = 8790) qaytadi. */
export function parsePrice(v, fuel, cc = "uz") {
  const n = globalThis.BKT.parse(v, cc), kg = cc === "kg";
  if (kg ? n < (fuel === "ev" ? 300 : 1000) || n > 50000 : n < 500 || n > 100000) throw new Bad(kg ? "Narxni somda yozing, masalan: 87.90" : "Narxni so'mda yozing, masalan: 5900", "price");
  if (fuel && !globalThis.BKT.fair(fuel, n, cc)) throw new Bad("Bu narx bozor narxiga to'g'ri kelmaydi. Tekshirib, qayta yozing", "price");
  return n;
}

const near = (pos, s) => Array.isArray(pos) && pos.length === 2 && pos.every(Number.isFinite) && km(...pos, s.lat, s.lon) <= NEAR_KM;
/** Narx va tasdiqni ("to'g'ri" / "noto'g'ri") faqat shoxobchaning yonida turgan odam belgilaydi. */
export function mustNear(pos, s) {
  if (near(pos, s)) return;
  if (!Array.isArray(pos)) throw new Bad("Joylashuvingizni yoqing: narx va tasdiq faqat shoxobcha yonida turib belgilanadi", "noloc");
  throw new Bad("Shoxobchadan uzoqdasiz. Narx va tasdiqni 300 metr ichida turib belgilang", "far");
}
export const isAdmin = async uid => (await q("SELECT 1 FROM admins WHERE uid=$1", [uid])).length > 0;
/** Xabar, narx yoki tasdiqni saqlaydi. Vaqt, muallif va masofani server o'zi qo'yadi. */
/** Admin (admins jadvalidagi odam yoki panel orqali: adm=true) istalgan joydan yozadi, yozuvi darhol ishonchli. Panelga parol bilan kirganda uid = ADM. */
export const ADM = 1;
export async function add(uid, b, pos, adm) {
  const at = Date.now(), e = { kind: b.kind, uid, at, sid: null, fuel: null, s: null, q: null, geo: null, p: null, rid: null, ok: null };
  const [w] = await q(`SELECT EXISTS(SELECT 1 FROM blocked WHERE uid=$1) blocked, EXISTS(SELECT 1 FROM settings WHERE k='reg' AND v='1') AND NOT EXISTS(SELECT 1 FROM profiles WHERE uid=$1) reg, EXISTS(SELECT 1 FROM admins WHERE uid=$1) adm`, [uid]);
  adm = adm === true || w.adm;
  if (w.blocked) throw new Bad("Sizga yozish vaqtincha yopilgan", "blocked", 403);
  if (w.reg && !adm) throw new Bad("Avval ilovada ro'yxatdan o'ting", "reg", 403);
  const [{ n }] = await q("SELECT count(*)::int n FROM events WHERE uid=$1 AND at>$2", [uid, at - DAY]);
  if (n >= 200 && !adm) throw new Bad("Bugungi chegara tugadi", "limit", 429);
  let tgt = null, csid; // holati o'zgarishi mumkin bo'lgan shoxobcha va yoqilg'i; tasdiqlangan xabarning shoxobchasi
  if (b.kind === "confirms") {
    const [r] = await q("SELECT e.uid,e.kind,e.sid,e.fuel,s.lat,s.lon,EXISTS(SELECT 1 FROM admins WHERE uid=$2) adm FROM events e LEFT JOIN stations s ON s.id=e.sid WHERE e.id=$1 AND e.kind IN ('reports','prices')", [String(b.rid), uid]);
    if (!r || Number(r.uid) === uid) throw new Bad("Tasdiqlab bo'lmaydi");
    csid = r.sid;
    if (!adm) mustNear(pos, r);
    Object.assign(e, { id: `${b.rid}_${alias(uid)}`, rid: String(b.rid), ok: b.ok === true });
    e.geo = near(pos, r); e.q = e.geo || r.adm ? 2 : 1; // tasdiq og'irligi
    if (r.kind === "reports") tgt = r;
  } else {
    if (!Object.hasOwn(FUELS, b.fuel)) throw new Bad("Noto'g'ri ma'lumot");
    const s = await station(b.sid);
    if (!adm && b.kind !== "reports") mustNear(pos, s); // uzoqdan yozilgan holat qabul qilinadi, lekin faqat sariq bo'ladi (trust.js)
    Object.assign(e, { id: b.kind[0] + crypto.randomUUID().replaceAll("-", "").slice(0, 16), sid: s.id, fuel: b.fuel, geo: near(pos, s), adm });
    if (b.kind === "reports") tgt = e;
    if (b.kind === "prices") e.p = parsePrice(b.p, b.fuel, s.cc);
    else if (b.kind === "reports" && (b.s === "bor" || b.s === "yoq")) {
      e.s = b.s; e.q = b.s === "bor" && [0, 1, 2].includes(b.q) ? b.q : null;
    } else throw new Bad("Noto'g'ri ma'lumot");
    const [old] = await q("SELECT 1 FROM events WHERE uid=$1 AND at>$2 AND kind=$3 AND sid=$4 AND fuel=$5 AND (geo OR NOT $6::bool) LIMIT 1", [uid, at - LIMIT_MS, e.kind, e.sid, e.fuel, e.geo]); // uzoqdan yozib, keyin yetib kelgan odam darhol qayta yoza oladi
    if (old && !adm) throw new Bad("Bitta shoxobchaga 10 daqiqada bir marta yozish mumkin", "limit", 429);
  }
  // Kutayotganlarga faqat ishonchli xabar boradi: joyida yozilgan yoki tasdiqlangan. Zaryadlashda bo'sh joy bo'lishi ham kerak.
  const here = async () => { const x = status(await snapshot(), tgt.sid, tgt.fuel); return x.v === "ok" && (tgt.fuel === "ev" ? x.k === "go" && x.qi === 0 : x.k === "go" || x.k === "wait"); };
  const before = tgt && await here();
  await q(`INSERT INTO events(id,kind,uid,at,sid,fuel,s,q,geo,p,rid,ok,adm) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT(id) DO NOTHING`,
    [e.id, e.kind, uid, at, e.sid, e.fuel, e.s, e.q, e.geo, e.p, e.rid, e.ok, e.adm || null]);
  const arrived = !!tgt && !before && await here();
  return { doc: doc(e, b.kind === "confirms" ? csid : undefined), arrived, sid: tgt?.sid, fuel: tgt?.fuel };
}

/** Xatolarni bir joyda ushlaydi. */
export const handler = fn => async (req, res) => {
  try { await fn(req, res); } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    if (e instanceof Bad) return res.status(e.status).json({ error: e.message, code: e.code });
    if (e.code === "NO_DB" || e.code === "42P01") return res.status(503).json({ error: "Umumiy baza hali ulanmagan", code: "nodb" });
    console.error(e);
    res.status(500).json({ error: "Serverda xato", code: "server" });
  }
};
