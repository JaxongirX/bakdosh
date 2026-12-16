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
    const rows = b.list.filter(s => Array.isArray(s) && /^[nwr]\d+$/.test(s[0]) && Number.isFinite(s[2]) && Number.isFinite(s[3])).map(s => ({ id: s[0],
      name: String(s[1] || "").slice(0, 80), lat: s[2], lon: s[3], fuels: (s[4] || []).filter(f => Object.hasOwn(c.FUELS, f)).join(","),
      brand: String(s[5] || "").slice(0, 80), addr: String(s[6] || "").slice(0, 120), city: String(s[7] || "").slice(0, 60) }));
    await c.q(`INSERT INTO stations(id,name,lat,lon,fuels,brand,addr,city) SELECT id,name,lat,lon,fuels,brand,addr,city
      FROM json_to_recordset($1::json) AS x(id text,name text,lat float8,lon float8,fuels text,brand text,addr text,city text)
      ON CONFLICT(id) DO UPDATE SET name=excluded.name,lat=excluded.lat,lon=excluded.lon,fuels=excluded.fuels,brand=excluded.brand,addr=excluded.addr,city=excluded.city`, [JSON.stringify(rows)]);
    return res.status(200).json({ saved: rows.length });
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
