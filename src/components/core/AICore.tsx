"use client";

import { motion } from "framer-motion";

const nodes = [
  {
    label: "VISION",
    top: "12%",
    left: "50%",
  },
  {
    label: "DATA",
    top: "30%",
    left: "20%",
  },
  {
    label: "LOGIC",
    top: "30%",
    left: "80%",
  },
  {
    label: "WEB",
    top: "55%",
    left: "15%",
  },
  {
    label: "AUTOMATION",
    top: "75%",
    left: "25%",
  },
  {
    label: "NETWORK",
    top: "82%",
    left: "50%",
  },
  {
    label: "SYSTEMS",
    top: "75%",
    left: "75%",
  },
  {
    label: "API",
    top: "55%",
    left: "85%",
  },
];

export default function AICore() {
  return (
    <section
      id="core"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24"
    >
      <div className="w-full max-w-7xl mx-auto px-6">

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
          AI CORE
        </h2>

        <div className="relative h-[800px]">

          {/* ENERGY RING */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              repeat: Infinity,
              duration: 30,
              ease: "linear",
            }}
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[500px]
            h-[500px]
            rounded-full
            border
            border-cyan-500/10
            "
          />

          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[350px]
            h-[350px]
            rounded-full
            border
            border-cyan-400/10
            "
          />

          {/* CENTER REACTOR */}

          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-56
            h-56
            rounded-full
            border-2
            border-cyan-400
            bg-cyan-500/10
            backdrop-blur-xl
            flex
            items-center
            justify-center
            shadow-[0_0_100px_rgba(34,211,238,0.7)]
            z-20
            "
          >
            <div
              className="
              absolute
              inset-4
              rounded-full
              border
              border-cyan-300/30
              animate-spin
              "
              style={{
                animationDuration: "15s",
              }}
            />

            <div className="text-center">
              <h2 className="text-4xl font-bold text-cyan-300">
                AI
              </h2>

              <p
                className="
                text-xs
                text-cyan-400
                tracking-[0.4em]
                mt-2
                "
              >
                ACTIVE
              </p>
            </div>
          </motion.div>

          {/* NODES */}

          {nodes.map((node, index) => (
            <motion.div
              key={node.label}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + index * 0.2,
              }}
              className="absolute"
              style={{
                top: node.top,
                left: node.left,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                className="
                w-28
                h-28
                rounded-full
                border
                border-cyan-400/30
                bg-cyan-500/10
                backdrop-blur-xl
                flex
                flex-col
                items-center
                justify-center
                shadow-[0_0_35px_rgba(34,211,238,0.4)]
                "
              >
                <div
                  className="
                  w-4
                  h-4
                  rounded-full
                  bg-cyan-300
                  animate-pulse
                  mb-3
                  "
                />

                <span
                  className="
                  text-[10px]
                  tracking-[0.2em]
                  text-cyan-300
                  "
                >
                  {node.label}
                </span>
              </div>
            </motion.div>
          ))}

          {/* STATUS PANELS */}

          <div
            className="
            hidden lg:flex
            absolute
            left-0
            top-1/2
            -translate-y-1/2
            flex-col
            gap-6
            "
          >
            <div
              className="
              p-5
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm">
                PROCESSING
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                98%
              </h3>
            </div>

            <div
              className="
              p-5
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm">
                SYSTEMS
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                24
              </h3>
            </div>
          </div>

          <div
            className="
            hidden lg:flex
            absolute
            right-0
            top-1/2
            -translate-y-1/2
            flex-col
            gap-6
            "
          >
            <div
              className="
              p-5
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm">
                NETWORK
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                ONLINE
              </h3>
            </div>

            <div
              className="
              p-5
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              "
            >
              <p className="text-cyan-400 text-sm">
                AI STATUS
              </p>

              <h3 className="text-3xl font-bold text-cyan-200">
                ACTIVE
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}