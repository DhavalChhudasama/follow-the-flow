import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, Circle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getCompletionItems, getCompletionScore } from "@/lib/profile-completion";

const DISMISS_KEY = "ag:profileCompletion:dismissedAt";
const SNOOZE_MS = 1000 * 60 * 60 * 24; // 24h

export function ProfileCompletionDialog() {
  const { profile, loading } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const score = getCompletionScore(profile);
  const items = getCompletionItems(profile);

  useEffect(() => {
    if (loading || !profile) return;
    if (score >= 100) return;
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) ?? 0);
    if (Date.now() - dismissedAt < SNOOZE_MS) return;
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, [loading, profile, score]);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : dismiss())}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-purple-dark">
            Finish your profile ✨
          </DialogTitle>
          <DialogDescription>
            A complete profile unlocks sharper resumes, better ATS scores, and tailored AI suggestions.
          </DialogDescription>
        </DialogHeader>

        <div className="my-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-xs font-bold text-purple-dark">Profile completeness</span>
            <span className="text-sm font-bold text-purple-mid">{score}%</span>
          </div>
          <Progress value={score} className="h-2" />
        </div>

        <ul className="max-h-48 space-y-1.5 overflow-y-auto">
          {items.map((it) => (
            <li
              key={it.key}
              className="flex items-center gap-2.5 rounded-lg bg-purple-pale/40 px-3 py-2"
            >
              {it.done ? (
                <Check className="h-4 w-4 text-teal-brand" />
              ) : (
                <Circle className="h-4 w-4 text-text-muted" />
              )}
              <span className={`flex-1 text-xs ${it.done ? "text-text-secondary line-through" : "font-semibold text-foreground"}`}>
                {it.label}
              </span>
              <span className="text-[10px] font-bold text-text-muted">+{it.weight}%</span>
            </li>
          ))}
        </ul>

        <DialogFooter className="mt-2 flex-col gap-2 sm:flex-col">
          <Button
            onClick={() => {
              setOpen(false);
              navigate({ to: "/onboarding" });
            }}
            className="h-11 w-full rounded-pill bg-purple-dark text-sm font-semibold hover:bg-purple-mid"
          >
            Complete my profile →
          </Button>
          <Button
            variant="ghost"
            onClick={dismiss}
            className="h-9 w-full text-xs font-semibold text-text-secondary"
          >
            Remind me later
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
