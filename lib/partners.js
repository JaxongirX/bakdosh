// Hamkorlar: moyka, servis, shinomontaj va ularning chegirmasi. Faqat admin qo'shadi (admin panel, "Hamkorlar" bo'limi).
import crypto from "node:crypto";
import { q, Bad } from "./core.js";
import { phoneOf } from "./login.js";

export const KINDS = { wash: "Moyka", service: "Servis", tyre: "Shinomontaj" };
const txt = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, n).replace(/[\ud800-\udbff]$/, "");
const today = () => new Date(Date.now() + 18e6).toISOString().slice(0, 10); // Toshkent kuni
const COLS = "id,kind,name,lat,lon,addr,phone,hours,pct,deal,until,cc";

/** Saytda ko'rinadiganlari: yoqilgan va chegirma muddati o'tmagan (oxirgi kun ham kiradi). */
export const partners = () => q(`SELECT ${COLS} FROM partners WHERE active AND (until='' OR until>=$1) ORDER BY id`, [today()]);

/** Admin yozganini tekshiradi. */
export function clean(b) {
  const name = txt(b.name, 80), lat = Number(b.lat), lon = Number(b.lon), deal = txt(b.deal, 160), until = txt(b.until, 10), active = b.active === true;
  if (!Object.hasOwn(KINDS, b.kind)) throw new Bad("Turini tanlang", "field");
  if (!name) throw new Bad("Nomini yozing", "field");
  if (!(lat >= 37 && lat <= 46 && lon >= 55 && lon <= 81)) throw new Bad("Joylashuv O'zbekiston yoki Qirg'izistonda bo'lsin. Avval kenglik, keyin uzunlik yoziladi", "field");
  const p = txt(b.pct, 5).replace("%", "").trim(), pct = p === "" ? null : Number(p);
  if (pct !== null && !(Number.isInteger(pct) && pct >= 1 && pct <= 90)) throw new Bad("Chegirma 1 dan 90 gacha butun son bo'lsin", "field");
  if (pct === null && !deal) throw new Bad("Chegirma foizini yoki shartini yozing", "field");
  if (until && (!/^\d{4}-\d\d-\d\d$/.test(until) || isNaN(Date.parse(until)))) throw new Bad("Muddat noto'g'ri", "field");
  if (active && until && until < today()) throw new Bad("Chegirma muddati o'tib ketgan. Yangi sana yozing yoki saytda ko'rsatishni o'chiring", "field");
  const phone = txt(b.phone, 25) ? phoneOf(b.phone) : "";
  if (txt(b.phone, 25) && !phone) throw new Bad("Telefon raqamini to'liq yozing, masalan +998 90 123 45 67", "field");
  return { kind: b.kind, name, lat, lon, addr: txt(b.addr, 120), phone, hours: txt(b.hours, 60), pct, deal, until, cc: b.cc === "kg" ? "kg" : "uz", active };
}

/** Admin panel so'rovlari. Boshqa bo'limniki bo'lsa null. */
export async function partnerAdmin(b, log) {
  if (b.do === "partners") return { today: today(), list: await q(`SELECT ${COLS},active FROM partners ORDER BY at DESC LIMIT 500`) };
  if (b.do === "partner") {
    const p = clean(b), v = Object.values(p), k = Object.keys(p), id = b.id ? String(b.id) : "h" + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
    if (b.id) { if (!(await q(`UPDATE partners SET ${k.map((c, i) => `${c}=$${i + 2}`)} WHERE id=$1 RETURNING id`, [id, ...v])).length) throw new Bad("Hamkor topilmadi"); }
    else await q(`INSERT INTO partners(id,${k},at) VALUES($1,${k.map((_, i) => "$" + (i + 2))},$${k.length + 2})`, [id, ...v, Date.now()]);
    await log(b.id ? "hamkor o'zgartirildi" : "hamkor qo'shildi", id + " " + p.name);
    return { id };
  }
  if (b.do === "partner.del") {
    const [p] = await q("DELETE FROM partners WHERE id=$1 RETURNING name", [String(b.id)]);
    if (!p) throw new Bad("Hamkor topilmadi");
    await log("hamkor o'chirildi", b.id + " " + p.name);
    return { ok: true };
  }
  return null;
}
