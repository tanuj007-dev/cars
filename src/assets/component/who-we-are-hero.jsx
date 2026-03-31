import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";

import teamImage from "../arab-guy-sales-assistant-giding-young-family-by-ca-2026-03-24-02-18-33-utc.webp";
import raipurMapCircle from "../Untitled design (45).png";

const TEAL = "#26b29a";

/** Matte matches surrounding surface so PNG square / grey margins don’t read as a “box”. */
const MAP_MATTE = {
  panel: "#e8f3f0",
  card: "#eef6f4",
};

/** Circular Raipur map art with slow continuous spin (paused when reduced motion). */
function SpinningRaipurMap({ className, spinSeconds = 96, tone = "panel" }) {
  const reduceMotion = useReducedMotion();
  const matte = MAP_MATTE[tone] ?? MAP_MATTE.panel;

  return (
    <div
      className={`relative overflow-hidden rounded-full shadow-[0_6px_28px_-10px_rgba(15,23,42,0.14)] ring-2 ring-[#26b29a]/25 ${className ?? ""}`}
      style={{ backgroundColor: matte }}
      aria-hidden
    >
      <motion.img
        src={raipurMapCircle}
        alt=""
        width={800}
        height={800}
        decoding="async"
        className="h-full w-full object-cover object-center"
        style={{ willChange: reduceMotion ? undefined : "transform" }}
        initial={{ rotate: 0, scale: 1.26 }}
        animate={{
          rotate: reduceMotion ? 0 : 360,
          scale: 1.26,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: spinSeconds, repeat: Infinity, ease: "linear" }
        }
      />
    </div>
  );
}

const easeOut = [0.22, 1, 0.36, 1];

export default function WhoWeAreHero() {
  const reduceMotion = useReducedMotion();

  const pinPulse = reduceMotion
    ? { duration: 0 }
    : { duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" };

  return (
    <section
      className="relative overflow-hidden bg-[#f4faf8] text-slate-900"
      aria-labelledby="who-we-are-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 85% 60% at 15% -5%, rgba(38, 178, 154, 0.14), transparent 52%),
            radial-gradient(ellipse 55% 45% at 92% 15%, rgba(38, 178, 154, 0.08), transparent 48%),
            radial-gradient(ellipse 70% 40% at 50% 100%, rgba(255, 255, 255, 0.9), transparent 50%),
            linear-gradient(180deg, #f8fcfb 0%, #f2faf8 40%, #eef6f4 100%)
          `,
        }}
      />

      <div className="relative z-[1] mx-auto max-w-7xl px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:pt-32 lg:px-12 lg:pb-24 lg:pt-36">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
          <motion.div
            className="order-1 lg:order-2 lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            

            <div className="relative hidden min-h-[420px] overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-slate-200/90 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.12)] lg:block xl:min-h-[480px]">
              <div className="absolute inset-0 bg-[#e8f3f0]" aria-hidden />
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-10">
                <SpinningRaipurMap className="aspect-square h-[min(100%,420px)] w-[min(100%,420px)] max-h-[420px] max-w-[420px] xl:max-h-[460px] xl:max-w-[460px]" spinSeconds={100} />
              </div>

              <motion.div
                className="absolute left-1/2 top-[26%] z-10 flex -translate-x-1/2 flex-col items-center"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
              >
                <motion.span
                  className="flex h-11 w-11 items-center justify-center rounded-full shadow-md ring-2 ring-white"
                  style={{ backgroundColor: TEAL }}
                  animate={reduceMotion ? {} : { y: [0, -6, 0] }}
                  transition={
                    reduceMotion ? {} : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                  }
                  aria-hidden
                >
                  <MapPin className="h-5 w-5 text-white" strokeWidth={2.5} />
                </motion.span>
                <span className="mt-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-800 shadow-sm ring-1 ring-slate-200/90">
                  Raipur
                </span>
              </motion.div>

              
              <div
                className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-slate-900/[0.04]"
                aria-hidden
              />
            </div>
          </motion.div>

          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
            <motion.p
              className="hidden text-xs font-semibold uppercase tracking-[0.24em] text-[#1a9080] lg:block lg:text-[13px]"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: easeOut }}
            >
              Raipur · Chhattisgarh
            </motion.p>
            <motion.h1
              id="who-we-are-hero-heading"
              className="mt-3 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:mt-4 lg:text-4xl xl:text-5xl xl:leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05, ease: easeOut }}
            >
              We built this because we lived it.
            </motion.h1>
            <motion.p
              className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed lg:mt-6 lg:text-lg xl:text-xl xl:leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12, ease: easeOut }}
            >
              We didn&apos;t read about this problem in a report. We lived it — at the dealer counter,
              on the lending desk, in the gap between a customer who wants a car and a system that keeps
              failing them.
            </motion.p>
            <motion.p
              className="mt-6 max-w-md border-l-2 border-[#26b29a]/40 pl-4 text-sm leading-relaxed text-slate-500 sm:pl-5 sm:text-[15px] lg:mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.22, ease: easeOut }}
            >
              Not a generic About page — meet the mission and the team energy behind CarCred, rooted
              in Raipur.
            </motion.p>
          </div>
        </div>

        <motion.div
          className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6 lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: easeOut }}
        >
          <div className="flex flex-col items-center gap-6 min-[480px]:flex-row min-[480px]:items-start min-[480px]:gap-6 sm:gap-8">
            <div className="flex shrink-0 justify-center min-[480px]:justify-start">
                <SpinningRaipurMap
                className="aspect-square w-[min(72vw,11.5rem)] max-w-[13rem] min-[400px]:w-[min(68vw,12.5rem)] min-[480px]:h-44 min-[480px]:w-44 min-[480px]:max-w-none sm:h-48 sm:w-48 md:h-52 md:w-52"
                spinSeconds={72}
                tone="card"
              />
            </div>
            <div className="w-full min-w-0 text-center min-[480px]:flex-1 min-[480px]:pt-1 min-[480px]:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                Rooted here
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700 sm:mt-3 sm:text-base sm:leading-snug">
                We work from Raipur — close to dealers, lenders, and the friction on the ground.
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#1a9080] min-[480px]:justify-start sm:text-base">
                <motion.span
                  animate={reduceMotion ? {} : { scale: [1, 1.1, 1] }}
                  transition={pinPulse}
                  className="inline-flex"
                  aria-hidden
                >
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} />
                </motion.span>
                Raipur HQ
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
