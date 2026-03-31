import React from "react";
import { Car, Mail, MapPin, Phone, Calendar } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

import Navbar from "./navbar";

/** CarCred site theme (Teal & Black editorial theme) */
const GRADIENT_START = "#26b29a";
const GRADIENT_END = "#32ae7a";
const DEEP_TEAL = "#1a9080";
const TEAL_TINT = "#aad8cc";
const NEAR_BLACK = "#111111";
const INK_BLACK = "#2a2a2b";
const WHITE = "#ffffff";

/** WhatsApp Business: digits only, with country code (no + or spaces). Change if you use another number. */
const WHATSAPP_BUSINESS_NUMBER = "917880144801";

const inputClass =
  "w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-[15px] text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#26B29A]/50 focus:ring-2 focus:ring-[#26B29A]/20";

/** Placeholder social URLs — replace with your official profiles */
const SOCIAL = [
  { Icon: FaFacebookF, href: "https://www.facebook.com/", label: "Facebook" },
  { Icon: FaXTwitter, href: "https://x.com/", label: "X" },
  { Icon: FaYoutube, href: "https://www.youtube.com/", label: "YouTube" },
  { Icon: FaInstagram, href: "https://www.instagram.com/", label: "Instagram" },
];

export default function ContactPage() {
  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const text = [
      "*New enquiry — CarCred contact form*",
      "",
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Email:* ${email}`,
      "",
      "*Message:*",
      message,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(text)}`;
    window.location.href = url;
  }

  return (
    <>
      <Navbar />
      <div
        className="relative min-h-screen overflow-hidden pt-20 pb-10 text-slate-800 sm:pt-24 sm:pb-12"
        style={{
          background: `linear-gradient(180deg, ${TEAL_TINT}15 0%, #fefefe 42%, #ffffff 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          aria-hidden
          style={{
            backgroundImage: `
              radial-gradient(ellipse 70% 45% at 12% -5%, ${GRADIENT_START}40, transparent 55%),
              radial-gradient(ellipse 55% 35% at 88% 8%, ${GRADIENT_END}20, transparent 50%),
              radial-gradient(circle at 50% 100%, ${TEAL_TINT}30, transparent 42%)
            `,
          }}
        />
        <div
          className="pointer-events-none absolute left-[6%] top-20 h-44 w-44 rounded-full border border-[#26B29A]/15 sm:top-24"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-[8%] top-28 h-36 w-36 rounded-full border border-[#111111]/05 sm:top-36"
          aria-hidden
        />

        <div className="relative z-[1] mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-10">
          <p
            className="text-center text-sm font-semibold uppercase tracking-[0.2em] sm:text-[15px]"
            style={{ color: GRADIENT_START }}
          >
            Connect with us
          </p>
          <h1
            className="mt-1 text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.5rem] md:leading-tight"
            style={{ color: NEAR_BLACK }}
          >
            Contact us
          </h1>

          <div className="mt-4 overflow-hidden rounded-[1.5rem] bg-white p-4 shadow-[0_20px_50px_-15px_rgba(17,17,17,0.1)] ring-1 ring-slate-200/70 sm:p-5 md:mt-6 md:rounded-[1.75rem] lg:grid lg:grid-cols-12 lg:gap-0 lg:p-0 lg:shadow-[0_28px_70px_-20px_rgba(17,17,17,0.12)]">
            <div className="lg:col-span-6 lg:border-r lg:border-slate-100 lg:p-6 xl:p-8">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${GRADIENT_START}1f`, color: GRADIENT_START }}
                  aria-hidden
                >
                  <Car className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <span
                  className="font-heading text-xs font-bold uppercase tracking-[0.22em] sm:text-[13px]"
                  style={{ color: GRADIENT_START }}
                >
                  Get a quote
                </span>
              </div>
              <h2
                className="mt-1.5 font-heading text-2xl font-bold leading-tight sm:text-3xl md:text-[1.85rem]"
                style={{ color: NEAR_BLACK }}
              >
                Bring clarity to your finance desk.
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Tell us about your dealership or lending partnership—we’ll route your message to the right team.
              </p>

              <form className="mt-4 space-y-2.5" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      className={inputClass}
                      autoComplete="name"
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">Phone number</span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="Phone Number"
                      className={inputClass}
                      autoComplete="tel"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Email address</span>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="Email Address"
                      className={inputClass}
                      autoComplete="email"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    placeholder="Message"
                    className={`${inputClass} min-h-[100px] resize-y`}
                  />
                </label>

                <button
                  type="submit"
                  className="mt-0.5 w-full rounded-full px-8 py-3 text-center text-base font-bold text-white shadow-md transition hover:shadow-lg active:scale-[0.99] sm:w-auto sm:min-w-[200px]"
                  style={{ backgroundColor: GRADIENT_START }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = DEEP_TEAL)}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = GRADIENT_START)}
                >
                  Submit now
                </button>
              </form>

            </div>

            {/* Info panel — Compact New Teal & Black theme */}
            <div
              className="mt-4 flex flex-col overflow-hidden rounded-[1.5rem] lg:col-span-6 lg:mt-0 lg:rounded-none lg:rounded-r-[1.75rem]"
              style={{ backgroundColor: NEAR_BLACK }}
            >
              <div className="grid flex-1 grid-cols-1 gap-0 sm:grid-cols-2 sm:p-1 md:p-1.5">
                <div className="flex flex-col border-b border-white/10 p-4 sm:border-r sm:p-5 md:p-6">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${GRADIENT_START}25` }}
                    aria-hidden
                  >
                    <Mail className="h-5 w-5" style={{ color: GRADIENT_START }} strokeWidth={2} />
                  </div>
                  <p className="mt-2 font-heading text-base font-bold text-white">Mail us 24/7</p>
                  <div className="mt-1.5 h-px w-full bg-white/10" aria-hidden />
                  <div className="mt-2 space-y-1 text-sm leading-relaxed text-white/80">
                    <a href="mailto:info@carcred.co.in" className="block hover:text-white transition-colors">
                      info@carcred.co.in
                    </a>
                    <a href="mailto:grievance@carcred.co.in" className="block hover:text-white transition-colors">
                      grievance@carcred.co.in
                    </a>
                  </div>
                </div>
                <div className="flex flex-col border-b border-white/10 p-4 sm:p-5 md:p-6">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${GRADIENT_START}25` }}
                    aria-hidden
                  >
                    <MapPin className="h-5 w-5" style={{ color: GRADIENT_START }} strokeWidth={2} />
                  </div>
                  <p className="mt-2 font-heading text-base font-bold text-white">Our Location</p>
                  <div className="mt-1.5 h-px w-full bg-white/10" aria-hidden />
                  <div className="mt-2 text-sm leading-relaxed text-white/80">
                    <p>Ring Road No. 1, Raipura</p>
                    <p className="mt-0.5">Raipur - 492009, CG</p>
                  </div>
                </div>
                <div className="flex flex-col border-b border-white/10 p-4 sm:border-r sm:border-b-0 sm:p-5 md:p-6">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${GRADIENT_START}25` }}
                    aria-hidden
                  >
                    <Phone className="h-5 w-5" style={{ color: GRADIENT_START }} strokeWidth={2} />
                  </div>
                  <p className="mt-2 font-heading text-base font-bold text-white">Call US 24/7</p>
                  <div className="mt-1.5 h-px w-full bg-white/10" aria-hidden />
                  <div className="mt-2 space-y-1 text-sm text-white/80">
                    <a href="tel:+917880144801" className="block font-medium hover:text-white transition-colors">
                      +91 7880144801
                    </a>
                    <a href="tel:+918097369090" className="block hover:text-white transition-colors">
                      +91 8097369090
                    </a>
                  </div>
                </div>
                <div className="flex flex-col p-4 sm:p-5 md:p-6">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${GRADIENT_START}25` }}
                    aria-hidden
                  >
                    <Calendar className="h-5 w-5" style={{ color: GRADIENT_START }} strokeWidth={2} />
                  </div>
                  <p className="mt-2 font-heading text-base font-bold text-white">Working Days</p>
                  <div className="mt-1.5 h-px w-full bg-white/10" aria-hidden />
                  <div className="mt-2 space-y-1 text-sm leading-relaxed text-white/80">
                    <p>Mon to Fri: 9:30 - 6:30</p>
                    <p>Sat to Sun: Closed</p>
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4 md:px-7"
                style={{
                  background: `linear-gradient(90deg, ${NEAR_BLACK} 0%, ${INK_BLACK} 100%)`,
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <p className="text-sm font-bold text-white/90 sm:text-[15px]">Social Connect :</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SOCIAL.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/05 text-white transition hover:bg-white/15 hover:border-white/20"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
