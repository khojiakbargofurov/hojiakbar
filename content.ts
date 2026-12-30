export type Language = "uz" | "en";
export type Text = Record<Language, string>;
const t = (uz: string, en: string): Text => ({ uz, en });

export const profile = {
  firstName: "Hojiakbar",
  lastName: "G‘ofurov",
  portrait: "/images/hojiakbar-studio.webp",
  portraitAlt: t("Hojiakbar G‘ofurov portreti", "Portrait of Hojiakbar G‘ofurov"),
  signature: "Hojiakbar G",
  location: t("Farg‘ona, O‘zbekiston", "Fergana, Uzbekistan"),
  timezone: "Asia/Tashkent",
  role: t("IT va robototexnika o‘qituvchisi", "IT and robotics teacher"),
  availability: t("Hamkorlikka ochiqman", "Open to collaboration"),
  headline: [
    t("Ta’lim.", "Education."),
    t("Texnologiya.", "Technology."),
    t("Innovatsiya.", "Innovation."),
  ],
  intro: t(
    "IT, robototexnika va sun’iy intellekt orqali yangi avlodga texnologiyani o‘rgataman va raqamli loyihalar yarataman.",
    "I teach the next generation through IT, robotics and artificial intelligence, and build digital projects.",
  ),
  about: [
    t(
      "Robbit akademiyasida yoshlarga dasturlash va robototexnikani o‘rgataman. Darslarimda kod bilan haqiqiy qurilma o‘rtasidagi bog‘liqlikni ko‘rsatishni yaxshi ko‘raman.",
      "I teach programming and robotics at Robbit Academy. I love showing students how the code they write can control a physical device.",
    ),
    t(
      "Farg‘onadagi StartupFest musobaqasida men loyiha bilan qatnashdim, o‘quvchilarim esa RoboSumo yo‘nalishida bellashdi. Ikki jamoamiz 3- va 6-o‘rinlarni egalladi.",
      "At StartupFest in Fergana, I presented a project while my students competed in RoboSumo. Two of our teams finished third and sixth.",
    ),
    t(
      "Darsdan tashqari AI vositalari bilan tajriba qilaman, veb-loyihalar yarataman va ta’lim sohasidagi startaplarni kuzataman.",
      "Outside the classroom, I experiment with AI tools, build web projects and follow education startups.",
    ),
  ],
  invitation: t("Keling, birga ishlaymiz", "Let’s work together"),
  contact: t(
    "Ta’lim, robototexnika, AI va veb-loyihalar bo‘yicha hamkorlik takliflariga ochiqman.",
    "I welcome collaborations in education, robotics, AI and web development.",
  ),
};
export const contacts = {
  Telegram: "https://t.me/hojiakbargofurov",
  Instagram: "https://www.instagram.com/hojiakbargofurov_/",
  LinkedIn: "https://www.linkedin.com/in/khojiakbaruz/",
  GitHub: "",
  Email: "",
};

export const nav = {
  home: t("Bosh sahifa", "Home"),
  about: t("Men haqimda", "About me"),
  projects: t("Loyihalar", "Projects"),
  activity: t("Faoliyat", "Experience"),
  blog: t("Blog", "Blog"),
};
export const labels = {
  skip: t("Asosiy mazmunga o‘tish", "Skip to content"),
  language: t("Tilni tanlash", "Choose language"),
  theme: t("Rang rejimini almashtirish", "Toggle theme"),
  menu: t("Menyu", "Menu"),
  projects: t("Loyihalarim", "My projects"),
  contact: t("Bog‘lanish", "Contact"),
  scroll: t("Pastga suring", "Scroll down"),
  top: t("Yuqoriga", "Back to top"),
  skills: t("Ko‘nikmalar", "Skills"),
  activity: t("Ta’lim va faoliyat", "Education and experience"),
  certificates: t("Sertifikatlar", "Certifications"),
  all: t("Barchasi", "All"),
  empty: t(
    "Hozircha maqola chop etilmagan.",
    "No articles have been published yet.",
  ),
  emptyTopic: t(
    "Bu mavzuda hozircha maqola yo‘q.",
    "No articles on this topic yet.",
  ),
  emptyContact: t(
    "Aloqa manzillari hozircha e’lon qilinmagan.",
    "Contact details are not yet public.",
  ),
  goal: t("Maqsad", "Goal"),
  example: t("Foydalanish misoli", "Example use"),
  demo: t("Demoni ochish", "Open demo"),
  website: t("Saytni ochish", "Visit website"),
  next: t("Keyingi loyiha", "Next project"),
  tags: t("Texnologiya va format", "Technology and format"),
};
export const skills = [
  {
    title: t("Dasturlash", "Programming"),
    items: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    title: t("Veb-ishlanmalar", "Web development"),
    items: ["React", "FastAPI", "Supabase", "Firebase"],
  },
  { title: t("Vositalar", "Tools"), items: ["GitHub", "Vercel"] },
  {
    title: t("AI va robototexnika", "AI and robotics"),
    items: [t("Robototexnika", "Robotics"), t("AI vositalari", "AI tools")],
  },
];
// Public profile and activity: https://uz.linkedin.com/in/khojiakbaruz
export type Milestone = { title: Text; detail?: Text; date?: string | Text };
export const timeline: Milestone[] = [
  {
    title: t("Robbit Academy", "Robbit Academy"),
    date: t("2024-yil dekabrdan hozirgacha", "December 2024 – Present"),
    detail: profile.role,
  },
  {
    title: t("Najot Ta’lim", "Najot Ta’lim"),
    date: t("2026-yil noyabrdan", "Since November 2026"),
    detail: t(
      "Dasturlash bo‘yicha ta’lim va kasbiy rivojlanish",
      "Programming courses and professional development",
    ),
  },
  {
    title: t("Ziyo Code", "Ziyo Code"),
    detail: t(
      "Ta’lim platformasi yaratuvchisi",
      "Creator of the Ziyo Code learning platform",
    ),
  },
  {
    title: t("Robbit’da ko‘ngillilik", "Volunteering at Robbit"),
    date: t("2025-yil aprel", "April 2025"),
    detail: t(
      "Farg‘ona filialida ustozlar va o‘quvchilar bilan birga ekologik shanbalik tashkil qildik.",
      "I helped organise a community clean-up with teachers and students at the Fergana branch.",
    ),
  },
  {
    title: t("Farg‘ona davlat universiteti", "Fergana State University"),
    date: "2021–2025",
  },
];

export const certificates: {
  title: string | Text;
  issuer?: string;
  date?: Text;
}[] = [
  {
    title: "telc Deutsch B1",
    date: t("2026-yil 15-dekabr", "15 December 2026"),
  },
  {
    title: "SMM AI Savodxon",
    issuer: "JSC AloqaBank",
    date: t("2026-yil yanvar", "January 2026"),
  },
  {
    title: "Osnova Figma Praktikum",
    issuer: "OSNOVA",
    date: t(
      "2025-yil martda berilgan, aprel oyida muddati tugagan",
      "Issued March 2025, expired April 2025",
    ),
  },
  { title: "Zertifikat A1", issuer: "Blitz nemis tili markazi" },
];

export type Project = {
  slug: string;
  name: string;
  image: string;
  summary: Text;
  status?: Text;
  tags: (string | Text)[];
  goal: Text;
  example: Text;
  demo?: string;
  website?: string;
};
export const projects: Project[] = [
  {
    slug: "ziyo-code",
    name: "Ziyo Code",
    image: "/images/ziyocode.webp",
    summary: t(
      "Python va JavaScript masalalarini o‘yin tarzida yechish uchun veb-platforma va Telegram Mini App.",
      "A web platform and Telegram Mini App for solving Python and JavaScript challenges through play.",
    ),
    status: t("Demo mavjud", "Demo available"),
    demo: "https://ziyocode-arcane.vercel.app/",
    tags: ["Python", "JavaScript", "Telegram Mini App"],
    goal: t(
      "Dasturlashni endi o‘rganayotganlar uchun muntazam mashq qilishni qiziqarli qilish. Har bir masala bitta tushunchani kodda sinab ko‘rish uchun imkoniyat beradi.",
      "Make regular coding practice engaging for beginners. Each puzzle is a chance to try a programming concept in code.",
    ),
    example: t(
      "Masalan, ro‘yxatdan faqat juft sonlarni ajratish kerak. O‘quvchi avval shartni yozadi, keyin turli ro‘yxatlar bilan yechimini sinab ko‘radi. Xuddi shu masalani boshqa tilda ham yechib, sintaksisni solishtirish mumkin.",
      "Take a list of numbers and keep only the even ones. A student writes a condition, tests it with different lists and can try the same puzzle in a second language to compare syntax.",
    ),
  },
  {
    slug: "prufung",
    name: "prufung.uz",
    image: "/images/prufung.webp",
    summary: t(
      "Goethe va telc nemis tili imtihonlariga tayyorlanish uchun A1–B2 darajadagi sinov testlari.",
      "German practice exams for Goethe and telc candidates at levels A1–B2.",
    ),
    status: t("Ishga tushgan", "Live"),
    website: "https://prufung.uz/",
    tags: [t("Veb-ilova", "Web app"), "Goethe", "telc"],
    goal: t(
      "Nemis tilidan sinov imtihoni topshirish uchun sayt izlaganimda, ayrim xizmatlar qimmat, boshqalarida esa testlar kam edi. Shu sababli prufung.uz’ni yaratdim. Unda Goethe A1 va A2 hamda telc B1 va B2 imtihonlariga vaqtni belgilab mashq qilish mumkin.",
      "When I looked for German practice exams, some services were expensive and others offered very few tests. I built prufung.uz so learners could practise under timed conditions for Goethe A1 and A2 and telc B1 and B2.",
    ),
    example: t(
      "Masalan, telc B1 ga tayyorlanayotgan o‘quvchi taymer bilan test ishlaydi va nemischa suhbatlarni tinglaydi. Testdan so‘ng xatolar daftarida har bir noto‘g‘ri javobning izohini o‘qib, qiyin bo‘lgan mavzularni qayta mashq qiladi.",
      "A learner preparing for telc B1 takes a timed test and listens to German conversations. Afterwards, they review explanations for missed questions in the error log and practise the topics they found difficult.",
    ),
  },
  {
    slug: "ziyokids",
    name: "ZiyoKids",
    image: "/images/ziyokids.webp",
    summary: t(
      "Bolalar uchun raqamli ta’lim platformasi konsepsiyasi.",
      "A digital learning platform concept for children.",
    ),
    status: t("Konsepsiya", "Concept"),
    tags: [t("Raqamli ta’lim", "Digital learning")],
    goal: t(
      "Bolalar mustaqil o‘rganishi uchun mavzuni sodda savol va ko‘rgazmali mashq bilan tushuntirish. Konsepsiyada bola har bir harakatining natijasini darhol ko‘rishi muhim.",
      "Help children learn independently through simple questions and visual activities. A key design goal is to make the effect of each action immediately visible.",
    ),
    example: t(
      "Tasavvur qiling, bola robotni marraga olib borishi kerak. U yo‘nalishlarni ketma-ket joylaydi va robotning harakatini kuzatadi. Yo‘l xato bo‘lsa, buyruqlar tartibini o‘zgartirib ko‘radi.",
      "Imagine guiding a robot to a finish line. A child arranges directions in order and watches the robot move. If it takes a wrong turn, they can rearrange the commands.",
    ),
  },
  {
    slug: "ai-kundalik",
    name: "AI Kundalik",
    image: "/images/kundalik.webp",
    summary: t(
      "AI vositalari, promptlar va qisqa amaliy darslar haqida kontent loyihasi.",
      "A content project about AI tools, prompts and short practical lessons.",
    ),
    tags: ["AI", t("Mini darslar", "Mini lessons")],
    goal: t(
      "AI vositasiga vazifani qanday aniq tushuntirishni kundalik misollar orqali ko‘rsatish. Bir so‘rovni o‘zgartirish javobga qanday ta’sir qilishini solishtirish mumkin.",
      "Show how to describe a task clearly to an AI tool through everyday examples. Small changes to a prompt make it easier to compare the responses.",
    ),
    example: t(
      "O‘qituvchi «Siklni tushuntir» degan so‘rovga o‘quvchining yoshi, tanish misol va bitta mashq talabini qo‘shishi mumkin. Ikki javobni solishtirib, darsga mosini tanlaydi.",
      "A teacher could add a learner’s age, a familiar example and a request for a single exercise to the prompt “Explain loops”. They can compare the answers and choose what fits their class.",
    ),
  },
  {
    slug: "ziyo-digest",
    name: "Ziyo Digest",
    image: "/images/digest.svg",
    summary: t(
      "Sun’iy intellekt va IT sohasidagi yangiliklarning qisqa sharhi.",
      "A concise digest of news in artificial intelligence and IT.",
    ),
    tags: ["AI", "IT", t("Dayjest", "Digest")],
    goal: t(
      "Texnologiya yangiliklarini kuzatadigan o‘quvchiga o‘zgarishning mohiyatini tez tushunishga yordam berish. Asosiy savollar oddiy. Nima o‘zgardi va kimga foydasi bor?",
      "Help readers quickly understand a technology update by answering two questions. What changed and who benefits?",
    ),
    example: t(
      "Masalan, yangi dasturlash vositasi haqida sharhda uning vazifasi va qaysi ishni yengillashtirishi yoritilishi mumkin. O‘quvchi uni sinab ko‘rish kerakligini baholay oladi.",
      "A brief on a new programming tool could explain what it does and which task it simplifies. Readers can then decide whether it is worth trying.",
    ),
  },
  {
    slug: "ziyo-telegram-agent",
    name: "Ziyo Telegram Agent",
    image: "/images/agent.webp",
    summary: t(
      "Telegram uchun shaxsiy yordamchi agent.",
      "A personal assistant for Telegram.",
    ),
    status: t("Ishlab chiqilmoqda", "In development"),
    tags: ["Telegram", t("Shaxsiy yordamchi", "Personal assistant")],
    goal: t(
      "Kundalik vazifalarni suhbat orqali boshqarishga yordam beradigan agent yaratish. Loyiha ishlab chiqish bosqichida.",
      "Build an agent that helps manage everyday tasks through conversation. The project is in development.",
    ),
    example: t(
      "Mumkin bo‘lgan ssenariyda foydalanuvchi kunlik rejalarini bitta xabarda yozadi. Agent ularni tartibga solib, vaqtni aniqlashtirish uchun savol beradi. Bu hozircha g‘oya.",
      "In one possible scenario, a user sends their plans for the day in one message. The agent organizes them and asks about timing. This is still a proposed interaction.",
    ),
  },
];
export const topics = {
  ai: t("AI", "AI"),
  coding: t("Dasturlash", "Programming"),
  robotics: t("Robototexnika", "Robotics"),
  growth: t("Shaxsiy rivojlanish", "Personal growth"),
};
export type Post = {
  slug: string;
  topic: keyof typeof topics;
  title: Text;
  summary: Text;
  paragraphs: Text[];
};
export const posts: Post[] = [];
