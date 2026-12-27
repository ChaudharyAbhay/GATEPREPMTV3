import type { NextConfig } from "next";
import { execSync } from "node:child_process";

function getLastGitPatchEnv(): Record<string, string> {
  let sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "";
  let message =
    process.env.VERCEL_GIT_COMMIT_MESSAGE?.split("\n")[0]?.trim() ?? "";
  let dateIso = "";

  try {
    const out = execSync("git log -1 --format=%h%x1f%cI%x1f%s", {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) {
      const [gitSha, gitDate, gitMsg] = out.split("\x1f");
      if (!sha && gitSha) sha = gitSha.trim();
      if (gitDate) dateIso = gitDate.trim();
      if (!message && gitMsg) message = gitMsg.trim();
    }
  } catch {
    // Fallback gracefully if git is unavailable
  }

  return {
    NEXT_PUBLIC_LAST_PATCH_SHA: sha,
    NEXT_PUBLIC_LAST_PATCH_DATE: dateIso,
    NEXT_PUBLIC_LAST_PATCH_MSG: message,
  };
}

const nextConfig: NextConfig = {
  /* config options here */
  env: getLastGitPatchEnv(),
  experimental: {
    agentFeedback: true,
    optimizePackageImports: ["lucide-react"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingExcludes: {
    "/api/evaluate": ["./public/**/*"],
    "/results/[attemptId]": ["./public/**/*"],
  },
  async headers() {
    return [
      {
        source: "/questions/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/papers/:path*.pdf",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/eval-keys/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/logo-mark.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/pwa-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
