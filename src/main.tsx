/// <reference types="vite/client" />
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./globals.css";
import { MonitorCard } from "./components/MonitorCard";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="min-h-screen p-4">
      <MonitorCard />
    </div>
  </StrictMode>
);
