import type { AccentKey } from "@/data/portfolio";

/** Tailwind class sets per accent. Kept as literals so Tailwind can see them. */
export const accentClasses: Record<
  AccentKey,
  { text: string; chip: string; bar: string; glow: string }
> = {
  cyan: {
    text: "text-cyan-300",
    chip: "border-cyan-300/25 bg-cyan-400/10 text-cyan-300",
    bar: "from-cyan-400/70 via-cyan-400/20",
    glow: "shadow-[0_0_36px_-12px_oklch(0.8_0.13_200/0.5)]",
  },
  amber: {
    text: "text-amber-300",
    chip: "border-amber-300/25 bg-amber-400/10 text-amber-300",
    bar: "from-amber-400/70 via-amber-400/20",
    glow: "shadow-[0_0_36px_-12px_oklch(0.82_0.13_85/0.5)]",
  },
  violet: {
    text: "text-violet-300",
    chip: "border-violet-300/25 bg-violet-400/10 text-violet-300",
    bar: "from-violet-400/70 via-violet-400/20",
    glow: "shadow-[0_0_36px_-12px_oklch(0.72_0.17_300/0.5)]",
  },
  emerald: {
    text: "text-emerald-300",
    chip: "border-emerald-300/25 bg-emerald-400/10 text-emerald-300",
    bar: "from-emerald-400/70 via-emerald-400/20",
    glow: "shadow-[0_0_36px_-12px_oklch(0.75_0.15_160/0.5)]",
  },
};
