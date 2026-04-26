import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Legacy from "@/components/legacy";
import Platform from "@/components/platform";
import Products from "@/components/products";
import Capabilities from "@/components/capabilities";
import Stats from "@/components/stats";
import Regions from "@/components/regions";
import Team from "@/components/team";
import CTA from "@/components/cta";
import Footer from "@/components/footer";
import RevealOnScroll from "@/components/reveal-on-scroll";

export default function Page() {
  return (
    <>
      <RevealOnScroll />
      <div id="mission">
        <Hero />
        <Marquee />
        <Legacy />
      </div>
      <Platform />
      <Products />
      <Capabilities />
      <Stats />
      <Regions />
      <Team />
      <CTA />
      <Footer />
    </>
  );
}
