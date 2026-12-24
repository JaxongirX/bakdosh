// Baza zaxirasi. Fayl SETUP_KEY bilan shifrlanadi (AES-256-GCM): kalitsiz uni hech kim ocholmaydi.
import crypto from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { q, Bad } from "./core.js";

// Sessiyalar, urinishlar, push manzillari va joylashuvlar zaxiraga kirmaydi.
export const TABLES = ["stations", "profiles", "logins", "cars", "items", "events", "subs", "features", "admins", "blocked", "settings", "admin_log", "news", "news_pics", "news_views", "news_reacts", "gone", "chat", "chat_reports", "support", "proposals", "users", "ads", "partners"];
const MAGIC = Buffer.from("BAKDOSH1"), derive = (key, salt) => crypto.scryptSync(key, salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });

export async function backup(key) {
  const data = {};
  for (const t of TABLES) data[t] = await q(t === "settings" ? "SELECT * FROM settings WHERE k<>'vapid'" : t === "users" ? "SELECT id,lang,joined,src,off,noads FROM users" : `SELECT * FROM ${t}`);
  const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", derive(key, salt), iv);
  const body = Buffer.concat([c.update(gzipSync(JSON.stringify({ at: Date.now(), data }))), c.final()]), file = Buffer.concat([MAGIC, salt, iv, c.getAuthTag(), body]);
  if (file.length > 3e6) throw new Bad("Baza kattalashib ketgan: zaxirani Neon orqali oling", "big");
  return { file: file.toString("base64"), rows: Object.values(data).reduce((n, r) => n + r.length, 0) };
}
export function open(file, key) {
  if (!file.subarray(0, 8).equals(MAGIC)) throw Error("Bu Bakdosh zaxira fayli emas");
  const d = crypto.createDecipheriv("aes-256-gcm", derive(key, file.subarray(8, 24)), file.subarray(24, 36));
  d.setAuthTag(file.subarray(36, 52));
  try { return JSON.parse(gunzipSync(Buffer.concat([d.update(file.subarray(52)), d.final()]))); } catch { throw Error("Kalit noto'g'ri yoki fayl buzilgan"); }
}
/** Bo'sh yoki qisman bazaga qaytaradi. Bazada bor qatorlarga tegmaydi. */
export async function restore(file, key) {
  const { at, data } = open(file, key), out = {};
  for (const t of TABLES) {
    out[t] = 0;
    for (const row of data[t] || []) {
      const cols = Object.keys(row);
      if (!cols.length || !cols.every(c => /^[a-z_]+$/.test(c))) throw Error("Fayl noto'g'ri: " + t);
      const r = await q(`INSERT INTO ${t}(${cols.map(c => `"${c}"`)}) VALUES(${cols.map((_, i) => "$" + (i + 1))}) ON CONFLICT DO NOTHING RETURNING 1`, cols.map(c => row[c] && typeof row[c] === "object" ? JSON.stringify(row[c]) : row[c]));
      out[t] += r.length;
    }
  }
  return { at, out };
}
