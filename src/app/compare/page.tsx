import type { Metadata } from "next";
import { CompareView } from "@/components/compare/CompareView";

export const metadata: Metadata = {
  title: "Compare cars",
  description: "Compare two or three KaEL Motors cars side by side.",
  // The page shows each visitor's own selection, so there is nothing to index.
  robots: { index: false, follow: true },
};

export default function ComparePage() {
  return <CompareView />;
}
