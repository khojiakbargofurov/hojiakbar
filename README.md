# hojiakbar

Hojiakbar G‘ofurovning shaxsiy portfoliosi.

Next.js App Router, TypeScript va oddiy CSS. Shriftlar lokal paketlardan yuklanadi. Sayt bazasiz ishlaydi. Uchala tildagi sahifalar build paytida tayyorlanadi.

## Lokal ishga tushirish

Node.js 24 va npm bilan sinovdan o‘tkazildi. Terminalda loyiha papkasini oching.

```sh
npm ci
npm run dev -- --hostname localhost
```

Saytni [o‘zbekcha](http://localhost:3000/), [inglizcha](http://localhost:3000/en) yoki [nemischa](http://localhost:3000/de) oching. Serverni to‘xtatish uchun terminalda Ctrl+C bosing.

Tayyor versiyani lokal tekshirish uchun avval dev serverni to‘xtating, keyin quyidagilarni bajaring.

```sh
npm run build
npm start -- --hostname localhost
```

Bu buyruqlar saytni internetga joylamaydi.

## Kontentni tahrirlash

[content.ts](./content.ts) faylida matnlarning o‘zbekcha, inglizcha va nemischa shakllari yonma-yon turadi. Masalan, `t("Dasturlash", "Programming", "Programmierung")`. Dev rejimida o‘zgarishlarni saqlash kifoya. Tayyor versiyada qayta build qiling.

| Kalit | Nima o‘zgaradi |
| --- | --- |
| `profile` | Ism, kasb, hudud, vaqt mintaqasi, portret, dekorativ imzo, kirish va tarjimayi hol |
| `nav`, `labels` | Menyu, tugmalar va holat yozuvlari |
| `skills` | Ko‘nikmalar va toifalar |
| `projects` | Kartalar, loyiha sahifalari, havolalar va muqovalar |
| `timeline` | Faoliyat, musobaqalar yoki o‘quvchi loyihalari |
| `certificates` | Sertifikat nomi. Tashkilot va sana ixtiyoriy. |
| `topics`, `posts` | Blog filtrlari va chop etiladigan maqolalar |
| `contacts` | Telegram, Instagram, LinkedIn, GitHub va email |
| `cv`, `jobs`, `education` | Uch tildagi CV, ish tajribasi va ta’lim davrlari |

### CV’ni yangilash

«Men haqimda» bo‘limidagi tugma sahifa tiliga mos PDF’ni yuklaydi. [content.ts](./content.ts) dagi `jobs` va `education` ro‘yxatlari saytda ham, CV’da ham ishlatiladi. Loyihani `slug` bilan tanlasangiz, nomi, texnologiyalari va havolasi `projects` dan olinadi. Faqat CV’da ko‘rsatiladigan loyiha uchun Bog‘cha CRM yozuviga qarang.

Matn yoki kontaktlarni o‘zgartirgach, Node.js 24 va Google Chrome o‘rnatilgan kompyuterda `npm run cv` buyrug‘ini bajaring. [public/cv](./public/cv/) ichidagi uchta faylni ochib ko‘ring. Matn bir sahifaga sig‘masa, uni qisqartiring yoki [scripts/cv.css](./scripts/cv.css) ni moslang. Sayt bilan birga yangilangan PDF’larni ham saqlang. Asl shaxsiy CV’ni `public` ichiga joylamang.

### Portretni yangilash

Bosh sahifa va Open Graph uchun `public/images/hojiakbar-studio.webp` ishlatiladi. Bu Hojiakbar yuborgan fotosurat asosida ImageGen bilan tayyorlangan qora-oq portret. Asl surat `originals/hojiakbar.jpg` manzilida lokal saqlanadi va ommaviy fayllarga kirmaydi.

1. Yangi kvadrat suratni `public/images/` papkasiga boshqa nom bilan joylang.
2. `content.ts` faylida `profile.portrait` va `profile.portraitAlt` qiymatlarini yangilang.
3. Boshqa nomli surat doira shaklida chiqadi. Qoramtir rejimdagi maxsus kontur faqat `hojiakbar-studio.webp` ga moslangan. Ikkala rang rejimida ko‘rinishini tekshiring.

Dekorativ yozuv shrift bilan terilgan. Loyiha muqovalari mavzuga oid illyustratsiyalar. ImageGen so‘rovlari va fayl yo‘llari [images.md](./images.md) da.

### Aloqa

`contacts` da faqat o‘zingiz tasdiqlagan ijtimoiy profilning to‘liq HTTPS manzilini yozing. `Email` uchun oddiy email manzilini kiriting, sayt `mailto:` ni qo‘shadi. Bo‘sh satrga tegishli havola yashiriladi. Hammasi bo‘sh bo‘lsa, tashrifchi manzillar e’lon qilinmaganini ko‘radi. «Bog‘lanish» shu bo‘limga olib boradi. Xabar yuboruvchi forma yo‘q.

`content.ts` dagi ma’lumotlar ommaga ko‘rinadi. Token, maxfiy kalit yoki shaxsiy yozishmalarni kiritmang.

### Loyihalar va faoliyat

`projects` dagi yozuvni namuna sifatida nusxalang. Har bir `slug` betakror bo‘lsin. Kichik lotin harflari, raqam va defis ishlating. `image` uchun 3:2 nisbatdagi rasm tanlang. `tags` ga tasdiqlangan texnologiya yoki formatlarni kiriting. `status`, `demo` va `website` ixtiyoriy. Ishlayotgan sayt uchun `website` (masalan, prufung.uz), demo uchun `demo` yozing. `goal` va `example` loyiha sahifasida chiqadi. Manzillar avtomatik yaratiladi, masalan `/projects/ziyo-code`, `/en/projects/ziyo-code` va `/de/projects/ziyo-code`.

`timeline` ro‘yxatiga `title` bilan yozuv qo‘shing. Tavsif uchun `detail`, tasdiqlangan sana uchun `date` maydonini to‘ldiring. Ikkalasi ham ixtiyoriy. Ro‘yxat tartibi sahifadagi ketma-ketlikni belgilaydi.

### Blog

`posts` hozir bo‘sh. Tayyor maqolangiz bo‘lganda quyidagi tuzilmani o‘z matnlaringiz bilan to‘ldiring. Ro‘yxatdagi har bir yozuv ochiq e’lon qilinadi. Qoralamalarni bu yerga kiritmang.

```ts
{
  slug: "maqola-manzili",
  topic: "coding",
  title: t("Sarlavha", "Title", "Titel"),
  summary: t("Qisqa mazmun", "Summary", "Zusammenfassung"),
  paragraphs: [
    t("Birinchi xatboshi", "First paragraph", "Erster Absatz"),
    t("Ikkinchi xatboshi", "Second paragraph", "Zweiter Absatz"),
  ],
}
```

Mavzu kalitlari `ai`, `coding`, `robotics` va `growth`. Kartalar, filtrlar, maqola sahifalari va sitemap avtomatik yangilanadi.

## Animatsiyalarni solishtirish

[Yangi effektli sahifa](http://localhost:3000/) va [avvalgi ko‘rinish](http://localhost:3000/?effects=off) ni ikkita oynada oching. Kursorni portret atrofida va loyiha kartalari ustida harakatlantiring, keyin rang rejimini almashtiring. `?effects=off` faqat shu sahifaga ta’sir qiladi. Uchala yangi effektni butun saytda o‘chirish uchun `content.ts` ichidagi `extraMotion` qiymatini `false` qiling. Oldingi animatsiyalar saqlanadi.

## SEO va tekshiruvlar

Asosiy manzil [https://hojiakbargofurov.uz](https://hojiakbargofurov.uz). Vercel Production muhitida `SITE_URL=https://hojiakbargofurov.uz` bo‘lishi kerak. Qiymat berilmasa, [site.mjs](./site.mjs) shu manzilni ishlatadi. Domen o‘zgarsa, ikkala joyni yangilab, saytni qayta build qiling.

Canonical, hreflang, Open Graph, [sitemap.xml](https://hojiakbargofurov.uz/sitemap.xml) va [robots.txt](https://hojiakbargofurov.uz/robots.txt) shu manzilga bog‘langan. Ikkala eski `vercel.app` manzilini Next.js, `www` manzilini esa Vercel asosiy domenga 308 bilan yo‘naltiradi.

Lokal server ishlab turganda, Google Chrome o‘rnatilgan kompyuterda ikkinchi terminaldan `npm test` buyrug‘ini bajaring. Playwright 1440 × 900, 768 × 1024 va 390 × 844 ekranlarda sahifalar, til, mavzu, ichki navigatsiya, blog filtri, klaviatura, reduced motion va konsolni tekshiradi. Axe asosiy sahifalarda accessibility bo‘yicha avtomatik sinov o‘tkazadi. Boshqa port uchun `TEST_URL=http://localhost:3001 npm test` ishlating. Sinovlar boshlang‘ich loyiha nomlari va tartibiga bog‘langan, ular o‘zgarsa `scripts/check.mjs` ni ham moslang.

[Skrinshotlar](./screenshots/) har sinovda yangilanadi. [Desktop](./screenshots/1440.png) · [Planshet](./screenshots/768.png) · [Mobil](./screenshots/390.png) · [To‘liq sahifa](./screenshots/full.png)
