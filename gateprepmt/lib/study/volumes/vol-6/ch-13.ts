import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-13",
  number: 13,
  partLabel: "Part IV · Plastic Forming",
  title: "Rolling of Metals: Draft, Neutral Point & Roll Force",
  subtitle:
    "Geometry of roll bite (projected arc length √(R Δh), maximum draft Δh_max = μ² R), forward slip & neutral no-slip point, roll separating force F, torque, crown & rolling defects.",
  sourceRefs: ["George E. Dieter Ch. 19 (§19-1–§19-13)"],
  estimatedMins: 28,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "flat rolling draft bite angle neutral point forward slip roll force torque",
  sections: [
    {
      id: "me13-s1",
      heading: "13.1 Bite Condition, Maximum Draft & Arc of Contact",
      body: [
        "For two counter-rotating rolls of radius $R$ to naturally pull a slab of thickness $h_0$ into the roll gap down to $h_f$ without slipping uselessly at entry, the horizontal inward **friction drag component** ($\\mu N\\cos\\alpha$) must equal or exceed the horizontal **normal repulsion** ($N\\sin\\alpha$): $\\tan\\alpha \\le \\mu$. Using small-angle geometry ($\\cos\\alpha \\approx 1 - \\alpha^2/2 \\approx 1 - \\Delta h / (2R)$), we derive two indispensable rolling formulas:",
        "$$L_p \\approx \\sqrt{R\\,\\Delta h}, \\qquad \\Delta h_{\\max} = h_0 - h_f = \\mu^2\\, R \\qquad (\\alpha_{\\max} = \\tan^{-1}\\mu)$$",
        "Notice the crisp practical consequence: if cold rolling with sleek oil cuts $\\mu$ from $0.25$ down to $0.05$, maximum biteable draft drops $25\\times$ unless you feed with **entry push/tension** or use larger-diameter rolls ($R$)! Conversely, thin foil rolling hits elastic roll-flattening limits (**Hitchcock equation** modifying $R \\to R'$) requiring **small work rolls backed by massive backup rolls** (4-high / Sendzimir 20-high clusters!).",
      ],
    },
    {
      id: "me13-s2",
      heading: "13.2 Neutral (No-Slip) Point, Forward Slip, Roll Force & Torque",
      body: [
        "Volume flow rate per unit width $Q/w = h\\, v$ remains constant throughout the roll gap ($h_0 v_0 = h_n v_n = h_f v_f$), so strip speed increases continuously from entry ($v_0 < v_{\\text{roll}}$) to exit ($v_f > v_{\\text{roll}}$)! Exactly once along the bite sits the **neutral (no-slip) point ($N$)** where metal velocity matches roll surface speed **$v_n = v_r$**:",
        "- **Entry $\\to$ Neutral ($N$):** Roll moves faster than strip, pulling strip *forward* $\\implies$ pressure climbs steeply toward $N$.\n- **Neutral ($N$) $\\to$ Exit:** Exit strip squirts *faster* than roll surface (**Forward Slip $S_f = \\frac{v_f - v_r}{v_r}$**!), so roll friction flips backward, dragging pressure down to exit—creating the characteristic **rolling friction-hill peak right at $N$**!",
        "Approximating average roll pressure $p_{\\text{avg}} \\approx \\bar{\\sigma}_0'\\left(1 + \\frac{\\mu L_p}{2\\bar{h}}\\right)$ gives **Roll Separating Force ($F$)** and **Total Rolling Power ($P$)** (2 rolls!):",
        "$$F = p_{\\text{avg}}\\, w\\, L_p, \\qquad \\text{Torque per roll } T \\approx F\\, (0.5\\, L_p), \\qquad P_{\\text{2 rolls}} = 2\\, T\\, \\omega = \\frac{2\\pi N_{\\text{rpm}}}{60}\\,(F\\, L_p)$$",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me13-ex1",
      title: "Maximum Unassisted Draft, Bite Angle & Strip Speed Ratio",
      problem:
        "A $300\\text{ mm}$ wide plate ($h_0 = 25\\text{ mm}$) is hot rolled in a two-high mill with rolls of diameter $D = 500\\text{ mm}$ ($R = 250\\text{ mm}$, friction coefficient $\\mu = 0.30$) running at $60\\text{ rpm}$. Compute: **(a)** maximum possible draft $\\Delta h_{\\max}$, and **(b)** for an actual pass reduction of $h_f = 18\\text{ mm}$, projected contact length $L_p$, roll separating force (if $\\bar{\\sigma}_0' = 120\\text{ MPa}$), and total power.",
      steps: [
        "(a) Maximum draft: $\\Delta h_{\\max} = \\mu^2 R = (0.30)^2(250\\text{ mm}) = 0.09 \\times 250 = 22.5\\text{ mm}$ (well above planned $\\Delta h = 25 - 18 = 7.0\\text{ mm}$, so bite succeeds cleanly!).",
        "(b) Projected arc of contact: $L_p = \\sqrt{R\\,\\Delta h} = \\sqrt{250 \\times 7.0} = \\sqrt{1750} = 41.83\\text{ mm} = 0.04183\\text{ m}$.",
        "Average thickness $\\bar{h} = (25 + 18)/2 = 21.5\\text{ mm}$. Friction-hill pressure multiplier: $1 + \\frac{\\mu L_p}{2\\bar{h}} = 1 + \\frac{0.30(41.83)}{2(21.5)} = 1 + 0.292 = 1.292$.",
        "Roll separating force: $F = (120\\times 10^6)(1.292)(0.300\\text{ m})(0.04183\\text{ m}) = 1.946 \\times 10^6\\text{ N} = 1.95\\text{ MN}$.",
        "Power for 2 rolls ($a = 0.5 L_p$, $\\omega = 2\\pi(60)/60 = 6.283\\text{ rad/s}$): $P = F\\, L_p\\, \\omega = (1.946\\times 10^6)(0.04183)(6.283) = 511.4\\text{ kW}$.",
      ],
      answer: "$\\Delta h_{\\max} = 22.5\\text{ mm}$; $L_p = 41.8\\text{ mm}$, $F = 1.95\\text{ MN}$, $P = 511\\text{ kW}$.",
    },
    {
      id: "me13-ex2",
      title: "Fixing Edge Wavy-Center Buckle & Alligatoring Defects",
      problem:
        "During cold rolling of wide thin sheet, the center comes out flat and taut while both outer **edges buckle into ripples (wavy edges)**. Identify the mechanical cause in the roll stack and how operators fix it.",
      steps: [
        "Wavy edges occur when roll separating force bends the unsupported roll center upward (**elastic roll deflection**), leaving the center roll gap *wider* than the edges!",
        "Therefore, edges experience heavier reduction ($\\Delta h_{\\text{edge}} > \\Delta h_{\\text{center}}$) and elongate *longer* than the middle, forcing wavy compressive buckling!",
        "**Cures:** Grind a convex **roll crown** (barrelling) onto the work/backup rolls, apply **hydraulic roll-bending jacks**, or switch to stiff 4-high/6-high cluster mills.",
      ],
      answer: "Elastic roll bowing over-reduces sheet edges; cure with **convex roll crown** or hydraulic roll bending.",
    },
  ],
  checkpoints: [
    {
      id: "me13-q1",
      prompt: "If cold-rolling lubrication halves friction coefficient $\\mu$ from $0.20$ to $0.10$ at constant roll diameter, maximum unassisted draft $\\Delta h_{\\max} = \\mu^2 R$ drops by a factor of:",
      options: ["$2\\times$", "$4\\times$", "$\\sqrt{2}\\times$", "Unchanged"],
      correctIndex: 1,
      explanation: "$\\Delta h_{\\max} \\propto \\mu^2$; halving $\\mu$ drops max biteable draft to $1/4$!",
    },
    {
      id: "me13-q2",
      prompt: "Where along the rolling arc of contact does normal roll pressure reach its peak, and what defines that point?",
      options: [
        "At the entry plane ($v_0 = v_r$)",
        "At the **neutral (no-slip) point** where strip speed equals roll surface peripheral speed ($v = v_r$) and friction reverses direction",
        "At the exit plane ($v_f = v_r$)",
        "Roll pressure is uniform everywhere",
      ],
      correctIndex: 1,
      explanation: "Opposing friction vectors from entry ($+$ forward) and exit ($-$ backward) both push pressure upward to a peak at the neutral point.",
    },
    {
      id: "me13-q3",
      prompt: "Why does applying strong **front and back strip tension** during tandem cold rolling dramatically lower vertical roll separating force $F$?",
      options: [
        "Tension heats the strip past melting",
        "Axial tensile stress $\\sigma_1 > 0$ reduces the vertical compressive pressure ($p = \\sigma_0' - \\sigma_{\\text{tension}}$) needed to reach plane-strain yield!",
        "Tension removes roll crown",
        "Tension turns sliding into sticking",
      ],
      correctIndex: 1,
      explanation: "By $\\sigma_1 - \\sigma_3 = \\sigma_0'$ with $\\sigma_3 = -p$, making $\\sigma_1$ tensile drops compressive roll pressure $p$ one-for-one!",
    },
  ],
};
