"use client";

import { motion } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
  project: {
    title: string;
    category: string;
    status: string;
    description: string;
  } | null;
};

export default function ProjectModal({
  open,
  onClose,
  project,
}: Props) {
  if (!open || !project) return null;

  const features = [
    "Responsive Design",
    "SEO Optimized",
    "Fast Performance",
    "Lead Capture System",
    "Mobile Friendly",
    "Modern UI/UX",
  ];

  const techStack = [
    "Next.js",
    "TypeScript",
    "Tailwind",
    "Framer Motion",
  ];

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      bg-black/85
      backdrop-blur-lg
      flex
      items-center
      justify-center
      px-4
      overflow-y-auto
      "
    >
      <div
        className="
        relative
        w-full
        max-w-5xl
        rounded-3xl
        border
        border-cyan-500/20
        bg-slate-950
        p-8
        overflow-hidden
        shadow-[0_0_80px_rgba(34,211,238,0.25)]
        "
      >
        {/* Background Glow */}

        <div
          className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)]
          "
        />

        <div className="relative z-10">

          {/* Header */}

          <div className="flex items-center gap-3 mb-6">

            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-cyan-400 tracking-[0.3em] text-sm">
              {project.status}
            </span>

          </div>

          <h2
            className="
            text-4xl
            md:text-6xl
            font-bold
            text-cyan-300
            mb-4
            "
          >
            {project.title}
          </h2>

          <div
            className="
            inline-flex
            px-4
            py-2
            rounded-full
            border
            border-cyan-500/20
            bg-cyan-500/5
            text-cyan-300
            text-sm
            mb-6
            "
          >
            {project.category}
          </div>

          <p
            className="
            text-slate-400
            leading-relaxed
            mb-10
            max-w-3xl
            "
          >
            {project.description}
          </p>

          {/* Metrics */}

          <div className="grid md:grid-cols-4 gap-4 mb-10">

            {[
              ["COMPLETION", "100%"],
              ["SECURITY", "VERIFIED"],
              ["STATUS", "ONLINE"],
              ["PERFORMANCE", "OPTIMIZED"],
            ].map((item) => (
              <div
                key={item[0]}
                className="
                rounded-2xl
                border
                border-cyan-500/20
                bg-cyan-500/5
                p-4
                "
              >
                <p className="text-xs text-cyan-400 mb-2">
                  {item[0]}
                </p>

                <p className="text-cyan-200 font-semibold">
                  {item[1]}
                </p>
              </div>
            ))}

          </div>

          {/* Tech Stack */}

          <div className="mb-10">

            <h3 className="text-cyan-400 mb-4 text-xl">
              Technology Stack
            </h3>

            <div className="flex flex-wrap gap-3">

              {techStack.map((tech) => (
                <div
                  key={tech}
                  className="
                  px-4
                  py-2
                  rounded-xl
                  border
                  border-cyan-500/20
                  bg-cyan-500/5
                  text-cyan-200
                  "
                >
                  {tech}
                </div>
              ))}

            </div>

          </div>

          {/* Features */}

          <div className="mb-10">

            <h3 className="text-cyan-400 mb-4 text-xl">
              Features
            </h3>

            <div className="grid md:grid-cols-2 gap-3">

              {features.map((feature) => (
                <div
                  key={feature}
                  className="
                  rounded-xl
                  border
                  border-cyan-500/15
                  bg-cyan-500/5
                  p-3
                  text-cyan-200
                  "
                >
                  ✓ {feature}
                </div>
              ))}

            </div>

          </div>

          {/* AI Status */}

          <div
            className="
            rounded-2xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            p-5
            mb-10
            flex
            flex-wrap
            gap-6
            justify-center
            "
          >
            <span className="text-cyan-300">
              ● SYSTEM ONLINE
            </span>

            <span className="text-cyan-300">
              ● DATABASE CONNECTED
            </span>

            <span className="text-cyan-300">
              ● AUTOMATION READY
            </span>
          </div>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4">

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="
              px-6
              py-3
              rounded-xl
              bg-cyan-400
              text-black
              font-semibold
              "
            >
              LIVE DEMO
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="
              px-6
              py-3
              rounded-xl
              border
              border-cyan-500
              text-cyan-300
              "
            >
              SOURCE CODE
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={onClose}
              className="
              px-6
              py-3
              rounded-xl
              border
              border-red-500
              text-red-400
              "
            >
              CLOSE
            </motion.button>

          </div>

        </div>
      </div>
    </div>
  );
}