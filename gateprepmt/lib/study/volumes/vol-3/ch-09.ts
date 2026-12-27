import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-09",
  number: 9,
  title: "Behavior of Solutions: Raoult, Henry & Regular Models",
  subtitle:
    "Partial molar quantities, Raoult's Law vs. Henry's Law, activity coefficient γ, Gibbs–Duhem integration, ideal vs. regular solution excess properties, and Ω = RT ln γ / (1-X)².",
  sourceRefs: ["Gaskell Ch. 9 (§9.1–§9.11)"],
  estimatedMins: 30,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Raoult Henry activity Gibbs-Duhem regular solution excess",
  sections: [
    {
      id: "th09-s1",
      heading: "9.1 Partial Molar Properties & Activity (Raoult vs. Henry)",
      body: [
        "Dissolving $1\\text{ mol}$ of liquid silicon into $100\\text{ mol}$ of liquid iron does not simply add the pure volume or enthalpy of pure Si—Si–Fe bonds are strongly exothermic! For any extensive property $Z$ ($V, H, S, G$), adding an infinitesimal mole $dn_i$ at constant $T, P,$ and remaining composition defines the **partial molar property $\\bar{Z}_i = (\\partial Z/\\partial n_i)_{T,P,n_j}$**, obeying $Z_m = \\sum X_i \\bar{Z}_i$. Specifically, partial molar Gibbs free energy is chemical potential: $\\bar{G}_i = \\mu_i$.",
        "To track departure from ideal bonding cleanly, Gaskell defines **thermodynamic activity ($a_i$)** relative to pure component standard state $G_i^0$:",
        "$$a_i = \\frac{p_i}{p_i^0} = \\gamma_i\\, X_i, \\qquad \\bar{G}_i - G_i^0 = RT\\ln a_i$$",
        "Look closely at the **two boundary laws** on every real solution's $a_i$ vs. $X_i$ curve:\n- **Raoult's Law (Solvent limit, $X_i \\to 1$):** As a component becomes almost pure, its neighbors are almost exclusively its own kind, so $a_i \\to X_i$ ($\\gamma_i \\to 1$).\n- **Henry's Law (Dilute solute limit, $X_j \\to 0$):** Every solute atom is surrounded completely by solvent atoms; doubling dilute solute doubles its vapor escape, giving linearity with a constant **Henrian activity coefficient $\\gamma_j^0$**: $a_j = \\gamma_j^0 X_j$. Notice: if $a_j$ lies **above** the ideal $a=X$ diagonal (**positive deviation**, $\\gamma > 1$, weak $A\\text{–}B$ attraction), then $\\gamma^0 > 1$; if below (**negative deviation**, $\\gamma < 1$, strong $A\\text{–}B$ compound tendency), $\\gamma^0 < 1$.",
      ],
    },
    {
      id: "th09-s2",
      heading: "9.2 The Gibbs–Duhem Equation",
      body: [
        "Because components share the same solution, their chemical potentials cannot vary independently! Taking the total differential of $G = \\sum n_i \\bar{G}_i$ and subtracting $dG = \\sum \\bar{G}_i\\,dn_i$ at constant $T, P$ gives the **Gibbs–Duhem Equation**:",
        "$$\\sum_i X_i\\, d\\bar{G}_i = 0 \\quad \\Longleftrightarrow \\quad X_A\\,d\\ln a_A + X_B\\,d\\ln a_B = 0 \\quad \\Longleftrightarrow \\quad X_A\\,d\\ln\\gamma_A + X_B\\,d\\ln\\gamma_B = 0$$",
        "Practically, this means **if component $A$ obeys Raoult's law over a composition range, component $B$ MUST obey Henry's law over that exact same range**, and measuring vapor pressure of volatile Zn in brass lets you integrate $\\ln\\gamma_{\\text{Cu}}$ directly across $0 \\le X_{\\text{Cu}} \\le 1$!",
      ],
    },
    {
      id: "th09-s3",
      heading: "9.3 Ideal, Nonideal (Excess) & Regular Solution Models",
      body: [
        "**Excess properties** isolate how a real solution differs from an ideal random mixture of identical mixing entropy ($Z^{\\text{xs}} = \\Delta Z_{\\text{mix}} - \\Delta Z_{\\text{mix}}^{\\text{id}}$):",
        "$$G^{\\text{xs}} = RT(X_A\\ln\\gamma_A + X_B\\ln\\gamma_B) = H^{\\text{xs}} - T S^{\\text{xs}}, \\qquad H^{\\text{xs}} = \\Delta H_{\\text{mix}}$$",
        "**Hildebrand's Regular Solution** is the simplest non-ideal model: nonzero enthalpy $\\Delta H_{\\text{mix}} = \\Omega\\,X_A X_B$ combined with *ideal* random entropy ($S^{\\text{xs}} = 0$, $\\Delta S_{\\text{mix}} = -R\\sum X_i\\ln X_i$). Differentiating $G^{\\text{xs}} = \\Omega X_A X_B$ with respect to moles gives symmetrical activities:",
        "$$RT\\ln\\gamma_A = \\Omega\\, X_B^2 = \\Omega(1 - X_A)^2, \\qquad RT\\ln\\gamma_B = \\Omega\\, X_A^2$$",
        "Notice how clean this is: as $X_A \\to 0$, $\\ln\\gamma_A^0 = \\Omega / (RT)$ (Henrian limit!), and as $X_A \\to 1$, $\\gamma_A \\to 1$ (Raoultian limit!).",
      ],
      diagram: {
        id: "regular-solution",
        title: "Interactive Regular Solution ΔG_mix, Activities & Miscibility Lab",
        source: "Gaskell Ch. 9–10",
        caption:
          "Vary $\\Omega$ across positive (endothermic) and negative (exothermic) alloy systems to watch $a_i(X)$ curve above/below the Raoultian diagonal.",
      },
    },
  ],
  workedExamples: [
    {
      id: "th09-ex1",
      title: "Computing Regular Solution Activity & Partial Enthalpy of Mixing",
      problem:
        "Liquid $\\text{Pb–Sn}$ behaves approximately as a regular solution with $\\Omega = +5600\\text{ J/mol}$. At $700\\text{ K}$ and $X_{\\text{Pb}} = 0.30$ ($X_{\\text{Sn}} = 0.70$), find $\\gamma_{\\text{Pb}}$, activity $a_{\\text{Pb}}$, and integral enthalpy of mixing $\\Delta H_{\\text{mix}}$.",
      steps: [
        "Apply regular solution activity formula for $\\text{Pb}$: $\\ln\\gamma_{\\text{Pb}} = \\frac{\\Omega}{RT} X_{\\text{Sn}}^2 = \\frac{5600}{(8.314)(700)}(0.70)^2 = (0.9622)(0.49) = 0.4715$.",
        "Exponentiate: $\\gamma_{\\text{Pb}} = e^{0.4715} = 1.602$ (positive deviation!).",
        "Activity: $a_{\\text{Pb}} = \\gamma_{\\text{Pb}} X_{\\text{Pb}} = 1.602 \\times 0.30 = 0.481$.",
        "Integral mixing enthalpy: $\\Delta H_{\\text{mix}} = \\Omega X_{\\text{Pb}} X_{\\text{Sn}} = 5600(0.30)(0.70) = +1176\\text{ J/mol}$.",
      ],
      answer: "$\\gamma_{\\text{Pb}} = 1.60$, $a_{\\text{Pb}} = 0.481$, $\\Delta H_{\\text{mix}} = +1.18\\text{ kJ/mol}$.",
    },
    {
      id: "th09-ex2",
      title: "Checking Thermodynamic Consistency via Gibbs–Duhem",
      problem:
        "For a binary $A\\text{–}B$ alloy at $1000\\text{ K}$, suppose component $A$ obeys $\\ln\\gamma_A = \\alpha X_B^2 + \\beta X_B^3$. What must $\\ln\\gamma_B$ satisfy at $X_B = 1$ (Raoult limit) and generally via Gibbs–Duhem?",
      steps: [
        "Apply Gibbs–Duhem $d\\ln\\gamma_B = -(X_A / X_B)\\, d\\ln\\gamma_A$.",
        "Differentiate $d\\ln\\gamma_A = (2\\alpha X_B + 3\\beta X_B^2)\\,dX_B$. Multiply by $-(1 - X_B)/X_B$:",
        "$d\\ln\\gamma_B = -(1 - X_B)(2\\alpha + 3\\beta X_B)\\,dX_B = -[2\\alpha + (3\\beta - 2\\alpha)X_B - 3\\beta X_B^2]\\,dX_B$.",
        "Integrate from $X_B = 1$ (where $\\ln\\gamma_B = 0$) to $X_B$ ($X_A = 1 - X_B$): yields Margules subregular expression $\\ln\\gamma_B = (\\alpha + \\frac{3}{2}\\beta)X_A^2 - \\beta X_A^3$.",
      ],
      answer: "$\\ln\\gamma_B = \\left(\\alpha + \\frac{3}{2}\\beta\\right)X_A^2 - \\beta X_A^3$ (exact subregular Margules partner).",
    },
  ],
  checkpoints: [
    {
      id: "th09-q1",
      prompt: "If liquid $A\\text{–}B$ forms an **ideal** solution at $1000\\text{ K}$, which set of mixing properties is strictly correct?",
      options: [
        "$\\Delta H_{\\text{mix}} < 0,\\; \\Delta V_{\\text{mix}} = 0,\\; \\gamma_i = 1$",
        "$\\Delta H_{\\text{mix}} = 0,\\; \\Delta V_{\\text{mix}} = 0,\\; a_i = X_i,\\; \\Delta S_{\\text{mix}} = -R\\sum X_i\\ln X_i$",
        "$\\Delta S_{\\text{mix}} = 0,\\; \\Delta G_{\\text{mix}} = 0$",
        "$G^{\\text{xs}} = \\Omega X_A X_B > 0$",
      ],
      correctIndex: 1,
      explanation:
        "An ideal solution mixes with zero volume/enthalpy change, unit activity coefficients ($\\gamma_i = 1 \\implies a_i = X_i$), and ideal statistical configurational entropy.",
    },
    {
      id: "th09-q2",
      prompt: "If component $1$ displays **negative** deviation from Raoult's law ($\\gamma_1 < 1$) across $0 < X_1 < 1$, what does the Gibbs–Duhem equation guarantee about component $2$?",
      options: [
        "$\\gamma_2 > 1$ everywhere",
        "$\\gamma_2 < 1$ (negative deviation as well)",
        "$\\gamma_2 = 1$ (ideal)",
        "Zero activity at all compositions",
      ],
      correctIndex: 1,
      explanation:
        "Stronger unlike $1\\text{–}2$ attraction lowers vapor escaping tendency of *both* species ($\\gamma_1 < 1$ and $\\gamma_2 < 1$).",
    },
    {
      id: "th09-q3",
      prompt: "In a regular solution with $RT\\ln\\gamma_A = \\Omega X_B^2$ and $\\Omega < 0$, raising temperature $T$ pushes activity coefficient $\\gamma_A$:",
      options: ["Farther below $1$", "Closer toward $1$ (more ideal)", "Above $e^{\\Omega}$", "To zero"],
      correctIndex: 1,
      explanation:
        "Since $\\ln\\gamma_A = (\\Omega X_B^2)/(RT)$, higher thermal energy $RT$ diminishes bond-energy preference, driving $\\gamma_A \\to 1$ (**ideality**).",
    },
  ],
};
