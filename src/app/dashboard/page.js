"use client";

import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { PossessionChart } from "@/components/dashboard/possession-chart";
import { PassAccuracyChart } from "@/components/dashboard/pass-accuracy-chart";
import { RecentMatches } from "@/components/dashboard/recent-matches";
import { UploadCard } from "@/components/dashboard/upload-card";

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "Coach";

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Good morning, {firstName} 👋
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here is your performance overview
          </p>
        </div>
        <Button size="lg" className="gap-2">
          <Upload className="h-4 w-4" />
          Upload New Match
        </Button>
      </div>

      {/* KPI cards */}
      <KpiCards />

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PossessionChart />
        </div>
        <div className="lg:col-span-2">
          <PassAccuracyChart />
        </div>
      </div>

      {/* Recent matches */}
      <RecentMatches />

      {/* Upload card */}
      <UploadCard />
    </div>
  );
}