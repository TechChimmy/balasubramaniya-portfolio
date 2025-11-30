"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiSupabase,
  SiMongodb,
} from "react-icons/si";

const skills = [
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Python", icon: <FaPython /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Supabase", icon: <SiSupabase /> },
  { name: "Git & GitHub", icon: <FaGitAlt /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-32 bg-white text-black px-6 overflow-hidden"
    >
      {/* Soft Background Glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-b from-cyan-300/20 to-transparent blur-[120px]"></div>

      {/* Title */}
      <div className="relative z-10 text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
        >
          Skills
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto"
        >
          A collection of technologies I specialize in, helping me build efficient, scalable, and modern digital solutions.
        </motion.p>
      </div>

      {/* Skills Grid */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12 text-center">

        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ scale: 1.06 }}
            className="flex flex-col items-center"
          >
            {/* Icon Wrapper */}
            <div className="w-20 h-20 flex items-center justify-center rounded-xl border border-black/10 shadow-sm bg-white hover:shadow-md transition-all text-4xl text-black/70">
              {skill.icon}
            </div>

            {/* Name */}
            <p className="mt-4 text-sm font-medium text-gray-700">
              {skill.name}
            </p>
          </motion.div>
        ))}

      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-px bg-black/10"></div>
    </section>
  );
}
