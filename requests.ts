import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  serviceRequests: defineTable({
    name: v.string(),
    phone: v.string(),
    address: v.optional(v.string()),
    issue: v.string(),
    status: v.union(v.literal("pending"), v.literal("scheduled"), v.literal("completed"), v.literal("cancelled")),
  }).index("by_status", ["status"]),
});
