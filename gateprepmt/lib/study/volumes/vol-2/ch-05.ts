import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-05",
  number: 5,
  title: "Diffusional Transformations in Solids (Precipitation, Pearlite, Bainite)",
  subtitle:
    "Misfit strain energy ΔGs in solids, homogeneous & heterogeneous nucleation, spinodal decomposition vs. nucleation-and-growth, GP zones, pearlite (Zener–Hillert) and bainite.",
  sourceRefs: ["Porter & Easterling Ch. 5 (§5.1–§5.10)"],
  estimatedMins: 28,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "spinodal GP zones Ostwald pearlite bainite misfit strain",
  sections: [
    {
      id: "pt05-s1",
      heading: "5.1 Nucleation in Solids: Adding Elastic Strain Energy ΔGs",
      body: [
        "Liquid freezes freely inside fluid surroundings without resisting shear; a solid precipitate expanding or contracting inside a rigid crystalline matrix, however, must deform both phases elastically (**volumetric misfit strain energy $\\Delta G_s > 0$** per unit volume). Adding $\\Delta G_s$ opposes chemical driving force $\\Delta G_v$:",
        "$$\\Delta G(r) = -\\frac{4}{3}\\pi r^3(\\Delta G_v - \\Delta G_s) + 4\\pi r^2\\gamma, \\qquad \\Delta G^* = \\frac{16\\pi\\gamma^3}{3(\\Delta G_v - \\Delta G_s)^2}$$",
        "**Nabarro** proved that at fixed volume, $\\Delta G_s$ depends strongly on precipitate shape: **thin discs/plates ($c/a \\ll 1$)** minimize strain energy ($\\Delta G_s \\to 0$ in a soft phase), **needles** sit in between, and **spheres** suffer peak strain energy! Meanwhile **heterogeneous nucleation on dislocations and grain boundaries** reduces $\\Delta G^*$ even further by relieving local dislocation strain energy and boundary energy ($\\Delta G_d$).",
      ],
    },
    {
      id: "pt05-s2",
      heading: "5.2 Age Hardening, Transition Phases & Spinodal Decomposition",
      body: [
        "Why doesn't quenched $\\text{Al–4\\% Cu}$ precipitate equilibrium $\\theta\\;(\\text{CuAl}_2)$ directly at $130\\,^\\circ\\text{C}$? Because $\\theta$ is complex tetragonal and incoherent with FCC Al—its high $\\gamma$ gives an insurmountable nucleation barrier! Instead, the alloy climbs down free energy through **transition phases** possessing progressively lower $\\gamma$ (coherent $\\to$ equilibrium) (**Ostwald step rule**):",
        "$$\\alpha_{\\text{SSSS}} \\longrightarrow \\text{GP Zones (coherent Cu discs)} \\longrightarrow \\theta'' \\longrightarrow \\theta'\\;(\\text{semicoherent}) \\longrightarrow \\theta\\;(\\text{CuAl}_2,\\text{ incoherent})$$",
        "**Spinodal Decomposition (Cahn–Hilliard):** Inside the unstable center of a miscibility gap where **$d^2G/dX^2 < 0$** (**chemical spinodal**), infinitesimal composition ripples immediately **lower** free energy! Zero nucleation barrier ($\\Delta G^* = 0$) exists: phase separation erupts simultaneously everywhere via **uphill diffusion** ($\\tilde{D} < 0$), creating a fine, interconnected **modulated tweed microstructure**.",
      ],
      table: {
        caption: "Table 5.1 — Nucleation & Growth vs. Spinodal Decomposition (Porter & Easterling §5.5)",
        headers: ["Feature", "Nucleation & Growth (Outside Spinodal, $d^2G/dX^2 > 0$)", "Spinodal Decomposition (Inside Spinodal, $d^2G/dX^2 < 0$)"],
        rows: [
          ["**Thermodynamic Barrier $\\Delta G^*$**", "Positive barrier $\\Delta G^* > 0$; requires critical nucleus $r^*$", "**Zero nucleation barrier** ($\\Delta G^* = 0$)"],
          ["**Diffusion Direction**", "Normal **downhill diffusion** ($\\tilde{D} > 0$) into discrete nuclei", "**Uphill diffusion** ($\\tilde{D} < 0$) amplifying wave composition"],
          ["**Interface & Morphology**", "Sharp interface from $t=0$; discrete particles (spheres/plates)", "Diffuse interface sharpening slowly; continuous interconnected 3D network"],
        ],
      },
    },
    {
      id: "pt05-s3",
      heading: "5.3 Eutectoid Transformations: Pearlite vs. Bainite",
      body: [
        "Below $727\\,^\\circ\\text{C}$, austenite transforms cooperatively into **pearlite** ($\\alpha + \\text{Fe}_3\\text{C}$) as carbon partitions sideways over spacing $\\lambda$. Zener–Hillert analysis proves minimum feasible spacing $\\lambda_{\\min} \\propto 1/\\Delta T$ and maximum growth rate $v \\propto (\\Delta T)^2 D_C$, explaining why pearlite spacing refines sharply with greater undercooling.",
        "Below the pearlite nose ($\\sim 250\\text{–}540\\,^\\circ\\text{C}$), substitutional iron diffusion ceases while interstitial carbon still moves. **Bainite** forms instead as laths/plates of supersaturated ferrite that subsequently shed cementite: **upper bainite** ($>350\\,^\\circ\\text{C}$, C partitions out into interlath carbide films) and **lower bainite** ($<350\\,^\\circ\\text{C}$, slow C precipitates fine $\\varepsilon$-carbide/$\\text{Fe}_3\\text{C}$ inside individual ferrite plates at $\\sim 55^\\circ$).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pt05-ex1",
      title: "Parabolic Diffusion-Controlled Growth vs. Interface-Controlled Growth",
      problem:
        "During precipitation at fixed holding temperature, planar thickening of an incoherent plate follows diffusion-controlled kinetics with half-thickness $x = \\alpha_1 \\sqrt{D t}$. If $\\alpha_1 = 0.45$ and $D = 2.0 \\times 10^{-14}\\text{ m}^2/\\text{s}$, compute the thickness $2x$ after $1\\text{ hour}$ ($3600\\text{ s}$) and compare how interface-controlled growth scales with time $t$.",
      steps: [
        "Compute half-thickness: $x = 0.45 \\sqrt{(2.0\\times 10^{-14})(3600)} = 0.45 \\sqrt{7.2\\times 10^{-11}} = 0.45(8.485 \\times 10^{-6}) = 3.82 \\times 10^{-6}\\text{ m} = 3.82\\,\\mu\\text{m}$.",
        "Total plate thickness $2x = 7.64\\,\\mu\\text{m}$.",
        "In contrast, **interface-controlled** growth (such as pearlite colony front or massive transformation) advances at constant speed $v$, so $x = v\\,t$ (linear in $t$ rather than $\\sqrt{t}$!).",
      ],
      answer: "Plate thickness $2x = 7.64\\,\\mu\\text{m}$ after $1\\text{ h}$ ($\\propto t^{1/2}$, vs linear $t$ for interface control).",
    },
    {
      id: "pt05-ex2",
      title: "Locating the Spinodal Composition Boundaries",
      problem:
        "For a symmetric regular solution where $\\Delta G_{\\text{mix}} = \\Omega X(1-X) + RT[X\\ln X + (1-X)\\ln(1-X)]$ with $\\Omega = 20\\text{ kJ/mol}$ at $T = 900\\text{ K}$, find the spinodal compositions where $d^2G/dX^2 = 0$.",
      steps: [
        "Take second derivative with respect to $X$: $\\frac{d^2(\\Delta G_{\\text{mix}})}{dX^2} = -2\\Omega + \\frac{RT}{X(1-X)} = 0$.",
        "Rearrange: $X(1 - X) = \\frac{RT}{2\\Omega} = \\frac{(8.314)(900)}{2(20000)} = \\frac{7482.6}{40000} = 0.1871$.",
        "Solve quadratic $X^2 - X + 0.1871 = 0 \\implies X = \\frac{1 \\pm \\sqrt{1 - 4(0.1871)}}{2} = \\frac{1 \\pm 0.5016}{2}$.",
      ],
      answer: "Spinodal limits lie at $X = 0.249$ and $X = 0.751$.",
    },
  ],
  checkpoints: [
    {
      id: "pt05-q1",
      prompt: "Why do age-hardenable Al–Cu alloys form coherent GP zones first rather than directly nucleating equilibrium $\\text{CuAl}_2$?",
      options: [
        "GP zones have a lower equilibrium solvus temperature",
        "Coherent GP zones possess far lower interfacial energy $\\gamma$, slashing $\\Delta G^*$",
        "Equilibrium $\\text{CuAl}_2$ is lighter than aluminium",
        "Copper diffuses faster toward incoherent interfaces",
      ],
      correctIndex: 1,
      explanation:
        "Because $\\Delta G^* \\propto \\gamma^3$, minimizing interfacial energy with coherent lattice matching makes GP zones nucleate orders of magnitude faster despite lower driving force.",
    },
    {
      id: "pt05-q2",
      prompt: "How does Nabarro's coherent elastic strain energy $\\Delta G_s$ favor plate/disc precipitates over spheres?",
      options: [
        "Spheres have zero volume change",
        "Thin discs/plates allow the surrounding matrix to accommodate misfit largely perpendicularly, minimizing strain energy",
        "Plates minimize total surface-to-volume ratio",
        "Discs suppress dislocation cross-slip",
      ],
      correctIndex: 1,
      explanation:
        "For high-misfit precipitates where $\\Delta G_s$ dominates, thin plates ($c/a \\ll 1$) minimize elastic strain energy even at the cost of extra interfacial area.",
    },
    {
      id: "pt05-q3",
      prompt: "Which feature uniquely identifies spinodal decomposition rather than classical precipitation?",
      options: [
        "Nucleation predominantly at grain-boundary triple junctions",
        "Absence of any nucleation barrier ($\\Delta G^* = 0$) combined with uphill diffusion ($\\tilde{D} < 0$)",
        "Strict need for inoculant particles",
        "Growth exclusively by shear distortion",
      ],
      correctIndex: 1,
      explanation:
        "Inside $d^2G/dX^2 < 0$, small compositional waves grow spontaneously without nucleation via uphill diffusion.",
    },
  ],
};
