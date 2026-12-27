import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-14",
  number: 14,
  partLabel: "Part IV · Plastic Forming",
  title: "Extrusion and Rod, Wire & Tube Drawing",
  subtitle:
    "Direct vs. indirect extrusion, extrusion ratio R_e, Johnson empirical pressure p = Y(a + b ln R_e), Sachs conical wire-drawing theory, optimal die angle, max ideal reduction (63%), & tube drawing.",
  sourceRefs: ["George E. Dieter Ch. 20 & Ch. 21 (§20-1–§21-11)"],
  estimatedMins: 28,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "extrusion ratio wire drawing Sachs optimal die angle 63% maximum reduction center burst",
  sections: [
    {
      id: "me14-s1",
      heading: "14.1 Direct vs. Indirect Extrusion & Extrusion Pressure",
      body: [
        "**Extrusion** forces a hot cylindrical billet (area $A_0$) under massive compressive pressure through a shaped die opening ($A_f$)—creating complex hollow/solid sections seamlessly because high triaxial **compression** suppresses brittle cracking! Quantified by **extrusion ratio $R_e = A_0 / A_f$** and **true strain $\\varepsilon = \\ln R_e$**:",
        "- **Direct (Forward) Extrusion:** Ram pushes billet along stationary container walls, forcing **huge billet–container wall friction** so ram pressure starts at a high breakout peak and falls linearly as billet shortens.\n- **Indirect (Backward) Extrusion:** Hollow die ram pushes into a closed stationary billet—zero billet-container sliding, cutting peak pressure by $25\\text{–}40\\%$!",
        "Accounting for ideal work ($\\ln R_e$), die friction, and **redundant shear**, practical extrusion pressure follows **Johnson's equation** ($a \\approx 0.8,\\; b \\approx 1.2\\text{–}1.5$):",
        "$$p_{\\text{ideal}} = \\bar{\\sigma}_0\\ln R_e, \\qquad p_{\\text{actual}} = \\bar{\\sigma}_0(a + b\\ln R_e) + \\text{container wall friction } \\left(\\frac{4\\tau_i L}{D_0}\\right)$$",
      ],
    },
    {
      id: "me14-s2",
      heading: "14.2 Wire Drawing Mechanics (Sachs Theory) & Optimal Die Angle",
      body: [
        "Notice the crucial mechanical contrast between extrusion (**pushing from behind**, huge $R_e = 10\\text{–}100$) and **wire/rod drawing** (**pulling the thin exit wire from ahead**, $r = 1 - A_f/A_0$)! Because the exit wire itself acts as a tensile rope, draw stress $\\sigma_d$ **must stay strictly below exit yield strength $\\sigma_0$** ($\\sigma_d \\le \\sigma_0$) or the wire snaps at the die exit (**theoretical maximum single-pass area reduction**!).",
        "- **Frictionless Ideal Wire Drawing ($\\mu = 0$, zero redundant work):** $\\sigma_d = \\bar{\\sigma}_0\\ln\\left(\\frac{A_0}{A_f}\\right) = \\bar{\\sigma}_0\\ln\\left(\\frac{1}{1-r}\\right)$. Setting $\\sigma_d = \\bar{\\sigma}_0$ yields maximum theoretical ideal reduction: $\\ln\\left(\\frac{1}{1-r_{\\max}}\\right) = 1 \\implies r_{\\max} = 1 - e^{-1} = 0.632 = \\mathbf{63.2\\%}$! (Practical passes take $20\\text{–}35\\%$ per die).\n- **Sachs Slab Equation With Conical Die Friction ($\\alpha$ = half-angle, $B = \\mu\\cot\\alpha$):**",
        "$$\\sigma_d = \\bar{\\sigma}_0\\left(\\frac{1 + B}{B}\\right)\\left[1 - \\left(\\frac{A_f}{A_0}\\right)^B\\right], \\qquad B = \\frac{\\mu}{\\tan\\alpha}$$",
        "- **Why an Optimal Die Angle $\\alpha^*$ Exists:** Too small $\\alpha$ makes contact length huge $\\implies$ **die friction blows up**; too large $\\alpha$ makes metal bend sharply $\\implies$ **redundant shear blows up** (and risks **center-burst / chevron defects** at small reduction + wide $\\alpha$!). Minimum draw stress sits at $\\alpha^* \\approx 6^\\circ\\text{–}12^\\circ$!",
      ],
      diagram: {
        id: "wire-drawing-fld",
        title: "Interactive Wire-Drawing Die Half-Angle Optimization",
        source: "Dieter Ch. 21",
        caption:
          "Inspect the trade-off between sliding die friction ($\\propto 1/\\alpha$) and internal redundant shear ($\\propto \\alpha$) defining optimal draw angle $\\alpha^*$.",
      },
    },
  ],
  workedExamples: [
    {
      id: "me14-ex1",
      title: "Maximum Ideal Single-Pass Reduction & Sachs Conical Draw Stress",
      problem:
        "A $10.0\\text{ mm}$ diameter copper rod ($\\bar{\\sigma}_0 = 220\\text{ MPa}$) is cold drawn down to $8.0\\text{ mm}$ diameter through a carbide die of half-angle $\\alpha = 10^\\circ$ with friction coefficient $\\mu = 0.08$. Calculate: **(a)** area reduction $r$, **(b)** Sachs parameter $B$, and **(c)** required draw stress $\\sigma_d$ (checking against exit yield!).",
      steps: [
        "(a) Area ratio: $A_f / A_0 = (8.0 / 10.0)^2 = 0.640 \\implies$ reduction $r = 1 - 0.640 = 36.0\\%$.",
        "(b) Compute $B = \\mu / \\tan(10^\\circ) = 0.08 / 0.1763 = 0.4537$.",
        "(c) Substitute into Sachs formula: $\\sigma_d = 220\\left(\\frac{1 + 0.4537}{0.4537}\\right)\\left[1 - (0.640)^{0.4537}\\right]$.",
        "Evaluate $(0.640)^{0.4537} = 0.8168 \\implies 1 - 0.8168 = 0.1832$. Ratio $(1.4537 / 0.4537) = 3.204$.",
        "$\\sigma_d = 220 \\times 3.204 \\times 0.1832 = 129.1\\text{ MPa} < 220\\text{ MPa}$ (draws cleanly without wire breakage; note adding $\\Phi$ redundant factor raises $\\sigma_d$ slightly!).",
      ],
      answer: "$r = 36.0\\%$, $B = 0.454$, $\\sigma_d = 129.1\\text{ MPa}$ ($< \\bar{\\sigma}_0 = 220\\text{ MPa}$).",
    },
    {
      id: "me14-ex2",
      title: "Ram Force in Direct Extrusion Using Johnson's Equation",
      problem:
        "A $150\\text{ mm}$ diameter Al billet ($\\bar{\\sigma}_0 = 140\\text{ MPa}$) is extruded to a $30\\text{ mm}$ rod. Neglecting container friction ($L \\to 0$), estimate extrusion pressure using Johnson's formula $p = \\bar{\\sigma}_0(0.8 + 1.5\\ln R_e)$.",
      steps: [
        "Extrusion ratio: $R_e = A_0 / A_f = (150 / 30)^2 = 25.0$.",
        "$\\ln(25) = 3.219$.",
        "Pressure: $p = 140(0.8 + 1.5 \\times 3.219) = 140(5.628) = 788\\text{ MPa}$.",
      ],
      answer: "$p \\approx 788\\text{ MPa}$.",
    },
  ],
  checkpoints: [
    {
      id: "me14-q1",
      prompt: "Ignoring friction and work hardening, what is the absolute theoretical maximum cross-sectional area reduction $r_{\\max}$ achievable in a single **wire-drawing** pass?",
      options: ["$36.8\\%$", "$50.0\\%$", "$63.2\\%\\;(1 - e^{-1})$", "$99.0\\%$"],
      correctIndex: 2,
      explanation: "Setting $\\sigma_d = \\bar{\\sigma}_0\\ln(A_0/A_f) = \\bar{\\sigma}_0$ yields $A_f/A_0 = 1/e = 0.368 \\implies r_{\\max} = 63.2\\%$.",
    },
    {
      id: "me14-q2",
      prompt: "Which process factor is primarily responsible for the initial higher peak ram pressure at the start of **direct** extrusion vs. **indirect** extrusion?",
      options: [
        "Die land friction only",
        "Sliding shear friction between the moving full-length billet skin and stationary container cylinder",
        "Elastic buckling of exit rod",
        "Strain-rate hardening at die exit",
      ],
      correctIndex: 1,
      explanation: "In direct extrusion, the entire billet slides inside the container ($4\\tau_i L / D_0$), creating the high breakout hump absent in indirect extrusion.",
    },
    {
      id: "me14-q3",
      prompt: "When using very small die reductions combined with steep (large) die angles $\\alpha$, plastic zones fail to penetrate the core completely, generating centerline hydrostatic tension that causes:",
      options: [
        "Orange-peel surface finish",
        "Internal **central-burst (chevron / arrowhead) fracture**",
        "Earing",
        "Pipe cavity",
      ],
      correctIndex: 1,
      explanation: "High die angle + light draft (large $\\Delta = h/L$ parameter) creates tensile axis stress inside wire/extrusion cores, ripping periodic chevron cracks.",
    },
  ],
};
