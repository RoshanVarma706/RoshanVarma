import { Toaster } from "@/components/ui/sonner";
import { RequireAuth } from "@/components/RequireAuth";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import React, { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

// Lazy load route components for better code splitting
const Landing = lazy(() => import("./pages/Landing.tsx"));
const AuthPage = lazy(() => import("./pages/Auth.tsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const Work = lazy(() => import("./pages/Work.tsx"));
const WorkDetail = lazy(() => import("./pages/WorkDetail.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const CONVEX_URL = import.meta.env.VITE_CONVEX_URL as string | undefined;

// A missing backend URL would otherwise surface as a blank page (nothing can
// mount, so even the error boundary never runs). Render an actionable screen
// instead of throwing at module level.
function SetupError() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold">Setup incomplete</p>
        <p className="mt-2 break-words text-xs text-muted-foreground">
          VITE_CONVEX_URL is not set. Add it to .env.local (dev) or your
          hosting provider&apos;s environment variables (production), then
          redeploy. See README.md.
        </p>
      </div>
    </div>
  );
}

const convex = CONVEX_URL ? new ConvexReactClient(CONVEX_URL) : null;

// Simple loading fallback for route transitions
function RouteLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

/** Last-resort error boundary so runtime errors never leave a blank page. */
class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: "" };
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || "Unknown runtime error" };
  }
  componentDidCatch(err: Error) {
    console.error("Root crash:", err);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
          <div className="max-w-lg text-center">
            <p className="text-sm font-semibold">Something went wrong</p>
            <p className="mt-2 break-words text-xs text-muted-foreground">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootContent = convex ? (
  <ConvexAuthProvider client={convex}>
    <BrowserRouter>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:itemId" element={<WorkDetail />} />
          <Route
            path="/auth"
            element={<AuthPage redirectAfterAuth="/dashboard" />}
          />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
    <Toaster />
  </ConvexAuthProvider>
) : (
  <SetupError />
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootErrorBoundary>{rootContent}</RootErrorBoundary>
  </StrictMode>,
);
