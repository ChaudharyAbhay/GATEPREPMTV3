import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-07",
  number: 7,
  title: "Dislocations, Strengthening & Annealing",
  subtitle:
    "Why real metals yield 100× below theoretical shear strength, slip systems, Schmid's law, Hall–Petch & work hardening, and recovery–recrystallization–grain growth.",
  sourceRefs: [
    "Callister Ch. 7 (§7.1–§7.13)",
    "Askeland Essentials Ch. 8",
    "V. Raghavan Ch. 11",
  ],
  estimatedMins: 28,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "Schmid Hall-Petch recrystallization strengthening",
  sections: [
    {
      id: "pm07-s1",
      heading: "7.1 Theoretical Strength vs. Dislocation-Mediated Slip",
      body: [
        "If an entire crystal plane had to slide rigidly over the plane beneath it in a single synchronous jump (Frenkel estimate), the critical shear stress would be $\\tau_{\\text{th}} \\approx G / (2\\pi) \\sim 10\\text{ GPa}$. Real pure annealed copper yields around $1\\text{ MPa}$—roughly **$10^4$ times weaker**.",
        "The reason is **dislocation glide**. Moving a line defect one Burgers vector $\\mathbf{b}$ at a time breaks and re-forms only one row of atomic bonds per step—exactly like advancing a heavy rug by pushing a small ripple rather than dragging the entire carpet simultaneously.",
        "- **Edge dislocation motion:** Dislocation line $\\mathbf{t}$ advances **parallel** to Burgers vector $\\mathbf{b}$ and shear stress $\\tau$.\n- **Screw dislocation motion:** Dislocation line $\\mathbf{t}$ sweeps **perpendicular** to $\\mathbf{b}$ and $\\tau$, yet produces the exact same shear displacement. Because a screw line is parallel to $\\mathbf{b}$, it can easily **cross-slip** onto intersecting crystallographic planes.",
      ],
    },
    {
      id: "pm07-s2",
      heading: "7.2 Slip Systems & Schmid's Law",
      body: [
        "Dislocations glide preferentially on planes of **highest atomic planar density** (largest interplanar spacing $d$, lowest Peierls–Nabarro lattice resistance) and along **closest-packed directions** (shortest $b$, minimizing elastic self-energy $U \\approx \\frac{1}{2}Gb^2$). A slip plane plus an in-plane slip direction define one **slip system**.",
        "When an axial tensile stress $\\sigma$ acts on a single crystal whose slip plane normal makes angle $\\phi$ with the tensile axis and slip direction makes angle $\\lambda$ with the tensile axis, the **resolved shear stress ($\\tau_R$)** on that system is:",
        "$$\\tau_R = \\sigma\\cos\\phi\\cos\\lambda$$",
        "Slip initiates on the system with the largest **Schmid factor** $(\\cos\\phi\\cos\\lambda)$ once $\\tau_R$ reaches the intrinsic **critical resolved shear stress ($\\tau_{\\text{crss}}$)**. Therefore yield stress is lowest ($\\sigma_y = 2\\tau_{\\text{crss}}$) when $\\phi = \\lambda = 45^\\circ$ ($\\cos\\phi\\cos\\lambda = 0.5$), and theoretically infinite if $\\phi = 90^\\circ$ or $\\lambda = 90^\\circ$.",
      ],
      table: {
        caption: "Table 7.1 — Primary Slip Systems in Common Metallic Lattices (Callister Table 7.1)",
        headers: ["Crystal Structure", "Slip Plane", "Slip Direction", "Slip Systems", "Mechanical Consequence"],
        rows: [
          ["**FCC** (Cu, Al, Ni, $\\gamma$-Fe)", "$\\{111\\}$", "$\\langle 1\\bar{1}0\\rangle$", "$4 \\times 3 = 12$", "High ductility down to cryogenic $T$; satisfies von Mises $5$ independent systems"],
          ["**BCC** ($\\alpha$-Fe, W, Mo, Cr)", "$\\{110\\}, \\{211\\}, \\{321\\}$", "$\\langle 111\\rangle$", "$12$ primary ($48$ total)", "Wavy cross-slip; higher Peierls barrier gives strong temperature sensitivity and DBTT"],
          ["**HCP** (Mg, Zn, Ti, Be)", "$(0001)$ basal", "$\\langle 11\\bar{2}0\\rangle$", "$1 \\times 3 = 3$ basal", "Few room-$T$ systems; often relies on mechanical twinning or prismatic slip"],
        ],
      },
    },
    {
      id: "pm07-s3",
      heading: "7.3 Classical Strengthening Mechanisms in Metals",
      body: [
        "Macroscopic yield strength measures **how hard it is for dislocations to move**. Nearly every metallurgical strengthening strategy deliberately places obstacles in the glide plane:",
        "1. **Grain-Size Refinement (Hall–Petch Equation):** Dislocations piling up at an impenetrable grain boundary concentrate stress on the adjacent grain until sources activate across the boundary. Yield strength increases inversely with $\\sqrt{d}$:",
        "$$\\sigma_y = \\sigma_0 + k_y\\,d^{-1/2}$$",
        "2. **Solid-Solution Strengthening:** Undersize or oversize impurity atoms create local compressive/tensile lattice strain fields that interact with dislocation stress fields, pinning glide ($\\Delta\\sigma \\propto c^{1/2}$).\n3. **Strain Hardening (Work Hardening):** Cold plastic deformation multiplies dislocation density from $\\sim 10^{10}\\text{ m}^{-2}$ (annealed) to $\\sim 10^{15}\\text{ m}^{-2}$, causing dislocations to tangle and block each other ($\\tau \\propto Gb\\sqrt{\\rho_d}$), measured by **percent cold work**: $\\%\\text{CW} = \\frac{A_0 - A_d}{A_0}\\times 100$.",
      ],
      diagram: {
        id: "dislocation-hall-petch",
        title: "Interactive Dislocation Pile-Up & Hall–Petch Strengthening Explorer",
        source: "Callister §7.8 / V. Raghavan Ch. 11",
        caption:
          "Inspect how refining grain diameter $d$ raises $\\sigma_y = \\sigma_0 + k_y d^{-1/2}$ while grain-boundary pile-up stress scales with $n \\tau$.",
      },
    },
    {
      id: "pm07-s4",
      heading: "7.4 Annealing: Recovery, Recrystallization & Grain Growth",
      body: [
        "A heavily cold-worked metal stores $1\\text{–}5\\%$ of the mechanical work as internal dislocation strain energy, leaving it strong yet brittle and prone to residual stresses. Heating through three progressive stages restores ductility:",
        "- **Recovery ($T$ low):** Vacancy-assisted climb annihilates opposite-sign edge dislocations into lower-energy subgrain walls (**polygonization**). Internal residual stresses and electrical resistivity drop noticeably, while hardness and strength stay mostly high.\n- **Recrystallization ($T \\ge T_R \\approx 0.3\\text{–}0.5\\,T_m$ in Kelvin):** Strain-free equiaxed new grains nucleate and sweep across the cold-worked matrix, consuming dislocation tangles. Tensile strength drops sharply and ductility surges back. Higher prior $\\%\\text{CW}$ lowers $T_R$ and refines the final recrystallized grain size.\n- **Grain Growth ($T$ high or prolonged soak):** Driven solely by reduction of total **grain boundary area/energy**, larger grains consume smaller grains according to $d^n - d_0^n = Kt$ ($n \\approx 2$ ideally).",
      ],
      note: {
        title: "Hot Working vs. Cold Working Boundary",
        text: "**Hot working** occurs above the **recrystallization temperature $T_R$** so dynamic recrystallization continuously softens the metal during rolling or forging; **cold working** occurs below $T_R$ and permanently accumulates strain hardening.",
      },
    },
  ],
  workedExamples: [
    {
      id: "pm07-ex1",
      title: "Applying Schmid's Law to a Single Crystal",
      problem:
        "A single crystal of BCC iron ($\\tau_{\\text{crss}} = 27.5\\text{ MPa}$) is pulled in tension along an axis oriented at $\\phi = 49^\\circ$ to the $(101)$ slip plane normal and $\\lambda = 44^\\circ$ to the $[\\bar{1}11]$ slip direction. Calculate the tensile stress $\\sigma_y$ required to initiate slip.",
      steps: [
        "Verify that $(101) \\perp [\\bar{1}11]$: dot product $1(-1) + 0(1) + 1(1) = 0$ (valid slip system).",
        "Compute the Schmid factor: $\\cos(49^\\circ)\\cos(44^\\circ) = (0.6561)(0.7193) = 0.4720$.",
        "Apply Schmid's law: $\\sigma_y = \\frac{\\tau_{\\text{crss}}}{\\cos\\phi\\cos\\lambda} = \\frac{27.5}{0.4720} = 58.26\\text{ MPa}$.",
      ],
      answer: "$\\sigma_y = 58.3\\text{ MPa}$.",
    },
    {
      id: "pm07-ex2",
      title: "Predicting Yield Strength via the Hall–Petch Equation",
      problem:
        "A brass alloy has yield strength $\\sigma_y = 140\\text{ MPa}$ at average grain diameter $d = 50\\,\\mu\\text{m}$ and $\\sigma_y = 200\\text{ MPa}$ at $d = 12.5\\,\\mu\\text{m}$. Predict its yield strength when grain-refined to $d = 4.0\\,\\mu\\text{m}$.",
      steps: [
        "Notice $d^{-1/2}$ values (in $\\text{mm}^{-1/2}$ or $\\mu\\text{m}^{-1/2}$ consistently): at $50\\,\\mu\\text{m}$, $d_1^{-1/2} = 0.1414\\,\\mu\\text{m}^{-1/2}$; at $12.5\\,\\mu\\text{m}$, $d_2^{-1/2} = 0.2828\\,\\mu\\text{m}^{-1/2}$.",
        "Take difference: $200 - 140 = k_y(0.2828 - 0.1414) \\Rightarrow k_y = \\frac{60}{0.1414} = 424.3\\text{ MPa}\\cdot\\mu\\text{m}^{1/2}$.",
        "Find friction stress $\\sigma_0$: $\\sigma_0 = 140 - 424.3(0.1414) = 80\\text{ MPa}$.",
        "Evaluate at $d_3 = 4.0\\,\\mu\\text{m}$ ($d_3^{-1/2} = 0.50\\,\\mu\\text{m}^{-1/2}$): $\\sigma_y = 80 + 424.3(0.50) = 292.1\\text{ MPa}$.",
      ],
      answer: "$\\sigma_y = 292\\text{ MPa}$.",
    },
  ],
  checkpoints: [
    {
      id: "pm07-q1",
      prompt: "Which statement correctly distinguishes grain-size refinement from solid-solution and cold-work strengthening?",
      options: [
        "Grain refinement reduces toughness whereas cold work raises ductility",
        "Grain refinement simultaneously increases both strength and low-temperature toughness",
        "Solid-solution alloying works only at $T > 0.5 T_m$",
        "Hall–Petch strengthening breaks down below $1\\text{ mm}$ grain diameter",
      ],
      correctIndex: 1,
      explanation:
        "Grain boundaries block both dislocation glide (raising $\\sigma_y$) and cleavage crack propagation across misoriented grains (lowering DBTT and raising toughness).",
    },
    {
      id: "pm07-q2",
      prompt: "During which annealing stage does the greatest drop in strength and rise in ductility occur?",
      options: ["Recovery", "Recrystallization", "Normal grain growth", "Polygonization"],
      correctIndex: 1,
      explanation:
        "Recrystallization replaces the dense deformed dislocation network with fresh, strain-free equiaxed grains.",
    },
    {
      id: "pm07-q3",
      prompt: "If a single crystal is loaded strictly parallel to its slip plane normal ($\\phi = 0^\\circ, \\lambda = 90^\\circ$), the resolved shear stress is:",
      options: ["Equal to $\\sigma$", "Equal to $\\sigma/2$", "Zero", "Equal to $\\sigma/\\sqrt{2}$"],
      correctIndex: 2,
      explanation:
        "$\\tau_R = \\sigma\\cos(0^\\circ)\\cos(90^\\circ) = 0$: uniaxial stress perpendicular to a plane puts zero shear traction in that plane.",
    },
  ],
};
