export type AnalyticsTab = 'growth' | 'profile';

export type GrowthTrendGranularity = 'daily' | 'weekly' | 'monthly';
export type GrowthPeriodFilter = 'lifetime' | '30d' | '7d';

export type ProfileTimeRange = 'today' | 'yesterday' | '7d' | '30d' | '90d';
export type ProfileGranularity = 'hour' | 'day' | 'week' | 'month';

export interface ActiveBlockSummary {
  id: string;
  title: string;
  kind: string;
  category: string;
  price?: string;
}

export interface TrendPoint {
  label: string;
  primary: number;
  secondary: number;
}

export interface MomentumMetric {
  label: string;
  currentTotal: number;
  previousTotal: number;
  currentPerDay: number;
  previousPerDay: number;
  deltaPercent: number;
  isCurrency?: boolean;
}

export interface OfferPerformanceItem {
  id: string;
  title: string;
  kindLabel: string;
  clicks: number;
  conversions: number;
  revenue: number;
}

export interface OfferTypeBreakdown {
  type: string;
  revenue: number;
  orders: number;
  sharePercent: number;
}

export interface GrowthAnalyticsData {
  directRevenue: number;
  ordersAndBookings: number;
  leadsCaptured: number;
  bestMonthLabel: string;
  bestMonthDetail: string;
  topOfferTitle: string;
  topOfferDetail: string;
  weeklyRevenue: MomentumMetric;
  weeklyConversions: MomentumMetric;
  monthlyRevenue: MomentumMetric;
  monthlyConversions: MomentumMetric;
  trend: Record<GrowthTrendGranularity, TrendPoint[]>;
  topOffers: OfferPerformanceItem[];
  revenueByType: Record<GrowthPeriodFilter, OfferTypeBreakdown[]>;
}

export interface SourceRow {
  tag: string;
  platform: 'instagram' | 'youtube' | 'whatsapp' | 'x' | 'direct';
  label: string;
  views: number;
  clicks: number;
  leads: number;
  revenue: number;
}

export interface FunnelStage {
  label: string;
  count: number;
  rateFromStart: number;
  dropoffPercent?: number;
}

export interface LocationRow {
  name: string;
  code: string;
  views: number;
  sharePercent: number;
}

export interface DeviceRow {
  label: string;
  count: number;
  sharePercent: number;
}

export interface ProfileAnalyticsData {
  views: number;
  clicks: number;
  ctr: number;
  leadsAndSales: number;
  earnings: number;
  timeline: TrendPoint[];
  sources: SourceRow[];
  funnel: FunnelStage[];
  countries: LocationRow[];
  cities: LocationRow[];
  devices: DeviceRow[];
  browsers: DeviceRow[];
}
