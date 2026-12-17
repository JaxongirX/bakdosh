/* Bakdosh: telefon yoki kompyuterga bildirishnoma. Sahifalarni keshlamaydi. */
const l=new URL(self.location).searchParams.get("l")||"uz",F={metan:["Metan","Метан","Methane"],propan:["Propan","Пропан","Propane"],ai80:["AI-80","АИ-80","AI-80"],ai92:["AI-92","АИ-92","AI-92"],ai95:["AI-95","АИ-95","AI-95"],diesel:["Dizel","Дизель","Diesel"],ev:["Zaryadlash","Зарядка","Charging"]};
const n={uz:0,ru:1,en:2}[l]||0,T=(...a)=>a[n];
const text=d=>!d?T("Yangi xabar bor","Есть новое сообщение","You have a new message"):d.k==="arrived"?(d.fuel==="ev"?T("Zaryadlash joyi ishlayapti: ","Зарядка работает: ","Charger is working: "):(F[d.fuel]||[""])[F[d.fuel]?n:0]+T(" keldi: "," появился: "," is back: "))+d.name:d.k==="reply"?T("Yordam xizmati javob berdi","Ответ службы поддержки","Support replied"):d.k==="added"?T("Siz qo'shgan joy xaritada: ","Ваша точка на карте: ","Your place is on the map: ")+d.name:T("Yangi murojaat","Новое обращение","New support message");
self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>e.waitUntil((async()=>{let d=null;try{const r=await fetch("/api/social",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:'{"do":"badge"}'});if(r.ok)d=((await r.json()).notes[0]||{}).data}catch(x){}
 for(const c of await self.clients.matchAll({type:"window"}))c.postMessage("badge");
 const go=d&&d.k==="arrived";
 await self.registration.showNotification("Bakdosh",{body:text(d),icon:"/icon-192.png",tag:d?d.k+(d.sid||""):"b",renotify:true,silent:false,requireInteraction:!!go,vibrate:go?[400,150,400,150,700]:[200,100,200],data:{url:!d?"/":d.k==="reply"?"/?go=help":d.k==="inbox"?"/admin.html":"/?st="+encodeURIComponent(d.sid||"")}})})()));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.openWindow(e.notification.data.url))});
