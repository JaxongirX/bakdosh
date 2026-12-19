import * as c from "../lib/core.js";
import { news, newsSeen, social } from "../lib/social.js";
import { visit } from "../lib/visits.js";
import { must, who, limit, ipOf } from "../lib/login.js";

// GET: yangiliklar (hammaga ochiq). POST: chat va support, faqat kirgan foydalanuvchiga.
export default c.handler(async (req, res) => {
  if (req.method === "GET") {
    const list = await news();
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=300");
    return res.status(200).json({ list });
  }
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") throw new c.Bad("POST kerak", "method", 405);
  const b = req.body || {};
  // Ko'rishlar kirmagan odamdan ham sanaladi; bitta manzildan soatiga 120 martadan ko'pi hisobga olinmaydi
  if (b.do === "news.seen") return res.status(200).json(await newsSeen(b, await who(req), () => limit([["v:" + ipOf(req), 1000, 60]]).then(() => true, () => false)));
  if (b.do === "visit") return res.status(200).json(await visit(b, () => limit([["w:" + ipOf(req), 2000, 60]]).then(() => true, () => false))); // mobil internetda ko'p odam bitta manzildan chiqadi
  const uid = await must(req);
  res.status(200).json(await social(uid, req.body || {}, "https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host)));
});
