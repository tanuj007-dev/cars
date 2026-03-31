import React from "react";
import Navbar from "../assets/component/navbar";
import HowCarCredWorksHero from "../assets/component/how-carcred-works-hero";
import HowCarCredTheFlow from "../assets/component/how-carcred-the-flow";
import HowCarCredThreePillars from "../assets/component/how-carcred-three-pillars";
import ClosingCTA from "../assets/component/seconedpagecta";

export default function HowCarCredWorksPage() {
  return (
    <>
      <Navbar />
      <HowCarCredWorksHero />
      <HowCarCredTheFlow />
      <HowCarCredThreePillars />
      <ClosingCTA />
    </>
  );
}
