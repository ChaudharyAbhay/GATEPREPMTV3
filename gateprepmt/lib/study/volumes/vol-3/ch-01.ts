import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-01",
  number: 1,
  title: "Introduction, Systems, Temperature & Kinetic Foundations",
  subtitle:
    "Open/closed/isolated systems, state vs. path functions, zeroth law of thermodynamics, ideal-gas kinetic pressure, and intensive vs. extensive properties.",
  sourceRefs: [
    "Gaskell Ch. 1 (§1.1–§1.8)",
    "Blundell & Blundell Ch. 1–6",
  ],
  estimatedMins: 20,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "state function intensive extensive ideal gas kinetic theory",
  sections: [
    {
      id: "th01-s1",
      heading: "1.1 Thermodynamic Systems, Surroundings & Equilibrium",
      body: [
        "Every metallurgical problem starts by drawing an imaginary boundary separating our **system** (say, a ladle of molten steel or a gas mixture inside a heat-treating retort) from its **surroundings**:",
        "- **Isolated System:** Exchanges neither mass nor energy (neither heat nor work) with surroundings.\n- **Closed System:** Exchanges energy (heat $q$ or work $w$) across its boundary, but zero mass crosses.\n- **Open System (Control Volume):** Exchanges both mass and energy across boundaries (e.g., an operating blast furnace or continuous casting mold).",
        "If no property of an isolated system varies with time once constraints stabilize, it stands in **thermodynamic equilibrium**—simultaneously satisfying **thermal equilibrium** (uniform temperature $T$), **mechanical equilibrium** (balanced pressure $P$), and **chemical equilibrium** (balanced chemical potential $\\mu_i$).",
      ],
    },
    {
      id: "th01-s2",
      heading: "1.2 State Variables, Exact Differentials & the Zeroth Law",
      body: [
        "**State Functions ($P, V, T, U, H, S, G$):** Depend *solely* on the equilibrium state, independent of the heating/cooling path taken to get there. Mathematically their differential $dZ$ is an **exact differential**, meaning $\\oint dZ = 0$ around any closed cycle.\n**Path Functions ($q, w$):** Heat and work exist only while energy is crossing a boundary; integrating $\\int \\delta w$ depends on whether compression occurred isothermally or adiabatically.",
        "Thermodynamic variables split cleanly into **Extensive properties** ($V, U, H, S, n$—scale linearly with mass/moles) and **Intensive properties** ($T, P, \\rho$, molar volume $\\bar{V} = V/n$—independent of sample size). Dividing any two extensive properties produces an intensive ratio.",
        "**Zeroth Law of Thermodynamics:** If body $A$ is in thermal equilibrium with $B$, and $B$ with $C$, then $A$ and $C$ sit at the same **temperature $T$**—justifying thermometers and the absolute Kelvin scale ($T\\text{ (K)} = t\\,(^\\circ\\text{C}) + 273.15$).",
      ],
    },
    {
      id: "th01-s3",
      heading: "1.3 Microscopic Roots: Kinetic Theory of Gases",
      body: [
        "Blundell connects macroscopic pressure and temperature cleanly to bouncing gas molecules of mass $m$ inside volume $V$ with number density $n = N/V$. Averaging momentum impulse over wall collisions derives the kinetic pressure relation:",
        "$$P = \\frac{1}{3} n m \\langle v^2 \\rangle \\qquad \\Longrightarrow \\qquad \\frac{1}{2}m\\langle v^2\\rangle = \\frac{3}{2} k_B T$$",
        "Notice what absolute temperature actually is: **$T$ is a direct measure of average translational kinetic energy per molecule!** At any fixed $T$, lighter molecules ($\\text{H}_2$) travel far faster than heavier molecules ($\\text{O}_2$ or $\\text{CO}_2$): $v_{\\text{rms}} = \\sqrt{3RT/M}$. Comparing $PV = nRT$ with real gas repulsion/attraction gives van der Waals' correction $\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th01-ex1",
      title: "Identifying State vs. Path Quantities & RMS Speed of Reducing Gases",
      problem:
        "Compare the root-mean-square speed $v_{\\text{rms}}$ of $\\text{H}_2$ ($M = 2.016\\text{ g/mol}$) vs. $\\text{CO}$ ($M = 28.01\\text{ g/mol}$) inside a direct-reduction shaft furnace at $900\\,^\\circ\\text{C}$ ($1173\\text{ K}$).",
      steps: [
        "Convert molar mass strictly to **kg/mol** for SI speed ($\\text{m/s}$): $M_{\\text{H}_2} = 2.016 \\times 10^{-3}\\text{ kg/mol}$, $M_{\\text{CO}} = 28.01 \\times 10^{-3}\\text{ kg/mol}$.",
        "Apply $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ with $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$:",
        "$v_{\\text{rms}}(\\text{H}_2) = \\sqrt{\\frac{3(8.314)(1173)}{2.016\\times 10^{-3}}} = \\sqrt{1.451 \\times 10^7} = 3809\\text{ m/s}$.",
        "$v_{\\text{rms}}(\\text{CO}) = 3809 \\sqrt{2.016/28.01} = 1022\\text{ m/s}$ ($\\text{H}_2$ moves $3.73\\times$ faster, aiding fast pellet reduction!).",
      ],
      answer: "$v_{\\text{rms}}(\\text{H}_2) = 3809\\text{ m/s}$, $v_{\\text{rms}}(\\text{CO}) = 1022\\text{ m/s}$.",
    },
    {
      id: "th01-ex2",
      title: "Testing an Exact Differential via Euler Reciprocity",
      problem:
        "Given the gas differential $dP = \\frac{RT}{V - b}\\frac{dT}{T} - \\frac{RT}{(V - b)^2}\\,dV$, verify whether pressure $P(T, V)$ satisfies Euler's exactness criterion $\\left(\\frac{\\partial M}{\\partial V}\\right)_T = \\left(\\frac{\\partial N}{\\partial T}\\right)_V$.",
      steps: [
        "Here $M = (\\partial P/\\partial T)_V = \\frac{R}{V - b}$ and $N = (\\partial P/\\partial V)_T = -\\frac{RT}{(V - b)^2}$.",
        "Differentiate $M$ with respect to $V$: $(\\partial M/\\partial V)_T = -\\frac{R}{(V - b)^2}$.",
        "Differentiate $N$ with respect to $T$: $(\\partial N/\\partial T)_V = -\\frac{R}{(V - b)^2}$. They match identically!",
      ],
      answer: "Yes — $(\\partial M/\\partial V)_T = (\\partial N/\\partial T)_V$, confirming $P$ is a genuine state function.",
    },
  ],
  checkpoints: [
    {
      id: "th01-q1",
      prompt: "Which of the following is an **extensive** thermodynamic property?",
      options: ["Temperature $T$", "Molar enthalpy $\\bar{H}$", "Total entropy $S$", "Density $\\rho$"],
      correctIndex: 2,
      explanation:
        "Total entropy $S$ doubles when system size doubles; $T$, $\\rho$, and molar quantities ($\\bar{H} = H/n$) are intensive.",
    },
    {
      id: "th01-q2",
      prompt: "If a gas undergoes a reversible isothermal cycle returning to its exact starting pressure and volume, what is guaranteed to be zero?",
      options: [
        "Net heat $q$ absorbed",
        "Net work $w$ done",
        "$\\oint dU$ and $\\oint dH$",
        "Entropy change of surroundings",
      ],
      correctIndex: 2,
      explanation:
        "State functions ($U, H, V, P, S$) have zero net change over any closed cycle, whereas path functions ($q$ and $w$) need not vanish.",
    },
    {
      id: "th01-q3",
      prompt: "Why does $\\text{H}_2$ diffuse and penetrate porous iron ore pellets roughly $3.7\\times$ faster than $\\text{CO}$ at $900\\,^\\circ\\text{C}$?",
      options: [
        "$\\text{H}_2$ carries lower enthalpy",
        "At equal $T$, both gases share mean translational energy $\\frac{1}{2}m\\langle v^2\\rangle$, so lighter $\\text{H}_2$ moves with higher molecular speed $\\propto M^{-1/2}$",
        "$\\text{H}_2$ has stronger van der Waals attraction",
        "$\\text{CO}$ cannot dissolve into oxides",
      ],
      correctIndex: 1,
      explanation:
        "Graham/kinetic theory gives $v_{\\text{rms}} \\propto M^{-1/2}$; $\\sqrt{28/2} \\approx 3.74$.",
    },
  ],
};
