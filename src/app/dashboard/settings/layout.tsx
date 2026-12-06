import { SettingsNavHeader } from '@/components/dashboard/settings/shared/SettingsNavHeader';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6 max-w-4xl">
      <SettingsNavHeader />
      {children}
    </div>
  );
}
