import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-12",
  number: 12,
  partLabel: "Part IV · Plastic Forming",
  title: "Forging Analysis & Friction Hills",
  subtitle:
    "Open-die vs. closed-die forging, slab equilibrium & friction-hill pressure peak p(x) under Coulomb sliding vs. full sticking friction, forging load estimation, and barreling/lap defects.",
  sourceRefs: ["George E. Dieter Ch. 18 (§18-1–§18-8)"],
  estimatedMins: 26,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "forging friction hill slab method Coulomb sticking barreling flash",
  sections: [
    {
      id: "me12-s1",
      heading: "12.1 Why Die Pressure Far Exceeds Uniaxial Yield (The Friction Hill)",
      body: [
        "Compress a flat metal slab of thickness $h$ and width $2a$ between two rough flat platens. Even though flow stress of the alloy is $\\sigma_0'$ ($= \\frac{2}{\\sqrt{3}}\\sigma_0$ in plane strain), squeezing the slab tries to push metal radially outward while die friction $\\tau_i$ drags it back inward! Wait—using Dieter's **slab equilibrium balance** over strip $dx$ ($h\\,d\\sigma_x + 2\\tau_i\\,dx = 0$) plus yield ($\\sigma_x - (-p) = \\sigma_0'$), compressive die pressure $p(x)$ climbs steeply from the free edge ($x = a$, where $p = \\sigma_0'$) inward to a sharp **central peak (**Friction Hill**)**:",
        "1. **Plane-Strain Coulomb Sliding ($\\tau_i = \\mu p$):** Pressure rises *exponentially* toward centerline $x = 0$:",
        "$$p(x) = \\sigma_0'\\,\\exp\\left[\\frac{2\\mu}{h}(a - x)\\right], \\qquad p_{\\text{avg}} \\approx \\sigma_0'\\left(1 + \\frac{\\mu a}{h}\\right) \\;(\\text{small } \\mu a/h)$$",
        "2. **Plane-Strain Sticking Friction ($\\tau_i = k = \\sigma_0'/2$ Tresca or $\\sigma_0/\\sqrt{3}$):** Pressure rises *linearly* as a straight tent roof:",
        "$$p(x) = \\sigma_0'\\left(1 + \\frac{a - x}{h}\\right), \\qquad p_{\\text{avg}} = \\sigma_0'\\left(1 + \\frac{a}{2h}\\right) = \\sigma_0'\\left(1 + \\frac{w}{4h}\\right)$$",
        "Look at $a / h$ in the denominator! **Thin wide pancakes (small $h$, large $w = 2a$) multiply die pressure $3\\times\\text{–}10\\times$**—explaining why stamping thin flash gutters in closed-die forging pushes metal upward into die cavities instead of squeezing out!",
      ],
      diagram: {
        id: "rolling-forging",
        title: "Interactive Friction Hill (Forging) & Flat Rolling Force Explorer",
        source: "Dieter Ch. 18 & Ch. 19",
        caption:
          "Compare Coulomb exponential friction hill vs. sticking roof pressure across aspect ratio $w/h$, and examine neutral-point pressure peaking in flat rolling.",
      },
    },
    {
      id: "me12-s2",
      heading: "12.2 Forging Equipment, Flash Design & Defects",
      body: [
        "- **Closed-Die Flash Gutter:** Precision excess metal squeezes into a narrow thin outer **flash land** whose giant friction-hill resistance raises internal cavity pressure cleanly, filling intricate ribs while protecting dies from colliding.\n- **Defects:** **Barreling** (friction at cold dies retards ends while unrestrained mid-height bulges out, creating tensile hoop cracking!), **Cold shut / lap** (folds of metal squeezing over unjoined ribs during improper die radii), and **Internal center-burst (chevron cracking)** under small $h/L$ cross-forging hydrostatic tension.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me12-ex1",
      title: "Calculating Peak & Average Pressure in Plane-Strain Sticking Forging",
      problem:
        "A $100\\text{ mm}$ wide strip ($2a = 100\\text{ mm} \\implies a = 50\\text{ mm}$), $200\\text{ mm}$ long into the page, is compressed isothermally at $h = 10\\text{ mm}$ in plane strain under **full sticking friction** ($\\tau_i = k$). If uniaxial flow stress is $\\sigma_0 = 150\\text{ MPa}$ (use Tresca plane strain $\\sigma_0' = 150\\text{ MPa}$ or von Mises $\\sigma_0' = 1.155(150) = 173.2\\text{ MPa}$), compute peak centerline pressure and total press load using von Mises.",
      steps: [
        "Plane-strain yield strength (von Mises): $\\sigma_0' = \\frac{2}{\\sqrt{3}}(150) = 173.2\\text{ MPa}$.",
        "Ratio $a / h = 50 / 10 = 5.0$.",
        "Peak centerline pressure at $x = 0$: $p_{\\max} = \\sigma_0'(1 + a/h) = 173.2(1 + 5.0) = 1039\\text{ MPa}$ ($6\\times$ higher than $\\sigma_0'$!).",
        "Average die pressure: $p_{\\text{avg}} = \\sigma_0'\\left(1 + \\frac{a}{2h}\\right) = 173.2(1 + 2.5) = 606.2\\text{ MPa}$.",
        "Total forging load: $F = p_{\\text{avg}} \\times (0.100\\text{ m} \\times 0.200\\text{ m}) = (606.2\\times 10^6)(0.020) = 12.12\\text{ MN}$.",
      ],
      answer: "$p_{\\max} = 1039\\text{ MPa}$, $p_{\\text{avg}} = 606\\text{ MPa}$, total load $F = 12.1\\text{ MN}$.",
    },
    {
      id: "me12-ex2",
      title: "Axisymmetric Cylindrical Disk Forging Load Formula",
      problem:
        "Contrast Dieter's axisymmetric circular cylinder (radius $R$, height $h$) Coulomb forging formula against plane strain: $p_{\\text{avg}} = \\sigma_0\\left(1 + \\frac{2\\mu R}{3h}\\right)$ (for small $\\mu R/h$). If an unlubricated cylinder ($R = 30\\text{ mm},\\; h = 15\\text{ mm},\\; \\mu = 0.25$) has $\\sigma_0 = 200\\text{ MPa}$, find $p_{\\text{avg}}$ and forging force.",
      steps: [
        "Compute geometric correction: $\\frac{2\\mu R}{3h} = \\frac{2(0.25)(30)}{3(15)} = 0.333$.",
        "Average pressure: $p_{\\text{avg}} = 200(1 + 0.333) = 266.7\\text{ MPa}$.",
        "Area $A = \\pi (0.030)^2 = 2.827\\times 10^{-3}\\text{ m}^2 \\implies F = 266.7\\times 10^6 \\times 2.827\\times 10^{-3} = 754\\text{ kN}$.",
      ],
      answer: "$p_{\\text{avg}} = 266.7\\text{ MPa}$, press force $F = 754\\text{ kN}$.",
    },
  ],
  checkpoints: [
    {
      id: "me12-q1",
      prompt: "In flat open-die forging of a wide thin workpiece, why does pressure drop sharply from the centerline out toward the free edges?",
      options: [
        "Metal cools faster at the center",
        "Accumulated inward interfacial friction forces drop linearly to zero as metal approaches the free edge ($\\sigma_x = 0$ at $x=a$)",
        "Center has larger grain size",
        "Lubricant collects at the centerline",
      ],
      correctIndex: 1,
      explanation: "Integrating shear stress outward from the center hits atmospheric pressure ($\\sigma_x = 0 \\implies p = \\sigma_0'$) at free edges, creating the classic **friction hill**.",
    },
    {
      id: "me12-q2",
      prompt: "During open-die upset compression of a cylindrical billet, reducing workpiece height $h$ by $50\\%$ at constant volume while $\\mu$ stays non-zero causes total forging force to skyrocket primarily because:",
      options: [
        "Young's modulus doubles",
        "Both contact area $A$ doubles AND aspect-ratio multiplier $(1 + \\frac{2\\mu R}{3h})$ shoots sharply upward!",
        "Strain rate drops to zero",
        "Recrystallization makes steel brittle",
      ],
      correctIndex: 1,
      explanation: "Thinning $h$ expands $R$ AND narrows $h$, amplifying $R/h$ inside the friction hill multiplier while contact area simultaneously expands!",
    },
    {
      id: "me12-q3",
      prompt: "What simple process change immediately eliminates **barreling** during room-temperature compression testing?",
      options: [
        "Increasing press speed $10\\times$",
        "Applying effective low-friction boundary lubrication (PTFE/MoS2) + Concentric end grooves to approach uniform frictionless compression",
        "Using rougher unground platens",
        "Doubling specimen radius",
      ],
      correctIndex: 1,
      explanation: "Zero friction ($\\mu \\to 0$) removes radial shear restraint at platen faces so top and bottom expand radially identically with mid-height.",
    },
  ],
};
