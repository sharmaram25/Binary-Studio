/** What visitors can tick in the enquiry form. */
export const projectTypes = [
  "Website",
  "Redesign",
  "Online store",
  "Web app",
  "Mobile app",
  "AI feature",
  "Not sure yet",
] as const;

export type ProjectType = (typeof projectTypes)[number];

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  detail: string;
  includes: string[];
  /** Options ticked in the enquiry form when a visitor asks for a quote on this service. */
  projectTypes: ProjectType[];
  /** Work that shows this service. */
  example?: { href: string; label: string };
};

export const services: Service[] = [
  {
    slug: "websites",
    projectTypes: ["Website"],
    example: { href: "/work", label: "See websites we’ve built" },
    title: "Websites & brand sites",
    short: "Company sites, portfolios and landing pages.",
    summary:
      "Company sites, portfolios and landing pages that load fast, explain what you do and make it easy to get in touch.",
    detail:
      "Your website is often the first thing a client checks. We plan it around what you offer and who you want to reach, then build it to be fast on every device and simple for you to keep up to date.",
    includes: [
      "Content structure and copy guidance",
      "Custom design, no templates",
      "Responsive build, tuned for speed",
      "Search engine basics in place",
      "Analytics and contact forms wired up",
    ],
  },
  {
    slug: "web-apps",
    projectTypes: ["Web app"],
    example: { href: "/work/university-platform", label: "See a platform demo" },
    title: "Web apps & custom software",
    short: "Portals, dashboards and internal tools.",
    summary:
      "Dashboards, portals, booking systems and internal tools, built around how your team actually works.",
    detail:
      "For when off-the-shelf software almost fits. We map the workflow with you, design the interface and build everything behind it as one system.",
    includes: [
      "Workflow mapping and technical planning",
      "Interface design for every role",
      "Front end, APIs and database",
      "Sign-in, permissions and admin tools",
      "Testing, deployment and monitoring",
    ],
  },
  {
    slug: "ecommerce",
    projectTypes: ["Online store"],
    example: { href: "/work/wiztech", label: "See a store demo" },
    title: "Online stores",
    short: "Storefronts that make buying easy.",
    summary:
      "Storefronts that show the product at its best and make buying easy, especially on a phone.",
    detail:
      "For brands where presentation drives sales. We concentrate on browsing, product pages and checkout, because that is where a store wins or loses the customer.",
    includes: [
      "Storefront design and product pages",
      "Catalogue and collection structure",
      "Checkout and payments integration",
      "Mobile-first buying flow",
      "Performance tuning for campaign traffic",
    ],
  },
  {
    slug: "mobile-ai",
    projectTypes: ["Mobile app", "AI feature"],
    example: { href: "/work#showcase", label: "See apps we’ve built" },
    title: "Mobile apps & AI features",
    short: "Apps for phones, and AI that saves time.",
    summary:
      "Native and cross-platform apps, plus practical AI such as search, assistants and document processing.",
    detail:
      "We add AI where it saves measurable time or money, and build mobile apps when your customers genuinely need one in their pocket.",
    includes: [
      "Android, iOS and cross-platform apps",
      "AI search and chat over your own content",
      "Document and data automation",
      "Integration with your existing systems",
    ],
  },
];

export const stack = [
  {
    group: "Web",
    items: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "GraphQL"],
  },
  {
    group: "Mobile",
    items: ["Kotlin", "Jetpack Compose", "SwiftUI", "React Native", "Flutter"],
  },
  {
    group: "AI & data",
    items: ["OpenAI", "Anthropic", "Llama", "RAG & embeddings", "Pinecone", "Airflow", "dbt", "BigQuery"],
  },
  {
    group: "Infrastructure",
    items: ["AWS", "Google Cloud", "Vercel", "Netlify", "Docker", "Terraform", "CI/CD", "Sentry"],
  },
];
