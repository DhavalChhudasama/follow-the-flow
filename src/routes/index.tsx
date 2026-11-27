import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/")({
  head: () => pageHead("Antigravity Career Workspace", "AI-assisted resumes, CVs, cover letters, and job search tools in one career workspace."),
  component: Index,
});

function Index() {
  const { loading, session, profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!session) {
      navigate({ to: "/auth" });
    } else if (!profile?.onboarded) {
      navigate({ to: "/onboarding" });
    } else {
      navigate({ to: "/home" });
    }
  }, [loading, session, profile, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center ag-splash-bg">
      <div className="ag-orb" />
    </div>
  );
}
