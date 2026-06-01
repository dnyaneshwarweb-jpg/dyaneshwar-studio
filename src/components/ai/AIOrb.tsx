"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AssistantPanel from "./AssistantPanel";

export default function AIOrb() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AssistantPanel
        open={open}
        onClose={() => setOpen(false)}
      />

      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="
        fixed
        bottom-8
        right-8
        z-[70]
        "
      >
        <div className="relative">

          {/* OUTER GLOW */}

          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="
            absolute
            inset-0
            rounded-full
            bg-cyan-400
            blur-2xl
            "
          />

          {/* RING */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              repeat: Infinity,
              duration: 10,
              ease: "linear",
            }}
            className="
            absolute
            inset-[-8px]
            rounded-full
            border
            border-cyan-400/30
            "
          />

          {/* MAIN ORB */}

          <div
            className="
            relative
            w-16
            h-16
            rounded-full
            border
            border-cyan-400
            bg-black/70
            backdrop-blur-xl
            flex
            items-center
            justify-center
            shadow-[0_0_40px_rgba(34,211,238,0.8)]
            "
          >
            <span
              className="
              text-cyan-300
              font-bold
              tracking-wider
              "
            >
              AI
            </span>
          </div>

          {/* STATUS DOT */}

          <div
            className="
            absolute
            -top-1
            -right-1
            w-4
            h-4
            rounded-full
            bg-green-400
            border-2
            border-black
            animate-pulse
            "
          />

        </div>
      </motion.button>
    </>
  );
}