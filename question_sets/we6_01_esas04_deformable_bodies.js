window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we6_01_esas04_deformable_bodies",
  "title": "ESAS 04: Mechanics of Deformable Bodies (Strength of Materials)",
  "shortTitle": "WE6 · ESAS 04: Deformable Bodies",
  "subject": "ESAS",
  "weekTag": "Weekly Exam 6 (EE Cebu)",
  "recommendedMinutes": 50,
  "description": "30 Python-verified REE board-exam items targeting Weekly Exam 6 ESAS 04 (Deformable Bodies / Strength of Materials): axial & hollow columns, dual-constraint sizing, punching & double shear, self-weight elongation, composite members, thermal gaps, Poisson & elastic constants, thin-walled vessels with weld efficiency, torsion twist & power shafts, helical springs, flexure & transverse shear, beam deflection scaling, eccentric columns, Mohr's circle, brittle vs. ductile failure, and Euler buckling.",
  "codes": {
    "Engineering Mechanics & Strength of Materials": "ESAS 04"
  },
  "questions": [
    {
      "id": "we6db-01",
      "number": 1,
      "subtopic": "Axial Stress & Hollow Columns",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Axial Stress & Hollow Columns"
      ],
      "category": "Computation",
      "twistType": "Diameter-vs-Radius Area Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A hollow cast-iron column with an **outside diameter of $120\\text{ mm}$** supports a concentric axial compressive load of **$320\\text{ kN}$**. If the allowable compressive stress is **$65\\text{ MPa}$**, what is the **largest permissible inside diameter** of the column?",
      "choices": [
        "$45.09\\text{ mm}$",
        "$40.83\\text{ mm}$",
        "$106.14\\text{ mm}$",
        "$90.18\\text{ mm}$"
      ],
      "answerIndex": 3,
      "solution": "For a hollow circular section, $A = \\dfrac{\\pi}{4}(D_o^2 - D_i^2)$ and $\\sigma = \\dfrac{P}{A} \\le 65\\text{ MPa}$ ($1\\text{ MPa} = 1\\text{ N/mm}^2$). Required cross-sectional area: $$A = \\frac{320{,}000\\text{ N}}{65\\text{ N/mm}^2} = 4923.08\\text{ mm}^2$$ Solving for $D_i$: $$D_i = \\sqrt{D_o^2 - \\frac{4A}{\\pi}} = \\sqrt{120^2 - \\frac{4(4923.08)}{\\pi}} = \\sqrt{14{,}400 - 6268.26} = 90.18\\text{ mm}$$",
      "calculatorTip": "Keep force in $\\text{N}$, stress in $\\text{MPa}$, and diameters in $\\text{mm}$—all units cancel cleanly without powers of 10! Check $D_i < D_o$ before locking your answer.",
      "trap": "Choice A ($45.09\\text{ mm}$) forgets to double the inner radius; Choice B ($40.83\\text{ mm}$) wrongly subtracts $D_o - d_{\\text{eq}}$ instead of taking $\\sqrt{D_o^2 - d_{\\text{eq}}^2}$; Choice C drops a factor of 2."
    },
    {
      "id": "we6db-02",
      "number": 2,
      "subtopic": "Dual-Constraint Axial Design",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Dual-Constraint Axial Design"
      ],
      "category": "Computation",
      "twistType": "Governing-Limit Selection Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A vertical steel wire **$12\\text{ m}$ long** ($E = 200\\text{ GPa}$) carries a tensile load of **$3.0\\text{ kN}$** (neglecting its own weight). What is the **minimum required wire diameter** so that the tensile stress does not exceed **$150\\text{ MPa}$** **and** total elongation does not exceed **$4.5\\text{ mm}$**?",
      "choices": [
        "$5.05\\text{ mm}$",
        "$6.00\\text{ mm}$",
        "$7.14\\text{ mm}$",
        "$10.09\\text{ mm}$"
      ],
      "answerIndex": 2,
      "solution": "You must check **both** limits and pick the **larger** minimum diameter so neither limit is violated.\n\n1. **Strength limit ($\\sigma \\le 150\\text{ MPa}$):** $$d_1 = \\sqrt{\\frac{4P}{\\pi \\sigma}} = \\sqrt{\\frac{4(3000)}{\\pi(150)}} = 5.05\\text{ mm}$$\n2. **Stiffness limit ($\\delta = \\dfrac{PL}{AE} \\le 4.5\\text{ mm}$):** $$d_2 = \\sqrt{\\frac{4PL}{\\pi E \\delta}} = \\sqrt{\\frac{4(3000)(12{,}000)}{\\pi(200{,}000)(4.5)}} = 7.14\\text{ mm}$$\n\nElongation governs, so the wire needs at least **$7.14\\text{ mm}$**.",
      "calculatorTip": "In dual-constraint sizing, compute both required diameters and ALWAYS choose the **maximum** ($\\max(d_1, d_2)$). If you pick the smaller one, it violates the tighter limit!",
      "trap": "Choice A ($5.05\\text{ mm}$) only checks stress—at that diameter the wire stretches $9.0\\text{ mm}$, double the $4.5\\text{ mm}$ limit! Choice D overestimates by $\\sqrt{2}$."
    },
    {
      "id": "we6db-03",
      "number": 3,
      "subtopic": "Punching Shear & Bearing Stress",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Punching Shear & Bearing Stress"
      ],
      "category": "Computation",
      "twistType": "Punch-Area vs. Shear-Perimeter Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A circular steel punch can safely sustain a maximum compressive stress of **$750\\text{ MPa}$**. What is the **smallest hole diameter** it can punch through a **$12\\text{ mm}$-thick** steel plate whose ultimate shearing strength is **$300\\text{ MPa}$**?",
      "choices": [
        "$9.6\\text{ mm}$",
        "$19.2\\text{ mm}$",
        "$4.8\\text{ mm}$",
        "$30.0\\text{ mm}$"
      ],
      "answerIndex": 1,
      "solution": "Equate the maximum compressive force the punch can carry ($P_{\\text{punch}} = \\sigma_c \\cdot \\dfrac{\\pi}{4}d^2$) to the force required to shear the cylindrical slug perimeter ($P_{\\text{shear}} = \\tau_u \\cdot \\pi d t$): $$\\sigma_c \\frac{\\pi d^2}{4} = \\tau_u \\pi d t \\implies d_{\\min} = \\frac{4 t \\tau_u}{\\sigma_c} = \\frac{4(12)(300)}{750} = 19.2\\text{ mm}$$",
      "calculatorTip": "Lock in the clean ratio $d_{\\min} = \\dfrac{4 t \\tau}{\\sigma_c}$. Notice $\\pi$ and one factor of $d$ cancel immediately!",
      "trap": "Choice C ($4.8\\text{ mm}$) drops the factor of $4$ from $\\pi d^2/4$; Choice A ($9.6\\text{ mm}$) confuses radius with diameter; Choice D ($30.0\\text{ mm}$) inverts $\\sigma_c/\\tau_u$."
    },
    {
      "id": "we6db-04",
      "number": 4,
      "subtopic": "Single vs. Double Shear",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Single vs. Double Shear"
      ],
      "category": "Computation",
      "twistType": "Shear-Plane Counting Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A $16\\text{ mm}$-diameter bolt connects a flat tie bar inside a forked **clevis** (so the bolt is loaded in **double shear**). If the axial tension in the tie bar is **$48\\text{ kN}$**, what is the **average shear stress** in the bolt?",
      "choices": [
        "$119.4\\text{ MPa}$",
        "$238.7\\text{ MPa}$",
        "$59.7\\text{ MPa}$",
        "$95.5\\text{ MPa}$"
      ],
      "answerIndex": 0,
      "solution": "In **double shear**, two circular cross-sections of the bolt resist the load simultaneously, so the resisting shear area is $2A = 2\\left(\\dfrac{\\pi}{4}d^2\\right) = \\dfrac{\\pi}{2}(16)^2 = 402.12\\text{ mm}^2$. $$\\tau = \\frac{P}{2A} = \\frac{48{,}000}{402.12} = 119.4\\text{ MPa}$$",
      "calculatorTip": "Count how many cuts would be needed to pull the joint completely apart: 1 cut = single shear ($P/A$); 2 cuts (clevis/double lap) = double shear ($P/(2A)$).",
      "trap": "Choice B ($238.7\\text{ MPa}$) uses single-shear area $A$ instead of $2A$—the #1 bolted-joint exam mistake! Choice C divides by $4$ instead of $2$."
    },
    {
      "id": "we6db-05",
      "number": 5,
      "subtopic": "Hooke's Law & Axial Elongation",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Hooke's Law & Axial Elongation"
      ],
      "category": "Computation",
      "twistType": "Unit-Order Magnitude Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A **$100\\text{ m}$** steel surveyor's tape ($E = 200\\text{ GPa}$) has an effective rectangular cross-section **$12\\text{ mm}$ wide by $0.25\\text{ mm}$ thick**. If the tape is **$2.0\\text{ mm}$ too short** at zero pull, what tensile pull force must be applied to stretch it to its exact nominal length?",
      "choices": [
        "$1.2\\text{ N}$",
        "$60.0\\text{ N}$",
        "$120\\text{ N}$",
        "$12.0\\text{ N}$"
      ],
      "answerIndex": 3,
      "solution": "Cross-sectional area $A = 12 \\times 0.25 = 3.0\\text{ mm}^2$, length $L = 100\\text{ m} = 100{,}000\\text{ mm}$, and $E = 200\\text{ GPa} = 200{,}000\\text{ N/mm}^2$. From $\\delta = \\dfrac{PL}{AE}$: $$P = \\frac{AE\\delta}{L} = \\frac{(3.0)(200{,}000)(2.0)}{100{,}000} = 12.0\\text{ N}$$",
      "calculatorTip": "Convert everything to $\\text{N}$ and $\\text{mm}$: $1\\text{ GPa} = 1000\\text{ N/mm}^2$, $1\\text{ m} = 1000\\text{ mm}$. Then $100{,}000$ cancels cleanly with $200{,}000$ to leave $2 \\times 3 \\times 2 = 12\\text{ N}$!",
      "trap": "Choice C ($120\\text{ N}$) and Choice A ($1.2\\text{ N}$) come from a $10\\times$ power-of-ten slip when mixing meters with millimeters."
    },
    {
      "id": "we6db-06",
      "number": 6,
      "subtopic": "Self-Weight Axial Elongation",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Self-Weight Axial Elongation"
      ],
      "category": "Computation",
      "twistType": "Half-Factor Self-Weight Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A vertical steel mine-hoist cable **$400\\text{ m}$ long** ($A = 200\\text{ mm}^2$, $E = 200\\text{ GPa}$, density $\\rho = 7850\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$) supports an end load of **$20\\text{ kN}$**. Including the cable's **own weight**, what is its **total elongation**?",
      "choices": [
        "$200.0\\text{ mm}$",
        "$230.8\\text{ mm}$",
        "$261.6\\text{ mm}$",
        "$30.8\\text{ mm}$"
      ],
      "answerIndex": 1,
      "solution": "Total elongation equals end-load stretch plus self-weight stretch. Because the cable's own weight acts linearly from zero at the bottom to $W$ at the top, its average internal tension is $W/2$: $$W = \\rho g A L = (7850)(9.81)(200 \\times 10^{-6})(400) = 6160.68\\text{ N}$$ $$\\delta_{\\text{load}} = \\frac{PL}{AE} = \\frac{(20{,}000)(400{,}000)}{(200)(200{,}000)} = 200.00\\text{ mm}$$ $$\\delta_{\\text{sw}} = \\frac{WL}{2AE} = \\frac{(6160.68)(400{,}000)}{2(200)(200{,}000)} = 30.80\\text{ mm}$$ $$\\delta_{\\text{total}} = 200.00 + 30.80 = 230.8\\text{ mm}$$",
      "calculatorTip": "Remember the shortcut $\\delta_{\\text{sw}} = \\dfrac{\\gamma L^2}{2E}$—area $A$ cancels out completely from self-weight stretch! And NEVER forget the **2** in the denominator.",
      "trap": "Choice C ($261.6\\text{ mm}$) forgets the factor of $1/2$ and treats the entire cable weight as hanging from the bottom tip; Choice A ($200.0\\text{ mm}$) ignores self-weight; Choice D ($30.8\\text{ mm}$) ignores the $20\\text{ kN}$ end load."
    },
    {
      "id": "we6db-07",
      "number": 7,
      "subtopic": "Composite Axial Members",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Composite Axial Members"
      ],
      "category": "Computation",
      "twistType": "Compatibility-Strain Governing Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A **$60\\text{ mm}$-diameter solid steel core** ($E_s = 200\\text{ GPa}$, $\\sigma_{s,\\text{all}} = 140\\text{ MPa}$) is tightly encased in a **$10\\text{ mm}$-thick cast-iron sleeve** ($E_i = 100\\text{ GPa}$, $\\sigma_{i,\\text{all}} = 60\\text{ MPa}$). Both materials share the load equally in strain under a rigid cap. What is the **maximum safe axial compressive load**?",
      "choices": [
        "$471.2\\text{ kN}$",
        "$527.8\\text{ kN}$",
        "$549.8\\text{ kN}$",
        "$339.3\\text{ kN}$"
      ],
      "answerIndex": 0,
      "solution": "Compatibility forces equal axial strain: $\\varepsilon_s = \\varepsilon_i \\implies \\dfrac{\\sigma_s}{E_s} = \\dfrac{\\sigma_i}{E_i} \\implies \\sigma_s = 2\\sigma_i$.\n\nCheck which material hits its limit first:\n- If $\\sigma_i = 60\\text{ MPa}$, then $\\sigma_s = 120\\text{ MPa} \\le 140\\text{ MPa}$ (safe!).\n- If $\\sigma_s = 140\\text{ MPa}$, then $\\sigma_i = 70\\text{ MPa} > 60\\text{ MPa}$ (overstresses iron!).\n\nSo **cast iron governs** ($\\sigma_i = 60\\text{ MPa}$, $\\sigma_s = 120\\text{ MPa}$). With $A_s = \\frac{\\pi}{4}(60)^2 = 2827.43\\text{ mm}^2$ and $A_i = \\frac{\\pi}{4}(80^2 - 60^2) = 2199.11\\text{ mm}^2$: $$P_{\\max} = \\sigma_s A_s + \\sigma_i A_i = 120(2827.43) + 60(2199.11) = 471239\\text{ N} = 471.2\\text{ kN}$$",
      "calculatorTip": "Never assume both materials reach their allowable stresses at the same time! Always compare $\\sigma_{\\text{all}}/E$ for each material and use the **smaller allowable strain**.",
      "trap": "Choice B ($527.8\\text{ kN}$) blindly adds $\\sigma_{s,\\text{all}}A_s + \\sigma_{i,\\text{all}}A_i$, violating equal strain; Choice C ($549.8\\text{ kN}$) lets steel govern and overloads the cast-iron shell."
    },
    {
      "id": "we6db-08",
      "number": 8,
      "subtopic": "Thermal Stress & Expansion Gaps",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thermal Stress & Expansion Gaps"
      ],
      "category": "Computation",
      "twistType": "Expansion-Gap Subtraction Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A **$10\\text{ m}$ steel rail** ($E = 200\\text{ GPa}$, $\\alpha = 12 \\times 10^{-6}\\text{ /}^\\circ\\text{C}$) is installed between rigid stops with a **$1.5\\text{ mm}$ clearance gap** at $20^\\circ\\text{C}$. If the temperature rises to **$50^\\circ\\text{C}$**, what compressive thermal stress develops in the rail?",
      "choices": [
        "$0\\text{ MPa}$",
        "$30.0\\text{ MPa}$",
        "$42.0\\text{ MPa}$",
        "$72.0\\text{ MPa}$"
      ],
      "answerIndex": 2,
      "solution": "First compute the **free thermal expansion** for $\\Delta T = 50 - 20 = 30^\\circ\\text{C}$: $$\\delta_T = \\alpha L \\Delta T = (12 \\times 10^{-6})(10{,}000\\text{ mm})(30) = 3.6\\text{ mm}$$ Because the rail can expand freely by $1.5\\text{ mm}$ before touching the rigid stop, only the **prevented expansion** $\\delta_{\\text{rest}} = 3.6 - 1.5 = 2.1\\text{ mm}$ creates stress: $$\\sigma = E\\frac{\\delta_{\\text{rest}}}{L} = (200{,}000)\\frac{2.1}{10{,}000} = 42.0\\text{ MPa}$$",
      "calculatorTip": "When a gap exists, compute $\\delta_T = \\alpha L \\Delta T$ first. If $\\delta_T \\le \\text{gap}$, stress is **zero**! Otherwise, plug $(\\delta_T - \\text{gap})/L$ into $\\sigma = E\\varepsilon$.",
      "trap": "Choice D ($72.0\\text{ MPa}$) ignores the $1.5\\text{ mm}$ gap and uses $\\sigma = E\\alpha\\Delta T$ directly; Choice B ($30.0\\text{ MPa}$) computes stress from the gap itself instead of the blocked expansion."
    },
    {
      "id": "we6db-09",
      "number": 9,
      "subtopic": "Thermal Stress & Expansion Gaps",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thermal Stress & Expansion Gaps"
      ],
      "category": "Concept/Twist",
      "twistType": "Length-Independence Concept Check",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "Two uniform steel bars of the **same alloy** have lengths $L$ and $2L$ and cross-sectional areas $A$ and $3A$, respectively. Both are clamped tightly between **immovable rigid walls with zero gap** and heated through the exact same temperature rise $\\Delta T$. How does the compressive thermal stress in the longer, thicker bar compare with that in the shorter bar (assuming no buckling)?",
      "choices": [
        "It is 6 times larger because both length and area increase.",
        "It is 2 times larger because the longer bar tries to expand twice as much.",
        "It is 1/3 as large because the load spreads over 3 times the area.",
        "It is identical in both bars because $\\sigma = E\\alpha\\Delta T$ is independent of $L$ and $A$."
      ],
      "answerIndex": 3,
      "solution": "When a uniform bar has **zero clearance** between rigid walls, the blocked strain is $\\varepsilon = \\dfrac{\\alpha L \\Delta T}{L} = \\alpha \\Delta T$, so $\\sigma = E\\alpha\\Delta T$. Neither the bar's length $L$ nor its cross-sectional area $A$ affects the **stress**! (By contrast, the **wall reaction force** $F = \\sigma A = E A \\alpha \\Delta T$ *does* triple when $A$ triples.)",
      "calculatorTip": "Separate **stress** ($\\sigma = E\\alpha\\Delta T$, depends only on material and $\\Delta T$) from **force** ($F = EA\\alpha\\Delta T$, scales with $A$) and **free expansion** ($\\delta_T = \\alpha L\\Delta T$, scales with $L$).",
      "trap": "Students routinely confuse the reaction force $F$ (which depends on $A$) or the free expansion $\\delta_T$ (which depends on $L$) with thermal stress $\\sigma$."
    },
    {
      "id": "we6db-10",
      "number": 10,
      "subtopic": "Poisson's Ratio & Elastic Constants",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Poisson's Ratio & Elastic Constants"
      ],
      "category": "Computation",
      "twistType": "Elastic-Modulus Triad Formula",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "An isotropic metal alloy has a Young's modulus **$E = 120\\text{ GPa}$** and a shear modulus **$G = 45\\text{ GPa}$**. Determine its **bulk modulus $K$**.",
      "choices": [
        "$40\\text{ GPa}$",
        "$80\\text{ GPa}$",
        "$120\\text{ GPa}$",
        "$180\\text{ GPa}$"
      ],
      "answerIndex": 2,
      "solution": "First find Poisson's ratio from $E = 2G(1 + \\nu)$: $$1 + \\nu = \\frac{E}{2G} = \\frac{120}{90} = \\frac{4}{3} \\implies \\nu = \\frac{1}{3}$$ Now apply $E = 3K(1 - 2\\nu)$: $$K = \\frac{E}{3(1 - 2\\nu)} = \\frac{120}{3\\left(1 - \\tfrac{2}{3}\\right)} = \\frac{120}{1} = 120\\text{ GPa}$$ (Direct shortcut: $K = \\dfrac{EG}{3(3G - E)} = \\dfrac{120(45)}{3(135 - 120)} = 120\\text{ GPa}$.)",
      "calculatorTip": "Memorize the golden pair $E = 2G(1 + \\nu) = 3K(1 - 2\\nu)$! Bonus sanity check: whenever $\\nu = 1/3$, **$K$ always equals $E$** exactly!",
      "trap": "Choice A ($40\\text{ GPa}$) forgets the $(1 - 2\\nu)$ denominator and just computes $E/3$; Choice B ($80\\text{ GPa}$) uses $(1 - \\nu)$ instead of $(1 - 2\\nu)$."
    },
    {
      "id": "we6db-11",
      "number": 11,
      "subtopic": "Poisson's Ratio & Elastic Constants",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Poisson's Ratio & Elastic Constants"
      ],
      "category": "Concept/Twist",
      "twistType": "Incompressible-Limit & Volumetric-Strain Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "Under uniaxial tension, the fractional volume change of an isotropic linear-elastic bar is $\\varepsilon_v = \\varepsilon_x(1 - 2\\nu)$. What does the upper theoretical limit **$\\nu = 0.5$** for an isotropic material physically signify?",
      "choices": [
        "The material is completely incompressible ($\\varepsilon_v = 0$, bulk modulus $K \\to \\infty$), so its volume stays constant under elastic deformation.",
        "Zero lateral contraction occurs during stretching (like cork).",
        "The shear modulus $G$ becomes larger than Young's modulus $E$.",
        "The material expands sideways when pulled in tension (auxetic behavior)."
      ],
      "answerIndex": 0,
      "solution": "Setting $\\nu = 0.5$ makes $(1 - 2\\nu) = 0$, so the volumetric strain $\\varepsilon_v = \\varepsilon_x(1 - 2\\nu) = 0$ and $K = \\dfrac{E}{3(1 - 2\\nu)} \\to \\infty$. Rubber approaches $\\nu \\approx 0.49$–$0.50$. By contrast, cork has $\\nu \\approx 0$ (no sideways squeeze), and auxetic foams have $\\nu < 0$.",
      "calculatorTip": "Valid isotropic range: $-1 < \\nu \\le 0.5$. Metals sit around $0.25$–$0.35$; cork $\\approx 0$; rubber $\\approx 0.5$ (incompressible).",
      "trap": "Students often mix up $\\nu = 0$ (zero sideways contraction, Choice B) with $\\nu = 0.5$ (zero volume change, Choice A). At $\\nu = 0.5$, sideways shrinkage is half the axial stretch—exact volume preservation!"
    },
    {
      "id": "we6db-12",
      "number": 12,
      "subtopic": "Thin-Walled Pressure Vessels",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thin-Walled Pressure Vessels"
      ],
      "category": "Computation",
      "twistType": "Seam-Efficiency Matching Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A thin-walled cylindrical tank ($D = 800\\text{ mm}$, wall thickness $t = 10\\text{ mm}$) has an allowable plate stress of **$120\\text{ MPa}$**. Its **longitudinal welded seam** has efficiency **$75\\%$**, while its **circumferential (girth) seam** has efficiency **$50\\%$**. What is the **maximum safe internal pressure**?",
      "choices": [
        "$1.50\\text{ MPa}$",
        "$2.25\\text{ MPa}$",
        "$3.00\\text{ MPa}$",
        "$4.50\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "Match each seam to the stress pulling **perpendicular** across it:\n- **Longitudinal seam** is pulled apart by **hoop (tangential) stress**: $$p_1 = \\frac{2 t \\sigma_{\\text{all}} \\eta_{\\text{long}}}{D} = \\frac{2(10)(120)(0.75)}{800} = 2.25\\text{ MPa}$$\n- **Circumferential (girth) seam** is pulled apart by **longitudinal (axial) stress**: $$p_2 = \\frac{4 t \\sigma_{\\text{all}} \\eta_{\\text{girth}}}{D} = \\frac{4(10)(120)(0.50)}{800} = 3.00\\text{ MPa}$$\n\nPick the **smaller** allowable pressure so neither seam ruptures: **$p_{\\max} = 2.25\\text{ MPa}$**.",
      "calculatorTip": "Visual anchor: imagine a hotdog splitting open lengthwise—that's the **longitudinal seam** failing under **hoop stress** ($pD/2t$). Only if $\\eta_{\\text{girth}} < \\frac{1}{2}\\eta_{\\text{long}}$ does the girth seam govern!",
      "trap": "Choice A ($1.50\\text{ MPa}$) applies the $50\\%$ girth efficiency to the hoop stress formula! Choice C ($3.00\\text{ MPa}$) either ignores weld efficiency or picks the larger pressure."
    },
    {
      "id": "we6db-13",
      "number": 13,
      "subtopic": "Thin-Walled Pressure Vessels",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thin-Walled Pressure Vessels"
      ],
      "category": "Concept/Twist",
      "twistType": "Cylinder-vs-Sphere Stress Ratio",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A thin-walled **spherical** tank and a thin-walled **cylindrical** tank have the exact same internal diameter $D$, wall thickness $t$, and internal gauge pressure $p$. How does the **maximum tensile stress** in the sphere compare with that in the cylinder?",
      "choices": [
        "It is equal to the cylinder's hoop stress.",
        "It is twice as large as the cylinder's hoop stress.",
        "It is one-fourth of the cylinder's longitudinal stress.",
        "It is half as large as the cylinder's maximum stress ($\\sigma_{\\text{sphere}} = \\tfrac{1}{2}\\sigma_{\\text{hoop}}$)."
      ],
      "answerIndex": 3,
      "solution": "In a thin-walled cylinder, $\\sigma_{\\text{hoop}} = \\dfrac{pD}{2t}$ and $\\sigma_{\\text{long}} = \\dfrac{pD}{4t}$, so the maximum stress is $\\dfrac{pD}{2t}$. In a thin-walled sphere, the membrane stress in every direction is $\\sigma_{\\text{sphere}} = \\dfrac{pD}{4t}$—exactly **half** of a cylinder's hoop stress (and equal to the cylinder's longitudinal stress).",
      "calculatorTip": "Cylinder max = $pD/(2t)$; Sphere = $pD/(4t)$. That's why high-pressure LPG storage spheres use half the wall thickness of an equal-diameter cylinder!",
      "trap": "Students sometimes invert the $2$ and $4$ or confuse the cylinder's longitudinal stress ($pD/4t$) with its governing hoop stress ($pD/2t$)."
    },
    {
      "id": "we6db-14",
      "number": 14,
      "subtopic": "Torsion of Circular Shafts",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Torsion of Circular Shafts"
      ],
      "category": "Computation",
      "twistType": "Torque-Elimination & Degrees-to-Radians Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A **$3.0\\text{ m}$-long** solid steel shaft ($G = 80\\text{ GPa}$) twists through **$4^\\circ$** while experiencing a maximum surface shear stress of **$60\\text{ MPa}$**. Without knowing the applied torque, what is the **diameter** of the shaft?",
      "choices": [
        "$32.23\\text{ mm}$",
        "$96.69\\text{ mm}$",
        "$64.46\\text{ mm}$",
        "$1.12\\text{ mm}$"
      ],
      "answerIndex": 2,
      "solution": "Combine $\\tau = \\dfrac{T r}{J}$ and $\\theta = \\dfrac{T L}{J G}$ to eliminate $T/J$: $$\\frac{\\tau}{r} = \\frac{G\\theta}{L} \\implies D = 2r = \\frac{2 L \\tau}{G \\theta}$$ Convert $\\theta = 4^\\circ = 4 \\times \\dfrac{\\pi}{180} = 0.06981\\text{ rad}$: $$D = \\frac{2(3000)(60)}{(80{,}000)(0.06981)} = 64.46\\text{ mm}$$",
      "calculatorTip": "Golden Excel torsion identity: $\\dfrac{\\tau}{r} = \\dfrac{G\\theta}{L}$ (works for BOTH solid and hollow shafts because $T/J$ cancels!). ALWAYS convert $\\theta$ to **radians**.",
      "trap": "Choice A ($32.23\\text{ mm}$) solves for the **radius** $r$ and forgets to multiply by $2$; Choice D ($1.12\\text{ mm}$) plugs $4^\\circ$ directly without converting to radians!"
    },
    {
      "id": "we6db-15",
      "number": 15,
      "subtopic": "Torsion Angle of Twist",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Torsion Angle of Twist"
      ],
      "category": "Computation",
      "twistType": "Polar-Moment 32-vs-16 & Fourth-Root Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "What is the **minimum diameter** of a solid steel shaft ($G = 83\\text{ GPa}$) that will **not twist more than $2.5^\\circ$** over a **$5.0\\text{ m}$** length when transmitting a torque of **$12\\text{ kN}\\cdot\\text{m}$**?",
      "choices": [
        "$114.0\\text{ mm}$",
        "$95.8\\text{ mm}$",
        "$135.7\\text{ mm}$",
        "$87.4\\text{ mm}$"
      ],
      "answerIndex": 0,
      "solution": "Convert units to $\\text{N}$ and $\\text{mm}$: $T = 12 \\times 10^6\\text{ N}\\cdot\\text{mm}$, $L = 5000\\text{ mm}$, $G = 83{,}000\\text{ MPa}$, $\\theta = 2.5^\\circ \\times \\frac{\\pi}{180} = 0.04363\\text{ rad}$. With $J = \\dfrac{\\pi D^4}{32}$: $$\\theta = \\frac{32 T L}{\\pi D^4 G} \\implies D = \\left(\\frac{32(12 \\times 10^6)(5000)}{\\pi(83{,}000)(0.04363)}\\right)^{1/4} = 114.0\\text{ mm}$$",
      "calculatorTip": "Keep solid shaft constants straight: $J = \\pi D^4/32$ (twist uses **32** and a **fourth root**), while $\\tau_{\\max} = 16T/(\\pi D^3)$ (stress uses **16** and a **cube root**).",
      "trap": "Choice B ($95.8\\text{ mm}$) mistakenly uses $16$ instead of $32$ in $J$; Choice C ($135.7\\text{ mm}$) uses $64$ (the bending $I = \\pi D^4/64$ formula!)."
    },
    {
      "id": "we6db-16",
      "number": 16,
      "subtopic": "Power Transmission in Shafts",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Power Transmission in Shafts"
      ],
      "category": "Computation",
      "twistType": "RPM-to-rad/s Conversion Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A **$60\\text{ mm}$-diameter** solid steel motor shaft transmits **$90\\text{ kW}$** at **$300\\text{ rpm}$**. What is the **maximum torsional shear stress** developed in the shaft?",
      "choices": [
        "$33.8\\text{ MPa}$",
        "$135.1\\text{ MPa}$",
        "$42.4\\text{ MPa}$",
        "$67.5\\text{ MPa}$"
      ],
      "answerIndex": 3,
      "solution": "Convert speed to $\\text{rad/s}$: $\\omega = \\dfrac{2\\pi N}{60} = \\dfrac{2\\pi(300)}{60} = 10\\pi\\text{ rad/s}$. Torque is: $$T = \\frac{P}{\\omega} = \\frac{90{,}000}{10\\pi} = 2864.79\\text{ N}\\cdot\\text{m} = 2,864,789\\text{ N}\\cdot\\text{mm}$$ Maximum shear stress: $$\\tau_{\\max} = \\frac{16 T}{\\pi D^3} = \\frac{16(2864789.0)}{\\pi(60)^3} = 67.5\\text{ MPa}$$",
      "calculatorTip": "Fast power-to-torque check: $T(\\text{N}\\cdot\\text{m}) = \\dfrac{9549.3 \\times P_{\\text{kW}}}{\\text{rpm}}$. Here $9549.3 \\times 90 / 300 = 2864.8\\text{ N}\\cdot\\text{m}$!",
      "trap": "Choice A ($33.8\\text{ MPa}$) uses $8T/(\\pi D^3)$ instead of $16T/(\\pi D^3)$; Choice B ($135.1\\text{ MPa}$) uses $32$ instead of $16$ (confusing $J$ with $J/c$)."
    },
    {
      "id": "we6db-17",
      "number": 17,
      "subtopic": "Hollow vs. Solid Shafts",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Hollow vs. Solid Shafts"
      ],
      "category": "Concept/Twist",
      "twistType": "Outer-Fiber Efficiency Principle",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "For the **same material, length, and cross-sectional area (same weight)**, why can a **hollow** circular shaft transmit substantially more torque than a **solid** circular shaft without exceeding the allowable shear stress?",
      "choices": [
        "Because torsional shear stress is uniformly constant across a hollow wall, whereas it is parabolic in a solid shaft.",
        "Because torsional shear stress increases linearly with radius ($\\tau = Tr/J$), so placing the material at a larger outer radius greatly increases $J/c$.",
        "Because removing the center eliminates axial normal stress caused by pure torsion.",
        "Because a hollow shaft has a larger shear modulus $G$ than a solid shaft of the same steel."
      ],
      "answerIndex": 1,
      "solution": "In elastic torsion, $\\tau(r) = \\dfrac{Tr}{J}$ is **zero at the center** and **maximum at the outer surface**. The core material of a solid shaft does very little work; moving that same area outward increases both the polar moment $J$ and the polar section modulus $J/c$, allowing higher torque per kilogram of metal.",
      "calculatorTip": "Remember the torque-capacity ratio for equal area: a hollow shaft always beats a solid shaft of the same weight in both strength ($J/c$) and stiffness ($J$).",
      "trap": "Choice A is false—stress still varies linearly with $r$ across the hollow wall (just over a narrower band from $r_i$ to $r_o$); Choice D is false because $G$ is a material property, not a geometry property."
    },
    {
      "id": "we6db-18",
      "number": 18,
      "subtopic": "Helical Springs",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Helical Springs"
      ],
      "category": "Computation",
      "twistType": "Coil-Radius (64R³) vs. Coil-Diameter (8D³) Trap",
      "sourceTag": "WE6 ESAS 04 Original (Excel Strength Alignment)",
      "prompt": "A close-coiled helical steel spring ($G = 80\\text{ GPa}$) consists of **$20$ active turns** of **$12\\text{ mm}$-diameter** wire wound to a **mean coil radius of $75\\text{ mm}$**. How much does the spring deflect under an axial load of **$900\\text{ N}$**?",
      "choices": [
        "$36.6\\text{ mm}$",
        "$146.5\\text{ mm}$",
        "$293.0\\text{ mm}$",
        "$585.9\\text{ mm}$"
      ],
      "answerIndex": 2,
      "solution": "Use the close-coiled helical spring deflection formula with **mean coil radius** $R = 75\\text{ mm}$: $$\\delta = \\frac{64 P R^3 n}{G d^4} = \\frac{64(900)(75)^3(20)}{(80{,}000)(12)^4} = \\frac{4.86 \\times 10^{11}}{1.65888 \\times 10^9} = 293.0\\text{ mm}$$ (Equivalently, using mean coil **diameter** $D = 2R = 150\\text{ mm}$, $\\delta = \\dfrac{8 P D^3 n}{G d^4} = 293.0\\text{ mm}$.)",
      "calculatorTip": "Memorize BOTH forms cleanly: **$64 R^3$** for coil **radius**, **$8 D^3$** for coil **diameter** (because $(2R)^3 = 8R^3$ and $8 \\times 8 = 64$!).",
      "trap": "Choice A ($36.6\\text{ mm}$) plugs the radius $R = 75\\text{ mm}$ into the $8 D^3$ formula—off by $8\\times$! Choice B ($146.5\\text{ mm}$) uses $32$ instead of $64$."
    },
    {
      "id": "we6db-19",
      "number": 19,
      "subtopic": "Helical Springs",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Helical Springs"
      ],
      "category": "Concept/Twist",
      "twistType": "Cut-Spring Stiffness Scaling Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A uniform close-coiled helical spring has stiffness **$k$**. It is cut cleanly into **two equal halves**, and the two halves are then mounted **side-by-side in parallel**. What is the **equivalent stiffness** of the parallel pair?",
      "choices": [
        "$4k$",
        "$2k$",
        "$k$",
        "$k/2$"
      ],
      "answerIndex": 0,
      "solution": "Spring stiffness is $k = \\dfrac{G d^4}{64 R^3 n} \\propto \\dfrac{1}{n}$. Cutting the spring into two equal halves halves the number of active turns ($n/2$), which **doubles** each half's stiffness to $k_{\\text{half}} = 2k$. Mounting the two halves in **parallel** adds their stiffnesses: $$k_{\\text{eq}} = 2k + 2k = 4k$$",
      "calculatorTip": "Cutting a spring into $m$ equal pieces multiplies each piece's stiffness by $m$ ($k_{\\text{piece}} = mk$). Put all $m$ pieces in parallel $\\implies k_{\\text{eq}} = m^2 k$!",
      "trap": "Choice C ($k$) assumes cutting and putting side-by-side cancels out; Choice B ($2k$) remembers that each half is $2k$ (or parallel doubles $k$) but forgets the other factor of $2$."
    },
    {
      "id": "we6db-20",
      "number": 20,
      "subtopic": "Beam Bending (Flexure)",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Beam Bending (Flexure)"
      ],
      "category": "Computation",
      "twistType": "Section-Modulus Orientation & Moment Formula Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A simply supported timber beam spans **$4.0\\text{ m}$** and carries a uniform distributed load of **$6.0\\text{ kN/m}$** across its entire length. Its rectangular cross-section is **$100\\text{ mm}$ wide by $200\\text{ mm}$ deep** (standing on edge). What is the **maximum flexural (bending) stress** in the beam?",
      "choices": [
        "$9.0\\text{ MPa}$",
        "$18.0\\text{ MPa}$",
        "$36.0\\text{ MPa}$",
        "$72.0\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "Maximum bending moment at midspan for a simply supported beam with UDL: $$M_{\\max} = \\frac{w L^2}{8} = \\frac{(6.0)(4.0)^2}{8} = 12.0\\text{ kN}\\cdot\\text{m} = 12 \\times 10^6\\text{ N}\\cdot\\text{mm}$$ Section modulus for a rectangle with vertical depth $h = 200\\text{ mm}$: $$S = \\frac{I}{c} = \\frac{b h^2}{6} = \\frac{(100)(200)^2}{6} = 666{,}667\\text{ mm}^3$$ $$\\sigma_{\\max} = \\frac{M_{\\max}}{S} = \\frac{12 \\times 10^6}{666{,}667} = 18.0\\text{ MPa}$$",
      "calculatorTip": "For rectangles, always square the **vertical depth** ($h$) in $S = bh^2/6$. Standing a $100 \\times 200$ joist on edge cuts bending stress in **half** compared to laying it flat!",
      "trap": "Choice C ($36.0\\text{ MPa}$) swaps $b$ and $h$ (laying the beam flat) or uses $wL^2/4$; Choice A ($9.0\\text{ MPa}$) divides by $12$ instead of $6$ (forgetting $c = h/2$)."
    },
    {
      "id": "we6db-21",
      "number": 21,
      "subtopic": "Transverse Shear in Beams",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Transverse Shear in Beams"
      ],
      "category": "Computation",
      "twistType": "Average-vs-Peak Shear Factor Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A rectangular beam (**$100\\text{ mm}$ wide $\\times$ $150\\text{ mm}$ deep**) resists a vertical transverse shear force of **$36\\text{ kN}$**. What is the **maximum horizontal shear stress** at its neutral axis?",
      "choices": [
        "$2.4\\text{ MPa}$",
        "$3.2\\text{ MPa}$",
        "$4.8\\text{ MPa}$",
        "$3.6\\text{ MPa}$"
      ],
      "answerIndex": 3,
      "solution": "For any solid **rectangular** beam, the transverse shear stress follows a parabolic profile—**zero** at the top and bottom edges and peaking at the **neutral axis** at $\\frac{3}{2}$ times the average shear stress: $$\\tau_{\\max} = \\frac{3V}{2bh} = \\frac{3(36{,}000)}{2(100)(150)} = 3.6\\text{ MPa}$$",
      "calculatorTip": "Memorize both board-favorite peak factors: **Rectangle $= \\dfrac{3V}{2A}$ ($1.5\\tau_{\\text{avg}}$)**; **Solid circle $= \\dfrac{4V}{3A}$ ($1.333\\tau_{\\text{avg}}$)**.",
      "trap": "Choice A ($2.4\\text{ MPa}$) computes only the average shear $V/A$; Choice B ($3.2\\text{ MPa}$) accidentally uses the circular-section factor $4/3$ instead of $3/2$."
    },
    {
      "id": "we6db-22",
      "number": 22,
      "subtopic": "Shear & Bending Moment Diagrams",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Shear & Bending Moment Diagrams"
      ],
      "category": "Concept/Twist",
      "twistType": "Zero-Shear Maximum-Moment Rule",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "Along a loaded beam segment with no concentrated couples, the shear diagram crosses **zero** smoothly from positive to negative at distance $x = x_0$. What occurs on the **bending moment diagram** at $x = x_0$?",
      "choices": [
        "The bending moment must equal zero (a point of inflection).",
        "The bending moment has a sudden vertical jump discontinuity.",
        "The bending moment reaches a local maximum because $dM/dx = V = 0$ and $d^2M/dx^2 < 0$.",
        "The beam's transverse shear stress reaches its largest value at $x_0$."
      ],
      "answerIndex": 2,
      "solution": "Because $\\dfrac{dM}{dx} = V$, wherever shear crosses zero from positive to negative, the slope of the moment curve changes from positive to negative—identifying a **local maximum bending moment** (the critical section for bending design). A vertical jump in $M$ happens only at a concentrated **couple moment**, and a zero crossing of $M$ (not $V$) is an inflection point.",
      "calculatorTip": "Differential ladder from load to deflection: $w \\leftarrow V \\leftarrow M \\leftarrow \\theta \\leftarrow y$ (integrate going right, differentiate going left). Zero shear = peak moment!",
      "trap": "Choice A confuses zero shear (maximum $M$) with zero moment (point of inflection); Choice D is completely backwards—if $V = 0$ at $x_0$, transverse shear stress is also zero there!"
    },
    {
      "id": "we6db-23",
      "number": 23,
      "subtopic": "Beam Deflection & Stiffness",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Beam Deflection & Stiffness"
      ],
      "category": "Concept/Twist",
      "twistType": "Cubic Length-and-Depth Scaling Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A rectangular cantilever beam of length $L$, width $b$, and depth $h$ deflects by **$\\delta_0$** under a tip point load $P$. If you **double the beam length** to $2L$ and simultaneously **double its depth** to $2h$ (keeping $P$, $b$, and $E$ unchanged), what is the new tip deflection?",
      "choices": [
        "$\\delta_0$ (unchanged)",
        "$2\\delta_0$",
        "$4\\delta_0$",
        "$\\delta_0 / 2$"
      ],
      "answerIndex": 0,
      "solution": "The tip deflection of a cantilever under an end point load is: $$\\delta = \\frac{P L^3}{3 E I}, \\qquad I = \\frac{b h^3}{12}$$ Notice $\\delta \\propto \\dfrac{L^3}{h^3}$. Doubling $L$ multiplies $\\delta$ by $2^3 = 8$, while doubling the vertical depth $h$ increases $I$ by $2^3 = 8$ (dividing $\\delta$ by $8$). The two factors of $8$ cancel exactly, leaving **$\\delta_{\\text{new}} = \\delta_0$**!",
      "calculatorTip": "Check exponents fast: point-load deflection $\\propto L^3 / (b h^3)$; uniform-load deflection $\\propto L^4 / (b h^3)$!",
      "trap": "Choice B ($2\\delta_0$) assumes $I \\propto h^2$ (confusing $I = bh^3/12$ with section modulus $S = bh^2/6$); Choice C ($4\\delta_0$) treats $I$ as linear in $h$."
    },
    {
      "id": "we6db-24",
      "number": 24,
      "subtopic": "Combined Axial & Bending (Eccentric Columns)",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Combined Axial & Bending (Eccentric Columns)"
      ],
      "category": "Computation",
      "twistType": "Kern-Boundary Zero-Tension Rule",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A short rectangular masonry pier (**$200\\text{ mm} \\times 300\\text{ mm}$**) carries a vertical compressive load of **$240\\text{ kN}$** offset by an eccentricity **$e = 50\\text{ mm}$** along the $300\\text{ mm}$ dimension from the centroid. What are the **maximum compressive** and **minimum** normal stresses on the cross-section?",
      "choices": [
        "$4.0\\text{ MPa}$ compression and $4.0\\text{ MPa}$ compression",
        "$6.0\\text{ MPa}$ compression and $2.0\\text{ MPa}$ compression",
        "$10.0\\text{ MPa}$ compression and $2.0\\text{ MPa}$ tension",
        "$8.0\\text{ MPa}$ compression and $0\\text{ MPa}$"
      ],
      "answerIndex": 3,
      "solution": "Superpose direct axial compression and bending ($M = Pe$): $$\\sigma = \\frac{P}{A}\\left(1 \\pm \\frac{6e}{h}\\right)$$ With $A = (200)(300) = 60{,}000\\text{ mm}^2$, $\\dfrac{P}{A} = \\dfrac{240{,}000}{60{,}000} = 4.0\\text{ MPa}$ and $\\dfrac{6e}{h} = \\dfrac{6(50)}{300} = 1.0$. Therefore: $$\\sigma_{\\max} = 4.0(1 + 1) = 8.0\\text{ MPa (compression)}, \\qquad \\sigma_{\\min} = 4.0(1 - 1) = 0\\text{ MPa}$$ (Since $e = h/6 = 50\\text{ mm}$ lies exactly on the edge of the **middle-third kern**, tension is just avoided!)",
      "calculatorTip": "Remember the rectangular **middle-third rule**: no tension occurs as long as $e \\le h/6$. Exactly at $e = h/6$, $\\sigma_{\\min} = 0$ and $\\sigma_{\\max} = 2(P/A)$!",
      "trap": "Choice C ($10$ and $-2$) uses the $200\\text{ mm}$ width in $6e/b$ instead of the $300\\text{ mm}$ depth along which $e$ is measured!"
    },
    {
      "id": "we6db-25",
      "number": 25,
      "subtopic": "Mohr's Circle & Principal Stresses",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Mohr's Circle & Principal Stresses"
      ],
      "category": "Computation",
      "twistType": "3-4-5 Mohr-Radius Recognition",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A plane-stress element experiences $\\sigma_x = +80\\text{ MPa}$ (tension), $\\sigma_y = +20\\text{ MPa}$ (tension), and $\\tau_{xy} = 40\\text{ MPa}$. What are the **maximum principal stress $\\sigma_1$** and **maximum in-plane shear stress $\\tau_{\\max}$**?",
      "choices": [
        "$\\sigma_1 = 90\\text{ MPa},\\; \\tau_{\\max} = 40\\text{ MPa}$",
        "$\\sigma_1 = 100\\text{ MPa},\\; \\tau_{\\max} = 50\\text{ MPa}$",
        "$\\sigma_1 = 120\\text{ MPa},\\; \\tau_{\\max} = 70\\text{ MPa}$",
        "$\\sigma_1 = 100\\text{ MPa},\\; \\tau_{\\max} = 30\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "Compute the Mohr's circle center and radius: $$\\sigma_{\\text{avg}} = \\frac{\\sigma_x + \\sigma_y}{2} = \\frac{80 + 20}{2} = 50\\text{ MPa}$$ $$R = \\tau_{\\max} = \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} = \\sqrt{30^2 + 40^2} = 50\\text{ MPa}$$ Thus $\\sigma_1 = 50 + 50 = 100\\text{ MPa}$ (and $\\sigma_2 = 50 - 50 = 0\\text{ MPa}$).",
      "calculatorTip": "Spot the $3\\text{--}4\\text{--}5$ right triangle: $(\\sigma_x - \\sigma_y)/2 = 30$ and $\\tau_{xy} = 40 \\implies R = 50\\text{ MPa}$ instantly without touching the square-root key!",
      "trap": "Choice C ($120, 70$) forgets to divide $(\\sigma_x - \\sigma_y)$ by $2$ inside the square root; Choice D ($100, 30$) takes only the horizontal leg of Mohr's circle for $\\tau_{\\max}$."
    },
    {
      "id": "we6db-26",
      "number": 26,
      "subtopic": "Mohr's Circle & Failure Modes",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Mohr's Circle & Failure Modes"
      ],
      "category": "Concept/Twist",
      "twistType": "Pure-Shear 45-Degree Principal Tension",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "When a cylindrical piece of **chalk or gray cast iron** (a brittle material weak in tension) is twisted to failure in pure torsion, how does the fracture surface look and why?",
      "choices": [
        "A 45° helical surface caused by the maximum principal tensile stress ($\\sigma_1 = +\\tau$) acting on 45° planes.",
        "A flat cross-section perpendicular to the shaft axis (0°) caused by maximum torsional shear stress.",
        "A lengthwise longitudinal split parallel to the shaft axis (90°) caused by hoop stress.",
        "A cup-and-cone necked fracture caused by plastic shear yielding."
      ],
      "answerIndex": 0,
      "solution": "Pure torsion creates a state of **pure shear** ($\\sigma_x = \\sigma_y = 0$, $\\tau_{xy} = \\tau$). On Mohr's circle centered at the origin with radius $R = \\tau$, rotating $90^\\circ$ on Mohr's circle ($45^\\circ$ physically) yields principal stresses $\\sigma_1 = +\\tau$ (tension) and $\\sigma_2 = -\\tau$ (compression). Because brittle materials fail in **tension**, the shaft cracks cleanly along a **$45^\\circ$ helix** perpendicular to $\\sigma_1$. (By contrast, ductile mild steel twists off along a **flat $0^\\circ$ transverse shear plane**.)",
      "calculatorTip": "Contrast torsion failure cold: **Brittle (chalk/cast iron) $\\to 45^\\circ$ helix (tension)**; **Ductile (mild steel) $\\to$ flat $0^\\circ$ cut (shear)**! (In axial tension, it reverses: brittle = flat $90^\\circ$, ductile = $45^\\circ$ cup-and-cone.)",
      "trap": "Choice B describes a **ductile** shaft in torsion, not a brittle one; Choice D describes a ductile bar pulled in axial tension."
    },
    {
      "id": "we6db-27",
      "number": 27,
      "subtopic": "Euler Column Buckling",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Euler Column Buckling"
      ],
      "category": "Computation",
      "twistType": "Weak-Axis I_min & Fixed-Fixed K=0.5 Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A slender **$4.0\\text{ m}$-long** steel column ($E = 200\\text{ GPa}$) with a **$50\\text{ mm} \\times 100\\text{ mm}$** rectangular cross-section is **fixed at both ends** ($K = 0.5$). Assuming elastic buckling governs, what is its **Euler critical buckling load $P_{\\text{cr}}$**?",
      "choices": [
        "$128.5\\text{ kN}$",
        "$257.0\\text{ kN}$",
        "$514.0\\text{ kN}$",
        "$2056.2\\text{ kN}$"
      ],
      "answerIndex": 2,
      "solution": "A column always buckles about its **weakest axis** ($I_{\\min}$), which cubes the **smaller** side ($50\\text{ mm}$): $$I_{\\min} = \\frac{h b^3}{12} = \\frac{(100)(50)^3}{12} = 1,041,666.7\\text{ mm}^4$$ With both ends fixed, effective length is $L_e = K L = 0.5(4000) = 2000\\text{ mm}$: $$P_{\\text{cr}} = \\frac{\\pi^2 E I_{\\min}}{L_e^2} = \\frac{\\pi^2 (200{,}000)(1041666.67)}{(2000)^2} = 514,042\\text{ N} = 514.0\\text{ kN}$$",
      "calculatorTip": "Two instant buckling checks: (1) ALWAYS cube the **smaller** cross-section dimension for $I_{\\min}$; (2) memorize $K$: fixed-fixed $= 0.5$ ($4\\times$ load), pinned-pinned $= 1.0$, fixed-free $= 2.0$ ($\\frac{1}{4}\\times$ load).",
      "trap": "Choice A ($128.5\\text{ kN}$) forgets $K = 0.5$ (uses pinned-pinned $L_e = L$); Choice D ($2056.2\\text{ kN}$) cubes the $100\\text{ mm}$ side ($I_{\\max}$ instead of $I_{\\min}$)—overestimating strength by $4\\times$!"
    },
    {
      "id": "we6db-28",
      "number": 28,
      "subtopic": "Stress–Strain Curve Properties",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Stress–Strain Curve Properties"
      ],
      "category": "Concept/Twist",
      "twistType": "Resilience-vs-Toughness Area Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "On a material's engineering stress–strain ($\\sigma$–$\\varepsilon$) diagram, what distinguishes the **modulus of resilience** from the **modulus of toughness**?",
      "choices": [
        "Modulus of resilience is the slope of the linear region, while modulus of toughness is the ultimate tensile strength.",
        "Modulus of resilience applies only to brittle ceramics, while modulus of toughness applies only to polymers.",
        "Modulus of resilience measures permanent plastic strain before breaking, while modulus of toughness measures elastic recovery.",
        "Modulus of resilience is the area under the elastic region up to the elastic limit ($\\sigma_y^2 / 2E$), whereas modulus of toughness is the total area under the entire curve up to fracture."
      ],
      "answerIndex": 3,
      "solution": "Both moduli have units of energy per unit volume ($\\text{J/m}^3 = \\text{Pa}$): **modulus of resilience** ($u_r = \\frac{1}{2}\\sigma_p \\varepsilon_p = \\frac{\\sigma_p^2}{2E}$) is the maximum **recoverable elastic energy** per unit volume, while **modulus of toughness** ($u_t = \\int_0^{\\varepsilon_f} \\sigma\\,d\\varepsilon$) is the **total energy** (elastic + plastic) absorbed per unit volume up to fracture.",
      "calculatorTip": "Quick memory pair: **Resilience** = bounce back (**elastic triangle** $\\frac{1}{2}\\sigma_y\\varepsilon_y$); **Toughness** = take a punch without shattering (**full area to fracture**).",
      "trap": "Choice A confuses modulus of resilience with **Young's modulus** $E$ (the slope, not the area!); Choice C swaps elastic and plastic roles."
    },
    {
      "id": "we6db-29",
      "number": 29,
      "subtopic": "Combined Bending & Torsion",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Combined Bending & Torsion"
      ],
      "category": "Computation",
      "twistType": "Equivalent-Torque Vector-Sum Formula",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "A solid circular shaft of **$80\\text{ mm}$ diameter** simultaneously resists a bending moment **$M = 3.0\\text{ kN}\\cdot\\text{m}$** and a torque **$T = 4.0\\text{ kN}\\cdot\\text{m}$**. What is the **maximum in-plane shear stress** at the critical outer fiber?",
      "choices": [
        "$39.79\\text{ MPa}$",
        "$49.74\\text{ MPa}$",
        "$69.63\\text{ MPa}$",
        "$29.84\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "At the outer fiber of a solid circular shaft, $\\sigma = \\dfrac{32M}{\\pi D^3}$ and $\\tau = \\dfrac{16T}{\\pi D^3}$. Substituting into Mohr's circle $\\tau_{\\max} = \\sqrt{(\\sigma/2)^2 + \\tau^2}$ gives the **equivalent torque** formula: $$T_{\\text{eq}} = \\sqrt{M^2 + T^2} = \\sqrt{3^2 + 4^2} = 5.0\\text{ kN}\\cdot\\text{m} = 5.0 \\times 10^6\\text{ N}\\cdot\\text{mm}$$ $$\\tau_{\\max} = \\frac{16 T_{\\text{eq}}}{\\pi D^3} = \\frac{16(5.0 \\times 10^6)}{\\pi(80)^3} = 49.74\\text{ MPa}$$",
      "calculatorTip": "Golden shaft-design combo: $T_{\\text{eq}} = \\sqrt{M^2 + T^2}$ gives $\\tau_{\\max} = \\dfrac{16\\sqrt{M^2 + T^2}}{\\pi D^3}$, and $M_{\\text{eq}} = \\frac{1}{2}(M + \\sqrt{M^2 + T^2})$ gives $\\sigma_1$!",
      "trap": "Choice A ($39.79\\text{ MPa}$) ignores the bending moment's contribution to shear on $45^\\circ$ planes; Choice C ($69.63\\text{ MPa}$) adds $M + T$ linearly instead of taking $\\sqrt{M^2 + T^2}$."
    },
    {
      "id": "we6db-30",
      "number": 30,
      "subtopic": "Factor of Safety & True Stress",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Factor of Safety & True Stress"
      ],
      "category": "Concept/Twist",
      "twistType": "True-vs-Engineering-Stress Necking Trap",
      "sourceTag": "WE6 ESAS 04 Original",
      "prompt": "During a tensile test of a ductile steel bar past the ultimate load, the **engineering stress–strain curve turns downward** until fracture, even though the metal itself continues to strain-harden. Why does the engineering stress decrease after the ultimate tensile strength?",
      "choices": [
        "Because engineering stress divides the dropping load by the original cross-sectional area $A_0$, ignoring severe local necking that shrinks the actual area $A$ faster than the load drops.",
        "Because Young's modulus $E$ becomes negative once plastic flow begins.",
        "Because the bar's gauge length stops increasing after the ultimate load is reached.",
        "Because thermal cooling contracts the specimen during rapid yielding."
      ],
      "answerIndex": 0,
      "solution": "**Engineering stress** is defined as $\\sigma_{\\text{eng}} = P / A_0$ (using the fixed initial area), whereas **true stress** is $\\sigma_{\\text{true}} = P / A_{\\text{actual}}$. Once localized **necking** begins at the ultimate load, the true cross-sectional area shrinks rapidly so less total force $P$ is needed to keep deforming the neck—making $P/A_0$ fall even while true stress $P/A_{\\text{actual}}$ keeps **rising** all the way to fracture!",
      "calculatorTip": "Curve distinction: **Engineering $\\sigma$** drops after UTS (fixed $A_0$); **True $\\sigma$** keeps rising until fracture (shrinking $A_{\\text{actual}}$).",
      "trap": "Choice B misinterprets the negative post-UTS slope as a negative Young's modulus ($E$ is strictly defined in the initial linear-elastic range!)."
    }
  ]
});
