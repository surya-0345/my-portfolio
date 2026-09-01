import React from "react";
import { motion } from "framer-motion";

const ResumeText = () => {
  const lineRevealVariants = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="flex flex-col gap-3 max-w-[780px] text-left select-none">
      {/* Section Identifier */}
      <div className="flex items-center gap-2">
        <span className="h-[2px] w-4 bg-emerald-400 rounded-full" />
        <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
          06 / RESUME
        </span>
      </div>

      {/* Editorial Heading */}
      <div className="flex flex-col leading-[1.12] font-sans">
        <div className="overflow-hidden">
          <motion.h2
            variants={lineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[clamp(2.2rem,4.2vw,3.6rem)] font-extrabold text-[#F4F7F5]"
          >
            Want the complete picture?
          </motion.h2>
        </div>
        <div className="overflow-hidden">
          <motion.h2
            variants={lineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[clamp(2.2rem,4.2vw,3.6rem)] font-extrabold text-[#F4F7F5]"
          >
            Here’s{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
              my resume.
            </span>
          </motion.h2>
        </div>
      </div>

      {/* Supporting Copy */}
      <p className="text-[#909A95] text-base md:text-lg leading-relaxed max-w-[720px] pt-1">
        A concise overview of my professional experience, technical skills,
        projects, education, and development background.
      </p>
    </div>
  );
};

export default ResumeText;
