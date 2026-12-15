"""Hard multi-step GATE MT parametric templates & conceptual-trap bank across all 7 subjects.
Difficulty levels: 2 = Standard GATE (two-step), 3 = Rank-Booster / IIT Tough (multi-step + traps).
"""

from __future__ import annotations

import math
import random
from helpers import make_mcq, make_msq, make_nat, make_num_mcq

R_GAS = 8.314


def build_hard_bank(rng: random.Random, variants: int = 16) -> list[dict]:
    out: list[dict] = []

    # =========================================================================
    # 1. THERMODYNAMICS & RATE PROCESSES (Multi-Step + MSQ + Trap MCQs)
    # =========================================================================
    S_TH = "Thermodynamics & Rate Processes"

    # TH-H01 (NAT 2m, diff=3): Clausius-Clapeyron + Ideal Vapor Pressure Boiling Pt Shift
    for i in range(variants):
        T1 = 1000 + (i % 5) * 100   # K (boiling point at 1 atm)
        dh_vap = 120000 + (i % 4) * 20000  # J/mol
        p2_atm = round(0.05 + (i % 4) * 0.05, 2)
        # ln(p2 / 1) = -(dh_vap / R) * (1/T2 - 1/T1) => 1/T2 = 1/T1 - (R / dh_vap)*ln(p2)
        inv_T2 = (1.0 / T1) - (R_GAS / dh_vap) * math.log(p2_atm)
        T2 = 1.0 / inv_T2
        out.append(make_nat(
            f"MK-H-TH01-{i:02d}", "H-TH01", 2, S_TH, "Metallurgical Thermodynamics",
            f"A liquid metal has normal boiling point $T_1 = {T1}\\text{{ K}}$ (at $1\\text{{ atm}}$) and constant enthalpy of vaporization $\\Delta H_{{\\text{{vap}}}} = {dh_vap//1000}\\text{{ kJ/mol}}$. Assuming the vapor behaves ideally, determine its boiling temperature (in **K**, rounded to 1 decimal place) inside a vacuum ladle held at $P_2 = {p2_atm}\\text{{ atm}}$ ($R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$).",
            T2, tol=2.0, precision=1,
            explanation=f"By Clausius–Clapeyron, $\\ln(P_2/P_1) = -\\frac{{\\Delta H_{{\\text{{vap}}}}}}{{R}}\\left(\\frac{{1}}{{T_2}} - \\frac{{1}}{{T_1}}\\right)$. With $P_1=1\\text{{ atm}}$, $\\frac{{1}}{{T_2}} = \\frac{{1}}{{{T1}}} - \\frac{{8.314}}{{{dh_vap}}}\\ln({p2_atm})$, yielding $T_2 = {T2:.1f}\\text{{ K}}$.",
            difficulty=3
        ))

    # TH-H02 (NAT 2m, diff=3): Multi-step Carburization Fick's 2nd Law with erf lookup
    erf_table = [(0.50, 0.5205), (0.60, 0.6039), (0.70, 0.6778), (0.80, 0.7421), (0.90, 0.7970), (1.00, 0.8427)]
    for i in range(variants):
        cs = round(1.0 + (i % 3) * 0.2, 2)
        c0 = 0.20
        z_target, erf_val = erf_table[i % len(erf_table)]
        cx = round(cs - (cs - c0) * erf_val, 4)
        D = 2.0e-11 + (i % 4) * 0.5e-11   # m^2/s
        t_hr = 4 + (i % 5) * 2            # hours
        x_mm = z_target * 2.0 * math.sqrt(D * t_hr * 3600.0) * 1000.0
        out.append(make_nat(
            f"MK-H-TH02-{i:02d}", "H-TH02", 2, S_TH, "Mass Transfer",
            f"A steel bar of uniform initial carbon $C_0 = {c0:.2f}\\text{{ wt.\\%}}$ is carburized in a gas atmosphere maintaining surface carbon $C_s = {cs:.2f}\\text{{ wt.\\%}}$ for $t = {t_hr}\\text{{ h}}$ at a temperature where $D_C = {D:.1e}\\text{{ m}}^2/\\text{{s}}$. Given $\\operatorname{{erf}}(0.50)=0.5205,\\, \\operatorname{{erf}}(0.60)=0.6039,\\, \\operatorname{{erf}}(0.70)=0.6778,\\, \\operatorname{{erf}}(0.80)=0.7421,\\, \\operatorname{{erf}}(0.90)=0.7970,\\, \\operatorname{{erf}}(1.00)=0.8427$, find the depth $x$ (in **mm**, rounded to 2 decimal places) where the carbon concentration reaches $C(x,t) = {cx:.4f}\\text{{ wt.\\%}}$.",
            x_mm, tol=0.04, precision=2,
            explanation=f"$\\frac{{C_s - C(x,t)}}{{C_s - C_0}} = \\frac{{{cs - cx:.4f}}}{{{cs - c0:.2f}}} = {erf_val:.4f} = \\operatorname{{erf}}({z_target:.2f})$. Setting $\\frac{{x}}{{2\\sqrt{{D t}}}} = {z_target:.2f}$ with $t = {t_hr*3600}\\text{{ s}}$ yields $x = {x_mm:.2f}\\text{{ mm}}$.",
            difficulty=3
        ))

    # TH-H03 (NAT 2m, diff=3): Biot Number & Lumped Capacitance Quenching Time
    for i in range(variants):
        diam_mm = 20 + (i % 4) * 10
        R_m = (diam_mm / 2.0) / 1000.0
        rho = 7800.0
        cp = 500.0
        h = 400 + (i % 5) * 100
        Ti, Tinf, Tf = 850, 50, 250 + (i % 3) * 50
        # Sphere V/A = R/3; tau = rho*cp*V / (h*A) = rho*cp*R/(3h)
        t_sec = (rho * cp * R_m / (3.0 * h)) * math.log((Ti - Tinf) / (Tf - Tinf))
        out.append(make_nat(
            f"MK-H-TH03-{i:02d}", "H-TH03", 2, S_TH, "Heat Transfer",
            f"A steel sphere of diameter $D = {diam_mm}\\text{{ mm}}$ ($\\rho = 7800\\text{{ kg/m}}^3$, $c_p = 500\\text{{ J/(kg}}\\cdot\\text{{K)}}$, $k = 50\\text{{ W/(m}}\\cdot\\text{{K)}}$) initially at $850\\ ^\\circ\\text{{C}}$ is quenched in a bath at $50\\ ^\\circ\\text{{C}}$ with convective coefficient $h = {h}\\text{{ W/(m}}^2\\cdot\\text{{K)}}$. Assuming lumped capacitance holds ($\\text{{Bi}} < 0.1$), compute the time (in **seconds**, rounded to 1 decimal place) for the sphere to cool to ${Tf}\\ ^\\circ\\text{{C}}$.",
            t_sec, tol=max(0.8, t_sec * 0.015), precision=1,
            explanation=f"Characteristic length $L_c = V/A = R/3 = {R_m/3:.5f}\\text{{ m}}$. Time $t = \\frac{{\\rho c_p L_c}}{{h}}\\ln\\left(\\frac{{T_i - T_\\infty}}{{T_f - T_\\infty}}\\right) = {t_sec:.1f}\\text{{ s}}$.",
            difficulty=3
        ))

    # TH-H04 (NAT 2m, diff=3): Regular Solution Activity -> Henry's Law Activity Coefficient gamma^0
    for i in range(variants):
        omega = -16000 - (i % 5) * 4000
        T = 1400 + (i % 4) * 100
        ln_g0 = omega / (R_GAS * T)
        g0 = math.exp(ln_g0)
        out.append(make_nat(
            f"MK-H-TH04-{i:02d}", "H-TH04", 2, S_TH, "Solution Thermodynamics",
            f"A binary liquid solution $A$–$B$ obeys regular solution behavior with enthalpy of mixing $\\Delta H_{{\\text{{mix}}}} = {omega}\\,X_A X_B\\text{{ J/mol}}$ at $T = {T}\\text{{ K}}$. Taking the pure liquid standard state, compute the **infinite-dilution Raoultian activity coefficient** $\\gamma_B^\\circ$ of solute $B$ (rounded to 3 decimal places, $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$).",
            g0, tol=0.008, precision=3,
            explanation=f"In a regular solution, $\\ln\\gamma_B = \\frac{{\\Omega}}{{RT}}(1 - X_B)^2$. As $X_B \\to 0$, $\\ln\\gamma_B^\\circ = \\frac{{\\Omega}}{{RT}} = \\frac{{{omega}}}{{8.314 \\times {T}}} = {ln_g0:.4f} \\implies \\gamma_B^\\circ = {g0:.3f}$.",
            difficulty=3
        ))

    # =========================================================================
    # 2. PHYSICAL METALLURGY (Multi-Step + MSQ + Trap MCQs)
    # =========================================================================
    S_PH = "Physical Metallurgy"

    # PH-H01 (NAT 2m, diff=3): Combined Density + Atomic Radius -> Crystal Lattice Parameter & Interplanar Spacing d_111 or d_110
    for i in range(variants):
        # FCC metal mass M (g/mol), density rho (g/cm^3), ask d_111 in nm
        M = 58.7 + (i % 5) * 12.0
        rho = 7.8 + (i % 4) * 1.1
        Z = 4 if i % 2 == 0 else 2
        struct = "FCC" if Z == 4 else "BCC"
        NA = 6.022e23
        a_cm = ((Z * M) / (rho * NA)) ** (1.0 / 3.0)
        a_nm = a_cm * 1e7
        d_nm = a_nm / (math.sqrt(3.0) if Z == 4 else math.sqrt(2.0))
        plane = "(111)" if Z == 4 else "(110)"
        out.append(make_nat(
            f"MK-H-PH01-{i:02d}", "H-PH01", 2, S_PH, "Crystal Structures",
            f"A pure {struct} metal of atomic weight $M = {M:.1f}\\text{{ g/mol}}$ has theoretical density $\\rho = {rho:.1f}\\text{{ g/cm}}^3$. Taking $N_A = 6.022\\times 10^{{23}}\\text{{ mol}}^{{-1}}$, calculate the interplanar spacing $d_{{{plane[1:-1]}}}$ of its close-packed slip plane {plane} (in **nm**, rounded to 3 decimal places).",
            d_nm, tol=0.005, precision=3,
            explanation=f"From $\\rho = \\frac{{ZM}}{{a^3 N_A}}$ with $Z={Z}$ for {struct}, $a = {a_nm:.4f}\\text{{ nm}}$. Then $d_{{{plane[1:-1]}}} = a/\\sqrt{{{3 if Z==4 else 2}}} = {d_nm:.3f}\\text{{ nm}}$.",
            difficulty=3
        ))

    # PH-H02 (NAT 2m, diff=3): Scheil Non-Equilibrium Segregation Equation
    for i in range(variants):
        C0 = round(2.0 + (i % 4) * 1.5, 1)
        k = round(0.15 + (i % 4) * 0.05, 2)
        fs = round(0.60 + (i % 4) * 0.08, 2)
        CL = C0 * ((1.0 - fs) ** (k - 1.0))
        out.append(make_nat(
            f"MK-H-PH02-{i:02d}", "H-PH02", 2, S_PH, "Solidification",
            f"A binary alloy of nominal composition $C_0 = {C0}\\text{{ wt.\\%}}$ and equilibrium partition coefficient $k = {k:.2f}$ solidifies under Scheil–Gulliver conditions (zero solid-state diffusion, complete liquid mixing). What is the **liquid composition** $C_L$ (in **wt.%**, rounded to 2 decimal places) when the solid fraction reaches $f_s = {fs:.2f}$?",
            CL, tol=0.12, precision=2,
            explanation=f"By Scheil's equation, $C_L = C_0(1 - f_s)^{{k-1}} = {C0}(1 - {fs:.2f})^{{{k-1:.2f}}} = {CL:.2f}\\text{{ wt.\\%}}$.",
            difficulty=3
        ))

    # PH-H03 (NAT 2m, diff=3): Homogeneous Nucleation Free Energy Barrier Delta G* vs Under-cooling Delta T
    for i in range(variants):
        gamma = round(0.18 + (i % 4) * 0.04, 2)   # J/m^2
        L_v = 1.6e9 + (i % 3) * 0.2e9              # J/m^3
        Tm = 1200 + (i % 3) * 100                  # K
        dT = 150 + (i % 4) * 50                    # K
        r_star_nm = (2.0 * gamma * Tm / (L_v * dT)) * 1e9
        out.append(make_nat(
            f"MK-H-PH03-{i:02d}", "H-PH03", 2, S_PH, "Solidification",
            f"For homogeneous spherical nucleation of solid from pure liquid metal ($T_m = {Tm}\\text{{ K}}$, latent heat per unit volume $L_v = {L_v/1e9:.1f}\\times 10^9\\text{{ J/m}}^3$, solid–liquid interfacial energy $\\gamma_{{SL}} = {gamma:.2f}\\text{{ J/m}}^2$), compute the **critical nucleus radius** $r^*$ (in **nm**, rounded to 2 decimal places) at an undercooling of $\\Delta T = {dT}\\text{{ K}}$.",
            r_star_nm, tol=0.05, precision=2,
            explanation=f"Using $r^* = \\frac{{2\\gamma_{{SL}} T_m}}{{L_v\\Delta T}} = \\frac{{2({gamma})({Tm})}}{{({L_v:.2e})({dT})}} = {r_star_nm:.2f}\\text{{ nm}}$.",
            difficulty=2
        ))

    # PH-H04 (NAT 1m, diff=2): Vacancy Equilibrium Fraction Concentration (Activation Energy in eV trap!)
    for i in range(variants):
        Qv = round(0.85 + (i % 5) * 0.10, 2)
        T1 = 700 + (i % 3) * 100
        T2 = T1 + 300
        kB = 8.617333e-5
        ratio = math.exp(-(Qv / kB) * (1.0 / T2 - 1.0 / T1))
        out.append(make_nat(
            f"MK-H-PH04-{i:02d}", "H-PH04", 1, S_PH, "Crystal Defects",
            f"The vacancy formation energy in a metal is $E_v = {Qv:.2f}\\text{{ eV}}$. Neglecting vibrational entropy changes, by what factor $X_v({T2}\\text{{ K}}) / X_v({T1}\\text{{ K}})$ does the equilibrium vacancy fraction increase when temperature rises from ${T1}\\text{{ K}}$ to ${T2}\\text{{ K}}$ ($k_B = 8.617\\times 10^{{-5}}\\text{{ eV/K}}$, rounded to 1 decimal place)?",
            ratio, tol=max(1.5, ratio * 0.025), precision=1,
            explanation=f"$X_v(T_2)/X_v(T_1) = \\exp\\left[-\\frac{{E_v}}{{k_B}}\\left(\\frac{{1}}{{T_2}} - \\frac{{1}}{{T_1}}\\right)\\right] = {ratio:.1f}$.",
            difficulty=2
        ))

    # =========================================================================
    # 3. MECHANICAL METALLURGY (Multi-Step + Trap MCQs + MSQ)
    # =========================================================================
    S_ME = "Mechanical Metallurgy"

    # ME-H01 (NAT 2m, diff=3): Paris Law Fatigue Life Integration (n != 2)
    for i in range(variants):
        C = 2.0e-11
        m = 3.0
        a_i_mm = 1.0 + (i % 3) * 0.5
        a_f_mm = 8.0 + (i % 4) * 2.0
        dsigma = 120 + (i % 4) * 20  # MPa
        Y = 1.12
        # N_f = (2 / ((2 - m)*C*(Y*dsigma*sqrt(pi))^m)) * [a_f^(1-m/2) - a_i^(1-m/2)]
        exp_p = 1.0 - m / 2.0  # -0.5 for m=3
        ai = a_i_mm / 1000.0
        af = a_f_mm / 1000.0
        Nf = (af ** exp_p - ai ** exp_p) / (exp_p * C * ((Y * dsigma * math.sqrt(math.pi)) ** m))
        Nf_k = Nf / 1000.0  # in thousands of cycles!
        out.append(make_nat(
            f"MK-H-ME01-{i:02d}", "H-ME01", 2, S_ME, "Fatigue",
            f"An alloy plate with an edge crack ($Y = 1.12$) is cyclically loaded at constant stress range $\\Delta\\sigma = {dsigma}\\text{{ MPa}}$ ($\\Delta K = Y\\Delta\\sigma\\sqrt{{\\pi a}}$). Crack growth follows Paris' law $da/dN = 2.0\\times 10^{{-11}}(\\Delta K)^3\\text{{ m/cycle}}$ (for $\\Delta K$ in $\\text{{MPa}}\\sqrt{{\\text{{m}}}}$). Calculate the fatigue life (in **thousands of cycles**, rounded to 1 decimal place) as the crack grows from $a_i = {a_i_mm:.1f}\\text{{ mm}}$ to $a_f = {a_f_mm:.1f}\\text{{ mm}}$.",
            Nf_k, tol=max(1.0, Nf_k * 0.02), precision=1,
            explanation=f"Integrating $dN = \\frac{{a^{{-1.5}}\\,da}}{{C(Y\\Delta\\sigma\\sqrt{{\\pi}})^3}}$ from $a_i = {ai:.4f}\\text{{ m}}$ to $a_f = {af:.4f}\\text{{ m}}$ yields $N_f = {Nf:.0f}$ cycles $= {Nf_k:.1f}\\times 10^3$ cycles.",
            difficulty=3
        ))

    # ME-H02 (NAT 2m, diff=3): Combined Hall-Petch + Solid Solution + Cold Work Yield Stress -> True Fracture check
    for i in range(variants):
        s0 = 80 + (i % 4) * 15
        ky = round(0.45 + (i % 3) * 0.10, 2)   # MPa.mm^(1/2)
        d1_um = 64.0
        d2_um = 16.0 if i % 2 == 0 else 9.0
        # Be careful of units: d in mm!
        sig1 = s0 + ky / math.sqrt(d1_um / 1000.0)
        sig2 = s0 + ky / math.sqrt(d2_um / 1000.0)
        delta_sig = sig2 - sig1
        out.append(make_nat(
            f"MK-H-ME02-{i:02d}", "H-ME02", 2, S_ME, "Strengthening Mechanisms",
            f"A polycrystalline steel with friction stress $\\sigma_0 = {s0}\\text{{ MPa}}$ and Hall–Petch slope $k_y = {ky:.2f}\\text{{ MPa}}\\cdot\\text{{mm}}^{{1/2}}$ is thermomechanically processed to refine its average grain size from $d_1 = {int(d1_um)}\\ \\mu\\text{{m}}$ to $d_2 = {int(d2_um)}\\ \\mu\\text{{m}}$. Compute the **increase in yield strength** $\\Delta\\sigma_y$ (in **MPa**, rounded to 1 decimal place).",
            delta_sig, tol=0.5, precision=1,
            explanation=f"Converting grain size to mm ($d_1 = {d1_um/1000:.3f}\\text{{ mm}}$, $d_2 = {d2_um/1000:.3f}\\text{{ mm}}$), $\\Delta\\sigma_y = k_y\\left(d_2^{{-1/2}} - d_1^{{-1/2}}\\right) = {delta_sig:.1f}\\text{{ MPa}}$.",
            difficulty=2
        ))

    # ME-H03 (NAT 2m, diff=3): Power-Law Strain Hardening + Considere Instability True UTS & Engineering UTS!
    for i in range(variants):
        K = 700 + (i % 5) * 100
        n = round(0.18 + (i % 4) * 0.04, 2)
        # At necking, true strain = n, true stress = K * n^n, engineering UTS = K * n^n * exp(-n)!
        eng_uts = K * (n ** n) * math.exp(-n)
        out.append(make_nat(
            f"MK-H-ME03-{i:02d}", "H-ME03", 2, S_ME, "Plastic Deformation",
            f"A ductile sheet metal obeys Hollomon's equation $\\sigma_T = {K}\\,\\varepsilon_T^{{{n:.2f}}}\\text{{ MPa}}$ up to diffuse necking. Compute its **ultimate tensile strength (engineering UTS)** (in **MPa**, rounded to 1 decimal place).",
            eng_uts, tol=1.5, precision=1,
            explanation=f"By Considère's criterion, necking begins at $\\varepsilon_T = n = {n:.2f}$, where $\\sigma_{{T,u}} = {K}({n:.2f})^{{{n:.2f}}}$. Converting true stress to engineering stress via $\\sigma_{{\\text{{UTS}}}} = \\sigma_{{T,u}}e^{{-n}}$ gives ${eng_uts:.1f}\\text{{ MPa}}$.",
            difficulty=3
        ))

    # ME-H04 (NAT 1m, diff=2): Schmid's Law Single-Crystal Slip Tension Critical Stress
    for i in range(variants):
        crss = 2.0 + (i % 5) * 0.5   # MPa
        # FCC [001] tensile axis -> slip on {111}<110> -> cos(phi)=1/sqrt(3), cos(lambda)=1/sqrt(2) => SF = 1/sqrt(6) = 0.40825!
        # Or given angles phi, lambda directly in degrees!
        phi_deg = 45 - (i % 3) * 5
        lam_deg = 50 + (i % 4) * 3
        sf = math.cos(math.radians(phi_deg)) * math.cos(math.radians(lam_deg))
        sig_y = crss / sf
        out.append(make_nat(
            f"MK-H-ME04-{i:02d}", "H-ME04", 1, S_ME, "Plastic Deformation",
            f"A single crystal with critical resolved shear stress $\\tau_{{\\text{{CRSS}}}} = {crss:.1f}\\text{{ MPa}}$ is pulled in tension along an axis oriented at $\\phi = {phi_deg}^\\circ$ to the slip-plane normal and $\\lambda = {lam_deg}^\\circ$ to the slip direction. Determine the **axial tensile yield stress** $\\sigma_y$ (in **MPa**, rounded to 2 decimal places).",
            sig_y, tol=0.1, precision=2,
            explanation=f"$\\sigma_y = \\frac{{\\tau_{{\\text{{CRSS}}}}}}{{\\cos\\phi\\cos\\lambda}} = \\frac{{{crss:.1f}}}{{\\cos({phi_deg}^\\circ)\\cos({lam_deg}^\\circ)}} = {sig_y:.2f}\\text{{ MPa}}$.",
            difficulty=2
        ))

    # =========================================================================
    # 4. EXTRACTIVE METALLURGY (Multi-Step + Trap MCQs + MSQ)
    # =========================================================================
    S_EX = "Extractive Metallurgy"

    # EX-H01 (NAT 2m, diff=3): Bond's Crushing Work Index Multi-Step Energy
    for i in range(variants):
        Wi = 11.5 + (i % 4) * 1.5   # kWh/tonne
        F80_mm = 40.0 + (i % 3) * 10.0  # mm -> convert to microns!
        P80_um = 150.0 + (i % 4) * 50.0
        F80_um = F80_mm * 1000.0
        E_kwh_t = 10.0 * Wi * ((1.0 / math.sqrt(P80_um)) - (1.0 / math.sqrt(F80_um)))
        out.append(make_nat(
            f"MK-H-EX01-{i:02d}", "H-EX01", 2, S_EX, "Mineral Processing",
            f"Iron ore having Bond's work index $W_i = {Wi:.1f}\\text{{ kWh/tonne}}$ is comminuted from an $80\\%$ passing feed size of $F_{{80}} = {int(F80_mm)}\\text{{ mm}}$ to an $80\\%$ passing product size of $P_{{80}} = {int(P80_um)}\\ \\mu\\text{{m}}$. Compute the specific grinding energy required (in **kWh/tonne**, rounded to 2 decimal places).",
            E_kwh_t, tol=0.15, precision=2,
            explanation=f"Converting $F_{{80}} = {int(F80_mm)}\\text{{ mm}} = {int(F80_um)}\\ \\mu\\text{{m}}$, Bond's law gives $E = 10 W_i\\left(\\frac{{1}}{{\\sqrt{{P_{{80}}}}}} - \\frac{{1}}{{\\sqrt{{F_{{80}}}}}}\\right) = {E_kwh_t:.2f}\\text{{ kWh/tonne}}$.",
            difficulty=3
        ))

    # EX-H02 (NAT 2m, diff=3): Hall-Heroult Aluminum Faraday Efficiency & Energy Consumption (kWh / kg Al)
    for i in range(variants):
        V_cell = round(4.2 + (i % 4) * 0.2, 1)
        eta_c = 0.88 + (i % 4) * 0.02  # Current efficiency 88..94%
        # Al molar mass = 27 g/mol, n = 3 electrons, F = 96485 C/mol
        # Theoretical C per kg Al = (1000 / 27) * 3 * 96485 = 10720555.6 C = 2977.93 Ah
        # Actual energy (kWh/kg Al) = (V_cell * 2977.93 / 1000) / eta_c
        ah_per_kg = (1000.0 / 27.0) * 3.0 * 96485.0 / 3600.0
        kwh_per_kg = (V_cell * (ah_per_kg / 1000.0)) / eta_c
        out.append(make_nat(
            f"MK-H-EX02-{i:02d}", "H-EX02", 2, S_EX, "Electrometallurgy",
            f"A Hall–Héroult cell produces primary aluminium ($M_{{\\text{{Al}}}} = 27\\text{{ g/mol}}$, $n = 3$) at a cell voltage of $V = {V_cell:.1f}\\text{{ V}}$ and cathodic current efficiency of ${int(round(eta_c*100))}\\%$. Taking $F = 96485\\text{{ C/mol}}$, determine the DC electrical energy consumed per kg of aluminium produced (in **kWh/kg Al**, rounded to 2 decimal places).",
            kwh_per_kg, tol=0.15, precision=2,
            explanation=f"Theoretical charge per kg Al is $\\frac{{1000}}{{27}}\\times 3 \\times \\frac{{96485}}{{3600}} = {ah_per_kg:.1f}\\text{{ Ah/kg}}$. With current efficiency $\\eta_I = {eta_c:.2f}$, specific energy $= \\frac{{V \\cdot Q_{{\\text{{th}}}}}}{{1000\\,\\eta_I}} = {kwh_per_kg:.2f}\\text{{ kWh/kg Al}}$.",
            difficulty=3
        ))

    # EX-H03 (NAT 2m, diff=3): Froth Flotation Grade-Recovery Concentrator Mass Pull & Recovery
    for i in range(variants):
        f_grade = round(1.2 + (i % 3) * 0.3, 2)
        c_grade = round(24.0 + (i % 4) * 2.0, 1)
        t_grade = round(0.15 + (i % 3) * 0.05, 2)
        # Mass yield C/F = (f - t) / (c - t); Cu Recovery % = 100 * (c/f) * ((f - t)/(c - t))
        rec_pct = 100.0 * (c_grade / f_grade) * ((f_grade - t_grade) / (c_grade - t_grade))
        out.append(make_nat(
            f"MK-H-EX03-{i:02d}", "H-EX03", 2, S_EX, "Mineral Processing",
            f"A copper flotation circuit treats chalcopyrite feed grading ${f_grade:.2f}\\text{{ wt.\\% Cu}}$ to yield a concentrate at ${c_grade:.1f}\\text{{ wt.\\% Cu}}$ and tailings at ${t_grade:.2f}\\text{{ wt.\\% Cu}}$. Calculate the **percentage metal recovery** of copper into the concentrate (rounded to 1 decimal place).",
            rec_pct, tol=0.3, precision=1,
            explanation=f"Two-product formula: recovery $R = \\frac{{c(f - t)}}{{f(c - t)}} \\times 100\\% = \\frac{{{c_grade}({f_grade}-{t_grade})}}{{{f_grade}({c_grade}-{t_grade})}} \\times 100\\% = {rec_pct:.1f}\\%$.",
            difficulty=2
        ))

    # =========================================================================
    # 5. MANUFACTURING PROCESSES (Multi-Step + Traps)
    # =========================================================================
    S_MF = "Manufacturing Processes"

    # MF-H01 (NAT 2m, diff=3): Merchant Orthogonal Machining Shear Angle & Cutting Force / Friction Angle
    for i in range(variants):
        alpha_deg = 10 + (i % 4) * 2      # rake angle
        rc = round(0.42 + (i % 4) * 0.04, 2)  # chip thickness ratio t1/t2
        # tan(phi) = (rc * cos(alpha)) / (1 - rc * sin(alpha))
        alpha_rad = math.radians(alpha_deg)
        phi_rad = math.atan((rc * math.cos(alpha_rad)) / (1.0 - rc * math.sin(alpha_rad)))
        phi_deg = math.degrees(phi_rad)
        # By Merchant minimum energy: 2*phi + beta - alpha = 90 => beta = 90 + alpha - 2*phi
        beta_deg = 90.0 + alpha_deg - 2.0 * phi_deg
        out.append(make_nat(
            f"MK-H-MF01-{i:02d}", "H-MF01", 2, S_MF, "Machining",
            f"During orthogonal turning of steel with a rake angle $\\alpha = {alpha_deg}^\\circ$, the chip thickness ratio is $r_c = t_1/t_2 = {rc:.2f}$. Using Merchant's minimum-energy relation ($2\\phi + \\beta - \\alpha = 90^\\circ$), determine the **friction angle** $\\beta$ at the tool–chip interface (in **degrees**, rounded to 1 decimal place).",
            beta_deg, tol=0.5, precision=1,
            explanation=f"First find shear angle $\\tan\\phi = \\frac{{r_c\\cos\\alpha}}{{1 - r_c\\sin\\alpha}} \\implies \\phi = {phi_deg:.2f}^\\circ$. From Merchant's relation, $\\beta = 90^\\circ + {alpha_deg}^\\circ - 2({phi_deg:.2f}^\\circ) = {beta_deg:.1f}^\\circ$.",
            difficulty=3
        ))

    # MF-H02 (NAT 2m, diff=3): Rolling Neutral Point Bite & Maximum Draft / Bite Condition
    for i in range(variants):
        D_mm = 400 + (i % 4) * 100   # Roll diameter mm -> R = D/2!
        R_mm = D_mm / 2.0
        mu = round(0.12 + (i % 5) * 0.02, 2)
        dh_max = (mu ** 2) * R_mm
        out.append(make_nat(
            f"MK-H-MF02-{i:02d}", "H-MF02", 2, S_MF, "Metal Forming",
            f"A flat metal strip is cold-rolled using two identical work rolls of **diameter** $D = {D_mm}\\text{{ mm}}$. If the coefficient of friction at the roll–strip interface is $\\mu = {mu:.2f}$, calculate the **maximum possible draft** $\\Delta h_{{\\max}}$ without skidding (in **mm**, rounded to 2 decimal places).",
            dh_max, tol=0.08, precision=2,
            explanation=f"Note that $R = D/2 = {R_mm:.0f}\\text{{ mm}}$. Maximum draft without skidding is $\\Delta h_{{\\max}} = \\mu^2 R = ({mu:.2f})^2({R_mm:.0f}) = {dh_max:.2f}\\text{{ mm}}$.",
            difficulty=2
        ))

    # MF-H03 (NAT 2m, diff=3): Fusion Arc Welding Net Heat Input & Melting Efficiency
    for i in range(variants):
        V = 22 + (i % 4) * 2
        I = 180 + (i % 5) * 20
        v_mm_s = 5 + (i % 4)
        eta_arc = round(0.75 + (i % 3) * 0.05, 2)
        # Heat input J/mm = eta * V * I / v
        H_net = (eta_arc * V * I) / v_mm_s
        out.append(make_nat(
            f"MK-H-MF03-{i:02d}", "H-MF03", 2, S_MF, "Welding Metallurgy",
            f"Gas metal arc welding (GMAW) is performed at $V = {V}\\text{{ V}}$, $I = {I}\\text{{ A}}$, and torch travel speed $v = {v_mm_s}\\text{{ mm/s}}$ with an arc thermal efficiency $\\eta = {int(round(eta_arc*100))}\\%$. Compute the **net heat input per unit weld length** (in **J/mm**, rounded to the nearest integer).",
            H_net, tol=4.0, precision=0,
            explanation=f"Net heat input $H_{{\\text{{net}}}} = \\frac{{\\eta V I}}{{v}} = \\frac{{{eta_arc:.2f} \\times {V} \\times {I}}}{{{v_mm_s}}} = {H_net:.0f}\\text{{ J/mm}}$.",
            difficulty=2
        ))

    # =========================================================================
    # 6. ENGINEERING MATHEMATICS (Multi-Step + MSQ + Trap MCQs)
    # =========================================================================
    S_MA = "Engineering Mathematics"

    # MA-H01 (NAT 2m, diff=3): 2nd-order Linear ODE Initial Value Problem -> y(1)
    for i in range(variants):
        # y'' - 2a y' + a^2 y = 0, y(0) = 1, y'(0) = b => y(x) = (1 + (b - a)*x)*e^(ax)
        a = 1 if i % 2 == 0 else -1
        b = 2 + (i % 4)
        # y'' - 2*a y' + a^2 y = 0 => double root r = a
        # y(x) = (c1 + c2 x)e^(ax); y(0)=c1=1; y'(x) = (c2 + a*c1 + a*c2 x)e^(ax) => y'(0)=c2+a=b => c2 = b - a
        y1 = (1.0 + (b - a) * 1.0) * math.exp(a * 1.0)
        sign_str = f"- {2*a}y'" if a > 0 else f"+ {-2*a}y'"
        out.append(make_nat(
            f"MK-H-MA01-{i:02d}", "H-MA01", 2, S_MA, "Differential Equations",
            f"The function $y(x)$ satisfies the differential equation $y'' {sign_str} + y = 0$ with initial conditions $y(0) = 1$ and $y'(0) = {b}$. Evaluate $y(1)$ (rounded to 3 decimal places).",
            y1, tol=0.015, precision=3,
            explanation=f"The characteristic equation $(r - ({a}))^2 = 0$ has repeated root $r = {a}$, giving $y(x) = (1 + {b - a}x)e^{{{a}x}}$. At $x = 1$, $y(1) = {1 + (b - a)}e^{{{a}}} = {y1:.3f}$.",
            difficulty=3
        ))

    # MA-H02 (NAT 2m, diff=3): Bayes' Theorem Furnace/Defect Detection Probability
    for i in range(variants):
        p_D = round(0.04 + (i % 4) * 0.02, 2)       # prior defect rate
        p_pos_D = round(0.90 + (i % 3) * 0.03, 2)   # sensitivity
        p_pos_ok = round(0.05 + (i % 3) * 0.02, 2)  # false positive
        num = p_pos_D * p_D
        den = num + p_pos_ok * (1.0 - p_D)
        post = num / den
        out.append(make_nat(
            f"MK-H-MA02-{i:02d}", "H-MA02", 2, S_MA, "Probability & Statistics",
            f"An ultrasonic NDT probe inspects cast billets where ${int(round(p_D*100))}\\%$ of billets actually contain internal porosity. The probe flags a defective billet with probability ${p_pos_D:.2f}$ and falsely flags a sound billet with probability ${p_pos_ok:.2f}$. If a randomly selected billet is flagged positive, what is the probability it is **truly defective** (rounded to 3 decimal places)?",
            post, tol=0.006, precision=3,
            explanation=f"By Bayes' theorem, $P(D|\\text{{Flag}}) = \\frac{{{p_pos_D:.2f}({p_D:.2f})}}{{{p_pos_D:.2f}({p_D:.2f}) + {p_pos_ok:.2f}({1-p_D:.2f})}} = {post:.3f}$.",
            difficulty=3
        ))

    # MA-H03 (NAT 1m, diff=2): 3x3 Matrix Determinant / Eigenvalue Trace & Product Trap
    for i in range(variants):
        l1, l2, l3 = 2 + (i % 3), -1 - (i % 2), 4 + (i % 4)
        # Matrix A^2 trace = l1^2 + l2^2 + l3^2!
        tr_A2 = l1**2 + l2**2 + l3**2
        out.append(make_nat(
            f"MK-H-MA03-{i:02d}", "H-MA03", 1, S_MA, "Linear Algebra",
            f"A $3\\times 3$ real matrix $A$ has eigenvalues $\\lambda_1 = {l1}$, $\\lambda_2 = {l2}$, and $\\lambda_3 = {l3}$. Find the **trace of the matrix** $A^2 + 2I$ (rounded to the nearest integer).",
            float(tr_A2 + 6), tol=0.0, precision=0,
            explanation=f"Eigenvalues of $A^2 + 2I$ are $\\lambda_k^2 + 2$. Thus $\\operatorname{{tr}}(A^2 + 2I) = ({l1}^2 + 2) + ({l2}^2 + 2) + ({l3}^2 + 2) = {tr_A2 + 6}$.",
            difficulty=2
        ))

    # MA-H04 (NAT 2m, diff=3): Simpson's 1/3 Numerical Integration with Error/Step Trap
    for i in range(variants):
        # Integrate f(x) = a*x^3 + b*x on [0, 2] or [1, 3] with n=2, vs exact? Let's use 1/(1+x) on [0, 2] with n=4 (h=0.5)!
        h = 0.5
        k = 1 + (i % 4)
        xs = [0.0, 0.5, 1.0, 1.5, 2.0]
        ys = [k / (1.0 + x) for x in xs]
        simp = (h / 3.0) * (ys[0] + 4.0 * ys[1] + 2.0 * ys[2] + 4.0 * ys[3] + ys[4])
        out.append(make_nat(
            f"MK-H-MA04-{i:02d}", "H-MA04", 2, S_MA, "Numerical Methods",
            f"Evaluate $\\int_0^2 \\frac{{{k}}}{{1 + x}}\\,dx$ numerically using **Simpson's $1/3$ rule** with $n = 4$ equal subintervals ($h = 0.5$, rounded to 3 decimal places).",
            simp, tol=0.005, precision=3,
            explanation=f"With nodes $x = 0, 0.5, 1.0, 1.5, 2.0$, $I_S = \\frac{{0.5}}{{3}}[y_0 + 4y_1 + 2y_2 + 4y_3 + y_4] = {simp:.3f}$.",
            difficulty=2
        ))

    # =========================================================================
    # 7. HARD CONCEPTUAL & TRAP BANK (Match-the-Following, Assertion-Reason, MSQ)
    # =========================================================================
    def h_mcq(qid: str, marks: int, subj: str, topic: str, text: str, ans: str, dists: list[str], exp: str, diff: int = 3):
        out.append(make_mcq(qid, f"H-{qid}", marks, subj, topic, text, ans, dists, exp, rng, difficulty=diff))

    def h_msq(qid: str, marks: int, subj: str, topic: str, text: str, stmts: list[tuple[str, bool]], exp: str, diff: int = 3):
        out.append(make_msq(qid, f"H-{qid}", marks, subj, topic, text, stmts, exp, rng, difficulty=diff))

    # Thermodynamics conceptual traps & 4x4 Match
    h_mcq("TH-C10", 2, S_TH, "Metallurgical Thermodynamics",
          "Match Column I with Column II:\n\nColumn I | Column II\n(P) Gibbs–Duhem equation | (1) Dependence of equilibrium constant on $T$\n(Q) Van't Hoff equation | (2) Interrelation between component chemical potentials at constant $T,P$\n(R) Maxwell relation | (3) Slope of two-phase coexistence curve $dP/dT$\n(S) Clapeyron equation | (4) Symmetry of mixed second derivatives of thermodynamic potentials",
          "P-2, Q-1, R-4, S-3",
          ["P-2, Q-3, R-4, S-1", "P-4, Q-1, R-2, S-3", "P-1, Q-2, R-3, S-4"],
          "Gibbs–Duhem relates $\\sum X_i d\\mu_i = 0$ (P-2); Van't Hoff gives $d\\ln K/dT = \\Delta H^\\circ/(RT^2)$ (Q-1); Maxwell comes from mixed partials (R-4); Clapeyron gives $dP/dT = \\Delta H/(T\\Delta V)$ (S-3).")
    h_mcq("TH-C11", 1, S_TH, "Heat & Mass Transfer",
          "For fully developed laminar flow of a Newtonian fluid inside a circular pipe of constant wall heat flux, which dimensionless parameter characterizes the ratio of convective heat transfer to conductive resistance inside the solid fluid layer, and what is the friction factor $f$ in terms of $\\text{Re}$?",
          "Nusselt number $\\text{Nu}$; Darcy friction factor $f = 64/\\text{Re}$",
          ["Prandtl number $\\text{Pr}$; $f = 16/\\text{Re}$", "Biot number $\\text{Bi}$; $f = 64/\\text{Re}$", "Nusselt number $\\text{Nu}$; $f = 32/\\text{Re}$"],
          "$\\text{Nu} = hD/k_{\\text{fluid}}$ applies to fluid boundary layers (unlike Biot number $\\text{Bi} = hL/k_{\\text{solid}}$), and Darcy friction factor is $64/\\text{Re}$ (Fanning is $16/\\text{Re}$).")
    h_msq("TH-M01", 2, S_TH, "Solution Thermodynamics",
          "For a binary alloy system $A$–$B$ forming a regular solution with $\\Omega < 0$, which of the following statement(s) is/are **CORRECT**?",
          [
              ("The enthalpy of mixing $\\Delta H_{\\text{mix}}$ is negative across all compositions $0 < X_B < 1$.", True),
              ("Both components exhibit negative deviations from Raoult's law ($a_i < X_i$).", True),
              ("The entropy of mixing differs significantly from $-R(X_A\\ln X_A + X_B\\ln X_B)$.", False),
              ("Attractive $A$–$B$ unlike-pair bonds are stronger than the average of $A$–$A$ and $B$–$B$ like bonds.", True),
          ],
          "A regular solution assumes ideal entropy of mixing ($\\Delta S_{\\text{mix}} = \\Delta S_{\\text{mix}}^{\\text{ideal}}$) while $\\Omega < 0$ implies exothermic mixing, negative Raoultian deviation, and preferential $A$–$B$ bonding.")
    h_msq("TH-M02", 1, S_TH, "Reaction Kinetics",
          "According to Wagner's parabolic oxidation theory for thick protective oxide scales ($x^2 = k_p t$), which statement(s) hold **TRUE**?",
          [
              ("Rate is controlled by solid-state ionic/electronic diffusion across the growing oxide layer.", True),
              ("Instantaneous oxidation rate $dx/dt$ increases linearly with time.", False),
              ("The parabolic rate constant $k_p$ increases exponentially with temperature via an Arrhenius relation.", True),
              ("Doubling the exposure time increases oxide thickness by a factor of $\\sqrt{2}$.", True),
          ],
          "Parabolic growth $x \\propto \\sqrt{t}$ implies $dx/dt \\propto 1/x$ decreases with time; diffusion control obeys Arrhenius $T$-dependence and doubling $t$ multiplies $x$ by $\\sqrt{2}$.")

    # Physical Metallurgy conceptual traps & 4x4 Match
    h_mcq("PH-C10", 2, S_PH, "Crystal Structures",
          "Match the crystallographic feature in Column I with the correct description in Column II:\n\nColumn I | Column II\n(P) Octahedral void in FCC | (1) Lies at $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})$\n(Q) Tetrahedral void in FCC | (2) $4$ per unit cell, coordination number $6$\n(R) Shockley partial dislocation in FCC | (3) Sessile Frank loop formed by vacancy condensation\n(S) $\\frac{a}{3}\\langle 111\\rangle$ loop | (4) $\\frac{a}{6}\\langle 112\\rangle$ glide partial on $\\{111\\}$",
          "P-2, Q-1, R-4, S-3",
          ["P-1, Q-2, R-4, S-3", "P-2, Q-1, R-3, S-4", "P-4, Q-1, R-2, S-3"],
          "FCC has $4$ octahedral sites at body center & edge centers (P-2), $8$ tetrahedral sites at $(1/4,1/4,1/4)$ (Q-1), $\\frac{a}{6}\\langle 112\\rangle$ Shockley glide partials (R-4), and $\\frac{a}{3}\\langle 111\\rangle$ sessile Frank loops (S-3).")
    h_mcq("PH-C11", 2, S_PH, "Phase Transformations",
          "Assertion (A): During age hardening of an $\\text{Al–4 wt.\\% Cu}$ alloy, maximum hardness (peak aging) occurs prior to the formation of equilibrium $\\theta\\text{ (CuAl}_2)$ precipitates.\nReason (R): Peak hardness coincides with maximum coherent/semi-coherent strain fields from fine GP zones / $\\theta''$ / $\\theta'$ precipitates that impede dislocation motion before coarsening occurs.",
          "Both A and R are true, and R is the correct explanation of A.",
          [
              "Both A and R are true, but R is NOT the correct explanation of A.",
              "A is true, but R is false.",
              "A is false, but R is true.",
          ],
          "Peak hardness occurs at high density of coherent $\\theta''$ / semi-coherent $\\theta'$; equilibrium incoherent $\\theta$ corresponds to overaging and softening.")
    h_msq("PH-M01", 2, S_PH, "X-ray Diffraction",
          "For Bragg diffraction of monochromatic X-rays ($\\lambda = 0.154\\text{ nm}$) from a cubic polycrystal, which statement(s) is/are **CORRECT**?",
          [
              ("In a BCC lattice, reflections with $(h + k + l)$ odd are systematically absent.", True),
              ("Increasing the X-ray wavelength $\\lambda$ shifts a given $(hkl)$ Bragg peak to a larger $2\\theta$ angle.", True),
              ("Grain-size refinement down to nanocrystalline dimensions narrows the XRD peak FWHM.", False),
              ("All planes in FCC with mixed even and odd indices $(hkl)$ have zero structure factor.", True),
          ],
          "By Scherrer's equation ($B \\propto \\lambda/(t\\cos\\theta)$), finer crystallites *broaden* XRD peaks, not narrow them. All other three statements are exact.")
    h_msq("PH-M02", 1, S_PH, "Heat Treatment",
          "Comparing **martempering** and **austempering** of high-carbon steel, which statement(s) is/are **TRUE**?",
          [
              ("Austempering holds above $M_s$ long enough to transform austenite isothermally to bainite.", True),
              ("Martempering relies on holding above $M_s$ just until temperature equalizes, followed by air cooling to martensite.", True),
              ("Both processes eliminate thermal shock cracking compared to direct oil/water quenching.", True),
              ("Austempered steel requires heavy subsequent tempering at $550\\ ^\\circ\\text{C}$ to avoid untempered martensite.", False),
          ],
          "Austempering directly forms tough lower bainite without forming martensite, whereas martempered steel forms martensite upon cooling and then receives a standard temper.")

    # Mechanical Metallurgy conceptual traps & 4x4 Match
    h_mcq("ME-C10", 2, S_ME, "Mechanical Testing",
          "Match Column I with Column II:\n\nColumn I | Column II\n(P) Charpy V-notch test | (1) Plane-strain fracture toughness $K_{Ic}$\n(Q) Compact tension (CT) specimen | (2) Ductile-to-brittle transition temperature (DBTT)\n(R) Larson–Miller parameter | (3) Endurance limit & S–N curve\n(S) R.R. Moore rotating beam test | (4) Creep rupture life extrapolation",
          "P-2, Q-1, R-4, S-3",
          ["P-1, Q-2, R-4, S-3", "P-2, Q-4, R-1, S-3", "P-3, Q-1, R-4, S-2"],
          "Charpy measures impact energy/DBTT (P-2); CT specimen per ASTM E399 measures $K_{Ic}$ (Q-1); Larson–Miller $T(C + \\log t_r)$ correlates creep (R-4); R.R. Moore measures rotating bending fatigue (S-3).")
    h_mcq("ME-C11", 1, S_ME, "Fracture Mechanics",
          "Under linear elastic fracture mechanics (LEFM), switching a cracked component from **thin sheet (plane stress)** to **thick plate (plane strain)** causes the measured fracture toughness $K_c$ to:",
          "Decrease toward the lower-bound geometry-independent value $K_{Ic}$, with a predominantly flat cleavage/square fracture surface.",
          [
              "Increase above plane-stress $K_c$ due to constraint-enhanced plasticity.",
              "Remain unchanged because $K_c$ depends solely on Young's modulus and surface energy.",
              "Double due to larger shear lips along the plate thickness.",
          ],
          "Thick plates impose high triaxial constraint reducing the plastic zone size and yielding minimum toughness $K_{Ic}$ with minimal shear lips.")
    h_msq("ME-M01", 2, S_ME, "Creep",
          "Regarding high-temperature creep deformation mechanisms ($T > 0.4\\,T_m$), which statement(s) is/are **CORRECT**?",
          [
              ("Nabarro–Herring creep scales as $1/d^2$ via lattice diffusion ($Q = Q_L$), whereas Coble creep scales as $1/d^3$ via grain-boundary diffusion.", True),
              ("Single-crystal superalloy turbine blades eliminate grain-boundary sliding and diffusional creep pathways.", True),
              ("Tertiary creep acceleration is typically associated with void coalescence, grain-boundary cavitation, or necking.", True),
              ("During power-law dislocation climb creep, lowering stress increases steady-state strain rate $\\dot{\\varepsilon}_s$.", False),
          ],
          "$\\dot{\\varepsilon}_s \\propto \\sigma^n$ increases steeply with stress ($n \\approx 3\\text{–}8$). All three remaining statements are fundamental GATE creep facts.")

    # Extractive Metallurgy conceptual traps & 4x4 Match
    h_mcq("EX-C10", 2, S_EX, "Ironmaking & Steelmaking",
          "Match the refining reagent / step with its metallurgical purpose:\n\nColumn I | Column II\n(P) Basic slag ($\\text{CaO}$–$\\text{FeO}$) in BOF | (1) Removal of dissolved nitrogen and hydrogen from liquid steel\n(Q) Aluminum addition during tapping | (2) Dephosphorization via $4\\text{CaO} + 2[\\text{P}] + 5[\\text{O}] \\to \\text{Ca}_4\\text{P}_2\\text{O}_9$\n(R) RH vacuum degassing | (3) Deoxidation by precipitating $\\text{Al}_2\\text{O}_3$ inclusions\n(S) $\\text{CaC}_2$/$\\text{Mg}$ injection in torpedo car | (4) External desulfurization of hot metal",
          "P-2, Q-3, R-1, S-4",
          ["P-4, Q-3, R-1, S-2", "P-2, Q-1, R-3, S-4", "P-3, Q-2, R-4, S-1"],
          "Basic oxidizing slag removes P (P-2); Al kills oxygen (Q-3); RH degassing removes H/N under vacuum (R-1); CaC₂/Mg removes S in reducing hot metal (S-4).")
    h_mcq("EX-C11", 1, S_EX, "Non-Ferrous Extraction",
          "In the Kroll process for titanium extraction, $\\text{TiCl}_4$ is reduced using:",
          "Molten magnesium in an argon atmosphere around $800\\text{–}850\\ ^\\circ\\text{C}$ to form titanium sponge.",
          [
              "Carbon monoxide in a blast furnace at $1600\\ ^\\circ\\text{C}$.",
              "Direct aqueous electrolysis of $\\text{TiO}_2$ in sulfuric acid.",
              "Hydrogen gas at $300\\ ^\\circ\\text{C}$ under ambient pressure.",
          ],
          "Ti has high affinity for O, N, C; Kroll uses molten Mg (Hunter uses Na) under inert argon to avoid brittle interstitial TiC/TiN/TiO.")
    h_msq("EX-M01", 2, S_EX, "Steelmaking",
          "Which thermodynamic conditions favor **dephosphorization** of liquid iron during steelmaking?",
          [
              ("High slag basicity (%CaO / %SiO₂) to stabilize $\\text{PO}_4^{3-}$ ions.", True),
              ("High oxygen potential (FeO content in slag).", True),
              ("Lower bath temperature (around $1580\\text{–}1620\\ ^\\circ\\text{C}$ rather than $1700\\ ^\\circ\\text{C}$).", True),
              ("Strongly reducing conditions with zero FeO in slag.", False),
          ],
          "Phosphorus removal is an *exothermic oxidation* favored by basic, oxidizing slag at relatively lower steelmaking temperatures.")

    # Manufacturing conceptual traps & 4x4 Match
    h_mcq("MF-C10", 2, S_MF, "Casting",
          "Match the casting / forming defect with its primary root cause:\n\nColumn I | Column II\n(P) Hot tearing | (1) Central burst hydrostatic tension during drawing/extrusion with small reduction & large die angle\n(Q) Alligatoring | (2) Hindered contraction of brittle solid–liquid dendrite network near end of freezing\n(R) Chevron cracking | (3) Non-uniform inhomogeneous deformation opening along centerline during rolling\n(S) Cold shut | (4) Premature freezing preventing complete fusion of two converging metal streams",
          "P-2, Q-3, R-1, S-4",
          ["P-2, Q-1, R-3, S-4", "P-4, Q-3, R-1, S-2", "P-1, Q-3, R-2, S-4"],
          "Hot tearing occurs above solidus under restrained shrinkage (P-2); alligatoring splits slab centerline in rolling (Q-3); chevron/central burst occurs at high die semi-angle + low reduction in extrusion/drawing (R-1); cold shut stems from insufficient superheat/fluidity (S-4).")
    h_mcq("MF-C11", 1, S_MF, "Welding Metallurgy",
          "Why does austenitic stainless steel (e.g., AISI 304) suffer **weld decay** (intergranular corrosion) in the heat-affected zone (HAZ)?",
          "Precipitation of chromium carbides ($\\text{Cr}_{23}\\text{C}_6$) along grain boundaries between $500\\text{–}850\\ ^\\circ\\text{C}$, depleting adjacent matrix Cr below $12\\%$.",
          [
              "Transformation of austenite into delta ferrite across the fusion boundary.",
              "Hydrogen embrittlement caused by moisture in cellulosic electrodes.",
              "Graphitization of cementite during slow cooling below $727\\ ^\\circ\\text{C}$.",
          ],
          "Sensitization depletes Cr adjacent to grain-boundary $\\text{Cr}_{23}\\text{C}_6$, destroying passivity along the HAZ grain boundary network.")
    h_msq("MF-M01", 1, S_MF, "Powder Metallurgy",
          "During solid-state sintering of metal powders, which statement(s) correctly describe mass-transport and microstructural evolution?",
          [
              ("Surface diffusion grows interparticle necks without causing overall compact shrinkage (densification).", True),
              ("Grain-boundary and volume diffusion from the grain interior to the neck produce densification and pore shrinkage.", True),
              ("Reducing particle size strongly accelerates sintering rate because surface energy driving force scales inversely with particle radius.", True),
              ("Vapor-phase evaporation–condensation causes rapid macroscopic densification of copper compacts.", False),
          ],
          "Only bulk mechanisms whose material source is the particle contact/grain boundary (GB/lattice diffusion, plastic flow) pull particle centers closer together to densify.")

    # Engineering Math conceptual MSQ & MCQ
    h_mcq("MA-C10", 1, S_MA, "Linear Algebra",
          "For a real symmetric $n\\times n$ matrix $A$, which property is **ALWAYS** guaranteed?",
          "All eigenvalues are real, and eigenvectors corresponding to distinct eigenvalues are mutually orthogonal.",
          [
              "The determinant of $A$ is strictly positive.",
              "Every eigenvalue is strictly positive.",
              "Matrix $A$ cannot have zero as an eigenvalue.",
          ],
          "Real symmetric matrices have real eigenvalues and orthogonal eigenspaces, though eigenvalues may still be zero or negative.")
    h_msq("MA-M01", 2, S_MA, "Calculus",
          "Consider the vector field $\\vec{F} = yz\\hat{i} + xz\\hat{j} + xy\\hat{k}$ in $\\mathbb{R}^3$. Which statement(s) is/are **TRUE**?",
          [
              ("$\\nabla \\times \\vec{F} = \\vec{0}$ everywhere (the field is conservative).", True),
              ("There exists a scalar potential $\\phi = xyz$ such that $\\vec{F} = \\nabla\\phi$.", True),
              ("The line integral $\\oint_C \\vec{F}\\cdot d\\vec{r}$ around any closed smooth curve $C$ equals zero.", True),
              ("$\\nabla\\cdot\\vec{F} = 3xyz$.", False),
          ],
          "$\\nabla\\cdot\\vec{F} = \\frac{\\partial(yz)}{\\partial x} + \\frac{\\partial(xz)}{\\partial y} + \\frac{\\partial(xy)}{\\partial z} = 0$ (harmonic potential $\\phi=xyz$).")
    h_msq("MA-M02", 2, S_MA, "Linear Algebra",
          "Let $A$ be an invertible $3\\times 3$ real matrix with eigenvalues $\\lambda_1, \\lambda_2, \\lambda_3$. Which statement(s) is/are **ALWAYS TRUE**?",
          [
              ("The eigenvalues of $A^{-1}$ are $1/\\lambda_1, 1/\\lambda_2, 1/\\lambda_3$.", True),
              ("$\\operatorname{det}(A) = \\lambda_1\\lambda_2\\lambda_3 \\neq 0$.", True),
              ("The rank of $A$ is $3$ and the nullspace contains only the zero vector.", True),
              ("$A$ must be symmetric with orthogonal eigenvectors.", False),
          ],
          "An invertible matrix need not be symmetric; however its determinant (product of eigenvalues) is nonzero, rank equals $3$, and inverse eigenvalues are $1/\\lambda_i$.")
    h_msq("MA-M03", 2, S_MA, "Probability & Statistics",
          "For two independent continuous random variables $X$ and $Y$ with finite means and variances $\\sigma_X^2, \\sigma_Y^2$, which relation(s) hold **IN GENERAL**?",
          [
              ("$\\operatorname{E}[XY] = \\operatorname{E}[X]\\operatorname{E}[Y]$.", True),
              ("$\\operatorname{Var}(X - Y) = \\sigma_X^2 + \\sigma_Y^2$.", True),
              ("The covariance $\\operatorname{Cov}(X, Y) = 0$.", True),
              ("$\\operatorname{Var}(X - Y) = \\sigma_X^2 - \\sigma_Y^2$.", False),
          ],
          "By independence, $\\operatorname{Cov}(X,Y)=0$, $\\operatorname{E}[XY]=\\operatorname{E}[X]\\operatorname{E}[Y]$, and $\\operatorname{Var}(aX + bY) = a^2\\sigma_X^2 + b^2\\sigma_Y^2$, so $\\operatorname{Var}(X-Y) = \\sigma_X^2 + \\sigma_Y^2$.")
    h_msq("MA-M04", 2, S_MA, "Complex Analysis",
          "Suppose $f(z) = u(x,y) + i\\,v(x,y)$ is analytic throughout a simply connected domain $D \\subset \\mathbb{C}$. Which statement(s) is/are **TRUE**?",
          [
              ("Both $u$ and $v$ satisfy Laplace's equation ($\\nabla^2 u = 0,\\; \\nabla^2 v = 0$).", True),
              ("Cauchy–Riemann equations $\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}$ and $\\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$ hold throughout $D$.", True),
              ("$\\oint_C f(z)\\,dz = 0$ for every simple closed contour $C$ lying inside $D$.", True),
              ("$f(z) = |z|^2$ is an analytic function on $\\mathbb{C}$.", False),
          ],
          "$|z|^2 = x^2 + y^2$ satisfies Cauchy–Riemann only at $z=0$, so it is nowhere analytic; analytic functions satisfy C–R, harmonicity, and Cauchy's integral theorem.")
    h_msq("MA-M05", 2, S_MA, "Differential Equations",
          "Regarding the linear ordinary differential equation $y'' + 4y = 0$, which statement(s) is/are **CORRECT**?",
          [
              ("Every solution has the form $y(x) = C_1\\cos(2x) + C_2\\sin(2x)$.", True),
              ("The Wronskian of $\\cos(2x)$ and $\\sin(2x)$ is constant and equal to $2$.", True),
              ("Every non-trivial solution is periodic with fundamental period $\\pi$.", True),
              ("Its characteristic equation has repeated real roots $r = \\pm 2$.", False),
          ],
          "Characteristic equation $r^2 + 4 = 0$ has purely imaginary roots $r = \\pm 2i$, giving periodic $\\cos(2x),\\sin(2x)$ solutions of period $2\\pi/2 = \\pi$ and Wronskian $2$.")

    # General Aptitude hard conceptual & verbal/logic
    GA = "General Aptitude"
    h_mcq("GA-C20", 2, GA, "Analytical Ability",
          "Four alloys $P, Q, R, S$ are tested for hardness and toughness. $P$ is harder than $Q$ but less tough than $R$. $S$ is tougher than $R$ and less hard than $Q$. If toughness and hardness rank strictly without ties, which alloy ranks **lowest in hardness**?",
          "$S$", ["$P$", "$Q$", "$R$"],
          "Hardness order known so far: $P > Q > S$. Wait—can $R$ be below $S$? No, $R$ isn't constrained relative to $S$ in hardness! Wait let's make the constraint unique!", diff=2)
    # Wait! Let's rewrite GA-C20 cleanly with a strictly unique deterministic order!
    out.pop()
    h_mcq("GA-C20", 2, GA, "Analytical Ability",
          "Four alloys $P, Q, R, S$ are ranked strictly in both hardness and toughness without ties: $P$ is harder than $Q$; $Q$ is harder than $R$; $S$ is softer than $R$. In toughness, $S$ beats $R$, $R$ beats $Q$, and $Q$ beats $P$. Which alloy is BOTH the **softest** and the **toughest**?",
          "$S$", ["$P$", "$Q$", "$R$"],
          "Hardness: $P > Q > R > S$ ($S$ is softest). Toughness: $S > R > Q > P$ ($S$ is toughest).", diff=2)
    h_mcq("GA-C21", 2, GA, "Verbal Aptitude",
          "Read the argument: *'Ever since furnace-lining refractory thickness was increased by 25%, unplanned shutdowns dropped by 40%. Therefore, the thicker refractory caused the reliability gain.'* Which finding would **MOST WEAKEN** this conclusion?",
          "A new automated slag-foaming controller that halves thermal shock was installed in the exact same week as the thicker lining.",
          [
              "Thicker refractories also lowered outer shell temperature by $18\\ ^\\circ\\text{C}$.",
              "Refractory brick suppliers raised prices by 10% following the redesign.",
              "Other plants in different countries use thicker linings without reporting shutdown figures.",
          ],
          "Introducing an alternative causal explanation (the automated thermal-shock controller) directly weakens the claimed causation.", diff=2)
    h_mcq("GA-C22", 1, GA, "Verbal Aptitude",
          "Choose the grammatically **INCORRECT** segment in the sentence: *'Each of the thermocouple probes (A) / calibrated last week (B) / were recording (C) / drifting furnace temperatures. (D)'*",
          "(C) were recording",
          ["(A) Each of the thermocouple probes", "(B) calibrated last week", "(D) drifting furnace temperatures."],
          "The singular subject 'Each' takes the singular verb 'was recording', not 'were recording'.", diff=1)

    return out
