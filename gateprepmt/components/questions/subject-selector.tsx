"use client";

import React from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  Factory,
  Flame,
  Hammer,
  Layers,
  Sigma,
  Wrench,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn } from "@/lib/utils";

export interface SubjectSummary {
  id: string;
  label: string;
  description: string;
  questionCount: number;
  topicCount: number;
  attemptedCount: number;
  correctCount: number;
  percentage: number;
}

interface SubjectSelectorProps {
  subjects: SubjectSummary[];
  totalQuestions: number;
  totalTopics: number;
  totalAttempted: number;
  totalCorrect: number;
  totalPercentage: number;
  onSelect: (subjectId: string) => void;
}

function getSubjectIcon(subject: string) {
  switch (subject) {
    case "all":
      return Layers;
    case "Physical Metallurgy":
      return Atom;
    case "Thermodynamics & Rate Processes":
      return Flame;
    case "Extractive Metallurgy":
      return Factory;
    case "Mechanical Metallurgy":
      return Hammer;
    case "Manufacturing Processes":
      return Wrench;
    case "Engineering Mathematics":
      return Sigma;
    case "General Aptitude":
      return Brain;
    default:
      return BookOpen;
  }
}

export function SubjectSelector({
  subjects,
  totalQuestions,
  totalTopics,
  totalAttempted,
  totalCorrect,
  totalPercentage,
  onSelect,
}: SubjectSelectorProps) {
  const allCard: SubjectSummary = {
    id: "all",
    label: "All Subjects",
    description:
      "Browse and filter all previous-year GATE MT questions across every subject.",
    questionCount: totalQuestions,
    topicCount: totalTopics,
    attemptedCount: totalAttempted,
    correctCount: totalCorrect,
    percentage: totalPercentage,
  };

  const cards = [allCard, ...subjects];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((item) => {
        const Icon = getSubjectIcon(item.id);
        const isAll = item.id === "all";
        const style = getSubjectStyle(item.id);

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg cursor-pointer"
          >
            <Card
              className={cn(
                "flex h-full flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md",
                isAll && "border-primary/40 bg-accent/25"
              )}
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg border",
                      isAll
                        ? "border-primary/30 bg-primary text-primary-foreground"
                        : style.iconBoxClass
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant={isAll ? "default" : "secondary"} className="font-mono">
                    {item.questionCount} Qs
                  </Badge>
                </div>

                <CardTitle className="text-base sm:text-lg leading-snug group-hover:text-primary transition-colors">
                  {item.label}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Progress:{" "}
                        <strong className="font-mono text-foreground">
                          {item.attemptedCount}/{item.questionCount}
                        </strong>
                        {item.correctCount > 0 && (
                          <span className="ml-1.5 text-emerald-600 dark:text-emerald-400">
                            ({item.correctCount} solved)
                          </span>
                        )}
                      </span>
                      <span className="font-mono font-medium text-foreground">
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full transition-all duration-300",
                          isAll ? "bg-primary" : style.barClass
                        )}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                    <span className="text-muted-foreground">
                      {item.topicCount} {item.topicCount === 1 ? "topic" : "topics"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-primary">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
