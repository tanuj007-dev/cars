import React from "react";
import Navbar from "../assets/component/navbar";
import FinancePartnerHero from "../assets/component/finance-partner-hero";
import FinancePartnerEcosystem from "../assets/component/finance-partner-ecosystem";
import FinancePartnerLendersGet from "../assets/component/finance-partner-lenders-get";
 

const FinancePartnerPage = () => {
  return (
    <>
      <Navbar />
      <main>
        <FinancePartnerHero />
        <FinancePartnerEcosystem />
        <FinancePartnerLendersGet />
         
      </main>
    </>
  );
};

export default FinancePartnerPage;
