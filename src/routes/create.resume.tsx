import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  FileText,
  Printer,
  Sparkles,
  UserRound,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ResumeTemplatePreview,
  resumeTemplates,
  type ResumeTemplate,
} from "@/components/resume-template-preview";
import { GeneratedResumePreview } from "@/components/generated-resume-preview";
import { generateResume } from "@/lib/api/resume.functions";
import type { ResumeDocument, ResumeProfileData } from "@/lib/resume-document";
import { pageHead } from "@/lib/page-meta";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/create/resume")({
  head: () =>
    pageHead(
      "Create a Résumé | Antigravity",
      "Choose a résumé design and generate a fact-based draft from your saved profile.",
    ),
  component: ResumeBuilder,
});

const filters = ["All", "Tech", "Finance", "Creative", "Design", "Leadership", "Research", "Media", "ATS-Safe", "Pro"];

type ResumeChoice = { type: "template"; id: string } | { type: "ai" };

function ResumeBuilder() {
  const { session, user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const generateResumeFn = useServerFn(generateResume);
  const [activeFilter, setActiveFilter] = useState("All");
  const [choice, setChoice] = useState<ResumeChoice | null>(null);
  const [additionalFacts, setAdditionalFacts] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{
    resume: ResumeDocument;
    profile: ResumeProfileData;
  } | null>(null);

  useEffect(() => {
    if (!loading && !session) navigate({ to: "/auth" });
  }, [loading, session, navigate]);

  const visibleTemplates = useMemo(
    () =>
      resumeTemplates.filter((template) => {
        if (activeFilter === "All" || activeFilter === "ATS-Safe") return true;
        if (activeFilter === "Pro") return template.isPro;
        return template.category === activeFilter;
      }),
    [activeFilter],
  );

  const selectedTemplateId = choice?.type === "template" ? choice.id : null;
  const selectedTemplate = resumeTemplates.find((template) => template.id === selectedTemplateId) ?? null;

  const choose = (nextChoice: ResumeChoice) => {
    setChoice(nextChoice);
    setResult(null);
  };

  const handleGenerate = async () => {
    if (!choice) return;
    setIsGenerating(true);
    try {
      const generated = await generateResumeFn({
        data: {
          templateId: selectedTemplateId,
          additionalFacts,
        },
      });
      setResult({ resume: generated.resume, profile: generated.profile });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not generate the résumé. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const profileName = profile?.full_name?.trim() || user?.email || "Your profile";
  const profileInitials = profileName
    .split(/[\s@]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
  const profileContact = [profile?.city, profile?.email || user?.email, profile?.phone]
    .filter(Boolean)
    .join(" · ");

  if (result) {
    return (
      <AppShell>
        <header className="ag-purple-header rounded-b-[28px] px-5 pb-6 pt-5 text-white">
          <div className="flex items-center justify-between">
            <Button asChild aria-label="Back to résumé designs" className="text-white" size="icon" variant="ghost">
              <Link to="/create/resume">
                <ArrowLeft />
              </Link>
            </Button>
            <Button
              aria-label="Print or save as PDF"
              className="text-white"
              onClick={() => window.print()}
              size="icon"
              title="Print or save as PDF"
              variant="ghost"
            >
              <Printer />
            </Button>
          </div>
          <h1 className="mt-3 font-serif text-2xl">Résumé preview</h1>
          <p className="mt-1 text-sm text-white/75">
            {selectedTemplate?.name ?? "AI-designed layout"}
          </p>
        </header>

        {result.resume.experience.length === 0 && result.resume.education.length === 0 && (
          <p className="mx-5 mt-5 border-l-2 border-primary pl-3 text-xs leading-relaxed text-muted-foreground">
            Your profile does not include work or education history yet. Add those facts to your profile or the notes before generating again; none were invented here.
          </p>
        )}

        <div className="resume-print-area px-3 py-5 sm:px-5">
          <GeneratedResumePreview
            profile={result.profile}
            resume={result.resume}
            template={selectedTemplate}
          />
        </div>

        <div className="flex flex-wrap gap-2 px-5 pb-6">
          <Button onClick={() => setResult(null)} variant="outline">
            <ArrowLeft /> Choose another design
          </Button>
          <Button disabled={isGenerating} onClick={() => void handleGenerate()}>
            <Sparkles /> Generate again
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <header className="ag-purple-header rounded-b-[28px] px-5 pb-6 pt-5 text-white">
        <Button asChild aria-label="Back to create" className="text-white" size="icon" variant="ghost">
          <Link to="/create">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="mt-3 font-serif text-2xl">Create a résumé</h1>
        <p className="mt-1 text-sm text-white/75">Choose a design</p>
      </header>

      <section aria-label="Saved profile details" className="flex items-center gap-3 border-b border-border px-5 py-4">
        {profile?.photo_url ? (
          <img
            alt="Your profile"
            className="h-12 w-12 shrink-0 rounded-full object-cover"
            src={profile.photo_url}
          />
        ) : (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
            {profileInitials || <UserRound className="h-5 w-5" />}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-bold text-foreground">{profileName}</h2>
          <p className="truncate text-xs text-muted-foreground">
            {[profile?.target_role, profileContact].filter(Boolean).join(" · ") || "Saved profile details"}
          </p>
        </div>
        <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
      </section>

      <main className="space-y-5 px-5 py-5">
        <section aria-labelledby="layout-choice-title">
          <h2 id="layout-choice-title" className="mb-3 text-sm font-bold text-foreground">
            Choose a design
          </h2>
          <article
            className={`mb-4 flex flex-wrap items-center justify-between gap-3 border p-4 ${choice?.type === "ai" ? "border-primary bg-accent" : "border-border bg-card"}`}
          >
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-foreground">AI-designed</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">No reference template</p>
              </div>
            </div>
            <Button
              aria-pressed={choice?.type === "ai"}
              onClick={() => choose({ type: "ai" })}
              variant={choice?.type === "ai" ? "default" : "outline"}
            >
              {choice?.type === "ai" && <Check />}
              {choice?.type === "ai" ? "Selected" : "Use AI layout"}
            </Button>
          </article>

          <div className="mb-3 flex gap-1 overflow-x-auto pb-1" aria-label="Filter designs">
            {filters.map((filter) => (
              <Button
                key={filter}
                aria-pressed={activeFilter === filter}
                className="shrink-0"
                onClick={() => setActiveFilter(filter)}
                size="sm"
                variant={activeFilter === filter ? "default" : "ghost"}
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {visibleTemplates.map((template) => (
              <TemplateChoice
                key={template.id}
                onChoose={() => choose({ type: "template", id: template.id })}
                selected={choice?.type === "template" && choice.id === template.id}
                template={template}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="additional-facts-title" className="space-y-2">
          <div>
            <h2 id="additional-facts-title" className="text-sm font-bold text-foreground">
              Additional career details
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Work history and education are not stored in your profile yet. Add any factual details here if you want them included.
            </p>
          </div>
          <Textarea
            aria-label="Additional career details"
            className="min-h-28 resize-y bg-card"
            maxLength={4000}
            onChange={(event) => setAdditionalFacts(event.target.value)}
            placeholder="Role, employer, dates, education, projects, or achievements"
            value={additionalFacts}
          />
          <p className="text-right text-[11px] text-muted-foreground">{additionalFacts.length}/4000</p>
        </section>

        <Button
          className="h-11 w-full"
          disabled={!choice || isGenerating || loading}
          onClick={() => void handleGenerate()}
        >
          <Sparkles />
          {isGenerating ? "Generating résumé…" : "Generate résumé"}
        </Button>
      </main>
    </AppShell>
  );
}

function TemplateChoice({
  template,
  selected,
  onChoose,
}: {
  template: ResumeTemplate;
  selected: boolean;
  onChoose: () => void;
}) {
  return (
    <article className={`min-w-0 overflow-hidden border bg-card ${selected ? "border-primary ring-2 ring-ring" : "border-border"}`}>
      <div className="p-2">
        <ResumeTemplatePreview template={template} />
      </div>
      <div className="space-y-2 border-t border-border px-3 py-3">
        <div className="min-w-0">
          <h3 className="truncate text-xs font-bold text-foreground">{template.name}</h3>
          <p className="truncate text-[10px] text-muted-foreground">{template.role}</p>
        </div>
        <Button
          aria-pressed={selected}
          className="w-full"
          onClick={onChoose}
          size="sm"
          variant={selected ? "default" : "outline"}
        >
          {selected && <Check />}
          {selected ? "Selected" : "Use template"}
        </Button>
      </div>
    </article>
  );
}