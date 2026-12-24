import { handler, same, Bad } from "../lib/core.js";
import { run } from "../lib/remind.js";

// Vercel har kuni soat 9 dan keyin (Toshkent) chaqiradi (vercel.json). Kalit shart emas: ish faqat kunduzi, 10 daqiqada bir marta bajariladi
// va har muddat uchun bitta xabar yuboradi. Vercel'da CRON_SECRET qo'shilsa, u ham tekshiriladi.
export default handler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const key = process.env.CRON_SECRET;
  if (key && !same(req.headers.authorization || "", "Bearer " + key)) throw new Bad("Ruxsat yo'q", "auth", 401);
  const r = await run("https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host));
  if (r.sent || r.failed) console.log("remind", JSON.stringify(r));
  res.status(200).json({ ok: true }); // sonlar ochiq ko'rinmaydi
});
