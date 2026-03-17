import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import Specials from "@/components/Specials";
import CTA from "@/components/CTA";
import LocationHours from "@/components/LocationHours";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuHighlights />
      <Specials />
      <CTA />
      <LocationHours />
    </>
  );
}
