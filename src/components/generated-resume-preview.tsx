import {
  designTokens,
  type ResumeTemplate,
} from "@/components/resume-template-preview";
import type { ResumeDocument, ResumeProfileData } from "@/lib/resume-document";

function safeExternalUrl(value: string | null | undefined) {
  if (!value) return null;
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

function SectionTitle({ children, rule }: { children: React.ReactNode; rule: string }) {
  return (
    <h2 className={`mb-2 border-b pb-1 text-[11px] font-bold uppercase text-foreground ${rule}`}>
      {children}
    </h2>
  );
}

function ResumeExperience({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.experience.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Experience</SectionTitle>
      <div className="space-y-3">
        {resume.experience.map((item, index) => (
          <article key={`${item.role}-${item.company}-${index}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="text-[12px] font-bold text-foreground">{item.role}</h3>
              {item.dates && <span className="text-[9px] text-muted-foreground">{item.dates}</span>}
            </div>
            {(item.company || item.location) && (
              <p className="text-[10px] font-medium text-muted-foreground">
                {[item.company, item.location].filter(Boolean).join(" · ")}
              </p>
            )}
            {item.bullets.length > 0 && (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10px] leading-relaxed text-foreground">
                {item.bullets.map((bullet, bulletIndex) => (
                  <li key={`${bullet}-${bulletIndex}`}>{bullet}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ResumeEducation({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.education.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Education</SectionTitle>
      <div className="space-y-2">
        {resume.education.map((item, index) => (
          <article key={`${item.degree}-${item.institution}-${index}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="text-[11px] font-bold text-foreground">
                {[item.degree, item.institution].filter(Boolean).join(" · ")}
              </h3>
              {item.dates && <span className="text-[9px] text-muted-foreground">{item.dates}</span>}
            </div>
            {item.location && <p className="text-[10px] text-muted-foreground">{item.location}</p>}
            {item.details.length > 0 && (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10px] leading-relaxed text-foreground">
                {item.details.map((detail, detailIndex) => (
                  <li key={`${detail}-${detailIndex}`}>{detail}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ResumeProjects({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.projects.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Projects</SectionTitle>
      <div className="space-y-2">
        {resume.projects.map((project, index) => {
          const href = safeExternalUrl(project.url);
          return (
            <article key={`${project.name}-${index}`}>
              <h3 className="text-[11px] font-bold text-foreground">
                {project.name}
                {href && (
                  <a className="ml-1 font-normal text-primary underline" href={href} rel="noreferrer" target="_blank">
                    Link
                  </a>
                )}
              </h3>
              {project.description && (
                <p className="text-[10px] leading-relaxed text-muted-foreground">{project.description}</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ResumeCertifications({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.certifications.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Certifications</SectionTitle>
      <ul className="space-y-1">
        {resume.certifications.map((item, index) => (
          <li key={`${item.name}-${index}`} className="text-[10px] text-foreground">
            <span className="font-semibold">{item.name}</span>
            {[item.issuer, item.date].filter(Boolean).length > 0 && (
              <span className="text-muted-foreground"> · {[item.issuer, item.date].filter(Boolean).join(" · ")}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ResumeSkills({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.skills.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Skills</SectionTitle>
      <ul className="space-y-1">
        {resume.skills.map((skill) => (
          <li key={skill} className="text-[10px] leading-snug text-muted-foreground">{skill}</li>
        ))}
      </ul>
    </section>
  );
}

function ResumeLanguages({
  resume,
  rule,
}: {
  resume: ResumeDocument;
  rule: string;
}) {
  if (resume.languages.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Languages</SectionTitle>
      <ul className="space-y-1">
        {resume.languages.map((language) => (
          <li key={language} className="text-[10px] leading-snug text-muted-foreground">{language}</li>
        ))}
      </ul>
    </section>
  );
}

function ProfileLinks({ profile, rule }: { profile: ResumeProfileData; rule: string }) {
  const links = [
    ["LinkedIn", profile.linkedinUrl],
    ["GitHub", profile.githubUrl],
    ["Portfolio", profile.portfolioUrl],
    ["App Store", profile.appStoreUrl],
  ] as const;
  const visibleLinks = links.flatMap(([label, value]) => {
    const href = safeExternalUrl(value);
    return href ? [{ label, href }] : [];
  });
  if (visibleLinks.length === 0) return null;
  return (
    <section>
      <SectionTitle rule={rule}>Links</SectionTitle>
      <ul className="space-y-1">
        {visibleLinks.map(({ label, href }) => (
          <li key={label} className="break-all text-[9px] text-muted-foreground">
            <a href={href} rel="noreferrer" target="_blank">{label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GeneratedResumePreview({
  resume,
  profile,
  template,
}: {
  resume: ResumeDocument;
  profile: ResumeProfileData;
  template: ResumeTemplate | null;
}) {
  const templateTokens = template ? designTokens[template.design] : null;
  const theme = templateTokens ?? {
    bar: "bg-primary",
    ink: "text-primary",
    soft: "bg-accent",
    rule: "border-primary",
  };
  const centered = template?.design === "classic" || template?.design === "academic";
  const twoColumn = template ? template.design === "executive" : resume.layout === "two-column";
  const profileDetails = [profile.city, profile.email, profile.phone].filter(Boolean);

  return (
    <article className="resume-paper relative mx-auto w-full max-w-3xl overflow-hidden border border-border bg-card px-5 py-6 text-card-foreground sm:px-8 sm:py-9">
      <div className={`absolute inset-x-0 top-0 h-1 ${theme.bar}`} />
      <header className={`flex items-start gap-3 border-b border-border pb-4 pt-1 ${centered ? "justify-center text-center" : "justify-between"}`}>
        <div className={`min-w-0 ${centered ? "order-2" : "order-1"}`}>
          <h1 className="break-words font-serif text-xl leading-tight text-foreground">{profile.fullName}</h1>
          {(resume.headline || profile.targetRole) && (
            <p className={`mt-1 text-[12px] font-semibold ${theme.ink}`}>
              {resume.headline || profile.targetRole}
            </p>
          )}
          {profileDetails.length > 0 && (
            <p className="mt-2 break-words text-[9px] leading-relaxed text-muted-foreground">
              {profileDetails.join(" · ")}
            </p>
          )}
        </div>
        {profile.photoUrl && (
          <img
            src={profile.photoUrl}
            alt={`${profile.fullName} profile`}
            className={`h-14 w-14 shrink-0 object-cover ${centered ? "order-1 rounded-full" : "order-2 rounded-sm"}`}
          />
        )}
      </header>

      {twoColumn ? (
        <div className="mt-4 grid grid-cols-[minmax(0,1.55fr)_minmax(84px,0.8fr)] gap-4">
          <main className="min-w-0 space-y-4">
            {resume.summary && (
              <section>
                <SectionTitle rule={theme.rule}>Profile</SectionTitle>
                <p className="text-[10px] leading-relaxed text-muted-foreground">{resume.summary}</p>
              </section>
            )}
            <ResumeExperience resume={resume} rule={theme.rule} />
            <ResumeProjects resume={resume} rule={theme.rule} />
            <ResumeEducation resume={resume} rule={theme.rule} />
            <ResumeCertifications resume={resume} rule={theme.rule} />
          </main>
          <aside className={`min-w-0 space-y-4 border-l pl-3 ${theme.rule}`}>
            <ResumeSkills resume={resume} rule={theme.rule} />
            <ResumeLanguages resume={resume} rule={theme.rule} />
            <ProfileLinks profile={profile} rule={theme.rule} />
          </aside>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {resume.summary && (
            <section>
              <SectionTitle rule={theme.rule}>Profile</SectionTitle>
              <p className="text-[10px] leading-relaxed text-muted-foreground">{resume.summary}</p>
            </section>
          )}
          <ResumeExperience resume={resume} rule={theme.rule} />
          <ResumeEducation resume={resume} rule={theme.rule} />
          <ResumeProjects resume={resume} rule={theme.rule} />
          <ResumeSkills resume={resume} rule={theme.rule} />
          <ResumeCertifications resume={resume} rule={theme.rule} />
          <ResumeLanguages resume={resume} rule={theme.rule} />
          <ProfileLinks profile={profile} rule={theme.rule} />
        </div>
      )}
    </article>
  );
}