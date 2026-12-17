import crypto from "node:crypto";

export const FUELS = { metan: "Metan", propan: "Propan", ai80: "AI-80", ai92: "AI-92", ai95: "AI-95", diesel: "Dizel" };
export const PTS = { reports: 10, prices: 5, confirms: 2 };
const HOUR = 36e5, DAY = 24 * HOUR;
export const REPORTS_MS = 6 * HOUR, PRICES_MS = 14 * DAY, LIMIT_MS = 6e5, NEAR_KM = 0.3;

/** Foydalanuvchiga ko'rsatiladigan xato. */
export class Bad extends Error { constructor(msg, code = "bad", status = 400) { super(msg); this.code = code; this.status = status; } }

let pool;
export async function q(sql, params) {
  if (!pool) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw Object.assign(Error("no db"), { code: "NO_DB" });
    const pg = (await import("pg")).default;
    pool = new pg.Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000 });
    pool.on("error", e => console.error("db", e.message));
  }
  return (await pool.query(sql, params)).rows;
}
export const useDb = p => { pool = p; }; // sinov uchun

const PROFILES = `CREATE TABLE IF NOT EXISTS profiles(uid bigint PRIMARY KEY, data jsonb NOT NULL, at float8 NOT NULL)`;
export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS stations(id text PRIMARY KEY, name text NOT NULL, lat float8 NOT NULL, lon float8 NOT NULL,
     fuels text NOT NULL, brand text NOT NULL, addr text NOT NULL, city text NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS events(id text PRIMARY KEY, kind text NOT NULL, uid bigint NOT NULL, at float8 NOT NULL,
     sid text, fuel text, s text, q int, geo bool, p int, rid text, ok bool)`,
  `CREATE INDEX IF NOT EXISTS events_at ON events(kind, at)`,
  `CREATE INDEX IF NOT EXISTS events_uid ON events(uid, at)`,
  `CREATE TABLE IF NOT EXISTS users(id bigint PRIMARY KEY, lat float8, lon float8, loc_at float8, ask_sid text, ask_fuel text)`,
  `CREATE TABLE IF NOT EXISTS subs(sid text, fuel text, uid bigint, PRIMARY KEY(sid, fuel, uid))`,
  PROFILES,
];

export function km(a, b, c, d) {
  const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(x)));
}
export const same = (a, b) => { const h = x => crypto.createHash("sha256").update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const mac = (text, n) => crypto.createHmac("sha256", process.env.BOT_TOKEN || "").update(text).digest("hex").slice(0, n);
export const hookSecret = () => mac("bakdosh-webhook");
/** Telegram ID saytda ochiq ko'rinmasligi uchun taxallus. */
export const alias = uid => "u" + mac("uid:" + uid, 14);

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

const row = { reports: e => ({ id: e.id, sid: e.sid, fuel: e.fuel, s: e.s, q: e.q, geo: e.geo, at: e.at, uid: alias(e.uid) }),
  prices: e => ({ id: e.id, sid: e.sid, fuel: e.fuel, p: e.p, at: e.at, uid: alias(e.uid) }),
  confirms: e => ({ id: e.id, rid: e.rid, ok: e.ok, at: e.at, uid: alias(e.uid) }) };
export const doc = e => row[e.kind](e);

export async function snapshot() {
  const now = Date.now(), out = { reports: [], prices: [], confirms: [] };
  for (const e of await q(`SELECT * FROM events WHERE (kind='reports' AND at>$1) OR (kind IN ('prices','confirms') AND at>$2) ORDER BY at DESC LIMIT 8000`,
    [now - REPORTS_MS, now - PRICES_MS])) out[e.kind].push(doc(e));
  return out;
}

// Quyidagi ikki qoida index.html dagi status() va price() bilan bir xil bo'lishi kerak.
export function status(d, sid, fuel, now = Date.now()) {
  const by = new Map(d.reports.map(r => [r.id, r])), t = {};
  for (const c of d.confirms) { const r = by.get(c.rid); if (r && c.uid !== r.uid) t[r.uid] = (t[r.uid] || 0) + (c.ok ? 0.5 : -1); }
  let yes = 0, no = 0, last = null; const que = [0, 0, 0];
  for (const r of d.reports) {
    if (r.sid !== sid || r.fuel !== fuel) continue;
    const age = (now - r.at) / 6e4;
    if (age > 180) continue;
    const w = Math.max(0.2, Math.min(3, 1 + (t[r.uid] || 0))) * 0.5 ** (age / 30) * (r.geo ? 1 : 0.6);
    if (r.s === "bor") { yes += w; if (r.q >= 0 && r.q <= 2) que[r.q] += w; } else no += w;
    if (!last || r.at > last.at) last = r;
  }
  if (!last) return { k: "none", at: null };
  let k = yes >= no ? "go" : "no";
  if (k === "go" && que[2] > 0 && que.indexOf(Math.max(...que)) === 2) k = "wait";
  if (now - last.at > HOUR) k = "old";
  return { k, at: last.at };
}
export const price = (d, sid, fuel) => d.prices.filter(p => p.sid === sid && p.fuel === fuel).sort((a, b) => b.at - a.at)[0] || null;

export async function station(sid) {
  const [s] = await q("SELECT * FROM stations WHERE id=$1", [String(sid)]);
  if (!s) throw new Bad("Shoxobcha topilmadi", "station");
  return s;
}
export async function nearest(lat, lon, n = 5) {
  return (await q("SELECT * FROM stations WHERE lat BETWEEN $1::float8-0.7 AND $1::float8+0.7 AND lon BETWEEN $2::float8-0.9 AND $2::float8+0.9", [lat, lon]))
    .map(s => ({ ...s, km: km(lat, lon, s.lat, s.lon) })).sort((a, b) => a.km - b.km).slice(0, n);
}
export async function points(uid) {
  return (await q("SELECT kind, count(*)::int n FROM events WHERE uid=$1 GROUP BY kind", [uid])).reduce((a, r) => a + r.n * PTS[r.kind], 0);
}
export function parsePrice(v) {
  const m = /^\s*(\d{1,3}(?:[ ., ]\d{3})+|\d+)\s*(?:so['‘’ʻ`]?m|sum|сум)?\s*$/i.exec(String(v));
  const n = m ? Number(m[1].replace(/\D/g, "")) : 0;
  if (n < 500 || n > 100000) throw new Bad("Narxni so'mda yozing, masalan: 5900", "price");
  return n;
}

/** Xabar, narx yoki tasdiqni saqlaydi. Vaqt, muallif va masofani server o'zi qo'yadi. */
export async function add(uid, b, pos) {
  const at = Date.now(), e = { kind: b.kind, uid, at, sid: null, fuel: null, s: null, q: null, geo: null, p: null, rid: null, ok: null };
  const [{ n }] = await q("SELECT count(*)::int n FROM events WHERE uid=$1 AND at>$2", [uid, at - DAY]);
  if (n >= 200) throw new Bad("Bugungi chegara tugadi", "limit", 429);
  if (b.kind === "confirms") {
    const [r] = await q("SELECT uid FROM events WHERE id=$1 AND kind IN ('reports','prices')", [String(b.rid)]);
    if (!r || Number(r.uid) === uid) throw new Bad("Tasdiqlab bo'lmaydi");
    Object.assign(e, { id: `${b.rid}_${alias(uid)}`, rid: String(b.rid), ok: b.ok === true });
  } else {
    if (!Object.hasOwn(FUELS, b.fuel)) throw new Bad("Noto'g'ri ma'lumot");
    const s = await station(b.sid);
    Object.assign(e, { id: b.kind[0] + crypto.randomUUID().replaceAll("-", "").slice(0, 16), sid: s.id, fuel: b.fuel });
    if (b.kind === "prices") e.p = parsePrice(b.p);
    else if (b.kind === "reports" && (b.s === "bor" || b.s === "yoq")) {
      e.s = b.s; e.q = b.s === "bor" && [0, 1, 2].includes(b.q) ? b.q : null;
      e.geo = Array.isArray(pos) && pos.length === 2 && pos.every(Number.isFinite) && km(...pos, s.lat, s.lon) <= NEAR_KM;
    } else throw new Bad("Noto'g'ri ma'lumot");
    const [old] = await q("SELECT 1 FROM events WHERE uid=$1 AND at>$2 AND kind=$3 AND sid=$4 AND fuel=$5 LIMIT 1", [uid, at - LIMIT_MS, e.kind, e.sid, e.fuel]);
    if (old) throw new Bad("Bitta shoxobchaga 10 daqiqada bir marta yozish mumkin", "limit", 429);
  }
  const before = e.kind === "reports" ? status(await snapshot(), e.sid, e.fuel).k : null;
  await q(`INSERT INTO events(id,kind,uid,at,sid,fuel,s,q,geo,p,rid,ok) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT(id) DO NOTHING`,
    [e.id, e.kind, uid, at, e.sid, e.fuel, e.s, e.q, e.geo, e.p, e.rid, e.ok]);
  const ok = k => k === "go" || k === "wait";
  const arrived = e.kind === "reports" && !ok(before) && ok(status(await snapshot(), e.sid, e.fuel).k);
  return { doc: doc(e), arrived };
}

// ---- Profil: mashina, servis daftari, jarimalar. Faqat egasiga ko'rinadi. ----
export const LOG_TYPES = ["oil", "filter", "brake", "tires", "battery", "gas", "other"];
const str = (v, n) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
const num = (v, min, max) => { const s = String(v ?? "").replace(/[\s,]/g, ""), n = Number(s); return s && Number.isFinite(n) && n >= min && n <= max ? Math.round(n) : null; };
const day = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : null;
const rid = v => /^[\w-]{1,24}$/.test(String(v ?? "")) ? String(v) : "x" + crypto.randomUUID().replaceAll("-", "").slice(0, 12);
const rows = (a, n) => Array.isArray(a) ? a.filter(x => x && typeof x === "object").slice(0, n) : [];

/** Brauzerdan kelgan profilni tozalaydi: faqat ma'lum maydonlar, cheklangan uzunlikda. */
export function cleanProfile(p) {
  p = p && typeof p === "object" ? p : {};
  const car = p.car && typeof p.car === "object" ? p.car : {}, due = p.due && typeof p.due === "object" ? p.due : {};
  return {
    car: { make: str(car.make, 40), model: str(car.model, 40), year: num(car.year, 1950, 2100), plate: str(car.plate, 16).toUpperCase(),
      color: str(car.color, 30), fuel: Object.hasOwn(FUELS, car.fuel) ? car.fuel : null, odo: num(car.odo, 0, 3e6),
      vin: str(car.vin, 17).toUpperCase(), techpass: str(car.techpass, 20).toUpperCase() },
    due: { osago: day(due.osago), insp: day(due.insp), gas: day(due.gas) },
    oilEvery: num(p.oilEvery, 1000, 50000),
    log: rows(p.log, 300).map(x => ({ id: rid(x.id), d: day(x.d), km: num(x.km, 0, 3e6), type: LOG_TYPES.includes(x.type) ? x.type : "other",
      note: str(x.note, 200), cost: num(x.cost, 0, 1e10) })),
    fines: rows(p.fines, 300).map(x => ({ id: rid(x.id), d: day(x.d), sum: num(x.sum, 0, 1e10), why: str(x.why, 200), paid: x.paid === true })),
  };
}
// Eski bazalarda jadval yo'q bo'lishi mumkin: setup'ni qayta bosmasdan o'zi yaratiladi.
let profReady;
const profTable = () => profReady ??= q(PROFILES).catch(e => { profReady = null; throw e; });
export async function getProfile(uid) {
  await profTable();
  const [r] = await q("SELECT data FROM profiles WHERE uid=$1", [uid]);
  return r ? r.data : null;
}
export async function saveProfile(uid, data) {
  const p = cleanProfile(data);
  await profTable();
  await q("INSERT INTO profiles(uid,data,at) VALUES($1,$2,$3) ON CONFLICT(uid) DO UPDATE SET data=excluded.data, at=excluded.at", [uid, JSON.stringify(p), Date.now()]);
  return p;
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
