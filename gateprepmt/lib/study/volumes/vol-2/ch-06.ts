import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "pt-06",
  number: 6,
  title: "Diffusionless Transformations & Tempering of Martensite",
  subtitle:
    "Characteristics of military (athermal) martensite, Bain fcc → bct distortion & invariant-plane strain, $T_0$ vs. $M_s$ undercooling, lath vs. plate morphology, shape-memory, and tempering stages.",
  sourceRefs: ["Porter & Easterling Ch. 6 (§6.1–§6.7)"],
  estimatedMins: 26,
  practiceSubject: "Physical Metallurgy",
  practiceQuery: "martensite Bain invariant plane T0 Ms tempering shape memory",
  sections: [
    {
      id: "pt06-s1",
      heading: "6.1 Civilian vs. Military Transformations & Bain Distortion",
      body: [
        "Diffusional transformations (pearlite, precipitation) are **civilian**: atoms jump randomly one by one over many atomic spacings. **Martensitic transformations** are **military**: billions of atoms shift simultaneously by less than one interatomic distance via a coordinated homogeneous **shear**, maintaining identical chemical composition and crystal correspondence across a flat **habit plane**.",
        "How does **FCC $\\gamma$-Fe** transform into **BCT martensite** without atom-by-atom diffusion? **Edgar Bain (1924)** showed that an elongated BCT cell already sits tucked inside two adjacent FCC unit cells with $c_{\\text{FCC}} = a_0$ and $a_{\\text{BCT}} = a_0 / \\sqrt{2}$! Compressing the $c$-axis by $\\sim 20\\%$ and expanding the two $a$-axes by $\\sim 12\\%$ directly creates BCT ferrite (**Bain strain**).",
        "Crucially, Bain strain alone would misalign the interface badly with parent austenite, creating catastrophic macroscopic strain. Nature solves this by combining the Bain shear with a second **lattice-invariant shear** (either fine internal **slip** in low-C lath martensite or fine internal **twinning** in high-C plate martensite) so the overall macroscopic boundary remains an undistorted, unrotated **Invariant-Plane Strain (IPS)** habit plane (e.g., $\\{111\\}_\\gamma$ or $\\{225\\}_\\gamma$).",
      ],
    },
    {
      id: "pt06-s2",
      heading: "6.2 Thermodynamics ($T_0$ vs. $M_s$) & Carbon Effect",
      body: [
        "Even without compositional change, FCC austenite and BCC/BCT ferrite have equal Gibbs free energy at an equilibrium **partitionless temperature $T_0$** ($G_\\gamma = G_{\\alpha'}$). Why doesn't martensite start immediately upon cooling to $T_0$? Because forming a coherent shear plate costs huge elastic strain energy + twin/slip interface energy! Consequently, austenite must undercool several hundred degrees below $T_0$ to **$M_s$** until $\\Delta G^{\\gamma\\to\\alpha'}$ exceeds this non-chemical barrier ($\\sim 1200\\text{ J/mol}$ in Fe–C).",
        "- **Tetragonality:** Trapped octahedral carbon stretches the BCT $c$-axis and slightly contracts $a$: $c/a = 1.000 + 0.045\\,(\\text{wt\\% C})$.\n- **Andrews Empirical $M_s$ Formula:** $M_s\\,(^\\circ\\text{C}) = 539 - 423\\text{C} - 30.4\\text{Mn} - 17.7\\text{Ni} - 12.1\\text{Cr} - 7.5\\text{Mo}$ (nearly every solute except Co/Al depresses $M_s$, with carbon exerting the strongest effect!).",
      ],
      note: {
        title: "Shape-Memory Alloys (Nitinol $\\text{NiTi}$)",
        text: "In thermoelastic martensite (ordered $\\text{NiTi}$), boundaries are glissile and twin variants reorient effortlessly under stress. Deforming cold twinned martensite and heating gently above **$A_f$** reverses the crystallographic path cleanly back to the single parent austenite orientation, recovering $6\\text{–}8\\%$ strain (**Shape Memory Effect**) or exhibiting rubber-like **superelasticity** just above $A_f$.",
      },
    },
    {
      id: "pt06-s3",
      heading: "6.3 Four Stages of Tempering Ferrous Martensite",
      body: [
        "Reheating quenched martensite lets trapped carbon escape along four progressive stages:",
      ],
      table: {
        caption: "Table 6.1 — Stages of Tempering in Carbon Steels (Porter & Easterling §6.6)",
        headers: ["Stage & Temperature", "Microstructural Reaction", "Mechanical Effect"],
        rows: [
          ["**Stage 1 ($100\\text{–}250\\,^\\circ\\text{C}$)**", "C segregates to dislocations; low-C martensite precipitates coherent HCP **$\\varepsilon$-carbide** ($\\text{Fe}_{2.4}\\text{C}$)", "Internal stress drops slightly; high hardness ($>60\\text{ HRC}$) retained"],
          ["**Stage 2 ($200\\text{–}300\\,^\\circ\\text{C}$)**", "**Retained austenite decomposes** into bainitic ferrite + cementite", "Slight dimensional expansion; watch $300\\,^\\circ\\text{C}$ tempered martensite embrittlement (TME) with P/S/N"],
          ["**Stage 3 ($250\\text{–}350\\,^\\circ\\text{C}$)**", "$\\varepsilon$-carbide + BCT matrix convert into equilibrium **$\\alpha$-ferrite + $\\text{Fe}_3\\text{C}$**", "Loss of BCT tetragonality; toughness rises while strength softens moderately"],
          ["**Stage 4 ($400\\text{–}700\\,^\\circ\\text{C}$)**", "Cementite **spheroidizes & coarsens**; alloy steels (Cr, Mo, V, W) form fine alloy carbides (**secondary hardening** at $\\sim 500\\text{–}600\\,^\\circ\\text{C}$)", "Ductility & toughness peak; secondary hardening preserves hot hardness in HSS tools"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      id: "pt06-ex1",
      title: "Calculating BCT Tetragonality and Ms Temperature of 4340 Steel",
      problem:
        "An AISI $4340$ steel contains $0.40\\%\\text{ C},\\; 0.70\\%\\text{ Mn},\\; 1.80\\%\\text{ Ni},\\; 0.80\\%\\text{ Cr},\\; 0.25\\%\\text{ Mo}$ (in wt%). Estimate its as-quenched martensite tetragonality $c/a$ and $M_s$ temperature using Andrews' linear equation.",
      steps: [
        "Tetragonality: $c/a = 1 + 0.045(0.40) = 1.018$ ($1.8\\%$ axial distortion).",
        "Compute Andrews $M_s$: $539 - 423(0.40) - 30.4(0.70) - 17.7(1.80) - 12.1(0.80) - 7.5(0.25)$.",
        "Subtract terms: $539 - 169.2 - 21.28 - 31.86 - 9.68 - 1.88 = 305.1\\,^\\circ\\text{C}$.",
      ],
      answer: "$c/a = 1.018$, $M_s \\approx 305\\,^\\circ\\text{C}$.",
    },
    {
      id: "pt06-ex2",
      title: "Distinguishing Lath vs. Plate Martensite in Carbon Steels",
      problem:
        "Why does quenching an $0.20\\text{ wt\\% C}$ steel form tangled **dislocated laths**, whereas quenching a $1.20\\text{ wt\\% C}$ steel forms brittle **internally twinned plates** containing retained austenite?",
      steps: [
        "At $0.20\\%\\text{ C}$, $M_s$ is high ($\\sim 450\\,^\\circ\\text{C}$), where slip critical resolved shear stress in ferrite is low $\\Rightarrow$ lattice-invariant shear occurs easily by **dislocation slip** (tough lath packets).",
        "At $1.20\\%\\text{ C}$, solid-solution carbon drastically strengthens ferrite and drops $M_s$ toward room temperature ($\\sim 100\\,^\\circ\\text{C}$). Slip becomes too difficult relative to **mechanical twinning** $\\Rightarrow$ brittle twinned lenticular plates + unconverted retained austenite because $M_f < 25\\,^\\circ\\text{C}$.",
      ],
      answer:
        "High $M_s$ + low flow stress at low C favors **slip (laths)**; high C strengthens the lattice & drops $M_s$, forcing **twinning (plates)** plus retained $\\gamma$.",
    },
  ],
  checkpoints: [
    {
      id: "pt06-q1",
      prompt: "In the Bain model of FCC $\\to$ BCT martensite transformation, what is the role of the secondary lattice-invariant shear (slip or twinning)?",
      options: [
        "To drive carbon diffusion out of octahedral sites",
        "To preserve an undistorted, unrotated macroscopic habit plane (Invariant-Plane Strain)",
        "To raise $T_0$ above $727\\,^\\circ\\text{C}$",
        "To convert cementite into graphite",
      ],
      correctIndex: 1,
      explanation:
        "Pure Bain strain leaves no unstretched planes; combining it with fine slip or twinning produces an invariant macroscopic habit plane minimizing long-range strain energy.",
    },
    {
      id: "pt06-q2",
      prompt: "Why do Cr–Mo–V high-speed tool steels show a secondary hardness peak when tempered around $500\\text{–}600\\,^\\circ\\text{C}$?",
      options: [
        "BCT tetragonality increases upon heating",
        "Substitutional Cr/Mo/V atoms gain mobility around $500\\,^\\circ\\text{C}$ and precipitate nanoscale coherent alloy carbides replacing coarse $\\text{Fe}_3\\text{C}$",
        "Retained austenite transforms into soft pearlite",
        "Oxygen dissolves into ferrite",
      ],
      correctIndex: 1,
      explanation:
        "Unlike iron, carbide-forming solutes (V, Mo, Cr, W) diffuse sluggishly until $\\sim 500\\,^\\circ\\text{C}$, then nucleate ultrafine MC/$\\text{M}_2$C dispersions (**secondary hardening**).",
    },
    {
      id: "pt06-q3",
      prompt: "Increasing carbon content from $0.4\\text{ wt\\%}$ to $1.0\\text{ wt\\%}$ in plain carbon steel causes:",
      options: [
        "Higher $M_s$ and lower $c/a$",
        "Lower $M_s$, higher $c/a$, and a shift from lath to twinned plate martensite",
        "Lower $M_f$ above $400\\,^\\circ\\text{C}$",
        "Zero retained austenite at room temperature",
      ],
      correctIndex: 1,
      explanation:
        "More interstitial carbon widens $c/a = 1 + 0.045\\text{C}$ and sharply lowers both $M_s$ and $M_f$.",
    },
  ],
};
