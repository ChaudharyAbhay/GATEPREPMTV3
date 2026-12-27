import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-15",
  number: 15,
  title: "Thermodynamics of Interfaces & Phase Transformations",
  subtitle:
    "Partitionless T0 curves & massive transformations, surface free energy & Wulff/Young wetting, nucleation ΔG* thermodynamics, capillarity (Gibbs–Thomson), and second-order Landau theory.",
  sourceRefs: ["Gaskell Ch. 15 (§15.1–§15.6)"],
  estimatedMins: 22,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Young equation wetting capillarity T0 curve Ehrenfest second-order Landau",
  sections: [
    {
      id: "th15-s1",
      heading: "15.1 Interface Free Energy, Wetting (Young's Equation) & Capillarity",
      body: [
        "Bulk thermodynamics neglects boundaries by letting sample volume approach infinity. At real microstructural dimensions ($1\\text{ nm–}10\\,\\mu\\text{m}$), adding interface area $dA$ adds surface work $\\gamma\\, dA$ directly into fundamental energy relations:",
        "$$dG = -S\\,dT + V\\,dP + \\sum \\mu_i\\,dn_i + \\gamma\\,dA$$",
        "When a liquid slag or braze droplet rests on a solid substrate in gas, equilibrium of horizontal surface-tension forces gives **Young's Wetting Equation**:",
        "$$\\gamma_{SV} = \\gamma_{SL} + \\gamma_{LV}\\cos\\theta$$",
        "Good wetting ($\\theta < 90^\\circ$, e.g., fluxed brazing) occurs when $\\gamma_{SV} > \\gamma_{SL}$; non-wetting ($\\theta > 90^\\circ$, e.g., mercury on glass or molten steel on alumina refractory) resists penetration into pores! Meanwhile, **Kelvin / Gibbs–Thomson** shows how curvature raises internal chemical potential of small droplets/precipitates by $\\frac{2\\gamma V_m}{r}$.",
      ],
    },
    {
      id: "th15-s2",
      heading: "15.2 T0 Curves & Partitionless Transformations",
      body: [
        "For two competing solution phases $\\alpha$ and $\\gamma$ at composition $X$, equilibrium requires common tangents ($T_\\alpha$ and $T_\\gamma$ on the phase diagram). The composition where $G^\\alpha(X, T) = G^\\gamma(X, T)$ directly defines the **$T_0(X)$ locus**, sitting strictly *inside* the two-phase $(\\alpha + \\gamma)$ field. Rapid cooling below $T_0$ allows composition-invariant (**massive** or **martensitic**) transformation without long-range solute partitioning.",
      ],
    },
    {
      id: "th15-s3",
      heading: "15.3 Ehrenfest Classification & Landau Second-Order Transitions",
      body: [
        "Phase transitions classify by which derivative of Gibbs free energy $G(T, P)$ jumps discontinuously:",
        "- **First-order transitions** (melting, freezing, vaporization, $\\alpha \\to \\gamma$ allotropy): $G$ is continuous, while **first derivatives jump** ($\\Delta S = -\\Delta(\\partial G/\\partial T)_P \\neq 0$ giving latent heat $L = T\\Delta S$, and $\\Delta V = \\Delta(\\partial G/\\partial P)_T \\neq 0$).\n- **Second-order (continuous) transitions** (ferromagnetic Curie $T_C$ in Fe, order–disorder $\\text{CuZn}$ $\\beta \\to \\beta'$, superconductivity): Both $G$ and first derivatives ($S, V$) vary continuously (zero latent heat!), while **second derivatives jump or diverge** ($C_p = -T(\\partial^2 G/\\partial T^2)_P$, thermal expansion $\\beta$, compressibility $\\kappa_T$).",
        "Landau modeled second-order transitions cleanly using an **order parameter $\\eta$** ($\\eta = 0$ above $T_c$, growing smoothly as $\\eta \\propto (T_c - T)^{1/2}$ below $T_c$): $G(\\eta, T) = G_0 + a(T - T_c)\\eta^2 + B\\eta^4$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th15-ex1",
      title: "Computing Contact Wetting Angle & Spreading Work (Young–Dupré)",
      problem:
        "Molten copper at $1150\\,^\\circ\\text{C}$ has $\\gamma_{LV} = 1.30\\text{ J/m}^2$ on sapphire ($\\gamma_{SV} = 0.90\\text{ J/m}^2$) with interfacial energy $\\gamma_{SL} = 1.75\\text{ J/m}^2$. Find the contact angle $\\theta$ and **work of adhesion** $W_{\\text{ad}} = \\gamma_{LV}(1 + \\cos\\theta)$.",
      steps: [
        "Apply Young's equation: $\\cos\\theta = \\frac{\\gamma_{SV} - \\gamma_{SL}}{\\gamma_{LV}} = \\frac{0.90 - 1.75}{1.30} = \\frac{-0.85}{1.30} = -0.6538$.",
        "Take $\\arccos(-0.6538) = 130.8^\\circ$ (non-wetting—poor brazing until Ti active metal lowers $\\gamma_{SL}$!).",
        "Work of adhesion: $W_{\\text{ad}} = 1.30(1 - 0.6538) = 0.450\\text{ J/m}^2$.",
      ],
      answer: "$\\theta = 130.8^\\circ$ (non-wetting), $W_{\\text{ad}} = 0.450\\text{ J/m}^2$.",
    },
    {
      id: "th15-ex2",
      title: "Identifying First-Order vs. Second-Order Transitions at TC",
      problem:
        "At $768\\,^\\circ\\text{C}$ ($1041\\text{ K}$), BCC $\\alpha$-Fe loses spontaneous ferromagnetism (Curie transition) without changing crystal lattice. Does iron absorb isothermal latent heat at $768\\,^\\circ\\text{C}$?",
      steps: [
        "The ferromagnetic $\\leftrightarrow$ paramagnetic Curie transition is a **second-order** continuous transition (order parameter = magnetization $M \\to 0$).",
        "First derivatives of $G$ ($S$ and $V$) are continuous across $T_C$: $\\Delta S = 0 \\implies$ **zero isothermal latent heat** ($\\Delta H = 0$), even though $C_p(T)$ exhibits a sharp lambda peak!",
      ],
      answer: "No isothermal latent heat ($\\Delta H = 0$); it is a second-order transition with a lambda $C_p$ anomaly.",
    },
  ],
  checkpoints: [
    {
      id: "th15-q1",
      prompt: "In Young's wetting equation $\\gamma_{SV} = \\gamma_{SL} + \\gamma_{LV}\\cos\\theta$, complete spreading wetting ($\\theta = 0^\\circ$) is achieved when:",
      options: [
        "$\\gamma_{SL} \\gg \\gamma_{SV}$",
        "$\\gamma_{SV} - \\gamma_{SL} \\ge \\gamma_{LV}$",
        "$\\gamma_{LV} = 0$ always",
        "$\\cos\\theta = -1$",
      ],
      correctIndex: 1,
      explanation:
        "Spreading coefficient $S = \\gamma_{SV} - \\gamma_{SL} - \\gamma_{LV} \\ge 0$ yields $\\cos\\theta \\ge 1$, meaning liquid spreads endlessly.",
    },
    {
      id: "th15-q2",
      prompt: "In Ehrenfest classification, melting of pure copper at $1085\\,^\\circ\\text{C}$ is a **first-order** transition because:",
      options: [
        "Gibbs free energy $G$ jumps discontinuously at $T_m$",
        "First derivatives $S = -(\\partial G/\\partial T)_P$ and $V = (\\partial G/\\partial P)_T$ undergo discontinuous jumps ($\\Delta H_m \\neq 0,\\; \\Delta V_m \\neq 0$)",
        "Only heat capacity $C_p$ jumps",
        "Magnetic susceptibility diverges",
      ],
      correctIndex: 1,
      explanation: "$G$ stays continuous ($G_S = G_L$ at $T_m$), while first derivatives ($S$ and $V$) jump cleanly.",
    },
    {
      id: "th15-q3",
      prompt: "Partitionless massive or martensitic transformation from $\\gamma$ to $\\alpha$ without composition change can only occur below:",
      options: [
        "The solidus curve",
        "The $T_0$ locus where $G^\\alpha(X) = G^\\gamma(X)$",
        "The eutectic temperature only",
        "Zero Kelvin",
      ],
      correctIndex: 1,
      explanation: "Only below $T_0$ does $G^\\alpha(X) < G^\\gamma(X)$ yield positive chemical driving force without compositional partitioning.",
    },
  ],
};
