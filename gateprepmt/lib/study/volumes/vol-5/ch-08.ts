import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-08",
  number: 8,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Extraction from Halides: Titanium (Kroll), Zirconium & Nuclear Metals",
  subtitle:
    "Why reactive high-oxygen-solubility metals avoid direct oxide reduction; TiO2 carbo-chlorination to TiCl4, Kroll Mg reduction, Hunter Na route, Zr/Hf separation & gold cyanidation.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 8 & Ch. 9"],
  estimatedMins: 24,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "Kroll titanium TiCl4 zirconium hafnium cyanidation gold",
  sections: [
    {
      id: "ex08-s1",
      heading: "8.1 Why Oxygen-Free Halide Routes Exist for Titanium & Zirconium",
      body: [
        "Look at titanium on an Ellingham diagram: carbon *can* reduce $\\text{TiO}_2$ above $\\sim 1700\\,^\\circ\\text{C}$—so why doesn't industry use a blast furnace? Because liquid/solid titanium **dissolves huge amounts of interstitial oxygen, nitrogen, and carbon** (up to $14\\text{ wt\\% O}$!), turning it stone-brittle and useless! Converting oxides first into strictly **oxygen-free anhydrous halides** ($\\text{TiCl}_4, \\text{ZrCl}_4, \\text{UF}_4$) removes every oxygen atom *before* reduction!",
        "1. **Ilmenite Upgradation & Chlorination:** Natural ilmenite ($\\text{FeTiO}_3$) is upgraded via Becher/smelting to synthetic rutile ($\\sim 95\\%\\text{ TiO}_2$), then fluidized-bed chlorinated at $900\\text{–}1000\\,^\\circ\\text{C}$ with petroleum coke: $\\text{TiO}_2 + 2\\text{C} + 2\\text{Cl}_2 \\to \\text{TiCl}_4(g) + 2\\text{CO}(g)$, followed by fractional distillation ($T_b(\\text{TiCl}_4) = 136\\,^\\circ\\text{C}$!) giving ultra-pure colorless $\\text{TiCl}_4(l)$.\n2. **Kroll Process ($800\\text{–}850\\,^\\circ\\text{C}$ under pure Argon):** $\\text{TiCl}_4$ vapor slowly feeds onto molten magnesium inside an airtight steel retort:",
        "$$\\text{TiCl}_4(g) + 2\\text{Mg}(l) \\longrightarrow \\text{Ti}(\\text{sponge}) + 2\\text{MgCl}_2(l)$$",
        "After cooling, byproduct $\\text{MgCl}_2$ and excess Mg are removed by **vacuum distillation ($\\sim 950\\,^\\circ\\text{C}$)** (superior over dilute-acid leaching!), leaving porous **Ti sponge** melted under vacuum (**VAR — Vacuum Arc Remelting**). **Hunter Process** replaces Mg with liquid Na.",
      ],
    },
    {
      id: "ex08-s2",
      heading: "8.2 Zirconium/Hafnium Nuclear Purity & Gold Cyanidation",
      body: [
        "- **Nuclear-Grade Zirconium:** Zircon sand ($\\text{ZrSiO}_4$) naturally carries $1\\text{–}2\\%\\text{ Hf}$, chemically nearly identical yet with **$\\sim 600\\times$ higher thermal-neutron absorption cross-section**! **Liquid–liquid solvent extraction (TBP/MIBK)** separates $\\text{Hf}$ below $100\\text{ ppm}$ prior to chlorination & Kroll Mg reduction for cladding fuel rods.\n- **Precious Metals (Gold Cyanidation, H.S. Ray Ch. 9):** Native Au dissolves cleanly at ambient pressure via aerated dilute $\\text{NaCN}$ (**Elsner equation**: $4\\text{Au} + 8\\text{CN}^- + \\text{O}_2 + 2\\text{H}_2\\text{O} \\to 4[\\text{Au(CN)}_2]^- + 4\\text{OH}^-$), adsorbed onto activated carbon (**Carbon-in-Pulp CIP**) and recovered via **Merrill–Crowe Zn cementation** or electrowinning.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex08-ex1",
      title: "Carbothermic vs. Kroll Halide Route for Titanium Production",
      problem:
        "Calculate the theoretical mass of liquid magnesium ($\\text{kg}$, $A_{\\text{Mg}} = 24.31$) and $\\text{TiCl}_4$ ($M = 189.68$) required per $1000\\text{ kg}$ of pure Ti sponge ($A_{\\text{Ti}} = 47.87$) via the Kroll reaction.",
      steps: [
        "From $\\text{TiCl}_4 + 2\\text{Mg} \\to \\text{Ti} + 2\\text{MgCl}_2$, $1\\text{ mol Ti}$ consumes $2\\text{ mol Mg}$ and $1\\text{ mol TiCl}_4$.",
        "$\\text{Mg needed} = 1000 \\times \\frac{2 \\times 24.31}{47.87} = 1015.7\\text{ kg Mg/tonne Ti}$ (industrially charged with $\\sim 15\\text{–}25\\%$ excess Mg).",
        "$\\text{TiCl}_4\\text{ needed} = 1000 \\times \\frac{189.68}{47.87} = 3962.4\\text{ kg TiCl}_4\\text{/tonne Ti}$. (And byproduct $2\\text{MgCl}_2$ is electrolyzed back to recycle $\\text{Mg}$ & $\\text{Cl}_2$!)",
      ],
      answer: "Theoretical feed: $1016\\text{ kg Mg}$ and $3962\\text{ kg TiCl}_4$ per tonne Ti sponge.",
    },
    {
      id: "ex08-ex2",
      title: "Why Oxygen & Carbon Ruin Direct Titanium Oxide Reduction",
      problem:
        "Why is direct reduction of $\\text{TiO}_2$ with calcium or carbon unsuitable for aerospace ductile titanium sheet, even if $\\Delta G < 0$?",
      steps: [
        "Carbon reduction forms refractory **titanium carbide/oxycarbide ($\\text{TiC–TiO}$)** solid solutions indistinguishable from brittle ceramics.",
        "Even with metallic Ca, titanium has immense thermodynamic solubility for interstitial $\\text{O}^{2-}$ ($>30\\text{ at\\%}$ in $\\alpha$-Ti!), locking dislocation glide completely brittle.",
      ],
      answer: "Interstitial O/C solid-solution embrittlement makes oxygen-free chloride intermediate ($\\text{TiCl}_4$) mandatory.",
    },
  ],
  checkpoints: [
    {
      id: "ex08-q1",
      prompt: "In the Kroll process for titanium, why is excess carbon added alongside $\\text{Cl}_2$ when converting $\\text{TiO}_2$ to $\\text{TiCl}_4$ at $950\\,^\\circ\\text{C}$?",
      options: [
        "To harden $\\text{TiCl}_4$",
        "Without carbon acting as an oxygen sink forming CO/$\\text{CO}_2$, $\\text{TiO}_2 + 2\\text{Cl}_2 \\to \\text{TiCl}_4 + \\text{O}_2$ has deeply positive $\\Delta G^0$!",
        "Carbon reacts as a catalyst with zero consumption",
        "To keep $\\text{TiCl}_4$ solid",
      ],
      correctIndex: 1,
      explanation:
        "Thermodynamically $\\Delta G^0(\\text{TiO}_2 + 2\\text{Cl}_2)$ is strongly positive ($+160\\text{ kJ}$); coupling C to form $\\text{CO}$ makes the overall chlorination strongly negative ($\\Delta G^0 < -200\\text{ kJ}$).",
    },
    {
      id: "ex08-q2",
      prompt: "Why must Zirconium intended for pressurized-water nuclear fuel cladding contain $<100\\text{ ppm}$ Hafnium?",
      options: [
        "Hf lowers melting point of Zr below $300\\,^\\circ\\text{C}$",
        "Hf absorbs thermal neutrons $\\sim 600\\times$ more strongly than transparent Zr, poisoning the fission chain",
        "Hf causes rapid rusting in oil",
        "Hf prevents Kroll magnesium melting",
      ],
      correctIndex: 1,
      explanation: "Nuclear cladding requires ultralow thermal-neutron absorption cross section; Hf has huge neutron capture.",
    },
    {
      id: "ex08-q3",
      prompt: "Which reagent is essential alongside $\\text{NaCN}$ solution to dissolve native gold cleanly during cyanidation?",
      options: ["Chlorine gas", "Dissolved oxygen ($\\text{O}_2$) acting as oxidizing electron acceptor", "Ammonia", "Concentrated sulfuric acid"],
      correctIndex: 1,
      explanation: "Elsner's equation requires $\\text{O}_2$ to oxidize $\\text{Au}^0 \\to \\text{Au}^+$ stabilized as $[\\text{Au(CN)}_2]^-$ complex.",
    },
  ],
};
