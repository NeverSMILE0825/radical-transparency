import { z } from 'zod';
import { insertTransactionSchema, transactions, subscriptions } from './schema';

export const api = {
  transactions: {
    list: {
      method: 'GET' as const,
      path: '/api/transactions' as const,
      responses: {
        200: z.array(z.custom<typeof transactions.$inferSelect>()),
      },
    },
    summary: {
      method: 'GET' as const,
      path: '/api/transactions/summary' as const,
      responses: {
        200: z.object({
          totalRaised: z.number(),
          totalSpent: z.number(),
          remainingFunds: z.number(),
          progressPercentage: z.number(),
          expensesByCategory: z.record(z.number()),
        }),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/transactions' as const,
      input: insertTransactionSchema,
      responses: {
        201: z.custom<typeof transactions.$inferSelect>(),
        400: z.object({ message: z.string() }),
      },
    },
  },
  subscriptions: {
    createCheckout: {
      method: 'POST' as const,
      path: '/api/subscriptions/checkout' as const,
      input: z.object({
        priceId: z.string(), // e.g., 'price_monthly'
        planName: z.enum(['monthly', 'quarterly', 'annual']),
      }),
      responses: {
        200: z.object({ url: z.string() }),
        401: z.object({ message: z.string() }),
      },
    },
    portal: {
      method: 'POST' as const,
      path: '/api/subscriptions/portal' as const,
      responses: {
        200: z.object({ url: z.string() }),
        401: z.object({ message: z.string() }),
      },
    },
  },
  stream: {
    status: {
      method: 'GET' as const,
      path: '/api/stream/status' as const,
      responses: {
        200: z.object({
          isLive: z.boolean(),
          viewerCount: z.number(),
          lastUpdate: z.string(),
        }),
      },
    },
  },
};
