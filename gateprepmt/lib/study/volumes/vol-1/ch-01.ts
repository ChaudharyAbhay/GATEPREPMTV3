import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pm-01",
  number: 1,
  title: "Introduction & Classification of Engineering Materials",
  subtitle:
    "The processing–structure–properties–performance tetrahedron and how metals, ceramics, polymers, and composites differ at the atomic level.",
  sourceRefs: [
    "Callister Ch. 1 (§1.1–§1.6)",
    "Askeland Essentials Ch. 1",
    "V. Raghavan Ch. 1",
  ],
  estimatedMins: 18,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "structure properties microstructure",
  sections: [
    {
      id: "pm01-s1",
      heading: "1.1 Materials Science vs. Materials Engineering",
      body: [
        "Every machine, turbine blade, bridge girder, or microelectronic chip is limited by the materials from which it is built. **Materials science** investigates the fundamental relationship between the **internal structure** of matter (at the subatomic, atomic, microscopic, and macroscopic scales) and its macroscopic **properties**.",
        "**Materials engineering**, building on that scientific foundation, designs or modifies the **processing** route so that a component exhibits the target **performance** during service (strength, corrosion resistance, thermal stability, cost, and recyclability).",
        "Imagine taking a bar of $0.8\\text{ wt\\%}$ carbon steel. The exact same chemical composition can be made soft enough to machine easily (coarse spheroidite/pearlite via furnace cooling) or hard enough to cut glass (martensite via rapid water quenching). Chemistry did not change—only **processing** changed **structure**, which transformed **properties** and **performance**.",
      ],
      note: {
        title: "The Four-Link Chain (MSE Tetrahedron)",
        text: "**Processing** $\\rightarrow$ **Structure** $\\rightarrow$ **Properties** $\\rightarrow$ **Performance**. Whenever a mechanical failure or property shift occurs in GATE problems, trace it back through which microstructural feature (grain size, phase fraction, dislocation density, or porosity) was altered during thermal or mechanical processing.",
      },
    },
    {
      id: "pm01-s2",
      heading: "1.2 Six Categories of Properties",
      body: [
        "Solid materials respond predictably when subjected to external stimuli. Engineering properties fall into six classical categories:",
        "1. **Mechanical**: response to applied load or force (elastic modulus $E$, yield strength $\\sigma_y$, ductility, toughness, fatigue, creep).\n2. **Electrical**: response to electric fields (conductivity $\\sigma$, resistivity $\\rho$, dielectric constant).\n3. **Thermal**: heat capacity $C_p$, thermal conductivity $k$, thermal expansion coefficient $\\alpha$.\n4. **Magnetic**: response to magnetic fields (susceptibility $\\chi$, saturation magnetization, coercivity).\n5. **Optical**: interaction with electromagnetic radiation (refractive index $n$, reflectivity, band-gap absorption).\n6. **Deteriorative**: chemical reactivity with environment (oxidation, aqueous corrosion, Stress Corrosion Cracking).",
      ],
    },
    {
      id: "pm01-s3",
      heading: "1.3 Classical Classification of Solid Materials",
      body: [
        "Based primarily on chemical makeup and atomic bonding, solid engineering materials are divided into three basic families—**Metals**, **Ceramics**, and **Polymers**—plus **Composites** (engineered combinations of two or more families) and **Advanced Materials** (semiconductors, biomaterials, smart materials, nanomaterials).",
      ],
      table: {
        caption: "Table 1.1 — Fundamental Comparison of Engineering Material Classes (Callister Ch. 1)",
        headers: ["Material Class", "Dominant Bonding", "Typical Structure", "Key Property Signature"],
        rows: [
          ["**Metals**", "Metallic (delocalized electron cloud)", "Dense crystalline (FCC, BCC, HCP)", "High stiffness & strength, ductile (non-directional bonds), high thermal & electrical conductivity, opaque"],
          ["**Ceramics**", "Ionic + Covalent (high bond energy)", "Crystalline or glassy oxide/carbide/nitride networks", "Very high hardness, high $T_m$, brittle at room temperature, thermal & electrical insulators"],
          ["**Polymers**", "Covalent backbone + van der Waals chains", "Long-chain macromolecules (semicrystalline or amorphous)", "Low density ($\\sim 0.9$–$2.0\\text{ g/cm}^3$), low $E$, high ductility, low $T_m$, insulators"],
          ["**Composites**", "Matrix + dispersed reinforcement interface", "Two-phase engineered macro/micro-architecture", "High specific strength ($\\sigma/\\rho$) and tailored directional stiffness"],
        ],
      },
    },
    {
      id: "pm01-s4",
      heading: "1.4 Length Scales of Internal Structure",
      body: [
        "Understanding why steels behave differently from alumina requires thinking across four structural length scales:",
        "- **Subatomic ($< 0.1\\text{ nm}$):** Electron orbital shells that govern magnetic moments and chemical valence.\n- **Atomic ($0.1\\text{–}0.5\\text{ nm}$):** Short-range bonding geometry and interatomic spacing.\n- **Microscopic ($1\\text{ nm–}1000\\,\\mu\\text{m}$):** Crystal unit cells, dislocations, precipitates, grain boundaries, and phase morphology—the central domain of Physical Metallurgy.\n- **Macroscopic ($> 1\\text{ mm}$):** Ingot macrosegregation, casting shrinkage cavities, weld heat-affected zones, and structural cracks visible to the naked eye or low-power optical inspection.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "pm01-ex1",
      title: "Connecting Structural Change to Material Performance (Liberty Ships Case Study)",
      problem:
        "During World War II, several welded Liberty cargo ships suffered catastrophic brittle fracture in cold North Atlantic waters even though tensile tests on the steel plate at room temperature showed generous ductility. Using the processing–structure–properties–performance framework, explain the root cause.",
      steps: [
        "Identify the **Property/Performance Failure**: Loss of impact toughness (high ductile-to-brittle transition temperature, DBTT) leading to unstable cleavage fracture under service stress at $0\\text{–}4\\,^\\circ\\text{C}$.",
        "Trace back to **Structure & Chemistry**: High sulphur/phosphorus impurity levels, coarse ferrite grain structure in early hull steels, and rigid continuous welded joints (unlike earlier riveted plates that arrested propagating cracks).",
        "Identify **Design/Processing Corrective Action**: Lower the DBTT by grain refinement, reducing impurities (especially $\\text{S}$ and $\\text{P}$), raising the $\\text{Mn/C}$ ratio, and adding crack-arresting design features.",
      ],
      answer:
        "Processing/alloy chemistry controls DBTT via microstructure; lowering impurities, refining grain size, and raising Mn/C restores low-temperature toughness.",
    },
    {
      id: "pm01-ex2",
      title: "Specific Stiffness Comparison (Metal vs. Ceramic vs. Composite)",
      problem:
        "Compare the specific stiffness ($E/\\rho$) of structural steel ($E = 207\\text{ GPa},\\; \\rho = 7.85\\text{ g/cm}^3$), aluminium alloy ($E = 70\\text{ GPa},\\; \\rho = 2.70\\text{ g/cm}^3$), and alumina $\\text{Al}_2\\text{O}_3$ ($E = 380\\text{ GPa},\\; \\rho = 3.95\\text{ g/cm}^3$).",
      steps: [
        "Compute $E/\\rho$ in $\\text{GPa}/(\\text{g/cm}^3)$ directly for consistent comparison:",
        "Steel: $207 / 7.85 = 26.37\\text{ GPa}\\cdot\\text{cm}^3/\\text{g}$.",
        "Aluminium: $70 / 2.70 = 25.93\\text{ GPa}\\cdot\\text{cm}^3/\\text{g}$.",
        "Alumina: $380 / 3.95 = 96.20\\text{ GPa}\\cdot\\text{cm}^3/\\text{g}$.",
      ],
      answer:
        "Steel ($26.4$) and Al ($25.9$) share nearly identical specific stiffness, whereas ionic/covalent $\\text{Al}_2\\text{O}_3$ ($96.2$) is roughly $3.7\\times$ stiffer per unit mass.",
    },
  ],
  checkpoints: [
    {
      id: "pm01-q1",
      prompt: "Which sequence accurately captures the central paradigm of Materials Science and Engineering?",
      options: [
        "Performance -> Composition -> Bonding -> Cost",
        "Processing -> Structure -> Properties -> Performance",
        "Structure -> Processing -> Geometry -> Density",
        "Properties -> Processing -> Lattice -> Performance",
      ],
      correctIndex: 1,
      explanation:
        "Processing history alters the internal structure, which sets measurable material properties and governs real-world component performance.",
    },
    {
      id: "pm01-q2",
      prompt: "Why are metals typically ductile at room temperature whereas ionic ceramics shatter under small tensile strains?",
      options: [
        "Metals have larger unit-cell volumes than ceramics",
        "Non-directional metallic bonding allows atomic planes to shear past each other without electrostatic repulsion",
        "Ceramics contain higher vacancy concentrations than metals",
        "Metals possess higher melting temperatures than all oxides",
      ],
      correctIndex: 1,
      explanation:
        "Delocalized electrons act as a uniform glue around positive ion cores so slip preserves bonding; shearing an ionic lattice brings like-charged ions face-to-face, causing electrostatic cleavage.",
    },
    {
      id: "pm01-q3",
      prompt: "Dislocations, grain boundaries, and precipitates belong to which structural length scale?",
      options: [
        "Subatomic scale ($< 0.1\\text{ nm}$)",
        "Microscopic scale ($1\\text{ nm–}1000\\,\\mu\\text{m}$)",
        "Nuclear scale ($10^{-15}\\text{ m}$)",
        "Macroscopic component scale ($> 1\\text{ cm}$)",
      ],
      correctIndex: 1,
      explanation:
        "Microstructural features range from nanometer-scale precipitates and dislocation cores up to tens/hundreds of micrometers for grains.",
    },
  ],
};
