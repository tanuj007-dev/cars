import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Network, LayoutDashboard } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/** CarCred palette — glass layers use rgba + backdrop-blur */
const theme = {
  white: "#ffffff",
  ink: "#2a2a2b",
  teal1: "#26b29a",
  teal2: "#1a9080",
};

/** Solid → translucent for glass top band */
function glassTopTint(hex, alpha = 0.52) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

const PILLARS = [
  {
    label: "PILLAR 01",
    title: "Structured Deal Origination",
    body: "Every file enters the system clean — no missing documents, no incomplete KYC.",
    topBg: theme.teal1,
    Icon: Shield,
  },
  {
    label: "PILLAR 02",
    title: "Organised Lender Aggregation",
    body: "26+ lenders on one platform. Intelligent routing matches the right case to the right lender.",
    topBg: theme.teal2,
    Icon: Network,
  },
  {
    label: "PILLAR 03",
    title: "End-to-End Visibility",
    body: "Dealer sees every case in real time. No chasing. No guessing.",
    topBg: theme.teal1,
    Icon: LayoutDashboard,
  },
];

function PillarCard({ label, title, body, topBg, Icon }) {
  return (
    <div data-pillar-card className="flex h-full">
      <article
        className="relative isolate grid h-full min-h-[21.5rem] w-full grid-cols-1 grid-rows-2 overflow-hidden rounded-2xl border border-white/50 shadow-[0_16px_40px_-16px_rgba(17,17,17,0.16),inset_0_1px_0_0_rgba(255,255,255,0.65)] ring-1 ring-white/30 sm:min-h-[22.5rem] sm:rounded-3xl"
        style={{ gridTemplateRows: "1fr 1fr" }}
        aria-label={`${label}: ${title}`}
      >
        {/* Top half — tinted glass */}
        <div
          className="relative flex items-center justify-center border-b border-white/35 px-5 pb-8 pt-6 backdrop-blur-xl sm:px-6 sm:pb-9 sm:pt-7"
          style={{ backgroundColor: glassTopTint(topBg, 0.5) }}
        >
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.28em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)] sm:text-[11px] sm:tracking-[0.32em]">
            {label}
          </p>
          <span className="sr-only">{title}</span>
        </div>

        {/* Bottom half — frosted light glass */}
        <div className="relative flex items-center justify-center bg-white/45 px-5 pb-6 pt-9 backdrop-blur-xl sm:px-6 sm:pb-7 sm:pt-10">
          <p
            className="max-w-[14rem] text-center text-[11px] leading-snug sm:max-w-[15rem] sm:text-[16px] sm:leading-relaxed"
            style={{ color: `${theme.ink}e6` }}
          >
            {body}
          </p>
        </div>

        {/* Icon disc — glass, larger icon */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <div className="flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-full border border-white/70 bg-white/85 shadow-[0_14px_36px_-10px_rgba(17,17,17,0.28)] backdrop-blur-md ring-[5px] ring-white/55 sm:h-[5.75rem] sm:w-[5.75rem]">
            <Icon className="h-10 w-10 sm:h-11 sm:w-11" strokeWidth={1.45} style={{ color: theme.ink }} />
          </div>
        </div>
      </article>
    </div>
  );
}

export default function HowCarCredThreePillars() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const cards = root.querySelectorAll("[data-pillar-card]");
    const header = root.querySelector(".pillar-header");

    if (header) gsap.set(header, { opacity: 0, y: 18 });
    if (cards.length) gsap.set(cards, { opacity: 0, y: 32 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      if (header) {
        tl.to(header, { y: 0, opacity: 1, duration: 0.48 }, 0);
      }
      if (cards.length) {
        tl.to(
          cards,
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.12,
          },
          0.06
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-16 md:py-20"
      style={{
        background: `linear-gradient(165deg, #f8fafc 0%, #e8f4f1 40%, #f0f9f7 100%)`,
      }}
      aria-labelledby="how-carcred-three-pillars-title"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden
      >
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#26b29a]/25 blur-3xl" />
        <div className="absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-[#26b29a]/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-[#aad8cc]/50 blur-3xl" />
      </div>

      <div className="relative z-[1] mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="pillar-header mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-14">
          <h2
            id="how-carcred-three-pillars-title"
            className="text-xl font-bold uppercase tracking-[0.22em] sm:text-2xl md:text-[1.65rem] md:tracking-[0.26em]"
            style={{ color: theme.ink }}
          >
            Three Pillars
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:mt-5 sm:text-base"
            style={{ color: `${theme.ink}b3` }}
          >
            The foundation of how CarCred moves every deal from structured origination to payout—with
            clarity for dealers and lenders.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-3 md:gap-5 lg:gap-8">
          {PILLARS.map((pillar) => (
            <PillarCard key={pillar.label} {...pillar} />
          ))}
        </div>
      </div>
    </section>
  );
}
