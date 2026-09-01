import React from "react";
import { motion } from "framer-motion";
import SkillsText from "./SkillsText";
import SkillsAll from "./SkillsAll";
import SkillsAllSm from "./SkillsAllSm";

const SkillsMain = () => {
  return (
    <section
      id="skills"
      className="relative bg-[#090D0C] pt-10 md:pt-12 lg:pt-14 pb-8 md:pb-10 lg:pb-12 px-4 sm:px-6 md:px-8 overflow-hidden select-none scroll-mt-24"
    >
      {/* Background Subtle Depth Watermark '03' */}
      <div
        className="absolute top-16 right-6 text-[14rem] md:text-[20rem] font-mono font-extrabold text-white/[0.018] pointer-events-none select-none -z-0 leading-none"
        aria-hidden="true"
      >
        03
      </div>

      {/* Subtle Ambient Radial Lighting */}
      <div
        className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full opacity-35 blur-[150px] pointer-events-none -z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(46, 230, 166, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Main Section Inner Container */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col gap-10 md:gap-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <SkillsText />
        </motion.div>

        {/* Desktop Interactive Technical Arsenal (lg screens) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="hidden lg:block w-full"
        >
          <SkillsAll />
        </motion.div>

        {/* Mobile / Tablet Tabbed Workspace (sm/md screens) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="block lg:hidden w-full"
        >
          <SkillsAllSm />
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsMain;

