import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowLeft } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tools/job-match")({
  head: () => pageHead("Job Match Score | Antigravity", "Compare your skills and resume against a job description to see where you stand."),
  component: JobMatch,
});

function JobMatch() {
  const score = 78;
  return (
    <AppShell>
      <header className="ag-purple-header rounded-b-[28px] px-6 pb-7 pt-5">
        <Link to="/create" className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <ArrowLeft className="h-4 w-4 text-white" />
        </Link>
        <h1 className="font-serif text-xl text-white">Job Match</h1>
        <p className="mt-1 text-sm text-white/70">ATS simulation — sample preview</p>
      </header>

      <div className="px-5 py-5 space-y-4">
        <div className="rounded-3xl bg-white p-6 text-center shadow-soft">
          <Gauge value={score} />
          <p className="mt-2 text-xs text-text-muted">ATS match score</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-soft">
          <h3 className="text-sm font-bold">Keyword matches</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["React", "TypeScript", "Figma", "User Research"].map((k) => (
              <span key={k} className="rounded-pill bg-green-pale px-3 py-1 text-[11px] font-semibold text-[#1E7A52]">
                {k}
              </span>
            ))}
            {["GraphQL", "A11y", "Design Systems"].map((k) => (
              <span key={k} className="rounded-pill bg-[#FFF0F0] px-3 py-1 text-[11px] font-semibold text-[#B84040]">
                {k}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Gauge({ value }: { value: number }) {
  const r = 56;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative inline-block">
      <svg width={140} height={140} viewBox="0 0 140 140">
        <circle cx={70} cy={70} r={r} stroke="var(--purple-pale)" strokeWidth={10} fill="none" />
        <circle
          cx={70}
          cy={70}
          r={r}
          stroke="var(--purple-mid)"
          strokeWidth={10}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 70 70)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-4xl text-purple-dark">{value}</span>
        <span className="text-[10px] text-text-muted">/ 100</span>
      </div>
    </div>
  );
}
