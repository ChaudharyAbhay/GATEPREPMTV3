import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-03",
  number: 3,
  partLabel: "Part I · Mechanical Fundamentals",
  title: "Elements of Plasticity: True Strain, Tresca & von Mises",
  subtitle:
    "Flow curves (Hollomon σ = K ε^n), Considère criterion, Tresca max shear yield vs. von Mises distortion-energy yield criterion, Lévy–Mises flow rules, and plane-strain factor 2/√3.",
  sourceRefs: ["George E. Dieter Ch. 3 (§3-1–§3-11)"],
  estimatedMins: 26,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Tresca von Mises yield criterion Hollomon plane strain factor 1.155",
  sections: [
    {
      id: "me03-s1",
      heading: "3.1 Two Classical Yield Criteria for Multiaxial States",
      body: [
        "We measure uniaxial yield strength $\\sigma_0$ (say $250\\text{ MPa}$) in a simple tensile bar—yet cold rolling, pressure vessels, and deep drawing load metal along **three axes simultaneously** $(\\sigma_1, \\sigma_2, \\sigma_3)$! How do we predict yielding from a single scalar check?",
        "1. **Tresca (Maximum Shear Stress) Criterion (1864):** Yielding starts when maximum 3D shear stress hits the critical shear stress at uniaxial yield ($\\tau_0 = \\sigma_0 / 2$):",
        "$$\\sigma_1 - \\sigma_3 = \\sigma_0 \\qquad (\\text{with } \\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3)$$",
        "Notice Tresca completely ignores the intermediate principal stress $\\sigma_2$, tracing an inscribed **regular hexagon** in $(\\sigma_1, \\sigma_2)$ plane stress.\n2. **von Mises (Distortion Energy / Octahedral Shear Stress) Criterion (1913):** Yielding starts when elastic shear **distortion strain energy $U_d$** (or octahedral shear stress $\\tau_{\\text{oct}} = \\frac{\\sqrt{2}}{3}\\sigma_0$) hits its uniaxial yield value:",
        "$$\\bar{\\sigma} = \\frac{1}{\\sqrt{2}}\\sqrt{(\\sigma_1 - \\sigma_2)^2 + (\\sigma_2 - \\sigma_3)^2 + (\\sigma_3 - \\sigma_1)^2} = \\sigma_0$$",
        "Check **pure shear / torsion** ($\\sigma_1 = -\\sigma_2 = \\tau,\\; \\sigma_3 = 0$): Tresca predicts yielding at **$k = 0.500\\,\\sigma_0$**, whereas von Mises predicts **$k = \\sigma_0 / \\sqrt{3} = 0.577\\,\\sigma_0$** ($15.5\\%$ higher—matching experimental metal tests much better! Tresca is always **more conservative**!).",
      ],
    },
    {
      id: "me03-s2",
      heading: "3.2 Plane-Strain Flow Stress & Lévy–Mises Increment Rules",
      body: [
        "During flat strip rolling or wide sheet bending, width cannot expand ($d\\varepsilon_2 = 0$, **plane strain**). Using **plastic incompressibility ($d\\varepsilon_1 + d\\varepsilon_2 + d\\varepsilon_3 = 0$)** alongside Lévy–Mises proportionality $d\\varepsilon_i \\propto \\sigma_i'$, zero $d\\varepsilon_2$ forces intermediate stress $\\sigma_2 = \\frac{\\sigma_1 + \\sigma_3}{2}$! Plugging into von Mises reveals why flat-rolling plane-strain flow stress $\\sigma_0'$ exceeds uniaxial $\\sigma_0$:",
        "$$\\sigma_1 - \\sigma_3 = \\frac{2}{\\sqrt{3}}\\sigma_0 = 1.155\\,\\sigma_0 \\quad (\\text{von Mises plane strain!})$$",
        "(Meanwhile Tresca stays $\\sigma_1 - \\sigma_3 = 1.00\\,\\sigma_0$ because Tresca ignores $\\sigma_2$!)",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me03-ex1",
      title: "Tresca vs. von Mises Prediction Under Combined Stress",
      problem:
        "A thin-walled closed pressure vessel made of steel ($\\sigma_0 = 300\\text{ MPa}$) has hoop stress $\\sigma_1 = +200\\text{ MPa}$, axial stress $\\sigma_2 = +100\\text{ MPa}$, and negligible radial stress $\\sigma_3 = 0$. Compare safety margin under both Tresca and von Mises.",
      steps: [
        "**Tresca:** $\\sigma_1 - \\sigma_3 = 200 - 0 = 200\\text{ MPa} < 300\\text{ MPa}$ (Tresca factor of safety $= 300 / 200 = 1.50$).",
        "**von Mises:** $\\bar{\\sigma} = \\frac{1}{\\sqrt{2}}\\sqrt{(200-100)^2 + (100-0)^2 + (0-200)^2} = \\frac{1}{\\sqrt{2}}\\sqrt{10000 + 10000 + 40000} = \\sqrt{30000} = 173.2\\text{ MPa}$!",
        "von Mises factor of safety $= 300 / 173.2 = 1.732$ (**$\\frac{2}{\\sqrt{3}}$** higher capacity because intermediate stress $\\sigma_2 = \\sigma_1/2$ matches pure plane-strain strengthening!).",
      ],
      answer: "Equivalent stress: $200\\text{ MPa}$ (Tresca, $\\text{FS}=1.50$) vs. $173.2\\text{ MPa}$ (von Mises, $\\text{FS}=1.73$).",
    },
    {
      id: "me03-ex2",
      title: "Pure Torsion Yield Prediction Comparison",
      problem:
        "A solid shaft with uniaxial tensile yield $\\sigma_0 = 400\\text{ MPa}$ twists in pure torsion ($\\sigma_1 = \\tau, \\sigma_2 = 0, \\sigma_3 = -\\tau$). Predict shear yield stress $k$ by Tresca and von Mises.",
      steps: [
        "Tresca: $\\sigma_1 - \\sigma_3 = \\tau - (-\\tau) = 2\\tau = 400 \\implies k_{\\text{Tresca}} = 200\\text{ MPa}$.",
        "von Mises: $\\sqrt{3}\\,\\tau = 400 \\implies k_{\\text{vM}} = 400/\\sqrt{3} = 230.9\\text{ MPa}$.",
      ],
      answer: "$k_{\\text{Tresca}} = 200\\text{ MPa}$, $k_{\\text{vM}} = 230.9\\text{ MPa}$.",
    },
  ],
  checkpoints: [
    {
      id: "me03-q1",
      prompt: "In the 2D $(\\sigma_1, \\sigma_2)$ plane stress yield diagram, where do the **Tresca hexagon** and **von Mises ellipse** differ by the MAXIMUM percentage ($15.5\\%$)?",
      options: [
        "Uniaxial tension ($\\sigma_1 = \\sigma_0, \\sigma_2 = 0$)",
        "Equal biaxial tension ($\\sigma_1 = \\sigma_2$)",
        "Pure shear ($\\sigma_1 = -\\sigma_2$) and plane-strain tension ($\\sigma_2 = \\sigma_1/2$)",
        "Never—they coincide everywhere",
      ],
      correctIndex: 2,
      explanation:
        "The two yield loci coincide at all 6 vertices of the hexagon (uniaxial & equal biaxial tension/compression) and diverge maximally by $2/\\sqrt{3} = 1.155$ in pure shear and plane strain.",
    },
    {
      id: "me03-q2",
      prompt: "During **plane-strain** cold rolling ($d\\varepsilon_y = 0$), what is the intermediate plastic principal stress $\\sigma_y$ if rolling direction is $\\sigma_x$ and through-thickness compression is $\\sigma_z$?",
      options: ["$0$", "$\\frac{1}{2}(\\sigma_x + \\sigma_z)$", "$\\sigma_x$", "$2\\sigma_z$"],
      correctIndex: 1,
      explanation: "Lévy–Mises flow rule $d\\varepsilon_y \\propto [\\sigma_y - \\frac{1}{2}(\\sigma_x + \\sigma_z)] = 0 \\implies \\sigma_y = \\frac{1}{2}(\\sigma_x + \\sigma_z)$.",
    },
    {
      id: "me03-q3",
      prompt: "Which statement holds true for plastic deformation of solid metals under multiaxial loading?",
      options: [
        "Total volume shrinks by $20\\%$",
        "Sum of the three incremental true plastic strains vanishes ($d\\varepsilon_1 + d\\varepsilon_2 + d\\varepsilon_3 = 0$)",
        "von Mises is always more conservative than Tresca",
        "Deviatoric stresses vanish at yield",
      ],
      correctIndex: 1,
      explanation: "Dislocation glide shears crystal planes without volume change, keeping plastic Poisson's ratio $\\nu_p = 0.5$ and $\\sum d\\varepsilon_i = 0$.",
    },
  ],
};
