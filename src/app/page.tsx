import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HeroSection } from "@/components/hero/HeroSection";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { CategorySection } from "@/components/sections/CategorySection";
import { BrandStory } from "@/components/sections/BrandStory";
import { TradeInBand } from "@/components/trade-in/TradeInBand";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <CinematicIntro />
      <HeroSection />
      <VideoShowcase />
      <FeaturedCollection />
      <CategorySection />
      <BrandStory />
      <TradeInBand />
      <ContactCTA />
    </>
  );
}
