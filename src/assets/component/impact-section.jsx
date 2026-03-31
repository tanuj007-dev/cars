import React from "react";
import { motion } from "framer-motion";
import {
  Landmark,
  ShoppingBag,
  BadgePercent,
  Gauge,
  ArrowRight,
} from "lucide-react";

/** Align with dealer-flow-section brand palette */
const GRADIENT_START = "#26b29a";
const GRADIENT_END = "#32ae7a";
const TEAL_TINT = "#aad8cc";
const INK_BLACK = "#2a2a2b";
const NEAR_BLACK = "#111111";
const WHITE = "#ffffff";
/** Light section surface (stays bright, slight teal warmth) */
const LIGHT_BG = "#f2faf8";

const streams = [
  {
    title: "Finance Income",
    desc: "Higher in-house penetration. More cases approved at full value.",
    Icon: Landmark,
  },
  {
    title: "Accessories",
    desc: "Fully funded customers have more to spend. Upsell unlocked.",
    Icon: ShoppingBag,
  },
  {
    title: "VAP Margin",
    desc: "Extended funding enables value-added product sales.",
    Icon: BadgePercent,
  },
  {
    title: "Inventory Turns",
    desc: "Faster TAT = faster retail. Less interest cost per unit.",
    Icon: Gauge,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const ImpactSection = () => {
  return (
    <section
      className="border-t py-16 md:py-20 lg:py-24"
      style={{
        backgroundColor: LIGHT_BG,
        borderColor: `${TEAL_TINT}66`,
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <motion.header
          className="mb-12 md:mb-14 lg:mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="mb-4 h-1 w-12 rounded-full sm:mb-5 sm:w-14"
            style={{
              background: `linear-gradient(90deg, ${GRADIENT_START}, ${GRADIENT_END})`,
            }}
            aria-hidden
          />
          <h2 style={{ color: NEAR_BLACK }}>
            Impact Across Income Streams
          </h2>
          <p
            className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg"
            style={{ color: `${INK_BLACK}b8` }}
          >
            Four pillars—finance income, accessories, VAP margin, and inventory turns—strengthen when
            every deal is funded end to end.
          </p>
        </motion.header>

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {streams.map(({ title, desc, Icon }) => (
            <motion.article
              key={title}
              variants={cardVariants}
              className="flex h-full flex-col rounded-3xl p-7 text-left shadow-[0_20px_50px_-28px_rgba(17,17,17,0.12)] ring-1 ring-[#aad8cc]/45 transition-shadow duration-300 hover:shadow-[0_24px_56px_-24px_rgba(38,178,154,0.2)] sm:p-8"
              style={{
                backgroundColor: WHITE,
                boxShadow: "0 20px 50px -28px rgba(17,17,17,0.12)",
              }}
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${GRADIENT_START}, ${GRADIENT_END})`,
                  boxShadow: `0 12px 28px -8px ${GRADIENT_START}55`,
                }}
              >
                <Icon className="h-7 w-7" strokeWidth={1.65} aria-hidden />
              </div>
              <h3
                className="font-heading text-lg font-bold tracking-tight sm:text-xl"
                style={{ color: INK_BLACK }}
              >
                {title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#2a2a2b]/75 sm:text-[15px]">
                {desc}
              </p>
              <a
                href="#closing-cta"
                className="group mt-8 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#1a9080] transition-colors hover:text-[#26b29a]"
              >
                Explore
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                  aria-hidden
                />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;
