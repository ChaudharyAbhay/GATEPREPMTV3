import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-02",
  number: 2,
  partLabel: "Part I · Mechanical Fundamentals",
  title: "Elastic Stress–Strain Relations & 2D/3D Mohr's Circle",
  subtitle:
    "The 3D Cauchy stress tensor (9 → 6 components), plane stress transformation & Mohr's circle, 3D principal invariants, generalized Hooke's law, hydrostatic vs. deviatoric stress, and strain energy.",
  sourceRefs: ["George E. Dieter Ch. 2 (§2-1–§2-15)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Mohr circle principal stress deviatoric hydrostatic strain energy Hooke",
  sections: [
    {
      id: "me02-s1",
      heading: "2.1 Stress Tensor, Plane Stress & Mohr's Circle",
      body: [
        "At any interior point, complete knowledge of traction on every possible cut plane requires specifying $3$ normal stresses ($\\sigma_x, \\sigma_y, \\sigma_z$) and $6$ shear stresses ($\\tau_{xy}=\\tau_{yx},\\; \\tau_{yz}=\\tau_{zy},\\; \\tau_{xz}=\\tau_{zx}$ by rotational moment balance $\\sum M = 0$!). Thus **6 independent components** define the symmetric $3\\times 3$ **stress tensor**.",
        "For **2D Plane Stress** ($\\sigma_z = \\tau_{xz} = \\tau_{yz} = 0$, e.g., thin rolled sheet), rotating coordinates by angle $\\theta$ traces a circle in $(\\sigma, \\tau)$ coordinates (**Mohr's Circle**) centered at average stress $\\sigma_{\\text{avg}} = \\frac{\\sigma_x + \\sigma_y}{2}$ with radius $R$:",
        "$$\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}, \\qquad \\tau_{\\max} = R = \\frac{\\sigma_1 - \\sigma_2}{2} \\;(\\text{2D}) \\text{ or } \\frac{\\sigma_1 - \\sigma_3}{2} \\;(\\text{3D!})$$",
        "*Watch that classic 3D Mohr trap!* In uniaxial tension ($\\sigma_1 = \\sigma_0,\\; \\sigma_2 = \\sigma_3 = 0$), 2D circle gives $\\tau_{\\max} = \\sigma_0/2$; in equal **biaxial tension** ($\\sigma_1 = \\sigma_2 = \\sigma_0,\\; \\sigma_3 = 0$), the *in-plane* 2D Mohr circle shrinks to a single point ($\\tau_{xy}=0$), yet **3D maximum shear stress** across $45^\\circ$ out-of-plane through-thickness is still **$\\tau_{\\max, 3\\text{D}} = (\\sigma_1 - \\sigma_3)/2 = \\sigma_0 / 2$**!",
      ],
      diagram: {
        id: "mohr-yield",
        title: "Interactive 2D/3D Mohr's Circle & Yield Locus Explorer",
        source: "Dieter Ch. 2 & Ch. 3",
        caption:
          "Adjust $(\\sigma_x, \\sigma_y, \\tau_{xy})$ to trace principal stresses $\\sigma_1, \\sigma_2, \\sigma_3$, maximum shear $\\tau_{\\max}$, and plot the state directly inside Tresca vs. von Mises envelopes.",
      },
    },
    {
      id: "me02-s2",
      heading: "2.2 Generalized Hooke's Law, Hydrostatic vs. Deviatoric Stress",
      body: [
        "In 3D linear elasticity, each strain component combines Poisson contraction from the two transverse directions alongside direct stretch (**Generalized Hooke's Law**):",
        "$$\\varepsilon_x = \\frac{1}{E}\\left[\\sigma_x - \\nu(\\sigma_y + \\sigma_z)\\right], \\qquad \\Delta_{\\text{vol}} = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\frac{1 - 2\\nu}{E}(\\sigma_x + \\sigma_y + \\sigma_z) = \\frac{3\\sigma_m}{K}$$",
        "**Crucial Plasticity Split:** Every stress state splits cleanly into two parts:\n1. **Hydrostatic (Spherical) Stress $\\sigma_m = \\frac{\\sigma_1 + \\sigma_2 + \\sigma_3}{3}$:** Changes **volume** cleanly, yet induces **ZERO plastic dislocation slip** in metals (Bridgman's pressure experiments confirmed massive hydrostatic pressure doesn't yield metals!).\n2. **Deviatoric Stress ($\\sigma_i' = \\sigma_i - \\sigma_m$):** Changes **shape** (distortional shear energy $U_d$) and drives **all plastic flow**!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me02-ex1",
      title: "Principal Stresses & Max 3D Shear Under Combined Tension + Torsion",
      problem:
        "A drive shaft surface experiences $\\sigma_x = +120\\text{ MPa}$, $\\sigma_y = 0$, and torsional shear $\\tau_{xy} = +80\\text{ MPa}$ ($\\sigma_z = 0$). Find principal stresses $\\sigma_1, \\sigma_2, \\sigma_3$ and absolute maximum shear stress $\\tau_{\\max}$.",
      steps: [
        "Center of Mohr's circle: $C = \\frac{120 + 0}{2} = 60\\text{ MPa}$.",
        "Radius: $R = \\sqrt{\\left(\\frac{120 - 0}{2}\\right)^2 + 80^2} = \\sqrt{60^2 + 80^2} = 100\\text{ MPa}$.",
        "In-plane principals: $\\sigma_1 = 60 + 100 = +160\\text{ MPa}$; $\\sigma_2 = 60 - 100 = -40\\text{ MPa}$; out-of-plane principal $\\sigma_3 = 0$.",
        "Order $\\sigma_1 \\ge \\sigma_3 \\ge \\sigma_2$: largest overall shear diameter spans $+160$ to $-40 \\implies \\tau_{\\max} = \\frac{160 - (-40)}{2} = 100\\text{ MPa}$.",
      ],
      answer: "$\\sigma_1 = +160\\text{ MPa},\\; \\sigma_2 = 0,\\; \\sigma_3 = -40\\text{ MPa}$; $\\tau_{\\max} = 100\\text{ MPa}$.",
    },
    {
      id: "me02-ex2",
      title: "Extracting Hydrostatic & Deviatoric Stress Components",
      problem:
        "A rolled plate experiences triaxial stress $(\\sigma_1, \\sigma_2, \\sigma_3) = (300, 150, -60)\\text{ MPa}$. Decompose it into spherical mean stress $\\sigma_m$ and principal deviatoric components $(\\sigma_1', \\sigma_2', \\sigma_3')$.",
      steps: [
        "Compute hydrostatic mean stress: $\\sigma_m = \\frac{300 + 150 - 60}{3} = \\frac{390}{3} = +130\\text{ MPa}$.",
        "Subtract $\\sigma_m$ from each component: $\\sigma_1' = 300 - 130 = +170\\text{ MPa}$, $\\sigma_2' = 150 - 130 = +20\\text{ MPa}$, $\\sigma_3' = -60 - 130 = -190\\text{ MPa}$.",
        "Check trace invariant: $170 + 20 - 190 = 0$ identically!",
      ],
      answer: "$\\sigma_m = +130\\text{ MPa}$; deviatorics $(+170, +20, -190)\\text{ MPa}$.",
    },
  ],
  checkpoints: [
    {
      id: "me02-q1",
      prompt: "For a thin sheet subjected to equal **biaxial tension** ($\\sigma_1 = \\sigma_2 = +200\\text{ MPa},\\; \\sigma_3 = 0$), what is the true 3D absolute maximum shear stress $\\tau_{\\max}$?",
      options: ["$0\\text{ MPa}$", "$50\\text{ MPa}$", "$100\\text{ MPa}$", "$200\\text{ MPa}$"],
      correctIndex: 2,
      explanation:
        "In 3D Mohr construction, $\\tau_{\\max} = (\\sigma_{\\max} - \\sigma_{\\min})/2 = (200 - 0)/2 = 100\\text{ MPa}$ (acting at $45^\\circ$ through the plate thickness!).",
    },
    {
      id: "me02-q2",
      prompt: "Why does adding uniform external hydrostatic fluid pressure ($-P, -P, -P$) fail to cause plastic yielding in a ductile steel rod?",
      options: [
        "Young's modulus doubles under water",
        "Hydrostatic stress produces **zero deviatoric shear** ($\\sigma_1' = \\sigma_2' = \\sigma_3' = 0$); plastic slip requires resolved shear stress",
        "Poisson's ratio becomes negative",
        "Dislocations freeze immobile under pressure",
      ],
      correctIndex: 1,
      explanation: "Pure hydrostatic compression adds $0$ to $\\tau_{\\max}$ and $J_2$, though pressure does suppress cavitation/ductile void growth!",
    },
    {
      id: "me02-q3",
      prompt: "What happens to the volumetric strain $\\Delta_{\\text{vol}}$ when $\\nu = 0.5$?",
      options: ["Equals $3\\sigma_m/E$", "Identically equals zero (incompressible)", "Negatively infinite", "Doubles"],
      correctIndex: 1,
      explanation: "$\\Delta_{\\text{vol}} = \\frac{1 - 2\\nu}{E}(\\sigma_1 + \\sigma_2 + \\sigma_3) = 0$ at $\\nu = 0.5$.",
    },
  ],
};
