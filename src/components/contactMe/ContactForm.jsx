import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiSend, FiCheckCircle, FiAlertCircle, FiLoader } from "react-icons/fi";

const ContactForm = () => {
  const formRef = useRef();

  // Form State
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
    company: "", // Honeypot field
  });

  // UI Status State: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState("idle");

  // Inline Validation Errors
  const [errors, setErrors] = useState({});

  const MAX_MESSAGE_LENGTH = 1000;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear specific error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.user_name.trim()) {
      newErrors.user_name = "Please enter your name.";
    }

    if (!formData.user_email.trim()) {
      newErrors.user_email = "Enter a valid email address.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.user_email.trim())) {
        newErrors.user_email = "Enter a valid email address.";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please write a message.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Honeypot check: If bot filled the hidden company field, silently reject
    if (formData.company) {
      return;
    }

    // 2. Validate client fields
    if (!validateForm()) {
      return;
    }

    setStatus("sending");

    // 3. EmailJS Form Submission
    emailjs
      .sendForm(
        "service_b6repx7", // service ID
        "template_yj6my68", // template ID
        formRef.current,
        "TTORD1thPaG9r_RJU" // public key
      )
      .then(
        () => {
          setStatus("success");
          setFormData({
            user_name: "",
            user_email: "",
            subject: "",
            message: "",
            company: "",
          });
          setErrors({});
        },
        (error) => {
          console.error("EmailJS Submission Error:", error);
          setStatus("error");
        }
      );
  };

  return (
    <div className="relative bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 md:p-8 shadow-2xl overflow-hidden select-none">
      {/* Faint Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* Ambient Radial Lighting */}
      <div
        className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full opacity-25 blur-[100px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(46, 230, 166, 0.2) 0%, transparent 70%)",
        }}
      />

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative z-10 flex flex-col gap-5">
        {/* Hidden Honeypot Field for Spam Protection */}
        <div className="hidden aria-hidden=true" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Your Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="user_name" className="text-xs font-mono font-semibold text-gray-300">
              Your Name <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              id="user_name"
              name="user_name"
              value={formData.user_name}
              onChange={handleChange}
              autoComplete="name"
              required
              placeholder="Suriya Prakash"
              aria-invalid={errors.user_name ? "true" : "false"}
              aria-describedby={errors.user_name ? "name-error" : undefined}
              className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-500 focus:outline-none transition-all ${errors.user_name
                ? "border-red-500/60 focus:border-red-500"
                : "border-white/10 focus:border-emerald-400 focus:bg-white/[0.05]"
                }`}
            />
            {errors.user_name && (
              <span id="name-error" className="text-[11px] font-mono text-red-400 pt-0.5" aria-live="polite">
                {errors.user_name}
              </span>
            )}
          </div>

          {/* Your Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="user_email" className="text-xs font-mono font-semibold text-gray-300">
              Your Email <span className="text-emerald-400">*</span>
            </label>
            <input
              type="email"
              id="user_email"
              name="user_email"
              value={formData.user_email}
              onChange={handleChange}
              autoComplete="email"
              required
              placeholder="you@example.com"
              aria-invalid={errors.user_email ? "true" : "false"}
              aria-describedby={errors.user_email ? "email-error" : undefined}
              className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-500 focus:outline-none transition-all ${errors.user_email
                ? "border-red-500/60 focus:border-red-500"
                : "border-white/10 focus:border-emerald-400 focus:bg-white/[0.05]"
                }`}
            />
            {errors.user_email && (
              <span id="email-error" className="text-[11px] font-mono text-red-400 pt-0.5" aria-live="polite">
                {errors.user_email}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Subject (Optional) */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="subject" className="text-xs font-mono font-semibold text-gray-300 flex items-center justify-between">
            <span>Subject</span>
            <span className="text-[10px] text-gray-500 font-normal">Optional</span>
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            autoComplete="off"
            placeholder="Project Opportunity / Collaboration"
            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 focus:bg-white/[0.05] transition-all"
          />
        </div>

        {/* Row 3: Message & Character Counter */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="message" className="text-xs font-mono font-semibold text-gray-300">
              Message <span className="text-emerald-400">*</span>
            </label>
            <span className="text-[10px] font-mono text-gray-500">
              {formData.message.length} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>

          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={MAX_MESSAGE_LENGTH}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="How can I help you build your next application?"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-500 focus:outline-none transition-all resize-y min-h-[140px] max-h-[260px] ${errors.message
              ? "border-red-500/60 focus:border-red-500"
              : "border-white/10 focus:border-emerald-400 focus:bg-white/[0.05]"
              }`}
          />
          {errors.message && (
            <span id="message-error" className="text-[11px] font-mono text-red-400 pt-0.5" aria-live="polite">
              {errors.message}
            </span>
          )}
        </div>

        {/* INLINE SUCCESS PANEL */}
        {status === "success" && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-start gap-3 text-xs" aria-live="polite">
            <FiCheckCircle className="text-lg text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-white text-sm">Message sent successfully!</span>
              <p className="text-gray-300">Thanks for reaching out. I’ll get back to you soon.</p>
            </div>
          </div>
        )}

        {/* INLINE ERROR PANEL */}
        {status === "error" && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-start gap-3 text-xs" aria-live="polite">
            <FiAlertCircle className="text-lg text-red-400 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-white text-sm">Couldn’t send your message.</span>
              <p className="text-gray-300">
                Please try again, or contact me directly by email at{" "}
                <a href="mailto:suriyaprakashb0208@gmail.com" className="underline text-emerald-400">
                  suriyaprakashb0208@gmail.com
                </a>.
              </p>
            </div>
          </div>
        )}

        {/* Submit Row & Microcopy */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/5">
          <div className="flex flex-col text-[11px] text-gray-400 font-mono">
            <span>Your message goes directly to my inbox.</span>
            <span className="text-[10px] text-gray-500">Your contact details are used only to respond.</span>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold text-sm hover:bg-emerald-300 transition-all shadow-lg hover:shadow-emerald-500/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shrink-0 group"
          >
            {status === "sending" ? (
              <>
                <FiLoader className="text-base animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send message</span>
                <FiSend className="text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
