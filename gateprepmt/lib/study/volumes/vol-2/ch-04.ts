import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-04",
  number: 4,
  title: "Solidification: Nucleation, Constitutional Supercooling & Castings",
  subtitle:
    "Homogeneous & heterogeneous nucleation (r*, ΔG*), Jackson's α-factor, alloy solidification with Scheil segregation, constitutional supercooling G_L/v, and ingot macrostructure.",
  sourceRefs: ["Porter & Easterling Ch. 4 (§4.1–§4.8)"],
  estimatedMins: 32,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "nucleation critical radius heterogeneous constitutional supercooling Scheil",
  sections: [
    {
      id: "pt04-s1",
      heading: "4.1 Homogeneous & Heterogeneous Nucleation",
      body: [
        "When liquid cools below $T_m$ by undercooling $\\Delta T$, forming a solid sphere of radius $r$ lowers bulk free energy by $\\frac{4}{3}\\pi r^3 \\Delta G_v$ while costing surface creation energy $+4\\pi r^2 \\gamma_{SL}$:",
        "$$\\Delta G(r) = -\\frac{4}{3}\\pi r^3 \\Delta G_v + 4\\pi r^2 \\gamma_{SL}$$",
        "Differentiating $d(\\Delta G)/dr = 0$ locates the unstable peak (**critical radius $r^*$** and **nucleation activation barrier $\\Delta G^*$**). Substituting $\\Delta G_v = L\\Delta T / T_m$ reveals why large undercooling is needed for homogeneous nucleation:",
        "$$r^* = \\frac{2\\gamma_{SL}}{\\Delta G_v} = \\left(\\frac{2\\gamma_{SL} T_m}{L}\\right)\\frac{1}{\\Delta T}, \\qquad \\Delta G_{\\text{hom}}^* = \\frac{16\\pi\\gamma_{SL}^3}{3(\\Delta G_v)^2} \\propto \\frac{1}{(\\Delta T)^2}$$",
        "In practice, melts freeze at $\\Delta T \\approx 1\\text{–}5\\text{ K}$ (rather than $0.2\\,T_m$) via **heterogeneous nucleation** on mold walls or inoculant particles (e.g., $\\text{TiB}_2$ in Al). For a spherical cap of contact angle $\\theta$, $r^*$ stays **unchanged**, while the nucleation barrier plummets by shape factor $S(\\theta) \\in [0, 1]$:",
        "$$\\Delta G_{\\text{het}}^* = \\Delta G_{\\text{hom}}^* \\cdot S(\\theta), \\qquad S(\\theta) = \\frac{(2 + \\cos\\theta)(1 - \\cos\\theta)^2}{4}$$",
      ],
    },
    {
      id: "pt04-s2",
      heading: "4.2 Alloy Solidification, Scheil Equation & Constitutional Supercooling",
      body: [
        "When an alloy of nominal composition $C_0$ ($k = C_S / C_L < 1$) freezes at industrial speeds, diffusion in solid is negligible while solute mixes completely in liquid. Conserving solute across incremental solid fraction $df_S$ yields the **Scheil–Gulliver Equation** for instantaneous solid interface composition $C_S^*$ and microsegregation (**coring**):",
        "$$C_S^* = k\\, C_0\\,(1 - f_S)^{k - 1}, \\qquad C_L = C_0\\,(1 - f_S)^{k - 1}$$",
        "Because solute is continuously rejected ahead of the advancing interface ($k < 1$), a solute boundary pile-up forms in the liquid, depressing the **local liquidus temperature $T_L(x)$**. If the actual imposed temperature gradient $G_L = dT/dx$ is shallower than the slope of $T_L(x)$ at the interface, liquid directly ahead sits **below its local liquidus**—termed **constitutional supercooling**! Planar growth destabilizes into **cells $\\to$ dendrites** whenever:",
        "$$\\frac{G_L}{v} < \\frac{-m_L\\, C_0\\,(1 - k)}{k\\, D_L} = \\frac{\\Delta T_0}{D_L}$$",
        "where $v$ is interface velocity, $m_L$ is liquidus slope ($<0$), $D_L$ is liquid diffusivity, and $\\Delta T_0$ is the equilibrium freezing range at $C_0$.",
      ],
      diagram: {
        id: "chvorinov-supercooling",
        title: "Interactive Constitutional Supercooling & Chvorinov Riser Explorer",
        source: "Porter & Easterling §4.3 / Callister Ch. 9",
        caption:
          "Adjust thermal gradient $G_L$ and growth rate $v$ to cross the planar-to-dendritic constitutional supercooling threshold.",
      },
    },
    {
      id: "pt04-s3",
      heading: "4.3 Eutectic Growth & Ingot Structure",
      body: [
        "In lamellar eutectic growth ($L \\to \\alpha + \\beta$), rejected $A$ from $\\beta$ diffuses laterally only over half the interlamellar spacing $\\lambda/2$ to feed $\\alpha$. Balancing fast short-distance diffusion against extra $\\alpha\\text{–}\\beta$ boundary energy yields Jackson–Hunt scaling: $\\lambda^2 v = \\text{constant}$ (faster freezing gives finer, stronger eutectic spacing).",
        "A cast ingot exhibits three classic macrostructural zones from mold wall inward: **(1) Outer Chill Zone** (fine equiaxed grains from sudden wall undercooling + fragmentation), **(2) Columnar Zone** (dendrites aligned with $\\langle 100\\rangle$ rapid-growth directions racing anti-parallel to heat flow), and **(3) Central Equiaxed Zone** (detached dendrite arms floating in constitutionally supercooled core melt).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pt04-ex1",
      title: "Critical Radius & Barrier Reduction at 60° Contact Angle",
      problem:
        "If homogeneous nucleation of liquid nickel requires $\\Delta G_{\\text{hom}}^* = 5.0 \\times 10^{-18}\\text{ J}$, calculate $\\Delta G_{\\text{het}}^*$ on a ceramic inoculant particle with wetting angle $\\theta = 60^\\circ$.",
      steps: [
        "Compute $S(\\theta) = \\frac{(2 + \\cos 60^\\circ)(1 - \\cos 60^\\circ)^2}{4}$ using $\\cos 60^\\circ = 0.5$.",
        "$S(60^\\circ) = \\frac{(2.5)(0.5)^2}{4} = \\frac{0.625}{4} = 0.15625$.",
        "Multiply: $\\Delta G_{\\text{het}}^* = 0.15625 \\times 5.0 \\times 10^{-18} = 7.81 \\times 10^{-19}\\text{ J}$ (over $6\\times$ lower barrier!).",
      ],
      answer: "$\\Delta G_{\\text{het}}^* = 7.81 \\times 10^{-19}\\text{ J}$ ($15.6\\%$ of the homogeneous barrier).",
    },
    {
      id: "pt04-ex2",
      title: "Scheil Eutectic Fraction vs. Equilibrium in Al–4 wt% Cu",
      problem:
        "An $\\text{Al–4 wt\\% Cu}$ alloy solidifies under non-equilibrium Scheil conditions. Given partition coefficient $k = 0.17$ and eutectic liquid composition $C_E = 33.2\\text{ wt\\% Cu}$, determine the fraction of remaining liquid that turns into non-equilibrium eutectic at $548\\,^\\circ\\text{C}$ (equilibrium prediction = $0\\%$).",
      steps: [
        "Set $C_L = C_E = 33.2$ in $C_L = C_0 (1 - f_S)^{k - 1}$, recognizing remaining eutectic liquid fraction $f_E = 1 - f_S$:",
        "$$33.2 = 4.0\\, (f_E)^{0.17 - 1} = 4.0\\, f_E^{-0.83}$$",
        "Invert: $f_E^{0.83} = \\frac{4.0}{33.2} = 0.1205$.",
        "Raise to $1/0.83 = 1.2048$: $f_E = (0.1205)^{1.2048} = 0.078 = 7.8\\%$ non-equilibrium eutectic!",
      ],
      answer: "$7.8\\text{ wt\\%}$ eutectic liquid remains at $548\\,^\\circ\\text{C}$ (why cast $2024$ ingots must be homogenized before rolling!).",
    },
  ],
  checkpoints: [
    {
      id: "pt04-q1",
      prompt: "When transitioning from homogeneous to heterogeneous nucleation at fixed undercooling $\\Delta T$, how does critical radius $r^*$ change?",
      options: [
        "Shrinks proportional to $S(\\theta)$",
        "Remains unchanged ($r^* = 2\\gamma_{SL}/\\Delta G_v$), while critical volume and $\\Delta G^*$ shrink by $S(\\theta)$",
        "Increases by $1/\\sin\\theta$",
        "Drops to zero when $\\theta = 90^\\circ$",
      ],
      correctIndex: 1,
      explanation:
        "Capillarity curvature balances volumetric driving force at the exact same radius of curvature $r^*$; only the spherical-cap volume fraction shrinks by $S(\\theta)$.",
    },
    {
      id: "pt04-q2",
      prompt: "To grow a **planar** single-crystal turbine blade free of dendrites, a Bridgman furnace should use:",
      options: [
        "Low temperature gradient $G_L$ and very fast pull speed $v$",
        "Steep positive temperature gradient $G_L$ and low growth velocity $v$",
        "Zero temperature gradient",
        "High solute partition mismatch $(1-k) \\to 1$ at rapid cooling",
      ],
      correctIndex: 1,
      explanation:
        "Avoiding constitutional supercooling requires maximizing $G_L / v \\ge \\Delta T_0 / D_L$.",
    },
    {
      id: "pt04-q3",
      prompt: "If eutectic solidification speed $v$ increases $4\\times$, Jackson–Hunt theory predicts lamellar spacing $\\lambda$ will:",
      options: ["Double", "Halve", "Decrease by $4\\times$", "Stay constant"],
      correctIndex: 1,
      explanation: "$\\lambda^2 v = \\text{constant} \\implies \\lambda \\propto v^{-1/2}$; $4\\times$ speed halves $\\lambda$.",
    },
  ],
};
