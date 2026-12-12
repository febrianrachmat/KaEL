import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { ContactView } from "@/components/pages/ContactView";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "contact", "/contact");
}

export default function ContactPage() {
  return <ContactView />;
}
