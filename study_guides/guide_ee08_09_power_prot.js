window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-08-09",
  "subject": "EE Professional Subjects",
  "code": "EE 08–09",
  "title": "Apparatus, Protection & ETDS",
  "subtitle": "Overhead transmission line parameters, two-port ABCD models, power flow, economic dispatch, rotor stability, per-unit fault analysis, power plants, substations, distribution systems, circuit breakers, instrument transformers, and protective relays.",
  "examTag": "EE Professional Core",
  "readMinutes": 44,
  "practiceHash": "#/EE%20Professional%20Subjects/Apparatus%2C%20Protection%20%26%20ETDS",
  "intro": "Power systems, electrical transmission and distribution systems (ETDS), protective relaying, power plants, and substations carry the largest combined weight in the Electrical Engineering Professional exam. Each page opens with a focused calculation or engineering-judgment problem, followed by the governing formula, clear step-by-step explanation, and key exam checks.",
  "sections": [
    {
      "id": "etds-line-params",
      "heading": "1. Transmission Line Parameters: Resistance, Inductance, Capacitance & Bundling",
      "lead": "Every overhead power line naturally exhibits three electrical properties at once—wire resistance ($R$), magnetic inductance ($L$), and electric capacitance ($C$)—all determined by the conductor material, wire diameter, and tower spacing.",
      "blocks": [
        {
          "type": "concept",
          "title": "Resistance, Inductance & Capacitance of Overhead Conductors",
          "body": "When electricity travels across an overhead transmission line, three physical effects occur simultaneously. First, the metal conductor opposes current flow and warms up, creating series resistance ($R$). Second, alternating current (AC) builds and collapses a circular magnetic field around each wire, creating series inductance ($L$). Third, the voltage difference between parallel wires stores electric charge across the insulating air gap, creating shunt capacitance ($C$). As an everyday analogy—not a literal mechanical system—you can picture resistance as pipe friction, inductance as the heavy momentum of flowing water, and capacitance as a stretchy rubber wall that stores and releases pressure.",
          "formulas": [
            {
              "label": "DC & Effective AC Line Resistance (Skin Effect)",
              "eq": "R_{\\text{DC}} = \\rho \\frac{\\ell}{A}, \\quad R_{\\text{AC}} = k_{\\text{skin}}\\,R_{\\text{DC}}",
              "vars": [
                [
                  "$R_{\\text{DC}}, R_{\\text{AC}}$",
                  "direct-current (DC) resistance and effective alternating-current (AC) resistance of a single conductor ($\\Omega$)"
                ],
                [
                  "$\\rho$",
                  "conductor electrical resistivity ($\\Omega\\cdot\\text{m}$; annealed copper is about $1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$ and hard-drawn aluminum is about $2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$ at $20^\\circ\\text{C}$)"
                ],
                [
                  "$\\ell, A$",
                  "conductor length in meters ($\\text{m}$) and cross-sectional area in square meters ($\\text{m}^2$)"
                ],
                [
                  "$k_{\\text{skin}}$",
                  "alternating-current skin-effect multiplier (typically $1.01$ to $1.05$ at $60\\text{ Hz}$ for large aluminum conductor steel-reinforced cables)"
                ]
              ],
              "steps": [
                "Convert the conductor length $\\ell$ into meters ($1\\text{ km} = 1{,}000\\text{ m}$) and the cross-sectional area $A$ into square meters ($1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$).",
                "Compute the direct-current resistance using $R_{\\text{DC}} = \\rho\\,\\ell / A$. If the problem mentions spiraled stranding without giving a corrected length, add roughly $2\\%$ to account for the extra twisted wire length.",
                "Multiply $R_{\\text{DC}}$ by the skin-effect factor $k_{\\text{skin}}$ to obtain the effective alternating-current resistance $R_{\\text{AC}}$, and apply a temperature correction if the conductor operates above $20^\\circ\\text{C}$."
              ],
              "variations": [
                "**Sizing a wire from a power-loss limit:** If you are given a maximum allowable single-phase or per-phase copper loss $P_{\\text{loss}}$ at current $I$, first solve for the maximum permitted resistance $R = P_{\\text{loss}} / I^2$. Then find the minimum area $A = \\rho\\,\\ell / R$ and circular diameter $d = \\sqrt{4A/\\pi}$.",
                "**How skin effect scales:** Alternating current crowds toward the outer surface of a conductor because the center links more internal magnetic flux. At power frequencies, this effect grows with frequency $f$, magnetic permeability $\\mu$, and the square of conductor diameter ($d^2$)."
              ],
              "example": "Consider a $40\\text{ km}$ aluminum conductor with resistivity $\\rho = 2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$ and cross-sectional area $A = 200\\text{ mm}^2 = 2.0\\times 10^{-4}\\text{ m}^2$. Multiplying resistivity by length gives $(2.82\\times 10^{-8})(40{,}000) = 1.128\\times 10^{-3}\\,\\Omega\\cdot\\text{m}^2$. Dividing by $2.0\\times 10^{-4}\\text{ m}^2$ yields $R_{\\text{DC}} = 5.64\\,\\Omega$. Adding a $2\\%$ skin-effect increase ($k_{\\text{skin}} = 1.02$) gives $R_{\\text{AC}} = 1.02 \\times 5.64 = 5.753\\,\\Omega$.",
              "trap": "Always check whether the problem asks for **per-phase (single-conductor)** resistance or **total single-phase loop (go-and-return, two-wire)** resistance. Forgetting to double a single-phase loop cuts the answer in half.",
              "problem": "A $40\\text{ km}$ aluminum conductor ($\\rho = 2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$) has cross-sectional area $200\\text{ mm}^2$. Calculate its DC resistance and its effective AC resistance assuming $2\\%$ skin-effect increase.",
              "answer": "$R_{\\text{DC}} = 5.64\\,\\Omega$; $R_{\\text{AC}} \\approx 5.753\\,\\Omega$.",
              "walkthrough": "1. **List the given values and convert units:** We have a single aluminum conductor of length $\\ell = 40\\text{ km} = 40{,}000\\text{ m}$, resistivity $\\rho = 2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, and cross-sectional area $A = 200\\text{ mm}^2$. Because $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$, the area in square meters is $A = 200 \\times 10^{-6} = 2.0\\times 10^{-4}\\text{ m}^2$.\n2. **Calculate direct-current (DC) resistance:** Substitute into $R_{\\text{DC}} = \\rho\\,\\ell / A$. First compute the numerator: $(2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m})(40{,}000\\text{ m}) = 1.128\\times 10^{-3}\\,\\Omega\\cdot\\text{m}^2$. Now divide by the area: $R_{\\text{DC}} = (1.128\\times 10^{-3}) / (2.0\\times 10^{-4}) = \\mathbf{5.64\\,\\Omega}$.\n3. **Apply the alternating-current (AC) skin-effect factor:** A $2\\%$ increase means $k_{\\text{skin}} = 1 + 0.02 = 1.02$. Multiply: $R_{\\text{AC}} = 1.02 \\times 5.64\\,\\Omega = 5.7528\\,\\Omega \\approx \\mathbf{5.753\\,\\Omega}$."
            },
            {
              "label": "Single-Phase Inductance (Per Wire & Total Loop)",
              "eq": "L_{\\text{wire}} = 2\\times 10^{-7}\\ln\\!\\left(\\frac{D}{r'}\\right), \\quad r' = 0.7788\\,r",
              "vars": [
                [
                  "$L_{\\text{wire}}$",
                  "inductance of **one** solid round conductor per meter of line length ($\\text{H/m}$)"
                ],
                [
                  "$D$",
                  "center-to-center spacing between the two parallel wires (must use the same length unit as $r'$)"
                ],
                [
                  "$r$",
                  "actual outer radius of the solid round wire, equal to half its diameter ($r = d/2$)"
                ],
                [
                  "$r'$",
                  "self geometric mean radius (GMR $= e^{-1/4}r \\approx 0.7788\\,r$), which folds magnetic flux inside the metal into the clean logarithm formula"
                ]
              ],
              "steps": [
                "Convert the conductor radius $r$ and the center-to-center spacing $D$ into the exact same length unit (both meters, both centimeters, or both inches) so the ratio $D/r'$ is dimensionless.",
                "For a solid round non-magnetic wire, multiply the outer radius $r$ by $0.7788$ (which equals $e^{-1/4}$) to get the effective self geometric mean radius $r'$.",
                "Compute per-wire inductance per meter using $L_{\\text{wire}} = 2\\times 10^{-7}\\ln(D/r')\\text{ H/m}$, multiply by total line length in meters, and double the result (using $4\\times 10^{-7}$) **only** when asked for total go-and-return loop inductance."
              ],
              "variations": [
                "**Total loop inductance of a single-phase line:** Because current goes out on one wire and returns on the second wire, the complete circuit loop has twice the inductance of a single wire: $L_{\\text{loop}} = 2 L_{\\text{wire}} = 4\\times 10^{-7}\\ln(D/r')\\text{ H/m}$.",
                "**Converting inductance to inductive reactance:** Multiply the inductance $L$ in henrys by angular frequency $\\omega = 2\\pi f$ (at $60\\text{ Hz}$, $\\omega \\approx 377\\text{ rad/s}$) to obtain inductive reactance $X_L = 2\\pi f L$ in ohms."
              ],
              "example": "A $30\\text{ km}$ single-phase line uses two solid wires of diameter $1.0\\text{ cm}$ ($r = 0.5\\text{ cm} = 0.005\\text{ m}$) spaced $D = 2.5\\text{ m}$ apart. The effective radius is $r' = 0.7788(0.005) = 0.003894\\text{ m}$ ($3.894\\text{ mm}$). The ratio is $D/r' = 2.5 / 0.003894 = 642.01$, and $\\ln(642.01) = 6.4646$. For one wire over $30{,}000\\text{ m}$, $L_{\\text{wire}} = 2\\times 10^{-7}(6.4646)(30{,}000) = 0.03879\\text{ H} = 38.79\\text{ mH}$. Doubling for both conductors gives total loop inductance $L_{\\text{loop}} = 77.58\\text{ mH}$.",
              "trap": "Read the wording closely to see whether the question asks for inductance **per conductor** ($2\\times 10^{-7}$) or **total loop inductance** ($4\\times 10^{-7}$). Mixing them up creates an exact factor-of-two error.",
              "problem": "A $30\\text{ km}$ single-phase line uses two solid round wires of diameter $1.0\\text{ cm}$ spaced $2.5\\text{ m}$ apart. Find both the per-wire inductance and the total single-phase loop inductance.",
              "answer": "Per wire: **$38.79\\text{ mH}$**; total loop: **$77.58\\text{ mH}$**.",
              "walkthrough": "1. **Match units and find the effective radius $r'$:** The wire diameter is $1.0\\text{ cm}$, so the outer radius is $r = 0.5\\text{ cm} = 0.005\\text{ m}$ (matching spacing $D = 2.5\\text{ m}$). Because the wire is solid and round, multiply by $0.7788$ to include internal magnetic flux: $r' = 0.7788 \\times 0.005\\text{ m} = 0.003894\\text{ m}$ ($3.894\\text{ mm}$).\n2. **Evaluate the spacing ratio and natural logarithm:** Divide spacing by effective radius: $D/r' = 2.5 / 0.003894 = 642.01$. Taking the natural logarithm gives $\\ln(642.01) = 6.4646$.\n3. **Compute per-wire inductance over $30\\text{ km}$ ($30{,}000\\text{ m}$):** First find inductance per meter: $2\\times 10^{-7} \\times 6.4646 = 1.2929\\times 10^{-6}\\text{ H/m}$. Multiplying by $30{,}000\\text{ m}$ gives $L_{\\text{wire}} = 0.03879\\text{ H} = \\mathbf{38.79\\text{ mH}}$.\n4. **Compute total loop inductance:** A single-phase circuit has one outgoing wire and one return wire in series, so double the single-wire value: $L_{\\text{loop}} = 2 \\times 38.79\\text{ mH} = \\mathbf{77.58\\text{ mH}}$."
            },
            {
              "label": "Three-Phase Inductance via GMD & GMR",
              "eq": "\\begin{aligned}L &= 2\\times 10^{-7}\\ln\\!\\left(\\frac{\\text{GMD}}{\\text{GMR}}\\right) \\\\\\text{GMD} &= \\sqrt[3]{D_{ab}D_{bc}D_{ca}}\\end{aligned}",
              "vars": [
                [
                  "$L$",
                  "per-phase inductance of a regularly transposed three-phase line in henrys per meter ($\\text{H/m}$; multiply by $1{,}000$ for $\\text{H/km}$)"
                ],
                [
                  "$\\text{GMD}$",
                  "geometric mean distance between phase centers, equal to the cube root of the product of the three pairwise spacings"
                ],
                [
                  "$D_{ab}, D_{bc}, D_{ca}$",
                  "center-to-center distances between phases $a$ and $b$, $b$ and $c$, and $c$ and $a$"
                ],
                [
                  "$\\text{GMR}$",
                  "geometric mean radius ($D_s$) of one phase conductor (looked up in conductor tables for stranded cable, or $0.7788\\,r$ for a solid round wire)"
                ]
              ],
              "steps": [
                "Compute the geometric mean distance $\\text{GMD} = \\sqrt[3]{D_{ab} D_{bc} D_{ca}}$. For a flat horizontal tower with equal adjacent spacing $D$, the three distances are $D$, $D$, and $2D$, which always simplifies to $\\text{GMD} = \\sqrt[3]{2}\\,D \\approx 1.26\\,D$.",
                "Check that $\\text{GMD}$ and $\\text{GMR}$ use the exact same length unit (convert feet or centimeters to meters if needed, using $1\\text{ ft} = 0.3048\\text{ m}$).",
                "Substitute into $L = 2\\times 10^{-7}\\ln(\\text{GMD}/\\text{GMR})\\text{ H/m}$, multiply by $1{,}000$ to express per kilometer, and multiply by $2\\pi f$ to get inductive reactance $X_L$ in ohms per kilometer."
              ],
              "variations": [
                "**Seven-strand conductor shortcut:** For a standard concentric 7-wire conductor (one center strand surrounded by six touching strands of radius $r$), the exact geometric mean radius is $\\text{GMR} = 2.176\\,r$.",
                "**Equilateral triangular tower spacing:** When all three phase conductors form an equilateral triangle of side $D$ ($D_{ab} = D_{bc} = D_{ca} = D$), the geometric mean distance simply equals $D$."
              ],
              "example": "A transposed three-phase $60\\text{ Hz}$ horizontal line has center-to-center spacings of $6\\text{ m}$, $6\\text{ m}$, and $12\\text{ m}$ with conductor $\\text{GMR} = 0.012\\text{ m}$. The product of spacings is $6 \\times 6 \\times 12 = 432\\text{ m}^3$, so $\\text{GMD} = \\sqrt[3]{432} = 7.560\\text{ m}$. The ratio is $7.560 / 0.012 = 630.0$, giving $\\ln(630.0) = 6.4457$. Per kilometer, $L = 2\\times 10^{-7}(6.4457)(1{,}000) = 1.289\\text{ mH/km}$, and $X_L = 2\\pi(60)(1.289\\times 10^{-3}) = 0.486\\,\\Omega/\\text{km}$.",
              "trap": "On a flat horizontal three-phase tower where adjacent conductors sit distance $D$ apart, the distance between the two outer phases is **$2D$**, not $D$.",
              "problem": "A 3-phase, $60\\text{ Hz}$ transposed horizontal line has adjacent wire spacings of $6\\text{ m}$, $6\\text{ m}$, and $12\\text{ m}$, with conductor $\\text{GMR} = 0.012\\text{ m}$. Calculate GMD, inductance per km, and inductive reactance $X_L$ per km.",
              "answer": "$\\text{GMD} \\approx 7.560\\text{ m}$; $L \\approx 1.289\\text{ mH/km}$; $X_L \\approx 0.486\\,\\Omega/\\text{km}$.",
              "walkthrough": "1. **Find the geometric mean distance (GMD):** The three phase-to-phase spacings are $D_{ab} = 6\\text{ m}$, $D_{bc} = 6\\text{ m}$, and $D_{ca} = 12\\text{ m}$. Multiply them first: $6 \\times 6 \\times 12 = 432\\text{ m}^3$. Take the cube root: $\\text{GMD} = \\sqrt[3]{432} \\approx \\mathbf{7.560\\text{ m}}$.\n2. **Compute per-phase inductance per kilometer:** Both $\\text{GMD} = 7.5595\\text{ m}$ and geometric mean radius $\\text{GMR} = 0.012\\text{ m}$ are in meters. Their ratio is $7.5595 / 0.012 = 629.96$, and its natural logarithm is $\\ln(629.96) = 6.4457$. Multiply by $2\\times 10^{-7}\\text{ H/m}$ and by $1{,}000\\text{ m/km}$: $L = 2\\times 10^{-7} \\times 6.4457 \\times 1{,}000 = 1.289\\times 10^{-3}\\text{ H/km} = \\mathbf{1.289\\text{ mH/km}}$.\n3. **Convert inductance to inductive reactance at $60\\text{ Hz}$:** Use $X_L = 2\\pi f L$. Since $2\\pi(60) = 376.99\\text{ rad/s}$, multiply $376.99 \\times 1.289\\times 10^{-3} = \\mathbf{0.486\\,\\Omega/\\text{km}}$."
            },
            {
              "label": "Bundled Conductor Equivalent GMR (2, 3 & 4 Subconductors)",
              "eq": "\\begin{aligned}\\text{GMR}_{b2} &= \\sqrt{D_s\\,d}, \\quad \\text{GMR}_{b3} = \\sqrt[3]{D_s\\,d^2} \\\\\\text{GMR}_{b4} &= 1.09\\,\\sqrt[4]{D_s\\,d^3}\\end{aligned}",
              "vars": [
                [
                  "$\\text{GMR}_{b2}, \\text{GMR}_{b3}, \\text{GMR}_{b4}$",
                  "equivalent bundle geometric mean radius (GMR) for two-wire, three-wire (equilateral triangle), and four-wire (square) phase bundles"
                ],
                [
                  "$D_s$",
                  "geometric mean radius of a single individual subconductor (in meters or feet)"
                ],
                [
                  "$d$",
                  "center-to-center spacing between adjacent subconductors inside one phase bundle (same unit as $D_s$)"
                ]
              ],
              "steps": [
                "Convert the single-subconductor geometric mean radius $D_s$ and the bundle spacing $d$ into the exact same length unit (usually meters).",
                "Select the matching bundle formula for two, three, or four subconductors per phase and evaluate the equivalent bundle value $\\text{GMR}_b$.",
                "Substitute $\\text{GMR}_b$ in place of $\\text{GMR}$ inside the standard three-phase inductance equation $L = 2\\times 10^{-7}\\ln(\\text{GMD}/\\text{GMR}_b)$."
              ],
              "variations": [
                "**Equivalent bundle radius for capacitance ($r_b$):** When computing line capacitance instead of inductance, replace $D_s$ with the **actual outer radius $r$** of each subconductor (never $0.7788\\,r$): $r_{b2} = \\sqrt{r\\,d}$, $r_{b3} = \\sqrt[3]{r\\,d^2}$, and $r_{b4} = 1.09\\sqrt[4]{r\\,d^3}$.",
                "**Why extra-high-voltage (EHV, $230\\text{ kV}$ and above) lines use bundling:** Spreading each phase across multiple subconductors creates a much larger effective radius. That simultaneously lowers inductive reactance $X_L$, lowers surge impedance $Z_c$, raises capacitance and surge impedance loading, and reduces surface electric-field stress (cutting corona loss and radio interference)."
              ],
              "example": "Consider a two-bundle $60\\text{ Hz}$ horizontal line with subconductor $D_s = 0.014\\text{ m}$, bundle spacing $d = 0.45\\text{ m}$, and phase center spacings of $10\\text{ m}$, $10\\text{ m}$, and $20\\text{ m}$. First, $\\text{GMR}_{b2} = \\sqrt{0.014 \\times 0.45} = \\sqrt{0.00630} = 0.07937\\text{ m}$. Next, $\\text{GMD} = \\sqrt[3]{10 \\times 10 \\times 20} = \\sqrt[3]{2{,}000} = 12.599\\text{ m}$. The logarithm is $\\ln(12.599 / 0.07937) = \\ln(158.74) = 5.0672$, yielding $L = 2\\times 10^{-7}(5.0672)(1{,}000) = 1.013\\text{ mH/km}$ and $X_L = 2\\pi(60)(1.013\\times 10^{-3}) = 0.382\\,\\Omega/\\text{km}$.",
              "trap": "Inductance calculations use the subconductor geometric mean radius $D_s$, whereas **capacitance** calculations always use the true physical **outer radius $r$**—never insert $0.7788\\,r$ into a capacitance formula.",
              "problem": "A 2-bundle, $60\\text{ Hz}$ horizontal line uses subconductors with $D_s = 0.014\\text{ m}$ spaced $d = 0.45\\text{ m}$ inside each bundle and phase-center spacings of $10\\text{ m}, 10\\text{ m}, 20\\text{ m}$. Find $\\text{GMR}_{b2}$, $L$ per km, and $X_L$ per km—and explain why bundling lowers both $X_L$ and corona loss.",
              "answer": "$\\text{GMR}_{b2} \\approx 0.0794\\text{ m}$, $L \\approx 1.013\\text{ mH/km}$, $X_L \\approx 0.382\\,\\Omega/\\text{km}$. Bundling raises effective conductor radius, lowering $\\ln(\\text{GMD}/\\text{GMR}_b)$ and reducing surface electric-field gradient.",
              "walkthrough": "1. **Find the two-subconductor bundle geometric mean radius ($\\text{GMR}_{b2}$):** Given $D_s = 0.014\\text{ m}$ and bundle spacing $d = 0.45\\text{ m}$, multiply them first: $0.014 \\times 0.45 = 0.00630\\text{ m}^2$. Taking the square root gives $\\text{GMR}_{b2} = \\sqrt{0.00630} = 0.07937\\text{ m} \\approx \\mathbf{0.0794\\text{ m}}$.\n2. **Find the geometric mean distance (GMD) between phases:** Multiply the three phase spacings: $10 \\times 10 \\times 20 = 2{,}000\\text{ m}^3$. Take the cube root: $\\text{GMD} = \\sqrt[3]{2{,}000} = 12.599\\text{ m}$.\n3. **Compute inductance and reactance per kilometer:** Form the ratio $12.5992 / 0.07937 = 158.74$ and take its natural logarithm: $\\ln(158.74) = 5.0672$. Then $L = 2\\times 10^{-7} \\times 5.0672 \\times 1{,}000 = \\mathbf{1.013\\text{ mH/km}}$. Multiplying by $2\\pi(60) = 376.99\\text{ rad/s}$ gives $X_L = 376.99 \\times 1.0134\\times 10^{-3} = \\mathbf{0.382\\,\\Omega/\\text{km}}$.\n4. **Physical reason:** Because $\\text{GMR}_{b2}$ ($0.0794\\text{ m}$) is much larger than $D_s$ ($0.014\\text{ m}$), the denominator inside $\\ln(\\text{GMD}/\\text{GMR}_b)$ increases, lowering $L$ and $X_L$, while the larger effective radius spreads electric charge over more surface area and lowers the electric field gradient that triggers corona."
            },
            {
              "label": "Line-to-Neutral Capacitance & Capacitive Reactance",
              "eq": "C_n = \\frac{2\\pi\\varepsilon_0}{\\ln(\\text{GMD}/r)}, \\quad X_C = \\frac{1}{2\\pi f C_n}",
              "vars": [
                [
                  "$C_n$",
                  "line-to-neutral shunt capacitance per phase per meter of line ($\\text{F/m}$; multiply by $1{,}000$ for $\\text{F/km}$)"
                ],
                [
                  "$\\varepsilon_0$",
                  "electric permittivity of air and free space, equal to $8.854\\times 10^{-12}\\text{ F/m}$ (so $2\\pi\\varepsilon_0 \\approx 5.563\\times 10^{-11}\\text{ F/m}$)"
                ],
                [
                  "$\\text{GMD}, r$",
                  "geometric mean distance between phases and the **actual outer radius** of the conductor in the same unit"
                ],
                [
                  "$X_C$",
                  "shunt capacitive reactance ($\\Omega\\cdot\\text{m}$ or $\\Omega\\cdot\\text{km}$); because shunt capacitors sit in parallel along the line, longer lines have **smaller** total $X_C$"
                ]
              ],
              "steps": [
                "Find the geometric mean distance $\\text{GMD}$ and the actual physical outer radius $r = \\text{diameter}/2$ in matching units. Do not multiply $r$ by $0.7788$, because electric charge resides strictly on the outer surface of a conductor.",
                "Calculate $C_n = (2\\pi \\times 8.854\\times 10^{-12}) / \\ln(\\text{GMD}/r)$ in farads per meter, then multiply by $1{,}000$ for farads per kilometer (or by $1{,}609.34$ for farads per mile).",
                "Compute capacitive reactance $X_C = 1 / (2\\pi f C_n)$. To find the total shunt capacitive reactance of a line of length $\\ell$, remember that total capacitance grows as $C_{\\text{tot}} = C_n \\ell$, so total reactance shrinks as $X_{C,\\text{tot}} = X_{C,\\text{per km}} / \\ell$."
              ],
              "variations": [
                "**Single-phase line-to-line capacitance:** Between the two wires of a single-phase line, two equal line-to-neutral capacitances sit in series through the midpoint neutral, so $C_{ab} = \\frac{1}{2}C_n = \\frac{\\pi\\varepsilon_0}{\\ln(D/r)}$.",
                "**Per-phase charging current:** Even with no load connected at the far end, the line draws continuous capacitive charging current $I_c = 2\\pi f C_{\\text{tot}} V_{LN} = 2\\pi f C_{\\text{tot}} (V_{LL}/\\sqrt{3})$."
              ],
              "example": "A three-phase $60\\text{ Hz}$ line has $\\text{GMD} = 8.0\\text{ m}$ and outer radius $r = 0.016\\text{ m}$. The ratio is $8.0 / 0.016 = 500$, and $\\ln(500) = 6.2146$. Dividing $2\\pi(8.854\\times 10^{-12}) = 5.563\\times 10^{-11}\\text{ F/m}$ by $6.2146$ and multiplying by $1{,}000\\text{ m/km}$ gives $C_n = 8.952\\text{ nF/km}$. Then $X_C = 1 / [2\\pi(60)(8.952\\times 10^{-9})] = 296.3\\text{ k}\\Omega\\cdot\\text{km}$.",
              "trap": "Total shunt capacitive reactance $X_C$ is **inversely** proportional to line length—divide the $\\Omega\\cdot\\text{km}$ value by the length in kilometers instead of multiplying by length.",
              "problem": "A 3-phase, $60\\text{ Hz}$ line has $\\text{GMD} = 8.0\\text{ m}$ and conductor outer radius $r = 0.016\\text{ m}$. Find line-to-neutral capacitance $C_n$ per km and capacitive reactance $X_C$ ($\\Omega\\cdot\\text{km}$)—and state whether total $X_C$ gets larger or smaller as line length doubles.",
              "answer": "$C_n \\approx 8.952\\text{ nF/km}$; $X_C \\approx 296.3\\text{ k}\\Omega\\cdot\\text{km}$. Doubling line length **halves** total shunt $X_C$.",
              "walkthrough": "1. **Verify the radius and evaluate the logarithm:** Because capacitance depends on surface charge, use the actual outer radius $r = 0.016\\text{ m}$ (never $0.7788\\,r$). Divide spacing by radius: $\\text{GMD}/r = 8.0 / 0.016 = 500$, and take the natural logarithm: $\\ln(500) = 6.2146$.\n2. **Compute line-to-neutral capacitance per kilometer:** Evaluate the numerator $2\\pi\\varepsilon_0 = 2\\pi(8.854\\times 10^{-12}) = 5.5631\\times 10^{-11}\\text{ F/m}$. Divide by $6.2146$ to get $8.952\\times 10^{-12}\\text{ F/m}$, then multiply by $1{,}000\\text{ m/km}$: $C_n = 8.952\\times 10^{-9}\\text{ F/km} = \\mathbf{8.952\\text{ nF/km}}$.\n3. **Compute capacitive reactance per kilometer:** Substitute $f = 60\\text{ Hz}$ and $C_n = 8.952\\times 10^{-9}\\text{ F/km}$ into $X_C = 1 / (2\\pi f C_n)$. The denominator is $2\\pi(60)(8.952\\times 10^{-9}) = 3.3748\\times 10^{-6}\\text{ S/km}$. Taking the reciprocal gives $X_C = 296{,}320\\,\\Omega\\cdot\\text{km} \\approx \\mathbf{296.3\\text{ k}\\Omega\\cdot\\text{km}}$.\n4. **Effect of doubling line length:** Each kilometer of line adds another shunt capacitor in parallel. Doubling the length doubles total capacitance $C_{\\text{tot}}$, which cuts total capacitive reactance $X_{C,\\text{tot}} = X_C / \\ell$ exactly in **half**."
            },
            {
              "label": "Corona Disruptive Critical Voltage (Peek's Formula)",
              "eq": "V_d = m_0\\,g_0\\,\\delta\\,r\\ln\\!\\left(\\frac{D}{r}\\right)",
              "vars": [
                [
                  "$V_d$",
                  "disruptive critical line-to-neutral root-mean-square (RMS) voltage at which air surrounding the conductor begins to ionize and glow ($\\text{kV}$)"
                ],
                [
                  "$m_0$",
                  "conductor surface irregularity factor ($1.0$ for a smooth polished wire, $0.93$ to $0.98$ for weathered wire, and $0.80$ to $0.87$ for stranded cable)"
                ],
                [
                  "$g_0$",
                  "dielectric breakdown strength of standard dry air, approximately $21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$ ($30\\text{ kV}_{\\text{peak}}/\\text{cm}$ at $25^\\circ\\text{C}$ and $76\\text{ cmHg}$)"
                ],
                [
                  "$\\delta$",
                  "relative air density factor $\\delta = \\frac{3.92\\,b}{273 + T}$, where barometric pressure $b$ is in $\\text{cmHg}$ and temperature $T$ is in $^\\circ\\text{C}$ ($\\delta = 1.0$ at standard air)"
                ],
                [
                  "$r, D$",
                  "conductor outer radius in centimeters ($\\text{cm}$) and phase-to-phase spacing in centimeters ($\\text{cm}$)"
                ]
              ],
              "steps": [
                "Check length units carefully: Peek's standard air breakdown gradient $g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$ requires the conductor radius $r$ to be in **centimeters** (and $D$ in centimeters so $D/r$ is dimensionless).",
                "Multiply $m_0\\,g_0\\,\\delta\\,r\\ln(D/r)$ to obtain the line-to-neutral root-mean-square disruptive critical voltage $V_d$ in kilovolts.",
                "Multiply $V_d$ by $\\sqrt{3}$ whenever the question asks for the **line-to-line** disruptive critical voltage of a three-phase line."
              ],
              "variations": [
                "**How weather and altitude affect corona:** High mountain altitude (lower barometric pressure $b$) or hot weather (higher temperature $T$) reduces air density $\\delta$, and rain or fog reduces the surface factor $m_0$. Both lower $V_d$, meaning corona begins at a lower line voltage and corona power loss—which scales with $(f + 25)(V - V_d)^2$—rises sharply.",
                "**How engineers reduce corona:** Raise $V_d$ by increasing the effective conductor radius $r$ (using hollow conductors, large aluminum conductor steel-reinforced wires, or bundled conductors) or by widening the spacing $D$ between phases."
              ],
              "example": "A stranded overhead line has $m_0 = 0.85$, $g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$, $\\delta = 0.96$, $r = 1.2\\text{ cm}$, and $D = 300\\text{ cm}$. First compute the product $0.85 \\times 21.1 \\times 0.96 \\times 1.2 = 20.661\\text{ kV}$. Next find $\\ln(300/1.2) = \\ln(250) = 5.5215$. Multiplying gives line-to-neutral critical voltage $V_{d,\\text{LN}} = 20.661 \\times 5.5215 = 114.08\\text{ kV}$, and multiplying by $\\sqrt{3}$ gives line-to-line voltage $V_{d,\\text{LL}} = 197.6\\text{ kV}$.",
              "trap": "Peek's formula directly outputs **line-to-neutral root-mean-square kilovolts**. Always multiply by $\\sqrt{3}$ before comparing against a three-phase line's rated line-to-line voltage.",
              "problem": "A stranded overhead line has $m_0 = 0.85$, $g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$, $\\delta = 0.96$, $r = 1.2\\text{ cm}$, and spacing $D = 300\\text{ cm}$. Find its disruptive critical voltage $V_d$ (line-to-neutral and line-to-line), and state how high mountain altitude or rain affects corona onset.",
              "answer": "$V_{d,\\text{LN}} \\approx 114.1\\text{ kV}$, $V_{d,\\text{LL}} \\approx 197.6\\text{ kV}$. High altitude lowers air density $\\delta$ and rain lowers $m_0$, **lowering $V_d$** so corona starts earlier and causes higher loss.",
              "walkthrough": "1. **Verify units and identify Peek's formula:** All inputs match Peek's centimeter convention ($g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$, $r = 1.2\\text{ cm}$, $D = 300\\text{ cm}$), with surface factor $m_0 = 0.85$ and air density factor $\\delta = 0.96$.\n2. **Compute the leading product and logarithm separately:** First multiply $m_0\\,g_0\\,\\delta\\,r = (0.85)(21.1)(0.96)(1.2) = 20.6611\\text{ kV}$. Next divide spacing by radius: $D/r = 300 / 1.2 = 250$, and evaluate $\\ln(250) = 5.5215$.\n3. **Find line-to-neutral and line-to-line critical voltages:** Multiply the two parts to get the line-to-neutral root-mean-square (RMS) value: $V_{d,\\text{LN}} = 20.6611 \\times 5.5215 = 114.08\\text{ kV} \\approx \\mathbf{114.1\\text{ kV}}$. Multiply by $\\sqrt{3} = 1.7321$ for a three-phase line-to-line rating: $V_{d,\\text{LL}} = 1.7321 \\times 114.08 = 197.59\\text{ kV} \\approx \\mathbf{197.6\\text{ kV}}$.\n4. **Altitude and rain effect:** At high altitude, thinner air lowers barometric pressure $b$ and air density $\\delta$; during rain, water droplets act like sharp points that lower $m_0$. Both reduce $V_d$, so air breaks down at a lower voltage and corona loss rises."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Overhead Line Conductors, Strand Counts & Physical Effects",
          "headers": [
            "Concept / Hardware",
            "Core Exam Fact",
            "Why It Matters on the Grid"
          ],
          "rows": [
            [
              "**Aluminum Conductor Steel-Reinforced (ACSR)**",
              "Outer aluminum wires wrapped around a steel core; valid concentric hexagonal strand counts follow $3n^2 + 3n + 1$: **7, 19, 37, 61, 91**",
              "The strong steel core supports mechanical weight and tower tension while the outer aluminum strands carry alternating current cleanly."
            ],
            [
              "**Skin Effect**",
              "Alternating current crowds toward the outer surface of a conductor; grows with $d^2$ and frequency $f$ (zero for direct current)",
              "Makes effective alternating-current resistance higher than direct-current resistance ($R_{\\text{AC}} > R_{\\text{DC}}$), and explains why putting steel in the center of an ACSR cable adds little electrical penalty."
            ],
            [
              "**Proximity Effect**",
              "Magnetic fields of closely spaced neighboring conductors push currents to uneven sides of each wire",
              "Further raises effective alternating-current resistance in closely spaced underground cables and substation busbars."
            ],
            [
              "**Line Transposition**",
              "Rotating the three phase conductors into a new tower position every one-third of the total line length",
              "Equalizes average per-phase inductance and capacitance across all three phases and cancels induced noise on nearby communication circuits."
            ],
            [
              "**Standard Voltage Classes**",
              "Generating: `11–25 kV`; High Voltage (HV): `69–230 kV`; Extra-High Voltage (EHV): `345–765 kV`; **Ultra-High Voltage (UHV): `1,000 kV+`**",
              "Raising transmission voltage lowers line current $I = P/(\\sqrt{3}V)$ and cuts $I^2R$ copper loss proportionally to $1/V^2$."
            ]
          ],
          "note": "Watch for invalid strand-count distractors in transmission exams: `36` is never a valid concentric hexagonal strand count because $3n(n+1)+1$ always yields an odd number (`1, 7, 19, 37, 61, 91`).",
          "problem": "Why is `36` NOT a valid concentric hexagonal ACSR strand count, and what two benefits does transposing an unsymmetrical 3-phase line provide?",
          "answer": "Hexagonal stranding follows $3n(n+1)+1$, producing **odd** counts (`7, 19, 37, 61, 91`—never `36`). Transposition **equalizes per-phase $L$ and $C$** across all three phases and **reduces inductive interference** on nearby communication lines.",
          "walkthrough": "1. **Verify the concentric hexagonal stranding rule:** A concentric cable starts with $1$ single central wire, and each surrounding hexagonal layer $k$ adds $6k$ identical wires ($6, 12, 18, \\dots$). Summing $n$ layers gives $1 + 6(1 + 2 + \\cdots + n) = 1 + 3n(n+1) = 3n^2 + 3n + 1$. Testing integer layers gives $n=1 \\to 7$, $n=2 \\to 19$, $n=3 \\to 37$, and $n=4 \\to 61$. Every valid total is odd, so $36$ is impossible.\n2. **Two benefits of transposition:** Rotating the three phase conductors at one-third and two-thirds of the line length ensures every phase spends equal distance in each tower position. That equalizes per-phase inductance $L$ and capacitance $C$ across the full run and cancels net magnetic induction on nearby telephone or communication lines."
        }
      ]
    },
    {
      "id": "etds-models-stability",
      "heading": "2. Line Models (Short, Medium, Long), Regulation, SIL & Power-Angle Stability",
      "lead": "Depending on transmission line length, engineers choose a simple series impedance, a lumped Pi or T network, or full distributed traveling-wave equations—all unified inside one two-port $ABCD$ model.",
      "blocks": [
        {
          "type": "table",
          "caption": "Short, Medium & Long Transmission Line Models and ABCD Constants",
          "headers": [
            "Line Class & Length",
            "Shunt Capacitance $Y$",
            "$A$ & $D$ Constants",
            "$B$ & $C$ Constants"
          ],
          "rows": [
            [
              "**Short Line** ($< 80\\text{ km}$ or $< 50\\text{ mi}$)",
              "Neglected ($Y = 0$)",
              "$A = D = 1$",
              "$B = Z,\\; C = 0$"
            ],
            [
              "**Medium Line: Nominal-$\\pi$** ($80\\text{–}250\\text{ km}$)",
              "Lumped half ($Y/2$) at each end",
              "$A = D = 1 + \\frac{YZ}{2}$",
              "$B = Z,\\; C = Y\\!\\left(1 + \\frac{YZ}{4}\\right)$"
            ],
            [
              "**Medium Line: Nominal-$T$** ($80\\text{–}250\\text{ km}$)",
              "Lumped full ($Y$) at the midpoint",
              "$A = D = 1 + \\frac{YZ}{2}$",
              "$B = Z\\!\\left(1 + \\frac{YZ}{4}\\right),\\; C = Y$"
            ],
            [
              "**Long Line** ($> 250\\text{ km}$ or $> 150\\text{ mi}$)",
              "Uniformly distributed along length",
              "$A = D = \\cosh(\\gamma \\ell)$",
              "$B = Z_c\\sinh(\\gamma\\ell),\\; C = \\frac{\\sinh(\\gamma\\ell)}{Z_c}$"
            ]
          ],
          "vars": [
            [
              "$Z = R + j X_L$",
              "total series impedance per phase over the full line length ($\\Omega$)"
            ],
            [
              "$Y = j \\omega C$",
              "total shunt charging admittance per phase over the full line length (siemens, $\\text{S}$); split into $Y/2$ at each end in the Nominal-$\\pi$ circuit"
            ],
            [
              "$\\gamma = \\sqrt{zy},\\; Z_c = \\sqrt{z/y}$",
              "propagation constant per kilometer and characteristic (surge) impedance in ohms ($\\Omega$), computed from per-kilometer impedance $z$ and admittance $y$"
            ]
          ],
          "note": "Every passive, symmetrical transmission line obeys two exact identities: **$A = D$** and **$AD - BC = 1$**. Use $AD - BC = 1$ as a fast arithmetic check on any two-port $ABCD$ exam problem.",
          "problem": "How do short ($<80\\text{ km}$), medium ($80\\text{–}250\\text{ km}$), and long ($>250\\text{ km}$) transmission lines differ in modeling shunt capacitance $Y$, and what exact determinant identity must every passive two-port ABCD line obey?",
          "answer": "Short: $Y$ neglected ($A=D=1, B=Z, C=0$); Medium: $Y$ lumped (Nominal-$\\pi$ splits $Y/2$ at each end; Nominal-$T$ puts $Y$ at midpoint); Long: $Y$ uniformly distributed ($\\cosh/\\sinh$). Every passive line satisfies **$AD - BC = 1$** (and $A = D$ if symmetrical).",
          "walkthrough": "1. **Compare how shunt admittance $Y$ is modeled by line length:** On a short line (under $80\\text{ km}$), shunt charging current is tiny enough to ignore ($Y = 0$). On a medium line ($80$ to $250\\text{ km}$), total shunt admittance $Y$ is significant and is lumped either as $Y/2$ at both ends (Nominal-$\\pi$) or all at the center (Nominal-$T$). On a long line (above $250\\text{ km}$), lumping becomes inaccurate, so resistance, inductance, and capacitance are modeled as uniformly distributed using hyperbolic functions $\\cosh(\\gamma\\ell)$ and $\\sinh(\\gamma\\ell)$.\n2. **Verify the passive two-port determinant identity:** By reciprocity, every passive linear two-port network must satisfy $AD - BC = 1$ (and when the line looks identical from either end, $A = D$ as well)."
        },
        {
          "type": "concept",
          "title": "ABCD Equations, Voltage Regulation, SIL & Power-Angle Stability",
          "body": "Once you know the four $ABCD$ constants of a line, you can link sending-end and receiving-end voltages and currents cleanly regardless of line length. To understand real power transfer, picture an everyday analogy (not a literal mechanical link): think of the sending-end and receiving-end voltages as two spinning gears joined by a flexible torsion shaft representing the line reactance $X$. Twisting the sending gear ahead by power angle $\\delta$ pushes real power down the line—up to a theoretical breaking limit at $\\delta = 90^\\circ$.",
          "formulas": [
            {
              "label": "Generalized Two-Port ABCD Line Equations",
              "eq": "\\begin{aligned}V_S &= A V_R + B I_R, \\quad I_S = C V_R + D I_R \\\\A D - B C &= 1 \\;\\;(\\text{and } A = D \\text{ for symmetrical lines})\\end{aligned}",
              "vars": [
                [
                  "$V_S, I_S$",
                  "sending-end **phase (line-to-neutral)** voltage phasor ($\\text{V}$) and sending-end line current phasor ($\\text{A}$)"
                ],
                [
                  "$V_R, I_R$",
                  "receiving-end **phase (line-to-neutral)** voltage phasor ($\\text{V}$, usually taken as the $0^\\circ$ reference) and load current phasor ($\\text{A}$)"
                ],
                [
                  "$A, D$",
                  "dimensionless voltage and current transfer ratios (complex numbers typically close to $1\\angle 0^\\circ$)"
                ],
                [
                  "$B, C$",
                  "series transfer impedance in ohms ($\\Omega$) and shunt transfer admittance in siemens ($\\text{S}$)"
                ]
              ],
              "steps": [
                "Convert the three-phase line-to-line receiving voltage into a **line-to-neutral phase voltage** using $V_{RN} = (V_{LL}/\\sqrt{3})\\angle 0^\\circ$.",
                "Compute the load current magnitude $I_R = P / (\\sqrt{3}\\,V_{LL}\\,\\text{PF})$ and assign phase angle $-\\cos^{-1}(\\text{PF})$ for a lagging power factor (or $+\\cos^{-1}(\\text{PF})$ for a leading power factor).",
                "Substitute $V_R$ and $I_R$ into $V_S = A V_R + B I_R$ and $I_S = C V_R + D I_R$, then multiply $|V_S|$ by $\\sqrt{3}$ to recover the sending-end line-to-line voltage."
              ],
              "variations": [
                "**Solving in reverse (from sending end to receiving end):** Using the determinant identity $AD - BC = 1$, invert the equations directly to obtain $V_R = D V_S - B I_S$ and $I_R = -C V_S + A I_S$.",
                "**Short-line simplification ($A = 1, B = Z, C = 0, D = 1$):** The general equations collapse to $V_{SN} = V_{RN} + I_R Z$ and $I_S = I_R$."
              ],
              "example": "A Nominal-$\\pi$ medium line has total per-phase impedance $Z = 10 + j40\\,\\Omega$ and shunt admittance $Y = j0.0004\\text{ S}$. First multiply $YZ = (j0.0004)(10 + j40) = -0.016 + j0.004$. Dividing by $2$ gives $YZ/2 = -0.008 + j0.002$, so $A = D = 1 + (-0.008 + j0.002) = 0.992 + j0.002$. The series constant is $B = Z = 10 + j40\\,\\Omega$, and $C = j0.0004(1 - 0.004 + j0.001)$, which satisfies $AD - BC = 1.000$ exactly.",
              "trap": "Always insert **phase (line-to-neutral)** voltages into $V_S = A V_R + B I_R$. Using line-to-line voltage alongside per-phase $I_R Z$ makes the calculated voltage drop $\\sqrt{3}$ times too small.",
              "problem": "A Nominal-$\\pi$ medium line has total per-phase $Z = 10 + j40\\,\\Omega$ and $Y = j0.0004\\text{ S}$. Compute its $A$ and $B$ constants and verify $A = D$.",
              "answer": "$A = D = 0.992 + j0.002$; $B = 10 + j40\\,\\Omega$.",
              "walkthrough": "1. **Identify the Nominal-$\\pi$ formulas:** For a symmetrical medium line modeled as a Nominal-$\\pi$ circuit with $Y/2$ at each end, the constants are $A = D = 1 + \\frac{YZ}{2}$ and $B = Z$. We are given $Z = 10 + j40\\,\\Omega$ and $Y = j0.0004\\text{ S}$.\n2. **Compute the complex product $YZ$ carefully:** Multiply term by term using $j^2 = -1$: $YZ = (j0.0004)(10) + (j0.0004)(j40) = j0.004 + j^2(0.016) = -0.016 + j0.004$.\n3. **Divide by $2$ and add $1$ to find $A$ and $D$:** Halving each part gives $\\frac{YZ}{2} = -0.008 + j0.002$. Adding $1$ yields $A = 1 + (-0.008 + j0.002) = \\mathbf{0.992 + j0.002}$. Because the two shunt arms are identical ($Y/2$ at both ends), the network is symmetrical, so $D = A = \\mathbf{0.992 + j0.002}$.\n4. **State the $B$ constant:** In a Nominal-$\\pi$ model, the series transfer constant equals the full series branch impedance: $B = Z = \\mathbf{10 + j40\\,\\Omega}$."
            },
            {
              "label": "Percent Voltage Regulation & Ferranti Effect",
              "eq": "\\%VR = \\frac{|V_S / A| - |V_R|}{|V_R|} \\times 100\\%",
              "vars": [
                [
                  "$\\%VR$",
                  "percent voltage regulation: the percentage rise in receiving-end voltage when full load is disconnected while $|V_S|$ stays fixed"
                ],
                [
                  "$|V_S / A|$",
                  "no-load receiving-end voltage magnitude $|V_{R,\\text{NL}}|$ (simplifies to $|V_S|$ on a short line because $A = 1$)"
                ],
                [
                  "$|V_R|$",
                  "full-load receiving-end voltage magnitude (use either both line-to-neutral or both line-to-line consistently)"
                ]
              ],
              "steps": [
                "Gather the full-load receiving voltage $|V_R|$, the sending-end voltage $|V_S|$, and the magnitude $|A|$ of the line's $A$ constant.",
                "Find the no-load receiving voltage by setting $I_R = 0$ in $V_S = A V_R + B I_R$, which gives $|V_{R,\\text{NL}}| = |V_S / A|$.",
                "Subtract full-load $|V_R|$ from $|V_{R,\\text{NL}}|$, divide by full-load $|V_R|$, and multiply by $100\\%$."
              ],
              "variations": [
                "**Negative voltage regulation (leading power factor):** When a heavily capacitive load draws leading current, the full-load voltage $|V_R|$ can rise higher than $|V_S / A|$, producing a **negative** percent voltage regulation.",
                "**Ferranti effect on lightly loaded lines:** On an open-circuited medium or long line, shunt capacitance makes $|A| < 1$ (for a lossless line, $|A| = |\\cos(\\beta\\ell)| < 1$). Dividing $|V_S|$ by a number smaller than $1$ pushes $|V_{R,\\text{NL}}| = |V_S / A|$ **higher** than $|V_S|$ because leading charging current flowing through series inductance lifts the receiving voltage."
              ],
              "example": "For a short line ($A = 1$) with $|V_S| = 14.3\\text{ kV}$ and $|V_R| = 13.2\\text{ kV}$, $\\%VR = (14.3 - 13.2) / 13.2 \\times 100\\% = (1.1 / 13.2) \\times 100\\% = 8.33\\%$. For a medium line at no load with $|A| = 0.96$ and $|V_S| = 230\\text{ kV}$, $|V_{R,\\text{NL}}| = 230 / 0.96 = 239.58\\text{ kV}$—a Ferranti rise of $+9.58\\text{ kV}$ above the sending end.",
              "trap": "On medium and long lines, dividing $|V_S|$ by $|A|$ is required to get the true no-load receiving voltage. Dropping $|A|$ ignores the Ferranti boost and gives the wrong regulation.",
              "problem": "A medium transmission line with $|A| = 0.96$ is energized at $|V_S| = 230\\text{ kV}$ with the receiving end open-circuited (no load). Find the no-load receiving voltage $|V_{R,\\text{NL}}|$ and name the physical effect responsible.",
              "answer": "$|V_{R,\\text{NL}}| \\approx \\mathbf{239.58\\text{ kV}}$ ($+9.58\\text{ kV}$ rise above sending voltage) — the **Ferranti effect**.",
              "walkthrough": "1. **Apply the two-port equation at no load:** Start from $V_S = A V_R + B I_R$. Because the receiving end is open-circuited, the load current is $I_R = 0$, leaving $V_S = A V_{R,\\text{NL}}$.\n2. **Solve for the receiving-end voltage magnitude:** Rearrange to $|V_{R,\\text{NL}}| = |V_S| / |A|$ and substitute $|V_S| = 230\\text{ kV}$ and $|A| = 0.96$: $|V_{R,\\text{NL}}| = 230\\text{ kV} / 0.96 = \\mathbf{239.58\\text{ kV}}$.\n3. **Identify the physical cause:** The receiving voltage sits $239.58 - 230 = 9.58\\text{ kV}$ higher than the sending voltage. This voltage rise under no-load or light-load conditions is the **Ferranti effect**, caused by leading capacitive charging current flowing through the transmission line's series inductance."
            },
            {
              "label": "Nominal-Pi Medium Line Currents, Loss & Efficiency",
              "eq": "\\begin{aligned}I_Z &= I_R + V_{RN}\\frac{Y}{2}, \\quad V_{SN} = V_{RN} + I_Z Z \\\\P_{\\text{loss}} &= 3|I_Z|^2 R, \\quad \\eta = \\frac{P_R}{P_R + P_{\\text{loss}}}\\end{aligned}",
              "diagram": {
                "id": "pwr-tline-nominal-pi",
                "caption": "Nominal-Pi medium line circuit showing series impedance Z flanked by two equal Y/2 shunt charging branches."
              },
              "vars": [
                [
                  "$I_Z$",
                  "phasor current flowing through the middle series impedance branch $Z = R + j X_L$ ($\\text{A}$)"
                ],
                [
                  "$V_{RN}(Y/2)$",
                  "receiving-end shunt capacitor charging current $I_{C2}$, which leads phase voltage $V_{RN}$ by $+90^\\circ$ ($\\text{A}$)"
                ],
                [
                  "$P_{\\text{loss}}, \\eta$",
                  "total three-phase real power copper loss in watts ($\\text{W}$) and transmission efficiency ($\\eta$)"
                ]
              ],
              "steps": [
                "Convert the receiving line-to-line voltage to phase voltage $V_{RN} = (V_{LL}/\\sqrt{3})\\angle 0^\\circ$, and compute load current $I_R = P_R / (\\sqrt{3}\\,V_{LL}\\,\\text{PF})$ at angle $-\\cos^{-1}(\\text{PF})$ for a lagging power factor.",
                "Find the receiving-end shunt charging current $I_{C2} = V_{RN}(Y/2)$ (purely $+j$, leading by $90^\\circ$) and add the two phasors using Kirchhoff's Current Law to obtain the series-branch current $I_Z = I_R + I_{C2}$.",
                "Compute sending phase voltage $V_{SN} = V_{RN} + I_Z Z$, total three-phase copper loss $P_{\\text{loss}} = 3|I_Z|^2 R$, and transmission efficiency $\\eta = P_R / (P_R + P_{\\text{loss}})$."
              ],
              "variations": [
                "**Finding total sending-end current $I_S$:** Remember to add the sending-end shunt capacitor branch after finding $V_{SN}$: $I_S = I_Z + V_{SN}(Y/2)$.",
                "**Why charging current can lower line losses:** With an inductive lagging load, the load current carries a negative imaginary component ($-j$), while the receiving-end capacitor draws a positive imaginary current ($+j$). They partly cancel, shrinking the magnitude $|I_Z|$ and reducing $3|I_Z|^2 R$ copper loss."
              ],
              "example": "A three-phase $230\\text{ kV}$ Nominal-$\\pi$ line delivers $40\\text{ MW}$ at $0.80$ lagging power factor with $Z = 12 + j50\\,\\Omega$ and $Y = j3.0\\times 10^{-4}\\text{ S}$. Converting to phase values gives $V_{RN} = 132{,}791\\angle 0^\\circ\\text{ V}$ and $I_R = 125.51\\angle -36.87^\\circ = 100.41 - j75.31\\text{ A}$. The receiving shunt current is $I_{C2} = 132{,}791(j1.5\\times 10^{-4}) = +j19.92\\text{ A}$. Adding gives $I_Z = 100.41 - j55.39\\text{ A}$ ($|I_Z| = 114.67\\text{ A}$), $P_{\\text{loss}} = 3(114.67)^2(12) = 0.473\\text{ MW}$, and $\\eta = 40 / 40.473 = 98.83\\%$.",
              "trap": "Always plug the **series-branch current $|I_Z|$**—not load current $|I_R|$ or sending current $|I_S|$—into $P_{\\text{loss}} = 3|I_Z|^2 R$, because resistance $R$ sits solely in the middle series branch of the Nominal-$\\pi$ model.",
              "problem": "A $230\\text{ kV}$ Nominal-$\\pi$ line ($Z = 12 + j50\\,\\Omega$, $Y = j3.0\\times 10^{-4}\\text{ S}$) delivers $40\\text{ MW}$ at $0.80$ lagging PF. Calculate series-branch current $|I_Z|$, 3-phase line loss, and transmission efficiency—and explain why $|I_Z|$ is smaller than load current $|I_R|$.",
              "answer": "$|I_Z| \\approx 114.67\\text{ A}$ (versus $|I_R| = 125.51\\text{ A}$), $P_{\\text{loss}} = 0.473\\text{ MW}$, $\\eta = 98.83\\%$. Leading charging current $I_{C2}$ partially cancels lagging load reactive current.",
              "walkthrough": "1. **Find receiving phase voltage and load current in rectangular form:** Convert $230\\text{ kV}$ line-to-line to line-to-neutral: $V_{RN} = 230{,}000 / \\sqrt{3} = 132{,}791\\angle 0^\\circ\\text{ V}$. Next find load current magnitude: $|I_R| = 40\\times 10^6 / (\\sqrt{3} \\times 230{,}000 \\times 0.80) = 125.51\\text{ A}$. Since $\\cos^{-1}(0.80) = 36.87^\\circ$ lagging, $I_R = 125.51(\\cos 36.87^\\circ - j\\sin 36.87^\\circ) = 100.41 - j75.31\\text{ A}$.\n2. **Add the receiving-end shunt charging current:** Half of the total admittance sits at the receiving end: $Y/2 = j1.5\\times 10^{-4}\\text{ S}$. Therefore $I_{C2} = V_{RN}(Y/2) = 132{,}791(j1.5\\times 10^{-4}) = +j19.92\\text{ A}$. By Kirchhoff's Current Law, $I_Z = I_R + I_{C2} = 100.41 + j(-75.31 + 19.92) = 100.41 - j55.39\\text{ A}$. Its magnitude is $|I_Z| = \\sqrt{100.41^2 + (-55.39)^2} = \\sqrt{10{,}082 + 3{,}068} = \\mathbf{114.67\\text{ A}}$.\n3. **Compute three-phase loss and efficiency:** Only the series branch carries resistance $R = 12\\,\\Omega$, so $P_{\\text{loss}} = 3(114.67)^2(12) = 3(13{,}149)(12) = 473{,}400\\text{ W} = \\mathbf{0.473\\text{ MW}}$. Total sending power is $40 + 0.473 = 40.473\\text{ MW}$, giving efficiency $\\eta = (40 / 40.473) \\times 100\\% = \\mathbf{98.83\\%}$.\n4. **Why $|I_Z| < |I_R|$:** The $+j19.92\\text{ A}$ leading capacitor current cancels part of the $-j75.31\\text{ A}$ inductive load current, reducing the reactive current carried by the series wire."
            },
            {
              "label": "Surge (Characteristic) Impedance & Surge Impedance Loading (SIL)",
              "eq": "Z_c = \\sqrt{\\frac{L}{C}}, \\quad \\text{SIL} = \\frac{V_{LL,\\text{rated}}^2}{Z_c}",
              "vars": [
                [
                  "$Z_c$",
                  "surge (characteristic) impedance of a lossless line ($\\Omega$; overhead lines typically sit around $250\\text{–}400\\,\\Omega$, while underground cables sit around $40\\text{–}60\\,\\Omega$)"
                ],
                [
                  "$L, C$",
                  "per-phase line inductance per kilometer ($\\text{H/km}$) and capacitance per kilometer ($\\text{F/km}$)"
                ],
                [
                  "$\\text{SIL}$",
                  "surge impedance loading (in megawatts when $V_{LL}$ is in kilovolts): the exact unity-power-factor load where inductive reactive power absorbed by the line equals capacitive reactive power generated by the line"
                ],
                [
                  "$V_{LL,\\text{rated}}$",
                  "rated three-phase line-to-line voltage in kilovolts ($\\text{kV}$)"
                ]
              ],
              "steps": [
                "Convert line inductance $L$ to henrys per kilometer ($\\text{H/km}$) and capacitance $C$ to farads per kilometer ($\\text{F/km}$), then calculate $Z_c = \\sqrt{L/C}$ in ohms.",
                "Square the rated three-phase line-to-line voltage in **kilovolts** and divide by $Z_c$ in ohms. Because $(\\text{kV})^2 / \\Omega = 10^6\\text{ V}^2/\\Omega = \\text{MW}$, the result is directly the three-phase surge impedance loading in **megawatts**."
              ],
              "variations": [
                "**Flat voltage profile at surge impedance loading:** When a lossless line carries a load equal to its exact $\\text{SIL}$, the voltage magnitude remains completely flat ($|V_S| = |V_R|$) from end to end.",
                "**Heavy loading compared with light loading:** Carrying more power than $\\text{SIL}$ causes inductive reactive consumption ($I^2 X_L$) to dominate, making voltage sag (requiring shunt capacitors). Carrying less power than $\\text{SIL}$ lets capacitive charging ($V^2/X_C$) dominate, making voltage rise (requiring shunt reactors)."
              ],
              "example": "A $230\\text{ kV}$ overhead line has $L = 1.0\\text{ mH/km} = 1.0\\times 10^{-3}\\text{ H/km}$ and $C = 0.011\\,\\mu\\text{F/km} = 1.1\\times 10^{-8}\\text{ F/km}$. The ratio is $L/C = 90{,}909.1\\,\\Omega^2$, so $Z_c = \\sqrt{90{,}909.1} = 301.51\\,\\Omega$. Squaring $230\\text{ kV}$ gives $52{,}900\\text{ kV}^2$, so $\\text{SIL} = 52{,}900 / 301.51 = 175.45\\text{ MW}$.",
              "trap": "Never insert line-to-neutral voltage $V_{LN}$ into $V^2 / Z_c$ for three-phase surge impedance loading. The factor of $3$ cancels cleanly ($3 V_{LN}^2 = V_{LL}^2$) only when you use **line-to-line** voltage.",
              "problem": "A lossless $230\\text{ kV}$ overhead line has $L = 1.0\\text{ mH/km}$ and $C = 0.011\\,\\mu\\text{F/km}$. Find its surge impedance $Z_c$ and Surge Impedance Loading ($\\text{SIL}$)—and state what happens to receiving voltage when load exceeds $\\text{SIL}$ versus falls below $\\text{SIL}$.",
              "answer": "$Z_c \\approx 301.51\\,\\Omega$, $\\text{SIL} \\approx 175.45\\text{ MW}$. Load $> \\text{SIL}$ causes **voltage sag** (net reactive power absorption); load $< \\text{SIL}$ causes **voltage rise** (net reactive power generation).",
              "walkthrough": "1. **Convert $L$ and $C$ into base SI units per kilometer:** We have $L = 1.0\\text{ mH/km} = 1.0\\times 10^{-3}\\text{ H/km}$ and $C = 0.011\\,\\mu\\text{F/km} = 0.011\\times 10^{-6} = 1.1\\times 10^{-8}\\text{ F/km}$.\n2. **Calculate surge impedance $Z_c$:** Divide $L$ by $C$: $(1.0\\times 10^{-3}) / (1.1\\times 10^{-8}) = 90{,}909.09\\,\\Omega^2$. Taking the square root yields $Z_c = \\sqrt{90{,}909.09} = \\mathbf{301.51\\,\\Omega}$.\n3. **Compute three-phase surge impedance loading ($\\text{SIL}$):** Square the rated line-to-line voltage ($230^2 = 52{,}900\\text{ kV}^2$) and divide by $Z_c$: $\\text{SIL} = 52{,}900 / 301.51 = \\mathbf{175.45\\text{ MW}}$.\n4. **Interpret voltage behavior above and below $\\text{SIL}$:** At $P = \\text{SIL}$, inductive reactive consumption ($I^2 X_L$) exactly cancels capacitive reactive generation ($V^2/X_C$), keeping voltage flat. Above $\\text{SIL}$, heavy current causes inductive consumption to win, pulling receiving voltage down (voltage sag); below $\\text{SIL}$, charging capacitance wins, lifting receiving voltage upward (voltage rise)."
            },
            {
              "label": "Lossless Power-Angle Equation & Steady-State Stability Limit",
              "eq": "P = \\frac{E_S E_R}{X}\\sin\\delta, \\quad P_{\\max} = \\frac{E_S E_R}{X} \\;(\\delta = 90^\\circ)",
              "vars": [
                [
                  "$P, P_{\\max}$",
                  "three-phase real power transferred and theoretical steady-state stability ceiling (in megawatts when $E_S, E_R$ are line-to-line kilovolts and $X$ is in ohms)"
                ],
                [
                  "$E_S, E_R$",
                  "sending-end and receiving-end line-to-line voltage magnitudes ($\\text{kV}$)"
                ],
                [
                  "$X$",
                  "total series inductive reactance per phase between the two buses ($\\Omega$)"
                ],
                [
                  "$\\delta$",
                  "power (load) angle between $E_S$ and $E_R$: practical steady-state operating angles stay around $30^\\circ\\text{–}45^\\circ$, while the theoretical ceiling occurs at $90^\\circ$"
                ]
              ],
              "steps": [
                "Substitute line-to-line voltages $E_S$ and $E_R$ in kilovolts and total per-phase reactance $X$ in ohms into $P_{\\max} = E_S E_R / X$ to get the three-phase stability ceiling directly in megawatts.",
                "Multiply $P_{\\max}$ by $\\sin\\delta$ for any given power angle $\\delta$, or invert to $\\delta = \\sin^{-1}(P / P_{\\max})$ when solving for the operating angle."
              ],
              "variations": [
                "**Why grid operators stay near $\\delta = 30^\\circ\\text{–}45^\\circ$:** Because $\\sin 30^\\circ = 0.5$, operating at $30^\\circ$ leaves a 2-to-1 reserve margin below $P_{\\max}$. If a sudden fault or line outage occurs, the system has room to swing without passing $90^\\circ$ and losing synchronism.",
                "**Three ways to raise the stability limit $P_{\\max}$:** Increase transmission voltage ($P_{\\max}$ grows as $V^2$), build parallel lines (cutting net reactance $X$ in half), or install **series capacitors** to cancel part of the inductive reactance $X$."
              ],
              "example": "A lossless $230\\text{ kV}$ corridor ($E_S = E_R = 230\\text{ kV}$) has series reactance $X = 60\\,\\Omega$. The theoretical steady-state limit is $P_{\\max} = (230 \\times 230) / 60 = 52{,}900 / 60 = 881.67\\text{ MW}$ at $\\delta = 90^\\circ$. At a safe operating angle of $\\delta = 30^\\circ$, $\\sin 30^\\circ = 0.5$, so the transferred power is $P = 881.67 \\times 0.5 = 440.83\\text{ MW}$.",
              "trap": "Do not confuse the **theoretical** steady-state ceiling ($\\delta = 90^\\circ$) with the **practical safe operating range** ($30^\\circ$ to $45^\\circ$).",
              "problem": "A lossless $230\\text{ kV}$ link ($E_S = E_R = 230\\text{ kV}$, $X = 60\\,\\Omega$) transfers power across an AC corridor. Find its steady-state stability limit $P_{\\max}$ and its power transfer at a practical operating angle $\\delta = 30^\\circ$—and name two ways to raise $P_{\\max}$.",
              "answer": "$P_{\\max} = 881.67\\text{ MW}$ ($\\delta = 90^\\circ$); $P(30^\\circ) = 440.83\\text{ MW}$. Raise $P_{\\max}$ by **raising system voltage**, adding **parallel lines**, or inserting **series capacitors** to cut $X$.",
              "walkthrough": "1. **Find the theoretical steady-state stability limit ($P_{\\max}$):** On a lossless line, real power reaches its maximum when $\\sin\\delta = 1$ ($\\delta = 90^\\circ$). Substitute line-to-line voltages $E_S = E_R = 230\\text{ kV}$ and per-phase reactance $X = 60\\,\\Omega$: first multiply $230 \\times 230 = 52{,}900\\text{ kV}^2$, then divide by $60\\,\\Omega$ to get $P_{\\max} = 52{,}900 / 60 = \\mathbf{881.67\\text{ MW}}$.\n2. **Find the power transferred at $\\delta = 30^\\circ$:** Multiply $P_{\\max}$ by $\\sin 30^\\circ = 0.5$: $P = 881.67 \\times 0.5 = \\mathbf{440.83\\text{ MW}}$.\n3. **Ways to increase $P_{\\max}$:** From $P_{\\max} = E_S E_R / X$, engineers can raise system voltage (increasing the numerator quadratically) or reduce net reactance $X$ by adding parallel transmission lines or inserting series capacitors."
            },
            {
              "label": "Maximum Power Delivery with Line Resistance ($R \\neq 0$)",
              "eq": "P_{\\max} = \\frac{|V_S||V_R|}{|Z|} - \\frac{|V_R|^2}{|Z|}\\cos\\theta_Z",
              "vars": [
                [
                  "$P_{\\max}$",
                  "maximum three-phase real power deliverable to the receiving end when line resistance $R$ is included (in megawatts when voltages are line-to-line kilovolts)"
                ],
                [
                  "$|V_S|, |V_R|$",
                  "sending-end and receiving-end line-to-line voltage magnitudes ($\\text{kV}$)"
                ],
                [
                  "$|Z|, \\theta_Z$",
                  "magnitude $|Z| = \\sqrt{R^2 + X^2}$ ($\\Omega$) and impedance angle $\\theta_Z = \\tan^{-1}(X/R)$ of the short line"
                ]
              ],
              "steps": [
                "Convert the rectangular line impedance $Z = R + jX$ into polar form $|Z|\\angle\\theta_Z$.",
                "Compute the first term $|V_S||V_R| / |Z|$ (which yields megawatts directly when voltages are in kilovolts and $|Z|$ is in ohms).",
                "Compute the resistance-loss deduction $(|V_R|^2 / |Z|)\\cos\\theta_Z$ and subtract it from the first term. Notice that if $R = 0$, then $\\theta_Z = 90^\\circ$ and $\\cos 90^\\circ = 0$, cleanly recovering the lossless formula $V_S V_R / X$."
              ],
              "variations": [
                "**Power angle at peak receiving power:** When resistance is present, maximum receiving-end power occurs at $\\delta = \\theta_Z$, which is strictly less than $90^\\circ$.",
                "**Single-phase version:** For a single-phase line, use the single-phase voltages directly in the exact same formula (yielding watts if voltages are in volts, or megawatts if in kilovolts)."
              ],
              "example": "A three-phase short line has $|V_S| = 33\\text{ kV}$, $|V_R| = 31.2\\text{ kV}$, and $Z = 10 + j20\\,\\Omega$. In polar form, $|Z| = \\sqrt{10^2 + 20^2} = \\sqrt{500} = 22.361\\,\\Omega$ and $\\theta_Z = \\tan^{-1}(20/10) = 63.43^\\circ$ ($\\cos\\theta_Z = 10/22.361 = 0.4472$). The first term is $(33 \\times 31.2)/22.361 = 46.05\\text{ MW}$ and the second term is $(31.2^2 / 22.361)(0.4472) = 19.47\\text{ MW}$, giving $P_{\\max} = 46.05 - 19.47 = 26.58\\text{ MW}$.",
              "trap": "Whenever a short-line maximum-power problem gives both resistance $R$ and reactance $X_L$, do not drop $R$—omitting the $(|V_R|^2/|Z|)\\cos\\theta_Z$ term dramatically overestimates deliverable power.",
              "problem": "A 3-phase short line has $|V_S| = 33\\text{ kV}$, $|V_R| = 31.2\\text{ kV}$, and series impedance $Z = 10 + j20\\,\\Omega$. Calculate maximum deliverable receiving-end real power $P_{\\max}$ including line resistance.",
              "answer": "**$26.58\\text{ MW}$** (occurring at $\\delta = \\theta_Z = 63.43^\\circ$).",
              "walkthrough": "1. **Convert series impedance $Z = 10 + j20\\,\\Omega$ to polar form:** Find the magnitude $|Z| = \\sqrt{10^2 + 20^2} = \\sqrt{100 + 400} = \\sqrt{500} = 22.361\\,\\Omega$. Find the impedance angle $\\theta_Z = \\tan^{-1}(20/10) = \\tan^{-1}(2) = 63.43^\\circ$, which gives $\\cos\\theta_Z = R / |Z| = 10 / 22.361 = 0.4472$.\n2. **Evaluate the first term of the maximum-power formula:** Multiply the line-to-line voltages: $33 \\times 31.2 = 1{,}029.6\\text{ kV}^2$. Divide by $|Z|$: $1{,}029.6 / 22.361 = 46.045\\text{ MW}$.\n3. **Evaluate the second (resistance) deduction term:** Square receiving voltage: $31.2^2 = 973.44\\text{ kV}^2$. Divide by $|Z|$ to get $973.44 / 22.361 = 43.533\\text{ MVA}$, then multiply by $\\cos 63.43^\\circ = 0.4472$: $43.533 \\times 0.4472 = 19.469\\text{ MW}$.\n4. **Subtract to obtain maximum deliverable power:** $P_{\\max} = 46.045 - 19.469 = 26.576\\text{ MW} \\approx \\mathbf{26.58\\text{ MW}}$, occurring at load angle $\\delta = \\theta_Z = 63.43^\\circ$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Power System Analysis: Power Flow (Y-Bus & Bus Types), Economic Dispatch & Equal-Area Stability",
          "body": "Moving from a single transmission line to an entire interconnected power grid brings three core system-wide problems: **power flow** (solving steady-state bus voltages using the bus admittance matrix), **economic dispatch** (splitting load among online power plants to minimize fuel cost), and **transient stability** (checking whether generators remain synchronized during and after a major short circuit).",
          "formulas": [
            {
              "label": "Bus Admittance Matrix ($\\mathbf{Y}_{\\text{bus}}$) & Power-Flow Bus Types",
              "eq": "\\begin{aligned}Y_{ii} &= y_{i0} + \\sum_{j \\neq i} y_{ij}, \\quad Y_{ij} = -y_{ij} \\;\\;(i \\neq j) \\\\\\text{Slack: }(|V|,\\delta)\\;\\text{known};\\;&\\text{PV: }(P,|V|)\\;\\text{known};\\;\\text{PQ: }(P,Q)\\;\\text{known}\\end{aligned}",
              "vars": [
                [
                  "$Y_{ii}, Y_{ij}$",
                  "diagonal self-admittance (sum of all admittances connected to bus $i$) and off-diagonal mutual admittance (**negative** of the line admittance directly linking bus $i$ to bus $j$)"
                ],
                [
                  "$\\text{Slack (Swing) Bus}$",
                  "reference bus where voltage magnitude $|V|$ and angle $\\delta$ are fixed (typically $1.0\\angle 0^\\circ\\text{ p.u.}$); its real power $P$ and reactive power $Q$ are solved last so it absorbs unknown grid losses"
                ],
                [
                  "$\\text{PV (Generator) Bus}$",
                  "voltage-controlled generator bus where real power $P$ and voltage magnitude $|V|$ are specified, while reactive power $Q$ and phase angle $\\delta$ are computed"
                ],
                [
                  "$\\text{PQ (Load) Bus}$",
                  "standard load bus (the majority of buses on a grid) where real power $P$ and reactive power $Q$ are specified, while $|V|$ and $\\delta$ are computed"
                ]
              ],
              "steps": [
                "Convert every series line impedance $z_{ij}$ into its admittance $y_{ij} = 1 / z_{ij}$. Recall that a pure inductive reactance $z = +jX$ has negative imaginary admittance $y = 1/(jX) = -j(1/X)$.",
                "Build each diagonal entry $Y_{ii}$ by summing every line admittance and ground shunt $y_{i0}$ touching bus $i$. Build each off-diagonal entry as $Y_{ij} = -y_{ij}$ (or $0$ if no direct line connects buses $i$ and $j$, which makes large grid matrices highly sparse).",
                "Classify every bus before solving power flow: every interconnected system requires one Slack bus to anchor the $0^\\circ$ phase reference and balance losses, and a PV generator bus reverts to a PQ bus if its reactive output hits its $Q_{\\min}$ or $Q_{\\max}$ ceiling."
              ],
              "variations": [
                "**Newton–Raphson compared with Gauss–Seidel:** Newton–Raphson exhibits **quadratic convergence** (usually finishing in 3 to 5 iterations regardless of system size, making it standard for large grids). Gauss–Seidel uses less memory per iteration but converges linearly and slows down rapidly as bus count grows.",
                "**Fast Decoupled Power Flow (FDPF):** High-voltage transmission lines have high $X/R$ ratios, which lets engineers separate real power versus voltage angle ($\\Delta P\\text{–}\\Delta\\delta$) from reactive power versus voltage magnitude ($\\Delta Q\\text{–}\\Delta|V|$) for ultra-fast contingency studies."
              ],
              "example": "Suppose Bus 1 and Bus 2 are connected by a lossless line $z_{12} = j0.20\\text{ p.u.}$ ($y_{12} = 1/(j0.20) = -j5.0\\text{ p.u.}$) with a shunt capacitor $y_{20} = +j0.5\\text{ p.u.}$ at Bus 2. Then $Y_{11} = -j5.0\\text{ p.u.}$, $Y_{22} = -j5.0 + j0.5 = -j4.5\\text{ p.u.}$, and the off-diagonal terms negate $y_{12}$: $Y_{12} = Y_{21} = -(-j5.0) = +j5.0\\text{ p.u.}$",
              "trap": "Off-diagonal entries in $\\mathbf{Y}_{\\text{bus}}$ always carry a **minus sign** ($Y_{ij} = -y_{ij}$). Because an inductive line has negative admittance ($-jB$), negating it makes the off-diagonal entry positive ($+jB$).",
              "problem": "Two buses are linked by a series line of impedance $z_{12} = j0.20\\text{ pu}$, with a shunt capacitor $y_{20} = +j0.5\\text{ pu}$ at Bus 2. Construct the $2\\times 2$ $\\mathbf{Y}_{\\text{bus}}$ matrix, and state what two quantities are **specified** versus **unknown** at a PV (generator) bus and why a Slack bus is mandatory.",
              "answer": "$\\mathbf{Y}_{\\text{bus}} = \\begin{bmatrix}-j5.0 & +j5.0\\\\ +j5.0 & -j4.5\\end{bmatrix}\\text{ p.u.}$ At a **PV bus**, $(P, |V|)$ are specified and $(Q, \\delta)$ are solved. A **Slack bus** sets the angle reference and supplies unknown transmission losses.",
              "walkthrough": "1. **Convert series line impedance to admittance:** Using $1/j = -j$, invert the line impedance $z_{12} = j0.20\\text{ p.u.}$ to get $y_{12} = 1 / (j0.20) = -j5.0\\text{ p.u.}$ The shunt capacitor at Bus 2 is already given in admittance form as $y_{20} = +j0.5\\text{ p.u.}$\n2. **Compute the diagonal entries ($Y_{11}, Y_{22}$):** Bus 1 touches only the line, so $Y_{11} = y_{12} = -j5.0\\text{ p.u.}$ Bus 2 touches both the line and its shunt capacitor, so sum them: $Y_{22} = y_{12} + y_{20} = -j5.0 + j0.5 = -j4.5\\text{ p.u.}$\n3. **Compute the off-diagonal entries ($Y_{12}, Y_{21}$):** Negate the connecting line admittance: $Y_{12} = Y_{21} = -y_{12} = -(-j5.0) = +j5.0\\text{ p.u.}$, giving $\\mathbf{Y}_{\\text{bus}} = \\begin{bmatrix}-j5.0 & +j5.0\\\\ +j5.0 & -j4.5\\end{bmatrix}\\text{ p.u.}$\n4. **Identify PV and Slack bus roles:** At a voltage-controlled generator (PV) bus, real power $P$ and voltage magnitude $|V|$ are specified, while reactive power $Q$ and angle $\\delta$ are solved. Because total $I^2R$ transmission losses are not known until all bus voltages are solved, every network needs one Slack bus whose $P$ and $Q$ float to balance losses while anchoring the $0^\\circ$ angle reference."
            },
            {
              "label": "Economic Dispatch (Equal Incremental Cost $\\lambda$ & Penalty Factor)",
              "eq": "\\begin{aligned}\\frac{dC_1}{dP_1} &= \\frac{dC_2}{dP_2} = \\lambda \\;\\;(\\text{lossless}) \\\\L_i\\frac{dC_i}{dP_i} &= \\lambda, \\quad L_i = \\frac{1}{1 - \\partial P_L / \\partial P_i} \\;\\;(\\text{with losses})\\end{aligned}",
              "vars": [
                [
                  "$dC_i/dP_i$",
                  "incremental fuel cost ($\\text{IC}_i$) of generator $i$ in currency per megawatt-hour (the derivative of its fuel cost curve $C_i(P_i)$)"
                ],
                [
                  "$\\lambda$",
                  "system incremental cost, representing the marginal cost of supplying one additional megawatt of load"
                ],
                [
                  "$L_i$",
                  "transmission-loss penalty factor of generator $i$ ($L_i > 1$ whenever raising $P_i$ increases grid losses $P_L$)"
                ]
              ],
              "steps": [
                "If given total fuel cost curves $C_i(P_i)$, differentiate each curve with respect to $P_i$ to get each unit's linear incremental cost $\\text{IC}_i = a_i P_i + b_i$.",
                "For lossless dispatch, equate $\\text{IC}_1 = \\text{IC}_2 = \\lambda$ and solve simultaneously with the power balance equation $P_1 + P_2 = P_{\\text{load}}$.",
                "Check generator operating bounds ($P_{\\min} \\le P_i \\le P_{\\max}$). If a unit hits its limit, clamp that unit at its limit and dispatch the remaining demand across the other unconstrained units."
              ],
              "variations": [
                "**Accounting for transmission losses:** When a remote power plant causes positive incremental line losses ($\\partial P_L / \\partial P_i > 0$), its penalty factor $L_i = 1 / (1 - \\partial P_L / \\partial P_i)$ exceeds $1$. Multiplying its fuel cost by $L_i$ makes its delivered energy more expensive, so economic dispatch shifts output toward plants closer to the load.",
                "**Unit commitment compared with economic dispatch:** **Unit commitment** is the discrete scheduling decision of which generators to start up or shut down over hours or days; **economic dispatch** divides megawatts continuously among generators that are already online."
              ],
              "example": "Two online units serve $250\\text{ MW}$ (lossless) with incremental costs $\\text{IC}_1 = 0.04 P_1 + 20$ and $\\text{IC}_2 = 0.06 P_2 + 16\\text{ \\$/MWh}$. Substituting $P_2 = 250 - P_1$ gives $0.04 P_1 + 20 = 0.06(250 - P_1) + 16 = 31 - 0.06 P_1$. Collecting terms yields $0.10 P_1 = 11$, so $P_1 = 110\\text{ MW}$, $P_2 = 140\\text{ MW}$, and $\\lambda = 0.04(110) + 20 = 24.40\\text{ \\$/MWh}$.",
              "trap": "Always verify generator minimum and maximum megawatt limits after solving $\\text{IC}_1 = \\text{IC}_2$, and remember to **multiply** $\\text{IC}_i$ by the penalty factor $L_i = 1 / (1 - \\partial P_L / \\partial P_i)$ rather than dividing.",
              "problem": "Two online thermal units supply a $250\\text{ MW}$ load (losses neglected) with incremental costs $\\text{IC}_1 = 0.04 P_1 + 20$ and $\\text{IC}_2 = 0.06 P_2 + 16\\text{ \\$/MWh}$ (both unconstrained). Find the optimal dispatch $P_1, P_2$ and system $\\lambda$—and state how a positive incremental transmission loss ($\\partial P_L/\\partial P_1 = 0.20$) shifts $P_1$.",
              "answer": "Lossless: **$P_1 = 110\\text{ MW}$**, **$P_2 = 140\\text{ MW}$**, **$\\lambda = 24.40\\text{ \\$/MWh}$**. With $\\partial P_L/\\partial P_1 = 0.20$, Unit 1's penalty factor rises to $L_1 = 1.25$, **decreasing $P_1$** and shifting load to Unit 2.",
              "walkthrough": "1. **Set up equal incremental cost and total load balance:** Because both units are unconstrained and losses are initially neglected, minimum total fuel cost occurs when $\\text{IC}_1 = \\text{IC}_2 = \\lambda$ subject to $P_1 + P_2 = 250\\text{ MW}$.\n2. **Substitute $P_2 = 250 - P_1$ and solve for $P_1$:** Equate $0.04 P_1 + 20 = 0.06(250 - P_1) + 16$. Expand the right-hand side carefully: $0.06 \\times 250 = 15$, so $15 - 0.06 P_1 + 16 = 31 - 0.06 P_1$. Move the $P_1$ terms to the left and constants to the right: $(0.04 + 0.06)P_1 = 31 - 20 \\implies 0.10 P_1 = 11$, giving $P_1 = 11 / 0.10 = \\mathbf{110\\text{ MW}}$.\n3. **Find $P_2$ and system incremental cost $\\lambda$:** Subtract to get $P_2 = 250 - 110 = \\mathbf{140\\text{ MW}}$. Check $\\lambda$ on both units: $\\lambda = 0.04(110) + 20 = 4.40 + 20 = \\mathbf{24.40\\text{ \\$/MWh}}$ (and $0.06(140) + 16 = 8.40 + 16 = 24.40\\text{ \\$/MWh}$, confirming the algebra).\n4. **Effect of transmission loss on Unit 1:** With $\\partial P_L / \\partial P_1 = 0.20$, Unit 1's penalty factor becomes $L_1 = 1 / (1 - 0.20) = 1 / 0.80 = 1.25$. Because its effective delivered cost $L_1\\,\\text{IC}_1$ increases by $25\\%$, optimal dispatch **decreases $P_1$** and shifts more generation onto Unit 2."
            },
            {
              "label": "Swing Equation & Equal-Area Criterion (Transient Stability)",
              "eq": "\\begin{aligned}\\frac{H}{\\pi f}\\frac{d^2\\delta}{dt^2} &= P_m - P_e(\\delta) \\\\A_{\\text{accel}} &= \\int_{\\delta_0}^{\\delta_c}(P_m - P_{e,\\text{fault}})\\,d\\delta \\le A_{\\text{decel,max}} = \\int_{\\delta_c}^{\\delta_{\\max}}(P_{e,\\text{post}} - P_m)\\,d\\delta\\end{aligned}",
              "vars": [
                [
                  "$H$",
                  "generator inertia constant in megajoules per megavolt-ampere ($\\text{MJ/MVA}$, equivalent to seconds): stored rotational kinetic energy at synchronous speed divided by rated $\\text{MVA}$"
                ],
                [
                  "$P_m, P_e$",
                  "mechanical turbine input power and electrical power exported to the grid in per-unit ($\\text{p.u.}$); any mismatch accelerates or decelerates the rotor"
                ],
                [
                  "$A_{\\text{accel}}, A_{\\text{decel}}$",
                  "accelerating energy area accumulated while the fault is on ($\\delta_0$ to clearing angle $\\delta_c$) compared with the maximum decelerating energy area available after clearing ($\\delta_c$ to $\\delta_{\\max}$)"
                ]
              ],
              "steps": [
                "During a sudden short circuit near a generator, electrical output $P_e$ collapses while mechanical turbine input $P_m$ stays nearly constant. The excess power $(P_m - P_e)$ pushes the rotor angle $\\delta$ forward, accumulating accelerating area $A_1$.",
                "When circuit breakers clear the fault at clearing angle $\\delta_c$, post-fault electrical output rises above $P_m$, slowing the rotor back down across decelerating area $A_2$.",
                "By the Equal-Area Criterion, the generator stays transiently stable if and only if the maximum available decelerating area $A_{2,\\max}$ (up to $\\delta_{\\max} = 180^\\circ - \\delta_{\\text{post}}$) is at least as large as $A_1$. The boundary case $A_1 = A_{2,\\max}$ defines the critical clearing angle $\\delta_{\\text{cr}}$."
              ],
              "variations": [
                "**Practical ways to strengthen transient stability:** Use faster circuit breakers and high-speed relays (shrinking clearing time $t_c$ and accelerating area $A_1$), keep parallel lines or series capacitors in service (lowering post-fault reactance $X_{\\text{post}}$ so decelerating area $A_2$ stays tall), apply high-speed automatic reclosing (`IEEE 79`), use fast automatic voltage regulators (AVRs) with power system stabilizers (PSSs), or increase machine inertia $H$.",
                "**Sudden mechanical load step (no short circuit):** If turbine power jumps suddenly from $P_{m1}$ to $P_{m2}$, the rotor accelerates past the new equilibrium angle $\\delta_1$ and oscillates until its decelerating area balances the initial accelerating area."
              ],
              "example": "During a bolted three-phase fault directly at a generator's outgoing bus, $P_{e,\\text{fault}} = 0$, so accelerating area is simply the rectangle $A_1 = P_m(\\delta_c - \\delta_0)$. Cutting breaker clearing time from $6\\text{ cycles}$ ($100\\text{ ms}$) down to $3\\text{ cycles}$ ($50\\text{ ms}$) dramatically shrinks $(\\delta_c - \\delta_0)$ and $A_1$, giving the rotor far more margin to recover synchronism.",
              "trap": "The steady-state stability ceiling is $\\delta = 90^\\circ$, **but** during a transient fault swing the rotor can safely swing past $90^\\circ$ as long as it slows to a stop and turns back before reaching $\\delta_{\\max} = 180^\\circ - \\delta_{\\text{post}}$.",
              "problem": "A synchronous generator is delivering $P_m = 0.8\\text{ pu}$ over two parallel transmission lines when a 3-phase fault strikes one line. Using the Equal-Area Criterion, explain what happens to accelerating area $A_1$ and maximum decelerating area $A_{2,\\max}$ if (a) breaker clearing time is cut in half, and (b) the faulted line stays permanently tripped out instead of reclosing successfully.",
              "answer": "(a) Halving clearing time sharply **shrinks accelerating area $A_1$**, improving transient stability margin. (b) Leaving one parallel line out raises post-fault reactance $X_{\\text{post}}$, **shrinking available decelerating area $A_{2,\\max}$** and reducing stability margin.",
              "walkthrough": "1. **Trace the fault interval (accelerating area $A_1$):** While the fault sits on one line, electrical power $P_{e,\\text{fault}}$ falls well below $P_m = 0.8\\text{ p.u.}$, so the swing equation accelerates the rotor forward from $\\delta_0$ to $\\delta_c$. Cutting the breaker clearing time in half dramatically reduces the angle $\\delta_c$ reached before clearing, which directly **shrinks $A_1$** and increases the stability margin.\n2. **Trace the post-fault interval (decelerating area $A_{2,\\max}$):** After clearing, the maximum height of the electrical power curve is $P_{\\max,\\text{post}} = E V / X_{\\text{post}}$. If the faulted parallel line stays permanently open instead of reclosing, the equivalent reactance between generator and grid roughly doubles, cutting the peak height of the $P_{e,\\text{post}}$ curve and **shrinking $A_{2,\\max}$**—leaving less braking energy to stop the rotor before $\\delta_{\\max}$."
            }
          ]
        }
      ]
    },
    {
      "id": "pu-symmetrical-components",
      "heading": "3. Per-Unit System & Symmetrical Components ($a$-Operator)",
      "lead": "The per-unit system eliminates awkward transformer turns-ratio conversions across a multi-voltage power grid, while symmetrical components turn unbalanced short circuits into three straightforward balanced networks.",
      "blocks": [
        {
          "type": "concept",
          "title": "Per-Unit Base Quantities, Base Change & the $a$-Operator",
          "body": "The per-unit (p.u.) system simply expresses every voltage, current, power, and impedance as a dimensionless fraction of a chosen local base value. As an everyday analogy—not a literal electrical rule—it works like converting exam scores out of $50$ and out of $200$ into percentages so you can compare them on one common scale. Across a power grid, choosing voltage bases in the exact transformer turns ratios makes every transformer's per-unit impedance identical on both sides.",
          "formulas": [
            {
              "label": "Three-Phase Per-Unit Base Impedance & Base Current",
              "eq": "\\begin{aligned}Z_{\\text{base}} &= \\frac{(\\text{kV}_{\\text{base}})^2}{\\text{MVA}_{\\text{base}}} \\\\I_{\\text{base}} &= \\frac{\\text{MVA}_{\\text{base}}}{\\sqrt{3}\\,\\text{kV}_{\\text{base}}}\\end{aligned}",
              "diagram": {
                "id": "pwr-per-unit-zones",
                "caption": "Three-zone per-unit power network sharing one common MVA base while voltage bases step across transformers by turns ratio."
              },
              "vars": [
                [
                  "$Z_{\\text{base}}$",
                  "base impedance for a specific voltage zone in ohms ($\\Omega$); actual ohmic impedance is $Z_{\\Omega} = Z_{\\text{p.u.}} Z_{\\text{base}}$"
                ],
                [
                  "$I_{\\text{base}}$",
                  "base line current in kiloamperes ($\\text{kA}$); multiply by $1{,}000$ to express in amperes ($\\text{A}$)"
                ],
                [
                  "$\\text{kV}_{\\text{base}}$",
                  "base **line-to-line** voltage of that transformer zone in kilovolts ($\\text{kV}$)"
                ],
                [
                  "$\\text{MVA}_{\\text{base}}$",
                  "single common three-phase apparent power base shared across the entire power system in megavolt-amperes ($\\text{MVA}$)"
                ]
              ],
              "steps": [
                "Choose one single three-phase base apparent power ($\\text{MVA}_{\\text{base}}$) for the whole grid, and propagate $\\text{kV}_{\\text{base}}$ into every voltage zone using each transformer's exact line-to-line voltage ratio.",
                "Compute the base impedance in each zone using $Z_{\\text{base}} = (\\text{kV}_{\\text{base}})^2 / \\text{MVA}_{\\text{base}}$ in ohms. Notice that the factor of $3$ cancels out when line-to-line $\\text{kV}$ and three-phase $\\text{MVA}$ are paired together.",
                "Convert transmission line ohms into per-unit via $Z_{\\text{p.u.}} = Z_{\\Omega} / Z_{\\text{base}}$, and convert final per-unit currents back into real amperes via $I_{\\text{actual}} = I_{\\text{p.u.}} \\cdot I_{\\text{base}}$."
              ],
              "variations": [
                "**Working in kilovolt-amperes ($\\text{kVA}$) instead of $\\text{MVA}$:** Because $1\\text{ MVA} = 1{,}000\\text{ kVA}$, write $Z_{\\text{base}} = (\\text{kV}_{\\text{base}})^2 \\times 1{,}000 / \\text{kVA}_{\\text{base}}$, or equivalently $V_{\\text{base}}^2 / S_{\\text{base}}$ using volts and volt-amperes.",
                "**Converting nameplate percent impedance into actual ohms:** Divide percent impedance by $100$ to get per-unit impedance, then multiply by $Z_{\\text{base}}$ on whichever winding side (high-voltage or low-voltage) the problem requests."
              ],
              "example": "On a three-phase system base of $100\\text{ MVA}$ and $138\\text{ kV}$, squaring the voltage base gives $138^2 = 19{,}044\\text{ kV}^2$, so $Z_{\\text{base}} = 19{,}044 / 100 = 190.44\\,\\Omega$. The base current is $I_{\\text{base}} = 100\\times 10^6 / (\\sqrt{3} \\times 138{,}000) = 100\\times 10^6 / 239{,}023 = 418.4\\text{ A}$.",
              "trap": "Always pair **line-to-line** $\\text{kV}_{\\text{base}}$ with **three-phase** $\\text{MVA}_{\\text{base}}$ inside $Z_{\\text{base}} = \\text{kV}^2/\\text{MVA}$—never divide by $\\sqrt{3}$ or $3$ in that formula.",
              "problem": "On a $100\\text{ MVA}$, $138\\text{ kV}$ three-phase system base, compute base impedance $Z_{\\text{base}}$ and base line current $I_{\\text{base}}$.",
              "answer": "$Z_{\\text{base}} = 190.44\\,\\Omega$; $I_{\\text{base}} \\approx 418.4\\text{ A}$.",
              "walkthrough": "1. **Identify the system base values:** We are given three-phase apparent power base $\\text{MVA}_{\\text{base}} = 100\\text{ MVA}$ and line-to-line voltage base $\\text{kV}_{\\text{base}} = 138\\text{ kV}$.\n2. **Compute base impedance $Z_{\\text{base}}$:** Substitute directly into $Z_{\\text{base}} = (\\text{kV}_{\\text{base}})^2 / \\text{MVA}_{\\text{base}}$. First square the kilovolt rating: $138^2 = 19{,}044\\text{ kV}^2$. Dividing by $100\\text{ MVA}$ yields $Z_{\\text{base}} = 19{,}044 / 100 = \\mathbf{190.44\\,\\Omega}$.\n3. **Compute base line current $I_{\\text{base}}$:** Substitute into $I_{\\text{base}} = S_{\\text{base}} / (\\sqrt{3}\\,V_{LL,\\text{base}})$. Convert to base units ($100\\times 10^6\\text{ VA}$ and $138{,}000\\text{ V}$): the denominator is $\\sqrt{3} \\times 138{,}000 = 239{,}023\\text{ V}$. Dividing gives $I_{\\text{base}} = 100{,}000{,}000 / 239{,}023 = 418.37\\text{ A} \\approx \\mathbf{418.4\\text{ A}}$."
            },
            {
              "label": "Per-Unit Impedance Change of Base",
              "eq": "Z_{\\text{pu,new}} = Z_{\\text{pu,old}}\\!\\left(\\frac{S_2}{S_1}\\right)\\!\\left(\\frac{V_1}{V_2}\\right)^2",
              "vars": [
                [
                  "$Z_{\\text{pu,new}}, Z_{\\text{pu,old}}$",
                  "converted per-unit impedance on the new system base and original nameplate per-unit impedance on the equipment's own rating"
                ],
                [
                  "$S_2, S_1$",
                  "new common system apparent power base ($S_{\\text{new}}$) and old nameplate apparent power rating ($S_{\\text{old}}$)"
                ],
                [
                  "$V_1, V_2$",
                  "old nameplate voltage rating ($V_{\\text{old}}$) and new zone base voltage ($V_{\\text{new}}$)—notice that the **old** voltage sits in the numerator and is **squared**"
                ]
              ],
              "steps": [
                "List the equipment's original nameplate values ($Z_{\\text{pu,old}}, S_1, V_1$) alongside the system's new base values ($S_2, V_2$) in matching units.",
                "Form the apparent power ratio $S_2 / S_1$ (a larger new $\\text{MVA}$ base makes per-unit impedance larger).",
                "Form the squared voltage ratio $(V_1 / V_2)^2$ (a larger new voltage base makes per-unit impedance smaller), then multiply all three factors together."
              ],
              "variations": [
                "**When old and new base voltages match ($V_1 = V_2$):** The voltage ratio equals $1$, so the formula simplifies to $Z_{\\text{pu,new}} = Z_{\\text{pu,old}}(S_2 / S_1)$.",
                "**Quick sanity check from the definition:** Because $Z_{\\text{p.u.}} = Z_{\\Omega} \\cdot S_{\\text{base}} / V_{\\text{base}}^2$, changing bases keeps physical ohms $Z_{\\Omega}$ constant, which immediately proves that $Z_{\\text{p.u.}}$ scales directly with $S_{\\text{base}}$ and inversely with $V_{\\text{base}}^2$."
              ],
              "example": "A generator rated $25\\text{ MVA}$, $13.2\\text{ kV}$ has subtransient reactance $X'' = 0.08\\text{ p.u.}$ On a new system base of $100\\text{ MVA}$ and $13.8\\text{ kV}$, the power ratio is $100 / 25 = 4.0$, and the voltage ratio is $13.2 / 13.8 = 0.95652$, whose square is $0.91493$. Multiplying gives $Z_{\\text{pu,new}} = 0.08 \\times 4.0 \\times 0.91493 = 0.2928\\text{ p.u.}$",
              "trap": "Flipping the voltage ratio is the most common per-unit exam mistake. Anchor the pattern clearly: **new apparent power on top, old voltage on top (squared)**.",
              "problem": "A generator rated $25\\text{ MVA}$, $13.2\\text{ kV}$ has $X'' = 0.08\\text{ pu}$. Convert $X''$ to a new system base of $100\\text{ MVA}$ and $13.8\\text{ kV}$.",
              "answer": "**$0.2928\\text{ p.u.}$**",
              "walkthrough": "1. **Identify old and new base values:** The generator nameplate gives $Z_{\\text{pu,old}} = 0.08\\text{ p.u.}$, $S_1 = 25\\text{ MVA}$, and $V_1 = 13.2\\text{ kV}$. The new system base has $S_2 = 100\\text{ MVA}$ and $V_2 = 13.8\\text{ kV}$.\n2. **Evaluate each scaling ratio separately:** First compute the apparent power ratio: $S_2 / S_1 = 100 / 25 = 4.0$. Next compute the voltage ratio (old over new): $V_1 / V_2 = 13.2 / 13.8 = 0.95652$. Square that voltage ratio: $(0.95652)^2 = 0.91493$.\n3. **Multiply all factors to get the converted impedance:** $Z_{\\text{pu,new}} = 0.08 \\times 4.0 \\times 0.91493 = 0.32 \\times 0.91493 = \\mathbf{0.2928\\text{ p.u.}}$"
            },
            {
              "label": "Symmetrical Component Rotation Operator ($a = 1\\angle 120^\\circ$)",
              "eq": "\\begin{aligned}a &= 1\\angle 120^\\circ = -0.5 + j0.866 \\\\a^2 &= 1\\angle 240^\\circ = -0.5 - j0.866 \\\\1 &+ a + a^2 = 0, \\quad a^3 = 1\\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "unit complex operator that rotates any phasor counterclockwise by $+120^\\circ$ without changing its magnitude"
                ],
                [
                  "$a^2$",
                  "unit complex operator that rotates any phasor counterclockwise by $+240^\\circ$ (identical to $-120^\\circ$)"
                ],
                [
                  "$1 + a + a^2 = 0$",
                  "fundamental cancellation identity: three equal phasors spaced $120^\\circ$ apart always sum to exact zero"
                ]
              ],
              "steps": [
                "Convert $a$ to rectangular form $-0.5 + j0.8660$ (exact $-\\frac{1}{2} + j\\frac{\\sqrt{3}}{2}$) and $a^2$ to $-0.5 - j0.8660$ whenever you need to add or subtract complex terms.",
                "Use polar angle addition for multiplication: because $j = 1\\angle 90^\\circ$ and $a = 1\\angle 120^\\circ$, their product is $a \\cdot j = 1\\angle 210^\\circ = -0.8660 - j0.5000$.",
                "Simplify higher powers using $a^3 = 1$ (so $a^4 = a$ and $a^5 = a^2$) and simplify three-phase sums using $1 + a + a^2 = 0$."
              ],
              "variations": [
                "**High-frequency board exam identity:** Evaluating $aj + 1$ gives $(-0.8660 - j0.5000) + 1 = (1 - 0.8660) - j0.5000 = 0.1340 - j0.5000$.",
                "**Handy difference shortcuts:** Memorize $1 - a = \\sqrt{3}\\angle -30^\\circ$, $1 - a^2 = \\sqrt{3}\\angle +30^\\circ$, and $a^2 - a = -j\\sqrt{3}$ to speed up line-to-line fault algebra."
              ],
              "example": "Adding the rectangular forms directly confirms $1 + a + a^2 = 1 + (-0.5 + j0.8660) + (-0.5 - j0.8660) = (1 - 0.5 - 0.5) + j(0.8660 - 0.8660) = 0$. Similarly, $a \\cdot j = (-0.5 + j0.8660)(j) = -j0.5 + j^2(0.8660) = -0.8660 - j0.5000$, and adding $1$ produces $0.134 - j0.500$.",
              "trap": "Check that your scientific calculator is set to **DEGREE** mode before keying `1∠120` in complex mode—radian mode silently treats $120$ as $120\\text{ radians}$ and produces completely wrong numbers.",
              "problem": "Using symmetrical component operator $a = 1\\angle 120^\\circ$, evaluate $1 + a + a^2$ and $aj + 1$ in rectangular form.",
              "answer": "$1 + a + a^2 = \\mathbf{0}$; $aj + 1 \\approx \\mathbf{0.134 - j0.500}$.",
              "walkthrough": "1. **Write $a$ and $a^2$ in rectangular form:** Using $\\cos 120^\\circ = -0.5$ and $\\sin 120^\\circ = +\\frac{\\sqrt{3}}{2} \\approx +0.8660$, we get $a = -0.5 + j0.8660$. Similarly, $a^2 = 1\\angle 240^\\circ = -0.5 - j0.8660$.\n2. **Verify $1 + a + a^2$:** Add real parts and imaginary parts separately: real part $= 1 + (-0.5) + (-0.5) = 0$; imaginary part $= 0 + 0.8660 + (-0.8660) = 0$. Thus $1 + a + a^2 = \\mathbf{0}$.\n3. **Compute $aj + 1$:** First multiply $a$ by $j$ using $j^2 = -1$: $a \\cdot j = (-0.5 + j0.8660)j = -j0.5000 + j^2(0.8660) = -0.8660 - j0.5000$. Now add $1$ to the real part: $(1 - 0.8660) - j0.5000 = \\mathbf{0.134 - j0.500}$."
            },
            {
              "label": "Sequence Components ($I_{a0}, I_{a1}, I_{a2}$) from Unbalanced Phases",
              "eq": "\\begin{aligned}I_{a0} &= \\frac{1}{3}(I_a + I_b + I_c) \\\\I_{a1} &= \\frac{1}{3}(I_a + a I_b + a^2 I_c) \\\\I_{a2} &= \\frac{1}{3}(I_a + a^2 I_b + a I_c)\\end{aligned}",
              "diagram": {
                "id": "pwr-symmetrical-components",
                "caption": "Three-phase phasor sets showing positive-sequence (abc), negative-sequence (acb), and equal in-phase zero-sequence components."
              },
              "vars": [
                [
                  "$I_{a0}$",
                  "**zero-sequence** current: three equal, in-phase phasors that return together through the neutral wire or ground ($I_n = 3 I_{a0}$)"
                ],
                [
                  "$I_{a1}$",
                  "**positive-sequence** current: three equal balanced phasors $120^\\circ$ apart in normal $a$-$b$-$c$ rotation"
                ],
                [
                  "$I_{a2}$",
                  "**negative-sequence** current: three equal balanced phasors $120^\\circ$ apart in reversed $a$-$c$-$b$ rotation (which induces double-frequency heating in generator rotors)"
                ],
                [
                  "$I_a, I_b, I_c$",
                  "actual unbalanced three-phase currents (the exact same transformation equations also apply to phase voltages $V_a, V_b, V_c$)"
                ]
              ],
              "steps": [
                "Set your calculator to complex mode (`CMPLX`) in **degrees** and prepare the operators $a = 1\\angle 120^\\circ$ and $a^2 = 1\\angle 240^\\circ$.",
                "Find the zero-sequence current first by adding $I_a + I_b + I_c$ and dividing by $3$. Notice that in any three-wire ungrounded system with no neutral or ground return, $I_a + I_b + I_c = 0$, so $I_{a0}$ must be zero.",
                "Compute $I_{a1}$ (putting $a$ on $I_b$ and $a^2$ on $I_c$) and $I_{a2}$ (swapping to put $a^2$ on $I_b$ and $a$ on $I_c$)."
              ],
              "variations": [
                "**Reconstructing actual phase currents from sequence components:** Reverse the transformation using $I_a = I_{a0} + I_{a1} + I_{a2}$, $I_b = I_{a0} + a^2 I_{a1} + a I_{a2}$, and $I_c = I_{a0} + a I_{a1} + a^2 I_{a2}$.",
                "**Neutral and ground return shortcut:** Because the positive- and negative-sequence sets are balanced and sum to zero, the entire neutral or ground current equals three times the zero-sequence current: $I_n = I_a + I_b + I_c = 3 I_{a0}$."
              ],
              "example": "During a Phase-$a$ single-line-to-ground fault, $I_a = 30\\angle 0^\\circ\\text{ A}$ while the two healthy phases carry $I_b = 0\\text{ A}$ and $I_c = 0\\text{ A}$. Plugging into all three equations leaves only the $I_a$ term: $I_{a0} = I_{a1} = I_{a2} = \\frac{1}{3}(30\\angle 0^\\circ) = 10\\angle 0^\\circ\\text{ A}$, and the ground return current is $I_n = 3(10\\angle 0^\\circ) = 30\\angle 0^\\circ\\text{ A}$.",
              "trap": "Do not confuse the analysis and synthesis multipliers for phase $b$: **finding $I_{a1}$** multiplies $I_b$ by $a$, whereas **rebuilding $I_b$** multiplies $I_{a1}$ by $a^2$.",
              "problem": "During a Phase-$a$ single line-to-ground fault, $I_a = 30\\angle 0^\\circ\\text{ A}$ and $I_b = I_c = 0\\text{ A}$. Calculate all three sequence currents $I_{a0}, I_{a1}, I_{a2}$ and the total ground/neutral return current $I_n$.",
              "answer": "$I_{a0} = I_{a1} = I_{a2} = 10\\angle 0^\\circ\\text{ A}$; $I_n = 3 I_{a0} = 30\\angle 0^\\circ\\text{ A}$.",
              "walkthrough": "1. **Substitute the given phase currents into the zero-sequence equation:** We have $I_a = 30\\angle 0^\\circ\\text{ A}$ and $I_b = I_c = 0\\text{ A}$. Thus $I_{a0} = \\frac{1}{3}(30\\angle 0^\\circ + 0 + 0) = \\mathbf{10\\angle 0^\\circ\\text{ A}}$.\n2. **Evaluate the positive- and negative-sequence currents:** Because $I_b = 0$ and $I_c = 0$, the $a I_b$ and $a^2 I_c$ terms both vanish: $I_{a1} = \\frac{1}{3}(30\\angle 0^\\circ + 0 + 0) = \\mathbf{10\\angle 0^\\circ\\text{ A}}$, and $I_{a2} = \\frac{1}{3}(30\\angle 0^\\circ + 0 + 0) = \\mathbf{10\\angle 0^\\circ\\text{ A}}$. All three sequence currents are identical in a Phase-$a$ single-line-to-ground fault.\n3. **Compute total neutral/ground return current:** By Kirchhoff's Current Law, $I_n = I_a + I_b + I_c = 3 I_{a0} = 3(10\\angle 0^\\circ) = \\mathbf{30\\angle 0^\\circ\\text{ A}}$."
            }
          ]
        }
      ]
    },
    {
      "id": "fault-analysis",
      "heading": "4. Short-Circuit Fault Analysis (Three-Phase, SLG, LL, DLG & MVA Method)",
      "lead": "Short-circuit calculations determine the maximum fault currents that circuit breakers must interrupt safely and that protective relays must detect reliably.",
      "blocks": [
        {
          "type": "concept",
          "title": "Symmetrical & Unsymmetrical Fault Formulas",
          "body": "Each short-circuit type connects the positive-sequence ($Z_1$), negative-sequence ($Z_2$), and zero-sequence ($Z_0$) Thevenin networks at the faulted bus in a specific series or parallel combination, driven by the pre-fault internal voltage $E_a$ (usually assumed to be $1.0\\angle 0^\\circ\\text{ p.u.}$ when load current is neglected).",
          "formulas": [
            {
              "label": "Balanced Three-Phase Fault Current & Fault MVA",
              "eq": "I_{f,3\\phi} = \\frac{E_a}{Z_1}, \\quad \\text{MVA}_{\\text{sc}} = \\frac{\\text{MVA}_{\\text{base}}}{|Z_{1,\\text{pu}}|}",
              "vars": [
                [
                  "$I_{f,3\\phi}$",
                  "per-unit three-phase symmetrical fault current (multiply by the faulted bus's $I_{\\text{base}}$ to get amperes)"
                ],
                [
                  "$E_a$",
                  "pre-fault line-to-neutral voltage at the fault bus in per-unit (normally $1.0\\angle 0^\\circ\\text{ p.u.}$)"
                ],
                [
                  "$Z_1$",
                  "Thevenin positive-sequence impedance looking into the faulted bus ($\\text{p.u.}$)"
                ],
                [
                  "$\\text{MVA}_{\\text{sc}}$",
                  "three-phase short-circuit apparent power capacity (fault level) at the bus in megavolt-amperes ($\\text{MVA}$)"
                ]
              ],
              "steps": [
                "Reduce the grid's positive-sequence reactance diagram to a single Thevenin impedance $Z_1$ (in per-unit) at the faulted bus.",
                "Divide pre-fault voltage $E_a$ (usually $1.0\\text{ p.u.}$) by $Z_1$ to get the per-unit fault current $I_{f,3\\phi}$, then multiply by $I_{\\text{base}}$ at the faulted bus to obtain amperes.",
                "Compute the short-circuit fault level in megavolt-amperes by dividing the system base apparent power $\\text{MVA}_{\\text{base}}$ by $|Z_{1,\\text{pu}}|$."
              ],
              "variations": [
                "**Why $Z_2$ and $Z_0$ are ignored:** A balanced three-phase fault keeps all three phases completely symmetrical, so both negative-sequence current ($I_{a2}$) and zero-sequence current ($I_{a0}$) equal zero.",
                "**Using subtransient reactance ($X''_d$):** Because fault current peaks during the first few cycles, engineers use generator subtransient reactance $X''_d$ when checking momentary and breaker interrupting duties."
              ],
              "example": "At a $13.8\\text{ kV}$ bus on a $100\\text{ MVA}$ base, $I_{\\text{base}} = 100\\times 10^6 / (\\sqrt{3} \\times 13{,}800) = 4{,}183.7\\text{ A}$. With $Z_1 = j0.20\\text{ p.u.}$ and $E_a = 1.0\\text{ p.u.}$, $|I_{f,3\\phi}| = 1.0 / 0.20 = 5.00\\text{ p.u.}$ Multiplying by base current gives $5.00 \\times 4{,}183.7 = 20{,}918.5\\text{ A} \\approx 20.92\\text{ kA}$, and $\\text{MVA}_{\\text{sc}} = 100 / 0.20 = 500\\text{ MVA}$.",
              "trap": "Always multiply per-unit fault current by $I_{\\text{base}}$ of the **faulted bus's voltage zone**, not the generator's voltage zone.",
              "problem": "At a $13.8\\text{ kV}$ bus ($100\\text{ MVA}$ base, $I_{\\text{base}} = 4{,}183.7\\text{ A}$), Thevenin positive-sequence impedance is $Z_1 = j0.20\\text{ pu}$ ($E_a = 1.0\\text{ pu}$). Find the 3-phase symmetrical fault current (pu and kA) and short-circuit MVA.",
              "answer": "$|I_{f,3\\phi}| = 5.00\\text{ p.u.} \\approx 20.92\\text{ kA}$; $\\text{MVA}_{\\text{sc}} = 500\\text{ MVA}$.",
              "walkthrough": "1. **Apply the balanced three-phase fault formula:** Because a three-phase fault is symmetrical, only the positive-sequence impedance $Z_1 = j0.20\\text{ p.u.}$ limits current. With $E_a = 1.0\\text{ p.u.}$, compute $|I_{f,3\\phi}| = |E_a| / |Z_1| = 1.0 / 0.20 = \\mathbf{5.00\\text{ p.u.}}$\n2. **Convert per-unit fault current to kiloamperes:** Multiply the per-unit current by the given $13.8\\text{ kV}$-zone base current $I_{\\text{base}} = 4{,}183.7\\text{ A}$: $I_{f,3\\phi} = 5.00 \\times 4{,}183.7\\text{ A} = 20{,}918.5\\text{ A} \\approx \\mathbf{20.92\\text{ kA}}$.\n3. **Compute the bus short-circuit capacity:** Divide $\\text{MVA}_{\\text{base}}$ by $|Z_{1,\\text{pu}}|$: $\\text{MVA}_{\\text{sc}} = 100\\text{ MVA} / 0.20 = \\mathbf{500\\text{ MVA}}$."
            },
            {
              "label": "Single Line-to-Ground (SLG) Fault Current",
              "eq": "\\begin{aligned}I_{a1} &= I_{a2} = I_{a0} = \\frac{E_a}{Z_1 + Z_2 + Z_0 + 3 Z_f} \\\\I_f &= 3 I_{a1}\\end{aligned}",
              "vars": [
                [
                  "$I_{a1}, I_{a2}, I_{a0}$",
                  "equal positive-, negative-, and zero-sequence currents, because all three sequence networks wire **in series** for a single-line-to-ground (SLG) fault"
                ],
                [
                  "$Z_1, Z_2, Z_0$",
                  "Thevenin positive-, negative-, and zero-sequence impedances at the faulted bus ($\\text{p.u.}$)"
                ],
                [
                  "$Z_f$",
                  "fault impedance to ground ($\\text{p.u.}$; $Z_f = 0$ for a solid bolted fault; note the factor **$3 Z_f$**)"
                ],
                [
                  "$I_f$",
                  "total Phase-$a$ fault current flowing into ground ($I_a = I_{a0} + I_{a1} + I_{a2} = 3 I_{a1}$ in per-unit)"
                ]
              ],
              "steps": [
                "Add $Z_1$, $Z_2$, $Z_0$, and $3 Z_f$ together because all three sequence networks sit in series.",
                "Divide pre-fault voltage $E_a$ (typically $1.0\\text{ p.u.}$) by that total series sum to find the sequence current $I_{a1}$.",
                "Multiply $I_{a1}$ by $3$ to get the total faulted-phase current $I_f$ in per-unit (and multiply by $I_{\\text{base}}$ if actual amperes are requested)."
              ],
              "variations": [
                "**Most frequent overhead-line fault:** Single-line-to-ground faults make up roughly $70\\%$ to $80\\%$ of all faults on overhead transmission lines (typically from lightning flashover or tree contact).",
                "**When a single-line-to-ground fault exceeds a three-phase fault:** Whenever $Z_0 < Z_1$ (with $Z_2 \\approx Z_1$, common right at solidly grounded generators or transformers), the sum $2Z_1 + Z_0$ is less than $3Z_1$, making $|I_{f,\\text{SLG}}| > |I_{f,3\\phi}|$."
              ],
              "example": "At a bus with $Z_1 = j0.20\\text{ p.u.}$, $Z_2 = j0.20\\text{ p.u.}$, $Z_0 = j0.10\\text{ p.u.}$, $E_a = 1.0\\text{ p.u.}$, and $Z_f = 0$, the total series sequence impedance is $j0.20 + j0.20 + j0.10 = j0.50\\text{ p.u.}$ Thus $|I_{a1}| = 1.0 / 0.50 = 2.00\\text{ p.u.}$, and total fault current is $|I_{f,\\text{SLG}}| = 3 \\times 2.00 = 6.00\\text{ p.u.}$—higher than the $5.00\\text{ p.u.}$ three-phase fault.",
              "trap": "Do not forget the factor of **$3$** in both places: **$3 Z_f$** inside the denominator and **$I_f = 3 I_{a1}$** at the final step.",
              "problem": "At a bus with $Z_1 = j0.20$, $Z_2 = j0.20$, and $Z_0 = j0.10\\text{ pu}$ ($E_a = 1.0\\text{ pu}$, $Z_f = 0$), compute the bolted SLG fault current in per-unit and explain why it exceeds the $5.00\\text{ pu}$ 3-phase fault.",
              "answer": "$|I_{f,\\text{SLG}}| = \\mathbf{6.00\\text{ p.u.}}$ ($> 5.00\\text{ p.u.}$ because $Z_0 < Z_1$ with $Z_2 = Z_1$).",
              "walkthrough": "1. **Sum the three sequence impedances in series:** For a bolted single-line-to-ground (SLG) fault ($Z_f = 0$), the positive-, negative-, and zero-sequence networks connect in series: $Z_{\\text{total}} = Z_1 + Z_2 + Z_0 = j0.20 + j0.20 + j0.10 = j0.50\\text{ p.u.}$\n2. **Find the positive-sequence current $I_{a1}$:** Divide pre-fault voltage $E_a = 1.0\\text{ p.u.}$ by the magnitude $|Z_{\\text{total}}| = 0.50\\text{ p.u.}$: $|I_{a1}| = 1.0 / 0.50 = 2.00\\text{ p.u.}$\n3. **Multiply by $3$ to get total fault current:** Because $I_{a0} = I_{a1} = I_{a2}$, the total current in Phase $a$ is $|I_{f,\\text{SLG}}| = 3 |I_{a1}| = 3 \\times 2.00 = \\mathbf{6.00\\text{ p.u.}}$\n4. **Why it exceeds the three-phase fault:** A three-phase fault gives $|I_{f,3\\phi}| = 1.0 / 0.20 = 5.00\\text{ p.u.}$ Whenever $Z_2 = Z_1$ and $Z_0 < Z_1$, the average of the three sequence impedances $(2Z_1 + Z_0)/3$ is smaller than $Z_1$ alone, so $3/(2Z_1 + Z_0) > 1/Z_1$."
            },
            {
              "label": "Line-to-Line (LL) Fault Current",
              "eq": "I_{a1} = -I_{a2} = \\frac{E_a}{Z_1 + Z_2 + Z_f}, \\quad |I_f| = \\sqrt{3}\\,|I_{a1}|",
              "vars": [
                [
                  "$I_{a1}, I_{a2}$",
                  "positive- and negative-sequence currents (equal in magnitude and opposite in sign, because the positive and negative networks connect in parallel across $Z_f$)"
                ],
                [
                  "$I_{a0}$",
                  "always **exact zero**, because a line-to-line (LL) fault involves no connection to ground"
                ],
                [
                  "$|I_f|$",
                  "magnitude of fault current in the two shorted phases ($I_b = -I_c = -j\\sqrt{3}\\,I_{a1}$)"
                ]
              ],
              "steps": [
                "Set zero-sequence current $I_{a0} = 0$ and ignore $Z_0$ completely.",
                "Add $Z_1 + Z_2 + Z_f$ and divide into pre-fault voltage $E_a$ to obtain $I_{a1}$.",
                "Multiply $|I_{a1}|$ by $\\sqrt{3}$ to obtain the per-unit faulted phase current $|I_b| = |I_c|$ (then multiply by $I_{\\text{base}}$ if amperes are asked)."
              ],
              "variations": [
                "**Fast $86.6\\%$ shortcut:** When $Z_1 = Z_2$ and $Z_f = 0$, the line-to-line fault current simplifies immediately to $|I_{f,\\text{LL}}| = \\frac{\\sqrt{3}}{2}|I_{f,3\\phi}| \\approx 0.866\\,|I_{f,3\\phi}|$.",
                "**Fault impedance multiplier:** Notice that a line-to-line fault uses plain **$Z_f$** in the denominator—never $3 Z_f$."
              ],
              "example": "With $Z_1 = j0.20\\text{ p.u.}$, $Z_2 = j0.20\\text{ p.u.}$, $E_a = 1.0\\text{ p.u.}$, and $Z_f = 0$, the sequence denominator is $j0.20 + j0.20 = j0.40\\text{ p.u.}$ Thus $|I_{a1}| = 1.0 / 0.40 = 2.50\\text{ p.u.}$, and multiplying by $\\sqrt{3} = 1.7321$ gives $|I_{f,\\text{LL}}| = 4.330\\text{ p.u.}$ (which matches $0.866 \\times 5.00\\text{ p.u.}$).",
              "trap": "Zero-sequence impedance $Z_0$ never enters a line-to-line fault calculation—if an exam lists $Z_0$ on a line-to-line fault problem, treat it as an unused distractor.",
              "problem": "At the same bus ($Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$, $E_a = 1.0\\text{ pu}$), find the bolted **line-to-line (LL)** fault current in per-unit.",
              "answer": "**$4.330\\text{ p.u.}$** ($0.866 \\times$ the three-phase fault; $Z_0$ is not used).",
              "walkthrough": "1. **Drop the zero-sequence network:** A line-to-line (LL) fault touches only two phases without reaching ground, so $I_{a0} = 0$ and the given $Z_0 = j0.10\\text{ p.u.}$ is not used.\n2. **Compute the positive-sequence current $I_{a1}$:** With $Z_f = 0$ (bolted fault), add $Z_1 + Z_2 = j0.20 + j0.20 = j0.40\\text{ p.u.}$ Divide $E_a = 1.0\\text{ p.u.}$ by $0.40\\text{ p.u.}$: $|I_{a1}| = 1.0 / 0.40 = 2.50\\text{ p.u.}$\n3. **Multiply by $\\sqrt{3}$ to obtain faulted phase current:** $|I_{f,\\text{LL}}| = \\sqrt{3}\\,|I_{a1}| = 1.7321 \\times 2.50 = \\mathbf{4.330\\text{ p.u.}}$ (confirming the $0.866 \\times 5.00\\text{ p.u.} = 4.330\\text{ p.u.}$ shortcut because $Z_1 = Z_2$)."
            },
            {
              "label": "Double Line-to-Ground (DLG) Fault Sequence Current",
              "eq": "I_{a1} = \\frac{E_a}{Z_1 + \\bigl[Z_2 \\parallel (Z_0 + 3 Z_f)\\bigr]}",
              "vars": [
                [
                  "$I_{a1}$",
                  "positive-sequence current; for a double-line-to-ground (DLG) fault, all three sequence networks wire in **parallel**"
                ],
                [
                  "$Z_2 \\parallel (Z_0 + 3 Z_f)$",
                  "parallel combination of the negative- and zero-sequence branches, equal to $\\frac{Z_2(Z_0 + 3 Z_f)}{Z_2 + Z_0 + 3 Z_f}$"
                ],
                [
                  "$I_{a2}, I_{a0}$",
                  "found by current division across the parallel branches: $I_{a0} = -I_{a1}\\frac{Z_2}{Z_2 + Z_0 + 3 Z_f}$, and total current into ground is $I_g = 3 I_{a0}$"
                ]
              ],
              "steps": [
                "Combine $Z_2$ in parallel with $(Z_0 + 3 Z_f)$ using product over sum: $Z_{\\text{par}} = \\frac{Z_2(Z_0 + 3 Z_f)}{Z_2 + Z_0 + 3 Z_f}$.",
                "Add $Z_1 + Z_{\\text{par}}$ and divide into pre-fault voltage $E_a$ to obtain $I_{a1}$.",
                "Apply current division to find the fraction of $I_{a1}$ flowing through the zero-sequence branch ($I_{a0}$), then multiply $|I_{a0}|$ by $3$ to get total ground fault current $|I_g|$."
              ],
              "variations": [
                "**Quick way to remember all three unsymmetrical fault connections:** Single-line-to-ground wires all three sequence networks in **series**; line-to-line wires positive and negative in **parallel** (with zero open); double-line-to-ground wires all three sequence networks in **parallel**."
              ],
              "example": "With $Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ p.u.}$, $E_a = 1.0\\text{ p.u.}$, and $Z_f = 0$, the parallel branch is $Z_{\\text{par}} = (0.20)(0.10)/(0.20 + 0.10) = 0.020/0.30 = j0.0667\\text{ p.u.}$ Adding $Z_1$ gives $j0.2667\\text{ p.u.}$, so $|I_{a1}| = 1.0 / 0.2667 = 3.750\\text{ p.u.}$ Current division gives $|I_{a0}| = 3.750 \\times (0.20 / 0.30) = 2.500\\text{ p.u.}$, and total ground current is $|I_g| = 3(2.500) = 7.500\\text{ p.u.}$",
              "trap": "In the current-divider step for $I_{a0}$, remember that the **opposite** branch impedance ($Z_2$) sits in the numerator, and remember to multiply $|I_{a0}|$ by $3$ to obtain total ground current $|I_g|$.",
              "problem": "At the same bus ($Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$, $E_a = 1.0\\text{ pu}$, $Z_f = 0$), compute $I_{a1}$, $I_{a0}$, and total ground fault current $|I_g|$ for a bolted **double line-to-ground (DLG)** fault.",
              "answer": "$|I_{a1}| = 3.750\\text{ p.u.}$, $|I_{a0}| = 2.500\\text{ p.u.}$, total ground current $|I_g| = \\mathbf{7.500\\text{ p.u.}}$",
              "walkthrough": "1. **Combine $Z_2$ and $Z_0$ in parallel:** Because the fault is bolted ($Z_f = 0$), compute $Z_{\\text{par}} = Z_2 \\parallel Z_0 = \\frac{(j0.20)(j0.10)}{j0.20 + j0.10} = j\\frac{0.020}{0.30} = j0.06667\\text{ p.u.}$\n2. **Find the positive-sequence current $|I_{a1}|$:** Add $Z_1$ in series with $Z_{\\text{par}}$: $Z_{\\text{total}} = j0.20 + j0.06667 = j0.26667\\text{ p.u.}$ Divide $E_a = 1.0\\text{ p.u.}$ by $0.26667\\text{ p.u.}$: $|I_{a1}| = 1.0 / 0.26667 = \\mathbf{3.750\\text{ p.u.}}$\n3. **Use current division to find $|I_{a0}|$:** Current $I_{a1}$ splits between $Z_2$ and $Z_0$, so the share entering $Z_0$ uses the opposite impedance $Z_2$ in the numerator: $|I_{a0}| = |I_{a1}| \\times \\frac{|Z_2|}{|Z_2 + Z_0|} = 3.750 \\times \\frac{0.20}{0.20 + 0.10} = 3.750 \\times \\frac{2}{3} = \\mathbf{2.500\\text{ p.u.}}$\n4. **Find total fault current into ground:** Multiply the zero-sequence current by $3$: $|I_g| = 3 |I_{a0}| = 3 \\times 2.500 = \\mathbf{7.500\\text{ p.u.}}$"
            },
            {
              "label": "Short-Circuit MVA Method (Series & Parallel Combining)",
              "eq": "\\begin{aligned}\\text{MVA}_k &= \\frac{\\text{MVA}_{\\text{rated}}}{X_{\\text{pu}}} \\\\\\text{MVA}_{\\text{ser}} &= \\frac{\\text{MVA}_1\\,\\text{MVA}_2}{\\text{MVA}_1 + \\text{MVA}_2} \\\\\\text{MVA}_{\\text{par}} &= \\text{MVA}_1 + \\text{MVA}_2\\end{aligned}",
              "vars": [
                [
                  "$\\text{MVA}_k$",
                  "individual short-circuit apparent power contribution of each generator, transformer, or transmission line (for a line, $\\text{MVA}_{\\text{line}} = \\text{kV}^2 / X_{\\Omega}$)"
                ],
                [
                  "$\\text{MVA}_{\\text{ser}}$",
                  "equivalent short-circuit $\\text{MVA}$ for elements wired in **series** (combines using product over sum, just like parallel resistors)"
                ],
                [
                  "$\\text{MVA}_{\\text{par}}$",
                  "equivalent short-circuit $\\text{MVA}$ for parallel sources or parallel lines (combines by simple addition)"
                ]
              ],
              "steps": [
                "Convert every power-system component into its own short-circuit megavolt-ampere ($\\text{MVA}$) capacity: divide rated $\\text{MVA}$ by per-unit reactance $X_{\\text{p.u.}}$ for machines and transformers, or compute $\\text{kV}^2 / X_{\\Omega}$ for lines.",
                "Combine components connected in **series** using the product-over-sum formula ($1/\\text{MVA}_{\\text{eq}} = 1/\\text{MVA}_1 + 1/\\text{MVA}_2$).",
                "Combine parallel paths or parallel sources by adding their $\\text{MVA}$ values directly—no common base selection or voltage base changes are required."
              ],
              "variations": [
                "**Why the MVA method saves exam time:** Because each component's short-circuit $\\text{MVA}$ is already base-independent, you skip choosing a system $\\text{MVA}_{\\text{base}}$ and skip converting bases across transformers during quick three-phase bolted fault calculations.",
                "**Converting final fault MVA to amperes:** Divide the equivalent short-circuit $\\text{MVA}_{\\text{sc}}$ by $\\sqrt{3}\\,V_{LL}$ (in kilovolts) to obtain the symmetrical fault current in kiloamperes."
              ],
              "example": "A utility grid with a $1{,}000\\text{ MVA}$ short-circuit level feeds a $50\\text{ MVA}$, $5\\%$ ($0.05\\text{ p.u.}$) transformer in series. The transformer's individual fault contribution is $\\text{MVA}_{\\text{tx}} = 50 / 0.05 = 1{,}000\\text{ MVA}$. Combining the grid and transformer in series via product over sum gives $(1{,}000 \\times 1{,}000) / (1{,}000 + 1{,}000) = 500\\text{ MVA}$.",
              "trap": "Because short-circuit $\\text{MVA}$ is inversely proportional to reactance ($\\text{MVA} \\propto 1/X$), the combining rules are **opposite** to resistance: **series** elements use product over sum, while **parallel** elements add directly.",
              "problem": "A utility grid with $1{,}000\\text{ MVA}$ fault capacity feeds a $50\\text{ MVA}$, $5\\%$ ($0.05\\text{ pu}$) step-down transformer in series. Use the MVA method to find the 3-phase fault MVA on the transformer secondary bus.",
              "answer": "**$500\\text{ MVA}$**.",
              "walkthrough": "1. **Find the transformer's individual short-circuit MVA:** Express $5\\%$ reactance as a per-unit decimal ($X_{\\text{p.u.}} = 0.05$) and divide rated capacity by reactance: $\\text{MVA}_{\\text{tx}} = 50\\text{ MVA} / 0.05 = 1{,}000\\text{ MVA}$.\n2. **Combine the utility grid and transformer in series:** In the MVA method, series elements combine using product over sum: $\\text{MVA}_{\\text{sc}} = \\frac{\\text{MVA}_{\\text{grid}} \\times \\text{MVA}_{\\text{tx}}}{\\text{MVA}_{\\text{grid}} + \\text{MVA}_{\\text{tx}}} = \\frac{1{,}000 \\times 1{,}000}{1{,}000 + 1{,}000} = \\frac{1{,}000{,}000}{2{,}000} = \\mathbf{500\\text{ MVA}}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Symmetrical & Unsymmetrical Fault Quick-Comparison Table",
          "headers": [
            "Fault Type",
            "Sequence Network Connection",
            "Zero Sequence ($I_{a0}$)?",
            "Bolted Fault Current ($Z_1 = Z_2$)"
          ],
          "rows": [
            [
              "**Three-Phase (LLL)**",
              "Positive ($Z_1$) only",
              "No ($I_{a0} = 0$)",
              "$I_f = E_a / Z_1$ (baseline $100\\%$)"
            ],
            [
              "**Single-Line-to-Ground (SLG)**",
              "$Z_1, Z_2, Z_0$ in **Series**",
              "Yes ($I_f = 3 I_{a0}$)",
              "$I_f = \\frac{3 E_a}{2 Z_1 + Z_0}$ (exceeds three-phase if $Z_0 < Z_1$)"
            ],
            [
              "**Line-to-Line (LL)**",
              "$Z_1$ and $Z_2$ in **Parallel**",
              "No ($I_{a0} = 0$)",
              "$I_f = \\frac{\\sqrt{3}}{2}(E_a / Z_1) = 0.866\\,I_{f,3\\phi}$"
            ],
            [
              "**Double-Line-to-Ground (DLG)**",
              "$Z_1, Z_2, Z_0$ in **Parallel**",
              "Yes ($I_g = 3 I_{a0}$)",
              "$I_{a1} = E_a / (Z_1 + Z_2 \\parallel Z_0)$"
            ]
          ],
          "note": "Transformer zero-sequence rule: a **Delta ($\\Delta$)** winding blocks zero-sequence current from entering or leaving its external lines while providing an internal closed loop for circulating $I_{a0}$; an **ungrounded Wye ($Y$)** blocks $I_{a0}$ completely on both sides.",
          "problem": "Match each fault type (3-phase, SLG, LL, DLG) to its sequence network connection, and state how a **Delta** winding versus an **ungrounded Wye** winding treats zero-sequence current $I_{a0}$.",
          "answer": "Three-phase = $Z_1$ only; SLG = $Z_1, Z_2, Z_0$ in **series**; LL = $Z_1, Z_2$ in **parallel** ($Z_0$ open); DLG = all three in **parallel**. Delta blocks $I_{a0}$ from its external lines while offering an internal circulating path; ungrounded Wye blocks $I_{a0}$ completely.",
          "walkthrough": "1. **Match each fault to its sequence wiring:** Balanced three-phase faults use only $Z_1$. Single-line-to-ground (SLG) faults force equal sequence currents, putting $Z_1, Z_2, Z_0$ in **series**. Line-to-line (LL) faults involve no ground, connecting only $Z_1$ and $Z_2$ in **parallel**. Double-line-to-ground (DLG) faults tie all three networks in **parallel**.\n2. **Compare Delta and ungrounded Wye for $I_{a0}$:** Zero-sequence currents are in phase across all three wires, so they cannot flow out onto external lines unless a grounded neutral exists. An ungrounded Wye has no return path anywhere and blocks $I_{a0}$ completely. A Delta winding also blocks $I_{a0}$ from its external lines, but its closed triangular loop allows induced zero-sequence current to circulate internally when paired with a grounded Wye on the opposite side."
        }
      ]
    },
    {
      "id": "apparatus-cb-ct-relays",
      "heading": "5. Circuit Breakers, Instrument Transformers & Protective Relays (IEEE Codes)",
      "lead": "In a substation protection scheme, instrument transformers act as the eyes (stepping high currents and voltages down safely), protective relays act as the brains (deciding when and where a fault occurred), and circuit breakers act as the muscle (interrupting the fault arc).",
      "blocks": [
        {
          "type": "concept",
          "title": "Circuit Breaker Ratings, CT/PT Scaling & Overcurrent Relay Pickup",
          "body": "A circuit breaker must handle two very different fault duties: surviving the violent first-cycle mechanical force when closing onto a short circuit (**momentary** and **making** duties) and safely extinguishing the sustained arc a few cycles later (**symmetrical interrupting** duty).",
          "formulas": [
            {
              "label": "Circuit Breaker Symmetrical Interrupting Rating",
              "eq": "I_{\\text{sym}} = \\frac{\\text{MVA}_{\\text{sc}}}{\\sqrt{3}\\,V_{LL}}, \\quad S_{\\text{CB}} = \\sqrt{3}\\,V_{LL}\\,I_{\\text{int}}",
              "vars": [
                [
                  "$I_{\\text{sym}}$",
                  "root-mean-square (RMS) symmetrical fault current the circuit breaker must interrupt (in kiloamperes when $\\text{MVA}$ and $\\text{kV}$ are used)"
                ],
                [
                  "$\\text{MVA}_{\\text{sc}}, S_{\\text{CB}}$",
                  "three-phase short-circuit fault level at the bus and the circuit breaker's rated interrupting apparent power capacity ($\\text{MVA}$)"
                ],
                [
                  "$V_{LL}$",
                  "nominal system three-phase line-to-line voltage ($\\text{kV}$)"
                ],
                [
                  "$I_{\\text{int}}$",
                  "rated symmetrical interrupting (breaking) current of the circuit breaker ($\\text{kA}$)"
                ]
              ],
              "steps": [
                "Obtain the three-phase short-circuit apparent power ($\\text{MVA}_{\\text{sc}}$) at the breaker bus.",
                "Multiply nominal line-to-line voltage $V_{LL}$ (in kilovolts) by $\\sqrt{3}$, then divide into $\\text{MVA}_{\\text{sc}}$ to find the symmetrical interrupting current $I_{\\text{sym}}$ in kiloamperes.",
                "Choose the next standard circuit breaker interrupting rating that is greater than or equal to $I_{\\text{sym}}$, and verify its rated short-time withstand duration (classically $3\\text{ seconds}$ for high-voltage alternating-current breakers)."
              ],
              "variations": [
                "**Operating below rated voltage:** Applying a high-voltage circuit breaker on a lower-voltage bus does not allow infinite current—its current can never exceed its maximum rated interrupting current $I_{\\max}$.",
                "**Standard breaker timing definitions:** **Protection (relay) time** runs from fault inception to energizing the trip coil; **opening time** runs from energizing the trip coil to contact parting; **total clearing time** runs from fault inception to final arc extinction (relay time plus opening time plus arcing time)."
              ],
              "example": "A $13.8\\text{ kV}$ substation bus has a three-phase short-circuit capacity of $500\\text{ MVA}$. First compute $\\sqrt{3} \\times 13.8\\text{ kV} = 23.902\\text{ kV}$. Dividing gives $I_{\\text{sym}} = 500 / 23.902 = 20.92\\text{ kA}$, so engineers select at least a standard `25 kA` rated breaker.",
              "trap": "Never drop the factor of **$\\sqrt{3}$** when converting three-phase fault megavolt-amperes into line current—forgetting $\\sqrt{3}$ inflates the current answer by $73\\%$.",
              "problem": "A $13.8\\text{ kV}$ substation bus has a 3-phase fault capacity of $500\\text{ MVA}$. Calculate the required symmetrical interrupting current $I_{\\text{sym}}$ in kA.",
              "answer": "**$20.92\\text{ kA}_{\\text{rms}}$** (select at least a `25 kA` standard breaker).",
              "walkthrough": "1. **Identify the given three-phase fault parameters:** The bus short-circuit capacity is $\\text{MVA}_{\\text{sc}} = 500\\text{ MVA}$ and the nominal three-phase line-to-line voltage is $V_{LL} = 13.8\\text{ kV}$.\n2. **Compute the denominator $\\sqrt{3}\\,V_{LL}$:** Multiply $1.73205 \\times 13.8\\text{ kV} = 23.9023\\text{ kV}$.\n3. **Divide to find symmetrical interrupting current:** Because $\\text{MVA} / \\text{kV} = \\text{kA}$, we get $I_{\\text{sym}} = 500 / 23.9023 = \\mathbf{20.92\\text{ kA}_{\\text{rms}}}$. To maintain a safe interrupting margin, specify at least the next standard breaker rating (`25 kA`)."
            },
            {
              "label": "Momentary (Asymmetrical) & Making Current Ratings",
              "eq": "\\begin{aligned}I_{\\text{mom,rms}} &\\approx 1.6\\,I_{\\text{sym}} \\\\I_{\\text{making,peak}} &= \\sqrt{2} \\times 1.8\\,I_{\\text{sym}} \\approx 2.55\\,I_{\\text{sym}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{mom,rms}}$",
                  "first-cycle asymmetrical root-mean-square (RMS) **momentary** (close-and-latch) current including the decaying direct-current (DC) offset ($\\text{kA}$)"
                ],
                [
                  "$I_{\\text{making,peak}}$",
                  "maximum instantaneous **peak** making current when a circuit breaker closes onto a fault at voltage zero ($\\text{kA}_{\\text{peak}}$)"
                ],
                [
                  "$I_{\\text{sym}}$",
                  "root-mean-square symmetrical subtransient fault current ($\\text{kA}$)"
                ],
                [
                  "$1.6,\\; 2.55$",
                  "standard Institute of Electrical and Electronics Engineers (IEEE) and International Electrotechnical Commission (IEC) asymmetry multipliers accounting for the initial direct-current offset wave"
                ]
              ],
              "steps": [
                "First obtain the root-mean-square symmetrical subtransient fault current $I_{\\text{sym}}$.",
                "Multiply $I_{\\text{sym}}$ by **$1.6$** to obtain the standard asymmetrical **momentary root-mean-square** current.",
                "Multiply $I_{\\text{sym}}$ by **$\\sqrt{2} \\times 1.8 \\approx 2.546$** (commonly rounded to **$2.55$**) to obtain the **peak making current**."
              ],
              "variations": [
                "**Standard ratio between making and breaking currents:** Classic board exam problems use $1.6\\,I_{\\text{sym}}$ for momentary root-mean-square duty and $\\sqrt{2}(1.8)\\,I_{\\text{sym}} \\approx 2.55\\,I_{\\text{sym}}$ for peak making capacity (note that some modern $60\\text{ Hz}$ high-$X/R$ IEC standards use $2.6\\,I_{\\text{sym}}$)."
              ],
              "example": "If a circuit breaker faces symmetrical fault current $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$, its momentary asymmetrical root-mean-square current is $I_{\\text{mom,rms}} = 1.6 \\times 20 = 32.0\\text{ kA}_{\\text{rms}}$. Its peak making current is $I_{\\text{making,peak}} = 1.4142 \\times 1.8 \\times 20 = 2.5456 \\times 20 = 50.91\\text{ kA}_{\\text{peak}}$.",
              "trap": "Keep the waveform definitions distinct: momentary duty ($1.6\\,I_{\\text{sym}}$) is an **RMS** value, whereas making capacity ($2.55\\,I_{\\text{sym}}$) is an instantaneous **peak** value.",
              "problem": "If a breaker must interrupt $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$, calculate its standard **asymmetrical momentary RMS rating ($1.6\\times$)** and **peak making current ($\\sqrt{2}\\times 1.8\\times$)**.",
              "answer": "Momentary RMS: **$32.0\\text{ kA}_{\\text{rms}}$**; Peak making: **$50.9\\text{ kA}_{\\text{peak}}$**.",
              "walkthrough": "1. **Calculate the asymmetrical momentary root-mean-square (RMS) current:** During the first cycle after a short circuit, a decaying direct-current (DC) offset adds to the alternating-current wave. Multiply $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$ by the standard factor $1.6$: $I_{\\text{mom,rms}} = 1.6 \\times 20 = \\mathbf{32.0\\text{ kA}_{\\text{rms}}}$.\n2. **Calculate the peak making current:** First evaluate the combined peak multiplier $\\sqrt{2} \\times 1.8 = 1.4142 \\times 1.8 = 2.5456$. Multiply by $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$: $I_{\\text{making,peak}} = 2.5456 \\times 20 = 50.91\\text{ kA}_{\\text{peak}} \\approx \\mathbf{50.9\\text{ kA}_{\\text{peak}}}$."
            },
            {
              "label": "Instrument Transformer Ratios (CT & PT) & Meter Scaling",
              "eq": "\\begin{aligned}I_{\\text{line}} &= \\text{CTR}\\cdot I_{\\text{sec}}, \\quad V_{\\text{line}} = \\text{PTR}\\cdot V_{\\text{sec}} \\\\P_{\\text{line}} &= (\\text{CTR})(\\text{PTR})\\,P_{\\text{meter}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{CTR}$",
                  "current transformer ratio (for example, a `400:5` current transformer has $\\text{CTR} = 400/5 = 80$; standard secondary ratings are `5 A` or `1 A`)"
                ],
                [
                  "$\\text{PTR}$",
                  "potential (voltage) transformer ratio (for example, a `13,800:115` potential transformer has $\\text{PTR} = 13{,}800/115 = 120$; standard secondary ratings are `115 V` or `120 V`)"
                ],
                [
                  "$I_{\\text{sec}}, V_{\\text{sec}}, P_{\\text{meter}}$",
                  "low-level ammeter, voltmeter, and wattmeter readings measured safely on the instrument transformer secondary side"
                ],
                [
                  "$I_{\\text{line}}, V_{\\text{line}}, P_{\\text{line}}$",
                  "actual high-voltage primary feeder current, voltage, and real power"
                ]
              ],
              "steps": [
                "Convert each nameplate ratio into a plain multiplier: $\\text{CTR} = I_{p,\\text{rated}} / I_{s,\\text{rated}}$ and $\\text{PTR} = V_{p,\\text{rated}} / V_{s,\\text{rated}}$.",
                "Multiply the secondary ammeter reading by $\\text{CTR}$, multiply the secondary voltmeter reading by $\\text{PTR}$, and multiply the secondary wattmeter reading by the product of **both** ratios ($\\text{CTR} \\times \\text{PTR}$)."
              ],
              "variations": [
                "**Current transformer burden ($S_b = I_s^2 Z_b$):** Burden is the total secondary impedance of relays, meters, and connecting leads, rated in volt-amperes at the nominal secondary current (for instance, `25 VA` at `5 A` allows at most $Z_b = 25 / 5^2 = 1.0\\,\\Omega$). Exceeding rated burden saturates the magnetic core and causes serious measurement and relay errors.",
                "**Primary wiring difference:** A current transformer primary connects **in series** with the power conductor, whereas a potential transformer primary connects **in parallel** across the line."
              ],
              "example": "A feeder uses a `400:5` current transformer ($\\text{CTR} = 80$) and a `13,800:115` potential transformer ($\\text{PTR} = 120$). If the secondary meters read $3.5\\text{ A}$, $112\\text{ V}$, and $320\\text{ W}$, then actual primary values are $I_{\\text{line}} = 80(3.5) = 280\\text{ A}$, $V_{\\text{line}} = 120(112) = 13{,}440\\text{ V}$, and $P_{\\text{line}} = (80)(120)(320) = 9{,}600 \\times 320 = 3{,}072{,}000\\text{ W} = 3.072\\text{ MW}$.",
              "trap": "Because a wattmeter senses both voltage and current, its reading must be scaled by **$\\text{CTR} \\times \\text{PTR}$**—multiplying by only one ratio leaves the power answer off by two orders of magnitude.",
              "problem": "A feeder uses a `400:5` CT and a `13,800:115` PT. Secondary instruments read $3.5\\text{ A}$, $112\\text{ V}$, and $320\\text{ W}$. Find actual primary line current, voltage, and power.",
              "answer": "$I_{\\text{line}} = 280\\text{ A}$, $V_{\\text{line}} = 13{,}440\\text{ V}$, $P_{\\text{line}} = 3.072\\text{ MW}$.",
              "walkthrough": "1. **Compute the current transformer ratio (CTR) and potential transformer ratio (PTR):** For the `400:5` current transformer, $\\text{CTR} = 400 / 5 = 80$. For the `13,800:115` potential transformer, $\\text{PTR} = 13{,}800 / 115 = 120$.\n2. **Scale current and voltage to the primary side:** Multiply the secondary ammeter reading by $\\text{CTR}$: $I_{\\text{line}} = 80 \\times 3.5\\text{ A} = \\mathbf{280\\text{ A}}$. Multiply the secondary voltmeter reading by $\\text{PTR}$: $V_{\\text{line}} = 120 \\times 112\\text{ V} = \\mathbf{13{,}440\\text{ V}}$.\n3. **Scale wattmeter power using both ratios:** First multiply the two ratios together: $\\text{CTR} \\times \\text{PTR} = 80 \\times 120 = 9{,}600$. Multiply by the $320\\text{ W}$ wattmeter reading: $P_{\\text{line}} = 9{,}600 \\times 320\\text{ W} = 3{,}072{,}000\\text{ W} = \\mathbf{3.072\\text{ MW}}$."
            },
            {
              "label": "Overcurrent Relay Pickup & Plug Setting Multiplier (PSM)",
              "eq": "\\begin{aligned}I_{\\text{fault,sec}} &= \\frac{I_{\\text{fault,prim}}}{\\text{CTR}} \\\\\\text{PSM} &= \\frac{I_{\\text{fault,sec}}}{I_{\\text{tap}}}\\end{aligned}",
              "diagram": {
                "id": "pwr-relay-tcc",
                "caption": "Inverse time-current coordination curves (TCC) comparing downstream primary and upstream backup overcurrent relays separated by the coordination time interval."
              },
              "vars": [
                [
                  "$I_{\\text{fault,sec}}$",
                  "fault current delivered to the protective relay coil on the current transformer (CT) secondary side ($\\text{A}$)"
                ],
                [
                  "$I_{\\text{tap}}$",
                  "relay pickup (tap) current setting, equal to $(\\text{CT secondary rating}) \\times (\\text{percent plug setting})$ ($\\text{A}$)"
                ],
                [
                  "$\\text{PSM}$",
                  "plug setting multiplier: ratio of secondary fault current to pickup tap current (must exceed $1.0$ to pick up; a higher $\\text{PSM}$ produces a faster trip on an inverse-time relay)"
                ]
              ],
              "steps": [
                "Divide the primary fault current by the current transformer ratio ($\\text{CTR}$) to find the secondary fault current $I_{\\text{fault,sec}}$ entering the relay.",
                "Multiply the current transformer secondary rating (commonly `5 A`) by the relay's plug setting as a decimal (for example, `125%` equals $1.25$) to obtain the pickup tap current $I_{\\text{tap}}$.",
                "Divide $I_{\\text{fault,sec}}$ by $I_{\\text{tap}}$ to get the plug setting multiplier ($\\text{PSM}$), then look up the operating time on the relay's time–current curve and scale by the time multiplier setting (TMS) if given."
              ],
              "variations": [
                "**Primary pickup current:** Multiplying the relay tap by the current transformer ratio gives the minimum primary feeder current that starts the relay moving: $I_{\\text{pickup,prim}} = \\text{CTR} \\times I_{\\text{tap}}$.",
                "**Coordination time interval (CTI):** To ensure only the breaker closest to a fault trips, engineers delay upstream backup relays by a coordination time interval of about $0.3\\text{ to }0.4\\text{ seconds}$ above the downstream primary relay curve."
              ],
              "example": "A `400:5` current transformer ($\\text{CTR} = 80$) feeds an overcurrent relay at `125%` plug setting. Its tap current is $I_{\\text{tap}} = 5\\text{ A} \\times 1.25 = 6.25\\text{ A}$. During a $2{,}500\\text{ A}$ primary fault, secondary current is $I_{\\text{fault,sec}} = 2{,}500 / 80 = 31.25\\text{ A}$, giving $\\text{PSM} = 31.25 / 6.25 = 5.00$.",
              "trap": "Keep both numerator and denominator on the **same side** of the current transformer (secondary amperes divided by secondary amperes, or primary amperes divided by primary amperes)—never divide primary amperes directly by a secondary tap.",
              "problem": "A `400:5` CT feeds an inverse-time overcurrent relay set at `125%` current plug setting. Calculate the Plug Setting Multiplier (PSM) for a $2{,}500\\text{ A}$ primary fault.",
              "answer": "**$\\text{PSM} = 5.00$**.",
              "walkthrough": "1. **Find the current transformer ratio (CTR) and secondary fault current:** A `400:5` current transformer has $\\text{CTR} = 400 / 5 = 80$. Divide the $2{,}500\\text{ A}$ primary fault current by $80$ to find the current entering the relay coil: $I_{\\text{fault,sec}} = 2{,}500 / 80 = 31.25\\text{ A}$.\n2. **Calculate the relay pickup tap current ($I_{\\text{tap}}$):** Multiply the `5 A` current transformer secondary rating by the `125%` ($1.25$) plug setting: $I_{\\text{tap}} = 5\\text{ A} \\times 1.25 = 6.25\\text{ A}$.\n3. **Divide to obtain the plug setting multiplier (PSM):** $\\text{PSM} = I_{\\text{fault,sec}} / I_{\\text{tap}} = 31.25\\text{ A} / 6.25\\text{ A} = \\mathbf{5.00}$. Because $\\text{PSM} = 5.00$ is five times the pickup threshold, the inverse-time relay operates rapidly."
            }
          ]
        },
        {
          "type": "alert",
          "title": "CRITICAL SUBSTATION SAFETY RULE: NEVER Open-Circuit an Energized CT Secondary!",
          "body": "A current transformer's (CT's) primary current is forced by the main power-line load—it does not drop when you unplug a secondary meter. If the secondary circuit is opened while energized, there is no opposing secondary current to cancel primary magnetomotive force (MMF), so 100% of the primary ampere-turns drive the iron core into severe magnetic saturation. That creates deadly multi-kilovolt voltage spikes across the open secondary terminals and dangerously overheats the core. Always **short-circuit** the CT secondary terminals first before disconnecting any meter or relay. Conversely, **never short-circuit a potential transformer (PT) secondary**—a PT behaves like an ordinary voltage transformer, so shorting its secondary draws destructive short-circuit current."
        },
        {
          "type": "table",
          "caption": "IEEE / ANSI Standard Protective Device Function Numbers",
          "headers": [
            "IEEE #",
            "Official Device Name",
            "What It Watches / Does in Plain English",
            "Typical Protection Zone"
          ],
          "rows": [
            [
              "**21**",
              "Distance (Impedance / Mho) Relay",
              "Measures apparent fault impedance $Z = V/I$ to calculate how far down the line a short circuit occurred",
              "High-voltage transmission lines (Zone 1, Zone 2, and Zone 3)"
            ],
            [
              "**25**",
              "Synchronizing / Synchro-Check Device",
              "Verifies that voltage magnitude, frequency, and phase angle match across an open breaker before permitting closure",
              "Generator paralleling and tie-line reclosing"
            ],
            [
              "**27**",
              "Undervoltage Relay",
              "Trips or transfers loads when bus voltage drops below a safe minimum threshold",
              "Motors, busbars, and automatic transfer switches"
            ],
            [
              "**32**",
              "Directional Power (Reverse Power) Relay",
              "Trips when real power flows **backward** into a generator (preventing the generator from running as a motor)",
              "Synchronous generators and utility parallel ties"
            ],
            [
              "**46**",
              "Reverse-Phase / Phase-Balance Current Relay",
              "Detects phase unbalance or negative-sequence ($I_2$) currents that overheat machine rotors",
              "Large generators and three-phase induction motors"
            ],
            [
              "**49**",
              "Machine / Transformer Thermal Relay",
              "Trips when winding or insulating-oil temperature rises beyond safe thermal limits",
              "Motors, generators, and power transformers"
            ],
            [
              "**50**",
              "Instantaneous Overcurrent Relay",
              "Trips **immediately** with zero intentional delay during massive close-in short circuits",
              "Feeders, transformers, and motor short-circuit protection"
            ],
            [
              "**51**",
              "AC Time Overcurrent Relay",
              "Operates faster for larger fault currents along an inverse time–current curve to coordinate upstream and downstream breakers",
              "Distribution feeders and backup protection"
            ],
            [
              "**52**",
              "AC Circuit Breaker",
              "Main power switching device that opens under load or fault current and extinguishes the electrical arc",
              "Every substation bay, feeder, and generator circuit"
            ],
            [
              "**59**",
              "Overvoltage Relay",
              "Trips when system voltage climbs above safe insulation ratings",
              "Generators, shunt capacitor banks, and transmission lines"
            ],
            [
              "**64**",
              "Ground Detector / Ground Protective Relay",
              "Detects insulation breakdown to earth (`64G` for generator stator ground, `64R` for rotor ground)",
              "Generators, transformer tanks, and substation busbars"
            ],
            [
              "**67**",
              "AC Directional Overcurrent Relay",
              "Trips on excess current **only** when fault power flows in one designated direction",
              "Ring mains, parallel feeders, and looped transmission grids"
            ],
            [
              "**79**",
              "AC Reclosing Relay",
              "Automatically re-closes a line breaker one to three times to restore service after temporary faults such as lightning or tree branches",
              "Overhead distribution and transmission lines"
            ],
            [
              "**86**",
              "Lockout Relay",
              "Hand-reset master tripping relay that latches a breaker open after a severe internal fault until crews inspect the equipment",
              "Power transformers, busbars, and large generators"
            ],
            [
              "**87**",
              "Differential Protective Relay",
              "Compares current entering a protected zone against current leaving it (`87T` transformer, `87G` generator, `87B` bus, `87L` line)",
              "Transformers, generators, busbars, and key cables"
            ]
          ],
          "note": "Memorize the most frequently tested Institute of Electrical and Electronics Engineers (IEEE) device numbers in logical pairs: **50/51** = Instantaneous/Time Overcurrent, **52** = Circuit Breaker, **27/59** = Under/Overvoltage, **21** = Distance, **32** = Reverse Power, **67** = Directional Overcurrent, **79** = Auto-Recloser, **86** = Lockout, and **87** = Differential.",
          "problem": "Identify the protective function and typical zone for IEEE device numbers `21`, `32`, `50/51`, `52`, `67`, `79`, `86`, and `87`.",
          "answer": "`21` Distance (high-voltage lines), `32` Reverse/Directional Power (generators), `50/51` Instantaneous/Time Overcurrent (feeders), `52` AC Circuit Breaker, `67` Directional Overcurrent (ring/parallel lines), `79` Auto-Recloser (overhead lines), `86` Hand-Reset Lockout, `87` Differential (transformers/generators/buses).",
          "walkthrough": "1. **Group the overcurrent and breaker family:** `50` trips instantaneously on severe faults, `51` adds inverse time delay for feeder coordination, `52` is the physical AC circuit breaker itself, and `67` adds directional sensing for parallel or looped lines.\n2. **Group the high-speed zone and switching family:** `21` measures fault impedance distance along high-voltage transmission lines, `32` stops reverse power flow (motoring) into generators, `79` automatically recloses overhead line breakers after transient faults, `86` locks out severely faulted equipment pending manual reset, and `87` provides high-speed unit differential protection across transformers, generators, and busbars."
        },
        {
          "type": "table",
          "caption": "Specialized Protective Relays & Automatic Circuit Recloser vs. Sectionalizer",
          "headers": [
            "Device / Relay",
            "Primary Fault / Operating Condition",
            "How It Works & Key Board-Exam Distinction"
          ],
          "rows": [
            [
              "**Reverse Power Relay (ANSI 32)**",
              "Generator **motoring** (loss of prime mover)",
              "Monitors the direction of real power ($P = VI\\cos\\theta$) at synchronous generator terminals. If steam, water, or fuel fails and the grid starts pushing real power **backward** into the machine (running it like a motor), ANSI 32 trips the breaker to protect turbines and engines."
            ],
            [
              "**Distance Relay (ANSI 21) — Reactance Type**",
              "**Short** high-voltage transmission lines",
              "Measures only the fault reactance ($X = Z\\sin\\theta$), making its reach unaffected by high-resistance electric arc faults. It is non-directional on its own, so it needs a separate directional starting unit."
            ],
            [
              "**Distance Relay (ANSI 21) — Impedance Type**",
              "**Medium-length** transmission lines",
              "Measures impedance magnitude ($|Z| = V/I$), forming a circle centered at the origin on the resistance–reactance ($R\\text{–}X$) diagram. It trips for faults inside that circle in **any** direction unless paired with a directional relay."
            ],
            [
              "**Distance Relay (ANSI 21) — Mho (Admittance) Type**",
              "**Long** transmission lines & weak grids",
              "Plots as a circle **passing through the origin** on the $R\\text{–}X$ diagram. Because the circle sits mainly in the forward quadrant, it is **inherently directional** and is the most **resistant to power swings** (avoiding false trips when distant generators briefly wobble in angle)."
            ],
            [
              "**Buchholz Relay**",
              "Oil-immersed power transformer **internal incipient faults**",
              "Mechanical gas-and-oil-actuated relay fitted inside the sloped pipe between a transformer's main oil tank and its conservator tank. Slow insulation arcing breaks down oil into gas bubbles that tip an upper **alarm** float; a violent internal fault sends an oil surge slamming a lower **trip** flap. Cannot be used on dry-type transformers or sealed tanks without a conservator."
            ],
            [
              "**Undervoltage Relay (ANSI 27)**",
              "Excessive bus voltage sag (motor protection)",
              "Trips when supply voltage falls below a preset threshold (often $80\\%$ of nominal). Protects **induction motors** from drawing heavy overheating current while struggling under low torque, and prevents dangerous automatic restart of all motors at once when utility power returns."
            ],
            [
              "**Automatic Circuit Recloser (ACR)**",
              "**Temporary** overhead-line faults (lightning, branches)",
              "Self-contained pole-mounted switch with **full fault-interrupting rating**. It detects fault current, interrupts the arc, waits a brief dead time, and recloses (typically $1$ to $3$ times) so temporary faults self-clear; it locks open only if the fault stays permanent."
            ],
            [
              "**Sectionalizer**",
              "Isolating a **permanently** faulted lateral branch",
              "Automatic line switch with **NO fault-interrupting rating**. It counts upstream recloser trips and **opens only during the recloser's dead time (when line current is zero)**, dropping the faulted tap so the recloser can restore healthy customers on the main feeder."
            ]
          ],
          "note": "As an everyday analogy (not a literal electrical mechanism), picture a **recloser** as a lifeguard who stops the pool swimmers during a splash and waves them back in if the alarm was temporary, while a **sectionalizer** is a lane rope attendant who closes off the problem lane only during that quiet zero-movement pause—the analogy stops short because a real sectionalizer physically lacks an arc-extinguishing chamber and would explode if opened under live fault current.",
          "problem": "Match **Reactance**, **Impedance**, and **Mho** distance relays (American National Standards Institute, ANSI 21) to short, medium, and long transmission lines, explain which one is inherently directional and swing-resistant, and state why a **sectionalizer** can only open during a **recloser's dead time**.",
          "answer": "**Reactance** = short lines; **Impedance** = medium lines; **Mho (Admittance)** = long lines (**inherently directional and most swing-resistant**). A **sectionalizer** has **no fault-interrupting rating**, so it must open when current is zero (during the recloser's dead time) while the upstream recloser actually breaks the fault arc.",
          "walkthrough": "1. **Match the three ANSI 21 distance relays to line length:** On **short lines**, arc resistance can be nearly as large as line reactance, so the **Reactance** relay measures only $X$ to ignore arc resistance. On **medium lines**, the **Impedance** relay checks total magnitude $|Z| = V/I$. On **long lines**, load impedance sits closer to fault impedance and power swings can enter a centered circle, so engineers pick the **Mho (Admittance)** relay, whose off-center circle passes through the origin—making it both **inherently directional** and **most immune to power swings**.\n2. **Contrast the recloser and sectionalizer roles:** An **Automatic Circuit Recloser (ACR)** owns a real fault-interrupting chamber and breaks live short-circuit current, then recloses to clear temporary faults. A **sectionalizer** only counts those upstream interruptions and has **zero fault-interrupting rating**, so it waits until the recloser opens and current drops to zero (**dead time**) before opening to isolate a permanently faulted branch."
        },
        {
          "type": "concept",
          "title": "Distance Relay (ANSI 21) Secondary Impedance Reach",
          "body": "Protective relays never connect directly to high-voltage transmission lines; they read scaled-down voltage from a **potential transformer (PT)** and scaled-down current from a **current transformer (CT)**. Because apparent impedance is voltage divided by current ($Z = V / I$), the impedance seen inside the relay equals the real primary line impedance multiplied by the ratio of CT ratio ($\\text{CTR}$) to PT ratio ($\\text{PTR}$).",
          "formulas": [
            {
              "label": "Secondary Impedance Seen by a Distance Relay (ANSI 21)",
              "eq": "Z_{\\text{sec}} = \\frac{V_{\\text{sec}}}{I_{\\text{sec}}} = Z_{\\text{pri}} \\cdot \\frac{\\text{CTR}}{\\text{PTR}}",
              "vars": [
                [
                  "$Z_{\\text{sec}}, Z_{\\text{pri}}$",
                  "fault impedance measured at the relay terminals (secondary ohms) and true physical impedance of the protected transmission line (primary ohms)"
                ],
                [
                  "$\\text{CTR} = I_{\\text{pri}} / I_{\\text{sec}}$",
                  "current transformer (CT) turns ratio (for example, `600 / 5 = 120`)"
                ],
                [
                  "$\\text{PTR} = V_{\\text{pri}} / V_{\\text{sec}}$",
                  "potential transformer (PT) voltage ratio (for example, `138,000 / 115 = 1,200`)"
                ]
              ],
              "steps": [
                "Compute the current transformer ratio $\\text{CTR} = I_{\\text{pri,rated}} / I_{\\text{sec,rated}}$ and the potential transformer ratio $\\text{PTR} = V_{\\text{pri,rated}} / V_{\\text{sec,rated}}$ (making sure both numerator and denominator of each ratio use the same unit, such as volts over volts).",
                "Divide $\\text{CTR}$ by $\\text{PTR}$ to form the impedance scaling factor.",
                "Multiply the primary line impedance $Z_{\\text{pri}}$ by $\\text{CTR} / \\text{PTR}$ to get the secondary ohm setting programmed into the ANSI 21 distance relay."
              ],
              "variations": [
                "**Zone 1, Zone 2, and Zone 3 reach convention:** Typically **Zone 1** protects $80\\text{–}85\\%$ of the local line instantaneously (leaving margin so it never overreaches onto the next bus), **Zone 2** covers $120\\%$ (into the next line after a short delay), and **Zone 3** provides remote backup out to $200\\text{–}250\\%$."
              ],
              "example": "A $138\\text{ kV}$ line section with primary impedance $Z_{\\text{pri}} = 20\\,\\Omega$ uses a `600/5 A` CT ($\\text{CTR} = 120$) and a `138,000/115 V` PT ($\\text{PTR} = 1{,}200$). The impedance factor is $120 / 1{,}200 = 0.10$, so the distance relay sees $Z_{\\text{sec}} = 20 \\times 0.10 = 2.0\\,\\Omega$.",
              "trap": "Never multiply primary ohms by $\\text{PTR} / \\text{CTR}$ upside down! Because $Z_{\\text{sec}} = (V_{\\text{pri}}/\\text{PTR}) / (I_{\\text{pri}}/\\text{CTR})$, the current transformer ratio **$\\text{CTR}$ sits in the numerator** and **$\\text{PTR}$ sits in the denominator**.",
              "problem": "A $138\\text{ kV}$ transmission line zone has primary impedance $Z_{\\text{pri}} = 20\\,\\Omega$. It is metered through a `600/5 A` current transformer (CT) and a `138 kV / 115 V` potential transformer (PT). Calculate the secondary impedance $Z_{\\text{sec}}$ seen by the ANSI 21 distance relay.",
              "answer": "**$Z_{\\text{sec}} = 2.0\\,\\Omega$**.",
              "walkthrough": "1. **Find the CT and PT ratios in matching units:** For the current transformer, $\\text{CTR} = 600\\text{ A} / 5\\text{ A} = 120$. For the potential transformer, convert $138\\text{ kV}$ to $138{,}000\\text{ V}$ so both numbers are in volts: $\\text{PTR} = 138{,}000\\text{ V} / 115\\text{ V} = 1{,}200$.\n2. **Compute the impedance scaling factor $\\text{CTR} / \\text{PTR}$:** Dividing $120$ by $1{,}200$ yields $\\frac{120}{1{,}200} = 0.10$ (dimensionless).\n3. **Calculate secondary relay impedance:** Multiply the true primary line impedance $Z_{\\text{pri}} = 20\\,\\Omega$ by $0.10$: $Z_{\\text{sec}} = 20\\,\\Omega \\times 0.10 = \\mathbf{2.0\\,\\Omega}$. Notice the sanity check: putting primary ohms through higher-ratio PT reduction than CT reduction always scales the relay ohm setting *down* into a small practical value like $2.0\\,\\Omega$."
            }
          ]
        }
      ]
    },
    {
      "id": "power-plants-substation-dist",
      "heading": "6. Power Plants Engineering Design, Distribution Systems & Substation Design",
      "lead": "Power plant and substation engineering connects generating machinery (hydroelectric, thermal steam, geothermal, solar, and wind) with load-factor planning, substation busbar layouts, and distribution network design.",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Plant Load Factors, Diversity, Capacity & Hydro Power Equations",
          "body": "Utility planners size power plants, substation transformers, and distribution feeders using dimensionless load ratios (demand factor, load factor, diversity factor, plant capacity factor, and plant use factor) alongside the fundamental hydroelectric power output equation.",
          "formulas": [
            {
              "label": "Demand Factor, Load Factor & Diversity Factor",
              "eq": "\\begin{aligned}\\text{DF}_{\\text{dem}} &= \\frac{\\text{Max Demand}}{\\text{Connected Load}} \\le 1, \\quad \\text{LF} = \\frac{\\text{Average Load}}{\\text{Max Demand}} \\le 1 \\\\\\text{Div. F} &= \\frac{\\sum \\text{Individual Max Demands}}{\\text{Coincident Group Max Demand}} \\ge 1\\end{aligned}",
              "vars": [
                [
                  "$\\text{DF}_{\\text{dem}}$",
                  "demand factor ($\\le 1$): fraction of total installed connected load that operates simultaneously at peak demand"
                ],
                [
                  "$\\text{LF}$",
                  "load factor ($\\le 1$): average load divided by maximum demand (equivalently, energy generated divided by $\\text{Max Demand} \\times T_{\\text{hours}}$); a higher load factor spreads fixed costs over more kilowatt-hours"
                ],
                [
                  "$\\text{Div. F}$",
                  "diversity factor ($\\ge 1$, the **only** standard load ratio greater than $1$): captures the fact that different customers reach their peak demand at different times of day"
                ]
              ],
              "steps": [
                "Find the average load over the billing or operating period by dividing total energy ($\\text{kWh}$ or $\\text{MWh}$) by total hours in that period ($24\\text{ hours}$ per day, $720\\text{ hours}$ per 30-day month, or $8{,}760\\text{ hours}$ per non-leap year).",
                "Divide average load by maximum (peak) demand to obtain the load factor ($\\text{LF}$).",
                "When sizing a shared transformer or generator serving multiple feeders, **divide** the sum of the individual feeder peaks by the diversity factor to obtain the smaller coincident group peak demand."
              ],
              "variations": [
                "**Economic payoff of higher load factor and diversity factor:** A higher **load factor** means plant equipment runs closer to steady capacity, lowering the fixed cost per kilowatt-hour. A higher **diversity factor** means individual customer peaks do not coincide, reducing the total installed transformer or generator capacity needed.",
                "**Coincidence factor:** The exact reciprocal of diversity factor ($\\text{CF} = 1 / \\text{Div. F} \\le 1$)."
              ],
              "example": "Three feeders have individual peak demands of $4\\text{ MW}$, $5\\text{ MW}$, and $3\\text{ MW}$ (summing to $12\\text{ MW}$) and a group diversity factor of $1.25$. Dividing gives the coincident substation peak: $12 / 1.25 = 9.60\\text{ MW}$. If the substation delivers $161.28\\text{ MWh}$ in $24\\text{ hours}$, average load is $161.28 / 24 = 6.72\\text{ MW}$, and daily load factor is $6.72 / 9.60 = 0.70$ ($70.0\\%$).",
              "trap": "Never multiply individual feeder peaks by the diversity factor. Because diversity factor is always **greater than or equal to $1$**, you must **divide** $\\sum P_{\\max,i}$ by $\\text{Div. F}$ to find the actual coincident peak demand.",
              "problem": "Three distribution feeders have individual maximum demands of $4\\text{ MW}$, $5\\text{ MW}$, and $3\\text{ MW}$ with a group diversity factor of $1.25$. If the substation delivers $161.28\\text{ MWh}$ over $24\\text{ hours}$, calculate the coincident maximum demand and the daily Load Factor.",
              "answer": "Coincident maximum demand $= \\mathbf{9.60\\text{ MW}}$; daily Load Factor $= \\mathbf{70.0\\%}$ ($0.70$).",
              "walkthrough": "1. **Sum the individual feeder peaks and apply diversity factor:** Add the three individual peaks: $4\\text{ MW} + 5\\text{ MW} + 3\\text{ MW} = 12\\text{ MW}$. Because the feeders do not peak at the exact same hour, divide by the diversity factor of $1.25$: $\\text{Coincident Max Demand} = 12 / 1.25 = \\mathbf{9.60\\text{ MW}}$.\n2. **Calculate the 24-hour average load:** Divide total daily energy delivered by $24\\text{ hours}$: $P_{\\text{avg}} = 161.28\\text{ MWh} / 24\\text{ h} = 6.72\\text{ MW}$.\n3. **Compute the daily load factor (LF):** Divide average load by coincident maximum demand: $\\text{LF} = 6.72\\text{ MW} / 9.60\\text{ MW} = 0.70 = \\mathbf{70.0\\%}$."
            },
            {
              "label": "Plant Capacity Factor, Plant Use Factor & Reserve Capacity",
              "eq": "\\begin{aligned}\\text{PCF} &= \\frac{\\text{Energy Generated}}{P_{\\text{installed}} \\times T_{\\text{period}}}, \\quad \\text{PUF} = \\frac{\\text{Energy Generated}}{P_{\\text{installed}} \\times T_{\\text{operated}}} \\\\\\text{Reserve Capacity} &= P_{\\text{installed}} - P_{\\max\\text{ demand}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{PCF}$",
                  "plant capacity factor: ratio of actual energy generated to the theoretical maximum if the plant ran at full installed nameplate power for the **entire** calendar period"
                ],
                [
                  "$\\text{PUF}$",
                  "plant use factor: ratio of actual energy generated to full-nameplate energy over only the hours the plant **actually operated** (always $\\text{PUF} \\ge \\text{PCF}$)"
                ],
                [
                  "$P_{\\text{installed}}$",
                  "total installed nameplate generating capacity of the station ($\\text{MW}$)"
                ]
              ],
              "steps": [
                "Check which denominator each factor requires: **load factor** uses peak demand times calendar hours; **plant capacity factor** uses installed capacity times calendar hours; **plant use factor** uses installed capacity times actual running hours.",
                "Notice the handy identity $\\text{PCF} = \\text{LF} \\times (P_{\\max\\text{ demand}} / P_{\\text{installed}})$: whenever a plant maintains reserve capacity ($P_{\\text{installed}} > P_{\\max}$), its capacity factor is strictly smaller than its load factor.",
                "Find reserve capacity by subtracting annual peak demand from installed nameplate capacity: $P_{\\text{reserve}} = P_{\\text{installed}} - P_{\\max\\text{ demand}}$."
              ],
              "variations": [
                "**Direct link between capacity factor and use factor:** Dividing the two definitions gives $\\text{PCF} / \\text{PUF} = T_{\\text{operated}} / T_{\\text{period}}$. If a station runs continuously for all $8{,}760\\text{ hours}$ of the year, $\\text{PCF} = \\text{PUF}$.",
                "**Base-load compared with peaking stations:** Geothermal, nuclear, and coal base-load stations run nearly round-the-clock (high $\\text{PCF}$), whereas gas-turbine and diesel peaking units run only during high-demand hours (low $\\text{PCF}$, higher $\\text{PUF}$ during active hours)."
              ],
              "example": "A $50\\text{ MW}$ station serves a $40\\text{ MW}$ annual peak and generates $219{,}000\\text{ MWh}$ while running $6{,}000\\text{ hours}$ in an $8{,}760\\text{-hour}$ year. Reserve capacity is $50 - 40 = 10\\text{ MW}$. Denominators are $40 \\times 8{,}760 = 350{,}400\\text{ MWh}$ (giving $\\text{LF} = 62.5\\%$), $50 \\times 8{,}760 = 438{,}000\\text{ MWh}$ (giving $\\text{PCF} = 50.0\\%$), and $50 \\times 6{,}000 = 300{,}000\\text{ MWh}$ (giving $\\text{PUF} = 73.0\\%$).",
              "trap": "Do not mix up the three denominators: **load factor** uses peak demand, **capacity factor** uses installed capacity over all $8{,}760\\text{ hours}$, and **use factor** uses installed capacity over **actual running hours only**.",
              "problem": "A $50\\text{ MW}$ generating station serves a $40\\text{ MW}$ annual peak demand and generates $219{,}000\\text{ MWh}$ while operating $6{,}000\\text{ hours}$ during an $8{,}760$-hour year. Find its Reserve Capacity, Load Factor, Plant Capacity Factor (PCF), and Plant Use Factor (PUF).",
              "answer": "Reserve $= \\mathbf{10\\text{ MW}}$, $\\text{LF} = \\mathbf{62.5\\%}$, $\\text{PCF} = \\mathbf{50.0\\%}$, $\\text{PUF} = \\mathbf{73.0\\%}$.",
              "walkthrough": "1. **Find reserve capacity:** Subtract peak demand from installed capacity: $\\text{Reserve} = 50\\text{ MW} - 40\\text{ MW} = \\mathbf{10\\text{ MW}}$.\n2. **Calculate annual load factor (LF):** Compute the peak-demand energy denominator over the full year: $40\\text{ MW} \\times 8{,}760\\text{ h} = 350{,}400\\text{ MWh}$. Divide actual generation by this denominator: $\\text{LF} = 219{,}000 / 350{,}400 = 0.625 = \\mathbf{62.5\\%}$.\n3. **Calculate plant capacity factor (PCF):** Compute the full-year installed-capacity denominator: $50\\text{ MW} \\times 8{,}760\\text{ h} = 438{,}000\\text{ MWh}$. Divide: $\\text{PCF} = 219{,}000 / 438{,}000 = 0.500 = \\mathbf{50.0\\%}$.\n4. **Calculate plant use factor (PUF):** Use only the $6{,}000\\text{ hours}$ the plant actually operated: $50\\text{ MW} \\times 6{,}000\\text{ h} = 300{,}000\\text{ MWh}$. Divide: $\\text{PUF} = 219{,}000 / 300{,}000 = 0.730 = \\mathbf{73.0\\%}$."
            },
            {
              "label": "Hydroelectric Power Plant Output",
              "eq": "P = \\eta\\,\\rho\\,g\\,Q\\,H_{\\text{net}} \\;\\;(\\text{W}) = 9.81\\,\\eta\\,Q\\,H_{\\text{net}} \\;\\;(\\text{kW})",
              "vars": [
                [
                  "$P$",
                  "electrical power output of the hydroelectric unit (in kilowatts when using $9.81\\,\\eta\\,Q\\,H_{\\text{net}}$ for fresh water)"
                ],
                [
                  "$\\eta$",
                  "overall station efficiency as a decimal (product of hydraulic, turbine, and generator efficiencies: $\\eta_{\\text{hydraulic}} \\times \\eta_{\\text{turbine}} \\times \\eta_{\\text{generator}}$)"
                ],
                [
                  "$Q$",
                  "volumetric water flow rate through the turbine in cubic meters per second ($\\text{m}^3/\\text{s}$); fresh water density is $\\rho = 1{,}000\\text{ kg/m}^3$ and gravity is $g = 9.81\\text{ m/s}^2$"
                ],
                [
                  "$H_{\\text{net}}$",
                  "net effective vertical head after subtracting penstock friction loss ($H_{\\text{net}} = H_{\\text{gross}} - h_f$, in meters)"
                ]
              ],
              "steps": [
                "Subtract any stated penstock friction head loss $h_f$ from the gross reservoir elevation head $H_{\\text{gross}}$ to obtain the net effective head $H_{\\text{net}}$ in meters.",
                "Verify that water discharge $Q$ is in cubic meters per second ($\\text{m}^3/\\text{s}$) and express overall efficiency $\\eta$ as a decimal (multiplying separate turbine and generator efficiencies if given individually).",
                "Evaluate $P_{\\text{kW}} = 9.81\\,\\eta\\,Q\\,H_{\\text{net}}$ (and divide by $1{,}000$ to express the final power in megawatts)."
              ],
              "variations": [
                "**Stored electrical energy in a reservoir:** For a reservoir volume $V$ (in cubic meters) at average net head $H$, the recoverable energy in kilowatt-hours is $E_{\\text{kWh}} = \\frac{9.81\\,\\eta\\,V\\,H}{3{,}600}$ (dividing kilowatt-seconds by $3{,}600\\text{ s/h}$).",
                "**Why penstocks use a surge tank:** A **surge tank** stands between the headrace tunnel and penstock to absorb destructive **water-hammer** pressure spikes when turbine wicket gates close suddenly during a load rejection, and to supply extra water momentarily when gates open rapidly."
              ],
              "example": "A hydroelectric unit has gross head $105\\text{ m}$, penstock friction loss $5\\text{ m}$ ($H_{\\text{net}} = 100\\text{ m}$), flow rate $Q = 25\\text{ m}^3/\\text{s}$, and overall efficiency $\\eta = 84\\%$ ($0.84$). Multiplying gives $9.81 \\times 0.84 = 8.2404$, then $8.2404 \\times 25 \\times 100 = 20{,}601\\text{ kW} = 20.60\\text{ MW}$.",
              "trap": "Always subtract penstock friction loss $h_f$ from gross head before substituting into $9.81\\,\\eta\\,Q\\,H_{\\text{net}}$.",
              "problem": "A hydroelectric station has a gross head of $105\\text{ m}$, penstock friction loss of $5\\text{ m}$, discharge $Q = 25\\text{ m}^3/\\text{s}$, and overall efficiency $84\\%$. Calculate its electrical power output in MW, and state the function of a **surge tank**.",
              "answer": "**$20.60\\text{ MW}$**; a **surge tank** absorbs **water-hammer** pressure surges and supplies momentary water during rapid turbine gate movements.",
              "walkthrough": "1. **Determine the net effective head and convert efficiency:** Subtract the $5\\text{ m}$ penstock friction loss from the $105\\text{ m}$ gross head: $H_{\\text{net}} = 105\\text{ m} - 5\\text{ m} = 100\\text{ m}$. Convert efficiency $84\\%$ to decimal $\\eta = 0.84$.\n2. **Substitute into the hydroelectric kilowatt equation:** Use $P_{\\text{kW}} = 9.81\\,\\eta\\,Q\\,H_{\\text{net}}$. First multiply $9.81 \\times 0.84 = 8.2404$. Next multiply by flow rate $Q = 25\\text{ m}^3/\\text{s}$: $8.2404 \\times 25 = 206.01\\text{ kW/m}$. Finally multiply by net head $H_{\\text{net}} = 100\\text{ m}$: $P = 20{,}601\\text{ kW}$.\n3. **Convert to megawatts and explain the surge tank:** Dividing by $1{,}000\\text{ kW/MW}$ yields $\\mathbf{20.60\\text{ MW}}$. A **surge tank** cushions dangerous water-hammer pressure waves when turbine gates slam shut during sudden load drops and supplies brief surge water when load increases rapidly."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Plant Equipment & Operating Principles (Hydro, Thermal, Geothermal, Solar & Wind)",
          "headers": [
            "Plant Type",
            "Key Equipment / Turbines",
            "Operating Principle & Exam Distinction"
          ],
          "rows": [
            [
              "**Hydroelectric: Pelton Wheel**",
              "High-head **impulse** turbine ($H > 300\\text{ m}$), needle nozzle, runner buckets",
              "Converts all water pressure into a high-speed jet striking buckets in atmospheric air; **no draft tube** is required."
            ],
            [
              "**Hydroelectric: Francis Turbine**",
              "Medium-head **reaction** turbine ($30\\text{–}300\\text{ m}$), scroll case, wicket gates, **draft tube**",
              "Mixed radial-inward and axial flow; water remains pressurized across the runner, and a **draft tube** recovers exit kinetic energy."
            ],
            [
              "**Hydroelectric: Kaplan / Propeller**",
              "Low-head, high-flow **reaction** turbine ($H < 30\\text{ m}$), adjustable axial blades",
              "Axial-flow propeller runner with pitch-adjustable blades that keep efficiency high across wide river-flow changes."
            ],
            [
              "**Thermal Steam (Coal, Oil, Gas)**",
              "Boiler, **economizer**, **superheater**, steam turbine, **condenser**, cooling tower",
              "The **economizer** preheats boiler feedwater using hot exhaust flue gas; the **superheater** dries and raises steam temperature; the **condenser** creates a vacuum at the turbine exhaust to boost Rankine cycle efficiency."
            ],
            [
              "**Geothermal (Flash & Binary)**",
              "Production well, steam separator, steam turbine, reinjection well",
              "**Flash** plants separate high-temperature steam directly from hot brine; **binary** plants transfer moderate brine heat to a lower-boiling secondary organic working fluid."
            ],
            [
              "**Solar Photovoltaic (PV) & Wind**",
              "Photovoltaic strings, **maximum power point tracking (MPPT)** inverter, combiner box; wind **doubly fed induction generator (DFIG)** or **permanent-magnet synchronous generator (PMSG)**",
              "Solar MPPT continuously adjusts voltage and current to extract peak power as sunlight and temperature vary; wind turbines start generating at **cut-in** speed, hold constant power at **rated** speed, and shut down safely at **cut-out** speed."
            ]
          ],
          "note": "Remember the hydroelectric turbine head ladder from highest drop to lowest drop: **Pelton (high head, impulse) $\\to$ Francis (medium head, reaction) $\\to$ Kaplan (low head, high flow, reaction)**.",
          "problem": "A hydro site has a **low head ($18\\text{ m}$)** and **very high river discharge**, while a mountain site has a **$450\\text{ m}$ head** and low flow. Which turbine fits each site, and what roles do an **economizer** and **condenser** play in a coal-fired Rankine steam plant?",
          "answer": "**Kaplan** (low-head reaction) for $18\\text{ m}$; **Pelton** (high-head impulse) for $450\\text{ m}$. In a steam plant, the **economizer** preheats boiler feedwater using waste flue gas, and the **condenser** condenses exhaust steam under vacuum to increase turbine work and recover pure feedwater.",
          "walkthrough": "1. **Select the hydroelectric turbines by head range:** An $18\\text{ m}$ drop sits below $30\\text{ m}$ with large river discharge, which matches an axial-flow **Kaplan** reaction turbine. A $450\\text{ m}$ mountain drop exceeds $300\\text{ m}$ with low flow, which matches a high-head **Pelton** impulse wheel.\n2. **Explain the steam-plant components:** An **economizer** captures leftover heat from boiler exhaust flue gas to preheat incoming feedwater (saving fuel), while a **condenser** turns turbine exhaust steam back into liquid water under vacuum—lowering exhaust back-pressure to extract extra mechanical work and recycling treated water back to the boiler."
        },
        {
          "type": "table",
          "caption": "Substation Busbar Schemes & Distribution Network Topologies",
          "headers": [
            "Scheme / Topology",
            "Breaker Count & Cost",
            "Reliability, Maintenance & Typical Use"
          ],
          "rows": [
            [
              "**Single Busbar**",
              "1 breaker per circuit (lowest cost)",
              "A busbar fault shuts down every circuit, and servicing a breaker drops its feeder; suited only to small low-voltage substations."
            ],
            [
              "**Main & Transfer Bus**",
              "1 breaker per circuit plus 1 bus-tie (transfer) breaker",
              "Lets crews take any feeder breaker out for maintenance without interrupting its load, though a main-bus fault still trips all circuits."
            ],
            [
              "**Double Bus, Single Breaker**",
              "1 breaker per circuit plus 1 bus coupler and dual isolators",
              "Allows flexible switching of circuits between two buses; a fault on one bus drops only the circuits connected to that bus."
            ],
            [
              "**Ring Bus**",
              "1 breaker per circuit wired in a closed loop",
              "Every circuit is fed from two directions so any single breaker can be serviced without outage, **but** opening a breaker breaks the ring (practically limited to about 4 to 6 terminals)."
            ],
            [
              "**Breaker-and-a-Half**",
              "1.5 breakers per circuit (high capital cost)",
              "Two energized main buses joined by bays of three breakers serving two circuits; **highest reliability**, keeping all circuits energized during any bus fault or breaker maintenance. Standard at `230–500 kV` extra-high-voltage hubs."
            ],
            [
              "**Distribution: Radial / Ring Main / Interconnected**",
              "Radial (cheapest) $<$ Ring Main $<$ Interconnected Network",
              "**Radial** has one path (one upstream fault drops all downstream loads); **Ring Main** loops back to one substation for dual-path feeding; **Interconnected** feeds from multiple substations for the lowest voltage drop and highest reliability."
            ]
          ],
          "note": "Mandatory substation switching sequence: an **isolator (disconnect switch)** has no arc-quenching chamber, so you must always open it **under no-load (after the circuit breaker opens)** and close it **before the circuit breaker closes**.",
          "problem": "Compare a **Ring Bus** and a **Breaker-and-a-Half** substation scheme for an EHV `500 kV` hub with 8 outgoing lines, and state the mandatory switching sequence between a **circuit breaker** and a **disconnect switch (isolator)** when de-energizing a feeder.",
          "answer": "**Breaker-and-a-Half** is preferred (scales cleanly beyond 6 terminals and keeps all circuits energized during any bus fault or breaker maintenance). Switching sequence: **open circuit breaker FIRST, then open isolator** (reverse when energizing: close isolator first, then close breaker).",
          "walkthrough": "1. **Compare busbar schemes for an 8-line `500 kV` hub:** A Ring Bus becomes risky beyond about 6 terminals because opening two non-adjacent breakers splits the substation into separate islands. A **Breaker-and-a-Half** scheme scales cleanly to 8 or more lines and keeps every line energized even if an entire main bus faults or a breaker is removed for maintenance.\n2. **Apply the safe switching order:** Because an isolator lacks an arc-extinguishing chamber, opening it under load draws a dangerous phase-to-phase flashover arc. Always **open the circuit breaker first** to interrupt current, and **then open the isolator** to provide visible air isolation (and reverse the order when re-energizing)."
        },
        {
          "type": "table",
          "caption": "Circuit Breaker Arc-Quenching Media & Instrument Transformer Polarity / Burden",
          "headers": [
            "Apparatus / Parameter",
            "Typical Voltage / Rule",
            "Operating Principle & Safety / Accuracy Key"
          ],
          "rows": [
            [
              "**Vacuum Circuit Breaker (VCB)**",
              "Medium Voltage (`5–38 kV`)",
              "High vacuum restores dielectric strength almost instantaneously at alternating-current zero crossing; compact, minimal contact erosion, and very low maintenance."
            ],
            [
              "**Sulfur Hexafluoride ($\\text{SF}_6$) Gas Breaker**",
              "High & Extra-High Voltage (`69–500 kV+`)",
              "Electronegative $\\text{SF}_6$ gas absorbs free electrons at current zero to quench huge fault arcs cleanly in both air-insulated and gas-insulated substations."
            ],
            [
              "**Air-Blast & Oil Circuit Breakers**",
              "Legacy High Voltage (`11–400 kV`)",
              "Air-blast breakers require strictly **moisture-free** dry compressed air; oil breakers decompose mineral oil into hydrogen gas bubbles to cool the arc (carrying fire hazard)."
            ],
            [
              "**CT & PT Polarity Marks**",
              "`H1–X1` polarity dots (subtractive standard)",
              "Instantaneous current **entering** primary polarity dot (`H1`) **leaves** secondary polarity dot (`X1`)—critical for directional (`67`), reverse-power (`32`), and differential (`87`) relays."
            ],
            [
              "**Current Transformer Burden ($S_b = I_s^2 Z_b$)**",
              "Rated in volt-amperes at `5 A` or `1 A` (for example, `25 VA` at `5 A` means $Z_b \\le 1.0\\,\\Omega$)",
              "Exceeding rated secondary impedance saturates the iron core, introducing ratio errors that can prevent differential or overcurrent relays from tripping accurately."
            ]
          ],
          "note": "Remember the opposite instrument-transformer safety rules: **never open-circuit an energized current transformer secondary** (short-circuit it first), and **never short-circuit a potential transformer secondary** (protect it with fuses).",
          "problem": "Which circuit breaker type dominates `13.8 kV` switchgear versus `230–500 kV` EHV substations, what is the maximum secondary load impedance for a `50 VA`, `5 A` CT, and what happens to a differential relay (`87`) if one CT's polarity (`H1/X1`) is wired backward?",
          "answer": "**Vacuum CB** dominates `13.8 kV` medium voltage; **$\\text{SF}_6$ CB** dominates `230–500 kV` extra-high voltage. Max CT burden impedance is $Z_b = 50/5^2 = \\mathbf{2.0\\,\\Omega}$. Reversing one CT's polarity makes normal load currents **add instead of cancel**, causing **immediate false tripping** on healthy load.",
          "walkthrough": "1. **Match breaker medium to voltage class:** Medium-voltage switchgear (`13.8 kV`) relies mainly on **vacuum circuit breakers (VCBs)** for compact reliability, whereas `230–500 kV` extra-high-voltage substations rely on **sulfur hexafluoride ($\\text{SF}_6$) gas breakers**.\n2. **Calculate maximum CT burden impedance:** Rearrange $S_b = I_s^2 Z_b$ to $Z_b = S_b / I_s^2$. Substitute $S_b = 50\\text{ VA}$ and $I_s = 5\\text{ A}$: $Z_b = 50 / 5^2 = 50 / 25 = \\mathbf{2.0\\,\\Omega}$.\n3. **Trace reversed CT polarity in a differential (`87`) relay:** Under healthy load, secondary currents from both ends enter and cancel each other so the operating coil sees zero current. Reversing one CT flips its phase by $180^\\circ$, forcing the two normal load currents to **add together** ($2I$) inside the operating coil and causing an immediate **false trip**."
        },
        {
          "type": "table",
          "caption": "Philippine Grid & Distribution Codes, Governance Bodies & System Grounding Modes",
          "headers": [
            "Code / Mode / Body",
            "Core Exam Rule or Threshold",
            "Plain-English Purpose & Key Contrast"
          ],
          "rows": [
            [
              "**Energy Regulatory Commission (ERC)**",
              "Independent national power-sector regulator",
              "Approves electricity rates, distribution utility caps, grid/distribution codes, and enforces compliance across Philippine generation, transmission, and distribution."
            ],
            [
              "**Grid Management Committee (GMC)**",
              "Administers the **Philippine Grid Code (PGC)**",
              "Oversees technical rules, reliability, and performance monitoring for the high-voltage **transmission grid** (operated by the National Grid Corporation of the Philippines, NGCP)."
            ],
            [
              "**Distribution Management Committee (DMC)**",
              "Administers the **Philippine Distribution Code (PDC)**",
              "Oversees technical standards, power quality, and service reliability monitoring for **distribution utilities (DUs)** and electric cooperatives."
            ],
            [
              "**PGC Normal Frequency & Voltage Limits**",
              "Frequency: **$60\\text{ Hz} \\pm 0.6\\text{ Hz}$** (`59.4–60.6 Hz`); Voltage: **$\\pm 5\\%$** of nominal (`95%–105%`)",
              "Keeps generators synchronized and customer motors/electronics operating safely during normal steady-state grid conditions (wider bands apply temporarily during contingencies)."
            ],
            [
              "**System Loss vs. Collection Efficiency**",
              "System Loss $= \\frac{E_{\\text{in}} - E_{\\text{billed}}}{E_{\\text{in}}}$; Collection Efficiency $= \\frac{\\text{Amount Collected}}{\\text{Amount Billed}}$",
              "**System loss** measures missing **energy** (technical wire/core heat plus non-technical pilferage and metering errors). **Collection efficiency** is a **financial billing** metric—never a technical electrical loss index."
            ],
            [
              "**Ungrounded System**",
              "No intentional neutral-to-earth bond",
              "A single line-to-ground fault sends only tiny capacitive charging current (letting critical plants keep running briefly), **but** healthy line-to-ground voltages jump to full line-to-line voltage ($\\sqrt{3}\\times$ normal) and intermittent sparks trigger dangerous **transient arcing-ground overvoltages** ($5\\text{–}6\\times$ peak phase voltage) that pierce insulation."
            ],
            [
              "**Grounded Systems (Solid vs. Resistance Grounding)**",
              "**Solid**: direct wire to earth; **Resistance**: neutral grounding resistor (NGR) to earth",
              "**Solid grounding** holds healthy-phase voltages steady and guarantees fast breaker tripping, though ground-fault currents can be massive. **Resistance grounding** inserts an NGR to limit fault current to safe levels while still **suppressing arcing-ground overvoltages** and enabling selective ground-fault relaying."
            ]
          ],
          "note": "As an everyday analogy (not a literal electrical proof), an **ungrounded** system with an arcing ground fault behaves like bouncing a ball higher and higher on a trampoline—each brief spark traps leftover electric charge on the system's capacitance and kicks the next voltage peak even higher. The analogy stops short because a real electrical arcing ground follows alternating-current zero crossings and line capacitance, not gravity.",
          "problem": "Name the Philippine oversight bodies for the **Grid Code (PGC)**, **Distribution Code (PDC)**, and overall rate/code regulation; state the PGC normal **frequency** and **voltage** bands; and explain the main insulation hazard of an **ungrounded** system versus **resistance grounding**.",
          "answer": "**ERC** regulates overall; **GMC** oversees the PGC (transmission); **DMC** oversees the PDC (distribution). PGC normal band: **$60\\text{ Hz} \\pm 0.6\\text{ Hz}$** and **$\\pm 5\\%$ voltage**. **Ungrounded** systems suffer severe **transient arcing-ground overvoltages** (plus $\\sqrt{3}\\times$ healthy-phase voltage), whereas **resistance grounding** caps fault current while suppressing arcing-ground overvoltages.",
          "walkthrough": "1. **Sort the three Philippine governance bodies by scope:** The **Energy Regulatory Commission (ERC)** sits at the top as the independent regulator approving rates and codes. Underneath it, the **Grid Management Committee (GMC)** monitors compliance with the **Philippine Grid Code (PGC)** on high-voltage transmission, while the **Distribution Management Committee (DMC)** monitors the **Philippine Distribution Code (PDC)** for local distribution utilities.\n2. **Recall the PGC normal steady-state band:** Grid frequency must remain within **$60\\text{ Hz} \\pm 0.6\\text{ Hz}$** ($59.4\\text{ Hz}$ to $60.6\\text{ Hz}$), and steady-state bus voltage stays within **$\\pm 5\\%$** of nominal ($95\\%$ to $105\\%$).\n3. **Compare ungrounded versus resistance-grounded operation:** Leaving a system completely ungrounded allows intermittent ground arcs to trap direct-current charge on line-to-ground capacitances, producing destructive **transient arcing-ground overvoltages** up to $5$–$6$ times normal peak voltage. Inserting a **neutral grounding resistor (NGR)** drains that trapped charge safely to suppress overvoltages while limiting ground-fault current below damaging solid-ground levels."
        },
        {
          "type": "concept",
          "title": "Distribution Reliability Indices (SAIFI, SAIDI & CAIDI)",
          "body": "Regulators such as the Energy Regulatory Commission (ERC) track how often customers lose power and how long outages last using three standardized technical reliability indices—**SAIFI** (frequency), **SAIDI** (total outage minutes per customer served), and **CAIDI** (average outage length per interrupted customer).",
          "formulas": [
            {
              "label": "SAIFI, SAIDI & CAIDI Reliability Formulas",
              "eq": "\\begin{aligned}\\text{SAIFI} &= \\frac{\\sum N_i}{N_T}, \\quad \\text{SAIDI} = \\frac{\\sum (r_i N_i)}{N_T} \\\\\\text{CAIDI} &= \\frac{\\text{SAIDI}}{\\text{SAIFI}} = \\frac{\\sum (r_i N_i)}{\\sum N_i}\\end{aligned}",
              "vars": [
                [
                  "$\\text{SAIFI}$",
                  "**System Average Interruption Frequency Index**: average number of sustained outages experienced per customer served over the period (interruptions per customer)"
                ],
                [
                  "$\\text{SAIDI}$",
                  "**System Average Interruption Duration Index**: average total outage minutes (or hours) experienced per customer served (minutes per customer)"
                ],
                [
                  "$\\text{CAIDI}$",
                  "**Customer Average Interruption Duration Index**: average restoration time **for each outage experienced** (minutes per interruption)"
                ],
                [
                  "$N_i, r_i, N_T$",
                  "customers affected during event $i$, duration of event $i$ (minutes or hours), and **total** customers served on the feeder or utility"
                ]
              ],
              "steps": [
                "Sum the number of customer interruptions across all events ($\\sum N_i$); if the same customer loses power twice, count them twice.",
                "Multiply each event's affected customer count by its outage duration ($r_i N_i$) and sum those products to get total customer-minutes interrupted.",
                "Divide both sums by **total customers served ($N_T$)** to get **SAIFI** and **SAIDI**, then divide **SAIDI by SAIFI** to obtain **CAIDI** (checking that units are consistent—minutes or hours)."
              ],
              "variations": [
                "**Distinguishing technical reliability from financial billing metrics:** **SAIFI**, **SAIDI**, and **CAIDI** measure physical service continuity, and **System Loss** measures missing kilowatt-hours ($E_{\\text{in}} - E_{\\text{billed}}$ divided by $E_{\\text{in}}$). By contrast, **Collection Efficiency** (pesos collected divided by pesos billed) is a **non-technical financial metric**—never confuse it with a power-loss or reliability index."
              ],
              "example": "A feeder serving $N_T = 2{,}000$ customers has two outages: $400$ customers for $30\\text{ min}$ and $600$ customers for $60\\text{ min}$. Total interruptions $= 1{,}000$, total customer-minutes $= 12{,}000 + 36{,}000 = 48{,}000$. Thus $\\text{SAIFI} = 0.50\\text{ interruptions/customer}$, $\\text{SAIDI} = 24.0\\text{ min/customer}$, and $\\text{CAIDI} = 24.0 / 0.50 = 48.0\\text{ min/interruption}$.",
              "trap": "Always divide **SAIFI** and **SAIDI** by **total customers served ($N_T$)**—not just interrupted customers! Only **CAIDI** divides by total customer interruptions ($\\sum N_i$), which is why $\\text{CAIDI} = \\text{SAIDI} / \\text{SAIFI}$.",
              "problem": "A distribution feeder serves $N_T = 2{,}000$ customers. During one month, Outage 1 interrupts $400$ customers for $30\\text{ min}$, and Outage 2 interrupts $600$ customers for $60\\text{ min}$. Compute **SAIFI**, **SAIDI**, and **CAIDI**—and distinguish **System Loss** from **Collection Efficiency**.",
              "answer": "$\\text{SAIFI} = \\mathbf{0.50\\text{ int./cust.}}$, $\\text{SAIDI} = \\mathbf{24.0\\text{ min/cust.}}$, $\\text{CAIDI} = \\mathbf{48.0\\text{ min/int.}}$. **System Loss** tracks missing energy ($\\text{kWh}$); **Collection Efficiency** tracks paid bills (pesos collected / pesos billed) and is non-technical.",
              "walkthrough": "1. **Find total customer interruptions and calculate SAIFI:** Add customers interrupted across both events: $\\sum N_i = 400 + 600 = 1{,}000$ customer interruptions. Divide by total customers served ($N_T = 2{,}000$): $\\text{SAIFI} = \\frac{1{,}000}{2{,}000} = \\mathbf{0.50\\text{ interruptions per customer}}$.\n2. **Find total customer-minutes and calculate SAIDI:** Multiply each event's customer count by its outage length: Outage 1 gives $400 \\times 30 = 12{,}000\\text{ customer-min}$, and Outage 2 gives $600 \\times 60 = 36{,}000\\text{ customer-min}$. Sum them: $12{,}000 + 36{,}000 = 48{,}000\\text{ customer-min}$. Divide by $N_T = 2{,}000$: $\\text{SAIDI} = \\frac{48{,}000}{2{,}000} = \\mathbf{24.0\\text{ minutes per customer}}$.\n3. **Calculate CAIDI and check the ratio:** Divide SAIDI by SAIFI: $\\text{CAIDI} = \\frac{24.0}{0.50} = \\mathbf{48.0\\text{ minutes per interruption}}$ (cross-check: $48{,}000 / 1{,}000 = 48.0\\text{ min}$). Notice also that **System Loss** counts lost kilowatt-hours ($E_{\\text{in}} = 10{,}000\\text{ MWh}, E_{\\text{billed}} = 9{,}100\\text{ MWh} \\to 9.0\\%$ energy loss), whereas **Collection Efficiency** counts collected pesos versus billed pesos (e.g., $\\text{PHP }8.645\\text{M} / \\text{PHP }9.10\\text{M} = 95.0\\%$)—strictly a financial metric, not a technical loss."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Apparatus Quirks & Protection Twists",
      "lead": "Power-system and protection exam questions often hinge on subtle hardware rules, relay definitions, and Philippine grid codes. Review these twelve concise explanations to lock down every recurring distinction.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield ETDS, Apparatus & Protection Exam Deep Cuts",
          "items": [
            {
              "term": "Transposition of Overhead Transmission Lines",
              "tag": "Overhead Lines",
              "meaning": "On an unsymmetrical tower such as a flat horizontal cross-arm, the center wire sits closer to both outer wires than the outer wires sit to each other, creating unequal phase inductances and capacitances. **Transposition** physically swaps the three phase conductors at one-third and two-thirds of the line length so every phase spends equal distance in all three tower positions.",
              "application": "Long three-phase transmission lines use transposition towers so average per-phase inductance $L$ and capacitance $C$ balance evenly (justifying the single $\\text{GMD} = \\sqrt[3]{D_{ab}D_{bc}D_{ca}}$ formula) and magnetic induction onto nearby communication lines cancels out.",
              "twist": "Transposition **balances** the three phases and cuts communication interference, but it does **not** reduce the line's average inductance below the geometric mean distance value—to lower $X_L$, engineers must reduce phase spacing or use bundled conductors.",
              "problem": "Does transposing a 3-phase horizontal overhead line reduce its average inductance below the GMD value, or what exactly does transposition accomplish?",
              "answer": "Transposition does **not** reduce average inductance below $\\text{GMD}$; it **balances per-phase $L$ and $C$** equally across all three phases and **cancels inductive interference** on nearby communication circuits."
            },
            {
              "term": "Ferranti Effect (Light-Load Receiving Voltage Rise)",
              "tag": "Medium & Long Lines",
              "meaning": "When a medium or long transmission line runs at **no load or very light load**, its shunt capacitance draws leading charging current through the line's series inductance. That capacitive current flowing through series inductance causes the **receiving-end voltage $|V_R|$ to climb higher than the sending-end voltage $|V_S|$** ($|V_R| = |V_S|/\\cos(\\beta\\ell) > |V_S|$ for a lossless line).",
              "application": "During late-night low-demand hours, grid operators switch in **shunt reactors** (inductive coils connected line-to-ground) at receiving substations to absorb excess capacitive reactive power and protect equipment insulation from overvoltage.",
              "twist": "Keep the two shunt compensators opposite in mind: **shunt reactors** cure light-load Ferranti overvoltage, whereas **shunt capacitors** cure heavy-load lagging voltage sag.",
              "problem": "On a lightly loaded $300\\text{ km}$ EHV transmission line, receiving voltage climbs above sending voltage. Name this effect and identify which shunt device corrects it.",
              "answer": "The **Ferranti effect** (caused by leading charging current through line inductance); corrected by switching in **shunt reactors** at the receiving substation."
            },
            {
              "term": "Bundled Conductors & Corona / Radio Interference Control",
              "tag": "EHV Lines",
              "meaning": "Grouping two, three, or four subconductors per phase held apart by metal spacers raises the phase's **effective geometric radius** without requiring one impossibly rigid solid cable. That larger effective radius lowers the electric field gradient at the metal surface.",
              "application": "Standard on Philippine `230 kV` and `500 kV` National Grid Corporation of the Philippines (NGCP) backbone lines, bundling simultaneously **lowers inductive reactance $X_L$**, **lowers surge impedance $Z_c$** (raising surge impedance loading), and **suppresses corona loss and radio interference**.",
              "twist": "Board questions frequently list reduced reactance, reduced radio interference, and reduced surge impedance as separate choices—bundling delivers all three benefits at once.",
              "problem": "What three electrical benefits do utilities gain simultaneously by bundling 2, 3, or 4 subconductors per phase on `230–500 kV` EHV lines?",
              "answer": "Bundling simultaneously reduces **inductive reactance $X_L$**, reduces **surge impedance $Z_c$** (raising SIL), and suppresses **corona loss and radio interference**."
            },
            {
              "term": "CT Open-Secondary Hazard vs. PT Short-Circuit Hazard",
              "tag": "Instrument Transformers",
              "meaning": "A **current transformer (CT)** has its primary current forced by the main line load; opening its secondary removes the opposing demagnetizing current, driving the core into deep saturation and generating **lethal high-voltage spikes** and severe core heating. A **potential transformer (PT)** acts like a fixed-voltage source, so shorting its secondary draws destructive short-circuit current.",
              "application": "Substation current-transformer test switches are engineered to **short-circuit** the CT terminals automatically before a relay or meter is isolated, while potential-transformer circuits are protected by fuses on both primary and secondary sides.",
              "twist": "Lock the opposite safety pair cleanly: **CT = never open** (keep shorted when idle); **PT = never short** (fuse it like a power voltage transformer).",
              "problem": "Why is it dangerous to open-circuit an energized CT secondary while a PT secondary must never be short-circuited?",
              "answer": "Primary line current forces CT magnetomotive force; opening the secondary removes demagnetizing current, saturating the core and inducing **deadly kilovolt spikes**. A PT acts as a constant-voltage source, so shorting its secondary draws destructive fault current."
            },
            {
              "term": "Buchholz Relay (Gas-Actuated Transformer Protection)",
              "tag": "Transformer Protection",
              "meaning": "A mechanical, oil-and-gas-actuated protective relay mounted inside the sloping pipe connecting a **power transformer's main oil tank** to its upper **conservator tank**. Slow internal arcing decomposes insulating oil into gas bubbles that collect and tip an upper **alarm** float, while a severe internal fault sends a rapid surge of oil that slams a lower **trip** flap.",
              "application": "Installed exclusively on **oil-immersed power transformers fitted with a conservator tank** (typically above `500 kVA`), catching early turn-to-turn insulation faults before electrical overcurrent relays ever pick up.",
              "twist": "Watch two classic constraints: a Buchholz relay **cannot** protect dry-type transformers or sealed tanks lacking a conservator, and it detects **internal** tank faults only—never external feeder faults.",
              "problem": "Where is a Buchholz relay mounted, on which transformers can it be used, and how does it distinguish a slow incipient fault from a severe internal fault?",
              "answer": "Mounted in the pipe between the **main oil tank and conservator tank** (only on oil-immersed conservator transformers). Slow arcing releases gas bubbles triggering an **alarm** float; a violent fault oil surge slams a lower **trip** flap (internal faults only)."
            },
            {
              "term": "Merz-Price Circulating-Current Differential Protection (IEEE 87)",
              "tag": "Protective Relays",
              "meaning": "Named after Charles Merz and Bernard Price, this **unit protection** scheme places matched current transformers at both ends of a generator stator (`87G`) or power transformer (`87T`). During healthy load or an external fault outside the zone, entering current equals leaving current so the differential operating coil sees **zero**; an internal fault unbalances the loop and trips immediately.",
              "application": "Serves as primary high-speed protection for large synchronous generators, power transformers, and substation busbars—typically using percentage-restraint coils so small CT saturation mismatches during heavy external faults do not trigger false trips.",
              "twist": "For a **Wye–Delta power transformer**, wire the differential CTs in the **opposite** connection (**Delta CTs on the Wye side, Wye CTs on the Delta side**) to cancel the transformer's $30^\\circ$ phase shift and block external zero-sequence currents.",
              "problem": "In Merz-Price differential protection (`IEEE 87T`) of a Y–Delta power transformer, how must the CTs on each side be connected and why?",
              "answer": "Connect CTs in the **opposite** configuration (**Delta CTs on the Wye side, Wye CTs on the Delta side**) to compensate for the transformer's $30^\\circ$ phase shift and block external zero-sequence currents from causing false trips."
            },
            {
              "term": "Circuit Breaker Timing: Protection Time, Arcing Time & Total Clearing Time",
              "tag": "Switchgear",
              "meaning": "Three distinct intervals track how fast a protection system isolates a short circuit: **protection (relay) time** runs from fault start to energizing the breaker trip coil; **opening time** runs from energizing the trip coil until the main contacts part; **total clearing time** runs from fault start all the way to **final arc extinction** (equal to relay time plus opening time plus arcing time).",
              "application": "Fast `2-cycle` ($33\\text{ ms}$ at $60\\text{ Hz}$) and `3-cycle` ($50\\text{ ms}$) high-voltage breakers preserve power-grid transient stability by clearing short circuits before generators swing out of synchronism.",
              "twist": "Also distinguish **reclosing time** (the interval from fault opening to automatic re-closure via an `IEEE 79` relay) and **rated short-circuit withstand duration** (classically **`3 seconds`** for high-voltage alternating-current breakers).",
              "problem": "Distinguish circuit breaker **protection (relay) time**, **opening time**, and **total clearing time**.",
              "answer": "**Protection time** = fault start to trip-coil energizing; **Opening time** = trip-coil energizing to contacts parting; **Total clearing time** = fault start to **final arc extinction** (relay + opening + arcing time)."
            },
            {
              "term": "SF6, Vacuum & Air-Blast Circuit Breakers (Arc Quenching Rules)",
              "tag": "Switchgear",
              "meaning": "Alternating-current circuit breakers extinguish fault arcs cleanly at a **natural current zero crossing** (120 times per second on a $60\\text{ Hz}$ grid) by restoring insulating dielectric strength across the gap faster than system voltage recovers. **Vacuum** dominates medium voltage (`5–38 kV`), **sulfur hexafluoride ($\\text{SF}_6$) gas** dominates high and extra-high voltage (`69–500 kV+`), and **air-blast** breakers blow dry compressed air across the separating contacts.",
              "application": "Gas-insulated substations (GIS) enclose high-voltage busbars and $\\text{SF}_6$ circuit breakers inside sealed metal chambers, shrinking substation footprints dramatically in crowded cities where open air-insulated substations (AIS) cannot fit.",
              "twist": "Compressed air inside an **air-blast circuit breaker must be strictly free from moisture** (moisture destroys dielectric strength and freezes in expansion nozzles), just as insulating oil in transformers and oil breakers must stay moisture-free.",
              "problem": "At what point in the AC waveform do HV circuit breakers extinguish the fault arc, and why must air-blast compressed air and transformer oil be kept moisture-free?",
              "answer": "AC breakers interrupt at a **natural current zero crossing** (120 times per second at $60\\text{ Hz}$). Moisture degrades dielectric strength, causes arc reignition, and can freeze inside air-blast expansion nozzles."
            },
            {
              "term": "When Can an SLG Fault Exceed a Three-Phase Fault?",
              "tag": "Fault Analysis",
              "meaning": "Many students assume a balanced three-phase bolted short circuit always produces the largest fault current, but that is not always true. Comparing $|I_{f,\\text{SLG}}| = 3 E_a / (Z_1 + Z_2 + Z_0)$ against $|I_{f,3\\phi}| = E_a / Z_1$ shows that whenever $Z_1 = Z_2$, a single-line-to-ground (SLG) fault is **stronger** than a three-phase fault if **$Z_0 < Z_1$**.",
              "application": "Right at the terminals of a **solidly grounded synchronous generator** (where zero-sequence reactance $X_0$ is much smaller than subtransient reactance $X''_d$) or near a solidly grounded Wye–Delta transformer bank, engineers insert a **neutral grounding reactor or resistor** ($Z_n$) specifically to limit ground-fault current below the three-phase rating.",
              "twist": "Because all three phases' zero-sequence currents ($3 I_{a0}$) return together through the single neutral path, a neutral grounding impedance $Z_n$ enters the zero-sequence network multiplied by $3$—appearing as **$3 Z_n$**.",
              "problem": "Under what impedance condition can a bolted Single Line-to-Ground (SLG) fault current exceed a bolted 3-phase fault at the same bus—and how does neutral impedance $Z_n$ enter $Z_0$?",
              "answer": "When **$Z_0 < Z_1$** (with $Z_2 \\approx Z_1$), such as near solidly grounded generators. Adding neutral grounding impedance $Z_n$ enters the zero-sequence network as **$3 Z_n$** because all three phases' $I_{a0}$ return together."
            },
            {
              "term": "Per-Unit Turns-Ratio Cancellation Across Transformers",
              "tag": "Per-Unit System",
              "meaning": "When zone base voltages are scaled by the exact turns ratio of each transformer, the **per-unit impedance of a transformer is identical whether calculated from the high-voltage (HV) side or the low-voltage (LV) side**, and ideal transformer ratios disappear into plain series reactances.",
              "application": "This property lets engineers draw a single continuous reactance diagram linking `13.8 kV` generators, `230 kV` transmission corridors, and `69 kV` subtransmission lines without multiplying impedances by the squared turns ratio $a^2$ at every substation.",
              "twist": "Watch the exact phrasing on exams: actual **ohmic** impedance multiplies by $a^2$ when referred from the low-voltage side to the high-voltage side, whereas **per-unit** impedance stays **100% identical** on both sides.",
              "problem": "Compare how actual ohmic impedance versus per-unit impedance changes when referred from a transformer's LV side to its HV side.",
              "answer": "Actual **ohmic** impedance multiplies by $a^2 = (V_{\\text{HV}}/V_{\\text{LV}})^2$, whereas **per-unit** impedance is **identical** on both HV and LV sides when zone base voltages match the turns ratio."
            },
            {
              "term": "Philippine Distribution Code (PDC) Voltage Variations (90% / 110%)",
              "tag": "Philippine Grid",
              "meaning": "Under the **Philippine Distribution Code (PDC)**, normal steady-state distribution voltage is regulated within tight limits around nominal voltage, while formal power-quality definitions set **undervoltage** as root-mean-square (RMS) voltage at or below **`90%`** of nominal and **overvoltage** as RMS voltage at or above **`110%`** of nominal.",
              "application": "Distribution utilities deploy on-load tap changers (OLTCs), feeder voltage regulators, and switched capacitor banks to keep customer voltages safely inside Philippine Distribution Code limits throughout daily load swings.",
              "twist": "Do not confuse Philippine Distribution Code system thresholds (**undervoltage $\\le 90\\%$**, **overvoltage $\\ge 110\\%$**) with Philippine Electrical Code building wiring voltage-drop recommendations (`3%` branch / `5%` combined total).",
              "problem": "Under the Philippine Distribution Code (PDC), what RMS voltage percentages define **undervoltage** and **overvoltage**?",
              "answer": "PDC defines **undervoltage** as **$\\le 90\\%$** of nominal and **overvoltage** as **$\\ge 110\\%$** of nominal."
            },
            {
              "term": "Feeders vs. Distributors & Radial vs. Ring Main vs. Interconnected Systems",
              "tag": "Distribution Systems",
              "meaning": "A **feeder** carries bulk power from a substation to a load center with **no customer taps** along its length, so it is designed primarily for **current-carrying capacity (ampacity)**. A **distributor** has customer service drops tapped all along its route, so its current varies by section and it is designed primarily for **permissible voltage drop**.",
              "application": "Ranking distribution layouts from lowest to highest reliability and voltage stability gives **radial** (single path, lowest cost) $<$ **ring main** (closed loop fed from one substation) $<$ **interconnected** (fed from two or more substations—giving the lowest voltage drop and highest continuity). Standard alternating-current combined light and power distribution uses a **three-phase, four-wire Wye system with neutral**.",
              "twist": "Keep the two design priorities sharp: **feeder = current-carrying capacity**; **distributor = permissible voltage drop**; **lowest voltage drop and highest reliability = interconnected system**.",
              "problem": "What is the primary electrical design criterion for a **feeder** versus a **distributor**, and which distribution layout gives the lowest voltage drop and highest reliability?",
              "answer": "A **feeder** (no customer taps) is sized primarily by **current-carrying capacity (ampacity)**; a **distributor** (tapped along its run) is sized primarily for **permissible voltage drop**. **Interconnected** systems give the lowest voltage drop and highest reliability."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
