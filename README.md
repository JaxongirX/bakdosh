# Bakdosh

Yaqin shoxobchada metan, propan va benzin bor-yo'qligi va narxi. Sayt + Telegram bot (@bakdosh_bot), bitta Vercel loyihasida.

## Sozlash (bir marta)
1. **Baza:** Vercel → loyiha → **Storage** → Neon (Postgres), bepul tarif → shu loyihaga ulang. `DATABASE_URL` o'zi qo'shiladi.
2. **Settings → Environment Variables** ga ikkita qiymat yozing:
   - `BOT_TOKEN`: BotFather bergan token
   - `SETUP_KEY`: o'zingiz o'ylagan parol, kamida 8 belgi
3. **Deployments** → oxirgisi → **Redeploy**.
4. Saytingizda `/setup.html` ni oching, `SETUP_KEY` ni yozib tugmani bosing. U jadvallarni yaratadi, botni ulaydi va O'zbekiston shoxobchalarini yuklaydi.

Baza ulanmaguncha ham sayt haqiqiy xarita va shoxobchalarni ko'rsatadi, faqat yozilgan holat va narx o'sha telefonda qoladi.
Tokenni hech qachon GitHub'ga yozmang.

## Fayllar
- `index.html`: sayt va Telegram ichidagi ilova (uz, ru, en)
- `osm.js`: OpenStreetMap'dan shoxobchalar (© OpenStreetMap contributors, ODbL)
- `setup.html`, `api/setup.js`: sozlash
- `api/stations.js`, `api/data.js`: shoxobchalar, xabarlar, narxlar
- `api/telegram.js`, `lib/bot.js`: bot
- `lib/core.js`: baza va qoidalar

## Profil
Saytdagi 👤 tugmasi: mashina (rusumi, raqami, texpasport, probeg), sug'urta / texnik ko'rik / gaz ballon muddatlari, moy almashtirish hisobi, servis daftari va jarimalar ro'yxati.
Telegram orqali kirganda profil `profiles` jadvalida saqlanadi va faqat egasiga ko'rinadi, aks holda shu telefonda qoladi. Jadval birinchi so'rovda o'zi yaratiladi.
Jarimalar avtomatik olinmaydi: davlat bazasiga ochiq API yo'q. Tekshirish havolasi `index.html` dagi `FINES_URL`.
