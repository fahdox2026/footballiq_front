"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetch } from "@/hooks/use-fetch";
import { getRecentMatches } from "@/lib/api";

function StatusBadge({ status }) {
  const config = {
    done: { icon: CheckCircle2, label: "Complete", classes: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" },
    processing: { icon: Loader2, label: "Processing", classes: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400" },
    failed: { icon: XCircle, label: "Failed", classes: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400" },
    pending: { icon: Loader2, label: "Pending", classes: "bg-secondary text-muted-foreground" },
  };

  const { icon: Icon, label, classes } = config[status] || config.pending;
  const isAnimated = status === "processing" || status === "pending";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${classes}`}>
      <Icon className={`h-3 w-3 ${isAnimated ? "animate-spin" : ""}`} />
      {label}
    </span>
  );
}

function TableRowSkeleton() {
  return (
    <tr className="border-b">
      {[...Array(6)].map((_, i) => (
        <td key={i} className="px-6 py-4">
          <Skeleton className="h-5 w-full" />
        </td>
      ))}
    </tr>
  );
}

export function RecentMatches() {
  const router = useRouter();
  const { data, loading, error } = useFetch(getRecentMatches);

  const handleRowClick = (id) => router.push(`/dashboard/matches/${id}`);
  const handleViewClick = (e, id) => {
    e.stopPropagation();
    router.push(`/dashboard/matches/${id}`);
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between p-6 pb-4">
        <div>
          <h3 className="text-base font-semibold">Recent Matches</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Click a row to open match details
          </p>
        </div>
        <Link
          href="/dashboard/matches"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-y bg-secondary/30 text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-6 py-3 text-left font-medium">Match</th>
              <th className="px-6 py-3 text-left font-medium">Date</th>
              <th className="px-6 py-3 text-left font-medium">Possession</th>
              <th className="px-6 py-3 text-left font-medium">Pass Accuracy</th>
              <th className="px-6 py-3 text-left font-medium">Status</th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody>
            {loading && [...Array(5)].map((_, i) => <TableRowSkeleton key={i} />)}

            {error && (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-sm text-red-500">
                  Failed to load matches: {error}
                </td>
              </tr>
            )}

            {!loading && !error && data?.data?.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-sm text-muted-foreground">
                  No matches yet. Upload your first match to get started.
                </td>
              </tr>
            )}

            {!loading && !error && data?.data?.map((match) => (
              <tr
                key={match.id}
                onClick={() => handleRowClick(match.id)}
                className="cursor-pointer border-b last:border-0 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="font-medium">{match.team_a.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">vs</span>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="font-medium">{match.team_b.name}</span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-muted-foreground">{match.date_short}</td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-600">
                      {match.team_a.possession}%
                    </span>
                    <div className="flex h-1.5 w-32 overflow-hidden rounded-full">
                      <div className="bg-emerald-500" style={{ width: `${match.team_a.possession}%` }} />
                      <div className="bg-blue-500" style={{ width: `${match.team_b.possession}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-blue-600">
                      {match.team_b.possession}%
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4 text-sm">
                  <span className="font-semibold text-emerald-600">{match.team_a.accuracy}%</span>
                  <span className="mx-1 text-muted-foreground">·</span>
                  <span className="font-semibold text-blue-600">{match.team_b.accuracy}%</span>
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
  );
}