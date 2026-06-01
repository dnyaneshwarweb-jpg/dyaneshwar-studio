"use client";

import { useEffect, useState } from "react";

export default function SystemClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString()
      );
    };

    updateClock();

    const interval = setInterval(
      updateClock,
      1000
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-cyan-400 text-sm tracking-widest">
      {time}
    </div>
  );
}