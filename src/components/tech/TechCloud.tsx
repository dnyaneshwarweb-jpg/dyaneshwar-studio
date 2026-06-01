"use client";

import { motion } from "framer-motion";

const techs = [
  "⚡ Next.js",
  "⚛ React",
  "◈ TypeScript",
  "⬢ Tailwind",
  "⬡ Node.js",
  "◎ AI Systems",
  "◉ Automation",
  "⬣ GSAP",
  "◈ Framer Motion",
  "⬢ MongoDB",
  "◎ Firebase",
  "⚡ APIs",
];

export default function TechCloud() {
  return (
    <section
      id="tech-cloud"
      className="py-32 overflow-hidden"
    >
      <h2
        className="
        text-center
        text-5xl
        font-bold
        mb-16
        text-cyan-300
        "
      >
        TECH NETWORK
      </h2>

      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
        className="
        flex
        gap-8
        whitespace-nowrap
        "
      >
        {[...techs, ...techs].map(
          (tech, index) => (
            <div
              key={index}
              className="
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-md
              rounded-full
              px-8
              py-4
              text-cyan-300
              shadow-[0_0_20px_rgba(0,255,255,.2)]
              "
            >
              {tech}
            </div>
          )
        )}
      </motion.div>
    </section>
  );
}