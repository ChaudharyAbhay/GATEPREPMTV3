import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-16",
  number: 16,
  partLabel: "Manufacturing Supplement",
  title: "Casting, Foundry Gating & Welding Metallurgy",
  subtitle:
    "Sprue taper & aspiration elimination, Reynolds pouring gating, Chvorinov solidification time t_s = C_m(V/A)² & riser modulus rule, arc-welding heat input, Rosenthal HAZ, CE & NDT.",
  sourceRefs: [
    "Askeland Essentials Ch. 9",
    "Porter & Easterling Ch. 4",
    "Callister Ch. 11",
  ],
  estimatedMins: 28,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "Chvorinov riser sprue gating welding heat input Rosenthal HAZ carbon equivalent NDT",
  sections: [
    {
      id: "me16-s1",
      heading: "16.1 Liquid Metal Gating & Chvorinov's Solidification Time Rule",
      body: [
        "Clean casting starts with quiet, non-turbulent mold filling and ends with **directional solidification** feeding volumetric shrinkage straight back into a feeder **riser**:",
        "- **Vertical Sprue Taper (Zero Air Aspiration):** As liquid metal free-falls down vertical sprue height $h$, gravity accelerates velocity $v = \\sqrt{2gh}$! By **Continuity ($Q = A_1 v_1 = A_2 v_2$)**, cross-sectional sprue area MUST shrink parabolically downward (**$A_2 / A_1 = \\sqrt{h_1 / h_2}$**); a straight vertical cylindrical sprue pulls negative vacuum pressure mid-height, sucking mold air through permeable sand and oxidizing slag inclusions!\n- **Chvorinov's Rule & Riser Sizing:** Total freezing time $t_s$ of a casting losing heat through mold wall depends on **Volume-to-Cooling-Surface Area ratio ($V / A$, Casting Modulus $M_c$)**:",
        "$$t_s = C_m\\left(\\frac{V}{A}\\right)^n \\qquad (n = 2\\text{ classically})$$",
        "To prevent center shrinkage porosity, the **riser must freeze LAST ($t_{\\text{riser}} > t_{\\text{casting}} \\implies (V/A)_{\\text{riser}} > (V/A)_{\\text{casting}}$)**! Among common shapes at fixed volume, a **sphere** maximizes $V/A$ ($R/3$), followed closely by a short **cylinder ($H = D$, giving $V/A = D/6$)** with an open top insulator.",
      ],
      diagram: {
        id: "chvorinov-supercooling",
        title: "Interactive Chvorinov Riser Modulus & Casting Freezing Lab",
        source: "Askeland Ch. 9 / Porter & Easterling Ch. 4",
        caption:
          "Compare solidification times $t_s = C_m(V/A)^2$ for plate, cylinder ($H=D$), cube, and sphere castings/risers to verify directional feeding.",
      },
    },
    {
      id: "me16-s2",
      heading: "16.2 Welding Metallurgy: Heat Input, Weld Zones & Carbon Equivalent",
      body: [
        "Fusion welding melts a localized mini-ingot between solid plates acting as intense heat sinks:",
        "- **Net Linear Heat Input ($H_{\\text{net}}$):** With arc voltage $V$, current $I$, welding speed $v$, and thermal transfer efficiency $\\eta$ ($\\sim 0.85$ SAW, $0.75$ SMAW, $0.65$ TIG): **$H_{\\text{net}} = \\eta\\frac{V\\, I}{v}$** ($\\text{J/mm}$).\n- **Three Structural Zones:** **(1) Fusion Zone (FZ)** grows **epitaxially** from partially melted base grains inward toward the moving thermal centerline; **(2) Heat-Affected Zone (HAZ)** stays solid yet undergoes recrystallization, grain growth (Coarse-Grained HAZ adjacent to fusion line—prime site for martensite & **cold hydrogen cracking**!), or sensitization; **(3) Unaffected Base Metal**.\n- **Weldability & Carbon Equivalent ($\\text{CE}$):** IIW predicts HAZ hard martensite cold-cracking risk via:",
        "$$\\text{CE} = \\text{C} + \\frac{\\text{Mn}}{6} + \\frac{\\text{Cr} + \\text{Mo} + \\text{V}}{5} + \\frac{\\text{Ni} + \\text{Cu}}{15}$$",
        "Whenever **$\\text{CE} > 0.45\\%$**, **preheating** plates + **low-hydrogen basic electrodes** + higher heat input slows cooling rate across $800\\to 500\\,^\\circ\\text{C}$ ($\\Delta t_{8/5}$), keeping brittle untempered martensite out!",
        "- **Non-Destructive Testing (NDT) Quick Pairing:** **Dye Penetrant (PT)** $\\to$ open surface cracks on non-porous metals; **Magnetic Particle (MT)** $\\to$ surface + near-subsurface flaws in ferromagnetic steels ONLY; **Ultrasonic (UT)** $\\to$ deep planar cracks/thickness echoes; **Radiography (RT)** $\\to$ volumetric voids/slag inclusions where X-ray attenuation contrasts cleanly.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me16-ex1",
      title: "Sizing a Cylindrical Top Riser Using Chvorinov's Rule",
      problem:
        "A steel plate casting ($200\\text{ mm} \\times 200\\text{ mm} \\times 20\\text{ mm}$) must be fed by an open cylindrical side riser ($H = D$) freezing $25\\%$ longer than the plate ($t_{\\text{riser}} = 1.25\\, t_{\\text{plate}}$). Find the minimum required riser diameter $D$.",
      steps: [
        "Plate volume $V_p = 200 \\times 200 \\times 20 = 800{,}000\\text{ mm}^3$. Plate surface area (all 6 faces) $A_p = 2(200\\times 200) + 4(200\\times 20) = 80{,}000 + 16{,}000 = 96{,}000\\text{ mm}^2$.",
        "Plate modulus: $M_p = V_p / A_p = 800{,}000 / 96{,}000 = 8.333\\text{ mm}$.",
        "Since $t \\propto (V/A)^2$ with equal $C_m$: $(V/A)_{\\text{riser}} = \\sqrt{1.25}\\, M_p = 1.118 \\times 8.333 = 9.317\\text{ mm}$.",
        "For an $H = D$ cylinder losing heat through all faces: $V_r = \\frac{\\pi}{4} D^3$, $A_r = \\pi D H + 2\\frac{\\pi}{4}D^2 = 1.5\\pi D^2 \\implies M_r = \\frac{V_r}{A_r} = \\frac{D}{6}$!",
        "Solve: $D / 6 = 9.317\\text{ mm} \\implies D = H = 55.9\\text{ mm}$ ($56\\text{ mm}$ cylinder!).",
      ],
      answer: "Minimum riser diameter & height $D = H = 56\\text{ mm}$.",
    },
    {
      id: "me16-ex2",
      title: "Computing Arc-Welding Heat Input & Assessing Weldability (CE)",
      problem:
        "A structural steel containing $0.18\\%\\text{ C},\\; 1.35\\%\\text{ Mn},\\; 0.30\\%\\text{ Cr},\\; 0.15\\%\\text{ Mo},\\; 0.45\\%\\text{ Ni}$ is welded by SAW ($\\eta = 0.90$) at $30\\text{ V},\\; 500\\text{ A},$ and $10\\text{ mm/s}$ travel speed. Calculate net heat input $H_{\\text{net}}$ ($\\text{kJ/mm}$) and IIW Carbon Equivalent $\\text{CE}$.",
      steps: [
        "Net linear heat input: $H_{\\text{net}} = \\frac{\\eta V I}{v} = \\frac{(0.90)(30)(500)}{10\\text{ mm/s}} = 1350\\text{ J/mm} = 1.35\\text{ kJ/mm}$.",
        "Evaluate IIW CE: $\\text{CE} = 0.18 + \\frac{1.35}{6} + \\frac{0.30 + 0.15 + 0}{5} + \\frac{0.45 + 0}{15} = 0.18 + 0.225 + 0.090 + 0.030 = 0.525\\%$.",
        "Since $\\text{CE} = 0.525 > 0.45$, moderate plate preheating ($\\sim 100\\text{–}150\\,^\\circ\\text{C}$) + baked low-H flux is mandatory!",
      ],
      answer: "$H_{\\text{net}} = 1.35\\text{ kJ/mm}$, $\\text{CE} = 0.525$ (requires preheat to prevent HAZ cold cracking).",
    },
  ],
  checkpoints: [
    {
      id: "me16-q1",
      prompt: "In sand casting, why should a vertical down-sprue **taper narrower** from pouring basin down to sprue well?",
      options: [
        "To increase turbulence and oxide trapping",
        "Because falling melt accelerates ($v = \\sqrt{2gh}$); narrowing area $A \\propto h^{-1/2}$ keeps $A\\,v = Q$ full and prevents negative vacuum air aspiration!",
        "To cool the metal below solidus",
        "To boost Chvorinov modulus of the runner",
      ],
      correctIndex: 1,
      explanation: "Tapering matches accelerating stream contraction, eliminating low-pressure aspiration of air/mold gases.",
    },
    {
      id: "me16-q2",
      prompt: "For fixed total melt volume $V$, which riser shape minimizes mold surface area ($A$) and therefore **maximizes Chvorinov freezing time** (aside from an unpractical sphere)?",
      options: [
        "Thin flat plate",
        "Right circular cylinder with height equal to diameter ($H = D$, or $H = D/2$ insulated top)",
        "Long skinny rod ($L = 20D$)",
        "Hollow ring",
      ],
      correctIndex: 1,
      explanation: "Squat cylinder $H = D$ yields $V/A = D/6$, maximizing thermal efficiency per unit riser volume.",
    },
    {
      id: "me16-q3",
      prompt: "Which NDT inspection technique cleanly detects internal **tight, hairline lamination cracks** perpendicular to plate thickness, whereas radiography easily misses thin planar cracks unless beam-aligned?",
      options: [
        "Dye penetrant testing",
        "Ultrasonic Pulse-Echo Testing (UT)",
        "Magnetic particle dry powder",
        "Visual magnification",
      ],
      correctIndex: 1,
      explanation: "Ultrasonic sound waves reflect sharply ($R \\approx 100\\%$) off even micron-thin internal air-gap planar cracks.",
    },
  ],
};
