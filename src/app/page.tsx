import { CapabilitiesOverview } from "@/components/sections/home/CapabilitiesOverview";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { FeaturedVentures } from "@/components/sections/home/FeaturedVentures";
import { Hero } from "@/components/sections/home/Hero";
import { InsightsPreview } from "@/components/sections/home/InsightsPreview";
import { Intro } from "@/components/sections/home/Intro";
import { MethodPreview } from "@/components/sections/home/MethodPreview";
import { WhyFwxplus } from "@/components/sections/home/WhyFwxplus";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <CapabilitiesOverview />
      <MethodPreview />
      <FeaturedVentures />
      <WhyFwxplus />
      <InsightsPreview />
      <ContactCta />
    </>
  );
}
