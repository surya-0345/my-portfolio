import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactMain = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_q2jtcgk",    // service ID
        "template_nx1gnpi",   // template ID
        form.current,
        "SVf9zHRUUvQojnMfH"     // public key
      )
      .then(
        (result) => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message.");
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#1a1a1f] text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-[#01ff99] mb-10">
          📬 Contact Me
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-6 bg-white/5 p-8 rounded-2xl">
          <div>
            <label className="block text-[#0cee94] mb-1">Your Name</label>
            <input
              type="text"
              name="user_name"
              required
              placeholder="Your name"
              className="w-full px-4 py-2 bg-black/30 border border-cyan-400/10 rounded-lg text-white"
            />
          </div>

          <div>
            <label className="block text-[#0cee94] mb-1">Your Email</label>
            <input
              type="email"
              name="user_email"
              required
              placeholder="Your email"
              className="w-full px-4 py-2 bg-black/30 border border-cyan-400/10 rounded-lg text-white"
            />
          </div>

          <div>
            <label className="block text-[#0cee94] mb-1">Message</label>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Type your message"
              className="w-full px-4 py-2 bg-black/30 border border-cyan-400/10 rounded-lg text-white"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:bg-cyan-500 text-white font-semibold py-3 rounded-full hover:from-green-600 hover:to-emerald-400 transition-all duration-300"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactMain;
