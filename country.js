/* Bakdosh: muqova rasmi davlatga qarab. Sahifa chizilishidan oldin ishlaydi, shunda rasm ko'z oldida almashmaydi.
   Davlat qoidasi app.js dagi st.cc bilan bir xil: ?c= havolasi, saqlangan tanlov, keyin qirg'iz tili. Asosiy skript keyin st.cc ni qayta yozadi.
   HERO: o'z rasmi bor davlatlar. Ro'yxatda yo'q davlatda hero.* (O'zbekiston) qoladi. */
(()=>{
const HERO=["kg"],root=document.documentElement;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const set=c=>{if(HERO.includes(c))root.dataset.cc=c;else delete root.dataset.cc};
const q=new URLSearchParams(location.search),c=q.get("c"),l=/^ky/i;
let lang=get("bk_lang")||q.get("l")||navigator.language;
// Botda til almashtirilgan bo'lsa, havoladagi til ustun (app.js dagi urlLang kabi)
if(q.get("l")&&/tgWebAppData/.test(location.hash)&&get("bk_l")!==q.get("l"))lang=q.get("l");
set(c==="kg"||c==="uz"?c:get("bk_cc")||(l.test(lang||"")?"kg":"uz"));
window.BKHero=set;
})();
