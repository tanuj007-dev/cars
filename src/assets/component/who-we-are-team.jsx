import React from "react";

import teamBanner from "../00d9c4667962f0fe52bf32f445e6beec.png";
import teamPoster from "../team.png";

export default function WhoWeAreTeam() {
  return (
    <section
      className="relative w-full bg-[#060b10]"
      aria-label="CarCred team — Special 26, 26 owners, one mission"
    >
      <div className="flex w-full justify-center">
        <img
          src={teamPoster}
          alt=""
          className="block h-auto w-full max-w-full object-contain object-center px-2 sm:px-4 lg:hidden"
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
        <img
          src={teamBanner}
          alt=""
          className="hidden h-auto w-full max-w-full object-contain object-center lg:block"
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
      </div>
    </section>
  );
}
