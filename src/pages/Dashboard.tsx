import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { useShortlist } from "@/hooks/use-shortlist";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CommentsSection } from "@/components/CommentsSection";
import ParticleField from "@/components/ParticleField";
import { SiteHeader } from "@/components/SiteHeader";
import {
  catalogItems,
  catalogKindLabels,
  profile,
} from "@/data/portfolio";
import { useMutation, useQuery } from "convex/react";
import {
  ArrowUpRight,
  Inbox,
  MessageSquare,
  MessageSquarePlus,
  MessagesSquare,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const myMessages = useQuery(api.portfolio.listMyMessages);
  const publicMessages = useQuery(api.portfolio.listMessages);
  const allComments = useQuery(api.portfolio.listAllComments);
  const sendMessage = useMutation(api.portfolio.sendMessage);

  const shortlist = useShortlist();

  const [threadOpen, setThreadOpen] = useState(false);

  // Signed-in visitors only ever see their own thread in the compose panel.
  useEffect(() => {
    if (user) setThreadOpen(false);
  }, [user?._id]);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const displayName =
    user?.name || user?.email?.split("@")[0] || "there";

  const savedItems = catalogItems.filter((item) =>
    shortlist.ids.includes(item.id),
  );

  const publicThread = (publicMessages ?? [])
    .filter(
      (message) =>
        !myMessages?.some((mine) => mine._id === message._id),
    )
    .slice(0, 6);

  const myComments = (allComments ?? [])
    .filter((comment) => comment.userId === user?._id)
    .slice(0, 5);

  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <SiteHeader />

      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6">
        {/* Greeting row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
              Personal dashboard
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground">
              Welcome back, {displayName}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Your notes to Roshan, your comments across the catalog, and your
              saved shortlist — all in one place.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="self-start gap-2 rounded-full border-white/15 bg-white/5"
            onClick={handleSignOut}
          >
            <UserRound className="size-4" />
            Sign out
          </Button>
        </div>

        {/* Quick tiles */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Inbox className="size-4 text-primary" />
              <span className="text-[11px] font-medium uppercase tracking-wide">
                Messages sent
              </span>
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-foreground">
              {myMessages === undefined ? "—" : myMessages.length}
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MessageSquare className="size-4 text-violet-300" />
              <span className="text-[11px] font-medium uppercase tracking-wide">
                Comments posted
              </span>
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-foreground">
              {allComments === undefined ? "—" : myComments.length}
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="size-4 text-amber-300" />
              <span className="text-[11px] font-medium uppercase tracking-wide">
                Shortlisted
              </span>
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-foreground">
              {savedItems.length}
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MessagesSquare className="size-4 text-emerald-300" />
              <span className="text-[11px] font-medium uppercase tracking-wide">
                Reply time
              </span>
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-foreground">
              &lt; 1 day
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* LEFT: message thread */}
          <section className="glass-card min-w-0 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                  Your messages
                </h2>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  Every note you&rsquo;ve sent from this account, newest first.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="gap-1.5 rounded-full border-white/15 bg-white/5"
                onClick={() => setThreadOpen((open) => !open)}
              >
                <MessageSquarePlus className="size-3.5" />
                {threadOpen ? "Close" : "New message"}
              </Button>
            </div>

            {threadOpen && (
              <form
                className="mt-4 space-y-3 rounded-xl border border-primary/25 bg-primary/[0.06] p-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  const data = new FormData(form);
                  const body = String(data.get("body") ?? "").trim();
                  const subject = String(data.get("subject") ?? "").trim();
                  if (body.length < 10) {
                    toast.error("Message must be at least 10 characters.");
                    return;
                  }
                  if (!user?.email) {
                    toast.error("Your account has no email on file.");
                    return;
                  }
                  try {
                    await sendMessage({
                      name: user.name || user.email.split("@")[0],
                      email: user.email,
                      subject: subject || undefined,
                      body,
                    });
                    toast.success("Message sent");
                    form.reset();
                    setThreadOpen(false);
                  } catch (error) {
                    toast.error(
                      error instanceof Error
                        ? error.message
                        : "Could not send your message.",
                    );
                  }
                }}
              >
                <input
                  name="subject"
                  placeholder="Subject (optional)"
                  maxLength={120}
                  className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/70"
                />
                <textarea
                  name="body"
                  placeholder="Write your message…"
                  rows={3}
                  maxLength={2000}
                  className="w-full resize-y rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/70"
                />
                <div className="flex justify-end">
                  <Button type="submit" size="sm" className="gap-1.5 rounded-full">
                    <MessageSquarePlus className="size-3.5" />
                    Send
                  </Button>
                </div>
              </form>
            )}

            <div className="mt-4 space-y-3">
              {myMessages === undefined ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Loading your messages…
                </p>
              ) : myMessages.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/15 px-4 py-10 text-center">
                  <Inbox className="mx-auto size-7 text-muted-foreground/60" />
                  <p className="mt-3 text-sm font-medium text-foreground">
                    No messages yet
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-[13px] text-muted-foreground">
                    Say hello, ask about availability, or request a portfolio
                    walkthrough — your thread lives here after you send it.
                  </p>
                  <Button
                    size="sm"
                    className="mt-4 rounded-full"
                    onClick={() => setThreadOpen(true)}
                  >
                    Write the first one
                  </Button>
                </div>
              ) : (
                myMessages.map((message) => (
                  <article
                    key={message._id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-[13px] font-semibold text-foreground">
                        {message.subject || "Direct message"}
                      </p>
                      <time className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                        {new Date(message._creationTime).toLocaleDateString(
                          undefined,
                          { month: "short", day: "numeric" },
                        )}
                      </time>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                      {message.body}
                    </p>
                  </article>
                ))
              )}
            </div>

            {/* Public activity peek */}
            {publicThread.length > 0 && (
              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Recent notes from other visitors
                </p>
                <div className="mt-3 space-y-2">
                  {publicThread.map((message) => (
                    <div
                      key={message._id}
                      className="rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5"
                    >
                      <p className="truncate text-[12px] font-medium text-foreground/90">
                        {message.name}
                        {message.subject ? ` · ${message.subject}` : ""}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[12px] text-muted-foreground">
                        {message.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* RIGHT: shortlist */}
          <section className="glass-card min-w-0 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                  Recruiter shortlist
                </h2>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  Saved items from the catalog, ready for your next screen.
                </p>
              </div>
              {savedItems.length > 0 && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="gap-1.5 rounded-full text-muted-foreground"
                  onClick={() => {
                    shortlist.clear();
                    toast.success("Shortlist cleared");
                  }}
                >
                  <Trash2 className="size-3.5" />
                  Clear
                </Button>
              )}
            </div>

            {savedItems.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-10 text-center">
                <Sparkles className="mx-auto size-7 text-muted-foreground/60" />
                <p className="mt-3 text-sm font-medium text-foreground">
                  Nothing saved yet
                </p>
                <p className="mx-auto mt-1 max-w-xs text-[13px] text-muted-foreground">
                  Tap the star on any project, role, or certificate in the
                  catalog and it will wait for you here.
                </p>
                <Button
                  asChild
                  size="sm"
                  className="mt-4 rounded-full"
                >
                  <Link to="/work">Browse the catalog</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {savedItems.map((item) => (
                  <ShortlistRow
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    kind={item.kind}
                    onRemove={() => {
                      shortlist.remove(item.id);
                      toast.success("Removed from shortlist");
                    }}
                  />
                ))}
                <Button
                  asChild
                  variant="outline"
                  className="mt-1 w-full gap-2 rounded-full border-white/15 bg-white/5"
                >
                  <Link to="/work">
                    Keep browsing
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            )}
          </section>
        </div>

        {/* My comments across the catalog */}
        <section className="glass-card mt-4 p-5 sm:p-6">
          <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
            Comments you&rsquo;ve posted
          </h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Everything you&rsquo;ve asked or noted on detail pages, newest
            first.
          </p>
          <div className="mt-4 space-y-3">
            {allComments === undefined ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Loading your comments…
              </p>
            ) : myComments.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-muted-foreground">
                You haven&rsquo;t commented yet. Open any{" "}
                <Link to="/work" className="text-primary hover:underline">
                  detail page
                </Link>{" "}
                and join the discussion — questions about the data are welcome.
              </p>
            ) : (
              myComments.map((comment) => {
                const item = catalogItems.find(
                  (entry) => entry.id === comment.itemId,
                );
                return (
                  <article
                    key={comment._id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      {item ? (
                        <Link
                          to={`/work/${item.id}`}
                          className="truncate text-[13px] font-semibold text-foreground hover:text-primary"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        <span className="truncate text-[13px] font-semibold text-foreground">
                          {comment.itemId === "general"
                            ? "General discussion"
                            : comment.itemId}
                        </span>
                      )}
                      <time className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                        {new Date(comment._creationTime).toLocaleDateString(
                          undefined,
                          { month: "short", day: "numeric" },
                        )}
                      </time>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                      {comment.body}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function ShortlistRow({
  id,
  title,
  kind,
  onRemove,
}: {
  id: string;
  title: string;
  kind: keyof typeof catalogKindLabels;
  onRemove: () => void;
}) {
  const accent = accentClasses[kind === "project" ? "cyan" : kind === "certification" ? "amber" : "violet"];
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
      <span className={cn("size-2 shrink-0 rounded-full", accent.text.replace("text-", "bg-"))} />
      <Link
        to={`/work/${id}`}
        className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground hover:text-primary"
      >
        {title}
      </Link>
      <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted-foreground sm:inline">
        {catalogKindLabels[kind]}
      </span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${title} from shortlist`}
        className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-destructive"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
