import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { AboutView } from "@/components/pages/AboutView";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "about", "/about");
}

export default function AboutPage() {
  return <AboutView />;
}
