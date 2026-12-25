import * as c from "../lib/core.js";
import { notify } from "../lib/bot.js";

export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const d = await c.snapshot();
    res.setHeader("Cache-Control", "public, s-maxage=10, stale-while-revalidate=20"); // hamma uchun bir xil javob
    return res.status(200).json(d);
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const uid = c.checkInitData(req.headers["x-init-data"], process.env.BOT_TOKEN);
  if (!uid) throw new c.Bad("Telegram orqali kiring", "auth", 401);
  const b = req.body || {};
  await c.ready();
  await c.q("INSERT INTO users(id,seen) VALUES($1,$2) ON CONFLICT(id) DO UPDATE SET seen=excluded.seen", [uid, Date.now()]);
  if (b.kind === "me") {
    const subs = await c.q("SELECT sid,fuel FROM subs WHERE uid=$1", [uid]);
    return res.status(200).json({ uid: c.alias(uid), points: await c.points(uid), subs: subs.map(s => s.sid + "|" + s.fuel) });
  }
  if (b.kind === "profile") {
    const data = b.data === undefined ? await c.getProfile(uid) : await c.saveProfile(uid, b.data);
    return res.status(200).json({ data });
  }
  if (b.kind === "watch") {
    if (!Object.hasOwn(c.FUELS, b.fuel)) throw new c.Bad("Noto'g'ri ma'lumot");
    const s = await c.station(b.sid);
    if (b.on) await c.q("INSERT INTO subs VALUES($1,$2,$3) ON CONFLICT DO NOTHING", [s.id, b.fuel, uid]);
    else await c.q("DELETE FROM subs WHERE sid=$1 AND fuel=$2 AND uid=$3", [s.id, b.fuel, uid]);
    return res.status(200).json({ on: !!b.on });
  }
  if (!Object.hasOwn(c.PTS, b.kind)) throw new c.Bad("Noma'lum so'rov");
  const r = await c.add(uid, b, b.pos);
  await notify(r, uid).catch(e => console.error(e));
  res.status(200).json({ doc: r.doc, points: await c.points(uid) });
});
