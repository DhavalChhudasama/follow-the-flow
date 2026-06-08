import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/use-auth";
import {
  PROFILE_COMPLETION_DISMISS_KEY,
  PROFILE_COMPLETION_ONBOARDING_SKIPPED_KEY,
  getCompletionScore,
} from "@/lib/profile-completion";

const SNOOZE_MS = 1000 * 60 * 60 * 24; // 24h

export function ProfileCompletionDialog() {
  const { profile, loading } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const score = getCompletionScore(profile);
  

  useEffect(() => {
    if (loading || !profile) return;
    if (score >= 100) return;
    if (localStorage.getItem(PROFILE_COMPLETION_ONBOARDING_SKIPPED_KEY) === "true") return;
    const dismissedAt = Number(localStorage.getItem(PROFILE_COMPLETION_DISMISS_KEY) ?? 0);
    if (Date.now() - dismissedAt < SNOOZE_MS) return;
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, [loading, profile, score]);

  const dismiss = () => {
    localStorage.setItem(PROFILE_COMPLETION_DISMISS_KEY, String(Date.now()));
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : dismiss())}>
      <DialogContent className="max-w-[320px] gap-3 rounded-3xl p-5">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="font-serif text-base text-purple-dark">
            Finish your profile ✨
          </DialogTitle>
          <DialogDescription className="text-xs">
            You're {score}% done — complete it for sharper resumes.
          </DialogDescription>
        </DialogHeader>

        <Progress value={score} className="h-1.5" />

        <Button
          onClick={() => {
            setOpen(false);
            navigate({ to: "/onboarding" });
          }}
          className="h-10 w-full rounded-pill bg-purple-dark text-xs font-semibold hover:bg-purple-mid"
        >
          Complete my profile →
        </Button>
      </DialogContent>
    </Dialog>
  );
}
