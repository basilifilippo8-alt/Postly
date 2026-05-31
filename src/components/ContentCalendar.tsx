"use client";

import { useState } from "react";
import type { Caption } from "@/lib/types";

function PlatformBadge({ platform }: { platform: string }) {
  const isInstagram = platform === "instagram";
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
        isInstagram
          ? "bg-pink-500/15 text-pink-300"
          : "bg-cyan-500/15 text-cyan-300"
      }`}
    >
      {isInstagram ? "Instagram" : "TikTok"}
    </span>
  );
}

function CaptionCard({ caption }: { caption: Caption }) {
  const [copied, setCopied] = useState(false);

  async function copyToClipboard() {
    await navigator.clipboard.writeText(caption.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const date = new Date(caption.scheduled_date + "T12:00:00");
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-zinc-600 hover:bg-surface-hover">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted">
            Day {caption.day_number}
          </span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-muted">{formattedDate}</span>
        </div>
        <PlatformBadge platform={caption.platform} />
      </div>

      <p className="mb-4 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">
        {caption.content}
      </p>

      <button
        onClick={copyToClipboard}
        className="text-xs text-muted transition-colors hover:text-accent"
      >
        {copied ? "Copied!" : "Copy caption"}
      </button>
    </article>
  );
}

interface ContentCalendarProps {
  captions: Caption[];
  niche: string;
  toneOfVoice: string;
}

export function ContentCalendar({
  captions,
  niche,
  toneOfVoice,
}: ContentCalendarProps) {
  const [filter, setFilter] = useState<"all" | "instagram" | "tiktok">("all");

  const filtered =
    filter === "all"
      ? captions
      : captions.filter((c) => c.platform === filter);

  const sorted = [...filtered].sort((a, b) => a.day_number - b.day_number);

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Content calendar
          </h1>
          <p className="mt-1 text-sm text-muted">
            {niche} · {toneOfVoice}
          </p>
        </div>

        <div className="flex rounded-lg border border-border p-1">
          {(["all", "instagram", "tiktok"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((caption) => (
          <CaptionCard key={caption.id} caption={caption} />
        ))}
      </div>

      {sorted.length === 0 && (
        <p className="py-12 text-center text-muted">
          No captions match this filter.
        </p>
      )}
    </div>
  );
}
