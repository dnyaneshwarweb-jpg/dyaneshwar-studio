"use client";

import { motion } from "framer-motion";

const stats = [
  {
    label: "SYSTEM HEALTH",
    value: "98%",
    color: "text-green-400",
  },
  {
    label: "ACTIVE PROJECTS",
    value: "20+",
    color: "text-cyan-400",
  },
  {
    label: "AI STATUS",
    value: "ONLINE",
    color: "text-cyan-300",
  },
  {
    label: "AUTOMATIONS",
    value: "12",
    color: "text-purple-400",
  },
  {
    label: "NETWORK LATENCY",
    value: "12ms",
    color: "text-yellow-400",
  },
  {
    label: "UPTIME",
    value: "99.9%",
    color: "text-green-400",
  },
];

export default function CommandDashboard() {
  return (
    <section
      id="dashboard"
      className="relative py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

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
          COMMAND CENTER
        </motion.h2>

        <p
          className="
          text-center
          text-cyan-200/60
          tracking-[0.3em]
          uppercase
          mb-16
          "
        >
          Real Time System Monitoring
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {stats.map((item, index) => (
            <motion.div
              key={item.label}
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
                delay: index * 0.08,
              }}
              whileHover={{
                scale: 1.03,
                y: -5,
              }}
              className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              p-8
              "
            >
              {/* Animated Scanner */}

              <motion.div
                animate={{
                  x: ["-100%", "300%"],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "linear",
                }}
                className="
                absolute
                inset-0
                bg-gradient-to-r
                from-transparent
                via-cyan-400/10
                to-transparent
                "
              />

              <p
                className="
                text-xs
                tracking-[0.25em]
                text-cyan-400
                "
              >
                {item.label}
              </p>

              <h3
                className={`
                text-4xl
                font-bold
                mt-4
                ${item.color}
                `}
              >
                {item.value}
              </h3>

              <div
                className="
                mt-6
                h-1
                rounded-full
                bg-cyan-500/10
                overflow-hidden
                "
              >
                <motion.div
                  animate={{
                    width: ["20%", "100%", "60%"],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                  }}
                  className="
                  h-full
                  bg-cyan-400
                  "
                />
              </div>

            </motion.div>
          ))}

        </div>

        {/* Bottom Status Bar */}

        <div
          className="
          mt-12
          rounded-2xl
          border
          border-cyan-500/20
          bg-cyan-500/5
          backdrop-blur-xl
          p-5
          flex
          flex-wrap
          gap-6
          justify-center
          "
        >
          <span className="text-cyan-300">
            ● Neural Network Active
          </span>

          <span className="text-cyan-300">
            ● AI Systems Connected
          </span>

          <span className="text-cyan-300">
            ● Database Synced
          </span>

          <span className="text-cyan-300">
            ● Security Protocol Enabled
          </span>
        </div>

      </div>
    </section>
  );
}