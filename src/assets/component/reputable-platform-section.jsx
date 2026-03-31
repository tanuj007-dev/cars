import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CarFront } from "lucide-react";

import reputableCar from "../reputable.webp";

/** CarCred brand — matches site heroes / CTAs */
const TEAL = "#26B29A";
const NAVY = "#000F40";

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function useCountToK(target, play, durationMs = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!play) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / durationMs, 1);
      setValue(Math.round(easeOutCubic(t) * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, target, durationMs]);

  return value;
}

export default function ReputablePlatformSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%", amount: 0.22 });
  const count972 = useCountToK(972, inView, 2200);
  const count748 = useCountToK(748, inView, 2400);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-16 md:py-20 lg:py-24 xl:py-28"
      style={{
        background: `linear-gradient(165deg, #050a12 0%, ${NAVY} 42%, #040810 100%)`,
        color: "#f8fafc",
      }}
      aria-labelledby="reputable-platform-heading"
    >
      <div
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#26B29A]/10 blur-3xl md:top-20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-1/4 h-72 w-72 rounded-full bg-[#32ae7a]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/[0.03] via-transparent to-transparent"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* LEFT — teal frame, counter, overlapping car */}
          <motion.div
            className="relative order-1 mx-auto w-full max-w-[min(100%,420px)] pb-[min(28vw,7.5rem)] sm:pb-[min(24vw,6.5rem)] lg:mx-0 lg:max-w-none lg:pb-10"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[400px] lg:max-w-[440px]">
              <div
                className="relative mx-auto flex aspect-square w-full max-w-[380px] flex-col items-center justify-center border-[10px] px-4 pt-[8%] pb-[20%] sm:border-[10px] sm:max-w-[400px] lg:max-w-[420px]"
                style={{ borderColor: TEAL }}
              >
                <div className="text-center">
                  <p
                    className="font-heading text-[clamp(2.75rem,10vw,5.5rem)] font-bold leading-none tabular-nums tracking-tight text-white"
                    style={{ textShadow: "0 4px 48px rgba(0,0,0,0.45)" }}
                  >
                    {count972}K
                  </p>
                  <p className="mt-3 text-base font-medium text-white sm:text-lg">Cars listing</p>
                </div>
              </div>
              <img
                src={reputableCar}
                alt="Premium SUV"
                className="pointer-events-none absolute bottom-0 left-1/2 z-10 w-[min(118%,460px)] max-w-none -translate-x-1/2 translate-y-[38%] select-none object-contain sm:w-[min(112%,440px)] sm:translate-y-[34%] lg:translate-y-[30%]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          {/* RIGHT — brand, headline, stat, CTAs */}
          <motion.div
            className="order-2 flex flex-col text-left lg:pl-2 xl:pl-6"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            

            <h2
              id="reputable-platform-heading"
              className="font-heading text-[1.5rem] font-bold leading-[1.2] tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[2.35rem] lg:leading-[1.18] xl:text-[2.65rem]"
            >
              CarCred Is The Largest And Most Reputable Platform For Car Listings
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:mt-6 sm:text-base md:text-[17px] md:leading-relaxed">
              As the largest and most reputable platform for car listings, CarCred provides buyers and
              sellers with unmatched reliability, extensive options, and a trusted marketplace for every
              automotive need.
            </p>

            <div
              className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-8 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0 sm:border-t-0 sm:pt-0"
              role="group"
              aria-label="Platform reach"
            >
              <span
                className="font-heading text-[clamp(2.25rem,8vw,3.75rem)] font-bold tabular-nums leading-none"
                style={{ color: TEAL }}
                aria-live="polite"
                aria-describedby="reputable-stat-label"
              >
                {count748}K
              </span>
              <span
                className="my-1 hidden h-14 w-px shrink-0 bg-[#aad8cc]/35 sm:mx-6 sm:my-0 sm:block"
                aria-hidden
              />
              <p
                id="reputable-stat-label"
                className="max-w-[280px] text-[15px] font-normal leading-snug text-slate-100 sm:text-base"
              >
                People Found Their Dream Car
              </p>
            </div>

            <div className="mt-9 flex w-full flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  to="/dealer-profitability"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26B29A] px-8 py-3.5 text-center text-sm font-bold text-white shadow-md transition-colors hover:bg-[#219a85] hover:shadow-lg sm:w-auto sm:px-9 sm:text-base"
                >
                  Sell My Car
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  to="/how-carcred-works"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/40 bg-transparent px-8 py-3.5 text-center text-sm font-bold text-white transition-colors hover:border-[#26B29A]/50 hover:bg-[#26B29A]/10 sm:w-auto sm:px-9 sm:text-base"
                >
                  Find A Car
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
