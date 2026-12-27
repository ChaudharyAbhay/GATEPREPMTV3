import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-12",
  number: 12,
  partLabel: "Part B · Iron & Steelmaking",
  title: "Ladle Refining, Vacuum Degassing & Stainless Steel (AOD/VOD)",
  subtitle:
    "Why BOF taps 'wild' oxidizing steel requiring secondary metallurgy: Al/Si killing & Ca-inclusion modification, RH/DH/VD hydrogen/nitrogen/ULO degassing, and AOD Cr-retention thermodynamics.",
  sourceRefs: ["Making, Shaping & Treating of Steel (Steelmaking Vol Ch. 11–12)"],
  estimatedMins: 26,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "ladle refining vacuum degassing RH AOD VOD stainless Cr decarburization calcium",
  sections: [
    {
      id: "ex12-s1",
      heading: "12.1 Ladle Furnace (LF) Metallurgy: Deoxidation, Desulphurization & Inclusion Engineering",
      body: [
        "Liquid steel tapped out of a BOF or EAF sits hot, over-oxidized ($500\\text{–}900\\text{ ppm}$ dissolved $[\\text{O}]$), off-target in alloys, and carrying residual sulphur and hydrogen. Today **primary vessels solely melt and decarburize**; every precision step happens cleanly inside **Secondary Metallurgy (Ladle Metallurgy)**:",
        "- **Deoxidation (Killed Steel):** Adding FeSi + Al drops dissolved $[\\text{O}]$ down below $5\\text{ ppm}$ ($2[\\text{Al}] + 3[\\text{O}] \\to \\text{Al}_2\\text{O}_3\\text{ inclusions}$). Soft **argon bottom porous-plug stirring** floats large alumina clusters gently into a synthetic calcium–aluminate top slag (**white reducing slag**, low FeO!)—simultaneously driving ultra-deep desulphurization ($[\\text{S}] < 20\\text{ ppm}$).\n- **Calcium Wire Treatment:** Solid high-melting **$\\text{Al}_2\\text{O}_3$ ($2050\\,^\\circ\\text{C}$) clogs tundish nozzles** and forms brittle stringers. Injecting CaSi wire transforms solid $\\text{Al}_2\\text{O}_3$ into low-melting **liquid calcium aluminates ($\\text{12CaO}\\cdot\\text{7Al}_2\\text{O}_3$, $T_m \\approx 1400\\,^\\circ\\text{C}$)** that flow cleanly without nozzle clogging!",
      ],
    },
    {
      id: "ex12-s2",
      heading: "12.2 Vacuum Degassing (RH, DH, VD): Sievert's Law & Ultra-Low Carbon",
      body: [
        "Exposing molten steel under vacuum ($< 1\\text{ Torr} \\approx 10^{-3}\\text{ atm}$) achieves two miracles simultaneously:",
        "1. **Hydrogen & Nitrogen Removal (Sievert's Law):** Dropping $p_{\\text{H}_2}$ and $p_{\\text{N}_2}$ pulls dissolved hydrogen below $1.5\\text{ ppm}$ (**preventing hydrogen hairline flaking in thick forgings!**).\n2. **Vacuum Carbon Deoxidation (VCD / ULC IF Steels):** Reducing gas pressure drops $p_{\\text{CO}}$ far below $1\\text{ atm}$, shifting $[\\text{C}] + [\\text{O}] \\rightleftharpoons \\text{CO}(g)$ strongly forward (`[wt% C][wt% O] = p_CO / K`)—producing **$< 20\\text{ ppm C}$** interstitial-free (IF) automotive sheet cleanly in an **RH (Ruhrstahl–Heraeus)** twin-snorkel circulation vacuum degasser!",
      ],
    },
    {
      id: "ex12-s3",
      heading: "12.3 Stainless Steel Decarburization: AOD & VOD Thermodynamics",
      body: [
        "Here is stainless steelmaking's classic problem: at $18\\text{ wt\\% Cr}$ and $1\\text{ atm CO}$, oxidizing carbon down below $0.05\\%$ simultaneously oxidizes valuable chromium into thick pasty $\\text{Cr}_2\\text{O}_3$ slag unless temperature exceeds destructive $1950\\,^\\circ\\text{C}$! Examine the coupled $\\text{Cr–C}$ equilibrium reaction:",
        "$$\\text{Cr}_2\\text{O}_3(s) + 3[\\text{C}] \\rightleftharpoons 2[\\text{Cr}] + 3\\text{CO}(g), \\qquad K = \\frac{h_{\\text{Cr}}^2\\, p_{\\text{CO}}^3}{h_{\\text{C}}^3\\, a_{\\text{Cr}_2\\text{O}_3}}$$",
        "Look at **$p_{\\text{CO}}^3$** in the numerator! **Dropping CO partial pressure $p_{\\text{CO}}$ by $10\\times$ (from $1\\text{ atm}$ down to $0.1\\text{ atm}$)** shifts equilibrium cleanly to preserve $18\\%$ Cr while decarburizing carbon down below $0.02\\%$ at gentle $1700\\,^\\circ\\text{C}$!\n- **AOD (Argon–Oxygen Decarburization):** Side-blows $\\text{O}_2$ diluted progressively with **argon** ($4:1 \\to 1:1 \\to 1:4\\; \\text{O}_2:\\text{Ar}$) to lower $p_{\\text{CO}}$ bubble pressure continuously!\n- **VOD (Vacuum Oxygen Decarburization):** Applies vacuum pump overhead ($p_{\\text{CO}} < 0.05\\text{ atm}$) while top-lancing oxygen—ideal for super-low C + N ferritic/austenitic grades!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex12-ex1",
      title: "Calculating Carbon–Oxygen Equilibrium Shift in RH Vacuum Degassing",
      problem:
        "For $[\\text{C}]_{1\\%} + [\\text{O}]_{1\\%} \\rightleftharpoons \\text{CO}(g)$ at $1600\\,^\\circ\\text{C}$ ($1873\\text{ K}$), equilibrium constant gives $K = \\frac{p_{\\text{CO}}}{h_{\\text{C}} h_{\\text{O}}} \\approx 400$ ($p_{\\text{CO}}$ in $\\text{atm}$, $[\\text{C}], [\\text{O}]$ in $\\text{wt\\%}$). Compare equilibrium $[\\text{wt\\% C}]$ in a $0.04\\text{ wt\\% O}$ melt at $p_{\\text{CO}} = 1.0\\text{ atm}$ (BOF) vs. $p_{\\text{CO}} = 0.01\\text{ atm}$ (RH vacuum).",
      steps: [
        "Assume dilute $h_{\\text{C}} \\approx [\\%\\text{C}]$ and $h_{\\text{O}} \\approx [\\%\\text{O}] = 0.04$.",
        "At $p_{\\text{CO}} = 1.0\\text{ atm}$: $[\\%\\text{C}](0.04) = 1.0 / 400 = 0.0025 \\implies [\\%\\text{C}] = 0.0625\\%$ ($625\\text{ ppm}$ C).",
        "At $p_{\\text{CO}} = 0.01\\text{ atm}$ (RH): $[\\%\\text{C}](0.04) = 0.01 / 400 = 2.5 \\times 10^{-5} \\implies [\\%\\text{C}] = 0.000625\\%$ ($\\sim 6\\text{ ppm C}$!!).",
      ],
      answer: "Dropping $p_{\\text{CO}}$ to $0.01\\text{ atm}$ pushes $[\\text{C}]$ equilibrium down $100\\times$ (from $625\\text{ ppm}$ to $\\sim 6\\text{ ppm}$).",
    },
    {
      id: "ex12-ex2",
      title: "Why AOD Raises Argon Ratio Step-by-Step as Carbon Drops",
      problem:
        "During an AOD stainless heat, why does the operator blow **high $\\text{O}_2:\\text{Ar}$ ($4:1$)** when carbon is $1.5\\%$, and flip to **low $\\text{O}_2:\\text{Ar}$ ($1:3$ or $1:4$)** once carbon drops below $0.25\\%$?",
      steps: [
        "At $1.5\\%$ C, high carbon activity suppresses Cr oxidation easily even at $p_{\\text{CO}} \\approx 0.8\\text{ atm}$, so high $\\text{O}_2$ burns carbon rapidly and saves expensive argon.",
        "As $[\\text{C}]$ falls below $0.25\\%$, Chromium wants to oxidize unless $p_{\\text{CO}}$ is forced steeply down—so progressive Ar dilution lowers $p_{\\text{CO}}$ proportionally down the carbon equilibrium curve without overheating the refractory!",
      ],
      answer: "Stepped Ar dilution matches decreasing $[\\text{C}]$ activity to minimize expensive Ar consumption while guarding Cr.",
    },
  ],
  checkpoints: [
    {
      id: "ex12-q1",
      prompt: "In stainless steel AOD converters, injecting argon gas mixed with oxygen preserves expensive Chromium primarily because argon:",
      options: [
        "Reduces $\\text{Cr}_2\\text{O}_3$ directly chemically",
        "Dilutes CO bubbles to lower $p_{\\text{CO}}$, shifting $\\text{Cr}_2\\text{O}_3 + 3[\\text{C}] \\rightleftharpoons 2[\\text{Cr}] + 3\\text{CO}(g)$ strongly to the right",
        "Cools the steel below $1100\\,^\\circ\\text{C}$",
        "Dissolves inside austenite to strengthen grain boundaries",
      ],
      correctIndex: 1,
      explanation:
        "Lowering $p_{\\text{CO}}$ drives carbon oxidation selectively ahead of chromium without extreme damaging temperatures.",
    },
    {
      id: "ex12-q2",
      prompt: "Why does Calcium treatment ($\\text{CaSi}$ wire injection) eliminate submerged-entry nozzle clogging in Al-killed continuous-cast steels?",
      options: [
        "Calcium oxidizes aluminium back into slag",
        "Calcium modifies high-melting solid $\\text{Al}_2\\text{O}_3$ clusters ($2050\\,^\\circ\\text{C}$) into globular low-melting **liquid calcium aluminate ($\\text{12CaO}\\cdot\\text{7Al}_2\\text{O}_3$)** droplets",
        "Calcium reacts with refractory bricks directly",
        "Calcium drops carbon below $0.001\\%$",
      ],
      correctIndex: 1,
      explanation: "Liquid calcium aluminate droplets sweep cleanly through the nozzle rather than sintering inside the bore.",
    },
    {
      id: "ex12-q3",
      prompt: "Which harmful defect in heavy rotor/rail steel forgings is directly prevented by RH/VD vacuum hydrogen degassing ($[\\text{H}] < 1.5\\text{ ppm}$)?",
      options: [
        "Graphitization",
        "Internal **hydrogen flaking / shatter cracks** upon slow cooling",
        "Eutectic hot shortness",
        "Edge rolling cracks",
      ],
      correctIndex: 1,
      explanation: "Supersaturated atomic H precipitates inside microvoids as extreme-pressure $\\text{H}_2$ gas, cracking thick sections internally.",
    },
  ],
};
