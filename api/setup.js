import * as c from "../lib/core.js";
import { tg } from "../lib/bot.js";

// setup.html ishlatadi. SETUP_KEY siz hech narsa qilmaydi.
export default c.handler(async (req, res) => {
  const key = process.env.SETUP_KEY || "";
  if (key.length < 8) throw new c.Bad("Vercel'da SETUP_KEY yo'q yoki 8 belgidan qisqa. Qo'shgach, Redeploy qiling.");
  if (req.method !== "POST" || !c.same(req.headers["x-setup-key"] || "", key)) throw Object.assign(new c.Bad("Parol noto'g'ri"), { status: 401 });
  res.setHeader("Cache-Control", "no-store");
  const b = req.body || {};
  if (b.do === "db") {
    for (const s of c.SCHEMA) await c.q(s);
    return res.status(200).json({ ok: true });
  }
  if (b.do === "stations") {
    if (!Array.isArray(b.list) || b.list.length > 1000) throw new c.Bad("Ro'yxat noto'g'ri");
    return res.status(200).json({ saved: await c.saveStations(b.list) });
  }
  if (b.do === "bot") {
    if (!process.env.BOT_TOKEN) throw new c.Bad("Vercel'da BOT_TOKEN yo'q. Qo'shgach, Redeploy qiling.");
    const origin = "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host);
    const me = await tg("getMe", {});
    if (!me.ok) throw new c.Bad("Bot tokeni noto'g'ri");
    const h = await tg("setWebhook", { url: origin + "/api/telegram", secret_token: c.hookSecret(), allowed_updates: ["message", "callback_query"] });
    if (!h.ok) throw new c.Bad("Telegram: " + h.description);
    await tg("setMyCommands", { commands: [{ command: "start", description: "Boshlash" }] });
    await tg("setChatMenuButton", { menu_button: { type: "web_app", text: "Xarita", web_app: { url: origin } } });
    return res.status(200).json({ bot: me.result.username });
  }
  throw new c.Bad("Noma'lum so'rov");
});
