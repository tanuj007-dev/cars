import React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

const TEAL = "#26B29A";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function LoanAmountChart() {
  return (
    <svg
      viewBox="0 0 220 102"
      className="h-[5.25rem] w-[11.5rem] shrink-0 sm:h-[5.75rem] sm:w-[12.5rem]"
      role="img"
      aria-label="Illustrative comparison: ten lakh loan versus twelve lakh with full funding"
    >
      <line x1="36" y1="78" x2="196" y2="78" stroke="#d1d5db" strokeWidth="1" />
      <text x="36" y="94" fill="#9ca3af" style={{ fontSize: 9 }}>
        ₹0
      </text>
      <text x="148" y="94" fill="#9ca3af" style={{ fontSize: 9 }}>
        ₹12L
      </text>
      <rect x="52" y="34" width="44" height="44" rx="5" fill="#fecaca" opacity="0.95" />
      <text x="74" y="28" textAnchor="middle" fill="#dc2626" style={{ fontSize: 11, fontWeight: 700 }}>
        ₹10L
      </text>
      <rect x="124" y="22" width="44" height="56" rx="5" fill={TEAL} opacity="0.95" />
      <text x="146" y="16" textAnchor="middle" fill="#0f766e" style={{ fontSize: 11, fontWeight: 700 }}>
        ₹12L
      </text>
      <text
        x="74"
        y="100"
        textAnchor="middle"
        fill="rgba(220,38,38,0.8)"
        style={{ fontSize: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}
      >
        Without
      </text>
      <text
        x="146"
        y="100"
        textAnchor="middle"
        fill={TEAL}
        style={{ fontSize: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}
      >
        CarCred
      </text>
    </svg>
  );
}

function CardMicroBars({ variant }) {
  const isLow = variant === "low";
  return (
    <svg viewBox="0 0 200 72" className="mb-5 h-16 w-full" aria-hidden>
      {isLow ? (
        <>
          <rect x="8" y="40" width="36" height="24" rx="4" fill="#fecaca" opacity="0.85" />
          <rect x="52" y="48" width="36" height="16" rx="4" fill="#fecaca" opacity="0.55" />
          <rect x="96" y="52" width="36" height="12" rx="4" fill="#fecaca" opacity="0.35" />
          <text
            x="8"
            y="30"
            fill="rgba(239,68,68,0.85)"
            style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}
          >
            Attach + VAP compressed
          </text>
        </>
      ) : (
        <>
          <rect x="8" y="16" width="36" height="48" rx="4" fill={TEAL} opacity="0.35" />
          <rect x="52" y="28" width="36" height="36" rx="4" fill={TEAL} opacity="0.55" />
          <rect x="96" y="20" width="36" height="44" rx="4" fill={TEAL} opacity="0.9" />
          <rect x="140" y="24" width="36" height="40" rx="4" fill="#0d9488" opacity="0.75" />
          <text
            x="8"
            y="12"
            fill={TEAL}
            style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}
          >
            Full ticket + upsell runway
          </text>
        </>
      )}
    </svg>
  );
}

function MarginTrendSvg() {
  return (
    <svg viewBox="0 0 112 36" className="h-9 w-28 shrink-0 sm:h-10 sm:w-32" aria-hidden>
      <defs>
        <linearGradient id="hce-margin-trend" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#26B29A" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M 6 26 L 32 24 L 58 18 L 84 10 L 106 4"
        fill="none"
        stroke="url(#hce-margin-trend)"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="106" cy="4" r="3.5" fill="#26B29A" />
    </svg>
  );
}

function MetricChip({ icon: Icon, title, value, variant }) {
  const styles =
    variant === "teal"
      ? "border-[#26B29A]/25 bg-white shadow-sm"
      : variant === "red"
        ? "border-red-100 bg-white shadow-sm"
        : "border-gray-200 bg-white shadow-sm";
  const iconWrap =
    variant === "teal"
      ? "bg-[#26B29A]/12 text-[#26B29A]"
      : variant === "red"
        ? "bg-red-50 text-red-500"
        : "bg-gray-100 text-gray-600";

  return (
    <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 ${styles}`}>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconWrap}`}>
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{title}</p>
        <p className="font-heading mt-0.5 text-sm font-bold text-[#111]">{value}</p>
      </div>
    </div>
  );
}

/**
 * Animated “More finance = more earnings” block for How CarCred Works page.
 */
export default function HowCarCredWorksEarnings() {
  return (
    <section
      className="relative overflow-hidden bg-[#F0F4F8] px-4 py-14 sm:px-6 sm:py-16 md:py-20 lg:px-12 lg:py-24"
      aria-labelledby="how-carcred-earnings-title"
    >
      <div
        className="pointer-events-none absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-[#26B29A]/[0.07] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[#000F40]/[0.04] blur-3xl"
        aria-hidden
      />

      <motion.div
        className="relative mx-auto max-w-7xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px", amount: 0.12 }}
      >
        <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3 sm:mb-10">
          <motion.div
            className="h-8 w-[3px] origin-top rounded-full bg-[#26B29A]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden
          />
          <h2 id="how-carcred-earnings-title" className="font-heading text-[#111]">
            More Finance = More Dealer Earnings
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {[
            {
              icon: TrendingDown,
              title: "Without full funding",
              value: "Ticket & attach capped",
              variant: "red",
            },
            {
              icon: TrendingUp,
              title: "With CarCred",
              value: "Higher structured ticket",
              variant: "teal",
            },
            {
              icon: Wallet,
              title: "Dealer economics",
              value: "Accessories + VAP unlocked",
              variant: "neutral",
            },
          ].map((chip) => (
            <motion.div key={chip.title} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
              <MetricChip {...chip} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid overflow-hidden rounded-3xl border border-gray-200/90 shadow-[0_20px_50px_-28px_rgba(0,15,64,0.12)] md:grid-cols-2"
        >
          <motion.div
            whileHover={{ y: -3, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
            className="relative bg-[#FFF5F5] p-7 sm:p-9 md:p-10"
          >
            <div className="absolute right-5 top-5 opacity-30 sm:right-6 sm:top-6">
              <AlertCircle size={34} className="text-red-500 sm:h-9 sm:w-9" aria-hidden />
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-red-500">
              Without Full Funding
            </p>
            <h3 className="font-heading mb-2 text-3xl font-light sm:text-4xl md:text-5xl">
              ₹10L <span className="text-base font-normal text-gray-500">loan</span>
            </h3>
            <p className="mb-4 text-xs font-medium text-red-600/80 sm:mb-5">Illustrative ticket ceiling</p>
            <CardMicroBars variant="low" />
            <div className="border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-600 sm:pt-6">
              Limited upsell. No accessories. No VAP margin.
              <span className="mt-3 block text-xs italic text-red-400">
                Higher drop-offs due to funding gaps.
              </span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
            className="relative bg-[#F0FDF9] p-7 sm:p-9 md:p-10"
          >
            <div className="absolute left-0 top-0 h-[2px] w-full bg-[#26B29A]" aria-hidden />
            <div className="absolute right-5 top-5 sm:right-6 sm:top-6">
              <CheckCircle2 size={34} className="text-[#26B29A] sm:h-9 sm:w-9" aria-hidden />
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#26B29A]">
              With CarCred
            </p>
            <h3 className="font-heading mb-2 text-3xl font-bold sm:text-4xl md:text-5xl">
              ₹12L <span className="text-base font-semibold text-[#26B29A]/70">loan</span>
            </h3>
            <p className="mb-4 text-xs font-medium text-[#26B29A]/90 sm:mb-5">
              Illustrative structured ticket
            </p>
            <CardMicroBars variant="high" />
            <div className="border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-700 sm:pt-6">
              Model upgrade possible. Accessories + VAP margin unlocked.
              <span className="mt-3 block text-xs font-semibold uppercase tracking-widest text-[#26B29A]">
                Revenue Maxed
              </span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-5 md:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0 max-w-[20rem]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#26B29A] sm:text-[11px]">
                Snapshot
              </p>
              <h3 className="font-heading mt-1 text-base font-semibold tracking-tight text-[#111] sm:text-lg">
                More headroom on the same file
              </h3>
              <p className="mt-1.5 text-xs leading-snug text-gray-600 sm:text-[13px] sm:leading-relaxed">
                When structuring runs enquiry → payout, the ticket has room to breathe—unlike stopping
                at a partial approval on the same customer file.
              </p>
              <p className="mt-2 text-[10px] leading-snug text-gray-400">Figures shown are illustrative.</p>
            </div>
            <div className="flex flex-wrap items-end justify-center gap-4 sm:justify-end sm:gap-5">
              <LoanAmountChart />
              <div className="flex flex-col items-center gap-1 border-t border-gray-100 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                  Dealer margin path
                </span>
                <MarginTrendSvg />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
