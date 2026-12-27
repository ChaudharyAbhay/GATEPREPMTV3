import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-09",
  number: 9,
  partLabel: "Part II · Energy Transport",
  title: "Energy Transport by Thermal Radiation",
  subtitle:
    "Blackbody Stefan–Boltzmann T⁴ emission, Wien displacement peak, Kirchhoff's law (ε = α), view factors F_ij reciprocity & summation, and gray-body radiation shields in furnaces.",
  sourceRefs: [
    "Bird et al. Ch. 16 (§16.1–§16.5)",
    "Blundell & Blundell Ch. 23",
  ],
  estimatedMins: 22,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Stefan-Boltzmann radiation emissivity view factor radiation shield gray",
  sections: [
    {
      id: "tp09-s1",
      heading: "9.1 Blackbody Emission, Wien's Law & Gray Surfaces",
      body: [
        "Above $\\sim 700\\,^\\circ\\text{C}$ inside vacuum induction furnaces, BOF mouths, and billet reheaters, heat transfer needs zero medium—photons carry massive thermal power proportional to **$T^4$**! An idealized **blackbody** absorbs 100% of incident radiation and emits maximum possible flux governed by the **Stefan–Boltzmann Law** ($T$ strictly in **Kelvin**!):",
        "$$E_b = \\sigma\\, T^4, \\qquad \\sigma = 5.670 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$$",
        "Peak wavelength of emitted light shifts shorter as temperature climbs (**Wien's Displacement Law**: $\\lambda_{\\max} T = 2898\\;\\mu\\text{m}\\cdot\\text{K}$—why glowing steel moves from dull red at $750\\,^\\circ\\text{C}$ to bright yellow-white at $1300\\,^\\circ\\text{C}$!). Real furnace walls emit fraction **emissivity $\\varepsilon$** ($0 < \\varepsilon < 1$); at thermal equilibrium, **Kirchhoff's Law** requires surface emissivity equal absorptivity: **$\\varepsilon = \\alpha$**.",
      ],
    },
    {
      id: "tp09-s2",
      heading: "9.2 View Factors F_ij & Enclosure Exchange",
      body: [
        "Fraction of radiation leaving surface $i$ that strikes surface $j$ directly is the purely geometric **view factor $F_{ij}$**, satisfying two universal rules:\n1. **Reciprocity:** $A_i F_{ij} = A_j F_{ji}$.\n2. **Summation (Enclosure):** $\\sum_{j=1}^N F_{ij} = 1$ (note flat/convex surfaces cannot see themselves, so $F_{ii} = 0$, whereas concave interiors have $F_{ii} > 0$).",
        "Net radiant exchange between two diffuse gray surfaces $1$ and $2$ forming a two-surface enclosure (or a small hot billet area $A_1,\\varepsilon_1$ inside huge furnace walls $A_2 \\gg A_1$ where $q_{1\\to 2} = A_1\\varepsilon_1\\sigma(T_1^4 - T_2^4)$):",
        "$$\\dot{Q}_{1\\leftrightarrow 2} = \\frac{\\sigma(T_1^4 - T_2^4)}{\\frac{1 - \\varepsilon_1}{A_1\\varepsilon_1} + \\frac{1}{A_1 F_{12}} + \\frac{1 - \\varepsilon_2}{A_2\\varepsilon_2}}$$",
        "Adding **$N$ identical parallel thin radiation shields** of emissivity $\\varepsilon_s$ between two black/equal-$\\varepsilon$ walls inserts extra surface resistances, slashing radiant heat leak cleanly by **$1 / (N + 1)$** (for black shields) or $\\frac{1}{1 + N(2/\\varepsilon_s - 1)/(2/\\varepsilon - 1)}$!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp09-ex1",
      title: "Radiant Heat Loss from a Hot Steel Billet Inside a Rolling Mill",
      problem:
        "A steel slab surface ($A_1 = 2.0\\text{ m}^2$, oxidized scale emissivity $\\varepsilon_1 = 0.80$) exits a furnace at $1127\\,^\\circ\\text{C}$ ($1400\\text{ K}$) into a vast rolling hall whose walls sit at $27\\,^\\circ\\text{C}$ ($300\\text{ K}$). Compute net radiant heat loss rate $\\dot{Q}_{\\text{rad}}$.",
      steps: [
        "Since rolling hall area $A_2 \\gg A_1$ and $F_{12} = 1$, formula simplifies to $\\dot{Q}_{\\text{rad}} = A_1 \\varepsilon_1 \\sigma (T_1^4 - T_2^4)$.",
        "Always use Kelvin: $1400^4 = 3.8416 \\times 10^{12}\\text{ K}^4$; $300^4 = 8.10 \\times 10^{9}\\text{ K}^4$ (less than $0.3\\%$!).",
        "$\\dot{Q}_{\\text{rad}} = (2.0)(0.80)(5.67\\times 10^{-8})(3.8416\\times 10^{12} - 8.10\\times 10^{9}) = 3.478 \\times 10^5\\text{ W} = 347.8\\text{ kW}$.",
      ],
      answer: "$\\dot{Q}_{\\text{rad}} = 347.8\\text{ kW}$.",
    },
    {
      id: "tp09-ex2",
      title: "Molybdenum Radiation Shields in a Vacuum Furnace",
      problem:
        "Two large parallel plates at $T_1 = 1500\\text{ K}$ and $T_2 = 500\\text{ K}$ have identical emissivity $\\varepsilon = 0.50$. By what factor is net radiative heat flux reduced when **2** thin parallel molybdenum shields (also with $\\varepsilon_s = 0.50$) are placed between them?",
      steps: [
        "Without shields, resistance between parallel infinite plates ($F_{12}=1$) per unit area is $R_0 = \\frac{1}{\\varepsilon_1} + \\frac{1}{\\varepsilon_2} - 1 = 2 + 2 - 1 = 3.0$.",
        "Each shield adds two surfaces ($+2(\\frac{1}{\\varepsilon_s}) - 1 = 4 - 1 = 3.0$ resistance each!). With $N=2$ shields of equal $\\varepsilon$, total resistance becomes $(N+1) R_0 = 3 R_0$.",
        "Therefore radiant flux drops precisely to $1/(N + 1) = 1/3 = 33.3\\%$ of the unshielded heat loss!",
      ],
      answer: "Heat flux decreases by a factor of $3$ ($1/(N+1)$ for equal emissivities).",
    },
  ],
  checkpoints: [
    {
      id: "tp09-q1",
      prompt: "If a molten metal bath heats from $1000\\text{ K}$ to $2000\\text{ K}$, its blackbody emissive power increases by a factor of:",
      options: ["$2$", "$4$", "$8$", "$16$"],
      correctIndex: 3,
      explanation: "By Stefan–Boltzmann $E_b = \\sigma T^4$, doubling absolute Kelvin temperature multiplies radiant flux by $2^4 = 16\\times$.",
    },
    {
      id: "tp09-q2",
      prompt: "Inside a spherical vacuum furnace ($A_2$) completely surrounding a small suspended spherical crucible ($A_1$), what is the view factor $F_{21}$?",
      options: ["$1.0$", "$0.5$", "$A_1 / A_2$", "$A_2 / A_1$"],
      correctIndex: 2,
      explanation: "All radiation from convex inner crucible hits outer wall ($F_{12} = 1$). By reciprocity $A_2 F_{21} = A_1 F_{12} = A_1 \\implies F_{21} = A_1 / A_2$.",
    },
    {
      id: "tp09-q3",
      prompt: "For a gray body in radiative thermal equilibrium at temperature $T$, Kirchhoff's law equates:",
      options: [
        "Reflectivity and transmissivity",
        "Total hemispherical emissivity $\\varepsilon$ and absorptivity $\\alpha$",
        "View factor $F_{12}$ and thermal conductivity $k$",
        "Heat capacity and Stefan–Boltzmann constant",
      ],
      correctIndex: 1,
      explanation: "Kirchhoff's Law states $\\varepsilon = \\alpha$ (good emitters are equally good absorbers).",
    },
  ],
};
