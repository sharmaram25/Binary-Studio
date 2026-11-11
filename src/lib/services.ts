export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  detail: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Websites & brand sites",
    short: "Company sites, portfolios and landing pages.",
    summary:
      "Company websites, portfolios and marketing sites that load fast, read well and turn the right visitors into enquiries.",
    detail:
      "Your website is often the first impression a client has of you. We design it around what you sell and who you sell to, then build it to be fast on every device and simple for you to keep up to date.",
    includes: [
      "Content structure and copy guidance",
      "Custom design, no templates",
      "Responsive build, tuned for speed",
      "Search engine basics done right",
      "Analytics and contact forms wired up",
    ],
  },
  {
    slug: "web-apps",
    title: "Web apps & custom software",
    short: "Portals, dashboards and internal tools.",
    summary:
      "Dashboards, portals, booking systems and internal tools, built around how your team actually works.",
    detail:
      "For when off-the-shelf software almost fits. We map the workflow with you, design the interface and build the front end, back end and database as one coherent system.",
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
    title: "Online stores",
    short: "Storefronts that sell, especially on mobile.",
    summary:
      "Storefronts that present the product properly and make buying effortless, especially on mobile.",
    detail:
      "For brands where presentation drives sales. We concentrate on product pages, browsing and checkout: the moments where a store wins or loses the customer.",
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
    title: "Mobile apps & AI features",
    short: "Native apps and AI that saves real time.",
    summary:
      "Native and cross-platform apps, plus practical AI: search, assistants and document processing that save real time.",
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
