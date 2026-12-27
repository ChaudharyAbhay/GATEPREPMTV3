import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-08",
  number: 8,
  title: "Failure: Fracture, Fatigue & Creep Fundamentals",
  subtitle:
    "Ductile cup-and-cone vs. cleavage fracture, Griffith & LEFM stress intensity K_Ic, DBTT impact transitions, S–N fatigue & Paris law, and creep stages.",
  sourceRefs: [
    "Callister Ch. 8 (§8.1–§8.15)",
    "Askeland Essentials Ch. 7",
    "V. Raghavan Ch. 12",
  ],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "fracture toughness K_Ic fatigue creep DBTT",
  sections: [
    {
      id: "pm08-s1",
      heading: "8.1 Ductile vs. Brittle Fracture & Stress Concentration",
      body: [
        "Engineering structures fail mechanically via **fracture** (overload), **fatigue** (cyclic loading), or **creep** (sustained load at $T > 0.4\\,T_m$). At the microstructural level, fracture follows two opposite paths:",
        "- **Ductile Fracture:** Extensive plastic deformation precedes separation. In a smooth bar, necking creates triaxial tension in the center where microvoids nucleate at inclusions, grow, and coalesce into a fibrous central cavity surrounded by a $45^\\circ$ shear lip (**cup-and-cone**).\n- **Brittle Fracture:** Minimal plasticity; cracks run catastrophically near the speed of sound either **transgranularly** along low-index cleavage planes (e.g., $\\{100\\}$ in BCC Fe) producing shiny river-line facets, or **intergranularly** along embrittled grain boundaries.",
        "Why do tiny surface scratches slash measured fracture strength to a fraction of bond strength? Inglis proved that an elliptical crack of half-length $a$ and tip radius $\\rho_t$ amplifies far-field tensile stress $\\sigma_0$ at its tip:",
        "$$\\sigma_m = 2\\sigma_0\\left(\\frac{a}{\\rho_t}\\right)^{1/2} = K_t\\,\\sigma_0$$",
      ],
    },
    {
      id: "pm08-s2",
      heading: "8.2 Griffith Energy Balance & Linear Elastic Fracture Mechanics (LEFM)",
      body: [
        "Because an atomically sharp crack ($\\rho_t \\to 0$) yields an infinite theoretical tip stress in linear elasticity, **A. A. Griffith** framed crack growth thermodynamically: a crack propagates spontaneously only if the **elastic strain energy released** by extending the crack exceeds the **surface energy** needed to create two new fracture faces. For a central through-crack of length $2a$ in an infinite plate:",
        "$$\\sigma_f = \\sqrt{\\frac{2E\\gamma_s}{\\pi a}} \\;\\text{(plane stress)}, \\qquad \\sigma_f = \\sqrt{\\frac{2E\\gamma_s}{\\pi(1 - \\nu^2)a}} \\;\\text{(plane strain)}$$",
        "**Irwin & Orowan** extended Griffith to metals by replacing $\\gamma_s$ with $(\\gamma_s + \\gamma_p)$—including plastic zone work near the crack tip—and defined the **stress intensity factor ($K$)** characterizing the singular stress field ahead of any crack:",
        "$$K = Y\\,\\sigma\\sqrt{\\pi a}$$",
        "where $Y$ is a dimensionless geometry factor ($Y = 1$ for an infinite center crack, $Y \\approx 1.12$ for an edge crack). Brittle fracture occurs when $K$ reaches the **plane-strain fracture toughness ($K_{Ic}$)** (valid when thickness $B \\ge 2.5\\left(K_{Ic}/\\sigma_y\\right)^2$). Notice the fundamental trade-off: raising $\\sigma_y$ shrinks $K_{Ic}$, demanding smaller non-destructive inspection flaw limits $a_c$.",
      ],
    },
    {
      id: "pm08-s3",
      heading: "8.3 Charpy Impact Testing & Ductile-to-Brittle Transition (DBTT)",
      body: [
        "Charpy V-notch impact tests measure absorbed fracture energy vs. temperature. **FCC metals** (Al, Cu, austenitic stainless steel) remain ductile even at liquid-helium temperatures because their low Peierls stress keeps yield stress below cleavage stress. By contrast, **BCC metals** (ferritic steels, W, Mo) show a steep S-shaped drop in impact energy as temperature falls below the **DBTT** because lattice friction rises rapidly upon cooling.",
      ],
    },
    {
      id: "pm08-s4",
      heading: "8.4 Cyclic Fatigue & High-Temperature Creep Overview",
      body: [
        "**Fatigue** occurs under fluctuating stresses well below $\\sigma_y$ (up to $90\\%$ of service mechanical failures). Mean stress $\\sigma_m = (\\sigma_{\\max}+\\sigma_{\\min})/2$, stress amplitude $\\sigma_a = (\\sigma_{\\max}-\\sigma_{\\min})/2$, and stress ratio $R = \\sigma_{\\min}/\\sigma_{\\max}$ define the cycle.",
        "- Ferrous and Ti alloys display an **endurance (fatigue) limit** below which $S\\text{–}N$ life is effectively infinite, whereas Al and Cu alloys weaken continuously with cycles.\n- Under LEFM, subcritical fatigue crack growth per cycle ($da/dN$) obeys the **Paris Law**: $\\frac{da}{dN} = C(\\Delta K)^m$, where $\\Delta K = Y\\Delta\\sigma\\sqrt{\\pi a}$.",
        "**Creep** is slow time-dependent plastic strain under constant load above $\\sim 0.4\\,T_m\\text{ (K)}$. A classical creep curve progresses through **Primary** (work-hardening deceleration), **Secondary/Steady-State** ($\\dot{\\varepsilon}_s = A\\sigma^n\\exp(-Q_c/RT)$, balance of hardening and thermal recovery), and **Tertiary** (void coalescence, necking, rupture).",
      ],
      diagram: {
        id: "fracture-paris-creep",
        title: "Interactive LEFM Fracture, Paris Crack Growth & Creep Explorer",
        source: "Callister Ch. 8 / Dieter Ch. 7, 12, 13",
        caption:
          "Compare critical crack length $a_c$ from $K_{Ic} = Y\\sigma\\sqrt{\\pi a}$, Paris Stage-II crack growth rate, and steady-state creep slope.",
      },
    },
  ],
  workedExamples: [
    {
      id: "pm08-ex1",
      title: "Critical Edge Crack Size via LEFM (K_Ic)",
      problem:
        "A high-strength maraging steel plate has $K_{Ic} = 55\\text{ MPa}\\sqrt{\\text{m}}$, $\\sigma_y = 1450\\text{ MPa}$, and carries a design tensile stress of $600\\text{ MPa}$. Assuming an edge crack geometry factor $Y = 1.12$, calculate the largest permissible surface crack depth $a_c$ and check whether $25\\text{ mm}$ plate thickness ensures plane-strain conditions.",
      steps: [
        "Set $K_{Ic} = Y\\sigma\\sqrt{\\pi a_c}$ and solve for $a_c$:",
        "$$a_c = \\frac{1}{\\pi}\\left(\\frac{K_{Ic}}{Y\\sigma}\\right)^2 = \\frac{1}{\\pi}\\left(\\frac{55}{1.12 \\times 600}\\right)^2 = \\frac{(0.08185)^2}{\\pi} = 2.13 \\times 10^{-3}\\text{ m} = 2.13\\text{ mm}$$",
        "Check plane-strain thickness criterion: $B_{\\min} = 2.5(K_{Ic}/\\sigma_y)^2 = 2.5(55/1450)^2 = 3.60 \\times 10^{-3}\\text{ m} = 3.60\\text{ mm}$.",
        "Since actual thickness $B = 25\\text{ mm} \\gg 3.60\\text{ mm}$, strict plane-strain LEFM applies.",
      ],
      answer: "Maximum tolerable surface crack $a_c = 2.13\\text{ mm}$; $25\\text{ mm}$ satisfies plane strain ($B_{\\min} = 3.6\\text{ mm}$).",
    },
    {
      id: "pm08-ex2",
      title: "Integrating Paris Law to Estimate Fatigue Life",
      problem:
        "A wide plate ($Y = 1.0$) with an initial internal crack $2a_0 = 2.0\\text{ mm}$ cycles under $\\Delta\\sigma = 160\\text{ MPa}$ until reaching critical fracture half-length $a_f = 16.0\\text{ mm}$. Given Paris constants $C = 5.0 \\times 10^{-12}$ (for $\\Delta K$ in $\\text{MPa}\\sqrt{\\text{m}}$, $da/dN$ in $\\text{m/cycle}$) and $m = 3$, compute the cycles to failure $N_f$.",
      steps: [
        "Identify $a_0 = 1.0\\text{ mm} = 0.001\\text{ m}$ and $a_f = 0.016\\text{ m}$.",
        "Separate variables in $\\frac{da}{dN} = C(Y\\Delta\\sigma\\sqrt{\\pi})^m a^{m/2}$ and integrate for $m = 3 \\neq 2$:",
        "$$N_f = \\frac{1}{C(Y\\Delta\\sigma\\sqrt{\\pi})^3} \\int_{a_0}^{a_f} a^{-3/2}\\,da = \\frac{2\\left(a_0^{-1/2} - a_f^{-1/2}\\right)}{C(Y\\Delta\\sigma\\sqrt{\\pi})^3}$$",
        "Evaluate $Y\\Delta\\sigma\\sqrt{\\pi} = 160\\sqrt{\\pi} = 283.59$; cubed $= 2.281 \\times 10^7$. Multiply by $C$: $5 \\times 10^{-12} \\times 2.281 \\times 10^7 = 1.140 \\times 10^{-4}$.",
        "Evaluate bracket: $2(0.001^{-0.5} - 0.016^{-0.5}) = 2(31.623 - 7.906) = 47.43$.",
        "Divide: $N_f = 47.43 / (1.140 \\times 10^{-4}) = 4.16 \\times 10^5\\text{ cycles}$.",
      ],
      answer: "$N_f \\approx 4.16 \\times 10^5\\text{ cycles}$.",
    },
  ],
  checkpoints: [
    {
      id: "pm08-q1",
      prompt: "Why do austenitic ($\\gamma$-FCC) stainless steels show no sharp Ductile-to-Brittle Transition Temperature (DBTT) in Charpy tests?",
      options: [
        "Nickel dissolves carbides completely",
        "FCC Peierls–Nabarro lattice resistance is small and stays below cleavage stress even near $0\\text{ K}$",
        "Austenite has zero stacking-fault energy",
        "Cr-oxide passivates the notch tip during impact",
      ],
      correctIndex: 1,
      explanation:
        "In FCC crystals, yield stress increases very mildly upon cooling because Peierls stress is low, so plastic blunting wins over brittle cleavage down to cryogenic temperatures.",
    },
    {
      id: "pm08-q2",
      prompt: "According to $K_{Ic} = Y\\sigma\\sqrt{\\pi a_c}$, doubling the service stress $\\sigma$ at fixed $K_{Ic}$ reduces the critical flaw size $a_c$ by a factor of:",
      options: ["$2$", "$\\sqrt{2}$", "$4$", "$8$"],
      correctIndex: 2,
      explanation:
        "Because $a_c \\propto 1/\\sigma^2$, doubling applied stress shrinks critical tolerable crack length to $1/4$ of its original value.",
    },
    {
      id: "pm08-q3",
      prompt: "Steady-state (Stage II) creep rate reflects a dynamic equilibrium between:",
      options: [
        "Elastic modulus decay and grain boundary sliding",
        "Strain hardening and thermally activated recovery/climb",
        "Martensite formation and tempering",
        "Primary void nucleation and surface oxidation",
      ],
      correctIndex: 1,
      explanation:
        "In secondary creep, dislocation multiplication (hardening) balances thermally activated dislocation climb and annihilation (softening), producing constant strain rate $\\dot{\\varepsilon}_s$.",
    },
  ],
};
