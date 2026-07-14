"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

type ReleaseState =
  | { status: "loading" }
  | { status: "found"; tag: string; publishedAt: string | null }
  | { status: "unavailable" };

/**
 * Fetches the latest GitHub release tag client-side and renders it as a small
 * badge next to the download button. Falls back gracefully when no release
 * exists yet or the GitHub API is unreachable / rate-limited.
 */
export default function LatestVersion() {
  const [state, setState] = useState<ReleaseState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(SITE.latestReleaseApi, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) {
          setState({ status: "unavailable" });
          return;
        }
        const data: unknown = await res.json();
        const tag =
          typeof data === "object" &&
          data !== null &&
          "tag_name" in data &&
          typeof (data as { tag_name: unknown }).tag_name === "string"
            ? (data as { tag_name: string }).tag_name
            : null;
        if (!tag) {
          setState({ status: "unavailable" });
          return;
        }
        const publishedAt =
          typeof (data as { published_at?: unknown }).published_at === "string"
            ? ((data as { published_at: string }).published_at ?? null)
            : null;
        setState({ status: "found", tag, publishedAt });
      } catch {
        if (!controller.signal.aborted) {
          setState({ status: "unavailable" });
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (state.status === "loading") {
    return (
      <span
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted"
        aria-live="polite"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-500" />
        checking latest version…
      </span>
    );
  }

  if (state.status === "found") {
    const date = state.publishedAt
      ? new Date(state.publishedAt).toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : null;
    return (
      <span
        className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300"
        aria-live="polite"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        latest: {state.tag}
        {date ? <span className="text-sky-300/60">· {date}</span> : null}
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted"
      aria-live="polite"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
      no packaged release yet — build from source
    </span>
  );
}
