import React from "react";

import axisLogo from "../AXISBank_Logo.svg.png";
import bajajLogo from "../Bajaj-Logo.png";
import canaraLogo from "../canara.png";
import hdfcLogo from "../hdfc.png";
import iciciLogo from "../icici.png";
import idfcLogo from "../idfc.png";
import indusindLogo from "../indusind.png";
import kotakLogo from "../Kotak_Mahindra_Group_logo.svg.png";
import muthootLogo from "../Muthoot_Finance_Logo.svg";
import sbiLogo from "../sbi.png";
import tataCapitalLogo from "../tata capital.png";
import yesBankLogo from "../YESBANKLOGO.png";

const partners = [
  { name: "Axis Bank", logo: axisLogo },
  { name: "Bajaj", logo: bajajLogo },
  { name: "Canara Bank", logo: canaraLogo },
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "IDFC FIRST Bank", logo: idfcLogo },
  { name: "IndusInd Bank", logo: indusindLogo },
  { name: "Kotak Mahindra Bank", logo: kotakLogo },
  { name: "Muthoot Finance", logo: muthootLogo },
  { name: "State Bank of India", logo: sbiLogo },
  { name: "Tata Capital", logo: tataCapitalLogo },
  { name: "Yes Bank", logo: yesBankLogo },
];

const TrustSectionWithAnimatedBackground = () => {
  return (
    <section
      id="finance-partner"
      className="relative bg-[#111111] py-24 px-6 overflow-hidden border-y border-[#2a2a2b] z-0 scroll-mt-24"
    >

      <div
        className="absolute inset-0 z-[-10] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)"/%3E%3C/svg%3E')`,
        }}
      />

      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[50vw] h-[50vh] rounded-full bg-[#1a9080] blur-[150px] opacity-[0.07] animate-glow-slow z-[-5]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[40vw] h-[40vh] rounded-full bg-[#32ae7a] blur-[120px] opacity-[0.05] animate-glow-slower z-[-5]" />

      <div className="max-w-6xl mx-auto text-center mb-14 relative z-10">
        <h2
          data-h2-size="small"
          className="font-heading mb-4 text-[10px] font-bold uppercase tracking-widest text-[#aad8cc] sm:text-2xl"
        >
          Trusted by leading lenders & dealerships
        </h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          Real partnerships across auto retail and banking—backed by the teams and infrastructure
          you rely on every day.
        </p>
      </div>

      <div className="relative flex overflow-x-hidden z-10">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#111111] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#111111] to-transparent z-10" />

        <div className="flex animate-marquee whitespace-nowrap gap-10 items-center">
          {[...partners, ...partners, ...partners].map(({ name, logo }, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-center min-w-[220px] min-h-[100px] px-6 py-4
                         bg-[#26b29a]/10 border border-[#26b29a] rounded-xl
                         transition-all duration-300 cursor-default group"
            >
              <div className="bg-white rounded-lg px-5 py-3 w-full min-h-[72px] flex items-center justify-center shadow-sm">
                <img
                  src={logo}
                  alt={`${name} logo`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-12 w-auto max-w-[160px] object-contain group-hover:scale-105 transition-transform"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes glowPulse {
          0%,
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.07;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0.1;
          }
        }
        @keyframes glowPulseSlow {
          0%,
          100% {
            transform: translate(0, -50%) scale(1);
            opacity: 0.05;
          }
          50% {
            transform: translate(5%, -50%) scale(1.05);
            opacity: 0.08;
          }
        }

        .animate-glow-slow {
          animation: glowPulse 20s ease-in-out infinite;
        }
        .animate-glow-slower {
          animation: glowPulseSlow 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default TrustSectionWithAnimatedBackground;
