"use client";

import { useEffect, useState } from "react";

const logs = [
  "Scanning visitor session...",
  "Loading project database...",
  "Neural network stable...",
  "AI core operational...",
  "Monitoring system activity...",
  "Checking active modules...",
  "Project archive synced...",
];

export default function ActivityFeed() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toLocaleTimeString();

      const randomLog =
        logs[Math.floor(Math.random() * logs.length)];

      setItems((prev) => {
        const updated = [
          `[${now}] ${randomLog}`,
          ...prev,
        ];

        return updated.slice(0, 6);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
      border border-cyan-500/20
      rounded-2xl
      p-5
      bg-white/5
      backdrop-blur-md
      "
    >
      <h3 className="text-cyan-400 mb-4">
        LIVE ACTIVITY
      </h3>

      <div className="space-y-2 text-sm text-zinc-300">
        {items.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
}