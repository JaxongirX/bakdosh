// Saytdagi bildirishnomalar: ilova ichida ro'yxat va telefon/brauzerga Web Push. Telegram kerak emas.
import crypto from "node:crypto";
import { q, Bad } from "./core.js";

const id = () => "t" + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
// Server faqat brauzerlarning rasmiy push manzillariga so'rov yuboradi
const HOST = /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/;

let keys;
/** VAPID kaliti birinchi marta o'zi yaratiladi va bazada saqlanadi. */
async function vapid() {
  if (keys) return keys;
  const read = async () => (await q("SELECT v FROM settings WHERE k='vapid'"))[0]?.v;
  let v = await read();
  if (!v) {
    const k = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" }).privateKey.export({ format: "jwk" });
    await q("INSERT INTO settings(k,v) VALUES('vapid',$1) ON CONFLICT DO NOTHING", [JSON.stringify(k)]);
    v = await read();
  }
  const jwk = JSON.parse(v), raw = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, "base64url"), Buffer.from(jwk.y, "base64url")]);
  return keys = { priv: crypto.createPrivateKey({ key: jwk, format: "jwk" }), pub: raw.toString("base64url") };
}
export const publicKey = async () => (await vapid()).pub;
export async function auth(origin) {
  const { priv, pub } = await vapid(), j = o => Buffer.from(JSON.stringify(o)).toString("base64url");
  const t = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud: origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://bakdosh.vercel.app" });
  return `vapid t=${t}.${crypto.sign("sha256", Buffer.from(t), { key: priv, dsaEncoding: "ieee-p1363" }).toString("base64url")}, k=${pub}`;
}

export async function subscribe(uid, endpoint) {
  let u; try { u = new URL(String(endpoint).slice(0, 1000)); } catch { throw new Bad("Noto'g'ri manzil"); }
  if (u.protocol !== "https:" || u.port || !HOST.test(u.hostname)) throw new Bad("Noto'g'ri manzil");
  await q("INSERT INTO push_subs(endpoint,uid,at) VALUES($1,$2,$3) ON CONFLICT(endpoint) DO UPDATE SET uid=excluded.uid,at=excluded.at", [u.href, uid, Date.now()]);
  await q("DELETE FROM push_subs WHERE uid=$1 AND endpoint NOT IN (SELECT endpoint FROM push_subs WHERE uid=$1 ORDER BY at DESC LIMIT 5)", [uid]);
}
export const unsubscribe = (uid, endpoint) => q("DELETE FROM push_subs WHERE uid=$1 AND endpoint=$2", [uid, String(endpoint)]);

/** Bildirishnoma yozadi va obuna bo'lgan qurilmalarni uyg'otadi (matnini qurilma o'zi so'rab oladi). */
export async function tell(uids, data) {
  uids = [...new Set(uids.map(String))].slice(0, 500);
  if (!uids.length) return;
  const now = Date.now();
  await q("INSERT INTO notices(id,uid,data,at,seen) SELECT i,u,$3::jsonb,$4,false FROM unnest($1::text[],$2::bigint[]) x(i,u)", [uids.map(id), uids, JSON.stringify(data), now]);
  await q("DELETE FROM notices WHERE at<$1", [now - 30 * 864e5]);
  const subs = await q("SELECT endpoint FROM push_subs WHERE uid=ANY($1::bigint[]) LIMIT 1000", [uids]), tokens = {};
  await Promise.allSettled(subs.map(async ({ endpoint }) => {
    const o = new URL(endpoint).origin;
    const r = await fetch(endpoint, { method: "POST", redirect: "manual", headers: { TTL: "7200", Urgency: "high", Authorization: await (tokens[o] ??= auth(o)) }, signal: AbortSignal.timeout(6000) });
    if (r.status === 404 || r.status === 410) await q("DELETE FROM push_subs WHERE endpoint=$1", [endpoint]);
    else if (!r.ok) console.warn("push", r.status);
  }));
}
export const unseen = uid => q("SELECT id,data,at FROM notices WHERE uid=$1 AND NOT seen ORDER BY at DESC LIMIT 20", [uid]);
export async function notices(uid) {
  const list = await q("SELECT id,data,at,seen FROM notices WHERE uid=$1 AND data->>'k'<>'reply' ORDER BY at DESC LIMIT 20", [uid]);
  await q("UPDATE notices SET seen=true WHERE uid=$1 AND NOT seen AND data->>'k'<>'reply'", [uid]);
  return list;
}
