/* Bakdosh: OpenStreetMap ma'lumotini ilova formatiga o'tkazish.
   Ma'lumot © OpenStreetMap ishtirokchilari, ODbL litsenziyasi. */
(function(root){
const BBOX_TASHKENT=[41.15,69.05,41.45,69.50];
// Butun O'zbekiston bo'yicha amenity=fuel (OpenStreetMap). bbox berilsa, faqat o'sha hudud.
const query=bbox=>bbox?`[out:json][timeout:60];(node["amenity"="fuel"](${bbox});way["amenity"="fuel"](${bbox}););out center tags;`
 :`[out:json][timeout:90];area["ISO3166-1"="UZ"][admin_level=2]->.a;(node["amenity"="fuel"](area.a);way["amenity"="fuel"](area.a););out center tags;`;
const MIRRORS=["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://overpass.private.coffee/api/interpreter"];
const yes=v=>v&&v!=="no";
function fuelsOf(t){const f=[];const nm=[t.name,t["name:ru"],t["name:uz"],t.brand,t.operator,t.description].filter(Boolean).join(" ").toLowerCase();
 const cng=t["fuel:cng"],lpg=t["fuel:lpg"],metan=/метан|metan|агнкс|агнск|agnks|\bcng\b|компрессор/.test(nm);
 // "gaz zapravka" va "АГЗС" ko'pincha metanga ham aytiladi: nomida metan bo'lsa, propan deb hisoblanmaydi.
 // "УзбекНефтеГаз заправка" esa kompaniya nomi, gaz turi emas.
 const propan=/пропан|propan|\blpg\b/.test(nm)||(!metan&&!yes(cng)&&(/агзс|agzs/.test(nm)||/(^|[^а-яa-z])газ[оo]?.?заправ/.test(nm)));
 if(yes(cng)||(cng!=="no"&&metan))f.push("metan");
 if(yes(lpg)||(lpg!=="no"&&propan))f.push("propan");
 if(yes(t["fuel:octane_80"]))f.push("ai80");
 if(yes(t["fuel:octane_91"])||yes(t["fuel:octane_92"]))f.push("ai92");
 if(yes(t["fuel:octane_95"]))f.push("ai95");
 if(yes(t["fuel:diesel"]))f.push("diesel");
 return f}
function convert(json){const out=[],seen=new Set();for(const e of (json&&json.elements)||[]){const la=e.lat!=null?e.lat:e.center&&e.center.lat,lo=e.lon!=null?e.lon:e.center&&e.center.lon;if(la==null||lo==null)continue;
 const id=(e.type==="way"?"w":e.type==="relation"?"r":"n")+e.id;if(seen.has(id))continue;seen.add(id);const t=e.tags||{};
 const name=t.name||t["name:uz"]||t["name:ru"]||t["name:en"]||"";const brand=t.brand||t.operator||"";
 const addr=[t["addr:street"],t["addr:housenumber"]].filter(Boolean).join(" ");const city=t["addr:city"]||"";
 out.push([id,name,+la.toFixed(6),+lo.toFixed(6),fuelsOf(t),brand,addr,city])}
 return out}
// 1-manba: QLever (OpenStreetMap'ning to'liq nusxasi). Overpass zaxirada turadi.
const KEYS=["name","name:uz","name:ru","name:en","brand","operator","description","addr:street","addr:housenumber","addr:city","fuel:cng","fuel:lpg","fuel:octane_80","fuel:octane_91","fuel:octane_92","fuel:octane_95","fuel:diesel"];
const SPARQL=`PREFIX k: <https://www.openstreetmap.org/wiki/Key:>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX geof: <http://www.opengis.net/def/function/geosparql/>
SELECT ?s (geof:centroid(?w) AS ?c) ?p ?o WHERE {
 <https://www.openstreetmap.org/relation/196240> geo:hasGeometry/geo:asWKT ?a .
 ?s k:amenity "fuel" . ?s geo:hasGeometry/geo:asWKT ?w . FILTER(geof:sfContains(?a,?w))
 OPTIONAL { VALUES ?p { ${KEYS.map(k=>"<https://www.openstreetmap.org/wiki/Key:"+k+">").join(" ")} } ?s ?p ?o }
}`;
function fromSparql(j){const by=new Map();for(const b of j.results.bindings){const u=/\/(node|way|relation)\/(\d+)$/.exec(b.s.value),c=/POINT\s*\(([-\d.]+) ([-\d.]+)\)/i.exec(b.c&&b.c.value||"");if(!u||!c)continue;
 let e=by.get(b.s.value);if(!e)by.set(b.s.value,e={type:u[1],id:u[2],lat:+c[2],lon:+c[1],tags:{}});if(b.p&&b.o)e.tags[b.p.value.split("Key:")[1]]=b.o.value}
 return convert({elements:[...by.values()]})}
async function fetchQlever(){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);try{const r=await fetch("https://qlever.dev/api/osm-planet",{method:"POST",body:new URLSearchParams({query:SPARQL}),headers:{Accept:"application/sparql-results+json"},signal:ac.signal});
 if(!r.ok)throw new Error("QLever "+r.status);const rows=fromSparql(await r.json());if(rows.length<500)throw new Error("QLever: "+rows.length);return rows}finally{clearTimeout(tm)}}
async function fetchLive(bbox){let last;if(!bbox)try{return await fetchQlever()}catch(e){last=e}for(const u of MIRRORS){try{const ac=typeof AbortController!=="undefined"?new AbortController():null;const tm=ac&&setTimeout(()=>ac.abort(),40000);const r=await fetch(u,{method:"POST",body:"data="+encodeURIComponent(query(bbox)),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:ac&&ac.signal});if(tm)clearTimeout(tm);if(!r.ok)throw new Error(r.status);return convert(await r.json())}catch(e){last=e}}throw last}
const api={fetchQlever,fromSparql,convert,fetchLive,query,BBOX_TASHKENT};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.BakdoshOSM=api;
})(globalThis);
