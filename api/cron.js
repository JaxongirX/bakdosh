import { handler, same } from "../lib/core.js";
import { reminders } from "../lib/bot.js";

// Vercel Cron har kuni chaqiradi (vercel.json). Vercel'da CRON_SECRET bo'lishi shart.
export default handler(async (req, res) => {
  const key = process.env.CRON_SECRET || "";
  res.setHeader("Cache-Control", "no-store");
  if (key.length < 8 || !same(req.headers.authorization || "", "Bearer " + key)) return res.status(401).json({ error: "CRON_SECRET" });
  res.status(200).json(await reminders("https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)));
});
