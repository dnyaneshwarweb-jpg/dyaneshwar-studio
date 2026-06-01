"use client";

export default function RadarScanner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

      <div className="relative w-[500px] h-[500px]">

        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/20" />

        {/* Middle Ring */}
        <div className="absolute inset-[60px] rounded-full border border-cyan-500/20" />

        {/* Inner Ring */}
        <div className="absolute inset-[120px] rounded-full border border-cyan-500/20" />

        {/* Rotating Scanner */}
        <div
          className="
          absolute
          top-1/2
          left-1/2
          w-[250px]
          h-[2px]
          bg-cyan-400
          origin-left
          animate-spin
          "
        />

      </div>

    </div>
  );
}