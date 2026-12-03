export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left emerald radial aura */}
      <div className="animate-aurora absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(0,229,153,0.12)_0%,transparent_70%)] blur-3xl" />

      {/* Right cyan-emerald secondary aura */}
      <div
        className="animate-aurora absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.08)_0%,transparent_70%)] blur-3xl"
        style={{ animationDelay: '-7s' }}
      />

      {/* Architectural dot grid */}
      <div className="bg-architectural-dots absolute inset-0 opacity-70" />

      {/* Subtle editorial film grain */}
      <div className="bg-film-grain absolute inset-0" />
    </div>
  );
}
