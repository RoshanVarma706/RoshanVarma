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
                {item.github && (
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 w-full gap-2 rounded-xl border-white/12 bg-white/[0.04]"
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
