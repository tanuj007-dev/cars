import React from "react";
import { ArrowRight } from "lucide-react";
import { DealerFinanceComparison } from "./dealer-finance-comparison";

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
      className="bg-[#F9FAFB] text-[#111111] py-28 px-6 md:px-16 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-16">
          <h2>
            Where <span className="text-[#26B29A]">CarCred</span> Wins
          </h2>

          <p className="mt-4 text-gray-500 text-sm tracking-widest uppercase">
            Full-Ticket Financing. Higher Per-Car Revenue.
          </p>
        </div>

        {/* SUB HEADING */}
        <div className="mb-10 flex items-center gap-3">
          <div className="h-8 w-[3px] bg-[#26B29A]" />
          <h3 className="font-heading text-2xl font-semibold tracking-tight">
            More Finance = More Dealer Earnings
          </h3>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-28">
          {steps.map((item, i) => (
            <div key={i} className="relative group">

              <div className="
                h-full p-6 rounded-2xl border border-gray-200 
                bg-white
                transition-all duration-500 ease-out 
                hover:-translate-y-2 hover:scale-[1.02]
                hover:border-[#26B29A]/50
                hover:shadow-[0_15px_35px_rgba(38,178,154,0.2)]
              ">

                <span className="text-[#26B29A] text-xs font-bold tracking-widest block mb-3">
                  STEP {item.step}
                </span>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed transition group-hover:text-gray-700">
                  {item.desc}
                </p>

              </div>

              {/* ARROW */}
              {i !== steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 opacity-40 group-hover:opacity-100 transition">
                  <ArrowRight size={18} className="text-[#26B29A]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <DealerFinanceComparison hideHeading />

      </div>
    </section>
  );
};

export default WinsSection;