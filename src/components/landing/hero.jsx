import { ArrowRight, PlayCircle, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const avatars = [
  { initials: "MT", color: "bg-orange-100 text-orange-700" },
  { initials: "SK", color: "bg-blue-100 text-blue-700" },
  { initials: "OB", color: "bg-purple-100 text-purple-700" },
  { initials: "LH", color: "bg-pink-100 text-pink-700" },
  { initials: "KZ", color: "bg-amber-100 text-amber-700" },
];

export function Hero() {
  return (
    <section className="hex-pattern relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              AI Match Analysis · YOLOv8
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Turn match footage
              <br />
              into <span className="text-primary">winning insights</span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
              Upload your match video and let our AI automatically detect
              passes, track possession, and analyze team performance — in
              minutes, not hours.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" className="gap-2">
                Start Analyzing Free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="ghost" className="gap-2">
                <PlayCircle className="h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {avatars.map((a) => (
                  <div
                    key={a.initials}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-xs font-semibold ${a.color}`}
                  >
                    {a.initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Trusted by{" "}
                  <span className="font-semibold text-foreground">50+</span>{" "}
                  professional coaching staff
                </p>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Mockup */}
          <div className="relative">
            <div className="rounded-2xl border bg-card p-5 shadow-2xl shadow-primary/5">
              {/* Window dots */}
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              {/* Match title */}
              <p className="mb-4 text-xs font-semibold tracking-wide text-muted-foreground">
                FC ATLAS vs RAJA CLUB · MAY 3
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-6">
                {/* Possession Ring */}
                <div className="relative h-24 w-24 shrink-0">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      strokeWidth="8"
                      fill="none"
                      className="stroke-muted"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={2 * Math.PI * 42}
                      strokeDashoffset={2 * Math.PI * 42 * (1 - 0.63)}
                      strokeLinecap="round"
                      className="stroke-primary"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold">63%</span>
                    <span className="text-[10px] text-muted-foreground">
                      possession
                    </span>
                  </div>
                </div>

                {/* Team accuracy bars */}
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">FC Atlas</span>
                      <span className="font-bold text-primary">84.5%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[84.5%] rounded-full bg-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">Raja Club</span>
                      <span className="font-bold text-blue-500">74.7%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[74.7%] rounded-full bg-blue-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom stats */}
              <div className="mt-5 grid grid-cols-3 border-t border-border/50 pt-4 text-center">
                <div>
                  <p className="text-lg font-bold">342</p>
                  <p className="text-[10px] text-muted-foreground">
                    Total passes
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold">289</p>
                  <p className="text-[10px] text-muted-foreground">Correct</p>
                </div>
                <div>
                  <p className="text-lg font-bold">84.5%</p>
                  <p className="text-[10px] text-muted-foreground">Accuracy</p>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -bottom-4 -right-2 flex items-center gap-2 rounded-lg border bg-card px-3 py-2 shadow-lg sm:-right-6">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold">Analysis ready</p>
                <p className="text-[10px] text-muted-foreground">8m 24s</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}