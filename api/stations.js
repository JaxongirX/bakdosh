import { q, handler, saveStations, SCHEMA } from "../lib/core.js";
import "../osm.js";

// Bazada ro'yxat bo'lsa shuni beradi. Bo'lmasa OpenStreetMap'dan oladi va bazaga saqlab qo'yadi.
export default handler(async (req, res) => {
  let s = [];
  try {
    s = (await q("SELECT * FROM stations WHERE NOT hidden")).map(r => [r.id, r.name, r.lat, r.lon, r.fuels ? r.fuels.split(",") : [], r.brand, r.addr, r.city]);
  } catch (e) { if (e.code !== "NO_DB" && e.code !== "42P01") console.error(e); }
  if (s.length) {
    res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
    return res.status(200).json({ s });
  }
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
