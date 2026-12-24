// Saytning o'zidan kirish: login va parol. Telegram'siz foydalanuvchilar uchun.
import crypto from "node:crypto";
import { promisify } from "node:util";
import { q, Bad, WEB, checkInitData } from "./core.js";

const scrypt = promisify(crypto.scrypt), N = { N: 16384, r: 8, p: 5 }, DAYS = 90, MIN = 6e4;
const sha = s => crypto.createHash("sha256").update(s).digest("hex");
async function hash(pass, salt = crypto.randomBytes(16).toString("hex")) { return salt + ":" + (await scrypt(pass, salt, 32, N)).toString("hex"); }
async function check(pass, saved) { const a = Buffer.from(await hash(pass, saved.split(":")[0])), b = Buffer.from(saved); return a.length === b.length && crypto.timingSafeEqual(a, b); }
const DUMMY = "0".repeat(32) + ":" + "0".repeat(64);

/** Login: email, telefon yoki xohlagan nom. Bo'sh joy, qavs va tutuq belgilari hisobga olinmaydi. */
export const cleanLogin = v => String(v ?? "").normalize("NFKC").trim().toLowerCase().replace(/^[@+]+/, "").replace(/[\s()'‘’ʻʼ`"]/g, "");
/** Telefon raqami +998901234567 ko'rinishida. Kodsiz 9 xonali raqam O'zbekistonniki deb olinadi. Noto'g'ri bo'lsa "" qaytadi. */
export function phoneOf(v) {
  const s = String(v ?? "").trim(); if (!/^[+\d\s()-]{9,25}$/.test(s)) return "";
  const d = s.replace(/\D/g, ""), n = d.length === 9 ? "998" + d : d;
  return (n.startsWith("998") ? /^998\d{9}$/ : /^[1-9]\d{9,14}$/).test(n) ? "+" + n : "";
}
// Raqam bilan kirayotgan odam 998 siz yozsa ham topiladi
const both = l => { const d = l.replace(/-/g, ""); return /^\d{9,15}$/.test(d) ? [l, d, "998" + d] : [l]; };
function login(v) {
  const s = cleanLogin(v);
  if (!/^[\p{L}\p{N}@._+-]{3,64}$/u.test(s)) throw new Bad("Login kamida 3 ta harf yoki raqam bo'lsin. Email yoki telefon ham bo'ladi", "field");
  return s;
}
function password(v, name) {
  const s = String(v ?? "");
  if (s.length < 8 || s.length > 100) throw new Bad("Parol kamida 8 belgi bo'lsin", "field");
  if (s.toLowerCase() === name || /^(.)\1+$/.test(s) || ["12345678", "123456789", "1234567890", "87654321", "password", "qwertyui", "qwerty123"].includes(s.toLowerCase())) throw new Bad("Bu parol juda oson, boshqasini o'ylang", "field");
  return s;
}

/** Chegarani tekshiradi va urinishni yozadi. */
export async function limit(list) {
  await q("DELETE FROM tries WHERE at<$1", [Date.now() - 60 * MIN]);
  for (const [k, max, mins] of list) if ((await q("SELECT count(*)::int n FROM tries WHERE k=$1 AND at>$2", [k, Date.now() - mins * MIN]))[0].n >= max) throw new Bad("Urinish ko'p bo'ldi. Birozdan keyin qayta urining.", "limit", 429);
  for (const [k] of list) await q("INSERT INTO tries(k,at) VALUES($1,$2)", [k, Date.now()]);
}
export const ipOf = req => String(req.headers["x-real-ip"] || "?").slice(0, 60);
const cookie = (res, v, age) => res.setHeader("Set-Cookie", `bk_s=${v}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`);
const token = req => /(?:^|;\s*)bk_s=([\w-]{43})(?:;|$)/.exec(req.headers.cookie || "")?.[1];

/** Parolni unutganda kerak bo'ladigan kod. Bazada faqat izi turadi, har ishlatilganda yangilanadi. */
async function newCode(uid) {
  const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = Array.from({ length: 12 }, () => a[crypto.randomInt(a.length)]).join("");
  await q("UPDATE logins SET rec=$2 WHERE uid=$1", [uid, sha(s)]);
  return s.match(/.{4}/g).join("-");
}
async function open(res, uid) {
  const t = crypto.randomBytes(32).toString("base64url"), now = Date.now();
  await q("DELETE FROM sessions WHERE exp<$1", [now]);
  await q("INSERT INTO sessions(id,uid,exp) VALUES($1,$2,$3)", [sha(t), uid, now + DAYS * 864e5]);
  cookie(res, t, DAYS * 86400);
}

/** Ilovani ishlatib turgan odam chiqib ketmaydi: muddat oxirgi ochilgandan boshlab yana 90 kunga uzayadi (kuniga bir marta yoziladi). */
export async function renew(req, res) {
  const t = token(req), now = Date.now(); if (!t) return;
  if ((await q("UPDATE sessions SET exp=$2 WHERE id=$1 AND exp>$3 AND exp<$4 RETURNING id", [sha(t), now + DAYS * 864e5, now, now + (DAYS - 1) * 864e5])).length) cookie(res, t, DAYS * 86400);
}
/** So'rov egasi: Telegram imzosi yoki sayt sessiyasi. Topilmasa null. */
export async function who(req) {
  const tg = checkInitData(req.headers["x-init-data"], process.env.BOT_TOKEN);
  if (tg) return tg;
  const t = token(req);
  // JSON sharti boshqa saytdagi oddiy forma orqali so'rov yuborilishini to'sadi
  if (!t || !/^application\/json/i.test(req.headers["content-type"] || "")) return null;
  const [s] = await q("SELECT uid FROM sessions WHERE id=$1 AND exp>$2", [sha(t), Date.now()]);
  return s ? Number(s.uid) : null;
}
export async function must(req) { const uid = await who(req); if (!uid) throw new Bad("Avval kiring yoki ro'yxatdan o'ting", "auth", 401); return uid; }

/** Login ochadi. Profil ma'lumotini chaqiruvchi oldindan tekshirgan bo'lishi kerak. */
export async function join(req, res, b, save) {
  const l = login(b.login), p = password(b.pass, l), ip = ipOf(req);
  if ((await q("SELECT v FROM settings WHERE k='web'"))[0]?.v === "0") throw new Bad("Saytda ro'yxatdan o'tish vaqtincha yopiq. Telegram orqali kiring.", "off", 403);
  // Profili bor odam adashib qayta ro'yxatdan o'tsa va paroli to'g'ri bo'lsa, shunchaki kiradi.
  if ((await q("SELECT 1 FROM logins WHERE login=$1", [l])).length) {
    try { return { old: await enter(req, res, b) }; } catch (e) { if (e.code !== "field") throw e; throw new Bad("Bu login bilan profil bor. Sizniki bo'lsa, pastdagi \"Kirish\"ni bosing", "field"); }
  }
  // Mobil internetda yuzlab odam bitta IP dan chiqadi: IP chegarasi keng, parol terishdan esa login bo'yicha chegara (10 ta) himoya qiladi
  await limit([["j:" + ip, 150, 60], ["j", 2000, 60]]);
  const uid = WEB + crypto.randomInt(2 ** 47), h = await hash(p);
  if (!(await q("INSERT INTO logins(login,uid,hash,at) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING RETURNING uid", [l, uid, h, Date.now()])).length) throw new Bad("Bu login band, boshqasini tanlang", "field");
  const r = await save(uid), code = await newCode(uid);
  await open(res, uid);
  return { ...r, code };
}
export async function enter(req, res, b) {
  const l = cleanLogin(b.login).slice(0, 64), ip = ipOf(req);
  await limit([["l:" + l, 10, 15], ["i:" + ip, 250, 15]]);
  const [u] = await q("SELECT uid,hash FROM logins WHERE login=ANY($1::text[]) ORDER BY length(login) LIMIT 1", [both(l)]), ok = await check(String(b.pass ?? "").slice(0, 100), u?.hash || DUMMY);
  if (!u || !ok) throw new Bad("Login yoki parol noto'g'ri", "field", 400);
  await q("DELETE FROM tries WHERE k=$1", ["l:" + l]);
  await open(res, u.uid);
  return Number(u.uid);
}
// Telegram orqali kirish: sayt so'rov ochadi, odam botda saytdagi raqamni tanlaydi, shundan keyingina sayt sessiya oladi.
// Havoladagi kod bilan saytdagi kalit boshqa-boshqa: havolani ko'rgan odam profilga kira olmaydi.
const TG_MS = 5 * MIN;
export async function tgNew(req) {
  await limit([["t:" + ipOf(req), 400, 15], ["t", 4000, 15]]);
  const code = crypto.randomBytes(16).toString("base64url"), key = crypto.randomBytes(32).toString("base64url"), num = crypto.randomInt(10, 100), now = Date.now();
  await q("DELETE FROM tg_logins WHERE at<$1", [now - TG_MS]);
  await q("INSERT INTO tg_logins(id,poll,num,at) VALUES($1,$2,$3,$4)", [sha(code), sha(key), num, now]);
  return { code, key, num };
}
/** Saytdan so'raladi: botda tasdiqlandimi? */
export async function tgCheck(req, res, key) {
  const k = sha(String(key ?? "").slice(0, 60)), [r] = await q("DELETE FROM tg_logins WHERE poll=$1 AND at>$2 AND uid IS NOT NULL RETURNING uid", [k, Date.now() - TG_MS]);
  if (r) { await open(res, r.uid); return Number(r.uid); }
  if (!(await q("SELECT 1 FROM tg_logins WHERE poll=$1 AND at>$2", [k, Date.now() - TG_MS])).length) throw new Bad("Kirish bekor qilindi yoki vaqti o'tdi. Qaytadan urining.", "gone");
  return null;
}
/** Bot: uchta raqam, bittasi to'g'ri. So'rov eskirgan bo'lsa null. */
export async function tgAsk(code) {
  const [r] = await q("SELECT num FROM tg_logins WHERE id=$1 AND at>$2 AND uid IS NULL", [sha(code), Date.now() - TG_MS]);
  if (!r) return null;
  const s = new Set([r.num]); while (s.size < 3) s.add(crypto.randomInt(10, 100));
  return [...s].sort((a, b) => a - b);
}
/** Bot: tanlangan raqam to'g'rimi? So'rovni yopmaydi: odam avval telefonini yuborishi kerak bo'lganda ishlatiladi. */
export const tgOk = async (code, num) => (await q("SELECT 1 FROM tg_logins WHERE id=$1 AND at>$3 AND uid IS NULL AND num=$2", [sha(code), num, Date.now() - TG_MS])).length > 0;
/** Bot: raqam tanlandi. Xato raqam so'rovni butunlay bekor qiladi. */
export async function tgPick(code, num, uid) {
  // Tasdiqlagach saytga qaytish uchun yana 10 daqiqa beriladi: odam Telegram'da biroz qolib ketishi mumkin
  const now = Date.now(), ok = (await q("UPDATE tg_logins SET uid=$3,at=$5 WHERE id=$1 AND at>$4 AND uid IS NULL AND num=$2 RETURNING id", [sha(code), num, uid, now - TG_MS, now + TG_MS])).length > 0;
  if (!ok) await q("DELETE FROM tg_logins WHERE id=$1 AND uid IS NULL", [sha(code)]);
  return ok;
}
export async function leave(req, res) { const t = token(req); if (t) await q("DELETE FROM sessions WHERE id=$1", [sha(t)]); cookie(res, "", 0); }
export async function change(res, uid, b) {
  const [u] = await q("SELECT login,hash FROM logins WHERE uid=$1", [uid]);
  if (!u) throw new Bad("Bu profil Telegram orqali ochilgan, parol kerak emas", "field");
  await limit([["l:" + u.login, 10, 15]]);
  if (!(await check(String(b.old ?? "").slice(0, 100), u.hash))) throw new Bad("Hozirgi parol noto'g'ri", "field");
  await q("UPDATE logins SET hash=$2 WHERE uid=$1", [uid, await hash(password(b.pass, u.login))]);
  await q("DELETE FROM sessions WHERE uid=$1", [uid]); // boshqa qurilmalardan chiqariladi
  await open(res, uid);
  return newCode(uid);
}
/** Parolni tiklash kodi bilan almashtiradi. */
export async function recover(req, res, b) {
  const l = cleanLogin(b.login).slice(0, 64), code = String(b.code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  await limit([["l:" + l, 10, 15], ["i:" + ipOf(req), 100, 15]]);
  const [u] = await q("SELECT uid,login FROM logins WHERE login=ANY($1::text[]) AND rec=$2", [both(l), sha(code)]);
  if (!u) throw new Bad("Login yoki tiklash kodi noto'g'ri", "field");
  await q("UPDATE logins SET hash=$2 WHERE uid=$1", [u.uid, await hash(password(b.pass, u.login))]);
  await q("DELETE FROM sessions WHERE uid=$1", [u.uid]);
  await open(res, u.uid);
  return { uid: Number(u.uid), code: await newCode(u.uid) };
}
/** Admin uchun: vaqtinchalik yangi parol. */
export async function resetPass(uid) {
  const a = "abcdefghjkmnpqrstuvwxyz23456789", p = Array.from({ length: 10 }, () => a[crypto.randomInt(a.length)]).join("");
  if (!(await q("UPDATE logins SET hash=$2,rec=NULL WHERE uid=$1 RETURNING uid", [uid, await hash(p)])).length) throw new Bad("Bu foydalanuvchi Telegram orqali kiradi");
  await q("DELETE FROM sessions WHERE uid=$1", [uid]);
  return p;
}
