import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { VolumeReaderClient } from "@/components/study/volume-reader-client";
import {
  STUDY_VOLUME_CATALOG,
  getVolumeMetaBySlug,
} from "@/lib/study/catalog";
import { loadStudyChapter } from "@/lib/study/chapter-loaders";

interface VolumePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STUDY_VOLUME_CATALOG.map((vol) => ({ slug: vol.slug }));
}

export async function generateMetadata({ params }: VolumePageProps) {
  const { slug } = await params;
  const meta = getVolumeMetaBySlug(slug);
  if (!meta) {
    return { title: "Study Library | GATEPrepMT" };
  }
  return {
    title: `${meta.shortTitle} | GATEPrepMT`,
    description: `${meta.title}: ${meta.overview}`,
  };
}

async function VolumePageContent({ params }: VolumePageProps) {
  const { slug } = await params;
  const meta = getVolumeMetaBySlug(slug);
  if (!meta) {
    notFound();
  }
  const firstId = meta.chapterTitles[0]?.id ?? "";
  const initialChapter = firstId
    ? await loadStudyChapter(meta.slug, firstId)
    : null;

  return (
    <>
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
            <BreadcrumbPage>{meta.shortTitle}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <VolumeReaderClient meta={meta} initialChapter={initialChapter} />
    </>
  );
}

export default function StudyVolumePage({ params }: VolumePageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-6">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-24 w-full rounded-2xl" />
            <div className="flex flex-col gap-6 lg:flex-row">
              <Skeleton className="h-[520px] w-full rounded-2xl lg:w-68" />
              <Skeleton className="h-[640px] flex-1 rounded-2xl" />
            </div>
          </div>
        }
      >
        <VolumePageContent params={params} />
      </Suspense>
    </main>
  );
}
