import React from "react";
import { motion } from "framer-motion";
import { DoorOpen, Handshake, MonitorSmartphone, UsersRound } from "lucide-react";

const GRADIENT_START = "#26b29a";
const GRADIENT_END = "#32ae7a";
const TEAL_TINT = "#aad8cc";
const INK_BLACK = "#2a2a2b";
const NEAR_BLACK = "#111111";
const WHITE = "#ffffff";
const LIGHT_BG = "#f2faf8";

const lanes = [
  {
    title: "Walk-in",
    desc: "Showroom traffic and in-person applications, captured at the desk.",
    Icon: DoorOpen,
  },
  {
    title: "Dealer Assisted",
    desc: "F&I-led journeys with structured files from the dealer floor.",
    Icon: Handshake,
  },
  {
    title: "Digital Direct",
    desc: "Online and remote flows with consistent data into one pipe.",
    Icon: MonitorSmartphone,
  },
  {
    title: "DSA / Agent",
    desc: "Partner-sourced leads normalised into the same credit path.",
    Icon: UsersRound,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const layerVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
};

const quoteVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
};

export default function FinancePartnerEcosystem() {
  return (
    <section
      className="relative overflow-hidden border-t py-14 md:py-16 lg:py-20"
      style={{
        backgroundColor: LIGHT_BG,
        borderColor: `${TEAL_TINT}66`,
      }}
    >
      <div
        className="pointer-events-none absolute -right-32 top-20 h-64 w-64 rounded-full opacity-40 blur-3xl"
        style={{ background: `linear-gradient(135deg, ${TEAL_TINT}, transparent)` }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <motion.header
          className="mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="mb-4 h-1 w-12 rounded-full sm:mb-5 sm:w-14"
            style={{
              background: `linear-gradient(90deg, ${GRADIENT_START}, ${GRADIENT_END})`,
            }}
            aria-hidden
          />
          <h2 style={{ color: NEAR_BLACK }}>
            Where CarCred Sits in the Ecosystem
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed sm:mt-4 md:text-lg" style={{ color: `${INK_BLACK}b8` }}>
            Every acquisition lane feeds one organised layer—so you see volume, risk, and turnaround in
            one place.
          </p>
        </motion.header>

        <motion.div
          className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {lanes.map(({ title, desc, Icon }) => (
            <motion.article
              key={title}
              variants={cardVariants}
              className="relative flex flex-col rounded-2xl p-6 shadow-md ring-1 ring-[#aad8cc]/45 transition-shadow duration-300 hover:shadow-lg sm:p-7"
              style={{
                backgroundColor: WHITE,
                boxShadow: "0 16px 40px -24px rgba(17,17,17,0.12)",
              }}
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${GRADIENT_START}, ${GRADIENT_END})`,
                  boxShadow: `0 10px 24px -8px ${GRADIENT_START}66`,
                }}
              >
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </div>
              <h3
                className="font-heading text-lg font-bold tracking-tight sm:text-xl"
                style={{ color: INK_BLACK }}
              >
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#2a2a2b]/75">{desc}</p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto mt-8 max-w-5xl rounded-2xl px-5 py-5 text-center shadow-xl sm:mt-10 sm:px-8 sm:py-6 md:py-7"
          style={{
            background: `linear-gradient(100deg, ${GRADIENT_START}, ${GRADIENT_END})`,
            boxShadow: `0 20px 50px -20px ${GRADIENT_START}88, 0 12px 32px -16px rgba(0,0,0,0.2)`,
          }}
          variants={layerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
        >
          <p className="font-heading text-base font-bold leading-snug text-white sm:text-lg md:text-xl">
            CarCred — Organised Aggregation Layer
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            One intake, one file structure, one view of the funnel—across every channel above.
          </p>
        </motion.div>

      
      </div>
    </section>
  );
}
