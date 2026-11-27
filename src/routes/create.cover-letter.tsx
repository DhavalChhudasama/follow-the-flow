import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowLeft } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/create/cover-letter")({
  head: () => pageHead("AI Cover Letter Builder | Antigravity", "Draft tailored cover letters with clear messaging for the roles you want."),
  component: CoverLetter,
});

const variants = [
  { tag: "Agree & Commit", color: "bg-blue-bright", desc: "Conventional, enthusiastic, closes strong." },
  { tag: "Push Back", color: "bg-coral", desc: "Addresses gaps head-on, shows critical thinking." },
  { tag: "Soft Landing", color: "bg-green-card", desc: "Warm, relationship-first tone." },
];

function CoverLetter() {
  return (
    <AppShell>
      <header className="ag-blue-header rounded-b-[28px] px-6 pb-7 pt-5">
        <Link to="/create" className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <ArrowLeft className="h-4 w-4 text-white" />
        </Link>
        <h1 className="font-serif text-xl text-white">Cover Letter</h1>
        <p className="mt-1 text-sm text-white/70">Choose a strategy — we'll draft all three.</p>
      </header>

      <div className="space-y-3 px-5 py-5">
        {variants.map((v, i) => (
          <div
            key={v.tag}
            className={`rounded-3xl border-2 bg-white p-4 shadow-soft ${
              i === 0 ? "border-blue-bright" : "border-border"
            }`}
          >
            <span className={`inline-block rounded-pill px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white ${v.color}`}>
              {v.tag}
            </span>
            <p className="mt-2 text-sm font-semibold text-foreground">{v.desc}</p>
            <div className="mt-3 space-y-1.5">
              {[95, 75, 88, 60, 70].map((w, j) => (
                <div key={j} className="h-1.5 rounded bg-purple-pale" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ))}

        <button className="h-12 w-full rounded-md bg-purple-dark text-sm font-semibold text-white">
          Paste job description →
        </button>
      </div>
    </AppShell>
  );
}
