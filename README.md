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
- `cabinet.js`, `api/me.js`: ro'yxatdan o'tish, profil, mashinalar, xizmatlar
- `admin.html`, `api/admin.js`: admin panel (`/admin.html`, parol: `SETUP_KEY`; Telegramda botga `/admin`)
- `lib/social.js`, `api/social.js`: yangiliklar, umumiy chat, yordam xizmati (support)
- `lib/login.js`: saytdan login va parol bilan kirish
- `cars.js`: mashina markalari va modellari ro'yxati
- `lib/push.js`, `sw.js`: saytdagi va telefondagi bildirishnomalar (Web Push, kalit bazada o'zi yaratiladi)
- `osm.js` (`fetchEv`): elektromobil zaryadlash joylari. Holati: bo'sh joy bor, hozir band (1 soat ko'rsatiladi), ishlamayapti; bazada benzinniki kabi `events` da, `q`=0 bo'sh, 2 band
- `trust.js` (sayt, server va bot): yozilgan narx va holatga qachon ishonish qoidalari (narx va tasdiq faqat 300 m ichidan, uzoqdan yozilgan holat faqat sariq, narx oralig'i `RANGE`, tasdiqlar, "noto'g'ri" ovozlari)
- `i18n.js` (sayt va bot): server xabarlari va joy nomlarining ruscha, inglizcha tarjimasi (yangi xato xabari qo'shsangiz, shu yerga ham yozing)
- `nets.js` (sayt va server): nomi yoki tarmog'idan yoqilg'i turi, tarmoqlarning Toshkentdagi narxi (sanasi va manbasi bilan; vaqti-vaqti bilan yangilang)
- `lib/ads.js`: admin panelning "Telegram bot" bo'limi: obunachilar hisobi (`users.joined/src/off`), reklama yuborish. Manba havolasi: `t.me/bakdosh_bot?start=<nom>`
- `lib/morning.js`, `api/morning.js`: ertalabki yo'l xabari (botda `/ertalab`), faqat o'zi yoqqanlarga, kuniga bitta. Vaqti `vercel.json` dagi `crons` da (UTC). Ob-havo: MET Norway (CC BY 4.0, manbasi xabarda ko'rsatiladi). Ixtiyoriy: `CRON_SECRET` (kamida 16 belgi) qo'yilsa, jadvaldan boshqa hech kim ishga tushira olmaydi
- `lib/backup.js`, `scripts/restore.mjs`: shifrlangan zaxira nusxa va uni qaytarish
- `vendor/`: xarita kutubxonasi (Leaflet 1.9.4) va QR kod (qrcode-generator 2.0.4, MIT), tashqi saytdan olinmaydi
- `lib/geo.js`: foydalanuvchilar qaysi davlat va hududdan (botga yuborgan joylashuvi, o'zi tanlagan shahri, narx yozgan shoxobchasi, Vercel'ning IP sarlavhalari, telefon kodi). Faqat admin panelda ko'rinadi
- `garage.js` (sayt, server va bot), `lib/remind.js`, `api/remind.js`: "Mening mashinam": moy, gaz ballon, sug'urta eslatmalari, takrorlash, 1 km narxi. Vercel har kuni soat 9 dan keyin (Toshkent) `/api/remind` ni chaqiradi va faqat "xabar yuborilsin" belgilangan eslatmalar egasiga yozadi
- `lib/account.js`: profil, xizmatlar va admin uchun baza amallari
- `usta.js`, `lib/usta.js`, `api/usta.js`: AI avto-usta (pastda)
- `ustaxona.json`, `scripts/ustaxona.mjs`: ustaxona va shinomontajlar ro'yxati (© OpenStreetMap contributors, ODbL). Yangilash: `node scripts/ustaxona.mjs`
- `trassa.js`, `trassa-list.js`, `trassa.json`, `scripts/trassa.mjs`, `lib/trassa.js` (botda `/trassa`): Marshrut bo'limidagi "Trassa bo'ylab": 14 ta asosiy yo'l (© OpenStreetMap contributors, ODbL), yo'ldan 2 km gacha shoxobchalar ketma-ket, narx va holat yoshi bilan. To'g'ridan-to'g'ri havola: `/?go=route&tr=tas-sam`. Trassa qo'shish: `trassa-list.js` (yo'l va shahar nomlari), skriptdagi `P` (shahar nuqtasi), keyin `node scripts/trassa.mjs`
- `privacy.html`: qanday ma'lumot saqlanishi
- `api/telegram.js`, `lib/bot.js`: bot
- `lib/core.js`: baza va qoidalar

## AI avto-usta

Kalit qo'yilmaguncha bo'lim saytda ko'rinmaydi va pul sarflanmaydi. Yoqish: Vercel → **Settings → Environment Variables**, keyin **Redeploy**.

- `ANTHROPIC_API_KEY`: platform.claude.com dan olingan kalit. Uni GitHub'ga yoki chatga yozmang
- `AI_MODEL` (shart emas): `claude-haiku-5-5` (odatda shu), `claude-sonnet-5-6` yoki `claude-opus-5-6`
- `AI_DAILY` (shart emas): bir kishiga 24 soatda nechta savol, odatda 3
- `AI_MONTH_USD` (shart emas): hamma foydalanuvchi uchun 30 kunlik xarajat chegarasi, odatda 10 dollar. Yetganda bo'lim o'zi to'xtaydi

Savol va surat bazaga yozilmaydi. `ai_uses` jadvalida faqat hisob turadi, u birinchi savolda o'zi yaratiladi. Anthropic hisobining o'zida ham oylik chegara qo'ying.

## Rasm va shrift

`/vendor/` bir yil, rasmlar 30 kun brauzerda saqlanadi. Ularni almashtirganda fayl nomini ham yangilang, aks holda eski ko'rinish qoladi. `hero-m.*` telefon uchun `hero.*` ning kesilgan nusxasi.

Muqova davlatga qarab almashadi: `hero.*` O'zbekiston (va davlat aniqlanmaganda), `hero-kg.*` Qirg'iziston. Yangi davlat uchun `hero-<kod>.*` va `hero-<kod>-m.*` rasmlarini qo'shing, kodni `country.js` dagi `HERO` ro'yxatiga va `index.html` dagi `:root[data-cc=kg] .hero` qoidalari yoniga yozing.
