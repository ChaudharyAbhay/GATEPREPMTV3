import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-06",
  number: 6,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Extraction from Oxides: Aluminium, Magnesium & Ferroalloys",
  subtitle:
    "Bayer hydrometallurgical alumina digestion, Hall–Héroult molten cryolite electrolysis, Pidgeon vacuum thermal reduction of MgO, Sn smelting, and FeMn/FeCr/FeSi production.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 6 (§6.1–§6.28)"],
  estimatedMins: 28,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "Bayer Hall-Heroult cryolite Pidgeon magnesium ferroalloys aluminium",
  sections: [
    {
      id: "ex06-s1",
      heading: "6.1 Primary Aluminium: Bayer Alumina + Hall–Héroult Electrolysis",
      body: [
        "Notice why you CANNOT put raw bauxite ($\\text{Al}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$ contaminated with $\\text{Fe}_2\\text{O}_3, \\text{SiO}_2, \\text{TiO}_2$) straight into the Hall–Héroult cell: $\\text{Fe}$ and $\\text{Si}$ are far **nobler** than Al and would co-reduce straight into liquid aluminium, ruining purity! Therefore, chemical purification (**Bayer Process**) MUST precede electrolysis:",
        "1. **Bayer Process ($\\text{Bauxite} \\to \\text{Pure }\\alpha\\text{-Al}_2\\text{O}_3$):** Dissolve amphoteric alumina selectively in hot pressurized caustic soda ($150\\text{–}250\\,^\\circ\\text{C}$ $\\text{NaOH}$) forming soluble sodium aluminate ($\\text{NaAlO}_2$), filter off insoluble **red mud** ($\\text{Fe}_2\\text{O}_3, \\text{TiO}_2$), cool & seed to precipitate crystalline $\\text{Al(OH)}_3$, and calcine at $\\sim 1100\\,^\\circ\\text{C}$ to pure $\\text{Al}_2\\text{O}_3$. (*Trap:* reactive silica in bauxite consumes expensive soda & alumina as insoluble **desilication product / sodalite**, limiting high-silica bauxites!)\n2. **Hall–Héroult Cell ($950\\text{–}970\\,^\\circ\\text{C}$):** Pure alumina melts above $2050\\,^\\circ\\text{C}$—way too hot! Dissolving **$2\\text{–}6\\%\\text{ Al}_2\\text{O}_3$** in **molten cryolite ($\\text{Na}_3\\text{AlF}_6$, $T_m = 1010\\,^\\circ\\text{C}$, lowered further by $4\\text{–}8\\%\\text{ AlF}_3 + \\text{CaF}_2$)** enables smooth electrolysis at $960\\,^\\circ\\text{C}$! Crucially, liquid aluminium ($\\rho \\approx 2.30\\text{ g/cm}^3$) is slightly **denser** than molten cryolite bath ($\\rho \\approx 2.10\\text{ g/cm}^3$), sinking safely onto the carbon hearth cathode beneath a protective bath blanket while oxygen discharges on consumable prebaked carbon anodes producing $\\text{CO}_2$ (**anode effect** spikes cell voltage $>30\\text{ V}$ if bath $\\text{Al}_2\\text{O}_3$ depletes below $\\sim 1.5\\%$!).",
      ],
    },
    {
      id: "ex06-s2",
      heading: "6.2 Magnesium (Pidgeon vs. Dow) & Ferroalloys",
      body: [
        "- **Pidgeon Process (Silicothermic Mg):** Calcined dolomite ($\\text{CaO}\\cdot\\text{MgO}$) + ferrosilicon ($\\text{FeSi}$) heated to $1200\\,^\\circ\\text{C}$ in vacuum retorts ($\\sim 0.1\\text{ Torr}$): $2(\\text{CaO}\\cdot\\text{MgO}) + \\text{Si} \\to \\text{Ca}_2\\text{SiO}_4 + 2\\text{Mg}(g)\\uparrow$. **Le Chatelier + vacuum** removes gaseous Mg vapor continuously into a water-cooled condenser crown, making an otherwise unfavorable solid-state reaction race forward! (**Dow seawater electrolysis** uses anhydrous/partially hydrated $\\text{MgCl}_2$ at $700\\,^\\circ\\text{C}$, where light liquid $\\text{Mg}$ floats to the top).\n- **Ferroalloys ($\\text{Fe–Mn, Fe–Cr, Fe–Si}$):** Produced mostly in **Submerged Arc Furnaces (SAF)** by carbothermic co-reduction with iron/steel turnings ($\\text{Fe}$ lowers carbon/metal activity, dropping reduction temperature!)—except ultra-low-carbon **LC-FeCr** which requires **silicothermic** reduction so carbon stays out!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex06-ex1",
      title: "Alumina, Carbon & DC Power Mass Balances in a Hall–Héroult Pot",
      problem:
        "Assuming overall Hall–Héroult cell stoichiometry $2\\text{Al}_2\\text{O}_3 + 3\\text{C} \\to 4\\text{Al} + 3\\text{CO}_2$ at $92\\%$ current efficiency ($A_{\\text{Al}}=27,\\; A_{\\text{O}}=16,\\; A_{\\text{C}}=12$), calculate theoretical alumina ($\\text{kg}$), theoretical carbon ($\\text{kg}$), and actual Ampere-hours required per tonne ($1000\\text{ kg}$) of aluminium.",
      steps: [
        "Stoichiometric $\\text{Al}_2\\text{O}_3$ per $4\\text{ mol Al}$ ($108\\text{ g}$): $2(2\\times 27 + 3\\times 16) = 204\\text{ g}$. Thus alumina per tonne Al $= 1000 \\times (204 / 108) = 1889\\text{ kg}$ (practically $\\sim 1.93\\text{ t/t}$).",
        "Theoretical carbon ($3\\times 12 = 36\\text{ g}$ per $108\\text{ g Al}$): $1000 \\times (36/108) = 333\\text{ kg C/tonne}$ (real plants consume $\\sim 420\\text{ kg}$ due to Boudouard air burn & secondary $\\text{CO}$ back-reaction!).",
        "Charge for $1000\\text{ kg Al}$ ($n = 3\\text{ eq/mol Al}$): $Q_{\\text{th}} = \\frac{10^6\\text{ g}}{27} \\times 3 \\times 96485 = 1.072 \\times 10^{10}\\text{ C}$. Divide by $0.92$ and $3600\\text{ s/h}$: $3.24 \\times 10^6\\text{ Ah} \\implies$ at $4.2\\text{ V}$, $\\approx 13{,}600\\text{ kWh/tonne Al}$.",
      ],
      answer: "$1889\\text{ kg Al}_2\\text{O}_3$, $333\\text{ kg C}$ (theoretical), and $\\sim 13.6\\text{ MWh}$ DC power per tonne Al.",
    },
    {
      id: "ex06-ex2",
      title: "Why Low-Carbon Ferrochrome Cannot Use Blast Furnace Coke",
      problem:
        "Carbothermic reduction of chromite ($\\text{FeCr}_2\\text{O}_4$) in a submerged arc furnace produces High-Carbon Ferrochrome ($6\\text{–}8\\%\\text{ C}$). Explain why coke cannot produce $0.05\\%\\text{ C}$ LC-FeCr directly and how metallurgy achieves it.",
      steps: [
        "Chromium forms ultra-stable carbides ($\\text{Cr}_7\\text{C}_3,\\; \\text{Cr}_{23}\\text{C}_6$), so reducing $\\text{Cr}_2\\text{O}_3$ in the presence of excess carbon inevitably saturates the alloy at $6\\text{–}8\\%\\text{ C}$.",
        "Instead, industry prepares low-carbon **silicochrome (FeSiCr)** first (high Si kicks carbon out as insoluble SiC dross!), then reacts Si-rich alloy with fresh chromite-lime melt (**silicothermic oxidation**): $2\\text{Cr}_2\\text{O}_3 + 3\\text{Si} + 6\\text{CaO} \\to 4\\text{Cr} + 3\\text{Ca}_2\\text{SiO}_4$, keeping carbon $< 0.05\\%$.",
      ],
      answer: "Use a two-step **silicothermic** route (FeSiCr + chromite–lime slag) instead of direct carbon reduction.",
    },
  ],
  checkpoints: [
    {
      id: "ex06-q1",
      prompt: "In Hall–Héroult aluminium electrolysis, why are **$\\text{AlF}_3$** and **$\\text{CaF}_2$** added alongside molten cryolite ($\\text{Na}_3\\text{AlF}_6$)?",
      options: [
        "To increase bath density above liquid aluminium so Al floats",
        "To lower liquidus temperature from $1010\\,^\\circ\\text{C}$ down to $\\sim 950\\,^\\circ\\text{C}$ and improve current efficiency while keeping bath lighter than molten Al",
        "To passivate the carbon anodes",
        "To dissolve silica impurities",
      ],
      correctIndex: 1,
      explanation:
        "Dropping bath operating temperature boosts Faraday current efficiency (less Al fog reoxidation) while preserving $\\rho_{\\text{bath}} (2.1) < \\rho_{\\text{Al}} (2.3)$.",
    },
    {
      id: "ex06-q2",
      prompt: "The sharp cell-voltage spike (**anode effect**) occurring when dissolved $\\text{Al}_2\\text{O}_3$ drops below $\\sim 1.5\\%$ inside a Hall–Héroult pot results from:",
      options: [
        "Molten aluminium touching the top crust",
        "Fluoride ions discharging to form insulating non-wetting $\\text{CF}_4 / \\text{C}_2\\text{F}_6$ gas blankets across the carbon anode",
        "Loss of transformer AC supply",
        "Solidification of the cathode lining",
      ],
      correctIndex: 1,
      explanation:
        "When $\\text{O}^{2-}$ starves at the anode, fluorine discharges creating a non-wetting perfluorocarbon gas film requiring sudden crust-breaking & alumina feeding.",
    },
    {
      id: "ex06-q3",
      prompt: "In the Pidgeon process for magnesium, lime ($\\text{CaO}$ from calcined dolomite) plays what essential thermodynamic role?",
      options: [
        "Acts strictly as mechanical inert filler",
        "Reacts with product silica ($\\text{SiO}_2$) to form stable calcium silicate ($\\text{Ca}_2\\text{SiO}_4$), lowering $\\Delta G$ and cutting residual silicon activity",
        "Reduces $\\text{MgO}$ directly to $\\text{Mg}$ without silicon",
        "Raises vapor pressure of CO",
      ],
      correctIndex: 1,
      explanation:
        "Binding acidic $\\text{SiO}_2$ into stable basic $\\text{Ca}_2\\text{SiO}_4$ shifts the reduction equilibrium drastically toward $\\text{Mg}(g)$ formation.",
    },
  ],
};
