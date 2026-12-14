"""Curated textbook-verified conceptual MCQ & MSQ pool across all 7 GATE MT subjects."""

from __future__ import annotations

import random
from helpers import make_mcq, make_msq


def build_conceptual_bank(rng: random.Random) -> list[dict]:
    out: list[dict] = []

    def mcq(qid: str, marks: int, subj: str, topic: str, text: str, ans: str, dists: list[str], exp: str):
        out.append(make_mcq(qid, f"CON-{qid}", marks, subj, topic, text, ans, dists, exp, rng))

    def msq(qid: str, marks: int, subj: str, topic: str, text: str, stmts: list[tuple[str, bool]], exp: str):
        out.append(make_msq(qid, f"CON-{qid}", marks, subj, topic, text, stmts, exp, rng))

    # =========================================================================
    # GENERAL APTITUDE (Verbal + Analytical MCQ 1m & 2m)
    # =========================================================================
    GA = "General Aptitude"
    ga_mcqs = [
        ("GA-C01", 1, "Verbal Aptitude",
         "Choose the option closest in meaning to **METICULOUS**:",
         "Scrupulous and thorough", ["Careless and hasty", "Ambiguous and vague", "Indifferent and lax"],
         "Meticulous means showing great attention to detail; very careful and precise."),
        ("GA-C02", 1, "Verbal Aptitude",
         "Choose the word that is OPPOSITE in meaning to **EPHEMERAL**:",
         "Perennial", ["Transient", "Fleeting", "Momentary"],
         "Ephemeral means lasting for a very short time; perennial means enduring or lasting."),
        ("GA-C03", 1, "Verbal Aptitude",
         "Identify the grammatically CORRECT sentence:",
         "Neither the furnace operator nor the technicians were informed about the shutdown.",
         [
             "Neither the furnace operator nor the technicians was informed about the shutdown.",
             "Neither the furnace operator or the technicians were informed about the shutdown.",
             "Neither the furnace operator nor the technicians had been inform about the shutdown.",
         ],
         "With 'neither...nor', the verb agrees with the nearer plural noun ('technicians' -> 'were')."),
        ("GA-C04", 1, "Verbal Aptitude",
         "Complete the sentence: Despite strict process controls, the inclusion count remained ______ high throughout the afternoon heat.",
         "persistently", ["persisting", "persisted", "persistence"],
         "An adverb ('persistently') is required to modify the adjective 'high'."),
        ("GA-C05", 1, "Verbal Aptitude",
         "An alloy that resists corrosion even under harsh oxidizing conditions can be described as ______.",
         "impervious", ["malleable", "volatile", "brittle"],
         "Impervious means unable to be affected or penetrated by corrosive or external agents."),
        ("GA-C06", 2, "Verbal Aptitude",
         "The metallurgist warned that skipping stress-relief annealing would ______ the residual tensile stresses, ______ premature fatigue cracking.",
         "exacerbate / precipitating",
         ["alleviate / preventing", "mitigate / triggering", "eradicate / postponing"],
         "'Exacerbate' (make worse) paired with 'precipitating' (causing suddenly) matches the warning context."),
        ("GA-C07", 2, "Analytical Ability",
         "All austenitic steels are paramagnetic. Some stainless steels are austenitic. Which conclusion MUST follow?",
         "Some stainless steels are paramagnetic.",
         [
             "All stainless steels are paramagnetic.",
             "No ferritic stainless steels are magnetic.",
             "All paramagnetic alloys are austenitic steels.",
         ],
         "From 'Some S are A' and 'All A are P', it logically follows that 'Some S are P'."),
        ("GA-C08", 2, "Analytical Ability",
         "In a certain code, **STEEL** is written as **TUFFM**. How is **ALLOY** written in the same code?",
         "BMMPZ", ["BMMPX", "ZKNNX", "BNMPZ"],
         "Each letter shifts forward by +1 in the English alphabet: A->B, L->M, L->M, O->P, Y->Z."),
        ("GA-C09", 1, "Verbal Aptitude",
         "Select the pair that exhibits the SAME relationship as **ANNEALING : DUCTILITY**:",
         "Quenching : Hardness", ["Corrosion : Strength", "Overheating : Grain refinement", "Fatigue : Toughness"],
         "Annealing increases ductility; similarly, quenching increases hardness in plain/low-alloy steels."),
        ("GA-C10", 2, "Analytical Ability",
         "Six engineers P, Q, R, S, T, U sit around a circular table facing the center. P sits opposite R. Q is immediately to the right of P. S sits opposite Q. Who sits immediately to the right of R?",
         "S", ["Q", "P", "T"],
         "Since Q is 1 step counterclockwise (right) from P and R is opposite P, the person opposite Q (i.e. S) sits immediately to the right of R."),
        ("GA-C11", 1, "Verbal Aptitude",
         "The committee decided to ______ the outdated testing protocol in favor of ASTM E8.",
         "scrap", ["scrape", "scribe", "scrimp"],
         "To 'scrap' means to discard or abolish an outdated method."),
        ("GA-C12", 2, "Analytical Ability",
         "If $A$ is the brother of $B$, $B$ is the daughter of $C$, and $D$ is the father of $A$, how is $C$ related to $D$?",
         "Wife", ["Sister", "Daughter", "Mother"],
         "A and B are siblings; D is their father and C is also B's parent, so C is D's wife."),
        ("GA-C13", 1, "Quantitative Aptitude",
         "What is the units digit of $7^{2025}$?",
         "7", ["1", "3", "9"],
         "Powers of 7 repeat unit digits in cycle 4: 7, 9, 3, 1. Since $2025 \\equiv 1 \\pmod 4$, the units digit is $7^1 = 7$."),
        ("GA-C14", 2, "Quantitative Aptitude",
         "A fair six-sided die is rolled twice. What is the probability that the sum of the two outcomes is $9$?",
         "$1/9$", ["$1/6$", "$1/12$", "$5/36$"],
         "Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) — 4 out of 36 outcomes, giving $4/36 = 1/9$."),
        ("GA-C15", 1, "Verbal Aptitude",
         "Choose the correctly spelled technical term:",
         "Recrystallization", ["Recrystalization", "Recrystallisationn", "Recrystalisationn"],
         "'Recrystallization' is spelled with single 'c', double 'l', and 'z' in standard American/GATE usage."),
        ("GA-C16", 2, "Analytical Ability",
         "Find the missing number in the sequence: $2, 6, 12, 20, 30, \\text{?}, 56$.",
         "42", ["40", "44", "38"],
         "Term $n$ equals $n(n+1)$: $1\\times 2, 2\\times 3, 3\\times 4, 4\\times 5, 5\\times 6, 6\\times 7 = 42, 7\\times 8$."),
    ]
    for qid, m, top, txt, ans, dists, exp in ga_mcqs:
        mcq(qid, m, GA, top, txt, ans, dists, exp)

    # =========================================================================
    # THERMODYNAMICS & RATE PROCESSES (MCQ + MSQ)
    # =========================================================================
    TH = "Thermodynamics & Rate Processes"
    mcq("TH-C01", 1, TH, "Metallurgical Thermodynamics",
        "On an Ellingham diagram ($\\Delta G^\\circ$ vs $T$), the slope of most metal oxidation lines $2M + \\text{O}_2 \\to 2MO$ is:",
        "Positive, because gaseous oxygen is consumed and $\\Delta S^\\circ < 0$",
        [
            "Negative, because oxidation reactions are always exothermic",
            "Zero, because solids have negligible entropy",
            "Positive, because $\\Delta H^\\circ$ increases rapidly with temperature",
        ],
        "Consuming $1\\text{ mol O}_2(g)$ produces negative $\\Delta S^\\circ$, so the slope $-\\Delta S^\\circ$ is positive.")
    mcq("TH-C02", 1, TH, "Metallurgical Thermodynamics",
        "Why does the $2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$ line on the Ellingham diagram slope DOWNWARD with increasing temperature?",
        "1 mole of $\\text{O}_2$ gas generates 2 moles of CO gas, giving $\\Delta S^\\circ > 0$",
        [
            "Carbon is a liquid at elevated temperatures",
            "The reaction becomes increasingly exothermic at high temperatures",
            "Carbon monoxide dissociates spontaneously at room temperature",
        ],
        "2 mol CO(g) formed from 1 mol O2(g) gives $\\Delta n_{\\text{gas}} = +1$, so $\\Delta S^\\circ > 0$ and slope $-\\Delta S^\\circ < 0$.")
    mcq("TH-C03", 2, TH, "Metallurgical Thermodynamics",
        "In a binary solution obeying Raoult's law for the solvent as $X_1 \\to 1$, the solute ($X_2 \\to 0$) follows:",
        "Henry's law ($a_2 = \\gamma_2^\\circ X_2$)",
        [
            "Sieverts' law ($a_2 = \\sqrt{X_2}$)",
            "Gibbs–Duhem inverse law ($a_2 = 1/X_2$)",
            "Raoult's law with unit slope at all compositions",
        ],
        "By the Gibbs–Duhem relation, if the solvent obeys Raoult's law near $X_1\\to 1$, the dilute solute obeys Henry's law.")
    mcq("TH-C04", 1, TH, "Heat Transfer",
        "Which dimensionless group represents the ratio of momentum diffusivity to thermal diffusivity?",
        "Prandtl number ($\\text{Pr} = \\nu / \\alpha$)",
        ["Schmidt number ($\\text{Sc}$)", "Nusselt number ($\\text{Nu}$)", "Peclet number ($\\text{Pe}$)"],
        "$\\text{Pr} = \\mu C_p / k = \\nu / \\alpha$ compares viscous diffusion rate to thermal diffusion rate.")
    mcq("TH-C05", 1, TH, "Mass Transfer",
        "According to the Darken experiment on a welded Cu–Ni diffusion couple with inert markers, marker shift (Kirkendall effect) proves that:",
        "Vacancy diffusion operates and the two species have unequal intrinsic diffusivities",
        [
            "Interstitial diffusion dominates over substitutional diffusion in Cu–Ni",
            "Atoms diffuse only along grain boundaries",
            "Chemical potential gradient is zero across the weld interface",
        ],
        "Unequal intrinsic fluxes $J_A \\neq J_B$ compensated by vacancy flow causes lattice plane/marker drift.")
    mcq("TH-C06", 2, TH, "Fluid Flow",
        "For fully developed laminar flow of a Newtonian fluid inside a circular pipe of radius $R$, the Darcy friction factor $f$ equals:",
        "$64 / \\text{Re}$", ["$16 / \\text{Re}$", "$0.316 / \\text{Re}^{0.25}$", "$32 / \\text{Re}$"],
        "In standard Darcy–Weisbach formulation ($\\Delta p = f (L/D) \\rho v^2 / 2$), laminar flow gives $f = 64/\\text{Re}$ (whereas Fanning friction factor is $16/\\text{Re}$).")
    mcq("TH-C07", 2, TH, "Metallurgical Thermodynamics",
        "For a reversible phase transformation at constant temperature and pressure, the Clapeyron equation states that $dP/dT$ equals:",
        "$\\Delta H / (T \\Delta V)$", ["$\\Delta V / (T \\Delta H)$", "$-\\Delta S / \\Delta H$", "$R T^2 / \\Delta H$"],
        "Since $dG_\\alpha = dG_\\beta$ along the phase boundary, $dP/dT = \\Delta S / \\Delta V = \\Delta H / (T \\Delta V)$.")
    msq("TH-C08", 2, TH, "Metallurgical Thermodynamics",
        "Which of the following statements about the Ellingham diagram are CORRECT?",
        [
            ("A metal whose oxidation line lies lower can reduce the oxide of a metal whose line lies higher.", True),
            ("Boiling of a metal reactant causes its oxidation line to bend upward (more positive slope).", True),
            ("Melting of a solid oxide product causes the oxidation line slope to become slightly steeper upward.", False),
            ("At the intersection of two lines, $\\Delta G^\\circ$ for the coupled displacement reaction is zero.", True),
        ],
        "Boiling a reactant metal increases entropy of reactants so $\\Delta S^\\circ$ becomes more negative (line bends upward). Melting a product oxide increases $\\Delta S^\\circ$ so slope flattens/bends downward.")
    msq("TH-C09", 1, TH, "Heat & Mass Transfer",
        "Identify the CORRECT statement(s) regarding transport phenomena in metallurgical reactors:",
        [
            ("The Lewis number $\\text{Le} = \\alpha / D$ equals $\\text{Sc}/\\text{Pr}$.", True),
            ("For grey diffuse surfaces, Kirchhoff's law states that total hemispherical emissivity equals absorptivity in thermal equilibrium.", True),
            ("In turbulent pipe flow, heat transfer enhancement comes solely from increased molecular thermal conductivity.", False),
            ("Fick's first law applies directly to steady-state one-dimensional diffusion.", True),
        ],
        "$\\text{Le} = \\alpha/D = (\\nu/D)/(\\nu/\\alpha) = \\text{Sc}/\\text{Pr}$. Turbulent transport enhances flux via eddy diffusivity, not molecular conductivity.")

    # =========================================================================
    # PHYSICAL METALLURGY (MCQ + MSQ)
    # =========================================================================
    PH = "Physical Metallurgy"
    mcq("PH-C01", 1, PH, "Crystal Structures",
        "The Atomic Packing Factor (APF) and coordination number of an ideal HCP crystal are respectively:",
        "$0.74$ and $12$", ["$0.68$ and $8$", "$0.74$ and $8$", "$0.52$ and $6$"],
        "Both FCC and ideal HCP ($c/a = \\sqrt{8/3} \\approx 1.633$) are close-packed structures with APF $\\approx 0.74$ and CN $= 12$.")
    mcq("PH-C02", 1, PH, "Crystal Structures",
        "How many octahedral and tetrahedral interstitial sites exist per atom in an FCC unit cell?",
        "$1$ octahedral and $2$ tetrahedral sites per atom",
        [
            "$2$ octahedral and $1$ tetrahedral site per atom",
            "$3$ octahedral and $6$ tetrahedral sites per atom",
            "$1$ octahedral and $1$ tetrahedral site per atom",
        ],
        "An FCC unit cell contains 4 atoms, 4 octahedral sites, and 8 tetrahedral sites -> 1 octahedral & 2 tetrahedral per atom.")
    mcq("PH-C03", 1, PH, "Heat Treatment",
        "In plain carbon steel, the **Jominy end-quench test** primarily measures:",
        "Hardenability (depth to which martensite forms)",
        [
            "Maximum surface hardness achievable regardless of cooling rate",
            "Charpy impact transition temperature",
            "Resistance to temper embrittlement",
        ],
        "Jominy test characterizes hardenability (ease of martensite formation with distance/cooling rate), whereas maximum hardness depends mainly on carbon content.")
    mcq("PH-C04", 2, PH, "Phase Transformations",
        "Martensitic transformation in steel differs from pearlite formation because martensitic transformation is:",
        "Diffusionless, athermal, and accompanied by invariant-plane shear strain",
        [
            "Controlled by long-range carbon diffusion to cementite lamellae",
            "Favored by slower cooling rates above the nose of the TTT curve",
            "Fully reversible with zero volume change",
        ],
        "Martensite forms by cooperative shear without atomic diffusion, mostly athermally between $M_s$ and $M_f$, with ~4% volume expansion.")
    mcq("PH-C05", 2, PH, "Heat Treatment",
        "Which alloying element **shifts the pearlite/bainite noses to the right** (increasing hardenability) while lowering the eutectoid carbon content?",
        "Chromium / Molybdenum / Manganese (all substitutional hardenability enhancers except Co)",
        ["Cobalt (Co)", "Oxygen", "Hydrogen"],
        "Co is unique among common alloying elements in accelerating pearlite nucleation (decreasing hardenability); Cr, Mo, Mn delay diffusional transformations.")
    mcq("PH-C06", 1, PH, "Crystal Defects",
        "During edge dislocation climb (non-conservative motion out of its slip plane), the controlling physical mechanism is:",
        "Diffusion of vacancies or interstitials to/from the extra half-plane",
        [
            "Cross-slip onto an intersecting close-packed plane",
            "Twinning shear on $(112)$ planes",
            "Pure elastic Peierls–Nabarro glide",
        ],
        "Edge dislocations cannot cross-slip; out-of-plane motion requires climb via point-defect (vacancy) diffusion.")
    mcq("PH-C07", 2, PH, "Solidification",
        "Constitutional supercooling ahead of a planar solid–liquid interface during alloy solidification is PROMOTED by:",
        "Low thermal gradient ($G_L$), high growth velocity ($R$), and steep liquidus slope",
        [
            "High thermal gradient ($G_L$) and ultra-low solute concentration",
            "Very slow growth velocity ($R$) and high liquid diffusivity ($D_L$)",
            "Partition coefficient $k = 1$",
        ],
        "Constitutional supercooling occurs when $\\frac{G_L}{R} < \\frac{-m_L C_0 (1-k)}{k D_L}$ — favored by low $G_L$ and high $R$.")
    msq("PH-C08", 2, PH, "Heat Treatment",
        "Which of the following statements regarding **age hardening (precipitation hardening)** of Al–4 wt.% Cu alloy are CORRECT?",
        [
            ("Solutionizing heats the alloy into the single-phase $\\alpha$ field followed by rapid quenching to obtain a supersaturated solid solution.", True),
            ("Coherent GP zones form first during aging, followed by $\\theta''$ and $\\theta'$ transition precipitates before equilibrium $\\theta$ ($\\text{CuAl}_2$).", True),
            ("Peak strength generally corresponds to fine coherent/semi-coherent precipitates rather than coarse equilibrium $\\theta$.", True),
            ("Overaging increases strength monotonically beyond peak aging via particle coarsening.", False),
        ],
        "Solutionize -> quench -> age forms GP zones -> $\\theta''$ -> $\\theta'$ -> $\\theta$. Overaging causes coarsening (Ostwald ripening), reducing Orowan/cutting resistance.")
    msq("PH-C09", 1, PH, "Crystal Structures",
        "Identify the CORRECT statement(s) about **Hume-Rothery rules** for extensive substitutional solid solubility:",
        [
            ("Atomic radii difference between solute and solvent should generally be less than $\\sim 15\\%$.", True),
            ("Both elements should have the same crystal structure.", True),
            ("Large electronegativity difference promotes extended solid solution rather than intermetallic compound formation.", False),
            ("A metal of higher valency dissolves more readily in a lower-valency solvent than vice versa.", True),
        ],
        "Large electronegativity difference favors stable intermetallic compounds, limiting solid solubility; the other three rules promote extensive solubility.")

    # =========================================================================
    # MECHANICAL METALLURGY (MCQ + MSQ)
    # =========================================================================
    ME = "Mechanical Metallurgy"
    mcq("ME-C01", 1, ME, "Mechanical Testing",
        "Lowering the testing temperature or increasing the strain rate in a BCC mild steel generally causes the Ductile-to-Brittle Transition (DBTT) behavior to shift toward:",
        "Higher DBTT / more brittle cleavage fracture because yield stress rises sharply above cleavage stress",
        [
            "Lower DBTT with fully ductile microvoid coalescence",
            "Zero change in yield strength",
            "Purely superplastic necking",
        ],
        "BCC metals have high Peierls stress sensitive to $T$ and $\\dot{\\varepsilon}$, raising $\\sigma_y$ until $\\sigma_y > \\sigma_{\\text{cleavage}}$ at higher $T$.")
    mcq("ME-C02", 1, ME, "Strengthening Mechanisms",
        "Why do FCC metals generally NOT exhibit a sharp yield-point phenomenon compared to annealed low-carbon BCC iron?",
        "FCC octahedral interstitial sites are symmetric, producing weaker elastic locking with screw/edge dislocations",
        [
            "FCC metals have zero dislocations after annealing",
            "Carbon diffuses faster in FCC than BCC at room temperature",
            "FCC has fewer independent slip systems than BCC",
        ],
        "Asymmetric tetragonal distortion of interstitial C/N in BCC creates strong Cottrell atmospheres pinning dislocations.")
    mcq("ME-C03", 2, ME, "Fatigue",
        "According to the **Goodman relation** for high-cycle fatigue under nonzero mean tensile stress $\\sigma_m > 0$, the allowable alternating stress amplitude $\\sigma_a$ is:",
        "$\\sigma_e \\left(1 - \\frac{\\sigma_m}{\\sigma_{\\text{UTS}}}\\right)$",
        [
            "$\\sigma_e \\left(1 + \\frac{\\sigma_m}{\\sigma_{\\text{UTS}}}\\right)$",
            "$\\sigma_e \\left(1 - \\left(\\frac{\\sigma_m}{\\sigma_y}\\right)^2\\right)$",
            "$\\sigma_e$ independent of $\\sigma_m$",
        ],
        "Goodman linearizes using ultimate tensile strength ($\\sigma_{\\text{UTS}}$); Gerber uses a parabola with $\\sigma_{\\text{UTS}}$ and Soderberg uses yield strength $\\sigma_y$.")
    mcq("ME-C04", 2, ME, "Creep",
        "During steady-state Stage II creep of metals at elevated temperature ($T > 0.5 T_m$) under low stresses where $n \\approx 1$, the dominant mechanism is:",
        "Diffusional creep (Nabarro–Herring lattice diffusion or Coble grain-boundary diffusion)",
        [
            "Dislocation glide assisted by thermal cross-slip ($n \\approx 5$)",
            "Twinning burst across grain boundaries",
            "Dynamic strain aging",
        ],
        "Nabarro–Herring ($\\dot{\\varepsilon} \\propto \\sigma / d^2$) and Coble ($\\propto \\sigma / d^3$) give stress exponent $n = 1$ at low stress / small grain size.")
    mcq("ME-C05", 1, ME, "Fracture Mechanics",
        "What does a typical ductile **cup-and-cone** tensile fracture surface display in the central flat region under SEM?",
        "Equiaxed dimples formed by microvoid nucleation, growth, and coalescence",
        [
            "River patterns and cleavage facets",
            "Parallel fatigue striations",
            "Intergranular smooth rock-candy facets",
        ],
        "Microvoid coalescence around inclusions creates equiaxed dimples in the central triaxial-tension zone.")
    msq("ME-C06", 2, ME, "Fatigue",
        "Which of the following methods **IMPROVE** the fatigue endurance limit of a steel shaft?",
        [
            ("Shot peening the surface to introduce compressive residual stresses.", True),
            ("Carburizing or nitriding the surface layer to strengthen and induce compressive surface stress.", True),
            ("Polishing the surface to eliminate machining scratches and stress risers.", True),
            ("Machining a sharp V-notch at the shoulder fillet.", False),
        ],
        "Surface compressive residual stresses and smoother surface finish delay fatigue crack initiation; sharp notches cause stress concentration and reduce fatigue life.")
    msq("ME-C07", 1, ME, "Plastic Deformation",
        "Which of the following statements about **von Mises** and **Tresca** yield criteria are CORRECT?",
        [
            ("Von Mises predicts yielding when the distortion strain energy density reaches its critical uniaxial value.", True),
            ("In pure shear ($\\sigma_1 = -\\sigma_2 = \\tau, \\sigma_3 = 0$), von Mises predicts $\\tau_y = \\sigma_y / \\sqrt{3} \\approx 0.577\\sigma_y$.", True),
            ("Tresca criterion is always less conservative than von Mises.", False),
            ("Superimposing a hydrostatic pressure has zero effect on yielding in both criteria.", True),
        ],
        "Tresca ($\\tau_y = 0.5\\sigma_y$) is MORE conservative than von Mises ($0.577\\sigma_y$). Both are independent of hydrostatic pressure.")

    # =========================================================================
    # EXTRACTIVE METALLURGY (MCQ + MSQ)
    # =========================================================================
    EX = "Extractive Metallurgy"
    mcq("EX-C01", 1, EX, "Ironmaking",
        "In an iron blast furnace, what is the primary role of limestone ($\\text{CaCO}_3$) charged with the burden?",
        "To calcine into CaO and flux acidic gangue ($\\text{SiO}_2, \\text{Al}_2\\text{O}_3$) into a fluid basic slag that also absorbs sulfur",
        [
            "To oxidize silicon directly in the upper stack",
            "To lower the melting point of pig iron to $900^\\circ\\text{C}$",
            "To act as an auxiliary solid fuel at the tuyeres",
        ],
        "CaO lowers slag melting viscosity/temperature and promotes desulfurization $[\\text{S}] + (\\text{O}^{2-}) \\to (\\text{S}^{2-})$.")
    mcq("EX-C02", 1, EX, "Steelmaking",
        "In **LD (BOF) steelmaking**, why is phosphorus removed effectively during the early-to-mid blow rather than in a reducing slag?",
        "Dephosphorization requires oxidizing conditions (high FeO), high CaO basicity, and relatively low temperature",
        [
            "Phosphorus is volatile and evaporates at $1650^\\circ\\text{C}$",
            "Phosphorus forms a volatile hydride with blown oxygen",
            "Low slag basicity stabilizes $\\text{P}_2\\text{O}_5$ better than basic slag",
        ],
        "Oxidation $2[\\text{P}] + 5(\\text{FeO}) + 3(\\text{CaO}) \\to (3\\text{CaO}\\cdot\\text{P}_2\\text{O}_5) + 5\\text{Fe}$ is exothermic and favored by high FeO, high CaO, and low $T$.")
    mcq("EX-C03", 2, EX, "Non-Ferrous Extraction",
        "In the **Pidgeon process** for magnesium extraction, calcined dolomite ($\\text{MgO}\\cdot\\text{CaO}$) is reduced using ferrosilicon at $\\sim 1200^\\circ\\text{C}$ under vacuum primarily because:",
        "Vacuum removes $\\text{Mg}(g)$ continuously, driving an otherwise unfavorable equilibrium forward",
        [
            "Magnesium melts only below $0.01\\text{ atm}$",
            "Ferrosilicon is explosive at atmospheric pressure",
            "Carbon cannot reduce MgO above $2000^\\circ\\text{C}$",
        ],
        "Removing $\\text{Mg}$ vapor lowers $p_{\\text{Mg}}$, shifting $\\Delta G = \\Delta G^\\circ + RT\\ln p_{\\text{Mg}}^2$ negative at $1200^\\circ\\text{C}$, while CaO binds $\\text{SiO}_2$ as $\\text{Ca}_2\\text{SiO}_4$.")
    mcq("EX-C04", 2, EX, "Non-Ferrous Extraction",
        "During **copper matte converting** in a Peirce–Smith converter, why is $\\text{FeS}$ oxidized BEFORE $\\text{Cu}_2\\text{S}$?",
        "$\\text{FeS}$ has a much more negative free energy of oxidation than $\\text{Cu}_2\\text{S}$, and $\\text{Cu}_2\\text{O}$ reacts back with $\\text{FeS}$",
        [
            "$\\text{Cu}_2\\text{S}$ does not react with oxygen below $2000^\\circ\\text{C}$",
            "Silica flux selectively stabilizes copper oxide in the slag",
            "$\\text{FeS}$ floats strictly on top of the slag layer",
        ],
        "Fe has greater affinity for O than Cu; any $\\text{Cu}_2\\text{O}$ formed immediately reacts via $\\text{Cu}_2\\text{O} + \\text{FeS} \\to \\text{Cu}_2\\text{S} + \\text{FeO}$ until FeS is depleted.")
    mcq("EX-C05", 1, EX, "Mineral Processing",
        "In froth flotation of sulfide minerals using xanthates, the xanthate reagent acts primarily as a:",
        "Collector (renders mineral surfaces hydrophobic so they attach to air bubbles)",
        ["Depressant", "Frother", "Flocculant"],
        "Xanthate polar group adsorbs onto sulfide surfaces while its hydrocarbon tail creates hydrophobicity.")
    msq("EX-C06", 2, EX, "Steelmaking",
        "Which of the following practices are used in **secondary steelmaking** (ladle metallurgy)?",
        [
            ("Argon bottom purging for thermal/chemical homogenization and inclusion flotation.", True),
            ("Vacuum degassing (RH/VD) to lower dissolved hydrogen ($[\\text{H}]$) and carbon via $p_{\\text{CO}}$ reduction.", True),
            ("Calcium-silicon (CaSi) wire injection for sulfide shape control and modifying solid alumina inclusions into liquid calcium aluminates.", True),
            ("Direct blowing of high-pressure tonnage oxygen to maximize FeO content in final killed ladle slag.", False),
        ],
        "Ladle refining aims for deoxidation, low FeO slag, H/N removal, desulfurization, and Ca inclusion modification.")

    # =========================================================================
    # MANUFACTURING PROCESSES (MCQ + MSQ)
    # =========================================================================
    MF = "Manufacturing Processes"
    mcq("MF-C01", 1, MF, "Casting",
        "During sand casting, why is a **blind or open riser** designed with a higher volume-to-surface-area ratio ($V/A$) than the casting?",
        "So the riser solidifies LAST (by Chvorinov's rule) and feeds liquid metal to compensate solidification shrinkage",
        [
            "To cool the melt faster at the sprue base",
            "To increase gas aspiration into the mold cavity",
            "To maximize dendritic grain size inside the riser neck",
        ],
        "By Chvorinov's rule $t_s \\propto (V/A)^2$, higher $V/A$ ensures the riser stays molten longer than the casting.")
    mcq("MF-C02", 1, MF, "Welding",
        "In austenitic stainless steel welding (e.g. AISI 304), **weld decay** (intergranular corrosion in the HAZ) is caused by:",
        "Precipitation of chromium-rich carbides ($\\text{Cr}_{23}\\text{C}_6$) at grain boundaries around $500–850^\\circ\\text{C}$, depleting adjacent Cr below $12\\%$",
        [
            "Martensite formation at the weld centerline",
            "Carbon evaporation at the fusion boundary",
            "Formation of sigma phase during rapid water quenching",
        ],
        "Sensitization depletes Cr adjacent to grain boundaries, losing passivity; mitigated by low-C grades (304L) or Ti/Nb stabilization (321/347).")
    mcq("MF-C03", 2, MF, "Metal Forming",
        "In **orthogonal metal cutting**, increasing the tool's positive rake angle $\\alpha$ generally causes:",
        "An increase in shear plane angle $\\phi$ and a decrease in cutting force and power",
        [
            "Severe built-up edge growth and sharp rise in cutting force",
            "Decrease in shear plane angle $\\phi$ to zero",
            "Conversion from continuous chip to discontinuous shear fracture",
        ],
        "Higher rake angle $\\alpha$ increases shear angle $\\phi$ (via Merchant's relation), shortening the shear plane and reducing cutting force.")
    mcq("MF-C04", 2, MF, "Metal Forming",
        "Why is a **tapered sprue** (wider at top, narrower at bottom) used in gravity sand casting gating systems?",
        "To match the continuity equation ($A_1 v_1 = A_2 v_2$) as liquid metal accelerates downward, preventing aspiration of air",
        [
            "To double the Reynolds number at the pouring basin",
            "To freeze impurities against the sprue wall",
            "To decrease metallostatic head at the ingate",
        ],
        "A straight-walled sprue lets accelerating stream contract away from walls, creating negative pressure and aspirating mold gases.")
    mcq("MF-C05", 1, MF, "Powder Metallurgy",
        "During solid-state sintering of a metal powder compact, the primary thermodynamic driving force is:",
        "Reduction of total surface free energy as high-surface-area powder particles bond and pores shrink",
        [
            "Increase in dislocation density via cold work",
            "Melting of the entire compact above liquidus",
            "Exothermic oxidation of particle surfaces",
        ],
        "Total free energy decreases as solid–vapor surface area converts into lower-energy solid–solid grain boundaries.")
    msq("MF-C06", 2, MF, "Casting & Welding",
        "Identify the CORRECT statement(s) about **casting & welding metallurgy**:",
        [
            ("Increasing weld travel speed at fixed voltage/current decreases heat input per unit length and narrows the HAZ.", True),
            ("DCEN (Direct Current Electrode Negative) places ~2/3 of arc heat at the workpiece in GTAW/TIG, giving deeper weld penetration.", True),
            ("Cold shuts in casting occur when two molten metal streams meet after partially freezing and fail to fuse completely.", True),
            ("Hot workability of metals is always lower than cold workability due to dynamic recrystallization.", False),
        ],
        "Hot working exploits dynamic recovery/recrystallization to achieve much higher strain without strain hardening/fracture.")

    # =========================================================================
    # ENGINEERING MATHEMATICS (MCQ + MSQ)
    # =========================================================================
    MA = "Engineering Mathematics"
    mcq("MA-C01", 1, MA, "Linear Algebra",
        "If an $n \\times n$ real matrix $A$ is **symmetric** ($A^T = A$), which property is ALWAYS guaranteed?",
        "All eigenvalues of $A$ are purely real, and eigenvectors corresponding to distinct eigenvalues are orthogonal",
        [
            "All eigenvalues of $A$ are strictly positive",
            "$\\det(A)$ must be nonzero",
            "The trace of $A$ equals zero",
        ],
        "By the spectral theorem, real symmetric matrices have real eigenvalues and mutually orthogonal eigenspaces.")
    mcq("MA-C02", 1, MA, "Vector Calculus",
        "For any twice continuously differentiable scalar field $\\phi(x,y,z)$, the vector identity $\\nabla \\times (\\nabla \\phi)$ equals:",
        "$\\mathbf{0}$ (the zero vector)",
        ["$\\nabla^2 \\phi$", "$|\\nabla\\phi|^2$", "$\\nabla(\\nabla\\cdot\\phi)$"],
        "The curl of any gradient field is identically zero (conservative / irrotational field).")
    mcq("MA-C03", 2, MA, "Numerical Methods",
        "What is the order of convergence of the standard **Newton–Raphson method** for a simple root ($f'(r) \\neq 0$)?",
        "Quadratic ($2$)", ["Linear ($1$)", "Cubic ($3$)", "Sublinear ($0.5$)"],
        "For a simple root, $|e_{n+1}| \\propto |e_n|^2$ (quadratic convergence).")
    mcq("MA-C04", 2, MA, "Calculus",
        "By **Gauss's Divergence Theorem**, the closed surface flux $\\oiint_S \\mathbf{F}\\cdot \\hat{n}\\,dS$ equals:",
        "$\\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV$",
        [
            "$\\iiint_V (\\nabla \\times \\mathbf{F})\\,dV$",
            "$\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$",
            "$\\iiint_V \\nabla(\\mathbf{F})\\,dV$",
        ],
        "Divergence theorem relates outward surface flux to the volume integral of divergence $\\nabla\\cdot\\mathbf{F}$.")
    mcq("MA-C05", 1, MA, "Probability & Statistics",
        "For a Poisson random variable $X$ with mean $\\lambda$, the ratio $\\text{Variance}(X) / \\text{Mean}(X)$ equals:",
        "$1$", ["$\\lambda$", "$\\sqrt{\\lambda}$", "$0$"],
        "In a Poisson distribution, both mean and variance equal $\\lambda$, so their ratio is $1$.")
    msq("MA-C06", 2, MA, "Linear Algebra & Calculus",
        "For a square matrix $A$ of size $3 \\times 3$ with eigenvalues $\\lambda_1, \\lambda_2, \\lambda_3$, which statement(s) MUST hold?",
        [
            ("$\\text{Trace}(A) = \\lambda_1 + \\lambda_2 + \\lambda_3$.", True),
            ("$\\det(A) = \\lambda_1 \\lambda_2 \\lambda_3$.", True),
            ("If $\\det(A) = 0$, then at least one eigenvalue of $A$ is $0$.", True),
            ("Every $3 \\times 3$ real matrix has three distinct real eigenvalues.", False),
        ],
        "Trace equals sum of eigenvalues, determinant equals product of eigenvalues, and singularity implies a zero eigenvalue; complex/repeated eigenvalues can occur.")

    return out
