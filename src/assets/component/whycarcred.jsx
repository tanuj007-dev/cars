import React from "react";
import { motion } from "framer-motion";
import { Zap, TrendingUp, BarChart3, Workflow } from "lucide-react";

import bgShowroom from "../arab-guy-sales-assistant-giding-young-family-by-ca-2026-03-24-02-18-33-utc.webp";

const iconCls = "w-6 h-6 text-[#26B29A]";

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
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="who-we-are"
      className="relative overflow-hidden py-24 px-6 md:px-16 scroll-mt-24"
    >
      
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgShowroom})` }}
        role="presentation"
      />

      {/* ✅ OPACITY OVERLAY (ONLY FOR BG) */}
      <div className="absolute inset-0 bg-[#111111]/60" />

      {/* ✅ OPTIONAL SOFT GRADIENT LIGHT EFFECT */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300/20 blur-[120px]" />
      </div>

      {/* ✅ CONTENT */}
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-teal-400 font-bold tracking-widest uppercase text-sm"
          >
            The CarCred Advantage
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 mb-6 text-white"
          >
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
              CarCred?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Empowering dealerships with high-velocity financing tools and data-driven insights.
          </motion.p>
        </div>

        {/* CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {data.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -8 }}
              className="relative group bg-white/90 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              
              {/* HOVER GRADIENT — teal only */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition bg-gradient-to-br from-teal-400 to-emerald-500" />

              {/* ICON — teal green on light teal surface */}
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-teal-50/95 border border-teal-200/80 shadow-md shadow-teal-900/5 group-hover:rotate-[360deg] transition-transform duration-700">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="font-bold text-xl text-[#111] mb-3 group-hover:text-teal-600 transition">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* BOTTOM BAR */}
              <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhySection;