import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-06",
  number: 6,
  title: "Heat Capacity, Kirchhoff's Law & the Third Law",
  subtitle:
    "Einstein & Debye quantum heat capacity vs. Dulong–Petit 3R limit, empirical Cp polynomials, Kirchhoff's equation for ΔH(T), and Nernst–Planck Third Law absolute entropies.",
  sourceRefs: [
    "Gaskell Ch. 6 (§6.1–§6.7)",
    "Blundell & Blundell Ch. 18 & Ch. 24",
  ],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Kirchhoff third law Debye Dulong-Petit heat capacity",
  sections: [
    {
      id: "th06-s1",
      heading: "6.1 Lattice Heat Capacity: From Debye T³ to Dulong–Petit 3R",
      body: [
        "Every atom in a crystal vibrates along $3$ orthogonal directions, with both kinetic ($\\frac{1}{2}k_B T$) and harmonic potential ($\\frac{1}{2}k_B T$) energy per axis. Classical equipartition predicts constant molar heat capacity $C_v = 3R \\approx 24.94\\text{ J/(mol}\\cdot\\text{K)}$ (**Dulong–Petit Law**). This works accurately above the **Debye temperature $\\theta_D$** ($\\sim 200\\text{–}450\\text{ K}$ for most metals, $2230\\text{ K}$ for diamond).",
        "At very low temperatures ($T \\ll \\theta_D$), quantized lattice vibrations (**phonons**) freeze out high-frequency modes, making heat capacity drop smoothly toward zero as **$C_v \\propto T^3$ (Debye $T^3$ Law)** plus a tiny linear electronic term $\\gamma T$ important near liquid helium temperatures.",
        "For high-temperature metallurgical engineering ($298\\text{–}2000\\text{ K}$), experimental $C_p(T)$ data are fitted accurately to empirical polynomials of the **Maier–Kelley form**:",
        "$$C_p(T) = a + bT + c\\,T^{-2}$$",
      ],
    },
    {
      id: "th06-s2",
      heading: "6.2 Enthalpy as a Function of Temperature: Kirchhoff's Equation",
      body: [
        "Most thermochemical tables list reaction heats $\\Delta H_{298}^0$ at room temperature ($298\\text{ K}$), yet smelting and heat-treating run at $1000\\text{–}1900\\text{ K}$! How does $\\Delta H_{\\text{rxn}}^0(T)$ shift with temperature?",
        "Because $(\\partial H/\\partial T)_P = C_p$, integrating products minus reactants from $298\\text{ K}$ up to reaction temperature $T$ across any constant-phase window gives **Kirchhoff's Law**:",
        "$$\\Delta H_T^0 = \\Delta H_{298}^0 + \\int_{298}^{T} \\Delta C_p\\, dT, \\qquad \\Delta C_p = \\sum \\nu_i C_{p,\\text{prod}} - \\sum \\nu_j C_{p,\\text{react}}$$",
        "Note! Whenever a reactant or product melts, boils, or undergoes an allotropic phase change ($\\alpha \\to \\gamma$-Fe at $1185\\text{ K}$) between $298\\text{ K}$ and $T$, you MUST include its **latent heat $\\Delta H_{\\text{tr}}$** explicitly (adding $+\\Delta H_{\\text{tr}}$ if a *product* transforms, or subtracting $-\\Delta H_{\\text{tr}}$ if a *reactant* transforms!).",
      ],
    },
    {
      id: "th06-s3",
      heading: "6.3 Entropy vs. Temperature & the Third Law",
      body: [
        "Whereas enthalpy and internal energy only have measurable *differences*, **entropy has an absolute zero reference!** The **Third Law of Thermodynamics (Nernst–Planck)** states: *the entropy of any pure, perfectly ordered crystalline substance approaches **zero** as $T \\to 0\\text{ K}$* ($S_{0\\text{ K}} = 0$).",
        "This lets us compute **absolute molar entropy $S_T^0$** of any metal or compound at temperature $T$ purely by integrating $C_p/T$ from $0\\text{ K}$ (adding $\\Delta H_{\\text{tr}} / T_{\\text{tr}}$ at every melting/boiling/allotropic transition):",
        "$$S_T^0 = \\int_0^{T_{\\text{tr}}} \\frac{C_p^s}{T}\\,dT + \\frac{\\Delta H_{\\text{tr}}}{T_{\\text{tr}}} + \\int_{T_{\\text{tr}}}^T \\frac{C_p^l}{T}\\,dT$$",
      ],
      note: {
        title: "Practical Metallurgical Shortcut: Adiabatic Flame Temperature",
        text: "When burning fuel with air inside a closed furnace shaft ($\\Delta H_{\\text{total}} = 0$), heat released by reaction at $298\\text{ K}$ ($-\\Delta H_{298}^0$) must heat every gaseous product plus leftover $\\text{N}_2$ ballast from $298\\text{ K}$ up to the maximum **adiabatic flame temperature ($T_{\\text{ad}}$)**: $-\\Delta H_{298}^0 = \\sum n_i \\int_{298}^{T_{\\text{ad}}} C_{p,i}\\,dT$.",
      },
    },
  ],
  workedExamples: [
    {
      id: "th06-ex1",
      title: "Computing Standard Reaction Enthalpy at 1000 K via Kirchhoff's Law",
      problem:
        "For $\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$, $\\Delta H_{298}^0 = +178.3\\text{ kJ/mol}$. Assuming average heat capacities over $298\\text{–}1000\\text{ K}$ are $C_p(\\text{CaCO}_3) = 105$, $C_p(\\text{CaO}) = 50$, and $C_p(\\text{CO}_2) = 49\\text{ J/(mol}\\cdot\\text{K)}$, find $\\Delta H_{1000}^0$.",
      steps: [
        "Compute $\\Delta C_p = C_p(\\text{CaO}) + C_p(\\text{CO}_2) - C_p(\\text{CaCO}_3) = 50 + 49 - 105 = -6.0\\text{ J/(mol}\\cdot\\text{K)}$.",
        "Apply Kirchhoff's equation from $298\\text{ K}$ to $1000\\text{ K}$ ($\\Delta T = 702\\text{ K}$):",
        "$\\Delta H_{1000}^0 = 178{,}300 + (-6.0)(702) = 178{,}300 - 4212 = 174{,}088\\text{ J/mol} \\approx +174.1\\text{ kJ/mol}$.",
      ],
      answer: "$\\Delta H_{1000}^0 = +174.1\\text{ kJ/mol}$.",
    },
    {
      id: "th06-ex2",
      title: "Absolute Entropy of Magnesium at 1000 K (Crossing Melting Point)",
      problem:
        "Given $S_{298}^0(\\text{Mg}, s) = 32.68\\text{ J/(mol}\\cdot\\text{K)}$, $T_m = 923\\text{ K}$, $\\Delta H_m = 8954\\text{ J/mol}$, average $C_p^s = 28.0\\text{ J/(mol}\\cdot\\text{K)}$, and $C_p^l = 32.6\\text{ J/(mol}\\cdot\\text{K)}$, compute $S_{1000}^0(\\text{Mg}, l)$.",
      steps: [
        "Warm solid from $298\\text{ K}$ to $923\\text{ K}$: $\\Delta S_1 = 28.0\\ln(923/298) = 31.65\\text{ J/(mol}\\cdot\\text{K)}$.",
        "Melt isothermally at $923\\text{ K}$: $\\Delta S_m = 8954 / 923 = 9.70\\text{ J/(mol}\\cdot\\text{K)}$.",
        "Warm liquid from $923\\text{ K}$ to $1000\\text{ K}$: $\\Delta S_2 = 32.6\\ln(1000/923) = 2.61\\text{ J/(mol}\\cdot\\text{K)}$.",
        "Sum all pieces: $S_{1000}^0 = 32.68 + 31.65 + 9.70 + 2.61 = 76.64\\text{ J/(mol}\\cdot\\text{K)}$.",
      ],
      answer: "$S_{1000}^0(\\text{Mg}, l) = 76.64\\text{ J/(mol}\\cdot\\text{K)}$.",
    },
  ],
  checkpoints: [
    {
      id: "th06-q1",
      prompt: "Which empirical/quantum trend describes the molar constant-volume heat capacity $C_v$ of crystalline solids?",
      options: [
        "$C_v \\propto T$ at high $T$, $C_v = 3R$ at $0\\text{ K}$",
        "$C_v \\propto T^3$ near $0\\text{ K}$ (Debye), approaching Dulong–Petit plateau $\\sim 3R$ above $\\theta_D$",
        "$C_v = 1.5R$ for all metallic solids at $1000\\text{ K}$",
        "$C_v$ is always zero below melting",
      ],
      correctIndex: 1,
      explanation:
        "Debye's phonon model gives $C_v \\propto T^3$ as $T \\to 0$ and classical equipartition $3R \\approx 25\\text{ J/(mol}\\cdot\\text{K)}$ at high temperatures.",
    },
    {
      id: "th06-q2",
      prompt: "When applying Kirchhoff's law from $298\\text{ K}$ up to $1500\\text{ K}$ for a reaction whose solid reactant melts at $933\\text{ K}$, what must be done to $\\Delta H_{\\text{rxn}}^0$ at $933\\text{ K}$?",
      options: [
        "Nothing—only $\\Delta C_p$ matters",
        "Subtract the reactant's latent heat of fusion $\\Delta H_m$ because liquid reactant already contains that heat",
        "Add the reactant's latent heat of fusion $+\\Delta H_m$",
        "Divide $\\Delta H$ by $933\\text{ K}$",
      ],
      correctIndex: 1,
      explanation:
        "$\\Delta H = H_{\\text{prod}} - H_{\\text{react}}$; raising reactant enthalpy by $+\\Delta H_m$ lowers net reaction $\\Delta H$ by $-\\Delta H_m$.",
    },
    {
      id: "th06-q3",
      prompt: "The Third Law allows tabulating *absolute* molar entropies $S_T^0$ (unlike enthalpies $H_T^0$) because:",
      options: [
        "Ideal gases have zero enthalpy at $0\\text{ K}$",
        "Every pure perfect crystal reaches zero entropy ($S = 0$) at $T = 0\\text{ K}$",
        "Heat capacities vanish at $298\\text{ K}$",
        "Gibbs free energy equals $0$ at $0\\text{ K}$",
      ],
      correctIndex: 1,
      explanation:
        "Setting $S(0\\text{ K}) = 0$ for perfectly ordered crystals removes the integration constant.",
    },
  ],
};
