import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowLeft } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tools/skill-gap")({
  head: () => pageHead("Skill Gap Analysis | Antigravity", "Identify the skills to strengthen for your target role and career direction."),
  component: SkillGap,
});

function SkillGap() {
  return (
    <AppShell>
      <header className="ag-purple-header rounded-b-[28px] px-6 pb-7 pt-5">
        <Link to="/create" className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <ArrowLeft className="h-4 w-4 text-white" />
        </Link>
        <h1 className="font-serif text-xl text-white">Skill Gap Analyser</h1>
        <p className="mt-1 text-sm text-white/70">See exactly what's missing — before you apply.</p>
      </header>
      <div className="px-5 py-5 space-y-4">
        <textarea
          placeholder="Paste the job description here…"
          className="min-h-[160px] w-full rounded-2xl border border-border bg-white p-4 text-sm shadow-soft outline-none focus:border-purple-mid"
        />
        <button className="h-12 w-full rounded-md bg-purple-dark text-sm font-semibold text-white">
          Analyse my fit
        </button>
        <div className="rounded-3xl bg-white p-5 shadow-soft">
          <h3 className="text-sm font-bold">What you'll get</h3>
          <ul className="mt-2 space-y-1.5 text-xs text-text-secondary">
            <li>• Radar chart: your skills vs JD</li>
            <li>• Gap score per category</li>
            <li>• Recommended Coursera / Udemy courses</li>
            <li>• Cover-letter tip per missing skill</li>
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
