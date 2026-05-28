import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/onboarding")({
  component: Onboarding,
});

const industries = [
  "Software & Tech",
  "Finance",
  "Marketing",
  "Design",
  "Healthcare",
  "Education",
  "Consulting",
  "Other",
];

function Onboarding() {
  const { session, profile, loading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [years, setYears] = useState("0");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !session) navigate({ to: "/auth" });
    if (!loading && profile?.onboarded) navigate({ to: "/home" });
    if (profile?.full_name) setName(profile.full_name);
  }, [loading, session, profile, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) return;
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: name,
        target_role: role,
        target_industry: industry,
        experience_years: Number(years) || 0,
        onboarded: true,
      })
      .eq("id", session.user.id);
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    await refreshProfile();
    toast.success("Profile saved");
    navigate({ to: "/home" });
  };

  return (
    <div className="ag-splash-bg flex min-h-screen flex-col items-center px-6 py-10">
      <div className="ag-orb mb-6" style={{ width: 100, height: 100 }} />
      <h1 className="text-center font-serif text-2xl text-purple-dark">
        Let's lift off
      </h1>
      <p className="mb-6 mt-2 text-center text-sm text-purple-light max-w-xs">
        Tell us who you are so we can tailor every resume, CV, and cover letter to you.
      </p>

      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-3xl bg-white/85 p-6 shadow-medium backdrop-blur"
      >
        <Field label="Your name">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            required
            className="rounded-md bg-white"
          />
        </Field>
        <Field label="Target role">
          <Input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Product Designer"
            required
            className="rounded-md bg-white"
          />
        </Field>
        <Field label="Target industry">
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
            className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm"
          >
            <option value="">Choose…</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Years of experience">
          <Input
            type="number"
            min={0}
            max={50}
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="rounded-md bg-white"
          />
        </Field>

        <Button
          type="submit"
          disabled={busy}
          className="h-12 w-full rounded-md bg-purple-dark text-base font-semibold hover:bg-purple-mid"
        >
          Build my resume →
        </Button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
        {label}
      </Label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
