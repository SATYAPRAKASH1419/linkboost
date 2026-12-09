import { UpiSection } from "@/components/dashboard/settings/payments/UpiSection";
import { GatewayLinksSection } from "@/components/dashboard/settings/payments/GatewayLinksSection";
import { GstSection } from "@/components/dashboard/settings/payments/GstSection";

export default function PaymentsSettingsPage() {
  return (
    <div className="space-y-5">
      <UpiSection />
      <GatewayLinksSection />
      <GstSection />
    </div>
  );
}
