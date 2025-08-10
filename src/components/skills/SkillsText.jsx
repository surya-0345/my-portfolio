import React from "react";

const SkillsText = () => {
  return (
    <div className="flex sm:flex-col sm:items-center sm:justify-center">
      <h2 className="font-sans mb-5 text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-green-500">My Skills</h2>
      <p className=" py-2 px-4 text-justify mb-8 mt-2 max-w-[1200px]">
        I have hands-on experience with a wide range of technologies across both
        frontend and backend development. On the frontend, I work with HTML,
        CSS, Tailwind CSS, JavaScript, and React.js to create clean, responsive
        user interfaces. On the backend, I use Java, Spring Boot, and MySQL to
        build robust APIs and manage databases. I’m also familiar with tools
        like Firebase, Git, Postman, IntelliJ, and Eclipse, which help
        streamline and test my development workflow.
      </p>
    </div>
  );
};

export default SkillsText;
