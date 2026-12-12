import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { CompareView } from "@/components/compare/CompareView";

export async function generateMetadata({ params }: PageProps<"/[lang]/compare">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "compare", "/compare", {
    // Each visitor's own selection: nothing to index.
    robots: { index: false, follow: true },
  });
}

export default function ComparePage() {
  return <CompareView />;
}
