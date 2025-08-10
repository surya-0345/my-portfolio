import React from "react";
// import Img from "../../../public/images/abouMe.png";
import Img from "../../../public/images/ss.png";

const AboutImg = () => {
  return (
    <div className="h-[500px] w-[300px] relative">
      <div className="h-[400px] w-[300px] rounded-[100px] absolute overflow-hidden">
        <img src={Img} alt="My Image" className="h-full w-auto object-fill" />
      </div>
      <div className="h-[400px] w-[250px] bg-[#6DECB9] absolute bottom-[90px] left-[-30px] rounded-bl-[120px] rounded-tr-[120px] rounded-br-[20px] rounded-tl-[20px] -z-10"></div>
    </div>
  );
};

export default AboutImg;
