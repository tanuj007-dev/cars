import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const TEAL = "#26b29a";

const easeOut = [0.22, 1, 0.36, 1];

const storyCopy =
  "We didn't build CarCred from a whiteboard. We built it because we sat inside dealerships, watched customers walk out mid-deal, and felt the frustration of having no system to fix it. " +
  "We've been on both sides — dealer floors and lending desks. We know what it means when a case doesn't get approved in time. We know what finance income that walks out the door actually costs. Not as a statistic. As something we lived. " +
  "That's why CarCred exists. Not because someone saw a market opportunity. Because we knew exactly what was broken and couldn't stop thinking about how to fix it.";

export default function WhoWeAreStory() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55, 1], [0.4, 0.72, 0.65, 0.42]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const headerHidden = reduceMotion
    ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
    : { opacity: 0, y: 36, scale: 0.94, filter: "blur(6px)" };

  const cardHidden = reduceMotion
    ? { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }
    : { opacity: 0, y: 48, scale: 0.96, rotateX: 4, filter: "blur(5px)" };

  const textHidden = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 };

  const lineHidden = reduceMotion ? { scaleY: 1 } : { scaleY: 0 };
  const lineVisible = { scaleY: 1 };

  const ruleHidden = reduceMotion ? { scaleX: 1 } : { scaleX: 0 };

  const cardHover = reduceMotion
    ? undefined
    : {
        y: -10,
        scale: 1.012,
        boxShadow:
          "0 32px 64px -24px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(38, 178, 154, 0.18), 0 0 40px -12px rgba(38, 178, 154, 0.15)",
        transition: { type: "spring", stiffness: 380, damping: 28 },
      };

  const titleHover = reduceMotion
    ? undefined
    : {
        scale: 1.06,
        letterSpacing: "0.32em",
        color: "#26b29a",
        transition: { type: "spring", stiffness: 400, damping: 22 },
      };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-slate-200/70 bg-white py-14 sm:py-16 md:py-20 lg:py-24"
      aria-labelledby="who-we-are-story-heading"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 55% 40% at 0% 50%, rgba(38, 178, 154, 0.06), transparent 55%),
            radial-gradient(ellipse 45% 35% at 100% 80%, rgba(38, 178, 154, 0.05), transparent 50%)
          `,
          opacity: reduceMotion ? 0.5 : bgOpacity,
          y: reduceMotion ? 0 : bgY,
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:max-w-6xl lg:px-12">
        <motion.div
          className="mb-8 flex items-center gap-4 sm:mb-10 md:mb-12"
          initial={headerHidden}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px", amount: 0.3 }}
          transition={{ duration: 0.75, ease: easeOut }}
        >
          <motion.span
            className="h-px max-w-[4rem] flex-1 origin-left bg-gradient-to-r from-transparent to-[#26b29a]/50 sm:max-w-[6rem]"
            initial={ruleHidden}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: easeOut, delay: 0.12 }}
            aria-hidden
          />
          <motion.h2
            id="who-we-are-story-heading"
            className="font-heading cursor-default text-xs font-bold uppercase tracking-[0.28em] text-[#1a9080] sm:text-[13px]"
            whileHover={titleHover}
          >
            The Story
          </motion.h2>
          <motion.span
            className="h-px flex-1 origin-right bg-gradient-to-l from-transparent to-[#26b29a]/50"
            initial={ruleHidden}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: easeOut, delay: 0.12 }}
            aria-hidden
          />
        </motion.div>

        <motion.div
          className="group relative rounded-2xl border border-slate-200/90 bg-[#fafcfb] p-6 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.12)] ring-1 ring-slate-100 sm:p-8 md:p-10 lg:p-12"
          style={{ transformPerspective: 1200 }}
          initial={cardHidden}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px", amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.06, ease: easeOut }}
          whileHover={cardHover}
        >
          <motion.span
            className="pointer-events-none absolute right-4 top-4 font-serif text-7xl leading-none text-[#26b29a]/[0.12] transition-all duration-500 ease-out group-hover:scale-110 group-hover:text-[#26b29a]/20 sm:right-6 sm:top-5 sm:text-8xl md:text-9xl"
            aria-hidden
            initial={reduceMotion ? false : { opacity: 0.4, scale: 0.85, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
          >
            &rdquo;
          </motion.span>

          <div className="relative pl-5 sm:pl-6">
            <motion.div
              className="absolute bottom-3 left-0 top-3 w-1 origin-top rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_24px_rgba(38,178,154,0.45)] sm:bottom-4 sm:top-4"
              style={{
                background: `linear-gradient(180deg, ${TEAL} 0%, rgba(38,178,154,0.35) 60%, transparent 100%)`,
              }}
              initial={lineHidden}
              whileInView={lineVisible}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduceMotion ? 0 : 1.05,
                ease: easeOut,
                delay: 0.18,
              }}
              aria-hidden
            />

            <motion.p
              className="relative text-[1.05rem] leading-[1.75] text-slate-700 transition-colors duration-300 group-hover:text-slate-800 sm:text-lg sm:leading-[1.8] md:text-[1.125rem] md:leading-[1.82] [&::first-letter]:float-left [&::first-letter]:mr-2 [&::first-letter]:mt-0.5 [&::first-letter]:font-heading [&::first-letter]:text-[2.5rem] [&::first-letter]:font-bold [&::first-letter]:leading-[0.85] [&::first-letter]:text-[#26b29a] sm:[&::first-letter]:mr-3 sm:[&::first-letter]:text-[3rem] md:[&::first-letter]:text-[3.25rem] group-hover:[&::first-letter]:text-[#219a85]"
              initial={textHidden}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px", amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.28, ease: easeOut }}
            >
              {storyCopy}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
