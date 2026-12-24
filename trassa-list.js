// Asosiy trassalar ro'yxati va shahar nomlari. Sayt (trassa.js), bot (lib/trassa.js) va scripts/trassa.mjs shu bitta fayldan foydalanadi.
// Trassa qo'shish: shu yerga yozing, yangi shahar bo'lsa nuqtasini scripts/trassa.mjs ga qo'shing va `node scripts/trassa.mjs` ni ishga tushiring.
globalThis.BKTR = (() => {
  // [id, davlat, shaharlar ketma-ketligi]
  const ROUTES = [
    ["tas-sam", "uz", ["tas", "gul", "jiz", "sam"]],
    ["tas-far", "uz", ["tas", "ang", "koq", "far"]],
    ["tas-and", "uz", ["tas", "ang", "koq", "and"]],
    ["tas-nam", "uz", ["tas", "ang", "nam"]],
    ["sam-bux", "uz", ["sam", "nav", "bux"]],
    ["sam-qar", "uz", ["sam", "qar"]],
    ["sam-ter", "uz", ["sam", "shb", "guz", "ter"]],
    ["qar-ter", "uz", ["qar", "guz", "ter"]],
    ["bux-qar", "uz", ["bux", "qar"]],
    ["bux-urg", "uz", ["bux", "urg"]],
    ["urg-nuk", "uz", ["urg", "nuk"]],
    ["nuk-qon", "uz", ["nuk", "qon"]],
    ["bis-osh", "kg", ["bis", "tok", "jal", "osh"]],
    ["bis-krk", "kg", ["bis", "bal", "krk"]],
  ];
  const L = ["uz", "ru", "en", "ky", "kk", "tg"];
  const CITY = {
    tas: ["Toshkent", "Ташкент", "Tashkent", "Ташкент", "Ташкент", "Тошканд"],
    gul: ["Guliston", "Гулистан", "Guliston", "Гүлистан", "Гүлстан", "Гулистон"],
    jiz: ["Jizzax", "Джизак", "Jizzakh", "Жызак", "Жызақ", "Ҷиззах"],
    sam: ["Samarqand", "Самарканд", "Samarkand", "Самарканд", "Самарқан", "Самарқанд"],
    nav: ["Navoiy", "Навои", "Navoi", "Навои", "Науаи", "Навоӣ"],
    bux: ["Buxoro", "Бухара", "Bukhara", "Бухара", "Бұхара", "Бухоро"],
    qar: ["Qarshi", "Карши", "Karshi", "Карши", "Қаршы", "Қаршӣ"],
    shb: ["Shahrisabz", "Шахрисабз", "Shahrisabz", "Шахрисабз", "Шахрисабз", "Шаҳрисабз"],
    guz: ["G'uzor", "Гузар", "Guzar", "Гузар", "Гузар", "Ғузор"],
    ter: ["Termiz", "Термез", "Termez", "Термез", "Термез", "Тирмиз"],
    urg: ["Urganch", "Ургенч", "Urgench", "Үргөнч", "Үргеніш", "Урганҷ"],
    nuk: ["Nukus", "Нукус", "Nukus", "Нукус", "Нөкіс", "Нукус"],
    qon: ["Qo'ng'irot", "Кунград", "Kungrad", "Коңурат", "Қоңырат", "Қӯнғирот"],
    ang: ["Angren", "Ангрен", "Angren", "Ангрен", "Ангрен", "Ангрен"],
    koq: ["Qo'qon", "Коканд", "Kokand", "Кокон", "Қоқан", "Хӯқанд"],
    far: ["Farg'ona", "Фергана", "Fergana", "Фергана", "Ферғана", "Фарғона"],
    and: ["Andijon", "Андижан", "Andijan", "Анжиян", "Әндіжан", "Андиҷон"],
    nam: ["Namangan", "Наманган", "Namangan", "Наманган", "Наманган", "Намангон"],
    bis: ["Bishkek", "Бишкек", "Bishkek", "Бишкек", "Бішкек", "Бишкек"],
    bal: ["Baliqchi", "Балыкчы", "Balykchy", "Балыкчы", "Балықшы", "Балиқчӣ"],
    krk: ["Qorako'l", "Каракол", "Karakol", "Каракол", "Қаракөл", "Қарокӯл"],
    osh: ["O'sh", "Ош", "Osh", "Ош", "Ош", "Ӯш"],
    jal: ["Jalolobod", "Джалал-Абад", "Jalal-Abad", "Жалал-Абад", "Жалал-Абад", "Ҷалолобод"],
    tok: ["Toktogul", "Токтогул", "Toktogul", "Токтогул", "Тоқтоғұл", "Тоқтоғул"],
  };
  const city = (k, l) => CITY[k][Math.max(0, L.indexOf(l))];
  return { ROUTES, city };
})();
