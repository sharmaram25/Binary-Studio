import { site } from "@/lib/site";

export type Faq = { q: string; a: string; onHome?: boolean };

export const faqs: Faq[] = [
  {
    q: "How much does a project cost?",
    a: "It depends on the size of the project, the features it needs, how ready your content is and how soon you need it. After a first conversation you get a fixed quote in writing. That is the price you pay, and nothing starts until you’ve agreed to it.",
    onHome: true,
  },
  {
    q: "How long will it take?",
    a: "Most websites launch in one to three weeks. Online stores and larger platforms take four to six. Your timeline is set out in the quote, and we keep you updated against it.",
    onHome: true,
  },
  {
    q: "Who will I be working with?",
    a: `${site.founder.name}, the founder, from the first call to launch and beyond. The same person scopes, designs and builds the project, so you have one point of contact throughout.`,
  },
  {
    q: "What if I want to change something midway?",
    a: "You see a working preview early, so changes come up while they’re still easy to make. If you want to add something that wasn’t in the quote, you get a price for it first and decide whether to go ahead.",
    onHome: true,
  },
  {
    q: "Will I own the website and the code?",
    a: "Yes. Once the project is paid for, the code, design files and accounts are yours outright. Everything is built on standard tools, so any good developer can take it over.",
    onHome: true,
  },
  {
    q: "What happens after launch?",
    a: "We monitor the launch, fix anything that comes up and stay available for updates and new features. Ongoing support is shaped around what your business needs.",
    onHome: true,
  },
  {
    q: "Do you work with clients remotely?",
    a: "Yes, most of our clients are remote. We work across time zones, with regular updates by email and video calls arranged around you.",
  },
];
