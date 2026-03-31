import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import sectionBg from "../low-angle-view-of-rugby-team-holding-hands-2026-01-09-11-10-12-utc.jpg";

const easeOut = [0.22, 1, 0.36, 1];

const copy = {
  kicker: "Why Raipur",
  heading: "Most fintech founders discover problems. We inherited ours.",
  body:
    "Years on dealer floors. Watching the same thing happen over and over — customer walks in wanting a car, dealer calls six banks, wait stretches to days, customer stops picking up. Finance income gone. No one to blame because there was simply no system. That experience is the entire reason CarCred exists.",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export default function WhoWeAreWhyRaipur() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-6%", "6%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.06, 1, 1.04]);
  const overlayOpacity = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.82, 0.9, 0.84]);
  const contentY = useTransform(scrollYProgress, [0, 0.45, 1], reduceMotion ? [0, 0, 0] : [12, 0, -8]);

  return (
    <section
      ref={sectionRef}
      lang="en"
      className="relative w-full overflow-hidden bg-[#070a10] text-white"
      aria-labelledby="who-we-are-why-raipur-heading"
    >
      <div className="relative min-h-[min(100svh,52rem)] w-full sm:min-h-[min(100svh,56rem)] lg:min-h-[36rem]">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ y: imgY, scale: imgScale }}
        >
          <img
            src={sectionBg}
            alt="Team in a huddle with hands stacked together, seen from below against the sky"
            className="h-full w-full object-cover object-center sm:object-[center_42%]"
            loading="lazy"
            decoding="async"
            sizes="100vw"
          />
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#070a10] via-[#070a10]/55 to-[#0a0f14]/35"
          style={reduceMotion ? { opacity: 0.9 } : { opacity: overlayOpacity }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#05080c]/92 via-[#05080c]/55 to-[#05080c]/30"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#030508]/92 via-[#030508]/20 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-[#26b29a]/[0.08] via-transparent to-transparent"
          aria-hidden
        />

        <motion.div
          className="relative z-[1] flex min-h-[min(100svh,52rem)] flex-col justify-end items-end sm:min-h-[min(100svh,56rem)] lg:min-h-[36rem]"
          style={reduceMotion ? undefined : { y: contentY }}
        >
          <div className="flex w-full justify-end px-4 pb-8 pt-16 sm:px-6 sm:pb-12 sm:pt-20 md:pb-14 md:pt-24 lg:px-10 lg:pb-16 lg:pt-28 xl:px-14 xl:pb-20">
            <motion.div
              className="w-full max-w-sm text-right sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-3xl"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px", amount: 0.25 }}
            >
              <motion.p
                variants={itemVariants}
                className="text-xs font-bold uppercase tracking-[0.28em] text-[#5ecfb8] sm:text-[13px]"
              >
                {copy.kicker}
              </motion.p>
              <motion.h2
                id="who-we-are-why-raipur-heading"
                variants={itemVariants}
                className="mt-3 text-right text-white sm:mt-4"
              >
                {copy.heading}
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="mt-5 text-right text-base leading-relaxed text-white/88 sm:mt-6 sm:text-lg sm:leading-relaxed md:text-[1.0625rem] md:leading-[1.75]"
              >
                {copy.body}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
