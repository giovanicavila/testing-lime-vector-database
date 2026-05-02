//biome-ignore-all lint: this works fine
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./browser/config.ts";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
