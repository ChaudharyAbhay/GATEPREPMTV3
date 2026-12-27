import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-08",
  number: 8,
  partLabel: "Part III · Materials Testing",
  title: "Tension, Torsion & Hardness Testing (Necking & Indentation)",
  subtitle:
    "Hollomon power-law flow curve (σ = K ε^n), Considère tensile instability criterion (ε_u = n), Bridgman triaxial neck correction, torsion τ = Tr/J, and Meyer/Vickers hardness H ≈ 3σ_y.",
  sourceRefs: ["George E. Dieter Ch. 9, Ch. 10 & Ch. 11 (§9-1–§11-10)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Hollomon Considere necking uniform strain Bridgman torsion hardness Meyer",
  sections: [
    {
      id: "me08-s1",
      heading: "8.1 Hollomon Flow Curve & Considère's Necking Criterion",
      body: [
        "Between yielding and necking, room-temperature plastic flow curves of most ductile metals follow **Hollomon's Power Law**:",
        "$$\\sigma_T = K\\, \\varepsilon_T^n$$",
        "where **$K$** is the **strength coefficient** ($\\sigma_T$ extrapolated to $\\varepsilon_T = 1$) and **$n$** is the **strain-hardening exponent** ($0.05$ cold-worked to $0.50$ annealed brass/304 SS).",
        "Exactly when does a uniformly stretching bar become unstable and start **necking**? As strain increases, **two opposing changes** battle inside force $P = \\sigma_T A$: area $A$ shrinks (softening geometrically, $dA < 0$) while dislocation tangling raises $\\sigma_T$ (hardening, $d\\sigma_T > 0$). Peak engineering load (**UTS**) arrives at $dP = A\\,d\\sigma_T + \\sigma_T\\,dA = 0$. Since volume constancy $A L = \\text{const}$ means $-dA/A = dL/L = d\\varepsilon_T$, setting $dP = 0$ derives **Considère's Criterion**:",
        "$$\\frac{d\\sigma_T}{d\\varepsilon_T} = \\sigma_T \\qquad \\xrightarrow{\\sigma_T = K\\varepsilon_T^n} \\qquad \\varepsilon_u = n$$",
        "Look at that breathtaking identity: **true uniform tensile strain at peak load equals the strain-hardening exponent $n$!** High-$n$ metals (annealed Cu, brass, austenitic stainless) stretch vastly further without necking!",
      ],
    },
    {
      id: "me08-s2",
      heading: "8.2 Strain-Rate Sensitivity (m), Torsion & Indentation Hardness",
      body: [
        "- **Strain-Rate Sensitivity ($m$):** At hot-working or superplastic temperatures, flow stress responds to deformation speed $\\dot{\\varepsilon}$ via $\\sigma = C\\,\\dot{\\varepsilon}^m$. Metals with **$m \\ge 0.4\\text{–}0.8$ (superplastic alloys)** resist necking to $1000\\%$ elongation because any incipient thin neck speeds up locally ($\\dot{\\varepsilon}$ jumps), stiffening the neck back out (**Hart's stability criterion**: $\\gamma + m \\ge 1$, or $\\varepsilon_u$ grows steeply with $m$)!\n- **Torsion Test (Dieter Ch. 10):** Twisting a solid shaft of radius $r$ and polar inertia $J = \\pi r^4 / 2$ avoids necking completely (reaching huge shear strains $\\gamma > 3$ for hot-workability testing!). Elastic shear $\\tau = T r / J$, whereas plastic Nadai shear at outer surface uses $3T/(2\\pi r^3)$ at zero hardening. Ductile shafts shear straight across perpendicular ($90^\\circ$) to the rod; **brittle** cast iron fails helicoidally along the **$45^\\circ$ principal tensile plane**!\n- **Hardness & Tabor Relation (Dieter Ch. 11):** Plastic indentation forces constrained compression beneath a blunt indenter (**Vickers/Brinell**), giving **Meyer hardness** $p_m = 4P/(\\pi d^2)$ and Tabor's classic conversion directly connecting hardness pressure to uniaxial flow stress at $\\sim 8\\%$ strain: **$H_V \\approx 3\\,\\sigma_y$** (with $H, \\sigma$ in identical MPa/kgf units; **Meyer exponent $n_M = m + 2$** reflects work-hardening capacity!).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me08-ex1",
      title: "Computing True & Engineering UTS Directly from Hollomon Constants K, n",
      problem:
        "An annealed stainless steel bar obeys $\\sigma_T = 1275\\,\\varepsilon_T^{0.45}\\text{ MPa}$. Calculate: **(a)** true uniform strain & true stress at necking, **(b)** engineering % elongation at peak load ($\\text{UE}$), and **(c)** engineering UTS.",
      steps: [
        "(a) By Considère's criterion, true uniform strain $\\varepsilon_u = n = 0.45$.",
        "True stress at necking: $\\sigma_{T,u} = 1275(0.45)^{0.45} = 1275(0.6980) = 890.0\\text{ MPa}$.",
        "(b) Engineering uniform strain $e_u = e^{\\varepsilon_u} - 1 = e^{0.45} - 1 = 1.5683 - 1 = 0.5683 = 56.8\\%$.",
        "(c) Engineering $\\text{UTS} = \\frac{\\sigma_{T,u}}{1 + e_u} = \\sigma_{T,u}\\,e^{-n} = 890.0 \\times e^{-0.45} = 567.5\\text{ MPa}$.",
      ],
      answer: "$\\varepsilon_u = 0.45,\\; \\sigma_{T,u} = 890\\text{ MPa},\\; e_u = 56.8\\%,\\; \\text{UTS} = 567.5\\text{ MPa}$.",
    },
    {
      id: "me08-ex2",
      title: "Bridgman Correction & Brittle vs. Ductile Torsion Fracture",
      problem:
        "Why does twisting a cylindrical gray cast iron bar produce a **$45^\\circ$ spiral helix fracture**, whereas twisting mild steel produces a **flat transverse $90^\\circ$ shear cut**?",
      steps: [
        "Pure torsion ($\\tau_{xy}$) generates Mohr's circle centered at zero with principal stresses $\\sigma_1 = +\\tau$ at $45^\\circ$, $\\sigma_2 = 0$, $\\sigma_3 = -\\tau$ at $135^\\circ$.",
        "Ductile mild steel fails when **maximum shear stress $\\tau_{\\max} = \\tau$** (acting on horizontal $0^\\circ/90^\\circ$ cross-sections!) hits shear fracture stress.",
        "Brittle cast iron resists shear better than tensile cleavage ($\\sigma_f \\ll \\tau_f$), so cracks snap strictly perpendicular to $\\sigma_1$ along a **$45^\\circ$ helical surface**!",
      ],
      answer: "Brittle torsion breaks along the $45^\\circ$ max principal tension ($\\sigma_1$) helix; ductile torsion shears flat at $90^\\circ$ ($\\tau_{\\max}$).",
    },
  ],
  checkpoints: [
    {
      id: "me08-q1",
      prompt: "If a tensile specimen following Hollomon's law $\\sigma_T = K\\varepsilon_T^n$ reaches maximum engineering load (necking initiation) at $e_u = 0.221$, what is its strain-hardening exponent $n$?",
      options: ["$0.18$", "$0.20$", "$0.221$", "$0.25$"],
      correctIndex: 1,
      explanation: "$n = \\varepsilon_u = \\ln(1 + e_u) = \\ln(1.221) = 0.20$.",
    },
    {
      id: "me08-q2",
      prompt: "Why does **Bridgman's neck correction** reduce measured average axial stress $\\sigma_{\\text{avg}} = P/A_{\\text{min}}$ inside a deep tensile neck?",
      options: [
        "Friction at grips heats the specimen",
        "The curved neck geometry induces positive radial & hoop **hydrostatic tension**, raising axial load needed to reach von Mises yield stress $\\bar{\\sigma}$",
        "Elastic modulus rises inside the neck",
        "Cross-sectional area expands during necking",
      ],
      correctIndex: 1,
      explanation: "Curved neck radius $R$ creates triaxial tension; Bridgman divides $\\sigma_{\\text{avg}}$ by $(1 + 2R/a)\\ln(1 + a/2R) > 1$ to extract true flow stress.",
    },
    {
      id: "me08-q3",
      prompt: "According to Tabor's slip-line plasticity relation, the Vickers diamond pyramid hardness $H_V$ (in $\\text{MPa}$) of a non-strain-hardening metal is approximately:",
      options: ["$0.5\\,\\sigma_y$", "$1.0\\,\\sigma_y$", "$3.0\\,\\sigma_y$", "$6.0\\,\\sigma_y$"],
      correctIndex: 2,
      explanation: "Triaxial compression constraint under a flat/pyramidal punch raises indentation pressure to $H \\approx 2.8\\text{–}3.0\\,\\sigma_y$.",
    },
  ],
};
