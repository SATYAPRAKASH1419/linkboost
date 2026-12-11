import type { Metadata } from "next";
import { STRINGS } from "@/constants/strings";
import { ContactView } from "@/features/landing/components/ContactView";

export const metadata: Metadata = {
  title: STRINGS.contactTitle,
  description: STRINGS.contactDescription,
};

export default function ContactPage() {
  return <ContactView />;
}
