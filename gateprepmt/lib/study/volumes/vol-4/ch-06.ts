import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-06",
  number: 6,
  partLabel: "Part II · Energy Transport",
  title: "Shell Energy Balances & Steady-State Conduction",
  subtitle:
    "Heat conduction with volumetric heat generation, thermal resistance circuits (plane/cylinder/sphere), critical radius of pipe insulation, and cooling fins.",
  sourceRefs: ["Bird et al. Ch. 10 (§10.1–§10.7)"],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "thermal resistance composite wall cylinder critical radius insulation fin",
  sections: [
    {
      id: "tp06-s1",
      heading: "6.1 Thermal Resistance Circuits Across Geometries",
      body: [
        "Just as electrical current flows through series resistors under voltage difference $\\Delta V$, steady 1D heat transfer rate $Q$ ($\\text{W}$) flows through layered slabs, pipes, and convective boundaries under temperature difference $\\Delta T$ via **$Q = \\Delta T / R_{\\text{th}}$**:",
      ],
      table: {
        caption: "Table 6.1 — Exact 1D Steady-State Thermal Resistances (Bird Ch. 10)",
        headers: ["Geometry / Layer", "Thermal Resistance $R_{\\text{th}}$ ($\\text{K/W}$)", "Temperature Profile $T(r)$ or $T(x)$"],
        rows: [
          ["**Plane Wall** (thickness $L$, area $A$)", "$R_{\\text{slab}} = \\frac{L}{k A}$", "Linear ($T(x) = T_1 - \\frac{T_1-T_2}{L}x$)"],
          ["**Hollow Cylinder** (radii $r_1, r_2$, length $L$)", "$R_{\\text{cyl}} = \\frac{\\ln(r_2 / r_1)}{2\\pi k L}$", "Logarithmic ($\\ln r$)"],
          ["**Hollow Sphere** (radii $r_1, r_2$)", "$R_{\\text{sph}} = \\frac{1}{4\\pi k}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$", "Hyperbolic ($1/r$)"],
          ["**Convective Film** ($h$, surface area $A$)", "$R_{\\text{conv}} = \\frac{1}{h A}$", "Jump across boundary layer"],
        ],
      },
    },
    {
      id: "tp06-s2",
      heading: "6.2 Volumetric Generation & Critical Insulation Radius",
      body: [
        "In **induction melting coils**, **resistive billet heaters**, or **exothermic sintering cores**, uniform volumetric heat generation $\\dot{q}_g$ ($\\text{W/m}^3$) turns a flat or cylindrical profile parabolic:",
        "- **Plane slab** (thickness $2L$, surface temp $T_s$): Centerline temperature peaks at $T_0 - T_s = \\frac{\\dot{q}_g L^2}{2k}$.\n- **Solid cylinder** (radius $R$, surface temp $T_s$): Centerline peaks at $T_0 - T_s = \\frac{\\dot{q}_g R^2}{4k}$.",
        "Wait—does wrapping thin insulation around a small hot pipe *always* slow heat loss? No! Adding insulation around a cylinder adds **conduction resistance** ($\\frac{\\ln(r_o/r_i)}{2\\pi k L}$), yet simultaneously expands the **outer surface area** ($2\\pi r_o L$), **lowering outer convective resistance** ($\\frac{1}{2\\pi r_o L h}$)! Minimizing total $R_{\\text{total}}(r_o)$ gives peak heat loss (maximum cooling!) at the **critical radius of insulation**:",
        "$$r_{\\text{cr, cyl}} = \\frac{k_{\\text{ins}}}{h_{\\text{air}}}, \\qquad r_{\\text{cr, sph}} = \\frac{2 k_{\\text{ins}}}{h_{\\text{air}}}$$",
        "For $r_o < r_{\\text{cr}}$, adding more insulation actually **increases** heat loss; true thermal insulation on a pipe only begins once $r_o > r_{\\text{cr}}$!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp06-ex1",
      title: "Composite Two-Layer Furnace Wall & Interface Temperature",
      problem:
        "A steel reheating wall consists of $0.15\\text{ m}$ high-alumina brick ($k_1 = 3.0\\text{ W/(m}\\cdot\\text{K)}$) backed by $0.10\\text{ m}$ insulating firebrick ($k_2 = 0.50\\text{ W/(m}\\cdot\\text{K)}$). If the inner hot face is $1250\\,^\\circ\\text{C}$ and outer cold shell is $150\\,^\\circ\\text{C}$, compute steady heat flux $q$ and the brick interface temperature $T_{\\text{int}}$.",
      steps: [
        "Compute thermal resistances per $1\\text{ m}^2$: $R_1'' = 0.15 / 3.0 = 0.050\\text{ m}^2\\cdot\\text{K/W}$; $R_2'' = 0.10 / 0.50 = 0.200\\text{ m}^2\\cdot\\text{K/W}$.",
        "Total series resistance $R_{\\text{tot}}'' = 0.050 + 0.200 = 0.250\\text{ m}^2\\cdot\\text{K/W}$.",
        "Heat flux: $q = \\frac{1250 - 150}{0.250} = 4400\\text{ W/m}^2$.",
        "Interface temperature: $T_{\\text{int}} = 1250 - q R_1'' = 1250 - (4400)(0.050) = 1030\\,^\\circ\\text{C}$.",
      ],
      answer: "$q = 4.40\\text{ kW/m}^2$, $T_{\\text{int}} = 1030\\,^\\circ\\text{C}$.",
    },
    {
      id: "tp06-ex2",
      title: "Centerline Temperature in an Induction-Heated Cylindrical Billet",
      problem:
        "A $60\\text{ mm}$ diameter steel cylinder ($R = 0.030\\text{ m},\\; k = 30\\text{ W/(m}\\cdot\\text{K)}$) generates internal eddy-current heat at uniform rate $\\dot{q}_g = 4.0 \\times 10^6\\text{ W/m}^3$ while its surface is maintained at $900\\,^\\circ\\text{C}$. Find centerline temperature $T_0$.",
      steps: [
        "Use steady radial cylinder heat generation: $T_0 - T_s = \\frac{\\dot{q}_g R^2}{4k}$.",
        "Compute $\\Delta T = \\frac{(4.0\\times 10^6)(0.030)^2}{4(30)} = \\frac{3600}{120} = 30.0\\,^\\circ\\text{C}$.",
        "$T_0 = 900 + 30 = 930\\,^\\circ\\text{C}$.",
      ],
      answer: "Centerline $T_0 = 930\\,^\\circ\\text{C}$.",
    },
  ],
  checkpoints: [
    {
      id: "tp06-q1",
      prompt: "Adding thin asbestos/silica lagging ($k = 0.20\\text{ W/(m}\\cdot\\text{K)}$) onto a thin copper thermocouple tube of outer radius $5\\text{ mm}$ exposed to ambient air ($h = 10\\text{ W/(m}^2\\cdot\\text{K)}$) initially causes heat loss to:",
      options: [
        "Drop immediately",
        "Increase until outer radius reaches $r_{\\text{cr}} = k/h = 20\\text{ mm}$",
        "Remain unaffected",
        "Fall inversely with radius squared",
      ],
      correctIndex: 1,
      explanation:
        "Here $r_{\\text{cr}} = 0.20 / 10 = 0.020\\text{ m} = 20\\text{ mm}$. Since $5\\text{ mm} < 20\\text{ mm}$, adding thin lagging expands convective surface faster than conduction resistance rises.",
    },
    {
      id: "tp06-q2",
      prompt: "In steady-state 1D radial heat conduction through a hollow cylindrical pipe shell (with zero heat generation), heat flux $q_r$ ($\\text{W/m}^2$):",
      options: [
        "Remains constant from $r_1$ to $r_2$",
        "Decreases inversely with radius ($q_r \\propto 1/r$) so total heat rate $Q = 2\\pi r L q_r$ stays constant",
        "Increases linearly with $r$",
        "Vanishes at mid-radius",
      ],
      correctIndex: 1,
      explanation: "Total watts $Q = (2\\pi r L) q_r$ is conserved across radial area $2\\pi r L$, forcing $q_r \\propto 1/r$.",
    },
    {
      id: "tp06-q3",
      prompt: "Doubling the diameter of a heating element wire at fixed uniform volumetric generation $\\dot{q}_g$ and fixed surface temperature multiplies core temperature rise $(T_0 - T_s)$ by:",
      options: ["$2\\times$", "$4\\times$", "$8\\times$", "$1/2\\times$"],
      correctIndex: 1,
      explanation: "Because $T_0 - T_s = \\dot{q}_g R^2/(4k)$, doubling radius quadruples centerline temperature excess.",
    },
  ],
};
