import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "/images/logo.png";

const linkClass =
  "block py-1 text-sm text-gray-600 transition-colors hover:text-[#111] focus:outline-none focus-visible:text-[#26B29A] focus-visible:underline sm:text-base";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-[#F9FAFB] px-4 pb-8 pt-12 text-[#111111] sm:px-6 sm:pb-10 sm:pt-14 md:px-12 md:pt-16 lg:px-16 lg:pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            to="/"
            className="mb-4 inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26B29A] focus-visible:ring-offset-2 sm:mb-5"
          >
            <img
              src={logo}
              alt="CarCred"
              className="h-9 w-auto max-h-10 object-contain object-left sm:h-11 sm:max-h-12"
              decoding="async"
            />
          </Link>
          <p className="max-w-md text-xl font-semibold leading-snug sm:text-2xl lg:text-3xl">
            Auto lending, finally on rails.
          </p>
        </div>

        <nav className="space-y-1 sm:space-y-0.5" aria-label="Site pages">
          <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-[#111]/70">
            Explore
          </p>
          <Link to="/" className={linkClass}>
            Home
          </Link>
          <Link to="/dealer-profitability" className={linkClass}>
            Dealer profitability
          </Link>
          <Link to="/finance-partner" className={linkClass}>
            Finance partner
          </Link>
          <Link to="/how-carcred-works" className={linkClass}>
            How CarCred works
          </Link>
          
        </nav>

        <nav className="space-y-1 sm:space-y-0.5" aria-label="Company and legal">
          <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-[#111]/70">
            Company
          </p>
          <Link to="/who-we-are" className={linkClass}>
            About us
          </Link>
          <Link to="/contact" className={linkClass}>
            Contact us
          </Link>
          <Link to="/terms-and-conditions" className={linkClass}>
            Terms & conditions
          </Link>
          <Link to="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
          <Link to="/grievance-redressal" className={linkClass}>
            Grievance Redressal
          </Link>
        </nav>

        <div className="space-y-4 border-t border-gray-200 pt-8 text-sm text-gray-600 sm:col-span-2 sm:border-t-0 sm:pt-0 lg:col-span-1 lg:border-t-0">
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#111]/70 lg:hidden">
            Contact
          </p>
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 shrink-0 text-[#26B29A]" size={18} aria-hidden />
            <a
              href="mailto:info@carcred.co.in"
              className="min-h-[44px] min-w-0 break-all py-2 leading-snug transition-colors hover:text-[#26B29A] sm:min-h-0 sm:py-0"
            >
              info@carcred.co.in
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="shrink-0 text-[#26B29A]" size={18} aria-hidden />
            <a href="tel:+917880144801" className="py-2 transition-colors hover:text-[#26B29A] sm:py-0">
              +91 7880144801
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="shrink-0 text-[#26B29A]" size={18} aria-hidden />
            <a href="tel:+918097369090" className="py-2 transition-colors hover:text-[#26B29A] sm:py-0">
              +91 8097369090
            </a>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 shrink-0 text-[#26B29A]" size={18} aria-hidden />
            <span className="max-w-xs leading-relaxed">
              Ring Road No. 1 <br />
              Raipura, Raipur - 492009
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl flex flex-col gap-4 border-t border-gray-200 pt-6 text-center text-xs text-gray-500 sm:mt-14 sm:text-sm md:flex-row md:items-center md:justify-between md:text-left">
        <p>© 2026 Synergenius Growth Pvt. Ltd. All rights reserved.</p>
        <p>
          Designed by{" "}
          <span className="font-medium text-[#26B29A]">Rock Paper Scissors Studio</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
