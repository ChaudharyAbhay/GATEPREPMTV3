import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-05",
  number: 5,
  title: "Fundamental Equations, Potentials & Maxwell Relations",
  subtitle:
    "Four thermodynamic potentials (U, H, A, G) via Legendre transforms, natural variables, chemical potential μ, all four Maxwell relations, and the Gibbs–Helmholtz equation.",
  sourceRefs: [
    "Gaskell Ch. 5 (§5.1–§5.12)",
    "Blundell & Blundell Ch. 16",
  ],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Helmholtz Gibbs Maxwell relations Gibbs-Helmholtz fundamental equations",
  sections: [
    {
      id: "th05-s1",
      heading: "5.1 The Four Thermodynamic Potentials (Legendre Transformations)",
      body: [
        "Fundamental equation $dU = T\\,dS - P\\,dV$ uses natural independent variables $(S, V)$—awkward to control in a metallurgy laboratory where we actually dial temperature $T$ and pressure $P$! Performing **Legendre transformations** (subtracting conjugate pairs $TS$ or adding $PV$) generates four potentials tailored to exact laboratory constraints:",
      ],
      table: {
        caption: "Table 5.1 — The Four Classical Thermodynamic Potentials & Equilibrium Criteria",
        headers: ["Potential", "Definition", "Differential ($dZ$)", "Natural Variables & Equilibrium Criterion"],
        rows: [
          ["**Internal Energy $U$**", "$U$", "$dU = T\\,dS - P\\,dV$", "$(S, V)$: $dU \\le 0$ at fixed $S, V$"],
          ["**Enthalpy $H$**", "$H = U + PV$", "$dH = T\\,dS + V\\,dP$", "$(S, P)$: $dH \\le 0$ at fixed $S, P$"],
          ["**Helmholtz Free Energy $A$ ($F$)**", "$A = U - TS$", "$dA = -S\\,dT - P\\,dV$", "$(T, V)$: $dA \\le 0$ at fixed $T, V$"],
          ["**Gibbs Free Energy $G$**", "$G = H - TS = U + PV - TS$", "$dG = -S\\,dT + V\\,dP$", "$(T, P)$: **$dG \\le 0$ at fixed $T, P$** (primary metallurgical criterion!)"],
        ],
      },
      note: {
        title: "Maximum Work Interpretation of $\\Delta A$ vs. $\\Delta G$",
        text: "At constant $T$, $-\\Delta A$ equals **maximum total work** (including $P\\,dV$ expansion), whereas at constant $T, P$, $-\\Delta G$ equals **maximum useful non-$P\\,dV$ work** (such as electrical battery work $nFE$!).",
      },
    },
    {
      id: "th05-s2",
      heading: "5.2 Chemical Potential μi & the Four Maxwell Relations",
      body: [
        "When composition varies by $dn_i$ moles in an open or reactive phase, we append $\\sum \\mu_i\\,dn_i$ to every fundamental differential, where **chemical potential** is defined consistently as:",
        "$$\\mu_i = \\left(\\frac{\\partial G}{\\partial n_i}\\right)_{T,P,n_{j\\neq i}} = \\left(\\frac{\\partial U}{\\partial n_i}\\right)_{S,V,n_{j\\neq i}} = \\left(\\frac{\\partial H}{\\partial n_i}\\right)_{S,P,n_{j\\neq i}} = \\left(\\frac{\\partial A}{\\partial n_i}\\right)_{T,V,n_{j\\neq i}}$$",
        "Because $dU, dH, dA, dG$ are exact differentials, cross-differentiating mixed second partial derivatives ($\\partial^2 Z / \\partial x \\partial y = \\partial^2 Z / \\partial y \\partial x$) immediately produces the four **Maxwell Relations**, converting hard-to-measure entropy derivatives into measurable $P, V, T$ data:",
        "1. From $dU = TdS - PdV$: $\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$\n2. From $dH = TdS + VdP$: $\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$\n3. From $dA = -SdT - PdV$: $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$\n4. From $dG = -SdT + VdP$: **$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -\\alpha V$**",
      ],
    },
    {
      id: "th05-s3",
      heading: "5.3 The Gibbs–Helmholtz Equation",
      body: [
        "Suppose we know $\\Delta G^0(T)$ (or $\\ln K$) and want reaction enthalpy $\\Delta H^0$, or vice versa. Differentiating $G/T$ with respect to $T$ at constant $P$ (using $(\\partial G/\\partial T)_P = -S$ and $G - TS$? Care: $G = H - TS \\implies G + TS = H$!) gives the **Gibbs–Helmholtz Equation**:",
        "$$\\left[\\frac{\\partial (G/T)}{\\partial T}\\right]_P = -\\frac{H}{T^2} \\qquad \\text{or} \\qquad \\left[\\frac{\\partial (\\Delta G/T)}{\\partial (1/T)}\\right]_P = \\Delta H$$",
        "In **Ellingham diagrams** ($\\Delta G^0 = \\Delta H^0 - T\\Delta S^0$), plotting $\\Delta G^0/T$ vs $1/T$ has local slope $\\Delta H^0$, whereas direct $\\Delta G^0$ vs $T$ has slope $-\\Delta S^0$ and $0\\text{ K}$ intercept $\\Delta H^0$!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th05-ex1",
      title: "Computing Pressure Change in Entropy of Solid Iron via Maxwell Relation",
      problem:
        "Calculate the molar entropy change $\\Delta\\bar{S}$ of BCC $\\alpha$-Fe ($\\bar{V} = 7.09 \\times 10^{-6}\\text{ m}^3/\\text{mol}$, volumetric expansion coefficient $\\beta = 3\\alpha = 3.54 \\times 10^{-5}\\text{ K}^{-1}$) when compressed isothermally from $1\\text{ bar}$ to $10{,}000\\text{ bar}$ ($1\\text{ GPa}$).",
      steps: [
        "From Maxwell Relation #4: $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -\\beta V$.",
        "Over $1\\text{ GPa}$ compression on stiff Fe, $\\beta \\bar{V}$ changes negligibly, so integrate directly:",
        "$$\\Delta\\bar{S} \\approx -\\beta\\bar{V}\\Delta P = -(3.54\\times 10^{-5})(7.09\\times 10^{-6})(10^9 - 10^5) = -0.251\\text{ J/(mol}\\cdot\\text{K)}$$",
      ],
      answer: "$\\Delta\\bar{S} = -0.251\\text{ J/(mol}\\cdot\\text{K)}$ (tiny pressure effect on condensed solids compared to gases!).",
    },
    {
      id: "th05-ex2",
      title: "Using Gibbs–Helmholtz to Extract Reaction Enthalpy",
      problem:
        "For the reaction $2\\text{Co}(s) + \\text{O}_2(g) \\to 2\\text{CoO}(s)$, standard Gibbs free energy over $1000\\text{–}1400\\text{ K}$ follows $\\Delta G^0 = -471{,}200 + 144.2\\,T\\;(\\text{J})$. Verify $\\Delta H^0$ and $\\Delta S^0$ using the Gibbs–Helmholtz and $G(T)$ slope derivatives.",
      steps: [
        "Use $(\\partial \\Delta G^0/\\partial T)_P = -\\Delta S^0 \\implies -\\Delta S^0 = +144.2 \\implies \\Delta S^0 = -144.2\\text{ J/K}$.",
        "Divide by $T$: $\\frac{\\Delta G^0}{T} = -\\frac{471200}{T} + 144.2$.",
        "Apply Gibbs–Helmholtz: $\\Delta H^0 = \\left[\\frac{\\partial(\\Delta G^0/T)}{\\partial(1/T)}\\right]_P = -471{,}200\\text{ J} = -471.2\\text{ kJ}$.",
      ],
      answer: "$\\Delta H^0 = -471.2\\text{ kJ}$, $\\Delta S^0 = -144.2\\text{ J/K}$.",
    },
  ],
  checkpoints: [
    {
      id: "th05-q1",
      prompt: "At constant temperature $T$ and volume $V$, which potential must strictly decrease or stay zero during any spontaneous process?",
      options: ["Enthalpy $H$", "Gibbs free energy $G$", "Helmholtz free energy $A = U - TS$", "Internal energy $U$"],
      correctIndex: 2,
      explanation:
        "At constant $T$ and $V$ ($dT = 0, dV = 0$), natural variable inequality yields $dA \\le 0$ (whereas $dG \\le 0$ governs constant $T, P$).",
    },
    {
      id: "th05-q2",
      prompt: "Which partial derivative equals $-S$?",
      options: [
        "$(\\partial G/\\partial P)_T$",
        "$(\\partial G/\\partial T)_P$",
        "$(\\partial H/\\partial P)_S$",
        "$(\\partial U/\\partial S)_V$",
      ],
      correctIndex: 1,
      explanation:
        "From $dG = -S\\,dT + V\\,dP$, $(\\partial G/\\partial T)_P = -S$ and $(\\partial G/\\partial P)_T = +V$.",
    },
    {
      id: "th05-q3",
      prompt: "Which Maxwell relation follows directly from the exact differential $dH = T\\,dS + V\\,dP$?",
      options: [
        "$(\\partial T/\\partial P)_S = (\\partial V/\\partial S)_P$",
        "$(\\partial S/\\partial P)_T = -(\\partial V/\\partial T)_P$",
        "$(\\partial S/\\partial V)_T = (\\partial P/\\partial T)_V$",
        "$(\\partial T/\\partial V)_S = -(\\partial P/\\partial S)_V$",
      ],
      correctIndex: 0,
      explanation:
        "Equating mixed partials $\\partial^2 H/(\\partial P\\partial S) = \\partial^2 H/(\\partial S\\partial P)$ gives $(\\partial T/\\partial P)_S = (\\partial V/\\partial S)_P$.",
    },
  ],
};
