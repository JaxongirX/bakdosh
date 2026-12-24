// Hamkorlar xaritada: moyka, servis, shinomontaj chegirmasi bilan. Ro'yxat /api/stations?load=partners dan keladi, admin panelda to'ldiriladi.
// Hamkor bo'lmasa, sahifada hech narsa ko'rinmaydi. BKP: boshqa bo'limlar uchun (yaqin servisni ko'rsatish).
{
const BK=window.BK,R=BK.raw,st=BK.st,esc=BK.esc;
const TX={
uz:{t:"Hamkor chegirmalari",all:"Hammasi",k:{wash:"Moyka",service:"Servis",tyre:"Shinomontaj"},n:n=>n+" ta joy",x:"Shoxobchalarga qaytish",off:"Chegirma",deal:"Aksiya",show:"Chegirma olish uchun shu sahifani joyida ko'rsating.",till:d=>d+" gacha",call:"Qo'ng'iroq qilish",hours:"Ish vaqti",tag:"Hamkor",none:"Bunday hamkor topilmadi."},
ru:{t:"Скидки партнёров",all:"Все",k:{wash:"Автомойка",service:"Автосервис",tyre:"Шиномонтаж"},n:n=>"Мест: "+n,x:"Вернуться к заправкам",off:"Скидка",deal:"Акция",show:"Чтобы получить скидку, покажите эту страницу на месте.",till:d=>"до "+d,call:"Позвонить",hours:"Часы работы",tag:"Партнёр",none:"Таких партнёров не нашлось."},
en:{t:"Partner discounts",all:"All",k:{wash:"Car wash",service:"Car service",tyre:"Tyre shop"},n:n=>n===1?"1 place":n+" places",x:"Back to stations",off:"Discount",deal:"Offer",show:"Show this page on site to get the discount.",till:d=>"until "+d,call:"Call",hours:"Opening hours",tag:"Partner",none:"No such partners found."},
ky:{t:"Өнөктөштөрдүн арзандатуулары",all:"Баары",k:{wash:"Автомойка",service:"Автосервис",tyre:"Шиномонтаж"},n:n=>n+" жер",x:"Май куюучу жайларга кайтуу",off:"Арзандатуу",deal:"Акция",show:"Арзандатуу алуу үчүн бул баракты ошол жерде көрсөтүңүз.",till:d=>d+" чейин",call:"Чалуу",hours:"Иш убактысы",tag:"Өнөктөш",none:"Мындай өнөктөш табылган жок."},
kk:{t:"Серіктестер жеңілдіктері",all:"Барлығы",k:{wash:"Автожуу",service:"Автосервис",tyre:"Шиномонтаж"},n:n=>n+" орын",x:"Жанармай бекеттеріне оралу",off:"Жеңілдік",deal:"Акция",show:"Жеңілдік алу үшін осы бетті сол жерде көрсетіңіз.",till:d=>d+" дейін",call:"Қоңырау шалу",hours:"Жұмыс уақыты",tag:"Серіктес",none:"Мұндай серіктес табылмады."},
tg:{t:"Тахфифҳои шарикон",all:"Ҳама",k:{wash:"Мошиншӯӣ",service:"Автосервис",tyre:"Шиномонтаж"},n:n=>n+" ҷой",x:"Бозгашт ба нуқтаҳои сӯзишворӣ",off:"Тахфиф",deal:"Аксия",show:"Барои гирифтани тахфиф ин саҳифаро дар ҷояш нишон диҳед.",till:d=>"то "+d,call:"Занг задан",hours:"Вақти корӣ",tag:"Шарик",none:"Чунин шарик ёфт нашуд."}};
const T=()=>TX[st.lang]||TX.uz;
const KC={wash:"#0b7fab",service:"#3d4a66",tyre:"#8a4b12"},KI={wash:'<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>',service:'<path d="M14.500 6.500a4.500 4.500 0 0 1 5.800-1.200l-3 3 .4 2 2 .4 1.800-1.800a4.500 4.500 0 0 1-6 5.300L8.500 21 3 15.500l6.800-6.800"/>',tyre:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/><path d="M12 3v5.500M12 15.500V21M3 12h5.500M15.500 12H21"/>'},TAG='<path d="M12.500 4H20v7.500L11.500 20a1.500 1.500 0 0 1-2.100 0L4 14.600a1.500 1.500 0 0 1 0-2.100z"/><circle cx="16" cy="8" r="1.300"/>',NEXT='<path d="m9 5 7 7-7 7"/>',BACK='<path d="m15 5-7 7 7 7"/>';
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const css=document.createElement("style");css.textContent=`#pflt{margin-top:10px}#pflt[hidden],#plp[hidden]{display:none}.ptb{display:flex;align-items:center;gap:12px;width:100%;max-width:460px;min-height:54px;padding:7px 14px 7px 8px;border:1px solid var(--rim);border-radius:18px;background:var(--card);box-shadow:var(--sh);text-align:start;cursor:pointer;font-weight:700}.ptb>i{width:40px;height:40px;border-radius:12px;background:var(--g2);color:#fff;display:grid;place-items:center;flex:none}.ptb i svg{width:22px;height:22px}.ptb span{flex:1;line-height:1.25}.ptb small{display:block;font-weight:500;font-size:13px;color:var(--mute)}.ptb>svg{width:18px;height:18px;flex:none;color:var(--mute)}
.pon #flt,.pon .legend,.pon main>.lp:not(#plp){display:none}.pon #pflt .fr{margin-top:0}
.pmk{position:relative;display:grid;place-items:center;width:34px;height:34px}.pmk i{width:34px;height:34px;border-radius:11px;border:2px solid #fff;display:grid;place-items:center;color:#fff;box-shadow:0 2px 7px #141a2e59}.pmk i svg{width:19px;height:19px}.pmk b{position:absolute;top:30px;left:50%;transform:translateX(-50%);background:#c93400;color:#fff;border:1.5px solid #fff;border-radius:8px;padding:0 5px;font:800 11px/15px Onest,OnestF,system-ui,sans-serif;white-space:nowrap}
#plp .th{background:var(--soft)}#plp .th i{width:100%;height:100%;display:grid;place-items:center;color:#fff}#plp .th svg{width:30px;height:30px}#plp .pb{background:var(--L,#ffe9dc)var(--D,#3a2417);color:var(--L,#a83200)var(--D,#ffad7a);text-align:center}#plp .meta p{margin:0;color:var(--ink)}
.ptg{display:inline-block;font-size:12px;font-weight:700;border-radius:7px;padding:2px 8px;background:var(--L,#ffe9dc)var(--D,#3a2417);color:var(--L,#a83200)var(--D,#ffad7a)}.ptd{font-size:34px;line-height:1.1;font-weight:800;color:var(--L,#c93400)var(--D,#ff9a57);margin:4px 0}`;
document.head.append(css);
const bar=document.createElement("div");bar.id="pflt";bar.className="flt";bar.hidden=true;document.querySelector("#flt").after(bar);
const pan=document.createElement("section");pan.id="plp";pan.className="pan lp";pan.hidden=true;document.querySelector("main").append(pan);
let P=[],on=false,kind="",sig="";const MK=new Map();
const here=()=>P.filter(p=>st.all||p.cc===st.cc),day=u=>u.split("-").reverse().join("."),off=p=>p.pct?`−${p.pct}%`:T().deal;
const dist=p=>{const c=R.center();return R.km(c[0],c[1],p.lat,p.lon)},sorted=l=>l.map(p=>({p,d:dist(p)})).sort((a,b)=>a.d-b.d);
const found=()=>{const Q=st.plc?"":st.find.trim().toLowerCase(),t=T();return sorted(here()).filter(({p,d})=>(!kind||p.kind===kind)&&(!st.rad||d<=st.rad)&&(!Q||[p.name,p.addr,p.deal,t.k[p.kind]].join(" ").toLowerCase().includes(Q)))};
/** app.js har render() da chaqiradi: til, davlat, joylashuv yoki qidiruv o'zgarsa ham shu yerda yangilanadi. */
function draw(){const t=T(),H=here();
if(!H.length&&on)turn(false);
bar.hidden=!H.length;if(!H.length){pins([]);return}
const ks=Object.keys(KC).filter(k=>H.some(p=>p.kind===k));if(kind&&!ks.includes(kind))kind="";
html(bar,on?`<div class="fr" role="group" aria-label="${t.t}"><button data-pt="off">${sv(BACK)}${t.x}</button><i></i>${["",...ks].map(k=>`<button data-pk="${k}" aria-pressed="${k===kind}">${sv(k?KI[k]:TAG)}${k?t.k[k]:t.all}</button>`).join("")}</div>`
:`<button class="ptb" data-pt="on"><i>${sv(TAG)}</i><span>${t.t}<small>${ks.map(k=>t.k[k]).join(", ")} · ${t.n(H.length)}</small></span>${sv(NEXT)}</button>`);
if(!on){pins(H);return}
const L=found();pins(L.map(x=>x.p));
html(pan,`<div class="lh"><div><h2>${sv(TAG)}<span>${t.t}</span></h2><span class="sub">${t.n(L.length)}</span></div></div><ul>${L.slice(0,60).map(({p,d})=>{const m=d.toFixed(1)+" km";return`<li class="st" tabindex="0" data-p="${p.id}"><span class="th"><i style="background:${KC[p.kind]}">${sv(KI[p.kind])}</i></span><div class="nm"><b>${esc(p.name)}</b></div><div class="meta"><span class="dm">${m} · </span>${t.k[p.kind]}${p.addr?" · "+esc(p.addr):""}${p.deal?`<p>${esc(p.deal)}</p>`:""}</div><span class="ds">${m}</span><div class="pr"><div class="pb">${off(p)}</div></div><span class="ar">${sv(NEXT)}</span></li>`}).join("")||`<li class="msg">${t.none}</li>`}</ul>`)}
// Bir xil bo'lsa qayta yozilmaydi: render() har daqiqada chaqiriladi, fokus va surish joyi saqlansin
const html=(e,h)=>{if(e.h!==h){e.h=h;e.innerHTML=h}};
/** Belgilar: ro'yxat ochiq bo'lsa hammasi, aks holda faqat yaqinlashtirilganda (uzoqdan shoxobchalarni to'smasin). */
function pins(list){const map=R.map();if(!map)return;const L=on||map.getZoom()>=11?list:[],s=st.lang+L.map(p=>p.id).join();if(s===sig)return;sig=s;for(const m of MK.values())m.remove();MK.clear();
for(const p of L){const m=window.L.marker([p.lat,p.lon],{title:p.name,alt:`${p.name}, ${T().k[p.kind]}, ${off(p)}`,riseOnHover:true,icon:window.L.divIcon({className:"",iconSize:[34,34],html:`<div class="pmk"><i style="background:${KC[p.kind]}">${sv(KI[p.kind])}</i><b>${off(p)}</b></div>`})});m.on("click",()=>open(p.id));m.addTo(map);MK.set(p.id,m)}}
function fit(){const map=R.map(),L=found();if(!map||!L.length)return;const n=L.filter(x=>x.d<=60);map.fitBounds((n.length?n.slice(0,8):L.slice(0,1)).map(x=>[x.p.lat,x.p.lon]),{padding:[50,50],maxZoom:14,animate:false})}
function turn(v){if(on===v)return;on=BK.part.on=v;kind="";document.body.classList.toggle("pon",v);pan.hidden=!v;const map=R.map(),l=R.layer();if(map&&l){map.closePopup();if(v)map.removeLayer(l);else map.addLayer(l)}}
function open(id){const p=P.find(x=>x.id===id);if(!p)return;const t=T();BK.close();const m=R.map();if(m)m.closePopup();
document.querySelector("#sbody").innerHTML=`<div class="sh"><div><div class="nm" id="sname">${esc(p.name)}</div><div class="sub">${t.k[p.kind]}${p.addr?" · "+esc(p.addr):""}</div></div><button class="x" data-close aria-label="${BK.word("close")}">×</button></div>
<div class="card2"><span class="ptg">${t.tag}</span><div class="ptd">${p.pct?`${t.off} ${p.pct}%`:t.deal}</div>${p.deal?`<div>${esc(p.deal)}</div>`:""}${p.until?`<div class="sub">${t.till(day(p.until))}</div>`:""}<p class="hintp">${t.show}</p></div>
${p.hours?`<div class="card2"><div class="lbl">${t.hours}</div><div>${esc(p.hours)}</div></div>`:""}
<div class="links">${p.phone?`<a href="tel:${esc(p.phone)}">📞 ${t.call}</a>`:""}<a href="https://yandex.uz/maps/?rtext=~${p.lat},${p.lon}&rtt=auto" target="_blank" rel="noopener">🧭 Yandex</a><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}" target="_blank" rel="noopener">🧭 Google</a></div>`;
const s=document.querySelector("#sheet");s.scrollTop=0;s.classList.add("on");s.querySelector(".x").focus();try{const w=window.Telegram.WebApp;if(w.BackButton)w.BackButton.show()}catch(e){}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pt],[data-pk],[data-p]");if(b){if(b.dataset.p)open(b.dataset.p);else if("pk" in b.dataset){kind=b.dataset.pk;draw();fit()}else{turn(b.dataset.pt==="on");BK.render();if(on)fit()}return}
if(on&&e.target.closest("button.chip[data-f]")){turn(false);BK.render()}}); // yoqilg'i tanlansa, shoxobchalarga qaytadi (app.js tugmalarni qayta chizib bo'lgan, shuning uchun #fuels tekshirilmaydi)
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("li[data-p]"))open(e.target.dataset.p);if(e.key==="Escape"&&!st.sel&&document.querySelector("#sheet.on"))BK.close();
if(on&&e.key==="Enter"&&e.target.id==="find"){e.stopPropagation();e.target.blur()}},true); // qidiruvda Enter: app.js shoxobcha oynasini ochmasin
BK.part={on:false,draw};
window.BKP={near:(k,n=5)=>sorted(here()).filter(x=>!k||x.p.kind===k).slice(0,n).map(x=>({...x.p,km:x.d})),open};
fetch("/api/stations?load=partners").then(r=>r.ok?r.json():{p:[]}).then(j=>{P=(j.p||[]).filter(p=>KC[p.kind]);draw()}).catch(()=>{});
}
