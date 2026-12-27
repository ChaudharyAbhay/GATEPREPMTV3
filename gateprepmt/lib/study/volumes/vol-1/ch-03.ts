import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-03",
  number: 3,
  title: "Structure of Crystalline Solids, Miller Indices & XRD",
  subtitle:
    "Unit cells, SC/BCC/FCC/HCP packing, interstitial voids, Miller directions and planes, linear/planar densities, and Bragg's X-ray diffraction.",
  sourceRefs: [
    "Callister Ch. 3 (§3.1–§3.17)",
    "Askeland Essentials Ch. 3",
    "V. Raghavan Ch. 3 & Ch. 5",
  ],
  estimatedMins: 32,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "FCC BCC Miller Bragg XRD",
  sections: [
    {
      id: "pm03-s1",
      heading: "3.1 Lattice, Basis & the Seven Crystal Systems",
      body: [
        "When cooling a molten metal slowly, atoms minimize their potential energy by snapping into a periodic three-dimensional array called a **crystal**. Mathematically, any crystal equals a **space lattice** (an infinite grid of points where every point has an identical neighborhood) plus a **motif/basis** (one or more atoms attached identically to every lattice point).",
        "Repeating one small parallelepiped—the **unit cell**—by pure translation builds the entire crystal. A unit cell is defined by three edge lengths ($a, b, c$) and three interaxial angles ($\\alpha, \\beta, \\gamma$). Permitting only symmetry operations compatible with space filling yields **7 crystal systems** and **14 Bravais lattices** (Primitive $P$, Body-Centered $I$, Face-Centered $F$, Base-Centered $C$).",
      ],
      table: {
        caption: "Table 3.1 — The Seven Crystal Systems & 14 Bravais Lattices",
        headers: ["Crystal System", "Axial Lengths", "Interaxial Angles", "Bravais Lattices"],
        rows: [
          ["**Cubic**", "$a = b = c$", "$\\alpha = \\beta = \\gamma = 90^\\circ$", "$P, I, F$ (3)"],
          ["**Tetragonal**", "$a = b \\neq c$", "$\\alpha = \\beta = \\gamma = 90^\\circ$", "$P, I$ (2)"],
          ["**Orthorhombic**", "$a \\neq b \\neq c$", "$\\alpha = \\beta = \\gamma = 90^\\circ$", "$P, C, I, F$ (4)"],
          ["**Hexagonal**", "$a = b \\neq c$", "$\\alpha = \\beta = 90^\\circ,\\; \\gamma = 120^\\circ$", "$P$ (1)"],
          ["**Rhombohedral (Trigonal)**", "$a = b = c$", "$\\alpha = \\beta = \\gamma \\neq 90^\\circ$", "$P$ (1)"],
          ["**Monoclinic**", "$a \\neq b \\neq c$", "$\\alpha = \\gamma = 90^\\circ \\neq \\beta$", "$P, C$ (2)"],
          ["**Triclinic**", "$a \\neq b \\neq c$", "$\\alpha \\neq \\beta \\neq \\gamma \\neq 90^\\circ$", "$P$ (1)"],
        ],
      },
    },
    {
      id: "pm03-s2",
      heading: "3.2 Metallic Crystal Structures (SC, BCC, FCC, HCP) & Theoretical Density",
      body: [
        "Treating metal atoms as hard spheres of radius $R$ touching along close-packed directions connects atomic radius directly to lattice parameter $a$, **coordination number (CN)**, effective atoms per unit cell $n_{\\text{eff}}$, and **Atomic Packing Factor ($\\text{APF} = V_{\\text{atoms}}/V_{\\text{cell}}$)**:",
        "- **Simple Cubic (SC, $n_{\\text{eff}}=1$):** Spheres touch along edge $[100]$, so $a = 2R$, $\\text{CN} = 6$, $\\text{APF} = \\pi/6 \\approx 0.524$ (rare; only $\\alpha$-Po).\n- **Body-Centered Cubic (BCC, $n_{\\text{eff}}=2$):** Spheres touch along body diagonal $\\langle 111\\rangle$, giving $\\sqrt{3}a = 4R \\Rightarrow a = 4R/\\sqrt{3}$, $\\text{CN} = 8$, $\\text{APF} = \\sqrt{3}\\pi/8 \\approx 0.680$ ($\\alpha$-Fe, Cr, W, Mo, Nb).\n- **Face-Centered Cubic (FCC, $n_{\\text{eff}}=4$):** Spheres touch along face diagonal $\\langle 110\\rangle$, giving $\\sqrt{2}a = 4R \\Rightarrow a = 2\\sqrt{2}R$, $\\text{CN} = 12$, $\\text{APF} = \\pi/(3\\sqrt{2}) \\approx 0.740$ ($\\gamma$-Fe, Al, Cu, Ni, Au).\n- **Hexagonal Close-Packed (HCP, $n_{\\text{eff}}=6$ per full hexagonal prism):** Ideal $c/a = \\sqrt{8/3} = 1.633$, $\\text{CN} = 12$, $\\text{APF} = 0.740$ (Ti, Mg, Zn, Zr).",
        "Notice how stacking close-packed planes differs between FCC (**$ABCABC\\dots$** along $\\{111\\}$) and HCP (**$ABAB\\dots$** along $(0001)$), even though both reach the theoretical sphere-packing ceiling of $74\\%$.",
        "From unit-cell volume $V_C$ and molar mass $A$ ($\\text{g/mol}$), **theoretical density** is:",
        "$$\\rho = \\frac{n_{\\text{eff}}\\, A}{V_C\\, N_A}$$",
      ],
      diagram: {
        id: "crystal-voids",
        title: "Interactive Unit Cell & Interstitial Void Explorer",
        source: "Callister Ch. 3 / V. Raghavan Ch. 5",
        caption:
          "Compare close-packed octahedral ($\\text{CN}=6$) and tetrahedral ($\\text{CN}=4$) void geometries across FCC and BCC lattices.",
      },
      note: {
        title: "Allotropy & Interstitial Voids in Iron (Fe)",
        text: "Why can FCC austenite ($\\gamma$-Fe) dissolve up to $2.14\\text{ wt\\% C}$ whereas BCC ferrite ($\\alpha$-Fe) dissolves at most $0.022\\text{ wt\\% C}$ even though FCC is more densely packed? In FCC, the octahedral void radius is $r_{\\text{oct}} = 0.414R_{\\text{Fe}} \\approx 0.052\\text{ nm}$ (symmetrical), whereas in BCC the octahedral void at $(0, 1/2, 1/2)$ is severely squashed along one axis ($r_{\\text{oct, min}} = 0.155R_{\\text{Fe}} \\approx 0.019\\text{ nm}$), creating huge elastic strain when carbon ($R_C \\approx 0.071\\text{ nm}$) enters BCC.",
      },
    },
    {
      id: "pm03-s3",
      heading: "3.3 Crystallographic Directions $[uvw]$ & Planes $(hkl)$",
      body: [
        "Because single crystals have direction-dependent (anisotropic) stiffness and slip planes, we standardize direction and plane indices:",
        "- **Directions $[uvw]$:** Draw a vector from the origin to $(u', v', w')$ in lattice units, divide or multiply to clear fractions into the smallest integers $[uvw]$ (negative indices get an overbar, $[\\bar{u}vw]$). Equivalent directions form a family $\\langle uvw\\rangle$.\n- **Planes $(hkl)$ (Miller indices):** Record fractional intercepts $(x, y, z)$ along the three axes (using $\\infty$ if parallel to an axis; shift the origin if the plane passes through $(0,0,0)$), take **reciprocals** $(1/x, 1/y, 1/z)$, and clear fractions to smallest integers $(hkl)$. Families are denoted $\\{hkl\\}$.",
        "In **hexagonal systems**, four-index **Miller–Bravais** indices $(hkil)$ use redundant index $i = -(h+k)$ so crystallographically equivalent prismatic/pyramidal planes look obviously related. For a direction $[UVTW]$ converted from 3-index $[u'v'w']$: $U = \\frac{1}{3}(2u'-v'),\\; V = \\frac{1}{3}(2v'-u'),\\; T = -(U+V),\\; W = w'$.",
        "In cubic crystals ($a=b=c,\\; 90^\\circ$), $[hkl]$ is strictly perpendicular to $(hkl)$, and interplanar spacing obeys:",
        "$$d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}}$$",
      ],
    },
    {
      id: "pm03-s4",
      heading: "3.4 Linear Density (LD) & Planar Density (PD)",
      body: [
        "Dislocation slip occurs first on planes and directions with highest atomic concentration:",
        "$$\\text{LD} = \\frac{\\text{Number of atoms centered on direction vector}}{\\text{Length of direction vector}}, \\qquad \\text{PD} = \\frac{\\text{Number of atoms centered on plane}}{\\text{Area of plane}}$$",
        "In FCC, maximum $\\text{LD} = 1/(2R)$ occurs along $\\langle 110\\rangle$ and maximum $\\text{PD} = 1/(2\\sqrt{3}R^2)$ occurs on $\\{111\\}$ planes. In BCC, maximum $\\text{LD} = 1/(2R)$ occurs along $\\langle 111\\rangle$, and the densest plane is $\\{110\\}$ with $\\text{PD} = \\frac{3\\sqrt{2}}{16R^2}$.",
      ],
    },
    {
      id: "pm03-s5",
      heading: "3.5 X-Ray Diffraction (XRD) & Systematic Absences",
      body: [
        "X-rays have wavelengths $\\lambda \\approx 0.05\\text{–}0.25\\text{ nm}$ comparable to crystal interplanar spacings $d_{hkl}$. When monochromatic X-rays strike parallel $(hkl)$ planes at grazing angle $\\theta$, constructive interference occurs only when path difference $2d_{hkl}\\sin\\theta$ equals an integer number of wavelengths (**Bragg's Law**):",
        "$$n\\lambda = 2\\,d_{hkl}\\sin\\theta \\qquad \\text{or} \\qquad \\sin^2\\theta = \\frac{\\lambda^2}{4a^2}(h^2 + k^2 + l^2)$$",
        "Structure-factor cancellation (**selection rules**) forbids reflections from non-primitive lattices unless specific parity conditions hold:",
        "- **SC:** All $(hkl)$ allowed $\\Rightarrow N = h^2+k^2+l^2 = 1, 2, 3, 4, 5, 6, 8, \\dots$ ($N=7$ impossible).\n- **BCC:** $h+k+l = \\text{even}$ $\\Rightarrow N = 2, 4, 6, 8, 10, 12, 14, \\dots$ (ratios $1:2:3:4$, first two $\\sin^2\\theta_2/\\sin^2\\theta_1 = 2$).\n- **FCC:** $h, k, l$ **unmixed** (all even or all odd) $\\Rightarrow N = 3, 4, 8, 11, 12, 16, \\dots$ (first two $\\sin^2\\theta_2/\\sin^2\\theta_1 = 4/3 = 1.333$).",
      ],
      diagram: {
        id: "xrd-bragg",
        title: "Interactive Bragg XRD Peak & Lattice Indexing Explorer",
        source: "Callister §3.16 / V. Raghavan Ch. 3",
        caption:
          "Adjust wavelength and lattice parameter to inspect reflection angles $2\\theta$ and compare FCC ($3,4,8,11$) vs. BCC ($2,4,6,8$) $N$ sequences.",
      },
    },
  ],
  workedExamples: [
    {
      id: "pm03-ex1",
      title: "Identifying Bravais Lattice & Atomic Radius from Powder XRD Peaks",
      problem:
        "Powder X-ray diffraction of an unknown cubic metal using $\\text{Cu K}_\\alpha$ radiation ($\\lambda = 0.1542\\text{ nm}$) yields its first three diffraction peaks at $2\\theta = 44.50^\\circ,\\; 64.86^\\circ,$ and $82.12^\\circ$. Determine the Bravais lattice, Miller indices of the first peak, lattice parameter $a$, and atomic radius $R$.",
      steps: [
        "Halve each $2\\theta$ to get Bragg angle $\\theta$: $\\theta_1 = 22.25^\\circ,\\; \\theta_2 = 32.43^\\circ,\\; \\theta_3 = 41.06^\\circ$.",
        "Compute $\\sin^2\\theta$: $\\sin^2(22.25^\\circ) = 0.1434,\\; \\sin^2(32.43^\\circ) = 0.2876,\\; \\sin^2(41.06^\\circ) = 0.4314$.",
        "Take ratios normalized to peak 1: $0.1434/0.1434 = 1.000$; $0.2876/0.1434 = 2.006 \\approx 2$; $0.4314/0.1434 = 3.008 \\approx 3$.",
        "Ratio $1:2:3$ corresponds to $N = 2, 4, 6$ ($h+k+l = \\text{even}$), uniquely identifying **BCC** (first peak is $(110)$ with $N = 2$).",
        "Find $d_{110}$ and $a$: $d_{110} = \\frac{0.1542}{2\\sin(22.25^\\circ)} = 0.2036\\text{ nm}$, so $a = d_{110}\\sqrt{2} = 0.2879\\text{ nm}$.",
        "For BCC, $R = \\frac{\\sqrt{3}}{4}a = 0.433 \\times 0.2879 = 0.1247\\text{ nm}$ (close to $\\alpha$-Fe, $a \\approx 0.2866\\text{ nm}$).",
      ],
      answer: "BCC lattice, first reflection $(110)$, $a = 0.2879\\text{ nm}$, $R = 0.1247\\text{ nm}$.",
    },
    {
      id: "pm03-ex2",
      title: "Theoretical Density of FCC Copper",
      problem:
        "Copper has an FCC crystal structure, atomic radius $R = 0.1278\\text{ nm}$, and atomic mass $A_{\\text{Cu}} = 63.55\\text{ g/mol}$. Compute its theoretical density.",
      steps: [
        "For FCC, $n_{\\text{eff}} = 4$ and $a = 2\\sqrt{2}R = 2\\sqrt{2}(0.1278 \\times 10^{-7}\\text{ cm}) = 3.615 \\times 10^{-8}\\text{ cm}$.",
        "Unit cell volume: $V_C = a^3 = (3.615 \\times 10^{-8})^3 = 4.724 \\times 10^{-23}\\text{ cm}^3$.",
        "Theoretical density: $\\rho = \\frac{4 \\times 63.55}{4.724 \\times 10^{-23} \\times 6.022 \\times 10^{23}} = \\frac{254.2}{28.45} = 8.935\\text{ g/cm}^3$.",
      ],
      answer: "$\\rho = 8.94\\text{ g/cm}^3$ (matches experimental $8.96\\text{ g/cm}^3$).",
    },
  ],
  checkpoints: [
    {
      id: "pm03-q1",
      prompt: "Which sequence of $h^2+k^2+l^2$ values appears in the XRD pattern of an FCC crystal?",
      options: ["1, 2, 3, 4, 5, 6", "2, 4, 6, 8, 10, 12", "3, 4, 8, 11, 12, 16", "1, 3, 5, 7, 9, 11"],
      correctIndex: 2,
      explanation:
        "FCC allows only unmixed (all-even or all-odd) Miller indices: $(111)\\rightarrow 3$, $(200)\\rightarrow 4$, $(220)\\rightarrow 8$, $(311)\\rightarrow 11$, $(222)\\rightarrow 12$.",
    },
    {
      id: "pm03-q2",
      prompt: "What is the radius of the largest sphere that can fit into a tetrahedral interstitial site of an FCC metal with atomic radius $R$?",
      options: ["$0.155R$", "$0.225R$", "$0.414R$", "$0.732R$"],
      correctIndex: 1,
      explanation:
        "Tetrahedral coordination ($\\text{CN}=4$) gives $r/R = \\sqrt{3/2} - 1 = 0.225$, whereas octahedral coordination ($\\text{CN}=6$) gives $r/R = \\sqrt{2}-1 = 0.414$.",
    },
    {
      id: "pm03-q3",
      prompt: "Which crystallographic plane in BCC iron has the highest planar atomic density?",
      options: ["$(100)$", "$(110)$", "$(111)$", "$(211)$"],
      correctIndex: 1,
      explanation:
        "BCC crystals lack truly close-packed planes, but $\\{110\\}$ contains two $\\langle 111\\rangle$ close-packed directions and has the highest planar density.",
    },
  ],
};
