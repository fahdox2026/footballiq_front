import { Map } from "lucide-react";
import { Card } from "@/components/ui/card";

export function PassHeatmapPlaceholder() {
  return (
    <Card className="border-dashed border-2 p-6">
      {/* Icon */}
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
        <Map className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* Title with badge */}
      <div className="mt-5 flex items-center gap-2">
        <h3 className="text-base font-semibold">Pass Heatmap</h3>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          Coming soon
        </span>
      </div>

      {/* Description */}
      <p className="mt-2 text-sm text-muted-foreground">
        Visual pass map overlay on a pitch will be available in the next update.
        Track player positioning and pass direction in real time.
      </p>

      {/* Pitch illustration */}
      <div className="mt-6 flex justify-center">
        <svg
          viewBox="0 0 240 140"
          className="h-32 w-full max-w-sm opacity-30"
          fill="none"
        >
          {/* Pitch outline */}
          <rect
            x="2"
            y="2"
            width="236"
            height="136"
            rx="2"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Center line */}
          <line
            x1="120"
            y1="2"
            x2="120"
            y2="138"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Center circle */}
          <circle
            cx="120"
            cy="70"
            r="18"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Center dot */}
          <circle cx="120" cy="70" r="1.5" fill="currentColor" />
          {/* Left penalty area */}
          <rect
            x="2"
            y="40"
            width="32"
            height="60"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Right penalty area */}
          <rect
            x="206"
            y="40"
            width="32"
            height="60"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Left small box */}
          <rect
            x="2"
            y="55"
            width="14"
            height="30"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Right small box */}
          <rect
            x="224"
            y="55"
            width="14"
            height="30"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </Card>
  );
}