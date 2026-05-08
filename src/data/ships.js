export const categories = [
  { id: 'all', name: 'Barchasi', icon: '⚓' },
  { id: 'passenger', name: "Yo'lovchi kemalar", icon: '🛳️' },
  { id: 'cargo', name: 'Yuk kemalari', icon: '📦' },
  { id: 'military', name: 'Harbiy kemalar', icon: '🛡️' },
  { id: 'special', name: 'Maxsus kemalar', icon: '🔧' },
  { id: 'small', name: 'Kichik kemalar', icon: '⛵' },
];

export const ships = [
  {
    id: 'liner',
    name: "Yo'lovchi layneri",
    categoryId: 'passenger',
    drawing: 'liner',
    purpose: "Yo'lovchilarni uzoq masofalarga olib boradi va dengiz sayohatlari uchun ishlatiladi.",
    description:
      "Layner suzuvchi shaharga o'xshaydi: unda kayutalar, restoranlar, dam olish joylari, tibbiyot punkti va ko'ngilochar hududlar bo'lishi mumkin.",
    length: '200-360 m',
    speed: '35-45 km/soat',
    crew: '500-1500 kishi',
    facts: [
      "Katta laynerlarda bir nechta paluba va minglab kayutalar bo'ladi.",
      'Zamonaviy laynerlarda chayqalishni kamaytiradigan stabilizatsiya tizimlari mavjud.',
      "Layner marshrutlari ko'pincha bir nechta davlat va portlardan o'tadi.",
    ],
  },
  {
    id: 'cargo',
    name: 'Konteyner tashuvchi kema',
    categoryId: 'cargo',
    drawing: 'cargo',
    purpose: 'Turli portlar orasida tovarlar solingan konteynerlarni tashiydi.',
    description:
      "Konteyner kemalari jahon savdosining muhim qismidir. Palubadagi konteynerlar katta konstruktor kabi qator qilib joylashtiriladi.",
    length: '150-400 m',
    speed: '30-45 km/soat',
    crew: '15-35 kishi',
    facts: [
      'Bitta konteyner tashuvchi kema minglab standart konteynerlarni olib yurishi mumkin.',
      'Konteynerlar port kranlari yordamida tez yuklanadi va tushiriladi.',
      'Bunday kemalar texnika, kiyim-kechak, oziq-ovqat va mashina qismlarini yetkazishga yordam beradi.',
    ],
  },
  {
    id: 'tanker',
    name: 'Tanker',
    categoryId: 'cargo',
    drawing: 'tanker',
    purpose: "Neft, yoqilg'i, kimyoviy suyuqliklar yoki suv kabi suyuq yuklarni tashiydi.",
    description:
      "Tanker ichida katta germetik sisternalar bo'ladi. Ular xavfsizlik va barqarorlik uchun alohida bo'limlarga ajratiladi.",
    length: '180-330 m',
    speed: '25-35 km/soat',
    crew: '20-40 kishi',
    facts: [
      'Tankerlar murakkab nasos va quvur tizimlariga ega.',
      "Xavfsizlik uchun yuk bo'limlari sensorlar orqali nazorat qilinadi.",
      "Ba'zi tankerlar juda katta bo'lgani uchun sayoz kanallardan o'ta olmaydi.",
    ],
  },
  {
    id: 'sailboat',
    name: 'Yelkanli kema',
    categoryId: 'small',
    drawing: 'sailboat',
    purpose: "Shamol kuchi bilan harakatlanadi va sport, o'qish hamda sayohat uchun ishlatiladi.",
    description:
      'Yelkanli kemaning asosiy qismi yelkandir. Yelkan shamolni ushlab, kemaning dvigatelsiz yoki kam yordam bilan harakatlanishiga yordam beradi.',
    length: '6-60 m',
    speed: '10-30 km/soat',
    crew: '1-50 kishi',
    facts: [
      "Yelkanli kemalar faqat shamol yo'nalishida emas, unga burchak ostida ham suza oladi.",
      "Yelkanlarni boshqarish uchun shamol va harakat yo'nalishini bilish kerak.",
      "Tarixda yelkanli kemalar uzoq dengiz safarlarining asosiy vositasi bo'lgan.",
    ],
  },
  {
    id: 'submarine',
    name: 'Suvosti kemasi',
    categoryId: 'military',
    drawing: 'submarine',
    purpose: 'Suv ostida harakatlanadi va razvedka, himoya yoki ilmiy vazifalarni bajaradi.',
    description:
      "Suvosti kemasida mustahkam korpus, ballast sisternalari va suv ostida kuzatish uchun maxsus asboblar bo'ladi.",
    length: '30-170 m',
    speed: '20-55 km/soat',
    crew: '20-150 kishi',
    facts: [
      "Cho'kish uchun kema ballast sisternalariga suv oladi.",
      "Periskop kema to'liq yuzaga chiqmasdan atrofni kuzatishga yordam beradi.",
      "Ba'zi suvosti kemalari suv ostida juda uzoq vaqt qola oladi.",
    ],
  },
  {
    id: 'carrier',
    name: 'Samolyot tashuvchi kema',
    categoryId: 'military',
    drawing: 'carrier',
    purpose: 'Samolyot va vertolyotlar uchun suzuvchi baza vazifasini bajaradi.',
    description:
      "Bunday kemada keng uchish palubasi, angarlar, boshqaruv markazi va aviatsiyaga xizmat ko'rsatish tizimlari bor.",
    length: '250-340 m',
    speed: '50-60 km/soat',
    crew: '3000-6000 kishi',
    facts: [
      "Uchish palubasi suv ustidagi kichik aeroportga o'xshaydi.",
      "Samolyotlar tez uchish va qo'nish uchun maxsus tizimlardan foydalanadi.",
      "Samolyot tashuvchi kema odatda uni himoya qiladigan boshqa kemalar bilan birga harakatlanadi.",
    ],
  },
  {
    id: 'icebreaker',
    name: 'Muz yoruvchi kema',
    categoryId: 'special',
    drawing: 'icebreaker',
    purpose: "Boshqa kemalar o'tishi uchun muzlar orasidan yo'l ochadi.",
    description:
      "Muz yoruvchi kemaning korpusi juda mustahkam bo'ladi. U muz ustiga chiqib, o'z og'irligi bilan muzni sindiradi.",
    length: '80-170 m',
    speed: '20-35 km/soat',
    crew: '50-150 kishi',
    facts: [
      'Muz yoruvchi kemalar shimoliy hududlarga yuk yetkazishda yordam beradi.',
      "Ba'zi muz yoruvchi kemalar atom energiyasida ishlaydi.",
      "Korpus shakli kemaning muzlar orasida tiqilib qolmasligiga yordam beradi.",
    ],
  },
  {
    id: 'fishing',
    name: 'Baliq ovlash kemasi',
    categoryId: 'special',
    drawing: 'fishing',
    purpose: 'Baliq ovlash, saqlash va bazan qayta ishlash uchun ishlatiladi.',
    description:
      "Baliq ovlash kemasida to'rlar, lebedkalar, sovutkich kameralar va jamoa uchun ish palubasi bo'ladi.",
    length: '15-120 m',
    speed: '15-30 km/soat',
    crew: '5-80 kishi',
    facts: [
      'Katta baliq ovlash kemalari dengizda bir necha hafta ishlashi mumkin.',
      'Sovutkich kameralar baliqni portga yetguncha yangi saqlaydi.',
      "Baliq to'dalarini topish uchun exolot va navigatsiya qurilmalari ishlatiladi.",
    ],
  },
  {
    id: 'tugboat',
    name: 'Buksir',
    categoryId: 'special',
    drawing: 'tugboat',
    purpose: "Katta kemalarga portga kirish, burilish va qirg'oqqa bog'lanishda yordam beradi.",
    description:
      "Buksir kichik, lekin juda kuchli kema. U katta kemalarni tor joylarda itaradi yoki tortadi.",
    length: '20-45 m',
    speed: '20-25 km/soat',
    crew: '3-8 kishi',
    facts: [
      'Buksir kuchli dvigatellar va mustahkam korpusga ega.',
      'U tor portlar va kanallarda ayniqsa muhim hisoblanadi.',
      "Ba'zi buksirlar suv purkagichlar yordamida yong'inlarni o'chira oladi.",
    ],
  },
];

export function getCategoryById(categoryId) {
  return categories.find((category) => category.id === categoryId);
}

export function getShipById(shipId) {
  return ships.find((ship) => ship.id === shipId);
}
