import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "me-15",
  number: 15,
  partLabel: "Part IV · Plastic Forming",
  title: "Sheet-Metal Forming: Bending, Shearing & Deep Drawing",
  subtitle:
    "Blanking/piercing punch clearance & force, bending strain vs. springback, deep drawing ratio (LDR), plastic anisotropy R-value & planar ΔR earing, and Forming Limit Diagrams (FLD).",
  sourceRefs: ["George E. Dieter Ch. 22 (§22-1–§22-10)"],
  estimatedMins: 26,
  practiceSubject: "Manufacturing Processes",
  practiceQuery: "sheet metal bending springback deep drawing LDR anisotropy r-value earing FLD",
  sections: [
    {
      id: "me15-s1",
      heading: "15.1 Shearing, Bending Mechanics & Elastic Springback",
      body: [
        "Unlike heavy bulk forging/rolling, **sheet-metal forming** pushes thin sheets ($h \\sim 0.5\\text{–}3\\text{ mm}$) mostly under **biaxial plane stress** where **thinning necking** or **compressive flange wrinkling** ends the part!",
        "- **Shearing / Blanking:** Punch force $F_{\\text{shear}} \\approx 0.7\\, \\text{UTS}\\, L_{\\text{perim}} t$ (angled shear on punch slashes peak force cleanly!). Remember punch–die size rule: **punch size = hole diameter** for piercing, whereas **die opening = blank diameter** for blanking!\n- **Bending & Springback:** Outer bend fibers stretch tangentially ($\\varepsilon = \\frac{t}{2R + t}$); minimum bend radius before outer tension cracks is inversely proportional to sheet tensile ductility (%RA). Upon punch unloading, elastic recovery unbends the part slightly (**springback** $\\frac{R_i}{R_f} = 4\\left(\\frac{R_i\\sigma_y}{Et}\\right)^3 - 3\\left(\\frac{R_i\\sigma_y}{Et}\\right) + 1$)—more severe in **high-strength, low-modulus ($\\sigma_y / E$ large)** alloys like Ti or AHSS steels, requiring overbending or bottom coining!",
      ],
    },
    {
      id: "me15-s2",
      heading: "15.2 Deep Drawing, Plastic Strain Ratio (R) & Earing",
      body: [
        "A circular blank (diameter $D_0$) is clamped under a blankholder pressure (preventing **flange wrinkling**) and drawn into a cylindrical cup (punch diameter $D_p$). Draw severity is measured by **Limiting Drawing Ratio ($\\text{LDR} = D_{0,\\max}/D_p \\approx 2.0\\text{–}2.2$)** (limited when cup-wall axial tension tears out the bottom!).",
        "Look at why crystallographic sheet texture makes or breaks deep drawing (**Dieter §22-10**):\n- **Normal Anisotropy ($\\bar{R}$):** Ratio of width plastic strain to through-thickness thinning strain ($\\text{Lankford coefficient } R = \\varepsilon_w / \\varepsilon_t$). A **high average $\\bar{R} = \\frac{R_0 + 2R_{45} + R_{90}}{4} > 1.5\\text{–}2.0$** (**$\{111\}$ pancake texture in AK/IF deep-drawing steel!**) means the sheet resists through-thickness wall thinning violently while flowing easily radially in-plane $\\implies$ **huge boost in LDR!**\n- **Planar Anisotropy ($\\Delta R$):** Variation with rolling angle ($\\Delta R = \\frac{R_0 - 2R_{45} + R_{90}}{2}$). Nonzero $|\\Delta R|$ pulls higher at $0^\\circ/90^\\circ$ or $45^\\circ$, trimming scalloped wavy peaks called **earing** ($\\Delta R = 0$ eliminates ears!).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "me15-ex1",
      title: "Evaluating Normal Anisotropy R-Bar and Earing Tendency ΔR",
      problem:
        "Tensile coupons cut from an aluminum-killed automotive sheet at $0^\\circ, 45^\\circ,$ and $90^\\circ$ to the rolling direction measure Lankford strain ratios $R_0 = 1.90$, $R_{45} = 1.30$, and $R_{90} = 2.10$. Calculate $\\bar{R}$ and planar anisotropy $\\Delta R$, and predict ear locations on a deep-drawn cup.",
      steps: [
        "Normal anisotropy (mean drawability): $\\bar{R} = \\frac{R_0 + 2R_{45} + R_{90}}{4} = \\frac{1.90 + 2(1.30) + 2.10}{4} = \\frac{6.60}{4} = 1.65$ (excellent deep drawability!).",
        "Planar anisotropy (earing predictor): $\\Delta R = \\frac{R_0 - 2R_{45} + R_{90}}{2} = \\frac{1.90 - 2(1.30) + 2.10}{2} = \\frac{1.40}{2} = +0.70$.",
        "Since $\\Delta R > 0$ ($R_0, R_{90} > R_{45}$), **4 ears form at $0^\\circ$ and $90^\\circ$** (and $180^\\circ, 270^\\circ$) to the rolling direction!",
      ],
      answer: "$\\bar{R} = 1.65$ (strong resistance to wall thinning); $\\Delta R = +0.70$ (ears at $0^\\circ/90^\\circ$).",
    },
    {
      id: "me15-ex2",
      title: "Blanking Force vs. Die Design Dimension Rule",
      problem:
        "A $2.0\\text{ mm}$ thick cold-rolled steel sheet ($\\text{UTS} = 450\\text{ MPa}$) is blanked into $50\\text{ mm}$ circular washers ($C_{\\text{shear}} \\approx 0.7\\,\\text{UTS}$). Estimate punch blanking force (no angled shear) and specify which tool sets the $50.0\\text{ mm}$ diameter.",
      steps: [
        "Cut perimeter $L = \\pi D = \\pi(50\\text{ mm}) = 157.08\\text{ mm}$.",
        "Shearing area $A_s = L\\, t = 157.08 \\times 2.0 = 314.16\\text{ mm}^2$.",
        "Force: $F = 0.7(450\\text{ MPa})(314.16\\text{ mm}^2) = 98{,}960\\text{ N} \\approx 99.0\\text{ kN}$.",
        "Because the sheared slug pushed out is the desired washer product (**blanking**), **die opening $= 50.0\\text{ mm}$** (while punch is undersized by $2\\times$ clearance!).",
      ],
      answer: "Force $\\approx 99\\text{ kN}$; die opening diameter sets exact $50.0\\text{ mm}$ blank size.",
    },
  ],
  checkpoints: [
    {
      id: "me15-q1",
      prompt: "On a deep-drawing cup test, maximizing which crystallographic sheet parameter directly raises the **Limiting Drawing Ratio (LDR)** without wall tearing?",
      options: [
        "High planar anisotropy $|\\Delta R|$",
        "High normal anisotropy $\\bar{R}$ ($R = \\varepsilon_w/\\varepsilon_t > 1.5$, strong thinning resistance)",
        "Higher springback ratio $\\sigma_y/E$",
        "Zero blankholder force",
      ],
      correctIndex: 1,
      explanation: "High $\\bar{R}$ strengthens the drawn wall against through-thickness thinning while permitting effortless radial flange flow.",
    },
    {
      id: "me15-q2",
      prompt: "Why does Titanium sheet exhibit far greater elastic **springback** after cold U-bending than mild carbon steel of identical thickness and bend radius?",
      options: [
        "Titanium is HCP",
        "Titanium combines **high yield stress $\\sigma_y$** with **roughly half the Young's modulus $E$ ($110$ vs $210\\text{ GPa}$)**, doubling elastic strain $\\sigma_y/E$",
        "Titanium melts higher",
        "Steel has lower work hardening",
      ],
      correctIndex: 1,
      explanation: "Springback angle scales directly with $(\\sigma_y / E)(R_i / t)$, so high $\\sigma_y / E$ triples elastic springback.",
    },
    {
      id: "me15-q3",
      prompt: "On a **Forming Limit Diagram (FLD)** ($\\varepsilon_1$ vs. $\\varepsilon_2$), where does sheet necking failure tolerance drop to its **lowest** critical major strain $\\text{FLD}_0$?",
      options: [
        "Equal biaxial stretching ($\\varepsilon_1 = \\varepsilon_2 > 0$)",
        "**Plane-strain stretching** ($\\varepsilon_2 = 0$, minor strain zero)",
        "Pure drawing shear ($\\varepsilon_2 = -\\varepsilon_1$)",
        "Uniaxial tension ($\\varepsilon_2 = -0.5\\varepsilon_1$)",
      ],
      correctIndex: 1,
      explanation: "The characteristic V-shaped FLD Keeler–Goodwin curve hits its absolute lowest point right on the vertical $\\varepsilon_2 = 0$ plane-strain axis!",
    },
  ],
};
