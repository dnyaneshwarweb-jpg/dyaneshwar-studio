"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 0, y: -220 },
  { x: 180, y: -120 },
  { x: 220, y: 80 },
  { x: 100, y: 220 },
  { x: -100, y: 220 },
  { x: -220, y: 80 },
  { x: -180, y: -120 },
];

export default function GlobalEcosystem() {
  return (
    <section className="py-32 overflow-hidden">

      <h3
        className="
        text-center
        text-4xl
        md:text-6xl
        font-bold
        text-cyan-400
        mb-24
        "
      >
        GLOBAL ECOSYSTEM
      </h3>

      <div className="relative h-[700px] flex items-center justify-center">

        {/* ORBIT RING */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="
          absolute
          w-[500px]
          h-[500px]
          rounded-full
          border
          border-cyan-500/10
          "
        />

        {/* CENTER CORE */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="
          absolute
          w-40
          h-40
          rounded-full
          border
          border-cyan-400
          bg-cyan-500/10
          backdrop-blur-xl
          shadow-[0_0_100px_rgba(34,211,238,0.8)]
          flex
          items-center
          justify-center
          "
        >
          <div className="relative">

            <div
              className="
              w-16
              h-16
              border
              border-cyan-300
              rotate-45
              "
            />

            <div
              className="
              absolute
              inset-0
              flex
              items-center
              justify-center
              "
            >
              <div
                className="
                w-6
                h-6
                rounded-full
                bg-cyan-300
                animate-pulse
                "
              />
            </div>

          </div>
        </motion.div>

        {/* FLOATING PARTICLES */}

        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2 + i * 0.2,
            }}
            className="
            absolute
            w-1.5
            h-1.5
            rounded-full
            bg-cyan-300
            "
            style={{
              left: `${20 + i * 5}%`,
              top: `${25 + (i % 4) * 12}%`,
            }}
          />
        ))}

        {/* NETWORK NODES */}

        {nodes.map((node, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -8, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + index * 0.2,
            }}
            className="
            absolute
            w-5
            h-5
            rounded-full
            bg-cyan-300
            shadow-[0_0_25px_rgba(34,211,238,0.9)]
            "
            style={{
              transform: `translate(${node.x}px, ${node.y}px)`,
            }}
          />
        ))}

        {/* CONNECTIONS */}

        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1000 700"
        >
          <g
            stroke="rgba(34,211,238,0.18)"
            strokeWidth="1.5"
          >
            <line x1="500" y1="350" x2="500" y2="130" />
            <line x1="500" y1="350" x2="680" y2="230" />
            <line x1="500" y1="350" x2="720" y2="430" />
            <line x1="500" y1="350" x2="600" y2="570" />
            <line x1="500" y1="350" x2="400" y2="570" />
            <line x1="500" y1="350" x2="280" y2="430" />
            <line x1="500" y1="350" x2="320" y2="230" />
          </g>
        </svg>

      </div>
    </section>
  );
}