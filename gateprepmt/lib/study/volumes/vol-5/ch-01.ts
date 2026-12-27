import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-01",
  number: 1,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Early Developments & Scope of Metal Extraction",
  subtitle:
    "Transition from Stone, Copper & Bronze Ages to Iron Age; discovery of reactive metals vs. thermodynamics, modern primary vs. secondary extraction, and energy/scrap imperatives.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 1 (§1.0–§1.4)"],
  estimatedMins: 16,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "chalcolithic native metal smelting primary secondary extraction",
  sections: [
    {
      id: "ex01-s1",
      heading: "1.1 Historical Order of Metal Discovery & Chemical Affinity",
      body: [
        "Why did ancient civilizations forge **gold, silver, and copper** around $8000\\text{ B.C.}$—thousands of years before smelting **iron** ($\\sim 1500\\text{ B.C.}$) and over $9{,}000$ years before isolating **aluminium** ($1825\\text{ A.D.}$)? The exact historical sequence mirrors **oxide thermodynamic stability**:",
        "- **Least reactive (Chalcolithic / Copper Age):** Gold, silver, and traces of native copper sit metallic in nature; easy smelting of $\\text{CuO}/\\text{Cu}_2\\text{S}$ using charcoal fires yields liquid copper or low-melting **tin-bronze** ($\\text{Cu–Sn}$, stronger than pure Cu).\n- **Moderate affinity (Iron Age):** Iron oxide melts far higher ($1538\\,^\\circ\\text{C}$ for pure Fe; lowered toward $1150\\,^\\circ\\text{C}$ only by saturating with carbon as pig iron) and required forced-air bellows furnaces.\n- **High affinity (Modern Hall–Héroult & Kroll Era):** $\\text{Al}_2\\text{O}_3$, $\\text{MgO}$, and $\\text{TiO}_2$ bind oxygen so tightly that ordinary charcoal fires cannot reduce them below $\\sim 2000\\,^\\circ\\text{C}$, awaiting **electrometallurgy** and **metallothermic halide reduction**.",
      ],
    },
    {
      id: "ex01-s2",
      heading: "1.2 Modern Primary Extraction vs. Secondary Recycling",
      body: [
        "Modern extractive metallurgy integrates three distinct pillars—**Mineral Beneficiation** (physical concentration of lean ores), **Primary Metal Extraction** (converting concentrated mineral chemically to metal via pyro, hydro, or electro routes), and **Secondary Refining / Scrap Recycling**.",
        "Notice the massive **energy economics** highlighted in H.S. Ray: melting secondary recycled aluminium scrap consumes only **$\\sim 5\\%$** of the huge electrical + thermal energy needed to extract primary aluminium from bauxite via Bayer + Hall–Héroult!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex01-ex1",
      title: "Thermodynamic Explanation for Copper Before Iron, Iron Before Aluminium",
      problem:
        "Arrange copper, iron, titanium, and aluminium in increasing order of historical extraction difficulty and relate this order to their standard oxide free energy $\\Delta G_f^0$ per mole $\\text{O}_2$.",
      steps: [
        "Compare magnitude of oxide stability ($-\\Delta G_f^0$ per $\\text{mol O}_2$ at $1000\\text{ K}$): $\\text{Cu}_2\\text{O}$ ($\\approx -195\\text{ kJ}$), $\\text{FeO}$ ($\\approx -400\\text{ kJ}$), $\\text{TiO}_2$ ($\\approx -760\\text{ kJ}$), $\\text{Al}_2\\text{O}_3$ ($\\approx -900\\text{ kJ}$).",
        "Higher oxygen affinity requires stronger reductants (charcoal CO $\\to$ blast furnace CO/C $\\to$ Mg Kroll reduction of $\\text{TiCl}_4$ $\\to$ molten-salt electrolysis).",
      ],
      answer: "Historical ease: Cu $\\to$ Fe $\\to$ Ti / Al (strictly mirroring increasing oxide stability).",
    },
    {
      id: "ex01-ex2",
      title: "Energy Savings from Secondary Aluminium Recycling",
      problem:
        "Primary Hall–Héroult aluminium requires $\\sim 200\\text{ GJ/tonne}$ embodied energy, while secondary melting of clean scrap requires $\\sim 10\\text{ GJ/tonne}$. Compute energy saved per tonne recycled.",
      steps: [
        "Subtract secondary remelt energy from primary extraction energy: $200 - 10 = 190\\text{ GJ/tonne}$ saved.",
        "Percentage savings: $(190 / 200) \\times 100\\% = 95\\%$.",
      ],
      answer: "$190\\text{ GJ/tonne}$ ($95\\%$) energy reduction.",
    },
  ],
  checkpoints: [
    {
      id: "ex01-q1",
      prompt: "Why did metallurgy progress sequentially from native Copper $\\to$ Bronze $\\to$ Iron $\\to$ Aluminium?",
      options: [
        "Copper is stronger than steel",
        "Copper oxides reduce easily at low charcoal temperatures whereas iron requires hotter carbon saturation and Al requires electrolysis",
        "Iron ores do not exist near Earth's surface",
        "Bronze was invented after stainless steel",
      ],
      correctIndex: 1,
      explanation:
        "Ease of reduction increases as oxide stability decreases; $\\text{Cu}_2\\text{O}$ decomposes easily whereas $\\text{Al}_2\\text{O}_3$ resists carbothermic reduction at furnace temperatures.",
    },
    {
      id: "ex01-q2",
      prompt: "Approximately what percentage of primary extraction energy is saved by recycling aluminium scrap instead of smelting bauxite?",
      options: ["$\\sim 15\\%$", "$\\sim 50\\%$", "$\\sim 95\\%$", "$0\\%$"],
      correctIndex: 2,
      explanation: "Breaking strong $\\text{Al–O}$ ionic/covalent bonds via Bayer + Hall–Héroult dominates primary energy demand.",
    },
    {
      id: "ex01-q3",
      prompt: "Early Bronze Age smelters deliberately alloyed tin with copper primarily to:",
      options: [
        "Make the alloy magnetic",
        "Lower melting temperature slightly and boost hardness/castability over pure soft copper",
        "Turn copper into an insulator",
        "Prevent all oxidation forever",
      ],
      correctIndex: 1,
      explanation:
        "Solid-solution & $\\delta$-phase strengthening makes bronze far harder and sharper-edged than soft FCC copper.",
    },
  ],
};
