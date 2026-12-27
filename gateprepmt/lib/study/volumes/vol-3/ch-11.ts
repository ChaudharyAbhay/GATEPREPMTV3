import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "th-11",
  number: 11,
  title: "Reactions Involving Gases",
  subtitle:
    "Reaction quotient vs. equilibrium constant Kp, van 't Hoff equation (d ln Kp/dT), Le Chatelier pressure & inert-gas shifts, and carburizing CO–CO2 / H2–H2O gas atmospheres.",
  sourceRefs: ["Gaskell Ch. 11 (§11.1–§11.7)"],
  estimatedMins: 24,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Kp equilibrium constant van t Hoff Le Chatelier CO CO2 H2 H2O",
  sections: [
    {
      id: "th11-s1",
      heading: "11.1 The Reaction Equilibrium Criterion & Equilibrium Constant Kp",
      body: [
        "Consider a general homogeneous gas reaction $a\\text{A}(g) + b\\text{B}(g) \\rightleftharpoons c\\text{C}(g) + d\\text{D}(g)$ held at constant temperature $T$ and pressure $P$. For arbitrary non-equilibrium partial pressures $p_i$, the reaction free energy change per stoichiometric advance equals:",
        "$$\\Delta G = \\Delta G^0 + RT\\ln Q_p, \\qquad Q_p = \\frac{p_C^c\\, p_D^d}{p_A^a\\, p_B^b}$$",
        "where $\\Delta G^0$ is the free-energy change when each gas sits alone in its standard state ($1\\text{ atm}$, pure). Spontaneous forward reaction proceeds only if $\\Delta G < 0$ ($Q_p < K_p$). Equilibrium arrives at $\\Delta G = 0$, locking the **equilibrium constant $K_p(T)$**:",
        "$$\\Delta G^0 = -RT\\ln K_p \\qquad \\text{where } K_p = \\left(\\frac{p_C^c\\, p_D^d}{p_A^a\\, p_B^b}\\right)_{\\text{eq}}$$",
        "**Vital rule:** Equilibrium constant $K_p$ depends **strictly on temperature $T$ alone** (never on total pressure $P$, catalyst, or initial gas charging ratio!).",
      ],
    },
    {
      id: "th11-s2",
      heading: "11.2 Temperature Effect (van 't Hoff) & Pressure Effect (Le Chatelier)",
      body: [
        "Differentiating $\\ln K_p = -\\Delta G^0 / (RT)$ with respect to temperature via the Gibbs–Helmholtz identity gives the **van 't Hoff Equation**:",
        "$$\\frac{d\\ln K_p}{dT} = \\frac{\\Delta H^0}{RT^2} \\qquad \\Longrightarrow \\qquad \\ln\\left(\\frac{K_{p,2}}{K_{p,1}}\\right) = -\\frac{\\Delta H^0}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$",
        "- **Endothermic reaction ($\\Delta H^0 > 0$, e.g., Boudouard $\\text{C} + \\text{CO}_2 \\to 2\\text{CO}$):** Raising $T$ pushes $K_p$ **up** (drives reaction forward).\n- **Exothermic reaction ($\\Delta H^0 < 0$, e.g., $\\text{SO}_2 + \\frac{1}{2}\\text{O}_2 \\to \\text{SO}_3$):** Raising $T$ pushes $K_p$ **down** (equilibrium shifts toward reactants).",
        "How does total pressure $P$ shift equilibrium composition $X_i = p_i / P$ when $K_p(T)$ is fixed? Write $K_p = K_X \\cdot P^{\\Delta n_g}$ ($\\Delta n_g = (c+d) - (a+b)$ = net gas mole change). If $\\Delta n_g < 0$, raising $P$ shrinks gas moles toward products (**fewer gas molecules**); if $\\Delta n_g = 0$ (e.g., water-gas shift $\\text{CO} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CO}_2 + \\text{H}_2$), pressure has **zero effect** on gas fractions!",
      ],
    },
    {
      id: "th11-s3",
      heading: "11.3 Controlled Furnace Atmospheres: H2–H2O & CO–CO2",
      body: [
        "Heat-treating furnaces routinely control **oxygen partial pressure $p_{\\text{O}_2}$** down to $10^{-20}\\text{ atm}$—far too low to meter pure $\\text{O}_2$ mechanically—by mixing buffered $\\text{H}_2\\text{–H}_2\\text{O}$ or $\\text{CO–CO}_2$ gas ratios:",
        "$$\\text{H}_2 + \\frac{1}{2}\\text{O}_2 \\rightleftharpoons \\text{H}_2\\text{O}, \\qquad p_{\\text{O}_2} = \\left(\\frac{1}{K_p}\\frac{p_{\\text{H}_2\\text{O}}}{p_{\\text{H}_2}}\\right)^2$$",
        "Bright annealing of chromium stainless steel requires ultra-dry pure $\\text{H}_2$ (very low **dew point**) so $p_{\\text{O}_2}$ stays below the Cr/$\\text{Cr}_2\\text{O}_3$ oxidation boundary!",
      ],
    },
  ],
  workedExamples: [
    {
      id: "th11-ex1",
      title: "Computing Oxygen Partial Pressure in a Buffered CO–CO2 Atmosphere",
      problem:
        "For $2\\text{CO}(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{CO}_2(g)$, $\\Delta G^0 = -564{,}800 + 173.6\\,T\\text{ J}$. Compute the equilibrium $p_{\\text{O}_2}$ inside an annealing furnace at $1000\\text{ K}$ holding a gas mixture with $p_{\\text{CO}_2} / p_{\\text{CO}} = 0.10$.",
      steps: [
        "Evaluate $\\Delta G^0$ at $T = 1000\\text{ K}$: $\\Delta G^0 = -564{,}800 + 173{,}600 = -391{,}200\\text{ J}$.",
        "Compute $\\ln K_p = -\\frac{\\Delta G^0}{RT} = \\frac{391{,}200}{(8.314)(1000)} = 47.053 \\implies K_p = 2.72 \\times 10^{20}$.",
        "Write equilibrium constant: $K_p = \\frac{p_{\\text{CO}_2}^2}{p_{\\text{CO}}^2 \\cdot p_{\\text{O}_2}} \\implies p_{\\text{O}_2} = \\frac{1}{K_p}\\left(\\frac{p_{\\text{CO}_2}}{p_{\\text{CO}}}\\right)^2$.",
        "Substitute $p_{\\text{CO}_2}/p_{\\text{CO}} = 0.10$: $p_{\\text{O}_2} = \\frac{(0.10)^2}{2.72\\times 10^{20}} = 3.68 \\times 10^{-23}\\text{ atm}$.",
      ],
      answer: "$p_{\\text{O}_2} = 3.68 \\times 10^{-23}\\text{ atm}$ (strongly reducing atmosphere).",
    },
    {
      id: "th11-ex2",
      title: "van 't Hoff Shift for Exothermic Sulfur Dioxide Oxidation",
      problem:
        "If $\\text{SO}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\rightleftharpoons \\text{SO}_3(g)$ has $\\Delta H^0 = -98.9\\text{ kJ/mol}$ and $K_p = 1.85$ at $900\\text{ K}$, calculate $K_p$ at $1000\\text{ K}$.",
      steps: [
        "Apply van 't Hoff: $\\ln\\frac{K_{p,1000}}{1.85} = -\\frac{-98{,}900}{8.314}\\left(\\frac{1}{1000} - \\frac{1}{900}\\right) = +11{,}895(-1.111\\times 10^{-4}) = -1.322$.",
        "Exponentiate: $K_{p,1000} = 1.85\\, e^{-1.322} = 1.85(0.2667) = 0.493$ (dropping because reaction is exothermic!).",
      ],
      answer: "$K_p(1000\\text{ K}) = 0.493$.",
    },
  ],
  checkpoints: [
    {
      id: "th11-q1",
      prompt: "For the water-gas shift reaction $\\text{CO}(g) + \\text{H}_2\\text{O}(g) \\rightleftharpoons \\text{CO}_2(g) + \\text{H}_2(g)$, doubling total pressure $P$ at constant $T$ will:",
      options: [
        "Double the $\\text{H}_2$ mole fraction",
        "Leave equilibrium gas mole fractions completely unchanged ($\\Delta n_g = 0$)",
        "Double the equilibrium constant $K_p$",
        "Drive $\\text{CO}$ to decompose to solid carbon",
      ],
      correctIndex: 1,
      explanation: "With $2$ gas moles on each side ($\\Delta n_g = 0$), total pressure cancels out of $K_p = K_X$.",
    },
    {
      id: "th11-q2",
      prompt: "Why does lowering $\\Delta H^0 < 0$ cause $K_p$ to decrease upon heating according to van 't Hoff's law?",
      options: [
        "Because $d\\ln K_p / dT = \\Delta H^0 / (RT^2) < 0$",
        "Because entropy is zero at high $T$",
        "Because pressure drops inside gases",
        "Because reaction quotients diverge",
      ],
      correctIndex: 0,
      explanation:
        "Le Chatelier: heating an exothermic system shifts equilibrium backward toward reactants, reflected mathematically by negative $\\Delta H^0$ in van 't Hoff.",
    },
    {
      id: "th11-q3",
      prompt: "If reaction quotient $Q_p > K_p(T)$, which sign does $\\Delta G$ have and which way does the reaction run?",
      options: [
        "$\\Delta G < 0$, forward",
        "$\\Delta G > 0$, backward (reactants form)",
        "$\\Delta G = 0$, at equilibrium",
        "Indeterminate without enthalpy",
      ],
      correctIndex: 1,
      explanation: "$\\Delta G = RT\\ln(Q_p / K_p) > 0$ when $Q_p > K_p$, meaning products decompose spontaneously toward reactants.",
    },
  ],
};
