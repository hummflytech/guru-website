import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import VisionSection from "@/components/sections/VisionSection";
import EcosystemSection from "@/components/sections/EcosystemSection";
import ResearchSection from "@/components/sections/ResearchSection";
import ProductsSection from "@/components/sections/ProductsSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import TeamSection from "@/components/sections/TeamSection";
import FinancialsSection from "@/components/sections/FinancialsSection";
import WaitlistSection from "@/components/sections/WaitlistSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <HeroSection />
        <VisionSection />
        <EcosystemSection />
        <ResearchSection />
        <ProductsSection />
        <RoadmapSection />
        <TeamSection />
        <FinancialsSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
