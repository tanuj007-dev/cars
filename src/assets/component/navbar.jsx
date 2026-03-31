import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import logo from "/images/logo.png";

/* Dark text always — hero is light; white nav text was invisible at scrollY === 0 */
const linkClass =
  "relative text-sm font-semibold transition-colors duration-300 group text-slate-900 hover:text-teal-600";

const underlineClass =
  "absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00c9a7] transition-all duration-300 group-hover:w-full";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) setMobileAboutOpen(false);
  }, [isOpen]);

  const headerBg = scrolled
    ? "backdrop-blur-xl bg-white/90 border-b border-gray-200 py-3 shadow-md"
    : "bg-white/80 backdrop-blur-md py-5 border-b border-transparent";

  const iconColor = "text-slate-900";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${headerBg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
          <div className="h-10 w-auto min-w-[2.5rem] rounded-xl overflow-hidden    ">
            <img src={logo} alt="CarCred Logo" className="w-full h-full object-cover" />
          </div>
        </Link>

        {/* CENTER NAVIGATION */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-6 lg:gap-10 min-w-0">
          <Link to="/dealer-profitability" className={linkClass}>
            Dealer Profitability
            <span className={underlineClass} />
          </Link>

          <Link to="/finance-partner" className={linkClass}>
            Finance Partner
            <span className={underlineClass} />
          </Link>

          <div className="relative group">
            <button
              type="button"
              className={`${linkClass} flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0`}
              aria-expanded="false"
              aria-haspopup="true"
            >
              About
              <ChevronDown className="w-4 h-4 opacity-80 transition-transform duration-300 group-hover:rotate-180" />
              <span className={underlineClass} />
            </button>
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto transition-all duration-200 z-50"
              role="menu"
            >
              <div className="rounded-xl bg-white shadow-lg border border-gray-100 py-2 min-w-[220px]">
                <Link
                  to="/how-carcred-works"
                  className="block px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                  role="menuitem"
                >
                  How Carcred works
                </Link>
              </div>
            </div>
          </div>

          <Link to="/who-we-are" className={linkClass}>
            Who We are
            <span className={underlineClass} />
          </Link>

          
        </nav>

        {/* ACTION AREA */}
        <div className="hidden md:flex items-center gap-8 shrink-0">
          <Link
            to="/contact"
            className="group px-7 py-2.5 bg-[#00c9a7] hover:bg-[#00b395] text-white rounded-full font-bold text-sm transition-all flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95"
          >
            Get a demo
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <button
          type="button"
          className={`md:hidden p-2 transition-colors ${iconColor}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`absolute top-full left-0 w-full bg-[#0a192f] md:hidden border-t border-white/10 transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[600px] opacity-100 shadow-2xl py-10" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="px-8 flex flex-col gap-6">
          <Link
            to="/dealer-profitability"
            className="text-xl font-bold text-white hover:text-[#00c9a7] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Dealer Profitability
          </Link>

          <Link
            to="/finance-partner"
            className="text-xl font-bold text-white hover:text-[#00c9a7] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Finance Partner
          </Link>

          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between text-xl font-bold text-white hover:text-[#00c9a7] transition-colors"
              onClick={() => setMobileAboutOpen((o) => !o)}
              aria-expanded={mobileAboutOpen}
            >
              About
              <ChevronDown
                className={`w-5 h-5 transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileAboutOpen && (
              <Link
                to="/how-carcred-works"
                className="mt-3 ml-3 block text-lg font-semibold text-white/80 hover:text-[#00c9a7] transition-colors border-l-2 border-[#00c9a7]/50 pl-4"
                onClick={() => setIsOpen(false)}
              >
                How Carcred works
              </Link>
            )}
          </div>

          <Link
            to="/who-we-are"
            className="text-xl font-bold text-white hover:text-[#00c9a7] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Who We are
          </Link>

           

          <div className="h-px bg-white/10 w-full" />

          <Link
            to="/contact"
            className="flex w-full items-center justify-center bg-[#00c9a7] py-4 text-center text-lg font-bold text-white rounded-xl transition-colors hover:bg-[#00b395]"
            onClick={() => setIsOpen(false)}
          >
            Get a demo
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
