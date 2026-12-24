// Ertalabki yo'l xabari: kuniga bitta xabar, faqat o'zi yoqqan odamga (morning jadvali). Yoqilmagan bo'lsa, jadvalda qatori ham yo'q.
// Hudud: odam tanlagan tuman markazi (regions.js). Aniq joylashuv so'ralmaydi va saqlanmaydi.
// Ob-havo: MET Norway (api.met.no), bepul, tijoratga ham ruxsat, CC BY 4.0: manbasi xabarda ko'rsatiladi.
// Yopilgan yo'l va tirbandlik uchun ishonchli ochiq manba yo'q: matn o'ylab topilmaydi, faqat ob-havodan kelib chiqadigan xavf,
// admin yozgan "yo'l" yangiliklari va Yandex tirbandlik xaritasiga havola beriladi.
import { q, nearest, snapshot, status, price } from "./core.js";
import { tg, kit } from "./bot.js";
import "../regions.js";

const M = {
  uz: { cmd: "Ertalabki yo'l xabari", open: "☀️ Ertalabki yo'l xabari", about: "☀️ <b>Ertalabki yo'l xabari</b>\n\nHar kuni ertalab bitta xabar:\n🌡 tumaningizdagi ob-havo\n🛣 muz, qor, tuman kabi yo'l xavfi\n⛽️ yaqin shoxobchalar va narxlar\n\nToshkent vaqti bilan 6:00 dan 8:00 gacha keladi. Istagan payt bitta tugma bilan o'chirasiz.", on: "🔔 Yoqish", off: "🔕 O'chirish", change: "📍 Tumanni almashtirish", now: "👀 Hozir ko'rish", back: "⬅️ Orqaga", again: "🔔 Qayta yoqish",
    reg: "Viloyatingizni tanlang:", dist: "Tumaningizni tanlang:", is: p => `✅ Ertalabki xabar yoqilgan: <b>${p}</b>\n\nHar kuni ertalab bitta xabar keladi.`, gone: "🔕 Ertalabki xabar o'chirildi, endi kelmaydi.", title: "Ertalabki yo'l xabari",
    temp: (n, a, b) => `Hozir ${n}, kun davomida ${a} dan ${b} gacha`, sky: { thunder: "momaqaldiroq", snow: "qor", sleet: "qor aralash yomg'ir", rain: "yomg'ir", fog: "tuman", cloudy: "bulutli", clear: "ochiq" }, wet: (k, h) => `${k} kutilmoqda: ${h}`, road: "Yo'lda (ob-havoga qarab)",
    ice: "muz bo'lishi mumkin, tezlikni pasaytiring", snow: "qor yog'adi, oraliqni uzoqroq tuting", fog: "tuman tushishi mumkin, chiroqni yoqing", heavy: "kuchli yomg'ir, suv to'plangan joylardan ehtiyot bo'ling", wind: n => `kuchli shamol, ${n} m/s gacha`, heat: "kuchli issiq, sovitish suyuqligi va shinani tekshiring", nowx: "Ob-havoni hozir olib bo'lmadi.", news: "Yo'l yangiliklari", st: "Yaqin shoxobchalar", src: "Ob-havo", jam: "🚦 Tirbandlik", map: "🗺 Xarita" },
  ru: { cmd: "Утренняя сводка", open: "☀️ Утренняя сводка", about: "☀️ <b>Утренняя сводка для водителя</b>\n\nОдно сообщение каждое утро:\n🌡 погода в вашем районе\n🛣 риски на дороге: лёд, снег, туман\n⛽️ ближайшие заправки и цены\n\nПриходит с 6:00 до 8:00 по Ташкенту. Отключить можно в любой момент одной кнопкой.", on: "🔔 Включить", off: "🔕 Отключить", change: "📍 Сменить район", now: "👀 Посмотреть сейчас", back: "⬅️ Назад", again: "🔔 Включить снова",
    reg: "Выберите область:", dist: "Выберите район:", is: p => `✅ Утренняя сводка включена: <b>${p}</b>\n\nКаждое утро придёт одно сообщение.`, gone: "🔕 Утренняя сводка отключена, больше не придёт.", title: "Утренняя сводка",
    temp: (n, a, b) => `Сейчас ${n}, в течение дня от ${a} до ${b}`, sky: { thunder: "гроза", snow: "снег", sleet: "дождь со снегом", rain: "дождь", fog: "туман", cloudy: "облачно", clear: "ясно" }, wet: (k, h) => `ожидается ${k}: ${h}`, road: "На дороге (по прогнозу погоды)",
    ice: "возможен гололёд, снизьте скорость", snow: "снег, держите дистанцию больше", fog: "возможен туман, включите фары", heavy: "сильный дождь, осторожнее с лужами", wind: n => `сильный ветер, до ${n} м/с`, heat: "сильная жара, проверьте охлаждающую жидкость и шины", nowx: "Сейчас не удалось получить погоду.", news: "Новости о дорогах", st: "Ближайшие заправки", src: "Погода", jam: "🚦 Пробки", map: "🗺 Карта" },
  en: { cmd: "Morning road brief", open: "☀️ Morning road brief", about: "☀️ <b>Morning road brief</b>\n\nOne message every morning:\n🌡 weather in your district\n🛣 road risks: ice, snow, fog\n⛽️ nearby stations and prices\n\nIt arrives between 6:00 and 8:00 Tashkent time. Turn it off with one tap at any time.", on: "🔔 Turn on", off: "🔕 Turn off", change: "📍 Change district", now: "👀 See it now", back: "⬅️ Back", again: "🔔 Turn back on",
    reg: "Choose your region:", dist: "Choose your district:", is: p => `✅ The morning brief is on: <b>${p}</b>\n\nYou will get one message every morning.`, gone: "🔕 The morning brief is off. You won't get it any more.", title: "Morning road brief",
    temp: (n, a, b) => `Now ${n}, ${a} to ${b} through the day`, sky: { thunder: "thunderstorm", snow: "snow", sleet: "sleet", rain: "rain", fog: "fog", cloudy: "cloudy", clear: "clear" }, wet: (k, h) => `${k} expected: ${h}`, road: "On the road (from the forecast)",
    ice: "ice is possible, slow down", snow: "snow, keep a longer distance", fog: "fog is possible, turn your lights on", heavy: "heavy rain, watch for standing water", wind: n => `strong wind, up to ${n} m/s`, heat: "extreme heat, check your coolant and tyres", nowx: "The weather could not be loaded right now.", news: "Road news", st: "Stations nearby", src: "Weather", jam: "🚦 Traffic", map: "🗺 Map" },
  ky: { cmd: "Эртең мененки жол кабары", open: "☀️ Эртең мененки жол кабары", about: "☀️ <b>Эртең мененки жол кабары</b>\n\nКүн сайын эртең менен бир кабар:\n🌡 районуңуздагы аба ырайы\n🛣 жолдогу коркунуч: муз, кар, туман\n⛽️ жакынкы май куюучу жайлар жана баалар\n\nБишкек убактысы менен 7:00дөн 9:00гө чейин келет. Каалаган убакта бир баскыч менен өчүрөсүз.", on: "🔔 Күйгүзүү", off: "🔕 Өчүрүү", change: "📍 Районду алмаштыруу", now: "👀 Азыр көрүү", back: "⬅️ Артка", again: "🔔 Кайра күйгүзүү",
    reg: "Облусуңузду тандаңыз:", dist: "Районуңузду тандаңыз:", is: p => `✅ Эртең мененки кабар күйгүзүлдү: <b>${p}</b>\n\nКүн сайын эртең менен бир кабар келет.`, gone: "🔕 Эртең мененки кабар өчүрүлдү, мындан ары келбейт.", title: "Эртең мененки жол кабары",
    temp: (n, a, b) => `Азыр ${n}, күн ичинде ${a} – ${b}`, sky: { thunder: "күн күркүрөө", snow: "кар", sleet: "кар аралаш жамгыр", rain: "жамгыр", fog: "туман", cloudy: "булуттуу", clear: "ачык" }, wet: (k, h) => `${k} күтүлүүдө: ${h}`, road: "Жолдо (аба ырайына карап)",
    ice: "муз болушу мүмкүн, ылдамдыкты азайтыңыз", snow: "кар жаайт, аралыкты алысыраак кармаңыз", fog: "туман түшүшү мүмкүн, чыракты күйгүзүңүз", heavy: "катуу жамгыр, суу топтолгон жерлерден этият болуңуз", wind: n => `катуу шамал, ${n} м/с чейин`, heat: "катуу ысык, муздатуучу суюктукту жана дөңгөлөктү текшериңиз", nowx: "Аба ырайын азыр алуу мүмкүн болбоду.", news: "Жол жаңылыктары", st: "Жакынкы май куюучу жайлар", src: "Аба ырайы", jam: "🚦 Тыгын", map: "🗺 Карта" },
  kk: { cmd: "Таңғы жол хабары", open: "☀️ Таңғы жол хабары", about: "☀️ <b>Таңғы жол хабары</b>\n\nКүн сайын таңертең бір хабар:\n🌡 ауданыңыздағы ауа райы\n🛣 жолдағы қауіп: мұз, қар, тұман\n⛽️ жақын бекеттер мен бағалар\n\nТашкент уақытымен 6:00 мен 8:00 аралығында келеді. Кез келген уақытта бір батырмамен өшіресіз.", on: "🔔 Қосу", off: "🔕 Өшіру", change: "📍 Ауданды ауыстыру", now: "👀 Қазір көру", back: "⬅️ Артқа", again: "🔔 Қайта қосу",
    reg: "Облысыңызды таңдаңыз:", dist: "Ауданыңызды таңдаңыз:", is: p => `✅ Таңғы хабар қосылды: <b>${p}</b>\n\nКүн сайын таңертең бір хабар келеді.`, gone: "🔕 Таңғы хабар өшірілді, енді келмейді.", title: "Таңғы жол хабары",
    temp: (n, a, b) => `Қазір ${n}, күн бойы ${a} – ${b}`, sky: { thunder: "найзағай", snow: "қар", sleet: "қар аралас жаңбыр", rain: "жаңбыр", fog: "тұман", cloudy: "бұлтты", clear: "ашық" }, wet: (k, h) => `${k} күтіледі: ${h}`, road: "Жолда (ауа райына қарай)",
    ice: "мұз болуы мүмкін, жылдамдықты азайтыңыз", snow: "қар жауады, арақашықтықты алысырақ ұстаңыз", fog: "тұман түсуі мүмкін, шамды қосыңыз", heavy: "қатты жаңбыр, су жиналған жерлерден сақ болыңыз", wind: n => `қатты жел, ${n} м/с дейін`, heat: "қатты ыстық, салқындатқыш сұйықтық пен шинаны тексеріңіз", nowx: "Ауа райын қазір алу мүмкін болмады.", news: "Жол жаңалықтары", st: "Жақын бекеттер", src: "Ауа райы", jam: "🚦 Кептеліс", map: "🗺 Карта" },
  tg: { cmd: "Хабари субҳи роҳ", open: "☀️ Хабари субҳи роҳ", about: "☀️ <b>Хабари субҳи роҳ</b>\n\nҲар субҳ як паём:\n🌡 обу ҳавои ноҳияи шумо\n🛣 хатари роҳ: ях, барф, туман\n⛽️ истгоҳҳои наздик ва нархҳо\n\nАз соати 6:00 то 8:00 бо вақти Тошканд меояд. Ҳар вақт бо як тугма хомӯш мекунед.", on: "🔔 Фаъол кардан", off: "🔕 Хомӯш кардан", change: "📍 Иваз кардани ноҳия", now: "👀 Ҳозир дидан", back: "⬅️ Бозгашт", again: "🔔 Боз фаъол кардан",
    reg: "Вилояти худро интихоб кунед:", dist: "Ноҳияи худро интихоб кунед:", is: p => `✅ Хабари субҳ фаъол аст: <b>${p}</b>\n\nҲар субҳ як паём меояд.`, gone: "🔕 Хабари субҳ хомӯш шуд, дигар намеояд.", title: "Хабари субҳи роҳ",
    temp: (n, a, b) => `Ҳозир ${n}, дар давоми рӯз аз ${a} то ${b}`, sky: { thunder: "раъду барқ", snow: "барф", sleet: "борони барфолуд", rain: "борон", fog: "туман", cloudy: "абрнок", clear: "соф" }, wet: (k, h) => `${k} дар назар аст: ${h}`, road: "Дар роҳ (аз рӯи обу ҳаво)",
    ice: "ях шуданаш мумкин, суръатро паст кунед", snow: "барф меборад, масофаро зиёдтар нигоҳ доред", fog: "туман шуданаш мумкин, чароғро фурӯзон кунед", heavy: "борони сахт, аз ҷойҳои обгирифта эҳтиёт шавед", wind: n => `шамоли сахт, то ${n} м/с`, heat: "гармии сахт, моеи хунуккунанда ва чархҳоро санҷед", nowx: "Ҳоло обу ҳаворо гирифтан нашуд.", news: "Хабарҳои роҳ", st: "Истгоҳҳои наздик", src: "Обу ҳаво", jam: "🚦 Тирбандӣ", map: "🗺 Харита" },
};
/** Buyruqlar ro'yxati va tugma uchun matn (lib/bot.js) */
export const label = (l, k) => M[l][k];

const HOUR = 36e5, { esc } = kit;
const today = now => new Date(now + 5 * HOUR).toISOString().slice(0, 10); // Toshkent kuni
const latin = l => l === "uz" || l === "en";
/** Tuman va viloyat nomi o'zbek va ingliz tilida lotincha, qolganlarida ruscha yoziladi */
const placeName = (m, l) => {
  const r = globalThis.BKG.find(x => x[0] === m.reg), d = r?.[2].find(x => x[0] === m.dist);
  return latin(l) || !d ? `${m.dist}, ${m.reg}` : `${d[1]}, ${r[1]}`;
};

// ---- Ob-havo ----
const wx = new Map(); // "lat,lon" → { at, p: Promise<timeseries | null> }
/** MET Norway prognozi. Bir tuman uchun 30 daqiqada bir marta so'raladi. Olib bo'lmasa null. */
function forecast(lat, lon, now) {
  const k = lat.toFixed(3) + "," + lon.toFixed(3), old = wx.get(k);
  if (old && now - old.at < HOUR / 2) return old.p;
  const p = fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}`,
    { headers: { "User-Agent": "bakdosh/1.0 https://bakdosh.vercel.app" }, signal: AbortSignal.timeout(8000) }) // xizmat qoidasi: ilova manzili yozilishi shart
    .then(async r => { if (!r.ok) throw Error("met.no " + r.status); return (await r.json()).properties.timeseries; })
    .catch(e => { console.error("ob-havo", e.message); wx.delete(k); return null; });
  wx.set(k, { at: now, p }); return p;
}
const KIND = c => /thunder/.test(c) ? "thunder" : /snow/.test(c) ? "snow" : /sleet/.test(c) ? "sleet" : /rain/.test(c) ? "rain" : /fog/.test(c) ? "fog" : /^(cloudy|partlycloudy)/.test(c) ? "cloudy" : "clear";
const SKY = { thunder: "⛈", snow: "🌨", sleet: "🌨", rain: "🌧", fog: "🌫", cloudy: "☁️", clear: "☀️" };
/** Keyingi 15 soat (ertalabdan kechgacha) xulosasi. zone: mahalliy vaqt farqi, soat. */
export function digest(series, now, zone = 5) {
  const rows = (series || []).map(x => ({ at: Date.parse(x.time), d: x.data?.instant?.details || {}, n: x.data?.next_1_hours }))
    .filter(x => x.at > now - HOUR && x.at <= now + 15 * HOUR && Number.isFinite(x.d.air_temperature));
  if (!rows.length) return null;
  const t = rows.map(x => x.d.air_temperature), kinds = rows.map(x => KIND(x.n?.summary?.symbol_code || "")), rain = x => x.n?.details?.precipitation_amount || 0;
  const main = ["thunder", "snow", "sleet", "rain", "fog"].find(k => kinds.includes(k)) || (kinds.filter(k => k === "cloudy").length * 2 >= kinds.length ? "cloudy" : "clear");
  const wet = rows.filter(x => rain(x) >= 0.1), hh = at => String(new Date(at + zone * HOUR).getUTCHours()).padStart(2, "0") + ":00";
  const firstWet = wet[0]?.at ?? Infinity, wind = Math.max(...rows.map(x => x.d.wind_speed || 0)), risk = [];
  // Muz: sovuqda yog'in (yoki undan keyin), yoki sovuq va juda nam havo (qirov)
  if (rows.some(x => (x.d.air_temperature <= 1 && x.at >= firstWet) || (x.d.air_temperature <= 0 && x.d.relative_humidity >= 90))) risk.push("ice");
  if (kinds.includes("snow") || kinds.includes("sleet")) risk.push("snow");
  if (kinds.includes("fog")) risk.push("fog");
  if (rows.some((x, i) => rain(x) >= 4 && ["rain", "thunder"].includes(kinds[i]))) risk.push("heavy");
  if (wind >= 12) risk.push("wind");
  if (Math.max(...t) >= 38) risk.push("heat");
  return { now: t[0], lo: Math.min(...t), hi: Math.max(...t), main, wet: wet.length ? `${hh(wet[0].at)}–${hh(wet.at(-1).at + HOUR)}` : "", risk, wind: Math.round(wind) };
}
const deg = n => { const r = Math.round(n); return (r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r) + "°"; };

// ---- Shoxobchalar ----
/** Avval yoqilg'isi hozir bori, keyin yaqini. fuels: odamning mashinasi yuradigan yoqilg'ilar (bo'sh bo'lsa hammasi). */
export function choose(list, d, fuels, now = Date.now()) {
  const rank = s => {
    const own = s.fuels ? s.fuels.split(",") : [];
    if (fuels.length && own.length && !own.some(f => fuels.includes(f))) return 9; // mashinasiga to'g'ri kelmaydi
    const st = (fuels.length ? fuels : ["metan", "propan", "ev", "ai80", "ai92", "ai95", "diesel"]).map(f => [status(d, s.id, f, now), price(d, s.id, f, now, s.cc || "uz")]);
    if (st.some(([x]) => x.v === "ok" && (x.k === "go" || x.k === "wait" || (x.recent && x.was === "go")))) return 0;
    if (st.some(([x]) => x.v === "ok" && x.was === "no")) return 3;
    return st.some(([x, p]) => x.at || p) ? 1 : 2;
  };
  return list.filter(s => s.km <= 20).map(s => [rank(s), s]).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0] || a[1].km - b[1].km).slice(0, 3).map(([, s]) => s);
}

// ---- Xabar ----
/** Bitta odamning xabari. Ob-havo ham, shoxobcha ham bo'lmasa null. */
async function build(m, l, origin, now, memo = new Map()) {
  const t = M[l], once = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); };
  const [series, near, snap, news, cars] = await Promise.all([forecast(m.lat, m.lon, now), once(`n${m.lat},${m.lon}`, () => nearest(m.lat, m.lon, 15)), once("snap", snapshot),
    once("news", () => q("SELECT title FROM news WHERE cat='road' AND at>$1 ORDER BY at DESC LIMIT 2", [now - 24 * HOUR])), q("SELECT fuels FROM cars WHERE uid=$1", [m.uid])]);
  const w = digest(series, now, m.cc === "kg" ? 6 : 5), list = choose(near, snap, [...new Set(cars.flatMap(c => c.fuels.split(",").filter(Boolean)))], now);
  if (!w && !list.length) return null;
  const out = [`☀️ <b>${t.title}</b> · ${today(now).slice(5).split("-").reverse().join(".")}\n📍 ${esc(placeName(m, l))}`];
  out.push(w ? `${SKY[w.main]} ${t.temp(deg(w.now), deg(w.lo), deg(w.hi))}, ${t.sky[w.main]}${w.wet ? "\n💧 " + cap(t.wet(t.sky[["snow", "sleet"].includes(w.main) ? w.main : "rain"], w.wet)) : ""}` : t.nowx);
  if (w?.risk.length) out.push(`🛣 <b>${t.road}</b>\n` + w.risk.map(r => "⚠️ " + cap(r === "wind" ? t.wind(w.wind) : t[r])).join("\n"));
  if (news.length) out.push(`📰 <b>${t.news}</b>\n` + news.map(n => "• " + esc(n.title)).join("\n"));
  if (list.length) out.push(`<b>${t.st}</b>\n\n` + list.map(s => kit.card(s, snap, l)).join("\n\n"));
  if (w) out.push(`<i>${t.src}: <a href="https://www.met.no/en">MET Norway</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></i>`);
  return { text: out.join("\n\n"), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: [
    [{ text: t.map, web_app: { url: `${origin}/?l=${l}` } }, { text: t.jam, url: `https://yandex.uz/maps/?ll=${m.lon},${m.lat}&z=12&l=map,trf` }], [{ text: t.off, callback_data: "m:off" }]] } };
}
const cap = s => s[0].toUpperCase() + s.slice(1);

// ---- Yoqish va o'chirish (botdagi "m:" tugmalari) ----
const mine = async uid => (await q("SELECT uid::text uid,cc,reg,dist,lat,lon FROM morning WHERE uid=$1", [uid]))[0];
const grid = (list, n = 2) => list.reduce((a, x, i) => (i % n ? a.at(-1).push(x) : a.push([x]), a), []);
const home = (m, l) => ({ text: m ? M[l].is(esc(placeName(m, l))) : M[l].about, parse_mode: "HTML", reply_markup: { inline_keyboard: m
  ? [[{ text: M[l].now, callback_data: "m:now" }], [{ text: M[l].change, callback_data: "m:reg" }], [{ text: M[l].off, callback_data: "m:off" }]] : [[{ text: M[l].on, callback_data: "m:reg" }]] } });
export const menu = async (chat, uid, l) => tg("sendMessage", { chat_id: chat, ...home(await mine(uid), l) });
export const drop = uid => q("DELETE FROM morning WHERE uid=$1", [uid]);

export async function press(cb, l, origin) {
  const [, op, a, b] = String(cb.data).split(":"), uid = cb.from.id, chat = cb.message.chat.id, t = M[l], G = globalThis.BKG;
  const answer = text => tg("answerCallbackQuery", { callback_query_id: cb.id, text }), edit = x => tg("editMessageText", { chat_id: chat, message_id: cb.message.message_id, ...x });
  if (op === "off") {
    await drop(uid); await answer(t.gone);
    const again = [{ text: t.again, callback_data: "m:menu" }], kb = cb.message.reply_markup?.inline_keyboard || [];
    return kb.some(r => r[0]?.web_app) // kunlik xabarning o'zi chatda qoladi, faqat tugmasi almashadi
      ? tg("editMessageReplyMarkup", { chat_id: chat, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [...kb.filter(r => r[0]?.web_app), again] } })
      : edit({ text: t.gone, reply_markup: { inline_keyboard: [again] } });
  }
  if (op === "now") {
    await answer();
    const m = await mine(uid), x = m && await build(m, l, origin, Date.now());
    return x ? tg("sendMessage", { chat_id: chat, ...x }) : m ? tg("sendMessage", { chat_id: chat, text: t.nowx }) : menu(chat, uid, l);
  }
  await answer();
  if (op === "reg") return edit({ text: t.reg, reply_markup: { inline_keyboard: grid(G.map((r, i) => ({ text: r[latin(l) ? 0 : 1], callback_data: "m:d:" + i }))) } });
  const r = /^\d+$/.test(a || "") ? G[a] : null;
  if (op === "d" && r) return edit({ text: t.dist, reply_markup: { inline_keyboard: [...grid(r[2].map((d, i) => ({ text: d[latin(l) ? 0 : 1], callback_data: `m:on:${a}:${i}` }))), [{ text: t.back, callback_data: "m:reg" }]] } });
  const d = op === "on" && r && /^\d+$/.test(b || "") ? r[2][b] : null;
  if (d) {
    await q(`INSERT INTO morning(uid,cc,reg,dist,lat,lon,at) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(uid) DO UPDATE SET cc=excluded.cc,reg=excluded.reg,dist=excluded.dist,lat=excluded.lat,lon=excluded.lon`,
      [uid, r[3] || "uz", r[0], d[0], d[2], d[3], Date.now()]);
    return edit(home(await mine(uid), l));
  }
  return menu(chat, uid, l);
}

// ---- Kunlik yuborish (api/morning.js, vercel.json dagi crons) ----
/** Bugun hali olmaganlarga yuboradi. Odam yuborishdan oldin belgilanadi: jadval ikki marta ishga tushsa ham xabar takrorlanmaydi.
    Vaqt tugasa yoki Telegram vaqtincha rad etsa, qolganlarini keyingi ishga tushish yuboradi. */
export async function sendAll(origin, { now = Date.now(), ms = 45e3 } = {}) {
  const t0 = Date.now(), day = today(now), memo = new Map(), later = []; let sent = 0, failed = 0;
  while (Date.now() - t0 < ms) {
    const t = Date.now(), list = await q(`UPDATE morning m SET day=$1 FROM users u WHERE u.id=m.uid AND m.uid IN (SELECT x.uid FROM morning x JOIN users y ON y.id=x.uid
      WHERE x.day<>$1 AND y.off IS NULL ORDER BY x.reg,x.dist,x.uid LIMIT 20 FOR UPDATE OF x SKIP LOCKED) RETURNING m.uid::text uid,m.cc,m.reg,m.dist,m.lat,m.lon,coalesce(u.lang,'uz') lang`, [day]);
    if (!list.length) break;
    await Promise.all(list.map(async m => {
      try {
        const x = await build(m, M[m.lang] ? m.lang : "uz", origin, now, memo);
        if (!x) return later.push(m.uid);
        const r = await tg("sendMessage", { chat_id: Number(m.uid), ...x });
        if (r.ok) return sent++;
        failed++;
        if (r.error_code === 403) { await q("UPDATE users SET off=$2 WHERE id=$1", [m.uid, Date.now()]); await drop(m.uid); } // botni to'xtatgan
        else if (r.error_code === 429 || r.error_code >= 500) later.push(m.uid);
      } catch (e) { failed++; console.error("ertalab", e.message); } // javob kelmadi: xabar yetgan bo'lishi mumkin, takrorlanmaydi
    }));
    await new Promise(r => setTimeout(r, Math.max(0, 1000 - (Date.now() - t)))); // Telegram chegarasi: sekundiga 30 tagacha
  }
  if (later.length) await q("UPDATE morning SET day='' WHERE uid=ANY($1::bigint[]) AND day=$2", [later, day]);
  return { sent, failed, later: later.length };
}
