import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-07",
  number: 7,
  title: "Phase Equilibrium in a One-Component System",
  subtitle:
    "Unitary $P\\text{–}T$ phase diagrams, triple & critical points, slope of coexistence boundaries via Clapeyron & Clausius–Clapeyron equations, Richard's & Trouton's rules.",
  sourceRefs: [
    "Gaskell Ch. 7 (§7.1–§7.7)",
    "Blundell & Blundell Ch. 28",
  ],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Clapeyron Clausius-Clapeyron Trouton Richard vapor pressure",
  sections: [
    {
      id: "th07-s1",
      heading: "7.1 G(T, P) Surfaces & the Clapeyron Equation",
      body: [
        "Wait—for a single pure metal (1 component), why does liquid exist only in one $(P, T)$ patch while solid exists in another? At any $(P, T)$ pair, nature selects whichever phase ($\\alpha$, $\\beta$, liquid, or vapor) has the **lowest molar Gibbs free energy $G$**. Moving along a coexistence boundary between phase $\\alpha$ and phase $\\beta$ maintains $G_\\alpha(T, P) = G_\\beta(T, P)$, so infinitesimal shifts $dT, dP$ along the line satisfy:",
        "$$dG_\\alpha = dG_\\beta \\implies -S_\\alpha\\,dT + V_\\alpha\\,dP = -S_\\beta\\,dT + V_\\beta\\,dP$$",
        "Rearranging isolates the exact coexistence slope (**Clapeyron Equation**), valid for *every* phase boundary ($S\\text{–}L$, $S_1\\text{–}S_2$, $S\\text{–}V$, $L\\text{–}V$):",
        "$$\\frac{dP}{dT} = \\frac{\\Delta S}{\\Delta V} = \\frac{\\Delta H}{T\\,\\Delta V}$$",
        "Notice what this immediately predicts about **melting under pressure**: metals expand slightly on melting ($\\Delta V = V_L - V_S > 0$), so $dP/dT > 0$ (pressure *raises* $T_m$). Only anomalies that contract upon melting—water/ice, silicon, bismuth, gallium—have $\\Delta V < 0$ and negative melting slopes $dP/dT < 0$!",
      ],
      diagram: {
        id: "carnot-clausius-pt",
        title: "Interactive Unitary P–T Phase Diagram & Clapeyron Slope",
        source: "Gaskell Ch. 7 / Blundell Ch. 28",
        caption:
          "Toggle $\\Delta V_{\\text{melt}} > 0$ (normal metals) versus $\\Delta V_{\\text{melt}} < 0$ ($\\text{Bi, Si, H}_2\\text{O}$) to inspect the melting-line slope $dP/dT = \\Delta H/(T\\Delta V)$.",
      },
    },
    {
      id: "th07-s2",
      heading: "7.2 Vapor Equilibria & the Clausius–Clapeyron Equation",
      body: [
        "When one of the two phases is **vapor** (either $S \\to V$ sublimation or $L \\to V$ evaporation), two clean approximations simplify Clapeyron dramatically: **(1)** condensed volume is negligible ($\\Delta V = V_V - V_{\\text{cond}} \\approx V_V$), and **(2)** treating vapor as an ideal gas gives $V_V = RT/P$. Substituting into Clapeyron gives the **Clausius–Clapeyron Equation**:",
        "$$\\frac{d\\ln P}{dT} = \\frac{\\Delta H_{\\text{vap}}}{R T^2} \\qquad \\Longrightarrow \\qquad \\ln\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$",
        "When no $\\Delta H$ data are available for quick industrial estimates, two celebrated empirical entropy rules help:\n- **Richard's Rule (Melting of Metals):** $\\Delta S_m = \\Delta H_m / T_m \\approx R \\approx 8.4\\text{ J/(mol}\\cdot\\text{K)}$ ($2\\text{ cal/(mol}\\cdot\\text{K)}$).\n- **Trouton's Rule (Normal Boiling at $1\\text{ atm}$):** $\\Delta S_b = \\Delta H_b / T_b \\approx 88\\text{ J/(mol}\\cdot\\text{K)}$ ($\\sim 10.5R$).",
      ],
    },
    {
      id: "th07-s3",
      heading: "7.3 Triple Point, Sublimation & Vacuum Distillation",
      body: [
        "In a 1-component system ($C=1$), $F = 1 - P + 2 = 3 - P$:\n- **Single phase ($P=1$):** $F=2$ (both $T$ and $P$ can vary across an area).\n- **Two phases ($P=2$):** $F=1$ (coexistence line; choosing $T$ locks equilibrium $P$).\n- **Triple point ($P=3$):** $F=0$ (unique fixed $T_{\\text{tp}}, P_{\\text{tp}}$). Notice also why **vacuum distillation** separates Zn ($P_{\\text{vap}}$ high) from Pb or removes dissolved Mg cleanly: dropping chamber pressure below the boiling-curve equilibrium causes volatile species to boil off far below their normal $1\\text{ atm}$ boiling point!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th07-ex1",
      title: "Shift in Melting Point of Copper at High Pressure (Clapeyron)",
      problem:
        "Copper melts at $T_m = 1356\\text{ K}$ ($1\\text{ atm}$) with enthalpy of fusion $\\Delta H_m = 13{,}050\\text{ J/mol}$, solid density $\\rho_S = 8.36\\text{ g/cm}^3$, and liquid density $\\rho_L = 8.00\\text{ g/cm}^3$ ($A_{\\text{Cu}} = 63.55\\text{ g/mol}$). Estimate $T_m$ under $1.0\\text{ GPa}$ pressure.",
      steps: [
        "Compute molar volumes: $V_S = 63.55/8.36 = 7.602\\text{ cm}^3/\\text{mol}$; $V_L = 63.55/8.00 = 7.944\\text{ cm}^3/\\text{mol}$.",
        "Volume change upon melting: $\\Delta V = V_L - V_S = +0.342\\text{ cm}^3/\\text{mol} = 3.42 \\times 10^{-7}\\text{ m}^3/\\text{mol}$.",
        "Apply Clapeyron slope inverted: $\\frac{dT}{dP} = \\frac{T_m \\Delta V}{\\Delta H_m} = \\frac{(1356)(3.42\\times 10^{-7})}{13050} = +3.554 \\times 10^{-8}\\text{ K/Pa} = +35.54\\text{ K/GPa}$.",
        "For $\\Delta P \\approx 1.0\\text{ GPa}$: $T_m \\approx 1356 + 35.5 = 1391.5\\text{ K}$.",
      ],
      answer: "$T_m$ rises by $+35.5\\text{ K}$ to $1391.5\\text{ K}$ ($1118.4\\,^\\circ\\text{C}$).",
    },
    {
      id: "th07-ex2",
      title: "Computing Vacuum Degassing Boiling Temperature of Zinc",
      problem:
        "Zinc has a normal boiling point of $1180\\text{ K}$ ($1\\text{ atm} = 760\\text{ Torr}$) and heat of vaporization $\\Delta H_v = 115.3\\text{ kJ/mol}$. At what temperature will Zn boil inside a vacuum refining chamber held at $10\\text{ Torr}$?",
      steps: [
        "Apply integrated Clausius–Clapeyron equation with $P_1 = 760\\text{ Torr}$ at $T_1 = 1180\\text{ K}$ and $P_2 = 10\\text{ Torr}$:",
        "$$\\ln\\left(\\frac{10}{760}\\right) = -\\frac{115{,}300}{8.314}\\left(\\frac{1}{T_2} - \\frac{1}{1180}\\right)$$",
        "Left side: $\\ln(0.01316) = -4.3307$. Coefficient $\\Delta H_v / R = 13{,}868\\text{ K}$.",
        "Rearrange: $\\frac{1}{T_2} = \\frac{1}{1180} + \\frac{4.3307}{13868} = 8.4746\\times 10^{-4} + 3.1228\\times 10^{-4} = 1.1597 \\times 10^{-3}\\text{ K}^{-1}$.",
        "Invert: $T_2 = 862.3\\text{ K} = 589\\,^\\circ\\text{C}$ (nearly $320\\text{ K}$ lower than $1\\text{ atm}$ boiling!).",
      ],
      answer: "Zinc boils at $862\\text{ K}$ ($589\\,^\\circ\\text{C}$) under $10\\text{ Torr}$ vacuum.",
    },
  ],
  checkpoints: [
    {
      id: "th07-q1",
      prompt: "For bismuth and silicon ($\\rho_{\\text{liquid}} > \\rho_{\\text{solid}}$), raising hydrostatic pressure causes the equilibrium melting point $T_m$ to:",
      options: ["Increase", "Decrease", "Stay strictly constant", "Match the triple point"],
      correctIndex: 1,
      explanation:
        "Higher liquid density implies $\\Delta V = V_L - V_S < 0$, so Clapeyron's slope $dT/dP = T_m\\Delta V/\\Delta H_m$ is negative.",
    },
    {
      id: "th07-q2",
      prompt: "How many degrees of freedom exist along a solid–liquid coexistence curve of pure iron ($C = 1$)?",
      options: ["$0$ (invariant)", "$1$ (univariant)", "$2$ (bivariant)", "$3$"],
      correctIndex: 1,
      explanation: "With $C = 1$ and $P = 2$, Gibbs phase rule gives $F = 1 - 2 + 2 = 1$.",
    },
    {
      id: "th07-q3",
      prompt: "Why does plotting $\\ln P_{\\text{vap}}$ versus $1/T$ produce a nearly linear line with slope $-\\Delta H_{\\text{vap}}/R$?",
      options: [
        "$\\Delta V$ of melting is zero",
        "Gas molar volume dominates condensed volume ($\\Delta V \\approx RT/P$) and $\\Delta H_{\\text{vap}}$ varies weakly over modest $T$ ranges",
        "Metals obey Richard's rule in vapor phase",
        "Entropy of condensation is zero",
      ],
      correctIndex: 1,
      explanation:
        "The Clausius–Clapeyron approximation converts $dP/dT = \\Delta H/(T\\Delta V)$ into $d(\\ln P)/d(1/T) = -\\Delta H_{\\text{vap}}/R$.",
    },
  ],
};
