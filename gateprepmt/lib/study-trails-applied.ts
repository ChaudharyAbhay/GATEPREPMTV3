import type { SubjectTrail } from "@/lib/study-trails-types";

export const APPLIED_STUDY_TRAILS: SubjectTrail[] = [
  {
    slug: "mechanical-metallurgy",
    title: "Mechanical Metallurgy",
    shortTitle: "Mechanical Met.",
    codename: "Stress & Fracture Lab",
    subjectKey: "Mechanical Metallurgy",
    gateMarks: "15–18 Marks",
    summitName: "Yield, Fracture & Creep",
    tagline:
      "Elasticity, Mohr's circle, yield criteria, dislocation mechanics, strengthening, fracture toughness, fatigue & creep.",
    nodes: [
      {
        id: "me-1",
        order: 1,
        tier: "Foundation",
        xp: 60,
        elevationLabel: "Base · 1,100 m",
        estimatedMins: 10,
        title: "Elasticity, True Stress–Strain & Necking",
        subtitle: "Poisson's ratio, isotropic constants, Hollomon flow curve, and Considère criterion.",
        concepts: [
          "Isotropic elastic constants obey $E = 2G(1+\\nu) = 3K(1-2\\nu)$, bounding Poisson's ratio $-1 < \\nu \\le 0.5$ ($\\nu=0.5$ is incompressible plastic flow).",
          "True stress $\\sigma_T = s(1+e)$ and true strain $\\varepsilon_T = \\ln(1+e)$ hold strictly up to **necking** (constant volume $A_0 L_0 = A L$).",
          "Hollomon strain-hardening law $\\sigma_T = K\\varepsilon_T^n$: **Considère criterion** shows diffuse necking begins when $\\frac{d\\sigma_T}{d\\varepsilon_T} = \\sigma_T$, so true uniform strain equals the strain-hardening exponent ($\\varepsilon_u = n$).",
        ],
        keyFormulas: [
          {
            label: "True vs Engineering Conversion",
            latex: "$$\\sigma_T = s(1+e), \\qquad \\varepsilon_T = \\ln(1+e)$$",
            note: "At necking onset: $\\varepsilon_u = n$ and UTS $= K(n/e)^n$.",
          },
        ],
        natTrap:
          "True fracture strain is $\\varepsilon_f = \\ln(A_0/A_f) = \\ln\\!\\left(\\frac{1}{1 - q}\\right)$ where $q$ is reduction in area—NOT $\\ln(1+e_f)$ once necking occurs!",
        checkpoints: [
          {
            id: "me-1-q1",
            prompt: "A metal obeying $\\sigma = 600\\varepsilon^{0.25}\\text{ MPa}$ begins necking in uniaxial tension at a true strain of:",
            options: ["0.125", "0.25", "0.50", "0.75"],
            correctIndex: 1,
            explanation: "By Considère criterion $d\\sigma/d\\varepsilon = \\sigma \\implies nK\\varepsilon^{n-1} = K\\varepsilon^n \\implies \\varepsilon_u = n = 0.25$.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-2",
        order: 2,
        tier: "Interactive Lab",
        xp: 90,
        elevationLabel: "Ridge · 1,750 m",
        estimatedMins: 14,
        title: "Mohr's Circle & Tresca / von Mises Yielding",
        subtitle: "Principal stresses, maximum shear, octahedral stress, and yield envelopes.",
        concepts: [
          "In 2D plane stress $(\\sigma_x, \\sigma_y, \\tau_{xy})$, principal stresses are $\\sigma_{1,2} = \\frac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$ and in-plane max shear is $\\tau_{\\max} = R = \\frac{\\sigma_1-\\sigma_2}{2}$.",
          "**Tresca (Max Shear)**: $\\sigma_{\\max} - \\sigma_{\\min} = \\sigma_y$ (hexagon). **von Mises (Distortion Energy)**: $\\sqrt{\\frac{1}{2}[(\\sigma_1-\\sigma_2)^2+(\\sigma_2-\\sigma_3)^2+(\\sigma_3-\\sigma_1)^2]} = \\sigma_y$ (ellipse).",
          "Under pure torsion ($\\sigma_1 = -\\sigma_2 = \\tau, \\sigma_3 = 0$), Tresca predicts yield at $\\tau_y = 0.5\\sigma_y$, whereas von Mises predicts $\\tau_y = \\sigma_y / \\sqrt{3} \\approx 0.577\\sigma_y$.",
        ],
        keyFormulas: [
          {
            label: "von Mises Equivalent Stress",
            latex: "$$\\sigma_{\\text{vm}} = \\sqrt{\\sigma_1^2 - \\sigma_1\\sigma_2 + \\sigma_2^2} \\quad (\\text{for } \\sigma_3 = 0)$$",
            note: "Equibiaxial tension ($\\sigma_1=\\sigma_2$) gives same yield $\\sigma_y$ for both criteria.",
          },
        ],
        natTrap:
          "For 2D states where $\\sigma_1$ and $\\sigma_2$ have the **same sign** (e.g. $\\sigma_1=100, \\sigma_2=50, \\sigma_3=0$), absolute maximum shear stress is $(\\sigma_1 - 0)/2 = 50$, NOT $(\\sigma_1 - \\sigma_2)/2$!",
        diagramKey: "mohr",
        diagramTitle: "Interactive Mohr's Circle & Yield Surface Plotter",
        checkpoints: [
          {
            id: "me-2-q1",
            prompt: "A ductile alloy with tensile yield $\\sigma_y = 300\\text{ MPa}$ undergoes pure shear. According to von Mises, yielding begins at shear stress:",
            options: ["$150\\text{ MPa}$", "$173.2\\text{ MPa}$", "$212.1\\text{ MPa}$", "$300\\text{ MPa}$"],
            correctIndex: 1,
            explanation: "von Mises pure shear yield is $\\tau_y = \\sigma_y/\\sqrt{3} = 300/1.732 \\approx 173.2\\text{ MPa}$.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-3",
        order: 3,
        tier: "Core",
        xp: 80,
        elevationLabel: "Step · 2,350 m",
        estimatedMins: 13,
        title: "Slip, Schmid's Law & Dislocation Stress Fields",
        subtitle: "Critical resolved shear stress, Peach–Koehler force, climb vs cross-slip.",
        concepts: [
          "**Schmid's Law**: $\\tau_{\\text{RSS}} = \\sigma \\cos\\phi\\cos\\lambda$. Slip initiates when $\\tau_{\\text{RSS}} = \\tau_{\\text{CRSS}}$. Maximum Schmid factor is $0.5$ ($\\phi=\\lambda=45^\\circ$); if $\\phi=90^\\circ$ or $\\lambda=90^\\circ$, resolved shear is zero (brittle cleavage or secondary slip).",
          "**Edge** dislocations ($\\mathbf{b} \\perp \\mathbf{t}$) have hydrostatic compression above and tension below the extra half-plane, enabling vacancy **climb** (non-conservative, high $T$); **Screw** dislocations ($\\mathbf{b} \\parallel \\mathbf{t}$) have pure shear stress fields and **cross-slip** without diffusion.",
          "Peach–Koehler force per unit length: $\\mathbf{f} = (\\boldsymbol{\\sigma}\\cdot\\mathbf{b})\\times\\mathbf{t}$; simple glide force magnitude is $\\tau b$.",
        ],
        keyFormulas: [
          {
            label: "Schmid's Law & Dislocation Glide",
            latex: "$$\\sigma_y = \\frac{\\tau_{\\text{CRSS}}}{\\cos\\phi\\cos\\lambda}, \\qquad f = \\tau b$$",
            note: "FCC has 12 slip systems $\\{111\\}\\langle 1\\bar{1}0\\rangle$ (most ductile).",
          },
        ],
        natTrap:
          "Check $\\phi + \\lambda \\le 90^\\circ$! In a single crystal with $[001]$ tensile axis, $\\cos\\phi$ is angle with slip plane **normal**, and $\\cos\\lambda$ is angle with slip **direction**.",
        checkpoints: [
          {
            id: "me-3-q1",
            prompt: "Which dislocation motion requires vacancy diffusion and is therefore thermally activated (non-conservative)?",
            options: ["Glide of edge dislocation", "Cross-slip of screw dislocation", "Climb of edge dislocation", "Shockley partial glide"],
            correctIndex: 2,
            explanation: "Edge climb moves the dislocation normal to its slip plane by absorbing or emitting vacancies.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-4",
        order: 4,
        tier: "Core",
        xp: 80,
        elevationLabel: "Camp · 2,900 m",
        estimatedMins: 13,
        title: "Strengthening Mechanisms & Recovery/Recrystallization",
        subtitle: "Hall-Petch, Taylor work hardening, solid-solution, Orowan, and annealing stages.",
        concepts: [
          "**Grain-boundary strengthening (Hall–Petch)**: $\\sigma_y = \\sigma_0 + k_y d^{-1/2}$ (breaks down below $\\sim 10\\text{–}20\\text{ nm}$ grain-boundary sliding). **Work hardening (Taylor)**: $\\Delta\\tau = \\alpha G b \\sqrt{\\rho}$.",
          "**Solid-solution strengthening** scales with size misfit $\\delta$ and modulus mismatch, typically $\\Delta\\tau \\propto G\\epsilon^{3/2}c^{1/2}$ (Cottrell locking creates upper/lower yield point & Lüders bands in low-C BCC steel).",
          "**Cold-work annealing**: Recovery (dislocation rearrangement, residual stress relief, electrical conductivity rises, hardness barely drops) $\\to$ **Recrystallization** (strain-free equiaxed grains nucleate & grow, sharp drop in hardness, rises in ductility) $\\to$ Grain growth.",
        ],
        keyFormulas: [
          {
            label: "Hall–Petch & Taylor Relations",
            latex: "$$\\sigma_y = \\sigma_0 + k_y d^{-1/2}, \\qquad \\tau = \\tau_0 + \\alpha G b \\sqrt{\\rho}$$",
            note: "Smaller grain size $d$ raises BOTH yield strength AND low-T toughness!",
          },
        ],
        natTrap:
          "Grain refinement is the **only** common strengthening mechanism that simultaneously increases **both strength and fracture toughness** (lowers DBTT in BCC steels)!",
        checkpoints: [
          {
            id: "me-4-q1",
            prompt: "If reducing grain diameter from $100\\,\\mu\\text{m}$ to $25\\,\\mu\\text{m}$ doubles the Hall-Petch increment $k_y d^{-1/2}$, refining further to $6.25\\,\\mu\\text{m}$ multiplies the original $100\\,\\mu\\text{m}$ increment by:",
            options: ["2×", "4×", "8×", "16×"],
            correctIndex: 1,
            explanation: "$(100/6.25)^{1/2} = \\sqrt{16} = 4\\times$.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-5",
        order: 5,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Ridge · 3,450 m",
        estimatedMins: 14,
        title: "Griffith Criterion & Fracture Mechanics (LEFM)",
        subtitle: "Energy release rate G, stress intensity K_I, plastic zone, and plane-strain K_IC.",
        concepts: [
          "**Griffith brittle fracture**: $\\sigma_f = \\sqrt{\\frac{2E\\gamma_s}{\\pi a}}$ (plane stress) for an internal crack of length $2a$; Irwin–Orowan replaces $\\gamma_s$ with $\\gamma_s + \\gamma_p$ for quasi-brittle metals.",
          "**Mode-I Stress Intensity**: $K_I = Y\\sigma\\sqrt{\\pi a}$. Crack propagates unstably when $K_I \\ge K_{IC}$. Thick plates enforce **plane strain** ($\\varepsilon_z=0$, high triaxiality $\\to$ lower, geometry-independent $K_{IC}$); thin sheets exhibit plane stress ($K_c > K_{IC}$, slant shear lips).",
          "Irwin first-order plastic zone radius: $r_p \\approx \\frac{1}{2\\pi}\\left(\\frac{K_I}{\\sigma_y}\\right)^2$ (plane stress) or $\\frac{1}{6\\pi}\\left(\\frac{K_I}{\\sigma_y}\\right)^2$ (plane strain). Valid $K_{IC}$ testing requires $B, a \\ge 2.5(K_{IC}/\\sigma_y)^2$.",
        ],
        keyFormulas: [
          {
            label: "Fracture Toughness & Energy Release Rate",
            latex: "$$K_I = Y\\sigma\\sqrt{\\pi a}, \\qquad G_I = \\frac{K_I^2}{E'} \\;\\left(E' = \\frac{E}{1-\\nu^2}\\text{ plane strain}\\right)$$",
            note: "Internal crack uses half-length $a$; edge crack uses full crack depth $a$ with $Y \\approx 1.12$.",
          },
        ],
        natTrap:
          "Read carefully: \"an internal crack of length $2\\text{ mm}$\" means $2a = 2\\text{ mm} \\implies a = 1\\text{ mm}$! Whereas \"an edge crack of length $2\\text{ mm}$\" means $a = 2\\text{ mm}$!",
        checkpoints: [
          {
            id: "me-5-q1",
            prompt: "A plate fails at $200\\text{ MPa}$ with an internal crack of total length $2a = 4\\text{ mm}$ ($Y=1$). Its fracture toughness $K_{IC}$ ($\\text{MPa}\\sqrt{\\text{m}}$) is closest to:",
            options: ["$11.2$", "$15.9$", "$22.4$", "$31.8$"],
            correctIndex: 1,
            explanation: "$a = 2\\text{ mm} = 0.002\\text{ m}$. $K_{IC} = 200\\sqrt{\\pi \\times 0.002} = 200\\sqrt{0.006283} \\approx 15.85\\text{ MPa}\\sqrt{\\text{m}}$.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-6",
        order: 6,
        tier: "Core",
        xp: 85,
        elevationLabel: "Crag · 3,900 m",
        estimatedMins: 14,
        title: "Fatigue, S–N, Mean Stress & Paris Law",
        subtitle: "Endurance limit, Goodman/Soderberg/Gerber, Miner's rule, and da/dN integration.",
        concepts: [
          "Cyclic parameters: $\\Delta\\sigma = \\sigma_{\\max} - \\sigma_{\\min}$, amplitude $\\sigma_a = \\Delta\\sigma/2$, mean $\\sigma_m = (\\sigma_{\\max}+\\sigma_{\\min})/2$, stress ratio $R = \\sigma_{\\min}/\\sigma_{\\max}$.",
          "Mean stress correction: **Goodman** $\\frac{\\sigma_a}{\\sigma_e} + \\frac{\\sigma_m}{\\sigma_u} = 1$ (linear, uses UTS); **Soderberg** uses $\\sigma_y$ (most conservative); **Gerber** uses $(\\sigma_m/\\sigma_u)^2$ (parabolic).",
          "Subcritical crack propagation Stage II obeys **Paris Law**: $\\frac{da}{dN} = C(\\Delta K)^m$ where $\\Delta K = Y\\Delta\\sigma\\sqrt{\\pi a}$. Integrating from $a_i$ to $a_f$ predicts remaining fatigue cycles $N_f$.",
        ],
        keyFormulas: [
          {
            label: "Miner's Rule & Paris Law",
            latex: "$$\\sum \\frac{n_i}{N_i} = 1, \\qquad \\frac{da}{dN} = C(\\Delta K)^m$$",
            note: "On a $\\log(da/dN)$ vs $\\log(\\Delta K)$ plot, slope = $m$ (typically 2–4 for ductile metals).",
          },
        ],
        natTrap:
          "Only **compressive** part of a cycle does not open a crack tip: if $\\sigma_{\\min} < 0$ in Paris Law problems, $\\Delta K_{\\text{eff}} = Y\\sigma_{\\max}\\sqrt{\\pi a}$ (check whether problem uses $\\sigma_{\\max}-0$ or full range).",
        checkpoints: [
          {
            id: "me-6-q1",
            prompt: "In a fatigue test with $\\sigma_{\\max} = +300\\text{ MPa}$ and $\\sigma_{\\min} = -100\\text{ MPa}$, what are the mean stress $\\sigma_m$ and stress amplitude $\\sigma_a$?",
            options: [
              "$\\sigma_m = 200,\\; \\sigma_a = 100$",
              "$\\sigma_m = 100,\\; \\sigma_a = 200$",
              "$\\sigma_m = 100,\\; \\sigma_a = 400$",
              "$\\sigma_m = 0,\\; \\sigma_a = 200$",
            ],
            correctIndex: 1,
            explanation: "$\\sigma_m = (300 - 100)/2 = 100\\text{ MPa}$, $\\sigma_a = (300 - (-100))/2 = 200\\text{ MPa}$.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-7",
        order: 7,
        tier: "Core",
        xp: 80,
        elevationLabel: "Col · 4,300 m",
        estimatedMins: 12,
        title: "Creep Mechanisms & Larson–Miller Parameter",
        subtitle: "Primary/secondary/tertiary creep, Nabarro-Herring vs Coble, and creep-resistant design.",
        concepts: [
          "High-temperature creep ($T > 0.4\\, T_m$ in K) progresses through **Primary** (strain hardening > recovery), **Secondary** (steady-state $\\dot{\\varepsilon}_s$, minimum rate), and **Tertiary** (void coalescence/necking to rupture).",
          "Steady-state rate obeys $\\dot{\\varepsilon}_s = A\\,\\sigma^n d^{-p}\\exp(-Q_c/RT)$: **Dislocation climb** ($n \\approx 4\\text{–}7, p=0$, $Q_c = Q_{\\text{self}}$); **Nabarro–Herring** ($n=1, p=2$, lattice diffusion); **Coble** ($n=1, p=3$, grain-boundary diffusion).",
          "**Larson–Miller Parameter**: $\\text{LMP} = T(C + \\log_{10} t_r)$ (with $T$ in K, $C \\approx 20$) extrapolates short-time accelerated rupture tests to 100,000-hour service life.",
        ],
        keyFormulas: [
          {
            label: "Power-Law & Diffusional Creep",
            latex: "$$\\dot{\\varepsilon}_s = A\\frac{D G b}{kT}\\left(\\frac{b}{d}\\right)^p\\left(\\frac{\\sigma}{G}\\right)^n$$",
            note: "Fine grains HURT creep resistance ($\\dot{\\varepsilon} \\propto d^{-2}$ or $d^{-3}$)—hence single-crystal superalloy turbine blades!",
          },
        ],
        natTrap:
          "Unlike room-temperature strength (where small grains help via Hall–Petch), **large grains / single crystals** improve creep resistance at $T > 0.5\\, T_m$!",
        checkpoints: [
          {
            id: "me-7-q1",
            prompt: "Doubling the grain size $d$ under pure Coble creep at fixed stress and temperature reduces the steady-state creep rate by a factor of:",
            options: ["2", "4", "8", "16"],
            correctIndex: 2,
            explanation: "Coble creep scales as $\\dot{\\varepsilon} \\propto d^{-3}$, so $2^3 = 8\\times$ slower creep.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
      {
        id: "me-8",
        order: 8,
        tier: "Summit Boss",
        xp: 120,
        elevationLabel: "Summit · 4,680 m",
        estimatedMins: 14,
        title: "DBTT, Impact Toughness & Failure Analysis Boss",
        subtitle: "Charpy V-notch transitions, fractography (dimples vs cleavage vs striations), and combined failure.",
        concepts: [
          "**DBTT** (Ductile-to-Brittle Transition) occurs sharply in BCC metals (carbon steels) because Peierls-Nabarro friction stress rises steeply as $T$ falls; FCC metals (Cu, Al, austenitic SS) lack a sharp DBTT.",
          "Lowering DBTT in steels: refine grain size, lower C/P/N, add Mn/Ni, quench & temper instead of coarse pearlite.",
          "Fractography signatures: **Ductile overload** $\\to$ equiaxed microvoid dimples; **Brittle cleavage** $\\to$ flat facets with river patterns; **Fatigue** $\\to$ beach marks (macro) + striations (micro); **Intergranular** $\\to$ rock-candy grain facets (temper embrittlement / hydrogen / SCC).",
        ],
        keyFormulas: [
          {
            label: "Hall–Petch Effect on DBTT",
            latex: "$$T_{\\text{DBTT}} \\propto \\text{const} - \\beta\\, d^{-1/2}$$",
            note: "Finer ferrite grains simultaneously raise $\\sigma_y$ and depress $T_{\\text{DBTT}}$.",
          },
        ],
        natTrap:
          "Do not confuse macro **beach marks** (stop/start load changes visible to naked eye) with micro **striations** (one cycle per striation seen under SEM!).",
        checkpoints: [
          {
            id: "me-8-q1",
            prompt: "Which alloy retains high impact toughness even at cryogenic liquid-nitrogen temperature ($-196^\\circ\\text{C}$) without showing a sharp DBTT?",
            options: ["Plain 0.45% C normalized steel", "AISI 304 austenitic stainless steel (FCC)", "Coarse-grained ferritic iron", "High-P cast iron"],
            correctIndex: 1,
            explanation: "FCC austenitic stainless steel has low Peierls stress nearly independent of T and resists cleavage fracture.",
          },
        ],
        practiceSubject: "Mechanical Metallurgy",
      },
    ],
  },
  {
    slug: "manufacturing-processes",
    title: "Manufacturing Processes",
    shortTitle: "Manufacturing",
    codename: "Foundry & Mill",
    subjectKey: "Manufacturing Processes",
    gateMarks: "12–15 Marks",
    summitName: "Shaping, Joining & NDT",
    tagline:
      "Metal casting & solidification, bulk deformation (rolling, forging, extrusion, drawing), welding, powder met & NDT.",
    nodes: [
      {
        id: "mf-1",
        order: 1,
        tier: "Foundation",
        xp: 60,
        elevationLabel: "Base · 1,000 m",
        estimatedMins: 10,
        title: "Gating Design, Sprue Aspiration & Fluidity",
        subtitle: "Bernoulli sprue taper, pressurized vs unpressurized gating, and pouring rate.",
        concepts: [
          "To prevent air aspiration in a vertical sprue of height $h_t$ (basin depth $h_b$ to sprue base $h_t$), continuity + Bernoulli dictate hyperbolic taper: $A_2 / A_1 = \\sqrt{h_b / h_t}$, where $v = \\sqrt{2gh}$.",
          "Gating ratio `Sprue : Runner : Ingate`: **Pressurized** (e.g. $1 : 0.75 : 0.5$ — chokes at ingates, high jet velocity, dross risk for Al/Mg) vs **Unpressurized** (e.g. $1 : 2 : 4$ — low velocity, smooth mold fill for light alloys).",
          "Fluidity increases with higher superheat, lower melt viscosity, and pure/eutectic freezing (narrow freezing range avoids mushy-zone blockage).",
        ],
        keyFormulas: [
          {
            label: "Free-Fall Sprue Velocity & Taper",
            latex: "$$v = \\sqrt{2gh}, \\qquad \\frac{A_{\\text{exit}}}{A_{\\text{top}}} = \\sqrt{\\frac{h_{\\text{basin}}}{h_{\\text{total}}}}$$",
            note: "Mold filling time depends on whether gating is top-gated ($t = V/(Av)$) or bottom-gated ($t = \\frac{2A_m}{A_g\\sqrt{2g}}(\\sqrt{H}-\\sqrt{H-h_c})$).",
          },
        ],
        natTrap:
          "Bottom-gating filling time is **2×** top-gating filling time when filling up to full metallostatic head $H = h_c$ because average head decreases as the mold fills!",
        checkpoints: [
          {
            id: "mf-1-q1",
            prompt: "In a bottom-gated mold of height $H$ equal to total sprue head $H$, the time to fill the mold compared to a top-gated mold of the same gate area is:",
            options: ["Equal", "Half", "Twice", "Four times"],
            correctIndex: 2,
            explanation: "$t_{\\text{bottom}} = \\frac{2 A_m}{A_g\\sqrt{2g}}\\sqrt{H} = 2 \\cdot \\frac{A_m H}{A_g\\sqrt{2gH}} = 2\\, t_{\\text{top}}$.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-2",
        order: 2,
        tier: "Core",
        xp: 80,
        elevationLabel: "Ridge · 1,550 m",
        estimatedMins: 12,
        title: "Solidification, Chvorinov's Rule & Riser Design",
        subtitle: "Modulus V/A, constitutional supercooling, shrinkage compensation, and Caine's method.",
        concepts: [
          "**Chvorinov's Rule**: Total solidification time $t_s = C_m \\left(\\frac{V}{A}\\right)^n$ ($n \\approx 2$), where modulus $M = V/A$. For directional soundness, riser modulus must exceed casting modulus ($M_r \\ge 1.2 M_c$).",
          "Optimal cylindrical riser aspect ratio (minimizing heat-loss area per unit volume): $H = D$ for side/blind riser, or $H = D/2$ when top surface is insulated/open-to-air? Wait carefully: total cylinder surface $A = 2(\\pi D^2/4) + \\pi D H$ gives minimum $A/V$ at $H = D$; with an insulated top ($A = \\pi D^2/4 + \\pi D H$), minimum is at $H = D/2$!",
          "**Constitutional supercooling**: planar interface breaks down into cells/dendrites when thermal gradient-to-growth-rate ratio $\\frac{G}{R} < -\\frac{m_L C_0 (1-k)}{k D_L}$.",
        ],
        keyFormulas: [
          {
            label: "Chvorinov Solidification Time",
            latex: "$$t_s = C_m \\left(\\frac{V}{A}\\right)^2$$",
            note: "Exclude insulated surfaces (e.g. riser sleeve walls or exothermic top) from cooling area $A$!",
          },
        ],
        natTrap:
          "Compare cooling rates: for equal volume, **Sphere** cools slowest (smallest $A$), followed by Cylinder ($H=D$), Cube, and Thin Plate (fastest)!",
        checkpoints: [
          {
            id: "mf-2-q1",
            prompt: "If all dimensions of a cube casting are doubled, its solidification time by Chvorinov's rule ($n=2$) increases by:",
            options: ["2×", "4×", "8×", "16×"],
            correctIndex: 1,
            explanation: "Modulus $V/A = a/6$ doubles when edge $a$ doubles, so $t_s \\propto (V/A)^2$ increases $4\\times$.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-3",
        order: 3,
        tier: "Core",
        xp: 80,
        elevationLabel: "Step · 2,100 m",
        estimatedMins: 13,
        title: "Flat Rolling, Draft Limit & Roll Force",
        subtitle: "Maximum bite draft μ²R, forward slip, neutral point, and rolling torque.",
        concepts: [
          "Maximum unaided draft in flat rolling: $\\Delta h_{\\max} = h_0 - h_f = \\mu^2 R$, and maximum bite angle $\\alpha_{\\max} = \\tan^{-1}\\mu$ (approx $\\mu$ radians).",
          "Projected arc of contact length $L_p \\approx \\sqrt{R\\,\\Delta h}$. Rolling force $F = \\bar{\\sigma}_f \\cdot w \\cdot L_p$ (with friction-hill factor $\\sim 1 + \\frac{\\mu L_p}{2\\bar{h}}$), torque per roll $T = F \\cdot a$ ($a \\approx 0.5 L_p$ hot, $0.45 L_p$ cold), power $P = 2\\pi N (2T) = 2\\omega F a$.",
          "At the **neutral (no-slip) point**, roll surface speed equals strip speed; exit strip moves faster than rolls (**forward slip**).",
        ],
        keyFormulas: [
          {
            label: "Maximum Rolling Draft & Arc Length",
            latex: "$$\\Delta h_{\\max} = \\mu^2 R, \\qquad L_p = \\sqrt{R\\,\\Delta h}$$",
            note: "$R$ is roll **radius** (not diameter!), and power is $2 \\times \\omega \\times T_{\\text{one roll}}$.",
          },
        ],
        natTrap:
          "Two classic GATE rolling traps: (1) using roll diameter $D$ instead of radius $R = D/2$, and (2) forgetting the factor of **2** for TWO rolls in total rolling power $P = 2\\omega F a$!",
        checkpoints: [
          {
            id: "mf-3-q1",
            prompt: "Rolls of diameter $400\\text{ mm}$ have friction coefficient $\\mu = 0.15$ against steel plate. Maximum possible draft in one pass is:",
            options: ["$4.5\\text{ mm}$", "$9.0\\text{ mm}$", "$30\\text{ mm}$", "$2.25\\text{ mm}$"],
            correctIndex: 0,
            explanation: "Roll radius $R = 400/2 = 200\\text{ mm}$. $\\Delta h_{\\max} = \\mu^2 R = (0.15)^2 \\times 200 = 0.0225 \\times 200 = 4.5\\text{ mm}$.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-4",
        order: 4,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Camp · 2,650 m",
        estimatedMins: 13,
        title: "Forging, Extrusion & Wire Drawing",
        subtitle: "Slab analysis friction hill, ideal vs redundant work, and max drawing reduction.",
        concepts: [
          "Open-die slab forging average pressure for cylindrical billet (diameter $D$, height $h$, Coulomb friction $\\mu$): $p_{\\text{avg}} \\approx \\sigma_f \\left(1 + \\frac{\\mu D}{3h}\\right)$ (or $1 + \\frac{2\\mu a}{h}$ for plane-strain slab of width $2a$).",
          "Extrusion pressure for ratio $R_e = A_0/A_f$: ideal $p_{\\text{ideal}} = \\bar{Y}\\ln R_e$; real pressure adds friction and redundant shear work (e.g. $p = \\bar{Y}(a + b\\ln R_e)$). Direct extrusion requires higher ram force than indirect because of billet–container wall friction.",
          "Ideal wire drawing stress $\\sigma_d = \\bar{Y}\\ln\\!\\left(\\frac{A_0}{A_f}\\right)$. Setting $\\sigma_d = \\bar{Y}$ gives theoretical max single-pass reduction $1 - 1/e \\approx 63.2\\%$ (lower in practice due to friction and die angle).",
        ],
        keyFormulas: [
          {
            label: "Ideal Drawing & Extrusion Strain",
            latex: "$$\\varepsilon = \\ln\\left(\\frac{A_0}{A_f}\\right) = \\ln R_e, \\qquad r_{\\max,\\text{ideal}} = 1 - \\frac{1}{e} \\approx 63.2\\%$$",
            note: "Always compute flow stress at true strain $\\varepsilon = \\ln(A_0/A_f)$.",
          },
        ],
        natTrap:
          "Mean flow stress $\\bar{Y}$ for Hollomon material $\\sigma = K\\varepsilon^n$ over strain $0 \\to \\varepsilon$ is $\\bar{Y} = \\frac{K\\varepsilon^n}{n+1}$, NOT simply $K\\varepsilon^n$!",
        checkpoints: [
          {
            id: "mf-4-q1",
            prompt: "The theoretical maximum percentage reduction in area per pass for frictionless wire drawing of a non-hardening metal is:",
            options: ["50.0%", "63.2%", "73.2%", "36.8%"],
            correctIndex: 1,
            explanation: "$\\sigma_d = Y\\ln(A_0/A_f) = Y \\implies A_0/A_f = e \\implies r = 1 - 1/e \\approx 0.632 = 63.2\\%$.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-5",
        order: 5,
        tier: "Core",
        xp: 80,
        elevationLabel: "Ridge · 3,150 m",
        estimatedMins: 12,
        title: "Welding Heat Input, HAZ & Weld Metallurgy",
        subtitle: "Arc power, travel speed, Carbon Equivalent, solidification cracking & polarity.",
        concepts: [
          "Net heat input per unit weld length: $H = \\eta\\,\\frac{V \\cdot I}{v}$ (J/mm when $v$ is mm/s). Higher $H$ widens the **Heat-Affected Zone (HAZ)** and **slows** cooling rate, reducing martensite/cold-cracking risk in high-CE steels.",
          "In **DCEN** (electrode negative, standard for GTAW/TIG), electrons bombard the workpiece (~2/3 heat to plate for deep, narrow penetration); in **DCEP** (electrode positive, common in SMAW/GMAW), ion bombardment cleans surface oxides on Al/Mg while putting more heat at the electrode tip.",
          "**Carbon Equivalent** $\\text{CE} = \\text{C} + \\frac{\\text{Mn}}{6} + \\frac{\\text{Cr+Mo+V}}{5} + \\frac{\\text{Ni+Cu}}{15}$: if $\\text{CE} > 0.40\\text{–}0.45$, preheat and low-hydrogen electrodes prevent hydrogen-induced cold cracking.",
        ],
        keyFormulas: [
          {
            label: "Arc Welding Net Heat Input",
            latex: "$$H = \\eta\\, \\frac{V \\cdot I}{v} \\quad (\\text{J/mm})$$",
            note: "Convert travel speed $v$ from mm/min to **mm/s** before dividing!",
          },
        ],
        natTrap:
          "Welding speed is frequently given in **mm/min** or **cm/min** while $V\\cdot I$ is in Watts (J/s)—divide speed by $60$ first!",
        checkpoints: [
          {
            id: "mf-5-q1",
            prompt: "An arc weld runs at $25\\text{ V}$, $200\\text{ A}$, thermal efficiency $\\eta=0.80$, and speed $300\\text{ mm/min}$. The net heat input (kJ/mm) is:",
            options: ["$0.80$", "$1.25$", "$13.3$", "$0.50$"],
            correctIndex: 0,
            explanation: "$v = 300/60 = 5\\text{ mm/s}$. $H = 0.80 \\times (25 \\times 200)/5 = 4000/5 = 800\\text{ J/mm} = 0.80\\text{ kJ/mm}$.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-6",
        order: 6,
        tier: "Core",
        xp: 75,
        elevationLabel: "Crag · 3,550 m",
        estimatedMins: 11,
        title: "Powder Metallurgy & Solid-State Sintering",
        subtitle: "Atomization, compaction density, neck growth, and liquid-phase sintering.",
        concepts: [
          "Atomization (water = irregular high green-strength powders; gas = spherical high flowability/tap density for MIM/HIP).",
          "Sintering below $T_m$ ($0.7\\text{–}0.85\\,T_m$) is driven by **reduction in total surface free energy** via curvature chemical potential $\\Delta\\mu = \\gamma\\Omega(1/r_1 + 1/r_2)$.",
          "Mass transport mechanisms: **Surface diffusion & evaporation-condensation** grow the inter-particle neck WITHOUT densification (no center-to-center shrinkage), whereas **Volume & Grain-boundary diffusion** cause neck growth AND shrinkage/densification.",
        ],
        keyFormulas: [
          {
            label: "Sintering Driving Force",
            latex: "$$\\Delta P = \\gamma\\left(\\frac{1}{\\rho} - \\frac{1}{x}\\right)$$",
            note: "Sharp concave neck radius $\\rho$ pulls atoms into the neck; fine powders sinter much faster (Herring scaling).",
          },
        ],
        natTrap:
          "Surface diffusion strengthens the compact by growing necks, **but does NOT eliminate porosity or shrink dimensions**—only bulk/grain-boundary diffusion densifies!",
        checkpoints: [
          {
            id: "mf-6-q1",
            prompt: "Which solid-state sintering transport path produces neck growth WITHOUT macroscopic shrinkage (densification)?",
            options: [
              "Grain-boundary diffusion",
              "Lattice (volume) diffusion from grain boundaries",
              "Surface diffusion",
              "Plastic viscous flow",
            ],
            correctIndex: 2,
            explanation: "Surface diffusion moves atoms from convex particle surfaces to the concave neck without bringing particle centers closer.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-7",
        order: 7,
        tier: "Trap Drill",
        xp: 80,
        elevationLabel: "Col · 3,950 m",
        estimatedMins: 12,
        title: "Non-Destructive Testing (NDT) Matrix",
        subtitle: "Liquid penetrant, magnetic particle, eddy current, ultrasonic & radiography.",
        concepts: [
          "**Liquid Penetrant (LPT)**: ONLY surface-breaking defects on non-porous materials (works on Al, Ti, 304 SS, ceramics).",
          "**Magnetic Particle (MPT)**: Surface + slightly subsurface defects, strictly **ferromagnetic** alloys (carbon/low-alloy steels; **FAILS** on austenitic 304 SS, Al, Cu!).",
          "**Eddy Current (ECT)**: Electrically conductive metals (surface/near-surface cracks, coating thickness, alloy sorting). **Ultrasonic (UT)** & **Radiography (RT)**: Volumetric internal flaws (UT excels at planar cracks normal to beam via acoustic impedance $Z=\\rho c$; RT excels at volumetric porosity/slag).",
        ],
        keyFormulas: [
          {
            label: "Ultrasonic Reflection Coefficient",
            latex: "$$R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2, \\qquad Z = \\rho\\, v_L$$",
            note: "Steel–air crack interface ($Z_{\\text{air}} \\approx 0$) reflects $\\sim 100\\%$ of ultrasonic energy!",
          },
        ],
        natTrap:
          "GATE loves testing **304/316 austenitic stainless steel** with MPT—remember austenitic SS is paramagnetic, so MPT cannot detect cracks in it!",
        checkpoints: [
          {
            id: "mf-7-q1",
            prompt: "Which NDT method CANNOT be used to inspect surface cracks in an austenitic AISI 304 stainless steel plate?",
            options: ["Liquid penetrant testing", "Magnetic particle testing", "Eddy current testing", "Ultrasonic shear-wave testing"],
            correctIndex: 1,
            explanation: "AISI 304 is FCC paramagnetic (non-ferromagnetic), so magnetic flux leakage cannot hold iron particles.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
      {
        id: "mf-8",
        order: 8,
        tier: "Summit Boss",
        xp: 115,
        elevationLabel: "Summit · 4,310 m",
        estimatedMins: 13,
        title: "Casting Defects & Process Troubleshooting Boss",
        subtitle: "Hot tearing, shrinkage pipe, cold shuts, HAZ sensitization, and sheet formability.",
        concepts: [
          "Defect triage: **Hot tearing** occurs in long-freezing-range alloys restrained by rigid cores near the solidus; **Shrinkage cavity** indicates undersized/prematurely frozen riser; **Gas porosity** (pinholes) stems from dissolved $\\text{H}_2$ in Al or moisture in sand.",
          "Sheet metal forming: **Plastic strain ratio ($r$-value)** $= \\varepsilon_w/\\varepsilon_t$ measures normal anisotropy (high $\\bar{r}$ resists thinning in deep drawing, boosting LDR); **Work-hardening $n$** governs stretchability; **Earing** stems from planar anisotropy ($\\Delta r \\neq 0$).",
        ],
        keyFormulas: [
          {
            label: "Normal & Planar Anisotropy",
            latex: "$$\\bar{r} = \\frac{r_0 + 2r_{45} + r_{90}}{4}, \\qquad \\Delta r = \\frac{r_0 - 2r_{45} + r_{90}}{2}$$",
            note: "Ideal deep-drawing sheet has **high $\\bar{r}$** and **$\\Delta r \\approx 0$** (no ears).",
          },
        ],
        natTrap:
          "High $\\bar{r}$ improves **deep drawing** (cup wall resists thinning), whereas high $n$ improves **stretch forming** (delays localized necking).",
        checkpoints: [
          {
            id: "mf-8-q1",
            prompt: "To minimize earing defects during deep drawing of a sheet metal blank, the planar anisotropy parameter $\\Delta r$ should be:",
            options: ["Maximized", "Close to zero", "Negative and large", "Equal to $n$"],
            correctIndex: 1,
            explanation: "Earing height increases with $|\\Delta r|$; $\\Delta r = 0$ gives uniform radial flow around the cup rim.",
          },
        ],
        practiceSubject: "Manufacturing Processes",
      },
    ],
  },
  {
    slug: "math-aptitude",
    title: "Engineering Math & General Aptitude",
    shortTitle: "Math & GA",
    codename: "Quant Observatory",
    subjectKey: "Engineering Mathematics",
    gateMarks: "28 Marks (Combined)",
    summitName: "High-Yield Quant Mastery",
    tagline:
      "Linear algebra, calculus, ODEs/PDEs, Laplace, numerical methods, probability/stats, and General Aptitude sprint.",
    nodes: [
      {
        id: "ma-1",
        order: 1,
        tier: "Foundation",
        xp: 65,
        elevationLabel: "Base · 1,250 m",
        estimatedMins: 11,
        title: "Linear Algebra: Rank, Eigenvalues & Cayley–Hamilton",
        subtitle: "Trace/determinant shortcuts, matrix powers, and system consistency.",
        concepts: [
          "For any $n\\times n$ matrix $A$: $\\sum_{i=1}^n \\lambda_i = \\text{trace}(A)$ and $\\prod_{i=1}^n \\lambda_i = \\det(A)$. If $A$ has eigenvalue $\\lambda$, then $A^k$ has $\\lambda^k$, $A^{-1}$ has $1/\\lambda$, and $A + cI$ has $\\lambda + c$.",
          "**Rank-Nullity Theorem**: $\\text{rank}(A) + \\text{nullity}(A) = n$ (number of columns). Homogeneous $Ax=0$ has non-trivial solutions iff $\\text{rank}(A) < n$ (i.e. $\\det(A)=0$ for square $A$).",
          "Real symmetric matrices ($A^T=A$) always have **real eigenvalues** and **orthogonal eigenvectors** for distinct $\\lambda$.",
        ],
        keyFormulas: [
          {
            label: "Eigenvalue Invariants",
            latex: "$$\\sum \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod \\lambda_i = \\det(A)$$",
            note: "Fastest 5-second sanity check for almost every GATE linear algebra MCQ!",
          },
        ],
        natTrap:
          "Wait before answering \"diagonalizable\": repeated eigenvalues are diagonalizable ONLY if geometric multiplicity equals algebraic multiplicity (symmetric matrices always qualify!).",
        checkpoints: [
          {
            id: "ma-1-q1",
            prompt: "A $3\\times 3$ matrix $A$ has eigenvalues $1, -2, 3$. What is the determinant of $A^2 + 2I$?",
            options: ["$6$", "$12$", "$198$", "$36$"],
            correctIndex: 2,
            explanation: "Eigenvalues of $A^2+2I$ are $\\lambda^2+2$: $1^2+2=3$, $(-2)^2+2=6$, $3^2+2=11$. Product $= 3 \\times 6 \\times 11 = 198$.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-2",
        order: 2,
        tier: "Core",
        xp: 75,
        elevationLabel: "Ridge · 1,800 m",
        estimatedMins: 12,
        title: "Single & Multivariable Calculus, Maxima/Minima",
        subtitle: "L'Hôpital/Taylor limits, Leibniz rule, Hessian test, and definite integrals.",
        concepts: [
          "For $f(x,y)$ at stationary point $(f_x=0, f_y=0)$, define $r=f_{xx}, s=f_{xy}, t=f_{yy}$: if $rt - s^2 > 0$, it is a **local min** when $r>0$ and **local max** when $r<0$; if $rt-s^2 < 0$, it is a **saddle point**.",
          "Integration shortcuts: $\\int_{-a}^{a} f(x)\\,dx = 0$ if $f$ is odd; Gamma function $\\Gamma(n) = (n-1)!$, $\\Gamma(1/2) = \\sqrt{\\pi}$.",
          "**Leibniz differentiation under integral**: $\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(t)\\,dt = f(b(x))b'(x) - f(a(x))a'(x)$.",
        ],
        keyFormulas: [
          {
            label: "Taylor Series & Directional Derivative",
            latex: "$$D_{\\hat{u}} f = \\nabla f \\cdot \\hat{u}, \\qquad |D_{\\hat{u}}f|_{\\max} = \\|\\nabla f\\|$$",
            note: "Always normalize direction vector $\\mathbf{u}$ to unit vector $\\hat{u} = \\mathbf{u}/\\|\\mathbf{u}\\|$!",
          },
        ],
        natTrap:
          "For directional derivative along $\\mathbf{v} = 3\\hat{i} + 4\\hat{j}$, forgetting to divide by $\\|\\mathbf{v}\\| = 5$ is the #1 calculus NAT error!",
        checkpoints: [
          {
            id: "ma-2-q1",
            prompt: "Maximum rate of increase of $\\phi(x,y,z) = x^2 + 2y^2 + z^2$ at point $(1,1,2)$ equals:",
            options: ["$6$", "$2\\sqrt{6}$", "$4\\sqrt{2}$", "$\\sqrt{24}$"],
            correctIndex: 0,
            explanation: "$\\nabla\\phi = (2x, 4y, 2z) = (2, 4, 4)$ at $(1,1,2)$, so $|\\nabla\\phi| = \\sqrt{4+16+16} = \\sqrt{36} = 6$.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-3",
        order: 3,
        tier: "Core",
        xp: 75,
        elevationLabel: "Step · 2,350 m",
        estimatedMins: 12,
        title: "Vector Calculus: Grad, Div, Curl, Stokes & Gauss",
        subtitle: "Solenoidal/irrotational fields and converting surface/line integrals.",
        concepts: [
          "**Irrotational** field: $\\nabla \\times \\mathbf{F} = \\mathbf{0}$ (conservative, $\\oint \\mathbf{F}\\cdot d\\mathbf{r} = 0$). **Solenoidal** field: $\\nabla \\cdot \\mathbf{F} = 0$ (incompressible).",
          "**Gauss Divergence Theorem**: $\\iint_S \\mathbf{F}\\cdot \\hat{n}\\,dS = \\iiint_V (\\nabla\\cdot \\mathbf{F})\\,dV$ — turns tricky closed-surface flux integrals into simple volume integrals!",
          "**Stokes' & Green's Theorem**: $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{n}\\,dS$.",
        ],
        keyFormulas: [
          {
            label: "Position Vector Divergence & Curl",
            latex: "$$\\mathbf{r} = x\\hat{i}+y\\hat{j}+z\\hat{k} \\implies \\nabla\\cdot\\mathbf{r} = 3, \\quad \\nabla\\times\\mathbf{r} = \\mathbf{0}$$",
            note: "By Gauss, $\\iint_S \\mathbf{r}\\cdot\\hat{n}\\,dS = 3V$ for ANY closed surface enclosing volume $V$!",
          },
        ],
        natTrap:
          "Gauss Divergence Theorem applies ONLY to a **closed** surface! If the top cap is open, add/subtract the missing cap flux.",
        checkpoints: [
          {
            id: "ma-3-q1",
            prompt: "For $\\mathbf{F} = (2x+y)\\hat{i} + (3y-z)\\hat{j} + (x-5z)\\hat{k}$, the net outward flux across a unit sphere ($V = 4\\pi/3$) is:",
            options: ["$0$", "$4\\pi$", "$-4\\pi$", "$8\\pi/3$"],
            correctIndex: 0,
            explanation: "$\\nabla\\cdot\\mathbf{F} = 2 + 3 - 5 = 0$, so by Gauss Divergence Theorem flux is $0$.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-4",
        order: 4,
        tier: "Core",
        xp: 80,
        elevationLabel: "Camp · 2,900 m",
        estimatedMins: 13,
        title: "ODEs, Cauchy–Euler, PDEs & Laplace Transforms",
        subtitle: "Characteristic roots, Wronskian, diffusion/heat PDEs, and initial/final value theorems.",
        concepts: [
          "1st-order linear $y' + P(x)y = Q(x)$ uses integrating factor $\\text{IF} = e^{\\int P\\,dx}$. 2nd-order constant-coefficient $ay''+by'+cy=0$: real distinct ($c_1 e^{r_1 x}+c_2 e^{r_2 x}$), repeated ($c_1+c_2 x)e^{rx}$, complex ($e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$).",
          "Laplace transforms: $\\mathcal{L}\\{y''\\} = s^2 Y(s) - s y(0) - y'(0)$; **Initial Value Theorem** $\\lim_{t\\to 0}f(t) = \\lim_{s\\to\\infty} sF(s)$; **Final Value Theorem** $\\lim_{t\\to\\infty}f(t) = \\lim_{s\\to 0} sF(s)$ (only if poles are in left half-plane).",
          "1D transient heat/diffusion PDE $\\frac{\\partial u}{\\partial t} = \\alpha\\frac{\\partial^2 u}{\\partial x^2}$ (parabolic), wave PDE (hyperbolic), Laplace steady-state $\\nabla^2 u = 0$ (elliptic).",
        ],
        keyFormulas: [
          {
            label: "PDE Classification ($A u_{xx} + B u_{xy} + C u_{yy}$)",
            latex: "$$B^2 - 4AC \\begin{cases} < 0 & \\text{Elliptic} \\\\ = 0 & \\text{Parabolic} \\\\ > 0 & \\text{Hyperbolic} \\end{cases}$$",
            note: "Same discriminant rule as conic sections!",
          },
        ],
        natTrap:
          "Before applying Laplace **Final Value Theorem**, verify all poles of $sF(s)$ have strictly negative real parts (e.g., $\\sin(\\omega t)$ oscillates forever and has no limit!).",
        checkpoints: [
          {
            id: "ma-4-q1",
            prompt: "The steady-state 2D Laplace equation $\\frac{\\partial^2 T}{\\partial x^2} + \\frac{\\partial^2 T}{\\partial y^2} = 0$ is classified as:",
            options: ["Hyperbolic", "Parabolic", "Elliptic", "Non-linear"],
            correctIndex: 2,
            explanation: "$A=1, B=0, C=1 \\implies B^2 - 4AC = -4 < 0 \\implies$ Elliptic.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-5",
        order: 5,
        tier: "Trap Drill",
        xp: 85,
        elevationLabel: "Ridge · 3,450 m",
        estimatedMins: 13,
        title: "Numerical Methods: Roots, Quadrature & ODE Solvers",
        subtitle: "Newton-Raphson, Bisection, Trapezoidal vs Simpson 1/3, and RK4.",
        concepts: [
          "**Newton–Raphson**: $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ converges **quadratically** (order 2) for simple roots, but fails if $f'(x_n)=0$. **Bisection** converges linearly, halving bracket each step ($\\epsilon_n = (b-a)/2^n$).",
          "Quadrature on $[a,b]$ with step $h=(b-a)/n$: **Trapezoidal** ($O(h^2)$, exact for linear); **Simpson's 1/3** ($O(h^4)$, exact up to **cubic** polynomials, requires **even** $n$ subintervals); **Simpson's 3/8** requires $n$ multiple of $3$.",
          "ODE initial value step: **Euler** $y_{n+1} = y_n + h f(x_n,y_n)$ (order 1); **RK4** (order 4 local $O(h^5)$, global $O(h^4)$).",
        ],
        keyFormulas: [
          {
            label: "Simpson's 1/3 Rule",
            latex: "$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\left[y_0 + y_n + 4\\sum_{\\text{odd}}y_i + 2\\sum_{\\text{even}}y_i\\right]$$",
            note: "Remember: $n$ = number of subintervals (must be EVEN), so number of data points is $n+1$ (ODD)!",
          },
        ],
        natTrap:
          "Simpson's 1/3 has **degree of precision 3** (integrates any cubic $ax^3+bx^2+cx+d$ with ZERO error even for $n=2$)! Don't assume quadratic-only exactness.",
        checkpoints: [
          {
            id: "ma-5-q1",
            prompt: "Applying 1 iteration of Newton-Raphson starting at $x_0 = 2$ to solve $x^2 - 3 = 0$ gives $x_1$ equal to:",
            options: ["$1.50$", "$1.75$", "$1.80$", "$1.25$"],
            correctIndex: 1,
            explanation: "$x_1 = 2 - (4 - 3)/(2 \\times 2) = 2 - 1/4 = 1.75$.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-6",
        order: 6,
        tier: "Core",
        xp: 85,
        elevationLabel: "Crag · 3,950 m",
        estimatedMins: 13,
        title: "Probability, Bayes & Distributions",
        subtitle: "Binomial, Poisson, Normal, Exponential, Expectation & Variance rules.",
        concepts: [
          "**Bayes' Theorem**: $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$. Conditional independence: $P(A\\cap B) = P(A)P(B)$.",
          "**Expectation & Variance**: $E[aX+b] = aE[X]+b$, $\\text{Var}(aX+b) = a^2\\text{Var}(X)$, $\\text{Var}(X) = E[X^2] - (E[X])^2$. For independent $X, Y$: $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y)$ (**variances ADD even when subtracting variables!**).",
          "Key distributions: **Binomial** ($\\mu=np, \\sigma^2=npq$); **Poisson** ($P(k)=e^{-\\lambda}\\lambda^k/k!$, $\\mu=\\sigma^2=\\lambda$); **Normal** ($68.27\\%$ in $\\pm 1\\sigma$, $95.45\\%$ in $\\pm 2\\sigma$).",
        ],
        keyFormulas: [
          {
            label: "Linear Variance Identity",
            latex: "$$\\operatorname{Var}(aX - bY + c) = a^2\\operatorname{Var}(X) + b^2\\operatorname{Var}(Y) \\; (X \\perp Y)$$",
            note: "Negative sign on $b$ squares away to $+b^2$!",
          },
        ],
        natTrap:
          "Never subtract variances! If $X$ and $Y$ are independent, $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y)$, NOT $\\text{Var}(X) - \\text{Var}(Y)$.",
        checkpoints: [
          {
            id: "ma-6-q1",
            prompt: "For a Poisson random variable $X$ with $P(X=1) = P(X=2)$, what is its mean $\\lambda$?",
            options: ["$1$", "$2$", "$0.5$", "$4$"],
            correctIndex: 1,
            explanation: "$e^{-\\lambda}\\lambda^1/1! = e^{-\\lambda}\\lambda^2/2! \\implies \\lambda = \\lambda^2/2 \\implies \\lambda = 2$ (since $\\lambda>0$).",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-7",
        order: 7,
        tier: "Core",
        xp: 80,
        elevationLabel: "Col · 4,450 m",
        estimatedMins: 12,
        title: "Complex Variables, Fourier & Differential Geometry",
        subtitle: "Cauchy-Riemann analyticity, Residue Theorem, and arc/surface integrals.",
        concepts: [
          "Function $f(z)=u+iv$ is **analytic** iff Cauchy–Riemann equations hold: $u_x = v_y$ and $u_y = -v_x$ (and partials are continuous). Both $u$ and $v$ are harmonic ($\\nabla^2 u = 0$).",
          "**Cauchy's Residue Theorem**: $\\oint_C f(z)\\,dz = 2\\pi i \\sum \\text{Res}(f, z_k)$ summed ONLY over poles strictly **inside** contour $C$. If $f(z)$ is analytic everywhere inside $C$, the integral is **0**.",
        ],
        keyFormulas: [
          {
            label: "Simple Pole Residue Formula",
            latex: "$$\\operatorname{Res}_{z=z_0} f(z) = \\lim_{z\\to z_0}(z - z_0)f(z)$$",
            note: "Check whether pole $|z_0| < R$ lies INSIDE the contour before counting it!",
          },
        ],
        natTrap:
          "Always verify the contour radius! A pole at $z = 3$ contributes **zero** to $\\oint_{|z|=2} f(z)\\,dz$.",
        checkpoints: [
          {
            id: "ma-7-q1",
            prompt: "The contour integral $\\oint_{|z|=1} \\frac{e^z}{z - 3}\\,dz$ evaluated counterclockwise equals:",
            options: ["$2\\pi i e^3$", "$0$", "$-2\\pi i$", "$\\pi i e$"],
            correctIndex: 1,
            explanation: "The sole singularity $z=3$ lies outside $|z|=1$, so the integrand is analytic inside $|z|\\le 1$ and the integral is $0$.",
          },
        ],
        practiceSubject: "Engineering Mathematics",
      },
      {
        id: "ma-8",
        order: 8,
        tier: "Summit Boss",
        xp: 125,
        elevationLabel: "Summit · 4,950 m",
        estimatedMins: 14,
        title: "General Aptitude (15-Mark) Speed & Accuracy Boss",
        subtitle: "Quantitative ratios, spatial geometry, permutations, verbal logic & DI.",
        concepts: [
          "15 full GATE marks come from General Aptitude (5×1-mark + 5×2-mark) with the highest marks-per-minute ROI in the exam!",
          "Speed identities: net consecutive % change $= a + b + \\frac{ab}{100}$; clock angle $\\theta = |30H - 5.5M|$; **Circular permutations** $(n-1)!$; **Derangements** $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$ ($D_3=2, D_4=9$).",
          "Spatial Aptitude (paper folding, mirror/rotation, cube nets): opposite faces of a cube net are separated by one square in a straight line and NEVER share an edge.",
        ],
        keyFormulas: [
          {
            label: "High-Speed GA Identities",
            latex: "$$\\text{Net } \\% = a + b + \\frac{ab}{100}, \\qquad \\text{Work Rate} = \\frac{1}{t_1} + \\frac{1}{t_2}$$",
            note: "Target 12–15/15 in under 20 minutes at the start of the GATE paper.",
          },
        ],
        natTrap:
          "Read negation words (**NOT, EXCEPT, FALSE, CANNOT**) twice in Verbal & Analytical GA questions—most lost GA marks are misreads, not math errors!",
        checkpoints: [
          {
            id: "ma-8-q1",
            prompt: "A metal bar price is raised by 25% and later discounted by 20%. The net percentage price change is:",
            options: ["+5%", "0%", "-5%", "+2.5%"],
            correctIndex: 1,
            explanation: "$25 - 20 + (25 \\times -20)/100 = 5 - 5 = 0\\%$ (back to original price).",
          },
        ],
        practiceSubject: "General Aptitude",
      },
    ],
  },
];
