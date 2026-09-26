import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAction, useMutation, useQuery } from "convex/react";
import {
  CalendarClock,
  CloudOff,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

const inputClasses =
  "border-white/12 bg-white/[0.04] placeholder:text-muted-foreground/70";

/** "Message me" card — signs nothing in, stores the note in Convex. */
export function ContactCard() {
  const sendMessage = useMutation(api.portfolio.sendMessage);
  const sendEmail = useAction(api.emails.sendContactNotification);
  // Health check: `undefined` while connecting, "pong" when reachable.
  // The mutation and action hooks re-resolve api.* after codegen, so the
  // generated api object already includes ping.
  const ping = useQuery(api.portfolio.ping, {});
  const convexDown = ping === undefined ? "connecting" : ping !== "pong" ? "down" : "ok";
  const { user } = useAuth();

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill for signed-in visitors so they only write the message itself.
  const name = user?.name ?? "";
  const email = user?.email ?? "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const senderName = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    setSubmitting(true);
    const payload = {
      name: senderName,
      email: senderEmail,
      subject: subject || undefined,
      body,
    };
    // Never let a dead connection spin the button forever: if the store
    // mutation hasn't resolved in 12s, surface a clear failure instead.
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              "Can't reach the server. Check your connection and try again — your message was not sent.",
            ),
          ),
        12_000,
      ),
    );
    try {
      // 1. Store the message — resolves in milliseconds when healthy.
      await Promise.race([sendMessage(payload), timeout]);
      // 2. Fire the email notification without waiting for it. The success
      //    toast shows immediately, so the UX never blocks on the mail
      //    provider; mail failures are logged server-side and the message is
      //    still in the dashboard, never surfaced as an error to recruiters.
      void sendEmail(payload).catch((mailError) => {
        console.error("Email notification failed:", mailError);
      });
      toast.success(
        "Message sent — it's in my inbox. I'll get back to you soon.",
      );
      setSubject("");
      setBody("");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not send your message.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      {/* Direct channels */}
      <div className="flex flex-col justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Let&rsquo;s talk data
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Recruiting for an analytics role, or need a freelance analyst for a
            dataset? Send a note and it lands straight in my inbox — I&rsquo;ll
            reply with next steps, timelines, and honest answers about fit.
          </p>
        </div>

        <ul className="space-y-3 text-sm">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-400/10 text-cyan-300">
                <Mail className="size-4" />
              </span>
              {profile.email}
            </a>
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="flex size-9 items-center justify-center rounded-lg border border-violet-300/25 bg-violet-400/10 text-violet-300">
              <Phone className="size-4" />
            </span>
            {profile.phone}
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="flex size-9 items-center justify-center rounded-lg border border-amber-300/25 bg-amber-400/10 text-amber-300">
              <MapPin className="size-4" />
            </span>
            {profile.location}
          </li>
        </ul>

        <p className="flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-400/[0.06] px-3.5 py-2.5 text-[13px] text-emerald-200/90">
          <CalendarClock className="size-4 shrink-0" />
          Typical reply time: within one business day.
        </p>

        {convexDown !== "ok" && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl border border-amber-300/25 bg-amber-400/[0.08] px-3.5 py-2.5 text-[13px] text-amber-200/90"
          >
            {convexDown === "connecting" ? (
              <Loader2 className="size-4 shrink-0 animate-spin" />
            ) : (
              <CloudOff className="size-4 shrink-0" />
            )}
            {convexDown === "connecting"
              ? "Connecting to the server…"
              : "Can't reach the server — the form may not send right now. Try reloading."}
          </p>
        )}
      </div>

      {/* Message form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Name
            </label>
            <Input
              id="contact-name"
              name="name"
              defaultValue={name}
              placeholder="Ada Lovelace"
              required
              minLength={2}
              maxLength={80}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Email
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              defaultValue={email}
              placeholder="you@company.com"
              required
              maxLength={160}
              className={inputClasses}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Subject <span className="normal-case text-muted-foreground/60">(optional)</span>
          </label>
          <Input
            id="contact-subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Data Analyst role at …"
            maxLength={120}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-body" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Message
          </label>
          <Textarea
            id="contact-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Tell me a little about the role, project, or dataset…"
            rows={5}
            required
            minLength={10}
            maxLength={2000}
            className={inputClasses}
          />
        </div>
        <Button
          type="submit"
          disabled={submitting}
          className="w-full gap-2 rounded-full sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="size-4" />
              Send message
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
