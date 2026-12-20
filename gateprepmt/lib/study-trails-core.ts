import type { SubjectTrail } from "@/lib/study-trails-types";

export const CORE_STUDY_TRAILS: SubjectTrail[] = [
  {
    slug: "physical-metallurgy",
    title: "Physical Metallurgy",
    shortTitle: "Physical Met.",
    codename: "Crystal Forge",
    subjectKey: "Physical Metallurgy",
    gateMarks: "18–22 Marks",
    summitName: "Microstructure Mastery",
    tagline:
      "Crystallography, XRD indexing, diffusion kinetics, Fe–Fe3C phase equilibria, TTT/CCT curves, and alloy heat treatment.",
    nodes: [
      {
        id: "pm-1",
        order: 1,
        tier: "Foundation",
        xp: 60,
        elevationLabel: "Base · 1,200 m",
        estimatedMins: 10,
        title: "Bravais Lattices, Voids & Miller Indices",
        subtitle: "APF, coordination numbers, interstitial void ratios, and planar packing.",
        concepts: [
          "BCC ($n_{\\text{eff}}=2$, CN=8, APF=0.68) has nearest-neighbor distance $2R = \\frac{\\sqrt{3}}{2}a$, while FCC ($n_{\\text{eff}}=4$, CN=12, APF=0.74) obeys $2R = \\frac{\\sqrt{2}}{2}a$.",
          "Octahedral voids in FCC sit at body center $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$ and edge centers ($r/R = 0.414$). In BCC, the largest interstitial sites are distorted tetrahedral $(0, \\frac{1}{2}, \\frac{1}{4})$ with $r/R = 0.291$ even though carbon sits in octahedral $(0,0,\\frac{1}{2})$.",
          "Weiss Zone Law: a direction $[uvw]$ lies in plane $(hkl)$ iff $hu + kv + lw = 0$. Two planes $(h_1k_1l_1)$ and $(h_2k_2l_2)$ intersect along $[uvw] = (h_1k_1l_1) \\times (h_2k_2l_2)$.",
        ],
        keyFormulas: [
          {
            label: "Theoretical Crystal Density",
            latex: "$$\\rho = \\frac{n_{\\text{eff}} M}{N_A a^3}$$",
            note: "With $a$ in cm and $M$ in g/mol, $\\rho$ is in $\\text{g/cm}^3$.",
          },
          {
            label: "Cubic Interplanar Spacing",
            latex: "$$d_{hkl} = \\frac{a}{\\sqrt{h^2+k^2+l^2}}$$",
            note: "Applies strictly to cubic lattices ($\\alpha=\\beta=\\gamma=90^\\circ$).",
          },
        ],
        natTrap:
          "In HCP ($c/a \\approx 1.633$), effective atoms per primitive hexagonal prism are $n_{\\text{eff}}=6$ and $V = \\frac{3\\sqrt{3}}{2}a^2 c$ (or 2 atoms in the $1/3$ rhombic cell).",
        checkpoints: [
          {
            id: "pm-1-q1",
            prompt: "Which crystallographic direction lies inside the $(1\\bar{1}1)$ plane of a cubic crystal?",
            options: ["$[110]$", "$[1\\bar{1}0]$", "$[111]$", "$[100]$"],
            correctIndex: 0,
            explanation:
              "Check Weiss Zone Law $hu+kv+lw=0$: for $(1\\bar{1}1)$ and $[110]$, $1(1) + (-1)(1) + 1(0) = 0$.",
          },
          {
            id: "pm-1-q2",
            prompt: "How many octahedral voids exist per unit cell in an FCC crystal?",
            options: ["2", "4", "6", "8"],
            correctIndex: 1,
            explanation:
              "1 at the body center + 12 on edges × (1/4) = 4 octahedral voids per FCC unit cell (matching $n_{\\text{eff}}=4$).",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-2",
        order: 2,
        tier: "Interactive Lab",
        xp: 80,
        elevationLabel: "Ridge · 1,850 m",
        estimatedMins: 12,
        title: "XRD Indexing & Extinction Rules",
        subtitle: "Bragg peaks, structure factor rules, and distinguishing BCC vs FCC.",
        concepts: [
          "Combining Bragg's Law $n\\lambda = 2d_{hkl}\\sin\\theta$ with cubic spacing gives $\\sin^2\\theta = \\frac{\\lambda^2}{4a^2}(h^2+k^2+l^2)$.",
          "Allowed reflections follow $S = h^2+k^2+l^2$: **BCC** requires $h+k+l$ even ($S = 2, 4, 6, 8, 10, 12, 14\\dots$); **FCC** requires $h,k,l$ unmixed ($S = 3, 4, 8, 11, 12, 16\\dots$).",
          "Look at the ratio of the first two $\\sin^2\\theta$ values: $1 : 2$ indicates BCC ($2:4$), whereas $3 : 4$ ($0.75$) indicates FCC ($3:4$).",
        ],
        keyFormulas: [
          {
            label: "Bragg & Sin-Squared Law",
            latex: "$$\\sin^2\\theta = \\frac{\\lambda^2}{4a^2}(h^2+k^2+l^2)$$",
            note: "First peak gives $S_{\\min}=2$ (BCC) or $S_{\\min}=3$ (FCC).",
          },
        ],
        natTrap:
          "XRD tables almost always report $2\\theta$ (diffraction angle), never $\\theta$. Always divide $2\\theta$ by $2$ before computing $\\sin\\theta$ or $\\sin^2\\theta$!",
        diagramKey: "xrd",
        diagramTitle: "Interactive XRD Peak & Lattice Explorer",
        checkpoints: [
          {
            id: "pm-2-q1",
            prompt: "The ratio $\\sin^2\\theta_2 / \\sin^2\\theta_1$ for the first two XRD peaks of an FCC metal is:",
            options: ["2.00", "1.33", "1.50", "1.73"],
            correctIndex: 1,
            explanation:
              "For FCC, the first two planes are $(111)$ ($S=3$) and $(200)$ ($S=4$), so the ratio is $4/3 \\approx 1.33$.",
          },
          {
            id: "pm-2-q2",
            prompt: "In a BCC crystal, which reflection is forbidden (zero structure factor)?",
            options: ["$(110)$", "$(200)$", "$(211)$", "$(210)$"],
            correctIndex: 3,
            explanation:
              "For $(210)$, $h+k+l = 2+1+0 = 3$ (odd), so BCC reflections cancel destructively.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-3",
        order: 3,
        tier: "Core",
        xp: 75,
        elevationLabel: "Step · 2,400 m",
        estimatedMins: 12,
        title: "Point Defects, Dislocations & Burgers Vector",
        subtitle: "Vacancies, Schottky/Frenkel pairs, Frank's rule, and stacking faults.",
        concepts: [
          "Equilibrium vacancy fraction rises exponentially with temperature: $N_v/N = \\exp(-\\Delta H_v/RT)$ (ignoring small $\\Delta S_v$ factor unless given).",
          "Dislocation line energy per unit length scales as $U \\approx \\alpha G b^2$. By **Frank's criterion**, a dislocation dissociates into Shockley partials if $b_1^2 + b_2^2 < b_{\\text{total}}^2$.",
          "In FCC metals, $\\frac{a}{2}[1\\bar{1}0] \\to \\frac{a}{6}[2\\bar{1}\\bar{1}] + \\frac{a}{6}[1\\bar{2}1]$ reduces $b^2$ from $a^2/2$ to $a^2/3$, creating a ribbon of HCP stacking fault whose width scales inversely with stacking fault energy ($w \\propto 1/\\gamma_{\\text{SFE}}$).",
        ],
        keyFormulas: [
          {
            label: "Equilibrium Vacancy Fraction",
            latex: "$$\\frac{N_v}{N} = \\exp\\!\\left(-\\frac{Q_v}{k_B T}\\right)$$",
            note: "Match $Q_v$ in eV with $k_B = 8.617\\times 10^{-5}\\text{ eV/K}$.",
          },
          {
            label: "Dislocation Self-Energy",
            latex: "$$E_{\\text{line}} \\approx \\frac{1}{2} G b^2$$",
            note: "Edge dislocation is $\\sim 1/(1-\\nu)$ higher in energy than screw.",
          },
        ],
        natTrap:
          "Do not confuse Schottky defects (cation + anion vacancy pair preserving neutrality, lowers density) with Frenkel defects (cation vacancy + interstitial, density unchanged).",
        checkpoints: [
          {
            id: "pm-3-q1",
            prompt: "Lowering the stacking fault energy (SFE) of an FCC alloy generally causes cross-slip to become:",
            options: [
              "Easier because partials stay close together",
              "More difficult because Shockley partials separate wider",
              "Independent of partial separation",
              "Replaced by climb at room temperature",
            ],
            correctIndex: 1,
            explanation:
              "Low SFE widens the stacking fault ribbon between partials; partials must constrict before a screw dislocation can cross-slip.",
          },
          {
            id: "pm-3-q2",
            prompt: "Which point defect leaves theoretical crystal density essentially unchanged?",
            options: ["Schottky defect", "Frenkel defect", "Divacancy", "Substitutional solute"],
            correctIndex: 1,
            explanation:
              "A Frenkel defect merely displaces an existing ion from its lattice site to an interstitial site; total mass and volume remain constant.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-4",
        order: 4,
        tier: "Interactive Lab",
        xp: 90,
        elevationLabel: "Camp · 3,050 m",
        estimatedMins: 15,
        title: "Gibbs Phase Rule & Fe–Fe₃C Diagram",
        subtitle: "Invariant reactions, Lever Rule, and phase vs. microconstituent fractions.",
        concepts: [
          "At fixed $1\\text{ atm}$ pressure, the condensed Gibbs Phase Rule is $P + F = C + 1$. An invariant reaction ($F=0$) in a binary system ($C=2$) involves $P=3$ phases in equilibrium.",
          "Key Fe–Fe₃C invariants: **Peritectic** ($1493^\\circ\\text{C}$: $L + \\delta \\to \\gamma$ at $0.16\\text{ wt\\% C}$), **Eutectic** ($1147^\\circ\\text{C}$: $L_{4.3} \\to \\gamma_{2.11} + \\text{Fe}_3\\text{C}$), and **Eutectoid** ($727^\\circ\\text{C}$: $\\gamma_{0.76} \\to \\alpha_{0.022} + \\text{Fe}_3\\text{C}_{6.67}$).",
          "Crucial distinction: **Total $\\alpha$-ferrite** comes from the tie-line across $0.022$ to $6.67\\text{ wt\\% C}$, whereas **proeutectoid $\\alpha$-ferrite** comes from the lever between $0.022$ and $0.76\\text{ wt\\% C}$ just above $727^\\circ\\text{C}$.",
        ],
        keyFormulas: [
          {
            label: "Lever Rule (Phase Weight Fraction)",
            latex: "$$W_{\\alpha} = \\frac{C_{\\beta} - C_0}{C_{\\beta} - C_{\\alpha}}, \\qquad W_{\\beta} = 1 - W_{\\alpha}$$",
            note: "Applies strictly to phase compositions at equilibrium tie-line endpoints.",
          },
        ],
        natTrap:
          "Read carefully whether the question asks for total Cementite ($\\text{Fe}_3\\text{C}$ mass fraction) vs. Pearlite microconstituent fraction!",
        diagramKey: "fec",
        diagramTitle: "Interactive Fe–Fe₃C Lever Rule & Microconstituent Explorer",
        checkpoints: [
          {
            id: "pm-4-q1",
            prompt: "For a 0.40 wt% C hypoeutectoid steel cooled slowly just below 727 °C, the pearlite mass fraction is closest to:",
            options: ["32%", "51%", "68%", "94%"],
            correctIndex: 1,
            explanation:
              "Pearlite forms from austenite of 0.76% C: $W_{\\text{pearlite}} = (0.40 - 0.022)/(0.76 - 0.022) \\approx 0.378/0.738 \\approx 51.2\\%$.",
          },
          {
            id: "pm-4-q2",
            prompt: "At a ternary invariant eutectic reaction at constant pressure ($C=3, P=4$), degrees of freedom $F$ equal:",
            options: ["0", "1", "2", "3"],
            correctIndex: 0,
            explanation: "Condensed phase rule: $F = C + 1 - P = 3 + 1 - 4 = 0$.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-5",
        order: 5,
        tier: "Core",
        xp: 80,
        elevationLabel: "Ridge · 3,600 m",
        estimatedMins: 12,
        title: "Fickian Diffusion & Nucleation Kinetics",
        subtitle: "Carburizing error-function profiles, Darken's equation, and r* / ΔG*.",
        concepts: [
          "Steady-state flux follows $J = -D\\frac{dC}{dx}$. Non-steady carburizing in a semi-infinite bar obeys $\\frac{C_x-C_0}{C_s-C_0} = 1 - \\operatorname{erf}\\!\\left(\\frac{x}{2\\sqrt{Dt}}\\right)$; identical concentration ratios keep $x/\\sqrt{Dt}$ constant.",
          "Homogeneous nucleation barrier balances volume driving force against surface penalty: $\\Delta G(r) = \\frac{4}{3}\\pi r^3 \\Delta G_v + 4\\pi r^2 \\gamma$, giving $r^* = -\\frac{2\\gamma}{\\Delta G_v} \\propto \\frac{1}{\\Delta T}$ and $\\Delta G^* = \\frac{16\\pi\\gamma^3}{3(\\Delta G_v)^2} \\propto \\frac{1}{(\\Delta T)^2}$.",
          "Heterogeneous nucleation on a mold wall with contact angle $\\theta$ retains the same $r^*$ but lowers the energy barrier by the shape factor $S(\\theta) = \\frac{(2+\\cos\\theta)(1-\\cos\\theta)^2}{4}$.",
        ],
        keyFormulas: [
          {
            label: "Critical Nucleus & Barrier",
            latex: "$$r^* = \\frac{2\\gamma T_m}{\\Delta H_f \\Delta T}, \\qquad \\Delta G^*_{\\text{hom}} = \\frac{16\\pi \\gamma^3 T_m^2}{3 (\\Delta H_f \\Delta T)^2}$$",
            note: "Undercooling $\\Delta T = T_m - T$ shrinks both $r^*$ and $\\Delta G^*$.",
          },
          {
            label: "JMAK (Avrami) Kinetics",
            latex: "$$X(t) = 1 - \\exp(-k t^n)$$",
            note: "Taking $\\ln\\ln\\frac{1}{1-X} = \\ln k + n\\ln t$ yields Avrami exponent $n$.",
          },
        ],
        natTrap:
          "Always convert temperature to Kelvin in $D = D_0\\exp(-Q/RT)$ and match $x$ and $D$ units ($x$ in cm with $D$ in $\\text{cm}^2/\\text{s}$, or m with $\\text{m}^2/\\text{s}$).",
        checkpoints: [
          {
            id: "pm-5-q1",
            prompt: "To double the carburizing case depth for a target carbon concentration at the same temperature, carburizing time must be:",
            options: ["Doubled", "Halved", "Quadrupled", "Increased by 8×"],
            correctIndex: 2,
            explanation:
              "At fixed temperature ($D$ constant) and target $C_x$, $x/\\sqrt{Dt} = \\text{const} \\implies t \\propto x^2$, so $2x$ requires $4t$.",
          },
          {
            id: "pm-5-q2",
            prompt: "Compared to homogeneous nucleation at the same $\\Delta T$, heterogeneous nucleation changes critical radius $r^*$ by:",
            options: [
              "Reducing it by factor $S(\\theta)$",
              "Increasing it by $1/S(\\theta)$",
              "Leaving $r^*$ unchanged",
              "Making $r^* = 0$",
            ],
            correctIndex: 2,
            explanation:
              "Wetting reduces the volume of the spherical cap and thus lowers $\\Delta G^*_{\\text{het}} = S(\\theta)\\Delta G^*_{\\text{hom}}$, while the radius of curvature $r^*$ remains $-2\\gamma/\\Delta G_v$.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-6",
        order: 6,
        tier: "Interactive Lab",
        xp: 90,
        elevationLabel: "Crag · 4,150 m",
        estimatedMins: 14,
        title: "TTT / CCT Curves & Steel Heat Treatment",
        subtitle: "Pearlite, bainite, martensite, hardenability, and tempering.",
        concepts: [
          "Isothermal Transformation (TTT) diagrams map transformation start/finish at constant subcritical holds, whereas Continuous Cooling (CCT) curves shift down and to the right—making pearlite/ferrite noses slightly harder to avoid or interpret under continuous quench.",
          "All elements except **Cobalt (Co)** shift the TTT nose to the right (longer incubation time $\\to$ higher hardenability). Dissolved carbon strongly depresses $M_s$ (Andrews formula: $M_s(^\\circ\\text{C}) \\approx 539 - 423\\text{C} - 30.4\\text{Mn} - 17.7\\text{Ni} - 12.1\\text{Cr} - 7.5\\text{Mo}$).",
          "Special heat treatments: **Martempering** holds above $M_s$ to equalize temperature before forming martensite (minimizing quench cracking); **Austempering** holds in the lower bainite bay ($250\\text{–}400^\\circ\\text{C}$) for 100% tough bainite.",
        ],
        keyFormulas: [
          {
            label: "Koistinen–Marburger Martensite Fraction",
            latex: "$$f_M = 1 - \\exp\\!\\left[-0.011\\,(M_s - T_q)\\right]$$",
            note: "Athermal shear depends only on quench temperature $T_q$ below $M_s$, not hold time.",
          },
        ],
        natTrap:
          "Increasing austenite grain size *decreases* grain boundary nucleation sites, shifting the TTT pearlite nose right and increasing hardenability—at the cost of toughness.",
        diagramKey: "ttt",
        diagramTitle: "Interactive TTT Cooling Path & Microstructure Explorer",
        checkpoints: [
          {
            id: "pm-6-q1",
            prompt: "Which alloying addition in steel accelerates pearlite nucleation and shifts the TTT nose to the LEFT (reduces hardenability)?",
            options: ["Molybdenum", "Boron", "Cobalt", "Chromium"],
            correctIndex: 2,
            explanation:
              "Cobalt increases the free-energy driving force for pearlite/ferrite nucleation and speeds carbon diffusion, shifting the TTT nose left.",
          },
          {
            id: "pm-6-q2",
            prompt: "Austempering of a eutectoid steel produces a final room-temperature microstructure of:",
            options: ["Tempered martensite", "Fine pearlite", "Bainite", "Spheroidite"],
            correctIndex: 2,
            explanation:
              "Isothermal holding just above $M_s$ until 100% transformation yields bainite without forming martensite.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-7",
        order: 7,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Col · 4,650 m",
        estimatedMins: 12,
        title: "Precipitation Hardening & Phase Characterization",
        subtitle: "Guinier-Preston zones, aging peaks, spinodal decomposition, and TEM/SEM.",
        concepts: [
          "Age hardening (e.g., Al–4wt% Cu) requires decreasing solid solubility with falling $T$: Solutionize ($\\alpha$) $\\to$ Quench (SSSS) $\\to$ Age: $\\text{SSSS} \\to \\text{GP zones} \\to \\theta'' \\to \\theta' \\to \\theta (\\text{CuAl}_2)$.",
          "Peak strength coincides with coherent/semi-coherent $\\theta''/\\theta'$ precipitates balancing dislocation shearing (coherency strain) against Orowan bowing ($\\Delta\\tau \\propto Gb/L$). Over-aging coarsens $\\theta$ (Ostwald ripening), dropping strength.",
          "Spinodal decomposition occurs spontaneously inside the chemical spinodal ($\\frac{\\partial^2 G}{\\partial X^2} < 0$) via **uphill diffusion** ($\\tilde{D} < 0$) with **zero nucleation barrier**.",
        ],
        keyFormulas: [
          {
            label: "Orowan Bypass Stress",
            latex: "$$\\Delta \\tau_{\\text{Orowan}} \\approx \\frac{G b}{\\lambda}$$",
            note: "Dominates once precipitates become non-shearable and spacing $\\lambda$ grows.",
          },
        ],
        natTrap:
          "Secondary electrons (SE) give **topographic surface contrast**, whereas Backscattered electrons (BSE) give **atomic-number ($Z$) compositional contrast** in SEM.",
        checkpoints: [
          {
            id: "pm-7-q1",
            prompt: "The thermodynamic condition for spontaneous spinodal decomposition in a binary alloy is:",
            options: [
              "$\\partial^2 G / \\partial X^2 > 0$",
              "$\\partial^2 G / \\partial X^2 < 0$",
              "$\\Delta H_{\\text{mix}} < 0$",
              "$\\Delta G^* > 16\\pi\\gamma^3/3\\Delta G_v^2$",
            ],
            correctIndex: 1,
            explanation:
              "Negative curvature of $G(X)$ makes small compositional fluctuations lower free energy, causing uphill diffusion with no nucleation barrier.",
          },
          {
            id: "pm-7-q2",
            prompt: "In an SEM, which signal is primarily used to map differences in average atomic number ($Z$) across phases?",
            options: ["Secondary electrons", "Backscattered electrons", "Cathodoluminescence", "Auger electrons"],
            correctIndex: 1,
            explanation: "Backscattered electron yield increases monotonically with atomic number $Z$.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
      {
        id: "pm-8",
        order: 8,
        tier: "Summit Boss",
        xp: 120,
        elevationLabel: "Summit · 5,140 m",
        estimatedMins: 15,
        title: "Physical Metallurgy Summit Synthesis",
        subtitle: "Cross-topic mastery: Hume-Rothery, Scheil segregation, and alloy design.",
        concepts: [
          "**Hume-Rothery rules** for extensive substitutional solubility: atomic radius mismatch $< 15\\%$, same crystal structure, similar electronegativity, and valency (higher-valency solvent dissolves lower-valency solute less readily).",
          "**Scheil non-equilibrium solidification** (no solid diffusion, complete liquid mixing) predicts solute enrichment in last liquid: $C_S^* = k C_0 (1 - f_S)^{k-1}$, producing coring and non-equilibrium eutectic even below maximum equilibrium solubility.",
          "Stainless steel design: Ferritic/Martensitic vs Austenitic stabilized by Ni-equivalent ($\\text{Ni} + 30\\text{C} + 0.5\\text{Mn}$) vs Cr-equivalent ($\\text{Cr} + \\text{Mo} + 1.5\\text{Si} + 0.5\\text{Nb}$) on the Schaeffler diagram.",
        ],
        keyFormulas: [
          {
            label: "Scheil–Gulliver Equation",
            latex: "$$C_S^* = k\\, C_0\\, (1 - f_S)^{k-1}$$",
            note: "Here $k = C_S/C_L$ is the equilibrium partition coefficient.",
          },
        ],
        natTrap:
          "In Scheil problems, $f_S$ is the **solid** fraction solidified so far ($1-f_S = f_L$ is remaining liquid fraction)—never swap $f_S$ and $f_L$!",
        checkpoints: [
          {
            id: "pm-8-q1",
            prompt: "An alloy of nominal composition $C_0 = 2\\text{ wt\\%}$ solidifies under Scheil conditions with $k = 0.4$. What is the solid composition at $f_S = 0.5$?",
            options: ["$0.80\\text{ wt\\%}$", "$1.21\\text{ wt\\%}$", "$2.00\\text{ wt\\%}$", "$0.53\\text{ wt\\%}$"],
            correctIndex: 1,
            explanation:
              "$C_S^* = 0.4 \\times 2 \\times (1 - 0.5)^{0.4 - 1} = 0.8 \\times (0.5)^{-0.6} \\approx 0.8 \\times 1.516 \\approx 1.21\\text{ wt\\%}$.",
          },
          {
            id: "pm-8-q2",
            prompt: "According to Hume-Rothery rules, complete solid solubility between two metals requires atomic radius difference less than:",
            options: ["5%", "15%", "25%", "35%"],
            correctIndex: 1,
            explanation: "Substitutional solid solution size-factor limit is $\\Delta r / r_1 < 15\\%$.",
          },
        ],
        practiceSubject: "Physical Metallurgy",
      },
    ],
  },
  {
    slug: "thermodynamics",
    title: "Thermodynamics & Rate Processes",
    shortTitle: "Thermo & Rates",
    codename: "Thermo Reactor",
    subjectKey: "Thermodynamics & Rate Processes",
    gateMarks: "16–20 Marks",
    summitName: "Free Energy & Transport",
    tagline:
      "Laws, Maxwell relations, regular solutions, Ellingham diagrams, electrochemistry, and heat/mass transfer.",
    nodes: [
      {
        id: "th-1",
        order: 1,
        tier: "Foundation",
        xp: 60,
        elevationLabel: "Base · 1,100 m",
        estimatedMins: 10,
        title: "First & Second Laws, Entropy & Carnot Limits",
        subtitle: "Reversible vs irreversible entropy generation and Kirchhoff's C_p integration.",
        concepts: [
          "First Law: $dU = \\delta q - \\delta w$ (for $P\\text{-}V$ work, $\\delta w = P_{\\text{ext}} dV$). At constant pressure, $q_P = \\Delta H$; at constant volume, $q_V = \\Delta U$.",
          "Clausius inequality: $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$. For an ideal gas changing $(P_1,T_1) \\to (P_2,T_2)$: $\\Delta S = nC_p \\ln(T_2/T_1) - nR\\ln(P_2/P_1)$.",
          "Temperature dependence of reaction enthalpy follows Kirchhoff's law: $\\Delta H^\\circ(T_2) = \\Delta H^\\circ(T_1) + \\int_{T_1}^{T_2} \\Delta C_p\\, dT$.",
        ],
        keyFormulas: [
          {
            label: "Carnot Efficiency & COP",
            latex: "$$\\eta_{\\max} = 1 - \\frac{T_C}{T_H}$$",
            note: "Temperatures $T_C, T_H$ MUST be in Kelvin!",
          },
          {
            label: "Ideal Gas Entropy Change",
            latex: "$$\\Delta S = nC_v \\ln\\frac{T_2}{T_1} + nR \\ln\\frac{V_2}{V_1}$$",
            note: "Valid for reversible and irreversible paths between same states.",
          },
        ],
        natTrap:
          "When mixing two liquids at different temperatures, check $\\Delta S_{\\text{surr}} = 0$ if adiabatic, so $\\Delta S_{\\text{gen}} = m_1 c_1 \\ln(T_f/T_1) + m_2 c_2 \\ln(T_f/T_2)$.",
        checkpoints: [
          {
            id: "th-1-q1",
            prompt: "1 mol of monatomic ideal gas expands isothermally and reversibly at $300\\text{ K}$ from $V_1$ to $2V_1$. Its entropy change $\\Delta S$ is:",
            options: ["$R \\ln 2$", "$-R \\ln 2$", "$0$", "$\\frac{3}{2} R \\ln 2$"],
            correctIndex: 0,
            explanation: "For isothermal ideal gas expansion, $\\Delta T = 0$, so $\\Delta S = nR\\ln(V_2/V_1) = R\\ln 2$.",
          },
          {
            id: "th-1-q2",
            prompt: "A reversible heat engine operates between $927^\\circ\\text{C}$ and $27^\\circ\\text{C}$. Its maximum efficiency is:",
            options: ["97%", "75%", "60%", "25%"],
            correctIndex: 1,
            explanation: "$T_H = 1200\\text{ K}$, $T_C = 300\\text{ K}$, so $\\eta = 1 - 300/1200 = 0.75 = 75\\%$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-2",
        order: 2,
        tier: "Core",
        xp: 75,
        elevationLabel: "Ridge · 1,750 m",
        estimatedMins: 12,
        title: "Auxiliary Functions, Maxwell & Clausius–Clapeyron",
        subtitle: "Gibbs-Helmholtz equation, fugacity, and pressure-melting shifts.",
        concepts: [
          "The four fundamental differential relations: $dU = TdS - PdV$, $dH = TdS + VdP$, $dA = -SdT - PdV$, $dG = -SdT + VdP$.",
          "Gibbs–Helmholtz links $\\Delta G$ and $\\Delta H$: $\\left[\\frac{\\partial(\\Delta G/T)}{\\partial T}\\right]_P = -\\frac{\\Delta H}{T^2}$, enabling equilibrium constant extrapolation via van't Hoff: $\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)$.",
          "Along a phase boundary ($dG_\\alpha = dG_\\beta$): Clausius–Clapeyron gives $\\frac{dP}{dT} = \\frac{\\Delta H}{T\\Delta V}$ (solid–liquid) or $\\ln(P_2/P_1) = -\\frac{\\Delta H_{\\text{vap}}}{R}(1/T_2 - 1/T_1)$ (vapor pressure).",
        ],
        keyFormulas: [
          {
            label: "Gibbs–Helmholtz & Van't Hoff",
            latex: "$$\\frac{d(\\ln K)}{d(1/T)} = -\\frac{\\Delta H^\\circ}{R}$$",
            note: "Endothermic reactions ($\\Delta H^\\circ > 0$) increase $K$ as $T$ rises.",
          },
        ],
        natTrap:
          "In $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$, $\\Delta H^\\circ$ is often quoted in **kJ/mol** while $\\Delta S^\\circ$ is in **J/(mol·K)**—divide $\\Delta S^\\circ$ by $1000$ before subtracting!",
        checkpoints: [
          {
            id: "th-2-q1",
            prompt: "Which partial derivative equals $-S$ at constant pressure?",
            options: [
              "$(\\partial G/\\partial T)_P$",
              "$(\\partial H/\\partial T)_P$",
              "$(\\partial G/\\partial P)_T$",
              "$(\\partial A/\\partial V)_T$",
            ],
            correctIndex: 0,
            explanation: "From $dG = -SdT + VdP$, holding $P$ constant gives $(\\partial G/\\partial T)_P = -S$.",
          },
          {
            id: "th-2-q2",
            prompt: "For a metal that expands on melting ($\\Delta V_m > 0, \\Delta H_m > 0$), increasing pressure causes its melting point to:",
            options: ["Decrease", "Increase", "Stay constant", "Become zero"],
            correctIndex: 1,
            explanation: "Clausius–Clapeyron $dT/dP = T\\Delta V_m / \\Delta H_m > 0$, so higher $P$ raises $T_m$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-3",
        order: 3,
        tier: "Core",
        xp: 80,
        elevationLabel: "Step · 2,350 m",
        estimatedMins: 14,
        title: "Solutions, Activity, Raoult/Henry & Gibbs–Duhem",
        subtitle: "Regular solutions, excess properties, interaction parameters, and Sieverts' law.",
        concepts: [
          "Chemical potential $\\mu_i = \\mu_i^\\circ + RT\\ln a_i$ where $a_i = \\gamma_i X_i$. Ideal mixing has $\\Delta H_{\\text{mix}} = 0$ and $\\Delta S_{\\text{mix}} = -R\\sum X_i\\ln X_i$.",
          "**Regular solution** retains ideal entropy of mixing but $\\Delta H_{\\text{mix}} = \\Omega X_1 X_2$, leading to $RT\\ln\\gamma_1 = \\Omega (1-X_1)^2$ and critical miscibility temperature $T_c = \\Omega / (2R)$ when $\\Omega > 0$.",
          "**Gibbs–Duhem** constraint: $\\sum X_i\\, d\\ln\\gamma_i = 0$ at constant $T, P$. If $\\ln\\gamma_1 = \\alpha X_2^2$, then automatically $\\ln\\gamma_2 = \\alpha X_1^2$.",
        ],
        keyFormulas: [
          {
            label: "Regular Solution Activity",
            latex: "$$\\ln\\gamma_1 = \\frac{\\Omega}{RT}(1 - X_1)^2 = \\alpha X_2^2$$",
            note: "Positive $\\Omega$ ($\\gamma > 1$) favors clustering/miscibility gap.",
          },
          {
            label: "1 wt% Henrian Standard State",
            latex: "$$\\log_{10} f_i = \\sum_j e_i^j [\\text{wt\\% } j]$$",
            note: "Wagner interaction parameters convert dilute solute wt% to activity $h_i = f_i [\\text{wt\\% } i]$.",
          },
        ],
        natTrap:
          "Watch standard-state conversions! $a_i$ (Raoultian, pure component) vs $h_i$ (1 wt% Henrian) differ by $\\Delta G^\\circ_{X \\to 1\\text{wt\\%}} = RT\\ln\\!\\left(\\frac{\\gamma_i^\\circ M_{\\text{solv}}}{100 M_i}\\right)$.",
        checkpoints: [
          {
            id: "th-3-q1",
            prompt: "In a binary A–B regular solution with $\\Omega = 16,628\\text{ J/mol}$, above what temperature is complete liquid miscibility guaranteed?",
            options: ["$500\\text{ K}$", "$1000\\text{ K}$", "$2000\\text{ K}$", "$1500\\text{ K}$"],
            correctIndex: 1,
            explanation: "Critical temperature $T_c = \\Omega / (2R) = 16628 / (2 \\times 8.314) = 1000\\text{ K}$.",
          },
          {
            id: "th-3-q2",
            prompt: "For a dilute solution where solute B obeys Henry's law ($a_B = \\gamma_B^\\circ X_B$), solvent A must obey:",
            options: ["Sieverts' law", "Raoult's law ($a_A = X_A$)", "Fick's second law", "Nernst law"],
            correctIndex: 1,
            explanation: "Integrating Gibbs–Duhem when $\\ln\\gamma_B = \\text{const}$ yields $d\\ln\\gamma_A = 0 \\implies \\gamma_A = 1$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-4",
        order: 4,
        tier: "Interactive Lab",
        xp: 90,
        elevationLabel: "Camp · 2,950 m",
        estimatedMins: 14,
        title: "Ellingham Diagrams & Oxide Reduction",
        subtitle: "Slopes, intersections, C/CO vs CO/CO2 lines, and oxygen potential.",
        concepts: [
          "Ellingham plots $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ per **1 mole of $\\text{O}_2$ consumed** so metals can be compared directly on a common chemical-potential scale.",
          "Most metal oxidation lines slope **upward** ($\\Delta n_{\\text{gas}} = -1 \\implies \\Delta S^\\circ < 0 \\implies \\text{slope} = -\\Delta S^\\circ > 0$), with abrupt upward slope kinks at $T_m$ and especially $T_b$ of the metal.",
          "Exceptions: $\\text{C} + \\text{O}_2 \\to \\text{CO}_2$ is nearly **horizontal** ($\\Delta n_{\\text{gas}}=0$), while $2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$ slopes sharply **downward** ($\\Delta n_{\\text{gas}}=+1$), enabling carbon to reduce almost any metal oxide above their intersection temperature!",
        ],
        keyFormulas: [
          {
            label: "Equilibrium Oxygen Partial Pressure",
            latex: "$$\\Delta G^\\circ = RT \\ln\\!\\left(p_{\\text{O}_2}\\right)$$",
            note: "Assuming pure metal and pure oxide ($a_M = a_{MO} = 1$).",
          },
        ],
        natTrap:
          "Always normalize reaction stoichiometry to **per mole of $\\text{O}_2$** before comparing or subtracting two Ellingham lines!",
        diagramKey: "ellingham",
        diagramTitle: "Interactive Ellingham ΔG°–T & Carbothermic Reduction Explorer",
        checkpoints: [
          {
            id: "th-4-q1",
            prompt: "At a temperature where a metal oxide line passes ABOVE the $2\\text{C}+\\text{O}_2\\to 2\\text{CO}$ line on an Ellingham diagram:",
            options: [
              "The metal can reduce CO to C",
              "Carbon can reduce the metal oxide to metal + CO",
              "Neither reaction is feasible",
              "The metal oxide becomes more stable than CO",
            ],
            correctIndex: 1,
            explanation: "Lower $\\Delta G^\\circ$ means greater stability; C forms CO more favorably than M forms MO.",
          },
          {
            id: "th-4-q2",
            prompt: "Which slope change occurs on the $\\text{Mg}/\\text{MgO}$ Ellingham line at the boiling point of Mg ($1090^\\circ\\text{C}$)?",
            options: [
              "Slope becomes flatter",
              "Slope jumps sharply upward",
              "Line drops vertically",
              "Slope reverses negative",
            ],
            correctIndex: 1,
            explanation: "Vaporization makes $\\text{Mg}(g)$ much higher entropy than $\\text{Mg}(l)$, making $\\Delta S^\\circ_{\\text{ox}}$ much more negative and slope $(-\\Delta S^\\circ)$ much steeper upward.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-5",
        order: 5,
        tier: "Core",
        xp: 80,
        elevationLabel: "Ridge · 3,450 m",
        estimatedMins: 12,
        title: "Electrochemistry, Nernst & Pourbaix Diagrams",
        subtitle: "Galvanic cells, solid-electrolyte oxygen probes, and corrosion thermodynamics.",
        concepts: [
          "Cell reaction free energy links directly to reversible EMF: $\\Delta G = -nFE$ and $\\Delta G^\\circ = -nFE^\\circ$, giving the Nernst equation $E = E^\\circ - \\frac{RT}{nF}\\ln Q$.",
          "In **solid-oxide oxygen sensors** (YSZ, $\\text{ZrO}_2\\text{-CaO}$ conducting $\\text{O}^{2-}$ with $n=4$ per $\\text{O}_2$): $E = \\frac{RT}{4F}\\ln\\!\\left(\\frac{p_{\\text{O}_2,\\text{ref}}}{p_{\\text{O}_2,\\text{melt}}}\\right)$.",
          "**Pourbaix ($E\\text{–pH}$)** lines: **Vertical** = pure acid/base chemical equilibria (no $e^-$); **Horizontal** = pure redox (no $\\text{H}^+/\\text{OH}^-$); **Sloped** ($-0.059\\frac{m}{n}\\text{ V/pH}$) = both $e^-$ and $\\text{H}^+$ involved.",
        ],
        keyFormulas: [
          {
            label: "Nernst Equation at 298 K",
            latex: "$$E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q$$",
            note: "Here $n$ is moles of electrons transferred per reaction extent.",
          },
        ],
        natTrap:
          "For an oxygen concentration cell using $\\text{O}_2$, $n=4$ (not 2!) because $\\text{O}_2 + 4e^- \\rightleftharpoons 2\\text{O}^{2-}$.",
        checkpoints: [
          {
            id: "th-5-q1",
            prompt: "A vertical boundary line on an $E\\text{–pH}$ Pourbaix diagram represents an equilibrium involving:",
            options: [
              "Electrons only",
              "Protons/hydroxide ions only (no electron transfer)",
              "Both protons and electrons",
              "Solid-state diffusion only",
            ],
            correctIndex: 1,
            explanation: "Vertical lines are independent of potential $E$, meaning $n_e = 0$ (acid-base precipitation/dissolution).",
          },
          {
            id: "th-5-q2",
            prompt: "If a galvanic reaction has $E^\\circ_{\\text{cell}} = +0.50\\text{ V}$ with $n=2$, then $\\Delta G^\\circ$ is:",
            options: ["$-96.5\\text{ kJ}$", "$+96.5\\text{ kJ}$", "$-48.25\\text{ kJ}$", "$-193\\text{ kJ}$"],
            correctIndex: 0,
            explanation: "$\\Delta G^\\circ = -nFE^\\circ = -2 \\times 96500 \\times 0.50 = -96,500\\text{ J} = -96.5\\text{ kJ}$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-6",
        order: 6,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Crag · 3,950 m",
        estimatedMins: 13,
        title: "Corrosion Kinetics, Evans & Passivation",
        subtitle: "Mixed potential theory, Tafel slopes, pitting, and cathodic protection.",
        concepts: [
          "At open-circuit corrosion potential $E_{\\text{corr}}$, total anodic oxidation current equals total cathodic reduction current: $I_a = |I_c| = I_{\\text{corr}}$ (Evans diagram intersection).",
          "**Tafel equation** for activation polarization: $\\eta = \\pm \\beta \\log_{10}(i/i_0)$. Concentration polarization hits a limiting current density $i_L = \\frac{nFD C_b}{\\delta}$ when mass transport of $\\text{O}_2$ or $\\text{H}^+$ controls.",
          "Anodic passivation lowers corrosion rate by orders of magnitude above $E_{pp}$ unless aggressive $\\text{Cl}^-$ triggers localized **pitting** or sensitization (Cr-carbide precipitation in 304 SS) causes **intergranular corrosion**.",
        ],
        keyFormulas: [
          {
            label: "Faraday Corrosion Mass Loss Rate",
            latex: "$$\\dot{m} = \\frac{I_{\\text{corr}} M}{n F}$$",
            note: "Dividing $\\dot{m}$ by $\\rho A$ yields penetration rate (e.g. mm/yr).",
          },
        ],
        natTrap:
          "Sacrificial anodes (Zn/Mg protecting Fe) work by **lowering** the steel potential into its immune zone, whereas anodic protection **raises** potential into the passive zone (works only on active–passive metals!).",
        checkpoints: [
          {
            id: "th-6-q1",
            prompt: "When cathodic reaction is limited by dissolved oxygen diffusion to a steel surface, stirring the solution will:",
            options: [
              "Decrease $i_L$ and slow corrosion",
              "Shrink boundary layer $\\delta$, raising $i_L$ and corrosion rate",
              "Leave $i_{\\text{corr}}$ unchanged",
              "Passivate the steel immediately",
            ],
            correctIndex: 1,
            explanation: "Stirring shrinks diffusion boundary layer thickness $\\delta$, increasing $i_L = nFDC_b/\\delta$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-7",
        order: 7,
        tier: "Core",
        xp: 85,
        elevationLabel: "Col · 4,400 m",
        estimatedMins: 14,
        title: "Heat Transfer & Fluid Flow in Metallurgy",
        subtitle: "Conduction/convection resistance, radiation, Biot number, and Bernoullis/Re.",
        concepts: [
          "1D steady-state thermal resistance network: $q = \\frac{\\Delta T}{\\sum R_{\\text{th}}}$, where $R_{\\text{slab}} = L/(kA)$ and $R_{\\text{conv}} = 1/(hA)$. In **radial cylinders**, $R_{\\text{cyl}} = \\frac{\\ln(r_2/r_1)}{2\\pi k L}$.",
          "**Lumped capacitance** ($T$ uniform inside solid) holds when Biot number $\\text{Bi} = \\frac{h L_c}{k_s} < 0.1$, where $L_c = V/A$.",
          "Radiative furnace exchange: $q = \\varepsilon \\sigma A (T_1^4 - T_2^4)$ ($\\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$). In fluid sprue/ladle flow, Reynolds number $\\text{Re} = \\rho v D / \\mu$ governs laminar ($<2100$) vs turbulent ($>4000$) regimes.",
        ],
        keyFormulas: [
          {
            label: "Biot & Fourier Numbers",
            latex: "$$\\text{Bi} = \\frac{h L_c}{k_s}, \\qquad \\text{Fo} = \\frac{\\alpha t}{L_c^2}$$",
            note: "Temperature decays exponentially as $\\theta/\\theta_i = \\exp(-\\text{Bi}\\cdot\\text{Fo})$ when $\\text{Bi}<0.1$.",
          },
        ],
        natTrap:
          "Notice $k$ in Biot number is the **solid's** thermal conductivity $k_s$ (whereas Nusselt number $\\text{Nu} = hL/k_f$ uses the **fluid's** conductivity $k_f$)!",
        checkpoints: [
          {
            id: "th-7-q1",
            prompt: "For a sphere of radius $R$ cooled convectively, what is the characteristic length $L_c = V/A$ used in Biot number?",
            options: ["$R$", "$R/2$", "$R/3$", "$2R$"],
            correctIndex: 2,
            explanation: "$V/A = (\\frac{4}{3}\\pi R^3) / (4\\pi R^2) = R/3$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
      {
        id: "th-8",
        order: 8,
        tier: "Summit Boss",
        xp: 120,
        elevationLabel: "Summit · 4,820 m",
        estimatedMins: 14,
        title: "Heterogeneous Kinetics & Shrinking-Core Boss",
        subtitle: "Gas-solid reduction rate-controlling regimes and Arrhenius activation barriers.",
        concepts: [
          "In the **Shrinking-Core Model (SCM)** for spherical particles of initial radius $R$: **Gas-film diffusion** control gives $t/\\tau = X$ ($\\tau \\propto R$ or $R^{1.5}$); **Ash/product layer diffusion** gives $t/\\tau = 1 - 3(1-X)^{2/3} + 2(1-X)$ with $\\tau \\propto R^2$; **Chemical reaction** control gives $t/\\tau = 1 - (1-X)^{1/3}$ with $\\tau \\propto R$.",
          "Distinguishing control steps experimentally: Chemical control has high apparent activation energy ($E_a > 40\\text{ kJ/mol}$) and $\\tau \\propto R$; ash diffusion has moderate $E_a$ ($10\\text{–}25\\text{ kJ/mol}$) and $\\tau \\propto R^2$; gas-film diffusion depends strongly on gas velocity.",
        ],
        keyFormulas: [
          {
            label: "Shrinking-Core Time-Conversion Laws",
            latex: "$$\\text{Reaction: } \\frac{t}{\\tau} = 1-(1-X)^{1/3}, \\qquad \\text{Ash Diff.: } \\frac{t}{\\tau} = 1-3(1-X)^{2/3}+2(1-X)$$",
            note: "Complete conversion time $\\tau \\propto R$ (reaction) vs $\\tau \\propto R^2$ (ash diffusion).",
          },
        ],
        natTrap:
          "At $X = 0.875$ ($87.5\\%$ reacted), $1 - (1-0.875)^{1/3} = 1 - 0.5 = 0.5$, meaning half the total reaction-control time achieves $87.5\\%$ conversion!",
        checkpoints: [
          {
            id: "th-8-q1",
            prompt: "Doubling ore pellet diameter under ash-layer diffusion control increases the time for complete reduction by:",
            options: ["2×", "4×", "8×", "1.414×"],
            correctIndex: 1,
            explanation: "Under product-layer diffusion control, $\\tau \\propto R^2$, so doubling $R$ quadruples $\\tau$.",
          },
        ],
        practiceSubject: "Thermodynamics & Rate Processes",
      },
    ],
  },
  {
    slug: "extractive-metallurgy",
    title: "Extractive Metallurgy",
    shortTitle: "Extractive Met.",
    codename: "Smelter & Blast",
    subjectKey: "Extractive Metallurgy",
    gateMarks: "12–15 Marks",
    summitName: "Primary & Secondary Refining",
    tagline:
      "Mineral processing, roasting/calcination, blast furnace ironmaking, BOF/AOD steelmaking, non-ferrous & hydro.",
    nodes: [
      {
        id: "ex-1",
        order: 1,
        tier: "Foundation",
        xp: 60,
        elevationLabel: "Base · 1,050 m",
        estimatedMins: 10,
        title: "Comminution, Size Laws & Settling",
        subtitle: "Rittinger, Kick, Bond energy laws and Stokes/Newton terminal velocity.",
        concepts: [
          "Energy-size laws: **Rittinger** ($E \\propto 1/P - 1/F$, fine grinding), **Kick** ($E \\propto \\ln(F/P)$, coarse crushing), and **Bond** ($W = 10W_i(1/\\sqrt{P_{80}} - 1/\\sqrt{F_{80}})$ in $\\text{kWh/ton}$, intermediate).",
          "Gravity separation relies on terminal velocity $v_t$ and **equal-settling ratio** $d_1/d_2 = \\left(\\frac{\\rho_2 - \\rho_f}{\\rho_1 - \\rho_f}\\right)^m$, where $m = 0.5$ in Stokes laminar flow ($\\text{Re}<0.1$) and $m = 1$ in Newton turbulent flow.",
        ],
        keyFormulas: [
          {
            label: "Bond's Comminution Law",
            latex: "$$W = 10 W_i \\left(\\frac{1}{\\sqrt{P_{80}}} - \\frac{1}{\\sqrt{F_{80}}}\\right)$$",
            note: "Both $F_{80}$ and $P_{80}$ must be in **microns ($\\mu\\text{m}$)**!",
          },
        ],
        natTrap:
          "Bond's $10 W_i$ constant strictly requires $F_{80}$ and $P_{80}$ in micrometers ($\\mu\\text{m}$), NOT millimeters!",
        checkpoints: [
          {
            id: "ex-1-q1",
            prompt: "Which comminution law relates specific energy directly to new surface area created?",
            options: ["Kick's law", "Bond's law", "Rittinger's law", "Griffith's law"],
            correctIndex: 2,
            explanation: "Rittinger's law states $E = K_R (1/D_p - 1/D_f)$, proportional to new surface area per unit mass.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-2",
        order: 2,
        tier: "Core",
        xp: 75,
        elevationLabel: "Ridge · 1,600 m",
        estimatedMins: 12,
        title: "Froth Flotation & Roasting Predominance",
        subtitle: "Collectors, frothers, depressants, and Kellogg (p_SO2 vs p_O2) diagrams.",
        concepts: [
          "Flotation reagents: **Collectors** (xanthates for sulfides) make target minerals hydrophobic; **Frothers** (pine oil, MIBC) stabilize bubbles; **Depressants** (NaCN for sphalerite/pyrite) block collector adsorption; **Activators** ($\\text{CuSO}_4$ for ZnS) enable it.",
          "Contact angle Young equation: $\\gamma_{SG} = \\gamma_{SL} + \\gamma_{LG}\\cos\\theta$; hydrophobic attachment requires $\\theta > 0$ (larger $\\theta$ gives higher floatability).",
          "**Kellogg diagrams** plot $\\log p_{\\text{SO}_2}$ vs $\\log p_{\\text{O}_2}$ at fixed $T$ to choose dead-roasting (to MO), sulfating roast ($\\text{MSO}_4$), or matte-converting regions.",
        ],
        keyFormulas: [
          {
            label: "Young Contact Angle Balance",
            latex: "$$\\cos\\theta = \\frac{\\gamma_{SG} - \\gamma_{SL}}{\\gamma_{LG}}$$",
            note: "Higher $\\theta$ decreases $\\cos\\theta$ and boosts bubble attachment work $W_a = \\gamma_{LG}(1-\\cos\\theta)$.",
          },
        ],
        natTrap:
          "Do not mix up **Frothers** (lower liquid–gas surface tension for stable froth) with **Collectors** (chemically adsorb on mineral to create hydrophobicity).",
        checkpoints: [
          {
            id: "ex-2-q1",
            prompt: "During PbS–ZnS differential flotation, $\\text{CuSO}_4$ is added later to activate ZnS by:",
            options: [
              "Dissolving ZnS completely",
              "Forming a CuS-like surface film that adsorbs xanthate",
              "Increasing pulp pH above 12",
              "Acting as a frother",
            ],
            correctIndex: 1,
            explanation: "$\\text{Cu}^{2+}$ exchanges with $\\text{Zn}^{2+}$ on sphalerite surfaces so xanthate collectors attach readily.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-3",
        order: 3,
        tier: "Core",
        xp: 80,
        elevationLabel: "Step · 2,150 m",
        estimatedMins: 14,
        title: "Blast Furnace Zones, Boudouard & Burden Balance",
        subtitle: "Shaft indirect reduction, thermal reserve zone, slag basicity, and coke rate.",
        concepts: [
          "Upper shaft ($< 900^\\circ\\text{C}$): **Indirect reduction** by CO ($3\\text{Fe}_2\\text{O}_3 \\to 2\\text{Fe}_3\\text{O}_4 \\to 6\\text{FeO} \\to 6\\text{Fe}$). Below $950^\\circ\\text{C}$ **Boudouard** ($\\text{C} + \\text{CO}_2 \\rightleftharpoons 2\\text{CO}$) becomes rapid, regenerating CO (endothermic solution loss).",
          "In the **Rist diagram**, operating line slope equals $\\text{O/C}$ molar ratio (coke carbon demand); tuyere oxygen enrichment, natural gas injection, and higher hot-blast temperature reduce coke rate.",
          "Slag basicity $B = \\frac{\\%\\text{CaO}}{\\%\\text{SiO}_2}$ (or $(\\text{CaO}+\\text{MgO})/(\\text{SiO}_2+\\text{Al}_2\\text{O}_3)$) controls desulfurization: $[\\text{S}] + (\\text{O}^{2-}) + \\text{C} \\to (\\text{S}^{2-}) + \\text{CO}$, favored by **high basicity, high T, low $p_{\\text{O}_2}$**.",
        ],
        keyFormulas: [
          {
            label: "Sulfide Capacity & Partition",
            latex: "$$L_S = \\frac{(\\%\\text{S})_{\\text{slag}}}{[\\%\\text{S}]_{\\text{metal}}} \\propto \\frac{a_{\\text{O}^{2-}}}{p_{\\text{O}_2}^{1/2}}$$",
            note: "Blast furnace hearth achieves $L_S \\sim 30\\text{–}60$ thanks to strongly reducing conditions.",
          },
        ],
        natTrap:
          "In burden mass-balance problems, account for carbon consumed by hot metal carburization ($\\sim 4\\text{–}4.5\\text{ wt\\% C}$ in pig iron!) before allocating remaining coke carbon to CO/CO₂ generation.",
        checkpoints: [
          {
            id: "ex-3-q1",
            prompt: "In a blast furnace, which condition favors maximum transfer of sulfur from hot metal into slag?",
            options: [
              "High FeO in slag and low basicity",
              "High slag basicity, high temperature, and reducing hearth ($\\text{low }p_{\\text{O}_2}$)",
              "Low temperature and high silica slag",
              "Injecting pure oxygen directly into the slag",
            ],
            correctIndex: 1,
            explanation: "Basic CaO donates $\\text{O}^{2-}$, low $p_{\\text{O}_2}$ prevents reverse reaction, and high T increases reaction kinetics and slag fluidity.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-4",
        order: 4,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Camp · 2,750 m",
        estimatedMins: 13,
        title: "BOF Steelmaking, Dephosphorization & Secondary Refining",
        subtitle: "Oxidation sequence (Si, Mn, C, P), AOD stainless steel, and RH degassing.",
        concepts: [
          "Basic Oxygen Furnace (BOF) oxidizes impurities via oxygen lance: Si & Mn oxidize first (exothermic, raising bath T), then C ($\\text{CO}$ boil), and P.",
          "**Dephosphorization** ($2[\\text{P}] + 5(\\text{FeO}) + 3(\\text{CaO}) \\to (3\\text{CaO}\\cdot\\text{P}_2\\text{O}_5) + 5\\text{Fe}$) is strongly exothermic and requires **high basicity, high $\\text{FeO}$ (oxidizing), and relatively LOW temperature**—exact opposite of desulfurization!",
          "**AOD (Argon-Oxygen Decarburization)** injects $\\text{Ar}+\\text{O}_2$ to lower $p_{\\text{CO}}$ so $\\text{C}+\\text{O}\\to\\text{CO}$ proceeds without oxidizing valuable Chromium ($\\text{Cr}_2\\text{O}_3$).",
        ],
        keyFormulas: [
          {
            label: "C–O Equilibrium & Sieverts' Law",
            latex: "$$[\\%\\text{C}][\\text{\\%O}] \\approx 0.002\\, p_{\\text{CO}}, \\qquad [\\%\\text{H}] = K_H \\sqrt{p_{\\text{H}_2}}$$",
            note: "Lowering $p_{\\text{CO}}$ or $p_{\\text{H}_2}$ under vacuum drives decarburization and hydrogen removal.",
          },
        ],
        natTrap:
          "Deoxidation with Al ($2\\text{Al}+3\\text{O}\\to\\text{Al}_2\\text{O}_3$) produces killed steel (no CO blowholes, deep shrinkage pipe), whereas rimming steel allows controlled CO evolution.",
        checkpoints: [
          {
            id: "ex-4-q1",
            prompt: "Why does phosphorus removal in BOF require low temperature and high slag FeO?",
            options: [
              "Dephosphorization is endothermic",
              "Dephosphorization is exothermic and needs oxidizing slag to form stable $\\text{PO}_4^{3-}$",
              "FeO lowers slag basicity",
              "Phosphorus evaporates as $\\text{P}_2$ gas",
            ],
            correctIndex: 1,
            explanation: "Exothermic $K_{\\text{eq}}$ increases at lower T, while FeO provides oxygen potential to oxidize P to $\\text{P}_2\\text{O}_5$ stabilized by CaO.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-5",
        order: 5,
        tier: "Core",
        xp: 80,
        elevationLabel: "Ridge · 3,250 m",
        estimatedMins: 12,
        title: "Copper & Nickel Pyrometallurgy",
        subtitle: "Matte smelting, Peirce-Smith converting (FeS then Cu2S), and flash smelting.",
        concepts: [
          "Chalcopyrite ($\\text{CuFeS}_2$) concentrates are smelted to form **matte** ($\\text{Cu}_2\\text{S} + \\text{FeS}$ liquid) and silica-fayalite slag ($2\\text{FeO}\\cdot\\text{SiO}_2$).",
          "Peirce–Smith Converting Stage 1 (Slag blow): $\\text{FeS}$ oxidizes preferentially to $\\text{FeO}$ and is fluxed with $\\text{SiO}_2$, leaving **white metal** ($\\text{Cu}_2\\text{S}$). Stage 2 (Copper blow): $\\text{Cu}_2\\text{S} + \\text{O}_2 \\to 2\\text{Cu} + \\text{SO}_2$ yields **blister copper** ($\\sim 98.5\\text{–}99\\%\\text{ Cu}$).",
          "Fire refining removes S and O (poling) prior to **electrorefining** where noble metals (Au, Ag, Pt) drop into anode slime.",
        ],
        keyFormulas: [
          {
            label: "Matte Grade Definition",
            latex: "$$\\text{Matte Grade} = \\frac{m_{\\text{Cu}}}{m_{\\text{matte}}} \\times 100\\%$$",
            note: "Pure $\\text{Cu}_2\\text{S}$ corresponds to $79.8\\%\\text{ Cu}$ matte grade.",
          },
        ],
        natTrap:
          "During Copper electrorefining, impurities **more noble** than Cu (Ag, Au) stay un-dissolved in anode slime; impurities **less noble** (Fe, Ni, Zn) dissolve into electrolyte and stay in solution.",
        checkpoints: [
          {
            id: "ex-5-q1",
            prompt: "In copper converting, what is the purpose of adding silica ($\\text{SiO}_2$) flux during the first blow?",
            options: [
              "Reduce $\\text{Cu}_2\\text{S}$ directly to Cu",
              "Combine with FeO to form liquid fayalite slag ($2\\text{FeO}\\cdot\\text{SiO}_2$)",
              "Lower matte electrical conductivity",
              "Precipitate gold into slag",
            ],
            correctIndex: 1,
            explanation: "FeO has a high melting point (~1377 °C); fluxing with $\\text{SiO}_2$ creates low-melting fayalite slag (~1200 °C) for skimming.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-6",
        order: 6,
        tier: "Core",
        xp: 85,
        elevationLabel: "Crag · 3,700 m",
        estimatedMins: 13,
        title: "Aluminium Extraction (Bayer + Hall–Héroult)",
        subtitle: "Digestion, cryolite bath chemistry, anode effect, and Faraday cell yield.",
        concepts: [
          "**Bayer process**: Bauxite ($\\text{Al}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$) dissolves in hot concentrated $\\text{NaOH}$ ($150\\text{–}250^\\circ\\text{C}$) as $\\text{NaAlO}_2$; insoluble $\\text{Fe}_2\\text{O}_3/\\text{TiO}_2$ separate as **red mud**. Cooling + seeding precipitates $\\text{Al(OH)}_3$, calcined to $\\alpha\\text{-Al}_2\\text{O}_3$.",
          "**Hall–Héroult cell** (~$960^\\circ\\text{C}$): $\\text{Al}_2\\text{O}_3$ ($2\\text{–}5\\%$) dissolved in molten **cryolite** ($\\text{Na}_3\\text{AlF}_6 + \\text{AlF}_3 + \\text{CaF}_2$) is electrolyzed using consumable carbon anodes: $2\\text{Al}_2\\text{O}_3 + 3\\text{C} \\to 4\\text{Al} + 3\\text{CO}_2$.",
          "When alumina drops below $\\sim 1.5\\%$, fluorocarbon film forms on the anode causing a voltage spike (**anode effect**, $\\text{CF}_4/\\text{C}_2\\text{F}_6$ emission).",
        ],
        keyFormulas: [
          {
            label: "Faraday Electrometallurgical Yield",
            latex: "$$m_{\\text{Al}} = \\frac{I \\cdot t \\cdot M_{\\text{Al}}}{3 F} \\cdot \\eta_{\\text{current}}$$",
            note: "Here $n=3$ for $\\text{Al}^{3+}$; theoretical Al is $0.335\\text{ g/(A·h)}$.",
          },
        ],
        natTrap:
          "Energy efficiency $\\eta_E = \\eta_I \\cdot (E_{\\text{decomp}} / V_{\\text{cell}})$ is much lower (~45–50%) than current efficiency $\\eta_I$ (~92–95%) because $V_{\\text{cell}} \\approx 4.2\\text{ V} \\gg E_{\\text{rev}} \\approx 1.2\\text{ V}$.",
        checkpoints: [
          {
            id: "ex-6-q1",
            prompt: "In the Hall–Héroult process, cryolite ($\\text{Na}_3\\text{AlF}_6$) is used primarily because it:",
            options: [
              "Replaces carbon anodes",
              "Dissolves $\\text{Al}_2\\text{O}_3$ and lowers operating temperature from ~2050 °C to ~960 °C",
              "Prevents red mud formation in Bayer tanks",
              "Makes liquid aluminium float above the bath",
            ],
            correctIndex: 1,
            explanation: "Pure alumina melts at ~2050 °C; molten cryolite acts as a conductive solvent around 960 °C while staying less dense than liquid Al.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-7",
        order: 7,
        tier: "Core",
        xp: 80,
        elevationLabel: "Col · 4,100 m",
        estimatedMins: 12,
        title: "Hydrometallurgy, Solvent Extraction & Titanium/Zinc",
        subtitle: "Leaching, cementation, distribution coefficient, and Kroll process.",
        concepts: [
          "Hydrometallurgical steps: **Leaching** (acidic, basic, cyanidation $4\\text{Au}+8\\text{CN}^-+\\text{O}_2+2\\text{H}_2\\text{O} \\to 4\\text{Au(CN)}_2^- + 4\\text{OH}^-$) $\\to$ **Purification/SX** ($D = [M]_{\\text{org}}/[M]_{\\text{aq}}$) $\\to$ **Precipitation/Electrowinning**.",
          "Zinc roast–leach–electrowin relies on high hydrogen overpotential on pure Zn cathodes to prevent $\\text{H}_2$ evolution from overtaking Zn deposition.",
          "**Kroll process** for Ti/Zr: Carbochlorination converts rutile ($\\text{TiO}_2 + 2\\text{Cl}_2 + 2\\text{C} \\to \\text{TiCl}_4 + 2\\text{CO}$), followed by liquid Mg reduction under argon ($\\text{TiCl}_4 + 2\\text{Mg} \\to \\text{Ti sponge} + 2\\text{MgCl}_2$).",
        ],
        keyFormulas: [
          {
            label: "Single-Stage Solvent Extraction Recovery",
            latex: "$$E = \\frac{D (V_{\\text{org}}/V_{\\text{aq}})}{1 + D (V_{\\text{org}}/V_{\\text{aq}})}$$",
            note: "Multi-stage counter-current extraction raises recovery exponentially.",
          },
        ],
        natTrap:
          "Cyanidation of gold/silver requires BOTH $\\text{CN}^-$ ligand AND dissolved $\\text{O}_2$ oxidant!",
        checkpoints: [
          {
            id: "ex-7-q1",
            prompt: "In the Kroll process for titanium sponge, $\\text{TiCl}_4$ is reduced using:",
            options: ["Carbon coke", "Hydrogen gas", "Molten Magnesium under Ar", "Aqueous $\\text{NaOH}$"],
            correctIndex: 2,
            explanation: "Carbon forms TiC and oxygen embrittles Ti, so purified $\\text{TiCl}_4$ is reduced by Mg (or Na in Hunter process) in inert Ar.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
      {
        id: "ex-8",
        order: 8,
        tier: "Summit Boss",
        xp: 115,
        elevationLabel: "Summit · 4,490 m",
        estimatedMins: 14,
        title: "Extractive Process Integration Boss",
        subtitle: "Stoichiometric balances, DRI/EAF routes, and electrochemical energy.",
        concepts: [
          "Direct Reduced Iron (**DRI** / sponge iron) uses natural gas reformed $\\text{CO}+\\text{H}_2$ (MIDREX) or coal in rotary kilns below melting temperature, then feeds **Electric Arc Furnaces (EAF)** for low-residual steelmaking.",
          "Combining thermodynamics + mass balance in GATE: track molar conservation of C, O, Fe, and S across multi-unit reactors, and check whether slag weight or metal purity dictates recovery.",
        ],
        keyFormulas: [
          {
            label: "Iron Ore Theoretical Reductant Check",
            latex: "$$\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\to 2\\text{Fe} + 3\\text{CO}_2$$",
            note: "1 mol $\\text{Fe}_2\\text{O}_3$ (159.7 g) yields 2 mol Fe (111.7 g) — $69.94\\%$ Fe max.",
          },
        ],
        natTrap:
          "Always check basis! GATE questions alternate between \"per tonne of **hot metal** (94% Fe, 4.5% C, 1% Si)\" and \"per tonne of **iron ore** (85% $\\text{Fe}_2\\text{O}_3$)\".",
        checkpoints: [
          {
            id: "ex-8-q1",
            prompt: "Pure hematite ($\\text{Fe}_2\\text{O}_3$, $M=160$, $\\text{Fe}=56$) contains what maximum weight percent of metallic iron?",
            options: ["56%", "70%", "72.4%", "77.8%"],
            correctIndex: 1,
            explanation: "$(2 \\times 56) / 160 = 112 / 160 = 0.70 = 70\\%$.",
          },
        ],
        practiceSubject: "Extractive Metallurgy",
      },
    ],
  },
];
