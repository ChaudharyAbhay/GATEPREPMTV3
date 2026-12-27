import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-11",
  number: 11,
  partLabel: "Part B · Iron & Steelmaking",
  title: "Oxygen Steelmaking (BOF/LD) & Electric Arc Furnaces (EAF)",
  subtitle:
    "Autogenous top-blown supersonic oxygen jetting, gas–slag–metal emulsion decarburization trajectory, catch-carbon vs. slopping, Q-BOP bottom tuyeres, and EAF foamy-slag DRI/scrap melting.",
  sourceRefs: [
    "Making, Shaping & Treating of Steel (Steelmaking Vol Ch. 8–10, Ch. 13)",
  ],
  estimatedMins: 26,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "BOF LD steelmaking oxygen lance emulsion EAF foamy slag scrap DRI",
  sections: [
    {
      id: "ex11-s1",
      heading: "11.1 Primary Oxygen Steelmaking (BOF / LD & Q-BOP)",
      body: [
        "Blast furnace hot metal contains $\\sim 4.3\\%\\text{ C},\\; 0.7\\%\\text{ Si},\\; 0.6\\%\\text{ Mn},\\; 0.12\\%\\text{ P}$ at $\\sim 1350\\,^\\circ\\text{C}$. Converting it into $<0.05\\%\\text{ C}$ liquid steel at $1650\\,^\\circ\\text{C}$ in **$16\\text{–}20\\text{ minutes}$** with **ZERO external fuel** requires supersonic $99.5\\%$ pure $\\text{O}_2$ fired down a water-cooled copper De Laval nozzle (**LD / BOF**):",
        "1. **Autogenous Heat Source:** Exothermic oxidation of $[\\text{Si}] \\to \\text{SiO}_2$ ($-31\\text{ MJ/kg Si}$) and $[\\text{C}] \\to \\text{CO}$ generates *excess* thermal heat—balanced by charging **$15\\text{–}25\\%$ solid steel scrap** (or iron ore pellets) as coolant!\n2. **Three Blow Periods & Gas–Slag–Metal Emulsion:**\n   - *Period I (Minutes 0–4):* $\\text{Si}$ and $\\text{Mn}$ oxidize violently first (building early hot $\\text{FeO–SiO}_2$ fluid slag to dissolve lime flux!).\n   - *Period II (Minutes 4–14, Peak Decarburization):* Huge interfacial surface area inside the **metal–slag–CO gas emulsion** allows $[\\text{C}]$ oxidation at steady oxygen-supply-controlled plateau rate $d[\\%\\text{C}]/dt = \\text{const}$!\n   - *Period III (Minutes 14–18, Low Carbon $<0.25\\%$):* Carbon transport slows (**mass-transfer control**, $d[\\%\\text{C}]/dt \\propto [\\%\\text{C}]$), causing lance $\\text{O}_2$ to spike FeO in slag and dissolved $[\\text{O}]$ in steel (rising above $600\\text{ ppm}$ at blow end!).",
        "**Combined Blowing / Q-BOP:** Injecting inert $\\text{Ar/N}_2$ (or $\\text{O}_2$ shrouded in natural gas inside **OBM / Q-BOP**) through bottom tuyeres eliminates dead bath stratification and shrinks slag FeO losses.",
      ],
      diagram: {
        id: "steelmaking-refining",
        title: "Interactive BOF Blow Trajectory & AOD/Vacuum Decarburization Explorer",
        source: "Steelmaking Vol Ch. 9 & Ch. 12",
        caption:
          "Track oxidation order ($\\text{Si/Mn} \\to \\text{C plateau} \\to \\text{low-C Mass-Transfer FeO rise}$) and compare $\\text{Cr}$ retention during stainless steel decarburization.",
      },
    },
    {
      id: "ex11-s2",
      heading: "11.2 Electric Arc Furnace (EAF) & Foamy Slag Practice",
      body: [
        "Using three high-power graphite electrodes ($\\text{AC}$ or $\\text{DC}$ plasma arcs), the **EAF** is the premier route for $100\\%$ steel scrap or **Direct Reduced Iron (DRI / sponge iron)** (~30% of global steel). Modern UHP (Ultra-High Power) EAFs wrap the white-hot electric arcs inside a thick **CO-foamy slag** created by co-injecting powdered carbon + oxygen; this insulates water-cooled roof panels from arc radiation, cuts electrode oxidation, and stabilizes arc heat transfer into the steel bath.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex11-ex1",
      title: "Pure Oxygen Stoichiometry & Blow Duration for a 200-Tonne BOF Heat",
      problem:
        "A $200\\text{ tonne}$ BOF charge averages $4.20\\text{ wt\\% C}$ and $0.60\\text{ wt\\% Si}$, blown down to $0.05\\%\\text{ C}$ and $0\\%\\text{ Si}$ (assume $85\\%$ of oxidized C leaves as $\\text{CO}$ and $15\\%$ burns further to $\\text{CO}_2$, ignoring minor FeO/Mn). Calculate theoretical gaseous $\\text{O}_2$ needed ($\\text{Nm}^3$) and blow time at $600\\text{ Nm}^3/\\text{min}$.",
      steps: [
        "Carbon oxidized: $\\Delta m_{\\text{C}} = 200{,}000\\text{ kg} \\times (0.0420 - 0.0005) = 8300\\text{ kg C} = 691{,}667\\text{ mol C}$.",
        "Since $0.85$ goes to $\\text{CO}$ ($0.5\\text{ mol O}_2$/C) and $0.15$ to $\\text{CO}_2$ ($1.0\\text{ mol O}_2$/C): $\\text{O}_2$ per mol C $= 0.85(0.5) + 0.15(1.0) = 0.575\\text{ mol O}_2/\\text{mol C}$. Total for C $= 397{,}708\\text{ mol O}_2$.",
        "Silicon oxidized: $200{,}000 \\times 0.0060 = 1200\\text{ kg Si} = 42{,}720\\text{ mol Si} \\to 42{,}720\\text{ mol O}_2$ ($\\text{Si}+\\text{O}_2 \\to \\text{SiO}_2$).",
        "Total $\\text{O}_2 = 440{,}428\\text{ mol} \\times 22.414\\text{ Nm}^3/1000\\text{ mol} \\approx 9872\\text{ Nm}^3$.",
        "Blow time at $600\\text{ Nm}^3/\\text{min}$: $9872 / 600 = 16.5\\text{ minutes}$.",
      ],
      answer: "$\\sim 9872\\text{ Nm}^3\\; \\text{O}_2$ (roughly $49\\text{ Nm}^3/\\text{tonne}$), blow duration $\\approx 16.5\\text{ minutes}$.",
    },
    {
      id: "ex11-ex2",
      title: "Why Supersonic Lance Height Controls Slopping vs. Dephosphorization",
      problem:
        "During the BOF blow, lowering the supersonic oxygen lance closer to the bath (**hard blow**) speeds decarburization, whereas raising the lance slightly (**soft blow**) raises slag $\\text{FeO}$. Explain which practice removes phosphorus faster.",
      steps: [
        "Soft blowing disperses oxygen higher in the slag/emulsion, raising $(\\%\\text{FeO})$ and accelerating CaO flux dissolution.",
        "Higher oxidizing slag FeO favors De-P early in the heat before carbon burns out completely—though excessive lance height risks frothy slag overflow (**slopping**)!",
      ],
      answer: "**Soft blowing** early builds reactive oxidizing FeO-CaO slag for De-P; **hard blowing** drives peak emulsion decarburization.",
    },
  ],
  checkpoints: [
    {
      id: "ex11-q1",
      prompt: "During the middle decarburization plateau of an LD/BOF blow ($3.5\\% \\to 0.5\\%$ C), the rate of carbon removal $d[\\%\\text{C}]/dt$ is governed primarily by:",
      options: [
        "External furnace burner flame temperature",
        "Oxygen blowing supply rate (oxygen-supply controlled inside gas–slag–metal emulsion)",
        "Carbon diffusivity in solid iron",
        "Nitrogen flow through taphole",
      ],
      correctIndex: 1,
      explanation:
        "With abundant bulk carbon available ($>0.3\\%$), nearly 100% of injected $\\text{O}_2$ forms $\\text{CO}$, locking $d[\\text{C}]/dt$ straight to $\\text{O}_2$ flowrate.",
    },
    {
      id: "ex11-q2",
      prompt: "Why does the BOF steelmaker charge $15\\text{–}25\\%$ cold steel scrap into the converter before hot metal pouring?",
      options: [
        "To supply carbon to the steel",
        "To act as thermal coolant absorbing the excess exothermic heat from oxidizing Si, C, Mn, and P",
        "To dilute nitrogen out of hot metal",
        "To keep slag acid",
      ],
      correctIndex: 1,
      explanation:
        "Oxidation heats the bath far past $1650\\,^\\circ\\text{C}$ unless balanced by endothermic melting of cool scrap or ore.",
    },
    {
      id: "ex11-q3",
      prompt: "In modern Electric Arc Furnaces (EAF), forming a tall **foamy slag** around the graphite electrodes delivers which primary benefit?",
      options: [
        "Quenches scrap below melting",
        "Shields refractory walls from intense arc radiation and boosts electrical thermal efficiency into the melt",
        "Precipitates SiC needles into steel",
        "Eliminates the need for electricity",
      ],
      correctIndex: 1,
      explanation:
        "Submerging the arc in CO-foaming slag captures radiant arc power directly into the bath and drastically cuts wall/roof heat loss.",
    },
  ],
};
