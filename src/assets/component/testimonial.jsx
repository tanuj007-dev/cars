import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { SiKia, SiMg, SiTata } from "react-icons/si";

const testimonials = [
  {
    id: "kia-raipur",
    Logo: SiKia,
    label: "Kia Dealer, Raipur",
    role: "Chief Executive Officer",
    org: "Kia Dealership",
    location: "Raipur, Chhattisgarh",
    initials: "KR",
    quote:
      "Our sales managers used to spend 2–3 hours per customer just on financing paperwork. With CarCred, that's down to under 30 minutes. The dashboard shows us exactly where each deal stands — pending docs, lender status, approval timelines — all in one place. We've seen a noticeable jump in same-day conversions since we onboarded. For a high-volume dealership like ours, that directly hits the bottom line.",
    author: "CEO, Kia Dealership, Raipur",
  },
  {
    id: "tata-raipur",
    Logo: SiTata,
    label: "Tata Dealer, Raipur",
    role: "Chief Executive Officer",
    org: "Tata Dealership",
    location: "Raipur, Chhattisgarh",
    initials: "TR",
    quote:
      "What I appreciate most is what CarCred does for the customer experience. Earlier, buyers would come in excited about a car and leave frustrated with the loan process. Now the financing conversation feels as smooth as the test drive. Approvals are faster, the customer gets real-time updates, and my team isn't chasing banks anymore. Our CSI scores have improved and I genuinely believe CarCred is a part of that.",
    author: "CEO, Tata Dealership, Raipur",
  },
  {
    id: "mg-bilaspur",
    Logo: SiMg,
    label: "MG Dealer, Bilaspur",
    role: "Chief Executive Officer",
    org: "MG Dealership",
    location: "Bilaspur, Chhattisgarh",
    initials: "MB",
    quote:
      "Running a dealership in Bilaspur means our customers often come from smaller towns with varied credit profiles. CarCred's multi-lender model has been a game-changer — we're getting approvals for customers we would have lost earlier. The dashboard gives my finance manager visibility across every active case without making a single phone call. Our loan disbursement rate is up, and so is our profitability per unit.",
    author: "CEO, MG Dealership, Bilaspur",
  },
];

function StarRow() {
  return (
    <div className="flex gap-0.5 text-amber-400/95" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
      ))}
    </div>
  );
}

function TestimonialSlide({ item, layout = "marquee" }) {
  const { Logo } = item;
  const widthClass =
    layout === "grid"
      ? "w-full min-w-0"
      : "w-[min(100vw-2.5rem,26rem)] shrink-0 sm:w-[min(100vw-3rem,28rem)] md:w-120";
  return (
    <article
      className={`${widthClass} group relative overflow-hidden rounded-3xl border border-white/12 bg-linear-to-b from-zinc-800/90 to-zinc-900/95 p-0 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.06)_inset] backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:border-teal-400/25 hover:shadow-[0_28px_72px_-24px_rgba(38,178,154,0.15),0_0_0_1px_rgba(38,178,154,0.12)_inset] sm:rounded-[1.75rem]`}
      aria-label={`Testimonial: ${item.label}`}
    >
      <div
        className="h-1 w-full bg-linear-to-r from-[#26b29a] via-[#32ae7a] to-[#26b29a] opacity-90"
        aria-hidden
      />
      <div className="relative px-6 pb-7 pt-6 sm:px-7 sm:pb-8 sm:pt-7">
        <span
          className="pointer-events-none absolute right-5 top-4 font-heading text-[4.5rem] font-bold leading-none text-white/4 transition-colors duration-300 group-hover:text-[#26b29a]/[0.07] sm:right-6 sm:text-[5rem]"
          aria-hidden
        >
          &ldquo;
        </span>

        <div className="relative mb-5 flex flex-wrap items-start justify-between gap-4">
          <div className="rounded-xl bg-white px-3.5 py-2.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <Logo className="h-7 w-auto max-w-28 shrink-0 text-zinc-900 sm:h-8" aria-hidden />
          </div>
          <div className="flex flex-col items-end gap-1.5 sm:gap-2">
            <StarRow />
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-400">
              Dealer partner
            </span>
          </div>
        </div>

        <p className="relative mb-3 flex items-center gap-1.5 text-[0.7rem] font-medium text-zinc-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#26b29a]/80" strokeWidth={2} aria-hidden />
          <span>{item.location}</span>
        </p>
        <p className="relative mb-4 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#26b29a]/90">
          {item.label}
        </p>

        <blockquote className="relative text-[0.9375rem] leading-[1.65] text-zinc-100/95 sm:text-base sm:leading-relaxed">
          <span className="sr-only">Quote: </span>
          {item.quote}
        </blockquote>

        <footer className="relative mt-6 flex gap-3 border-t border-white/8 pt-5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#26b29a]/25 to-[#1a9080]/20 text-sm font-bold tracking-tight text-[#aad8cc] ring-2 ring-white/10 sm:h-12 sm:w-12 sm:text-base"
            aria-hidden
          >
            {item.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">{item.role}</p>
            <p className="mt-0.5 text-sm text-zinc-400">
              {item.org}
              <span className="text-zinc-600"> · </span>
              {item.location.split(",")[0].trim()}
            </p>
            <p className="sr-only">{item.author}</p>
          </div>
        </footer>
      </div>
    </article>
  );
}

const Testimonials = () => {
  const reduceMotion = useReducedMotion();
  const loopSlides = [...testimonials, ...testimonials];

  return (
    <section
      className="relative overflow-hidden bg-zinc-950 py-16 sm:py-20 md:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(38,178,154,0.14),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_50%,rgba(50,174,122,0.06),transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#26b29a]/90 sm:text-sm">
            Testimonials
          </p>
          <h2 id="testimonials-heading" className="text-white">
            What dealers say
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Straight from showroom leadership — finance ops, customer experience, and outcomes on the ground in
            Chhattisgarh.
          </p>
        </motion.div>

        {reduceMotion ? (
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
            {testimonials.map((item) => (
              <TestimonialSlide key={item.id} item={item} layout="grid" />
            ))}
          </div>
        ) : null}
      </div>

      {!reduceMotion ? (
        <>
          <div
            className="relative"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            }}
          >
            <div className="testimonial-marquee-track flex w-max gap-5 pr-5 sm:gap-6 sm:pr-6 md:gap-8 md:pr-8">
              {loopSlides.map((item, idx) => (
                <TestimonialSlide key={`${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>

          <style>{`
            @keyframes testimonial-marquee {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .testimonial-marquee-track {
              animation: testimonial-marquee 60s linear infinite;
            }
            .testimonial-marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>
        </>
      ) : null}
    </section>
  );
};

export default Testimonials;
