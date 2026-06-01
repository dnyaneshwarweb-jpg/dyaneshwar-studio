"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function AICursor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 500,
    damping: 40,
  });

  const y = useSpring(mouseY, {
    stiffness: 500,
    damping: 40,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 10);
      mouseY.set(e.clientY - 10);
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="
      fixed
      top-0
      left-0
      w-5
      h-5
      rounded-full
      bg-cyan-400
      pointer-events-none
      z-[9999]
      shadow-[0_0_25px_rgba(34,211,238,0.9)]
      "
    />
  );
}