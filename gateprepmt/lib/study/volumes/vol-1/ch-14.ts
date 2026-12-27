import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-14",
  number: 14,
  title: "Electrical, Thermal & Magnetic Properties of Solids",
  subtitle:
    "Drude & band theory of metals vs. semiconductors, Matthiessen's rule, Hall effect, Dulong–Petit & Wiedemann–Franz law, and dia/para/ferro/ferrimagnetism with Curie–Weiss & hysteresis.",
  sourceRefs: [
    "Callister Ch. 18–20",
    "V. Raghavan Ch. 14–16",
  ],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "Matthiessen Wiedemann-Franz Hall Curie hysteresis ferromagnetic",
  sections: [
    {
      id: "pm14-s1",
      heading: "14.1 Electrical Conduction, Band Theory & Matthiessen's Rule",
      body: [
        "Macroscopic Ohm's law $V = IR$ written in geometry-independent field form relates **current density $J$** to **electric field $\\mathcal{E}$** via **electrical conductivity $\\sigma$** (inverse of **resistivity $\\rho = RA/l$**):",
        "$$J = \\sigma\\mathcal{E} = n\\,|e|\\,\\mu_e\\mathcal{E} \\qquad (\\sigma = 1/\\rho)$$",
        "When billions of atoms condense into a crystal, discrete atomic levels broaden into continuous **energy bands** separated by forbidden **band gaps $E_g$**:\n- **Metals:** Highest occupied band is only partially filled (or valence overlaps conduction band), so electrons accelerate freely across the Fermi energy $E_F$.\n- **Semiconductors ($E_g \\sim 0.5\\text{–}3\\text{ eV}$) & Insulators ($E_g > 4\\text{ eV}$):** Filled valence band below an empty conduction band. Heating **raises** semiconductor conductivity exponentially ($n \\propto e^{-E_g/2k_B T}$), whereas heating **lowers** metal conductivity due to phonon scattering!",
        "In real metals, electrons scatter independently off thermal lattice vibrations (**phonons**, $\\rho_t$), dissolved impurities ($\\rho_i$), and dislocations/cold work ($\\rho_d$). **Matthiessen's Rule** sums these contributions linearly:",
        "$$\\rho_{\\text{total}} = \\rho_t(T) + \\rho_i + \\rho_d$$",
      ],
    },
    {
      id: "pm14-s2",
      heading: "14.2 Semiconductors, Doping & the Hall Effect",
      body: [
        "In an **intrinsic semiconductor** (pure $\\text{Si}$, $E_g = 1.11\\text{ eV}$), thermal excitation creates equal numbers of conduction electrons and valence holes ($n = p = n_i$), so $\\sigma = n_i |e|(\\mu_e + \\mu_h)$. **Extrinsic doping** introduces either pentavalent donors ($\\text{P, As} \\to n$-type) or trivalent acceptors ($\\text{B, Al} \\to p$-type), satisfying mass-action equilibrium $n\\,p = n_i^2$.",
        "Applying a transverse magnetic field $B_z$ perpendicular to current $J_x$ deflects charge carriers, building a transverse **Hall voltage $V_H$** giving **Hall coefficient $R_H$**:",
        "$$E_y = R_H J_x B_z, \\qquad R_H = -\\frac{1}{n|e|} \\;(\\text{electrons}), \\qquad R_H = +\\frac{1}{p|e|} \\;(\\text{holes})$$",
        "Notice the sign of $R_H$ immediately tells whether majority carriers are negative electrons or positive holes, while $|R_H|$ measures carrier concentration directly.",
      ],
    },
    {
      id: "pm14-s3",
      heading: "14.3 Thermal Properties: Heat Capacity, Expansion & Wiedemann–Franz",
      body: [
        "- **Heat Capacity:** At low $T \\ll \\theta_D$ (Debye temperature), lattice vibrational heat capacity obeys the **Debye $T^3$ law** ($C_v \\propto T^3$); above $\\theta_D$, classical equipartition gives the **Dulong–Petit limit** $C_v \\approx 3R \\approx 25\\text{ J/(mol}\\cdot\\text{K)}$.\n- **Thermal Conductivity ($k = k_l + k_e$):** In pure metals, delocalized electrons transport heat far more efficiently than lattice phonons. The **Wiedemann–Franz Law** links thermal conductivity $k$ directly to electrical conductivity $\\sigma$:",
        "$$L = \\frac{k}{\\sigma T} \\approx 2.44 \\times 10^{-8}\\text{ W}\\cdot\\Omega/\\text{K}^2 \\quad (\\text{Lorenz number})$$",
      ],
    },
    {
      id: "pm14-s4",
      heading: "14.4 Magnetic Materials: Dia, Para, Ferro & Ferrimagnetism",
      body: [
        "Magnetic induction $\\mathbf{B}$ combines applied field $\\mathbf{H}$ and material magnetization $\\mathbf{M} = \\chi_m \\mathbf{H}$: $\\mathbf{B} = \\mu_0(\\mathbf{H} + \\mathbf{M}) = \\mu_0(1 + \\chi_m)\\mathbf{H} = \\mu_0\\mu_r\\mathbf{H}$.",
      ],
      table: {
        caption: "Table 14.1 — Magnetic Classifications & Key GATE MT Benchmarks",
        headers: ["Class", "Susceptibility $\\chi_m$ & Alignment", "Examples & Applications"],
        rows: [
          ["**Diamagnetic**", "$\\chi_m \\sim -10^{-5}$ (tiny, negative, $T$-independent)", "$\\text{Cu, Ag, Au, Bi}$, Type-I superconductors ($\\chi_m = -1$ perfect flux expulsion)"],
          ["**Paramagnetic**", "$\\chi_m \\sim +10^{-4}$ (small positive; Curie law $\\chi = C/T$)", "$\\text{Al, Mg, Ti}$, $\\gamma$-austenite (non-magnetic)"],
          ["**Ferromagnetic**", "$\\chi_m \\gg 1$ ($10^2\\text{–}10^5$); spontaneous parallel alignment below **Curie temp $T_C$**", "$\\alpha$-Fe ($768\\,^\\circ\\text{C}$), $\\text{Co}$, $\\text{Ni}$. **Soft** (Fe–3%Si, low coercivity $H_c$, small hysteresis loss) vs **Hard** (NdFeB, Alnico, high $B_r H_c$ product)"],
          ["**Antiferromagnetic**", "Equal antiparallel sublattices ($M_{\\text{net}}=0$) below **Néel temp $T_N$**", "$\\text{MnO, Cr, FeO}$"],
          ["**Ferrimagnetic**", "Unequal antiparallel sublattices ($M_{\\text{net}} \\neq 0$)", "Cubic **ferrites** $\\text{MFe}_2\\text{O}_4$ (high electrical resistivity kills eddy-current losses at GHz frequencies)"],
        ],
      },
      note: {
        title: "Soft vs. Hard Magnet Design (Silicon Steel vs. Alnico/NdFeB)",
        text: "Transformer cores need **narrow $B\\text{–}H$ hysteresis loops** (low $H_c$, easy domain-wall motion) + **high electrical resistivity** (adding $\\sim 3\\text{ wt\\% Si}$ to Fe plus Goss texture $\\{110\\}\\langle 001\\rangle$) to minimize both hysteresis and eddy-current losses. Permanent magnets need **tall, fat $B\\text{–}H$ loops** (high remanence $B_r$ and extreme coercivity $H_c$ via strong magnetocrystalline anisotropy and fine single-domain particles).",
      },
    },
  ],
  workedExamples: [
    {
      id: "pm14-ex1",
      title: "Doping Carrier Concentration & Conductivity via Mass-Action Law",
      problem:
        "Pure silicon at $300\\text{ K}$ has $n_i = 1.45 \\times 10^{16}\\text{ m}^{-3}$. If doped with $N_d = 1.0 \\times 10^{22}\\text{ m}^{-3}$ phosphorus atoms (all ionized), compute equilibrium electron ($n$) and hole ($p$) concentrations, plus conductivity given $\\mu_e = 0.14\\text{ m}^2/(\\text{V}\\cdot\\text{s})$.",
      steps: [
        "Since $N_d \\gg n_i$, majority electron concentration $n \\approx N_d = 1.0 \\times 10^{22}\\text{ m}^{-3}$.",
        "Apply mass-action law $n\\,p = n_i^2$ for minority holes: $p = \\frac{(1.45 \\times 10^{16})^2}{1.0 \\times 10^{22}} = 2.10 \\times 10^{10}\\text{ m}^{-3}$.",
        "Since $n \\gg p$, $\\sigma \\approx n\\,|e|\\,\\mu_e = (1.0 \\times 10^{22})(1.602 \\times 10^{-19})(0.14) = 224.3\\;(\\Omega\\cdot\\text{m})^{-1}$.",
      ],
      answer: "$n = 1.0 \\times 10^{22}\\text{ m}^{-3}$, $p = 2.10 \\times 10^{10}\\text{ m}^{-3}$, $\\sigma = 224\\;(\\Omega\\cdot\\text{m})^{-1}$.",
    },
    {
      id: "pm14-ex2",
      title: "Estimating Thermal Conductivity of Silver Using Wiedemann–Franz",
      problem:
        "Electrical resistivity of pure silver at $300\\text{ K}$ is $\\rho = 1.59 \\times 10^{-8}\\;\\Omega\\cdot\\text{m}$. Estimate its electronic thermal conductivity using Lorenz number $L = 2.44 \\times 10^{-8}\\text{ W}\\cdot\\Omega/\\text{K}^2$.",
      steps: [
        "Compute electrical conductivity: $\\sigma = 1/\\rho = 1 / (1.59 \\times 10^{-8}) = 6.289 \\times 10^7\\text{ S/m}$.",
        "Apply Wiedemann–Franz: $k = L\\,\\sigma\\,T = (2.44 \\times 10^{-8})(6.289 \\times 10^7)(300) = 460.4\\text{ W/(m}\\cdot\\text{K)}$.",
      ],
      answer: "$k \\approx 460\\text{ W/(m}\\cdot\\text{K)}$ (matches experimental $k_{\\text{Ag}} \\approx 429\\text{ W/(m}\\cdot\\text{K)}$ closely).",
    },
  ],
  checkpoints: [
    {
      id: "pm14-q1",
      prompt: "According to Matthiessen's rule, cold rolling pure copper at room temperature increases its electrical resistivity because:",
      options: [
        "Copper band gap widens above $4\\text{ eV}$",
        "Increased dislocation density $\\rho_d$ adds temperature-independent electron scattering",
        "Thermal phonon contribution $\\rho_t$ drops to zero",
        "Cold work turns Cu into a superconductor",
      ],
      correctIndex: 1,
      explanation:
        "$\\rho_{\\text{total}} = \\rho_t(T) + \\rho_i + \\rho_d$; cold working raises $\\rho_d$, raising residual resistivity while leaving the thermal slope unchanged.",
    },
    {
      id: "pm14-q2",
      prompt: "Adding $\\sim 3\\text{ wt\\% Si}$ to transformer core iron helps reduce power loss primarily by:",
      options: [
        "Turning BCC iron into FCC austenite",
        "Increasing electrical resistivity to suppress eddy-current losses while narrowing hysteresis",
        "Raising Curie temperature above $1500\\,^\\circ\\text{C}$",
        "Creating hard permanent magnetic domains",
      ],
      correctIndex: 1,
      explanation:
        "Silicon in solid solution boosts resistivity ($\\sim 4\\times$ pure Fe), cutting eddy-current power dissipation $P_e \\propto 1/\\rho$ while suppressing magnetocrystalline losses.",
    },
    {
      id: "pm14-q3",
      prompt: "Above the Curie temperature $T_C$, a ferromagnetic material like $\\alpha$-Fe behaves as a:",
      options: ["Diamagnet", "Paramagnet obeying Curie–Weiss law", "Ferrimagnet", "Superconductor"],
      correctIndex: 1,
      explanation:
        "Thermal agitation $k_B T$ breaks spontaneous exchange alignment at $T_C$, leaving disordered atomic dipoles that show paramagnetic Curie–Weiss response ($\\chi = C/(T - T_C)$).",
    },
  ],
};
