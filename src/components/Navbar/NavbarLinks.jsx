import React, { useState } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const links = [
  { label: "Aboutme", section: "about" },
  { label: "Skills", section: "skills" },
  { label: "Projects", section: "projects" },
  { label: "Contact", section: "contact" },
];

const NavbarLinks = ({ onLinkClick, isMobile = false }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeSection, setActiveSection] = useState("about");

  return (
    <ul
      className={
        isMobile
          ? "flex flex-col gap-2 w-full"
          : "hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/5 p-1 rounded-xl backdrop-blur-md"
      }
    >
      {links.map((item, index) => {
        const isActive = activeSection === item.section;
        const isHovered = hoveredIndex === index;

        return (
          <li
            key={item.section}
            className="relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Link
              to={item.section}
              smooth={true}
              spy={true}
              duration={500}
              offset={-90}
              onSetActive={() => setActiveSection(item.section)}
              onClick={onLinkClick}
              className={`relative flex items-center justify-between md:justify-center px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer select-none ${
                isActive
                  ? "text-white bg-white/[0.08]"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <span>{item.label}</span>

              {/* Mobile Active Indicator Dot */}
              {isMobile && isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              )}

              {/* Desktop Active & Hover Indicator */}
              {!isMobile && (
                <>
                  {/* Subtle active border indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBorder"
                      className="absolute inset-0 border border-emerald-500/30 rounded-lg pointer-events-none"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Underline Emerald Indicator on Hover */}
                  {isHovered && !isActive && (
                    <motion.div
                      layoutId="hoverUnderline"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-emerald-400/80 rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavbarLinks;

