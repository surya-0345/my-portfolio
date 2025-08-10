import React from "react";

const Skillssingle = ({ imgSvg, text }) => {
  return (
    <div className="hover:-translate-y-10 transition-all duration-500">
      <div className="flex flex-col items-center gap-2 relative">
        <div
          className="bg-white text-cyan h-[100px] w-[100px] flex items-center justify-center rounded-full hover:text-darkGrey
        hover:scale-105 transform transition-all duration-500 text-4xl border-4 border-green-500 
        "
        >
          {imgSvg}
        </div>
        <p className="text-white font-bold">{text}</p>
      </div>
      <div className="w-[100px] h-[200px] bg- absolute top-[50px] -z-10 border border-green-300"></div>
    </div>
  );
};

export default Skillssingle;
