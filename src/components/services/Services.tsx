"use client";

import { motion } from "framer-motion";

const services = [
  "WEB",
  "AI",
  "AUTO",
  "DASH",
  "UI",
  "SYS",
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-6xl font-bold text-cyan-400 mb-20">
          SERVICE NETWORK
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">

          {services.map((service) => (
            <motion.div
              key={service}
              whileHover={{
                scale: 1.08,
                rotate: 5,
              }}
              className="
              aspect-square
              rounded-[30%]
              border border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              flex items-center justify-center
              text-cyan-300
              text-2xl
              font-bold
              "
            >
              {service}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}