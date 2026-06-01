"use client";

import { motion } from "framer-motion";

import NeuralCore from "./NeuralCore";
import FutureTimeline from "./FutureTimeline";
import GlobalEcosystem from "./GlobalEcosystem";

export default function Vision() {
  return (
    <section
      id="vision"
      className="
      relative
      overflow-hidden
      py-32
      bg-gradient-to-b
      from-black
      via-slate-950
      to-black
      "
    >
      {/* BACKGROUND RINGS */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 60,
          ease: "linear",
        }}
        className="
        absolute
        left-1/2
        top-32
        -translate-x-1/2
        w-[900px]
        h-[900px]
        rounded-full
        border
        border-cyan-500/5
        "
      />

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 40,
          ease: "linear",
        }}
        className="
        absolute
        left-1/2
        top-52
        -translate-x-1/2
        w-[650px]
        h-[650px]
        rounded-full
        border
        border-cyan-400/10
        "
      />

      {/* HEADER */}

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center mb-28"
        >
          <h2
            className="
            text-5xl
            md:text-7xl
            font-bold
            text-cyan-400
            mb-6
            "
          >
            FUTURE VISION
          </h2>

          <p
            className="
            max-w-3xl
            mx-auto
            text-slate-400
            text-lg
            "
          >
            Building intelligent systems, advanced automation,
            futuristic web platforms and scalable AI ecosystems
            for the next generation of businesses.
          </p>
        </motion.div>

        {/* SECTION 1 */}

        <NeuralCore />

        {/* DIVIDER */}

        <div
          className="
          w-px
          h-32
          bg-gradient-to-b
          from-cyan-500/40
          to-transparent
          mx-auto
          "
        />

        {/* SECTION 2 */}

        <FutureTimeline />

        {/* DIVIDER */}

        <div
          className="
          w-px
          h-32
          bg-gradient-to-b
          from-cyan-500/40
          to-transparent
          mx-auto
          "
        />

        {/* SECTION 3 */}

        <GlobalEcosystem />

        {/* FINAL CORE */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="
          mt-24
          flex
          justify-center
          "
        >
          <div
            className="
            w-44
            h-44
            rounded-full
            border
            border-cyan-400
            bg-cyan-500/10
            backdrop-blur-xl
            shadow-[0_0_120px_rgba(34,211,238,0.7)]
            flex
            items-center
            justify-center
            "
          >
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-300 animate-pulse" />
              <div className="w-3 h-3 rounded-full bg-cyan-300 animate-pulse delay-100" />
              <div className="w-3 h-3 rounded-full bg-cyan-300 animate-pulse delay-200" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}