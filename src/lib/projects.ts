/** A link straight to the newest installer file, never to a page about the project's code. */
export type AppDownload = { system: "android" | "windows"; href: string; size: string };

type Details = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Background behind the screenshots, picked from the project itself. */
  tone: string;
  stack: string[];
  /** Leave out when there is nothing public that works. A broken link costs more trust than no link. */
  link?: { href: string; label: string };
  /** Shown on the case study when a visitor needs context, such as confidential work. */
  note?: string;
  brief: string;
  challenge: string;
  approach: string;
  delivered: string[];
  result: string;
};

/** One wide screenshot, from assets/work/<slug>. */
type Screenshot = {
  /** Path without the width suffix. Files come from `npm run images`. */
  image: string;
  /** Width divided by height of the screenshot. */
  imageRatio: number;
  imageAlt: string;
  screens?: undefined;
};

/** Phone screens, from assets/apps/<slug>/<name>. Cards and small screens lead with the first three. */
type PhoneScreens = {
  screens: { name: string; alt: string }[];
  /** Describes the screens as a group, for cards and social previews. */
  imageAlt: string;
  image?: undefined;
};

/** Work done for a client. */
type ClientWork = { client: string; timeline: string; showcase?: undefined; download?: undefined };

/**
 * Shows what a client could get. Labelled as a demo or our own app, never as client work.
 * "own demo" is one we made ourselves. "demo" is confidential client work under a placeholder name.
 */
type Showcase = {
  showcase: { name: string; platform: string; kind: "own app" | "own demo" | "demo" };
  download?: AppDownload;
  client?: undefined;
  timeline?: undefined;
};

export type Project = Details & (Screenshot | PhoneScreens) & (ClientWork | Showcase);

export const projects: Project[] = [
  {
    slug: "rani-barkhane",
    title: "A portfolio that reads like a senior engineer’s CV",
    client: "Rani Barkhane",
    category: "Personal brand · Portfolio",
    summary:
      "A fast, distinctive portfolio for a full-stack engineer, built to hold a recruiter’s attention past the first screen.",
    image: "/work/rani-barkhane",
    imageRatio: 16 / 9,
    imageAlt: "Home screen of Rani Barkhane’s portfolio, with her name set in large type on a dark violet background",
    tone: "#0d0a1f",
    timeline: "1 week",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Lenis"],
    link: { href: "https://rani-portfolio-b.netlify.app/", label: "Visit the live site" },
    brief:
      "Rani needed a home on the web that matched the level she works at. Recruiters and hiring managers had to grasp her experience in under a minute, and reaching out had to take one click.",
    challenge:
      "Template portfolios flatten everyone into the same three cards. They couldn’t show the depth of her past work or give enterprise recruiters a reliable way to get in touch.",
    approach:
      "We designed two purpose-built layouts, one for desktop and one for mobile, rather than squeezing one into the other. Motion is GPU-friendly and stays out of the way of the content.",
    delivered: [
      "Separate desktop and mobile layouts",
      "Smooth scrolling and motion tuned for low-end phones",
      "A short, direct contact path for recruiters",
    ],
    result:
      "A portfolio that presents her as the senior engineer she is, and makes the next conversation easy to start.",
  },
  {
    slug: "neha-jindal",
    title: "A portfolio for a video editor, designed like her tools",
    client: "Neha Jindal",
    category: "Creative portfolio",
    summary:
      "A portfolio for a video editor and graphic designer, built around the editing software she works in every day.",
    image: "/work/neha-jindal",
    imageRatio: 16 / 9,
    imageAlt: "Neha Jindal’s portfolio, styled as a video editing workspace with a timeline and tool icons",
    tone: "#0b0b0c",
    timeline: "1 week",
    stack: ["React", "TypeScript", "Framer Motion"],
    link: { href: "https://neha-jindal-portfolio.netlify.app/", label: "Visit the live site" },
    brief:
      "Neha’s clients hire her for her eye. Her portfolio had to prove it within seconds and turn visits into serious enquiries.",
    challenge:
      "Generic templates made her look like everyone else and didn’t give clients a reason to get in touch.",
    approach:
      "We built the interface as a nod to the editing suites she uses: a timeline, a canvas, a toolbar. Transitions are cinematic, but the work itself is always one click away.",
    delivered: [
      "A custom visual language and component set",
      "Motion-led storytelling between sections",
      "A lightweight front end that loads quickly on mobile",
    ],
    result:
      "A portfolio clients remember, and a clear route from looking at her work to hiring her.",
  },
  {
    slug: "timeless-moments",
    title: "A digital keepsake, made to last",
    client: "Private commission",
    category: "Interactive experience",
    summary:
      "A private, interactive story that preserves shared memories, built as a personal gift.",
    image: "/work/timeless-moments",
    imageRatio: 16 / 9,
    imageAlt: "Timeless Moments home screen with a serif title and a fanned stack of photographs",
    tone: "#f3e7e7",
    timeline: "2 weeks",
    stack: ["React", "TypeScript", "Framer Motion"],
    link: { href: "https://timeless-moments.netlify.app/", label: "Visit the live site" },
    brief:
      "A client wanted something more personal than a photo album: a place to revisit a relationship’s story, built to be opened again and again.",
    challenge:
      "A standard website would have felt cold. The experience needed intimacy, pacing and small surprises, and it had to run smoothly on a phone.",
    approach:
      "We wrote it like a short book: chapters, quiet motion and hidden moments to discover. Under the hood it is deliberately lightweight so every animation stays smooth.",
    delivered: [
      "Narrative structure and interaction design",
      "Custom motion choreography",
      "Performance tuning for animation-heavy scenes",
    ],
    result: "A keepsake made to be opened again and again, and built to keep working for years.",
  },
  {
    slug: "university-platform",
    title: "One platform for a university’s students, staff and applicants",
    showcase: { name: "University platform", platform: "Web, on any device", kind: "demo" },
    category: "Multi-portal platform",
    summary:
      "A single, consistent website and portal system for prospective students, current students, faculty and administrators.",
    image: "/work/university-platform",
    imageRatio: 16 / 9,
    imageAlt: "University website home page with the headline “Where curiosity becomes leadership” beside an illustrated campus",
    tone: "#1b2742",
    stack: ["React", "TypeScript", "Framer Motion"],
    link: { href: "https://exampleuni.netlify.app/", label: "Open the demo" },
    note:
      "This was confidential work. With the client’s permission, we show the design and templates under a placeholder name, with placeholder content in place of the university’s own data.",
    brief:
      "Four very different audiences, one institution. Each group needed to find what they came for without learning a new system.",
    challenge:
      "Separate portals had grown up over the years, each with its own look and logic. Moving between them was slow and eroded trust in the university online.",
    approach:
      "We unified everything under one design system and navigation model, then shaped role-specific journeys on top so each audience sees what matters to them first.",
    delivered: [
      "A unified main site and portal architecture",
      "Role-aware journeys for students, faculty and admin",
      "Performance work on the most-used flows",
    ],
    result:
      "One coherent platform that is quicker to use day to day and presents the university as a single, credible institution.",
  },
  {
    slug: "wiztech",
    title: "An online store that changes colour with every product",
    showcase: { name: "WizTech", platform: "Web, on any device", kind: "own demo" },
    category: "Online store · Demo",
    summary:
      "A complete storefront with a shop, customer community, journal and staff area, made for phones first and just as sharp on a desktop.",
    image: "/work/wiztech",
    imageRatio: 16 / 9,
    imageAlt: "WizTech home screen, with black headphones on a bright yellow page and a button to add them to the bag",
    tone: "#664b86",
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
    link: { href: "https://wiztech.sharmaram2504.workers.dev/", label: "Open the demo" },
    note:
      "WizTech is a made-up company, and its products, prices and reviews are invented. You can walk through the checkout, but it takes no payment and sends nothing.",
    brief:
      "Most online stores look like the same white grid. We wanted to show that a store can have a character of its own and still be quick and easy to buy from.",
    challenge:
      "Bold colour can get in the way of shopping. Text has to stay readable on every background, and search, the bag and the buy button have to stay within reach on a small screen.",
    approach:
      "Each product page takes its colour from the product’s photo, and the text switches between black and white to suit. One bar at the bottom of the screen holds the shop, search, bag and account, so shoppers never lose their place.",
    delivered: [
      "55 sample products with instant search, filters, sale prices and reviews",
      "A bag that follows signed-in shoppers from phone to laptop",
      "A demo checkout with Indian addresses, GST and a choice of UPI, card or cash",
      "A staff area for products, stories, job openings and community posts",
      "Settings that change the store’s name, logo, colour and currency",
    ],
    result:
      "If you sell products, your store can look like your brand instead of a template, and your team can run it without calling a developer.",
  },
  {
    slug: "ivory-chess",
    title: "A chess app with a coach built in",
    showcase: { name: "Ivory Chess", platform: "Android 8.0 or later", kind: "own app" },
    download: {
      system: "android",
      href: "https://github.com/sharmaram25/Chess-App-Android/releases/latest/download/IvoryChess.apk",
      size: "About 2 MB",
    },
    category: "Android app · Game",
    summary:
      "Five opponents from Novice to Grandmaster, a review of every game and 169 lessons, all running on the phone without a connection.",
    screens: [
      { name: "home", alt: "Home screen with a game to resume, a player rating and the puzzle of the day" },
      { name: "game", alt: "A game against the Grandmaster, with the black king in check" },
      { name: "result", alt: "Victory screen listing a fork, a sacrifice and a checkmate, with an accuracy score" },
      { name: "review", alt: "Game review marking a mistake and showing the better move" },
      { name: "learn", alt: "Lessons grouped into foundations, openings and tactics" },
    ],
    imageAlt: "Ivory Chess on Android: the home screen, a game in progress and the result with its highlights",
    tone: "#c8b48c",
    stack: ["Kotlin", "Jetpack Compose"],
    brief:
      "We wanted a chess app that feels like a good wooden set: quiet, quick and ready whenever you are. No adverts, no account and no connection needed.",
    challenge:
      "A strong opponent, detailed pieces and move-by-move reviews all take a lot of computing. Everything had to run on the phone itself, without slowing the board down.",
    approach:
      "We wrote the chess engine for this app and gave it a time limit for each move, so it stays responsive. The pieces are modelled and lit once, then drawn as images, which keeps the board smooth.",
    delivered: [
      "A chess engine with five levels of play",
      "Game reviews that name the opening, the tactics and the mistakes",
      "169 lessons and a daily puzzle",
      "Three piece sets, light and dark themes, sound and touch feedback",
    ],
    result: "If your app has to feel polished and work without a signal, this is the standard we build to.",
  },
  {
    slug: "edubuddy",
    title: "A whole semester, organised in one app",
    showcase: { name: "EduBuddy", platform: "Android 8.0 or later", kind: "own app" },
    download: {
      system: "android",
      href: "https://github.com/sharmaram25/Edu-Buddy/releases/latest/download/EduBuddy.apk",
      size: "About 4 MB",
    },
    category: "Android app · Education",
    summary:
      "Timetable, attendance, deadlines, spending and study time in one private student planner that works offline.",
    screens: [
      { name: "today", alt: "Today screen with the class happening now, attendance and tasks due soon" },
      { name: "timetable", alt: "Weekly timetable showing Saturday’s classes and the free time between them" },
      { name: "money", alt: "Monthly budget with a chart of where the money went" },
      { name: "attendance", alt: "Attendance by subject, with how many classes can be missed" },
      { name: "tasks", alt: "Task list grouped into overdue, today and the next seven days" },
    ],
    imageAlt: "EduBuddy on Android: today’s classes, the weekly timetable and the monthly budget",
    tone: "#d9532f",
    stack: ["Kotlin", "Jetpack Compose", "Room"],
    brief:
      "A student’s week is often spread over a timetable photo, a notes app and a spreadsheet. EduBuddy puts it in one place and answers the first question first: what’s on now, and what’s next?",
    challenge:
      "Reminders have to arrive on time, even after the phone restarts or a holiday changes the timetable. If they fail once, people stop trusting the app.",
    approach:
      "One part of the app looks after every reminder, so changing a class replaces its old alarm and deleting it removes the alarm. They are all set again after a restart, an update or a change of time zone.",
    delivered: [
      "Timetable with clash warnings and holiday breaks",
      "Attendance that shows how many classes you can still miss",
      "Grades and CGPA, with the average you need to reach a target",
      "Budget, spending charts and spreadsheet export",
      "Home-screen widget, app lock, backup and restore",
    ],
    result:
      "Bookings, shift plans and field work need the same things: schedules, reminders and records people can depend on.",
  },
  {
    slug: "notecraft",
    title: "A notes app rebuilt at a fraction of the size",
    showcase: { name: "NoteCraft", platform: "Android 8.0 or later", kind: "own app" },
    download: {
      system: "android",
      href: "https://github.com/sharmaram25/Note-Craft/releases/latest/download/NoteCraft.apk",
      size: "About 3.5 MB",
    },
    category: "Android app · Productivity",
    summary:
      "A ground-up native rebuild that took the app from 86 MB to 3.5 MB, with a dark theme, repeating reminders and an app lock added along the way.",
    screens: [
      { name: "home", alt: "Notes laid out as coloured cards, with tags along the top for filtering" },
      { name: "editor", alt: "A note being edited, with headings, bold text and highlights shown as you type" },
      { name: "reminders", alt: "Upcoming reminders grouped by date, some repeating weekly or on weekdays" },
      { name: "list", alt: "A grocery checklist with a progress bar and one item completed" },
      { name: "dark", alt: "The same notes in the dark theme" },
    ],
    imageAlt: "NoteCraft on Android: the notes home screen, the editor and a list of reminders",
    tone: "#2f5fc4",
    stack: ["Kotlin", "Jetpack Compose", "Room", "SQLite full-text search"],
    brief:
      "The first version of NoteCraft worked, but 86 MB is a lot for taking notes. We rebuilt it from scratch as a native Android app.",
    challenge:
      "People already had notes, lists and reminders in the old version. The new one had to carry them across without asking anyone to export or import anything.",
    approach:
      "We moved from React Native to Kotlin and replaced the web-based editor with a native one. On first launch the new version converts the old notes, lists and reminders, and keeps the old data untouched as a fallback.",
    delivered: [
      "An editor that shows formatting as you type",
      "Reminders in plain words, such as “tomorrow at 6pm”",
      "Fast search, tags and links between notes",
      "App lock, home-screen widget, backup and restore",
    ],
    result: "If your current app has grown slow or heavy, a rebuild can keep your users’ data and leave the weight behind.",
  },
  {
    slug: "mysecurepass",
    title: "A password manager that can’t go online",
    showcase: { name: "MySecurePass", platform: "Android 8.0 or later", kind: "own app" },
    download: {
      system: "android",
      href: "https://github.com/sharmaram25/MySecurePass/raw/main/MySecurePass.apk",
      size: "About 4 MB",
    },
    category: "Android app · Security",
    summary:
      "Passwords, passkeys and two-step codes in an encrypted vault. The app has no internet permission, so Android itself stops it from uploading anything.",
    screens: [
      { name: "vault", alt: "The vault with eight saved logins and a password health summary" },
      { name: "generator", alt: "Password generator showing a strong password and its options" },
      { name: "entry", alt: "A saved login with its password hidden and rated excellent" },
      { name: "health", alt: "Password health score of 87 out of 100, with one weak password flagged" },
      { name: "security", alt: "Security score with a list of phone settings to review" },
    ],
    imageAlt: "MySecurePass on Android: the vault, the password generator and a saved login",
    tone: "#1d5a44",
    stack: ["Kotlin", "Jetpack Compose", "Argon2id", "AES-256-GCM", "Android Keystore"],
    brief:
      "Most password managers ask you to trust their servers. We built one that has none, so the encrypted vault stays on the phone.",
    challenge:
      "Protection only helps if people use it every day. Filling in a password had to be quick, without weakening the security behind it.",
    approach:
      "We used standard, well-studied encryption together with the phone’s secure hardware, and connected the app to Android’s own autofill and passkey features. An automatic check rejects any build that asks for internet access.",
    delivered: [
      "Storage for passwords, passkeys, cards and secure notes",
      "Autofill that checks which app or browser is asking",
      "Two-step sign-in codes and password health checks",
      "Fingerprint unlock, encrypted backups and import from other managers",
    ],
    result: "If your app handles payments, health records or staff data, this is the care we bring to it.",
  },
  {
    slug: "vault",
    title: "A Windows vault for a business’s most sensitive logins",
    showcase: { name: "Vault", platform: "Windows 10 and 11", kind: "own app" },
    download: {
      system: "windows",
      href: "https://github.com/sharmaram25/Vault--Secure-Storage/raw/master/release/Vault-Setup-x64.exe",
      size: "About 45 MB",
    },
    category: "Windows app · Security",
    summary:
      "Passwords, API keys and notes in one encrypted file. It can be tied to a single PC, so a stolen copy won’t open elsewhere without the recovery code.",
    image: "/work/vault",
    imageRatio: 1800 / 1012,
    imageAlt: "Vault on Windows, with a list of saved logins and the details of a company email account",
    tone: "#1c3442",
    stack: ["C#", ".NET 10", "WPF", "libsodium", "TPM 2.0"],
    brief:
      "Some things shouldn’t live in the cloud: server passwords, payment keys, recovery codes. Vault keeps them on a Windows PC, with no account and no network code.",
    challenge:
      "A desktop app shares the computer with everything else running on it. The clipboard, a screen recording or a copied file can each give a secret away.",
    approach:
      "Vault locks itself when the PC sleeps or sits idle, hides from screen capture and clears copied passwords after 20 seconds. Automated tests alter the encrypted file in many ways and check that Vault refuses to open it.",
    delivered: [
      "A native Windows app with its own installer",
      "Two layers of encryption on every save",
      "An optional tie to the PC’s security chip, with a recovery code",
      "86 automated tests",
    ],
    result: "If your team needs internal software for sensitive data, we can build it to run entirely on your own machines.",
  },
];

/** Work done for clients. The first one is featured on the home page. */
export const clientProjects = projects.filter((project) => project.client !== undefined);

/** Demos and our own apps, showing what a client could get. */
export const showcaseProjects = projects.filter((project) => project.showcase !== undefined);

/** The client's name, or the name of the app or demo. */
export const projectName = (project: Project) =>
  project.showcase ? project.showcase.name : project.client;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
