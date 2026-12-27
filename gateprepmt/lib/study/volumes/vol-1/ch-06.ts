import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-06",
  number: 6,
  title: "Mechanical Properties of Metals & Elasticity",
  subtitle:
    "Engineering vs. true stress and strain, Hooke's law, Poisson's ratio and elastic moduli relations, tensile properties, resilience, toughness, and hardness scales.",
  sourceRefs: [
    "Callister Ch. 6 (§6.1–§6.12)",
    "Askeland Essentials Ch. 6",
    "V. Raghavan Ch. 10",
  ],
  estimatedMins: 24,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "modulus Poisson stress strain hardness resilience",
  sections: [
    {
      id: "pm06-s1",
      heading: "6.1 Why Engineering Stress–Strain Exists (and Its Limits)",
      body: [
        "When comparing a thin $2\\text{ mm}$ copper wire with a thick $20\\text{ mm}$ steel rod, total load $F$ in Newtons and total elongation $\\Delta l$ in millimeters depend on specimen geometry. Dividing force by original cross-sectional area $A_0$ and elongation by original gauge length $l_0$ normalizes geometry away:",
        "$$\\sigma = \\frac{F}{A_0}, \\qquad \\varepsilon = \\frac{l_i - l_0}{l_0} = \\frac{\\Delta l}{l_0}$$",
        "Similarly, pure **shear stress** $\\tau = F_s / A_0$ produces angular shear strain $\\gamma = \\tan\\theta$. Because instantaneous cross-sectional area $A_i$ actually shrinks during tension (especially after **necking** begins), engineering stress $\\sigma$ drops artificially past the Ultimate Tensile Strength (UTS), even though the real metal continues strain-hardening.",
      ],
    },
    {
      id: "pm06-s2",
      heading: "6.2 Linear Elasticity, Hooke's Law & Isotropic Moduli",
      body: [
        "At small strains (typically $< 0.2\\%$), atomic bonds stretch reversibly like stiff springs—removing the load returns every atom to its original lattice site (**elastic deformation**). Stress is directly proportional to strain via **Young's modulus ($E$)** in tension or **shear modulus ($G$)** in torsion:",
        "$$\\sigma = E\\varepsilon, \\qquad \\tau = G\\gamma$$",
        "Stretching a cylindrical bar along $z$ simultaneously contracts its lateral $x$ and $y$ dimensions. The negative ratio of lateral strain to axial strain defines **Poisson's ratio ($\\nu$)** ($\\approx 0.28\\text{–}0.35$ for most metals, theoretical isotropic bounds $-1 < \\nu \\le 0.5$):",
        "$$\\nu = -\\frac{\\varepsilon_x}{\\varepsilon_z} = -\\frac{\\varepsilon_y}{\\varepsilon_z}$$",
        "For an **isotropic** linear elastic solid, only **two** elastic constants are independent; Young's modulus $E$, shear modulus $G$, bulk modulus $K = -P / (\\Delta V / V_0)$, and $\\nu$ satisfy exact identities:",
        "$$E = 2G(1 + \\nu) = 3K(1 - 2\\nu), \\qquad G = \\frac{3KE}{9K - E}$$",
      ],
      note: {
        title: "Incompressibility Limit ($\\nu \\to 0.5$)",
        text: "Setting $\\nu = 0.5$ in $E = 3K(1 - 2\\nu)$ forces $K \\to \\infty$, meaning **zero volume change under hydrostatic pressure** ($\\Delta V/V = (1-2\\nu)(\\varepsilon_z) = 0$). Rubber approaches $\\nu \\approx 0.49$, and **plastic deformation** by dislocation glide strictly conserves volume ($\\nu_{\\text{plastic}} = 0.5$).",
      },
    },
    {
      id: "pm06-s3",
      heading: "6.3 Tensile Properties, Yield Offset, Resilience & Toughness",
      body: [
        "As tension increases beyond the proportional limit, permanent **plastic deformation** begins by dislocation motion:",
        "- **0.2% Offset Yield Strength ($\\sigma_y$):** Defined where a line parallel to the elastic slope starting at $\\varepsilon = 0.002$ intersects the curve. Some BCC low-carbon steels display a sharp upper/lower yield point and Lüders plateau due to Cottrell carbon atmospheres pinning dislocations.\n- **Ultimate Tensile Strength (UTS):** Maximum engineering stress sustained before localized necking sets in.\n- **Ductility:** Quantified either as **% Elongation** $\\%\\text{EL} = \\frac{l_f - l_0}{l_0} \\times 100$ or **% Reduction of Area** $\\%\\text{RA} = \\frac{A_0 - A_f}{A_0} \\times 100$.",
        "**Modulus of Resilience ($U_r$)** is the elastic strain energy absorbed per unit volume up to yielding (area under the linear elastic triangle):",
        "$$U_r = \\int_0^{\\varepsilon_y} \\sigma\\,d\\varepsilon = \\frac{1}{2}\\sigma_y \\varepsilon_y = \\frac{\\sigma_y^2}{2E}$$",
        "**Toughness ($U_T$)** is the total mechanical energy absorbed per unit volume right up to fracture (total area under the stress–strain curve). High toughness therefore demands **both** high strength and high ductility.",
      ],
    },
    {
      id: "pm06-s4",
      heading: "6.4 True Stress–True Strain & Hardness Conversions",
      body: [
        "Using instantaneous area $A_i$ and integrating incremental length $dl/l$ defines **true stress ($\\sigma_T$)** and **true strain ($\\varepsilon_T$)**:",
        "$$\\sigma_T = \\frac{F}{A_i}, \\qquad \\varepsilon_T = \\ln\\left(\\frac{l_i}{l_0}\\right) = \\ln\\left(\\frac{A_0}{A_i}\\right)$$",
        "Prior to necking, volume conservation ($A_i l_i = A_0 l_0$) relates engineering and true values exactly:",
        "$$\\sigma_T = \\sigma(1 + \\varepsilon), \\qquad \\varepsilon_T = \\ln(1 + \\varepsilon)$$",
        "**Hardness** measures resistance to localized plastic indentation using a rigid sphere, pyramid, or cone. Common tests use either force divided by indentation surface area (Brinell **HB**, Vickers **HV = $1.854\\,P/d^2$**) or differential depth (**Rockwell HRB/HRC**). For non-austenitic steels, tensile strength scales cleanly with Brinell hardness: $\\text{UTS (MPa)} \\approx 3.45 \\times \\text{HB}$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm06-ex1",
      title: "Linking Shear Modulus, Bulk Modulus & Modulus of Resilience",
      problem:
        "An isotropic alloy has Young's modulus $E = 110\\text{ GPa}$, Poisson's ratio $\\nu = 0.34$, and a $0.2\\%$ yield strength $\\sigma_y = 330\\text{ MPa}$. Calculate its shear modulus $G$, bulk modulus $K$, and modulus of resilience $U_r$.",
      steps: [
        "Compute shear modulus: $G = \\frac{E}{2(1+\\nu)} = \\frac{110}{2(1.34)} = 41.04\\text{ GPa}$.",
        "Compute bulk modulus: $K = \\frac{E}{3(1-2\\nu)} = \\frac{110}{3(1 - 0.68)} = \\frac{110}{0.96} = 114.6\\text{ GPa}$.",
        "Compute modulus of resilience (watch units: $330\\text{ MPa} = 3.3 \\times 10^8\\text{ Pa}$, $110\\text{ GPa} = 1.1 \\times 10^{11}\\text{ Pa}$):",
        "$$U_r = \\frac{\\sigma_y^2}{2E} = \\frac{(3.3 \\times 10^8)^2}{2(1.1 \\times 10^{11})} = 4.95 \\times 10^5\\text{ J/m}^3 = 0.495\\text{ MJ/m}^3$$",
      ],
      answer: "$G = 41.0\\text{ GPa}$, $K = 114.6\\text{ GPa}$, $U_r = 0.495\\text{ MJ/m}^3$.",
    },
    {
      id: "pm06-ex2",
      title: "Converting Engineering Strain & Stress to True Quantities",
      problem:
        "A cylindrical aluminium alloy bar reaches peak engineering load at engineering strain $\\varepsilon = 0.14$ and engineering stress $\\sigma = 310\\text{ MPa}$ just as necking initiates. Calculate true stress $\\sigma_T$ and true strain $\\varepsilon_T$ at necking.",
      steps: [
        "Prior to necking, uniform elongation preserves volume ($A_i l_i = A_0 l_0$).",
        "True strain: $\\varepsilon_T = \\ln(1 + 0.14) = 0.1310$.",
        "True stress: $\\sigma_T = 310(1 + 0.14) = 353.4\\text{ MPa}$.",
      ],
      answer: "$\\sigma_T = 353.4\\text{ MPa}$, $\\varepsilon_T = 0.131$.",
    },
  ],
  checkpoints: [
    {
      id: "pm06-q1",
      prompt: "In an engineering tension test, why does $\\sigma_T = \\sigma(1 + \\varepsilon)$ become invalid once necking starts?",
      options: [
        "Hooke's law stops holding at the elastic limit",
        "Deformation becomes non-uniformly localized inside the neck so $l_i/l_0 \\neq A_0/A_i$",
        "Atomic volume drops by 20% in the neck",
        "Poisson's ratio switches sign",
      ],
      correctIndex: 1,
      explanation:
        "Uniform strain distribution breaks down after necking; true stress and strain must be computed from instantaneous neck area $A_i$ via $\\varepsilon_T = \\ln(A_0/A_i)$.",
    },
    {
      id: "pm06-q2",
      prompt: "Which change most effectively doubles the modulus of resilience $U_r$ of a spring steel?",
      options: [
        "Doubling Young's modulus $E$ at fixed $\\sigma_y$",
        "Raising yield strength $\\sigma_y$ by $41\\%$ ($\\sqrt{2}$) at fixed $E$",
        "Increasing % elongation without changing $\\sigma_y$",
        "Coarsening the grains by annealing",
      ],
      correctIndex: 1,
      explanation:
        "Since $U_r = \\sigma_y^2/(2E)$, resilience scales with the square of yield strength and inversely with $E$—ideal springs combine high $\\sigma_y$ and moderate $E$.",
    },
    {
      id: "pm06-q3",
      prompt: "If an alloy shows $E = 2.6\\,G$, what is its isotropic Poisson's ratio $\\nu$?",
      options: ["$0.25$", "$0.30$", "$0.35$", "$0.40$"],
      correctIndex: 1,
      explanation: "Using $E = 2G(1 + \\nu)$, $2.6 = 2(1 + \\nu) \\Rightarrow 1 + \\nu = 1.30 \\Rightarrow \\nu = 0.30$.",
    },
  ],
};
