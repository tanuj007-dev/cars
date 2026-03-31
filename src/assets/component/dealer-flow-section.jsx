import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  ClipboardCheck,
  FileStack,
  Zap,
  Banknote,
  TrendingUp,
} from "lucide-react";

/** Brand palette */
const GRADIENT_START = "#26b29a";
const GRADIENT_END = "#32ae7a";
const DEEP_TEAL = "#1a9080";
const TEAL_TINT = "#aad8cc";
const NEAR_BLACK = "#111111";
const INK_BLACK = "#2a2a2b";
const WHITE = "#ffffff";

const steps = [
  {
    step: 1,
    title: "Enquiry",
    body: "Capture customer interest and initiate the financing process.",
    Icon: MessageSquare,
  },
  {
    step: 2,
    title: "Booking",
    body: "Secure booking with structured deal information.",
    Icon: ClipboardCheck,
  },
  {
    step: 3,
    title: "Structured File",
    body: "Single clean file sent to multiple lenders instantly.",
    Icon: FileStack,
  },
  {
    step: 4,
    title: "Faster Approval",
    body: "Faster approvals with optimized lender matching.",
    Icon: Zap,
  },
  {
    step: 5,
    title: "Faster Payout",
    body: "Quick disbursement and higher deal closure.",
    Icon: Banknote,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function DealerFlowSection() {
  return (
    <section
      className="relative overflow-hidden py-10 text-white sm:py-12 md:py-14 lg:py-16"
      style={{ backgroundColor: NEAR_BLACK }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#26b29a]/[0.12] via-transparent to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          className="mb-6 md:mb-7 lg:mb-8"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
        >
          <span
            className="inline-block rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-sm sm:text-[11px]"
            style={{
              borderColor: `${TEAL_TINT}55`,
              backgroundColor: `${INK_BLACK}cc`,
              color: WHITE,
            }}
          >
            How CarCred works
          </span>
          <h2 className="mt-3 sm:mt-3.5" style={{ color: WHITE }}>
            The Flow
          </h2>
          <p
            className="mt-2 max-w-2xl text-sm leading-snug md:text-[15px]"
            style={{ color: `${TEAL_TINT}dd` }}
          >
            CarCred offers an end-to-end dealer finance lifecycle—designed to deliver continuous value
            from first enquiry through payout.
          </p>
        </motion.div>

        <div className="relative mb-6 md:mb-7 lg:py-5">
          <div
            className="pointer-events-none absolute left-[0.5%] right-[0.5%] top-1/2 z-0 hidden h-px -translate-y-1/2 lg:block"
            style={{
              background: `linear-gradient(90deg, transparent, ${TEAL_TINT}66, transparent)`,
            }}
            aria-hidden
          />

          <div className="relative z-10 mx-auto max-w-lg lg:mx-0 lg:max-w-none">
            <div
              className="pointer-events-none absolute bottom-20 left-[13px] top-9 w-px sm:bottom-24 sm:left-[15px] lg:hidden"
              style={{ backgroundColor: `${TEAL_TINT}40` }}
              aria-hidden
            />

            <div className="flex flex-col lg:flex-row lg:items-stretch">
              {steps.map((s, i) => {
                const StepIcon = s.Icon;
                return (
                <div
                  key={s.step}
                  className="mb-6 last:mb-0 sm:mb-7 lg:mb-0 lg:contents"
                >
                  <div className="flex gap-2.5 sm:gap-3 lg:contents">
                    <div className="flex w-6 shrink-0 flex-col items-center pt-7 sm:w-7 lg:hidden">
                      <div
                        className="relative z-20 h-2 w-2 shrink-0 rounded-full shadow-[0_0_0_4px_#111111] sm:h-2.5 sm:w-2.5 sm:shadow-[0_0_0_5px_#111111]"
                        style={{
                          background: `linear-gradient(135deg, ${GRADIENT_START}, ${GRADIENT_END})`,
                        }}
                        aria-hidden
                      />
                    </div>

                    <motion.article
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-16px" }}
                      className="group relative flex min-h-0 min-w-0 flex-1 flex-col rounded-2xl p-5 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.55)] ring-1 ring-[#aad8cc]/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_-20px_rgba(38,178,154,0.2),0_20px_50px_-22px_rgba(0,0,0,0.45)] sm:p-6 lg:min-h-0 lg:rounded-2xl lg:p-5 xl:p-6"
                      style={{
                        backgroundColor: WHITE,
                        color: INK_BLACK,
                      }}
                    >
                      <div
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:right-5 sm:top-5 sm:h-11 sm:w-11"
                        style={{
                          backgroundColor: TEAL_TINT,
                          color: DEEP_TEAL,
                          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 1px ${TEAL_TINT}`,
                        }}
                        aria-hidden
                      >
                        <StepIcon
                          className="h-[1.15rem] w-[1.15rem] sm:h-5 sm:w-5"
                          strokeWidth={1.85}
                        />
                      </div>

                      <p
                        className="font-heading max-w-[65%] bg-gradient-to-r from-[#26b29a] to-[#32ae7a] bg-clip-text text-[10px] font-bold uppercase tracking-wide text-transparent sm:max-w-[70%] sm:text-[11px]"
                      >
                        Step {s.step}
                      </p>
                      <h3
                        className="font-heading mt-1.5 max-w-[calc(100%-3.5rem)] pr-1 text-base font-bold leading-tight tracking-tight sm:max-w-[calc(100%-4rem)] sm:text-lg lg:text-base xl:text-[1.05rem]"
                        style={{ color: INK_BLACK }}
                      >
                        {s.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-snug text-[#2a2a2b]/75 sm:text-sm">
                        {s.body}
                      </p>
                    </motion.article>
                  </div>

                  {i < steps.length - 1 && (
                    <div
                      className="hidden shrink-0 items-center justify-center self-center lg:flex lg:w-4 xl:w-5"
                      aria-hidden
                    >
                      <div
                        className="relative z-20 h-2 w-2 rounded-full shadow-[0_0_0_5px_#111111]"
                        style={{
                          background: `linear-gradient(135deg, ${GRADIENT_START}, ${GRADIENT_END})`,
                        }}
                      />
                    </div>
                  )}
                </div>
              );
              })}
            </div>
          </div>
        </div>

        <motion.p
          className="mb-5 text-center text-xs italic leading-snug sm:text-sm md:mb-6"
          style={{ color: `${TEAL_TINT}aa` }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.35 }}
        >
          Lower TAT = Lower Interest Burden — and higher probability of customer retention.
        </motion.p>

        <motion.div
          className="mx-auto max-w-3xl border-t pt-8 text-center sm:pt-10"
          style={{ borderColor: `${TEAL_TINT}33` }}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <TrendingUp
              className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
              strokeWidth={2}
              style={{ color: GRADIENT_START }}
              aria-hidden
            />
            <p
              className="font-heading text-lg font-bold leading-snug tracking-tight sm:text-left sm:text-xl md:text-2xl"
              style={{ color: WHITE }}
            >
              Complete Financing ={" "}
              <span
                className="bg-gradient-to-r from-[#26b29a] to-[#32ae7a] bg-clip-text text-transparent"
              >
                More Dealer Earnings
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
