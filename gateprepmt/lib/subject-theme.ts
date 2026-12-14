export interface SubjectVisualStyle {
  badgeClass: string;
  iconBoxClass: string;
  barClass: string;
}

const DEFAULT_STYLE: SubjectVisualStyle = {
  badgeClass:
    "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300",
  iconBoxClass:
    "border-border bg-accent text-accent-foreground",
  barClass: "bg-primary",
};

const SUBJECT_STYLES: Record<string, SubjectVisualStyle> = {
  "Physical Metallurgy": {
    badgeClass:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300",
    iconBoxClass:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300",
    barClass: "bg-blue-600 dark:bg-blue-500",
  },
  "Thermodynamics & Rate Processes": {
    badgeClass:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-300",
    iconBoxClass:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-300",
    barClass: "bg-amber-600 dark:bg-amber-500",
  },
  "Extractive Metallurgy": {
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300",
    iconBoxClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300",
    barClass: "bg-emerald-600 dark:bg-emerald-500",
  },
  "Mechanical Metallurgy": {
    badgeClass:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/60 dark:text-rose-300",
    iconBoxClass:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/60 dark:text-rose-300",
    barClass: "bg-rose-600 dark:bg-rose-500",
  },
  "Manufacturing Processes": {
    badgeClass:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/60 dark:bg-violet-950/60 dark:text-violet-300",
    iconBoxClass:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/60 dark:bg-violet-950/60 dark:text-violet-300",
    barClass: "bg-violet-600 dark:bg-violet-500",
  },
  "Engineering Mathematics": {
    badgeClass:
      "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-800/60 dark:bg-cyan-950/60 dark:text-cyan-300",
    iconBoxClass:
      "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-800/60 dark:bg-cyan-950/60 dark:text-cyan-300",
    barClass: "bg-cyan-600 dark:bg-cyan-500",
  },
  "General Aptitude": {
    badgeClass:
      "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800/60 dark:bg-teal-950/60 dark:text-teal-300",
    iconBoxClass:
      "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800/60 dark:bg-teal-950/60 dark:text-teal-300",
    barClass: "bg-teal-600 dark:bg-teal-500",
  },
};

export function getSubjectStyle(subject: string): SubjectVisualStyle {
  return SUBJECT_STYLES[subject] ?? DEFAULT_STYLE;
}
