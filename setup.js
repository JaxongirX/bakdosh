const $=s=>document.querySelector(s);
const line=t=>{const l=document.createElement("li");l.textContent=t+"…";$("#log").append(l);return(x,ok=true)=>{l.textContent=x;l.className=ok?"ok":"bad"}};
async function api(b){const r=await fetch("/api/setup",{method:"POST",headers:{"Content-Type":"application/json","X-Setup-Key":$("#k").value},body:JSON.stringify(b)});const j=await r.json().catch(()=>({error:"Server javob bermadi (HTTP "+r.status+")"}));
 if(!r.ok)throw Error(j.code==="nodb"?"Baza ulanmagan: Vercel'da Storage bo'limidan Neon ulang va Redeploy qiling":j.error);return j}
$("#f").onsubmit=async e=>{e.preventDefault();$("#b").disabled=true;$("#log").replaceChildren();let d;
 const step=async(t,fn)=>{d=line(t);d(await fn())};
 try{
  await step("Baza tayyorlanmoqda",async()=>{await api({do:"db"});return"Baza tayyor"});
  await step("Bot ulanmoqda",async()=>"Bot ulandi: @"+(await api({do:"bot"})).bot);
  await step("O'zbekiston shoxobchalari yuklanmoqda (2 daqiqagacha)",async()=>{let L;try{L=await BakdoshOSM.fetchLive()}catch{throw Error("OpenStreetMap javob bermadi. Birozdan keyin shu tugmani yana bosing.")}
   if(!L.length)throw Error("OpenStreetMap bo'sh javob qaytardi, yana urinib ko'ring.");
   for(let i=0;i<L.length;i+=1000)await api({do:"stations",list:L.slice(i,i+1000)});return L.length+" ta shoxobcha saqlandi"});
  line("")("Hammasi tayyor. Botga /start yozing yoki bosh sahifani oching.");
 }catch(x){d(x.message,false)}$("#b").disabled=false};
