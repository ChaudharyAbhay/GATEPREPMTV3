import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-07",
  number: 7,
  title: "Transient Heat Conduction (Biot & Fourier) & Heat Groups",
  partLabel: "Part II · Energy Transport",
  subtitle:
    "Unsteady energy equation, Biot number Bi = hLc/k lumped-capacitance criterion (Bi < 0.1), exponential cooling curve, Fourier number Fo, and semi-infinite Heisler/erf solutions.",
  sourceRefs: [
    "Bird et al. Ch. 11 & Ch. 13",
    "Blundell & Blundell Ch. 10",
  ],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Biot number Fourier number lumped capacitance transient quenching",
  sections: [
    {
      id: "tp07-s1",
      heading: "7.1 When Can You Assume a Quenched Part Has Uniform Temperature? (Biot Number)",
      body: [
        "Drop a glowing steel billet or hot copper sphere at temperature $T_i$ into a cold quench tank at $T_\\infty$ with convective heat-transfer coefficient $h$. Heat faces two barriers in series: **(1) Internal conduction resistance ($L_c/k$)** reaching from core to surface, and **(2) External convective resistance ($1/h$)** jumping from surface into liquid.",
        "Taking the ratio of internal conduction resistance to external convective resistance defines the dimensionless **Biot Number ($\\text{Bi}$)** (using characteristic length $L_c = V / A_s$):",
        "$$\\text{Bi} = \\frac{R_{\\text{cond}}}{R_{\\text{conv}}} = \\frac{h\\, L_c}{k_{\\text{solid}}} \\qquad (L_c = V/A_s:\\; \\tfrac{R}{3}\\text{ sphere},\\; \\tfrac{R}{2}\\text{ long cylinder},\\; \\text{half-thickness } L\\text{ plate})$$",
        "- **$\\text{Bi} < 0.1$ (Lumped Capacitance Valid!):** Internal conduction is $>10\\times$ faster than surface heat removal, so the entire billet stays within $\\sim 5\\%$ uniform temperature $T(t)$ (**copper/Al billets in air!**).\n- **$\\text{Bi} > 0.1$:** Steep spatial temperature gradients form between fast-cooling skin and hot core (**steel thick bars in agitated water quench—driving residual thermal stresses & martensite gradients!**).",
      ],
      diagram: {
        id: "biot-lumped-heat",
        title: "Interactive Biot Number & Quenching Cooling-Curve Lab",
        source: "Bird Ch. 10–11 / Blundell Ch. 10",
        caption:
          "Compare cooling $T(t)$ for high-$k$ small Biot billets versus thick low-$k$ components where surface-to-core gradients dictate $\\text{Bi}$.",
      },
    },
    {
      id: "tp07-s2",
      heading: "7.2 Exponential Lumped Cooling Law & Fourier Number Fo",
      body: [
        "When $\\text{Bi} < 0.1$, equating rate of internal energy drop $-\\rho V C_p (dT/dt)$ to surface convection $h A_s (T - T_\\infty)$ integrates directly to:",
        "$$\\frac{T(t) - T_\\infty}{T_i - T_\\infty} = \\exp\\left(-\\frac{h A_s}{\\rho V C_p}\\, t\\right) = \\exp(-\\text{Bi}\\cdot\\text{Fo})$$",
        "where **Fourier number ($\\text{Fo} = \\alpha t / L_c^2$)** is dimensionless diffusion time comparing elapsed time $t$ against characteristic thermal diffusion timescale $L_c^2 / \\alpha$.",
        "Wait—for thick slabs ($\\text{Bi} \\gg 1$) heated/cooled briefly (**semi-infinite solid**, $\\text{Fo} < 0.1$), surface temperature snaps immediately toward $T_s$ while interior penetration follows the exact same error-function PDE as Fick's Second Law ($\\partial T/\\partial t = \\alpha\\,\\partial^2 T/\\partial x^2$):",
        "$$\\frac{T(x, t) - T_s}{T_i - T_s} = \\operatorname{erf}\\left(\\frac{x}{2\\sqrt{\\alpha t}}\\right)$$",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp07-ex1",
      title: "Checking Biot Number & Cooling Time for an Annealed Copper Sphere",
      problem:
        "A pure copper sphere ($D = 40\\text{ mm},\\; R = 0.020\\text{ m}$) with $\\rho = 8950\\text{ kg/m}^3,\\; C_p = 385\\text{ J/(kg}\\cdot\\text{K)},\\; k = 390\\text{ W/(m}\\cdot\\text{K)}$ is pulled from a furnace at $600\\,^\\circ\\text{C}$ and cooled in forced air ($T_\\infty = 25\\,^\\circ\\text{C},\\; h = 60\\text{ W/(m}^2\\cdot\\text{K)}$). Verify $\\text{Bi}$ and find time $t$ to cool to $100\\,^\\circ\\text{C}$.",
      steps: [
        "Characteristic length of sphere: $L_c = V / A_s = \\frac{\\frac{4}{3}\\pi R^3}{4\\pi R^2} = \\frac{R}{3} = \\frac{0.020}{3} = 0.00667\\text{ m}$.",
        "Compute Biot number: $\\text{Bi} = \\frac{h L_c}{k} = \\frac{60(0.00667)}{390} = 0.00103 \\ll 0.1$ (lumped capacitance is accurate to $<0.1\\%$!).",
        "Time constant $\\tau = \\frac{\\rho L_c C_p}{h} = \\frac{8950(0.00667)(385)}{60} = 382.9\\text{ s}$.",
        "Solve $\\frac{100 - 25}{600 - 25} = \\frac{75}{575} = 0.1304 = e^{-t/382.9} \\implies t = -382.9\\ln(0.1304) = 780\\text{ s} = 13.0\\text{ min}$.",
      ],
      answer: "$\\text{Bi} = 0.00103$ (lumped valid); $t = 780\\text{ s}$ ($13.0\\text{ min}$).",
    },
    {
      id: "tp07-ex2",
      title: "Depth of Thermal Penetration into a Thick Sand Mold (Semi-Infinite)",
      problem:
        "A thick dry silica sand casting mold ($\\alpha = 4.0\\times 10^{-7}\\text{ m}^2/\\text{s}$) initially at $25\\,^\\circ\\text{C}$ has its inner face suddenly brought to $1100\\,^\\circ\\text{C}$ by pouring molten bronze. After $100\\text{ s}$, at what depth $x$ inside the mold has temperature reached $\\frac{T - T_s}{T_i - T_s} = 0.5205$ ($\\operatorname{erf}(0.50) = 0.5205$)?",
      steps: [
        "Notice $\\operatorname{erf}\\left(\\frac{x}{2\\sqrt{\\alpha t}}\\right) = 0.5205 = \\operatorname{erf}(0.50)$, so dimensionless argument $\\frac{x}{2\\sqrt{\\alpha t}} = 0.50$.",
        "Therefore $x = 2(0.50)\\sqrt{\\alpha t} = \\sqrt{(4.0\\times 10^{-7})(100)} = \\sqrt{4.0\\times 10^{-5}} = 6.32 \\times 10^{-3}\\text{ m} = 6.32\\text{ mm}$.",
      ],
      answer: "$x = 6.32\\text{ mm}$.",
    },
  ],
  checkpoints: [
    {
      id: "tp07-q1",
      prompt: "Lumped-capacitance thermal analysis ($T$ spatially uniform) is valid whenever the Biot number $\\text{Bi} = h L_c / k_{\\text{solid}}$ satisfies:",
      options: ["$\\text{Bi} > 10$", "$\\text{Bi} < 0.1$", "$\\text{Fo} < 0.01$", "$\\text{Pr} > 1$"],
      correctIndex: 1,
      explanation: "$\\text{Bi} < 0.1$ ensures internal conduction resistance is less than $10\\%$ of external convection resistance.",
    },
    {
      id: "tp07-q2",
      prompt: "When evaluating the Biot number $\\text{Bi} = h L_c / k$ for an **infinite solid cylinder** of diameter $D$ (radius $R$), characteristic length $L_c = V / A_s$ equals:",
      options: ["$R$", "$R/2\\;(D/4)$", "$R/3$", "$2R$"],
      correctIndex: 1,
      explanation: "$V/A_s = (\\pi R^2 L)/(2\\pi R L) = R/2 = D/4$.",
    },
    {
      id: "tp07-q3",
      prompt: "Watch closely: in the Biot number $\\text{Bi} = hL_c/k$, $k$ is the thermal conductivity of the **solid body**, whereas in the Nusselt number $\\text{Nu} = hD/k$, $k$ is the conductivity of:",
      options: [
        "The solid metal wall as well",
        "The convecting **fluid** adjacent to the surface",
        "Refractory slag",
        "Air only",
      ],
      correctIndex: 1,
      explanation: "Classic exam trap! $\\text{Bi}$ uses $k_{\\text{solid}}$ while $\\text{Nu}$ uses $k_{\\text{fluid}}$.",
    },
  ],
};
