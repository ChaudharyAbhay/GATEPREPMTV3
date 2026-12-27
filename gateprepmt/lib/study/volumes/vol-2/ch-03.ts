import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-03",
  number: 3,
  title: "Crystal Interfaces and Microstructure",
  subtitle:
    "Surface tension vs. surface free energy, Read–Shockley low-angle boundaries, triple-junction dihedral angles, coherent/semicoherent/incoherent interphase interfaces, and Zener pinning.",
  sourceRefs: ["Porter & Easterling Ch. 3 (§3.1–§3.5)"],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "dihedral angle coherent interface Read-Shockley Zener drag grain growth",
  sections: [
    {
      id: "pt03-s1",
      heading: "3.1 Grain Boundaries & Triple-Junction Equilibrium (Dihedral Angle)",
      body: [
        "Every interface between crystals carries excess free energy $\\gamma$ ($\\text{J/m}^2$ or $\\text{N/m}$) because boundary atoms sit in strained, under-coordinated positions. For **low-angle tilt boundaries** ($\\theta < 10^\\circ\\text{–}15^\\circ$), misorientation is accommodated by an orderly wall of edge dislocations spaced $D = b/\\theta$, whose energy follows the **Read–Shockley** curve $\\gamma(\\theta) \\propto \\theta(A - \\ln\\theta)$ before leveling out at random **high-angle grain boundaries** ($\\gamma_{\\text{gb}} \\approx 0.5\\text{–}1.0\\text{ J/m}^2$). Coherent twin boundaries ($\\Sigma 3\\; \\{111\\}$ in FCC) carry much lower energy ($\\sim 0.02\\text{–}0.05\\,\\gamma_{\\text{gb}}$).",
        "Where three grains meet along a triple line, interface tensions pull like taut membranes until vector equilibrium establishes **Smith's relation**:",
        "$$\\frac{\\gamma_{12}}{\\sin\\theta_3} = \\frac{\\gamma_{23}}{\\sin\\theta_1} = \\frac{\\gamma_{31}}{\\sin\\theta_2}$$",
        "If all three boundaries share identical isotropic $\\gamma_{\\text{gb}}$, all dihedral junctions equilibrate at **$120^\\circ$**. In a 2D metallographic slice, grains with **fewer than $6$ sides** bow outward toward their center and shrink, whereas grains with $>6$ sides grow (**normal grain growth law**: $\\bar{D}^2 - \\bar{D}_0^2 = Kt$).",
        "When a second phase $\\beta$ nucleates along an $\\alpha/\\alpha$ grain boundary, horizontal force balance fixes the **dihedral angle ($\\theta$)**:",
        "$$\\gamma_{\\alpha\\alpha} = 2\\gamma_{\\alpha\\beta}\\cos\\left(\\frac{\\theta}{2}\\right)$$",
        "Notice what happens if $\\gamma_{\\alpha\\beta} \\le \\frac{1}{2}\\gamma_{\\alpha\\alpha}$: $\\theta \\to 0^\\circ$, so the second phase **spreads completely along every grain boundary** (the exact reason liquid $\\text{FeS}$ films cause hot shortness in low-Mn steel!).",
      ],
    },
    {
      id: "pt03-s2",
      heading: "3.2 Coherent, Semicoherent & Incoherent Interphase Interfaces",
      body: [
        "When precipitate $\\beta$ forms inside matrix $\\alpha$, its phase boundary adopts one of three atomic registries that govern interfacial energy, shape, and diffusion mobility:",
      ],
      table: {
        caption: "Table 3.1 — Three Classes of Solid–Solid Interphase Interfaces (Porter & Easterling §3.4)",
        headers: ["Interface Type", "Atomic Registry & Structure", "Typical Energy $\\gamma$ ($\\text{mJ/m}^2$)", "Preferred Shape & Behavior"],
        rows: [
          ["**Coherent**", "Planes match continuously across interface; lattice misfit $\\delta = (a_\\beta - a_\\alpha)/a_\\alpha$ stored elastically", "$5\\text{–}200$", "Thin discs/plates minimizing strain; slow migration unless glissile"],
          ["**Semicoherent**", "Good coherent patches separated by periodic **misfit edge dislocations** spaced $D = b/\\delta$", "$200\\text{–}500$", "Widmanstätten laths/plates formed once particle size exceeds critical coherency radius"],
          ["**Incoherent**", "Completely different crystal planes and spacings; disordered boundary", "$500\\text{–}1000$", "Equiaxed/rounded; fast isotropic atomic attachment and diffusion"],
        ],
      },
    },
    {
      id: "pt03-s3",
      heading: "3.3 Interface Migration & Zener Pinning of Grain Growth",
      body: [
        "Why don't alloyed microalloyed steels (containing fine $\\text{TiN}$, $\\text{NbC}$, or $\\text{AlN}$ particles) suffer runaway grain growth during $1100\\,^\\circ\\text{C}$ reheating? Because a migrating grain boundary must either bulge around each inert spherical particle (radius $r$, volume fraction $f$) or temporarily lose area equal to $\\pi r^2$, creating a resisting **Zener drag force**!",
        "Balancing capillary grain-growth driving pressure ($2\\gamma / R$) against Zener pinning pressure ($3 f \\gamma / (2r)$) yields the **Zener limiting grain radius $R_{\\lim}$**:",
        "$$R_{\\lim} \\approx \\frac{4r}{3f}$$",
        "Reducing particle radius $r$ or raising volume fraction $f$ locks austenite grains Ultrafine even at high austenitizing temperatures.",
      ],
      note: {
        title: "Gibbs–Thomson Pressure Across Curved Interfaces",
        text: "Any curved boundary of principal radii $r_1, r_2$ pulls toward its **center of curvature** with pressure $\\Delta P = \\gamma\\left(\\frac{1}{r_1} + \\frac{1}{r_2}\\right)$ ($= \\frac{2\\gamma}{r}$ for a sphere). Atoms jump from the **convex high-pressure side** across to the **concave low-pressure grain**, so boundaries always sweep *toward* their center of curvature.",
      },
    },
  ],
  workedExamples: [
    {
      id: "pt03-ex1",
      title: "Computing Dihedral Wetting Angle at a Grain Boundary",
      problem:
        "If an $\\alpha\\text{–}\\alpha$ high-angle grain boundary has energy $\\gamma_{\\alpha\\alpha} = 0.85\\text{ J/m}^2$ and interphase $\\alpha\\text{–}\\beta$ boundary has energy $\\gamma_{\\alpha\\beta} = 0.60\\text{ J/m}^2$, find the equilibrium dihedral angle $\\theta$ of $\\beta$ lenses sitting along the boundary.",
      steps: [
        "Apply Smith's dihedral force balance: $\\gamma_{\\alpha\\alpha} = 2\\gamma_{\\alpha\\beta}\\cos(\\theta/2)$.",
        "Solve for $\\cos(\\theta/2) = \\frac{0.85}{2(0.60)} = \\frac{0.85}{1.20} = 0.7083$.",
        "Take inverse cosine: $\\theta/2 = \\arccos(0.7083) = 44.9^\\circ \\implies \\theta = 89.8^\\circ \\approx 90^\\circ$.",
      ],
      answer: "Dihedral angle $\\theta \\approx 90^\\circ$ (isolated lens-shaped pockets along boundaries).",
    },
    {
      id: "pt03-ex2",
      title: "Limiting Austenite Grain Size via Zener Pinning",
      problem:
        "A microalloyed HSLA steel contains $0.15\\text{ vol\\%}$ ($f = 0.0015$) of finely dispersed $\\text{TiN}$ particles of average radius $r = 15\\text{ nm}$. Estimate the Zener limiting grain diameter $D_{\\lim} = 2R_{\\lim}$.",
      steps: [
        "Apply Zener's equation for limiting grain radius: $R_{\\lim} = \\frac{4r}{3f}$.",
        "Substitute $r = 15\\text{ nm} = 0.015\\,\\mu\\text{m}$ and $f = 0.0015$:",
        "$$R_{\\lim} = \\frac{4(0.015\\,\\mu\\text{m})}{3(0.0015)} = \\frac{0.060}{0.0045} = 13.33\\,\\mu\\text{m}$$",
        "Convert radius to limiting grain diameter: $D_{\\lim} = 2 R_{\\lim} = 26.7\\,\\mu\\text{m}$.",
      ],
      answer: "Limiting Zener grain diameter $D_{\\lim} \\approx 26.7\\,\\mu\\text{m}$.",
    },
  ],
  checkpoints: [
    {
      id: "pt03-q1",
      prompt: "Under what interfacial energy ratio will a grain-boundary second phase completely wet all boundaries ($\\theta = 0^\\circ$)?",
      options: [
        "$\\gamma_{\\alpha\\beta} \\ge \\gamma_{\\alpha\\alpha}$",
        "$\\gamma_{\\alpha\\beta} \\le 0.5\\,\\gamma_{\\alpha\\alpha}$",
        "$\\gamma_{\\alpha\\beta} = 2\\,\\gamma_{\\alpha\\alpha}$",
        "Only when $\\gamma_{\\alpha\\alpha} = 0$",
      ],
      correctIndex: 1,
      explanation:
        "When $2\\gamma_{\\alpha\\beta} \\le \\gamma_{\\alpha\\alpha}$, replacing one $\\alpha/\\alpha$ boundary with two $\\alpha/\\beta$ films lowers total energy, forcing $\\theta = 0^\\circ$.",
    },
    {
      id: "pt03-q2",
      prompt: "In a semicoherent interface with lattice misfit $\\delta = 0.02$ and Burgers vector $b = 0.25\\text{ nm}$, the equilibrium spacing $D$ between misfit dislocations is:",
      options: ["$5.0\\text{ nm}$", "$12.5\\text{ nm}$", "$50\\text{ nm}$", "$1.25\\text{ nm}$"],
      correctIndex: 1,
      explanation: "$D = b / \\delta = 0.25\\text{ nm} / 0.02 = 12.5\\text{ nm}$.",
    },
    {
      id: "pt03-q3",
      prompt: "In Zener pinning ($R_{\\lim} = 4r/3f$), how can an alloy designer cut the limiting grain size in half at fixed particle volume fraction $f$?",
      options: [
        "Double the particle radius $r$",
        "Halve the particle radius $r$ (finer dispersion)",
        "Double the annealing temperature",
        "Increase grain boundary energy $\\gamma$",
      ],
      correctIndex: 1,
      explanation:
        "Because $R_{\\lim} \\propto r/f$, finer dispersions of smaller particles exert vastly greater pinning force at equal volume fraction.",
    },
  ],
};
