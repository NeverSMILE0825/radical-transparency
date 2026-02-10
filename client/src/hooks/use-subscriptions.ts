import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCreateCheckout() {
  return useMutation({
    mutationFn: async ({ priceId, planName }: { priceId: string, planName: 'monthly' | 'quarterly' | 'annual' }) => {
      const res = await fetch(api.subscriptions.createCheckout.path, {
        method: api.subscriptions.createCheckout.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, planName }),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create checkout session");
      }

      return api.subscriptions.createCheckout.responses[200].parse(await res.json());
    },
  });
}

export function usePortal() {
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.subscriptions.portal.path, {
        method: api.subscriptions.portal.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create portal session");
      }

      return api.subscriptions.portal.responses[200].parse(await res.json());
    },
  });
}
