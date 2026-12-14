export interface BioTemplateCategory {
  id: string;
  label: string;
  examples: string[];
}

export const BIO_TEMPLATE_CATEGORIES: BioTemplateCategory[] = [
  {
    id: "creator",
    label: "Creator / Influencer",
    examples: [
      "Sharing daily behind-the-scenes, gear picks & honest creator tips. New video every Friday.",
      "Lifestyle & travel creator documenting slow mornings, city guides & favorite finds.",
      "Helping 50k+ followers build better habits. Shop my presets, guides & collabs below.",
    ],
  },
  {
    id: "business",
    label: "Business Owner",
    examples: [
      "Founder @StudioCraft. Handcrafted essentials made for everyday living. Ships worldwide.",
      "Helping small teams scale with clarity. Book a discovery call or explore our latest drops.",
      "Independent skincare studio formulated with clean botanicals. Shop our bestsellers below.",
    ],
  },
  {
    id: "freelancer",
    label: "Freelancer",
    examples: [
      "Freelance copywriter & brand strategist. Turning complex ideas into words that convert.",
      "Independent video editor & motion designer. Open for Q2 bookings — portfolio below.",
      "Helping SaaS & creator brands tell sharper stories. DM or book a 15-min intro call.",
    ],
  },
  {
    id: "coach",
    label: "Coach / Consultant",
    examples: [
      "1:1 career & leadership coach for ambitious builders. Grab my free weekly playbook below.",
      "Certified nutrition & strength coach. Sustainable routines, zero guesswork.",
      "Helping founders go from zero to launch without burnout. Book a strategy session below.",
    ],
  },
  {
    id: "designer",
    label: "Designer",
    examples: [
      "Product & brand designer crafting calm, high-converting digital experiences.",
      "UI/UX designer & design-system nerd. Figma templates, case studies & 1:1 critiques below.",
      "Visual identity & packaging designer for modern consumer brands.",
    ],
  },
  {
    id: "developer",
    label: "Developer",
    examples: [
      "Full-stack engineer building fast web apps & open-source tools. Projects & notes below.",
      "Indie maker shipping micro-SaaS products in public. Follow the journey & try my latest app.",
      "Frontend architect obsessed with performance, accessibility & clean UI.",
    ],
  },
  {
    id: "educator",
    label: "Educator",
    examples: [
      "Making finance & investing simple for beginners. Free templates & workshops below.",
      "Design educator & course creator. 12,000+ students learning practical UI skills.",
      "Breaking down AI workflows into 5-minute lessons. Join my weekly newsletter below.",
    ],
  },
  {
    id: "personal",
    label: "Personal Brand",
    examples: [
      "Builder, writer & lifelong learner. Notes on creativity, focus, and meaningful work.",
      "Exploring tech, design & mindful productivity. Everything I am working on is right here.",
      "Curating tools, books & ideas worth your time. Say hello or grab my latest guide.",
    ],
  },
];

export const QUICK_BIO_EMOJIS = [
  "✨",
  "🚀",
  "🎨",
  "💻",
  "📸",
  "✍️",
  "🎯",
  "🌿",
  "⚡",
  "📍",
];

export const BIO_TONES = [
  "Professional",
  "Friendly",
  "Minimal",
  "Bold",
  "Playful",
  "Inspirational",
] as const;

export type BioTone = (typeof BIO_TONES)[number];

export const AI_BIO_TASKS = [
  { id: "generate", label: "Generate" },
  { id: "rewrite", label: "Rewrite" },
  { id: "shorten", label: "Shorten" },
  { id: "tone", label: "Change tone" },
  { id: "cta", label: "Add CTA" },
] as const;

export type AiBioTask = (typeof AI_BIO_TASKS)[number]["id"];

export const BIO_TONE_STARTERS = [
  "Creative director sharing behind-the-scenes process, studio tools, and weekly essays.",
  "Independent designer crafting digital objects, 1:1 critiques, and design systems.",
  "Filmmaker & visual storyteller. New studio dispatch and breakdowns every Friday.",
];
