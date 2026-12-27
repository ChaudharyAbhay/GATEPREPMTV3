import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-04",
  number: 4,
  partLabel: "Part II · Metallurgical Fundamentals",
  title: "Plastic Deformation of Single Crystals (Slip & Twinning)",
  subtitle:
    "Deformation by slip vs. lattice rotation during constrained gripping, critical resolved shear stress (Schmid's law), cross-slip & stacking-fault energy, and mechanical twinning.",
  sourceRefs: ["George E. Dieter Ch. 4 (§4-1–§4-12)"],
  estimatedMins: 24,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "single crystal slip Schmid twinning stacking fault energy cross slip",
  sections: [
    {
      id: "me04-s1",
      heading: "4.1 Slip Systems, Schmid's Law & Crystal Lattice Rotation",
      body: [
        "Stretching an unconstrained Zn single crystal pulls it out cleanly like a tilted deck of cards along parallel basal $(0001)$ **slip steps**. Notice what happens in a real tensile machine whose rigid grips keep the pull axis collinear: because the active slip plane shears diagonally while ends stay aligned, **the slip direction progressively rotates *toward* the tensile axis** (altering $\\phi$ and $\\lambda$ dynamically during pulling—causing **geometrical softening** or **overshoot** onto conjugate slip systems!).",
        "Resolved shear stress obeys Schmid's Law $\\tau_R = \\sigma\\cos\\phi\\cos\\lambda$, activating first when $\\tau_R = \\tau_{\\text{crss}}$. Note **Schmid's Law** assumes non-glide stress components don't affect $\\tau_{\\text{crss}}$—which works beautifully for FCC crystals yet breaks subtly in BCC due to non-planar $1/2\\langle 111\\rangle$ screw cores (**tension–compression asymmetry**!).",
      ],
      diagram: {
        id: "schmid-slip-twin",
        title: "Interactive Single-Crystal Schmid Factor Geometry",
        source: "Dieter Ch. 4 / Callister §7.5",
        caption:
          "Adjust slip plane normal angle $\\phi$ to observe how resolved shear stress $\\tau_R = \\sigma\\cos\\phi\\cos\\lambda$ peaks at $45^\\circ$ and drops to zero at $0^\\circ$ or $90^\\circ$.",
      },
    },
    {
      id: "me04-s2",
      heading: "4.2 Deformation by Mechanical Twinning vs. Slip",
      body: [
        "When slip systems are scarce (HCP $\\text{Mg, Zn, Zr}$), strain rate is ultrahigh (**shock/impact**), or temperature drops cryogenic, metals activate **mechanical twinning**—shearing an entire volume fraction of the crystal into a exact **mirror-image orientation** across a twin plane ($K_1$) along twinning direction ($\\eta_1$). Compare slip and twinning sharply:",
      ],
      table: {
        caption: "Table 4.1 — Slip vs. Mechanical Twinning (Dieter Ch. 4)",
        headers: ["Characteristic", "Dislocation Slip", "Mechanical Twinning"],
        rows: [
          ["**Atomic Displacement**", "Discrete whole multiples of Burgers vector $n\\,\\mathbf{b}$ on widely spaced slip planes", "Uniform **fractional** sub-Burgers shear proportional to distance from twin boundary across *every* plane"],
          ["**Lattice Orientation**", "Orientation across slip band stays **identical** to matrix (unless gripped rotation occurs)", "Twinned region jumps abruptly to a **mirror-image** crystal orientation"],
          ["**Strain Contribution**", "Huge strains ($>100\\%$) achievable smoothly", "Limited shear strain itself ($\\gamma \\approx 0.1\\text{–}0.7$), YET **reorients** unfavorable grains into easy-slip orientations!"],
          ["**Stress Curve & Sound**", "Smooth continuous curve", "Distinct **serrated drops** + audible clicking ('**tin cry**' in Sn/Mg/Zn!)"],
        ],
      },
      note: {
        title: "Stacking-Fault Energy (SFE) & Cross-Slip",
        text: "A full $\\frac{a}{2}\\langle 110\\rangle$ FCC dislocation splits into two **Shockley partials** separated by a ribbon of HCP stacking fault whose width scales as $1/\\gamma_{\\text{SF}}$. **High-SFE metals (Al $\\sim 166\\text{ mJ/m}^2$)** keep partials close together, letting screws **cross-slip** effortlessly; **low-SFE alloys ($\\alpha$-brass, 304 stainless $\\sim 20\\text{ mJ/m}^2$)** split partials wide apart, suppressing cross-slip, promoting planar slip, high work hardening, and prolific **annealing/mechanical twins**!",
      },
    },
  ],
  workedExamples: [
    {
      id: "me04-ex1",
      title: "Maximum Tensile Load Without Slip in a Hard-Oriented FCC Crystal",
      problem:
        "Calculate the maximum Schmid factor among all $12$ $\\{111\\}\\langle 1\\bar{1}0\\rangle$ systems when an FCC single crystal is pulled strictly along $[001]$. If $\\tau_{\\text{crss}} = 1.5\\text{ MPa}$, find tensile yield stress $\\sigma_y$.",
      steps: [
        "Pick representative plane $(111)$ and slip direction $[10\\bar{1}]$ (dot product $1 - 0 - 1 = 0$, valid!).",
        "Angle between $[001]$ and $(111)$ normal $[111]$: $\\cos\\phi = \\frac{1}{\\sqrt{3}}$.",
        "Angle between $[001]$ and $[10\\bar{1}]$: $\\cos\\lambda = \\frac{-1}{\\sqrt{2}}$ (magnitude $1/\\sqrt{2}$).",
        "Schmid factor $= \\frac{1}{\\sqrt{3}}\\cdot\\frac{1}{\\sqrt{2}} = \\frac{1}{\\sqrt{6}} = 0.4082$ (shared symmetrically by $8$ systems simultaneously!).",
        "Tensile yield stress: $\\sigma_y = 1.5 / 0.4082 = 3.67\\text{ MPa}$.",
      ],
      answer: "Schmid factor $= 0.408$, $\\sigma_y = 3.67\\text{ MPa}$.",
    },
    {
      id: "me04-ex2",
      title: "SFE Control of Work Hardening & Deformation Mode in FCC Alloys",
      problem:
        "Why does cold rolling $70/30$ $\\alpha$-brass ($\\gamma_{\\text{SF}} \\approx 14\\text{ mJ/m}^2$) work-harden far faster than rolling pure aluminium ($\\gamma_{\\text{SF}} \\approx 166\\text{ mJ/m}^2$)?",
      steps: [
        "Low stacking-fault energy widens Shockley partial separation ($d \\propto Gb^2 / \\gamma_{\\text{SF}}$) dramatically in $\\alpha$-brass.",
        "Wide partials cannot recombine easily to **cross-slip** around forest obstacles, trapping dislocations inside planar arrays (dynamic recovery is suppressed $\\implies$ sustained steep work hardening & TWIP/twinning!).",
      ],
      answer: "Wide partial separation in low-SFE brass blocks cross-slip recovery, forcing rapid work hardening.",
    },
  ],
  checkpoints: [
    {
      id: "me04-q1",
      prompt: "When a gripped single crystal undergoes tensile slip, how does the crystal's active slip direction rotate relative to the tensile pull axis?",
      options: [
        "Perpendicular to tensile axis",
        "Toward the tensile axis ($\\lambda$ decreases)",
        "Never rotates under tension",
        "Always switches crystal lattice to BCC",
      ],
      correctIndex: 1,
      explanation: "Axial constraint rotates the sheared planes so the slip direction aligns closer toward the tensile axis (while under compression, slip plane normals rotate toward the compression axis!).",
    },
    {
      id: "me04-q2",
      prompt: "Adding $30\\%$ Zn to copper lowers stacking-fault energy sharply. What is the immediate effect on dislocation behavior?",
      options: [
        "Partials pinch together and cross-slip becomes effortless",
        "Wide stacking-fault ribbons form between Shockley partials, inhibiting cross-slip and boosting planar work hardening",
        "Vacancies disappear",
        "Slip planes convert from $\\{111\\}$ to $\\{100\\}$",
      ],
      correctIndex: 1,
      explanation: "Spacing $d \\propto 1/\\gamma_{\\text{SF}}$ widens, raising the activation barrier to constrict partials for cross-slip.",
    },
    {
      id: "me04-q3",
      prompt: "Why does mechanical twinning play a far larger role in room-temperature deformation of Magnesium (HCP) than Aluminium (FCC)?",
      options: [
        "Mg has higher melting point",
        "HCP Mg lacks the 5 independent slip systems needed for arbitrary polycrystalline strain compatibility, so twinning reorients grains to unlock slip",
        "Al cannot form stacking faults",
        "Mg has zero Peierls stress",
      ],
      correctIndex: 1,
      explanation: "With only 3 easy $(0001)\\langle 11\\bar{2}0\\rangle$ basal systems ($2$ independent!), HCP polycrystals invoke $\\{10\\bar{1}2\\}$ twinning to satisfy $c$-axis strain.",
    },
  ],
};
