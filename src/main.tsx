import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "@/App";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// In produzione l'HTML c'è già (scripts/prerender.mjs), in sviluppo la pagina è vuota.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
