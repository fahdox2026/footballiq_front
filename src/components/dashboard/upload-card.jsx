"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { Card } from "@/components/ui/card";

export function UploadCard() {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      console.log("File:", files[0]);
      // TODO: upload to API
    }
  };

  return (
    <Card className="p-6">
      <div>
        <h3 className="text-base font-semibold">Upload New Match Video</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          We&apos;ll process your video and have insights ready in under 10 minutes
        </p>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
          dragActive
            ? "border-primary bg-primary/5"
            : "border-border bg-secondary/30 hover:border-primary/50"
        }`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/30">
          <UploadCloud className="h-6 w-6 text-emerald-600 dark:text-emerald-400" strokeWidth={2} />
        </div>
        <p className="mt-4 text-sm font-medium">
          Drag and drop your match video here
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          or{" "}
          <label className="cursor-pointer font-medium text-primary hover:underline">
            click to browse files
            <input type="file" className="hidden" accept="video/mp4,video/mov" />
          </label>
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Supports MP4, MOV — Maximum 2GB
        </p>
      </div>
    </Card>
  );
}