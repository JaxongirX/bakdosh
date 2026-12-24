import * as c from "../lib/core.js";
import { must } from "../lib/login.js";
import { conf, usta, left } from "../lib/usta.js";

// GET: AI avto-usta yoqilganmi. POST: {do:"left"} qolgan savollar, aks holda savolga javob.
export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const { on, daily } = conf();
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
    return res.status(200).json({ on, daily });
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  if (!conf().on) throw new c.Bad("AI avto-usta hali yoqilmagan", "ai_off", 503);
  const uid = await must(req), b = req.body || {};
  res.status(200).json(b.do === "left" ? { left: await left(uid) } : await usta(uid, b));
});
