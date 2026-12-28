import type { Copy } from "@/locales/en";

const money = (k: number) =>
  k < 1000 ? `${k}\u00a0ming` : `${String(Number((k / 1000).toFixed(2))).replace(".", ",")}\u00a0mln`;

export const uz: Copy = {
  meta: {
    title: "Tiyin AI | Barça kartalaringiz uçun moliyaviy yordamçi",
    description:
      "Tiyin AI — Özbekiston uçun mustaqil moliyaviy yordamçi. UZCARD, HUMO, Visa va Mastercard kartalari bilan işlaydi, xarajatlar, obunalar va P2P limitlarini kuzatadi. U bank emas va pulingizni saqlamaydi.",
  },
  legal: {
    pages: {
      privacy: { title: "Maxfiylik siyosati | Tiyin AI", description: "Tiyin AI şaxsiy maʼlumotlar bilan qanday işlaydi: nima qayta işlanadi, qayerda saqlanadi va huquqlaringiz." },
      terms: { title: "Şartlar va ommaviy oferta | Tiyin AI", description: "Erta kiriş davrida Tiyin AIdan foydalaniş şartlari. Tiyin AI bank emas va foydalanuvçilar mablağini saqlamaydi." },
    },
    back: "Boş sahifaga",
    updated: "Yangilangan",
    contents: "Mundarija",
    englishOnly: "Bu hujjat hozirça faqat ingliz tilida. Özbekça tarjimasi tayyorlanmoqda.",
    note: "Bu hujjat Tiyin AIning erta kiriş versiyasiga tegişli. Tijoriy işga tuşirilganda MÇJning töliq maʼlumotlari qöşiladi.",
  },
  money,
  millions: (m) => `${m}\u00a0mln`,
  units: { k: "ming", m: "mln" },
  sums: "söm",
  status: { early: "Erta kiriş", soon: "Tez orada" },
  nav: {
    main: "Asosiy navigatsiya",
    menu: "Menyu",
    footer: "Sahifa ostidagi navigatsiya",
    open: "Menyuni oçiş",
    close: "Menyuni yopiş",
    top: "Tiyin AI, sahifa boşiga",
    language: "Til",
    short: "Qisqaça",
    hint: "Öqişga vaqt yöqmi? Qisqa versiyada eng muhimi va demolar qoladi.",
    cta: "Boşlaş",
    shorter: (was, now) => `${was} ekran edi, ${now} ta qoldi`,
    longer: (now) => `Töliq versiya: ${now} ekran`,
    links: {
      assistant: "Yordamçi",
      subscriptions: "Obunalar",
      families: "Oila",
      business: "Biznes",
      features: "Imkoniyatlar",
      pricing: "Tariflar",
      questions: "Savollar",
    },
    legal:
      "Tiyin AI — mustaqil moliyaviy texnologik yordamçi. U bank, tölov taşkiloti yoki moliya muassasasi emas. Tiyin AI foydalanuvçilar mablağini uşlab turmaydi, saqlamaydi va bevosita hisob-kitob qilmaydi. Mamlakat içidagi barça narxlar özbek sömida (UZS). Bank va tölov tarmoqlari nomlari hamda logotiplari tegişli egalarining tovar belgilaridir.",
    privacy: "Maxfiylik siyosati",
    terms: "Şartlar / Ommaviy oferta",
  },
  alt: {
    everyone: "Bitta jez tanga uşlab turgan kigizdan yasalgan malla olmaxon",
    teen: "Quloqçin va yaşil xudi kiygan, babl-ti uşlab çetga qarab turgan ösmir olmaxon",
    subs: "Ilova belgilaridan iborat qiyşiq minorani quçoqlagan xavotirli olmaxon",
    parent: "Dumaloq közoynakli ota-ona olmaxon tangani ikki bolasi yetmaydigan qilib uşlab turibdi",
    asleep: "Dumi ustida uxlab yotgan olmaxon, panjasi ostida uçta tanga",
    offer: "Sizga engaşib bitta jez tanga uzatayotgan malla olmaxon",
  },
  hero: {
    label: "Kiriş",
    cta: "Erta kirişga yoziliş",
    how: "Qanday işlaydi",
    who: "Kim uçun?",
    full: "Töliq versiyani körsatiş",
    hurry: "Şoşyapsizmi? Qisqa versiyani oçing",
    people: {
      me: {
        label: "Özim uçun",
        before: "Bugun sizda",
        after: "söm bor.",
        long: "Tiyin AI — barça kartalaringiz uçun mustaqil moliyaviy yordamçi. U xarajatlarni bank bildirişnomalaridan ajratadi, oldinda turgan tölovlarni hisobga oladi va qança pul qolganini aytadi. Pulingizni özida saqlamaydi.",
        brief: "Xarajatlarni ajratib, qança pul qolganini aytadigan mustaqil yordamçi.",
      },
      parent: {
        label: "Oilam uçun",
        before: "Madinada",
        after: "söm qoldi.",
        long: "Tez orada, bulutli sinxronlaş bilan: kunlik va haftalik limitlar, bolalar xarajatlari va umumiy oilaviy çat. Beş kişigaça.",
        brief: "Tez orada: beş kişigaça bölgan oila uçun limitlar, xarajatlar va umumiy maqsadlar.",
      },
      subs: {
        label: "Obunalarim köp",
        before: "Har oy bekorga",
        after: "söm ketyapti.",
        long: "Sinov muddati tugagan, narxi oşgan yoki ikki marta pul yeçilgan obunalar. Tiyin AI ularni topadi, bir yillik narxini körsatadi va keyingi tölovdan oldin eslatadi.",
        brief: "Tiyin AI unutilgan obunalarni topadi va uzaytirilişidan oldin eslatadi.",
      },
      business: {
        label: "Kafe yoki dökonim uçun",
        before: "Kafe foydasi",
        after: "söm, bu hafta.",
        long: "Tez orada: xaridlar, ijara va taxminiy soliqdan keyingi foyda, soliq taqvimi va buxgalter uçun eksport.",
        brief: "Tez orada: xaridlar, ijara va taxminiy soliqdan keyingi foyda.",
      },
    },
  },
  how: {
    title: "Qanday işlaydi",
    steps: [
      {
        title: "Kartalarni qöşing. Bank parolisiz.",
        body: "UZCARD, HUMO, Visa yoki Mastercard kartalarini 3D hamyonga qölda yoki kamera orqali qöşing. Tiyin AI heç qaçon bank loginingizni söramaydi.",
      },
      {
        title: "Ovoz va ruxsatlarni tanlang.",
        body: "Ovoz — ixtiyoriy. Bildirişnomalarga ruxsat ham: u faqat öqiş uçun va xarajatlar özi yozilişi uçun kerak. Ovoz bilan buyruq boşlaş mumkin, lekin ötkazmani doim özingiz PIN-kod yoki biometriya bilan tasdiqlaysiz.",
      },
      {
        title: "Kuzating, tejang, harakat qiling.",
        body: "Pul qayerga ketayotganini, qaysi kartada komissiyasiz P2P qolganini va nima ğayrioddiy ekanini köring. Tölaş vaqti kelganda Smart Bank Handoff bankingiz ilovasini oçadi.",
      },
    ],
  },
  day: {
    label: "Tiyin AI bilan bir kun",
    title: ["Bank bildirişnoma yuboradi.", "Tiyin AI tartibga soladi."],
    moments: [
      { when: "ertalab", says: "Bugun 85 ming söm sarflaşingiz mumkin. Ijara va telefon tölovi hisobga olingan." },
      { when: "tuşlikda", says: "Tuşlik 35 ming böldi. Buni bank bildirişnomasidan körib, «Kafe»ga yozdim. 50 ming qoldi." },
      {
        when: "bozorda",
        says: "Terminal ikki daqiqa oraliğida 18 mingdan ikki marta yeçdi. Bank uçun maʼlumotlarni tayyorlaymi?",
      },
      {
        when: "keçqurun",
        says: "Bugungi summadan oşmadingiz. Samarqand uçun 10 ming ajratamizmi? Men bank ilovasini oçaman, siz tasdiqlaysiz.",
      },
    ],
    yes: "Ha, tayyorla",
    no: "Hammasi töğri",
    saidYes: "Tayyor. Terminal, ikkala yeçiş vaqti va summasi bitta xabarda.",
    saidNo: "Yaxşi. Ikkita xarid deb yozaman.",
  },
  assistant: {
    title: ["Xarajatingizni ayting.", "Qolganini özi ajratadi."],
    body: [
      "Ruxsatingiz bilan Tiyin AI bank bildirişnomalarini öqiydi va karta tölovlarini özi ajratadi: transport, taksi va samokat, kafe, öyinlar, obunalar. Bozordagi naqd xarajatni esa ovoz bilan ayting yoki yozib yuboring.",
      "Tiyin AI sizdan kim qarzdor ekanini ham eslab qoladi va orzularingizni jamğarma maqsadiga aylantiradi.",
    ],
    today: "Bugun sizda",
    chat: "Tiyin AI bilan çat",
    prompt: "Unga ayting",
    reset: "Boşidan",
    empty: "Qarzlar va maqsadlar şu yerda turadi",
    opening: [
      "Xayrli tong. Ijara va telefon hisobga olingan.",
      "xöş, menda qança bor?",
      "Bugun 85 ming söm. Naqd tölasangiz, menga ayting.",
    ],
    items: {
      bazaar: { name: "Bozor", done: "Yozildi" },
      taxi: { name: "Taksi", done: "Aniqlandi" },
      loan: { name: "Azizga qarz", done: "Kuzatuvda" },
      goal: { name: "Quloqçin", done: "Maqsad" },
    },
    goalAsk: "640 minglik quloqçin olmoqçiman",
    goalReply: "Maqsad qilib qöyaymi? Haftasiga 80 mingdan ajratsangiz, sakkiz haftada yiğiladi.",
    goalYes: "Maqsad qiliş",
    goalNo: "Hozir emas",
    goalYesAsk: "ha, maqsad bölsin",
    goalYesReply: "Tayyor. Natijani kuzatib, har hafta eslatib turaman.",
    goalNoAsk: "hozir emas",
    goalNoReply: "Yaxşi. Heç narsa özgarmaydi.",
    goalDropAsk: "quloqçinni olib taşla",
    goalDropReply: "Olib taşladim. Endi u haqda eslatmayman.",
    taxiAsk: "taksiga 14 ming ketdi",
    taxiReply: (left) => `Bank bildirişnomasidan kördim va «Transport»ga yozdim. Sizda hali ham ${left} bor.`,
    bazaarAsk: "bozor, pomidor va non, 30 ming",
    bazaarReply: (left) => `«Oziq-ovqat»ga yozdim. ${left} qoldi.`,
    loanAsk: "azizga 20 ming qarz berdim",
    loanReply: (left) => `Eslab qoldim. ${left} qoldi.`,
    paidAsk: "aziz qarzini qaytardi",
    paidReply: (left) => `Qarz yopildi. Endi sizda ${left} bor.`,
    aziz: "Aziz",
    owes: "20 ming qarzdor",
    weekly: "haftasiga 80 ming",
    paid: "Qaytardi",
    drop: "Olib taşlaş",
  },
  subs: {
    title: "Siz unutib yuborgan ilovalarga pul tölayapsiz.",
    body: "Tiyin AI takroriy tölovlarni bank bildirişnomalaridan topadi, bir yillik narxini körsatadi va uzaytirilişidan oldin eslatadi. Sinab köring: keraksizlarini bosing. Haqiqatda obunani xizmatning özida siz bekor qilasiz.",
    every: "Har oy, misol uçun",
    surprise: "Ularning yarmida kutilmagan narsa bor.",
    keep: (month) => `Oyiga ${money(month)} söm yoningizda qoladi. Bir yilda bu ${money(month * 12)} söm.`,
    sweep: (n) => `${n} tasini olib taşlaş`,
    restore: "Qaytariş",
    cancel: "Bekor qiliş",
    cancelLabel: (name, price, status) => `${name} obunasini bekor qiliş, oyiga ${money(price)} söm, ${status}`,
    apps: {
      tv: "Qöşimça TV",
      storage: "Bulut",
      workouts: "Maşqlar",
      languages: "Tillar",
      filters: "Filtrlar",
      calm: "Sokin ohang",
      vpn: "VPN",
      meals: "Taomnoma",
    },
    due: (day) => `${day}-sanada`,
    price: "narxi oşgan",
    trial: "sinov tugagan",
    twice: "2 marta yeçilgan",
  },
  parents: {
    title: ["Limitni siz qöyasiz.", "Ular çatda söraydi."],
    body: [
      "Har bir bolaga kunlik yoki haftalik xarajat limitini bering va u oşganda ogohlantiriş oling. Köproq kerak bölsa, bola oilaviy çatda söraydi. Rozi bölsangiz, pulni öz bankingiz ilovasidan yuborasiz.",
      "Bitta tarif beş kişigaça bölgan oilaga möljallanadi: bulutli sinxronlaş va umumiy maqsadlar bilan.",
    ],
    yours: "Sizning telefoningiz",
    ask: "Jasur 60 ming sömlik skeyt ğildiraklarini olmoqçi. Bu uning kunlik limitidan köp.",
    yes: "Ha, mayli",
    later: "Bu hafta emas",
    talk: "Avval gaplaşamiz",
    undo: "Fikrni özgartiriş",
    outcomes: {
      yes: { you: "Tayyor. Jasurga aytdim, unda 35 ming qoldi.", kid: "Dadang rozi. Olsang böladi!" },
      later: {
        you: "Yaxşi. Bu hafta limit özgarmasligini unga aytdim.",
        kid: "Bu hafta emas. Yangi limit boşlanganda eslataman.",
      },
      talk: {
        you: "Yaxşi. Keçki ovqatdan keyin ikkalangizga eslataman.",
        kid: "Dadang avval gaplaşmoqçi. Keçki ovqatdan keyin eslataman.",
      },
    },
    waiting: "Ğildiraklar haqida dadangdan söradim. Biroz kutib tur.",
    family: [
      { name: "Madina, 9", note: "bu haftaga 40 ming qoldi" },
      { name: "Jasur, 13", note: "limit: kuniga 20 ming" },
    ],
    his: "Jasurning telefoni",
    saved: "söm skeyt uçun yiğilgan",
  },
  business: {
    title: ["Savdo köp — hali foyda emas.", "Qança qolganini köring."],
    body: [
      "Kafe, dökon va yakka tartibdagi tadbirkorlar uçun. Tiyin AI tuşum, yetkazib beruvçilar va ijarani hisobga oladi, egasiga esa qisqa xulosa yozadi.",
      "U soliqni taxminan hisoblaydi, qança ajratişni aytadi va muddatlarni eslatadi. Soliqni avtomatik tölaş kelajakdagi litsenziyali hamkorlar va E-IMZOga boğliq.",
    ],
    yours: "Kafengiz, şu hafta",
    leftLabel: (left) => `${left} söm qoldi`,
    from: (sales) => `söm qoldi, tuşum ${sales} edi`,
    tap: "Olib taşlaş uçun xarajatni bosing",
    costs: { purchases: "Xaridlar", rent: "Ijara", tax: "Soliq jamğarmasi" },
  },
  features: {
    title: "Endi özingiz qilmaydigan mayda işlar",
    note: "Tiyin AI hozir erta kiriş bosqiçida. Imkoniyatlar bosqiçma-bosqiç yoqiladi, şuning uçun ayrimlari sizdagi versiyada hali bölmasligi mumkin.",
    cards: [
      {
        title: "Barça kartalar. Hammasi toifalarda.",
        body: "Tiyin AI bankning push va SMS bildirişnomalarini faqat roziligingiz bilan öqiydi va tölovlarni ajratadi: transport, taksi va samokat, kafe, Spotify, Yandex, Uzum va PS Plus kabi obunalar, Steam, Epic va Riot öyinlari.",
        plans: "Free va Pro",
      },
      {
        title: "Komissiyasiz kartadan yuboring.",
        body: "Har bir kartada oylik komissiyasiz P2P limitining qança qismi işlatilganini kuzating. Ötkazmadan oldin Tiyin AI arzonroq yoki foydaliroq kartani tavsiya qiladi. Limit va komissiyalarni bankingiz belgilaydi.",
        plans: "Pro",
      },
      {
        title: "Ikki marta yeçildimi? Darrov bilasiz.",
        body: "Terminal pulni ikki marta yeçganga öxşasa, obuna qimmatlaşsa yoki xarajat odatdagidan keskin oşsa, ogohlantiriş keladi.",
        plans: "Pro",
      },
      {
        title: "«Obunalar kuşandasi».",
        body: "Barça takroriy tölovlar, ularning bir yillik narxi va uzaytiriliş sanasi. Eslatma pul yeçilişidan oldin keladi.",
        plans: "Pro",
      },
      {
        title: "Çekni skanerlang. Hisobni böling.",
        body: "Fiskal QR-kodni (ofd.soliq.uz) skanerlang yoki qoğoz çekni suratga oling. Tiyin AI xaridlarni birma-bir körsatadi va qaysi döstingiz qança berişini hisoblaydi.",
        plans: "Pro",
      },
      {
        title: "Barça keşbek bitta hisobda.",
        body: "Keşbek jamğarmasi kartalaringizdagi keşbekni qöşib, maqsadingizga hisoblaydi. Bu faqat hisob: pulning özi bankdagi hisoblaringizda qoladi. Avtomatik ötkaziş keyinroq, litsenziyali hamkorlar orqali paydo bölişi mumkin.",
        plans: "Maqsadlar Freeda, keşbek Proda",
      },
      {
        title: "Naqd pul, bozor va kim kimdan qarz.",
        body: "Naqd sarflaganingizni ayting yoki yozing, bir neça soniyada qayd etiladi. Tiyin AI bergan va olgan qarzlaringizni ham eslab qoladi.",
        plans: "Matn Freeda, ovoz Proda",
      },
    ],
  },
  pricing: {
    title: "Bepul boşlang. Keragini qöşing.",
    start: "Bepul yoziliş",
    join: "Kutiş röyxatiga",
    price: {
      free: "0 UZS",
      pro: "Sömdagi narxi işga tuşganda eʼlon qilinadi",
      student: "Çegirmali narx sömda, işga tuşganda eʼlon qilinadi",
      family: "Sömdagi narxi işga tuşganda eʼlon qilinadi",
      business: "Sömdagi narxi işga tuşganda eʼlon qilinadi",
    },
    unlimited: "Çeklanmagan",
    note: "Mamlakat içidagi barça narxlar özbek sömida (UZS). AQŞ dollari faqat valyuta kartalarini hisobga oliş uçun işlatiladi.",
    principle: "Hisobni aniq qoidalar yuritadi. Suhbatni AI olib boradi. Şuning uçun summalaringizni heç qaçon til modeli öylab topmaydi.",
    plans: {
      free: {
        fits: "Odat qiliş uçun",
        caption: "ta karta",
        gets: [
          "Avtomatik toifalar",
          "Smart Bank Handoff: bank ilovasiga ötiş",
          "Bitta jamğarma maqsadi",
        ],
      },
      pro: {
        fits: "Pulingiz töliq nazoratda",
        caption: "karta, UZS va USD hisobi",
        gets: [
          "AI çat va ovoz",
          "Aqlli P2P limitlari",
          "Çekni böliş",
          "Ğayrioddiy xarajat ogohlantirişi",
          "«Obunalar kuşandasi»",
          "Keşbek jamğarmasi",
        ],
      },
      student: {
        fits: "Talaba byudjetiga mos Pro",
        caption: "universitet talabalari uçun",
        gets: [
          "Prodagi hamma narsa",
          "Universitet talabalari uçun arzonroq narx",
        ],
      },
      family: {
        fits: "Butun oila uçun",
        caption: "kişi",
        gets: [
          "Telefonlar orasida bulutli sinxronlaş",
          "Bolalar xarajatlari",
          "Kunlik va haftalik limitlar",
          "Umumiy maqsadlar",
          "Oilaviy AI çat",
        ],
      },
      business: {
        fits: "Kafe, dökon yoki YTT uçun",
        caption: "foyda, xarajat va soliq",
        gets: [
          "Foyda va zarar",
          "Yetkazib beruvçilar va ijara hisobi",
          "Soliq taqvimi va jamğarmasi",
          "Keyinroq: litsenziyali hamkorlar va E\u2060-\u2060IMZO orqali soliqni avtomatik tölaş",
        ],
      },
    },
  },
  questions: {
    title: "Örinli savollar",
    list: [
      {
        ask: "Tiyin AI bankmi?",
        answer:
          "Yöq. Bu UZCARD, HUMO, Visa va Mastercard kartalari bilan işlaydigan mustaqil şaxsiy moliya yordamçisi. U pulingizni uşlab turmaydi, saqlamaydi va hisob-kitob qilmaydi.",
      },
      {
        ask: "U pulimni ötkaza oladimi?",
        answer:
          "Öziça — yöq. Smart Bank Handoff oluvçi maʼlumotlarini tayyorlaydi va bankingiz ilovasini oçadi, siz esa u yerda PIN-kod yoki biometriya bilan tasdiqlaysiz. Tiyin AI bank parollarini saqlamaydi va boşqa ilovalarni Androiddagi AccessibilityService orqali boşqarmaydi.",
      },
      {
        ask: "U bankimga ulanganmi?",
        answer:
          "Hozirça yöq: bank APIlariga amaldagi ulanişimiz yöq. Tiyin AI modulli PaymentRail arxitekturasi asosida qurilgan. U hamkorliklar işga tuşgaç, litsenziyali BaaS hamkorlar, tölov şlyuzlari hamda Özbekistonda rejalaştirilgan Open Banking va yagona P2P infratuzilmasiga ulanişga möljallangan.",
      },
      {
        ask: "Maʼlumotlarim qayerda saqlanadi?",
        answer:
          "Tiyin AI maxfiylikni birinçi öringa qöyadigan gibrid arxitekturaga ega. Asosiy hisob telefoningizda işlaydi. Bulutli AI ixtiyoriy: u roziligingiz bilan yoqiladi va şaxsiy maʼlumotlari yaşirilgan matnni oladi. Sinxronlaş va boşqa bulutli imkoniyatlar Özbekistonda şifrlangan holda saqlaş, Konstitutsiyaning 31-moddasi va «Şaxsiy maʼlumotlar töğrisida»gi ÖRQ-547-son Qonunni hisobga olib hamda maʼlumotlarni eksport qiliş yoki butunlay öçiriş huquqi bilan loyihalanmoqda.",
      },
      {
        ask: "Hisobni ham AI qiladimi?",
        answer:
          "Yöq. Summalar, toifalar, limitlar va ogohlantirişlar Rust va SQLda yozilgan aniq qoidalar bilan hisoblanadi, şuning uçun bir xil maʼlumot doim bir xil natija beradi. AI ovoz, çat va maslahatlar uçun javob beradi. Bu moliyaviy konsultatsiya emas.",
      },
      {
        ask: "Kartalarni qanday qöşaman?",
        answer:
          "Karta maʼlumotlarini kiriting yoki kamerani unga tuting. Bankka kiriş yoki şaxsni tasdiqlaş şart emas. Free tarifida uçtagaça karta qöşiş mumkin.",
      },
      {
        ask: "Şunçaki gapirsam böladimi?",
        answer:
          "Ovoz ixtiyoriy va Pro tarifiga kiradi. Bozorda qança sarflaganingizni ayting, u yozib qöyadi. Ovoz bilan ötkazmani tayyorlaş ham mumkin, lekin tasdiqlab bölmaydi: buni doim özingiz qölda, PIN-kod yoki biometriya bilan qilasiz.",
      },
      {
        ask: "Yana nimalar qöşiladi?",
        answer:
          "Student, Family va Business tariflari, bulutli sinxronlaş va keşbekni avtomatik ötkaziş. Business taxminiy soliq hisobi va soliq taqvimidan boşlanadi. Soliqni avtomatik tölaş litsenziyali BaaS hamkorlar va E-IMZOga boğliq.",
      },
    ],
  },
  start: {
    title: ["Tiyin — eng kiçik tanga.", "Bittasidan boşlang."],
    body: "Özbekistonda u sömning yuzdan bir qismi. Bu söz dastlab olmaxonni anglatgan: bir paytlar olmaxon möynasi pul örnida işlatilgan. Olmaxondek oz-ozdan jamğariş — Tiyin AI va «1 tiyin» tangamizning ğoyasi şu.",
    swept: (k) => `Hozirgina oyiga ${money(k)} sömlik namunaviy obunalarni bekor qildingiz. Haqiqiylarini ham topamizmi?`,
    telegramLabel: "Telegramda qöşiling",
    submitFree: "Bepul yoziliş",
    submit: (plan) => `${plan} uçun yoziliş`,
    plan: "Qiziqtirgan tarif:",
    telegramHint: "Kutiş röyxati va fikr-mulohaza uçun Telegram botimizni oçadi.",
    feedback: "Fikr-mulohaza",
    contact: "Email yoziş",
  },
};
