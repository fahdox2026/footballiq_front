export function MobileBanner() {
  return (
    <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-primary to-emerald-600 lg:hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-2 p-6">
        <span className="h-3 w-3 rounded-full bg-white" />
        <span className="text-lg font-bold text-white">FootballIQ</span>
      </div>
    </div>
  );
}