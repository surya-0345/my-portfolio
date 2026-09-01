import React from "react";
import { Link } from "react-scroll";
import { LuSquareArrowDownRight, LuDownload } from "react-icons/lu";

const AboutTxt = () => {
  return (
    <div className="flex flex-col justify-center items-start w-full max-w-[650px] text-left select-none gap-5">
      {/* Small Eyebrow Header */}
      <span className="text-xs font-mono font-semibold tracking-widest text-emerald-400 uppercase">
        WHO I AM
      </span>

      {/* Professional Story Narrative (Two Paragraphs with Refined Spacing) */}
      <div className="space-y-4.5 text-[#929D97] text-base md:text-[17px] leading-[1.75] font-normal">
        <p>
          I’m a{" "}
          <strong className="font-semibold text-white">
            Software Developer
          </strong>{" "}
          focused on building responsive, scalable, and user-friendly web
          applications. My current work involves modern frontend and{" "}
          <strong className="font-semibold text-emerald-400">
            full-stack
          </strong>{" "}
          development using{" "}
          <strong className="font-semibold text-white">React.js</strong>,
          JavaScript, Tailwind CSS, REST APIs, Node.js, and Express.js.
        </p>
        <p>
          Alongside my modern JavaScript stack experience, I bring a strong
          foundation in{" "}
          <strong className="font-semibold text-emerald-400">
            Java + Spring Boot
          </strong>
          , SQL, authentication, and backend development. I enjoy turning
          requirements into clean interfaces, reusable components, and practical
          software solutions while continuously improving the way I design and
          build applications.
        </p>
      </div>

      {/* Career Snapshot Blocks (Refined Equal Column Widths & Perfect Alignment) */}
      <div className="w-full mt-6 mb-3 pt-4.5 pb-2.5 border-y border-white/5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {/* BLOCK 01 */}
          <div className="flex flex-col sm:pr-4 group">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">
              CURRENT
            </span>
            <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
              Software Developer
            </span>
            <span className="text-xs text-gray-500 mt-0.5">
              Professional Development
            </span>
          </div>

          {/* BLOCK 02 */}
          <div className="flex flex-col pt-3 sm:pt-0 sm:px-4 group">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">
              FOCUS
            </span>
            <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
              React / MERN
            </span>
            <span className="text-xs text-gray-500 mt-0.5">
              Modern Web Applications
            </span>
          </div>

          {/* BLOCK 03 */}
          <div className="flex flex-col pt-3 sm:pt-0 sm:pl-4 group">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">
              FOUNDATION
            </span>
            <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
              Java / Spring Boot
            </span>
            <span className="text-xs text-gray-500 mt-0.5">
              Backend & Full-Stack
            </span>
          </div>
        </div>
      </div>

      {/* Current Work Signal Statement */}
      <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>Currently building real-world software products.</span>
      </div>

      {/* Editorial Text-Link CTAs */}
      <div className="flex items-center gap-6 pt-2">
        {/* Primary Link: Explore my work */}
        <Link
          to="projects"
          smooth={true}
          duration={500}
          offset={-90}
          className="group relative inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-emerald-400 transition-colors cursor-pointer py-1"
        >
          <span>Explore my work</span>
          <LuSquareArrowDownRight className="text-base group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 group-hover:w-full transition-all duration-300" />
        </Link>

        {/* Secondary Link: View resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors cursor-pointer py-1"
        >
          <LuDownload className="text-xs text-emerald-400" />
          <span>View resume</span>
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/40 group-hover:w-full transition-all duration-300" />
        </a>
      </div>
    </div>
  );
};

export default AboutTxt;


