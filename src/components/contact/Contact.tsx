"use client";

import { motion } from "framer-motion";

export default function ContactTerminal() {
  return (
    <section
      id="contact"
      className="py-40 px-6"
    >
      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="
          border
          border-cyan-500/20
          rounded-3xl
          p-10
          bg-black/40
          backdrop-blur-xl
          "
        >
          <div className="space-y-3 mb-10 font-mono text-cyan-400">

            <p>INITIALIZING CONNECTION...</p>

            <p>AUTHENTICATION SUCCESSFUL...</p>

            <p>LINK ESTABLISHED...</p>

            <p>SYSTEM READY...</p>

          </div>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="YOUR NAME"
              className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-cyan-500/20
              outline-none
              "
            />

            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-cyan-500/20
              outline-none
              "
            />

            <textarea
              rows={5}
              placeholder="MESSAGE"
              className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-cyan-500/20
              outline-none
              "
            />

            <button
              className="
              px-8
              py-4
              rounded-xl
              border
              border-cyan-400
              hover:bg-cyan-400/10
              transition-all
              "
            >
              ESTABLISH CONNECTION
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}