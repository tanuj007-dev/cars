import React from "react";
import Navbar from "../assets/component/navbar";
import DealerHero from "../assets/component/dealer-hero";
import DealerFlowSection from "../assets/component/dealer-flow-section";
import DealerFinanceComparisonSection from "../assets/component/dealer-finance-comparison";
 
import ClosingCTA from "../assets/component/seconedpagecta";
import ImpactSection from "../assets/component/impact-section";


const DealerProfitabilityPage = () => {
  return (
    <>
        <Navbar />  
        <DealerHero />
        <DealerFlowSection />
 
        <DealerFinanceComparisonSection />
        <ImpactSection />
        <ClosingCTA />
        



    </>
  );
};

export default DealerProfitabilityPage;