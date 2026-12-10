import type { Metadata } from "next";
import { TradeInView } from "@/components/trade-in/TradeInView";

export const metadata: Metadata = {
  title: "Trade-in",
  description:
    "Trade in your current car toward your next one at KaEL Motors. Tell us about it and continue on WhatsApp.",
  alternates: { canonical: "/trade-in" },
};

export default function TradeInPage() {
  return <TradeInView />;
}
