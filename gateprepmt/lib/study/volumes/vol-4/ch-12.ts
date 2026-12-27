import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-12",
  number: 12,
  partLabel: "Part III · Mass Transport",
  title: "Convective Mass Transfer (Sh, Sc) & Shrinking-Core Kinetics",
  subtitle:
    "Mass transfer coefficient k_c, Sherwood & Schmidt analogy (Ranz–Marshall mass, Chilton–Colburn j_D = j_H = f/2), and Yagi–Kunii unreacted shrinking-core pellet reduction model.",
  sourceRefs: ["Bird et al. Ch. 19–22 (§19.1–§22.5)"],
  estimatedMins: 28,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Sherwood Schmidt Chilton-Colburn shrinking core Yagi-Kunii gas-solid kinetics",
  sections: [
    {
      id: "tp12-s1",
      heading: "12.1 Convective Mass Transfer & Chilton–Colburn Analogy",
      body: [
        "Replacing temperature gradient with concentration difference defines convective mass transfer coefficient $k_c$ ($\\text{m/s}$): $N_A = k_c (C_{As} - C_{Ab})$. Simply swap $\\text{Nu} \\to \\text{Sherwood Number } \\text{Sh} = \\frac{k_c D}{D_{AB}}$ and $\\text{Pr} \\to \\text{Schmidt Number } \\text{Sc} = \\frac{\\nu}{D_{AB}}$ in every heat-transfer formula!",
        "- **Turbulent Pipe:** $\\text{Sh} = 0.023\\,\\text{Re}^{0.8}\\,\\text{Sc}^{1/3}$.\n- **Single Sphere (Ranz–Marshall / Frössling):** $\\text{Sh} = 2 + 0.6\\,\\text{Re}_p^{1/2}\\,\\text{Sc}^{1/3}$.\n- **Chilton–Colburn Analogy ($j$-factors):** Relates momentum drag ($f/2$), heat ($j_H$), and mass ($j_D$) simultaneously:",
        "$$j_H = \\frac{\\text{Nu}}{\\text{Re}\\,\\text{Pr}^{1/3}} = j_D = \\frac{\\text{Sh}}{\\text{Re}\\,\\text{Sc}^{1/3}} = \\frac{f}{2}$$",
        "Look how powerful this is: measuring fluid pressure drop ($f$) or heat loss ($h$) immediately predicts convective mass-transfer rate $k_c$ in the exact same furnace geometry!",
      ],
    },
    {
      id: "tp12-s2",
      heading: "12.2 The Shrinking-Core Model for Roasting & Oxide Pellet Reduction",
      body: [
        "When $\\text{CO}$ reduces a spherical hematite pellet ($\\text{Fe}_2\\text{O}_3 \\to \\text{Fe}$, radius $R$) or $\\text{O}_2$ roasts a sulphide particle, reaction starts on the outer skin and an unreacted oxide core ($r_c$) shrinks inward inside a porous product shell (**Unreacted Shrinking-Core Model**). Tracking fractional conversion $X_B = 1 - (r_c / R)^3$ identifies **three distinct rate-controlling time laws** for complete conversion time $\\tau$:",
      ],
      table: {
        caption: "Table 12.1 — Three Rate-Controlling Regimes of Spherical Shrinking-Core Kinetics ($X_B = 1 - (r_c/R)^3$)",
        headers: ["Controlling Resistance", "Conversion–Time Equation", "Complete Conversion Time $\\tau$ Scaling", "Diagnostic Sign"],
        rows: [
          ["**1. External Gas-Film Diffusion**", "$\\frac{t}{\\tau} = X_B$", "$\\tau \\propto R^{1.5\\text{–}2}$ (faster flow drops $\\tau$)", "Depends strongly on gas speed; low apparent $E_a$"],
          ["**2. Porous Ash / Shell Diffusion**", "$\\frac{t}{\\tau} = 1 - 3(1 - X_B)^{2/3} + 2(1 - X_B)$", "$\\tau = \\frac{\\rho_B R^2}{6 b D_{\\text{eff}} C_{Ab}} \\propto R^2$", "Independent of gas speed; scales with $R^2$"],
          ["**3. Chemical Interface Reaction**", "$\\frac{t}{\\tau} = 1 - (1 - X_B)^{1/3}$", "$\\tau = \\frac{\\rho_B R}{b k_s C_{Ab}} \\propto R^1$", "Independent of gas speed; **huge $E_a$**; linear in $R$"],
        ],
      },
      diagram: {
        id: "shrinking-core",
        title: "Interactive Unreacted Shrinking-Core Reduction Explorer",
        source: "Bird Ch. 19–22 / H.S. Ray Ch. 2",
        caption:
          "Compare radial conversion profiles and pellet-radius scaling across gas-film, porous product-shell, and surface-reaction rate control.",
      },
      note: {
        title: "Exam Shortcut: Spotting the Controlling Mechanism from Particle Size Scaling",
        text: "If grinding ore particles to **half the diameter** cuts complete reduction/leaching time $\\tau$ by **$2\\times$** ($\\tau \\propto R$), chemical reaction controls; if time drops **$4\\times$** ($\\tau \\propto R^2$), porous ash-layer diffusion controls!",
      },
    },
  ],
  workedExamples: [
    {
      id: "tp12-ex1",
      title: "Computing Steel Decarburization Mass-Transfer Coefficient via Chilton–Colburn",
      problem:
        "During ladle degassing, dissolved nitrogen diffuses toward argon bubbles at $\\text{Re} = 10{,}000$ where friction factor $f = 0.008$. If liquid $\\nu = 8\\times 10^{-7}\\text{ m}^2/\\text{s}$ and $\\text{Sc} = 200$, use the Chilton–Colburn analogy $k_c / V = (f/2)\\text{Sc}^{-2/3}$ to find the Stanton number ($k_c / V$).",
      steps: [
        "Note $j_D = \\frac{\\text{Sh}}{\\text{Re}\\,\\text{Sc}^{1/3}} = \\frac{k_c}{V}\\text{Sc}^{2/3} = \\frac{f}{2}$.",
        "Evaluate $f/2 = 0.008 / 2 = 0.0040$.",
        "Compute $\\text{Sc}^{2/3} = (200)^{2/3} = 34.20$.",
        "Stanton mass number: $\\text{St}_m = \\frac{k_c}{V} = \\frac{0.0040}{34.20} = 1.17 \\times 10^{-4}$.",
      ],
      answer: "$\\text{St}_m = k_c / V = 1.17 \\times 10^{-4}$.",
    },
    {
      id: "tp12-ex2",
      title: "Shrinking-Core Time Under Chemical vs. Ash-Diffusion Control",
      problem:
        "A $10\\text{ mm}$ zinc blende pellet reacts completely in $20\\text{ min}$ under **chemical reaction control** in an oxygen roaster. **(a)** How long does $X_B = 87.5\\%$ ($0.875$) conversion take? **(b)** How long would full conversion take for a $5\\text{ mm}$ pellet under identical conditions?",
      steps: [
        "(a) Chemical interface control obeys $t / \\tau = 1 - (1 - X_B)^{1/3}$.",
        "At $X_B = 0.875$: $(1 - 0.875)^{1/3} = (0.125)^{1/3} = 0.50$. So $t = 20(1 - 0.50) = 10.0\\text{ min}$!",
        "(b) Since $\\tau \\propto R$ under chemical control, halving pellet diameter from $10\\text{ mm}$ to $5\\text{ mm}$ cuts $\\tau$ in half: $\\tau_2 = 20 / 2 = 10.0\\text{ min}$.",
      ],
      answer: "(a) $10.0\\text{ min}$ to reach $87.5\\%$; (b) $10.0\\text{ min}$ full conversion for $5\\text{ mm}$ pellet.",
    },
  ],
  checkpoints: [
    {
      id: "tp12-q1",
      prompt: "In Chilton–Colburn analogy ($j_D = j_H = f/2$), doubling the friction factor $f$ in turbulent pipe flow at fixed $\\text{Re}$ and $\\text{Sc}$ will:",
      options: [
        "Halve mass-transfer rate $k_c$",
        "Double the mass-transfer coefficient $k_c$ and heat-transfer coefficient $h$ proportionally",
        "Have no effect on mass transport",
        "Change Schmidt number only",
      ],
      correctIndex: 1,
      explanation: "Because $j_D = \\frac{k_c}{V}\\text{Sc}^{2/3} = f/2$, raising $f$ increases eddy mixing proportionally for momentum, heat, and mass.",
    },
    {
      id: "tp12-q2",
      prompt: "During gas–solid reduction of an ore pellet, doubling pellet diameter increases total reaction time $\\tau$ by **$4\\times$**. Which step is rate-limiting?",
      options: [
        "Chemical surface reaction at the unreacted core",
        "Diffusion through the growing porous product (ash) shell",
        "Radiation from furnace roof",
        "External bulk gas convection only",
      ],
      correctIndex: 1,
      explanation: "$\\tau \\propto R^2$ is the exact scaling signature of product-shell (ash-layer) diffusion control.",
    },
    {
      id: "tp12-q3",
      prompt: "Under chemical-reaction shrinking-core control, reaching $87.5\\%$ conversion leaves remaining core radius $r_c / R$ equal to:",
      options: ["$0.125$", "$0.50$", "$0.875$", "$0.25$"],
      correctIndex: 1,
      explanation: "Since $X_B = 1 - (r_c/R)^3 = 0.875 \\implies (r_c/R)^3 = 0.125 \\implies r_c / R = 0.50$.",
    },
  ],
};
