"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  flushPendingProgress,
  setActiveProgressUser,
  syncProgressWithSupabase,
} from "@/lib/progress-store";
import {
  flushBookmarksToSupabase,
  mergeCloudBookmarks,
} from "@/lib/bookmarks-store";
import { mergeCloudAttempts } from "@/lib/cloud-attempts-store";
import {
  flushStreakToSupabase,
  mergeCloudStreak,
} from "@/lib/streak-store";
import {
  flushStudySyncToSupabase,
  mergeCloudStudySync,
} from "@/lib/study-sync";

const PROFILE_CACHE_PREFIX = "gate_mt_profile_cache_v1";
const PROFILE_CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedProfileEntry {
  profile: StudentProfile;
  cachedAt: number;
}

function readCachedProfile(userId: string): StudentProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${PROFILE_CACHE_PREFIX}_${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedProfileEntry;
    if (
      parsed?.profile &&
      typeof parsed.profile.role === "string" &&
      typeof parsed.cachedAt === "number" &&
      Date.now() - parsed.cachedAt < PROFILE_CACHE_TTL_MS
    ) {
      return parsed.profile;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCachedProfile(profile: StudentProfile): void {
  if (typeof window === "undefined") return;
  try {
    const entry: CachedProfileEntry = {
      profile,
      cachedAt: Date.now(),
    };
    window.localStorage.setItem(
      `${PROFILE_CACHE_PREFIX}_${profile.id}`,
      JSON.stringify(entry)
    );
  } catch {
    // Ignore storage errors
  }
}

export interface StudentProfile {
  id: string;
  full_name: string | null;
  target_year: number;
  role: "student" | "admin";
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

  const loadedUserIdRef = useRef<string | null>(null);

  const loadUserProfile = useCallback(
    async (u: User | null, bypassCache = false) => {
      if (!u) {
        loadedUserIdRef.current = null;
        setProfile(null);
        setActiveProgressUser(null);
        return;
      }

      if (!bypassCache && loadedUserIdRef.current === u.id) {
        return;
      }
      loadedUserIdRef.current = u.id;

      const supabase = createSupabaseBrowserClient();
      if (!supabase) return;

      await syncProgressWithSupabase(u.id);

      if (!bypassCache) {
        const cached = readCachedProfile(u.id);
        if (cached) {
          setProfile(cached);
          return;
        }
      }

      let rowData: Record<string, unknown> | null = null;
      const { data: fullData, error: fullErr } = await supabase
        .from("profiles")
        .select(
          "id, full_name, target_year, role, bookmarks, attempt_history, streak, study_sync"
        )
        .eq("id", u.id)
        .maybeSingle();

      if (!fullErr) {
        rowData = fullData as Record<string, unknown> | null;
      } else {
        // Fallback cleanly if newer optional columns (e.g. role, study_sync) aren't migrated yet
        const { data: coreData, error: coreErr } = await supabase
          .from("profiles")
          .select("id, full_name, target_year, role, bookmarks, attempt_history, streak")
          .eq("id", u.id)
          .maybeSingle();
        if (!coreErr) {
          rowData = coreData as Record<string, unknown> | null;
        } else {
          const { data: legacyData, error: legacyErr } = await supabase
            .from("profiles")
            .select("id, full_name, target_year, bookmarks, attempt_history, streak")
            .eq("id", u.id)
            .maybeSingle();
          if (!legacyErr) {
            rowData = legacyData as Record<string, unknown> | null;
          } else {
            const { data: basicData } = await supabase
              .from("profiles")
              .select("id, full_name, target_year")
              .eq("id", u.id)
              .maybeSingle();
            rowData = basicData as Record<string, unknown> | null;
          }
        }
      }

      if (rowData) {
        const loaded: StudentProfile = {
          id: String(rowData.id),
          full_name:
            typeof rowData.full_name === "string" ? rowData.full_name : null,
          target_year:
            typeof rowData.target_year === "number" ? rowData.target_year : 2027,
          role: rowData.role === "admin" ? "admin" : "student",
        };
        writeCachedProfile(loaded);
        setProfile(loaded);

        if (Array.isArray(rowData.bookmarks)) {
          await mergeCloudBookmarks(
            u.id,
            rowData.bookmarks.filter((x): x is string => typeof x === "string")
          );
        }
        if (rowData.attempt_history !== undefined) {
          await mergeCloudAttempts(u.id, rowData.attempt_history);
        }
        if (rowData.streak !== undefined) {
          await mergeCloudStreak(u.id, rowData.streak);
        }
        if ("study_sync" in rowData) {
          await mergeCloudStudySync(u.id, rowData.study_sync);
        } else {
          await mergeCloudStudySync(u.id, {});
        }
      } else {
        const fallbackName =
          (u.user_metadata?.full_name as string | undefined) ??
          (u.user_metadata?.name as string | undefined) ??
          u.email?.split("@")[0] ??
          "Student";
        const fallback: StudentProfile = {
          id: u.id,
          full_name: fallbackName,
          target_year: 2027,
          role: "student",
        };
        writeCachedProfile(fallback);
        setProfile(fallback);
      }
    },
    []
  );

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    let mounted = true;

    // Local session read avoids an Auth round-trip for guests & valid JWTs
    void supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      const u = data.session?.user ?? null;
      setUser(u);
      await loadUserProfile(u);
      if (mounted) setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        void loadUserProfile(nextUser, event === "USER_UPDATED");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadUserProfile]);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await loadUserProfile(user, true);
    }
  }, [user, loadUserProfile]);

  const signOut = useCallback(async () => {
    await Promise.allSettled([
      flushPendingProgress(),
      flushBookmarksToSupabase(),
      flushStreakToSupabase(),
      flushStudySyncToSupabase(),
    ]);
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
