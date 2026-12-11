import { PixelsSection } from "@/features/settings/components/PixelsSection";
import { SourceAttributionSection } from "@/features/settings/components/SourceAttributionSection";

export default function IntegrationsSettingsPage() {
  return (
    <div className="space-y-5">
      <PixelsSection />
      <SourceAttributionSection />
    </div>
  );
}
