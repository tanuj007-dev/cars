import React from "react";
import Navbar from "../assets/component/navbar";
import WhoWeAreHero from "../assets/component/who-we-are-hero";
import WhoWeAreStory from "../assets/component/who-we-are-story";
import WhoWeAreMissionInfographic from "../assets/component/who-we-are-mission-infographic";
 
import WhoWeAreTeam from "../assets/component/who-we-are-team";
 

const WhoWeArePage = () => {
  return (
    <>
      <Navbar />
      <main>
        <WhoWeAreHero />
        <WhoWeAreStory />
        
        <WhoWeAreTeam />
       
        <WhoWeAreMissionInfographic />
         
      </main>
    </>
  );
};

export default WhoWeArePage;
