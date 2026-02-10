import { db } from "./db";
import {
  transactions,
  subscriptions,
  settings,
  type Transaction,
  type InsertTransaction,
  type Subscription,
  type InsertSubscription,
  type DashboardSummary,
  type StreamStatus
} from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Transactions
  getTransactions(): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getDashboardSummary(): Promise<DashboardSummary>;

  // Subscriptions
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  updateSubscriptionStatus(stripeId: string, status: string): Promise<void>;

  // Settings / Stream
  getStreamStatus(): Promise<StreamStatus>;
}

export class DatabaseStorage implements IStorage {
  async getTransactions(): Promise<Transaction[]> {
    return await db.select().from(transactions).orderBy(desc(transactions.date));
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newItem] = await db.insert(transactions).values(transaction).returning();
    return newItem;
  }

  async getDashboardSummary(): Promise<DashboardSummary> {
    const allTransactions = await this.getTransactions();

    const totalRaised = allTransactions
      .filter(t => t.type === 'in')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalSpent = allTransactions
      .filter(t => t.type === 'out')
      .reduce((sum, t) => sum + t.amount, 0);

    const expensesByCategory = allTransactions
      .filter(t => t.type === 'out')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    return {
      totalRaised,
      totalSpent,
      remainingFunds: totalRaised - totalSpent,
      progressPercentage: Math.min(100, Math.round((totalRaised / 10000000) * 100)), // Goal: $100k (in cents)
      expensesByCategory,
    };
  }

  async createSubscription(subscription: InsertSubscription): Promise<Subscription> {
    const [newItem] = await db.insert(subscriptions).values(subscription).returning();
    return newItem;
  }

  async updateSubscriptionStatus(stripeId: string, status: string): Promise<void> {
    await db.update(subscriptions)
      .set({ status })
      .where(eq(subscriptions.stripeSubscriptionId, stripeId));
  }

  async getStreamStatus(): Promise<StreamStatus> {
    // Return mock status or fetch from settings
    // For MVP, we'll return a static "Live" status if it's daytime, or just true
    return {
      isLive: true,
      viewerCount: Math.floor(Math.random() * 50) + 10, // Mock viewer count
      lastUpdate: new Date().toISOString(),
    };
  }
}

export const storage = new DatabaseStorage();
