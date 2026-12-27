import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-05",
  number: 5,
  partLabel: "Part II · Energy Transport",
  title: "Thermal Conductivity & Fourier's Law",
  subtitle:
    "Fourier's heat conduction law, thermal conductivity k across gases, metals (Wiedemann–Franz), ceramics, and insulating refractories.",
  sourceRefs: ["Bird et al. Ch. 9 (§9.1–§9.4)"],
  estimatedMins: 18,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Fourier law thermal conductivity refractory phonon electron",
  sections: [
    {
      id: "tp05-s1",
      heading: "5.1 Fourier's Law of Heat Conduction",
      body: [
        "Place a slab of thickness $Y$ between a furnace interior at $T_1$ and cold exterior at $T_0 < T_1$. Heat flows continuously from hot to cold (**second law**) at a steady rate proportional to temperature gradient (**Fourier's Law**):",
        "$$q_y = -k\\frac{dT}{dy}, \\qquad \\mathbf{q} = -k\\nabla T$$",
        "Here $q_y$ ($\\text{W/m}^2$) is conductive **heat flux**, $k$ ($\\text{W/(m}\\cdot\\text{K)}$) is **thermal conductivity**, and the minus sign keeps $q_y > 0$ along decreasing $T$.",
      ],
    },
    {
      id: "tp05-s2",
      heading: "5.2 Microscopic Carriers of k Across Materials",
      body: [
        "Why does solid copper conduct heat $400\\times$ faster than solid fireclay brick, and why does alloyed stainless steel conduct far less than pure iron? Two physical carriers transport heat in solids: **free conduction electrons ($k_e$)** and **quantized lattice vibrations / phonons ($k_l$)**, $k = k_e + k_l$.",
      ],
      table: {
        caption: "Table 5.1 — Typical Thermal Conductivity Magnitudes & Mechanisms (Bird Ch. 9 / Callister Ch. 19)",
        headers: ["Material Class", "Typical $k$ ($\\text{W/(m}\\cdot\\text{K)}$ at $300\\text{ K}$)", "Dominant Physics & Temperature Trend"],
        rows: [
          ["**Pure Metals** (Ag, Cu, Al, Fe)", "$80\\text{–}430$", "$k_e \\gg k_l$; **Wiedemann–Franz** $k \\approx L\\sigma T$; alloying scatters electrons strongly!"],
          ["**Steels & Alloys** ($304\\text{ SS}$)", "$15\\text{–}50$", "Solutes disrupt electron mean free path (stainless steel $k \\sim 16$, far below pure Fe $80$)"],
          ["**Dense Oxides / Carbides** ($\\text{Al}_2\\text{O}_3,\\; \\text{SiC}$)", "$20\\text{–}120$", "Pure phonon ($k_l$) transport; falls as $1/T$ at high temp from phonon–phonon Umklapp scattering"],
          ["**Porous Firebrick / Ceramic Fiber**", "$0.05\\text{–}1.5$", "Dead trapped gas pores block both solid conduction and convection (**furnace insulation!**)"],
          ["**Gases** ($\\text{Air},\\; \\text{CO},\\; \\text{H}_2$)", "$0.02\\text{–}0.18$", "$k \\propto \\sqrt{T/M}$; $\\text{H}_2$ is anomalously conductive ($0.18$) among gases"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      id: "tp05-ex1",
      title: "Heat Loss Through a Plane Furnace Firebrick Wall",
      problem:
        "A flat reheating furnace wall $0.25\\text{ m}$ thick is built of firebrick ($k = 1.25\\text{ W/(m}\\cdot\\text{K)}$). If the inner hot face is at $1150\\,^\\circ\\text{C}$ and outer face at $150\\,^\\circ\\text{C}$, calculate steady heat flux $q_x$ and hourly heat loss through a $12\\text{ m}^2$ furnace wall.",
      steps: [
        "Apply 1D Fourier's Law across steady planar slab: $q_x = k\\frac{T_{\\text{hot}} - T_{\\text{cold}}}{\\Delta x}$.",
        "Compute: $q_x = 1.25 \\times \\frac{1150 - 150}{0.25} = 1.25 \\times 4000 = 5000\\text{ W/m}^2$.",
        "Multiply by $12\\text{ m}^2$: total heat loss $\\dot{Q} = 5000 \\times 12 = 60{,}000\\text{ W} = 60\\text{ kW}$.",
        "In 1 hour ($3600\\text{ s}$): $Q_{\\text{hr}} = 60\\text{ kJ/s} \\times 3600\\text{ s} = 216{,}000\\text{ kJ} = 216\\text{ MJ}$.",
      ],
      answer: "$q_x = 5.0\\text{ kW/m}^2$; hourly wall heat loss $= 216\\text{ MJ}$.",
    },
    {
      id: "tp05-ex2",
      title: "Temperature-Dependent Thermal Conductivity Integral",
      problem:
        "Suppose thermal conductivity of a refractory varies linearly with temperature as $k(T) = k_0(1 + \\beta T)$. For steady heat flow across slab thickness $L$ between $T_1$ and $T_2$, prove that average conductivity $k_{\\text{avg}} = k\\left(\\frac{T_1 + T_2}{2}\\right)$ gives exact flux.",
      steps: [
        "Separate variables in $q_x = -k(T)\\frac{dT}{dx}$: $q_x\\int_0^L dx = -\\int_{T_1}^{T_2} k_0(1 + \\beta T)\\,dT$.",
        "$q_x L = k_0\\left[(T_1 - T_2) + \\frac{\\beta}{2}(T_1^2 - T_2^2)\\right] = k_0\\left[1 + \\beta\\frac{T_1 + T_2}{2}\\right](T_1 - T_2)$.",
        "Divide by $L$: $q_x = k(T_{\\text{mean}})\\frac{T_1 - T_2}{L}$ identically!",
      ],
      answer: "Linear $k(T)$ integrates exactly to $k(T_{\\text{mean}})(T_1 - T_2)/L$.",
    },
  ],
  checkpoints: [
    {
      id: "tp05-q1",
      prompt: "Why does adding just $2\\%$ silicon or $18\\%$ Cr + $8\\%$ Ni drastically lower steel's thermal conductivity compared to pure iron?",
      options: [
        "Alloying makes steel amorphous",
        "Substitutional solute atoms scatter free conduction electrons, sharply reducing $k_e$",
        "Density increases by 50%",
        "Phonon frequency drops to zero",
      ],
      correctIndex: 1,
      explanation:
        "Foreign solute atoms disturb periodic lattice potential and increase electron scattering, depressing both $\\sigma$ and electronic $k_e$.",
    },
    {
      id: "tp05-q2",
      prompt: "How does porosity inside insulating refractory bricks suppress heat conduction?",
      options: [
        "Pores convert heat directly into electricity",
        "Low-conductivity trapped air pockets break solid phonon/electron conduction paths",
        "Pores raise the solid's melting point",
        "Brick pores increase density",
      ],
      correctIndex: 1,
      explanation: "Stagnant gas inside tiny closed pores has $k \\sim 0.03\\text{ W/(m}\\cdot\\text{K)}$, acting as a thermal bottleneck.",
    },
    {
      id: "tp05-q3",
      prompt: "Which pure metal among the following exhibits the highest thermal conductivity at room temperature?",
      options: ["Pure Iron ($\\text{Fe}$)", "304 Stainless Steel", "Pure Copper ($\\text{Cu}$)", "Pure Titanium ($\\text{Ti}$)"],
      correctIndex: 2,
      explanation: "Copper ($\\sim 400\\text{ W/(m}\\cdot\\text{K)}$) has ultra-high electron mobility (second only to silver $\\sim 429$).",
    },
  ],
};
