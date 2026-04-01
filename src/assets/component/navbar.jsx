import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import logo from "/images/logo.png";

/* Dark text always — hero is light; white nav text was invisible at scrollY === 0 */
const desktopNavLinkClass = ({ isActive }) =>
  `relative text-sm font-semibold transition-colors duration-300 group ${
    isActive ? "text-teal-600" : "text-slate-900 hover:text-teal-600"
  }`;

const desktopUnderlineClass = (isActive) =>
  `absolute -bottom-1 left-0 h-0.5 bg-[#00c9a7] transition-all duration-300 ${
    isActive ? "w-full" : "w-0 group-hover:w-full"
  }`;

const mobileNavClass = ({ isActive }) =>
  `text-xl font-bold transition-colors border-l-4 pl-3 -ml-0.5 ${
    isActive
      ? "text-[#00c9a7] border-[#00c9a7]"
      : "text-white border-transparent hover:text-[#00c9a7]"
  }`;

const Navbar = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const aboutSubActive = pathname === "/how-carcred-works";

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
    <header className={`sr-cstm-head fixed top-0 left-0 w-full z-50 transition-all duration-500 ${headerBg}`}>
      <div className="sr-cstm-dev max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
          <div className="h-10 w-auto min-w-[2.5rem] rounded-xl overflow-hidden    ">
            <img src={logo} alt="CarCred Logo" className="sr-cstm-logo h-full object-cover" />
          </div>
        </Link>

        {/* CENTER NAVIGATION */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-6 lg:gap-10 min-w-0">
          <NavLink to="/" end className={desktopNavLinkClass}>
            {({ isActive }) => (
              <>
                Home
                <span className={desktopUnderlineClass(isActive)} />
              </>
            )}
          </NavLink>

          <NavLink to="/dealer-profitability" className={desktopNavLinkClass}>
            {({ isActive }) => (
              <>
                Dealer Profitability
                <span className={desktopUnderlineClass(isActive)} />
              </>
            )}
          </NavLink>

          <NavLink to="/finance-partner" className={desktopNavLinkClass}>
            {({ isActive }) => (
              <>
                Finance Partner
                <span className={desktopUnderlineClass(isActive)} />
              </>
            )}
          </NavLink>

          <div className="relative group">
            <button
              type="button"
              className={`relative text-sm font-semibold transition-colors duration-300 flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 group ${
                aboutSubActive ? "text-teal-600" : "text-slate-900 hover:text-teal-600"
              }`}
              aria-expanded="false"
              aria-haspopup="true"
            >
              About
              <ChevronDown className="w-4 h-4 opacity-80 transition-transform duration-300 group-hover:rotate-180" />
              <span className={desktopUnderlineClass(aboutSubActive)} />
            </button>
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto transition-all duration-200 z-50"
              role="menu"
            >
              <div className="rounded-xl bg-white shadow-lg border border-gray-100 py-2 min-w-[220px]">
                <NavLink
                  to="/how-carcred-works"
                  className={({ isActive }) =>
                    `block px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-teal-50 text-teal-700"
                        : "text-slate-800 hover:bg-teal-50 hover:text-teal-700"
                    }`
                  }
                  role="menuitem"
                >
                  How Carcred works
                </NavLink>
              </div>
            </div>
          </div>

          <NavLink to="/who-we-are" className={desktopNavLinkClass}>
            {({ isActive }) => (
              <>
                Who We are
                <span className={desktopUnderlineClass(isActive)} />
              </>
            )}
          </NavLink>
        </nav>

        {/* ACTION AREA */}
        <div className="hidden md:flex items-center gap-8 shrink-0">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `group px-7 py-2.5 rounded-full font-bold text-sm transition-all flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 ${
                isActive
                  ? "bg-[#00b395] text-white ring-2 ring-[#00c9a7] ring-offset-2 ring-offset-white"
                  : "bg-[#00c9a7] hover:bg-[#00b395] text-white"
              }`
            }
          >
            Get a demo
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </NavLink>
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
          <NavLink
            to="/"
            end
            className={mobileNavClass}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/dealer-profitability"
            className={mobileNavClass}
            onClick={() => setIsOpen(false)}
          >
            Dealer Profitability
          </NavLink>

          <NavLink
            to="/finance-partner"
            className={mobileNavClass}
            onClick={() => setIsOpen(false)}
          >
            Finance Partner
          </NavLink>

          <div>
            <button
              type="button"
              className={`flex w-full items-center justify-between text-xl font-bold transition-colors pl-3 -ml-0.5 border-l-4 ${
                aboutSubActive
                  ? "text-[#00c9a7] border-[#00c9a7]"
                  : "text-white border-transparent hover:text-[#00c9a7]"
              }`}
              onClick={() => setMobileAboutOpen((o) => !o)}
              aria-expanded={mobileAboutOpen}
            >
              About
              <ChevronDown
                className={`w-5 h-5 transition-transform shrink-0 ${mobileAboutOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileAboutOpen && (
              <NavLink
                to="/how-carcred-works"
                className={({ isActive }) =>
                  `mt-3 ml-3 block text-lg font-semibold transition-colors border-l-2 pl-4 ${
                    isActive
                      ? "text-[#00c9a7] border-[#00c9a7]"
                      : "text-white/80 border-[#00c9a7]/50 hover:text-[#00c9a7]"
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                How Carcred works
              </NavLink>
            )}
          </div>

          <NavLink
            to="/who-we-are"
            className={mobileNavClass}
            onClick={() => setIsOpen(false)}
          >
            Who We are
          </NavLink>

          <div className="h-px bg-white/10 w-full" />

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex w-full items-center justify-center py-4 text-center text-lg font-bold rounded-xl transition-colors ${
                isActive
                  ? "bg-[#00b395] text-white ring-2 ring-white/40"
                  : "bg-[#00c9a7] text-white hover:bg-[#00b395]"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Get a demo
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
