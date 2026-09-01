import React from "react";
import { motion } from "framer-motion";
import ExperienceText from "./ExperienceText";
import ExperienceCard from "./ExperienceCard";

const ExperienceMain = () => {
  return (
    <section
      id="experience"
      className="relative bg-[#080B0A] pt-10 md:pt-12 lg:pt-14 pb-8 md:pb-10 lg:pb-12 px-4 sm:px-6 md:px-8 overflow-hidden select-none scroll-mt-24"
    >
      {/* Background Subtle Depth Watermark '04' */}
      <div
        className="absolute top-16 left-6 text-[14rem] md:text-[20rem] font-mono font-extrabold text-white/[0.018] pointer-events-none select-none -z-0 leading-none"
        aria-hidden="true"
      >
        04
      </div>

      {/* Subtle Ambient Emerald Lighting */}
      <div
        className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full opacity-35 blur-[150px] pointer-events-none -z-0"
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
          <ExperienceText />
        </motion.div>

        {/* Experience Workspace Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="w-full"
        >
          <ExperienceCard />
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceMain;
