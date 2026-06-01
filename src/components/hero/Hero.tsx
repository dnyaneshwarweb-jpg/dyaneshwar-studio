"use client";

import { TypeAnimation } from "react-type-animation";
import SystemClock from "./SystemClock";
import RadarScanner from "@/components/effects/RadarScanner";
import ActivityFeed from "@/components/ai/ActivityFeed";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      
      <RadarScanner />

      <div className="text-center max-w-5xl relative z-10">

        <div className="mb-6 flex justify-center">
          <SystemClock />
        </div>

        <div className="mb-4">
          <span className="text-cyan-400 text-sm tracking-[5px]">
            SYSTEM ONLINE
          </span>
        </div>

        <h1
          className="
          text-6xl
          md:text-8xl
          font-black
          mb-6
          neon-glow
          "
        >
          DYANESHWAR
          <br />
          AI OS
        </h1>

        <div className="text-cyan-400 text-xl md:text-3xl h-[60px]">
          <TypeAnimation
            sequence={[
              "AI SYSTEM ARCHITECT",
              2000,
              "WEB DEVELOPER",
              2000,
              "AUTOMATION BUILDER",
              2000,
              "FUTURE TECH EXPLORER",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="mt-8 text-zinc-400 max-w-2xl mx-auto">
          Building intelligent digital systems,
          AI experiences, futuristic interfaces
          and next-generation web applications.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <a
          href="#projects"
          className="
          px-6
          py-3
          rounded-x1
          bg-cyan-500
          text-black
          font-bold
          "
          >
            VIEW PROJECTS
          </a>

          <a
          href="#contact"
          className="
          px-6
          py-3
          rounded-x1
          border
          border-cyan-500
          "
          >
            CONTACT
          </a>
        </div>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <div className="border border-cyan-500/30 px-4 py-2 rounded-lg">
            AI CORE ACTIVE
          </div>

          <div className="border border-cyan-500/30 px-4 py-2 rounded-lg">
            NETWORK CONNECTED
          </div>

          <div className="border border-cyan-500/30 px-4 py-2 rounded-lg">
            SYSTEM SECURE
          </div>

        </div>

        <div
          className="
          mt-12
          border
          border-cyan-500/20
          rounded-2xl
          p-6
          bg-white/5
          backdrop-blur-md
          "
        >
          <div className="grid md:grid-cols-3 gap-4">

            <div>
              <h3 className="text-cyan-400">
                PROJECTS
              </h3>
              <p className="text-3xl font-bold">
                05
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400">
                AI SYSTEMS
              </h3>
              <p className="text-3xl font-bold">
                ACTIVE
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400">
                STATUS
              </h3>
              <p className="text-3xl font-bold">
                ONLINE
              </p>
            </div>

          </div>
        </div>

        <div className="mt-8">
          <ActivityFeed />
        </div>

      </div>

    </section>
  );
}