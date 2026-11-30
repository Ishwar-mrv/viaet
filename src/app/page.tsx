import React from "react";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import SyllabusSection from "@/components/SyllabusSection";
import DatesAndFeeSection from "@/components/DatesAndFeeSection";
import AwardsSection from "@/components/AwardsSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <SyllabusSection />
      <DatesAndFeeSection />
      <AwardsSection />
    </div>
  );
}
