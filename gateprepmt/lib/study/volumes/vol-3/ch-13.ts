import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-13",
  number: 13,
  title: "Reaction Equilibria in Condensed Solutions & Slags",
  subtitle:
    "The 1 wt% Henrian standard state for liquid steel solutes, Wagner first-order interaction parameters e_i^j, Sievert's Law for H2/N2 gas dissolution, and Kellogg diagrams.",
  sourceRefs: ["Gaskell Ch. 13 (§13.1–§13.10)"],
  estimatedMins: 28,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "1 wt% standard state Wagner interaction parameter Sievert Kellogg",
  sections: [
    {
      id: "th13-s1",
      heading: "13.1 Alternative (1 wt% Henrian) Standard State for Dilute Alloys",
      body: [
        "When deoxidizing liquid steel at $1600\\,^\\circ\\text{C}$ ($1873\\text{ K}$) containing only $0.02\\text{ wt\\% Al}$ and $0.005\\text{ wt\\% O}$, using pure elements ($a=1$) as reference is clumsy. Steelmakers therefore adopt the **1 wt% Henrian standard state ($h_i$)**: extrapolate Henry's law line linearly up to $1\\text{ wt\\%}$ solute ($h_i = f_i [\\text{wt\\% } i]$, where $f_i \\to 1$ as $\\text{wt\\% } i \\to 0$).",
        "Standard free energy conversion from pure Raoultian element $i$ (say pure $\\text{Al}(l)$) to $1\\text{ wt\\%}$ dissolved solute $[\\text{Al}]_{1\\%}$ in solvent iron ($A_{\\text{Fe}} = 55.85$, molar mass $M_i$, Henrian coefficient $\\gamma_i^0$) is exact:",
        "$$\\Delta G^0_{R \\to 1\\text{wt\\%}} = RT\\ln\\left(\\frac{\\gamma_i^0\\, M_{\\text{Fe}}}{100\\, M_i}\\right)$$",
      ],
    },
    {
      id: "th13-s2",
      heading: "13.2 Wagner Interaction Parameters e_i^j & Sievert's Law",
      body: [
        "Real molten steel holds C, Mn, Si, S, P, O, Cr simultaneously—which attract or repel one another in solution, bending $f_i$ away from $1$. **Carl Wagner** expressed $\\log_{10} f_i$ via a first-order Taylor expansion in wt% concentrations using **interaction parameters $e_i^j = (\\partial\\log_{10} f_i / \\partial [\\text{wt\\% } j])$**:",
        "$$\\log_{10} f_i = \\sum_j e_i^j\\,[\\text{wt\\% } j] = e_i^i[\\text{wt\\% } i] + e_i^j[\\text{wt\\% } j] + \\dots$$",
        "And notice the reciprocal symmetry between solutes: $e_j^i = \\frac{M_j}{M_i} e_i^j$!",
        "**Gas Dissolution in Metals — Sievert's Law:** Diatomic gases ($\\text{H}_2, \\text{N}_2, \\text{O}_2$) dissolve in liquid metals atomistically ($\\frac{1}{2}\\text{H}_2(g) \\rightleftharpoons [\\text{H}]_{\\text{in metal}}$). By chemical equilibrium, dissolved gas concentration scales with the **square root of partial pressure**:",
        "$$[\\text{wt\\% H}] = K_{\\text{eq}}\\sqrt{p_{\\text{H}_2}}$$",
        "Dropping chamber pressure $100\\times$ (e.g., $1\\text{ atm}$ down to $0.01\\text{ atm}$ in vacuum degassing) cuts equilibrium dissolved hydrogen or nitrogen by $\\sqrt{100} = 10\\times$!",
      ],
    },
    {
      id: "th13-s3",
      heading: "13.3 Predominance Area (Kellogg) Diagrams & Deoxidation",
      body: [
        "For roasting sulfide ores in $\\text{SO}_2\\text{–O}_2$ mixtures ($\\text{M–S–O}$ systems), plotting $\\log p_{\\text{SO}_2}$ versus $\\log p_{\\text{O}_2}$ at fixed temperature $T$ partitions condensed phases ($\\text{M},\\; \\text{MS},\\; \\text{MO},\\; \\text{MSO}_4$) cleanly inside straight-line polygons called **Kellogg (Predominance Area) Diagrams**. Crossing straight boundaries tells operators instantly which roasting temp/gas composition converts $\\text{CuFeS}_2$ or $\\text{ZnS}$ cleanly to soluble $\\text{SO}_4^{2-}$ or reducible $\\text{MO}$.",
      ],
      note: {
        title: "Deoxidation Equilibrium in Steel ($[\\text{Al}] + [\\text{O}]$)",
        text: "For $2[\\text{Al}]_{1\\%} + 3[\\text{O}]_{1\\%} \\rightleftharpoons \\text{Al}_2\\text{O}_3(s)$ with pure $\\text{Al}_2\\text{O}_3$ slag ($a = 1$), $K = \\frac{1}{h_{\\text{Al}}^2 h_{\\text{O}}^3} \\implies [\\text{wt\\% O}]^3 [\\text{wt\\% Al}]^2 \\approx \\text{const}$ (around $10^{-14}$ at $1873\\text{ K}$!). Adding stronger deoxidizers shifts $[\\text{O}]$ progressively lower: $\\text{Mn} \\to \\text{Si} \\to \\text{Ti} \\to \\text{Al}$.",
      },
    },
  ],
  workedExamples: [
    {
      id: "th13-ex1",
      title: "Computing Nitrogen Pickup via Sievert's Law",
      problem:
        "Liquid iron at $1600\\,^\\circ\\text{C}$ dissolves $0.045\\text{ wt\\% N}$ when equilibrated with pure $\\text{N}_2$ gas at $1.0\\text{ atm}$. How much dissolved nitrogen remains if air pressure is reduced to $0.04\\text{ atm}$ $\\text{N}_2$ in an RH vacuum degasser?",
      steps: [
        "Recall Sievert's Law for $\\frac{1}{2}\\text{N}_2(g) \\rightleftharpoons [\\text{N}]$: $[\\text{wt\\% N}] = K\\sqrt{p_{\\text{N}_2}}$.",
        "At $1.0\\text{ atm}$, $K = 0.045 / \\sqrt{1.0} = 0.045\\text{ wt\\%/atm}^{1/2}$.",
        "At $p_{\\text{N}_2} = 0.04\\text{ atm}$: $[\\text{wt\\% N}] = 0.045\\sqrt{0.04} = 0.045 \\times 0.20 = 0.0090\\text{ wt\\%}$ ($90\\text{ ppm}$).",
      ],
      answer: "$0.0090\\text{ wt\\% N}$ ($90\\text{ ppm}$).",
    },
    {
      id: "th13-ex2",
      title: "Henrian Activity Coefficient Using Wagner Parameters",
      problem:
        "A liquid Fe alloy at $1873\\text{ K}$ contains $0.20\\text{ wt\\% O}$ and $1.0\\text{ wt\\% C}$. Given $e_{\\text{O}}^{\\text{O}} = -0.20$ and $e_{\\text{O}}^{\\text{C}} = -0.45$, calculate the 1 wt% Henrian activity $h_{\\text{O}}$ of dissolved oxygen.",
      steps: [
        "Compute $\\log_{10} f_{\\text{O}} = e_{\\text{O}}^{\\text{O}}[\\text{\\% O}] + e_{\\text{O}}^{\\text{C}}[\\text{\\% C}] = (-0.20)(0.20) + (-0.45)(1.0) = -0.04 - 0.45 = -0.49$.",
        "Invert base-10 log: $f_{\\text{O}} = 10^{-0.49} = 0.3236$ (carbon drastically lowers oxygen activity!).",
        "Activity on 1 wt% scale: $h_{\\text{O}} = f_{\\text{O}} [\\text{\\% O}] = 0.3236 \\times 0.20 = 0.0647$.",
      ],
      answer: "$h_{\\text{O}} = 0.0647$ (nearly $3\\times$ lower than wt% concentration!).",
    },
  ],
  checkpoints: [
    {
      id: "th13-q1",
      prompt: "According to Sievert's Law, if hydrogen partial pressure over a liquid Al melt is **quadrupled**, equilibrium dissolved $[\\text{H}]$:",
      options: ["Remains unchanged", "Doubles", "Quadruples", "Halves"],
      correctIndex: 1,
      explanation: "Because $\\text{H}_2$ dissociates into two H atoms in solution, $[\\text{H}] \\propto \\sqrt{p_{\\text{H}_2}} \\implies \\sqrt{4} = 2\\times$.",
    },
    {
      id: "th13-q2",
      prompt: "In an $\\text{Fe–Cr–O}$ melt, chromium has a negative Wagner interaction parameter on oxygen ($e_{\\text{O}}^{\\text{Cr}} < 0$). Raising $[\\text{\\% Cr}]$ in stainless steelmaking causes:",
      options: [
        "$f_{\\text{O}}$ to increase above $1$",
        "$f_{\\text{O}}$ to decrease, increasing total dissolved oxygen capacity at fixed $h_{\\text{O}}$",
        "Instant precipitation of pure graphite",
        "Zero change to oxygen activity",
      ],
      correctIndex: 1,
      explanation:
        "$\\log_{10} f_{\\text{O}} = \\dots + e_{\\text{O}}^{\\text{Cr}}[\\text{\\% Cr}] < 0 \\implies f_{\\text{O}} < 1$, which is why Cr raises C-oxidation losses unless argon/vacuum dilutes CO in AOD/VOD!",
    },
    {
      id: "th13-q3",
      prompt: "When adopting the 1 wt% Henrian standard state for dilute solute $i$, $f_i \\to 1$ as:",
      options: [
        "$\\text{wt\\% } i \\to 100$",
        "$\\text{wt\\% } i \\to 0$ (infinite dilution)",
        "$T \\to 0\\text{ K}$",
        "Pressure reaches $10\\text{ GPa}$",
      ],
      correctIndex: 1,
      explanation: "At infinite dilution, $h_i = f_i[\\text{wt\\% }i]$ reduces directly to $[\\text{wt\\% }i]$ ($f_i \\to 1$).",
    },
  ],
};
