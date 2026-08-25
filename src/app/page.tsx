import { UrlForm } from "@/components/scan/UrlForm";

const CATEGORIES = ["headers", "tls", "dns", "whois", "hosting", "performance"];

export default function Home() {
  return (
    <div className="terminal-grid-bg relative flex flex-1 items-center justify-center overflow-hidden bg-zinc-950 px-4 py-20 sm:px-8 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(34,197,94,0.14),transparent)]"
      />

      <main className="relative flex w-full max-w-xl flex-col items-center gap-8 text-center">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-400/80">
            security-scanner v1
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Scan any URL for security issues
          </h1>
          <p className="mx-auto max-w-md text-sm text-zinc-400">
            Headers, TLS, DNS, WHOIS, hosting, and performance — audited in seconds. No
            signup required.
          </p>
        </div>

        <UrlForm />

        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-zinc-500">
          {CATEGORIES.map((category) => (
            <span
              key={category}
              className="rounded border border-zinc-800 bg-zinc-900/60 px-2 py-1"
            >
              [{category}]
            </span>
          ))}
        </div>
      </main>
    </div>
  );
}
