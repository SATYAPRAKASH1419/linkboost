export interface DashboardUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  plan: "free" | "creator" | "pro";
}
