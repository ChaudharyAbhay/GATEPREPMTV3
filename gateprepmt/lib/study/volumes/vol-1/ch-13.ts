import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-13",
  number: 13,
  title: "Corrosion, Oxidation & Environmental Degradation",
  subtitle:
    "Galvanic half-cells, Faraday corrosion rate, mixed-potential Evans polarization & passivity, Pourbaix diagrams, classical corrosion forms, and Pilling–Bedworth scaling.",
  sourceRefs: [
    "Callister Ch. 17 (§17.1–§17.10)",
    "V. Raghavan Ch. 13",
  ],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "corrosion Faraday Pilling-Bedworth Pourbaix galvanic passivation",
  sections: [
    {
      id: "pm13-s1",
      heading: "13.1 Electrochemical Half-Cells, EMF & Corrosion Rate",
      body: [
        "Aqueous metallic corrosion is an electrochemical short circuit consisting of two simultaneous reactions occurring on the metal surface:",
        "- **Anodic Oxidation** (metal dissolves, releasing electrons): $\\text{M} \\to \\text{M}^{n+} + ne^-$.\n- **Cathodic Reduction** (consumes electrons): hydrogen evolution in acid ($2\\text{H}^+ + 2e^- \\to \\text{H}_2$) or oxygen reduction in aerated neutral/alkaline water ($\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\to 4\\text{OH}^-$).",
        "Standard electrode potentials $E^0$ measured against the **Standard Hydrogen Electrode (SHE = $0.00\\text{ V}$)** form the **EMF Series**; actual aqueous behavior with films/alloys uses the empirical **Galvanic Series** (e.g., in seawater, $\\text{Zn}$ and $\\text{Mg}$ are anodic/active, $\\text{Pt}$ and Ti are cathodic/noble). Under non-standard concentrations, the **Nernst Equation** at $298\\text{ K}$ adjusts potential:",
        "$$E = E^0 - \\frac{0.0592}{n}\\log_{10}\\frac{[\\text{products}]}{[\\text{reactants}]}$$",
        "Corrosion current density $i_{\\text{corr}}$ converts directly to mass loss or thickness penetration rate (CPR) via **Faraday's Law** ($1\\text{ F} = 96{,}485\\text{ C/mol}$):",
        "$$\\text{Mass loss rate } r = \\frac{i_{\\text{corr}}}{nF} \\;(\\text{mol}/\\text{m}^2\\cdot\\text{s}), \\qquad \\text{CPR} = \\frac{K\\, W}{\\rho A t}$$",
      ],
    },
    {
      id: "pm13-s2",
      heading: "13.2 Mixed-Potential (Evans) Polarization & Pourbaix Stability",
      body: [
        "An isolated piece of zinc corroding in acid has no net external current: **total anodic oxidation current MUST equal total cathodic reduction current** ($I_a = I_c = I_{\\text{corr}}$). Plotting electrode potential $E$ versus $\\log i$ gives **Evans diagrams**: where the anodic and cathodic Tafel polarization lines intersect determines the corrosion potential **$E_{\\text{corr}}$** and corrosion rate **$i_{\\text{corr}}$**.",
        "Wait—notice why **anodic metals like Cr, Ti, and Al** resist acid or seawater better than mild steel: above a critical passivation potential $E_{pp}$, they spontaneously nucleate a nanometer-thin, adherent, insulating oxide film, causing anodic current density to plunge by orders of magnitude (**Passivity**).",
        "Thermodynamic stability domains of a metal in water at fixed temperature are mapped on **$E\\text{–pH}$ (Pourbaix) diagrams** into three zones: **Immunity** (pure metal stable), **Corrosion** (soluble ions $\\text{M}^{n+}$ or $\\text{MO}_2^{2-}$ stable), and **Passivation** (solid protective oxide/hydroxide film stable).",
      ],
      diagram: {
        id: "pourbaix-evans",
        title: "Interactive Pourbaix (E–pH) & Evans Polarization Explorer",
        source: "Callister §17.4–17.5 / Fontana & Gaskell Ch. 14",
        caption:
          "Inspect $\\text{Fe–H}_2\\text{O}$ immunity, corrosion, and passivation zones alongside mixed-potential Evans curves ($i_{\\text{corr}}, E_{\\text{corr}}$).",
      },
    },
    {
      id: "pm13-s3",
      heading: "13.3 Eight Forms of Corrosion & Protection Methods",
      body: [
        "Recognizing which mechanism destroys a component dictates the fix:",
        "- **Uniform attack:** Even surface thinning.\n- **Galvanic corrosion:** Dissimilar metals coupled electrically; worse when **cathode area $\\gg$ anode area** (e.g., copper rivets in a steel plate rust away slowly, whereas steel rivets in a copper plate dissolve catastrophically!).\n- **Crevice & Pitting corrosion:** Autocatalytic chloride hydrolysis inside stagnant oxygen-depleted crevices or broken passive spots.\n- **Intergranular corrosion:** Weld decay in sensitized austenitic stainless steel.\n- **Stress Corrosion Cracking (SCC):** Combined tensile stress + specific corrosive medium (e.g., brass in $\\text{NH}_3$, austenitic stainless in hot $\\text{Cl}^-$).\n- **Erosion-corrosion, Selective leaching (dezincification of brass), Hydrogen embrittlement.**",
        "**Protection:** Cathodic protection via **sacrificial anodes** ($\\text{Zn}, \\text{Mg}, \\text{Al}$ attached to steel hulls/pipelines) or **impressed DC current** pushing steel into Pourbaix's Immunity domain; inhibitors; organic/metallic coatings.",
      ],
    },
    {
      id: "pm13-s4",
      heading: "13.4 High-Temperature Oxidation & Pilling–Bedworth Ratio",
      body: [
        "In dry furnaces without liquid water, metals oxidize directly by solid-state ion diffusion through an oxide scale. Does the oxide crack off or seal the metal? The **Pilling–Bedworth Ratio (PBR)** compares oxide volume formed per unit volume of metal consumed:",
        "$$\\text{PBR} = \\frac{V_{\\text{oxide}}}{V_{\\text{metal}}} = \\frac{A_O\\, \\rho_M}{a\\, A_M\\, \\rho_O} \\qquad (\\text{for } a\\text{M} + \\tfrac{b}{2}\\text{O}_2 \\to \\text{M}_a\\text{O}_b)$$",
        "- **$\\text{PBR} < 1$** (e.g., $\\text{Mg}, \\text{Na}$): Porous, tensile-cracked film $\\to$ **linear** oxidation ($\\Delta w \\propto t$).\n- **$1 \\le \\text{PBR} \\le 2$** (e.g., $\\text{Al}_2\\text{O}_3, \\text{Cr}_2\\text{O}_3$): Compact, protective scale $\\to$ **parabolic** growth ($x^2 = K_p t$).\n- **$\\text{PBR} > 2$** (some thick scales): Excessive compressive stress causes buckling and spalling.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm13-ex1",
      title: "Computing Pilling–Bedworth Ratio of Aluminium vs. Magnesium",
      problem:
        "Calculate the Pilling–Bedworth ratio for oxidation of aluminium to $\\text{Al}_2\\text{O}_3$ given $A_{\\text{Al}} = 26.98,\\; \\rho_{\\text{Al}} = 2.70\\text{ g/cm}^3,\\; A_{\\text{Al}_2\\text{O}_3} = 101.96,\\; \\rho_{\\text{Al}_2\\text{O}_3} = 3.97\\text{ g/cm}^3$.",
      steps: [
        "Notice $a = 2$ moles of $\\text{Al}$ produce $1$ mole of $\\text{Al}_2\\text{O}_3$.",
        "Apply $\\text{PBR} = \\frac{A_{\\text{Al}_2\\text{O}_3}\\, \\rho_{\\text{Al}}}{2\\, A_{\\text{Al}}\\, \\rho_{\\text{Al}_2\\text{O}_3}}$:",
        "$$\\text{PBR} = \\frac{101.96 \\times 2.70}{2 \\times 26.98 \\times 3.97} = \\frac{275.29}{214.22} = 1.285$$",
        "Since $1 \\le 1.285 \\le 2$, $\\text{Al}_2\\text{O}_3$ forms an adherent, self-protective oxide barrier.",
      ],
      answer: "$\\text{PBR} = 1.29$ (protective parabolic oxide film).",
    },
    {
      id: "pm13-ex2",
      title: "Faraday Corrosion Penetration Rate of Iron",
      problem:
        "A steel tank ($A_{\\text{Fe}} = 55.85\\text{ g/mol},\\; \\rho = 7.87\\text{ g/cm}^3$) corrodes via $\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$ at a uniform current density $i_{\\text{corr}} = 0.50\\text{ mA/cm}^2$. Calculate its thickness loss rate in $\\text{mm/year}$.",
      steps: [
        "Use Faraday's law for mass flux per $\\text{cm}^2$: $\\dot{m} = \\frac{i_{\\text{corr}} A_{\\text{Fe}}}{n F} = \\frac{(5.0 \\times 10^{-4}\\text{ A/cm}^2)(55.85)}{2 \\times 96485} = 1.447 \\times 10^{-7}\\text{ g/(cm}^2\\cdot\\text{s)}$.",
        "Convert to volume (thickness) loss per second by dividing by density $\\rho = 7.87\\text{ g/cm}^3$:",
        "$$\\dot{x} = \\frac{1.447 \\times 10^{-7}}{7.87} = 1.839 \\times 10^{-8}\\text{ cm/s} = 1.839 \\times 10^{-7}\\text{ mm/s}$$",
        "Multiply by seconds in a year ($3.1536 \\times 10^7\\text{ s/yr}$): $\\text{CPR} = 1.839 \\times 10^{-7} \\times 3.1536 \\times 10^7 = 5.80\\text{ mm/yr}$.",
      ],
      answer: "$\\text{CPR} = 5.80\\text{ mm/year}$.",
    },
  ],
  checkpoints: [
    {
      id: "pm13-q1",
      prompt: "Which galvanic fastening combination leads to the MOST severe localized corrosion rate in seawater?",
      options: [
        "Large steel plate joined by large steel bolts",
        "Small steel rivets joining large copper plates",
        "Small copper rivets joining large steel plates",
        "Large zinc plate joined by small stainless bolts",
      ],
      correctIndex: 1,
      explanation:
        "Steel is anodic to copper; forcing all cathodic oxygen reduction from the huge copper surface to concentrate onto tiny steel rivets creates extreme anodic current density and rapid failure.",
    },
    {
      id: "pm13-q2",
      prompt: "High-temperature parabolic oxidation ($x^2 = K_p t$) occurs when the rate-limiting step is:",
      options: [
        "Surface adsorption of $\\text{O}_2$ on bare metal",
        "Solid-state ionic/electronic diffusion across a thickening compact oxide scale",
        "Spalling of porous scale with $\\text{PBR} < 1$",
        "Aqueous hydrogen evolution",
      ],
      correctIndex: 1,
      explanation:
        "Because flux $dx/dt \\propto 1/x$ through an adherent dense scale, integrating gives $x^2 = K_p t$.",
    },
    {
      id: "pm13-q3",
      prompt: "On an $E\\text{–pH}$ (Pourbaix) diagram, cathodic protection protects underground steel pipelines by shifting electrode potential into the:",
      options: ["Active corrosion domain", "Transpassive oxygen-evolution domain", "Immunity domain", "Crevice zone"],
      correctIndex: 2,
      explanation:
        "Pulling steel potential sufficiently negative places metallic $\\text{Fe}$ inside its thermodynamically stable Immunity region.",
    },
  ],
};
