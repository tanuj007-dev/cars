import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";

import whoWeAreHeroImage from "../Image (2).webp";

const TEAL = "#26b29a";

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
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-16">
          <motion.div
            className="order-1 flex min-h-0 lg:order-2 lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            {/* Portrait-friendly frame; image fills entire card (no fixed width / dead space) */}
            <div className="relative hidden w-full overflow-hidden rounded-2xl bg-slate-200/40 ring-1 ring-slate-200/90 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.1)] lg:ml-auto lg:block lg:aspect-[4/5] lg:max-h-[min(560px,calc(100vh-10rem))] lg:w-full xl:aspect-[5/6] xl:max-h-[600px]">
              <img
                src={whoWeAreHeroImage}
                alt="CarCred — team and mission rooted in Raipur, Chhattisgarh"
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              <motion.div
                className="absolute left-1/2 top-[26%] z-10 flex -translate-x-1/2 flex-col items-center"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
              >
                <motion.span
                  className="flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-2 ring-white"
                  style={{ backgroundColor: TEAL }}
                  animate={reduceMotion ? {} : { y: [0, -5, 0] }}
                  transition={
                    reduceMotion ? {} : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                  }
                  aria-hidden
                >
                  <MapPin className="h-4 w-4 text-white" strokeWidth={2.5} />
                </motion.span>
                <span className="mt-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-sm ring-1 ring-slate-200/90">
                  Raipur
                </span>
              </motion.div>

              <div
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-slate-900/[0.04]"
                aria-hidden
              />
            </div>
          </motion.div>

          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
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
          className="mt-10 -mx-4 w-[calc(100%+2rem)] overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 shadow-sm backdrop-blur-sm sm:-mx-6 sm:mt-12 sm:w-[calc(100%+3rem)] lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: easeOut }}
        >
          {/* Full-width, full graphic (no thumbnail crop) */}
          <div className="bg-[#e8f0ed]">
            <img
              src={whoWeAreHeroImage}
              alt="CarCred — team and mission rooted in Raipur, Chhattisgarh"
              className="block h-auto w-full object-contain object-center"
              loading="lazy"
              decoding="async"
              sizes="100vw"
            />
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
