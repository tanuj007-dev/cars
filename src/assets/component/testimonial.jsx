import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Volume2,
  VolumeX,
  Timer,
  FileStack,
  TrendingUp,
} from "lucide-react";

import dealerStoryVideo from "../Car-Dealership-Sales-And-Man-With-Woman-On-Tablet-2026-01-22-05-27-19-Utc.mp4";

/**
 * Testimonial avatars. Mamun file is duplicated as `testimonial-avatar-mamun-mia.jpg` because
 * `#` in the original filename breaks static bundlers (fragment vs path).
 */
import avatarMamunMia from "../testimonial-avatar-mamun-mia.jpg";
import avatarDownload5 from "../download (5).jpg";
import avatarDownload6 from "../download (6).jpg";
import avatarPassportSmile from "../passport smile photo Grapher aarifkhann56 artifical intelligence.jpg";
import avatarPortraitLinkedIn from "../portrait LINKEDIN.jpg";
import avatarFemale7 from "../download (7).jpg";
import avatarFemaleEjemplo from "../Ejemplo foto tamaño carnet_.jpg";
import avatarFemale8 from "../download (8).jpg";

const AVATAR = [
  "bg-[#405de6]",
  "bg-[#e1306c]",
  "bg-[#833ab4]",
  "bg-[#fd1d1d]",
  "bg-[#0095f6]",
  "bg-[#262626]",
  "bg-[#1da1f2]",
  "bg-[#0a66c2]",
];

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StarHalf() {
  return (
    <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden>
      <Star className="h-4 w-4 text-neutral-600 fill-none" strokeWidth={1.5} />
      <span className="pointer-events-none absolute left-0 top-0 h-4 w-2 overflow-hidden">
        <Star className="h-4 w-4 fill-[#f5c518] text-[#f5c518]" strokeWidth={0} />
      </span>
    </span>
  );
}

/** Supports whole stars and half stars (e.g. 4.5). */
function StarRow({ rating = 5 }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5 && rating % 1 !== 0;

  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) {
          return (
            <Star
              key={i}
              className="h-4 w-4 shrink-0 fill-[#f5c518] text-[#f5c518]"
              strokeWidth={0}
            />
          );
        }
        if (i === full && hasHalf) {
          return <StarHalf key={i} />;
        }
        return (
          <Star
            key={i}
            className="h-4 w-4 shrink-0 fill-none text-neutral-600"
            strokeWidth={1.5}
          />
        );
      })}
    </div>
  );
}

/** Inline body: normal text, **bold**, or ==highlight== */
function ReviewBody({ parts }) {
  return (
    <p className="text-[14px] sm:text-[15px] leading-relaxed text-white/95">
      {parts.map((p, i) => {
        if (p.highlight) {
          return (
            <span
              key={i}
              className="font-semibold text-neutral-950 bg-[#d4a017] px-1 py-0.5 rounded-sm mx-0.5"
            >
              {p.text}
            </span>
          );
        }
        if (p.bold) {
          return (
            <strong key={i} className="font-bold text-white">
              {p.text}
            </strong>
          );
        }
        return <span key={i}>{p.text}</span>;
      })}
    </p>
  );
}

function TestimonialCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.04 }}
      className="mb-5 break-inside-avoid rounded-2xl bg-[#161616] border border-white/[0.08] p-5 shadow-lg"
    >
      <header className="flex gap-3 mb-3">
        {item.avatarSrc ? (
          <img
            src={item.avatarSrc}
            alt={`${item.name} profile photo`}
            className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-white/12"
          />
        ) : (
          <div
            className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white ${AVATAR[index % AVATAR.length]}`}
            aria-hidden
          >
            {initials(item.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-bold text-white text-[15px] leading-tight truncate">{item.name}</p>
          <p className="text-[13px] text-[#a8a8a8] mt-0.5 truncate">{item.handle}</p>
        </div>
      </header>
      <div className="mb-3">
        <StarRow rating={item.rating} />
      </div>
      <ReviewBody parts={item.parts} />
      <footer className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
        <Heart className="h-4 w-4 text-neutral-500" strokeWidth={1.5} aria-hidden />
        <time className="text-xs text-[#737373]" dateTime={item.isoDate}>
          {item.date}
        </time>
      </footer>
    </motion.article>
  );
}

/** Tall “social embed” style card — CarCred branded (reference layout) */
function FeaturedEmbedCard() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, [muted]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="mb-5 break-inside-avoid rounded-2xl bg-[#161616] border border-white/[0.08] overflow-hidden shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#26b29a] to-[#0d9488] shrink-0 ring-2 ring-white/10" />
          <span className="text-sm font-semibold text-white truncate">carcred_in</span>
        </div>
        <button
          type="button"
          className="shrink-0 text-xs font-semibold text-[#0095f6] hover:text-[#47a9ff] transition-colors"
        >
          View profile
        </button>
      </div>
      <div className="relative aspect-[4/5] max-h-[min(72vh,420px)] sm:max-h-[480px] bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={dealerStoryVideo}
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="auto"
          aria-label="Dealership sales moment — tap speaker to unmute"
        />
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md ring-1 ring-white/15 transition-colors hover:bg-black/60 active:scale-95"
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? (
            <VolumeX className="h-[18px] w-[18px]" strokeWidth={2} />
          ) : (
            <Volume2 className="h-[18px] w-[18px]" strokeWidth={2} />
          )}
        </button>
      </div>
      <div className="px-4 py-3 space-y-2 border-t border-white/[0.06]">
        <div className="flex items-center gap-4 text-white">
          <Heart className="h-6 w-6" strokeWidth={1.5} />
          <MessageCircle className="h-6 w-6" strokeWidth={1.5} />
          <Send className="h-6 w-6" strokeWidth={1.5} />
          <Bookmark className="h-6 w-6 ml-auto" strokeWidth={1.5} />
        </div>
        <p className="text-sm font-semibold text-white">2,847 likes</p>
        <p className="text-[13px] text-[#a8a8a8] leading-relaxed">
          <span className="font-semibold text-white">carcred_in</span> Full-ticket financing, faster
          approvals, and a cleaner handoff from sales to lender—built for Indian showrooms.{" "}
          <span className="text-[#0095f6]">#CarCred</span>{" "}
          <span className="text-[#0095f6]">#DealerFinance</span>
        </p>
        <p className="text-[11px] text-[#737373] uppercase tracking-wide">March 12, 2026</p>
      </div>
    </motion.div>
  );
}

/** Compact promo card (reference: mobile-style CTA strip) */
function PromoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="mb-5 break-inside-avoid rounded-2xl bg-[#161616] border border-white/[0.08] overflow-hidden shadow-lg"
    >
      <div className="px-4 py-3 border-b border-white/[0.08]">
        <p className="text-xs font-semibold text-[#a8a8a8] uppercase tracking-wider">CarCred</p>
        <p className="text-lg font-bold text-white mt-1">Dealer demo — same day setup</p>
      </div>
      <div className="relative min-h-[10.5rem] overflow-hidden bg-gradient-to-br from-[#26b29a] to-[#0f766e] px-4 py-5 sm:min-h-[11.5rem] sm:px-6 sm:py-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "14px 14px",
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/15 blur-2xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-black/20 blur-2xl" aria-hidden />

        <div className="relative z-10 mx-auto mb-3 flex max-w-sm flex-wrap justify-center gap-2">
          {[
            { Icon: Timer, label: "Faster TAT" },
            { Icon: FileStack, label: "One file → lenders" },
            { Icon: TrendingUp, label: "Stronger per-car margin" },
          ].map(({ Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white/95 ring-1 ring-white/25 backdrop-blur-[2px] sm:text-[11px]"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 opacity-95" strokeWidth={2} aria-hidden />
              {label}
            </span>
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center px-1">
          <p className="text-center text-lg font-black leading-snug tracking-tight text-white sm:text-xl">
            Plug the leaks in your bottom line
          </p>
          <p className="mt-2 max-w-[17rem] text-center text-xs font-medium leading-snug text-white/88 sm:text-[13px]">
            Spot delay, rework, and leakage between enquiry and payout—then tighten the flow in one
            afternoon.
          </p>
        </div>
      </div>
      <Link
        to="/contact"
        className="block w-full py-3.5 text-center text-sm font-bold text-white bg-[#0095f6] hover:bg-[#1877d2] transition-colors"
      >
        Learn more
      </Link>
    </motion.div>
  );
}

const testimonials = [
  {
    name: "Rahul Mehta",
    handle: "@rahulmehta_mumbai",
    avatarSrc: avatarMamunMia,
    rating: 5,
    date: "Nov 10, 2025",
    isoDate: "2025-11-10",
    parts: [
      { text: "We switched " },
      { text: "our used-car desk", highlight: true },
      { text: " to CarCred last year. Approvals are " },
      { text: "noticeably faster", bold: true },
      { text: " and support actually picks up the phone." },
    ],
  },
  {
    name: "Amit Sharma",
    handle: "@amit_delhicars",
    avatarSrc: avatarDownload5,
    rating: 4.5,
    date: "Oct 28, 2025",
    isoDate: "2025-10-28",
    parts: [
      { text: "Honestly we were skeptical. " },
      { text: "Payout tracking is crystal clear", highlight: true },
      { text: " and customers get " },
      { text: "multiple lender options", bold: true },
      { text: " without the chaos." },
    ],
  },
  {
    name: "Neha Jain",
    handle: "@jainautogroup",
    avatarSrc: avatarFemale7,
    rating: 5,
    date: "Oct 2, 2025",
    isoDate: "2025-10-02",
    parts: [
      { text: "Clean UI — team was productive in " },
      { text: "half a day", highlight: true },
      { text: ". Exactly what we needed across " },
      { text: "branches", bold: true },
      { text: "." },
    ],
  },
  {
    name: "Vikram Singh",
    handle: "@royalwheels_pune",
    avatarSrc: avatarDownload6,
    rating: 4.5,
    date: "Sep 19, 2025",
    isoDate: "2025-09-19",
    parts: [
      { text: "Way better than chasing our old DSA. " },
      { text: "Funding flow is solid", highlight: true },
      { text: "; only want richer reporting someday." },
    ],
  },
  {
    name: "Priya Nambiar",
    handle: "@southernmotors",
    avatarSrc: avatarFemaleEjemplo,
    rating: 5,
    date: "Sep 5, 2025",
    isoDate: "2025-09-05",
    parts: [
      { text: "Week one hiccup — " },
      { text: "fixed same afternoon", bold: true },
      { text: ". That " },
      { text: "response time", highlight: true },
      { text: " matters on the floor." },
    ],
  },
  {
    name: "Suresh Kumar",
    handle: "@kumarautomobiles",
    avatarSrc: avatarPassportSmile,
    rating: 4.5,
    date: "Aug 22, 2025",
    isoDate: "2025-08-22",
    parts: [
      { text: "When we show " },
      { text: "full-ticket options", highlight: true },
      { text: ", customers stay with us. Already " },
      { text: "referred two dealers", bold: true },
      { text: "." },
    ],
  },
  {
    name: "Karan Malhotra",
    handle: "@velocity_motors",
    avatarSrc: avatarPortraitLinkedIn,
    rating: 5,
    date: "Aug 8, 2025",
    isoDate: "2025-08-08",
    parts: [
      { text: "Structured files to lenders in " },
      { text: "one click", highlight: true },
      { text: ". Less back-and-forth, more " },
      { text: "closed deals", bold: true },
      { text: "." },
    ],
  },
  {
    name: "Ananya Reddy",
    handle: "@reddy_auto_hyd",
    avatarSrc: avatarFemale8,
    rating: 5,
    date: "Jul 30, 2025",
    isoDate: "2025-07-30",
    parts: [
      { text: "Finance desk finally " },
      { text: "aligned with sales", highlight: true },
      { text: ". Transparency for the customer = trust for us." },
    ],
  },
];

const Testimonials = () => {
  return (
    <section className="bg-black py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-white">
            What dealers say
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#a8a8a8] max-w-lg mx-auto leading-relaxed">
            Real stories from dealers and teams using CarCred every day.
          </p>
        </motion.div>

        {/* Masonry: balanced columns, responsive */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 sm:gap-6 [column-fill:_balance]">
          <FeaturedEmbedCard />
          {testimonials.slice(0, 2).map((item, i) => (
            <TestimonialCard key={item.handle} item={item} index={i} />
          ))}
          <PromoCard />
          {testimonials.slice(2, 5).map((item, i) => (
            <TestimonialCard key={item.handle} item={item} index={i + 2} />
          ))}
          {testimonials.slice(5).map((item, i) => (
            <TestimonialCard key={item.handle} item={item} index={i + 5} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
