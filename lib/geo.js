// Foydalanuvchilar qaysi davlat va hududdan: faqat admin panel uchun. Ochiq javoblarga (api/data, profile) hech qachon qo'shilmaydi.
import { q, ADM, km } from "./core.js";
import "../regions.js";

// Vercel bergan ISO 3166-2 kodi → regions.js dagi nom
const ISO = {
  uz: { TK: "Toshkent shahri", TO: "Toshkent viloyati", AN: "Andijon viloyati", BU: "Buxoro viloyati", FA: "Farg'ona viloyati", JI: "Jizzax viloyati", NG: "Namangan viloyati", NW: "Navoiy viloyati",
    QA: "Qashqadaryo viloyati", QR: "Qoraqalpog'iston", SA: "Samarqand viloyati", SI: "Sirdaryo viloyati", SU: "Surxondaryo viloyati", XO: "Xorazm viloyati" },
  kg: { GB: "Bishkek shahri", C: "Chuy viloyati", Y: "Issiqko'l viloyati", N: "Narin viloyati", T: "Talas viloyati", GO: "O'sh shahri", O: "O'sh viloyati", J: "Jalolobod viloyati", B: "Botken viloyati" },
};
// cabinet.js dagi CITY va KGC: ro'yxatdan o'tishda tanlanadigan joylar → regions.js dagi nom
const CITY = { "Toshkent": "Toshkent shahri", "Toshkent viloyati": "Toshkent viloyati", "Qoraqalpog'iston": "Qoraqalpog'iston", "Bishkek": "Bishkek shahri", "O'sh": "O'sh" };
for (const c of ["Andijon", "Buxoro", "Farg'ona", "Jizzax", "Namangan", "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo", "Surxondaryo", "Xorazm", "Chuy", "Jalolobod", "Botken", "Issiqko'l", "Narin", "Talas"]) CITY[c] = c + " viloyati";
const KG = new Set(["O'sh", ...Object.values(ISO.kg)]);
// Telefon kodi → davlat. Boshqa kodlar noma'lum bo'lib qoladi
const CODE = [["+998", "uz"], ["+996", "kg"], ["+992", "tj"], ["+993", "tm"], ["+994", "az"], ["+76", "kz"], ["+77", "kz"], ["+7", "ru"], ["+90", "tr"], ["+82", "kr"], ["+49", "de"], ["+971", "ae"], ["+48", "pl"], ["+1", "us"]];
const byPhone = ph => CODE.find(([c]) => String(ph || "").startsWith(c))?.[1];

/** IP bo'yicha taxminiy davlat va hudud (Vercel sarlavhalari). IP ning o'zi yozilmaydi. Faqat ro'yxatdan o'tgan odamga, faqat oxirgisi saqlanadi. */
export async function place(req, uid) {
  const cc = String(req.headers["x-vercel-ip-country"] || "").toLowerCase(), reg = String(req.headers["x-vercel-ip-country-region"] || "").toUpperCase();
  if (!/^[a-z]{2}$/.test(cc)) return;
  await q(`INSERT INTO geo(uid,cc,reg,at) SELECT uid,$2,$3,$4 FROM profiles WHERE uid=$1
    ON CONFLICT(uid) DO UPDATE SET cc=excluded.cc,reg=excluded.reg,at=excluded.at`, [uid, cc, /^[A-Z0-9]{1,3}$/.test(reg) ? reg : "", Date.now()]);
}
const named = g => ({ cc: g.cc, reg: ISO[g.cc]?.[g.reg] || g.reg });
/** Shoxobcha hududi: o'z davlatidagi eng yaqin tuman markazi qaysi viloyatda bo'lsa, o'sha. */
export function regionOf(lat, lon, cc) {
  const k = Math.cos(lat * Math.PI / 180); let best = "", min = Infinity;
  for (const [name, , list, c = "uz"] of globalThis.BKG) if (c === cc) for (const [, , a, b] of list) {
    const d = (a - lat) ** 2 + ((b - lon) * k) ** 2;
    if (d < min) { min = d; best = name; }
  }
  return best;
}

/** Botga yuborilgan joylashuvdan faqat davlat va viloyat saqlanadi. Ikki davlatning eng yaqin tuman markazi 100 km dan uzoq bo'lsa, yozilmaydi. */
export async function locate(uid, lat, lon) {
  let best = null, min = 100;
  for (const [reg, , list, cc = "uz"] of globalThis.BKG) for (const [, , a, b] of list) { const d = km(lat, lon, a, b); if (d < min) { min = d; best = { cc, reg }; } }
  if (best) await q(`INSERT INTO geo_loc(uid,cc,reg,at) SELECT uid,$2,$3,$4 FROM profiles WHERE uid=$1
    ON CONFLICT(uid) DO UPDATE SET cc=excluded.cc,reg=excluded.reg,at=excluded.at`, [uid, best.cc, best.reg, Date.now()]);
}

// Ro'yxatdan o'tishda "O'sh" bitta tanlov, shuning uchun umumiy hisobda shahar va viloyat birga sanaladi
const osh = r => /^O'sh /.test(r.reg) ? { ...r, reg: "O'sh" } : r;
const own = city => !city || city === "-" ? null : CITY[city] ? { cc: KG.has(CITY[city]) ? "kg" : "uz", reg: CITY[city] } : { cc: "", reg: city };
const NO = { cc: "?", reg: "" };
const DAYS = [1, 7, 30], REAL = `e.kind='prices' AND e.uid<>${ADM} AND e.adm IS NOT TRUE`; // admin narxni istalgan joydan yozadi, shuning uchun uniki sanalmaydi
/** Toshkent vaqti bilan shuncha kunlik davrning boshi (1 = bugun). 0: hamma vaqt. */
const since = n => DAYS.includes(Number(n)) ? Math.floor((Date.now() + 18e6) / 864e5 - n + 1) * 864e5 - 18e6 : 0;

/** Odamlar guruhlari: [{uids, cc, reg, src}]. Bazadan kam ma'lumot olish uchun bir xillari bazaning o'zida yig'iladi.
    all: har odam bir marta. Avval botga yuborgan joylashuvi, keyin o'zi tanlagan viloyat, keyin oxirgi narx yozgan joyi, keyin IP, oxirida telefon kodi (faqat davlat).
    st: bitta odam bir nechta hududda bo'lishi mumkin, qolganlarida ro'yxatdan o'tgan hamma odam bor, topilmaganining davlati "?". */
async function groups(by, days, uid = null) {
  const v = [uid, since(days)];
  if (by === "st") return (await q(`SELECT s.lat,s.lon,s.cc,array_agg(DISTINCT e.uid::text) uids FROM events e JOIN stations s ON s.id=e.sid LEFT JOIN profiles p ON p.uid=e.uid
    WHERE ${REAL} AND ($1::bigint IS NULL OR e.uid=$1) AND ($2::float8=0 OR p.created_at>=$2) GROUP BY s.id`, v)).map(r => ({ uids: r.uids, cc: r.cc, reg: regionOf(r.lat, r.lon, r.cc), src: "st" }));
  const rows = await q(`SELECT p.city,g.cc,g.reg,l.cc lcc,l.reg lreg,left(p.phone,4) ph,${by === "all" ? `(SELECT e.sid FROM events e JOIN stations s ON s.id=e.sid WHERE e.uid=p.uid AND ${REAL} ORDER BY e.at DESC LIMIT 1)` : "NULL"} sid,array_agg(p.uid::text) uids
    FROM profiles p LEFT JOIN geo g ON g.uid=p.uid LEFT JOIN geo_loc l ON l.uid=p.uid WHERE ($1::bigint IS NULL OR p.uid=$1) AND p.created_at>=$2 GROUP BY 1,2,3,4,5,6,7`, v);
  const sids = [...new Set(rows.map(r => r.sid).filter(Boolean))];
  const st = new Map((sids.length ? await q("SELECT id,lat,lon,cc FROM stations WHERE id=ANY($1)", [sids]) : []).map(s => [s.id, { cc: s.cc, reg: regionOf(s.lat, s.lon, s.cc) }]));
  return rows.map(r => {
    const o = own(r.city), ip = r.cc ? named(r) : null, ph = byPhone(r.ph);
    if (by === "own") return { uids: r.uids, src: "own", ...(o || NO) };
    if (by === "ip") return { uids: r.uids, src: "ip", ...(ip || NO) };
    return { uids: r.uids, ...(r.lcc ? { ...osh({ cc: r.lcc, reg: r.lreg }), src: "loc" } : o ? { ...o, src: "own" } : st.has(r.sid) ? { ...osh(st.get(r.sid)), src: "st" } : ip ? { ...osh(ip), src: "ip" } : ph ? { cc: ph, reg: "", src: "ph" } : { ...NO, src: "" }) };
  });
}
/** Tanlagan viloyati boshqa ma'lumotga mos kelmaganlar: Map(uid → [{src, cc, reg}]).
    IP bo'yicha poytaxt chiqsa, belgi qo'yilmaydi: mobil internet ko'pincha poytaxt orqali o'tadi. */
export async function clash(days, uid = null) {
  const out = new Map(), st = new Map(), same = (a, b) => a.cc === b.cc && a.reg === osh(b).reg;
  for (const g of await groups("st", days, uid)) for (const u of g.uids) st.set(u, [...(st.get(u) || []), { src: "st", cc: g.cc, reg: g.reg }]);
  for (const p of await q(`SELECT p.uid::text uid,p.city,g.cc,g.reg,l.cc lcc,l.reg lreg FROM profiles p LEFT JOIN geo g ON g.uid=p.uid LEFT JOIN geo_loc l ON l.uid=p.uid
    WHERE p.city NOT IN ('','-') AND ($1::bigint IS NULL OR p.uid=$1) AND p.created_at>=$2`, [uid, since(days)])) {
    const o = own(p.city), bad = [], ip = p.cc && named(p), at = st.get(p.uid) || [];
    if (!o.cc) continue;
    if (p.lcc && !same(o, { cc: p.lcc, reg: p.lreg })) bad.push({ src: "loc", cc: p.lcc, reg: p.lreg });
    if (at.length && !at.some(x => same(o, x))) bad.push(at[0]);
    if (ip && (ip.cc !== o.cc || (ip.reg && !same(o, ip) && !/^(Toshkent|Bishkek) /.test(ip.reg)))) bad.push({ src: "ip", ...ip });
    if (bad.length) out.set(p.uid, bad);
  }
  return out;
}
const BY = by => ["ip", "st", "own"].includes(by) ? by : "all";
/** Admin panel: davlat va hudud bo'yicha odamlar soni. days: faqat shu davrda ro'yxatdan o'tganlar. src: umumiy hisobda hudud nimadan olingani. */
export async function regions(by, days) {
  const list = await groups(BY(by), days), ccs = new Map(), regs = new Map(), all = new Map(), src = {};
  const put = (m, k, uids) => { const s = m.get(k) || new Set(); for (const u of uids) s.add(u); m.set(k, s); };
  for (const p of list) { put(all, "", p.uids); put(ccs, p.cc, p.uids); put(regs, p.cc + "|" + p.reg, p.uids); src[p.src] = (src[p.src] || 0) + p.uids.length; }
  const out = (m, f) => [...m].map(([k, s]) => ({ ...f(k), n: s.size })).sort((a, b) => (a.cc === "?") - (b.cc === "?") || (a.reg === "") - (b.reg === "") || b.n - a.n); // noma'lumlar oxirida
  return { by: BY(by), bad: (await clash(days)).size, all: all.get("")?.size || 0, src, ccs: out(ccs, cc => ({ cc })), regs: out(regs, k => ({ cc: k.slice(0, k.indexOf("|")), reg: k.slice(k.indexOf("|") + 1) })) };
}
/** Tanlangan davr, davlat va hudud odamlari. Filtr yo'q bo'lsa null. */
export async function inRegion({ by, cc, reg, days, bad }, odd) {
  if (bad) return [...odd.keys()];
  if (cc == null && !since(days)) return null;
  return [...new Set((await groups(cc == null ? "own" : BY(by), days)).filter(p => cc == null || (p.cc === cc && (reg == null || p.reg === reg))).flatMap(p => p.uids))];
}
/** Bitta odam sahifasi uchun. */
export async function whereIs(uid) {
  const [g] = await q("SELECT cc,reg,at FROM geo WHERE uid=$1", [uid]), [a] = await groups("all", 0, uid), st = new Map((await groups("st", 0, uid)).map(({ cc, reg }) => [cc + reg, { cc, reg }]));
  return { clash: (await clash(0, uid)).get(String(uid)) || [], all: a && a.src ? { cc: a.cc, reg: a.reg, src: a.src } : null, ip: g ? { ...named(g), at: g.at } : null, st: [...st.values()] };
}
