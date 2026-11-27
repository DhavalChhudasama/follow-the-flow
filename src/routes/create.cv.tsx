import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowLeft } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/create/cv")({
  head: () => pageHead("Academic CV Builder | Antigravity", "Organize research, publications, teaching, grants, and academic experience into a complete CV."),
  component: CV,
});

function CV() {
  return (
    <AppShell>
      <header className="flex items-center gap-3 border-b border-border bg-white px-5 py-4">
        <Link to="/create" className="flex h-9 w-9 items-center justify-center rounded-full bg-surface">
          <ArrowLeft className="h-4 w-4 text-purple-dark" />
        </Link>
        <h1 className="text-sm font-bold">Academic CV</h1>
      </header>
      <div className="px-6 py-10 text-center">
        <h2 className="font-serif text-2xl text-purple-dark">Long-form CV</h2>
        <p className="mt-2 text-sm text-text-secondary">
          Publications, grants, teaching, conference presentations, awards. Adapts tone to academic register.
        </p>
        <button className="mt-6 h-12 w-full rounded-md bg-purple-dark text-sm font-semibold text-white">
          Start CV
        </button>
      </div>
    </AppShell>
  );
}
