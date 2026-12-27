import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-06",
  number: 6,
  partLabel: "Part II · Metallurgical Fundamentals",
  title: "Dislocation Theory: Burgers Vector, Energy & Frank–Read Sources",
  subtitle:
    "Edge, screw & mixed elastic stress fields, dislocation line tension & self-energy (Gb²/2), Peach–Koehler force, jogs & climb, Frank–Read multiplication, and Thompson tetrahedron partials.",
  sourceRefs: ["George E. Dieter Ch. 6 (§6-1–§6-16)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "dislocation energy Peach-Koehler Frank-Read Lomer-Cottrell climb jog",
  sections: [
    {
      id: "me06-s1",
      heading: "6.1 Elastic Stress Fields, Line Energy & Peach–Koehler Force",
      body: [
        "Even when no external load acts on a crystal, inserting an extra half-plane of atoms creates long-range internal stress fields decaying inversely with distance $r$ from the core ($\\sigma, \\tau \\propto \\frac{Gb}{2\\pi r}$)! Notice the sign contrast inside a positive **edge dislocation**: **compression** dominates directly above the slip plane (near the extra half-plane), while **tension** dominates directly below it (explaining why oversize solute atoms migrate just *below* the edge slip plane while tiny interstitial C sits right inside the dilated zone!). A pure **screw dislocation** carries purely shear stresses ($\\tau_{\\theta z} = \\frac{Gb}{2\\pi r}$, radially symmetric) and zero hydrostatic dilatation!",
        "Integrating elastic strain energy around a cylindrical crystal of outer cut-off $R$ gives **dislocation line energy per unit length** $U_{\\text{line}}$ (effectively acting like a rubber-band **line tension $T_{\\text{line}}$** pulling curved dislocations straight):",
        "$$U_{\\text{line}} \\approx \\alpha\\, G\\, b^2 \\qquad (\\alpha \\approx 0.5\\text{–}1.0,\\text{ exact } \\frac{Gb^2}{4\\pi(1-\\nu)}\\ln\\frac{R}{r_0}\\text{ for edge})$$",
        "**Why $Gb^2$ governs dislocation reactions (Frank's Energy Rule):** A crystal dislocation reacts spontaneously ($\\mathbf{b}_1 + \\mathbf{b}_2 \\to \\mathbf{b}_3$) ONLY if total squared Burgers length decreases: **$b_1^2 + b_2^2 > b_3^2$**! Applying shear $\\tau$ exerts force per unit length perpendicular to the dislocation line (**Peach–Koehler Force**):",
        "$$F_L = \\tau\\, b$$",
      ],
    },
    {
      id: "me06-s2",
      heading: "6.2 Dislocation Climb, Jogs, Frank–Read Source & Lomer–Cottrell Locks",
      body: [
        "- **Conservative Glide vs. Non-Conservative Climb:** Edge dislocations glide easily *inside* the slip plane containing both $\\mathbf{b}$ and $\\mathbf{t}$; moving perpendicular to that plane requires atoms diffusing away/toward the extra half-plane via vacancies (**climb**—hence only active at $T > 0.4\\,T_m$ during recovery & creep!).\n- **Steps & Jogs:** A **kink** lies inside the slip plane and glides freely; a **jog** steps an edge/screw segment *out* of the primary slip plane (intersection of crossing screw dislocations drags vacancy-generating **jogs**, hardening the crystal!).\n- **Frank–Read Source:** How does dislocation density explode from $10^{10}$ to $10^{15}\\text{ m}^{-2}$ during cold rolling? A segment length $l$ pinned at both ends bows out under $\\tau b$ until hitting minimum semicircular radius $R = l/2$, then snaps into concentric expanding dislocation rings at critical stress:",
        "$$\\tau_{\\text{FR}} \\approx \\frac{G\\, b}{l}$$",
        "- **Lomer–Cottrell Sessile Lock:** Two Shockley partials gliding on intersecting $\\{111\\}$ planes collide along $\\langle 110\\rangle$ to react ($b_1^2 + b_2^2 > b_3^2$) into an **immobile (sessile) stair-rod dislocation**, triggering severe FCC Stage-II strain hardening!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me06-ex1",
      title: "Frank's Rule Stability Check: Perfect FCC Slip Dissociation into Shockley Partials",
      problem:
        "In FCC crystals, check via Frank's $b^2$ criterion whether a unit edge/screw dislocation $\\frac{a}{2}[\\bar{1}10]$ on $(111)$ spontaneously splits into two Shockley partials: $\\frac{a}{2}[\\bar{1}10] \\longrightarrow \\frac{a}{6}[\\bar{2}11] + \\frac{a}{6}[\\bar{1}2\\bar{1}]$.",
      steps: [
        "Verify vector conservation first: $\\frac{a}{6}(\\bar{2}+\\bar{1},\\; 1+2,\\; 1-1) = \\frac{a}{6}[\\bar{3}30] = \\frac{a}{2}[\\bar{1}10]$ (exact!).",
        "Sum squared Burgers magnitudes in units of $a^2$:",
        "Before ($b_1^2$): $\\frac{1}{4}(1 + 1 + 0) = \\frac{1}{2} = \\frac{18}{36}\\, a^2$.",
        "After ($b_2^2 + b_3^2$): $\\frac{1}{36}(4+1+1) + \\frac{1}{36}(1+4+1) = \\frac{6}{36} + \\frac{6}{36} = \\frac{12}{36}\\, a^2 = \\frac{1}{3}\\,a^2$.",
        "Since $\\frac{1}{2} > \\frac{1}{3}$, elastic energy drops by **$33.3\\%$** ($\\Delta E < 0$), so splitting occurs spontaneously until stacking-fault ribbon tension balances repulsion!",
      ],
      answer: "Favorable! Energy decreases from $\\frac{1}{2}Ga^2$ to $\\frac{1}{3}Ga^2$ ($33.3\\%$ reduction).",
    },
    {
      id: "me06-ex2",
      title: "Critical Shear Stress to Operate a Frank–Read Dislocation Source",
      problem:
        "In annealed copper ($G = 48\\text{ GPa},\\; b = 0.256\\text{ nm}$), an interior dislocation segment is pinned at two nodes spaced $l = 1.0\\,\\mu\\text{m}$ apart. Estimate the critical shear stress $\\tau_{\\text{FR}}$ required to nucleate continuous dislocation loops.",
      steps: [
        "Apply $\\tau_{\\text{FR}} = \\frac{G b}{l}$ (or $\\frac{2 T_{\\text{line}}}{b l}$ with $T_{\\text{line}} \\approx \\frac{1}{2}Gb^2$ yielding exact $Gb / l$).",
        "Compute: $\\tau_{\\text{FR}} = \\frac{(48 \\times 10^9\\text{ Pa})(0.256 \\times 10^{-9}\\text{ m})}{1.0 \\times 10^{-6}\\text{ m}} = 1.229 \\times 10^7\\text{ Pa} = 12.3\\text{ MPa}$.",
      ],
      answer: "$\\tau_{\\text{FR}} \\approx 12.3\\text{ MPa}$.",
    },
  ],
  checkpoints: [
    {
      id: "me06-q1",
      prompt: "Why do small interstitial carbon atoms in $\\alpha$-Fe migrate preferentially directly **below** the extra half-plane of a positive edge dislocation, while a pure **screw** dislocation attracts them weakly?",
      options: [
        "Edge dislocations carry net hydrostatic **tension** below the slip plane relaxing misfits; pure screws possess purely shear stress ($p = 0$) in isotropic elasticity",
        "Screws move too fast to interact",
        "Carbon only dissolves at grain boundaries",
        "Edge dislocations have zero Burgers vector",
      ],
      correctIndex: 0,
      explanation: "Interstitial volume expansion interacts directly with hydrostatic dilation around edges ($P \\neq 0$), whereas pure screws have zero dilatation in linear isotropic theory.",
    },
    {
      id: "me06-q2",
      prompt: "Dislocation **climb** perpendicular to the slip plane differs fundamentally from glide because climb is:",
      options: [
        "Possible at $0\\text{ K}$ under shear",
        "A **non-conservative**, thermally activated **vacancy diffusion** process dominant at elevated temperatures",
        "Restricted exclusively to screw dislocations",
        "Driven by Frank's $b^2$ rule alone",
      ],
      correctIndex: 1,
      explanation: "Only edge dislocations can climb by emitting or absorbing lattice vacancies at high temperature (note screws cross-slip conservatively instead!).",
    },
    {
      id: "me06-q3",
      prompt: "Why is a **Lomer–Cottrell dislocation** called a 'lock'?",
      options: [
        "Its Burgers vector has zero magnitude",
        "Its resultant Burgers vector ($\\frac{a}{6}[110]$) does NOT lie in either of the intersecting $\\{111\\}$ slip planes, rendering it sessile (immobile)",
        "It transforms FCC into liquid",
        "It annihilates vacancies instantaneously",
      ],
      correctIndex: 1,
      explanation: "Because its Burgers vector lies off the easy close-packed $\\{111\\}$ planes ($\\{001\\}$ has huge Peierls friction), it pins trailing dislocations behind it.",
    },
  ],
};
