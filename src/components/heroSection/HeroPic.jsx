import React from "react";
import { PiStarLight } from "react-icons/pi";
const HeroPic = () => {
  return (
    <div className="flex h-full justify-center items-center">
      <img
        src="../../public/images/143.png"
        alt=""
        className="sm:max-h-[220px] w-auto md:max-h-[400px]"
      />
      <div className="absolute flex justify-center items-center -z-10 animate-pulse">
        <PiStarLight className="md:h-[90%] sm:h-[80%] md:min-h-[500px] sm:min-h-[270px] w-auto text-[#42E6A4] blur-md animate-[spin_20s_linear_infinite]" />
      </div>
    </div>
  );
};

export default HeroPic;
