// Asosiy trassalar chizig'ini (trassa.json) OpenStreetMap yo'llaridan hisoblaydi. Pullik xizmat va kalit kerak emas.
// Ishga tushirish: node scripts/trassa.mjs
// Ma'lumot © OpenStreetMap ishtirokchilari, ODbL. Yo'l qurilsa yoki trassa qo'shilsa, ROUTES ni yangilab qayta ishga tushiring.
import { writeFileSync, existsSync, readFileSync } from "node:fs";

// Shahar nuqtalari: yo'l shu nuqtaga eng yaqin katta yo'ldan boshlanadi
const P = {
  tas: [41.2995, 69.2401], gul: [40.4897, 68.7842], jiz: [40.1158, 67.8422], sam: [39.6542, 66.9597], nav: [40.0844, 65.3792], bux: [39.7747, 64.4286],
  qar: [38.8606, 65.7891], shb: [39.0578, 66.8342], guz: [38.6208, 66.2481], ter: [37.2242, 67.2783], urg: [41.5500, 60.6333], nuk: [42.4600, 59.6166], qon: [43.0433, 58.8394],
  ang: [41.0167, 70.1436], koq: [40.5286, 70.9425], far: [40.3842, 71.7843], and: [40.7821, 72.3442], nam: [40.9983, 71.6726],
  bis: [42.8746, 74.5698], bal: [42.4602, 76.1870], krk: [42.4907, 78.3936], osh: [40.5140, 72.8161], jal: [40.9333, 73.0000], tok: [41.8767, 72.9417],
};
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
const REL = { uz: 196240, kg: 178009 }, KINDS = ["motorway", "trunk", "primary", "trunk_link", "primary_link", "secondary"];
const SLOW = { primary: 1.2, primary_link: 1.2, secondary: 1.5 }; // masofa teng bo'lsa, katta yo'l afzal
const CACHE = process.env.TRASSA_CACHE; // ixtiyoriy: yuklangan yo'llar turadigan papka

async function roads(cc, kind) {
  const file = CACHE && `${CACHE}/${cc}_${kind}.tsv`;
  if (file && existsSync(file)) return readFileSync(file, "utf8");
  const query = `PREFIX k: <https://www.openstreetmap.org/wiki/Key:>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX geof: <http://www.opengis.net/def/function/geosparql/>
SELECT ?s ?w WHERE { <https://www.openstreetmap.org/relation/${REL[cc]}> geo:hasGeometry/geo:asWKT ?a . ?s k:highway "${kind}" . ?s geo:hasGeometry/geo:asWKT ?w . FILTER(geof:sfIntersects(?a,?w)) }`;
  for (let i = 0; ; i++) {
    const r = await fetch("https://qlever.dev/api/osm-planet", { method: "POST", body: new URLSearchParams({ query }), headers: { Accept: "text/tab-separated-values" } });
    if (r.ok) { const t = await r.text(); if (file) writeFileSync(file, t); return t; }
    if (r.status !== 429 || i > 5) throw new Error(`QLever ${r.status} (${cc} ${kind})`);
    await new Promise(z => setTimeout(z, 60000)); // bepul xizmatning vaqt chegarasi
  }
}
const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };

async function graph(cc) {
  const id = new Map(), pts = [], adj = [];
  // QLever bitta nuqtani ikki yo'lda oxirgi xonasi farqli yozishi mumkin (…0143 va …0144), shuning uchun 2e-6 gradusgacha farq bitta nuqta
  const node = (la, lo) => {
    const x = Math.round(la * 1e5), y = Math.round(lo * 1e5);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const n of id.get((x + i) * 1e8 + y + j) || []) if (Math.abs(pts[n][0] - la) < 2e-6 && Math.abs(pts[n][1] - lo) < 2e-6) return n;
    const n = pts.length, k = x * 1e8 + y; id.has(k) ? id.get(k).push(n) : id.set(k, [n]); pts.push([la, lo]); adj.push([]); return n;
  };
  for (const kind of KINDS) for (const line of (await roads(cc, kind)).split("\n")) {
    const m = /(?:LINESTRING\s*\(|POLYGON\s*\(\()([^()]+)\)/i.exec(line); if (!m) continue;
    let prev = -1;
    for (const c of m[1].split(",")) {
      const [lo, la] = c.trim().split(/\s+/).map(Number), n = node(la, lo);
      if (prev >= 0 && prev !== n) { const d = km(pts[prev], pts[n]) * (SLOW[kind] || 1); adj[prev].push([n, d]); adj[n].push([prev, d]); }
      prev = n;
    }
  }
  // Faqat eng katta bog'langan qism: uzilib qolgan bo'laklardan boshlab bo'lmaydi
  const part = new Int32Array(pts.length).fill(-1), size = [];
  for (let i = 0; i < pts.length; i++) if (part[i] < 0) { const p = size.length, st = [i]; part[i] = p; let n = 0; while (st.length) { const u = st.pop(); n++; for (const [v] of adj[u]) if (part[v] < 0) { part[v] = p; st.push(v); } } size.push(n); }
  const main = size.indexOf(Math.max(...size));
  return { pts, adj, near: p => { let b = -1, bd = 1e9; pts.forEach((q, i) => { if (part[i] === main) { const d = km(p, q); if (d < bd) { bd = d; b = i; } } }); if (bd > 6) throw new Error("Yaqinda katta yo'l yo'q: " + p + " " + bd.toFixed(1) + " km"); return b; } };
}
function path({ pts, adj }, a, b) {
  const D = new Float64Array(pts.length).fill(Infinity), from = new Int32Array(pts.length).fill(-1), H = [[0, a]]; D[a] = 0;
  const up = x => { H.push(x); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } };
  const pop = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return t; };
  while (H.length) { const [d, u] = pop(); if (u === b) break; if (d > D[u]) continue; for (const [v, w] of adj[u]) if (d + w < D[v]) { D[v] = d + w; from[v] = u; up([d + w, v]); } }
  if (from[b] < 0) throw new Error("Yo'l topilmadi");
  const out = []; for (let i = b; i >= 0; i = from[i]) out.push(pts[i]);
  return out.reverse();
}
/** Chiziqni soddalashtiradi (Duglas-Peuker), xato ko'pi bilan `tol` km. */
function simplify(l, tol) {
  const keep = new Uint8Array(l.length); keep[0] = keep[l.length - 1] = 1;
  const st = [[0, l.length - 1]], kx = Math.cos(l[0][0] * Math.PI / 180) * 111.32;
  while (st.length) {
    const [a, b] = st.pop(); let m = 0, mi = 0;
    for (let i = a + 1; i < b; i++) { const ax = (l[a][1] - l[i][1]) * kx, ay = (l[a][0] - l[i][0]) * 111.32, dx = (l[b][1] - l[a][1]) * kx, dy = (l[b][0] - l[a][0]) * 111.32, t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(ax + t * dx, ay + t * dy); if (d > m) { m = d; mi = i; } }
    if (m > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return l.filter((_, i) => keep[i]);
}

const G = {}, out = [];
for (const [id, cc, via] of ROUTES) {
  const g = G[cc] ||= await graph(cc), n = via.map(v => g.near(P[v]));
  let l = []; for (let i = 1; i < n.length; i++) l = l.concat(path(g, n[i - 1], n[i]).slice(i > 1 ? 1 : 0));
  // Shahar markaziga kirib-chiqqan joyda chiziq o'z ustidan qaytadi: takrorlangan bo'lakni olib tashlaymiz
  const seen = new Map(), clean = []; for (const p of l) { const k = p.join(); if (seen.has(k)) { while (clean.length > seen.get(k) + 1) seen.delete(clean.pop().join()); continue; } seen.set(k, clean.length); clean.push(p); }
  let len = 0; for (let i = 1; i < clean.length; i++) len += km(clean[i - 1], clean[i]);
  const s = simplify(clean, .04);
  let a = 0, b = 0; const d = []; for (const [la, lo] of s) { const x = Math.round(la * 1e4), y = Math.round(lo * 1e4); d.push(x - a, y - b); a = x; b = y; }
  // Shaharlar yo'l boshidan necha km da
  const cum = [0]; for (let i = 1; i < s.length; i++) cum.push(cum[i - 1] + km(s[i - 1], s[i]));
  const at = via.map((v, i) => { if (!i) return 0; if (i === via.length - 1) return Math.round(len); const q = g.pts[n[i]]; let m = 0; s.forEach((p, j) => { if (km(p, q) < km(s[m], q)) m = j; }); return Math.round(cum[m] * len / cum[cum.length - 1]); });
  out.push({ id, cc, via, at, km: Math.round(len), d });
  console.log(id, Math.round(len) + " km", s.length + " nuqta");
}
writeFileSync(new URL("../trassa.json", import.meta.url), `{"src":"© OpenStreetMap contributors, ODbL","r":[\n${out.map(r => JSON.stringify(r)).join(",\n")}\n]}\n`);
