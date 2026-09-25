import { internalQuery } from "./_generated/server";
import { v } from "convex/values";

/**
 * Counts messages from one sender email within a time window. Used by the
 * email action's rate limit. Lives outside the "use node" emails.ts module
 * because Convex only allows actions in Node.js files.
 */
export const countRecentForEmail = internalQuery({
  args: { email: v.string(), since: v.number() },
  handler: async (ctx, args) => {
    const messages = await ctx.db
      .query("messages")
      .filter((q) => q.eq(q.field("email"), args.email))
      .collect();
    return messages.filter((m) => m._creationTime >= args.since).length;
  },
});
