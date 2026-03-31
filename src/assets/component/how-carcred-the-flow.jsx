import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  TrendingUp,
  UserRound,
  ClipboardList,
  Files,
  Gauge,
  CircleDollarSign,
} from "lucide-react";

/** CarCred brand palette — gradient, deep teal, tint, near/ink black, white */
const theme = {
  gradientStart: "#26b29a",
  gradientEnd: "#32ae7a",
  deepTeal: "#1a9080",
  tealTint: "#aad8cc",
  nearBlack: "#111111",
  inkBlack: "#2a2a2b",
  white: "#ffffff",
  /** Flow path — ink black, readable on tint BG */
  pathStroke: "#2a2a2b",
  /** Section wash */
  pageBgTop: "#aad8cc",
  pageBgMid: "#d4ebe4",
  pageBgBottom: "#f0faf8",
};

/** Step rings / connectors: variations within brand teal */
const ACCENTS = [
  { main: theme.gradientStart, light: "rgba(170, 216, 204, 0.45)" },
  { main: theme.gradientEnd, light: "rgba(170, 216, 204, 0.5)" },
  { main: theme.deepTeal, light: "rgba(170, 216, 204, 0.42)" },
  { main: "#229e8a", light: "rgba(170, 216, 204, 0.48)" },
  { main: theme.gradientStart, light: "rgba(170, 216, 204, 0.4)" },
];

const easeOut = [0.22, 1, 0.36, 1];

const STEPS = [
  { title: "Enquiry", Icon: UserRound },
  { title: "Booking", Icon: ClipboardList },
  { title: "Structured File", Icon: Files },
  { title: "Faster Approval", Icon: Gauge },
  { title: "Faster Payout", Icon: CircleDollarSign },
];

/** Zigzag through five column centers (10% … 90%) — viewBox 0 0 500 200 */
const FLOW_PATH_D = "M 50 138 L 150 48 L 250 138 L 350 48 L 450 138";

/**
 * Manual position nudge for each numbered badge (step index 0–4).
 * +x → right, +y → down (pixels). Edit these to align numbers with the path.
 */
const NODE_OFFSET_DESKTOP = {
  0: { x: 0, y: 0 },
  1: { x: 0, y: 0 },
  2: { x: 0, y: 0 },
  3: { x: 0, y: 0 },
  4: { x: 0, y: 0 },
};

/** Same keys; used below `lg` in the vertical timeline */
const NODE_OFFSET_MOBILE = {
  0: { x: 0, y: 0 },
  1: { x: 0, y: 0 },
  2: { x: 0, y: 0 },
  3: { x: 0, y: 0 },
  4: { x: 0, y: 0 },
};

function getNodeOffset(map, index) {
  return map[index] ?? { x: 0, y: 0 };
}

function FlowNode({ index, accent, reduceMotion, offset = { x: 0, y: 0 } }) {
  const tx = offset.x;
  const ty = offset.y;

  return (
    <motion.div
      className="relative z-[2] flex shrink-0 items-center justify-center"
      initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.45, ease: easeOut, delay: index * 0.08 }}
    >
      <div
        className="flex h-[3.35rem] w-[3.35rem] items-center justify-center sm:h-[3.6rem] sm:w-[3.6rem]"
        style={{
          transform: tx !== 0 || ty !== 0 ? `translate(${tx}px, ${ty}px)` : undefined,
        }}
      >
        {/* Outer coloured ring → white gap → inner disc (reference-style double ring) */}
        <div
          className="flex h-full w-full items-center justify-center rounded-full p-[3px] shadow-md"
          style={{ backgroundColor: accent.main }}
          aria-hidden
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-[3px]">
            <div
              className="flex h-full w-full items-center justify-center rounded-full font-heading text-base font-bold text-white tabular-nums sm:text-lg"
              style={{ backgroundColor: accent.main }}
            >
              {index + 1}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Connector({ accent }) {
  return (
    <div
      className="mx-auto w-[3px] shrink-0 rounded-full"
      style={{
        background: `linear-gradient(180deg, ${accent.main} 0%, ${accent.main}aa 100%)`,
        minHeight: "3.25rem",
        boxShadow: `0 0 12px ${accent.main}33`,
      }}
      aria-hidden
    />
  );
}

function PhaseCard({ step, index, accent, cardAbove, reduceMotion }) {
  const PrimaryIcon = step.Icon;
  const borderAbove = index % 2 === 1;

  return (
    <motion.article
      className={`relative w-full max-w-none rounded-xl border border-[rgba(42,42,43,0.12)] bg-white px-5 py-5 shadow-[0_10px_32px_-14px_rgba(17,17,17,0.12)] sm:px-6 sm:py-6 ${
        borderAbove ? "border-t-[3px] border-l-[3px]" : "border-b-[3px] border-r-[3px]"
      }`}
      style={{
        borderTopColor: borderAbove ? accent.main : undefined,
        borderLeftColor: borderAbove ? accent.main : undefined,
        borderBottomColor: !borderAbove ? accent.main : undefined,
        borderRightColor: !borderAbove ? accent.main : undefined,
      }}
      initial={reduceMotion ? false : { opacity: 0, y: cardAbove ? -14 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: easeOut, delay: 0.06 + index * 0.07 }}
    >
      <div className="flex min-h-[5.5rem] flex-col items-center justify-center gap-3 text-center sm:min-h-[6.25rem]">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14"
          style={{ backgroundColor: accent.light, color: accent.main }}
        >
          <PrimaryIcon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.85} aria-hidden />
        </div>
        <h3
          className="font-heading text-sm font-bold uppercase leading-snug tracking-wide sm:text-base"
          style={{ color: theme.inkBlack }}
        >
          {step.title}
        </h3>
      </div>
    </motion.article>
  );
}

function DesktopFlow({ reduceMotion }) {
  return (
    <div className="relative mx-auto hidden h-[32rem] min-h-[32rem] w-full max-w-6xl lg:block xl:h-[34rem] xl:min-h-[34rem]">
      <svg
        className="pointer-events-none absolute left-0 right-0 top-[46%] z-0 h-[170px] w-full -translate-y-1/2 overflow-visible sm:h-[185px]"
        viewBox="0 0 500 200"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          d={FLOW_PATH_D}
          fill="none"
          stroke={theme.pathStroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
          whileInView={reduceMotion ? {} : { pathLength: 1, opacity: 0.92 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ pathLength: { duration: 1.35, ease: easeOut }, opacity: { duration: 0.4 } }}
        />
      </svg>

      <div className="relative z-1 grid h-full min-h-0 grid-cols-5 gap-2 px-1">
        {STEPS.map((step, i) => {
          const accent = ACCENTS[i % ACCENTS.length];
          const cardAbove = i % 2 === 1;
          return (
            <div
              key={step.title}
              className="relative flex min-w-0 flex-col items-center justify-center px-0.5"
            >
              {cardAbove ? (
                <>
                  <div className="flex min-h-0 w-full flex-1 flex-col items-stretch justify-end pb-2">
                    <PhaseCard
                      step={step}
                      index={i}
                      accent={accent}
                      cardAbove
                      reduceMotion={reduceMotion}
                    />
                  </div>
                  <Connector accent={accent} />
                  <FlowNode
                    index={i}
                    accent={accent}
                    reduceMotion={reduceMotion}
                    offset={getNodeOffset(NODE_OFFSET_DESKTOP, i)}
                  />
                  <div className="min-h-12 flex-1 shrink-0" aria-hidden />
                </>
              ) : (
                <>
                  <div className="min-h-12 flex-1 shrink-0" aria-hidden />
                  <FlowNode
                    index={i}
                    accent={accent}
                    reduceMotion={reduceMotion}
                    offset={getNodeOffset(NODE_OFFSET_DESKTOP, i)}
                  />
                  <Connector accent={accent} />
                  <div className="flex min-h-0 w-full flex-1 flex-col items-stretch justify-start pt-2">
                    <PhaseCard
                      step={step}
                      index={i}
                      accent={accent}
                      cardAbove={false}
                      reduceMotion={reduceMotion}
                    />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MobileFlow({ reduceMotion }) {
  return (
    <div className="relative space-y-0 lg:hidden">
      <motion.div
        className="pointer-events-none absolute bottom-6 left-[1.125rem] top-6 w-[3px] origin-top rounded-full"
        style={{
          backgroundColor: `${theme.inkBlack}55`,
          transformOrigin: "top center",
        }}
        initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-5% 0px" }}
        transition={{ duration: 1.15, ease: easeOut }}
        aria-hidden
      />

      {STEPS.map((step, i) => {
        const accent = ACCENTS[i % ACCENTS.length];
        const isLast = i === STEPS.length - 1;
        return (
          <div key={step.title} className="relative flex gap-3 pb-5 last:pb-0 sm:gap-4 sm:pb-6">
            <div className="relative z-[2] flex w-11 shrink-0 flex-col items-center pt-1 sm:w-12">
              <FlowNode
                index={i}
                accent={accent}
                reduceMotion={reduceMotion}
                offset={getNodeOffset(NODE_OFFSET_MOBILE, i)}
              />
              {!isLast && (
                <div
                  className="mt-3 min-h-[2rem] w-0.5 flex-1 rounded-full sm:min-h-[2.25rem]"
                  style={{ backgroundColor: `${theme.tealTint}cc` }}
                  aria-hidden
                />
              )}
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <PhaseCard
                step={step}
                index={i}
                accent={accent}
                cardAbove={i % 2 === 1}
                reduceMotion={reduceMotion}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HowCarCredTheFlow() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-carcred-flow"
      className="relative scroll-mt-28 overflow-hidden py-14 sm:py-16 md:py-20"
      style={{
        background: `linear-gradient(168deg, ${theme.pageBgTop} 0%, ${theme.pageBgMid} 38%, ${theme.pageBgBottom} 72%, ${theme.white} 100%)`,
        color: theme.inkBlack,
      }}
      aria-labelledby="how-carcred-the-flow-title"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-50"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 90% 60% at 15% 20%, ${theme.gradientStart}18, transparent 55%), radial-gradient(ellipse 80% 50% at 88% 35%, ${theme.gradientEnd}14, transparent 50%)`,
          }}
        />
        <div className="absolute -left-16 top-8 flex gap-1">
          {[0, 1, 2, 3].map((j) => (
            <div key={j} className="flex flex-col gap-1">
              {[
                "bg-[#26b29a]/35",
                "bg-[#32ae7a]/30",
                "bg-[#aad8cc]/70",
              ].map((c, k) => (
                <div key={k} className={`h-2 w-2 rotate-45 ${c}`} />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute -right-12 top-24 flex gap-1">
          {[0, 1, 2].map((j) => (
            <div key={j} className="flex flex-col gap-1">
              {[
                "bg-[#1a9080]/25",
                "bg-[#26b29a]/30",
                "bg-[#aad8cc]/65",
              ].map((c, k) => (
                <div key={k} className={`h-2 w-2 rotate-45 ${c}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[1] mx-auto w-full max-w-[min(100%,96rem)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <motion.header
          className="mb-10 md:mb-12"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: easeOut }}
        >
          <h2
            id="how-carcred-the-flow-title"
            className="font-heading text-2xl font-bold uppercase tracking-wide sm:text-3xl md:text-4xl"
            style={{ color: theme.nearBlack }}
          >
            How CarCred works
          </h2>
          <div
            className="mt-4 h-1 max-w-xs overflow-hidden rounded-full"
            style={{
              background: `linear-gradient(90deg, ${theme.gradientStart} 0%, ${theme.gradientEnd} 35%, ${theme.deepTeal} 68%, ${theme.gradientStart} 100%)`,
            }}
            aria-hidden
          />
          <p
            className="mt-5 max-w-3xl text-sm leading-relaxed sm:text-base"
            style={{ color: `${theme.inkBlack}cc` }}
          >
            CarCred offers an end-to-end dealer finance lifecycle—designed to deliver continuous value
            from first enquiry through payout.
          </p>
        </motion.header>

        <DesktopFlow reduceMotion={reduceMotion} />
        <MobileFlow reduceMotion={reduceMotion} />

        <motion.footer
          className="mx-auto mt-12 max-w-4xl text-center sm:mt-14"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: easeOut }}
        >
          <p
            className="text-sm italic leading-relaxed sm:text-base"
            style={{ color: `${theme.inkBlack}aa` }}
          >
            Lower TAT = Lower Interest Burden — and higher probability of customer retention.
          </p>
          <div
            className="mx-auto mt-8 h-px max-w-md sm:mt-10"
            style={{ backgroundColor: `${theme.tealTint}99` }}
            aria-hidden
          />
          <p
            className="mt-8 flex flex-col items-center justify-center gap-1.5 text-center text-sm font-semibold sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-2 sm:text-lg"
            style={{ color: theme.nearBlack }}
          >
            <span className="inline-flex items-center gap-2">
              <TrendingUp
                className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                style={{ color: theme.deepTeal }}
                strokeWidth={2.5}
                aria-hidden
              />
              <span>Complete Financing =</span>
            </span>
            <span
              className="bg-clip-text font-bold text-transparent [-webkit-background-clip:text]"
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.gradientStart}, ${theme.gradientEnd})`,
              }}
            >
              More Dealer Earnings
            </span>
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
