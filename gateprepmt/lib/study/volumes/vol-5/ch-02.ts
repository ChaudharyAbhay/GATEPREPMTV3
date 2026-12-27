import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "ex-02",
  number: 2,
  partLabel: "Part A · Principles & Non-Ferrous",
  title: "Thermodynamic, Kinetic & Electrochemical Principles",
  subtitle:
    "How extraction fuses Ellingham thermodynamics, dilute metallic solution activities (Wagner parameters), heterogeneous reaction kinetics, and electrode decomposition voltages.",
  sourceRefs: ["H.S. Ray, Sridhar & Abraham Ch. 2 (§2.0–§2.24)"],
  estimatedMins: 24,
  practiceSubject: "Extractive Metallurgy",
  practiceQuery: "decomposition potential overpotential extraction kinetics equilibrium constant",
  sections: [
    {
      id: "ex02-s1",
      heading: "2.1 Thermodynamic Feasibility vs. Industrial Extraction Rate",
      body: [
        "Extractive metallurgy translates physical chemistry into furnace tons-per-day. A reaction like $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\to 2\\text{Fe} + 3\\text{CO}_2$ must satisfy **two independent gates**:",
        "1. **Thermodynamic Gate ($\\Delta G < 0$):** Standard free energy $\\Delta G^0 = -RT\\ln K$, together with solution activities $a_i = \\gamma_i X_i$ (or Henrian 1 wt% activities via Wagner $e_i^j$) and gas pressures, tells whether equilibrium favors metallic product—summarized visually across $T$ by Ellingham diagrams.\n2. **Kinetic Gate (Reaction + Transport Rate):** Even when $\\Delta G \\ll 0$, solid ore chunks react sluggishly at room temperature because molecules must cross **fluid boundary layers**, diffuse through porous **product shells**, and climb activation barrier $E_a$ ($k = A\\,e^{-E_a / RT}$).",
      ],
    },
    {
      id: "ex02-s2",
      heading: "2.2 Electrochemical Cell Decomposition Voltage & Overpotential",
      body: [
        "In electrowinning ($\\text{CuSO}_4$ or Hall–Héroult $\\text{Al}_2\\text{O}_3$), external DC power drives a *non-spontaneous* reduction reaction ($\\Delta G > 0$) using theoretical **reversible decomposition voltage ($E_d$)**:",
        "$$E_d = E_{\\text{cathode}} - E_{\\text{anode}} = -\\frac{\\Delta G}{nF}$$",
        "Wait—why does industrial electrolysis actually require higher **applied tank voltage ($V_{\\text{cell}}$)**? Three real voltage penalties stack onto thermodynamic $|E_d|$:\n$$V_{\\text{cell}} = |E_d| + \\eta_a + \\eta_c + I R_{\\text{electrolyte}}$$\nwhere $\\eta_a, \\eta_c$ are **activation & concentration overpotentials** at electrodes (Tafel polarization $\\eta = a + b\\log i$) and $I R$ is ohmic voltage drop through solution and anode–cathode busbars! High **hydrogen overpotential** on clean zinc ($\\eta_{\\text{H}_2} \\sim 0.7\\text{ V}$) is the sole miracle allowing Zn ($E^0 = -0.76\\text{ V}$) to electroplate cleanly out of aqueous acid instead of wasting current evolving $\\text{H}_2$!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "ex02-ex1",
      title: "Minimum Reversible Decomposition Voltage of Alumina at 960 °C",
      problem:
        "For $2\\text{Al}_2\\text{O}_3(\\text{dissolved}) \\to 4\\text{Al}(l) + 3\\text{O}_2(g)$ at $1233\\text{ K}$ ($960\\,^\\circ\\text{C}$), $\\Delta G \\approx +2550\\text{ kJ}$ (for $n = 12$ moles of electrons). With carbon anode depolarization forming $\\text{CO}_2$, net reaction is $2\\text{Al}_2\\text{O}_3 + 3\\text{C} \\to 4\\text{Al} + 3\\text{CO}_2$ with $\\Delta G \\approx +1365\\text{ kJ}$. Compare reversible $E_d$ with vs. without carbon anode.",
      steps: [
        "Without C depolarization ($n=12$): $E_d = \\frac{2{,}550{,}000}{12(96485)} = 2.20\\text{ V}$.",
        "With consumable carbon anode forming $\\text{CO}_2$ ($n=12$): $E_d = \\frac{1{,}365{,}000}{12(96485)} = 1.18\\text{ V}$—saving roughly $1.0\\text{ V}$ thermodynamically!",
        "Adding anode/cathode overpotentials ($\\sim 0.6\\text{ V}$) and bath $IR$ drop ($\\sim 2.4\\text{ V}$) gives industrial pot voltage $V_{\\text{cell}} \\approx 4.2\\text{ V}$.",
      ],
      answer: "Carbon anode depolarization cuts theoretical $E_d$ from $2.20\\text{ V}$ down to $1.18\\text{ V}$ (practical cell $\\approx 4.2\\text{ V}$).",
    },
    {
      id: "ex02-ex2",
      title: "Hydrogen Overpotential Allowing Aqueous Zinc Electrowinning",
      problem:
        "In acid $\\text{ZnSO}_4$ electrolyte ($\\text{pH}=1$, $a_{\\text{Zn}^{2+}} = 1$), $E_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E_{\\text{H}^+/\\text{H}_2} = -0.06\\text{ V}$. Why doesn't water exclusively evolve $\\text{H}_2$ instead of depositing Zn?",
      steps: [
        "Thermodynamically $\\text{H}_2$ sits $+0.70\\text{ V}$ nobler than Zn and wants to deposit first.",
        "However, on pure Zn cathode surfaces, sluggish proton-combination kinetics creates a huge **hydrogen activation overpotential** ($\\eta_{\\text{H}_2} \\approx -0.75\\text{ to }-0.9\\text{ V}$), shifting effective $\\text{H}_2$ discharge potential below $-0.85\\text{ V}$ (more negative than $\\text{Zn}$ deposition at $-0.76\\text{ V}$!).",
        "Note: Even trace ppm Co/Ni/Cu impurities provide low-$\\eta_{\\text{H}_2}$ active sites, ruining current efficiency—hence intense pregnant-solution purification!",
      ],
      answer: "High $\\text{H}_2$ overpotential on pure Zn shifts $\\text{H}_2$ evolution below $-0.76\\text{ V}$, letting Zn plate at $>90\\%$ current efficiency.",
    },
  ],
  checkpoints: [
    {
      id: "ex02-q1",
      prompt: "In industrial Hall–Héroult cells, why are prebaked carbon anodes consumed rather than using inert platinum-iridium oxygen-evolving anodes?",
      options: [
        "Carbon cools the bath below $500\\,^\\circ\\text{C}$",
        "Reacting $\\text{C}$ with evolved oxygen ($\\text{C} + \\text{O}_2 \\to \\text{CO}_2$) chemically depolarizes the anode, cutting reversible $E_d$ by $\\sim 1.0\\text{ V}$",
        "Carbon increases cryolite viscosity",
        "Inert anodes dissolve aluminium back into gas",
      ],
      correctIndex: 1,
      explanation:
        "Carbon oxidation supplies negative $\\Delta G$ internally, slashing theoretical cell decomposition voltage from $\\sim 2.2\\text{ V}$ to $\\sim 1.2\\text{ V}$.",
    },
    {
      id: "ex02-q2",
      prompt: "Which component of applied electrolytic cell voltage $V_{\\text{cell}} = E_d + \\eta_a + \\eta_c + IR$ generates useful Joule heat keeping a molten-salt Hall–Héroult bath liquid at $960\\,^\\circ\\text{C}$?",
      options: ["$E_d$ alone", "Overpotentials + electrolyte $IR$ ohmic heating", "Vapor pressure drop", "Gravity potential"],
      correctIndex: 1,
      explanation:
        "Only $E_d$ converts electrical work into chemical bond splitting; irreversibilities ($IR + \\eta$) dissipate thermal energy maintaining bath temperature.",
    },
    {
      id: "ex02-q3",
      prompt: "If an aqueous zinc electrowinning tank suffers accidental contamination by trace dissolved $\\text{Co}^{2+}$ or $\\text{Ni}^{2+}$, what happens immediately?",
      options: [
        "Zinc plates faster with better luster",
        "Low $\\text{H}_2$ overpotential on micro-deposited Co/Ni unleashes vigorous hydrogen gas bubbling, collapsing zinc current efficiency",
        "Anode dissolves twice as fast",
        "Cell resistance drops to zero",
      ],
      correctIndex: 1,
      explanation: "Trace Ni/Co poison pure Zn cathode sites by catalysing $\\text{H}_2$ evolution.",
    },
  ],
};
