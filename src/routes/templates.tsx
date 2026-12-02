import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ResumeTemplatePreview, resumeTemplates } from "@/components/resume-template-preview";
import { Header } from "./create";
import { useState } from "react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/templates")({
  head: () => pageHead("Resume Templates | Antigravity", "Browse role-specific resume examples for technology, finance, creative, leadership, research, and media careers."),
  component: Templates,
});

const filters = ["All", "Tech", "Finance", "Creative", "Design", "Leadership", "Research", "Media", "ATS-Safe", "Pro"];

function Templates() {
  const [active, setActive] = useState("All");
  const visible = resumeTemplates.filter((t) => {
    if (active === "All") return true;
    if (active === "Pro") return t.isPro;
    if (active === "ATS-Safe") return true;
    return t.category === active;
  });

  return (
    <AppShell>
      <Header title="Templates" subtitle="8 real-world samples across career fields" />
      <div className="-mt-5 px-5">
        <div className="flex gap-2 overflow-x-auto rounded-pill bg-white p-2 shadow-soft">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`shrink-0 rounded-pill px-4 py-1.5 text-xs font-semibold transition ${
                active === f
                  ? "bg-purple-dark text-white"
                  : "text-text-secondary hover:bg-purple-pale"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 py-5">
        {visible.map((t) => (
          <article key={t.id} className="overflow-hidden rounded-md border border-border bg-card shadow-soft">
            <div className="p-2">
              <ResumeTemplatePreview template={t} />
            </div>
            <div className="flex items-center justify-between border-t border-border px-3 py-2">
              <div>
                <div className="text-xs font-bold">{t.name}</div>
                <div className="text-[10px] text-muted-foreground">{t.role}</div>
              </div>
              {t.isPro && (
                <span className="rounded-md bg-yellow-brand px-2 py-0.5 text-[9px] font-bold text-purple-dark">
                  PRO
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
