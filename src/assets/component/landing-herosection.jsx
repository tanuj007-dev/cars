import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import heroImage from "../5c39ce7afd7e6d8754fc162271a67704.webp";

const NAVY = "#000F40";
const BODY_GRAY = "#4A4A4A";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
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
      className="relative bg-white text-[#000F40] pt-28 pb-14 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.38fr)] gap-8 lg:gap-10 xl:gap-12 lg:items-start">
        {/* LEFT — drives row height on lg via measured height for image column */}
        <motion.div
          ref={leftRef}
          className="text-left max-w-xl lg:max-w-none min-w-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-[2rem] leading-[1.08] sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[48px] font-extrabold tracking-[-0.03em] text-[#000F40]"
          >
            Where Finance Efficiency Meets Dealer Profitability.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 sm:mt-4 text-lg md:text-xl lg:text-[1.35rem] leading-snug font-semibold tracking-[-0.02em] text-[#000F40] max-w-xl"
          >
            Structured workflows that accelerate approvals and protect margins.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 md:mt-6 text-base md:text-lg leading-[1.65] font-normal max-w-[520px]"
            style={{ color: BODY_GRAY }}
          >
            30+ lenders. One screen. Instant approvals. CarCred is the operating system behind
            India&apos;s smartest dealerships.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <Link
              to="/dealer-profitability"
              className="inline-flex items-center justify-center rounded-md px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0056D2]"
              style={{ backgroundColor: "#26B29A" }}
            >
              Book a Dealer Demo
            </Link>
            <Link
              to="/finance-partner"
              className="inline-flex items-center justify-center rounded-md px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#000F40]"
              style={{ backgroundColor: NAVY }}
            >
              For Lenders
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT — full-bleed image in column; height tracks left stack on lg */}
        <div
          className="relative w-full min-w-0 overflow-hidden rounded-2xl shadow-[0_24px_56px_-24px_rgba(0,15,64,0.2)] ring-1 ring-slate-200/50 lg:rounded-3xl h-[min(52vh,26rem)] sm:h-[min(58vh,28rem)] lg:h-auto lg:max-h-none"
          style={leftColumnHeight != null ? { height: leftColumnHeight } : undefined}
        >
          <img
            src={heroImage}
            alt="CarCred — dealership finance workflows on one screen"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
