// Foydalanuvchilar qaysi davlat va hududdan: faqat admin panel uchun. Ochiq javoblarga (api/data, profile) hech qachon qo'shilmaydi.
import { q, ADM } from "./core.js";
import "../regions.js";

// Vercel bergan ISO 3166-2 kodi → regions.js dagi nom
const ISO = {
  uz: { TK: "Toshkent shahri", TO: "Toshkent viloyati", AN: "Andijon viloyati", BU: "Buxoro viloyati", FA: "Farg'ona viloyati", JI: "Jizzax viloyati", NG: "Namangan viloyati", NW: "Navoiy viloyati",
    QA: "Qashqadaryo viloyati", QR: "Qoraqalpog'iston", SA: "Samarqand viloyati", SI: "Sirdaryo viloyati", SU: "Surxondaryo viloyati", XO: "Xorazm viloyati" },
  kg: { GB: "Bishkek shahri", C: "Chuy viloyati", Y: "Issiqko'l viloyati", N: "Narin viloyati", T: "Talas viloyati", GO: "O'sh shahri", O: "O'sh viloyati", J: "Jalolobod viloyati", B: "Botken viloyati" },
};
// cabinet.js dagi CITY va KGC bilan bir xil: ro'yxatdan o'tishda tanlanadigan joylar
const CITY = {
  uz: ["Toshkent", "Toshkent viloyati", "Andijon", "Buxoro", "Farg'ona", "Jizzax", "Namangan", "Navoiy", "Qashqadaryo", "Qoraqalpog'iston", "Samarqand", "Sirdaryo", "Surxondaryo", "Xorazm"],
  kg: ["Bishkek", "Chuy", "O'sh", "Jalolobod", "Botken", "Issiqko'l", "Narin", "Talas"],
};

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

/** Har odam va uning hududi: [{uid, cc, reg}]. Narx bo'yicha bitta odam bir nechta hududda bo'lishi mumkin. */
async function people(by, uid = null) {
  if (by === "ip") return (await q("SELECT g.uid::text uid,g.cc,g.reg FROM geo g JOIN profiles p ON p.uid=g.uid WHERE $1::bigint IS NULL OR g.uid=$1", [uid])).map(g => ({ uid: g.uid, ...named(g) }));
  if (by === "st") { // admin narxni istalgan joydan yozadi, shuning uchun uniki sanalmaydi
    const seen = new Map(), at = new Map();
    for (const r of await q(`SELECT DISTINCT e.uid::text uid,s.id,s.lat,s.lon,s.cc FROM events e JOIN stations s ON s.id=e.sid WHERE e.kind='prices' AND e.uid<>${ADM} AND e.adm IS NOT TRUE AND ($1::bigint IS NULL OR e.uid=$1)`, [uid])) {
      if (!at.has(r.id)) at.set(r.id, regionOf(r.lat, r.lon, r.cc));
      const reg = at.get(r.id); seen.set(r.uid + "|" + r.cc + "|" + reg, { uid: r.uid, cc: r.cc, reg });
    }
    return [...seen.values()];
  }
  return (await q("SELECT uid::text uid,city FROM profiles WHERE city NOT IN ('','-') AND ($1::bigint IS NULL OR uid=$1)", [uid])).map(p => ({ uid: p.uid, cc: Object.keys(CITY).find(c => CITY[c].includes(p.city)) || "", reg: p.city }));
}
const BY = by => ["ip", "st"].includes(by) ? by : "own";
/** Admin panel: davlat va hudud bo'yicha odamlar soni. none: ro'yxatdan o'tgan, lekin hududi hali noma'lum. */
export async function regions(by) {
  const list = await people(BY(by)), ccs = new Map(), regs = new Map(), all = new Set(list.map(p => p.uid));
  const put = (m, k, uid) => m.set(k, (m.get(k) || new Set()).add(uid));
  for (const p of list) { put(ccs, p.cc, p.uid); put(regs, p.cc + "|" + p.reg, p.uid); }
  const out = (m, f) => [...m].map(([k, s]) => ({ ...f(k), n: s.size })).sort((a, b) => b.n - a.n);
  const none = BY(by) === "st" ? 0 : (await q("SELECT count(*)::int n FROM profiles"))[0].n - all.size;
  return { by: BY(by), all: all.size, none, ccs: out(ccs, cc => ({ cc })), regs: out(regs, k => ({ cc: k.slice(0, k.indexOf("|")), reg: k.slice(k.indexOf("|") + 1) })) };
}
/** Tanlangan davlat (va hudud) odamlari. Filtr yo'q bo'lsa null. */
export async function inRegion({ by, cc, reg }) {
  if (cc == null) return null;
  return [...new Set((await people(BY(by))).filter(p => p.cc === cc && (reg == null || p.reg === reg)).map(p => p.uid))];
}
/** Bitta odam sahifasi uchun. */
export async function whereIs(uid) {
  const [g] = await q("SELECT cc,reg,at FROM geo WHERE uid=$1", [uid]);
  return { ip: g ? { ...named(g), at: g.at } : null, st: (await people("st", uid)).map(({ cc, reg }) => ({ cc, reg })) };
}
