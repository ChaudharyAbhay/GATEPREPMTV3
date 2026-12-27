import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-09",
  number: 9,
  title: "Equilibrium Phase Diagrams & the Fe–C System",
  subtitle:
    "Gibbs phase rule, tie lines & the lever rule, isomorphous, eutectic, eutectoid & peritectic invariants, and microstructural evolution across hypoeutectoid to cast-iron Fe–Fe3C alloys.",
  sourceRefs: [
    "Callister Ch. 9 (§9.1–§9.20)",
    "Askeland Essentials Ch. 10–11",
    "V. Raghavan Ch. 7",
  ],
  estimatedMins: 32,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "Fe-Fe3C lever rule eutectic peritectic phase rule",
  sections: [
    {
      id: "pm09-s1",
      heading: "9.1 Phases, Solubility Limit & Gibbs Phase Rule",
      body: [
        "A **phase** is any homogeneous portion of a system having uniform physical and chemical characteristics separated by a distinct interface (e.g., liquid melt, $\\alpha$-ferrite, or $\\text{Fe}_3\\text{C}$ cementite—even though pearlite has two phases interleaved, each individual lamella is a phase). Maximum dissolved solute at a given $T$ defines the **solubility limit**.",
        "Gibbs derived the maximum number of intensive variables ($T, P,$ compositions) that can vary independently without changing the set of equilibrium phases (**degrees of freedom $F$**):",
        "$$P + F = C + N$$",
        "where $P$ is the number of coexisting phases, $C$ is the number of chemically independent components, and $N$ is the number of non-compositional variables ($N = 2$ for pressure + temperature; **$N = 1$** in condensed metallurgical diagrams drawn at fixed $1\\text{ atm}$, giving $P + F = C + 1$). At a binary **three-phase invariant reaction** ($C=2, P=3$), $F = 2 + 1 - 3 = 0$: temperature AND all three phase compositions are locked fixed until one phase disappears!",
      ],
    },
    {
      id: "pm09-s2",
      heading: "9.2 Reading Binary Diagrams: Tie Lines & Lever Rule",
      body: [
        "Inside any **single-phase** field, phase composition equals overall alloy composition $C_0$ and mass fraction is $1.0$. Inside a **two-phase** $(\\alpha + \\beta)$ region at fixed temperature $T$, two universal tools apply:",
        "1. **Tie Line Rule (Compositions):** Draw a horizontal isotherm at $T$ across the two-phase field. Where it intersects the phase boundaries gives exact equilibrium compositions $C_\\alpha$ and $C_\\beta$.\n2. **Lever Rule (Phase Weight Fractions):** Mass balance on component $B$ yields $W_\\alpha C_\\alpha + (1 - W_\\alpha)C_\\beta = C_0$, meaning each phase fraction equals the **opposite** lever arm divided by total tie-line length:",
        "$$W_\\alpha = \\frac{C_\\beta - C_0}{C_\\beta - C_\\alpha}, \\qquad W_\\beta = \\frac{C_0 - C_\\alpha}{C_\\beta - C_\\alpha}$$",
      ],
      table: {
        caption: "Table 9.1 — Classical Binary Three-Phase Invariant Reactions (1 atm, F = 0)",
        headers: ["Reaction Name", "Cooling Equation", "Key Example in GATE MT"],
        rows: [
          ["**Eutectic**", "$L \\longrightarrow \\alpha + \\beta$", "Pb–Sn solder ($183\\,^\\circ\\text{C}$), Ledeburite in Fe–C ($4.3\\text{ wt\\% C},\\; 1147\\,^\\circ\\text{C}$)"],
          ["**Eutectoid**", "$\\gamma \\longrightarrow \\alpha + \\beta$", "Pearlite in Fe–C ($0.76\\text{ wt\\% C},\\; 727\\,^\\circ\\text{C}$): $\\gamma \\to \\alpha + \\text{Fe}_3\\text{C}$"],
          ["**Peritectic**", "$L + \\alpha \\longrightarrow \\beta$", "Upper Fe–C corner ($0.16\\text{ wt\\% C},\\; 1493\\,^\\circ\\text{C}$): $L + \\delta \\to \\gamma$"],
          ["**Monotectic**", "$L_1 \\longrightarrow L_2 + \\alpha$", "Cu–Pb free-machining immiscible melt separation"],
          ["**Peritectoid**", "$\\alpha + \\beta \\longrightarrow \\gamma$", "Two solids reacting on cooling to form an intermediate solid phase"],
        ],
      },
    },
    {
      id: "pm09-s3",
      heading: "9.3 The Iron–Iron Carbide (Fe–Fe3C) Equilibrium Diagram",
      body: [
        "Technically metastable (since pure graphite is thermodynamically more stable than cementite $\\text{Fe}_3\\text{C}$ at $6.67\\text{ wt\\% C}$, which is why slow-cooled high-Si irons form cast iron), the $\\text{Fe–Fe}_3\\text{C}$ diagram governs practically all carbon steels and white cast irons:",
        "- **$\\alpha$-Ferrite (BCC):** Soft, ferromagnetic below $768\\,^\\circ\\text{C}$, max C solubility $0.022\\text{ wt\\%}$ at $727\\,^\\circ\\text{C}$.\n- **$\\gamma$-Austenite (FCC):** Non-magnetic, ductile for forging/rolling, max C solubility $2.14\\text{ wt\\%}$ at $1147\\,^\\circ\\text{C}$.\n- **$\\delta$-Ferrite (high-T BCC):** Stable above $1394\\,^\\circ\\text{C}$, max $0.09\\text{ wt\\% C}$.\n- **Cementite ($\\text{Fe}_3\\text{C}$):** Orthorhombic intermetallic compound at $6.67\\text{ wt\\% C}$ ($6.70$ in some tables); extremely hard and brittle.",
        "Three invariant reactions anchor the diagram:\n1. **Peritectic ($1493\\,^\\circ\\text{C}$):** $L\\,(0.53\\%) + \\delta\\,(0.09\\%) \\rightleftharpoons \\gamma\\,(0.17\\%)$.\n2. **Eutectic ($1147\\,^\\circ\\text{C}$):** $L\\,(4.30\\%) \\rightleftharpoons \\gamma\\,(2.14\\%) + \\text{Fe}_3\\text{C}\\,(6.67\\%)$ (**Ledeburite**).\n3. **Eutectoid ($727\\,^\\circ\\text{C},\\; A_1$):** $\\gamma\\,(0.76\\%) \\rightleftharpoons \\alpha\\,(0.022\\%) + \\text{Fe}_3\\text{C}\\,(6.67\\%)$ (**Pearlite**, alternating lamellae of ferrite + cementite).",
      ],
      diagram: {
        id: "fe-c-lever",
        title: "Interactive Fe–Fe3C Phase Diagram & Lever Rule Calculator",
        source: "Callister §9.18 / V. Raghavan Ch. 7",
        caption:
          "Select carbon wt% across hypoeutectoid, eutectoid, and hypereutectoid steels to inspect total phase fractions vs. microconstituents (proeutectoid phase + pearlite).",
      },
    },
    {
      id: "pm09-s4",
      heading: "9.4 Microconstituents vs. Equilibrium Phases",
      body: [
        "Beginners often confuse **total equilibrium phases** ($\\alpha$ and $\\text{Fe}_3\\text{C}$) with **microconstituents** (distinct microstructural morphologies like proeutectoid ferrite vs. pearlite). Consider a **hypoeutectoid steel** ($0.022 < C_0 < 0.76\\text{ wt\\% C}$) cooled slowly from austenite:",
        "- Just **above** $727\\,^\\circ\\text{C}$ ($\\gamma + \\alpha$ region): Proeutectoid $\\alpha$-ferrite precipitates along prior austenite grain boundaries. By the lever rule at $727^+\\,^\\circ\\text{C}$, the mass fraction of **proeutectoid ferrite** equals $\\frac{0.76 - C_0}{0.76 - 0.022}$, and the remaining austenite $\\frac{C_0 - 0.022}{0.76 - 0.022}$ sits at exact eutectoid composition ($0.76\\%\\text{ C}$).\n- Just **below** $727\\,^\\circ\\text{C}$: Every drop of that remaining $0.76\\%$ austenite transforms into **pearlite**! So **pearlite mass fraction equals remaining $\\gamma$ fraction just above $727\\,^\\circ\\text{C}$**, whereas **total ferrite mass fraction** sums BOTH proeutectoid $\\alpha$ AND eutectoid $\\alpha$ inside pearlite: $W_{\\alpha,\\text{total}} = \\frac{6.67 - C_0}{6.67 - 0.022}$.",
      ],
      note: {
        title: "Hypereutectoid Steels ($0.76 < C_0 < 2.14\\text{ wt\\% C}$)",
        text: "Same logic reversed: proeutectoid **$\\text{Fe}_3\\text{C}$ network** forms along prior austenite grain boundaries down to $727^+\\,^\\circ\\text{C}$ with fraction $\\frac{C_0 - 0.76}{6.67 - 0.76}$, and remaining austenite fraction $\\frac{6.67 - C_0}{6.67 - 0.76}$ turns into pearlite below $727\\,^\\circ\\text{C}$.",
      },
    },
  ],
  workedExamples: [
    {
      id: "pm09-ex1",
      title: "Phases vs. Microconstituents in a 0.40 wt% C Hypoeutectoid Steel",
      problem:
        "For $1.0\\text{ kg}$ of slow-cooled $0.40\\text{ wt\\% C}$ steel at room temperature ($\\alpha = 0.022\\%\\text{ C}$, eutectoid $= 0.76\\%\\text{ C}$, $\\text{Fe}_3\\text{C} = 6.67\\%\\text{ C}$), determine: **(a)** mass fractions of total ferrite and total cementite, and **(b)** mass fractions of proeutectoid ferrite and pearlite.",
      steps: [
        "(a) Total equilibrium phases using the full tie line from $0.022$ to $6.67$:",
        "$$W_{\\alpha,\\text{total}} = \\frac{6.67 - 0.40}{6.67 - 0.022} = \\frac{6.27}{6.648} = 0.943 = 94.3\\%$$",
        "$$W_{\\text{Fe}_3\\text{C},\\text{total}} = 1 - 0.943 = 0.057 = 5.7\\%$$",
        "(b) Microconstituents using the lever rule just above $727\\,^\\circ\\text{C}$ ($0.022$ to $0.76$):",
        "$$W_{\\alpha,\\text{pro}} = \\frac{0.76 - 0.40}{0.76 - 0.022} = \\frac{0.36}{0.738} = 0.488 = 48.8\\%$$",
        "$$W_{\\text{pearlite}} = W_{\\gamma\\text{ at }727^+} = \\frac{0.40 - 0.022}{0.76 - 0.022} = 0.512 = 51.2\\%$$",
      ],
      answer:
        "Total phases: $94.3\\%$ ferrite, $5.7\\%$ cementite. Microconstituents: $48.8\\%$ proeutectoid ferrite, $51.2\\%$ pearlite.",
    },
    {
      id: "pm09-ex2",
      title: "Degrees of Freedom During Eutectic Freezing",
      problem:
        "How many degrees of freedom $F$ remain when a binary $\\text{Pb–Sn}$ melt cools through its eutectic isotherm $L \\rightleftharpoons \\alpha + \\beta$ at constant atmospheric pressure ($1\\text{ atm}$)?",
      steps: [
        "Components $C = 2$ (Pb and Sn); Coexisting phases at the invariant isotherm $P = 3$ ($L, \\alpha, \\beta$).",
        "At fixed pressure $N = 1$, condensed Gibbs Phase Rule gives $F = C - P + 1 = 2 - 3 + 1 = 0$.",
      ],
      answer: "$F = 0$ (invariant thermal arrest plateau during eutectic solidification).",
    },
  ],
  checkpoints: [
    {
      id: "pm09-q1",
      prompt: "What fraction of pearlite is composed of cementite ($\\text{Fe}_3\\text{C}$), given eutectoid composition $0.76\\text{ wt\\% C}$, ferrite $0.022\\text{ wt\\% C}$, and $\\text{Fe}_3\\text{C}$ at $6.67\\text{ wt\\% C}$?",
      options: ["$\\sim 5.6\\%$", "$\\sim 11.1\\%$", "$\\sim 22.0\\%$", "$\\sim 88.9\\%$"],
      correctIndex: 1,
      explanation:
        "$W_{\\text{Fe}_3\\text{C}} = (0.76 - 0.022)/(6.67 - 0.022) = 0.738/6.648 \\approx 0.111 = 11.1\\%\\text{ cementite}$ ($88.9\\%$ ferrite).",
    },
    {
      id: "pm09-q2",
      prompt: "At $1147\\,^\\circ\\text{C}$ and $4.30\\text{ wt\\% C}$, what reaction transforms liquid cast iron upon cooling?",
      options: [
        "$L \\to \\alpha + \\text{Fe}_3\\text{C}$ (eutectoid)",
        "$L \\to \\gamma + \\text{Fe}_3\\text{C}$ (eutectic)",
        "$L + \\delta \\to \\gamma$ (peritectic)",
        "$\\gamma \\to \\alpha + \\text{Fe}_3\\text{C}$ (eutectoid)",
      ],
      correctIndex: 1,
      explanation:
        "Ledeburite is the eutectic reaction $L(4.3\\%) \\to \\gamma(2.14\\%) + \\text{Fe}_3\\text{C}(6.67\\%)$ at $1147\\,^\\circ\\text{C}$.",
    },
    {
      id: "pm09-q3",
      prompt: "Why does proeutectoid cementite along prior austenite grain boundaries hurt the toughness of hypereutectoid tool steels?",
      options: [
        "It transforms slowly into graphite below $500\\,^\\circ\\text{C}$",
        "Continuous brittle grain-boundary carbides provide an easy intergranular crack path",
        "Cementite lowers overall steel hardness",
        "It prevents pearlite from forming inside grains",
      ],
      correctIndex: 1,
      explanation:
        "A continuous network of brittle $\\text{Fe}_3\\text{C}$ coats grain boundaries unless spheroidized or broken up by normalizing/working.",
    },
  ],
};
