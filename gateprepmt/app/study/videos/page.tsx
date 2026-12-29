import { Suspense } from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { VideoHubClient } from "@/components/study/video-hub-client";
import {
  VIDEO_COURSE_CATALOG,
  loadVideoCourse,
} from "@/lib/study/videos/catalog";

export const metadata = {
  title: "NPTEL Video Lectures — GATE MT Study Library | GATEPrepMT",
  description:
    "Sequential NPTEL Metallurgical Engineering lecture playlists across Physical Metallurgy, Phase Transformations, Thermodynamics, Transport Phenomena, Extractive Metallurgy, and Manufacturing.",
};

async function VideoHubContent() {
  const defaultSlug = VIDEO_COURSE_CATALOG[0]?.slug ?? "";
  const initialCourse = await loadVideoCourse(defaultSlug);

  if (!initialCourse) {
    return null;
  }

  return <VideoHubClient initialCourse={initialCourse} />;
}

export default function StudyVideosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link
              href="/study"
              className="transition-colors hover:text-foreground"
            >
              Study Library
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Video Lectures</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Suspense
        fallback={
          <div className="space-y-6">
            <Skeleton className="h-36 w-full rounded-2xl" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Skeleton className="h-28 rounded-xl" />
              <Skeleton className="h-28 rounded-xl" />
              <Skeleton className="h-28 rounded-xl" />
              <Skeleton className="h-28 rounded-xl" />
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
              <Skeleton className="aspect-video w-full rounded-2xl" />
              <Skeleton className="h-[540px] w-full rounded-2xl" />
            </div>
          </div>
        }
      >
        <VideoHubContent />
      </Suspense>
    </main>
  );
}
