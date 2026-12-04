export type UserPlan = 'free' | 'creator' | 'pro';
export type AccountStatus = 'active' | 'suspended';
export type UserRole = 'user' | 'admin';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';

export interface AdminUserRecord {
  id: string;
  email: string;
  username: string;
  display_name: string;
  category: string | null;
  avatar_url: string | null;
  onboarding_completed: boolean;
  plan: UserPlan;
  status: AccountStatus;
  role: UserRole;
  suspended_reason: string | null;
  suspended_at: string | null;
  social_links_count: number;
  store_items_count: number;
  created_at: string | null;
  last_sign_in_at: string | null;
}

export interface AdminOverviewStats {
  totalUsers: number;
  onboardedUsers: number;
  activePages: number;
  suspendedPages: number;
  openReports: number;
  planBreakdown: {
    free: number;
    creator: number;
    pro: number;
  };
  schemaWarnings: string[];
}

export interface AbuseReportRecord {
  id: string;
  target_profile_id: string | null;
  target_username: string;
  reporter_email: string | null;
  reason: string;
  details: string | null;
  status: ReportStatus;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
}

export interface AdminAuditLogRecord {
  id: string;
  admin_id: string;
  admin_email: string | null;
  action: string;
  target_type: string;
  target_id: string;
  target_label: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}
