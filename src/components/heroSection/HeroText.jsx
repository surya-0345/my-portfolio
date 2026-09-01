import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { LuSquareArrowDownRight, LuDownload } from "react-icons/lu";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const HeroText = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const nameLineVariants = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-center items-start gap-4 md:gap-5 w-full max-w-[600px] text-left z-10 select-none"
    >
      {/* 01 - Status Badge Indicator */}
      <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-mono font-medium tracking-wider text-emerald-400 uppercase">
          Software Developer
        </span>
      </motion.div>

      {/* 02 - Greeting */}
      <motion.span variants={itemVariants} className="text-gray-400 text-lg md:text-xl font-medium tracking-wide">
        Hi, I'm
      </motion.span>

      {/* 03 - Main Name Heading with Masked Line Reveal */}
      <div className="flex flex-col leading-[1.04] tracking-tight font-sans">
        <div className="overflow-hidden">
          <motion.h1
            variants={nameLineVariants}
            className="text-[clamp(3.2rem,6vw,6.5rem)] font-extrabold text-[#F4F7F5]"
          >
            SURIYA
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            variants={nameLineVariants}
            className="text-[clamp(3.2rem,6vw,6.5rem)] font-extrabold bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent"
          >
            PRAKASH B
          </motion.h1>
        </div>
      </div>

      {/* 04 - Primary Permanent Role Title */}
      <motion.div variants={itemVariants} className="flex items-center gap-3 pt-1">
        <span className="h-[2px] w-6 bg-emerald-400 rounded-full" />
        <h2 className="text-sm md:text-base font-mono font-bold tracking-widest text-gray-200 uppercase">
          SOFTWARE DEVELOPER
        </h2>
      </motion.div>

      {/* 05 - Technology / Typewriter Line */}
      <motion.div variants={itemVariants} className="flex items-center gap-2 text-xs md:text-sm font-mono text-emerald-400/90 h-7 min-w-[320px]">
        <span className="text-gray-500">Focus —</span>
        <span className="text-emerald-400 font-semibold">
          <Typewriter
            words={[
              "React.js • JavaScript • Tailwind CSS",
              "Node.js • Express.js • REST APIs",
              "MERN Stack Development",
              "Java • Spring Boot • SQL",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={35}
            delaySpeed={1600}
          />
        </span>
      </motion.div>

      {/* 06 - Professional Introduction */}
      <motion.p variants={itemVariants} className="text-[#909A95] text-base md:text-[17px] leading-[1.7] max-w-[600px] font-normal">
        Software Developer experienced in building responsive and scalable web
        applications using React.js, JavaScript, Tailwind CSS, REST APIs, and
        modern web technologies. Currently contributing to real-world software
        projects with modern full-stack development, while also bringing a
        strong foundation in Java, Spring Boot, SQL, and clean software
        development practices.
      </motion.p>

      {/* 07 - CTA Buttons */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
        {/* Primary CTA: Let's Connect */}
        <Link
          to="contact"
          smooth={true}
          duration={500}
          offset={-90}
          className="inline-block"
        >
          <button
            type="button"
            className="group relative overflow-hidden flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.25)] hover:shadow-[0_0_30px_rgba(52,211,153,0.45)] hover:bg-emerald-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            <span>Let’s Connect</span>
            <LuSquareArrowDownRight className="text-lg group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-300" />
          </button>
        </Link>

        {/* Secondary CTA: View Resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:bg-white/[0.08] hover:border-emerald-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
        >
          <LuDownload className="text-emerald-400 text-base" />
          <span>View Resume</span>
        </a>
      </motion.div>

      {/* 08 - Social Connections */}
      <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4 border-t border-white/5 w-full max-w-[600px]">
        <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">
          Connect
        </span>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/surya-0345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FaGithub className="text-base" />
          </a>
          <a
            href="http://www.linkedin.com/in/suriya-prakash0345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FaLinkedin className="text-base" />
          </a>
          <a
            href="mailto:suriyaprakashb0208@gmail.com"
            aria-label="Email Contact"
            className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FaEnvelope className="text-base" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroText;


