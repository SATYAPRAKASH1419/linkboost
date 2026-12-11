import { ASSETS } from "./assets";
import { ROUTES } from "./routes";
import type { ContactTopic } from "./config";

export const STRINGS = {
  // Brand & Metadata
  brandName: "CrowdUp",
  siteTitle: "CrowdUp — Share once. Grow everywhere.",
  siteDescription:
    "One link that showcases your products, captures leads and accepts UPI, with per-post analytics across every platform.",
  aboutTitle: "About us · CrowdUp",
  aboutDescription:
    "CrowdUp is the link in bio that sells, captures leads and shows what works. Built in India for creators, influencers, innovators and sellers everywhere.",
  contactTitle: "Contact us · CrowdUp",
  contactDescription:
    "Questions, feedback or partnership ideas? Get in touch with the CrowdUp team.",

  // Common UI
  newText: "New",
  editText: "Edit",
  canvasText: "Canvas",
  closeText: "Close",
  resetText: "Reset",
  applyText: "Apply",
  undoText: "Undo",
  redoText: "Redo",
  previewText: "Preview",
  copyLinkText: "Copy link",
  copiedText: "Copied",
  signOutText: "Sign out",
  recommendedText: "Recommended",
  publishPageText: "Publish Page",
  publishingText: "Publishing…",
  publishedText: "Published",
  retryPublishText: "Retry publish",
  zoomInText: "Zoom in",
  zoomOutText: "Zoom out",
  liveText: "Live",
  draftText: "Draft",
  welcomeBackText: "Welcome back",

  // Landing
  landingNav: [
    { label: "Who it’s for", href: ROUTES.anchors.whoItsFor },
    { label: "How it works", href: ROUTES.anchors.howItWorks },
    { label: "Features", href: ROUTES.anchors.features },
    { label: "Pricing", href: ROUTES.anchors.pricing },
    { label: "FAQ", href: ROUTES.anchors.faq },
  ],
  landingAnnouncement: {
    text: "Launching in India first, UPI-ready from day one.",
    cta: "Grab your name early",
    href: ROUTES.signup,
  },
  landingHeader: {
    login: { label: "Log in", href: ROUTES.login },
    signup: { label: "Sign up free", href: ROUTES.signup },
  },
  landingHero: {
    eyebrow: "For creators, influencers, innovators & sellers",
    titleLines: ["Share once.", "Grow everywhere."],
    lead: "One link that showcases your products, collects your leads and accepts UPI. Share it on Instagram, YouTube, X, Spotify or WhatsApp and see exactly which post brought every follower in.",
    microcopy: "Free to start. No card. Live in 5 minutes.",
    image: {
      src: ASSETS.images.landing.heroCreator,
      alt: "A creator in a warm home studio filming a reel on her phone",
    },
  },
  landingClaim: {
    prefix: "crowdup.bio/",
    placeholder: "yourname",
    cta: "Claim your link",
    inputLabel: "Choose your CrowdUp username",
  },
  landingMarquee: [
    "Creators",
    "Influencers",
    "Innovators",
    "Sellers",
    "Coaches",
    "Educators",
    "Founders",
    "Artists",
    "Freelancers",
    "YouTubers",
    "Podcasters",
    "Musicians",
    "Streamers",
    "Writers",
    "Home chefs",
  ],
  landingPlatforms: {
    eyebrow: "Works everywhere",
    title: "One link. Every platform.",
    body: "Your audience lives in more than one app. Put your CrowdUp link wherever they are, and every platform gets its own source tag so you know where your people really come from.",
    hubLabel: "crowdup.bio/you",
    feedTitle: "Live sources",
    items: [
      { platform: "instagram", where: "Bio & stories" },
      { platform: "youtube", where: "Description & pinned comment" },
      { platform: "x", where: "Profile & threads" },
      { platform: "spotify", where: "Podcast show notes" },
      { platform: "whatsapp", where: "Status & broadcasts" },
      { platform: "threads", where: "Profile & replies" },
      { platform: "facebook", where: "Page & groups" },
      { platform: "telegram", where: "Channel pinned post" },
      { platform: "discord", where: "Server welcome" },
      { platform: "twitch", where: "Stream panels" },
      { platform: "pinterest", where: "Pin destination" },
      { platform: "substack", where: "Newsletter footer" },
    ],
    footnote:
      "And anywhere else a link fits: LinkedIn, email signatures, QR codes on packaging.",
  },
  landingAudience: {
    eyebrow: "Who it’s for",
    title: "If you have an audience, you have a business",
    body: "Whether you post reels, ship products or pitch ideas, CrowdUp turns attention into something you own.",
    items: [
      {
        title: "Creators",
        line: "Turn every view into a subscriber list no algorithm can take away.",
        chips: ["free-guide.pdf", "latest-video"],
      },
      {
        title: "Influencers",
        line: "Know which post actually moved your audience, not just which one went viral.",
        chips: ["clicks per post", "brand links"],
      },
      {
        title: "Innovators",
        line: "Waitlist, pitch deck and demo, all behind one link that collects early believers.",
        chips: ["join-waitlist", "deck.pdf"],
      },
      {
        title: "Sellers",
        line: "Your products, your UPI, your storefront, all a single tap away.",
        chips: ["pay via UPI", "catalogue.pdf"],
      },
      {
        title: "Coaches",
        line: "Give a free lesson, earn the trust, then book the paid call.",
        chips: ["free-masterclass", "book-a-call"],
      },
      {
        title: "Educators",
        line: "Share notes and cheat sheets that grow a student list while you sleep.",
        chips: ["cheatsheet.pdf", "course-link"],
      },
    ],
  },
  landingHowItWorks: {
    eyebrow: "How it works",
    title: "Claim it. Share it. Grow it.",
    steps: [
      {
        number: "01",
        title: "Claim your link",
        body: "Grab crowdup.bio/yourname and stack your links, products, a free download and your UPI. No code, no designer.",
        tag: "crowdup.bio/yourname",
      },
      {
        number: "02",
        title: "Share it everywhere",
        body: "Drop it in your Instagram bio, YouTube description, X profile, Spotify show notes or WhatsApp status. Every share gets its own source tag.",
        tag: "?src=yt-review",
      },
      {
        number: "03",
        title: "Watch it grow",
        body: "Followers become leads, leads become customers. Every click and sign-up lands on your dashboard, so you know what to post next.",
        tag: "lead saved ✓ · yt-review",
      },
    ],
  },
  landingFeatures: [
    {
      id: "payments",
      tone: "wine" as const,
      eyebrow: "Payments, your way",
      title: "However they like to pay, you’re ready.",
      body: "Indian buyers can pay with UPI. Already selling on Razorpay, Stripe, PayPal, Gumroad, Instamojo or Cashfree? Plug in the checkout you use today and let every buyer pay the way they prefer.",
      points: [
        "UPI plus the checkouts you already use",
        "Prices in rupees or dollars",
        "Ready for Indian and global buyers",
      ],
    },
    {
      id: "lead-magnets",
      tone: "blush" as const,
      eyebrow: "Lead magnets",
      title: "Give value. Get the email.",
      body: "Gate a guide, checklist, pitch deck or preset pack behind a one-field form. Files stay private and download links self-destruct in 15 minutes.",
      points: [
        "Email-gated PDF downloads",
        "Private storage, expiring links",
        "One-click CSV export to any email tool",
      ],
    },
    {
      id: "source-analytics",
      tone: "ink" as const,
      eyebrow: "Source analytics",
      title: "Know which post brought them in.",
      body: "Instagram reels, YouTube videos, X threads, Spotify episodes, WhatsApp broadcasts: tag every link you share and see views, clicks and leads per source. Then double down on what works.",
      points: [
        "Compare platforms side by side",
        "Views, clicks & leads per post",
        "Privacy-friendly, hashed visitor data",
      ],
    },
    {
      id: "creator-page",
      tone: "panel" as const,
      eyebrow: "Your page",
      title: "A page as unique as your hustle.",
      body: "Stack links, freebies, products, your latest video, podcast or playlist, and social icons for every platform you are on. Pick a theme, reorder with a drag and publish in seconds.",
      points: [
        "Social icons for every platform",
        "Drag-to-reorder blocks & themes",
        "Fast, mobile-first public page",
      ],
    },
  ],
  landingPricing: {
    eyebrow: "Pricing",
    stat: "Free",
    statLabel: "to start. No card needed.",
    body: "Claim your link, build your page and start capturing leads without paying a thing. Upgrade only when you need more.",
    stackTitle: "One link instead of five tools",
    stack: [
      { tool: "Link-in-bio app", replacedBy: "Your CrowdUp page" },
      {
        tool: "Form builder & email collector",
        replacedBy: "Built-in lead capture",
      },
      {
        tool: "Drive folder for freebies",
        replacedBy: "Private, self-expiring PDFs",
      },
      { tool: "Payment page builder", replacedBy: "UPI & checkout blocks" },
      { tool: "Link tracking tool", replacedBy: "Per-post source analytics" },
    ],
    cta: "Start free",
  },
  landingTestimonials: {
    eyebrow: "In their words",
    title: "Creators, sellers and founders who stopped leaking traffic",
    items: [
      {
        quote:
          "One meal-prep reel brought 400 emails in a week. For the first time I know which content actually grows my business.",
        name: "Ananya R.",
        role: "Nutrition creator",
        image: ASSETS.images.landing.creatorNutrition,
      },
      {
        quote:
          "I put my pitch deck and waitlist behind one link. Investors and early users both came through it, and I could see exactly from where.",
        name: "Rohit M.",
        role: "Fintech founder",
        image: ASSETS.images.landing.creatorFinance,
      },
      {
        quote:
          "Customers used to ask for my UPI in DMs. Now they tap, pay and order straight from my page. No more back-and-forth.",
        name: "Meher K.",
        role: "Home bakery owner",
        image: ASSETS.images.landing.creatorBaker,
      },
    ],
  },
  landingFaq: {
    eyebrow: "FAQ",
    title: "Good questions, straight answers",
    contact: {
      text: "Still curious? A real human will answer.",
      cta: "Ask us anything",
      href: ROUTES.contact,
    },
    items: [
      {
        question: "Who is CrowdUp for?",
        answer:
          "Anyone who shares a link with an audience: creators, influencers, coaches, educators, founders, freelancers and sellers. If people click your link, CrowdUp helps you turn those clicks into leads and sales.",
      },
      {
        question: "Is it only for Instagram?",
        answer:
          "Not at all. Use your link on Instagram, YouTube, X, Spotify, WhatsApp, Threads, Facebook, Telegram, Discord, Twitch, Pinterest, Substack, LinkedIn or anywhere a link fits. Add social icons for all of them on your page.",
      },
      {
        question: "Is CrowdUp only for India?",
        answer:
          "No. We are launching in India first, so UPI and Indian checkouts are first-class from day one. Creators anywhere can use CrowdUp with Stripe, PayPal, Gumroad or any checkout link.",
      },
      {
        question: "How do I accept UPI payments?",
        answer:
          "Add a payment block with your UPI details or your existing checkout link (Razorpay, Instamojo, Cashfree and others). Buyers pay with GPay, PhonePe, Paytm or any UPI app they already use.",
      },
      {
        question: "How much does CrowdUp cost?",
        answer:
          "You can start free, with no card needed. Paid plans with more lead magnets and deeper analytics are coming, and pricing will always be shown clearly before you pay.",
      },
      {
        question: "How does CrowdUp know which post a buyer came from?",
        answer:
          "Each link you share can carry a source tag, like “ig-reel-meal-prep”, “yt-review” or “spotify-ep-12”. Every view, click and lead from that link is saved with the tag, so you see exactly what content performs.",
      },
      {
        question: "Are my PDFs safe from being shared publicly?",
        answer:
          "Yes. Files are stored privately and visitors receive a signed download link that expires after 15 minutes, so the original file is never exposed.",
      },
      {
        question: "Can I export my leads?",
        answer:
          "Anytime. Download your leads as a CSV, filtered by date or source, and import them into any email or WhatsApp tool you use.",
      },
    ],
  },
  landingFinalCta: {
    title: "Your audience is already clicking. Make it count.",
    body: "Claim crowdup.bio/yourname before someone else does.",
  },
  landingFooter: {
    tagline: "Share once. Grow everywhere.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Who it’s for", href: ROUTES.anchors.whoItsFor },
          { label: "How it works", href: ROUTES.anchors.howItWorks },
          { label: "Features", href: ROUTES.anchors.features },
          { label: "Pricing", href: ROUTES.anchors.pricing },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About us", href: ROUTES.about },
          { label: "Contact us", href: ROUTES.contact },
          { label: "FAQ", href: ROUTES.anchors.faq },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Sign up", href: ROUTES.signup },
          { label: "Log in", href: ROUTES.login },
        ],
      },
    ],
    legal: "Built in India. Made for creators everywhere.",
  },

  // About
  aboutHero: {
    eyebrow: "About CrowdUp",
    titleLines: ["Built for people", "who build audiences."],
    lead: "Every day, millions of people say “link in bio”. We think that one link should work as hard as the person behind it.",
  },
  aboutGallery: [
    {
      src: ASSETS.images.landing.creatorNutrition,
      alt: "A nutrition creator holding a fresh salad bowl",
      label: "Creators",
    },
    {
      src: ASSETS.images.landing.creatorFinance,
      alt: "A founder recording at his desk with a laptop and microphone",
      label: "Innovators",
    },
    {
      src: ASSETS.images.landing.creatorBaker,
      alt: "A home baker presenting a cake and fresh pastries",
      label: "Sellers",
    },
  ],
  aboutStory: {
    eyebrow: "Why we exist",
    title: "Most link-in-bio clicks quietly disappear",
    paragraphs: [
      "A follower taps your link, glances at a list of buttons and leaves. No email captured, no idea which post sent them, no way to reach them again.",
      "We started CrowdUp in India, where creators sell over UPI, close deals in DMs and grow on five platforms at once. The tools they had were built for a different market and treated analytics as an afterthought.",
      "So we built one link that showcases your work, captures leads and tells you exactly which post, video, thread or episode brought every follower in, wherever your audience lives.",
    ],
  },
  aboutFacts: [
    { value: "Free", label: "to start, no card needed" },
    { value: "12+", label: "platforms your link lives on" },
    { value: "15 min", label: "self-destructing file links" },
    { value: "5 min", label: "from sign-up to live page" },
  ],
  aboutValues: {
    eyebrow: "What we believe",
    title: "Four promises we build around",
    items: [
      {
        title: "Your audience is yours",
        body: "Every lead you capture belongs to you. Export it anytime, take it anywhere. No lock-in, no hostage data.",
      },
      {
        title: "India first, open to the world",
        body: "UPI-ready from day one for Indian buyers, and the checkouts global creators already use. Your page works wherever your audience is.",
      },
      {
        title: "Privacy by default",
        body: "Files stay private, download links expire and visitor data is hashed. Your audience trusts you; we protect that trust.",
      },
      {
        title: "Every platform, one link",
        body: "Instagram, YouTube, X, Spotify, WhatsApp and beyond. You should not need a different tool for every app you post on.",
      },
    ],
  },
  aboutRoadmap: {
    eyebrow: "Where we are headed",
    title: "India first. Everywhere next.",
    stages: [
      {
        stage: "Now",
        title: "Launching in India",
        points: [
          "UPI-ready creator pages",
          "Email-gated lead magnets",
          "Per-post source analytics",
        ],
      },
      {
        stage: "Next",
        title: "Sell without leaving",
        points: ["Native checkout", "Custom domains", "More block types"],
      },
      {
        stage: "Later",
        title: "Grow on autopilot",
        points: ["AI page builder", "Email follow-ups", "Team workspaces"],
      },
    ],
  },

  // Contact
  contactHero: {
    eyebrow: "Contact us",
    title: "Let’s talk.",
    lead: "Questions, feedback, partnership ideas or just a hello. A real human reads every message.",
  },
  contactForm: {
    title: "Send us a message",
    fields: {
      name: { label: "Your name", placeholder: "Ananya Rao" },
      email: { label: "Email", placeholder: "you@example.com" },
      topic: { label: "What is it about?" },
      message: {
        label: "Message",
        placeholder: "Tell us what’s on your mind…",
      },
    },
    topics: [
      { value: "general", label: "General question" },
      { value: "support", label: "Account & support" },
      { value: "partnerships", label: "Partnerships & brands" },
      { value: "press", label: "Press & media" },
    ] satisfies readonly { value: ContactTopic; label: string }[],
    submit: "Send message",
    success:
      "Your email app should open with the message ready. Just hit send.",
  },
  contactChannels: [
    {
      topic: "support",
      title: "Help & support",
      body: "Account, billing, bugs or anything not working the way it should.",
    },
    {
      topic: "partnerships",
      title: "Partnerships",
      body: "Brands, agencies, communities and platforms that want to work with creators.",
    },
    {
      topic: "press",
      title: "Press & media",
      body: "Stories, interviews and media kits about the creator economy in India and beyond.",
    },
  ] satisfies readonly { topic: ContactTopic; title: string; body: string }[],
  contactFaqCard: {
    title: "Looking for a quick answer?",
    body: "Pricing, UPI payments, platforms and lead exports are covered in our FAQ.",
    cta: "Read the FAQ",
    href: ROUTES.anchors.faq,
  },

  // Auth
  authHero: {
    badge: "One link • Every platform • Every lead",
    title: "Turn comments into captured leads & sales.",
    imageAlt: "CrowdUp Creator Storefront Showcase",
    imageSrc: ASSETS.images.auth.creatorStorefront,
  },
  authSignup: {
    title: "Claim your creator page",
    subtitle:
      "Start capturing leads from your social traffic in under 2 minutes.",
    submitCta: "Claim My Link & Continue →",
    loadingCta: "Creating your account...",
    switchPrompt: "Already have an account?",
    switchCta: "Sign In",
    switchHref: ROUTES.login,
  },
  authLogin: {
    title: "Welcome back",
    subtitle: "Sign in to manage your storefront, leads, and analytics.",
    submitCta: "Sign In to Dashboard",
    loadingCta: "Signing in...",
    switchPrompt: "Don't have an account?",
    switchCta: "Create One",
    switchHref: ROUTES.signup,
  },
  authLegal: "By continuing, you agree to our Terms and Privacy Policy.",

  // Refer & Earn
  referTitle: "Refer & Earn",
  referSubtitle:
    "Invite fellow creators to CrowdUp — give 14 days free and earn recurring rewards when they publish.",
  referBadge: "Give 14 days · Earn 25% share",
  referLinkTitle: "Your referral link",
  referLinkSubtitle:
    "Your username is embedded in the link so every invite is attributed to you.",
  referQrCaption: "Scan to join",
  referHowItWorksTitle: "How it works",
  referMilestonesTitle: "Reward milestones",
  referActivityTitle: "Referral activity",
  referEmptyTitle: "No referrals yet",
  referEmptyDetail:
    "Share your link or QR code to invite your first creator friend.",

  // Billing
  billingSelectPlanTitle: "Find the plan for you",
  billingSelectPlanSubtitle:
    "Start with a 7-day free trial on paid plans. Cancel anytime.",
  billingAnnualSaveBadge: "Save 20%",
  billingBackToPlans: "Back to plans",
  billingTrialHeadingPrefix: "Start a free",
  billingTrialHeadingSuffix: "trial",
  billingTrialBullets: [
    "Free 7-day trial, cancel any time",
    "We'll email you 2 days before trial ends",
    "After the trial ends, you'll be charged automatically",
  ],
  billingCycleHeading: "Billing cycle",
  billingPaymentHeading: "Payment method",
  billingSummaryHeading: "Summary",
  billingCouponToggle: "Add coupon code",
  billingCouponPlaceholder: "Enter code (e.g. CREATOR20)",
  billingDueTodayLabel: "Due today",
  billingStartTrialCta: "Start 7-day free trial",
  billingDisclaimer:
    "Renews automatically after your trial unless cancelled in Workspace Settings.",

  // Page Studio
  studioBrandTitle:
    "Return to Dashboard Overview (reveals main workspace sidebar)",
  studioNavAriaLabel: "Page Studio sections",
  studioBackToDashboard: "Back to Dashboard Sidebar",
  studioAddBlock: "Add block to canvas",
  studioSurpriseMe: "Shuffle artistic vibe (Surprise me)",
  studioFlipQr: "Flip 180° to QR Share Card",
  studioFlipQrAria: "Flip 180 degrees to QR Share Card",
  studioThemeLight: "Switch Studio to Light Mode",
  studioThemeDark: "Switch Studio to Dark Mode",
  studioDeviceGroupAria: "Canvas device frame",
  studioResetViewport: "Bring into viewport",
  studioResetViewportTitle: "Bring device back into viewport at default size",
  studioPreviewTitle: "Full-screen Presentation Preview",
  studioPreviewSrTitle: "Full-screen page preview",
  studioPreviewDeviceGroupAria: "Preview device",
  studioPreviewShowPage: "Show Page",
  studioPreviewFlipQr: "Flip QR",
  studioCanvasHint: "Click any element on the page to edit directly",
  studioDividerAria: "Resize inspector panel",
  studioDividerTitle: "Drag to resize inspector (double-click to reset)",
  studioPublishedToastPrefix: "Changes published live to crowdup.bio/",
  studioStatusError: "Publish failed",
  studioStatusPublished: "Published live",
  studioStatusSaving: "Saving locally…",
  studioStatusSaved: "Saved locally",
  studioAppearanceTitle: "Look & Feel",
  studioAppearanceSubtitle:
    "Materials, lighting, button physics, and editorial type.",

  // Dashboard sidebar
  dashboardHomeTitle: "CrowdUp Home",
  expandSidebar: "Expand sidebar",
  collapseSidebar: "Collapse sidebar",
  closeNavigation: "Close navigation",
  dashboardNavigation: "Dashboard navigation",
  freePlan: "Free plan",
  proTrialLabel: "7-day Pro trial",
  upgradeToPro: "Upgrade to Pro",

  // Dashboard home
  greetingMorning: "Good morning",
  greetingAfternoon: "Good afternoon",
  greetingEvening: "Good evening",
  dashboardHomeSubtitle:
    "Manage your bio page, track clicks, and share tagged links from one place.",
  copyPageLinkTitle: "Copy page link",
  openInStudioCta: "Open in Studio",
  openQrShareCardTitle: "Open QR Share Card",
  pageReadyTitle: "Your bio page is set up",
  pageReadySubtitle:
    "Jump directly into a Studio section to refine blocks, identity, or share cards.",
  manageBlocksTitle: "Manage Blocks",
  manageBlocksSubtitle: "Links, offers & embeds",
  identityBioTitle: "Identity & Bio",
  identityBioSubtitle: "Avatar, header & title",
  appearanceTitle: "Appearance",
  shareCardQrTitle: "Share Card & QR",
  shareCardQrSubtitle: "Download or print QR",
  checklistTitle: "Finish setting up your page",
  checklistSubtitle:
    "Complete these steps to start capturing clicks and leads.",
  checklistProgressAria: "Page setup completion",
  checklistBlocksTitle: "Add your first link or offer",
  checklistBlocksDetail: "Add links, bookings, or products to your page.",
  checklistCustomizeTitle: "Customize your profile & theme",
  checklistCustomizeDetail: "Set your bio, avatar, and page palette.",
  checklistLeadMagnetTitle: "Add a gated PDF or lead capture",
  checklistLeadMagnetDetail: "Collect emails before delivering a resource.",
  checklistShareTitle: "Share your page link",
  checklistShareDetail: "Add your CrowdUp URL to your social bios.",
  startTrackingBadge: "Share your link to start tracking",
  analyticsRangePrefix: "In the last",
  analyticsRange7d: "7 days",
  analyticsRange30d: "30 days",
  viewFullAnalytics: "View full analytics",
  pageViewsLabel: "Page views",
  pageViewsDetail: "Unique & repeat visits",
  linkClicksLabel: "Link clicks",
  linkClicksDetail: "Across all blocks",
  clickRateLabel: "Click rate",
  clickRateDetail: "Views to clicks",
  leadsCapturedLabel: "Leads captured",
  leadsCapturedDetail: "From gated downloads",
  sourceTaggerTitle: "Quick source tagger",
  sourceTaggerSubtitle:
    "Tag your link before posting so you know which platform brings clicks.",
  customTagPlaceholder: "Custom tag...",
  customTagAria: "Custom source tag",
} as const;
