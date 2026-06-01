export default function GridBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="
        absolute inset-0
        bg-[linear-gradient(rgba(0,245,255,0.08)_1px,transparent_1px),
        linear-gradient(90deg,rgba(0,245,255,0.08)_1px,transparent_1px)]
        bg-[size:40px_40px]
        "
      />

      <div
        className="
        absolute inset-0
        bg-gradient-to-b
        from-cyan-500/5
        via-transparent
        to-purple-500/10
        "
      />
    </div>
  );
}