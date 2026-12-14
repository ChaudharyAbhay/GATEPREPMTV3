import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList, MonitorCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata = {
  title: "Mock Tests | GATE MT",
  description:
    "Full-length and subject-wise GATE Metallurgical Engineering (MT) mock tests (coming soon).",
};

export default function MockTestsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Mock Tests</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Mock Tests
          </h1>
          <Badge variant="outline">Coming Soon</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Dedicated GATE Metallurgical Engineering (MT) mock tests will be added here.
        </p>
      </div>

      <Card className="border-dashed">
        <CardHeader className="items-center text-center pt-10 pb-4">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
            <ClipboardList className="h-6 w-6" />
          </div>
          <CardTitle className="text-lg">No Mock Tests Published Yet</CardTitle>
          <CardDescription className="max-w-md text-sm">
            This section is reserved for upcoming full-length and subject-wise mock tests. In the meantime, you can practice full previous-year papers in CBT mode or solve topic-wise PYQs.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap items-center justify-center gap-3 pb-10">
          <Button asChild>
            <Link href="/papers">
              <MonitorCheck className="h-4 w-4" />
              Previous Year Papers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/questions">
              <BookOpen className="h-4 w-4" />
              Practice by Subject
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
