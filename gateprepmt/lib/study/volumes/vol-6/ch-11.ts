import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-11",
  number: 11,
  partLabel: "Part IV · Plastic Forming",
  title: "General Fundamentals of Metalworking",
  subtitle:
    "Classification of primary & secondary forming, flow-stress sensitivity to T and strain rate ε̇, Coulomb vs. sticking friction, work of deformation (ideal + friction + redundant), and slab method.",
  sourceRefs: ["George E. Dieter Ch. 17 (§17-1–§17-9)"],
  estimatedMins: 24,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "metalworking redundant work slab method sticking friction strain rate hot cold forming",
  sections: [
    {
      id: "me11-s1",
      heading: "11.1 Temperature, Strain Rate & Mean Flow Stress",
      body: [
        "In **Part Four (Plastic Forming of Metals)**, Dieter applies plasticity directly to shaping ingots and strips. Two decisive process knobs govern every mill pass:",
        "- **Working Temperature ($T / T_m$):** **Cold working ($< 0.3\\,T_m$)** delivers smooth surface finish, tight tolerances, and high work-hardened strength ($\\sigma = K\\varepsilon^n$); **Hot working ($> 0.6\\,T_m$)** activates dynamic recrystallization so flow stress drops dramatically and almost unlimited strain is possible; **Warm working ($0.3\\text{–}0.5\\,T_m$)** compromises scale reduction with lower press loads.\n- **True Mean Flow Stress ($\\bar{\\sigma}_0$) for Cold Passes:** Integrating Hollomon's curve from $0$ to total pass strain $\\varepsilon_1$ yields exact average flow resistance:",
        "$$\\bar{\\sigma}_0 = \\frac{1}{\\varepsilon_1}\\int_0^{\\varepsilon_1} K\\varepsilon^n\\,d\\varepsilon = \\frac{K\\, \\varepsilon_1^n}{n + 1}$$",
        "At hot-working temperatures, $n \\approx 0$ while strain-rate sensitivity $m$ controls force via $\\sigma = C\\,\\dot{\\varepsilon}^m$.",
      ],
    },
    {
      id: "me11-s2",
      heading: "11.2 Total Work of Plastic Deformation & Die Friction Models",
      body: [
        "Real press motors draw significantly *more* work per unit volume than ideal homogeneous compression $u_{\\text{ideal}} = \\bar{\\sigma}_0\\,\\varepsilon$! Total forming energy sums **three terms**:",
        "$$u_{\\text{total}} = u_{\\text{ideal}} + u_{\\text{friction}} + u_{\\text{redundant}}, \\qquad \\eta_{\\text{form}} = \\frac{u_{\\text{ideal}}}{u_{\\text{total}}} \\approx 0.3\\text{–}0.8$$",
        "- **$u_{\\text{friction}}$:** Sliding shear along workpiece–die interfaces, modeled either by **Coulomb Friction ($\\tau_i = \\mu p$)** (lubricated cold rolling/drawing; note $\\mu p$ is physically capped once shear reaches material's own shear yield $k = \\sigma_0/\\sqrt{3}$!) or **Tresca Sticking/Shear Factor ($\\tau_i = m\\, k$, $0 \\le m \\le 1$)** for unlubricated hot forging ($m = 1 \\implies$ subsurface shears rather than skin sliding!).\n- **$u_{\\text{redundant}}$:** Internal inhomogeneous shear distortion not contributing to final net shape change (noticeable at small $\\Delta = h/L$ or wide extrusion/drawing die angles!).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me11-ex1",
      title: "Ideal Forming Work & Motor Power with Strain Hardening",
      problem:
        "A cold-forming alloy ($K = 550\\text{ MPa},\\; n = 0.22$) is deformed homogeneously to true strain $\\varepsilon_1 = 0.50$ at process efficiency $\\eta = 65\\%$. Compute mean flow stress $\\bar{\\sigma}_0$, ideal work per unit volume $u_{\\text{ideal}}$, and actual total energy input $u_{\\text{total}}$ ($\\text{MJ/m}^3$).",
      steps: [
        "Mean flow stress: $\\bar{\\sigma}_0 = \\frac{K\\varepsilon_1^n}{n + 1} = \\frac{550(0.50)^{0.22}}{1.22} = \\frac{550(0.8586)}{1.22} = 387.1\\text{ MPa}$.",
        "Ideal work per $\\text{m}^3$: $u_{\\text{ideal}} = \\bar{\\sigma}_0\\,\\varepsilon_1 = 387.1 \\times 0.50 = 193.5\\text{ MJ/m}^3$.",
        "Actual total energy including friction + redundant shear: $u_{\\text{total}} = 193.5 / 0.65 = 297.8\\text{ MJ/m}^3$.",
      ],
      answer: "$\\bar{\\sigma}_0 = 387\\text{ MPa}$, $u_{\\text{ideal}} = 193.5\\text{ MJ/m}^3$, actual $u_{\\text{total}} = 298\\text{ MJ/m}^3$.",
    },
    {
      id: "me11-ex2",
      title: "Why Coulomb Friction Must Cap at Sticking Limit τ_i = k",
      problem:
        "During open-die hot forging of steel ($\\sigma_0 = 120\\text{ MPa}$) without lubricant ($\\mu = 0.5$), normal die pressure peaks at $p = 300\\text{ MPa}$. Explain why interfacial shear stress $\\tau_i$ is NOT $150\\text{ MPa}$.",
      steps: [
        "Naively applying Coulomb friction gives $\\mu p = 0.5 \\times 300 = 150\\text{ MPa}$.",
        "However, by von Mises plasticity, the steel cannot sustain shear above its own shear yield $k = \\sigma_0 / \\sqrt{3} = 120 / 1.732 = 69.3\\text{ MPa}$!",
        "Therefore once $\\mu p \\ge k$, skin atoms **stick** to the die and deformation occurs purely by subsurface internal shear at $\\tau_i = k = 69.3\\text{ MPa}$ (**sticking friction**).",
      ],
      answer: "Interfacial shear caps at $k = \\sigma_0/\\sqrt{3} = 69.3\\text{ MPa}$ (sticking friction regime).",
    },
  ],
  checkpoints: [
    {
      id: "me11-q1",
      prompt: "In hot working of metals ($T > 0.6\\,T_m$), why is strain-rate sensitivity $m$ far more important than strain-hardening exponent $n$?",
      options: [
        "Metals don't conduct heat when hot",
        "Dynamic recrystallization rapidly annihilates dislocations ($n \\approx 0$), leaving viscous climb rate $\\dot{\\varepsilon}^m$ governing flow stress",
        "Elastic modulus rises above $500\\text{ GPa}$",
        "Friction drops identically to zero",
      ],
      correctIndex: 1,
      explanation: "Recrystallization keeps strain hardening nearly flat ($n \\approx 0$), while thermal recovery competes directly against strain rate $\\dot{\\varepsilon}$.",
    },
    {
      id: "me11-q2",
      prompt: "Under what condition does **redundant work** become a major fraction of total metalworking energy?",
      options: [
        "Frictionless uniform stretching",
        "Severe internal shear distortion (e.g., wide die half-angles $\\alpha$ in drawing/extrusion or small thickness-to-contact $h/L$ zones)",
        "Pure hydrostatic compression",
        "Zero plastic strain",
      ],
      correctIndex: 1,
      explanation: "Steep die angles force metal particles to shear sharply in direction even though net cross-sectional reduction is modest.",
    },
    {
      id: "me11-q3",
      prompt: "Which friction law sets constant interfacial shear stress $\\tau_i = m\\,k$ independent of local die pressure $p$?",
      options: [
        "Coulomb dry friction",
        "Tresca / constant shear-factor friction law",
        "Newton's cooling law",
        "Rayleigh law",
      ],
      correctIndex: 1,
      explanation: "Factor $m\\in[0,1]$ scales directly with material shear yield $k = \\sigma_0/\\sqrt{3}$, ideal for bulk hot forming at high $p$.",
    },
  ],
};
