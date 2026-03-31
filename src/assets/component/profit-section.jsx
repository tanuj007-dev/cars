import React from "react";

const ProcessSection = () => {
  const steps = [
    {
      id: "01",
      title: "Enquiry",
      desc: "Capture customer interest and initiate financing process.",
    },
    {
      id: "02",
      title: "Booking",
      desc: "Secure booking with structured deal information.",
    },
    {
      id: "03",
      title: "Structured File",
      desc: "Single clean file sent to multiple lenders instantly.",
    },
    {
      id: "04",
      title: "Approval",
      desc: "Faster approvals with optimized lender matching.",
    },
    {
      id: "05",
      title: "Payout",
      desc: "Quick disbursement and higher deal closure.",
    },
  ];

  return (
    <section className="bg-[#05070a] py-24 px-6 md:px-16 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <h2>
            Where <span className="text-teal-400">CarCred</span> Wins
          </h2>
          <p className="mt-4 text-gray-500 font-medium tracking-wide uppercase text-sm">
            From Enquiry to Payout — Simplified
          </p>
        </div>

        {/* Process Flow */}
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6">
          
          {/* Decorative Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-teal-500/0 via-teal-500/50 to-teal-500/0 -translate-y-1/2 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 group">
              {/* Card Container */}
              <div className="h-full bg-gradient-to-b from-[#111418] to-[#0a0c10] border border-white/5 p-8 rounded-2xl transition-all duration-500 hover:border-teal-500/40 hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(20,184,166,0.1)]">
                
                {/* Step Number with Glow */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-teal-400 font-mono text-xs font-bold tracking-widest border-b border-teal-500/30 pb-1">
                    STEP {step.id}
                  </span>
                  {/* Small Pulse Dot */}
                  <div className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,1)] group-hover:animate-pulse"></div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-teal-400 transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                  {step.desc}
                </p>
              </div>

              {/* Mobile Connector Arrow */}
              {index !== steps.length - 1 && (
                <div className="flex md:hidden justify-center my-4">
                   <div className="h-8 w-[1px] bg-teal-500/30"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;