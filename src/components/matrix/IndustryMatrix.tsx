"use client";

import { motion } from "framer-motion";

const industries = [
  "GYM",
  "FASHION",
  "BEAUTY",
  "ACADEMY",
  "REAL ESTATE",
  "RESTAURANT",
  "HOTEL",
  "AGENCY",
  "HEALTHCARE",
  "E-COMMERCE",
  "AUTOMOBILE",
  "PORTFOLIO",
];

export default function IndustryMatrix() {
  return (
    <section
      id="matrix"
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full px-6 mx-auto">
        <h2 className="text-center text-5xl md:text-7xl font-bold text-cyan-400 mb-20">
          INDUSTRY MATRIX
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              className="
              group
              relative
              h-40
              rounded-3xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              flex
              items-center
              justify-center
              overflow-hidden
              "
            >
              {/* Core Node */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="
                w-10
                h-10
                rounded-full
                bg-cyan-400
                shadow-[0_0_30px_rgba(34,211,238,0.9)]
                "
              />

              {/* Hover Label */}
              <div
                className="
                absolute
                bottom-4
                opacity-0
                group-hover:opacity-100
                transition
                text-cyan-300
                text-sm
                tracking-widest
                "
              >
                {industry}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}