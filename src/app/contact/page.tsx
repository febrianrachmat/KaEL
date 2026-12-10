import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to KaEL Motors directly on WhatsApp, by phone or on Instagram.",
};

export default function ContactPage() {
  return <ContactView />;
}
