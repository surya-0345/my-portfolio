import React from "react";
import { motion } from "framer-motion";
import HeroText from "./HeroText";
import HeroPic from "./HeroPic";
import HeroGradient from "./HeroGradient";
import { LuArrowDown } from "react-icons/lu";

const HeroMain = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-between pt-28 md:pt-36 pb-8 px-4 sm:px-6 md:px-8 overflow-hidden">
      {/* Dark Ambient Background Layer */}
      <HeroGradient />

      {/* Main 2-Column Grid Container */}
      <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
        {/* LEFT COLUMN: Text, Bio, CTAs, Socials (7/12 cols ~58%) */}
        <div className="lg:col-span-7 flex justify-center lg:justify-start">
          <HeroText />
        </div>

        {/* RIGHT COLUMN: Executive Portrait with Ring & Badge (5/12 cols ~42%) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <HeroPic />
        </div>
      </div>

      {/* Bottom Scroll to Explore Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="hidden md:flex flex-col items-center gap-2 mx-auto pt-6 text-gray-500 hover:text-emerald-400 transition-colors cursor-pointer select-none"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <LuArrowDown className="text-sm text-emerald-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroMain;

