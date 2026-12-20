import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "@/lib/supabase/config";

export interface LeaderboardEntry {
  rank_pos: number;
  display_name: string;
  target_year: number;
  current_streak: number;
  best_streak: number;
  pyqs_attempted: number;
  papers_attempted: number;
  completed_today: boolean;
}

interface MemoryCache {
  entries: LeaderboardEntry[];
  updatedAt: string;
  expiresAt: number;
}

let memoryCache: MemoryCache | null = null;
const MEMORY_TTL_MS = 60 * 1000;

export async function GET() {
  const now = Date.now();
  if (memoryCache && now < memoryCache.expiresAt) {
    return NextResponse.json(
      {
        configured: true,
        entries: memoryCache.entries,
        updatedAt: memoryCache.updatedAt,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
        },
      }
    );
  }

  const env = getSupabaseEnv();
  if (!env) {
    return NextResponse.json(
      { configured: false, entries: [], updatedAt: new Date().toISOString() },
      { status: 200 }
    );
  }

  try {
    const supabase = createClient(env.url, env.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase.rpc("get_streak_leaderboard", {
      max_rows: 10,
    });

    if (error || !Array.isArray(data)) {
      return NextResponse.json(
        {
          configured: true,
          entries: [],
          needsMigration: true,
          updatedAt: new Date().toISOString(),
        },
        {
          status: 200,
          headers: {
            "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
          },
        }
      );
    }

    const entries: LeaderboardEntry[] = data.map((row, idx) => {
      const r = row as Record<string, unknown>;
      return {
        rank_pos:
          typeof r.rank_pos === "number" ? r.rank_pos : idx + 1,
        display_name:
          typeof r.display_name === "string" && r.display_name.trim()
            ? r.display_name
            : "GATE Aspirant",
        target_year:
          typeof r.target_year === "number" ? r.target_year : 2027,
        current_streak:
          typeof r.current_streak === "number" ? r.current_streak : 0,
        best_streak:
          typeof r.best_streak === "number" ? r.best_streak : 0,
        pyqs_attempted:
          typeof r.pyqs_attempted === "number"
            ? r.pyqs_attempted
            : Number(r.pyqs_attempted ?? 0),
        papers_attempted:
          typeof r.papers_attempted === "number" ? r.papers_attempted : 0,
        completed_today: Boolean(r.completed_today),
      };
    });

    const updatedAt = new Date().toISOString();
    memoryCache = {
      entries,
      updatedAt,
      expiresAt: now + MEMORY_TTL_MS,
    };

    return NextResponse.json(
      {
        configured: true,
        entries,
        updatedAt,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { configured: true, entries: [], updatedAt: new Date().toISOString() },
      { status: 200 }
    );
  }
}
