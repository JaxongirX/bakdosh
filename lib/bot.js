import * as c from "./core.js";
import { tell } from "./push.js";
import "../i18n.js";
import "../lang/ky.js";
import "../lang/kk.js";
import "../lang/tg.js";
import { tgAsk, tgPick, tgOk } from "./login.js";
import { act } from "./account.js";
import { MORE } from "./bot-lang.js";
import { locate } from "./geo.js";
import { button } from "./remind.js";
import * as trassa from "./trassa.js";

// Yashil: bor, qizil: yo'q, sariq: xabar bor, lekin tasdiqlanmagan yoki eski
const ICON = { go: "🟢", wait: "🟢", no: "🔴", old: "🟡", none: "⚪️" };
const F = { metan: ["Метан", "Methane"], propan: ["Пропан", "Propane"], ev: ["Электро", "Electric"], ai80: ["АИ-80", "AI-80"], ai92: ["АИ-92", "AI-92"], ai95: ["АИ-95", "AI-95"], diesel: ["Дизель", "Diesel"] };
const T = {
  uz: { st: { go: "Bor", wait: "Navbat katta", no: "Yo'q", old: "Eski xabar" }, was: { go: "Bor edi", no: "Yo'q edi" }, ev: { go: "Ishlayapti", wait: "Ishlayapti, hozir band", no: "Ishlamayapti", free: "bo'sh joy bor" }, q: ["navbat yo'q", "navbat o'rtacha", "navbat katta"], unit: ["litr", "m³", "kVt·soat"], cur: "so'm",
    ago: ["hozirgina", m => m + " daq oldin", h => h + " soat oldin", d => d + " kun oldin"], fs: "Yoqilg'i shoxobchasi", es: "Elektr zaryadlash joyi", none: "Hali xabar yo'q",
    kS: "✍️ Holatini aytish", kP: "💰 Narx yozish", kR: "🧭 Yo'l", came: n => n + " paydo bo'ldi!", works: "Zaryadlash joyi ishlayapti!", far: "Yaqin atrofda shoxobcha topilmadi.", in: ["🔐 <b>Saytga kirish</b>\n\nbakdosh.vercel.app saytida ko'rinib turgan raqamni tanlang. Profilingiz bo'lmasa, keyin telefon raqamingizni bitta tugma bilan yuborasiz. Profil Telegram'dagi ismingiz bilan ochiladi va <a href=\"https://bakdosh.vercel.app/privacy.html\">ma'lumot saqlanishiga</a> rozi bo'lasiz.\n\n⚠️ Buni o'zingiz so'ramagan bo'lsangiz yoki havolani birov yuborgan bo'lsa, \"Bu men emas\"ni bosing.", "Bu men emas", "✅ Kirdingiz! Endi saytga qayting, u o'zi ochiladi.", "Kirish bekor qilindi. Kerak bo'lsa, saytda qaytadan boshlang.", "Bu kirish havolasi eskirgan. Saytda qaytadan bosing."], re: n => `<b>${n}</b> chatda sizga javob berdi:`, chat: "Chatni ochish", unv: "tasdiqlanmagan", farR: "Saqlandi +10 ball. Uzoqdan yozilgani uchun sariq turadi, joyidagi haydovchi tasdiqlasa yashil yoki qizil bo'ladi.", tip: "📍 Narx faqat shoxobcha yonida yoziladi. Pastdagi tugma bilan joylashuvingizni yuboring, keyin qayta bosing.", thx: "Rahmat!", pts: "ball",
    hi: "Assalomu alaykum! Men Bakdoshman. Yaqin shoxobchalarda metan, propan, benzin yoki elektr zaryadlash bor-yo'qligini va narxini ko'rsataman.\n\nPastdagi tugma bilan joylashuvingizni yuboring. Shoxobchada bo'lsangiz, holatini belgilang: boshqa haydovchilar bekorga bormaydi.",
    vow: ["🤲 <b>Diqqat!</b>\n\n✅ To'g'ri xabaringiz savob: ortingizdagi haydovchi bekorga yurmaydi.\n\n⛔️ Yolg'on xabar odamlarni ovora qiladi va qarg'ishiga sabab bo'ladi.\n\n<b>Iltimos, faqat haqiqiy ma'lumotni kiriting.</b>", "✅ Ha, ma'lumotim to'g'ri", "Bekor qilish"],
    near: "📍 Yaqin shoxobchalar", loc: "📍 Xohlasangiz, pastdagi tugma bilan joylashuvingizni yuboring: yaqin shoxobchalar chiqadi, viloyatingiz ham hisob uchun yoziladi. Yubormasangiz ham bo'ladi.", inApp: "Xarita ilovada:", map: "🗺 Xaritani ochish", menu: "Xarita", which: "Qaysi yoqilg'i?", ask: (f, u) => `${f} narxini yozing: 1 ${u} necha so'm? Masalan: 5900`, askKg: (f, u) => `${f} narxini yozing: 1 ${u} necha som? Masalan: 87.90`, err: "Xatolik bo'ldi, birozdan keyin urinib ko'ring.",
    lang: "Tilni tanlang:", set: "Til: o'zbekcha ✅", help: "Bakdosh yordam xizmati", open: "Ilovada ochish", cmd: ["Boshlash", "Tilni almashtirish", "Ilovani telefonga o'rnatish"], ins: ["📲 <b>Bakdosh'ni telefonga o'rnating</b>\n\nEkranda oddiy ilovadek turadi, bir bosishda ochiladi.\n\n✅ Bepul, to'lov yo'q\n✅ Karta raqami va SMS kod so'ralmaydi\n✅ APK fayl yuklanmaydi\n\n👇 Telefoningizga mos tugmani bosing:", "📲 Ilovani o'rnatish", "↗️ Do'stlarga yuborish", "Bakdosh: yoqilg'i qayerda bor va narxi qancha. Bepul, karta raqami ham, SMS kod ham so'ralmaydi", "🤖 Android uchun", "📱 iPhone uchun"], ad: ["Reklama", "🔕 Bunday xabar kerak emas", "🔔 Xabarlarni qayta yoqish", "Endi bunday xabar kelmaydi", "Yoqildi", "Bu e'lon olib tashlandi."], reg: ["👤 <b>Ro'yxatdan o'ting, bitta tugma yetadi</b>\n\nHech narsa yozmaysiz: ismingiz va raqamingizni Telegram o'zi yuboradi.\n\n✅ Raqamingizni boshqa haydovchilar ko'rmaydi\n✅ SMS kod so'ralmaydi\n\nTugmani bossangiz, <a href=\"https://bakdosh.vercel.app/privacy.html\">ma'lumot saqlanishiga</a> rozi bo'lasiz. Serverlarimiz AQShda joylashgan.", "📱 Raqamim bilan ro'yxatdan o'tish", "👤 Raqamsiz ro'yxatdan o'tish", n => `✅ Tayyor, ${n}! Ro'yxatdan o'tdingiz.`, "Bu boshqa odamning raqami. Pastdagi tugmani bosing, Telegram o'z raqamingizni yuboradi."], about: ["Yoqilg'i va zaryadlash qayerda bor, narxi qancha. Bepul. Karta va SMS kod so'ralmaydi.", "Bakdosh yaqin shoxobchalarda metan, propan, benzin yoki elektr zaryadlash bor-yo'qligini va narxini ko'rsatadi. Ma'lumotni haydovchilarning o'zi yangilaydi.\n\n✅ Bepul\n✅ Karta raqami so'ralmaydi\n✅ SMS kod so'ralmaydi\n\nSayt: bakdosh.vercel.app"] },
  ru: { st: { go: "Есть", wait: "Большая очередь", no: "Нет", old: "Старая отметка" }, was: { go: "Было", no: "Не было" }, ev: { go: "Работает", wait: "Работает, сейчас занято", no: "Не работает", free: "есть свободное место" }, q: ["без очереди", "средняя очередь", "большая очередь"], unit: ["л", "м³", "кВт·ч"], cur: "сум",
    ago: ["только что", m => m + " мин назад", h => h + " ч назад", d => d + " дн. назад"], fs: "Заправка", es: "Зарядка для электромобилей", none: "Отметок пока нет",
    kS: "✍️ Отметить наличие", kP: "💰 Указать цену", kR: "🧭 Маршрут", came: n => "Появился " + n + "!", works: "Зарядка работает!", far: "Рядом заправок не нашлось.", in: ["🔐 <b>Вход на сайт</b>\n\nВыберите число, которое видите на сайте bakdosh.vercel.app. Если профиля ещё нет, затем одной кнопкой отправите номер телефона. Профиль откроется с именем из Telegram, и вы соглашаетесь на <a href=\"https://bakdosh.vercel.app/privacy.html\">хранение данных</a>.\n\n⚠️ Если вы этого не запрашивали или ссылку прислал кто-то другой, нажмите «Это не я».", "Это не я", "✅ Вы вошли! Вернитесь на сайт, он откроется сам.", "Вход отменён. При необходимости начните на сайте заново.", "Ссылка для входа устарела. Нажмите на сайте ещё раз."], re: n => `<b>${n}</b> ответил вам в чате:`, chat: "Открыть чат", unv: "не подтверждено", farR: "Сохранено, +10 баллов. Отметка издалека остаётся жёлтой, пока её не подтвердит водитель на месте.", tip: "📍 Цену можно указать только рядом с заправкой. Отправьте местоположение кнопкой внизу и нажмите ещё раз.", thx: "Спасибо!", pts: "баллов",
    hi: "Здравствуйте! Я Бакдош. Показываю, есть ли на ближайших заправках метан, пропан, бензин или зарядка для электромобилей и сколько это стоит.\n\nОтправьте своё местоположение кнопкой ниже. Если вы на заправке, отметьте наличие: другие водители не поедут зря.",
    vow: ["🤲 <b>Внимание!</b>\n\n✅ Правдивая отметка — доброе дело: следующий водитель не приедет зря.\n\n⛔️ Ложная отметка подводит людей, и вас помянут недобрым словом.\n\n<b>Пожалуйста, указывайте только правду.</b>", "✅ Да, всё верно", "Отмена"],
    near: "📍 Заправки рядом", loc: "📍 По желанию отправьте своё местоположение кнопкой ниже: покажем ближайшие заправки, а вашу область запишем для подсчёта. Можно и не отправлять.", inApp: "Карта в приложении:", map: "🗺 Открыть карту", menu: "Карта", which: "Какое топливо?", ask: (f, u) => `${f}: напишите цену, сколько сумов за 1 ${u}? Например: 5900`, askKg: (f, u) => `${f}: напишите цену, сколько сомов за 1 ${u}? Например: 87.90`, err: "Произошла ошибка, попробуйте чуть позже.",
    lang: "Выберите язык:", set: "Язык: русский ✅", help: "Поддержка Bakdosh", open: "Открыть в приложении", cmd: ["Начать", "Сменить язык", "Установить приложение"], ins: ["📲 <b>Установите Bakdosh на телефон</b>\n\nБудет на экране как обычное приложение и откроется одним касанием.\n\n✅ Бесплатно, платежей нет\n✅ Не спрашиваем номер карты и код из SMS\n✅ APK-файл не скачивается\n\n👇 Нажмите кнопку для своего телефона:", "📲 Установить приложение", "↗️ Отправить друзьям", "Bakdosh: где есть топливо и сколько стоит. Бесплатно, номер карты и код из SMS не спрашивают", "🤖 Для Android", "📱 Для iPhone"], ad: ["Реклама", "🔕 Не присылать такое", "🔔 Включить снова", "Больше не пришлём", "Включено", "Это объявление снято."], reg: ["👤 <b>Регистрация одной кнопкой</b>\n\nНичего писать не нужно: имя и номер отправит сам Telegram.\n\n✅ Другие водители ваш номер не увидят\n✅ Код из SMS не нужен\n\nНажимая кнопку, вы соглашаетесь на <a href=\"https://bakdosh.vercel.app/privacy.html\">хранение данных</a> на наших серверах в США.", "📱 Зарегистрироваться с номером", "👤 Зарегистрироваться без номера", n => `✅ Готово, ${n}! Вы зарегистрированы.`, "Это номер другого человека. Нажмите кнопку ниже, и Telegram отправит ваш номер."], about: ["Где есть топливо и зарядка и сколько стоит. Бесплатно. Карту и код из SMS не спрашиваем.", "Bakdosh показывает, есть ли на ближайших заправках метан, пропан, бензин или зарядка и сколько это стоит. Данные обновляют сами водители.\n\n✅ Бесплатно\n✅ Номер карты не спрашиваем\n✅ Код из SMS не спрашиваем\n\nСайт: bakdosh.vercel.app"] },
  en: { st: { go: "Available", wait: "Long queue", no: "None", old: "Old report" }, was: { go: "Was available", no: "Was out" }, ev: { go: "Working", wait: "Working, busy now", no: "Not working", free: "free now" }, q: ["no queue", "some queue", "long queue"], unit: ["L", "m³", "kWh"], cur: "UZS",
    ago: ["just now", m => m + " min ago", h => h + " h ago", d => d + " d ago"], fs: "Fuel station", es: "EV charger", none: "No reports yet",
    kS: "✍️ Report status", kP: "💰 Add a price", kR: "🧭 Directions", came: n => n + " is back!", works: "The charger is working!", far: "No stations found nearby.", in: ["🔐 <b>Log in to the site</b>\n\nChoose the number you see on bakdosh.vercel.app. If you have no profile yet, you then send your phone number with one tap. The profile opens with your Telegram name and you agree to <a href=\"https://bakdosh.vercel.app/privacy.html\">your data being stored</a>.\n\n⚠️ If you did not ask for this, or someone sent you the link, tap \"Not me\".", "Not me", "✅ You are logged in! Go back to the site, it opens by itself.", "Login cancelled. Start again on the site if you need to.", "This login link has expired. Try again on the site."], re: n => `<b>${n}</b> replied to you in the chat:`, chat: "Open the chat", unv: "unconfirmed", farR: "Saved, +10 points. Remote reports stay yellow until a driver on site confirms them.", tip: "📍 A price can only be added at the station. Send your location with the button below, then tap again.", thx: "Thank you!", pts: "points",
    hi: "Hello! I'm Bakdosh. I show whether nearby stations have methane, propane, petrol or EV charging, and what it costs.\n\nSend your location with the button below. If you are at a station, report its status so other drivers don't make a wasted trip.",
    vow: ["🤲 <b>Attention!</b>\n\n✅ A true report is a good deed: the next driver won't make a wasted trip.\n\n⛔️ A false report lets people down and earns their ill will.\n\n<b>Please enter only true information.</b>", "✅ Yes, it's true", "Cancel"],
    near: "📍 Stations nearby", loc: "📍 If you like, send your location with the button below: you'll see nearby stations, and your region is recorded for our user count. You can skip this.", inApp: "The map is in the app:", map: "🗺 Open the map", menu: "Map", which: "Which fuel?", ask: (f, u) => `${f}: type the price. How many UZS for 1 ${u}? For example: 5900`, askKg: (f, u) => `${f}: type the price. How many KGS for 1 ${u}? For example: 87.90`, err: "Something went wrong, please try again shortly.",
    lang: "Choose a language:", set: "Language: English ✅", help: "Bakdosh support", open: "Open in the app", cmd: ["Start", "Change language", "Install the app"], ins: ["📲 <b>Install Bakdosh on your phone</b>\n\nIt sits on your screen like any other app and opens in one tap.\n\n✅ Free, no payments\n✅ We never ask for a card number or SMS code\n✅ No APK file to download\n\n👇 Tap the button for your phone:", "📲 Install the app", "↗️ Send to friends", "Bakdosh: where to find fuel and what it costs. Free, no card number or SMS code needed", "🤖 For Android", "📱 For iPhone"], ad: ["Ad", "🔕 Stop these messages", "🔔 Turn back on", "You won't get these any more", "Turned on", "This notice has been removed."], reg: ["👤 <b>Sign up with one button</b>\n\nNothing to type: Telegram sends your name and number for you.\n\n✅ Other drivers never see your number\n✅ No SMS code\n\nBy tapping a button you agree to <a href=\"https://bakdosh.vercel.app/privacy.html\">your data being stored</a> on our servers in the USA.", "📱 Sign up with my number", "👤 Sign up without a number", n => `✅ Done, ${n}! You're signed up.`, "That is someone else's number. Tap the button below and Telegram will send yours."], about: ["Where to find fuel and EV charging, and the price. Free. No card, no SMS code.", "Bakdosh shows whether nearby stations have methane, propane, petrol or EV charging, and what it costs. Drivers keep the data up to date.\n\n✅ Free\n✅ We never ask for a card number\n✅ We never ask for an SMS code\n\nSite: bakdosh.vercel.app"] } };
Object.assign(T, MORE); // ky, kk, tg: bot-lang.js
const LANGS = [["🇺🇿 O'zbekcha", "uz"], ["🇷🇺 Русский", "ru"], ["🇬🇧 English", "en"], ["🇰🇬 Кыргызча", "ky"], ["🇰🇿 Қазақша", "kk"], ["🇹🇯 Тоҷикӣ", "tg"]];
const fuel = (f, l) => l === "uz" ? c.FUELS[f] : T[l]?.fuel?.[f] || F[f][l === "ru" ? 0 : 1];
const unit = (f, l) => T[l].unit[f === "metan" ? 1 : f === "ev" ? 2 : 0];
const word = (k, f, l) => f === "ev" && T[l].ev[k] || T[l].st[k];
const rep = (f, l) => f === "ev" ? [[`🟢 ${T[l].ev.go}, ${T[l].ev.free}`, "bor0"], ["🟠 " + T[l].ev.wait, "bor2"], ["🔴 " + T[l].ev.no, "yoq"]] : [["🟢", "bor0"], ["🟢", "bor1"], ["🟡", "bor2"]].map(([i, k], n) => [`${i} ${word("go", f, l)}, ${T[l].q[n]}`, k]).concat([["🔴 " + word("no", f, l), "yoq"]]);
/** Telegram tilidan bot tilini tanlaydi. */
const pick = code => { const x = String(code || "").slice(0, 2).toLowerCase(); return T[x] ? x : ["be", "uk"].includes(x) ? "ru" : x && x !== "uz" ? "en" : "uz"; };
/** Saqlangan til, bo'lmasa Telegram tili. */
async function langOf(from) { return (await c.q("SELECT lang FROM users WHERE id=$1 AND lang IS NOT NULL", [from.id]))[0]?.lang || pick(from.language_code); }
/** Tilni eslab qoladi. force bo'lmasa, odam o'zi tanlagan til o'zgarmaydi. */
export async function saveLang(uid, l, force) {
  if (!Object.hasOwn(T, l) || Number(uid) >= c.WEB) return;
  await c.q(`INSERT INTO users(id,lang) VALUES($1,$2) ON CONFLICT(id) DO UPDATE SET lang=excluded.lang${force ? "" : " WHERE users.lang IS NULL"}`, [uid, l]);
}
const esc = s => String(s).replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[x]);
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
// Narx shoxobcha davlati pulida: O'zbekistonda so'm, Qirg'izistonda som (tiyin bilan)
const pm = (p, s) => s && s.cc === "kg" ? globalThis.BKT.fmt(p, "kg") : money(p), cur = (s, l) => s && s.cc === "kg" ? globalThis.BKT.cur("kg", l) : T[l].cur;
const ago = (at, l) => { const m = Math.floor((Date.now() - at) / 6e4), a = T[l].ago; return m < 1 ? a[0] : m < 60 ? a[1](m) : m < 1440 ? a[2](Math.floor(m / 60)) : a[3](Math.floor(m / 1440)); };

export async function tg(method, data) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data, (k, v) => typeof v === "string" ? v.toWellFormed() : v), signal: AbortSignal.timeout(8000) });
  const j = await r.json();
  if (!j.ok) console.warn(method, j.description);
  return j;
}
const send = (chat_id, text, reply_markup) => tg("sendMessage", { chat_id, text, parse_mode: "HTML", ...(reply_markup && { reply_markup }) });

function card(s, d, l) {
  const t = T[l], lines = Object.keys(c.FUELS).map(f => {
    const x = c.status(d, s.id, f), p = c.price(d, s.id, f, Date.now(), s.cc || "uz");
    if (!x.at && !p) return "";
    return `${x.at && x.v !== "ok" ? ICON.old : x.recent ? ICON[x.was] : f === "ev" && x.k === "wait" ? "🟠" : ICON[x.k]} ${fuel(f, l)}: ` + [x.at && `${x.k === "old" ? t.was[x.was] : word(x.k, f, l) + (f === "ev" && x.k === "go" && x.qi === 0 ? ", " + t.ev.free : "")} (${ago(x.at, l)}${x.v === "ok" ? "" : ", " + t.unv})`, p && `${pm(p.p, s)} ${cur(s, l)}/${unit(f, l)} (${ago(p.at, l)}${p.v === "ok" ? "" : ", " + t.unv})`].filter(Boolean).join(", ");
  }).filter(Boolean), ev = s.fuels === "ev";
  return `${ev ? "⚡️" : "⛽️"} <b>${esc(s.name || s.brand || (ev ? t.es : t.fs))}</b>${s.km == null ? "" : ` · ${s.km.toFixed(1)} km`}${s.addr ? "\n" + esc(s.addr) : ""}${s.plugs ? "\n🔌 " + esc(s.plugs) : ""}\n${lines.join("\n") || t.none}`;
}
const keys = (s, l) => ({ inline_keyboard: [
  [{ text: T[l].kS, callback_data: "s:" + s.id }, { text: T[l].kP, callback_data: "n:" + s.id }],
  [{ text: T[l].kR, url: `https://yandex.uz/maps/?rtext=~${s.lat},${s.lon}&rtt=auto` }]] });

/** lib/morning.js uchun */
export const kit = { esc, card };
const morning = () => import("./morning.js"); // u ham shu fayldan foydalanadi, shuning uchun kerak bo'lganda yuklanadi

/** Yoqilg'i paydo bo'lsa, kutayotganlarga bir marta, har kimga o'z tilida yozadi. */
export async function notify(r, uid) {
  if (!r.arrived) return;
  const subs = await c.q("DELETE FROM subs WHERE sid=$1 AND fuel=$2 AND uid<>$3 RETURNING uid,(SELECT lang FROM users u WHERE u.id=subs.uid) lang", [r.sid, r.fuel, uid]);
  if (!subs.length) return;
  const s = await c.station(r.sid), d = await c.snapshot(), f = r.fuel;
  await tell(subs.map(u => u.uid), { k: "arrived", sid: s.id, fuel: f, name: s.name || s.brand || (s.fuels === "ev" ? "⚡" : "⛽") }).catch(e => console.error(e));
  await Promise.allSettled(subs.filter(u => Number(u.uid) < c.WEB).slice(0, 200).map(u => { const l = T[u.lang] ? u.lang : "uz";
    return send(Number(u.uid), `🔔 ${f === "ev" ? T[l].works : T[l].came(fuel(f, l))}\n\n` + card(s, d, l), keys(s, l)); }));
}
/** Yordam xizmati javobi, foydalanuvchi tilida. */
export async function sendReply(uid, text, origin) {
  const [u] = await c.q("SELECT lang FROM users WHERE id=$1", [uid]), l = T[u?.lang] ? u.lang : "uz";
  return send(uid, `💬 <b>${T[l].help}</b>\n${esc(text)}`, { inline_keyboard: [[{ text: T[l].open, web_app: { url: `${origin}/?go=help&l=${l}` } }]] });
}
/** Chatda savoliga javob yozilganini aytadi. */
export async function chatReply(uid, name, text, origin) {
  const [u] = await c.q("SELECT lang FROM users WHERE id=$1", [uid]), l = T[u?.lang] ? u.lang : "uz";
  return send(Number(uid), `💬 ${T[l].re(esc(name))}\n${esc(text)}`, { inline_keyboard: [[{ text: T[l].chat, web_app: { url: `${origin}/?go=chat&l=${l}` } }]] });
}
/** Buyruqlar ro'yxati har tilda bir marta o'rnatiladi. */
export const HOOK = ["message", "callback_query", "my_chat_member"];
export async function commands(origin) {
  const v = "7-trassa", { label } = await morning(), done = await c.q("INSERT INTO settings(k,v) VALUES('bot_cmds',$1) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE settings.v<>excluded.v RETURNING k", [v]);
  if (!done.length) return;
  // my_chat_member: botni to'xtatganlarni bilish uchun
  if (origin) await tg("setWebhook", { url: origin + "/api/telegram", secret_token: c.hookSecret(), allowed_updates: HOOK });
  for (const [l, code] of [["uz"], ["uz", "uz"], ["ru", "ru"], ["en", "en"], ["ky", "ky"], ["kk", "kk"], ["tg", "tg"]]) await tg("setMyCommands", { commands: [{ command: "start", description: T[l].cmd[0] }, { command: "til", description: T[l].cmd[1] }, { command: "install", description: T[l].cmd[2] }, { command: "trassa", description: trassa.label(l, "cmd") }, { command: "ertalab", description: label(l, "cmd") }], ...(code && { language_code: code }) }),
    // Havola ostida va Start bosishdan oldin ko'rinadigan izoh: hammaga o'zbekcha (bo'sh matn tilga xos izohni o'chiradi)
    await tg("setMyShortDescription", { short_description: code ? "" : T[l].about[0], ...(code && { language_code: code }) }), await tg("setMyDescription", { description: code ? "" : T[l].about[1], ...(code && { language_code: code }) });
}
/** Telegram'da tarqatiladigan havola: t.me/<bot>?start=install */
const BOT = "https://t.me/bakdosh_bot?start=install";
const inst = (l, origin) => [{ text: T[l].ins[1], web_app: { url: `${origin}/?go=install&l=${l}` } }];
const install = (chat, l, origin) => send(chat, T[l].ins[0], { inline_keyboard: [["android", "ios"].map((os, i) => ({ text: T[l].ins[4 + i], web_app: { url: `${origin}/?go=install&os=${os}&l=${l}` } })), [{ text: T[l].ins[2], url: `https://t.me/share/url?url=${encodeURIComponent(BOT)}&text=${encodeURIComponent(T[l].ins[3])}` }]] });
/** Botni boshlagan odam hisobga olinadi. src: t.me/<bot>?start=<src> havolasidagi belgi, faqat birinchi marta yoziladi. */
async function enter(uid, l, src) {
  await c.q(`INSERT INTO users(id,lang,joined,src) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE SET lang=coalesce(users.lang,excluded.lang),
    src=CASE WHEN users.joined IS NULL THEN excluded.src ELSE users.src END,joined=coalesce(users.joined,excluded.joined),off=NULL`, [uid, l, Date.now(), src]);
}
/** Ro'yxatdan o'tish: ism Telegram'dan olinadi, raqamni odam o'zi tugma bilan yuboradi. */
const hasPhone = async uid => (await c.q("SELECT 1 FROM profiles WHERE uid=$1 AND phone<>''", [uid])).length > 0;
const hasProfile = async uid => (await c.q("SELECT 1 FROM profiles WHERE uid=$1", [uid])).length > 0;
async function join(from, phone) {
  const full = [from.first_name, from.last_name].filter(Boolean).join(" ").trim().slice(0, 60).replace(/[\ud800-\udbff]$/, ""), name = full.length > 1 ? full : from.username || "Haydovchi";
  if (!(await hasProfile(from.id))) await act(from.id, { do: "register", name, city: "", agree: true, abroad: true }, from, phone); // ro'yxat matnida serverlar AQShda ekani aytilgan (reg[0])
  else await c.q("UPDATE profiles SET phone=$2 WHERE uid=$1", [from.id, phone]);
  return name;
}
async function next(chat, uid, l, origin, nxt) {
  if (!(await hasPhone(uid))) {
    await c.q("UPDATE users SET nxt=$2 WHERE id=$1", [uid, nxt || ""]);
    return tg("sendMessage", { chat_id: chat, text: T[l].reg[0], parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: { resize_keyboard: true, keyboard: [[{ text: T[l].reg[1], request_contact: true }]] } });
  }
  return (nxt === "i" ? install : welcome)(chat, l, origin);
}
/** Ro'yxatdan o'tgach: tabrik, pastki tugmalar, keyin kelgan havolasiga mos xabar */
async function joined(chat, from, l, origin, phone) {
  const name = await join(from, phone), [u] = await c.q("SELECT nxt FROM users WHERE id=$1", [from.id]);
  await c.q("UPDATE users SET nxt=NULL WHERE id=$1", [from.id]);
  await send(chat, T[l].reg[3](esc(name)) + "\n\n" + T[l].loc, { resize_keyboard: true, keyboard: [[{ text: T[l].near, request_location: true }]] });
  if (u?.nxt?.startsWith("p:")) { const [, code, num] = u.nxt.split(":"); return send(chat, T[l].in[await tgPick(code, Number(num), from.id) ? 2 : 4]); } // saytga kirish yakunlanadi
  return (u?.nxt === "i" ? install : welcome)(chat, l, origin);
}
/** Admin paneldan yuboriladigan xabar (lib/ads.js) */
export const adText = (ad, l) => ({ text: `${esc(ad.text)}\n\n<i>${T[l].ad[0]}</i>`, parse_mode: "HTML", reply_markup: { inline_keyboard: [...(ad.url ? [[{ text: ad.btn, url: ad.url }]] : []), [{ text: T[l].ad[1], callback_data: "noad:1" }]] } });
export const adGone = l => (T[l] || T.uz).ad[5];
/** Start bosilganda birinchi savol: til. next="i" bo'lsa, tildan keyin o'rnatish xabari chiqadi. */
const askLang = (chat, next = "") => send(chat, "🌐 Tilni tanlang\nВыберите язык\nChoose a language\nТилди тандаңыз\nТілді таңдаңыз\nЗабонро интихоб кунед", { inline_keyboard: [0, 2, 4].map(i => LANGS.slice(i, i + 2).map(([text, k]) => ({ text, callback_data: `l:${k}:${next}` }))) });
/** Pastdagi ilova tugmasi va buyruqlar ro'yxati ham tanlangan tilda */
async function localize(chat, l, origin) {
  await tg("setChatMenuButton", { chat_id: chat, menu_button: { type: "web_app", text: T[l].menu, web_app: { url: `${origin}/?l=${l}` } } });
  await tg("setMyCommands", { scope: { type: "chat", chat_id: chat }, commands: [...["start", "til", "install"].map((command, i) => ({ command, description: T[l].cmd[i] })), { command: "trassa", description: trassa.label(l, "cmd") }, { command: "ertalab", description: (await morning()).label(l, "cmd") }] });
}
async function welcome(chat, l, origin) {
  const t = T[l], url = `${origin}/?l=${l}`;
  await send(chat, t.hi, { resize_keyboard: true, keyboard: [[{ text: t.near, request_location: true }]] });
  await send(chat, t.inApp, { inline_keyboard: [[{ text: t.map, web_app: { url } }], [{ text: trassa.label(l, "open"), callback_data: "tr:menu" }], inst(l, origin), [{ text: (await morning()).label(l, "open"), callback_data: "m:menu" }]] });
}

const FRESH = 15 * 6e4; // joylashuv 15 daqiqadan ortiq ishlatilmaydi
async function spot(uid) {
  const [u] = await c.q("SELECT lat,lon FROM users WHERE id=$1 AND loc_at>$2", [uid, Date.now() - FRESH]);
  return u ? [u.lat, u.lon] : null;
}

async function onMessage(m, origin, l) {
  const chat = m.chat.id, uid = m.from.id, text = m.text || "";
  if (m.chat.type !== "private") return;
  const src = /^\/start ([\w-]{1,32})$/.exec(text)?.[1] || "";
  await enter(uid, l, src.startsWith("in_") ? "sayt" : src.toLowerCase());
  const old = /^\/ochir_([0-9a-f]{12})$/.exec(text.trim())?.[1]; // admin paneldagi kod: eski reklamani o'chirish
  if (old) {
    const r = await (await import("./ads.js")).undoOld(uid, old, m.reply_to_message);
    if (r) return send(chat, r.reply ? "Bu kodni o'chirmoqchi bo'lgan reklamangizga <b>javob</b> qilib yuboring." : `✅ Reklama ${r.gone} ta chatdan o'chirildi (yuborilgani: ${r.sent}).`);
  }
  if (m.location) {
    const { latitude: lat, longitude: lon } = m.location;
    await c.q("UPDATE users SET lat=NULL,lon=NULL,loc_at=NULL WHERE loc_at<$1", [Date.now() - FRESH]);
    await c.q(`INSERT INTO users(id,lat,lon,loc_at) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE
      SET lat=excluded.lat,lon=excluded.lon,loc_at=excluded.loc_at,ask_sid=NULL`, [uid, lat, lon, Date.now()]);
    if (!m.forward_origin && !m.forward_date) await locate(uid, lat, lon).catch(e => console.error("geo", e.message)); // boshqaning joylashuvi hisobga olinmaydi
    const list = await c.nearest(lat, lon), d = await c.snapshot();
    if (!list.length) return send(chat, T[l].far);
    for (const s of list) await send(chat, card(s, d, l), keys(s, l));
    return;
  }
  if (m.contact) {
    if (m.contact.user_id !== uid) return send(chat, T[l].reg[4]);
    return joined(chat, m.from, l, origin, "+" + String(m.contact.phone_number).replace(/\D/g, "").slice(0, 15));
  }
  // Eski "raqamsiz" tugmasi ba'zi chatlarda qolgan: endi raqam so'raladi
  if (Object.values(T).some(t => t.reg[2] === text)) return next(chat, uid, l, origin, (await c.q("SELECT nxt FROM users WHERE id=$1", [uid]))[0]?.nxt);
  if (text && !text.startsWith("/")) {
    const [u] = await c.q("SELECT ask_sid,ask_fuel FROM users WHERE id=$1 AND ask_sid IS NOT NULL", [uid]);
    if (u) {
      const r = await c.add(uid, { kind: "prices", sid: u.ask_sid, fuel: u.ask_fuel, p: text }, await spot(uid));
      await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
      const s = await c.station(u.ask_sid);
      return send(chat, `${T[l].thx} ${fuel(u.ask_fuel, l)}: ${pm(r.doc.p, s)} ${cur(s, l)}/${unit(u.ask_fuel, l)}, +5 ${T[l].pts}${r.doc.geo ? "" : "\n" + T[l].tip}\n\n` + card(s, await c.snapshot(), l), keys(s, l));
    }
  }
  await c.q("UPDATE users SET ask_sid=NULL WHERE id=$1", [uid]);
  const li = /^\/start in_([\w-]{22})$/.exec(text);
  if (li) {
    const ns = await tgAsk(li[1]);
    if (!ns) return send(chat, T[l].in[4]);
    return send(chat, T[l].in[0], { inline_keyboard: [ns.map(n => ({ text: String(n), callback_data: `i:${li[1]}:${n}` })), [{ text: T[l].in[1], callback_data: `i:${li[1]}:0` }]] });
  }
  if (text.startsWith("/admin")) return send(chat, "Admin panel:", { inline_keyboard: [[{ text: "🛠 Ochish", web_app: { url: origin + "/admin.html" } }]] });
  if (src || /^\/install\b/.test(text)) return await commands(origin).catch(e => console.error(e)), src ? askLang(chat, "i") : install(chat, l, origin);
  if (/^\/trassa\b/.test(text)) return send(chat, ...trassa.menu(l, origin));
  if (/^\/ertalab\b/.test(text)) return (await morning()).menu(chat, uid, l);
  if (/^\/(til|lang|language)\b/.test(text)) return askLang(chat);
  await commands(origin).catch(e => console.error(e));
  if (text.startsWith("/start")) return askLang(chat);
  await welcome(chat, l, origin);
}

async function onCallback(cb, origin, l) {
  const answer = text => tg("answerCallbackQuery", { callback_query_id: cb.id, text });
  if (!cb.message) return answer();
  let [op, sid, fuel_, v] = String(cb.data).split(":"); const uid = cb.from.id;
  if (op === "l" && Object.hasOwn(T, sid)) {
    await saveLang(uid, sid, true);
    await answer(T[sid].set);
    await tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: T[sid].set });
    await localize(cb.message.chat.id, sid, origin).catch(e => console.error(e));
    return next(cb.message.chat.id, uid, sid, origin, fuel_);
  }
  if (op === "g") { // mashina eslatmasi: g:<d|n>:<id>:<belgi>
    const r = await button(uid, sid, fuel_, v, l);
    await answer(r.note);
    return tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: r.text, parse_mode: "HTML" });
  }
  if (op === "tr") return await answer(), send(cb.message.chat.id, ...trassa.menu(l, origin));
  if (op === "m") return (await morning()).press(cb, l, origin);
  if (op === "noad") {
    const on = sid === "1", kb = (cb.message.reply_markup?.inline_keyboard || []).filter(r => r[0]?.url);
    await c.q("UPDATE users SET noads=$2 WHERE id=$1", [uid, on]);
    await answer(T[l].ad[on ? 3 : 4]);
    return tg("editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [...kb, [{ text: T[l].ad[on ? 2 : 1], callback_data: "noad:" + (on ? 0 : 1) }]] } });
  }
  if (op === "i") {
    if (!(await hasPhone(uid)) && await tgOk(sid, Number(fuel_) || 0)) {
      await answer();
      await tg("editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id });
      return next(cb.message.chat.id, uid, l, origin, `p:${sid}:${Number(fuel_)}`);
    }
    const ok = await tgPick(sid, Number(fuel_) || 0, uid), text = T[l].in[ok ? 2 : 3];
    await answer();
    return tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text });
  }
  const s = await c.station(sid);
  let markup, note, geo;
  const edit = async (text, reply_markup) => tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text, parse_mode: "HTML", reply_markup });
  // Insofga chaqiriq: holat yoki narx yozishdan oldin kuniga bir marta (Toshkent vaqti). "y" bilan boshlangan tugma = "Ha, ma'lumotim to'g'ri".
  if (op === "x") { await answer(); return edit(card(s, await c.snapshot(), l), keys(s, l)); }
  if (["r", "p", "yr", "yp"].includes(op) && Object.hasOwn(c.FUELS, fuel_)) {
    if (op.endsWith("p") && !(await c.isAdmin(uid))) c.mustNear(await spot(uid), s);
    const day = t => Math.floor((t + 5 * 36e5) / 864e5), now = Date.now();
    if (op[0] === "y") {
      await c.q("INSERT INTO users(id,vow) VALUES($1,$2) ON CONFLICT(id) DO UPDATE SET vow=excluded.vow", [uid, now]);
      op = op[1];
      if (op === "p") await edit(card(s, await c.snapshot(), l), keys(s, l));
    } else if (day((await c.q("SELECT vow FROM users WHERE id=$1", [uid]))[0]?.vow || 0) !== day(now)) {
      await answer();
      return edit(T[l].vow[0], { inline_keyboard: [[{ text: T[l].vow[1], callback_data: "y" + cb.data }], [{ text: T[l].vow[2], callback_data: "x:" + sid }]] });
    }
  }
  if (op === "s" || op === "n") {
    const b = Object.entries(c.FUELS).filter(([f]) => s.fuels !== "ev" || f === "ev").map(([f]) => ({ text: fuel(f, l), callback_data: `${op === "s" ? "f" : "p"}:${sid}:${f}` }));
    markup = { inline_keyboard: [b.slice(0, 3), b.slice(3)].filter(x => x.length) }; note = T[l].which;
  } else if (!Object.hasOwn(c.FUELS, fuel_)) return answer();
  else if (op === "f") { markup = { inline_keyboard: rep(fuel_, l).map(([text, k]) => [{ text, callback_data: `r:${sid}:${fuel_}:${k}` }]) }; note = fuel(fuel_, l); }
  else if (op === "p") {
    await c.q("INSERT INTO users(id,ask_sid,ask_fuel) VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET ask_sid=excluded.ask_sid,ask_fuel=excluded.ask_fuel", [uid, sid, fuel_]);
    await answer();
    return send(cb.message.chat.id, (s.cc === "kg" ? T[l].askKg : T[l].ask)(fuel(fuel_, l), unit(fuel_, l)), { force_reply: true });
  } else if (op === "r" && /^(bor[012]|yoq)$/.test(v)) {
    const r = await c.add(uid, { kind: "reports", sid, fuel: fuel_, s: v.slice(0, 3), q: Number(v[3]) }, await spot(uid));
    await notify(r, uid);
    geo = r.doc.geo; markup = keys(s, l); note = geo || r.doc.adm ? `${T[l].thx} +10 ${T[l].pts}` : T[l].farR;
  } else return answer();
  await answer(note);
  await tg("editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: card(s, await c.snapshot(), l), parse_mode: "HTML", reply_markup: markup });
}

export async function update(u, origin) {
  const mc = u.my_chat_member; // odam botni to'xtatdi yoki qayta yoqdi
  if (mc) {
    if (mc.chat?.type === "private") await c.q("UPDATE users SET off=$2 WHERE id=$1", [mc.chat.id, mc.new_chat_member?.status === "kicked" ? Date.now() : null]).catch(e => console.error(e));
    if (mc.chat?.type === "private" && mc.new_chat_member?.status === "kicked") await (await morning()).drop(mc.chat.id).catch(e => console.error(e)); // qaytsa, ertalabki xabarni o'zi qayta yoqadi
    return;
  }
  const chat = u.message?.chat.id ?? u.callback_query?.from.id, from = u.message?.from || u.callback_query?.from;
  let l = pick(from?.language_code);
  try {
    if (from) l = await langOf(from);
    if (u.message?.from) await onMessage(u.message, origin, l);
    else if (u.callback_query) await onCallback(u.callback_query, origin, l);
  } catch (e) {
    if (!(e instanceof c.Bad)) console.error(e);
    if (u.callback_query) await tg("answerCallbackQuery", { callback_query_id: u.callback_query.id }).catch(() => {});
    if (chat) await send(chat, e instanceof c.Bad ? (e.code === "noloc" ? T[l].tip : esc(globalThis.BKI.err(e.message, l))) : T[l].err).catch(() => {});
  }
}
