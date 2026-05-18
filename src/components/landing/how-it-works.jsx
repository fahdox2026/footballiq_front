import { UploadCloud, Cpu, BarChart3 } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: UploadCloud,
    title: "Upload Video",
    description: "Drop your match MP4 file and we handle the rest.",
  },
  {
    number: 2,
    icon: Cpu,
    title: "AI Analyzes",
    description:
      "YOLOv8 detects players, tracks the ball, classifies teams automatically.",
  },
  {
    number: 3,
    icon: BarChart3,
    title: "View Insights",
    description:
      "See pass accuracy, possession stats and performance trends instantly.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            How it works
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            From video to insights in 3 steps
          </h2>
          <p className="mt-3 text-muted-foreground">
            No technical knowledge required
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-12 md:grid-cols-3">
          {/* Dotted line connector (desktop only) */}
          <div
            className="absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-border md:block"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border bg-background shadow-sm">
                    <Icon className="h-9 w-9 text-primary" strokeWidth={1.75} />
                  </div>
                  {/* Number badge */}
                  <div className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow">
                    {step.number}
                  </div>
                </div>

                {/* Text */}
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-[260px] text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}