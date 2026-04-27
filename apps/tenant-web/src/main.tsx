import "@digital-asset/ui/globals.css";
import { StrictMode, Suspense } from "react";
import { QueryProvider } from "api/client";
import { RouteProvider } from "./routes";

export const Application = () => {
  return (
    <StrictMode>
      <Suspense>
        <QueryProvider>
          <RouteProvider />
        </QueryProvider>
      </Suspense>
    </StrictMode>
  );
};
