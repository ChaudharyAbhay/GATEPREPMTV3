import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-11",
  number: 11,
  partLabel: "Part III · Mass Transport",
  title: "Shell Mass Balances: Stagnant Film & Equimolar Diffusion",
  subtitle:
    "Stefans tube evaporation across stagnant gas (log-mean driving force), equimolar counter-diffusion (Boudouard/CO–CO2 exchange), and heterogeneous surface-reaction coupling (Damköhler).",
  sourceRefs: ["Bird et al. Ch. 18 (§18.1–§18.5)"],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "stagnant film Stefan tube log mean equimolar counter diffusion",
  sections: [
    {
      id: "tp11-s1",
      heading: "11.1 Diffusion Through a Stagnant Gas Film (Stefan Problem)",
      body: [
        "Suppose liquid zinc at bottom of a vertical crucible evaporates steadily ($A$), diffusing upward across gas column thickness $L = z_2 - z_1$ filled with inert argon gas ($B$) that cannot cross the liquid surface (**$N_B = 0$**).",
        "Substituting $N_B = 0$ into $N_A = x_A N_A - c D_{AB}(dx_A/dz)$ isolates $N_A = \\frac{-c D_{AB}}{1 - x_A}\\frac{dx_A}{dz}$. Because steady state requires $dN_A / dz = 0$ ($N_A = \\text{const}$), integrating from $z_1\\,(x_{A1})$ to $z_2\\,(x_{A2})$ yields **Stefan's Stagnant-Film Equation**:",
        "$$N_A = \\frac{c\\, D_{AB}}{L}\\ln\\left(\\frac{1 - x_{A2}}{1 - x_{A1}}\\right) = \\frac{c\\, D_{AB}}{L\\, x_{B,\\text{lm}}}(x_{A1} - x_{A2})$$",
        "Notice the **logarithmic-mean inert fraction** $x_{B,\\text{lm}} = \\frac{x_{B2} - x_{B1}}{\\ln(x_{B2}/x_{B1})} < 1$: because evaporating $A$ sweeps extra bulk flow upward, stagnant-film flux is always **larger** than naive equimolar flux $(c D_{AB}/L)(x_{A1}-x_{A2})$ by $1/x_{B,\\text{lm}}$!",
      ],
    },
    {
      id: "tp11-s2",
      heading: "11.2 Equimolar Counter-Diffusion & Surface-Reaction Coupling",
      body: [
        "Compare gaseous reduction inside a boundary film around FeO: $\\text{CO}(g)$ diffuses *inward* to the oxide surface ($N_{\\text{CO}} = +N$) and every mole reacted returns as **one** mole of $\\text{CO}_2(g)$ outward ($N_{\\text{CO}_2} = -N$). Here $N_A + N_B = 0$, so concentration drops strictly linearly across film thickness $L$:",
        "$$N_A = \\frac{c\\, D_{AB}}{L}(x_{A1} - x_{A2}) = \\frac{D_{AB}}{R T L}(p_{A1} - p_{A2})$$",
        "What if a chemical reaction occurs on the solid catalytic/ore surface at rate $N_A = k_s C_{As}$ in series with film diffusion $k_c(C_{Ab} - C_{As})$? Setting equal steady-state rates reveals **series resistance** ($1/k_{\\text{overall}} = 1/k_c + 1/k_s$): at low $T$, surface chemistry is slow (**chemical control**); at high furnace $T$, $k_s \\to \\infty$ so gas diffusion through the boundary film controls rate (**mass-transfer control**).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp11-ex1",
      title: "Evaporation Flux of Zinc Vapor Through Stagnant Argon",
      problem:
        "Molten zinc evaporates across a $5.0\\text{ mm}$ stagnant argon boundary film at $1000\\text{ K},\\; 1\\text{ atm}$ ($c = P/(RT) = 12.19\\text{ mol/m}^3$, $D_{\\text{Zn–Ar}} = 1.2 \\times 10^{-4}\\text{ m}^2/\\text{s}$). If equilibrium Zn mole fraction at liquid surface is $x_{A1} = 0.25$ and bulk stream $x_{A2} = 0.00$, compute steady evaporation flux $N_{\\text{Zn}}$.",
      steps: [
        "Since argon cannot dissolve into liquid zinc, $N_B = 0$ (Stefan stagnant film).",
        "Compute $x_{B1} = 1 - 0.25 = 0.75$ and $x_{B2} = 1.00$.",
        "$N_{\\text{Zn}} = \\frac{c D_{AB}}{L}\\ln\\left(\\frac{1 - 0}{1 - 0.25}\\right) = \\frac{(12.19)(1.2\\times 10^{-4})}{0.005}\\ln(1.3333)$.",
        "$= (0.2926)(0.2877) = 0.0842\\text{ mol/(m}^2\\cdot\\text{s)}$ ($\\sim 15\\%$ faster than $0.2926\\times 0.25 = 0.0732$ without bulk drift!).",
      ],
      answer: "$N_{\\text{Zn}} = 0.0842\\text{ mol/(m}^2\\cdot\\text{s)}$.",
    },
    {
      id: "tp11-ex2",
      title: "Identifying Diffusion vs. Surface Reaction Control",
      problem:
        "A solid carbon rod oxidizes in air via gas boundary transfer ($k_c = 0.050\\text{ m/s}$) in series with first-order surface reaction ($k_s = 0.200\\text{ m/s}$). Find the overall effective rate constant $k_{\\text{eff}}$ and determine what percentage of resistance lies in gas diffusion.",
      steps: [
        "Series resistances add: $\\frac{1}{k_{\\text{eff}}} = \\frac{1}{k_c} + \\frac{1}{k_s} = \\frac{1}{0.050} + \\frac{1}{0.200} = 20 + 5 = 25\\text{ s/m}$.",
        "Invert: $k_{\\text{eff}} = 1/25 = 0.040\\text{ m/s}$.",
        "Fraction of resistance in gas film $= 20 / 25 = 80\\%$ (predominantly **gas-film mass-transfer controlled**!).",
      ],
      answer: "$k_{\\text{eff}} = 0.040\\text{ m/s}$; $80\\%$ of resistance resides in gas-film diffusion.",
    },
  ],
  checkpoints: [
    {
      id: "tp11-q1",
      prompt: "When vaporizing species $A$ diffuses through stagnant non-diffusing gas $B$ ($N_B = 0$), the steady-state molar concentration profile $x_A(z)$ is:",
      options: [
        "Strictly linear",
        "Curved (exponential/logarithmic), because of outward Stefan bulk drift",
        "Parabolic",
        "Zero gradient everywhere",
      ],
      correctIndex: 1,
      explanation:
        "Only equimolar counter-diffusion yields a strictly linear $x_A(z)$ profile; $N_B = 0$ creates a logarithmic profile $\\ln[(1-x_A)/(1-x_{A1})] \\propto z$.",
    },
    {
      id: "tp11-q2",
      prompt: "What is the effective activation energy observed when a gas–solid reaction operates purely under **gas boundary-layer diffusion control** at high temperature?",
      options: [
        "Huge ($150\\text{–}300\\text{ kJ/mol}$)",
        "Very small ($\\sim 5\\text{–}20\\text{ kJ/mol}$, since $D_{\\text{gas}} \\propto T^{3/2}$ depends weakly on $T$)",
        "Negative",
        "Strictly equal to enthalpy of melting",
      ],
      correctIndex: 1,
      explanation:
        "Gas-phase diffusion varies mildly with temperature ($T^{1.5}$ gives apparent $Q_{\\text{app}} < 20\\text{ kJ/mol}$), in sharp contrast to chemical/solid-state steps ($>100\\text{ kJ/mol}$).",
    },
    {
      id: "tp11-q3",
      prompt: "During BOF decarburization reaction $[\\text{C}] + [\\text{O}] \\to \\text{CO}$, if mass transfer coefficient $k_m$ limits carbon transport at low carbon ($<0.2\\%$), rate $d[\\text{C}]/dt$ depends linearly on:",
      options: ["Square of carbon", "Instantaneous bulk carbon concentration $[\\text{\\% C}]$", "Ambient pressure only", "Oxygen jet noise"],
      correctIndex: 1,
      explanation: "First-order mass transfer gives $-d[\\text{C}]/dt = k_m (A/V)([\\text{C}] - [\\text{C}]_{\\text{eq}}) \\propto [\\text{C}]$.",
    },
  ],
};
