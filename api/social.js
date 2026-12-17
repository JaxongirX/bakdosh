import * as c from "../lib/core.js";
import { news, social } from "../lib/social.js";

// GET: yangiliklar (hammaga ochiq). POST: chat va support, faqat Telegram imzosi bilan.
export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const list = await news();
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=300");
    return res.status(200).json({ list });
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const uid = c.checkInitData(req.headers["x-init-data"], process.env.BOT_TOKEN);
  if (!uid) throw new c.Bad("Telegram orqali kiring", "auth", 401);
  res.status(200).json(await social(uid, req.body || {}, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)));
});
