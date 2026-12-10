import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HeroSection } from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <>
      <CinematicIntro />
      <HeroSection />
      <section id="film" className="min-h-dvh" />
    </>
  );
}
