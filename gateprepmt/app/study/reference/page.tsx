import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ReferenceClient } from "@/components/study/reference-client";

export const metadata = {
  title: "Cheat Tables & NAT Traps | Study Hub | GATE MT",
  description:
    "Quick-reference tables for ores, industrial alloys, crystal geometry, NDT methods, and common GATE MT NAT unit traps.",
};

export default function StudyReferencePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link href="/study" className="hover:text-foreground transition-colors">
              Study Hub
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Reference Tables &amp; Traps</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Quick-Reference Cheat Tables &amp; NAT Traps
        </h1>
        <p className="text-sm text-muted-foreground">
          Essential minerals, steels/alloys, crystallography parameters, NDT limitations, and the unit pitfalls that cost NAT marks.
        </p>
      </div>

      <ReferenceClient />
    </main>
  );
}
