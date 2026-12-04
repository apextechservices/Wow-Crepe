/* =====================================================================
   بيانات موقع واو كريب — WOW Crêpe site data
   ---------------------------------------------------------------------
   الأسهل: افتح editor.html في المتصفح وعدّل من هناك، وبعدين دوس
   "تحميل الملف" واستبدل الملف ده بالملف الجديد.
   Easiest: open editor.html in a browser, edit there, click
   "Download file" and replace this file with the downloaded one.
   ===================================================================== */
window.WOW_DATA = {
  "settings": {
    "currency": { "ar": "ج.م", "en": "EGP" },
    "hotline": "01005040757",
    "whatsapp": "01005040757",
    "hours": { "open": 12, "close": 3, "ar": "يوميًا من ١٢ الظهر لحد ٣ الفجر", "en": "Daily, 12 PM – 3 AM" },
    "vatNote": { "ar": "جميع الأسعار تشمل قيمة الضريبة المضافة", "en": "All prices include VAT" },
    "googleReviewsUrl": "https://www.google.com/maps/search/?api=1&query=Wow+Crepe+Cairo",
    "social": {
      "facebook": "",
      "instagram": "",
      "tiktok": ""
    }
  },

  "branches": [
    {
      "id": "new-cairo",
      "name": { "ar": "القاهرة الجديدة", "en": "New Cairo" },
      "address": { "ar": "التجمع الأول، خدمات البنفسج ٣، بجوار كافيه الفراعنة", "en": "1st Settlement, Banafseg 3 Services, next to El Faraana Café" },
      "phone": "01005040757",
      "whatsapp": "01005040757",
      "mapQuery": "خدمات البنفسج 3 التجمع الأول القاهرة الجديدة"
    },
    {
      "id": "nasr-city",
      "name": { "ar": "مدينة نصر", "en": "Nasr City" },
      "address": { "ar": "تقاطع شارع النادي الأهلي مع مصطفى النحاس، شارع محمد المقلد", "en": "El Nady El Ahly St. & Mostafa El Nahas intersection, Mohamed El Mokalled St." },
      "phone": "01005040757",
      "whatsapp": "01005040757",
      "mapQuery": "شارع محمد المقلد مصطفى النحاس مدينة نصر"
    },
    {
      "id": "shorouk",
      "name": { "ar": "الشروق", "en": "El Shorouk" },
      "address": { "ar": "Go Point Mall، شارع الحرية", "en": "Go Point Mall, El Horreya St." },
      "phone": "01119996146",
      "whatsapp": "01119996146",
      "mapQuery": "Go Point Mall El Shorouk"
    }
  ],

  "reviews": [],

  "menu": [
    {
      "id": "mix",
      "name": { "ar": "كريب مكس", "en": "Mix Crêpes" },
      "photo": "mix",
      "items": [
        { "name": { "ar": "ميكس سوبر واو", "en": "Super WOW Mix" }, "desc": { "ar": "ستربس + شيش طاووق + هوت دوج + شيدر + كاتشب + مايونيز + موتزريلا", "en": "Strips, shish tawook, hot dog, cheddar, ketchup, mayo, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 190 }, { "ar": "رول", "en": "Roll", "price": 260 } ] },
        { "name": { "ar": "ميكس واو", "en": "WOW Mix" }, "desc": { "ar": "ستربس + شيش طاووق + شيدر + كاتشب + مايونيز + موتزريلا", "en": "Strips, shish tawook, cheddar, ketchup, mayo, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 190 }, { "ar": "رول", "en": "Roll", "price": 260 } ] },
        { "name": { "ar": "ميكس فراخ", "en": "Chicken Mix" }, "desc": { "ar": "ستربس + بانيه + شيش طاووق + مايونيز + موتزريلا", "en": "Strips, panée, shish tawook, mayo, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 195 }, { "ar": "رول", "en": "Roll", "price": 255 } ] },
        { "name": { "ar": "ميكس ماكس", "en": "Max Mix" }, "desc": { "ar": "ستربس + هوت دوج + شيدر + كاتشب + مايونيز + موتزريلا", "en": "Strips, hot dog, cheddar, ketchup, mayo, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 185 }, { "ar": "رول", "en": "Roll", "price": 255 } ] },
        { "name": { "ar": "ميكس لحوم", "en": "Meat Mix" }, "desc": { "ar": "برجر + سجق + هوت دوج + صوص تكساس + كاتشب + مايونيز + موتزريلا", "en": "Burger, sausage, hot dog, Texas sauce, ketchup, mayo, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 195 }, { "ar": "رول", "en": "Roll", "price": 260 } ] },
        { "name": { "ar": "ميكس برجرليش", "en": "Burgerlicious Mix" }, "desc": { "ar": "برجر + هوت دوج + فلفل ألوان + صوص تكساس + موتزريلا", "en": "Burger, hot dog, bell peppers, Texas sauce, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 180 }, { "ar": "رول", "en": "Roll", "price": 250 } ] }
      ]
    },
    {
      "id": "chicken",
      "name": { "ar": "كريب فراخ", "en": "Chicken Crêpes" },
      "photo": "chicken",
      "items": [
        { "name": { "ar": "زنجر سوبر بريم", "en": "Zinger Super Prime" }, "desc": { "ar": "ستربس حار + روزبيف + موتزريلا + شيدر + كاتشب + مايونيز", "en": "Spicy strips, roast beef, mozzarella, cheddar, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 180 }, { "ar": "رول", "en": "Roll", "price": 245 } ] },
        { "name": { "ar": "سوبر كرانشي", "en": "Super Crunchy" }, "desc": { "ar": "ستربس بارد + سموك تركي + موتزريلا + شيدر + كاتشب + مايونيز", "en": "Mild strips, smoked turkey, mozzarella, cheddar, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 180 }, { "ar": "رول", "en": "Roll", "price": 245 } ] },
        { "name": { "ar": "كوردن بلو", "en": "Cordon Bleu" }, "desc": { "ar": "كوردن بلو + موتزريلا + شيدر + كاتشب + مايونيز", "en": "Cordon bleu, mozzarella, cheddar, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 185 } ] },
        { "name": { "ar": "تشكين بافلو", "en": "Buffalo Chicken" }, "desc": { "ar": "ستربس + صوص بافلو + موتزريلا + شيدر + مايونيز", "en": "Strips, buffalo sauce, mozzarella, cheddar, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 175 }, { "ar": "رول", "en": "Roll", "price": 245 } ] },
        { "name": { "ar": "تشيز بومب", "en": "Cheese Bomb" }, "desc": { "ar": "ستربس + تشيز بومب + شيدر + كاتشب + مايونيز", "en": "Strips, cheese bomb, cheddar, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 179 }, { "ar": "رول", "en": "Roll", "price": 245 } ] },
        { "name": { "ar": "تشكين رانش جريلد", "en": "Grilled Chicken Ranch" }, "desc": { "ar": "صدور فراخ مشوية + زيتون + مشروم + رانش + موتزريلا", "en": "Grilled chicken breast, olives, mushrooms, ranch, mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 170 } ] },
        { "name": { "ar": "فاهيتا فراخ", "en": "Chicken Fajita" }, "desc": { "ar": "فاهيتا صدور فراخ + فلفل ألوان + باربيكيو + كاتشب + مايونيز", "en": "Chicken fajita, bell peppers, BBQ, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 170 } ] },
        { "name": { "ar": "بانيه فريش", "en": "Fresh Panée" }, "desc": { "ar": "بانيه + موتزريلا + شيدر + كاتشب + مايونيز", "en": "Chicken panée, mozzarella, cheddar, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 175 }, { "ar": "رول", "en": "Roll", "price": 240 } ] },
        { "name": { "ar": "شيش طاووق", "en": "Shish Tawook" }, "desc": { "ar": "شيش طاووق + فلفل ألوان + موتزريلا + كاتشب + مايونيز", "en": "Shish tawook, bell peppers, mozzarella, ketchup, mayo" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 180 } ] },
        { "name": { "ar": "مسحب", "en": "Mesahab" }, "desc": { "ar": "مسحب + موتزريلا + شيدر + كاتشب", "en": "Pulled crispy chicken, mozzarella, cheddar, ketchup" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 185 }, { "ar": "رول", "en": "Roll", "price": 250 } ] },
        { "name": { "ar": "تشكين راتشا حار", "en": "Spicy Chicken Ratcha" }, "desc": { "ar": "", "en": "" }, "isNew": true, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 195 } ] },
        { "name": { "ar": "ناشفل تشكين", "en": "Nashville Chicken" }, "desc": { "ar": "فراخ كرسبي مغطاة بصوص الناشفيل الحار مع الجبنة الموتزريلا", "en": "Crispy chicken coated in hot Nashville sauce with mozzarella" }, "prices": [ { "ar": "كريب", "en": "Crêpe", "price": 199 } ] }
      ]
    },
    {
      "id": "meat",
      "name": { "ar": "كريب لحوم", "en": "Meat Crêpes" },
      "photo": "meat",
      "items": [
        { "name": { "ar": "تيستي برجر", "en": "Tasty Burger" }, "desc": { "ar": "برجر + صوص تيستي + خيار مخلل + كاتشب + مايونيز", "en": "Burger, tasty sauce, pickles, ketchup, mayo" }, "prices": [ { "ar": "", "en": "", "price": 180 } ] },
        { "name": { "ar": "هوت دوج", "en": "Hot Dog" }, "desc": { "ar": "هوت دوج + فلفل ألوان + موتزريلا + باربيكيو + كاتشب", "en": "Hot dog, bell peppers, mozzarella, BBQ, ketchup" }, "prices": [ { "ar": "", "en": "", "price": 160 } ] },
        { "name": { "ar": "سجق", "en": "Sausage" }, "desc": { "ar": "سجق + فلفل ألوان + موتزريلا + باربيكيو + كاتشب", "en": "Sausage, bell peppers, mozzarella, BBQ, ketchup" }, "prices": [ { "ar": "", "en": "", "price": 165 } ] },
        { "name": { "ar": "لحم مفروم", "en": "Minced Beef" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 170 } ] },
        { "name": { "ar": "سجق كيري", "en": "Sausage & Kiri" }, "desc": { "ar": "موتزريلا + سجق + فلفل ألوان + قطع كيري", "en": "Mozzarella, sausage, bell peppers, Kiri cheese cubes" }, "isNew": true, "prices": [ { "ar": "", "en": "", "price": 180 } ] }
      ]
    },
    {
      "id": "sweet",
      "name": { "ar": "كريب الحلو", "en": "Sweet Crêpes" },
      "photo": "sweet",
      "items": [
        { "name": { "ar": "كريب براونز", "en": "Brownies Crêpe" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 145 } ] },
        { "name": { "ar": "كريب أوريو", "en": "Oreo Crêpe" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 145 } ] },
        { "name": { "ar": "كريب نوتيلا موز", "en": "Nutella Banana Crêpe" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 145 } ] },
        { "name": { "ar": "كريب أوريو موز", "en": "Oreo Banana Crêpe" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 155 } ] }
      ]
    },
    {
      "id": "wraps",
      "name": { "ar": "ساندوتش راب", "en": "Wraps" },
      "photo": "wrap",
      "items": [
        { "name": { "ar": "تشكن راب", "en": "Chicken Wrap" }, "desc": { "ar": "تورتيلا + صدور فراخ مشوية + مشروم + كابوتشا + موتزريلا + شيدر + رانش", "en": "Tortilla, grilled chicken breast, mushrooms, lettuce, mozzarella, cheddar, ranch" }, "prices": [ { "ar": "", "en": "", "price": 140 } ] },
        { "name": { "ar": "فاير زنجر راب", "en": "Fire Zinger Wrap" }, "desc": { "ar": "ستربس حار + موتزريلا + كابوتشا + تشيلي + شيدر + مايونيز", "en": "Spicy strips, mozzarella, lettuce, chili, cheddar, mayo" }, "prices": [ { "ar": "", "en": "", "price": 145 } ] },
        { "name": { "ar": "مسحب راب", "en": "Mesahab Wrap" }, "desc": { "ar": "مسحب + موتزريلا + كابوتشا + كاتشب + مايونيز + مخلل", "en": "Pulled crispy chicken, mozzarella, lettuce, ketchup, mayo, pickles" }, "prices": [ { "ar": "", "en": "", "price": 145 } ] },
        { "name": { "ar": "شرمب راب", "en": "Shrimp Wrap" }, "desc": { "ar": "جمبري + موتزريلا + كابوتشا + رانش + كاتشب + شيدر", "en": "Shrimp, mozzarella, lettuce, ranch, ketchup, cheddar" }, "prices": [ { "ar": "", "en": "", "price": 170 } ] }
      ]
    },
    {
      "id": "shrimp",
      "name": { "ar": "جمبري", "en": "Shrimp" },
      "photo": "shrimp",
      "items": [
        { "name": { "ar": "جمبري فرايد", "en": "Fried Shrimp" }, "desc": { "ar": "", "en": "" }, "isNew": true, "prices": [ { "ar": "", "en": "", "price": 270 } ] }
      ]
    },
    {
      "id": "boxes",
      "name": { "ar": "نيو ساندوتش", "en": "Sandwich Boxes" },
      "photo": "wrap",
      "items": [
        { "name": { "ar": "ميني ساندوتش", "en": "Mini Sandwiches" }, "desc": { "ar": "لحم مفروم أو ستربس أو سجق مشوي أو سجق اسكندراني + بطاطس", "en": "Minced beef, strips, grilled sausage or Alexandrian sausage + fries" }, "prices": [ { "ar": "", "en": "", "price": 230 } ] },
        { "name": { "ar": "بوكس التربل", "en": "Triple Box" }, "desc": { "ar": "٣ ساندوتش مع بطاطس", "en": "3 sandwiches with fries" }, "prices": [ { "ar": "", "en": "", "price": 210 } ] },
        { "name": { "ar": "بوكس الدويتو", "en": "Duetto Box" }, "desc": { "ar": "٢ ساندوتش مع بطاطس", "en": "2 sandwiches with fries" }, "prices": [ { "ar": "", "en": "", "price": 185 } ] }
      ]
    },
    {
      "id": "fries",
      "name": { "ar": "البطاطس", "en": "Fries" },
      "photo": "fries",
      "items": [
        { "name": { "ar": "بكت بطاطس", "en": "Fries Bucket" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 50 } ] },
        { "name": { "ar": "بطاطس شيدر هالبينو", "en": "Cheddar Jalapeño Fries" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 75 } ] },
        { "name": { "ar": "بطاطس تشيلي فرايز", "en": "Chili Fries" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 80 } ] },
        { "name": { "ar": "تيكساس فرايز", "en": "Texas Fries" }, "desc": { "ar": "بطاطس + شيدر + لحم مفروم بخلطة واو", "en": "Fries, cheddar, minced beef in WOW seasoning" }, "isNew": true, "prices": [ { "ar": "", "en": "", "price": 130 } ] },
        { "name": { "ar": "لودد فرايز", "en": "Loaded Fries" }, "desc": { "ar": "بطاطس + شيدر + استربس", "en": "Fries, cheddar, chicken strips" }, "isNew": true, "prices": [ { "ar": "", "en": "", "price": 130 } ] }
      ]
    },
    {
      "id": "drinks",
      "name": { "ar": "المشروبات", "en": "Drinks" },
      "photo": "",
      "items": [
        { "name": { "ar": "مياه معدنية", "en": "Mineral Water" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 15 } ] },
        { "name": { "ar": "مشروب غازي", "en": "Soft Drink" }, "desc": { "ar": "", "en": "" }, "prices": [ { "ar": "", "en": "", "price": 30 } ] }
      ]
    }
  ]
};
