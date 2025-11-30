"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center items-center min-h-screen bg-white text-black px-6 overflow-hidden">
      {/* Soft radial lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,140,255,0.12),transparent_70%)]"></div>

      {/* Floating gradient glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.5 }}
        className="absolute top-[-200px] w-[600px] h-[600px] bg-gradient-to-br from-cyan-300/40 to-blue-400/40 rounded-full blur-[120px]"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center max-w-4xl"
      >
        {/* Name */}
        <h1 className="text-5xl sm:text-7xl md:text-[90px] font-semibold tracking-tight leading-[1.1]">
          <span className="bg-gradient-to-r from-black via-gray-700 to-black text-transparent bg-clip-text">
            Balasubramaniya V
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Web Developer & UI Engineer crafting refined, modern web experiences with
          precision, performance, and beautiful detail.
        </p>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#projects"
            className="px-8 py-3 rounded-full bg-black text-white text-sm sm:text-base font-medium tracking-wide hover:bg-gray-900 transition"
          >
            View Projects
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#contact"
            className="px-8 py-3 rounded-full border border-black/40 text-black text-sm sm:text-base font-medium hover:bg-black/5 transition"
          >
            Contact
          </motion.a>
        </div>

        {/* Social Icons */}
        <div className="mt-16 flex justify-center gap-10 text-2xl text-black/60">
          <a
            href="https://www.linkedin.com/in/balasubramaniya-v-4abb68281/"
            target="_blank"
            className="hover:text-black transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/balaprabanjan"
            target="_blank"
            className="hover:text-black transition"
          >
            <FaGithub />
          </a>
          <a
            href="mailto:balasubramaniya2005@gmail.com"
            className="hover:text-black transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </motion.div>

      {/* Minimal bottom separator */}
      <div className="absolute bottom-10 w-2/3 h-px bg-black/10"></div>
    </section>
  );
}
