import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-02",
  number: 2,
  title: "The First Law of Thermodynamics & Thermochemistry",
  subtitle:
    "Heat, mechanical work sign conventions, internal energy U, constant-pressure enthalpy H, heat capacities Cp vs. Cv, reversible adiabatic & isothermal ideal-gas paths, and Hess's law.",
  sourceRefs: [
    "Gaskell Ch. 2 (§2.1–§2.10)",
    "Blundell & Blundell Ch. 11–12",
  ],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "first law enthalpy Cp Cv adiabatic isothermal work Hess",
  sections: [
    {
      id: "th02-s1",
      heading: "2.1 Internal Energy U, Heat q & Work w",
      body: [
        "Conservation of energy for a closed system states that the change in total **internal energy ($\\Delta U$)**—the sum of all microscopic molecular kinetic and interatomic potential energies—equals heat $q$ flowing into the system minus mechanical work $w$ done *by* the system (Gaskell's classical engineering convention: **$q > 0$ IN, $w > 0$ OUT by expansion**):",
        "$$dU = \\delta q - \\delta w, \\qquad \\delta w_{\\text{rev}} = P\\,dV$$",
        "*Careful!* Some physics texts (e.g., Blundell) write $dU = \\delta q + \\delta w'$ with work done *on* the system ($\\delta w' = -P\\,dV$). Both yield the identical physical formula $dU = \\delta q - P\\,dV$ for reversible expansion—always track physically whether the gas pushes the surroundings ($\\Delta U$ drops during adiabatic expansion) or is compressed.",
      ],
    },
    {
      id: "th02-s2",
      heading: "2.2 Enthalpy H, Heat Capacities Cp vs. Cv & Ideal-Gas Paths",
      body: [
        "At **constant volume** ($dV = 0$, $P\\,dV = 0$), heat absorbed equals $\\Delta U$, defining $C_v = (\\partial U/\\partial T)_V$. Metallurgical furnaces and chemical reactors, however, almost always operate open to **constant pressure** ($1\\text{ atm}$), where expanding gases do $P\\Delta V$ work. Bundling $U + PV$ defines **Enthalpy ($H$)**:",
        "$$H = U + PV \\implies dH = dU + P\\,dV + V\\,dP = \\delta q_P \\quad (\\text{at constant } P,\\; dP=0)$$",
        "Heat absorbed at constant pressure therefore measures $\\Delta H$ directly, defining $C_p = (\\partial H/\\partial T)_P$. For an **ideal gas** ($U$ and $H$ depend strictly on $T$, Joule's law), subtracting $H - U = nRT$ gives **Mayer's relation**:",
        "$$\\bar{C}_p - \\bar{C}_v = R = 8.314\\text{ J/(mol}\\cdot\\text{K)}, \\qquad \\gamma = \\frac{C_p}{C_v}$$",
      ],
      table: {
        caption: "Table 2.1 — Reversible Ideal-Gas Processes (1 mol, Constant Cv, Cp)",
        headers: ["Process", "Condition", "Work Done $w$ (by gas)", "$\\Delta U$ & $\\Delta H$", "Heat Absorbed $q$"],
        rows: [
          ["**Isochoric**", "$V = \\text{const}$", "$0$", "$\\Delta U = C_v\\Delta T,\\; \\Delta H = C_p\\Delta T$", "$q = \\Delta U = C_v\\Delta T$"],
          ["**Isobaric**", "$P = \\text{const}$", "$P\\Delta V = R\\Delta T$", "$\\Delta U = C_v\\Delta T,\\; \\Delta H = C_p\\Delta T$", "$q = \\Delta H = C_p\\Delta T$"],
          ["**Isothermal**", "$T = \\text{const}$", "$RT\\ln\\frac{V_2}{V_1} = RT\\ln\\frac{P_1}{P_2}$", "$\\Delta U = 0,\\; \\Delta H = 0$", "$q = w = RT\\ln\\frac{V_2}{V_1}$"],
          ["**Reversible Adiabatic**", "$\\delta q = 0\\; (PV^\\gamma = \\text{const})$", "$-\\Delta U = -C_v(T_2 - T_1)$", "$\\Delta U = C_v\\Delta T,\\; \\Delta H = C_p\\Delta T$", "$q = 0$"],
        ],
      },
      note: {
        title: "Free Expansion into Vacuum vs. Reversible Isothermal Expansion",
        text: "When an ideal gas bursts freely into an evacuated chamber ($P_{\\text{ext}} = 0$, thermally insulated $q = 0$), it pushes against **zero resistance** so $w = 0$ and $\\Delta U = 0$, meaning temperature does **not change** ($T_2 = T_1$)! Yet maximum work extracted between the same $(P_1, V_1)$ and $(P_2, V_2)$ occurs only along the slow **reversible isothermal** path.",
      },
    },
    {
      id: "th02-s3",
      heading: "2.3 Thermochemistry & Hess's Law",
      body: [
        "Because $H$ is a state function, the standard enthalpy of any metallurgical reaction at $298\\text{ K}$ ($\\Delta H_{298}^0$) depends solely on products minus reactants, regardless of intermediate furnace steps (**Hess's Law**):",
        "$$\\Delta H_{\\text{rxn}}^0 = \\sum \\nu_i \\Delta H_{f,298}^0(\\text{products}) - \\sum \\nu_j \\Delta H_{f,298}^0(\\text{reactants})$$",
        "By convention, standard enthalpy of formation $\\Delta H_{f,298}^0$ of any pure element in its stable $298\\text{ K}, 1\\text{ atm}$ allotrope ($\\text{Fe}(s),\\; \\text{O}_2(g),\\; \\text{C}(\\text{graphite})$) equals **zero**.",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th02-ex1",
      title: "Reversible Adiabatic vs. Isothermal Compression of Argon",
      problem:
        "$1.0\\text{ mol}$ of monoatomic argon ($C_v = 1.5R,\\; \\gamma = 5/3$) initially at $300\\text{ K}$ and $1\\text{ atm}$ is compressed reversibly to $4\\text{ atm}$. Calculate final temperature $T_2$ and work required if the compression is **(a) reversible adiabatic** vs. **(b) reversible isothermal**.",
      steps: [
        "(a) Reversible adiabatic relation in $(T, P)$: $T_2 = T_1\\left(\\frac{P_2}{P_1}\\right)^{(\\gamma - 1)/\\gamma}$. With $\\gamma = 5/3$, $(\\gamma-1)/\\gamma = 2/5 = 0.40$.",
        "$T_2 = 300(4)^{0.40} = 300(1.7411) = 522.3\\text{ K}$.",
        "Since $q = 0$, work done *by* gas $w = -\\Delta U = -C_v(T_2 - T_1) = -1.5(8.314)(522.3 - 300) = -2772\\text{ J}$ (so $+2.77\\text{ kJ}$ work put *into* compressor).",
        "(b) Reversible isothermal ($T = 300\\text{ K}$ constant) to the same final $P_2 = 4\\text{ atm}$: $w = RT\\ln(P_1/P_2) = (8.314)(300)\\ln(1/4) = -3458\\text{ J}$ (so $+3.46\\text{ kJ}$ put *into* compressor—isothermal takes more work here than adiabatic to reach the same final *pressure* because volume shrinks $4\\times$, whereas heated adiabatic only shrinks $4^{3/5} = 2.30\\times$).",
      ],
      answer:
        "(a) Adiabatic: $T_2 = 522.3\\text{ K}$, $|w_{\\text{in}}| = 2.77\\text{ kJ}$; (b) Isothermal to same $4\\text{ atm}$: $|w_{\\text{in}}| = 3.46\\text{ kJ}$.",
    },
    {
      id: "th02-ex2",
      title: "Standard Heat of Aluminothermic (Thermite) Reaction via Hess's Law",
      problem:
        "Given $\\Delta H_{f,298}^0(\\text{Fe}_2\\text{O}_3) = -824.2\\text{ kJ/mol}$ and $\\Delta H_{f,298}^0(\\text{Al}_2\\text{O}_3) = -1675.7\\text{ kJ/mol}$, compute $\\Delta H_{298}^0$ for $\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\to 2\\text{Fe}(s) + \\text{Al}_2\\text{O}_3(s)$.",
      steps: [
        "Pure elements $\\text{Al}(s)$ and $\\text{Fe}(s)$ have $\\Delta H_f^0 = 0$.",
        "$\\Delta H_{298}^0 = \\Delta H_f^0(\\text{Al}_2\\text{O}_3) - \\Delta H_f^0(\\text{Fe}_2\\text{O}_3) = -1675.7 - (-824.2) = -851.5\\text{ kJ}$.",
      ],
      answer: "$\\Delta H_{298}^0 = -851.5\\text{ kJ}$ (strongly exothermic, easily melting the iron product!).",
    },
  ],
  checkpoints: [
    {
      id: "th02-q1",
      prompt: "Which statement is true for an ideal gas expanding **freely** into an evacuated rigid insulated tank?",
      options: [
        "$q > 0$, $w > 0$, $\\Delta U = 0$",
        "$q = 0$, $w = 0$, $\\Delta U = 0$, $\\Delta T = 0$",
        "$T_2$ drops sharply according to $PV^\\gamma = \\text{const}$",
        "$\\Delta H < 0$",
      ],
      correctIndex: 1,
      explanation:
        "Zero external pressure ($w=0$) and insulated walls ($q=0$) force $\\Delta U = 0$; since $U$ of an ideal gas depends only on $T$, $\\Delta T = 0$ even though entropy increases.",
    },
    {
      id: "th02-q2",
      prompt: "Why is $\\bar{C}_p$ always greater than $\\bar{C}_v$ for an ideal gas?",
      options: [
        "Entropy only increases at constant pressure",
        "Extra heat $R\\Delta T$ must supply the $P\\,dV$ expansion work needed to keep pressure constant while heating",
        "Molecular mass increases with pressure",
        "Constant-volume processes are irreversible",
      ],
      correctIndex: 1,
      explanation:
        "By the First Law, $\\delta q_P = dU + P\\,dV = C_v\\,dT + R\\,dT = (C_v + R)\\,dT$.",
    },
    {
      id: "th02-q3",
      prompt: "In Gaskell's metallurgical convention ($\\Delta U = q - w$), an exothermic reaction performed inside a rigid sealed bomb calorimeter at constant volume transfers heat $q$ to a water bath equal to:",
      options: ["$+\\Delta H$", "$-\\Delta H$", "$\\Delta U$", "$P\\Delta V$"],
      correctIndex: 2,
      explanation:
        "At constant volume ($w = \\int P\\,dV = 0$), heat exchanged equals the internal energy change $\\Delta U$.",
    },
  ],
};
