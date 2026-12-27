import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-04",
  number: 4,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "General Methods: Pyrometallurgy, Hydrometallurgy & Electrometallurgy",
  subtitle:
    "Calcination, roasting & Kellogg diagrams, smelting & matte smelting, metallothermic & halide vacuum processes, pressure leaching, cementation, SX/IX, and electrolysis.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 4 (§4.0–§4.31)"],
  estimatedMins: 30,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "roasting smelting matte hydrometallurgy leaching cementation solvent extraction",
  sections: [
    {
      id: "ex04-s1",
      heading: "4.1 Pyrometallurgical Unit Operations (High-T Furnace Chemistry)",
      body: [
        "**Pyrometallurgy** uses thermal energy ($600\\text{–}2000\\,^\\circ\\text{C}$) to drive rapid heterogeneous extraction and slag–metal phase separation:",
        "- **Calcination:** Thermal decomposition of hydrates or carbonates without melting ($\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$).\n- **Roasting:** Solid–gas reaction below fusion converting sulphides to oxides (**dead roast**: $2\\text{ZnS} + 3\\text{O}_2 \\to 2\\text{ZnO} + 2\\text{SO}_2$), soluble sulphates (**sulphating roast**: $\\text{ZnS} + 2\\text{O}_2 \\to \\text{ZnSO}_4$), or volatile chlorides (**chloridizing roast**). Controlled via **Kellogg $\\log p_{\\text{SO}_2}$–$\\log p_{\\text{O}_2}$** maps.\n- **Reduction Smelting vs. Matte Smelting:** Melting oxide ore + flux + coke produces liquid metal + immiscible oxide **slag**; partially roasting/melting copper-iron sulphides with silica produces a heavy dense **molten sulphide matte** ($\\text{Cu}_2\\text{S}\\cdot\\text{FeS}$) sinking clean beneath iron silicate **slag** ($\\text{2FeO}\\cdot\\text{SiO}_2$).\n- **Metallothermic & Vacuum Reduction:** Reactive metal $M_1$ with lower Ellingham oxide/halide line reduces compound $M_2$ without carbon contamination (**thermite** Cr/Mn via Al; **Pidgeon** $\\text{MgO}$ with ferrosilicon under vacuum exploiting $\\text{Mg}(g)$ removal!).",
      ],
    },
    {
      id: "ex04-s2",
      heading: "4.2 Hydrometallurgy: Leaching, Concentration & Precipitation",
      body: [
        "When treating low-grade oxidized ores or avoiding $\\text{SO}_2$ air pollution, **hydrometallurgy** dissolves metal selectively at near-ambient temperature through three sequential steps:",
        "1. **Leaching:** Selective dissolution—water (for roasted sulphates), dilute $\\text{H}_2\\text{SO}_4$ (CuO, ZnO, U), alkaline $\\text{NH}_3$ (Ni), aerated $\\text{NaCN}$ (Au/Ag complexation), high-$T$ caustic Bayer autoclave ($\\text{Al}_2\\text{O}_3$), or **bacterial bio-leaching** (*Acidithiobacillus ferrooxidans*).\n2. **Purification & Upgrading:** **Solvent Extraction (SX)** transfers metal ion selectively from dilute leach liquor into an immiscible organic extractant then strips into pure high-concentration electrolyte (LIX reagents for Cu!); **Ion Exchange (IX)** resins capture dilute uranium/gold ions.\n3. **Metal Recovery:**\n   - **Cementation:** Galvanic displacement using a less-noble scrap metal ($\\text{Cu}^{2+} + \\text{Fe}^0 \\to \\text{Cu}^0\\downarrow + \\text{Fe}^{2+}$).\n   - **Gaseous Hydrogen Reduction (Sherritt–Gordon):** Pressurized $\\text{H}_2$ precipitates Ni/Co powder when electrode potential $E_{\\text{M}^{2+}/\\text{M}} > E_{\\text{H}^+/\\text{H}_2}$ (adjusted by high pH/$P_{\\text{H}_2}$).\n   - **Electrowinning:** Passing DC current using an inert anode.",
      ],
    },
    {
      id: "ex04-s3",
      heading: "4.3 Electrometallurgy: Faraday's Laws & Current Efficiency",
      body: [
        "Mass $w$ plated or dissolved at an electrode under current $I$ ($\\text{A}$) over time $t$ ($\\text{s}$) obeys **Faraday's Laws**, scaled by **cathode current efficiency ($\\eta_I \\le 1$)** because side reactions (like $\\text{H}_2$ or $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ cycling) waste part of the charge:",
        "$$w_{\\text{actual}} = \\eta_I \\cdot \\frac{I\\, t\\, M}{n\\, F} \\qquad (F = 96{,}485\\text{ C/mol } e^-)$$",
        "**Aqueous vs. Fused-Salt Electrolysis:** Metals sitting above hydrogen-evolution kinetic barriers ($\\text{Cu, Zn, Ni, Co, Au}$) are electrowon from cheap **aqueous** solutions; strongly electronegative metals ($\\text{Al, Mg, Na, Li}$) would instantly decompose water into explosive $\\text{H}_2$ and therefore require anhydrous **molten-salt baths** (cryolite for Al, $\\text{MgCl}_2\\text{–NaCl}$ for Mg).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex04-ex1",
      title: "Copper Electrowinning Tank Production & Specific Energy (kWh/kg)",
      problem:
        "An aqueous copper electrowinning cell runs at $I = 10{,}000\\text{ A}$, $V_{\\text{cell}} = 2.1\\text{ V}$, and $\\eta_I = 92\\%$ current efficiency ($A_{\\text{Cu}} = 63.55\\text{ g/mol},\\; n = 2$). Calculate copper deposited per $24\\text{ h}$ day and specific electrical energy consumption in $\\text{kWh/kg Cu}$.",
      steps: [
        "Time in seconds: $t = 24 \\times 3600 = 86{,}400\\text{ s}$.",
        "Copper mass per day: $w = 0.92 \\times \\frac{10000 \\times 86400 \\times 63.55}{2 \\times 96485} = 261{,}680\\text{ g} = 261.7\\text{ kg/day}$.",
        "Daily electrical energy consumed: $E = V \\cdot I \\cdot t\\text{ (hours)} / 1000 = (2.1)(10000)(24)/1000 = 504.0\\text{ kWh/day}$.",
        "Specific energy: $504.0 / 261.7 = 1.926\\text{ kWh/kg Cu}$.",
      ],
      answer: "$261.7\\text{ kg Cu/day}$; specific energy $= 1.93\\text{ kWh/kg Cu}$ ($1926\\text{ kWh/tonne}$).",
    },
    {
      id: "ex04-ex2",
      title: "Cementation Thermodynamics of Copper on Scrap Iron",
      problem:
        "Given standard reduction potentials $E^0_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ and $E^0_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$, compute $\\Delta G^0$ and equilibrium concentration ratio $[\\text{Fe}^{2+}]/[\\text{Cu}^{2+}]$ for $\\text{Cu}^{2+} + \\text{Fe} \\rightleftharpoons \\text{Cu} + \\text{Fe}^{2+}$ at $298\\text{ K}$.",
      steps: [
        "Cell EMF: $\\mathcal{E}^0 = 0.34 - (-0.44) = +0.78\\text{ V}$ ($n = 2$).",
        "Free energy: $\\Delta G^0 = -2(96485)(0.78) = -150{,}517\\text{ J/mol} = -150.5\\text{ kJ/mol}$.",
        "Equilibrium ratio: $\\log_{10} K = \\frac{n\\mathcal{E}^0}{0.05916} = \\frac{2(0.78)}{0.05916} = 26.37 \\implies \\frac{[\\text{Fe}^{2+}]}{[\\text{Cu}^{2+}]} \\approx 2.3 \\times 10^{26}$ (quantitative copper stripping!).",
      ],
      answer: "$\\Delta G^0 = -150.5\\text{ kJ/mol}$, $K \\approx 2.3 \\times 10^{26}$.",
    },
  ],
  checkpoints: [
    {
      id: "ex04-q1",
      prompt: "Why does copper extraction from chalcopyrite use partial **matte smelting** rather than direct complete reduction of oxide right away?",
      options: [
        "Matte smelting melts iron completely into pure steel",
        "Sulphide matte ($\\text{Cu}_2\\text{S–FeS}$) separates cleanly by gravity from silicate slag ($\\text{FeO–SiO}_2$), allowing selective oxidation of Fe before final copper converting",
        "Silica dissolves copper better than iron",
        "It eliminates the need for converters",
      ],
      correctIndex: 1,
      explanation:
        "Iron's higher affinity for oxygen lets oxygen selectively slag off Fe into fayalite ($\\text{2FeO}\\cdot\\text{SiO}_2$) while concentrating Cu into dense matte.",
    },
    {
      id: "ex04-q2",
      prompt: "Which unit operation transfers metal cations selectively from dilute acidic leach liquor across a phase boundary into an organic reagent to produce a clean, concentrated strip electrolyte?",
      options: ["Calcination", "Cementation", "Solvent Extraction (SX)", "Zone refining"],
      correctIndex: 2,
      explanation: "LIX-type organic chelating extractants selectively load $\\text{Cu}^{2+}$ at pH 2 and strip cleanly into strong acid at pH 0.5.",
    },
    {
      id: "ex04-q3",
      prompt: "Why can't metallic aluminium or magnesium be electrowon from aqueous chloride or sulphate solutions?",
      options: [
        "Their salts are insoluble in water",
        "Their reduction potentials ($-1.66\\text{ V},\\; -2.37\\text{ V}$) are far too negative—water reduces explosively to $\\text{H}_2$ long before Al/Mg can plate",
        "Liquid Al floats above water",
        "Overpotential on aluminium is zero",
      ],
      correctIndex: 1,
      explanation:
        "Even with hydrogen overpotential, $-1.66\\text{ V}$ sits hopelessly below the aqueous $\\text{H}_2\\text{O}/\\text{H}_2$ breakdown limit, demanding molten anhydrous salts.",
    },
  ],
};
