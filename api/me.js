import * as c from "../lib/core.js";
import { profile, carPics, act, features, person } from "../lib/account.js";
import { phoneOf, must, join, enter, leave, change, recover, tgNew, tgCheck } from "../lib/login.js";

// GET: xizmatlar ro'yxati (hammaga ochiq). POST: shaxsiy kabinet, Telegram imzosi yoki sayt sessiyasi bilan.
export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const f = await features(false);
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=300");
    return res.status(200).json({ features: f });
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const b = req.body || {}, send = x => res.status(200).json(x);
  if (b.do === "join") { const phone = phoneOf(b.phone ?? b.login); person(b, true, phone); if (!phone) throw new c.Bad("Telefon raqamingizni to'liq yozing, masalan +998 90 123 45 67 yoki +996 555 123 456", "field");
    const r = await join(req, res, { ...b, login: b.login ?? phone }, uid => act(uid, { ...b, do: "register" }, null, phone)); return send(r.old ? await profile(r.old) : r); }
  if (b.do === "login") return send(await profile(await enter(req, res, b)));
  if (b.do === "recover") { const r = await recover(req, res, b); return send({ ...(await profile(r.uid)), code: r.code }); }
  if (b.do === "tg.new") return send(await tgNew(req));
  if (b.do === "tg.check") { const u = await tgCheck(req, res, b.key); return send(u ? await profile(u) : { wait: true }); }
  if (b.do === "logout") { await leave(req, res); return send({ ok: true }); }
  const uid = await must(req);
  if (b.do === "pics") return send({ list: await carPics(uid, b.id) });
  if (b.do === "get") return send(await profile(uid));
  if (b.do === "pass") { const code = await change(res, uid, b); return send({ ...(await profile(uid)), code }); }
  const signed = c.checkInitData(req.headers["x-init-data"], process.env.BOT_TOKEN) === uid; // saytdan kirgan Telegram foydalanuvchisida imzo bo'lmaydi
  const r = await act(uid, b, signed ? JSON.parse(new URLSearchParams(req.headers["x-init-data"]).get("user")) : null);
  if (b.do === "forget" && !signed) await leave(req, res);
  send(r);
});
