import React from "react";

const HeroGradient = () => {
  return (
    <div>
      <div className="shadow-cyanMediumShadow top-0 right-[400px] absolute -z-20 animate-pulse"></div>
      <div className="shadow-cyanMediumShadow top-[300px] left-0 absolute -z-10 animate-pulse opacity-50"></div>
      <div className="shadow-orangeMediumShadow top-[550px] left-0 absolute -z-10 animate-pulse opacity-50"></div>
    </div>
  );
};

export default HeroGradient;
