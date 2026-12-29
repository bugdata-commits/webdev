import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { createQueryClient } from "@/lib/query-client";
import { getRouter } from "@/router";
import "@/index.css";

try {
  const pending = sessionStorage.getItem("bugdata-pages-redirect");
  sessionStorage.removeItem("bugdata-pages-redirect");
  if (pending && pending.startsWith("/") && !pending.startsWith("//") && window.location.pathname === "/") {
    window.history.replaceState(null, "", pending);
  }
} catch {
  // The home route still works if storage is disabled.
}

const queryClient = createQueryClient();
const router = getRouter(queryClient);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
