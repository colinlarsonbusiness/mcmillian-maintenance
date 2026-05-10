import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const submitRequest = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    address: v.optional(v.string()),
    issue: v.string(),
  },
  returns: v.id("serviceRequests"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("serviceRequests", {
      name: args.name,
      phone: args.phone,
      address: args.address,
      issue: args.issue,
      status: "pending",
    });
  },
});

export const listRequests = query({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("serviceRequests"),
      _creationTime: v.number(),
      name: v.string(),
      phone: v.string(),
      address: v.optional(v.string()),
      issue: v.string(),
      status: v.union(v.literal("pending"), v.literal("scheduled"), v.literal("completed"), v.literal("cancelled")),
    })
  ),
  handler: async (ctx) => {
    return await ctx.db.query("serviceRequests").order("desc").collect();
  },
});
