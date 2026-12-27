import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-02",
  number: 2,
  title: "Shell Momentum Balances & Laminar Velocity Distributions",
  subtitle:
    "Bird's shell-balance recipe, falling film flow, circular pipe Hagen–Poiseuille parabolic velocity profile, volumetric flow scaling Q ∝ R⁴, and annular/creeping boundary conditions.",
  sourceRefs: ["Bird et al. Ch. 2 (§2.1–§2.5)"],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "shell momentum balance Hagen-Poiseuille parabolic velocity laminar pipe",
  sections: [
    {
      id: "tp02-s1",
      heading: "2.1 Bird's Shell Momentum Balance Method & Boundary Conditions",
      body: [
        "How do you derive the exact velocity profile $v_z(r)$ of molten metal pouring through a cylindrical refractory nozzle? Bird's systematic **Shell Balance Recipe** reduces differential fluid mechanics to pure accounting:",
        "1. Draw a thin cylindrical shell (radius $r$ to $r + \\Delta r$, length $L$) aligned with the flow.\n2. Balance steady-state forces/momentum fluxes: $(\\text{momentum in}) - (\\text{momentum out}) + (\\text{pressure + gravity force acting on shell}) = 0$.\n3. Divide by shell volume $2\\pi r\\,\\Delta r\\, L$ and let $\\Delta r \\to 0$ to obtain a first-order ODE for shear stress $\\tau_{rz}$.\n4. Substitute Newton's Law $\\tau_{rz} = -\\mu (dv_z / dr)$ and integrate twice using physical boundary conditions:\n   - **At solid walls:** **no-slip** ($v_z = 0$ at $r = R$).\n   - **At centerlines/symmetry axes:** **finite velocity / zero shear** ($\\tau_{rz} = 0$ at $r = 0$).\n   - **At liquid–gas free surfaces:** zero shear traction ($\\tau = 0$).",
      ],
    },
    {
      id: "tp02-s2",
      heading: "2.2 Laminar Flow in a Circular Pipe — Hagen–Poiseuille Equation",
      body: [
        "Balancing axial pressure difference $\\Delta P = P_0 - P_L > 0$ pushing a cylinder of radius $r$ forward against wall shear $2\\pi r L\\,\\tau_{rz}$ acting backward gives **linear shear stress variation** from zero at center to peak $\\tau_w$ at the pipe wall:",
        "$$\\tau_{rz}(r) = \\left(\\frac{\\Delta P}{2L}\\right)r \\implies \\tau_w = \\frac{\\Delta P\\, R}{2L}$$",
        "Substituting $\\tau_{rz} = -\\mu (dv_z/dr)$ and integrating with $v_z(R) = 0$ yields the exact **parabolic velocity distribution**:",
        "$$v_z(r) = v_{z,\\max}\\left[1 - \\left(\\frac{r}{R}\\right)^2\\right], \\qquad v_{z,\\max} = \\frac{\\Delta P\\, R^2}{4\\mu L}$$",
        "Integrating $v_z(r)$ over cross-section $\\int_0^R 2\\pi r\\,v_z(r)\\,dr$ derives both average velocity **$\\langle v_z \\rangle = \\frac{1}{2} v_{z,\\max}$** and the celebrated **Hagen–Poiseuille Equation** for volumetric flow rate $Q$:",
        "$$Q = \\frac{\\pi\\,\\Delta P\\, R^4}{8\\,\\mu\\, L} = \\frac{\\pi\\,\\Delta P\\, D^4}{128\\,\\mu\\, L}$$",
        "Look at the $R^4$ sensitivity: **halving nozzle radius due to alumina clogging cuts laminar pouring flow by $16\\times$** (or demands $16\\times$ higher ferrostatic head to maintain flow)!",
      ],
      note: {
        title: "Parallel Plate Slit vs. Circular Pipe Average Velocity",
        text: "In steady laminar Poiseuille flow between **flat parallel plates** (slot spacing $2B$), centerline velocity is $v_{\\max} = \\frac{\\Delta P\\, B^2}{2\\mu L}$ and average velocity ratio is **$\\langle v\\rangle / v_{\\max} = 2/3$** (compared to **$1/2$** inside a circular pipe!).",
      },
    },
  ],
  workedExamples: [
    {
      id: "tp02-ex1",
      title: "Hagen–Poiseuille Flow & Alumina Clogging Sensitivity in a Tundish Nozzle",
      problem:
        "Molten steel ($\\rho = 7000\\text{ kg/m}^3,\\; \\mu = 5.6 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$) flows cleanly in laminar regime through a $0.40\\text{ m}$ long horizontal refractory capillary of radius $R = 3.0\\text{ mm}$ under driving pressure drop $\\Delta P = 1200\\text{ Pa}$. Compute centerline velocity $v_{\\max}$, volumetric flow rate $Q$, and check Reynolds number $\\text{Re}$.",
      steps: [
        "Centerline velocity: $v_{\\max} = \\frac{\\Delta P\\, R^2}{4\\mu L} = \\frac{(1200)(0.003)^2}{4(5.6\\times 10^{-3})(0.40)} = \\frac{0.0108}{0.00896} = 1.205\\text{ m/s}$.",
        "Average velocity: $\\langle v_z \\rangle = \\frac{1}{2}v_{\\max} = 0.603\\text{ m/s}$.",
        "Volumetric flow rate: $Q = \\pi R^2 \\langle v_z\\rangle = \\pi(0.003)^2(0.603) = 1.70 \\times 10^{-5}\\text{ m}^3/\\text{s}$ ($1.02\\text{ L/min}$).",
        "Check Reynolds number ($D = 0.006\\text{ m}$): $\\text{Re} = \\frac{\\rho \\langle v_z\\rangle D}{\\mu} = \\frac{7000(0.603)(0.006)}{5.6\\times 10^{-3}} = 4522$ (actually above $\\text{Re}_c = 2100$, so turbulent drag would further reduce actual flow in practice!).",
      ],
      answer: "Laminar estimate gives $v_{\\max} = 1.21\\text{ m/s}$, $\\langle v\\rangle = 0.60\\text{ m/s}$, $Q = 1.70\\times 10^{-5}\\text{ m}^3/\\text{s}$.",
    },
    {
      id: "tp02-ex2",
      title: "Falling Liquid Film Thickness on an Inclined Launder",
      problem:
        "Show that for gravity-driven laminar flow of liquid metal down a flat launder inclined at angle $\\beta$ to vertical (film thickness $\\delta$), average velocity obeys $\\langle v_z \\rangle = \\frac{\\rho g \\delta^2\\cos\\beta}{3\\mu}$.",
      steps: [
        "Shell balance across $\\Delta x$ with free surface $\\tau_{xz}(0) = 0$ gives $\\tau_{xz}(x) = \\rho g x\\cos\\beta$.",
        "Substitute $\\tau_{xz} = -\\mu(dv_z/dx)$ and integrate with $v_z(\\delta) = 0$: $v_z(x) = \\frac{\\rho g \\delta^2\\cos\\beta}{2\\mu}\\left[1 - (x/\\delta)^2\\right]$.",
        "Integrate across $0 \\le x \\le \\delta$ and divide by $\\delta$: $\\langle v_z\\rangle = \\frac{2}{3} v_{z,\\max} = \\frac{\\rho g \\delta^2\\cos\\beta}{3\\mu}$.",
      ],
      answer: "Average film speed equals $\\frac{2}{3}v_{\\max} = \\frac{\\rho g \\delta^2\\cos\\beta}{3\\mu}$.",
    },
  ],
  checkpoints: [
    {
      id: "tp02-q1",
      prompt: "In fully developed laminar flow through a circular pipe, the ratio of mean velocity $\\langle v_z \\rangle$ to centerline maximum velocity $v_{z,\\max}$ is:",
      options: ["$1/4$", "$1/2$", "$2/3$", "$3/4$"],
      correctIndex: 1,
      explanation:
        "Integrating the paraboloid $1 - (r/R)^2$ over polar area $2\\pi r\\,dr$ gives exactly $\\langle v_z \\rangle / v_{\\max} = 1/2$ (versus $2/3$ between parallel plates).",
    },
    {
      id: "tp02-q2",
      prompt: "If non-metallic inclusions coat the inner bore of a tundish capillary nozzle, cutting inner radius $R$ by half at fixed $\\Delta P$ and $L$, laminar volumetric flow rate drops by a factor of:",
      options: ["$2$", "$4$", "$8$", "$16$"],
      correctIndex: 3,
      explanation: "By Hagen–Poiseuille, $Q \\propto R^4$, so $(1/2)^4 = 1/16$.",
    },
    {
      id: "tp02-q3",
      prompt: "Across the radius $0 \\le r \\le R$ of a steady laminar pipe flow, shear stress $\\tau_{rz}(r)$ varies:",
      options: [
        "Parabolically, peaking at center $r=0$",
        "Linearly from $0$ at center $r=0$ to maximum at pipe wall $r=R$",
        "Uniformly constant everywhere",
        "Exponentially with $r$",
      ],
      correctIndex: 1,
      explanation: "Force balance gives $\\tau_{rz}(r) = (\\Delta P/2L)\\, r$, which is linear and hits $\\tau_w$ at the wall.",
    },
  ],
};
