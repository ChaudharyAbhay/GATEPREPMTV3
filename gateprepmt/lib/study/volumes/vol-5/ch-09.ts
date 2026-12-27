import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-09",
  number: 9,
  partLabel: "Part B · Iron & Steelmaking",
  title: "Ironmaking Blast Furnace: Zones, Burden & Rist Diagram",
  subtitle:
    "Counter-current heat/mass exchange, burden materials (sinter, pellets, coke CRI/CSR, limestone flux), thermal/chemical reserve zone at 950 °C, raceway blast, and the Rist operating line.",
  sourceRefs: [
    "Making, Shaping & Treating of Steel (Steelmaking Vol Ch. 1–2)",
    "Tupkary / Biswas Blast Furnace Ironmaking",
  ],
  estimatedMins: 32,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "blast furnace Rist diagram Boudouard reserve zone direct indirect reduction",
  sections: [
    {
      id: "ex09-s1",
      heading: "9.1 Counter-Current Burden Zones from Throat to Hearth",
      body: [
        "An ironmaking **Blast Furnace (BF)** is a towering counter-current shaft reactor ($\\sim 30\\text{ m}$ tall): solid iron ore ($\\text{Fe}_2\\text{O}_3$ sinter/pellets), metallurgical **coke**, and **limestone/dolomite flux** descend from the top bell/bell-less throat, while $1200\\,^\\circ\\text{C}$ **hot oxygen-enriched air blast** (plus injected pulverized coal/PCI) roars upward from bottom **tuyeres**:",
        "1. **Tuyere Raceway ($\\sim 2000\\,^\\circ\\text{C}$):** Blast $\\text{O}_2$ reacts rapidly with incandescent coke to produce rising $\\text{CO} + \\text{N}_2$ ($\\text{C} + \\frac{1}{2}\\text{O}_2 \\to \\text{CO}$); water/steam decomposes endothermically to control raceway temperature.\n2. **Cohesive (Softening–Melting) Zone ($1100\\text{–}1400\\,^\\circ\\text{C}$):** Ore layers soften & drip down through permeable coke slits (**coke is the ONLY solid remaining intact below cohesive zone**, demanding high **CSR / Coke Strength after Reaction**!).\n3. **Thermal & Chemical Reserve Zone ($\\sim 900\\text{–}1000\\,^\\circ\\text{C}$):** Solid-gas heat transfer nearly equilibrates; wüstite ($\\text{FeO}$) sits close to equilibrium with $\\text{CO/CO}_2$ gas around $30\\%\\text{ CO}_2$ (**Boudouard threshold $\\sim 950\\,^\\circ\\text{C}$**!).\n4. **Indirect vs. Direct Reduction:** In the upper stack ($500\\text{–}950\\,^\\circ\\text{C}$), $\\text{CO}$ reduces $\\text{Fe}_2\\text{O}_3 \\to \\text{Fe}_3\\text{O}_4 \\to \\text{FeO} \\to \\text{Fe}$ **indirectly** (slightly exothermic/thermoneutral!). Residual unreduced molten $\\text{FeO}$ dripping below $1000\\,^\\circ\\text{C}$ reacts **directly** with hot coke carbon ($\\text{FeO} + \\text{C} \\to \\text{Fe} + \\text{CO}$, **strongly endothermic**, $+156\\text{ kJ/mol}$, raising coke rate if excessive!).",
      ],
    },
    {
      id: "ex09-s2",
      heading: "9.2 The Rist Operating Line (Oxygen Balance & Coke Rate)",
      body: [
        "**André Rist** unified ironmaking stoichiometry geometrically on a single plot of atomic **$O/C$ ratio of gas** (vertical axis, $y = 1$ pure $\\text{CO}$, $y = 2$ pure $\\text{CO}_2$) versus atomic **$O/\\text{Fe}$ ratio of descending iron burden** (horizontal axis, $x = 1.5$ for $\\text{Fe}_2\\text{O}_3$, $x = 1.05$ for $\\text{FeO}_{1.05}$, $x = 0$ for liquid hot metal):",
        "- **Operating Line Slope = Specific Carbon Consumption ($\\mu = \\text{mol C} / \\text{mol Fe}$)!** Steeper slope means higher coke rate.\n- **Pinch Point $W$ (Wüstite Equilibrium Limit):** Thermodynamics locks minimum gas oxidation at the $\\text{FeO/Fe}$ reserve equilibrium ($O/C \\approx 1.30$ at $950\\,^\\circ\\text{C}$). **Any operating line must pass at or to the right/below point $W$!**",
      ],
      diagram: {
        id: "blast-furnace-rist",
        title: "Interactive Blast Furnace Stack & Rist Operating Line Explorer",
        source: "Steelmaking Vol Ch. 2 / Gaskell & Biswas",
        caption:
          "Adjust fraction of direct reduction ($x_d$) and blast oxygen enrichment to observe Rist slope (coke rate $\\mu$) shifting relative to the chemical pinch point $W$.",
      },
    },
  ],
  workedExamples: [
    {
      id: "ex09-ex1",
      title: "Computing Top-Gas Efficiency (η_CO) & Carbon Rate from Rist Slope",
      problem:
        "A blast furnace smelts pure hematite ($\\text{Fe}_2\\text{O}_3$, $O/\\text{Fe} = 1.50$) with zero direct reduction of $\\text{Si/Mn}$ and produces top gas analyzing $22\\%\\text{ CO},\\; 22\\%\\text{ CO}_2,\\; 56\\%\\text{ N}_2$. If total carbon oxidized at tuyeres + direct reduction requires operating ratio $O/C$ starting at $0.10$ (from moisture) and leaving at $1 + \\eta_{\\text{CO}}$, compute top-gas utilization $\\eta_{\\text{CO}}$ and specific carbon ($\\text{mol C/mol Fe}$).",
      steps: [
        "Gas utilization ratio: $\\eta_{\\text{CO}} = \\frac{\\%\\text{CO}_2}{\\%\\text{CO} + \\%\\text{CO}_2} = \\frac{22}{22 + 22} = 0.50$.",
        "Top gas $O/C$ ratio: $y_{\\text{top}} = 1 + \\eta_{\\text{CO}} = 1 + 0.50 = 1.50$.",
        "Oxygen removed from hematite per mole Fe $= 1.50\\text{ mol O}$. Bottom gas $O/C$ (from tuyere air $\\text{O}_2 + \\text{H}_2\\text{O}$) gives $\\mu = \\frac{1.50 + O_{\\text{blast}}/\\text{Fe}}{1.50 - 0}$... For pure dry tuyere blast ($y_{\\text{tuyere}} = 1.00$ for $\\text{C} \\to \\text{CO}$), slope $\\mu = \\frac{\\Delta y}{\\Delta x}$: here total oxygen transferred to gas per mol Fe matches $\\mu (y_{\\text{top}} - y_B)$! Wait cleanly: with $0$ tuyere steam & pure dry air ($y_B = 1.00$, zero direct reduction $\\implies x_d=0$, Rist passes through $y(0) = 1.00$ and $y(1.5) = 1.50$? Wait: if gas receives $1.50\\text{ mol O/Fe}$ from ore ONLY, $\\mu(1.50 - 1.00) = 1.50 \\implies \\mu = 3.0\\text{ mol C/mol Fe}$! That illustrates why direct reduction is *thermodynamically needed* to supply extra CO inside or higher $\\eta_{\\text{CO}}$!).",
      ],
      answer: "$\\eta_{\\text{CO}} = 50\\%$; $\\mu = 3.0\\text{ mol C/mol Fe}$ if all gas came solely from dry air combustion ($O_{\\text{ore}} = \\mu \\cdot \\Delta y$).",
    },
    {
      id: "ex09-ex2",
      title: "Role of High-Top Pressure & Flux in Blast Furnace",
      problem:
        "Why do modern large blast furnaces operate under elevated top pressure ($1.5\\text{–}2.5\\text{ bar gauge}$) alongside limestone/dolomite flux?",
      steps: [
        "**High Top Pressure:** Higher gas density slows superficial gas velocity at equal mass throughput, lowering **fluidization/channeling**, cutting coke dust carry-over, and shifting Boudouard ($\\text{C} + \\text{CO}_2 \\to 2\\text{CO}$) backward to preserve coke.",
        "**CaO/MgO Flux:** Dissolves high-melting gangue ($\\text{SiO}_2, \\text{Al}_2\\text{O}_3$) and coke ash into a fluid calcium aluminosilicate slag ($\\text{CaO}/\\text{SiO}_2 \\approx 1.1\\text{–}1.2$) that simultaneously absorbs **sulphur** as $\\text{CaS}$!",
      ],
      answer: "High top pressure increases blast capacity without channeling; basic flux captures gangue & sulphur into fluid slag.",
    },
  ],
  checkpoints: [
    {
      id: "ex09-q1",
      prompt: "Which role does **coke** uniquely serve inside the lower softening–melting and dripping zones of a blast furnace where iron ore has already turned liquid?",
      options: [
        "Only provides slag silica",
        "Remains the sole solid structural grid maintaining gas permeability upward while supplying heat and hot-metal carbon",
        "Absorbs nitrogen from blast air",
        "Melts below $1000\\,^\\circ\\text{C}$ to lubricate walls",
      ],
      correctIndex: 1,
      explanation:
        "Because iron/slag melt above $1150\\text{–}1400\\,^\\circ\\text{C}$, only strong uncrushed coke beds (**high CSR**) hold channels open for tuyere blast gases to rise.",
    },
    {
      id: "ex09-q2",
      prompt: "What thermodynamic boundary sets the **pinch point $W$** restricting minimum coke rate on a Rist operating diagram?",
      options: [
        "Liquidus of cementite",
        "Minimum $\\text{CO}/\\text{CO}_2$ reducing potential needed at $\\sim 950\\,^\\circ\\text{C}$ to reduce wüstite ($\\text{FeO}$) to metallic iron",
        "Boiling point of water",
        "Silica saturation in acid slag",
      ],
      correctIndex: 1,
      explanation: "Gas oxidation ($O/C$) at the chemical reserve zone cannot exceed the $\\text{FeO} + \\text{CO} \\rightleftharpoons \\text{Fe} + \\text{CO}_2$ equilibrium.",
    },
    {
      id: "ex09-q3",
      prompt: "On a Rist diagram, direct reduction of liquid $\\text{FeO}$ by solid carbon ($\\text{FeO} + \\text{C} \\to \\text{Fe} + \\text{CO}$) is thermodynamically:",
      options: [
        "Strongly exothermic",
        "Strongly endothermic ($+156\\text{ kJ/mol}$), soaking heat from the lower bosh/hearth",
        "Thermoneutral",
        "Only possible below $400\\,^\\circ\\text{C}$",
      ],
      correctIndex: 1,
      explanation: "Direct reduction splits $\\text{FeO}$ and avoids burning C to $\\text{CO}_2$, making it heavily endothermic.",
    },
  ],
};
