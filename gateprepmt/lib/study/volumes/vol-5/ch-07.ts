import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-07",
  number: 7,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Extraction from Sulphides: Copper, Lead, Zinc & Nickel",
  subtitle:
    "Cu matte smelting & Peirce–Smith converting, Pb sinter–blast smelting & refining, Zn Imperial Smelting (ISP) vs. RLE hydrometallurgy (jarosite Fe removal), and Ni/Au/Ag routes.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 7 (§7.0–§7.24)"],
  estimatedMins: 28,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "copper matte Peirce-Smith converter zinc ISP jarosite lead refining",
  sections: [
    {
      id: "ex07-s1",
      heading: "7.1 Copper Extraction: Matte Smelting & Converting",
      body: [
        "Most primary copper sits inside low-grade chalcopyrite ($\\text{CuFeS}_2$, concentrated by froth flotation to $\\sim 25\\text{–}30\\%\\text{ Cu}$). Because **iron has higher oxygen affinity than copper**, partial oxidation selectively burns FeS while leaving Cu concentrated inside heavy **molten matte ($\\text{Cu}_2\\text{S}\\cdot\\text{FeS}$)** underneath iron-silicate fayalite slag:",
        "1. **Roasting & Smelting (Outotec Flash Furnace):** Dried concentrate + oxygen-enriched air reacts autogenously in suspension to form $\\sim 60\\text{–}65\\%\\text{ Cu}$ matte + $\\text{2FeO}\\cdot\\text{SiO}_2$ slag + rich $\\text{SO}_2$ gas (acid plant).\n2. **Peirce–Smith Converting (2 Sequential Blow Stages):**\n   - *Slag Blow:* Air/$\\text{O}_2$ + $\\text{SiO}_2$ flux oxidizes residual FeS first ($2\\text{FeS} + 3\\text{O}_2 + \\text{SiO}_2 \\to \\text{Fe}_2\\text{SiO}_4\\text{ (slag)} + 2\\text{SO}_2$), leaving pure **white metal ($\\text{Cu}_2\\text{S}$)**.\n   - *Copper Blow:* Without adding flux, oxygen converts white metal directly to **blister copper ($98.5\\%$ Cu)** ($\\text{Cu}_2\\text{S} + \\text{O}_2 \\to 2\\text{Cu}(l) + \\text{SO}_2$), followed by **fire refining** (oxidizing trace S then hydrocarbon/wood poling $\\text{O}$ down to $\\sim 0.05\\%$) and **electrorefining**.",
      ],
    },
    {
      id: "ex07-s2",
      heading: "7.2 Zinc: Hydrometallurgical RLE vs. Pyrometallurgical ISP",
      body: [
        "Carbothermic reduction of ZnO ($\\text{ZnO} + \\text{C} \\to \\text{Zn}(g) + \\text{CO}$) only turns thermodynamically spontaneous above **$\\sim 950\\,^\\circ\\text{C}$**—which is *above* zinc's normal boiling point (**$907\\,^\\circ\\text{C}$**)! Consequently, zinc leaves every pyrometallurgical furnace as hot **Zn vapor mixed with $\\text{CO}/\\text{CO}_2$**, and slow cooling would back-oxidize $\\text{Zn}(g) + \\text{CO}_2 \\to \\text{ZnO} + \\text{CO}$!",
        "- **Imperial Smelting Process (ISP):** Co-smelts $\\text{ZnO–PbO}$ sinter with coke in a blast furnace, then **shock-quenches** the $1000\\,^\\circ\\text{C}$ top gas directly in a **liquid lead splash condenser ($550\\,^\\circ\\text{C}$)** dissolving Zn fast enough to beat $\\text{CO}_2$ reoxidation!\n- **Roast–Leach–Electrowin (RLE, $\\sim 85\\%$ of world Zn):** Dead-roast $\\text{ZnS} \\to \\text{ZnO}$ ($\\text{calcinate}$), leach in spent sulfuric acid, remove dissolved iron (which forms during hot acid leaching of **zinc ferrite $\\text{ZnFe}_2\\text{O}_4$**) as crystalline **Jarosite** ($\\text{NH}_4\\text{Fe}_3(\\text{SO}_4)_2(\\text{OH})_6$) or **Goethite**, cement trace $\\text{Co/Ni/Cu}$ cleanly with **Zn dust**, and electrowin Zn onto Al cathodes!",
      ],
    },
    {
      id: "ex07-s3",
      heading: "7.3 Lead & Nickel Brief Essentials",
      body: [
        "**Lead (Galena PbS):** Roast-sinter $\\text{PbS} \\to \\text{PbO}$ on Dwight–Lloyd grate then shaft-smelt (or direct bath-smelt **QSL/Ausmelt**) + fire refine (**dross Cu**, oxidize Sb/As/Sn in softening, **Parkes Zn desilvering**, vacuum dezinc). **Nickel:** Sulfide matte converted to $\\text{Ni}_3\\text{S}_2$ then **fluid-bed roasted $\\to$ Sherritt–Gordon ammoniacal $\\text{H}_2$ reduction** or **Mond carbonyl process** ($\\text{Ni} + 4\\text{CO} \\xleftrightarrow{50\\,^\\circ\\text{C} / 200\\,^\\circ\\text{C}} \\text{Ni(CO)}_4(g)$ yielding $99.97\\%$ pellets!).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex07-ex1",
      title: "Copper Matte Grade & Peirce–Smith Slag/Copper Blow Stages",
      problem:
        "During Peirce–Smith converting of $50\\%\\text{ Cu}$ matte ($\\text{Cu}_2\\text{S} + \\text{FeS}$), why do operators stop the air blow and **skim slag completely** before executing the second copper blow ($\\text{Cu}_2\\text{S} + \\text{O}_2 \\to 2\\text{Cu} + \\text{SO}_2$)?",
      steps: [
        "During Stage 1 (slag blow), FeS oxidizes preferentially to FeO and reacts with silica flux to form immiscible fayalite slag ($\\text{2FeO}\\cdot\\text{SiO}_2$).",
        "If copper oxide ($\\text{Cu}_2\\text{O}$) forms while iron silicate slag stays in the vessel, **excess $\\text{Cu}_2\\text{O}$ dissolves chemically into silica slag**, wasting copper, AND liquid $\\text{FeS}$ remaining would reduce $\\text{Cu}_2\\text{O}$ back to matte instead of blister copper.",
        "Therefore slag is skimmed cleanly at white metal ($\\text{Cu}_2\\text{S} \\approx 80\\%$ Cu), then clean air converts white metal without flux directly to metallic copper.",
      ],
      answer: "Skimming Fe-silicate slag at the white-metal stage prevents $\\text{Cu}_2\\text{O}$ slag loss and ensures pure blister metal.",
    },
    {
      id: "ex07-ex2",
      title: "Overcoming Zn + CO2 Reoxidation in Zinc Smelting",
      problem:
        "Explain thermodynamically why blasting simple cold air into zinc blast furnace off-gas precipitates dusty blue powder ($\\text{ZnO}$) instead of liquid zinc, and how the ISP lead splash condenser prevents it.",
      steps: [
        "Reaction $\\text{Zn}(g) + \\text{CO}_2(g) \\rightleftharpoons \\text{ZnO}(s) + \\text{CO}(g)$ is **exothermic** ($\\Delta H < 0$).",
        "Inside the $1000\\,^\\circ\\text{C}$ shaft top gas ($\\sim 5\\%$ Zn, $\\sim 20\\%$ CO, $10\\%$ $\\text{CO}_2$), equilibrium keeps Zn reduced. Cooling slowly below $900\\,^\\circ\\text{C}$ pushes equilibrium strongly toward solid $\\text{ZnO}$!",
        "Spraying molten lead droplets ($550\\,^\\circ\\text{C}$) violently absorbs and **quenches Zn vapor directly into liquid Pb–Zn alloy**, lowering zinc activity $a_{\\text{Zn}} \\ll 1$ and freezing reverse oxidation kinetics cleanly; upon cooling lead to $440\\,^\\circ\\text{C}$, liquid Zn immiscibly floats up for tapping!",
      ],
      answer: "Rapid quenching into liquid Pb suppresses $a_{\\text{Zn}}$ and bypasses the $900\\text{–}600\\,^\\circ\\text{C}$ reoxidation zone.",
    },
  ],
  checkpoints: [
    {
      id: "ex07-q1",
      prompt: "In zinc RLE hydrometallurgy, why does iron precipitate out of hot acid leach liquor as **Jarosite** or **Goethite** rather than staying for electrowinning?",
      options: [
        "Iron alloys with aluminium cathodes",
        "Iron ($\\text{Fe}^{3+}/\\text{Fe}^{2+}$) redox shuttling inside the cell wastes huge cathode current and kills zinc plating efficiency",
        "Jarosite raises zinc sulfate boiling point",
        "Iron blocks sulfur dissolution",
      ],
      correctIndex: 1,
      explanation:
        "Dissolved $\\text{Fe}^{3+}$ oxidizes at anode/reduces to $\\text{Fe}^{2+}$ at cathode cyclically (parasitic redox shuttling), collapsing Zn current efficiency.",
    },
    {
      id: "ex07-q2",
      prompt: "Why does Mond carbonyl nickel refining achieve $>99.9\\%$ purity cleanly from copper and iron impurities?",
      options: [
        "Iron melts lower than nickel",
        "Under mild CO pressure at $50\\,^\\circ\\text{C}$, nickel selectively forms gaseous $\\text{Ni(CO)}_4(g)$ leaving Cu/Fe behind, then decomposes to pure Ni at $200\\,^\\circ\\text{C}$",
        "Copper floats over liquid nickel",
        "CO freezes into solid carbon",
      ],
      correctIndex: 1,
      explanation: "Selective reversible volatile carbonyl formation isolates nickel purely in gas phase.",
    },
    {
      id: "ex07-q3",
      prompt: "Adding **quartz ($\\text{SiO}_2$) flux** during matte smelting and the first blow of Peirce–Smith copper converting serves to:",
      options: [
        "Oxidize copper directly",
        "Bind oxidized $\\text{FeO}$ into a low-melting, fluid immiscible **fayalite slag ($\\text{2FeO}\\cdot\\text{SiO}_2$)** cleanly separating from heavy matte",
        "Precipitate precious gold into slag",
        "Reduce sulphur to $\\text{H}_2\\text{S}$",
      ],
      correctIndex: 1,
      explanation:
        "Free $\\text{FeO}$ melts at $1377\\,^\\circ\\text{C}$ and would form mushy magnetite; fluxing with $\\text{SiO}_2$ drops slag melting below $1200\\,^\\circ\\text{C}$ with clean matte separation.",
    },
  ],
};
