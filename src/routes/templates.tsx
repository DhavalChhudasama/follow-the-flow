import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Header } from "./create";
import { useState } from "react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/templates")({
  head: () => pageHead("Resume Templates | Antigravity", "Browse role-specific resume examples for technology, finance, creative, leadership, research, and media careers."),
  component: Templates,
});

const templates = [
  { name: "Modern", category: "Tech", isPro: false, accent: "#4F8EF7" },
  { name: "Classic", category: "Finance", isPro: false, accent: "#2D1B69" },
  { name: "Bold", category: "Creative", isPro: true, accent: "#F06A6A" },
  { name: "Minimal", category: "Design", isPro: false, accent: "#22C4B0" },
  { name: "Executive", category: "Leadership", isPro: true, accent: "#1A3A7A" },
  { name: "Academic", category: "Research", isPro: true, accent: "#7B5EA7" },
  { name: "Startup", category: "Tech", isPro: false, accent: "#F5C842" },
  { name: "Editorial", category: "Media", isPro: true, accent: "#3DB87A" },
];

const filters = ["All", "Tech", "Finance", "Creative", "Design", "ATS-Safe", "Pro"];

function Templates() {
  const [active, setActive] = useState("All");
  const visible = templates.filter((t) => {
    if (active === "All") return true;
    if (active === "Pro") return t.isPro;
    if (active === "ATS-Safe") return true;
    return t.category === active;
  });

  return (
    <AppShell>
      <Header title="Templates" subtitle="20+ recruiter-validated designs" />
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
          <div key={t.name} className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
            <div
              className="aspect-[3/4] p-3"
              style={{ background: `linear-gradient(180deg, ${t.accent}15, ${t.accent}05)` }}
            >
              <div className="h-full rounded-md bg-white p-2 shadow-soft">
                <div className="font-serif text-[10px] text-purple-dark text-center">
                  Jane Doe
                </div>
                <div className="text-center text-[7px]" style={{ color: t.accent }}>
                  {t.category} Specialist
                </div>
                <div className="mt-2 h-px bg-border" />
                <div className="mt-1 space-y-0.5">
                  {[90, 70, 85, 60, 75, 65, 80].map((w, i) => (
                    <div key={i} className="h-[2px] rounded bg-purple-pale" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <div>
                <div className="text-xs font-bold">{t.name}</div>
                <div className="text-[10px] text-text-muted">{t.category}</div>
              </div>
              {t.isPro && (
                <span className="rounded-pill bg-yellow-brand px-2 py-0.5 text-[9px] font-bold text-purple-dark">
                  PRO
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
