export type Locale = "en" | "uk";
export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";
export type ProjectCategory = "systems" | "trading" | "marketplace" | "ai";
export type ProjectFilter = ProjectCategory | "all";

export interface LocalizedText { en: string; uk: string; }
export interface ProjectMetric { value: string; label: LocalizedText; }
export interface ProjectStory { problem: string; approach: string; contributions: string[]; outcome: string; }
export interface PortfolioProject {
  id: string;
  title: LocalizedText;
  employer: string;
  product?: string;
  role: LocalizedText;
  period: LocalizedText;
  category: ProjectCategory;
  summary: LocalizedText;
  stack: string[];
  metrics: ProjectMetric[];
  details: Record<Locale, ProjectStory>;
}
export interface PortfolioCopy {
  nav: { work: string; approach: string; about: string; contact: string; cv: string };
  hero: { eyebrow: string; title: string; intro: string; years: string; primary: string; secondary: string; mapLabel: string; mapHint: string };
  work: { eyebrow: string; title: string; intro: string; search: string; filters: Record<ProjectFilter, string>; count: string; emptyTitle: string; emptyBody: string; open: string; stack: string };
  detail: { close: string; problem: string; approach: string; contributions: string; outcome: string; employer: string; product: string };
  approach: { eyebrow: string; title: string; intro: string; steps: Array<{ number: string; title: string; body: string }> };
  about: { eyebrow: string; title: string; body: string; focus: string; focusItems: string[] };
  contact: { eyebrow: string; title: string; body: string; email: string; github: string; linkedin: string };
  controls: { themeLight: string; themeDark: string; language: string; menuOpen: string; menuClose: string; skip: string; themeLabel: string; navLabel: string; brandTop: string };
  footer: { note: string; top: string };
}

export const copy: Record<Locale, PortfolioCopy> = {
  en: {
    nav: { work: "Work", approach: "Approach", about: "About", contact: "Contact", cv: "Download CV" },
    hero: {
      eyebrow: "Backend & full-stack engineer · Vilnius / Remote",
      title: "Systems that move money, markets, and real-time data.",
      intro: "I build dependable backend products for fintech, blockchain, and SaaS teams — from payment flows and exchange services to the tools that make distributed work observable.",
      years: "4.5+ years building and shipping software",
      primary: "Explore selected work",
      secondary: "Get in touch",
      mapLabel: "From a partner action to visible progress",
      mapHint: "A simplified, public-safe view of a synchronization flow.",
    },
    work: {
      eyebrow: "Selected work",
      title: "Different products. Similar engineering questions.",
      intro: "Payments, trading, marketplaces, and AI tooling — a few systems I helped take from a hard problem to something people could use.",
      search: "Search projects, technologies, or outcomes",
      filters: { all: "All work", systems: "Systems", trading: "Trading", marketplace: "Marketplaces", ai: "AI tooling" },
      count: "projects shown",
      emptyTitle: "No matching projects",
      emptyBody: "Try another term or clear the selected category.",
      open: "Read case study",
      stack: "Selected technologies",
    },
    detail: { close: "Close case study", problem: "The problem", approach: "The approach", contributions: "My contribution", outcome: "Outcome", employer: "Company", product: "Product" },
    approach: {
      eyebrow: "How I work",
      title: "Clear systems are easier to trust and change.",
      intro: "I start with the boundary that matters to the user, then make the backend behavior observable enough for the team operating it.",
      steps: [
        { number: "01", title: "Find the real constraint", body: "Trace the data and ownership boundaries before choosing another service or abstraction." },
        { number: "02", title: "Make failure legible", body: "Design for retries, duplicate events, partial responses, and the person who has to understand what happened." },
        { number: "03", title: "Ship in useful slices", body: "Keep the path from an engineering decision to a visible product outcome short and testable." },
      ],
    },
    about: {
      eyebrow: "A little about me",
      title: "Backend first, product aware.",
      body: "I’m Dmytro, a full-stack and backend engineer based in Vilnius. I’m most at home where product workflows meet payments, event streams, trading systems, and integrations that need to keep working under change.",
      focus: "Current technical focus",
      focusItems: ["TypeScript & Node.js", "NestJS services", "PostgreSQL, Redis & ClickHouse", "NATS and event-driven systems", "Solana integrations", "React and Next.js"],
    },
    contact: {
      eyebrow: "Contact",
      title: "Have a system worth making clearer?",
      body: "I’m open to engineering roles and thoughtful product conversations. Email is the quickest way to reach me.",
      email: "Email Dmytro",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    controls: { themeLight: "Use light theme", themeDark: "Use dark theme", language: "Switch language to Ukrainian", menuOpen: "Open navigation menu", menuClose: "Close navigation menu", skip: "Skip to content", themeLabel: "Display theme", navLabel: "Primary navigation", brandTop: "Dmytro Khokhlov — top" },
    footer: { note: "Designed and built with care in Vilnius.", top: "Back to top" },
  },
  uk: {
    nav: { work: "Проєкти", approach: "Підхід", about: "Про мене", contact: "Контакт", cv: "Завантажити CV" },
    hero: {
      eyebrow: "Backend та full-stack розробник · Вільнюс / віддалено",
      title: "Системи для платежів, ринків і даних у реальному часі.",
      intro: "Створюю надійні backend-продукти для fintech, blockchain та SaaS-команд: від платіжних потоків і біржових сервісів до інструментів спостереження за розподіленими системами.",
      years: "Понад 4,5 року розробки програмного забезпечення",
      primary: "Переглянути вибрані проєкти",
      secondary: "Зв’язатися зі мною",
      mapLabel: "Від дії партнера до видимого прогресу",
      mapHint: "Спрощена схема синхронізації без внутрішніх деталей.",
    },
    work: {
      eyebrow: "Вибрані проєкти",
      title: "Різні продукти. Схожі інженерні виклики.",
      intro: "Платежі, трейдинг, маркетплейси й AI-інструменти — системи, у яких я допомагав перетворити складне завдання на корисний продукт.",
      search: "Пошук за проєктом, технологією чи результатом",
      filters: { all: "Усі проєкти", systems: "Системи", trading: "Трейдинг", marketplace: "Маркетплейси", ai: "AI-інструменти" },
      count: "проєктів показано",
      emptyTitle: "Збігів не знайдено",
      emptyBody: "Спробуйте інший запит або скиньте вибрану категорію.",
      open: "Переглянути кейс",
      stack: "Вибрані технології",
    },
    detail: { close: "Закрити кейс", problem: "Завдання", approach: "Рішення", contributions: "Мій внесок", outcome: "Результат", employer: "Компанія", product: "Продукт" },
    approach: {
      eyebrow: "Мій підхід",
      title: "Зрозумілі системи легше змінювати й підтримувати.",
      intro: "Починаю з межі, важливої для користувача, а потім роблю поведінку backend достатньо прозорою для команди, яка його підтримує.",
      steps: [
        { number: "01", title: "Знайти справжнє обмеження", body: "Спершу досліджую потоки даних і межі відповідальності, а вже потім обираю новий сервіс чи абстракцію." },
        { number: "02", title: "Зробити збої зрозумілими", body: "Враховую повторні спроби, дублікати подій, часткові відповіді та людину, якій треба зрозуміти, що сталося." },
        { number: "03", title: "Постачати корисними кроками", body: "Скорочую шлях від інженерного рішення до помітного результату й перевіряю кожен етап." },
      ],
    },
    about: {
      eyebrow: "Коротко про мене",
      title: "Backend-мислення з увагою до продукту.",
      body: "Я Дмитро, full-stack та backend-розробник із Вільнюса. Найбільше мені цікаві задачі на перетині продуктових процесів із платежами, потоками подій, трейдингом і інтеграціями, які мають витримувати зміни.",
      focus: "Технічний фокус",
      focusItems: ["TypeScript та Node.js", "Сервіси на NestJS", "PostgreSQL, Redis і ClickHouse", "NATS та подієві системи", "Інтеграції Solana", "React і Next.js"],
    },
    contact: {
      eyebrow: "Контакт",
      title: "Є система, яку варто зробити зрозумілішою?",
      body: "Відкритий до інженерних ролей і змістовних розмов про продукти. Найшвидше зі мною зв’язатися електронною поштою.",
      email: "Написати Дмитру",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    controls: { themeLight: "Увімкнути світлу тему", themeDark: "Увімкнути темну тему", language: "Перемкнути мову на англійську", menuOpen: "Відкрити меню навігації", menuClose: "Закрити меню навігації", skip: "Перейти до вмісту", themeLabel: "Тема оформлення", navLabel: "Основна навігація", brandTop: "Дмитро Хохлов — на початок" },
    footer: { note: "Спроєктовано та створено у Вільнюсі.", top: "На початок" },
  },
};

export const projects: PortfolioProject[] = [
  {
    id: "evoverse",
    title: { en: "Partner transaction sync", uk: "Синхронізація транзакцій партнерів" },
    employer: "Evoverse",
    product: "Partner platform",
    role: { en: "Backend developer", uk: "Backend-розробник" },
    period: { en: "Apr 2025 — Dec 2026", uk: "Квітень 2025 — грудень 2026" },
    category: "systems",
    summary: {
      en: "A shared synchronization flow helped partner apps process transactions consistently and see progress through analytics.",
      uk: "Спільний потік синхронізації допоміг партнерським застосункам узгоджено обробляти транзакції та бачити прогрес в аналітиці.",
    },
    stack: ["TypeScript", "NestJS", "NATS", "Redis", "ClickHouse", "WebSockets"],
    metrics: [
      { value: "6+", label: { en: "crypto payment integrations", uk: "інтеграцій криптоплатежів" } },
      { value: "15+", label: { en: "analytics metrics", uk: "метрик аналітики" } },
      { value: "3+", label: { en: "partner apps using the SDK", uk: "партнерських застосунки з SDK" } },
    ],
    details: {
      en: {
        problem: "Partner apps needed a consistent way to synchronize transaction activity and expose progress without coupling every client to the analytics store.",
        approach: "A shared SDK and asynchronous processing path separated the partner-facing API from event handling. Deduplication protected the analytics write path, while progress could be returned to the user interface.",
        contributions: ["Worked on the tenant configuration API and partner SDK integration.", "Connected asynchronous transaction processing with deduplication and analytics persistence.", "Made sync progress available to the product interface.", "Investigated a non-atomic idempotency edge case in the analytics write flow."],
        outcome: "The shared partner SDK and centralized feature management supported 3+ partner apps. The wider platform included 6+ crypto payment integrations and an admin analytics product with 15+ metrics.",
      },
      uk: {
        problem: "Партнерським застосункам потрібен був єдиний спосіб синхронізувати транзакції та показувати прогрес без прямої залежності кожного клієнта від сховища аналітики.",
        approach: "Спільний SDK і асинхронний потік відокремили API для партнерів від обробки подій. Дедуплікація захищала запис до аналітики, а прогрес можна було передати в інтерфейс.",
        contributions: ["Працював над API налаштувань орендарів та інтеграцією партнерського SDK.", "Поєднав асинхронну обробку транзакцій із дедуплікацією та записом аналітики.", "Зробив прогрес синхронізації видимим у продуктовому інтерфейсі.", "Дослідив крайовий випадок неатомарної ідемпотентності в потоці запису аналітики."],
        outcome: "Спільний SDK партнерів і централізоване керування функціями використовувалися у 3+ партнерських застосунках. Ширша платформа мала 6+ інтеграцій криптоплатежів і адмін-аналітику з 15+ метриками.",
      },
    },
  },
  {
    id: "apedex",
    title: { en: "A real-time Solana exchange", uk: "Solana-біржа в реальному часі" },
    employer: "Digwex",
    product: "ApeDex",
    role: { en: "Full-stack developer", uk: "Full-stack-розробник" },
    period: { en: "Oct 2023 — Mar 2025", uk: "Жовтень 2023 — березень 2025" },
    category: "trading",
    summary: {
      en: "Built exchange services and trading flows for ApeDex at Digwex, reducing order execution time by about 30%.",
      uk: "Розробляв сервіси біржі та торговельні потоки ApeDex у Digwex і скоротив час виконання ордерів приблизно на 30%.",
    },
    stack: ["TypeScript", "Node.js", "NestJS", "Solana", "Kubernetes", "Jito"],
    metrics: [
      { value: "~30%", label: { en: "lower order execution time", uk: "менше часу виконання ордерів" } },
      { value: "4", label: { en: "Kubernetes microservices", uk: "мікросервіси в Kubernetes" } },
      { value: "200", label: { en: "posts analyzed per token", uk: "дописів аналізували на токен" } },
    ],
    details: {
      en: {
        problem: "A Solana exchange has to keep market activity, balances, deposits, withdrawals, and execution responsive while its services change independently.",
        approach: "The product used a small set of Kubernetes microservices for exchange and admin flows. Trading paths included real-time updates, protected transaction bundles, and supporting referral and analysis tools.",
        contributions: ["Built and maintained four microservices across exchange workflows.", "Worked on real-time trading, order matching, balances, deposits, and withdrawals.", "Implemented two-tier referral rewards and related API flows.", "Integrated Jito MEV-protected bundles and an AI analyzer for token discussion."],
        outcome: "Order execution time was reduced by about 30%. The AI analyzer processed up to 200 posts per token, and the referral system added a two-tier rewards model.",
      },
      uk: {
        problem: "Solana-біржа має швидко обробляти ринкові події, баланси, депозити, виведення коштів і виконання ордерів, навіть коли окремі сервіси змінюються незалежно.",
        approach: "У продукті використовували кілька мікросервісів у Kubernetes для торговельних і адміністративних процесів. Потоки торгівлі включали оновлення в реальному часі, захищені пакети транзакцій, реферальні та аналітичні інструменти.",
        contributions: ["Розробляв і підтримував чотири мікросервіси для біржових процесів.", "Працював над торгівлею в реальному часі, зіставленням ордерів, балансами, депозитами та виведенням коштів.", "Реалізував дворівневі реферальні винагороди та пов’язані API-процеси.", "Інтегрував захищені від MEV пакети Jito й AI-аналізатор обговорень токенів."],
        outcome: "Час виконання ордерів скоротився приблизно на 30%. AI-аналізатор обробляв до 200 дописів на токен, а реферальна система мала дворівневу модель винагород.",
      },
    },
  },
  {
    id: "drumn",
    title: { en: "Travel marketplace backend", uk: "Backend туристичного маркетплейсу" },
    employer: "DrumN",
    product: "Travel marketplace",
    role: { en: "Backend developer", uk: "Backend-розробник" },
    period: { en: "Jun 2022 — Sep 2023", uk: "Червень 2022 — вересень 2023" },
    category: "marketplace",
    summary: {
      en: "Backend workflows for an international marketplace connecting travelers with local agents and services.",
      uk: "Backend-процеси міжнародного маркетплейсу, що поєднував мандрівників із місцевими агентами та сервісами.",
    },
    stack: ["Node.js", "TypeScript", "Google Maps", "Places API", "Stripe", "Webhooks"],
    metrics: [
      { value: "1,200+", label: { en: "places", uk: "локацій" } },
      { value: "19,000+", label: { en: "agents", uk: "агентів" } },
      { value: "9,000+", label: { en: "services", uk: "послуг" } },
    ],
    details: {
      en: {
        problem: "A travel marketplace needed dependable place discovery and payment workflows for a large catalog of agents and services.",
        approach: "The backend connected marketplace records to Google Maps and Places data and used Stripe for subscription and payment events, including webhook-driven updates.",
        contributions: ["Built backend features for places, agents, and services.", "Integrated Google Maps and Places for location discovery.", "Implemented Stripe payments, subscriptions, and webhook handling."],
        outcome: "The marketplace supported more than 1,200 places, 19,000 agents, and 9,000 services.",
      },
      uk: {
        problem: "Туристичному маркетплейсу були потрібні надійний пошук локацій і платіжні процеси для великого каталогу агентів та послуг.",
        approach: "Backend пов’язував записи маркетплейсу з даними Google Maps і Places та обробляв платежі й підписки через Stripe, включно з оновленнями за вебхуками.",
        contributions: ["Розробляв backend-функції для локацій, агентів і послуг.", "Інтегрував Google Maps і Places для пошуку локацій.", "Реалізував платежі, підписки Stripe та обробку вебхуків."],
        outcome: "Маркетплейс підтримував понад 1 200 локацій, 19 000 агентів і 9 000 послуг.",
      },
    },
  },
  {
    id: "metaboostai",
    title: { en: "AI-assisted page copy", uk: "AI-генерація описів сторінок" },
    employer: "Independent project",
    product: "MetaBoostAI",
    role: { en: "MVP · creator", uk: "MVP · автор проєкту" },
    period: { en: "Independent", uk: "Незалежний проєкт" },
    category: "ai",
    summary: {
      en: "An MVP that drafts and updates Facebook Page descriptions through Meta’s Graph API and an LLM.",
      uk: "MVP, що створює й оновлює описи сторінок Facebook через Graph API Meta та LLM.",
    },
    stack: ["NestJS", "Next.js", "MongoDB", "Meta Graph API", "OpenAI API"],
    metrics: [],
    details: {
      en: {
        problem: "Page owners repeat the work of writing and updating descriptions as their products change.",
        approach: "A modular NestJS API connects a Next.js interface to Meta’s Graph API and an LLM, with MongoDB history for generated descriptions.",
        contributions: ["Built an MVP that fetches managed pages and generates description drafts.", "Added a review-and-apply path so a user controls what is sent back to Meta.", "Documented the API with Swagger and containerized the local stack."],
        outcome: "A working MVP demonstrates the end-to-end draft, review, and apply flow. It is presented as an independent prototype, not a production service.",
      },
      uk: {
        problem: "Власникам сторінок доводиться повторювати роботу з написання й оновлення описів, коли змінюється продукт.",
        approach: "Модульний API на NestJS поєднує інтерфейс Next.js із Graph API Meta та LLM, а історію згенерованих описів зберігає в MongoDB.",
        contributions: ["Створив MVP, який отримує сторінки та генерує чернетки описів.", "Додав перевірку й застосування опису, щоб користувач контролював зміни.", "Документував API через Swagger і контейнеризував локальне середовище."],
        outcome: "Робочий MVP показує повний процес створення, перевірки й застосування опису. Це незалежний прототип, а не production-сервіс.",
      },
    },
  },
];

