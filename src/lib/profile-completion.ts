// Profile completion score logic — matches the spec weights.
export const PROFILE_COMPLETION_DISMISS_KEY = "ag:profileCompletion:dismissedAt";
export const PROFILE_COMPLETION_ONBOARDING_SKIPPED_KEY = "ag:profileCompletion:onboardingSkipped";

export function markProfileCompletionSkipped() {
  localStorage.setItem(PROFILE_COMPLETION_ONBOARDING_SKIPPED_KEY, "true");
  localStorage.setItem(PROFILE_COMPLETION_DISMISS_KEY, String(Date.now()));
}

export type ProfileLike = {
  full_name?: string | null;
  english_proficiency?: string | null;
  target_role?: string | null;
  email?: string | null;
  city?: string | null;
  experience_level?: string | null;
  languages?: string[] | null;
  linkedin_url?: string | null;
  github_url?: string | null;
};

export type CompletionItem = {
  key: string;
  label: string;
  weight: number;
  done: boolean;
};

export function getCompletionItems(p: ProfileLike | null | undefined): CompletionItem[] {
  const v = p ?? {};
  return [
    {
      key: "identity",
      label: "Name + language",
      weight: 15,
      done: Boolean(v.full_name && v.english_proficiency),
    },
    { key: "target", label: "Target role", weight: 20, done: Boolean(v.target_role) },
    {
      key: "contact",
      label: "Email + location",
      weight: 15,
      done: Boolean(v.email && v.city),
    },
    {
      key: "experience",
      label: "Experience level",
      weight: 10,
      done: Boolean(v.experience_level),
    },
    {
      key: "skills",
      label: "Skills (3+ selected)",
      weight: 20,
      done: (v.languages?.length ?? 0) >= 3,
    },
    { key: "education", label: "Education", weight: 10, done: false },
    { key: "linkedin", label: "LinkedIn", weight: 5, done: Boolean(v.linkedin_url) },
    { key: "github", label: "GitHub", weight: 5, done: Boolean(v.github_url) },
  ];
}

export function getCompletionScore(p: ProfileLike | null | undefined): number {
  return getCompletionItems(p).reduce((s, i) => s + (i.done ? i.weight : 0), 0);
}
