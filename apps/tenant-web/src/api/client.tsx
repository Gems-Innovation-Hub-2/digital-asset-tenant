import { treaty, type Treaty } from "@elysiajs/eden";
import type { TenantApp } from "../../../../packages/tenant-api-types";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL;
const CORE_API_URL = import.meta.env.VITE_CORE_API_URL;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 0,
      throwOnError: true,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
    },
  },
});

const CLIENT_CONFIG: Treaty.Config = {
  fetch: {
    credentials: "include",
  },
  onResponse({ status, url, statusText }) {
    if (status === 401) {
      const formattedUrl = new URL(url);
      const isLoginRoute = formattedUrl.pathname.startsWith("/login");
      if (!isLoginRoute) {
        window.location.href = "/login";
      }
    }

    if (status === 403 && statusText === "Forbidden") {
      const formattedUrl = new URL(url);
      const isForbiddenRoute = formattedUrl.pathname.startsWith("/forbidden");
      if (!isForbiddenRoute) {
        window.location.href = "/forbidden";
      }
    }
  },
} as const;

export const client = treaty<TenantApp>(API_URL, CLIENT_CONFIG);
export const coreClient = treaty(CORE_API_URL, CLIENT_CONFIG);

export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
