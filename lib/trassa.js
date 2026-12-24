// Botdagi "Trassa bo'ylab": yo'llar ro'yxati, har biri ilovada o'sha trassani ochadi (trassa.js)
import "../trassa-list.js";
const M = {
  uz: { cmd: "Trassa bo'ylab yoqilg'i", open: "🛣 Trassa bo'ylab yoqilg'i", ask: "🛣 <b>Qaysi yo'lga chiqyapsiz?</b>\n\nYo'l bo'yidagi shoxobchalar ketma-ket chiqadi: yoqilg'i bormi, narxi qancha va qachon yozilgan." },
  ru: { cmd: "Топливо вдоль трассы", open: "🛣 Топливо вдоль трассы", ask: "🛣 <b>По какой трассе едете?</b>\n\nПокажем заправки по порядку: есть ли топливо, сколько стоит и когда это отметили." },
  en: { cmd: "Fuel along a highway", open: "🛣 Fuel along a highway", ask: "🛣 <b>Which highway are you taking?</b>\n\nYou'll see the stations in order: whether there is fuel, what it costs and when that was reported." },
  ky: { cmd: "Трасса боюнча күйүүчү май", open: "🛣 Трасса боюнча күйүүчү май", ask: "🛣 <b>Кайсы жолго чыгасыз?</b>\n\nЖолдогу май куюучу жайлар ирети менен чыгат: күйүүчү май барбы, баасы канча жана качан жазылган." },
  kk: { cmd: "Трасса бойындағы отын", open: "🛣 Трасса бойындағы отын", ask: "🛣 <b>Қай жолға шығасыз?</b>\n\nЖол бойындағы бекеттер ретімен шығады: отын бар ма, бағасы қанша және қашан жазылған." },
  tg: { cmd: "Сӯзишворӣ дар тӯли роҳ", open: "🛣 Сӯзишворӣ дар тӯли роҳ", ask: "🛣 <b>Ба кадом роҳ мебароед?</b>\n\nИстгоҳҳои роҳ бо навбат мебароянд: сӯзишворӣ ҳаст ё не, нархаш чанд ва кай навишта шудааст." },
};
export const label = (l, k) => M[l][k];
/** [matn, tugmalar]. Qirg'iz tilida Qirg'iziston yo'llari birinchi. Havoladagi c= trassa davlatini tanlaydi. */
export function menu(l, origin) {
  const { ROUTES, city } = globalThis.BKTR, first = l === "ky" ? "kg" : "uz";
  const b = [...ROUTES].sort((x, y) => (y[1] === first) - (x[1] === first)).map(([id, cc, via]) => ({ text: `${city(via[0], l)} → ${city(via.at(-1), l)}`, web_app: { url: `${origin}/?go=route&tr=${id}&c=${cc}&l=${l}` } }));
  return [M[l].ask, { inline_keyboard: b.map((_, i) => i % 2 ? null : b.slice(i, i + 2)).filter(Boolean) }];
}
