import React from "react";
import { motion as motionFramer } from "framer-motion";
import AboutTxt from "./AboutTxt";
import AboutImg from "./AboutImg";

const AboutMain = () => {
  const lineRevealVariants = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative bg-[#0A0E0D] pt-10 md:pt-12 lg:pt-14 pb-8 md:pb-10 lg:pb-12 px-4 sm:px-6 md:px-8 overflow-hidden select-none scroll-mt-24"
    >
      {/* Background Subtle Depth Watermark '02' */}
      <div
        className="absolute top-8 left-6 text-[14rem] md:text-[20rem] font-mono font-extrabold text-white/[0.018] pointer-events-none select-none -z-0 leading-none"
        aria-hidden="true"
      >
        02
      </div>


      {/* Subtle Ambient Emerald Lighting */}
      <div
        className="absolute top-1/3 left-0 w-[450px] h-[450px] rounded-full opacity-40 blur-[140px] pointer-events-none -z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(46, 230, 166, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Main Section Inner Container */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col gap-10 md:gap-14">
        {/* Section Identifier & Editorial Heading */}
        <motionFramer.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-2.5 max-w-[760px]"
        >
          {/* Section Identifier */}
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-4 bg-emerald-400 rounded-full" />
            <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
              02 / ABOUT
            </span>
          </div>

          {/* Refined Main Editorial Heading (Reduced by ~15-20% to avoid competing with Hero) */}
          <div className="flex flex-col leading-[1.15] font-sans">
            <div className="overflow-hidden">
              <motionFramer.h2
                variants={lineRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-[#F4F7F5]"
              >
                More than code.
              </motionFramer.h2>
            </div>
            <div className="overflow-hidden">
              <motionFramer.h2
                variants={lineRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-[#F4F7F5]"
              >
                I build{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
                  useful digital experiences.
                </span>
              </motionFramer.h2>
            </div>
          </div>
        </motionFramer.div>

        {/* 2-Column Asymmetric Grid Layout (42% Left Visual, 58% Right Story) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: Developer Identity Visual Panel (5/12 cols ~42%) */}
          <motionFramer.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <AboutImg />
          </motionFramer.div>

          {/* RIGHT: Professional Story Narrative & Snapshot (7/12 cols ~58%) */}
          <motionFramer.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex justify-center lg:justify-start"
          >
            <AboutTxt />
          </motionFramer.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMain;


