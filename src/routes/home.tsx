import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { AppShell } from "@/components/app-shell";
import { ProfileCompletionDialog } from "@/components/profile-completion-dialog";
import {
  FileText,
  Mail,
  Target,
  BarChart3,
  Sparkles,
  ChevronRight,
  Menu,
} from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/home")({
  head: () => pageHead("Career Workspace | Antigravity", "Your workspace for resume building, cover letters, job matching, and career planning."),
  component: Home,
});

function Home() {
  const { session, profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!session) navigate({ to: "/auth" });
    else if (!profile?.onboarded) navigate({ to: "/onboarding" });
  }, [loading, session, profile, navigate]);

  const firstName = (profile?.full_name ?? "there").split(" ")[0];
  const initials = (profile?.full_name ?? "?")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <AppShell>
      <ProfileCompletionDialog />
      {/* Purple header */}
      <header className="ag-purple-header rounded-b-[28px] px-6 pb-7 pt-5">
        <div className="mb-5 flex items-center justify-between">
          <Menu className="h-5 w-5 text-white/80" />
          <Link
            to="/profile"
            className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-bright to-teal-brand text-sm font-bold text-white"
          >
            {profile?.photo_url ? (
              <img
                src={profile.photo_url}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </Link>

        </div>
        <h1 className="font-serif text-2xl leading-tight text-white">
          Hey {firstName},
          <br />
          welcome back ✨
        </h1>
        <p className="mt-1 text-sm text-white/65">
          Ready to lift your career today?
        </p>
      </header>

      <div className="px-5 pt-5">
        {/* Action cards */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <ActionCard
            to="/create/resume"
            color="bg-yellow-brand"
            icon={<FileText className="h-5 w-5" />}
            title="Build Resume"
            sub="AI-powered, ATS-ready in 60s"
            darkText
          />
          <ActionCard
            to="/create/cover-letter"
            color="bg-green-card"
            icon={<Mail className="h-5 w-5" />}
            title="Cover Letter"
            sub="3 strategic variants"
          />
        </div>

        {/* Choose template / skill gap */}
        <Link
          to="/templates"
          className="mb-4 flex items-center justify-between gap-3 rounded-3xl bg-blue-pale p-5"
        >
          <div className="flex-1">
            <h4 className="text-base font-bold text-purple-dark">
              Pick a template
            </h4>
            <p className="mt-1 text-xs text-text-secondary">
              20+ recruiter-validated, ATS-safe designs
            </p>
            <button className="mt-3 rounded-pill bg-purple-dark px-4 py-1.5 text-xs font-semibold text-white">
              Browse
            </button>
          </div>
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-mid text-2xl">
            🎨
          </div>
        </Link>

        <div className="mb-4 grid grid-cols-2 gap-3">
          <ActionCard
            to="/tools/skill-gap"
            color="bg-purple-pale"
            icon={<BarChart3 className="h-5 w-5 text-purple-mid" />}
            title="Skill Gap"
            sub="Radar your strengths"
            tone="light"
          />
          <ActionCard
            to="/tools/job-match"
            color="bg-[#E0F7F5]"
            icon={<Target className="h-5 w-5 text-teal-brand" />}
            title="Job Match"
            sub="ATS simulator"
            tone="light"
          />
        </div>

        {/* Popular thumbnails */}
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground">Popular templates</h3>
          <Link to="/templates" className="text-xs font-semibold text-purple-mid">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["Modern", "Classic", "Bold", "Minimal"].map((name, i) => (
            <ResumeThumb key={name} name={name} role={["PM", "Designer", "Engineer", "Analyst"][i]} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function ActionCard({
  to,
  color,
  icon,
  title,
  sub,
  darkText,
  tone = "filled",
}: {
  to: string;
  color: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
  darkText?: boolean;
  tone?: "filled" | "light";
}) {
  const isLight = tone === "light";
  const textColor = isLight
    ? "text-purple-dark"
    : darkText
      ? "text-black/85"
      : "text-white";
  const subColor = isLight
    ? "text-text-secondary"
    : darkText
      ? "text-black/55"
      : "text-white/75";
  return (
    <Link
      to={to}
      className={`relative flex min-h-[130px] flex-col justify-between overflow-hidden rounded-3xl p-4 ${color} ${textColor} transition active:scale-[0.98]`}
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
          isLight ? "bg-white" : "bg-white/30"
        }`}
      >
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold leading-tight">{title}</h4>
        <p className={`mt-1 text-[11px] leading-snug ${subColor}`}>{sub}</p>
      </div>
      <ChevronRight className="absolute right-3 top-3 h-4 w-4 opacity-50" />
    </Link>
  );
}

function ResumeThumb({ name, role }: { name: string; role: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-3 shadow-soft">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-pale text-[8px] font-bold text-purple-mid">
          {name[0]}
        </div>
        <div>
          <div className="text-[10px] font-bold leading-tight">{name}</div>
          <div className="text-[8px] text-text-muted">{role}</div>
        </div>
      </div>
      <div className="space-y-1">
        {[80, 60, 90, 50, 75].map((w, i) => (
          <div
            key={i}
            className="h-[3px] rounded bg-purple-pale"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1 text-[8px] font-semibold text-purple-mid">
        <Sparkles className="h-2.5 w-2.5" /> ATS-ready
      </div>
    </div>
  );
}
