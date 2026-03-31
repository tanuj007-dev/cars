import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import heroShowroom from "../wealthy-arab-family-buying-new-car-in-showroom-2026-03-24-02-25-14-utc.webp";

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
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 lg:items-start">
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
            className="text-[2rem] leading-[1.08] sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl font-extrabold tracking-[-0.03em] text-[#000F40]"
          >
            Connected Solutions
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-heading mt-2 text-xl font-bold leading-tight tracking-[-0.02em] text-[#000F40] sm:mt-3 sm:text-2xl md:text-3xl lg:text-[2rem]"
          >
            for the way you do business
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 md:mt-8 text-base md:text-lg leading-[1.65] font-normal max-w-[520px]"
            style={{ color: BODY_GRAY }}
          >
            CarCred provides a suite of connected solutions for managing your dealership and your
            finance workflows—from enquiry to payout—to help improve profitability and customer
            satisfaction, backed by trusted lender partnerships across India.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-8 md:mt-10 text-base md:text-lg font-bold text-[#000F40]"
          >
            Are you a Dealer or Lender?
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-4 md:mt-5 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <Link
              to="/dealer-profitability"
              className="inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0056D2]"
              style={{ backgroundColor: "#26B29A" }}
            >
              Dealer
              <ChevronDown className="w-4 h-4 shrink-0 opacity-95" strokeWidth={2.5} aria-hidden />
            </Link>
            <Link
              to="/finance-partner"
              className="inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#000F40]"
              style={{ backgroundColor: NAVY }}
            >
              Lender
              <ChevronDown className="w-4 h-4 shrink-0 opacity-95" strokeWidth={2.5} aria-hidden />
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT — full-bleed image in column; height tracks left stack on lg */}
        <div
          className="relative w-full overflow-hidden rounded-2xl shadow-[0_24px_56px_-24px_rgba(0,15,64,0.2)] ring-1 ring-slate-200/50 lg:rounded-3xl h-[min(52vh,26rem)] sm:h-[min(58vh,28rem)] lg:h-auto lg:max-h-none"
          style={leftColumnHeight != null ? { height: leftColumnHeight } : undefined}
        >
          <img
            src={heroShowroom}
            alt="Family in a car showroom — dealership experience from enquiry to finance and payout"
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
