import type { Metadata } from "next";
import { CreditsView } from "@/components/pages/CreditsView";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Sources and licences of the photos used on the KaEL Motors website.",
};

export default function CreditsPage() {
  return <CreditsView />;
}
