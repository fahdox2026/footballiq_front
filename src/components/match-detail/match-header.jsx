"use client";

import Link from "next/link";
import { ArrowLeft, Download, CheckCircle2, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function MatchHeader({ match }) {
  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        {/* Left: Match info */}
        <div className="flex-1 space-y-3">
          {/* Status badges row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              Analysis Complete
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              Processed in {match.processingTime}
            </span>
          </div>

          {/* Title — ✅ Use string names, not objects */}
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <span>{match.teamAName}</span>
            <span className="mx-2 text-muted-foreground">vs</span>
            <span>{match.teamBName}</span>
          </h1>

          {/* Date */}
          <p className="text-sm text-muted-foreground">{match.dateText}</p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <Link href="/dashboard/matches">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>
    </Card>
  );
}