import { UpiSection } from "@/features/settings/components/UpiSection";
import { GatewayLinksSection } from "@/features/settings/components/GatewayLinksSection";
import { GstSection } from "@/features/settings/components/GstSection";

export default function PaymentsSettingsPage() {
  return (
    <div className="space-y-5">
      <UpiSection />
      <GatewayLinksSection />
      <GstSection />
    </div>
  );
}
