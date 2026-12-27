import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-04",
  number: 4,
  title: "The Statistical Interpretation of Entropy",
  subtitle:
    "Macrostates vs. microstates (Ω), Stirling's approximation, Boltzmann entropy S = k_B ln Ω, configurational entropy of alloys/vacancies, and the Boltzmann distribution.",
  sourceRefs: [
    "Gaskell Ch. 4 (§4.1–§4.8)",
    "Blundell & Blundell Ch. 3–4",
  ],
  estimatedMins: 22,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Boltzmann microstate configurational entropy Stirling probability",
  sections: [
    {
      id: "th04-s1",
      heading: "4.1 Macrostates, Microstates & Boltzmann's Equation",
      body: [
        "Classical thermodynamics treats matter as a smooth continuum without atoms. Statistical mechanics opens the lid and asks: *how many distinct atomic arrangements (**microstates $\\Omega$**) correspond to the exact same bulk observation (**macrostate**)?*",
        "Imagine flipping $4$ coins. Macrostate '2 heads, 2 tails' can occur in $\\Omega = \\binom{4}{2} = 6$ microstates, whereas '4 heads' has only $\\Omega = 1$. Now replace $4$ coins with $10^{23}$ atoms or energy quanta: the overwhelmingly most probable equilibrium macrostate is the one with the astronomically largest **thermodynamic probability $\\Omega$**.",
        "Because independent probabilities multiply ($\\Omega_{AB} = \\Omega_A \\Omega_B$) while macroscopic entropies add ($S_{AB} = S_A + S_B$), Boltzmann locked them together logarithmically:",
        "$$S = k_B \\ln \\Omega$$",
        "where $k_B = R/N_A = 1.38065 \\times 10^{-23}\\text{ J/K}$. At absolute equilibrium of an isolated system, nature seeks maximum $\\Omega$—which is **identical** to maximizing total entropy $S$!",
      ],
    },
    {
      id: "th04-s2",
      heading: "4.2 Configurational Entropy of Binary Alloys & Vacancies",
      body: [
        "Place $N_A$ atoms of metal $A$ and $N_B$ atoms of metal $B$ randomly onto $N = N_A + N_B$ identical crystal sites. The total number of distinguishable arrangements is $\\Omega_{\\text{config}} = \\frac{N!}{N_A!\\,N_B!}$.",
        "Since $N \\sim 10^{23}$, applying **Stirling's approximation** ($\\ln X! \\approx X\\ln X - X$) collapses factorials neatly into mole fractions $X_A = N_A/N,\\; X_B = N_B/N$:",
        "$$S_{\\text{config}} = k_B\\left[N\\ln N - N_A\\ln N_A - N_B\\ln N_B\\right] = -N k_B (X_A \\ln X_A + X_B \\ln X_B)$$",
        "For $1\\text{ mole}$ ($N = N_A$, $N_A k_B = R$), we recover the exact **ideal molar configurational entropy of mixing**: $\\Delta\\bar{S}_{\\text{mix}}^{\\text{id}} = -R(X_A\\ln X_A + X_B\\ln X_B)$. Notice that pure elements ($X_A=1$ or $0$) have $\\Omega = 1 \\Rightarrow S_{\\text{config}} = 0$, while an equiatomic $50\\text{–}50$ alloy peaks at $R\\ln 2 = 5.76\\text{ J/(mol}\\cdot\\text{K)}$ (and high-entropy 5-component equiatomic alloys reach $R\\ln 5 = 13.38\\text{ J/(mol}\\cdot\\text{K)}$!).",
      ],
    },
    {
      id: "th04-s3",
      heading: "4.3 The Boltzmann Distribution Law",
      body: [
        "Maximizing $\\Omega$ across quantized energy levels $\\varepsilon_0, \\varepsilon_1, \\varepsilon_2, \\dots$ subject to fixed total particles $\\sum n_i = N$ and fixed total energy $\\sum n_i \\varepsilon_i = U$ (via Lagrange multipliers in Gaskell §4.5 / Blundell Ch. 4) yields the universal **Boltzmann factor** governing atomic populations, vacancy fractions, and chemical activation:",
        "$$\\frac{n_i}{n_0} = \\frac{g_i}{g_0} \\exp\\left(-\\frac{\\varepsilon_i - \\varepsilon_0}{k_B T}\\right)$$",
        "where $g_i$ is level degeneracy. As $T \\to 0$, every particle drops into the ground state ($\\varepsilon_0$); as $T \\to \\infty$, higher energy states become progressively populated.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th04-ex1",
      title: "High-Entropy Alloy (HEA) Ideal Mixing Entropy & Temperature Stabilization",
      problem:
        "Compute the molar configurational entropy of mixing $\\Delta S_{\\text{mix}}$ for an equiatomic 5-component high-entropy alloy ($\\text{CoCrFeMnNi}$) and find the stabilizing contribution $-T\\Delta S_{\\text{mix}}$ at $1000\\,^\\circ\\text{C}$ ($1273\\text{ K}$).",
      steps: [
        "Equiatomic $n$-component solid solution has $X_i = 1/5 = 0.20$ for every element.",
        "$\\Delta S_{\\text{mix}} = -R\\sum_{i=1}^{5} X_i\\ln X_i = -R\\left(5 \\times \\frac{1}{5}\\ln\\frac{1}{5}\\right) = R\\ln 5 = 8.314 \\times 1.6094 = 13.38\\text{ J/(mol}\\cdot\\text{K)}$.",
        "Multiply by $T = 1273\\text{ K}$: $-T\\Delta S_{\\text{mix}} = -(1273)(13.38) = -17{,}033\\text{ J/mol} \\approx -17.03\\text{ kJ/mol}$.",
      ],
      answer: "$\\Delta S_{\\text{mix}} = 13.38\\text{ J/(mol}\\cdot\\text{K)}$, providing $-17.03\\text{ kJ/mol}$ stabilization at $1273\\text{ K}$.",
    },
    {
      id: "th04-ex2",
      title: "Residual Ground-State Entropy of CO Crystal",
      problem:
        "In a frozen crystal of carbon monoxide ($\\text{CO}$), each molecule sits randomly oriented either as $\\text{C–O}$ or $\\text{O–C}$ with almost zero energy difference. Compute the residual molar entropy at $0\\text{ K}$.",
      steps: [
        "Each of $N_A$ molecules has $2$ independent equally probable orientations, so $\\Omega = 2^{N_A}$.",
        "Apply Boltzmann's equation: $S_0 = k_B \\ln(2^{N_A}) = N_A k_B \\ln 2 = R \\ln 2 = 8.314 \\times 0.6931 = 5.76\\text{ J/(mol}\\cdot\\text{K)}$.",
      ],
      answer: "Residual zero-point entropy $S_0 = R\\ln 2 = 5.76\\text{ J/(mol}\\cdot\\text{K)}$.",
    },
  ],
  checkpoints: [
    {
      id: "th04-q1",
      prompt: "In an equiatomic random binary substitutional solid solution ($X_A = X_B = 0.5$), the ideal configurational entropy per mole equals:",
      options: ["$R\\ln 2$", "$2R\\ln 2$", "$\\frac{1}{2}R\\ln 2$", "$R$"],
      correctIndex: 0,
      explanation: "$-R(0.5\\ln 0.5 + 0.5\\ln 0.5) = -R\\ln(0.5) = R\\ln 2 \\approx 5.76\\text{ J/(mol}\\cdot\\text{K)}$.",
    },
    {
      id: "th04-q2",
      prompt: "What statistical condition characterizes thermal equilibrium between two solids $A$ and $B$ in thermal contact?",
      options: [
        "Energy $U_A = U_B$",
        "Total combined microstates $\\Omega_{\\text{total}} = \\Omega_A \\Omega_B$ reaches its maximum",
        "Microstates $\\Omega_A = \\Omega_B$",
        "Volume $V_A = V_B$",
      ],
      correctIndex: 1,
      explanation:
        "Maximizing $\\ln(\\Omega_A \\Omega_B)$ sets $\\partial\\ln\\Omega_A/\\partial U_A = \\partial\\ln\\Omega_B/\\partial U_B$, which defines $1/T_A = 1/T_B$.",
    },
    {
      id: "th04-q3",
      prompt: "In Boltzmann's equation $S = k_B \\ln\\Omega$, the configurational entropy of a perfectly ordered stoichiometric intermetallic compound ($\\text{Ni}_3\\text{Al}$ at $0\\text{ K}$ with zero defects) is:",
      options: ["$R\\ln 4$", "$\\frac{3}{4}R$", "$0$", "$-R\\ln 3$"],
      correctIndex: 2,
      explanation:
        "With every Ni and Al locked onto its designated sublattice, only one unique microstate exists ($\\Omega = 1$), so $S = k_B \\ln 1 = 0$.",
    },
  ],
};
