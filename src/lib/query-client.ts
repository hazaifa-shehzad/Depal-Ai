import { QueryCache, QueryClient } from "@tanstack/react-query";
import { APP_CONFIG } from "@/lib/constants/app-config";

function shouldRetry(failureCount: number, error: unknown): boolean {
  const status = typeof error === "object" && error !== null && "status" in error
    ? Number((error as { status?: unknown }).status)
    : undefined;

  if (status && status >= 400 && status < 500) return false;
  return failureCount < APP_CONFIG.query.retry;
}

export function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache(),
    defaultOptions: {
      queries: {
        staleTime: APP_CONFIG.query.staleTime,
        gcTime: APP_CONFIG.query.gcTime,
        refetchOnWindowFocus: false,
        retry: shouldRetry,
      },
      mutations: {
        retry: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (typeof window === "undefined") {
    return createQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }

  return browserQueryClient;
}
