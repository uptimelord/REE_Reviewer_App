window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-08-09",
  "subject": "EE Professional Subjects",
  "code": "EE 08–09",
  "title": "Apparatus, Protection & ETDS",
  "subtitle": "Transmission line parameters, ABCD models, power flow, economic dispatch, stability, per-unit & faults, power plant & substation design, distribution systems, breakers, CT/PTs, and relays.",
  "examTag": "EE Professional Core",
  "readMinutes": 44,
  "practiceHash": "#/EE%20Professional%20Subjects/Apparatus%2C%20Protection%20%26%20ETDS",
  "intro": "Power systems, protection, power plants, distribution, and substations carry the largest combined weight in the EE Professional exam. Each page opens with a focused calculation or operating-judgment problem, followed by the governing equations, reference tables, and checks.",
  "sections": [
    {
      "id": "etds-line-params",
      "heading": "1. Transmission Line Parameters: R, L, C, GMD, GMR & Bundling",
      "lead": "Every overhead power line behaves like a long mix of wire resistance ($R$), magnetic inductance ($L$), and electric capacitance ($C$) set strictly by wire size and tower spacing.",
      "blocks": [
        {
          "type": "concept",
          "title": "Resistance, Inductance & Capacitance of Overhead Conductors",
          "body": "Picture an overhead line as three physical effects happening at once: the metal resists electron flow ($R$), alternating current creates a pulsing magnetic halo around each wire ($L$), and voltage between parallel wires stores electric charge in the air gap like a giant stretched capacitor ($C$).",
          "formulas": [
            {
              "label": "DC & Effective AC Line Resistance (Skin Effect)",
              "eq": "R_{\\text{DC}} = \\rho \\frac{\\ell}{A}, \\quad R_{\\text{AC}} = k_{\\text{skin}}\\,R_{\\text{DC}}",
              "vars": [
                [
                  "$R_{\\text{DC}}, R_{\\text{AC}}$",
                  "direct-current resistance and effective AC resistance of one wire ($\\Omega$)"
                ],
                [
                  "$\\rho$",
                  "conductor resistivity ($\\Omega\\cdot\\text{m}$; copper $\\approx 1.72\\times 10^{-8}$, aluminum $\\approx 2.82\\times 10^{-8}$ at $20^\\circ\\text{C}$)"
                ],
                [
                  "$\\ell, A$",
                  "wire length (m) and conductor cross-sectional area ($\\text{m}^2$)"
                ],
                [
                  "$k_{\\text{skin}}$",
                  "AC skin-effect multiplier (typically $1.01\\text{–}1.05$ at $60\\text{ Hz}$ for large ACSR wires)"
                ]
              ],
              "steps": [
                "Convert wire length $\\ell$ to meters and cross-sectional area $A$ to $\\text{m}^2$ (remember $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$).",
                "Compute $R_{\\text{DC}} = \\rho\\,\\ell / A$ (add about $2\\%$ for spiraled stranding if a stranded wire is specified).",
                "Multiply by the AC skin-effect factor $k_{\\text{skin}}$ (and adjust for temperature if operating above $20^\\circ\\text{C}$)."
              ],
              "variations": [
                "**Finding required diameter from $I^2R$ loss limit:** First get max allowed resistance $R = P_{\\text{loss,phase}} / I^2$, then $A = \\rho\\ell/R$ and $d = \\sqrt{4A/\\pi}$.",
                "**Skin-effect scaling:** At power frequency, skin effect grows roughly with **conductor diameter squared** ($d^2$), frequency $f$, and magnetic permeability $\\mu$."
              ],
              "example": "A $40\\text{ km}$ aluminum conductor ($\\rho = 2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$) has area $A = 200\\text{ mm}^2 = 2.0\\times 10^{-4}\\text{ m}^2$. Then $R_{\\text{DC}} = (2.82\\times 10^{-8})(40{,}000)/(2.0\\times 10^{-4}) = 5.64\\,\\Omega$. With $2\\%$ skin effect ($k_{\\text{skin}} = 1.02$), $R_{\\text{AC}} = 1.02(5.64) \\approx 5.753\\,\\Omega$.",
              "trap": "Always check whether a problem asks for **per-phase (one wire)** resistance or **total single-phase loop (go-and-return = 2 wires)** resistance!",
              "problem": "A $40\\text{ km}$ aluminum conductor ($\\rho = 2.82\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$) has cross-sectional area $200\\text{ mm}^2$. Calculate its DC resistance and its effective AC resistance assuming $2\\%$ skin-effect increase.",
              "answer": "$R_{\\text{DC}} = 5.64\\,\\Omega$; $R_{\\text{AC}} \\approx 5.753\\,\\Omega$.",
              "walkthrough": "Convert $A = 200\\times 10^{-6} = 2.0\\times 10^{-4}\\text{ m}^2$. $R_{\\text{DC}} = (2.82\\times 10^{-8})(40{,}000)/(2.0\\times 10^{-4}) = 5.64\\,\\Omega$, and $R_{\\text{AC}} = 1.02(5.64) = 5.753\\,\\Omega$."
            },
            {
              "label": "Single-Phase Inductance (Per Wire & Total Loop)",
              "eq": "L_{\\text{wire}} = 2\\times 10^{-7}\\ln\\!\\left(\\frac{D}{r'}\\right), \\quad r' = 0.7788\\,r",
              "vars": [
                [
                  "$L_{\\text{wire}}$",
                  "inductance of **one** solid round conductor per meter of line (H/m)"
                ],
                [
                  "$D$",
                  "center-to-center spacing between the two wires (same length unit as $r'$)"
                ],
                [
                  "$r$",
                  "actual outer radius of the solid round wire ($r = d/2$)"
                ],
                [
                  "$r'$",
                  "self geometric mean radius (GMR $= e^{-1/4} r \\approx 0.7788\\,r$), accounting for internal magnetic flux"
                ]
              ],
              "steps": [
                "Convert wire radius $r$ and spacing $D$ into the **same unit** (both meters, both cm, or both inches).",
                "Multiply radius $r$ by **$0.7788$** to get effective radius $r'$ (only for a solid round wire!).",
                "Compute $L_{\\text{wire}} = 2\\times 10^{-7}\\ln(D/r')\\text{ H/m}$, multiply by length in meters, and **double it** ($4\\times 10^{-7}$) ONLY if asked for **total loop inductance**!"
              ],
              "variations": [
                "**Loop inductance of a 1-phase line:** $L_{\\text{loop}} = 2 L_{\\text{wire}} = 4\\times 10^{-7}\\ln(D/r')\\text{ H/m}$—that is **twice** the per-phase inductance of a 3-phase line!",
                "**Inductive reactance:** Multiply inductance by $\\omega = 2\\pi f$ to get $X_L = 2\\pi f L$ in Ohms."
              ],
              "example": "A $30\\text{ km}$ single-phase line has two solid wires of diameter $1\\text{ cm}$ ($r = 0.005\\text{ m}$) spaced $D = 2.5\\text{ m}$ apart. Then $r' = 0.7788(0.005) = 3.894\\text{ mm}$. Per wire: $L_{\\text{wire}} = 2\\times 10^{-7}\\ln(2.5/0.003894)(30{,}000) \\approx 38.79\\text{ mH}$. Total loop inductance: $L_{\\text{loop}} = 2(38.79) \\approx 77.58\\text{ mH}$.",
              "trap": "Read carefully whether the problem asks for inductance **per conductor** ($2\\times 10^{-7}$) or **total loop inductance** ($4\\times 10^{-7}$)—mixing them up causes an exact factor-of-2 error!",
              "problem": "A $30\\text{ km}$ single-phase line uses two solid round wires of diameter $1.0\\text{ cm}$ spaced $2.5\\text{ m}$ apart. Find both the per-wire inductance and the total single-phase loop inductance.",
              "answer": "Per wire: **$38.79\\text{ mH}$**; total loop: **$77.58\\text{ mH}$**.",
              "walkthrough": "$r = 0.005\\text{ m}$, $r' = 0.7788(0.005) = 3.894\\text{ mm}$. Per wire: $2\\times 10^{-7}\\ln(2.5/0.003894)(30{,}000) \\approx 38.79\\text{ mH}$. Double for go-and-return loop: $77.58\\text{ mH}$."
            },
            {
              "label": "Three-Phase Inductance via GMD & GMR",
              "eq": "\\begin{aligned}L &= 2\\times 10^{-7}\\ln\\!\\left(\\frac{\\text{GMD}}{\\text{GMR}}\\right) \\\\\\text{GMD} &= \\sqrt[3]{D_{ab}D_{bc}D_{ca}}\\end{aligned}",
              "vars": [
                [
                  "$L$",
                  "per-phase inductance of a transposed 3-phase line (H/m per phase; multiply by $1{,}000$ for H/km)"
                ],
                [
                  "$\\text{GMD}$",
                  "Geometric Mean Distance between phase centers: cube root of the three spacing pairs"
                ],
                [
                  "$D_{ab}, D_{bc}, D_{ca}$",
                  "center-to-center distances between phases $a$–$b$, $b$–$c$, and $c$–$a$"
                ],
                [
                  "$\\text{GMR}$",
                  "Geometric Mean Radius ($D_s$) of one phase conductor (given in tables, or $0.7788r$ if solid round)"
                ]
              ],
              "steps": [
                "Compute $\\text{GMD} = \\sqrt[3]{D_{ab} D_{bc} D_{ca}}$ (for a flat horizontal tower with spacing $D, D, 2D$, this simplifies to $\\text{GMD} = 1.26\\,D$).",
                "Match units of $\\text{GMD}$ and $\\text{GMR}$ (convert feet or cm to meters if needed: $1\\text{ ft} = 0.3048\\text{ m}$).",
                "Compute $L = 2\\times 10^{-7}\\ln(\\text{GMD}/\\text{GMR})\\text{ H/m}$, multiply by $1{,}000$ for H/km, then $X_L = 2\\pi f L$."
              ],
              "variations": [
                "**Stranded 7-wire conductor GMR shortcut:** For 7 identical touching strands of radius $r$ (1 center + 6 around), $\\text{GMR} = 2.176\\,r$.",
                "**Equilateral spacing ($D_{ab}=D_{bc}=D_{ca}=D$):** $\\text{GMD}$ simply equals $D$."
              ],
              "example": "A 3-phase $60\\text{ Hz}$ horizontal line has spacings $6\\text{ m}, 6\\text{ m}, 12\\text{ m}$ and conductor $\\text{GMR} = 0.012\\text{ m}$. First, $\\text{GMD} = \\sqrt[3]{6\\times 6\\times 12} \\approx 7.560\\text{ m}$. Then $L = 2\\times 10^{-7}\\ln(7.560/0.012)(1{,}000) \\approx 1.289\\text{ mH/km}$, giving $X_L = 2\\pi(60)(1.289\\times 10^{-3}) \\approx 0.486\\,\\Omega/\\text{km}$.",
              "trap": "For a horizontal 3-phase line with adjacent distance $D$, the third distance between the two outer wires is **$2D$**, not $D$!",
              "problem": "A 3-phase, $60\\text{ Hz}$ transposed horizontal line has adjacent wire spacings of $6\\text{ m}$, $6\\text{ m}$, and $12\\text{ m}$, with conductor $\\text{GMR} = 0.012\\text{ m}$. Calculate GMD, inductance per km, and inductive reactance $X_L$ per km.",
              "answer": "$\\text{GMD} \\approx 7.560\\text{ m}$; $L \\approx 1.289\\text{ mH/km}$; $X_L \\approx 0.486\\,\\Omega/\\text{km}$.",
              "walkthrough": "$\\text{GMD} = \\sqrt[3]{6 \\times 6 \\times 12} = 7.560\\text{ m}$; $L = 2\\times 10^{-7}\\ln(7.560/0.012)(1{,}000) = 1.289\\text{ mH/km}$; $X_L = 2\\pi(60)(1.289\\times 10^{-3}) \\approx 0.486\\,\\Omega/\\text{km}$."
            },
            {
              "label": "Bundled Conductor Equivalent GMR (2, 3 & 4 Subconductors)",
              "eq": "\\begin{aligned}\\text{GMR}_{b2} &= \\sqrt{D_s\\,d}, \\quad \\text{GMR}_{b3} = \\sqrt[3]{D_s\\,d^2} \\\\\\text{GMR}_{b4} &= 1.09\\,\\sqrt[4]{D_s\\,d^3}\\end{aligned}",
              "vars": [
                [
                  "$\\text{GMR}_{b2}, \\text{GMR}_{b3}, \\text{GMR}_{b4}$",
                  "equivalent bundle GMR for 2-wire, 3-wire (triangle), and 4-wire (square) bundles"
                ],
                [
                  "$D_s$",
                  "individual subconductor GMR (self geometric mean radius, in m or ft)"
                ],
                [
                  "$d$",
                  "center-to-center spacing between adjacent subconductors inside one bundle (same unit as $D_s$)"
                ]
              ],
              "steps": [
                "Convert subconductor $D_s$ and bundle spacing $d$ to the exact same unit (e.g., meters).",
                "Pick the formula for 2, 3, or 4 subconductors per phase to compute $\\text{GMR}_b$.",
                "Plug $\\text{GMR}_b$ in place of $\\text{GMR}$ inside $L = 2\\times 10^{-7}\\ln(\\text{GMD}/\\text{GMR}_b)$."
              ],
              "variations": [
                "**Bundle radius for capacitance ($r_b$):** Replace $D_s$ with the **actual outer radius $r$** of each subconductor (NEVER $0.7788r$!): $r_{b2} = \\sqrt{r\\,d}$, $r_{b3} = \\sqrt[3]{r\\,d^2}$, $r_{b4} = 1.09\\sqrt[4]{r\\,d^3}$.",
                "**Why utilities bundle EHV lines ($\\ge 230\\text{ kV}$):** Larger effective radius lowers inductance $X_L$, lowers surge impedance $Z_c$, raises capacitance/SIL, and cuts corona loss and radio interference!"
              ],
              "example": "A 2-bundle $60\\text{ Hz}$ horizontal line has $D_s = 0.014\\text{ m}$, bundle spacing $d = 0.45\\text{ m}$, and phase center spacings $10\\text{ m}, 10\\text{ m}, 20\\text{ m}$. Then $\\text{GMR}_{b2} = \\sqrt{0.014 \\times 0.45} \\approx 0.0794\\text{ m}$ and $\\text{GMD} = \\sqrt[3]{10\\times 10\\times 20} \\approx 12.599\\text{ m}$. Thus $L = 2\\times 10^{-7}\\ln(12.599/0.0794)(1{,}000) \\approx 1.013\\text{ mH/km}$ and $X_L \\approx 0.382\\,\\Omega/\\text{km}$.",
              "trap": "Inductance uses $D_s$ (GMR), whereas **capacitance** uses the true **outer radius $r$**—never use $0.7788r$ in a capacitance calculation!",
              "problem": "A 2-bundle, $60\\text{ Hz}$ horizontal line uses subconductors with $D_s = 0.014\\text{ m}$ spaced $d = 0.45\\text{ m}$ inside each bundle and phase-center spacings of $10\\text{ m}, 10\\text{ m}, 20\\text{ m}$. Find $\\text{GMR}_{b2}$, $L$ per km, and $X_L$ per km—and explain why bundling lowers both $X_L$ and corona loss.",
              "answer": "$\\text{GMR}_{b2} \\approx 0.0794\\text{ m}$, $L \\approx 1.013\\text{ mH/km}$, $X_L \\approx 0.382\\,\\Omega/\\text{km}$. Bundling raises effective conductor radius, lowering $\\ln(\\text{GMD}/\\text{GMR}_b)$ and reducing surface electric-field gradient.",
              "walkthrough": "$\\text{GMR}_{b2} = \\sqrt{0.014 \\times 0.45} = 0.07937\\text{ m}$ and $\\text{GMD} = \\sqrt[3]{10 \\times 10 \\times 20} = 12.599\\text{ m}$. $L = 2\\times 10^{-7}\\ln(12.599/0.07937)(1{,}000) = 1.013\\text{ mH/km}$ and $X_L = 377(1.013\\times 10^{-3}) \\approx 0.382\\,\\Omega/\\text{km}$."
            },
            {
              "label": "Line-to-Neutral Capacitance & Capacitive Reactance",
              "eq": "C_n = \\frac{2\\pi\\varepsilon_0}{\\ln(\\text{GMD}/r)}, \\quad X_C = \\frac{1}{2\\pi f C_n}",
              "vars": [
                [
                  "$C_n$",
                  "line-to-neutral capacitance per phase per meter (F/m; multiply by $1{,}000$ for F/km)"
                ],
                [
                  "$\\varepsilon_0$",
                  "permittivity of air/vacuum $= 8.854\\times 10^{-12}\\text{ F/m}$ ($2\\pi\\varepsilon_0 \\approx 5.563\\times 10^{-11}\\text{ F/m}$)"
                ],
                [
                  "$\\text{GMD}, r$",
                  "Geometric Mean Distance between phases and **actual outer radius** of conductor (same unit)"
                ],
                [
                  "$X_C$",
                  "shunt capacitive reactance ($\\Omega\\cdot\\text{m}$ or $\\Omega\\cdot\\text{km}$); notice longer lines have **smaller** total $X_C$!"
                ]
              ],
              "steps": [
                "Find $\\text{GMD}$ and actual outer radius $r = \\text{diameter}/2$ in matching units (do NOT multiply $r$ by $0.7788$!).",
                "Compute $C_n = (2\\pi \\times 8.854\\times 10^{-12}) / \\ln(\\text{GMD}/r)$ in F/m, then scale by $1{,}000$ (km) or $1{,}609.34$ (mile).",
                "Compute $X_C = 1 / (2\\pi f C_n)$—remembering that for a line of length $\\ell$, total $C_{\\text{tot}} = C_n \\ell$, so $X_{C,\\text{tot}} = X_{C,\\text{per km}} / \\ell$!"
              ],
              "variations": [
                "**Line-to-line capacitance (1-phase two wires):** $C_{ab} = \\frac{1}{2} C_n = \\frac{\\pi\\varepsilon_0}{\\ln(D/r)}$ (half of line-to-neutral because two $C_n$'s sit in series!).",
                "**Charging current per phase:** $I_c = \\omega C_n V_{LN} = 2\\pi f C_{\\text{tot}} (V_{LL}/\\sqrt{3})$."
              ],
              "example": "A 3-phase $60\\text{ Hz}$ line has $\\text{GMD} = 8.0\\text{ m}$ and outer radius $r = 0.016\\text{ m}$. Then $C_n = 2\\pi(8.854\\times 10^{-12})/\\ln(8.0/0.016) \\times 1{,}000 \\approx 8.952\\text{ nF/km} = 0.00895\\,\\mu\\text{F/km}$, and $X_C = 1/(2\\pi\\times 60 \\times 8.952\\times 10^{-9}) \\approx 296.3\\text{ k}\\Omega\\cdot\\text{km}$.",
              "trap": "Shunt capacitive reactance $X_C$ is **inversely** proportional to line length ($\\Omega\\cdot\\text{km}$ divided by km, NOT multiplied by km!).",
              "problem": "A 3-phase, $60\\text{ Hz}$ line has $\\text{GMD} = 8.0\\text{ m}$ and conductor outer radius $r = 0.016\\text{ m}$. Find line-to-neutral capacitance $C_n$ per km and capacitive reactance $X_C$ ($\\Omega\\cdot\\text{km}$)—and state whether total $X_C$ gets larger or smaller as line length doubles.",
              "answer": "$C_n \\approx 8.952\\text{ nF/km}$; $X_C \\approx 296.3\\text{ k}\\Omega\\cdot\\text{km}$. Doubling line length **halves** total shunt $X_C$.",
              "walkthrough": "Use actual outer radius $r$ (never $0.7788r$): $C_n = 2\\pi(8.854\\times 10^{-12})/\\ln(8.0/0.016)\\times 1{,}000 = 8.952\\text{ nF/km}$. $X_C = 1/(2\\pi(60)(8.952\\times 10^{-9})) = 296.3\\text{ k}\\Omega\\cdot\\text{km}$. Longer lines put more shunt capacitance in parallel, cutting $X_{C,\\text{tot}} = X_C/\\ell$."
            },
            {
              "label": "Corona Disruptive Critical Voltage (Peek's Formula)",
              "eq": "V_d = m_0\\,g_0\\,\\delta\\,r\\ln\\!\\left(\\frac{D}{r}\\right)",
              "vars": [
                [
                  "$V_d$",
                  "line-to-neutral RMS voltage at which surrounding air begins to ionize/glow (kV)"
                ],
                [
                  "$m_0$",
                  "surface irregularity factor (`1.0` smooth polished wire, `0.93–0.98` weathered, `0.80–0.87` stranded)"
                ],
                [
                  "$g_0$",
                  "breakdown strength of standard dry air $\\approx 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$ ($30\\text{ kV}_{\\text{peak}}/\\text{cm}$ at $25^\\circ\\text{C}$, $76\\text{ cmHg}$)"
                ],
                [
                  "$\\delta$",
                  "air density factor $\\delta = \\frac{3.92\\,b}{273 + T}$ ($b$ in cmHg, $T$ in $^\\circ\\text{C}$; `1.0` at standard air)"
                ],
                [
                  "$r, D$",
                  "conductor outer radius (cm) and phase spacing (cm)"
                ]
              ],
              "steps": [
                "Check units: Peek's standard $g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$ requires radius $r$ in **cm** (and $D/r$ dimensionless).",
                "Compute $V_d$ (line-to-neutral RMS kV) by multiplying $m_0\\,g_0\\,\\delta\\,r\\ln(D/r)$.",
                "Multiply $V_d$ by $\\sqrt{3}$ if the question asks for **line-to-line** disruptive critical voltage!"
              ],
              "variations": [
                "**Weather & altitude effect:** Hot humid weather or high mountain altitude lowers air density $\\delta$ (and rain drops $m_0$), making corona start at a **lower** voltage and increasing corona power loss ($P_c \\propto (f + 25)(V - V_d)^2$).",
                "**How engineers stop corona:** Increase effective radius $r$ using **hollow conductors**, **ACSR**, or **bundled conductors**, or increase spacing $D$."
              ],
              "example": "A stranded line has $m_0 = 0.85$, $g_0 = 21.1\\text{ kV/cm}$, $\\delta = 0.96$, $r = 1.2\\text{ cm}$, and $D = 300\\text{ cm}$. Phase critical voltage is $V_d = (0.85)(21.1)(0.96)(1.2)\\ln(300/1.2) \\approx 114.08\\text{ kV}$ line-to-neutral, or $\\sqrt{3}(114.08) \\approx 197.6\\text{ kV}$ line-to-line.",
              "trap": "Peek's formula outputs **line-to-neutral RMS kV**—remember to multiply by $\\sqrt{3}$ when comparing against rated 3-phase line-to-line voltage!",
              "problem": "A stranded overhead line has $m_0 = 0.85$, $g_0 = 21.1\\text{ kV}_{\\text{rms}}/\\text{cm}$, $\\delta = 0.96$, $r = 1.2\\text{ cm}$, and spacing $D = 300\\text{ cm}$. Find its disruptive critical voltage $V_d$ (line-to-neutral and line-to-line), and state how high mountain altitude or rain affects corona onset.",
              "answer": "$V_{d,\\text{LN}} \\approx 114.1\\text{ kV}$, $V_{d,\\text{LL}} \\approx 197.6\\text{ kV}$. High altitude lowers air density $\\delta$ and rain lowers $m_0$, **lowering $V_d$** so corona starts earlier and causes higher loss.",
              "walkthrough": "$V_{d,\\text{LN}} = (0.85)(21.1)(0.96)(1.2)\\ln(300/1.2) = 114.08\\text{ kV}$; multiply by $\\sqrt{3}$ for line-to-line: $197.6\\text{ kV}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Overhead Line Conductors, Strand Counts & Physical Effects",
          "headers": [
            "Concept / Hardware",
            "Core Board Exam Fact",
            "Why It Matters on the Grid"
          ],
          "rows": [
            [
              "**ACSR Conductor**",
              "Aluminum Conductor Steel-Reinforced; common strand counts: **7, 19, 37, 61, 91** ($3n^2+3n+1$)",
              "Steel core carries high tensile sag load while outer aluminum carries AC current cleanly."
            ],
            [
              "**Skin Effect**",
              "AC current crowds near the wire surface; proportional to $d^2$ and $f$ (zero in DC)",
              "Raises $R_{\\text{AC}} > R_{\\text{DC}}$; makes steel-core ACSR practical because the center carries little current."
            ],
            [
              "**Proximity Effect**",
              "Magnetic fields of nearby wires push currents to opposite or facing sides",
              "Further increases $R_{\\text{AC}}$ in closely spaced cables and busbars."
            ],
            [
              "**Transposition**",
              "Swapping the 3 phase positions every $1/3$ of the line length",
              "Equalizes $L$ and $C$ across all three phases and cuts telephone/radio interference."
            ],
            [
              "**Voltage Classes**",
              "Generating: `11–25 kV`; HV: `69–230 kV`; EHV: `345–765 kV`; **UHV: `1,000 kV+`**",
              "Higher voltage cuts current $I = P/(\\sqrt{3}V)$ and slashes $I^2R$ line losses by $1/V^2$."
            ]
          ],
          "note": "Watch for invalid strand-count traps in Excel ETDS drills: `36` is NOT a valid hexagonal ACSR strand count—the formula $3n(n+1)+1$ gives `1, 7, 19, 37, 61, 91`!",
          "problem": "Why is `36` NOT a valid concentric hexagonal ACSR strand count, and what two benefits does transposing an unsymmetrical 3-phase line provide?",
          "answer": "Hexagonal stranding follows $3n(n+1)+1$, producing **odd** counts (`7, 19, 37, 61, 91`—never `36`). Transposition **equalizes per-phase $L$ and $C$** across all three phases and **reduces inductive interference** on nearby communication lines.",
          "walkthrough": "Every hexagonal layer adds $6k$ wires around 1 single center strand, so the total must be $1 + 6(1+2+\\dots+n) = 3n^2+3n+1$. Swapping conductor positions every $1/3$ span balances phase impedances over the full line."
        }
      ]
    },
    {
      "id": "etds-models-stability",
      "heading": "2. Line Models (Short, Medium, Long), Regulation, SIL & Power-Angle Stability",
      "lead": "Depending on line length, engineers choose a simple series wire, a lumped Pi/T circuit, or full traveling-wave equations—all unified by one $2\\times 2$ $ABCD$ framework.",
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
              "**Short Line** ($< 80\\text{ km}$ / $< 50\\text{ mi}$)",
              "Neglected ($Y = 0$)",
              "$A = D = 1$",
              "$B = Z,\\; C = 0$"
            ],
            [
              "**Medium: Nominal-$\\pi$** ($80\\text{–}250\\text{ km}$)",
              "Lumped $Y/2$ at each end",
              "$A = D = 1 + \\frac{YZ}{2}$",
              "$B = Z,\\; C = Y(1 + \\frac{YZ}{4})$"
            ],
            [
              "**Medium: Nominal-$T$** ($80\\text{–}250\\text{ km}$)",
              "Lumped $Y$ at midpoint",
              "$A = D = 1 + \\frac{YZ}{2}$",
              "$B = Z(1 + \\frac{YZ}{4}),\\; C = Y$"
            ],
            [
              "**Long Line** ($> 250\\text{ km}$ / $> 150\\text{ mi}$)",
              "Uniformly distributed",
              "$A = D = \\cosh(\\gamma \\ell)$",
              "$B = Z_c\\sinh(\\gamma\\ell),\\; C = \\frac{\\sinh(\\gamma\\ell)}{Z_c}$"
            ]
          ],
          "vars": [
            [
              "$Z = R + j X_L$",
              "total series impedance per phase ($\\Omega$)"
            ],
            [
              "$Y = j \\omega C$",
              "total shunt charging admittance per phase (S); $Y/2$ sits at each end in Nominal-$\\pi$"
            ],
            [
              "$\\gamma = \\sqrt{zy},\\; Z_c = \\sqrt{z/y}$",
              "propagation constant per km and characteristic (surge) impedance ($\\Omega$)"
            ]
          ],
          "note": "Every passive, symmetrical line satisfies **$A = D$** and **$AD - BC = 1$**—use $AD - BC = 1$ as a fast sanity check on any board exam ABCD problem!",
          "problem": "How do short ($<80\\text{ km}$), medium ($80\\text{–}250\\text{ km}$), and long ($>250\\text{ km}$) transmission lines differ in modeling shunt capacitance $Y$, and what exact determinant identity must every passive two-port ABCD line obey?",
          "answer": "Short: $Y$ neglected ($A=D=1, B=Z, C=0$); Medium: $Y$ lumped (Nominal-$\\pi$ splits $Y/2$ at each end; Nominal-$T$ puts $Y$ at midpoint); Long: $Y$ uniformly distributed ($\\cosh/\\sinh$). Every passive line satisfies **$AD - BC = 1$** (and $A = D$ if symmetrical).",
          "walkthrough": "As line length increases, shunt charging current can no longer be ignored. Checking $AD - BC = 1$ verifies algebraic consistency on any two-port ABCD calculation."
        },
        {
          "type": "concept",
          "title": "ABCD Equations, Voltage Regulation, SIL & Power-Angle Stability",
          "body": "Sending-end and receiving-end voltages behave like two gears linked by an elastic shaft (an analogy for the line reactance $X$): the twist angle $\\delta$ between $E_S$ and $E_R$ pushes real power forward, up to a breaking limit at $\\delta = 90^\\circ$.",
          "formulas": [
            {
              "label": "Generalized Two-Port ABCD Line Equations",
              "eq": "\\begin{aligned}V_S &= A V_R + B I_R, \\quad I_S = C V_R + D I_R \\\\A D - B C &= 1 \\;\\;(\\text{and } A = D \\text{ for symmetrical lines})\\end{aligned}",
              "vars": [
                [
                  "$V_S, I_S$",
                  "sending-end **phase** (line-to-neutral) voltage phasor (V) and line current phasor (A)"
                ],
                [
                  "$V_R, I_R$",
                  "receiving-end **phase** voltage phasor (V, usually chosen at $0^\\circ$) and load current phasor (A)"
                ],
                [
                  "$A, D$",
                  "dimensionless voltage/current ratios (complex numbers near $1\\angle 0^\\circ$)"
                ],
                [
                  "$B, C$",
                  "series transfer impedance ($\\Omega$) and shunt transfer admittance (S)"
                ]
              ],
              "steps": [
                "Convert 3-phase line-to-line voltage to **line-to-neutral phase voltage** ($V_{RN} = V_{LL}/\\sqrt{3}\\angle 0^\\circ$).",
                "Find load current $I_R = P / (\\sqrt{3} V_{LL}\\,\\text{PF})$ at angle $-\\cos^{-1}(\\text{PF})$ for lagging load (or $+\\cos^{-1}(\\text{PF})$ for leading).",
                "Plug $V_R$ and $I_R$ into $V_S = A V_R + B I_R$ and $I_S = C V_R + D I_R$, then multiply $|V_S|$ by $\\sqrt{3}$ to get sending line-to-line voltage."
              ],
              "variations": [
                "**Reverse direction (given $V_S, I_S$, find $V_R, I_R$):** Invert using $AD - BC = 1$: $V_R = D V_S - B I_S$ and $I_R = -C V_S + A I_S$!",
                "**Short line shortcut ($A=1, B=Z, C=0, D=1$):** Simply $V_{SN} = V_{RN} + I_R Z$ and $I_S = I_R$."
              ],
              "example": "A Nominal-$\\pi$ medium line has $Z = 10 + j40\\,\\Omega$ and $Y = j0.0004\\text{ S}$. Then $A = D = 1 + \\frac{1}{2}(j0.0004)(10 + j40) = 1 + (-0.008 + j0.002) = 0.992 + j0.002$, $B = 10 + j40\\,\\Omega$, and $C = j0.0004(1 - 0.004 + j0.001)$. Verify $AD - BC = 1.000$ exactly!",
              "trap": "Always use **phase (line-to-neutral)** voltage inside $V_S = A V_R + B I_R$—mixing line-to-line voltage with per-phase $I_R Z$ makes the drop $\\sqrt{3}$ times too small!",
              "problem": "A Nominal-$\\pi$ medium line has total per-phase $Z = 10 + j40\\,\\Omega$ and $Y = j0.0004\\text{ S}$. Compute its $A$ and $B$ constants and verify $A = D$.",
              "answer": "$A = D = 0.992 + j0.002$; $B = 10 + j40\\,\\Omega$.",
              "walkthrough": "$A = D = 1 + YZ/2 = 1 + \\frac{1}{2}(j0.0004)(10 + j40) = 1 + (-0.008 + j0.002) = 0.992 + j0.002$; $B = Z = 10 + j40\\,\\Omega$."
            },
            {
              "label": "Percent Voltage Regulation & Ferranti Effect",
              "eq": "\\%VR = \\frac{|V_S / A| - |V_R|}{|V_R|} \\times 100\\%",
              "vars": [
                [
                  "$\\%VR$",
                  "percent voltage rise when full load is suddenly thrown off while $|V_S|$ stays fixed"
                ],
                [
                  "$|V_S / A|$",
                  "no-load receiving-end voltage $|V_{R,\\text{NL}}|$ (equals $|V_S|$ for a short line where $A = 1$)"
                ],
                [
                  "$|V_R|$",
                  "full-load receiving-end voltage magnitude (use both L-N or both L-L consistently)"
                ]
              ],
              "steps": [
                "Find full-load receiving voltage $|V_R|$ and sending voltage $|V_S|$ (plus $|A|$ for medium/long lines).",
                "Compute no-load receiving voltage $|V_{R,\\text{NL}}| = |V_S / A|$ (for a short line, $A = 1$, so $|V_{R,\\text{NL}}| = |V_S|$).",
                "Subtract $|V_R|$, divide by $|V_R|$, and multiply by $100\\%$."
              ],
              "variations": [
                "**Negative %VR (leading power factor):** Heavy capacitive loads can push $|V_R| > |V_S/A|$, giving a **negative** voltage regulation.",
                "**Ferranti Effect (no-load / light-load rise):** On a medium or long open-ended line, $|A| = |\\cos(\\beta\\ell)| < 1$, so $|V_{R,\\text{NL}}| = |V_S/A| > |V_S|$—receiving voltage rises HIGHER than sending voltage due to charging current through line inductance!"
              ],
              "example": "Short line ($A=1$): $|V_S| = 14.3\\text{ kV}$, $|V_R| = 13.2\\text{ kV} \\implies \\%VR = (14.3 - 13.2)/13.2 \\times 100\\% = 8.33\\%$. Medium line at no load ($|A| = 0.96$, $|V_S| = 230\\text{ kV}$): $|V_{R,\\text{NL}}| = 230/0.96 = 239.58\\text{ kV}$ (Ferranti rise of $+9.58\\text{ kV}$!).",
              "trap": "For a medium/long line, dividing $|V_S|$ by $|A|$ is the exact textbook definition of no-load voltage—forgetting $/|A|$ misses the Ferranti boost!",
              "problem": "A medium transmission line with $|A| = 0.96$ is energized at $|V_S| = 230\\text{ kV}$ with the receiving end open-circuited (no load). Find the no-load receiving voltage $|V_{R,\\text{NL}}|$ and name the physical effect responsible.",
              "answer": "$|V_{R,\\text{NL}}| \\approx \\mathbf{239.58\\text{ kV}}$ ($+9.58\\text{ kV}$ rise above sending voltage) — the **Ferranti effect**.",
              "walkthrough": "At no load ($I_R = 0$), $V_S = A V_{R,\\text{NL}} \\implies |V_{R,\\text{NL}}| = 230/0.96 = 239.58\\text{ kV}$. Leading shunt charging current flowing through series line inductance lifts receiving voltage above sending voltage."
            },
            {
              "label": "Nominal-Pi Medium Line Currents, Loss & Efficiency",
              "eq": "\\begin{aligned}I_Z &= I_R + V_{RN}\\frac{Y}{2}, \\quad V_{SN} = V_{RN} + I_Z Z \\\\P_{\\text{loss}} &= 3|I_Z|^2 R, \\quad \\eta = \\frac{P_R}{P_R + P_{\\text{loss}}}\\end{aligned}",
              "vars": [
                [
                  "$I_Z$",
                  "current flowing through the middle series impedance branch $Z = R + j X_L$ (A)"
                ],
                [
                  "$V_{RN}(Y/2)$",
                  "receiving-end shunt capacitor charging current $I_{C2}$ leading $V_{RN}$ by $+90^\\circ$ (A)"
                ],
                [
                  "$P_{\\text{loss}}, \\eta$",
                  "total 3-phase line copper loss (W) and transmission efficiency (%)"
                ]
              ],
              "steps": [
                "Compute $V_{RN} = V_{LL}/\\sqrt{3}\\angle 0^\\circ$ and load current $I_R$ at angle $-\\theta$ (for lagging PF).",
                "Compute receiving-end charging current $I_{C2} = V_{RN}(Y/2)$ (pure $+j$ angle $+90^\\circ$), then add phasors: $I_Z = I_R + I_{C2}$.",
                "Find $V_{SN} = V_{RN} + I_Z Z$, line loss $P_{\\text{loss}} = 3|I_Z|^2 R$, and efficiency $\\eta = P_R / (P_R + P_{\\text{loss}})$."
              ],
              "variations": [
                "**Sending-end current $I_S$:** Don't forget the sending-end capacitor branch: $I_S = I_Z + V_{SN}(Y/2)$.",
                "**Why efficiency improves with charging current:** At lagging load, $+j$ charging current $I_{C2}$ partially cancels $-j$ inductive load current, slightly reducing $|I_Z|$ and $3|I_Z|^2 R$ loss!"
              ],
              "example": "A 3-phase $230\\text{ kV}$ Nominal-$\\pi$ line delivers $40\\text{ MW}$ at $0.8\\text{ lag}$ with $Z = 12 + j50\\,\\Omega$ and $Y = j3.0\\times 10^{-4}\\text{ S}$. Here $V_{RN} = 132{,}791\\angle 0^\\circ\\text{ V}$, $I_R = 125.51\\angle -36.87^\\circ\\text{ A}$, and $I_{C2} = 132{,}791(j1.5\\times 10^{-4}) = j19.92\\text{ A}$. Adding gives $|I_Z| = 114.67\\text{ A}$, $V_{S,LL} = 237.00\\text{ kV}$, $P_{\\text{loss}} = 3(114.67)^2(12) = 0.473\\text{ MW}$, and $\\eta = 40/40.473 = 98.83\\%$.",
              "trap": "Use $|I_Z|$ (series-branch current), NOT $|I_R|$ or $|I_S|$, inside $P_{\\text{loss}} = 3|I_Z|^2 R$ for a Nominal-$\\pi$ circuit!",
              "problem": "A $230\\text{ kV}$ Nominal-$\\pi$ line ($Z = 12 + j50\\,\\Omega$, $Y = j3.0\\times 10^{-4}\\text{ S}$) delivers $40\\text{ MW}$ at $0.80$ lagging PF. Calculate series-branch current $|I_Z|$, 3-phase line loss, and transmission efficiency—and explain why $|I_Z|$ is smaller than load current $|I_R|$.",
              "answer": "$|I_Z| \\approx 114.67\\text{ A}$ (vs. $|I_R| = 125.51\\text{ A}$), $P_{\\text{loss}} = 0.473\\text{ MW}$, $\\eta = 98.83\\%$. Leading charging current $I_{C2}$ partially cancels lagging load reactive current.",
              "walkthrough": "$V_{RN} = 132{,}791\\text{ V}$, $I_R = 125.51\\angle -36.87^\\circ\\text{ A}$, $I_{C2} = V_{RN}(Y/2) = +j19.92\\text{ A}$. Adding phasors reduces net reactive current, giving $|I_Z| = 114.67\\text{ A}$, $P_{\\text{loss}} = 3(114.67)^2(12) = 0.473\\text{ MW}$, and $\\eta = 40/40.473 = 98.83\\%$."
            },
            {
              "label": "Surge (Characteristic) Impedance & Surge Impedance Loading (SIL)",
              "eq": "Z_c = \\sqrt{\\frac{L}{C}}, \\quad \\text{SIL} = \\frac{V_{LL,\\text{rated}}^2}{Z_c}",
              "vars": [
                [
                  "$Z_c$",
                  "surge (natural) impedance of a lossless line ($\\Omega$; overhead lines $\\approx 250\\text{–}400\\,\\Omega$, typical textbook range $400\\text{–}600\\,\\Omega$; cables $\\approx 40\\text{–}60\\,\\Omega$)"
                ],
                [
                  "$L, C$",
                  "line inductance per km (H/km) and capacitance per km (F/km)"
                ],
                [
                  "$\\text{SIL}$",
                  "Surge Impedance Loading (MW when $V_{LL}$ is in kV): the exact load where reactive power absorbed by $X_L$ equals reactive power generated by $C$!"
                ],
                [
                  "$V_{LL,\\text{rated}}$",
                  "rated 3-phase line-to-line voltage (kV)"
                ]
              ],
              "steps": [
                "Convert $L$ to H/km and $C$ to F/km, then take $Z_c = \\sqrt{L/C}$ (in Ohms).",
                "Square rated line-to-line voltage in **kV** and divide by $Z_c$ in Ohms to get **SIL directly in MW** ($\\text{kV}^2/\\Omega = \\text{MW}$!)."
              ],
              "variations": [
                "**Flat voltage profile:** When a lossless line carries exactly $P = \\text{SIL}$, $|V_S| = |V_R|$ along the entire line!",
                "**Heavy vs. light loading:** Load $> \\text{SIL}$ absorbs net VARs (voltage sags, needs shunt capacitors); load $< \\text{SIL}$ generates excess VARs (voltage rises, needs shunt reactors)."
              ],
              "example": "A $230\\text{ kV}$ overhead line has $L = 1.0\\text{ mH/km}$ and $C = 0.011\\,\\mu\\text{F/km}$. Then $Z_c = \\sqrt{1.0\\times 10^{-3} / 1.1\\times 10^{-8}} \\approx 301.5\\,\\Omega$, and $\\text{SIL} = 230^2 / 301.5 \\approx 175.4\\text{ MW}$.",
              "trap": "Never plug $V_{LN}$ into $V^2/Z_c$ for 3-phase SIL—the factor of 3 cancels out only when you use **line-to-line** voltage $V_{LL}^2/Z_c$!",
              "problem": "A lossless $230\\text{ kV}$ overhead line has $L = 1.0\\text{ mH/km}$ and $C = 0.011\\,\\mu\\text{F/km}$. Find its surge impedance $Z_c$ and Surge Impedance Loading ($\\text{SIL}$)—and state what happens to receiving voltage when load exceeds $\\text{SIL}$ vs. falls below $\\text{SIL}$.",
              "answer": "$Z_c \\approx 301.5\\,\\Omega$, $\\text{SIL} \\approx 175.4\\text{ MW}$. Load $> \\text{SIL}$ causes **voltage sag** (net VAR absorption); load $< \\text{SIL}$ causes **voltage rise** (net VAR generation).",
              "walkthrough": "$Z_c = \\sqrt{1.0\\times 10^{-3}/1.1\\times 10^{-8}} \\approx 301.5\\,\\Omega$ and $\\text{SIL} = 230^2/301.5 \\approx 175.4\\text{ MW}$. At $P = \\text{SIL}$, line inductive VARs ($I^2 X_L$) balance capacitive VARs ($V^2/X_C$) for a flat voltage profile."
            },
            {
              "label": "Lossless Power-Angle Equation & Steady-State Stability Limit",
              "eq": "P = \\frac{E_S E_R}{X}\\sin\\delta, \\quad P_{\\max} = \\frac{E_S E_R}{X} \\;(\\delta = 90^\\circ)",
              "vars": [
                [
                  "$P, P_{\\max}$",
                  "3-phase real power transferred and theoretical steady-state stability ceiling (MW if $E_S, E_R$ are L-L kV and $X$ is in $\\Omega$)"
                ],
                [
                  "$E_S, E_R$",
                  "sending-end and receiving-end line-to-line voltage magnitudes (kV)"
                ],
                [
                  "$X$",
                  "total series inductive reactance per phase between the two ends ($\\Omega$)"
                ],
                [
                  "$\\delta$",
                  "power (torque/load) angle between $E_S$ and $E_R$: **practical safe operating range is $30^\\circ\\text{–}45^\\circ$**; theoretical peak is $90^\\circ$"
                ]
              ],
              "steps": [
                "Use line-to-line voltages $E_S, E_R$ in **kV** and total per-phase reactance $X$ in Ohms to get 3-phase $P_{\\max} = E_S E_R / X$ directly in MW.",
                "Multiply by $\\sin\\delta$ for any operating angle $\\delta$ (or solve $\\delta = \\sin^{-1}(P / P_{\\max})$)."
              ],
              "variations": [
                "**Why utilities keep $\\delta \\approx 30^\\circ\\text{–}45^\\circ$:** Staying near $30^\\circ$ leaves a **2-to-1 stability margin** ($\\sin 30^\\circ = 0.5$) so a sudden fault or line trip does not push the generator past $90^\\circ$ into out-of-step collapse!",
                "**Raising $P_{\\max}$:** Raise line voltage $V$ ($P_{\\max} \\propto V^2$), add parallel lines, or install **series capacitors** to lower net $X$!"
              ],
              "example": "A lossless $230\\text{ kV}$ link ($E_S = E_R = 230\\text{ kV}$) has total reactance $X = 60\\,\\Omega$. Steady-state stability limit is $P_{\\max} = (230)(230)/60 \\approx 881.67\\text{ MW}$ (at $\\delta = 90^\\circ$). At a safe operating angle $\\delta = 30^\\circ$, power transferred is $P = 881.67\\sin 30^\\circ = 440.83\\text{ MW}$.",
              "trap": "Do not confuse the **theoretical** stability limit ($\\delta = 90^\\circ$) with the **practical steady-state operating range** ($30^\\circ\\text{–}45^\\circ$)!",
              "problem": "A lossless $230\\text{ kV}$ link ($E_S = E_R = 230\\text{ kV}$, $X = 60\\,\\Omega$) transfers power across an AC corridor. Find its steady-state stability limit $P_{\\max}$ and its power transfer at a practical operating angle $\\delta = 30^\\circ$—and name two ways to raise $P_{\\max}$.",
              "answer": "$P_{\\max} = 881.67\\text{ MW}$ ($\\delta = 90^\\circ$); $P(30^\\circ) = 440.83\\text{ MW}$. Raise $P_{\\max}$ by **raising system voltage**, adding **parallel lines**, or inserting **series capacitors** to cut $X$.",
              "walkthrough": "$P_{\\max} = E_S E_R/X = 230^2/60 = 881.67\\text{ MW}$; at $30^\\circ$, $881.67\\sin 30^\\circ = 440.83\\text{ MW}$. Operating near $30^\\circ\\text{–}45^\\circ$ preserves transient margin before the $90^\\circ$ peak."
            },
            {
              "label": "Maximum Power Delivery with Line Resistance ($R \\neq 0$)",
              "eq": "P_{\\max} = \\frac{|V_S||V_R|}{|Z|} - \\frac{|V_R|^2}{|Z|}\\cos\\theta_Z",
              "vars": [
                [
                  "$P_{\\max}$",
                  "maximum 3-phase power deliverable to the receiving end when $R$ is not ignored (MW if voltages are L-L kV)"
                ],
                [
                  "$|V_S|, |V_R|$",
                  "sending-end and receiving-end line-to-line voltage magnitudes (kV)"
                ],
                [
                  "$|Z|, \\theta_Z$",
                  "magnitude $\\sqrt{R^2 + X^2}$ ($\\Omega$) and impedance angle $\\tan^{-1}(X/R)$ of the short line"
                ]
              ],
              "steps": [
                "Convert $Z = R + j X$ into polar form $|Z|\\angle\\theta_Z$.",
                "Compute the first term $|V_S||V_R|/|Z|$ (in MW if voltages are in kV).",
                "Subtract $(|V_R|^2/|Z|)\\cos\\theta_Z$ (notice when $R = 0$, $\\theta_Z = 90^\\circ$, $\\cos 90^\\circ = 0$, and this reduces back to $V_S V_R/X$!)."
              ],
              "variations": [
                "**Angle where $P_{\\max}$ occurs:** Maximum receiving power occurs at load angle $\\delta = \\theta_Z$ (less than $90^\\circ$ whenever $R > 0$).",
                "**Single-phase check:** For a 1-phase line, simply use phase voltages directly (result in W if V, or MW if kV)."
              ],
              "example": "A 3-phase short line has $|V_S| = 33\\text{ kV}$, $|V_R| = 31.2\\text{ kV}$, and $Z = 10 + j20\\,\\Omega = 22.36\\angle 63.43^\\circ\\,\\Omega$. Then $P_{\\max} = (33)(31.2)/22.36 - (31.2^2/22.36)\\cos 63.43^\\circ = 46.05 - 19.47 \\approx 26.58\\text{ MW}$.",
              "trap": "If a short-line max-power problem explicitly gives BOTH $R$ and $X_L$, do NOT drop $R$—you must subtract the $(|V_R|^2/|Z|)\\cos\\theta_Z$ term!",
              "problem": "A 3-phase short line has $|V_S| = 33\\text{ kV}$, $|V_R| = 31.2\\text{ kV}$, and series impedance $Z = 10 + j20\\,\\Omega$. Calculate maximum deliverable receiving-end real power $P_{\\max}$ including line resistance.",
              "answer": "**$26.58\\text{ MW}$** (occurring at $\\delta = \\theta_Z = 63.43^\\circ$).",
              "walkthrough": "$|Z| = \\sqrt{10^2 + 20^2} = 22.36\\,\\Omega$ and $\\theta_Z = \\tan^{-1}(20/10) = 63.43^\\circ$. $P_{\\max} = (33)(31.2)/22.36 - (31.2^2/22.36)\\cos 63.43^\\circ = 46.05 - 19.47 = 26.58\\text{ MW}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Power System Analysis: Power Flow (Y-Bus & Bus Types), Economic Dispatch & Equal-Area Stability",
          "body": "Beyond single-line models, network-wide Power System Analysis solves steady-state bus voltages (power flow), allocates generation at minimum fuel cost (economic dispatch), and tests whether generators stay synchronized after a fault (transient stability):",
          "formulas": [
            {
              "label": "Bus Admittance Matrix ($\\mathbf{Y}_{\\text{bus}}$) & Power-Flow Bus Types",
              "eq": "\\begin{aligned}Y_{ii} &= y_{i0} + \\sum_{j \\neq i} y_{ij}, \\quad Y_{ij} = -y_{ij} \\;\\;(i \\neq j) \\\\\\text{Slack: }(|V|,\\delta)\\;\\text{known};\\;&\\text{PV: }(P,|V|)\\;\\text{known};\\;\\text{PQ: }(P,Q)\\;\\text{known}\\end{aligned}",
              "vars": [
                [
                  "$Y_{ii}, Y_{ij}$",
                  "diagonal self-admittance (sum of all admittances touching bus $i$) and off-diagonal mutual admittance (**negative** of line admittance between buses $i$ and $j$)"
                ],
                [
                  "$\\text{Slack (Swing) Bus}$",
                  "reference bus ($|V|, \\delta$ fixed, typically $1.0\\angle 0^\\circ\\text{ pu}$) whose $P$ and $Q$ are solved last so it absorbs unknown network losses"
                ],
                [
                  "$\\text{PV (Generator) Bus}$",
                  "voltage-controlled bus where active power $P$ and voltage magnitude $|V|$ are specified; solver finds $Q$ and angle $\\delta$"
                ],
                [
                  "$\\text{PQ (Load) Bus}$",
                  "load bus (most grid buses) where $P$ and $Q$ are specified; solver finds $|V|$ and $\\delta$"
                ]
              ],
              "steps": [
                "Convert every line impedance $z_{ij}$ to admittance $y_{ij} = 1/z_{ij}$.",
                "Form each diagonal entry $Y_{ii}$ by summing all admittances connected to bus $i$ (including any shunt to ground $y_{i0}$); set each off-diagonal $Y_{ij} = -y_{ij}$ ($0$ if no direct line exists—so $\\mathbf{Y}_{\\text{bus}}$ is **sparse**!).",
                "Check bus classifications before running Gauss–Seidel or Newton–Raphson: a network needs **one Slack bus** (to balance losses and set the $0^\\circ$ angle reference); PV buses switch to PQ if their reactive output hits $Q_{\\min}$ or $Q_{\\max}$."
              ],
              "variations": [
                "**Newton–Raphson vs. Gauss–Seidel:** Newton–Raphson has **quadratic convergence** (few iterations, independent of grid size, preferred for large grids); Gauss–Seidel is simpler per step but converges linearly and takes more iterations as bus count grows.",
                "**Fast Decoupled Power Flow (FDPF):** Exploits high HV $X/R$ ratio to decouple active power vs. angle ($\\Delta P\\text{–}\\Delta\\delta$) and reactive power vs. voltage magnitude ($\\Delta Q\\text{–}\\Delta |V|$)."
              ],
              "example": "Two buses connect via a lossless line $z_{12} = j0.20\\text{ pu}$ ($y_{12} = -j5.0\\text{ pu}$) with no shunts: $Y_{11} = Y_{22} = -j5.0\\text{ pu}$ and $Y_{12} = Y_{21} = +j5.0\\text{ pu}$. Adding a shunt capacitor $y_{20} = +j0.5\\text{ pu}$ at Bus 2 changes only $Y_{22}$ to $-j4.5\\text{ pu}$.",
              "trap": "Off-diagonal entries of $\\mathbf{Y}_{\\text{bus}}$ carry a **minus sign** ($Y_{ij} = -y_{ij}$)—and remember an inductive line ($+jX$) has **negative** admittance ($-jB$), making $Y_{ij} = +jB$!",
              "problem": "Two buses are linked by a series line of impedance $z_{12} = j0.20\\text{ pu}$, with a shunt capacitor $y_{20} = +j0.5\\text{ pu}$ at Bus 2. Construct the $2\\times 2$ $\\mathbf{Y}_{\\text{bus}}$ matrix, and state what two quantities are **specified** vs. **unknown** at a PV (generator) bus and why a Slack bus is mandatory.",
              "answer": "$\\mathbf{Y}_{\\text{bus}} = \\begin{bmatrix}-j5.0 & +j5.0\\\\ +j5.0 & -j4.5\\end{bmatrix}\\text{ pu}$. At a **PV bus**, $(P, |V|)$ are specified and $(Q, \\delta)$ are solved. A **Slack bus** sets the angle reference and supplies unknown transmission losses.",
              "walkthrough": "Line admittance is $y_{12} = 1/(j0.20) = -j5.0\\text{ pu}$. Diagonal $Y_{11} = -j5.0$, $Y_{22} = -j5.0 + j0.5 = -j4.5$, and off-diagonals $Y_{12} = Y_{21} = -(-j5.0) = +j5.0$. Because total $I^2R$ line losses are unknown before bus voltages are solved, at least one Slack bus must float its $P$ and $Q$."
            },
            {
              "label": "Economic Dispatch (Equal Incremental Cost $\\lambda$ & Penalty Factor)",
              "eq": "\\begin{aligned}\\frac{dC_1}{dP_1} &= \\frac{dC_2}{dP_2} = \\lambda \\;\\;(\\text{lossless}) \\\\L_i\\frac{dC_i}{dP_i} &= \\lambda, \\quad L_i = \\frac{1}{1 - \\partial P_L / \\partial P_i} \\;\\;(\\text{with losses})\\end{aligned}",
              "vars": [
                [
                  "$dC_i/dP_i$",
                  "incremental fuel cost (IC) of generator $i$ (₱/MWh or $\\text{\\$/MWh}$)—derivative of quadratic cost curve $C_i(P_i)$"
                ],
                [
                  "$\\lambda$",
                  "system incremental cost (shadow price of supplying the next $1\\text{ MW}$ of demand)"
                ],
                [
                  "$L_i$",
                  "penalty factor of unit $i$ ($L_i > 1$ when increasing $P_i$ increases transmission loss $P_L$)"
                ]
              ],
              "steps": [
                "Differentiate each unit's cost curve $C_i(P_i)$ with respect to $P_i$ to get linear incremental cost $\\text{IC}_i = a_i P_i + b_i$.",
                "Equate $\\text{IC}_1 = \\text{IC}_2 = \\lambda$ (lossless) and solve alongside total demand $P_1 + P_2 = P_{\\text{load}}$.",
                "Check generator limits ($P_{\\min} \\le P_i \\le P_{\\max}$): if a unit hits its limit, clamp it there and dispatch the remaining load across the other unconstrained units."
              ],
              "variations": [
                "**With transmission losses:** A distant plant with higher incremental loss ($\\partial P_L/\\partial P_i > 0$) has penalty factor $L_i > 1$, so it is dispatched at a **lower** local $dC_i/dP_i$ than a plant next to the load.",
                "**Unit commitment vs. economic dispatch:** **Unit commitment** decides which generators are ON/OFF over hours/days (discrete); **economic dispatch** splits MW among already-online units to minimize fuel cost."
              ],
              "example": "Two units have $\\text{IC}_1 = 0.04 P_1 + 20$ and $\\text{IC}_2 = 0.06 P_2 + 16\\text{ \\$/MWh}$ serving $250\\text{ MW}$ (lossless). Setting $0.04 P_1 + 20 = 0.06(250 - P_1) + 16$ gives $0.10 P_1 = 11 \\implies P_1 = 110\\text{ MW}$, $P_2 = 140\\text{ MW}$, and $\\lambda = 24.4\\text{ \\$/MWh}$.",
              "trap": "Always check min/max MW limits after solving $\\text{IC}_1 = \\text{IC}_2$—and if transmission loss $\\partial P_L/\\partial P_i$ is given, multiply $\\text{IC}_i$ by $L_i = 1/(1 - \\partial P_L/\\partial P_i)$ (not divide!).",
              "problem": "Two online thermal units supply a $250\\text{ MW}$ load (losses neglected) with incremental costs $\\text{IC}_1 = 0.04 P_1 + 20$ and $\\text{IC}_2 = 0.06 P_2 + 16\\text{ \\$/MWh}$ (both unconstrained). Find the optimal dispatch $P_1, P_2$ and system $\\lambda$—and state how a positive incremental transmission loss ($\\partial P_L/\\partial P_1 = 0.20$) shifts $P_1$.",
              "answer": "Lossless: **$P_1 = 110\\text{ MW}$**, **$P_2 = 140\\text{ MW}$**, **$\\lambda = 24.40\\text{ \\$/MWh}$**. With $\\partial P_L/\\partial P_1 = 0.20$, Unit 1's penalty factor rises to $L_1 = 1.25$, **decreasing $P_1$** and shifting load to Unit 2.",
              "walkthrough": "Set $0.04 P_1 + 20 = 0.06 P_2 + 16$ with $P_2 = 250 - P_1$: $0.04 P_1 + 20 = 31 - 0.06 P_1 \\implies 0.10 P_1 = 11 \\implies P_1 = 110\\text{ MW}$, $P_2 = 140\\text{ MW}$, $\\lambda = 0.04(110)+20 = 24.40\\text{ \\$/MWh}$. Adding loss penalty $L_1 = 1/(1-0.20) = 1.25$ raises Unit 1's delivered cost, lowering its optimal output."
            },
            {
              "label": "Swing Equation & Equal-Area Criterion (Transient Stability)",
              "eq": "\\begin{aligned}\\frac{H}{\\pi f}\\frac{d^2\\delta}{dt^2} &= P_m - P_e(\\delta) \\\\A_{\\text{accel}} &= \\int_{\\delta_0}^{\\delta_c}(P_m - P_{e,\\text{fault}})\\,d\\delta \\le A_{\\text{decel,max}} = \\int_{\\delta_c}^{\\delta_{\\max}}(P_{e,\\text{post}} - P_m)\\,d\\delta\\end{aligned}",
              "vars": [
                [
                  "$H$",
                  "machine inertia constant ($\\text{MJ/MVA} = \\text{seconds}$): stored kinetic energy at synchronous speed divided by rated MVA"
                ],
                [
                  "$P_m, P_e$",
                  "mechanical turbine input power and electrical grid output power (pu); imbalance accelerates or decelerates the rotor"
                ],
                [
                  "$A_{\\text{accel}}, A_{\\text{decel}}$",
                  "accelerating area gained during a fault ($\\delta_0 \\to \\delta_c$) vs. decelerating area available after fault clearing ($\\delta_c \\to \\delta_{\\max}$)"
                ]
              ],
              "steps": [
                "During a sudden fault near a generator, $P_e$ drops sharply while mechanical input $P_m$ stays nearly constant—the surplus $(P_m - P_e)$ accelerates the rotor angle $\\delta$ forward (**accelerating area $A_1$**).",
                "Once breakers clear the fault at angle $\\delta_c$, post-fault $P_e > P_m$ slows the rotor back down (**decelerating area $A_2$**).",
                "The generator stays **transiently stable** if and only if available decelerating area $A_{2,\\max} \\ge A_1$ before $\\delta$ crosses $\\delta_{\\max} = 180^\\circ - \\delta_{\\text{post}}$ (critical clearing angle $\\delta_{cr}$ occurs when $A_1 = A_{2,\\max}$)."
              ],
              "variations": [
                "**How engineers improve transient stability:** (1) **Faster circuit breakers & relays** (cuts clearing time $t_c$ and shrinks $A_1$); (2) **Parallel lines or series capacitors** (lowers $X_{\\text{post}}$, raising $P_{e,\\text{post}}$ and expanding $A_2$); (3) **High-speed automatic reclosing** (`IEEE 79`), fast excitation (AVR/PSS), and larger rotor inertia $H$.",
                "**Sudden load step (no fault):** Sudden mechanical input jump from $P_{m1}$ to $P_{m2}$ causes rotor angle to overshoot past the new equilibrium $\\delta_1$ until accelerating and decelerating areas balance."
              ],
              "example": "During a bolted 3-phase fault right at a generator's outgoing bus, $P_{e,\\text{fault}} = 0$, so $A_1 = P_m(\\delta_c - \\delta_0)$. Cutting breaker clearing time from $6\\text{ cycles}$ to $3\\text{ cycles}$ dramatically shrinks $(\\delta_c - \\delta_0)$ and $A_1$, keeping the generator synchronized.",
              "trap": "Steady-state stability limit is $\\delta = 90^\\circ$, **but** during a transient swing the rotor CAN safely swing past $90^\\circ$ as long as it stops and turns back before $\\delta_{\\max} = 180^\\circ - \\delta_{\\text{post}}$!",
              "problem": "A synchronous generator is delivering $P_m = 0.8\\text{ pu}$ over two parallel transmission lines when a 3-phase fault strikes one line. Using the Equal-Area Criterion, explain what happens to accelerating area $A_1$ and maximum decelerating area $A_{2,\\max}$ if (a) breaker clearing time is cut in half, and (b) the faulted line stays permanently tripped out instead of reclosing successfully.",
              "answer": "(a) Halving clearing time sharply **shrinks accelerating area $A_1$**, improving transient stability margin. (b) Leaving one parallel line out raises post-fault reactance $X_{\\text{post}}$, **shrinking available decelerating area $A_{2,\\max}$** and reducing stability margin.",
              "walkthrough": "While the fault is on, $P_e < P_m$ accelerates the rotor; clearing sooner cuts clearing angle $\\delta_c$ and $A_1$. After clearing, $P_{\\max,\\text{post}} = EV/X_{\\text{post}}$ sets the height of the decelerating curve: losing one parallel line roughly doubles $X_{\\text{post}}$, lowering the curve and shrinking $A_{2,\\max}$."
            }
          ]
        }
      ]
    },
    {
      "id": "pu-symmetrical-components",
      "heading": "3. Per-Unit System & Symmetrical Components ($a$-Operator)",
      "lead": "Per-unit math erases messy transformer voltage changes across a whole power grid, while symmetrical components turn lopsided short circuits into three easy balanced circuits.",
      "blocks": [
        {
          "type": "concept",
          "title": "Per-Unit Base Quantities, Base Change & the $a$-Operator",
          "body": "Per-unit simply divides every volt, amp, and ohm by a chosen local yardstick (**base**)—just like writing grades as a fraction of $1.00$ so you can compare two different exams directly.",
          "formulas": [
            {
              "label": "Three-Phase Per-Unit Base Impedance & Base Current",
              "eq": "\\begin{aligned}Z_{\\text{base}} &= \\frac{(\\text{kV}_{\\text{base}})^2}{\\text{MVA}_{\\text{base}}} \\\\I_{\\text{base}} &= \\frac{\\text{MVA}_{\\text{base}}}{\\sqrt{3}\\,\\text{kV}_{\\text{base}}}\\end{aligned}",
              "vars": [
                [
                  "$Z_{\\text{base}}$",
                  "base impedance for a voltage zone ($\\Omega$); actual ohmic impedance is $Z_{\\Omega} = Z_{\\text{pu}} Z_{\\text{base}}$"
                ],
                [
                  "$I_{\\text{base}}$",
                  "base line current in kA (multiply by $1{,}000$ for Amperes, A)"
                ],
                [
                  "$\\text{kV}_{\\text{base}}$",
                  "base **line-to-line** voltage of that transformer zone (kV)"
                ],
                [
                  "$\\text{MVA}_{\\text{base}}$",
                  "one common 3-phase base apparent power shared across the entire system (MVA)"
                ]
              ],
              "steps": [
                "Pick ONE common $\\text{MVA}_{\\text{base}}$ for the entire network and propagate $\\text{kV}_{\\text{base}}$ across each transformer using its exact turns ratio.",
                "Calculate $Z_{\\text{base}} = (\\text{kV}_{\\text{base}})^2 / \\text{MVA}_{\\text{base}}$ in Ohms (works for BOTH 3-phase and 1-phase with matching kV and MVA!).",
                "Convert ohmic lines via $Z_{\\text{pu}} = Z_{\\Omega} / Z_{\\text{base}}$, or find actual amperes via $I_{\\text{actual}} = I_{\\text{pu}} \\cdot I_{\\text{base}}$."
              ],
              "variations": [
                "**Using kVA instead of MVA:** $Z_{\\text{base}} = (\\text{kV}_{\\text{base}})^2 \\times 1{,}000 / \\text{kVA}_{\\text{base}} = V_{\\text{base}}^2 / S_{\\text{base}}$.",
                "**Nameplate %Z to actual Ohms:** Multiply decimal per-unit impedance ($R_{\\text{pu}} + j X_{\\text{pu}}$) by $Z_{\\text{base}}$ on whichever winding side (HV or LV) the exam asks for!"
              ],
              "example": "On a $100\\text{ MVA}$, $138\\text{ kV}$ base: $Z_{\\text{base}} = 138^2 / 100 = 190.44\\,\\Omega$, and $I_{\\text{base}} = 100\\times 10^6 / (\\sqrt{3}\\times 138{,}000) \\approx 418.4\\text{ A}$.",
              "trap": "Always use **line-to-line** $\\text{kV}_{\\text{base}}$ and **3-phase** $\\text{MVA}_{\\text{base}}$ together—never divide by $\\sqrt{3}$ inside $Z_{\\text{base}} = \\text{kV}^2/\\text{MVA}$!",
              "problem": "On a $100\\text{ MVA}$, $138\\text{ kV}$ three-phase system base, compute base impedance $Z_{\\text{base}}$ and base line current $I_{\\text{base}}$.",
              "answer": "$Z_{\\text{base}} = 190.44\\,\\Omega$; $I_{\\text{base}} \\approx 418.4\\text{ A}$.",
              "walkthrough": "$Z_{\\text{base}} = \\text{kV}^2/\\text{MVA} = 138^2/100 = 190.44\\,\\Omega$; $I_{\\text{base}} = 100\\times 10^6/(\\sqrt{3} \\times 138{,}000) \\approx 418.4\\text{ A}$."
            },
            {
              "label": "Per-Unit Impedance Change of Base",
              "eq": "Z_{\\text{pu,new}} = Z_{\\text{pu,old}}\\!\\left(\\frac{S_2}{S_1}\\right)\\!\\left(\\frac{V_1}{V_2}\\right)^2",
              "vars": [
                [
                  "$Z_{\\text{pu,new}}, Z_{\\text{pu,old}}$",
                  "new per-unit impedance on system base and old nameplate per-unit impedance"
                ],
                [
                  "$S_2, S_1$",
                  "new system MVA base ($S_{\\text{new}}$) and old nameplate MVA rating ($S_{\\text{old}}$)"
                ],
                [
                  "$V_1, V_2$",
                  "old nameplate kV rating ($V_{\\text{old}}$) and new zone base kV ($V_{\\text{new}}$)—notice **old is on TOP** and **squared**!"
                ]
              ],
              "steps": [
                "Write down old nameplate $(Z_{\\text{pu,old}}, S_{\\text{old}}, V_{\\text{old}})$ and new system base $(S_{\\text{new}}, V_{\\text{new}})$.",
                "Multiply $Z_{\\text{pu,old}}$ by $(S_{\\text{new}} / S_{\\text{old}})$ — larger new MVA base makes $Z_{\\text{pu}}$ **bigger**.",
                "Multiply by $(V_{\\text{old}} / V_{\\text{new}})^2$ — larger new voltage base makes $Z_{\\text{pu}}$ **smaller**."
              ],
              "variations": [
                "**Same voltage base ($V_{\\text{old}} = V_{\\text{new}}$):** The voltage factor equals $1$, so $Z_{\\text{pu,new}} = Z_{\\text{pu,old}}(S_{\\text{new}}/S_{\\text{old}})$.",
                "**Memory check:** Since $Z_{\\text{pu}} = Z_{\\Omega}\\,S_{\\text{base}}/V_{\\text{base}}^2$, $Z_{\\text{pu}}$ is directly proportional to $S_{\\text{base}}$ and inversely proportional to $V_{\\text{base}}^2$!"
              ],
              "example": "A generator has $X'' = 0.08\\text{ pu}$ rated $25\\text{ MVA}$, $13.2\\text{ kV}$. Convert to $100\\text{ MVA}$, $13.8\\text{ kV}$ base: $Z_{\\text{pu,new}} = 0.08 \\times (100/25) \\times (13.2/13.8)^2 = 0.08(4)(0.9149) \\approx 0.2928\\text{ pu}$.",
              "trap": "The #1 per-unit mistake on board exams is flipping the voltage fraction—remember: **New MVA on top, Old kV on top (squared)**!",
              "problem": "A generator rated $25\\text{ MVA}$, $13.2\\text{ kV}$ has $X'' = 0.08\\text{ pu}$. Convert $X''$ to a new system base of $100\\text{ MVA}$ and $13.8\\text{ kV}$.",
              "answer": "**$0.2928\\text{ pu}$**.",
              "walkthrough": "$Z_{\\text{pu,new}} = 0.08(100/25)(13.2/13.8)^2 = 0.08(4)(0.9149) \\approx 0.2928\\text{ pu}$."
            },
            {
              "label": "Symmetrical Component Rotation Operator ($a = 1\\angle 120^\\circ$)",
              "eq": "\\begin{aligned}a &= 1\\angle 120^\\circ = -0.5 + j0.866 \\\\a^2 &= 1\\angle 240^\\circ = -0.5 - j0.866 \\\\1 &+ a + a^2 = 0, \\quad a^3 = 1\\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "unit vector that rotates any phasor counterclockwise by $+120^\\circ$ without changing its length"
                ],
                [
                  "$a^2$",
                  "rotates any phasor by $+240^\\circ$ (same as $-120^\\circ$)"
                ],
                [
                  "$1 + a + a^2 = 0$",
                  "fundamental identity: three equal arrows $120^\\circ$ apart cancel to exact zero"
                ]
              ],
              "steps": [
                "Replace $a$ with $-0.5 + j\\frac{\\sqrt{3}}{2}$ (or $1\\angle 120^\\circ$) and $a^2$ with $-0.5 - j\\frac{\\sqrt{3}}{2}$ (or $1\\angle -120^\\circ$).",
                "Remember $j = 1\\angle 90^\\circ$, so $a \\cdot j = 1\\angle 210^\\circ = -\\frac{\\sqrt{3}}{2} - j0.5 \\approx -0.866 - j0.5$.",
                "Reduce powers using $a^3 = 1$ (so $a^4 = a$, $a^5 = a^2$) and simplify sums using $1 + a + a^2 = 0$."
              ],
              "variations": [
                "**Board exam favorite (April 2025 REE!):** Evaluate $a j + 1$: since $a j = -0.866 - j0.5$, adding $1$ gives **$0.134 - j0.500$**!",
                "**Useful angle shortcuts:** $1 - a = \\sqrt{3}\\angle -30^\\circ$, $1 - a^2 = \\sqrt{3}\\angle +30^\\circ$, and $a^2 - a = -j\\sqrt{3}$."
              ],
              "example": "Verify $1 + a + a^2 = 1 + (-0.5 + j0.866) + (-0.5 - j0.866) = 0$. Also compute $aj + 1$: $a \\cdot j = (-0.5 + j0.866)(j) = -0.866 - j0.5$, so $aj + 1 = (1 - 0.866) - j0.5 = 0.134 - j0.500$.",
              "trap": "Keep your calculator in **DEGREE** mode when keying `1∠120` in `CMPLX` mode—radian mode silently scrambles every phasor!",
              "problem": "Using symmetrical component operator $a = 1\\angle 120^\\circ$, evaluate $1 + a + a^2$ and $aj + 1$ in rectangular form.",
              "answer": "$1 + a + a^2 = \\mathbf{0}$; $aj + 1 \\approx \\mathbf{0.134 - j0.500}$.",
              "walkthrough": "$a = -0.5 + j0.866$ and $a^2 = -0.5 - j0.866$, so $1 + a + a^2 = 0$. Multiplying $a \\cdot j = (-0.5 + j0.866)j = -0.866 - j0.500$, then adding $1$ yields $0.134 - j0.500$."
            },
            {
              "label": "Sequence Components ($I_{a0}, I_{a1}, I_{a2}$) from Unbalanced Phases",
              "eq": "\\begin{aligned}I_{a0} &= \\frac{1}{3}(I_a + I_b + I_c) \\\\I_{a1} &= \\frac{1}{3}(I_a + a I_b + a^2 I_c) \\\\I_{a2} &= \\frac{1}{3}(I_a + a^2 I_b + a I_c)\\end{aligned}",
              "vars": [
                [
                  "$I_{a0}$",
                  "**zero-sequence** current: three equal in-phase arrows returning through neutral/ground ($I_n = 3 I_{a0}$!)"
                ],
                [
                  "$I_{a1}$",
                  "**positive-sequence** current: normal balanced $a$-$b$-$c$ rotation"
                ],
                [
                  "$I_{a2}$",
                  "**negative-sequence** current: reversed $a$-$c$-$b$ rotation (heats generator rotors!)"
                ],
                [
                  "$I_a, I_b, I_c$",
                  "actual unbalanced phase currents (works identically for voltages $V_a, V_b, V_c$)"
                ]
              ],
              "steps": [
                "Put your calculator in `CMPLX` (DEG) mode and store `a = 1∠120` if available (or type `-0.5 + 0.866i`).",
                "Add $I_a + I_b + I_c$ and divide by $3$ for $I_{a0}$ (if no neutral/ground path exists, $I_{a0}$ MUST be $0$!).",
                "Compute $I_{a1}$ (notice $a$ multiplies $I_b$, $a^2$ multiplies $I_c$) and $I_{a2}$ ($a^2$ multiplies $I_b$, $a$ multiplies $I_c$)."
              ],
              "variations": [
                "**Rebuilding phase currents from sequence currents:** $I_a = I_{a0} + I_{a1} + I_{a2}$, $I_b = I_{a0} + a^2 I_{a1} + a I_{a2}$, $I_c = I_{a0} + a I_{a1} + a^2 I_{a2}$.",
                "**Neutral/ground current shortcut:** $I_n = I_a + I_b + I_c = 3 I_{a0}$—a 3-wire ungrounded $\\Delta$ system ALWAYS has $I_{a0} = 0$!"
              ],
              "example": "During a Phase-$a$ single line-to-ground fault, $I_a = 30\\angle 0^\\circ\\text{ A}$ and $I_b = I_c = 0\\text{ A}$. Then $I_{a0} = I_{a1} = I_{a2} = \\frac{1}{3}(30 + 0 + 0) = 10\\angle 0^\\circ\\text{ A}$—all three sequence currents are identical!",
              "trap": "Do not swap the multipliers in $I_{a1}$ vs $I_b$: **finding $I_{a1}$** puts $+a$ on $I_b$, whereas **rebuilding $I_b$** puts $a^2$ on $I_{a1}$!",
              "problem": "During a Phase-$a$ single line-to-ground fault, $I_a = 30\\angle 0^\\circ\\text{ A}$ and $I_b = I_c = 0\\text{ A}$. Calculate all three sequence currents $I_{a0}, I_{a1}, I_{a2}$ and the total ground/neutral return current $I_n$.",
              "answer": "$I_{a0} = I_{a1} = I_{a2} = 10\\angle 0^\\circ\\text{ A}$; $I_n = 3 I_{a0} = 30\\angle 0^\\circ\\text{ A}$.",
              "walkthrough": "With $I_b = I_c = 0$, every sequence equation reduces to $\\frac{1}{3}I_a = 10\\angle 0^\\circ\\text{ A}$, and $I_n = I_a + I_b + I_c = 3I_{a0} = 30\\angle 0^\\circ\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "fault-analysis",
      "heading": "4. Short-Circuit Fault Analysis (3-Phase, SLG, LL, DLG & MVA Method)",
      "lead": "Short-circuit studies size circuit breakers and relay settings by calculating the maximum current when wires touch each other or the ground.",
      "blocks": [
        {
          "type": "concept",
          "title": "Symmetrical & Unsymmetrical Fault Formulas",
          "body": "Each type of fault wires the positive ($Z_1$), negative ($Z_2$), and zero ($Z_0$) sequence networks together in a specific way—just series or parallel circuits fed by pre-fault voltage $E_a$ (usually $1.0\\angle 0^\\circ\\text{ pu}$):",
          "formulas": [
            {
              "label": "Balanced Three-Phase Fault Current & Fault MVA",
              "eq": "I_{f,3\\phi} = \\frac{E_a}{Z_1}, \\quad \\text{MVA}_{\\text{sc}} = \\frac{\\text{MVA}_{\\text{base}}}{|Z_{1,\\text{pu}}|}",
              "vars": [
                [
                  "$I_{f,3\\phi}$",
                  "per-unit 3-phase symmetrical fault current (multiply by $I_{\\text{base}}$ to get Amperes)"
                ],
                [
                  "$E_a$",
                  "pre-fault line-to-neutral internal voltage at the fault point (normally $1.0\\angle 0^\\circ\\text{ pu}$ when unloaded)"
                ],
                [
                  "$Z_1$",
                  "Thevenin positive-sequence impedance seen from the fault bus (pu)"
                ],
                [
                  "$\\text{MVA}_{\\text{sc}}$",
                  "short-circuit capacity (fault level) at the bus (MVA)"
                ]
              ],
              "steps": [
                "Reduce the positive-sequence reactance diagram to a single Thevenin impedance $Z_1$ (pu) at the fault bus.",
                "Divide $E_a$ (usually $1.0\\text{ pu}$) by $Z_1$ to get $I_{f,3\\phi}$ in pu, then multiply by $I_{\\text{base}}$ for Amperes.",
                "For fault level in MVA, simply divide $\\text{MVA}_{\\text{base}}$ by $|Z_{1,\\text{pu}}|$."
              ],
              "variations": [
                "**Zero- and negative-sequence absence:** A balanced 3-phase fault stays symmetrical, so $I_{a2} = 0$ and $I_{a0} = 0$—ONLY the positive-sequence network $Z_1$ matters!",
                "**Subtransient reactance $X''_d$:** Use generator subtransient reactance $X''_d$ for initial/momentary fault current and breaker interrupting sizing."
              ],
              "example": "At a $13.8\\text{ kV}$ bus ($\\text{MVA}_{\\text{base}} = 100\\text{ MVA}$, $I_{\\text{base}} = 4{,}183.7\\text{ A}$), $Z_1 = j0.20\\text{ pu}$. Then $|I_{f,3\\phi}| = 1.0/0.20 = 5.00\\text{ pu} = 5.00(4{,}183.7) = 20{,}918.5\\text{ A} \\approx 20.92\\text{ kA}$, and $\\text{MVA}_{\\text{sc}} = 100/0.20 = 500\\text{ MVA}$.",
              "trap": "Remember to multiply per-unit fault current by $I_{\\text{base}}$ of the **faulted bus's** voltage zone—not the generator's voltage zone!",
              "problem": "At a $13.8\\text{ kV}$ bus ($100\\text{ MVA}$ base, $I_{\\text{base}} = 4{,}183.7\\text{ A}$), Thevenin positive-sequence impedance is $Z_1 = j0.20\\text{ pu}$ ($E_a = 1.0\\text{ pu}$). Find the 3-phase symmetrical fault current (pu and kA) and short-circuit MVA.",
              "answer": "$|I_{f,3\\phi}| = 5.00\\text{ pu} \\approx 20.92\\text{ kA}$; $\\text{MVA}_{\\text{sc}} = 500\\text{ MVA}$.",
              "walkthrough": "$|I_{f,3\\phi}| = 1.0/0.20 = 5.00\\text{ pu} \\implies 5.00(4{,}183.7) \\approx 20.92\\text{ kA}$, and $\\text{MVA}_{\\text{sc}} = 100/0.20 = 500\\text{ MVA}$."
            },
            {
              "label": "Single Line-to-Ground (SLG) Fault Current",
              "eq": "\\begin{aligned}I_{a1} &= I_{a2} = I_{a0} = \\frac{E_a}{Z_1 + Z_2 + Z_0 + 3 Z_f} \\\\I_f &= 3 I_{a1}\\end{aligned}",
              "vars": [
                [
                  "$I_{a1}, I_{a2}, I_{a0}$",
                  "equal sequence currents because all three sequence networks connect **in series**"
                ],
                [
                  "$Z_1, Z_2, Z_0$",
                  "Thevenin positive-, negative-, and zero-sequence impedances at the fault bus (pu)"
                ],
                [
                  "$Z_f$",
                  "fault impedance to ground (pu; $Z_f = 0$ for a bolted fault; notice the factor **$3 Z_f$**!)"
                ],
                [
                  "$I_f$",
                  "total Phase-$a$ fault current flowing into ground ($I_a = 3 I_{a1}$ pu)"
                ]
              ],
              "steps": [
                "Connect $Z_1$, $Z_2$, $Z_0$, and $3 Z_f$ in **series** and add them up.",
                "Divide pre-fault voltage $E_a$ ($1.0\\text{ pu}$) by that total sum to get $I_{a1}$.",
                "Multiply $I_{a1}$ by **3** to get total fault current $I_f$ in pu (then multiply by $I_{\\text{base}}$ for Amperes!)."
              ],
              "variations": [
                "**Most frequent grid fault:** SLG accounts for roughly **70–80%** of all overhead transmission line faults (lightning flashover, tree branches).",
                "**SLG exceeding 3-phase fault:** Whenever $Z_0 < Z_1$ (with $Z_2 \\approx Z_1$, e.g., solidly grounded generator/transformer), $I_{f,\\text{SLG}} > I_{f,3\\phi}$!"
              ],
              "example": "Using $Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$ ($Z_f = 0$, $E_a = 1.0\\text{ pu}$): $|I_{a1}| = 1.0/(0.20 + 0.20 + 0.10) = 2.00\\text{ pu}$, so $|I_{f,\\text{SLG}}| = 3(2.00) = 6.00\\text{ pu}$—larger than the $5.00\\text{ pu}$ 3-phase fault!",
              "trap": "Do NOT forget the factor of **3** both in **$3 Z_f$** inside the denominator AND in **$I_f = 3 I_{a1}$** at the end!",
              "problem": "At a bus with $Z_1 = j0.20$, $Z_2 = j0.20$, and $Z_0 = j0.10\\text{ pu}$ ($E_a = 1.0\\text{ pu}$, $Z_f = 0$), compute the bolted SLG fault current in per-unit and explain why it exceeds the $5.00\\text{ pu}$ 3-phase fault.",
              "answer": "$|I_{f,\\text{SLG}}| = \\mathbf{6.00\\text{ pu}}$ ($> 5.00\\text{ pu}$ because $Z_0 < Z_1$ with $Z_2 = Z_1$).",
              "walkthrough": "All three sequence networks sit in series: $|I_{a1}| = 1.0/(0.20 + 0.20 + 0.10) = 2.00\\text{ pu}$, so $|I_f| = 3(2.00) = 6.00\\text{ pu}$. Whenever $Z_0 < Z_1$ (with $Z_2 = Z_1$), $3/(2Z_1 + Z_0) > 1/Z_1$."
            },
            {
              "label": "Line-to-Line (LL) Fault Current",
              "eq": "I_{a1} = -I_{a2} = \\frac{E_a}{Z_1 + Z_2 + Z_f}, \\quad |I_f| = \\sqrt{3}\\,|I_{a1}|",
              "vars": [
                [
                  "$I_{a1}, I_{a2}$",
                  "positive- and negative-sequence currents (equal and opposite; $Z_1$ and $Z_2$ connect in **parallel** across fault impedance $Z_f$)"
                ],
                [
                  "$I_{a0}$",
                  "always **exact zero** because ground is not involved in an LL fault!"
                ],
                [
                  "$|I_f|$",
                  "magnitude of current in the two faulted phases ($I_b = -I_c = -j\\sqrt{3}\\,I_{a1}$)"
                ]
              ],
              "steps": [
                "Ignore $Z_0$ completely ($I_{a0} = 0$).",
                "Compute $I_{a1} = E_a / (Z_1 + Z_2 + Z_f)$.",
                "Multiply $|I_{a1}|$ by **$\\sqrt{3}$** to get the actual faulted phase current $|I_b| = |I_c|$ (in pu, then $\\times I_{\\text{base}}$ for Amperes)."
              ],
              "variations": [
                "**Quick 86.6% board shortcut:** When $Z_1 = Z_2$ and $Z_f = 0$, $|I_{f,\\text{LL}}| = \\frac{\\sqrt{3}}{2}|I_{f,3\\phi}| \\approx \\mathbf{0.866\\,I_{f,3\\phi}}$!",
                "**Fault impedance factor:** Notice LL uses plain **$Z_f$** (NOT $3 Z_f$!)."
              ],
              "example": "With $Z_1 = j0.20$ and $Z_2 = j0.20\\text{ pu}$ ($Z_f = 0$): $|I_{a1}| = 1.0/(0.20 + 0.20) = 2.50\\text{ pu}$, so $|I_{f,\\text{LL}}| = \\sqrt{3}(2.50) \\approx 4.330\\text{ pu}$ (exactly $0.866 \\times 5.00\\text{ pu}$).",
              "trap": "Zero-sequence impedance $Z_0$ NEVER enters a line-to-line fault—if an exam gives you $Z_0$ on an LL problem, it is a deliberate distractor!",
              "problem": "At the same bus ($Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$, $E_a = 1.0\\text{ pu}$), find the bolted **line-to-line (LL)** fault current in per-unit.",
              "answer": "**$4.330\\text{ pu}$** ($0.866 \\times$ the 3-phase fault; $Z_0$ is not used).",
              "walkthrough": "LL faults involve no ground, so $I_{a0} = 0$ and $Z_0$ is ignored. $|I_{a1}| = 1.0/(0.20+0.20) = 2.50\\text{ pu}$, giving $|I_{f,\\text{LL}}| = \\sqrt{3}(2.50) \\approx 4.330\\text{ pu}$."
            },
            {
              "label": "Double Line-to-Ground (DLG) Fault Sequence Current",
              "eq": "I_{a1} = \\frac{E_a}{Z_1 + \\bigl[Z_2 \\parallel (Z_0 + 3 Z_f)\\bigr]}",
              "vars": [
                [
                  "$I_{a1}$",
                  "positive-sequence current; negative and zero networks sit in **parallel** with the positive network"
                ],
                [
                  "$Z_2 \\parallel (Z_0 + 3 Z_f)$",
                  "parallel combination $\\frac{Z_2 (Z_0 + 3 Z_f)}{Z_2 + Z_0 + 3 Z_f}$"
                ],
                [
                  "$I_{a2}, I_{a0}$",
                  "found by current division: $I_{a0} = -I_{a1}\\frac{Z_2}{Z_2 + Z_0 + 3 Z_f}$; total ground fault current is $I_g = 3 I_{a0}$"
                ]
              ],
              "steps": [
                "Combine $Z_2$ in parallel with $(Z_0 + 3 Z_f)$: $Z_{\\text{par}} = \\frac{Z_2(Z_0 + 3 Z_f)}{Z_2 + Z_0 + 3 Z_f}$.",
                "Add $Z_1 + Z_{\\text{par}}$ and divide into $E_a$ to get $I_{a1}$.",
                "Use current division to get $I_{a0}$ (and $I_{a2}$), then total ground current is $|I_g| = 3|I_{a0}|$."
              ],
              "variations": [
                "**Sequence network rule:** Memorize the three classic connections: **SLG = all 3 in Series**, **LL = Pos + Neg only ($Z_0$ open)**, **DLG = all 3 in Parallel**!"
              ],
              "example": "With $Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$ ($Z_f = 0$): $Z_{\\text{par}} = (0.20)(0.10)/(0.20 + 0.10) = j0.0667\\text{ pu}$. Then $|I_{a1}| = 1.0/(0.20 + 0.0667) = 3.750\\text{ pu}$, $|I_{a0}| = 3.750(0.20/0.30) = 2.50\\text{ pu}$, and total ground fault current $|I_g| = 3(2.50) = 7.50\\text{ pu}$.",
              "problem": "At the same bus ($Z_1 = j0.20$, $Z_2 = j0.20$, $Z_0 = j0.10\\text{ pu}$, $E_a = 1.0\\text{ pu}$, $Z_f = 0$), compute $I_{a1}$, $I_{a0}$, and total ground fault current $|I_g|$ for a bolted **double line-to-ground (DLG)** fault.",
              "answer": "$|I_{a1}| = 3.750\\text{ pu}$, $|I_{a0}| = 2.500\\text{ pu}$, total ground current $|I_g| = \\mathbf{7.500\\text{ pu}}$.",
              "walkthrough": "$Z_2 \\parallel Z_0 = (0.20)(0.10)/0.30 = j0.0667\\text{ pu}$. $|I_{a1}| = 1.0/0.2667 = 3.750\\text{ pu}$; by current division $|I_{a0}| = 3.750(0.20/0.30) = 2.50\\text{ pu}$, so $|I_g| = 3(2.50) = 7.50\\text{ pu}$."
            },
            {
              "label": "Short-Circuit MVA Method (Series & Parallel Combining)",
              "eq": "\\begin{aligned}\\text{MVA}_k &= \\frac{\\text{MVA}_{\\text{rated}}}{X_{\\text{pu}}} \\\\\\text{MVA}_{\\text{ser}} &= \\frac{\\text{MVA}_1\\,\\text{MVA}_2}{\\text{MVA}_1 + \\text{MVA}_2} \\\\\\text{MVA}_{\\text{par}} &= \\text{MVA}_1 + \\text{MVA}_2\\end{aligned}",
              "vars": [
                [
                  "$\\text{MVA}_k$",
                  "individual short-circuit MVA contribution of each generator, transformer, or line ($\\text{MVA}_{\\text{line}} = \\text{kV}^2 / X_{\\Omega}$)"
                ],
                [
                  "$\\text{MVA}_{\\text{series}}$",
                  "equivalent fault MVA for elements in **series** (combines like parallel resistors—product over sum!)"
                ],
                [
                  "$\\text{MVA}_{\\text{parallel}}$",
                  "equivalent fault MVA for sources/paths in **parallel** (simply add them together!)"
                ]
              ],
              "steps": [
                "Convert every component into its own fault MVA: $\\text{MVA}_k = \\text{MVA}_{\\text{rated}} / X_{\\text{pu}}$ for machines/transformers, or $\\text{kV}^2 / X_{\\Omega}$ for lines.",
                "Combine **series** components using product-over-sum ($1/\\text{MVA}_{\\text{eq}} = 1/\\text{MVA}_1 + 1/\\text{MVA}_2$).",
                "Combine **parallel** components by simple addition ($\\text{MVA}_1 + \\text{MVA}_2$)—zero base changes needed!"
              ],
              "variations": [
                "**Why the MVA method is a huge board-exam time-saver:** You never have to pick a common $\\text{MVA}_{\\text{base}}$ or convert bases across transformers—ideal for fast 3-phase bolted fault checks!",
                "**Convert final fault MVA to Amperes:** $I_{f,3\\phi} = \\text{MVA}_{\\text{sc}} / (\\sqrt{3}\\,V_{LL})$."
              ],
              "example": "A utility grid with $1{,}000\\text{ MVA}$ fault level feeds a $50\\text{ MVA}$, $5\\%$ ($0.05\\text{ pu}$) transformer in series. Transformer fault MVA $= 50/0.05 = 1{,}000\\text{ MVA}$. In series: $\\text{MVA}_{\\text{sc}} = (1{,}000 \\times 1{,}000)/(1{,}000 + 1{,}000) = 500\\text{ MVA}$!",
              "trap": "Series/parallel rules are **reversed** compared to Ohms: **Series** components use product-over-sum; **Parallel** components add directly!",
              "problem": "A utility grid with $1{,}000\\text{ MVA}$ fault capacity feeds a $50\\text{ MVA}$, $5\\%$ ($0.05\\text{ pu}$) step-down transformer in series. Use the MVA method to find the 3-phase fault MVA on the transformer secondary bus.",
              "answer": "**$500\\text{ MVA}$**.",
              "walkthrough": "Transformer fault MVA $= 50/0.05 = 1{,}000\\text{ MVA}$. In the MVA method, series elements combine via product-over-sum: $(1{,}000 \\times 1{,}000)/(1{,}000 + 1{,}000) = 500\\text{ MVA}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Symmetrical & Unsymmetrical Fault Quick-Comparison Table",
          "headers": [
            "Fault Type",
            "Sequence Network Connection",
            "Zero Seq ($I_{a0}$)?",
            "Bolted Fault Current ($Z_1 = Z_2$)"
          ],
          "rows": [
            [
              "**3-Phase (LLL)**",
              "Positive ($Z_1$) only",
              "No ($0$)",
              "$I_f = E_a / Z_1$ (baseline $100\\%$)"
            ],
            [
              "**SLG (L–G)**",
              "$Z_1, Z_2, Z_0$ in **Series**",
              "Yes ($I_f = 3I_{a0}$)",
              "$I_f = \\frac{3E_a}{2Z_1 + Z_0}$ (exceeds 3$\\phi$ if $Z_0 < Z_1$!)"
            ],
            [
              "**LL (L–L)**",
              "$Z_1$ & $Z_2$ in **Parallel**",
              "No ($0$)",
              "$I_f = \\frac{\\sqrt{3}}{2}(E_a/Z_1) = 0.866\\,I_{f,3\\phi}$"
            ],
            [
              "**DLG (LL–G)**",
              "$Z_1, Z_2, Z_0$ in **Parallel**",
              "Yes ($I_g = 3I_{a0}$)",
              "$I_{a1} = E_a / (Z_1 + Z_2\\parallel Z_0)$"
            ]
          ],
          "note": "Transformer zero-sequence rule: a **Delta ($\\Delta$)** winding blocks zero-sequence current from leaving its side while providing a circulating path inside; an **ungrounded Wye ($Y$)** completely blocks $I_{a0}$ on both sides!",
          "problem": "Match each fault type (3-phase, SLG, LL, DLG) to its sequence network connection, and state how a **Delta** winding versus an **ungrounded Wye** winding treats zero-sequence current $I_{a0}$.",
          "answer": "3-phase = $Z_1$ only; SLG = $Z_1, Z_2, Z_0$ in **series**; LL = $Z_1, Z_2$ in **parallel** ($Z_0$ open); DLG = all three in **parallel**. Delta blocks $I_{a0}$ from its external lines while offering an internal circulating path; ungrounded Wye blocks $I_{a0}$ completely.",
          "walkthrough": "Zero-sequence current requires a neutral/ground return path on the lines. Without a grounded neutral, $I_{a0}$ cannot leave a winding, though a closed Delta loop can carry induced circulating $I_{a0}$ when paired with a grounded Wye on the opposite side."
        }
      ]
    },
    {
      "id": "apparatus-cb-ct-relays",
      "heading": "5. Circuit Breakers, Instrument Transformers & Protective Relays (IEEE Codes)",
      "lead": "Protective relays are the brains that spot a fault, instrument transformers (CTs & PTs) are the eyes that step high currents/voltages down safely, and circuit breakers are the muscle that cuts the arc.",
      "blocks": [
        {
          "type": "concept",
          "title": "Circuit Breaker Ratings, CT/PT Scaling & Overcurrent Relay Pickup",
          "body": "A circuit breaker must survive three distinct stresses: the initial peak mechanical slam when closing onto a fault (**making** / **momentary** duty) and the sustained heat while extinguishing the arc a few cycles later (**symmetrical interrupting** duty):",
          "formulas": [
            {
              "label": "Circuit Breaker Symmetrical Interrupting Rating",
              "eq": "I_{\\text{sym}} = \\frac{\\text{MVA}_{\\text{sc}}}{\\sqrt{3}\\,V_{LL}}, \\quad S_{\\text{CB}} = \\sqrt{3}\\,V_{LL}\\,I_{\\text{int}}",
              "vars": [
                [
                  "$I_{\\text{sym}}$",
                  "RMS symmetrical fault current to be interrupted (kA if MVA and kV are used)"
                ],
                [
                  "$\\text{MVA}_{\\text{sc}}, S_{\\text{CB}}$",
                  "3-phase short-circuit fault MVA at the bus and breaker interrupting MVA capacity"
                ],
                [
                  "$V_{LL}$",
                  "nominal system line-to-line voltage (kV)"
                ],
                [
                  "$I_{\\text{int}}$",
                  "rated symmetrical breaking (interrupting) current of the breaker (kA)"
                ]
              ],
              "steps": [
                "Find the 3-phase fault MVA ($\\text{MVA}_{\\text{sc}}$) at the breaker location.",
                "Divide by $\\sqrt{3}\\,V_{LL}$ (in kV) to get symmetrical interrupting current $I_{\\text{sym}}$ in **kA**.",
                "Select the next standard breaker rating **greater than or equal to** $I_{\\text{sym}}$ (and verify its rated short-time withstand duration, classically `3 s` for HV AC breakers)."
              ],
              "variations": [
                "**Operating below rated voltage:** A breaker rated for a higher kV still cannot exceed its **maximum rated interrupting current** $I_{\\max}$ at lower voltage.",
                "**Breaker time terms (Excel ETDS 2!):** **Protection (relay) time** = fault instant to trip-coil energizing; **Total clearing time** = fault instant to arc extinction (= relay time + breaker opening + arcing time)."
              ],
              "example": "A $13.8\\text{ kV}$ substation bus has a 3-phase short-circuit capacity of $500\\text{ MVA}$. Required symmetrical interrupting current is $I_{\\text{sym}} = 500 / (\\sqrt{3} \\times 13.8) \\approx 20.92\\text{ kA}$ (select at least a `25 kA` rated breaker).",
              "trap": "Always divide by **$\\sqrt{3}$** when converting 3-phase fault MVA to line current—forgetting $\\sqrt{3}$ inflates the answer by $73\\%$!",
              "problem": "A $13.8\\text{ kV}$ substation bus has a 3-phase fault capacity of $500\\text{ MVA}$. Calculate the required symmetrical interrupting current $I_{\\text{sym}}$ in kA.",
              "answer": "**$20.92\\text{ kA}_{\\text{rms}}$** (select at least a `25 kA` standard breaker).",
              "walkthrough": "$I_{\\text{sym}} = 500/(\\sqrt{3} \\times 13.8) \\approx 20.92\\text{ kA}$."
            },
            {
              "label": "Momentary (Asymmetrical) & Making Current Ratings",
              "eq": "\\begin{aligned}I_{\\text{mom,rms}} &\\approx 1.6\\,I_{\\text{sym}} \\\\I_{\\text{making,peak}} &= \\sqrt{2} \\times 1.8\\,I_{\\text{sym}} \\approx 2.55\\,I_{\\text{sym}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{mom,rms}}$",
                  "first-cycle asymmetrical RMS **momentary** (close-and-latch) current with DC offset (kA)"
                ],
                [
                  "$I_{\\text{making,peak}}$",
                  "maximum **peak** making current if the breaker closes right onto a zero-voltage fault (kA peak)"
                ],
                [
                  "$I_{\\text{sym}}$",
                  "RMS symmetrical subtransient fault current (kA)"
                ],
                [
                  "$1.6,\\; 2.55$",
                  "standard IEEE/IEC asymmetry multipliers accounting for the decaying DC offset wave"
                ]
              ],
              "steps": [
                "First compute the RMS symmetrical fault current $I_{\\text{sym}}$ (using subtransient reactance $X''_d$).",
                "Multiply $I_{\\text{sym}}$ by **$1.6$** for standard asymmetrical **momentary (RMS)** duty.",
                "Multiply $I_{\\text{sym}}$ by **$2.55$** ($\\sqrt{2}\\times 1.8$) for **peak making capacity**."
              ],
              "variations": [
                "**Ratio between making and breaking currents:** Peak making current is always **$2.55\\times$** RMS symmetrical breaking current (note: some IEC 60 Hz high-$X/R$ standards use $2.6\\times$, while classic IEEE/REE board problems use $1.6$ for momentary RMS and $2.55$ for peak making!)."
              ],
              "example": "A breaker sees symmetrical fault current $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$. Its momentary (asymmetrical RMS) duty is $I_{\\text{mom}} = 1.6(20) = 32.0\\text{ kA}_{\\text{rms}}$, and its peak making current is $I_{\\text{making}} = \\sqrt{2}(1.8)(20) \\approx 50.9\\text{ kA}_{\\text{peak}}$.",
              "trap": "Momentary rating ($1.6\\,I_{\\text{sym}}$) is an **RMS** value, while making current ($2.55\\,I_{\\text{sym}}$) is a **PEAK** value—never mix RMS and peak!",
              "problem": "If a breaker must interrupt $I_{\\text{sym}} = 20\\text{ kA}_{\\text{rms}}$, calculate its standard **asymmetrical momentary RMS rating ($1.6\\times$)** and **peak making current ($\\sqrt{2}\\times 1.8\\times$)**.",
              "answer": "Momentary RMS: **$32.0\\text{ kA}_{\\text{rms}}$**; Peak making: **$50.9\\text{ kA}_{\\text{peak}}$**.",
              "walkthrough": "$I_{\\text{mom,rms}} = 1.6(20) = 32.0\\text{ kA}_{\\text{rms}}$; $I_{\\text{making,peak}} = \\sqrt{2}(1.8)(20) \\approx 50.91\\text{ kA}_{\\text{peak}}$."
            },
            {
              "label": "Instrument Transformer Ratios (CT & PT) & Meter Scaling",
              "eq": "\\begin{aligned}I_{\\text{line}} &= \\text{CTR}\\cdot I_{\\text{sec}}, \\quad V_{\\text{line}} = \\text{PTR}\\cdot V_{\\text{sec}} \\\\P_{\\text{line}} &= (\\text{CTR})(\\text{PTR})\\,P_{\\text{meter}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{CTR}$",
                  "Current Transformer ratio (e.g., `400:5` gives $\\text{CTR} = 80$; standard CT secondary is **`5 A`** or **`1 A`**)"
                ],
                [
                  "$\\text{PTR}$",
                  "Potential (Voltage) Transformer ratio (e.g., `13,800:115` gives $\\text{PTR} = 120$; standard PT secondary is **`115 V`** or **`120 V`**)"
                ],
                [
                  "$I_{\\text{sec}}, V_{\\text{sec}}, P_{\\text{meter}}$",
                  "safe low-level ammeter, voltmeter, and wattmeter readings on the secondary side"
                ],
                [
                  "$I_{\\text{line}}, V_{\\text{line}}, P_{\\text{line}}$",
                  "actual high-voltage primary circuit current, voltage, and power"
                ]
              ],
              "steps": [
                "Divide each ratio to get plain multipliers: $\\text{CTR} = I_{p,\\text{rated}} / I_{s,\\text{rated}}$ and $\\text{PTR} = V_{p,\\text{rated}} / V_{s,\\text{rated}}$.",
                "Multiply ammeter reading by $\\text{CTR}$, voltmeter reading by $\\text{PTR}$, and wattmeter reading by **BOTH** $(\\text{CTR})(\\text{PTR})$."
              ],
              "variations": [
                "**CT Burden:** The total secondary load (relays + meters + lead wires) rated in **VA** (e.g., `25 VA` at `5 A` means max $Z_b = 25/5^2 = 1.0\\,\\Omega$). Exceeding CT burden saturates the core and ruins relay accuracy!",
                "**Connection difference:** A CT primary sits **in series** with the power line; a PT primary sits **in parallel** across the line."
              ],
              "example": "A feeder uses a `400:5` CT ($\\text{CTR} = 80$) and a `13,800:115` PT ($\\text{PTR} = 120$). If secondary meters read $3.5\\text{ A}$, $112\\text{ V}$, and $320\\text{ W}$: actual line values are $I_{\\text{line}} = 80(3.5) = 280\\text{ A}$, $V_{\\text{line}} = 120(112) = 13{,}440\\text{ V}$, and $P_{\\text{line}} = (80)(120)(320) = 3.072\\text{ MW}$.",
              "trap": "A wattmeter connected through BOTH a CT and a PT must be multiplied by **$\\text{CTR} \\times \\text{PTR}$**, not just one of them!",
              "problem": "A feeder uses a `400:5` CT and a `13,800:115` PT. Secondary instruments read $3.5\\text{ A}$, $112\\text{ V}$, and $320\\text{ W}$. Find actual primary line current, voltage, and power.",
              "answer": "$I_{\\text{line}} = 280\\text{ A}$, $V_{\\text{line}} = 13{,}440\\text{ V}$, $P_{\\text{line}} = 3.072\\text{ MW}$.",
              "walkthrough": "$\\text{CTR} = 400/5 = 80$, $\\text{PTR} = 13{,}800/115 = 120$. $I = 80(3.5) = 280\\text{ A}$, $V = 120(112) = 13{,}440\\text{ V}$, and $P = (80)(120)(320) = 3{,}072{,}000\\text{ W} = 3.072\\text{ MW}$."
            },
            {
              "label": "Overcurrent Relay Pickup & Plug Setting Multiplier (PSM)",
              "eq": "\\begin{aligned}I_{\\text{fault,sec}} &= \\frac{I_{\\text{fault,prim}}}{\\text{CTR}} \\\\\\text{PSM} &= \\frac{I_{\\text{fault,sec}}}{I_{\\text{tap}}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{fault,sec}}$",
                  "fault current arriving at the relay coil on the CT secondary side (A)"
                ],
                [
                  "$I_{\\text{tap}}$",
                  "relay current pickup (tap) setting = $(\\text{CT secondary rating}) \\times (\\text{\\% Plug Setting})$ (A)"
                ],
                [
                  "$\\text{PSM}$",
                  "Plug Setting Multiplier: how many times above pickup the fault is (must be $> 1$ to trip; bigger PSM = faster trip on an inverse-time relay!)"
                ]
              ],
              "steps": [
                "Divide primary fault current by $\\text{CTR}$ to get secondary fault current $I_{\\text{fault,sec}}$.",
                "Multiply CT secondary rating (usually `5 A`) by the decimal plug setting (e.g., `125%` $\\to 6.25\\text{ A}$) to get $I_{\\text{tap}}$.",
                "Divide $I_{\\text{fault,sec}} / I_{\\text{tap}}$ to get PSM, then read operating time off the relay's time–current curve (and scale by Time Dial / TMS if given)."
              ],
              "variations": [
                "**Primary pickup current:** $I_{\\text{pickup,prim}} = \\text{CTR} \\times I_{\\text{tap}}$ (minimum primary line current that starts the relay moving).",
                "**Coordination time interval (CTI):** Upstream backup relays are delayed about `0.3–0.4 s` behind downstream primary relays so only the nearest breaker trips!"
              ],
              "example": "A `400:5` CT ($\\text{CTR} = 80$) feeds an overcurrent relay set at `125%` plug setting ($I_{\\text{tap}} = 5 \\times 1.25 = 6.25\\text{ A}$). For a $2{,}500\\text{ A}$ primary fault: $I_{\\text{fault,sec}} = 2{,}500/80 = 31.25\\text{ A}$, so $\\text{PSM} = 31.25 / 6.25 = 5.00$.",
              "trap": "Always compare **secondary** fault current against **secondary** relay tap setting (or primary against primary)—never divide primary Amps by secondary Amps!",
              "problem": "A `400:5` CT feeds an inverse-time overcurrent relay set at `125%` current plug setting. Calculate the Plug Setting Multiplier (PSM) for a $2{,}500\\text{ A}$ primary fault.",
              "answer": "**$\\text{PSM} = 5.00$**.",
              "walkthrough": "$\\text{CTR} = 80$, so $I_{\\text{fault,sec}} = 2{,}500/80 = 31.25\\text{ A}$. Relay tap is $I_{\\text{tap}} = 5(1.25) = 6.25\\text{ A}$, giving $\\text{PSM} = 31.25/6.25 = 5.00$."
            }
          ]
        },
        {
          "type": "alert",
          "title": "CRITICAL SUBSTATION SAFETY RULE: NEVER Open-Circuit an Energized CT Secondary!",
          "body": "A Current Transformer's primary current is forced by the heavy power-line load—it does NOT shrink when you unplug the secondary meter! With the secondary open, **100% of the primary ampere-turns** become core-magnetizing current, driving the iron core into violent saturation and inducing **deadly multi-kilovolt spikes** across the open terminals while overheating the core. Always **short-circuit** the CT secondary terminals first before disconnecting any meter or relay! (Conversely, **NEVER short-circuit a PT secondary**—a PT behaves like a normal voltage transformer and a short circuit draws destructive fault current.)"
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
              "Measures fault impedance $Z = V/I$ to know how far away a short circuit sits",
              "High-voltage transmission lines (Zone 1/2/3)"
            ],
            [
              "**25**",
              "Synchronizing / Synchro-Check Device",
              "Checks voltage, frequency, and phase angle match before closing a breaker",
              "Generator paralleling & tie-line reclosing"
            ],
            [
              "**27**",
              "Undervoltage Relay",
              "Trips or transfers load when bus voltage drops dangerously low",
              "Motors, busbars & automatic transfer switches"
            ],
            [
              "**32**",
              "Directional Power (Reverse Power) Relay",
              "Trips when real power flows **backward** into a generator (motoring!)",
              "Generators & utility parallel ties"
            ],
            [
              "**46**",
              "Reverse-Phase / Phase-Balance Current Relay",
              "Detects unbalanced or negative-sequence ($I_2$) currents that overheat rotors",
              "Large generators & 3-phase induction motors"
            ],
            [
              "**49**",
              "Machine / Transformer Thermal Relay",
              "Trips when winding or oil temperature exceeds safe thermal limits",
              "Motors, generators & power transformers"
            ],
            [
              "**50**",
              "Instantaneous Overcurrent Relay",
              "Trips **immediately** (zero intentional delay) on massive nearby faults",
              "Feeders, transformers & motor short circuits"
            ],
            [
              "**51**",
              "AC Time Overcurrent Relay",
              "Waits shorter time for bigger faults (inverse time–current curve) for coordination",
              "Feeders, backup protection & distribution"
            ],
            [
              "**52**",
              "AC Circuit Breaker",
              "Main power switch that opens and extinguishes fault arcs under load/fault",
              "Every substation bay, feeder & generator"
            ],
            [
              "**59**",
              "Overvoltage Relay",
              "Trips when system voltage climbs above safe insulation limits",
              "Generators, capacitor banks & transmission"
            ],
            [
              "**64**",
              "Ground Detector / Ground Protective Relay",
              "Detects insulation failure to ground (e.g., `64G` stator ground, `64R` rotor ground)",
              "Generators, transformer tanks & busbars"
            ],
            [
              "**67**",
              "AC Directional Overcurrent Relay",
              "Trips on overcurrent ONLY when fault current flows in one chosen direction",
              "Ring mains, parallel feeders & looped grids"
            ],
            [
              "**79**",
              "AC Reclosing Relay",
              "Automatically re-closes a line breaker 1–3 times after temporary faults (lightning/tree)",
              "Overhead distribution & transmission lines"
            ],
            [
              "**86**",
              "Lockout Relay",
              "Hand-reset master tripping relay that locks a breaker open after a severe internal fault",
              "Transformers, busbars & generators"
            ],
            [
              "**87**",
              "Differential Protective Relay",
              "Compares current entering vs. leaving a zone (`87T` tx, `87G` gen, `87B` bus, `87L` line)",
              "Transformers, generators, busbars & cables"
            ]
          ],
          "note": "Quick summary of key IEEE codes: **50/51** = Overcurrent (Instantaneous/Time), **52** = Breaker, **27/59** = Under/Overvoltage, **21** = Distance, **32** = Reverse Power, **67** = Directional OC, **79** = Auto-Recloser, **86** = Lockout, **87** = Differential!",
          "problem": "Identify the protective function and typical zone for IEEE device numbers `21`, `32`, `50/51`, `52`, `67`, `79`, `86`, and `87`.",
          "answer": "`21` Distance (HV lines), `32` Reverse/Directional Power (generators), `50/51` Instantaneous/Time Overcurrent (feeders), `52` AC Circuit Breaker, `67` Directional Overcurrent (ring/parallel lines), `79` Auto-Recloser (overhead lines), `86` Hand-Reset Lockout, `87` Differential (transformers/generators/buses).",
          "walkthrough": "Group related numbers in pairs to recall reliably: `27/59` Under/Overvoltage, `50/51` Overcurrent, `52` Breaker, `67` Directional OC, `79` Recloser, `86` Lockout, `87` Differential."
        }
      ]
    },
    {
      "id": "power-plants-substation-dist",
      "heading": "6. Power Plants Engineering Design, Distribution Systems & Substation Design",
      "lead": "PRC Topic J bridges generation equipment (hydro, thermal, geothermal, solar, wind), plant load metrics, substation busbar layouts, and distribution network engineering.",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Plant Load Factors, Diversity, Capacity & Hydro Power Equations",
          "body": "Utility planners size generators, transformers, and feeders using six dimensionless load ratios plus the fundamental hydroelectric power equation:",
          "formulas": [
            {
              "label": "Demand Factor, Load Factor & Diversity Factor",
              "eq": "\\begin{aligned}\\text{DF}_{\\text{dem}} &= \\frac{\\text{Max Demand}}{\\text{Connected Load}} \\le 1, \\quad \\text{LF} = \\frac{\\text{Average Load}}{\\text{Max Demand}} \\le 1 \\\\\\text{Div. F} &= \\frac{\\sum \\text{Individual Max Demands}}{\\text{Coincident Group Max Demand}} \\ge 1\\end{aligned}",
              "vars": [
                [
                  "$\\text{DF}_{\\text{dem}}$",
                  "Demand Factor ($\\le 1$): fraction of total connected wattage active at peak"
                ],
                [
                  "$\\text{LF}$",
                  "Load Factor ($\\le 1$): $\\text{kWh generated} / (\\text{Max Demand} \\times T_{\\text{hours}})$—higher LF means flatter demand and lower cost per kWh"
                ],
                [
                  "$\\text{Div. F}$",
                  "Diversity Factor ($\\ge 1$, the **only** common load factor greater than 1!): reflects that different customers peak at different hours"
                ]
              ],
              "steps": [
                "Compute average load by dividing total energy (kWh or MWh) by total hours in the period ($24\\text{ h/day}$, $720\\text{ h/30-day mo}$, $8{,}760\\text{ h/yr}$).",
                "Divide average load by peak (maximum) demand to get Load Factor.",
                "When sizing a shared substation transformer for multiple feeders, **divide** the sum of individual feeder peaks by the Diversity Factor to get the smaller coincident group peak!"
              ],
              "variations": [
                "**Effect of higher Load Factor & Diversity Factor:** Higher **Load Factor** spreads fixed plant costs over more kWh (lowering cost/kWh); higher **Diversity Factor** reduces required substation/generator peak capacity!",
                "**Coincidence Factor:** Exact reciprocal of Diversity Factor ($\\text{CF} = 1 / \\text{Div. F} \\le 1$)."
              ],
              "example": "Three feeders have individual peaks of $4\\text{ MW}$, $5\\text{ MW}$, and $3\\text{ MW}$ (sum $= 12\\text{ MW}$) with a diversity factor of $1.25$. Coincident substation peak is $12/1.25 = 9.6\\text{ MW}$. If daily energy delivered is $161.28\\text{ MWh}$, average load is $161.28/24 = 6.72\\text{ MW}$ and daily Load Factor is $6.72/9.6 = 0.70$ ($70\\%$).",
              "trap": "Never multiply individual feeder peaks by Diversity Factor—because Diversity Factor is **$> 1$**, you must **DIVIDE** $\\sum P_{\\max,i}$ by $\\text{Div. F}$ to find the actual coincident peak!",
              "problem": "Three distribution feeders have individual maximum demands of $4\\text{ MW}$, $5\\text{ MW}$, and $3\\text{ MW}$ with a group diversity factor of $1.25$. If the substation delivers $161.28\\text{ MWh}$ over $24\\text{ hours}$, calculate the coincident maximum demand and the daily Load Factor.",
              "answer": "Coincident maximum demand $= \\mathbf{9.60\\text{ MW}}$; daily Load Factor $= \\mathbf{70.0\\%}$ ($0.70$).",
              "walkthrough": "Sum of individual peaks $= 4 + 5 + 3 = 12\\text{ MW}$. Divide by diversity factor $1.25$ to get coincident peak $= 12/1.25 = 9.60\\text{ MW}$. Average load $= 161.28/24 = 6.72\\text{ MW}$, so $\\text{LF} = 6.72/9.60 = 0.70$ ($70\\%$)."
            },
            {
              "label": "Plant Capacity Factor, Plant Use Factor & Reserve Capacity",
              "eq": "\\begin{aligned}\\text{PCF} &= \\frac{\\text{Energy Generated}}{P_{\\text{installed}} \\times T_{\\text{period}}}, \\quad \\text{PUF} = \\frac{\\text{Energy Generated}}{P_{\\text{installed}} \\times T_{\\text{operated}}} \\\\\\text{Reserve Capacity} &= P_{\\text{installed}} - P_{\\max\\text{ demand}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{PCF}$",
                  "Plant Capacity Factor: ratio of actual energy produced to maximum possible if run at full nameplate rating for the **entire** calendar period"
                ],
                [
                  "$\\text{PUF}$",
                  "Plant Use Factor: ratio of actual energy produced to full-nameplate energy over the hours the plant **actually operated** ($\\text{PUF} \\ge \\text{PCF}$!)"
                ],
                [
                  "$P_{\\text{installed}}$",
                  "installed nameplate capacity of the generating station (MW)"
                ]
              ],
              "steps": [
                "Verify exact denominators: **Load Factor** uses Peak Demand; **Capacity Factor** uses Installed Capacity $\\times$ total period hours; **Use Factor** uses Installed Capacity $\\times$ actual operating hours.",
                "Useful link: $\\text{PCF} = \\text{LF} \\times (P_{\\max\\text{ demand}} / P_{\\text{installed}})$, so whenever a plant has reserve capacity ($P_{\\text{installed}} > P_{\\max}$), $\\text{PCF} < \\text{LF}$.",
                "Compute Reserve Capacity $= P_{\\text{installed}} - P_{\\max\\text{ demand}}$ (or spinning reserve = online synchronized capacity minus current load)."
              ],
              "variations": [
                "**Relationship between PCF and PUF:** $\\text{PCF} / \\text{PUF} = T_{\\text{operated}} / T_{\\text{period}}$. If a plant runs continuously all $8{,}760\\text{ h/yr}$, $\\text{PCF} = \\text{PUF}$.",
                "**Base-load vs. Peaking plants:** Nuclear, geothermal, and coal run near-continuously (high PCF); gas-turbine/diesel peaking plants run only a few hours per day (low PCF, higher PUF during run hours)."
              ],
              "example": "A $50\\text{ MW}$ power plant serves a $40\\text{ MW}$ peak demand and generates $219{,}000\\text{ MWh}$ while running $6{,}000\\text{ hours}$ in a $8{,}760\\text{ h}$ year: Reserve $= 50 - 40 = 10\\text{ MW}$, $\\text{LF} = 219{,}000/(40\\times 8{,}760) = 62.5\\%$, $\\text{PCF} = 219{,}000/(50\\times 8{,}760) = 50.0\\%$, and $\\text{PUF} = 219{,}000/(50\\times 6{,}000) = 73.0\\%$.",
              "trap": "Do not confuse **Capacity Factor** (uses all $8{,}760\\text{ h}$ in a year) with **Use Factor** (uses only actual **running hours**) or **Load Factor** (uses **peak demand**, not installed MW)!",
              "problem": "A $50\\text{ MW}$ generating station serves a $40\\text{ MW}$ annual peak demand and generates $219{,}000\\text{ MWh}$ while operating $6{,}000\\text{ hours}$ during an $8{,}760$-hour year. Find its Reserve Capacity, Load Factor, Plant Capacity Factor (PCF), and Plant Use Factor (PUF).",
              "answer": "Reserve $= \\mathbf{10\\text{ MW}}$, $\\text{LF} = \\mathbf{62.5\\%}$, $\\text{PCF} = \\mathbf{50.0\\%}$, $\\text{PUF} = \\mathbf{73.0\\%}$.",
              "walkthrough": "Reserve $= 50 - 40 = 10\\text{ MW}$. $\\text{LF} = 219{,}000/(40 \\times 8{,}760) = 0.625$. $\\text{PCF} = 219{,}000/(50 \\times 8{,}760) = 0.500$. $\\text{PUF} = 219{,}000/(50 \\times 6{,}000) = 0.730$."
            },
            {
              "label": "Hydroelectric Power Plant Output",
              "eq": "P = \\eta\\,\\rho\\,g\\,Q\\,H_{\\text{net}} \\;\\;(\\text{W}) = 9.81\\,\\eta\\,Q\\,H_{\\text{net}} \\;\\;(\\text{kW})",
              "vars": [
                [
                  "$P$",
                  "electrical output power of the hydro unit (kW when using $9.81\\,\\eta\\,Q\\,H_{\\text{net}}$ with fresh water)"
                ],
                [
                  "$\\eta$",
                  "overall plant efficiency ($\\eta_{\\text{hydraulic}} \\times \\eta_{\\text{turbine}} \\times \\eta_{\\text{gen}}$, decimal)"
                ],
                [
                  "$Q$",
                  "volumetric water discharge flow rate through the turbine ($\\text{m}^3/\\text{s}$); water density $\\rho = 1{,}000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$"
                ],
                [
                  "$H_{\\text{net}}$",
                  "net effective head after subtracting penstock friction loss ($H_{\\text{net}} = H_{\\text{gross}} - h_f$, in m)"
                ]
              ],
              "steps": [
                "Subtract any stated penstock head loss $h_f$ from gross head $H_{\\text{gross}}$ to get net effective head $H_{\\text{net}}$ (m).",
                "Convert discharge $Q$ strictly to $\\text{m}^3/\\text{s}$ and multiply all component efficiencies together if given separately.",
                "Compute $P_{\\text{kW}} = 9.81\\,\\eta\\,Q\\,H_{\\text{net}}$ (divide by $1{,}000$ for MW)."
              ],
              "variations": [
                "**Energy stored in a reservoir:** For volume $V$ ($\\text{m}^3$) at average net head $H$, total recoverable electrical energy is $E_{\\text{kWh}} = \\frac{9.81\\,\\eta\\,V\\,H}{3{,}600}$.",
                "**Penstock surge protection:** A **surge tank** sits between the tunnel and penstock to absorb **water hammer** pressure spikes when turbine wicket gates slam shut during a sudden load rejection."
              ],
              "example": "A hydro plant has gross head $105\\text{ m}$, $5\\text{ m}$ penstock friction loss ($H_{\\text{net}} = 100\\text{ m}$), flow $Q = 25\\text{ m}^3/\\text{s}$, and overall efficiency $\\eta = 84\\%$: $P = 9.81(0.84)(25)(100) = 20{,}601\\text{ kW} \\approx 20.60\\text{ MW}$.",
              "trap": "Always subtract penstock friction loss $h_f$ from gross head before plugging into $9.81\\,\\eta\\,Q\\,H_{\\text{net}}$!",
              "problem": "A hydroelectric station has a gross head of $105\\text{ m}$, penstock friction loss of $5\\text{ m}$, discharge $Q = 25\\text{ m}^3/\\text{s}$, and overall efficiency $84\\%$. Calculate its electrical power output in MW, and state the function of a **surge tank**.",
              "answer": "**$20.60\\text{ MW}$**; a **surge tank** absorbs **water-hammer** pressure surges and supplies momentary water during rapid turbine gate movements.",
              "walkthrough": "Net head is $H_{\\text{net}} = 105 - 5 = 100\\text{ m}$. Plug into $P = 9.81(0.84)(25)(100) = 20{,}601\\text{ kW} = 20.60\\text{ MW}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Plant Equipment & Operating Principles (Hydro, Thermal, Geothermal, Solar & Wind)",
          "headers": [
            "Plant Type",
            "Key Equipment / Turbines",
            "Operating Principle & Board Distinction"
          ],
          "rows": [
            [
              "**Hydro: Pelton Wheel**",
              "High-head **impulse** turbine ($H > 300\\text{ m}$), nozzle, buckets",
              "Converts full water pressure into a high-speed jet in air at atmospheric pressure; **no draft tube** needed."
            ],
            [
              "**Hydro: Francis Turbine**",
              "Medium-head **reaction** turbine ($30\\text{–}300\\text{ m}$), scroll case, wicket gates, **draft tube**",
              "Mixed radial-inward/axial flow; water stays pressurized across runner; **draft tube** recovers exit velocity head."
            ],
            [
              "**Hydro: Kaplan / Propeller**",
              "Low-head, high-flow **reaction** turbine ($H < 30\\text{ m}$), adjustable axial blades",
              "Axial-flow runner with pitch-adjustable blades maintaining high efficiency across variable river flow."
            ],
            [
              "**Thermal Steam (Coal/Oil/Gas)**",
              "Boiler, **economizer**, **superheater**, steam turbine, **condenser**, cooling tower",
              "**Economizer** preheats feedwater using flue gas; **superheater** dries/raises steam temp; **condenser** creates vacuum to boost Rankine cycle efficiency."
            ],
            [
              "**Geothermal (Flash & Binary)**",
              "Production well, steam separator, steam turbine, reinjection well",
              "**Flash** plants separate high-temp steam directly; **binary** plants transfer moderate brine heat to a low-boiling secondary organic fluid."
            ],
            [
              "**Solar PV & Wind**",
              "PV strings, **MPPT inverter**, combiner box; Wind **DFIG / PMSG** nacelle",
              "PV **MPPT** tracks peak $V\\times I$ under changing irradiance/temperature; wind turbines start at **cut-in**, hold power at **rated**, and feather/brake at **cut-out** speed."
            ]
          ],
          "note": "Remember the hydro turbine head ladder from highest to lowest head: **Pelton (high head, impulse) $\\to$ Francis (medium head, reaction) $\\to$ Kaplan (low head, high flow, reaction)**.",
          "problem": "A hydro site has a **low head ($18\\text{ m}$)** and **very high river discharge**, while a mountain site has a **$450\\text{ m}$ head** and low flow. Which turbine fits each site, and what roles do an **economizer** and **condenser** play in a coal-fired Rankine steam plant?",
          "answer": "**Kaplan** (low-head reaction) for $18\\text{ m}$; **Pelton** (high-head impulse) for $450\\text{ m}$. In a steam plant, the **economizer** preheats boiler feedwater using waste flue gas, and the **condenser** condenses exhaust steam under vacuum to increase turbine work and recover pure feedwater.",
          "walkthrough": "High head ($>300\\text{ m}$) suits a Pelton impulse wheel; medium head ($30\\text{–}300\\text{ m}$) suits Francis; low head ($<30\\text{ m}$) with large flow suits an axial-flow Kaplan turbine. Economizers recover exhaust heat while condensers lower turbine back-pressure."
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
              "1 breaker/circuit (lowest cost)",
              "A bus fault or breaker maintenance shuts down the bus/circuit; used in small low-voltage substations."
            ],
            [
              "**Main & Transfer Bus**",
              "1 breaker/circuit + 1 bus-tie (transfer) breaker",
              "Allows taking any feeder breaker out for maintenance without dropping the load; a main-bus fault still trips all circuits."
            ],
            [
              "**Double Bus, Single Breaker**",
              "1 breaker/circuit + bus coupler + dual isolators",
              "Flexible switching between buses; bus fault drops only circuits on the faulted bus."
            ],
            [
              "**Ring Bus**",
              "1 breaker/circuit (closed loop)",
              "Every circuit fed from two sides; any breaker can be serviced without outage, **but** opening a breaker breaks the ring (limits to ~4–6 terminals)."
            ],
            [
              "**Breaker-and-a-Half**",
              "1.5 breakers/circuit (high cost)",
              "Two energized main buses with 3 breakers per 2 circuits; **highest reliability**—any bus fault or breaker maintenance leaves ALL circuits energized! Standard at `230–500 kV` EHV substations."
            ],
            [
              "**Distribution: Radial / Ring / Network**",
              "Radial (cheapest) $<$ Ring Main $<$ Interconnected/Network",
              "**Radial**: single path, outage hits all downstream loads. **Ring Main**: dual feed loop. **Interconnected/Network**: multiple substation feeds—lowest voltage drop and highest reliability."
            ]
          ],
          "note": "In substation switching order, an **isolator (disconnect switch)** has NO arc-quenching chamber and must be opened **ONLY under no-load** (AFTER the circuit breaker opens) and closed **BEFORE** the circuit breaker closes!",
          "problem": "Compare a **Ring Bus** and a **Breaker-and-a-Half** substation scheme for an EHV `500 kV` hub with 8 outgoing lines, and state the mandatory switching sequence between a **circuit breaker** and a **disconnect switch (isolator)** when de-energizing a feeder.",
          "answer": "**Breaker-and-a-Half** is preferred (scales cleanly beyond 6 terminals and keeps all circuits energized during any bus fault or breaker maintenance). Switching sequence: **open circuit breaker FIRST, then open isolator** (reverse when energizing: close isolator first, then close breaker).",
          "walkthrough": "A ring bus becomes vulnerable to splitting into islands once expanded past ~6 terminals. Isolators lack arc-interrupting chambers, so opening an isolator under load draws a sustained phase-to-phase flashover."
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
              "**Vacuum CB (VCB)**",
              "Medium Voltage (`5–38 kV`)",
              "High vacuum dielectric recovers instantly at current zero; minimal contact wear, compact, low maintenance."
            ],
            [
              "**SF6 Gas CB**",
              "HV & EHV (`69–500 kV+`)",
              "Electronegative $\\text{SF}_6$ gas captures free electrons at current zero to quench huge fault arcs cleanly; used in AIS & GIS."
            ],
            [
              "**Air-Blast & Oil CB**",
              "Legacy HV (`11–400 kV`)",
              "Air-blast requires **moisture-free** dry compressed air; oil CBs decompose oil into hydrogen gas bubble to cool the arc (fire risk)."
            ],
            [
              "**CT & PT Polarity Marks**",
              "H1–X1 dots (subtractive standard)",
              "Instantaneous current **entering** primary polarity dot (`H1`) **leaves** secondary polarity dot (`X1`)—vital for directional (`67`), power (`32`), and differential (`87`) relays!"
            ],
            [
              "**CT Burden ($S_b = I_s^2 Z_b$)**",
              "Rated in VA at `5 A` or `1 A` (e.g., `25 VA` $\\to Z_b \\le 1.0\\,\\Omega$)",
              "Exceeding rated burden impedance drives the CT core into **saturation**, causing ratio error and failure of differential/overcurrent relays to trip properly."
            ]
          ],
          "note": "Remember opposite safety rules: **CT secondary = NEVER OPEN** under load (short-circuit first to prevent deadly kV saturation spikes); **PT secondary = NEVER SHORT** (protect with fuses).",
          "problem": "Which circuit breaker type dominates `13.8 kV` switchgear versus `230–500 kV` EHV substations, what is the maximum secondary load impedance for a `50 VA`, `5 A` CT, and what happens to a differential relay (`87`) if one CT's polarity (`H1/X1`) is wired backward?",
          "answer": "**Vacuum CB** dominates `13.8 kV` MV; **$\\text{SF}_6$ CB** dominates `230–500 kV` EHV. Max CT burden impedance is $Z_b = 50/5^2 = \\mathbf{2.0\\,\\Omega}$. Reversing one CT's polarity makes normal load currents **add instead of cancel**, causing **immediate false tripping** on healthy load!",
          "walkthrough": "CT burden follows $S_b = I_s^2 Z_b \\implies Z_b = 50/25 = 2.0\\,\\Omega$. Differential protection relies on equal-and-opposite secondary currents during through-load; flipping one CT reverses its $180^\\circ$ phase, feeding $2I$ straight into the operating coil."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Apparatus Quirks & Protection Twists",
      "lead": "Power systems and protection questions often hide decisive points in hardware quirks, relay terminology, and Philippine grid standards—master these 12 deep cuts to handle common protection and apparatus traps accurately.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield ETDS, Apparatus & Protection Board Exam Deep Cuts",
          "items": [
            {
              "term": "Transposition of Overhead Transmission Lines",
              "tag": "ETDS Lines",
              "meaning": "On an unsymmetrical tower (like a flat horizontal cross-arm), the middle wire sits closer to both outer wires than the outer wires sit to each other, creating unequal inductances and capacitances. **Transposition** swaps the three conductors at $1/3$ and $2/3$ of the line length so every phase spends equal distance in all three positions.",
              "application": "Long 3-phase lines use transposition towers so average per-phase $L$ and $C$ balance out (justifying the single $\\text{GMD} = \\sqrt[3]{D_{ab}D_{bc}D_{ca}}$ formula) and induced voltage on nearby communication lines cancels.",
              "twist": "Transposition **balances** the three phases and cuts communication interference, but it does **NOT** reduce average inductance below $\\text{GMD}$—for lowering $X_L$, you must reduce spacing or **bundle** conductors!",
              "problem": "Does transposing a 3-phase horizontal overhead line reduce its average inductance below the GMD value, or what exactly does transposition accomplish?",
              "answer": "Transposition does **not** reduce average inductance below $\\text{GMD}$; it **balances per-phase $L$ and $C$** equally across all three phases and **cancels inductive interference** on nearby communication circuits."
            },
            {
              "term": "Ferranti Effect (Light-Load Receiving Voltage Rise)",
              "tag": "Medium / Long Lines",
              "meaning": "When a long or medium transmission line operates at **no load or very light load**, its distributed shunt capacitance draws leading **charging current** through the line's series inductance—making the **receiving-end voltage $|V_R|$ climb HIGHER than the sending-end voltage $|V_S|$** ($|V_R| = |V_S|/\\cos(\\beta\\ell) > |V_S|$).",
              "application": "During overnight low-demand hours, grid operators switch in **shunt reactors** (inductive coils) at receiving substations to absorb excess capacitive VARs and prevent insulation overvoltage.",
              "twist": "Remember the exact cure: **Shunt Reactors** fight the Ferranti effect (light load overvoltage), while **Shunt Capacitors** fight heavy-load lagging voltage sag!",
              "problem": "On a lightly loaded $300\\text{ km}$ EHV transmission line, receiving voltage climbs above sending voltage. Name this effect and identify which shunt device corrects it.",
              "answer": "The **Ferranti effect** (caused by leading charging current through line inductance); corrected by switching in **shunt reactors** at the receiving substation."
            },
            {
              "term": "Bundled Conductors & Corona / Radio Interference Control",
              "tag": "EHV Lines",
              "meaning": "Grouping 2, 3, or 4 subconductors per phase separated by metal spacers increases the phase's **effective geometric radius** without needing one impossibly stiff jumbo wire. That bigger effective radius reduces electric field stress right at the metal surface.",
              "application": "Standard on `230 kV` and `500 kV` Philippine NGCP backbone lines: bundling simultaneously **cuts inductive reactance $X_L$**, **cuts surge impedance $Z_c$**, **boosts SIL**, and **suppresses corona loss & radio/TV interference**.",
              "twist": "Excel ETDS 1 Q17 directly tests all three wins at once: bundling reduces reactance, reduces radio interference, AND reduces surge impedance—so **All of the above**!",
              "problem": "What three electrical benefits do utilities gain simultaneously by bundling 2, 3, or 4 subconductors per phase on `230–500 kV` EHV lines?",
              "answer": "Bundling simultaneously reduces **inductive reactance $X_L$**, reduces **surge impedance $Z_c$** (raising SIL), and suppresses **corona loss & radio interference**."
            },
            {
              "term": "CT Open-Secondary Hazard vs. PT Short-Circuit Hazard",
              "tag": "Instrument Transformers",
              "meaning": "A **Current Transformer (CT)** works like a fixed-current source forced by the line load—opening its secondary kills the demagnetizing counter-MMF, saturating the core and generating **lethal high-voltage peaks**. A **Potential Transformer (PT)** works like a fixed-voltage source—shorting its secondary draws massive destructive short-circuit current.",
              "application": "Substation CT test switches automatically **short-circuit** the CT before disconnecting a relay or meter, while PT circuits are always protected by **fuses** on both primary and secondary.",
              "twist": "Lock the opposite rules in memory: **CT = NEVER OPEN** (keep shorted when idle); **PT = NEVER SHORT** (fuse it like a normal voltage transformer)!",
              "problem": "Why is it dangerous to open-circuit an energized CT secondary while a PT secondary must never be short-circuited?",
              "answer": "Primary line current forces CT MMF; opening the secondary removes demagnetizing current, saturating the core and inducing **deadly kV spikes**. A PT acts as a constant-voltage source, so shorting its secondary draws destructive fault current."
            },
            {
              "term": "Buchholz Relay (Gas-Actuated Transformer Protection)",
              "tag": "Transformer Protection",
              "meaning": "A mechanical, oil-and-gas-actuated relay mounted right in the sloping pipe between a **power transformer's main oil tank** and its **conservator tank**. Slow internal arcing decomposes transformer oil into gas bubbles that tip an upper **alarm** float; a violent internal fault sends a surge of oil that slams a lower **trip** flap!",
              "application": "Used ONLY on **oil-immersed power transformers equipped with a conservator tank** (typically `> 500 kVA`); it catches incipient turn-to-turn faults long before overcurrent relays notice.",
              "twist": "Two favorite board traps: (1) Buchholz relays **cannot** be used on dry-type transformers or sealed oil tanks without a conservator; (2) it protects against **internal** faults only—never external feeder faults!",
              "problem": "Where is a Buchholz relay mounted, on which transformers can it be used, and how does it distinguish a slow incipient fault from a severe internal fault?",
              "answer": "Mounted in the pipe between the **main oil tank and conservator tank** (only on oil-immersed conservator transformers). Slow arcing releases gas bubbles triggering an **alarm** float; a violent fault oil surge slams a lower **trip** flap (internal faults only)."
            },
            {
              "term": "Merz-Price Circulating-Current Differential Protection (IEEE 87)",
              "tag": "Protective Relays",
              "meaning": "Named after Charles Merz and Bernard Price, this **unit protection** scheme puts matched CTs on both ends of a generator stator (`87G`) or transformer (`87T`). During healthy operation or an external through-fault, entering current equals leaving current so the differential relay sees **zero**; an internal fault unbalances the loop and trips instantly!",
              "application": "Primary high-speed protection for large **alternators (generators)**, power **transformers**, and substation **busbars**—often combined with a percentage restraint coil so minor CT errors during heavy external faults never cause false trips.",
              "twist": "For a **Y-Delta power transformer**, the differential CTs must be connected in the **opposite** pattern (**Delta on the Y side, Wye on the Delta side**) to cancel the $30^\\circ$ phase shift and block zero-sequence current!",
              "problem": "In Merz-Price differential protection (`IEEE 87T`) of a Y–Delta power transformer, how must the CTs on each side be connected and why?",
              "answer": "Connect CTs in the **opposite** configuration (**Delta CTs on the Wye side, Wye CTs on the Delta side**) to compensate for the transformer's $30^\\circ$ phase shift and block external zero-sequence currents from causing false trips."
            },
            {
              "term": "Circuit Breaker Timing: Protection Time, Arcing Time & Total Clearing Time",
              "tag": "Switchgear",
              "meaning": "Three exact intervals measured from the instant a fault begins (directly tested in Excel ETDS 2 Q23–25): **Protection (relay) time** = fault instant to energizing the breaker trip coil; **Opening time** = trip coil energized to main contacts parting; **Total clearing time** = fault instant all the way to **final arc extinction** (= relay + opening + arcing time).",
              "application": "Fast `2-cycle` (`33 ms` at `60 Hz`) or `3-cycle` (`50 ms`) HV breakers keep transmission systems stable during faults by clearing arcs before generators slip out of synchronism.",
              "twist": "Also watch **Reclosing time** (instant of fault/opening to automatic contact re-closure via IEEE `79`) and **Rated short-circuit duration** (classic HV AC breaker standard = **`3 seconds`**)!",
              "problem": "Distinguish circuit breaker **protection (relay) time**, **opening time**, and **total clearing time**.",
              "answer": "**Protection time** = fault start to trip-coil energizing; **Opening time** = trip-coil energizing to contacts parting; **Total clearing time** = fault start to **final arc extinction** (relay + opening + arcing time)."
            },
            {
              "term": "SF6, Vacuum & Air-Blast Circuit Breakers (Arc Quenching Rules)",
              "tag": "Switchgear",
              "meaning": "AC circuit breakers extinguish arcs cleanly at a **natural current zero crossing** (120 times per second at `60 Hz`) by replacing hot conductive plasma with high-dielectric medium faster than the recovery voltage builds up: **Vacuum** dominates medium voltage (`5–38 kV`), **SF6 gas** dominates HV/EHV (`69–500 kV+`), and **Air-Blast** blasts dry compressed air across contacts.",
              "application": "Gas-Insulated Substations (**GIS**) pack complete HV busbars and SF6 breakers into compact sealed metal tubes for dense urban cities where open Air-Insulated Substations (**AIS**) will not fit.",
              "twist": "Excel ETDS 2 Q22 classic: compressed air used in an **air-blast circuit breaker MUST be free from moisture** (moisture ruins dielectric strength and freezes in expansion nozzles)—just as **transformer oil must be free from moisture**!",
              "problem": "At what point in the AC waveform do HV circuit breakers extinguish the fault arc, and why must air-blast compressed air and transformer oil be kept moisture-free?",
              "answer": "AC breakers interrupt at a **natural current zero crossing** (120 times/sec at $60\\text{ Hz}$). Moisture degrades dielectric strength, causes reignition, and can freeze inside air-blast expansion nozzles."
            },
            {
              "term": "When Can an SLG Fault Exceed a Three-Phase Fault?",
              "tag": "Fault Analysis",
              "meaning": "People often assume a 3-phase bolted short circuit is always the worst fault—**FALSE!** Comparing $|I_{f,\\text{SLG}}| = 3 E_a / (Z_1 + Z_2 + Z_0)$ against $|I_{f,3\\phi}| = E_a / Z_1$ shows that when $Z_1 = Z_2$, the SLG fault is **STRONGER** than a 3-phase fault whenever **$Z_0 < Z_1$**!",
              "application": "Right at the terminals of a **solidly grounded synchronous generator** (where $X_0$ is much smaller than $X''_d$) or near a solidly grounded Y-Delta transformer bank, engineers insert a **neutral grounding reactor/resistor** ($Z_n$, contributing **$3 Z_n$** to $Z_0$) specifically to bring SLG current back down below the 3-phase rating.",
              "twist": "Remember the neutral impedance multiplier: a neutral grounding impedance $Z_n$ enters the zero-sequence network as **$3 Z_n$** because all three phases' $I_{a0}$ return together through the single neutral wire!",
              "problem": "Under what impedance condition can a bolted Single Line-to-Ground (SLG) fault current exceed a bolted 3-phase fault at the same bus—and how does neutral impedance $Z_n$ enter $Z_0$?",
              "answer": "When **$Z_0 < Z_1$** (with $Z_2 \\approx Z_1$), such as near solidly grounded generators. Adding neutral grounding impedance $Z_n$ enters the zero-sequence network as **$3 Z_n$** because all three phases' $I_{a0}$ return together."
            },
            {
              "term": "Per-Unit Turns-Ratio Cancellation Across Transformers",
              "tag": "Per-Unit System",
              "meaning": "When zone base voltages are chosen in the exact turns ratio of each transformer, the **per-unit impedance of a transformer is IDENTICAL whether measured from the HV side or the LV side**, and ideal transformer ratios vanish completely into plain series reactances!",
              "application": "Enables engineers to draw one flat **single-line reactance diagram** connecting `13.8 kV` generators, `230 kV` transmission lines, and `69 kV` subtransmission feeders without multiplying by $a^2$ at every substation.",
              "twist": "Check the wording: actual **ohmic** impedance changes by $a^2$ between primary and secondary, while **per-unit** impedance stays **100% identical** on both sides!",
              "problem": "Compare how actual ohmic impedance versus per-unit impedance changes when referred from a transformer's LV side to its HV side.",
              "answer": "Actual **ohmic** impedance multiplies by $a^2 = (V_{\\text{HV}}/V_{\\text{LV}})^2$, whereas **per-unit** impedance is **identical** on both HV and LV sides when zone base voltages match the turns ratio."
            },
            {
              "term": "Philippine Distribution Code (PDC) Voltage Variations (90% / 110%)",
              "tag": "Philippine Grid",
              "meaning": "Under the **Philippine Distribution Code (PDC)**, steady-state normal voltage must stay within $\\pm 5\\%$ (or $\\pm 10\\%$ under contingency/definition thresholds): **Undervoltage** is defined as RMS voltage **$\\le 90\\%$** of nominal, and **Overvoltage** is defined as RMS voltage **$\\ge 110\\%$** of nominal.",
              "application": "Directly tested in Excel ETDS 2 Q17! Utilities deploy On-Load Tap Changers (**OLTC**), voltage regulators, and switched capacitor banks to keep customer voltage safely inside PDC bounds.",
              "twist": "Do not confuse PDC **undervoltage ($\\le 90\\%$)** and **overvoltage ($\\ge 110\\%$)** with PEC interior **voltage drop recommendations (`3%` branch / `5%` total)**!",
              "problem": "Under the Philippine Distribution Code (PDC), what RMS voltage percentages define **undervoltage** and **overvoltage**?",
              "answer": "PDC defines **undervoltage** as **$\\le 90\\%$** of nominal and **overvoltage** as **$\\ge 110\\%$** of nominal."
            },
            {
              "term": "Feeders vs. Distributors & Radial vs. Ring Main vs. Interconnected Systems",
              "tag": "Distribution Systems",
              "meaning": "A **feeder** carries bulk current from a substation to a distribution area with **no customer tappings** along its length, so it is sized primarily by **current-carrying capacity (ampacity)**. A **distributor** has customer service drops tapped along its whole run, so it is designed primarily from the standpoint of **permissible voltage drop**!",
              "application": "For feeding layout reliability and minimal voltage drop at a load point: **Radial** (one path, cheapest, weakest) $<$ **Ring Main** (closed loop fed from one substation) $<$ **Interconnected** (fed from two or more substations—best reliability and lowest voltage drop!). Common AC light + power distribution uses a **3-phase, 4-wire Wye system with neutral**.",
              "twist": "Two common distribution exam distinctions: **Distributor $\\to$ designed for Voltage Drop**; **Feeder $\\to$ designed for Current Capacity**; **Lowest drop/highest reliability $\\to$ Interconnected system**!",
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
