import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-09",
  number: 9,
  partLabel: "Part III · Materials Testing",
  title: "Fatigue of Metals (S–N, Goodman & Paris Law)",
  subtitle:
    "Cyclic stress parameters (R, σ_m, σ_a), Basquin HCF & Coffin–Manson LCF total life curves, Goodman/Soderberg/Gerber mean-stress correction, Miner's linear damage & notch sensitivity q.",
  sourceRefs: ["George E. Dieter Ch. 12 (§12-1–§12-15)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "fatigue endurance limit Goodman Soderberg Miner Coffin-Manson notch sensitivity",
  sections: [
    {
      id: "me09-s1",
      heading: "9.1 S–N Curves: Low-Cycle (Coffin–Manson) vs. High-Cycle (Basquin)",
      body: [
        "Machine axles and turbine blades survive thousands of cycles until suddenly snapping at nominal stress far below $\\sigma_y$! On a logarithmic $S\\text{–}N$ plot, **two physical regimes** merge into the **total strain-life equation**:",
        "- **High-Cycle Fatigue (HCF, $N > 10^4\\text{–}10^5$, elastic stress control):** Obeys **Basquin's power law** $\\sigma_a = \\sigma_f'(2N_f)^b$ ($b \\approx -0.05\\text{ to }-0.12$). Carbon steels show a flat **endurance limit ($\\sigma_e \\approx 0.4\\text{–}0.5\\text{ UTS}$)** around $10^6\\text{–}10^7$ cycles thanks to C/N interstitial strain aging locking Stage-I slip bands; FCC Al/Cu alloys lack a sharp horizontal knee.\n- **Low-Cycle Fatigue (LCF, $N < 10^4$, cyclic plastic strain $\\Delta\\varepsilon_p$):** Obeys the **Coffin–Manson Law** $\\frac{\\Delta\\varepsilon_p}{2} = \\varepsilon_f'(2N_f)^c$ ($c \\approx -0.5\\text{ to }-0.7$). Notice: HCF wants **high strength**, whereas LCF resists plastic thermal strains via **high ductility ($\\varepsilon_f'$)**!",
      ],
    },
    {
      id: "me09-s2",
      heading: "9.2 Mean Stress (Goodman/Soderberg), Miner's Rule & Notch Sensitivity",
      body: [
        "Standard R. R. Moore rotating-bending tests have zero mean stress ($\\sigma_m = 0,\\; R = -1$). When real components carry a **tensile mean stress ($\\sigma_m > 0$)**, permissible alternating amplitude $\\sigma_a$ drops along three classic design lines connecting pure endurance limit $\\sigma_e$ on vertical axis to static failure on horizontal axis:",
        "1. **Soderberg (Most Conservative, yields at $\\sigma_y$):** $\\frac{\\sigma_a}{\\sigma_e} + \\frac{\\sigma_m}{\\sigma_y} = 1$.\n2. **Modified Goodman (Linear to $\\sigma_u = \\text{UTS}$):** $\\frac{\\sigma_a}{\\sigma_e} + \\frac{\\sigma_m}{\\sigma_u} = 1$.\n3. **Gerber (Parabolic to $\\sigma_u$):** $\\frac{\\sigma_a}{\\sigma_e} + \\left(\\frac{\\sigma_m}{\\sigma_u}\\right)^2 = 1$.",
        "*Remember!* Compressive residual surface stresses (**shot peening, nitriding, surface rolling**) make $\\sigma_m < 0$, **dramatically boosting fatigue endurance!** Under variable-amplitude spectra ($n_i$ cycles at stress $\\sigma_i$ whose life is $N_i$), failure arrives roughly when **Palmgren–Miner linear cumulative damage** hits unity: **$\\sum_i \\frac{n_i}{N_i} = 1$**.",
        "Also distinguish theoretical stress concentration $K_t$ from actual fatigue strength reduction factor $K_f = \\sigma_{e,\\text{smooth}}/\\sigma_{e,\\text{notched}}$ via **notch sensitivity $q$** ($0 \\le q \\le 1$): **$q = \\frac{K_f - 1}{K_t - 1}$**.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me09-ex1",
      title: "Designing Safe Alternating Stress via Goodman vs. Soderberg Criteria",
      problem:
        "A steel shaft ($\\sigma_y = 600\\text{ MPa},\\; \\text{UTS} = 800\\text{ MPa},\\; \\sigma_e = 360\\text{ MPa}$) operates with tensile mean stress $\\sigma_m = 200\\text{ MPa}$. Calculate maximum allowable alternating stress amplitude $\\sigma_a$ under both Goodman and Soderberg criteria (safety factor $= 1$).",
      steps: [
        "**Goodman:** $\\frac{\\sigma_a}{360} + \\frac{200}{800} = 1 \\implies \\frac{\\sigma_a}{360} = 1 - 0.25 = 0.75 \\implies \\sigma_a = 270\\text{ MPa}$.",
        "**Soderberg:** $\\frac{\\sigma_a}{360} + \\frac{200}{600} = 1 \\implies \\frac{\\sigma_a}{360} = 1 - 0.333 = 0.667 \\implies \\sigma_a = 240\\text{ MPa}$.",
      ],
      answer: "Goodman: $\\sigma_a = 270\\text{ MPa}$; Soderberg (more conservative): $\\sigma_a = 240\\text{ MPa}$.",
    },
    {
      id: "me09-ex2",
      title: "Variable-Amplitude Fatigue Life via Palmgren–Miner Rule",
      problem:
        "A suspension spring experiences alternating load cycles as follows: $40\\%$ at stress level $\\sigma_1$ ($N_1 = 10^5$ cycles) and $60\\%$ at $\\sigma_2$ ($N_2 = 5 \\times 10^5$ cycles). Estimate total mixed cycles $N_{\\text{total}}$ to failure.",
      steps: [
        "Set Miner damage sum per cycle $\\sum (f_i / N_i) = 1 / N_{\\text{total}}$:",
        "$$N_{\\text{total}}\\left(\\frac{0.40}{1.0\\times 10^5} + \\frac{0.60}{5.0\\times 10^5}\\right) = 1$$",
        "Sum fractions inside: $4.0\\times 10^{-6} + 1.2\\times 10^{-6} = 5.2\\times 10^{-6}\\text{ cycle}^{-1}$.",
        "Invert: $N_{\\text{total}} = \\frac{1}{5.2\\times 10^{-6}} = 1.923 \\times 10^5\\text{ cycles}$.",
      ],
      answer: "$N_{\\text{total}} \\approx 1.92 \\times 10^5\\text{ total cycles}$.",
    },
  ],
  checkpoints: [
    {
      id: "me09-q1",
      prompt: "Which surface engineering treatment most directly increases high-cycle fatigue life of an automotive leaf spring by clamping microcracks closed?",
      options: [
        "Coarse grain annealing",
        "Shot peening or surface induction hardening inducing **compressive residual surface stresses**",
        "Acid pickling producing shallow corrosion pits",
        "Electroplating brittle porous chromium with tensile residual cracks",
      ],
      correctIndex: 1,
      explanation:
        "Fatigue cracks almost always nucleate on free surfaces under tension; compressive residual stress acts like negative $\\sigma_m$, raising cyclic threshold dramatically.",
    },
    {
      id: "me09-q2",
      prompt: "In Low-Cycle Fatigue (LCF) dominated by thermal strain cycling below $10^3$ cycles, Coffin–Manson life correlates best with:",
      options: [
        "Ultimate tensile strength only",
        "True fracture ductility ($\\varepsilon_f'$) and cyclic plastic strain amplitude $\\Delta\\varepsilon_p$",
        "Brinell hardness above $600\\text{ HB}$",
        "Poisson's ratio",
      ],
      correctIndex: 1,
      explanation: "Under fixed cyclic plastic strain amplitude, tougher ductile alloys survive far more reversals than brittle ultrahigh-strength grades.",
    },
    {
      id: "me09-q3",
      prompt: "On an $S\\text{–}N$ fatigue fracture surface, the slow progressive Stage-II crack advance leaves microscopic ridges perpendicular to crack growth called:",
      options: ["River cleavage patterns", "Fatigue striations (alongside macroscopic beach/clamshell marks)", "Cup-and-cone dimples", "Lüders bands"],
      correctIndex: 1,
      explanation: "Each fatigue load cycle blunts and sharpens the tip, leaving one microscopic striation per stress cycle (contrasted with sudden brittle final overload area).",
    },
  ],
};
