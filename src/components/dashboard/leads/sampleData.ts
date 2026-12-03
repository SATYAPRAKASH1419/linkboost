import type {
  CaptureBlockKind,
  CaptureBlockMetric,
  LeadRecord,
} from './types';

const CAPTURE_KINDS = new Set<string>([
  'pdf_display',
  'email_signup',
  'contact_form',
  'event',
]);

const KIND_LABELS: Record<CaptureBlockKind, string> = {
  pdf_display: 'Gated PDF',
  email_signup: 'Email Signup',
  contact_form: 'Contact Form',
  event: 'Event / RSVP',
  digital_product: 'Digital Product',
  coaching: '1:1 Coaching',
};

export function formatCaptureKindLabel(kind: string): string {
  return KIND_LABELS[kind as CaptureBlockKind] ?? kind.replace(/_/g, ' ');
}

export function isCaptureBlockKind(
  kind: string | undefined,
): kind is CaptureBlockKind {
  return Boolean(kind && CAPTURE_KINDS.has(kind));
}

export function getSampleLeads(): LeadRecord[] {
  return [
    {
      id: 'l-1',
      name: 'Aarav Mehta',
      email: 'aarav.mehta@gmail.com',
      phone: '+91 98201 44120',
      consented: true,
      capturedAt: 'Nov 30, 2026',
      blockTitle: 'Creator Notion OS Template',
      blockKind: 'digital_product',
      sourceTag: 'ig-reel',
      city: 'Bengaluru',
      country: 'IN',
    },
    {
      id: 'l-2',
      name: 'Priya Nair',
      email: 'priya.nair@outlook.com',
      consented: true,
      capturedAt: 'Nov 29, 2026',
      blockTitle: 'Short-Form Hooks Playbook (PDF)',
      blockKind: 'pdf_display',
      sourceTag: 'yt-video',
      city: 'Mumbai',
      country: 'IN',
    },
    {
      id: 'l-3',
      name: 'Rohan Kapoor',
      email: 'rohan@studioflow.in',
      phone: '+91 98112 77091',
      consented: true,
      capturedAt: 'Nov 28, 2026',
      blockTitle: 'Brand Collab Inquiry',
      blockKind: 'contact_form',
      sourceTag: 'wa-dm',
      city: 'Delhi NCR',
      country: 'IN',
    },
    {
      id: 'l-4',
      name: 'Maya Lin',
      email: 'maya.lin@hey.com',
      consented: true,
      capturedAt: 'Nov 27, 2026',
      blockTitle: 'Weekly Creator Dispatch',
      blockKind: 'email_signup',
      sourceTag: 'x-post',
      city: 'Singapore',
      country: 'SG',
    },
    {
      id: 'l-5',
      name: 'Kabir Sharma',
      email: 'kabir.s@gmail.com',
      phone: '+971 50 482 1190',
      consented: false,
      capturedAt: 'Nov 25, 2026',
      blockTitle: '1:1 Portfolio & Career Review',
      blockKind: 'coaching',
      sourceTag: 'ig-reel',
      city: 'Dubai',
      country: 'AE',
    },
  ];
}

export function getSampleCaptureBlocks(
  configuredBlocks: CaptureBlockMetric[],
): CaptureBlockMetric[] {
  if (configuredBlocks.length > 0) {
    return configuredBlocks.map((block, idx) => ({
      ...block,
      leadsCount: [142, 68, 29, 14][idx % 4],
      conversionRate: [34.2, 22.8, 18.5, 14.0][idx % 4],
      lastCapturedAt: idx === 0 ? '2 hours ago' : 'Yesterday',
      topSourceTag: ['ig-reel', 'yt-video', 'wa-dm', 'x-post'][idx % 4],
    }));
  }

  return [
    {
      id: 'cb-1',
      title: 'Short-Form Hooks Playbook (PDF)',
      kind: 'pdf_display',
      kindLabel: 'Gated PDF',
      leadsCount: 142,
      conversionRate: 34.2,
      lastCapturedAt: '2 hours ago',
      topSourceTag: 'ig-reel',
    },
    {
      id: 'cb-2',
      title: 'Weekly Creator Dispatch',
      kind: 'email_signup',
      kindLabel: 'Email Signup',
      leadsCount: 68,
      conversionRate: 22.8,
      lastCapturedAt: 'Yesterday',
      topSourceTag: 'yt-video',
    },
    {
      id: 'cb-3',
      title: 'Brand Collab & Speaking Inquiry',
      kind: 'contact_form',
      kindLabel: 'Contact Form',
      leadsCount: 29,
      conversionRate: 18.5,
      lastCapturedAt: '2 days ago',
      topSourceTag: 'wa-dm',
    },
  ];
}
