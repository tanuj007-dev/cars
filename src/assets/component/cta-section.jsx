import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarPlus } from "lucide-react";

import ctaLeftImage from "../dynamic-car-sales-interaction-between-dealership-a-2026-01-09-09-15-05-utc.webp";

export default function CTASection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.12,
        delayChildren: 0.06,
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
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  return (
    <section className="relative bg-[#F9FAFB] px-4 py-8 sm:px-6 sm:py-10 md:py-12 lg:px-10 lg:py-14">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-[1.35rem] bg-[#0a0a0a] shadow-[0_24px_60px_-24px_rgba(0,15,64,0.4)] ring-1 ring-black/10 sm:rounded-[1.65rem] md:rounded-[1.85rem] lg:grid-cols-2 lg:min-h-0"
      >
          {/* Left — dealership photo + brand scrims */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.97 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="relative min-h-[11rem] overflow-hidden sm:min-h-[12rem] lg:min-h-0"
          >
            <img
              src={ctaLeftImage}
              alt="Sales interaction at a dealership — customer and team discussing a vehicle"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#000f40]/50 via-transparent to-[#26b29a]/25"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-[20%] -top-[25%] h-[90%] w-[90%] rounded-full border border-white/[0.06] opacity-60"
              aria-hidden
            />
          </motion.div>

          {/* Right — headline, body, pill CTA */}
          <motion.div
            variants={rightColumnVariants}
            className="relative flex flex-col justify-center px-7 py-7 sm:px-9 sm:py-8 lg:px-11 lg:py-9 xl:px-12"
          >
            <motion.p
              variants={itemVariants}
              className="mb-2 text-left text-[10px] font-bold uppercase tracking-[0.28em] text-[#5ecfb8] sm:text-[11px]"
            >
              CarCred
            </motion.p>
            <motion.h2 variants={itemVariants} className="mb-3 max-w-xl text-left text-white">
              Increase profit.{" "}
              <span className="text-[#b8ebe0]">Close faster.</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="mb-6 max-w-xl text-left text-sm leading-relaxed text-white/65 sm:text-base"
            >
              The operating system for modern automotive finance. Your workflows should work for
              you—not the other way around. Clear handoffs from enquiry to payout, built for Indian
              showrooms and lender partners.
            </motion.p>
            <motion.div variants={itemVariants} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="group relative inline-flex w-full max-w-md items-center justify-between gap-4 rounded-full bg-[#26b29a] py-3.5 pl-8 pr-2.5 text-left font-heading text-[15px] font-bold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_14px_44px_rgba(38,178,154,0.32)] transition-colors hover:bg-[#219a85] hover:shadow-[0_20px_48px_rgba(38,178,154,0.4)] sm:w-auto sm:min-w-[17.5rem]"
              >
                <span className="pl-0.5">Book a dealer demo</span>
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
}
