import React from "react";
import { motion } from "framer-motion";
import { Zap, TrendingUp, BarChart3, Workflow } from "lucide-react";

import languageCodeImage from "../language_code_switch.jpg.webp";

const iconCls = "w-5 h-5 text-[#26B29A]";

const WhySection = () => {
  const data = [
    {
      title: "Faster Approvals",
      desc: "Reduce turnaround time and close deals quickly with our AI-driven engine.",
      icon: <Zap className={iconCls} strokeWidth={2} />,
    },
    {
      title: "Higher Ticket Size",
      desc: "Enable full-ticket financing options that drive significantly better revenue.",
      icon: <TrendingUp className={iconCls} strokeWidth={2} />,
    },
    {
      title: "Better Conversion",
      desc: "Watch your booking-to-retail conversion rate soar with integrated tools.",
      icon: <BarChart3 className={iconCls} strokeWidth={2} />,
    },
    {
      title: "Smarter Workflow",
      desc: "A completely streamlined digital process from initial enquiry to final payout.",
      icon: <Workflow className={iconCls} strokeWidth={2} />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      id="who-we-are"
      className="relative overflow-hidden py-20 px-5 sm:px-8 md:px-12 lg:px-16 scroll-mt-24"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0f14] via-[#111827] to-[#0c0f14]" />
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] h-[35%] w-[35%] rounded-full bg-teal-400/15 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[35%] w-[35%] rounded-full bg-emerald-400/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-16">
          {/* LEFT — image height defines row; column stretches to match right if needed */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-0 lg:h-full"
          >
            <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.5)] ring-1 ring-white/5 lg:rounded-3xl">
              <img
                src={languageCodeImage}
                alt="CarCred language and code flexibility for dealership teams"
                className="h-auto w-full max-h-[22rem] object-cover object-center sm:max-h-[26rem] lg:h-full lg:min-h-0 lg:max-h-none"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          {/* RIGHT — same column height as image on lg; cards fill remaining space */}
          <div className="flex min-h-0 min-w-0 flex-col lg:h-full">
            <div className="shrink-0">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-bold uppercase tracking-widest text-teal-400 sm:text-sm"
              >
                The CarCred Advantage
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-[2rem] lg:text-[2.25rem]"
              >
                Why Choose{" "}
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  CarCred?
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base"
              >
                Empowering dealerships with high-velocity financing tools and data-driven insights.
              </motion.p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              className="mt-8 grid min-h-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4 lg:mt-6 lg:h-full lg:grid-rows-2 lg:gap-4"
            >
              {data.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.015, y: -2 }}
                  className="group relative flex h-full min-h-[11rem] flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/92 p-5 shadow-md backdrop-blur-md transition-all duration-300 hover:border-teal-300/40 hover:shadow-lg sm:min-h-[12rem] lg:min-h-0 lg:p-6"
                >
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-[0.07] bg-gradient-to-br from-teal-400 to-emerald-500" />

                  <div className="relative flex min-h-0 flex-1 flex-col">
                    <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-200/90 bg-teal-50 shadow-sm transition group-hover:rotate-6">
                      {item.icon}
                    </div>
                    <h3 className="text-base font-bold leading-snug text-[#111] transition group-hover:text-teal-700 md:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                  </div>

                  <div className="absolute bottom-0 left-0 h-0.5 w-full origin-center scale-x-0 bg-gradient-to-r from-transparent via-teal-500 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
