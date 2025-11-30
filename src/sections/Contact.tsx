"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function ContactMe() {
  return (
    <section
      id="contact"
      className="relative py-32 bg-white text-black px-6 overflow-hidden"
    >
      {/* Soft Background Glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-b from-cyan-300/20 to-transparent blur-[120px]"></div>

      {/* Header */}
      <div className="relative z-10 text-center mb-20 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
        >
          Get in Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 text-lg mt-4 leading-relaxed"
        >
          Whether you have a project idea, a collaboration request, or just want to
          say hello — I’d love to hear from you.
        </motion.p>
      </div>

      {/* Form + Socials */}
      <div className="relative z-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl border border-black/10 bg-white shadow-sm focus:border-black/30 outline-none transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl border border-black/10 bg-white shadow-sm focus:border-black/30 outline-none transition"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full p-4 rounded-xl border border-black/10 bg-white shadow-sm focus:border-black/30 outline-none resize-none transition"
          />

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="bg-black text-white py-3 rounded-xl text-sm font-medium shadow-md hover:bg-gray-900 transition"
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col justify-center gap-6"
        >
          <h3 className="text-2xl font-semibold">Connect with me</h3>

          <p className="text-gray-600 leading-relaxed">
            You can also reach out through my social platforms or via email. I’m
            always open to meaningful conversations and interesting ideas.
          </p>

          {/* Social Icons */}
          <div className="flex gap-6 text-2xl text-black/60 mt-4">
            <a href="#" target="_blank" className="hover:text-black transition">
              <FaGithub />
            </a>
            <a href="#" target="_blank" className="hover:text-black transition">
              <FaLinkedin />
            </a>
            <a href="mailto:youremail@example.com" className="hover:text-black transition">
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-px bg-black/10"></div>
    </section>
  );
}
