import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

import { Hero } from "@/components/sections/Hero";
import { PainPoints } from "@/components/sections/PainPoints";
import { SolutionBlocks } from "@/components/sections/SolutionBlocks";
import { VideoSection } from "@/components/sections/VideoSection";
import { Comparison } from "@/components/sections/Comparison";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { WhoIsItFor } from "@/components/sections/WhoIsItFor";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Installment } from "@/components/sections/Installment";
import { Promotions } from "@/components/sections/Promotions";
import { FAQ } from "@/components/sections/FAQ";
import { CTAForm } from "@/components/sections/CTAForm";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <SolutionBlocks />
        <VideoSection />
        <Comparison />
        <SavingsCalculator />
        <WhoIsItFor />
        <Gallery />
        <Testimonials />
        <Pricing />
        <Installment />
        <Promotions />
        <FAQ />
        <CTAForm />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
