import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiReactjsLine } from "react-icons/ri";
import { TbBrandJavascript, TbBrandVscode } from "react-icons/tb";
import {
  SiTailwindcss,
  SiSpringboot,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPostman,
} from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";
import {
  FiLayout,
  FiServer,
  FiLock,
  FiBox,
  FiLayers,
  FiCode,
  FiChevronRight,
  FiGlobe,
  FiShield,
} from "react-icons/fi";

export const categoriesData = [
  {
    id: "frontend",
    number: "01",
    label: "Frontend",
    title: "Frontend Development",
    description: "Interfaces that feel fast, clear, and responsive.",
    skills: [
      { name: "React.js", icon: RiReactjsLine, primary: true },
      { name: "JavaScript (ES6+)", icon: TbBrandJavascript, primary: true },
      { name: "Tailwind CSS", icon: SiTailwindcss, primary: true },
      { name: "HTML5", icon: FaHtml5, primary: false },
      { name: "CSS3", icon: FaCss3Alt, primary: false },
      { name: "Responsive Web Design", icon: FiLayout, primary: false },
      { name: "React Router", icon: FiGlobe, primary: false },
      { name: "Axios", icon: FiServer, primary: false },
      { name: "Framer Motion", icon: FiLayers, primary: false },
    ],
  },
  {
    id: "backend",
    number: "02",
    label: "Backend",
    title: "Backend Development",
    description: "Robust APIs, server logic, and scalable architectures.",
    skills: [
      { name: "Node.js", icon: FaNodeJs, primary: true },
      { name: "Express.js", icon: SiExpress, primary: true },
      { name: "REST APIs", icon: FiServer, primary: true },
      { name: "Java", icon: FaJava, primary: false },
      { name: "Spring Boot", icon: SiSpringboot, primary: false },
    ],
  },
  {
    id: "database",
    number: "03",
    label: "Database",
    title: "Databases & Persistence",
    description: "Relational & NoSQL database design, queries, and data integrity.",
    skills: [
      { name: "MySQL", icon: SiMysql, primary: true, support: "Relational" },
      { name: "PostgreSQL", icon: SiPostgresql, primary: true, support: "Relational" },
      { name: "MongoDB", icon: SiMongodb, primary: true, support: "NoSQL" },
    ],
  },
  {
    id: "security",
    number: "04",
    label: "Security & Architecture",
    title: "Security & Architecture",
    description: "Authentication patterns, API design, and structural paradigms.",
    skills: [
      { name: "JWT Authentication", icon: FiLock, primary: true },
      { name: "Spring Security", icon: FiShield, primary: false },
      { name: "Role-Based Access Control", icon: FiLock, primary: false },
      { name: "MVC Architecture", icon: FiBox, primary: false },
      { name: "REST API Architecture", icon: FiLayers, primary: false },
    ],
  },
  {
    id: "tools",
    number: "05",
    label: "Tools & Workflow",
    title: "Tools & Workflow",
    description: "Version control, API testing, package managers, and IDEs.",
    skills: [
      { name: "Git", icon: FaGitAlt, primary: true },
      { name: "GitHub", icon: FaGithub, primary: true },
      { name: "Postman", icon: SiPostman, primary: true },
      { name: "npm", icon: FaNpm, primary: true },
      { name: "VS Code", icon: TbBrandVscode, primary: false },
      { name: "IntelliJ IDEA", icon: FiCode, primary: false },
      { name: "Eclipse", icon: FiCode, primary: false },
    ],
  },
];

const SkillsAll = () => {
  const [activeCategoryId, setActiveCategoryId] = useState("frontend");
  const activeCategory =
    categoriesData.find((cat) => cat.id === activeCategoryId) || categoriesData[0];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start select-none">
      {/* LEFT COLUMN: Stack Index Vertical Selector (32% width ~4/12 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-2 bg-[#101513]/60 backdrop-blur-xl border border-white/5 p-3 rounded-2xl">
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-3 py-2">
          STACK INDEX
        </span>

        {categoriesData.map((category) => {
          const isActive = category.id === activeCategoryId;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategoryId(category.id)}
              aria-pressed={isActive}
              className={`group relative flex items-center justify-between px-4 py-3.5 rounded-xl text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-white/[0.07] border border-emerald-500/30 text-white shadow-lg"
                  : "text-gray-400 hover:text-gray-200 hover:bg-white/[0.02]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? "text-emerald-400" : "text-gray-500 group-hover:text-gray-400"
                  }`}
                >
                  {category.number}
                </span>
                <span className="text-sm font-semibold">{category.label}</span>
              </div>

              <FiChevronRight
                className={`text-base transition-transform duration-300 ${
                  isActive
                    ? "text-emerald-400 translate-x-1"
                    : "text-gray-600 group-hover:text-gray-400 group-hover:translate-x-0.5"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* RIGHT COLUMN: Interactive Skill Workspace (68% width ~8/12 cols) */}
      <div className="lg:col-span-8 relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 md:p-8 shadow-2xl overflow-hidden min-h-[460px] flex flex-col justify-between">
        {/* Faint Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        {/* Ambient Corner Glow */}
        <div
          className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full opacity-30 blur-[100px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(46, 230, 166, 0.2) 0%, transparent 70%)",
          }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col gap-6 relative z-10"
          >
            {/* Category Header */}
            <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-400">
                  {activeCategory.number} /
                </span>
                <span className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider">
                  {activeCategory.label}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white">
                {activeCategory.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-400 font-normal">
                {activeCategory.description}
              </p>
            </div>

            {/* Skill Tokens Grid */}
            <div className="flex flex-wrap gap-3 py-2">
              {activeCategory.skills.map((skill, index) => {
                const IconComponent = skill.icon;

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className={`group relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-300 cursor-default ${
                      skill.primary
                        ? "bg-white/[0.06] border-emerald-500/30 text-white shadow-md hover:border-emerald-400 hover:bg-white/[0.09] hover:-translate-y-0.5"
                        : "bg-white/[0.02] border-white/5 text-gray-300 hover:border-white/20 hover:text-white hover:-translate-y-0.5"
                    }`}
                  >
                    <IconComponent
                      className={`text-lg transition-transform duration-300 group-hover:scale-110 ${
                        skill.primary ? "text-emerald-400" : "text-gray-400 group-hover:text-emerald-400"
                      }`}
                    />
                    <span className="text-xs md:text-sm font-medium">
                      {skill.name}
                    </span>
                    {skill.support && (
                      <span className="text-[9px] font-mono text-gray-400 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/5 uppercase tracking-wider">
                        {skill.support}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Workspace Footer: Current Focus Signal & Stack Connection */}
        <div className="relative z-10 pt-6 mt-4 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono">
          {/* Current Focus Signal */}
          <div className="flex items-center gap-2 text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-gray-500 uppercase tracking-wider text-[10px]">CURRENT FOCUS —</span>
            <span className="text-emerald-400 font-semibold text-xs">
              React.js • Node.js • Express.js
            </span>
          </div>

          {/* Stack Connection Visual */}
          <div className="flex items-center gap-2 text-[11px] text-gray-400/90 font-mono tracking-wide">
            <span>UI (React)</span>
            <span className="text-emerald-400/60">→</span>
            <span>API (Node/Express)</span>
            <span className="text-emerald-400/60">→</span>
            <span className="text-emerald-400 font-medium">DATA (SQL + MongoDB)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAll;

