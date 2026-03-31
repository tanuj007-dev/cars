import React from "react";
import Navbar from "../assets/component/navbar";
import WhoWeAreHero from "../assets/component/who-we-are-hero";
import WhoWeAreStory from "../assets/component/who-we-are-story";
import WhoWeAreMissionInfographic from "../assets/component/who-we-are-mission-infographic";
import WhoWeAreWhyRaipur from "../assets/component/who-we-are-why-raipur";
import WhoWeAreTeam from "../assets/component/who-we-are-team";
import WhoWeAreGetInTouchCTA from "../assets/component/who-we-are-get-in-touch-cta";

const WhoWeArePage = () => {
  return (
    <>
      <Navbar />
      <main>
        <WhoWeAreHero />
        <WhoWeAreStory />
        
        <WhoWeAreTeam />
        <WhoWeAreWhyRaipur />
        <WhoWeAreMissionInfographic />
        <WhoWeAreGetInTouchCTA />
      </main>
    </>
  );
};

export default WhoWeArePage;
