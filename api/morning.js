import * as c from "../lib/core.js";
import { sendAll } from "../lib/morning.js";

// Vercel jadvali (vercel.json "crons") kuniga ikki marta chaqiradi: UTC 01 va 02 soatlarida, Toshkentda 6:00 dan 8:00 gacha. Ikkinchisi faqat birinchisida olmay qolganlarga yuboradi.
// CRON_SECRET qo'yilgan bo'lsa, usiz so'rov rad etiladi. Qo'yilmagan bo'lsa, faqat shu ikki soatda ishlaydi va har odamga baribir kuniga bitta xabar boradi.
export default c.handler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const key = process.env.CRON_SECRET;
  if (key ? !c.same(req.headers.authorization || "", "Bearer " + key) : ![1, 2].includes(new Date().getUTCHours())) throw new c.Bad("Ruxsat yo'q", "auth", 401);
  if (!process.env.BOT_TOKEN) throw new c.Bad("BOT_TOKEN yo'q", "nokey", 503);
  const r = await sendAll("https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host));
  console.log("ertalab", JSON.stringify(r));
  res.status(200).json({ ok: true });
});
