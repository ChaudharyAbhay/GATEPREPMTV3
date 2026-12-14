import Link from "next/link";
import {
  Clock,
  FileQuestion,
  Award,
  Play,
  Info,
  KeyRound,
  RotateCw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PdfViewerButton } from "@/components/papers/pdf-viewer-button";
import type { PaperMetadata } from "@/types/exam";

interface PaperCardProps {
  paper: PaperMetadata;
  hasActiveAttempt?: boolean;
}

export function PaperCard({ paper, hasActiveAttempt = false }: PaperCardProps) {
  const isCbtAvailable =
    paper.availabilityStatus === "available" ||
    paper.availabilityStatus === "sample";

  const keysCount = paper.verifiedKeysCount ?? 0;
  const totalQs = paper.totalQuestions ?? 0;

  return (
    <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg font-semibold">
              GATE MT {paper.year}
            </CardTitle>
            <CardDescription className="mt-0.5 text-xs">
              {paper.subject}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {hasActiveAttempt && (
              <Badge variant="info" className="gap-1">
                <RotateCw className="h-3 w-3" />
                In Progress
              </Badge>
            )}
            {paper.availabilityStatus === "available" ? (
              <Badge variant="success">CBT Ready</Badge>
            ) : paper.availabilityStatus === "sample" ? (
              <Badge variant="warning">Sample Fixture</Badge>
            ) : (
              <Badge variant="secondary">CBT Pending</Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5 pb-4 text-xs">
        <div className="grid grid-cols-3 gap-2 rounded-md border border-border bg-muted/40 p-2.5">
          <div>
            <span className="flex items-center gap-1 text-muted-foreground">
              <FileQuestion className="h-3 w-3" />
              Questions
            </span>
            <p className="mt-0.5 font-mono font-semibold text-foreground">
              {paper.totalQuestions !== null ? paper.totalQuestions : "—"}
            </p>
          </div>
          <div>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Award className="h-3 w-3" />
              Marks
            </span>
            <p className="mt-0.5 font-mono font-semibold text-foreground">
              {paper.totalMarks !== null ? paper.totalMarks : "—"}
            </p>
          </div>
          <div>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3 w-3" />
              Duration
            </span>
            <p className="mt-0.5 font-mono font-semibold text-foreground">
              {paper.durationMinutes}m
            </p>
          </div>
        </div>

        {isCbtAvailable ? (
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <KeyRound className="h-3.5 w-3.5 shrink-0 text-primary" />
            {keysCount > 0 ? (
              <span>
                <strong className="font-mono text-foreground">
                  {keysCount}/{totalQs}
                </strong>{" "}
                answer keys verified
              </span>
            ) : (
              <span>Practice Mode · Answer keys pending</span>
            )}
          </div>
        ) : (
          <p className="flex items-start gap-1.5 text-muted-foreground">
            <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <span>
              Question data not yet imported for CBT practice.
              {paper.pdfUrl ? " Original PDF available." : ""}
            </span>
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 pt-0">
        <div className="flex items-center gap-2">
          {isCbtAvailable ? (
            <Button
              asChild
              size="sm"
              variant={hasActiveAttempt ? "success" : "default"}
            >
              <Link
                href={
                  hasActiveAttempt
                    ? `/papers/${paper.year}/test`
                    : `/papers/${paper.year}/instructions`
                }
              >
                <Play className="h-3.5 w-3.5" />
                {hasActiveAttempt ? "Resume Test" : "Start Test"}
              </Link>
            </Button>
          ) : (
            <Button size="sm" variant="secondary" disabled>
              Not Available
            </Button>
          )}
          <Button asChild size="sm" variant="ghost">
            <Link href={`/papers/${paper.year}`}>Details</Link>
          </Button>
        </div>

        {paper.pdfUrl && (
          <PdfViewerButton pdfUrl={paper.pdfUrl} year={paper.year} />
        )}
      </CardFooter>
    </Card>
  );
}
