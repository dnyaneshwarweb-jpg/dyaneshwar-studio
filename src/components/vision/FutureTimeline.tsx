"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "2026",
    title: "AI Websites",
  },
  {
    year: "2027",
    title: "Business Automation",
  },
  {
    year: "2028",
    title: "AI Agents",
  },
  {
    year: "2030",
    title: "Autonomous Systems",
  },
  {
    year: "2032",
    title: "Smart Enterprises",
  },
  {
    year: "2035",
    title: "Global AI Ecosystem",
  },
];

export default function FutureTimeline() {
  return (
    <section className="py-24">

      <h3
        className="
        text-center
        text-4xl
        md:text-5xl
        font-bold
        text-cyan-400
        mb-16
        "
      >
        FUTURE TIMELINE
      </h3>

      <div className="max-w-5xl mx-auto px-6">

        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            className="
            flex
            items-center
            gap-6
            mb-8
            "
          >
            <div
              className="
              w-20
              text-cyan-400
              font-bold
              "
            >
              {item.year}
            </div>

            <div
              className="
              w-4
              h-4
              rounded-full
              bg-cyan-400
              shadow-[0_0_20px_rgba(34,211,238,0.8)]
              "
            />

            <div
              className="
              flex-1
              border
              border-cyan-500/20
              rounded-2xl
              p-4
              bg-cyan-500/5
              backdrop-blur-md
              "
            >
              <p className="text-white">
                {item.title}
              </p>
            </div>
          </motion.div>
        ))}

      </div>

    </section>
  );
}