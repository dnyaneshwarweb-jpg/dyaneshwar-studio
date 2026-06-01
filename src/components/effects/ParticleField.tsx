"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 60 }).map((_, i) => ({
  id: i,
  size: 2 + (i % 4),
  left: (i * 17) % 100,
  top: (i * 13) % 100,
  duration: 10 + (i % 8),
  delay: i * 0.15,
}));

export default function ParticleField() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            boxShadow: "0 0 12px rgba(34,211,238,0.8)",
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, 50, -50, 0],
            opacity: [0.15, 1, 0.15],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[600px]
          h-[600px]
          rounded-full
          bg-cyan-400
          blur-[180px]
        "
      />
    </div>
  );
}