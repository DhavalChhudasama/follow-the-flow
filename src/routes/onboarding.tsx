import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";

import { useAuth } from "@/hooks/use-auth";
import { markProfileCompletionSkipped } from "@/lib/profile-completion";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  Linkedin,
  Github,
  Globe,
  Smartphone,
  Camera,
  Loader2,
  FileText,
  Mail,
  Target,
  Gauge,
} from "lucide-react";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/onboarding")({
  head: () => pageHead("Set Up Your Career Profile | Antigravity", "Add your experience, goals, and skills to personalize your career documents."),
  component: Onboarding,
});

const ENGLISH_LEVELS = [
  { v: "A2", l: "A2 — Basic" },
  { v: "B1", l: "B1 — Intermediate" },
  { v: "B2", l: "B2 — Upper-intermediate (Professional)" },
  { v: "C1", l: "C1 — Advanced" },
  { v: "C2", l: "C2 / Native" },
];

const INDUSTRIES = [
  "Technology / AI / Software",
  "Data / Analytics",
  "Finance / Banking",
  "Healthcare / Pharma",
  "Design / Creative",
  "Marketing / Growth",
  "Education / Academia",
  "Consulting",
  "Other",
];

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "UAE / Middle East",
  "Europe",
  "Remote / Worldwide",
];

const WORK_CHIPS = [
  { v: "Remote", l: "🏠 Remote" },
  { v: "Hybrid", l: "🏢 Hybrid" },
  { v: "On-site", l: "📍 On-site" },
];

const EXPERIENCE_LEVELS = [
  { v: "fresher", l: "Student / Fresher", s: "0–1 yr · projects lead the resume", years: 0 },
  { v: "early", l: "Early career", s: "1–3 yrs · hybrid project + work format", years: 2 },
  { v: "mid", l: "Mid-level", s: "3–6 yrs · achievement-led bullets", years: 4 },
  { v: "senior", l: "Senior / Lead", s: "6+ yrs · impact & leadership focused", years: 8 },
];

const AVAILABILITY = ["Immediately", "2 weeks", "1 month", "Negotiable"];

const LANGS = [
  "Python", "JavaScript", "Java", "Dart/Flutter", "TypeScript",
  "React.js", "Node.js", "SQL", "HTML/CSS",
];
const AI_TOOLS = [
  "Claude API", "OpenAI", "LangChain", "Apify", "OpenRouter",
  "Supabase", "Firebase", "BeautifulSoup", "Selenium", "Pandas", "TensorFlow",
];
const SOFT_SKILLS = [
  "Self-directed work ethic",
  "Attention to detail",
  "Critical thinking",
  "Cross-functional collaboration",
  "Clear communication",
  "Ownership mindset",
];

const TOTAL_STEPS = 7;

function Onboarding() {
  const { session, profile, loading, refreshProfile, user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [skipDialogOpen, setSkipDialogOpen] = useState(false);


  // form state
  const [fullName, setFullName] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string>("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [englishLevel, setEnglishLevel] = useState("B2");
  const [targetRole, setTargetRole] = useState("");
  const [targetIndustry, setTargetIndustry] = useState("");
  const [targetCountry, setTargetCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [workArrangement, setWorkArrangement] = useState<string[]>(["Remote"]);
  const [experienceLevel, setExperienceLevel] = useState("early");
  const [availability, setAvailability] = useState("");
  const [languages, setLanguages] = useState<string[]>([]);
  const [aiTools, setAiTools] = useState<string[]>([]);
  const [softSkills, setSoftSkills] = useState<string[]>([]);
  const [customLang, setCustomLang] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [appStore, setAppStore] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading && !session) navigate({ to: "/auth" });
  }, [loading, session, navigate]);

  // hydrate from existing profile
  useEffect(() => {
    if (!profile) return;
    const p = profile as Record<string, unknown>;
    const str = (k: string, d = "") => (typeof p[k] === "string" ? (p[k] as string) : d);
    const arr = (k: string): string[] => (Array.isArray(p[k]) ? (p[k] as string[]) : []);
    setFullName(str("full_name"));
    setEmail(str("email") || user?.email || "");
    setPhotoUrl(str("photo_url"));
    if (str("english_proficiency")) setEnglishLevel(str("english_proficiency"));
    setTargetRole(str("target_role"));
    setTargetIndustry(str("target_industry"));
    setTargetCountry(str("target_country"));
    setPhone(str("phone"));
    setCity(str("city"));
    const wa = arr("work_arrangement");
    if (wa.length) setWorkArrangement(wa);
    if (str("experience_level")) setExperienceLevel(str("experience_level"));
    setAvailability(str("availability"));
    setLanguages(arr("languages"));
    setAiTools(arr("ai_tools"));
    setSoftSkills(arr("soft_skills"));
    setLinkedin(str("linkedin_url"));
    setGithub(str("github_url"));
    setPortfolio(str("portfolio_url"));
    setAppStore(str("app_store_url"));
  }, [profile, user]);

  const toggle = (arr: string[], v: string, setter: (a: string[]) => void) => {
    setter(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const handlePhotoPick = async (file: File) => {
    if (!session?.user) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB");
      return;
    }
    setUploadingPhoto(true);
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${session.user.id}/avatar-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true, contentType: file.type });
    if (upErr) {
      setUploadingPhoto(false);
      toast.error(upErr.message);
      return;
    }
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    setPhotoUrl(data.publicUrl);
    setUploadingPhoto(false);
    toast.success("Photo uploaded");
  };

  const emailLooksInformal =
    email.length > 0 && /\d|cool|cute|xx|king|queen|boss/i.test(email.split("@")[0] ?? "");

  const canProceed = (s: number) => {
    switch (s) {
      case 1: return fullName.trim().length >= 2 && !!englishLevel;
      case 2: return targetRole.trim().length >= 2;
      case 3: return /.+@.+\..+/.test(email) && city.trim().length >= 2;
      case 4: return !!experienceLevel;
      case 5: return languages.length >= 1;
      case 6: return true;
      case 7: return true;
      default: return false;
    }
  };

  const next = async () => {
    if (!canProceed(step)) {
      toast.error("Please fill the required fields");
      return;
    }
    if (step === 6) {
      // Save profile before showing completion screen
      const ok = await submit({ goHome: false });
      if (ok) setStep(7);
      return;
    }
    if (step === 7) {
      markProfileCompletionSkipped();
      navigate({ to: "/create/resume" });
      return;
    }
    setStep(step + 1);
  };

  const submit = async ({ goHome = true }: { goHome?: boolean } = {}) => {
    if (!session?.user) return false;
    setBusy(true);
    const ok = await saveProfile();
    setBusy(false);
    if (!ok) return false;
    await refreshProfile();
    if (goHome) {
      toast.success("You're all set 🎉");
      navigate({ to: "/home" });
    }
    return true;
  };

  const skip = async () => {
    if (!session?.user) return;
    setSkipDialogOpen(false);
    setBusy(true);
    const ok = await saveProfile();
    setBusy(false);
    if (!ok) return;
    markProfileCompletionSkipped();
    await refreshProfile();
    toast.info("You can finish your profile anytime from settings");
    navigate({ to: "/home" });
  };


  const saveProfile = async () => {
    if (!session?.user) return false;
    const years = EXPERIENCE_LEVELS.find((e) => e.v === experienceLevel)?.years ?? 0;
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        email,
        photo_url: photoUrl || null,
        english_proficiency: englishLevel,
        target_role: targetRole,
        target_industry: targetIndustry || null,
        target_country: targetCountry || null,
        phone: phone || null,
        city,
        work_arrangement: workArrangement,
        experience_level: experienceLevel,
        experience_years: years,
        availability: availability || null,
        languages,
        ai_tools: aiTools,
        soft_skills: softSkills,
        linkedin_url: linkedin || null,
        github_url: github || null,
        portfolio_url: portfolio || null,
        app_store_url: appStore || null,
        onboarded: true,
      })
      .eq("id", session.user.id);
    if (error) {
      toast.error(error.message);
      return false;
    }
    return true;
  };


  const progress = Math.round((step / TOTAL_STEPS) * 100);
  const initials = (fullName || user?.email || "?")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-off-white pb-36">
      {/* Header */}
      <div className="ag-purple-header rounded-b-[28px] px-5 pb-6 pt-5">
        <div className="mb-4 flex items-center gap-3">
          {step > 1 && step < 7 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
              aria-label="Back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <div className="h-9 w-9" />
          )}
          <div className="flex-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-yellow-brand transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] font-semibold text-white/70">
              Step {step} of {TOTAL_STEPS} · {progress}%
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md px-5 pt-6">
        {step === 1 && (
          <Step
            header="Hey! Who are you? 👋"
            sub="Just your name — we'll handle the rest with AI"
            footnote="2 fields required · ~30 seconds"
          >
            {/* Profile photo picker */}
            <div className="flex flex-col items-center gap-2 pb-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-purple-mid/40 bg-purple-pale text-purple-dark"
                aria-label="Upload profile photo"
              >
                {photoUrl ? (
                  <img src={photoUrl} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-xl font-bold">{initials}</span>
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                  {uploadingPhoto ? (
                    <Loader2 className="h-5 w-5 animate-spin text-white" />
                  ) : (
                    <Camera className="h-5 w-5 text-white" />
                  )}
                </span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handlePhotoPick(f);
                  e.target.value = "";
                }}
              />
              <p className="text-center text-[11px] italic text-text-secondary">
                Optional · Skipped for US/UK, included for India/UAE
              </p>
            </div>

            <FieldBlock
              label="Full name"
              required
              hint="ATS matches your name to employer databases"
            >
              <Input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name goes on every document we craft"
              />
            </FieldBlock>
            <FieldBlock
              label="English proficiency"
              required
              hint="Many JDs filter by language level first"
            >
              <Select value={englishLevel} onChange={setEnglishLevel}>
                {ENGLISH_LEVELS.map((o) => (
                  <option key={o.v} value={o.v}>{o.l}</option>
                ))}
              </Select>
            </FieldBlock>
          </Step>
        )}

        {step === 2 && (
          <Step
            header="What are you chasing? 🎯"
            sub="This is how AI locks onto the right keywords"
            footnote="1 field required · ~45 seconds"
          >
            <FieldBlock
              label="Dream job title"
              required
              hint="Primary keyword anchor for the entire resume"
            >
              <Input
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="AI writes everything around this title"
              />
            </FieldBlock>
            <FieldBlock label="Target industry" hint="Tone, vocabulary & bullet style shift by industry">
              <Select value={targetIndustry} onChange={setTargetIndustry}>
                <option value="">Choose…</option>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </Select>
            </FieldBlock>
            <FieldBlock label="Target market" hint="Date format, photo & length differ by country">
              <Select value={targetCountry} onChange={setTargetCountry}>
                <option value="">Choose…</option>
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </FieldBlock>
          </Step>
        )}

        {step === 3 && (
          <Step
            header="How do they reach you? 📬"
            sub="The moment they love your resume, these get used"
            footnote="2 fields required · ~30 seconds"
          >
            <FieldBlock label="Email" required hint="AI warns if address looks unprofessional">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Companies reach you here first — make it count"
              />
              {emailLooksInformal && (
                <p className="mt-1.5 text-[11px] text-coral">
                  ⚠️ Looks informal — try firstname.lastname@gmail.com for better callback rate
                </p>
              )}
            </FieldBlock>
            <FieldBlock label="Phone" hint="Include country code — AI formats correctly">
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="For the excited recruiter who can't wait to email"
              />
            </FieldBlock>
            <FieldBlock label="City / Region" required hint="City + Country only — never full address">
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="ATS geo-filters your resume by location match"
              />
            </FieldBlock>
            <FieldBlock label="Work arrangement" hint="Mentioned in cover letter closing line">
              <div className="flex flex-wrap gap-2">
                {WORK_CHIPS.map((c) => (
                  <Chip
                    key={c.v}
                    active={workArrangement.includes(c.v)}
                    onClick={() => toggle(workArrangement, c.v, setWorkArrangement)}
                  >
                    {c.l}
                  </Chip>
                ))}
              </div>
            </FieldBlock>
          </Step>
        )}

        {step === 4 && (
          <Step
            header="Where are you in your career? 📈"
            sub="AI formats your resume completely differently per level"
            footnote="1 field required · ~20 seconds"
          >
            <FieldBlock label="Experience level" required>
              <div className="space-y-2">
                {EXPERIENCE_LEVELS.map((e) => {
                  const active = experienceLevel === e.v;
                  return (
                    <button
                      key={e.v}
                      type="button"
                      onClick={() => setExperienceLevel(e.v)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-purple-mid bg-purple-pale"
                          : "border-border bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                            active ? "border-purple-mid bg-purple-mid" : "border-text-muted"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 text-white" />}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-foreground">{e.l}</div>
                          <div className="text-[11px] text-text-secondary">{e.s}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </FieldBlock>
            <FieldBlock label="Availability" hint="Freelance roles love 'immediately'">
              <div className="flex flex-wrap gap-2">
                {AVAILABILITY.map((a) => (
                  <Chip key={a} active={availability === a} onClick={() => setAvailability(a)}>
                    {a}
                  </Chip>
                ))}
              </div>
            </FieldBlock>
          </Step>
        )}

        {step === 5 && (
          <Step
            header="Tap your superpowers ⚡"
            sub="These become your ATS keywords — tap everything that applies"
            footnote="At least 1 skill · ~40 seconds"
          >
            <FieldBlock label="Languages & frameworks" required>
              <div className="flex flex-wrap gap-2">
                {[...LANGS, ...languages.filter((l) => !LANGS.includes(l))].map((s) => (
                  <Chip
                    key={s}
                    active={languages.includes(s)}
                    onClick={() => toggle(languages, s, setLanguages)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
              <div className="mt-2 flex gap-2">
                <Input
                  value={customLang}
                  onChange={(e) => setCustomLang(e.target.value)}
                  placeholder="Add yours"
                  className="h-9"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const t = customLang.trim();
                    if (t && !languages.includes(t)) setLanguages([...languages, t]);
                    setCustomLang("");
                  }}
                >
                  Add
                </Button>
              </div>
            </FieldBlock>
            <FieldBlock label="AI / data tools" hint="Shown when relevant to your industry">
              <div className="flex flex-wrap gap-2">
                {AI_TOOLS.map((s) => (
                  <Chip
                    key={s}
                    active={aiTools.includes(s)}
                    onClick={() => toggle(aiTools, s, setAiTools)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </FieldBlock>
            <FieldBlock label="Soft skills" hint="Pick the ones you genuinely embody">
              <div className="space-y-2">
                {SOFT_SKILLS.map((s) => {
                  const active = softSkills.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggle(softSkills, s, setSoftSkills)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${
                        active ? "border-purple-mid bg-purple-pale" : "border-border bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded border-2 ${
                          active ? "border-purple-mid bg-purple-mid" : "border-text-muted"
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-white" />}
                      </span>
                      <span className="text-sm font-medium">{s}</span>
                    </button>
                  );
                })}
              </div>
            </FieldBlock>
          </Step>
        )}

        {step === 6 && (
          <Step
            header="Show your work 🔗"
            sub="Recruiters click these — especially for tech roles"
            footnote="All optional — skip what you don't have"
          >
            <LinkField icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" value={linkedin} onChange={setLinkedin} placeholder="linkedin.com/in/yourname" />
            {linkedin && !linkedin.includes("linkedin.com/in/") && (
              <p className="-mt-2 text-[11px] text-text-secondary italic">
                Tip: Set a custom URL at linkedin.com/public-profile/settings — takes 30 seconds
              </p>
            )}
            <LinkField icon={<Github className="h-4 w-4" />} label="GitHub" value={github} onChange={setGithub} placeholder="github.com/yourname" />
            <LinkField icon={<Globe className="h-4 w-4" />} label="Portfolio / website" value={portfolio} onChange={setPortfolio} placeholder="yourname.com" />
            <LinkField icon={<Smartphone className="h-4 w-4" />} label="Play Store / App Store" value={appStore} onChange={setAppStore} placeholder="Link to your shipped app" />
            <button
              type="button"
              onClick={() => void submit({ goHome: false }).then((ok) => ok && setStep(7))}
              className="mt-2 w-full text-center text-xs font-semibold text-purple-mid underline"
            >
              Skip for now — I'll add links later
            </button>
          </Step>
        )}

        {step === 7 && (
          <Step
            header="You're all set 🎉"
            sub="AI is ready to generate your first document"
          >
            <div className="rounded-2xl border border-purple-mid/20 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3 pb-4">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-purple-pale text-purple-dark">
                  {photoUrl ? (
                    <img src={photoUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-bold">{initials}</span>
                  )}
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">{fullName}</div>
                  <div className="text-[11px] text-text-secondary">{targetRole}</div>
                </div>
              </div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-purple-dark">
                Ready to generate
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { l: "ATS Resume", i: FileText },
                  { l: "Cover Letter", i: Mail },
                  { l: "Skill Gap", i: Target },
                  { l: "ATS Score", i: Gauge },
                ].map(({ l, i: Icon }) => (
                  <div
                    key={l}
                    className="flex items-center gap-2 rounded-xl border border-border bg-purple-pale/40 px-3 py-2"
                  >
                    <Icon className="h-4 w-4 text-purple-mid" />
                    <span className="text-xs font-semibold text-foreground">{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                markProfileCompletionSkipped();
                navigate({ to: "/home" });
              }}
              className="w-full text-center text-xs font-semibold text-purple-mid underline"
            >
              ← Edit my profile
            </button>
          </Step>
        )}
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-border bg-white/95 p-4 backdrop-blur">
        <Button
          onClick={() => void next()}
          disabled={busy || !canProceed(step)}
          className="h-12 w-full rounded-pill bg-purple-dark text-base font-semibold hover:bg-purple-mid"
        >
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {step === 1 && "Next — Tell us your target →"}
          {step > 1 && step < 6 && "Next →"}
          {step === 6 && (busy ? "Saving…" : "Build my resume ⚡")}
          {step === 7 && "⚡ Generate my first resume"}
        </Button>
        {step < 7 && (
          <button
            type="button"
            onClick={() => setSkipDialogOpen(true)}
            disabled={busy}
            className="mt-3 w-full text-center text-xs font-semibold text-purple-mid underline disabled:opacity-50"
          >
            Skip for now — finish later
          </button>
        )}
      </div>

      {/* Skip confirmation dialog */}
      <Dialog open={skipDialogOpen} onOpenChange={setSkipDialogOpen}>
        <DialogContent className="max-w-[320px] gap-4 rounded-3xl p-6">
          <DialogHeader className="text-left">
            <DialogTitle className="font-serif text-lg text-purple-dark">
              Finish later?
            </DialogTitle>
            <DialogDescription className="text-xs text-text-secondary">
              You can complete your profile anytime from settings. We'll save what you've filled so far.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => void skip()}
              disabled={busy}
              className="h-11 w-full rounded-pill bg-purple-dark text-sm font-semibold hover:bg-purple-mid"
            >
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Yes, finish later
            </Button>
            <Button
              variant="outline"
              onClick={() => setSkipDialogOpen(false)}
              disabled={busy}
              className="h-11 w-full rounded-pill text-sm font-semibold"
            >
              Continue onboarding
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>

  );
}

function Step({
  header, sub, footnote, children,
}: { header: string; sub: string; footnote?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-2xl text-purple-dark">{header}</h1>
        <p className="mt-1 text-sm text-text-secondary">{sub}</p>
      </div>
      <div className="space-y-4">{children}</div>
      {footnote && (
        <p className="text-center text-[11px] text-text-muted">{footnote}</p>
      )}
    </div>
  );
}

function FieldBlock({
  label, required, hint, children,
}: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-dark">
          {label}
        </span>
        {required && (
          <span className="text-[10px] font-bold text-coral">Required</span>
        )}
      </div>
      {children}
      {hint && <p className="mt-1 text-[11px] italic text-text-secondary">{hint}</p>}
    </div>
  );
}

function Select({
  value, onChange, children,
}: { value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm"
    >
      {children}
    </select>
  );
}

function Chip({
  active, onClick, children,
}: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-pill border px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-purple-mid bg-purple-mid text-white"
          : "border-border bg-white text-foreground hover:border-purple-mid"
      }`}
    >
      {children}
    </button>
  );
}

function LinkField({
  icon, label, value, onChange, placeholder,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <FieldBlock label={label}>
      <div className="flex items-center gap-2 rounded-md border border-input bg-white px-3">
        <span className="text-text-muted">{icon}</span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 flex-1 bg-transparent text-sm outline-none"
        />
      </div>
    </FieldBlock>
  );
}

export default Onboarding;
