import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-10",
  number: 10,
  partLabel: "Part III · Mass Transport",
  title: "Diffusivity & Mechanisms of Mass Transport",
  subtitle:
    "Molar vs. mass fluxes, Fick's first law relative to molar-average velocity (J_A^* vs N_A), Chapman–Enskog gas diffusivity (T^3/2 / P), and Stokes–Einstein liquid diffusivity.",
  sourceRefs: ["Bird et al. Ch. 17 (§17.1–§17.4)"],
  estimatedMins: 22,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Fick molar flux convective bulk velocity Chapman-Enskog Stokes-Einstein diffusivity",
  sections: [
    {
      id: "tp10-s1",
      heading: "10.1 Molar Diffusion Flux J_A* vs. Total Flux N_A (Bulk Flow Effect)",
      body: [
        "Heat and momentum can cross an impermeable wall, whereas **mass transport physically moves atoms**! When gas $A$ evaporates quickly into stagnant gas $B$, the moving $A$ atoms generate a **bulk convective drift velocity $v^*$**. Total fixed-frame flux **$N_A$** ($\\text{mol/(m}^2\\cdot\\text{s)}$) sums bulk advection plus Fick's molecular diffusion flux **$J_A^*$** relative to molar average velocity:",
        "$$N_A = x_A(N_A + N_B) + J_A^* = x_A(N_A + N_B) - c\\,D_{AB}\\frac{dx_A}{dz}$$",
        "Watch how clean the two extreme cases become (examined next chapter!):\n- **Equimolar counter-diffusion ($N_A = -N_B$):** Bulk term $N_A + N_B = 0$ vanishes completely, so $N_A = J_A^* = -D_{AB} dC_A/dz$.\n- **Stagnant $B$ ($N_B = 0$):** Bulk drift boosts total transport: $N_A = \\frac{-c D_{AB}}{1 - x_A}\\frac{dx_A}{dz}$.",
      ],
    },
    {
      id: "tp10-s2",
      heading: "10.2 Pressure & Temperature Scaling: Gases vs. Liquid Metals",
      body: [
        "- **Binary Gases (Chapman–Enskog Kinetic Theory):** Lowering total pressure spreads gas molecules apart (**longer mean free path**), while heating speeds molecules up: **$D_{AB,\\text{gas}} \\propto \\frac{T^{3/2}}{P}$** ($D_{AB} \\sim 10^{-5}\\text{ m}^2/\\text{s}$ at $300\\text{ K}, 1\\text{ atm}$).\n- **Dilute Liquid Metals & Slags (Stokes–Einstein Relation):** Treating a diffusing solute sphere of radius $r_A$ drifting through liquid solvent of viscosity $\\mu$ relates diffusivity directly to thermal energy $k_B T$ and inverse viscosity:",
        "$$D_{AB,\\text{liq}} = \\frac{k_B T}{6\\pi\\,\\mu\\, r_A} \\quad \\text{(no-slip)} \\qquad \\text{or} \\qquad \\frac{k_B T}{4\\pi\\,\\mu\\, r_A} \\quad \\text{(slip, typical for liquid metals!)}$$",
        "Hence in liquids, $D_{AB} \\sim 10^{-9}\\text{ m}^2/\\text{s}$ (about $10^4\\times$ slower than gases) and $D\\mu/T \\approx \\text{constant}$!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp10-ex1",
      title: "Scaling Gas Diffusivity from STP to Blast Furnace Shaft Conditions",
      problem:
        "Binary diffusivity of $\\text{CO–CO}_2$ at $T_1 = 298\\text{ K}$ and $P_1 = 1.0\\text{ atm}$ is $D_1 = 1.6 \\times 10^{-5}\\text{ m}^2/\\text{s}$. Estimate $D_2$ inside a pressurized blast furnace stack at $T_2 = 1192\\text{ K}$ and $P_2 = 3.0\\text{ atm}$.",
      steps: [
        "Apply Chapman–Enskog kinetic scaling $D_{AB} \\propto T^{3/2}/P$ (actually $T^{1.75}/P$ empirically; $3/2$ in hard-sphere kinetic theory):",
        "$$\\frac{D_2}{D_1} = \\left(\\frac{T_2}{T_1}\\right)^{3/2}\\left(\\frac{P_1}{P_2}\\right) = \\left(\\frac{1192}{298}\\right)^{1.5}\\left(\\frac{1}{3}\\right) = (4.0)^{1.5}(0.3333) = \\frac{8}{3} = 2.67$$",
        "$D_2 = 1.6 \\times 10^{-5} \\times 2.67 = 4.27 \\times 10^{-5}\\text{ m}^2/\\text{s}$.",
      ],
      answer: "$D_{AB} \\approx 4.27 \\times 10^{-5}\\text{ m}^2/\\text{s}$.",
    },
    {
      id: "tp10-ex2",
      title: "Stokes–Einstein Diffusivity of Carbon in Liquid Iron at 1600 °C",
      problem:
        "Estimate liquid diffusivity of carbon ($r_C \\approx 0.77\\text{ \\AA} = 7.7\\times 10^{-11}\\text{ m}$) in molten iron at $1873\\text{ K}$ ($\\mu = 5.6\\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$) using the slip Stokes–Einstein formula $D = k_B T / (4\\pi\\mu r_A)$.",
      steps: [
        "Numerator: $k_B T = (1.381 \\times 10^{-23})(1873) = 2.587 \\times 10^{-20}\\text{ J}$.",
        "Denominator: $4\\pi (5.6\\times 10^{-3})(7.7\\times 10^{-11}) = 5.419 \\times 10^{-12}$.",
        "Divide: $D = 2.587\\times 10^{-20} / 5.419\\times 10^{-12} = 4.77 \\times 10^{-9}\\text{ m}^2/\\text{s}$.",
      ],
      answer: "$D_C \\approx 4.8 \\times 10^{-9}\\text{ m}^2/\\text{s}$ (closely matches measured metallurgical values!).",
    },
  ],
  checkpoints: [
    {
      id: "tp10-q1",
      prompt: "In an ideal gas mixture, increasing pressure $4\\times$ at fixed temperature causes binary gas diffusivity $D_{AB}$ to:",
      options: ["Increase $4\\times$", "Decrease to $1/4$ (inverse to $P$)", "Remain unchanged", "Decrease to $1/2$"],
      correctIndex: 1,
      explanation: "Because mean free path $\\lambda \\propto 1/P$, $D_{AB,\\text{gas}} \\propto T^{3/2}/P$ drops $4\\times$ when pressure quadruples.",
    },
    {
      id: "tp10-q2",
      prompt: "According to the Stokes–Einstein relation for liquid solutions, lowering liquid slag viscosity by half at constant temperature will roughly:",
      options: ["Halve diffusivity $D$", "Double diffusivity $D$", "Quadruple diffusivity $D$", "Leave $D$ unaffected"],
      correctIndex: 1,
      explanation: "$D \\propto T / \\mu$; thinner slag ($\\mu$ drops) lets solute ions migrate proportionally faster.",
    },
    {
      id: "tp10-q3",
      prompt: "Under what specific transport situation does stationary-frame molar flux $N_A$ equal pure diffusive flux $J_A^* = -c D_{AB}\\,dx_A/dz$ exactly?",
      options: [
        "Stagnant $B$ ($N_B = 0$)",
        "Equimolar counter-diffusion ($N_A + N_B = 0$)",
        "Pure bulk plug flow",
        "Zero concentration gradient",
      ],
      correctIndex: 1,
      explanation: "When $N_A = -N_B$, the bulk advection term $x_A(N_A + N_B)$ identically vanishes.",
    },
  ],
};
