import React from "react";
import { motion } from "framer-motion";

const SkillsText = () => {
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
          03 / SKILLS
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
            Tools I use to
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
            turn{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
              ideas into products.
            </span>
          </motion.h2>
        </div>
      </div>

      {/* Concise Supporting Text */}
      <p className="text-[#909A95] text-base md:text-lg leading-relaxed max-w-[680px] pt-1">
        A practical toolkit spanning modern frontend development, backend
        systems, databases, security, and the tools I use to build and ship
        reliable web applications.
      </p>
    </div>
  );
};

export default SkillsText;

