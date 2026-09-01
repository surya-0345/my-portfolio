import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";
import NavbarBtn from "./NavbarBtn";

const NavbarMain = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 sm:px-6 pt-3 md:pt-4 pointer-events-none select-none">
      {/* Outer Floating Dock Wrapper */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative w-full transition-all duration-500 ease-out ${
          isScrolled ? "max-w-[1140px]" : "max-w-[1220px]"
        }`}
      >
        {/* Subtle Ambient Emerald Glow Underneath */}
        <div
          className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-emerald-500/15 blur-2xl rounded-full -z-10 transition-opacity duration-500 pointer-events-none ${
            isScrolled ? "opacity-100" : "opacity-50"
          }`}
        />

        {/* Floating Navbar Container */}
        <div
          className={`relative flex items-center justify-between px-5 md:px-7 py-3 md:py-3.5 rounded-2xl transition-all duration-500 ${
            isScrolled
              ? "bg-[#0d100f]/90 backdrop-blur-xl border border-emerald-500/20 shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
              : "bg-[#101312]/75 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:border-white/15"
          }`}
        >
          {/* LEFT: Branding */}
          <NavbarLogo />

          {/* CENTER: Desktop Links */}
          <NavbarLinks />

          {/* RIGHT: Desktop CTA Button */}
          <div className="hidden md:block">
            <NavbarBtn />
          </div>

          {/* RIGHT: Mobile Custom 2-Line Menu Toggle Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-emerald-500/40 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50 transition-all duration-300 cursor-pointer"
            >
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: 45, y: 3.5, backgroundColor: "#34d399" }
                    : { rotate: 0, y: 0, backgroundColor: "#ffffff" }
                }
                transition={{ duration: 0.3 }}
                className="w-5 h-[2px] rounded-full block"
              />
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: -45, y: -3.5, backgroundColor: "#34d399" }
                    : { rotate: 0, y: 0, backgroundColor: "#ffffff" }
                }
                transition={{ duration: 0.3 }}
                className="w-5 h-[2px] rounded-full block"
              />
            </button>
          </div>

          {/* Ambient Inner Bottom Gradient Line */}
          <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent pointer-events-none" />
        </div>

        {/* MOBILE FLOATING MENU PANEL */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2.5 w-full bg-[#0d100f]/95 backdrop-blur-2xl border border-emerald-500/20 rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col gap-4 pointer-events-auto"
            >
              <NavbarLinks onLinkClick={closeMenu} isMobile={true} />

              <div className="pt-3 border-t border-white/10 flex justify-center">
                <NavbarBtn onClick={closeMenu} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default NavbarMain;

