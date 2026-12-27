import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-04",
  number: 4,
  partLabel: "Part I · Momentum Transport",
  title: "Dimensional Analysis, Friction Factors & Macroscopic Balances",
  subtitle:
    "Buckingham Pi & geometric/Froude/Reynolds similarity, Fanning friction factor f, Stokes' terminal settling law, Ergun packed-bed blast-furnace pressure drop, and Bernoulli head loss.",
  sourceRefs: ["Bird et al. Ch. 5, Ch. 6 & Ch. 7 (§5.1–§7.5)"],
  estimatedMins: 28,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Fanning friction factor Stokes terminal velocity Ergun packed bed Bernoulli",
  sections: [
    {
      id: "tp04-s1",
      heading: "4.1 Dimensional Similarity & Pipe Fanning Friction Factor f",
      body: [
        "When 3D turbulent flow resists closed-form ODE integration, we express dimensionless drag force via a **friction factor**. Using Bird's **Fanning friction factor ($f$)** (watch carefully: Darcy–Weisbach $f_D = 4 f_{\\text{Fanning}}$!):",
        "$$F_k = A \\cdot K \\cdot f, \\qquad \\text{Pipe: } f = \\frac{\\tau_w}{\\frac{1}{2}\\rho\\langle v\\rangle^2} = \\frac{D\\,\\Delta P}{2\\,\\rho\\langle v\\rangle^2 L}$$",
        "- **Laminar circular pipe ($\\text{Re} < 2100$):** Comparing against Hagen–Poiseuille yields exact **$\\;f = 16/\\text{Re}$** (Darcy $f_D = 64/\\text{Re}$).\n- **Turbulent smooth pipe ($4000 < \\text{Re} < 10^5$):** Blasius empirical correlation gives $f = 0.0791\\,\\text{Re}^{-1/4}$ (roughness $\\varepsilon/D$ dominates at still higher $\\text{Re}$ on Moody chart).",
      ],
    },
    {
      id: "tp04-s2",
      heading: "4.2 Creeping Sphere Settling (Stokes' Law) & Packed Beds (Ergun)",
      body: [
        "A rising non-metallic alumina inclusion or settling ore particle of diameter $D_p$ and density $\\rho_p$ inside fluid $(\\rho_f, \\mu)$ reaches constant **terminal settling velocity $v_t$** when net gravity-minus-buoyancy force balances fluid drag. At very low particle Reynolds number ($\\text{Re}_p = \\rho_f v_t D_p / \\mu < 0.1$, **creeping Stokes regime**), drag force equals $F_D = 3\\pi\\mu D_p v_t$ ($C_D = 24/\\text{Re}_p$), yielding **Stokes' Law**:",
        "$$v_t = \\frac{(\\rho_p - \\rho_f)\\, g\\, D_p^2}{18\\,\\mu}$$",
        "**Packed Columns & Blast Furnace Burden (Ergun Equation):** Gas blown upward through a packed bed of ore/coke pellets of diameter $D_p$, bed height $L$, void fraction $\\varepsilon$, and superficial velocity $v_0 = Q / A_{\\text{column}}$ suffers pressure drop summing viscous **Blake–Kozeny** ($\\propto v_0$) and inertial **Burke–Plummer** ($\\propto v_0^2$) terms (**Ergun Equation**):",
        "$$\\frac{\\Delta P}{L} = 150\\frac{\\mu\\, v_0}{D_p^2}\\frac{(1-\\varepsilon)^2}{\\varepsilon^3} + 1.75\\frac{\\rho\\, v_0^2}{D_p}\\frac{1-\\varepsilon}{\\varepsilon^3}$$",
        "Notice the $\\varepsilon^3$ sensitivity: crushing coke or accumulating fine ore dust that drops burden voidage $\\varepsilon$ even by $20\\%$ causes blast-furnace pressure drop to skyrocket (**burden hanging**!).",
      ],
    },
    {
      id: "tp04-s3",
      heading: "4.3 Macroscopic Energy Balance (Engineering Bernoulli with Friction)",
      body: [
        "Between inlet station $1$ and outlet station $2$ of a pipe network with pump shaft work $\\hat{W}_s$ (into fluid $= -\\hat{W}_m$) and irreversible viscous head loss $\\hat{E}_v = \\sum \\frac{2 f L \\langle v\\rangle^2}{D}$ (or $K_{\\text{fitting}} \\frac{\\langle v\\rangle^2}{2}$):",
        "$$\\frac{P_1}{\\rho} + \\frac{\\langle v_1\\rangle^2}{2\\alpha_1} + g z_1 + \\hat{W}_{\\text{pump}} = \\frac{P_2}{\\rho} + \\frac{\\langle v_2\\rangle^2}{2\\alpha_2} + g z_2 + \\hat{E}_v$$",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp04-ex1",
      title: "Flotation Removal Time of Alumina Inclusion in Liquid Steel (Stokes)",
      problem:
        "Calculate the terminal float-out velocity of a spherical $\\text{Al}_2\\text{O}_3$ inclusion ($D_p = 40\\,\\mu\\text{m},\\; \\rho_p = 3950\\text{ kg/m}^3$) rising through stagnant liquid steel ($\\rho_f = 7000\\text{ kg/m}^3,\\; \\mu = 5.6\\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$), and check $\\text{Re}_p$.",
      steps: [
        "Since $\\rho_f > \\rho_p$, the inclusion floats upward at speed magnitude $v_t = \\frac{(7000 - 3950)(9.81)(40\\times 10^{-6})^2}{18(5.6\\times 10^{-3})}$.",
        "Numerator $= (3050)(9.81)(1.60\\times 10^{-9}) = 4.787 \\times 10^{-5}$. Denominator $= 0.1008$.",
        "$v_t = 4.75 \\times 10^{-4}\\text{ m/s} = 0.475\\text{ mm/s}$ (roughly $28.5\\text{ mm/min}$—slow, which is why gentle argon bubbling is used to float tiny inclusions!).",
        "Verify Stokes regime: $\\text{Re}_p = \\frac{7000(4.75\\times 10^{-4})(40\\times 10^{-6})}{5.6\\times 10^{-3}} = 0.0237 < 0.1$ (strictly valid!).",
      ],
      answer: "$v_t = 0.475\\text{ mm/s}$ upward ($\\text{Re}_p = 0.024$).",
    },
    {
      id: "tp04-ex2",
      title: "Effect of Bed Voidage on Blast Furnace Pressure Drop (Ergun)",
      problem:
        "In a cold packed bed dominated by viscous drag ($\\text{Re}_p < 10$), if unscreened fines reduce bed voidage $\\varepsilon$ from $0.45$ to $0.35$ at constant gas superficial flow $v_0$, by what factor does pressure gradient $\\Delta P / L$ increase?",
      steps: [
        "From Blake–Kozeny viscous Ergun term, $\\Delta P / L \\propto \\frac{(1 - \\varepsilon)^2}{\\varepsilon^3}$.",
        "At $\\varepsilon_1 = 0.45$: $(1 - 0.45)^2 / 0.45^3 = 0.3025 / 0.09113 = 3.319$.",
        "At $\\varepsilon_2 = 0.35$: $(1 - 0.35)^2 / 0.35^3 = 0.4225 / 0.04288 = 9.854$.",
        "Ratio: $9.854 / 3.319 = 2.97\\times$ higher pressure drop!",
      ],
      answer: "Dropping voidage from $0.45$ to $0.35$ nearly triples ($2.97\\times$) the blast pressure drop.",
    },
  ],
  checkpoints: [
    {
      id: "tp04-q1",
      prompt: "For fully developed laminar pipe flow, Bird's Fanning friction factor $f$ equals:",
      options: ["$64/\\text{Re}$", "$16/\\text{Re}$", "$0.0791\\,\\text{Re}^{-1/4}$", "$24/\\text{Re}$"],
      correctIndex: 1,
      explanation:
        "Fanning $f = 16/\\text{Re}$ (whereas Darcy–Weisbach $f_D = 4 f = 64/\\text{Re}$, and sphere creeping drag $C_D = 24/\\text{Re}_p$).",
    },
    {
      id: "tp04-q2",
      prompt: "By Stokes' Law, if inclusion clustering doubles particle diameter from $25\\,\\mu\\text{m}$ to $50\\,\\mu\\text{m}$, its float-out speed rises by:",
      options: ["$2\\times$", "$4\\times$", "$8\\times$", "$\\sqrt{2}\\times$"],
      correctIndex: 1,
      explanation: "Because $v_t \\propto D_p^2$, doubling inclusion diameter quadruples rising velocity!",
    },
    {
      id: "tp04-q3",
      prompt: "Which dimensionless number governs free-surface wave gravity modeling (e.g., open-channel slag launders and tundish pouring waves)?",
      options: [
        "Prandtl number ($\\nu/\\alpha$)",
        "Froude number ($\\text{Fr} = V^2 / (gL)$)",
        "Biot number ($hL/k$)",
        "Schmidt number ($\\nu/D_{AB}$)",
      ],
      correctIndex: 1,
      explanation: "Froude number compares inertial force to gravitational force ($V^2/(gL)$), essential for free-surface water modeling.",
    },
  ],
};
