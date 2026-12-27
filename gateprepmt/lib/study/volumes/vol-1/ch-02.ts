import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-02",
  number: 2,
  title: "Atomic Structure & Interatomic Bonding",
  subtitle:
    "How quantum electron orbitals, the potential-energy well $E(r)$, and primary/secondary bonds dictate melting point, elastic modulus $E$, and thermal expansion $\\alpha$.",
  sourceRefs: [
    "Callister Ch. 2 (§2.1–§2.10)",
    "Askeland Essentials Ch. 2",
    "V. Raghavan Ch. 4",
  ],
  estimatedMins: 22,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "bonding modulus melting thermal expansion",
  sections: [
    {
      id: "pm02-s1",
      heading: "2.1 Atomic Structure & Quantum Numbers",
      body: [
        "An atom consists of a positively charged nucleus ($Z$ protons and $N$ neutrons) surrounded by electrons. One **atomic mass unit (amu)** equals $1/12$ the mass of a $^{12}\\text{C}$ atom, and **Avogadro's number** $N_A = 6.022 \\times 10^{23}\\text{ atoms/mol}$ bridges atomic scale to laboratory grams ($1\\text{ amu/atom} = 1\\text{ g/mol}$).",
        "In the wave-mechanical model, each electron in an atom is uniquely indexed by four quantum numbers (governed by the **Pauli exclusion principle**):",
        "- **Principal quantum number ($n = 1, 2, 3, \\dots$):** Energy shell ($K, L, M, \\dots$) and average orbital distance.\n- **Azimuthal quantum number ($l = 0, 1, \\dots, n-1$):** Subshell shape ($s, p, d, f$).\n- **Magnetic quantum number ($m_l = -l, \\dots, 0, \\dots, +l$):** Number of spatial orbitals ($1$ for $s$, $3$ for $p$, $5$ for $d$).\n- **Spin quantum number ($m_s = \\pm 1/2$):** Two electrons max per orbital.",
        "Outermost unfilled **valence electrons** determine chemical reactivity, electronegativity, and the nature of interatomic bonding in solids.",
      ],
    },
    {
      id: "pm02-s2",
      heading: "2.2 Bonding Force, Potential Energy & Material Constants",
      body: [
        "Why do two neutral atoms settle at a fixed equilibrium separation $r_0$ instead of flying apart or collapsing onto one another? Two competing forces act simultaneously as center-to-center distance $r$ varies:",
        "1. **Attractive force ($F_A > 0$):** Arises from electrostatic attraction (ionic), shared electron wavefunctions (covalent), or electron-gas cohesion (metallic).\n2. **Repulsive force ($F_R < 0$):** Arises at very short distances when inner filled electron shells begin to overlap (Pauli repulsion).",
        "Net force is $F_N(r) = F_A + F_R$. Equilibrium spacing $r_0$ occurs where $F_N(r_0) = 0$. Integrating force with distance gives potential energy $E(r) = \\int_{\\infty}^r F_N\\,dr$, often approximated by a generalized Lennard-Jones / Mie potential:",
        "$$E(r) = -\\frac{A}{r^m} + \\frac{B}{r^n} \\qquad (n > m)$$",
        "At $r = r_0$, $F_N = -(dE/dr)_{r_0} = 0$, so potential energy reaches its minimum **bonding energy** $-E_0$. Crucially, the shape of the $E(r)$ trough directly sets macroscopic physical constants:",
      ],
      table: {
        caption: "Table 2.1 — How the Potential Energy Curve E(r) Controls Macroscopic Properties",
        headers: ["Property", "Feature on $E(r)$ Curve", "Physical Reason"],
        rows: [
          ["**Equilibrium bond length $r_0$**", "Position of energy minimum ($dE/dr = 0$)", "Balancing point where attraction equals short-range repulsion"],
          ["**Melting point $T_m$ & sublimation enthalpy**", "Depth of energy well $E_0$", "Deeper well demands higher thermal energy $k_B T$ to separate atoms"],
          ["**Young's modulus $E$**", "Curvature at bottom of well $(d^2E/dr^2)_{r_0}$", "Steeper well walls = larger restoring force $dF/dr$ per unit displacement"],
          ["**Thermal expansion $\\alpha$**", "Asymmetry (skewness) of the well", "Steep repulsive wall pushes average spacing outward as vibrational energy rises; symmetric well $\\Rightarrow \\alpha = 0$"],
        ],
      },
      diagram: {
        id: "bonding-energy-well",
        title: "Interactive Interatomic Potential Energy Well E(r)",
        source: "Callister §2.5 / Askeland Ch. 2",
        caption:
          "Compare deep, narrow potential troughs (high $T_m$, high Young's modulus $E$, low thermal expansion $\\alpha$) against shallow skewed troughs.",
      },
      note: {
        title: "Key Exam Insight: Curvature vs. Depth",
        text: "Young's modulus $E$ scales directly with the **curvature** $(d^2E/dr^2)_{r_0}$ (which equals slope $(dF/dr)_{r_0}$ divided by $r_0$): $E \\propto \\frac{1}{r_0}\\left(\\frac{dF}{dr}\\right)_{r_0}$. Therefore, **small atoms with deep, narrow wells** (like diamond C–C or tungsten W–W) have both extreme $T_m$ and extreme elastic modulus $E$, whereas a shallow asymmetric trough (like Pb) gives low $E$, low $T_m$, and large $\\alpha$.",
      },
    },
    {
      id: "pm02-s3",
      heading: "2.3 Primary Bonds: Ionic, Covalent & Metallic",
      body: [
        "**Ionic Bonding** occurs between electropositive metals and electronegative non-metals (e.g., $\\text{NaCl}$, $\\text{MgO}$, $\\text{Al}_2\\text{O}_3$). Electrons transfer completely to form cations and anions held by **nondirectional Coulombic attraction**:",
        "$$E_A = -\\frac{Z_1 Z_2 e^2}{4\\pi\\varepsilon_0 r}, \\qquad E_{\\text{crystal}} = -\\frac{M Z_1 Z_2 e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\frac{1}{n}\\right)$$",
        "where $M$ is the crystal geometry **Madelung constant** ($M = 1.7476$ for rocksalt $\\text{NaCl}$) and $n \\approx 8\\text{–}12$ is the Born repulsion exponent.",
        "**Covalent Bonding** shares valence electron pairs directionally along specific hybridized orbitals (e.g., $sp^3$ tetrahedra in $\\text{Si}$, $\\text{C}$ diamond, $\\text{SiC}$). Directional bond angles ($109.5^\\circ$) limit nearest neighbors and create open crystal networks.",
        "**Metallic Bonding** delocalizes valence electrons across the entire crystal into a free **electron sea** shielding positively charged ion cores. Because the sea is **nondirectional**, metal planes can shear over each other cleanly during plastic slip without breaking overall cohesion, while free electrons give metals high electrical and thermal conductivity.",
      ],
    },
    {
      id: "pm02-s4",
      heading: "2.4 Mixed Bonding & Pauling Electronegativity",
      body: [
        "Very few real solids are 100% ionic or 100% covalent. Using **Pauling electronegativities** $\\chi_A$ and $\\chi_B$, the fractional ionic character of a binary compound bond is:",
        "$$\\%\\text{ Ionic Character} = \\left[1 - \\exp\\left(-\\frac{(\\chi_A - \\chi_B)^2}{4}\\right)\\right] \\times 100\\%$$",
        "For example, $\\text{MgO}$ ($\\Delta\\chi = 3.44 - 1.31 = 2.13$) is $68\\%$ ionic, whereas $\\text{SiC}$ ($\\Delta\\chi = 2.55 - 1.90 = 0.65$) is $90\\%$ covalent. Intermetallic compounds (like $\\text{Ni}_3\\text{Al}$) mix metallic and covalent/ionic ordering.",
      ],
    },
    {
      id: "pm02-s5",
      heading: "2.5 Secondary (van der Waals & Hydrogen) Bonds",
      body: [
        "Secondary bonds ($4\\text{–}40\\text{ kJ/mol}$, roughly $10\\times\\text{–}100\\times$ weaker than primary bonds of $100\\text{–}1000\\text{ kJ/mol}$) arise from electric **dipole–dipole attractions**:",
        "- **Fluctuating induced dipoles (London dispersion):** Symmetric noble gas atoms ($\\text{Ar}$, $\\text{He}$) develop transient asymmetric charge clouds; energy scales as $-C/r^6$.\n- **Polar-molecule induced & permanent dipoles:** Molecules like $\\text{HCl}$ align their permanent dipoles.\n- **Hydrogen bonding:** The strongest secondary bond ($\\sim 20\\text{–}40\\text{ kJ/mol}$), occurring when hydrogen covalently bonded to $\\text{F}, \\text{O},$ or $\\text{N}$ exposes a nearly bare proton to neighboring electronegative lone pairs (explaining ice expansion and $\\text{H}_2\\text{O}$'s anomalously high boiling point).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm02-ex1",
      title: "Equilibrium Bond Spacing and Minimum Energy from E(r)",
      problem:
        "Suppose the net potential energy between two ions is $E(r) = -\\frac{1.436}{r} + \\frac{5.86\\times 10^{-6}}{r^9}$ (with $E$ in $\\text{eV}$ and $r$ in $\\text{nm}$). Calculate the equilibrium spacing $r_0$ and the bonding energy $E_0$.",
      steps: [
        "Equilibrium occurs where net force $F = -\\frac{dE}{dr} = 0$:",
        "$$\\frac{dE}{dr} = \\frac{1.436}{r_0^2} - \\frac{9 \\times 5.86\\times 10^{-6}}{r_0^{10}} = 0$$",
        "Rearranging for $r_0^8$: $r_0^8 = \\frac{5.274 \\times 10^{-5}}{1.436} = 3.6727 \\times 10^{-5}\\text{ nm}^8$.",
        "Take the $1/8$-th power: $r_0 = (3.6727 \\times 10^{-5})^{0.125} = 0.279\\text{ nm}$.",
        "Substitute $r_0 = 0.279\\text{ nm}$ back into $E(r_0)$:",
        "$$E(r_0) = -\\frac{1.436}{0.279}\\left(1 - \\frac{1}{9}\\right) = -5.147 \\times \\frac{8}{9} = -4.575\\text{ eV}$$",
      ],
      answer: "$r_0 = 0.279\\text{ nm}$, bonding energy $E_0 = |E(r_0)| = 4.58\\text{ eV}$.",
    },
    {
      id: "pm02-ex2",
      title: "Fractional Ionic Character of GaAs vs. MgO",
      problem:
        "Given Pauling electronegativities $\\chi_{\\text{Ga}} = 1.81,\\; \\chi_{\\text{As}} = 2.18,\\; \\chi_{\\text{Mg}} = 1.31,$ and $\\chi_{\\text{O}} = 3.44$, calculate the percentage ionic character of $\\text{GaAs}$ and $\\text{MgO}$.",
      steps: [
        "For $\\text{GaAs}$: $\\Delta\\chi = 2.18 - 1.81 = 0.37$.",
        "$\\%\\text{ IC} = [1 - \\exp(-0.37^2 / 4)] \\times 100\\% = [1 - \\exp(-0.0342)] \\times 100\\% = 3.36\\%$ ionic ($96.6\\%$ covalent).",
        "For $\\text{MgO}$: $\\Delta\\chi = 3.44 - 1.31 = 2.13$.",
        "$\\%\\text{ IC} = [1 - \\exp(-2.13^2 / 4)] \\times 100\\% = [1 - \\exp(-1.1342)] \\times 100\\% = 67.8\\%$ ionic.",
      ],
      answer: "$\\text{GaAs}$ is $3.4\\%$ ionic (predominantly covalent semiconductor); $\\text{MgO}$ is $67.8\\%$ ionic ceramic.",
    },
  ],
  checkpoints: [
    {
      id: "pm02-q1",
      prompt: "Which feature of the interatomic potential energy curve $E(r)$ determines Young's modulus $E$?",
      options: [
        "The value of $r_0$ alone",
        "The curvature $(d^2E/dr^2)$ at $r = r_0$",
        "The skewness (asymmetry) of the energy trough",
        "The attractive exponent $m$ in isolation",
      ],
      correctIndex: 1,
      explanation:
        "Hooke's law stiffness for small displacements scales with $dF/dr = -(d^2E/dr^2)$ evaluated at the minimum $r = r_0$.",
    },
    {
      id: "pm02-q2",
      prompt: "If an interatomic potential well were completely symmetric about $r = r_0$, what would the thermal expansion coefficient $\\alpha$ be?",
      options: [
        "Negative",
        "Zero",
        "Extremely large",
        "Proportional to melting temperature $T_m$",
      ],
      correctIndex: 1,
      explanation:
        "As atoms vibrate symmetrically around $r_0$ inside a parabolic (harmonic) well, their mean separation remains $r_0$ at all temperatures, yielding $\\alpha = 0$.",
    },
    {
      id: "pm02-q3",
      prompt: "In an ionic crystal with $E(r) = -A/r + B/r^n$, what fraction of the attractive energy is canceled by Born repulsion at $r = r_0$?",
      options: ["$1/n$", "$n$", "$(n-1)/n$", "$1/(n+1)$"],
      correctIndex: 0,
      explanation:
        "Setting $dE/dr = 0$ yields $B/r_0^n = (1/n)(A/r_0)$, so repulsive energy equals $1/n$ times the magnitude of the attractive energy.",
    },
  ],
};
