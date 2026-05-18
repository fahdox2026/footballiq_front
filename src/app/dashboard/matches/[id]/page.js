"use client";

import { use } from "react";
import { Breadcrumb } from "@/components/match-detail/breadcrumb";
import { MatchHeader } from "@/components/match-detail/match-header";
import { TeamComparison } from "@/components/match-detail/team-comparison";
import { PossessionByPeriod } from "@/components/match-detail/possession-by-period";
import { PassStatisticsTable } from "@/components/match-detail/pass-statistics-table";
import { PassHeatmapPlaceholder } from "@/components/match-detail/pass-heatmap-placeholder";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { useFetch } from "@/hooks/use-fetch";
import { getMatchDetail } from "@/lib/api";

export default function MatchDetailPage({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useFetch(() => getMatchDetail(id), [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-12 text-center">
        <p className="text-red-500">Failed to load match: {error}</p>
      </Card>
    );
  }

  if (!data?.data) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">Match not found</p>
      </Card>
    );
  }

  const match = data.data;

  // Transform API data to format the components expect
  const matchData = {
    teamAName: match.team_a.name,
    teamBName: match.team_b.name,
    matchName: match.match_name,
    dateText: match.date_text,
    dateShort: match.date_short,
    processingTime: match.processing_time ? `${Math.floor(match.processing_time / 60)}m ${match.processing_time % 60}s` : "—",
    teamA: {
      name: match.team_a.name,
      possession: match.team_a.possession,
      totalPasses: match.team_a.total_passes,
      correctPasses: match.team_a.correct_passes,
      accuracy: match.team_a.pass_accuracy,
    },
    teamB: {
      name: match.team_b.name,
      possession: match.team_b.possession,
      totalPasses: match.team_b.total_passes,
      correctPasses: match.team_b.correct_passes,
      accuracy: match.team_b.pass_accuracy,
    },
    periods: match.periods,
    stats: {
      teamATotal: match.team_a.total_passes,
      teamBTotal: match.team_b.total_passes,
      teamACorrect: match.team_a.correct_passes,
      teamBCorrect: match.team_b.correct_passes,
      teamAIncorrect: match.team_a.incorrect_passes,
      teamBIncorrect: match.team_b.incorrect_passes,
      teamAAccuracy: match.team_a.pass_accuracy,
      teamBAccuracy: match.team_b.pass_accuracy,
      teamAPossession: match.team_a.possession,
      teamBPossession: match.team_b.possession,
    },
  };

  return (
    <div className="space-y-6">
      <Breadcrumb matchName={match.match_name} />
      <MatchHeader match={matchData} />
      <TeamComparison match={matchData} />
      <PossessionByPeriod periods={match.periods} teamAName={match.team_a.name} teamBName={match.team_b.name} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PassStatisticsTable stats={matchData.stats} teamAName={match.team_a.name} teamBName={match.team_b.name} />
        </div>
        <div>
          <PassHeatmapPlaceholder />
        </div>
      </div>
    </div>
  );
}