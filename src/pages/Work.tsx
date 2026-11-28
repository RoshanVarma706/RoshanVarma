import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ParticleField from "@/components/ParticleField";
import { ProjectChart } from "@/components/ProjectChart";
import { SiteHeader } from "@/components/SiteHeader";
import { cn } from "@/lib/utils";
import {
  catalogItems,
  catalogKindLabels,
  type CatalogItem,
  type CatalogKind,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderOpen, Github, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";

const KIND_FILTERS: Array<{ value: CatalogKind | "all"; label: string }> = [
  { value: "all", label: "Everything" },
  { value: "project", label: "Projects" },
  { value: "experience", label: "Experience" },
  { value: "certification", label: "Certificates" },
];

const KIND_CHIP_CLASSES: Record<CatalogKind, string> = {
  project: "border-cyan-300/25 bg-cyan-400/10 text-cyan-300",
  experience: "border-violet-300/25 bg-violet-400/10 text-violet-300",
  certification: "border-amber-300/25 bg-amber-400/10 text-amber-300",
};

export default function Work() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<CatalogKind | "all">("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = catalogItems.filter((item) => {
      if (kind !== "all" && item.kind !== kind) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.subtitle,
        item.summary,
        item.period,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    // Pinned entries lead every view, then latest first using the explicit
    // published date (fallback: the year parsed from period).
    return [...filtered].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return dateValueOf(b) - dateValueOf(a);
    });
  }, [query, kind]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: catalogItems.length };
    for (const item of catalogItems) {
      map[item.kind] = (map[item.kind] ?? 0) + 1;
    }
    return map;
  }, []);

  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
            Catalog
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The complete work index
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every project, role, and certification in one searchable place —{" "}
            {counts.all} entries, each with its own detail page, metrics, and
            open discussion thread.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, skill, tag, or year…"
              className="rounded-full border-white/15 bg-white/[0.04] pl-10"
              aria-label="Search the catalog"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {KIND_FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setKind(filter.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  kind === filter.value
                    ? "border-primary/40 bg-primary/15 text-primary"
                    : "border-white/12 bg-white/[0.04] text-muted-foreground hover:border-white/25 hover:text-foreground",
                )}
              >
                {filter.label}
                <span className="ml-1.5 font-mono text-[10px] opacity-70">
                  {counts[filter.value] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="glass-card mt-8 flex flex-col items-center px-6 py-14 text-center">
            <SearchX className="size-8 text-muted-foreground/60" />
            <p className="mt-3 font-display text-base font-semibold text-foreground">
              Nothing matches that search
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Try a broader keyword like &ldquo;Python&rdquo;, &ldquo;Power
              BI&rdquo;, or &ldquo;2025&rdquo; — or clear the filters to see all{" "}
              {counts.all} entries again.
            </p>
            <Button
              variant="outline"
              className="mt-5 rounded-full border-white/15 bg-white/5"
              onClick={() => {
                setQuery("");
                setKind("all");
              }}
            >
              Reset search
            </Button>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (
              <CatalogCard key={item.id} item={item} />
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
}

/** Sort key: ISO published date when present, else the year parsed from period. */
function dateValueOf(item: CatalogItem) {
  if (item.published) return new Date(item.published).getTime();
  const match = item.period.match(/\d{4}/);
  return match ? new Date(`${match[0]}-01-01`).getTime() : 0;
}

function CatalogCard({ item }: { item: CatalogItem }) {
  return (
    <Link
      to={`/work/${item.id}`}
      className="glass-card glass-hover group flex min-w-0 flex-col p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
              KIND_CHIP_CLASSES[item.kind],
            )}
          >
            {catalogKindLabels[item.kind]}
          </span>
          {item.live && (
            <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
              Live
            </span>
          )}
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      <h2 className="mt-3 font-display text-[15px] font-semibold leading-snug tracking-tight text-foreground">
        {item.title}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>

      {item.chart && (
        <div className="mt-3 overflow-hidden rounded-lg">
          <ProjectChart chart={item.chart} title={item.title} />
        </div>
      )}

      <p className="mt-3 line-clamp-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">
        {item.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-muted-foreground">
        <span className="font-mono">{item.period}</span>
        {item.github ? (
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-primary">
            <Github className="size-3.5" />
            View on GitHub
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-primary">
            <FolderOpen className="size-3.5" />
            Open detail page
          </span>
        )}
      </div>
    </Link>
  );
}
