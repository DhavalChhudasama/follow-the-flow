import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Crown, LogOut, Settings, Bell, Shield, Star } from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/profile")({
  head: () => pageHead("Career Profile | Antigravity", "Review your professional profile, experience, skills, and career preferences."),
  component: Profile,
});

function Profile() {
  const { profile, user, signOut } = useAuth();
  const navigate = useNavigate();
  const initials = (profile?.full_name ?? user?.email ?? "?")
    .split(/[ @]/)[0]
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppShell>
      <header className="ag-purple-header rounded-b-[28px] px-6 pb-10 pt-7 text-center">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-bright to-teal-brand text-2xl font-bold text-white shadow-medium">
          {initials}
        </div>
        <h1 className="font-serif text-xl text-white">
          {profile?.full_name || "Add your name"}
        </h1>
        <p className="text-sm text-white/70">{user?.email}</p>
        {profile?.target_role && (
          <span className="mt-3 inline-block rounded-pill bg-white/20 px-3 py-1 text-xs font-semibold text-white">
            {profile.target_role}
          </span>
        )}
      </header>

      <div className="-mt-6 px-5">
        <div className="rounded-3xl bg-gradient-to-br from-yellow-brand to-coral p-5 text-purple-dark shadow-medium">
          <div className="mb-1 flex items-center gap-2">
            <Crown className="h-5 w-5" />
            <span className="text-sm font-bold uppercase tracking-wide">Upgrade to Pro</span>
          </div>
          <p className="text-xs text-purple-dark/80">
            Unlimited AI, all 20+ templates, advanced ATS, cloud sync.
          </p>
          <Button
            className="mt-3 h-9 rounded-pill bg-purple-dark px-5 text-xs font-semibold hover:bg-purple-mid"
            onClick={() => navigate({ to: "/profile" })}
          >
            See plans →
          </Button>
        </div>
      </div>

      <ul className="mt-5 space-y-2 px-5">
        <Row icon={<Settings className="h-4 w-4" />} label="Edit profile" onClick={() => navigate({ to: "/onboarding" })} />
        <Row icon={<Bell className="h-4 w-4" />} label="Notifications" />
        <Row icon={<Shield className="h-4 w-4" />} label="Privacy & data" />
        <Row icon={<Star className="h-4 w-4" />} label="Rate Antigravity" />
      </ul>

      <div className="px-5 py-6">
        <Button
          variant="outline"
          onClick={async () => {
            await signOut();
            navigate({ to: "/auth" });
          }}
          className="h-11 w-full rounded-md border-border text-sm font-semibold text-coral hover:bg-red-50"
        >
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    </AppShell>
  );
}

function Row({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-white p-4 text-left shadow-soft transition active:scale-[0.99]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-pale text-purple-mid">
          {icon}
        </span>
        <span className="flex-1 text-sm font-semibold">{label}</span>
        <span className="text-text-muted">›</span>
      </button>
    </li>
  );
}
