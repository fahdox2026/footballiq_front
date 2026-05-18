"use client";

import { Video, Activity, Target, Upload, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetch } from "@/hooks/use-fetch";
import { getDashboardStats } from "@/lib/api";

function MiniChart({ color = "emerald" }) {
  const path = color === "emerald"
    ? "M0 25 L20 18 L40 22 L60 12 L80 8 L100 5"
    : "M0 12 L20 20 L40 14 L60 22 L80 28 L100 26";

  const stroke = color === "emerald" ? "#10b981" : "#3b82f6";
  const fill = color === "emerald" ? "rgba(16, 185, 129, 0.1)" : "rgba(59, 130, 246, 0.1)";

  return (
    <svg className="h-10 w-24" viewBox="0 0 100 30" fill="none">
      <path d={`${path} L100 30 L0 30 Z`} fill={fill} />
      <path d={path} stroke={stroke} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function StatCard({ icon: Icon, iconBg, iconColor, value, label, trend, trendType, chart, storage, suffix }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={2} />
        </div>
        {trend && (
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${
            trendType === "up"
              ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30"
              : "text-red-600 bg-red-50 dark:bg-red-950/30"
          }`}>
            {trendType === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {trend}
          </span>
        )}
      </div>

      <div className="mt-4">
        <p className="text-3xl font-bold tracking-tight">
          {value}{suffix}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{label}</p>
      </div>

      {chart && (
        <div className="mt-2 flex justify-end">
          <MiniChart color={chart} />
        </div>
      )}

      {storage && (
        <div className="mt-3">
          <p className="mb-1.5 text-xs text-muted-foreground">
            {storage.used} GB of {storage.total} GB
          </p>
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-amber-500"
              style={{ width: `${(storage.used / storage.total) * 100}%` }}
            />
          </div>
        </div>
      )}
    </Card>
  );
}

function StatCardSkeleton() {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <Skeleton className="h-11 w-11 rounded-xl" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-3 w-32" />
      </div>
    </Card>
  );
}

export function KpiCards() {
  const { data, loading, error } = useFetch(getDashboardStats);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-5 text-center text-sm text-red-500">
        Failed to load stats: {error}
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon={Video}
        iconBg="bg-purple-100 dark:bg-purple-950/30"
        iconColor="text-purple-600 dark:text-purple-400"
        value={data.matches_analyzed.value}
        label="Matches analyzed"
        trend={data.matches_analyzed.trend}
        trendType={data.matches_analyzed.trend_type}
      />

      <StatCard
        icon={Activity}
        iconBg="bg-emerald-100 dark:bg-emerald-950/30"
        iconColor="text-emerald-600 dark:text-emerald-400"
        value={data.avg_possession.value}
        suffix="%"
        label="Average ball possession"
        trend={data.avg_possession.trend}
        trendType={data.avg_possession.trend_type}
        chart="emerald"
      />

      <StatCard
        icon={Target}
        iconBg="bg-blue-100 dark:bg-blue-950/30"
        iconColor="text-blue-600 dark:text-blue-400"
        value={data.avg_accuracy.value}
        suffix="%"
        label="Average pass accuracy"
        trend={data.avg_accuracy.trend}
        trendType={data.avg_accuracy.trend_type}
        chart="blue"
      />

      <StatCard
        icon={Upload}
        iconBg="bg-amber-100 dark:bg-amber-950/30"
        iconColor="text-amber-600 dark:text-amber-400"
        value={data.videos.value}
        label="Total videos processed"
        storage={{
          used: data.videos.storage_used,
          total: data.videos.storage_total,
        }}
      />
    </div>
  );
}