import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

const FeaturedProjects = () => {
  const modwinCapabilities = [
    "Lead & Sales Workflows",
    "Projects & Material Workflows",
    "Vendor Quotes & Purchasing",
    "Inventory & HR Workflows",
    "Role-Based Access (RBAC)",
    "Dashboards & Reporting",
  ];

  const modwinTech = [
    "React.js",
    "Vite",
    "JavaScript",
    "Tailwind CSS",
    "React Router",
    "Node.js",
    "Express.js",
    "REST APIs",
    "MySQL",
    "JWT",
    "RBAC",
  ];

  const modwinModules = [
    "PRESALES",
    "SALES",
    "PROJECTS",
    "PURCHASE",
    "INVENTORY",
    "HR",
  ];

  return (
    <div className="flex flex-col gap-12 select-none">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-500/20">
          FEATURED PROFESSIONAL WORK
        </span>
      </div>

      {/* ==================== PROJECT 01: MODWIN ==================== */}
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[28px] p-6 md:p-10 shadow-2xl overflow-hidden flex flex-col gap-8 group hover:border-white/20 transition-all duration-300"
      >
        {/* Background Subtle Watermark Number '01' */}
        <div
          className="absolute top-4 right-6 text-[10rem] md:text-[14rem] font-mono font-extrabold text-white/[0.02] pointer-events-none select-none -z-0 leading-none"
          aria-hidden="true"
        >
          01
        </div>

        {/* Ambient Radial Lighting */}
        <div
          className="absolute -top-20 -right-20 w-[350px] h-[350px] rounded-full opacity-25 blur-[120px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(46, 230, 166, 0.25) 0%, transparent 70%)",
          }}
        />

        {/* Top Metadata Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-emerald-400">
              01 /
            </span>
            <span className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider">
              PROFESSIONAL PROJECT • VYOMTELOS CONSULTING
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
              LIVE APPLICATION
            </span>
          </div>
        </div>

        {/* Main Content & Abstract Browser Visual Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Project Details (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                Modwin
              </h3>
              <p className="text-sm font-mono text-emerald-400 font-medium">
                Enterprise ERP Management System
              </p>
            </div>

            <p className="text-[#929D97] text-base leading-relaxed">
              A role-based enterprise ERP platform designed to manage
              interconnected business operations across presales, sales,
              projects, purchasing, materials, inventory, and HR workflows.
            </p>

            {/* Capability Badges */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                CORE CAPABILITIES
              </span>
              <div className="flex flex-wrap gap-2">
                {modwinCapabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-xs font-medium px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-gray-300"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Tech Stack */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                VERIFIED TECH STACK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {modwinTech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-400/10 border border-emerald-500/20 text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-3">
              <a
                href="https://modwin.vyomtelosconsulting.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Modwin live application"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold text-sm hover:bg-emerald-300 transition-all shadow-lg hover:shadow-emerald-500/20 group/btn"
              >
                <span>View Live Application</span>
                <FiExternalLink className="text-base group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right: Abstract ERP Product Interface Preview Visual (5 cols) */}
          <div className="lg:col-span-5 relative bg-[#0A0E0D]/90 border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col gap-4 overflow-hidden group-hover:border-emerald-500/30 transition-all">
            {/* Mock Browser Header Bar */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-[10px] font-mono text-gray-500 truncate max-w-[200px]">
                modwin.vyomtelosconsulting.com
              </span>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ERP SYS
              </span>
            </div>

            {/* ERP Modules Architecture Nodes Visual */}
            <div className="relative py-4 grid grid-cols-2 gap-2.5">
              {modwinModules.map((mod) => (
                <div
                  key={mod}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/40 hover:bg-white/[0.05] transition-all"
                >
                  <span className="text-[10px] font-mono font-bold text-gray-300">
                    {mod}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
              ))}
            </div>

            {/* Integration Workflow Footer */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span>INTEGRATED SYSTEM</span>
              <span className="text-emerald-400 font-semibold">RBAC ENABLED</span>
            </div>
          </div>
        </div>
      </motion.article>

      {/* ==================== PROJECT 02: ONDROP ==================== */}
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[28px] p-6 md:p-10 shadow-2xl overflow-hidden flex flex-col gap-8 group hover:border-white/20 transition-all duration-300"
      >
        {/* Background Subtle Watermark Number '02' */}
        <div
          className="absolute top-4 right-6 text-[10rem] md:text-[14rem] font-mono font-extrabold text-white/[0.02] pointer-events-none select-none -z-0 leading-none"
          aria-hidden="true"
        >
          02
        </div>

        {/* Ambient Radial Lighting */}
        <div
          className="absolute -top-20 -left-20 w-[350px] h-[350px] rounded-full opacity-25 blur-[120px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(35, 199, 183, 0.25) 0%, transparent 70%)",
          }}
        />

        {/* Top Metadata Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-teal-400">
              02 /
            </span>
            <span className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider">
              PROFESSIONAL PROJECT • VYOMTELOS CONSULTING
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
              LIVE APPLICATION
            </span>
          </div>
        </div>

        {/* Main Content & Architecture Visual Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Platform Ecosystem & Panel Visual Preview (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative bg-[#0A0E0D]/90 border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col gap-4 overflow-hidden group-hover:border-teal-500/30 transition-all">
            {/* Mock Browser Header Bar */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-[10px] font-mono text-gray-500 truncate max-w-[200px]">
                delivery.vyomtelosconsulting.com
              </span>
              <span className="text-[9px] font-mono text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded border border-teal-500/20">
                FOOD DELIVERY PLATFORM
              </span>
            </div>

            {/* Platform Ecosystem Nodes Visual */}
            <div className="py-2 flex flex-col gap-3">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest text-center">
                PLATFORM ECOSYSTEM
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-emerald-500/20 text-center">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 block">
                    ADMIN PANEL
                  </span>
                  <span className="text-[9px] text-gray-400 block mt-0.5">
                    Orders • Payments • Ads
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-teal-500/20 text-center">
                  <span className="text-[10px] font-mono font-bold text-teal-400 block">
                    RESTAURANT PANEL
                  </span>
                  <span className="text-[9px] text-gray-400 block mt-0.5">
                    Products • Add-ons • Orders
                  </span>
                </div>
              </div>
            </div>

            {/* Real-time Architecture Signal Visual */}
            <div className="pt-3 border-t border-white/5 flex flex-col gap-2 text-[10px] font-mono">
              <div className="flex items-center justify-between text-gray-400">
                <span>WORKFLOW PIPELINE</span>
                <span className="text-teal-400 font-semibold">REAL-TIME ACTIVE</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-[10px] flex-wrap">
                <span>React UI</span>
                <span className="text-teal-400/60">→</span>
                <span>REST API</span>
                <span className="text-teal-400/60">→</span>
                <span>Node/Express</span>
                <span className="text-teal-400/60">→</span>
                <span>MySQL</span>
              </div>
              <div className="flex items-center gap-1.5 text-teal-400 text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>Socket.IO Integration</span>
              </div>
            </div>
          </div>

          {/* Right: Project Details & My Contribution (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-teal-300 transition-colors">
                OnDrop
              </h3>
              <p className="text-sm font-mono text-teal-400 font-medium">
                Food Delivery & Restaurant Management Platform
              </p>
            </div>

            {/* Overview */}
            <p className="text-[#929D97] text-base leading-relaxed">
              OnDrop is a food delivery and restaurant management web platform
              built to manage restaurants, products, orders, payments,
              advertisements, customers, and delivery partners.
            </p>

            {/* My Role Subsection */}
            <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-widest">
                  MY ROLE — WEB DEVELOPER
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed font-normal">
                Worked on the Admin Panel and Restaurant/Vendor Panel, focusing
                on React-based UI development, API integration, operational
                workflows, dashboard functionality, and application maintenance.
              </p>

              {/* Contribution Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  "React UI",
                  "API Integration",
                  "Order Management",
                  "Product & Add-ons",
                  "Payment Settlement",
                  "Advertisement Workflows",
                  "Dashboard",
                  "Bug Fixing",
                ].map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Tech Stack (Hierarchical) */}
            <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                VERIFIED TECH STACK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {/* Primary */}
                {["React.js", "Node.js", "Express.js", "MySQL"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-teal-400/10 border border-teal-500/30 text-teal-300"
                  >
                    {tech}
                  </span>
                ))}
                {/* Secondary */}
                {[
                  "Vite",
                  "Tailwind CSS",
                  "Framer Motion",
                  "REST API",
                  "Socket.IO",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-white/[0.03] border border-white/5 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
                {/* Tools */}
                {["Swagger", "Postman", "Git", "GitHub"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.02] border border-white/5 text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-3">
              <a
                href="https://delivery.vyomtelosconsulting.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open OnDrop live application"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-teal-400 text-slate-950 font-semibold text-sm hover:bg-teal-300 transition-all shadow-lg hover:shadow-teal-500/20 group/btn"
              >
                <span>View Live Application</span>
                <FiExternalLink className="text-base group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default FeaturedProjects;
