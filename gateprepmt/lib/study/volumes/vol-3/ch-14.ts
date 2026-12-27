import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-14",
  number: 14,
  title: "Electrochemistry, Nernst Cells & Pourbaix Diagrams",
  subtitle:
    "Reversible galvanic & solid-oxide oxygen sensor cells (ΔG = -nFE), Nernst equation, temperature coefficient & ΔS/ΔH, concentration cells, and aqueous E–pH Pourbaix thermodynamics.",
  sourceRefs: ["Gaskell Ch. 14 (§14.1–§14.10)"],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Nernst EMF cell solid electrolyte ZrO2 Pourbaix E-pH",
  sections: [
    {
      id: "th14-s1",
      heading: "14.1 Reversible Galvanic Cells & Nernst Equation",
      body: [
        "When an electrochemical reaction transfers $n$ moles of electrons reversibly through an external voltmeter with negligible current ($I \\to 0$), maximum electrical work equals $-\\Delta G$ at constant $T, P$:",
        "$$\\Delta G = -n\\, F\\, \\mathcal{E}, \\qquad \\Delta G^0 = -n\\, F\\, \\mathcal{E}^0$$",
        "where Faraday constant $F = 96{,}485\\text{ C/(mol } e^-\\text{)}$. Notice a spontaneous forward reaction ($\\Delta G < 0$) corresponds strictly to a **positive cell potential ($\\mathcal{E} > 0$)**!",
        "Substituting $\\Delta G = \\Delta G^0 + RT\\ln Q$ yields the **Nernst Equation** (applicable both to aqueous cells at $298\\text{ K}$ and high-temperature molten-salt / solid-electrolyte oxygen probes!):",
        "$$\\mathcal{E} = \\mathcal{E}^0 - \\frac{RT}{nF}\\ln Q \\qquad \\xrightarrow{298\\text{ K}} \\qquad \\mathcal{E} = \\mathcal{E}^0 - \\frac{0.05916}{n}\\log_{10} Q$$",
        "**Solid-Electrolyte Oxygen Concentration Cell ($\\text{ZrO}_2\\text{–CaO}$, $n=4$):** Conducting pure $\\text{O}^{2-}$ ions between reference oxygen partial pressure $p_{\\text{O}_2}^{\\text{ref}}$ and unknown liquid steel $[\\text{O}]$ generates voltage directly measuring oxygen ppm inside BOF/ladles: $\\mathcal{E} = \\frac{RT}{4F}\\ln\\frac{p_{\\text{O}_2}''}{p_{\\text{O}_2}'}$!",
      ],
    },
    {
      id: "th14-s2",
      heading: "14.2 Extracting ΔS and ΔH from Cell Voltage Temperature Slope",
      body: [
        "Differentiating $\\Delta G = -nFE$ with respect to $T$ at constant $P$ immediately reveals reaction entropy and enthalpy without any calorimeter:",
        "$$\\Delta S = -\\left(\\frac{\\partial\\Delta G}{\\partial T}\\right)_P = nF\\left(\\frac{\\partial\\mathcal{E}}{\\partial T}\\right)_P, \\qquad \\Delta H = \\Delta G + T\\Delta S = -nF\\left[\\mathcal{E} - T\\left(\\frac{\\partial\\mathcal{E}}{\\partial T}\\right)_P\\right]$$",
      ],
    },
    {
      id: "th14-s3",
      heading: "14.3 Thermodynamics of Pourbaix ($E\\text{–pH}$) Diagrams",
      body: [
        "Every line on a Pourbaix diagram corresponds to one exact thermodynamic equilibrium equation at $298\\text{ K}$:\n- **Horizontal lines ($n$ electrons, zero $\\text{H}^+$):** Pure redox equilibria ($\\text{Fe}^{2+} + 2e^- \\rightleftharpoons \\text{Fe}$), potential depends only on ion activity, independent of pH.\n- **Vertical lines (zero electrons, proton transfer only):** Chemical precipitation/hydrolysis ($2\\text{Fe}^{3+} + 3\\text{H}_2\\text{O} \\rightleftharpoons \\text{Fe}_2\\text{O}_3 + 6\\text{H}^+$), independent of potential $E$.\n- **Sloped lines (both $e^-$ and $\\text{H}^+$ involved):** Oxidation producing/consuming oxide/hydroxide ($\\text{Fe}_2\\text{O}_3 + 6\\text{H}^+ + 2e^- \\rightleftharpoons 2\\text{Fe}^{2+} + 3\\text{H}_2\\text{O}$), sloping at $-0.0592\\,(m_{\\text{H}^+}/n)$ V per pH unit.",
      ],
      diagram: {
        id: "pourbaix-evans",
        title: "Interactive Pourbaix E–pH Stability Window Explorer",
        source: "Gaskell §14.10 / Callister Ch. 17",
        caption:
          "Examine vertical acid-base hydrolysis boundaries, horizontal metal reduction limits, and diagonal water-stability lines ($a$ and $b$).",
      },
    },
  ],
  workedExamples: [
    {
      id: "th14-ex1",
      title: "Solid-Oxide Zirconia Oxygen Probe Voltage in Liquid Steel",
      problem:
        "A calcia-stabilized zirconia ($\\text{CSZ}$) sensor uses air ($p_{\\text{O}_2}^{\\text{ref}} = 0.21\\text{ atm}$) inside the probe and dips into molten steel at $1873\\text{ K}$ where equilibrium $p_{\\text{O}_2}^{\\text{steel}} = 1.0 \\times 10^{-9}\\text{ atm}$. Calculate the measured open-circuit EMF ($n = 4$ electrons per $\\text{O}_2$).",
      steps: [
        "Recall oxygen concentration cell EMF: $\\mathcal{E} = \\frac{RT}{4F}\\ln\\left(\\frac{p_{\\text{O}_2}^{\\text{ref}}}{p_{\\text{O}_2}^{\\text{steel}}}\\right)$.",
        "Compute $\\frac{RT}{4F} = \\frac{(8.314)(1873)}{4(96485)} = 0.04035\\text{ V}$.",
        "Log ratio: $\\ln(0.21 / 10^{-9}) = \\ln(2.1 \\times 10^8) = 19.163$.",
        "Multiply: $\\mathcal{E} = 0.04035 \\times 19.163 = 0.773\\text{ V}$ ($773\\text{ mV}$).",
      ],
      answer: "$\\mathcal{E} = 0.773\\text{ V}$.",
    },
    {
      id: "th14-ex2",
      title: "Extracting ΔG, ΔS, ΔH from Cell EMF vs. Temperature",
      problem:
        "A two-electron molten chloride formation cell gives $\\mathcal{E}(T) = 1.85 - 5.0\\times 10^{-4} (T - 700)\\text{ V}$ around $T = 700\\text{ K}$. Find $\\Delta G$, $\\Delta S$, and $\\Delta H$ at $700\\text{ K}$.",
      steps: [
        "At $T = 700\\text{ K}$: $\\mathcal{E} = 1.85\\text{ V}$ and $(\\partial\\mathcal{E}/\\partial T)_P = -5.0 \\times 10^{-4}\\text{ V/K}$.",
        "$\\Delta G = -nFE = -2(96485)(1.85) = -356{,}995\\text{ J} \\approx -357.0\\text{ kJ}$.",
        "$\\Delta S = nF(\\partial\\mathcal{E}/\\partial T)_P = 2(96485)(-5.0\\times 10^{-4}) = -96.49\\text{ J/K}$.",
        "$\\Delta H = \\Delta G + T\\Delta S = -356{,}995 + 700(-96.49) = -424{,}535\\text{ J} \\approx -424.5\\text{ kJ}$.",
      ],
      answer: "$\\Delta G = -357.0\\text{ kJ}$, $\\Delta S = -96.5\\text{ J/K}$, $\\Delta H = -424.5\\text{ kJ}$.",
    },
  ],
  checkpoints: [
    {
      id: "th14-q1",
      prompt: "In a zirconia solid-oxide oxygen sensor, why must $n = 4$ be used in $\\mathcal{E} = \\frac{RT}{nF}\\ln(p_{\\text{O}_2}''/p_{\\text{O}_2}')$?",
      options: [
        "Zr valence is $+4$",
        "Transferring $1\\text{ mol O}_2(g)$ across the electrolyte requires $2\\text{ O}^{2-}$ ions = $4\\text{ mol}$ of electrons",
        "Electrons move 4× faster than ions",
        "Zirconia has 4 polymorphs",
      ],
      correctIndex: 1,
      explanation: "Half-cell reaction $\\text{O}_2 + 4e^- \\rightleftharpoons 2\\text{O}^{2-}$ fixes $n = 4$ per mole $\\text{O}_2$.",
    },
    {
      id: "th14-q2",
      prompt: "If standard EMF $\\mathcal{E}^0$ of a cell **increases** with temperature ($\\partial\\mathcal{E}^0/\\partial T > 0$), then standard reaction entropy $\\Delta S^0$ is:",
      options: ["Negative", "Positive", "Zero", "Equal to $\\Delta H^0$"],
      correctIndex: 1,
      explanation: "$\\Delta S^0 = nF(\\partial\\mathcal{E}^0/\\partial T)_P > 0$.",
    },
    {
      id: "th14-q3",
      prompt: "On a Pourbaix ($E\\text{–pH}$) diagram, a purely **vertical** boundary separates species connected by:",
      options: [
        "Pure electron exchange only",
        "Acid–base ($\\text{H}^+/\\text{OH}^-$) hydrolysis without electron transfer",
        "Coupled gas evolution",
        "High-pressure allotropy",
      ],
      correctIndex: 1,
      explanation: "Reactions involving zero $e^-$ ($n=0$) depend solely on pH, yielding vertical equilibrium lines.",
    },
  ],
};
