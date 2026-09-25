import ParticleField from "@/components/ParticleField";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, SearchX } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <SiteHeader />

      <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="glass-card w-full max-w-md p-8"
        >
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <SearchX className="size-5 text-muted-foreground" />
          </div>
          <p className="mt-5 font-mono text-5xl font-bold text-gradient">404</p>
          <h1 className="mt-2 font-display text-lg font-semibold tracking-tight text-foreground">
            This record doesn&rsquo;t exist
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The page or catalog entry you asked for isn&rsquo;t in the dataset.
            Head back to the overview or browse the full work index.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Button asChild className="rounded-full">
              <Link to="/">
                <ArrowLeft className="size-4" />
                Back to overview
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/15 bg-white/5"
            >
              <Link to="/work">Browse the catalog</Link>
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
