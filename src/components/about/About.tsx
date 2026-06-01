"use client";

import { motion } from "framer-motion";

const nodes = [
  { name: "WEB", x: 0, y: -280 },
  { name: "AI", x: 200, y: -180 },
  { name: "SYSTEMS", x: 280, y: 0 },
  { name: "AUTOMATION", x: 200, y: 180 },
  { name: "DESIGN", x: 0, y: 280 },
  { name: "DATABASE", x: -200, y: 180 },
  { name: "APIS", x: -280, y: 0 },
  { name: "REACT", x: -200, y: -180 },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />

      <div className="relative w-[850px] h-[850px]">

        {/* Connection Lines */}

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 850 850"
        >
          {nodes.map((node, index) => (
            <line
              key={index}
              x1="425"
              y1="425"
              x2={425 + node.x}
              y2={425 + node.y}
              stroke="rgba(34,211,238,0.18)"
              strokeWidth="2"
            />
          ))}
        </svg>

        {/* CENTER CORE */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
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
            w-64
            h-64
            rounded-full
            border
            border-cyan-400
            bg-cyan-500/10
            backdrop-blur-xl
            flex
            flex-col
            items-center
            justify-center
            shadow-[0_0_120px_rgba(34,211,238,0.8)]
            "
          >
            <div className="text-cyan-300 text-5xl font-bold">
              AI
            </div>

            <div className="text-cyan-400 mt-3 tracking-[0.3em] text-xs">
              NEURAL CORE
            </div>

            <div className="mt-6 text-cyan-200 text-center">
              DYANESHWAR
            </div>
          </div>
        </motion.div>

        {/* ORBIT NODES */}

        {nodes.map((node, index) => (
          <motion.div
            key={node.name}
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + index * 0.2,
            }}
            className="
            absolute
            group
            left-1/2
            top-1/2
            "
            style={{
              transform: `translate(${node.x}px, ${node.y}px)`,
            }}
          >
            <div
              className="
              w-24
              h-24
              rounded-full
              border
              border-cyan-500/30
              bg-cyan-500/10
              backdrop-blur-md
              flex
              items-center
              justify-center
              shadow-[0_0_40px_rgba(34,211,238,0.35)]
              "
            >
              <div className="w-4 h-4 rounded-full bg-cyan-300 animate-pulse" />
            </div>

            <div
              className="
              absolute
              top-full
              mt-3
              left-1/2
              -translate-x-1/2
              opacity-0
              group-hover:opacity-100
              transition
              text-cyan-300
              text-xs
              tracking-widest
              whitespace-nowrap
              "
            >
              {node.name}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}