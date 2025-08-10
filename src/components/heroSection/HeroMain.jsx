import React from "react";
import HeroText from "./HeroText";
import HeroPic from "./HeroPic";
import HeroGradient from "./HeroGradient";

const HeroMain = () => {
  return (
    <div className="pt-40 pb-16">
      <div className="flex sm:flex-col md:flex-row max-w-[1200px] mx-auto justify-between items-center px-4 relative rounded-2xl bg-white/5 border border-gray-700 backdrop-blur-xl shadow-xl p-8 sm:p-12">
        <HeroText />
        <HeroPic />
        <HeroGradient />
      </div>
    </div>
  );
};

export default HeroMain;
