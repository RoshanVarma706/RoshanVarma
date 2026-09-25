import { cn } from "@/lib/utils";
import type { ProjectVisualKind } from "@/data/portfolio";

const BAR_SETS: Record<ProjectVisualKind, { heights: number[]; classes: string }> = {
  orders: {
    heights: [34, 52, 44, 66, 58, 78, 62, 88, 74, 95, 68, 82],
    classes: "bg-cyan-400/60",
  },
  sentiment: {
    heights: [70, 42, 58, 30, 64, 38, 76, 50, 88, 46, 60, 34],
    classes: "bg-violet-400/60",
  },
  nlp: {
    heights: [95, 88, 90, 46, 42, 38, 30, 24, 18, 14, 10, 8],
    classes: "bg-amber-400/60",
  },
};

/** Compact, decorative bar visual that hints at each project's data shape. */
export function ProjectVisual({
  kind,
  className,
}: {
  kind: ProjectVisualKind;
  className?: string;
}) {
  const { heights, classes } = BAR_SETS[kind];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-16 items-end gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2",
        className,
      )}
    >
      {heights.map((h, i) => (
        <div
          key={i}
          style={{ height: `${h}%` }}
          className={cn("w-full rounded-sm", classes, i % 3 === 0 && "opacity-70")}
        />
      ))}
    </div>
  );
}
