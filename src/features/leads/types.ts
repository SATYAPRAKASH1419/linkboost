import type {
  LeadReviewStatus,
  ResponseBlockCategory,
  ResponseBlockKind,
} from "@/features/leads/constants";

export type AudienceTab = "directory" | "channels" | "automations";
export type CaptureBlockKind = ResponseBlockKind;

export interface LeadResponseField {
  label: string;
  value: string;
}

export interface LeadResponsePayload {
  summary: string;
  fields: LeadResponseField[];
}

export interface LeadRecord {
  id: string;
  blockId?: string;
  name?: string;
  email: string;
  phone?: string;
  consented: boolean;
  status: LeadReviewStatus;
  capturedAt: string;
  blockTitle: string;
  blockKind: CaptureBlockKind;
  sourceTag: string;
  city: string;
  country: string;
  response?: LeadResponsePayload;
}

export interface CaptureBlockMetric {
  id: string;
  title: string;
  kind: CaptureBlockKind;
  kindLabel: string;
  category: ResponseBlockCategory;
  leadsCount: number;
  conversionRate: number;
  lastCapturedAt: string | null;
  topSourceTag: string | null;
}
