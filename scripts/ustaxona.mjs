// Ustaxona va shinomontajlarni OpenStreetMap'dan olib, ustaxona.json ga yozadi: node scripts/ustaxona.mjs
// Qator: [nomi, kenglik, uzunlik, 1 = shinomontaj / 0 = ustaxona, telefon, manzil]
import { writeFile } from "node:fs/promises";
const K = "https://www.openstreetmap.org/wiki/Key:", key = (k, v) => `OPTIONAL { ?o <${K}${k}> ?${v} }`;
const query = `PREFIX geo: <http://www.opengis.net/ont/geosparql#> PREFIX geof: <http://www.opengis.net/def/function/geosparql/>
SELECT ?o ?kind (geof:centroid(?g) AS ?w) ?name ?phone ?phone2 ?street ?house WHERE { VALUES ?kind { "car_repair" "tyres" } VALUES ?land { <https://www.openstreetmap.org/relation/196240> <https://www.openstreetmap.org/relation/178009> }
 ?land geo:hasGeometry/geo:asWKT ?a . ?o <${K}shop> ?kind . ?o geo:hasGeometry/geo:asWKT ?g . FILTER(geof:sfContains(?a,?g))
 ${key("name", "name")} ${key("phone", "phone")} ${key("contact:phone", "phone2")} ${key("addr:street", "street")} ${key("addr:housenumber", "house")} }`;
const r = await fetch("https://qlever.dev/api/osm-planet", { method: "POST", body: new URLSearchParams({ query }), headers: { Accept: "application/sparql-results+json" } });
if (!r.ok) throw new Error("QLever " + r.status + " " + (await r.text()).slice(0, 300));
const by = new Map();
for (const b of (await r.json()).results.bindings) {
  const p = /POINT\s*\(([-\d.]+) ([-\d.]+)\)/i.exec(b.w.value), v = k => b[k]?.value.trim() || "";
  if (p && !by.has(b.o.value)) by.set(b.o.value, [v("name").slice(0, 80), +(+p[2]).toFixed(5), +(+p[1]).toFixed(5), v("kind") === "tyres" ? 1 : 0, (v("phone") || v("phone2")).split(/[;,]/)[0].trim(), [v("street"), v("house")].filter(Boolean).join(" ").slice(0, 80)]);
}
const s = [...by.values()].sort((a, b) => a[1] - b[1] || a[2] - b[2]);
if (s.length < 50) throw new Error("Juda kam: " + s.length);
await writeFile(new URL("../ustaxona.json", import.meta.url), JSON.stringify({ src: "© OpenStreetMap contributors, ODbL", at: new Date().toISOString().slice(0, 10), s }).replaceAll("],[", "],\n[") + "\n");
console.log(s.length, "ta joy,", s.filter(x => x[3]).length, "tasi shinomontaj,", s.filter(x => x[4]).length, "tasida telefon");
