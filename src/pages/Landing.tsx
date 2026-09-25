import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  catalogItems,
  certifications,
  education,
  experience,
  profile,
  skillGroups,
  stats,
  toolkitTiles,
  type CatalogItem,
} from "@/data/portfolio";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CircleDot,
  GraduationCap,
  MessagesSquare,
  Search,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [skillQuery, setSkillQuery] = useState("");

  const featured = catalogItems.filter((item) => item.kind === "project");

  // Live skill filter — searching narrows chips across all four groups.
  const visibleSkillGroups = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    if (!q) return skillGroups;
    return skillGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  }, [skillQuery]);

  // Spotlight: catalog items whose title, summary, or tags match the query.
  const spotlightResults = useMemo<CatalogItem[]>(() => {
    const q = skillQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return catalogItems.filter((item) =>
      [item.title, item.summary, ...item.tags]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [skillQuery]);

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
          {/* Radial light + grid overlays */}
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
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A data analyst who turns raw, messy datasets into KPI dashboards
              and decisions stakeholders can act on. SQL and Python do the
              digging; Power BI tells the story.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                className="gap-2 rounded-full"
                onClick={() => navigate("/work")}
              >
                Explore the work
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 rounded-full border-white/15 bg-white/5"
                onClick={scrollToContact}
              >
                <MessagesSquare className="size-4" />
                Message me
              </Button>
              {!isAuthenticated && (
                <Button
                  size="lg"
                  variant="ghost"
                  className="gap-2 rounded-full text-muted-foreground"
                  onClick={() => navigate("/auth?returnTo=%2Fdashboard")}
                >
                  Recruiters: build your shortlist
                </Button>
              )}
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

        {/* ================= BENTO GRID ================= */}
        <section id="overview" className="mt-14" aria-label="Portfolio overview">
          <div className="bento-xl">
            {/* ---------- Toolkit ---------- */}
            <motion.div {...fadeUp} className="glass-card flex min-w-0 flex-col p-5 xl:[grid-area:toolkit]">
              <SectionHeading
                eyebrow="Toolkit"
                title="What I reach for"
                icon={<Sparkles className="size-4 text-primary" />}
              />
              <div className="mt-4 flex flex-1 flex-wrap content-center gap-2.5">
                {toolkitTiles.map((tool) => (
                  <div
                    key={tool.label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-transform hover:scale-[1.03]",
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
            </motion.div>

            {/* ---------- About ---------- */}
            <motion.div {...fadeUp} className="glass-card min-w-0 p-5 xl:[grid-area:about]">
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

            {/* ---------- Experience ---------- */}
            <motion.div {...fadeUp} className="glass-card min-w-0 p-5 xl:[grid-area:experience]">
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
              </div>
            </motion.div>            {/* ---------- Credentials ---------- */}
            <motion.div {...fadeUp} className="glass-card min-w-0 p-5 xl:[grid-area:credentials]">
              <SectionHeading
                eyebrow="Credentials"
                title="Certifications"
                icon={<BadgeCheck className="size-4 text-primary" />}
              />
              <div className="mt-4 space-y-2.5">
                {certifications.map((cert) => (
                  <Link
                    key={cert.title}
                    to={catalogHref(cert.title)}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-amber-300/30 hover:bg-white/[0.05]"
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-lg border",
                        cert.tint,
                      )}
                    >
                      <cert.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium leading-snug text-foreground">
                        {cert.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* ---------- Education ---------- */}
            <motion.div {...fadeUp} className="glass-card min-w-0 p-5 xl:[grid-area:education]">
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
            </motion.div>

            {/* ---------- Projects ---------- */}
            <motion.div {...fadeUp} className="glass-card min-w-0 p-5 xl:[grid-area:projects]">
              <SectionHeading
                eyebrow="Projects"
                title="Selected work"
                icon={<ArrowUpRight className="size-4 text-primary" />}
              />
              <div className="mt-4 space-y-3">
                {featured.map((project) => (
                  <Link
                    key={project.id}
                    to={`/work/${project.id}`}
                    className="group block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-[13px] font-semibold text-foreground">
                        {project.title}
                      </p>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                    </div>
                    <ProjectVisual kind={projectVisualKindOf(project.id)} className="mt-3" />
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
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
                <Link
                  to="/work"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 px-4 py-2.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Browse the full catalog
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= SKILLS + CONTACT ================= */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {/* ---------- Skills with search ---------- */}
          <motion.div {...fadeUp} className="glass-card min-w-0 p-5 sm:p-6">
            <SectionHeading
              eyebrow="Skills"
              title="Search the full stack"
              icon={<Search className="size-4 text-primary" />}
            />
            <p className="mt-2 text-[13px] text-muted-foreground">
              Filter by keyword — try &ldquo;window&rdquo; or
              &ldquo;churn&rdquo;. Relevant projects surface as you type.
            </p>
            <div className="relative mt-4">
              <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={skillQuery}
                onChange={(event) => setSkillQuery(event.target.value)}
                placeholder="Search skills, methods, tools…"
                className="rounded-full border-white/15 bg-white/[0.04] pl-10"
                aria-label="Search skills"
              />
            </div>

            {/* Spotlight matches across the whole catalog */}
            {spotlightResults.length > 0 && (
              <div className="mt-3 rounded-xl border border-primary/20 bg-primary/[0.06] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                  Matching work
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {spotlightResults.slice(0, 4).map((item) => (
                    <Link
                      key={item.id}
                      to={`/work/${item.id}`}
                      className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[12px] font-medium text-foreground transition-colors hover:bg-primary/20"
                    >
                      {item.title.length > 34
                        ? item.title.slice(0, 34) + "…"
                        : item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 space-y-5">
              {visibleSkillGroups.map((group) => (
                <div key={group.name}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.name}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[12px] text-foreground/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {visibleSkillGroups.length === 0 && (
                <p className="rounded-xl border border-dashed border-white/15 px-4 py-6 text-center text-sm text-muted-foreground">
                  No skills match &ldquo;{skillQuery}&rdquo; — but the closest
                  projects might. See the matches above.
                </p>
              )}
            </div>
          </motion.div>

          {/* ---------- Contact ---------- */}
          <motion.div {...fadeUp} id="contact" className="min-w-0 scroll-mt-24">
            <ContactCard />
          </motion.div>
        </div>

        {/* ================= PUBLIC THREAD ================= */}
        <motion.section {...fadeUp} className="mt-4">
          <CommentsSection itemId="general" title="general discussion" />
        </motion.section>

        {/* ================= FOOTER ================= */}
        <footer className="mt-14 border-t border-white/5 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-sm font-semibold text-foreground">
                Roshan&rsquo;s Data Dashboard
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {profile.name} · {profile.role} · Ahmedabad, India · Open to
                relocation & remote
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link to="/work" className="hover:text-primary">
                Work
              </Link>
              <span>·</span>
              <Link to="/dashboard" className="hover:text-primary">
                Dashboard
              </Link>
              <span>·</span>
              <a href={`mailto:${profile.email}`} className="hover:text-primary">
                {profile.email}
              </a>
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
        <span className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-primary">
          {icon}
        </span>
      )}
    </div>
  );
}
