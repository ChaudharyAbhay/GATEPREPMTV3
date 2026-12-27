import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-10",
  number: 10,
  title: "Phase Transformations, TTT/CCT & Heat Treatment",
  subtitle:
    "JMAK transformation kinetics, Avrami exponent, isothermal TTT & continuous-cooling CCT diagrams of steels, pearlite vs. bainite vs. martensite, and tempering.",
  sourceRefs: [
    "Callister Ch. 10 (§10.1–§10.9)",
    "Askeland Essentials Ch. 12–13",
    "V. Raghavan Ch. 9",
  ],
  estimatedMins: 28,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "TTT CCT Avrami martensite pearlite bainite temper",
  sections: [
    {
      id: "pm10-s1",
      heading: "10.1 Thermodynamics Tells What Wants to Happen; Kinetics Tells How Fast",
      body: [
        "An equilibrium phase diagram assumes infinitely slow cooling—useful for predicting final destinations, useless when quenching steel in oil or water. **Kinetics** answers *how fast* a transformation advances as a function of time $t$ and undercooling $\\Delta T = T_{\\text{eq}} - T$.",
        "Diffusional solid-state transformations occur by **nucleation** (birth of tiny stable embryos above critical radius $r^*$, rate $\\dot{N}$) followed by **growth** (long-range atomic diffusion, velocity $G$). Under isothermal holding, transformed fraction $y(t)$ traces a classic sigmoidal S-curve described by the **Johnson–Mehl–Avrami–Kolmogorov (JMAK / Avrami)** equation:",
        "$$y(t) = 1 - \\exp(-k\\,t^n), \\qquad \\text{transformation rate } r = \\frac{1}{t_{0.5}}$$",
        "Here $k$ depends strongly on temperature, and the **Avrami exponent $n$** (typically $1\\text{–}4$) reflects nucleation mechanism and growth dimensionality (e.g., $n = 4$ for constant 3D nucleation + interface-controlled growth; $n = 1\\text{–}2$ for site-saturated plate/needle thickening).",
        "Notice why **TTT curves are C-shaped**: just below $T_e$ (small $\\Delta T$), nucleation driving force is tiny so reaction is slow; far below $T_e$ (very cold $T$), diffusion slows exponentially ($D \\propto e^{-Q/RT}$) so reaction freezes again! Maximum rate occurs at the **nose** of the C-curve.",
      ],
    },
    {
      id: "pm10-s2",
      heading: "10.2 Isothermal (TTT) Diagrams for Eutectoid Steel",
      body: [
        "Taking small samples of austenitized $0.76\\text{ wt\\% C}$ steel above $727\\,^\\circ\\text{C}$, quenching rapidly into molten salt baths at various constant sub-eutectoid temperatures, and tracking $1\\%$ start and $99\\%$ finish builds the **TTT (Time–Temperature–Transformation)** diagram:",
        "- **Coarse vs. Fine Pearlite ($\\sim 540\\text{–}727\\,^\\circ\\text{C}$):** High $T$ yields high carbon diffusivity and slow nucleation $\\Rightarrow$ thick soft lamellae (**coarse pearlite**). Near the nose ($\\sim 550\\,^\\circ\\text{C}$), nucleation dominates over diffusion $\\Rightarrow$ ultrafine strong lamellae (**fine pearlite**).\n- **Upper & Lower Bainite ($\\sim 215\\text{–}540\\,^\\circ\\text{C}$):** Below the nose, diffusion becomes too sluggish for lamellar pearlite; acicular **ferrite laths + discrete $\\text{Fe}_3\\text{C}$ carbides** form instead (**upper bainite**: feathery carbides between laths; **lower bainite**: finer plates with carbides inside ferrite laths—tougher & stronger).\n- **Martensite ($M_s \\approx 215\\,^\\circ\\text{C} \\to M_f$):** When cooled faster than the **critical cooling rate** bypassing the nose, carbon gets trapped instantaneously by a diffusionless shear distortion transforming FCC $\\gamma$ into supersaturated **BCT martensite**.",
      ],
      diagram: {
        id: "ttt-cct",
        title: "Interactive Steel TTT / CCT & Heat-Treatment Curve Explorer",
        source: "Callister Ch. 10 / Askeland Ch. 13",
        caption:
          "Compare isothermal holding paths against continuous cooling paths (anneal, normalize, oil/water quench, austemper, martemper) relative to the pearlite nose and $M_s$–$M_f$ band.",
      },
    },
    {
      id: "pm10-s3",
      heading: "10.3 Martensitic Characteristics & CCT Shifts",
      body: [
        "Because martensite forms via cooperative **athermal shear** rather than thermally activated carbon diffusion:",
        "1. Reaction fraction depends primarily on **temperature below $M_s$**, NOT time (**Koistinen–Marburger relation**: $f_M = 1 - \\exp[-\\alpha(M_s - T)]$, $\\alpha \\approx 0.011\\text{ K}^{-1}$).\n2. Increasing carbon or alloying additions ($\\text{Mn, Ni, Cr, Mo}$) shifts the pearlite nose **rightward** (boosting **hardenability**) and lowers **$M_s$ and $M_f$**. High-carbon/alloy steels can have $M_f < 25\\,^\\circ\\text{C}$, leaving **retained austenite** unless subzero treated.\n3. In industrial **CCT (Continuous Cooling Transformation)** diagrams, because the sample spends partial time at high $T$ before reaching each lower temperature, transformation start/finish curves shift slightly **down and to the right** compared with isothermal TTT curves.",
      ],
    },
    {
      id: "pm10-s4",
      heading: "10.4 Tempered Martensite, Austempering & Martempering",
      body: [
        "As-quenched high-carbon BCT martensite is glass-hard yet dangerously brittle due to extreme tetragonality ($c/a > 1$) and quenching residual stresses. Reheating below $A_1$ ($250\\text{–}650\\,^\\circ\\text{C}$, **tempering**) allows short-range carbon diffusion to relax the BCT lattice into BCC ferrite containing tiny spheroidal carbide particles (**tempered martensite**), sacrificing a small fraction of hardness for dramatic toughness gain.",
        "- **Martempering (Marquenching):** Quench to just above $M_s$, hold briefly to equalize center-to-surface temperature, then air-cool through $M_s\\text{–}M_f$ to prevent quench cracking/distortion before tempering.\n- **Austempering:** Quench rapidly to $300\\text{–}400\\,^\\circ\\text{C}$ (below nose, above $M_s$) and hold isothermally until $100\\%$ **bainite** forms—achieving high toughness with zero subsequent tempering needed.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm10-ex1",
      title: "Determining Avrami Constants n and k from Kinetic Data",
      problem:
        "During isothermal recrystallization of copper at $135\\,^\\circ\\text{C}$, the transformed volume fraction reaches $y = 0.25$ at $t = 20\\text{ min}$ and $y = 0.85$ at $t = 40\\text{ min}$. Calculate the Avrami exponent $n$, rate constant $k$, and the half-time $t_{0.5}$.",
      steps: [
        "Linearize $y = 1 - \\exp(-kt^n)$ by taking double natural logarithms:",
        "$$\\ln\\left[\\ln\\left(\\frac{1}{1 - y}\\right)\\right] = \\ln k + n\\ln t$$",
        "At $t_1 = 20\\text{ min}$: $\\ln[\\ln(1/0.75)] = \\ln(0.2877) = -1.246$.",
        "At $t_2 = 40\\text{ min}$: $\\ln[\\ln(1/0.15)] = \\ln(1.8971) = +0.6403$.",
        "Slope gives $n$: $n = \\frac{0.6403 - (-1.246)}{\\ln(40/20)} = \\frac{1.8863}{0.6931} = 2.72$.",
        "Find $k$: $k = \\frac{-\\ln(1 - 0.25)}{20^{2.72}} = \\frac{0.2877}{3442.8} = 8.36 \\times 10^{-5}\\text{ min}^{-2.72}$.",
        "Half-time $t_{0.5}$: $t_{0.5} = \\left(\\frac{\\ln 2}{8.36 \\times 10^{-5}}\\right)^{1/2.72} = (8291)^{0.3676} = 27.6\\text{ min}$.",
      ],
      answer: "$n = 2.72$, $k = 8.36 \\times 10^{-5}\\text{ min}^{-2.72}$, $t_{0.5} = 27.6\\text{ min}$.",
    },
    {
      id: "pm10-ex2",
      title: "Retained Austenite Using Koistinen–Marburger Relation",
      problem:
        "A high-carbon tool steel has $M_s = 150\\,^\\circ\\text{C}$. If quenched into oil at $25\\,^\\circ\\text{C}$, estimate the volume fraction of martensite formed and retained austenite left.",
      steps: [
        "Compute undercooling below $M_s$: $M_s - T = 150 - 25 = 125\\text{ K}$.",
        "Apply Koistinen–Marburger with $\\alpha = 0.011\\text{ K}^{-1}$:",
        "$$f_M = 1 - \\exp(-0.011 \\times 125) = 1 - \\exp(-1.375) = 1 - 0.253 = 0.747$$",
        "Retained austenite fraction: $f_\\gamma = 1 - f_M = 0.253 = 25.3\\%$.",
      ],
      answer: "$74.7\\%$ martensite and $25.3\\%$ retained austenite at $25\\,^\\circ\\text{C}$.",
    },
  ],
  checkpoints: [
    {
      id: "pm10-q1",
      prompt: "Adding alloying elements (Cr, Mo, Ni, Mn) shifts the pearlite nose on a steel TTT diagram to the right. How does this affect hardenability?",
      options: [
        "Decreases hardenability by raising critical cooling rate",
        "Increases hardenability by lowering the critical cooling rate needed to form martensite",
        "Raises $M_s$ above $727\\,^\\circ\\text{C}$",
        "Converts BCT martensite directly into pearlite",
      ],
      correctIndex: 1,
      explanation:
        "Retarding the diffusional pearlite/bainite noses lowers the critical cooling rate so thicker sections can harden all the way to martensite even in slower oil or air quenches.",
    },
    {
      id: "pm10-q2",
      prompt: "If a transformation follows $y = 1 - e^{-kt^3}$ and takes $10\\text{ s}$ to reach $50\\%$ completion, how does temperature affect $k$ near the TTT nose?",
      options: [
        "$k$ is minimized at the nose",
        "$k$ peaks at the nose where combined nucleation and growth rate is fastest",
        "$k$ depends only on pressure",
        "$k$ equals $1$ at every temperature",
      ],
      correctIndex: 1,
      explanation:
        "Because $t_{0.5} = (\\ln 2 / k)^{1/n}$, shortest transformation time at the TTT nose corresponds to maximum rate constant $k$.",
    },
    {
      id: "pm10-q3",
      prompt: "Which steel microstructure offers the best combination of strength and impact toughness via spheroidal carbides dispersed in a ferrite matrix?",
      options: [
        "Coarse furnace-cooled pearlite",
        "As-quenched untempered BCT martensite",
        "Tempered martensite",
        "Ledeburite",
      ],
      correctIndex: 2,
      explanation:
        "Tempered martensite relieves BCT lattice tetragonality and precipitates fine spherical carbides within tough BCC ferrite laths.",
    },
  ],
};
