"use client";

import { motion } from "framer-motion";

const nodes = [
  { symbol: "⚛", label: "React" },
  { symbol: "▲", label: "Next.js" },
  { symbol: "TS", label: "TypeScript" },
  { symbol: "TW", label: "Tailwind CSS" },
  { symbol: "AI", label: "AI Systems" },
  { symbol: "DB", label: "MongoDB" },
  { symbol: "GS", label: "GSAP" },
  { symbol: "FM", label: "Framer Motion" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <h2
          className="
          text-center
          text-5xl
          md:text-7xl
          font-bold
          text-cyan-400
          mb-24
          "
        >
          TECH NETWORK
        </h2>

        <div className="relative h-[700px]">
          {/* CENTER HUB */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 3, 0, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            "
          >
            <div
              className="
              w-56
              h-56
              rounded-full
              border
              border-cyan-400
              bg-cyan-500/10
              backdrop-blur-xl
              shadow-[0_0_120px_rgba(34,211,238,0.9)]
              flex
              items-center
              justify-center
              "
            >
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.8,
                      delay: i * 0.1,
                    }}
                    className="
                    w-4
                    h-4
                    rounded-full
                    bg-cyan-300
                    "
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* NETWORK NODES */}

          {nodes.map((node, index) => {
            const angle = (index / nodes.length) * Math.PI * 2;
            const radius = 280;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div key={index}>
                {/* CONNECTION LINE */}

                <div
                  className="
                  absolute
                  left-1/2
                  top-1/2
                  origin-left
                  h-[2px]
                  bg-cyan-500/30
                  "
                  style={{
                    width: `${radius}px`,
                    transform: `rotate(${angle}rad)`,
                  }}
                />

                {/* NODE */}

                <motion.div
                  whileHover={{
                    scale: 1.25,
                  }}
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2 + index * 0.2,
                  }}
                  className="
                  absolute
                  left-1/2
                  top-1/2
                  group
                  "
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  <div
                    className="
                    relative
                    w-20
                    h-20
                    rounded-full
                    border
                    border-cyan-400/50
                    bg-cyan-500/10
                    backdrop-blur-md
                    flex
                    items-center
                    justify-center
                    text-cyan-300
                    font-bold
                    shadow-[0_0_40px_rgba(34,211,238,0.5)]
                    "
                  >
                    {node.symbol}

                    {/* LABEL */}

                    <div
                      className="
                      absolute
                      top-24
                      left-1/2
                      -translate-x-1/2
                      opacity-0
                      group-hover:opacity-100
                      transition-all
                      duration-300
                      px-4
                      py-2
                      rounded-full
                      border
                      border-cyan-400/40
                      bg-black/90
                      whitespace-nowrap
                      text-sm
                      text-cyan-300
                      "
                    >
                      {node.label}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}