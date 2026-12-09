import { PixelsSection } from "@/components/dashboard/settings/tracking/PixelsSection";
import { SourceAttributionSection } from "@/components/dashboard/settings/tracking/SourceAttributionSection";

export default function IntegrationsSettingsPage() {
  return (
    <div className="space-y-5">
      <PixelsSection />
      <SourceAttributionSection />
    </div>
  );
}
