import React, { useState } from "react";
import { FiMail, FiLinkedin, FiGithub, FiCopy, FiCheck, FiExternalLink } from "react-icons/fi";

const ContactInfo = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = "suriyaprakashb0208@gmail.com";

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(emailAddress).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {
        setCopied(false);
      });
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none bg-[#101513]/60 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-[24px]">
      <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
          LET’S CONNECT
        </span>
        <h3 className="text-xl font-bold text-white">Direct Communication</h3>
        <p className="text-xs text-gray-400">
          The easiest way to reach me is by email or through the form.
        </p>
      </div>

      {/* Contact Methods Stack */}
      <div className="flex flex-col gap-4">
        {/* EMAIL ITEM */}
        <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-400 uppercase">
              <FiMail className="text-emerald-400 text-sm" />
              <span>EMAIL</span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all cursor-pointer"
              aria-label="Copy email address to clipboard"
            >
              {copied ? (
                <>
                  <FiCheck className="text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <a
            href={`mailto:${emailAddress}`}
            className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 transition-colors truncate"
          >
            {emailAddress}
          </a>

          <div className="pt-1 flex items-center justify-between border-t border-white/5 text-[11px] font-mono text-gray-400">
            <span>Prefer email?</span>
            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center gap-1 text-emerald-400 hover:underline group"
            >
              <span>Write an email</span>
              <FiExternalLink className="text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* LINKEDIN ITEM */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all">
          <div className="flex items-center gap-2.5">
            <FiLinkedin className="text-emerald-400 text-base" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                LINKEDIN
              </span>
              <span className="text-xs font-semibold text-white">
                Suriya Prakash B
              </span>
            </div>
          </div>

          <a
            href="http://www.linkedin.com/in/suriya-prakash0345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Suriya Prakash B LinkedIn profile"
            className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors group"
          >
            <span>View profile</span>
            <FiExternalLink className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* GITHUB ITEM */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all">
          <div className="flex items-center gap-2.5">
            <FiGithub className="text-emerald-400 text-base" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                GITHUB
              </span>
              <span className="text-xs font-semibold text-white">
                surya-0345
              </span>
            </div>
          </div>

          <a
            href="https://github.com/surya-0345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Suriya Prakash B GitHub profile"
            className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors group"
          >
            <span>View profile</span>
            <FiExternalLink className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Availability Note */}
      <div className="pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs text-gray-400">
        <span className="relative flex h-2 w-2 mt-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <p className="leading-relaxed">
          Open to meaningful software development opportunities and collaborations.
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;
