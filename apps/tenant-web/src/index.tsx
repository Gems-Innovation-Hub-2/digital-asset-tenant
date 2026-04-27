import { scan } from "react-scan";
import "@digital-asset/ui/globals.css";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { Application } from "./main";

scan({
  enabled: true,
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <Application />
  </StrictMode>,
);
