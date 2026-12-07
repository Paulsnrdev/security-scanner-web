"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { addToHistory } from "@/lib/scan-history";
import type { ScanSummary } from "@/types/scan";

type Status = "idle" | "loading" | "error";

export function UrlForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    let response: Response;
    try {
      response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
    } catch {
      setError("Could not reach the scanner. Check your connection and try again.");
      setStatus("error");
      return;
    }

    // Platform timeouts and crashes return HTML or plain text, not JSON.
    const body = await response.json().catch(() => null);

    if (!response.ok || !body) {
      setError(body?.error ?? "The scanner ran into an unexpected error. Please try again later.");
      setStatus("error");
      return;
    }

    addToHistory(body as ScanSummary);
    router.push(`/scan/${body.id}`);
  }

  return (
    <div className="w-full max-w-xl">
      <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/80 shadow-2xl shadow-green-500/5 backdrop-blur">
        <div className="flex items-center gap-1.5 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <span className="ml-2 font-mono text-xs text-zinc-500">scanner@web:~</span>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-5">
          <div className="flex items-center gap-2 font-mono text-sm">
            <span className="shrink-0 text-green-400">$ scan</span>
            <label htmlFor="url" className="sr-only">
              Website URL
            </label>
            <input
              id="url"
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              disabled={status === "loading"}
              required
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-zinc-100 outline-none placeholder:text-zinc-600 disabled:opacity-50"
            />
            {status !== "loading" && (
              <span className="cursor-blink text-green-400" aria-hidden="true">
                ▊
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-4 w-full rounded-md bg-green-500 px-4 py-2.5 font-mono text-sm font-semibold text-zinc-950 transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? "Scanning…" : "Run scan →"}
          </button>
        </form>
      </div>

      {status === "error" && error && (
        <p role="alert" className="mt-3 font-mono text-sm text-red-400">
          ✗ {error}
        </p>
      )}
    </div>
  );
}
