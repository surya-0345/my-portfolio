import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RiReactjsLine } from "react-icons/ri";
import { SiSpringboot } from "react-icons/si";

const HeroPic = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable subtle parallax on desktop pointers without reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMouseMove = (e) => {
      if (window.innerWidth < 1024) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 12;
      const y = (clientY / window.innerHeight - 0.5) * 12;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[440px] md:min-h-[580px] lg:min-h-[640px] select-none">
      {/* Background Radial Emerald/Teal Glow */}
      <div className="absolute w-[360px] h-[360px] md:w-[480px] md:h-[480px] rounded-full bg-radial from-emerald-400/15 via-teal-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Background Slow Rotating Technical Accent Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        style={{
          x: mousePos.x * 0.5,
          y: mousePos.y * 0.5,
        }}
        className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] md:w-[520px] md:h-[520px] rounded-full border border-emerald-400/20 border-dashed pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Second Inner Subtle Solid Gradient Accent Ring */}
      <motion.div
        style={{
          x: mousePos.x * 0.3,
          y: mousePos.y * 0.3,
        }}
        className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] rounded-full border border-gradient-to-tr from-emerald-500/25 via-transparent to-teal-400/15 opacity-40 pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Main Executive Portrait Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, x: 45 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative z-10 flex items-end justify-center h-full"
      >
        <img
          src="/images/meee.png"
          alt="Suriya Prakash B - Software Developer"
          loading="eager"
          fetchPriority="high"
          className="h-[370px] sm:h-[480px] md:h-[560px] lg:h-[620px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] filter"
        />

        {/* Subtle Bottom Vignette Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080B0A] via-[#080B0A]/60 to-transparent pointer-events-none z-20" />
      </motion.div>

      {/* Floating Technical Badge (Single Badge) */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-4 sm:left-8 md:-left-4 z-30 flex items-center gap-3 bg-[#111715]/90 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
          <RiReactjsLine className="text-xl" />
          <SiSpringboot className="text-base" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">Modern Web</span>
          <span className="text-xs font-semibold text-white">Full-Stack Development</span>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroPic;


