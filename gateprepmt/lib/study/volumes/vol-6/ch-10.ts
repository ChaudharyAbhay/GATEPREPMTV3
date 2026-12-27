import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-10",
  number: 10,
  partLabel: "Part III · Materials Testing",
  title: "Creep, Stress Rupture, Impact DBTT & Residual Stresses",
  subtitle:
    "Andrade & three-stage creep curves, deformation-mechanism creep regimes (dislocation power-law vs Nabarro–Herring d⁻² vs Coble d⁻³), Larson–Miller parameter, Charpy DBTT & residual stresses.",
  sourceRefs: ["George E. Dieter Ch. 13, Ch. 14 & Ch. 15 (§13-1–§15-8)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "creep Nabarro-Herring Coble Larson-Miller DBTT residual stress Charpy",
  sections: [
    {
      id: "me10-s1",
      heading: "10.1 High-Temperature Creep Regimes & Grain-Size Contrast!",
      body: [
        "Wait—remember how grain boundaries strengthen metals at room temperature (Hall–Petch)? Above the **equicohesive temperature ($T_{\\text{ec}} \\approx 0.4\\text{–}0.5\\,T_m$)**, grain boundaries become **viscous weak diffusion highways**! Notice the **three classical steady-state creep ($\\dot{\\varepsilon}_s$) mechanisms**:",
        "$$\\dot{\\varepsilon}_s = A\\,\\left(\\frac{\\sigma}{G}\\right)^n \\left(\\frac{b}{d}\\right)^p D_0\\exp\\left(-\\frac{Q_c}{RT}\\right)$$",
      ],
      table: {
        caption: "Table 10.1 — Steady-State Creep Deformation Mechanisms (Dieter Ch. 13 / Ashby Maps)",
        headers: ["Creep Mechanism", "Stress Exp. $n$", "Grain Exp. $p$ ($d^{-p}$)", "Controlling Path $Q_c$ & Engineering Action"],
        rows: [
          ["**Dislocation Power-Law Climb** (High $\\sigma$, intermediate/high $T$)", "$n = 4\\text{–}7$ ($\\sim 5$)", "$p = 0$ (grain size weak)", "$Q_c \\approx Q_{\\text{self-diff, lattice}}$; blocked by $\\gamma'$ / ODS dispersoids"],
          ["**Nabarro–Herring (NH)** (Low $\\sigma$, very high $T > 0.7 T_m$)", "$n = 1$ (Newtonian viscous)", "$p = 2$ ($\\dot{\\varepsilon} \\propto d^{-2}$)", "Vacancy flux **through crystal interior** ($Q_l$); coarse/single crystal suppresses it"],
          ["**Coble Creep** (Low $\\sigma$, moderate $T \\sim 0.4\\text{–}0.6\\,T_m$)", "$n = 1$ (Newtonian viscous)", "$p = 3$ ($\\dot{\\varepsilon} \\propto d^{-3}$)", "Vacancy flux **along grain boundaries** ($Q_{\\text{gb}}$); single crystal **eliminates it!**"],
        ],
      },
    },
    {
      id: "me10-s2",
      heading: "10.2 Time–Temperature Extrapolation: Larson–Miller Parameter (LMP)",
      body: [
        "No aerospace company can run a $100{,}000\\text{ hour}$ ($11.4\\text{ year}$) creep test at $700\\,^\\circ\\text{C}$ before launching a jet engine! Instead, tests run rapidly at hotter temperatures ($850\\text{–}950\\,^\\circ\\text{C}$) and extrapolate via Monkman–Grant ($\\dot{\\varepsilon}_s\\, t_r \\approx \\text{const}$) and the **Larson–Miller Parameter ($\\text{LMP}$)**:",
        "$$\\text{LMP} = T\\,(C + \\log_{10} t_r) = f(\\sigma) \\qquad (T\\text{ strictly in Kelvin/Rankine!}\\; C \\approx 20\\text{ with } t_r\\text{ in hours})$$",
        "At identical applied stress $\\sigma$, two $(T, t_r)$ failure tests share the exact same $\\text{LMP}$!",
      ],
    },
    {
      id: "me10-s3",
      heading: "10.3 Impact Testing (DBTT) & Residual Stresses (Dieter Ch. 14–15)",
      body: [
        "**Notched-Bar Charpy Impact & DBTT:** Three enemies combine to push steel brittle—**low temperature**, **high strain rate ($\\dot{\\varepsilon}$)**, and a **sharp notch** (creating triaxial tension raising effective yield stress above cleavage stress! Notice **Davidenkov diagram**: $\\sigma_y$ increases sharply at low $T$ / high $\\dot{\\varepsilon}$ until crossing $\\sigma_{\\text{cleavage}}$ right at **DBTT**). **Temper embrittlement** ($\\text{P, Sb, Sn, As}$ segregating at grain boundaries around $450\\text{–}575\\,^\\circ\\text{C}$) and coarse ferrite raise DBTT dangerously; **Ni addition** & grain refinement lower DBTT.\n- **Residual Stresses:** Macroscopic locked stresses (shot peening compressive surface, quenching thermal gradients, welding shrinkage) balance over the volume ($\\int \\sigma\\,dA = 0$) and shift mean fatigue/SCC behavior; measured non-destructively via **X-ray diffraction ($\\sin^2\\psi$ lattice strain shift)** or hole drilling.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me10-ex1",
      title: "Predicting 10-Year Service Rupture Temperature via Larson–Miller Parameter",
      problem:
        "At $180\\text{ MPa}$ turbine stress, a Ni-superalloy blade ruptures in $t_1 = 200\\text{ hours}$ when tested at $927\\,^\\circ\\text{C}$ ($1200\\text{ K}$). Using Larson–Miller constant $C = 20$, find the maximum safe operating temperature ($^\\circ\\text{C}$) for a required design life of $t_2 = 100{,}000\\text{ hours}$ at the same $180\\text{ MPa}$ stress.",
      steps: [
        "Verify Kelvin temperatures and hours carefully: $T_1 = 1200\\text{ K}$, $\\log_{10}(200) = 2.3010$.",
        "Compute constant $\\text{LMP} = 1200(20 + 2.3010) = 1200(22.3010) = 26{,}761$.",
        "At design life $t_2 = 10^5\\text{ h}$, $\\log_{10}(10^5) = 5.0$.",
        "Equate $\\text{LMP}$ at equal stress: $T_2(20 + 5.0) = 26{,}761 \\implies T_2 = 26{,}761 / 25 = 1070.4\\text{ K} = 797.3\\,^\\circ\\text{C}$.",
      ],
      answer: "Maximum blade temperature for $100{,}000\\text{ h}$ life is $1070.4\\text{ K}$ ($797\\,^\\circ\\text{C}$).",
    },
    {
      id: "me10-ex2",
      title: "Why Directionally Solidified & Single-Crystal Turbine Blades Defeat Creep",
      problem:
        "Gas-turbine nickel blades evolved sequentially from **equiaxed polycrystals $\\to$ columnar directionally solidified (DS) $\\to$ single crystal (SX)**. Explain which creep mechanisms each generation eliminated.",
      steps: [
        "**Equiaxed $\\to$ DS (Columnar):** Aligned longitudinal grains remove all **transverse grain boundaries** normal to centrifugal blade pull, stopping intergranular creep cavitation and grain-boundary sliding.",
        "**DS $\\to$ SX (Single Crystal):** Removes *every* grain boundary, eliminating **Coble creep ($d^{-3}$)** completely AND deleting grain-boundary-strengthening dopants ($\\text{B, Zr, C}$) so alloy incipient melting rises by $\\sim 50\\,^\\circ\\text{C}$!",
      ],
      answer: "Removing transverse boundaries (DS) stops cavitation; removing all boundaries (SX) defeats Coble creep & lifts allowable $T$.",
    },
  ],
  checkpoints: [
    {
      id: "me10-q1",
      prompt: "If Coble creep (grain-boundary diffusion control) governs deformation at low stress, increasing grain diameter $d$ by **$2\\times$** decreases steady-state creep rate $\\dot{\\varepsilon}_s$ by a factor of:",
      options: ["$2\\times$", "$4\\times$", "$8\\times$", "$1\\times$ (no effect)"],
      correctIndex: 2,
      explanation: "Because Coble creep obeys $\\dot{\\varepsilon}_s \\propto 1/d^3$, doubling grain size slashes creep rate $2^3 = 8\\times$ ($4\\times$ for Nabarro–Herring $1/d^2$).",
    },
    {
      id: "me10-q2",
      prompt: "Why does adding a sharp **V-notch** to a steel Charpy bar push its Ductile-to-Brittle Transition Temperature (DBTT) **higher** than an unnotched bar?",
      options: [
        "The notch turns ferrite into cementite",
        "Triaxial tensile constraint beneath the notch raises local axial stress required for plastic flow, forcing brittle cleavage at a warmer $T$",
        "The notch decreases strain rate",
        "Notches soften dislocations",
      ],
      correctIndex: 1,
      explanation: "Notch triaxiality ($\\sigma_1 / \\tau_{\\max}$ rises sharply) suppresses shear yielding until brittle cleavage wins at warmer temperatures.",
    },
    {
      id: "me10-q3",
      prompt: "Which non-destructive method directly measures elastic lattice spacing $d_{hkl}$ shifts across tilt angle $\\psi$ to quantify near-surface **residual stresses**?",
      options: [
        "Charpy V-notch test",
        "X-ray diffraction ($\\sin^2\\psi$ technique)",
        "Brinell indentation",
        "Torsion testing",
      ],
      correctIndex: 1,
      explanation: "XRD uses crystal atomic planes as tiny embedded strain gauges via Bragg peak shift $\\Delta(2\\theta)$ vs $\\sin^2\\psi$.",
    },
  ],
};
