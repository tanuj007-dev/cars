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

/** CarCred brand — gradient, deep teal (hover/emphasis), teal tint (light BG), white (surface) */
const BRAND = {
  gradientStart: "#26b29a",
  gradientEnd: "#32ae7a",
  deepTeal: "#1a9080",
  tealTint: "#aad8cc",
  white: "#ffffff",
  body: "#4a4a4a",
};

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
      className="trust-section-theme relative z-0 overflow-hidden border-y border-[#26b29a]/15 py-20 scroll-mt-24 sm:py-24"
      style={{
        backgroundColor: BRAND.white,
        backgroundImage: `linear-gradient(165deg, ${BRAND.tealTint} 0%, ${BRAND.white} 38%, ${BRAND.white} 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35]"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)"/%3E%3C/svg%3E')`,
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute top-1/2 left-[15%] z-0 h-[min(50vh,24rem)] w-[min(50vw,28rem)] -translate-y-1/2 rounded-full blur-[120px] trust-glow-a"
        style={{ backgroundColor: `${BRAND.gradientStart}33` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/2 right-[12%] z-0 h-[min(45vh,20rem)] w-[min(45vw,24rem)] -translate-y-1/2 rounded-full blur-[100px] trust-glow-b"
        style={{ backgroundColor: `${BRAND.gradientEnd}2e` }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto mb-12 max-w-6xl px-6 text-center sm:mb-14">
        <p
          className="mb-3 text-xs font-bold uppercase tracking-[0.22em] sm:text-sm"
          style={{ color: BRAND.deepTeal }}
        >
          Lender network
        </p>
        <h2
          data-h2-size="small"
          className="font-heading text-2xl font-bold text-balance text-[#1a1a1a] sm:text-3xl md:text-4xl"
        >
          Trusted by leading lenders &amp; dealerships
        </h2>
        <p
          className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed sm:text-base"
          style={{ color: BRAND.body }}
        >
          Real partnerships across auto retail and banking — backed by the teams and infrastructure you
          rely on every day.
        </p>
      </div>

      <div className="relative z-10 flex overflow-x-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 sm:w-32"
          style={{
            backgroundImage: `linear-gradient(to right, ${BRAND.white}, transparent)`,
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 sm:w-32"
          style={{
            backgroundImage: `linear-gradient(to left, ${BRAND.white}, transparent)`,
          }}
          aria-hidden
        />

        <div className="trust-marquee-track flex animate-marquee items-center gap-8 whitespace-nowrap pr-8 sm:gap-10">
          {[...partners, ...partners, ...partners].map(({ name, logo }, i) => (
            <div
              key={`${name}-${i}`}
              className="group flex min-h-[100px] min-w-[220px] cursor-default items-center justify-center rounded-2xl border px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1a9080] hover:shadow-[0_16px_40px_-20px_rgba(26,144,128,0.35)]"
              style={{
                backgroundColor: `${BRAND.white}f2`,
                borderColor: `${BRAND.gradientStart}40`,
              }}
            >
              <div
                className="flex min-h-[72px] w-full items-center justify-center rounded-xl px-5 py-3 shadow-[0_1px_0_rgba(38,178,154,0.12)] ring-1 ring-black/6 transition-shadow duration-300 group-hover:ring-[#1a9080]/25"
                style={{ backgroundColor: BRAND.white }}
              >
                <img
                  src={logo}
                  alt={`${name} logo`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-12 w-auto max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes trust-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333333%);
          }
        }
        .trust-marquee-track {
          animation: trust-marquee 50s linear infinite;
        }
        .trust-marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes trust-glow-pulse-a {
          0%,
          100% {
            opacity: 1;
            transform: translateY(-50%) scale(1);
          }
          50% {
            opacity: 0.85;
            transform: translateY(-50%) scale(1.06);
          }
        }
        @keyframes trust-glow-pulse-b {
          0%,
          100% {
            opacity: 1;
            transform: translateY(-50%) scale(1);
          }
          50% {
            opacity: 0.88;
            transform: translateY(-50%) scale(1.05);
          }
        }
        .trust-glow-a {
          animation: trust-glow-pulse-a 22s ease-in-out infinite;
        }
        .trust-glow-b {
          animation: trust-glow-pulse-b 28s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default TrustSectionWithAnimatedBackground;
