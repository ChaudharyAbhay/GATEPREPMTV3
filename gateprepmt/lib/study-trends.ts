import { getAllImportedQuestions } from "@/lib/data";

export interface SubjectTrendRow {
  subject: string;
  totalQuestions: number;
  totalMarks: number;
  sharePct: number;
  recentQuestions: number;
  recentMarks: number;
  recentSharePct: number;
  mcqCount: number;
  msqCount: number;
  natCount: number;
  topTopics: Array<{ topic: string; count: number; marks: number }>;
}

export interface YearMixRow {
  year: number;
  total: number;
  mcq: number;
  msq: number;
  nat: number;
}

export interface StudyTrendsSummary {
  totalQuestions: number;
  recentTotalQuestions: number;
  yearSpanLabel: string;
  subjects: SubjectTrendRow[];
  topTopicsOverall: Array<{
    topic: string;
    subject: string;
    count: number;
    marks: number;
  }>;
  recentMix: YearMixRow[];
}

export function computePyqStudyTrends(): StudyTrendsSummary {
  const all = getAllImportedQuestions();
  const recentCutoff = 2021;
  const recentOnly = all.filter((q) => q.year >= recentCutoff);

  const subMap = new Map<
    string,
    {
      totalQuestions: number;
      totalMarks: number;
      recentQuestions: number;
      recentMarks: number;
      mcqCount: number;
      msqCount: number;
      natCount: number;
      topics: Map<string, { count: number; marks: number }>;
    }
  >();

  const topicOverallMap = new Map<
    string,
    { topic: string; subject: string; count: number; marks: number }
  >();
  const yearMap = new Map<number, YearMixRow>();

  let totalMarksAll = 0;
  let recentMarksAll = 0;

  for (const q of all) {
    totalMarksAll += q.marks;
    const isRecent = q.year >= recentCutoff;
    if (isRecent) recentMarksAll += q.marks;

    const entry = subMap.get(q.subject) ?? {
      totalQuestions: 0,
      totalMarks: 0,
      recentQuestions: 0,
      recentMarks: 0,
      mcqCount: 0,
      msqCount: 0,
      natCount: 0,
      topics: new Map(),
    };

    entry.totalQuestions += 1;
    entry.totalMarks += q.marks;
    if (isRecent) {
      entry.recentQuestions += 1;
      entry.recentMarks += q.marks;
    }
    if (q.type === "MCQ") entry.mcqCount += 1;
    else if (q.type === "MSQ") entry.msqCount += 1;
    else if (q.type === "NAT") entry.natCount += 1;

    const tRec = entry.topics.get(q.topic) ?? { count: 0, marks: 0 };
    tRec.count += 1;
    tRec.marks += q.marks;
    entry.topics.set(q.topic, tRec);

    subMap.set(q.subject, entry);

    const overallTopicKey = `${q.subject}::${q.topic}`;
    const ot = topicOverallMap.get(overallTopicKey) ?? {
      topic: q.topic,
      subject: q.subject,
      count: 0,
      marks: 0,
    };
    ot.count += 1;
    ot.marks += q.marks;
    topicOverallMap.set(overallTopicKey, ot);

    if (isRecent) {
      const yrRow = yearMap.get(q.year) ?? {
        year: q.year,
        total: 0,
        mcq: 0,
        msq: 0,
        nat: 0,
      };
      yrRow.total += 1;
      if (q.type === "MCQ") yrRow.mcq += 1;
      else if (q.type === "MSQ") yrRow.msq += 1;
      else if (q.type === "NAT") yrRow.nat += 1;
      yearMap.set(q.year, yrRow);
    }
  }

  const subjects: SubjectTrendRow[] = Array.from(subMap.entries())
    .map(([subject, s]) => ({
      subject,
      totalQuestions: s.totalQuestions,
      totalMarks: s.totalMarks,
      sharePct:
        totalMarksAll > 0 ? Math.round((s.totalMarks / totalMarksAll) * 100) : 0,
      recentQuestions: s.recentQuestions,
      recentMarks: s.recentMarks,
      recentSharePct:
        recentMarksAll > 0
          ? Math.round((s.recentMarks / recentMarksAll) * 100)
          : 0,
      mcqCount: s.mcqCount,
      msqCount: s.msqCount,
      natCount: s.natCount,
      topTopics: Array.from(s.topics.entries())
        .map(([topic, info]) => ({ topic, ...info }))
        .sort((a, b) => b.marks - a.marks)
        .slice(0, 5),
    }))
    .sort((a, b) => b.totalMarks - a.totalMarks);

  const topTopicsOverall = Array.from(topicOverallMap.values())
    .filter((t) => t.topic !== "Core Metallurgy")
    .sort((a, b) => b.marks - a.marks)
    .slice(0, 20);

  const recentMix = Array.from(yearMap.values()).sort((a, b) => b.year - a.year);

  return {
    totalQuestions: all.length,
    recentTotalQuestions: recentOnly.length,
    yearSpanLabel: "2007–2026",
    subjects,
    topTopicsOverall,
    recentMix,
  };
}
