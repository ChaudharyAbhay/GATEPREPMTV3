import { STUDY_VOLUME_CATALOG } from "@/lib/study/catalog";
import type { StudyVolumeSlug } from "@/lib/study/types";

export interface TextbookLinkRef {
  volumeSlug: StudyVolumeSlug;
  volumeNumber: number;
  volumeShortTitle: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  href: string;
}

interface RuleEntry {
  patterns: RegExp[];
  volumeSlug: StudyVolumeSlug;
  chapterId: string;
}

const KEYWORD_RULES: RuleEntry[] = [
  // Phase Transformations (Vol 2) & Heat Treatment
  {
    patterns: [/\b(martensite|bain strain|koistinen|temper(ed|ing))\b/i],
    volumeSlug: "phase-transformations",
    chapterId: "pt-06",
  },
  {
    patterns: [/\b(spinodal|gp zone|ostwald|age harden|precipitat|pearlite|bainite|jmak|avrami)\b/i],
    volumeSlug: "phase-transformations",
    chapterId: "pt-05",
  },
  {
    patterns: [/\b(constitutional supercooling|scheil|homogeneous nucleat|heterogeneous nucleat|jackson)\b/i],
    volumeSlug: "phase-transformations",
    chapterId: "pt-04",
  },
  {
    patterns: [/\b(dihedral|zener|coherent|semicoherent|read-shockley|grain boundary energy)\b/i],
    volumeSlug: "phase-transformations",
    chapterId: "pt-03",
  },
  {
    patterns: [/\b(darken|kirkendall|interdiffus)\b/i],
    volumeSlug: "phase-transformations",
    chapterId: "pt-02",
  },

  // Physical Metallurgy (Vol 1)
  {
    patterns: [/\b(bragg|xrd|x-ray|miller|bravais|fcc|bcc|hcp|void|apf|packing factor|interplanar)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-03",
  },
  {
    patterns: [/\b(bonding|lennard|madelung|ionic character|pauling|van der waals|potential well)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-02",
  },
  {
    patterns: [/\b(vacanc|hume-rothery|schottky|frenkel|astm grain)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-04",
  },
  {
    patterns: [/\b(fick|carburiz|erf|error function|diffusiv)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-05",
  },
  {
    patterns: [/\b(ttt|cct|jacks|isothermal transformation|austemper|martemper|hardenability|jominy)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-10",
  },
  {
    patterns: [/\b(fe-c|fe3c|cementite|eutectoid|eutectic|peritectic|lever rule|gibbs phase|hypoeutectoid|hypereutectoid|austenite|ferrite)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-09",
  },
  {
    patterns: [/\b(cast iron|nodular|ductile iron|gray iron|stainless|sensitiz|weld decay|superalloy)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-11",
  },
  {
    patterns: [/\b(ceramic|silicate|refract|composite|rule of mixture|voigt|reuss)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-12",
  },
  {
    patterns: [/\b(corros|pilling|bedworth|pourbaix|evans|galvanic|passiv|sacrificial)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-13",
  },
  {
    patterns: [/\b(matthiessen|wiedemann|hall effect|ferromagnet|curie|hysteresis|semiconductor|band gap|superconduct|magnetic)\b/i],
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-14",
  },

  // Thermodynamics (Vol 3)
  {
    patterns: [/\b(ellingham|boudouard|oxygen partial pressure|dissociation pressure)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-12",
  },
  {
    patterns: [/\b(sievert|wagner|interaction parameter|1 wt%|henrian|kellogg|slag basicity)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-13",
  },
  {
    patterns: [/\b(nernst|electrochem|emf|cell potential|faraday|zirconia sensor)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-14",
  },
  {
    patterns: [/\b(raoult|henry|gibbs-duhem|regular solution|activity coefficient|excess)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-09",
  },
  {
    patterns: [/\b(clapeyron|clausius|trouton|richard|vapor pressure|triple point)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-07",
  },
  {
    patterns: [/\b(fugacity|compressibility|van der waals|real gas)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-08",
  },
  {
    patterns: [/\b(kirchhoff|debye|dulong|third law|heat capacity)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-06",
  },
  {
    patterns: [/\b(maxwell|helmholtz|gibbs-helmholtz|chemical potential)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-05",
  },
  {
    patterns: [/\b(carnot|entropy|second law|clausius inequality|irreversib)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-03",
  },
  {
    patterns: [/\b(van 't hoff|van t hoff|kp|le chatelier)\b/i],
    volumeSlug: "thermodynamics",
    chapterId: "th-11",
  },

  // Transport Phenomena (Vol 4)
  {
    patterns: [/\b(shrinking core|sherwood|schmidt|chilton-colburn|mass transfer)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-12",
  },
  {
    patterns: [/\b(stagnant film|stefan tube|equimolar counter)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-11",
  },
  {
    patterns: [/\b(radiation|stefan-boltzmann|emissivity|view factor|blackbody|wien)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-09",
  },
  {
    patterns: [/\b(nusselt|dittus|ranz-marshall|grashof|rayleigh|convecti)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-08",
  },
  {
    patterns: [/\b(biot|lumped|fourier number|transient heat)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-07",
  },
  {
    patterns: [/\b(thermal resistance|critical radius|composite wall|heat conduction)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-06",
  },
  {
    patterns: [/\b(hagen|poiseuille|reynolds|navier|fanning|stokes|ergun|packed bed|viscosity|fluid)\b/i],
    volumeSlug: "transport-phenomena",
    chapterId: "tp-04",
  },

  // Extractive Metallurgy (Vol 5)
  {
    patterns: [/\b(blast furnace|rist|raceway|hot metal|tuyere|direct reduction)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-09",
  },
  {
    patterns: [/\b(bof|ld converter|eaf|foamy slag|oxygen steelmaking|q-bop)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-11",
  },
  {
    patterns: [/\b(ladle|rh degas|vacuum degas|aod|vod|deoxidation|calcium treatment)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-12",
  },
  {
    patterns: [/\b(dephosphor|desulphur|desulfur|hot metal pre-treatment)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-10",
  },
  {
    patterns: [/\b(flotation|xanthate|comminution|bond|rittinger|kick|hydrocyclone|beneficiation|mineral processing)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-03",
  },
  {
    patterns: [/\b(bayer|hall-heroult|hall-héroult|cryolite|pidgeon|ferroalloy|red mud)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-06",
  },
  {
    patterns: [/\b(matte|peirce-smith|flash smelting|blister copper|jarosite|imperial smelting|mond)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-07",
  },
  {
    patterns: [/\b(kroll|ticl4|zirconium|hafnium|cyanidation|elsner)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-08",
  },
  {
    patterns: [/\b(zone refining|pfann|electrorefining|anode slime|liquation|van arkel)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-05",
  },
  {
    patterns: [/\b(roasting|calcination|leaching|cementation|solvent extraction|electrowinning|hydrometallurgy)\b/i],
    volumeSlug: "extractive-metallurgy",
    chapterId: "ex-04",
  },

  // Mechanical Metallurgy & Forming (Vol 6)
  {
    patterns: [/\b(mohr|principal stress|deviatoric|hydrostatic|poisson)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-02",
  },
  {
    patterns: [/\b(tresca|von mises|yield criterion|octahedral shear)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-03",
  },
  {
    patterns: [/\b(schmid|critical resolved|stacking fault|cross-slip|twinning)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-04",
  },
  {
    patterns: [/\b(hall-petch|taylor factor|orowan|bauschinger|cottrell|luders|lüders|strain aging|texture)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-05",
  },
  {
    patterns: [/\b(burgers|frank-read|peach-koehler|lomer|climb|jog|dislocation)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-06",
  },
  {
    patterns: [/\b(griffith|k_ic|kic|fracture toughness|lefm|snoek|internal friction|cleavage)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-07",
  },
  {
    patterns: [/\b(hollomon|considere|considère|necking|bridgman|torsion|vickers|brinell|meyer|hardness)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-08",
  },
  {
    patterns: [/\b(fatigue|goodman|soderberg|miner|paris|coffin-manson|basquin|endurance)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-09",
  },
  {
    patterns: [/\b(creep|larson-miller|nabarro|coble|dbtt|charpy|residual stress)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-10",
  },
  {
    patterns: [/\b(forging|friction hill|barreling)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-12",
  },
  {
    patterns: [/\b(rolling|draft|neutral point|forward slip|bite angle)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-13",
  },
  {
    patterns: [/\b(extrusion|wire drawing|sachs|center burst|mandrel)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-14",
  },
  {
    patterns: [/\b(deep drawing|ldr|lankford|springback|blanking|earing|forming limit|fld)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-15",
  },
  {
    patterns: [/\b(chvorinov|riser|sprue|gating|casting|welding|haz|carbon equivalent|ndt|ultrasonic|radiography|penetrant|powder|sinter)\b/i],
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-16",
  },
];

const SUBJECT_DEFAULTS: Record<string, { volumeSlug: StudyVolumeSlug; chapterId: string }> = {
  "Physical Metallurgy": { volumeSlug: "physical-metallurgy", chapterId: "pm-09" },
  "Thermodynamics & Rate Processes": { volumeSlug: "thermodynamics", chapterId: "th-05" },
  "Extractive Metallurgy": { volumeSlug: "extractive-metallurgy", chapterId: "ex-04" },
  "Mechanical Metallurgy": { volumeSlug: "mechanical-metallurgy", chapterId: "me-05" },
  "Manufacturing Processes": { volumeSlug: "mechanical-metallurgy", chapterId: "me-16" },
};

function buildRef(volumeSlug: StudyVolumeSlug, chapterId: string): TextbookLinkRef | null {
  const vol = STUDY_VOLUME_CATALOG.find((v) => v.slug === volumeSlug);
  if (!vol) return null;
  const ch = vol.chapterTitles.find((c) => c.id === chapterId) ?? vol.chapterTitles[0];
  if (!ch) return null;
  return {
    volumeSlug: vol.slug,
    volumeNumber: vol.volumeNumber,
    volumeShortTitle: vol.shortTitle,
    chapterId: ch.id,
    chapterNumber: ch.number,
    chapterTitle: ch.title,
    href: `/study/${vol.slug}?ch=${ch.id}`,
  };
}

export function resolveQuestionTextbookRef(input: {
  subject?: string;
  topic?: string;
  text?: string;
}): TextbookLinkRef | null {
  const subject = input.subject ?? "";
  if (subject === "Engineering Mathematics" || subject === "General Aptitude") {
    return null;
  }

  const searchable = `${input.topic ?? ""} ${input.text ?? ""}`;
  for (const rule of KEYWORD_RULES) {
    if (rule.patterns.some((re) => re.test(searchable))) {
      return buildRef(rule.volumeSlug, rule.chapterId);
    }
  }

  const fallback = SUBJECT_DEFAULTS[subject];
  return fallback ? buildRef(fallback.volumeSlug, fallback.chapterId) : null;
}

export function resolveSubjectTextbookRef(subject: string): TextbookLinkRef | null {
  const fallback = SUBJECT_DEFAULTS[subject];
  if (!fallback) return null;
  const vol = STUDY_VOLUME_CATALOG.find((v) => v.slug === fallback.volumeSlug);
  if (!vol) return null;

  // For Manufacturing Processes, land on Part IV Metalworking (Ch. 11) rather than end-of-book Ch. 16
  const startChId =
    subject === "Manufacturing Processes" ? "me-11" : vol.chapterTitles[0]?.id;
  if (!startChId) return null;

  return buildRef(vol.slug, startChId);
}
