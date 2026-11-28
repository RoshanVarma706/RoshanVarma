import { Button } from "@/components/ui/button";
import { CommentsSection } from "@/components/CommentsSection";
import ParticleField from "@/components/ParticleField";
import { ProjectChart } from "@/components/ProjectChart";
import { SiteHeader } from "@/components/SiteHeader";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/utils";
import {
  catalogItems,
  catalogKindLabels,
  getCatalogItem,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  FolderGit2,
  Gauge,
  Github,
  TrendingUp,
  Layers,
  Activity,
  GitBranch,
  Sparkles,
  Leaf,
  Search,
  Tablet,
  BarChart3,
  AlertTriangle,
  ExternalLink as ExternalLinkIcon,
} from "lucide-react";
import { Link, useParams } from "react-router";
import NotFound from "./NotFound";

const KIND_ICON_CLASSES: Record<
  string,
  { icon: typeof FolderGit2; chip: string }
> = {
  project: { icon: FolderGit2, chip: "border-cyan-300/25 bg-cyan-400/10 text-cyan-300" },
  experience: { icon: Briefcase, chip: "border-violet-300/25 bg-violet-400/10 text-violet-300" },
  certification: { icon: Award, chip: "border-amber-300/25 bg-amber-400/10 text-amber-300" },
};

const KIND_PLURAL: Record<string, string> = {
  project: "projects",
  experience: "roles",
  certification: "certifications",
};

export default function WorkDetail() {
  const { itemId } = useParams<{ itemId: string }>();
  const item = getCatalogItem(itemId);

  if (!item) {
    return <NotFound />;
  }

  // InfraRisk AI: dark construction-themed dashboard layout
  if (item.id === "infrarisk-ai") {
    return <InfraRiskDashboard item={item} />;
  }

  const accent = accentClasses[item.accent];
  const kindMeta = KIND_ICON_CLASSES[item.kind];
  const KindIcon = kindMeta.icon;
  const related = catalogItems
    .filter((other) => other.id !== item.id && other.kind === item.kind)
    .slice(0, 2);
  const nextItem =
    catalogItems[
      (catalogItems.findIndex((entry) => entry.id === item.id) + 1) %
        catalogItems.length
    ];

  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {/* Breadcrumb + kind chip */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              All work
            </Link>
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                kindMeta.chip,
              )}
            >
              {catalogKindLabels[item.kind]}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {item.period}
            </span>
          </div>

          {/* Title block */}
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{item.subtitle}</p>

          {/* Metric tiles */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {item.metrics.map((metric) => (
              <div key={metric.label} className="glass-card glass-hover p-4">
                <div
                  className={cn(
                    "font-display text-2xl font-bold",
                    accent.text,
                  )}
                >
                  {metric.value}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-muted-foreground">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            {/* Main column */}
            <div className="min-w-0 space-y-4">
              <section className="glass-card p-6">
                <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                  Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.overview}
                </p>
                {item.chart && (
                  <div className="mt-5 max-w-md overflow-hidden rounded-xl">
                    <ProjectChart chart={item.chart} title={item.title} />
                  </div>
                )}
              </section>

              <section className="glass-card p-6">
                <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                  Highlights
                </h2>
                <ul className="mt-3 space-y-3">
                  {item.highlights.map((point, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="text-[13px] leading-relaxed text-muted-foreground">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <CommentsSection itemId={item.id} title={item.title} />
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <section className="glass-card p-5">
                <h2 className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-foreground">
                  <Gauge className="size-4 text-primary" />
                  Stack & keywords
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[12px] text-foreground/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.live && (
                  <Button
                    asChild
                    className="mt-4 w-full gap-2 rounded-xl border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
                  >
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLinkIcon className="size-4" />
                      Open live app
                    </a>
                  </Button>
                )}
                {item.github && (
                  <Button
                    asChild
                    variant="outline"
                    className={cn(
                      "w-full gap-2 rounded-xl border-white/12 bg-white/[0.04]",
                      item.live ? "mt-2" : "mt-4",
                    )}
                  >
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="size-4" />
                      View source on GitHub
                    </a>
                  </Button>
                )}
              </section>

              {related.length > 0 && (
                <section className="glass-card p-5">
                  <h2 className="font-display text-sm font-semibold tracking-tight text-foreground">
                    More {KIND_PLURAL[item.kind]}
                  </h2>
                  <div className="mt-3 space-y-2">
                    {related.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/work/${rel.id}`}
                        className="block rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-primary/30 hover:bg-white/[0.05]"
                      >
                        <p className="line-clamp-1 text-[13px] font-medium text-foreground">
                          {rel.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {rel.period}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <section className="glass-card p-5">
                <h2 className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-foreground">
                  <KindIcon className="size-4 text-primary" />
                  Keep reading
                </h2>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  Curious how this fits the bigger picture?
                </p>
                <div className="mt-3 space-y-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start gap-2 rounded-xl border-white/12 bg-white/[0.04]"
                  >
                    <Link to="/work">
                      <ArrowLeft className="size-4" />
                      Back to the catalog
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start gap-2 rounded-xl border-white/12 bg-white/[0.04]"
                  >
                    <Link to={`/work/${nextItem.id}`}>
                      <ArrowUpRight className="size-4" />
                      Next: {nextItem.title.slice(0, 26)}…
                    </Link>
                  </Button>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* InfraRisk AI — dedicated dashboard page                            */
/* ------------------------------------------------------------------ */

function InfraRiskDashboard({ item }: { item: NonNullable<ReturnType<typeof getCatalogItem>> }) {
  return (
    <div className="relative min-h-screen bg-[#0a0e14]">
      {/* Particle field in dark tint */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/15 via-transparent to-transparent" />
      <ParticleField />
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {/* Top nav pills — mirrors the Streamlit sidebar */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: "Overview", icon: BarChart3 },
              { label: "Risk Analysis", icon: AlertTriangle },
              { label: "Model Insights", icon: Search },
              { label: "Predict", icon: Sparkles },
              { label: "Root Cause", icon: Leaf },
            ].map((tab: { label: string; icon: typeof BarChart3 }) => (
              <button
                key={tab.label}
                type="button"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors",
                  "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
                )}
              >
                <tab.icon className="size-3.5" />
                {tab.label}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <GitBranch className="size-3.5" />
                GitHub
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <Sparkles className="size-3.5" />
                Models
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/5">
              <Layers className="size-5 text-cyan-300" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-cyan-400">
                Predictive Analytics
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                InfraRisk AI
              </h1>
            </div>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            End-to-end infrastructure project delay prediction system
          </p>

          {/* Metric row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {item.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-foreground">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Two-column dashboard */}
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {/* Risk score distribution */}
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                <TrendingUp className="size-4 text-cyan-300" />
                Risk Score Distribution
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Histogram of portfolio risk scores across 750 projects
              </p>
              <div className="mt-4 max-w-sm">
                <ProjectChart
                  chart={{
                    kind: "trend",
                    xLabels: ["0", "20", "40", "60", "80", "100"],
                    values: [
                      { y: 120, mark: false },
                      { y: 280, mark: false },
                      { y: 210, mark: false },
                      { y: 95, mark: false },
                      { y: 35, mark: false },
                      { y: 10, mark: true },
                    ],
                  }}
                  title="Risk distribution"
                />
              </div>
            </div>

            {/* Risk tier breakdown */}
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                <Layers className="size-4 text-cyan-300" />
                Risk Tier Breakdown
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                89.6% Medium · 9.73% High · 0.67% Low
              </p>
              <div className="mt-4 flex items-center gap-6">
                <div className="flex aspect-square size-24 items-center justify-center rounded-full">
                  <div className="flex h-full w-full items-center">
                    {/* Medium 89.6% */}
                    <div
                      className="h-full rounded-full bg-yellow-500/80"
                      style={{ width: "89.6%" }}
                    />
                    {/* High 9.73% */}
                    <div
                      className="h-full rounded-full bg-orange-500/80"
                      style={{ width: "9.73%" }}
                    />
                    {/* Low 0.67% */}
                    <div
                      className="h-full rounded-full bg-emerald-500/80"
                      style={{ width: "0.67%" }}
                    />
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <span className="text-muted-foreground">Medium</span>
                    <span className="ml-auto font-mono text-foreground">89.6%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-orange-500/80" />
                    <span className="text-muted-foreground">High</span>
                    <span className="ml-auto font-mono text-foreground">9.73%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                    <span className="text-muted-foreground">Low</span>
                    <span className="ml-auto font-mono text-foreground">0.67%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom cards: model stack + approach */}
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <Activity className="size-4 text-cyan-300" />
                <h3 className="font-display text-sm font-semibold">Models</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                XGBoost · LightGBM — gradient-boosted ensembles tuned for tabular infrastructure data
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <Search className="size-4 text-cyan-300" />
                <h3 className="font-display text-sm font-semibold">Explainability</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                SHAP · LIME — every prediction is explainable, not a black-box score
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-cyan-300" />
                <h3 className="font-display text-sm font-semibold">Imbalance Handling</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                SMOTE · Class Weights — rare delay events are still caught, not ignored
              </p>
            </div>
          </div>

          {/* End-to-end flow mini-section */}
          <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
            <div className="flex items-center gap-2">
              <Tablet className="size-4 text-cyan-300" />
              <h3 className="font-display text-sm font-semibold text-foreground">Deployed dashboard</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              A live Streamlit application brings the model to stakeholders: upload project data, score risk in real time, and export risk reports. Each project's drivers are surfaced through SHAP values, so intervention teams can act on causes rather than symptoms.
            </p>
            <div className="mt-4 flex gap-3">
              <Button
                asChild
                className="rounded-full border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20"
              >
                <a
                  href="https://project-delay-predictive-system.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLinkIcon className="size-4" />
                  Open live dashboard
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground"
              >
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4" />
                  View source
                </a>
              </Button>
            </div>
          </div>

          {/* Backlog card */}
          <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
              <GitBranch className="size-4 text-cyan-300" />
              Pipeline & backlog
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {[
                "XGBoost + LightGBM ensemble over 750+ labeled infrastructure projects",
                "SHAP/LIME explainability for every individual prediction",
                "SMOTE oversampling + class-weight balancing for skewed delay labels",
                "Streamlit dashboard with portfolio overview, per-project drill-down, and export",
                "Ongoing: expand to real-time feeds and multi-region transfer learning",
              ].map((point, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-0.5 shrink-0 rounded-full bg-cyan-400/10 px-1.5 py-0.5 text-[10px] font-mono text-cyan-300">
                    {i + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/10 bg-white/[0.04]"
            >
              <Link to="/work">
                <ArrowLeft className="size-4" />
                Back to catalog
              </Link>
            </Button>
            <Button
              asChild
              className="rounded-full border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20"
            >
              <a
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="size-4" />
                GitHub source
              </a>
            </Button>
          </div>

          {/* Live streamtick decoration */}
          <div className="mt-10 overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
              <TrendingUp className="size-4 text-cyan-300" />
              Real-time risk feed (demo)
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Simulated live scoring of incoming project updates — representative of the deployed dashboard's watchlist view.
            </p>
            <div className="mt-4 space-y-2">
              {[
                { name: "NH-44 Expressway — Segment 12", score: "87", tier: "High" },
                { name: "Mumbai Coastal Road — Land parcel B", score: "64", tier: "Medium" },
                { name: "Chennai Metro Phase 2 — Station 18", score: "41", tier: "Low" },
                { name: "Delhi-Meerut RRTS — Corridor 3", score: "78", tier: "High" },
                { name: "Hyderabad Outer Ring Road — Link 5", score: "53", tier: "Medium" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2"
                >
                  <span className="text-sm text-foreground">{row.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-medium text-foreground">
                      {row.score}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                        row.tier === "High"
                          ? "border-orange-400/30 bg-orange-400/10 text-orange-300"
                          : row.tier === "Medium"
                          ? "border-yellow-400/30 bg-yellow-400/10 text-yellow-300"
                          : "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
                      )}
                    >
                      {row.tier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[10px] font-mono text-muted-foreground">
              Live scoring · XGBoost ensemble · last updated just now
            </div>
          </div>

          {/* Highlight list */}
          <section className="mt-6 glass-card p-6">
            <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
              Highlights
            </h2>
            <ul className="mt-3 space-y-3">
              {item.highlights.map((point, index) => (
                <li key={index} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span className="text-[13px] leading-relaxed text-muted-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <CommentsSection itemId={item.id} title={item.title} />
        </motion.div>
      </main>
    </div>
  );
}

