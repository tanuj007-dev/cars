import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import teamWideImage from "../busy-business-people-walking_53876-11019.jpg";

const easeOut = [0.22, 1, 0.36, 1];

const copy = {
  kicker: "The Team",
  heading: "26 Owners. One Mission.",
  subheading: "The Squad That Changes The Game.",
  body:
    "We are operators, not just builders. Most of us have lived inside the auto finance world — as dealers, as lending managers, as people who've felt this problem personally. That's why we're building this.",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export default function WhoWeAreTeam() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-8%", "8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.08, 1.02, 1.06]);
  const overlayOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0.75, 0.92]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0a0f14] text-white"
      aria-labelledby="who-we-are-team-heading"
    >
      <div className="relative w-full min-h-[72vh] overflow-hidden sm:min-h-[78vh] lg:min-h-[85vh] lg:max-h-[min(92vh,960px)]">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ y: imgY, scale: imgScale }}
        >
          <img
            src={teamWideImage}
            alt="Professionals in silhouette against a bright city skyline through floor-to-ceiling windows"
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
            sizes="100vw"
          />
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#070a10] via-[#070a10]/70 to-[#0a0f14]/40"
          style={reduceMotion ? { opacity: 0.92 } : { opacity: overlayOpacity }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/75 via-black/20 to-transparent sm:from-black/65"
          aria-hidden
        />

        <div className="relative z-[1] flex min-h-[72vh] flex-col justify-end items-start sm:min-h-[78vh] lg:min-h-[85vh]">
          <div className="w-full px-4 pb-8 pt-16 sm:px-6 sm:pb-12 sm:pt-20 md:pb-14 md:pt-24 lg:px-10 lg:pb-16 lg:pt-28 xl:px-14 xl:pb-20">
            <motion.div
              className="w-full max-w-sm text-left sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-3xl"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px", amount: 0.35 }}
            >
              <motion.p
                variants={itemVariants}
                className="text-xs font-bold uppercase tracking-[0.28em] text-[#5ecfb8] sm:text-[13px]"
              >
                {copy.kicker}
              </motion.p>
              <motion.h2
                id="who-we-are-team-heading"
                variants={itemVariants}
                className="mt-3 font-heading text-[1.65rem] font-bold leading-[1.12] tracking-tight sm:mt-4 sm:text-4xl md:text-5xl lg:text-[48px] lg:leading-[1.05]"
              >
                <span className="block sm:inline sm:after:content-['\00a0']">26 Owners.</span>{" "}
                <span className="text-white/95">One Mission.</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="mt-3 max-w-none font-heading text-lg font-semibold leading-snug text-[#b8ebe0] sm:mt-4 sm:text-2xl md:text-[1.65rem] md:leading-tight lg:text-[1.85rem]"
              >
                {copy.subheading}
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="mt-4 max-w-none text-left text-[0.9375rem] leading-relaxed text-white/85 sm:mt-5 sm:text-lg sm:leading-relaxed md:mt-6 md:text-[1.05rem] md:leading-[1.7] lg:text-[1.125rem]"
              >
                {copy.body}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
