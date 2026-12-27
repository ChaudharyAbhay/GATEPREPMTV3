import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-02",
  number: 2,
  title: "Diffusion Mechanisms & Kirkendall Analysis",
  subtitle:
    "Random-walk atomic jump frequency, chemical potential gradient driving force, intrinsic diffusivities & Darken's equations, the Kirkendall effect, and grain-boundary/pipe diffusion.",
  sourceRefs: ["Porter & Easterling Ch. 2 (§2.1–§2.8)"],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "Darken Kirkendall grain boundary diffusion random walk",
  sections: [
    {
      id: "pt02-s1",
      heading: "2.1 Random-Walk Jumping & Pre-Exponential Factor D0",
      body: [
        "Starting from basic physics, imagine an interstitial solute jumping a distance $\\alpha$ across neighboring sites at total jump frequency $\\Gamma$ ($\\text{jumps/s}$). Across any crystal plane separated by spacing $\\alpha$, Fick's diffusion coefficient connects cleanly to random-walk statistics:",
        "$$D = \\frac{1}{6}\\,\\Gamma\\,\\alpha^2 \\quad (\\text{3D}) \\qquad \\Longrightarrow \\qquad \\bar{x} = \\sqrt{6Dt} \\;\\text{(3D)}, \\quad \\sqrt{2Dt} \\;\\text{(1D)}$$",
        "Writing jump frequency $\\Gamma = z\\,\\nu\\,\\exp(-\\Delta G_m / RT)$ (coordination $z$, attempt frequency $\\nu \\sim 10^{13}\\text{ s}^{-1}$) separates activation **entropy $\\Delta S_m$** into the pre-exponential factor $D_0 = \\frac{1}{6}z\\alpha^2\\nu\\exp(\\Delta S_m/R)$ and enthalpy into $Q = \\Delta H_m$ (interstitial) or $\\Delta H_v + \\Delta H_m$ (substitutional vacancy mechanism).",
      ],
    },
    {
      id: "pt02-s2",
      heading: "2.2 Substitutional Alloys: Kirkendall Effect & Darken's Equations",
      body: [
        "If two metals $A$ and $B$ form a substitutional diffusion couple ($\\text{Cu} | \\alpha\\text{-brass Cu–Zn}$), early metallurgists assumed $A$ and $B$ must swap places directly at equal rates ($J_A = -J_B$). **Ernest Kirkendall** placed inert molybdenum marker wires at the original weld interface and discovered the markers **shifted**!",
        "Why? Because diffusion occurs by **vacancies**, and Zn atoms jump into vacancies faster than Cu atoms ($D_{\\text{Zn}} > D_{\\text{Cu}}$)! Whenever more $A$ atoms leave one side than $B$ atoms arrive ($J_A + J_B \\neq 0$), a net compensating flux of **vacancies** flows in the opposite direction ($J_v = -(J_A + J_B)$), inserting/removing lattice planes via dislocation climb and physically drifting inert markers at **Kirkendall velocity $v$**:",
        "$$v = (D_A - D_B)\\frac{\\partial X_A}{\\partial x}$$",
        "**L. S. Darken (1948)** proved that overall homogenization of composition is governed by a single weighted **chemical interdiffusion coefficient $\\tilde{D}$**:",
        "$$\\tilde{D} = X_B D_A + X_A D_B$$",
        "Notice the counterintuitive beauty of Darken's formula: in a dilute alloy ($X_A \\to 0, X_B \\to 1$), $\\tilde{D} \\to D_A$—meaning overall mixing rate is controlled by the **impurity's** diffusivity, NOT the host!",
      ],
      note: {
        title: "Diffusion Down Chemical Potential vs. Down Concentration (Uphill Diffusion)",
        text: "True thermodynamic driving force for flux of component $i$ is the gradient of **chemical potential** $-\\partial \\mu_i/\\partial x$, NOT just concentration! Writing $J_i = -M_i C_i \\frac{\\partial\\mu_i}{\\partial x}$ introduces the **thermodynamic factor** $\\Phi = 1 + \\frac{d\\ln\\gamma_i}{d\\ln X_i}$: $\\tilde{D} = (X_B D_A^* + X_A D_B^*)\\Phi$. Inside a spinodal where $\\Phi < 0$, $\\tilde{D}$ turns **negative**, driving **uphill diffusion**!",
      },
    },
    {
      id: "pt02-s3",
      heading: "2.3 High-Diffusivity Paths (Grain Boundaries, Surfaces & Pipes)",
      body: [
        "Dislocation cores ($D_p$), grain boundaries ($D_b$), and external surfaces ($D_s$) have wider, less-constrained atomic packing so $Q_s < Q_b \\approx Q_p < Q_l$ (typically $Q_b \\approx 0.4\\text{–}0.6\\,Q_l$). In a polycrystal with grain diameter $d$ and grain boundary thickness $\\delta \\approx 0.5\\text{ nm}$, the **apparent diffusivity** weighs cross-sectional area fractions:",
        "$$D_{\\text{app}} = D_l + \\frac{\\delta}{d} D_b$$",
        "Even though $\\delta / d \\sim 10^{-5}$ for $50\\,\\mu\\text{m}$ grains, because $D_b / D_l$ can exceed $10^6$ at homologous temperatures $T < 0.5\\,T_m$, grain-boundary diffusion completely dominates low-temperature sintering, creep (Coble creep), and sensitization.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pt02-ex1",
      title: "Applying Darken's Equations to a Cu–Zn Kirkendall Couple",
      problem:
        "At $785\\,^\\circ\\text{C}$ in a Cu–Zn diffusion couple at composition $X_{\\text{Zn}} = 0.22$ ($X_{\\text{Cu}} = 0.78$), intrinsic diffusivities are $D_{\\text{Zn}} = 5.1 \\times 10^{-13}\\text{ m}^2/\\text{s}$ and $D_{\\text{Cu}} = 2.2 \\times 10^{-13}\\text{ m}^2/\\text{s}$, with local gradient $\\frac{\\partial X_{\\text{Zn}}}{\\partial x} = -150\\text{ m}^{-1}$. Find $\\tilde{D}$ and Kirkendall marker velocity $v$.",
      steps: [
        "Apply Darken's first equation: $\\tilde{D} = X_{\\text{Cu}} D_{\\text{Zn}} + X_{\\text{Zn}} D_{\\text{Cu}}$.",
        "Substitute: $\\tilde{D} = (0.78)(5.1\\times 10^{-13}) + (0.22)(2.2\\times 10^{-13}) = 3.978\\times 10^{-13} + 0.484\\times 10^{-13} = 4.462 \\times 10^{-13}\\text{ m}^2/\\text{s}$.",
        "Compute marker shift velocity: $v = (D_{\\text{Zn}} - D_{\\text{Cu}})\\frac{\\partial X_{\\text{Zn}}}{\\partial x} = (5.1 - 2.2)\\times 10^{-13} \\times (-150) = -4.35 \\times 10^{-11}\\text{ m/s}$ (markers shift toward the high-Zn side where vacancies accumulate and planes collapse!).",
      ],
      answer: "$\\tilde{D} = 4.46 \\times 10^{-13}\\text{ m}^2/\\text{s}$, $|v| = 4.35 \\times 10^{-11}\\text{ m/s}$ toward the Zn-rich side.",
    },
    {
      id: "pt02-ex2",
      title: "Comparing Lattice vs. Grain-Boundary Diffusion Contributions",
      problem:
        "At $600\\text{ K}$, a metal has $D_l = 1.0 \\times 10^{-20}\\text{ m}^2/\\text{s}$, $D_b = 1.0 \\times 10^{-12}\\text{ m}^2/\\text{s}$, and grain boundary width $\\delta = 0.5\\text{ nm}$. Above or below what grain size $d$ does grain-boundary transport contribute more than $90\\%$ of total flux?",
      steps: [
        "Grain boundaries contribute $>90\\%$ when $\\frac{\\delta}{d} D_b > 9 D_l$.",
        "Solve for $d$: $d < \\frac{\\delta D_b}{9 D_l} = \\frac{(0.5 \\times 10^{-9})(10^{-12})}{9(10^{-20})} = \\frac{5 \\times 10^{-22}}{9 \\times 10^{-20}} = 5.56 \\times 10^{-3}\\text{ m} = 5.56\\text{ mm}$.",
      ],
      answer: "For virtually all engineering grain sizes ($d < 5.5\\text{ mm}$), grain-boundary diffusion dominates at $600\\text{ K}$.",
    },
  ],
  checkpoints: [
    {
      id: "pt02-q1",
      prompt: "In a Cu–Ni substitutional diffusion couple ($D_{\\text{Cu}} > D_{\\text{Ni}}$), inert markers placed at the original weld plane shift:",
      options: [
        "Toward the Ni-rich side",
        "Toward the Cu-rich side, where Kirkendall porosity also develops",
        "Nowhere—Kirkendall markers remain fixed",
        "At velocity proportional to $D_{\\text{Cu}} + D_{\\text{Ni}}$",
      ],
      correctIndex: 1,
      explanation:
        "Net excess flux of Cu into Ni creates a counter-flux of vacancies toward the Cu side, annihilating planes (shifting markers toward Cu) and supersaturating into Kirkendall voids on the Cu side.",
    },
    {
      id: "pt02-q2",
      prompt: "When thermodynamic factor $\\Phi = 1 + \\frac{d\\ln\\gamma}{d\\ln X}$ turns negative inside a spinodal region, the effective interdiffusivity $\\tilde{D}$ is negative. This produces:",
      options: [
        "Zero diffusion",
        "Uphill diffusion amplifying compositional fluctuations into two separate phases",
        "Instantaneous melting",
        "Strictly grain-boundary sliding",
      ],
      correctIndex: 1,
      explanation:
        "A negative $\\tilde{D}$ causes solute to diffuse UP its concentration gradient (still down chemical potential $\\mu$) during spinodal decomposition.",
    },
    {
      id: "pt02-q3",
      prompt: "In a dilute binary solution ($X_A = 0.01,\\; X_B = 0.99$), Darken's interdiffusion coefficient $\\tilde{D}$ is closest to:",
      options: ["$D_B$", "$D_A$", "$(D_A + D_B)/2$", "$\\sqrt{D_A D_B}$"],
      correctIndex: 1,
      explanation:
        "$\\tilde{D} = X_B D_A + X_A D_B \\approx 0.99 D_A + 0.01 D_B \\approx D_A$.",
    },
  ],
};
