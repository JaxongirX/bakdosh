// Ma'lumotga qachon ishonamiz: sayt ham, server ham, bot ham shu bitta fayldan foydalanadi.
// - shoxobchada turib yozilgan (geo) holat va narx -> darhol ishonchli; undan oldin uzoqdan yozilgan holatlardan ustun
// - uzoqdan yozilgan holat -> faqat sariq ("uzoqdan yozilgan, tasdiqlanmagan"). Uzoqdagilar bir-birini tasdiqlay olmaydi:
//   faqat keyin joyida turgan odam tasdiqlasa yoki o'zi ham shuni yozsa ishonchli bo'ladi
// - narx va tasdiq ovozi faqat 300 m ichidan qabul qilinadi (lib/core.js)
// - admin yozgan (adm) -> qayerda turganidan qat'i nazar darhol ishonchli, undan oldingi holat xabarlari hisobga olinmaydi
// - FAR dan oldingi xabarlar eski qoida bilan baholanadi (uzoqdagi 1 odam tasdig'i yetgan); ular 48 soatda o'zi yo'qoladi
// - ishonchli holat 2 soat, tasdiqlanmagani 1 soat "hozirgi" hisoblanadi; ishonchlisi 12 soatgacha och rangda (recent), qolgani 48 soatgacha sariqda
// - elektr zaryadlash: "bor" = ishlayapti, q=0 bo'sh joy bor, q=1..2 hozir band. Bandlik tez o'zgaradi: oxirgi xabar bo'yicha va faqat BUSY davomida ko'rsatiladi, keyin "ishlayapti"ning o'zi qoladi
// - ko'pchilik (kamida 2 kishi) "noto'g'ri" desa -> ko'rsatilmaydi
globalThis.BKT = (() => {
  const HOUR = 36e5, TTL = 14 * 24 * HOUR, FAR = Date.UTC(2026, 11, 20, 10), BUSY = HOUR;
  // Bozordagi narx oralig'i (so'm), 2026-yil dekabr. Undan tashqaridagi narx qabul qilinmaydi va ko'rsatilmaydi. Bozor o'zgarsa, shu yerni yangilang.
  const RANGE = { metan: [4500, 7500], propan: [7000, 16000], ai80: [8000, 15000], ai92: [10000, 20500], ai95: [13000, 25000], diesel: [12000, 23000], ev: [500, 10000] };
  // Qirg'iziston: narx tiyinda saqlanadi (1 som = 100 tiyin), chunki u yerda narx tiyingacha yoziladi (87.90 som).
  // Bishkekdagi chegaralangan narx, 2026-yil sentabr: AI-92 87.90, dizel 99.90, propan 48.80 som. Bozor o'zgarsa, shu yerni yangilang.
  const RANGES = { uz: RANGE, kg: { metan: [2000, 7000], propan: [3000, 8000], ai80: [5000, 11000], ai92: [6000, 12500], ai95: [7000, 14000], diesel: [7000, 14000], ev: [300, 5000] } };
  /** Davlat berilsa, faqat o'sha davlat oralig'i. Berilmasa (eski yozuvlar, umumiy ro'yxat), istalgan davlatnikiga mos kelsa yetadi. */
  const fair = (fuel, p, cc) => (cc ? [RANGES[cc] || RANGE] : Object.values(RANGES)).some(R => { const r = R[fuel]; return !!r && p >= r[0] && p <= r[1]; });
  const range = (fuel, cc) => (RANGES[cc] || RANGE)[fuel];
  /** Narxni ko'rsatish: O'zbekistonda butun so'm (5 900), Qirg'izistonda som va tiyin (87.90). */
  const fmt = (p, cc) => cc === "kg" ? (p / 100).toFixed(2) : Math.round(p).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const CUR = { uz: { uz: "so'm", ru: "сум", en: "UZS", ky: "сум", kk: "сум", tg: "сӯм" }, kg: { uz: "som", ru: "сом", en: "KGS", ky: "сом", kk: "сом", tg: "сом" } };
  const cur = (cc, lang) => (CUR[cc] || CUR.uz)[lang] || (CUR[cc] || CUR.uz).ru;
  /** Haydovchi yozgan narxni o'qiydi. O'zbekistonda "5 900" yoki "5.900" = 5900 so'm. Qirg'izistonda "87.90" yoki "87,9" = 8790 tiyin. Tushunilmasa 0. */
  function parse(v, cc) {
    const x = String(v ?? "").trim();
    if (cc === "kg") {
      const m = /^(\d{1,3})(?:[.,](\d{1,2}))?\s*(?:som|сом|kgs)?$/i.exec(x);
      return m ? Number(m[1]) * 100 + Number((m[2] || "0").padEnd(2, "0")) : 0;
    }
    const m = /^(\d{1,3}(?:[ ., ]\d{3})+|\d+)\s*(?:so['‘’ʻ`]?m|sum|сум)?$/i.exec(x);
    return m ? Number(m[1].replace(/\D/g, "")) : 0;
  }
  let sig = [], memo = new Map();
  /** id -> {v: "ok"|"wait"|"gone", ok, bad} */
  function all(d) {
    const s = [d.reports, d.prices, d.confirms, d.reports.length, d.prices.length, d.confirms.length];
    if (s.every((x, i) => x === sig[i])) return memo;
    const votes = new Map(), twins = new Map(), key = p => p.sid + "|" + p.fuel + "|" + p.p;
    for (const c of d.confirms) { if (!votes.has(c.rid)) votes.set(c.rid, new Map()); votes.get(c.rid).set(c.uid, [c.ok, c.w || 1]); }
    for (const p of d.prices) { const k = key(p); if (!twins.has(k)) twins.set(k, []); twins.get(k).push(p); }
    const rk = r => r.sid + "|" + r.fuel + "|" + r.s;
    for (const r of d.reports) { const k = rk(r); if (!twins.has(k)) twins.set(k, []); twins.get(k).push(r); }
    const against = e => (twins.get(e.sid + "|" + e.fuel + "|" + (e.s === "bor" ? "yoq" : "bor")) || []).some(r => r.uid !== e.uid && Math.abs(r.at - e.at) <= 2 * HOUR); // shu paytda kimdir teskarisini yozgan
    const judge = e => {
      const m = new Map(votes.get(e.id));
      if (e.p) { for (const p of twins.get(key(e))) if (!m.has(p.uid)) m.set(p.uid, [true, p.geo ? 2 : 1]); } // boshqa odam ham shu narxni yozgan
      else if (e.s) for (const r of twins.get(rk(e))) if (!m.has(r.uid) && Math.abs(r.at - e.at) <= 2 * HOUR && (e.at < FAR || r.geo && r.at >= e.at)) m.set(r.uid, [true, r.geo ? 2 : 1]); // boshqa odam ham shu holatni yozgan
      m.delete(e.uid);
      let ok = 0, bad = 0, w = 0;
      for (const [yes, n] of m.values()) if (yes) { ok++; w += n; } else bad++;
      return { v: bad >= 2 && bad > ok ? "gone" : e.geo || e.adm || w >= 2 || (e.s && e.at < FAR && w >= 1 && !bad && !against(e)) ? "ok" : "wait", ok, bad };
    };
    memo = new Map([...d.reports, ...d.prices].map(e => [e.id, judge(e)])); sig = s;
    return memo;
  }
  const of = (d, e) => all(d).get(e.id) || { v: "wait", ok: 0, bad: 0 };
  /** Hozir bormi: yangi xabarlar ko'proq hisoblanadi, 2 soat ichida ishonchlisi bo'lsa faqat ishonchlilar qaraladi. */
  function status(d, sid, fuel, now = Date.now()) {
    let rs = d.reports.filter(r => r.sid === sid && r.fuel === fuel && now - r.at <= 48 * HOUR && r.at - now < 3e5 && of(d, r).v !== "gone");
    const adm = Math.max(0, ...rs.filter(r => r.adm).map(r => r.at)); if (adm) rs = rs.filter(r => r.at >= adm);
    const here = Math.max(0, ...rs.filter(r => r.geo).map(r => r.at)); if (here) rs = rs.filter(r => r.geo || r.adm || r.at >= here); // joyida turgan odamdan oldin uzoqdan yozilganlar hisobga olinmaydi
    const sure = rs.filter(r => of(d, r).v === "ok");
    if (sure.some(r => now - r.at <= 2 * HOUR)) rs = sure;
    if (!rs.length) return { k: "none", at: null, qi: null, v: null };
    let yes = 0, no = 0, last = rs[0]; const q = [0, 0, 0];
    for (const r of rs) {
      const w = 0.5 ** ((now - r.at) / 18e5) * (of(d, r).v === "ok" ? 1 : 0.5) * (1 + Math.min(4, of(d, r).ok) / 2) / (1 + of(d, r).bad);
      if (r.s === "bor") { yes += w; if (r.q >= 0 && r.q <= 2 && r.q !== null) q[r.q] += w; } else no += w;
      if (r.at > last.at) last = r;
    }
    const top = Math.max(...q); let qi = top > 0 ? q.indexOf(top) : null;
    if (fuel === "ev") { const l = rs.filter(r => r.s === "bor" && r.q >= 0 && r.q !== null && now - r.at <= BUSY).sort((a, b) => b.at - a.at)[0]; qi = l ? (l.q ? 2 : 0) : null; }
    let k = yes >= no ? "go" : "no";
    if (k === "go" && qi === 2) k = "wait";
    const won = rs.filter(r => (r.s === "bor") === (k !== "no")), v = won.some(r => of(d, r).v === "ok") ? "ok" : "wait";
    const was = k === "no" ? "no" : "go";
    if (now - last.at > (v === "ok" ? 2 : 1) * HOUR) k = "old";
    const recent = k === "old" && of(d, last).v === "ok" && (last.s === "bor") === (was === "go") && now - last.at <= 12 * HOUR;
    return { k, was, recent, at: last.at, qi: k === "no" || k === "old" && no > yes ? null : qi, v };
  }
  /** Eng oxirgi ishonchli narx; undan keyin yozilgan, hali tasdiqlanmagani `next` da turadi. */
  function price(d, sid, fuel, now = Date.now(), cc = "uz") {
    const a = d.prices.filter(p => p.sid === sid && p.fuel === fuel && fair(fuel, p.p, cc) && now - p.at < TTL && of(d, p).v !== "gone").sort((x, y) => y.at - x.at);
    if (!a.length) return null;
    const full = p => ({ ...p, ...of(d, p), cc }), i = a.findIndex(p => of(d, p).v === "ok"), m = a[Math.max(i, 0)];
    return { ...full(m), next: i > 0 && a[0].p !== m.p ? full(a[0]) : null };
  }
  return { of, status, price, fair, RANGE, RANGES, range, fmt, cur, parse };
})();
