// Saqlangan mavzu (yorug'/qorong'i) sahifa chizilishidan oldin qo'yiladi. CSP inline skriptlarga ruxsat bermaydi, shuning uchun alohida faylda.
(()=>{try{const d=document.documentElement,p=location.pathname;
if(/admin/.test(p)){const t=localStorage.getItem("bk_admin_theme");if(t==="light"||t==="dark")d.style.colorScheme=t}
else{const t=JSON.parse(localStorage.getItem("bk_theme"));if(t){if(/privacy/.test(p))d.style.colorScheme=t;else d.dataset.theme=t}}}catch(e){}})();
