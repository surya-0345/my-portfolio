import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiArrowRight } from "react-icons/fi";

const ExperienceCard = () => {
  const responsibilities = [
    "Developing responsive web applications using React.js, JavaScript, Tailwind CSS, and REST APIs.",
    "Building reusable UI components and integrating frontend applications with backend services.",
    "Collaborating with the development team to implement new features, improve existing workflows, and resolve application issues.",
    "Maintaining code quality using Git and GitHub while contributing to ongoing software projects.",
  ];

  const techTokens = [
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "REST APIs",
    "MySQL",
    "Git",
  ];

  const selectedWork = [
    {
      number: "01",
      name: "MODWIN",
      title: "Modwin",
      subtitle: "Enterprise ERP Management System",
      tech: "React • Node • Express • MySQL",
      url: "https://modwin.vyomtelosconsulting.com/",
      ariaLabel: "Open Modwin live application",
    },
    {
      number: "02",
      name: "ONDROP",
      title: "OnDrop",
      subtitle: "Food Delivery Application",
      tech: null,
      url: "https://delivery.vyomtelosconsulting.com/",
      ariaLabel: "Open OnDrop live application",
    },
  ];

  const workflowStages = ["DESIGN", "BUILD", "INTEGRATE", "SHIP"];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start select-none">
      {/* LEFT COLUMN: Minimal Vertical Career Index (30% width ~4/12 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-6 bg-[#101513]/60 backdrop-blur-xl border border-white/5 p-6 rounded-2xl">
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          CAREER INDEX
        </span>

        <div className="flex items-start gap-4">
          {/* Vertical Timeline Marker */}
          <div className="flex flex-col items-center pt-1">
            <span className="font-mono text-xs font-bold text-gray-400">
              2026
            </span>
            <div className="relative w-[2px] h-16 bg-gradient-to-b from-emerald-400 via-emerald-500/40 to-white/10 my-1">
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(46,230,166,0.8)]"
              />
            </div>
            <span className="font-mono text-xs font-bold text-emerald-400">
              NOW
            </span>
          </div>

          {/* Current Role Details */}
          <div className="flex flex-col gap-1.5 pt-0.5">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">
              CURRENT ROLE
            </span>
            <h4 className="text-base md:text-lg font-bold text-white leading-tight">
              Software Developer
            </h4>
            <a
              href="https://vyomtelosconsulting.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-emerald-400 transition-colors w-fit group"
            >
              <span>VyomTelos Consulting</span>
              <FiExternalLink className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Status Callout */}
        <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-gray-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Active Professional Work</span>
        </div>
      </div>

      {/* RIGHT COLUMN: Experience Workspace Card (70% width ~8/12 cols) */}
      <div className="lg:col-span-8 relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col justify-between gap-6 group hover:border-white/15 transition-all duration-300">
        {/* Faint Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        {/* Ambient Corner Lighting */}
        <div
          className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full opacity-25 blur-[100px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(46, 230, 166, 0.2) 0%, transparent 70%)",
          }}
        />

        {/* TOP ROW: Role Title & Metadata */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-5">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Software Developer
            </h3>
            <a
              href="https://vyomtelosconsulting.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-emerald-400 hover:text-emerald-300 transition-colors w-fit group"
            >
              <span className="font-semibold">VyomTelos Consulting</span>
              <FiExternalLink className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <span className="text-xs font-mono font-semibold text-gray-300">
              May 2026 — Present
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 uppercase w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              CURRENT
            </span>
          </div>
        </div>

        {/* MIDDLE: Concise Responsibilities List */}
        <div className="relative z-10 flex flex-col gap-3 py-1">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            CORE RESPONSIBILITIES
          </span>

          <div className="flex flex-col gap-2.5">
            {responsibilities.map((resp, idx) => (
              <div key={idx} className="flex items-start gap-3 group/row">
                <span className="h-[2px] w-3 bg-emerald-400/70 rounded-full mt-2.5 shrink-0 group-hover/row:w-4 group-hover/row:bg-emerald-400 transition-all" />
                <p className="text-sm md:text-[15px] text-[#929D97] leading-relaxed font-normal group-hover/row:text-gray-200 transition-colors">
                  {resp}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* TECH STACK TOKENS */}
        <div className="relative z-10 flex flex-col gap-2.5 pt-3 border-t border-white/5">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            ASSOCIATED STACK
          </span>
          <div className="flex flex-wrap gap-2">
            {techTokens.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-gray-300 hover:border-emerald-500/30 hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* BOTTOM: SELECTED PROFESSIONAL WORK */}
        <div className="relative z-10 flex flex-col gap-3 pt-4 border-t border-white/5">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            SELECTED WORK
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedWork.map((work) => (
              <a
                key={work.number}
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={work.ariaLabel}
                className="group/work flex flex-col justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer text-left focus:outline-none focus:ring-1 focus:ring-emerald-400"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        {work.number} /
                      </span>
                      <span className="text-xs font-mono font-bold text-white tracking-wider group-hover/work:text-emerald-300 transition-colors">
                        {work.name}
                      </span>
                    </div>
                    <FiExternalLink className="text-xs text-gray-500 group-hover/work:text-emerald-400 group-hover/work:translate-x-0.5 group-hover/work:-translate-y-0.5 transition-transform" />
                  </div>

                  <h5 className="text-sm font-bold text-white group-hover/work:text-emerald-400 transition-colors">
                    {work.title}
                  </h5>

                  <p className="text-xs text-gray-400 font-normal">
                    {work.subtitle}
                  </p>

                  {work.tech && (
                    <span className="inline-block text-[10px] font-mono text-gray-500 mt-1.5">
                      {work.tech}
                    </span>
                  )}
                </div>

                <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400 group-hover/work:text-emerald-400 transition-colors">
                  <span>Live Application</span>
                  <span className="text-xs group-hover/work:translate-x-0.5 group-hover/work:-translate-y-0.5 transition-transform">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ACTIVE WORK VISUAL: Workflow Process */}
        <div className="relative z-10 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
          <span className="text-gray-500 uppercase tracking-wider text-[10px]">
            WORKFLOW —
          </span>

          <div className="relative flex items-center gap-3 text-[11px] text-gray-400 overflow-hidden py-1 w-full sm:w-auto">
            {workflowStages.map((stage, i) => (
              <React.Fragment key={stage}>
                <span className="hover:text-emerald-400 transition-colors">
                  {stage}
                </span>
                {i < workflowStages.length - 1 && (
                  <span className="text-emerald-400/50">→</span>
                )}
              </React.Fragment>
            ))}

            {/* Moving Signal Dot */}
            <motion.div
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400 pointer-events-none opacity-60"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
