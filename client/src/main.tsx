import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./editorial.css";
import "../../hero-overrides.css";

// GitHub Pages serves 404.html for extensionless SPA routes. That fallback
// stores the requested URL and returns to `/`; restore it before Wouter starts.
const REDIRECT_KEY = "bugdata-pages-redirect";
try {
  const pendingRoute = sessionStorage.getItem(REDIRECT_KEY);
  sessionStorage.removeItem(REDIRECT_KEY);
  if (
    pendingRoute &&
    pendingRoute.startsWith("/") &&
    !pendingRoute.startsWith("//") &&
    window.location.pathname === "/"
  ) {
    window.history.replaceState(null, "", pendingRoute);
  }
} catch {
  // Storage may be disabled; the homepage still works without route restoration.
}

const mount = document.getElementById("root")!;
if (mount.hasChildNodes()) {
  hydrateRoot(mount, <App />);
} else {
  createRoot(mount).render(<App />);
}
