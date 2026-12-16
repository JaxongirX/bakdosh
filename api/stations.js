import { q, handler } from "../lib/core.js";
import "../osm.js";

// Bazada ro'yxat bo'lsa shuni, bo'lmasa OpenStreetMap'dan olib bir kun keshda saqlaydi.
export default handler(async (req, res) => {
  let s = [];
  try {
    s = (await q("SELECT * FROM stations")).map(r => [r.id, r.name, r.lat, r.lon, r.fuels ? r.fuels.split(",") : [], r.brand, r.addr, r.city]);
  } catch (e) { if (e.code !== "NO_DB" && e.code !== "42P01") console.error(e); }
  if (s.length) {
    res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
    return res.status(200).json({ s });
  }
  try { s = await globalThis.BakdoshOSM.fetchQlever(); } catch (e) {
    console.error("osm", e.message);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ code: "osm" });
  }
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.status(200).json({ s });
});
