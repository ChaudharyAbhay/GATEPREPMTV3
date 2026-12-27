import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-08",
  number: 8,
  partLabel: "Part II · Energy Transport",
  title: "Convective Heat Transfer (Nu, Pr, Re, Gr)",
  subtitle:
    "Newton's cooling law & Nusselt number, forced convection (Dittus–Boelter, Ranz–Marshall sphere), natural convection (Grashof & Rayleigh), and overall U heat exchangers.",
  sourceRefs: ["Bird et al. Ch. 14 & Ch. 15 (§14.1–§15.4)"],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Nusselt Dittus-Boelter Ranz-Marshall Grashof Rayleigh forced natural convection",
  sections: [
    {
      id: "tp08-s1",
      heading: "8.1 Newton's Law of Cooling & Nusselt Number Nu",
      body: [
        "Moving fluids carry heat simultaneously by bulk macroscopic fluid velocity (**advection**) and molecular thermal conduction across a thin **thermal boundary layer** ($\\delta_t$). Wrapping complex boundary-layer geometry into a single heat-transfer coefficient $h$ gives **Newton's Law of Cooling**:",
        "$$q_s = h(T_s - T_\\infty)$$",
        "Thinking physically: heat leaves the surface strictly by conduction across a thin stagnant fluid film of thickness $\\delta_t$, giving $h \\approx k_f / \\delta_t$. Multiplying $h$ by characteristic length $D$ and dividing by fluid conductivity $k_f$ gives the **Nusselt Number ($\\text{Nu}$)**—the dimensionless ratio of convective heat transfer to pure conduction across thickness $D$:",
        "$$\\text{Nu} = \\frac{h\\, D}{k_{\\text{fluid}}}$$",
      ],
      diagram: {
        id: "pipe-boundary-transport",
        title: "Interactive Hydrodynamic, Thermal & Concentration Boundary Layers",
        source: "Bird Ch. 4, 14, 22",
        caption:
          "Compare laminar/turbulent velocity boundary layer $\\delta_v$, thermal layer $\\delta_t$ (controlled by Pr), and mass film $\\delta_c$ (controlled by Sc).",
      },
    },
    {
      id: "tp08-s2",
      heading: "8.2 Key Forced & Free Convection Correlations in GATE MT",
      body: [
        "- **Turbulent Circular Pipe (Dittus–Boelter, $0.7 \\le \\text{Pr} \\le 160,\\; \\text{Re} > 10{,}000$):** $\\text{Nu}_D = 0.023\\,\\text{Re}_D^{0.8}\\,\\text{Pr}^n$ ($n = 0.4$ for heating, $n = 0.3$ for cooling).\n- **Fully Developed Laminar Pipe Constant Wall Temp / Constant Heat Flux:** $\\text{Nu}_D = 3.66$ (constant $T_w$) or $\\text{Nu}_D = 4.36$ (constant $q_w''$)! Note it is **completely independent of $\\text{Re}$ and $\\text{Pr}$**.\n- **Single Sphere / Ore Pellet in Blast Gas (Ranz–Marshall):** $\\text{Nu}_D = 2 + 0.6\\,\\text{Re}_p^{1/2}\\,\\text{Pr}^{1/3}$ (notice at zero flow $\\text{Re}_p \\to 0$, sphere pure radial conduction gives $\\text{Nu} = 2$!).\n- **Natural (Free) Convection:** Driven by buoyancy density difference $\\Delta\\rho = \\rho\\beta(T_s - T_\\infty)$, governed by **Grashof ($\\text{Gr}$)** and **Rayleigh ($\\text{Ra} = \\text{Gr}\\cdot\\text{Pr}$)** numbers: $\\text{Gr} = \\frac{g\\beta(T_s - T_\\infty) L^3}{\\nu^2}$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp08-ex1",
      title: "Computing Ore Pellet Convective Heat Transfer via Ranz–Marshall",
      problem:
        "A $15\\text{ mm}$ diameter iron-ore pellet ($D_p = 0.015\\text{ m}$) sits inside a reduction shaft where hot gas ($k_f = 0.065\\text{ W/(m}\\cdot\\text{K)},\\; \\text{Pr} = 0.72$) streams past at $\\text{Re}_p = 400$. Calculate $\\text{Nu}$ and convective heat-transfer coefficient $h$.",
      steps: [
        "Apply Ranz–Marshall sphere correlation: $\\text{Nu} = 2 + 0.6\\,\\text{Re}_p^{0.5}\\,\\text{Pr}^{1/3}$.",
        "Evaluate powers: $(400)^{0.5} = 20$; $(0.72)^{1/3} = 0.8963$.",
        "$\\text{Nu} = 2 + 0.6(20)(0.8963) = 2 + 10.76 = 12.76$.",
        "Compute $h = \\frac{\\text{Nu}\\, k_f}{D_p} = \\frac{12.76 \\times 0.065}{0.015} = 55.3\\text{ W/(m}^2\\cdot\\text{K)}$.",
      ],
      answer: "$\\text{Nu} = 12.8$, $h = 55.3\\text{ W/(m}^2\\cdot\\text{K)}$.",
    },
    {
      id: "tp08-ex2",
      title: "Pure Conduction Limit Inside Stagnant Gas Around a Sphere",
      problem:
        "Suppose a molten droplet cools in completely quiescent microgravity fluid ($\\mathbf{v} = 0$). What minimum Nusselt number does steady-state conduction establish?",
      steps: [
        "Solve steady spherical conduction $\\frac{d}{dr}(r^2 dT/dr) = 0$ from $r = R = D/2$ ($T_s$) out to $r \\to \\infty$ ($T_\\infty$): $q_s = \\frac{k_f (T_s - T_\\infty)}{R} = \\frac{2 k_f}{D}(T_s - T_\\infty)$.",
        "Equate $q_s = h(T_s - T_\\infty) \\implies h = 2k_f / D \\implies \\text{Nu}_D = hD/k_f = 2$ (the exact intercept of Ranz–Marshall!).",
      ],
      answer: "$\\text{Nu}_D = 2$.",
    },
  ],
  checkpoints: [
    {
      id: "tp08-q1",
      prompt: "In Dittus–Boelter turbulent pipe convection ($\\text{Nu} = 0.023\\,\\text{Re}^{0.8}\\text{Pr}^{0.4}$), doubling fluid velocity through a cooling copper mold channel multiplies $h$ by:",
      options: ["$2.00\\times$", "$1.74\\times\\;(2^{0.8})$", "$1.41\\times$", "$4.00\\times$"],
      correctIndex: 1,
      explanation: "Because $h \\propto \\text{Nu} \\propto \\text{Re}^{0.8}$, doubling velocity raises $h$ by $2^{0.8} = 1.741\\times$.",
    },
    {
      id: "tp08-q2",
      prompt: "Which dimensionless number characterizes natural convection buoyancy relative to viscous forces?",
      options: ["Eckert number", "Grashof number ($\\text{Gr} = g\\beta\\Delta T L^3 / \\nu^2$)", "Schmidt number", "Weber number"],
      correctIndex: 1,
      explanation: "Grashof plays the role of Reynolds squared for thermally driven buoyant flow.",
    },
    {
      id: "tp08-q3",
      prompt: "For fully developed laminar water flow inside a circular tube under constant wall heat flux, Nusselt number $\\text{Nu}_D$ is:",
      options: ["$2.0$", "$3.66$", "$4.36$", "Proportional to $\\text{Re}^{0.8}$"],
      correctIndex: 2,
      explanation: "Fully developed laminar pipe flow locks $\\text{Nu} = 4.36$ for constant wall heat flux ($3.66$ for constant wall temperature).",
    },
  ],
};
