import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Target, Rocket, Lightbulb } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1];

/** CarCred palette: gradient start/end, deep teal, ink */
const BRAND = {
  gradientStart: "#26b29a",
  gradientEnd: "#32ae7a",
  deepTeal: "#1a9080",
  ink: "#2a2a2b",
};

const THEME = {
  /** Teal-green wash behind content (brand mint → deeper teal) */
  sectionGradient:
    "linear-gradient(155deg, #e8f6f3 0%, #c5e8df 42%, #8fd4c4 78%, #5ecfb8 100%)",
  /** Fallback / legacy flat tone */
  sectionBg: "#f4f9f8",
  /** Light glass cards — icon ring + icon fill */
  cardIconRing: BRAND.gradientStart,
  cardIconColor: BRAND.deepTeal,
  cardTitle: BRAND.ink,
  cardBody: "rgba(42, 42, 43, 0.82)",
  sectionHeading: BRAND.ink,
};

const cards = [
  {
    key: "mission",
    title: "MISSION",
    Icon: Target,
    body:
      "Give every dealer a single, reliable path from enquiry to payout — fewer calls, clearer status, and finance income that stays in the showroom.",
  },
  {
    key: "vision",
    title: "VISION",
    Icon: Rocket,
    body:
      "Become the operating layer auto finance runs on in India: fast for customers, fair for lenders, and built for how real dealer floors work.",
  },
  {
    key: "values",
    title: "VALUES",
    Icon: Lightbulb,
    body:
      "Speed without corner-cutting, transparency with partners, and product decisions grounded in years on the floor — not slide decks.",
  },
];

export default function WhoWeAreMissionInfographic() {
  const reduceMotion = useReducedMotion();
  const cardHidden = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 };
  const cardVisible = { opacity: 1, y: 0 };
  const enter = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const enterDone = { opacity: 1, y: 0 };

  return (
    <section
      className="relative overflow-hidden py-14 sm:py-16 md:py-20 lg:py-24"
      style={{
        backgroundColor: THEME.sectionBg,
        backgroundImage: THEME.sectionGradient,
      }}
      aria-labelledby="mission-infographic-heading"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <motion.div
          className="mb-10 text-center md:mb-12 lg:mb-14"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px", amount: 0.3 }}
          transition={{ duration: 0.65, ease: easeOut }}
        >
          <h3
            id="mission-infographic-heading"
            className="font-heading text-2xl font-bold uppercase tracking-[0.14em] sm:text-3xl md:text-4xl"
            style={{ color: THEME.sectionHeading }}
          >
            OUR MISSION
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
          {cards.map((card, index) => {
            const Icon = card.Icon;
            return (
              <motion.article
                key={card.key}
                className="flex flex-col rounded-2xl border border-white/70 bg-white/75 px-5 pb-7 pt-8 text-center shadow-[0_16px_40px_-18px_rgba(26,144,128,0.18)] backdrop-blur-xl backdrop-saturate-150 ring-1 ring-inset ring-black/4 transition-[border-color,box-shadow,background-color] duration-300 hover:border-white hover:bg-white/90 hover:shadow-[0_20px_48px_-16px_rgba(26,144,128,0.22)] sm:px-6 sm:pb-8 sm:pt-9 md:min-h-76 lg:min-h-80 lg:px-7"
                initial={cardHidden}
                whileInView={cardVisible}
                viewport={{ once: true, margin: "-40px", amount: 0.2 }}
                transition={{ duration: 0.6, ease: easeOut, delay: index * 0.08 }}
              >
                <div
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white/90 shadow-sm backdrop-blur-sm sm:h-16 sm:w-16"
                  style={{ borderColor: THEME.cardIconRing, color: THEME.cardIconColor }}
                >
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.5} aria-hidden />
                </div>
                <h4
                  className="mt-5 font-heading text-lg font-bold uppercase tracking-[0.2em] sm:mt-6 sm:text-xl"
                  style={{ color: THEME.cardTitle }}
                >
                  {card.title}
                </h4>
                <p
                  className="mt-3 text-sm leading-relaxed sm:mt-4 sm:text-[0.9375rem] sm:leading-relaxed lg:text-[0.9375rem]"
                  style={{ color: THEME.cardBody }}
                >
                  {card.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
