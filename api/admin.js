import * as c from "../lib/core.js";
import { adminAuth, admin } from "../lib/account.js";

// admin.html ishlatadi. Har bir so'rovda admin ekanligi tekshiriladi.
export default c.handler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const a = await adminAuth(req);
  res.status(200).json(await admin(a, req.body || {}, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)));
});
