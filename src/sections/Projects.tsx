"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Conference Management System",
    desc: "A streamlined web app for handling registrations, abstracts, and schedules using HTML, CSS, JavaScript, and PyMongo.",
    tech: ["HTML", "CSS", "JavaScript", "PyMongo"],
    github: "#",
    demo: "#",
    status: "Completed",
  },
  {
    title: "FastFingers Website",
    desc: "A modern typing speed test platform built with Next.js, featuring smooth animations and leaderboard support.",
    tech: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "#",
    demo: "#",
    status: "Active",
  },
  {
    title: "Netflix Clone",
    desc: "A high-quality Netflix-inspired UI powered by Supabase for dynamic data fetching using Next.js and Tailwind.",
    tech: ["Next.js", "Supabase", "Tailwind CSS"],
    github: "#",
    demo: "#",
    status: "Deployed",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-white text-black px-6 overflow-hidden">

      {/* Background Gradient Lighting */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-b from-cyan-300/20 to-transparent blur-[140px]"></div>

      {/* Heading */}
      <div className="relative z-10 text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
        >
          Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto"
        >
          A selection of work showcasing real-world problem solving, clean UI design, and strong engineering.
        </motion.p>
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl border border-black/[0.08] shadow-sm hover:shadow-md transition-all p-7"
          >
            {/* Title + Status */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  p.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : p.status === "Active"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {p.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{p.desc}</p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {p.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700 border border-gray-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-between items-center">
              <motion.a
                whileHover={{ scale: 1.06 }}
                href={p.github}
                target="_blank"
                className="flex items-center gap-2 text-sm font-medium text-black/80 hover:text-black"
              >
                <FaGithub /> Code
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.06 }}
                href={p.demo}
                target="_blank"
                className="flex items-center gap-2 text-sm font-medium text-black/80 hover:text-black"
              >
                <FaExternalLinkAlt /> Live Demo
              </motion.a>
            </div>

          </motion.div>
        ))}

      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-px bg-black/10"></div>
    </section>
  );
}
