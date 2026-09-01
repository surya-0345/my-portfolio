import React from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const SecondaryProjects = () => {
  const secondaryProjects = [
    {
      number: "03",
      name: "Daily Work Tracker",
      classification: "Full-Stack Development Project",
      status: "LOCAL DEVELOPMENT",
      description:
        "A full-stack work management application for recording daily work, managing authenticated access, and viewing structured dashboards and reports.",
      capabilities: [
        "Authentication",
        "Work Logs",
        "Dashboards",
        "Reports",
        "Admin",
      ],
      techStack: [
        "React.js",
        "Spring Boot",
        "REST APIs",
        "Spring Security",
        "JWT",
        "MySQL",
      ],
      githubUrl: "https://github.com/surya-0345/work-tracker.git",
    },
    {
      number: "04",
      name: "Smart Learning Study Notes Platform",
      classification: "Full-Stack Development Project",
      status: "LOCAL DEVELOPMENT",
      description:
        "A collaborative learning platform for managing study notes, sharing academic resources, and supporting structured learner interaction through Q&A and moderation features.",
      capabilities: [
        "Authentication",
        "Study Notes",
        "Q&A",
        "Comments",
        "Upvotes",
        "Moderation",
      ],
      techStack: [
        "React.js",
        "Spring Boot",
        "REST APIs",
        "Spring Security",
        "MySQL",
        "JPA / Hibernate",
      ],
      githubUrl: null,
    },
  ];

  return (
    <div className="flex flex-col gap-6 pt-10 border-t border-white/5 select-none">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest bg-white/[0.03] px-3 py-1 rounded-full border border-white/5 w-fit">
          SELECTED DEVELOPMENT PROJECTS
        </span>
        <p className="text-xs text-gray-500 font-mono pt-1">
          Additional full-stack projects that strengthened my frontend, backend,
          authentication, and database development foundation.
        </p>
      </div>

      {/* 2-Column Compact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {secondaryProjects.map((project, idx) => (
          <motion.article
            key={project.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.12 }}
            className="group relative bg-[#101513]/70 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col justify-between gap-5 hover:border-emerald-500/20 hover:bg-[#101513]/90 transition-all duration-300"
          >
            <div className="flex flex-col gap-3">
              {/* Header Row */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {project.number} /
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    {project.classification}
                  </span>
                </div>

                <span className="text-[9px] font-mono font-semibold text-gray-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5 uppercase">
                  {project.status}
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-1">
                <h4 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {project.name}
                </h4>
                <p className="text-xs text-[#929D97] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Capability Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/5 text-gray-300"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer: Tech Stack & Optional Source Action */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex flex-wrap gap-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-[10px] text-gray-400">
                    {tech} •
                  </span>
                ))}
              </div>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} source code on GitHub`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group/link"
                >
                  <FaGithub className="text-xs" />
                  <span>View Source</span>
                  <FiExternalLink className="text-[10px] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              ) : (
                <span className="text-[10px] text-gray-500 shrink-0">
                  SOURCE PROJECT
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default SecondaryProjects;
