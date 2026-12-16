import { hookSecret, same } from "../lib/core.js";
import { update } from "../lib/bot.js";

// Telegram har bir xabarni shu manzilga yuboradi.
export default async function (req, res) {
  if (!process.env.BOT_TOKEN || !same(req.headers["x-telegram-bot-api-secret-token"] || "", hookSecret())) return res.status(401).end();
  await update(req.body || {}, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host));
  res.status(200).json({ ok: true });
}
