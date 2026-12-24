{
// ---- Tarjimalar / Переводы / Translations ----
const TR={
uz:{day:"Kunduzgi rejim",night:"Tungi rejim",so:["Eng yaqin", "Eng arzon"],fl:{"go": "Hozir bor", "nq": "Navbatsiz", "pr": "Narxi bor", "ok": "Ishonchli narx"},flT:"Saralash",fE:"Bunday shoxobcha topilmadi.",fX:"Filtrni tozalash",bst:"Eng arzon",bsF:"Eng arzon narxlar",ava:"Profil",mapL:"Xarita",langL:"Til",previewNote:"Bu Claude ichidagi ko'rinish: tashqi xarita va OpenStreetMap ma'lumoti bu yerda yuklanmaydi. Haqiqiy xarita va shoxobchalar Vercel saytida va @bakdosh_bot ichida ochiladi.",loading:"Shoxobchalar yuklanmoqda…",loadFail:"Shoxobchalarni yuklab bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",retry:"Qayta urinish",station:"Yoqilg'i shoxobchasi",unknownFuel:"yoqilg'i turi hali yozilmagan",evMore:n=>"Bu joyda yana "+n+" ta elektr zaryadlash joyi bor. Ularni \"Elektr\" bo'limida ko'rasiz.",region:"Hudud",tashkent:"Toshkent tumanlari",cities:"Shaharlar",inView:n=>"Xaritada "+n+" ta shoxobcha",more:"Ko'proq ko'rish uchun xaritani yaqinlashtiring",source:"Shoxobchalar joyi: © OpenStreetMap ishtirokchilari (ODbL). Bor-yo'qligi va narxni haydovchilar yozadi.",mapOff:"Xarita rasmi yuklanmadi, shoxobchalar ro'yxatda.",tagline:"Haydovchilarning yo'ldoshi",intro:"Shoxobchani bosing: yoqilg'i bormi va narxi qancha, bir tugma bilan yozing.",
sec:{fuel:"Yoqilg'i",road:"Yo'l holati",wash:"Avtoyuvish",service:"Ustaxona"},soon:"tez orada",soonT:"bo'limi tez orada qo'shiladi",
fuel:{metan:["Metan","m³"],propan:["Propan","litr"],ev:["Elektr","kVt·soat"],ai80:["AI-80","litr"],ai92:["AI-92","litr"],ai95:["AI-95","litr"],diesel:["Dizel","litr"]},
near:"Joylashuv",district:"Tumanni tanlang",pts:"Ballar",count:n=>n+" ta shoxobcha",
vow:["Diqqat!","To'g'ri xabaringiz savob: ortingizdagi haydovchi bekorga yurmaydi.","Yolg'on xabar odamlarni ovora qiladi va qarg'ishiga sabab bo'ladi.","Iltimos, faqat haqiqiy ma'lumotni kiriting.","Ha, ma'lumotim to'g'ri","Bekor qilish"],st:{go:"Bor",wait:"Bor, navbat katta",no:"Yo'q",old:"Eski xabar",none:"Noma'lum"},was:{go:"Bor edi",no:"Yo'q edi"},dayN:n=>`48 soatda ${n} ta shoxobchadan xabar`,avgP:n=>`Atrofdagi ${n} ta shoxobchaning o'rtacha narxi`,avgU:n=>`O'zbekistondagi ${n} ta shoxobchaning o'rtacha narxi`,avgN:"haydovchilar yozgan narxlardan, oxirgi 14 kun",legRec:"Och rang: 2–12 soat oldin tasdiqlangan",legUnv:"Tasdiqlanmagan yoki eskiroq xabar",legNone:"48 soatda xabar yo'q",netP:n=>`${n} tarmog'ining Toshkentdagi narxi`,netN:"shu shoxobchada farq qilishi mumkin",loc92:"mahalliy",imp92:"import",onlyN:"Shoxobcha yonida (300 m ichida) yozsangiz darhol ishonchli bo'ladi. Uzoqdan yozilgani sariq turadi",farS:"Uzoqdan yozilgan, tasdiqlanmagan",badP:(f,a,b)=>`${f} narxi ${a}–${b} so'm oralig'ida bo'lishi kerak. Tekshirib, qayta yozing`,nrQ:(n,f)=>`${n} yonidasiz. ${f} bormi?`,nrA:["Bor","Bor, navbat katta","Yo'q"],
ago:["hozirgina",m=>m+" daqiqa oldin",h=>h+" soat oldin",d=>d+" kun oldin"],q:["navbat yo'q","navbat o'rtacha","navbat katta"],
nobody:"Hali hech kim yozmagan",cur:"so'm",per:"/",avail:"Hozir bormi?",tapRep:"Bir tugmani bosing",
r0:"Bor",r0s:"navbat yo'q",r1:"Bor",r1s:"navbat o'rtacha",r2:"Bor",r2s:"navbat katta",r3:"Yo'q",r3s:"tugagan",
price:"Narx",noPrice:"Narx hali yozilmagan",newPrice:"Yangi narx",save:"Saqlash",
priceBad:"Narxni so'mda yozing, masalan 5900",priceThanks:"Rahmat! Narx yangilandi, +5 ball",
route:"Yo'l",alertOn:"Kuzatilmoqda ✓",alertOff:"Kelsa xabar ber",appeared:"paydo bo'ldi",
recent:"Oxirgi xabarlar",none:"Hozircha xabar yo'q.",right:"To'g'ri",wrong:"Noto'g'ri",you:"siz",rated:"baholadingiz",onS:"📍 Joyida yozilgan",cfm:"✓ Tasdiqlangan",admS:"✓ Bakdosh jamoasi yozgan",tAd:"Saqlandi. Admin yozuvi darhol ishonchli",sure:"Ishonchli",unv:"Tasdiqlanmagan",nxt:"Yangi narx yozilgan",vq:"Shu to'g'rimi?",tOn:"Rahmat! Joyida yozildi, darhol ishonchli",tOff:"Saqlandi. Uzoqdan yozilgani uchun sariq turadi, joyidagi haydovchi tasdiqlasa yashil yoki qizil bo'ladi",chk:"Joylashuv tekshirilmoqda…",rule:"Holatni istalgan joydan yozish mumkin: shoxobcha yonida (300 m ichida) yozilgani darhol ishonchli, uzoqdan yozilgani esa joyidagi haydovchi tasdiqlaguncha sariq turadi. Narx va tasdiq faqat shoxobcha yonidan qabul qilinadi. 2 kishi noto'g'ri desa, olib tashlanadi.",
limit:"Bitta shoxobchaga 10 daqiqada bir marta yozish mumkin",far:"Shoxobchadan uzoqdasiz, xabaringiz kamroq hisoblanadi",thanks:"Rahmat! +10 ball",thanks2:"Rahmat! +2 ball",
noLoc:"Joylashuvni olib bo'lmadi, tumanni tanlang",you2:"Siz",close:"Yopish",districtOf:d=>d+" tumani",
note:"Xabar +10, narx +5, tekshirish +2 ball. \"Kelsa xabar ber\" hozircha ilova ochiq turganda ishlaydi.",
modeLocal:"Xabarlar faqat shu telefonda saqlanadi.",modeDb:"Xabarlar umumiy bazada: bir necha soniyada hammaga ko'rinadi.",
loadErr:"Ma'lumotni yuklab bo'lmadi",saveErr:"Saqlanmadi. Yozish huquqi kerak bo'lishi mumkin.",dbErr:"Umumiy bazaga ulanib bo'lmadi, xabarlar shu telefonda saqlanadi",
sample:"Bakdosh sinov versiyasi. Shoxobchalar ro'yxati namuna: nomlar, joylar va narxlar haqiqiy emas.",
needTg:"Yozish uchun kiring yoki ro'yxatdan o'ting",noDb:"Umumiy baza hali ulanmagan: xabarlar faqat shu telefonda saqlanadi.",alertSet:"Paydo bo'lsa, sizga xabar beramiz",noteDb:"Xabar +10, narx +5, tekshirish +2 ball. \"Kelsa xabar ber\" yoqilsa, paydo bo'lganda xabar olasiz.",
h1a:"Yaqin atrofdagi AVTOYOQILG'I",h1b:"SHOXOBCHALARINI TOPING",h1c:"Eng yaqin, eng qulay va ishonchli AYQSHlar — Bakdosh'da",regL:"Hudud:",regP:"Viloyatni tanlang",allD:"Hamma tumanlar",radL:"Masofa:",radAll:"Cheklanmagan",radN:n=>n+" km gacha",findP:"Shahar, tuman yoki shoxobcha nomi…",listT:"Yaqin atrofdagi AYQSHlar",found:n=>n+" ta topildi",noP:"Narx yo'q",top:["Bosh sahifa", "Yoqilg'i", "Statistika", "Sevimlilar", "Yordam"],allF:"Barcha yoqilg'ilar",cs:["CNG", "LPG", "Zaryadlash", "Benzin", "Benzin", "Benzin", "Dizel"],all:"Hammasi",allSub:"barcha shoxobcha",short:"AYoQSh",petrol:"Benzin / turi noma'lum",more2:n=>"Yana "+n+" ta shoxobchada yoqilg'i turi hali yozilmagan. Ularni \"Hammasi\"da ko'rasiz.",nothing:"Bu joyda bunday shoxobcha topilmadi. Xaritani suring yoki kichraytiring.",kinds:["Metan shoxobchasi","Propan shoxobchasi","Benzin shoxobchasi","Metan va benzin","Elektr zaryadlash joyi"],evS:{go:"Ishlayapti",wait:"Ishlayapti, hozir band",no:"Ishlamayapti"},evU:["bo'sh joy bor","hozir band"],evN:"Bo'shasa xabar ber",evA:"Zaryadlasa bo'ladimi?",evR:["Ishlayapti","Ishlamayapti","buzuq yoki toksiz"],addP:"Joy qo'shish",addQ:"Bu yerda siz biladigan shoxobcha yo'qmi?",evQ:"Zaryadlash joylari ro'yxati hali to'liq emas. Bilganingizni qo'shing.",pkT:"Xaritani suring, belgi aniq joyda tursin",pkY:"Shu joy",pkN:"Bekor qilish",priceBadK:"Narxni somda yozing, masalan 87.90",badK:(f,a,b)=>`${f} narxi ${a}–${b} som oralig'ida bo'lishi kerak. Tekshirib, qayta yozing`,kgL:"Qirg'iziston",ccG:"Davlat",ccKg:"🇰🇬 Qirg'iziston shoxobchalari",ccUz:"🇺🇿 O'zbekiston shoxobchalari",kgNone:"Qirg'iziston shoxobchalari hali qo'shilmagan"},
ru:{day:"Дневной режим",night:"Ночной режим",so:["Ближайшие", "Дешевле"],fl:{"go": "Есть сейчас", "nq": "Без очереди", "pr": "С ценой", "ok": "Цена проверена"},flT:"Фильтр",fE:"Таких заправок не нашлось.",fX:"Сбросить фильтр",bst:"Дешевле всего",bsF:"Самые низкие цены",ava:"Профиль",mapL:"Карта",langL:"Язык",previewNote:"Это предпросмотр внутри Claude: внешняя карта и данные OpenStreetMap здесь не загружаются. Настоящая карта и заправки открываются на сайте Vercel и в @bakdosh_bot.",loading:"Загружаем заправки…",loadFail:"Не удалось загрузить заправки. Проверьте интернет и попробуйте снова.",retry:"Повторить",station:"Заправка",unknownFuel:"вид топлива ещё не указан",evMore:n=>"Здесь ещё "+n+" зарядок для электромобилей. Они во вкладке «Электро».",region:"Регион",tashkent:"Районы Ташкента",cities:"Города",inView:n=>"На карте: "+n,more:"Приблизьте карту, чтобы увидеть больше",source:"Расположение заправок: © участники OpenStreetMap (ODbL). Наличие и цены отмечают водители.",mapOff:"Карта не загрузилась, заправки в списке.",tagline:"Попутчик водителя",intro:"Нажмите на заправку: отметьте одной кнопкой, есть ли топливо и сколько стоит.",
sec:{fuel:"Топливо",road:"Дороги",wash:"Автомойки",service:"Автосервис"},soon:"скоро",soonT:"— раздел скоро появится",
fuel:{metan:["Метан","м³"],propan:["Пропан","л"],ev:["Электро","кВт·ч"],ai80:["АИ-80","л"],ai92:["АИ-92","л"],ai95:["АИ-95","л"],diesel:["Дизель","л"]},
near:"Где я",district:"Выберите район",pts:"Баллы",count:n=>n+" заправок",
vow:["Внимание!","Правдивая отметка — доброе дело: следующий водитель не приедет зря.","Ложная отметка подводит людей, и вас помянут недобрым словом.","Пожалуйста, указывайте только правду.","Да, всё верно","Отмена"],st:{go:"Есть",wait:"Есть, большая очередь",no:"Нет",old:"Устарело",none:"Неизвестно"},was:{go:"Было",no:"Не было"},dayN:n=>`за 48 часов отметки с ${n} заправок`,avgP:n=>`Средняя цена рядом (заправок: ${n})`,avgU:n=>`Средняя цена по Узбекистану (заправок: ${n})`,avgN:"по отметкам водителей за 14 дней",legUnv:"Не подтверждено или не свежее",legRec:"Светлый цвет: подтверждено 2–12 ч назад",legNone:"За 48 часов нет отметок",netP:n=>`Цена сети ${n} в Ташкенте`,netN:"на этой заправке может отличаться",loc92:"местный",imp92:"импорт",onlyN:"Отметка рядом с заправкой (до 300 м) сразу надёжна. Отметка издалека остаётся жёлтой",farS:"Отмечено издалека, не подтверждено",badP:(f,a,b)=>`Цена (${f}) должна быть от ${a} до ${b} сум. Проверьте и напишите ещё раз`,nrQ:(n,f)=>`Вы рядом: ${n}. ${f} есть?`,nrA:["Есть","Есть, большая очередь","Нет"],
ago:["только что",m=>m+" мин назад",h=>h+" ч назад",d=>d+" дн назад"],q:["без очереди","средняя очередь","большая очередь"],
nobody:"Пока никто не отметил",cur:"сум",per:"/",avail:"Есть сейчас?",tapRep:"Нажмите одну кнопку",
r0:"Есть",r0s:"без очереди",r1:"Есть",r1s:"средняя очередь",r2:"Есть",r2s:"большая очередь",r3:"Нет",r3s:"закончилось",
price:"Цена",noPrice:"Цену ещё не указали",newPrice:"Новая цена",save:"Сохранить",
priceBad:"Укажите цену в сумах, например 5900",priceThanks:"Спасибо! Цена обновлена, +5 баллов",
route:"Маршрут",alertOn:"Отслеживаю ✓",alertOff:"Сообщить, когда появится",appeared:"появилось",
recent:"Последние отметки",none:"Пока отметок нет.",right:"Верно",wrong:"Неверно",you:"вы",rated:"вы оценили",onS:"📍 Записано на месте",cfm:"✓ Подтверждено",admS:"✓ Указано командой Bakdosh",tAd:"Сохранено. Запись админа сразу надёжна",sure:"Надёжно",unv:"Не подтверждено",nxt:"Указана новая цена",vq:"Это верно?",tOn:"Спасибо! Записано на месте, сразу надёжно",tOff:"Сохранено. Отметка издалека остаётся жёлтой, пока её не подтвердит водитель на месте",chk:"Проверяем местоположение…",rule:"Наличие можно отметить откуда угодно: рядом с заправкой (до 300 м) отметка сразу надёжна, издалека остаётся жёлтой, пока её не подтвердит водитель на месте. Цену и подтверждения принимаем только рядом с заправкой. Если 2 человека скажут «Неверно», она исчезнет.",
limit:"Отмечать одну заправку можно раз в 10 минут",far:"Вы далеко от заправки, отметка учитывается слабее",thanks:"Спасибо! +10 баллов",thanks2:"Спасибо! +2 балла",
noLoc:"Не удалось определить место, выберите район",you2:"Вы",close:"Закрыть",districtOf:d=>d+" район",
note:"Отметка +10, цена +5, проверка +2 балла. «Сообщить» пока работает, пока приложение открыто.",
modeLocal:"Отметки сохраняются только на этом телефоне.",modeDb:"Отметки в общей базе: видны всем через несколько секунд.",
loadErr:"Не удалось загрузить данные",saveErr:"Не сохранилось. Возможно, нужны права на запись.",dbErr:"Нет связи с общей базой, отметки сохраняются на этом телефоне",
sample:"Тестовая версия Bakdosh. Список заправок — образец: названия, места и цены не настоящие.",
needTg:"Чтобы отмечать, войдите или зарегистрируйтесь",noDb:"Общая база ещё не подключена: отметки только на этом телефоне.",alertSet:"Сообщим, когда появится",noteDb:"Отметка +10, цена +5, проверка +2 балла. Если включить «Сообщить», вы получите уведомление.",
h1a:"Найдите ближайшую",h1b:"АВТОЗАПРАВКУ",h1c:"Самые близкие, удобные и надёжные АЗС — в Bakdosh",regL:"Регион:",regP:"Выберите область",allD:"Все районы",radL:"Расстояние:",radAll:"Любое",radN:n=>"до "+n+" км",findP:"Город, район или название заправки…",listT:"Ближайшие АЗС",found:n=>"Найдено: "+n,noP:"Нет цены",top:["Главная", "Топливо", "Статистика", "Избранное", "Помощь"],allF:"Всё топливо",cs:["CNG", "LPG", "Зарядка", "Бензин", "Бензин", "Бензин", "ДТ"],all:"Все",allSub:"все заправки",short:"АЗС",petrol:"Бензин / вид не указан",more2:n=>"Ещё "+n+" заправок без указанного вида топлива. Они видны во вкладке «Все».",nothing:"Здесь таких заправок не найдено. Подвиньте или отдалите карту.",kinds:["АГНКС (метан)","АГЗС (пропан)","АЗС (бензин)","АЗС + метан","Зарядка для электромобилей"],evS:{go:"Работает",wait:"Работает, сейчас занято",no:"Не работает"},evU:["есть свободное место","сейчас занято"],evN:"Сообщить, когда освободится",evA:"Можно зарядиться?",evR:["Работает","Не работает","сломана или нет тока"],addP:"Добавить место",addQ:"Не нашли заправку, которую знаете?",evQ:"Список зарядок пока неполный. Добавьте те, что знаете.",pkT:"Двигайте карту, чтобы метка встала точно",pkY:"Это место",pkN:"Отмена",priceBadK:"Укажите цену в сомах, например 87.90",badK:(f,a,b)=>`Цена (${f}) должна быть от ${a} до ${b} сом. Проверьте и напишите ещё раз`,kgL:"Кыргызстан",ccG:"Страна",ccKg:"🇰🇬 АЗС Кыргызстана",ccUz:"🇺🇿 АЗС Узбекистана",kgNone:"АЗС Кыргызстана ещё не добавлены"},
en:{day:"Day mode",night:"Night mode",so:["Nearest", "Cheapest"],fl:{"go": "Available now", "nq": "No queue", "pr": "With price", "ok": "Verified price"},flT:"Filter",fE:"No such stations found.",fX:"Clear filter",bst:"Cheapest",bsF:"Lowest prices",ava:"Profile",mapL:"Map",langL:"Language",previewNote:"This is a preview inside Claude: outside map tiles and OpenStreetMap data don't load here. The real map and stations open on the Vercel site and in @bakdosh_bot.",loading:"Loading stations…",loadFail:"Couldn't load stations. Check your connection and try again.",retry:"Retry",station:"Fuel station",unknownFuel:"fuel types not reported yet",evMore:n=>n+" EV chargers here are under \"Electric\".",region:"Region",tashkent:"Tashkent districts",cities:"Cities",inView:n=>n+" stations on the map",more:"Zoom in to see more",source:"Station locations: © OpenStreetMap contributors (ODbL). Availability and prices come from drivers.",mapOff:"Map tiles didn't load, stations are in the list.",tagline:"The driver's companion",intro:"Tap a station: report with one button whether it has fuel and what it costs.",
sec:{fuel:"Fuel",road:"Roads",wash:"Car wash",service:"Repair"},soon:"soon",soonT:"section is coming soon",
fuel:{metan:["Methane","m³"],propan:["Propane","L"],ev:["Electric","kWh"],ai80:["AI-80","L"],ai92:["AI-92","L"],ai95:["AI-95","L"],diesel:["Diesel","L"]},
near:"My location",district:"Choose a district",pts:"Points",count:n=>n+" stations",
vow:["Attention!","A true report is a good deed: the next driver won't make a wasted trip.","A false report lets people down and earns their ill will.","Please enter only true information.","Yes, it's true","Cancel"],st:{go:"Available",wait:"Available, long queue",no:"None",old:"Outdated",none:"Unknown"},was:{go:"Was available",no:"Was out"},dayN:n=>`reports from ${n} stations in 48 h`,avgP:n=>`Average price nearby (${n} stations)`,avgU:n=>`Average price in Uzbekistan (${n} stations)`,avgN:"from driver reports, last 14 days",legUnv:"Unconfirmed or older report",legRec:"Light color: confirmed 2–12 h ago",legNone:"No reports in 48 h",netP:n=>`${n} network price in Tashkent`,netN:"may differ at this station",loc92:"local",imp92:"imported",onlyN:"Reports made at the station (within 300 m) are trusted right away. Remote ones stay yellow",farS:"Reported remotely, unconfirmed",badP:(f,a,b)=>`${f} price should be between ${a} and ${b} UZS. Check it and try again`,nrQ:(n,f)=>`You are near ${n}. Is there ${f}?`,nrA:["Yes","Yes, long queue","No"],
ago:["just now",m=>m+" min ago",h=>h+" h ago",d=>d+" d ago"],q:["no queue","some queue","long queue"],
nobody:"No reports yet",cur:"UZS",per:"/",avail:"Available now?",tapRep:"Tap one button",
r0:"Yes",r0s:"no queue",r1:"Yes",r1s:"some queue",r2:"Yes",r2s:"long queue",r3:"No",r3s:"sold out",
price:"Price",noPrice:"No price yet",newPrice:"New price",save:"Save",
priceBad:"Enter the price in UZS, e.g. 5900",priceThanks:"Thanks! Price updated, +5 points",
route:"Directions",alertOn:"Watching ✓",alertOff:"Tell me when it's back",appeared:"is available",
recent:"Latest reports",none:"No reports yet.",right:"Correct",wrong:"Wrong",you:"you",rated:"rated",onS:"📍 Reported on site",cfm:"✓ Confirmed",admS:"✓ Added by the Bakdosh team",tAd:"Saved. Admin entries are trusted right away",sure:"Trusted",unv:"Unconfirmed",nxt:"A new price was reported",vq:"Is this right?",tOn:"Thanks! Reported on site, trusted right away",tOff:"Saved. Remote reports stay yellow until a driver on site confirms them",chk:"Checking your location…",rule:"You can report status from anywhere: at the station (within 300 m) it is trusted right away, from afar it stays yellow until a driver on site confirms it. Prices and confirmations are only accepted at the station. If 2 people say it is wrong, it is removed.",
limit:"You can report a station once every 10 minutes",far:"You're far from the station, your report counts less",thanks:"Thanks! +10 points",thanks2:"Thanks! +2 points",
noLoc:"Couldn't get your location, choose a district",you2:"You",close:"Close",districtOf:d=>d+" district",
note:"Report +10, price +5, check +2 points. \"Tell me\" works only while the app is open for now.",
modeLocal:"Reports are saved on this phone only.",modeDb:"Reports are shared: everyone sees them within seconds.",
loadErr:"Couldn't load data",saveErr:"Not saved. You may need write access.",dbErr:"Couldn't reach the shared database, reports stay on this phone",
sample:"Bakdosh test version. Stations are samples: names, places and prices are not real.",
needTg:"Log in or sign up to report",noDb:"Shared database isn't connected yet: reports stay on this phone.",alertSet:"We'll tell you when it's back",noteDb:"Report +10, price +5, check +2 points. Turn on \"Tell me\" to get a notification.",
h1a:"Find the nearest",h1b:"FUEL STATION",h1c:"The closest, handiest and most reliable stations, in Bakdosh",regL:"Region:",regP:"Choose a region",allD:"All districts",radL:"Distance:",radAll:"Any",radN:n=>"within "+n+" km",findP:"City, district or station name…",listT:"Stations near you",found:n=>n+" found",noP:"No price",top:["Home", "Fuel", "Statistics", "Favourites", "Help"],allF:"All fuels",cs:["CNG", "LPG", "Charging", "Petrol", "Petrol", "Petrol", "Diesel"],all:"All",allSub:"every station",short:"Station",petrol:"Petrol / type unknown",more2:n=>n+" more stations have no fuel type yet. See them under \"All\".",nothing:"No such stations here. Move the map or zoom out.",kinds:["CNG station","LPG station","Petrol station","CNG + petrol","EV charger"],evS:{go:"Working",wait:"Working, busy now",no:"Not working"},evU:["free now","busy now"],evN:"Tell me when it's free",evA:"Can you charge here?",evR:["Working","Not working","broken or no power"],addP:"Add a place",addQ:"Missing a station you know?",evQ:"The charger list is not complete yet. Add the ones you know.",pkT:"Move the map until the marker is on the exact spot",pkY:"This spot",pkN:"Cancel",priceBadK:"Enter the price in KGS, e.g. 87.90",badK:(f,a,b)=>`${f} price should be between ${a} and ${b} KGS. Check it and try again`,kgL:"Kyrgyzstan",ccG:"Country",ccKg:"🇰🇬 Kyrgyzstan stations",ccUz:"🇺🇿 Uzbekistan stations",kgNone:"Kyrgyzstan stations have not been added yet"}};
// Qirg'iz, qozoq va tojik tillari lang/*.js fayllarida. Tarjima qilinmagan matn ruschadan olinadi.
for(const l of ["ky","kk","tg"])TR[l]={...TR.ru,...(window.BKX&&BKX[l]&&BKX[l].idx)};
// Til menyusi: tartibi va bayroqlari
const LANGS=[["uz","O'zbekcha"],["ru","Русский"],["en","English"],["ky","Кыргызча"],["kk","Қазақша"],["tg","Тоҷикӣ"]];
// Bayroqlar SVG: Windows'da emoji bayroq chiqmaydi
const FLAG={uz:'<rect width="22" height="16" fill="#fff"/><rect width="22" height="5.100" fill="#0099b5"/><rect y="10.900" width="22" height="5.100" fill="#1eb53a"/><rect y="5.100" width="22" height=".600" fill="#ce1126"/><rect y="10.300" width="22" height=".600" fill="#ce1126"/><circle cx="4.300" cy="2.550" r="1.750" fill="#fff"/><circle cx="4.950" cy="2.550" r="1.500" fill="#0099b5"/>',
ru:'<rect width="22" height="16" fill="#fff"/><rect y="5.330" width="22" height="5.340" fill="#0039a6"/><rect y="10.670" width="22" height="5.330" fill="#d52b1e"/>',
en:'<rect width="22" height="16" fill="#012169"/><path d="M0 0l22 16M22 0L0 16" stroke="#fff" stroke-width="3.200"/><path d="M0 0l22 16M22 0L0 16" stroke="#c8102e" stroke-width="1.100"/><path d="M11 0v16M0 8h22" stroke="#fff" stroke-width="5"/><path d="M11 0v16M0 8h22" stroke="#c8102e" stroke-width="2.800"/>',
ky:'<rect width="22" height="16" fill="#e8112d"/><circle cx="11" cy="8" r="4.600" fill="none" stroke="#ffef00" stroke-width="1.600" stroke-dasharray=".900 .700"/><circle cx="11" cy="8" r="3.200" fill="#ffef00"/><circle cx="11" cy="8" r="2.100" fill="#e8112d"/><path d="M9 6.700q2 1.300 4 0M9 9.300q2-1.300 4 0M10.300 6v4M11.700 6v4" stroke="#ffef00" stroke-width=".500" fill="none"/>',
kk:'<rect width="22" height="16" fill="#00afca"/><circle cx="12" cy="6.600" r="3.300" fill="none" stroke="#fec50c" stroke-width="1.100" stroke-dasharray=".600 .500"/><circle cx="12" cy="6.600" r="2.200" fill="#fec50c"/><path d="M7.600 10.600q4.400 2.400 8.800 0q-4.400 1.200-8.800 0z" fill="#fec50c"/><path d="M2.300 1.500v13" stroke="#fec50c" stroke-width="1" stroke-dasharray="1.200 .600"/>',
tg:'<rect width="22" height="16" fill="#fff"/><rect width="22" height="4.570" fill="#cc0000"/><rect y="11.430" width="22" height="4.570" fill="#006600"/><path d="M9.300 9.300q1.700-1.600 3.400 0l-.300-1.100h-2.800z" fill="#f8c300"/><g fill="#f8c300"><circle cx="8.300" cy="7.200" r=".350"/><circle cx="9.200" cy="6.200" r=".350"/><circle cx="10.400" cy="5.600" r=".350"/><circle cx="11.600" cy="5.600" r=".350"/><circle cx="12.800" cy="6.200" r=".350"/><circle cx="13.700" cy="7.200" r=".350"/></g>'};
const flag=l=>`<svg class="flag" viewBox="0 0 22 16" aria-hidden="true">${FLAG[l]||""}</svg>`;
const CYRL=l=>l==="ru"||l==="ky"||l==="kk"||l==="tg";
// Bo'limlar: hozir faqat "fuel" ishlaydi. Yangi bo'lim qo'shish uchun shu ro'yxatga va TR ga yozing.
const SECTIONS=[["fuel",true],["road",false],["wash",false],["service",false]];
const FUELS=["metan","propan","ev","ai80","ai92","ai95","diesel"];
const CENTER=[41.311,69.279];
// Viloyat va tumanlar: regions.js. Ruschada ruscha nomi, boshqa tillarda o'zbekcha lotin yozuvi; viloyat nomi i18n.js da bo'lsa, o'sha
const rgN=r=>CYRL(st.lang)?r[1]:st.lang==="en"?BKI.place(r[0].replace(/ shahri$/,""),"en").replace(/ viloyati$/," Region").replace(/ shahri$/," city").replace(/ tumani$/," district"):r[0];
function tumans(keep){const g=BKG[$("#dist").value],v=keep?$("#tum").value:"";$("#tml").hidden=!g;$("#tum").innerHTML=g?`<option value="">${T_().allD}</option>`+g[2].map((d,i)=>`<option value="${i}">${esc(rgN(d))}</option>`).join(""):"";$("#tum").value=v}
// Viloyat tanlansa, hamma tumani ko'rinadigan qilib ochiladi; tuman tanlansa, markaziga yaqinlashadi
function area(){const g=BKG[$("#dist").value],d=g&&g[2][$("#tum").value===""?-1:$("#tum").value];st.area=!!g;if(!g)return render();
if(d)return goTo(d[2],d[3],$("#dist").value==="0"?14:12);
const a=g[2].map(x=>x[2]),o=g[2].map(x=>x[3]),b=[[Math.min(...a),Math.min(...o)],[Math.max(...a),Math.max(...o)]];if(map)map.fitBounds(b,{padding:[24,24],maxZoom:12});else goTo((b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2)}
// Qidiruvda shahar/tuman nomi: lotin, kirill va ruscha yozuv, tutuq belgisiz ham topiladi
const CYR={а:"a",б:"b",в:"v",г:"g",ғ:"g",д:"d",е:"e",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",қ:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ў:"o",ф:"f",х:"x",ҳ:"x",ц:"s",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya"};
const KIN=/ shahri$| shahar$| tumani$| viloyati$| \(город\)$|^город | район$| область$| city$| district$| region$/g;
const nrm=x=>[...x.toLowerCase().trim().replace(KIN,"")].map(c=>CYR[c]??c).join("").replace(/[^a-z]/g,"").replace(/kh/g,"x").replace(/h/g,"x").replace(/q/g,"k").replace(/u/g,"o");
let PL=null;
function place(q){const n=nrm(q);if(n.length<4)return null;const w=q.toLowerCase();
if(!PL){const row=(d,g,i,k)=>({g,i,k,n:[nrm(d[0]),nrm(d[1])],la:d[2],lo:d[3]});PL=[row(BKG[0],0,"","c")];
for(const[g,x]of BKG.entries())for(const[i,d]of x[2].entries())PL.push(row(d,g,i,/shahri$/.test(d[0])?"c":"t"));
for(const[g,x]of BKG.entries())if(g)PL.push(row(x,g,"","r"))}
const want=/vilo|вило|област|region/.test(w)?"r":/tuman|туман|район|district/.test(w)?"t":"",by=(f,a)=>a.find(p=>p.n.some(f)),L=want?[...PL.filter(p=>p.k===want),...PL]:PL;
const a=by(z=>z===n,L);if(a)return{...a,full:true};return n.length>4&&by(z=>z.startsWith(n),L)||null}
function findPlace(){const q=st.find.trim(),p=place(q),Q=q.toLowerCase();
// To'liq yozilmagan nom shoxobcha nomiga ham mos kelsa, shoxobcha ustun
if(!p||!p.full&&S.some(s=>(sname(s)+" "+s.n+" "+s.b+" "+s.a).toLowerCase().includes(Q))){st.plc=null;return render()}
const k=p.g+"|"+p.i;if(st.plc===k)return render();st.plc=k;$("#dist").value=p.g;tumans();$("#tum").value=p.i;area();render()}
const noFind=()=>{st.plc=null;st.find="";$("#find").value=""};
let S=[];const SI=new Map();
const LS={get(k,v){try{const x=JSON.parse(localStorage.getItem(k));return x==null?v:x}catch(e){return v}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const pickLang=c=>{c=String(c||"").slice(0,2).toLowerCase();return ["uz","ru","en","ky","kk","tg"].includes(c)?c:(c==="be"||c==="uk")?"ru":null};
// Botda til almashtirilsa (havoladagi ?l= o'zgarsa), ilova ham o'sha tilga o'tadi. Keyin ilovaning o'zida tanlangan til saqlanib qoladi
const urlLang=()=>{const l=pickLang(new URLSearchParams(location.search).get("l"));if(!l)return null;const old=LS.get("bk_l",null);if(old===l||!/tgWebAppData/.test(location.hash))return LS.get("bk_lang",null)||l;LS.set("bk_l",l);LS.set("bk_lang",l);return l};
const st={lang:urlLang()||LS.get("bk_lang",null)||pickLang(navigator.language)||"uz",fuel:LS.get("bk_fuel","all"),sf:null,rad:0,find:"",hi:null,sort:LS.get("bk_fuel","all")==="all"?"near":LS.get("bk_sort","near"),flt:{},
reports:LS.get("bk_reports",[]),confirms:LS.get("bk_confirms",[]),prices:LS.get("bk_prices",[]),uid:LS.get("bk_uid",null),sel:null,pos:null,subs:LS.get("bk_subs",{}),seen:{},db:false,load:"loading"};
// Davlat: har kim faqat o'z davlati shoxobchalarini ko'radi. ?c=kg havolasi, saqlangan tanlov, yoki qirg'iz tili.
{const c=new URLSearchParams(location.search).get("c");if(c==="kg"||c==="uz")LS.set("bk_cc",c);st.cc=LS.get("bk_cc",null)||(st.lang==="ky"?"kg":"uz");window.BKHero&&BKHero(st.cc)}
const CEN=()=>st.cc==="kg"?[42.8746,74.5698]:CENTER;
if(st.fuel!=="all"&&!FUELS.includes(st.fuel))st.fuel="all";
if(!st.uid){st.uid="l"+Math.random().toString(36).slice(2,10);LS.set("bk_uid",st.uid)}
// O'zim yozganmi: umumiy bazada server bergan ID lar ro'yxati (ochiq ma'lumotda taxallus har shoxobchada boshqa), aks holda mahalliy uid
const my=x=>st.mine?st.mine.has(x.id):x.uid===st.uid;
let db=null,cloud=null,map=null,layer=null,meMarker=null;const MK=new Map();
const $=s=>document.querySelector(s);
const T_=()=>TR[st.lang]||TR.uz;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const toast=t=>{const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display="none",Math.max(3200,t.length*65))};
const km=(a,b,c,d)=>{const R=6371,r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4)),a=T_().ago;return m<1?a[0]:m<60?a[1](m):m<1440?a[2](Math.floor(m/60)):a[3](Math.floor(m/1440))};
const money=p=>Math.round(p).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ");
const kind=s=>{const k=T_().kinds;if(isEv(s))return k[4];const m=s.f.includes("metan"),p=s.f.includes("propan");return m&&!p&&s.f.length===1?k[0]:p&&!m&&s.f.length===1?k[1]:m&&!p?k[3]:s.f.length&&!m&&!p?k[2]:T_().station};
const isEv=s=>s.f.length===1&&s.f[0]==="ev",stx=(k,f)=>f==="ev"&&T_().evS[k]||T_().st[k],
// Navbat matni; zaryadlashda bo'sh joy bor-yo'qligi ("band" holat nomining o'zida aytiladi)
qx=(q,f)=>q==null||q<0||q>2?"":f!=="ev"?T_().q[q]:q?"":T_().evU[0];
const sname=s=>s.n||s.b||kind(s);
// Xaritadagi qisqa nom
const label=s=>{const x=s.n||s.b||(s.f.includes("metan")?fuelName("metan"):s.f.includes("propan")?fuelName("propan"):isEv(s)?fuelName("ev"):T_().short);return x.length>22?x.slice(0,21)+"…":x};
// Ma'lum turlar oldinda, lekin haydovchi boshqasini ham yoza oladi (OpenStreetMap to'liq emas).
const sfuels=s=>isEv(s)?["ev"]:[...s.f,...FUELS.filter(f=>f!=="ev"&&!s.f.includes(f))];
// Haydovchilar yozgan turlar: "Bor" xabari yoki narx
function told(){const m=new Map(),add=(a,f)=>{if(!m.has(a))m.set(a,new Set());m.get(a).add(f)};const on=e=>BKT.of(st,e).v!=="gone";for(const r of st.reports)if(r.s==="bor"&&on(r))add(r.sid,r.fuel);for(const p of st.prices)if(on(p))add(p.sid,p.fuel);return m}
// Kun va tun: tanlanmagan bo'lsa, telefon sozlamasiga qaraydi
const dark=()=>{const v=document.documentElement.dataset.theme;return v?v==="dark":matchMedia("(prefers-color-scheme:dark)").matches};
function theme(){for(const b of document.querySelectorAll("button[data-th]:not(.swt)")){b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dark()?'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.300M12 19.200v2.300M2.500 12h2.300M19.200 12h2.300M5.300 5.300l1.600 1.600M17.100 17.100l1.600 1.600M18.700 5.300l-1.600 1.600M6.900 17.100l-1.600 1.600"/>':'<path d="M20 14.500A8.300 8.300 0 0 1 9.500 4 8.300 8.300 0 1 0 20 14.500z"/>'}</svg>`;b.title=dark()?T_().day:T_().night;b.setAttribute("aria-label",b.title)}}
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",theme);
const haptic=k=>{try{window.Telegram.WebApp.HapticFeedback.notificationOccurred(k)}catch(e){}};
const COL={go:"#18a858",wait:"#18a858",no:"#dc2f3f",old:"#f5b800",none:"#9aa3b2",busy:"#ea6a00",go2:"#7ccf9d",no2:"#ee9299"},PET="#ff6a13",KIND={metan:"#b83280",propan:"#1893e6",ev:"#5b45f0"},CH={metan:["#b83280","flame"],propan:["#1893e6","tank"],ev:["#5b45f0","bolt"],ai80:["#f59e0b","pump"],ai92:["#e11d2e","pump"],ai95:["#9b1fe8","pump"],diesel:["currentColor","pump"]};
// Rang faqat holatni bildiradi: yashil = "bor", xabar yo'q yoki eskirgan = kulrang. Yoqilg'i turi rangi bilan adashtirilmaydi
const lab=(x,f)=>x.k==="old"?T_().was[x.was]:stx(x.k,f),soft=x=>x.v==="wait"||x.k==="old"&&!x.recent,tcl=x=>soft(x)?"tuq":x.k==="wait"&&x.f==="ev"?"tbusy":"t"+(x.recent?x.was:x.k),ask1=x=>soft(x)&&x.k!=="old",dot=(s,x)=>soft(x)?COL.old:x.recent?COL[x.was+"2"]:x.k==="wait"&&x.f==="ev"?COL.busy:COL[x.k]; // soft: tasdiqlanmagan yoki eski xabar, sariq va "?" bilan chiziladi

// Ishonch qoidalari trust.js da, server va bot bilan bitta.
// Ko'p shoxobchada xabar ham, narx ham yo'q: ular uchun hisoblab o'tirilmaydi, aks holda xarita surilganda telefon qotadi.
const NO={k:"none",at:null,qi:null,v:null},idx=k=>{let a,n,m;return id=>{if(a!==st[k]||n!==a.length){a=st[k];n=a.length;m=new Set(a.map(x=>x.sid))}return m.has(id)}},hasR=idx("reports"),hasP=idx("prices");
const status=(sid,fuel)=>hasR(sid)?BKT.status(st,sid,fuel):{...NO},price=(sid,fuel)=>hasP(sid)?BKT.price(st,sid,fuel,undefined,(SI.get(sid)||{}).cc||"uz"):null;
// Narx shoxobcha davlati pulida: O'zbekistonda so'm, Qirg'izistonda som va tiyin (narx obyektida cc bor)
const pm=x=>BKT.fmt(x.p,x.cc),cu=x=>x&&x.cc==="kg"?BKT.cur("kg",st.lang):T_().cur;
const vb=e=>{const t=T_();return e.v!=="ok"?`<b class="un">${e.s?t.farS:t.unv}${e.ok?" · ✓"+e.ok:""}</b>`:`<b class="sure">${e.geo?t.onS:e.adm?t.admS:t.cfm}${e.ok?" · ✓"+e.ok:""}</b>`};
const ask=e=>{const t=T_();return e&&!my(e)&&!st.confirms.some(c=>c.rid===e.id&&my(c))?`<div class="vq">${t.vq} <button class="ok" data-c="${esc(e.id)}" data-ok="1">✓ ${t.right}</button><button class="ok" data-c="${esc(e.id)}" data-ok="0">✗ ${t.wrong}</button></div>`:""};
// Haydovchi narx yozmagan bo'lsa: tarmoqning Toshkentdagi narxi (nets.js), manbasi va sanasi bilan
const refP=(s,f)=>s.cc==="uz"&&BKN.ref(s.n,s.b,s.la,s.lo,f),refF=s=>["ai92","ai95","diesel"].find(f=>(st.fuel==="all"||st.fuel===f)&&s.f.includes(f)&&refP(s,f));
const refHTML=(s,f)=>{const t=T_(),x=s.f.includes(f)&&refP(s,f);if(!x)return"";const d=new Date(x.at);return`<div class="nx"><span>${t.netP(x.net)}</span><div class="big">${x.p.length>1?`${money(x.p[0])} <small>${t.loc92}</small> · ${money(x.p[1])} <small>${t.imp92}</small>`:money(x.p[0])+` <small>${t.cur}</small>`}</div><div class="sub">${String(d.getUTCDate()).padStart(2,"0")}.${String(d.getUTCMonth()+1).padStart(2,"0")}.${d.getUTCFullYear()} · <a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.src)}</a> · ${t.netN}</div></div>`};
// Na haydovchi narxi, na tarmoq narxi bo'lsa: atrofdagi (60 km) kamida 3 shoxobcha narxining o'rtasi. Metan narxi deyarli bir xil, shuning uchun u yetmasa, respublika bo'yicha olinadi.
let avM=new Map(),avS=null,avL=null;const avgP=(s,f)=>{if(f==="ev"||!s.f.includes(f))return null;if(avS!==st.prices||avL!==S){avS=st.prices;avL=S;avM=new Map();const T=told();for(const z of S){for(const g of T.get(z.id)||[]){const p=price(z.id,g),k=g+"|"+z.cc;if(p){if(!avM.has(k))avM.set(k,[]);avM.get(k).push([z.la,z.lo,p.p])}}}}
const cc=s.cc,a=avM.get(f+"|"+cc)||[],r=cc==="kg"?10:50,mid=b=>{const v=b.map(x=>x[2]).sort((x,y)=>x-y);return Math.round(v[v.length>>1]/r)*r},n=a.filter(x=>km(s.la,s.lo,x[0],x[1])<=60);return n.length>=3?{p:mid(n),n:n.length,cc}:f==="metan"&&cc==="uz"&&a.length>=10?{p:mid(a),n:a.length,u:1,cc}:null};
const avgF=s=>FUELS.find(f=>(st.fuel==="all"||st.fuel===f)&&avgP(s,f));
const avgHTML=(s,f)=>{const t=T_(),x=avgP(s,f);return x?`<div class="nx"><span>${(x.u?t.avgU:t.avgP)(x.n)}</span><div class="big">≈ ${pm(x)} <small>${cu(x)}</small></div><div class="sub">${t.avgN} · ${t.netN}</div></div>`:""};
function myPoints(){if(cloud)return cloud.points;return st.reports.filter(r=>my(r)).length*10+st.prices.filter(p=>my(p)).length*5+st.confirms.filter(c=>my(c)).length*2}
const fuelName=f=>T_().fuel[f][0],unit=f=>T_().fuel[f][1];
const priceHTML=p=>p?`${pm(p)} <small>${cu(p)}${T_().per}${unit(p.fuel)}</small>`:`<small>${T_().noPrice}</small>`;

// Til menyusi: tepadagi tugma va ochiladigan ro'yxat (6 til)
function langMenu(open){const cur=LANGS.find(x=>x[0]===st.lang)||LANGS[0],t=T_(),ok='<svg class="lck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
 $("#lang").innerHTML=`<button type="button" data-lsw aria-haspopup="true" aria-expanded="${open}" aria-controls="lml" aria-label="${esc(t.langL+": "+cur[1])}">${flag(cur[0])}<span class="lnm">${cur[1]}</span><svg class="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><ul id="lml" role="menu" aria-label="${esc(t.langL)}"${open?"":" hidden"}>${LANGS.map(([k,n])=>`<li role="none"><button type="button" role="menuitemradio" data-lang="${k}" lang="${k}" aria-checked="${k===st.lang}">${flag(k)}<span>${n}</span>${ok}</button></li>`).join("")}</ul>`;
 document.querySelector("header").classList.toggle("lswo",open)}
const langOpen=()=>$("#lang").querySelector("[aria-expanded=true]")!==null;
function langToggle(open,focus){langMenu(open);if(open){const b=$("#lml [aria-checked=true]");if(b)b.focus()}else if(focus){const b=$("[data-lsw]");if(b)b.focus()}}
function staticText(){const t=T_();document.documentElement.lang=st.lang;if(map)full(document.body.classList.contains("mapfs"));
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
langMenu(false);
const dv=$("#dist").value;const og=(c,i)=>`<option value="${i}">${esc(rgN(c))}</option>`;$("#dist").innerHTML=`<option value="">${t.regP}</option>`+BKG.map((g,i)=>(g[3]||"uz")===st.cc?og(g,i):"").join("")+`<optgroup label="${esc(t.ccG)}"><option value="cc:${st.cc==="kg"?"uz":"kg"}">${esc(st.cc==="kg"?t.ccUz:t.ccKg)}</option></optgroup>`;$("#dist").value=dv;tumans(true);$("#tum").setAttribute("aria-label",t.allD);
$("#dist").setAttribute("aria-label",t.regL);$("#rad").setAttribute("aria-label",t.radL);$("#sheet").setAttribute("aria-label",t.station);$("#mode").textContent=st.db?t.modeDb:t.modeLocal;$("#find").placeholder=t.findP;$("#find").setAttribute("aria-label",t.findP);$("#ava").setAttribute("aria-label",t.ava);$("#map").setAttribute("aria-label",t.mapL);document.title="Bakdosh: "+(t.h1a+" "+t.h1b).toLowerCase();
$("#rad").innerHTML=`<option value="0">${t.radAll}</option>`+[2,5,10,20].map(n=>`<option value="${n}"${n===st.rad?" selected":""}>${t.radN(n)}</option>`).join("");
$("#tnav").innerHTML=[["map","home"],["log","flame"],["stat","bars"],["fav","heart"],["help","help"]].map(([k,i],n)=>`<button data-top="${k}"${n?"":' aria-current="page"'}>${ic(i)}${t.top[n]}</button>`).join("")}
const IC={tag:'<path d="M12.500 4H20v7.500L11.500 20a1.500 1.500 0 0 1-2.100 0L4 14.600a1.500 1.500 0 0 1 0-2.100z"/><circle cx="16" cy="8" r="1.300"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .9-1 1.700M12 16.800v.1"/>',star:'<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z" fill="#ff8a1a" stroke="#ff8a1a"/>',tank:'<rect x="6.500" y="6" width="11" height="15" rx="3" fill="currentColor"/><path d="M9 6V3h6v3M6.500 11h11M6.500 16h11"/><path d="M6.500 11h11M6.500 16h11" stroke="#fff" stroke-opacity=".7" stroke-width="1.200"/>',pump:'<rect x="4" y="3" width="11" height="18" rx="2" fill="currentColor"/><rect x="6.500" y="6" width="6" height="5" rx="1" fill="#fff" stroke="none"/><path d="M15 11h2.500v6a1.800 1.800 0 0 0 3.500 0V9l-3-3"/>',home:'<path d="M4 11.500 12 4l8 7.500V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',flame:'<path d="M12 3c.6 3.600 6 6 6 11.500a6 6 0 0 1-12 0c0-2.200 1-3.600 2.200-4.800.3 1.300 1 2 1.700 2.300C9.500 8.400 10.400 5 12 3z"/>',bars:'<path d="M5 20v-5M10 20V10M15 20v-8M20 20V5"/>',heart:'<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/>',bell:'<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20.500h4"/>',bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',next:'<path d="m9 5 7 7-7 7"/>',pin:'<path d="M12 21s-6.500-7-6.500-12a6.500 6.500 0 0 1 13 0c0 5-6.500 12-6.500 12z"/><circle cx="12" cy="9" r="2"/>'};
function ic(k){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`}
// Ro'yxatdagi kichik rasm: haqiqiy foto emas, yoqilg'i turiga qarab rangi o'zgaradi
function thumb(s){return`<i class="kb2" style="background:${s.f.length?isEv(s)?KIND.ev:s.f.includes("metan")?KIND.metan:s.f.includes("propan")?KIND.propan:PET:PET}">${ic(isEv(s)?"bolt":"flame")}</i>`}

function legend(){const t=T_(),i=(c,n)=>`<span><i style="background:${c}"></i>${n}</span>`,f=st.fuel;
$("#legend").innerHTML=i(COL.go,f==="ev"?stx("go",f):t.st.go)+(f==="ev"?i(COL.busy,stx("wait",f)):f==="all"?i(COL.busy,fuelName("ev")+": "+t.evU[1]):"")+i(COL.no,f==="ev"?stx("no",f):t.st.no)+i(COL.go2,t.legRec)+i(COL.old,t.legUnv)+i("#fff;box-shadow:inset 0 0 0 2px "+PK[""],t.legNone)}
function viewCenter(){if(map){const c=map.getCenter();return[c.lat,c.lng]}return st.pos||CEN()}
function inView(s){if(!map)return true;return map.getBounds().contains([s.la,s.lo])}
let LV=[];
/** Asosiy ekrandagi saralash paneli va eng arzon narxlar. */
const cheapest=(f,ref)=>S.map(s=>({s,p:price(s.id,f),d:km(ref[0],ref[1],s.la,s.lo)})).filter(z=>z.p&&z.d<=60).sort((a,b)=>(b.p.v==="ok")-(a.p.v==="ok")||a.p.p-b.p.p||a.d-b.d);
const waiting=()=>st.load==="loading"||!st.got;
function panel(ref){const t=T_(),A=st.fuel==="all",w=waiting()&&LS.get("bk_bt",1),b=w?[0,0,0]:(A?FUELS.map(f=>cheapest(f,ref)[0]).filter(Boolean):cheapest(st.fuel,ref).slice(0,3));
$("#flt").innerHTML=`<div class="fr" role="group" aria-label="${t.flT}">${["near","cheap"].map((k,i)=>`<button data-srt="${k}" aria-pressed="${st.sort===k}">${ic(i?"tag":"pin")}${t.so[i]}</button>`).join("")}<i></i>${Object.entries(t.fl).map(([k,n])=>`<button data-fl="${k}" aria-pressed="${!!st.flt[k]}">${n}</button>`).join("")}</div>${b.length?`<div class="bt${w?" wt":""}"><b>${ic("tag")}${t.bsF}</b><div>${w?b.map(()=>"<button tabindex=-1><small>&nbsp;</small><b>&nbsp;</b><span>&nbsp;</span></button>").join(""):b.map(z=>`<button data-s="${z.s.id}"><small>${fuelName(z.p.fuel)}${z.p.v==="ok"?"":" · "+t.unv}</small><b>${pm(z.p)} ${cu(z.p)}</b><span>${esc(sname(z.s))} · ${z.d.toFixed(1)} km</span></button>`).join("")}</div></div>`:""}`;if(!waiting())LS.set("bk_bt",b.length?1:0)}
/** Natijalar xaritaning ko'rinib turgan joyida bo'lmasa, xarita ularga suriladi. */
function showAll(){if(!map||!LV.length||!(st.sort==="cheap"||Object.values(st.flt).some(Boolean))||LV.some(v=>inView(v.s)))return;map.fitBounds(LV.slice(0,8).map(v=>[v.s.la,v.s.lo]),{padding:[40,40],maxZoom:14,animate:false})}
function setSort(k){if(k==="cheap"&&st.fuel==="all"){const c=st.pos||viewCenter(),mine=BK.carFuels?BK.carFuels():[],n=f=>cheapest(f,c).length,f=mine.find(n)||FUELS.map(f=>[n(f),f]).sort((a,b)=>b[0]-a[0]).find(z=>z[0])?.[1];if(f){st.fuel=f;LS.set("bk_fuel",f);toast(fuelName(f)+": "+T_().bsF.toLowerCase())}}
st.sort=k;LS.set("bk_sort",k);render();showAll()}
// Narx yozilayotganda sahifa qayta chizilmaydi: telefonda klaviatura ochilsa xarita o'lchami o'zgarib render() chaqiriladi,
// oyna qayta chizilsa maydon fokusdan chiqib klaviatura yopiladi va ekran sakraydi. Kechiktirilgan chizish fokus ketgach bajariladi.
let late=false;const typing=()=>{const a=document.activeElement;return!!a&&a.id==="pin"},pinOff=()=>{if(typing())document.activeElement.blur()};
// Kutish kerak: darrov chizilsa, bosilayotgan tugma "click" kelguncha yo'qolib qoladi
document.addEventListener("focusout",e=>{if(e.target.id==="pin")setTimeout(()=>{if(late&&!typing())render()},400)});
// Klaviatura maydonni yopib qo'ysa, faqat oynaning o'zi suriladi
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{if(!typing())return;const v=visualViewport,d=$("#pform").getBoundingClientRect().bottom+12-v.offsetTop-v.height;if(d>0)$("#sheet").scrollTop+=d});
function render(){
if(typing()){late=true;return}late=false;
const t=T_();
legend();
$("#fuels").innerHTML=`<button class="chip" data-f="all" aria-pressed="${st.fuel==="all"}">${ic("flame")}<span class="lo">${t.allF}</span><span class="sh2">${t.all}</span></button>`+FUELS.map(f=>`<button class="chip" data-f="${f}" aria-pressed="${f===st.fuel}"><i${CH[f][1]==="pump"||CH[f][1]==="tank"?"":" class=f"} style="color:${CH[f][0]}">${ic(CH[f][1])}</i><span>${fuelName(f)}<small>${t.cs[FUELS.indexOf(f)]}</small></span></button>`).join("");
$("#fvn").innerHTML=`${ic("star")}<span>${t.top[3]}</span> (${BK.favN?BK.favN():0})`;
if(st.load!=="ok"){panel(st.pos||CEN());$("#count").textContent="";$("#list").innerHTML=st.load==="loading"?`<li class="msg">${t.loading}</li>`:`<li class="msg">${window.claude&&window.claude.use?t.previewNote:t.loadFail}<br><button class="btn" data-retry>${t.retry}</button></li>`;return}
const c=viewCenter(),ref=st.pos||c,zr=st.area?c:ref; // hudud tanlangan bo'lsa, filtrlar shu hududni qidiradi
const A=st.fuel==="all",by=told(),fk=s=>[...new Set([...s.f,...(by.get(s.id)||[])])],Q0=st.find.trim(),has=s=>A?!isEv(s)||!!Q0:s.f.includes(st.fuel)||!!(by.get(s.id)&&by.get(s.id).has(st.fuel));
const Q=st.plc?"":st.find.trim().toLowerCase(),hit=s=>(sname(s)+" "+s.n+" "+s.b+" "+s.a+" "+s.c).toLowerCase().includes(Q);
const CH0=st.sort==="cheap",F=st.flt,any=F.go||F.nq||F.pr||F.ok,G=Q||CH0||any,fs=A?FUELS:[st.fuel];
// Filtr: har bir belgi shoxobchaning shu yoqilg'isi bo'yicha tekshiriladi
const fits=s=>{if(!CH0&&!any)return true;if((CH0||any)&&km(zr[0],zr[1],s.la,s.lo)>(st.area&&$("#tum").value===""?200:60))return false;return fs.some(f=>{if(F.go||F.nq){const x=status(s.id,f);if(x.k!=="go"&&(F.nq||x.k!=="wait")||F.nq&&x.qi!==0)return false}if(CH0||F.pr||F.ok){const p=price(s.id,f);if(!p||F.ok&&p.v!=="ok")return false}return true})};
const all=S.filter(s=>has(s)&&(!Q||hit(s))&&(!st.rad||km(zr[0],zr[1],s.la,s.lo)<=st.rad)&&fits(s));
// "Hammasi"da eng yangi xabar qaysi yoqilg'iga tegishli bo'lsa, o'sha ko'rsatiladi
const stat=s=>{if(!A)return{...status(s.id,st.fuel),f:st.fuel};let z={k:"none",at:null,f:null};if(act.has(s.id))for(const f of FUELS){const y=status(s.id,f);if(y.at&&(!z.at||y.at>z.at))z={...y,f}}return z};
const act=new Set(st.reports.map(r=>r.sid).filter(i=>SI.has(i)));
drawPins(all,stat);
const prices=s=>(A?FUELS:[st.fuel]).map(f=>price(s.id,f)).filter(Boolean);
let V=(G?all:all.filter(inView)).map(s=>{const ps=prices(s);return{s,x:stat(s),ps,p:ps[0]||null,d:km(ref[0],ref[1],s.la,s.lo)}});
labels(G?V.filter(v=>inView(v.s)):V);
const rank={go:0,wait:1,old:2,none:3,no:4};
V.sort((a,b)=>{if(CH0&&!A){const pz=v=>v.p?v.p.p+(v.p.v==="ok"?0:1e7):1e9,pa=pz(a),pb=pz(b);if(pa!==pb)return pa-pb}return a.d-b.d||rank[a.x.k]-rank[b.x.k]});
const total=V.length;LV=V;V=V.slice(0,60);panel(ref);
$("#count").textContent=(G?t.found(total):t.inView(total))+(act.size?" · "+t.dayN(act.size):"");const unk=A||G?0:S.filter(s=>!s.f.length&&!has(s)&&inView(s)).length,evn=A&&!G?S.filter(s=>isEv(s)&&inView(s)).length:0;
$("#list").innerHTML=V.map(({s,x,ps,d},vi)=>{const fav=BK.isFav&&BK.isFav(s.id),sub=[s.n&&s.b&&s.b!==s.n?s.b:"",s.a,s.c].filter(Boolean).join(", "),dd=d.toFixed(1)+" km",pl=s.pl?"<br>🔌 "+esc(s.pl):"";
return`<li class="st${s.id===st.hi?" sel":""}" tabindex="0" data-s="${s.id}"><span class="th">${thumb(s)}</span><div class="nm"><button class="ht2" data-fav="${s.id}" aria-pressed="${!!fav}" aria-label="${t.top[3]}">${ic("heart")}</button><b>${esc(sname(s))}</b></div><div class="meta">${CH0&&!vi?`<em class="bs">${t.bst}</em>`:""}<span class="dm">${dd} · </span>${esc(sub||(fk(s).length?fk(s).map(fuelName).join(", "):t.unknownFuel))}${pl}${x.at?`<br><i class="b ${x.k}"${x.k!=="none"?` style="background:${dot(s,x)}"`:""}></i><b class="${tcl(x)}">${A?fuelName(x.f)+": ":""}${lab(x,x.f)}${ask1(x)?"?":""}</b> · ${ago(x.at)}${qx(x.qi,x.f)?" · "+qx(x.qi,x.f):""}${x.v==="ok"?"":" · "+t.farS}`:""}${ps[0]?"<br>"+t.price+": "+ago(ps[0].at)+(ps[0].v==="ok"?"":" · "+t.unv):""}</div><span class="ds">${ic("pin")}${dd}</span><div class="pr">${ps.length?ps.slice(0,2).map(p=>`<div class="pb${p.v==="ok"?"":" uv"}"${p.v==="ok"?"":` title="${t.unv}"`}><small>${fuelName(p.fuel)}${p.v==="ok"?"":" ?"}</small>${pm(p)} <span>${cu(p)}</span></div>`).join(""):refF(s)?`<div class="pb uv" title="${t.netN}"><small>${fuelName(refF(s))} ≈</small>${money(refP(s,refF(s)).p[0])} <span>${t.cur}</span></div>`:avgF(s)?`<div class="pb uv" title="${t.avgN}"><small>${fuelName(avgF(s))} ≈</small>${pm(avgP(s,avgF(s)))} <span>${cu(avgP(s,avgF(s)))}</span></div>`:`<div class="pb e">${t.noP}</div>`}</div><span class="ar">${ic("next")}</span></li>`}).join("")+(total>60?`<li class="msg">${t.more}</li>`:"")+(total?"":`<li class="msg">${any||CH0?t.fE+`<br><button class="btn" data-fl="x">${t.fX}</button>`:t.nothing}</li>`)+(G&&total||any||CH0?"":`<li class="msg">${st.fuel==="ev"?t.evQ:t.addQ}<br><button class="btn" data-top="add">+ ${t.addP}</button></li>`)+(A||!unk?"":`<li class="msg">${t.more2(unk)}</li>`)+(evn?`<li class="msg">${t.evMore(evn)}<br><button class="btn" data-f="ev">${fuelName("ev")}</button></li>`:"");
for(const {s,x} of A?[]:V){const key=s.id+"|"+st.fuel;if(st.subs[key]&&x.v==="ok"&&up(x)&&st.seen[key]&&st.seen[key]!=="up"){toast(sname(s)+": "+fuelName(st.fuel)+" "+t.appeared);haptic("success")}st.seen[key]=x.v==="ok"&&up(x)?"up":"none"}
if(st.sel)sheet(st.sel,true);
}
// Kutilgan narsa bormi: yoqilg'i bor, zaryadlashda esa bo'sh joy bor (lib/core.js dagi here() bilan bir xil)
const up=x=>x.f==="ev"?x.k==="go"&&x.qi===0:x.k==="go"||x.k==="wait";
// Nuqta: belgisi yoqilg'i turini (tepadagi tugmalardagidek), ichining rangi holatni bildiradi. Xabar yo'q bo'lsa ichi oq.
const PK={metan:KIND.metan,propan:KIND.propan,ev:KIND.ev,pump:"#1f2a44","":"#6b7488"},pk=s=>{const f=st.fuel!=="all"?st.fuel:isEv(s)?"ev":["metan","propan"].find(x=>s.f.includes(x))||s.f[0]||"";return f&&!PK[f]?"pump":f};
const pinR=(s,x)=>{const z=map?map.getZoom():12;return(z<11?9:z<13?10.5:z<15?12:15)*(s.id===st.hi?1.3:x.k==="none"?1:1.15)};
let Pin=null,Clu=null;function pinClass(Lf){const body=new Path2D("M0 0C-3-5-11-12-11-20a11 11 0 0 1 22 0C11-12 3-5 0 0z"),I={metan:new Path2D("M12 2c.7 4 7 6.500 7 12.500a7 7 0 0 1-14 0c0-2.500 1.200-4.200 2.600-5.500.3 1.500 1 2.300 1.900 2.700C9.200 8 10.200 4.400 12 2z"),ev:new Path2D("M13.500 2 4.500 14H11l-1 8 9-12.500h-6.500z"),propan:new Path2D("M9 2h6v3.500H9zM9 6.500h6a3 3 0 0 1 3 3V19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9.500a3 3 0 0 1 3-3z"),pump:new Path2D("M5.500 3H13a2 2 0 0 1 2 2v16H3.500V5a2 2 0 0 1 2-2zM6 6v5h6.500V6z")},hose=new Path2D("M15 11h2.500v6a1.800 1.800 0 0 0 3.500 0V9l-3-3");
// Barmoq bilan tegish oson bo'lsin: kichik nuqtaning ham bosiladigan joyi kamida 32 px
Pin=Lf.CircleMarker.extend({_updateBounds(){const r=this._radius*1.35+6,p=this._point;this._pxBounds=new Lf.Bounds([p.x-r,p.y-r*2.4],[p.x+r,p.y+6])},_containsPoint(p){const r=this._radius,c=this._point;return Math.abs(p.x-c.x)<=Math.max(16,r+4)&&p.y<=c.y+6&&p.y>=c.y-Math.max(34,r*2.9)},
_updatePath(){const R=this._renderer;if(!R._drawing||this._empty())return;const c=R._ctx,p=this._point,k=this._radius/11,o=this.options,q=o.soft,K=PK[o.kind],pale=q||o.pale,ink=o.none?K:pale?"#2b2000":"#fff";c.save();c.translate(p.x,p.y);c.scale(k,k);c.shadowColor="rgba(20,26,46,.4)";c.shadowBlur=5;c.shadowOffsetY=2;c.fillStyle=o.none?"#fff":o.fillColor;c.fill(body);c.shadowColor="transparent";c.strokeStyle=o.none?K:"#fff";c.lineWidth=2;c.stroke(body);
c.translate(0,-20);c.fillStyle=c.strokeStyle=ink;if(I[o.kind]){c.save();c.scale(.62,.62);c.translate(-12,-12);c.fill(I[o.kind],"evenodd");if(o.kind==="pump"){c.lineWidth=2;c.stroke(hose)}c.restore()}else{c.beginPath();c.arc(0,0,3.500,0,7);c.fill()}
if(q){c.beginPath();c.arc(9,-8,6,0,7);c.fillStyle="#2b2000";c.fill();c.fillStyle="#fff";c.font="800 10px Onest,system-ui,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("?",9,-7.500)}c.restore()}});
// Bir-birining ustiga tushadigan shoxobchalar: ichida soni, chetidagi halqada turlari
Clu=Lf.CircleMarker.extend({_containsPoint(p){return p.distanceTo(this._point)<=Math.max(20,this._radius+3)},_updateBounds(){const r=this._radius+8,p=this._point;this._pxBounds=new Lf.Bounds([p.x-r,p.y-r],[p.x+r,p.y+r])},
_updatePath(){const R=this._renderer;if(!R._drawing||this._empty())return;const c=R._ctx,p=this._point,r=this._radius,o=this.options;c.save();c.translate(p.x,p.y);c.shadowColor="rgba(20,26,46,.35)";c.shadowBlur=6;c.shadowOffsetY=2;c.fillStyle="#fff";c.beginPath();c.arc(0,0,r+1.500,0,7);c.fill();c.shadowColor="transparent";c.lineWidth=4;let a=-Math.PI/2;for(const[k,n]of o.parts){const e=a+n/o.n*2*Math.PI;c.strokeStyle=PK[k];c.beginPath();c.arc(0,0,r-2,a,e);c.stroke();a=e}
c.fillStyle="#141a2e";c.font=`800 ${o.n>99?12:13}px Onest,system-ui,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.fillText(o.n,0,.5);c.restore()}})}
/** Xaritaga nuqtalarni chizadi. Faqat zum, filtr yoki xabarlar o'zgarsa qayta chiziladi, surilganda emas. */
let drawn="",one=new Set(),many=[];
function drawPins(all,stat){if(!layer||!map)return;const z=map.getZoom(),R=z>=17?0:z>=14?24:z>=12?30:40,rows=all.map(s=>[s,stat(s)]),key=[z,st.fuel,st.hi,rows.map(([s,x])=>s.id+(x.at?dot(s,x)+(soft(x)?"?":""):"")).join()].join("|");if(key===drawn&&layer.getLayers().length)return;drawn=key;
const solo=[],grid=new Map(),G=[];for(const[s,x]of rows){if(!R||s.id===st.hi||x.at&&(z>=10||!soft(x))){solo.push([s,x]);continue}
const p=map.project([s.la,s.lo],z),gx=Math.floor(p.x/R),gy=Math.floor(p.y/R);let g=null,b=R;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of grid.get((gx+i)+":"+(gy+j))||[]){const d=p.distanceTo(q.p);if(d<b){b=d;g=q}}
if(g)g.m.push([s,x]);else{g={p,m:[[s,x]]};G.push(g);const k=gx+":"+gy;grid.has(k)?grid.get(k).push(g):grid.set(k,[g])}}
layer.clearLayers();many=[];for(const g of G){if(g.m.length<2){solo.unshift(g.m[0]);continue}const n=g.m.length,la=g.m.reduce((a,m)=>a+m[0].la,0)/n,lo=g.m.reduce((a,m)=>a+m[0].lo,0)/n,P=new Map();for(const[s]of g.m)P.set(pk(s),(P.get(pk(s))||0)+1);
const c=new Clu([la,lo],{radius:Math.min(23,13+Math.log2(n)*1.400),n,parts:Object.keys(PK).filter(k=>P.has(k)).map(k=>[k,P.get(k)])});c.on("click",()=>{const B=window.L.latLngBounds(g.m.map(m=>[m[0].la,m[0].lo])),to=Math.min(17,Math.max(map.getBoundsZoom(B,false,window.L.point(50,60)),z+1));map.setView(B.getCenter(),to)});many.push(c);layer.addLayer(c)}
one=new Set(solo.map(v=>v[0].id));solo.sort((a,b)=>(a[0].id===st.hi)-(b[0].id===st.hi)||!!a[1].at-!!b[1].at||soft(b[1])-soft(a[1]));
for(const[s,x]of solo){const m=MK.get(s.id);if(!m)continue;Object.assign(m.options,{soft:soft(x),pale:!!x.recent,none:!x.at,kind:x.at&&x.f?(PK[x.f]?x.f:"pump"):pk(s),fillColor:dot(s,x),radius:pinR(s,x)});m._radius=m.options.radius;layer.addLayer(m)}}
// Nuqta bosilganda chiqadigan kichik oyna
function pop(s){st.hi=s.id;render();const t=T_(),c=st.pos||viewCenter(),ps=FUELS.map(f=>price(s.id,f)).filter(Boolean),p=ps.find(z=>z.fuel===st.fuel)||ps[0];
window.L.popup({closeButton:false,offset:[0,-pinR(s,{k:"none"})*2.7],autoPanPadding:[14,14]}).setLatLng([s.la,s.lo]).setContent(`<button class="pop" data-s="${s.id}"><i class="th">${thumb(s)}</i><span><b>${esc(sname(s))}</b>${p?`<b class="pp">${fuelName(p.fuel)} · ${pm(p)} ${cu(p)}</b>${p.v==="ok"?"":`<small class="un">${t.unv}</small><br>`}`:t.noP+"<br>"}${ic("pin")}${km(c[0],c[1],s.la,s.lo).toFixed(1)} km</span>${ic("next")}</button>`).openOn(map);
const li=document.querySelector("li.st.sel");if(li&&innerWidth>=1000)li.scrollIntoView({block:"nearest"})}
// Nomlar xaritada: bir-birini yopmaydiganlari chiqadi, yaqinlashtirgan sari ko'payadi.
const TT=[];let ctx=null;
function labels(V){if(!map||!window.L)return;for(const t of TT.splice(0))t.remove();const z=map.getZoom();V=V.filter(v=>one.has(v.s.id));const few=V.length<=15;
ctx=ctx||document.createElement("canvas").getContext("2d");ctx.font="700 10.5px Onest,OnestF,system-ui,sans-serif";
const size=map.getSize(),P=V.map(v=>({s:v.s,x:v.x,c:map.latLngToContainerPoint([v.s.la,v.s.lo])})),z0=pinR({},{k:"none"}),hh=z0*2.9,ww=z0+1,box=P.map(o=>[o.c.x-ww,o.c.y-hh,o.c.x+ww,o.c.y+1,o.s.id]);box.push([0,0,62,150,null]);for(const m of many){const c=map.latLngToContainerPoint(m.getLatLng()),r=m._radius+1;box.push([c.x-r,c.y-r,c.x+r,c.y+r,null])}
const w8=o=>(o.x.k!=="none"?0:2)+(o.s.n||o.s.b?0:1);P.sort((a,b)=>w8(a)-w8(b));
for(const o of P){if(TT.length>=150)break;if(z<15&&!o.s.n&&!o.s.b||z<12&&!few&&!o.x.at)continue;const txt=label(o.s),w=ctx.measureText(txt).width+2,{x,y}=o.c;
for(const [dir,bx] of[["bottom",[x-w/2,y+2,x+w/2,y+14]],["right",[x+ww+2,y-hh/2-6,x+ww+2+w,y-hh/2+6]],["left",[x-ww-2-w,y-hh/2-6,x-ww-2,y-hh/2+6]]]){
if(bx[0]<2||bx[1]<2||bx[2]>size.x-2||bx[3]>size.y-2||box.some(z=>z[4]!==o.s.id&&bx[0]<z[2]&&bx[2]>z[0]&&bx[1]<z[3]&&bx[3]>z[1]))continue;
box.push([...bx,null]);TT.push(window.L.tooltip({permanent:true,direction:dir,offset:dir==="bottom"?[0,2]:dir==="right"?[ww+2,-hh/2]:[-ww-2,-hh/2],className:"lb",opacity:1}).setLatLng([o.s.la,o.s.lo]).setContent(esc(txt)).addTo(map));break}}}

function lastFuel(s){let b=null;for(const r of st.reports)if(r.sid===s.id&&(!b||r.at>b.at))b=r;return b?b.fuel:s.f[0]||"ai92"}
function sheet(id,keep){
const s=SI.get(id);if(!s)return;st.sel=id;const t=T_();
if(!keep||!st.sf)st.sf=st.fuel!=="all"?st.fuel:lastFuel(s);
const x={...status(id,st.sf),f:st.sf},p=price(id,st.sf),key=id+"|"+st.sf;
const rs=st.reports.filter(r=>r.sid===id&&r.fuel===st.sf&&BKT.of(st,r).v!=="gone").sort((a,b)=>b.at-a.at).slice(0,5);
const E=st.sf==="ev",pv=$("#pin")?$("#pin").value:"";
const sub=[s.n&&s.b&&s.b!==s.n?s.b:"",s.a,s.c].filter(Boolean).join(", ")||"OpenStreetMap";
$("#sbody").innerHTML=`<div class="sh"><div><div class="nm" id="sname">${esc(sname(s))}</div><div class="sub">${esc(sub)}${s.f.length||told().has(s.id)?"":" · "+t.unknownFuel}${s.pl?"<br>🔌 "+esc(s.pl):""}</div></div><button class="x" data-close aria-label="${t.close}">×</button></div>
<div class="row" style="margin-top:10px">${sfuels(s).map(f=>`<button class="chip" style="min-height:44px;padding:4px 12px" data-sf="${f}" aria-pressed="${f===st.sf}">${fuelName(f)}</button>`).join("")}</div>
<div class="card2"><div class="lbl">${E?t.evA:t.avail} · ${fuelName(st.sf)}</div><div class="big ${tcl(x)}">${lab(x,st.sf)}${ask1(x)?"?":""}</div><div class="sub">${x.at?ago(x.at)+(qx(x.qi,x.f)?" · "+qx(x.qi,x.f):"")+" · "+(x.v==="ok"?`<b class="sure">✓ ${t.sure}</b>`:`<b class="un">${t.farS}</b>`):t.nobody}</div>
<p class="hintp">📍 ${t.onlyN}</p><div class="rep${E?" ev":""}">${E?`<button class="go" data-r="bor" data-q="0"><span>✅</span>${t.evR[0]} · ${t.evU[0]}</button><button class="busy" data-r="bor" data-q="2"><span>⏳</span>${t.evS.wait}</button><button class="no" data-r="yoq"><span>⛔</span>${t.evR[1]} · ${t.evR[2]}</button>`:`<button class="go" data-r="bor" data-q="0"><span>✅</span>${t.r0} · ${t.r0s}</button><button class="go" data-r="bor" data-q="1"><span>🙂</span>${t.r1} · ${t.r1s}</button><button class="wait" data-r="bor" data-q="2"><span>⏳</span>${t.r2} · ${t.r2s}</button><button class="no" data-r="yoq"><span>⛔</span>${t.r3} · ${t.r3s}</button>`}</div></div>
<div class="card2"><div class="lbl">${t.price} · ${fuelName(st.sf)}</div><div class="big">${priceHTML(p)}</div>${p?`<div class="sub">${ago(p.at)} · ${vb(p)}</div>${ask(p)}${p.next?`<div class="nx"><span>${t.nxt}</span><div class="big">${priceHTML(p.next)}</div><div class="sub">${ago(p.next.at)} · ${vb(p.next)}</div>${ask(p.next)}</div>`:""}`:""}
${p?"":refHTML(s,st.sf)||avgHTML(s,st.sf)}<form class="prow" id="pform"><input id="pin" ${s.cc==="kg"?'inputmode="decimal" pattern="[0-9.,]*"':'inputmode="numeric" pattern="[0-9 ]*"'} placeholder="${t.newPrice}, ${cu(s)}/${unit(st.sf)}" aria-label="${t.newPrice}" value="${esc(pv)}"><button type="submit">${t.save}</button></form></div>
<div class="links"><a href="https://yandex.uz/maps/?rtext=~${s.la},${s.lo}&rtt=auto" target="_blank" rel="noopener">🧭 Yandex</a><a href="https://www.google.com/maps/dir/?api=1&destination=${s.la},${s.lo}" target="_blank" rel="noopener">🧭 Google</a><button class="sec" data-sub>🔔 ${st.subs[key]?t.alertOn:E?t.evN:t.alertOff}</button>${window.BK&&window.BK.favBtn?window.BK.favBtn(id):""}</div>
<h3>${t.recent}</h3>${rs.length?`<ul class="rl">${rs.map(r=>{const z=BKT.of(st,r),mine=my(r),did=st.confirms.some(c=>c.rid===r.id&&my(c));return`<li><span>${r.s==="bor"?stx(r.fuel==="ev"&&r.q>0?"wait":"go",r.fuel)+(r.q!=null&&qx(r.q,r.fuel)?", "+qx(r.q,r.fuel):""):stx("no",r.fuel)} · ${ago(r.at)} · ${vb({...r,...z})}${z.bad?" · ✗"+z.bad:""}</span>${mine?`<span>${t.you}</span>`:did?`<span>${t.rated}</span>`:`<span><button data-c="${esc(r.id)}" data-ok="1">${t.right}</button> <button data-c="${esc(r.id)}" data-ok="0">${t.wrong}</button></span>`}</li>`}).join("")}</ul>`:`<p class="sub">${t.none}</p>`}
<p class="note">${cloud?t.rule+" "+t.noteDb:t.note}</p>`;
$("#sheet").classList.add("on");if(!keep)$("#sheet .x").focus();
try{const tg=window.Telegram&&window.Telegram.WebApp;if(tg&&tg.BackButton)tg.BackButton.show()}catch(e){}
}
function closeSheet(){pinOff();st.sel=null;$("#sheet").classList.remove("on");try{const tg=window.Telegram&&window.Telegram.WebApp;if(tg&&tg.BackButton)tg.BackButton.hide()}catch(e){}}
function save(kind,obj){
if(db){db.doc(kind+"/"+obj.id).set(obj).catch(e=>{if(e&&(e.code==="far"||e.code==="noloc"))spotAt=0;if(e&&e.code==="reg"&&BK.needReg)BK.needReg();toast(e&&(["reg","blocked","far","noloc","price"].includes(e.code))?e.message:e&&e.code==="limit"?T_().limit:e&&e.code==="auth"?T_().needTg:T_().saveErr);haptic("error")});return}
st[kind].push(obj);const cut=Date.now()-864e5,pcut=Date.now()-14*864e5;
st.reports=st.reports.filter(r=>r.at>cut);st.confirms=st.confirms.filter(c=>c.at>pcut);st.prices=st.prices.filter(p=>p.at>pcut);
LS.set("bk_reports",st.reports);LS.set("bk_confirms",st.confirms);LS.set("bk_prices",st.prices);render()}
// Yozayotganda turgan joyni yangidan aniqlaydi (xarita surilmaydi). Aniqlanmasa null: yozuv "Tasdiqlanmagan" bo'ladi.
let spotAt=0,spotP=null;
function spot(){if(Date.now()-spotAt<(spotP?6e4:12e4))return Promise.resolve(spotP);toast(T_().chk);
return new Promise(ok=>{let end=false;const fin=p=>{if(end)return;end=true;spotP=p;spotAt=Date.now();ok(p)};setTimeout(()=>fin(null),9000);
const geo=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>fin([p.coords.latitude,p.coords.longitude]),()=>fin(null),{timeout:7000,maximumAge:6e4,enableHighAccuracy:true}):fin(null);
try{const tg=window.Telegram&&window.Telegram.WebApp,m=tg&&tg.initData&&tg.isVersionAtLeast("8.0")&&tg.LocationManager;if(!m)return geo();
const go=()=>m.getLocation(l=>l?fin([l.latitude,l.longitude]):geo());m.isInited?go():m.init(go)}catch(e){geo()}})}
const nid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
// Umumiy bazaga faqat Telegram orqali kirgan haydovchi yozadi.
function blocked(){if(!cloud||cloud.me)return false;toast(T_().needTg);haptic("warning");if(!cloud.init&&BK.needReg)BK.needReg();return true}
// Ma'lumot kiritishdan oldin insofga chaqiriq: holat, narx va tasdiqda kuniga bir marta, yangi shoxobcha qo'shganda (all=true) har safar.
function vow(all){const d=$("#vow"),t=T_().vow,day=new Date().toDateString();if(!all&&LS.get("bk_vow","")===day||!d.showModal)return Promise.resolve(true);if(d.open)return Promise.resolve(false);
d.innerHTML=`<div style="font-size:40px" aria-hidden="true">🤲</div><h2 id="vowT">${t[0]}</h2><p>${t[1]}</p><p>${t[2]}</p><p class="z">${t[3]}</p><button data-v="1">${t[4]}</button><button data-v="">${t[5]}</button>`;
return new Promise(ok=>{d.returnValue="";d.onclick=e=>{if(e.target===d)return d.close("");const b=e.target.closest("[data-v]");if(b)d.close(b.dataset.v)};d.onclose=()=>{const y=d.returnValue==="1";if(y)LS.set("bk_vow",day);ok(y)};d.showModal()})}
const nearMe=s=>!!st.pos&&km(st.pos[0],st.pos[1],s.la,s.lo)<=0.3;
async function report(s,q,sid=st.sel,f=st.sf){if(blocked())return;const t=T_(),s0=SI.get(sid),now=Date.now();
if(st.reports.some(r=>my(r)&&r.sid===sid&&r.fuel===f&&now-r.at<6e5&&(r.geo||!nearMe(s0)))){toast(t.limit);haptic("warning");return}
if(!await vow())return;const geo=nearMe(s0);if(!cloud&&st.pos&&!geo)toast(t.far);
save("reports",{id:nid("r"),sid,fuel:f,s,q:s==="bor"?q:null,at:now,uid:st.uid,geo});if(!cloud&&(geo||!st.pos))toast(t.thanks)}
async function setPrice(raw,sid=st.sel,sf=st.sf){if(blocked())return;const t=T_(),now=Date.now(),cc=(SI.get(sid)||{}).cc||"uz",kg=cc==="kg",v=kg?BKT.parse(raw,"kg"):Number(String(raw).replace(/[^\d]/g,""));
if(!v){toast(kg?t.priceBadK:t.priceBad);haptic("error");return}if(!BKT.fair(sf,v,cc)){toast((kg?t.badK:t.badP)(fuelName(sf),...BKT.range(sf,cc).map(x=>BKT.fmt(x,cc))));haptic("error");return}
if(st.prices.some(p=>my(p)&&p.sid===sid&&p.fuel===sf&&now-p.at<6e5)){toast(t.limit);return}
pinOff();if(!await vow())return;save("prices",{id:nid("p"),sid,fuel:sf,p:v,geo:nearMe(SI.get(sid)),at:now,uid:st.uid});if(!cloud)toast(t.priceThanks)}
// Shoxobcha yonida turgan odamdan "bormi?" deb so'raydi. Ruxsat berilgan bo'lsagina joyni o'zi aniqlaydi, ruxsat so'ramaydi.
let nrs=null;const nrX=new Set(),nrHide=()=>{nrs=null;$("#nr").hidden=true};
async function nearAsk(){if(document.hidden||!cloud||st.load!=="ok"||st.sel||nrs)return;let g=false;try{g=(await navigator.permissions.query({name:"geolocation"})).state==="granted"}catch(e){}
if(!g)return;const pos=await new Promise(ok=>navigator.geolocation.getCurrentPosition(p=>ok([p.coords.latitude,p.coords.longitude]),()=>ok(null),{timeout:8000,maximumAge:6e4,enableHighAccuracy:true}));if(!pos||st.sel||nrs)return;
spotP=pos;spotAt=Date.now();const myEv=st.fuel==="ev"||(BK.carFuels?BK.carFuels():[]).includes("ev"); // zaryadlash joyi haqida faqat elektromobil haydovchisidan so'raladi
let s=null,b=0.3;for(const z of S){if(isEv(z)&&!myEv)continue;const d=km(pos[0],pos[1],z.la,z.lo);if(d<=b&&z.f.length&&!nrX.has(z.id)){b=d;s=z}}if(!s)return;
const f=s.f.includes(st.fuel)?st.fuel:s.f[0],t=T_();if(st.reports.some(r=>my(r)&&r.sid===s.id&&Date.now()-r.at<36e5))return;
const E=f==="ev",A=E?[t.evR[0]+", "+t.evU[0],t.evS.wait,t.evR[1]]:t.nrA;nrs={sid:s.id,f};$("#nr").innerHTML=`<div class="nt"><span>📍 ${esc(E?sname(s)+". "+t.evA:t.nrQ(sname(s),fuelName(f)))}</span><button class="x" data-nr="x" aria-label="${t.close}">×</button></div><div class="rep"><button class="go" data-nr="0"><span>✅</span>${A[0]}</button><button class="${E?"busy":"go"}" data-nr="2"><span>⏳</span>${A[1]}</button><button class="no" data-nr="n"><span>⛔</span>${A[2]}</button></div>`;$("#nr").hidden=false}
$("#nr").addEventListener("click",e=>{const b=e.target.closest("[data-nr]");if(!b||!nrs)return;const{sid,f}=nrs,v=b.dataset.nr;nrX.add(sid);nrHide();if(v!=="x")report(v==="n"?"yoq":"bor",+v||0,sid,f)});
setInterval(()=>nearAsk().catch(()=>{}),45000);setTimeout(()=>nearAsk().catch(()=>{}),9000);
const confirmId=rid=>rid+"_"+String(st.uid).replace(/[^\w-]/g,"");
function goTo(la,lo,z){if(map)map.setView([la,lo],z);else{st.pos=[la,lo];render()}}
document.addEventListener("submit",e=>{if(e.target.id==="pform"){e.preventDefault();setPrice($("#pin").value)}});
document.addEventListener("click",e=>{if(e.target.closest("[data-lsw]")){langToggle(!langOpen());return}if(langOpen()&&!e.target.closest("#lml"))langToggle(false);if(e.target.closest("[data-fav]"))return;const t=e.target.closest("[data-th],[data-srt],[data-fl],[data-lang],[data-top],[data-f],[data-sf],[data-s],[data-close],[data-r],[data-sub],[data-c],[data-retry],#loc");if(!t)return;pinOff();
if(t.hasAttribute("data-th")){const v=dark()?"light":"dark";document.documentElement.dataset.theme=v;LS.set("bk_theme",v);theme();if(BK.onTheme)BK.onTheme();return}
if(t.dataset.srt){setSort(t.dataset.srt);return}if(t.dataset.fl){if(t.dataset.fl==="x"){st.flt={};st.sort="near";LS.set("bk_sort","near")}else st.flt[t.dataset.fl]=!st.flt[t.dataset.fl];render();showAll();return}
if(t.dataset.lang){const was=st.lang;st.lang=t.dataset.lang;LS.set("bk_lang",st.lang);staticText();langToggle(false,true);if(was!==st.lang){theme();render();if(BK.onLang)BK.onLang()}}
else if(t.dataset.top){if(BK.go)BK.go(t.dataset.top)}
else if(t.dataset.f){st.fuel=t.dataset.f;if(st.fuel==="all"&&st.sort==="cheap"){st.sort="near";LS.set("bk_sort","near")}LS.set("bk_fuel",st.fuel);render()}
else if(t.dataset.sf){st.sf=t.dataset.sf;const i=$("#pin");if(i)i.value="";sheet(st.sel,true)}
else if(t.dataset.s){st.hi=t.dataset.s;if(map)map.closePopup();render();sheet(t.dataset.s)}
else if(t.hasAttribute("data-close")){closeSheet()}
else if(t.dataset.r){report(t.dataset.r,+t.dataset.q)}
else if(t.hasAttribute("data-sub")){if(blocked())return;const k=st.sel+"|"+st.sf;st.subs[k]=!st.subs[k];if(cloud)cloud.watch(st.sel,st.sf,st.subs[k]);LS.set("bk_subs",st.subs);sheet(st.sel,true)}
else if(t.dataset.c){if(blocked())return;const rid=t.dataset.c;if(st.confirms.some(c=>c.rid===rid&&my(c)))return;vow().then(y=>{if(!y)return;save("confirms",{id:confirmId(rid),rid,uid:st.uid,ok:t.dataset.ok==="1",at:Date.now()});if(!cloud)toast(T_().thanks2)})}
else if(t.hasAttribute("data-retry")){loadStations()}
else if(t.id==="loc"){locate()}});
function locate(){const bad=()=>toast(T_().noLoc),tg=window.Telegram&&window.Telegram.WebApp;
const got=(la,lo)=>{if(st.plc)noFind();st.pos=[la,lo];$("#dist").value="";tumans();st.area=false;if(map){if(meMarker)meMarker.remove();meMarker=window.L.marker(st.pos,{interactive:false,icon:window.L.divIcon({className:"",iconSize:[30,30],html:'<div class="mepin"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 3 3 10.500l7.500 3L13.500 21z"/></svg></div>'})}).addTo(map);const near=S.filter(s=>st.fuel==="all"||s.f.includes(st.fuel)).map(s=>[km(la,lo,s.la,s.lo),s]).sort((a,b)=>a[0]-b[0]).slice(0,4).filter(x=>x[0]<60);
if(near.length)map.fitBounds([st.pos,...near.map(x=>[x[1].la,x[1].lo])],{padding:[30,30],maxZoom:15,animate:false});else map.setView(st.pos,14,{animate:false})}render()};
const wait=on=>{for(const e of document.querySelectorAll("#loc,.gl"))e.classList.toggle("lwt",on)},end=f=>(...a)=>{wait(false);f(...a)};
// GPS bino ichida javob bermasa, taxminiy (Wi-Fi) joylashuv olinadi. Ruxsat berilmagan bo'lsa, qayta so'ralmaydi.
const ask=(hi,no)=>navigator.geolocation.getCurrentPosition(end(p=>got(p.coords.latitude,p.coords.longitude)),no,{timeout:hi?8000:10000,maximumAge:60000,enableHighAccuracy:hi});
const geo=()=>{if(!navigator.geolocation)return bad();wait(true);ask(true,e=>e.code===1?end(bad)():ask(false,end(bad)))};
const m=tg&&tg.initData&&tg.isVersionAtLeast("8.0")&&tg.LocationManager;if(!m)return geo();
const go=()=>m.getLocation(l=>l?got(l.latitude,l.longitude):geo());m.isInited?go():m.init(go)}
document.addEventListener("keydown",e=>{if(langOpen()&&e.target.closest&&e.target.closest("#lang")){const b=[...document.querySelectorAll("#lml button")],i=b.indexOf(document.activeElement);if(e.key==="Escape"||e.key==="Tab"){if(e.key==="Escape")e.preventDefault();langToggle(false,e.key==="Escape");return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const n=b[(i+(e.key==="ArrowDown"?1:b.length-1))%b.length];if(n)n.focus();return}if(e.key==="Home"||e.key==="End"){e.preventDefault();b[e.key==="Home"?0:b.length-1].focus();return}}if(e.key==="Escape"&&st.sel)closeSheet();if(e.key==="Enter"&&e.target.matches("li.st"))sheet(e.target.dataset.s)});
$("#dist").addEventListener("change",e=>{const v=e.target.value;if(v.startsWith("cc:")){setCc(v.slice(3));return}noFind();tumans();area()});$("#tum").addEventListener("change",()=>{noFind();area()});

let fh;$("#find").addEventListener("input",e=>{clearTimeout(fh);fh=setTimeout(()=>{st.find=e.target.value;findPlace()},350)});
$("#find").addEventListener("keydown",e=>{if(e.key!=="Enter")return;clearTimeout(fh);st.find=e.target.value;findPlace();e.target.blur();if(st.plc)return;const f=document.querySelector("li.st");if(f&&st.find.trim()&&map){const s=SI.get(f.dataset.s);map.setView([s.la,s.lo],15);pop(s)}});
$("#rad").addEventListener("change",e=>{st.rad=+e.target.value;if(st.rad&&!st.pos)locate();render()});
// ---- Xarita (Leaflet + OpenStreetMap) ----
function initMap(){const Lf=window.L;if(!Lf||!Lf.map)return;
pinClass(Lf);map=Lf.map("map",{renderer:Lf.canvas({padding:.5}),zoomControl:true,attributionControl:true}).setView(CEN(),12);{const G=Lf.control({position:"topleft"});G.onAdd=()=>{const d=Lf.DomUtil.create("div","leaflet-bar"),a=Lf.DomUtil.create("a","gl",d);a.href="#";a.setAttribute("role","button");a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6.500"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/><path d="M12 2v3.500M12 18.500V22M2 12h3.500M18.500 12H22"/></svg>';a.title=T_().near;a.setAttribute("aria-label",T_().near);Lf.DomEvent.disableClickPropagation(d);a.onclick=e=>{e.preventDefault();$("#loc").click()};return d};G.addTo(map);const F=Lf.control({position:"topright"});F.onAdd=()=>{const d=Lf.DomUtil.create("div","leaflet-bar"),b=Lf.DomUtil.create("a","gl fsb",d);b.href="#";b.setAttribute("role","button");Lf.DomEvent.disableClickPropagation(d);b.onclick=e=>{e.preventDefault();full(!document.body.classList.contains("mapfs"))};return d};F.addTo(map);full(false)}
const tiles=Lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,updateWhenIdle:false,keepBuffer:3,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
let tileErr=0;tiles.on("tileerror",e=>{const i=e.tile,u=i.src;if(!i.again){i.again=1;setTimeout(()=>{if(i.isConnected)i.src=u},1500)}else if(++tileErr===4)toast(T_().mapOff)}); // internet uzilib qolsa, kvadrat bir marta qayta so'raladi
layer=Lf.layerGroup().addTo(map);
let h;map.on("movestart",()=>clearTimeout(h));map.on("moveend",()=>{clearTimeout(h);h=setTimeout(render,120)})}
// Xaritani butun ekranga ochish. Yoqilg'i tugmalari tepada qoladi, pastdagi menyu bosilsa yopiladi.
const FS={uz:["Xaritani kattalashtirish","Xaritani kichraytirish"],ru:["Развернуть карту","Свернуть карту"],en:["Full-screen map","Exit full screen"],ky:["Картаны чоңойтуу","Картаны кичирейтүү"],kk:["Картаны үлкейту","Картаны кішірейту"],tg:["Харитаро калон кардан","Харитаро хурд кардан"]};
function full(on){const b=document.querySelector(".fsb"),was=document.body.classList.contains("mapfs"),t=(FS[st.lang]||FS.uz)[on?1:0];document.body.classList.toggle("mapfs",on);if(b){b.title=t;b.setAttribute("aria-label",t);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="${on?"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5":"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"}"/></svg>`}
if(on!==was){map.invalidateSize({animate:false});render()}}
document.addEventListener("click",e=>{if(document.body.classList.contains("mapfs")&&e.target.closest("#nav"))full(false)},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!st.sel&&document.body.classList.contains("mapfs"))full(false)});
function setStations(rows){S=rows.filter(r=>st.all||(r[9]||"uz")===st.cc).map(r=>({id:r[0],n:r[1],la:r[2],lo:r[3],f:(r[4]||[]).filter(f=>FUELS.includes(f)),b:r[5]||"",a:r[6]||"",c:r[7]||"",pl:r[8]||"",cc:r[9]||"uz"}));SI.clear();for(const s of S)SI.set(s.id,s);
pins();st.load="ok";render()}
function pins(){if(layer){layer.clearLayers();drawn="";MK.clear();for(const s of S){const m=new Pin([s.la,s.lo],{radius:9});m.on("click",()=>pop(s));MK.set(s.id,m)}}}
// Zaryadlash joylari bazada hali bo'lmasa, server ularni OpenStreetMap'dan yuklab oladi
// Hozirgi ro'yxatga yangi qatorlarni qo'shadi (zaryadlash va Qirg'iziston bir vaqtda kelsa ham biri ikkinchisini o'chirmaydi)
function addRows(add){const h=new Set(S.map(x=>x.id));setStations(S.map(x=>[x.id,x.n,x.la,x.lo,x.f,x.b,x.a,x.c,x.pl].concat(x.cc!=="uz"?[x.cc]:[])).concat(add.filter(r=>!h.has(r[0]))))}
async function needEv(rows){if(rows.some(r=>r[4]&&r[4].includes("ev")&&/^[nwr]/.test(r[0])))return;try{const j=await(await fetch("/api/stations?load=ev")).json();if(j.s&&j.s.length)addRows(j.s)}catch(e){}}
// Xaritadan joy tanlash
function pick(cb){const t=T_(),m=$("#map");if(!map)return cb(null);scrollTo(0,0);m.scrollIntoView({block:"center"});if(st.pos)map.setView(st.pos,17,{animate:false});else if(map.getZoom()<14)map.setZoom(14,{animate:false});const c=document.createElement("div");c.id="pkc";c.innerHTML=ic("pin");m.append(c);const b=document.createElement("div");b.id="pkb";b.innerHTML=`<p>${t.pkT}</p><button class="btn">${t.pkN}</button><button class="btn y">${t.pkY}</button>`;document.body.append(b);const [n,y]=b.querySelectorAll("button"),end=v=>{c.remove();b.remove();cb(v)};n.onclick=()=>end(null);y.onclick=()=>{const p=map.getCenter();end([+p.lat.toFixed(6),+p.lng.toFixed(6)])};y.focus({preventScroll:true})}
function setCc(c){if(c!=="kg"&&c!=="uz")return;st.cc=c;LS.set("bk_cc",c);window.BKHero&&BKHero(c);st.pos=null;if(typeof meMarker!=="undefined"&&meMarker){meMarker.remove();meMarker=null}$("#dist").value="";staticText();tumans();if(map)map.setView(CEN(),12,{animate:false});loadStations()}
async function loadStations(){st.load="loading";render();
// Admin xaritada hamma davlat shoxobchalarini birga ko'radi. Oddiy foydalanuvchi faqat o'z davlatinikini.
if(st.all){try{const L=await Promise.all(["uz","kg"].map(c=>fetch("/api/stations?cc="+c).then(r=>r.ok?r.json():{s:[]}).catch(()=>({s:[]})))),rows=L.flatMap(j=>j&&j.s||[]);if(rows.length){setStations(rows);needEv(rows);return}}catch(e){}}
const was=st.all;try{const r=await fetch("/api/stations?cc="+st.cc);if(r.ok){const j=await r.json();if(st.all&&!was)return;if(j&&j.s&&j.s.length){setStations(j.s);if(st.cc==="uz")needEv(j.s);return}if(st.cc!=="uz"&&j&&j.s){setStations([]);toast(T_().kgNone);return}}}catch(e){}
if(st.cc!=="uz"){st.load="fail";render();return} // OpenStreetMap'dan to'g'ridan-to'g'ri olish faqat O'zbekiston uchun
const c=LS.get("bk_osm2",null);if(c&&c.s&&c.s.length&&Date.now()-c.at<7*864e5){setStations(c.s);return}
try{const rows=await window.BakdoshOSM.fetchLive();if(!rows.length)throw 0;LS.set("bk_osm2",{at:Date.now(),s:rows});setStations(rows)}
catch(e){if(c&&c.s&&c.s.length){setStations(c.s);return}st.load="fail";render()}}

function tgInit(){const tg=window.Telegram&&window.Telegram.WebApp;if(!tg||tgInit.done)return;tgInit.done=true;
try{tg.ready();tg.expand();if(tg.isVersionAtLeast&&tg.isVersionAtLeast("7.7"))tg.disableVerticalSwipes(); // aks holda xarita pastga surilsa, Telegram ilovani yopib yuboradi
if(tg.colorScheme&&!LS.get("bk_theme",null))document.documentElement.dataset.theme=tg.colorScheme;theme();if(tg.BackButton)tg.BackButton.onClick(closeSheet);
const u=tg.initDataUnsafe&&tg.initDataUnsafe.user;if(u&&!db){st.uid="tg"+u.id;LS.set("bk_uid",st.uid)}
if(u&&!LS.get("bk_lang",null)&&!/[?&]l=/.test(location.search)){const l=pickLang(u.language_code);if(l&&l!==st.lang){st.lang=l;staticText();render();if(BK.onLang)BK.onLang()}}}catch(e){}}
window.addEventListener("load",tgInit);
// cabinet.js uchun ko'prik
// Statistika faqat foydalanuvchi turgan davlat bo'yicha (so'm va som aralashmasin)
const ccHere=()=>st.cc;
const statsData=()=>{const cc=ccHere();return FUELS.map(f=>{const a=S.filter(s=>s.cc===cc).map(s=>price(s.id,f)).filter(Boolean).sort((x,y)=>(y.v==="ok")-(x.v==="ok")||x.p-y.p),k=a.map(p=>p.p).sort((x,y)=>x-y);return a.length?{f,n:a.length,med:k[Math.floor((k.length-1)/2)],lo:k[0],hi:k[k.length-1],best:a.slice(0,3),cc}:null}).filter(Boolean)};
const at0=()=>st.pos||viewCenter();
const BK=window.BK={vow,raw:{all:()=>S,get:id=>SI.get(id),name:sname,price,km,center:at0,fuels:FUELS,toast,status:(id,f)=>{const z=status(id,f);return z.at?stx(z.k,f)+(soft(z)?"? · "+T_().unv:"")+" · "+ago(z.at):""}},pick,dark,here:()=>!!st.pos,
 near:f=>{const c=at0();return S.filter(s=>s.f.includes(f)||status(s.id,f).k==="go").map(s=>({id:s.id,la:s.la,lo:s.lo,name:sname(s),km:km(c[0],c[1],s.la,s.lo)})).sort((a,b)=>a.km-b.km).slice(0,10).map(x=>{const z=status(x.id,f);return{...x,k:z.k,txt:z.at?stx(z.k,f)+" · "+ago(z.at):""}})},stats:statsData,top:i=>T_().top[i],st,esc,toast,haptic,render,sheet:id=>sheet(id),close:closeSheet,fuel:f=>T_().fuel[f],station:id=>{const s=SI.get(id);return s&&{name:sname(s),sub:[s.a,s.c].filter(Boolean).join(", ")||s.f.map(fuelName).join(", ")}}};
// trassa.js uchun: tarjimalar va holat, narx yozish
Object.assign(BK.raw,{ago,tr:T_,report,setPrice});
// Kabinet profilni olgach chaqiradi: admin bo'lsa xarita hamma davlat shoxobchalarini ko'rsatadi
BK.onMe=j=>{if(j&&j.admin&&!st.all){st.all=true;loadStations()}};
staticText();theme();render();loadStations();document.addEventListener("DOMContentLoaded",()=>{initMap();if(S.length){pins();render()}});setInterval(render,60000);
function live(d){db=d;st.db=st.got=true;staticText();const since=Date.now()-6*3600e3,psince=Date.now()-14*864e5;
d.collection("reports").where("at",">",since).onSnapshot(s=>{st.reports=s.docs.map(x=>x.data());render()},()=>toast(T_().loadErr));
d.collection("prices").where("at",">",psince).onSnapshot(s=>{st.prices=s.docs.map(x=>x.data());render()},()=>{});
d.collection("confirms").where("at",">",psince).onSnapshot(s=>{st.confirms=s.docs.map(x=>x.data());render()},()=>{})}
// ---- Umumiy baza: /api/data (Vercel + Postgres) ----
async function connect(){
const call=async(body)=>{const r=await fetch("/api/data",body&&{method:"POST",headers:{"Content-Type":"application/json","X-Init-Data":cloud.init},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(BKI.err(j.error,st.lang)||r.status),{code:j.code});return j};
const K=["reports","prices","confirms"],mine=[];
const apply=j=>{const cut=Date.now()-6e4;for(const k of K){const have=new Set(j[k].map(x=>x.id));st[k]=j[k].concat(mine.filter(m=>m.kind===k&&m.seen>cut&&!have.has(m.doc.id)).map(m=>m.doc))}render()};
const ready=document.readyState==="complete"?0:new Promise(r=>window.addEventListener("load",r));
const first=await call();st.got=1;apply(first);await ready;setTimeout(()=>call().then(apply).catch(()=>{}),4000);
cloud={init:(window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData)||"",me:false,points:0,
 async watch(sid,fuel,on){try{await call({kind:"watch",sid,fuel,on,lang:st.lang});if(on){toast(T_().alertSet);if(BK.push)BK.push();try{window.Telegram.WebApp.requestWriteAccess()}catch(e){}}}catch(e){st.subs[sid+"|"+fuel]=!on;LS.set("bk_subs",st.subs);toast(T_().saveErr);render()}}};
db={doc:p=>({set:async o=>{if(st.busy)return;st.busy=true;try{const kind=p.split("/")[0],pos=await spot(),j=await call({kind,...o,pos});mine.push({kind,doc:j.doc,seen:Date.now()});(st.mine||(st.mine=new Set())).add(j.doc.id);if(!st[kind].some(x=>x.id===j.doc.id))st[kind].push(j.doc);cloud.points=j.points;render();haptic("success");toast(kind==="confirms"?T_().thanks2:j.doc.geo?T_().tOn:j.doc.adm?T_().tAd:T_().tOff)}finally{st.busy=false}}})};
st.db=true;staticText();render();
cloud.hello=async()=>{cloud.me=false;st.mine=null;if(cloud.init||BK.web&&BK.web())try{const m=await call({kind:"me"});cloud.me=true;cloud.points=m.points;st.mine=new Set(m.mine||[]);st.subs=Object.fromEntries(m.subs.map(k=>[k,true]))}catch(e){}render()};BK.hello=()=>cloud.hello();await cloud.hello();
setInterval(()=>{if(!document.hidden)call().then(apply).catch(()=>{})},20000)}
if(window.claude&&window.claude.use){window.claude.use("db").then(async d=>{if(!d)return;try{const u=await window.claude.use("user");const id=u&&await u.id();if(id)st.uid=id}catch(e){}live(d)}).catch(()=>{})}
else connect().catch(()=>{st.got=1;$("#mode").textContent=T_().noDb;render()});
}
