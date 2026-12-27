import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-04",
  number: 4,
  title: "Imperfections in Solids",
  subtitle:
    "Equilibrium vacancies, Hume-Rothery substitutional solid solutions, composition conversions (wt% ↔ at%), dislocations, grain boundaries, and ASTM grain size.",
  sourceRefs: [
    "Callister Ch. 4 (§4.1–§4.11)",
    "Askeland Essentials Ch. 4",
    "V. Raghavan Ch. 6",
  ],
  estimatedMins: 24,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "vacancy Hume-Rothery ASTM grain size Burgers",
  sections: [
    {
      id: "pm04-s1",
      heading: "4.1 Why Crystals Are Never Defect-Free (Equilibrium Vacancies)",
      body: [
        "No real crystalline metal has every lattice site occupied. Even at thermal equilibrium, removing $n_v$ atoms from the interior and placing them on the surface raises **enthalpy** ($+n_v Q_v$) because bonds are broken, yet drastically increases **configurational entropy** ($\\Delta S_{\\text{config}} = k_B \\ln \\Omega$). Minimizing Gibbs free energy $G = H - TS$ guarantees an equilibrium vacancy fraction $N_v / N$ at any $T > 0\\text{ K}$:",
        "$$N_v = N \\exp\\left(-\\frac{Q_v}{k_B T}\\right) \\qquad \\text{where } N = \\frac{N_A \\rho}{A}$$",
        "Here $Q_v$ is the vacancy formation energy ($\\sim 0.7\\text{–}1.2\\text{ eV/vacancy}$ in close-packed metals) and $k_B = 8.617 \\times 10^{-5}\\text{ eV/(atom}\\cdot\\text{K)}$. Just below the melting point, roughly $1$ in $10^4$ atomic sites is vacant—vital for self-diffusion.",
        "Other 0D point defects include **self-interstitials** (extra host atom squeezed into a small void; much higher formation energy so far rarer than vacancies), **Schottky defects** (paired cation + anion vacancy maintaining electrical neutrality in $\\text{NaCl}$-type ionic solids), and **Frenkel defects** (cation displaced from its lattice site into a nearby interstitial site, e.g., $\\text{AgCl}$).",
      ],
    },
    {
      id: "pm04-s2",
      heading: "4.2 Solid Solutions & the Hume-Rothery Rules",
      body: [
        "Adding impurity atoms deliberately creates **alloys** ($\\text{C}$ in $\\text{Fe}$, $\\text{Zn}$ in $\\text{Cu}$). Impurity atoms sit either **interstitially** (small atoms like $\\text{H}, \\text{C}, \\text{N}, \\text{B}$ occupying lattice voids) or **substitutionally** (replacing host atoms directly, like $\\text{Ni}$ in $\\text{Cu}$).",
        "**Hume-Rothery's four empirical conditions** predict extensive or complete substitutional solid solubility:",
        "1. **Atomic size factor:** Radii differ by less than $\\sim 15\\%$ ($|\\Delta R/R| \\le 0.15$).\n2. **Crystal structure:** Both metals share the same crystal structure (e.g., both FCC).\n3. **Electronegativity:** Close electronegativities; large $\\Delta\\chi$ drives formation of brittle intermetallic compounds rather than a terminal solid solution.\n4. **Valency:** All else equal, a metal dissolves a higher-valence solute more readily than a lower-valence solute (relative valency effect).",
      ],
    },
    {
      id: "pm04-s3",
      heading: "4.3 Specification of Composition: wt% vs. at%",
      body: [
        "Metallurgical blueprints routinely use **weight percent ($C_1$)** whereas phase thermodynamics requires **atom percent ($C_1'$)**. For a binary $A\\text{–}B$ alloy with molar masses $A_1, A_2$:",
        "$$C_1' = \\frac{C_1 / A_1}{C_1 / A_1 + C_2 / A_2} \\times 100\\%, \\qquad C_1 = \\frac{C_1' A_1}{C_1' A_1 + C_2' A_2} \\times 100\\%$$",
        "Note that adding a **light interstitial** ($A_{\\text{C}} = 12\\text{ g/mol}$) to iron ($A_{\\text{Fe}} = 55.85\\text{ g/mol}$) creates a dramatic difference: $0.8\\text{ wt\\% C}$ equals $3.6\\text{ at\\% C}$—roughly $1$ carbon atom per $27$ iron atoms!",
      ],
    },
    {
      id: "pm04-s4",
      heading: "4.4 Line, Interfacial & Bulk Defects and ASTM Grain Size",
      body: [
        "**Line defects (Dislocations):** Characterized by the **Burgers vector** $\\mathbf{b}$ (closure failure of a Burgers circuit around the core) and **tangent line vector** $\\mathbf{t}$. In a pure **edge dislocation**, $\\mathbf{b} \\perp \\mathbf{t}$; in a pure **screw dislocation**, $\\mathbf{b} \\parallel \\mathbf{t}$; mixed dislocations interpolate between $0^\\circ$ and $90^\\circ$.",
        "**Interfacial (2D) defects:**\n- **External surfaces:** Surface atoms have missing bonds and higher free energy $\\gamma_{sv}$.\n- **Grain boundaries:** Regions $2\\text{–}5$ atomic diameters wide separating misoriented crystals. Low-angle tilt boundaries ($\\theta < 10^\\circ\\text{–}15^\\circ$) consist of an orderly wall of edge dislocations spaced $D = b / \\theta$.\n- **Twin boundaries & Stacking faults:** Mirror symmetry across a coherent plane ($\\text{FCC } \\{111\\}$ twinning) or interruptions in $ABCABC$ plane stacking.",
        "**ASTM Grain Size Number ($G$ or $n$):** Measures grain density at $100\\times$ magnification ($N_{100}$ grains per square inch):",
        "$$N_{100} = 2^{n - 1} \\qquad \\Longrightarrow \\qquad n = 1 + \\frac{\\ln N_{100}}{\\ln 2}$$",
        "Larger ASTM number $n$ corresponds to **finer grains**, higher grain-boundary area per unit volume, and higher room-temperature yield strength.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm04-ex1",
      title: "Equilibrium Vacancy Fraction in Gold at 900 °C",
      problem:
        "Calculate the equilibrium number of vacancies per cubic meter in pure gold at $900\\,^\\circ\\text{C}$ ($1173\\text{ K}$), given $\\rho = 18.63\\text{ g/cm}^3$ at $900\\,^\\circ\\text{C}$, $A_{\\text{Au}} = 196.97\\text{ g/mol}$, and $Q_v = 0.98\\text{ eV/atom}$.",
      steps: [
        "First find total atomic sites per unit volume $N$ in $\\text{m}^{-3}$:",
        "$$N = \\frac{N_A \\rho}{A_{\\text{Au}}} = \\frac{(6.022 \\times 10^{23})(18.63 \\times 10^6\\text{ g/m}^3)}{196.97} = 5.696 \\times 10^{28}\\text{ atoms/m}^3$$",
        "Evaluate the Boltzmann exponent with $k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$:",
        "$$\\frac{Q_v}{k_B T} = \\frac{0.98}{(8.617 \\times 10^{-5})(1173)} = 9.695$$",
        "Multiply: $N_v = 5.696 \\times 10^{28} \\times \\exp(-9.695) = 5.696 \\times 10^{28} \\times 6.16 \\times 10^{-5} = 3.51 \\times 10^{24}\\text{ vacancies/m}^3$.",
      ],
      answer: "$N_v = 3.51 \\times 10^{24}\\text{ m}^{-3}$ ($N_v/N \\approx 6.16 \\times 10^{-5}$).",
    },
    {
      id: "pm04-ex2",
      title: "Determining ASTM Grain Size Number",
      problem:
        "On a micrograph recorded at $200\\times$ linear magnification, $64$ grains are counted inside a $1\\text{ in.}^2$ square grid. Determine the ASTM grain size number $n$.",
      steps: [
        "ASTM equation requires the grain count at $100\\times$ linear magnification ($N_{100}$). Since area scales with the square of linear magnification ($M^2$):",
        "$$N_{100} = N_M \\left(\\frac{M}{100}\\right)^2 = 64 \\times \\left(\\frac{200}{100}\\right)^2 = 64 \\times 4 = 256\\text{ grains/in.}^2$$",
        "Substitute into $2^{n-1} = 256 = 2^8 \\Rightarrow n - 1 = 8 \\Rightarrow n = 9$.",
      ],
      answer: "ASTM grain size number $n = 9$.",
    },
  ],
  checkpoints: [
    {
      id: "pm04-q1",
      prompt: "If pure $\\text{Cu}$ (FCC, $R=0.128\\text{ nm}$) is alloyed with $\\text{Ni}$ (FCC, $R=0.125\\text{ nm}$, same electronegativity and $+2$ valence), what phase behavior results?",
      options: [
        "A brittle line compound $\\text{Cu}_3\\text{Ni}$ only",
        "Limited interstitial solubility below $0.1\\text{ at\\%}$",
        "Complete substitutional solid solubility across $0\\text{–}100\\%$ composition",
        "Eutectic miscibility gap at all temperatures",
      ],
      correctIndex: 2,
      explanation:
        "Cu–Ni satisfies all four Hume-Rothery rules (size diff $\\approx 2.3\\% < 15\\%$, both FCC, similar electronegativity & valence), yielding a classic isomorphous phase diagram.",
    },
    {
      id: "pm04-q2",
      prompt: "For a pure screw dislocation, what is the geometric angle between Burgers vector $\\mathbf{b}$ and dislocation line tangent $\\mathbf{t}$?",
      options: ["$0^\\circ$ (parallel)", "$45^\\circ$", "$90^\\circ$ (perpendicular)", "$120^\\circ$"],
      correctIndex: 0,
      explanation:
        "In a screw dislocation, slip shear shifts planes parallel to the dislocation line ($\\mathbf{b} \\parallel \\mathbf{t}$); for an edge dislocation $\\mathbf{b} \\perp \\mathbf{t}$.",
    },
    {
      id: "pm04-q3",
      prompt: "What must always be conserved when Schottky defects form in an $\\text{MgO}$ crystal?",
      options: [
        "Total density",
        "Bulk electrical neutrality (equal numbers of $\\text{Mg}^{2+}$ and $\\text{O}^{2-}$ vacancies)",
        "Only oxygen stoichiometry",
        "Total interstitial population",
      ],
      correctIndex: 1,
      explanation:
        "Because removing a divalent $\\text{Mg}^{2+}$ cation leaves $-2$ effective charge, an $\\text{O}^{2-}$ anion must also be vacated to preserve charge balance.",
    },
  ],
};
