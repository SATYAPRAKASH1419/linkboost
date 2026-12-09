export interface ReferralTier {
  id: string;
  target: number;
  title: string;
  reward: string;
}

export interface ReferralActivityItem {
  id: string;
  name: string;
  status: "signed_up" | "published" | "rewarded";
  statusLabel: string;
  rewardText: string;
}

export const REFERRAL_TIERS: readonly ReferralTier[] = [
  {
    id: "badge",
    target: 1,
    title: "First Creator",
    reward: "1 mo Creator free",
  },
  {
    id: "ambassador",
    target: 5,
    title: "Studio Ambassador",
    reward: "₹1,000 + 25% share",
  },
  {
    id: "theme",
    target: 10,
    title: "Pro Insider",
    reward: "3 mos Pro unlocked",
  },
  {
    id: "partner",
    target: 25,
    title: "CrowdUp Partner",
    reward: "30% lifetime share",
  },
];

export const REFERRAL_STEPS = [
  {
    step: "01",
    title: "Share your invite link",
    detail:
      "Send it on WhatsApp, Instagram, Telegram, or anywhere creators hang out.",
  },
  {
    step: "02",
    title: "Friend publishes",
    detail: "They sign up with your link and publish their CrowdUp page.",
  },
  {
    step: "03",
    title: "You both earn",
    detail:
      "Extended 14-day Creator trial for them, recurring rewards for you.",
  },
] as const;

export const SAMPLE_REFERRAL_STATS = {
  clicks: 48,
  signups: 6,
  published: 3,
  rewardsEarned: 1,
} as const;

export const SAMPLE_REFERRAL_ACTIVITY: readonly ReferralActivityItem[] = [
  {
    id: "r-1",
    name: "Aarav K.",
    status: "rewarded",
    statusLabel: "Reward earned",
    rewardText: "1 mo Creator credited",
  },
  {
    id: "r-2",
    name: "Meera S.",
    status: "published",
    statusLabel: "Published",
    rewardText: "Verification pending",
  },
  {
    id: "r-3",
    name: "Rohan D.",
    status: "signed_up",
    statusLabel: "Signed up",
    rewardText: "Waiting to publish",
  },
];

export const REFER_COPY = {
  title: "Refer & Earn",
  subtitle:
    "Invite fellow creators to CrowdUp — give 14 days free and earn recurring rewards when they publish.",
  badge: "Give 14 days · Earn 25% share",
  linkTitle: "Your referral link",
  linkSubtitle:
    "Your username is embedded in the link so every invite is attributed to you.",
  copyLink: "Copy link",
  copiedLink: "Copied",
  qrCaption: "Scan to join",
  howItWorksTitle: "How it works",
  milestonesTitle: "Reward milestones",
  activityTitle: "Referral activity",
  emptyTitle: "No referrals yet",
  emptyDetail:
    "Share your link or QR code to invite your first creator friend.",
} as const;
