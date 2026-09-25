import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { LayoutDashboard, MessagesSquare } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";

const baseNavItems = [
  { to: "/", label: "Overview" },
  { to: "/work", label: "Work" },
] as const;

export function SiteHeader() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Dashboard is only offered to signed-in visitors, so the nav never
  // dead-ends on a sign-in prompt.
  const navItems = isLoading
    ? [...baseNavItems]
    : isAuthenticated
      ? [...baseNavItems, { to: "/dashboard", label: "Dashboard" } as const]
      : [...baseNavItems];

  // Smooth-scroll to the contact card when arriving via /#contact.
  useEffect(() => {
    if (location.pathname === "/" && location.hash === "#contact") {
      const timer = setTimeout(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const handleContact = () => {
    if (location.pathname === "/") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      navigate("/#contact");
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-navy-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5"
          aria-label="Back to overview"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-display text-sm font-bold text-primary shadow-[0_0_18px_-6px_oklch(0.85_0.125_200/0.7)]">
            R
          </span>
          <span className="truncate font-display text-sm font-semibold tracking-tight text-foreground">
            Roshan&rsquo;s Data Dashboard
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {navItems.map((item) => {
            const active =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handleContact}
            className="gap-1.5 rounded-full"
          >
            <MessagesSquare className="size-3.5" />
            Get in touch
          </Button>
          {!isLoading && isAuthenticated && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden gap-1.5 rounded-full border-white/15 bg-white/5 sm:inline-flex"
            >
              <Link to="/dashboard">
                <LayoutDashboard className="size-3.5" />
                My dashboard
              </Link>
            </Button>
          )}
          {!isLoading && !isAuthenticated && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden gap-1.5 rounded-full border-white/15 bg-white/5 sm:inline-flex"
            >
              <Link to="/auth?returnTo=%2Fdashboard">
                <LayoutDashboard className="size-3.5" />
                Sign in
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
