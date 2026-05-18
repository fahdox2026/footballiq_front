"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetch } from "@/hooks/use-fetch";
import { getPossessionTrend } from "@/lib/api";

const RANGES = [
  { label: "Last 5", value: "last5" },
  { label: "Last 10", value: "last10" },
  { label: "All", value: "all" },
];

export function PossessionChart() {
  const [range, setRange] = useState("last5");
  const { data, loading, error } = useFetch(
    () => getPossessionTrend(range),
    [range]
  );

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Possession Trend</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            FC Atlas vs opponents · last 5 matches
          </p>
        </div>

        <div className="flex items-center rounded-lg border bg-background p-0.5 text-xs">
          {RANGES.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRange(opt.value)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                range === opt.value
                  ? "bg-secondary font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart area */}
      <div className="mt-6 h-72 w-full">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Skeleton className="h-full w-full" />
          </div>
        ) : error ? (
          <div className="flex h-full items-center justify-center text-sm text-red-500">
            Failed to load chart: {error}
          </div>
        ) : data?.data?.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No matches yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data.data.map((d) => ({
                date: d.date,
                fcAtlas: d.fc_atlas,
                opponent: d.opponent,
              }))}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fcAtlasGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="opponentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v}%`}
                domain={[30, 80]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="fcAtlas"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#fcAtlasGradient)"
                dot={{ r: 4, fill: "#fff", stroke: "#10b981", strokeWidth: 2 }}
                activeDot={{ r: 5 }}
              />
              <Area
                type="monotone"
                dataKey="opponent"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#opponentGradient)"
                dot={{ r: 4, fill: "#fff", stroke: "#3b82f6", strokeWidth: 2 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center gap-5 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-muted-foreground">FC Atlas</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="text-muted-foreground">Opponent</span>
        </div>
      </div>
    </Card>
  );
}