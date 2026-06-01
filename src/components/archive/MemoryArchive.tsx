"use client";

import { motion } from "framer-motion";

const memories = [
  {
    year: "2025",
    title: "Portfolio System Initialized",
    status: "ONLINE",
  },
  {
    year: "2025",
    title: "Academy Platform Deployed",
    status: "ACTIVE",
  },
  {
    year: "2026",
    title: "Fashion Brand Ecosystem",
    status: "LIVE",
  },
  {
    year: "2026",
    title: "Business Automation Network",
    status: "RUNNING",
  },
  {
    year: "2026",
    title: "AI Portfolio Architecture",
    status: "EVOLVING",
  },
  {
    year: "2027",
    title: "Global Client Expansion",
    status: "PROJECTED",
  },
];

export default function MemoryArchive() {
  return (
    <section
      id="memory"
      className="relative py-32 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        <h2
          className="
          text-center
          text-5xl
          md:text-7xl
          font-bold
          text-cyan-400
          mb-6
          "
        >
          MEMORY ARCHIVE
        </h2>

        <p
          className="
          text-center
          text-cyan-200/60
          tracking-[0.3em]
          uppercase
          mb-20
          "
        >
          Evolution Timeline
        </p>

        <div className="relative">

          {/* CENTER LINE */}

          <div
            className="
            absolute
            left-1/2
            top-0
            bottom-0
            w-px
            bg-cyan-500/20
            hidden md:block
            "
          />

          <div className="space-y-10">

            {memories.map((memory, index) => (
              <motion.div
                key={memory.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                className={`
                  flex
                  ${index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"}
                `}
              >
                <div
                  className="
                  relative
                  w-full
                  md:w-[45%]
                  rounded-3xl
                  border
                  border-cyan-500/20
                  bg-cyan-500/5
                  backdrop-blur-xl
                  p-6
                  "
                >
                  {/* DOT */}

                  <div
                    className="
                    hidden md:block
                    absolute
                    top-8
                    w-4
                    h-4
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_20px_rgba(34,211,238,0.8)]
                    "
                    style={{
                      right:
                        index % 2 === 0
                          ? "-38px"
                          : "auto",
                      left:
                        index % 2 !== 0
                          ? "-38px"
                          : "auto",
                    }}
                  />

                  <p className="text-cyan-400 text-sm mb-2">
                    {memory.year}
                  </p>

                  <h3
                    className="
                    text-xl
                    font-semibold
                    text-cyan-200
                    mb-4
                    "
                  >
                    {memory.title}
                  </h3>

                  <div
                    className="
                    inline-flex
                    px-4
                    py-2
                    rounded-full
                    border
                    border-cyan-500/20
                    text-cyan-300
                    text-sm
                    "
                  >
                    {memory.status}
                  </div>
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}