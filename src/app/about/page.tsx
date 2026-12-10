import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "KaEL Motors is a multi-segment showroom for people who love cars, from reliable daily drivers to classics.",
};

export default function AboutPage() {
  return <AboutView />;
}
