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
 if(yes(t["fuel:cng"])||/метан|metan|агнкс|agnks|\bcng\b|компрессор/.test(nm))f.push("metan");
 if(yes(t["fuel:lpg"])||/пропан|propan|агзс|agzs|\blpg\b|газ.?заправ/.test(nm))f.push("propan");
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
async function fetchLive(bbox){let last;for(const u of MIRRORS){try{const ac=typeof AbortController!=="undefined"?new AbortController():null;const tm=ac&&setTimeout(()=>ac.abort(),100000);const r=await fetch(u,{method:"POST",body:"data="+encodeURIComponent(query(bbox)),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:ac&&ac.signal});if(tm)clearTimeout(tm);if(!r.ok)throw new Error(r.status);return convert(await r.json())}catch(e){last=e}}throw last}
const api={convert,fetchLive,query,BBOX_TASHKENT};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.BakdoshOSM=api;
})(this);
