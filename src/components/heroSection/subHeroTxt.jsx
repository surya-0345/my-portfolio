import React from "react";
import { motion } from "framer-motion";

const subHeroTxt = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[1240px] mx-auto px-4 pt-4 pb-2 flex items-center justify-center"
    >
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs md:text-sm font-mono font-medium tracking-widest text-gray-400/90 uppercase px-6 py-2.5 rounded-full bg-white/[0.02] border border-white/5 backdrop-blur-sm">
        <span className="hover:text-emerald-400 transition-colors">Fast Learner</span>
        <span className="text-emerald-400/60">•</span>
        <span className="hover:text-emerald-400 transition-colors">Self-Motivated</span>
        <span className="text-emerald-400/60">•</span>
        <span className="hover:text-emerald-400 transition-colors">Positive Attitude</span>
      </div>
    </motion.div>
  );
};

export default subHeroTxt;

