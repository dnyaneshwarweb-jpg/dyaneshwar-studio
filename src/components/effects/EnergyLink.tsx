"use client";

import { motion } from "framer-motion";

export default function EnergyLink() {
  return (
    <div className="flex justify-center py-8">
      <div className="relative w-2 h-40 bg-cyan-500/20 rounded-full overflow-hidden">

        <motion.div
          animate={{
            y: [-100, 200],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
          absolute
          left-0
          right-0
          h-20
          bg-cyan-400
          blur-md
          "
        />

      </div>
    </div>
  );
}