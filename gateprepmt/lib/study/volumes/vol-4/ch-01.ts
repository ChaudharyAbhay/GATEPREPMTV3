import type { StudyChapter } from "@/lib/study/types";

export const CHAPTER: StudyChapter = {
  id: "tp-01",
  number: 1,
  partLabel: "Part I · Momentum Transport",
  title: "Viscosity & Mechanisms of Momentum Transport",
  subtitle:
    "Newton's law of viscosity, dynamic vs. kinematic viscosity, Newtonian vs. non-Newtonian slags/melts, and temperature/pressure dependence in gases vs. liquids.",
  sourceRefs: ["Bird et al. Ch. 1 & Ch. 8 (§1.1–§1.4)"],
  estimatedMins: 20,
  practiceSubject: "Thermodynamics & Rate Processes",
  practiceQuery: "Newtonian viscosity shear stress non-Newtonian Ostwald Arrhenius",
  sections: [
    {
      id: "tp01-s1",
      heading: "1.1 Newton's Law of Viscosity (Couette Shear Intuition)",
      body: [
        "Place liquid slag between two parallel refractory plates separated by small gap $Y$. Hold the top plate still ($v_x = 0$) and slide the bottom plate at steady speed $V$. Fluid molecules sticking at the bottom (**no-slip condition**) drag fluid layers directly above them, creating a linear velocity gradient $dv_x / dy$. To hold that motion steady, tangential force per unit area **shear stress ($\\tau_{yx}$)** must balance viscous drag (**Newton's Law of Viscosity**):",
        "$$\\tau_{yx} = -\\mu\\frac{dv_x}{dy}$$",
        "Read subscripts carefully (Bird convention): **$y$** is the direction momentum moves (away from the moving wall), and **$x$** is the velocity direction ($\\tau_{yx}$ = flux of $x$-momentum moving in $+y$ direction). Proportionality constant **$\\mu$** ($\\text{Pa}\\cdot\\text{s} = \\text{kg/(m}\\cdot\\text{s)}$) is **dynamic viscosity** ($1\\text{ Poise} = 0.1\\text{ Pa}\\cdot\\text{s}$, $1\\text{ cP} = 1\\text{ mPa}\\cdot\\text{s}$), while **$\\nu = \\mu / \\rho$** is **kinematic viscosity** ($\\text{m}^2/\\text{s}$).",
      ],
    },
    {
      id: "tp01-s2",
      heading: "1.2 Temperature Effect: Why Gases Thicken While Liquids Thin",
      body: [
        "Opposite microscopic physics causes viscosity of gases and molten metals/slags to move in **opposite directions** when heated:",
        "- **Dilute Gases ($\\mu_{\\text{gas}} \\propto \\sqrt{T}$):** Momentum jumps across adjacent streamlines via colliding gas molecules. Heating speeds up molecules ($\\bar{v} \\propto \\sqrt{T}$), boosting momentum exchange $\\implies$ viscosity **increases** with $T$.\n- **Liquids & Silicate Slags ($\\mu_{\\text{liq}} = \\mu_0 e^{+E_\\mu / RT}$):** Molecules sit tightly packed against neighbors; shearing requires breaking cage bonds into vacant liquid holes. Heating supplies thermal energy $e^{-E_\\mu/RT}$ to overcome cohesive barriers $\\implies$ viscosity **drops exponentially** with $T$ (Andrade–Arrhenius law; crucial when tapping liquid BF slags cleanly!).",
      ],
    },
    {
      id: "tp01-s3",
      heading: "1.3 Newtonian vs. Non-Newtonian Fluids (Semisolid Slurries & Polymeric Melts)",
      body: [
        "Pure liquid metals and clean salts obey constant $\\mu$ (**Newtonian**). Semi-solid thixotropic casting slurries, flocculated mineral pulps, and concentrated $\\text{Al}_2\\text{O}_3$ bauxite muds follow nonlinear rheology models ($\\tau_{yx} = -m |\\dot{\\gamma}|^{n-1}\\dot{\\gamma}$ **Ostwald–de Waele Power Law**):",
        "- **Pseudoplastic (shear-thinning, $n < 1$):** Viscosity decreases as stirring rate increases (semi-solid thixoforming alloys!).\n- **Dilatant (shear-thickening, $n > 1$):** Viscosity rises under rapid shear (dense ceramic-powder suspensions).\n- **Bingham Plastic ($\\tau_{yx} = \\tau_0 - \\mu_0\\dot{\\gamma}$):** Behaves as a rigid solid below critical **yield stress $\\tau_0$**, then flows linearly above $\\tau_0$ (wet iron-ore thickener muds).",
      ],
    },
  ],
  workedExamples: [
    {
      id: "tp01-ex1",
      title: "Arrhenius Temperature Drop of Molten Silicate Slag Viscosity",
      problem:
        "A blast furnace slag has viscosity $\\mu = 0.85\\text{ Pa}\\cdot\\text{s}$ at $1450\\,^\\circ\\text{C}$ ($1723\\text{ K}$) and viscous activation energy $E_\\mu = 160\\text{ kJ/mol}$. Predict slag viscosity if furnace hearth temperature rises by $50\\text{ K}$ to $1500\\,^\\circ\\text{C}$ ($1773\\text{ K}$).",
      steps: [
        "Apply Andrade–Arrhenius $\\ln(\\mu_2 / \\mu_1) = \\frac{E_\\mu}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$.",
        "$\\ln(\\mu_2 / 0.85) = \\frac{160{,}000}{8.314}\\left(\\frac{1}{1773} - \\frac{1}{1723}\\right) = 19{,}245(-1.637\\times 10^{-5}) = -0.315$.",
        "Exponentiate: $\\mu_2 = 0.85 \\times e^{-0.315} = 0.85(0.730) = 0.620\\text{ Pa}\\cdot\\text{s}$ ($27\\%$ thinner!).",
      ],
      answer: "$\\mu(1500\\,^\\circ\\text{C}) = 0.62\\text{ Pa}\\cdot\\text{s}$.",
    },
    {
      id: "tp01-ex2",
      title: "Couette Shear Stress in Continuous Casting Mold Flux",
      problem:
        "A $1.2\\text{ mm}$ thick molten mold-flux film ($\\mu = 0.25\\text{ Pa}\\cdot\\text{s}$) lubricates the gap between an oscillating copper mold and a steel strand moving downward at $v = 1.5\\text{ m/min}$ ($0.025\\text{ m/s}$). Estimate wall shear drag stress assuming linear Couette profile.",
      steps: [
        "Velocity gradient across film: $\\frac{dv_x}{dy} = \\frac{0.025\\text{ m/s}}{1.2 \\times 10^{-3}\\text{ m}} = 20.83\\text{ s}^{-1}$.",
        "Magnitude of shear stress: $|\\tau_{yx}| = \\mu\\left|\\frac{dv_x}{dy}\\right| = 0.25 \\times 20.83 = 5.21\\text{ Pa}$.",
      ],
      answer: "Shear stress $|\\tau| = 5.21\\text{ N/m}^2$.",
    },
  ],
  checkpoints: [
    {
      id: "tp01-q1",
      prompt: "When flue gas inside a furnace duct heats from $400\\text{ K}$ to $900\\text{ K}$, what happens to its dynamic viscosity $\\mu$?",
      options: [
        "Drops exponentially ($\\mu \\propto e^{+E/RT}$)",
        "Increases ($\\mu \\propto \\sqrt{T}$) due to faster molecular momentum exchange",
        "Drops to zero",
        "Stays strictly constant",
      ],
      correctIndex: 1,
      explanation:
        "Gas viscosity rises with temperature ($\\propto T^{0.5}$) because faster gas molecules transfer momentum more vigorously across adjacent flow layers.",
    },
    {
      id: "tp01-q2",
      prompt: "A semi-solid $\\text{Al–Si}$ thixocasting slurry exhibits apparent viscosity dropping rapidly under vigorous die injection shear. How is it classified?",
      options: ["Bingham fluid", "Dilatant ($n > 1$)", "Pseudoplastic / shear-thinning ($n < 1$)", "Ideal inviscid fluid"],
      correctIndex: 2,
      explanation:
        "Breaking dendritic agglomerates under shear causes apparent viscosity to drop with shear rate ($n < 1$, pseudoplastic behavior).",
    },
    {
      id: "tp01-q3",
      prompt: "If liquid steel has density $\\rho = 7000\\text{ kg/m}^3$ and dynamic viscosity $\\mu = 5.6 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$, what is its kinematic viscosity $\\nu$?",
      options: [
        "$8.0 \\times 10^{-7}\\text{ m}^2/\\text{s}$",
        "$3.92 \\times 10^{1}\\text{ m}^2/\\text{s}$",
        "$1.25 \\times 10^{-6}\\text{ m}^2/\\text{s}$",
        "$5.6 \\times 10^{-3}\\text{ m}^2/\\text{s}$",
      ],
      correctIndex: 0,
      explanation:
        "$\\nu = \\mu / \\rho = (5.6 \\times 10^{-3}) / 7000 = 8.0 \\times 10^{-7}\\text{ m}^2/\\text{s}$—surprisingly close to room-temperature water ($1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$)!",
    },
  ],
};
