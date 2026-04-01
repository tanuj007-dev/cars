import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";

import ScrollToTop from "./assets/component/scroll-to-top";
import Navbar from "./assets/component/navbar";
import Hero from "./assets/component/landing-herosection";
import ProblemSection from "./assets/component/problemsection";
import WinsSection from "./assets/component/winsection";
import ProfitSection from "./assets/component/profit-section";
import ResultsSection from "./assets/component/resultsection";
import TrustSection from "./assets/component/trust-section";
import WhySection from "./assets/component/whycarcred";
import LinkedInPostsSection from "./assets/component/linkedin-posts-section";
import Testimonials from "./assets/component/testimonial";
// import FAQ from "./assets/component/faq";
 

import Footer from "./assets/component/footer";

// NEW PAGE IMPORT
import DealerProfitabilityPage from "./pages/dealerprofitability";
import WhoWeArePage from "./pages/whoweare";
import FinancePartnerPage from "./pages/financepartner";
import HowCarCredWorksPage from "./pages/howcarcredworks";
import TermsConditionsPage from "./pages/terms-conditions";
import PrivacyPolicyPage from "./pages/privacy-policy";
import GrievanceRedressalPage from "./pages/grievance-redressal";
import Contact from "./pages/contact";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <ProblemSection /> */}
      <WinsSection />
      {/* <ProfitSection /> */}
      <ResultsSection />
      <TrustSection />
      <WhySection />
      <LinkedInPostsSection />
      <Testimonials />
      {/* <FAQ /> */}

      
    </>
  );
}

/** Renders matched page + shared footer on every route */
function LayoutWithFooter() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<LayoutWithFooter />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dealer-profitability" element={<DealerProfitabilityPage />} />
          <Route path="/who-we-are" element={<WhoWeArePage />} />
          <Route path="/finance-partner" element={<FinancePartnerPage />} />
          <Route path="/how-carcred-works" element={<HowCarCredWorksPage />} />
          <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/grievance-redressal" element={<GrievanceRedressalPage />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;