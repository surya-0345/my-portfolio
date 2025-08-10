import React from "react";
import AboutTxt from "./AboutTxt";
import AboutImg from "./AboutImg";


const AboutMain = () => {
  return (
    <div id="about" className="flex md:flex-row sm:flex-col gap-12 px-4 max-w-[1200px] mx-auto mt-[100px] justify-between sm:justify-center sm:items-center rounded-2xl bg-white/5 border border-gray-700 backdrop-blur-xl shadow-xl p-8 sm:p-12 ">
      <div>
        <AboutTxt/>
      </div>
      <div>
        <AboutImg/>
      </div>
    </div>
  );
};

export default AboutMain;
