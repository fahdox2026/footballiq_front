import { Card } from "@/components/ui/card";

export function PassStatisticsTable({ stats, teamAName = "Team A", teamBName = "Team B" }) {
  const rows = [
    { metric: "Total Passes", a: stats.teamATotal, b: stats.teamBTotal },
    { metric: "Correct Passes", a: stats.teamACorrect, b: stats.teamBCorrect },
    { metric: "Incorrect Passes", a: stats.teamAIncorrect, b: stats.teamBIncorrect },
    { metric: "Pass Accuracy", a: `${stats.teamAAccuracy}%`, b: `${stats.teamBAccuracy}%` },
    { metric: "Possession", a: `${stats.teamAPossession}%`, b: `${stats.teamBPossession}%` },
  ];

  return (
    <Card className="overflow-hidden">
      <div className="p-6 pb-4">
        <h3 className="text-base font-semibold">Detailed Pass Statistics</h3>
        <p className="mt-1 text-xs text-muted-foreground">Full breakdown by team</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y bg-secondary/30 text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-6 py-3 text-left font-medium">Metric</th>
              <th className="px-6 py-3 text-right font-medium">
                <div className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-foreground">{teamAName}</span>
                </div>
              </th>
              <th className="px-6 py-3 text-right font-medium">
                <div className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="text-foreground">{teamBName}</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.metric} className={i !== rows.length - 1 ? "border-b" : ""}>
                <td className="px-6 py-4 text-muted-foreground">{row.metric}</td>
                <td className="px-6 py-4 text-right font-bold text-emerald-600">{row.a}</td>
                <td className="px-6 py-4 text-right font-bold text-blue-600">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}