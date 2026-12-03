export type ResumeTemplateDesign =
  | "modern"
  | "classic"
  | "bold"
  | "minimal"
  | "executive"
  | "academic"
  | "startup"
  | "editorial";

export type ResumeTemplate = {
  id: string;
  name: string;
  category: string;
  isPro: boolean;
  design: ResumeTemplateDesign;
  candidate: string;
  role: string;
  location: string;
  email: string;
  summary: string;
  experience: string;
  company: string;
  dates: string;
  highlights: readonly string[];
  education: string;
  skills: readonly string[];
};

export const resumeTemplates = [
  {
    id: "modern",
    name: "Modern",
    category: "Tech",
    isPro: false,
    design: "modern",
    candidate: "Maya Chen",
    role: "Senior Software Engineer",
    location: "San Francisco, CA",
    email: "maya.chen@email.com",
    summary:
      "Product-minded engineer with 7 years building reliable web products used by millions.",
    experience: "Senior Software Engineer",
    company: "Northstar Labs",
    dates: "2021 — Present",
    highlights: [
      "Cut API response times 42% across 3 core services.",
      "Led a 5-person team shipping a new billing platform.",
    ],
    education: "B.S. Computer Science · UC Berkeley",
    skills: ["TypeScript", "React", "AWS", "System design"],
  },
  {
    id: "classic",
    name: "Classic",
    category: "Finance",
    isPro: false,
    design: "classic",
    candidate: "Olivia Patel",
    role: "Senior Financial Analyst",
    location: "New York, NY",
    email: "olivia.patel@email.com",
    summary:
      "Strategic finance partner with a record of improving forecast accuracy and decision quality.",
    experience: "Senior Financial Analyst",
    company: "Meridian Group",
    dates: "2020 — Present",
    highlights: [
      "Built a forecasting model adopted by 6 business units.",
      "Identified $1.8M in annual savings through spend analysis.",
    ],
    education: "B.B.A. Finance · Boston University",
    skills: ["Financial modeling", "Excel", "SQL", "Forecasting"],
  },
  {
    id: "bold",
    name: "Bold",
    category: "Creative",
    isPro: true,
    design: "bold",
    candidate: "Taylor Morgan",
    role: "Senior Product Designer",
    location: "Austin, TX",
    email: "taylor.morgan@email.com",
    summary:
      "Research-led designer turning complex workflows into simple, accessible product experiences.",
    experience: "Senior Product Designer",
    company: "Forma Studio",
    dates: "2022 — Present",
    highlights: [
      "Raised onboarding completion 24% with a redesigned flow.",
      "Created a design system used across 4 product teams.",
    ],
    education: "B.F.A. Communication Design · RISD",
    skills: ["Figma", "Prototyping", "Research", "Accessibility"],
  },
  {
    id: "minimal",
    name: "Minimal",
    category: "Design",
    isPro: false,
    design: "minimal",
    candidate: "Sam Rivera",
    role: "Marketing Manager",
    location: "Chicago, IL",
    email: "sam.rivera@email.com",
    summary:
      "Growth-focused marketer who connects customer insight to measurable campaign results.",
    experience: "Marketing Manager",
    company: "Brightside Health",
    dates: "2021 — Present",
    highlights: [
      "Grew qualified pipeline 31% through lifecycle campaigns.",
      "Managed a $750K annual budget across 5 channels.",
    ],
    education: "B.A. Marketing · DePaul University",
    skills: ["Lifecycle", "Analytics", "HubSpot", "Paid media"],
  },
  {
    id: "executive",
    name: "Executive",
    category: "Leadership",
    isPro: true,
    design: "executive",
    candidate: "Aisha Khan",
    role: "Operations Director",
    location: "Seattle, WA",
    email: "aisha.khan@email.com",
    summary:
      "Operations leader scaling teams, systems, and customer outcomes through thoughtful execution.",
    experience: "Director of Operations",
    company: "Summit Works",
    dates: "2019 — Present",
    highlights: [
      "Expanded service capacity 2.4× while holding costs flat.",
      "Built a 22-person team across 3 regional offices.",
    ],
    education: "M.B.A. · University of Washington",
    skills: ["P&L ownership", "Process design", "Team leadership", "OKRs"],
  },
  {
    id: "academic",
    name: "Academic",
    category: "Research",
    isPro: true,
    design: "academic",
    candidate: "Daniel Kim, Ph.D.",
    role: "Research Scientist",
    location: "Boston, MA",
    email: "daniel.kim@email.com",
    summary:
      "Computational biologist focused on reproducible methods and translational research.",
    experience: "Research Scientist",
    company: "Harbor Biomedical Institute",
    dates: "2020 — Present",
    highlights: [
      "Co-authored 8 peer-reviewed papers, including 3 as lead author.",
      "Secured $420K in collaborative research funding.",
    ],
    education: "Ph.D. Computational Biology · MIT",
    skills: ["R", "Python", "Genomics", "Grant writing"],
  },
  {
    id: "startup",
    name: "Startup",
    category: "Tech",
    isPro: false,
    design: "startup",
    candidate: "Priya Desai",
    role: "Growth Lead",
    location: "Denver, CO",
    email: "priya.desai@email.com",
    summary:
      "Hands-on growth operator combining experimentation, product, and customer research.",
    experience: "Growth Marketing Lead",
    company: "Orbit Commerce",
    dates: "2022 — Present",
    highlights: [
      "Doubled trial-to-paid conversion in two quarters.",
      "Built a referral channel that sourced 18% of new users.",
    ],
    education: "B.S. Business Analytics · CU Boulder",
    skills: ["Experimentation", "SQL", "Growth loops", "Mixpanel"],
  },
  {
    id: "editorial",
    name: "Editorial",
    category: "Media",
    isPro: true,
    design: "editorial",
    candidate: "Alex Morgan",
    role: "Content Strategist",
    location: "Portland, OR",
    email: "alex.morgan@email.com",
    summary:
      "Editorial strategist shaping clear, consistent content across product and brand channels.",
    experience: "Senior Content Strategist",
    company: "Fieldnote Media",
    dates: "2021 — Present",
    highlights: [
      "Increased organic sessions 56% through topic-led planning.",
      "Established editorial standards for a 12-person team.",
    ],
    education: "B.A. Journalism · University of Oregon",
    skills: ["Content strategy", "SEO", "Editing", "Analytics"],
  },
] as const satisfies readonly ResumeTemplate[];

export const designTokens: Record<ResumeTemplateDesign, { bar: string; ink: string; soft: string; rule: string }> = {
  modern: { bar: "bg-blue-bright", ink: "text-blue-bright", soft: "bg-blue-pale", rule: "border-blue-bright" },
  classic: { bar: "bg-purple-dark", ink: "text-purple-dark", soft: "bg-purple-pale", rule: "border-purple-dark" },
  bold: { bar: "bg-coral", ink: "text-coral", soft: "bg-yellow-light", rule: "border-coral" },
  minimal: { bar: "bg-teal-brand", ink: "text-teal-brand", soft: "bg-green-pale", rule: "border-teal-brand" },
  executive: { bar: "bg-blue-bright", ink: "text-purple-dark", soft: "bg-blue-pale", rule: "border-blue-bright" },
  academic: { bar: "bg-purple-light", ink: "text-purple-dark", soft: "bg-purple-pale", rule: "border-purple-light" },
  startup: { bar: "bg-yellow-brand", ink: "text-purple-dark", soft: "bg-yellow-light", rule: "border-yellow-brand" },
  editorial: { bar: "bg-green-card", ink: "text-green-card", soft: "bg-green-pale", rule: "border-green-card" },
};

function ResumeSection({ children, design }: { children: React.ReactNode; design: ResumeTemplateDesign }) {
  return (
    <h3 className={`mb-0.5 border-b pb-0.5 text-[6px] font-bold uppercase text-foreground ${designTokens[design].rule}`}>
      {children}
    </h3>
  );
}

export function ResumeTemplatePreview({ template }: { template: ResumeTemplate }) {
  const tokens = designTokens[template.design];
  const centered = template.design === "classic" || template.design === "academic";
  const executive = template.design === "executive";

  return (
    <div
      aria-label={`${template.name} résumé sample for ${template.role}`}
      className="relative aspect-[0.72] overflow-hidden rounded-md border border-border bg-card p-2.5 text-card-foreground"
    >
      <div className={`absolute inset-x-0 top-0 h-1 ${tokens.bar}`} />
      <header className={`pb-1.5 ${centered ? "text-center" : "text-left"} ${template.design === "bold" ? `rounded-sm ${tokens.soft} p-1.5` : "pt-1"}`}>
        <p className={`font-serif text-[11px] leading-tight text-foreground ${template.design === "bold" ? tokens.ink : ""}`}>
          {template.candidate}
        </p>
        <p className={`mt-0.5 text-[7px] font-semibold ${tokens.ink}`}>{template.role}</p>
        <p className="mt-1 text-[6px] leading-snug text-muted-foreground">
          {template.location} · {template.email}
        </p>
      </header>

      {executive ? (
        <div className="mt-1 grid grid-cols-[1fr_0.72fr] gap-1.5 border-t border-border pt-1.5">
          <main className="space-y-1.5">
            <section>
              <ResumeSection design={template.design}>Profile</ResumeSection>
              <p className="text-[6px] leading-snug text-muted-foreground">{template.summary}</p>
            </section>
            <ExperienceSection template={template} />
            <section>
              <ResumeSection design={template.design}>Education</ResumeSection>
              <p className="text-[6px] leading-snug text-muted-foreground">{template.education}</p>
            </section>
          </main>
          <aside className={`border-l pl-1.5 ${tokens.rule}`}>
            <ResumeSection design={template.design}>Expertise</ResumeSection>
            <ul className="space-y-1">
              {template.skills.map((skill) => (
                <li key={skill} className="text-[6px] leading-snug text-muted-foreground">{skill}</li>
              ))}
            </ul>
          </aside>
        </div>
      ) : (
        <div className="space-y-1.5 border-t border-border pt-1.5">
          <section>
            <ResumeSection design={template.design}>Profile</ResumeSection>
            <p className="text-[6px] leading-snug text-muted-foreground">{template.summary}</p>
          </section>
          <ExperienceSection template={template} />
          <section>
            <ResumeSection design={template.design}>Education</ResumeSection>
            <p className="text-[6px] leading-snug text-muted-foreground">{template.education}</p>
          </section>
          <section>
            <ResumeSection design={template.design}>Skills</ResumeSection>
            <p className="text-[6px] leading-snug text-muted-foreground">{template.skills.join(" · ")}</p>
          </section>
        </div>
      )}
    </div>
  );
}

function ExperienceSection({ template }: { template: ResumeTemplate }) {
  return (
    <section>
      <ResumeSection design={template.design}>Experience</ResumeSection>
      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0">
          <p className="truncate text-[6px] font-bold text-foreground">{template.experience}</p>
          <p className="truncate text-[6px] text-muted-foreground">{template.company}</p>
        </div>
        <p className="shrink-0 text-[5px] text-muted-foreground">{template.dates}</p>
      </div>
      <ul className="mt-0.5 space-y-0.5">
        {template.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-0.5 text-[6px] leading-snug text-muted-foreground">
            <span className="shrink-0">•</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}