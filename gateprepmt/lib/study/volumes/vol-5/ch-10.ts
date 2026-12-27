import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-10",
  number: 10,
  partLabel: "Part B · Iron & Steelmaking",
  title: "Refractories, Fuels & Hot Metal Pre-Treatment",
  subtitle:
    "Steelmaking refractories (MgO–C, dolomite, alumina, refractoriness/RUL/spalling), optical basicity & V-ratio, and external hot-metal De-Si, De-P & De-S chemistry.",
  sourceRefs: [
    "Making, Shaping & Treating of Steel (Steelmaking Vol Ch. 3–7)",
  ],
  estimatedMins: 22,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "refractories MgO-C basicity desulphurization dephosphorization hot metal",
  sections: [
    {
      id: "ex10-s1",
      heading: "10.1 Steel Plant Refractories & Slag Compatibility",
      body: [
        "Refractories must survive $1650\\,^\\circ\\text{C}$ liquid steel, violent thermal shock (**spalling**), load deformation (**RUL — Refractoriness Under Load**), and chemical slag attack. Following acid–base slag rules prevents catastrophic lining washout:",
        "- **Basic Refractories ($\\text{MgO}$, magnesia–carbon $\\text{MgO–C}$, dolomite $\\text{CaO}\\cdot\\text{MgO}$):** Mandatory for BOF converters, EAF sidewalls, and ladle slaglines facing high-CaO basic slags! Graphite flakes added to $\\text{MgO–C}$ ($10\\text{–}15\\%\\text{ C}$) prevent molten slag wetting into pores and boost thermal shock conductivity.\n- **High-Alumina & Fireclay ($\\text{Al}_2\\text{O}_3\\text{–SiO}_2$):** Ladle barrels, blast furnace stacks, reheating roofs.\n- **Carbon & SiC:** Blast furnace hearth walls (non-wetted by iron, high $k$ for water-stave cooling).",
      ],
    },
    {
      id: "ex10-s2",
      heading: "10.2 External Hot Metal Pre-Treatment (De-Si, De-P & De-S)",
      body: [
        "Blast furnace hot metal exits carrying $\\sim 4.2\\%\\text{ C},\\; 0.5\\text{–}1.2\\%\\text{ Si},\\; 0.04\\text{–}0.08\\%\\text{ S},$ and $0.10\\text{–}0.20\\%\\text{ P}$. Instead of asking one BOF vessel to remove Si, P, and C all simultaneously under conflicting thermodynamics, modern plants execute **external torpedo/transfer-ladle pre-treatment**:",
      ],
      table: {
        caption: "Table 10.1 — Thermodynamic Contrast: Dephosphorization (De-P) vs. Desulphurization (De-S)",
        headers: ["Parameter", "Dephosphorization ($2[\\text{P}] + 5(\\text{FeO}) + 3(\\text{CaO}) \\to (\\text{Ca}_3(\\text{PO}_4)_2)$)", "Desulphurization ($[\\text{S}] + (\\text{CaO}) \\to (\\text{CaS}) + [\\text{O}]$)"],
        rows: [
          ["**Oxygen Potential**", "**Strongly oxidizing** (high FeO slag needed!)", "**Strongly reducing** (low $[\\text{O}]$ / Al-killed melt; high FeO reverses De-S!)"],
          ["**Temperature**", "**Low $T$ ($1300\\text{–}1350\\,^\\circ\\text{C}$ hot metal or early BOF)** ($\\Delta H < 0$ exothermic)", "**High $T$** boosts CaO kinetics and $\\text{CaC}_2/\\text{Mg}$ transfer"],
          ["**Slag Basicity ($V = \\text{CaO}/\\text{SiO}_2$)**", "**High basicity** ($B > 3$) + fluid $\\text{CaF}_2$/iron oxide", "**High basicity** (high free $\\text{O}^{2-}$ activity in $\\text{CaO–Al}_2\\text{O}_3$ slag)"],
          ["**Note on Silicon!**", "**Must remove Si first (De-Si)** because $\\text{SiO}_2$ destroys basicity!", "Carbon & Si actually **help** De-S by raising activity $f_{\\text{S}}$ ($e_{\\text{S}}^{\\text{C}}, e_{\\text{S}}^{\\text{Si}} > 0$)!"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      id: "ex10-ex1",
      title: "Why BOF Cannot Effectively Remove Both Phosphorus and Sulphur Simultaneously",
      problem:
        "Explain from thermodynamics why blowing oxygen inside a BOF easily removes $>85\\%$ of phosphorus, yet typically removes $<20\\text{–}30\\%$ of sulphur—making hot-metal ladle **desulphurization (De-S)** essential *before* BOF charging.",
      steps: [
        "Examine the two ionic slag equilibria: De-P requires **high $p_{\\text{O}_2} / a_{\\text{FeO}}$** to oxidize $\\text{P}^0 \\to \\text{PO}_4^{3-}$. De-S proceeds via ionic exchange $[\\text{S}] + (\\text{O}^{2-}) \\rightleftharpoons (\\text{S}^{2-}) + [\\text{O}]$, so equilibrium sulphur partition ratio obeys $L_S = (\\text{\\%S})/[\\text{\\%S}] \\propto a_{\\text{O}^{2-}} / a_{[\\text{O}]}$!",
        "Because an oxidizing BOF drives $a_{[\\text{O}]}$ and $a_{\\text{FeO}}$ extremely high, $L_S$ stays tiny ($3\\text{–}6$). Removing sulphur inside the **reducing torpedo ladle** (where $4\\%\\text{ C}$ + injected $\\text{Mg}/\\text{CaC}_2$ keeps $a_{[\\text{O}]}$ ultra-low and $e_{\\text{S}}^{\\text{C}} > 0$ pushes S out!) hits $L_S > 50$ effortlessly.",
      ],
      answer: "BOF oxidizing slag favors De-P ($+\\text{FeO}$) yet suppresses De-S ($1/a_{[\\text{O}]}$), so De-S belongs in reducing ladles/BF.",
    },
    {
      id: "ex10-ex2",
      title: "Role of Desiliconization (De-Si) Before De-P",
      problem:
        "If blast furnace hot metal contains $1.2\\text{ wt\\% Si}$ instead of $0.3\\%\\text{ Si}$, calculate how much extra $\\text{CaO}$ flux ($M = 56$) per tonne hot metal is wasted simply maintaining basicity $B = \\text{CaO}/\\text{SiO}_2 = 3.5$ ($A_{\\text{Si}} = 28.09,\\; M_{\\text{SiO}_2} = 60.08$).",
      steps: [
        "Extra Si $= 1.2\\% - 0.3\\% = 0.9\\% = 9.0\\text{ kg Si/tonne}$.",
        "$\\text{SiO}_2$ formed $= 9.0 \\times (60.08 / 28.09) = 19.25\\text{ kg SiO}_2/\\text{tonne}$.",
        "Extra $\\text{CaO}$ needed at $B = 3.5$: $3.5 \\times 19.25 = 67.4\\text{ kg CaO/tonne}$ (huge slag volume penalty!).",
      ],
      answer: "$67.4\\text{ kg}$ extra lime/tonne—explaining why De-Si precedes De-P!",
    },
  ],
  checkpoints: [
    {
      id: "ex10-q1",
      prompt: "Adding $10\\text{–}15\\%$ flake graphite into basic $\\text{MgO–C}$ BOF bricks improves lining life primarily because graphite:",
      options: [
        "Reacts rapidly with liquid iron to form steel",
        "Is non-wetting to molten basic slag, preventing slag penetration/spalling while conducting thermal shock away",
        "Lowers MgO melting temperature",
        "Supplies oxygen to oxidize phosphorus",
      ],
      correctIndex: 1,
      explanation:
        "High contact angle ($\\theta > 120^\\circ$) stops liquid slag capillary infiltration, while high $k$ prevents thermal spalling.",
    },
    {
      id: "ex10-q2",
      prompt: "Which set of conditions simultaneously maximizes **dephosphorization (De-P)** of molten iron?",
      options: [
        "High temperature ($1750\\,^\\circ\\text{C}$), strongly reducing slag, acid $\\text{SiO}_2$",
        "Moderate/low temperature ($\\sim 1350\\text{–}1600\\,^\\circ\\text{C}$), high FeO oxidizing potential, and high basicity CaO-rich fluid slag",
        "Vacuum + pure argon bubbling",
        "High carbon + magnesium powder injection",
      ],
      correctIndex: 1,
      explanation:
        "De-P is exothermic (favored by lower $T$), oxidizing (needs high $a_{\\text{FeO}}$), and basic (needs $\\text{O}^{2-}$ to stabilize $\\text{PO}_4^{3-}$).",
    },
    {
      id: "ex10-q3",
      prompt: "Which hot-metal solute *assists* desulphurization ($[\\text{S}]$ removal) thermodynamically by boosting sulphur's Henrian activity coefficient $f_{\\text{S}}$?",
      options: ["Oxygen ($[\\text{O}]$)", "Dissolved Carbon ($[\\text{C}]$) and Silicon ($[\\text{Si}]$)", "Manganese oxide", "Iron oxide"],
      correctIndex: 1,
      explanation: "Both $e_{\\text{S}}^{\\text{C}} > 0$ and $e_{\\text{S}}^{\\text{Si}} > 0$ raise $f_{\\text{S}}$ and repel S into slag.",
    },
  ],
};
