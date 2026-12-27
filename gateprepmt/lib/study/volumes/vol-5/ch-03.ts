import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-03",
  number: 3,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Minerals, Ores & Beneficiation (Comminution, Flotation, Separation)",
  subtitle:
    "Modes of mineral occurrence, size reduction (crushing & grinding: Rittinger, Kick & Bond work laws), classification (Stokes & Newton), HMS, magnetic/electrostatic separation & froth flotation.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 3 (Parts I & II, §3.0–§3.19)"],
  estimatedMins: 28,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "comminution Bond work index Rittinger Kick froth flotation collector magnetic",
  sections: [
    {
      id: "ex03-s1",
      heading: "3.1 Liberation & Comminution Laws (Rittinger, Kick, Bond)",
      body: [
        "Run-of-mine ore rarely exceeds $1\\text{–}3\\%\\text{ Cu}$ or $30\\text{–}60\\%\\text{ Fe}$, locked inside barren **gangue** ($\\text{SiO}_2, \\text{Al}_2\\text{O}_3$, clay). Before chemical smelting wastes huge fuel melting gangue into slag, **mineral beneficiation** crushes/grinds rock until valuable mineral grains detach (**liberation size**), then separates phases physically.",
        "**Comminution (Crushing: jaw/gyratory/cone crushers $\\to$ Grinding: ball/rod/SAG mills)** consumes huge power. All three classical energy laws integrate differential equation $dE / dx = -K / x^n$ from feed size $d_1$ ($80\\%$ passing $F_{80}$) down to product size $d_2$ ($80\\%$ passing $P_{80}$):",
        "1. **Rittinger's Law ($n=2$, fine grinding):** Work is proportional to *new surface area created*: $E = K_R\\left(\\frac{1}{P} - \\frac{1}{F}\\right)$.\n2. **Kick's Law ($n=1$, coarse crushing):** Work depends solely on volume/size reduction ratio: $E = K_K\\ln\\left(\\frac{F}{P}\\right)$.\n3. **Bond's Third Theory ($n=1.5$, industrial standard):** Interpolates between Rittinger & Kick via **Bond Work Index ($W_i$ in kWh/tonne)**:",
        "$$W = 10\\, W_i\\left(\\frac{1}{\\sqrt{P_{80}}} - \\frac{1}{\\sqrt{F_{80}}}\\right) \\qquad (P_{80}, F_{80}\\text{ in }\\mu\\text{m!})$$",
      ],
    },
    {
      id: "ex03-s2",
      heading: "3.2 Classification, Gravity, Magnetic & Electrostatic Concentration",
      body: [
        "- **Sizing & Classification:** Screens separate by geometry; **classifiers/hydrocyclones** exploit fluid terminal velocity $v_t$ combining density and diameter! Two mineral grains ($A$ dense small, $B$ light coarse) fall at equal speed (**equal-settling ratio**) when $d_B / d_A = (\\rho_A - \\rho_f)/(\\rho_B - \\rho_f)$ (Stokes) or $[(\\rho_A - \\rho_f)/(\\rho_B - \\rho_f)]^{1/2}$ (Newton turbulent).\n- **Heavy Media Separation (Sink–Float):** Bath suspended with $\\text{FeSi}$ or $\\text{Fe}_3\\text{O}_4$ sets fluid density strictly *between* light gangue ($\\rho\\approx 2.6$) and heavy ore ($\\rho > 3.5$); gangue floats cleanly regardless of particle size.\n- **Magnetic & Electrostatic Separation:** Separates ferromagnetic **magnetite** ($\\text{Fe}_3\\text{O}_4$), paramagnetic **ilmenite/monazite** (High-Intensity Magnetic), or conducting minerals ($\\text{FeTiO}_3$) from non-conducting zircon/rutile using high-voltage corona rolls.",
      ],
    },
    {
      id: "ex03-s3",
      heading: "3.3 Froth Flotation (Surface Chemistry Concentration)",
      body: [
        "When finely ground sulfide particles ($\\text{CuFeS}_2, \\text{PbS}, \\text{ZnS} < 100\\,\\mu\\text{m}$) share similar densities or don't separate by gravity, **froth flotation** exploits **wettability differences**! Air bubbles swept through agitated aqueous pulp attach only to **hydrophobic** (water-repelling, contact angle $\\theta > 0^\\circ$) grains and lift them into surface froth, while **hydrophilic** gangue sinks as tailings. Four reagent classes control selectivity:",
      ],
      table: {
        caption: "Table 3.1 — Essential Froth Flotation Reagents (H.S. Ray Ch. 3 Part II)",
        headers: ["Reagent Type", "Chemical Role", "Classic Industrial Examples"],
        rows: [
          ["**Collector**", "Adsorbs heteropolarly onto target mineral surface making it **hydrophobic**", "**Xanthates** (potassium ethyl/amyl xanthate for sulphides), fatty acids/oleates (oxides)"],
          ["**Frother**", "Lowers water air-bubble surface tension creating fine, stable foam that bursts after skimming", "**Pine oil**, **MIBC** (methyl isobutyl carbinol), cresols"],
          ["**Activator**", "Alters inert mineral surface chemistry so collector CAN attach", "**$\\text{CuSO}_4$** activates sphalerite ($\\text{ZnS}$) to xanthate"],
          ["**Depressant**", "Renders an unwanted sulphide temporarily **hydrophilic** for selective separation", "**$\\text{NaCN}$** depresses pyrite ($\\text{FeS}_2$) & sphalerite ($\\text{ZnS}$) while floating galena ($\\text{PbS}$) or chalcopyrite"],
        ],
      },
      diagram: {
        id: "froth-flotation",
        title: "Interactive Differential Froth Flotation Cell Explorer",
        source: "H.S. Ray Ch. 3 Part II",
        caption:
          "Switch reagent stages across bulk xanthate collection, NaCN depression, and CuSO4 activation in a complex sulphide circuit.",
      },
    },
  ],
  workedExamples: [
    {
      id: "ex03-ex1",
      title: "Ball Mill Power Calculation Using Bond's Work Index",
      problem:
        "Copper porphyry ore with Bond work index $W_i = 13.0\\text{ kWh/tonne}$ is fed to a ball mill at $F_{80} = 2500\\,\\mu\\text{m}$ and ground to $P_{80} = 100\\,\\mu\\text{m}$. Calculate specific energy $W$ ($\\text{kWh/tonne}$) and power required (kW) for a $150\\text{ tonne/h}$ throughput.",
      steps: [
        "Verify $F_{80}, P_{80}$ are directly in micrometers ($\\mu\\text{m}$): $F_{80} = 2500$, $P_{80} = 100$.",
        "Compute inverse square roots: $1/\\sqrt{100} = 0.100$; $1/\\sqrt{2500} = 0.020$.",
        "Apply Bond's formula: $W = 10(13.0)(0.100 - 0.020) = 130 \\times 0.080 = 10.40\\text{ kWh/tonne}$.",
        "Multiply by feed rate $150\\text{ t/h}$: $P = 10.40 \\times 150 = 1560\\text{ kW}$ ($1.56\\text{ MW}$).",
      ],
      answer: "$W = 10.4\\text{ kWh/tonne}$, required grinding power $= 1560\\text{ kW}$.",
    },
    {
      id: "ex03-ex2",
      title: "Equal-Settling Particle Ratio in Stokes Hydraulic Classification",
      problem:
        "In a water classifier ($\\rho_f = 1.0\\text{ g/cm}^3$) operating in the laminar Stokes regime, spherical galena ($\\rho_G = 7.5\\text{ g/cm}^3$) and quartz ($\\rho_Q = 2.6\\text{ g/cm}^3$) grains fall at equal terminal speed. Find the equal-settling diameter ratio $d_Q / d_G$.",
      steps: [
        "Equate Stokes terminal velocities $v_t \\propto (\\rho_p - \\rho_f)\\, d_p^2$: $(7.5 - 1.0) d_G^2 = (2.6 - 1.0) d_Q^2$.",
        "Solve for $d_Q / d_G$: $\\frac{d_Q}{d_G} = \\left(\\frac{7.5 - 1.0}{2.6 - 1.0}\\right)^{1/2} = \\left(\\frac{6.5}{1.6}\\right)^{1/2} = (4.0625)^{1/2} = 2.02$.",
      ],
      answer: "$d_Q / d_G = 2.02$ (a quartz grain $2\\times$ wider settles identically with galena—which is why close screening must precede jigging/tabling!).",
    },
  ],
  checkpoints: [
    {
      id: "ex03-q1",
      prompt: "When grinding an ore from $80\\%$ passing $1000\\,\\mu\\text{m}$ down to $100\\,\\mu\\text{m}$, which comminution law is the industrial standard for sizing ball and rod mills?",
      options: ["Rittinger's law ($n=2$)", "Kick's law ($n=1$)", "Bond's law ($n=1.5$)", "Griffith crack law"],
      correctIndex: 2,
      explanation: "Bond's equation with $W_i$ ($n=1.5$) accurately models industrial rod/ball mills over intermediate-to-fine ranges.",
    },
    {
      id: "ex03-q2",
      prompt: "In selective froth flotation of a complex $\\text{PbS–ZnS–FeS}_2$ ore, why is $\\text{NaCN}$ added first and $\\text{CuSO}_4$ added later in the zinc circuit?",
      options: [
        "NaCN dissolves PbS while CuSO4 precipitates gangue",
        "NaCN temporarily **depresses** ZnS and $\\text{FeS}_2$ so PbS floats cleanly first; $\\text{CuSO}_4$ then **activates** ZnS so collector attaches in the second cell",
        "CuSO4 breaks bubbles while NaCN acts as frother",
        "Both act solely as pH buffers",
      ],
      correctIndex: 1,
      explanation:
        "Differential flotation flips hydrophobicity cleanly stage-by-stage using depressants ($\\text{NaCN}$) then activators ($\\text{CuSO}_4$).",
    },
    {
      id: "ex03-q3",
      prompt: "How does a heavy-media (dense-medium) sink–float separator avoid the size confusion inherent in hydraulic settling classifiers?",
      options: [
        "It spins particles faster than $10{,}000\\text{ rpm}$",
        "By choosing fluid density strictly *between* light and heavy minerals ($\\rho_{\\text{gangue}} < \\rho_{\\text{medium}} < \\rho_{\\text{ore}}$), buoyancy sign separates strictly by density regardless of particle diameter",
        "It uses electrostatic corona charging",
        "It evaporates the gangue",
      ],
      correctIndex: 1,
      explanation:
        "When $\\rho_m$ lies between two solid densities, $(\\rho_s - \\rho_m)$ has opposite signs so heavy grains always sink and light gangue always floats.",
    },
  ],
};
