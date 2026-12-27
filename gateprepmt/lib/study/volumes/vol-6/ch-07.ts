import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-07",
  number: 7,
  partLabel: "Part II · Metallurgical Fundamentals",
  title: "Fracture Mechanics (Griffith, LEFM) & Internal Friction",
  subtitle:
    "Theoretical cohesive strength vs. Griffith energy balance, Irwin G vs. K_Ic, plastic-zone correction & plane stress/strain, Cottrell/Stroh dislocation cleavage, and Snoek internal friction.",
  sourceRefs: ["George E. Dieter Ch. 7 & Ch. 8 (§7-1–§8-9)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Griffith Irwin K_Ic plane strain plastic zone Stroh internal friction Snoek",
  sections: [
    {
      id: "me07-s1",
      heading: "7.1 Theoretical Cleavage Strength & Griffith Energy Balance",
      body: [
        "Pulling two crystal planes apart simultaneously over half an interatomic spacing $a_0$ predicts theoretical cohesive strength $\\sigma_{\\text{th}} = \\sqrt{\\frac{E\\gamma_s}{a_0}} \\approx E / 10$. Yet annealed glass or cast iron fractures at $E / 1000$ because microscopic flaws concentrate stress at crack tips!",
        "**Griffith (1920)** proved that for an elliptical center crack of length $2a$ under tensile stress $\\sigma$, advancing the crack creates new surface energy $+4a\\gamma_s$ while releasing elastic strain energy $-\\frac{\\pi a^2\\sigma^2}{E'}$ ($E' = E$ plane stress, $E/(1-\\nu^2)$ plane strain). Setting $\\frac{\\partial U}{\\partial a} = 0$ defines critical **fracture stress $\\sigma_f$** and **elastic energy release rate $\\mathcal{G}$**:",
        "$$\\mathcal{G} = \\frac{\\pi\\sigma^2 a}{E'} = 2\\gamma_s \\;\\text{(Griffith brittle)}, \\qquad \\mathcal{G}_{Ic} = 2(\\gamma_s + \\gamma_p) \\;\\text{(Irwin–Orowan ductile metals!)}$$",
      ],
    },
    {
      id: "me07-s2",
      heading: "7.2 LEFM Stress Intensity K_Ic, Plastic Zone Size & Plane Strain",
      body: [
        "Ahead of a sharp Mode-I tensile crack tip at radial distance $r$ ($\\theta = 0$), elastic stresses blow up as $1/\\sqrt{r}$ proportional to **Stress Intensity Factor $K_I = Y\\sigma\\sqrt{\\pi a}$** ($\\sigma_{yy} = K_I / \\sqrt{2\\pi r}$). Relating stress-intensity to strain-energy release gives the universal bridge:",
        "$$\\mathcal{G}_I = \\frac{K_I^2}{E'} \\qquad \\text{where } E' = E\\;(\\text{plane stress}) \\text{ or } \\frac{E}{1 - \\nu^2}\\;(\\text{plane strain})$$",
        "Because real metals yield at $\\sigma_y$ before stress reaches infinity, a **plastic zone of radius $r_p$** forms right at the crack tip ($r_p \\approx \\frac{1}{2\\pi}\\left(\\frac{K_I}{\\sigma_y}\\right)^2$ in plane stress; $3\\times$ smaller $\\frac{1}{6\\pi}(K_I/\\sigma_y)^2$ in triaxial **plane strain**!). Notice why **thick plates fracture more brittlely than thin sheets**: thick interiors restrain through-thickness contraction ($\\varepsilon_z = 0$), generating high hydrostatic tension ($\\sigma_z = \\nu(\\sigma_x + \\sigma_y)$) that shrinks the plastic zone and drops measured fracture toughness $K_c$ smoothly down to the geometry-independent lower shelf **$K_{Ic}$** once $B \\ge 2.5(K_{Ic}/\\sigma_y)^2$!",
      ],
      diagram: {
        id: "fracture-paris-creep",
        title: "Interactive LEFM K_Ic, Plastic Zone & Paris Crack Explorer",
        source: "Dieter Ch. 7, 12, 13",
        caption:
          "Compare critical crack depth $a_c$, plane-strain thickness threshold $B_{\\min}$, and crack-tip plastic zone size across alloys.",
      },
    },
    {
      id: "me07-s3",
      heading: "7.3 Internal Friction & the Snoek Effect (Dieter Ch. 8)",
      body: [
        "Even far below macroscopic yield, cyclic elastic loading dissipates a tiny phase-lag energy (**anelastic internal friction**, logarithmic decrement $\\delta = \\pi \\tan\\phi$) peaking sharply when oscillation frequency matches an atomic jump frequency ($\\omega\\tau = 1$)! In BCC $\\alpha$-Fe, interstitial C/N sitting on asymmetric $(0, 0, 1/2)$ octahedral axes hop between $x, y, z$ cube edges in phase with cyclic stress—creating a sharp damping peak (**Snoek Peak**) whose height directly measures ppm free dissolved carbon/nitrogen!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me07-ex1",
      title: "Linking Energy Release Rate G_Ic and Fracture Toughness K_Ic in Plane Strain",
      problem:
        "A $4340$ steel plate ($E = 207\\text{ GPa},\\; \\nu = 0.30,\\; \\sigma_y = 1400\\text{ MPa}$) shows valid plane-strain fracture toughness $K_{Ic} = 60\\text{ MPa}\\sqrt{\\text{m}}$. Compute critical strain-energy release rate $\\mathcal{G}_{Ic}$ ($\\text{kJ/m}^2$) and plane-strain plastic zone radius $r_p$.",
      steps: [
        "Compute plane-strain modulus $E' = \\frac{E}{1 - \\nu^2} = \\frac{207\\times 10^9}{1 - 0.09} = 227.5\\text{ GPa}$.",
        "Compute $\\mathcal{G}_{Ic} = \\frac{K_{Ic}^2}{E'} = \\frac{(60\\times 10^6)^2}{227.5\\times 10^9} = 15{,}824\\text{ J/m}^2 = 15.82\\text{ kJ/m}^2$.",
        "Plane-strain plastic zone radius: $r_p \\approx \\frac{1}{6\\pi}\\left(\\frac{K_{Ic}}{\\sigma_y}\\right)^2 = \\frac{1}{18.85}\\left(\\frac{60}{1400}\\right)^2 = 9.74 \\times 10^{-5}\\text{ m} \\approx 0.097\\text{ mm}$ ($97\\,\\mu\\text{m}$!).",
      ],
      answer: "$\\mathcal{G}_{Ic} = 15.8\\text{ kJ/m}^2$, $r_p \\approx 97\\,\\mu\\text{m}$.",
    },
    {
      id: "me07-ex2",
      title: "Griffith vs. Orowan Plastic Surface Work Ratio in Steel",
      problem:
        "Pure cleavage surface energy of iron is $\\gamma_s \\approx 2.0\\text{ J/m}^2$. Using $\\mathcal{G}_{Ic} = 15{,}824\\text{ J/m}^2$ from Example 1, find effective plastic work $\\gamma_p$ and explain why metals behave $1000\\times$ tougher than glass.",
      steps: [
        "From Irwin–Orowan $\\mathcal{G}_{Ic} = 2(\\gamma_s + \\gamma_p) \\implies \\gamma_p = 7912 - 2.0 = 7910\\text{ J/m}^2$.",
        "Ratio $\\gamma_p / \\gamma_s \\approx 3955$! Almost $99.97\\%$ of steel's fracture resistance comes from localized **crack-tip dislocation plasticity**, not breaking atomic bonds.",
      ],
      answer: "$\\gamma_p \\approx 7.91\\text{ kJ/m}^2$ ($\\sim 4000\\times$ surface bond energy $\\gamma_s$).",
    },
  ],
  checkpoints: [
    {
      id: "me07-q1",
      prompt: "Why does a thick plate of high-strength alloy fracture at a *lower* stress intensity $K_{Ic}$ than a thin sheet of the exact same alloy?",
      options: [
        "Thin sheets have smaller cracks always",
        "Thick interiors suppress through-thickness contraction ($\\varepsilon_z=0$), raising hydrostatic stress triaxiality ($\\sigma_m$) and shrinking the tough plastic zone",
        "Young's modulus increases with thickness",
        "Surface oxidation softens thin sheets",
      ],
      correctIndex: 1,
      explanation: "Plane-strain triaxial constraint locks $r_p$ roughly $3\\times$ smaller than unconstrained $45^\\circ$ slant-shear plane stress.",
    },
    {
      id: "me07-q2",
      prompt: "What physical origin produces the **Snoek internal friction peak** when testing annealed BCC steel at low frequencies?",
      options: [
        "Twin-boundary annihilation",
        "Stress-induced jumping of interstitial C/N atoms between non-equivalent octahedral edges of the BCC lattice",
        "Slip along $\\{111\\}$ planes",
        "Grain-boundary melting",
      ],
      correctIndex: 1,
      explanation: "Snugly asymmetric octahedral voids in BCC stretch differently along tension/compression axes, causing Snoek stress-induced ordering.",
    },
    {
      id: "me07-q3",
      prompt: "At a crack tip with $K_I = Y\\sigma\\sqrt{\\pi a}$, how does $\\mathcal{G}$ scale if applied stress $\\sigma$ doubles at fixed crack length $a$?",
      options: ["Doubles", "Quadruples ($4\\times$)", "Halves", "Increases $8\\times$"],
      correctIndex: 1,
      explanation: "$\\mathcal{G} = K_I^2 / E' \\propto \\sigma^2$, so doubling stress quadruples energy release rate.",
    },
  ],
};
