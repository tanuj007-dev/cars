import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import dealerHeroVisual from "../99f8ee88593ccc859cb231c69b56790a.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const DealerHero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#eef8f5] via-white to-white pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-28">
      {/* Soft brand wash + depth */}
      <div
        className="pointer-events-none absolute -right-32 -top-40 h-112 w-md rounded-full bg-[#26b29a]/12 blur-3xl md:h-144 md:w-xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#000F40]/6 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-12 xl:gap-16">
        {/* LEFT — copy */}
        <motion.div
          className="min-w-0 text-left"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={itemVariants}
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#26b29a] sm:text-sm"
          >
            For dealerships
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="font-heading text-3xl font-bold leading-[1.12] tracking-tight text-[#000F40] sm:text-4xl md:text-[2.35rem] lg:text-[2.65rem] xl:text-5xl"
          >
            Protect Your Margin.
            <br />
            Accelerate Your Inventory Rotation.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#4A4A4A] md:mt-6 md:text-lg"
          >
            CarCred improves Booking-to-Retail conversion and faster finance turnaround — reducing
            inventory holding pressure.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 md:mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#26B29A] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_32px_-12px_rgba(38,178,154,0.55)] transition hover:bg-[#219a85] hover:shadow-[0_16px_40px_-12px_rgba(38,178,154,0.45)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26B29A] focus-visible:ring-offset-2"
            >
              Get Dealer Demo
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT — hero artwork (landscape composite) */}
        <motion.div
          className="flex w-full min-w-0 justify-center lg:justify-end"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative w-full max-w-[520px] lg:max-w-none lg:w-full">
            {/* Gradient frame + glow */}
            <div
              className="absolute -inset-px rounded-[1.35rem] bg-linear-to-br from-[#26b29a]/35 via-cyan-400/20 to-[#000F40]/25 opacity-80 blur-sm sm:rounded-3xl"
              aria-hidden
            />
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-[#050a14] shadow-[0_28px_80px_-24px_rgba(0,15,64,0.45),0_0_0_1px_rgba(255,255,255,0.08)_inset] ring-1 ring-black/10 sm:rounded-3xl">
              <img
                src={dealerHeroVisual}
                alt="CarCred — capture every finance opportunity in the showroom: holographic funnel with rupee coins, zero leakage, and CAPTURE control in a modern dealership setting."
                className="h-full w-full object-contain object-center"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            {/* Caption tie-in (optional context; avoids competing with baked headline in image) */}
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DealerHero;
