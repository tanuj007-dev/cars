import React from "react";

import reverseDominoImage from "../the_reverse_domino.jpg (1).webp";

function StepCard({ item }) {
  return (
    <div className="group relative min-h-0">
      <div
        className="
          relative z-0 h-full rounded-2xl border border-gray-200/90 bg-white/95 p-6 shadow-sm
          backdrop-blur-sm transition-all duration-500 ease-out
          hover:-translate-y-1 hover:border-[#26B29A]/45
          hover:shadow-[0_18px_40px_rgba(38,178,154,0.18)]
        "
      >
        <span className="mb-3 block text-xs font-bold tracking-widest text-[#26B29A]">STEP {item.step}</span>

        <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>

        <p className="text-sm leading-relaxed text-gray-500 transition group-hover:text-gray-700">{item.desc}</p>
      </div>
    </div>
  );
}

const WinsSection = () => {
  const steps = [
    { step: "01", title: "Enquiry", desc: "Capture customer interest and initiate financing process." },
    { step: "02", title: "Booking", desc: "Secure booking with structured deal information." },
    { step: "03", title: "Structured File", desc: "Single clean file sent to multiple lenders instantly." },
    { step: "04", title: "Approval", desc: "Faster approvals with optimized lender matching." },
    { step: "05", title: "Payout", desc: "Quick disbursement and higher deal closure." },
  ];

  return (
    <section
      id="how-carcred-works"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#f0fdfa]/40 via-[#F9FAFB] to-white py-24 text-[#111111] md:py-28"
    >
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#26B29A]/10 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-1/4 h-64 w-64 rounded-full bg-emerald-200/20 blur-[90px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10 xl:gap-14">
          {/* LEFT — heading + subheading + cards: 2×2 + full-width fifth */}
          <div className="flex min-h-0 min-w-0 flex-col lg:col-span-7">
            <div className="mb-10">
              <h2>
                Where <span className="text-[#26B29A]">CarCred</span> Wins
              </h2>

              <p className="mt-4 text-sm uppercase tracking-widest text-gray-500">
                Full-Ticket Financing. Higher Per-Car Revenue.
              </p>
            </div>

            <div className="mb-8 flex items-center gap-3">
              <div className="h-8 w-[3px] shrink-0 rounded-full bg-[#26B29A]" />
              <h3 className="font-heading text-2xl font-semibold tracking-tight">
                More Finance = More Dealer Earnings
              </h3>
            </div>

            {/*
              Layout:
                1  2
                3  4
                5 (full row width on sm+)
            */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {steps.slice(0, 4).map((item) => (
                <StepCard key={item.step} item={item} />
              ))}

              <div className="sm:col-span-2">
                <StepCard item={steps[4]} />
              </div>
            </div>
          </div>

          {/* RIGHT — image height matches left column on lg */}
          <div className="flex h-full min-h-[min(52vh,22rem)] w-full min-w-0 flex-col self-stretch lg:col-span-5 lg:min-h-0">
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div
                className="absolute -inset-1 rounded-[1.35rem] bg-gradient-to-br from-[#26B29A]/25 via-transparent to-emerald-400/20 opacity-80 blur-sm"
                aria-hidden
              />
              <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-[0_28px_60px_-28px_rgba(15,23,42,0.25)] ring-1 ring-black/[0.04]">
                <img
                  src={reverseDominoImage}
                  alt="CarCred reverse domino effect — compounding wins across the finance workflow"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinsSection;
