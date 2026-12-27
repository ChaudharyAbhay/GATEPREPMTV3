import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-05",
  number: 5,
  partLabel: "Part II · Metallurgical Fundamentals",
  title: "Plastic Deformation of Polycrystalline Aggregates & Hardening",
  subtitle:
    "Taylor compatibility factor (M ≈ 3.06), Hall–Petch & Ashby geometric dislocations, Cottrell atmospheres, yield-point & dynamic strain aging (PLC), Orowan precipitation bypassing & Bauschinger.",
  sourceRefs: ["George E. Dieter Ch. 5 (§5-1–§5-13)"],
  estimatedMins: 28,
  practiceSubject: "Mechanical Metallurgy",
  practiceQuery: "Taylor factor Hall-Petch Cottrell strain aging Orowan Bauschinger texture",
  sections: [
    {
      id: "me05-s1",
      heading: "5.1 Grain Compatibility (von Mises / Taylor Factor) & Hall–Petch",
      body: [
        "Notice why a polycrystalline bar must be far stronger than a single crystal! Each grain sits welded tightly to differently oriented neighbors: to maintain grain-boundary compatibility without opening cracks under arbitrary general plastic strain, **von Mises** proved every grain needs **at least $5$ independent slip systems**! Averaging over random crystal orientations gives **Taylor's orientation factor $M$**:",
        "$$\\sigma_y = M\\,\\tau_{\\text{crss}} \\qquad (M = 3.06\\text{ for random FCC/BCC})$$",
        "When dislocations pile up against a grain boundary, concentrating stress $n\\tau_{\\text{eff}}$ at the tip triggers slip in the neighboring grain, producing the **Hall–Petch relation** ($\\sigma_y = \\sigma_0 + k_y d^{-1/2}$) until ultrananocrystalline $d < 10\\text{–}15\\text{ nm}$ reverses via grain-boundary sliding (**inverse Hall–Petch**).",
      ],
      diagram: {
        id: "dislocation-hall-petch",
        title: "Interactive Grain-Boundary Pile-Up & Hall–Petch Explorer",
        source: "Dieter Ch. 5 & Ch. 6",
        caption:
          "Adjust grain diameter $d$ and friction stress $\\sigma_0$ to trace yield scaling $\\sigma_y = \\sigma_0 + k_y d^{-1/2}$ alongside Taylor grain-boundary obstacle spacing.",
      },
    },
    {
      id: "me05-s2",
      heading: "5.2 Yield Point Phenomenon, Strain Aging, Orowan & Bauschinger Effect",
      body: [
        "- **Yield Point Phenomenon & Strain Aging:** In annealed low-C steel, small interstitial $\\text{C}$ and $\\text{N}$ atoms segregate beneath tensile core zones of edge dislocations (**Cottrell atmosphere**), sharply locking them! Applied stress spikes to **upper yield** until dislocations break free (or nucleate fresh ones), plunging suddenly to **lower yield** while propagating **Lüders bands**. Letting deformed steel rest (static) or pulling near $150\\text{–}300\\,^\\circ\\text{C}$ (**dynamic strain aging / Portevin–Le Chatelier serrations**) lets C/N re-lock dislocations, causing **blue brittleness** and stretcher strains!\n- **Particle Cutting vs. Orowan Looping:** When coherent precipitates are tiny and soft, dislocations **shear/cut** through them ($\\Delta\\tau \\propto \\sqrt{r f}$). Once precipitates grow large or hard/incoherent beyond critical radius, bowing dislocations loop *around* particles leaving Orowan rings (**Orowan bypassing**, $\\Delta\\tau \\approx \\frac{Gb}{\\lambda}$ where $\\lambda$ is edge-to-edge particle spacing)!\n- **Bauschinger Effect & Deformation Textures:** Reversing load direction right after plastic tension lowers compressive yield stress ($\\sigma_{y,\\text{rev}} < \\sigma_{y,\\text{fwd}}$) because forward dislocation **pile-up back-stresses** immediately assist reverse slip! Heavy rolling aligns crystal grains toward preferred crystallographic directions (**textures**, e.g., **brass $\\{110\\}\\langle\\bar{1}12\\rangle$**, **copper $\\{112\\}\\langle 11\\bar{1}\\rangle$**, **Goss $\\{110\\}\\langle 001\\rangle$**, or annealing **cube $\\{100\\}\\langle 001\\rangle$**) causing planar earing anisotropy.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me05-ex1",
      title: "Orowan Bypass Strengthening vs. Particle Spacing",
      problem:
        "An oxide-dispersion-strengthened (ODS) nickel alloy ($G = 78\\text{ GPa},\\; b = 0.25\\text{ nm}$) contains impenetrable $\\text{Y}_2\\text{O}_3$ dispersoids spaced $\\lambda = 80\\text{ nm}$ apart edge-to-edge. Estimate the tensile Orowan strengthening increment $\\Delta\\sigma \\approx M(Gb/\\lambda)$ using Taylor factor $M = 3.0$.",
      steps: [
        "Compute shear Orowan stress: $\\Delta\\tau = \\frac{Gb}{\\lambda} = \\frac{(78\\times 10^9\\text{ Pa})(0.25\\times 10^{-9}\\text{ m})}{80\\times 10^{-9}\\text{ m}} = \\frac{19.5}{80\\times 10^{-9}} = 243.8\\text{ MPa}$.",
        "Wait—check exponent carefully! Numerator $Gb = 78 \\times 0.25 = 19.5\\text{ N/m}$. Divide by $80 \\times 10^{-9}\\text{ m}$ gives $2.438 \\times 10^8\\text{ Pa} = 243.8\\text{ MPa}$ shear! Wait: realistic Orowan uses $\\alpha\\, G b / \\lambda$ or factor $M$? If $M = 3.0$, $\\Delta\\sigma \\approx 3 \\times 243.8 = 731\\text{ MPa}$ (huge strengthening—explaining why ultrafine nano-oxide spacing $50\\text{–}100\\text{ nm}$ makes ODS turbine alloys rock-strong at $1100\\,^\\circ\\text{C}$!).",
      ],
      answer: "$\\Delta\\tau_{\\text{Orowan}} = 244\\text{ MPa}$, tensile increment $\\Delta\\sigma \\approx 731\\text{ MPa}$.",
    },
    {
      id: "me05-ex2",
      title: "Transition from Precipitate Cutting to Orowan Looping (Peak Aging)",
      problem:
        "Show graphically/conceptually why peak strength in an age-hardening curve occurs right where precipitate shearing (cutting) gives way to Orowan bowing.",
      steps: [
        "At fixed precipitate volume fraction $f$, coarsening particle radius $r$ increases interparticle spacing $\\lambda \\propto r / \\sqrt{f}$.",
        "Coherent cutting stress scales as $\\Delta\\tau_{\\text{cut}} \\propto (f r)^{1/2}$ (**rises** with $r$); Orowan looping stress scales as $\\Delta\\tau_{\\text{Orowan}} \\propto Gb\\sqrt{f} / r$ (**drops** with $r$!).",
        "Whichever mechanism requires **less stress** activates! Thus strength climbs up the cutting curve until intersecting the falling Orowan hyperbola right at **peak aging**.",
      ],
      answer: "Peak aged strength sits at the crossover where $\\Delta\\tau_{\\text{cut}}(r) = \\Delta\\tau_{\\text{Orowan}}(r)$.",
    },
  ],
  checkpoints: [
    {
      id: "me05-q1",
      prompt: "According to the von Mises polycrystal compatibility criterion, how many **independent slip systems** are required for a random grain inside an aggregate to undergo arbitrary shape change without cavitation?",
      options: ["$2$", "$3$", "$5$", "$12$"],
      correctIndex: 2,
      explanation: "Because a symmetric plastic strain tensor has $6$ components minus $1$ volume constancy constraint ($\\sum d\\varepsilon_i = 0$), exactly **$5$ independent slip systems** are mandatory.",
    },
    {
      id: "me05-q2",
      prompt: "When a pre-strained bar is immediately unloaded and compressed in the opposite direction, yield stress is noticeably lower than initial forward flow stress. This phenomenon is called:",
      options: ["Portevin–Le Chatelier effect", "Bauschinger effect", "Hall–Petch effect", "Kirkendall effect"],
      correctIndex: 1,
      explanation: "Stored long-range internal back-stresses from forward dislocation pile-ups aid reverse yielding (**Bauschinger effect**).",
    },
    {
      id: "me05-q3",
      prompt: "Adding $0.05\\%$ Ti or heating stabilized IF steel avoids 'stretcher-strain' Lüders markings during deep-drawing stamping of car body panels because:",
      options: [
        "Titanium triples Young's modulus",
        "Titanium ties up free interstitial C and N as stable $\\text{Ti(C,N)}$, eliminating Cottrell locking and the discontinuous upper/lower yield drop",
        "It creates a pure HCP crystal lattice",
        "It increases grain size to $1\\text{ mm}$",
      ],
      correctIndex: 1,
      explanation: "Scavenging free solute C/N suppresses static & dynamic strain aging and Lüders band surface roughness.",
    },
  ],
};
