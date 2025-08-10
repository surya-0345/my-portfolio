import React from "react";
import { motion } from "framer-motion";

const ResumeMain = () => {
  return (
    <section
      id="resume"
      className="py-20 px-6 dark:bg-[#121212] bg-gray-100"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-green-500 mb-10">
          📄 My Resume
        </h2>

        {/* Animated Resume Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 dark:border-darkBrown"
        >
          <iframe
            src="/resume.pdf"
            title="My Resume"
            className="w-full h-[700px] sm:h-[800px] rounded-xl"
          ></iframe>
        </motion.div>

        {/* Download Button */}
        <a
          href="/resume.pdf"
          download
          className="inline-block mt-8 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-green-600 hover:to-emerald-400 transition-all duration-300 text-white font-semibold rounded-full shadow-md"
        >
          ⬇️ Download Resume
        </a>
      </div>
    </section>
  );
};

export default ResumeMain;
