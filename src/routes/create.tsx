import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { FileText, Mail, GraduationCap, Target, BarChart3, ChevronRight } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/create")({
  head: () => pageHead("Create Career Documents | Antigravity", "Choose a resume, academic CV, cover letter, or career analysis tool to get started."),
  component: Create,
});

const items = [
  { to: "/create/resume", label: "Resume", sub: "ATS-optimised, 60 seconds", icon: FileText, color: "bg-yellow-light", iconColor: "text-yellow-brand" },
  { to: "/create/cv", label: "Academic CV", sub: "Publications, grants, teaching", icon: GraduationCap, color: "bg-purple-pale", iconColor: "text-purple-mid" },
  { to: "/create/cover-letter", label: "Cover Letter", sub: "3 strategic variants", icon: Mail, color: "bg-green-pale", iconColor: "text-green-card" },
  { to: "/tools/skill-gap", label: "Skill Gap Analyser", sub: "Radar chart vs JD", icon: BarChart3, color: "bg-blue-pale", iconColor: "text-blue-bright" },
  { to: "/tools/job-match", label: "Job Match Scorer", sub: "Run ATS simulation", icon: Target, color: "bg-[#E0F7F5]", iconColor: "text-teal-brand" },
];

function Create() {
  return (
    <AppShell>
      <Header title="Create" subtitle="Pick what you want to build" />
      <div className="px-5 py-5 space-y-3">
        {items.map(({ to, label, sub, icon: Icon, color, iconColor }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-soft transition active:scale-[0.99]"
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
              <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={2.2} />
            </span>
            <div className="flex-1">
              <div className="text-sm font-bold text-foreground">{label}</div>
              <div className="text-xs text-text-muted">{sub}</div>
            </div>
            <ChevronRight className="h-5 w-5 text-text-muted" />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="ag-purple-header rounded-b-[28px] px-6 pb-7 pt-6">
      <h1 className="font-serif text-2xl text-white">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-white/70">{subtitle}</p>}
    </header>
  );
}
