import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { currentUrl } from "@/lib/authReturnTo";

export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    return { user: user ? { ...user, role: user.app_metadata?.role ?? "user" } : null, error: null };
  },
  staleTime: 30_000,
  retry: false,
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      queryClient.setQueryData(authQuery.queryKey, {
        user: user ? { ...user, role: user.app_metadata?.role ?? "user" } : null,
        error: null,
      });
    });
    return () => subscription.unsubscribe();
  }, [queryClient]);

  const value = useMemo(() => ({
    user: data?.user ?? null,
    isAuthenticated: Boolean(data?.user),
    isLoadingAuth: isPending,
    authError: error ? { type: "unknown", message: error.message } : null,
    refresh: () => queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
    logout: async () => {
      await supabase.auth.signOut();
      queryClient.setQueryData(authQuery.queryKey, { user: null, error: null });
      window.location.assign("/");
    },
    navigateToLogin: () => window.location.assign(`/login?returnTo=${encodeURIComponent(currentUrl())}`),
  }), [data, error, isPending, queryClient]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
