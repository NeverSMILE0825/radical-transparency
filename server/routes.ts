import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // === API ROUTES ===

  // Transactions List
  app.get(api.transactions.list.path, async (req, res) => {
    const transactions = await storage.getTransactions();
    res.json(transactions);
  });

  // Dashboard Summary
  app.get(api.transactions.summary.path, async (req, res) => {
    const summary = await storage.getDashboardSummary();
    res.json(summary);
  });

  // Create Transaction (Protected or Admin only? For MVP we allow it or seed it)
  // We'll leave it open for demo purposes or restrict to admin later
  app.post(api.transactions.create.path, async (req, res) => {
    try {
      const input = api.transactions.create.input.parse(req.body);
      const transaction = await storage.createTransaction(input);
      res.status(201).json(transaction);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Subscriptions - Checkout (Mock)
  app.post(api.subscriptions.createCheckout.path, async (req, res) => {
    // In a real app, this creates a Stripe Session
    // For MVP, we simulate a success URL
    console.log("Mocking Stripe Checkout for:", req.body);
    res.json({ url: "/?success=true" });
  });

  // Subscriptions - Portal (Mock)
  app.post(api.subscriptions.portal.path, async (req, res) => {
    res.json({ url: "/?portal=true" });
  });

  // Stream Status
  app.get(api.stream.status.path, async (req, res) => {
    const status = await storage.getStreamStatus();
    res.json(status);
  });

  // === SEED DATA ===
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getTransactions();
  if (existing.length === 0) {
    console.log("Seeding database with initial transactions...");

    const initialTransactions = [
      { description: "Donation from John D.", amount: 5000, type: "in", category: "Donation", date: new Date("2025-12-01"), isAnonymous: false, donorName: "John D." },
      { description: "Anonymous Supporter", amount: 10000, type: "in", category: "Donation", date: new Date("2025-12-02"), isAnonymous: true },
      { description: "Lumber & Supplies", amount: 250000, type: "out", category: "Materials", date: new Date("2025-12-05") },
      { description: "Excavation Work", amount: 150000, type: "out", category: "Labor", date: new Date("2025-12-06") },
      { description: "Monthly Donor", amount: 1000, type: "in", category: "Donation", date: new Date("2025-12-10"), isAnonymous: false, donorName: "Sarah M." },
      { description: "City Permits", amount: 20000, type: "out", category: "Permits", date: new Date("2025-12-12") },
      { description: "Heavy Machinery Rental", amount: 80000, type: "out", category: "Equipment", date: new Date("2025-12-15") },
      { description: "Community Fundraiser", amount: 450000, type: "in", category: "Donation", date: new Date("2026-01-05"), isAnonymous: false, donorName: "Community Event" },
      { description: "Cement Mixer Rental", amount: 15000, type: "out", category: "Equipment", date: new Date("2026-01-10") },
      { description: "Foundation Labor", amount: 300000, type: "out", category: "Labor", date: new Date("2026-01-15") },
    ] as const;

    for (const t of initialTransactions) {
      // @ts-ignore - CreateTransaction expects InsertTransaction which matches this structure
      await storage.createTransaction(t);
    }
    console.log("Database seeded!");
  }
}
