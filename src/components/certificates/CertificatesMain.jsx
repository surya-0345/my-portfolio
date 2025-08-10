import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const CertificatesMain = () => {
  return (
    <section
      id="certificates"
      className="min-h-screen py-20 px-6 sm:px-10 lg:px-20 bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] dark:from-[#121212] dark:to-[#1f1f1f] text-white"
    >
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-green-500">
          🏅 Certificate
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-300">
          Recognized Certification in Full Stack Java Development
        </p>
      </div>

      <div className="max-w-3xl mx-auto transition-transform duration-500 group">
        <div className="rounded-2xl bg-white/5 border border-gray-700 backdrop-blur-xl shadow-xl p-8 sm:p-12 hover:scale-[1.01] transition duration-300">
          <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-6">
            Certified Full Stack Java Development Course
          </h3>

          <div className="space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">
            <p>
              <span className="font-semibold text-white">Issued by:</span>{" "}
              Brainery Spot Technology, Coimbatore
            </p>
            <p>
              <span className="font-semibold text-white">Name:</span> Mr. Suriya
              Prakash B
            </p>
            <p>
              <span className="font-semibold text-white">Duration:</span> 3 Months
            </p>
            <p>
              <span className="font-semibold text-white">Completion Date:</span>{" "}
              24 March 2024
            </p>
            <p>
              <span className="font-semibold text-white">Description:</span>{" "}
              Learned and practiced Full Stack Java Development (Core Java,
              Spring Boot, MySQL, React.js), with hands-on project implementation
              and excellence in performance.
            </p>
          </div>

          <div className="mt-10">
            <a
              href="https://drive.google.com/file/d/1XV3peahWAmOn3j7h5h3NSsOmt13fWW-_/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-medium text-sm rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-400 transition-all duration-300"
            >
              View Certificate <FaExternalLinkAlt className="ml-2 text-sm" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificatesMain;
