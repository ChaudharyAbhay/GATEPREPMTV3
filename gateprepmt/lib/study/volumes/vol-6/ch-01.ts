import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-01",
  number: 1,
  partLabel: "Part I · Mechanical Fundamentals",
  title: "Introduction: Stress, Strain & Flow Curves",
  subtitle:
    "Strength of materials continuum assumptions, normal vs. shear stress components, elastic vs. plastic response, true stress–true strain flow curves, and failure modes.",
  sourceRefs: ["George E. Dieter Ch. 1 (§1-1–§1-9)"],
  estimatedMins: 18,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Dieter stress strain flow curve true strain elastic plastic failure",
  sections: [
    {
      id: "me01-s1",
      heading: "1.1 Continuum Viewpoint & Concept of Stress at a Point",
      body: [
        "Mechanical metallurgy bridges atomistic crystal physics with continuum design formulas. Although real metals are polycrystalline grains riddled with dislocations and precipitates, macroscopic **continuum mechanics** treats a piece larger than several grains as homogeneous and isotropic by averaging over crystal orientations.",
        "Any internal cross-section cut through a loaded body experiences force vectors $\\Delta\\mathbf{P}$ over area $\\Delta A$. Resolving $\\lim_{\\Delta A\\to 0} \\Delta\\mathbf{P}/\\Delta A$ perpendicular and parallel to the cut defines **normal stress $\\sigma$** (tensile $+$, compressive $-$) and **shear stress $\\tau$**.",
        "Why doesn't tensile load $F$ divided by fixed initial area $A_0$ describe large metalworking strains accurately? Because a rolling pass or wire draw may elongate a bar $400\\%$; engineering strain $\\varepsilon = (L - L_0)/L_0$ stops adding cleanly over consecutive steps! Adding infinitesimal increments $d\\varepsilon_T = dL / L$ defines additive **true (logarithmic) strain $\\varepsilon_T$** paired with instantaneous **true stress $\\sigma_T = F / A$**.",
      ],
    },
    {
      id: "me01-s2",
      heading: "1.2 What Constitutes Mechanical Failure?",
      body: [
        "Dieter highlights that engineering failure means a part ceases to do its job safely—occurring in three fundamental ways:\n1. **Excessive Elastic Deformation:** Excessive deflection or elastic buckling of columns.\n2. **Excessive Plastic Yielding:** Permanent shape distortion ruining precision tolerances.\n3. **Fracture (Separation):** Sudden brittle cleavage below $\\sigma_y$, fatigue cracking under repeated cycles, or ductile rupture.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me01-ex1",
      title: "Additivity of True Strain vs. Non-Additivity of Engineering Strain",
      problem:
        "A rod of length $100\\text{ mm}$ is stretched to $120\\text{ mm}$ in Pass 1, then from $120\\text{ mm}$ to $150\\text{ mm}$ in Pass 2. Show that true strains add directly while engineering strains do not.",
      steps: [
        "Pass 1 engineering strain: $e_1 = (120 - 100)/100 = +0.20$. Pass 2 engineering strain: $e_2 = (150 - 120)/120 = +0.25$. Sum $e_1 + e_2 = 0.45 \\neq e_{\\text{total}} = (150-100)/100 = 0.50$!",
        "Now check true strains: $\\varepsilon_1 = \\ln(120/100) = 0.1823$; $\\varepsilon_2 = \\ln(150/120) = 0.2231$. Sum $\\varepsilon_1 + \\varepsilon_2 = 0.4055 = \\ln(150/100)$ identically!",
      ],
      answer: "True strains sum strictly ($\\varepsilon_{\\text{total}} = 0.4055$), unlike engineering strains ($0.20 + 0.25 \\neq 0.50$).",
    },
    {
      id: "me01-ex2",
      title: "Ductility Contrast: % Reduction of Area vs. True Fracture Strain",
      problem:
        "A steel tensile specimen ($d_0 = 12.8\\text{ mm}$) fractures at neck diameter $d_f = 8.4\\text{ mm}$. Compute percentage reduction of area $q$ and true fracture strain $\\varepsilon_f$.",
      steps: [
        "Area ratio: $A_0 / A_f = (d_0 / d_f)^2 = (12.8 / 8.4)^2 = 2.322$.",
        "Reduction of area: $q = 1 - \\frac{A_f}{A_0} = 1 - \\frac{1}{2.322} = 0.569 = 56.9\\%$.",
        "True fracture strain: $\\varepsilon_f = \\ln\\left(\\frac{A_0}{A_f}\\right) = \\ln(2.322) = 0.842$.",
      ],
      answer: "$\\text{RA} = 56.9\\%$, $\\varepsilon_f = 0.842$.",
    },
  ],
  checkpoints: [
    {
      id: "me01-q1",
      prompt: "True strain equals engineering strain ($\\varepsilon_T \\approx e$) most closely when deformation is:",
      options: [
        "Very large ($e > 1.0$)",
        "Very small ($e \\ll 0.02$, as in linear elasticity)",
        "Strictly torsional",
        "Measured past necking",
      ],
      correctIndex: 1,
      explanation: "Taylor expanding $\\ln(1 + e) = e - e^2/2 + \\dots$ matches $e$ closely only when $e$ is small.",
    },
    {
      id: "me01-q2",
      prompt: "If a wire is elongated by $50\\%$ engineering strain ($e = 0.50$) uniformly, what true tensile strain $\\varepsilon_T$ was imposed?",
      options: ["$0.35$", "$0.405$", "$0.50$", "$0.693$"],
      correctIndex: 1,
      explanation: "$\\varepsilon_T = \\ln(1 + 0.50) = \\ln(1.5) = 0.4055$.",
    },
    {
      id: "me01-q3",
      prompt: "Compression reducing thickness by $50\\%$ gives true compressive strain magnitude equal to a tensile elongation of:",
      options: ["$+50\\%$", "$+100\\%$ ($e = 1.0$, doubling length!)", "$+25\\%$", "$+200\\%$"],
      correctIndex: 1,
      explanation: "$|\\varepsilon| = \\ln(2) = 0.693$, matching doubling length ($e = +100\\%$) in tension!",
    },
  ],
};
