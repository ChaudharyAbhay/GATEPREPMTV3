"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  setActiveProgressUser,
  syncProgressWithSupabase,
} from "@/lib/progress-store";

export interface StudentProfile {
  id: string;
  full_name: string | null;
  target_year: number;
}

interface AuthContextValue {
  configured: boolean;
  loading: boolean;
  user: User | null;
  profile: StudentProfile | null;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  configured: false,
  loading: false,
  user: null,
  profile: null,
  refreshProfile: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured();
  const [loading, setLoading] = useState(configured);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  const loadUserProfile = useCallback(async (u: User | null) => {
    if (!u) {
      setProfile(null);
      setActiveProgressUser(null);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    await syncProgressWithSupabase(u.id);

    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, target_year")
      .eq("id", u.id)
      .maybeSingle();

    if (data) {
      setProfile(data as StudentProfile);
    } else {
      const fallbackName =
        (u.user_metadata?.full_name as string | undefined) ??
        (u.user_metadata?.name as string | undefined) ??
        u.email?.split("@")[0] ??
        "Student";
      setProfile({
        id: u.id,
        full_name: fallbackName,
        target_year: 2026,
      });
    }
  }, []);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    let mounted = true;

    void supabase.auth.getUser().then(async ({ data }) => {
      if (!mounted) return;
      const u = data.user ?? null;
      setUser(u);
      await loadUserProfile(u);
      if (mounted) setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      void loadUserProfile(nextUser);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadUserProfile]);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await loadUserProfile(user);
    }
  }, [user, loadUserProfile]);

  const signOut = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
    setActiveProgressUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ configured, loading, user, profile, refreshProfile, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
