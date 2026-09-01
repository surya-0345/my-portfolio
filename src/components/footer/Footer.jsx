import React from "react";
import { motion } from "framer-motion";
import { Link, animateScroll } from "react-scroll";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiExternalLink } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Experience", to: "experience" },
    { name: "Projects", to: "projects" },
    { name: "Resume", to: "resume" },
    { name: "Contact", to: "contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/surya-0345",
      icon: FiGithub,
      aria: "Open GitHub profile",
      external: true,
    },
    {
      name: "LinkedIn",
      url: "http://www.linkedin.com/in/suriya-prakash0345",
      icon: FiLinkedin,
      aria: "Open LinkedIn profile",
      external: true,
    },
    {
      name: "Email",
      url: "mailto:suriyaprakashb0208@gmail.com",
      icon: FiMail,
      aria: "Send email",
      external: false,
    },
  ];

  const scrollToTop = () => {
    animateScroll.scrollToTop({
      duration: 600,
      smooth: true,
    });
  };

  return (
    <footer className="relative bg-[#070A09] border-t border-white/[0.08] pt-12 md:pt-16 pb-8 px-4 sm:px-6 md:px-8 overflow-hidden select-none">
      {/* Subtle Ambient Glow in Corner */}
      <div
        className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full opacity-20 blur-[140px] pointer-events-none -z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(46, 230, 166, 0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col"
      >
        {/* TOP ROW: Identity, Center Nav, Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start pb-10">
          {/* TOP ROW LEFT: Identity (md: 4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-1.5">
            <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">
              SURIYA PRAKASH B
            </h3>
            <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
              Software Developer
            </span>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Building modern web applications.</span>
            </div>
          </div>

          {/* TOP ROW CENTER: Quick Navigation (md: 4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-3 md:items-center">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              NAVIGATION
            </span>
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-90}
                  className="relative text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer py-0.5 group"
                >
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-emerald-400 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>
          </div>

          {/* TOP ROW RIGHT: Social Links (md: 4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-3 md:items-end">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              CONNECT
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={social.aria}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-emerald-400 transition-colors group"
                  >
                    <IconComponent className="text-sm text-gray-400 group-hover:text-emerald-400 transition-colors" />
                    <span>{social.name}</span>
                    {social.external && (
                      <FiExternalLink className="text-[10px] text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM DIVIDER */}
        <div className="w-full border-t border-white/[0.06] my-2" />

        {/* BOTTOM ROW: Copyright, Build Note, Back To Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          {/* Copyright */}
          <div>
            © {currentYear} Suriya Prakash B
          </div>

          {/* Build Note */}
          <div className="text-gray-500 text-[11px]">
            Built with React + Tailwind CSS
          </div>

          {/* Back To Top Action */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <FiArrowUp className="text-emerald-400 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
