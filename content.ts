export const extraMotion = true;

export const languageSettings = {
  uz: { name: "O‘zbekcha", locale: "uz_UZ" },
  en: { name: "English", locale: "en_US" },
  de: { name: "Deutsch", locale: "de_DE" },
} as const;
export type Language = keyof typeof languageSettings;
export const languages = Object.keys(languageSettings) as Language[];
export type Text = Record<Language, string>;
const t = (uz: string, en: string, de: string): Text => ({ uz, en, de });

const aiLabel = t("AI", "AI", "KI");

export const profile = {
  firstName: "Hojiakbar",
  lastName: "G‘ofurov",
  alternateNames: ["Hojiakbar Gofurov", "Khojiakbar Gofurov"],
  portrait: "/images/hojiakbar-studio.webp",
  portraitAlt: t(
    "Hojiakbar G‘ofurov portreti",
    "Portrait of Hojiakbar G‘ofurov",
    "Porträt von Hojiakbar G‘ofurov",
  ),
  signature: "Hojiakbar G",
  location: t(
    "Farg‘ona, O‘zbekiston",
    "Fergana, Uzbekistan",
    "Fergana, Usbekistan",
  ),
  timezone: "Asia/Tashkent",
  role: t(
    "IT va robototexnika o‘qituvchisi",
    "IT and robotics teacher",
    "Lehrer für Informatik und Robotik",
  ),
  availability: t(
    "Hamkorlikka ochiqman",
    "Open to collaboration",
    "Offen für Kooperationen",
  ),
  headline: [
    t("Ta’lim.", "Education.", "Bildung."),
    t("Texnologiya.", "Technology.", "Technologie."),
    t("Innovatsiya.", "Innovation.", "Innovation."),
  ],
  intro: t(
    "IT, robototexnika va sun’iy intellekt orqali yangi avlodga texnologiyani o‘rgataman va raqamli loyihalar yarataman.",
    "I teach the next generation through IT, robotics and artificial intelligence, and build digital projects.",
    "Ich unterrichte junge Menschen in Informatik, Robotik und künstlicher Intelligenz und entwickle digitale Lernangebote.",
  ),
  about: [
    t(
      "Najot Ta’limda AI Coding kursidan dars beraman. Robbit Academy’da esa yoshlarga dasturlash va robototexnikani o‘rgataman. Darsda o‘quvchilar yozgan kod robotni qanday harakatga keltirishini ko‘rsataman.",
      "I teach AI Coding at Najot Ta’lim and programming and robotics at Robbit Academy. I enjoy showing students how the code they write makes a robot move.",
      "Bei Najot Ta’lim unterrichte ich den Kurs AI Coding, an der Robbit Academy Programmierung und Robotik. Besonders gern zeige ich den Jugendlichen, wie ihr eigener Code einen Roboter in Bewegung setzt.",
    ),
    t(
      "Farg‘onadagi StartupFest musobaqasida men loyiha bilan qatnashdim, o‘quvchilarim esa RoboSumo yo‘nalishida bellashdi. Ikki jamoamiz 3- va 6-o‘rinlarni egalladi.",
      "At StartupFest in Fergana, I presented a project while my students competed in RoboSumo. Two of our teams finished third and sixth.",
      "Beim StartupFest in Fergana stellte ich ein Projekt vor. Meine Schülerinnen und Schüler traten im RoboSumo an. Zwei unserer Teams belegten den dritten und den sechsten Platz.",
    ),
    t(
      "Darsdan tashqari AI vositalari bilan tajriba qilaman, veb-loyihalar yarataman va ta’lim sohasidagi startaplarni kuzataman.",
      "Outside the classroom, I experiment with AI tools, build web projects and follow education startups.",
      "Außerhalb des Unterrichts probiere ich KI-Werkzeuge aus, entwickle Webanwendungen und verfolge die Arbeit von Start-ups im Bildungsbereich.",
    ),
  ],
  invitation: t(
    "Keling, birga ishlaymiz",
    "Let’s work together",
    "Arbeiten wir zusammen",
  ),
  contact: t(
    "Ta’lim, robototexnika, AI va veb-loyihalar bo‘yicha hamkorlik takliflariga ochiqman.",
    "I welcome collaborations in education, robotics, AI and web development.",
    "Ich freue mich auf gemeinsame Projekte in den Bereichen Bildung, Robotik, künstliche Intelligenz und Webentwicklung.",
  ),
};
export const contacts = {
  Telegram: "https://t.me/hojiakbargofurov",
  Instagram: "https://www.instagram.com/hojiakbargofurov_/",
  LinkedIn: "https://www.linkedin.com/in/khojiakbaruz/",
  GitHub: "https://github.com/khojiakbargofurov",
  Email: "khojiakbar.info@gmail.com",
};

export const nav = {
  home: t("Bosh sahifa", "Home", "Startseite"),
  about: t("Men haqimda", "About me", "Über mich"),
  projects: t("Loyihalar", "Projects", "Projekte"),
  activity: t("Faoliyat", "Experience", "Werdegang"),
  blog: t("Blog", "Blog", "Blog"),
};
export const labels = {
  email: t("Email", "Email", "E-Mail"),
  skip: t("Asosiy mazmunga o‘tish", "Skip to content", "Zum Inhalt springen"),
  language: t("Tilni tanlash", "Choose language", "Sprache wählen"),
  theme: t("Rang rejimini almashtirish", "Toggle theme", "Farbmodus wechseln"),
  menu: t("Menyu", "Menu", "Menü"),
  projects: t("Loyihalarim", "My projects", "Meine Projekte"),
  contact: t("Bog‘lanish", "Contact", "Kontakt"),
  scroll: t("Pastga suring", "Scroll down", "Nach unten scrollen"),
  top: t("Yuqoriga", "Back to top", "Nach oben"),
  skills: t("Ko‘nikmalar", "Skills", "Kenntnisse"),
  activity: t(
    "Ta’lim va faoliyat",
    "Education and experience",
    "Ausbildung und Erfahrung",
  ),
  certificates: t("Sertifikatlar", "Certifications", "Zertifikate"),
  all: t("Barchasi", "All", "Alle"),
  views: t("Ko‘rishlar", "Views", "Aufrufe"),
  empty: t(
    "Hozircha maqola chop etilmagan.",
    "No articles have been published yet.",
    "Bisher sind keine Beiträge erschienen.",
  ),
  emptyTopic: t(
    "Bu mavzuda hozircha maqola yo‘q.",
    "No articles on this topic yet.",
    "Zu diesem Thema gibt es noch keine Beiträge.",
  ),
  emptyContact: t(
    "Aloqa manzillari hozircha e’lon qilinmagan.",
    "Contact details are not yet public.",
    "Die Kontaktdaten sind noch nicht veröffentlicht.",
  ),
  goal: t("Maqsad", "Goal", "Ziel"),
  example: t("Foydalanish misoli", "Example use", "Praxisbeispiel"),
  demo: t("Demoni ochish", "Open demo", "Demo öffnen"),
  website: t("Saytni ochish", "Visit website", "Website öffnen"),
  next: t("Keyingi loyiha", "Next project", "Nächstes Projekt"),
  tags: t(
    "Texnologiya va format",
    "Technology and format",
    "Technik und Format",
  ),
};
export const skills = [
  {
    title: t("Dasturlash", "Programming", "Programmierung"),
    items: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    title: t("Veb-ishlanmalar", "Web development", "Webentwicklung"),
    items: ["React", "FastAPI", "Supabase", "Firebase"],
  },
  { title: t("Vositalar", "Tools", "Werkzeuge"), items: ["GitHub", "Vercel"] },
  {
    title: t("AI va robototexnika", "AI and robotics", "KI und Robotik"),
    items: [
      t("Robototexnika", "Robotics", "Robotik"),
      t("AI vositalari", "AI tools", "KI-Werkzeuge"),
    ],
  },
];
// Public profile and activity: https://uz.linkedin.com/in/khojiakbaruz
export type Milestone = {
  title: Text;
  detail?: Text;
  description?: Text;
  date?: string | Text;
};
const najot = t("Najot Ta’lim", "Najot Ta’lim", "Najot Ta’lim");
const jobs = [
  {
    title: najot,
    date: t(
      "2026-yil noyabrdan hozirgacha",
      "November 2026 – Present",
      "November 2026 – heute",
    ),
    detail: t(
      "AI Coding kursi ustozi",
      "AI Coding instructor",
      "Dozent für den Kurs AI Coding",
    ),
  },
  {
    title: t("Robbit Academy", "Robbit Academy", "Robbit Academy"),
    date: t(
      "2024-yil dekabrdan hozirgacha",
      "December 2024 – Present",
      "Dezember 2024 – heute",
    ),
    detail: profile.role,
    description: t(
      "70 dan ortiq o‘quvchiga dasturlash va robototexnikani o‘rgatdim. O‘quvchilarim hududiy musobaqalarda 8 ta medalni qo‘lga kiritdi.",
      "I taught programming and robotics to more than 70 students. My students won eight medals in regional competitions.",
      "Ich habe mehr als 70 Schülerinnen und Schüler in Programmierung und Robotik unterrichtet. Sie gewannen acht Medaillen bei regionalen Wettbewerben.",
    ),
  },
];

const education = [
  {
    title: t(
      "Blitz til markazi",
      "Blitz Language Centre",
      "Sprachzentrum Blitz",
    ),
    detail: t("Nemis tili kursi", "German language course", "Deutschkurs"),
    date: t("2026-yil martdan", "Since March 2026", "Seit März 2026"),
  },
  {
    title: t(
      "Farg‘ona davlat universiteti",
      "Fergana State University",
      "Staatliche Universität Fergana",
    ),
    detail: t("Mehmonxona boshqaruvi", "Hotel management", "Hotelmanagement"),
    date: t(
      "2021-yil sentabr – 2025-yil iyul",
      "September 2021 – July 2025",
      "September 2021 – Juli 2025",
    ),
  },
  {
    title: najot,
    detail: t(
      "Frontend dasturlash kursi",
      "Frontend development course",
      "Kurs für Frontend-Entwicklung",
    ),
    date: t(
      "2023-yil sentabr – 2024-yil iyul",
      "September 2023 – July 2024",
      "September 2023 – Juli 2024",
    ),
  },
];

export const timeline: Milestone[] = [
  ...jobs,
  {
    title: t("Ziyo Code", "Ziyo Code", "Ziyo Code"),
    detail: t(
      "Ta’lim platformasi yaratuvchisi",
      "Creator of the Ziyo Code learning platform",
      "Entwickler der Lernplattform Ziyo Code",
    ),
  },
  {
    title: t(
      "Robbit’da ko‘ngillilik",
      "Volunteering at Robbit",
      "Ehrenamt bei Robbit",
    ),
    date: t("2025-yil aprel", "April 2025", "April 2025"),
    detail: t(
      "Farg‘ona filialida ustozlar va o‘quvchilar bilan birga ekologik shanbalik tashkil qildik.",
      "I helped organise a community clean-up with teachers and students at the Fergana branch.",
      "Am Standort Fergana habe ich mit Lehrkräften und Lernenden eine Müllsammelaktion organisiert.",
    ),
  },
  ...education,
];

export const certificates: {
  title: string | Text;
  issuer?: string;
  date?: Text;
}[] = [
  {
    title: "telc Deutsch B1",
    date: t("2026-yil 15-dekabr", "15 December 2026", "15. Dezember 2026"),
  },
  {
    title: "SMM AI Savodxon",
    issuer: "JSC AloqaBank",
    date: t("2026-yil yanvar", "January 2026", "Januar 2026"),
  },
  {
    title: "Osnova Figma Praktikum",
    issuer: "OSNOVA",
    date: t(
      "2025-yil martda berilgan, aprel oyida muddati tugagan",
      "Issued March 2025, expired April 2025",
      "Ausgestellt im März 2025, abgelaufen im April 2025",
    ),
  },
  {
    title: "Standard React JS",
    issuer: "Najot Ta’lim",
    date: t("2024-yil avgust", "August 2024", "August 2024"),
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
      "Eine Webplattform und eine Telegram Mini App, um spielerisch Programmieraufgaben in Python und JavaScript zu lösen.",
    ),
    status: t("Demo mavjud", "Demo available", "Demo verfügbar"),
    demo: "https://arcade.hojiakbargofurov.uz/",
    tags: ["Python", "JavaScript", "Telegram Mini App"],
    goal: t(
      "Dasturlashni endi o‘rganayotganlar uchun muntazam mashq qilishni qiziqarli qilish. Har bir masala bitta tushunchani kodda sinab ko‘rish uchun imkoniyat beradi.",
      "Make regular coding practice engaging for beginners. Each puzzle is a chance to try a programming concept in code.",
      "Wer gerade mit dem Programmieren anfängt, soll gerne und regelmäßig üben. Jede Aufgabe bietet die Gelegenheit, ein neues Konzept direkt im Code auszuprobieren.",
    ),
    example: t(
      "Masalan, ro‘yxatdan faqat juft sonlarni ajratish kerak. O‘quvchi avval shartni yozadi, keyin turli ro‘yxatlar bilan yechimini sinab ko‘radi. Xuddi shu masalani boshqa tilda ham yechib, sintaksisni solishtirish mumkin.",
      "Take a list of numbers and keep only the even ones. A student writes a condition, tests it with different lists and can try the same puzzle in a second language to compare syntax.",
      "Wie lässt sich eine Liste so filtern, dass nur gerade Zahlen übrig bleiben? Die Lernenden schreiben eine Bedingung und testen sie mit verschiedenen Listen. Anschließend können sie die Aufgabe in der zweiten Sprache lösen und die Syntax vergleichen.",
    ),
  },
  {
    slug: "prufung",
    name: "prufung.uz",
    image: "/images/prufung.webp",
    summary: t(
      "Goethe va telc nemis tili imtihonlariga tayyorlanish uchun A1–B2 darajadagi sinov testlari.",
      "German practice exams for Goethe and telc candidates at levels A1–B2.",
      "Modelltests zur Vorbereitung auf die Deutschprüfungen von Goethe und telc auf den Niveaustufen A1 bis B2.",
    ),
    status: t("Ishga tushgan", "Live", "Online"),
    website: "https://prufung.uz/",
    tags: ["Next.js", "Express.js", "Node.js", "Tailwind CSS"],
    goal: t(
      "Nemis tilidan sinov imtihoni topshirish uchun sayt izlaganimda, ayrim xizmatlar qimmat, boshqalarida esa testlar kam edi. Shu sababli prufung.uz’ni yaratdim. Unda Goethe A1 va A2 hamda telc B1 va B2 imtihonlariga vaqtni belgilab mashq qilish mumkin.",
      "When I looked for German practice exams, some services were expensive and others offered very few tests. I built prufung.uz so learners could practise under timed conditions for Goethe A1 and A2 and telc B1 and B2.",
      "Als ich nach Übungstests für Deutschprüfungen suchte, waren einige Angebote teuer, andere hatten nur wenige Tests. Deshalb habe ich prufung.uz entwickelt. Hier kann man unter Zeitdruck für die Goethe-Zertifikate A1 und A2 sowie für telc Deutsch B1 und B2 üben.",
    ),
    example: t(
      "Masalan, telc B1 ga tayyorlanayotgan o‘quvchi taymer bilan test ishlaydi va nemischa suhbatlarni tinglaydi. Testdan so‘ng xatolar daftarida har bir noto‘g‘ri javobning izohini o‘qib, qiyin bo‘lgan mavzularni qayta mashq qiladi.",
      "A learner preparing for telc B1 takes a timed test and listens to German conversations. Afterwards, they review explanations for missed questions in the error log and practise the topics they found difficult.",
      "Wer sich auf telc Deutsch B1 vorbereitet, bearbeitet einen Test mit Zeitlimit und hört Dialoge auf Deutsch. Danach lassen sich im Fehlerbuch die Erklärungen zu falschen Antworten nachlesen und schwierige Themen gezielt wiederholen.",
    ),
  },
  {
    slug: "ziyokids",
    name: "ZiyoKids",
    image: "/images/ziyokids.webp",
    summary: t(
      "Bolalar uchun raqamli ta’lim platformasi konsepsiyasi.",
      "A digital learning platform concept for children.",
      "Konzept für eine digitale Lernplattform für Kinder.",
    ),
    status: t("Konsepsiya", "Concept", "Konzept"),
    tags: [t("Raqamli ta’lim", "Digital learning", "Digitales Lernen")],
    goal: t(
      "Bolalar mustaqil o‘rganishi uchun mavzuni sodda savol va ko‘rgazmali mashq bilan tushuntirish. Konsepsiyada bola har bir harakatining natijasini darhol ko‘rishi muhim.",
      "Help children learn independently through simple questions and visual activities. A key design goal is to make the effect of each action immediately visible.",
      "Einfache Fragen und anschauliche Übungen sollen Kindern helfen, selbstständig zu lernen. Nach jedem Schritt sehen sie direkt, was ihre Entscheidung bewirkt.",
    ),
    example: t(
      "Tasavvur qiling, bola robotni marraga olib borishi kerak. U yo‘nalishlarni ketma-ket joylaydi va robotning harakatini kuzatadi. Yo‘l xato bo‘lsa, buyruqlar tartibini o‘zgartirib ko‘radi.",
      "Imagine guiding a robot to a finish line. A child arranges directions in order and watches the robot move. If it takes a wrong turn, they can rearrange the commands.",
      "Ein Kind soll einen Roboter ins Ziel führen. Es legt die Reihenfolge der Richtungsbefehle fest und beobachtet, welchen Weg der Roboter nimmt. Biegt er falsch ab, kann das Kind die Befehle neu anordnen.",
    ),
  },
  {
    slug: "ai-kundalik",
    name: "AI Kundalik",
    image: "/images/kundalik.webp",
    summary: t(
      "AI vositalari, promptlar va qisqa amaliy darslar haqida kontent loyihasi.",
      "A content project about AI tools, prompts and short practical lessons.",
      "Kurze Anleitungen und praktische Beispiele für den Einsatz von KI-Werkzeugen und Prompts.",
    ),
    tags: [aiLabel, t("Mini darslar", "Mini lessons", "Kurzlektionen")],
    goal: t(
      "AI vositasiga vazifani qanday aniq tushuntirishni kundalik misollar orqali ko‘rsatish. Bir so‘rovni o‘zgartirish javobga qanday ta’sir qilishini solishtirish mumkin.",
      "Show how to describe a task clearly to an AI tool through everyday examples. Small changes to a prompt make it easier to compare the responses.",
      "Anhand von Alltagssituationen zeige ich, wie man einer KI eine Aufgabe präzise beschreibt und wie sich kleine Änderungen am Prompt auf die Antwort auswirken.",
    ),
    example: t(
      "O‘qituvchi «Siklni tushuntir» degan so‘rovga o‘quvchining yoshi, tanish misol va bitta mashq talabini qo‘shishi mumkin. Ikki javobni solishtirib, darsga mosini tanlaydi.",
      "A teacher could add a learner’s age, a familiar example and a request for a single exercise to the prompt “Explain loops”. They can compare the answers and choose what fits their class.",
      "Eine Lehrkraft ergänzt die Aufforderung „Erkläre Schleifen“ um das Alter der Lernenden und bittet um ein vertrautes Beispiel und eine Übungsaufgabe. Dann vergleicht sie beide Antworten und wählt die passendere für den Unterricht aus.",
    ),
  },
  {
    slug: "ziyo-digest",
    name: "Ziyo Digest",
    image: "/images/digest.svg",
    summary: t(
      "Sun’iy intellekt va IT sohasidagi yangiliklarning qisqa sharhi.",
      "A concise digest of news in artificial intelligence and IT.",
      "Ein kompakter Überblick über Neuigkeiten aus der KI- und IT-Welt.",
    ),
    tags: [aiLabel, "IT", t("Dayjest", "Digest", "Nachrichtenüberblick")],
    goal: t(
      "Texnologiya yangiliklarini kuzatadigan o‘quvchiga o‘zgarishning mohiyatini tez tushunishga yordam berish. Asosiy savollar oddiy. Nima o‘zgardi va kimga foydasi bor?",
      "Help readers quickly understand a technology update by answering two questions. What changed and who benefits?",
      "Ziyo Digest soll technische Neuerungen schnell verständlich machen. Was hat sich geändert und wem hilft es?",
    ),
    example: t(
      "Masalan, yangi dasturlash vositasi haqida sharhda uning vazifasi va qaysi ishni yengillashtirishi yoritilishi mumkin. O‘quvchi uni sinab ko‘rish kerakligini baholay oladi.",
      "A brief on a new programming tool could explain what it does and which task it simplifies. Readers can then decide whether it is worth trying.",
      "Ein kurzer Beitrag über ein neues Programmierwerkzeug könnte zeigen, welche Arbeitsschritte es vereinfacht. So lässt sich besser einschätzen, ob sich ein Test lohnt.",
    ),
  },
  {
    slug: "ziyo-telegram-agent",
    name: "Ziyo Telegram Agent",
    image: "/images/agent.webp",
    summary: t(
      "Telegram uchun shaxsiy yordamchi agent.",
      "A personal assistant for Telegram.",
      "Ein persönlicher Assistent für Telegram.",
    ),
    status: t("Ishlab chiqilmoqda", "In development", "In Entwicklung"),
    tags: [
      "Telegram",
      t("Shaxsiy yordamchi", "Personal assistant", "Persönlicher Assistent"),
    ],
    goal: t(
      "Kundalik vazifalarni suhbat orqali boshqarishga yordam beradigan agent yaratish. Loyiha ishlab chiqish bosqichida.",
      "Build an agent that helps manage everyday tasks through conversation. The project is in development.",
      "Ich entwickle einen Assistenten, der dabei helfen soll, Alltagsaufgaben direkt im Chat zu organisieren.",
    ),
    example: t(
      "Mumkin bo‘lgan ssenariyda foydalanuvchi kunlik rejalarini bitta xabarda yozadi. Agent ularni tartibga solib, vaqtni aniqlashtirish uchun savol beradi. Bu hozircha g‘oya.",
      "In one possible scenario, a user sends their plans for the day in one message. The agent organizes them and asks about timing. This is still a proposed interaction.",
      "Eine mögliche Anwendung wäre die Tagesplanung. Man schickt alle Vorhaben in einer Nachricht. Der Assistent ordnet sie und fragt bei unklaren Uhrzeiten nach. Diese Funktion ist bisher eine Idee.",
    ),
  },
];

export const cv = {
  file: t(
    "/cv/Hojiakbar-Gofurov-UZ.pdf",
    "/cv/Khojiakbar-Gofurov-EN.pdf",
    "/cv/Khojiakbar-Gofurov-DE.pdf",
  ),
  name: t("Hojiakbar G‘ofurov", "Khojiakbar Gofurov", "Khojiakbar Gofurov"),
  download: t("CV yuklab olish", "Download CV", "Lebenslauf herunterladen"),
  website: "https://hojiakbargofurov.uz/",

  role: t(
    "React dasturchisi va IT ustozi",
    "React frontend developer and IT mentor",
    "Frontend-Entwickler für React und IT-Mentor",
  ),
  workTitle: t("Ish tajribasi", "Work experience", "Berufserfahrung"),
  jobs,
  educationTitle: t("Ta’lim", "Education", "Ausbildung"),
  education,
  projectsTitle: t(
    "Tanlangan loyihalar",
    "Selected projects",
    "Ausgewählte Projekte",
  ),
  projects: [
    {
      slug: "prufung",
      date: t("2026-yil avgust", "August 2026", "August 2026"),
      description: t(
        "Goethe va telc imtihonlariga tayyorlanish uchun platforma yaratdim. Unda vaqtni belgilab test yechish va xatolarni tahlil qilish mumkin.",
        "I built timed practice tests and an error review tool for learners preparing for Goethe and telc German exams.",
        "Für die Vorbereitung auf Goethe- und telc-Prüfungen entwickelte ich Modelltests mit Zeitlimit und eine Fehleranalyse.",
      ),
    },
    {
      name: "Bog‘cha CRM",
      url: "https://bogchacrm.vercel.app/",
      tags: ["React", "Tailwind CSS", "Firebase"],
      date: t("2026-yil aprel", "April 2026", "April 2026"),
      description: t(
        "Bolalar bog‘chalarida kundalik ma’muriy ishlarni boshqarish uchun veb-ilova yaratdim.",
        "I developed a web app for kindergartens to manage their day-to-day administrative tasks.",
        "Ich entwickelte eine Webanwendung für die tägliche Verwaltung von Kindergärten.",
      ),
    },
    {
      slug: "ziyo-code",
    },
  ],
  skillGroups: [
    {
      title: t("Frontend", "Frontend", "Frontend"),
      items:
        "HTML5, CSS3, SCSS, JavaScript, React, Next.js, Redux Toolkit, Tailwind CSS, Bootstrap 5, Material UI",
    },
    {
      title: t(
        "Robototexnika va kod",
        "Robotics and coding",
        "Robotik und Code",
      ),
      items: "Arduino, Tinkercad, Scratch, Python",
    },
    {
      title: t("AI vositalari", "AI tools", "KI-Werkzeuge"),
      items: "Codex, Claude, Google Antigravity",
    },
    {
      title: t(
        "Kasbiy ko‘nikmalar",
        "Professional skills",
        "Methodenkompetenz",
      ),
      items: t(
        "Ustozlik, muloqot, muammolarni hal qilish, vaqtni boshqarish, moslashuvchanlik va ijodiy fikrlash",
        "Mentoring, communication, problem solving, time management, adaptability and creative thinking",
        "Mentoring, Kommunikation, Problemlösung, Zeitmanagement, Anpassungsfähigkeit und kreatives Denken",
      ),
    },
  ],
  languagesTitle: t("Tillar", "Languages", "Sprachen"),
  languages: [
    t("O‘zbek tili · ona tili", "Uzbek · native", "Usbekisch · Muttersprache"),
    t("Nemis tili · B1", "German · B1", "Deutsch · B1"),
    t(
      "Ingliz tili · o‘rta darajadan quyi",
      "English · pre-intermediate",
      "Englisch · erweiterte Grundkenntnisse",
    ),
    t(
      "Rus tili · boshlang‘ich",
      "Russian · beginner",
      "Russisch · Grundkenntnisse",
    ),
  ],
  credentials: [
    "telc Deutsch B1 · 15.12.2026",
    "SMM AI Savodxon · AloqaBank · 01.2026",
    t(
      "Osnova Figma Praktikum · kurs, 2025",
      "Osnova Figma Praktikum · course, 2025",
      "Osnova Figma Praktikum · Kurs, 2025",
    ),
    "Standard React JS · Najot Ta’lim · 08.2024",
  ],
};

export const topics = {
  ai: aiLabel,
  coding: t("Dasturlash", "Programming", "Programmierung"),
  robotics: t("Robototexnika", "Robotics", "Robotik"),
  growth: t(
    "Shaxsiy rivojlanish",
    "Personal growth",
    "Persönliche Entwicklung",
  ),
};
export type Post = {
  id: string;
  lang: Language;
  slug: string;
  topic: keyof typeof topics;
  title: string;
  summary: string;
  body: string;
  format?: "rich";
  autoSummary?: boolean;
  published: boolean;
  updated: string;
};
export type PostSummary = Pick<Post, "id" | "title" | "summary" | "slug" | "topic">;
