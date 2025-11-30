"use client";

import { motion } from "framer-motion";

export default function MyStory() {
  const timeline = [
    {
      year: "2019",
      title: "The Beginning",
      desc: "Started experimenting with HTML, CSS, and JavaScript, discovering a passion for building things on the web.",
    },
    {
      year: "2020",
      title: "Small Projects",
      desc: "Created simple applications and landing pages, developing stronger fundamentals in UI and logic.",
    },
    {
      year: "2021",
      title: "Modern Web Dev",
      desc: "Learned React, Next.js, and deeper JavaScript concepts. Explored full-stack workflows and Git.",
    },
    {
      year: "2023",
      title: "Professional Journey",
      desc: "Started building real-world products focusing on performance, clean architecture, and user-first experiences.",
    },
  ];

  return (
    <section
      id="my-story"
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
          My Story
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 text-lg mt-5 leading-relaxed"
        >
          A journey shaped by curiosity, consistent learning, and a commitment to
          crafting meaningful digital experiences through clean design and
          thoughtful engineering.
        </motion.p>
      </div>

      {/* Timeline Cards */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {timeline.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white border border-black/10 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
          >
            <span className="text-sm text-gray-400">{item.year}</span>

            <h3 className="text-xl font-semibold mt-2">{item.title}</h3>

            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-px bg-black/10"></div>
    </section>
  );
}
