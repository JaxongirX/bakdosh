/* Shoxobcha nomi va tarmog'idan ma'lum bo'ladigan narsalar. Sayt ham, server ham shu fayldan foydalanadi. Bazani o'zgartirmaydi, o'qiyotganda qo'shiladi.
   - fuels(): turi yozilmagan shoxobchaga nomi (masalan "Пропан") yoki Toshkentdagi tarmog'i bo'yicha yoqilg'i turini beradi
   - skip(): haydovchilarga kerak emas (qishloq xo'jaligi texnikasi uchun yoki yopilgan)
   - ref(): tarmoqning Toshkentdagi narxi. Haydovchi narx yozmagan bo'lsagina, "tarmoq narxi" deb alohida ko'rsatiladi
   NARXNI YANGILASH: REF.at va NET dagi sonlarni o'zgartiring. REF.days kundan keyin eskirgan narx o'zi yashirinadi. */
globalThis.BKN = (() => {
  const REF = { at: Date.UTC(2026, 11, 11), days: 30, src: "Golden Pages", url: "https://www.goldenpages.uz/benzin-cena/" };
  // [nomi, belgisi, narxlar]. ai92: [mahalliy, import]
  const NET = [
    ["Carvon", /carvon|карвон|\bung\b|uz ?gaz ?oil|узгаз ?о[ий]л|uzbe[kc] ?neft|узбекнефт|o.zbekneft|uzneftegaz|узнефтегаз/i, { ai92: [12900, 16400], ai95: [19500], diesel: [18500] }],
    ["Mustang", /mustang|мустанг/i, { ai92: [13500, 16400], ai95: [20000], diesel: [15600] }],
    ["Intrans", /intrans|интранс/i, { ai92: [13500, 17000], ai95: [19800] }],
    ["Poytaht Oil", /poyta[hx]t|пойтахт/i, { ai92: [13500, 16400], ai95: [17500] }],
    ["DP", /(^|\| )dp( |$)/i, { ai92: [13000], ai95: [16000], diesel: [16500] }],
    ["IBR", /\bibr\b/i, { ai92: [13500, 16500], ai95: [19200] }],
    ["Uzmaxoil", /uz ?max ?oil/i, { ai92: [12300, 16500], ai95: [19000], diesel: [17300] }],
    ["Tatneft", /tatneft|татнефт/i, null],
    ["Lukoil", /lukoil|лукойл/i, null],
  ];
  const text = (n, b) => (n || "") + " | " + (b || "");
  const tash = (la, lo) => la > 41.16 && la < 41.43 && lo > 69.08 && lo < 69.42; // Toshkent shahri atrofi
  const net = (n, b, la, lo) => tash(la, lo) ? NET.find(x => x[1].test(text(n, b))) : undefined;
  const NAME = [["propan", /пропан|propan|prapan|(^|[^а-я])сувг|\blpg\b/i], ["metan", /метан|metan|\bmeton\b|агнкс|agnks|agtk[cs]h/i], ["ai80", /(аи|ai)[- ]?80/i], ["ai92", /бензин|benzin|(аи|ai)[- ]?92/i], ["ai95", /(аи|ai)[- ]?95/i], ["diesel", /дизел|dizel|diesel|солярк/i]];
  function fuels(n, b, la, lo) {
    const t = text(n, b); let f = NAME.filter(x => x[1].test(t)).map(x => x[0]);
    if (f.includes("ai80") && !/92/.test(t)) f = f.filter(x => x !== "ai92");
    if (!f.length && net(n, b, la, lo)) f = ["ai92", "ai95"];
    return f;
  }
  const skip = (n, b) => /сельхоз|сельскохоз|не работает|ishlamaydi|закрыт[ао]?(\s|$)/i.test(text(n, b));
  const ref = (n, b, la, lo, f, now = Date.now()) => {
    if (now - REF.at > REF.days * 864e5) return null;
    const x = net(n, b, la, lo), p = x && x[2] && x[2][f];
    return p ? { net: x[0], p, at: REF.at, src: REF.src, url: REF.url } : null;
  };
  return { fuels, skip, ref, net };
})();
