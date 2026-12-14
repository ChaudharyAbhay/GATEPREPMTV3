"""Verified GATE MT parametric templates:
1. Thermodynamics & Rate Processes
2. Physical Metallurgy
3. Mechanical Metallurgy
"""

from __future__ import annotations

import math
import random
from helpers import make_mcq, make_msq, make_nat, make_num_mcq

R_GAS = 8.314
K_BOLTZMANN_EV = 8.617333e-5
N_AVOGADRO = 6.02214e23


def build_thermo_phy_mech(rng: random.Random, variants: int = 16) -> list[dict]:
    out: list[dict] = []

    # =========================================================================
    # SUBJECT 1: THERMODYNAMICS & RATE PROCESSES
    # =========================================================================
    S_TH = "Thermodynamics & Rate Processes"

    # TH-01 (NAT 2m): Gibbs Free Energy & Equilibrium Constant ln K
    for i in range(variants):
        dh = -40000 - i * 2500  # J/mol
        ds = -35 - (i % 5) * 6   # J/(mol.K)
        T = 800 + (i % 6) * 100  # K
        dg = dh - T * ds
        ln_k = -dg / (R_GAS * T)
        out.append(make_nat(
            f"MK-TH01-{i:02d}", "TH01", 2, S_TH, "Metallurgical Thermodynamics",
            f"For a metallurgical reaction at $T = {T}\\text{{ K}}$, $\\Delta H^\\circ = {dh}\\text{{ J/mol}}$ and $\\Delta S^\\circ = {ds}\\text{{ J/(mol}}\\cdot\\text{{K)}}$. Taking $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$, the value of $\\ln K_{{eq}}$ (rounded to 2 decimal places) is ________.",
            ln_k, tol=0.08, precision=2,
            explanation=f"$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = {dh} - {T}({ds}) = {dg}\\text{{ J/mol}}$. Then $\\ln K_{{eq}} = -\\Delta G^\\circ / (RT) = {-dg}/(8.314 \\times {T}) = {ln_k:.2f}$."
        ))

    # TH-02 (NAT 2m): Sieverts' Law dissolved hydrogen / nitrogen
    for i in range(variants):
        p1 = round(0.25 + (i % 4) * 0.25, 2)
        c1 = round(12.0 + i * 1.1, 1)  # ppm
        p2 = round(0.64 + (i % 5) * 0.36, 2)
        c2 = c1 * math.sqrt(p2 / p1)
        out.append(make_nat(
            f"MK-TH02-{i:02d}", "TH02", 2, S_TH, "Solution Thermodynamics",
            f"At $1873\\text{{ K}}$, liquid steel exposed to hydrogen gas at $p_{{\\text{{H}}_2}} = {p1}\\text{{ atm}}$ dissolves ${c1}\\text{{ ppm}}$ of hydrogen. Assuming Sieverts' law holds, the equilibrium dissolved hydrogen concentration (in ppm, rounded to 2 decimal places) when $p_{{\\text{{H}}_2}} = {p2}\\text{{ atm}}$ at the same temperature is ________.",
            c2, tol=0.15, precision=2,
            explanation=f"By Sieverts' law, $[\\text{{H}}] \\propto \\sqrt{{p_{{\\text{{H}}_2}}}}$. Thus $[\\text{{H}}]_2 = {c1} \\times \\sqrt{{{p2}/{p1}}} = {c2:.2f}\\text{{ ppm}}$."
        ))

    # TH-03 (NAT 2m): Regular solution activity coefficient & activity
    for i in range(variants):
        omega = 8000 + (i % 6) * 2000  # J/mol
        T = 1000 + (i % 5) * 150
        xA = round(0.2 + (i % 4) * 0.15, 2)
        xB = round(1.0 - xA, 2)
        ln_gamma = (omega * (xB ** 2)) / (R_GAS * T)
        aA = xA * math.exp(ln_gamma)
        out.append(make_nat(
            f"MK-TH03-{i:02d}", "TH03", 2, S_TH, "Solution Thermodynamics",
            f"A binary liquid alloy $A$–$B$ behaves as a regular solution with interaction parameter $\\Omega = {omega}\\text{{ J/mol}}$ at $T = {T}\\text{{ K}}$. Given $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$, the activity $a_A$ at mole fraction $X_A = {xA}$ (rounded to 3 decimal places) is ________.",
            aA, tol=0.01, precision=3,
            explanation=f"$\\ln\\gamma_A = \\frac{{\\Omega}}{{RT}}(1-X_A)^2 = \\frac{{{omega}}}{{8.314\\times {T}}}({xB})^2 = {ln_gamma:.4f}$. Activity $a_A = X_A \\gamma_A = {xA}\\exp({ln_gamma:.4f}) = {aA:.3f}$."
        ))

    # TH-04 (NAT 1m): Ideal entropy of mixing (J/mol.K)
    for i in range(variants):
        xA = round(0.15 + i * 0.04, 2)
        xB = round(1.0 - xA, 2)
        dS = -R_GAS * (xA * math.log(xA) + xB * math.log(xB))
        out.append(make_nat(
            f"MK-TH04-{i:02d}", "TH04", 1, S_TH, "Solution Thermodynamics",
            f"For an ideal binary solution formed at $X_A = {xA}$ and $X_B = {xB}$, the molar entropy of mixing $\\Delta S_{{\\text{{mix}}}}$ (in $\\text{{J/(mol}}\\cdot\\text{{K)}}$, taking $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$, rounded to 2 decimal places) is ________.",
            dS, tol=0.05, precision=2,
            explanation=f"$\\Delta S_{{\\text{{mix}}}} = -R(X_A\\ln X_A + X_B\\ln X_B) = -8.314({xA}\\ln {xA} + {xB}\\ln {xB}) = {dS:.2f}\\text{{ J/(mol}}\\cdot\\text{{K)}}$."
        ))

    # TH-05 (NAT 2m): Arrhenius Kinetics ratio / rate constant at T2
    for i in range(variants):
        Ea_kJ = 60 + (i % 6) * 15
        T1 = 600 + (i % 4) * 50
        T2 = T1 + 100 + (i % 3) * 50
        k1 = round(1.5 + (i % 5) * 0.4, 2)
        ratio = math.exp((Ea_kJ * 1000.0 / R_GAS) * (1.0 / T1 - 1.0 / T2))
        k2 = k1 * ratio
        out.append(make_nat(
            f"MK-TH05-{i:02d}", "TH05", 2, S_TH, "Reaction Kinetics",
            f"The rate constant of a solid-state reaction is $k_1 = {k1}\\times 10^{{-4}}\\text{{ s}}^{{-1}}$ at ${T1}\\text{{ K}}$. If the activation energy is $E_a = {Ea_kJ}\\text{{ kJ/mol}}$ and $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$, the value of $k_2 / 10^{{-4}}$ (in $\\text{{s}}^{{-1}}$, rounded to 2 decimal places) at ${T2}\\text{{ K}}$ is ________.",
            k2, tol=max(0.1, round(k2 * 0.02, 2)), precision=2,
            explanation=f"From Arrhenius equation $\\ln(k_2/k_1) = \\frac{{E_a}}{{R}}(\\frac{{1}}{{T_1}} - \\frac{{1}}{{T_2}}) = \\frac{{{Ea_kJ*1000}}}{{8.314}}(\\frac{{1}}{{{T1}}} - \\frac{{1}}{{{T2}}})$. Thus $k_2 = {k1} \\times {ratio:.3f} = {k2:.2f}\\times 10^{{-4}}\\text{{ s}}^{{-1}}$."
        ))

    # TH-06 (NAT 2m): Steady-state convective tube heating (LMTD energy balance)
    for i in range(variants):
        m_dot = round(1.0 + (i % 4) * 0.25, 2)
        cp = 1000 + (i % 3) * 40
        Tin = 300
        Twall = 700 + (i % 4) * 50
        Tout = 500 + (i % 4) * 25
        D = round(0.05 + (i % 3) * 0.02, 2)
        h = 400 + (i % 5) * 50
        Q = m_dot * cp * (Tout - Tin)
        dt1 = Twall - Tin
        dt2 = Twall - Tout
        lmtd = (dt1 - dt2) / math.log(dt1 / dt2)
        L = Q / (h * math.pi * D * lmtd)
        out.append(make_nat(
            f"MK-TH06-{i:02d}", "TH06", 2, S_TH, "Heat Transfer",
            f"Air ($C_p = {cp}\\text{{ J/(kg}}\\cdot\\text{{K)}}$) flows at $\\dot{{m}} = {m_dot}\\text{{ kg/s}}$ inside a metallic tube of inner diameter $D = {D}\\text{{ m}}$ whose wall is maintained uniformly at ${Twall}\\text{{ K}}$. Air enters at ${Tin}\\text{{ K}}$ and leaves at ${Tout}\\text{{ K}}$. If the convective heat transfer coefficient is $h = {h}\\text{{ W/(m}}^2\\cdot\\text{{K)}}$ (use $\\pi = 3.1416$), the required tube length $L$ (in m, rounded to 2 decimal places) is ________.",
            L, tol=0.15, precision=2,
            explanation=f"$Q = \\dot{{m}}C_p(T_{{\\text{{out}}}}-T_{{\\text{{in}}}}) = {Q:.1f}\\text{{ W}}$. $\\Delta T_{{\\text{{lm}}}} = \\frac{{{dt1}-{dt2}}}{{\\ln({dt1}/{dt2})}} = {lmtd:.2f}\\text{{ K}}$. Using $Q = h(\\pi D L)\\Delta T_{{\\text{{lm}}}}$, $L = {L:.2f}\\text{{ m}}$."
        ))

    # TH-07 (NAT 1m): Critical radius of insulation (cylindrical pipe)
    for i in range(variants):
        k = round(0.08 + (i % 8) * 0.02, 2)
        h = 10 + (i % 5) * 5
        rc_mm = (k / h) * 1000.0
        out.append(make_nat(
            f"MK-TH07-{i:02d}", "TH07", 1, S_TH, "Heat Transfer",
            f"A cylindrical steam pipe is insulated with a refractory material of thermal conductivity $k = {k}\\text{{ W/(m}}\\cdot\\text{{K)}}$. If the outer convective heat transfer coefficient is $h = {h}\\text{{ W/(m}}^2\\cdot\\text{{K)}}$, the critical radius of insulation (in mm, rounded to 1 decimal place) is ________.",
            rc_mm, tol=0.2, precision=1,
            explanation=f"For a cylinder, critical radius $r_c = k/h = {k}/{h} = {k/h:.4f}\\text{{ m}} = {rc_mm:.1f}\\text{{ mm}}$."
        ))

    # TH-08 (NAT 2m): Radiation net heat transfer between large parallel plates
    for i in range(variants):
        sigma = 5.67e-8
        T1 = 900 + (i % 5) * 100
        T2 = 400 + (i % 4) * 50
        e1 = round(0.6 + (i % 3) * 0.15, 2)
        e2 = round(0.5 + (i % 4) * 0.1, 2)
        q_kw = (sigma * (T1**4 - T2**4)) / ((1.0 / e1) + (1.0 / e2) - 1.0) / 1000.0
        out.append(make_nat(
            f"MK-TH08-{i:02d}", "TH08", 2, S_TH, "Heat Transfer",
            f"Two large parallel grey metal sheets at $T_1 = {T1}\\text{{ K}}$ ($\\varepsilon_1 = {e1}$) and $T_2 = {T2}\\text{{ K}}$ ($\\varepsilon_2 = {e2}$) exchange heat purely by radiation. Taking $\\sigma = 5.67\\times 10^{{-8}}\\text{{ W/(m}}^2\\cdot\\text{{K}}^4)$, the net radiative heat flux (in $\\text{{kW/m}}^2$, rounded to 2 decimal places) is ________.",
            q_kw, tol=max(0.2, round(q_kw * 0.02, 2)), precision=2,
            explanation=f"$q'' = \\frac{{\\sigma(T_1^4 - T_2^4)}}{{\\frac{{1}}{{\\varepsilon_1}} + \\frac{{1}}{{\\varepsilon_2}} - 1}} = \\frac{{5.67\\times 10^{{-8}}({T1}^4 - {T2}^4)}}{{{1/e1 + 1/e2 - 1:.3f}}} = {q_kw:.2f}\\text{{ kW/m}}^2$."
        ))

    # TH-09 (NAT 2m): Fick's Second Law Carburizing Scaling (x^2 / (D t) = const)
    for i in range(variants):
        t1 = 2 + (i % 4) * 2        # hours
        x1 = round(0.4 + (i % 3) * 0.2, 2)  # mm
        x2 = round(x1 * (1.5 + (i % 3) * 0.5), 2)
        t2 = t1 * (x2 / x1) ** 2
        out.append(make_nat(
            f"MK-TH09-{i:02d}", "TH09", 2, S_TH, "Mass Transfer",
            f"Carburizing a low-carbon steel at $927^\\circ\\text{{C}}$ for ${t1}\\text{{ hours}}$ produces a case depth of ${x1}\\text{{ mm}}$ for a given surface-to-core carbon ratio. At the same temperature, the time required (in hours, rounded to 1 decimal place) to achieve a case depth of ${x2}\\text{{ mm}}$ is ________.",
            t2, tol=0.2, precision=1,
            explanation=f"From Fick's second law scaling $x/\\sqrt{{Dt}} = \\text{{const}}$, at constant temperature $t_2 = t_1(x_2/x_1)^2 = {t1} \\times ({x2}/{x1})^2 = {t2:.1f}\\text{{ hours}}$."
        ))

    # TH-10 (NAT 2m): Stokes terminal velocity of alumina inclusion in molten steel
    for i in range(variants):
        d_um = 40 + i * 5
        d_m = d_um * 1e-6
        rho_steel = 7000
        rho_inc = 3800 + (i % 3) * 100
        mu = 0.006  # Pa.s
        g = 9.81
        vt_mm_s = (g * (d_m ** 2) * (rho_steel - rho_inc) / (18.0 * mu)) * 1000.0
        out.append(make_nat(
            f"MK-TH10-{i:02d}", "TH10", 2, S_TH, "Fluid Flow",
            f"A spherical oxide inclusion of diameter ${d_um}\\,\\mu\\text{{m}}$ and density ${rho_inc}\\text{{ kg/m}}^3$ rises vertically through molten steel ($\\rho = {rho_steel}\\text{{ kg/m}}^3$, $\\mu = 0.006\\text{{ Pa}}\\cdot\\text{{s}}$) under Stokes regime ($g = 9.81\\text{{ m/s}}^2$). Its terminal rising velocity (in mm/s, rounded to 2 decimal places) is ________.",
            vt_mm_s, tol=0.05, precision=2,
            explanation=f"$v_t = \\frac{{g d^2 (\\rho_s - \\rho_i)}}{{18\\mu}} = \\frac{{9.81({d_um}\\times 10^{{-6}})^2({rho_steel}-{rho_inc})}}{{18\\times 0.006}} = {vt_mm_s:.2f}\\text{{ mm/s}}$."
        ))

    # TH-11 (MCQ 1m): Reynolds number regime in liquid metal flow
    for i in range(variants):
        rho = 7000
        D = 0.02 + (i % 4) * 0.01
        v = round(0.4 + (i % 6) * 0.25, 2)
        mu = 0.005
        re = rho * v * D / mu
        out.append(make_num_mcq(
            f"MK-TH11-{i:02d}", "TH11", 1, S_TH, "Fluid Flow",
            f"Molten steel ($\\rho = {rho}\\text{{ kg/m}}^3$, $\\mu = {mu}\\text{{ Pa}}\\cdot\\text{{s}}$) flows through a nozzle of diameter $D = {D:.2f}\\text{{ m}}$ at mean velocity $v = {v}\\text{{ m/s}}$. The Reynolds number is closest to:",
            re, [re * 0.1, re * 2.0, re * 0.5], lambda x: f"{int(round(x))}",
            f"$\\text{{Re}} = \\frac{{\\rho v D}}{{\\mu}} = \\frac{{{rho}\\times {v}\\times {D:.2f}}}{{{mu}}} = {re:.0f}$.",
            rng
        ))

    # TH-12 (MCQ 2m): Phase transformation entropy change during heating + melting
    for i in range(variants):
        T1 = 300
        Tm = 900 + (i % 4) * 100
        cp = 25 + (i % 3) * 2
        dHm = 10000 + (i % 5) * 1500
        dS = cp * math.log(Tm / T1) + dHm / Tm
        out.append(make_num_mcq(
            f"MK-TH12-{i:02d}", "TH12", 2, S_TH, "Metallurgical Thermodynamics",
            f"One mole of a pure metal ($C_p = {cp}\\text{{ J/(mol}}\\cdot\\text{{K)}}$ assumed constant) is heated from ${T1}\\text{{ K}}$ to its melting point $T_m = {Tm}\\text{{ K}}$ and completely melted ($\\Delta H_m = {dHm}\\text{{ J/mol}}$). The total molar entropy increase $\\Delta S$ is:",
            dS,
            [cp * math.log(Tm / T1), dHm / Tm, cp * (Tm - T1) / Tm + dHm / Tm],
            lambda x: f"{x:.2f} J/(mol·K)",
            f"$\\Delta S = C_p \\ln(T_m/T_1) + \\Delta H_m/T_m = {cp}\\ln({Tm}/{T1}) + {dHm}/{Tm} = {dS:.2f}\\text{{ J/(mol}}\\cdot\\text{{K)}}$.",
            rng
        ))

    # TH-13 (MCQ 1m): Steady-state composite wall heat flux
    for i in range(variants):
        L1 = 0.2
        k1 = round(1.0 + (i % 4) * 0.5, 1)
        L2 = 0.1
        k2 = round(0.5 + (i % 3) * 0.25, 2)
        T1 = 1200 + (i % 4) * 100
        T2 = 400
        Rtot = L1 / k1 + L2 / k2
        q = (T1 - T2) / Rtot
        out.append(make_num_mcq(
            f"MK-TH13-{i:02d}", "TH13", 1, S_TH, "Heat Transfer",
            f"A furnace wall consists of two layers in series: brick ($L_1 = {L1}\\text{{ m}}, k_1 = {k1}\\text{{ W/mK}}$) and insulation ($L_2 = {L2}\\text{{ m}}, k_2 = {k2}\\text{{ W/mK}}$). If the inner and outer faces are at ${T1}\\text{{ K}}$ and ${T2}\\text{{ K}}$, the steady heat flux $q''$ is:",
            q,
            [(T1 - T2) / (L1 / k2 + L2 / k1), (T1 - T2) * (k1 + k2) / (L1 + L2), (T1 - T2) / (L1 / k1)],
            lambda x: f"{x:.0f} W/m²",
            f"Total thermal resistance $R'' = L_1/k_1 + L_2/k_2 = {Rtot:.3f}\\text{{ m}}^2\\cdot\\text{{K/W}}$. Heat flux $q'' = ({T1}-{T2})/{Rtot:.3f} = {q:.1f}\\text{{ W/m}}^2$.",
            rng
        ))

    # TH-14 (MSQ 2m): Parametric Thermodynamics evaluation (Delta G = dH - TdS)
    for i in range(variants):
        dh = -80000 + (i % 4) * 40000  # -80, -40, 0, +40 kJ
        ds = -100 + (i % 3) * 100      # -100, 0, +100 J/K
        T = 600 + (i % 5) * 200
        dg = dh - T * ds
        keq_gt_1 = dg < 0
        spontaneous = dg < 0
        exothermic = dh < 0
        favored_at_higher_T = ds > 0
        stmts = [
            ("The reaction is spontaneous in the forward direction under standard conditions at this temperature.", spontaneous),
            ("The standard equilibrium constant satisfies $K_{eq} > 1$ at this temperature.", keq_gt_1),
            ("The reaction is exothermic ($\\Delta H^\\circ < 0$).", exothermic),
            ("Increasing the temperature makes $\\Delta G^\\circ$ more negative.", favored_at_higher_T),
        ]
        # Ensure at least one true statement
        if not any(t for _, t in stmts):
            stmts = [
                ("The reaction is endothermic ($\\Delta H^\\circ > 0$).", dh > 0),
                ("The reaction is non-spontaneous ($\\Delta G^\\circ \\ge 0$) at this temperature.", dg >= 0),
                ("The equilibrium constant satisfies $K_{eq} \\le 1$.", dg >= 0),
                ("Entropy increases during the forward reaction ($\\Delta S^\\circ > 0$).", ds > 0),
            ]
        out.append(make_msq(
            f"MK-TH14-{i:02d}", "TH14", 2, S_TH, "Metallurgical Thermodynamics",
            f"A metallurgical reaction at $T = {T}\\text{{ K}}$ has $\\Delta H^\\circ = {dh/1000:.0f}\\text{{ kJ/mol}}$ and $\\Delta S^\\circ = {ds}\\text{{ J/(mol}}\\cdot\\text{{K)}}$. Which of the following statement(s) is/are CORRECT?",
            stmts,
            f"$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = {dh} - {T}({ds}) = {dg}\\text{{ J/mol}}$. Standard spontaneity and $K_{{eq}}>1$ require $\\Delta G^\\circ < 0$, and $\\partial(\\Delta G^\\circ)/\\partial T = -\\Delta S^\\circ$.",
            rng
        ))

    # TH-15 (MSQ 1m): Parametric Heat & Mass Transfer dimensionless numbers
    for i in range(variants):
        k_val = 20 + (i % 4) * 15
        L_val = 0.05
        h_val = 400 + (i % 3) * 800
        bi = h_val * L_val / k_val
        lumped_ok = bi < 0.1
        high_grad = bi >= 0.1
        stmts = [
            (f"The Biot number for this body is $\\text{{Bi}} = {bi:.2f}$.", True),
            ("Lumped capacitance approximation ($\\text{Bi} < 0.1$) is valid with negligible error.", lumped_ok),
            ("Internal conductive resistance is significant compared to external convective resistance ($\\text{Bi} \\ge 0.1$).", high_grad),
            ("The Biot number depends on the fluid thermal conductivity rather than the solid thermal conductivity.", False),
        ]
        out.append(make_msq(
            f"MK-TH15-{i:02d}", "TH15", 1, S_TH, "Heat Transfer",
            f"A steel billet of characteristic length $L_c = {L_val}\\text{{ m}}$ and solid thermal conductivity $k = {k_val}\\text{{ W/(m}}\\cdot\\text{{K)}}$ cools in a medium with $h = {h_val}\\text{{ W/(m}}^2\\cdot\\text{{K)}}$. Identify the CORRECT statement(s):",
            stmts,
            f"$\\text{{Bi}} = h L_c / k_{{\\text{{solid}}}} = {h_val}\\times {L_val} / {k_val} = {bi:.2f}$. Lumped capacitance requires $\\text{{Bi}} < 0.1$.",
            rng
        ))

    # =========================================================================
    # SUBJECT 2: PHYSICAL METALLURGY
    # =========================================================================
    S_PH = "Physical Metallurgy"

    # PH-01 (NAT 2m): Theoretical crystal density (FCC or BCC)
    for i in range(variants):
        is_fcc = (i % 2 == 0)
        n_atoms = 4 if is_fcc else 2
        struct = "FCC" if is_fcc else "BCC"
        M = round(52.0 + i * 3.5, 1)  # g/mol
        R_nm = round(0.124 + (i % 5) * 0.008, 3)
        a_cm = ((2 * math.sqrt(2) * R_nm) if is_fcc else (4 * R_nm / math.sqrt(3))) * 1e-7
        rho = (n_atoms * M) / (N_AVOGADRO * (a_cm ** 3))
        out.append(make_nat(
            f"MK-PH01-{i:02d}", "PH01", 2, S_PH, "Crystal Structures",
            f"A pure {struct} metal has atomic weight $A = {M}\\text{{ g/mol}}$ and atomic radius $R = {R_nm}\\text{{ nm}}$. Taking Avogadro's number $N_A = 6.022\\times 10^{{23}}\\text{{ mol}}^{{-1}}$, its theoretical density (in $\\text{{g/cm}}^3$, rounded to 2 decimal places) is ________.",
            rho, tol=0.1, precision=2,
            explanation=f"For {struct}, $n = {n_atoms}$ and lattice parameter $a = {a_cm*1e8:.3f}\\text{{ \\AA}}$. $\\rho = \\frac{{n A}}{{N_A a^3}} = {rho:.2f}\\text{{ g/cm}}^3$."
        ))

    # PH-02 (NAT 2m): Bragg's Law diffraction 2*theta (deg)
    for i in range(variants):
        a = round(0.352 + (i % 6) * 0.015, 3)  # nm
        hkl_list = [(1, 1, 1), (2, 0, 0), (2, 2, 0), (1, 1, 0)]
        h, k, l = hkl_list[i % len(hkl_list)]
        d = a / math.sqrt(h*h + k*k + l*l)
        lam = 0.1542  # Cu K-alpha nm
        sin_t = lam / (2.0 * d)
        two_theta = 2.0 * math.degrees(math.asin(sin_t))
        out.append(make_nat(
            f"MK-PH02-{i:02d}", "PH02", 2, S_PH, "X-ray Diffraction",
            f"A cubic crystal with lattice parameter $a = {a}\\text{{ nm}}$ is analyzed using $\\text{{Cu-K}}\\alpha$ X-rays ($\\lambda = 0.1542\\text{{ nm}}$). The first-order Bragg diffraction angle $2\\theta$ (in degrees, rounded to 2 decimal places) for the $({h}{k}{l})$ plane is ________.",
            two_theta, tol=0.15, precision=2,
            explanation=f"$d_{{{h}{k}{l}}} = a/\\sqrt{{{h}^2+{k}^2+{l}^2}} = {d:.4f}\\text{{ nm}}$. Using $\\lambda = 2d\\sin\\theta$, $\\sin\\theta = {sin_t:.4f}$, giving $2\\theta = {two_theta:.2f}^\\circ$."
        ))

    # PH-03 (NAT 1m): Lever rule in Fe-Fe3C (proeutectoid alpha / pearlite)
    for i in range(variants):
        c0 = round(0.20 + (i % 10) * 0.05, 2)  # hypoeutectoid wt.% C (0.20 to 0.65)
        c_alpha = 0.022
        c_eutectoid = 0.76
        pearlite_pct = ((c0 - c_alpha) / (c_eutectoid - c_alpha)) * 100.0
        out.append(make_nat(
            f"MK-PH03-{i:02d}", "PH03", 1, S_PH, "Phase Diagrams",
            f"A hypoeutectoid plain-carbon steel containing ${c0}\\text{{ wt.\\% C}}$ is slowly cooled just below the eutectoid temperature ($727^\\circ\\text{{C}}$). Given the eutectoid composition is $0.76\\text{{ wt.\\% C}}$ and maximum carbon solubility in $\\alpha$-ferrite at $727^\\circ\\text{{C}}$ is $0.022\\text{{ wt.\\% C}}$, the weight percentage of pearlite in the microstructure (rounded to 1 decimal place) is ________.",
            pearlite_pct, tol=0.4, precision=1,
            explanation=f"By the Lever rule, $W_{{\\text{{pearlite}}}} = \\frac{{C_0 - C_\\alpha}}{{C_{{\\text{{eut}}}} - C_\\alpha}} \\times 100 = \\frac{{{c0} - 0.022}}{{0.76 - 0.022}} \\times 100 = {pearlite_pct:.1f}\\%$."
        ))

    # PH-04 (NAT 2m): Equilibrium vacancy concentration Nv/N * 10^4
    for i in range(variants):
        Qv = round(0.75 + (i % 6) * 0.06, 2)  # eV
        T = 950 + (i % 5) * 75  # K
        frac_1e4 = math.exp(-Qv / (K_BOLTZMANN_EV * T)) * 1e4
        out.append(make_nat(
            f"MK-PH04-{i:02d}", "PH04", 2, S_PH, "Crystal Defects",
            f"The energy of vacancy formation in a pure metal is $Q_v = {Qv}\\text{{ eV/atom}}$. Taking Boltzmann constant $k_B = 8.617\\times 10^{{-5}}\\text{{ eV/K}}$, the equilibrium vacancy fraction $(N_v/N) \\times 10^4$ at $T = {T}\\text{{ K}}$ (rounded to 2 decimal places) is ________.",
            frac_1e4, tol=max(0.05, round(frac_1e4 * 0.03, 2)), precision=2,
            explanation=f"$N_v/N = \\exp(-Q_v / (k_B T)) = \\exp(-{Qv}/(8.617\\times 10^{{-5}}\\times {T})) = {frac_1e4:.2f}\\times 10^{{-4}}$."
        ))

    # PH-05 (NAT 2m): Homogeneous nucleation critical radius r* (nm)
    for i in range(variants):
        gamma = round(0.14 + (i % 5) * 0.02, 2)   # J/m^2
        dHf = 1.6e9 + (i % 4) * 2.0e8             # J/m^3
        Tm = 1350 + (i % 4) * 100                 # K
        dT = 180 + (i % 5) * 30                   # K undercooling
        r_star_nm = (2.0 * gamma * Tm / (dHf * dT)) * 1e9
        out.append(make_nat(
            f"MK-PH05-{i:02d}", "PH05", 2, S_PH, "Solidification",
            f"For homogeneous nucleation of a pure metal ($T_m = {Tm}\\text{{ K}}$, latent heat $\\Delta H_f = {dHf/1e9:.1f}\\text{{ GJ/m}}^3$, solid–liquid interfacial energy $\\gamma_{{SL}} = {gamma}\\text{{ J/m}}^2$), the critical nucleus radius $r^*$ (in nm, rounded to 2 decimal places) at an undercooling of $\\Delta T = {dT}\\text{{ K}}$ is ________.",
            r_star_nm, tol=0.05, precision=2,
            explanation=f"$r^* = \\frac{{2\\gamma_{{SL}} T_m}}{{\\Delta H_f \\Delta T}} = \\frac{{2({gamma})({Tm})}}{{({dHf:.2e})({dT})}} = {r_star_nm:.2f}\\text{{ nm}}$."
        ))

    # PH-06 (NAT 2m): Scheil non-equilibrium solidification composition
    for i in range(variants):
        k = round(0.25 + (i % 5) * 0.05, 2)
        C0 = round(2.0 + (i % 4) * 1.0, 1)
        fs = round(0.4 + (i % 4) * 0.1, 2)
        Cs = k * C0 * ((1.0 - fs) ** (k - 1.0))
        out.append(make_nat(
            f"MK-PH06-{i:02d}", "PH06", 2, S_PH, "Solidification",
            f"A binary alloy of nominal composition $C_0 = {C0}\\text{{ wt.\\%}}$ with equilibrium partition coefficient $k = {k}$ undergoes Scheil solidification (no solid-state diffusion, complete liquid mixing). When the solid fraction reaches $f_s = {fs}$, the solute concentration forming in the solid at the interface (in wt.%, rounded to 2 decimal places) is ________.",
            Cs, tol=0.04, precision=2,
            explanation=f"By Scheil's equation, $C_s^* = k C_0 (1 - f_s)^{{k-1}} = {k}({C0})(1-{fs})^{{{k-1:.2f}}} = {Cs:.2f}\\text{{ wt.\\%}}$."
        ))

    # PH-07 (NAT 2m): Avrami phase transformation kinetics
    for i in range(variants):
        t1 = 10 + (i % 4) * 5
        X1 = round(0.20 + (i % 4) * 0.08, 2)
        n = 2 if i % 2 == 0 else 3
        k = -math.log(1.0 - X1) / (t1 ** n)
        X_target = 0.80
        t2 = (-math.log(1.0 - X_target) / k) ** (1.0 / n)
        out.append(make_nat(
            f"MK-PH07-{i:02d}", "PH07", 2, S_PH, "Phase Transformations",
            f"An isothermal transformation follows the Johnson–Mehl–Avrami equation $X = 1 - \\exp(-k t^{n})$. If ${int(X1*100)}\\%$ of the transformation completes in ${t1}\\text{{ s}}$, the time required (in s, rounded to 1 decimal place) for $80\\%$ completion at the same temperature is ________.",
            t2, tol=0.4, precision=1,
            explanation=f"$k = -\\ln(1-{X1})/{t1}^{n} = {k:.3e}\\text{{ s}}^{{-{n}}}$. For $X = 0.80$, $t = (-\\ln(0.20)/k)^{{1/{n}}} = {t2:.1f}\\text{{ s}}$."
        ))

    # PH-08 (NAT 1m): Normal grain growth kinetics d^2 - d0^2 = K t
    for i in range(variants):
        d0 = 15 + (i % 4) * 5  # microns
        d1 = d0 + 25 + (i % 3) * 10
        t1 = 20 + (i % 4) * 10  # minutes
        K = (d1 ** 2 - d0 ** 2) / t1
        t2 = 60 + (i % 4) * 20
        d2 = math.sqrt(d0 ** 2 + K * t2)
        out.append(make_nat(
            f"MK-PH08-{i:02d}", "PH08", 1, S_PH, "Heat Treatment",
            f"During isothermal annealing of a single-phase alloy with initial grain diameter $d_0 = {d0}\\,\\mu\\text{{m}}$, the grain size grows to ${d1}\\,\\mu\\text{{m}}$ in ${t1}\\text{{ min}}$. Assuming parabolic grain growth ($d^2 - d_0^2 = Kt$), the grain diameter after ${t2}\\text{{ min}}$ (in $\\mu\\text{{m}}$, rounded to 1 decimal place) is ________.",
            d2, tol=0.3, precision=1,
            explanation=f"$K = ({d1}^2 - {d0}^2)/{t1} = {K:.2f}\\,\\mu\\text{{m}}^2/\\text{{min}}$. At $t={t2}\\text{{ min}}$, $d = \\sqrt{{{d0}^2 + {K:.2f}({t2})}} = {d2:.1f}\\,\\mu\\text{{m}}$."
        ))

    # PH-09 (NAT 1m): Dislocation Burgers vector magnitude in FCC / BCC
    for i in range(variants):
        is_fcc = (i % 2 == 0)
        a = round(0.352 + (i % 6) * 0.018, 3)  # nm
        b = a / math.sqrt(2.0) if is_fcc else a * math.sqrt(3.0) / 2.0
        struct = "FCC" if is_fcc else "BCC"
        slip = "\\frac{a}{2}\\langle 110\\rangle" if is_fcc else "\\frac{a}{2}\\langle 111\\rangle"
        out.append(make_nat(
            f"MK-PH09-{i:02d}", "PH09", 1, S_PH, "Crystal Defects",
            f"For a {struct} metal with lattice parameter $a = {a}\\text{{ nm}}$, the magnitude of the primary Burgers vector $|\\mathbf{{b}}|$ (in nm, rounded to 3 decimal places) is ________.",
            b, tol=0.005, precision=3,
            explanation=f"In {struct}, the primary Burgers vector is ${slip}$, giving $|\\mathbf{{b}}| = {b:.3f}\\text{{ nm}}$."
        ))

    # PH-10 (MCQ 1m): Gibbs Phase Rule at constant pressure
    for i in range(variants):
        C = 2 + (i % 2)
        P = 1 + (i % 3)
        F = C - P + 1  # condensed system (1 atm)
        out.append(make_num_mcq(
            f"MK-PH10-{i:02d}", "PH10", 1, S_PH, "Phase Diagrams",
            f"According to the condensed Gibbs phase rule (at fixed pressure of $1\\text{{ atm}}$), the number of degrees of freedom $F$ for a {C}-component alloy system containing {P} equilibrium phase(s) is:",
            F, [F + 1, max(0, F - 1), C + P], lambda x: f"{int(round(x))}",
            f"At fixed pressure, $F = C - P + 1 = {C} - {P} + 1 = {F}$.",
            rng
        ))

    # PH-11 (MCQ 2m): Binary eutectic mass fraction of total alpha at eutectic T
    for i in range(variants):
        c_alpha = 10 + (i % 3) * 2
        c_beta = 90 - (i % 3) * 2
        c0 = 25 + (i % 5) * 6
        w_alpha = ((c_beta - c0) / (c_beta - c_alpha)) * 100.0
        out.append(make_num_mcq(
            f"MK-PH11-{i:02d}", "PH11", 2, S_PH, "Phase Diagrams",
            f"In a binary eutectic system $A$–$B$, maximum solid solubility at the eutectic temperature is ${c_alpha}\\text{{ wt.\\% B}}$ in $\\alpha$ and ${c_beta}\\text{{ wt.\\% B}}$ in $\\beta$ ($100-{c_beta}$ wt.% A). For an alloy of composition ${c0}\\text{{ wt.\\% B}}$ just below the eutectic temperature, the total weight fraction of $\\alpha$ phase is closest to:",
            w_alpha,
            [100.0 - w_alpha, (c0 - c_alpha) / (c_beta - c_alpha) * 100.0, w_alpha * 0.5],
            lambda x: f"{x:.1f}%",
            f"Lever rule: $W_\\alpha = \\frac{{{c_beta} - {c0}}}{{{c_beta} - {c_alpha}}} \\times 100 = {w_alpha:.1f}\\%$.",
            rng
        ))

    # PH-12 (MCQ 1m): Dislocation elastic strain energy per unit length
    for i in range(variants):
        G_gpa = 30 + (i % 5) * 10
        b_nm = round(0.25 + (i % 4) * 0.02, 2)
        U_nJ_m = 0.5 * (G_gpa * 1e9) * ((b_nm * 1e-9) ** 2) * 1e9
        out.append(make_num_mcq(
            f"MK-PH12-{i:02d}", "PH12", 1, S_PH, "Crystal Defects",
            f"Using the approximate dislocation line energy $U \\approx \\frac{{1}}{{2}} G b^2$, for a metal with shear modulus $G = {G_gpa}\\text{{ GPa}}$ and Burgers vector $b = {b_nm}\\text{{ nm}}$, $U$ is closest to:",
            U_nJ_m, [U_nJ_m * 2.0, U_nJ_m * 0.5, U_nJ_m * 10.0],
            lambda x: f"{x:.2f} nJ/m",
            f"$U \\approx 0.5 \\times ({G_gpa}\\times 10^9) \\times ({b_nm}\\times 10^{{-9}})^2 = {U_nJ_m:.2f}\\times 10^{{-9}}\\text{{ J/m}} = {U_nJ_m:.2f}\\text{{ nJ/m}}$.",
            rng
        ))

    # PH-13 (MSQ 2m): Parametric XRD selection rules MSQ
    for i in range(variants):
        is_fcc = (i % 2 == 0)
        struct = "FCC" if is_fcc else "BCC"
        stmts = [
            ("$(111)$ reflection is allowed.", is_fcc),
            ("$(110)$ reflection is allowed.", not is_fcc),
            ("$(200)$ reflection is allowed.", True),
            ("$(210)$ reflection is allowed.", False),
        ]
        out.append(make_msq(
            f"MK-PH13-{i:02d}", "PH13", 2, S_PH, "X-ray Diffraction",
            f"Consider X-ray diffraction from a single-phase {struct} metallic crystal (case {i+1}). Which of the following diffraction peak(s) WILL appear according to cubic structure factor selection rules?",
            stmts,
            f"For {struct}, {'all indices h, k, l must be unmixed (all odd or all even)' if is_fcc else 'h+k+l must be even'}. $(200)$ satisfies both, $(210)$ satisfies neither.",
            rng
        ))

    # PH-14 (MSQ 1m): Parametric Fe-Fe3C steel classification MSQ
    for i in range(variants):
        c0 = round(0.35 + (i % 4) * 0.30, 2)  # 0.35, 0.65, 0.95, 1.25
        is_hypo = c0 < 0.76
        is_hyper = c0 > 0.76
        stmts = [
            ("It is classified as a hypoeutectoid steel ($C < 0.76\\text{ wt.\\%}$).", is_hypo),
            ("On slow cooling from austenite, proeutectoid $\\alpha$-ferrite precipitates along prior austenite grain boundaries.", is_hypo),
            ("On slow cooling from austenite, proeutectoid cementite ($\\text{Fe}_3\\text{C}$) precipitates along prior austenite grain boundaries.", is_hyper),
            ("Its room-temperature equilibrium microstructure contains pearlite.", True),
        ]
        out.append(make_msq(
            f"MK-PH14-{i:02d}", "PH14", 1, S_PH, "Phase Diagrams",
            f"A plain carbon steel containing ${c0}\\text{{ wt.\\% C}}$ is cooled slowly from the $\\gamma$-austenite region ($1000^\\circ\\text{{C}}$) to room temperature. Identify the CORRECT statement(s):",
            stmts,
            f"At ${c0}\\text{{ wt.\\% C}}$, the steel is {'hypoeutectoid' if is_hypo else 'hypereutectoid'} relative to $0.76\\text{{ wt.\\% C}}$, forming proeutectoid {'ferrite' if is_hypo else 'cementite'} plus pearlite.",
            rng
        ))

    # =========================================================================
    # SUBJECT 3: MECHANICAL METALLURGY
    # =========================================================================
    S_ME = "Mechanical Metallurgy"

    # ME-01 (NAT 1m): True stress from engineering stress & strain
    for i in range(variants):
        sig_e = 300 + (i % 6) * 40
        eps_e = round(0.10 + (i % 5) * 0.04, 2)
        sig_t = sig_e * (1.0 + eps_e)
        out.append(make_nat(
            f"MK-ME01-{i:02d}", "ME01", 1, S_ME, "Plastic Deformation",
            f"A tensile specimen experiences an engineering stress of ${sig_e}\\text{{ MPa}}$ at a uniform engineering strain of ${eps_e}$. Assuming constant volume, the corresponding true stress (in MPa, rounded to 1 decimal place) is ________.",
            sig_t, tol=0.5, precision=1,
            explanation=f"$\\sigma_T = \\sigma_E(1 + \\varepsilon_E) = {sig_e}(1 + {eps_e}) = {sig_t:.1f}\\text{{ MPa}}$."
        ))

    # ME-02 (NAT 2m): Hollomon strain hardening UTS calculation
    for i in range(variants):
        K = 700 + (i % 5) * 100
        n = round(0.18 + (i % 5) * 0.03, 2)
        true_uts = K * (n ** n)
        eng_uts = true_uts / math.exp(n)
        out.append(make_nat(
            f"MK-ME02-{i:02d}", "ME02", 2, S_ME, "Plastic Deformation",
            f"A ductile alloy obeys Hollomon's flow curve $\\sigma_T = {K}\\,\\varepsilon_T^{{{n}}}\\text{{ MPa}}$. Using Considère's necking criterion ($\\varepsilon_{{Tu}} = n$), the Ultimate Tensile Strength (engineering UTS in MPa, rounded to 1 decimal place) is ________.",
            eng_uts, tol=1.5, precision=1,
            explanation=f"At necking, $\\varepsilon_T = n = {n}$, so $\\sigma_{{Tu}} = {K}({n})^{{{n}}} = {true_uts:.2f}\\text{{ MPa}}$. Engineering UTS $= \\sigma_{{Tu}}/e^n = {eng_uts:.1f}\\text{{ MPa}}$."
        ))

    # ME-03 (NAT 2m): Hall-Petch grain size strengthening
    for i in range(variants):
        s0 = 80 + (i % 4) * 20
        ky = round(0.40 + (i % 5) * 0.08, 2)
        d_um = [4, 9, 16, 25, 36, 49, 64][i % 7]
        sy = s0 + ky / math.sqrt(d_um * 1e-6)
        out.append(make_nat(
            f"MK-ME03-{i:02d}", "ME03", 2, S_ME, "Strengthening Mechanisms",
            f"A polycrystalline alloy has lattice friction stress $\\sigma_0 = {s0}\\text{{ MPa}}$ and Hall–Petch slope $k_y = {ky}\\text{{ MPa}}\\cdot\\text{{m}}^{{1/2}}$. For an average grain diameter of $d = {d_um}\\,\\mu\\text{{m}}$, the predicted yield strength (in MPa, rounded to 1 decimal place) is ________.",
            sy, tol=1.0, precision=1,
            explanation=f"$\\sigma_y = \\sigma_0 + k_y d^{{-1/2}} = {s0} + {ky}/\\sqrt{{{d_um}\\times 10^{{-6}}}} = {sy:.1f}\\text{{ MPa}}$."
        ))

    # ME-04 (NAT 1m): Schmid's law CRSS
    for i in range(variants):
        phi = 30 + (i % 3) * 15
        lam = 45 + (i % 2) * 15
        sig_y = round(2.0 + (i % 6) * 0.6, 1)
        tau = sig_y * math.cos(math.radians(phi)) * math.cos(math.radians(lam))
        out.append(make_nat(
            f"MK-ME04-{i:02d}", "ME04", 1, S_ME, "Plastic Deformation",
            f"A metallic single crystal yields under an applied axial tensile stress of ${sig_y}\\text{{ MPa}}$ when the slip plane normal makes ${phi}^\\circ$ and the slip direction makes ${lam}^\\circ$ with the tensile axis. The critical resolved shear stress (in MPa, rounded to 3 decimal places) is ________.",
            tau, tol=0.02, precision=3,
            explanation=f"$\\tau_{{\\text{{CRSS}}}} = \\sigma_y \\cos\\phi\\cos\\lambda = {sig_y}\\cos({phi}^\\circ)\\cos({lam}^\\circ) = {tau:.3f}\\text{{ MPa}}$."
        ))

    # ME-05 (NAT 2m): Fracture mechanics critical surface/internal crack length
    for i in range(variants):
        Kic = 40 + (i % 5) * 10  # MPa.m^(1/2)
        sig = 250 + (i % 4) * 50 # MPa
        Y = 1.12 if i % 2 == 0 else 1.0
        a_mm = ((Kic / (Y * sig)) ** 2 / math.pi) * 1000.0
        crack_desc = "edge crack ($Y = 1.12$)" if Y == 1.12 else "central internal half-crack ($Y = 1.0$)"
        out.append(make_nat(
            f"MK-ME05-{i:02d}", "ME05", 2, S_ME, "Fracture Mechanics",
            f"A high-strength steel component with plane-strain fracture toughness $K_{{IC}} = {Kic}\\text{{ MPa}}\\cdot\\text{{m}}^{{1/2}}$ sustains a design tensile stress of ${sig}\\text{{ MPa}}$. Assuming a {crack_desc}, the critical crack size $a_c$ (in mm, rounded to 2 decimal places) is ________.",
            a_mm, tol=0.15, precision=2,
            explanation=f"From $K_{{IC}} = Y\\sigma\\sqrt{{\\pi a_c}}$, $a_c = \\frac{{1}}{{\\pi}}\\left(\\frac{{K_{{IC}}}}{{Y\\sigma}}\\right)^2 = {a_mm:.2f}\\text{{ mm}}$."
        ))

    # ME-06 (NAT 2m): Paris Law Fatigue Crack Growth Integration (m = 4)
    for i in range(variants):
        C = 2.0e-12
        m = 4
        dsigma = 140 + (i % 4) * 20  # MPa
        ai_mm = round(1.0 + (i % 3) * 0.5, 1)
        af_mm = round(ai_mm + 4.0 + (i % 3) * 2.0, 1)
        ai = ai_mm * 1e-3
        af = af_mm * 1e-3
        # da/dN = C * (dsigma * sqrt(pi * a))^4 = C * dsigma^4 * pi^2 * a^2
        # N = (1/ai - 1/af) / (C * dsigma^4 * pi^2)
        denom = C * (dsigma ** 4) * (math.pi ** 2)
        Nf_thousands = ((1.0 / ai - 1.0 / af) / denom) / 1000.0
        out.append(make_nat(
            f"MK-ME06-{i:02d}", "ME06", 2, S_ME, "Fatigue",
            f"Fatigue crack growth in a wide plate ($Y = 1.0$) obeys $da/dN = 2.0\\times 10^{{-12}} (\\Delta K)^4$ (with $da/dN$ in m/cycle and $\\Delta K$ in $\\text{{MPa}}\\cdot\\text{{m}}^{{1/2}}$). Under constant cyclic stress range $\\Delta\\sigma = {dsigma}\\text{{ MPa}}$, the number of cycles (in thousands, i.e. $\\times 10^3$ cycles, rounded to 1 decimal place) for a central half-crack to grow from $a_i = {ai_mm}\\text{{ mm}}$ to $a_f = {af_mm}\\text{{ mm}}$ is ________.",
            Nf_thousands, tol=max(1.0, round(Nf_thousands * 0.02, 1)), precision=1,
            explanation=f"$N_f = \\int_{{a_i}}^{{a_f}} \\frac{{da}}{{C(\\Delta\\sigma\\sqrt{{\\pi a}})^4}} = \\frac{{1}}{{C\\Delta\\sigma^4\\pi^2}}\\left(\\frac{{1}}{{a_i}}-\\frac{{1}}{{a_f}}\\right) = {Nf_thousands:.1f}\\times 10^3\\text{{ cycles}}$."
        ))

    # ME-07 (NAT 2m): Larson-Miller Creep Rupture Time (hours)
    for i in range(variants):
        T1 = 873 + (i % 4) * 25
        t1 = 1000
        C_lmp = 20
        T2 = T1 + 50
        lmp = T1 * (C_lmp + math.log10(t1))
        log_t2 = (lmp / T2) - C_lmp
        t2 = 10 ** log_t2
        out.append(make_nat(
            f"MK-ME07-{i:02d}", "ME07", 2, S_ME, "Creep",
            f"Under constant stress, a superalloy exhibits a creep rupture life of ${t1}\\text{{ hours}}$ at ${T1}\\text{{ K}}$. Using the Larson–Miller parameter $\\text{{LMP}} = T(20 + \\log_{{10}} t_r)$, the predicted rupture life (in hours, rounded to 1 decimal place) at the same stress and ${T2}\\text{{ K}}$ is ________.",
            t2, tol=max(0.5, round(t2 * 0.03, 1)), precision=1,
            explanation=f"$\\text{{LMP}} = {T1}(20 + \\log_{{10}} {t1}) = {lmp:.0f}$. Then $\\log_{{10}} t_{{r2}} = {lmp:.0f}/{T2} - 20 = {log_t2:.4f}$, giving $t_{{r2}} = {t2:.1f}\\text{{ hours}}$."
        ))

    # ME-08 (NAT 1m): Orowan precipitate bowing stress
    for i in range(variants):
        G_gpa = 28 + (i % 5) * 6
        b_nm = 0.28
        L_nm = 40 + i * 5
        dtau_mpa = (G_gpa * 1e9 * (b_nm * 1e-9) / (L_nm * 1e-9)) / 1e6
        out.append(make_nat(
            f"MK-ME08-{i:02d}", "ME08", 1, S_ME, "Strengthening Mechanisms",
            f"An age-hardened alloy ($G = {G_gpa}\\text{{ GPa}}$, $b = {b_nm}\\text{{ nm}}$) contains non-deformable precipitates spaced at $L = {L_nm}\\text{{ nm}}$. Using $\\Delta\\tau = Gb/L$, the Orowan strengthening increment (in MPa, rounded to 1 decimal place) is ________.",
            dtau_mpa, tol=0.5, precision=1,
            explanation=f"$\\Delta\\tau = \\frac{{({G_gpa}\\times 10^3\\text{{ MPa}})({b_nm}\\text{{ nm}})}}{{{L_nm}\\text{{ nm}}}} = {dtau_mpa:.1f}\\text{{ MPa}}$."
        ))

    # ME-09 (NAT 2m): Mohr's Circle principal stress & maximum shear
    for i in range(variants):
        sx = 80 + (i % 5) * 20
        sy = -20 + (i % 4) * 15
        txy = 30 + (i % 4) * 10
        avg = 0.5 * (sx + sy)
        rad = math.sqrt((0.5 * (sx - sy)) ** 2 + txy ** 2)
        s1 = avg + rad
        out.append(make_nat(
            f"MK-ME09-{i:02d}", "ME09", 2, S_ME, "Mechanical Testing",
            f"At a point in a stressed component, $\\sigma_x = {sx}\\text{{ MPa}}$, $\\sigma_y = {sy}\\text{{ MPa}}$, and $\\tau_{{xy}} = {txy}\\text{{ MPa}}$. The maximum principal stress $\\sigma_1$ (in MPa, rounded to 1 decimal place) is ________.",
            s1, tol=0.3, precision=1,
            explanation=f"$\\sigma_1 = \\frac{{\\sigma_x+\\sigma_y}}{{2}} + \\sqrt{{\\left(\\frac{{\\sigma_x-\\sigma_y}}{{2}}\\right)^2 + \\tau_{{xy}}^2}} = {avg:.1f} + {rad:.2f} = {s1:.1f}\\text{{ MPa}}$."
        ))

    # ME-10 (MCQ 1m): Percentage Cold Work
    for i in range(variants):
        d0 = 10 + (i % 4) * 2
        df = round(d0 * (0.65 + (i % 4) * 0.05), 2)
        cw = (1.0 - (df / d0) ** 2) * 100.0
        out.append(make_num_mcq(
            f"MK-ME10-{i:02d}", "ME10", 1, S_ME, "Plastic Deformation",
            f"A cylindrical copper rod of initial diameter ${d0}\\text{{ mm}}$ is cold-drawn to a final diameter of ${df}\\text{{ mm}}$. The percentage cold work is:",
            cw, [((d0 - df) / d0) * 100.0, cw * 0.5, 100.0 - cw],
            lambda x: f"{x:.1f}%",
            f"$\\%CW = \\left(1 - (d_f/d_0)^2\\right)\\times 100 = \\left(1 - ({df}/{d0})^2\\right)\\times 100 = {cw:.1f}\\%$.",
            rng
        ))

    # ME-11 (MCQ 2m): Unidirectional fiber composite longitudinal modulus
    for i in range(variants):
        Ef = 220 + (i % 4) * 40  # GPa
        Em = 70
        vf = round(0.30 + (i % 5) * 0.08, 2)
        Ec = Ef * vf + Em * (1.0 - vf)
        Et = (Ef * Em) / (vf * Em + (1.0 - vf) * Ef)
        out.append(make_num_mcq(
            f"MK-ME11-{i:02d}", "ME11", 2, S_ME, "Elasticity",
            f"A unidirectional continuous-fiber metal matrix composite contains ${int(vf*100)}\\%$ volume fraction of fibers ($E_f = {Ef}\\text{{ GPa}}$) in an aluminium matrix ($E_m = {Em}\\text{{ GPa}}$). Under iso-strain longitudinal loading, the composite Young's modulus is:",
            Ec, [Et, 0.5 * (Ef + Em), Ec * 0.8],
            lambda x: f"{x:.1f} GPa",
            f"Rule of mixtures (iso-strain): $E_c = E_f V_f + E_m(1-V_f) = {Ef}({vf}) + {Em}({1-vf:.2f}) = {Ec:.1f}\\text{{ GPa}}$.",
            rng
        ))

    # ME-12 (MCQ 2m): Vickers hardness calculation
    for i in range(variants):
        P_kgf = 10 + (i % 4) * 5
        d_mm = round(0.25 + (i % 5) * 0.04, 2)
        hv = 1.8544 * P_kgf / (d_mm ** 2)
        out.append(make_num_mcq(
            f"MK-ME12-{i:02d}", "ME12", 2, S_ME, "Mechanical Testing",
            f"In a Vickers microhardness test using a load of ${P_kgf}\\text{{ kgf}}$, the mean diagonal length of the square indentation is ${d_mm}\\text{{ mm}}$. The Vickers hardness number (HV) is closest to:",
            hv, [P_kgf / (d_mm ** 2), hv * 0.5, hv * 1.4],
            lambda x: f"{x:.0f} HV",
            f"$\\text{{HV}} = \\frac{{1.8544\\,P}}{{d^2}} = \\frac{{1.8544\\times {P_kgf}}}{{{d_mm}^2}} = {hv:.0f}\\text{{ HV}}$.",
            rng
        ))

    # ME-13 (MSQ 2m): Parametric Yielding Criteria (Tresca vs Von Mises)
    for i in range(variants):
        sy = 250 + (i % 3) * 50
        s1 = 180 + (i % 4) * 40
        s2 = 60 + (i % 3) * 30
        s3 = 0
        tresca_eq = abs(s1 - s3)
        vm_eq = math.sqrt(0.5 * ((s1 - s2)**2 + (s2 - s3)**2 + (s3 - s1)**2))
        yield_tresca = tresca_eq >= sy
        yield_vm = vm_eq >= sy
        stmts = [
            (f"The Von Mises effective stress is approximately ${vm_eq:.1f}\\text{{ MPa}}$.", True),
            ("The material yields according to the Tresca maximum shear stress criterion.", yield_tresca),
            ("The material yields according to the Von Mises distortion energy criterion.", yield_vm),
            ("Under pure hydrostatic stress ($\\sigma_1 = \\sigma_2 = \\sigma_3$), both Tresca and Von Mises predict immediate yielding.", False),
        ]
        out.append(make_msq(
            f"MK-ME13-{i:02d}", "ME13", 2, S_ME, "Plastic Deformation",
            f"An isotropic ductile alloy with uniaxial yield strength $\\sigma_y = {sy}\\text{{ MPa}}$ is subjected to principal stresses $\\sigma_1 = {s1}\\text{{ MPa}}, \\sigma_2 = {s2}\\text{{ MPa}}, \\sigma_3 = 0$. Which statement(s) is/are CORRECT?",
            stmts,
            f"$\\sigma_{{\\text{{VM}}}} = \\sqrt{{\\sigma_1^2 - \\sigma_1\\sigma_2 + \\sigma_2^2}} = {vm_eq:.1f}\\text{{ MPa}}$ and $\\sigma_{{\\text{{Tresca}}}} = \\sigma_1 - \\sigma_3 = {tresca_eq}\\text{{ MPa}}$, compared against $\\sigma_y = {sy}\\text{{ MPa}}$.",
            rng
        ))

    # ME-14 (MSQ 1m): Parametric Stress-Strain Curve properties
    for i in range(variants):
        E = 200 if i % 2 == 0 else 70
        metal = "steel" if E == 200 else "aluminium alloy"
        d = 12.0
        A = math.pi * (d / 2.0) ** 2
        F_N = 11300
        stress = F_N / A
        strain_pct = (stress / E / 1000.0) * 100.0
        stmts = [
            (f"Young's modulus of {metal} is approximately ${E}\\text{{ GPa}}$.", True),
            (f"The engineering axial stress at $11.3\\text{{ kN}}$ load on a $12\\text{{ mm}}$ diameter bar is approximately ${stress:.1f}\\text{{ MPa}}$.", True),
            ("Poisson's ratio for an incompressible plastic deformation is $0.5$.", True),
            ("Resilience is the total area under the stress–strain curve up to fracture.", False),
        ]
        out.append(make_msq(
            f"MK-ME14-{i:02d}", "ME14", 1, S_ME, "Mechanical Testing",
            f"A cylindrical {metal} rod ($E = {E}\\text{{ GPa}}$, $d = 12\\text{{ mm}}$) is tested elastically under $11.3\\text{{ kN}}$ axial tension (sample {i+1}). Identify the CORRECT statement(s):",
            stmts,
            f"$\\sigma = F/A = {stress:.1f}\\text{{ MPa}}$ (elastic strain ${strain_pct:.3f}\\%$). Plastic constant volume implies $\\nu_p = 0.5$; total area to fracture is toughness, whereas area to yield is modulus of resilience.",
            rng
        ))

    return out
