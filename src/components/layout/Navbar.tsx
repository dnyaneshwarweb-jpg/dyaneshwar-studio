"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const links = [
    {
      name: "Dashboard",
      href: "#dashboard",
    },
    {
      name: "Core",
      href: "#core",
    },
    {
      name: "Network",
      href: "#skills",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Vision",
      href: "#vision",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <header
      className={`
      fixed
      top-0
      left-0
      w-full
      z-50
      transition-all
      duration-500

      ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-cyan-500/20"
          : "bg-transparent"
      }
      `}
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        h-20
        flex
        items-center
        justify-between
        "
      >
        {/* LOGO */}

        <div className="flex items-center gap-3">

          <div
            className="
            w-3
            h-3
            rounded-full
            bg-cyan-400
            animate-pulse
            shadow-[0_0_20px_rgba(34,211,238,0.8)]
            "
          />

          <h1
            className="
            text-xl
            md:text-2xl
            font-bold
            tracking-widest
            text-cyan-400
            "
          >
            DYANESHWAR.AI
          </h1>

        </div>

        {/* NAV LINKS */}

        <nav
          className="
          hidden
          md:flex
          items-center
          gap-8
          "
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
              relative
              text-sm
              tracking-wider
              text-zinc-300
              hover:text-cyan-400
              transition-all
              duration-300
              group
              "
            >
              {link.name}

              <span
                className="
                absolute
                left-0
                -bottom-2
                w-0
                h-[2px]
                bg-cyan-400
                transition-all
                duration-300
                group-hover:w-full
                "
              />
            </a>
          ))}
        </nav>

        {/* STATUS */}

        <div
          className="
          hidden
          lg:flex
          items-center
          gap-3
          px-4
          py-2
          rounded-full
          border
          border-cyan-500/20
          bg-cyan-500/5
          "
        >
          <div
            className="
            w-2
            h-2
            rounded-full
            bg-cyan-400
            animate-pulse
            "
          />

          <span
            className="
            text-xs
            tracking-[0.25em]
            text-cyan-300
            "
          >
            SYSTEM ONLINE
          </span>
        </div>

      </div>
    </header>
  );
}