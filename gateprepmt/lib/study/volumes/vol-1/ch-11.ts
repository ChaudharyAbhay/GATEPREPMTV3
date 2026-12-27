import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-11",
  number: 11,
  title: "Ferrous, Cast Iron & Non-Ferrous Engineering Alloys",
  subtitle:
    "Plain-carbon, alloy, and stainless steels (Schaeffler/Cr-Ni roles), gray/white/ductile/malleable cast irons, heat-treatable Al–Cu precipitation, Ti alloys, and superalloys.",
  sourceRefs: [
    "Callister Ch. 11 (§11.1–§11.10)",
    "Askeland Essentials Ch. 9 & Ch. 14",
  ],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "cast iron stainless steel precipitation hardening aluminum titanium",
  sections: [
    {
      id: "pm11-s1",
      heading: "11.1 Steels & Cast Irons Classification",
      body: [
        "Ferrous alloys divide broadly at $\\sim 2.14\\text{ wt\\% C}$ (maximum carbon solubility in austenite):",
        "- **Steels ($< 2.14\\text{ wt\\% C}$):** Low-carbon ($<0.25\\%$ C, structural/HSLA), medium-carbon ($0.25\\text{–}0.60\\%$ C, quench-and-temper shafts), high-carbon ($0.60\\text{–}1.4\\%$ C, springs/tools).\n- **Stainless Steels ($\\ge 11\\text{ wt\\% Cr}$):** Chromium forms a dense, self-healing passive $\\text{Cr}_2\\text{O}_3$ surface film. **Ferritic** ($\\text{Cr}$ only, magnetic, BCC), **Martensitic** ($\\text{Cr + medium C}$, heat-treatable cutlery), **Austenitic** ($18\\text{Cr–}8\\text{Ni}$, FCC, non-magnetic, best corrosion/ductility), and **Duplex** ($50\\%\\alpha + 50\\%\\gamma$). Watch **sensitization (weld decay)** at $500\\text{–}850\\,^\\circ\\text{C}$ where $\\text{Cr}_{23}\\text{C}_6$ drains Cr along grain boundaries!",
        "**Cast Irons ($2.14\\text{–}4.5\\text{ wt\\% C}$, usually $3.0\\text{–}4.0\\%\\text{ C} + 1\\text{–}3\\%\\text{ Si}$):** Silicon promotes thermodynamically stable **graphite** over metastable cementite ($\\text{Fe}_3\\text{C}$):",
      ],
      table: {
        caption: "Table 11.1 — Classification of Cast Irons by Graphite/Carbide Morphology",
        headers: ["Cast Iron Type", "Microstructure & Inoculant", "Key Mechanical Behavior"],
        rows: [
          ["**Gray Iron**", "Sharp graphite flakes in ferrite/pearlite ($1\\text{–}3\\%\\text{ Si}$)", "High damping capacity & compressive strength; low tensile ductility (flake stress concentrators)"],
          ["**Ductile (Nodular / SG) Iron**", "Spherical graphite nodules via $\\text{Mg}$ or $\\text{Ce}$ addition", "High tensile strength & ductility ($10\\text{–}18\\%$ EL) approaching cast steel"],
          ["**White Iron**", "Low Si ($<1\\%$) + rapid cooling $\\to \\text{Fe}_3\\text{C}$ matrix", "Extremely hard, abrasion-resistant, virtually zero ductility; raw stock for malleable iron"],
          ["**Malleable Iron**", "White iron annealed at $800\\text{–}900\\,^\\circ\\text{C}$ $\\to$ temper-carbon rosettes", "Good ductility, impact toughness, and machinability"],
        ],
      },
    },
    {
      id: "pm11-s2",
      heading: "11.2 Hardenability, Jominy End-Quench & Heat Treatments",
      body: [
        "**Hardness** (peak Rockwell C) depends almost solely on **carbon content**, whereas **hardenability** (how deep martensite penetrates into a thick bar during quenching) depends on **alloying additions** (Cr, Mo, Mn, Ni, B) and prior austenite grain size.",
        "Standardized by the **Jominy end-quench test**: austenitize a $25.4\\text{ mm}$ bar, spray water on one end face only, and plot HRC versus distance from the quenched end. High-hardenability steels show a flat curve extending far into the bar.",
        "- **Full Annealing:** Furnace cool from $\\gamma$ $\\to$ soft coarse pearlite ($\\text{hypoeutectoid} > A_3$; $\\text{hypereutectoid} > A_1$ slightly to avoid grain-boundary carbide network).\n- **Normalizing:** Air cool from above $A_3$ or $A_{\\text{cm}}$ $\\to$ finer, uniform pearlite with refined grains.\n- **Spheroidizing:** Prolonged soak just below $A_1$ ($\\sim 700\\,^\\circ\\text{C}$) turning lamellar $\\text{Fe}_3\\text{C}$ into low-energy spheres for easiest machining of high-C steels.",
      ],
    },
    {
      id: "pm11-s3",
      heading: "11.3 Non-Ferrous Alloys & Age (Precipitation) Hardening",
      body: [
        "Unlike steels (which harden via the $\\gamma \\to \\text{martensite}$ shear), **Al–Cu**, **Mg**, and **Ni-base superalloys** rely on **precipitation (age) hardening**. Two conditions are essential: **(1)** an alloy solute solubility limit that **decreases sharply with falling temperature** (sloping solvus), and **(2)** coherent second-phase precipitates.",
        "Three sequential heat-treatment steps produce peak age hardness (classic $2024$ $\\text{Al–4 wt\\% Cu}$):\n1. **Solutionizing:** Hold in single-phase $\\alpha$ field ($\\sim 500\\,^\\circ\\text{C}$) to dissolve all coarse $\\theta\\;(\\text{CuAl}_2)$.\n2. **Quenching:** Rapidly cool to room temperature to trap a **supersaturated solid solution ($\\alpha_{\\text{SSSS}}$)** plus excess quenched-in vacancies.\n3. **Aging ($130\\text{–}190\\,^\\circ\\text{C}$):** Controlled precipitation proceeds along the sequence $\\alpha_{\\text{SSSS}} \\to \\text{GP Zones} \\to \\theta'' \\to \\theta' \\to \\theta\\;(\\text{CuAl}_2)$. Peak strength occurs near coherent/semicoherent $\\theta''/\\theta'$ where dislocations must cut or Orowan-bow around densely spaced obstacles; **overaging** coarsens $\\theta$ (Ostwald ripening), lowering strength.",
        "Other vital non-ferrous systems in GATE MT:\n- **Brasses ($\\text{Cu–Zn}$) & Bronzes ($\\text{Cu–Sn, Cu–Al, Cu–Be}$):** $\\text{Cu–Be}$ is precipitation-hardenable and non-sparking.\n- **Titanium ($\\text{Ti–6Al–4V}$):** $\\alpha + \\beta$ dual-phase alloy where Al stabilizes $\\alpha$-HCP and V stabilizes $\\beta$-BCC.\n- **Ni-base Superalloys (Inconel, René):** Coherent ordered $L1_2$ $\\gamma'$ ($\\text{Ni}_3(\\text{Al,Ti})$) precipitates inside an FCC $\\gamma$ matrix deliver unique positive yield-strength anomaly and creep resistance past $1000\\,^\\circ\\text{C}$.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm11-ex1",
      title: "Designing an Age-Hardening Heat Treatment on a Phase Diagram",
      problem:
        "In a binary $\\text{A–B}$ eutectic system, maximum solid solubility of $B$ in $\\alpha$ is $6.0\\text{ wt\\% B}$ at the eutectic temperature $548\\,^\\circ\\text{C}$, dropping to $0.5\\text{ wt\\% B}$ at $200\\,^\\circ\\text{C}$. Can a $\\text{4.0 wt\\% B}$ alloy be precipitation hardened? Outline the exact temperatures.",
      steps: [
        "Check solubility requirement: $4.0\\text{ wt\\% B}$ lies below the maximum solubility limit ($6.0\\%$) at $548\\,^\\circ\\text{C}$ and well above the room/$200\\,^\\circ\\text{C}$ solvus ($0.5\\%$). Yes, it is age-hardenable.",
        "**Step 1 (Solutionize):** Heat into the single-phase $\\alpha$ region—between the solvus of $4\\%\\text{ B}$ (say $\\sim 500\\,^\\circ\\text{C}$) and strictly below $548\\,^\\circ\\text{C}$ (never exceed the eutectic $548\\,^\\circ\\text{C}$ or grain-boundary incipient melting destroys the part!).",
        "**Step 2 (Quench):** Rapid water quench to $25\\,^\\circ\\text{C}$ retaining $\\alpha_{\\text{SSSS}}$ with $4\\%\\text{ B}$.",
        "**Step 3 (Artificial Age):** Reheat to an intermediate two-phase temperature (typically $150\\text{–}220\\,^\\circ\\text{C}$) to nucleate fine coherent $\\beta$ precipitates to peak hardness without overaging.",
      ],
      answer:
        "Yes: solutionize inside single-phase $\\alpha$ ($< 548\\,^\\circ\\text{C}$), water-quench to form $\\alpha_{\\text{SSSS}}$, and age at $\\sim 160\\text{–}200\\,^\\circ\\text{C}$.",
    },
    {
      id: "pm11-ex2",
      title: "Mitigating Weld Decay (Sensitization) in 304 Stainless Steel",
      problem:
        "After arc welding, a $304$ austenitic stainless steel pipe ($0.07\\text{ wt\\% C},\\; 18\\%\\text{ Cr},\\; 8\\%\\text{ Ni}$) suffers rapid intergranular corrosion in a band $5\\text{ mm}$ away from the weld fusion line. Explain why and list two metallurgical cures.",
      steps: [
        "The band $5\\text{ mm}$ away sits in the Heat-Affected Zone (HAZ) cooled through $500\\text{–}850\\,^\\circ\\text{C}$. Carbon diffuses quickly to austenite grain boundaries and combines with Cr to precipitate $\\text{Cr}_{23}\\text{C}_6$.",
        "Because Cr diffuses much slower than C, regions immediately adjacent to the grain boundary drop below $11\\text{ wt\\% Cr}$ (depassivated), becoming anodic to the passivated grain interiors.",
        "**Cures:** (1) Switch to low-carbon $304\\text{L}$ ($<0.03\\%\\text{ C}$); (2) use stabilized grades $321\\;(\\text{Ti})$ or $347\\;(\\text{Nb})$ that tie up carbon as inert TiC/NbC instead of $\\text{Cr}_{23}\\text{C}_6$; or (3) post-weld solution anneal at $1050\\,^\\circ\\text{C}$ + water quench.",
      ],
      answer:
        "Sensitization drains grain-boundary Cr below $11\\%$ via $\\text{Cr}_{23}\\text{C}_6$; cure via $304\\text{L}$, Ti/Nb stabilization ($321/347$), or solution annealing.",
    },
  ],
  checkpoints: [
    {
      id: "pm11-q1",
      prompt: "Which addition converts brittle flake graphite in gray cast iron into spherical nodules in ductile (SG) cast iron?",
      options: ["Sulphur ($>0.3\\%$)", "Magnesium or Cerium inoculation", "Chromium carbide", "High phosphorus"],
      correctIndex: 1,
      explanation:
        "Trace Mg ($\\sim 0.04\\text{–}0.06\\%$) or Ce scavenges S/O and alters graphite growth surface energy to form rounded spheroids rather than sharp flakes.",
    },
    {
      id: "pm11-q2",
      prompt: "What happens if an age-hardenable $\\text{Al–4 wt\\% Cu}$ alloy is inadvertently heated slightly above the eutectic temperature during solutionizing?",
      options: [
        "Higher peak aged hardness",
        "Grain-boundary incipient melting (burning) permanently ruins ductility",
        "Martensite forms directly",
        "GP zones coarsen slowly",
      ],
      correctIndex: 1,
      explanation:
        "Any segregates near eutectic pockets melt at $548\\,^\\circ\\text{C}$, creating embrittled liquid films along grain boundaries.",
    },
    {
      id: "pm11-q3",
      prompt: "Why do Ni-base superalloys retain high strength above $1000\\,^\\circ\\text{C}$?",
      options: [
        "Solid-solution hardening by carbon",
        "Coherent $L1_2$-ordered $\\gamma'\\;(\\text{Ni}_3(\\text{Al,Ti}))$ precipitates exhibiting anomalous yield-stress increase with $T$",
        "Transformation into BCC ferrite",
        "Low diffusivity of hydrogen",
      ],
      correctIndex: 1,
      explanation:
        "Cross-slip locking of superdislocations in ordered $\\gamma'\\;(\\text{Ni}_3\\text{Al})$ causes yield strength to actually rise up to $\\sim 800\\,^\\circ\\text{C}$, resisting creep.",
    },
  ],
};
