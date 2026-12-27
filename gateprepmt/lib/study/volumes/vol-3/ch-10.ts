import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-10",
  number: 10,
  title: "Gibbs Free Energy–Composition & Binary Phase Diagrams",
  subtitle:
    "How $G_L(X)$ and $G_S(X)$ curves generate lens/isomorphous, eutectic, peritectic, and miscibility-gap diagrams, liquid vs. solid standard states, and retrograde solubility.",
  sourceRefs: ["Gaskell Ch. 10 (§10.1–§10.8)"],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Gibbs free energy composition eutectic isomorphous standard state retrograde",
  sections: [
    {
      id: "th10-s1",
      heading: "10.1 Generating Binary Phase Diagrams Directly from G–X Curves",
      body: [
        "Every phase diagram you memorize in metallurgy—isomorphous lenses, eutectics, peritectics, intermediate compounds—is not an arbitrary artwork: it is the mechanical **shadow traced out by common tangents** to the molar Gibbs free energy curves $G^L(X)$, $G^\\alpha(X)$, $G^\\beta(X)$ as temperature $T$ steps downward!",
        "- **Why an isomorphous lens opens:** Pure $A$ and pure $B$ melt at $T_{m,A}$ and $T_{m,B}$. At intermediate temperature $T_{m,B} < T < T_{m,A}$, $G_S < G_L$ on the $A$ side while $G_L < G_S$ on the $B$ side. Crossing $G_S(X)$ and $G_L(X)$ admit a single common tangent defining the exact **solidus** and **liquidus** endpoints.\n- **Why a eutectic forms:** When solid mixing is strongly endothermic ($\\Omega_S \\gg 0$, high miscibility repulsion between mismatched atoms) while liquid mixing is nearly ideal ($\\Omega_L \\approx 0$), a single solid $G_S$ curve humps up in the middle (or splits into two steep terminal solid curves $\\alpha$ and $\\beta$). As $T$ cools, $G_L(X)$ drops slower than $G_\\alpha$ and $G_\\beta$ until all three curves touch a **single triple common tangent** at $T_E$ (**eutectic isotherm**).",
      ],
    },
    {
      id: "th10-s2",
      heading: "10.2 Liquid vs. Solid Standard State Conversion (Melting Entropy Bridge)",
      body: [
        "To place $G^L(X)$ and $G^S(X)$ on the **same vertical free-energy axis** at temperature $T$, you must convert between the pure liquid and pure solid standard states using pure melting free energy $\\Delta G_{m,i}^0(T)$:",
        "$$\\Delta G_{m,i}^0 = G_i^0(L) - G_i^0(S) \\approx \\Delta H_{m,i}\\left(1 - \\frac{T}{T_{m,i}}\\right) \\qquad (\\text{assuming } \\Delta C_p \\approx 0)$$",
        "Along any solidus/liquidus equilibrium ($\\mu_i^S = \\mu_i^L$), equating activities relative to pure liquid vs. pure solid gives the fundamental thermodynamic liquidus equation (used in **freezing-point depression / Cryoscopy**):",
        "$$RT\\ln\\left(\\frac{a_A^L}{a_A^S}\\right) = -\\Delta G_{m,A}^0 = -\\Delta H_{m,A}\\left(1 - \\frac{T}{T_{m,A}}\\right)$$",
        "For an ideal liquid and pure solid ($a_A^S = 1,\\; a_A^L = X_A^L \\approx 1 - X_B^L$), lowering freezing temperature by $X_B$ solute recovers van 't Hoff's freezing-point depression: $\\Delta T_f \\approx \\frac{R T_{m,A}^2}{\\Delta H_{m,A}} X_B^L$.",
      ],
      note: {
        title: "Minimum-Melting vs. Maximum-Melting Lenses",
        text: "When $\\Omega_S > \\Omega_L > 0$, unlike bonds strain the rigid crystal far more than the fluid liquid, creating a **minimum melting azeotrope-like congruent point** (e.g., $\\text{Au–Cu, Cu–Au}$). Conversely, strong solid compound attraction ($\\Omega_S < \\Omega_L < 0$) can raise solidus above both ends (**maximum melting lens**).",
      },
    },
    {
      id: "th10-s3",
      heading: "10.3 Phase Stability Criteria & Retrograde Solidus",
      body: [
        "At any composition $X$, a single homogeneous solution is locally stable against infinitesimal composition fluctuations only if its curvature is upward (**$\\partial^2 G/\\partial X^2 > 0$**), and globally stable only if no tangent or chord lies below $G(X)$.",
        "Occasionally (e.g., low-solubility semiconductors like $\\text{Cu}$ in $\\text{Si}$), solidus composition bends *backward* upon cooling after hitting a peak concentration just above the eutectic—termed **retrograde solubility** (driven when steep liquidus lowering by $T$ competes with high positive solid excess enthalpy $\\Delta\\bar{H}_B^S \\gg \\Delta H_{m,B}$).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th10-ex1",
      title: "Calculating Eutectic Liquidus Freezing-Point Depression",
      problem:
        "Pure metal $A$ melts at $T_{m,A} = 1000\\text{ K}$ with $\\Delta H_{m,A} = 10{,}000\\text{ J/mol}$. Assuming pure solid $A$ ($a_A^S = 1$) and an ideal liquid solution ($a_A^L = X_A^L$), compute the equilibrium liquidus temperature at $X_B^L = 0.20$ ($X_A^L = 0.80$).",
      steps: [
        "Use exact $\\Delta C_p = 0$ liquidus relation: $RT\\ln X_A^L = -\\Delta H_{m,A}\\left(1 - \\frac{T}{T_{m,A}}\\right)$.",
        "Substitute $R = 8.314$, $X_A^L = 0.80$ ($\\ln 0.80 = -0.22314$), $\\Delta H_m = 10000$, $T_{m,A} = 1000$:",
        "$$8.314\\, T (-0.22314) = -10000 + 10\\,T \\implies -1.855\\, T = -10000 + 10\\,T$$",
        "Collect $T$: $11.855\\, T = 10000 \\implies T = 843.5\\text{ K}$ ($\\Delta T_f = 156.5\\text{ K}$).",
      ],
      answer: "Liquidus temperature at $X_B = 0.20$ is $843.5\\text{ K}$.",
    },
    {
      id: "th10-ex2",
      title: "Converting Activity Between Liquid and Solid Standard States",
      problem:
        "At $1200\\text{ K}$ (below copper's melting point $T_m = 1356\\text{ K}$, $\\Delta H_m = 13{,}050\\text{ J/mol}$), solid Cu has activity $a_{\\text{Cu}}^S = 0.80$ relative to pure solid Cu standard state. Compute $a_{\\text{Cu}}^L$ relative to pure supercooled liquid Cu at $1200\\text{ K}$.",
      steps: [
        "Standard-state shift: $\\Delta G_m^0(1200) = G_L^0 - G_S^0 \\approx \\Delta H_m(1 - T/T_m) = 13050(1 - 1200/1356) = +1501.5\\text{ J/mol}$.",
        "Since $\\mu_{\\text{Cu}}$ is physically fixed regardless of reference book choice: $G_S^0 + RT\\ln a_{\\text{Cu}}^S = G_L^0 + RT\\ln a_{\\text{Cu}}^L$.",
        "Rearrange: $\\ln\\left(\\frac{a_{\\text{Cu}}^L}{a_{\\text{Cu}}^S}\\right) = -\\frac{\\Delta G_m^0}{RT} = -\\frac{1501.5}{(8.314)(1200)} = -0.1505$.",
        "$a_{\\text{Cu}}^L = 0.80 \\times e^{-0.1505} = 0.80 \\times 0.8603 = 0.688$.",
      ],
      answer: "$a_{\\text{Cu}}$ (liquid reference) $= 0.688$ (always lower than solid reference below $T_m$ because liquid standard state sits higher in energy!).",
    },
  ],
  checkpoints: [
    {
      id: "th10-q1",
      prompt: "Below pure melting temperature $T_{m,A}$, which pure standard state has the **lower** Gibbs free energy?",
      options: ["Pure supercooled liquid $G_A^0(L)$", "Pure crystalline solid $G_A^0(S)$", "Both are equal at all $T$", "Vapor phase $G_A^0(V)$"],
      correctIndex: 1,
      explanation:
        "Solid is the thermodynamically stable equilibrium phase below $T_m$, so $G^0(S) < G^0(L)$ and $\\Delta G_m^0 = G^0(L) - G^0(S) > 0$.",
    },
    {
      id: "th10-q2",
      prompt: "Adding an insoluble solute to a pure liquid lowers its freezing point ($\\Delta T_f > 0$) regardless of whether the solute is heavy or light because:",
      options: [
        "Solute atoms harden crystal planes",
        "Mixing dilutes solvent activity $a_A^L < 1$, lowering chemical potential of liquid relative to pure solid",
        "Vapor pressure increases upon adding solute",
        "Enthalpy of fusion turns negative",
      ],
      correctIndex: 1,
      explanation:
        "By $-T\\Delta S_{\\text{mix}}$, diluting solvent lowers $G^L$ so the melt stays competitive down to a lower $T$.",
    },
    {
      id: "th10-q3",
      prompt: "For a smooth continuous $G(X)$ curve at fixed $T, P$, a binary single-phase solution becomes **intrinsically unstable** to phase separation whenever:",
      options: [
        "$\\partial G/\\partial X = 0$",
        "$\\partial^2 G/\\partial X^2 < 0$",
        "$G(X) < 0$",
        "$\\Delta S_{\\text{mix}} > 0$",
      ],
      correctIndex: 1,
      explanation:
        "Concave-down curvature ($\\partial^2 G/\\partial X^2 < 0$) defines the unstable chemical spinodal.",
    },
  ],
};
