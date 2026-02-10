import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Export Auth models as required by the integration
export * from "./models/auth";

// === TRANSACTIONS (Financial Ledger) ===
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  description: text("description").notNull(),
  amount: integer("amount").notNull(), // In cents
  type: text("type", { enum: ["in", "out"] }).notNull(), // 'in' = donation, 'out' = expense
  category: text("category").notNull(), // 'Materials', 'Labor', 'Equipment', 'Permits', 'Donation'
  date: timestamp("date").notNull().defaultNow(),
  isAnonymous: boolean("is_anonymous").default(false),
  donorName: text("donor_name"), // Optional, for donations
});

// === SUBSCRIPTIONS (Local cache of Stripe status) ===
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // References auth.users.id
  stripeSubscriptionId: text("stripe_subscription_id").notNull(),
  plan: text("plan", { enum: ["monthly", "quarterly", "annual"] }).notNull(),
  status: text("status").notNull(), // 'active', 'canceled', etc.
  currentPeriodEnd: timestamp("current_period_end").notNull(),
});

// === SETTINGS (Global config like Stream Status) ===
export const settings = pgTable("settings", {
  key: text("key").primaryKey(), // e.g., 'stream_status', 'stream_url'
  value: jsonb("value").notNull(),
});

// === SCHEMAS ===
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true });
export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({ id: true });

// === TYPES ===
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;

// === API CONTRACT TYPES ===
export type TransactionType = "in" | "out";
export type TransactionCategory = "Materials" | "Labor" | "Equipment" | "Permits" | "Donation";

export interface DashboardSummary {
  totalRaised: number;
  totalSpent: number;
  remainingFunds: number;
  progressPercentage: number;
  expensesByCategory: Record<string, number>;
}

export interface StreamStatus {
  isLive: boolean;
  viewerCount: number;
  lastUpdate: string; // ISO date
}
