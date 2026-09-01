import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiDownload } from "react-icons/fi";

const ResumeContent = () => {
  const metadata = [
    { label: "EXPERIENCE", value: "Professional Software Development" },
    { label: "FOCUS", value: "Modern Web & Full-Stack Development" },
    { label: "BACKGROUND", value: "MCA • BCA" },
    { label: "DOCUMENT", value: "PDF Resume" },
  ];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center select-none">
      {/* LEFT COLUMN: Career Summary & CTAs (60% width ~7/12 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Compact Identity Block */}
        <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
            SURIYA PRAKASH B
          </h3>
          <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest">
            SOFTWARE DEVELOPER
          </span>
          <span className="text-xs font-mono text-gray-400 mt-1">
            React.js • Node.js • Java • Spring Boot
          </span>
        </div>

        {/* 4 Metadata Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-1">
          {metadata.map((item) => (
            <div key={item.label} className="flex flex-col gap-0.5">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                {item.label}
              </span>
              <span className="text-xs md:text-sm font-semibold text-gray-200">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Status Line & Decorative Monospace Path */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-medium">UPDATED • 2026</span>
          </div>

          <span className="text-[11px] text-gray-500/80 font-mono">
            /career/resume.pdf
          </span>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-3">
          {/* Primary Action: View Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Suriya Prakash B resume"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold text-sm hover:bg-emerald-300 transition-all shadow-lg hover:shadow-emerald-500/20 group"
          >
            <span>View Resume</span>
            <FiExternalLink className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Secondary Action: Download PDF */}
          <a
            href="/resume.pdf"
            download="Suriya_Prakash_Resume.pdf"
            aria-label="Download Suriya Prakash B resume PDF"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white hover:border-white/20 hover:bg-white/[0.08] font-medium text-sm transition-all group"
          >
            <FiDownload className="text-xs text-emerald-400 group-hover:translate-y-0.5 transition-transform" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* RIGHT COLUMN: Abstract Document Visualization (40% width ~5/12 cols) */}
      <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
        {/* Ambient Corner Glow */}
        <div
          className="absolute inset-0 w-[300px] h-[300px] mx-auto rounded-full opacity-30 blur-[100px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(46, 230, 166, 0.2) 0%, transparent 70%)",
          }}
        />

        {/* Offset Back Document Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 max-w-[320px] h-[380px] mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/20 translate-x-3 translate-y-3 rotate-6 pointer-events-none"
        />

        {/* Main Rotated Dark Document Card */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 18, rotate: 1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2 }}
          viewport={{ once: true }}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full max-w-[320px] h-[380px] bg-[#101513] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden cursor-default group"
        >
          {/* Faint Background Grid */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
              backgroundSize: "20px 20px",
            }}
          />

          {/* Document Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 relative z-10">
            <div className="flex flex-col">
              <span className="text-[11px] font-mono font-bold text-emerald-400 tracking-wider">
                RESUME
              </span>
              <span className="text-[10px] font-mono text-gray-400">
                SURIYA PRAKASH B
              </span>
            </div>
            <span className="text-[9px] font-mono text-gray-500 px-2 py-0.5 rounded bg-white/[0.04] border border-white/5">
              PDF
            </span>
          </div>

          {/* Abstract Content Lines */}
          <div className="flex flex-col gap-4 my-auto relative z-10">
            {/* PROFILE Section */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                PROFILE
              </span>
              <div className="h-1.5 w-full bg-white/20 rounded-full" />
              <div className="h-1.5 w-4/5 bg-white/10 rounded-full" />
            </div>

            {/* EXPERIENCE Section */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-mono font-bold text-emerald-400/80 uppercase tracking-widest">
                EXPERIENCE
              </span>
              <div className="h-1.5 w-full bg-emerald-400/30 rounded-full" />
              <div className="h-1.5 w-3/4 bg-white/10 rounded-full" />
              <div className="h-1.5 w-1/2 bg-white/10 rounded-full" />
            </div>

            {/* PROJECTS Section */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                PROJECTS
              </span>
              <div className="h-1.5 w-full bg-white/20 rounded-full" />
              <div className="h-1.5 w-2/3 bg-white/10 rounded-full" />
            </div>

            {/* SKILLS Section */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                SKILLS
              </span>
              <div className="flex gap-1.5">
                <div className="h-1.5 w-8 bg-emerald-400/40 rounded-full" />
                <div className="h-1.5 w-10 bg-emerald-400/40 rounded-full" />
                <div className="h-1.5 w-6 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>

          {/* Document Footer */}
          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-gray-500 relative z-10">
            <span>CAREER DOCUMENT</span>
            <span className="text-emerald-400 font-medium">OFFICIAL</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResumeContent;
