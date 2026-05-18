"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Filter, Search, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const matches = [
  {
    id: 1,
    teamA: "FC Atlas",
    teamB: "Raja Club",
    date: "May 3, 2026",
    possessionA: 63,
    possessionB: 37,
    accuracyA: 84.5,
    accuracyB: 74.7,
    status: "complete",
  },
  {
    id: 2,
    teamA: "FC Atlas",
    teamB: "Wydad AC",
    date: "May 1, 2026",
    possessionA: 67,
    possessionB: 33,
    accuracyA: 81,
    accuracyB: 72.4,
    status: "complete",
  },
  {
    id: 3,
    teamA: "FC Atlas",
    teamB: "MAS Fez",
    date: "Apr 26, 2026",
    possessionA: 49,
    possessionB: 51,
    accuracyA: 73.2,
    accuracyB: 78.1,
    status: "processing",
  },
  {
    id: 4,
    teamA: "FC Atlas",
    teamB: "Berkane",
    date: "Apr 19, 2026",
    possessionA: 61,
    possessionB: 39,
    accuracyA: 79.4,
    accuracyB: 76,
    status: "complete",
  },
  {
    id: 5,
    teamA: "FC Atlas",
    teamB: "FUS Rabat",
    date: "Apr 12, 2026",
    possessionA: 54,
    possessionB: 46,
    accuracyA: 70.1,
    accuracyB: 81.3,
    status: "failed",
  },
];

function StatusBadge({ status }) {
  if (status === "complete") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
        <CheckCircle2 className="h-3 w-3" />
        Complete
      </span>
    );
  }
  if (status === "processing") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
        <Loader2 className="h-3 w-3 animate-spin" />
        Processing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 dark:bg-red-950/30 dark:text-red-400">
      <XCircle className="h-3 w-3" />
      Failed
    </span>
  );
}

export default function MatchesPage() {
  const router = useRouter();

  const handleRowClick = (id) => {
    router.push(`/dashboard/matches/${id}`);
  };

  const handleViewClick = (e, id) => {
    e.stopPropagation();
    router.push(`/dashboard/matches/${id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            All Matches
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and analyze all your teams matches
          </p>
        </div>
      </div>

      {/* Filters bar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search matches..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="default" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </Card>

      {/* Matches Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/30 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-6 py-3 text-left font-medium">Match</th>
                <th className="px-6 py-3 text-left font-medium">Date</th>
                <th className="px-6 py-3 text-left font-medium">Possession</th>
                <th className="px-6 py-3 text-left font-medium">Pass Accuracy</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {matches.map((match) => (
                <tr
                  key={match.id}
                  onClick={() => handleRowClick(match.id)}
                  className="cursor-pointer border-b last:border-0 hover:bg-secondary/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span className="font-medium">{match.teamA}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">vs</span>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        <span className="font-medium">{match.teamB}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {match.date}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-emerald-600">
                        {match.possessionA}%
                      </span>
                      <div className="flex h-1.5 w-32 overflow-hidden rounded-full">
                        <div
                          className="bg-emerald-500"
                          style={{ width: `${match.possessionA}%` }}
                        />
                        <div
                          className="bg-blue-500"
                          style={{ width: `${match.possessionB}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-blue-600">
                        {match.possessionB}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className="font-semibold text-emerald-600">
                      {match.accuracyA}%
                    </span>
                    <span className="mx-1 text-muted-foreground">·</span>
                    <span className="font-semibold text-blue-600">
                      {match.accuracyB}%
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={match.status} />
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={(e) => handleViewClick(e, match.id)}
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                      aria-label="View match"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}