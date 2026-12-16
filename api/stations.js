import { q, handler } from "../lib/core.js";

export default handler(async (req, res) => {
  const s = (await q("SELECT * FROM stations")).map(r => [r.id, r.name, r.lat, r.lon, r.fuels ? r.fuels.split(",") : [], r.brand, r.addr, r.city]);
  res.setHeader("Cache-Control", s.length ? "public, s-maxage=600, stale-while-revalidate=86400" : "no-store");
  res.status(200).json({ s });
});
