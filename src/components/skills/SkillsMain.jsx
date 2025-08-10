import React from "react";
import SkillsText from "./SkillsText";
import SkillsAll from "./SkillsAll";
import SkillsAllSm from "./SkillsAllSm";
import SkillImg from "./SkillImg";

const SkillsMain = () => {
  return (
    <div id="skills" className="lg:h-140 mt-8">
      <div className="">
        <SkillsText />
      </div>
      
      <div className="absolute w-full lg:block sm:hidden">
        <SkillsAll />
      </div>
      <div className="sm:block lg:hidden ">
        <SkillsAllSm />
      </div>
      <div className="relative lg:top-63">
         <SkillImg/>
     </div>
      
    </div>
  );
};

export default SkillsMain;
