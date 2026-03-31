import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarPlus } from "lucide-react";

import ctaLeftImage from "../dynamic-car-sales-interaction-between-dealership-a-2026-01-09-09-15-05-utc.webp";

const containerVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.11,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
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
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export default function FinancePartnerClosingCTA() {
  return (
    <section
      className="relative bg-[#eceff3] px-4 py-10 sm:px-6 sm:py-12 md:py-14 lg:px-10 lg:py-16"
      aria-labelledby="finance-partner-closing-cta-title"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-[1.35rem] bg-black shadow-[0_24px_60px_-24px_rgba(0,15,64,0.4)] ring-1 ring-black/10 sm:rounded-[1.65rem] md:rounded-[1.85rem] lg:grid-cols-2 lg:min-h-0"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.98 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="relative min-h-[12rem] overflow-hidden sm:min-h-[14rem] lg:min-h-[min(22rem,52vh)]"
        >
          <img
            src={ctaLeftImage}
            alt="Dealership team reviewing options with a customer on a tablet"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#000f40]/45 via-transparent to-[#26b29a]/22"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/12 to-black/30"
            aria-hidden
          />
        </motion.div>

        <motion.div
          variants={rightColumnVariants}
          className="relative flex flex-col justify-center bg-black px-7 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11 xl:px-12"
        >
          <motion.p
            variants={itemVariants}
            className="mb-2 text-left text-[10px] font-bold uppercase tracking-[0.28em] text-[#5ecfb8] sm:text-[11px]"
          >
            CarCred
          </motion.p>
          <motion.h2
            id="finance-partner-closing-cta-title"
            variants={itemVariants}
            className="font-heading mb-4 max-w-xl text-left text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-[2rem] md:text-[2.25rem] lg:text-[2.4rem]"
          >
            Grow lending.{" "}
            <span className="text-[#b8ebe0]">Reduce friction.</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mb-8 max-w-xl text-left text-sm leading-relaxed text-white/65 sm:mb-9 sm:text-base"
          >
            Partner with CarCred for structured dealer pipelines, cleaner credit files, and faster
            cycle times—so your team spends less time on paperwork and more time growing quality
            assets across Indian automotive retail.
          </motion.p>
          <motion.div variants={itemVariants} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="group relative inline-flex w-full max-w-md items-center gap-0 rounded-full bg-gradient-to-r from-[#26b29a] to-[#32ae7a] py-3.5 pl-8 pr-2.5 text-left font-heading text-[15px] font-bold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_14px_44px_rgba(38,178,154,0.28)] transition-colors hover:from-[#219a85] hover:to-[#2a9d6f] hover:shadow-[0_20px_48px_rgba(38,178,154,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ecfb8] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto sm:min-w-[17.5rem]"
            >
              <span className="min-w-0 flex-1 pl-0.5">Partner with us</span>
              <span
                className="mx-3 hidden h-6 w-px shrink-0 bg-white/30 sm:block"
                aria-hidden
              />
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/20 ring-1 ring-white/30 transition-colors group-hover:bg-black/30"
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
}
