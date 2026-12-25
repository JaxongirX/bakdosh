// Bot matnlari: o'zbek, rus, ingliz. Saytdagi tarjimalar index.html ichida.
const agoFn = (now, n, m, h, d) => at => { const x = Math.floor((Date.now() - at) / 6e4); return x < 1 ? now : x < 60 ? m(x) : x < 1440 ? h(Math.floor(x / 60)) : d(Math.floor(x / 1440)); };

export const L = {
  uz: {
    name: "O'zbekcha",
    fuel: { metan: "Metan", propan: "Propan", ai80: "AI-80", ai92: "AI-92", ai95: "AI-95", diesel: "Dizel" },
    unit: f => f === "metan" ? "m³" : "litr", cur: "so'm",
    st: { go: "Bor", wait: "Navbat katta", no: "Yo'q", old: "Eski xabar", none: "Ma'lumot yo'q" },
    ago: agoFn("hozirgina", 0, m => m + " daq oldin", h => h + " soat oldin", d => d + " kun oldin"),
    rep: ["🟢 Bor, navbat yo'q", "🟢 Bor, navbat o'rtacha", "🟡 Bor, navbat katta", "🔴 Yo'q"],
    station: "Yoqilg'i shoxobchasi", noReports: "Hali xabar yo'q", official: "✓ rasmiy",
    hello: "Assalomu alaykum! Men Bakdoshman. Yaqin shoxobchalarda metan, propan yoki benzin bor-yo'qligini va narxini ko'rsataman.\n\nPastdagi tugma bilan joylashuvingizni yuboring. Shoxobchada bo'lsangiz, holatini belgilang: boshqa haydovchilar bekorga bormaydi.\n\n/yaqin · yaqin shoxobchalar\n/profil · mening mashinam\n/kuzat · kuzatayotganlarim\n/top · eng faol haydovchilar\n/til · tilni almashtirish",
    locBtn: "📍 Yaqin shoxobchalar", sendLoc: "Joylashuvingizni yuboring: pastdagi «📍 Yaqin shoxobchalar» tugmasini bosing.",
    mapIn: "Xarita ilovada:", mapBtn: "🗺 Xaritani ochish",
    report: "✍️ Holatini aytish", price: "💰 Narx yozish", route: "🧭 Yo'l", watch: "🔔 Kelsa xabar ber",
    whichFuel: "Qaysi yoqilg'i?", thanks: "Rahmat! +10 ball",
    askPrice: (f, u) => `${f} narxini yozing: 1 ${u} necha so'm? Masalan: 5900`,
    priceThanks: (f, p, u) => `Rahmat! ${f}: ${p} so'm/${u}, +5 ball`,
    appeared: f => `🔔 ${f} paydo bo'ldi!`,
    list: { title: f => "📍 Yaqin shoxobchalar · " + f, all: "Hammasi", near: "📍 Yaqin", cheap: "💸 Arzon", none: "Yaqin atrofda bunday shoxobcha topilmadi.", old: "Joylashuv eskirdi, qaytadan yuboring." },
    watchOn: f => `🔔 ${f} kelsa, shu yerga yozaman`, watchOff: "Kuzatish o'chirildi",
    subs: { title: "🔔 Siz kuzatayotgan shoxobchalar:", none: "Hech narsani kuzatmayapsiz. Shoxobcha kartochkasida «🔔 Kelsa xabar ber» tugmasini bosing." },
    top: { title: "🏆 Haftaning eng faol haydovchilari", empty: "Bu hafta hali hech kim xabar yozmagan. Birinchi bo'ling!", me: (p, r) => `Siz: ${p} ball, ${r}-o'rin`, meNone: "Siz bu hafta hali xabar yozmadingiz.", driver: "Haydovchi", pts: "ball" },
    lang: { ask: "Tilni tanlang:", set: "Til: O'zbekcha" },
    prof: { title: "🚗 Mening mashinam", empty: "Profil hali to'ldirilmagan. Mashina, muddatlar va servis daftarini ilovada yozing.", open: "👤 Profilni ochish",
      osago: "Sug'urta (OSAGO)", insp: "Texnik ko'rik", gas: "Gaz ballon tekshiruvi", days: n => n < 0 ? "muddati o'tgan!" : n === 0 ? "bugun tugaydi" : n + " kun qoldi",
      oil: (k, left) => `🛢 Keyingi moy almashtirish: ${k} km da` + (left == null ? "" : left > 0 ? ` (${left} km qoldi)` : ` (${-left} km o'tib ketdi!)`), unpaid: s => `🧾 To'lanmagan jarimalar: ${s} so'm` },
    remind: { head: "🔔 Eslatma", due: (l, n, d) => n < 0 ? `⚠️ ${l} muddati o'tdi (${d}).` : n === 0 ? `⚠️ ${l} bugun tugaydi.` : `${l} ${n} kundan keyin tugaydi (${d}).`,
      oil: (k, left) => left > 0 ? `🛢 Moy almashtirishga ${left} km qoldi (${k} km da).` : `🛢 Moy almashtirish vaqti o'tdi: ${k} km da bo'lishi kerak edi.`,
      oilTime: d => `🛢 Oxirgi moy almashtirishdan 6 oy o'tdi (${d}). Probeg kam bo'lsa ham moy eskiradi.`, odo: "Probegni profilda yangilab turing, hisob aniqroq bo'ladi." },
    own: { ask: n => `Siz «${n}» shoxobchasi egasi yoki xodimimisiz?\n\nTasdiqlansa, siz yozgan narx «✓ rasmiy» deb ko'rinadi. So'rovni admin tekshiradi, siz bilan bog'lanishi mumkin.`,
      yes: "✅ Ha, so'rov yuborish", sent: "So'rov yuborildi. Admin tekshirgach, shu yerga yozamiz.", na: "Hozircha bu imkoniyat yoqilmagan.",
      ok: n => `✅ Tasdiqlandi! Endi «${n}» uchun yozgan narxingiz «✓ rasmiy» deb ko'rinadi.`, no: n => `«${n}» bo'yicha so'rovingiz tasdiqlanmadi.` },
    inline: { needLoc: "📍 Joylashuvni yuborish", nothing: "Yaqin atrofda shoxobcha topilmadi" },
    err: "Xatolik bo'ldi, birozdan keyin urinib ko'ring.",
    cmds: [["yaqin", "Yaqin shoxobchalar"], ["profil", "Mening mashinam"], ["kuzat", "Kuzatayotganlarim"], ["top", "Eng faol haydovchilar"], ["til", "Tilni almashtirish"], ["start", "Boshlash"]],
  },
  ru: {
    name: "Русский",
    fuel: { metan: "Метан", propan: "Пропан", ai80: "АИ-80", ai92: "АИ-92", ai95: "АИ-95", diesel: "Дизель" },
    unit: f => f === "metan" ? "м³" : "л", cur: "сум",
    st: { go: "Есть", wait: "Большая очередь", no: "Нет", old: "Устарело", none: "Нет данных" },
    ago: agoFn("только что", 0, m => m + " мин назад", h => h + " ч назад", d => d + " дн назад"),
    rep: ["🟢 Есть, без очереди", "🟢 Есть, средняя очередь", "🟡 Есть, большая очередь", "🔴 Нет"],
    station: "Заправка", noReports: "Пока нет отметок", official: "✓ официально",
    hello: "Здравствуйте! Я Bakdosh. Показываю, есть ли на ближайших заправках метан, пропан или бензин и сколько стоит.\n\nОтправьте геолокацию кнопкой ниже. Если вы на заправке, отметьте наличие: другие водители не поедут зря.\n\n/yaqin · заправки рядом\n/profil · мой автомобиль\n/kuzat · отслеживаемые\n/top · самые активные водители\n/til · сменить язык",
    locBtn: "📍 Заправки рядом", sendLoc: "Отправьте геолокацию: нажмите кнопку «📍 Заправки рядом» внизу.",
    mapIn: "Карта в приложении:", mapBtn: "🗺 Открыть карту",
    report: "✍️ Отметить наличие", price: "💰 Указать цену", route: "🧭 Маршрут", watch: "🔔 Сообщить, когда появится",
    whichFuel: "Какое топливо?", thanks: "Спасибо! +10 баллов",
    askPrice: (f, u) => `Напишите цену: ${f}, сколько сумов за 1 ${u}? Например: 5900`,
    priceThanks: (f, p, u) => `Спасибо! ${f}: ${p} сум/${u}, +5 баллов`,
    appeared: f => `🔔 Появился ${f}!`,
    list: { title: f => "📍 Заправки рядом · " + f, all: "Все", near: "📍 Ближе", cheap: "💸 Дешевле", none: "Рядом таких заправок не найдено.", old: "Геолокация устарела, отправьте заново." },
    watchOn: f => `🔔 Напишу сюда, когда появится ${f}`, watchOff: "Отслеживание выключено",
    subs: { title: "🔔 Вы отслеживаете:", none: "Вы ничего не отслеживаете. Нажмите «🔔 Сообщить, когда появится» в карточке заправки." },
    top: { title: "🏆 Самые активные водители недели", empty: "На этой неделе отметок ещё нет. Будьте первым!", me: (p, r) => `Вы: ${p} баллов, ${r}-е место`, meNone: "На этой неделе у вас ещё нет отметок.", driver: "Водитель", pts: "баллов" },
    lang: { ask: "Выберите язык:", set: "Язык: русский" },
    prof: { title: "🚗 Мой автомобиль", empty: "Профиль ещё не заполнен. Укажите авто, сроки и сервисную книжку в приложении.", open: "👤 Открыть профиль",
      osago: "Страховка (ОСАГО)", insp: "Техосмотр", gas: "Проверка газового баллона", days: n => n < 0 ? "просрочено!" : n === 0 ? "истекает сегодня" : "осталось " + n + " дн.",
      oil: (k, left) => `🛢 Следующая замена масла: на ${k} км` + (left == null ? "" : left > 0 ? ` (осталось ${left} км)` : ` (просрочено на ${-left} км!)`), unpaid: s => `🧾 Неоплаченные штрафы: ${s} сум` },
    remind: { head: "🔔 Напоминание", due: (l, n, d) => n < 0 ? `⚠️ ${l}: срок истёк (${d}).` : n === 0 ? `⚠️ ${l}: истекает сегодня.` : `${l}: истекает через ${n} дн. (${d}).`,
      oil: (k, left) => left > 0 ? `🛢 До замены масла осталось ${left} км (на ${k} км).` : `🛢 Замена масла просрочена: нужна была на ${k} км.`,
      oilTime: d => `🛢 С последней замены масла прошло 6 месяцев (${d}). Даже при малом пробеге масло стареет.`, odo: "Обновляйте пробег в профиле, расчёт будет точнее." },
    own: { ask: n => `Вы владелец или сотрудник заправки «${n}»?\n\nПосле подтверждения ваши цены будут отмечены «✓ официально». Заявку проверит админ и может с вами связаться.`,
      yes: "✅ Да, отправить заявку", sent: "Заявка отправлена. Напишем сюда после проверки.", na: "Эта функция пока не включена.",
      ok: n => `✅ Подтверждено! Ваши цены для «${n}» теперь отмечены «✓ официально».`, no: n => `Заявка по «${n}» не подтверждена.` },
    inline: { needLoc: "📍 Отправить геолокацию", nothing: "Рядом заправок не найдено" },
    err: "Произошла ошибка, попробуйте чуть позже.",
    cmds: [["yaqin", "Заправки рядом"], ["profil", "Мой автомобиль"], ["kuzat", "Отслеживаемые"], ["top", "Самые активные водители"], ["til", "Сменить язык"], ["start", "Начать"]],
  },
  en: {
    name: "English",
    fuel: { metan: "Methane", propan: "Propane", ai80: "AI-80", ai92: "AI-92", ai95: "AI-95", diesel: "Diesel" },
    unit: f => f === "metan" ? "m³" : "L", cur: "UZS",
    st: { go: "Available", wait: "Long queue", no: "None", old: "Outdated", none: "No data" },
    ago: agoFn("just now", 0, m => m + " min ago", h => h + " h ago", d => d + " d ago"),
    rep: ["🟢 Yes, no queue", "🟢 Yes, some queue", "🟡 Yes, long queue", "🔴 None"],
    station: "Fuel station", noReports: "No reports yet", official: "✓ official",
    hello: "Hi! I'm Bakdosh. I show whether nearby stations have methane, propane or petrol right now, and the price.\n\nSend your location with the button below. If you're at a station, report what you see so other drivers don't make the trip for nothing.\n\n/yaqin · stations nearby\n/profil · my car\n/kuzat · what I'm watching\n/top · most active drivers\n/til · change language",
    locBtn: "📍 Stations nearby", sendLoc: "Send your location: tap «📍 Stations nearby» below.",
    mapIn: "Map in the app:", mapBtn: "🗺 Open map",
    report: "✍️ Report", price: "💰 Set price", route: "🧭 Directions", watch: "🔔 Tell me when it's back",
    whichFuel: "Which fuel?", thanks: "Thanks! +10 points",
    askPrice: (f, u) => `Type the price of ${f}: how many UZS per 1 ${u}? For example: 5900`,
    priceThanks: (f, p, u) => `Thanks! ${f}: ${p} UZS/${u}, +5 points`,
    appeared: f => `🔔 ${f} is available!`,
    list: { title: f => "📍 Stations nearby · " + f, all: "All", near: "📍 Nearest", cheap: "💸 Cheapest", none: "No such stations nearby.", old: "Your location is out of date, send it again." },
    watchOn: f => `🔔 I'll message you here when ${f} is back`, watchOff: "Stopped watching",
    subs: { title: "🔔 You're watching:", none: "You're not watching anything. Tap «🔔 Tell me when it's back» on a station card." },
    top: { title: "🏆 Most active drivers this week", empty: "No reports this week yet. Be the first!", me: (p, r) => `You: ${p} points, #${r}`, meNone: "You haven't reported anything this week yet.", driver: "Driver", pts: "points" },
    lang: { ask: "Choose a language:", set: "Language: English" },
    prof: { title: "🚗 My car", empty: "Your profile is empty. Add your car, due dates and service log in the app.", open: "👤 Open profile",
      osago: "Insurance (OSAGO)", insp: "Inspection", gas: "Gas cylinder check", days: n => n < 0 ? "expired!" : n === 0 ? "ends today" : n + " days left",
      oil: (k, left) => `🛢 Next oil change at ${k} km` + (left == null ? "" : left > 0 ? ` (${left} km left)` : ` (${-left} km overdue!)`), unpaid: s => `🧾 Unpaid fines: ${s} UZS` },
    remind: { head: "🔔 Reminder", due: (l, n, d) => n < 0 ? `⚠️ ${l} expired (${d}).` : n === 0 ? `⚠️ ${l} ends today.` : `${l} ends in ${n} days (${d}).`,
      oil: (k, left) => left > 0 ? `🛢 ${left} km left until your oil change (at ${k} km).` : `🛢 Oil change is overdue: it was due at ${k} km.`,
      oilTime: d => `🛢 It's been 6 months since your last oil change (${d}). Oil ages even with low mileage.`, odo: "Keep your mileage up to date in the profile for a more accurate count." },
    own: { ask: n => `Are you the owner or staff of «${n}»?\n\nOnce confirmed, the prices you post will show as «✓ official». An admin checks each request and may contact you.`,
      yes: "✅ Yes, send request", sent: "Request sent. We'll message you here once it's checked.", na: "This feature isn't enabled yet.",
      ok: n => `✅ Confirmed! Your prices for «${n}» now show as «✓ official».`, no: n => `Your request for «${n}» was not confirmed.` },
    inline: { needLoc: "📍 Send location", nothing: "No stations nearby" },
    err: "Something went wrong, please try again shortly.",
    cmds: [["yaqin", "Stations nearby"], ["profil", "My car"], ["kuzat", "What I'm watching"], ["top", "Most active drivers"], ["til", "Change language"], ["start", "Start"]],
  },
};

/** Telegram tilidan bizning tilni tanlaydi (sayt bilan bir xil qoida). */
export function pick(code) {
  const c = String(code || "").slice(0, 2).toLowerCase();
  if (c === "uz" || c === "ru" || c === "en") return c;
  if (["kk", "ky", "tg", "be", "uk"].includes(c)) return "ru";
  return "uz";
}
export const T = (lang, tl) => L[lang] || L[pick(tl)];

/** "metan", "метан", "95", "dizel" kabi so'zdan yoqilg'i turini topadi. */
export function fuelWord(s) {
  s = String(s || "").toLowerCase();
  if (/metan|метан|methane|\bcng\b/.test(s)) return "metan";
  if (/propan|пропан|propane|\blpg\b/.test(s)) return "propan";
  if (/dizel|дизел|diesel|solyarka|солярк/.test(s)) return "diesel";
  if (/\b95\b/.test(s)) return "ai95";
  if (/\b80\b/.test(s)) return "ai80";
  if (/\b92\b|benzin|бензин|petrol|gasoline/.test(s)) return "ai92";
  return null;
}
