import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarPlus } from "lucide-react";

import ctaLeftImage from "../dynamic-car-sales-interaction-between-dealership-a-2026-01-09-09-15-05-utc.webp";

const TEAL = "#26b29a";

const containerVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.11,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

const rightColumnVariants = {
  hidden: { opacity: 0, x: 18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const ClosingCTA = () => {
  return (
    <section
      id="closing-cta"
      className="relative scroll-mt-24 bg-[#F9FAFB] px-4 py-10 sm:px-6 sm:py-12 md:py-14 lg:px-10"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px", amount: 0.2 }}
        className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-[1.35rem] bg-[#0a0a0a] shadow-[0_24px_60px_-24px_rgba(0,15,64,0.42)] ring-1 ring-black/10 sm:rounded-[1.65rem] md:rounded-[1.85rem] lg:grid-cols-2"
      >
        {/* Left — dealership sales moment */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.98 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="relative min-h-[12rem] overflow-hidden sm:min-h-[13rem] lg:min-h-0"
        >
          <img
            src={ctaLeftImage}
            alt="Sales interaction at a dealership — customer and team discussing a vehicle"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/75 lg:to-black/85"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#000f40]/40 via-transparent to-[#26b29a]/20"
            aria-hidden
          />
        </motion.div>

        {/* Right — copy + CTA */}
        <motion.div
          variants={rightColumnVariants}
          className="relative flex flex-col justify-center px-7 py-8 sm:px-9 sm:py-9 lg:px-11 lg:py-10"
        >
          <motion.p
            variants={itemVariants}
            className="mb-2 text-left text-[10px] font-bold uppercase tracking-[0.28em] text-[#5ecfb8] sm:text-[11px]"
          >
            CarCred
          </motion.p>
          <motion.h2 variants={itemVariants} className="mb-4 max-w-xl text-left text-white">
            <span className="block">Reduce Days-on-Lot.</span>
            <span className="mt-1 block text-[#b8ebe0]">Increase Per-Car Profitability.</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mb-7 max-w-xl text-left text-sm leading-relaxed text-white/65 sm:mb-8 sm:text-base"
          >
            Tighter finance turnaround means less capital tied up in stock and healthier margin per
            retail unit—without adding headcount on the floor.
          </motion.p>
          <motion.div variants={itemVariants} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="group relative inline-flex w-full max-w-md items-center justify-between gap-4 rounded-full py-3.5 pl-8 pr-2.5 text-left font-heading text-[15px] font-bold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_14px_44px_rgba(38,178,154,0.3)] transition-colors hover:bg-[#219a85] hover:shadow-[0_20px_48px_rgba(38,178,154,0.38)] sm:w-auto sm:min-w-[17.5rem]"
              style={{ backgroundColor: TEAL }}
            >
              <span className="pl-0.5">Book dealer demo</span>
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/25 ring-1 ring-white/35 transition-colors group-hover:bg-white/35"
                aria-hidden
              >
                <CalendarPlus className="h-[1.15rem] w-[1.15rem] text-white" strokeWidth={2.35} />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ClosingCTA;
