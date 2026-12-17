import { industries } from "./industries";

export type Faq = { question: string; answer: string };
export type ServiceCard = { status: "Built" | "Pilot offer" | "Service"; title: string; text: string; href: string; icon: string };
export type PageKind =
  | "solutions"
  | "ai-engineering"
  | "web-booking"
  | "seo"
  | "medledger"
  | "preclearance"
  | "academy"
  | "workshop"
  | "university"
  | "industry-hub"
  | "industry-detail"
  | "work"
  | "about"
  | "contact"
  | "privacy";

export type SitePage = {
  path: string;
  kind: PageKind;
  title: string;
  description: string;
  heading: string;
  intro?: string;
  activePillar?: "solutions" | "academy" | "";
  faq?: Faq[];
  related?: { title: string; href: string; label: string }[];
};

const pages: SitePage[] = [
  {
    path: "solutions",
    kind: "solutions",
    title: "AI and Software Development Kigali | NovaCore hub",
    description: "AI engineering, web development, booking systems and full-stack software for organizations in Kigali and across Rwanda. Book a 20-minute call.",
    heading: "AI systems and software, built for your organization.",
    intro: "NovaCore Solutions designs and builds the systems your organization runs on. The founder and engineer leads every project.",
    activePillar: "solutions",
  },
  {
    path: "solutions/ai-engineering",
    kind: "ai-engineering",
    title: "AI Development in Rwanda | NovaCore Solutions",
    description: "Custom AI for Rwandan organizations: text, images, voice, forecasting and search over your own knowledge. Paid pilots on one problem.",
    heading: "AI built around your data, your people and your rules.",
    intro: "AI can read and write text, understand images and video, listen to speech, forecast demand, answer questions from your own knowledge, plan routes and schedules, spot unusual activity, and carry out tasks with a person approving the result. NovaCore Solutions designs the version that fits your organization and your data. A person stays in charge of every decision.",
    activePillar: "solutions",
    faq: [
      { question: "What can AI do for an organization in Rwanda?", answer: "AI can read and write text, understand images, listen to speech, forecast demand, answer questions from your own knowledge, plan routes and schedules, and spot unusual activity. Which use fits depends on your data and goals. A pilot starts with one problem and one number, so you can test the idea with a limited scope." },
      { question: "Does AI work in Kinyarwanda?", answer: "Support for Kinyarwanda varies by task and is improving. NovaCore hub tests each pilot in the languages your team and customers use before offering it." },
      { question: "Is it safe to use AI with customer data?", answer: "It depends on where the data is processed and who can see it. Rwanda's data protection law, Law 058/2021, includes rules for personal data and sending it abroad. Before any real data is shared, NovaCore hub will confirm in writing where it is processed." },
      { question: "How much does an AI pilot cost?", answer: "Every engagement starts as a paid pilot on one problem. The price depends on scope. Request a quote." },
    ],
  },
  {
    path: "solutions/web-and-booking-systems",
    kind: "web-booking",
    title: "Web and Booking Systems Kigali | NovaCore Solutions",
    description: "Business websites, web apps and booking systems with admin dashboards, built in Kigali for hotels, lodges and businesses across Rwanda.",
    heading: "Websites and booking systems that run your business.",
    intro: "Hotels, lodges and businesses in Rwanda lose customers when booking is slow or confusing. NovaCore Solutions builds websites and booking systems with an admin dashboard, so guests can book and your team can manage reservations in one place. The founder and engineer builds and supports every system.",
    activePillar: "solutions",
  },
  {
    path: "solutions/seo",
    kind: "seo",
    title: "SEO Services Kigali | NovaCore Solutions",
    description: "Technical SEO, local SEO, Google Business Profile and business email setup for businesses in Kigali and across Rwanda.",
    heading: "Be found by the customers already searching for you.",
    intro: "Technical SEO, local search, Google Business Profile and business email setup help customers find the right information about your business.",
    activePillar: "solutions",
  },
  {
    path: "solutions/medledger",
    kind: "medledger",
    title: "MedLedger: Insurance Claims Checks for Clinics in Rwanda | NovaCore hub",
    description: "Check health insurance claims against insurer tariffs and rules before submission. Runs locally. A NovaCore hub product for clinics and insurers in Rwanda.",
    heading: "Fix insurance claims before you send them.",
    intro: "MedLedger checks each claim against the insurer's tariff and rules, shows what to fix and why, and keeps patient data on your own computer.",
    activePillar: "solutions",
  },
  {
    path: "solutions/pre-clearance",
    kind: "preclearance",
    title: "Rwanda Customs Pre-Clearance Software | NovaCore hub",
    description: "Review Rwanda import files before clearance. NovaCore Pre-Clearance extracts shipment data, checks documents, tariff codes and permits, and prepares a review report.",
    heading: "Check Rwanda customs files before clearance.",
    intro: "NovaCore Pre-Clearance is a demo for Rwanda import teams and clearing agents. It reads invoices, packing lists, bills of lading and permits, then helps reviewers spot missing or mismatched details before they prepare a declaration.",
    activePillar: "solutions",
    related: [
      { title: "Logistics and trade", href: "/industries/logistics/", label: "Related industry" },
      { title: "Contact NovaCore hub", href: "/contact/", label: "Start a conversation" },
    ],
    faq: [
      { question: "What files can NovaCore Pre-Clearance review?", answer: "The demo accepts shipment documents such as commercial invoices, packing lists, bills of lading and permit files. Extraction depends on document quality, and reviewers can correct uncertain fields." },
      { question: "Does it submit customs declarations to ReSW or ASYCUDA?", answer: "No. ReSW is simulated. The auto-fill preview stops before submission and is not connected to ReSW or ASYCUDA." },
      { question: "Are the tariff rates and permit rules official?", answer: "No. Demo rates and permit rules are unverified. Confirm current requirements with Rwanda Revenue Authority and the relevant agencies before filing." },
      { question: "Can I upload real customer shipment documents?", answer: "This is a sample-data demo. Do not upload real customer or importer documents unless a pilot has agreed in writing how those files are processed and protected." },
    ],
  },
  {
    path: "academy",
    kind: "academy",
    title: "AI Training in Kigali for Teams | NovaCore Academy",
    description: "Hands-on AI training for teams in Rwanda. Workshops and labs for organizations, NGOs and universities, on site or online.",
    heading: "Your team learns to apply AI in its own work.",
    intro: "NovaCore Academy is an open-source AI lab with no office. Sessions use open-source tools from GitHub, with live labs online or at your venue. Sessions are built for non-coders in organizations, NGOs and universities.",
    activePillar: "academy",
    faq: [
      { question: "Who are the workshops for?", answer: "Workshops are for non-coders in organizations, including managers, programme officers, administrators, lecturers and their teams. No programming experience is needed." },
      { question: "Which tools do you teach?", answer: "Sessions cover widely used AI tools and open-source tools from GitHub that can run on a computer or server. The specific tools depend on the session." },
      { question: "Do open-source tools cost nothing?", answer: "They are free to download. Hosting, model usage and upkeep still cost money. Each session covers those costs." },
      { question: "Where do the sessions happen?", answer: "Sessions can be held online or at your venue in Kigali. Other locations can be discussed." },
    ],
  },
  {
    path: "academy/workshops",
    kind: "workshop",
    title: "AI Workshops Rwanda | NovaCore Academy",
    description: "Half-day and full-day AI workshops in Kigali where your own team builds an AI tool for one real task and keeps it.",
    heading: "One real task, built by your own team.",
    intro: "A workshop starts with a task from your team's daily work. During the session the team builds an AI tool for it, with guidance. The team keeps the tool, the playbook and the repository.",
    activePillar: "academy",
    faq: [
      { question: "What happens in a half-day workshop?", answer: "The team picks a task and sample data, learns what AI can and cannot do with the material, builds a first version together, tests it on sample data, and writes a playbook with next steps." },
      { question: "What data do participants use?", answer: "Sessions use made-up or consented data only. Participants learn what should not be pasted into a public AI tool." },
    ],
  },
  {
    path: "academy/universities",
    kind: "university",
    title: "AI Training Universities | NovaCore Academy",
    description: "AI workshops for university staff and students in Rwanda, plus one-on-one research and capstone clinics.",
    heading: "AI skills for staff and students.",
    intro: "Workshops for university staff and students, plus one-on-one research and capstone clinics where students get guidance on their own projects. Students do their own work. NovaCore Academy does not submit work for participants.",
    activePillar: "academy",
  },
  {
    path: "industries",
    kind: "industry-hub",
    title: "AI for Every Industry in Rwanda | NovaCore hub",
    description: "Explore how AI can support organizations in health, finance, agriculture, hospitality, education and other sectors in Rwanda.",
    heading: "AI looks different in every industry.",
    intro: "Organizations across Rwanda work with different information, services and operational needs. Explore how AI systems could support work in your sector. These are possibilities for pilots, not claims of delivered projects.",
  },
  ...industries.filter((industry) => industry.linked).map((industry): SitePage => ({
    path: `industries/${industry.slug}`,
    kind: "industry-detail",
    title: industry.title,
    description: industry.description,
    heading: industry.title.split(" | ")[0] + ".",
    intro: industry.intro,
    faq: industry.faqs,
  })),
  {
    path: "work",
    kind: "work",
    title: "Work | NovaCore hub",
    description: "Selected websites and public GitHub projects from Kigali, Rwanda.",
    heading: "Selected work.",
    intro: "Live websites and public code from the portfolio and GitHub.",
  },
  {
    path: "about",
    kind: "about",
    title: "About NovaCore hub | Kigali",
    description: "NovaCore hub is led by Jean Marie Vianney Kamanzi, a full-stack developer in Kigali. See how pilots work and what is on offer.",
    heading: "Led by Jean Marie Vianney Kamanzi.",
  },
  {
    path: "contact",
    kind: "contact",
    title: "Contact NovaCore hub | Kigali",
    description: "Tell NovaCore hub what you need built or what your team should learn. Email, phone or the form.",
    heading: "Tell us what you need.",
  },
  {
    path: "privacy",
    kind: "privacy",
    title: "Privacy | NovaCore hub",
    description: "Privacy information for visitors and people who contact NovaCore hub.",
    heading: "Privacy.",
  },
];

export const pageByPath = new Map(pages.map((page) => [page.path, page]));
export const allPages = pages;
