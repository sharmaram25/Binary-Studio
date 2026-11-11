export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Background behind the screenshot frame, picked from the site itself. */
  tone: string;
  timeline: string;
  stack: string[];
  liveUrl: string;
  brief: string;
  challenge: string;
  approach: string;
  delivered: string[];
  result: string;
};

export const projects: Project[] = [
  {
    slug: "rani-barkhane",
    title: "A portfolio that reads like a senior engineer’s CV",
    client: "Rani Barkhane",
    category: "Personal brand · Portfolio",
    summary:
      "A fast, distinctive portfolio for a full-stack engineer with six years of experience, built to hold a recruiter’s attention past the first screen.",
    image: "/work/rani-barkhane.webp",
    imageAlt: "Home screen of Rani Barkhane’s portfolio, with her name set in large type on a dark violet background",
    tone: "#0d0a1f",
    timeline: "1 week",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Lenis"],
    liveUrl: "https://rani-portfolio-b.netlify.app/",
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
    slug: "jewellery-storefront",
    title: "An online storefront for a luxury jewellery house",
    client: "Premium jewellery brand",
    category: "E-commerce",
    summary:
      "A rebuilt storefront that puts the craftsmanship first and makes the path from browsing to buying shorter, especially on mobile.",
    image: "/work/jewellery-storefront.webp",
    imageAlt: "Jewellery storefront home page with a campaign image of a model wearing stacked bracelets",
    tone: "#14205a",
    timeline: "4 weeks",
    stack: ["Next.js", "TypeScript", "Framer Motion", "WebGL"],
    liveUrl: "https://gentle-hjyvdko6.staging.peachworlds.com/",
    brief:
      "The brand’s products are made by hand and priced accordingly. Their website had to carry the same sense of quality as walking into one of their boutiques.",
    challenge:
      "The previous site undersold the product. Browsing felt flat, product pages were hard to reach, and mobile visitors dropped off before they got close to checkout.",
    approach:
      "We rebuilt the experience around editorial storytelling, clearer routes into each collection, and a mobile-first buying flow. Product detail is shown with light 3D touches where they help, never as decoration.",
    delivered: [
      "Full storefront architecture, front to back",
      "A custom component library and interaction system",
      "3D-enhanced product presentation",
    ],
    result:
      "A storefront that finally matches the product, with a shorter path from first visit to basket.",
  },
  {
    slug: "neha-jindal",
    title: "A portfolio for a video editor, designed like her tools",
    client: "Neha Jindal",
    category: "Creative portfolio",
    summary:
      "A portfolio for a video editor and graphic designer, built around the editing software she works in every day.",
    image: "/work/neha-jindal.webp",
    imageAlt: "Neha Jindal’s portfolio, styled as a video editing workspace with a timeline and tool icons",
    tone: "#0b0b0c",
    timeline: "1 week",
    stack: ["React", "TypeScript", "Framer Motion"],
    liveUrl: "https://neha-jindal-portfolio.netlify.app/",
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
    slug: "university-platform",
    title: "One platform for a university’s students, staff and applicants",
    client: "Private university",
    category: "Multi-portal platform",
    summary:
      "A single, consistent website and portal system for prospective students, current students, faculty and administrators.",
    image: "/work/university-platform.webp",
    imageAlt: "University website home page with the headline “Innovating the Future” over a campus photo",
    tone: "#1b2742",
    timeline: "6 weeks",
    stack: ["React", "TypeScript", "Framer Motion"],
    liveUrl: "https://exampleuni.netlify.app/",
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
    slug: "timeless-moments",
    title: "A digital keepsake, made to last",
    client: "Private commission",
    category: "Interactive experience",
    summary:
      "A private, interactive story that preserves shared memories, built as a personal gift.",
    image: "/work/timeless-moments.webp",
    imageAlt: "Timeless Moments home screen with a serif title and a fanned stack of photographs",
    tone: "#f3e7e7",
    timeline: "2 weeks",
    stack: ["React", "TypeScript", "Framer Motion"],
    liveUrl: "https://timeless-moments.netlify.app/",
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
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
