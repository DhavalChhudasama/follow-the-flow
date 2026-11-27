import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Header } from "./create";
import { FolderOpen, FileText, Mail, GraduationCap } from "lucide-react";
import { useState } from "react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/vault")({
  head: () => pageHead("Document Vault | Antigravity", "Find and manage your saved resumes, CVs, cover letters, and career documents."),
  component: Vault,
});

const tabs = ["Resumes", "CVs", "Cover Letters", "Other"] as const;

function Vault() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Resumes");
  return (
    <AppShell>
      <Header title="Document Vault" subtitle="All your saved work" />
      <div className="-mt-5 px-5">
        <div className="flex gap-1 overflow-x-auto rounded-2xl bg-white p-1 shadow-soft">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 shrink-0 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                tab === t ? "bg-purple-dark text-white" : "text-text-secondary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-pale">
          <FolderOpen className="h-9 w-9 text-purple-mid" />
        </div>
        <h3 className="font-serif text-xl text-purple-dark">No documents yet</h3>
        <p className="mt-2 max-w-xs text-sm text-text-secondary">
          Create your first {tab.toLowerCase().replace(/s$/, "")} and it will appear here, version-controlled and ready to share.
        </p>
      </div>
    </AppShell>
  );
}

// Avoid unused imports warning
void FileText;
void Mail;
void GraduationCap;
