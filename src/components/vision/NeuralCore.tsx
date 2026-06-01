"use client";

import { motion } from "framer-motion";

export default function NeuralCore() {
  return (
    <div className="relative flex items-center justify-center py-24">

      {/* Outer Ring */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: "linear",
        }}
        className="
        absolute
        w-72
        h-72
        rounded-full
        border
        border-cyan-500/20
        "
      />

      {/* Inner Ring */}

      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
        className="
        absolute
        w-52
        h-52
        rounded-full
        border
        border-cyan-400/20
        "
      />

      {/* Core */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="
        w-32
        h-32
        rounded-full
        bg-cyan-500/10
        border
        border-cyan-400
        flex
        items-center
        justify-center
        shadow-[0_0_80px_rgba(34,211,238,0.6)]
        "
      >
        <div className="w-6 h-6 rounded-full bg-cyan-300 animate-pulse" />
      </motion.div>

    </div>
  );
}