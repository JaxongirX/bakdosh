import * as c from "../lib/core.js";
import { adminAuth, admin, device } from "../lib/account.js";

// admin.html ishlatadi. Har bir so'rovda admin ekanligi tekshiriladi.
export default c.handler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const a = await adminAuth(req), d = req.body?.do;
  if (["dev.keep", "dev.out", "dev.all"].includes(d)) return res.status(200).json(await device(req, res, a, d));
  res.status(200).json(await admin(a, req.body || {}, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)));
});
