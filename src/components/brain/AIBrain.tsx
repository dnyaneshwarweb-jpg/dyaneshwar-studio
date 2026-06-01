"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: 1, x: "50%", y: "8%", label: "VISION" },

  { id: 2, x: "25%", y: "28%", label: "WEB" },
  { id: 3, x: "75%", y: "28%", label: "AI" },

  { id: 4, x: "15%", y: "55%", label: "DATA" },
  { id: 5, x: "50%", y: "45%", label: "CORE" },
  { id: 6, x: "85%", y: "55%", label: "AUTO" },

  { id: 7, x: "25%", y: "78%", label: "UI" },
  { id: 8, x: "75%", y: "78%", label: "API" },

  { id: 9, x: "50%", y: "92%", label: "SYSTEM" },
];

export default function AIBrain() {
  return (
    <section
      id="ai-brain"
      className="relative py-40 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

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
          AI BRAIN
        </h2>

        <div className="relative h-[750px]">

          {/* CENTER AI CORE */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            z-20
            "
          >
            <div
              className="
              w-40
              h-40
              rounded-full
              border
              border-cyan-400
              bg-cyan-500/10
              backdrop-blur-xl
              flex
              items-center
              justify-center
              shadow-[0_0_100px_rgba(34,211,238,.8)]
              "
            >
              <div
                className="
                w-24
                h-24
                rounded-full
                bg-cyan-400/20
                flex
                items-center
                justify-center
                animate-pulse
                "
              >
                <span className="text-cyan-300 font-bold text-2xl">
                  AI
                </span>
              </div>
            </div>
          </motion.div>

          {/* NETWORK CONNECTIONS */}

          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line x1="50" y1="8" x2="25" y2="28" stroke="rgba(34,211,238,.25)" />
            <line x1="50" y1="8" x2="75" y2="28" stroke="rgba(34,211,238,.25)" />

            <line x1="25" y1="28" x2="50" y2="45" stroke="rgba(34,211,238,.25)" />
            <line x1="75" y1="28" x2="50" y2="45" stroke="rgba(34,211,238,.25)" />

            <line x1="15" y1="55" x2="50" y2="45" stroke="rgba(34,211,238,.25)" />
            <line x1="85" y1="55" x2="50" y2="45" stroke="rgba(34,211,238,.25)" />

            <line x1="15" y1="55" x2="25" y2="78" stroke="rgba(34,211,238,.25)" />
            <line x1="85" y1="55" x2="75" y2="78" stroke="rgba(34,211,238,.25)" />

            <line x1="25" y1="78" x2="50" y2="92" stroke="rgba(34,211,238,.25)" />
            <line x1="75" y1="78" x2="50" y2="92" stroke="rgba(34,211,238,.25)" />

            {/* SIGNAL 1 */}

            <motion.circle
              r="1"
              fill="#22d3ee"
              animate={{
                cx: [50, 25, 50, 75, 50],
                cy: [8, 28, 45, 28, 8],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* SIGNAL 2 */}

            <motion.circle
              r="1"
              fill="#22d3ee"
              animate={{
                cx: [15, 50, 85, 75, 50, 25, 15],
                cy: [55, 45, 55, 78, 92, 78, 55],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </svg>

          {/* NODES */}

          {nodes.map((node, index) => (
            <motion.div
              key={node.id}
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 2 + index * 0.2,
                repeat: Infinity,
              }}
              style={{
                left: node.x,
                top: node.y,
              }}
              className="
              absolute
              -translate-x-1/2
              -translate-y-1/2
              z-10
              "
            >
              <div
                className="
                w-20
                h-20
                rounded-full
                border
                border-cyan-400/40
                bg-cyan-500/10
                backdrop-blur-md
                flex
                items-center
                justify-center
                text-xs
                font-semibold
                text-cyan-300
                shadow-[0_0_35px_rgba(34,211,238,.5)]
                "
              >
                {node.label}
              </div>
            </motion.div>
          ))}

          {/* LEFT PANEL */}

          <div
            className="
            hidden lg:block
            absolute
            left-0
            top-1/2
            -translate-y-1/2
            "
          >
            <div
              className="
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              p-5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm mb-2">
                LEARNING RATE
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                98%
              </h3>
            </div>
          </div>

          {/* RIGHT PANEL */}

          <div
            className="
            hidden lg:block
            absolute
            right-0
            top-1/2
            -translate-y-1/2
            "
          >
            <div
              className="
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              p-5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm mb-2">
                NETWORK STATUS
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                ONLINE
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}