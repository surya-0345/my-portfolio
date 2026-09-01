import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RiReactjsLine } from "react-icons/ri";
import { FaNodeJs, FaJava } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";

const AboutImg = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMouseMove = (e) => {
      if (window.innerWidth < 1024) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 8;
      const y = (clientY / window.innerHeight - 0.5) * 8;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      {/* Outer Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-transparent rounded-[26px] blur-xl opacity-50 pointer-events-none -z-10" />

      {/* Developer Identity Visual Panel Container (Slightly shorter & tighter composition) */}
      <div className="relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[24px] p-5.5 md:p-6 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[380px] md:min-h-[420px]">
        {/* Faint Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />

        {/* Central Oversized Outline Code Symbol (Slightly increased prominence) */}
        <motion.div
          style={{
            x: mousePos.x * 0.4,
            y: mousePos.y * 0.4,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9.5rem] md:text-[11rem] font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-emerald-400/35 via-emerald-500/15 to-transparent pointer-events-none select-none -z-0"
          aria-hidden="true"
        >
          &lt;/&gt;
        </motion.div>

        {/* TOP: Identity Header Block */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-3.5">
          <div className="flex flex-col">
            <span className="text-white font-mono font-bold text-base tracking-wider">
              SURIYA PRAKASH B
            </span>
            <span className="text-emerald-400 text-xs font-mono font-semibold tracking-wide uppercase">
              Software Developer
            </span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-2 py-0.5 rounded bg-white/[0.03] border border-white/5">
            DEV ID
          </span>
        </div>

        {/* MIDDLE: Tightened Technology Nodes Composition */}
        <div className="relative z-10 my-auto py-4 flex items-center justify-center">
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-emerald-500/20" aria-hidden="true">
            <line x1="22%" y1="28%" x2="50%" y2="50%" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="78%" y1="28%" x2="50%" y2="50%" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="22%" y1="72%" x2="50%" y2="50%" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="78%" y1="72%" x2="50%" y2="50%" strokeWidth="1" strokeDasharray="3 3" />
          </svg>

          <div className="relative w-full h-[180px] flex items-center justify-center">
            {/* Central Badge */}
            <div className="z-10 px-3.5 py-1.5 rounded-xl bg-[#0A0E0D]/90 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] font-semibold shadow-lg">
              BUILDING MODERN WEB
            </div>

            {/* Node 1: React (Top Left) */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1 left-4 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-emerald-400 shadow-md backdrop-blur-md hover:border-emerald-500/40 transition-colors"
            >
              <RiReactjsLine className="text-xl" />
            </motion.div>

            {/* Node 2: Node.js (Top Right) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1 right-4 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-emerald-400 shadow-md backdrop-blur-md hover:border-emerald-500/40 transition-colors"
            >
              <FaNodeJs className="text-lg" />
            </motion.div>

            {/* Node 3: JavaScript (Bottom Left) */}
            <motion.div
              animate={{ y: [0, -4.5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1 left-4 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-emerald-400 shadow-md backdrop-blur-md hover:border-emerald-500/40 transition-colors"
            >
              <TbBrandJavascript className="text-xl" />
            </motion.div>

            {/* Node 4: Java (Bottom Right) */}
            <motion.div
              animate={{ y: [0, -5.5, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-1 right-4 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-emerald-400 shadow-md backdrop-blur-md hover:border-emerald-500/40 transition-colors"
            >
              <FaJava className="text-xl" />
            </motion.div>
          </div>
        </div>

        {/* BOTTOM: Technical Footer Status */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/5 pt-3.5 text-[11px] font-mono text-gray-400">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="tracking-wider uppercase text-emerald-400 font-medium">
              Building / Learning / Shipping
            </span>
          </div>
          <span className="text-gray-500 font-medium">DEV / 2026</span>
        </div>
      </div>
    </div>
  );
};

export default AboutImg;


