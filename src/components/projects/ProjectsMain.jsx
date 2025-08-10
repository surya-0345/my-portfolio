import React from "react";
import { FaReact, FaLink, FaGithub } from "react-icons/fa";
import {
  SiSpringboot,
  SiTailwindcss,
  SiMysql,
  SiPostman,
} from "react-icons/si";
import { motion } from "framer-motion";

const iconMap = {
  React: <FaReact className="text-cyan-400 text-lg" />,
  TailwindCSS: <SiTailwindcss className="text-sky-400 text-lg" />,
  "Spring Boot": <SiSpringboot className="text-green-600 text-lg" />,
  Postman: <SiPostman className="text-orange-500 text-lg" />,
  MySQL: <SiMysql className="text-blue-500 text-lg" />,
};

const ProjectsMain = () => {
  const projects = [
    {
      title: "Daily Work Tracker",
      description:
        "A full stack app to manage daily tasks with CRUD operations, login system, and API testing.",
      technologies: ["React", "TailwindCSS", "Spring Boot", "Postman", "MySQL"],
      github: "https://github.com/surya-0345/work-tracker.git",
      demo: "https://aacworktracker.netlify.app/",
    },
    {
      title: "Online Resume Generator",
      description:
        "Generates resumes dynamically from user inputs. Includes login, preview, and PDF export.",
      technologies: ["React", "TailwindCSS", "Spring Boot"],
      github: "https://coe.aactni.edu.in/resume/index.php",
      demo: "#",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "Responsive portfolio to showcase skills, projects, and certifications. Built with modern UI.",
      technologies: ["React", "TailwindCSS"],
      github: "https://github.com/surya-0345/my-portfolio.git",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 sm:px-10 bg-gradient-to-b from-[#0f0f0f] to-[#1e1e1e] text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center mb-16 text-[#2ecc71]">
          💼 My Projects
        </h2>

        <div className="grid gap-12 sm:grid-cols-1 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group rounded-xl border border-gray-800 bg-[#121212] p-6 shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold text-white group-hover:text-[#7ADAA5] transition mb-3">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="font-medium mb-2 text-gray-300">Tech Stack</h4>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-1 px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-200"
                    >
                      {iconMap[tech] || "🛠️"} {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm bg-gray-800 text-white px-4 py-2 rounded-full hover:bg-[#009990] hover:text-white transition"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm bg-[#009990] text-white px-4 py-2 rounded-full hover:bg-[#00A86B] transition"
                >
                  <FaLink /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsMain;
