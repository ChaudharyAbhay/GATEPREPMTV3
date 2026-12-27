import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-12",
  number: 12,
  title: "Reactions with Condensed Phases & Ellingham Diagrams",
  subtitle:
    "Pure condensed activities ($a=1$), thermal decomposition $p_{\\text{O}_2}$, Richardson–Ellingham plots (slope, intercepts, phase-change kinks), carbon/Boudouard lines & nomographs.",
  sourceRefs: ["Gaskell Ch. 12 (§12.1–§12.7)"],
  estimatedMins: 32,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Ellingham diagram Boudouard dissociation oxygen partial pressure nomograph",
  sections: [
    {
      id: "th12-s1",
      heading: "12.1 Pure Condensed Phases + Gas Equilibrium",
      body: [
        "When pure solid or liquid metal $\\text{M}$ oxidizes with $\\text{O}_2(g)$ to form pure oxide $\\text{M}_x\\text{O}_y$ (normalized **per $1\\text{ mole of }\\text{O}_2(g)$** so different oxides can compete fairly!), pure condensed solids/liquids carry unit activity ($a_{\\text{M}} = a_{\\text{M}_x\\text{O}_y} = 1$). Equilibrium therefore simplifies dramatically:",
        "$$\\frac{2x}{y}\\text{M}(s,l) + \\text{O}_2(g) \\rightleftharpoons \\frac{2}{y}\\text{M}_x\\text{O}_y(s,l), \\qquad K = \\frac{1}{p_{\\text{O}_2,\\text{eq}}}$$",
        "Taking $-RT\\ln K$ connects the **equilibrium dissociation oxygen pressure $p_{\\text{O}_2,\\text{eq}}$** directly to standard free energy $\\Delta G^0$:",
        "$$\\Delta G^0(T) = RT\\ln\\,p_{\\text{O}_2,\\text{eq}}$$",
        "Any external furnace gas with $p_{\\text{O}_2} > p_{\\text{O}_2,\\text{eq}}$ oxidizes $\\text{M}$; dropping furnace $p_{\\text{O}_2} < p_{\\text{O}_2,\\text{eq}}$ reduces the oxide back to pure metal!",
      ],
    },
    {
      id: "th12-s2",
      heading: "12.2 Reading an Ellingham Diagram (Richardson–Ellingham Lines)",
      body: [
        "Because $\\Delta C_p$ of condensed + gas reactions is small, $\\Delta G^0(T) = \\Delta H^0 - T\\Delta S^0$ plots as remarkably straight lines on a $\\Delta G^0$ vs. $T$ **Ellingham Diagram**:",
        "1. **Vertical $0\\text{ K}$ intercept = $\\Delta H^0$** (measure of oxide thermodynamic stability: **lower line = more stable oxide**, e.g., $\\text{CaO}, \\text{MgO}, \\text{Al}_2\\text{O}_3$ sit near the bottom, while $\\text{Ag}_2\\text{O}, \\text{Cu}_2\\text{O}$ sit near the top).\n2. **Line slope = $-\\Delta S^0$:** Almost every metal oxidation consumes $1\\text{ mole}$ of high-entropy $\\text{O}_2$ gas ($\\Delta S^0 \\approx -175\\text{ to }-210\\text{ J/K} < 0$), so lines **slope steeply upward** with $T$! **Why does carbon behave completely differently?** Look at the two carbon lines:\n   - $2\\text{C}(s) + \\text{O}_2(g) \\to 2\\text{CO}(g)$ generates **2 gas moles from 1 gas mole** ($\\Delta n_g = +1,\\; \\Delta S^0 > 0$) $\\implies$ **slopes downward**! Above $\\sim 700\\text{–}1700\\,^\\circ\\text{C}$, the C $\\to$ CO line plunges beneath oxide lines, turning cheap coke into a universal pyrometallurgical reductant!\n   - $\\text{C}(s) + \\text{O}_2(g) \\to \\text{CO}_2(g)$ has $\\Delta n_g = 0,\\; \\Delta S^0 \\approx 0$ $\\implies$ **nearly horizontal line**.\n3. **Phase-Change Kinks:** When a **reactant metal** melts or boils, it gains entropy ($+\\Delta S_m$ or $+\\Delta S_v$), making $\\Delta S^0$ *more negative* $\\implies$ the line **bends sharply UPWARD** (notice the fierce upward bend of $\\text{Mg}$ at its $1107\\,^\\circ\\text{C}$ boiling point—allowing Si or Al vacuum reduction!). Conversely, if the **product oxide** melts, slope slightly bends *downward*.",
      ],
      diagram: {
        id: "ellingham-explorer",
        title: "Interactive Ellingham Diagram & Nomograph Explorer",
        source: "Gaskell Ch. 12 / H.S. Ray Ch. 2",
        caption:
          "Compare oxide $\\Delta G^0(T)$ lines against the downward-sloping $2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$ line and test minimum carbothermic reduction temperatures and equilibrium $p_{\\text{O}_2},\\; \\text{CO}/\\text{CO}_2$ nomograph rays.",
      },
    },
    {
      id: "th12-s3",
      heading: "12.3 Boudouard Equilibrium & Carbothermic Inversion Temperature",
      body: [
        "The three carbon oxygen reactions intersect at one crucial junction around **$710\\,^\\circ\\text{C}$ ($983\\text{ K}$)** where the **Boudouard reaction** reaches $K = 1$:",
        "$$\\text{C}(s) + \\text{CO}_2(g) \\rightleftharpoons 2\\text{CO}(g), \\qquad \\Delta H^0 \\approx +172.5\\text{ kJ/mol}$$",
        "- Below $710\\,^\\circ\\text{C}$: $\\text{CO}_2$ dominates (carbon gasification unfavorable; CO deposits soot).\n- Above $710\\,^\\circ\\text{C}$: Endothermic Boudouard reaction races forward so $\\text{CO}$ dominates ($\\sim 99\\%$ CO above $1000\\,^\\circ\\text{C}$ in a coke bed!).",
        "**Carbothermic reduction limit:** Wherever the $2\\text{C}+\\text{O}_2 \\to 2\\text{CO}$ line drops *below* an $\\text{M}_x\\text{O}_y$ line ($\\Delta G_{\\text{red}}^0 = \\Delta G_{\\text{CO}}^0 - \\Delta G_{\\text{MO}}^0 < 0$), solid carbon can reduce that metal oxide at $1\\text{ atm}$ CO pressure!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th12-ex1",
      title: "Minimum Temperature to Carbothermically Reduce MnO with Solid Carbon",
      problem:
        "Given $\\Delta G^0 = -769{,}400 + 145.6\\,T\\text{ J}$ for $2\\text{Mn}(s) + \\text{O}_2(g) \\to 2\\text{MnO}(s)$ and $\\Delta G^0 = -223{,}400 - 175.3\\,T\\text{ J}$ for $2\\text{C}(s) + \\text{O}_2(g) \\to 2\\text{CO}(g)$, compute the minimum temperature $T_{\\min}$ for $\\text{MnO} + \\text{C} \\to \\text{Mn} + \\text{CO}$ at $p_{\\text{CO}} = 1\\text{ atm}$.",
      steps: [
        "Subtract the oxide line from the carbon-to-CO line (per $\\text{mol O}_2$): $\\Delta G_{\\text{net}}^0 = \\Delta G_{\\text{C}\\to\\text{CO}}^0 - \\Delta G_{\\text{MnO}}^0$.",
        "$\\Delta G_{\\text{net}}^0 = (-223{,}400 - 175.3T) - (-769{,}400 + 145.6T) = +546{,}000 - 320.9\\,T\\text{ J}$.",
        "Reduction turns spontaneous ($\\Delta G_{\\text{net}}^0 \\le 0$) when $320.9\\,T \\ge 546{,}000 \\implies T_{\\min} = 1701.5\\text{ K} = 1428.3\\,^\\circ\\text{C}$.",
      ],
      answer: "$T_{\\min} = 1701.5\\text{ K}$ ($1428\\,^\\circ\\text{C}$)—explaining why ferromanganese requires blast-furnace hearth heat!",
    },
    {
      id: "th12-ex2",
      title: "Dissociation Oxygen Pressure of Cu2O",
      problem:
        "For $4\\text{Cu}(s) + \\text{O}_2(g) \\to 2\\text{Cu}_2\\text{O}(s)$ at $1000\\text{ K}$, $\\Delta G^0 = -194{,}500\\text{ J}$. Find $p_{\\text{O}_2,\\text{eq}}$ above which copper tarnishes.",
      steps: [
        "Use $\\Delta G^0 = RT\\ln p_{\\text{O}_2,\\text{eq}} \\implies \\ln p_{\\text{O}_2,\\text{eq}} = \\frac{-194{,}500}{(8.314)(1000)} = -23.394$.",
        "Exponentiate: $p_{\\text{O}_2,\\text{eq}} = e^{-23.394} = 6.92 \\times 10^{-11}\\text{ atm}$.",
      ],
      answer: "$p_{\\text{O}_2,\\text{eq}} = 6.92 \\times 10^{-11}\\text{ atm}$.",
    },
  ],
  checkpoints: [
    {
      id: "th12-q1",
      prompt: "Why does the Ellingham line for $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$ kink sharply **upward** above $1380\\text{ K}$ ($T_b$ of Mg)?",
      options: [
        "MgO decomposes into peroxide",
        "Reactant $\\text{Mg}$ turns into gas, making $\\Delta n_g = -3$ and making reaction entropy $\\Delta S^0$ far more negative (steeper positive $-\\Delta S^0$ slope)",
        "Because MgO becomes ferromagnetic",
        "Boiling reduces $\\Delta H^0$ to zero",
      ],
      correctIndex: 1,
      explanation:
        "Reactant vaporization costs extra entropy loss when condensing $2\\text{Mg}(g) + \\text{O}_2(g) \\to 2\\text{MgO}(s)$, making $-\\Delta S^0$ much steeper upward.",
    },
    {
      id: "th12-q2",
      prompt: "On an Ellingham diagram, which oxide reaction line has nearly **zero slope**?",
      options: [
        "$2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$",
        "$\\text{C} + \\text{O}_2 \\to \\text{CO}_2$",
        "$4\\text{Al}/3 + \\text{O}_2 \\to \\frac{2}{3}\\text{Al}_2\\text{O}_3$",
        "$2\\text{Fe} + \\text{O}_2 \\to 2\\text{FeO}$",
      ],
      correctIndex: 1,
      explanation:
        "$\\text{C}(s) + \\text{O}_2(g) \\to \\text{CO}_2(g)$ replaces $1$ gas mole with $1$ gas mole ($\\Delta n_g = 0 \\implies \\Delta S^0 \\approx 0$).",
    },
    {
      id: "th12-q3",
      prompt: "Between two metals $A$ and $B$, if the $A\\text{–}A_xO_y$ line sits *below* the $B\\text{–}B_mO_n$ line at $1200\\text{ K}$, what happens when metal $A$ is mixed with oxide $B_mO_n$?",
      options: [
        "$B$ reduces $A_xO_y$",
        "Metal $A$ thermodynamically reduces $B_mO_n$ ($\\Delta G^0 < 0$)",
        "No reaction can occur without vacuum",
        "Both metals oxidize equally",
      ],
      correctIndex: 1,
      explanation:
        "Lower Ellingham lines possess more negative oxide formation free energies, so element $A$ steals oxygen away from $B_mO_n$.",
    },
  ],
};
