import { site } from "@/lib/site";

/*
 * What the studio commits to. The same promises appear on several pages,
 * so they are written once here. Only list what is true of every project.
 */

/** Short reassurance shown beside the main call to action. */
export const assurances = [
  "Fixed price, agreed in writing",
  `Personal reply within ${site.responseTime}`,
  "You own the code outright",
];

export const commitments = [
  {
    title: "A fixed quote, in writing",
    body: "You get the scope, timeline and price before any work starts. You’re never billed beyond what was agreed.",
  },
  {
    title: "One person accountable",
    body: "The founder scopes it, builds it and answers your emails, so nothing gets lost in a handover.",
  },
  {
    title: "Progress you can see",
    body: "You get a working preview to click through as it takes shape, with regular check-ins along the way.",
  },
  {
    title: "Fast on real phones",
    body: "Every build has a performance budget and is tested on mid-range phones as well as fast laptops.",
    showLoadTime: true,
  },
  {
    title: "Yours outright",
    body: "Once it’s paid for, the code, design files and accounts belong to you. We use standard tools, so any good developer can take over.",
  },
  {
    title: "Support after launch",
    body: "We monitor the launch, fix anything that comes up and stay available for updates and new features.",
  },
];

export const process = [
  {
    title: "We talk it through",
    body: "We start with your business: who it serves, what the site or app has to do, and how you’ll judge whether it worked.",
  },
  {
    title: "You get a fixed quote",
    body: "Scope, timeline and price, in writing. Nothing starts until you’ve agreed to it.",
  },
  {
    title: "You watch it take shape",
    body: "Regular check-ins and a working preview you can click through, so nothing is a surprise at the end.",
  },
  {
    title: "We launch and stay close",
    body: "We handle the launch, check everything in production and stay available for fixes and improvements.",
  },
];

export const costFactors = [
  {
    title: "Size",
    body: "How many pages or screens there are, and how many of them need a layout of their own.",
  },
  {
    title: "Features",
    body: "Payments, sign-in, booking and links to your other systems take more work than pages of content.",
  },
  {
    title: "Content",
    body: "If your text and photos are ready, the work moves faster. If they aren’t, we help you plan them.",
  },
  {
    title: "Deadline",
    body: "A tight launch date can mean building the essentials first and adding the rest afterwards.",
  },
];
