import crypto from "node:crypto";
import { q } from "./core.js";

// Saytga kirganlar hisobi. vid: brauzerdagi tasodifiy raqamning izi, odamning profiliga bog'lanmaydi. Yozuvlar 62 kundan keyin o'chadi.
const DAY = 864e5, day = (back = 0) => new Date(Date.now() + 18e6 - back * DAY).toISOString().slice(0, 10); // Toshkent kuni
const clean = () => q("DELETE FROM visits WHERE d<$1", [day(62)]);

export async function visit(b, allowed) {
  const vid = String(b.vid || "");
  if (!/^[a-z0-9]{16,40}$/.test(vid) || !(await allowed())) return { ok: true };
  await q("INSERT INTO visits(d,vid,ch,at) VALUES($1,$2,$3,$4) ON CONFLICT(d,vid) DO UPDATE SET n=least(visits.n+1,500)",
    [day(), crypto.createHash("sha256").update("visit:" + vid).digest("hex").slice(0, 20), ["tg", "app"].includes(b.ch) ? b.ch : "web", Date.now()]);
  if (Math.random() < .01) await clean();
  return { ok: true };
}
export async function visits(p) {
  const n = [1, 7, 30].includes(p) ? p : 1, from = day(n - 1), was = day(2 * n - 1);
  await clean();
  const [[now], [old], ch, list, [s]] = await Promise.all([
    q("SELECT count(DISTINCT vid)::int who,coalesce(sum(n),0)::int n FROM visits WHERE d>=$1", [from]),
    q("SELECT count(DISTINCT vid)::int who FROM visits WHERE d>=$1 AND d<$2", [was, from]),
    q("SELECT ch,count(DISTINCT vid)::int n FROM visits WHERE d>=$1 GROUP BY 1", [from]),
    n === 1 ? q("SELECT to_char(to_timestamp(at/1000) AT TIME ZONE 'Asia/Tashkent','HH24') d,count(*)::int n FROM visits WHERE d=$1 GROUP BY 1", [from])
      : q("SELECT d,count(*)::int n FROM visits WHERE d>=$1 GROUP BY 1", [from]),
    q("SELECT min(d) d FROM visits")]);
  return { p: n, ...now, old: old.who, ch: Object.fromEntries(ch.map(x => [x.ch, x.n])), list, since: s.d };
}
