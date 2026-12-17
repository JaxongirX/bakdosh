import * as c from "../lib/core.js";
import { profile, act, features } from "../lib/account.js";

// GET: xizmatlar ro'yxati (hammaga ochiq). POST: shaxsiy kabinet, faqat Telegram imzosi bilan.
export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const f = await features(false);
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=300");
    return res.status(200).json({ features: f });
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const raw = req.headers["x-init-data"], uid = c.checkInitData(raw, process.env.BOT_TOKEN);
  if (!uid) throw new c.Bad("Telegram orqali kiring", "auth", 401);
  const b = req.body || {};
  res.status(200).json(b.do === "get" ? await profile(uid) : await act(uid, b, JSON.parse(new URLSearchParams(raw).get("user"))));
});
