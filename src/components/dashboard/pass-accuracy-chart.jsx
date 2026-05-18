"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetch } from "@/hooks/use-fetch";
import { getPassAccuracy } from "@/lib/api";

export function PassAccuracyChart() {
  const { data, loading, error } = useFetch(getPassAccuracy);

  if (loading) {
    return (
      <Card className="p-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="mt-2 h-3 w-48" />
        <div className="mt-8 flex justify-center">
          <Skeleton className="h-52 w-52 rounded-full" />
        </div>
        <div className="mt-8 space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <p className="text-sm text-red-500">Failed to load: {error}</p>
      </Card>
    );
  }

  if (!data?.has_data) {
    return (
      <Card className="p-6">
        <h3 className="text-base font-semibold">Pass Accuracy</h3>
        <div className="mt-12 text-center text-sm text-muted-foreground">
          No completed matches yet
        </div>
      </Card>
    );
  }

  // Use Team A accuracy for the donut center
  const accuracy = data.team_a.accuracy;
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - accuracy / 100);

  return (
    <Card className="p-6">
      <div>
        <h3 className="text-base font-semibold">Pass Accuracy</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {data.match_name} · last match
        </p>
      </div>

      <div className="mt-8 flex items-center justify-center">
        <div className="relative h-52 w-52">
          <svg className="h-52 w-52 -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100" cy="100" r={radius}
              strokeWidth="14" fill="none"
              className="stroke-secondary"
            />
            <circle
              cx="100" cy="100" r={radius}
              strokeWidth="14" fill="none"
              stroke="#10b981"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold">{accuracy}%</span>
            <span className="text-xs text-muted-foreground">correct</span>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-3 border-t pt-5 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{data.team_a.name}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-semibold">{data.team_a.correct_passes}</span>
            <span className="text-muted-foreground">/{data.team_a.total_passes}</span>
            <span className="ml-2 font-semibold text-emerald-600">{data.team_a.accuracy}%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>{data.team_b.name}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-semibold">{data.team_b.correct_passes}</span>
            <span className="text-muted-foreground">/{data.team_b.total_passes}</span>
            <span className="ml-2 font-semibold text-blue-600">{data.team_b.accuracy}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}