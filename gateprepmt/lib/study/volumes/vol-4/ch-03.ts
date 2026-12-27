import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-03",
  number: 3,
  partLabel: "Part I · Momentum Transport",
  title: "Equations of Change (Navier–Stokes) & Turbulent Flow",
  subtitle:
    "Differential continuity equation (incompressible ∇·v = 0), substantive derivative Dv/Dt, Navier–Stokes momentum equation, Reynolds turbulence transition, and eddy viscosity.",
  sourceRefs: ["Bird et al. Ch. 3 & Ch. 4 (§3.1–§4.3)"],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "continuity Navier-Stokes Reynolds number turbulent eddy viscosity",
  sections: [
    {
      id: "tp03-s1",
      heading: "3.1 Equation of Continuity (Mass Conservation at a Point)",
      body: [
        "Applying mass conservation to a stationary differential cube $\\Delta x\\Delta y\\Delta z$ yields the **Equation of Continuity**:",
        "$$\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot(\\rho\\mathbf{v}) = 0$$",
        "Or written using the **substantial (material) derivative** $\\frac{D}{Dt} = \\frac{\\partial}{\\partial t} + \\mathbf{v}\\cdot\\nabla$ following a moving fluid parcel: $\\frac{D\\rho}{Dt} = -\\rho(\\nabla\\cdot\\mathbf{v})$. For an **incompressible fluid** (constant $\\rho$—valid for liquid metals, water, slags), continuity compresses to:",
        "$$\\nabla\\cdot\\mathbf{v} = \\frac{\\partial v_x}{\\partial x} + \\frac{\\partial v_y}{\\partial y} + \\frac{\\partial v_z}{\\partial z} = 0$$",
      ],
    },
    {
      id: "tp03-s2",
      heading: "3.2 Navier–Stokes Equation (Newton's Second Law for Fluids)",
      body: [
        "Writing $F = ma$ on a moving fluid element of constant density $\\rho$ and viscosity $\\mu$ adds pressure gradient force, viscous stress diffusion, and gravity body force to balance fluid acceleration $\\rho\\frac{D\\mathbf{v}}{Dt}$ (**Navier–Stokes Equation**):",
        "$$\\rho\\left(\\frac{\\partial\\mathbf{v}}{\\partial t} + \\mathbf{v}\\cdot\\nabla\\mathbf{v}\\right) = -\\nabla P + \\mu\\nabla^2\\mathbf{v} + \\rho\\mathbf{g}$$",
        "- **Special Case 1 ($\\mathbf{v} = 0$, Hydrostatics):** Reduces to $\\nabla P = \\rho\\mathbf{g} \\implies \\Delta P = \\rho g h$ (ferrostatic pressure!).\n- **Special Case 2 ($\\mu = 0$, Inviscid Euler Equation):** Ignores viscous boundary drag; integrating along a streamline gives Bernoulli's equation.",
      ],
    },
    {
      id: "tp03-s3",
      heading: "3.3 Laminar-to-Turbulent Transition & Reynolds Number",
      body: [
        "Non-dimensionalizing Navier–Stokes by characteristic velocity $V$, diameter $D$, and fluid $\\rho, \\mu$ isolates a single dimensionless parameter comparing **inertial forces** against **viscous forces**—the **Reynolds Number ($\\text{Re}$)**:",
        "$$\\text{Re} = \\frac{\\rho V D}{\\mu} = \\frac{V D}{\\nu}$$",
        "- **Circular Pipes:** $\\text{Re} < 2100$ is **laminar** (smooth parabolic streamlines); $2100 < \\text{Re} < 4000$ transitional; $\\text{Re} > 4000$ **turbulent** (chaotic 3D swirling eddies generating **Reynolds stresses** $-\\rho\\overline{v_x' v_y'}$ and flattening the core velocity profile!).\n- **Flat Plate Boundary Layer:** Transitions near critical $\\text{Re}_x = \\rho U_\\infty x / \\mu \\approx 5 \\times 10^5$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp03-ex1",
      title: "Verifying Incompressibility & Computing Acceleration via Continuity",
      problem:
        "A steady 2D casting-tundish flow field has $v_x = 3x + y$ and $v_y = 2x - 3y$. Verify whether it satisfies incompressible continuity, and compute the $x$-component fluid acceleration $a_x = Dv_x/Dt$ at point $(x=1, y=2)$.",
      steps: [
        "Check $\\nabla\\cdot\\mathbf{v} = \\frac{\\partial v_x}{\\partial x} + \\frac{\\partial v_y}{\\partial y} = 3 + (-3) = 0$. Yes, incompressible continuity is identically satisfied!",
        "Steady flow means $\\partial v_x/\\partial t = 0$. Expand convective acceleration: $a_x = v_x\\frac{\\partial v_x}{\\partial x} + v_y\\frac{\\partial v_x}{\\partial y}$.",
        "At $(1, 2)$: $v_x = 3(1) + 2 = 5$, $v_y = 2(1) - 3(2) = -4$, $\\partial v_x/\\partial x = 3$, $\\partial v_x/\\partial y = 1$.",
        "$a_x = (5)(3) + (-4)(1) = 15 - 4 = +11\\text{ units}$.",
      ],
      answer: "Incompressible ($\\nabla\\cdot\\mathbf{v} = 0$); $a_x(1,2) = +11$.",
    },
    {
      id: "tp03-ex2",
      title: "Comparing Pipe Turbulence in Liquid Steel vs. Cold Water Modeling",
      problem:
        "A steelmaking engineer models liquid steel ($\\rho_s = 7000\\text{ kg/m}^3,\\; \\mu_s = 5.6\\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$) flowing at $1.2\\text{ m/s}$ through a $50\\text{ mm}$ SEN nozzle using a full-scale water model ($\\rho_w = 1000\\text{ kg/m}^3,\\; \\mu_w = 1.0\\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$). What water speed matches full dynamic similarity ($\\text{Re}_w = \\text{Re}_s$)?",
      steps: [
        "Compute kinematic viscosities: $\\nu_s = (5.6\\times 10^{-3})/7000 = 8.0\\times 10^{-7}\\text{ m}^2/\\text{s}$; $\\nu_w = (1.0\\times 10^{-3})/1000 = 1.0\\times 10^{-6}\\text{ m}^2/\\text{s}$.",
        "Check steel $\\text{Re}_s = \\frac{(1.2)(0.05)}{8.0\\times 10^{-7}} = 75{,}000$ (strongly turbulent!).",
        "Since $D_w = D_s$, matching $\\text{Re}$ gives $\\frac{V_w}{\\nu_w} = \\frac{V_s}{\\nu_s} \\implies V_w = 1.2 \\times \\frac{1.0\\times 10^{-6}}{8.0\\times 10^{-7}} = 1.50\\text{ m/s}$.",
      ],
      answer: "Water velocity $V_w = 1.50\\text{ m/s}$ preserves $\\text{Re} = 75{,}000$ (why full-scale Plexiglas water models work so well in continuous casting!).",
    },
  ],
  checkpoints: [
    {
      id: "tp03-q1",
      prompt: "In Bird's notation, the Navier–Stokes term $\\rho(\\mathbf{v}\\cdot\\nabla\\mathbf{v})$ represents:",
      options: [
        "Viscous shear diffusion",
        "Convective acceleration of fluid moving into regions of different velocity",
        "Gravitational hydrostatic head",
        "Time rate of density change",
      ],
      correctIndex: 1,
      explanation:
        "Even in steady flow ($\\partial\\mathbf{v}/\\partial t = 0$), a fluid parcel accelerating into a converging nozzle changes speed spatially via $\\mathbf{v}\\cdot\\nabla\\mathbf{v}$.",
    },
    {
      id: "tp03-q2",
      prompt: "Why does the centerline velocity ratio $\\langle v\\rangle / v_{\\max}$ increase from $0.50$ (laminar pipe) to $\\sim 0.82$ in high-$\\text{Re}$ turbulent pipe flow?",
      options: [
        "Wall no-slip breaks down",
        "Turbulent eddy mixing homogenizes core momentum across the pipe except right next to the viscous wall sublayer",
        "Viscosity jumps in the core",
        "Gravity reverses pressure gradient",
      ],
      correctIndex: 1,
      explanation:
        "Vigorous radial eddy transport flattens the core velocity profile ($\\approx (1 - r/R)^{1/7}$), raising average-to-peak velocity to $\\sim 0.82$.",
    },
    {
      id: "tp03-q3",
      prompt: "Flow of molten metal through a cylindrical submerged entry nozzle normally switches from laminar to turbulent around which pipe Reynolds number?",
      options: ["$\\text{Re} \\approx 1$", "$\\text{Re} \\approx 2100$", "$\\text{Re} \\approx 5\\times 10^5$", "$\\text{Re} \\approx 10^8$"],
      correctIndex: 1,
      explanation: "Internal circular pipe transition initiates around $\\text{Re}_D = \\rho VD/\\mu \\approx 2100$.",
    },
  ],
};
