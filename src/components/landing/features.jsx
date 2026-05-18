import { GitBranch, Activity, Target, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: GitBranch,
    title: "Pass Detection",
    description:
      "Automatically counts every pass attempt and completion for both teams.",
  },
  {
    icon: Activity,
    title: "Possession Tracking",
    description:
      "Real-time ball possession percentage calculated frame by frame.",
  },
  {
    icon: Target,
    title: "Accuracy Analysis",
    description:
      "Breaks down correct vs incorrect passes with percentage scoring.",
  },
  {
    icon: Users,
    title: "Team Comparison",
    description:
      "Side-by-side team performance comparison for every match analyzed.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Features
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your coaching staff needs
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
                </div>
                <h3 className="mt-5 text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}