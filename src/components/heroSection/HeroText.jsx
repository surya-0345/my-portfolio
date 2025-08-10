import React from "react";
import { Typewriter } from 'react-simple-typewriter';

const HeroText = () => {
  return (
    <div className="flex flex-col h-full justify-center items-center gap-4 md:text-left sm:text-center md:ml-3">
      {/* <h2 className="lg:text-2xl sm:text-xl text-[#1FAB89] uppercase">
        Full-Stack Developer | Java | Spring Boot | React
      </h2> */}

<h2 className="lg:text-2xl sm:text-xl text-[#1FAB89] uppercase font-semibold">
  <Typewriter
    words={[
      'Full-Stack Developer',
      'Java | Spring Boot',
      'React | Tailwind'
    ]}
    loop={true}
    cursor
    cursorStyle="|"
    typeSpeed={80}
    deleteSpeed={30}
    delaySpeed={1200}
  />
</h2>


      <h1 className="font-special md:text-[1.8rem] lg:text-5xl sm:text-3xl font-bold text-[#42E6A4]">
      SURIYA PRAKASH B
      </h1>
      <p className="md:w-[700px] text-justify text-lightGrey">
        I’m a Java Full-Stack Developer with a strong foundation in Java, Spring
        Boot, React.js, MySQL, and modern web technologies. I enjoy building
        responsive web applications, solving real-world problems through clean
        code, and continuously learning to improve my skills and deliver
        effective solutions.
      </p>
    </div>
  );
};

export default HeroText;
