"""Verified GATE MT parametric templates:
4. Extractive Metallurgy
5. Manufacturing Processes
6. Engineering Mathematics
7. General Aptitude
"""

from __future__ import annotations

import math
import random
from helpers import make_mcq, make_msq, make_nat, make_num_mcq

FARADAY = 96485.0
R_GAS = 8.314


def build_ext_mfg_math_ga(rng: random.Random, variants: int = 16) -> list[dict]:
    out: list[dict] = []

    # =========================================================================
    # SUBJECT 4: EXTRACTIVE METALLURGY
    # =========================================================================
    S_EX = "Extractive Metallurgy"

    # EX-01 (NAT 2m): Faraday's law electrorefining / electrowinning mass (kg)
    for i in range(variants):
        M = 63.55 if i % 2 == 0 else 65.38
        metal = "copper" if i % 2 == 0 else "zinc"
        n = 2
        I = 5000 + (i % 6) * 1000  # A
        hours = 8 + (i % 4) * 2
        eff = round(0.85 + (i % 4) * 0.03, 2)
        mass_kg = (eff * I * (hours * 3600.0) * M / (n * FARADAY)) / 1000.0
        out.append(make_nat(
            f"MK-EX01-{i:02d}", "EX01", 2, S_EX, "Electrometallurgy",
            f"In an aqueous electrowinning cell depositing divalent {metal} ($M^{{2+}} + 2e^- \\to M$, atomic weight $= {M}\\text{{ g/mol}}$), a steady current of ${I}\\text{{ A}}$ is passed for ${hours}\\text{{ hours}}$ at a cathode current efficiency of ${int(round(eff*100))}\\%$. Taking Faraday's constant $F = 96485\\text{{ C/mol}}$, the mass of {metal} deposited (in kg, rounded to 2 decimal places) is ________.",
            mass_kg, tol=0.25, precision=2,
            explanation=f"$m = \\eta \\frac{{M I t}}{{n F}} = {eff} \\times \\frac{{{M}\\times {I}\\times ({hours}\\times 3600)}}{{2\\times 96485 \\times 1000}} = {mass_kg:.2f}\\text{{ kg}}$."
        ))

    # EX-02 (NAT 2m): Bond's Law grinding specific energy (kWh/tonne)
    for i in range(variants):
        Wi = round(11.0 + (i % 5) * 1.5, 1)  # kWh/t
        F80 = 10000 + (i % 4) * 5000        # microns
        P80 = 100 + (i % 4) * 50            # microns
        W = 10.0 * Wi * (1.0 / math.sqrt(P80) - 1.0 / math.sqrt(F80))
        out.append(make_nat(
            f"MK-EX02-{i:02d}", "EX02", 2, S_EX, "Mineral Processing",
            f"An iron ore with Bond work index $W_i = {Wi}\\text{{ kWh/tonne}}$ is ground in a ball mill from a feed $80\\%$ passing size $F_{{80}} = {F80}\\,\\mu\\text{{m}}$ to a product $80\\%$ passing size $P_{{80}} = {P80}\\,\\mu\\text{{m}}$. The specific energy required (in kWh/tonne, rounded to 2 decimal places) is ________.",
            W, tol=0.15, precision=2,
            explanation=f"$W = 10 W_i \\left(\\frac{{1}}{{\\sqrt{{P_{{80}}}}}} - \\frac{{1}}{{\\sqrt{{F_{{80}}}}}}\\right) = 10({Wi})\\left(\\frac{{1}}{{\\sqrt{{{P80}}}}} - \\frac{{1}}{{\\sqrt{{{F80}}}}}\\right) = {W:.2f}\\text{{ kWh/t}}$."
        ))

    # EX-03 (NAT 2m): Blast furnace lime/limestone flux addition for target basicity
    for i in range(variants):
        ore_sio2_pct = round(4.0 + (i % 4) * 1.0, 1)  # per 1000 kg ore
        coke_ash_sio2_kg = 25 + (i % 4) * 5           # kg SiO2 from coke
        basicity = round(1.1 + (i % 3) * 0.1, 1)      # CaO / SiO2
        total_sio2 = (ore_sio2_pct / 100.0) * 1000.0 + coke_ash_sio2_kg
        cao_needed = basicity * total_sio2
        # Pure CaCO3 -> CaO + CO2 (56/100)
        caco3_kg = cao_needed * (100.0 / 56.0)
        out.append(make_nat(
            f"MK-EX03-{i:02d}", "EX03", 2, S_EX, "Ironmaking",
            f"A blast furnace processes $1000\\text{{ kg}}$ of iron ore containing ${ore_sio2_pct}\\%\\text{{ SiO}}_2$ and consumes coke contributing an additional ${coke_ash_sio2_kg}\\text{{ kg}}$ of $\\text{{SiO}}_2$. Assuming no $\\text{{SiO}}_2$ reduction to Si and negligible CaO in ore/coke, the mass of pure limestone ($\\text{{CaCO}}_3$, molar mass $100\\text{{ g/mol}}$, yielding $\\text{{CaO}} = 56\\text{{ g/mol}}$) needed (in kg, rounded to 1 decimal place) to maintain a slag basicity $\\text{{CaO}}/\\text{{SiO}}_2 = {basicity}$ is ________.",
            caco3_kg, tol=0.8, precision=1,
            explanation=f"Total $\\text{{SiO}}_2 = {total_sio2:.1f}\\text{{ kg}}$. Required $\\text{{CaO}} = {basicity}\\times {total_sio2:.1f} = {cao_needed:.1f}\\text{{ kg}}$. Thus $\\text{{CaCO}}_3 = {cao_needed:.1f}\\times (100/56) = {caco3_kg:.1f}\\text{{ kg}}$."
        ))

    # EX-04 (NAT 1m): Mineral processing metallurgical recovery %
    for i in range(variants):
        F_t = 100.0
        f_pct = round(1.2 + (i % 4) * 0.4, 1)
        C_t = round(4.0 + (i % 5) * 0.8, 1)
        c_pct = round(18.0 + (i % 4) * 2.0, 1)
        rec = (C_t * c_pct) / (F_t * f_pct) * 100.0
        # Ensure recovery <= 98%
        if rec > 96.0:
            c_pct = round(0.85 * (F_t * f_pct) / C_t, 1)
            rec = (C_t * c_pct) / (F_t * f_pct) * 100.0
        out.append(make_nat(
            f"MK-EX04-{i:02d}", "EX04", 1, S_EX, "Mineral Processing",
            f"A flotation plant treats $100\\text{{ tonnes/h}}$ of copper ore assaying ${f_pct}\\%\\text{{ Cu}}$ and yields ${C_t}\\text{{ tonnes/h}}$ of concentrate grading ${c_pct}\\%\\text{{ Cu}}$. The copper recovery (in %, rounded to 1 decimal place) is ________.",
            rec, tol=0.4, precision=1,
            explanation=f"$R = \\frac{{C c}}{{F f}} \\times 100 = \\frac{{{C_t}\\times {c_pct}}}{{100\\times {f_pct}}}\\times 100 = {rec:.1f}\\%$."
        ))

    # EX-05 (NAT 2m): Hematite (Fe2O3) stoichiometric Fe & oxygen balance
    for i in range(variants):
        fe2o3_pct = 80 + (i % 5) * 3
        ore_kg = 1000
        # Fe2O3 = 2*55.85 + 3*16 = 159.7 g/mol; Fe = 111.7 g/mol
        fe2o3_kg = ore_kg * (fe2o3_pct / 100.0)
        fe_kg = fe2o3_kg * (111.7 / 159.7)
        # Carbon stoichiometric for Fe2O3 + 3C -> 2Fe + 3CO (3*12 = 36 g C per 159.7 g Fe2O3)
        c_kg = fe2o3_kg * (36.0 / 159.7)
        out.append(make_nat(
            f"MK-EX05-{i:02d}", "EX05", 2, S_EX, "Ironmaking",
            f"Assuming complete reduction of $\\text{{Fe}}_2\\text{{O}}_3$ via $\\text{{Fe}}_2\\text{{O}}_3 + 3\\text{{C}} \\to 2\\text{{Fe}} + 3\\text{{CO}}$, $1000\\text{{ kg}}$ of ore containing ${fe2o3_pct}\\%\\text{{ Fe}}_2\\text{{O}}_3$ (molar mass $159.7\\text{{ g/mol}}$) requires a minimum stoichiometric carbon mass (in kg, rounded to 1 decimal place; atomic weight of $\\text{{C}} = 12\\text{{ g/mol}}$) of ________.",
            c_kg, tol=0.8, precision=1,
            explanation=f"$\\text{{Fe}}_2\\text{{O}}_3 = {fe2o3_kg:.1f}\\text{{ kg}}$. Moles of $\\text{{Fe}}_2\\text{{O}}_3 = {fe2o3_kg*1000/159.7:.1f}\\text{{ mol}}$. Carbon required $= 3 \\times (12/159.7)\\times {fe2o3_kg:.1f} = {c_kg:.1f}\\text{{ kg}}$."
        ))

    # EX-06 (NAT 2m): Nernst equation half-cell potential (V)
    for i in range(variants):
        E0 = round(0.34 if i % 2 == 0 else -0.76, 2)
        ion = "\\text{Cu}^{2+}" if E0 > 0 else "\\text{Zn}^{2+}"
        conc = [0.001, 0.01, 0.05, 0.1, 0.2][i % 5]
        T = 298
        n = 2
        E = E0 + (R_GAS * T / (n * FARADAY)) * math.log(conc)
        out.append(make_nat(
            f"MK-EX06-{i:02d}", "EX06", 2, S_EX, "Electrometallurgy",
            f"The standard reduction potential of ${ion}/\\text{{M}}$ at $298\\text{{ K}}$ is $E^\\circ = {E0}\\text{{ V}}$. Taking $R = 8.314\\text{{ J/(mol}}\\cdot\\text{{K)}}$ and $F = 96485\\text{{ C/mol}}$, the reversible electrode potential (in V, rounded to 3 decimal places) when the ionic activity is $a = {conc}$ is ________.",
            E, tol=0.005, precision=3,
            explanation=f"$E = E^\\circ + \\frac{{RT}}{{nF}}\\ln a = {E0} + \\frac{{8.314\\times 298}}{{2\\times 96485}}\\ln({conc}) = {E:.3f}\\text{{ V}}$."
        ))

    # EX-07 (NAT 1m): Desulfurization partition equilibrium
    for i in range(variants):
        Ls = 40 + (i % 6) * 10
        metal_t = 150
        slag_t = 12 + (i % 3) * 3
        s_init = round(0.04 + (i % 3) * 0.01, 3)
        # S_total = 150 * S_m + slag_t * (Ls * S_m) = 150 * s_init
        s_final = (metal_t * s_init) / (metal_t + slag_t * Ls)
        pct_removed = (1.0 - s_final / s_init) * 100.0
        out.append(make_nat(
            f"MK-EX07-{i:02d}", "EX07", 1, S_EX, "Steelmaking",
            f"In ladle refining of ${metal_t}\\text{{ tonnes}}$ of molten steel with ${slag_t}\\text{{ tonnes}}$ of basic synthetic slag, the equilibrium sulfur partition ratio is $L_S = (\\%\\text{{S}})_{{\\text{{slag}}}} / [\\%\\text{{S}}]_{{\\text{{metal}}}} = {Ls}$. Assuming equilibrium is reached, the percentage of sulfur removed from steel (rounded to 1 decimal place) is ________.",
            pct_removed, tol=0.4, precision=1,
            explanation=f"Mass balance: $\\%\\text{{Removed}} = \\frac{{W_{{\\text{{slag}}}} L_S}}{{W_{{\\text{{metal}}}} + W_{{\\text{{slag}}}} L_S}}\\times 100 = \\frac{{{slag_t}\\times {Ls}}}{{{metal_t} + {slag_t}\\times {Ls}}}\\times 100 = {pct_removed:.1f}\\%$."
        ))

    # EX-08 (NAT 2m): Electrowinning specific energy (kWh/tonne)
    for i in range(variants):
        V_cell = round(2.0 + (i % 5) * 0.25, 2)
        eff = round(0.85 + (i % 3) * 0.05, 2)
        M = 63.55  # Cu
        n = 2
        # Charge per tonne (1e6 g) = (1e6 / M) * n * F / eff (Coulombs)
        # Energy (J/t) = V_cell * Q -> kWh/t = J / 3.6e6
        sec_kwh_t = (V_cell * (1e6 / M) * n * FARADAY / eff) / 3.6e6
        out.append(make_nat(
            f"MK-EX08-{i:02d}", "EX08", 2, S_EX, "Electrometallurgy",
            f"A copper electrowinning cell operates at cell voltage $V = {V_cell}\\text{{ V}}$ and cathode current efficiency of ${int(round(eff*100))}\\%$. Given atomic weight of $\\text{{Cu}} = 63.55\\text{{ g/mol}}$, valency $n=2$, and $F = 96485\\text{{ C/mol}}$, the specific electrical energy consumption (in kWh per tonne of Cu, rounded to 1 decimal place) is ________.",
            sec_kwh_t, tol=8.0, precision=1,
            explanation=f"$\\text{{SEC}} = \\frac{{V\\,n\\,F\\times 10^6}}{{\\eta\\,M\\times 3.6\\times 10^6}} = \\frac{{{V_cell}\\times 2\\times 96485}}{{{eff}\\times 63.55\\times 3.6}} = {sec_kwh_t:.1f}\\text{{ kWh/tonne}}$."
        ))

    # EX-09 (NAT 1m): First-order flotation kinetics recovery (%)
    for i in range(variants):
        R_inf = 90 + (i % 3) * 3
        k = round(0.35 + (i % 4) * 0.1, 2)  # min^-1
        t = 4 + (i % 4) * 2
        R_t = R_inf * (1.0 - math.exp(-k * t))
        out.append(make_nat(
            f"MK-EX09-{i:02d}", "EX09", 1, S_EX, "Mineral Processing",
            f"Batch flotation of a sulfide ore follows first-order kinetics $R(t) = R_\\infty (1 - e^{{-kt}})$ with ultimate recovery $R_\\infty = {R_inf}\\%$ and rate constant $k = {k}\\text{{ min}}^{{-1}}$. The cumulative recovery after $t = {t}\\text{{ min}}$ (in %, rounded to 1 decimal place) is ________.",
            R_t, tol=0.3, precision=1,
            explanation=f"$R({t}) = {R_inf}(1 - e^{{-{k}\\times {t}}}) = {R_t:.1f}\\%$."
        ))

    # EX-10 (MCQ 1m): Rittinger's Law comminution energy
    for i in range(variants):
        E1 = 4.0 + (i % 4) * 1.5
        d0 = 1000
        d1 = 250 if i % 2 == 0 else 200
        d2 = 100
        # E = C * (1/dp - 1/df)
        C_rit = E1 / (1.0 / d1 - 1.0 / d0)
        E2 = C_rit * (1.0 / d2 - 1.0 / d0)
        kick_ans = E1 * math.log(d0 / d2) / math.log(d0 / d1)
        out.append(make_num_mcq(
            f"MK-EX10-{i:02d}", "EX10", 1, S_EX, "Mineral Processing",
            f"According to Rittinger's law, grinding a mineral from ${d0}\\,\\mu\\text{{m}}$ to ${d1}\\,\\mu\\text{{m}}$ requires ${E1:.1f}\\text{{ kWh/tonne}}$. The energy required to grind the same feed from ${d0}\\,\\mu\\text{{m}}$ to ${d2}\\,\\mu\\text{{m}}$ is closest to:",
            E2, [kick_ans, E1 * (d1 / d2) * 0.5, E2 * 1.4],
            lambda x: f"{x:.2f} kWh/t",
            f"By Rittinger's law $E = K_R(1/d_p - 1/d_f)$: $E_2 = {E1:.1f}\\times \\frac{{1/{d2} - 1/{d0}}}{{1/{d1} - 1/{d0}}} = {E2:.2f}\\text{{ kWh/tonne}}$.",
            rng
        ))

    # EX-11 (MCQ 2m): Vacuum decarburization (p_CO = [%C][%O]/K)
    for i in range(variants):
        # At 1873 K, [%C][%O] ~ 0.0020 * p_CO(atm)
        k_co = 0.0020
        p_atm = [0.005, 0.01, 0.02, 0.05][i % 4]
        c_wt = round(0.02 + (i % 4) * 0.01, 2)
        o_wt = (k_co * p_atm) / c_wt
        out.append(make_num_mcq(
            f"MK-EX11-{i:02d}", "EX11", 2, S_EX, "Steelmaking",
            f"At $1873\\text{{ K}}$, the carbon–oxygen equilibrium in molten steel follows $[\\%\\text{{C}}][\\%\\text{{O}}] = 0.0020\\,p_{{\\text{{CO}}}}$ (with $p_{{\\text{{CO}}}}$ in atm). During vacuum degassing at $p_{{\\text{{CO}}}} = {p_atm}\\text{{ atm}}$, if carbon is ${c_wt}\\text{{ wt.\\%}}$, the equilibrium dissolved oxygen (in ppm) is:",
            o_wt * 1e4, [o_wt * 1e3, (k_co / c_wt) * 1e4, o_wt * 1e4 * 2.5],
            lambda x: f"{x:.0f} ppm",
            f"$[\\%\\text{{O}}] = \\frac{{0.0020\\times {p_atm}}}{{{c_wt}}} = {o_wt:.6f}\\text{{ wt.\\%}} = {o_wt*1e4:.0f}\\text{{ ppm}}$.",
            rng
        ))

    # EX-12 (MSQ 2m): Parametric Iron & Steelmaking process thermodynamics
    for i in range(variants):
        is_bof = (i % 2 == 0)
        process = "LD / Basic Oxygen Furnace (BOF) steelmaking" if is_bof else "Iron blast furnace reduction"
        stmts = [
            ("Dephosphorization is favored by high slag basicity (CaO), high FeO activity, and lower bath temperature.", is_bof),
            ("Oxidation of silicon, carbon, and phosphorus is strongly exothermic and supplies process heat.", is_bof),
            ("Descending iron ore burden is reduced counter-currently by ascending CO and H2 gas.", not is_bof),
            ("Increasing top pressure increases gas residence time and lowers coke rate.", not is_bof),
        ]
        out.append(make_msq(
            f"MK-EX12-{i:02d}", "EX12", 2, S_EX, "Steelmaking" if is_bof else "Ironmaking",
            f"Consider {process} (set {i+1}). Which of the following statement(s) is/are CORRECT?",
            stmts,
            f"For {process}, {'exothermic oxidation of C, Si, P and oxidizing basic slag (high CaO + FeO, lower T) control refining' if is_bof else 'counter-current gas-solid reduction by CO/H2 and elevated top pressure govern blast furnace productivity'}.",
            rng
        ))

    # EX-13 (MSQ 1m): Parametric Hydrometallurgy / Electrometallurgy principles
    for i in range(variants):
        is_hall = (i % 2 == 0)
        topic_name = "Aluminium" if is_hall else "Zinc"
        stmts = [
            ("Molten cryolite ($\\text{Na}_3\\text{AlF}_6$) acts as solvent for alumina ($\\text{Al}_2\\text{O}_3$) in Hall–Héroult cells.", is_hall),
            ("Consumable carbon anodes react with evolved oxygen to form CO/CO2, lowering decomposition voltage.", is_hall),
            ("Zinc is electrowon from purified acidic sulfate solution using Pb–Ag anodes and Al cathodes.", not is_hall),
            ("High hydrogen overpotential on pure zinc cathodes prevents severe hydrogen evolution during Zn deposition.", not is_hall),
        ]
        out.append(make_msq(
            f"MK-EX13-{i:02d}", "EX13", 1, S_EX, "Non-Ferrous Extraction",
            f"Regarding industrial {topic_name} extraction (set {i+1}), which statement(s) is/are CORRECT?",
            stmts,
            f"Hall–Héroult Al smelting uses molten cryolite at ~960°C with carbon anodes; Zn electrowinning uses purified sulfate electrolyte where high $H_2$ overpotential on Zn allows cathodic deposition.",
            rng
        ))

    # =========================================================================
    # SUBJECT 5: MANUFACTURING PROCESSES
    # =========================================================================
    S_MF = "Manufacturing Processes"

    # MF-01 (NAT 2m): Chvorinov's rule solidification time (minutes)
    for i in range(variants):
        C_m = round(2.0 + (i % 5) * 0.5, 1)  # min/cm^2
        side = 6 + (i % 5) * 2               # cube side cm -> V/A = side / 6
        V_A = side / 6.0
        ts = C_m * (V_A ** 2)
        out.append(make_nat(
            f"MK-MF01-{i:02d}", "MF01", 2, S_MF, "Casting",
            f"A cubic metal casting of side length ${side}\\text{{ cm}}$ is poured into a sand mold having mold constant $C_m = {C_m}\\text{{ min/cm}}^2$ in Chvorinov's rule ($t_s = C_m (V/A)^2$). Its total solidification time (in minutes, rounded to 2 decimal places) is ________.",
            ts, tol=0.08, precision=2,
            explanation=f"For a cube of side $a={side}\\text{{ cm}}$, $V/A = a^3/(6a^2) = a/6 = {V_A:.3f}\\text{{ cm}}$. Thus $t_s = {C_m}\\times ({V_A:.3f})^2 = {ts:.2f}\\text{{ min}}$."
        ))

    # MF-02 (NAT 2m): Flat rolling maximum draft & bite angle (deg)
    for i in range(variants):
        mu = round(0.15 + (i % 5) * 0.03, 2)
        R = 200 + (i % 4) * 50  # mm
        dh_max = (mu ** 2) * R
        out.append(make_nat(
            f"MK-MF02-{i:02d}", "MF02", 2, S_MF, "Metal Forming",
            f"In a flat cold-rolling mill with rolls of radius $R = {R}\\text{{ mm}}$ and coefficient of friction $\\mu = {mu}$ between roll and strip, the maximum possible draft $\\Delta h_{{\\max}}$ (in mm, rounded to 2 decimal places) without skidding is ________.",
            dh_max, tol=0.1, precision=2,
            explanation=f"$\\Delta h_{{\\max}} = \\mu^2 R = ({mu})^2 \\times {R} = {dh_max:.2f}\\text{{ mm}}$."
        ))

    # MF-03 (NAT 2m): Orthogonal machining Merchant's shear angle (degrees)
    for i in range(variants):
        t0 = round(0.20 + (i % 4) * 0.05, 2)
        tc = round(0.40 + (i % 5) * 0.08, 2)
        alpha = 5 + (i % 3) * 5  # rake angle deg
        r = t0 / tc
        ar = math.radians(alpha)
        phi = math.degrees(math.atan((r * math.cos(ar)) / (1.0 - r * math.sin(ar))))
        out.append(make_nat(
            f"MK-MF03-{i:02d}", "MF03", 2, S_MF, "Machining",
            f"In orthogonal machining with a cutting tool of rake angle $\\alpha = {alpha}^\\circ$, uncut chip thickness is $t_0 = {t0}\\text{{ mm}}$ and deformed chip thickness is $t_c = {tc}\\text{{ mm}}$. The shear plane angle $\\phi$ (in degrees, rounded to 2 decimal places) is ________.",
            phi, tol=0.2, precision=2,
            explanation=f"Chip thickness ratio $r = t_0/t_c = {t0}/{tc} = {r:.4f}$. $\\tan\\phi = \\frac{{r\\cos\\alpha}}{{1 - r\\sin\\alpha}} \\implies \\phi = {phi:.2f}^\\circ$."
        ))

    # MF-04 (NAT 2m): Taylor's tool life equation
    for i in range(variants):
        V1 = 80 + (i % 4) * 20
        T1 = 40 + (i % 3) * 20
        n = 0.25 if i % 2 == 0 else 0.20
        V2 = V1 * 1.25
        # V1 * T1^n = V2 * T2^n -> T2 = T1 * (V1/V2)^(1/n)
        T2 = T1 * ((V1 / V2) ** (1.0 / n))
        out.append(make_nat(
            f"MK-MF04-{i:02d}", "MF04", 2, S_MF, "Machining",
            f"A carbide tool obeys Taylor's tool life relation $V T^{{{n}}} = C$. At cutting speed $V_1 = {V1}\\text{{ m/min}}$, tool life is $T_1 = {T1}\\text{{ min}}$. If the cutting speed is increased to $V_2 = {V2:.0f}\\text{{ m/min}}$, the new tool life $T_2$ (in min, rounded to 2 decimal places) is ________.",
            T2, tol=0.2, precision=2,
            explanation=f"$T_2 = T_1 (V_1/V_2)^{{1/n}} = {T1} ({V1}/{V2:.0f})^{{1/{n}}} = {T2:.2f}\\text{{ min}}$."
        ))

    # MF-05 (NAT 1m): Arc welding net heat input (kJ/mm)
    for i in range(variants):
        V = 22 + (i % 4) * 2
        I = 180 + (i % 5) * 20
        eta = round(0.75 + (i % 3) * 0.05, 2)
        speed_mm_s = 4 + (i % 4) * 1
        H_kj_mm = (eta * V * I / speed_mm_s) / 1000.0
        out.append(make_nat(
            f"MK-MF05-{i:02d}", "MF05", 1, S_MF, "Welding",
            f"During arc welding at $V = {V}\\text{{ V}}$, $I = {I}\\text{{ A}}$, and travel speed $v = {speed_mm_s}\\text{{ mm/s}}$ with arc thermal efficiency $\\eta = {int(round(eta*100))}\\%$, the net heat input per unit length of weld (in kJ/mm, rounded to 2 decimal places) is ________.",
            H_kj_mm, tol=0.03, precision=2,
            explanation=f"$H_{{\\text{{net}}}} = \\frac{{\\eta V I}}{{v}} = \\frac{{{eta}\\times {V}\\times {I}}}{{{speed_mm_s}\\times 1000}} = {H_kj_mm:.2f}\\text{{ kJ/mm}}$."
        ))

    # MF-06 (NAT 2m): Circular blanking punch force (kN)
    for i in range(variants):
        D = 40 + (i % 5) * 10   # mm
        t = round(2.0 + (i % 4) * 0.5, 1)  # mm
        tau_u = 280 + (i % 4) * 40         # MPa
        F_kN = (math.pi * D * t * tau_u) / 1000.0
        out.append(make_nat(
            f"MK-MF06-{i:02d}", "MF06", 2, S_MF, "Sheet Metal Forming",
            f"A circular blank of diameter $D = {D}\\text{{ mm}}$ is punched from a steel sheet of thickness $t = {t}\\text{{ mm}}$ having ultimate shear strength $\\tau_u = {tau_u}\\text{{ MPa}}$ (use $\\pi = 3.1416$). Neglecting shear on the punch/die, the required blanking force (in kN, rounded to 1 decimal place) is ________.",
            F_kN, tol=1.0, precision=1,
            explanation=f"$F = \\pi D t \\tau_u = \\pi ({D})({t})({tau_u}) / 1000 = {F_kN:.1f}\\text{{ kN}}$."
        ))

    # MF-07 (NAT 1m): Ideal wire drawing stress (MPa)
    for i in range(variants):
        s_bar = 250 + (i % 4) * 50  # MPa
        r = round(0.20 + (i % 5) * 0.05, 2)  # reduction ratio 1 - Af/A0
        sd = s_bar * math.log(1.0 / (1.0 - r))
        out.append(make_nat(
            f"MK-MF07-{i:02d}", "MF07", 1, S_MF, "Metal Forming",
            f"A wire with average flow stress $\\bar{{\\sigma}} = {s_bar}\\text{{ MPa}}$ undergoes frictionless ideal drawing with cross-sectional area reduction of ${int(round(r*100))}\\%$. The ideal drawing stress (in MPa, rounded to 1 decimal place) is ________.",
            sd, tol=0.8, precision=1,
            explanation=f"$\\sigma_d = \\bar{{\\sigma}}\\ln\\left(\\frac{{1}}{{1-r}}\\right) = {s_bar}\\ln\\left(\\frac{{1}}{{1-{r}}}\\right) = {sd:.1f}\\text{{ MPa}}$."
        ))

    # MF-08 (NAT 2m): Gating sprue bottom velocity & mold filling time
    for i in range(variants):
        h_cm = 16 + (i % 5) * 4
        A_gate_cm2 = round(1.5 + (i % 4) * 0.5, 1)
        vol_cm3 = 1800 + (i % 4) * 400
        g_cm_s2 = 981.0
        v_cm_s = math.sqrt(2.0 * g_cm_s2 * h_cm)
        Q_cm3_s = A_gate_cm2 * v_cm_s
        t_fill = vol_cm3 / Q_cm3_s
        out.append(make_nat(
            f"MK-MF08-{i:02d}", "MF08", 2, S_MF, "Casting",
            f"Molten aluminium fills a sand mold cavity of volume ${vol_cm3}\\text{{ cm}}^3$ through a bottom gate of area ${A_gate_cm2}\\text{{ cm}}^2$ located at a sprue head height of $h = {h_cm}\\text{{ cm}}$. Taking $g = 981\\text{{ cm/s}}^2$ and neglecting frictional losses, the mold filling time (in seconds, rounded to 2 decimal places) is ________.",
            t_fill, tol=0.1, precision=2,
            explanation=f"$v = \\sqrt{{2gh}} = \\sqrt{{2\\times 981\\times {h_cm}}} = {v_cm_s:.2f}\\text{{ cm/s}}$. Flow rate $Q = A v = {Q_cm3_s:.2f}\\text{{ cm}}^3/\\text{{s}}$, so $t = {vol_cm3}/{Q_cm3_s:.2f} = {t_fill:.2f}\\text{{ s}}$."
        ))

    # MF-09 (NAT 1m): Turning theoretical peak-to-valley roughness (microns)
    for i in range(variants):
        f = round(0.16 + (i % 5) * 0.04, 2)  # mm/rev
        rn = round(0.8 + (i % 3) * 0.4, 1)   # mm nose radius
        Rmax_um = ((f ** 2) / (8.0 * rn)) * 1000.0
        out.append(make_nat(
            f"MK-MF09-{i:02d}", "MF09", 1, S_MF, "Machining",
            f"In single-point turning using a tool of nose radius $r_n = {rn}\\text{{ mm}}$ at feed $f = {f}\\text{{ mm/rev}}$, the ideal maximum peak-to-valley surface roughness $R_{{\\max}} = f^2 / (8 r_n)$ (in $\\mu\\text{{m}}$, rounded to 2 decimal places) is ________.",
            Rmax_um, tol=0.08, precision=2,
            explanation=f"$R_{{\\max}} = \\frac{{{f}^2}}{{8\\times {rn}}}\\times 1000 = {Rmax_um:.2f}\\,\\mu\\text{{m}}$."
        ))

    # MF-10 (MCQ 1m): Powder metallurgy relative density & porosity %
    for i in range(variants):
        rho_th = 8.9
        rho_bulk = round(7.12 + (i % 5) * 0.25, 2)
        porosity = (1.0 - rho_bulk / rho_th) * 100.0
        out.append(make_num_mcq(
            f"MK-MF10-{i:02d}", "MF10", 1, S_MF, "Powder Metallurgy",
            f"A sintered copper compact (theoretical density of solid $\\text{{Cu}} = 8.90\\text{{ g/cm}}^3$) has a bulk density of ${rho_bulk}\\text{{ g/cm}}^3$. Its percentage porosity is closest to:",
            porosity, [(rho_bulk / rho_th) * 100.0, porosity * 0.5, porosity + 10.0],
            lambda x: f"{x:.1f}%",
            f"Porosity $= (1 - \\rho_{{\\text{{bulk}}}}/\\rho_{{\\text{{th}}}})\\times 100 = (1 - {rho_bulk}/8.90)\\times 100 = {porosity:.1f}\\%$.",
            rng
        ))

    # MF-11 (MCQ 2m): Rolling bite angle (degrees)
    for i in range(variants):
        R = 250
        dh = 4 + (i % 5) * 2
        cos_a = 1.0 - dh / (2.0 * R)
        alpha = math.degrees(math.acos(cos_a))
        out.append(make_num_mcq(
            f"MK-MF11-{i:02d}", "MF11", 2, S_MF, "Metal Forming",
            f"A plate undergoes a thickness reduction (draft) of $\\Delta h = {dh}\\text{{ mm}}$ in a rolling mill with roll radius $R = {R}\\text{{ mm}}$. The angle of bite $\\alpha$ is closest to:",
            alpha, [alpha * 0.5, alpha * 2.0, math.degrees(math.asin(dh / R))],
            lambda x: f"{x:.2f}°",
            f"Using $\\cos\\alpha = 1 - \\frac{{\\Delta h}}{{2R}} = 1 - \\frac{{{dh}}}{{500}} = {cos_a:.4f}$, $\\alpha = {alpha:.2f}^\\circ$ (or $\\alpha \\approx \\sqrt{{\\Delta h / R}}$ rad).",
            rng
        ))

    # MF-12 (MSQ 2m): Parametric Welding Metallurgy & Defects
    for i in range(variants):
        is_haz = (i % 2 == 0)
        topic_name = "Welding Metallurgy" if is_haz else "Casting"
        stmts = [
            ("Hydrogen-induced cold cracking in high-carbon steels is aggravated by martensite in the HAZ and diffusible hydrogen.", is_haz),
            ("Preheating slows the post-weld cooling rate and reduces HAZ cracking susceptibility.", is_haz),
            ("Hot tearing occurs when tensile shrinkage stresses develop while low-melting interdendritic liquid films persist.", not is_haz),
            ("Using chills promotes directional solidification toward the riser and helps eliminate shrinkage porosity.", not is_haz),
        ]
        out.append(make_msq(
            f"MK-MF12-{i:02d}", "MF12", 2, S_MF, topic_name,
            f"Regarding {'welding heat-affected zone (HAZ) cracking' if is_haz else 'solidification defects in casting'} (case {i+1}), which statement(s) is/are CORRECT?",
            stmts,
            "Cold cracking in HAZ stems from brittle martensite + tensile residual stress + diffusible hydrogen (mitigated by preheat); hot tearing and shrinkage porosity in casting are governed by interdendritic feeding and thermal gradients.",
            rng
        ))

    # MF-13 (MSQ 1m): Parametric Metal Forming mechanics
    for i in range(variants):
        is_draw = (i % 2 == 0)
        stmts = [
            ("Back tension in strip rolling shifts the neutral point toward the roll exit and reduces roll force.", not is_draw),
            ("Increasing roll-strip friction increases the maximum possible draft per pass.", not is_draw),
            ("In wire drawing, the maximum theoretical ideal area reduction per pass (perfect plastic, zero friction) is $1 - 1/e \\approx 63.2\\%$.", is_draw),
            ("Central bursting (chevron cracking) in drawing is associated with small reductions and large die semi-angles.", is_draw),
        ]
        out.append(make_msq(
            f"MK-MF13-{i:02d}", "MF13", 1, S_MF, "Metal Forming",
            f"Identify the CORRECT statement(s) about {'wire drawing' if is_draw else 'flat rolling'} mechanics (case {i+1}):",
            stmts,
            "Ideal maximum wire drawing reduction corresponds to $\\sigma_d = \\bar{\\sigma}\\ln(1/(1-r)) = \\bar{\\sigma} \\implies r_{\\max} = 1 - e^{-1} = 63.2\\%$; rolling max draft is $\\mu^2 R$ and back tension reduces roll force.",
            rng
        ))

    # =========================================================================
    # SUBJECT 6: ENGINEERING MATHEMATICS
    # =========================================================================
    S_MA = "Engineering Mathematics"

    # MA-01 (NAT 2m): 2x2 Matrix eigenvalue / trace / determinant
    for i in range(variants):
        l1 = 2 + (i % 5)
        l2 = 5 + (i % 4)
        # Construct matrix with integer eigenvalues via [[l1, k], [0, l2]] or symmetric [[a, b],[b, c]]
        a = l1 + (i % 2)
        d = l2 - (i % 2)
        # Keep product & trace fixed: tr = l1+l2, det = l1*l2 -> bc = a*d - l1*l2
        # Simpler: directly set [[a, b], [c, d]] where a+d=tr and a*d - b*c = det
        tr = l1 + l2
        a = (tr // 2) + 1
        d = tr - a
        # b*c = a*d - l1*l2
        diff = a * d - l1 * l2
        b = 1 if diff != 0 else 2
        c = diff if diff != 0 else 0
        out.append(make_nat(
            f"MK-MA01-{i:02d}", "MA01", 2, S_MA, "Linear Algebra",
            f"The larger eigenvalue of the $2\\times 2$ matrix $A = \\begin{{bmatrix}} {a} & {b} \\\\ {c} & {d} \\end{{bmatrix}}$ is ________.",
            float(max(l1, l2)), tol=0.01, precision=0,
            explanation=f"Characteristic equation $\\lambda^2 - ({a+d})\\lambda + ({a*d - b*c}) = 0 \\implies (\\lambda - {l1})(\\lambda - {l2}) = 0$. The eigenvalues are ${l1}$ and ${l2}$, so the larger eigenvalue is ${max(l1, l2)}$."
        ))

    # MA-02 (NAT 1m): Limit evaluation lim x->0 (sin(a*x) / (b*x)) or (1 + a/x)^(b*x)
    for i in range(variants):
        a = 2 + (i % 5)
        b = 3 + (i % 4)
        ans = (a * a) / (2.0 * b)
        # lim x->0 (1 - cos(ax)) / (b x^2) = a^2 / (2b)
        out.append(make_nat(
            f"MK-MA02-{i:02d}", "MA02", 1, S_MA, "Calculus",
            f"The value of $\\lim_{{x\\to 0}} \\frac{{1 - \\cos({a}x)}}{{{b}x^2}}$ (rounded to 3 decimal places) is ________.",
            ans, tol=0.01, precision=3,
            explanation=f"Using Taylor series $\\cos({a}x) \\approx 1 - \\frac{{{a}^2 x^2}}{{2}}$, the limit equals $\\frac{{{a}^2}}{{2\\times {b}}} = {ans:.3f}$."
        ))

    # MA-03 (NAT 2m): Directional derivative at point (1, 1, 1)
    for i in range(variants):
        c1 = 1 + (i % 4)
        c2 = 2 + (i % 3)
        c3 = 1 + (i % 2)
        # f(x,y,z) = c1*x^2*y + c2*y*z^2 + c3*x*z at (1,1,1)
        gx = 2 * c1 + c3
        gy = c1 + c2
        gz = 2 * c2 + c3
        # Along direction (2, 1, 2) -> magnitude 3
        dd = (2 * gx + 1 * gy + 2 * gz) / 3.0
        out.append(make_nat(
            f"MK-MA03-{i:02d}", "MA03", 2, S_MA, "Vector Calculus",
            f"For the scalar field $\\phi(x,y,z) = {c1}x^2 y + {c2}y z^2 + {c3}xz$, the directional derivative at $(1, 1, 1)$ in the direction of vector $\\mathbf{{v}} = 2\\hat{{i}} + \\hat{{j}} + 2\\hat{{k}}$ (rounded to 2 decimal places) is ________.",
            dd, tol=0.05, precision=2,
            explanation=f"$\\nabla\\phi|_{(1,1,1)} = ({gx}, {gy}, {gz})$. Unit vector $\\hat{{u}} = \\frac{{1}}{{3}}(2, 1, 2)$. Directional derivative $= \\nabla\\phi\\cdot\\hat{{u}} = \\frac{{2({gx}) + {gy} + 2({gz})}}{{3}} = {dd:.2f}$."
        ))

    # MA-04 (NAT 2m): Simpson's 1/3 numerical integration on 3 points
    for i in range(variants):
        a_coef = 1 + (i % 4)
        b_coef = 2 + (i % 3)
        # f(x) = a*x^3 + b on [0, 2] with n=2 (h=1): nodes 0, 1, 2
        f0 = b_coef
        f1 = a_coef + b_coef
        f2 = 8 * a_coef + b_coef
        simp = (1.0 / 3.0) * (f0 + 4.0 * f1 + f2)
        out.append(make_nat(
            f"MK-MA04-{i:02d}", "MA04", 2, S_MA, "Numerical Methods",
            f"Using Simpson's $1/3$ rule with step size $h = 1$ (three equispaced nodes $x = 0, 1, 2$), the approximate integral $\\int_0^2 ({a_coef}x^3 + {b_coef})\\,dx$ (rounded to 2 decimal places) is ________.",
            simp, tol=0.05, precision=2,
            explanation=f"$f(0)={f0}, f(1)={f1}, f(2)={f2}$. Simpson's $1/3$ rule gives $\\frac{{h}}{{3}}[f(0)+4f(1)+f(2)] = \\frac{{1}}{{3}}[{f0}+{4*f1}+{f2}] = {simp:.2f}$."
        ))

    # MA-05 (NAT 2m): Newton-Raphson 1 iteration
    for i in range(variants):
        c = 2 + i  # root of x^2 - c = 0 from x0 = 2.0
        x0 = 2.0 + (i // 6)
        x1 = x0 - (x0 * x0 - c) / (2.0 * x0)
        out.append(make_nat(
            f"MK-MA05-{i:02d}", "MA05", 2, S_MA, "Numerical Methods",
            f"Starting from initial guess $x_0 = {x0:.1f}$, one iteration of the Newton–Raphson method applied to $f(x) = x^2 - {c} = 0$ yields $x_1$ (rounded to 3 decimal places) equal to ________.",
            x1, tol=0.01, precision=3,
            explanation=f"$x_1 = x_0 - \\frac{{x_0^2 - {c}}}{{2x_0}} = {x0:.1f} - \\frac{{{x0*x0 - c:.1f}}}{{{2*x0:.1f}}} = {x1:.3f}$."
        ))

    # MA-06 (NAT 1m): Binomial distribution variance / probability
    for i in range(variants):
        n = 8 + (i % 5) * 4
        p = round(0.2 + (i % 4) * 0.15, 2)
        var = n * p * (1.0 - p)
        out.append(make_nat(
            f"MK-MA06-{i:02d}", "MA06", 1, S_MA, "Probability & Statistics",
            f"For a binomial random variable $X \\sim B(n={n}, p={p})$, the variance $\\text{{Var}}(X)$ (rounded to 2 decimal places) is ________.",
            var, tol=0.05, precision=2,
            explanation=f"For a binomial distribution, $\\text{{Var}}(X) = np(1-p) = {n}({p})({1-p:.2f}) = {var:.2f}$."
        ))

    # MA-07 (NAT 2m): Bayes Theorem / conditional probability
    for i in range(variants):
        p_a = round(0.4 + (i % 3) * 0.1, 2)
        p_b = 1.0 - p_a
        d_a = round(0.02 + (i % 3) * 0.01, 2)
        d_b = round(0.05 + (i % 2) * 0.02, 2)
        # P(B | defective)
        num = p_b * d_b
        den = p_a * d_a + p_b * d_b
        ans = num / den
        out.append(make_nat(
            f"MK-MA07-{i:02d}", "MA07", 2, S_MA, "Probability & Statistics",
            f"Furnace A produces ${int(round(p_a*100))}\\%$ of castings with a ${int(round(d_a*100))}\\%$ defect rate, while Furnace B produces ${int(round(p_b*100))}\\%$ of castings with a ${int(round(d_b*100))}\\%$ defect rate. If a randomly inspected casting is found defective, the probability that it came from Furnace B (rounded to 3 decimal places) is ________.",
            ans, tol=0.01, precision=3,
            explanation=f"By Bayes' theorem, $P(B|D) = \\frac{{{p_b}({d_b})}}{{{p_a}({d_a}) + {p_b}({d_b})}} = {ans:.3f}$."
        ))

    # MA-08 (NAT 2m): First-order linear ODE IVP
    for i in range(variants):
        k = 1 + (i % 4)
        y0 = 3 + (i % 5)
        # dy/dx + k y = 0, y(0) = y0 -> y(1/k) = y0 / e
        # Better: dy/dx + 2*y = 4, y(0)=y0 -> y(x) = 2 + (y0 - 2)*exp(-2x)
        rhs = 2 * k
        y_at = 1.0 + (y0 - 1.0) * math.exp(-k * 1.0)  # dy/dx + k y = k -> steady = 1
        out.append(make_nat(
            f"MK-MA08-{i:02d}", "MA08", 2, S_MA, "Differential Equations",
            f"The solution $y(x)$ to the initial value problem $\\frac{{dy}}{{dx}} + {k}y = {k}$ with $y(0) = {y0}$ evaluated at $x = 1$ (rounded to 3 decimal places) is ________.",
            y_at, tol=0.015, precision=3,
            explanation=f"Particular solution is $y_p = 1$, homogeneous solution is $Ce^{{-{k}x}}$. From $y(0)={y0}$, $C={y0-1}$. Thus $y(1) = 1 + {y0-1}e^{{-{k}}} = {y_at:.3f}$."
        ))

    # MA-09 (MCQ 1m): Matrix determinant / invertibility
    for i in range(variants):
        a = 2 + (i % 4)
        b = 1 + (i % 3)
        c = 3 + (i % 2)
        det = a * b * 2  # construct diagonal product - off
        # Matrix [[a, b, 0], [0, c, 1], [1, 0, 2]] -> det = a(2c) - b(-1) = 2ac + b
        det_val = 2 * a * c + b
        out.append(make_num_mcq(
            f"MK-MA09-{i:02d}", "MA09", 1, S_MA, "Linear Algebra",
            f"The determinant of the matrix $M = \\begin{{bmatrix}} {a} & {b} & 0 \\\\ 0 & {c} & 1 \\\\ 1 & 0 & 2 \\end{{bmatrix}}$ is:",
            det_val, [2 * a * c - b, a * c * 2, det_val + 4],
            lambda x: f"{int(round(x))}",
            f"$\\det(M) = {a}({c}\\cdot 2 - 0) - {b}(0 - 1) + 0 = {2*a*c} + {b} = {det_val}$.",
            rng
        ))

    # MA-10 (MCQ 2m): Second-order ODE characteristic roots
    for i in range(variants):
        r1 = -(1 + (i % 3))
        r2 = -(2 + (i % 4))
        b_coef = -(r1 + r2)
        c_coef = r1 * r2
        correct = f"$y(x) = C_1 e^{{{r1}x}} + C_2 e^{{{r2}x}}$" if r1 != r2 else f"$y(x) = (C_1 + C_2 x)e^{{{r1}x}}$"
        dists = [
            f"$y(x) = C_1 e^{{{-r1}x}} + C_2 e^{{{-r2}x}}$",
            f"$y(x) = C_1 \\cos({abs(r1)}x) + C_2 \\sin({abs(r2)}x)$",
            f"$y(x) = C_1 e^{{{r1-1}x}} + C_2 e^{{{r2+1}x}}$",
        ]
        out.append(make_mcq(
            f"MK-MA10-{i:02d}", "MA10", 2, S_MA, "Differential Equations",
            f"The general solution of $\\frac{{d^2 y}}{{dx^2}} + {b_coef}\\frac{{dy}}{{dx}} + {c_coef}y = 0$ is:",
            correct, dists,
            f"Characteristic polynomial $m^2 + {b_coef}m + {c_coef} = (m - ({r1}))(m - ({r2})) = 0$, giving roots $m_1 = {r1}, m_2 = {r2}$.",
            rng
        ))

    # MA-11 (MCQ 1m): Complex number modulus
    for i in range(variants):
        a = 3 + (i % 4)
        b = 4 + (i % 3)
        c = 1
        d = 2
        mod = math.sqrt((a*a + b*b) / (c*c + d*d))
        out.append(make_num_mcq(
            f"MK-MA11-{i:02d}", "MA11", 1, S_MA, "Complex Analysis",
            f"The modulus $|z|$ of the complex number $z = \\frac{{{a} + {b}i}}{{{c} + {d}i}}$ is closest to:",
            mod, [mod * 2.0, math.sqrt(a*a + b*b), (a + b) / (c + d)],
            lambda x: f"{x:.3f}",
            f"$|z_1/z_2| = |z_1|/|z_2| = \\frac{{\\sqrt{{{a}^2+{b}^2}}}}{{\\sqrt{{{c}^2+{d}^2}}}} = \\frac{{\\sqrt{{{a*a+b*b}}}}}{{\\sqrt{{{c*c+d*d}}}}} = {mod:.3f}$.",
            rng
        ))

    # MA-12 (MCQ 2m): Maximum value of polynomial on [0, infinity)
    for i in range(variants):
        k = 2 + (i % 5)
        # f(x) = k*x * exp(-x) -> max at x = 1 is k / e
        fmax = k / math.e
        out.append(make_num_mcq(
            f"MK-MA12-{i:02d}", "MA12", 2, S_MA, "Calculus",
            f"The global maximum value of $f(x) = {k}x e^{{-x}}$ for $x \\ge 0$ is:",
            fmax, [k * 1.0, k / 2.0, fmax * 2.0],
            lambda x: f"{x:.3f}",
            f"$f'(x) = {k}(1-x)e^{{-x}} = 0 \\implies x = 1$. Since $f''(1) < 0$, $f_{{\\max}} = {k}/e = {fmax:.3f}$.",
            rng
        ))

    # =========================================================================
    # SUBJECT 7: GENERAL APTITUDE (Always MCQ in GATE!)
    # =========================================================================
    S_GA = "General Aptitude"

    # GA-01 (MCQ 1m): Successive percentage change
    for i in range(variants):
        p = 10 + (i % 5) * 5
        q = 10 + (i % 3) * 5
        net = p - q - (p * q) / 100.0
        sign = "increase" if net > 0 else ("decrease" if net < 0 else "no change")
        ans_str = "No net change (0%)" if abs(net) < 1e-6 else f"{abs(net):.2f}% {sign}"
        dists = [
            f"{abs(net)+2.5:.2f}% {'decrease' if net >= 0 else 'increase'}",
            f"{p+q:.2f}% increase",
            f"{abs(net)+5.0:.2f}% {sign if net != 0 else 'increase'}",
        ]
        out.append(make_mcq(
            f"MK-GA01-{i:02d}", "GA01", 1, S_GA, "Quantitative Aptitude",
            f"The price of an industrial component is first increased by ${p}\\%$ and subsequently decreased by ${q}\\%$. What is the net percentage change in its price?",
            ans_str, dists,
            f"Net percentage change $= {p} - {q} - \\frac{{{p}\\times {q}}}{{100}} = {net:+.2f}\\%$.",
            rng
        ))

    # GA-02 (MCQ 2m): Compound vs Simple interest difference (2 years)
    for i in range(variants):
        P = 5000 + (i % 6) * 2500
        r = 8 + (i % 4) * 2
        diff = P * ((r / 100.0) ** 2)
        out.append(make_num_mcq(
            f"MK-GA02-{i:02d}", "GA02", 2, S_GA, "Quantitative Aptitude",
            f"The difference between compound interest (compounded annually) and simple interest on a principal of Rs. ${P}$ at ${r}\\%$ per annum for $2$ years is:",
            diff, [diff * 2.0, diff + r * 5, diff * 0.5],
            lambda x: f"Rs. {x:.0f}",
            f"For 2 years, $\\text{{CI}} - \\text{{SI}} = P(r/100)^2 = {P}({r}/100)^2 = \\text{{Rs. }}{diff:.0f}$.",
            rng
        ))

    # GA-03 (MCQ 2m): Speed, Time, Distance (average speed round trip)
    for i in range(variants):
        v1 = 40 + (i % 4) * 10
        v2 = 60 + (i % 4) * 15
        vavg = (2.0 * v1 * v2) / (v1 + v2)
        out.append(make_num_mcq(
            f"MK-GA03-{i:02d}", "GA03", 2, S_GA, "Quantitative Aptitude",
            f"A commuter travels from city A to city B at a steady speed of ${v1}\\text{{ km/h}}$ and returns along the same route at ${v2}\\text{{ km/h}}$. The average speed for the entire round trip is:",
            vavg, [0.5 * (v1 + v2), math.sqrt(v1 * v2), vavg + 6.0],
            lambda x: f"{x:.2f} km/h",
            f"Harmonic mean: $v_{{\\text{{avg}}}} = \\frac{{2 v_1 v_2}}{{v_1 + v_2}} = \\frac{{2({v1})({v2})}}{{{v1}+{v2}}} = {vavg:.2f}\\text{{ km/h}}$.",
            rng
        ))

    # GA-04 (MCQ 1m): Time & Work (two workers / pipes)
    for i in range(variants):
        a_days = [10, 12, 15, 18, 20, 24][i % 6]
        b_days = [15, 24, 30, 36, 30, 40][i % 6]
        both = (a_days * b_days) / (a_days + b_days)
        out.append(make_num_mcq(
            f"MK-GA04-{i:02d}", "GA04", 1, S_GA, "Quantitative Aptitude",
            f"Machine A alone can complete a batch job in ${a_days}$ hours, while Machine B alone takes ${b_days}$ hours. Working together simultaneously, how many hours will they take to complete the job?",
            both, [0.5 * (a_days + b_days), a_days + b_days, both + 2.5],
            lambda x: f"{x:.2f} hours",
            f"Combined rate $= 1/{a_days} + 1/{b_days}$, so $t = \\frac{{{a_days}\\times {b_days}}}{{{a_days}+{b_days}}} = {both:.2f}\\text{{ hours}}$.",
            rng
        ))

    # GA-05 (MCQ 2m): Permutation / Committee Combination
    for i in range(variants):
        men = 5 + (i % 3)
        women = 4 + (i % 3)
        # 4-person committee with at least 2 women
        c_2w = math.comb(women, 2) * math.comb(men, 2)
        c_3w = math.comb(women, 3) * math.comb(men, 1)
        c_4w = math.comb(women, 4) * math.comb(men, 0)
        total = c_2w + c_3w + c_4w
        out.append(make_num_mcq(
            f"MK-GA05-{i:02d}", "GA05", 2, S_GA, "Quantitative Aptitude",
            f"From a group of ${men}$ engineers and ${women}$ scientists, a $4$-member panel is to be formed containing at least $2$ scientists. In how many distinct ways can this panel be selected?",
            total, [math.comb(men + women, 4), c_2w, total - 15],
            lambda x: f"{int(round(x))}",
            f"Total $= \\binom{{{women}}}{{2}}\\binom{{{men}}}{{2}} + \\binom{{{women}}}{{3}}\\binom{{{men}}}{{1}} + \\binom{{{women}}}{{4}} = {c_2w} + {c_3w} + {c_4w} = {total}$.",
            rng
        ))

    # GA-06 (MCQ 1m): Clock angle between hour and minute hands
    for i in range(variants):
        hr = 2 + (i % 8)
        mn = [10, 20, 30, 40, 50][i % 5]
        diff = abs(30 * hr - 5.5 * mn)
        angle = min(diff, 360.0 - diff)
        out.append(make_num_mcq(
            f"MK-GA06-{i:02d}", "GA06", 1, S_GA, "Analytical Ability",
            f"What is the smaller angle between the hour hand and minute hand of an analog clock at ${hr}:{mn:02d}$?",
            angle, [angle + 15.0, abs(angle - 10.0), 180.0 - angle if angle != 90.0 else 65.0],
            lambda x: f"{x:.1f}°",
            f"$\\theta = |30H - 5.5M| = |30({hr}) - 5.5({mn})| = {diff:.1f}^\\circ$; smaller angle $= {angle:.1f}^\\circ$.",
            rng
        ))

    # GA-07 (MCQ 2m): Mixture & replacement concentration
    for i in range(variants):
        V = 40 + (i % 4) * 10
        rem = 8 + (i % 3) * 2
        n_ops = 2
        frac_left = ((V - rem) / V) ** n_ops * 100.0
        out.append(make_num_mcq(
            f"MK-GA07-{i:02d}", "GA07", 2, S_GA, "Quantitative Aptitude",
            f"A tank contains ${V}$ litres of pure acid. ${rem}$ litres are drawn out and replaced with water, and this exact operation is repeated once more ($2$ operations total). What is the final percentage of acid remaining in the tank?",
            frac_left, [(1.0 - 2.0 * rem / V) * 100.0, frac_left - 8.0, (rem / V) * 100.0],
            lambda x: f"{x:.2f}%",
            f"Fraction remaining $= (1 - {rem}/{V})^2 \\times 100 = {frac_left:.2f}\\%$.",
            rng
        ))

    # GA-08 (MCQ 1m): Logarithm simplification
    for i in range(variants):
        base = 2 if i % 2 == 0 else 3
        k = 2 + (i % 4)
        # log_base(base^k) + log_base(base^(k+1)) = 2k + 1
        x1 = base ** k
        x2 = base ** (k + 1)
        ans = 2 * k + 1
        out.append(make_num_mcq(
            f"MK-GA08-{i:02d}", "GA08", 1, S_GA, "Quantitative Aptitude",
            f"The value of $\\log_{{{base}}}({x1}) + \\log_{{{base}}}({x2})$ is:",
            ans, [k * (k + 1), ans + 2, ans - 1],
            lambda x: f"{int(round(x))}",
            f"$\\log_{{{base}}}({base}^{{{k}}}) + \\log_{{{base}}}({base}^{{{k+1}}}) = {k} + {k+1} = {ans}$.",
            rng
        ))

    # GA-09 (MCQ 2m): Mensuration Sphere melted into cylinder
    for i in range(variants):
        r_cyl = 3 + (i % 3)
        h_cyl = 4 * (3 + (i % 3))
        # (4/3) pi R^3 = pi r^2 h -> R^3 = 0.75 * r^2 * h
        # Use exact cube: pick R_sph, solve h_cyl so it is clean integer!
        R_sph = 3 + (i % 4)
        r_c = R_sph
        # (4/3) R^3 = r^2 * h -> h = (4/3) * R
        h_c = round((4.0 / 3.0) * R_sph, 2)
        # Better: pick r_c = 2, h = (4/3)*(R^3)/4 = R^3 / 3 -> R=3 -> h=9, R=6 -> h=72
        R_s = 3 if i % 2 == 0 else 6
        r_cyl = 3 + (i % 2) * 3
        h_cyl = (4.0 * (R_s ** 3)) / (3.0 * (r_cyl ** 2))
        out.append(make_num_mcq(
            f"MK-GA09-{i:02d}", "GA09", 2, S_GA, "Spatial & Mensuration",
            f"A solid metallic sphere of radius ${R_s}\\text{{ cm}}$ is melted and recast without loss into a solid right circular cylinder of base radius ${r_cyl}\\text{{ cm}}$. What is the height of the cylinder?",
            h_cyl, [h_cyl * 0.75, h_cyl * 1.5, h_cyl + 4.0],
            lambda x: f"{x:.2f} cm",
            f"$\\frac{{4}}{{3}}\\pi R^3 = \\pi r^2 h \\implies h = \\frac{{4({R_s})^3}}{{3({r_cyl})^2}} = {h_cyl:.2f}\\text{{ cm}}$.",
            rng
        ))

    # GA-10 (MCQ 1m): Arithmetic Progression sum
    for i in range(variants):
        a = 3 + (i % 5) * 2
        d = 4 + (i % 4)
        n = 12 + (i % 4) * 3
        s = n * (2 * a + (n - 1) * d) / 2.0
        out.append(make_num_mcq(
            f"MK-GA10-{i:02d}", "GA10", 1, S_GA, "Quantitative Aptitude",
            f"The sum of the first ${n}$ terms of an arithmetic progression with first term $a = {a}$ and common difference $d = {d}$ is:",
            s, [a + (n - 1) * d, s - n * d, s + 20],
            lambda x: f"{int(round(x))}",
            f"$S_n = \\frac{{n}}{{2}}[2a + (n-1)d] = \\frac{{{n}}}{{2}}[2({a}) + {n-1}({d})] = {int(s)}$.",
            rng
        ))

    # GA-11 (MCQ 2m): Two-set Venn diagram cardinality
    for i in range(variants):
        total = 120 + (i % 4) * 20
        math_set = int(total * 0.55)
        phy_set = int(total * 0.45)
        neither = 15 + (i % 3) * 5
        union = total - neither
        both = math_set + phy_set - union
        out.append(make_num_mcq(
            f"MK-GA11-{i:02d}", "GA11", 2, S_GA, "Analytical Ability",
            f"In a class of ${total}$ engineering students, ${math_set}$ enrolled in Thermodynamics, ${phy_set}$ enrolled in Physical Metallurgy, and ${neither}$ enrolled in neither course. How many students enrolled in BOTH courses?",
            both, [union, both + 10, max(1, both - 10)],
            lambda x: f"{int(round(x))}",
            f"$|T \\cup P| = {total} - {neither} = {union}$. Thus $|T \\cap P| = {math_set} + {phy_set} - {union} = {both}$.",
            rng
        ))

    # GA-12 (MCQ 1m): Ratio & weighted average
    for i in range(variants):
        n1 = 20 + (i % 3) * 10
        n2 = 30 + (i % 4) * 10
        avg1 = 64 + (i % 4) * 3
        avg2 = 76 + (i % 3) * 4
        overall = (n1 * avg1 + n2 * avg2) / (n1 + n2)
        out.append(make_num_mcq(
            f"MK-GA12-{i:02d}", "GA12", 1, S_GA, "Quantitative Aptitude",
            f"Section A has ${n1}$ students with an average score of ${avg1}$, and Section B has ${n2}$ students with an average score of ${avg2}$. What is the combined average score of all ${n1+n2}$ students?",
            overall, [0.5 * (avg1 + avg2), overall + 2.0, overall - 2.5],
            lambda x: f"{x:.2f}",
            f"Combined average $= \\frac{{{n1}({avg1}) + {n2}({avg2})}}{{{n1}+{n2}}} = {overall:.2f}$.",
            rng
        ))

    return out
