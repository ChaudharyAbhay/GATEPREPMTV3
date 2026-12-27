import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-05",
  number: 5,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "General Methods of Refining (Liquation, Zone & Electrorefining)",
  subtitle:
    "Purification of intermediate compounds (Bayer/chloride distillation) and crude metals via fire refining, liquation, fractional distillation, zone refining k_eff, vacuum degassing, and electrorefining.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 5 (§5.0–§5.3)"],
  estimatedMins: 24,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "zone refining partition coefficient electrorefining anode slime liquation distillation",
  sections: [
    {
      id: "ex05-s1",
      heading: "5.1 Why Refining Matters & Physical Bulk Methods",
      body: [
        "Smelted crude metal ($98\\text{–}99\\%$ pure, like blister Cu or lead bullion) still harbors trace impurities ($\\text{Bi, Sb, As, Fe, O, S}$) that wreck electrical conductivity, corrosion resistance, or hot ductility. Choosing a refining method exploits whichever physical/chemical contrast between impurity and host metal is largest:",
        "- **Liquation:** Exploit **melting point differences** on an inclined hearth—low-melting **Pb or Sn** sweats clean away from high-melting Fe/Cu dross; removing copper from lead via cool skimming is drossing.\n- **Fractional Distillation:** Exploit **vapor pressure differences**—low-boiling **Zn ($907\\,^\\circ\\text{C}$) and Cd ($765\\,^\\circ\\text{C}$)** distill away from heavy **Pb ($1749\\,^\\circ\\text{C}$)** in New Jersey reflux columns.\n- **Chemical Fire Refining & Vacuum Refining:** Selectively oxidize impurities that form **more stable oxides** than host metal (poling Cu, oxygen blowing hot metal, Parkes process adding Zn to scavenge $\\text{Ag/Au}$ from Pb into solid floating crust!); or boil off volatile dissolved $\\text{H, N, Pb, Bi}$ under vacuum.",
      ],
    },
    {
      id: "ex05-s2",
      heading: "5.2 Zone Refining (Pfann) & Electrorefining",
      body: [
        "To push semiconductors ($\\text{Si, Ge}$) and ultra-pure metals from $99.9\\%$ down to **$99.9999999\\%$ ($9\\text{N}$)**, **William Pfann** exploited the **solubility gap between solid and liquid ($k = C_S / C_L$)** along a narrow traveling molten zone:",
        "- If equilibrium distribution coefficient $k = C_S / C_L < 1$, solid crystallizing behind the heater rejects impurities *into* the molten slice, sweeping nearly all impurities steadily toward the trailing tail end over repeated passes (after $n$ passes: $C(x) \\propto k^n$ near the head!). Concentration after single zone pass of zone length $l$ starting from uniform bar $C_0$ follows **Pfann's Equation**:",
        "$$C_S(x) = C_0\\left[1 - (1 - k)\\exp\\left(-\\frac{k x}{l}\\right)\\right]$$",
        "**Electrorefining** makes impure crude metal the **anode** and a thin pure starter sheet the **cathode** inside an acidic salt electrolyte ($\\text{CuSO}_4 + \\text{H}_2\\text{SO}_4$ for Cu at $\\sim 0.25\\text{–}0.3\\text{ V}$):\n- **More active impurities** ($\\text{Fe, Ni, Zn}$ with more negative $E^0$) dissolve into solution along with Cu, yet **never plate out** at the mild cathode potential.\n- **Nobler impurities** ($\\text{Au, Ag, Pt, Se, Te}$ with more positive $E^0$) refuse to dissolve at all, falling cleanly to tank bottom as valuable **anode slime**!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex05-ex1",
      title: "Copper Electrorefining Behavior of Impurities (Cu, Ni, Fe, Ag, Au)",
      problem:
        "A blister copper anode containing $0.5\\%\\text{ Fe},\\; 0.4\\%\\text{ Ni},\\; 0.1\\%\\text{ Ag},$ and $0.01\\%\\text{ Au}$ is electrorefined in $\\text{CuSO}_4\\text{–H}_2\\text{SO}_4$ at $E_{\\text{cell}} = 0.28\\text{ V}$. Predict the exact fate of each element ($E^0_{\\text{Fe}^{2+}} = -0.44\\text{ V},\\; E^0_{\\text{Ni}^{2+}} = -0.25\\text{ V},\\; E^0_{\\text{Cu}^{2+}} = +0.34\\text{ V},\\; E^0_{\\text{Ag}^+} = +0.80\\text{ V},\\; E^0_{\\text{Au}^{3+}} = +1.50\\text{ V}$).",
      steps: [
        "At anode ($+0.34\\text{ V}$ dissolution potential): metals with $E^0 \\le +0.34\\text{ V}$ (**Cu, Ni, Fe**) oxidize into solution as cations; nobler **Ag** and **Au** stay metallic and sink untouched into **anode slime**.",
        "At cathode: only the noblest dissolved ion ($\\text{Cu}^{2+}$ at $+0.34\\text{ V}$) reduces back into $99.99\\%$ OFHC copper cathode! Less-noble $\\text{Ni}^{2+}$ and $\\text{Fe}^{2+}$ remain trapped in electrolyte (requiring periodic bleed-off cleaning).",
      ],
      answer: "Ag & Au $\\to$ Anode slime; Ni & Fe $\\to$ Stay dissolved in electrolyte; pure Cu $\\to$ Cathode.",
    },
    {
      id: "ex05-ex2",
      title: "Pfann Zone Refining Purity After One Pass",
      problem:
        "A silicon bar containing $C_0 = 10\\text{ ppm}$ phosphorus ($k = 0.35$) undergoes a single zone-refining pass with molten zone length $l = 20\\text{ mm}$. Compute purity $C_S$ at initial solidified end ($x = 0$) and at $x = 20\\text{ mm}$.",
      steps: [
        "At $x = 0$: $C_S(0) = k\\, C_0 = 0.35 \\times 10 = 3.50\\text{ ppm}$.",
        "At $x = 20\\text{ mm}$ ($x/l = 1$): $C_S(20) = 10\\left[1 - (1 - 0.35) e^{-0.35}\\right] = 10\\left[1 - 0.65(0.7047)\\right] = 10(0.542) = 5.42\\text{ ppm}$.",
      ],
      answer: "$C_S(0) = 3.50\\text{ ppm}$, $C_S(20\\text{ mm}) = 5.42\\text{ ppm}$.",
    },
  ],
  checkpoints: [
    {
      id: "ex05-q1",
      prompt: "During copper electrorefining, where do precious metals ($\\text{Au, Ag, Pt}$) end up?",
      options: [
        "Electroplated inside the pure copper cathode",
        "Dissolved permanently inside the $\\text{H}_2\\text{SO}_4$ electrolyte",
        "Undissolved in the solid **anode slime** at the cell bottom",
        "Volatilized as anode gas",
      ],
      correctIndex: 2,
      explanation:
        "Because $E^0_{\\text{Ag, Au, Pt}} \\gg +0.34\\text{ V}$, the anode potential is too mild to oxidize precious metals, so they fall out mechanically as copper dissolves around them.",
    },
    {
      id: "ex05-q2",
      prompt: "Which statement correctly describes impurity segregation during Pfann zone refining when partition ratio $k = C_S / C_L > 1$ (e.g., $\\text{Ta}$ in $\\text{Zr}$)?",
      options: [
        "Impurity concentrates at the far finishing end",
        "Solid prefers solute ($C_S > C_L$), so impurity gets pulled backward into the **starting end**",
        "Zone refining achieves zero purification unless $k < 1$",
        "The molten zone freezes instantaneously",
      ],
      correctIndex: 1,
      explanation:
        "When $k > 1$, the first solid freezes richer than the melt, purifying the trailing tail end instead!",
    },
    {
      id: "ex05-q3",
      prompt: "Which refining method purifies refractory/nuclear metals ($\\text{Ti, Zr, Hf}$) by reacting impure metal with iodine vapor to form volatile iodide that decomposes on a $1400\\,^\\circ\\text{C}$ hot filament?",
      options: [
        "Pidgeon process",
        "Van Arkel–de Boer iodide vapor-transport refining",
        "Kroll chlorination",
        "Parkes desilvering",
      ],
      correctIndex: 1,
      explanation:
        "$\\text{Zr} + 2\\text{I}_2 \\xrightarrow{300\\,^\\circ\\text{C}} \\text{ZrI}_4(g) \\xrightarrow{1400\\,^\\circ\\text{C}} \\text{Zr}(s) + 2\\text{I}_2(g)$ (crystal-bar refining).",
    },
  ],
};
