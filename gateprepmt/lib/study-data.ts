export type StudySubject =
  | "Physical Metallurgy"
  | "Thermodynamics & Rate Processes"
  | "Extractive Metallurgy"
  | "Mechanical Metallurgy"
  | "Manufacturing Processes"
  | "Engineering Mathematics";

export const STUDY_SUBJECTS: StudySubject[] = [
  "Physical Metallurgy",
  "Thermodynamics & Rate Processes",
  "Extractive Metallurgy",
  "Mechanical Metallurgy",
  "Manufacturing Processes",
  "Engineering Mathematics",
];

export interface FormulaItem {
  id: string;
  subject: StudySubject;
  topic: string;
  title: string;
  formula: string;
  notes: string;
  unitTrap?: string;
}

export interface FlashcardItem {
  id: string;
  subject: StudySubject;
  topic: string;
  prompt: string;
  answerFormula: string;
  explanation: string;
  trap?: string;
}

export interface PhysicalConstant {
  symbol: string;
  name: string;
  value: string;
  note?: string;
}

export const PHYSICAL_CONSTANTS: PhysicalConstant[] = [
  { symbol: "R", name: "Universal Gas Constant", value: "8.314 J/(mol·K)", note: "Also 1.987 cal/(mol·K) or 0.0821 L·atm/(mol·K)" },
  { symbol: "F", name: "Faraday Constant", value: "96,485 C/mol e⁻", note: "Often rounded to 96,500 in GATE NATs" },
  { symbol: "N_A", name: "Avogadro Number", value: "6.022 × 10²³ mol⁻¹" },
  { symbol: "k_B", name: "Boltzmann Constant", value: "1.3806 × 10⁻²³ J/K", note: "Or 8.617 × 10⁻⁵ eV/K" },
  { symbol: "h", name: "Planck Constant", value: "6.626 × 10⁻³⁴ J·s" },
  { symbol: "e", name: "Elementary Charge", value: "1.602 × 10⁻¹⁹ C", note: "1 eV = 1.602 × 10⁻¹⁹ J" },
  { symbol: "V_m", name: "STP Ideal Gas Volume", value: "22.414 L/mol", note: "At 273.15 K, 1 atm (22.4 Nm³/kmol)" },
  { symbol: "g", name: "Standard Gravity", value: "9.81 m/s²" },
];

export const FORMULAS: FormulaItem[] = [
  // Physical Metallurgy
  {
    id: "pm-bragg",
    subject: "Physical Metallurgy",
    topic: "Crystallography & XRD",
    title: "Bragg's Law & Cubic Interplanar Spacing",
    formula: "$$n\\lambda = 2d_{hkl}\\sin\\theta, \\qquad d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}}$$",
    notes: "Combine to get $\\sin^2\\theta = \\frac{\\lambda^2}{4a^2}(h^2+k^2+l^2)$. Wait for $2\\theta$ vs $\\theta$ in XRD data!",
    unitTrap: "GATE frequently reports diffraction angle as $2\\theta$; divide by 2 before taking $\\sin\\theta$.",
  },
  {
    id: "pm-density",
    subject: "Physical Metallurgy",
    topic: "Crystallography & XRD",
    title: "Theoretical Crystal Density",
    formula: "$$\\rho = \\frac{n_{\\text{eff}} \\cdot M}{N_A \\cdot a^3}$$",
    notes: "Effective atoms per unit cell $n_{\\text{eff}}$: SC = 1, BCC = 2, FCC = 4, HCP = 6, Diamond Cubic = 8.",
    unitTrap: "If $a$ is in $\\text{\\AA} = 10^{-8}\\text{ cm}$ and $M$ in g/mol, $\\rho$ comes directly in $\\text{g/cm}^3$.",
  },
  {
    id: "pm-vacancies",
    subject: "Physical Metallurgy",
    topic: "Vacancies & Diffusion",
    title: "Equilibrium Vacancy Concentration",
    formula: "$$\\frac{N_v}{N} \\approx \\exp\\!\\left(-\\frac{Q_v}{k_B T}\\right) = \\exp\\!\\left(-\\frac{\\Delta H_v}{RT}\\right)$$",
    notes: "Vacancy fraction rises exponentially with temperature (typically $\\sim 10^{-4}$ near melting point $T_m$).",
    unitTrap: "Always convert $T$ to Kelvin; match $Q_v$ in eV/atom with $k_B = 8.617\\times 10^{-5}\\text{ eV/K}$.",
  },
  {
    id: "pm-fick",
    subject: "Physical Metallurgy",
    topic: "Vacancies & Diffusion",
    title: "Fick's Laws & Error Function Solution",
    formula: "$$J = -D\\frac{\\partial C}{\\partial x}, \\qquad \\frac{C_x - C_0}{C_s - C_0} = 1 - \\operatorname{erf}\\!\\left(\\frac{x}{2\\sqrt{Dt}}\\right)$$",
    notes: "For constant target concentration $C_x$, carburizing/diffusion depth scales with $\\frac{x^2}{Dt} = \\text{const} \\implies x \\propto \\sqrt{Dt}$.",
  },
  {
    id: "pm-arrhenius-d",
    subject: "Physical Metallurgy",
    topic: "Vacancies & Diffusion",
    title: "Arrhenius Diffusivity & Darken's Equation",
    formula: "$$D = D_0 \\exp\\!\\left(-\\frac{Q}{RT}\\right), \\qquad \\tilde{D} = X_A D_B + X_B D_A$$",
    notes: "Intrinsic fluxes $J_A \\neq J_B$ cause Kirkendall marker shift; $\\tilde{D}$ is the interdiffusion coefficient.",
  },
  {
    id: "pm-gibbs-phase",
    subject: "Physical Metallurgy",
    topic: "Phase Diagrams",
    title: "Gibbs Phase Rule (Condensed & General)",
    formula: "$$F = C - P + 2 \\quad (\\text{general}), \\qquad F = C - P + 1 \\quad (P = 1\\text{ atm fixed})$$",
    notes: "At an invariant binary reaction (eutectic, peritectic, eutectoid), $C=2, P=3 \\implies F=0$.",
  },
  {
    id: "pm-lever",
    subject: "Physical Metallurgy",
    topic: "Phase Diagrams",
    title: "Lever Rule (Weight Fraction)",
    formula: "$$W_\\alpha = \\frac{C_\\beta - C_0}{C_\\beta - C_\\alpha}, \\qquad W_\\beta = \\frac{C_0 - C_\\alpha}{C_\\beta - C_\\alpha}$$",
    notes: "Take the opposite lever arm divided by the total tie-line length at constant temperature.",
  },
  {
    id: "pm-nucleation",
    subject: "Physical Metallurgy",
    topic: "Phase Transformations",
    title: "Homogeneous Nucleation Radius & Barrier",
    formula: "$$r^* = \\frac{2\\gamma T_m}{\\Delta H_m \\,\\Delta T}, \\qquad \\Delta G^*_{\\text{hom}} = \\frac{16\\pi\\gamma^3 T_m^2}{3(\\Delta H_m \\,\\Delta T)^2}$$",
    notes: "Heterogeneous barrier reduces by wetting factor: $\\Delta G^*_{\\text{het}} = \\Delta G^*_{\\text{hom}} \\cdot \\frac{(2+\\cos\\theta)(1-\\cos\\theta)^2}{4}$.",
    unitTrap: "$\\Delta H_m$ here is latent heat per unit VOLUME ($\text{J/m}^3$), not $\\text{J/mol}$!",
  },
  {
    id: "pm-jma",
    subject: "Physical Metallurgy",
    topic: "Phase Transformations",
    title: "Johnson–Mehl–Avrami (JMA) Kinetics",
    formula: "$$f(t) = 1 - \\exp(-k t^n), \\qquad \\ln\\!\\left[\\ln\\!\\left(\\frac{1}{1-f}\\right)\\right] = \\ln k + n\\ln t$$",
    notes: "Avrami exponent $n$ depends on nucleation & growth dimensionality (typically 1–4).",
  },
  {
    id: "pm-hall-conductivity",
    subject: "Physical Metallurgy",
    topic: "Electronic & Magnetic",
    title: "Electrical Conductivity & Matthiessen's Rule",
    formula: "$$\\sigma = n|e|\\mu_e + p|e|\\mu_h, \\qquad \\rho_{\\text{total}} = \\rho_{\\text{thermal}}(T) + \\rho_{\\text{impurity}} + \\rho_{\\text{defect}}$$",
    notes: "For intrinsic semiconductors, $\\sigma \\propto \\exp(-E_g / 2k_B T)$.",
  },

  // Thermodynamics & Rate Processes
  {
    id: "th-gibbs",
    subject: "Thermodynamics & Rate Processes",
    topic: "Metallurgical Thermodynamics",
    title: "Gibbs Free Energy & Equilibrium Constant",
    formula: "$$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -RT\\ln K_{\\text{eq}}$$",
    notes: "If $\\Delta G^\\circ < 0$, $K_{\\text{eq}} > 1$ (products favored at standard states). At equilibrium $\\Delta G = 0$.",
  },
  {
    id: "th-vanthoff",
    subject: "Thermodynamics & Rate Processes",
    topic: "Metallurgical Thermodynamics",
    title: "Van't Hoff & Clausius–Clapeyron Equations",
    formula: "$$\\frac{d(\\ln K)}{dT} = \\frac{\\Delta H^\\circ}{RT^2}, \\qquad \\ln\\!\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)$$",
    notes: "Endothermic reactions ($\\Delta H^\\circ > 0$) increase $K$ with temperature.",
  },
  {
    id: "th-ellingham",
    subject: "Thermodynamics & Rate Processes",
    topic: "Ellingham Diagrams",
    title: "Oxide Stability & Oxygen Partial Pressure",
    formula: "$$\\Delta G^\\circ = RT\\ln p_{\\text{O}_2} \\quad (\\text{for } \\tfrac{2x}{y}\\text{M} + \\text{O}_2 \\to \\tfrac{2}{y}\\text{M}_x\\text{O}_y)$$",
    notes: "All metal oxidation lines have positive slopes ($\\Delta S^\\circ < 0$ because $\\text{O}_2$ gas is consumed); $2\\text{C}+\\text{O}_2\\to 2\\text{CO}$ has negative slope.",
  },
  {
    id: "th-solutions",
    subject: "Thermodynamics & Rate Processes",
    topic: "Solution Thermodynamics",
    title: "Raoult's Law, Henry's Law & Activity",
    formula: "$$a_i = \\gamma_i X_i, \\qquad \\mu_i = \\mu_i^\\circ + RT\\ln a_i, \\qquad \\ln\\gamma_A = \\frac{\\Omega}{RT}X_B^2$$",
    notes: "Regular solution obeys $\\Delta S_{\\text{mix}} = -R(X_A\\ln X_A + X_B\\ln X_B)$ and $\\Delta H_{\\text{mix}} = \\Omega X_A X_B$.",
  },
  {
    id: "th-sievert",
    subject: "Thermodynamics & Rate Processes",
    topic: "Solution Thermodynamics",
    title: "Sievert's Law & Wagner Interaction Parameters",
    formula: "$$[\\text{wt}\\%\\,\\text{H}] = K_H\\sqrt{p_{\\text{H}_2}}, \\qquad \\log f_i = \\sum_j e_i^j [\\text{wt}\\%\\,j]$$",
    notes: "Diatomic gases ($\text{H}_2, \\text{N}_2, \\text{O}_2$) dissolve atomically in molten metals so solubility varies with $\\sqrt{p}$.",
  },
  {
    id: "th-conduction",
    subject: "Thermodynamics & Rate Processes",
    topic: "Transport Phenomena",
    title: "Steady Conduction Resistances (Slab & Cylinder)",
    formula: "$$R_{\\text{slab}} = \\frac{L}{kA}, \\qquad R_{\\text{cyl}} = \\frac{\\ln(r_2/r_1)}{2\\pi k L}, \\qquad R_{\\text{conv}} = \\frac{1}{hA}$$",
    notes: "Critical insulation radius for a cylinder: $r_{\\text{crit}} = k / h$; for a sphere: $2k / h$.",
  },
  {
    id: "th-dimensionless",
    subject: "Thermodynamics & Rate Processes",
    topic: "Transport Phenomena",
    title: "Key Dimensionless Numbers in Metallurgy",
    formula: "$$Re = \\frac{\\rho v D}{\\mu}, \\quad Pr = \\frac{\\nu}{\\alpha}, \\quad Nu = \\frac{hL}{k}, \\quad Bi = \\frac{hL_c}{k_s}, \\quad Sc = \\frac{\\nu}{D}, \\quad Sh = \\frac{k_m L}{D}$$",
    notes: "Lumped-capacitance cooling valid when $Bi < 0.1$: $\\frac{T-T_\\infty}{T_i-T_\\infty} = \\exp\\!\\left(-\\frac{hA}{\\rho V c_p}t\\right)$.",
    unitTrap: "Use solid thermal conductivity $k_s$ in Biot ($Bi$) and fluid conductivity $k_f$ in Nusselt ($Nu$).",
  },
  {
    id: "th-stokes",
    subject: "Thermodynamics & Rate Processes",
    topic: "Transport Phenomena",
    title: "Stokes Law & Inclusion Flotation Velocity",
    formula: "$$v_t = \\frac{g d_p^2 (\\rho_p - \\rho_f)}{18\\mu} \\qquad (Re_p < 1)$$",
    notes: "Directly governs oxide inclusion flotation in liquid steel tundishes and mineral settling.",
  },

  // Extractive Metallurgy
  {
    id: "ex-comminution",
    subject: "Extractive Metallurgy",
    topic: "Mineral Processing",
    title: "Comminution Laws (Rittinger, Kick, Bond)",
    formula: "$$E_R = K_R\\left(\\frac{1}{d_2}-\\frac{1}{d_1}\\right), \\quad E_K = K_K\\ln\\!\\left(\\frac{d_1}{d_2}\\right), \\quad W = 10\\,W_i\\left(\\frac{1}{\\sqrt{P_{80}}} - \\frac{1}{\\sqrt{F_{80}}}\\right)$$",
    notes: "Bond's Law gives specific energy $W$ in $\\text{kWh/short ton}$ when $P_{80}, F_{80}$ are in microns ($\\mu\\text{m}$).",
    unitTrap: "In Bond's equation, $P_{80}$ and $F_{80}$ MUST be entered in microns ($\\mu\\text{m}$), not mm!",
  },
  {
    id: "ex-separation",
    subject: "Extractive Metallurgy",
    topic: "Mineral Processing",
    title: "Metallurgical Recovery & Ratio of Concentration",
    formula: "$$R = \\frac{C c}{F f} = \\frac{c(f - t)}{f(c - t)}, \\qquad K = \\frac{F}{C} = \\frac{c - t}{f - t}$$",
    notes: "Feed ($F, f$), Concentrate ($C, c$), and Tailings ($T, t$) mass and grade balance ($F = C + T$, $Ff = Cc + Tt$).",
  },
  {
    id: "ex-slag-basicity",
    subject: "Extractive Metallurgy",
    topic: "Iron & Steelmaking",
    title: "Slag Basicity (V-Ratio & Optical Basicity)",
    formula: "$$B_2 = \\frac{\\%\\text{CaO}}{\\%\\text{SiO}_2}, \\qquad B_4 = \\frac{\\%\\text{CaO} + \\%\\text{MgO}}{\\%\\text{SiO}_2 + \\%\\text{Al}_2\\text{O}_3}$$",
    notes: "Higher slag basicity strongly improves desulfurization ($S_{\\text{slag}}/S_{\\text{metal}}$) and dephosphorization (with oxidizing FeO).",
  },
  {
    id: "ex-nernst",
    subject: "Extractive Metallurgy",
    topic: "Electrometallurgy & Corrosion",
    title: "Nernst Equation & Cell Potential",
    formula: "$$E = E^\\circ - \\frac{RT}{nF}\\ln Q = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q \\quad (\\text{at } 298\\text{ K})$$",
    notes: "Standard free energy change of electrochemical cell: $\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$.",
    unitTrap: "Remember $0.0591\\text{ V}$ applies ONLY at $298\\text{ K}$; use $2.303\\,RT/nF$ at any other $T$.",
  },
  {
    id: "ex-faraday",
    subject: "Extractive Metallurgy",
    topic: "Electrometallurgy & Corrosion",
    title: "Faraday's Laws & Corrosion Rate",
    formula: "$$m = \\eta_{\\text{curr}} \\frac{I t M}{n F}, \\qquad \\text{CR (mm/yr)} = 3.27\\times 10^{-3}\\,\\frac{i_{\\text{corr}}\\,\\text{EW}}{\\rho}$$",
    notes: "In the CR formula, $i_{\\text{corr}}$ is in $\\mu\\text{A/cm}^2$, $\\text{EW}=M/n$ is equivalent weight, and $\\rho$ is in $\\text{g/cm}^3$.",
  },
  {
    id: "ex-pbr",
    subject: "Extractive Metallurgy",
    topic: "Corrosion & Oxidation",
    title: "Pilling–Bedworth Ratio & Parabolic Oxidation",
    formula: "$$\\text{PBR} = \\frac{V_{\\text{oxide per metal atom}}}{V_{\\text{metal atom}}} = \\frac{M_{\\text{ox}}\\,\\rho_m}{n\\,M_m\\,\\rho_{\\text{ox}}}, \\qquad x^2 = k_p t$$",
    notes: "$\\text{PBR} < 1$: porous/non-protective; $1 \\le \\text{PBR} \\le 2$: protective adherent scale; $\\text{PBR} > 2$: compressive spalling.",
  },

  // Mechanical Metallurgy
  {
    id: "me-elastic",
    subject: "Mechanical Metallurgy",
    topic: "Stress & Strain Analysis",
    title: "Isotropic Elastic Constants Relations",
    formula: "$$E = 2G(1+\\nu) = 3K(1-2\\nu) = \\frac{9KG}{3K+G}$$",
    notes: "Poisson's ratio for isotropic solids satisfies $-1 < \\nu \\le 0.5$ (plastic constant-volume deformation uses $\\nu = 0.5$).",
  },
  {
    id: "me-mohr",
    subject: "Mechanical Metallurgy",
    topic: "Stress & Strain Analysis",
    title: "2D Principal Stresses & Max Shear (Mohr's Circle)",
    formula: "$$\\sigma_{1,2} = \\frac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}, \\qquad \\tau_{\\max} = \\frac{\\sigma_1 - \\sigma_2}{2}$$",
    notes: "Center of Mohr's circle is at $\\left(\\frac{\\sigma_x+\\sigma_y}{2}, 0\\right)$ and radius is $\\tau_{\\max}$.",
  },
  {
    id: "me-yield",
    subject: "Mechanical Metallurgy",
    topic: "Stress & Strain Analysis",
    title: "Tresca vs. von Mises Yield Criteria",
    formula: "$$\\sigma_1 - \\sigma_3 = \\sigma_y \\;(\\text{Tresca}), \\qquad \\sqrt{\\tfrac{1}{2}\\big[(\\sigma_1-\\sigma_2)^2+(\\sigma_2-\\sigma_3)^2+(\\sigma_3-\\sigma_1)^2\\big]} = \\sigma_y \\;(\\text{von Mises})$$",
    notes: "Under pure shear ($\\sigma_1 = -\\sigma_2 = \\tau, \\sigma_3 = 0$), Tresca predicts $k = 0.5\\sigma_y$, von Mises predicts $k = \\sigma_y / \\sqrt{3} \\approx 0.577\\sigma_y$.",
  },
  {
    id: "me-dislocation",
    subject: "Mechanical Metallurgy",
    topic: "Dislocations & Plasticity",
    title: "Schmid's Law, Dislocation Energy & Orowan Stress",
    formula: "$$\\tau_{\\text{rss}} = \\sigma\\cos\\phi\\cos\\lambda, \\qquad U \\approx \\frac{1}{2}Gb^2, \\qquad \\Delta\\tau_{\\text{Orowan}} = \\frac{Gb}{L}$$",
    notes: "Critical resolved shear stress $\\tau_c$ is material intrinsic; max Schmid factor is $0.5$ at $\\phi=\\lambda=45^\\circ$.",
  },
  {
    id: "me-hall-petch",
    subject: "Mechanical Metallurgy",
    topic: "Strengthening Mechanisms",
    title: "Hall–Petch Grain-Size Strengthening",
    formula: "$$\\sigma_y = \\sigma_0 + k_y d^{-1/2}$$",
    notes: "Finer grain size $d$ raises yield strength AND toughness simultaneously (unlike work hardening/precipitation).",
  },
  {
    id: "me-fracture",
    subject: "Mechanical Metallurgy",
    topic: "Fracture Mechanics",
    title: "Griffith Fracture & Stress Intensity Factor",
    formula: "$$\\sigma_f = \\sqrt{\\frac{2E\\gamma_s}{\\pi a}} \\;(\\text{plane stress}), \\qquad K_I = Y\\sigma\\sqrt{\\pi a} \\ge K_{IC}$$",
    notes: "Note $a$ is half-length of an internal crack, OR full length of a surface edge crack.",
    unitTrap: "$K_{IC}$ is in $\\text{MPa}\\sqrt{\\text{m}}$, so crack length $a$ MUST be converted from mm to meters!",
  },
  {
    id: "me-fatigue-creep",
    subject: "Mechanical Metallurgy",
    topic: "Creep & Fatigue",
    title: "Paris Crack Growth, Goodman & Larson–Miller",
    formula: "$$\\frac{da}{dN} = C(\\Delta K)^m, \\qquad \\frac{\\sigma_a}{\\sigma_e} + \\frac{\\sigma_m}{\\sigma_u} = 1, \\qquad \\text{LMP} = T(C + \\log_{10} t_r)$$",
    notes: "Larson–Miller temperature $T$ is in Kelvin (with $C \\approx 20$), rupture time $t_r$ in hours.",
  },

  // Manufacturing Processes
  {
    id: "mf-chvorinov",
    subject: "Manufacturing Processes",
    topic: "Metal Casting",
    title: "Chvorinov's Solidification Rule",
    formula: "$$t_s = C_m \\left(\\frac{V}{A}\\right)^n \\qquad (n \\approx 2)$$",
    notes: "Riser modulus $M_r = (V/A)_{\\text{riser}} > M_c$ (typically $\\ge 1.2\\,M_c$) ensures directional solidification.",
  },
  {
    id: "mf-bernoulli",
    subject: "Manufacturing Processes",
    topic: "Metal Casting",
    title: "Gating Flow Velocity & Sprue Taper",
    formula: "$$v = \\sqrt{2gh}, \\qquad A_{\\text{choke}} v = \\frac{V_{\\text{mold}}}{t_{\\text{pour}}}, \\qquad \\frac{A_2}{A_1} = \\sqrt{\\frac{h_1}{h_2}}$$",
    notes: "Parabolic sprue taper prevents air aspiration caused by accelerating molten metal stream.",
  },
  {
    id: "mf-true-strain",
    subject: "Manufacturing Processes",
    topic: "Metal Forming",
    title: "True Stress, True Strain & Hollomon Equation",
    formula: "$$\\varepsilon = \\ln(1+e) = \\ln\\!\\left(\\frac{A_0}{A}\\right), \\qquad \\sigma_T = \\sigma_e(1+e), \\qquad \\sigma = K\\varepsilon^n$$",
    notes: "Considère necking instability occurs precisely when true uniform strain reaches $\\varepsilon_u = n$.",
  },
  {
    id: "mf-rolling",
    subject: "Manufacturing Processes",
    topic: "Metal Forming",
    title: "Rolling Max Draft, Bite Angle & Contact Length",
    formula: "$$\\Delta h_{\\max} = \\mu^2 R, \\qquad L_p \\approx \\sqrt{R\\,\\Delta h}, \\qquad \\cos\\alpha = 1 - \\frac{\\Delta h}{2R}$$",
    notes: "Without slipping, friction coefficient $\\mu \\ge \\tan\\alpha$; roll force $F \\approx \\bar{\\sigma}_f\\,w\\,L_p$.",
  },
  {
    id: "mf-welding",
    subject: "Manufacturing Processes",
    topic: "Welding & Joining",
    title: "Arc Heat Input & IIW Carbon Equivalent",
    formula: "$$H_{\\text{net}} = \\frac{\\eta V I}{v}, \\qquad \\text{CE} = C + \\frac{Mn}{6} + \\frac{Cr+Mo+V}{5} + \\frac{Ni+Cu}{15}$$",
    notes: "$H_{\\text{net}}$ is in $\\text{J/mm}$ when speed $v$ is in $\\text{mm/s}$; $\\text{CE} > 0.45$ requires preheat to prevent hydrogen cold cracking.",
  },

  // Engineering Mathematics
  {
    id: "em-linalg",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    title: "Eigenvalue Trace & Determinant Identities",
    formula: "$$\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)$$",
    notes: "Real symmetric matrices have real eigenvalues and orthogonal eigenvectors for distinct $\\lambda_i$.",
  },
  {
    id: "em-ode",
    subject: "Engineering Mathematics",
    topic: "Differential Equations",
    title: "First-Order Linear ODE & Integrating Factor",
    formula: "$$y' + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P(x)\\,dx}, \\qquad y\\cdot\\text{IF} = \\int Q(x)\\cdot\\text{IF}\\,dx + C$$",
    notes: "Check exactness ($\\partial M/\\partial y = \\partial N/\\partial x$) before using IF.",
  },
  {
    id: "em-prob",
    subject: "Engineering Mathematics",
    topic: "Probability & Statistics",
    title: "Binomial, Poisson & Normal Distribution",
    formula: "$$P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}, \\qquad P_{\\text{Pois}}(k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}, \\qquad Z = \\frac{X-\\mu}{\\sigma}$$",
    notes: "Poisson mean $= \\lambda$, variance $= \\lambda$. Binomial mean $= np$, variance $= np(1-p)$.",
  },
  {
    id: "em-numerical",
    subject: "Engineering Mathematics",
    topic: "Numerical Methods",
    title: "Newton–Raphson & Simpson's 1/3 Rule",
    formula: "$$x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}, \\qquad \\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\big[(y_0+y_n) + 4\\sum_{\\text{odd}}y_i + 2\\sum_{\\text{even}}y_i\\big]$$",
    notes: "Simpson's 1/3 requires an EVEN number of subintervals $n$ ($O(h^4)$ error); Trapezoidal works for any $n$ ($O(h^2)$ error).",
  },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: "fc-01",
    subject: "Physical Metallurgy",
    topic: "XRD Rules",
    prompt: "What are the XRD reflection rules for BCC vs. FCC crystals?",
    answerFormula: "BCC: $(h+k+l)$ must be EVEN | FCC: $(h,k,l)$ must be ALL EVEN or ALL ODD",
    explanation: "First 4 BCC $\\sin^2\\theta$ ratios: $1:2:3:4$ (110, 200, 211, 220). First 4 FCC ratios: $3:4:8:11$ (111, 200, 220, 311).",
    trap: "Remember: Ratio $3:4:8:11$ immediately identifies FCC; $1:2:3:4$ identifies BCC.",
  },
  {
    id: "fc-02",
    subject: "Physical Metallurgy",
    topic: "Fe-Fe3C",
    prompt: "State the 3 invariant reactions & temperatures in the Fe–Fe₃C diagram.",
    answerFormula: "Peritectic ($1493^\\circ\\text{C}$): $L + \\delta \\leftrightarrow \\gamma$ | Eutectic ($1147^\\circ\\text{C}$): $L \\leftrightarrow \\gamma + \\text{Fe}_3\\text{C}$ | Eutectoid ($727^\\circ\\text{C}$): $\\gamma \\leftrightarrow \\alpha + \\text{Fe}_3\\text{C}$",
    explanation: "Eutectoid carbon composition is $0.76\\text{ wt\\% C}$, eutectic is $4.3\\text{ wt\\% C}$, max C in $\\alpha$ is $0.022\\%$, max C in $\\gamma$ is $2.14\\%$.",
  },
  {
    id: "fc-03",
    subject: "Physical Metallurgy",
    topic: "Solidification",
    prompt: "How do critical nucleus radius $r^*$ and barrier $\\Delta G^*$ scale with undercooling $\\Delta T$?",
    answerFormula: "$$r^* \\propto \\frac{1}{\\Delta T}, \\qquad \\Delta G^* \\propto \\frac{1}{(\\Delta T)^2}$$",
    explanation: "Increasing undercooling steeply lowers the nucleation barrier $\\Delta G^*$, triggering rapid fine-grained nucleation.",
  },
  {
    id: "fc-04",
    subject: "Physical Metallurgy",
    topic: "Crystal Slip",
    prompt: "Name the slip plane and slip direction in FCC and BCC metals.",
    answerFormula: "FCC: $\\{111\\}\\langle 110\\rangle$ (12 systems) | BCC: $\\{110\\}\\langle 111\\rangle$ (also $\\{211\\}, \\{321\\}$)",
    explanation: "Slip occurs along the closest-packed direction on the densest atomic plane.",
  },
  {
    id: "fc-05",
    subject: "Physical Metallurgy",
    topic: "Hume-Rothery",
    prompt: "List Hume-Rothery's 4 rules for complete substitutional solid solubility.",
    answerFormula: "$\\Delta r < 15\\%$, Same Crystal Structure, Similar Electronegativity, Equal Valency",
    explanation: "All 4 conditions must hold for unlimited solubility (e.g., Cu–Ni). Difference $>15\\%$ size factor restricts solubility.",
  },
  {
    id: "fc-06",
    subject: "Physical Metallurgy",
    topic: "Diffusion",
    prompt: "What is the sign and order of vacancy vs interstitial diffusion activation energy $Q$?",
    answerFormula: "$Q_{\\text{interstitial}} \\ll Q_{\\text{substitutional}}$, because interstitial jumps need no vacancy formation energy $Q_v$.",
    explanation: "Thus C in Fe diffuses orders of magnitude faster than substitutional Ni or Cr at the same $T$.",
  },
  {
    id: "fc-07",
    subject: "Thermodynamics & Rate Processes",
    topic: "Ellingham",
    prompt: "Why does the $2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$ line slope downward in an Ellingham diagram?",
    answerFormula: "$$\\Delta n_{\\text{gas}} = +1 \\implies \\Delta S^\\circ > 0 \\implies \\text{slope } (-\\Delta S^\\circ) < 0$$",
    explanation: "1 mol $\\text{O}_2$ produces 2 mol $\\text{CO}$, increasing entropy, so carbon becomes an increasingly strong reducer at high $T$.",
  },
  {
    id: "fc-08",
    subject: "Thermodynamics & Rate Processes",
    topic: "Solutions",
    prompt: "In a binary system, if $\\Omega < 0$ (negative deviation from Raoult's law), what does it mean physically?",
    answerFormula: "A–B bonds are stronger than average A–A and B–B bonds ($\\Delta H_{\\text{mix}} < 0$, ordering / compound tendency).",
    explanation: "Activity coefficients satisfy $\\gamma_i < 1$. Positive deviation ($\\Omega > 0$) tends toward clustering / miscibility gap.",
  },
  {
    id: "fc-09",
    subject: "Thermodynamics & Rate Processes",
    topic: "Heat Transfer",
    prompt: "When does adding insulation to a thin pipe INCREASE heat loss instead of reducing it?",
    answerFormula: "When outer radius $r < r_{\\text{crit}} = \\frac{k}{h}$ (for a cylinder) or $r < \\frac{2k}{h}$ (for a sphere).",
    explanation: "Increased surface area initially outweighs conduction resistance until $r$ exceeds $r_{\\text{crit}}$.",
  },
  {
    id: "fc-10",
    subject: "Thermodynamics & Rate Processes",
    topic: "Mass Transfer",
    prompt: "State the mass transfer equivalents of Nusselt ($Nu$) and Prandtl ($Pr$) numbers.",
    answerFormula: "$Nu \\leftrightarrow Sh = \\frac{k_m L}{D}$ (Sherwood) | $Pr \\leftrightarrow Sc = \\frac{\\nu}{D}$ (Schmidt)",
    explanation: "Heat-mass analogy replaces $h/k$ with $k_m/D$ and thermal diffusivity $\\alpha$ with mass diffusivity $D$.",
  },
  {
    id: "fc-11",
    subject: "Extractive Metallurgy",
    topic: "Ironmaking",
    prompt: "Why is limestone ($\text{CaCO}_3$) charged into a Blast Furnace?",
    answerFormula: "Calcines to $\\text{CaO}$ to flux acidic gangue ($\\text{SiO}_2, \\text{Al}_2\\text{O}_3$) into fluid calcium-aluminosilicate slag + desulfurization.",
    explanation: "High basicity slag captures S as $\\text{CaS}$ and lowers slag melting point/viscosity.",
  },
  {
    id: "fc-12",
    subject: "Extractive Metallurgy",
    topic: "Steelmaking",
    prompt: "Compare LD (BOF) steelmaking reactions: which impurities oxidize early vs late?",
    answerFormula: "Si & Mn oxidize FIRST (low $T$); C oxidizes strongly at higher $T$; P needs high basicity, high FeO & lower $T$.",
    explanation: "Exothermic Si oxidation provides early bath heat; dephosphorization reverses if $T$ climbs too high without sufficient lime/FeO.",
  },
  {
    id: "fc-13",
    subject: "Extractive Metallurgy",
    topic: "Non-Ferrous",
    prompt: "State the electrolyte and temperature in Hall–Héroult Aluminium electrolysis.",
    answerFormula: "$2\\text{–}6\\%\\text{ Al}_2\\text{O}_3$ dissolved in molten Cryolite ($\\text{Na}_3\\text{AlF}_6$) at $\\sim 950\\text{–}970^\\circ\\text{C}$.",
    explanation: "Pure $\\text{Al}_2\\text{O}_3$ melts at $\\sim 2050^\\circ\\text{C}$; cryolite + $\\text{AlF}_3/\\text{CaF}_2$ dramatically cuts operating temperature.",
  },
  {
    id: "fc-14",
    subject: "Extractive Metallurgy",
    topic: "Corrosion",
    prompt: "In galvanic corrosion, what determines which metal corrodes faster when area ratio changes?",
    answerFormula: "Large Cathode / Small Anode area ratio causes severe localized anodic current density ($i_A = i_C \\cdot \\frac{A_C}{A_A}$).",
    explanation: "Never use steel rivets (small anode) on copper sheets (large cathode) in seawater!",
  },
  {
    id: "fc-15",
    subject: "Mechanical Metallurgy",
    topic: "Yielding",
    prompt: "What is the ratio of shear yield stress $k$ to tensile yield stress $\\sigma_y$ under Tresca vs. von Mises?",
    answerFormula: "Tresca: $k = 0.500\\,\\sigma_y$ | von Mises: $k = \\frac{\\sigma_y}{\\sqrt{3}} \\approx 0.577\\,\\sigma_y$",
    explanation: "Tresca is always more conservative (inscribed hexagon inside the von Mises ellipse).",
  },
  {
    id: "fc-16",
    subject: "Mechanical Metallurgy",
    topic: "Fracture",
    prompt: "Why does thick plate show lower fracture toughness $K_C$ than thin sheet of the same alloy?",
    answerFormula: "Thick plate induces Plane Strain (high triaxiality / small plastic zone), giving minimum intrinsic toughness $K_{IC}$.",
    explanation: "Plane strain condition requires thickness $B \\ge 2.5\\left(\\frac{K_{IC}}{\\sigma_y}\\right)^2$.",
  },
  {
    id: "fc-17",
    subject: "Mechanical Metallurgy",
    topic: "Dislocations",
    prompt: "Compare Edge vs. Screw dislocations: Burgers vector orientation and climb capability.",
    answerFormula: "Edge: $\\vec{b} \\perp \\vec{t}$ (can glide & climb) | Screw: $\\vec{b} \\parallel \\vec{t}$ (can cross-slip, CANNOT climb).",
    explanation: "Screw dislocations cross-slip between intersecting slip planes; edge dislocations need vacancy diffusion to climb.",
  },
  {
    id: "fc-18",
    subject: "Manufacturing Processes",
    topic: "Casting",
    prompt: "Between a sphere, cylinder ($h=d$), and cube of equal volume, which solidifies LAST?",
    answerFormula: "Sphere solidifies LAST (smallest surface area $A$ for a fixed volume $V$ $\\implies$ highest $V/A$ modulus).",
    explanation: "By Chvorinov's rule $t_s \\propto (V/A)^2$, minimum surface area maximizes solidification time.",
  },
  {
    id: "fc-19",
    subject: "Manufacturing Processes",
    topic: "Forming",
    prompt: "What happens if rolling bite angle $\\alpha > \\tan^{-1}(\\mu)$?",
    answerFormula: "The slab cannot enter the rolls unaided ($\text{draft } \\Delta h > \\mu^2 R$ violates horizontal force entry condition).",
    explanation: "Reduce draft, increase roll radius $R$, or raise friction $\\mu$ at entry.",
  },
  {
    id: "fc-20",
    subject: "Manufacturing Processes",
    topic: "Welding",
    prompt: "In DCEN (straight polarity) vs DCEP (reverse polarity) arc welding, where is ~2/3 of the heat generated?",
    answerFormula: "DCEN (electrode −): ~2/3 heat on workpiece (deeper penetration) | DCEP (electrode +): ~2/3 heat on electrode + cathodic cleaning.",
    explanation: "DCEP breaks refractory $\\text{Al}_2\\text{O}_3$ surface oxide on Aluminium/Magnesium via positive ion bombardment.",
  },
  {
    id: "fc-21",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    prompt: "If matrix $A$ has eigenvalues $\\lambda_1, \\lambda_2, \\lambda_3$, what are the eigenvalues of $A^{-1}$ and $A^2 + 3I$?",
    answerFormula: "$A^{-1}: 1/\\lambda_i$ | $A^2 + 3I: \\lambda_i^2 + 3$",
    explanation: "Any polynomial $p(A)$ shifts eigenvalues to $p(\\lambda_i)$ while preserving the exact same eigenvectors.",
  },
  {
    id: "fc-22",
    subject: "Engineering Mathematics",
    topic: "Numerical Methods",
    prompt: "Compare the order of convergence of Bisection, Regula-Falsi, Secant, and Newton–Raphson.",
    answerFormula: "Bisection: 1 (linear) | Secant: $1.618$ (superlinear) | Newton–Raphson: 2 (quadratic)",
    explanation: "Newton–Raphson fails/slows if $f'(x) \\approx 0$ near a root or at multiple roots.",
  },
];

export const ORE_TABLE = [
  { ore: "Hematite", formula: "Fe₂O₃", metal: "Iron (Fe)", note: "~70% Fe theoretical; primary Indian iron ore" },
  { ore: "Magnetite", formula: "Fe₃O₄", metal: "Iron (Fe)", note: "~72.4% Fe; strongly ferrimagnetic" },
  { ore: "Siderite", formula: "FeCO₃", metal: "Iron (Fe)", note: "Carbonate ore; calcined before smelting" },
  { ore: "Chalcopyrite", formula: "CuFeS₂", metal: "Copper (Cu)", note: "Most common copper sulfide ore (matte smelting)" },
  { ore: "Chalcocite", formula: "Cu₂S", metal: "Copper (Cu)", note: "White metal product in Cu converting" },
  { ore: "Malachite", formula: "CuCO₃·Cu(OH)₂", metal: "Copper (Cu)", note: "Green oxidized carbonate ore (hydrometallurgy)" },
  { ore: "Sphalerite", formula: "ZnS", metal: "Zinc (Zn)", note: "Also Zinc Blende; roasted prior to RLE or ISF" },
  { ore: "Galena", formula: "PbS", metal: "Lead (Pb)", note: "Cubic sulfide ore; sinter-roasted + BF smelted" },
  { ore: "Bauxite", formula: "Al₂O₃·xH₂O", metal: "Aluminium (Al)", note: "Gibbsite/Boehmite/Diaspore; Bayer leaching" },
  { ore: "Ilmenite / Rutile", formula: "FeTiO₃ / TiO₂", metal: "Titanium (Ti)", note: "Beach-sand ores; Kroll Mg-reduction via TiCl₄" },
  { ore: "Chromite", formula: "FeCr₂O₄", metal: "Chromium (Cr)", note: "Spinel; smelted to high/low-C ferrochrome" },
  { ore: "Pyrolusite", formula: "MnO₂", metal: "Manganese (Mn)", note: "Primary Mn ore for ferromanganese" },
  { ore: "Cassiterite", formula: "SnO₂", metal: "Tin (Sn)", note: "Gravity concentration + carbothermic reduction" },
  { ore: "Scheelite / Wolframite", formula: "CaWO₄ / (Fe,Mn)WO₄", metal: "Tungsten (W)", note: "Primary tungsten ores" },
];

export const ALLOY_TABLE = [
  { alloy: "304 Stainless Steel", composition: "18% Cr – 8% Ni – Bal Fe (≤0.08% C)", keyTrait: "Austenitic (FCC); watch sensitization ($\\text{Cr}_{23}\\text{C}_6$ at 500–850°C)" },
  { alloy: "316L Stainless Steel", composition: "16–18% Cr – 10–14% Ni – 2–3% Mo (≤0.03% C)", keyTrait: "Mo boosts pitting resistance; low C stops sensitization" },
  { alloy: "Hadfield Steel", composition: "~12–14% Mn – ~1.2% C – Bal Fe", keyTrait: "Austenitic; extreme work-hardening impact/wear resistance" },
  { alloy: "18-4-1 HSS (T1)", composition: "18% W – 4% Cr – 1% V – 0.75% C", keyTrait: "Red hardness via stable alloy carbides; secondary hardening" },
  { alloy: "Maraging Steel", composition: "18% Ni – 8–12% Co – 3–5% Mo – Ti (<0.03% C)", keyTrait: "Carbon-free lath martensite + intermetallic aging" },
  { alloy: "Cartridge Brass", composition: "70% Cu – 30% Zn", keyTrait: "Single-phase $\\alpha$ FCC; high ductility for deep drawing" },
  { alloy: "Muntz Metal", composition: "60% Cu – 40% Zn", keyTrait: "Duplex $(\\alpha+\\beta)$ brass; hot-worked, dezincification risk" },
  { alloy: "Duralumin (2024)", composition: "~4.4% Cu – 1.5% Mg – 0.6% Mn – Bal Al", keyTrait: "Classic age-hardenable (GP zones → $\\theta'' \\to \\theta' \\to \\text{CuAl}_2$)" },
  { alloy: "LM6 (Silumin)", composition: "Al – ~11–13% Si (eutectic)", keyTrait: "Na/Sr modification refines acicular eutectic Si; high castability" },
  { alloy: "Ti-6Al-4V", composition: "6% Al ($\\alpha$-stabilizer) – 4% V ($\\beta$-stabilizer)", keyTrait: "Workhorse $(\\alpha+\\beta)$ aerospace/biomedical Ti alloy" },
  { alloy: "Inconel 718", composition: "~52% Ni – 19% Cr – 18% Fe – 5% Nb – 3% Mo", keyTrait: "Superalloy strengthened by coherent $\\gamma''$ ($\\text{Ni}_3\\text{Nb}$)" },
  { alloy: "Monel 400", composition: "~67% Ni – 30% Cu", keyTrait: "Single-phase FCC; marine & HF acid corrosion resistance" },
];

export const CRYSTAL_GEOMETRY_TABLE = [
  { structure: "Simple Cubic (SC)", cn: "6", nEff: "1", aRatio: "a = 2R", apf: "0.52 (52%)", slip: "{100}<100>", xrd: "All h,k,l (1,2,3,4,5,6...)" },
  { structure: "BCC", cn: "8", nEff: "2", aRatio: "a = 4R/√3", apf: "0.68 (68%)", slip: "{110}<111> (also {211},{321})", xrd: "h+k+l even (1,2,3,4,5,6...)" },
  { structure: "FCC", cn: "12", nEff: "4", aRatio: "a = 2√2 R", apf: "0.74 (74%)", slip: "{111}<110> (12 systems)", xrd: "h,k,l unmixed (3,4,8,11,12,16...)" },
  { structure: "HCP (ideal c/a = 1.633)", cn: "12", nEff: "6", aRatio: "a = 2R", apf: "0.74 (74%)", slip: "(0001)<11-20> (3 basal)", xrd: "h+2k=3n & l odd forbidden" },
  { structure: "Diamond Cubic (Si, Ge)", cn: "4", nEff: "8", aRatio: "a = 8R/√3", apf: "0.34 (34%)", slip: "{111}<110> (covalent high τ_p)", xrd: "FCC + h+k+l = 4n or odd (3,8,11,16,19...)" },
];

export const NDT_TABLE = [
  { method: "Visual / Liquid Penetrant (LPT)", detects: "Surface-breaking cracks & porosity only", materials: "Non-porous metals, ceramics, plastics", depth: "Open to surface only" },
  { method: "Magnetic Particle (MPT)", detects: "Surface & slightly sub-surface cracks", materials: "Ferromagnetic only (Fe, Ni, Co, ferritic steel — NOT 304 SS/Al/Cu)", depth: "Up to ~2–3 mm" },
  { method: "Eddy Current (ECT)", detects: "Surface/near-surface cracks, conductivity, coating thickness", materials: "Electrically conductive metals only", depth: "Skin depth (few mm)" },
  { method: "Ultrasonic Testing (UT)", detects: "Internal planar cracks, laminations, inclusions, wall thickness", materials: "Metals, welds, composites (needs couplant)", depth: "Meters (highest depth)" },
  { method: "Radiography (RT / X-ray)", detects: "Internal volumetric voids (gas pores, slag, shrinkage)", materials: "All engineering materials (castings & welds)", depth: "Moderate (needs 2-sided access)" },
];

export const NAT_TRAPS: Array<{ title: string; trap: string; fix: string }> = [
  {
    title: "2θ vs θ in Bragg's Law",
    trap: "Diffractometer plots and GATE stems almost always quote $2\\theta$ (e.g. $2\\theta = 44.6^\\circ$).",
    fix: "Always divide by 2 before taking $\\sin\\theta$ or $\\sin^2\\theta$.",
  },
  {
    title: "Crack Length a vs 2a in Fracture",
    trap: "Central through-crack of length $2a$ uses half-length $a$, whereas edge crack of length $a$ uses full $a$.",
    fix: "Check whether the stem says 'internal crack of total length' ($a = L/2$) or 'edge crack' ($a = L$).",
  },
  {
    title: "Nucleation Latent Heat Units (ΔHm)",
    trap: "Plugging molar latent heat (J/mol) directly into $r^* = 2\\gamma T_m / (\\Delta H_m \\Delta T)$.",
    fix: "Convert $\\Delta H_m$ into J/m³ using density & molar mass ($\\Delta H_{\\text{vol}} = \\Delta H_{\\text{mol}} \\cdot \\rho / M$).",
  },
  {
    title: "Bond Work Index Particle Sizes",
    trap: "Entering feed $F_{80}$ and product $P_{80}$ in mm instead of microns ($\\mu\\text{m}$).",
    fix: "Convert to $\\mu\\text{m}$ ($1\\text{ mm} = 1000\\,\\mu\\text{m}$) so $W = 10W_i(P^{-0.5}-F^{-0.5})$ gives kWh/ton.",
  },
  {
    title: "Kelvin vs Celsius in Arrhenius / Ideal Gas",
    trap: "Using $T$ in °C inside $e^{-Q/RT}$, Ellingham $\\Delta G = \\Delta H - T\\Delta S$, or Larson–Miller $T(C+\\log t_r)$.",
    fix: "Always use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$ unless calculating a temperature difference $\\Delta T$.",
  },
  {
    title: "True Strain vs Engineering Strain",
    trap: "Applying Hollomon $\\sigma = K\\varepsilon^n$ or constant-volume rolling with engineering strain $e$.",
    fix: "Convert using $\\varepsilon = \\ln(1+e) = \\ln(h_0/h_f) = \\ln(A_0/A_f)$.",
  },
  {
    title: "wt% vs Mole Fraction (at%)",
    trap: "Using weight fractions inside regular solution $\\Delta G_{\\text{mix}}$, Raoult's Law $a_i = \\gamma_i X_i$, or Gibbs–Duhem.",
    fix: "Convert wt% to atomic/mole fraction $X_i$ first unless using wt%-standard Henry's $h_i$ & Wagner $e_i^j$.",
  },
  {
    title: "Biot Number vs Nusselt Number Conductivity",
    trap: "Swapping fluid $k_f$ and solid $k_s$ in $Bi$ and $Nu$.",
    fix: "$Bi = hL_c / k_{\\text{solid}}$ (internal vs external resistance); $Nu = hL / k_{\\text{fluid}}$.",
  },
  {
    title: "ln vs log₁₀ in Nernst & Avrami",
    trap: "Mixing natural log ($2.303\\,RT/nF$) with base-10 $0.0591\\text{ V}$ or using $\\log_{10}$ inside $\\exp(-kt^n)$.",
    fix: "Keep $\\ln$ with $RT/nF$ and $\\log_{10}$ strictly with $0.0591\\text{ V}$ at 298 K.",
  },
  {
    title: "Unit Conversion in K_IC (MPa√m)",
    trap: "Multiplying $\\sigma$ in MPa by $\\sqrt{\\pi a}$ with $a$ left in mm.",
    fix: "Convert $a$ to meters first ($1\\text{ mm} = 10^{-3}\\text{ m}$) to match $\\text{MPa}\\sqrt{\\text{m}}$.",
  },
];
