import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import heroDealerImage from "../saleswoman-using-tablet-and-working-at-car-dealers-2026-01-09-11-30-39-utc.webp";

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
    <section className="relative overflow-hidden bg-white pt-28 pb-14 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-14 lg:px-12 xl:gap-16">
        {/* LEFT — copy (height drives image column on lg) */}
        <motion.div
          ref={leftRef}
          className="text-left min-w-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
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
              className="inline-flex items-center justify-center rounded-lg bg-[#26B29A] px-8 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#219a85] hover:shadow-lg active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26B29A] focus-visible:ring-offset-2"
            >
              Get Dealer Demo
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT — full-bleed image; height tracks left column on lg */}
        <motion.div
          className="relative w-full overflow-hidden rounded-2xl shadow-[0_24px_56px_-24px_rgba(0,15,64,0.2)] ring-1 ring-slate-200/50 lg:rounded-3xl h-[min(52vh,26rem)] sm:h-[min(58vh,28rem)] lg:h-auto lg:max-h-none"
          style={leftColumnHeight != null ? { height: leftColumnHeight } : undefined}
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={heroDealerImage}
            alt="Sales professional using a tablet on the dealership floor — faster workflows and margin focus"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default DealerHero;
