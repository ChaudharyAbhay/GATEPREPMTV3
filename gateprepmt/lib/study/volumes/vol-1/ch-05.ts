import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-05",
  number: 5,
  title: "Atomic Diffusion in Solids",
  subtitle:
    "Vacancy vs. interstitial jump mechanisms, Fick's First & Second Laws, error-function solutions for carburizing, Arrhenius activation $Q_d$, and short-circuit paths.",
  sourceRefs: [
    "Callister Ch. 5 (§5.1–§5.7)",
    "Askeland Essentials Ch. 5",
    "V. Raghavan Ch. 8",
  ],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "Fick diffusion erf carburizing Arrhenius",
  sections: [
    {
      id: "pm05-s1",
      heading: "5.1 Atomistic Jump Mechanisms",
      body: [
        "Diffusion is macroscopic mass transport driven by random thermal jumps down a chemical potential (or concentration) gradient. Two requirements govern every jump: **(1)** an adjacent empty site must exist, and **(2)** the jumping atom must acquire thermal energy equal to the migration barrier $Q_m$ to squeeze past neighboring atoms.",
        "- **Vacancy Diffusion (Self & Substitutional):** Host or substitutional atoms swap places with an adjacent vacancy. Because both vacancy formation ($Q_v$) and migration ($Q_m$) are needed, activation energy is $Q_{\\text{vac}} = Q_v + Q_m$ (typically high, $150\\text{–}300\\text{ kJ/mol}$).\n- **Interstitial Diffusion:** Small atoms ($\\text{C}, \\text{N}, \\text{H}, \\text{O}$) hop from one interstitial void to an adjacent empty void. Because interstitial voids are mostly unoccupied, $Q_{\\text{int}} = Q_m$ only ($70\\text{–}140\\text{ kJ/mol}$), making interstitial diffusion orders of magnitude faster than substitutional diffusion at the same temperature.",
      ],
    },
    {
      id: "pm05-s2",
      heading: "5.2 Steady-State Diffusion — Fick's First Law",
      body: [
        "Consider a thin steel membrane separating high-pressure hydrogen gas on the left from vacuum on the right. Once concentrations inside the foil stop changing with time ($\\partial C/\\partial t = 0$, **steady state**), the linear concentration gradient drives a constant **diffusion flux** $J$ (mass or atoms crossing unit area per unit time):",
        "$$J = -D\\frac{dC}{dx}$$",
        "Here $D$ ($\\text{m}^2/\\text{s}$) is the **diffusion coefficient (diffusivity)**, and the minus sign guarantees positive mass flow from high concentration toward low concentration (downhill diffusion).",
      ],
    },
    {
      id: "pm05-s3",
      heading: "5.3 Nonsteady-State Diffusion — Fick's Second Law & Carburizing",
      body: [
        "In heat treatments like **gas carburizing** or **nitriding**, concentration changes with both position $x$ and time $t$. Performing a mass conservation balance over a thin slab of thickness $dx$ gives accumulation $\\partial C/\\partial t = -\\partial J/\\partial x$. Substituting Fick's first law (assuming $D$ independent of composition) yields **Fick's Second Law**:",
        "$$\\frac{\\partial C}{\\partial t} = D\\frac{\\partial^2 C}{\\partial x^2}$$",
        "For a semi-infinite bar initially at uniform concentration $C_0$ ($C(x,0) = C_0$) whose surface at $x = 0$ is suddenly held at constant concentration $C_s$ for $t > 0$, solving the PDE via Boltzmann's similarity variable $z = \\frac{x}{2\\sqrt{Dt}}$ yields the celebrated **error-function solution**:",
        "$$\\frac{C_x - C_0}{C_s - C_0} = 1 - \\operatorname{erf}\\left(\\frac{x}{2\\sqrt{Dt}}\\right), \\qquad \\operatorname{erf}(z) = \\frac{2}{\\sqrt{\\pi}}\\int_0^z e^{-u^2}\\,du$$",
        "Because $\\frac{C_x - C_0}{C_s - C_0}$ depends solely on $\\frac{x}{2\\sqrt{Dt}}$, achieving the **same carbon concentration $C_x$** at two different carburizing depths or temperatures follows the master scaling law:",
        "$$\\frac{x^2}{Dt} = \\text{constant} \\qquad \\Longrightarrow \\qquad x \\propto \\sqrt{Dt}$$",
      ],
      note: {
        title: "Useful Error Function Benchmarks for GATE Exams",
        text: "When no $\\operatorname{erf}(z)$ table is given, remember three anchors: $\\operatorname{erf}(0) = 0$, $\\operatorname{erf}(0.5) \\approx 0.5205$ (meaning halfway concentration $1 - \\operatorname{erf}(z) = 0.5$ happens at $z \\approx 0.477$), and $\\operatorname{erf}(1.0) \\approx 0.8427$.",
      },
    },
    {
      id: "pm05-s4",
      heading: "5.4 Temperature Dependence (Arrhenius) & High-Diffusivity Paths",
      body: [
        "Because successful atomic jumps require crossing energy barrier $Q_d$, diffusivity increases exponentially with absolute temperature $T$ (in **Kelvin**):",
        "$$D = D_0\\exp\\left(-\\frac{Q_d}{RT}\\right) \\qquad \\Longleftrightarrow \\qquad \\ln D = \\ln D_0 - \\frac{Q_d}{R}\\left(\\frac{1}{T}\\right)$$",
        "A plot of $\\ln D$ versus $1/T$ is a straight line with slope $-Q_d/R$ (where $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$) and intercept $\\ln D_0$.",
        "Besides bulk lattice diffusion ($D_l$), atoms move far more rapidly along open crystal regions (**short-circuit paths**): dislocation cores ($D_{\\text{pipe}}$), grain boundaries ($D_{\\text{gb}}$), and free surfaces ($D_s$). At every temperature, activation energies satisfy $Q_s < Q_{\\text{gb}} < Q_l$, so rates obey:",
        "$$D_{\\text{surface}} > D_{\\text{grain boundary}} > D_{\\text{bulk lattice}}$$",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm05-ex1",
      title: "Depth Scaling in Gas Carburizing of Steel",
      problem:
        "An $0.20\\text{ wt\\% C}$ steel gear is carburized at $950\\,^\\circ\\text{C}$ ($D = 1.6 \\times 10^{-11}\\text{ m}^2/\\text{s}$), reaching $0.45\\text{ wt\\% C}$ at $0.50\\text{ mm}$ depth after $4\\text{ hours}$. How long must the process run at $950\\,^\\circ\\text{C}$ to achieve the same $0.45\\text{ wt\\% C}$ at $1.00\\text{ mm}$ depth?",
      steps: [
        "Because $C_0$, $C_s$, and target $C_x = 0.45\\text{ wt\\% C}$ remain unchanged, the dimensionless ratio $\\frac{x}{2\\sqrt{Dt}}$ must stay identical.",
        "Since $T$ (and thus $D$) is constant, $x^2 / t = \\text{constant}$:",
        "$$\\frac{x_1^2}{t_1} = \\frac{x_2^2}{t_2} \\implies t_2 = t_1\\left(\\frac{x_2}{x_1}\\right)^2 = 4\\text{ h} \\times \\left(\\frac{1.00\\text{ mm}}{0.50\\text{ mm}}\\right)^2 = 4 \\times 4 = 16\\text{ h}$$",
      ],
      answer: "Doubling the required case depth quadruples the carburizing time to $16\\text{ hours}$.",
    },
    {
      id: "pm05-ex2",
      title: "Extracting Activation Energy Qd from Two Temperatures",
      problem:
        "Diffusivity of carbon in FCC $\\gamma$-Fe is $2.5 \\times 10^{-11}\\text{ m}^2/\\text{s}$ at $1000\\,^\\circ\\text{C}$ and $1.2 \\times 10^{-10}\\text{ m}^2/\\text{s}$ at $1150\\,^\\circ\\text{C}$. Calculate the activation energy $Q_d$ in $\\text{kJ/mol}$.",
      steps: [
        "Convert temperatures strictly to Kelvin: $T_1 = 1273\\text{ K}$, $T_2 = 1423\\text{ K}$.",
        "Apply the two-point Arrhenius formula:",
        "$$\\ln\\left(\\frac{D_2}{D_1}\\right) = \\frac{Q_d}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$$",
        "Left side: $\\ln(1.2 \\times 10^{-10} / 2.5 \\times 10^{-11}) = \\ln(4.8) = 1.5686$.",
        "Temperature term: $1/1273 - 1/1423 = 8.279 \\times 10^{-5}\\text{ K}^{-1}$.",
        "Solve for $Q_d$: $Q_d = \\frac{1.5686 \\times 8.314}{8.279 \\times 10^{-5}} = 157{,}520\\text{ J/mol} \\approx 157.5\\text{ kJ/mol}$.",
      ],
      answer: "$Q_d \\approx 157.5\\text{ kJ/mol}$.",
    },
  ],
  checkpoints: [
    {
      id: "pm05-q1",
      prompt: "Why does carbon diffuse orders of magnitude faster in BCC $\\alpha$-Fe than in FCC $\\gamma$-Fe at the same temperature?",
      options: [
        "$\\alpha$-Fe has higher APF ($0.74$) than $\\gamma$-Fe",
        "BCC has a more open packing ($\\text{APF}=0.68$) with lower energy barriers between interstitial sites",
        "Carbon diffuses solely via vacancies in $\\alpha$-Fe",
        "Ferrite has smaller grain size than austenite",
      ],
      correctIndex: 1,
      explanation:
        "Lower atomic packing in BCC ($0.68$ vs $0.74$) leaves wider diffusion channels and lowers $Q_d$ for interstitial carbon jumping ($\\sim 80\\text{ kJ/mol}$ in BCC vs $\\sim 148\\text{ kJ/mol}$ in FCC).",
    },
    {
      id: "pm05-q2",
      prompt: "To halve the diffusion time needed to reach a fixed composition at depth $x$, you should:",
      options: [
        "Halve the depth $x$ or double diffusivity $D$",
        "Decrease depth $x$ by $\\sqrt{2}$ or double diffusivity $D$",
        "Quarter the surface concentration $C_s$",
        "Halve absolute temperature $T$",
      ],
      correctIndex: 1,
      explanation:
        "Since $x^2/(Dt) = \\text{constant}$, halving $t$ requires either doubling $D$ or reducing $x^2$ by 2 ($x / \\sqrt{2}$).",
    },
    {
      id: "pm05-q3",
      prompt: "Which ordering of activation energies for diffusion is always observed in polycrystalline metals?",
      options: [
        "$Q_{\\text{surface}} < Q_{\\text{grain boundary}} < Q_{\\text{lattice}}$",
        "$Q_{\\text{lattice}} < Q_{\\text{grain boundary}} < Q_{\\text{surface}}$",
        "$Q_{\\text{grain boundary}} < Q_{\\text{surface}} < Q_{\\text{lattice}}$",
        "All three activation energies are equal",
      ],
      correctIndex: 0,
      explanation:
        "More open, disordered atomic coordination at free surfaces and grain boundaries lowers the saddle-point barrier $Q_d$.",
    },
  ],
};
