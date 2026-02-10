import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertTransaction } from "@shared/routes";
import { type Transaction } from "@shared/schema";

export function useTransactions() {
  return useQuery({
    queryKey: [api.transactions.list.path],
    queryFn: async () => {
      const res = await fetch(api.transactions.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch transactions");
      return api.transactions.list.responses[200].parse(await res.json());
    },
    refetchInterval: 30000, // Real-time updates every 30s
  });
}

export function useTransactionSummary() {
  return useQuery({
    queryKey: [api.transactions.summary.path],
    queryFn: async () => {
      const res = await fetch(api.transactions.summary.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch transaction summary");
      return api.transactions.summary.responses[200].parse(await res.json());
    },
    refetchInterval: 30000,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertTransaction) => {
      const res = await fetch(api.transactions.create.path, {
        method: api.transactions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to create transaction");
      }
      
      return api.transactions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.transactions.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.transactions.summary.path] });
    },
  });
}
