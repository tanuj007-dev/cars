import React from "react";
import { motion } from "framer-motion";
import { GitBranch, FileCheck2, Zap, ShieldCheck } from "lucide-react";

const GRADIENT_START = "#26b29a";
const GRADIENT_END = "#32ae7a";
const TEAL_TINT = "#aad8cc";
const INK_BLACK = "#2a2a2b";
const NEAR_BLACK = "#111111";
const WHITE = "#ffffff";

const benefits = [
  {
    title: "Assured Business Flow",
    desc: "Consistent deal volume instead of unpredictable walk-ins.",
    Icon: GitBranch,
  },
  {
    title: "Pre-Qualified Files",
    desc: "Verified docs, CIBIL checks, structured cases — ready to approve.",
    Icon: FileCheck2,
  },
  {
    title: "Faster Processing",
    desc: "Reduced time on scrutiny and follow-ups.",
    Icon: Zap,
  },
  {
    title: "Risk Mitigation",
    desc: "Structured inputs reduce underwriting errors and fraud exposure.",
    Icon: ShieldCheck,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FinancePartnerLendersGet() {
  return (
    <section
      className="relative overflow-hidden border-t py-14 md:py-16 lg:py-20"
      style={{
        backgroundColor: WHITE,
        borderColor: `${TEAL_TINT}55`,
      }}
    >
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: `linear-gradient(135deg, ${TEAL_TINT}, transparent)` }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <motion.header
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="mx-auto mb-4 h-1 w-12 rounded-full sm:mb-5 sm:w-14"
            style={{
              background: `linear-gradient(90deg, ${GRADIENT_START}, ${GRADIENT_END})`,
            }}
            aria-hidden
          />
          <h2 style={{ color: NEAR_BLACK }}>
            What Lenders Get
          </h2>
          <p
            className="mt-3 text-base leading-relaxed sm:mt-4 sm:text-lg"
            style={{ color: `${INK_BLACK}b0` }}
          >
            Four outcomes when the channel is organised before it reaches your underwriters.
          </p>
        </motion.header>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-7"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {benefits.map(({ title, desc, Icon }) => (
            <motion.article
              key={title}
              variants={cardVariants}
              className="group relative flex flex-col rounded-2xl border border-[#aad8cc]/35 bg-[#f2faf8]/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#26b29a]/35 hover:shadow-[0_20px_48px_-24px_rgba(38,178,154,0.2)] sm:p-7"
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-[1.04]"
                style={{
                  background: `linear-gradient(145deg, ${GRADIENT_START}, ${GRADIENT_END})`,
                  boxShadow: `0 12px 28px -10px ${GRADIENT_START}77`,
                }}
              >
                <Icon className="h-7 w-7" strokeWidth={1.65} aria-hidden />
              </div>
              <h3
                className="font-heading text-lg font-bold leading-snug tracking-tight sm:text-xl"
                style={{ color: GRADIENT_START }}
              >
                {title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed tracking-wide text-[#2a2a2b]/78 sm:text-base">
                {desc}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
