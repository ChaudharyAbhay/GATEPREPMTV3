import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-03",
  number: 3,
  title: "The Second Law, Heat Engines & Entropy",
  subtitle:
    "Spontaneity & irreversibility, Carnot cycle efficiency, thermodynamic temperature scale, Clausius inequality, entropy production in spontaneous processes, and combined 1st+2nd laws.",
  sourceRefs: [
    "Gaskell Ch. 3 (§3.1–§3.15)",
    "Blundell & Blundell Ch. 13–14",
  ],
  estimatedMins: 26,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Second law entropy Carnot Clausius reversible irreversible",
  sections: [
    {
      id: "th03-s1",
      heading: "3.1 Why the First Law Alone Is Not Enough",
      body: [
        "Heat always flows spontaneously from a $1000\\text{ K}$ billet into $300\\text{ K}$ water—never from cold water into a hot billet—even though total energy $U$ would be conserved either way! Similarly, a hot billet never leaps off the quench table by turning water's thermal energy back into macroscopic kinetic energy. The **Second Law** selects the single allowed arrow of natural time.",
        "- **Kelvin–Planck statement:** No cyclic engine can absorb heat from a single thermal reservoir and convert 100% of it into net work.\n- **Clausius statement:** Heat cannot flow spontaneously from a cooler body to a hotter body without external work input.",
      ],
    },
    {
      id: "th03-s2",
      heading: "3.2 Carnot Cycle, Thermodynamic Temperature & Entropy S",
      body: [
        "Carnot proved that *every* reversible heat engine operating between hot reservoir $T_H$ and cold reservoir $T_C$ has identical maximum theoretical efficiency $\\eta_{\\text{Carnot}}$, independent of working fluid (defining Kelvin's absolute thermodynamic temperature scale):",
        "$$\\eta_{\\text{Carnot}} = \\frac{w_{\\text{net}}}{q_H} = 1 - \\frac{|q_C|}{|q_H|} = 1 - \\frac{T_C}{T_H}$$",
        "Rearranging $\\frac{q_H}{T_H} + \\frac{q_C}{T_C} = 0$ over arbitrary cyclic paths led Clausius to define a new state function **Entropy ($S$)** via reversible heat divided by temperature:",
        "$$dS = \\frac{\\delta q_{\\text{rev}}}{T} \\quad \\Longrightarrow \\quad \\oint \\frac{\\delta q_{\\text{rev}}}{T} = 0, \\qquad \\oint \\frac{\\delta q}{T} \\le 0 \\;(\\text{Clausius Inequality})$$",
        "For **any** process connecting state 1 to state 2 (reversible OR irreversible!), total universe entropy change **$\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}}$** obeys:",
        "$$\\Delta S_{\\text{total}} = 0 \\;(\\text{reversible}), \\qquad \\Delta S_{\\text{total}} > 0 \\;(\\text{irreversible/spontaneous})$$",
      ],
      note: {
        title: "Exam Lifeline: Computing $\\Delta S$ of an Irreversible Step",
        text: "Because **entropy $S$ is a state function**, $\\Delta S_{\\text{sys}}$ between equilibrium states $1$ and $2$ is identical along EVERY path. Therefore, to find $\\Delta S_{\\text{sys}}$ for a messy irreversible step (such as free expansion or mixing supercooled water with hot metal), invent any convenient **reversible path** connecting the same start and end states and integrate $\\int_1^2 \\delta q_{\\text{rev}}/T$!",
      },
    },
    {
      id: "th03-s3",
      heading: "3.3 Explicit Entropy Formulas & Combined 1st + 2nd Laws",
      body: [
        "Wait—how do we combine the 1st and 2nd laws into pure state variables? Substitute $\\delta q_{\\text{rev}} = T\\,dS$ and $\\delta w_{\\text{rev}} = P\\,dV$ into $dU = \\delta q - \\delta w$:",
        "$$dU = T\\,dS - P\\,dV$$",
        "Even though derived via a reversible path, every quantity in $dU = T\\,dS - P\\,dV$ is a **state function**, so this fundamental differential holds along *every* process between nearby equilibrium states!",
        "For $n$ moles of an **ideal gas** changing from $(T_1, V_1, P_1)$ to $(T_2, V_2, P_2)$ with constant heat capacities:",
        "$$\\Delta S = n C_v \\ln\\frac{T_2}{T_1} + n R \\ln\\frac{V_2}{V_1} = n C_p \\ln\\frac{T_2}{T_1} - n R \\ln\\frac{P_2}{P_1}$$",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th03-ex1",
      title: "Irreversible Quench of a Hot Copper Block into Water",
      problem:
        "A $500\\text{ g}$ copper block ($C_p = 0.385\\text{ J/(g}\\cdot\\text{K)}$) at $500\\text{ K}$ is dropped into an insulated large water bath held at $300\\text{ K}$. Calculate $\\Delta S_{\\text{Cu}}$, $\\Delta S_{\\text{bath}}$, and total entropy generation $\\Delta S_{\\text{total}}$.",
      steps: [
        "Heat flows from Cu to bath until thermal equilibrium at $T_f = 300\\text{ K}$: $q_{\\text{Cu}} = m C_p (300 - 500) = 500(0.385)(-200) = -38{,}500\\text{ J}$.",
        "Entropy change of Cu (via reversible cooling at constant pressure): $\\Delta S_{\\text{Cu}} = \\int_{500}^{300} \\frac{m C_p\\, dT}{T} = (500)(0.385)\\ln\\frac{300}{500} = 192.5(-0.5108) = -98.33\\text{ J/K}$.",
        "The $300\\text{ K}$ bath absorbs $q_{\\text{bath}} = +38{,}500\\text{ J}$ isothermally: $\\Delta S_{\\text{bath}} = \\frac{+38500}{300} = +128.33\\text{ J/K}$.",
        "Total universe entropy generated: $\\Delta S_{\\text{total}} = -98.33 + 128.33 = +30.00\\text{ J/K} > 0$ (irreversible!).",
      ],
      answer: "$\\Delta S_{\\text{Cu}} = -98.3\\text{ J/K}$, $\\Delta S_{\\text{bath}} = +128.3\\text{ J/K}$, $\\Delta S_{\\text{total}} = +30.0\\text{ J/K}$.",
    },
    {
      id: "th03-ex2",
      title: "Maximum Carnot Efficiency & Entropy of Isothermal Gas Mixing",
      problem:
        "$1.0\\text{ mol}$ of $\\text{N}_2$ ($V_0, T$) and $1.0\\text{ mol}$ of $\\text{O}_2$ ($V_0, T$) in adjacent compartments are allowed to mix isothermally by removing the partition (final volume $2V_0$). Find total entropy of mixing $\\Delta S_{\\text{mix}}$.",
      steps: [
        "Each ideal gas independently expands reversibly/isothermally from $V_0$ to $2V_0$ ($X_i = 0.5$): $\\Delta S_i = n_i R \\ln(2V_0 / V_0) = R \\ln 2$.",
        "Sum both components: $\\Delta S_{\\text{mix}} = -R(1\\ln 0.5 + 1\\ln 0.5)$? Careful: with $n_{\\text{total}} = 2\\text{ mol}$, $\\Delta S_{\\text{mix}} = 2 \\times 8.314 \\times \\ln 2 = 11.53\\text{ J/K}$.",
      ],
      answer: "$\\Delta S_{\\text{mix}} = 2R\\ln 2 = 11.53\\text{ J/K}$.",
    },
  ],
  checkpoints: [
    {
      id: "th03-q1",
      prompt: "During free isothermal expansion of $1\\text{ mol}$ ideal gas into vacuum doubling its volume ($V_1 \\to 2V_1$), what is $\\Delta S_{\\text{sys}}$?",
      options: ["$0$ (since $q = 0$)", "$R\\ln 2$", "$-R\\ln 2$", "$C_v\\ln 2$"],
      correctIndex: 1,
      explanation:
        "Although actual heat $q = 0$ in irreversible free expansion, $\\Delta S$ is a state function equal to $\\int \\delta q_{\\text{rev}}/T = R\\ln(2V_1/V_1) = R\\ln 2$.",
    },
    {
      id: "th03-q2",
      prompt: "In an irreversible **adiabatic** process ($q = 0$) occurring in a thermally insulated vessel, entropy of the system:",
      options: [
        "Remains constant ($\\Delta S = 0$)",
        "Strictly increases ($\\Delta S > 0$)",
        "Strictly decreases ($\\Delta S < 0$)",
        "Equals $q/T = 0$ only for liquids",
      ],
      correctIndex: 1,
      explanation:
        "Reversible + adiabatic is isentropic ($\\Delta S = 0$), whereas irreversible + adiabatic generates internal entropy ($\\Delta S_{\\text{sys}} = S_{\\text{gen}} > 0$).",
    },
    {
      id: "th03-q3",
      prompt: "A Carnot engine operates between a $900\\text{ K}$ furnace and a $300\\text{ K}$ ambient sink. What is its maximum theoretical thermal efficiency?",
      options: ["$33.3\\%$", "$50.0\\%$", "$66.7\\%$", "$75.0\\%$"],
      correctIndex: 2,
      explanation: "$\\eta = 1 - 300/900 = 2/3 = 66.7\\%$.",
    },
  ],
};
