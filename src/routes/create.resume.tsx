import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowLeft, Sparkles } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/create/resume")({
  head: () => pageHead("Resume Builder | Antigravity", "Build a structured, ATS-ready resume with your experience, education, and skills."),
  component: ResumeBuilder,
});

const sections = [
  { icon: "👤", color: "bg-blue-pale", title: "Personal Info", sub: "Name, contact, links", done: true },
  { icon: "🎯", color: "bg-purple-pale", title: "Objective", sub: "60-word summary", done: true },
  { icon: "💼", color: "bg-green-pale", title: "Experience", sub: "XYZ-formatted bullets", done: false },
  { icon: "🎓", color: "bg-yellow-light", title: "Education", sub: "Degrees, GPA, dates", done: false },
  { icon: "⚙️", color: "bg-[#E0F7F5]", title: "Skills", sub: "Match to JD keywords", done: false },
  { icon: "🌐", color: "bg-blue-pale", title: "Languages", sub: "Optional", done: false },
  { icon: "📜", color: "bg-purple-pale", title: "Certifications", sub: "Optional", done: false },
];

function ResumeBuilder() {
  const complete = sections.filter((s) => s.done).length;
  return (
    <AppShell>
      <header className="flex items-center justify-between border-b border-border bg-white px-5 py-4">
        <Link to="/create" className="flex h-9 w-9 items-center justify-center rounded-full bg-surface">
          <ArrowLeft className="h-4 w-4 text-purple-dark" />
        </Link>
        <h1 className="text-sm font-bold">New Resume</h1>
        <button className="text-lg text-text-muted">⋯</button>
      </header>

      <div className="px-5 pt-5">
        <div className="rounded-3xl bg-gradient-to-br from-purple-dark to-purple-mid p-5 text-white shadow-medium">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/70">
            <Sparkles className="h-3.5 w-3.5" /> AI ready
          </div>
          <h2 className="mt-1 font-serif text-xl">
            {complete}/{sections.length} sections complete
          </h2>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-yellow-brand transition-all"
              style={{ width: `${(complete / sections.length) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/65">
            Tap any section to fill it in. AI autofill is one tap away.
          </p>
        </div>
      </div>

      <ul className="space-y-2 px-4 py-5">
        {sections.map((s) => (
          <li key={s.title}>
            <button className="flex w-full items-center gap-3 rounded-2xl border border-border bg-white p-4 text-left shadow-soft transition active:scale-[0.99]">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${s.color}`}>
                {s.icon}
              </span>
              <div className="flex-1">
                <div className="text-sm font-bold">{s.title}</div>
                <div className="text-[11px] text-text-muted">{s.sub}</div>
              </div>
              {s.done ? (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-card text-xs text-white">
                  ✓
                </span>
              ) : (
                <span className="text-xl text-text-muted">›</span>
              )}
            </button>
          </li>
        ))}
        <li className="px-1 pt-2">
          <button className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-purple-dark text-sm font-semibold text-white">
            + Add custom section
          </button>
        </li>
      </ul>
    </AppShell>
  );
}
