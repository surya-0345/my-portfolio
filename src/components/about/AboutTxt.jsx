import React from "react";
import { Link } from "react-scroll";

const AboutTxt = () => {
  return (
    <div className="flex flex-col sm:items-center sm:text-center md:items-start md:text-left md:-mt-16">
      <h1 className="text-4xl font-mono mb-4 sm:text-5xl font-bold tracking-tight bg-clip-text text-green-500">
        About Me
      </h1>

      <p className="text-justify">
        Aspiring and enthusiastic Java Full Stack Developer with a strong
        academic background in Computer Applications (BCA and MCA) and hands-on
        training in Java full stack technologies. Skilled in Java, Spring Boot,
        MySQL, and React.js, with working knowledge of frontend tools like HTML,
        CSS, Tailwind CSS, and version control with Git & GitHub. Familiar with
        tools like Postman, IntelliJ, and Eclipse, and comfortable using
        Firebase for authentication and data storage. Passionate about building
        scalable, user-friendly web applications and eager to contribute to a
        dynamic development team. Ready to take on real-world challenges as a
        Software Developer.
      </p>

      {/* Smooth scroll button */}
      <Link
        to="projects" // matches id in Projects section
        smooth={true}
        duration={500}
        offset={-70} // adjust if you have a fixed navbar
      >
        <button className="border border-[#42E6A4] rounded-full py-2 px-4 mt-5 cursor-pointer bg-gradient-to-r from-emerald-500 to-green-600 hover:from-green-600 hover:to-emerald-400 transition-all duration-500 md:self-start sm:self-center">
          My Projects
        </button>
      </Link>
    </div>
  );
};

export default AboutTxt;
