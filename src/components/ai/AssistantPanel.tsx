"use client";

import { motion } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
};

const actions = [
  {
    title: "View Projects",
    desc: "Explore active project database",
    target: "projects",
  },
  {
    title: "Contact Developer",
    desc: "Start business conversation",
    target: "contact",
  },
  {
    title: "Future Vision",
    desc: "View future roadmap",
    target: "vision",
  },
  {
    title: "Tech Network",
    desc: "Explore core technologies",
    target: "skills",
  },
];

export default function AssistantPanel({
  open,
  onClose,
}: Props) {
  return (
    <>
      {/* OVERLAY */}

      <div
        onClick={onClose}
        className={`
        fixed
        inset-0
        bg-black/50
        backdrop-blur-sm
        z-[55]
        transition-all
        duration-500
        ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }
        `}
      />

      {/* PANEL */}

      <div
        className={`
        fixed
        top-0
        right-0
        h-full
        w-[380px]
        bg-black/90
        backdrop-blur-2xl
        border-l
        border-cyan-500/20
        z-[60]
        transition-all
        duration-500
        overflow-y-auto
        ${
          open
            ? "translate-x-0"
            : "translate-x-full"
        }
        `}
      >
        <div className="p-6">

          {/* HEADER */}

          <div className="flex items-center justify-between mb-8">

            <div>
              <p className="text-xs tracking-[0.35em] text-cyan-500 mb-2">
                AI ASSISTANT
              </p>

              <h2 className="text-3xl font-bold text-cyan-300">
                DYANESHWAR OS
              </h2>
            </div>

            <button
              onClick={onClose}
              className="
              w-10
              h-10
              rounded-full
              border
              border-cyan-500/20
              text-cyan-300
              hover:border-cyan-400
              "
            >
              ✕
            </button>

          </div>

          {/* STATUS */}

          <motion.div
            animate={{
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="
            mb-8
            rounded-2xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            p-5
            "
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

              <span className="text-cyan-300">
                Neural Network Online
              </span>
            </div>

            <p className="text-cyan-100/60 text-sm mt-3">
              AI Systems Connected Successfully
            </p>
          </motion.div>

          {/* ACTIONS */}

          <div className="space-y-4">

            {actions.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: 30,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  scale: 1.03,
                }}
                onClick={() => {
                  document
                    .getElementById(item.target)
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });

                  onClose();
                }}
                className="
                rounded-2xl
                border
                border-cyan-500/20
                bg-cyan-500/5
                p-5
                cursor-pointer
                hover:border-cyan-400
                transition-all
                "
              >
                <h3 className="text-cyan-300 font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-cyan-100/50 mt-2">
                  {item.desc}
                </p>
              </motion.div>
            ))}

          </div>

          {/* AI CORE */}

          <div className="mt-10 flex justify-center">

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                repeat: Infinity,
                duration: 12,
                ease: "linear",
              }}
              className="
              relative
              w-28
              h-28
              rounded-full
              border
              border-cyan-400/30
              flex
              items-center
              justify-center
              "
            >
              <div
                className="
                absolute
                inset-3
                rounded-full
                border
                border-cyan-400/20
                "
              />

              <div
                className="
                w-6
                h-6
                rounded-full
                bg-cyan-300
                shadow-[0_0_30px_rgba(34,211,238,0.9)]
                "
              />
            </motion.div>

          </div>

          {/* FOOTER */}

          <div className="mt-10 text-center">

            <p className="text-xs tracking-[0.3em] text-cyan-500">
              VERSION 3.0
            </p>

            <p className="text-xs text-cyan-100/40 mt-2">
              Powered By Dyaneshwar AI Systems
            </p>

          </div>

        </div>
      </div>
    </>
  );
}