import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-12",
  number: 12,
  title: "Ceramics & Composites Essentials",
  subtitle:
    "Pauling cation/anion radius ratio rules, AX/AmXp ceramic crystals, silicate networks & refractories, Schottky/Frenkel defects, Weibull modulus, and rule-of-mixtures composites.",
  sourceRefs: [
    "Callister Ch. 12 & Ch. 16",
    "Askeland Essentials Ch. 15 & Ch. 17",
  ],
  estimatedMins: 22,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "ceramic radius ratio refractory composite rule of mixtures",
  sections: [
    {
      id: "pm12-s1",
      heading: "12.1 Ceramic Bonding & Pauling Radius Ratio Rules",
      body: [
        "Unlike pure metals where all atoms carry identical metallic charge, ceramic crystals contain positively charged **cations** ($r_C$, smaller) and negatively charged **anions** ($r_A$, larger). Two constraints govern stability: **(1)** bulk electrical neutrality ($\\sum q = 0$) and **(2)** touching contact between the cation and its surrounding anions without anions colliding prematurely.",
        "If $r_C/r_A$ falls below a geometric threshold, the anions touch one another and leave the cation rattling loosely inside too wide a cage—an unstable high-energy arrangement. Thus the **radius ratio $r_C/r_A$** predicts preferred coordination number (CN):",
      ],
      table: {
        caption: "Table 12.1 — Cation–Anion Radius Ratio Rules & Prototype Ceramic Structures",
        headers: ["$r_C / r_A$ Range", "CN", "Coordination Geometry", "Prototype Compound Examples"],
        rows: [
          ["$0.155\\text{–}0.225$", "3", "Triangular", "$\\text{B}_2\\text{O}_3$ planar triangles"],
          ["$0.225\\text{–}0.414$", "4", "Tetrahedral", "Zinc blende ($\\text{ZnS}$), $\\text{SiO}_4^{4-}$ tetrahedra, $\\text{SiC}$"],
          ["$0.414\\text{–}0.732$", "6", "Octahedral", "Rocksalt ($\\text{NaCl},\\; \\text{MgO},\\; \\text{FeO}$), Corundum ($\\text{Al}_2\\text{O}_3$, $2/3$ oct. sites)"],
          ["$0.732\\text{–}1.0$", "8", "Cubic", "Cesium chloride ($\\text{CsCl}$), Fluorite ($\\text{CaF}_2,\\; \\text{UO}_2,\\; \\text{ZrO}_2$)"],
        ],
      },
    },
    {
      id: "pm12-s2",
      heading: "12.2 Silicate Networks, Glass Transition & Refractories",
      body: [
        "Every silicate ceramic ($\\text{SiO}_2$, clays, furnace slags) is built from corner-sharing **$\\text{SiO}_4^{4-}$ tetrahedra**. When molten silica cools quickly, tetrahedra form a disordered continuous 3D random network (**silicate glass**); instead of a sharp freezing point $T_m$, volume falls along a smooth curve with a slope kink at the **glass transition temperature $T_g$**.",
        "Adding **basic oxide modifiers** ($\\text{Na}_2\\text{O},\\; \\text{CaO}$) injects extra $\\text{O}^{2-}$ ions that **break $\\text{Si–O–Si}$ bridges** into non-bridging oxygens, drastically dropping slag/glass viscosity. Conversely, high-melting ceramics form metallurgical **refractories** lined into blast furnaces and BOF converters: **Acidic** ($\\text{SiO}_2$, fireclay), **Basic** ($\\text{MgO}$, dolomite $\\text{CaO}\\cdot\\text{MgO}$ for basic steelmaking slags), **Neutral** ($\\text{Al}_2\\text{O}_3$, chromite $\\text{FeCr}_2\\text{O}_4$), and **Special** ($\\text{SiC}$, graphite, zirconia).",
      ],
    },
    {
      id: "pm12-s3",
      heading: "12.3 Composites & Rule-of-Mixtures Bounds",
      body: [
        "**Composites** embed a high-modulus/high-strength reinforcement phase (**fibers** or **particles**) inside a ductile/tough continuous **matrix** (e.g., $\\text{WC–Co}$ cemented carbides, carbon/epoxy, $\\text{Al–SiC}_p$ MMCs).",
        "For continuous unidirectional fibers of volume fraction $V_f$ aligned with applied load (**isostrain**, $\\varepsilon_c = \\varepsilon_f = \\varepsilon_m$), load shares proportionally to give the **longitudinal (Voigt) upper bound modulus**:",
        "$$E_{c\\,\\parallel} = V_f E_f + V_m E_m, \\qquad V_m = 1 - V_f$$",
        "For loading **transverse** to fibers (**isostress**, $\\sigma_c = \\sigma_f = \\sigma_m$), compliances add to give the **Reuss lower bound modulus**:",
        "$$\\frac{1}{E_{c\\,\\perp}} = \\frac{V_f}{E_f} + \\frac{V_m}{E_m} \\qquad \\Longrightarrow \\qquad E_{c\\,\\perp} = \\frac{E_f E_m}{V_m E_f + V_f E_m}$$",
        "Crucially, short discontinuous fibers reinforce effectively only if fiber length $l$ exceeds the **critical fiber length** $l_c = \\frac{\\sigma_f^* d}{2\\tau_c}$ (where $\\sigma_f^*$ is fiber tensile strength, $d$ is fiber diameter, and $\\tau_c$ is matrix yield/interfacial shear strength).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm12-ex1",
      title: "Predicting Crystal Coordination & Stoichiometry for Al2O3 vs. MgO",
      problem:
        "Given ionic radii $r_{\\text{Mg}^{2+}} = 0.072\\text{ nm}$ and $r_{\\text{O}^{2-}} = 0.140\\text{ nm}$, predict the coordination number of $\\text{Mg}^{2+}$ in $\\text{MgO}$ and identify its crystal structure.",
      steps: [
        "Compute cation-to-anion radius ratio: $r_C/r_A = 0.072 / 0.140 = 0.514$.",
        "Locate $0.514$ in Pauling limits: $0.414 < 0.514 < 0.732$, corresponding to **CN = 6 (octahedral)**.",
        "With equal $1:1$ charge stoichiometry ($\\text{Mg}^{2+}\\text{O}^{2-}$) and $\\text{CN}=6$, $\\text{MgO}$ adopts the **rocksalt ($\\text{NaCl}$) structure**.",
      ],
      answer: "$\\text{CN} = 6$ (octahedral), rocksalt ($\\text{NaCl}$) crystal structure.",
    },
    {
      id: "pm12-ex2",
      title: "Longitudinal vs. Transverse Modulus & Load Fraction in Al–Alumina Fiber Composite",
      problem:
        "A continuous-fiber metal-matrix composite contains $40\\text{ vol\\%}$ aligned $\\text{Al}_2\\text{O}_3$ fibers ($E_f = 380\\text{ GPa}$) in an aluminium matrix ($E_m = 70\\text{ GPa}$). Calculate: **(a)** longitudinal modulus $E_{c,\\parallel}$, **(b)** transverse modulus $E_{c,\\perp}$, and **(c)** fraction of longitudinal load carried by the fibers.",
      steps: [
        "Set $V_f = 0.40$, $V_m = 0.60$.",
        "(a) Longitudinal (isostrain): $E_{c,\\parallel} = (0.40)(380) + (0.60)(70) = 152 + 42 = 194\\text{ GPa}$.",
        "(b) Transverse (isostress): $\\frac{1}{E_{c,\\perp}} = \\frac{0.40}{380} + \\frac{0.60}{70} = 0.001053 + 0.008571 = 0.009624\\text{ GPa}^{-1} \\Rightarrow E_{c,\\perp} = 103.9\\text{ GPa}$.",
        "(c) Fraction of longitudinal load carried by fibers: $\\frac{F_f}{F_c} = \\frac{V_f E_f}{V_f E_f + V_m E_m} = \\frac{152}{194} = 0.7835 = 78.4\\%$.",
      ],
      answer: "$E_{c,\\parallel} = 194\\text{ GPa}$, $E_{c,\\perp} = 103.9\\text{ GPa}$, fibers carry $78.4\\%$ of longitudinal load.",
    },
  ],
  checkpoints: [
    {
      id: "pm12-q1",
      prompt: "Adding basic oxide $\\text{CaO}$ to molten $\\text{SiO}_2$ lowers slag viscosity primarily because:",
      options: [
        "$\\text{Ca}^{2+}$ forms covalent triple bonds with silicon",
        "Extra $\\text{O}^{2-}$ breaks $\\text{Si–O–Si}$ bridging oxygen networks into smaller depolymerized silicate chains",
        "CaO lowers temperature below $T_g$",
        "It increases cross-link density",
      ],
      correctIndex: 1,
      explanation:
        "Network modifiers donate oxygen anions that cleave $\\text{Si–O–Si}$ bridges into two non-bridging $\\text{Si–O}^-$ termini, lowering network polymerization and melt viscosity.",
    },
    {
      id: "pm12-q2",
      prompt: "Why must a basic steelmaking furnace (BOF) use a basic $\\text{MgO}$ refractory lining instead of acidic $\\text{SiO}_2$?",
      options: [
        "$\\text{MgO}$ has a higher thermal expansion than steel",
        "Acidic $\\text{SiO}_2$ reacts chemically with basic CaO-rich dephosphorizing slag and rapidly erodes",
        "Silica conducts electricity too strongly",
        "MgO prevents oxidation by turning into FeO",
      ],
      correctIndex: 1,
      explanation:
        "Refractories must match slag chemistry (acid refractory with acid slag, basic refractory with basic slag) to avoid acid-base fluxing corrosion.",
    },
    {
      id: "pm12-q3",
      prompt: "When $V_f E_f \\gg V_m E_m$ under longitudinal loading of an aligned continuous fiber composite, most of the applied force is borne by:",
      options: ["The matrix", "The stiff reinforcing fibers", "Interfacial voids", "Equal $50\\%$ split regardless of stiffness"],
      correctIndex: 1,
      explanation:
        "Under isostrain ($\\varepsilon_f = \\varepsilon_m$), $\\sigma_f / \\sigma_m = E_f / E_m$, so the stiffer phase carries disproportionately larger load.",
    },
  ],
};
