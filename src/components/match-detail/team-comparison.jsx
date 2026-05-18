import { Card } from "@/components/ui/card";

function PossessionRing({ percentage, color, label }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);
  const colorMap = {
    emerald: "#10b981",
    blue: "#3b82f6",
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-52 w-52 sm:h-56 sm:w-56">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            strokeWidth="14"
            fill="none"
            className="stroke-secondary"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            strokeWidth="14"
            fill="none"
            stroke={colorMap[color]}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold sm:text-5xl">{percentage}%</span>
          <span className="mt-1 text-xs text-muted-foreground">{label}</span>
        </div>
      </div>
    </div>
  );
}

function TeamColumn({ team, color }) {
  const colorClasses = {
    emerald: {
      dot: "bg-emerald-500",
      text: "text-emerald-600",
      bar: "bg-emerald-500",
    },
    blue: {
      dot: "bg-blue-500",
      text: "text-blue-600",
      bar: "bg-blue-500",
    },
  };

  const c = colorClasses[color];

  return (
    <div className="flex flex-1 flex-col items-center gap-6">
      {/* Team name */}
      <div className="flex items-center gap-2">
        <span className={`h-3 w-3 rounded-full ${c.dot}`} />
        <span className="text-xl font-bold">{team.name}</span>
      </div>

      {/* Possession ring */}
      <PossessionRing
        percentage={team.possession}
        color={color}
        label="Ball possession"
      />

      {/* Stats */}
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total Passes</span>
          <span className="font-bold">{team.totalPasses}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Correct Passes</span>
          <span className="font-bold">{team.correctPasses}</span>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Pass Accuracy</span>
            <span className={`font-bold ${c.text}`}>{team.accuracy}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full ${c.bar}`}
              style={{ width: `${team.accuracy}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamComparison({ match }) {
  return (
    <Card className="p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-6">
        {/* Team A */}
        <TeamColumn team={match.teamA} color="emerald" />

        {/* VS Divider */}
        <div className="flex flex-col items-center justify-center gap-4 lg:py-20">
          {/* Top divider line (desktop only) */}
          <div className="hidden h-20 w-px bg-border lg:block" />
          
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-muted-foreground sm:text-4xl">
              VS
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {match.dateShort}
            </span>
          </div>

          {/* Bottom divider line (desktop only) */}
          <div className="hidden h-20 w-px bg-border lg:block" />
        </div>

        {/* Team B */}
        <TeamColumn team={match.teamB} color="blue" />
      </div>
    </Card>
  );
}