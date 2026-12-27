import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-00",
  number: 0,
  partLabel: "Foundations",
  title: "What are Transport Phenomena? Molecular Fluxes & Conservation",
  subtitle:
    "The unified analogy uniting momentum (Newton), heat (Fourier), and mass (Fick) transport across molecular, microscopic shell, and macroscopic control-volume levels.",
  sourceRefs: [
    "Bird, Stewart, Lightfoot & Klingenberg Ch. 0 (§0.1–§0.5)",
    "Blundell & Blundell Ch. 8–9",
  ],
  estimatedMins: 18,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "momentum heat mass analogy diffusivity Prandtl Schmidt Lewis",
  sections: [
    {
      id: "tp00-s1",
      heading: "0.1 One Mathematical Framework for Three Metallurgical Rates",
      body: [
        "Thermodynamics predicts *whether* iron ore reduces to iron; **Transport Phenomena** predicts *how many tonnes per hour* an industrial blast furnace, ladle degasser, or heat-treatment quench tank actually delivers! **Bird, Stewart & Lightfoot** unified three seemingly distinct physical processes—fluid flow, heat flow, and solute diffusion—by showing all three obey the **exact same molecular flux structure**:",
        "$$\\text{Flux} = -(\\text{Diffusivity}) \\times \\frac{\\partial(\\text{Concentration of transported property})}{\\partial x}$$",
      ],
      table: {
        caption: "Table 0.1 — The Grand Unifying Analogy of Molecular Transport (Bird Ch. 0 & Summary)",
        headers: ["Phenomenon", "Governing Law", "Flux Quantity", "Transported Concentration", "Molecular Diffusivity ($\\text{m}^2/\\text{s}$)"],
        rows: [
          ["**Momentum**", "Newton's Law ($\\tau_{yx} = -\\nu\\frac{d(\\rho v_x)}{dy}$)", "Shear stress $\\tau_{yx}$ ($\\text{N/m}^2$)", "$\\rho v_x$ ($\\text{kg/(m}^2\\cdot\\text{s)}$)", "Kinematic viscosity $\\nu = \\mu / \\rho$"],
          ["**Heat (Energy)**", "Fourier's Law ($q_y = -\\alpha\\frac{d(\\rho C_p T)}{dy}$)", "Heat flux $q_y$ ($\\text{W/m}^2$)", "$\\rho C_p T$ ($\\text{J/m}^3$)", "Thermal diffusivity $\\alpha = k / (\\rho C_p)$"],
          ["**Mass**", "Fick's First Law ($J_{Ay} = -D_{AB}\\frac{dC_A}{dy}$)", "Molar flux $J_{Ay}$ ($\\text{mol/(m}^2\\cdot\\text{s)}$)", "$C_A$ ($\\text{mol/m}^3$)", "Mass diffusivity $D_{AB}$"],
        ],
      },
    },
    {
      id: "tp00-s2",
      heading: "0.2 Three Levels of Analysis & Dimensionless Diffusivity Ratios",
      body: [
        "Bird emphasizes three nested scales used throughout this volume: **(1) Molecular level** (mean free path collisions yielding $\\nu, \\alpha, D_{AB}$), **(2) Microscopic shell balance level** (differential balance across an infinitesimal $\\Delta x$ fluid element deriving $v(r), T(r), C(x)$ profiles), and **(3) Macroscopic level** (engineering input–output tank/pipe equations).",
        "Comparing the three molecular diffusivities—all sharing identical units of **$\\text{m}^2/\\text{s}$**!—yields the three classic **diffusivity ratios**:",
        "- **Prandtl number:** $\\text{Pr} = \\frac{\\nu}{\\alpha} = \\frac{C_p\\mu}{k}$ (momentum vs. thermal boundary thickness; tiny $\\sim 0.01$ in liquid metals where electrons conduct heat rapidly, $\\sim 0.7$ in gases, $\\gg 1$ in quenching oils).\n- **Schmidt number:** $\\text{Sc} = \\frac{\\nu}{D_{AB}} = \\frac{\\mu}{\\rho D_{AB}}$ (momentum vs. mass boundary thickness; $\\sim 1$ in gases, $\\sim 100\\text{–}1000$ in liquid slags/water).\n- **Lewis number:** $\\text{Le} = \\frac{\\alpha}{D_{AB}} = \\frac{\\text{Sc}}{\\text{Pr}}$ (thermal vs. mass diffusivity).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp00-ex1",
      title: "Prandtl Number Contrasts: Liquid Sodium vs. Quenching Oil",
      problem:
        "Calculate the Prandtl number $\\text{Pr} = C_p\\mu/k$ of liquid sodium at $400\\,^\\circ\\text{C}$ ($\\mu = 2.8\\times 10^{-4}\\text{ Pa}\\cdot\\text{s},\\; C_p = 1280\\text{ J/(kg}\\cdot\\text{K)},\\; k = 71\\text{ W/(m}\\cdot\\text{K)}$) versus mineral quench oil ($\\mu = 0.040,\\; C_p = 1900,\\; k = 0.14$).",
      steps: [
        "For liquid sodium: $\\text{Pr}_{\\text{Na}} = \\frac{(1280)(2.8\\times 10^{-4})}{71} = 0.00505 \\ll 1$ (thermal boundary layer explodes vastly thicker than velocity boundary layer!).",
        "For quench oil: $\\text{Pr}_{\\text{oil}} = \\frac{(1900)(0.040)}{0.14} = 542.9 \\gg 1$ (momentum diffuses $>500\\times$ faster than heat!).",
      ],
      answer: "$\\text{Pr}_{\\text{Na}} = 0.0051$ vs. $\\text{Pr}_{\\text{oil}} = 543$.",
    },
    {
      id: "tp00-ex2",
      title: "Computing Kinetic-Theory Diffusivity Scale in Furnace Gas",
      problem:
        "In kinetic theory of dilute gases (Blundell Ch. 8–9), mean free path $\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$ and $\\nu \\approx \\alpha \\approx D_{AB} \\approx \\frac{1}{3}\\bar{v}\\lambda$. If gas pressure doubles at constant $T$, how do $\\lambda$ and kinematic viscosity $\\nu$ change?",
      steps: [
        "At constant $T$, mean molecular speed $\\bar{v}$ is independent of pressure, while number density $n = P/(k_B T)$ doubles, halving mean free path $\\lambda \\propto 1/P$.",
        "Dynamic viscosity $\\mu = \\rho \\nu \\approx \\frac{1}{3} n m \\bar{v} \\lambda$: since $n \\propto P$ and $\\lambda \\propto 1/P$, $P$ cancels! Dynamic viscosity $\\mu$ is **independent of pressure**, whereas kinematic viscosity $\\nu = \\mu / \\rho \\propto 1/P$ halves!",
      ],
      answer: "$\\lambda$ and $\\nu$ halve, while dynamic viscosity $\\mu$ stays independent of pressure.",
    },
  ],
  checkpoints: [
    {
      id: "tp00-q1",
      prompt: "Why do liquid metals possess extraordinarily tiny Prandtl numbers ($\\text{Pr} \\sim 0.005\\text{–}0.02$) compared to air ($\\text{Pr} \\approx 0.7$) and water ($\\text{Pr} \\approx 7$)?",
      options: [
        "Liquid metals have very high viscosity $\\nu$",
        "Delocalized conduction electrons give huge thermal diffusivity $\\alpha \\gg \\nu$",
        "Liquid metals have zero heat capacity",
        "Convection cannot occur in liquid metals",
      ],
      correctIndex: 1,
      explanation: "Because $\\text{Pr} = \\nu / \\alpha$, high electronic thermal conductivity $k$ boosts $\\alpha$ far above $\\nu$.",
    },
    {
      id: "tp00-q2",
      prompt: "All three molecular transport diffusivities ($\\nu$, $\\alpha$, $D_{AB}$) share which SI unit?",
      options: ["$\\text{Pa}\\cdot\\text{s}$", "$\\text{W/(m}\\cdot\\text{K)}$", "$\\text{m}^2/\\text{s}$", "$\\text{kg/(m}\\cdot\\text{s)}$"],
      correctIndex: 2,
      explanation: "Kinematic viscosity $\\nu$, thermal diffusivity $\\alpha$, and mass diffusivity $D_{AB}$ all have dimensions $[L^2 T^{-1}] = \\text{m}^2/\\text{s}$.",
    },
    {
      id: "tp00-q3",
      prompt: "If Lewis number $\\text{Le} = \\alpha / D_{AB} = 1$, what two dimensionless groups are necessarily equal?",
      options: [
        "Reynolds and Nusselt",
        "Schmidt and Prandtl ($\\text{Sc} = \\text{Pr}$)",
        "Biot and Fourier",
        "Grashof and Peclet",
      ],
      correctIndex: 1,
      explanation: "Since $\\text{Le} = \\text{Sc} / \\text{Pr} = (\\nu/D_{AB})/(\\nu/\\alpha)$, $\\text{Le} = 1 \\implies \\text{Sc} = \\text{Pr}$.",
    },
  ],
};
