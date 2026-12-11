import type {
  ActiveBlockSummary,
  GrowthAnalyticsData,
  MomentumMetric,
  ProfileAnalyticsData,
  ProfileTimeRange,
} from "./types";

function zeroMomentum(label: string, isCurrency = false): MomentumMetric {
  return {
    label,
    currentTotal: 0,
    previousTotal: 0,
    currentPerDay: 0,
    previousPerDay: 0,
    deltaPercent: 0,
    isCurrency,
  };
}

export function getEmptyGrowthData(
  activeBlocks: ActiveBlockSummary[],
): GrowthAnalyticsData {
  return {
    directRevenue: 0,
    ordersAndBookings: 0,
    leadsCaptured: 0,
    bestMonthLabel: "â€”",
    bestMonthDetail: "No revenue recorded yet",
    topOfferTitle: activeBlocks[0]?.title ?? "None yet",
    topOfferDetail: activeBlocks[0]
      ? `${activeBlocks[0].kind} Â· 0 conversions`
      : "Add a product or booking block",
    weeklyRevenue: zeroMomentum("Revenue", true),
    weeklyConversions: zeroMomentum("Orders & Leads"),
    monthlyRevenue: zeroMomentum("Revenue", true),
    monthlyConversions: zeroMomentum("Orders & Leads"),
    trend: { daily: [], weekly: [], monthly: [] },
    topOffers: activeBlocks.slice(0, 5).map((b) => ({
      id: b.id,
      title: b.title,
      kindLabel: b.kind,
      clicks: 0,
      conversions: 0,
      revenue: 0,
    })),
    revenueByType: { lifetime: [], "30d": [], "7d": [] },
  };
}

export function getSampleGrowthData(
  activeBlocks: ActiveBlockSummary[] = [],
): GrowthAnalyticsData {
  const sampleStats = [
    { clicks: 412, conversions: 48, revenue: 47952 },
    { clicks: 684, conversions: 72, revenue: 35928 },
    { clicks: 1205, conversions: 540, revenue: 0 },
    { clicks: 289, conversions: 24, revenue: 47976 },
    { clicks: 164, conversions: 20, revenue: 16644 },
  ];

  const liveTopOffers =
    activeBlocks.length > 0
      ? activeBlocks.slice(0, 5).map((b, idx) => {
          const stat = sampleStats[idx % sampleStats.length];
          return {
            id: b.id,
            title: b.title,
            kindLabel: b.kind,
            clicks: stat.clicks,
            conversions: stat.conversions,
            revenue: stat.revenue,
          };
        })
      : [
          {
            id: "1",
            title: "1:1 Portfolio & Career Review",
            kindLabel: "Coaching",
            clicks: 412,
            conversions: 48,
            revenue: 47952,
          },
          {
            id: "2",
            title: "Creator Notion OS Template",
            kindLabel: "Digital product",
            clicks: 684,
            conversions: 72,
            revenue: 35928,
          },
          {
            id: "3",
            title: "Short-Form Hooks Playbook (PDF)",
            kindLabel: "Gated PDF",
            clicks: 1205,
            conversions: 540,
            revenue: 0,
          },
          {
            id: "4",
            title: "Full-Stack Reels Workshop",
            kindLabel: "Course",
            clicks: 289,
            conversions: 24,
            revenue: 47976,
          },
          {
            id: "5",
            title: "Creator Starter Bundle",
            kindLabel: "Bundle",
            clicks: 164,
            conversions: 20,
            revenue: 16644,
          },
        ];

  return {
    directRevenue: 148500,
    ordersAndBookings: 164,
    leadsCaptured: 835,
    bestMonthLabel: "Nov 2026",
    bestMonthDetail: "â‚¹54,200 across 58 orders",
    topOfferTitle: liveTopOffers[0]?.title ?? "1:1 Portfolio & Career Review",
    topOfferDetail: liveTopOffers[0]
      ? `${liveTopOffers[0].kindLabel} Â· ${liveTopOffers[0].conversions} conversions`
      : "Coaching Â· 48 bookings",
    weeklyRevenue: {
      label: "Revenue",
      currentTotal: 18400,
      previousTotal: 14200,
      currentPerDay: 2629,
      previousPerDay: 2029,
      deltaPercent: 29.6,
      isCurrency: true,
    },
    weeklyConversions: {
      label: "Orders & Leads",
      currentTotal: 142,
      previousTotal: 118,
      currentPerDay: 20.3,
      previousPerDay: 16.9,
      deltaPercent: 20.3,
    },
    monthlyRevenue: {
      label: "Revenue",
      currentTotal: 54200,
      previousTotal: 41800,
      currentPerDay: 1807,
      previousPerDay: 1393,
      deltaPercent: 29.7,
      isCurrency: true,
    },
    monthlyConversions: {
      label: "Orders & Leads",
      currentTotal: 512,
      previousTotal: 404,
      currentPerDay: 17.1,
      previousPerDay: 13.5,
      deltaPercent: 26.7,
    },
    trend: {
      daily: [
        { label: "Mon", primary: 2100, secondary: 18 },
        { label: "Tue", primary: 3400, secondary: 24 },
        { label: "Wed", primary: 1900, secondary: 15 },
        { label: "Thu", primary: 4200, secondary: 31 },
        { label: "Fri", primary: 2800, secondary: 22 },
        { label: "Sat", primary: 2400, secondary: 19 },
        { label: "Sun", primary: 1600, secondary: 13 },
      ],
      weekly: [
        { label: "W1", primary: 9400, secondary: 84 },
        { label: "W2", primary: 12100, secondary: 102 },
        { label: "W3", primary: 14200, secondary: 118 },
        { label: "W4", primary: 18400, secondary: 142 },
      ],
      monthly: [
        { label: "Jul", primary: 18200, secondary: 190 },
        { label: "Aug", primary: 24600, secondary: 245 },
        { label: "Sep", primary: 31400, secondary: 312 },
        { label: "Oct", primary: 41800, secondary: 404 },
        { label: "Nov", primary: 54200, secondary: 512 },
      ],
    },
    topOffers: liveTopOffers,
    revenueByType: {
      lifetime: [
        { type: "Courses", revenue: 47976, orders: 24, sharePercent: 32 },
        { type: "1:1 Coaching", revenue: 47952, orders: 48, sharePercent: 32 },
        {
          type: "Digital Products",
          revenue: 35928,
          orders: 72,
          sharePercent: 24,
        },
        { type: "Bundles", revenue: 16644, orders: 20, sharePercent: 12 },
      ],
      "30d": [
        { type: "1:1 Coaching", revenue: 21978, orders: 22, sharePercent: 41 },
        {
          type: "Digital Products",
          revenue: 15968,
          orders: 32,
          sharePercent: 29,
        },
        { type: "Courses", revenue: 11994, orders: 6, sharePercent: 22 },
        { type: "Bundles", revenue: 4260, orders: 5, sharePercent: 8 },
      ],
      "7d": [
        { type: "1:1 Coaching", revenue: 7992, orders: 8, sharePercent: 43 },
        {
          type: "Digital Products",
          revenue: 5988,
          orders: 12,
          sharePercent: 33,
        },
        { type: "Courses", revenue: 3998, orders: 2, sharePercent: 22 },
        { type: "Bundles", revenue: 422, orders: 1, sharePercent: 2 },
      ],
    },
  };
}

export function getEmptyProfileData(): ProfileAnalyticsData {
  return {
    views: 0,
    clicks: 0,
    ctr: 0,
    leadsAndSales: 0,
    earnings: 0,
    timeline: [],
    sources: [],
    funnel: [],
    countries: [],
    cities: [],
    devices: [],
    browsers: [],
  };
}

export function getSampleProfileData(
  range: ProfileTimeRange,
): ProfileAnalyticsData {
  const multiplier =
    range === "today"
      ? 0.08
      : range === "yesterday"
        ? 0.1
        : range === "7d"
          ? 0.32
          : range === "90d"
            ? 2.4
            : 1;
  const scale = (n: number) => Math.max(1, Math.round(n * multiplier));
  const views = scale(10058);
  const clicks = scale(2504);
  const leadsAndSales = scale(835);
  const formOpens = scale(1240);

  return {
    views,
    clicks,
    ctr: Number(((clicks / Math.max(1, views)) * 100).toFixed(1)),
    leadsAndSales,
    earnings: scale(54200),
    timeline: [
      { label: "01", primary: scale(1120), secondary: scale(280) },
      { label: "05", primary: scale(1480), secondary: scale(370) },
      { label: "10", primary: scale(1320), secondary: scale(325) },
      { label: "15", primary: scale(1890), secondary: scale(475) },
      { label: "20", primary: scale(1640), secondary: scale(410) },
      { label: "25", primary: scale(2140), secondary: scale(535) },
      { label: "30", primary: scale(2468), secondary: scale(612) },
    ],
    sources: [
      {
        tag: "ig-reel",
        platform: "instagram",
        label: "Instagram Reels",
        views: scale(4812),
        clicks: scale(1203),
        leads: scale(412),
        revenue: scale(24200),
      },
      {
        tag: "yt-video",
        platform: "youtube",
        label: "YouTube Descriptions",
        views: scale(2964),
        clicks: scale(688),
        leads: scale(238),
        revenue: scale(18400),
      },
      {
        tag: "wa-dm",
        platform: "whatsapp",
        label: "WhatsApp Broadcast",
        views: scale(1377),
        clicks: scale(402),
        leads: scale(121),
        revenue: scale(8600),
      },
      {
        tag: "x-post",
        platform: "x",
        label: "X Threads",
        views: scale(905),
        clicks: scale(211),
        leads: scale(64),
        revenue: scale(3000),
      },
    ],
    funnel: [
      { label: "Profile Views", count: views, rateFromStart: 100 },
      {
        label: "Block / Offer Clicks",
        count: clicks,
        rateFromStart: Number(((clicks / views) * 100).toFixed(1)),
        dropoffPercent: Number((100 - (clicks / views) * 100).toFixed(1)),
      },
      {
        label: "Gated Form / Checkout Open",
        count: formOpens,
        rateFromStart: Number(((formOpens / views) * 100).toFixed(1)),
        dropoffPercent: Number((100 - (formOpens / clicks) * 100).toFixed(1)),
      },
      {
        label: "Leads & Paid Orders",
        count: leadsAndSales,
        rateFromStart: Number(((leadsAndSales / views) * 100).toFixed(1)),
        dropoffPercent: Number(
          (100 - (leadsAndSales / formOpens) * 100).toFixed(1),
        ),
      },
    ],
    countries: [
      { name: "India", code: "IN", views: scale(6840), sharePercent: 68 },
      {
        name: "United States",
        code: "US",
        views: scale(1408),
        sharePercent: 14,
      },
      {
        name: "United Kingdom",
        code: "GB",
        views: scale(704),
        sharePercent: 7,
      },
      {
        name: "United Arab Emirates",
        code: "AE",
        views: scale(603),
        sharePercent: 6,
      },
      { name: "Singapore", code: "SG", views: scale(503), sharePercent: 5 },
    ],
    cities: [
      { name: "Bengaluru", code: "IN", views: scale(2110), sharePercent: 21 },
      { name: "Mumbai", code: "IN", views: scale(1810), sharePercent: 18 },
      { name: "Delhi NCR", code: "IN", views: scale(1408), sharePercent: 14 },
      { name: "Hyderabad", code: "IN", views: scale(804), sharePercent: 8 },
      { name: "London", code: "GB", views: scale(502), sharePercent: 5 },
    ],
    devices: [
      { label: "Mobile", count: scale(8449), sharePercent: 84 },
      { label: "Desktop", count: scale(1308), sharePercent: 13 },
      { label: "Tablet", count: scale(301), sharePercent: 3 },
    ],
    browsers: [
      { label: "Instagram In-App", count: scale(4325), sharePercent: 43 },
      { label: "Chrome Mobile", count: scale(2615), sharePercent: 26 },
      { label: "Safari iOS", count: scale(1911), sharePercent: 19 },
      { label: "Desktop Chrome / Edge", count: scale(1207), sharePercent: 12 },
    ],
  };
}
