import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { TradeInView } from "@/components/trade-in/TradeInView";

export async function generateMetadata({ params }: PageProps<"/[lang]/trade-in">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "tradeIn", "/trade-in");
}

export default function TradeInPage() {
  return <TradeInView />;
}
