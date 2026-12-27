import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-08",
  number: 8,
  title: "Behavior of Ideal & Real Gases (Fugacity)",
  subtitle:
    "Dalton's partial pressures, compressibility factor Z, van der Waals fluid & critical constants, chemical potential of gases, and Lewis fugacity f = φP.",
  sourceRefs: [
    "Gaskell Ch. 8 (§8.1–§8.7)",
    "Blundell & Blundell Ch. 26",
  ],
  estimatedMins: 22,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "fugacity compressibility factor van der Waals partial pressure real gas",
  sections: [
    {
      id: "th08-s1",
      heading: "8.1 Ideal Gas Mixtures & Chemical Potential",
      body: [
        "In a mixture of ideal gases, molecules neither attract nor collide-exclude each other's volume. **Dalton's Law** sets total pressure as the sum of partial pressures $P_i = X_i P$, and because each component behaves independently at temperature $T$, mixing ideal gases has **$\\Delta H_{\\text{mix}}^{\\text{id}} = 0$**, **$\\Delta V_{\\text{mix}}^{\\text{id}} = 0$**, and **$\\Delta G_{\\text{mix}}^{\\text{id}} = RT\\sum X_i\\ln X_i$**.",
        "Integrating $(\\partial G/\\partial P)_T = V = RT/P$ at fixed $T$ from standard $P^0 = 1\\text{ atm}$ gives the chemical potential (or partial molar free energy) of an **ideal gas** component $i$:",
        "$$\\mu_i(T, P_i) = G_i^0(T) + RT\\ln\\left(\\frac{P_i}{1\\text{ atm}}\\right)$$",
      ],
    },
    {
      id: "th08-s2",
      heading: "8.2 Real Gases, Compressibility Factor Z & van der Waals EOS",
      body: [
        "At high blast-furnace pressures or moderate temperatures near condensation, real gases deviate from $PV = nRT$ because **(1)** molecules occupy finite excluded volume $b$, and **(2)** weak attractions pull molecules slightly inward, reducing wall pressure by $a/V^2$. Departure from ideality is measured directly by the **compressibility factor $Z$**:",
        "$$Z = \\frac{P\\bar{V}}{RT} \\qquad (Z=1\\text{ ideal};\\; Z<1\\text{ attraction-dominated};\\; Z>1\\text{ volume-repulsion dominated})$$",
        "Modifying ideal gas into **van der Waals' Equation**: $\\left(P + \\frac{a}{\\bar{V}^2}\\right)(\\bar{V} - b) = RT$. Setting the horizontal inflection point $(\\partial P/\\partial \\bar{V})_{T_c} = (\\partial^2 P/\\partial \\bar{V}^2)_{T_c} = 0$ reveals the **critical constants** where liquid and gas merge ($Z_c = 3/8 = 0.375$):",
        "$$\\bar{V}_c = 3b, \\qquad T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}$$",
      ],
    },
    {
      id: "th08-s3",
      heading: "8.3 Fugacity f — Preserving Clean Thermodynamic Algebra",
      body: [
        "Rather than rewriting messy equation-of-state formulas for $\\mu_i$, **G. N. Lewis** defined an effective thermodynamic pressure called **fugacity ($f$)** so the ideal-looking $\\mu$ formula stays exact for real gases at all pressures:",
        "$$\\mu_i(T, P) = G_i^0(T) + RT\\ln\\left(\\frac{f_i}{f^0}\\right), \\qquad \\lim_{P\\to 0}\\frac{f}{P} = 1$$",
        "The dimensionless ratio $\\phi = f / P$ is the **fugacity coefficient**, calculated from experimental $Z(P)$ compressibility data via:",
        "$$\\ln\\phi = \\ln\\left(\\frac{f}{P}\\right) = \\int_0^P \\frac{Z - 1}{P'}\\,dP'$$",
        "Note two crisp limiting insights: if $Z > 1$ everywhere up to $P$, $\\phi > 1$ ($f > P$); at modest metallurgical pressures ($\\sim 1\\text{ atm}$ and $T > 800\\text{ K}$), $\\phi \\approx 1.00$ so $f_i \\approx P_i$ safely!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th08-ex1",
      title: "Computing Fugacity from a Linear Compressibility Equation",
      problem:
        "Suppose at temperature $T$, a gas obeys compressibility $Z = 1 + 0.0025\\,P$ (with $P$ in $\\text{atm}$). Calculate its fugacity coefficient $\\phi$ and fugacity $f$ at $P = 100\\text{ atm}$.",
      steps: [
        "Substitute $Z - 1 = 0.0025\\,P'$ into $\\ln\\phi = \\int_0^P \\frac{Z-1}{P'}\\,dP'$:",
        "$$\\ln\\phi = \\int_0^{100} \\frac{0.0025 P'}{P'}\\,dP' = 0.0025 \\times 100 = 0.25$$",
        "Exponentiate: $\\phi = e^{0.25} = 1.284$.",
        "Fugacity: $f = \\phi P = 1.284 \\times 100 = 128.4\\text{ atm}$.",
      ],
      answer: "$\\phi = 1.284$, $f = 128.4\\text{ atm}$.",
    },
    {
      id: "th08-ex2",
      title: "Estimating van der Waals Constants a, b from Critical Point Data",
      problem:
        "Carbon monoxide ($\\text{CO}$) has critical point $T_c = 132.9\\text{ K}$ and $P_c = 34.5\\text{ atm}$. Estimate its excluded-volume constant $b$ ($\\text{L/mol}$).",
      steps: [
        "Divide critical temperature by critical pressure ratios from van der Waals ($T_c / P_c = \\frac{8a/27Rb}{a/27b^2} = \\frac{8b}{R}$):",
        "$$b = \\frac{RT_c}{8 P_c} = \\frac{(0.08206\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K))}(132.9)}{8(34.5)} = \\frac{10.906}{276} = 0.0395\\text{ L/mol}$$",
      ],
      answer: "$b \\approx 0.0395\\text{ L/mol}$.",
    },
  ],
  checkpoints: [
    {
      id: "th08-q1",
      prompt: "In the limit of zero pressure ($P \\to 0$) at fixed $T$, what does the ratio of fugacity to pressure ($f/P$) approach for ANY real gas?",
      options: ["$0$", "$1$", "$\\infty$", "$3/8$"],
      correctIndex: 1,
      explanation:
        "As $P \\to 0$, intermolecular spacing grows infinite and every gas approaches ideal behavior ($Z \\to 1$, $\\phi = f/P \\to 1$).",
    },
    {
      id: "th08-q2",
      prompt: "If a real gas exhibits $Z = P\\bar{V}/(RT) < 1$ over an entire pressure range up to $P$, how does its fugacity $f$ compare to mechanical pressure $P$?",
      options: ["$f > P$", "$f < P$", "$f = P$", "$f$ becomes negative"],
      correctIndex: 1,
      explanation:
        "Since $Z - 1 < 0$, $\\ln(f/P) = \\int_0^P \\frac{Z-1}{P'}\\,dP' < 0$, giving $\\phi < 1$ and $f < P$ due to net intermolecular attraction.",
    },
    {
      id: "th08-q3",
      prompt: "According to the van der Waals equation of state, the universal critical compressibility factor $Z_c = P_c\\bar{V}_c/(RT_c)$ equals:",
      options: ["$0.27$", "$0.375\\;(3/8)$", "$0.50$", "$1.00$"],
      correctIndex: 1,
      explanation:
        "Multiplying $\\bar{V}_c = 3b$, $P_c = a/(27b^2)$, and $T_c = 8a/(27Rb)$ yields $Z_c = 3/8 = 0.375$.",
    },
  ],
};
