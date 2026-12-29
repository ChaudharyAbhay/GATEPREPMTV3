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
    "NPTEL Metallurgical Engineering lecture playlists across Physical Metallurgy, Phase Transformations, Thermodynamics, Transport Phenomena, Extractive Metallurgy, and Manufacturing.",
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
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-4 py-5 sm:px-6 sm:py-6">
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
          <div className="space-y-4">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_360px]">
              <Skeleton className="aspect-video w-full rounded-2xl" />
              <Skeleton className="h-[520px] w-full rounded-2xl" />
            </div>
          </div>
        }
      >
        <VideoHubContent />
      </Suspense>
    </main>
  );
}
