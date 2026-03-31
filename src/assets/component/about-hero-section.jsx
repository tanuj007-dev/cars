import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

export default function AboutHeroSection() {
  return (
    <section className="border-t border-slate-200/80 bg-white text-[#0a0a0a] pb-16 pt-14 md:pb-20 md:pt-16 lg:pb-28 lg:pt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <motion.div
          className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:gap-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} custom={0}>
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
              Our mission
            </p>
            <h3 className="font-heading mt-3 text-xl font-bold leading-snug text-[#0a0a0a] sm:text-2xl md:text-[1.35rem] lg:text-2xl">
              Unlock full-ticket finance without the friction.
            </h3>
          </motion.div>

          <motion.div variants={fadeUp} custom={1}>
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
              How we work
            </p>
            <h3 className="font-heading mt-3 text-xl font-bold leading-snug text-[#0a0a0a] sm:text-2xl md:text-[1.35rem] lg:text-2xl">
              One file, many lenders—aligned with how your floor actually sells.
            </h3>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            className="space-y-4 text-left text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-[1.65]"
          >
            <p>
              CarCred sits between your showroom and partner banks: structured applications, status
              you can trust, and workflows your sales and finance teams can run in parallel.
            </p>
            <p>
              We focus on outcomes—higher approval rates, cleaner handoffs, and visibility from first
              conversation to disbursement—without replacing the relationships you already have with
              lenders.
            </p>
            <p>
              Whether you run a single outlet or a multi-city group, the goal is the same: protect
              margin, move metal, and give every customer a professional finance experience.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
