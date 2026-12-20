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
import { SubjectTrailClient } from "@/components/study/subject-trail-client";
import { STUDY_TRAILS, getTrailBySlug } from "@/lib/study-trails";

interface TrailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STUDY_TRAILS.map((trail) => ({ slug: trail.slug }));
}

export async function generateMetadata({ params }: TrailPageProps) {
  const { slug } = await params;
  const trail = getTrailBySlug(slug);
  if (!trail) {
    return { title: "Study Trail | GATE MT" };
  }
  return {
    title: `${trail.title} Expedition | GATE MT`,
    description: `${trail.tagline} Interactive winding trail with KaTeX derivations, labs, and checkpoint drills.`,
  };
}

async function StudyTrailContent({ params }: TrailPageProps) {
  const { slug } = await params;
  const trail = getTrailBySlug(slug);
  if (!trail) {
    notFound();
  }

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
              Study Hub
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{trail.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <SubjectTrailClient trail={trail} />
    </>
  );
}

export default function StudyTrailPage({ params }: TrailPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-6">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-44 w-full rounded-2xl" />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <Skeleton className="h-[520px] rounded-2xl lg:col-span-5" />
              <Skeleton className="h-[520px] rounded-2xl lg:col-span-7" />
            </div>
          </div>
        }
      >
        <StudyTrailContent params={params} />
      </Suspense>
    </main>
  );
}
