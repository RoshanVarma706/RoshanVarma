import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "convex/react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type CommentsSectionProps = {
  itemId: string;
  title: string;
  className?: string;
};

/** Discussion thread attached to a catalog item. Anyone can comment. */
export function CommentsSection({ itemId, title, className }: CommentsSectionProps) {
  const comments = useQuery(api.portfolio.listComments, { itemId });
  const addComment = useMutation(api.portfolio.addComment);
  const { user } = useAuth();

  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fallbackName =
    user?.name || user?.email?.split("@")[0] || "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      await addComment({
        itemId,
        author: author.trim() || fallbackName || "Anonymous visitor",
        body,
      });
      setBody("");
      toast.success("Comment posted");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not post your comment.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const count = comments?.length ?? 0;

  return (
    <section
      className={cn("glass-card p-5 sm:p-6", className)}
      aria-label={`Discussion about ${title}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-foreground">
          <MessageCircle className="size-4 text-primary" />
          Discussion
        </h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          {count} {count === 1 ? "comment" : "comments"}
        </span>
      </div>

      {/* Thread */}
      <div className="mt-4 space-y-3">
        {comments === undefined ? (
          <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Loading thread…
          </div>
        ) : count === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-6 text-center text-sm text-muted-foreground">
            No comments yet. Ask about the data, the stack, or how this was
            built — the thread is open.
          </p>
        ) : (
          comments.map((comment) => (
            <article
              key={comment._id}
              className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate text-[13px] font-semibold text-foreground">
                  {comment.author}
                </span>
                <time
                  className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted-foreground"
                  dateTime={new Date(comment._creationTime).toISOString()}
                >
                  {new Date(comment._creationTime).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {comment.body}
              </p>
            </article>
          ))
        )}
      </div>

      {/* Composer */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,240px)_1fr]">
          <Input
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder={
              fallbackName ? fallbackName : "Your name (optional)"
            }
            maxLength={80}
            className="border-white/12 bg-white/[0.04]"
            aria-label="Your name"
          />
          <div className="flex gap-2">
            <Textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Leave a comment…"
              rows={2}
              maxLength={2000}
              required
              className="min-h-10 flex-1 border-white/12 bg-white/[0.04]"
              aria-label="Your comment"
            />
            <Button
              type="submit"
              size="icon"
              disabled={submitting || body.trim().length < 2}
              className="mt-1 size-10 shrink-0 self-start rounded-full"
              aria-label="Post comment"
            >
              {submitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
