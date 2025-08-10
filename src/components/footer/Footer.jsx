import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#1A1A1A] border-t border-gray-200 dark:border-gray-700 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo or Name */}
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
          © {new Date().getFullYear()} Suriyaprakash B
        </h2>

        {/* Social Media Links */}
        <div className="flex space-x-6 text-xl">
          <a
            href="https://github.com/surya-0345"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-cyan-600 dark:text-gray-300 dark:hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>
          <a
            href="http://www.linkedin.com/in/suriya-prakash0345"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-cyan-600 dark:text-gray-300 dark:hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:suryaprakash0345@gmail.com"
            className="text-gray-600 hover:text-cyan-600 dark:text-gray-300 dark:hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
