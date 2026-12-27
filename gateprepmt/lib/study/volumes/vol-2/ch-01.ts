import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-01",
  number: 1,
  title: "Thermodynamics and Phase Diagrams",
  subtitle:
    "Why phases transform: Gibbs free energy vs. composition curves, chemical potential common-tangent construction, regular-solution miscibility gaps, and ternary equilibrium.",
  sourceRefs: ["Porter & Easterling Ch. 1 (§1.1–§1.10)"],
  estimatedMins: 28,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "common tangent chemical potential spinodal regular solution phase transformation",
  sections: [
    {
      id: "pt01-s1",
      heading: "1.1 Driving Force & Free Energy of Single-Component Systems",
      body: [
        "At constant temperature $T$ and pressure $P$, spontaneous change proceeds only toward lower **Gibbs free energy**: $G = H - TS$. Why does liquid water freeze below $0\\,^\\circ\\text{C}$? At high $T$, the $-TS$ term favors the high-entropy liquid; below $T_m$, lower enthalpy $H_S < H_L$ wins.",
        "Near the melting temperature $T_m$, enthalpy of fusion $L = \\Delta H_f = H_L - H_S$ and entropy of fusion $\\Delta S_f = L / T_m$ stay nearly constant over small undercoolings $\\Delta T = T_m - T$. Thus the bulk chemical **driving force for solidification** ($\\Delta G_v > 0$ magnitude) scales linearly with undercooling:",
        "$$\\Delta G = G_L - G_S = \\Delta H_f - T\\Delta S_f \\approx \\frac{L\\,\\Delta T}{T_m}$$",
        "Notice this clean first-order bridge: **zero undercooling ($\\Delta T = 0$) means zero driving force**, so a pure liquid at exact $T_m$ will sit liquid forever without solidification!",
      ],
    },
    {
      id: "pt01-s2",
      heading: "1.2 Gibbs Free Energy of Binary Solutions & Chemical Potential",
      body: [
        "Mixing $X_A$ moles of $A$ and $X_B = 1 - X_A$ moles of $B$ alters molar Gibbs free energy to $G = X_A G_A^0 + X_B G_B^0 + \\Delta G_{\\text{mix}}$, where $\\Delta G_{\\text{mix}} = \\Delta H_{\\text{mix}} - T\\Delta S_{\\text{mix}}$. Counting random arrangements of atoms on a lattice via Boltzmann's formula $S = k_B \\ln \\Omega$ gives the ideal configurational **entropy of mixing**:",
        "$$\\Delta S_{\\text{mix}}^{\\text{id}} = -R(X_A \\ln X_A + X_B \\ln X_B) > 0$$",
        "In a **regular solution** with nearest-neighbor bond energies ($\\varepsilon_{AA}, \\varepsilon_{BB}, \\varepsilon_{AB}$), unlike bonds create an enthalpy term $\\Delta H_{\\text{mix}} = \\Omega X_A X_B$, where interaction parameter $\\Omega = N_A z\\left[\\varepsilon_{AB} - \\frac{1}{2}(\\varepsilon_{AA} + \\varepsilon_{BB})\\right]$:\n- **$\\Omega < 0$** (exothermic, $A\\text{–}B$ pairs preferred): promotes **ordering** or compound formation.\n- **$\\Omega > 0$** (endothermic, $A\\text{–}A$ and $B\\text{–}B$ clustering preferred): at low temperatures where $\\Omega$ overwhelms $-T\\Delta S_{\\text{mix}}$, the $G\\text{–}X$ curve develops an upward hump and splits into a **miscibility gap** below critical temperature $T_c = \\Omega / (2R)$!",
        "Drawing the tangent line to the molar $G\\text{–}X_B$ curve at composition $X_B$ yields vertical axis intercepts at $X_B = 0$ and $X_B = 1$ equal precisely to the **chemical potentials** $\\mu_A$ and $\\mu_B$:",
        "$$G = X_A \\mu_A + X_B \\mu_B, \\qquad \\mu_i = G_i^0 + RT\\ln a_i$$",
      ],
      diagram: {
        id: "regular-solution",
        title: "Interactive Free-Energy–Composition & Miscibility Gap Explorer",
        source: "Porter & Easterling §1.3–1.5 / Gaskell Ch. 10",
        caption:
          "Adjust $\\Omega$ and $T$ to see how $\\Delta G_{\\text{mix}} = \\Omega X(1-X) + RT[X\\ln X + (1-X)\\ln(1-X)]$ bends into two minima, establishing the common-tangent solvus and inner spinodal ($d^2G/dX^2 = 0$).",
      },
    },
    {
      id: "pt01-s3",
      heading: "1.3 Common-Tangent Construction & Gibbs–Thomson Capillarity",
      body: [
        "Between any two coexisting phases $\\alpha$ and $\\beta$, chemical equilibrium requires equal chemical potential of every species: **$\\mu_A^\\alpha = \\mu_A^\\beta$** and **$\\mu_B^\\alpha = \\mu_B^\\beta$**. Geometrically, two curves have identical vertical intercepts at $X=0$ and $X=1$ if and only if they share a single **common tangent line**!",
        "Porter & Easterling emphasize an additional crucial effect when second-phase particles are small (spheres of radius $r$ and interfacial energy $\\gamma$): the **Gibbs–Thomson (capillarity) effect**. Curvature raises the internal pressure by $\\Delta P = 2\\gamma/r$, adding extra molar free energy $\\Delta G_\\gamma = \\frac{2\\gamma V_m}{r}$ to the $\\beta$ $G\\text{–}X$ curve. Shifting $G_\\beta$ upward shifts the common-tangent contact point rightward toward **higher matrix solubility**:",
        "$$X_r = X_\\infty \\exp\\left(\\frac{2\\gamma V_m}{r R T}\\right) \\approx X_\\infty\\left(1 + \\frac{2\\gamma V_m}{r R T}\\right)$$",
        "Smaller precipitates therefore have higher equilibrium solute solubility in the surrounding matrix than large precipitates—the exact thermodynamic engine driving **Ostwald ripening**.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pt01-ex1",
      title: "Calculating Chemical Driving Force for Undercooling Copper",
      problem:
        "Pure copper melts at $T_m = 1356\\text{ K}$ with latent heat of fusion $L = 13.05\\text{ kJ/mol}$ and molar volume $V_m = 7.11 \\times 10^{-6}\\text{ m}^3/\\text{mol}$. Estimate the volumetric driving force $\\Delta G_v$ ($\\text{MJ/m}^3$) at an undercooling of $\\Delta T = 200\\text{ K}$.",
      steps: [
        "Molar free energy change: $\\Delta G_m = \\frac{L\\,\\Delta T}{T_m} = \\frac{13050 \\times 200}{1356} = 1924.8\\text{ J/mol}$.",
        "Convert to volumetric driving force by dividing by molar volume $V_m$:",
        "$$\\Delta G_v = \\frac{1924.8\\text{ J/mol}}{7.11 \\times 10^{-6}\\text{ m}^3/\\text{mol}} = 2.707 \\times 10^8\\text{ J/m}^3 = 270.7\\text{ MJ/m}^3$$",
      ],
      answer: "$\\Delta G_v \\approx 271\\text{ MJ/m}^3$.",
    },
    {
      id: "pt01-ex2",
      title: "Capillarity Solubility Enhancement Around a 5 nm Precipitate",
      problem:
        "A spherical $\\beta$ precipitate of radius $r = 5.0\\text{ nm}$, interfacial energy $\\gamma = 0.40\\text{ J/m}^2$, and molar volume $V_m = 1.0 \\times 10^{-5}\\text{ m}^3/\\text{mol}$ sits in an $\\alpha$ matrix at $T = 600\\text{ K}$. Find the percentage increase in local matrix solubility $X_r / X_\\infty$.",
      steps: [
        "Compute dimensionless Gibbs–Thomson exponent: $\\frac{2\\gamma V_m}{r R T} = \\frac{2(0.40)(1.0\\times 10^{-5})}{(5.0\\times 10^{-9})(8.314)(600)} = \\frac{8.0\\times 10^{-6}}{2.494\\times 10^{-5}} = 0.3207$.",
        "Evaluate $X_r / X_\\infty = \\exp(0.3207) = 1.378$ (a $+37.8\\%$ increase over planar equilibrium!).",
      ],
      answer: "Solubility around the $5\\text{ nm}$ particle is $37.8\\%$ higher than at a flat interface.",
    },
  ],
  checkpoints: [
    {
      id: "pt01-q1",
      prompt: "Geometrically on a binary $G\\text{–}X$ diagram at fixed $T, P$, thermodynamic phase equilibrium between $\\alpha$ and $\\beta$ corresponds to:",
      options: [
        "Minimum point of the $\\alpha$ curve alone",
        "Intersection point where $G_\\alpha = G_\\beta$",
        "The two compositions touched by a single common tangent line",
        "The inflection points where $d^2G/dX^2 = 0$",
      ],
      correctIndex: 2,
      explanation:
        "A common tangent line equates both the $X=0$ intercept ($\\mu_A^\\alpha = \\mu_A^\\beta$) and $X=1$ intercept ($\\mu_B^\\alpha = \\mu_B^\\beta$).",
    },
    {
      id: "pt01-q2",
      prompt: "In a regular solution miscibility gap, why do coarse precipitates grow at the expense of tiny precipitates during prolonged aging?",
      options: [
        "Tiny precipitates have higher vacancy formation energy",
        "Gibbs–Thomson curvature raises solute solubility around small particles, driving diffusion toward large ones",
        "Dislocations slice large precipitates into smaller fragments",
        "Entropy of mixing reverses sign at high $r$",
      ],
      correctIndex: 1,
      explanation:
        "$X_r \\propto \\exp(2\\gamma V_m / rRT)$ creates a concentration gradient from small high-curvature particles to large low-curvature particles (Ostwald ripening).",
    },
    {
      id: "pt01-q3",
      prompt: "For a regular solution with $\\Omega = +32\\text{ kJ/mol}$, below what upper critical temperature $T_c$ does phase separation appear?",
      options: ["$962\\text{ K}$", "$1924\\text{ K}$", "$3848\\text{ K}$", "$481\\text{ K}$"],
      correctIndex: 1,
      explanation: "$T_c = \\Omega / (2R) = 32000 / (2 \\times 8.314) = 1924\\text{ K}$.",
    },
  ],
};
