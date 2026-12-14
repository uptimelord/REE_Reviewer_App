window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-06-07",
  "subject": "EE Professional Subjects",
  "code": "EE 06–07",
  "title": "DC Machines, Transformers & AC Machinery",
  "subtitle": "DC generators and motors, single- and three-phase transformers, autotransformers, induction motors, alternators, and synchronous motors.",
  "examTag": "EE Professional Reference",
  "readMinutes": 40,
  "practiceHash": "#/EE%20Professional%20Subjects/DC%20Machines%2C%20Transformers%20%26%20AC%20Machinery",
  "intro": "Electrical machines and transformers represent a major share of EE Professional problems. Each page opens with a focused calculation or one-condition operating question, followed by the governing equation, step-by-step method, and common exam errors.",
  "sections": [
    {
      "id": "mach-dc-gen",
      "heading": "1. DC Generators: EMF Equation, Winding Types, Connections & Efficiency",
      "lead": "A DC generator spins copper coils inside a steady magnetic field to produce AC internally, then uses a segmented copper ring (**commutator**) as a mechanical rectifier to output steady DC.",
      "blocks": [
        {
          "type": "table",
          "caption": "DC Generator Connections Quick Reference (Brush Drop $V_b$ Included When Given)",
          "headers": [
            "Generator Type",
            "Current Links",
            "Induced EMF ($E_g$)",
            "Typical Behavior & Use"
          ],
          "rows": [
            [
              "**Separately Excited**",
              "$I_a = I_L$; $I_f$ from external DC",
              "$E_g = V_t + I_a R_a + V_b$",
              "Easy wide voltage control (Ward–Leonard)"
            ],
            [
              "**Shunt**",
              "$I_f = V_t / R_f$; $I_a = I_L + I_f$",
              "$E_g = V_t + I_a R_a + V_b$",
              "Nearly flat voltage; battery charging"
            ],
            [
              "**Series**",
              "$I_a = I_{se} = I_L$",
              "$E_g = V_t + I_a(R_a + R_{se}) + V_b$",
              "Voltage rises with load; DC line boosters"
            ],
            [
              "**Short-Shunt Compound**",
              "$V_f = V_t + I_L R_{se}$; $I_a = I_L + I_f$",
              "$E_g = V_f + I_a R_a + V_b$",
              "Flat/over-compounded steady DC feeders"
            ],
            [
              "**Long-Shunt Compound**",
              "$I_f = V_t / R_f$; $I_a = I_L + I_f$",
              "$E_g = V_t + I_a(R_a + R_{se}) + V_b$",
              "Same purpose; series field carries full $I_a$"
            ]
          ],
          "vars": [
            [
              "$E_g, V_t$",
              "internally generated EMF and external terminal voltage delivered to load (V)"
            ],
            [
              "$I_a, I_L, I_f$",
              "armature current, load current, and shunt field current (A)"
            ],
            [
              "$R_a, R_{se}, R_f$",
              "armature, series-field, and shunt-field winding resistances ($\\Omega$)"
            ]
          ],
          "note": "In a **generator**, internal $E_g$ is ALWAYS larger than terminal $V_t$ ($E_g = V_t + \\text{drops}$). In a **motor**, terminal $V_t$ is larger than back EMF $E_b$ ($E_b = V_t - \\text{drops}$).",
          "problem": "Compare a **shunt** DC generator and a **short-shunt compound** DC generator delivering load current $I_L$ at terminal voltage $V_t$. Which winding carries $I_L$ alone, which carries $I_a = I_L + I_f$, and how does the shunt-field voltage $V_f$ differ between the two?",
          "answer": "In a **shunt** generator, $V_f = V_t$ and armature carries $I_a = I_L + I_f$. In a **short-shunt compound** generator, the series field carries $I_L$ alone, so shunt-field voltage is higher ($V_f = V_t + I_L R_{se}$), while armature still carries $I_a = I_L + I_f$.",
          "walkthrough": "Trace KVL inward from the load terminals. In a generator, internal EMF $E_g$ sits above terminal voltage $V_t$ by every series drop. Because a short-shunt generator taps its shunt field behind the series winding, $V_f = V_t + I_L R_{se}$ before adding $I_a R_a$."
        },
        {
          "type": "concept",
          "title": "DC Generator Core Formulas",
          "body": "Remember Fleming's **Right-Hand Rule** for generators (motion + field $\\to$ induced EMF) and **Left-Hand Rule** for motors (current + field $\\to$ motion):",
          "formulas": [
            {
              "label": "DC Generator Induced EMF & Lap vs. Wave Paths",
              "eq": "\\begin{aligned}E_g &= \\frac{P \\Phi Z N}{60 a} \\\\\\text{Lap:}\\; a &= m P, \\quad \\text{Wave:}\\; a = 2 m\\end{aligned}",
              "vars": [
                [
                  "$E_g$",
                  "generated DC voltage inside the armature (V)"
                ],
                [
                  "$P, \\Phi$",
                  "number of magnetic poles and magnetic flux **per pole** (Webers, Wb; $1\\text{ Wb} = 10^8\\text{ lines/Mx}$)"
                ],
                [
                  "$Z, N$",
                  "total active armature conductors (`slots * conductors/slot`) and shaft speed (RPM)"
                ],
                [
                  "$a, m$",
                  "number of parallel armature paths and plexity (`1` simplex, `2` duplex, `3` triplex)"
                ]
              ],
              "steps": [
                "Convert flux $\\Phi$ to Webers (if given in Maxwells/lines, divide by $10^8$!).",
                "Find parallel paths $a$: **Lap** uses $a = m P$ (more paths = high current, low voltage); **Wave** uses $a = 2 m$ (always 2 paths for simplex wave = high voltage, low current).",
                "Plug $P, \\Phi, Z, N, a$ into $E_g = P \\Phi Z N / (60 a)$."
              ],
              "variations": [
                "**Ratio shortcut (same machine):** When $P, Z, a$ are fixed, **$E_g \\propto \\Phi N$**, so $E_2/E_1 = (\\Phi_2/\\Phi_1)(N_2/N_1)$!",
                "**Duplex / Triplex trap:** A 4-pole **duplex** lap winding has $a = 2 \\times 4 = 8$ parallel paths; a 4-pole **duplex** wave winding has $a = 2 \\times 2 = 4$ paths!"
              ],
              "example": "A 4-pole generator with $Z = 600$ conductors and $\\Phi = 0.025\\text{ Wb/pole}$ spins at $1{,}200\\text{ rpm}$: simplex lap ($a = 4$) gives $E_g = \\frac{4(0.025)(600)(1{,}200)}{60(4)} = 300\\text{ V}$; rewired simplex wave ($a = 2$) doubles voltage to $600\\text{ V}$.",
              "trap": "Read carefully whether the problem gives **coils** (multiply by $2 \\times \\text{turns/coil}$ to get conductors $Z$) or **conductors**, and watch for **duplex ($m=2$)**!",
              "problem": "A 4-pole DC generator has $Z = 600$ active armature conductors, flux $\\Phi = 0.025\\text{ Wb/pole}$, and spins at $1{,}200\\text{ rpm}$. Find generated EMF $E_g$ if wound (a) simplex lap, and (b) simplex wave.",
              "answer": "(a) Simplex lap ($a = 4$): **$300.0\\text{ V}$**; (b) Simplex wave ($a = 2$): **$600.0\\text{ V}$**.",
              "walkthrough": "Using $E_g = P\\Phi Z N/(60a)$: simplex lap has $a = P = 4$, giving $4(0.025)(600)(1{,}200)/240 = 300\\text{ V}$. Simplex wave has $a = 2$ paths regardless of poles, doubling generated voltage to $600\\text{ V}$."
            },
            {
              "label": "Shunt & Series DC Generator Circuit Equations",
              "eq": "\\begin{aligned}\\text{Shunt:}\\quad I_a &= I_L + \\frac{V_t}{R_f}, \\quad E_g = V_t + I_a R_a + V_b \\\\\\text{Series:}\\quad I_a &= I_L, \\quad E_g = V_t + I_a(R_a + R_{se}) + V_b\\end{aligned}",
              "vars": [
                [
                  "$V_t, I_L$",
                  "terminal voltage across the load (V) and load current $P_L / V_t$ (A)"
                ],
                [
                  "$I_f, R_f$",
                  "shunt field current ($V_t / R_f$) and shunt field resistance ($\\Omega$, high resistance)"
                ],
                [
                  "$R_a, R_{se}, V_b$",
                  "armature resistance, series field resistance (very low $\\Omega$), and total brush drop (typically $2\\text{ V}$ total if given)"
                ]
              ],
              "steps": [
                "Find load current $I_L = P_{\\text{load}} / V_t$.",
                "For a shunt generator, find $I_f = V_t / R_f$ and add $I_a = I_L + I_f$ (generator armature supplies BOTH the load and its own field!).",
                "Add the internal voltage drops ($I_a R_a + V_b$) to $V_t$ to get generated EMF $E_g$."
              ],
              "variations": [
                "**Brush drop wording:** '1 V per brush' means **$2\\text{ V}$ total** (positive + negative brush in series!), whereas 'total brush drop of 2 V' is already $2\\text{ V}$!",
                "**Armature power developed:** $P_{\\text{dev}} = E_g I_a$ (total electrical watts converted from mechanical shaft power)."
              ],
              "example": "A shunt generator delivers $48\\text{ A}$ at $V_t = 220\\text{ V}$ with $R_f = 110\\,\\Omega$, $R_a = 0.2\\,\\Omega$, and $2\\text{ V}$ total brush drop: $I_f = 220/110 = 2\\text{ A}$, $I_a = 48 + 2 = 50\\text{ A}$, and $E_g = 220 + 50(0.2) + 2 = 232\\text{ V}$.",
              "trap": "In a shunt **generator**, $I_a = I_L + I_f$ (plus!). In a shunt **motor**, $I_a = I_L - I_f$ (minus!).",
              "problem": "A DC shunt generator delivers $48\\text{ A}$ at $220\\text{ V}$ with $R_f = 110\\,\\Omega$, $R_a = 0.20\\,\\Omega$, and $2\\text{ V}$ total brush drop. Calculate armature current $I_a$ and generated EMF $E_g$.",
              "answer": "$I_a = 50.0\\text{ A}$; $E_g = 232.0\\text{ V}$.",
              "walkthrough": "Shunt field current is $I_f = 220/110 = 2.0\\text{ A}$. In a generator, armature feeds both load and field: $I_a = 48 + 2 = 50\\text{ A}$. Then $E_g = V_t + I_a R_a + V_b = 220 + 50(0.20) + 2 = 232.0\\text{ V}$."
            },
            {
              "label": "Compound DC Generator (Short-Shunt vs. Long-Shunt)",
              "eq": "\\begin{aligned}\\text{Short:}\\quad V_f &= V_t + I_L R_{se}, \\quad E_g = V_f + I_a R_a \\\\\\text{Long:}\\quad I_f &= \\frac{V_t}{R_f}, \\quad E_g = V_t + I_a(R_a + R_{se})\\end{aligned}",
              "vars": [
                [
                  "$V_f$",
                  "voltage directly across the shunt field in a short-shunt generator (equals armature terminal voltage, V)"
                ],
                [
                  "$R_{se}$",
                  "series-field winding resistance ($\\Omega$, optionally reduced if a parallel **diverter** resistor is attached)"
                ],
                [
                  "$I_a, I_L$",
                  "armature current ($I_L + I_f$) and external load current (A)"
                ]
              ],
              "steps": [
                "**Short-shunt** connects the shunt field right across the armature ONLY: first add $V_f = V_t + I_L R_{se}$, then $I_f = V_f/R_f$, $I_a = I_L + I_f$, and $E_g = V_f + I_a R_a$ (+ $V_b$).",
                "**Long-shunt** connects the shunt field across the load terminals: $I_f = V_t/R_f$, $I_a = I_L + I_f$, and $E_g = V_t + I_a(R_a + R_{se})$ (+ $V_b$).",
                "Check compounding type: **cumulative** adds series flux to shunt flux; **differential** opposes it (used in arc welding!)."
              ],
              "variations": [
                "**Series diverter resistor:** If a diverter $R_d$ sits in parallel with $R_{se}$, replace $R_{se}$ with $R_{se} \\parallel R_d$ in the voltage-drop formula!",
                "**Flat vs. Over-compound:** Flat-compound gives $V_{\\text{FL}} = V_{\\text{NL}}$ ($0\\%$ VR); over-compound gives $V_{\\text{FL}} > V_{\\text{NL}}$ (negative VR to offset feeder line drop)."
              ],
              "example": "A short-shunt generator supplies $I_L = 50\\text{ A}$ at $240\\text{ V}$ with $R_{se} = 0.06\\,\\Omega$, $R_f = 60.75\\,\\Omega$, $R_a = 0.1\\,\\Omega$: $V_f = 240 + 50(0.06) = 243\\text{ V}$, $I_f = 243/60.75 = 4\\text{ A}$, $I_a = 54\\text{ A}$, $E_g = 243 + 54(0.1) = 248.4\\text{ V}$.",
              "trap": "In a **short-shunt** generator, the shunt field sits at $V_t + I_L R_{se}$—NOT at $V_t$!",
              "problem": "A short-shunt compound generator delivers $50\\text{ A}$ at $240\\text{ V}$ with $R_{se} = 0.06\\,\\Omega$, $R_f = 60.75\\,\\Omega$, and $R_a = 0.10\\,\\Omega$ (neglect brush drop). Calculate the shunt-field voltage $V_f$ and generated EMF $E_g$.",
              "answer": "$V_f = 243.0\\text{ V}$; $E_g = 248.4\\text{ V}$.",
              "walkthrough": "$V_f = 240 + 50(0.06) = 243.0\\text{ V}$, giving $I_f = 243/60.75 = 4.0\\text{ A}$ and $I_a = 50 + 4 = 54.0\\text{ A}$. Thus $E_g = 243.0 + 54(0.10) = 248.4\\text{ V}$."
            },
            {
              "label": "Voltage Regulation & Armature Reaction AT/Pole",
              "eq": "\\begin{aligned}\\%\\text{VR} &= \\frac{V_{\\text{NL}} - V_{\\text{FL}}}{V_{\\text{FL}}} \\times 100\\% \\\\AT_d/\\text{pole} &= \\frac{Z I_a}{a}\\cdot\\frac{\\theta_m}{360^\\circ} = \\frac{Z I_a \\theta_e}{180^\\circ a P}\\end{aligned}",
              "vars": [
                [
                  "$\\%\\text{VR}$",
                  "percent voltage regulation (lower magnitude = steadier terminal voltage under load)"
                ],
                [
                  "$V_{\\text{NL}}, V_{\\text{FL}}$",
                  "no-load terminal voltage and full-load rated terminal voltage (V)"
                ],
                [
                  "$AT_d/\\text{pole}$",
                  "demagnetizing ampere-turns per pole caused by brush shift $\\theta_m$ (mechanical) or $\\theta_e = (P/2)\\theta_m$ (electrical)"
                ],
                [
                  "$Z, I_a, a, P$",
                  "total armature conductors, armature current, parallel paths, and poles"
                ]
              ],
              "steps": [
                "For voltage regulation, ALWAYS divide $(V_{\\text{NL}} - V_{\\text{FL}})$ by **$V_{\\text{FL}}$** (full-load rated voltage in the denominator!).",
                "For armature reaction: total armature AT/pole is $Z I_a / (2 a P)$. Convert mechanical brush lead $\\theta_m$ to electrical angle $\\theta_e = (P/2)\\theta_m$.",
                "Multiply total AT/pole by $\\theta_e / 90^\\circ$ for demagnetizing AT/pole (equivalently $\\frac{Z I_a}{a}\\cdot\\frac{\\theta_m}{360^\\circ}$), and the remaining $(1 - \\theta_e/90^\\circ)$ is cross-magnetizing AT/pole."
              ],
              "variations": [
                "**Two effects of armature reaction:** (1) **Cross-magnetization** twists the main field and shifts the magnetic neutral axis (MNA) **forward** in a generator (**backward** in a motor!); (2) **Demagnetization** weakens total useful flux.",
                "**Electrical vs. mechanical angle:** Always remember $\\theta_e = (P/2)\\theta_m$—a $5^\\circ$ mechanical brush shift on a 4-pole machine is $10^\\circ$ electrical!"
              ],
              "example": "A DC shunt generator reads $250\\text{ V}$ at no load and $240\\text{ V}$ at full load: $\\%\\text{VR} = \\frac{250 - 240}{240} \\times 100\\% = 4.17\\%$.",
              "trap": "NEVER put $V_{\\text{NL}}$ in the denominator of voltage regulation—it is ALWAYS **full-load** $V_{\\text{FL}}$!",
              "problem": "A DC shunt generator reads $250\\text{ V}$ at no load and $240\\text{ V}$ at full load. Find its percent voltage regulation—and state which direction armature reaction shifts the magnetic neutral axis (MNA) in a generator versus a motor.",
              "answer": "$\\%\\text{VR} = 4.17\\%$; MNA shifts **forward** (with rotation) in a **generator**, and **backward** (against rotation) in a **motor**.",
              "walkthrough": "Divide voltage drop by **full-load** voltage: $\\%\\text{VR} = (250 - 240)/240 \\times 100\\% = 4.17\\%$. Cross-magnetizing armature flux twists the resultant field forward in a generator and backward in a motor."
            },
            {
              "label": "DC Generator Efficiency & Maximum Efficiency Condition",
              "eq": "\\begin{aligned}\\eta &= \\frac{P_{\\text{out}}}{P_{\\text{out}} + P_{\\text{const}} + I_a^2 R_a} \\times 100\\% \\\\\\text{Max }\\eta &\\iff I_a^2 R_a = P_{\\text{const}} \\implies I_a = \\sqrt{\\frac{P_{\\text{const}}}{R_a}}\\end{aligned}",
              "vars": [
                [
                  "$\\eta$",
                  "commercial / overall generator efficiency (%)"
                ],
                [
                  "$P_{\\text{out}}$",
                  "electrical power delivered to the load ($V_t I_L$, W)"
                ],
                [
                  "$P_{\\text{const}}$",
                  "constant losses (core hysteresis + eddy + windage + friction + shunt field $V_t I_f$, W)"
                ],
                [
                  "$I_a^2 R_a$",
                  "variable armature copper loss (changes with load squared, W)"
                ]
              ],
              "steps": [
                "Group losses into **constant losses** ($P_{\\text{rot}} + P_{\\text{core}} + V_t I_f$) and **variable losses** ($I_a^2 R_a$, plus $I_L^2 R_{se}$ if compound).",
                "Compute efficiency $\\eta = P_{\\text{out}} / (P_{\\text{out}} + \\text{all losses})$.",
                "To find the load current giving **maximum efficiency**, set variable copper loss equal to constant loss: $I_a = \\sqrt{P_{\\text{const}} / R_a}$."
              ],
              "variations": [
                "**Three efficiencies of a DC generator:** Mechanical $\\eta_m = E_g I_a / P_{\\text{in}}$; Electrical $\\eta_e = V_t I_L / (E_g I_a)$; Overall (Commercial) $\\eta_c = \\eta_m \\times \\eta_e = V_t I_L / P_{\\text{in}}$.",
                "**Same max-$\\eta$ rule everywhere:** Variable loss $=$ Constant loss holds for DC generators, DC motors, AND transformers!"
              ],
              "example": "A generator delivers $20\\text{ kW}$ with $P_{\\text{const}} = 900\\text{ W}$, $I_a = 90\\text{ A}$, $R_a = 0.15\\,\\Omega$: $P_{\\text{cu}} = 90^2(0.15) = 1{,}215\\text{ W}$, so $\\eta = 20{,}000 / 22{,}115 = 90.44\\%$. If $P_{\\text{const}} = 1{,}000\\text{ W}$ and $R_a = 0.25\\,\\Omega$, max $\\eta$ occurs at $I_a = \\sqrt{1{,}000/0.25} = 63.25\\text{ A}$.",
              "trap": "In a shunt generator, **shunt field loss ($V_t I_f$)** is essentially constant—include it inside $P_{\\text{const}}$, NOT inside variable loss!",
              "problem": "A DC generator has constant losses $P_{\\text{const}} = 1{,}000\\text{ W}$ and armature resistance $R_a = 0.25\\,\\Omega$. At what armature current $I_a$ does maximum efficiency occur?",
              "answer": "**$63.25\\text{ A}$**.",
              "walkthrough": "Maximum efficiency occurs when variable copper loss equals constant loss ($I_a^2 R_a = P_{\\text{const}}$): $I_a = \\sqrt{1{,}000/0.25} = \\sqrt{4{,}000} \\approx 63.25\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-dc-mot",
      "heading": "2. DC Motors: Back EMF, Torque, Speed Control, Starting & Tests",
      "lead": "A DC motor is the exact same physical machine as a DC generator run in reverse: supply voltage pushes current in, spinning the shaft—and that spin automatically creates an opposing **back EMF ($E_b$)** that regulates current.",
      "blocks": [
        {
          "type": "table",
          "caption": "DC Motor Types: Speed–Torque Behavior & Operating Hazards",
          "headers": [
            "DC Motor Type",
            "Flux vs. Load",
            "Torque vs. $I_a$",
            "Speed–Load Characteristic & Key Caution"
          ],
          "rows": [
            [
              "**Shunt**",
              "$\\Phi \\approx$ constant",
              "$T \\propto I_a$ (linear)",
              "Nearly constant speed; **open field circuit causes dangerous runaway** at light load."
            ],
            [
              "**Series**",
              "$\\Phi \\propto I_a$ (unsaturated)",
              "$T \\propto I_a^2$ (very high starting torque)",
              "Speed drops sharply with load; **must NEVER run at no load** (runs away; always direct-coupled or geared)."
            ],
            [
              "**Cumulative Compound**",
              "Series flux aids shunt flux",
              "High starting torque",
              "Droops more than shunt; safe at no load (shunt flux caps speed). Used for shears, presses, elevators."
            ],
            [
              "**Differential Compound**",
              "Series flux opposes shunt flux",
              "Low starting torque",
              "Speed stays flat or **rises with load** (can become unstable/reverse at heavy overload); rarely used."
            ]
          ],
          "note": "Because $N \\propto (V_t - I_a R_a)/\\Phi$, any fault or operating state that lets flux $\\Phi$ collapse toward zero under supply voltage produces severe overspeed.",
          "problem": "Compare a DC **shunt** motor and a DC **series** motor when armature current $I_a$ doubles (below magnetic saturation), and explain why a series motor must never be belt-driven.",
          "answer": "Shunt torque **doubles** ($T \\propto I_a$); series torque **quadruples** ($T \\propto I_a^2$). A snapped belt removes load ($I_a \\to 0 \\implies \\Phi \\to 0$), causing a series motor to **run away** destructively.",
          "walkthrough": "Electromagnetic torque obeys $T \\propto \\Phi I_a$. With constant shunt flux, $T \\propto I_a$; in an unsaturated series motor, $\\Phi \\propto I_a$, so $T \\propto I_a^2$. At no load, series current and flux collapse together while $N \\propto E_b/\\Phi$ climbs dangerously."
        },
        {
          "type": "concept",
          "title": "Back EMF, Torque, Speed, Starting & Testing Formulas",
          "body": "Back EMF ($E_b$) acts like an automatic throttle: when load slows the motor down, $E_b$ drops slightly, letting more current ($I_a = (V_t - E_b)/R_a$) flow to produce extra torque:",
          "formulas": [
            {
              "label": "DC Motor Back EMF ($E_b$) & Developed Mechanical Power",
              "eq": "\\begin{aligned}E_b &= V_t - I_a R_a - V_b \\\\P_{\\text{dev}} &= E_b I_a = \\frac{2\\pi N T_{\\text{dev}}}{60}\\end{aligned}",
              "vars": [
                [
                  "$E_b$",
                  "back (counter) EMF generated inside the spinning motor armature (V)"
                ],
                [
                  "$V_t, I_a$",
                  "DC supply voltage (V) and armature current ($I_a = I_L - I_f$ for a shunt motor, A)"
                ],
                [
                  "$P_{\\text{dev}}$",
                  "gross mechanical power developed inside the armature before friction/windage/core losses (W)"
                ],
                [
                  "$N, T_{\\text{dev}}$",
                  "rotor speed (RPM) and gross electromagnetic torque ($\\text{N}\\cdot\\text{m}$)"
                ]
              ],
              "steps": [
                "For a shunt motor, subtract shunt field current first: $I_a = I_L - V_t / R_f$.",
                "Subtract armature voltage drop from supply: $E_b = V_t - I_a R_a$ ($- V_b$ if brush drop given).",
                "Multiply $P_{\\text{dev}} = E_b I_a$ for gross mechanical watts; subtract rotational losses ($P_{\\text{rot}}$) to get net shaft power $P_{\\text{sh}}$."
              ],
              "variations": [
                "**Condition for max mechanical power developed:** Occurs theoretically when **$E_b = V_t / 2$** (50% electrical efficiency—never used continuously because current would burn out the windings!).",
                "**Horsepower conversion:** $1\\text{ hp} = 746\\text{ W}$ (electrical/imperial hp used in PRC REE board exams!)."
              ],
              "example": "A $230\\text{ V}$ DC motor takes $I_a = 40\\text{ A}$ with $R_a = 0.25\\,\\Omega$: back EMF is $E_b = 230 - 40(0.25) = 220\\text{ V}$, and gross mechanical power developed is $P_{\\text{dev}} = 220 \\times 40 = 8{,}800\\text{ W}$ ($11.8\\text{ hp}$).",
              "trap": "For a shunt motor, total line current splits into field + armature, so **$I_a = I_L - I_f$** (never add $I_f$!).",
              "problem": "A $230\\text{ V}$ DC motor draws armature current $I_a = 40\\text{ A}$ with $R_a = 0.25\\,\\Omega$. Calculate its back EMF $E_b$ and gross developed mechanical power $P_{\\text{dev}}$.",
              "answer": "$E_b = 220.0\\text{ V}$; $P_{\\text{dev}} = 8{,}800\\text{ W}$ ($11.80\\text{ hp}$).",
              "walkthrough": "In a motor, $E_b = V_t - I_a R_a = 230 - 40(0.25) = 220.0\\text{ V}$. Gross mechanical power developed is $P_{\\text{dev}} = E_b I_a = 220(40) = 8{,}800\\text{ W}$ ($8{,}800/746 \\approx 11.80\\text{ hp}$)."
            },
            {
              "label": "DC Motor Developed Torque & Shaft Torque",
              "eq": "\\begin{aligned}T_{\\text{dev}} &= \\frac{60 E_b I_a}{2\\pi N} = 0.159\\,\\frac{P \\Phi Z I_a}{a} \\\\T_{\\text{sh}} &= \\frac{60 P_{\\text{sh}}}{2\\pi N} = T_{\\text{dev}} - T_{\\text{loss}}\\end{aligned}",
              "vars": [
                [
                  "$T_{\\text{dev}}, T_{\\text{sh}}$",
                  "gross electromagnetic torque and net useful shaft torque ($\\text{N}\\cdot\\text{m}$); $1\\text{ lb-ft} = 1.356\\text{ N}\\cdot\\text{m}$"
                ],
                [
                  "$\\omega, N$",
                  "angular shaft speed ($\\omega = 2\\pi N / 60$ rad/s) and speed in RPM"
                ],
                [
                  "$0.159$",
                  "exact constant $1 / (2\\pi) \\approx 0.15915$"
                ]
              ],
              "steps": [
                "If you know $E_b, I_a, N$, use $T_{\\text{dev}} = 60 E_b I_a / (2\\pi N)$ (or $9.549\\, P_{\\text{dev}} / N$).",
                "If given poles/flux/conductors, use $T_{\\text{dev}} = 0.159\\, P \\Phi Z I_a / a$.",
                "For useful shaft torque, plug net output power $P_{\\text{sh}}$ into $T_{\\text{sh}} = 60 P_{\\text{sh}} / (2\\pi N)$."
              ],
              "variations": [
                "**Shunt vs. Series motor torque scaling:** Since $T \\propto \\Phi I_a$: in a **shunt** motor ($\\Phi \\approx \\text{const}$), **$T \\propto I_a$** (linear); in an unsaturated **series** motor ($\\Phi \\propto I_a$), **$T \\propto I_a^2$** (huge starting torque for cranes & trains!).",
                "**Imperial shortcut:** $T_{\\text{lb-ft}} = 5{,}252 \\times \\text{hp} / N_{\\text{rpm}}$."
              ],
              "example": "Developing $P_{\\text{dev}} = 8{,}800\\text{ W}$ at $N = 1{,}200\\text{ rpm}$ produces gross torque $T_{\\text{dev}} = \\frac{60(8{,}800)}{2\\pi(1{,}200)} = 70.03\\text{ N}\\cdot\\text{m}$.",
              "trap": "Always check whether the question asks for **armature/developed torque** (uses $P_{\\text{dev}} = E_b I_a$) or **shaft/output torque** (uses $P_{\\text{sh}} = P_{\\text{out}}$)!",
              "problem": "A DC motor develops $P_{\\text{dev}} = 8{,}800\\text{ W}$ at $1{,}200\\text{ rpm}$. Find its gross developed torque $T_{\\text{dev}}$ in $\\text{N}\\cdot\\text{m}$.",
              "answer": "**$70.03\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "$T_{\\text{dev}} = 60 P_{\\text{dev}}/(2\\pi N) = 60(8{,}800)/(2\\pi \\times 1{,}200) \\approx 70.03\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "DC Motor Speed Control & Speed Regulation",
              "eq": "\\begin{aligned}\\frac{N_2}{N_1} &= \\frac{E_{b2}}{E_{b1}}\\cdot\\frac{\\Phi_1}{\\Phi_2}, \\quad N \\propto \\frac{E_b}{\\Phi} \\\\\\%\\text{SR} &= \\frac{N_{\\text{NL}} - N_{\\text{FL}}}{N_{\\text{FL}}} \\times 100\\%\\end{aligned}",
              "vars": [
                [
                  "$N_1, N_2$",
                  "old and new motor shaft speeds (RPM)"
                ],
                [
                  "$E_{b1}, E_{b2}$",
                  "old and new back EMFs ($V_t - I_a R_a$, in V)"
                ],
                [
                  "$\\Phi_1, \\Phi_2$",
                  "old and new field flux per pole (notice flux is **inverted**: weakening $\\Phi$ SPEEDS UP the motor!)"
                ],
                [
                  "$\\%\\text{SR}$",
                  "percent speed regulation (positive for shunt/cumulatively compound; can be negative for differentially compound!)"
                ]
              ],
              "steps": [
                "Compute $E_{b1} = V_{t1} - I_{a1} R_{a1}$ and $E_{b2} = V_{t2} - I_{a2} R_{a2}$.",
                "Find the flux ratio $\\Phi_1 / \\Phi_2$ (for shunt motor at constant $V_t$, $\\Phi_1 = \\Phi_2$; if flux weakens by $10\\%$, $\\Phi_2 = 0.90\\Phi_1$).",
                "Multiply $N_2 = N_1 (E_{b2}/E_{b1})(\\Phi_1/\\Phi_2)$."
              ],
              "variations": [
                "**Two classic speed control ranges:** (1) **Armature voltage / resistance control** lowers speed **below** base speed (constant torque); (2) **Field weakening** raises speed **above** base speed (constant power)!",
                "**Shunt field rheostat effect:** Adding resistance to the shunt field lowers $I_f \\to$ weakens $\\Phi \\to$ motor **speeds UP**!"
              ],
              "example": "A DC motor runs at $1{,}200\\text{ rpm}$ with $E_{b1} = 220\\text{ V}$. If flux is weakened by $10\\%$ ($\\Phi_2 = 0.9\\Phi_1$) while $E_{b2} = 215\\text{ V}$: $N_2 = 1{,}200 \\times \\frac{215}{220} \\times \\frac{1}{0.9} \\approx 1{,}303.0\\text{ rpm}$. If $N_{\\text{NL}} = 1{,}250$ and $N_{\\text{FL}} = 1{,}200\\text{ rpm}$, $\\%\\text{SR} = \\frac{1{,}250 - 1{,}200}{1{,}200}\\times 100\\% = 4.17\\%$.",
              "trap": "Adding resistance in the **armature** circuit slows the motor down; adding resistance in the **shunt field** circuit SPEEDS it up (less flux = faster)!",
              "problem": "A DC shunt motor runs at $1{,}200\\text{ rpm}$ with $E_{b1} = 220\\text{ V}$. If field rheostat resistance is increased so field flux weakens by $10\\%$ ($\\Phi_2 = 0.90\\Phi_1$) while $E_{b2} = 215\\text{ V}$, does the motor speed up or slow down, and what is the new speed $N_2$?",
              "answer": "The motor **speeds up** to **$1{,}303.0\\text{ rpm}$**.",
              "walkthrough": "Adding resistance to the **shunt field** lowers $I_f$ and weakens $\\Phi$. Since $N \\propto E_b/\\Phi$, $N_2 = 1{,}200(215/220)(1/0.90) \\approx 1{,}303.0\\text{ rpm}$ (field weakening raises speed above base speed)."
            },
            {
              "label": "DC Motor Starting Current & Starter Resistance",
              "eq": "\\begin{aligned}I_{a,\\text{start}} &= \\frac{V_t}{R_a + R_{\\text{ext}}} \\\\R_{\\text{ext}} &= \\frac{V_t}{I_{a,\\max}} - R_a\\end{aligned}",
              "vars": [
                [
                  "$I_{a,\\text{start}}$",
                  "initial inrush armature current at standstill ($N = 0 \\implies E_b = 0$, A)"
                ],
                [
                  "$I_{a,\\max}$",
                  "maximum safe starting current allowed (typically $1.5\\text{–}2.0\\times$ rated $I_a$, A)"
                ],
                [
                  "$R_{\\text{ext}}$",
                  "external starting rheostat resistance inserted in **series with the armature** ($\\Omega$)"
                ]
              ],
              "steps": [
                "At standstill ($N = 0$), back EMF is **zero ($E_b = 0$)**—only $R_a$ limits current!",
                "Divide $V_t$ by the allowed starting current $I_{a,\\max}$ to get required total armature-circuit resistance.",
                "Subtract internal $R_a$ to get external starter resistance $R_{\\text{ext}}$, which is stepped out to $0$ as speed builds."
              ],
              "variations": [
                "**Mid-speed starter tap:** Once the motor reaches speed where $E_b > 0$, current is $I_a = (V_t - E_b)/(R_a + R_{\\text{step}})$.",
                "**Why starters are mandatory:** Starting a large DC motor directly across full $V_t$ without $R_{\\text{ext}}$ draws $10\\times\\text{–}30\\times$ rated current and blows fuses or flashes over the commutator!"
              ],
              "example": "A $240\\text{ V}$ motor has $R_a = 0.4\\,\\Omega$. Direct starting would draw $240/0.4 = 600\\text{ A}$! To cap starting current at $60\\text{ A}$, insert $R_{\\text{ext}} = 240/60 - 0.4 = 3.6\\,\\Omega$ in series with the armature.",
              "trap": "Always subtract $R_a$ from $V_t / I_{a,\\max}$—forgetting $-R_a$ gives total resistance instead of external starter resistance!",
              "problem": "A $240\\text{ V}$ DC motor has $R_a = 0.40\\,\\Omega$. What external series starter resistance $R_{\\text{ext}}$ is required to cap starting armature current at $60\\text{ A}$?",
              "answer": "**$3.60\\,\\Omega$**.",
              "walkthrough": "At standstill ($N = 0$), back EMF is $E_b = 0$, so total required resistance is $240/60 = 4.00\\,\\Omega$. Subtract internal $R_a$: $R_{\\text{ext}} = 4.00 - 0.40 = 3.60\\,\\Omega$."
            },
            {
              "label": "Brake Test (Prony Brake) & Swinburne (No-Load) Test",
              "eq": "\\begin{aligned}P_{\\text{sh}} &= \\frac{2\\pi N (W_1 - W_2) r}{60} \\;\\;(\\text{Brake test}) \\\\P_{\\text{const}} &= V_t I_0 - I_{a0}^2 R_a \\;\\;(\\text{Swinburne})\\end{aligned}",
              "vars": [
                [
                  "$W_1 - W_2$",
                  "net tangential friction force on the Prony brake / belt pulley (Newtons, N; convert kgf $\\times 9.81$)"
                ],
                [
                  "$r, N$",
                  "pulley radius or brake-arm lever length (m) and shaft speed (RPM)"
                ],
                [
                  "$I_0, I_{a0}$",
                  "no-load line current and no-load armature current ($I_0 - I_f$) during Swinburne's test (A)"
                ],
                [
                  "$P_{\\text{const}}$",
                  "total constant losses (core + friction + windage + shunt field loss, W)"
                ]
              ],
              "steps": [
                "**Brake test (direct load test on small motors):** Find shaft torque $T_{\\text{sh}} = (W_1 - W_2)r$, shaft power $P_{\\text{sh}} = 2\\pi N T_{\\text{sh}}/60$, and $\\eta = P_{\\text{sh}} / (V_t I_L)$.",
                "**Swinburne's test (indirect no-load test on big shunt motors):** Run at rated $V_t$ and speed with zero shaft load; compute $P_{\\text{const}} = V_t I_0 - I_{a0}^2 R_a$.",
                "Predict efficiency at any future load current $I_L$ without wasting full mechanical power: $\\eta = (V_t I_L - P_{\\text{const}} - I_a^2 R_a)/(V_t I_L)$."
              ],
              "variations": [
                "**Swinburne limitation:** Cannot be performed on a **DC series motor** (a series motor runs away destructively at no load!), and does not include stray-load loss or full-load temperature rise.",
                "**Hopkinson's (Back-to-Back) test:** Couples two identical DC machines mechanically (one motor, one generator) to test at full load while drawing only the **losses** from the supply!"
              ],
              "example": "In a brake test at $1{,}500\\text{ rpm}$, pulley radius is $r = 0.25\\text{ m}$ and net belt tension $(W_1 - W_2) = 80\\text{ N}$: shaft power is $P_{\\text{sh}} = \\frac{2\\pi(1{,}500)(80)(0.25)}{60} \\approx 3{,}141.6\\text{ W}$.",
              "trap": "In a Prony brake test, convert scale readings in **kg** to **Newtons** ($\\times 9.81$) and use pulley **radius** (half the diameter, plus rope thickness if given)!",
              "problem": "In a Prony brake test at $1{,}500\\text{ rpm}$, pulley radius is $r = 0.25\\text{ m}$ and net belt tension is $80\\text{ N}$. Compute shaft output power $P_{\\text{sh}}$—and explain why Swinburne's no-load test cannot be run on a DC series motor.",
              "answer": "$P_{\\text{sh}} \\approx 3{,}141.6\\text{ W}$; Swinburne's test runs at no load, where a DC **series motor** suffers dangerous overspeed runaway.",
              "walkthrough": "$P_{\\text{sh}} = 2\\pi N (W_1 - W_2) r / 60 = 2\\pi(1{,}500)(80)(0.25)/60 \\approx 3{,}141.6\\text{ W}$. Swinburne's test measures constant losses unloaded, which is only safe on shunt/compound machines whose flux stays intact at zero load."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-transformers",
      "heading": "3. Transformers: Turns Ratio, Tests, Regulation, Efficiency & Connections",
      "lead": "A transformer has zero moving parts—it transfers AC power from one voltage level to another through a shared alternating magnetic field in a laminated silicon-steel core.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ideal Transformer, Reflected Impedance & OC/SC Lab Tests",
          "body": "Frequency NEVER changes across a transformer ($f_1 = f_2$), and ideal power stays equal ($V_1 I_1 = V_2 I_2$)—so stepping voltage UP steps current DOWN by the exact same ratio:",
          "formulas": [
            {
              "label": "Transformer EMF Equation & Ideal Turns Ratio ($a$)",
              "eq": "\\begin{aligned}E &= 4.44 f N \\Phi_m = 4.44 f N B_m A_c \\\\a &= \\frac{N_1}{N_2} = \\frac{V_1}{V_2} = \\frac{I_2}{I_1}\\end{aligned}",
              "vars": [
                [
                  "$E$",
                  "RMS induced voltage in a winding with $N$ turns (V); $4.44 = \\sqrt{2}\\pi$"
                ],
                [
                  "$f, \\Phi_m$",
                  "AC frequency (Hz) and peak core magnetic flux ($\\Phi_m = B_m A_c$, in Wb)"
                ],
                [
                  "$a$",
                  "transformation / turns ratio (primary turns $N_1$ divided by secondary turns $N_2$)"
                ],
                [
                  "$V_1, V_2, I_1, I_2$",
                  "primary & secondary RMS voltages and currents (note current ratio is **inverted**: $I_2/I_1 = a$!)"
                ]
              ],
              "steps": [
                "Use $E = 4.44 f N \\Phi_m$ to link voltage, turns, frequency, and peak core flux $\\Phi_m = B_m A_c$.",
                "Remember volts-per-turn ($E_1/N_1 = E_2/N_2 = 4.44 f \\Phi_m$) is **identical** on primary and secondary!",
                "Compute full-load rated currents cleanly from kVA: $I_1 = S/V_1$ and $I_2 = S/V_2$."
              ],
              "variations": [
                "**V/f constant flux rule:** Since $\\Phi_m \\propto V / f$, running a `60 Hz` transformer on `50 Hz` at the **same voltage** raises $\\Phi_m$ by $60/50 = 1.20\\times$, risking core saturation and overheating!",
                "**3-winding transformer:** Apparent power balance is $\\mathbf{I}_1 = \\frac{N_2}{N_1}\\mathbf{I}_2 + \\frac{N_3}{N_1}\\mathbf{I}_3$ (add secondary phasor currents reflected to primary!)."
              ],
              "example": "A $60\\text{ Hz}$ primary coil with $N_1 = 400$ turns carries peak flux $\\Phi_m = 0.015\\text{ Wb}$: induced RMS EMF is $E_1 = 4.44(60)(400)(0.015) = 1{,}598.4\\text{ V}$.",
              "trap": "Never plug **RMS** flux into $4.44 f N \\Phi_m$—$\\Phi_m$ is ALWAYS the **peak (maximum)** flux!",
              "problem": "A $60\\text{ Hz}$ transformer primary has $400$ turns and peak core flux $\\Phi_m = 0.015\\text{ Wb}$. Calculate its induced RMS EMF $E_1$—and state what happens to $\\Phi_m$ if the same voltage is applied at $50\\text{ Hz}$.",
              "answer": "$E_1 = 1{,}598.4\\text{ V}$; at $50\\text{ Hz}$ and the same voltage, $\\Phi_m$ increases by **$20\\%$** ($60/50 = 1.20\\times$), risking core saturation.",
              "walkthrough": "$E_1 = 4.44 f N_1 \\Phi_m = 4.44(60)(400)(0.015) = 1{,}598.4\\text{ V}$. Because $\\Phi_m = E/(4.44 f N) \\propto V/f$, reducing frequency $60 \\to 50\\text{ Hz}$ at fixed voltage raises peak flux $1.20\\times$."
            },
            {
              "label": "Reflected (Referred) Impedance Across a Transformer",
              "eq": "\\begin{aligned}\\mathbf{Z}_1' &= a^2 \\mathbf{Z}_2 = \\left(\\frac{N_1}{N_2}\\right)^2 \\mathbf{Z}_2 \\\\R_{\\text{eq}1} &= R_1 + a^2 R_2, \\quad X_{\\text{eq}1} = X_1 + a^2 X_2\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{Z}_1'$",
                  "secondary load or winding impedance referred to the primary side ($\\Omega$)"
                ],
                [
                  "$a$",
                  "turns ratio $N_1 / N_2 = V_1 / V_2$"
                ],
                [
                  "$R_{\\text{eq}1}, X_{\\text{eq}1}$",
                  "total equivalent resistance and leakage reactance lumped on the primary side ($\\Omega$)"
                ]
              ],
              "steps": [
                "Square the turns ratio $a^2 = (V_1/V_2)^2$.",
                "Moving impedance from **low-voltage to high-voltage** side ALWAYS makes it **bigger** ($\\times a^2$); moving HV $\\to$ LV makes it **smaller** ($\\div a^2$).",
                "Add primary and reflected secondary resistances together ($R_1 + a^2 R_2$) and reactances together ($X_1 + a^2 X_2$)."
              ],
              "variations": [
                "**Impedance matching (audio / RF):** To match an $8\\,\\Omega$ speaker to a $2{,}000\\,\\Omega$ amplifier output, pick turns ratio $a = \\sqrt{2{,}000 / 8} = \\sqrt{250} \\approx 15.81$.",
                "**Per-unit (%R, %X) shortcut:** Per-unit values are **identical** on BOTH primary and secondary sides—no $a^2$ conversion needed!"
              ],
              "example": "A $2{,}400/240\\text{ V}$ transformer ($a = 10$) feeds $\\mathbf{Z}_2 = 2 + j3\\,\\Omega$ on its $240\\text{ V}$ side. Seen from the $2{,}400\\text{ V}$ side: $\\mathbf{Z}_1' = 10^2(2 + j3) = 200 + j300\\,\\Omega$.",
              "trap": "Voltage scales by **$a$**, current scales by **$1/a$**, and impedance scales by **$a^2$**—never forget to **square** $a$!",
              "problem": "A $2{,}400/240\\text{ V}$ transformer feeds a secondary load $\\mathbf{Z}_2 = 2 + j3\\,\\Omega$ on its $240\\text{ V}$ side. Find the equivalent impedance seen from the $2{,}400\\text{ V}$ primary side.",
              "answer": "**$200 + j300\\,\\Omega$**.",
              "walkthrough": "Turns ratio $a = 2{,}400/240 = 10$. Impedance reflects by $a^2 = 100$: $\\mathbf{Z}_1' = 10^2(2 + j3) = 200 + j300\\,\\Omega$."
            },
            {
              "label": "Open-Circuit (OC) & Short-Circuit (SC) Tests",
              "eq": "\\begin{aligned}\\text{OC:}\\quad R_c &= \\frac{V_{\\text{oc}}^2}{P_{\\text{oc}}}, \\quad X_m = \\frac{V_{\\text{oc}}}{I_m} \\\\\\text{SC:}\\quad R_{\\text{eq}} &= \\frac{P_{\\text{sc}}}{I_{\\text{sc}}^2} \\\\Z_{\\text{eq}} &= \\frac{V_{\\text{sc}}}{I_{\\text{sc}}} \\\\X_{\\text{eq}} &= \\sqrt{Z_{\\text{eq}}^2 - R_{\\text{eq}}^2}\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{oc}}, R_c, X_m$",
                  "rated-voltage core loss (W), core-loss resistance ($\\Omega$), and magnetizing reactance ($\\Omega$, where $I_m = \\sqrt{I_{\\text{oc}}^2 - I_c^2}$ and $I_c = P_{\\text{oc}}/V_{\\text{oc}}$)"
                ],
                [
                  "$P_{\\text{sc}}, V_{\\text{sc}}, I_{\\text{sc}}$",
                  "full-load copper loss (W), reduced short-circuit voltage (typically $3\\text{–}8\\%$ of rated $V$), and rated test current (A)"
                ],
                [
                  "$R_{\\text{eq}}, X_{\\text{eq}}, Z_{\\text{eq}}$",
                  "equivalent winding resistance, leakage reactance, and impedance **on the side where the SC meters sit** ($\\Omega$)"
                ]
              ],
              "steps": [
                "**OC test (normally done on LV side at rated $V_{\\text{LV}}$):** Directly yields **core loss $P_c = P_{\\text{oc}}$** and shunt branch $R_c, X_m$ (referred to the tested LV side).",
                "**SC test (normally done on HV side at rated $I_{\\text{HV}}$):** Directly yields **full-load copper loss $P_{\\text{cu,fl}} = P_{\\text{sc}}$** (at rated $I$) and series branch $R_{\\text{eq}}, X_{\\text{eq}}$ (referred to the tested HV side).",
                "If you need all parameters on ONE side, reflect using $a^2$!"
              ],
              "variations": [
                "**SC test run at non-rated current $I_{\\text{test}}$:** Scale copper loss by current squared: $P_{\\text{cu,fl}} = P_{\\text{sc}}(I_{\\text{rated}} / I_{\\text{test}})^2$!",
                "**Why core loss is ignored in SC test:** Because $V_{\\text{sc}}$ is only ~$5\\%$ of rated voltage, core loss ($\\propto V^2$) is only $0.25\\%$ of normal—practically zero!"
              ],
              "example": "A $20\\text{ kVA}$, $2{,}400/240\\text{ V}$ unit gives OC (LV): $240\\text{ V}, 2\\text{ A}, 120\\text{ W} \\implies R_{c,\\text{LV}} = 240^2/120 = 480\\,\\Omega$; SC (HV, $I_{\\text{rated}} = 8.333\\text{ A}$): $80\\text{ V}, 8.333\\text{ A}, 250\\text{ W} \\implies R_{\\text{eq,HV}} = 250/8.333^2 = 3.60\\,\\Omega$, $Z_{\\text{eq,HV}} = 80/8.333 = 9.60\\,\\Omega$, $X_{\\text{eq,HV}} = \\sqrt{9.6^2 - 3.6^2} = 8.90\\,\\Omega$.",
              "trap": "OC parameters belong to the **LV** side and SC parameters belong to the **HV** side—always check which side the meters were connected to!",
              "problem": "A $20\\text{ kVA}$, $2{,}400/240\\text{ V}$ transformer gives OC test (on LV side): $240\\text{ V}, 2\\text{ A}, 120\\text{ W}$ and SC test (on HV side at rated $8.333\\text{ A}$): $80\\text{ V}, 8.333\\text{ A}, 250\\text{ W}$. Find core-loss resistance $R_c$ (LV side) and equivalent series resistance $R_{\\text{eq}}$ and reactance $X_{\\text{eq}}$ (HV side).",
              "answer": "$R_{c,\\text{LV}} = 480\\,\\Omega$; $R_{\\text{eq,HV}} = 3.60\\,\\Omega$, $X_{\\text{eq,HV}} = 8.90\\,\\Omega$.",
              "walkthrough": "OC (LV): $R_c = V_{\\text{oc}}^2/P_{\\text{oc}} = 240^2/120 = 480\\,\\Omega$. SC (HV): $R_{\\text{eq}} = 250/8.333^2 = 3.60\\,\\Omega$, $Z_{\\text{eq}} = 80/8.333 = 9.60\\,\\Omega$, and $X_{\\text{eq}} = \\sqrt{9.60^2 - 3.60^2} = 8.90\\,\\Omega$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Regulation, Efficiency, Autotransformers & 3-Phase Banks",
          "body": "These five cards cover the single highest-frequency calculation problems across Excel's AC Machinery 2 and PRC board exams:",
          "formulas": [
            {
              "label": "Transformer Voltage Regulation (Lagging vs. Leading PF)",
              "eq": "\\begin{aligned}\\%\\text{VR} &\\approx \\frac{I(R_{\\text{eq}}\\cos\\theta \\pm X_{\\text{eq}}\\sin\\theta)}{V} \\times 100\\% \\\\\\%\\text{VR} &\\approx \\%R\\cos\\theta \\pm \\%X\\sin\\theta\\end{aligned}",
              "vars": [
                [
                  "$\\%\\text{VR}$",
                  "percent voltage regulation: $(V_{\\text{NL}} - V_{\\text{FL}})/V_{\\text{FL}} \\times 100\\%$"
                ],
                [
                  "$\\%R, \\%X$",
                  "percent resistance ($I R_{\\text{eq}}/V \\times 100\\%$) and percent reactance ($I X_{\\text{eq}}/V \\times 100\\%$)"
                ],
                [
                  "$\\pm$",
                  "use **$+$** for **lagging** (inductive) PF; use **$-$** for **leading** (capacitive) PF!"
                ]
              ],
              "steps": [
                "Compute $\\cos\\theta = \\text{PF}$ and $\\sin\\theta = \\sqrt{1 - \\text{PF}^2}$.",
                "Pick **$+$** for lagging loads, **$-$** for leading loads, and $0$ for unity PF ($\\sin\\theta = 0$).",
                "Plug into $\\%R\\cos\\theta \\pm \\%X\\sin\\theta$ (for exact phasor VR, compute $|V_{\\text{FL}}\\angle 0^\\circ + I\\angle\\mp\\theta\\cdot(R_{\\text{eq}} + j X_{\\text{eq}})|$)."
              ],
              "variations": [
                "**Zero voltage regulation condition:** Occurs ONLY at a **leading** PF where $\\tan\\theta = R_{\\text{eq}} / X_{\\text{eq}}$.",
                "**Maximum positive voltage regulation:** Occurs at a **lagging** PF matching the impedance angle $\\tan\\theta = X_{\\text{eq}} / R_{\\text{eq}}$ (giving $\\%\\text{VR}_{\\max} = \\%Z$!)."
              ],
              "example": "A transformer has $\\%R = 1.5\\%$ and $\\%X = 4.0\\%$. At $0.80$ **lagging** PF: $\\%\\text{VR} = 1.5(0.8) + 4.0(0.6) = +3.60\\%$. At $0.80$ **leading** PF: $\\%\\text{VR} = 1.5(0.8) - 4.0(0.6) = -1.20\\%$ (voltage rises under load!).",
              "trap": "A **negative** voltage regulation means terminal voltage **rises** under load—this happens ONLY with a **leading (capacitive)** power factor!",
              "problem": "A transformer has $\\%R = 1.5\\%$ and $\\%X = 4.0\\%$. Compare its approximate full-load percent voltage regulation at $0.80$ **lagging** PF versus $0.80$ **leading** PF.",
              "answer": "$+3.60\\%$ at $0.80$ lagging PF; **$-1.20\\%$** at $0.80$ leading PF (terminal voltage rises under leading load).",
              "walkthrough": "With $\\cos\\theta = 0.80$ and $\\sin\\theta = 0.60$: lagging gives $1.5(0.8) + 4.0(0.6) = +3.60\\%$; leading flips the sign on $\\%X\\sin\\theta$: $1.5(0.8) - 4.0(0.6) = -1.20\\%$."
            },
            {
              "label": "Transformer Efficiency & Maximum Efficiency Load ($x$)",
              "eq": "\\begin{aligned}\\eta &= \\frac{x\\, S\\,\\cos\\theta}{x\\, S\\,\\cos\\theta + P_c + x^2 P_{\\text{cu,fl}}} \\times 100\\% \\\\x_{\\max\\eta} &= \\sqrt{\\frac{P_c}{P_{\\text{cu,fl}}}}, \\quad S_{\\max\\eta} = x_{\\max\\eta} S_{\\text{rated}}\\end{aligned}",
              "vars": [
                [
                  "$x$",
                  "fraction of rated full-load kVA ($x = S_{\\text{load}} / S_{\\text{rated}}$, e.g. `0.5` for half load)"
                ],
                [
                  "$S, \\cos\\theta$",
                  "rated apparent power (VA or kVA) and load power factor"
                ],
                [
                  "$P_c, P_{\\text{cu,fl}}$",
                  "constant iron core loss (W) and full-load copper loss at $x = 1$ (W)"
                ]
              ],
              "steps": [
                "Keep $S$, $P_c$, and $P_{\\text{cu,fl}}$ in the **same power unit** (all W or all kW/kVA!).",
                "Notice core loss $P_c$ does NOT change with $x$, while copper loss scales as **$x^2 P_{\\text{cu,fl}}$**!",
                "For maximum efficiency, set $x^2 P_{\\text{cu,fl}} = P_c \\implies x = \\sqrt{P_c / P_{\\text{cu,fl}}}$ (note: $x_{\\max\\eta}$ does NOT depend on power factor!)."
              ],
              "variations": [
                "**Copper loss at fractional load $x$:** At half load ($x = 0.5$), copper loss drops to **$1/4$** ($0.25 P_{\\text{cu,fl}}$) while core loss stays $100\\%$!",
                "**Highest possible efficiency overall:** Occurs at $x = \\sqrt{P_c/P_{\\text{cu,fl}}}$ AND **unity power factor** ($\\cos\\theta = 1$)."
              ],
              "example": "A $50\\text{ kVA}$ transformer has $P_c = 400\\text{ W}$ and $P_{\\text{cu,fl}} = 900\\text{ W}$. Max efficiency occurs at $x = \\sqrt{400/900} = 2/3$ ($S = 33.33\\text{ kVA}$). At $0.8$ PF: $P_{\\text{out}} = 33.33(0.8) = 26.67\\text{ kW}$, losses $= 0.4 + 0.4 = 0.8\\text{ kW}$, so $\\eta_{\\max} = 26.67/27.47 = 97.09\\%$.",
              "trap": "Never forget to **square** $x$ on copper loss ($x^2 P_{\\text{cu,fl}}$)—and remember $S$ is in kVA while $P_c, P_{\\text{cu}}$ are often given in Watts!",
              "problem": "A $50\\text{ kVA}$ transformer has core loss $P_c = 400\\text{ W}$ and full-load copper loss $P_{\\text{cu,fl}} = 900\\text{ W}$. Find the kVA load at maximum efficiency and $\\eta_{\\max}$ at $0.80$ PF.",
              "answer": "$S_{\\max\\eta} = 33.33\\text{ kVA}$ ($x = 2/3$); $\\eta_{\\max} = 97.09\\%$.",
              "walkthrough": "$x = \\sqrt{400/900} = 2/3$, so $S = 50(2/3) = 33.33\\text{ kVA}$ and $P_{\\text{out}} = 33.33(0.80) = 26.67\\text{ kW}$. At max efficiency, copper loss equals core loss ($0.4 + 0.4 = 0.8\\text{ kW}$), giving $\\eta_{\\max} = 26.67/(26.67 + 0.80) = 97.09\\%$."
            },
            {
              "label": "All-Day (24-Hour Energy) Efficiency",
              "eq": "\\begin{aligned}\\eta_{\\text{all-day}} &= \\frac{E_{\\text{out}}}{E_{\\text{out}} + 24 P_c + E_{\\text{cu}}} \\times 100\\% \\\\E_{\\text{out}} &= \\sum P_{\\text{out},i}\\,t_i, \\quad E_{\\text{cu}} = \\sum x_i^2 P_{\\text{cu,fl}}\\,t_i\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{out},i}, t_i$",
                  "output power (kW) delivered during period $i$ lasting $t_i$ hours (all $t_i$ sum to $24\\text{ h}$)"
                ],
                [
                  "$24 P_c$",
                  "24-hour core energy loss—core stays energized **all 24 hours**, even at no load! (kWh)"
                ],
                [
                  "$x_i^2 P_{\\text{cu,fl}} t_i$",
                  "copper energy loss during period $i$ where $x_i = S_i / S_{\\text{rated}} = P_i / (S_{\\text{rated}} \\cdot \\text{PF}_i)$ (kWh)"
                ]
              ],
              "steps": [
                "Compute total output energy $E_{\\text{out}} = \\sum P_{\\text{out},i} t_i$ (in kWh) over the 24-hour schedule.",
                "Compute 24-hour core loss energy $E_c = 24 \\times P_c$ (NEVER skip the no-load hours for $P_c$!).",
                "For each loaded block, find load kVA fraction $x_i = P_i / (S_{\\text{rated}} \\cdot \\text{PF}_i)$ and sum $E_{\\text{cu}} = \\sum x_i^2 P_{\\text{cu,fl}} t_i$, then divide $E_{\\text{out}} / (E_{\\text{out}} + E_c + E_{\\text{cu}})$."
              ],
              "variations": [
                "**Distribution vs. Power transformers:** Pole distribution transformers stay energized 24/7 with many light-load hours, so they are designed for **low core loss** (max $\\eta$ around $50\\%$ load) to maximize all-day efficiency!",
                "**Power factor trap in load schedule:** If a block says '`25 kW` at `0.8 PF`' on a `50 kVA` unit, $S_i = 25/0.8 = 31.25\\text{ kVA}$, so $x_i = 31.25/50 = 0.625$—NOT $25/50$!"
              ],
              "example": "A $50\\text{ kVA}$ unit ($P_c = 0.4\\text{ kW}$, $P_{\\text{cu,fl}} = 0.9\\text{ kW}$) runs at $50\\text{ kW}$ (UPF) for $8\\text{ h}$, $25\\text{ kW}$ (UPF) for $8\\text{ h}$, and no load for $8\\text{ h}$: $E_{\\text{out}} = 50(8) + 25(8) = 600\\text{ kWh}$, $E_c = 24(0.4) = 9.6\\text{ kWh}$, $E_{\\text{cu}} = 0.9(8) + (0.5^2)(0.9)(8) = 9.0\\text{ kWh}$, giving $\\eta_{\\text{all-day}} = 600 / 618.6 = 96.99\\%$.",
              "trap": "Core loss runs for **all 24 hours** even during the no-load period—and if a schedule block has $\\text{PF} < 1$, divide kW by PF before computing $x_i$!",
              "problem": "A $50\\text{ kVA}$ transformer ($P_c = 0.4\\text{ kW}$, $P_{\\text{cu,fl}} = 0.9\\text{ kW}$) supplies $50\\text{ kW}$ (UPF) for $8\\text{ h}$, $25\\text{ kW}$ (UPF) for $8\\text{ h}$, and stays energized at no load for $8\\text{ h}$. Calculate its 24-hour all-day efficiency.",
              "answer": "**$96.99\\%$**.",
              "walkthrough": "$E_{\\text{out}} = 50(8) + 25(8) = 600\\text{ kWh}$. Core energy runs all 24 h: $E_c = 24(0.4) = 9.6\\text{ kWh}$. Copper energy: $E_{\\text{cu}} = 0.9(1^2)(8) + 0.9(0.5^2)(8) = 7.2 + 1.8 = 9.0\\text{ kWh}$. $\\eta_{\\text{all-day}} = 600/(600 + 9.6 + 9.0) = 96.99\\%$."
            },
            {
              "label": "Autotransformer Rating Boost, Conducted Power & Copper Saving",
              "eq": "\\begin{aligned}S_{\\text{auto}} &= S_{\\text{2w}}\\,\\frac{V_H}{V_H - V_L} \\\\\\frac{P_{\\text{cond}}}{P_{\\text{tot}}} &= \\frac{V_L}{V_H}, \\quad \\text{Cu saved} = \\frac{V_L}{V_H}\\end{aligned}",
              "vars": [
                [
                  "$S_{\\text{auto}}, S_{\\text{2w}}$",
                  "new kVA rating as an autotransformer vs. original 2-winding rating (kVA)"
                ],
                [
                  "$V_H, V_L$",
                  "high-side and low-side terminal voltages of the autotransformer (V)"
                ],
                [
                  "$P_{\\text{cond}}, P_{\\text{trans}}$",
                  "power carried directly through copper wire (conducted, $V_L/V_H$) vs. magnetically induced (transformed, $1 - V_L/V_H$)"
                ]
              ],
              "steps": [
                "When reconnecting a 2-winding transformer ($V_1/V_2$) as an **additive** autotransformer, put the coils in series so $V_H = V_1 + V_2$ and $V_L = V_1$ (or $V_2$).",
                "Compute new rating $S_{\\text{auto}} = S_{\\text{2w}} \\cdot V_H / (V_H - V_L)$ (equivalently $V_H \\times I_{\\text{series coil}}$!).",
                "Find conducted fraction $= V_L / V_H$, magnetically transformed fraction $= (V_H - V_L)/V_H$, and copper saving $= V_L / V_H$."
              ],
              "variations": [
                "**Biggest advantage:** Higher kVA capacity, higher efficiency, lower voltage regulation, and less copper when $V_L / V_H$ is close to `1`!",
                "**Biggest drawback:** **No electrical isolation** between HV and LV sides—if the common winding opens, full HV appears directly on the LV load!"
              ],
              "example": "A $10\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding transformer reconnected as a $2{,}640/2{,}400\\text{ V}$ autotransformer has $S_{\\text{auto}} = 10 \\times \\frac{2{,}640}{2{,}640 - 2{,}400} = 110\\text{ kVA}$—with $2{,}400/2{,}640 = 90.91\\%$ conducted directly and only $10\\text{ kVA}$ magnetically transformed!",
              "trap": "Always verify which winding is the **series** winding (whose voltage is $V_H - V_L$)—reconnecting the same $2{,}400/240\\text{ V}$ unit as $2{,}640/240\\text{ V}$ gives only $11\\text{ kVA}$, NOT $110\\text{ kVA}$!",
              "problem": "A $10\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding transformer is reconnected additively as a $2{,}640/2{,}400\\text{ V}$ autotransformer. Find its new kVA rating and what percentage of full-load power is conducted directly through the winding.",
              "answer": "**$110\\text{ kVA}$**; **$90.91\\%$** conducted directly ($100\\text{ kVA}$ conducted, $10\\text{ kVA}$ magnetically transformed).",
              "walkthrough": "$S_{\\text{auto}} = 10 \\times 2{,}640/(2{,}640 - 2{,}400) = 10(11) = 110\\text{ kVA}$. Conducted fraction is $V_L/V_H = 2{,}400/2{,}640 = 90.91\\%$."
            },
            {
              "label": "Three-Phase Banks: Open-Delta (V–V) & Scott (T–T)",
              "eq": "\\begin{aligned}S_{VV} &= \\frac{S_{\\Delta\\Delta}}{\\sqrt{3}} = 0.577\\,S_{\\Delta\\Delta} = \\sqrt{3}\\,S_{\\text{unit}} \\\\N_{\\text{teaser}} &= \\frac{\\sqrt{3}}{2}\\,N_{\\text{main}} = 0.866\\,N_{\\text{main}}\\end{aligned}",
              "vars": [
                [
                  "$S_{VV}, S_{\\Delta\\Delta}$",
                  "3-phase kVA capacity of an Open-Delta (2 units) vs. Closed-Delta (3 units) bank"
                ],
                [
                  "$S_{\\text{unit}}$",
                  "single-phase kVA rating of one individual transformer ($S_{VV} = \\sqrt{3}\\,S_{\\text{unit}}$)"
                ],
                [
                  "$N_{\\text{teaser}}, N_{\\text{main}}$",
                  "primary turns of the **Teaser** ($86.6\\%$ tap) and center-tapped **Main** transformer in a Scott (T–T) 3-to-2 phase bank"
                ]
              ],
              "steps": [
                "If one unit fails in a closed $\\Delta$–$\\Delta$ bank of three $S_{\\text{unit}}$ transformers, the remaining two form an **Open-Delta (V–V)** bank.",
                "Capacity drops to **$57.7\\%$** ($1/\\sqrt{3}$) of the original 3-unit bank, which is **$86.6\\%$** ($\\sqrt{3}/2$) of the two remaining units' combined rating ($S_{VV} = \\sqrt{3}\\,S_{\\text{unit}}$)!",
                "For a **Scott (T–T)** connection converting 3-phase to 2-phase (or vice versa): Main unit is center-tapped (`50%`) and Teaser unit uses the **`86.6%`** ($\\sqrt{3}/2$) tap."
              ],
              "variations": [
                "**3-phase connection phase shifts:** $Y$–$Y$ and $\\Delta$–$\\Delta$ have **$0^\\circ$** phase shift; $Y$–$\\Delta$ and $\\Delta$–$Y$ introduce a **$30^\\circ$** phase shift (cannot be paralleled with $0^\\circ$ banks!).",
                "**Open-Delta utilization factor:** $S_{VV} / (2 S_{\\text{unit}}) = \\sqrt{3}/2 = 0.866$ ($86.6\\%$) because each unit carries full line current while phase voltage and current are $30^\\circ$ apart even at UPF!"
              ],
              "example": "Three $50\\text{ kVA}$ transformers in $\\Delta$–$\\Delta$ supply $150\\text{ kVA}$. If one unit is removed for repair, the Open-Delta bank supplies $S_{VV} = 150 / \\sqrt{3} = \\sqrt{3}(50) \\approx 86.60\\text{ kVA}$ ($57.7\\%$ of $150\\text{ kVA}$, or $86.6\\%$ of the remaining $100\\text{ kVA}$).",
              "trap": "Do NOT confuse the two Open-Delta percentages: **$57.7\\%$** compares to the original **3-unit** bank; **$86.6\\%$** compares to the remaining **2 units**!",
              "problem": "Three $50\\text{ kVA}$ transformers operate in closed $\\Delta$–$\\Delta$ ($150\\text{ kVA}$ total). If one unit is taken out of service, what continuous 3-phase kVA can the remaining two units supply in Open-Delta (V–V)?",
              "answer": "**$86.60\\text{ kVA}$** ($57.7\\%$ of the original 3-unit bank, or $86.6\\%$ of the two remaining units).",
              "walkthrough": "$S_{VV} = S_{\\Delta\\Delta}/\\sqrt{3} = 150/\\sqrt{3} = \\sqrt{3}(50) \\approx 86.60\\text{ kVA}$."
            },
            {
              "label": "Transformer Tap Changers & Parallel Load Sharing",
              "eq": "\\begin{aligned}\\frac{S_1}{S_2} &= \\frac{S_{r1}/Z_{\\text{pu},1}}{S_{r2}/Z_{\\text{pu},2}} \\quad (\\text{equal } X/R \\text{ and turns ratio}) \\\\S_1 &= S_L\\,\\frac{Z_2}{Z_1 + Z_2}, \\quad S_2 = S_L\\,\\frac{Z_1}{Z_1 + Z_2}\\end{aligned}",
              "vars": [
                [
                  "$S_1, S_2$",
                  "kVA load carried by parallel Transformer 1 and Transformer 2 feeding total load $S_L$"
                ],
                [
                  "$S_{r1}, S_{r2}$",
                  "nameplate kVA ratings of each transformer"
                ],
                [
                  "$Z_{\\text{pu},1}, Z_{\\text{pu},2}$",
                  "per-unit impedances on each unit's own nameplate base (lower $\\%Z$ unit picks up a larger share!)"
                ],
                [
                  "$Z_1, Z_2$",
                  "actual ohmic impedances (or per-unit impedances on a **common** base) of each parallel unit"
                ]
              ],
              "steps": [
                "**Parallel sharing rule:** Convert both impedances to a common base (or use $S_1/S_2 = (S_{r1}/Z_{\\text{pu},1}) / (S_{r2}/Z_{\\text{pu},2})$).",
                "Check which unit hits $100\\%$ of its own rating first—the unit with the **smaller per-unit impedance** always limits maximum bank loading!",
                "**Tap changers:** Taps are placed on the **high-voltage (HV) winding** because HV current is lower (smaller switch contacts) and more turns give finer voltage steps. To **raise** secondary voltage on a fixed HV supply, select a tap with **fewer HV turns** (lowering $N_1/N_2$)."
              ],
              "variations": [
                "**Equal kVA ratings ($S_{r1} = S_{r2}$):** Load splits inversely with per-unit impedance: $S_1/S_2 = Z_{\\text{pu},2}/Z_{\\text{pu},1}$.",
                "**Off-circuit vs. OLTC:** An off-circuit tap changer (OCTC) must be de-energized before switching; an On-Load Tap Changer (OLTC) uses transition resistors/reactors to switch taps under load without interrupting service or dead-shorting adjacent taps."
              ],
              "example": "Two $500\\text{ kVA}$ transformers with identical turns ratios and $X/R$ ratios have $\\%Z_1 = 4\\%$ and $\\%Z_2 = 6\\%$. Sharing $S_L = 800\\text{ kVA}$: $S_1 = 800 \\times 6/(4+6) = 480\\text{ kVA}$ and $S_2 = 800 \\times 4/(4+6) = 320\\text{ kVA}$. Unit 1 ($4\\%$) reaches its $500\\text{ kVA}$ limit first (when $S_L = 833.3\\text{ kVA}$), even though combined nameplate is $1{,}000\\text{ kVA}$!",
              "trap": "To **boost** secondary output voltage with an HV tap changer, you **decrease** the active HV turns $N_1$ (making $V_2 = V_1(N_2/N_1)$ larger)—not increase $N_1$!",
              "problem": "Two identical-ratio $500\\text{ kVA}$ transformers with $\\%Z_1 = 4\\%$ and $\\%Z_2 = 6\\%$ (same $X/R$) operate in parallel serving an $800\\text{ kVA}$ load. How much kVA does each unit carry, which unit overloads first as load grows, and why are tap changers mounted on the HV winding?",
              "answer": "Unit 1 ($4\\%$) carries **$480\\text{ kVA}$** and Unit 2 ($6\\%$) carries **$320\\text{ kVA}$**; Unit 1 (lower $\\%Z$) overloads first at $833.3\\text{ kVA}$ total load. Tap changers sit on the **HV side** for lower switching current and finer voltage steps.",
              "walkthrough": "With equal kVA ratings, loads divide inversely to $\\%Z$: $S_1 = 800 \\times 6/(4+6) = 480\\text{ kVA}$ and $S_2 = 800 \\times 4/(4+6) = 320\\text{ kVA}$. Unit 1 hits $500\\text{ kVA}$ when $S_2 = 500(4/6) = 333.3\\text{ kVA}$ (total $833.3\\text{ kVA}$). Putting taps on the HV winding cuts contact arc duty because $I_{\\text{HV}} \\ll I_{\\text{LV}}$."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-induction",
      "heading": "4. Three-Phase Induction Motors: Slip, Power Flow & Torque",
      "lead": "The 3-phase induction motor is the workhorse of industry: 3-phase stator currents create a smoothly spinning magnetic field ($N_s$) that drags the rotor along slightly slower ($N_r < N_s$) by electromagnetic induction—no brushes needed!",
      "blocks": [
        {
          "type": "concept",
          "title": "Slip, Rotor Power Flow, Torque & Reduced-Voltage Starting",
          "body": "Most induction-motor power-flow problems reduce directly to the **1 : s : (1 - s)** rotor power ratio:",
          "formulas": [
            {
              "label": "Synchronous Speed ($N_s$), Slip ($s$) & Rotor Frequency ($f_r$)",
              "eq": "N_s = \\frac{120 f}{P}, \\quad s = \\frac{N_s - N_r}{N_s}, \\quad f_r = s f",
              "vars": [
                [
                  "$N_s, N_r$",
                  "stator magnetic field speed (synchronous speed) and actual rotor shaft speed (RPM)"
                ],
                [
                  "$f, P$",
                  "stator AC supply frequency (Hz) and total number of stator poles (always even: 2, 4, 6, 8...)"
                ],
                [
                  "$s$",
                  "per-unit slip (`0` at synchronous speed, `1` at standstill / locked rotor; typically `0.02–0.05` at full load)"
                ],
                [
                  "$f_r$",
                  "frequency of AC currents induced inside the spinning rotor bars (Hz; also $E_r = s E_{br}$, $X_r = s X_{20}$)"
                ]
              ],
              "steps": [
                "Compute synchronous speed $N_s = 120 f / P$ (at $60\\text{ Hz}$: 2-pole = `3600`, 4-pole = `1800`, 6-pole = `1200`, 8-pole = `900 rpm`).",
                "Find slip $s = (N_s - N_r) / N_s$ (or rotor speed $N_r = N_s(1 - s)$).",
                "Multiply $f_r = s f$ for rotor current frequency (very low, ~`1–3 Hz` at full load!)."
              ],
              "variations": [
                "**Finding $P$ when only $N_r$ and $f$ are given:** Pick the smallest standard $N_s = 120f/P$ sitting just **above** $N_r$ (e.g. $N_r = 1{,}746\\text{ rpm}$ at $60\\text{ Hz} \\implies N_s = 1{,}800\\text{ rpm} \\implies P = 4$ poles!).",
                "**Reversing direction:** Swap **any two** of the three stator supply leads to reverse the spinning magnetic field."
              ],
              "example": "A 4-pole, $60\\text{ Hz}$ induction motor runs at $N_r = 1{,}746\\text{ rpm}$: $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$, slip $s = (1{,}800 - 1{,}746)/1{,}800 = 0.03$ ($3\\%$), and rotor frequency $f_r = 0.03(60) = 1.8\\text{ Hz}$.",
              "trap": "Always divide $(N_s - N_r)$ by **$N_s$** (NOT $N_r$!), and remember at standstill ($N_r = 0$) slip is **$s = 1$** ($f_r = f$).",
              "problem": "A 4-pole, $60\\text{ Hz}$ three-phase induction motor runs at a steady shaft speed of $1{,}746\\text{ rpm}$. Calculate its synchronous speed $N_s$, per-unit slip $s$, and induced rotor current frequency $f_r$.",
              "answer": "$N_s = 1{,}800\\text{ rpm}$, $s = 0.03$ ($3.0\\%$), and $f_r = 1.8\\text{ Hz}$.",
              "walkthrough": "$N_s = 120(60)/4 = 1{,}800\\text{ rpm}$. Slip $s = (1{,}800 - 1{,}746)/1{,}800 = 0.03$ ($3\\%$), so rotor frequency is $f_r = sf = 0.03(60) = 1.8\\text{ Hz}$."
            },
            {
              "label": "Mechanical Load Increase at Fixed Supply Frequency",
              "eq": "\\begin{aligned}N_s &= \\frac{120 f}{P} = \\text{constant} \\\\T_{\\text{load}} \\uparrow &\\implies N_r \\downarrow \\implies s \\uparrow \\implies f_r = sf \\uparrow,\\; I_2 \\uparrow\\end{aligned}",
              "vars": [
                [
                  "$N_s$",
                  "stator rotating-field speed—fixed strictly by supply frequency $f$ and pole count $P$"
                ],
                [
                  "$N_r, s$",
                  "rotor shaft speed (drops slightly under heavier load) and slip $s = (N_s - N_r)/N_s$ (increases)"
                ],
                [
                  "$E_r, I_2$",
                  "induced rotor EMF ($s E_{br}$) and rotor bar current (both rise with slip in the stable motoring region)"
                ]
              ],
              "steps": [
                "Check whether supply frequency $f$ and pole count $P$ changed; if both are fixed, **$N_s$ cannot change**.",
                "When shaft load torque rises above developed torque, the rotor slows slightly ($N_r \\downarrow$), widening the relative speed gap $(N_s - N_r)$.",
                "Higher slip $s$ raises induced rotor EMF ($sE_{br}$), rotor frequency ($sf$), rotor current $I_2$, developed torque (until $T_{\\text{dev}} = T_{\\text{load}}$ again), and stator input current."
              ],
              "variations": [
                "**Stable vs. unstable side of the torque–slip curve:** In normal operation ($0 < s < s_{\\max T}$), higher slip produces **more** torque, stabilizing speed. Past breakdown slip ($s > s_{\\max T}$), further slowdown lowers torque and the motor stalls.",
                "**Rotor copper loss response:** Because $P_{\\text{rcu}} = s P_{\\text{ag}}$, heavier load raises both $s$ and $P_{\\text{ag}}$, heating the rotor bars faster."
              ],
              "example": "A 4-pole, $60\\text{ Hz}$ motor running lightly loaded at $1{,}782\\text{ rpm}$ ($s = 1.0\\%$, $f_r = 0.6\\text{ Hz}$) picks up rated conveyor load and settles at $1{,}728\\text{ rpm}$: $N_s$ remains $1{,}800\\text{ rpm}$, slip climbs to $4.0\\%$, $f_r$ rises to $2.4\\text{ Hz}$, and stator/rotor currents increase to match the load torque.",
              "trap": "Do not think heavier shaft load slows down the **synchronous speed $N_s$**—$N_s$ depends strictly on $f$ and $P$, never on shaft torque!",
              "problem": "A 4-pole, $60\\text{ Hz}$ induction motor runs steadily at $1{,}782\\text{ rpm}$ under light load. Mechanical shaft load then increases while supply voltage, frequency, and pole count remain constant (within the stable operating region), bringing speed to $1{,}728\\text{ rpm}$. What happens to $N_s$, $N_r$, slip $s$, rotor frequency $f_r$, and stator current?",
              "answer": "$N_s$ stays **unchanged** at $1{,}800\\text{ rpm}$; $N_r$ **decreases** ($1{,}782 \\to 1{,}728\\text{ rpm}$); slip $s$ **increases** ($1.0\\% \\to 4.0\\%$); rotor frequency $f_r$ **increases** ($0.6 \\to 2.4\\text{ Hz}$); rotor and stator currents **increase** to develop the higher required torque.",
              "walkthrough": "Fixed $f = 60\\text{ Hz}$ and $P = 4$ lock $N_s = 1{,}800\\text{ rpm}$. Extra shaft torque briefly decelerates the rotor, increasing relative flux-cutting speed $(N_s - N_r)$ so slip rises from $1\\%$ to $4\\%$. Higher slip increases rotor EMF, frequency ($0.04 \\times 60 = 2.4\\text{ Hz}$), and current until developed torque matches the heavier load."
            },
            {
              "label": "Rotor Driven Above Synchronous Speed",
              "eq": "\\begin{aligned}N_r > N_s &\\implies s = \\frac{N_s - N_r}{N_s} < 0 \\\\P_{\\text{ag}} < 0 &\\;(\\text{real power to grid}), \\quad Q_{\\text{in}} > 0 \\;(\\text{magnetizing VARs from grid})\\end{aligned}",
              "vars": [
                [
                  "$s < 0$",
                  "negative slip occurring whenever an external prime mover or overhauling load spins the rotor faster than $N_s$"
                ],
                [
                  "$P_{\\text{ag}} < 0$",
                  "reversed air-gap real power flow—mechanical input on the shaft converts to electrical power sent back into the AC bus"
                ],
                [
                  "$Q_{\\text{in}} > 0$",
                  "lagging magnetizing reactive power still drawn from the grid (or local capacitors) to sustain the air-gap magnetic field"
                ]
              ],
              "steps": [
                "Plug $N_r > N_s$ directly into $s = (N_s - N_r)/N_s$ and keep the **minus sign**.",
                "Because rotor bars now overtake the stator field in the **opposite** relative direction, induced rotor current reverses phase, flipping electromagnetic torque into a **braking** torque that opposes the external drive.",
                "Identify the resulting power flows: **real power $P$ reverses** (delivered to the grid as an induction generator / regenerative brake), while **lagging reactive power $Q$ is still absorbed** from the grid to excite the core."
              ],
              "variations": [
                "**Three complete slip zones:** $0 < s \\le 1$ = **motoring**; $s < 0$ ($N_r > N_s$) = **generating / regenerative braking**; $s > 1$ ($N_r < 0$, spinning opposite to stator field) = **plugging / counter-current braking**.",
                "**Grid loss on a stand-alone induction generator:** Without an AC bus (or self-excitation capacitor bank) to supply lagging reactive power $Q$, air-gap flux collapses and voltage drops to zero."
              ],
              "example": "A 4-pole, $60\\text{ Hz}$ induction machine tied to the grid is driven by a small hydro turbine to $1{,}836\\text{ rpm}$: $s = (1{,}800 - 1{,}836)/1{,}800 = -0.02$ ($-2.0\\%$). Rotor frequency magnitude is $|s|f = 1.2\\text{ Hz}$; the machine acts as an **induction generator**, pushing real power into the grid while drawing lagging VARs from the grid.",
              "trap": "Negative slip reverses **real power ($P$)** flow into the grid, but an ordinary induction machine still **absorbs lagging reactive power ($Q$)**—it cannot generate leading VARs on its own!",
              "problem": "While still connected to a live $60\\text{ Hz}$ grid, the 4-pole machine from above is driven externally by a descending crane load (or turbine) to $1{,}836\\text{ rpm}$. Calculate the slip $s$, identify the machine's operating mode, and state the direction of both real power ($P$) and reactive power ($Q$).",
              "answer": "$s = \\mathbf{-0.02}$ ($-2.0\\%$); operates as an **induction generator / regenerative brake**; **real power $P$ reverses into the grid**, while **lagging reactive power $Q$ is still absorbed from the grid**.",
              "walkthrough": "With $N_s = 1{,}800\\text{ rpm}$ and $N_r = 1{,}836\\text{ rpm}$, $s = (1{,}800 - 1{,}836)/1{,}800 = -0.02$. Because the rotor outruns the stator field, flux cutting reverses sign, producing opposing (regenerative braking) torque that sends real power back into the grid while the stator still draws magnetizing reactive current."
            },
            {
              "label": "Induction Motor Rotor Power Flow Ratio ($1 : s : 1 - s$)",
              "eq": "\\begin{aligned}P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} &= 1 : s : (1 - s) \\\\P_{\\text{rcu}} &= s P_{\\text{ag}}, \\quad P_{\\text{dev}} = (1 - s) P_{\\text{ag}}\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{ag}}$",
                  "air-gap power crossing from stator to rotor ($P_{\\text{in}} - P_{\\text{scu}} - P_{\\text{core}}$, W)"
                ],
                [
                  "$P_{\\text{rcu}}$",
                  "rotor copper ($I_2^2 R_2$) heat loss inside rotor bars (W)"
                ],
                [
                  "$P_{\\text{dev}}$",
                  "gross mechanical power developed on the rotor (W); also $P_{\\text{rcu}} = \\frac{s}{1 - s} P_{\\text{dev}}$"
                ]
              ],
              "steps": [
                "Follow the power waterfall: $P_{\\text{in}} \\xrightarrow{-P_{\\text{scu}}, -P_{\\text{core}}} P_{\\text{ag}} \\xrightarrow{-P_{\\text{rcu}}} P_{\\text{dev}} \\xrightarrow{-P_{\\text{rot}}} P_{\\text{sh}}$.",
                "Once you know ANY ONE of $(P_{\\text{ag}}, P_{\\text{rcu}}, P_{\\text{dev}})$ plus slip $s$, get the other two instantly from $1 : s : (1 - s)$!",
                "Subtract friction + windage ($P_{\\text{rot}}$) from $P_{\\text{dev}}$ to get net shaft output $P_{\\text{sh}}$."
              ],
              "variations": [
                "**Rotor efficiency:** Ignoring friction/windage, internal rotor conversion efficiency is simply **$P_{\\text{dev}} / P_{\\text{ag}} = 1 - s$** (that is why high-slip motors run hot and inefficient!).",
                "**Equivalent rotor load resistor:** In the per-phase circuit, total rotor branch resistance $R_2/s$ splits into actual copper $R_2$ plus mechanical load $R_2(1 - s)/s$."
              ],
              "example": "With air-gap power $P_{\\text{ag}} = 20\\text{ kW}$ at slip $s = 0.03$: rotor copper loss is $P_{\\text{rcu}} = 0.03(20{,}000) = 600\\text{ W}$ and developed mechanical power is $P_{\\text{dev}} = 0.97(20{,}000) = 19{,}400\\text{ W}$.",
              "trap": "When given $P_{\\text{dev}}$ (NOT $P_{\\text{ag}}$!), rotor copper loss is **$P_{\\text{rcu}} = \\frac{s}{1-s} P_{\\text{dev}}$**—NOT $s P_{\\text{dev}}$!",
              "problem": "A 3-phase induction motor receives air-gap power $P_{\\text{ag}} = 20\\text{ kW}$ at $3\\%$ slip. Find rotor copper loss $P_{\\text{rcu}}$ and gross developed mechanical power $P_{\\text{dev}}$.",
              "answer": "$P_{\\text{rcu}} = 600\\text{ W}$; $P_{\\text{dev}} = 19{,}400\\text{ W}$.",
              "walkthrough": "From $P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} = 1 : s : (1 - s)$: $P_{\\text{rcu}} = 0.03(20{,}000) = 600\\text{ W}$ and $P_{\\text{dev}} = 0.97(20{,}000) = 19{,}400\\text{ W}$."
            },
            {
              "label": "Induction Motor Developed Torque & Synchronous Watts",
              "eq": "\\begin{aligned}T_{\\text{dev}} &= \\frac{P_{\\text{ag}}}{\\omega_s} = \\frac{P_{\\text{dev}}}{\\omega_r} \\\\P_{\\text{sh}} &= P_{\\text{dev}} - P_{\\text{rot}}, \\quad T_{\\text{sh}} = \\frac{P_{\\text{sh}}}{\\omega_r}\\end{aligned}",
              "vars": [
                [
                  "$T_{\\text{dev}}, T_{\\text{sh}}$",
                  "gross electromagnetic torque and net useful shaft torque ($\\text{N}\\cdot\\text{m}$); note $P_{\\text{ag}}$ is often called torque in **synchronous watts**!"
                ],
                [
                  "$\\omega_s, \\omega_r$",
                  "synchronous speed ($2\\pi N_s / 60$ rad/s) and actual rotor speed ($\\omega_r = (1 - s)\\omega_s$, rad/s)"
                ],
                [
                  "$P_{\\text{rot}}$",
                  "rotational (friction + windage + stray) mechanical losses (W)"
                ]
              ],
              "steps": [
                "Notice the clean cancellation: $P_{\\text{dev}} / \\omega_r = (1-s)P_{\\text{ag}} / [(1-s)\\omega_s] = P_{\\text{ag}} / \\omega_s$!",
                "Divide air-gap power $P_{\\text{ag}}$ by $\\omega_s = 2\\pi N_s / 60$ to get developed torque $T_{\\text{dev}}$ (even at standstill $N_r = 0$, where $P_{\\text{dev}} = 0$!).",
                "For net shaft torque, divide $P_{\\text{sh}}$ by actual $\\omega_r = 2\\pi N_r / 60$."
              ],
              "variations": [
                "**Starting torque ($s = 1$):** At standstill, $P_{\\text{dev}} = 0$ and $\\omega_r = 0$, so $P_{\\text{dev}}/\\omega_r$ is $0/0$—use **$T_{\\text{st}} = P_{\\text{ag,st}} / \\omega_s = P_{\\text{rcu,st}} / \\omega_s$**!",
                "**Torque in synchronous watts:** Just equals $P_{\\text{ag}}$ in Watts!"
              ],
              "example": "At $P_{\\text{ag}} = 20\\text{ kW}$ and $N_s = 1{,}800\\text{ rpm}$ ($\\omega_s = 2\\pi(1{,}800)/60 = 188.5\\text{ rad/s}$): developed torque is $T_{\\text{dev}} = 20{,}000 / 188.5 = 106.10\\text{ N}\\cdot\\text{m}$.",
              "trap": "ALWAYS match $P_{\\text{ag}}$ with **$\\omega_s$** and $P_{\\text{dev}}$ or $P_{\\text{sh}}$ with **$\\omega_r$**—never divide $P_{\\text{ag}}$ by $\\omega_r$!",
              "problem": "A 4-pole, $60\\text{ Hz}$ induction motor has air-gap power $P_{\\text{ag}} = 20\\text{ kW}$. Calculate its gross electromagnetic torque $T_{\\text{dev}}$.",
              "answer": "**$106.10\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "Synchronous angular speed is $\\omega_s = 2\\pi(1{,}800)/60 = 188.50\\text{ rad/s}$, so $T_{\\text{dev}} = P_{\\text{ag}}/\\omega_s = 20{,}000/188.50 \\approx 106.10\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "Pull-Out (Maximum) Torque, $s_{\\max T}$ & Voltage-Squared Law",
              "eq": "\\begin{aligned}s_{\\max T} &= \\frac{R_2}{X_{20}} \\;\\;(\\text{neglecting stator } Z_1) \\\\T &\\propto V^2, \\quad \\frac{T}{T_{\\max}} = \\frac{2}{\\frac{s}{s_{\\max T}} + \\frac{s_{\\max T}}{s}}\\end{aligned}",
              "vars": [
                [
                  "$s_{\\max T}$",
                  "slip at which peak (pull-out / breakdown) torque occurs (dimensionless)"
                ],
                [
                  "$R_2, X_{20}$",
                  "rotor resistance and standstill ($s = 1$) rotor leakage reactance per phase ($\\Omega$)"
                ],
                [
                  "$T_{\\max}$",
                  "maximum pull-out torque—independent of rotor resistance $R_2$, but drops sharply as **$V^2$**!"
                ]
              ],
              "steps": [
                "For approximate slip at max torque, divide $s_{\\max T} = R_2 / X_{20}$ (exact with stator impedance: $R_2' / \\sqrt{R_{\\text{th}}^2 + (X_{\\text{th}} + X_2')^2}$).",
                "If supply voltage changes from $V_1$ to $V_2$, scale BOTH starting torque and pull-out torque by **$(V_2 / V_1)^2$**!",
                "To relate torque at any slip $s$ to $T_{\\max}$, plug into $T / T_{\\max} = 2 / (s/s_{\\max T} + s_{\\max T}/s)$."
              ],
              "variations": [
                "**Adding external rotor resistance (wound-rotor motor):** Increases $s_{\\max T}$ proportionally and boosts **starting torque** (setting $R_2 = X_{20}$ puts $T_{\\max}$ right at start, $s = 1$!), while keeping the **height of $T_{\\max}$ completely unchanged**!",
                "**Normal running region (small $s$):** For $s \\ll s_{\\max T}$, torque is roughly proportional to slip ($T \\propto s V^2 / R_2$)."
              ],
              "example": "A rotor with $R_2 = 0.3\\,\\Omega$ and standstill reactance $X_{20} = 1.5\\,\\Omega$ hits peak torque at $s_{\\max T} = 0.3 / 1.5 = 0.20$ ($20\\%$ slip). If supply voltage dips $10\\%$ ($V_2 = 0.9 V_1$), starting and pull-out torque drop to $0.9^2 = 81\\%$ (a $19\\%$ loss!).",
              "trap": "Adding rotor resistance does **NOT** increase the peak value $T_{\\max}$—it only shifts $T_{\\max}$ to a higher slip (closer to standstill)!",
              "problem": "An induction motor rotor has $R_2 = 0.30\\,\\Omega$ and standstill reactance $X_{20} = 1.50\\,\\Omega$ (neglect stator impedance). Find the breakdown slip $s_{\\max T}$, and find the percent torque drop if supply voltage sags by $10\\%$.",
              "answer": "$s_{\\max T} = 0.20$ ($20\\%$); a $10\\%$ voltage sag cuts torque by **$19\\%$** (to $81\\%$ of rated).",
              "walkthrough": "$s_{\\max T} = R_2/X_{20} = 0.30/1.50 = 0.20$. Because $T \\propto V^2$, at $V_2 = 0.90 V_1$, $T_2/T_1 = 0.90^2 = 0.81$ (a $19\\%$ loss)."
            },
            {
              "label": "Reduced-Voltage Starting (Y–$\\Delta$ & Autotransformer)",
              "eq": "\\begin{aligned}\\text{Y--}\\Delta:\\quad I_{\\text{st},Y} &= \\tfrac{1}{3} I_{\\text{st},\\Delta} \\\\T_{\\text{st},Y} &= \\tfrac{1}{3} T_{\\text{st},\\Delta} \\\\\\text{Auto }k:\\quad I_{\\text{line}} &= k^2 I_{\\text{DOL}}, \\quad T_{\\text{st}} = k^2 T_{\\text{DOL}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{DOL}}, T_{\\text{DOL}}$",
                  "direct-on-line (full-voltage) starting line current (A) and starting torque ($\\text{N}\\cdot\\text{m}$), where $T_{\\text{st}}/T_{\\text{fl}} = (I_{\\text{st}}/I_{\\text{fl}})^2 s_{\\text{fl}}$"
                ],
                [
                  "$k$",
                  "autotransformer voltage tap fraction ($k = V_{\\text{motor}} / V_{\\text{line}}$, e.g. `0.65`, `0.70`, `0.80`)"
                ],
                [
                  "$I_{\\text{line}}, I_{\\text{motor}}$",
                  "supply line current ($k^2 I_{\\text{DOL}}$) vs. motor winding current ($k I_{\\text{DOL}}$) during autotransformer starting"
                ]
              ],
              "steps": [
                "**Wye–Delta starter:** Starts a normally Delta-rated motor in Wye—cuts phase voltage to $1/\\sqrt{3}$, slashing BOTH **line current** and **starting torque** to exactly **$1/3$**!",
                "**Autotransformer starter (tap $k$):** Motor sees $k V_L$ so motor current is $k I_{\\text{DOL}}$, while transformer action cuts **supply line current** to **$k^2 I_{\\text{DOL}}$** AND torque to **$k^2 T_{\\text{DOL}}$**!",
                "**Series resistor/reactor starter (fraction $k$):** Cuts torque to $k^2 T_{\\text{DOL}}$ but supply line current drops only to **$k I_{\\text{DOL}}$** (less efficient!)."
              ],
              "variations": [
                "**Starting-to-full-load torque link:** $T_{\\text{st}} / T_{\\text{fl}} = (I_{\\text{st}} / I_{\\text{fl}})^2 \\cdot s_{\\text{fl}}$ (at full voltage DOL; multiply by $1/3$ for Y–$\\Delta$ or $k^2$ for autotransformer!).",
                "**Why autotransformers beat series resistors:** For the same starting torque ($k^2$), an autotransformer draws only $k^2 I_{\\text{DOL}}$ from the utility line instead of $k I_{\\text{DOL}}$."
              ],
              "example": "A Delta motor draws $I_{\\text{DOL}} = 180\\text{ A}$ starting across full voltage. On a $70\\%$ ($k = 0.70$) autotransformer tap, utility line current drops to $0.70^2(180) = 88.2\\text{ A}$. On a Y–$\\Delta$ starter, line current drops to $180/3 = 60\\text{ A}$.",
              "trap": "With an autotransformer tap $k$, **motor** current is $k I_{\\text{DOL}}$, while **supply line** current is **$k^2 I_{\\text{DOL}}$**—read which current the question asks for!",
              "problem": "A Delta-rated motor draws $180\\text{ A}$ direct-on-line (DOL) at startup. Compare the utility supply line current when started via (a) a $70\\%$ autotransformer tap, and (b) a Wye–Delta starter.",
              "answer": "(a) $70\\%$ autotransformer: **$88.2\\text{ A}$** ($0.70^2 \\times 180$); (b) Wye–Delta starter: **$60.0\\text{ A}$** ($180/3$).",
              "walkthrough": "An autotransformer at tap $k = 0.70$ reduces supply line current by $k^2$: $0.49(180) = 88.2\\text{ A}$ (while motor winding current is $0.70(180) = 126\\text{ A}$). A Wye–Delta starter cuts both line current and starting torque to $1/3$: $180/3 = 60.0\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-synchronous",
      "heading": "5. Synchronous Generators (Alternators) & Synchronous Motors",
      "lead": "Unlike induction motors, synchronous machines carry their own DC rotor electromagnet—locking shaft speed **strictly** to grid frequency ($N = N_s = 120f/P$, zero slip!) and giving total control over reactive power and power factor.",
      "blocks": [
        {
          "type": "concept",
          "title": "Alternator Windings, Voltage Regulation, Power Angle & Parallel Droop",
          "body": "Almost all power-plant electricity comes from 3-phase synchronous generators (**alternators**) spinning at exact synchronous speed:",
          "formulas": [
            {
              "label": "Alternator EMF, Pitch Factor ($k_p$) & Distribution Factor ($k_d$)",
              "eq": "\\begin{aligned}E_\\phi &= 4.44 f N_\\phi \\Phi k_p k_d \\\\k_p &= \\cos\\!\\left(\\frac{\\alpha}{2}\\right), \\quad k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)}\\end{aligned}",
              "vars": [
                [
                  "$E_\\phi, N_\\phi$",
                  "RMS generated voltage per phase (V; multiply by $\\sqrt{3}$ for Wye line voltage!) and turns in series per phase"
                ],
                [
                  "$k_p, \\alpha$",
                  "pitch (chording) factor ($\\le 1$) and chording angle $\\alpha$ short of $180^\\circ$ full pole pitch"
                ],
                [
                  "$k_d, n, \\gamma$",
                  "distribution (breadth) factor ($\\le 1$), slots per pole per phase $n = S/(3P)$, and slot angle $\\gamma = 180^\\circ P / S$"
                ]
              ],
              "steps": [
                "Find total slots per pole $= S / P$, electrical slot angle $\\gamma = 180^\\circ / (\\text{slots/pole})$, and slots per pole per phase $n = (S/P)/3$.",
                "Find chording angle $\\alpha = (\\text{full pitch slots} - \\text{actual coil span}) \\times \\gamma$, then $k_p = \\cos(\\alpha/2)$.",
                "Compute $k_d = \\sin(n\\gamma/2) / [n\\sin(\\gamma/2)]$ (calculator in **DEG** mode!), then plug into $E_\\phi = 4.44 f N_\\phi \\Phi k_p k_d$."
              ],
              "variations": [
                "**Eliminating the $h$-th harmonic:** Short-pitch coils by $\\alpha = 180^\\circ / h$ so $k_{p,h} = \\cos(h\\alpha/2) = \\cos(90^\\circ) = 0$! (To kill the **5th harmonic**, pitch by $180^\\circ/5 = 36^\\circ$, i.e. $144^\\circ$ span or $4/5$ pitch!)",
                "**Line vs. Phase voltage:** Wye-connected alternators have $E_L = \\sqrt{3} E_\\phi$ (and naturally cancel triplen harmonics like 3rd, 9th in line voltage!)."
              ],
              "example": "A 3-phase, 4-pole alternator has $36$ slots ($9$ slots/pole, $\\gamma = 180^\\circ/9 = 20^\\circ$, $n = 9/3 = 3$ slots/pole/phase) and coil span $7$ slots (short by $2$ slots $\\implies \\alpha = 40^\\circ$): $k_p = \\cos(20^\\circ) = 0.9397$ and $k_d = \\frac{\\sin(30^\\circ)}{3\\sin(10^\\circ)} = 0.9598$.",
              "trap": "Put $\\alpha / 2$ (HALF the chording angle!) inside $k_p = \\cos(\\alpha/2)$—and remember $N_\\phi$ is turns per **phase**, not total 3-phase turns!",
              "problem": "A 3-phase, 4-pole alternator has $36$ stator slots and a short-pitched coil span of $7$ slots. Compute its pitch factor $k_p$ and distribution factor $k_d$.",
              "answer": "$k_p = 0.9397$; $k_d = 0.9598$.",
              "walkthrough": "Slots/pole $= 36/4 = 9$, slot angle $\\gamma = 180^\\circ/9 = 20^\\circ$, slots/pole/phase $n = 9/3 = 3$. Short by $9 - 7 = 2$ slots $\\implies \\alpha = 40^\\circ$, so $k_p = \\cos(20^\\circ) = 0.9397$ and $k_d = \\sin(30^\\circ)/(3\\sin 10^\\circ) = 0.9598$."
            },
            {
              "label": "Alternator Synchronous Impedance & Voltage Regulation",
              "eq": "\\begin{aligned}\\mathbf{E}_f &= \\mathbf{V}_\\phi + \\mathbf{I}_a(R_a + j X_s) \\\\\\%\\text{VR} &= \\frac{|E_f| - V_\\phi}{V_\\phi} \\times 100\\%\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{E}_f, \\mathbf{V}_\\phi$",
                  "internal no-load excitation EMF per phase and rated terminal voltage per phase (V)"
                ],
                [
                  "$R_a, X_s$",
                  "effective AC armature resistance and synchronous reactance ($X_s = X_l + X_{ar}$, in $\\Omega$/phase)"
                ],
                [
                  "$\\mathbf{I}_a$",
                  "armature phase current: $I_a\\angle -\\theta$ for **lagging**, $I_a\\angle 0^\\circ$ for **unity**, $I_a\\angle +\\theta$ for **leading** PF"
                ]
              ],
              "steps": [
                "Convert rated line voltage to **per-phase** ($V_\\phi = V_L / \\sqrt{3}$ for Wye!) and find $I_a = S_{3\\phi} / (\\sqrt{3} V_L)$.",
                "Set $\\mathbf{V}_\\phi = V_\\phi\\angle 0^\\circ$ and $\\mathbf{I}_a = I_a\\angle \\mp\\theta$ ($-$ for lag, $+$ for lead).",
                "Compute phasor $\\mathbf{E}_f = \\mathbf{V}_\\phi + \\mathbf{I}_a(R_a + j X_s)$ in CMPLX mode, then $\\%\\text{VR} = (|E_f| - V_\\phi)/V_\\phi \\times 100\\%$."
              ],
              "variations": [
                "**Finding $Z_s$ from OCC & SCC tests:** $Z_s = V_{\\text{oc,phase}} / I_{\\text{sc,phase}}$ at the **same** field current $I_f$ (called the synchronous impedance or pessimistic method—gives a slightly higher VR than actual).",
                "**Armature reaction in alternators:** **Lagging** PF is **demagnetizing** (huge positive VR); **unity** PF is **cross-magnetizing**; **leading** PF is **magnetizing** (can give **negative VR**!)."
              ],
              "example": "An alternator has $V_\\phi = 1{,}000\\angle 0^\\circ\\text{ V}$, $R_a = 0.5\\,\\Omega$, $X_s = 4.0\\,\\Omega$, supplying $I_a = 50\\text{ A}$ at $0.8$ lagging PF ($-36.87^\\circ$): $\\mathbf{E}_f = 1{,}000 + (50\\angle -36.87^\\circ)(0.5 + j4) = 1{,}149.2\\angle 7.2^\\circ\\text{ V}$, so $\\%\\text{VR} = \\frac{1{,}149.2 - 1{,}000}{1{,}000}\\times 100\\% = 14.92\\%$.",
              "trap": "Always work **per-phase** ($V_L/\\sqrt{3}$ in Wye)—mixing line voltage $V_L$ with per-phase $X_s$ is the #1 alternator mistake!",
              "problem": "A Wye alternator has per-phase $V_\\phi = 1{,}000\\angle 0^\\circ\\text{ V}$, $R_a = 0.50\\,\\Omega$, $X_s = 4.0\\,\\Omega$, and supplies $I_a = 50\\text{ A}$ at $0.80$ lagging PF. Find internal EMF $|E_f|$ and percent voltage regulation.",
              "answer": "$|E_f| \\approx 1{,}149.2\\text{ V}$; $\\%\\text{VR} = 14.92\\%$.",
              "walkthrough": "$\\mathbf{I}_a = 50\\angle -36.87^\\circ = 40 - j30\\text{ A}$. $\\mathbf{E}_f = 1{,}000 + (40 - j30)(0.5 + j4) = 1{,}140 + j145 = 1{,}149.2\\angle 7.25^\\circ\\text{ V}$, so $\\%\\text{VR} = (1{,}149.2 - 1{,}000)/1{,}000 = 14.92\\%$."
            },
            {
              "label": "Alternator Power–Angle Equation & Pull-Out Limit",
              "eq": "P_{3\\phi} = \\frac{3 V_\\phi E_f}{X_s}\\sin\\delta = \\frac{V_L E_L}{X_s}\\sin\\delta",
              "vars": [
                [
                  "$P_{3\\phi}$",
                  "total 3-phase real power delivered to the grid (W; neglects small $R_a$)"
                ],
                [
                  "$V_L, E_L$",
                  "line-to-line terminal voltage and line-to-line internal EMF ($\\sqrt{3}E_f$, in V)"
                ],
                [
                  "$X_s, \\delta$",
                  "synchronous reactance per phase ($\\Omega$) and torque/power angle $\\delta$ between $\\mathbf{E}_f$ and $\\mathbf{V}_\\phi$"
                ]
              ],
              "steps": [
                "Use $V_L E_L / X_s \\cdot \\sin\\delta$ directly for Wye alternators (the $3$ and $(\\sqrt{3})^2$ cancel cleanly!).",
                "Maximum steady-state power (static stability / pull-out limit) happens at **$\\delta = 90^\\circ$** ($\\sin 90^\\circ = 1$): $P_{\\max} = V_L E_L / X_s$.",
                "Remember **decoupled grid control**: steam/water **governor** controls real power $P$ (angle $\\delta$); **DC field excitation** controls reactive power $Q$ (magnitude $E_f$)."
              ],
              "variations": [
                "**Generator vs. Motor angle sign:** In a **generator**, $\\mathbf{E}_f$ **leads** $\\mathbf{V}_\\phi$ ($+\\delta$); in a **motor**, $\\mathbf{E}_f$ **lags** $\\mathbf{V}_\\phi$ ($-\\delta$).",
                "**Salient-pole reluctance torque:** Adds a $\\sin(2\\delta)$ term, so a salient-pole machine still develops some **reluctance torque** even if DC field excitation fails ($E_f = 0$)!"
              ],
              "example": "A $13.8\\text{ kV}$ alternator has $E_L = 15.0\\text{ kV}$ and $X_s = 10\\,\\Omega$/phase. At power angle $\\delta = 30^\\circ$: $P_{3\\phi} = \\frac{13.8 \\times 15.0}{10}\\sin 30^\\circ = 10.35\\text{ MW}$, with steady-state pull-out limit $P_{\\max} = 20.70\\text{ MW}$ at $\\delta = 90^\\circ$.",
              "trap": "If you plug **line** voltages into $V_L E_L / X_s$, do NOT multiply by $3$—the $3$ belongs ONLY with **phase** voltages ($3 V_\\phi E_f / X_s$)!",
              "problem": "A $13.8\\text{ kV}$ cylindrical-rotor alternator has $E_L = 15.0\\text{ kV}$ and $X_s = 10\\,\\Omega$/phase. Find its 3-phase power output at torque angle $\\delta = 30^\\circ$ and its steady-state pull-out limit $P_{\\max}$.",
              "answer": "$P(30^\\circ) = 10.35\\text{ MW}$; $P_{\\max} = 20.70\\text{ MW}$ (at $\\delta = 90^\\circ$).",
              "walkthrough": "With line-to-line voltages in kV and per-phase $X_s$ in $\\Omega$: $P_{\\max} = V_L E_L/X_s = 13.8(15.0)/10 = 20.70\\text{ MW}$, and at $\\delta = 30^\\circ$, $P = 20.70\\sin 30^\\circ = 10.35\\text{ MW}$."
            },
            {
              "label": "Parallel Alternators & Governor Speed-Droop Sharing",
              "eq": "\\begin{aligned}P_i &= s_{p,i}(f_{\\text{nl},i} - f_{\\text{sys}}) \\\\P_1 + P_2 &= P_{\\text{load}}\\end{aligned}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "real power carried by Alternator 1 and Alternator 2 (MW or kW)"
                ],
                [
                  "$s_{p,i}$",
                  "governor droop slope of unit $i$: $P_{\\text{rated},i} / (f_{\\text{nl},i} - f_{\\text{fl},i})$ (MW/Hz)"
                ],
                [
                  "$f_{\\text{nl},i}, f_{\\text{sys}}$",
                  "no-load governor setpoint frequency of unit $i$ and shared system frequency (Hz)"
                ]
              ],
              "steps": [
                "Compute each unit's droop slope $s_p = P_{\\text{rated}} / \\Delta f$ (if given `% droop`, $\\Delta f = (\\text{droop}) \\cdot f_{\\text{rated}}$).",
                "Write $P_1 = s_{p1}(f_{\\text{nl}1} - f_{\\text{sys}})$ and $P_2 = s_{p2}(f_{\\text{nl}2} - f_{\\text{sys}})$—both machines run at the **exact same** $f_{\\text{sys}}$!",
                "Add $P_1 + P_2 = P_{\\text{load}}$ to solve for $f_{\\text{sys}}$, then plug back to get $P_1$ and $P_2$."
              ],
              "variations": [
                "**Shifting real vs. reactive load in parallel:** Raising a unit's **governor (prime mover throttle)** makes it pick up more **kW**; raising its **DC field current** makes it pick up more lagging **kVAR** (NOT kW!).",
                "**Infinite bus:** Connected to a huge grid, $f_{\\text{sys}}$ and $V_t$ stay locked—adjusting excitation only changes that alternator's power factor and $Q$!"
              ],
              "example": "Two parallel alternators both have $f_{\\text{nl}} = 61\\text{ Hz}$ with slopes $s_{p1} = 10\\text{ MW/Hz}$ and $s_{p2} = 5\\text{ MW/Hz}$ sharing $15\\text{ MW}$: $(10 + 5)(61 - f_{\\text{sys}}) = 15 \\implies f_{\\text{sys}} = 60\\text{ Hz}$, so $P_1 = 10\\text{ MW}$ and $P_2 = 5\\text{ MW}$.",
              "trap": "Changing a parallel alternator's **field current** does NOT change its kW share—it only shifts **kVAR** (power factor) between machines!",
              "problem": "Two parallel alternators both have no-load frequency $61.0\\text{ Hz}$, with droop slopes $s_{p1} = 10\\text{ MW/Hz}$ and $s_{p2} = 5\\text{ MW/Hz}$, sharing a $15\\text{ MW}$ load. Find system frequency $f_{\\text{sys}}$ and each machine's kW share—and state what happens if you raise Unit 1's DC field current alone.",
              "answer": "$f_{\\text{sys}} = 60.0\\text{ Hz}$, $P_1 = 10\\text{ MW}$, $P_2 = 5\\text{ MW}$; raising Unit 1's DC field current shifts **lagging kVAR** to Unit 1 without changing its **MW** share.",
              "walkthrough": "$(10 + 5)(61 - f_{\\text{sys}}) = 15 \\implies f_{\\text{sys}} = 60.0\\text{ Hz}$, giving $P_1 = 10(1) = 10\\text{ MW}$ and $P_2 = 5(1) = 5\\text{ MW}$. Prime-mover governors control real power ($P$) sharing; DC field excitation controls reactive power ($Q$) sharing."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Synchronous Motors, V-Curves & Plant PF Correction",
          "body": "A synchronous motor runs at rock-solid constant speed $N_s$ regardless of load—and by simply turning up its DC field current, it acts like a rotating capacitor bank to improve a factory's power factor:",
          "formulas": [
            {
              "label": "Synchronous Motor Phasor Equation & Excitation Modes",
              "eq": "\\begin{aligned}\\mathbf{V}_\\phi &= \\mathbf{E}_f + \\mathbf{I}_a(R_a + j X_s) \\\\\\mathbf{E}_f &= \\mathbf{V}_\\phi - \\mathbf{I}_a(R_a + j X_s)\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{V}_\\phi$",
                  "applied stator terminal voltage per phase ($V_\\phi\\angle 0^\\circ$, V)"
                ],
                [
                  "$\\mathbf{E}_f$",
                  "internal back excitation EMF per phase—controlled directly by DC rotor field current $I_f$ (V)"
                ],
                [
                  "$\\mathbf{I}_a$",
                  "armature phase current ($I_a\\angle -\\theta$ under-excited lagging; $I_a\\angle +\\theta$ over-excited leading)"
                ]
              ],
              "steps": [
                "Notice the **minus** sign for a motor: $\\mathbf{E}_f = \\mathbf{V}_\\phi - \\mathbf{I}_a(R_a + j X_s)$ (opposite of a generator's plus sign!).",
                "Compute $|E_f|$ and torque angle $\\delta$ (which is negative—$\\mathbf{E}_f$ lags $\\mathbf{V}_\\phi$!).",
                "Match excitation mode: **Under-excited** ($E_f \\cos\\delta < V_\\phi$) $\\to$ **lagging PF**; **Normal** $\\to$ **unity PF (minimum $I_a$, bottom of V-curve!)**; **Over-excited** ($E_f \\cos\\delta > V_\\phi$) $\\to$ **leading PF**!"
              ],
              "variations": [
                "**V-Curve shape:** Plotting armature current $I_a$ vs. DC field current $I_f$ at constant shaft load draws a **V** whose lowest point is always **unity power factor ($\\text{PF} = 1.0$)**!",
                "**Inverted V-Curve:** Plotting Power Factor vs. $I_f$ peaks at $1.0$ right at normal excitation (lagging on the left, leading on the right)."
              ],
              "example": "A synchronous motor has $V_\\phi = 400\\angle 0^\\circ\\text{ V}$, $X_s = 3\\,\\Omega$ ($R_a \\approx 0$), taking $I_a = 20\\text{ A}$ at $0.8$ **leading** PF ($+36.87^\\circ$): $\\mathbf{E}_f = 400 - (20\\angle 36.87^\\circ)(j3) = 436 - j48 = 438.6\\angle -6.3^\\circ\\text{ V}$ (over-excited, $|E_f| > V_\\phi$!).",
              "trap": "Never mix up generator vs. motor excitation rules: an **over-excited synchronous MOTOR** runs at **leading** PF (supplies VARs like a capacitor); an **over-excited ALTERNATOR** supplies **lagging** current to inductive loads!",
              "problem": "A synchronous motor ($V_\\phi = 400\\angle 0^\\circ\\text{ V}$, $X_s = 3\\,\\Omega$, $R_a \\approx 0$) draws $20\\text{ A}$ at $0.80$ leading PF. Compute $\\mathbf{E}_f$, and describe how shaft speed $N$, power angle $|\\delta|$, power factor, and armature current $I_a$ respond as DC field current $I_f$ increases from under-excited to over-excited at constant shaft load.",
              "answer": "$\\mathbf{E}_f = 438.6\\angle -6.3^\\circ\\text{ V}$ (over-excited). As $I_f$ increases at fixed load: speed stays **locked at $N_s$**, $E_f$ rises so $|\\delta|$ **decreases** ($E_f\\sin\\delta$ constant), PF moves from **lagging $\\to$ unity $\\to$ leading**, and $I_a$ traces a **V-curve** (minimum at unity PF).",
              "walkthrough": "$\\mathbf{I}_a = 20\\angle +36.87^\\circ = 16 + j12\\text{ A}$, so $\\mathbf{E}_f = 400 - (16 + j12)(j3) = 436 - j48 = 438.6\\angle -6.28^\\circ\\text{ V}$. Because constant shaft load holds $P \\propto E_f\\sin|\\delta|$ fixed, raising $I_f$ raises $E_f$ and reduces $|\\delta|$, sweeping $I_a$ down to its V-curve minimum at unity PF and then up again at leading PF."
            },
            {
              "label": "Synchronous Motor Sizing for Factory PF Correction",
              "eq": "\\begin{aligned}Q_{\\text{sync}} &= P_{\\text{old}}\\tan\\theta_1 - (P_{\\text{old}} + P_{\\text{sync}})\\tan\\theta_2 \\\\S_{\\text{sync}} &= \\sqrt{P_{\\text{sync}}^2 + Q_{\\text{sync}}^2} \\\\\\text{PF}_{\\text{sync}} &= \\frac{P_{\\text{sync}}}{S_{\\text{sync}}}\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{old}}, \\theta_1$",
                  "existing inductive factory load real power (kW) and old phase angle $\\cos^{-1}(\\text{PF}_1)$"
                ],
                [
                  "$P_{\\text{sync}}$",
                  "new real input power drawn by the added synchronous motor ($P_{\\text{sh}} / \\eta_{\\text{sync}}$, kW; `0` if pure synchronous condenser!)"
                ],
                [
                  "$Q_{\\text{sync}}, S_{\\text{sync}}$",
                  "leading kVAR the synchronous motor must supply and its required kVA rating"
                ]
              ],
              "steps": [
                "Find existing lagging reactive power $Q_{\\text{old}} = P_{\\text{old}} \\tan\\theta_1$.",
                "Add the synchronous motor's real input power $P_{\\text{sync}} = (\\text{hp} \\times 0.746) / \\eta$ to get new total plant real power $P_{\\text{new}} = P_{\\text{old}} + P_{\\text{sync}}$!",
                "Compute desired new plant reactive power $Q_{\\text{new}} = P_{\\text{new}} \\tan\\theta_2$, subtract to get $Q_{\\text{sync}} = Q_{\\text{old}} - Q_{\\text{new}}$, then get $S_{\\text{sync}}$ and leading $\\text{PF}_{\\text{sync}}$."
              ],
              "variations": [
                "**Synchronous condenser (no shaft load):** Set $P_{\\text{sync}} \\approx 0$, so it acts just like a variable capacitor bank ($S_{\\text{sync}} = Q_{\\text{sync}} = P_{\\text{old}}(\\tan\\theta_1 - \\tan\\theta_2)$).",
                "**Replacing an old induction motor:** Subtract the removed induction motor's $P$ and $Q$ before adding the synchronous motor!"
              ],
              "example": "A plant draws $80\\text{ kW}$ at $0.60$ lag ($Q_{\\text{old}} = 106.67\\text{ kVAR}$). Adding a $40\\text{ kW}$-input synchronous motor to raise total plant ($120\\text{ kW}$) to $0.90$ lag ($Q_{\\text{new}} = 58.12\\text{ kVAR}$) requires $Q_{\\text{sync}} = 106.67 - 58.12 = 48.55\\text{ kVAR}$ leading, $S_{\\text{sync}} = \\sqrt{40^2 + 48.55^2} = 62.90\\text{ kVA}$ at $0.636$ leading PF.",
              "trap": "Always divide the synchronous motor's shaft output (hp $\\times 0.746$) by its **efficiency $\\eta$** to get electrical input $P_{\\text{sync}}$ before adding to $P_{\\text{old}}$!",
              "problem": "A plant draws $80\\text{ kW}$ at $0.60$ lagging PF. A synchronous motor taking $40\\text{ kW}$ electrical input is added to raise overall plant PF to $0.90$ lagging. Find the leading kVAR, kVA rating, and operating PF required of the synchronous motor.",
              "answer": "$Q_{\\text{sync}} = 48.55\\text{ kVAR}$ leading, $S_{\\text{sync}} = 62.90\\text{ kVA}$, $\\text{PF}_{\\text{sync}} = 0.636$ leading.",
              "walkthrough": "$Q_{\\text{old}} = 80\\tan(\\cos^{-1}0.60) = 106.67\\text{ kVAR}$. New plant $P = 80 + 40 = 120\\text{ kW}$, so $Q_{\\text{new}} = 120\\tan(\\cos^{-1}0.90) = 58.12\\text{ kVAR}$. Thus $Q_{\\text{sync}} = 106.67 - 58.12 = 48.55\\text{ kVAR}$, $S_{\\text{sync}} = \\sqrt{40^2 + 48.55^2} = 62.90\\text{ kVA}$, and $\\text{PF} = 40/62.90 = 0.636$ leading."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Hardware Rules & Machine Exam Traps",
      "lead": "Half of EE 06–07 board questions test real machine behavior—build-up failure, runaway hazards, armature reaction fixes, transformer tests, and damper windings. Lock in these 12 deep cuts.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield DC Machine, Transformer & AC Machinery Deep Cuts",
          "items": [
            {
              "term": "Four Classic Causes of DC Shunt Generator Build-Up Failure",
              "tag": "DC Generators",
              "meaning": "A self-excited DC shunt generator starts from tiny leftover **residual magnetism** in its iron poles. It will **fail to build up voltage** if ANY of four things happen: (1) **no residual magnetism** (fix: flash the field with a battery), (2) **shunt field wired backward** (current kills residual flux instead of aiding it—fix: swap field leads or reverse rotation), (3) **field resistance above critical resistance** ($R_f > R_{\\text{crit}}$), or (4) **speed below critical speed** (or open field / dirty brushes).",
              "application": "Maintenance crews troubleshooting a dead backup DC generator check residual voltage first, then ohm out the field rheostat, then briefly flash the field poles with a 12 V battery.",
              "twist": "Watch Excel's negative question twist: 'Which is **NOT** a cause of failure to build up?'—things like **wrong direction of armature rotation** DO cause failure (they reverse EMF polarity and wipe out residual flux), whereas **too small a field resistance** ($R_f < R_{\\text{crit}}$) actually **helps** build-up!",
              "problem": "List the four standard reasons a self-excited DC shunt generator fails to build up voltage—and explain why a shunt field resistance smaller than $R_{\\text{crit}}$ is NOT a cause of failure.",
              "answer": "(1) No residual magnetism, (2) reversed field polarity/rotation opposing residual flux, (3) $R_f > R_{\\text{crit}}$, or (4) speed below critical speed. A smaller $R_f < R_{\\text{crit}}$ actually strengthens field current and aids build-up."
            },
            {
              "term": "Runaway Speed Hazard: Open Shunt Field & Unloaded Series Motor",
              "tag": "DC Motors",
              "meaning": "Because DC motor speed follows **$N \\propto (V_t - I_a R_a) / \\Phi$**, flux $\\Phi$ sits in the **denominator**! If a running **shunt motor** loses its field circuit (open field wire) or a **series motor** runs at **no load** ($I_a \\to 0 \\implies \\Phi \\to 0$), flux collapses toward residual magnetism and speed rises rapidly toward destructive overspeed (**runaway**) until centrifugal force bursts the armature!",
              "application": "Large DC series motors (traction cranes, hoists, railcars) are **ALWAYS directly coupled or geared** to their load—NEVER belt-driven (a snapped belt would unload the motor and destroy it!). Shunt motor starters include a **no-field release coil** to trip power instantly if the field opens.",
              "twist": "Classic board question pair: (1) 'Which DC motor must NEVER be started at no load?' $\\to$ **Series motor**. (2) 'What happens if a shunt motor's field opens while lightly loaded?' $\\to$ **Speed rises dangerously high (runs away)**!",
              "problem": "Which DC motor must never be started unloaded, and what happens if a lightly loaded DC shunt motor loses its field circuit?",
              "answer": "A **DC series motor** must never run at no load ($I_a \\to 0 \\implies \\Phi \\to 0$); an open shunt field similarly collapses $\\Phi$ toward residual magnetism, causing **dangerous overspeed runaway** ($N \\propto E_b/\\Phi$)."
            },
            {
              "term": "Armature Reaction Fixes: Interpoles vs. Compensating Windings",
              "tag": "DC Machines",
              "meaning": "Armature current creates its own cross-axis magnetic field (**armature reaction**) that distorts main flux and causes vicious brush sparking. **Interpoles (commutating poles)** are small narrow poles wired **in series with the armature** right between main poles to neutralize reactance voltage and give sparkless commutation; **compensating windings** are embedded in the main pole faces (also **in series with the armature**) to cancel flux distortion under heavy sudden loads.",
              "application": "Both interpoles and compensating windings carry full armature current $I_a$ so their cancelling strength automatically tracks every load surge—vital in steel rolling-mill and elevator DC drives.",
              "twist": "Polarity rule: moving in the direction of rotation, an interpole has the **SAME polarity as the NEXT main pole ahead** in a **generator**, and the **SAME polarity as the PREVIOUS main pole behind** in a **motor**!",
              "problem": "How are interpoles and compensating windings wired relative to a DC machine's armature, and what is the interpole polarity rule in a generator versus a motor?",
              "answer": "Both are wired **in series with the armature** so cancelling flux tracks $I_a$. Moving with rotation, an interpole matches the **next main pole ahead** in a **generator**, and the **previous main pole behind** in a **motor**."
            },
            {
              "term": "Lap vs. Wave Armature Windings & Equalizer Rings",
              "tag": "DC Machines",
              "meaning": "**Lap winding** has $a = m P$ parallel paths (equal to poles for simplex) and requires as many brush sets as poles—built for **high current, low voltage** machines. **Wave winding** has $a = 2 m$ parallel paths (always 2 for simplex regardless of poles!) and needs only 2 brush sets—built for **high voltage, low current** machines.",
              "application": "Because tiny air-gap differences between poles cause unbalanced circulating currents in **lap** windings, large lap armatures use copper **equalizer rings** connecting points of identical potential; **wave** windings naturally average every pole and use **dummy coils** only for mechanical balance.",
              "twist": "Easy memory hook: **Lap = Large Amperes (Parallel paths = Poles)**, uses **equalizer rings**; **Wave = High Voltage ($a = 2$)**, uses **dummy coils** for balance!",
              "problem": "Compare lap and wave armature windings in terms of parallel paths, voltage/current suitability, and whether they use equalizer rings or dummy coils.",
              "answer": "**Lap** ($a = mP$) suits **high current / low voltage** and uses **equalizer rings**; **Wave** ($a = 2m$) suits **high voltage / low current** and uses **dummy coils** for mechanical balance."
            },
            {
              "term": "Why Connecting DC to a Transformer Primary Burns It Out",
              "tag": "Transformers",
              "meaning": "In AC, alternating core flux creates an opposing back EMF ($E_1 = 4.44 f N_1 \\Phi_m$) nearly equal to supply voltage, keeping no-load magnetizing current tiny. With **steady DC ($f = 0$)**, flux stops changing ($d\\Phi/dt = 0$), so **induced back EMF is exact zero** and secondary output is zero—only the tiny primary wire resistance $R_1$ limits current, drawing massive short-circuit current that quickly melts the primary winding!",
              "application": "DC distribution networks cannot use ordinary iron-core transformers—that exact limitation is why Westinghouse and Tesla's AC grid won the War of the Currents over Edison's DC system.",
              "twist": "A momentary pulse appears on the secondary ONLY at the instant the DC switch closes or opens—in steady DC, secondary voltage is **zero** and the primary **overheats/burns**!",
              "problem": "What happens to secondary voltage and primary current if steady DC is applied to an iron-core power transformer primary?",
              "answer": "Steady DC gives $d\\Phi/dt = 0$, so **secondary voltage is zero** and **primary back EMF vanishes**—only tiny winding resistance $R_1$ limits current, overheating and burning out the primary."
            },
            {
              "term": "Why OC Test Uses the LV Side and SC Test Uses the HV Side",
              "tag": "Transformers",
              "meaning": "Both transformer tests are arranged purely for **safety and convenient lab instruments**. The **Open-Circuit (OC) test** needs **full rated voltage** (and tiny magnetizing current), so running it on the **LV side** avoids dangerous high-voltage lab supplies while measuring convenient currents. The **Short-Circuit (SC) test** needs **full rated current** (at only ~5% voltage), so running it on the **HV side** keeps rated current small enough for ordinary ammeters and wattmeters!",
              "application": "On a $13{,}800/240\\text{ V}$, $50\\text{ kVA}$ pole transformer, testing OC on the $240\\text{ V}$ side uses a safe shop outlet instead of a $13.8\\text{ kV}$ supply, while testing SC on the HV side needs only $3.6\\text{ A}$ instead of $208\\text{ A}$!",
              "twist": "Even though tests are run on opposite sides, **core loss $P_c$** and **full-load copper loss $P_{\\text{cu,fl}}$** are pure Watts—their values are **identical** regardless of which side you test!",
              "problem": "Why is the transformer Open-Circuit (OC) test normally performed on the LV side while the Short-Circuit (SC) test is performed on the HV side?",
              "answer": "OC needs full rated voltage (safer and easier on the LV side); SC needs full rated current (smaller, more convenient meter current on the HV side). Core loss and copper loss in Watts are identical from either side."
            },
            {
              "term": "Negative Voltage Regulation Means Leading Power Factor",
              "tag": "Transformers & Alternators",
              "meaning": "Normally, terminal voltage drops as load increases (positive VR). However, when a **capacitive (leading PF)** load draws leading current through a transformer's leakage reactance $X_{\\text{eq}}$ or an alternator's synchronous reactance $X_s$, the voltage drop $-j I_a X$ rotates into phase with $V_t$—making **full-load voltage HIGHER than no-load voltage** (called the **Ferranti-like boost** or **negative voltage regulation**)!",
              "application": "Lightly loaded long high-voltage transmission lines act like giant capacitors, causing receiving-end substation voltage to climb above sending-end voltage and requiring shunt reactors to absorb excess leading VARs.",
              "twist": "Whenever a board question asks under what load condition a transformer or alternator has **zero or negative voltage regulation**, the ONLY possible answer is a **leading (capacitive) power factor**!",
              "problem": "Under what load power factor can a transformer or synchronous generator exhibit zero or negative voltage regulation (full-load terminal voltage higher than no-load voltage)?",
              "answer": "Only under a **leading (capacitive) power factor**, where leading current through inductive reactance boosts terminal voltage above no-load voltage."
            },
            {
              "term": "Why a 3-Phase Induction Motor Can NEVER Reach Synchronous Speed",
              "tag": "Induction Motors",
              "meaning": "An induction motor gets its rotor current strictly from **relative motion (slip)** between the spinning stator magnetic field ($N_s$) and the rotor bars ($N_r$). If the rotor ever hit exact synchronous speed ($N_r = N_s \\implies s = 0$), rotor bars would stop cutting magnetic flux lines, induced rotor EMF and current would drop to **exact zero**, and developed torque would vanish—immediately letting friction slow the rotor back below $N_s$!",
              "application": "Even at completely unloaded free-spin, a 4-pole `60 Hz` induction motor spins around `1,795–1,798 rpm` (tiny slip `0.1–0.3%`), never exact `1,800 rpm`. If an external prime mover pushes it **above $N_s$** ($s < 0$), it becomes an **induction generator** feeding power back to the grid!",
              "twist": "Slip signs to memorize: **$0 < s \\le 1$ = motoring**; **$s < 0$ ($N_r > N_s$) = induction generator**; **$s > 1$ (rotor spinning backward) = plugging/braking**!",
              "problem": "Why can a 3-phase induction motor never spin at exact synchronous speed $N_s$ under motoring operation?",
              "answer": "At $N_r = N_s$ ($s = 0$), relative motion between stator field and rotor bars vanishes, so induced rotor EMF, rotor current, and electromagnetic torque all drop to **zero**."
            },
            {
              "term": "Squirrel-Cage vs. Wound-Rotor (Slip-Ring) Induction Motors",
              "tag": "Induction Motors",
              "meaning": "**Squirrel-cage** rotors have permanently shorted cast aluminum/copper bars—rugged, cheap, zero brushes, fixed rotor resistance, and modest starting torque. **Wound-rotor (slip-ring)** motors bring 3-phase rotor coils out through **3 slip rings** so an external **3-phase rheostat** can be added during startup—raising starting torque and cutting starting current, then shorted out at running speed for high efficiency!",
              "application": "High-inertia crushers, hoists, and large cranes historically used wound-rotor motors (or modern VFDs with NEMA Design C/D double-cage rotors) to break heavy loads loose from rest without overheating.",
              "twist": "Remember the golden exam fact: external rotor resistance **raises starting torque** and **shifts $s_{\\max T}$ higher**, while **leaving peak pull-out torque $T_{\\max}$ unchanged**—and it must be cut out once running or full-load efficiency plunges!",
              "problem": "In a wound-rotor induction motor, how does adding external rotor resistance affect starting torque, breakdown slip $s_{\\max T}$, and peak pull-out torque $T_{\\max}$?",
              "answer": "It **raises starting torque**, cuts starting current, and **shifts $s_{\\max T}$ higher**, while leaving the **peak height $T_{\\max}$ unchanged**."
            },
            {
              "term": "Why Large Alternators Use a Revolving Field (Stationary Armature)",
              "tag": "Synchronous Generators",
              "meaning": "Small DC generators spin their high-current armature inside stationary poles, **but** large AC power-plant alternators flip the design: the **high-voltage 3-phase armature sits stationary on the stator**, while the **low-voltage DC electromagnet spins on the rotor**!",
              "application": "Stationary stator windings easily handle `13.8–24 kV` and thousands of amperes with thick insulation, direct water/hydrogen cooling, and bolted busbars—while the spinning rotor only needs **two tiny low-voltage DC slip rings** (or a brushless exciter!) carrying ~1–2% of rated power.",
              "twist": "Also know the two rotor shapes: **Salient-pole** (many poles, large diameter, short length) for **low-speed hydro** turbines; **Cylindrical / non-salient** (2 or 4 poles, slim & long) for **high-speed steam/gas** turbines (`1,800–3,600 rpm`)!",
              "problem": "Why do large utility alternators place the high-voltage armature stationary on the stator and spin the DC field on the rotor—and which rotor shape suits hydro vs. steam turbines?",
              "answer": "Stationary stators handle high voltage (`13.8–24 kV`) and heavy cooling easily while the spinning field needs only low-power DC slip rings/brushless exciter. **Salient-pole** rotors suit low-speed **hydro**; **cylindrical** rotors suit high-speed **steam/gas** turbines."
            },
            {
              "term": "Synchronous Motors: Damper Windings, Hunting & Synchronous Condenser",
              "tag": "Synchronous Motors",
              "meaning": "A pure synchronous motor has **zero average starting torque** because the 60 Hz stator field whips past stationary rotor poles too fast to lock in! Engineers embed shorted copper bars called **damper (amortisseur) windings** in the rotor pole faces: they (1) **start the motor like a squirrel-cage induction motor** until near $N_s$ where DC excitation locks it in, and (2) **stop hunting** (speed/angle oscillations during sudden load swings)!",
              "application": "An **over-excited synchronous motor running at no shaft load** is called a **synchronous condenser**—utilities install them at big substations to inject smooth leading reactive power ($-Q$) and hold transmission voltage steady.",
              "twist": "Dual job of **damper / amortisseur windings** (a huge PRC favorite!): **(1) Self-starting** a synchronous motor, AND **(2) Damping out hunting** in BOTH synchronous motors and alternators!",
              "problem": "What two roles do damper (amortisseur) windings perform in a synchronous motor, and what is an unloaded over-excited synchronous motor called?",
              "answer": "Damper windings provide (1) **induction starting torque** from rest and (2) **damping of hunting oscillations**. An unloaded over-excited synchronous motor supplying leading VARs is a **synchronous condenser**."
            },
            {
              "term": "Parallel Operation Rules: Alternators vs. Transformers",
              "tag": "Parallel Operation",
              "meaning": "Before closing the breaker to parallel an incoming **alternator** onto a live grid (**synchronizing**), four things MUST match: (1) **Equal RMS voltage**, (2) **Equal frequency**, (3) **Same phase sequence** ($ABC$), and (4) **Zero phase angle difference** (checked via synchroscope or dark-lamp method). For paralleling **transformers**, you MUST match **polarity** (essential!), **voltage/turns ratio**, **phase shift / vector group** (e.g., never $Y$–$Y$ with $\\Delta$–$Y$!), and ideally equal **per-unit impedance** ($\\%Z$) so units share kVA proportionally!",
              "application": "Closing an alternator $180^\\circ$ out of phase creates a brutal $2\\times$-voltage short circuit that can twist steel turbine shafts right off their couplings; paralleling two transformers with reversed polarity creates a dead short across their windings!",
              "twist": "If two parallel transformers have the **same kVA and voltage ratio** but **different $\\%Z$**, the unit with the **LOWER $\\%Z$** carries the **LARGER share of the load** ($S_1 / S_2 = Z_{pu,2} / Z_{pu,1}$) and overloads first!",
              "problem": "List the four conditions required to synchronize an incoming alternator onto a live grid, and state which transformer takes the bigger share when two unequal-$\\%Z$ units run in parallel.",
              "answer": "Alternator synchronizing: equal **RMS voltage**, equal **frequency**, same **phase sequence**, and **zero phase angle difference**. In parallel transformers of equal kVA, the unit with the **lower $\\%Z$** carries the **larger load share**."
            },
            {
              "term": "Single-Phase Motors: Double-Revolving Field, Shaded-Pole & Universal",
              "tag": "Single-Phase Motors",
              "meaning": "A single-phase main winding produces a stationary pulsating field, which splits into **two equal counter-rotating fields** (forward slip $s_f$ and backward slip $s_b = 2 - s_f$). At standstill ($N=0$), $s_f = s_b = 1$, so their torques cancel (**zero starting torque**). A **shaded-pole** motor delays flux in the copper-ringed pole tip so the rotor turns **from unshaded toward shaded**. A **universal motor** is a laminated series commutator motor that runs on **both AC and DC** and can exceed $3{,}600\\text{ rpm}$ at $60\\text{ Hz}$.",
              "application": "Capacitor-start motors shift auxiliary current near $90^\\circ$ ($T_{\\text{st}} \\propto \\sin\\alpha$) for high starting torque; shaded-pole motors power small fans; universal motors power drills and blenders.",
              "twist": "Always remember $s_f + s_b = 2$ for double-revolving field slip calculations, and never run an unloaded universal motor at full voltage.",
              "problem": "A 4-pole, 60 Hz single-phase induction motor runs at $1{,}710\\text{ rpm}$. Find its forward slip $s_f$ and backward slip $s_b$, and state the rotation direction of a shaded-pole motor.",
              "answer": "$s_f = (1{,}800 - 1{,}710)/1{,}800 = \\mathbf{0.05}$ and $s_b = 2 - 0.05 = \\mathbf{1.95}$. A shaded-pole motor rotates from the **unshaded** portion toward the **shaded** portion."
            },
            {
              "term": "Plugging, Crawling (Ns/7), Double-Cage Rotors & Single-Phasing",
              "tag": "Induction Motors",
              "meaning": "**Plugging** swaps any two stator supply leads to reverse the rotating field ($s > 1$) for rapid braking. **Crawling** occurs when the 7th space harmonic creates a torque dip near **$N_s/7$** (prevented by skewed rotor bars). A **double-cage** rotor uses a high-resistance outer cage (carrying startup current when $f_r = 60\\text{ Hz}$ forces current out of the high-inductance inner cage) and a low-resistance inner cage at running slip. **Single-phasing** (losing one supply fuse) prevents starting from rest, but an already-spinning motor **keeps running and overheats**.",
              "application": "Phase-loss/overload relays protect 3-phase motors from single-phasing burnout; double-cage NEMA Design C motors start heavy conveyors without wound-rotor slip rings.",
              "twist": "Do not confuse **plugging** (swap 2 AC leads) with **dynamic braking** (inject DC into stator).",
              "problem": "What happens if one supply fuse blows while a 3-phase induction motor is already running under load, and which harmonic causes crawling near $N_s/7$?",
              "answer": "The motor **keeps running** (forward torque exceeds backward torque) and **overheats** from excessive current in the remaining two lines; **crawling** near $N_s/7$ is caused by the **7th space harmonic**."
            },
            {
              "term": "Motor Shaft Alignment (Dial Indicator) & Transformer Unity-PF Spare Capacity",
              "tag": "Maintenance & Capacity",
              "meaning": "Radial and angular **shaft misalignment** between an AC motor and driven load is measured at the coupling using a **dial indicator** (not electrical meters like a megohmmeter or clamp ammeter). For a transformer of rating $S_{\\text{rated}}$ already carrying $P_1$ at lagging PF (reactive power $Q_1 = P_1 \\tan\\theta_1$), additional **unity-power-factor** load adds purely to $P$ without changing $Q_1$, so $P_{\\text{tot,max}} = \\sqrt{S_{\\text{rated}}^2 - Q_1^2}$.",
              "application": "A $50\\text{ kVA}$ transformer carrying $25\\text{ kW}$ at $0.75$ lag ($Q_1 = 22.05\\text{ kVAR}$) can carry $P_{\\text{tot}} = \\sqrt{50^2 - 22.05^2} = 44.88\\text{ kW}$, leaving $19.88\\text{ kW}$ of additional unity-PF capacity.",
              "twist": "Never subtract existing $\\text{kVA}$ linearly from $S_{\\text{rated}}$ when adding a load at a **different** power factor—combine $P$ and $Q$ orthogonally on the power triangle!",
              "problem": "Which tool checks motor coupling shaft misalignment, and why can a $50\\text{ kVA}$ transformer serving $25\\text{ kW}$ at $0.75$ lag take $19.88\\text{ kW}$ (not $16.67\\text{ kW}$) of unity-PF load?",
              "answer": "A **dial indicator** checks shaft alignment. Because unity-PF kW adds orthogonally to $Q_1 = 22.05\\text{ kVAR}$, $P_{\\text{tot}} = \\sqrt{50^2 - 22.05^2} = 44.88\\text{ kW}$, allowing $44.88 - 25 = \\mathbf{19.88\\text{ kW}}$ more."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
