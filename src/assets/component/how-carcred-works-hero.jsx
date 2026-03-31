import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Workflow } from "lucide-react";

import heroEngine from "../dynamic-car-sales-interaction-between-dealership-a-2026-01-09-09-15-05-utc.webp";

const BODY = "#4A4A4A";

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
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HowCarCredWorksHero() {
  const leftRef = useRef(null);
  const [leftColumnHeight, setLeftColumnHeight] = useState(null);

  useLayoutEffect(() => {
    const left = leftRef.current;
    if (!left) return;

    const mq = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      if (!mq.matches) {
        setLeftColumnHeight(null);
        return;
      }
      setLeftColumnHeight(Math.round(left.getBoundingClientRect().height));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(left);
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-white pt-28 pb-12 text-[#000F40] md:pb-16 md:pt-32 lg:pb-20 lg:pt-36"
      aria-labelledby="how-carcred-works-hero-title"
    >
      <div
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#26B29A]/[0.06] blur-3xl md:top-32"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-8 h-56 w-56 rounded-full bg-[#000F40]/[0.04] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-12 lg:px-12 xl:gap-16">
        <motion.div
          ref={leftRef}
          className="min-w-0 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#26B29A]/25 bg-[#26B29A]/[0.06] px-3 py-1.5"
          >
            <Workflow className="h-4 w-4 text-[#26B29A]" strokeWidth={2} aria-hidden />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#26B29A] sm:text-xs">
              How it works
            </span>
          </motion.div>

          <motion.h1
            id="how-carcred-works-hero-title"
            variants={itemVariants}
            className="font-heading text-[1.85rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#000F40] sm:text-4xl md:text-5xl lg:text-[3.1rem] xl:text-[3.35rem]"
          >
            The CarCred Engine
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed sm:mt-6 sm:text-lg"
            style={{ color: BODY }}
          >
            A structured, tech-enabled finance workflow designed to accelerate approvals and improve
            dealer in-house cases and payouts.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#how-carcred-flow"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#26B29A] px-7 py-3.5 text-center text-[15px] font-bold text-white shadow-md transition hover:bg-[#219a85] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26B29A] focus-visible:ring-offset-2"
            >
              View the workflow
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
            <Link
              to="/dealer-profitability"
              className="inline-flex items-center justify-center rounded-xl border-2 border-[#000F40]/15 bg-white px-7 py-3.5 text-center text-[15px] font-bold text-[#000F40] transition hover:border-[#26B29A]/40 hover:bg-[#f8fafc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#000F40] focus-visible:ring-offset-2"
            >
              Dealer profitability
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative w-full overflow-hidden rounded-2xl shadow-[0_24px_56px_-24px_rgba(0,15,64,0.2)] ring-1 ring-slate-200/50 lg:rounded-3xl h-[min(48vh,22rem)] sm:h-[min(52vh,24rem)] lg:h-auto lg:max-h-none"
          style={leftColumnHeight != null ? { height: leftColumnHeight } : undefined}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <img
            src={heroEngine}
            alt="Dealership team collaborating on digital finance and customer workflow"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000F40]/25 via-transparent to-transparent lg:from-[#000F40]/15"
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  );
}
