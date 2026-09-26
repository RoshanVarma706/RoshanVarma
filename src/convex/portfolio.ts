import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const MAX_BODY_LENGTH = 2000;
const MAX_NAME_LENGTH = 80;

/** Public message thread — newest first. */
export const listMessages = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("messages")
      .order("desc")
      .take(100);
  },
});

/** Trivial health check — lets the contact form verify Convex is reachable. */
export const ping = query({
  args: {},
  handler: async () => {
    return "pong" as const;
  },
});

/** Messages sent by the currently signed-in user, newest first. */
export const listMyMessages = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    return await ctx.db
      .query("messages")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .take(100);
  },
});

/** Anyone (including anonymous users) can send a message. */
export const sendMessage = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    subject: v.optional(v.string()),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const name = args.name.trim().slice(0, MAX_NAME_LENGTH);
    const body = args.body.trim().slice(0, MAX_BODY_LENGTH);
    const email = args.email.trim().toLowerCase().slice(0, 160);

    if (name.length < 2) throw new Error("Name must be at least 2 characters.");
    if (body.length < 10)
      throw new Error("Message must be at least 10 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      throw new Error("Please provide a valid email address.");

    const userId = await getAuthUserId(ctx);

    return await ctx.db.insert("messages", {
      name,
      email,
      subject: args.subject?.trim().slice(0, 120) || undefined,
      body,
      userId: userId ?? undefined,
      status: "new",
    });
  },
});

/**
 * The client fires `sendContactNotification` right after this mutation
 * resolves — see ContactCard.tsx. Keeping the email out of the mutation
 * path means the visitor's submit resolves instantly, and dropping the
 * scheduler hop means the email itself goes out in ~1–2s instead of
 * waiting in Convex's scheduled-function queue.
 */

/** Add a comment to an item thread. Anyone may comment. */
export const addComment = mutation({
  args: {
    itemId: v.string(),
    author: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const itemId = args.itemId.trim().slice(0, 80);
    const author = args.author.trim().slice(0, MAX_NAME_LENGTH);
    const body = args.body.trim().slice(0, MAX_BODY_LENGTH);

    if (!itemId) throw new Error("Missing item.");
    if (author.length < 2) throw new Error("Name must be at least 2 characters.");
    if (body.length < 2) throw new Error("Comment cannot be empty.");

    const userId = await getAuthUserId(ctx);

    await ctx.db.insert("comments", {
      itemId,
      author,
      body,
      userId: userId ?? undefined,
    });
  },
});

/** Comment thread for one item, oldest first (reads like a conversation). */
export const listComments = query({
  args: { itemId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_item", (q) => q.eq("itemId", args.itemId))
      .order("asc")
      .take(200);
  },
});

/** Recent comments across all items — powers the personal dashboard. */
export const listAllComments = query({
  args: {},
  handler: async (ctx) => {
    const comments = await ctx.db.query("comments").order("desc").take(200);
    return comments;
  },
});
