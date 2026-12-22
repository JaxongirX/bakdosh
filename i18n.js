/* Server xabarlari va joy nomlari tarjimasi: o'zbekcha matn -> [ruscha, inglizcha]. Server doim o'zbekcha yuboradi. */
(()=>{
const M={
"Avval ilovada ro'yxatdan o'ting":["Сначала зарегистрируйтесь","Sign up first"],
"Avval kiring yoki ro'yxatdan o'ting":["Сначала войдите или зарегистрируйтесь","Log in or sign up first"],
"Avval ro'yxatdan o'ting":["Сначала зарегистрируйтесь","Sign up first"],
"Biroz sekinroq yozing":["Пишите чуть медленнее","Please slow down a little"],
"Bitta shoxobchaga 10 daqiqada bir marta yozish mumkin":["Об одной заправке можно писать раз в 10 минут","You can report on one station once every 10 minutes"],
"Bu login band, boshqasini tanlang":["Этот логин занят, выберите другой","This username is taken, choose another"],
"Bu parol juda oson, boshqasini o'ylang":["Пароль слишком простой, придумайте другой","This password is too easy, choose another"],
"Bu profil Telegram orqali ochilgan, parol kerak emas":["Этот профиль открыт через Telegram, пароль не нужен","This profile uses Telegram, no password is needed"],
"Bu xabarni hozirgina yozdingiz":["Вы только что написали это сообщение","You have just sent this message"],
"Bugun 10 ta joy qo'shdingiz, ertaga davom eting":["Сегодня вы добавили 10 мест, продолжите завтра","You added 10 places today, continue tomorrow"],
"Bugungi chegara tugadi":["Лимит на сегодня исчерпан","You have reached today's limit"],
"Chat vaqtincha yopiq":["Чат временно закрыт","The chat is closed for now"],
"Chatda havola va @username yozib bo'lmaydi":["В чате нельзя писать ссылки и @username","Links and @usernames are not allowed in the chat"],
"Foydalanuvchi topilmadi":["Пользователь не найден","User not found"],
"Hozirgi parol noto'g'ri":["Текущий пароль неверный","The current password is wrong"],
"Telefon raqamingizni to'liq yozing, masalan +998 90 123 45 67":["Введите номер телефона полностью, например +998 90 123 45 67","Enter your full phone number, for example +998 90 123 45 67"],
"Ro'yxatdan o'tish uchun telefon raqamingizni yuboring":["Для регистрации отправьте номер телефона","Send your phone number to sign up"],
"Raqamni Telegram tugmasi bilan yuboring":["Отправьте номер кнопкой Telegram","Send your number with the Telegram button"],
"Ismingizni yozing":["Напишите ваше имя","Enter your name"],
"Joy to'ldi: eski yozuvlarni o'chiring":["Место закончилось: удалите старые записи","Storage is full: delete old entries"],
"Joyni xaritada belgilang":["Отметьте место на карте","Mark the spot on the map"],
"Kirish bekor qilindi yoki vaqti o'tdi. Qaytadan urining.":["Вход отменён или время вышло. Попробуйте ещё раз.","Login was cancelled or timed out. Try again."],
"Javob berilayotgan xabar o'chirilgan":["Сообщение, на которое вы отвечаете, удалено","The message you are replying to was deleted"],
"Ko'pi bilan 3 ta rasm qo'shiladi":["Можно добавить не больше 3 фото","You can add up to 3 photos"],"Rasmni ochib bo'lmadi, boshqasini tanlang":["Не удалось открыть фото, выберите другое","Could not open the photo, choose another"],
"Ko'pi bilan 5 ta mashina saqlanadi":["Можно сохранить не больше 5 машин","You can save up to 5 cars"],
"Login kamida 3 ta harf yoki raqam bo'lsin. Email yoki telefon ham bo'ladi":["Логин: минимум 3 буквы или цифры. Подойдёт email или телефон","The username needs at least 3 letters or digits. An email or phone works too"],
"Bu login bilan profil bor. Sizniki bo'lsa, pastdagi \"Kirish\"ni bosing":["Профиль с таким логином уже есть. Если он ваш, нажмите ниже «Войти»","A profile with this username exists. If it is yours, tap \"Log in\" below"],
"Login yoki parol noto'g'ri":["Неверный логин или пароль","Wrong username or password"],
"Login yoki tiklash kodi noto'g'ri":["Неверный логин или код восстановления","Wrong username or recovery code"],
"Ma'lumot saqlanishiga rozilik bering":["Дайте согласие на хранение данных","Please agree to your data being stored"],
"Marka va modelni yozing":["Укажите марку и модель","Enter the make and model"],
"Mashina topilmadi":["Машина не найдена","Car not found"],
"Bu narx bozor narxiga to'g'ri kelmaydi. Tekshirib, qayta yozing":["Такая цена не похожа на рыночную. Проверьте и напишите ещё раз","That price doesn't match the market. Check it and try again"],
"Joylashuvingizni yoqing: narx va tasdiq faqat shoxobcha yonida turib belgilanadi":["Включите геолокацию: указать цену или подтвердить отметку можно только рядом с заправкой","Turn on location: you can only add a price or confirm a report at the station"],
"Shoxobchadan uzoqdasiz. Narx va tasdiqni 300 metr ichida turib belgilang":["Вы далеко от заправки. Указать цену или подтвердить отметку можно в пределах 300 метров","You're too far away. Add a price or confirm a report within 300 m of the station"],
"Narxni so'mda yozing, masalan: 5900":["Напишите цену в сумах, например: 5900","Enter the price in UZS, for example: 5900"],
"Nomi va sana yoki kilometrni yozing":["Напишите название и дату или пробег","Enter a title and a date or mileage"],
"Noto'g'ri ma'lumot":["Неверные данные","Invalid data"],"Noto'g'ri manzil":["Неверный адрес","Invalid address"],
"Parol kamida 8 belgi bo'lsin":["Пароль: не меньше 8 символов","The password needs at least 8 characters"],
"Qayd bo'sh":["Заметка пустая","The note is empty"],
"Sana, yoqilg'i, miqdor va summani yozing":["Укажите дату, топливо, количество и сумму","Enter the date, fuel, amount and total"],
"Saytda ro'yxatdan o'tish vaqtincha yopiq. Telegram orqali kiring.":["Регистрация на сайте временно закрыта. Войдите через Telegram.","Sign-up on the site is closed for now. Log in with Telegram."],
"Serverda xato":["Ошибка на сервере, попробуйте позже","Server error, try again later"],
"Shoxobcha topilmadi":["Заправка не найдена","Station not found"],
"Sizga yozish vaqtincha yopilgan":["Вам временно запрещено писать","You are temporarily blocked from writing"],
"Tasdiqlab bo'lmaydi":["Подтвердить нельзя","You cannot confirm this"],"Turini tanlang":["Выберите вид","Choose the type"],
"Umumiy baza hali ulanmagan":["Общая база ещё не подключена","The shared database is not connected yet"],
"Urinish ko'p bo'ldi. Birozdan keyin qayta urining.":["Слишком много попыток. Попробуйте позже.","Too many attempts. Try again later."],
"Xabar bo'sh":["Сообщение пустое","The message is empty"],"Xabaringizni yozing":["Напишите сообщение","Write your message"],
"Xabaringiz yetib bordi. Javobni kuting.":["Ваше сообщение получено. Дождитесь ответа.","We got your message. Please wait for a reply."],
"Yoqilg'i turini tanlang":["Выберите вид топлива","Choose the fuel type"],
"Noma'lum so'rov":["Неизвестный запрос","Unknown request"],"Noma'lum xizmat":["Неизвестный сервис","Unknown service"]};
const N={"Yoqilg'i sarfi":["Расход топлива","Fuel use"],"Yil":["Год","Year"],"Dvigatel hajmi":["Объём двигателя","Engine size"],"Quvvat":["Мощность","Power"],"Bak hajmi":["Объём бака","Tank size"],"Gaz balloni":["Газовый баллон","Gas cylinder"],"Yurgan yo'li":["Пробег","Mileage"],"Moy hajmi":["Объём масла","Oil volume"],"Shina bosimi":["Давление в шинах","Tyre pressure"],"Akkumulyator":["Аккумулятор","12V battery"],"Batareya":["Батарея","EV battery"],"Miqdor":["Количество","Amount"],"Summa":["Сумма","Total"],"Joylashuv":["Место","Location"],"Sana":["Дата","Date"]};
const P={"Toshkent":["Ташкент","Tashkent"],"Bishkek":["Бишкек","Bishkek"],"Chuy":["Чуйская область","Chuy Region"],"O'sh":["Ош","Osh"],"Jalolobod":["Джалал-Абад","Jalal-Abad"],"Botken":["Баткен","Batken"],"Issiqko'l":["Иссык-Куль","Issyk-Kul"],"Narin":["Нарын","Naryn"],"Talas":["Талас","Talas"],"Toshkent viloyati":["Ташкентская область","Tashkent Region"],"Andijon":["Андижан","Andijan"],"Buxoro":["Бухара","Bukhara"],"Farg'ona":["Фергана","Fergana"],"Jizzax":["Джизак","Jizzakh"],"Namangan":["Наманган","Namangan"],"Navoiy":["Навои","Navoi"],"Qashqadaryo":["Кашкадарья","Kashkadarya"],"Qoraqalpog'iston":["Каракалпакстан","Karakalpakstan"],"Samarqand":["Самарканд","Samarkand"],"Sirdaryo":["Сырдарья","Syrdarya"],"Surxondaryo":["Сурхандарья","Surkhandarya"],"Xorazm":["Хорезм","Khorezm"],
"Chilonzor":["Чиланзар","Chilanzar"],"Yunusobod":["Юнусабад","Yunusabad"],"Mirzo Ulug'bek":["Мирзо-Улугбек","Mirzo Ulugbek"],"Yakkasaroy":["Яккасарай","Yakkasaray"],"Sergeli":["Сергели","Sergeli"],"Shayxontohur":["Шайхантахур","Shaykhantakhur"],"Olmazor":["Алмазар","Almazar"],"Yashnobod":["Яшнабад","Yashnabad"],"Mirobod":["Мирабад","Mirabad"],"Uchtepa":["Учтепа","Uchtepa"],"Bektemir":["Бектемир","Bektemir"],"Yangihayot":["Янгихаёт","Yangikhayot"],"Qarshi":["Карши","Karshi"],"Guliston":["Гулистан","Gulistan"],"Termiz":["Термез","Termez"],"Urganch":["Ургенч","Urgench"],"Nukus":["Нукус","Nukus"]};
const i=l=>l==="ru"||l==="ky"||l==="kk"||l==="tg"?0:l==="en"?1:-1;
// Qirg'iz, qozoq, tojik tarjimalari lang/*.js da (BKX[l].err). Topilmasa, ruschasi chiqadi.
const X=l=>{const b=globalThis.BKX&&globalThis.BKX[l];return b&&b.err};
globalThis.BKI={place:(s,l)=>i(l)<0||!P[s]?s:P[s][i(l)],
 err(s,l){const k=i(l);if(k<0||!s)return s;const x=X(l);if(x&&x.m[s])return x.m[s];if(M[s])return M[s][k];
  let m=/^(.+): ([\d.]+) dan ([\d.]+) gacha bo'lsin$/.exec(s);if(m&&N[m[1]])return x?x.range(x.fld[m[1]]||N[m[1]][0],m[2],m[3]):N[m[1]][k]+(k?`: from ${m[2]} to ${m[3]}`:`: от ${m[2]} до ${m[3]}`);
  m=/^(.+) noto'g'ri$/.exec(s);if(m&&N[m[1]])return x?x.bad(x.fld[m[1]]||N[m[1]][0]):N[m[1]][k]+(k?" is invalid":": неверно");
  return x?x.fail:k?"That didn't work, try again":"Не получилось, попробуйте ещё раз"}};
})();
