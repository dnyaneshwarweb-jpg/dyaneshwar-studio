"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-[9999]
      bg-black
      overflow-hidden
      flex
      items-center
      justify-center
      "
    >
      {/* BACKGROUND GLOW */}

      <div
        className="
        absolute
        w-[700px]
        h-[700px]
        rounded-full
        bg-cyan-500/10
        blur-3xl
        "
      />

      {/* OUTER RING */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "linear",
        }}
        className="
        absolute
        w-[400px]
        h-[400px]
        rounded-full
        border
        border-cyan-500/20
        "
      />

      {/* INNER RING */}

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "linear",
        }}
        className="
        absolute
        w-[250px]
        h-[250px]
        rounded-full
        border
        border-cyan-400/20
        "
      />

      <div className="relative text-center z-10">

        {/* CORE */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
          mx-auto
          mb-10
          w-28
          h-28
          rounded-full
          border
          border-cyan-400
          bg-cyan-500/10
          flex
          items-center
          justify-center
          shadow-[0_0_60px_rgba(34,211,238,0.8)]
          "
        >
          <div
            className="
            w-12
            h-12
            rounded-full
            bg-cyan-400/30
            animate-pulse
            "
          />
        </motion.div>

        {/* TITLE */}

        <motion.h1
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          className="
          text-cyan-400
          text-4xl
          md:text-6xl
          font-bold
          mb-8
          "
        >
          DYANESHWAR AI OS
        </motion.h1>

        {/* STATUS */}

        <div
          className="
          text-cyan-300/70
          tracking-[0.25em]
          text-sm
          md:text-base
          space-y-3
          "
        >
          <p>INITIALIZING AI CORE...</p>
          <p>LOADING SYSTEM MODULES...</p>
          <p>CONNECTING NETWORK...</p>
          <p>SYSTEM ONLINE...</p>
        </div>

        {/* PROGRESS BAR */}

        <div
          className="
          mt-10
          w-[280px]
          h-[4px]
          bg-cyan-500/10
          rounded-full
          overflow-hidden
          mx-auto
          "
        >
          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: "100%",
            }}
            transition={{
              duration: 3,
            }}
            className="
            h-full
            bg-cyan-400
            "
          />
        </div>

      </div>
    </div>
  );
}