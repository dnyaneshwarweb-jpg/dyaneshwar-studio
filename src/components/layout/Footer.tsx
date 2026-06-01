"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="
      relative
      overflow-hidden
      border-t
      border-cyan-500/10
      py-20
      mt-20
      "
    >
      {/* BACKGROUND GLOW */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-t
        from-cyan-500/5
        to-transparent
        "
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* LOGO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2
            className="
            text-4xl
            md:text-6xl
            font-bold
            text-cyan-400
            "
          >
            DYANESHWAR AI OS
          </h2>

          <p
            className="
            mt-4
            text-cyan-200/60
            tracking-[0.25em]
            uppercase
            "
          >
            AI • Web • Automation • Systems
          </p>
        </motion.div>

        {/* STATUS GRID */}

        <div
          className="
          grid
          md:grid-cols-3
          gap-6
          mt-16
          "
        >
          <div
            className="
            rounded-3xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            backdrop-blur-xl
            p-6
            "
          >
            <p className="text-cyan-400 text-sm">
              SYSTEM STATUS
            </p>

            <h3
              className="
              text-3xl
              font-bold
              text-cyan-200
              mt-3
              "
            >
              ONLINE
            </h3>
          </div>

          <div
            className="
            rounded-3xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            backdrop-blur-xl
            p-6
            "
          >
            <p className="text-cyan-400 text-sm">
              AI CORE
            </p>

            <h3
              className="
              text-3xl
              font-bold
              text-cyan-200
              mt-3
              "
            >
              ACTIVE
            </h3>
          </div>

          <div
            className="
            rounded-3xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            backdrop-blur-xl
            p-6
            "
          >
            <p className="text-cyan-400 text-sm">
              NETWORK
            </p>

            <h3
              className="
              text-3xl
              font-bold
              text-cyan-200
              mt-3
              "
            >
              CONNECTED
            </h3>
          </div>
        </div>

        {/* BOTTOM BAR */}

        <div
          className="
          mt-16
          pt-8
          border-t
          border-cyan-500/10
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          "
        >
          <p className="text-cyan-200/50 text-sm">
            © 2026 DYANESHWAR AI OS
          </p>

          <p
            className="
            text-cyan-400/70
            text-sm
            tracking-[0.2em]
            "
          >
            FUTURE READY DIGITAL SYSTEMS
          </p>
        </div>

      </div>
    </footer>
  );
}