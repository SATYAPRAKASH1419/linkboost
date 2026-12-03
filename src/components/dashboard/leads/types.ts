export type AudienceTab = 'directory' | 'channels' | 'automations';

export type CaptureBlockKind =
  | 'pdf_display'
  | 'email_signup'
  | 'contact_form'
  | 'event'
  | 'digital_product'
  | 'coaching';

export interface LeadRecord {
  id: string;
  name?: string;
  email: string;
  phone?: string;
  consented: boolean;
  capturedAt: string;
  blockTitle: string;
  blockKind: CaptureBlockKind;
  sourceTag: string;
  city: string;
  country: string;
}

export interface CaptureBlockMetric {
  id: string;
  title: string;
  kind: CaptureBlockKind;
  kindLabel: string;
  leadsCount: number;
  conversionRate: number;
  lastCapturedAt: string | null;
  topSourceTag: string | null;
}
