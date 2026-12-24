/* Bakdosh: "Mening mashinam". Eslatma muddati va yoqilg'i xarajati hisobi, 6 tildagi matnlar.
   Sayt (cabinet.js), server (lib/remind.js) va bot bitta qoidadan foydalanadi. Qirg'iz, qozoq, tojik matnini ona tili shu til bo'lgan odam tekshirsin. */
(g => {
  const DAY = 864e5, SOON_D = 7, SOON_KM = 500;
  // Turlar: moy, gaz ballon, sug'urta, texnik ko'rik, shina. m/km: formada taklif qilinadigan takrorlash (odam o'zgartiradi).
  // Ballon va texnik ko'rik muddati mashina va ballon turiga bog'liq, shuning uchun sana hujjatdan olinadi, taklif qilinmaydi.
  const KIND = { oil: { i: "🛢", m: 12, km: 8000 }, gas: { i: "🧯" }, ins: { i: "📄", m: 12 }, tech: { i: "🔍" }, tire: { i: "🛞" } };
  const MONTHS = [1, 3, 6, 12, 24, 36, 60];
  const S = {
    uz: { k: { oil: "Moy almashtirish", gas: "Gaz ballon tekshiruvi", ins: "Sug'urta", tech: "Texnik ko'rik", tire: "Shina almashtirish" }, other: "Boshqa",
      hint: { oil: "Keyingi almashtirish sanasi yoki kilometri. Oraliq taxminiy, mashinangiz kitobidagisini yozing.", gas: "Keyingi tekshiruv sanasini ballon hujjatidan yozing.", ins: "Polisdagi tugash sanasini yozing.", tech: "Keyingi ko'rik sanasini hujjatdan yozing.", tire: "Almashtirish sanasi yoki kilometrini yozing." },
      rep: "Takrorlanadi", no: "Takrorlanmaydi", mon: n => n % 12 ? `Har ${n} oyda` : n === 12 ? "Har yili" : `Har ${n / 12} yilda`, ekm: "Har necha km da", tell: "Muddati yaqinlashsa, menga xabar yuborilsin",
      info: "Xabar 7 kun (yoki 500 km) qolganda va muddati kelganda, ertalab keladi: Telegramda botdan, saytda bildirishnoma bo'lib.", kmInfo: "Kilometr bo'yicha eslatma ishlashi uchun yurgan yo'lingizni yangilab turing. Yoqilg'i daftariga yozsangiz, o'zi yangilanadi.",
      on: "🔔 Xabar yoqilgan", off: "🔕 Xabar o'chiq", odoT: "Hozir necha km yurgan?", upd: "Yangilash", doneT: "Bajarildi", doneD: "Keyingi muddat o'zi hisoblanadi.", next: "Keyingisi", noOdo: "Mashinaning yurgan yo'lini kiriting",
      prev: "O'tgan oy", km1: "1 km narxi", km1n: "1 km narxi chiqishi uchun kamida 2 marta yurgan yo'l bilan yozing.", hist: "Oylar bo'yicha", rem: "Eslatmalar", cost: "Xarajat", none: "Eslatma yo'q",
      soon: "Muddati yaqin", due: "Muddati keldi", left: n => n + " kun qoldi", leftKm: n => n + " km qoldi", late: n => n + " kun o'tdi", lateKm: n => n + " km o'tdi",
      bDone: "✅ Bajarildi", bOff: "🔕 Buni eslatma", bOpen: "Ochish", okDone: "Belgilandi", okOff: "Bu eslatma bo'yicha xabar kelmaydi", gone: "Bu eslatma o'chirilgan" },
    ru: { k: { oil: "Замена масла", gas: "Проверка газового баллона", ins: "Страховка", tech: "Техосмотр", tire: "Замена шин" }, other: "Другое",
      hint: { oil: "Дата или пробег следующей замены. Интервал примерный, возьмите его из книжки своей машины.", gas: "Дату следующей проверки возьмите из документа на баллон.", ins: "Укажите дату окончания полиса.", tech: "Дату следующего осмотра возьмите из документа.", tire: "Укажите дату или пробег." },
      rep: "Повтор", no: "Не повторять", mon: n => n % 12 ? `Каждые ${n} мес.` : n === 12 ? "Каждый год" : `Раз в ${n / 12} ${n === 60 ? "лет" : "года"}`, ekm: "Каждые, км", tell: "Прислать мне сообщение, когда подойдёт срок",
      info: "Сообщение придёт утром, когда останется 7 дней (или 500 км) и когда срок наступит: в Telegram от бота, на сайте уведомлением.", kmInfo: "Чтобы напоминания по пробегу работали, обновляйте пробег. Записи в журнале заправок обновляют его сами.",
      on: "🔔 Сообщение включено", off: "🔕 Сообщение выключено", odoT: "Какой сейчас пробег, км?", upd: "Обновить", doneT: "Готово", doneD: "Следующий срок посчитается сам.", next: "Следующий раз", noOdo: "Укажите пробег машины",
      prev: "Прошлый месяц", km1: "Цена 1 км", km1n: "Чтобы посчитать цену 1 км, нужны минимум 2 записи с пробегом.", hist: "По месяцам", rem: "Напоминания", cost: "Расходы", none: "Напоминаний нет",
      soon: "Срок скоро", due: "Срок наступил", left: n => "осталось дней: " + n, leftKm: n => `осталось ${n} км`, late: n => "прошло дней: " + n, lateKm: n => `прошло ${n} км`,
      bDone: "✅ Готово", bOff: "🔕 Не напоминать об этом", bOpen: "Открыть", okDone: "Отмечено", okOff: "Об этом больше не напомним", gone: "Это напоминание удалено" },
    en: { k: { oil: "Oil change", gas: "Gas cylinder inspection", ins: "Insurance", tech: "Vehicle inspection", tire: "Tyre change" }, other: "Other",
      hint: { oil: "Date or mileage of the next change. The interval is a rough guide, use the one in your car's manual.", gas: "Take the next inspection date from the cylinder's certificate.", ins: "Enter the date your policy ends.", tech: "Take the next inspection date from your document.", tire: "Enter a date or mileage." },
      rep: "Repeat", no: "Does not repeat", mon: n => n % 12 ? (n === 1 ? "Every month" : `Every ${n} months`) : n === 12 ? "Every year" : `Every ${n / 12} years`, ekm: "Every, km", tell: "Send me a message when it is nearly due",
      info: "Messages arrive in the morning, with 7 days (or 500 km) left and again when it is due: from the bot in Telegram, as a notification on the site.", kmInfo: "Keep your mileage up to date for mileage reminders to work. Fuel log entries update it for you.",
      on: "🔔 Message on", off: "🔕 Message off", odoT: "Current mileage, km?", upd: "Update", doneT: "Done", doneD: "The next due date is worked out for you.", next: "Next", noOdo: "Enter the car's mileage",
      prev: "Last month", km1: "Cost per km", km1n: "Cost per km needs at least 2 entries with mileage.", hist: "By month", rem: "Reminders", cost: "Costs", none: "No reminders",
      soon: "Due soon", due: "Due now", left: n => n === 1 ? "1 day left" : n + " days left", leftKm: n => n + " km left", late: n => n === 1 ? "1 day overdue" : n + " days overdue", lateKm: n => n + " km overdue",
      bDone: "✅ Done", bOff: "🔕 Stop this reminder", bOpen: "Open", okDone: "Marked as done", okOff: "No more messages about this", gone: "This reminder was deleted" },
    ky: { k: { oil: "Май алмаштыруу", gas: "Газ баллонун текшерүү", ins: "Камсыздандыруу", tech: "Техкароо", tire: "Шина алмаштыруу" }, other: "Башка",
      hint: { oil: "Кийинки алмаштыруу күнү же километри. Аралык болжолдуу, унааңыздын китепчесиндегисин жазыңыз.", gas: "Кийинки текшерүү күнүн баллондун документинен жазыңыз.", ins: "Полистин бүтүү күнүн жазыңыз.", tech: "Кийинки кароо күнүн документтен жазыңыз.", tire: "Күнүн же километрин жазыңыз." },
      rep: "Кайталоо", no: "Кайталанбайт", mon: n => n % 12 ? `Ар ${n} айда` : n === 12 ? "Ар жылы" : `Ар ${n / 12} жылда`, ekm: "Ар канча км де", tell: "Мөөнөтү жакындаганда мага кабар жөнөтүлсүн",
      info: "Кабар 7 күн (же 500 км) калганда жана мөөнөтү келгенде эртең менен келет: Telegram'да боттон, сайтта билдирүү болуп.", kmInfo: "Километр боюнча эскертме иштеши үчүн жүрүшүңүздү жаңыртып туруңуз. Күйүүчү май дептерине жазсаңыз, өзү жаңырат.",
      on: "🔔 Кабар күйүк", off: "🔕 Кабар өчүк", odoT: "Азыр канча км жүргөн?", upd: "Жаңыртуу", doneT: "Аткарылды", doneD: "Кийинки мөөнөт өзү эсептелет.", next: "Кийинкиси", noOdo: "Унаанын жүрүшүн жазыңыз",
      prev: "Өткөн ай", km1: "1 км баасы", km1n: "1 км баасы чыгышы үчүн жүрүшү менен кеминде 2 жолу жазыңыз.", hist: "Айлар боюнча", rem: "Эскертмелер", cost: "Чыгым", none: "Эскертме жок",
      soon: "Мөөнөтү жакын", due: "Мөөнөтү келди", left: n => n + " күн калды", leftKm: n => n + " км калды", late: n => n + " күн өттү", lateKm: n => n + " км өттү",
      bDone: "✅ Аткарылды", bOff: "🔕 Муну эскертпе", bOpen: "Ачуу", okDone: "Белгиленди", okOff: "Бул боюнча кабар келбейт", gone: "Бул эскертме өчүрүлгөн" },
    kk: { k: { oil: "Май ауыстыру", gas: "Газ баллонын тексеру", ins: "Сақтандыру", tech: "Техбайқау", tire: "Шина ауыстыру" }, other: "Басқа",
      hint: { oil: "Келесі ауыстыру күні немесе километрі. Аралық шамамен берілген, көлігіңіздің кітапшасындағысын жазыңыз.", gas: "Келесі тексеру күнін баллон құжатынан жазыңыз.", ins: "Полистің аяқталу күнін жазыңыз.", tech: "Келесі байқау күнін құжаттан жазыңыз.", tire: "Күнін немесе километрін жазыңыз." },
      rep: "Қайталау", no: "Қайталанбайды", mon: n => n % 12 ? `Әр ${n} айда` : n === 12 ? "Жыл сайын" : `Әр ${n / 12} жылда`, ekm: "Әр неше км-де", tell: "Мерзімі жақындағанда маған хабар жіберілсін",
      info: "Хабар 7 күн (немесе 500 км) қалғанда және мерзімі келгенде таңертең келеді: Telegram-да боттан, сайтта хабарландыру болып.", kmInfo: "Километр бойынша еске салу жұмыс істеуі үшін жүрген жолыңызды жаңартып тұрыңыз. Отын дәптеріне жазсаңыз, өзі жаңарады.",
      on: "🔔 Хабар қосулы", off: "🔕 Хабар өшірулі", odoT: "Қазір неше км жүрген?", upd: "Жаңарту", doneT: "Орындалды", doneD: "Келесі мерзім өзі есептеледі.", next: "Келесісі", noOdo: "Көліктің жүрген жолын жазыңыз",
      prev: "Өткен ай", km1: "1 км бағасы", km1n: "1 км бағасы шығуы үшін жүрген жолымен кемінде 2 рет жазыңыз.", hist: "Айлар бойынша", rem: "Еске салғыштар", cost: "Шығын", none: "Еске салғыш жоқ",
      soon: "Мерзімі жақын", due: "Мерзімі келді", left: n => n + " күн қалды", leftKm: n => n + " км қалды", late: n => n + " күн өтті", lateKm: n => n + " км өтті",
      bDone: "✅ Орындалды", bOff: "🔕 Мұны еске салма", bOpen: "Ашу", okDone: "Белгіленді", okOff: "Бұл туралы хабар келмейді", gone: "Бұл еске салғыш өшірілген" },
    tg: { k: { oil: "Иваз кардани равған", gas: "Санҷиши баллони газ", ins: "Суғурта", tech: "Муоинаи техникӣ", tire: "Иваз кардани шина" }, other: "Дигар",
      hint: { oil: "Сана ё километри ивази навбатӣ. Фосила тахминӣ аст, онро аз дафтарчаи мошинатон гиред.", gas: "Санаи санҷиши навбатиро аз ҳуҷҷати баллон нависед.", ins: "Санаи анҷоми полисро нависед.", tech: "Санаи муоинаи навбатиро аз ҳуҷҷат нависед.", tire: "Сана ё километрро нависед." },
      rep: "Такрор", no: "Такрор намешавад", mon: n => n % 12 ? `Ҳар ${n} моҳ` : n === 12 ? "Ҳар сол" : `Ҳар ${n / 12} сол`, ekm: "Ҳар чанд км", tell: "Ҳангоми наздик шудани мӯҳлат ба ман хабар фиристед",
      info: "Хабар пагоҳӣ меояд, вақте 7 рӯз (ё 500 км) мемонад ва вақте мӯҳлат мерасад: дар Telegram аз бот, дар сайт ҳамчун огоҳинома.", kmInfo: "Барои кор кардани ёдраскунӣ аз рӯи километр, масофаи тайшударо нав кунед. Навиштан дар дафтари сӯзишворӣ онро худаш нав мекунад.",
      on: "🔔 Хабар фаъол", off: "🔕 Хабар хомӯш", odoT: "Ҳоло чанд км гаштааст?", upd: "Нав кардан", doneT: "Иҷро шуд", doneD: "Мӯҳлати навбатӣ худаш ҳисоб мешавад.", next: "Навбатӣ", noOdo: "Масофаи тайкардаи мошинро нависед",
      prev: "Моҳи гузашта", km1: "Нархи 1 км", km1n: "Барои ҳисоби нархи 1 км ҳадди ақал 2 бор бо масофа нависед.", hist: "Аз рӯи моҳҳо", rem: "Ёдраскуниҳо", cost: "Хароҷот", none: "Ёдраскунӣ нест",
      soon: "Мӯҳлат наздик аст", due: "Мӯҳлат расид", left: n => n + " рӯз монд", leftKm: n => n + " км монд", late: n => n + " рӯз гузашт", lateKm: n => n + " км гузашт",
      bDone: "✅ Иҷро шуд", bOff: "🔕 Инро ёдрас накун", bOpen: "Кушодан", okDone: "Қайд шуд", okOff: "Дар ин бора хабар намеояд", gone: "Ин ёдраскунӣ нест карда шуд" } };
  const s = l => S[l] || S.uz, money = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  /** Oy qo'shadi. 31-yanvar + 1 oy = fevral oxiri. */
  function addMonths(d, n) {
    const [y, m, k] = d.split("-").map(Number), last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
    return new Date(Date.UTC(y, m - 1 + n, Math.min(k, last))).toISOString().slice(0, 10);
  }
  /** Eslatma holati. d: qolgan kun, k: qolgan km (manfiy: o'tib ketgan), st: "" | soon | due. */
  function due(r, odo, today) {
    const d = r.date ? Math.round((Date.parse(r.date) - Date.parse(today)) / DAY) : null, k = r.odo != null && odo != null ? r.odo - odo : null;
    const st = r.done ? "" : (d != null && d <= 0) || (k != null && k <= 0) ? "due" : (d != null && d <= SOON_D) || (k != null && k <= SOON_KM) ? "soon" : "";
    return { d, k, st };
  }
  /** Bajarilgandan keyingi muddat. Takrorlanmasa, bajarilgan deb belgilanadi. */
  function next(r, odo, today) {
    if (!r.em && !r.ekm) return { ...r, done: true };
    const n = { ...r, done: false };
    // Hujjat muddati (sug'urta, ko'rik, ballon) eski sanadan davom etadi, moy va shina bajarilgan kundan hisoblanadi
    if (r.em) { const old = ["ins", "gas", "tech"].includes(r.kind) && r.date ? addMonths(r.date, r.em) : ""; n.date = old > today ? old : addMonths(today, r.em); } else n.date = null;
    if (r.ekm) n.odo = (odo ?? r.odo ?? 0) + r.ekm; else n.odo = null;
    return n;
  }
  /** Qancha qolgani. Muddati kelgan bo'lsa, faqat o'tib ketgan qismi aytiladi. */
  const left = (x, l) => [x.d == null ? "" : x.d < 0 ? s(l).late(-x.d) : x.d && x.st !== "due" ? s(l).left(x.d) : "", x.k == null ? "" : x.k < 0 ? s(l).lateKm(money(-x.k)) : x.k && x.st !== "due" ? s(l).leftKm(money(x.k)) : ""].filter(Boolean).join(" · ");
  /** Bitta mashinaning 1 km narxi: birinchi quyishdan keyingi hamma xarajat (metan va benzin birga) / shu orada yurilgan yo'l. */
  function perKm(logs) {
    const a = [...logs].sort((p, q) => p.data.date.localeCompare(q.data.date) || (p.data.odo ?? 0) - (q.data.odo ?? 0) || p.at - q.at);
    const i = a.findIndex(x => x.data.odo), j = a.findLastIndex(x => x.data.odo);
    if (i < 0 || j <= i) return null;
    const d = a[j].data.odo - a[i].data.odo;
    return d > 0 ? a.slice(i + 1, j + 1).reduce((n, x) => n + x.data.sum, 0) / d : null;
  }
  /** Oxirgi 6 oy xarajati, yangisi birinchi. */
  const months = (logs, today) => Array.from({ length: 6 }, (_, i) => { const m = addMonths(today.slice(0, 7) + "-01", -i).slice(0, 7); return { m, sum: logs.reduce((n, x) => n + (x.data.date.startsWith(m) ? x.data.sum : 0), 0) }; });
  g.BKGar = { KIND, MONTHS, SOON_D, SOON_KM, s, money, addMonths, due, next, left, perKm, months,
    icon: r => KIND[r.kind]?.i || "🔔", note: (d, l) => `${s(l)[d.st === "due" ? "due" : "soon"]}: ${d.name || ""}` };
})(globalThis);
