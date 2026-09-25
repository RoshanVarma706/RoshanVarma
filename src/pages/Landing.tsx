import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CommentsSection } from "@/components/CommentsSection";
import { ContactCard } from "@/components/ContactCard";
import ParticleField from "@/components/ParticleField";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/utils";
import {
  approach,
  caseStudies,
  catalogItems,
  certifications,
  education,
  experience,
  profile,
  skillGroups,
  stats,
  toolkitTiles,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CircleDot,
  Download,
  GraduationCap,
  MessagesSquare,
  MoveRight,
} from "lucide-react";
import { Link } from "react-router";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

/** Builds a resume file in the browser and triggers a download. */
function downloadResume() {
  const lines = [
    profile.name.toUpperCase(),
    `${profile.role} — ${profile.location}`,
    `${profile.email} | ${profile.phone}`,
    profile.linkedin,
    "",
    "SUMMARY",
    profile.summary,
    "",
    "TECHNICAL SKILLS",
    ...skillGroups.map(
      (group) => `${group.name}: ${group.items.join(", ")}`,
    ),
    "",
    "EXPERIENCE",
    ...experience.flatMap((job) => [
      `${job.role} — ${job.org} (${job.place})`,
      job.period,
      ...job.points.map((point) => `  • ${point}`),
      "",
    ]),
    "EDUCATION",
    `${education.degree}, ${education.school}`,
    `${education.period} | CGPA ${education.cgpa}/${education.cgpaMax}`,
    "",
    "CERTIFICATIONS",
    ...certifications.map((cert) => `  • ${cert.title} — ${cert.issuer} (${cert.date})`),
    "",
    "PROJECTS",
    ...catalogItems
      .filter((item) => item.kind === "project")
      .flatMap((project) => [
        `${project.title} (${project.tags.join(", ")})`,
        `  ${project.summary}`,
        "",
      ]),
  ];
  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Roshan_Varma_Resume.txt";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function Landing() {
  const featured = catalogItems.filter((item) => item.kind === "project");

  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <SiteHeader />

      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6">
        {/* ================= HERO ================= */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 z-[-1] h-[420px] w-[720px] max-w-full -translate-x-1/2 animate-drift rounded-full bg-primary/10 blur-[110px]" />
          <div className="bg-grid-overlay pointer-events-none absolute inset-x-0 -top-10 z-[-1] h-[380px]" />

          <div className="flex flex-col items-center text-center">
            <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-medium text-muted-foreground">
              <span className="pulse-dot size-1.5 rounded-full bg-emerald-400" />
              Available for data analyst roles & freelance engagements
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
              <span className="text-gradient">{profile.name}</span>
            </h1>
            <p className="mt-3 font-mono text-[13px] uppercase tracking-[0.2em] text-primary">
              {profile.role} · {profile.headline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I turn raw, messy datasets into KPI dashboards and decisions
              stakeholders can act on. SQL and Python do the digging; Power BI
              tells the story.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                className="gap-2 rounded-full"
                onClick={scrollToContact}
              >
                <MessagesSquare className="size-4" />
                Message me
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 rounded-full border-white/15 bg-white/5"
                onClick={downloadResume}
              >
                <Download className="size-4" />
                Download Resume
              </Button>
            </div>
          </div>

          {/* Key numbers strip */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => {
              const a = accentClasses[stat.accent];
              return (
                <div
                  key={stat.label}
                  className="glass-card glass-hover p-4 text-center"
                >
                  <div className={cn("font-display text-2xl font-bold", a.text)}>
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* ================= ABOUT / EXPERIENCE / EDUCATION ROW ================= */}
        <section className="mt-14 grid gap-4 lg:grid-cols-3" aria-label="Profile">
          {/* About */}
          <motion.div {...fadeUp} className="glass-card min-w-0 p-5">
            <SectionHeading
              eyebrow="About"
              title="How I work"
              icon={<CircleDot className="size-4 text-primary" />}
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>
            <div className="mt-4 space-y-3">
              {approach.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <div>
                    <p className="text-[13px] font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div {...fadeUp} className="glass-card min-w-0 p-5">
            <SectionHeading
              eyebrow="Experience"
              title="Where I've worked"
              icon={<Building2 className="size-4 text-primary" />}
            />
            <div className="mt-4 space-y-3">
              {experience.map((job) => (
                <Link
                  key={job.role}
                  to={catalogHref(job.role)}
                  className="block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-primary/30 hover:bg-white/[0.05]"
                >
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <p className="text-[13px] font-semibold text-foreground">
                      {job.role}
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {job.org} · {job.place}
                  </p>
                </Link>
              ))}
              <Link
                to="/work"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 px-4 py-2.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                View all experience
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div {...fadeUp} className="glass-card min-w-0 p-5">
            <SectionHeading
              eyebrow="Education"
              title="Academic background"
              icon={<GraduationCap className="size-4 text-primary" />}
            />
            <div className="mt-4 flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-400/10 text-emerald-300">
                <GraduationCap className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-foreground">
                  {education.degree}
                </p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  {education.school}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                  {education.period}
                </p>
                <div className="mt-3">
                  <div className="flex items-baseline justify-between text-[11px]">
                    <span className="text-muted-foreground">CGPA</span>
                    <span className="font-mono font-semibold text-emerald-300">
                      {education.cgpa}
                      <span className="text-[10px] text-muted-foreground">
                        /{education.cgpaMax}
                      </span>
                    </span>
                  </div>
                  <Progress value={education.cgpaPercent} className="mt-1 h-1.5" />
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/8 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Certifications
              </p>
              <div className="mt-2.5 space-y-2">
                {certifications.slice(0, 2).map((cert) => (
                  <Link
                    key={cert.title}
                    to={catalogHref(cert.title)}
                    className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 transition-colors hover:border-amber-300/30 hover:bg-white/[0.05]"
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-lg border",
                        cert.tint,
                      )}
                    >
                      <cert.icon className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium leading-snug text-foreground">
                        {cert.title}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </Link>
                ))}
                <Link
                  to="/work"
                  className="block px-1 text-[12px] font-medium text-primary hover:underline"
                >
                  + {certifications.length - 2} more certifications
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ================= TOOLKIT (full-width chip grid) ================= */}
        <motion.section {...fadeUp} className="glass-card mt-4 p-5 sm:p-6" aria-label="Toolkit">
          <SectionHeading
            eyebrow="Toolkit"
            title="What I reach for"
          />
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {toolkitTiles.map((tool) => (
              <div
                key={tool.label}
                className={cn(
                  "flex items-center justify-center gap-2.5 rounded-xl border px-3.5 py-3 transition-transform hover:scale-[1.03]",
                  tool.tint,
                )}
              >
                <tool.icon className="size-4 shrink-0" />
                <span className="whitespace-nowrap text-[13px] font-medium">
                  {tool.label}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ================= FEATURED PROJECTS ================= */}
        <motion.section {...fadeUp} className="mt-14" aria-label="Featured projects">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work"
          />
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <Link
                key={project.id}
                to={`/work/${project.id}`}
                className="glass-card glass-hover group flex min-w-0 flex-col p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </div>
                <ProjectVisual kind={projectVisualKindOf(project.id)} className="mt-4" />
                <p className="mt-3 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                  {project.highlights[0]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          {/* Wide card for the flagship analysis, like the layout sketch */}
          <Link
            to="/work/crypto-trader-sentiment"
            className="glass-card glass-hover group mt-4 flex min-w-0 flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <h3 className="font-display text-[15px] font-semibold tracking-tight text-foreground">
                Trader Performance × Market Sentiment
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                Python · Pandas · EDA · Financial Analytics
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-primary">
              Open case study
              <MoveRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <div className="mt-4 flex justify-center">
            <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5">
              <Link to="/work">
                Browse the full catalog
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </motion.section>

        {/* ================= CASE STUDIES ================= */}
        <motion.section {...fadeUp} className="mt-14" aria-label="Case studies">
          <SectionHeading
            eyebrow="Case Studies"
            title="Business Problem → Data → Analysis → Insight"
          />
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {caseStudies.map((study) => {
              const body = (
                <>
                  <h3 className="font-display text-[14px] font-semibold tracking-tight text-foreground">
                    {study.title}
                  </h3>
                  <dl className="mt-3 space-y-2.5 text-[12px] leading-relaxed">
                    <CaseStep label="Problem" text={study.problem} tone="text-rose-300" />
                    <CaseStep label="Data" text={study.data} tone="text-cyan-300" />
                    <CaseStep label="Analysis" text={study.analysis} tone="text-violet-300" />
                    <CaseStep label="Insight" text={study.insight} tone="text-emerald-300" />
                  </dl>
                </>
              );
              return study.href ? (
                <Link
                  key={study.title}
                  to={study.href}
                  className="glass-card glass-hover flex min-w-0 flex-col p-5"
                >
                  {body}
                </Link>
              ) : (
                <div key={study.title} className="glass-card flex min-w-0 flex-col p-5">
                  {body}
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* ================= CONTACT ================= */}
        <motion.div {...fadeUp} id="contact" className="mt-14 scroll-mt-24">
          <ContactCard />
        </motion.div>

        {/* ================= PUBLIC THREAD ================= */}
        <motion.section {...fadeUp} className="mt-4">
          <CommentsSection itemId="general" title="general discussion" />
        </motion.section>

        {/* ================= FOOTER ================= */}
        <footer className="mt-14 border-t border-white/5 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-sm font-semibold text-foreground">
                {profile.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {profile.role} · Ahmedabad, India · Open to relocation & remote
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={scrollToContact}
                className="hover:text-primary"
              >
                Contact
              </button>
              <span>·</span>
              {profile.github ? (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  GitHub
                </a>
              ) : (
                <span className="opacity-50">GitHub</span>
              )}
              <span>·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                LinkedIn
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={downloadResume}
                className="hover:text-primary"
              >
                Resume
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ---------------- helpers & shared bits ---------------- */

/** Maps a data entry title to its catalog detail route. */
function catalogHref(title: string) {
  const item = catalogItems.find((entry) => entry.title === title);
  return item ? `/work/${item.id}` : "/work";
}

/** Maps a project id to its decorative visual kind. */
function projectVisualKindOf(id: string): "orders" | "sentiment" | "nlp" {
  if (id.includes("crypto")) return "sentiment";
  if (id.includes("summar")) return "nlp";
  return "orders";
}

function SectionHeading({
  eyebrow,
  title,
  icon,
}: {
  eyebrow: string;
  title: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-0.5 font-display text-base font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>
      {icon && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-primary">
          {icon}
        </span>
      )}
    </div>
  );
}

function CaseStep({
  label,
  text,
  tone,
}: {
  label: string;
  text: string;
  tone: string;
}) {
  return (
    <div className="flex gap-2.5">
      <dt
        className={cn(
          "w-16 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider",
          tone,
        )}
      >
        {label}
      </dt>
      <dd className="min-w-0 text-muted-foreground">{text}</dd>
    </div>
  );
}
