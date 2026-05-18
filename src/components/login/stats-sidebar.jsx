import { Activity, Target, TrendingUp } from "lucide-react";

export function StatsSidebar() {
  return (
    <div className="relative hidden h-screen overflow-hidden bg-gradient-to-br from-primary to-emerald-600 lg:flex lg:w-1/2 lg:flex-col">
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative circle */}
      <div className="absolute right-[-100px] top-1/3 h-[400px] w-[400px] rounded-full border border-white/10" />

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-2 p-12">
        <span className="h-3 w-3 rounded-full bg-white" />
        <span className="text-xl font-bold text-white">FootballIQ</span>
      </div>

      {/* Tagline + Stat cards */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-12 pb-12">
        <h2 className="text-5xl font-bold leading-tight text-white">
          Real data.
          <br />
          Real decisions.
        </h2>

        <div className="mt-12 space-y-4">
          {/* Card 1 — Possession */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-xs text-white/80">Ball Possession</p>
                  <p className="text-2xl font-bold text-white">63%</p>
                </div>
              </div>
              {/* Mini ring */}
              <div className="relative h-14 w-14">
                <svg className="h-14 w-14 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="42"
                    strokeWidth="10" fill="none"
                    className="stroke-white/20"
                  />
                  <circle
                    cx="50" cy="50" r="42"
                    strokeWidth="10" fill="none"
                    strokeDasharray={2 * Math.PI * 42}
                    strokeDashoffset={2 * Math.PI * 42 * (1 - 0.63)}
                    strokeLinecap="round"
                    className="stroke-white"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">63</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 — Pass Accuracy */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Target className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-xs text-white/80">Pass Accuracy</p>
                  <p className="text-2xl font-bold text-white">84.5%</p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-2 w-24 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-[84.5%] rounded-full bg-white" />
              </div>
            </div>
          </div>

          {/* Card 3 — Total Passes */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-xs text-white/80">Total Passes</p>
                  <p className="text-2xl font-bold text-white">342</p>
                </div>
              </div>
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 px-12 pb-8">
        <p className="text-xs text-white/70">© 2026 FootballIQ</p>
      </div>
    </div>
  );
}