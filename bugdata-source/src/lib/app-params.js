import { getAccessToken } from "@base44/sdk";

const isBrowser = typeof window !== "undefined";

const isClearAccessTokenRequested = () =>
  isBrowser && new URLSearchParams(window.location.search).get("clear_access_token") === "true";

const readAccessToken = () => {
  if (!isBrowser) return null;
  try {
    if (isClearAccessTokenRequested()) {
      const { localStorage } = window;
      try {
        localStorage.removeItem("base44_access_token");
        localStorage.removeItem("token");
      } catch (error) {
        if (error?.name !== "SecurityError") throw error;
      }
      // createClient reads storage again. Fail closed if clearing silently failed.
      if (localStorage.getItem("base44_access_token") || localStorage.getItem("token")) {
        throw new Error("Could not clear the previous session");
      }
    }
    return getAccessToken();
  } catch (error) {
    // A blocked getter or method is normal for guests in restricted browsers.
    if (error?.name === "SecurityError") return null;
    throw error;
  }
};

export function getAppParams() {
  return {
    appId: import.meta.env.VITE_BASE44_APP_ID,
    token: readAccessToken(),
    functionsVersion: (isBrowser && new URLSearchParams(window.location.search).get("functions_version")?.trim()) || import.meta.env.VITE_BASE44_FUNCTIONS_VERSION,
    appBaseUrl: import.meta.env.VITE_BASE44_APP_BASE_URL,
  };
}
