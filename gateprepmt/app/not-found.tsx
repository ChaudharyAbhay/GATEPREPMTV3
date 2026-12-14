import Link from "next/link";
import { ArrowLeft, BookOpen, FileQuestion, MonitorCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <Card className="w-full text-center">
        <CardHeader className="items-center space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
            <FileQuestion className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Page Not Found</CardTitle>
          <CardDescription className="max-w-md">
            The page or examination route you requested does not exist or has been moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-center gap-3 pb-8">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/papers">
              <MonitorCheck className="h-4 w-4" />
              Previous Year Papers
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/questions">
              <BookOpen className="h-4 w-4" />
              Previous Year Questions
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
