import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { CreditsView } from "@/components/pages/CreditsView";

export async function generateMetadata({ params }: PageProps<"/[lang]/credits">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "credits", "/credits");
}

export default function CreditsPage() {
  return <CreditsView />;
}
