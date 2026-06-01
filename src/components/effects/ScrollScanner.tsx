"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollScanner() {
  const { scrollYProgress } = useScroll();

  return (
    <div
      className="
      fixed
      right-6
      top-1/2
      -translate-y-1/2
      h-60
      w-[2px]
      bg-cyan-500/20
      z-50
      hidden lg:block
      "
    >
      <motion.div
        style={{
          scaleY: scrollYProgress,
          transformOrigin: "top",
        }}
        className="
        w-full
        h-full
        bg-cyan-400
        shadow-[0_0_20px_rgba(34,211,238,.9)]
        "
      />
    </div>
  );
}