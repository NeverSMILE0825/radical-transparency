import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useStreamStatus() {
  return useQuery({
    queryKey: [api.stream.status.path],
    queryFn: async () => {
      const res = await fetch(api.stream.status.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stream status");
      return api.stream.status.responses[200].parse(await res.json());
    },
    refetchInterval: 10000, // Check stream status every 10s
  });
}
