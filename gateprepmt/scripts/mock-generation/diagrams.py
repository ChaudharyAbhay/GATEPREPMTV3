"""Programmatic SVG vector diagram generators + GATE MT diagram questions across all 7 subjects."""

from __future__ import annotations

import math
import os
import random
from helpers import make_mcq, make_msq, make_nat, make_num_mcq

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
MOCK_IMG_DIR = os.path.join(PROJECT_ROOT, "public", "mocks", "images")


def _write_svg(filename: str, width: int, height: int, body: str, alt: str) -> list[dict]:
    os.makedirs(MOCK_IMG_DIR, exist_ok=True)
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
        f'width="{width}" height="{height}" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif">\n'
        f'  <rect width="{width}" height="{height}" fill="#ffffff" rx="8"/>\n'
        f"{body}\n"
        f"</svg>\n"
    )
    path = os.path.join(MOCK_IMG_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg)
    return [{"src": f"/mocks/images/{filename}", "alt": alt, "width": width, "height": height}]


def build_diagram_questions(rng: random.Random) -> list[dict]:
    out: list[dict] = []

    # =========================================================================
    # 1. PHYSICAL METALLURGY — Binary Eutectic Phase Diagram (Lever Rule, 2m NAT, 12 vars)
    # =========================================================================
    for i in range(12):
        TA = 1000 + (i % 4) * 50
        TB = 850 + (i % 3) * 40
        TE = 550 + (i % 4) * 25
        a_max = 8 + (i % 4) * 2        # wt.% B solid solubility in alpha at TE
        CE = 38 + (i % 4) * 4           # eutectic composition wt.% B
        b_min = 86 + (i % 3) * 2        # wt.% B of beta at TE
        # Hypoeutectic alloy C0 strictly between a_max and CE
        C0 = a_max + 8 + (i % 3) * 4
        if C0 >= CE - 2:
            C0 = (a_max + CE) // 2
        T_hold = TE - 10
        # Mass fraction of eutectic microconstituent right below TE = (C0 - a_max) / (CE - a_max)
        # Or primary alpha = (CE - C0) / (CE - a_max)
        ask_eutectic = (i % 2 == 0)
        frac = (C0 - a_max) / (CE - a_max) if ask_eutectic else (CE - C0) / (CE - a_max)
        pct = frac * 100.0

        # Coordinates on 540x360 canvas
        x0, x1, y0, y1 = 70, 490, 300, 50
        def px(c): return x0 + (c / 100.0) * (x1 - x0)
        def py(T): return y0 - ((T - (TE - 200)) / (max(TA, TB) + 120 - (TE - 200))) * (y0 - y1)

        pA = (px(0), py(TA))
        pB = (px(100), py(TB))
        pE = (px(CE), py(TE))
        pa = (px(a_max), py(TE))
        pb = (px(b_min), py(TE))
        pa0 = (px(2), py(TE - 200))
        pb0 = (px(98), py(TE - 200))
        pC0 = (px(C0), py(T_hold))
        pC0_top = (px(C0), py(TA + 30))

        body = f"""
        <rect x="{x0}" y="{y1}" width="{x1-x0}" height="{y0-y1}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M {pA[0]:.1f},{pA[1]:.1f} L {pE[0]:.1f},{pE[1]:.1f} L {pB[0]:.1f},{pB[1]:.1f}" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="{pa[0]:.1f}" y1="{pa[1]:.1f}" x2="{pb[0]:.1f}" y2="{pb[1]:.1f}" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M {pA[0]:.1f},{pA[1]:.1f} L {pa[0]:.1f},{pa[1]:.1f} L {pa0[0]:.1f},{pa0[1]:.1f}" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M {pB[0]:.1f},{pB[1]:.1f} L {pb[0]:.1f},{pb[1]:.1f} L {pb0[0]:.1f},{pb0[1]:.1f}" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Alloy tie marker -->
        <line x1="{pC0[0]:.1f}" y1="{pC0_top[1]:.1f}" x2="{pC0[0]:.1f}" y2="{y0}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,4"/>
        <circle cx="{pC0[0]:.1f}" cy="{pC0[1]:.1f}" r="5" fill="#dc2626"/>
        <!-- Axes -->
        <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x1}" y1="{y1}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <!-- Labels -->
        <text x="280" y="340" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Composition (wt.% B)</text>
        <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90 20 180)">Temperature (°C)</text>
        <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Binary A–B Eutectic Phase Diagram</text>
        <text x="{px(45):.1f}" y="{py(max(TA,TB)-20):.1f}" font-size="14" font-weight="700" fill="#334155">Liquid (L)</text>
        <text x="{px(3):.1f}" y="{py(TE-70):.1f}" font-size="13" font-weight="700" fill="#334155">α</text>
        <text x="{px(94):.1f}" y="{py(TE-70):.1f}" font-size="13" font-weight="700" fill="#334155">β</text>
        <text x="{px(52):.1f}" y="{py(TE-110):.1f}" font-size="13" font-weight="600" fill="#334155">α + β</text>
        <text x="{px(20):.1f}" y="{py(TE+55):.1f}" font-size="12" fill="#475569">L + α</text>
        <text x="{px(68):.1f}" y="{py(TE+55):.1f}" font-size="12" fill="#475569">L + β</text>
        <!-- Numerical ticks -->
        <text x="{x0-6}" y="{pA[1]+4:.1f}" text-anchor="end" font-size="11" fill="#0f172a">{TA}°C</text>
        <text x="{x0-6}" y="{pE[1]+4:.1f}" text-anchor="end" font-size="11" font-weight="600" fill="#0f172a">{TE}°C</text>
        <text x="{x1+6}" y="{pB[1]+4:.1f}" text-anchor="start" font-size="11" fill="#0f172a">{TB}°C</text>
        <text x="{pa[0]:.1f}" y="{y0+16}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">{a_max}</text>
        <text x="{pC0[0]:.1f}" y="{y0+16}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">{C0}</text>
        <text x="{pE[0]:.1f}" y="{y0+16}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">{CE}</text>
        <text x="{pb[0]:.1f}" y="{y0+16}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">{b_min}</text>
        <text x="{x0}" y="{y0+16}" text-anchor="middle" font-size="11" fill="#475569">0</text>
        <text x="{x1}" y="{y0+16}" text-anchor="middle" font-size="11" fill="#475569">100</text>
        <text x="{pC0[0]+8:.1f}" y="{pC0[1]+4:.1f}" font-size="11" font-weight="700" fill="#dc2626">Alloy C₀={C0}%</text>
        """
        imgs = _write_svg(f"dg_ph_eutectic_{i:02d}.svg", 540, 360, body, f"Binary A-B eutectic phase diagram with TE={TE} C, alpha_max={a_max}%, CE={CE}%, alloy C0={C0}%")
        target_name = "eutectic microconstituent ($\\alpha+\\beta$ eutectic)" if ask_eutectic else "proeutectic (primary) $\\alpha$"
        formula = f"\\frac{{{C0} - {a_max}}}{{{CE} - {a_max}}}" if ask_eutectic else f"\\frac{{{CE} - {C0}}}{{{CE} - {a_max}}}"
        out.append(make_nat(
            f"MK-DG-PH01-{i:02d}", "DG-PH01", 2, "Physical Metallurgy", "Phase Diagrams",
            f"An alloy of composition $C_0 = {C0}\\text{{ wt.\\% B}}$ is cooled slowly under equilibrium from the liquid state to just below the eutectic temperature $T_E = {TE}\\ ^\\circ\\text{{C}}$ as shown in the attached binary $A$–$B$ phase diagram (where $\\alpha_{{\\max}} = {a_max}\\text{{ wt.\\% B}}$, $C_E = {CE}\\text{{ wt.\\% B}}$, $\\beta_{{\\min}} = {b_min}\\text{{ wt.\\% B}}$). The weight percentage (%) of **{target_name}** in the microstructure (rounded to 1 decimal place) is ________.",
            pct, tol=0.5, precision=1,
            explanation=f"Applying the lever rule between $\\alpha_{{\\max}} = {a_max}\\text{{ wt.\\% B}}$ and $C_E = {CE}\\text{{ wt.\\% B}}$ for $C_0 = {C0}\\text{{ wt.\\% B}}$ gives weight fraction $W = {formula} = {frac:.4f}$, or ${pct:.1f}\\%$.",
            images=imgs, difficulty=3
        ))

    # =========================================================================
    # 2. THERMODYNAMICS — Ellingham Diagram (Intersection T_min, 2m NAT, 12 vars)
    # =========================================================================
    for i in range(12):
        # Line M/MO: dG = A_M + B_M * T (in kJ per mol O2)
        AM = -720 - (i % 4) * 60
        BM = 0.16 + (i % 3) * 0.02   # kJ/(mol.K)
        # Line C/CO: dG = A_C + B_C * T
        AC = -220 - (i % 2) * 10
        BC = -0.175
        # Intersection: AM + BM*T = AC + BC*T => T_int = (AC - AM)/(BM - BC)
        T_int = (AC - AM) / (BM - BC)
        dG_int = AC + BC * T_int

        T1, T2 = 500, 2000
        x0, x1, y0, y1 = 80, 500, 300, 50
        def px(T): return x0 + ((T - 400) / 1800.0) * (x1 - x0)
        def py(dg): return y1 + ((0 - dg) / 900.0) * (y0 - y1)

        m1, m2 = (px(T1), py(AM + BM * T1)), (px(T2), py(AM + BM * T2))
        c1, c2 = (px(T1), py(AC + BC * T1)), (px(T2), py(AC + BC * T2))
        pi = (px(T_int), py(dG_int))
        dgM_500 = round(AM + BM * 500, 1)
        dgM_1500 = round(AM + BM * 1500, 1)
        dgC_500 = round(AC + BC * 500, 1)
        dgC_1500 = round(AC + BC * 1500, 1)

        body = f"""
        <rect x="{x0}" y="{y1}" width="{x1-x0}" height="{y0-y1}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="{m1[0]:.1f}" y1="{m1[1]:.1f}" x2="{m2[0]:.1f}" y2="{m2[1]:.1f}" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="{c1[0]:.1f}" y1="{c1[1]:.1f}" x2="{c2[0]:.1f}" y2="{c2[1]:.1f}" stroke="#2563eb" stroke-width="2.5"/>
        <circle cx="{pi[0]:.1f}" cy="{pi[1]:.1f}" r="5.5" fill="#0f172a"/>
        <line x1="{pi[0]:.1f}" y1="{pi[1]:.1f}" x2="{pi[0]:.1f}" y2="{y0}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,4"/>
        <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <text x="290" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Ellingham Diagram: ΔG° vs Temperature</text>
        <text x="290" y="340" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Temperature T (K)</text>
        <text x="22" y="175" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" transform="rotate(-90 22 175)">ΔG° (kJ / mol O₂)</text>
        <text x="{m1[0]+10:.1f}" y="{m1[1]-8:.1f}" font-size="11" font-weight="700" fill="#dc2626">2M + O₂ → 2MO (500 K: {dgM_500}, 1500 K: {dgM_1500})</text>
        <text x="{c2[0]-10:.1f}" y="{c2[1]-8:.1f}" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">2C + O₂ → 2CO (500 K: {dgC_500}, 1500 K: {dgC_1500})</text>
        <text x="{pi[0]+6:.1f}" y="{y0-10}" text-anchor="start" font-size="11" font-weight="700" fill="#0f172a">T_min = ?</text>
        <text x="{px(500):.1f}" y="{y0+16}" text-anchor="middle" font-size="10" fill="#475569">500</text>
        <text x="{px(1000):.1f}" y="{y0+16}" text-anchor="middle" font-size="10" fill="#475569">1000</text>
        <text x="{px(1500):.1f}" y="{y0+16}" text-anchor="middle" font-size="10" fill="#475569">1500</text>
        <text x="{px(2000):.1f}" y="{y0+16}" text-anchor="middle" font-size="10" fill="#475569">2000</text>
        <text x="{x0-8}" y="{y1+6}" text-anchor="end" font-size="10" fill="#475569">0</text>
        <text x="{x0-8}" y="{py(-450)+4:.1f}" text-anchor="end" font-size="10" fill="#475569">-450</text>
        <text x="{x0-8}" y="{y0}" text-anchor="end" font-size="10" fill="#475569">-900</text>
        """
        imgs = _write_svg(f"dg_th_ellingham_{i:02d}.svg", 540, 360, body, f"Ellingham diagram for metal oxide MO and CO lines with endpoint values at 500 K and 1500 K")
        out.append(make_nat(
            f"MK-DG-TH01-{i:02d}", "DG-TH01", 2, "Thermodynamics & Rate Processes", "Metallurgical Thermodynamics",
            f"Using the standard Gibbs free energy lines shown in the attached Ellingham diagram (at $500\\text{{ K}}$ and $1500\\text{{ K}}$: $\\Delta G^\\circ_{{2\\text{{M}}+\\text{{O}}_2}} = {dgM_500}$ and ${dgM_1500}\\text{{ kJ/mol O}}_2$; $\\Delta G^\\circ_{{2\\text{{C}}+\\text{{O}}_2}} = {dgC_500}$ and ${dgC_1500}\\text{{ kJ/mol O}}_2$), calculate the minimum temperature $T_{{\\min}}$ (in **K**, rounded to the nearest integer) above which carbon reduces $\\text{{MO}}$ to $\\text{{M}}$ via $\\text{{MO}} + \\text{{C}} \\to \\text{{M}} + \\text{{CO}}$ under standard states.",
            T_int, tol=15.0, precision=0,
            explanation=f"Linear slopes: for $2\\text{{M}}+\\text{{O}}_2$, slope $B_M = ({dgM_1500} - ({dgM_500}))/1000 = {BM:.3f}\\text{{ kJ/(mol}}\\cdot\\text{{K)}}$ and intercept $A_M = {AM}\\text{{ kJ/mol}}$. For $2\\text{{C}}+\\text{{O}}_2$, $B_C = {BC:.3f}\\text{{ kJ/(mol}}\\cdot\\text{{K)}}$ and $A_C = {AC}\\text{{ kJ/mol}}$. Equating $\\Delta G^\\circ_M(T) = \\Delta G^\\circ_C(T)$ gives $T_{{\\min}} = ({AC} - ({AM})) / ({BM:.3f} - ({BC:.3f})) \\approx {T_int:.0f}\\text{{ K}}$.",
            images=imgs, difficulty=3
        ))

    # =========================================================================
    # 3. MECHANICAL METALLURGY — 2D Mohr's Circle (2m NAT, 12 vars)
    # =========================================================================
    for i in range(12):
        s_avg = 40 + (i % 4) * 20
        R = 60 + (i % 5) * 15
        s1 = s_avg + R
        s2 = s_avg - R
        # Ask either tau_max or von Mises effective stress in plane stress (s3 = 0)
        ask_vm = (i % 2 == 1)
        tau_max = float(R)
        svm = math.sqrt(s1 * s1 - s1 * s2 + s2 * s2)
        ans_val = svm if ask_vm else tau_max

        cx, cy = 280 + int(s_avg * 0.4), 175
        rad_px = int(R * 0.85)
        body = f"""
        <line x1="50" y1="{cy}" x2="510" y2="{cy}" stroke="#0f172a" stroke-width="2"/>
        <line x1="220" y1="310" x2="220" y2="45" stroke="#0f172a" stroke-width="2"/>
        <circle cx="{cx}" cy="{cy}" r="{rad_px}" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2.5"/>
        <circle cx="{cx-rad_px}" cy="{cy}" r="4.5" fill="#dc2626"/>
        <circle cx="{cx+rad_px}" cy="{cy}" r="4.5" fill="#dc2626"/>
        <circle cx="{cx}" cy="{cy}" r="3.5" fill="#0f172a"/>
        <circle cx="{cx}" cy="{cy-rad_px}" r="4" fill="#059669"/>
        <line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy-rad_px}" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="270" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Mohr's Circle of Plane Stress (σ₃ = 0)</text>
        <text x="495" y="{cy+16}" text-anchor="end" font-size="12" font-weight="600" fill="#0f172a">σ (MPa)</text>
        <text x="228" y="55" font-size="12" font-weight="600" fill="#0f172a">τ (MPa)</text>
        <text x="{cx+rad_px+6}" y="{cy-8}" font-size="12" font-weight="700" fill="#dc2626">σ₁ = {s1} MPa</text>
        <text x="{cx-rad_px-8}" y="{cy-8}" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">σ₂ = {s2} MPa</text>
        <text x="{cx}" y="{cy+16}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">C ({s_avg}, 0)</text>
        <text x="{cx+8}" y="{cy-rad_px-4}" font-size="11" font-weight="700" fill="#059669">τ_max</text>
        """
        imgs = _write_svg(f"dg_me_mohr_{i:02d}.svg", 540, 340, body, f"2D Mohr circle with principal stresses sigma_1={s1} MPa and sigma_2={s2} MPa")
        if ask_vm:
            qtxt = f"A thin plate is subjected to plane stress ($\\sigma_3 = 0$) with the Mohr's circle shown above ($\\sigma_1 = {s1}\\text{{ MPa}}$, $\\sigma_2 = {s2}\\text{{ MPa}}$). Calculate the **von Mises equivalent stress** $\\sigma_{{vm}}$ (in MPa, rounded to 1 decimal place)."
            expl = f"For plane stress ($\\sigma_3 = 0$), $\\sigma_{{vm}} = \\sqrt{{\\sigma_1^2 - \\sigma_1\\sigma_2 + \\sigma_2^2}} = \\sqrt{{{s1}^2 - ({s1})({s2}) + ({s2})^2}} = {svm:.1f}\\text{{ MPa}}$."
        else:
            qtxt = f"For the state of plane stress ($\\sigma_3 = 0$) represented by the Mohr's circle above with principal stresses $\\sigma_1 = {s1}\\text{{ MPa}}$ and $\\sigma_2 = {s2}\\text{{ MPa}}$, what is the **maximum absolute shear stress** $\\tau_{{\\max, \\text{{abs}}}}$ across all 3D planes (in MPa)?"
            # Careful! True 3D abs max shear when sigma_1 > 0 and sigma_2 < 0 is (s1 - s2)/2; if both same sign it's max(|s1|/2, |s2|/2)!
            # Notice here s2 = s_avg - R <= 0 unless s_avg > R; check sign!
            true_3d_tmax = max(abs(s1 - s2) / 2.0, abs(s1) / 2.0, abs(s2) / 2.0)
            ans_val = true_3d_tmax
            expl = f"Including $\\sigma_3 = 0$, the 3D maximum shear stress is $\\frac{{\\sigma_{{\\max}} - \\sigma_{{\\min}}}}{{2}} = \\frac{{{max(s1, s2, 0)} - ({min(s1, s2, 0)})}}{{2}} = {true_3d_tmax:.1f}\\text{{ MPa}}$."
        out.append(make_nat(
            f"MK-DG-ME01-{i:02d}", "DG-ME01", 2, "Mechanical Metallurgy", "Elasticity",
            qtxt, ans_val, tol=1.5 if ask_vm else 0.5, precision=1,
            explanation=expl, images=imgs, difficulty=3
        ))

    # =========================================================================
    # 4. PHYSICAL METALLURGY — XRD Spectrum Indexing (2m NAT, 10 vars)
    # =========================================================================
    fcc_metals = [("Cu", 0.3615), ("Al", 0.4050), ("Ni", 0.3524), ("Ag", 0.4086), ("Au", 0.4078)]
    bcc_metals = [("α-Fe", 0.2866), ("Cr", 0.2885), ("W", 0.3165), ("Mo", 0.3147), ("V", 0.3024)]
    lam = 0.15406  # Cu K-alpha nm
    for i in range(10):
        is_fcc = (i % 2 == 0)
        name, a_nm = (fcc_metals[i // 2] if is_fcc else bcc_metals[i // 2])
        hkls = [(1,1,1), (2,0,0), (2,2,0)] if is_fcc else [(1,1,0), (2,0,0), (2,1,1)]
        thetas2 = []
        for h, k, l in hkls:
            s = lam * math.sqrt(h*h + k*k + l*l) / (2.0 * a_nm)
            thetas2.append(math.degrees(2.0 * math.asin(s)))

        x0, x1, y0, y1 = 65, 505, 290, 60
        def px(t): return x0 + ((t - 30.0) / 80.0) * (x1 - x0)
        bars = ""
        heights = [190, 110, 85] if is_fcc else [195, 70, 120]
        for idx, (t2, hh) in enumerate(zip(thetas2, heights)):
            xp = px(t2)
            bars += f'<path d="M {xp-8:.1f},{y0} L {xp:.1f},{y0-hh} L {xp+8:.1f},{y0}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>\n'
            bars += f'<text x="{xp:.1f}" y="{y0-hh-8}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">2θ={t2:.2f}°</text>\n'
            bars += f'<text x="{xp:.1f}" y="{y0+15}" text-anchor="middle" font-size="10" fill="#0f172a">Peak {idx+1}</text>\n'

        body = f"""
        <rect x="{x0}" y="{y1}" width="{x1-x0}" height="{y0-y1}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        {bars}
        <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <text x="285" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">X-Ray Diffraction Pattern (λ = 0.1541 nm)</text>
        <text x="285" y="330" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">Diffraction Angle 2θ (degrees)</text>
        <text x="24" y="175" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" transform="rotate(-90 24 175)">Intensity (a.u.)</text>
        """
        imgs = _write_svg(f"dg_ph_xrd_{i:02d}.svg", 540, 345, body, f"XRD intensity pattern with first three 2-theta peaks at {thetas2[0]:.2f}, {thetas2[1]:.2f}, {thetas2[2]:.2f} degrees")
        s1, s2 = math.sin(math.radians(thetas2[0] / 2)) ** 2, math.sin(math.radians(thetas2[1] / 2)) ** 2
        ratio = s2 / s1
        out.append(make_nat(
            f"MK-DG-PH03-{i:02d}", "DG-PH03", 2, "Physical Metallurgy", "X-ray Diffraction",
            f"The attached X-ray diffraction pattern recorded using $\\text{{Cu-K}}\\alpha$ radiation ($\\lambda = 0.1541\\text{{ nm}}$) shows the first three Bragg peaks of an unknown cubic metal at $2\\theta = {thetas2[0]:.2f}^\\circ, {thetas2[1]:.2f}^\\circ, {thetas2[2]:.2f}^\\circ$. Determine the **lattice parameter $a$** of the cubic unit cell (in **nm**, rounded to 3 decimal places).",
            a_nm, tol=0.006, precision=3,
            explanation=f"Computing $\\sin^2\\theta_2 / \\sin^2\\theta_1 = {ratio:.2f}$ matches {'$4/3 \\approx 1.33$ (FCC: first peak is $(111)$, $h^2+k^2+l^2=3$)' if is_fcc else '$4/2 = 2.00$ (BCC: first peak is $(110)$, $h^2+k^2+l^2=2$)'}. Using $a = \\frac{{\\lambda\\sqrt{{h^2+k^2+l^2}}}}{{2\\sin\\theta_1}}$ yields $a = {a_nm:.3f}\\text{{ nm}}$.",
            images=imgs, difficulty=3
        ))

    # =========================================================================
    # 5. PHYSICAL METALLURGY — TTT Diagram Cooling Path (1m/2m MCQ, 10 vars)
    # =========================================================================
    ttt_scenarios = [
        ("Hold just above Ms at 280°C for 500 s, then water quench", "Lower Bainite", "Iso-holding above $M_s$ below the nose produces lower bainite.", (210, 120), (310, 120), (310, 290)),
        ("Water quench rapidly from 850°C to 25°C without touching the nose", "Martensite", "Cooling faster than the critical cooling rate completely avoids the nose, giving martensite.", (130, 80), (140, 295), (140, 295)),
        ("Quench to 240°C (just above Ms), hold briefly until uniform, then quench to 25°C and temper at 400°C", "Martempered (Tempered Martensite)", "Interrupted quench just above $M_s$ before the curve starts is martempering.", (155, 80), (175, 225), (175, 295)),
        ("Slowly hold at 650°C across the complete C-curve for 2000 s, then quench", "Coarse Pearlite", "Isothermal transformation near $A_1$ above the nose gives coarse pearlite.", (200, 80), (430, 130), (430, 290)),
        ("Hold isothermally at 550°C (at the nose) from 1 s to 100 s", "Fine Pearlite", "Transformation around the TTT nose (~550°C) produces fine pearlite.", (190, 80), (380, 165), (380, 290)),
    ]
    for i in range(10):
        sc = ttt_scenarios[i % len(ttt_scenarios)]
        desc, correct_micro, reason, p1, p2, p3 = sc
        distractors = [m for m in ["Martensite", "Lower Bainite", "Coarse Pearlite", "Fine Pearlite", "Martempered (Tempered Martensite)", "Spheroidite"] if m != correct_micro][:3]
        body = f"""
        <rect x="65" y="45" width="440" height="250" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <!-- C-curve nose -->
        <path d="M 380,75 Q 170,155 340,225" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M 460,75 Q 245,155 430,225" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="5,4"/>
        <!-- Ms & Mf -->
        <line x1="65" y1="240" x2="505" y2="240" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="498" y="236" text-anchor="end" font-size="10" font-weight="600" fill="#7c3aed">Ms (220°C)</text>
        <line x1="65" y1="75" x2="505" y2="75" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>
        <text x="498" y="71" text-anchor="end" font-size="10" fill="#475569">Ae₁ (727°C)</text>
        <!-- Cooling path in red -->
        <path d="M 90,62 L {p1[0]},{p1[1]} L {p2[0]},{p2[1]} L {p3[0]},{p3[1]}" fill="none" stroke="#dc2626" stroke-width="3"/>
        <circle cx="{p2[0]}" cy="{p2[1]}" r="4.5" fill="#dc2626"/>
        <line x1="65" y1="295" x2="505" y2="295" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="45" x2="65" y2="295" stroke="#0f172a" stroke-width="2"/>
        <text x="285" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Eutectoid Steel TTT Diagram &amp; Cooling Path</text>
        <text x="285" y="330" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">log₁₀(Time in s)</text>
        <text x="20" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" transform="rotate(-90 20 170)">Temperature (°C)</text>
        <text x="115" y="130" font-size="11" font-weight="700" fill="#334155">A (γ)</text>
        <text x="255" y="160" font-size="11" font-weight="600" fill="#0f172a">Start / Finish</text>
        """
        imgs = _write_svg(f"dg_ph_ttt_{i:02d}.svg", 540, 345, body, f"TTT diagram showing red cooling path for eutectoid steel")
        out.append(make_mcq(
            f"MK-DG-PH02-{i:02d}", "DG-PH02", 1 if i < 5 else 2, "Physical Metallurgy", "Phase Transformations",
            f"For a eutectoid steel austenitized at $850\\ ^\\circ\\text{{C}}$, the heat-treatment path shown in red on the attached TTT diagram corresponds to: **{desc}**. What is the resulting room-temperature microstructure?",
            correct_micro, distractors, reason, rng, images=imgs, difficulty=2
        ))

    # =========================================================================
    # 6. THERMODYNAMICS — Composite Wall Conduction (2m NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        L1 = round(0.10 + (i % 4) * 0.05, 2)
        L2 = round(0.15 + (i % 3) * 0.05, 2)
        k1 = 20 + (i % 5) * 10
        T1 = 900 + (i % 4) * 100
        T2 = 600 + (i % 3) * 50
        T3 = 200 + (i % 2) * 50
        # q = k1*(T1-T2)/L1 = k2*(T2-T3)/L2 => k2 = k1*(T1-T2)*L2 / (L1*(T2-T3))
        k2 = k1 * (T1 - T2) * L2 / (L1 * (T2 - T3))
        body = f"""
        <rect x="110" y="75" width="140" height="190" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
        <rect x="250" y="75" width="170" height="190" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <path d="M 110,95 L 250,185 L 420,245" fill="none" stroke="#dc2626" stroke-width="2.8"/>
        <text x="270" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Steady-State 1D Conduction Through Composite Furnace Wall</text>
        <text x="180" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">Slab 1</text>
        <text x="180" y="185" text-anchor="middle" font-size="11" fill="#1e3a8a">k₁ = {k1} W/(m·K)</text>
        <text x="335" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">Slab 2</text>
        <text x="335" y="185" text-anchor="middle" font-size="11" fill="#92400e">k₂ = ? W/(m·K)</text>
        <text x="95" y="95" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">T₁={T1}K</text>
        <text x="250" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">T₂={T2}K</text>
        <text x="432" y="248" font-size="11" font-weight="700" fill="#dc2626">T₃={T3}K</text>
        <text x="180" y="285" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">L₁ = {L1} m</text>
        <text x="335" y="285" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">L₂ = {L2} m</text>
        """
        imgs = _write_svg(f"dg_th_wall_{i:02d}.svg", 540, 315, body, f"Composite wall temperature profile T1={T1}K, T2={T2}K, T3={T3}K")
        out.append(make_nat(
            f"MK-DG-TH03-{i:02d}", "DG-TH03", 2, "Thermodynamics & Rate Processes", "Heat Transfer",
            f"The attached figure depicts steady-state one-dimensional heat conduction through a composite furnace wall of two slabs in perfect thermal contact ($L_1 = {L1}\\text{{ m}}$, $k_1 = {k1}\\text{{ W/(m}}\\cdot\\text{{K)}}$, $L_2 = {L2}\\text{{ m}}$) with interface temperatures $T_1 = {T1}\\text{{ K}}$, $T_2 = {T2}\\text{{ K}}$, and $T_3 = {T3}\\text{{ K}}$. Determine the thermal conductivity $k_2$ of Slab 2 (in $\\text{{W/(m}}\\cdot\\text{{K)}}$, rounded to 2 decimal places).",
            k2, tol=0.25, precision=2,
            explanation=f"Equal steady-state heat flux gives $k_1\\frac{{T_1 - T_2}}{{L_1}} = k_2\\frac{{T_2 - T_3}}{{L_2}}$, so $k_2 = {k1}\\frac{{{T1-T2}}}{{{L1}}} \\cdot \\frac{{{L2}}}{{{T2-T3}}} = {k2:.2f}\\text{{ W/(m}}\\cdot\\text{{K)}}$.",
            images=imgs, difficulty=2
        ))

    # =========================================================================
    # 7. THERMODYNAMICS / EXTRACTIVE — Evans Corrosion Polarization Plot (2m MSQ/NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        log_i_corr = round(-5.0 + (i % 5) * 0.5, 1)  # e.g. -5.0 to -3.0 => i_corr = 10^log A/cm^2
        i_corr_ua = (10 ** log_i_corr) * 1e6  # uA/cm^2
        E_corr = -0.55 + (i % 4) * 0.05
        # Tafel slopes: E_a = -0.8 + 0.12*(log i - (-7)), E_c = -0.1 - 0.12*(log i - (-7))
        body = f"""
        <rect x="75" y="50" width="420" height="240" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="120" y1="260" x2="430" y2="90" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="120" y1="90" x2="430" y2="260" stroke="#2563eb" stroke-width="2.5"/>
        <circle cx="275" cy="175" r="5.5" fill="#0f172a"/>
        <line x1="275" y1="175" x2="275" y2="290" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,4"/>
        <line x1="75" y1="175" x2="275" y2="175" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,4"/>
        <line x1="75" y1="290" x2="495" y2="290" stroke="#0f172a" stroke-width="2"/>
        <line x1="75" y1="50" x2="75" y2="290" stroke="#0f172a" stroke-width="2"/>
        <text x="285" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Evans Polarization Diagram (Active Corrosion)</text>
        <text x="285" y="328" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">log₁₀(Current Density i, A/cm²)</text>
        <text x="20" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" transform="rotate(-90 20 170)">Potential E (V vs SHE)</text>
        <text x="275" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">log i_corr = {log_i_corr}</text>
        <text x="68" y="179" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">{E_corr:.2f} V</text>
        <text x="415" y="84" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Anodic: M → M²⁺ + 2e⁻</text>
        <text x="425" y="250" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">Cathodic: 2H⁺ + 2e⁻ → H₂</text>
        """
        imgs = _write_svg(f"dg_th_evans_{i:02d}.svg", 540, 345, body, f"Evans polarization diagram intersecting at log(i_corr)={log_i_corr} and E_corr={E_corr:.2f} V")
        out.append(make_msq(
            f"MK-DG-TH02-{i:02d}", "DG-TH02", 2, "Thermodynamics & Rate Processes", "Reaction Kinetics",
            f"For the Evans diagram of divalent metal $\\text{{M}}$ corroding in acid shown above (intersecting at $E_{{\\text{{corr}}}} = {E_corr:.2f}\\text{{ V}}$, $\\log_{{10}}(i_{{\\text{{corr}}}} / (\\text{{A/cm}}^2)) = {log_i_corr}$), which of the following statement(s) is/are **CORRECT**?",
            [
                (f"The steady-state corrosion current density is ${i_corr_ua:.1f}\\ \\mu\\text{{A/cm}}^2$.", True),
                ("Shifting the cathodic exchange current density $i_0$ higher (upward/rightward shift of cathodic line) increases $i_{\\text{corr}}$ and shifts $E_{\\text{corr}}$ nobler (more positive).", True),
                ("At $E_{\\text{corr}}$, the anodic dissolution current equals the cathodic reduction current in magnitude.", True),
                ("Adding an anodic inhibitor that steepens the anodic Tafel slope increases $i_{\\text{corr}}$.", False),
            ],
            f"$i_{{\\text{{corr}}}} = 10^{{{log_i_corr}}}\\text{{ A/cm}}^2 = {i_corr_ua:.1f}\\ \\mu\\text{{A/cm}}^2$. At $E_{{\\text{{corr}}}}$, $i_a = |i_c| = i_{{\\text{{corr}}}}$. Raising the cathodic curve raises both $E_{{\\text{{corr}}}}$ and $i_{{\\text{{corr}}}}$, whereas an anodic inhibitor shifts the anodic branch up/left to reduce $i_{{\\text{{corr}}}}$.",
            rng, images=imgs, difficulty=3
        ))

    # =========================================================================
    # 8. MECHANICAL — Engineering Stress-Strain & Resilience (2m NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        E_gpa = 70 + (i % 5) * 35  # GPa
        sy_mpa = 240 + (i % 4) * 60
        uts_mpa = sy_mpa + 140 + (i % 3) * 30
        ur_mj = (sy_mpa ** 2) / (2.0 * E_gpa * 1000.0)  # MJ/m^3 since MPa^2 / MPa = MPa = MJ/m^3!
        ur_kj = ur_mj * 1000.0
        eps_y = sy_mpa / (E_gpa * 1000.0)
        body = f"""
        <rect x="75" y="45" width="420" height="245" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M 75,290 L 145,175 Q 245,85 350,95 L 430,135" fill="none" stroke="#2563eb" stroke-width="2.8"/>
        <line x1="75" y1="175" x2="145" y2="175" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="145" y1="175" x2="145" y2="290" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="145" cy="175" r="4.5" fill="#dc2626"/>
        <circle cx="345" cy="95" r="4.5" fill="#059669"/>
        <circle cx="430" cy="135" r="4" fill="#0f172a"/>
        <line x1="75" y1="290" x2="495" y2="290" stroke="#0f172a" stroke-width="2"/>
        <line x1="75" y1="45" x2="75" y2="290" stroke="#0f172a" stroke-width="2"/>
        <text x="285" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Uniaxial Tensile Stress–Strain Curve</text>
        <text x="285" y="328" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">Engineering Strain ε</text>
        <text x="20" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" transform="rotate(-90 20 170)">Engineering Stress σ (MPa)</text>
        <text x="152" y="175" font-size="11" font-weight="700" fill="#dc2626">Yield: σ_y={sy_mpa} MPa (ε_y={eps_y:.5f})</text>
        <text x="345" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">UTS = {uts_mpa} MPa</text>
        <text x="432" y="152" text-anchor="middle" font-size="10" fill="#0f172a">Fracture</text>
        """
        imgs = _write_svg(f"dg_me_tensile_{i:02d}.svg", 540, 345, body, f"Tensile stress-strain curve with sigma_y={sy_mpa} MPa, eps_y={eps_y:.5f}, UTS={uts_mpa} MPa")
        out.append(make_nat(
            f"MK-DG-ME02-{i:02d}", "DG-ME02", 2, "Mechanical Metallurgy", "Mechanical Testing",
            f"From the uniaxial tensile curve shown above, yielding occurs sharply at the proportional limit $\\sigma_y = {sy_mpa}\\text{{ MPa}}$ at elastic strain $\\varepsilon_y = {eps_y:.5f}$ (with $E = {E_gpa}\\text{{ GPa}}$ and $\\text{{UTS}} = {uts_mpa}\\text{{ MPa}}$). Calculate the **modulus of resilience** $U_r$ (in **$\\text{{kJ/m}}^3$**, rounded to 1 decimal place).",
            ur_kj, tol=max(2.0, ur_kj * 0.015), precision=1,
            explanation=f"$U_r = \\frac{{1}}{{2}}\\sigma_y\\varepsilon_y = \\frac{{\\sigma_y^2}}{{2E}} = \\frac{{({sy_mpa})^2}}{{2 \\times {E_gpa*1000}}} = {ur_mj:.5f}\\text{{ MJ/m}}^3 = {ur_kj:.1f}\\text{{ kJ/m}}^3$.",
            images=imgs, difficulty=2
        ))

    # =========================================================================
    # 9. EXTRACTIVE METALLURGY — Ironmaking Mass-Balance Flowsheet (2m NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        hm_tons = 1000
        fe_hm_pct = 94.0
        fe_ore_pct = 62.0 + (i % 4) * 2.0   # e.g., 62, 64, 66, 68 % Fe in ore
        loss_pct = 1.5 + (i % 3) * 0.5      # 1.5, 2.0, 2.5 % of ore Fe lost in slag/dust
        # Ore needed (tons) so Fe_in_ore * (1 - loss_pct/100) = hm_tons * fe_hm_pct/100
        ore_tons = (hm_tons * (fe_hm_pct / 100.0)) / ((fe_ore_pct / 100.0) * (1.0 - loss_pct / 100.0))
        body = f"""
        <rect x="195" y="70" width="150" height="175" rx="8" fill="#fef2f2" stroke="#991b1b" stroke-width="2.5"/>
        <text x="270" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#7f1d1d">BLAST</text>
        <text x="270" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#7f1d1d">FURNACE</text>
        <!-- Streams -->
        <line x1="40" y1="115" x2="195" y2="115" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="195,115 186,110 186,120" fill="#0f172a"/>
        <text x="115" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Iron Ore ({fe_ore_pct:.1f}% Fe)</text>
        <text x="115" y="132" text-anchor="middle" font-size="10" fill="#dc2626">m_ore = ? t</text>
        <line x1="345" y1="205" x2="495" y2="205" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="495,205 486,200 486,210" fill="#0f172a"/>
        <text x="425" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">{hm_tons} t Hot Metal</text>
        <text x="425" y="222" text-anchor="middle" font-size="10" fill="#2563eb">(94.0% Fe, 4.5% C, 1.5% Si)</text>
        <line x1="345" y1="115" x2="495" y2="115" stroke="#64748b" stroke-width="2"/>
        <polygon points="495,115 486,110 486,120" fill="#64748b"/>
        <text x="425" y="102" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Slag + Flue Dust</text>
        <text x="425" y="132" text-anchor="middle" font-size="10" fill="#475569">(Losses: {loss_pct:.1f}% of input Fe)</text>
        <text x="270" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Blast Furnace Iron Balance Flowsheet</text>
        """
        imgs = _write_svg(f"dg_ex_bf_{i:02d}.svg", 540, 290, body, f"Blast furnace Fe balance flowsheet: {fe_ore_pct}% Fe ore producing 1000 t hot metal with {loss_pct}% Fe loss")
        out.append(make_nat(
            f"MK-DG-EX01-{i:02d}", "DG-EX01", 2, "Extractive Metallurgy", "Ironmaking",
            f"In the blast furnace flowsheet shown above, $1000\\text{{ tonnes}}$ of hot metal containing $94.0\\text{{ wt.\\% Fe}}$ is produced from iron ore containing ${fe_ore_pct:.1f}\\text{{ wt.\\% Fe}}$. If ${loss_pct:.1f}\\%$ of the total Fe charged in the ore is lost to slag and flue dust (assume no Fe enters from coke/flux), calculate the mass of iron ore required (in **tonnes**, rounded to 1 decimal place).",
            ore_tons, tol=2.0, precision=1,
            explanation=f"Fe in hot metal $= 1000 \\times 0.94 = 940\\text{{ t}}$. Since $(1 - {loss_pct/100:.3f}) = {1 - loss_pct/100:.3f}$ of charged Fe goes into hot metal, $m_{{\\text{{ore}}}} = \\frac{{940}}{{({fe_ore_pct/100:.3f})({1 - loss_pct/100:.3f})}} = {ore_tons:.1f}\\text{{ tonnes}}$.",
            images=imgs, difficulty=2
        ))

    # =========================================================================
    # 10. MANUFACTURING — Plate + Cylindrical Riser (Chvorinov, 2m NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        L, W, H = 20 + (i % 3) * 5, 16 + (i % 2) * 4, 4 + (i % 3)
        V_c = L * W * H
        A_c = 2 * (L * W + L * H + W * H)
        M_c = V_c / A_c
        # Riser radius R, height = 2R (open top or blind? Say insulated top & bottom, wait standard Chvorinov open riser side+top: A = 2*pi*R*h + pi*R^2, or with h=2R => V=2*pi*R^3, A=5*pi*R^2 => M_r = 2R/5)
        D = 8 + (i % 5) * 2  # cm
        R = D / 2.0
        Hr = D  # H = D => V = pi R^2 (2R) = 2 pi R^3; side + top + bottom = 2 pi R (2R) + 2 pi R^2 = 6 pi R^2 => M_r = R/3 = D/6!
        # Let's explicitly state all 6 faces / full cylinder surface area so unambiguous!
        M_r = D / 6.0
        ratio_t = (M_r / M_c) ** 2
        body = f"""
        <!-- Plate -->
        <rect x="55" y="135" width="185" height="90" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <text x="147" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Plate Casting</text>
        <text x="147" y="198" text-anchor="middle" font-size="11" fill="#334155">{L} × {W} × {H} cm</text>
        <!-- Riser -->
        <rect x="340" y="95" width="90" height="140" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <ellipse cx="385" cy="95" rx="45" ry="12" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="385" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">Riser</text>
        <text x="385" y="185" text-anchor="middle" font-size="11" fill="#92400e">D = {D} cm, H = {Hr} cm</text>
        <text x="270" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Sand-Casting Plate &amp; Cylindrical Riser Geometry</text>
        """
        imgs = _write_svg(f"dg_mf_riser_{i:02d}.svg", 540, 270, body, f"Plate casting ({L}x{W}x{H} cm) and cylindrical riser (D={D} cm, H={Hr} cm)")
        out.append(make_nat(
            f"MK-DG-MF01-{i:02d}", "DG-MF01", 2, "Manufacturing Processes", "Casting",
            f"Using the casting geometry shown above ($n = 2$ in Chvorinov's rule $t_s = C_m(V/A)^2$, heat dissipates from **all** surfaces of both the ${L}\\times {W}\\times {H}\\text{{ cm}}$ rectangular plate and the $D = {D}\\text{{ cm}},\\, H = {Hr}\\text{{ cm}}$ blind cylindrical riser), calculate the ratio of solidification time of the riser to that of the plate ($t_{{s,\\text{{riser}}}} / t_{{s,\\text{{plate}}}}$, rounded to 2 decimal places).",
            ratio_t, tol=0.05, precision=2,
            explanation=f"Plate modulus $M_c = \\frac{{{V_c}}}{{{A_c}}} = {M_c:.4f}\\text{{ cm}}$. Blind cylinder ($H=D={D}\\text{{ cm}}$) with all faces cooling has $M_r = \\frac{{\\pi R^2 H}}{{2\\pi R H + 2\\pi R^2}} = \\frac{{D}}{{6}} = {M_r:.4f}\\text{{ cm}}$. Thus $t_{{s,\\text{{riser}}}}/t_{{s,\\text{{plate}}}} = (M_r/M_c)^2 = {ratio_t:.2f}$.",
            images=imgs, difficulty=2
        ))

    # =========================================================================
    # 11. ENGINEERING MATH — Piecewise Graph Integral (2m NAT, 10 vars)
    # =========================================================================
    for i in range(10):
        # Piecewise linear graph: (0,0) -> (2, h1) -> (4, h1) -> (6, h2)
        h1 = 2 + (i % 4)
        h2 = 1 + (i % 3)
        area = 0.5 * 2 * h1 + 2 * h1 + 0.5 * 2 * (h1 + h2)
        x0, y0, sx, sy = 75, 250, 65, 32
        p = [(0,0), (2,h1), (4,h1), (6,h2), (6,0)]
        pts = " ".join(f"{x0+x*sx},{y0-y*sy}" for x, y in p)
        body = f"""
        <polygon points="{pts}" fill="rgba(37,99,235,0.16)" stroke="none"/>
        <polyline points="{x0},{y0} {x0+2*sx},{y0-h1*sy} {x0+4*sx},{y0-h1*sy} {x0+6*sx},{y0-h2*sy}" fill="none" stroke="#2563eb" stroke-width="2.8"/>
        <line x1="65" y1="{y0}" x2="495" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x0}" y1="45" x2="{x0}" y2="265" stroke="#0f172a" stroke-width="2"/>
        <circle cx="{x0+2*sx}" cy="{y0-h1*sy}" r="4" fill="#dc2626"/>
        <circle cx="{x0+4*sx}" cy="{y0-h1*sy}" r="4" fill="#dc2626"/>
        <circle cx="{x0+6*sx}" cy="{y0-h2*sy}" r="4" fill="#dc2626"/>
        <text x="275" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Piecewise Linear Function y = f(x)</text>
        <text x="{x0+2*sx}" y="{y0+16}" text-anchor="middle" font-size="11" fill="#0f172a">2</text>
        <text x="{x0+4*sx}" y="{y0+16}" text-anchor="middle" font-size="11" fill="#0f172a">4</text>
        <text x="{x0+6*sx}" y="{y0+16}" text-anchor="middle" font-size="11" fill="#0f172a">6</text>
        <text x="{x0+2*sx}" y="{y0-h1*sy-10}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(2, {h1})</text>
        <text x="{x0+4*sx}" y="{y0-h1*sy-10}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(4, {h1})</text>
        <text x="{x0+6*sx-6}" y="{y0-h2*sy-10}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(6, {h2})</text>
        <text x="485" y="{y0+16}" font-size="12" font-weight="600" fill="#0f172a">x</text>
        <text x="{x0-12}" y="55" font-size="12" font-weight="600" fill="#0f172a">y</text>
        """
        imgs = _write_svg(f"dg_ma_int_{i:02d}.svg", 540, 290, body, f"Piecewise linear plot through (0,0), (2,{h1}), (4,{h1}), (6,{h2})")
        out.append(make_nat(
            f"MK-DG-MA01-{i:02d}", "DG-MA01", 2, "Engineering Mathematics", "Calculus",
            f"For the piecewise linear continuous function $y = f(x)$ shown above passing through $(0,0)$, $(2,{h1})$, $(4,{h1})$, and $(6,{h2})$, evaluate the definite integral $\\int_0^6 f(x)\\,dx$ (rounded to 1 decimal place).",
            area, tol=0.1, precision=1,
            explanation=f"Area under $f(x)$ $= \\frac{{1}}{{2}}(2)({h1}) + (2)({h1}) + \\frac{{1}}{{2}}(2)({h1}+{h2}) = {area:.1f}$.",
            images=imgs, difficulty=1
        ))

    # =========================================================================
    # 12. GENERAL APTITUDE — Grouped Bar Chart & Quantitative Geometry (1m & 2m MCQ, 20 vars)
    # =========================================================================
    for i in range(10):
        a1, a2, a3 = 40 + (i % 4) * 10, 55 + (i % 3) * 15, 70 + (i % 5) * 10
        b1, b2, b3 = 30 + (i % 3) * 10, 45 + (i % 4) * 10, 90 + (i % 3) * 15
        tot_a = a1 + a2 + a3
        tot_b = b1 + b2 + b3
        pct_diff = ((tot_b - tot_a) / tot_a) * 100.0
        # Draw crisp grouped bar chart across Q1, Q2, Q3
        x0, y0 = 70, 260
        scale = 1.6
        bars = ""
        for idx, (va, vb, qlbl) in enumerate([(a1,b1,"Q1"), (a2,b2,"Q2"), (a3,b3,"Q3")]):
            bx = 120 + idx * 125
            ha, hb = va * scale, vb * scale
            bars += f'<rect x="{bx}" y="{y0-ha:.1f}" width="36" height="{ha:.1f}" fill="#3b82f6"/>\n'
            bars += f'<rect x="{bx+42}" y="{y0-hb:.1f}" width="36" height="{hb:.1f}" fill="#f59e0b"/>\n'
            bars += f'<text x="{bx+18}" y="{y0-ha-6:.1f}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">{va}</text>\n'
            bars += f'<text x="{bx+60}" y="{y0-hb-6:.1f}" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">{vb}</text>\n'
            bars += f'<text x="{bx+39}" y="{y0+18}" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">{qlbl}</text>\n'
        body = f"""
        <rect x="{x0}" y="45" width="420" height="{y0-45}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        {bars}
        <line x1="{x0}" y1="{y0}" x2="490" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <line x1="{x0}" y1="45" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>
        <text x="280" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Quarterly Alloy Output (tonnes)</text>
        <rect x="330" y="56" width="12" height="12" fill="#3b82f6"/><text x="347" y="66" font-size="11" fill="#0f172a">Plant A</text>
        <rect x="415" y="56" width="12" height="12" fill="#f59e0b"/><text x="432" y="66" font-size="11" fill="#0f172a">Plant B</text>
        """
        imgs = _write_svg(f"dg_ga_bar_{i:02d}.svg", 540, 295, body, f"Grouped bar chart of Plant A ({a1},{a2},{a3}) and Plant B ({b1},{b2},{b3})")
        out.append(make_num_mcq(
            f"MK-DG-GA01-{i:02d}", "DG-GA01", 2, "General Aptitude", "Quantitative Aptitude",
            "Based on the quarterly steel output chart shown above, by what percentage does Plant B's combined 3-quarter output differ from Plant A's combined 3-quarter output (positive if Plant B is higher)?",
            pct_diff, [pct_diff * 0.65, pct_diff + 12.5, ((tot_b - tot_a) / tot_b) * 100.0],
            lambda v: f"{v:+.1f}%",
            f"Total A $= {a1}+{a2}+{a3}={tot_a}$; Total B $= {b1}+{b2}+{b3}={tot_b}$. Percentage difference $= \\frac{{{tot_b}-{tot_a}}}{{{tot_a}}}\\times 100 = {pct_diff:+.1f}\\%$.",
            rng, images=imgs, difficulty=2
        ))

    for i in range(10):
        # Shaded region: square of side s with inscribed quarter-circles or circle
        s = 8 + (i % 5) * 2
        shaded = (s * s) * (1.0 - math.pi / 4.0)
        body = f"""
        <rect x="170" y="55" width="200" height="200" fill="#93c5fd" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="270" cy="155" r="100" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
        <text x="270" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Shaded Corner Regions Around Inscribed Circle</text>
        <text x="270" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Square Side a = {s} cm</text>
        <text x="270" y="160" text-anchor="middle" font-size="12" fill="#475569">Inscribed Circle (Unshaded)</text>
        """
        imgs = _write_svg(f"dg_ga_geom_{i:02d}.svg", 540, 295, body, f"Square of side {s} cm with inscribed unshaded circle and shaded corners")
        out.append(make_num_mcq(
            f"MK-DG-GA02-{i:02d}", "DG-GA02", 1, "General Aptitude", "Spatial & Mensuration",
            f"A circle is inscribed inside a square of side $a = {s}\\text{{ cm}}$ as shown above. What is the total area (in $\\text{{cm}}^2$) of the shaded corner regions (using $\\pi = 3.1416$)?",
            shaded, [s * s * math.pi / 4.0, (s * s) * (1.0 - math.pi / 8.0), shaded * 0.5],
            lambda v: f"{v:.2f} cm²",
            f"Shaded area $= a^2 - \\pi(a/2)^2 = {s}^2(1 - \\pi/4) = {shaded:.2f}\\text{{ cm}}^2$.",
            rng, images=imgs, difficulty=1
        ))

    return out
