import { q, handler, saveStations, SCHEMA } from "../lib/core.js";
import { partners } from "../lib/partners.js";
import "../osm.js";
import "../nets.js";

// Bazada ro'yxat bo'lsa shuni beradi. Bo'lmasa OpenStreetMap'dan oladi va bazaga saqlab qo'yadi.
/** Zaryadlash joylarini OpenStreetMap'dan bazaga yuklaydi. 10 daqiqada bir martadan ko'p urinmaydi. */
export async function loadEv(force) {
  const now = Date.now();
  const c = await q("INSERT INTO settings(k,v) VALUES('ev_try',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE settings.v::float8<$2 RETURNING k", [String(now), now - (force ? 3e4 : 6e5)]);
  if (!c.length) return null;
  const list = await globalThis.BakdoshOSM.fetchEv();
  for (let i = 0; i < list.length; i += 1000) await saveStations(list.slice(i, i + 1000));
  return list;
}
/** Turi yozilmagan shoxobchani to'ldiradi: kamida 2 haydovchi yozgan yoqilg'i, bo'lmasa nomi yoki tarmog'i. Admin yozganiga tegmaydi. */
async function enrich(rows) {
  const told = new Map(), N = globalThis.BKN;
  for (const e of await q("SELECT sid,fuel FROM events WHERE (kind='reports' AND s='bor') OR kind='prices' GROUP BY sid,fuel HAVING count(DISTINCT uid)>=2").catch(() => [])) told.set(e.sid, [...(told.get(e.sid) || []), e.fuel]);
  return rows.filter(r => r.locked || !N.skip(r.name, r.brand)).map(r => r.fuels || r.locked ? r : { ...r, fuels: [...new Set([...(told.get(r.id) || []), ...N.fuels(r.name, r.brand, r.lat, r.lon)])].join(",") });
}
export default handler(async (req, res) => {
  const load = new URL(req.url, "http://x").searchParams.get("load");
  if (load === "partners") { // hamkor chegirmalari (partners.js)
    const p = await partners();
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=60");
    return res.status(200).json({ p });
  }
  if (load === "ev") {
    const have = await q("SELECT 1 FROM stations WHERE id ~ '^[nwr]' AND fuels='ev' LIMIT 1");
    let list = null, why = "";
    if (!have.length) try { list = await loadEv(); } catch (e) { why = e.message; console.error("ev", e.message); }
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ s: list || [], ...(why && { why: why.slice(0, 120) }) });
  }
  // Har bir davlat faqat o'z shoxobchalarini oladi: ?cc=kg Qirg'iziston, aks holda O'zbekiston.
  // Qirg'iziston shoxobchalari faqat admin paneldagi tugma bilan bazaga yuklanadi.
  const cc = new URL(req.url, "http://x").searchParams.get("cc") === "kg" ? "kg" : "uz";
  let s = [];
  try {
    s = (await enrich(await q("SELECT * FROM stations WHERE NOT hidden AND cc=$1", [cc]))).map(r => [r.id, r.name, r.lat, r.lon, r.fuels ? r.fuels.split(",") : [], r.brand, r.addr, r.city, r.plugs].concat(r.cc && r.cc !== "uz" ? [r.cc] : [])); // 10-ustun: davlat, faqat O'zbekistondan boshqasida
  } catch (e) { if (e.code !== "NO_DB" && e.code !== "42P01") console.error(e); }
  if (s.length) {
    res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
    return res.status(200).json({ s });
  }
  if (cc !== "uz") { res.setHeader("Cache-Control", "public, s-maxage=60"); return res.status(200).json({ s: [] }); }
  try { s = await globalThis.BakdoshOSM.fetchQlever(); } catch (e) {
    console.error("osm", e.message);
    res.setHeader("Cache-Control", "public, s-maxage=60"); // cheklovga tushmaslik uchun tez-tez so'ramaymiz
    return res.status(502).json({ code: "osm" });
  }
  try {
    await q(SCHEMA[0]); // faqat stations jadvali, qolganini setup.html yaratadi
    for (let i = 0; i < s.length; i += 1000) await saveStations(s.slice(i, i + 1000));
  } catch (e) { if (e.code !== "NO_DB") console.error("saqlash", e.message); }
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.status(200).json({ s });
});
