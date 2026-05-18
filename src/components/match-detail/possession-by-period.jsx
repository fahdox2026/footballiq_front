import { Card } from "@/components/ui/card";

export function PossessionByPeriod({ periods = [], teamAName = "Team A", teamBName = "Team B" }) {
  return (
    <Card className="p-6">
      <div>
        <h3 className="text-base font-semibold">Possession by Period</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Ball control across the three periods of the match
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {periods.map((period) => (
          <div key={period.label} className="flex items-center gap-3 sm:gap-4">
            <div className="w-20 shrink-0 text-xs font-medium text-muted-foreground sm:w-24 sm:text-sm">
              {period.label} min
            </div>

            <div className="relative flex h-9 flex-1 overflow-hidden rounded-md">
              <div
                className="flex items-center justify-start bg-emerald-500 pl-3 text-xs font-bold text-white sm:text-sm"
                style={{ width: `${period.team_a_possession}%` }}
              >
                {period.team_a_possession}%
              </div>
              <div
                className="flex items-center justify-end bg-blue-500 pr-3 text-xs font-bold text-white sm:text-sm"
                style={{ width: `${period.team_b_possession}%` }}
              >
                {period.team_b_possession}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-5 border-t pt-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-muted-foreground">{teamAName}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="text-muted-foreground">{teamBName}</span>
        </div>
      </div>
    </Card>
  );
}