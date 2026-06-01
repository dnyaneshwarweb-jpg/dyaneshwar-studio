"use client";

import { motion } from "framer-motion";

const labs = [
  {
    title: "AI AGENTS",
    status: "ACTIVE",
  },
  {
    title: "AUTOMATION",
    status: "TESTING",
  },
  {
    title: "NEURAL SYSTEMS",
    status: "ONLINE",
  },
  {
    title: "WEB ECOSYSTEMS",
    status: "DEPLOYING",
  },
];

export default function FutureLab() {
  return (
    <section
      id="futurelab"
      className="relative py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />

      {/* Background Grid Glow */}

      <div
        className="
        absolute
        inset-0
        bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)]
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="
          text-center
          text-5xl
          md:text-7xl
          font-bold
          text-cyan-400
          mb-6
          "
        >
          FUTURE LAB
        </motion.h2>

        <p
          className="
          text-center
          text-cyan-200/60
          tracking-[0.35em]
          uppercase
          mb-20
          "
        >
          Experimental Systems Active
        </p>

        {/* Core Reactor */}

        <div className="relative flex justify-center items-center mb-24">

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="
            w-52
            h-52
            rounded-full
            border
            border-cyan-400
            bg-cyan-500/10
            backdrop-blur-xl
            shadow-[0_0_120px_rgba(34,211,238,0.8)]
            flex
            items-center
            justify-center
            "
          >
            <div
              className="
              w-24
              h-24
              rounded-full
              bg-cyan-400/30
              animate-pulse
              "
            />
          </motion.div>

        </div>

        {/* Research Modules */}

        <div className="grid md:grid-cols-2 gap-8">

          {labs.map((lab, index) => (
            <motion.div
              key={lab.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="
              rounded-3xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              p-8
              "
            >
              <p className="text-cyan-400 text-sm mb-3 tracking-widest">
                MODULE
              </p>

              <h3 className="text-2xl font-bold text-cyan-200 mb-5">
                {lab.title}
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
                {lab.status}
              </div>
            </motion.div>
          ))}

        </div>

        {/* Status Bar */}

        <div
          className="
          mt-16
          rounded-2xl
          border
          border-cyan-500/20
          bg-cyan-500/5
          backdrop-blur-xl
          p-5
          flex
          flex-wrap
          justify-center
          gap-6
          "
        >
          <span className="text-cyan-300">
            ● Research Nodes Connected
          </span>

          <span className="text-cyan-300">
            ● Neural Reactor Stable
          </span>

          <span className="text-cyan-300">
            ● Future Systems Online
          </span>
        </div>

      </div>
    </section>
  );
}