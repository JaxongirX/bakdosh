import { hookSecret, same } from "../lib/core.js";
import { update } from "../lib/bot.js";

// Telegram har bir xabarni shu manzilga yuboradi.
export default async function (req, res) {
  if (!process.env.BOT_TOKEN || !same(req.headers["x-telegram-bot-api-secret-token"] || "", hookSecret())) return res.status(401).end();
  const b = req.body || {};
  try { await update(b, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)); } catch (e) {
    console.error("bot", e);
    // Vaqtinchalik xato bo'lsa, Telegram qayta yuboradi. Bir daqiqadan beri o'tmayotgan xabar tashlab yuboriladi: u qolganlarning navbatini to'xtatmasin
    if (b.message?.date && Date.now() / 1000 - b.message.date < 60) return res.status(500).end();
  }
  res.status(200).json({ ok: true });
}
