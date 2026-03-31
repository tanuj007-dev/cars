import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/** Unsplash — business handshake / partnership */
const HERO_IMAGE_SRC =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=85";

const NAVY = "#000F40";
const BODY = "#4A4A4A";
const TEAL = "#26B29A";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineVariants = {
  hidden: { opacity: 0, x: -18 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: (i ?? 0) * 0.1,
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const headlines = [
  { text: "Grow Lending.", accent: false },
  { text: "Reduce Friction.", accent: false },
  { text: "Mitigate Risk.", accent: true },
];

const FinancePartnerHero = () => {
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
    <section className="relative overflow-hidden bg-white pt-28 pb-12 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20">
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#26B29A]/[0.06] blur-3xl md:top-32"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#000F40]/[0.04] blur-3xl"
        aria-hidden
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-12 lg:px-12 xl:gap-16">
        <motion.div
          ref={leftRef}
          className="min-w-0 text-left"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-72px" }}
        >
          <h1 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.2rem] lg:text-[2.5rem] xl:text-5xl">
            {headlines.map(({ text, accent }, i) => (
              <motion.span
                key={text}
                custom={i}
                variants={lineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-72px" }}
                className="block"
                style={{ color: accent ? TEAL : NAVY }}
              >
                {text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed md:mt-6 md:text-lg"
            style={{ color: BODY }}
          >
            Partner with CarCred to access structured dealer pipelines, cleaner credit files, and
            faster cycle times—so your team spends less time chasing paper and more time growing
            quality assets.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 md:mt-10"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#26B29A] px-8 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#219a85] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26B29A] focus-visible:ring-offset-2"
            >
              Explore Partnership
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex w-full max-h-[min(52vh,400px)] justify-center sm:max-h-[min(56vh,440px)] lg:max-h-none lg:justify-end"
          style={leftColumnHeight != null ? { height: leftColumnHeight } : undefined}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <motion.div
            className="flex h-full w-full max-w-[340px] items-center justify-center sm:max-w-[400px] lg:max-w-full lg:w-full"
            initial={{ opacity: 0.9 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="relative flex h-full w-full max-w-[min(100%,380px)] items-center justify-center overflow-hidden rounded-2xl shadow-[0_24px_56px_-24px_rgba(0,15,64,0.2)] ring-1 ring-slate-200/50 lg:max-w-[93%] lg:rounded-3xl"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <img
                src={HERO_IMAGE_SRC}
                alt="Professional handshake representing lender and dealer partnership"
                className="h-full w-full min-h-0 object-cover object-center"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinancePartnerHero;
