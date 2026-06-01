"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";

type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
};

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Gym Management Platform",
      category: "Fitness",
      status: "ACTIVE",
      description:
        "Membership tracking, attendance monitoring and analytics dashboard.",
    },
    {
      title: "Premium Clothing Brand",
      category: "Fashion",
      status: "LIVE",
      description:
        "Luxury fashion website with premium UI and product showcase.",
    },
    {
      title: "Beauty Salon Website",
      category: "Beauty",
      status: "ONLINE",
      description:
        "Modern booking system with service management features.",
    },
    {
      title: "Real Estate Portal",
      category: "Real Estate",
      status: "DEPLOYED",
      description:
        "Property listings, lead capture and inquiry automation.",
    },
    {
      title: "Academy Management System",
      category: "Education",
      status: "ACTIVE",
      description:
        "Admissions workflow, brochure downloads and inquiries.",
    },
    {
      title: "Restaurant Ordering System",
      category: "Food",
      status: "LIVE",
      description:
        "Customer ordering platform with modern UI experience.",
    },
    {
      title: "Hotel Booking Platform",
      category: "Hospitality",
      status: "ONLINE",
      description:
        "Room booking experience with premium interface.",
    },
    {
      title: "Law Firm Website",
      category: "Legal",
      status: "ACTIVE",
      description:
        "Professional legal website focused on lead generation.",
    },
    {
      title: "Travel Agency Portal",
      category: "Travel",
      status: "LIVE",
      description:
        "Travel packages showcase and inquiry management.",
    },
    {
      title: "Digital Marketing Agency",
      category: "Agency",
      status: "ACTIVE",
      description:
        "Client acquisition focused agency website.",
    },
    {
      title: "Personal Portfolio",
      category: "Portfolio",
      status: "ONLINE",
      description:
        "High-end futuristic personal portfolio experience.",
    },
    {
      title: "Construction Company",
      category: "Construction",
      status: "DEPLOYED",
      description:
        "Corporate infrastructure and business showcase platform.",
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        inset-0
        bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)]
        "
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}

        <h2
          className="
          text-center
          text-5xl
          md:text-7xl
          font-bold
          text-cyan-400
          mb-4
          "
        >
          PROJECT VAULT
        </h2>

        <p
          className="
          text-center
          text-cyan-200/60
          tracking-[0.35em]
          uppercase
          mb-16
          "
        >
          Active Systems Database
        </p>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-4 mb-14">

          {[
            ["PROJECTS", "12+"],
            ["INDUSTRIES", "10+"],
            ["STATUS", "ONLINE"],
            ["AI READY", "YES"],
          ].map((item) => (
            <div
              key={item[0]}
              className="
              rounded-2xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              p-5
              text-center
              "
            >
              <p className="text-xs text-cyan-400 mb-2">
                {item[0]}
              </p>

              <p className="text-2xl font-bold text-cyan-200">
                {item[1]}
              </p>
            </div>
          ))}

        </div>

        {/* Project Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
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
                duration: 0.5,
                delay: index * 0.04,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              onClick={() =>
                setSelectedProject(project)
              }
              className="
              group
              relative
              cursor-pointer
              rounded-3xl
              border
              border-cyan-500/20
              bg-cyan-500/5
              backdrop-blur-xl
              p-6
              overflow-hidden
              hover:border-cyan-400
              hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]
              transition-all
              duration-500
              "
            >
              {/* Status Dot */}

              <div
                className="
                absolute
                top-5
                right-5
                w-3
                h-3
                rounded-full
                bg-cyan-400
                animate-pulse
                "
              />

              {/* System ID */}

              <p className="text-xs tracking-[0.25em] text-cyan-400 mb-3">
                SYS-{String(index + 1).padStart(3, "0")}
              </p>

              {/* Category */}

              <span
                className="
                inline-flex
                px-3
                py-1
                rounded-full
                border
                border-cyan-500/20
                text-cyan-300
                text-xs
                mb-4
                "
              >
                {project.category}
              </span>

              {/* Title */}

              <h3 className="text-xl font-semibold text-cyan-200 mb-3">
                {project.title}
              </h3>

              {/* Description */}

              <p className="text-sm text-cyan-100/50">
                {project.description}
              </p>

              {/* Footer */}

              <div className="mt-6 flex justify-between items-center">

                <span className="text-xs tracking-widest text-cyan-400">
                  {project.status}
                </span>

                <span className="text-cyan-300 group-hover:translate-x-1 transition">
                  →
                </span>

              </div>
            </motion.div>
          ))}

        </div>

        <ProjectModal
          open={selectedProject !== null}
          project={selectedProject}
          onClose={() =>
            setSelectedProject(null)
          }
        />

      </div>
    </section>
  );
}