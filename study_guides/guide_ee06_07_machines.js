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
  "intro": "Electrical machines and transformers make up a major portion of the EE Professional board exam. Each page opens with a focused calculation or single-condition operating question, followed by a step-by-step walkthrough, the governing formula, and common traps to avoid.",
  "sections": [
    {
      "id": "mach-dc-gen",
      "heading": "1. DC Generators: EMF Equation, Winding Types, Connections & Efficiency",
      "lead": "A direct current (DC) generator spins copper coils inside a steady magnetic field to induce alternating voltage internally, then uses a segmented copper ring (**commutator**) as a mechanical rectifier to deliver steady DC at the terminals.",
      "blocks": [
        {
          "type": "table",
          "caption": "DC Generator Connections Quick Reference (Brush Drop $V_b$ Included When Given)",
          "headers": [
            "Generator Type",
            "Current Relationships",
            "Induced EMF ($E_g$)",
            "Typical Behavior & Application"
          ],
          "rows": [
            [
              "**Separately Excited**",
              "$I_a = I_L$; field current $I_f$ comes from an external DC supply",
              "$E_g = V_t + I_a R_a + V_b$",
              "Wide, smooth voltage control (Ward–Leonard drives)"
            ],
            [
              "**Shunt**",
              "$I_f = V_t / R_f$; $I_a = I_L + I_f$",
              "$E_g = V_t + I_a R_a + V_b$",
              "Nearly flat voltage with load; battery charging"
            ],
            [
              "**Series**",
              "$I_a = I_{se} = I_L$",
              "$E_g = V_t + I_a(R_a + R_{se}) + V_b$",
              "Voltage rises with load; DC feeder boosters"
            ],
            [
              "**Short-Shunt Compound**",
              "$V_f = V_t + I_L R_{se}$; $I_f = V_f / R_f$; $I_a = I_L + I_f$",
              "$E_g = V_f + I_a R_a + V_b$",
              "Flat or over-compounded steady DC feeders"
            ],
            [
              "**Long-Shunt Compound**",
              "$I_f = V_t / R_f$; $I_a = I_L + I_f$",
              "$E_g = V_t + I_a(R_a + R_{se}) + V_b$",
              "Same purpose; series field carries full armature current $I_a$"
            ]
          ],
          "vars": [
            [
              "$E_g, V_t$",
              "internally generated electromotive force (EMF) and external terminal voltage delivered to the load ($\\text{V}$)"
            ],
            [
              "$I_a, I_L, I_f$",
              "armature current, external load current, and shunt-field current ($\\text{A}$)"
            ],
            [
              "$R_a, R_{se}, R_f$",
              "armature resistance, series-field resistance, and shunt-field winding resistance ($\\Omega$)"
            ]
          ],
          "note": "In a **generator**, internal electromotive force $E_g$ is always larger than terminal voltage $V_t$ ($E_g = V_t + \\text{internal drops}$). In a **motor**, supply terminal voltage $V_t$ is larger than internal back EMF $E_b$ ($E_b = V_t - \\text{internal drops}$).",
          "problem": "Compare a **shunt** DC generator and a **short-shunt compound** DC generator delivering load current $I_L$ at terminal voltage $V_t$. Which winding carries $I_L$ alone, which carries $I_a = I_L + I_f$, and how does the shunt-field voltage $V_f$ differ between the two?",
          "answer": "In a **shunt** generator, $V_f = V_t$ and the armature carries $I_a = I_L + I_f$. In a **short-shunt compound** generator, the series field carries $I_L$ alone, so shunt-field voltage sits higher at $V_f = V_t + I_L R_{se}$, while the armature still carries $I_a = I_L + I_f$.",
          "walkthrough": "Trace Kirchhoff's Voltage Law (KVL) and Kirchhoff's Current Law (KCL) inward from the load terminals ($V_t, I_L$) toward the spinning armature.\nIn a plain **shunt** direct current (DC) generator, the shunt field connects directly across the output terminals, so its voltage is simply $V_f = V_t$ and its current is $I_f = V_t / R_f$. By KCL, the armature must supply both the load and its own field, so the armature carries $I_a = I_L + I_f$.\nIn a **short-shunt compound** generator, a series-field coil ($R_{se}$) sits directly in the outgoing load wire, while the shunt field taps strictly across the armature behind $R_{se}$. Therefore, the **series field** carries the load current $I_L$ alone, creating a voltage drop $I_L R_{se}$. Adding that drop to $V_t$ places the shunt field at a higher voltage, $V_f = V_t + I_L R_{se}$, while the armature still supplies $I_a = I_L + I_f$ before adding its own internal drop $I_a R_a$ to reach $E_g$."
        },
        {
          "type": "concept",
          "title": "DC Generator Core Formulas",
          "body": "Use Fleming's **Right-Hand Rule** for generators (shaft motion plus magnetic field induces electromotive force, EMF) and Fleming's **Left-Hand Rule** for motors (armature current plus magnetic field produces mechanical motion).",
          "formulas": [
            {
              "label": "DC Generator Induced EMF & Lap vs. Wave Paths",
              "eq": "\\begin{aligned}E_g &= \\frac{P \\Phi Z N}{60 a} \\\\\\text{Lap:}\\; a &= m P, \\quad \\text{Wave:}\\; a = 2 m\\end{aligned}",
              "vars": [
                [
                  "$E_g$",
                  "internally generated DC electromotive force (EMF) inside the armature ($\\text{V}$)"
                ],
                [
                  "$P, \\Phi$",
                  "number of magnetic field poles and magnetic flux **per pole** in webers ($\\text{Wb}$; $1\\text{ Wb} = 10^8\\text{ maxwells or lines}$)"
                ],
                [
                  "$Z, N$",
                  "total active armature conductors (slots times conductors per slot) and shaft speed in revolutions per minute ($\\text{rpm}$)"
                ],
                [
                  "$a, m$",
                  "number of parallel armature current paths and winding plexity ($m = 1$ for simplex, $2$ for duplex, $3$ for triplex)"
                ]
              ],
              "steps": [
                "Convert magnetic flux per pole $\\Phi$ to webers (if given in maxwells or magnetic lines, divide by $10^8$).",
                "Determine the number of parallel paths $a$: a **lap** winding has $a = m P$ (more parallel paths for high current and low voltage), whereas a **wave** winding has $a = 2 m$ (only $2$ paths for simplex wave, suited for high voltage and low current).",
                "Substitute $P$, $\\Phi$, $Z$, $N$, and $a$ into $E_g = P \\Phi Z N / (60 a)$."
              ],
              "variations": [
                "**Same-machine ratio shortcut:** When pole count $P$, conductor count $Z$, and paths $a$ stay fixed, generated voltage is strictly proportional to flux times speed: $E_2 / E_1 = (\\Phi_2 / \\Phi_1)(N_2 / N_1)$.",
                "**Duplex and triplex windings:** Always multiply by plexity $m$—a $4$-pole **duplex** ($m = 2$) lap winding has $a = 2 \\times 4 = 8$ paths, and a $4$-pole **duplex** wave winding has $a = 2 \\times 2 = 4$ paths."
              ],
              "example": "A $4$-pole generator with $Z = 600$ conductors and $\\Phi = 0.025\\text{ Wb/pole}$ spinning at $1{,}200\\text{ rpm}$ has numerator $4(0.025)(600)(1{,}200) = 72{,}000$. Simplex lap ($a = 4$) divides by $60(4) = 240$ to give $E_g = 300.0\\text{ V}$; simplex wave ($a = 2$) divides by $60(2) = 120$ to double voltage to $600.0\\text{ V}$.",
              "trap": "Read carefully whether a problem specifies **coils** (multiply coils by $2$ times turns per coil to get active conductors $Z$) or **conductors**, and check for **duplex ($m = 2$)** wording.",
              "problem": "A 4-pole DC generator has $Z = 600$ active armature conductors, flux $\\Phi = 0.025\\text{ Wb/pole}$, and spins at $1{,}200\\text{ rpm}$. Find generated EMF $E_g$ if wound (a) simplex lap, and (b) simplex wave.",
              "answer": "(a) Simplex lap ($a = 4$): **$300.0\\text{ V}$**; (b) Simplex wave ($a = 2$): **$600.0\\text{ V}$**.",
              "walkthrough": "We are given a direct current (DC) generator with $P = 4$ poles, $Z = 600$ active armature conductors, magnetic flux per pole $\\Phi = 0.025\\text{ Wb}$, and rotational speed $N = 1{,}200\\text{ rpm}$. Apply the DC generated electromotive force (EMF) equation $E_g = P \\Phi Z N / (60 a)$.\nFirst, calculate the shared numerator: $P \\Phi Z N = (4)(0.025\\text{ Wb})(600)(1{,}200\\text{ rpm}) = (0.10)(720{,}000) = 72{,}000$.\nFor part (a), a **simplex lap** winding ($m = 1$) has $a = m P = 1(4) = 4$ parallel paths, giving denominator $60 a = 60(4) = 240$. Dividing yields $E_g = \\frac{72{,}000}{240} = 300.0\\text{ V}$.\nFor part (b), a **simplex wave** winding ($m = 1$) always has $a = 2 m = 2$ parallel paths regardless of pole count, giving denominator $60(2) = 120$. Dividing yields $E_g = \\frac{72{,}000}{120} = 600.0\\text{ V}$ (double the lap voltage because twice as many conductors sit in series per path)."
            },
            {
              "label": "Shunt & Series DC Generator Circuit Equations",
              "eq": "\\begin{aligned}\\text{Shunt:}\\quad I_a &= I_L + \\frac{V_t}{R_f}, \\quad E_g = V_t + I_a R_a + V_b \\\\\\text{Series:}\\quad I_a &= I_L, \\quad E_g = V_t + I_a(R_a + R_{se}) + V_b\\end{aligned}",
              "diagram": {
                "id": "mach-dc-circuits",
                "caption": "Side-by-side DC shunt generator and DC shunt motor circuits: in the generator, armature current feeds both the load and shunt field ($I_a = I_L + I_f$, $V_t = E_a - I_a R_a$); in the motor, supply current splits between armature and shunt field ($I_a = I_L - I_f$, $E_b = V_t - I_a R_a$)."
              },
              "vars": [
                [
                  "$V_t, I_L$",
                  "terminal voltage across the external load ($\\text{V}$) and load current $I_L = P_L / V_t$ ($\\text{A}$)"
                ],
                [
                  "$I_f, R_f$",
                  "shunt-field current ($V_t / R_f$) and high-resistance shunt-field winding ($\\Omega$)"
                ],
                [
                  "$R_a, R_{se}, V_b$",
                  "armature resistance, very low series-field resistance ($\\Omega$), and total brush contact voltage drop (commonly $2\\text{ V}$ total when specified)"
                ]
              ],
              "steps": [
                "Find external load current $I_L = P_{\\text{load}} / V_t$ if power is given instead of current.",
                "For a shunt generator, compute shunt-field current $I_f = V_t / R_f$ and **add** it to load current ($I_a = I_L + I_f$), because the generator armature feeds both the load and its own field.",
                "Add the internal armature drop $I_a R_a$ and any given brush drop $V_b$ to terminal voltage $V_t$ to obtain generated electromotive force (EMF) $E_g$."
              ],
              "variations": [
                "**Brush drop wording:** '$1\\text{ V}$ per brush' means **$2\\text{ V}$ total** (one positive brush plus one negative brush in series), whereas 'total brush drop of $2\\text{ V}$' is already the complete $V_b = 2\\text{ V}$.",
                "**Gross electrical power developed:** Total mechanical power converted into electrical watts inside the armature is $P_{\\text{dev}} = E_g I_a$."
              ],
              "example": "A shunt generator delivering $48\\text{ A}$ at $220\\text{ V}$ with $R_f = 110\\,\\Omega$, $R_a = 0.20\\,\\Omega$, and $V_b = 2\\text{ V}$ draws $I_f = 220 / 110 = 2.0\\text{ A}$, giving $I_a = 48 + 2 = 50.0\\text{ A}$, $I_a R_a = 10.0\\text{ V}$, and $E_g = 220 + 10 + 2 = 232.0\\text{ V}$.",
              "trap": "Always check the sign of $I_f$: in a shunt **generator**, $I_a = I_L + I_f$ (addition), whereas in a shunt **motor**, $I_a = I_L - I_f$ (subtraction).",
              "problem": "A DC shunt generator delivers $48\\text{ A}$ at $220\\text{ V}$ with $R_f = 110\\,\\Omega$, $R_a = 0.20\\,\\Omega$, and $2\\text{ V}$ total brush drop. Calculate armature current $I_a$ and generated EMF $E_g$.",
              "answer": "$I_a = 50.0\\text{ A}$; $E_g = 232.0\\text{ V}$.",
              "walkthrough": "We are given a direct current (DC) shunt generator delivering load current $I_L = 48\\text{ A}$ at terminal voltage $V_t = 220\\text{ V}$, with shunt-field resistance $R_f = 110\\,\\Omega$, armature resistance $R_a = 0.20\\,\\Omega$, and total brush drop $V_b = 2\\text{ V}$.\nFirst, calculate the shunt-field current drawn directly across the $220\\text{ V}$ terminals: $I_f = \\frac{V_t}{R_f} = \\frac{220\\text{ V}}{110\\,\\Omega} = 2.0\\text{ A}$.\nSecond, because a generator's armature supplies both the load and its own field winding, add the two currents: $I_a = I_L + I_f = 48\\text{ A} + 2.0\\text{ A} = 50.0\\text{ A}$.\nThird, calculate the internal armature resistive drop: $I_a R_a = (50.0\\text{ A})(0.20\\,\\Omega) = 10.0\\text{ V}$. Add this drop and the $2\\text{ V}$ brush drop to terminal voltage to find generated electromotive force (EMF): $E_g = V_t + I_a R_a + V_b = 220 + 10.0 + 2 = 232.0\\text{ V}$."
            },
            {
              "label": "Compound DC Generator (Short-Shunt vs. Long-Shunt)",
              "eq": "\\begin{aligned}\\text{Short:}\\quad V_f &= V_t + I_L R_{se}, \\quad E_g = V_f + I_a R_a \\\\\\text{Long:}\\quad I_f &= \\frac{V_t}{R_f}, \\quad E_g = V_t + I_a(R_a + R_{se})\\end{aligned}",
              "vars": [
                [
                  "$V_f$",
                  "voltage across the shunt field in a short-shunt generator, equal to the armature terminal voltage ($\\text{V}$)"
                ],
                [
                  "$R_{se}$",
                  "series-field winding resistance ($\\Omega$), replaced by $R_{se} \\parallel R_d$ if a parallel diverter resistor $R_d$ is attached"
                ],
                [
                  "$I_a, I_L$",
                  "armature current ($I_L + I_f$) and external load current ($\\text{A}$)"
                ]
              ],
              "steps": [
                "For **short-shunt**, the shunt field sits directly across the armature behind the series field: step 1, find $V_f = V_t + I_L R_{se}$; step 2, compute $I_f = V_f / R_f$ and $I_a = I_L + I_f$; step 3, compute $E_g = V_f + I_a R_a$ (plus $V_b$ if given).",
                "For **long-shunt**, the shunt field sits across the outer load terminals: compute $I_f = V_t / R_f$, then $I_a = I_L + I_f$, and finally $E_g = V_t + I_a(R_a + R_{se})$ (plus $V_b$ if given).",
                "Check compounding polarity: **cumulative** compounding adds series flux to shunt flux (stabilizing voltage), whereas **differential** compounding opposes shunt flux (causing sharp voltage droop useful for arc welding)."
              ],
              "variations": [
                "**Series-field diverter resistor ($R_d$):** A diverter connected in parallel with $R_{se}$ lowers the effective series resistance to $R_{se,\\text{eff}} = (R_{se} R_d)/(R_{se} + R_d)$ and reduces series flux.",
                "**Flat-compound versus over-compound:** A flat-compound generator holds full-load voltage equal to no-load voltage ($0\\%$ voltage regulation); an over-compound generator rises slightly above no-load voltage (negative regulation) to compensate for long feeder voltage drops."
              ],
              "example": "A short-shunt generator delivering $50\\text{ A}$ at $240\\text{ V}$ with $R_{se} = 0.06\\,\\Omega$, $R_f = 60.75\\,\\Omega$, and $R_a = 0.10\\,\\Omega$ has $V_f = 240 + 3.0 = 243.0\\text{ V}$, $I_f = 243.0 / 60.75 = 4.0\\text{ A}$, $I_a = 54.0\\text{ A}$, and $E_g = 243.0 + 5.4 = 248.4\\text{ V}$.",
              "trap": "In a **short-shunt** generator, never compute shunt-field current from $V_t / R_f$—the shunt field sits at the higher voltage $V_f = V_t + I_L R_{se}$.",
              "problem": "A short-shunt compound generator delivers $50\\text{ A}$ at $240\\text{ V}$ with $R_{se} = 0.06\\,\\Omega$, $R_f = 60.75\\,\\Omega$, and $R_a = 0.10\\,\\Omega$ (neglect brush drop). Calculate the shunt-field voltage $V_f$ and generated EMF $E_g$.",
              "answer": "$V_f = 243.0\\text{ V}$; $E_g = 248.4\\text{ V}$.",
              "walkthrough": "We are given a **short-shunt** compound direct current (DC) generator delivering load current $I_L = 50\\text{ A}$ at terminal voltage $V_t = 240\\text{ V}$, with $R_{se} = 0.06\\,\\Omega$, $R_f = 60.75\\,\\Omega$, and $R_a = 0.10\\,\\Omega$ (brush drop neglected).\nFirst, find the voltage drop across the series winding, which carries $I_L = 50\\text{ A}$ alone: $I_L R_{se} = (50\\text{ A})(0.06\\,\\Omega) = 3.0\\text{ V}$. Add this to $V_t$ to find the shunt-field (and armature-terminal) voltage: $V_f = 240 + 3.0 = 243.0\\text{ V}$.\nSecond, compute shunt-field current from $V_f$: $I_f = \\frac{V_f}{R_f} = \\frac{243.0\\text{ V}}{60.75\\,\\Omega} = 4.0\\text{ A}$. Add to load current to get armature current: $I_a = I_L + I_f = 50 + 4.0 = 54.0\\text{ A}$.\nThird, calculate the armature resistive drop $I_a R_a = (54.0\\text{ A})(0.10\\,\\Omega) = 5.4\\text{ V}$ and add it to $V_f$ to get generated electromotive force (EMF): $E_g = 243.0 + 5.4 = 248.4\\text{ V}$."
            },
            {
              "label": "Voltage Regulation & Armature Reaction AT/Pole",
              "eq": "\\begin{aligned}\\%\\text{VR} &= \\frac{V_{\\text{NL}} - V_{\\text{FL}}}{V_{\\text{FL}}} \\times 100\\% \\\\AT_d/\\text{pole} &= \\frac{Z I_a}{a}\\cdot\\frac{\\theta_m}{360^\\circ} = \\frac{Z I_a \\theta_e}{180^\\circ a P}\\end{aligned}",
              "vars": [
                [
                  "$\\%\\text{VR}$",
                  "percent voltage regulation (VR): a smaller magnitude indicates steadier terminal voltage from no load to full load"
                ],
                [
                  "$V_{\\text{NL}}, V_{\\text{FL}}$",
                  "no-load terminal voltage and rated full-load terminal voltage ($\\text{V}$)"
                ],
                [
                  "$AT_d/\\text{pole}$",
                  "demagnetizing ampere-turns per pole caused by brush shift angle $\\theta_m$ (mechanical degrees) or $\\theta_e = (P/2)\\theta_m$ (electrical degrees)"
                ],
                [
                  "$Z, I_a, a, P$",
                  "total armature conductors, armature current ($\\text{A}$), parallel paths, and number of magnetic poles"
                ]
              ],
              "steps": [
                "For percent voltage regulation (VR), always subtract full-load voltage from no-load voltage and divide strictly by **full-load voltage $V_{\\text{FL}}$**.",
                "For armature reaction, compute total armature ampere-turns per pole as $Z I_a / (2 a P)$ and convert mechanical brush shift $\\theta_m$ into electrical angle $\\theta_e = (P/2)\\theta_m$.",
                "Multiply total ampere-turns per pole by $\\theta_e / 90^\\circ$ for demagnetizing ampere-turns per pole (or directly $\\frac{Z I_a}{a}\\cdot\\frac{\\theta_m}{360^\\circ}$), leaving $(1 - \\theta_e / 90^\\circ)$ as cross-magnetizing ampere-turns per pole."
              ],
              "variations": [
                "**Two effects of armature reaction:** (1) **Cross-magnetization** twists the main field and shifts the magnetic neutral axis (MNA) **forward** (in the direction of rotation) in a generator, and **backward** (against rotation) in a motor; (2) **Demagnetization** directly weakens total useful flux.",
                "**Electrical versus mechanical angle:** Always apply $\\theta_e = (P/2)\\theta_m$—for example, a $5^\\circ$ mechanical brush shift on a $4$-pole machine equals $10^\\circ$ electrical."
              ],
              "example": "A DC shunt generator reads $V_{\\text{NL}} = 250\\text{ V}$ at no load and $V_{\\text{FL}} = 240\\text{ V}$ at full load. The drop is $10\\text{ V}$, so $\\%\\text{VR} = (10 / 240) \\times 100\\% = 4.17\\%$.",
              "trap": "Never divide by no-load voltage $V_{\\text{NL}}$ when computing voltage regulation—**full-load voltage $V_{\\text{FL}}$** always belongs in the denominator.",
              "problem": "A DC shunt generator reads $250\\text{ V}$ at no load and $240\\text{ V}$ at full load. Find its percent voltage regulation—and state which direction armature reaction shifts the magnetic neutral axis (MNA) in a generator versus a motor.",
              "answer": "$\\%\\text{VR} = 4.17\\%$; MNA shifts **forward** (with rotation) in a **generator**, and **backward** (against rotation) in a **motor**.",
              "walkthrough": "We are given no-load voltage $V_{\\text{NL}} = 250\\text{ V}$ and full-load voltage $V_{\\text{FL}} = 240\\text{ V}$. Apply the standard percent voltage regulation (VR) definition with full-load voltage in the denominator.\nFirst, find the voltage change from no load to full load: $V_{\\text{NL}} - V_{\\text{FL}} = 250 - 240 = 10\\text{ V}$.\nNext, divide by full-load voltage $240\\text{ V}$ and multiply by $100\\%$: $\\%\\text{VR} = \\frac{10}{240} \\times 100\\% = (0.041667)(100\\%) \\approx 4.17\\%$.\nFor the armature reaction shift: armature current creates a cross-magnetizing field that distorts the main pole flux, rotating the **magnetic neutral axis (MNA)** **forward** (in the direction of rotation) in a **generator**, and **backward** (opposite to rotation) in a **motor**."
            },
            {
              "label": "DC Generator Efficiency & Maximum Efficiency Condition",
              "eq": "\\begin{aligned}\\eta &= \\frac{P_{\\text{out}}}{P_{\\text{out}} + P_{\\text{const}} + I_a^2 R_a} \\times 100\\% \\\\\\text{Max }\\eta &\\iff I_a^2 R_a = P_{\\text{const}} \\implies I_a = \\sqrt{\\frac{P_{\\text{const}}}{R_a}}\\end{aligned}",
              "vars": [
                [
                  "$\\eta$",
                  "overall (commercial) generator efficiency in percent ($\\%$)"
                ],
                [
                  "$P_{\\text{out}}$",
                  "useful electrical output power delivered to the load ($V_t I_L$, in $\\text{W}$)"
                ],
                [
                  "$P_{\\text{const}}$",
                  "constant losses (core hysteresis, eddy-current, friction, windage, plus shunt-field loss $V_t I_f$, in $\\text{W}$)"
                ],
                [
                  "$I_a^2 R_a$",
                  "variable armature copper loss, which grows with armature current squared ($\\text{W}$)"
                ]
              ],
              "steps": [
                "Separate all machine losses into **constant losses** ($P_{\\text{rot}} + P_{\\text{core}} + V_t I_f$) and **variable copper losses** ($I_a^2 R_a$, plus $I_L^2 R_{se}$ in a compound machine).",
                "Calculate overall efficiency from $\\eta = P_{\\text{out}} / (P_{\\text{out}} + P_{\\text{const}} + P_{\\text{cu}}) \\times 100\\%$.",
                "To find the armature current that gives **maximum efficiency**, equate variable copper loss to constant loss ($I_a^2 R_a = P_{\\text{const}}$) and solve $I_a = \\sqrt{P_{\\text{const}} / R_a}$."
              ],
              "variations": [
                "**Three generator efficiencies:** Mechanical efficiency $\\eta_m = E_g I_a / P_{\\text{in}}$, electrical efficiency $\\eta_e = V_t I_L / (E_g I_a)$, and commercial (overall) efficiency $\\eta_c = \\eta_m \\times \\eta_e = V_t I_L / P_{\\text{in}}$.",
                "**Universal maximum-efficiency law:** Variable loss equals constant loss holds across DC generators, DC motors, and power transformers alike."
              ],
              "example": "A generator delivering $20\\text{ kW}$ with $P_{\\text{const}} = 900\\text{ W}$, $I_a = 90\\text{ A}$, and $R_a = 0.15\\,\\Omega$ has copper loss $90^2(0.15) = 1{,}215\\text{ W}$, so $\\eta = 20{,}000 / (20{,}000 + 900 + 1{,}215) = 20{,}000 / 22{,}115 = 90.44\\%$.",
              "trap": "In a shunt generator, the **shunt-field loss ($V_t I_f$)** stays essentially fixed at rated voltage—always include it inside $P_{\\text{const}}$, not inside variable copper loss.",
              "problem": "A DC generator has constant losses $P_{\\text{const}} = 1{,}000\\text{ W}$ and armature resistance $R_a = 0.25\\,\\Omega$. At what armature current $I_a$ does maximum efficiency occur?",
              "answer": "**$63.25\\text{ A}$**.",
              "walkthrough": "We are given constant losses $P_{\\text{const}} = 1{,}000\\text{ W}$ and armature resistance $R_a = 0.25\\,\\Omega$. A direct current (DC) generator reaches maximum efficiency when its variable armature copper loss equals its constant losses: $I_a^2 R_a = P_{\\text{const}}$.\nSolve for $I_a^2$ by dividing constant losses by armature resistance: $I_a^2 = \\frac{P_{\\text{const}}}{R_a} = \\frac{1{,}000\\text{ W}}{0.25\\,\\Omega} = 4{,}000\\text{ A}^2$.\nTake the square root to obtain armature current: $I_a = \\sqrt{4{,}000} \\approx 63.25\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-dc-mot",
      "heading": "2. DC Motors: Back EMF, Torque, Speed Control, Starting & Tests",
      "lead": "A direct current (DC) motor is the exact same physical machine as a DC generator run in reverse: supply voltage pushes current into the armature to spin the shaft, and that rotation automatically generates an opposing **back electromotive force (back EMF, $E_b$)** that regulates armature current.",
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
              "Nearly constant speed; **an open field circuit causes dangerous runaway** at light load."
            ],
            [
              "**Series**",
              "$\\Phi \\propto I_a$ (below saturation)",
              "$T \\propto I_a^2$ (very high starting torque)",
              "Speed drops sharply under load; **must never run at no load** (runs away; always direct-coupled or geared)."
            ],
            [
              "**Cumulative Compound**",
              "Series flux aids shunt flux",
              "High starting torque",
              "Speed droops more than shunt yet stays safe at no load (shunt flux caps speed); used for presses and elevators."
            ],
            [
              "**Differential Compound**",
              "Series flux opposes shunt flux",
              "Low starting torque",
              "Speed stays flat or **rises with load** and can become unstable under heavy overload; rarely used."
            ]
          ],
          "note": "Because shaft speed follows $N \\propto (V_t - I_a R_a) / \\Phi$, any condition that allows magnetic flux $\\Phi$ to collapse toward zero while supply voltage remains applied causes dangerous overspeed.",
          "problem": "Compare a DC **shunt** motor and a DC **series** motor when armature current $I_a$ doubles (below magnetic saturation), and explain why a series motor must never be belt-driven.",
          "answer": "Shunt torque **doubles** ($T \\propto I_a$); series torque **quadruples** ($T \\propto I_a^2$). A snapped belt removes the load ($I_a \\to 0$ and $\\Phi \\to 0$), causing a series motor to **run away** destructively.",
          "walkthrough": "Electromagnetic torque in every direct current (DC) motor obeys $T \\propto \\Phi I_a$, where $\\Phi$ is field flux per pole and $I_a$ is armature current.\nIn a **shunt** motor, the field sits across a fixed supply voltage $V_t$, so $\\Phi$ stays nearly constant. Doubling $I_a$ therefore **doubles** torque ($T_2 / T_1 = 2$).\nIn an unsaturated **series** motor, the same current $I_a$ flows through the series field winding, so $\\Phi \\propto I_a$. Substituting this into $T \\propto \\Phi I_a$ yields $T \\propto I_a^2$, meaning doubling $I_a$ **quadruples** torque ($T_2 / T_1 = 2^2 = 4$).\nA series motor must never be belt-driven because a broken belt suddenly removes all shaft load, dropping $I_a$ and flux $\\Phi$ close to zero. Since speed obeys $N \\propto E_b / \\Phi$, collapsing flux sends speed racing uncontrollably upward (**runaway**) until centrifugal force destroys the rotor."
        },
        {
          "type": "concept",
          "title": "Back EMF, Torque, Speed, Starting & Testing Formulas",
          "body": "As a helpful mechanical analogy (not a literal valve), back electromotive force ($E_b$) works like an automatic self-regulating governor: when mechanical load slows the shaft slightly, $E_b$ drops, widening $(V_t - E_b)$ so extra armature current flows to develop the added torque.",
          "formulas": [
            {
              "label": "DC Motor Back EMF ($E_b$) & Developed Mechanical Power",
              "eq": "\\begin{aligned}E_b &= V_t - I_a R_a - V_b \\\\P_{\\text{dev}} &= E_b I_a = \\frac{2\\pi N T_{\\text{dev}}}{60}\\end{aligned}",
              "vars": [
                [
                  "$E_b$",
                  "back (counter) electromotive force (EMF) induced inside the spinning motor armature ($\\text{V}$)"
                ],
                [
                  "$V_t, I_a$",
                  "DC supply voltage ($\\text{V}$) and armature current ($I_a = I_L - I_f$ in a shunt motor, in $\\text{A}$)"
                ],
                [
                  "$P_{\\text{dev}}$",
                  "gross mechanical power developed inside the armature before subtracting friction, windage, and core losses ($\\text{W}$)"
                ],
                [
                  "$N, T_{\\text{dev}}$",
                  "shaft speed in revolutions per minute ($\\text{rpm}$) and gross developed torque ($\\text{N}\\cdot\\text{m}$)"
                ]
              ],
              "steps": [
                "In a shunt motor, first subtract shunt-field current from total line current: $I_a = I_L - V_t / R_f$.",
                "Subtract the armature resistive drop $I_a R_a$ (and brush drop $V_b$ if given) from supply voltage $V_t$ to obtain back EMF $E_b$.",
                "Multiply $P_{\\text{dev}} = E_b I_a$ for gross developed watts, and subtract rotational losses $P_{\\text{rot}}$ if net shaft output power $P_{\\text{sh}}$ is requested."
              ],
              "variations": [
                "**Theoretical maximum developed power:** Occurs mathematically at **$E_b = V_t / 2$** (at only $50\\%$ electrical efficiency—never operated there continuously because excessive current would burn the windings).",
                "**Horsepower conversion:** On PRC Registered Electrical Engineer (REE) exams, always use electrical horsepower: $1\\text{ horsepower (hp)} = 746\\text{ W}$."
              ],
              "example": "A $230\\text{ V}$ DC motor drawing $I_a = 40\\text{ A}$ with $R_a = 0.25\\,\\Omega$ has drop $I_a R_a = 10.0\\text{ V}$, back EMF $E_b = 230 - 10 = 220.0\\text{ V}$, and gross power $P_{\\text{dev}} = 220(40) = 8{,}800\\text{ W}$ ($8{,}800 / 746 \\approx 11.80\\text{ hp}$).",
              "trap": "In a shunt motor, total supply current feeds both the field and the armature, so always subtract: **$I_a = I_L - I_f$** (never add $I_f$).",
              "problem": "A $230\\text{ V}$ DC motor draws armature current $I_a = 40\\text{ A}$ with $R_a = 0.25\\,\\Omega$. Calculate its back EMF $E_b$ and gross developed mechanical power $P_{\\text{dev}}$.",
              "answer": "$E_b = 220.0\\text{ V}$; $P_{\\text{dev}} = 8{,}800\\text{ W}$ ($11.80\\text{ hp}$).",
              "walkthrough": "We are given a direct current (DC) motor supplied at $V_t = 230\\text{ V}$, drawing armature current $I_a = 40\\text{ A}$ through armature resistance $R_a = 0.25\\,\\Omega$ (with brush drop neglected).\nFirst, calculate the internal armature voltage drop: $I_a R_a = (40\\text{ A})(0.25\\,\\Omega) = 10.0\\text{ V}$. Because back electromotive force (EMF) opposes the supply voltage in a motor, subtract this drop from $V_t$: $E_b = V_t - I_a R_a = 230 - 10.0 = 220.0\\text{ V}$.\nSecond, calculate gross developed mechanical power by multiplying back EMF by armature current: $P_{\\text{dev}} = E_b I_a = (220.0\\text{ V})(40\\text{ A}) = 8{,}800\\text{ W}$.\nConverting to electrical horsepower ($1\\text{ hp} = 746\\text{ W}$) gives $P_{\\text{dev}} = \\frac{8{,}800}{746} \\approx 11.80\\text{ hp}$."
            },
            {
              "label": "DC Motor Developed Torque & Shaft Torque",
              "eq": "\\begin{aligned}T_{\\text{dev}} &= \\frac{60 E_b I_a}{2\\pi N} = 0.159\\,\\frac{P \\Phi Z I_a}{a} \\\\T_{\\text{sh}} &= \\frac{60 P_{\\text{sh}}}{2\\pi N} = T_{\\text{dev}} - T_{\\text{loss}}\\end{aligned}",
              "vars": [
                [
                  "$T_{\\text{dev}}, T_{\\text{sh}}$",
                  "gross electromagnetic torque developed on the armature and net useful output shaft torque ($\\text{N}\\cdot\\text{m}$; $1\\text{ lb-ft} = 1.356\\text{ N}\\cdot\\text{m}$)"
                ],
                [
                  "$\\omega, N$",
                  "angular shaft speed ($\\omega = 2\\pi N / 60\\text{ rad/s}$) and rotational speed in revolutions per minute ($\\text{rpm}$)"
                ],
                [
                  "$0.159$",
                  "rounded constant equal to $1 / (2\\pi) \\approx 0.15915$"
                ]
              ],
              "steps": [
                "When $E_b$, $I_a$, and $N$ (or $P_{\\text{dev}}$ and $N$) are known, convert speed to radians per second ($\\omega = 2\\pi N / 60$) and divide $T_{\\text{dev}} = P_{\\text{dev}} / \\omega$.",
                "When physical winding details ($P, \\Phi, Z, a$) and $I_a$ are given instead, use $T_{\\text{dev}} = 0.159\\,P \\Phi Z I_a / a$.",
                "For useful output **shaft torque**, substitute net output power $P_{\\text{sh}}$ into $T_{\\text{sh}} = 60 P_{\\text{sh}} / (2\\pi N)$."
              ],
              "variations": [
                "**Shunt versus series torque scaling:** Because $T \\propto \\Phi I_a$, a **shunt** motor (nearly constant $\\Phi$) has linear torque ($T \\propto I_a$), while an unsaturated **series** motor ($\\Phi \\propto I_a$) develops quadratic torque ($T \\propto I_a^2$), ideal for heavy hoists and electric traction.",
                "**Imperial torque formula:** When power is in horsepower ($\\text{hp}$) and speed in $\\text{rpm}$, torque in pound-feet is $T_{\\text{lb-ft}} = 5{,}252 \\times \\text{hp} / N$."
              ],
              "example": "At $N = 1{,}200\\text{ rpm}$, angular speed is $\\omega = 2\\pi(1{,}200)/60 = 40\\pi \\approx 125.66\\text{ rad/s}$. Developing $P_{\\text{dev}} = 8{,}800\\text{ W}$ yields $T_{\\text{dev}} = 8{,}800 / 125.664 \\approx 70.03\\text{ N}\\cdot\\text{m}$.",
              "trap": "Always check whether the prompt asks for **developed (armature) torque** (which uses $P_{\\text{dev}} = E_b I_a$) or **useful shaft torque** (which uses net output $P_{\\text{sh}}$).",
              "problem": "A DC motor develops $P_{\\text{dev}} = 8{,}800\\text{ W}$ at $1{,}200\\text{ rpm}$. Find its gross developed torque $T_{\\text{dev}}$ in $\\text{N}\\cdot\\text{m}$.",
              "answer": "**$70.03\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "We are given gross developed mechanical power $P_{\\text{dev}} = 8{,}800\\text{ W}$ and shaft speed $N = 1{,}200\\text{ rpm}$. Apply the mechanical power-torque relation $T_{\\text{dev}} = P_{\\text{dev}} / \\omega = 60 P_{\\text{dev}} / (2\\pi N)$.\nFirst, convert speed from revolutions per minute (rpm) to radians per second: $\\omega = \\frac{2\\pi(1{,}200)}{60} = 40\\pi \\approx 125.664\\text{ rad/s}$.\nNext, divide developed power by angular speed: $T_{\\text{dev}} = \\frac{8{,}800\\text{ W}}{125.664\\text{ rad/s}} \\approx 70.03\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "DC Motor Speed Control & Speed Regulation",
              "eq": "\\begin{aligned}\\frac{N_2}{N_1} &= \\frac{E_{b2}}{E_{b1}}\\cdot\\frac{\\Phi_1}{\\Phi_2}, \\quad N \\propto \\frac{E_b}{\\Phi} \\\\\\%\\text{SR} &= \\frac{N_{\\text{NL}} - N_{\\text{FL}}}{N_{\\text{FL}}} \\times 100\\%\\end{aligned}",
              "vars": [
                [
                  "$N_1, N_2$",
                  "initial and new motor shaft speeds in revolutions per minute ($\\text{rpm}$)"
                ],
                [
                  "$E_{b1}, E_{b2}$",
                  "initial and new back electromotive forces ($V_t - I_a R_a$, in $\\text{V}$)"
                ],
                [
                  "$\\Phi_1, \\Phi_2$",
                  "initial and new magnetic flux per pole (notice flux appears inverted: weakening $\\Phi$ makes the motor spin **faster**)"
                ],
                [
                  "$\\%\\text{SR}$",
                  "percent speed regulation (SR): positive for shunt and cumulative-compound motors, and potentially negative for differential-compound motors"
                ]
              ],
              "steps": [
                "Calculate both back EMFs: $E_{b1} = V_{t1} - I_{a1} R_{a1}$ and $E_{b2} = V_{t2} - I_{a2} R_{a2}$.",
                "Determine the flux ratio $\\Phi_1 / \\Phi_2$: at constant shunt-field excitation, $\\Phi_1 / \\Phi_2 = 1$; if flux weakens by $10\\%$, then $\\Phi_2 = 0.90\\,\\Phi_1$, making $\\Phi_1 / \\Phi_2 = 1 / 0.90$.",
                "Multiply out $N_2 = N_1 (E_{b2} / E_{b1})(\\Phi_1 / \\Phi_2)$."
              ],
              "variations": [
                "**Two classic speed-control zones:** **Armature voltage or series resistance control** lowers speed **below** base speed (constant-torque zone), whereas **field-weakening control** raises speed **above** base speed (constant-power zone).",
                "**Shunt-field rheostat behavior:** Adding resistance into the shunt-field circuit lowers field current $I_f$, which weakens magnetic flux $\\Phi$ and causes the motor to **speed up**."
              ],
              "example": "A DC motor running at $1{,}200\\text{ rpm}$ with $E_{b1} = 220\\text{ V}$ has its flux weakened by $10\\%$ ($\\Phi_2 = 0.90\\Phi_1$) while $E_{b2} = 215\\text{ V}$. The back-EMF ratio is $215/220 = 0.97727$ and the inverse flux ratio is $1/0.90 = 1.11111$, giving $N_2 = 1{,}200(0.97727)(1.11111) \\approx 1{,}303.0\\text{ rpm}$.",
              "trap": "Adding resistance in series with the **armature** slows a DC motor down, whereas adding resistance in series with the **shunt field** speeds it **up**.",
              "problem": "A DC shunt motor runs at $1{,}200\\text{ rpm}$ with $E_{b1} = 220\\text{ V}$. If field rheostat resistance is increased so field flux weakens by $10\\%$ ($\\Phi_2 = 0.90\\Phi_1$) while $E_{b2} = 215\\text{ V}$, does the motor speed up or slow down, and what is the new speed $N_2$?",
              "answer": "The motor **speeds up** to **$1{,}303.0\\text{ rpm}$**.",
              "walkthrough": "We are given initial speed $N_1 = 1{,}200\\text{ rpm}$, initial back electromotive force (EMF) $E_{b1} = 220\\text{ V}$, new back EMF $E_{b2} = 215\\text{ V}$, and weakened flux $\\Phi_2 = 0.90\\,\\Phi_1$. Apply the DC motor speed ratio equation $N_2 = N_1 (E_{b2} / E_{b1})(\\Phi_1 / \\Phi_2)$.\nFirst, compute the back-EMF ratio: $\\frac{E_{b2}}{E_{b1}} = \\frac{215}{220} \\approx 0.97727$.\nSecond, compute the inverted flux ratio: $\\frac{\\Phi_1}{\\Phi_2} = \\frac{1}{0.90} \\approx 1.11111$. Because the $11.1\\%$ boost from weaker flux outweighs the $2.3\\%$ drop in back EMF, the motor **speeds up**.\nThird, multiply both ratios by the starting speed: $N_2 = 1{,}200(0.97727)(1.11111) = 1{,}200(1.08586) \\approx 1{,}303.0\\text{ rpm}$."
            },
            {
              "label": "DC Motor Starting Current & Starter Resistance",
              "eq": "\\begin{aligned}I_{a,\\text{start}} &= \\frac{V_t}{R_a + R_{\\text{ext}}} \\\\R_{\\text{ext}} &= \\frac{V_t}{I_{a,\\max}} - R_a\\end{aligned}",
              "vars": [
                [
                  "$I_{a,\\text{start}}$",
                  "initial inrush armature current at standstill ($N = 0$, so back EMF $E_b = 0$, in $\\text{A}$)"
                ],
                [
                  "$I_{a,\\max}$",
                  "maximum safe starting current permitted (typically $1.5$ to $2.0$ times rated full-load current, in $\\text{A}$)"
                ],
                [
                  "$R_{\\text{ext}}$",
                  "external starting resistance wired temporarily in **series with the armature** ($\\Omega$)"
                ]
              ],
              "steps": [
                "At standstill ($N = 0$), back electromotive force (EMF) is exactly **$0\\text{ V}$**, so only total armature-circuit resistance limits current.",
                "Divide supply voltage $V_t$ by the maximum allowed starting current $I_{a,\\max}$ to find the total required armature-circuit resistance.",
                "Subtract the motor's own internal armature resistance $R_a$ to find the external starter resistance $R_{\\text{ext}}$, which is cut out in steps as the motor accelerates."
              ],
              "variations": [
                "**Mid-speed starter calculation:** Once the motor is spinning and has built up nonzero $E_b$, the armature current on a given starter tap is $I_a = (V_t - E_b) / (R_a + R_{\\text{step}})$.",
                "**Why large DC motors require starters:** Connecting a large DC motor directly across full supply voltage without $R_{\\text{ext}}$ draws $10$ to $30$ times rated current, tripping breakers and flashing over the commutator."
              ],
              "example": "A $240\\text{ V}$ DC motor with $R_a = 0.40\\,\\Omega$ would draw $240 / 0.40 = 600\\text{ A}$ if started directly across the line. Capping starting current at $60\\text{ A}$ requires total resistance $240 / 60 = 4.00\\,\\Omega$, leaving external resistance $R_{\\text{ext}} = 4.00 - 0.40 = 3.60\\,\\Omega$.",
              "trap": "Never forget to subtract internal armature resistance $R_a$ from $V_t / I_{a,\\max}$—omitting $-R_a$ gives total circuit resistance instead of the external starter resistance.",
              "problem": "A $240\\text{ V}$ DC motor has $R_a = 0.40\\,\\Omega$. What external series starter resistance $R_{\\text{ext}}$ is required to cap starting armature current at $60\\text{ A}$?",
              "answer": "**$3.60\\,\\Omega$**.",
              "walkthrough": "We are given a $V_t = 240\\text{ V}$ direct current (DC) motor with internal armature resistance $R_a = 0.40\\,\\Omega$ and a maximum safe starting current of $I_{a,\\max} = 60\\text{ A}$.\nAt the instant of startup, the rotor is stationary ($N = 0$), so back electromotive force is $E_b = 0\\text{ V}$. Apply Ohm's Law to find the total resistance needed in the armature loop: $R_{\\text{tot}} = \\frac{V_t}{I_{a,\\max}} = \\frac{240\\text{ V}}{60\\text{ A}} = 4.00\\,\\Omega$.\nNow subtract the motor's own internal armature resistance to find the external starter resistance: $R_{\\text{ext}} = R_{\\text{tot}} - R_a = 4.00 - 0.40 = 3.60\\,\\Omega$."
            },
            {
              "label": "Brake Test (Prony Brake) & Swinburne (No-Load) Test",
              "eq": "\\begin{aligned}P_{\\text{sh}} &= \\frac{2\\pi N (W_1 - W_2) r}{60} \\;\\;(\\text{Brake test}) \\\\P_{\\text{const}} &= V_t I_0 - I_{a0}^2 R_a \\;\\;(\\text{Swinburne})\\end{aligned}",
              "vars": [
                [
                  "$W_1 - W_2$",
                  "net tangential braking force on the Prony brake or pulley belt in newtons ($\\text{N}$; multiply kilogram-force by $9.81$)"
                ],
                [
                  "$r, N$",
                  "pulley radius or brake-arm lever length ($\\text{m}$) and shaft speed in revolutions per minute ($\\text{rpm}$)"
                ],
                [
                  "$I_0, I_{a0}$",
                  "no-load line current and no-load armature current ($I_0 - I_f$) measured during Swinburne's test ($\\text{A}$)"
                ],
                [
                  "$P_{\\text{const}}$",
                  "total constant losses (core, friction, windage, plus shunt-field loss, in $\\text{W}$)"
                ]
              ],
              "steps": [
                "For a **Prony brake test** (direct load test used on small motors), calculate net shaft torque $T_{\\text{sh}} = (W_1 - W_2) r$, multiply by angular speed $\\omega = 2\\pi N / 60$ to get shaft power $P_{\\text{sh}}$, and divide by electrical input $V_t I_L$ for efficiency.",
                "For **Swinburne's test** (an indirect no-load test used on large shunt motors), run the motor unloaded at rated voltage and speed, and compute constant losses via $P_{\\text{const}} = V_t I_0 - I_{a0}^2 R_a$.",
                "Predict efficiency at any future load current $I_L$ without wasting full mechanical power: $\\eta = (V_t I_L - P_{\\text{const}} - I_a^2 R_a) / (V_t I_L)$."
              ],
              "variations": [
                "**Why Swinburne's test cannot be run on a series motor:** Swinburne's test operates at zero shaft load, where a **DC series motor** loses flux and suffers destructive overspeed runaway. It also ignores stray-load losses and full-load temperature rise.",
                "**Hopkinson's (back-to-back) test:** Mechanically couples two identical DC machines—one running as a motor and one as a generator—to test both at full load while drawing only their combined **losses** from the supply."
              ],
              "example": "In a brake test at $1{,}500\\text{ rpm}$ with pulley radius $r = 0.25\\text{ m}$ and net belt force $W_1 - W_2 = 80\\text{ N}$, shaft torque is $80(0.25) = 20.0\\text{ N}\\cdot\\text{m}$, angular speed is $2\\pi(1{,}500)/60 = 50\\pi \\approx 157.08\\text{ rad/s}$, and shaft power is $20.0(157.08) \\approx 3{,}141.6\\text{ W}$.",
              "trap": "In Prony brake problems, always convert scale readings given in **kilograms** into **newtons** ($\\times 9.81$), and use pulley **radius** (half the diameter, plus rope thickness if specified).",
              "problem": "In a Prony brake test at $1{,}500\\text{ rpm}$, pulley radius is $r = 0.25\\text{ m}$ and net belt tension is $80\\text{ N}$. Compute shaft output power $P_{\\text{sh}}$—and explain why Swinburne's no-load test cannot be run on a DC series motor.",
              "answer": "$P_{\\text{sh}} \\approx 3{,}141.6\\text{ W}$; Swinburne's test runs at no load, where a DC **series motor** suffers dangerous overspeed runaway.",
              "walkthrough": "We are given a Prony brake test running at speed $N = 1{,}500\\text{ rpm}$ on a pulley of radius $r = 0.25\\text{ m}$ with net tangential force $(W_1 - W_2) = 80\\text{ N}$.\nFirst, calculate the net shaft torque: $T_{\\text{sh}} = (W_1 - W_2) r = (80\\text{ N})(0.25\\text{ m}) = 20.0\\text{ N}\\cdot\\text{m}$.\nSecond, convert speed from revolutions per minute (rpm) to radians per second: $\\omega = \\frac{2\\pi(1{,}500)}{60} = 50\\pi \\approx 157.08\\text{ rad/s}$.\nThird, multiply torque by angular speed to get shaft output power: $P_{\\text{sh}} = \\omega T_{\\text{sh}} = (157.08\\text{ rad/s})(20.0\\text{ N}\\cdot\\text{m}) \\approx 3{,}141.6\\text{ W}$.\nFinally, Swinburne's test measures constant losses while the motor runs completely unloaded. That is safe on a shunt motor (whose field flux stays constant), but a **direct current (DC) series motor** loses its field current and flux at no load, driving speed $N \\propto E_b / \\Phi$ dangerously high into mechanical runaway."
            }
          ]
        }
      ]
    },
    {
      "id": "mach-transformers",
      "heading": "3. Transformers: Turns Ratio, Tests, Regulation, Efficiency & Connections",
      "lead": "A power transformer has no moving parts—it transfers alternating current (AC) power from one voltage level to another through a shared alternating magnetic field inside a laminated silicon-steel core.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ideal Transformer, Reflected Impedance & Open/Short-Circuit Lab Tests",
          "body": "Frequency never changes across a transformer ($f_1 = f_2$), and ideal apparent power stays balanced ($V_1 I_1 = V_2 I_2$)—so stepping voltage upward automatically steps current downward by the exact same turns ratio.",
          "formulas": [
            {
              "label": "Transformer EMF Equation & Ideal Turns Ratio ($a$)",
              "eq": "\\begin{aligned}E &= 4.44 f N \\Phi_m = 4.44 f N B_m A_c \\\\a &= \\frac{N_1}{N_2} = \\frac{V_1}{V_2} = \\frac{I_2}{I_1}\\end{aligned}",
              "vars": [
                [
                  "$E$",
                  "root-mean-square (RMS) induced electromotive force (EMF) in a winding of $N$ turns ($\\text{V}$), using the standard factor $4.44 \\approx \\sqrt{2}\\pi$"
                ],
                [
                  "$f, \\Phi_m$",
                  "AC supply frequency ($\\text{Hz}$) and **peak** core magnetic flux ($\\Phi_m = B_m A_c$, in $\\text{Wb}$)"
                ],
                [
                  "$a$",
                  "turns (transformation) ratio: primary turns $N_1$ divided by secondary turns $N_2$"
                ],
                [
                  "$V_1, V_2, I_1, I_2$",
                  "primary and secondary RMS voltages and currents (note that the current ratio is inverted: $I_2 / I_1 = a$)"
                ]
              ],
              "steps": [
                "Use $E = 4.44 f N \\Phi_m$ to relate RMS voltage, turns, frequency, and peak core flux $\\Phi_m = B_m A_c$.",
                "Remember that volts per turn ($E_1 / N_1 = E_2 / N_2 = 4.44 f \\Phi_m$) is identical on primary and secondary windings.",
                "Compute rated full-load currents directly from nameplate apparent power: $I_1 = S / V_1$ and $I_2 = S / V_2$."
              ],
              "variations": [
                "**Constant volts-per-hertz ($V/f$) flux rule:** Because $\\Phi_m \\propto V / f$, connecting a $60\\text{ Hz}$ transformer to a $50\\text{ Hz}$ supply at the **same voltage** increases peak core flux by $60/50 = 1.20$ ($+20\\%$), risking core saturation and overheating.",
                "**Three-winding transformers:** Sum reflected secondary phasor currents on the primary side using $\\mathbf{I}_1 = \\frac{N_2}{N_1}\\mathbf{I}_2 + \\frac{N_3}{N_1}\\mathbf{I}_3$."
              ],
              "example": "A $60\\text{ Hz}$ primary coil with $N_1 = 400$ turns carrying peak flux $\\Phi_m = 0.015\\text{ Wb}$ has product $60(400)(0.015) = 360\\text{ Wb/s}$, giving $E_1 = 4.44(360) = 1{,}598.4\\text{ V}$.",
              "trap": "Never substitute **RMS** flux into $4.44 f N \\Phi_m$—the $4.44 = \\sqrt{2}\\pi$ constant already converts **peak (maximum)** flux $\\Phi_m$ into RMS voltage.",
              "problem": "A $60\\text{ Hz}$ transformer primary has $400$ turns and peak core flux $\\Phi_m = 0.015\\text{ Wb}$. Calculate its induced RMS EMF $E_1$—and state what happens to $\\Phi_m$ if the same voltage is applied at $50\\text{ Hz}$.",
              "answer": "$E_1 = 1{,}598.4\\text{ V}$; at $50\\text{ Hz}$ and the same voltage, $\\Phi_m$ increases by **$20\\%$** ($60/50 = 1.20\\times$), risking core saturation.",
              "walkthrough": "We are given frequency $f = 60\\text{ Hz}$, primary winding turns $N_1 = 400$, and peak core magnetic flux $\\Phi_m = 0.015\\text{ Wb}$. Apply the standard transformer root-mean-square (RMS) electromotive force (EMF) formula $E_1 = 4.44 f N_1 \\Phi_m$ (using standard rounded constant $4.44 \\approx \\sqrt{2}\\pi$).\nFirst, multiply frequency, turns, and peak flux: $f N_1 \\Phi_m = (60\\text{ Hz})(400)(0.015\\text{ Wb}) = (24{,}000)(0.015) = 360\\text{ Wb/s}$.\nNext, multiply by $4.44$: $E_1 = 4.44(360) = 1{,}598.4\\text{ V}$.\nNow rearrange the formula for peak flux: $\\Phi_m = \\frac{E_1}{4.44 f N_1}$, showing that at fixed voltage and fixed turns, $\\Phi_m \\propto 1/f$. Lowering frequency from $60\\text{ Hz}$ to $50\\text{ Hz}$ multiplies peak flux by $\\frac{60}{50} = 1.20$—a **$20\\%$ increase** (to $0.018\\text{ Wb}$), which can push the silicon-steel core into magnetic saturation."
            },
            {
              "label": "Reflected (Referred) Impedance Across a Transformer",
              "eq": "\\begin{aligned}\\mathbf{Z}_1' &= a^2 \\mathbf{Z}_2 = \\left(\\frac{N_1}{N_2}\\right)^2 \\mathbf{Z}_2 \\\\R_{\\text{eq}1} &= R_1 + a^2 R_2, \\quad X_{\\text{eq}1} = X_1 + a^2 X_2\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{Z}_1'$",
                  "secondary load or winding impedance referred across the transformer to the primary side ($\\Omega$)"
                ],
                [
                  "$a$",
                  "turns ratio $N_1 / N_2 = V_1 / V_2$"
                ],
                [
                  "$R_{\\text{eq}1}, X_{\\text{eq}1}$",
                  "combined equivalent resistance and leakage reactance lumped on the primary side ($\\Omega$)"
                ]
              ],
              "steps": [
                "Find the turns ratio $a = V_1 / V_2$ and square it to get $a^2$.",
                "Check direction cleanly: referring impedance from the **low-voltage (LV) side to the high-voltage (HV) side** always makes the ohms **larger** (multiply by $a^2$), while referring from HV to LV makes the ohms **smaller** (divide by $a^2$).",
                "Combine primary and reflected secondary resistances ($R_1 + a^2 R_2$) and reactances ($X_1 + a^2 X_2$)."
              ],
              "variations": [
                "**Audio and radio-frequency impedance matching:** To make an $8\\,\\Omega$ loudspeaker appear as a $2{,}000\\,\\Omega$ load to an amplifier, choose turns ratio $a = \\sqrt{2{,}000 / 8} = \\sqrt{250} \\approx 15.81$.",
                "**Per-unit ($\\%R, \\%X$) convenience:** Per-unit and percent impedances have the **exact same value** on both primary and secondary sides, eliminating $a^2$ conversions."
              ],
              "example": "A $2{,}400 / 240\\text{ V}$ transformer has turns ratio $a = 2{,}400 / 240 = 10$ and $a^2 = 100$. Referring $\\mathbf{Z}_2 = 2 + j3\\,\\Omega$ from the $240\\text{ V}$ side to the $2{,}400\\text{ V}$ side yields $\\mathbf{Z}_1' = 100(2 + j3) = 200 + j300\\,\\Omega$.",
              "trap": "Across a transformer, voltage scales by **$a$**, current scales by **$1/a$**, and impedance scales by **$a^2$**—never forget to square the turns ratio.",
              "problem": "A $2{,}400/240\\text{ V}$ transformer feeds a secondary load $\\mathbf{Z}_2 = 2 + j3\\,\\Omega$ on its $240\\text{ V}$ side. Find the equivalent impedance seen from the $2{,}400\\text{ V}$ primary side.",
              "answer": "**$200 + j300\\,\\Omega$**.",
              "walkthrough": "We are given a $V_1 / V_2 = 2{,}400\\text{ V} / 240\\text{ V}$ transformer feeding secondary load impedance $\\mathbf{Z}_2 = 2 + j3\\,\\Omega$ on the low-voltage ($240\\text{ V}$) side, and asked for the equivalent impedance looking into the high-voltage ($2{,}400\\text{ V}$) primary.\nFirst, compute the turns ratio: $a = \\frac{V_1}{V_2} = \\frac{2{,}400\\text{ V}}{240\\text{ V}} = 10$.\nSecond, square the turns ratio because impedance transforms by voltage-to-current ratio ($a / (1/a) = a^2$): $a^2 = 10^2 = 100$.\nThird, multiply both the real and imaginary parts of $\\mathbf{Z}_2$ by $100$: $\\mathbf{Z}_1' = 100(2 + j3\\,\\Omega) = 200 + j300\\,\\Omega$. (Sanity check: moving from low voltage to high voltage always increases ohmic impedance.)"
            },
            {
              "label": "Open-Circuit (OC) & Short-Circuit (SC) Tests",
              "eq": "\\begin{aligned}\\text{OC:}\\quad R_c &= \\frac{V_{\\text{oc}}^2}{P_{\\text{oc}}}, \\quad X_m = \\frac{V_{\\text{oc}}}{I_m} \\\\\\text{SC:}\\quad R_{\\text{eq}} &= \\frac{P_{\\text{sc}}}{I_{\\text{sc}}^2} \\\\Z_{\\text{eq}} &= \\frac{V_{\\text{sc}}}{I_{\\text{sc}}} \\\\X_{\\text{eq}} &= \\sqrt{Z_{\\text{eq}}^2 - R_{\\text{eq}}^2}\\end{aligned}",
              "diagram": {
                "id": "mach-transformer-equiv",
                "caption": "The referred transformer equivalent circuit pairs a shunt magnetizing branch (Rc and Xm found from the open-circuit test) with a series winding branch (Req and Xeq found from the short-circuit test)."
              },
              "vars": [
                [
                  "$P_{\\text{oc}}, R_c, X_m$",
                  "rated-voltage iron core loss ($\\text{W}$), core-loss resistance ($\\Omega$), and magnetizing reactance ($\\Omega$, where $I_m = \\sqrt{I_{\\text{oc}}^2 - I_c^2}$ and $I_c = P_{\\text{oc}}/V_{\\text{oc}}$)"
                ],
                [
                  "$P_{\\text{sc}}, V_{\\text{sc}}, I_{\\text{sc}}$",
                  "full-load copper loss ($\\text{W}$), reduced short-circuit test voltage (typically $3\\text{–}8\\%$ of rated voltage), and rated short-circuit current ($\\text{A}$)"
                ],
                [
                  "$R_{\\text{eq}}, X_{\\text{eq}}, Z_{\\text{eq}}$",
                  "equivalent winding resistance, leakage reactance, and total series impedance **referred to the side where the SC test meters sit** ($\\Omega$)"
                ]
              ],
              "steps": [
                "The **open-circuit (OC) test** (normally performed on the low-voltage, LV, side at rated $V_{\\text{LV}}$) measures **core loss $P_c = P_{\\text{oc}}$** and yields shunt branch $R_c$ and $X_m$ referred to that tested LV side.",
                "The **short-circuit (SC) test** (normally performed on the high-voltage, HV, side at rated $I_{\\text{HV}}$) measures **full-load copper loss $P_{\\text{cu,fl}} = P_{\\text{sc}}$** and yields series branch $R_{\\text{eq}}$ and $X_{\\text{eq}}$ referred to that tested HV side.",
                "Whenever you want all equivalent-circuit parameters on one single side, reflect the other side's ohms using $a^2$."
              ],
              "variations": [
                "**Short-circuit test run below rated current ($I_{\\text{test}} \\neq I_{\\text{rated}}$):** Scale copper loss with current squared to obtain true full-load copper loss: $P_{\\text{cu,fl}} = P_{\\text{sc}}(I_{\\text{rated}} / I_{\\text{test}})^2$.",
                "**Why core loss is negligible during the SC test:** Because $V_{\\text{sc}}$ is only about $5\\%$ of rated voltage, core loss ($\\propto V^2$) is only $(0.05)^2 = 0.25\\%$ of normal—virtually zero."
              ],
              "example": "On a $20\\text{ kVA}$, $2{,}400/240\\text{ V}$ transformer, LV open-circuit data ($240\\text{ V}, 2\\text{ A}, 120\\text{ W}$) gives $R_{c,\\text{LV}} = 240^2 / 120 = 480\\,\\Omega$. HV short-circuit data ($80\\text{ V}, 8.333\\text{ A}, 250\\text{ W}$) gives $R_{\\text{eq,HV}} = 250 / 69.444 = 3.60\\,\\Omega$, $Z_{\\text{eq,HV}} = 80 / 8.333 = 9.60\\,\\Omega$, and $X_{\\text{eq,HV}} = \\sqrt{92.16 - 12.96} = 8.90\\,\\Omega$.",
              "trap": "Open-circuit ohms belong to the **low-voltage (LV)** side while short-circuit ohms belong to the **high-voltage (HV)** side—always verify which winding held the meters before combining parameters.",
              "problem": "A $20\\text{ kVA}$, $2{,}400/240\\text{ V}$ transformer gives OC test (on LV side): $240\\text{ V}, 2\\text{ A}, 120\\text{ W}$ and SC test (on HV side at rated $8.333\\text{ A}$): $80\\text{ V}, 8.333\\text{ A}, 250\\text{ W}$. Find core-loss resistance $R_c$ (LV side) and equivalent series resistance $R_{\\text{eq}}$ and reactance $X_{\\text{eq}}$ (HV side).",
              "answer": "$R_{c,\\text{LV}} = 480\\,\\Omega$; $R_{\\text{eq,HV}} = 3.60\\,\\Omega$, $X_{\\text{eq,HV}} = 8.90\\,\\Omega$.",
              "walkthrough": "We are given open-circuit (OC) measurements on the low-voltage (LV) side ($V_{\\text{oc}} = 240\\text{ V}$, $P_{\\text{oc}} = 120\\text{ W}$) and short-circuit (SC) measurements on the high-voltage (HV) side ($V_{\\text{sc}} = 80\\text{ V}$, $I_{\\text{sc}} = 20{,}000 / 2{,}400 = 8.3333\\text{ A}$, $P_{\\text{sc}} = 250\\text{ W}$).\nFirst, find LV core-loss resistance from the OC test: square $240^2 = 57{,}600\\text{ V}^2$ and divide by $120\\text{ W}$ to get $R_{c,\\text{LV}} = \\frac{57{,}600}{120} = 480\\,\\Omega$.\nSecond, find HV series resistance from the SC test: square rated current $I_{\\text{sc}}^2 = (8.3333\\text{ A})^2 = 69.444\\text{ A}^2$, then divide $P_{\\text{sc}}$ by $I_{\\text{sc}}^2$: $R_{\\text{eq,HV}} = \\frac{250\\text{ W}}{69.444\\text{ A}^2} = 3.60\\,\\Omega$.\nThird, find HV series impedance magnitude: $Z_{\\text{eq,HV}} = \\frac{V_{\\text{sc}}}{I_{\\text{sc}}} = \\frac{80\\text{ V}}{8.3333\\text{ A}} = 9.60\\,\\Omega$.\nFinally, extract leakage reactance with Pythagoras: $Z_{\\text{eq}}^2 = 9.60^2 = 92.16$ and $R_{\\text{eq}}^2 = 3.60^2 = 12.96$, so $X_{\\text{eq,HV}} = \\sqrt{92.16 - 12.96} = \\sqrt{79.20} \\approx 8.90\\,\\Omega$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Regulation, Efficiency, Autotransformers & 3-Phase Banks",
          "body": "These six cards cover the highest-frequency transformer calculations on the REE board exam—voltage regulation, efficiency, all-day energy efficiency, autotransformers, open-delta banks, and parallel load sharing.",
          "formulas": [
            {
              "label": "Transformer Voltage Regulation (Lagging vs. Leading PF)",
              "eq": "\\begin{aligned}\\%\\text{VR} &\\approx \\frac{I(R_{\\text{eq}}\\cos\\theta \\pm X_{\\text{eq}}\\sin\\theta)}{V} \\times 100\\% \\\\\\%\\text{VR} &\\approx \\%R\\cos\\theta \\pm \\%X\\sin\\theta\\end{aligned}",
              "vars": [
                [
                  "$\\%\\text{VR}$",
                  "percent voltage regulation (VR): $(V_{\\text{NL}} - V_{\\text{FL}}) / V_{\\text{FL}} \\times 100\\%$"
                ],
                [
                  "$\\%R, \\%X$",
                  "percent equivalent resistance ($I R_{\\text{eq}} / V \\times 100\\%$) and percent leakage reactance ($I X_{\\text{eq}} / V \\times 100\\%$)"
                ],
                [
                  "$\\pm$",
                  "use **$+$** for **lagging** (inductive) power factor, and use **$-$** for **leading** (capacitive) power factor"
                ]
              ],
              "steps": [
                "Find $\\cos\\theta = \\text{PF}$ and compute $\\sin\\theta = \\sqrt{1 - \\text{PF}^2}$.",
                "Select **$+$** for lagging loads, **$-$** for leading loads, or drop the $\\sin\\theta$ term entirely for unity power factor ($\\sin 0^\\circ = 0$).",
                "Evaluate $\\%R\\cos\\theta \\pm \\%X\\sin\\theta$ (if exact phasor regulation is required, compute $|V_{\\text{FL}}\\angle 0^\\circ + I\\angle\\mp\\theta\\cdot(R_{\\text{eq}} + j X_{\\text{eq}})|$)."
              ],
              "variations": [
                "**Zero voltage regulation condition:** Happens exclusively at a **leading** power factor where $\\tan\\theta = R_{\\text{eq}} / X_{\\text{eq}}$.",
                "**Maximum positive voltage regulation:** Happens at a **lagging** power factor matching the impedance angle $\\tan\\theta = X_{\\text{eq}} / R_{\\text{eq}}$, where $\\%\\text{VR}_{\\max} = \\%Z = \\sqrt{(\\%R)^2 + (\\%X)^2}$."
              ],
              "example": "With $\\%R = 1.5\\%$ and $\\%X = 4.0\\%$ at $0.80$ power factor ($\\sin\\theta = 0.60$), lagging gives $1.5(0.80) + 4.0(0.60) = 1.20 + 2.40 = +3.60\\%$, whereas leading gives $1.5(0.80) - 4.0(0.60) = 1.20 - 2.40 = -1.20\\%$.",
              "trap": "A **negative** percent voltage regulation means full-load terminal voltage rises **above** no-load voltage—which can occur only with a **leading (capacitive)** power factor.",
              "problem": "A transformer has $\\%R = 1.5\\%$ and $\\%X = 4.0\\%$. Compare its approximate full-load percent voltage regulation at $0.80$ **lagging** PF versus $0.80$ **leading** PF.",
              "answer": "$+3.60\\%$ at $0.80$ lagging PF; **$-1.20\\%$** at $0.80$ leading PF (terminal voltage rises under leading load).",
              "walkthrough": "We are given percent resistance $\\%R = 1.5\\%$, percent leakage reactance $\\%X = 4.0\\%$, and power factor ($\\text{PF}$) $\\cos\\theta = 0.80$. Apply the approximate regulation formula $\\%\\text{VR} \\approx \\%R\\cos\\theta \\pm \\%X\\sin\\theta$.\nFirst, calculate $\\sin\\theta = \\sqrt{1 - 0.80^2} = \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.60$. Next, compute the two products separately: $\\%R\\cos\\theta = (1.5\\%)(0.80) = 1.20\\%$ and $\\%X\\sin\\theta = (4.0\\%)(0.60) = 2.40\\%$.\nFor **$0.80$ lagging** power factor, use the plus sign: $\\%\\text{VR}_{\\text{lag}} = 1.20\\% + 2.40\\% = +3.60\\%$ (voltage sags under load).\nFor **$0.80$ leading** power factor, flip to the minus sign: $\\%\\text{VR}_{\\text{lead}} = 1.20\\% - 2.40\\% = -1.20\\%$ (terminal voltage actually rises above no-load voltage under capacitive load)."
            },
            {
              "label": "Transformer Efficiency & Maximum Efficiency Load ($x$)",
              "eq": "\\begin{aligned}\\eta &= \\frac{x\\, S\\,\\cos\\theta}{x\\, S\\,\\cos\\theta + P_c + x^2 P_{\\text{cu,fl}}} \\times 100\\% \\\\x_{\\max\\eta} &= \\sqrt{\\frac{P_c}{P_{\\text{cu,fl}}}}, \\quad S_{\\max\\eta} = x_{\\max\\eta} S_{\\text{rated}}\\end{aligned}",
              "vars": [
                [
                  "$x$",
                  "per-unit fraction of rated apparent power load ($x = S_{\\text{load}} / S_{\\text{rated}}$, such as $0.50$ at half load)"
                ],
                [
                  "$S, \\cos\\theta$",
                  "rated nameplate apparent power ($\\text{VA}$ or $\\text{kVA}$) and load power factor"
                ],
                [
                  "$P_c, P_{\\text{cu,fl}}$",
                  "constant iron core loss ($\\text{W}$ or $\\text{kW}$) and full-load copper loss at $x = 1$ ($\\text{W}$ or $\\text{kW}$)"
                ]
              ],
              "steps": [
                "Convert $S$, $P_c$, and $P_{\\text{cu,fl}}$ into the **exact same power unit** (all watts or all kilowatts/kilovolt-amperes).",
                "Remember that core loss $P_c$ remains constant at any load, while copper loss scales as **$x^2 P_{\\text{cu,fl}}$**.",
                "To find maximum efficiency, set variable copper loss equal to core loss ($x^2 P_{\\text{cu,fl}} = P_c$), giving $x_{\\max\\eta} = \\sqrt{P_c / P_{\\text{cu,fl}}}$—notice that $x_{\\max\\eta}$ does **not** depend on power factor."
              ],
              "variations": [
                "**Fractional-load copper loss:** At half rated kVA ($x = 0.50$), copper loss drops to $(0.50)^2 = 1/4$ of full-load copper loss, while core loss remains $100\\%$.",
                "**Absolute highest efficiency:** Achieved when loading equals $x = \\sqrt{P_c / P_{\\text{cu,fl}}}$ **and** load power factor is unity ($\\cos\\theta = 1$)."
              ],
              "example": "A $50\\text{ kVA}$ transformer with $P_c = 400\\text{ W}$ ($0.40\\text{ kW}$) and $P_{\\text{cu,fl}} = 900\\text{ W}$ ($0.90\\text{ kW}$) reaches maximum efficiency at $x = \\sqrt{400/900} = 2/3$ ($S = 33.33\\text{ kVA}$). At $0.80$ PF, $P_{\\text{out}} = 26.67\\text{ kW}$, total losses $= 0.40 + 0.40 = 0.80\\text{ kW}$, and $\\eta_{\\max} = 26.67 / 27.47 = 97.09\\%$.",
              "trap": "Never forget to **square** load fraction $x$ on copper loss ($x^2 P_{\\text{cu,fl}}$), and always check whether $S$ is in $\\text{kVA}$ while losses are given in $\\text{W}$.",
              "problem": "A $50\\text{ kVA}$ transformer has core loss $P_c = 400\\text{ W}$ and full-load copper loss $P_{\\text{cu,fl}} = 900\\text{ W}$. Find the kVA load at maximum efficiency and $\\eta_{\\max}$ at $0.80$ PF.",
              "answer": "$S_{\\max\\eta} = 33.33\\text{ kVA}$ ($x = 2/3$); $\\eta_{\\max} = 97.09\\%$.",
              "walkthrough": "We are given a $S_{\\text{rated}} = 50\\text{ kVA}$ transformer with core loss $P_c = 400\\text{ W} = 0.40\\text{ kW}$, full-load copper loss $P_{\\text{cu,fl}} = 900\\text{ W} = 0.90\\text{ kW}$, and load power factor ($\\text{PF}$) $\\cos\\theta = 0.80$.\nFirst, find the load fraction $x$ where copper loss equals core loss: $x_{\\max\\eta} = \\sqrt{\\frac{P_c}{P_{\\text{cu,fl}}}} = \\sqrt{\\frac{400}{900}} = \\frac{20}{30} = \\frac{2}{3} \\approx 0.6667$.\nMultiply by rated apparent power to get the optimal load: $S_{\\max\\eta} = (50\\text{ kVA})(2/3) = 33.333\\text{ kVA}$.\nNow compute real output power at $0.80$ power factor: $P_{\\text{out}} = (33.333\\text{ kVA})(0.80) = 26.667\\text{ kW}$.\nAt maximum efficiency, variable copper loss equals core loss ($0.40\\text{ kW}$), so total loss is $0.40 + 0.40 = 0.80\\text{ kW}$ and total input power is $26.667 + 0.80 = 27.467\\text{ kW}$. Dividing gives $\\eta_{\\max} = \\frac{26.667}{27.467} \\times 100\\% \\approx 97.09\\%$."
            },
            {
              "label": "All-Day (24-Hour Energy) Efficiency",
              "eq": "\\begin{aligned}\\eta_{\\text{all-day}} &= \\frac{E_{\\text{out}}}{E_{\\text{out}} + 24 P_c + E_{\\text{cu}}} \\times 100\\% \\\\E_{\\text{out}} &= \\sum P_{\\text{out},i}\\,t_i, \\quad E_{\\text{cu}} = \\sum x_i^2 P_{\\text{cu,fl}}\\,t_i\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{out},i}, t_i$",
                  "real output power ($\\text{kW}$) delivered during time interval $i$ lasting $t_i$ hours (all intervals sum to $24\\text{ hours}$)"
                ],
                [
                  "$24 P_c$",
                  "24-hour core energy loss in kilowatt-hours ($\\text{kWh}$)—the iron core stays energized all $24$ hours, even at zero load"
                ],
                [
                  "$x_i^2 P_{\\text{cu,fl}} t_i$",
                  "copper energy loss during interval $i$ ($\\text{kWh}$), where load fraction $x_i = S_i / S_{\\text{rated}} = P_i / (S_{\\text{rated}} \\cdot \\text{PF}_i)$"
                ]
              ],
              "steps": [
                "Compute total useful energy delivered over the day: $E_{\\text{out}} = \\sum P_{\\text{out},i} t_i$ in kilowatt-hours ($\\text{kWh}$).",
                "Compute 24-hour core energy loss as $E_c = 24 P_c$, remembering that core loss continues during no-load hours.",
                "For each loaded block, find the apparent-power fraction $x_i = P_i / (S_{\\text{rated}} \\cdot \\text{PF}_i)$, sum copper energy $E_{\\text{cu}} = \\sum x_i^2 P_{\\text{cu,fl}} t_i$, and divide $E_{\\text{out}} / (E_{\\text{out}} + E_c + E_{\\text{cu}}) \\times 100\\%$."
              ],
              "variations": [
                "**Distribution versus power transformers:** Distribution transformers stay energized 24 hours a day with long light-load periods, so designers minimize **core loss** (placing peak efficiency near $50\\%$ load) to maximize all-day energy efficiency.",
                "**Non-unity power factor schedule trap:** If a $50\\text{ kVA}$ unit serves $25\\text{ kW}$ at $0.80$ power factor, its apparent load is $S_i = 25 / 0.80 = 31.25\\text{ kVA}$, making $x_i = 31.25 / 50 = 0.625$—not $25 / 50$."
              ],
              "example": "A $50\\text{ kVA}$ unit ($P_c = 0.4\\text{ kW}$, $P_{\\text{cu,fl}} = 0.9\\text{ kW}$) runs $50\\text{ kW}$ (unity PF) for $8\\text{ h}$, $25\\text{ kW}$ (unity PF) for $8\\text{ h}$, and no load for $8\\text{ h}$: $E_{\\text{out}} = 400 + 200 = 600\\text{ kWh}$, $E_c = 24(0.4) = 9.6\\text{ kWh}$, $E_{\\text{cu}} = 7.2 + 1.8 = 9.0\\text{ kWh}$, and $\\eta_{\\text{all-day}} = 600 / 618.6 = 96.99\\%$.",
              "trap": "Core loss accumulates across **all $24$ hours** (including no-load hours), and any interval with $\\text{PF} < 1$ must divide $\\text{kW}$ by $\\text{PF}$ before forming $x_i$.",
              "problem": "A $50\\text{ kVA}$ transformer ($P_c = 0.4\\text{ kW}$, $P_{\\text{cu,fl}} = 0.9\\text{ kW}$) supplies $50\\text{ kW}$ (UPF) for $8\\text{ h}$, $25\\text{ kW}$ (UPF) for $8\\text{ h}$, and stays energized at no load for $8\\text{ h}$. Calculate its 24-hour all-day efficiency.",
              "answer": "**$96.99\\%$**.",
              "walkthrough": "We are given a $50\\text{ kVA}$ transformer ($P_c = 0.4\\text{ kW}$, $P_{\\text{cu,fl}} = 0.9\\text{ kW}$) operating over three $8$-hour intervals totaling $24$ hours, with unity power factor (UPF, $\\cos\\theta = 1$) during both loaded periods.\nFirst, compute total 24-hour output energy: $E_{\\text{out}} = (50\\text{ kW})(8\\text{ h}) + (25\\text{ kW})(8\\text{ h}) + (0)(8\\text{ h}) = 400 + 200 = 600.0\\text{ kWh}$.\nSecond, compute 24-hour core energy loss (runs continuously all day): $E_c = (24\\text{ h})(0.4\\text{ kW}) = 9.6\\text{ kWh}$.\nThird, compute copper energy loss for each interval using $x_1 = 50 / 50 = 1.0$, $x_2 = 25 / 50 = 0.50$, and $x_3 = 0$: $E_{\\text{cu}} = (1.0)^2(0.9)(8) + (0.50)^2(0.9)(8) + 0 = 7.2 + 0.25(7.2) = 7.2 + 1.8 = 9.0\\text{ kWh}$.\nFinally, total energy input is $600.0 + 9.6 + 9.0 = 618.6\\text{ kWh}$, giving $\\eta_{\\text{all-day}} = \\frac{600.0}{618.6} \\times 100\\% \\approx 96.99\\%$."
            },
            {
              "label": "Autotransformer Rating Boost, Conducted Power & Copper Saving",
              "eq": "\\begin{aligned}S_{\\text{auto}} &= S_{\\text{2w}}\\,\\frac{V_H}{V_H - V_L} \\\\\\frac{P_{\\text{cond}}}{P_{\\text{tot}}} &= \\frac{V_L}{V_H}, \\quad \\text{Cu saved} = \\frac{V_L}{V_H}\\end{aligned}",
              "vars": [
                [
                  "$S_{\\text{auto}}, S_{\\text{2w}}$",
                  "new apparent-power capacity as an autotransformer versus original two-winding rating ($\\text{kVA}$)"
                ],
                [
                  "$V_H, V_L$",
                  "high-side and low-side terminal voltages of the autotransformer ($\\text{V}$)"
                ],
                [
                  "$P_{\\text{cond}}, P_{\\text{trans}}$",
                  "portion of power carried directly through metallic wire (conducted, $V_L / V_H$) versus magnetically transformed across the core ($1 - V_L / V_H$)"
                ]
              ],
              "steps": [
                "When reconnecting a two-winding transformer ($V_1 / V_2$) as an **additive** autotransformer, tie the two coils in series so $V_H = V_1 + V_2$, while $V_L$ equals whichever coil forms the common winding ($V_1$ or $V_2$).",
                "Compute the new apparent power rating via $S_{\\text{auto}} = S_{\\text{2w}} \\cdot V_H / (V_H - V_L)$ (which equals $V_H$ times the rated current of the series coil).",
                "Find the conducted fraction ($V_L / V_H$), the magnetically transformed fraction ($(V_H - V_L) / V_H$), and the fractional copper saved ($V_L / V_H$)."
              ],
              "variations": [
                "**Main advantages:** Higher kVA capacity, higher efficiency, smaller voltage regulation, and substantial copper savings whenever $V_L / V_H$ is close to $1$.",
                "**Main safety drawback:** There is **no galvanic (electrical) isolation** between the high-voltage (HV) and low-voltage (LV) sides—if the common winding breaks open, full HV appears directly across the LV load."
              ],
              "example": "Reconnecting a $10\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding unit as a $2{,}640/2{,}400\\text{ V}$ autotransformer gives $V_H - V_L = 240\\text{ V}$, rating boost $2{,}640 / 240 = 11$, and $S_{\\text{auto}} = 10(11) = 110\\text{ kVA}$, with $2{,}400 / 2{,}640 = 90.91\\%$ conducted directly.",
              "trap": "Always identify which coil sits in **series** (voltage $V_H - V_L$)—rewiring that exact same $2{,}400/240\\text{ V}$ unit as $2{,}640/240\\text{ V}$ yields $10(2{,}640/2{,}400) = 11\\text{ kVA}$, not $110\\text{ kVA}$.",
              "problem": "A $10\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding transformer is reconnected additively as a $2{,}640/2{,}400\\text{ V}$ autotransformer. Find its new kVA rating and what percentage of full-load power is conducted directly through the winding.",
              "answer": "**$110\\text{ kVA}$**; **$90.91\\%$** conducted directly ($100\\text{ kVA}$ conducted, $10\\text{ kVA}$ magnetically transformed).",
              "walkthrough": "We are given a $S_{\\text{2w}} = 10\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding transformer reconnected additively so $V_H = 2{,}640\\text{ V}$ and $V_L = 2{,}400\\text{ V}$ (meaning the $240\\text{ V}$ coil is the series winding).\nFirst, find the series-winding voltage difference: $V_H - V_L = 2{,}640 - 2{,}400 = 240\\text{ V}$, and compute the rating multiplier: $\\frac{V_H}{V_H - V_L} = \\frac{2{,}640}{240} = 11$.\nMultiply by the original two-winding rating to get the autotransformer capacity: $S_{\\text{auto}} = (10\\text{ kVA})(11) = 110\\text{ kVA}$.\nNext, compute the fraction of full-load power conducted directly through the copper rather than transformed magnetically: $\\frac{P_{\\text{cond}}}{P_{\\text{tot}}} = \\frac{V_L}{V_H} = \\frac{2{,}400}{2{,}640} \\approx 0.90909 = 90.91\\%$ (leaving $100\\text{ kVA}$ conducted directly and only the original $10\\text{ kVA}$ transformed magnetically)."
            },
            {
              "label": "Three-Phase Banks: Open-Delta (V–V) & Scott (T–T)",
              "eq": "\\begin{aligned}S_{VV} &= \\frac{S_{\\Delta\\Delta}}{\\sqrt{3}} = 0.577\\,S_{\\Delta\\Delta} = \\sqrt{3}\\,S_{\\text{unit}} \\\\N_{\\text{teaser}} &= \\frac{\\sqrt{3}}{2}\\,N_{\\text{main}} = 0.866\\,N_{\\text{main}}\\end{aligned}",
              "vars": [
                [
                  "$S_{VV}, S_{\\Delta\\Delta}$",
                  "three-phase kVA capacity of an Open-Delta (two units) bank versus a Closed-Delta (three units) bank"
                ],
                [
                  "$S_{\\text{unit}}$",
                  "single-phase kVA rating of one individual transformer ($S_{VV} = \\sqrt{3}\\,S_{\\text{unit}}$)"
                ],
                [
                  "$N_{\\text{teaser}}, N_{\\text{main}}$",
                  "primary turns of the **teaser** ($86.6\\%$ tap) and center-tapped **main** transformer in a Scott (T–T) three-phase to two-phase bank"
                ]
              ],
              "steps": [
                "When one transformer is removed from a closed $\\Delta$–$\\Delta$ bank of three $S_{\\text{unit}}$ transformers, the remaining two units operate in **Open-Delta (V–V)**.",
                "Continuous three-phase capacity drops to **$57.7\\%$** ($1/\\sqrt{3}$) of the original three-unit bank, which equals **$86.6\\%$** ($\\sqrt{3}/2$) of the two remaining units' combined nameplate ($S_{VV} = \\sqrt{3}\\,S_{\\text{unit}}$).",
                "For a **Scott (T–T)** bank converting between three-phase and two-phase power, center-tap the main transformer at $50\\%$ and tap the teaser transformer at **$86.6\\%$** ($\\sqrt{3}/2$)."
              ],
              "variations": [
                "**Three-phase bank phase shifts:** $Y$–$Y$ and $\\Delta$–$\\Delta$ banks have **$0^\\circ$** phase shift, whereas $Y$–$\\Delta$ and $\\Delta$–$Y$ banks introduce a **$30^\\circ$** phase shift (and therefore can never be paralleled with $0^\\circ$ banks).",
                "**Why Open-Delta utilization is $86.6\\%$:** Even at a unity-power-factor load, each remaining unit carries full line current while its own voltage and current sit $30^\\circ$ apart ($\\cos 30^\\circ = 0.866$)."
              ],
              "example": "Three $50\\text{ kVA}$ transformers in closed $\\Delta$–$\\Delta$ supply $3(50) = 150\\text{ kVA}$. Removing one unit leaves an Open-Delta bank rated at $S_{VV} = 150 / \\sqrt{3} = \\sqrt{3}(50) \\approx 86.60\\text{ kVA}$.",
              "trap": "Never mix up the two Open-Delta percentages: **$57.7\\%$** is relative to the original **three-unit** bank ($150\\text{ kVA}$), whereas **$86.6\\%$** is relative to the **two remaining units** ($100\\text{ kVA}$).",
              "problem": "Three $50\\text{ kVA}$ transformers operate in closed $\\Delta$–$\\Delta$ ($150\\text{ kVA}$ total). If one unit is taken out of service, what continuous 3-phase kVA can the remaining two units supply in Open-Delta (V–V)?",
              "answer": "**$86.60\\text{ kVA}$** ($57.7\\%$ of the original 3-unit bank, or $86.6\\%$ of the two remaining units).",
              "walkthrough": "We begin with three identical single-phase transformers rated at $S_{\\text{unit}} = 50\\text{ kVA}$ each, giving a closed $\\Delta$–$\\Delta$ bank rating of $S_{\\Delta\\Delta} = 3(50) = 150\\text{ kVA}$. Removing one unit converts the bank into an Open-Delta (V–V) connection.\nUse either equivalent Open-Delta formula: $S_{VV} = \\sqrt{3}\\,S_{\\text{unit}} = (1.73205)(50\\text{ kVA}) \\approx 86.60\\text{ kVA}$, or $S_{VV} = S_{\\Delta\\Delta} / \\sqrt{3} = 150 / 1.73205 \\approx 86.60\\text{ kVA}$.\nCheck both percentages for clarity: $86.60 / 150 = 57.7\\%$ of the original three-unit bank, and $86.60 / 100 = 86.6\\%$ of the two remaining units' combined $100\\text{ kVA}$ nameplate."
            },
            {
              "label": "Transformer Tap Changers & Parallel Load Sharing",
              "eq": "\\begin{aligned}\\frac{S_1}{S_2} &= \\frac{S_{r1}/Z_{\\text{pu},1}}{S_{r2}/Z_{\\text{pu},2}} \\quad (\\text{equal } X/R \\text{ and turns ratio}) \\\\S_1 &= S_L\\,\\frac{Z_2}{Z_1 + Z_2}, \\quad S_2 = S_L\\,\\frac{Z_1}{Z_1 + Z_2}\\end{aligned}",
              "vars": [
                [
                  "$S_1, S_2$",
                  "apparent power ($\\text{kVA}$) carried by parallel Transformer 1 and Transformer 2 sharing total load $S_L$"
                ],
                [
                  "$S_{r1}, S_{r2}$",
                  "nameplate apparent-power ratings ($\\text{kVA}$) of each individual transformer"
                ],
                [
                  "$Z_{\\text{pu},1}, Z_{\\text{pu},2}$",
                  "per-unit (p.u.) impedances on each unit's own nameplate base (the unit with smaller $\\%Z$ picks up a larger share of load)"
                ],
                [
                  "$Z_1, Z_2$",
                  "actual ohmic impedances—or per-unit impedances expressed on a **common** kVA base—of each unit"
                ]
              ],
              "steps": [
                "Convert both transformer impedances to a single common kVA base (or apply the direct ratio $S_1 / S_2 = (S_{r1} / Z_{\\text{pu},1}) / (S_{r2} / Z_{\\text{pu},2})$ when $X/R$ ratios match).",
                "Identify which transformer hits $100\\%$ of its nameplate rating first—the unit with the **smaller per-unit impedance** always limits maximum bank loading.",
                "For **tap changers**, remember taps are installed on the **high-voltage (HV) winding** because HV current is lower (reducing switch arcing) and the larger number of turns permits finer voltage steps. To **raise** secondary voltage from a fixed HV bus, choose a tap with **fewer HV turns** (reducing $N_1 / N_2$)."
              ],
              "variations": [
                "**Equal nameplate ratings ($S_{r1} = S_{r2}$):** Load splits strictly inversely to percent impedance: $S_1 / S_2 = Z_{\\text{pu},2} / Z_{\\text{pu},1}$.",
                "**Off-circuit versus on-load tap changers:** An **off-circuit tap changer (OCTC)** must be completely de-energized before moving taps, whereas an **on-load tap changer (OLTC)** uses transition resistors or reactors to switch taps while energized without interrupting load or dead-shorting adjacent turns."
              ],
              "example": "Two $500\\text{ kVA}$ units with $\\%Z_1 = 4\\%$ and $\\%Z_2 = 6\\%$ share $800\\text{ kVA}$ inversely: $S_1 = 800(6/10) = 480\\text{ kVA}$ and $S_2 = 800(4/10) = 320\\text{ kVA}$. Unit 1 ($4\\%$) hits its $500\\text{ kVA}$ limit when Unit 2 carries $500(4/6) = 333.3\\text{ kVA}$ (total $833.3\\text{ kVA}$).",
              "trap": "To **increase** secondary output voltage using a high-voltage tap changer, you **reduce** active HV turns $N_1$ (making $V_2 = V_1(N_2 / N_1)$ larger)—never increase $N_1$.",
              "problem": "Two identical-ratio $500\\text{ kVA}$ transformers with $\\%Z_1 = 4\\%$ and $\\%Z_2 = 6\\%$ (same $X/R$) operate in parallel serving an $800\\text{ kVA}$ load. How much kVA does each unit carry, which unit overloads first as load grows, and why are tap changers mounted on the HV winding?",
              "answer": "Unit 1 ($4\\%$) carries **$480\\text{ kVA}$** and Unit 2 ($6\\%$) carries **$320\\text{ kVA}$**; Unit 1 (lower $\\%Z$) overloads first at $833.3\\text{ kVA}$ total load. Tap changers sit on the **HV side** for lower switching current and finer voltage steps.",
              "walkthrough": "Because both transformers share the same $500\\text{ kVA}$ rating, turns ratio, and $X/R$ ratio, their per-unit impedances ($Z_1 = 4\\%$, $Z_2 = 6\\%$) are already on the same base. Load splits inversely to impedance just like a two-branch current divider ($Z_1 + Z_2 = 4 + 6 = 10\\%$).\nCompute each unit's share of the $S_L = 800\\text{ kVA}$ load: Unit 1 carries $S_1 = 800 \\times \\frac{6}{4 + 6} = 800(0.60) = 480\\text{ kVA}$, and Unit 2 carries $S_2 = 800 \\times \\frac{4}{4 + 6} = 800(0.40) = 320\\text{ kVA}$.\nBecause Unit 1 takes the larger share ($60\\%$), **Unit 1 overloads first**. When Unit 1 reaches its $500\\text{ kVA}$ ceiling, Unit 2 carries $S_2 = 500 \\times (4/6) = 333.3\\text{ kVA}$, capping safe bank loading at $500 + 333.3 = 833.3\\text{ kVA}$ (well below $1{,}000\\text{ kVA}$).\nFinally, tap changers are mounted on the **high-voltage (HV) winding** because HV current is much smaller than low-voltage current (easing switch contact size and arcing) and the greater number of HV turns allows finer voltage-step resolution."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Core-Type vs. Shell-Type Construction & Distribution vs. Power Transformer Design",
          "headers": [
            "Design Choice",
            "First Type",
            "Second Type",
            "Why Engineers Pick Each"
          ],
          "rows": [
            [
              "**Core Geometry**",
              "**Core-Type**: concentric windings wrap **around** the iron limbs (single magnetic path)",
              "**Shell-Type**: iron **surrounds** the windings on a central limb (**double magnetic path**)",
              "Core-type simplifies repair and high-voltage (HV) insulation; shell-type cuts leakage flux and braces windings mechanically."
            ],
            [
              "**Winding Placement (Core-Type)**",
              "**Low-voltage (LV) winding placed nearest the core**",
              "HV winding wrapped outside over the LV coil",
              "Placing LV next to the grounded iron core cuts insulation thickness and cost nearly in half."
            ],
            [
              "**24-Hour Duty & Peak Efficiency**",
              "**Distribution Transformer**: energized 24 h/day with long light-load hours; low core loss; peaks at **$50\\%$–$75\\%$ load**",
              "**Power Transformer**: switched in near steady heavy load; peaks **near full load ($80\\%$–$100\\%$)**",
              "Because core loss runs all $24\\text{ h}$, distribution units shrink $P_c$ relative to $P_{\\text{cu,fl}}$ to maximize **all-day efficiency**."
            ]
          ],
          "vars": [
            [
              "$\\text{LV next to core}$",
              "standard core-type concentric layout requiring only **one** thick HV-to-LV insulation barrier instead of two"
            ],
            [
              "$P_c / P_{\\text{cu,fl}} = x_{\\max\\eta}^2$",
              "ratio of constant iron core loss to full-load copper loss that sets peak-efficiency load fraction $x_{\\max\\eta}$"
            ]
          ],
          "note": "To peak at $50\\%$ load, set $P_c = (0.50)^2 P_{\\text{cu,fl}} = 0.25 P_{\\text{cu,fl}}$; to peak at $60\\%$ load, set $P_c = 0.36 P_{\\text{cu,fl}}$; to peak at $75\\%$ load, set $P_c = 0.5625 P_{\\text{cu,fl}}$; to peak at $100\\%$ full load, set $P_c = P_{\\text{cu,fl}}$.",
          "problem": "A $100\\text{ kVA}$ distribution transformer has full-load copper loss $P_{\\text{cu,fl}} = 1{,}600\\text{ W}$. What iron core loss $P_c$ makes its efficiency peak at **$60\\%$ load** (versus $100\\%$ load for a power transformer)? Also state which winding sits nearest the iron core in a core-type transformer, and how many magnetic paths a shell-type core provides.",
          "answer": "For peak efficiency at $60\\%$ load: **$P_c = 576\\text{ W}$** (versus $1{,}600\\text{ W}$ at $100\\%$ load). In a core-type unit, the **LV winding** sits nearest the core to save insulation; a shell-type core provides a **double magnetic path**.",
          "walkthrough": "Maximum efficiency always occurs when variable copper loss equals constant core loss: $x^2 P_{\\text{cu,fl}} = P_c$.\nFor a distribution transformer designed to peak at **$x = 0.60$** ($60\\%$ load) with $P_{\\text{cu,fl}} = 1{,}600\\text{ W}$: square the load fraction ($0.60^2 = 0.36$) and multiply by full-load copper loss: $P_c = (0.36)(1{,}600\\text{ W}) = \\mathbf{576\\text{ W}}$. By contrast, a power transformer designed to peak at $100\\%$ full load ($x = 1.0$) sets $P_c = 1.0^2(1{,}600) = 1{,}600\\text{ W}$. (Check: $\\sqrt{576/1{,}600} = 24/40 = 0.60$.)\nIn **core-type** construction, placing the **low-voltage (LV) winding** right beside the grounded steel core avoids building a heavy HV-to-core barrier, saving substantial insulation cost. In **shell-type** construction, the coils sit on the center limb surrounded by two outer return limbs, creating a **double magnetic path**."
        },
        {
          "type": "table",
          "caption": "Transformer Routine & Loss Tests: Open-Circuit, Short-Circuit & Sumpner's Back-to-Back",
          "headers": [
            "Test Name",
            "How It Is Connected",
            "What It Directly Measures",
            "Key Advantage / Limit"
          ],
          "rows": [
            [
              "**Open-Circuit (OC)**",
              "Rated voltage on **LV side**; HV side left open",
              "Core loss **$P_c$** ($W_{\\text{oc}}$) and shunt branch ($R_c, X_m$)",
              "Safe shop voltage; tests iron loss without copper heating."
            ],
            [
              "**Short-Circuit (SC)**",
              "Reduced voltage ($3$–$8\\%$) on **HV side** to push rated $I$; LV shorted",
              "Full-load copper loss **$P_{\\text{cu,fl}}$** ($W_{\\text{sc}}$) and series ($R_{\\text{eq}}, X_{\\text{eq}}$)",
              "Small convenient current; does **not** heat the iron core for temperature-rise testing."
            ],
            [
              "**Sumpner's (Back-to-Back)**",
              "**Two identical units**: primaries in parallel at rated $V$; secondaries in series opposition with a tiny regulating voltage injected to circulate rated $I$",
              "Primary wattmeter $W_1 = 2P_c$ (both cores); secondary series wattmeter $W_2 = 2P_{\\text{cu,fl}}$ (both windings)",
              "Full-load **heat-run (temperature-rise)** test while drawing **only total losses** ($2P_c + 2P_{\\text{cu,fl}}$) from the supply."
            ]
          ],
          "vars": [
            [
              "$W_1, W_2$",
              "in Sumpner's test, primary wattmeter reads total iron core loss of **both** units ($2P_c$) and secondary wattmeter reads full-load copper loss of **both** units ($2P_{\\text{cu,fl}}$)"
            ],
            [
              "$\\text{Heat-run}$",
              "operating a transformer at full rated voltage AND full rated current simultaneously until winding and oil temperatures stabilize"
            ]
          ],
          "note": "Sumpner's Back-to-Back test is the AC transformer twin of Hopkinson's test for DC machines: both are **regenerative** tests requiring **two identical machines** while drawing only the combined losses from the utility line.",
          "problem": "Two identical $50\\text{ kVA}$ transformers undergo Sumpner's Back-to-Back test at full load. Wattmeter $W_1$ (primary side) reads $800\\text{ W}$ and wattmeter $W_2$ (secondary series loop) reads $1{,}800\\text{ W}$. Find $P_c$ and $P_{\\text{cu,fl}}$ per transformer, the total power drawn from the supply (versus $100\\text{ kVA}$ rated throughput), and each unit's full-load efficiency at $0.80$ PF.",
          "answer": "Per unit: **$P_c = 400\\text{ W}$**, **$P_{\\text{cu,fl}} = 900\\text{ W}$**. Total drawn from supply: **$2{,}600\\text{ W}$** (just $2.6\\text{ kW}$ to full-load test two $50\\text{ kVA}$ units!). Full-load efficiency at $0.80$ PF: **$96.85\\%$**.",
          "walkthrough": "Because Sumpner's Back-to-Back test excites **two identical** transformers in parallel at full rated voltage while circulating full-load current around their opposing secondary loop, each wattmeter measures the **sum** of both units' losses.\nFirst, divide each wattmeter reading by $2$ to get per-transformer losses: core loss per unit is $P_c = \\frac{W_1}{2} = \\frac{800\\text{ W}}{2} = 400\\text{ W}$, and full-load copper loss per unit is $P_{\\text{cu,fl}} = \\frac{W_2}{2} = \\frac{1{,}800\\text{ W}}{2} = 900\\text{ W}$.\nSecond, sum the supply inputs: total power drawn from the line is $W_1 + W_2 = 800 + 1{,}800 = 2{,}600\\text{ W}$ ($2.6\\text{ kW}$)—dramatically less than loading $2 \\times 50 = 100\\text{ kVA}$ into dummy resistors.\nThird, compute full-load efficiency of one $50\\text{ kVA}$ unit at $0.80$ power factor: output power is $P_{\\text{out}} = (50{,}000\\text{ VA})(0.80) = 40{,}000\\text{ W}$. Total loss per unit is $400 + 900 = 1{,}300\\text{ W}$, giving $\\eta = \\frac{40{,}000}{40{,}000 + 1{,}300} \\times 100\\% = \\frac{40{,}000}{41{,}300} \\times 100\\% \\approx 96.85\\%$."
        }
      ]
    },
    {
      "id": "mach-induction",
      "heading": "4. Three-Phase Induction Motors: Slip, Power Flow & Torque",
      "lead": "The three-phase induction motor is the workhorse of industry: three-phase stator currents establish a smoothly rotating magnetic field ($N_s$) that drags the rotor along slightly slower ($N_r < N_s$) by electromagnetic induction, requiring no brushes or commutator.",
      "blocks": [
        {
          "type": "concept",
          "title": "Slip, Rotor Power Flow, Torque & Reduced-Voltage Starting",
          "body": "Most induction-motor power calculations reduce immediately to the clean **$1 : s : (1 - s)$** rotor power ratio linking air-gap power, rotor copper loss, and developed mechanical power.",
          "formulas": [
            {
              "label": "Synchronous Speed ($N_s$), Slip ($s$) & Rotor Frequency ($f_r$)",
              "eq": "N_s = \\frac{120 f}{P}, \\quad s = \\frac{N_s - N_r}{N_s}, \\quad f_r = s f",
              "vars": [
                [
                  "$N_s, N_r$",
                  "stator rotating-field speed (synchronous speed) and actual rotor shaft speed in revolutions per minute ($\\text{rpm}$)"
                ],
                [
                  "$f, P$",
                  "stator AC supply frequency ($\\text{Hz}$) and total number of stator magnetic poles (always an even integer: $2, 4, 6, 8, \\dots$)"
                ],
                [
                  "$s$",
                  "per-unit slip ($0$ at exact synchronous speed, $1$ at standstill / locked rotor, and typically $0.02\\text{–}0.05$ at rated full load)"
                ],
                [
                  "$f_r$",
                  "frequency of induced AC currents inside the spinning rotor bars ($\\text{Hz}$); rotor voltage and reactance also scale as $E_r = s E_{br}$ and $X_r = s X_{20}$"
                ]
              ],
              "steps": [
                "Calculate synchronous speed $N_s = 120 f / P$ (memorize $60\\text{ Hz}$ values: $2$-pole $= 3{,}600\\text{ rpm}$, $4$-pole $= 1{,}800\\text{ rpm}$, $6$-pole $= 1{,}200\\text{ rpm}$, $8$-pole $= 900\\text{ rpm}$).",
                "Calculate per-unit slip $s = (N_s - N_r) / N_s$ (or find rotor speed via $N_r = N_s(1 - s)$).",
                "Multiply $f_r = s f$ to obtain rotor current frequency (typically very low, $1\\text{–}3\\text{ Hz}$, during normal running)."
              ],
              "variations": [
                "**Inferring pole count $P$ from shaft speed alone:** Pick the smallest standard synchronous speed $N_s = 120f/P$ sitting just **above** the measured rotor speed $N_r$ (for example, $N_r = 1{,}746\\text{ rpm}$ at $60\\text{ Hz}$ sits just below $N_s = 1{,}800\\text{ rpm}$, so $P = 4$ poles).",
                "**Reversing motor rotation:** Interchange **any two** of the three stator supply wires to reverse the rotating magnetic field."
              ],
              "example": "A $4$-pole, $60\\text{ Hz}$ motor running at $1{,}746\\text{ rpm}$ has $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$, speed difference $1{,}800 - 1{,}746 = 54\\text{ rpm}$, slip $s = 54 / 1{,}800 = 0.03$ ($3.0\\%$), and rotor frequency $f_r = 0.03(60) = 1.8\\text{ Hz}$.",
              "trap": "Always divide $(N_s - N_r)$ by **synchronous speed $N_s$** (never by $N_r$), and remember that at locked rotor ($N_r = 0$) slip is **$s = 1$** ($f_r = f$).",
              "problem": "A 4-pole, $60\\text{ Hz}$ three-phase induction motor runs at a steady shaft speed of $1{,}746\\text{ rpm}$. Calculate its synchronous speed $N_s$, per-unit slip $s$, and induced rotor current frequency $f_r$.",
              "answer": "$N_s = 1{,}800\\text{ rpm}$, $s = 0.03$ ($3.0\\%$), and $f_r = 1.8\\text{ Hz}$.",
              "walkthrough": "We are given a three-phase induction motor with $P = 4$ poles, supply frequency $f = 60\\text{ Hz}$, and steady rotor speed $N_r = 1{,}746\\text{ rpm}$.\nFirst, calculate synchronous speed: $N_s = \\frac{120 f}{P} = \\frac{120(60)}{4} = \\frac{7{,}200}{4} = 1{,}800\\text{ rpm}$.\nSecond, calculate per-unit slip by dividing the speed lag $(N_s - N_r)$ by $N_s$: $N_s - N_r = 1{,}800 - 1{,}746 = 54\\text{ rpm}$, so $s = \\frac{54}{1{,}800} = 0.03$ (or $3.0\\%$).\nThird, multiply per-unit slip by stator frequency to find induced rotor current frequency: $f_r = s f = (0.03)(60\\text{ Hz}) = 1.8\\text{ Hz}$."
            },
            {
              "label": "Mechanical Load Increase at Fixed Supply Frequency",
              "eq": "\\begin{aligned}N_s &= \\frac{120 f}{P} = \\text{constant} \\\\T_{\\text{load}} \\uparrow &\\implies N_r \\downarrow \\implies s \\uparrow \\implies f_r = sf \\uparrow,\\; I_2 \\uparrow\\end{aligned}",
              "vars": [
                [
                  "$N_s$",
                  "stator rotating-field speed, fixed strictly by supply frequency $f$ and pole count $P$"
                ],
                [
                  "$N_r, s$",
                  "rotor shaft speed (drops slightly as shaft load grows) and per-unit slip $s = (N_s - N_r)/N_s$ (increases)"
                ],
                [
                  "$E_r, I_2$",
                  "induced rotor electromotive force ($s E_{br}$) and rotor bar current, both rising with slip across the stable operating zone"
                ]
              ],
              "steps": [
                "Verify whether supply frequency $f$ and pole count $P$ stayed constant; if both are fixed, **synchronous speed $N_s$ cannot change**.",
                "When external shaft load torque increases above developed torque, the rotor slows slightly ($N_r$ drops), widening the relative speed gap $(N_s - N_r)$.",
                "That larger slip $s$ raises induced rotor voltage ($s E_{br}$), rotor frequency ($sf$), rotor current $I_2$, developed electromagnetic torque (until $T_{\\text{dev}}$ matches the new load), and stator line current."
              ],
              "variations": [
                "**Stable versus unstable torque–slip regions:** Below breakdown slip ($0 < s < s_{\\max T}$), extra slip produces **more** torque, keeping speed stable. Past breakdown slip ($s > s_{\\max T}$), further slowdown drops torque and the motor stalls.",
                "**Rotor heating under heavier load:** Because rotor copper loss obeys $P_{\\text{rcu}} = s P_{\\text{ag}}$, heavier load raises both $s$ and $P_{\\text{ag}}$, heating the rotor bars faster."
              ],
              "example": "A $4$-pole, $60\\text{ Hz}$ motor running lightly loaded at $1{,}782\\text{ rpm}$ ($s = 18/1{,}800 = 1.0\\%$, $f_r = 0.60\\text{ Hz}$) slows to $1{,}728\\text{ rpm}$ under rated load: $N_s$ stays $1{,}800\\text{ rpm}$, slip climbs to $72/1{,}800 = 4.0\\%$, $f_r$ climbs to $2.40\\text{ Hz}$, and both rotor and stator currents rise.",
              "trap": "Never assume heavier mechanical load slows down **synchronous speed $N_s$**—$N_s$ depends strictly on supply frequency $f$ and pole count $P$, never on shaft torque.",
              "problem": "A 4-pole, $60\\text{ Hz}$ induction motor runs steadily at $1{,}782\\text{ rpm}$ under light load. Mechanical shaft load then increases while supply voltage, frequency, and pole count remain constant (within the stable operating region), bringing speed to $1{,}728\\text{ rpm}$. What happens to $N_s$, $N_r$, slip $s$, rotor frequency $f_r$, and stator current?",
              "answer": "$N_s$ stays **unchanged** at $1{,}800\\text{ rpm}$; $N_r$ **decreases** ($1{,}782 \\to 1{,}728\\text{ rpm}$); slip $s$ **increases** ($1.0\\% \\to 4.0\\%$); rotor frequency $f_r$ **increases** ($0.6 \\to 2.4\\text{ Hz}$); rotor and stator currents **increase** to develop the higher required torque.",
              "walkthrough": "Because supply frequency stays fixed at $f = 60\\text{ Hz}$ and pole count stays fixed at $P = 4$, synchronous speed remains locked at $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$.\nAt the initial light-load speed ($N_{r1} = 1{,}782\\text{ rpm}$), slip is $s_1 = \\frac{1{,}800 - 1{,}782}{1{,}800} = \\frac{18}{1{,}800} = 0.010$ ($1.0\\%$), and rotor frequency is $f_{r1} = (0.010)(60) = 0.60\\text{ Hz}$.\nWhen mechanical load torque rises, the rotor decelerates slightly to $N_{r2} = 1{,}728\\text{ rpm}$, increasing the relative flux-cutting speed to $1{,}800 - 1{,}728 = 72\\text{ rpm}$. New slip climbs to $s_2 = \\frac{72}{1{,}800} = 0.040$ ($4.0\\%$), and rotor frequency climbs to $f_{r2} = (0.040)(60) = 2.40\\text{ Hz}$.\nHigher slip induces greater rotor EMF and rotor current, developing enough electromagnetic torque to match the heavier shaft load and drawing correspondingly higher **stator current** from the AC line."
            },
            {
              "label": "Rotor Driven Above Synchronous Speed",
              "eq": "\\begin{aligned}N_r > N_s &\\implies s = \\frac{N_s - N_r}{N_s} < 0 \\\\P_{\\text{ag}} < 0 &\\;(\\text{real power to grid}), \\quad Q_{\\text{in}} > 0 \\;(\\text{magnetizing VARs from grid})\\end{aligned}",
              "vars": [
                [
                  "$s < 0$",
                  "negative slip produced whenever an external prime mover or overhauling load drives the rotor faster than synchronous speed $N_s$"
                ],
                [
                  "$P_{\\text{ag}} < 0$",
                  "reversed air-gap real power flow—mechanical shaft input converts into electrical power pushed back into the AC bus"
                ],
                [
                  "$Q_{\\text{in}} > 0$",
                  "lagging magnetizing reactive power still absorbed from the grid (or local capacitors) to maintain the air-gap magnetic field"
                ]
              ],
              "steps": [
                "Substitute $N_r > N_s$ directly into $s = (N_s - N_r) / N_s$ and preserve the resulting **minus sign**.",
                "Because rotor bars now overtake the stator magnetic field in the opposite relative direction, induced rotor current reverses phase and produces an opposing **braking torque**.",
                "Track both power components separately: **real power $P$ reverses** into the grid (operating as an induction generator / regenerative brake), while **lagging reactive power $Q$ is still absorbed** from the grid for core excitation."
              ],
              "variations": [
                "**All three induction-machine slip zones:** $0 < s \\le 1$ is **motoring**; $s < 0$ ($N_r > N_s$) is **generating / regenerative braking**; $s > 1$ ($N_r < 0$, rotor spinning opposite to the stator field) is **plugging / counter-current braking**.",
                "**Loss of AC grid excitation:** Without an energized AC bus (or an appropriately sized self-excitation capacitor bank) supplying lagging reactive power $Q$, a stand-alone induction generator loses air-gap flux and its terminal voltage collapses to zero."
              ],
              "example": "Driving a $4$-pole, $60\\text{ Hz}$ ($N_s = 1{,}800\\text{ rpm}$) grid-tied induction machine to $1{,}836\\text{ rpm}$ gives slip $s = (1{,}800 - 1{,}836)/1{,}800 = -36/1{,}800 = -0.020$ ($-2.0\\%$) and rotor frequency magnitude $|s|f = 1.20\\text{ Hz}$, pushing real power to the grid while absorbing magnetizing VARs.",
              "trap": "Negative slip reverses **real power ($P$)** flow into the grid, yet an ordinary induction machine still **absorbs lagging reactive power ($Q$)**—it cannot supply leading reactive power on its own.",
              "problem": "While still connected to a live $60\\text{ Hz}$ grid, the 4-pole machine from above is driven externally by a descending crane load (or turbine) to $1{,}836\\text{ rpm}$. Calculate the slip $s$, identify the machine's operating mode, and state the direction of both real power ($P$) and reactive power ($Q$).",
              "answer": "$s = \\mathbf{-0.02}$ ($-2.0\\%$); operates as an **induction generator / regenerative brake**; **real power $P$ reverses into the grid**, while **lagging reactive power $Q$ is still absorbed from the grid**.",
              "walkthrough": "We have a $4$-pole, $60\\text{ Hz}$ induction machine ($N_s = 120(60)/4 = 1{,}800\\text{ rpm}$) driven externally to $N_r = 1{,}836\\text{ rpm}$ while still tied to the live AC bus.\nFirst, substitute into the slip equation keeping the exact sign: $s = \\frac{N_s - N_r}{N_s} = \\frac{1{,}800 - 1{,}836}{1{,}800} = \\frac{-36}{1{,}800} = -0.020$ (or $-2.0\\%$). (Rotor current frequency magnitude is $|s|f = 0.020 \\times 60 = 1.20\\text{ Hz}$.)\nBecause $s < 0$ ($N_r > N_s$), the rotor conductors cut the stator magnetic field in the **opposite** relative direction, reversing rotor current and electromagnetic torque so the machine acts as an **induction generator (regenerative brake)**.\nConsequently, **real power $P$ reverses** and flows back into the AC grid, while the stator magnetizing branch still **absorbs lagging reactive power $Q$** from the grid to sustain the air-gap magnetic field."
            },
            {
              "label": "Induction Motor Rotor Power Flow Ratio ($1 : s : 1 - s$)",
              "eq": "\\begin{aligned}P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} &= 1 : s : (1 - s) \\\\P_{\\text{rcu}} &= s P_{\\text{ag}}, \\quad P_{\\text{dev}} = (1 - s) P_{\\text{ag}}\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{ag}}$",
                  "air-gap power transferred across the air gap from stator to rotor ($P_{\\text{in}} - P_{\\text{scu}} - P_{\\text{core}}$, in $\\text{W}$)"
                ],
                [
                  "$P_{\\text{rcu}}$",
                  "rotor copper ($I_2^2 R_2$) heat loss inside the rotor bars ($\\text{W}$)"
                ],
                [
                  "$P_{\\text{dev}}$",
                  "gross mechanical power developed on the rotor ($\\text{W}$); note $P_{\\text{rcu}} = \\frac{s}{1 - s} P_{\\text{dev}}$"
                ]
              ],
              "steps": [
                "Follow the complete power-flow chain from input to shaft: subtract stator copper and core losses from $P_{\\text{in}}$ to get $P_{\\text{ag}}$, subtract rotor copper loss $P_{\\text{rcu}}$ to get $P_{\\text{dev}}$, and subtract friction/windage $P_{\\text{rot}}$ to get net shaft power $P_{\\text{sh}}$.",
                "Once you know any one of $(P_{\\text{ag}}, P_{\\text{rcu}}, P_{\\text{dev}})$ along with per-unit slip $s$, solve for the other two immediately from the ratio $1 : s : (1 - s)$.",
                "Subtract rotational losses ($P_{\\text{rot}}$) from $P_{\\text{dev}}$ whenever net shaft output $P_{\\text{sh}}$ is requested."
              ],
              "variations": [
                "**Internal rotor efficiency:** Ignoring rotational losses, rotor conversion efficiency equals **$P_{\\text{dev}} / P_{\\text{ag}} = 1 - s$**, explaining why running an induction motor at high slip wastes large heat in the rotor.",
                "**Equivalent rotor branch resistance:** In the per-phase equivalent circuit, total reflected rotor resistance $R_2 / s$ splits cleanly into actual copper heat $R_2$ plus mechanical shaft load $R_2(1 - s) / s$."
              ],
              "example": "With air-gap power $P_{\\text{ag}} = 20\\text{ kW} = 20{,}000\\text{ W}$ at slip $s = 0.03$, rotor copper loss is $0.03(20{,}000) = 600\\text{ W}$ and developed mechanical power is $0.97(20{,}000) = 19{,}400\\text{ W}$ ($600 + 19{,}400 = 20{,}000\\text{ W}$).",
              "trap": "When a problem gives **developed power $P_{\\text{dev}}$** instead of air-gap power $P_{\\text{ag}}$, compute rotor copper loss using **$P_{\\text{rcu}} = \\frac{s}{1 - s} P_{\\text{dev}}$**—not $s P_{\\text{dev}}$.",
              "problem": "A 3-phase induction motor receives air-gap power $P_{\\text{ag}} = 20\\text{ kW}$ at $3\\%$ slip. Find rotor copper loss $P_{\\text{rcu}}$ and gross developed mechanical power $P_{\\text{dev}}$.",
              "answer": "$P_{\\text{rcu}} = 600\\text{ W}$; $P_{\\text{dev}} = 19{,}400\\text{ W}$.",
              "walkthrough": "We are given air-gap power $P_{\\text{ag}} = 20\\text{ kW} = 20{,}000\\text{ W}$ and slip $s = 3\\% = 0.03$ (meaning $1 - s = 1 - 0.03 = 0.97$). Apply the induction-motor rotor power ratio $P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} = 1 : s : (1 - s)$.\nFirst, calculate rotor copper loss: $P_{\\text{rcu}} = s P_{\\text{ag}} = (0.03)(20{,}000\\text{ W}) = 600\\text{ W}$.\nSecond, calculate gross developed mechanical power: $P_{\\text{dev}} = (1 - s) P_{\\text{ag}} = (0.97)(20{,}000\\text{ W}) = 19{,}400\\text{ W}$.\nQuick conservation check: $P_{\\text{rcu}} + P_{\\text{dev}} = 600 + 19{,}400 = 20{,}000\\text{ W} = P_{\\text{ag}}$."
            },
            {
              "label": "Induction Motor Developed Torque & Synchronous Watts",
              "eq": "\\begin{aligned}T_{\\text{dev}} &= \\frac{P_{\\text{ag}}}{\\omega_s} = \\frac{P_{\\text{dev}}}{\\omega_r} \\\\P_{\\text{sh}} &= P_{\\text{dev}} - P_{\\text{rot}}, \\quad T_{\\text{sh}} = \\frac{P_{\\text{sh}}}{\\omega_r}\\end{aligned}",
              "vars": [
                [
                  "$T_{\\text{dev}}, T_{\\text{sh}}$",
                  "gross electromagnetic torque and net useful shaft torque ($\\text{N}\\cdot\\text{m}$); air-gap power $P_{\\text{ag}}$ is also called torque in **synchronous watts**"
                ],
                [
                  "$\\omega_s, \\omega_r$",
                  "synchronous angular speed ($2\\pi N_s / 60\\text{ rad/s}$) and actual rotor angular speed ($\\omega_r = (1 - s)\\omega_s$, in $\\text{rad/s}$)"
                ],
                [
                  "$P_{\\text{rot}}$",
                  "rotational mechanical losses (friction, windage, and stray losses, in $\\text{W}$)"
                ]
              ],
              "steps": [
                "Use the clean $(1 - s)$ cancellation: $T_{\\text{dev}} = P_{\\text{dev}} / \\omega_r = [(1 - s)P_{\\text{ag}}] / [(1 - s)\\omega_s] = P_{\\text{ag}} / \\omega_s$.",
                "Convert synchronous speed $N_s$ to radians per second ($\\omega_s = 2\\pi N_s / 60$) and divide $P_{\\text{ag}} / \\omega_s$ to obtain developed torque (which works even at standstill where $N_r = 0$).",
                "For net useful shaft torque $T_{\\text{sh}}$, divide net shaft power $P_{\\text{sh}}$ by actual rotor angular speed $\\omega_r = 2\\pi N_r / 60$."
              ],
              "variations": [
                "**Starting torque at locked rotor ($s = 1$):** At standstill, both $P_{\\text{dev}} = 0$ and $\\omega_r = 0$, so $P_{\\text{dev}} / \\omega_r$ is $0/0$—instead use **$T_{\\text{st}} = P_{\\text{ag,st}} / \\omega_s = P_{\\text{rcu,st}} / \\omega_s$**.",
                "**Torque in synchronous watts:** Whenever a question asks for torque in 'synchronous watts,' the numerical answer is simply $P_{\\text{ag}}$ in watts."
              ],
              "example": "With $P_{\\text{ag}} = 20{,}000\\text{ W}$ and $N_s = 1{,}800\\text{ rpm}$, synchronous angular speed is $\\omega_s = 2\\pi(1{,}800)/60 = 60\\pi \\approx 188.50\\text{ rad/s}$, yielding $T_{\\text{dev}} = 20{,}000 / 188.496 \\approx 106.10\\text{ N}\\cdot\\text{m}$.",
              "trap": "Always pair $P_{\\text{ag}}$ with **$\\omega_s$** and pair $P_{\\text{dev}}$ or $P_{\\text{sh}}$ with **$\\omega_r$**—never divide air-gap power $P_{\\text{ag}}$ by rotor speed $\\omega_r$.",
              "problem": "A 4-pole, $60\\text{ Hz}$ induction motor has air-gap power $P_{\\text{ag}} = 20\\text{ kW}$. Calculate its gross electromagnetic torque $T_{\\text{dev}}$.",
              "answer": "**$106.10\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "We are given a $4$-pole, $60\\text{ Hz}$ induction motor with air-gap power $P_{\\text{ag}} = 20\\text{ kW} = 20{,}000\\text{ W}$. Apply $T_{\\text{dev}} = P_{\\text{ag}} / \\omega_s$.\nFirst, calculate synchronous speed: $N_s = \\frac{120(60)}{4} = 1{,}800\\text{ rpm}$.\nSecond, convert $N_s$ to synchronous angular speed in radians per second: $\\omega_s = \\frac{2\\pi N_s}{60} = \\frac{2\\pi(1{,}800)}{60} = 60\\pi \\approx 188.50\\text{ rad/s}$.\nThird, divide air-gap power by synchronous angular speed: $T_{\\text{dev}} = \\frac{20{,}000\\text{ W}}{188.496\\text{ rad/s}} \\approx 106.10\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "Pull-Out (Maximum) Torque, $s_{\\max T}$ & Voltage-Squared Law",
              "eq": "\\begin{aligned}s_{\\max T} &= \\frac{R_2}{X_{20}} \\;\\;(\\text{neglecting stator } Z_1) \\\\T &\\propto V^2, \\quad \\frac{T}{T_{\\max}} = \\frac{2}{\\frac{s}{s_{\\max T}} + \\frac{s_{\\max T}}{s}}\\end{aligned}",
              "diagram": {
                "id": "mach-induction-torque-slip",
                "caption": "The induction-motor torque-slip curve peaks at breakdown slip smaxT = R2 / X20; adding external rotor resistance shifts that peak left toward starting (s = 1) without raising its maximum height Tmax."
              },
              "vars": [
                [
                  "$s_{\\max T}$",
                  "breakdown (pull-out) slip at which developed torque hits its maximum peak (dimensionless)"
                ],
                [
                  "$R_2, X_{20}$",
                  "rotor resistance and standstill ($s = 1$) rotor leakage reactance per phase ($\\Omega$)"
                ],
                [
                  "$T_{\\max}$",
                  "maximum pull-out torque—independent of rotor resistance $R_2$, yet proportional to the **square of supply voltage ($V^2$)**"
                ]
              ],
              "steps": [
                "Compute approximate breakdown slip via $s_{\\max T} = R_2 / X_{20}$ (when stator Thevenin impedance is included, use $R_2' / \\sqrt{R_{\\text{th}}^2 + (X_{\\text{th}} + X_2')^2}$).",
                "Whenever supply voltage changes from $V_1$ to $V_2$, scale both starting torque and pull-out torque by the voltage ratio squared: $(V_2 / V_1)^2$.",
                "To relate torque at any slip $s$ to $T_{\\max}$, apply the Kloss ratio $T / T_{\\max} = 2 / (s / s_{\\max T} + s_{\\max T} / s)$."
              ],
              "variations": [
                "**Adding external rotor resistance in a wound-rotor motor:** Raises breakdown slip $s_{\\max T}$ proportionally and boosts **starting torque** (setting $R_2 = X_{20}$ moves $T_{\\max}$ right onto standstill $s = 1$), while keeping the **peak height $T_{\\max}$ completely unchanged**.",
                "**Normal low-slip running zone:** For small slip ($s \\ll s_{\\max T}$), torque rises almost linearly with slip: $T \\propto s V^2 / R_2$."
              ],
              "example": "With rotor resistance $R_2 = 0.30\\,\\Omega$ and standstill reactance $X_{20} = 1.50\\,\\Omega$, breakdown slip is $s_{\\max T} = 0.30 / 1.50 = 0.20$ ($20\\%$). A $10\\%$ voltage sag ($V_2 = 0.90 V_1$) scales torque by $0.90^2 = 0.81$ ($81\\%$), a $19\\%$ loss.",
              "trap": "Adding external rotor resistance never raises the maximum peak torque **$T_{\\max}$**—it only shifts that exact same peak to a higher slip closer to startup.",
              "problem": "An induction motor rotor has $R_2 = 0.30\\,\\Omega$ and standstill reactance $X_{20} = 1.50\\,\\Omega$ (neglect stator impedance). Find the breakdown slip $s_{\\max T}$, and find the percent torque drop if supply voltage sags by $10\\%$.",
              "answer": "$s_{\\max T} = 0.20$ ($20\\%$); a $10\\%$ voltage sag cuts torque by **$19\\%$** (to $81\\%$ of rated).",
              "walkthrough": "We are given per-phase rotor resistance $R_2 = 0.30\\,\\Omega$ and standstill rotor leakage reactance $X_{20} = 1.50\\,\\Omega$ (with stator impedance neglected).\nFirst, calculate breakdown slip using $s_{\\max T} = R_2 / X_{20}$: $s_{\\max T} = \\frac{0.30\\,\\Omega}{1.50\\,\\Omega} = 0.20$ (or $20\\%$ slip).\nSecond, evaluate a $10\\%$ voltage sag, which lowers applied voltage to $V_2 = (1 - 0.10)V_1 = 0.90 V_1$. Because induction-motor torque varies as the square of supply voltage ($T \\propto V^2$), the remaining torque fraction is $\\frac{T_2}{T_1} = \\left(\\frac{V_2}{V_1}\\right)^2 = (0.90)^2 = 0.81$ ($81\\%$ of rated torque).\nSubtract from $100\\%$ to find the percent torque loss: $100\\% - 81\\% = \\mathbf{19\\%}$."
            },
            {
              "label": "Reduced-Voltage Starting (Y–$\\Delta$ & Autotransformer)",
              "eq": "\\begin{aligned}\\text{Y--}\\Delta:\\quad I_{\\text{st},Y} &= \\tfrac{1}{3} I_{\\text{st},\\Delta} \\\\T_{\\text{st},Y} &= \\tfrac{1}{3} T_{\\text{st},\\Delta} \\\\\\text{Auto }k:\\quad I_{\\text{line}} &= k^2 I_{\\text{DOL}}, \\quad T_{\\text{st}} = k^2 T_{\\text{DOL}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{DOL}}, T_{\\text{DOL}}$",
                  "direct-on-line (DOL, full-voltage) starting line current ($\\text{A}$) and starting torque ($\\text{N}\\cdot\\text{m}$), linked to full load by $T_{\\text{st}} / T_{\\text{fl}} = (I_{\\text{st}} / I_{\\text{fl}})^2 s_{\\text{fl}}$"
                ],
                [
                  "$k$",
                  "autotransformer voltage tap fraction ($k = V_{\\text{motor}} / V_{\\text{line}}$, commonly $0.65$, $0.70$, or $0.80$)"
                ],
                [
                  "$I_{\\text{line}}, I_{\\text{motor}}$",
                  "utility supply line current ($k^2 I_{\\text{DOL}}$) versus motor winding current ($k I_{\\text{DOL}}$) during autotransformer starting"
                ]
              ],
              "steps": [
                "For a **Wye–Delta ($Y$–$\\Delta$) starter**, starting a Delta-rated motor in Wye lowers each winding's voltage to $1/\\sqrt{3}$, cutting both **utility line current** and **starting torque** to exactly **$1/3$** of direct-on-line values.",
                "For an **autotransformer starter** at tap fraction $k$, motor voltage drops to $k V_L$ (making motor current $k I_{\\text{DOL}}$), while turns-ratio action drops **supply line current** to **$k^2 I_{\\text{DOL}}$** and starting torque to **$k^2 T_{\\text{DOL}}$**.",
                "For a **series resistor or reactor starter** reducing motor voltage to $k V_L$, torque still falls to $k^2 T_{\\text{DOL}}$, yet supply line current drops only to **$k I_{\\text{DOL}}$** (less line-current relief per unit of torque)."
              ],
              "variations": [
                "**Relating starting torque to full-load torque:** At full voltage (DOL), $T_{\\text{st}} / T_{\\text{fl}} = (I_{\\text{st}} / I_{\\text{fl}})^2 s_{\\text{fl}}$; multiply by $1/3$ for Wye–Delta or by $k^2$ for an autotransformer.",
                "**Why autotransformers outperform series resistors:** For the exact same starting torque ($k^2 T_{\\text{DOL}}$), an autotransformer draws only $k^2 I_{\\text{DOL}}$ from the feeder instead of $k I_{\\text{DOL}}$."
              ],
              "example": "A Delta motor with $I_{\\text{DOL}} = 180\\text{ A}$ on a $70\\%$ ($k = 0.70$) autotransformer tap draws supply line current $0.70^2(180) = 0.49(180) = 88.2\\text{ A}$ (while motor current is $0.70(180) = 126.0\\text{ A}$). On a Wye–Delta starter, supply line current drops to $180 / 3 = 60.0\\text{ A}$.",
              "trap": "On an autotransformer tap $k$, **motor** current equals $k I_{\\text{DOL}}$, whereas **supply line** current equals **$k^2 I_{\\text{DOL}}$**—always check which current the question asks for.",
              "problem": "A Delta-rated motor draws $180\\text{ A}$ direct-on-line (DOL) at startup. Compare the utility supply line current when started via (a) a $70\\%$ autotransformer tap, and (b) a Wye–Delta starter.",
              "answer": "(a) $70\\%$ autotransformer: **$88.2\\text{ A}$** ($0.70^2 \\times 180$); (b) Wye–Delta starter: **$60.0\\text{ A}$** ($180/3$).",
              "walkthrough": "We are given a Delta-rated induction motor with full-voltage direct-on-line (DOL) starting current $I_{\\text{DOL}} = 180\\text{ A}$, and asked for the **utility supply line current** under two reduced-voltage starters.\nFor part (a), an autotransformer on its $70\\%$ tap ($k = 0.70$) supplies $0.70 V_L$ to the motor, reducing motor current to $0.70(180) = 126.0\\text{ A}$. By transformer action, supply line current scales by another factor of $k$, giving $I_{\\text{line}} = k^2 I_{\\text{DOL}} = (0.70)^2(180\\text{ A}) = (0.49)(180\\text{ A}) = 88.2\\text{ A}$.\nFor part (b), a Wye–Delta starter temporarily reconnects the Delta windings in Wye, reducing both supply line current and starting torque to exactly $1/3$: $I_{\\text{st},Y} = \\frac{1}{3}(180\\text{ A}) = 60.0\\text{ A}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Induction Motor Routine Tests: No-Load vs. Blocked-Rotor (Locked-Rotor, $s = 1$)",
          "headers": [
            "Test & Slip ($s$)",
            "Operating Setup",
            "What It Measures",
            "Equivalent-Circuit Branch"
          ],
          "rows": [
            [
              "**No-Load Test** ($s \\approx 0$)",
              "Rated voltage $V$, rated frequency $f$, rotor spins freely unloaded near $N_s$",
              "Core loss + friction & windage ($P_{\\text{rot}}$) + tiny stator $I_0^2 R_1$ (high magnetizing current, low PF)",
              "Shunt branch (**$R_c, X_m$**), analogous to a transformer OC test"
            ],
            [
              "**Blocked-Rotor Test** ($s = 1$)",
              "Rotor mechanically **locked** ($N_r = 0$); apply reduced voltage to push rated current $I_{\\text{rated}}$",
              "Total stator + rotor copper loss **$I^2(R_1 + R_2')$** and locked-rotor impedance $Z_{\\text{br}}$ (low voltage $\\implies$ negligible core loss)",
              "Series branch (**$R_{\\text{eq}} = R_1 + R_2'$, $X_{\\text{eq}} = X_1 + X_2'$**), analogous to a transformer SC test"
            ]
          ],
          "vars": [
            [
              "$s = 1$",
              "standstill slip when the rotor is locked ($N_r = 0$), so rotor currents oscillate at full supply frequency $f$ unless the test uses reduced frequency"
            ],
            [
              "$R_{\\text{eq}}, X_{\\text{eq}}$",
              "combined stator plus referred-rotor resistance and leakage reactance **per phase** ($\\Omega$)"
            ]
          ],
          "note": "Because an induction motor runs with an **air gap**, its no-load magnetizing current is much larger ($25\\%$–$45\\%$ of rated current) than a transformer's ($1\\%$–$5\\%$). For large motors, Institute of Electrical and Electronics Engineers (IEEE) standards run the blocked-rotor test at reduced frequency (such as $15\\text{ Hz}$) so deep-bar skin effect does not artificially inflate $R_2'$.",
          "problem": "A 3-phase **Wye-connected** induction motor undergoes a blocked-rotor ($s = 1$) test drawing line voltage $V_{L,\\text{br}} = 60\\text{ V}$, line current $I_{\\text{br}} = 20\\text{ A}$, and total 3-phase power $P_{\\text{br}} = 1{,}800\\text{ W}$. Find the per-phase equivalent resistance $R_{\\text{eq}}$, impedance $Z_{\\text{eq}}$, and reactance $X_{\\text{eq}}$.",
          "answer": "$R_{\\text{eq}} = \\mathbf{1.50\\,\\Omega/\\text{phase}}$; $Z_{\\text{eq}} \\approx \\mathbf{1.732\\,\\Omega/\\text{phase}}$; $X_{\\text{eq}} \\approx \\mathbf{0.866\\,\\Omega/\\text{phase}}$.",
          "walkthrough": "Convert all three-phase measurements to **per-phase Wye** quantities first, because the per-phase equivalent circuit expects phase voltage, phase current, and single-phase watts.\nFirst, find phase voltage and phase power (for Wye, phase current equals line current, $I_\\phi = 20\\text{ A}$): $V_{\\phi,\\text{br}} = \\frac{60\\text{ V}}{\\sqrt{3}} \\approx 34.641\\text{ V}$, and $P_{\\phi,\\text{br}} = \\frac{1{,}800\\text{ W}}{3} = 600\\text{ W}$.\nSecond, calculate per-phase equivalent resistance: $R_{\\text{eq}} = \\frac{P_{\\phi,\\text{br}}}{I_\\phi^2} = \\frac{600\\text{ W}}{(20\\text{ A})^2} = \\frac{600}{400} = 1.50\\,\\Omega$.\nThird, calculate per-phase impedance magnitude: $Z_{\\text{eq}} = \\frac{V_{\\phi,\\text{br}}}{I_\\phi} = \\frac{34.641\\text{ V}}{20\\text{ A}} \\approx 1.7321\\,\\Omega$ ($\\sqrt{3}\\,\\Omega$).\nFinally, extract leakage reactance via Pythagoras: $X_{\\text{eq}} = \\sqrt{Z_{\\text{eq}}^2 - R_{\\text{eq}}^2} = \\sqrt{3.000 - 2.250} = \\sqrt{0.750} \\approx 0.866\\,\\Omega$."
        },
        {
          "type": "table",
          "caption": "Three-Phase Induction Motor Starting Methods Compared (Line Current & Starting Torque)",
          "headers": [
            "Starting Method",
            "Supply Line Current ($I_L$)",
            "Starting Torque ($T_{\\text{st}}$)",
            "Key Practical Feature / Trade-Off"
          ],
          "rows": [
            [
              "**Across-the-Line / Direct-on-Line (DOL)**",
              "$1.00\\,I_{\\text{DOL}}$ (typically $5$–$8\\times I_{\\text{fl}}$)",
              "$1.00\\,T_{\\text{DOL}}$",
              "Simplest and lowest cost; causes heavy feeder voltage dip on large motors."
            ],
            [
              "**Wye–Delta ($Y$–$\\Delta$)**",
              "**$\\frac{1}{3}\\,I_{\\text{DOL}}$** ($0.333\\,I_{\\text{DOL}}$)",
              "**$\\frac{1}{3}\\,T_{\\text{DOL}}$** ($0.333\\,T_{\\text{DOL}}$)",
              "Requires 6 stator leads and a Delta-rated motor; fixed $1/3$ reduction with brief open-transition spike."
            ],
            [
              "**Autotransformer** (tap fraction $x$)",
              "**$x^2\\,I_{\\text{DOL}}$** (motor sees $x\\,I_{\\text{DOL}}$)",
              "**$x^2\\,T_{\\text{DOL}}$**",
              "Best electro-mechanical current-per-torque ratio because transformer turns cut feeder current by an extra factor of $x$."
            ],
            [
              "**Primary Resistor / Reactor** (voltage fraction $x$)",
              "**$x\\,I_{\\text{DOL}}$**",
              "**$x^2\\,T_{\\text{DOL}}$**",
              "Simpler than autotransformer, **poorer** line-current relief (resistor also wastes heat as $I^2 R$)."
            ],
            [
              "**Soft Starter** (thyristor ramp)",
              "Smooth ramp ($\\propto x$)",
              "Smooth ramp ($\\propto x^2$)",
              "Stepless solid-state voltage ramp eliminates contactor bumps and water hammer; fixed running speed."
            ],
            [
              "**Variable-Frequency Drive (VFD, $V/f$)**",
              "**Low** ($\\approx 1.0$–$1.5\\times I_{\\text{fl}}$)",
              "**High** ($100\\%$–$150\\%$ $T_{\\text{fl}}$)",
              "Keeps **$V/f$ constant** (full magnetic flux) from near $0\\text{ Hz}$ upward, giving full torque at low current plus speed control."
            ]
          ],
          "vars": [
            [
              "$x$",
              "fraction of rated voltage applied to motor terminals ($0 < x < 1$, such as $0.60$, $0.65$, or $0.80$)"
            ],
            [
              "$V/f$",
              "volts-per-hertz ratio held constant by a **Variable-Frequency Drive (VFD)** so core magnetic flux stays near rated level during smooth low-frequency starting"
            ]
          ],
          "note": "Notice the crisp ratio comparison at reduced voltage $x$: an **autotransformer** cuts line current by **$x^2$** to match $x^2$ torque, whereas a **primary resistor/reactor** cuts line current only by **$x$** while still losing torque as **$x^2$**.",
          "problem": "A Delta-rated motor has full-voltage direct-on-line (DOL) starting current $I_{\\text{DOL}} = 300\\text{ A}$ and starting torque $T_{\\text{DOL}} = 180\\text{ N}\\cdot\\text{m}$. Compare supply line current and starting torque under: (a) Wye–Delta, (b) $60\\%$ autotransformer tap ($x = 0.60$), (c) $60\\%$ primary resistor ($x = 0.60$), and explain why a VFD beats all three on torque per ampere.",
          "answer": "(a) Y–$\\Delta$: **$100\\text{ A}$, $60\\text{ N}\\cdot\\text{m}$**. (b) Autotransformer ($x=0.60$): **$108\\text{ A}$ line** ($180\\text{ A}$ motor), **$64.8\\text{ N}\\cdot\\text{m}$**. (c) Primary resistor ($x=0.60$): **$180\\text{ A}$ line**, **$64.8\\text{ N}\\cdot\\text{m}$**. A **VFD** scales $V$ and $f$ together ($V/f$ constant) to hold full flux and deliver high torque at low current.",
          "walkthrough": "Start from baseline full-voltage values $I_{\\text{DOL}} = 300\\text{ A}$ and $T_{\\text{DOL}} = 180\\text{ N}\\cdot\\text{m}$.\nFor (a) **Wye–Delta**: both supply line current and starting torque drop to exactly $1/3$: $I_L = 300 / 3 = 100.0\\text{ A}$ and $T_{\\text{st}} = 180 / 3 = 60.0\\text{ N}\\cdot\\text{m}$.\nFor (b) **$60\\%$ autotransformer** ($x = 0.60$, $x^2 = 0.36$): motor voltage is $0.60 V_L$, so motor current is $0.60(300) = 180\\text{ A}$. Transformer action cuts supply **line current** by another factor of $0.60$: $I_L = x^2 I_{\\text{DOL}} = 0.36(300) = 108.0\\text{ A}$, and torque drops to $T_{\\text{st}} = 0.36(180) = 64.8\\text{ N}\\cdot\\text{m}$.\nFor (c) **$60\\%$ primary resistor** ($x = 0.60$): torque still drops with voltage squared ($0.36 \\times 180 = 64.8\\text{ N}\\cdot\\text{m}$), yet there is no transformer turns ratio, so supply line current equals motor current: $I_L = x I_{\\text{DOL}} = 0.60(300) = 180.0\\text{ A}$—drawing $72\\text{ A}$ more from the feeder than the autotransformer for the exact same starting torque.\nFinally, a **Variable-Frequency Drive (VFD)** lowers frequency alongside voltage (**constant $V/f$**), keeping air-gap flux at rated strength and avoiding the severe $x^2$ torque collapse of fixed-$60\\text{ Hz}$ starters."
        }
      ]
    },
    {
      "id": "mach-synchronous",
      "heading": "5. Synchronous Generators (Alternators) & Synchronous Motors",
      "lead": "Unlike induction motors, synchronous machines carry their own direct current (DC) rotor electromagnet—locking shaft speed **strictly** to grid frequency ($N = N_s = 120f/P$, zero slip) and giving operators direct control over reactive power and power factor.",
      "blocks": [
        {
          "type": "concept",
          "title": "Alternator Windings, Voltage Regulation, Power Angle & Parallel Droop",
          "body": "Nearly all utility-scale electricity is generated by three-phase synchronous generators (**alternators**) spinning at exact synchronous speed.",
          "formulas": [
            {
              "label": "Alternator EMF, Pitch Factor ($k_p$) & Distribution Factor ($k_d$)",
              "eq": "\\begin{aligned}E_\\phi &= 4.44 f N_\\phi \\Phi k_p k_d \\\\k_p &= \\cos\\!\\left(\\frac{\\alpha}{2}\\right), \\quad k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)}\\end{aligned}",
              "vars": [
                [
                  "$E_\\phi, N_\\phi$",
                  "root-mean-square (RMS) induced electromotive force per phase ($\\text{V}$; multiply by $\\sqrt{3}$ for Wye line voltage) and turns in series per phase"
                ],
                [
                  "$k_p, \\alpha$",
                  "pitch (chording) factor ($\\le 1$) and electrical chording angle $\\alpha$ by which the coil span falls short of a full $180^\\circ$ pole pitch"
                ],
                [
                  "$k_d, n, \\gamma$",
                  "distribution (breadth) factor ($\\le 1$), slots per pole per phase $n = S / (3P)$, and electrical slot angle $\\gamma = 180^\\circ P / S$"
                ]
              ],
              "steps": [
                "Calculate slots per pole ($S / P$), electrical slot angle $\\gamma = 180^\\circ / (\\text{slots per pole})$, and slots per pole per phase $n = (S / P) / 3$.",
                "Find the short-pitch chording angle $\\alpha = (\\text{full-pitch slots} - \\text{actual coil span}) \\times \\gamma$, then compute $k_p = \\cos(\\alpha / 2)$.",
                "With your calculator in degree (DEG) mode, compute $k_d = \\sin(n\\gamma / 2) / [n\\sin(\\gamma / 2)]$, then substitute into $E_\\phi = 4.44 f N_\\phi \\Phi k_p k_d$."
              ],
              "variations": [
                "**Canceling the $h$-th voltage harmonic:** Short-pitch coils by $\\alpha = 180^\\circ / h$ so $k_{p,h} = \\cos(h\\alpha / 2) = \\cos 90^\\circ = 0$ (for example, to eliminate the **5th harmonic**, chord by $180^\\circ / 5 = 36^\\circ$, giving a $144^\\circ$ or $4/5$ coil pitch).",
                "**Wye line-to-line voltage:** In a Wye-connected alternator, $E_L = \\sqrt{3}\\,E_\\phi$, and triplen harmonics (3rd, 9th, 15th) cancel automatically in the line-to-line voltage."
              ],
              "example": "A three-phase, $4$-pole alternator with $36$ slots and a $7$-slot coil span has $9$ slots/pole, $\\gamma = 180^\\circ / 9 = 20^\\circ$, $n = 9 / 3 = 3$, and short pitch of $2$ slots ($\\alpha = 40^\\circ$). Thus $k_p = \\cos 20^\\circ = 0.9397$ and $k_d = \\sin 30^\\circ / (3\\sin 10^\\circ) = 0.5000 / 0.5209 = 0.9598$.",
              "trap": "Always divide chording angle $\\alpha$ by $2$ inside $k_p = \\cos(\\alpha / 2)$, and make sure $N_\\phi$ counts turns **per phase** rather than total three-phase turns.",
              "problem": "A 3-phase, 4-pole alternator has $36$ stator slots and a short-pitched coil span of $7$ slots. Compute its pitch factor $k_p$ and distribution factor $k_d$.",
              "answer": "$k_p = 0.9397$; $k_d = 0.9598$.",
              "walkthrough": "We are given a three-phase, $P = 4$-pole alternator with $S = 36$ stator slots and an actual coil span of $7$ slots.\nFirst, determine the basic slot geometry: full pole pitch is $S / P = 36 / 4 = 9\\text{ slots per pole}$. Each slot spans electrical angle $\\gamma = \\frac{180^\\circ}{9} = 20^\\circ$. Dividing $9$ slots per pole across $3$ phases gives $n = 9 / 3 = 3\\text{ slots per pole per phase}$.\nSecond, compute pitch factor $k_p$: the coil span of $7$ slots falls short of a full $9$-slot pole pitch by $9 - 7 = 2\\text{ slots}$, so the chording angle is $\\alpha = 2 \\times 20^\\circ = 40^\\circ$. Taking half gives $\\alpha / 2 = 20^\\circ$, so $k_p = \\cos(20^\\circ) \\approx 0.9397$.\nThird, compute distribution factor $k_d$ using $n\\gamma / 2 = 3(20^\\circ)/2 = 30^\\circ$ and $\\gamma / 2 = 10^\\circ$: the numerator is $\\sin 30^\\circ = 0.5000$, and the denominator is $3\\sin 10^\\circ = 3(0.17365) = 0.52094$. Dividing gives $k_d = \\frac{0.5000}{0.52094} \\approx 0.9598$."
            },
            {
              "label": "Alternator Synchronous Impedance & Voltage Regulation",
              "eq": "\\begin{aligned}\\mathbf{E}_f &= \\mathbf{V}_\\phi + \\mathbf{I}_a(R_a + j X_s) \\\\\\%\\text{VR} &= \\frac{|E_f| - V_\\phi}{V_\\phi} \\times 100\\%\\end{aligned}",
              "diagram": {
                "id": "mach-sync-phasor",
                "caption": "The synchronous-generator phasor diagram adds resistive drop IaRa and synchronous-reactance drop jIaXs onto phase voltage Vphi to obtain internal excitation EMF Ef at torque angle delta."
              },
              "vars": [
                [
                  "$\\mathbf{E}_f, \\mathbf{V}_\\phi$",
                  "internal no-load excitation electromotive force (EMF) per phase and rated terminal phase voltage ($\\text{V}$)"
                ],
                [
                  "$R_a, X_s$",
                  "effective AC armature resistance and synchronous reactance ($X_s = X_l + X_{ar}$, in $\\Omega$ per phase)"
                ],
                [
                  "$\\mathbf{I}_a$",
                  "armature phase current phasor: $I_a\\angle -\\theta$ for **lagging**, $I_a\\angle 0^\\circ$ for **unity**, and $I_a\\angle +\\theta$ for **leading** power factor"
                ]
              ],
              "steps": [
                "Convert rated line voltage to **per-phase** ($V_\\phi = V_L / \\sqrt{3}$ in Wye) and find armature current $I_a = S_{3\\phi} / (\\sqrt{3} V_L)$.",
                "Place terminal phase voltage on the reference axis ($\\mathbf{V}_\\phi = V_\\phi\\angle 0^\\circ$) and enter current as $\\mathbf{I}_a = I_a\\angle\\mp\\theta$ ($-$ for lagging, $+$ for leading).",
                "Evaluate phasor $\\mathbf{E}_f = \\mathbf{V}_\\phi + \\mathbf{I}_a(R_a + j X_s)$, then compute percent voltage regulation $\\%\\text{VR} = (|E_f| - V_\\phi) / V_\\phi \\times 100\\%$."
              ],
              "variations": [
                "**Synchronous impedance from open-circuit and short-circuit characteristics (OCC & SCC):** At the same field current $I_f$, divide $Z_s = V_{\\text{oc,phase}} / I_{\\text{sc,phase}}$ (the synchronous-impedance or 'pessimistic' method, which slightly overestimates VR).",
                "**Armature reaction by power factor:** A **lagging** load demagnetizes the main field (producing large positive VR); a **unity** load cross-magnetizes; a **leading** load magnetizes the field (and can produce **negative VR**)."
              ],
              "example": "With $V_\\phi = 1{,}000\\angle 0^\\circ\\text{ V}$, $R_a = 0.50\\,\\Omega$, $X_s = 4.0\\,\\Omega$, and $\\mathbf{I}_a = 50\\angle -36.87^\\circ = 40 - j30\\text{ A}$, the impedance drop is $(40 - j30)(0.5 + j4) = 140 + j145\\text{ V}$, giving $\\mathbf{E}_f = 1{,}140 + j145 = 1{,}149.2\\angle 7.25^\\circ\\text{ V}$ and $\\%\\text{VR} = 14.92\\%$.",
              "trap": "Always perform alternator phasor calculations **per phase** ($V_\\phi = V_L / \\sqrt{3}$ in Wye)—combining line-to-line voltage $V_L$ with per-phase $X_s$ is the single most common alternator error.",
              "problem": "A Wye alternator has per-phase $V_\\phi = 1{,}000\\angle 0^\\circ\\text{ V}$, $R_a = 0.50\\,\\Omega$, $X_s = 4.0\\,\\Omega$, and supplies $I_a = 50\\text{ A}$ at $0.80$ lagging PF. Find internal EMF $|E_f|$ and percent voltage regulation.",
              "answer": "$|E_f| \\approx 1{,}149.2\\text{ V}$; $\\%\\text{VR} = 14.92\\%$.",
              "walkthrough": "We are given per-phase terminal voltage $\\mathbf{V}_\\phi = 1{,}000\\angle 0^\\circ\\text{ V}$, synchronous impedance $\\mathbf{Z}_s = 0.50 + j4.0\\,\\Omega$, and armature current $I_a = 50\\text{ A}$ at $0.80$ lagging power factor ($\\cos\\theta = 0.80$, $\\sin\\theta = 0.60$, $\\theta = 36.87^\\circ$).\nFirst, express current in rectangular form for a lagging load: $\\mathbf{I}_a = 50(0.80 - j0.60) = 40 - j30\\text{ A}$.\nSecond, multiply out the internal voltage drop $\\mathbf{I}_a \\mathbf{Z}_s = (40 - j30)(0.50 + j4.0)$ step by step: $40(0.50) + 40(j4.0) - j30(0.50) - j^2(30)(4.0) = 20 + j160 - j15 + 120 = 140 + j145\\text{ V}$ (since $-j^2 = +1$).\nThird, add to terminal voltage: $\\mathbf{E}_f = 1{,}000 + (140 + j145) = 1{,}140 + j145\\text{ V}$. Find its magnitude: $|E_f| = \\sqrt{1{,}140^2 + 145^2} = \\sqrt{1{,}299{,}600 + 21{,}025} = \\sqrt{1{,}320{,}625} \\approx 1{,}149.2\\text{ V}$ (at torque angle $\\delta = \\tan^{-1}(145/1{,}140) = 7.25^\\circ$).\nFinally, compute percent voltage regulation (VR): $\\%\\text{VR} = \\frac{1{,}149.18 - 1{,}000}{1{,}000} \\times 100\\% = 14.92\\%$."
            },
            {
              "label": "Alternator Power–Angle Equation & Pull-Out Limit",
              "eq": "P_{3\\phi} = \\frac{3 V_\\phi E_f}{X_s}\\sin\\delta = \\frac{V_L E_L}{X_s}\\sin\\delta",
              "vars": [
                [
                  "$P_{3\\phi}$",
                  "total three-phase real power delivered to the grid ($\\text{W}$ or $\\text{MW}$, neglecting small $R_a$)"
                ],
                [
                  "$V_L, E_L$",
                  "line-to-line terminal voltage and line-to-line internal EMF ($E_L = \\sqrt{3}\\,E_f$, in $\\text{V}$ or $\\text{kV}$)"
                ],
                [
                  "$X_s, \\delta$",
                  "synchronous reactance per phase ($\\Omega$) and torque (power) angle $\\delta$ between $\\mathbf{E}_f$ and $\\mathbf{V}_\\phi$"
                ]
              ],
              "steps": [
                "Use $V_L E_L / X_s \\cdot \\sin\\delta$ directly whenever line-to-line voltages are given (the factor of $3$ cancels neatly against $(\\sqrt{3})^2$). Notice that using $\\text{kV}$ for both voltages and $\\Omega$ for $X_s$ outputs power directly in megawatts ($\\text{MW}$).",
                "Find the steady-state pull-out (static stability) limit at **$\\delta = 90^\\circ$** ($\\sin 90^\\circ = 1$): $P_{\\max} = V_L E_L / X_s$.",
                "Keep grid control roles separate: the turbine **governor** (mechanical power input) sets real power $P$ and angle $\\delta$, while **DC field excitation** sets internal voltage $E_f$ and reactive power $Q$."
              ],
              "variations": [
                "**Generator versus motor sign of $\\delta$:** In a **generator**, internal EMF $\\mathbf{E}_f$ **leads** terminal voltage $\\mathbf{V}_\\phi$ ($+\\delta$); in a **motor**, $\\mathbf{E}_f$ **lags** $\\mathbf{V}_\\phi$ ($-\\delta$).",
                "**Salient-pole reluctance torque:** A salient-pole rotor adds a second $\\sin(2\\delta)$ reluctance-torque term, allowing it to keep producing modest torque even if DC field excitation drops to zero."
              ],
              "example": "A $13.8\\text{ kV}$ alternator with $E_L = 15.0\\text{ kV}$ and $X_s = 10\\,\\Omega$ per phase has pull-out power $P_{\\max} = (13.8)(15.0) / 10 = 20.70\\text{ MW}$. At $\\delta = 30^\\circ$, real output is $20.70\\sin 30^\\circ = 20.70(0.5) = 10.35\\text{ MW}$.",
              "trap": "When substituting **line-to-line** voltages ($V_L E_L / X_s$), do **not** multiply by $3$—the factor of $3$ belongs strictly with **phase** voltages ($3 V_\\phi E_f / X_s$).",
              "problem": "A $13.8\\text{ kV}$ cylindrical-rotor alternator has $E_L = 15.0\\text{ kV}$ and $X_s = 10\\,\\Omega$/phase. Find its 3-phase power output at torque angle $\\delta = 30^\\circ$ and its steady-state pull-out limit $P_{\\max}$.",
              "answer": "$P(30^\\circ) = 10.35\\text{ MW}$; $P_{\\max} = 20.70\\text{ MW}$ (at $\\delta = 90^\\circ$).",
              "walkthrough": "We are given a cylindrical-rotor alternator with line-to-line terminal voltage $V_L = 13.8\\text{ kV}$, line-to-line internal voltage $E_L = 15.0\\text{ kV}$, per-phase synchronous reactance $X_s = 10\\,\\Omega$, and torque angle $\\delta = 30^\\circ$.\nBecause both voltages are line-to-line in kilovolts, apply $P_{3\\phi} = \\frac{V_L E_L}{X_s}\\sin\\delta$ directly (no extra factor of $3$, and $\\text{kV}^2 / \\Omega = \\text{MW}$).\nFirst, calculate the steady-state pull-out limit at $\\delta = 90^\\circ$ ($\\sin 90^\\circ = 1$): $P_{\\max} = \\frac{(13.8\\text{ kV})(15.0\\text{ kV})}{10\\,\\Omega} = \\frac{207.0}{10} = 20.70\\text{ MW}$.\nNext, evaluate power at $\\delta = 30^\\circ$ using $\\sin 30^\\circ = 0.50$: $P(30^\\circ) = (20.70\\text{ MW})(0.50) = 10.35\\text{ MW}$."
            },
            {
              "label": "Parallel Alternators & Governor Speed-Droop Sharing",
              "eq": "\\begin{aligned}P_i &= s_{p,i}(f_{\\text{nl},i} - f_{\\text{sys}}) \\\\P_1 + P_2 &= P_{\\text{load}}\\end{aligned}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "real power output carried by Alternator 1 and Alternator 2 ($\\text{MW}$ or $\\text{kW}$)"
                ],
                [
                  "$s_{p,i}$",
                  "governor droop slope of unit $i$, equal to $P_{\\text{rated},i} / (f_{\\text{nl},i} - f_{\\text{fl},i})$ in $\\text{MW/Hz}$"
                ],
                [
                  "$f_{\\text{nl},i}, f_{\\text{sys}}$",
                  "no-load governor setpoint frequency of unit $i$ and the common shared grid frequency ($\\text{Hz}$)"
                ]
              ],
              "steps": [
                "Find each unit's governor droop slope $s_p = P_{\\text{rated}} / \\Delta f$ (if percent droop is given, compute $\\Delta f = (\\text{droop fraction}) \\times f_{\\text{rated}}$).",
                "Write $P_1 = s_{p1}(f_{\\text{nl}1} - f_{\\text{sys}})$ and $P_2 = s_{p2}(f_{\\text{nl}2} - f_{\\text{sys}})$—both synchronized machines always spin at the **exact same** system frequency $f_{\\text{sys}}$.",
                "Set $P_1 + P_2 = P_{\\text{load}}$, solve algebraically for $f_{\\text{sys}}$, and substitute back to get $P_1$ and $P_2$."
              ],
              "variations": [
                "**Adjusting real versus reactive power sharing:** Raising one alternator's **governor throttle** increases its **real power ($\\text{kW}$)** share; raising its **DC field excitation** shifts **lagging reactive power ($\\text{kVAR}$)** onto it without changing $\\text{kW}$.",
                "**Alternator tied to an infinite bus:** An infinite bus locks both $f_{\\text{sys}}$ and $V_t$ completely constant, so changing DC field current alters only that alternator's reactive power $Q$ and power factor."
              ],
              "example": "Two parallel alternators both set at $f_{\\text{nl}} = 61.0\\text{ Hz}$ with slopes $s_{p1} = 10\\text{ MW/Hz}$ and $s_{p2} = 5\\text{ MW/Hz}$ share $15\\text{ MW}$: combined slope is $15\\text{ MW/Hz}$, so $61.0 - f_{\\text{sys}} = 15 / 15 = 1.0\\text{ Hz}$, giving $f_{\\text{sys}} = 60.0\\text{ Hz}$, $P_1 = 10\\text{ MW}$, and $P_2 = 5\\text{ MW}$.",
              "trap": "Increasing a parallel alternator's **DC field current** never increases its megawatt share—it only shifts lagging **reactive power (kVAR)** between the paralleled generators.",
              "problem": "Two parallel alternators both have no-load frequency $61.0\\text{ Hz}$, with droop slopes $s_{p1} = 10\\text{ MW/Hz}$ and $s_{p2} = 5\\text{ MW/Hz}$, sharing a $15\\text{ MW}$ load. Find system frequency $f_{\\text{sys}}$ and each machine's kW share—and state what happens if you raise Unit 1's DC field current alone.",
              "answer": "$f_{\\text{sys}} = 60.0\\text{ Hz}$, $P_1 = 10\\text{ MW}$, $P_2 = 5\\text{ MW}$; raising Unit 1's DC field current shifts **lagging kVAR** to Unit 1 without changing its **MW** share.",
              "walkthrough": "We are given two parallel alternators sharing total load $P_{\\text{load}} = 15\\text{ MW}$, both with no-load governor setpoint $f_{\\text{nl}} = 61.0\\text{ Hz}$ and droop slopes $s_{p1} = 10\\text{ MW/Hz}$ and $s_{p2} = 5\\text{ MW/Hz}$.\nWrite total load as the sum of both governor equations at the single shared system frequency $f_{\\text{sys}}$: $P_1 + P_2 = s_{p1}(61.0 - f_{\\text{sys}}) + s_{p2}(61.0 - f_{\\text{sys}}) = (10 + 5)(61.0 - f_{\\text{sys}}) = 15\\text{ MW}$.\nSimplify: $15(61.0 - f_{\\text{sys}}) = 15$, which gives $61.0 - f_{\\text{sys}} = 1.0\\text{ Hz}$, so $f_{\\text{sys}} = 61.0 - 1.0 = 60.0\\text{ Hz}$.\nSubstitute $f_{\\text{sys}} = 60.0\\text{ Hz}$ back into each machine's droop line: $P_1 = 10(61.0 - 60.0) = 10.0\\text{ MW}$ ($10{,}000\\text{ kW}$) and $P_2 = 5(61.0 - 60.0) = 5.0\\text{ MW}$ ($5{,}000\\text{ kW}$).\nFinally, if you raise Unit 1's **DC field current** without touching its prime-mover governor, its real power stays fixed at $10\\text{ MW}$ while Unit 1 picks up more **lagging reactive power (kVAR)** (reducing Unit 2's kVAR share)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Synchronous Motors, V-Curves & Plant Power Factor Correction",
          "body": "A synchronous motor runs at exact, unchanging synchronous speed $N_s$ from no load up to pull-out—and by turning up its DC field current, it behaves like a rotating capacitor bank that improves an industrial plant's overall power factor.",
          "formulas": [
            {
              "label": "Synchronous Motor Phasor Equation & Excitation Modes",
              "eq": "\\begin{aligned}\\mathbf{V}_\\phi &= \\mathbf{E}_f + \\mathbf{I}_a(R_a + j X_s) \\\\\\mathbf{E}_f &= \\mathbf{V}_\\phi - \\mathbf{I}_a(R_a + j X_s)\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{V}_\\phi$",
                  "applied stator terminal phase voltage ($V_\\phi\\angle 0^\\circ$, in $\\text{V}$)"
                ],
                [
                  "$\\mathbf{E}_f$",
                  "internal back excitation electromotive force per phase, controlled directly by DC rotor field current $I_f$ ($\\text{V}$)"
                ],
                [
                  "$\\mathbf{I}_a$",
                  "armature phase current: $I_a\\angle -\\theta$ when under-excited (lagging PF) and $I_a\\angle +\\theta$ when over-excited (leading PF)"
                ]
              ],
              "steps": [
                "Use the **minus** sign for a synchronous motor: $\\mathbf{E}_f = \\mathbf{V}_\\phi - \\mathbf{I}_a(R_a + j X_s)$ (opposite to an alternator's plus sign).",
                "Evaluate $|E_f|$ and torque angle $\\delta$, which is negative because internal $\\mathbf{E}_f$ lags terminal voltage $\\mathbf{V}_\\phi$ in a motor.",
                "Identify excitation mode cleanly: **under-excited** ($E_f \\cos\\delta < V_\\phi$) gives **lagging PF**; **normal excitation** gives **unity PF** (minimum $I_a$ at the bottom of the V-curve); **over-excited** ($E_f \\cos\\delta > V_\\phi$) gives **leading PF**."
              ],
              "variations": [
                "**V-Curve:** Plotting armature current $I_a$ versus DC field current $I_f$ at constant shaft load traces a 'V' whose lowest point is always **unity power factor ($\\text{PF} = 1.0$)**.",
                "**Inverted V-Curve:** Plotting power factor versus $I_f$ peaks at $1.0$ at normal excitation, with lagging power factor to the left and leading power factor to the right."
              ],
              "example": "A synchronous motor with $V_\\phi = 400\\angle 0^\\circ\\text{ V}$ and $X_s = 3\\,\\Omega$ ($R_a = 0$) drawing $\\mathbf{I}_a = 20\\angle +36.87^\\circ = 16 + j12\\text{ A}$ has $j \\mathbf{I}_a X_s = -36 + j48\\text{ V}$, giving $\\mathbf{E}_f = 400 - (-36 + j48) = 436 - j48 = 438.6\\angle -6.28^\\circ\\text{ V}$ (over-excited).",
              "trap": "Keep generator and motor excitation rules strictly separate: an **over-excited synchronous MOTOR** draws **leading** current (acting like a capacitor), whereas an **over-excited ALTERNATOR** supplies **lagging** current to inductive loads.",
              "problem": "A synchronous motor ($V_\\phi = 400\\angle 0^\\circ\\text{ V}$, $X_s = 3\\,\\Omega$, $R_a \\approx 0$) draws $20\\text{ A}$ at $0.80$ leading PF. Compute $\\mathbf{E}_f$, and describe how shaft speed $N$, power angle $|\\delta|$, power factor, and armature current $I_a$ respond as DC field current $I_f$ increases from under-excited to over-excited at constant shaft load.",
              "answer": "$\\mathbf{E}_f = 438.6\\angle -6.3^\\circ\\text{ V}$ (over-excited). As $I_f$ increases at fixed load: speed stays **locked at $N_s$**, $E_f$ rises so $|\\delta|$ **decreases** ($E_f\\sin\\delta$ constant), PF moves from **lagging $\\to$ unity $\\to$ leading**, and $I_a$ traces a **V-curve** (minimum at unity PF).",
              "walkthrough": "We are given a synchronous motor with $\\mathbf{V}_\\phi = 400\\angle 0^\\circ\\text{ V}$, $X_s = 3.0\\,\\Omega$ ($R_a \\approx 0$), and current $I_a = 20\\text{ A}$ at $0.80$ **leading** power factor ($\\cos\\theta = 0.80$, $\\sin\\theta = 0.60$, angle $+36.87^\\circ$).\nFirst, write armature current in rectangular form: $\\mathbf{I}_a = 20(0.80 + j0.60) = 16 + j12\\text{ A}$.\nSecond, compute the synchronous-reactance drop $j \\mathbf{I}_a X_s = (16 + j12)(j3) = j48 + 36 j^2 = -36 + j48\\text{ V}$ (because $j^2 = -1$).\nThird, subtract this drop from $\\mathbf{V}_\\phi$: $\\mathbf{E}_f = 400 - (-36 + j48) = 400 + 36 - j48 = 436 - j48\\text{ V}$. Find magnitude and angle: $|E_f| = \\sqrt{436^2 + (-48)^2} = \\sqrt{190{,}096 + 2{,}304} = \\sqrt{192{,}400} \\approx 438.6\\text{ V}$ and $\\delta = \\tan^{-1}(-48 / 436) \\approx -6.28^\\circ$ (about $-6.3^\\circ$). Because $|E_f| > V_\\phi$, the motor is **over-excited**.\nNow trace what happens as DC field current $I_f$ is swept upward at constant mechanical load: shaft speed remains **strictly locked at $N_s$**; increasing $I_f$ increases $E_f$, so to keep constant power $P \\propto E_f \\sin|\\delta|$ fixed, power angle $|\\delta|$ **decreases**; power factor shifts smoothly from **lagging through unity to leading**; and armature current $I_a$ drops down to its **minimum at unity power factor** before rising again (tracing the classic **V-curve**)."
            },
            {
              "label": "Synchronous Motor Sizing for Factory PF Correction",
              "eq": "\\begin{aligned}Q_{\\text{sync}} &= P_{\\text{old}}\\tan\\theta_1 - (P_{\\text{old}} + P_{\\text{sync}})\\tan\\theta_2 \\\\S_{\\text{sync}} &= \\sqrt{P_{\\text{sync}}^2 + Q_{\\text{sync}}^2} \\\\\\text{PF}_{\\text{sync}} &= \\frac{P_{\\text{sync}}}{S_{\\text{sync}}}\\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{old}}, \\theta_1$",
                  "existing inductive plant real power ($\\text{kW}$) and original phase angle $\\cos^{-1}(\\text{PF}_1)$"
                ],
                [
                  "$P_{\\text{sync}}$",
                  "electrical real input power drawn by the added synchronous motor ($P_{\\text{sh}} / \\eta_{\\text{sync}}$ in $\\text{kW}$; $0$ for an unloaded synchronous condenser)"
                ],
                [
                  "$Q_{\\text{sync}}, S_{\\text{sync}}$",
                  "leading reactive power ($\\text{kVAR}$) the synchronous motor must supply and its required apparent-power rating ($\\text{kVA}$)"
                ]
              ],
              "steps": [
                "Compute the factory's existing lagging reactive power: $Q_{\\text{old}} = P_{\\text{old}} \\tan\\theta_1$.",
                "Add the synchronous motor's electrical input power $P_{\\text{sync}} = (\\text{hp} \\times 0.746) / \\eta$ to get the new total plant real power $P_{\\text{new}} = P_{\\text{old}} + P_{\\text{sync}}$.",
                "Compute target plant reactive power $Q_{\\text{new}} = P_{\\text{new}} \\tan\\theta_2$, subtract to get leading reactive power $Q_{\\text{sync}} = Q_{\\text{old}} - Q_{\\text{new}}$, and finally compute $S_{\\text{sync}} = \\sqrt{P_{\\text{sync}}^2 + Q_{\\text{sync}}^2}$ and leading $\\text{PF}_{\\text{sync}} = P_{\\text{sync}} / S_{\\text{sync}}$."
              ],
              "variations": [
                "**Synchronous condenser (zero shaft load):** Set $P_{\\text{sync}} \\approx 0$, so the machine behaves like an adjustable capacitor bank with $S_{\\text{sync}} = Q_{\\text{sync}} = P_{\\text{old}}(\\tan\\theta_1 - \\tan\\theta_2)$.",
                "**Replacing an existing induction motor:** Subtract the removed induction motor's $P$ and $Q$ from the factory load before adding the new synchronous motor."
              ],
              "example": "A factory draws $80\\text{ kW}$ at $0.60$ lagging ($Q_{\\text{old}} = 106.67\\text{ kVAR}$). Adding a $40\\text{ kW}$-input synchronous motor to bring the $120\\text{ kW}$ total to $0.90$ lagging ($Q_{\\text{new}} = 58.12\\text{ kVAR}$) requires $Q_{\\text{sync}} = 48.55\\text{ kVAR}$ leading, $S_{\\text{sync}} = 62.90\\text{ kVA}$, and $\\text{PF}_{\\text{sync}} = 0.636$ leading.",
              "trap": "Whenever a problem quotes a synchronous motor's shaft **horsepower**, convert to kilowatts ($\\times 0.746$) and divide by motor **efficiency $\\eta$** to obtain electrical input $P_{\\text{sync}}$ before adding it to $P_{\\text{old}}$.",
              "problem": "A plant draws $80\\text{ kW}$ at $0.60$ lagging PF. A synchronous motor taking $40\\text{ kW}$ electrical input is added to raise overall plant PF to $0.90$ lagging. Find the leading kVAR, kVA rating, and operating PF required of the synchronous motor.",
              "answer": "$Q_{\\text{sync}} = 48.55\\text{ kVAR}$ leading, $S_{\\text{sync}} = 62.90\\text{ kVA}$, $\\text{PF}_{\\text{sync}} = 0.636$ leading.",
              "walkthrough": "We are given existing plant load $P_{\\text{old}} = 80\\text{ kW}$ at $\\text{PF}_1 = 0.60$ lagging, an added synchronous motor taking electrical input $P_{\\text{sync}} = 40\\text{ kW}$, and a desired overall plant power factor of $\\text{PF}_2 = 0.90$ lagging.\nFirst, compute original lagging reactive power: $\\theta_1 = \\cos^{-1}(0.60) = 53.13^\\circ$ ($\\tan\\theta_1 = 4/3 \\approx 1.3333$), giving $Q_{\\text{old}} = 80(1.3333) = 106.67\\text{ kVAR}$.\nSecond, add the synchronous motor's real power to find total new plant real power: $P_{\\text{new}} = 80 + 40 = 120\\text{ kW}$. With target angle $\\theta_2 = \\cos^{-1}(0.90) = 25.84^\\circ$ ($\\tan\\theta_2 \\approx 0.48432$), allowed plant reactive power is $Q_{\\text{new}} = 120(0.48432) = 58.12\\text{ kVAR}$.\nThird, subtract to find the leading reactive power the synchronous motor must supply: $Q_{\\text{sync}} = 106.667 - 58.119 = 48.548\\text{ kVAR} \\approx 48.55\\text{ kVAR}$ leading.\nFinally, combine $P_{\\text{sync}}$ and $Q_{\\text{sync}}$ via Pythagoras: $S_{\\text{sync}} = \\sqrt{40^2 + 48.548^2} = \\sqrt{1{,}600 + 2{,}356.9} = \\sqrt{3{,}956.9} \\approx 62.90\\text{ kVA}$, giving operating power factor $\\text{PF}_{\\text{sync}} = \\frac{40}{62.904} \\approx 0.636$ leading."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Alternator Rotor Construction & Stationary-Armature Advantages",
          "headers": [
            "Feature",
            "Cylindrical (Non-Salient) Rotor",
            "Salient-Pole Rotor"
          ],
          "rows": [
            [
              "**Physical Shape & Air Gap**",
              "Long, slim steel cylinder with field windings tucked in slots; **uniform** air gap",
              "Large diameter, short axial length, projecting poles; **non-uniform** air gap (adds $\\sin 2\\delta$ reluctance torque)"
            ],
            [
              "**Pole Count & Prime Mover**",
              "**$2$ or $4$ poles**; high-speed **steam or gas turbo-alternators** ($1{,}800$–$3{,}600\\text{ rpm}$ at $60\\text{ Hz}$)",
              "**Many poles** ($6$–$60+$); low-speed **hydraulic (hydro) turbines** and diesel engines"
            ],
            [
              "**Mechanical Noise & Balance**",
              "Quiet, low windage loss, high centrifugal strength for high rpm",
              "Higher windage noise; unsuitable for $3{,}600\\text{ rpm}$ steam turbines"
            ],
            [
              "**Why Both Spin the DC Field (Stationary HV Armature)**",
              "High-voltage ($13.8$–$24\\text{ kV}$) stator windings sit stationary for solid insulation, bolted busbars, and direct liquid/hydrogen cooling",
              "Rotating DC field carries only $1\\%$–$2\\%$ of rated power through **two small slip rings** or a brushless exciter (no HV brushes)"
            ]
          ],
          "vars": [
            [
              "$N_s = 120f/P$",
              "exact locked relationship between pole count $P$, grid frequency $f$ ($\\text{Hz}$), and synchronous shaft speed $N_s$ ($\\text{rpm}$)"
            ],
            [
              "$\\text{Brushless exciter}$",
              "shaft-mounted AC exciter plus rotating diode rectifier eliminating slip rings and carbon brushes altogether"
            ]
          ],
          "note": "Always match high speed to slim **cylindrical** rotors (few poles) and low speed to wide **salient-pole** rotors (many poles).",
          "problem": "On a $60\\text{ Hz}$ grid, a steam-turbine turbo-alternator spins at $3{,}600\\text{ rpm}$ while a hydro-turbine alternator spins at $180\\text{ rpm}$. Calculate each machine's pole count $P$, choose its rotor type, and give two engineering advantages of placing the HV armature stationary on the stator.",
          "answer": "Steam turbine: **$2$ poles**, **cylindrical (non-salient)** rotor. Hydro turbine: **$40$ poles**, **salient-pole** rotor. Stationary HV armature allows **solid high-voltage insulation & direct cooling** while feeding the spinning DC field with only **low-power slip rings / brushless exciter**.",
          "walkthrough": "Rearrange the synchronous-speed formula $N_s = 120 f / P$ to solve for pole count: $P = 120 f / N_s$ with $f = 60\\text{ Hz}$ ($120 \\times 60 = 7{,}200$).\nFirst, for the **$3{,}600\\text{ rpm}$ steam turbo-alternator**: $P = \\frac{7{,}200}{3{,}600} = \\mathbf{2\\text{ poles}}$. Because $3{,}600\\text{ rpm}$ creates massive centrifugal forces and windage drag, engineers use a long, slim **cylindrical (non-salient) rotor** with a uniform air gap.\nSecond, for the **$180\\text{ rpm}$ hydro-turbine alternator**: $P = \\frac{7{,}200}{180} = \\mathbf{40\\text{ poles}}$. Fitting $40$ distinct magnetic poles requires a wide-diameter, short-length **salient-pole rotor**.\nIn both layouts, placing the high-voltage (HV) three-phase armature stationary on the stator avoids sliding high-voltage brushes, enables sturdy bolted busbars and direct water/hydrogen cooling, and lets the rotor carry only low-voltage direct current (DC) excitation ($1\\%$–$2\\%$ of rated power) via two tiny slip rings or a brushless exciter."
        },
        {
          "type": "table",
          "caption": "Indirect Alternator Voltage-Regulation Methods: EMF vs. MMF vs. Potier (ZPF)",
          "headers": [
            "Method Name",
            "Board Nickname",
            "Tests Required",
            "How Leakage ($X_l$) & Armature Reaction Are Treated"
          ],
          "rows": [
            [
              "**EMF (Synchronous Impedance)**",
              "**Pessimistic** (overestimates $\\%\\text{VR}$)",
              "OCC + SCC + $R_a$",
              "Lumps armature reaction into a large constant linear reactance $X_s$, ignoring magnetic saturation—gives a **high** $\\%\\text{VR}$."
            ],
            [
              "**MMF (Ampere-Turn)**",
              "**Optimistic** (underestimates $\\%\\text{VR}$)",
              "OCC + SCC + $R_a$",
              "Converts leakage reactance drop into a fictitious ampere-turn shift on the saturation curve—gives a **low** $\\%\\text{VR}$."
            ],
            [
              "**Potier Triangle (Zero-Power-Factor, ZPF)**",
              "**Most Accurate**",
              "OCC + **ZPF curve** ($\\cos\\theta \\approx 0$ lag) + $R_a$",
              "**Separates** true leakage reactance $X_l$ from demagnetizing armature-reaction ampere-turns $AT_{ar}$—closest to actual load test."
            ]
          ],
          "vars": [
            [
              "$\\text{OCC, SCC}$",
              "Open-Circuit Characteristic (no-load $V_{\\text{oc}}$ vs. field current $I_f$) and Short-Circuit Characteristic ($I_{\\text{sc}}$ vs. $I_f$)"
            ],
            [
              "$\\text{ZPF}$",
              "**Zero-Power-Factor** curve plotting terminal voltage versus $I_f$ at full rated current and nearly zero lagging power factor (pure inductive load)"
            ],
            [
              "$\\text{EMF / MMF}$",
              "electromotive force (EMF) method versus magnetomotive force (MMF) method"
            ]
          ],
          "note": "Order the three indirect estimates from **lowest to highest** percent voltage regulation at lagging power factor: **MMF (optimistic) $<$ Potier/ZPF (actual / most accurate) $<$ EMF (pessimistic)**.",
          "problem": "For a large lagging-PF alternator that cannot be full-load tested on a factory floor, three indirect tests predict voltage regulations of **$11.2\\%$**, **$14.5\\%$**, and **$18.8\\%$**. Match each value to the EMF, MMF, and Potier (ZPF) methods, and explain why the Potier method ranks most accurate.",
          "answer": "MMF (optimistic): **$11.2\\%$**; Potier Triangle / ZPF (most accurate): **$14.5\\%$**; EMF / Synchronous Impedance (pessimistic): **$18.8\\%$**.",
          "walkthrough": "Rank the three indirect voltage-regulation methods from lowest (optimistic) to highest (pessimistic) estimate for a lagging power-factor load.\nFirst, the **MMF (Ampere-Turn)** method is known as the **optimistic** method because replacing leakage reactance drop with an extra magnetomotive force on the saturated Open-Circuit Characteristic (OCC) curve understates the true voltage rise—matching the lowest value, **$11.2\\%$**.\nSecond, the **EMF (Synchronous Impedance)** method is known as the **pessimistic** method because it lumps armature reaction and leakage into one unsaturated reactance $X_s$ larger than actual full-load reactance, overstating voltage rise—matching the highest value, **$18.8\\%$**.\nThird, the **Potier Triangle (Zero-Power-Factor, ZPF)** method combines the OCC and ZPF curves to **separate true leakage reactance $X_l$ from armature-reaction demagnetizing ampere-turns $AT_{ar}$**. That separation makes it the **most accurate** indirect method, matching the true middle value of **$14.5\\%$**."
        },
        {
          "type": "concept",
          "title": "Synchronous Motor Tiebreakers: Non-Self-Starting, Damper Windings & Synchronous Condenser",
          "body": "Three short exam facts link synchronous-motor physics to real substation equipment: why a pure synchronous rotor cannot start by itself, how **damper (amortisseur) windings** both start it and steady it against oscillations, and how running it unloaded while over-excited turns it into an adjustable **synchronous condenser**.",
          "formulas": [
            {
              "label": "Synchronous Condenser Sizing (Unloaded Over-Excited Motor, $P_{\\text{sync}} \\approx 0$)",
              "eq": "Q_{\\text{cond}} = P_{\\text{plant}}(\\tan\\theta_1 - \\tan\\theta_2), \\quad S_{\\text{cond}} \\approx Q_{\\text{cond}}",
              "vars": [
                [
                  "$Q_{\\text{cond}}$",
                  "leading reactive power supplied by the over-excited synchronous condenser to cancel lagging plant demand ($\\text{kVAR}$)"
                ],
                [
                  "$P_{\\text{plant}}$",
                  "existing factory or substation real power load ($\\text{kW}$)"
                ],
                [
                  "$\\theta_1, \\theta_2$",
                  "original lagging angle $\\cos^{-1}(\\text{PF}_1)$ and target lagging angle $\\cos^{-1}(\\text{PF}_2)$"
                ],
                [
                  "$S_{\\text{cond}}$",
                  "apparent-power rating of the synchronous condenser ($\\text{kVA}$); neglects small no-load mechanical/electrical losses"
                ]
              ],
              "steps": [
                "First recall the two non-calculation tiebreakers: (1) a pure synchronous motor is **not self-starting** because at standstill ($N = 0$), the $60\\text{ Hz}$ rotating stator field sweeps North and South past each fixed rotor pole 60 times a second, giving **zero average torque**; (2) copper bars called **damper (amortisseur) windings** embedded in the pole faces **start the motor like a squirrel-cage induction motor** and **suppress hunting** (oscillations around synchronous speed after sudden load changes).",
                "For an ideal unloaded synchronous condenser ($P_{\\text{sync}} \\approx 0$), compute $\\tan\\theta_1$ and $\\tan\\theta_2$ from the original and target power factors.",
                "Evaluate $Q_{\\text{cond}} = P_{\\text{plant}}(\\tan\\theta_1 - \\tan\\theta_2)$ to find the required leading $\\text{kVAR}$ (and approximate $\\text{kVA}$ rating)."
              ],
              "variations": [
                "**Over-excited vs. under-excited condenser:** Over-exciting the DC field injects **leading** reactive power (raising substation voltage during heavy load), whereas under-exciting absorbs **lagging** reactive power (pulling voltage down during light load).",
                "**Why utilities still deploy synchronous condensers:** Unlike static capacitor banks (which switch in discrete steps), a synchronous condenser delivers **smooth, continuously adjustable** reactive power and adds spinning inertia to stabilize grid frequency."
              ],
              "example": "A factory draws $600\\text{ kW}$ at $0.60$ lagging ($\\tan\\theta_1 = 4/3 \\approx 1.3333$, $Q_{\\text{old}} = 800\\text{ kVAR}$). Correcting to $0.90$ lagging ($\\tan\\theta_2 \\approx 0.4843$, $Q_{\\text{new}} = 290.6\\text{ kVAR}$) with an ideal unloaded synchronous condenser requires $Q_{\\text{cond}} = 800 - 290.6 = 509.4\\text{ kVAR}$ leading.",
              "trap": "Do not confuse an **over-excited synchronous motor / condenser** (acts like a **capacitor**, supplying leading VARs) with an **under-excited** one (acts like an **inductor**, absorbing lagging VARs).",
              "problem": "A plant draws $600\\text{ kW}$ at $0.60$ lagging PF. An ideal unloaded, over-excited synchronous condenser ($P_{\\text{sync}} \\approx 0$) is installed to raise plant PF to $0.90$ lagging. Find its required leading kVAR rating—and explain (a) why a pure synchronous motor is not self-starting, and (b) the two jobs of damper (amortisseur) windings.",
              "answer": "$Q_{\\text{cond}} \\approx \\mathbf{509.4\\text{ kVAR}}$ leading. (a) At standstill, the rotating stator field alternates past each rotor pole, giving **zero average torque**. (b) Damper windings provide **(1) induction starting torque** and **(2) anti-hunting oscillation damping**.",
              "walkthrough": "Start by computing the synchronous condenser's required leading reactive power using $P_{\\text{plant}} = 600\\text{ kW}$, $\\text{PF}_1 = 0.60$ lagging, and $\\text{PF}_2 = 0.90$ lagging.\nFirst, find both power-factor angles and tangents: $\\theta_1 = \\cos^{-1}(0.60) \\approx 53.13^\\circ$ giving $\\tan\\theta_1 = 4/3 \\approx 1.3333$, and $\\theta_2 = \\cos^{-1}(0.90) \\approx 25.84^\\circ$ giving $\\tan\\theta_2 \\approx 0.4843$.\nSecond, find original and target lagging reactive powers: $Q_{\\text{old}} = 600(1.3333) = 800.0\\text{ kVAR}$ and $Q_{\\text{new}} = 600(0.48432) \\approx 290.59\\text{ kVAR}$.\nThird, subtract to size the ideal unloaded synchronous condenser: $Q_{\\text{cond}} = 800.0 - 290.59 \\approx \\mathbf{509.4\\text{ kVAR}}$ leading (about $509.4\\text{ kVA}$).\nFor the two tiebreakers: a pure synchronous motor is **non-self-starting** because at $N = 0$, the fast $60\\text{ Hz}$ stator field pulls each fixed rotor pole alternately forward and backward every half-cycle, netting zero starting torque. Embedding shorted copper **damper (amortisseur) windings** in the pole faces fixes both issues—generating **induction torque to spin up near $N_s$** before DC field pull-in, and **damping out hunting** oscillations whenever shaft load changes suddenly."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Hardware Rules & Machine Exam Traps",
      "lead": "Half of all electrical-machines board questions test real-world physical behavior—generator build-up failure, motor runaway hazards, armature reaction fixes, transformer tests, and damper windings. Master all 15 deep cuts below.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "15 High-Yield DC Machine, Transformer & AC Machinery Deep Cuts",
          "items": [
            {
              "term": "Four Classic Causes of DC Shunt Generator Build-Up Failure",
              "tag": "DC Generators",
              "meaning": "A self-excited direct current (DC) shunt generator relies on tiny leftover **residual magnetism** in its field poles to bootstrap voltage. It will **fail to build up voltage** if any of four faults occur: (1) **loss of residual magnetism** (fixed by briefly flashing the field with a DC battery), (2) **reversed shunt-field connections or reversed rotation** (causing field current to wipe out residual flux instead of aiding it), (3) **field circuit resistance higher than critical resistance** ($R_f > R_{\\text{crit}}$), or (4) **shaft speed below critical speed** (or an open field wire / poor brush contact).",
              "application": "Plant technicians troubleshooting an unresponsive backup DC generator verify residual terminal voltage first, check the field rheostat resistance with an ohmmeter, and briefly flash the field poles with a $12\\text{ V}$ battery if needed.",
              "twist": "Watch the negative exam question twist ('Which is **NOT** a cause of failure to build up?'): **wrong direction of rotation** definitely causes failure because it opposes residual flux, whereas having a **small field resistance** ($R_f < R_{\\text{crit}}$) actually strengthens field current and **helps** voltage build up.",
              "problem": "List the four standard reasons a self-excited DC shunt generator fails to build up voltage—and explain why a shunt field resistance smaller than $R_{\\text{crit}}$ is NOT a cause of failure.",
              "answer": "(1) No residual magnetism, (2) reversed field polarity or reversed rotation opposing residual flux, (3) field resistance above critical ($R_f > R_{\\text{crit}}$), or (4) speed below critical speed. A smaller $R_f < R_{\\text{crit}}$ strengthens field current and aids voltage build-up."
            },
            {
              "term": "Runaway Speed Hazard: Open Shunt Field & Unloaded Series Motor",
              "tag": "DC Motors",
              "meaning": "Because direct current (DC) motor speed follows **$N \\propto (V_t - I_a R_a) / \\Phi$**, magnetic flux $\\Phi$ sits directly in the **denominator**. If a running **shunt motor** loses its shunt field (open field wire) or a **series motor** runs at **no load** ($I_a \\to 0$, collapsing $\\Phi \\to 0$), flux falls toward tiny residual magnetism and speed accelerates violently (**runaway**) until centrifugal force tears the armature apart.",
              "application": "Heavy DC series motors driving cranes, hoists, and railcars are **always directly coupled or geared** to their load—never belt-driven, because a snapped belt would instantly unload and destroy the motor. Shunt-motor starters include a **no-field release coil** to trip power immediately if field current drops out.",
              "twist": "Know both halves of this classic question pair: 'Which DC motor must never be started unloaded?' is the **series motor**, and 'What happens if a lightly loaded shunt motor's field opens?' is **dangerous overspeed runaway**.",
              "problem": "Which DC motor must never be started unloaded, and what happens if a lightly loaded DC shunt motor loses its field circuit?",
              "answer": "A **DC series motor** must never run at no load ($I_a \\to 0$ collapses flux $\\Phi \\to 0$); an open shunt field similarly collapses $\\Phi$ toward residual magnetism, causing **dangerous overspeed runaway** ($N \\propto E_b / \\Phi$)."
            },
            {
              "term": "Armature Reaction Fixes: Interpoles vs. Compensating Windings",
              "tag": "DC Machines",
              "meaning": "Armature current produces its own cross-axis magnetic field (**armature reaction**) that distorts main-pole flux and sparks heavily at the brushes. **Interpoles (commutating poles)** are small narrow poles wired **in series with the armature** midway between main poles to neutralize reactance voltage for sparkless commutation, while **compensating windings** are copper bars embedded in the main pole faces (also **in series with the armature**) to cancel flux distortion under severe, sudden load swings.",
              "application": "Wiring both interpoles and compensating windings in series with the armature guarantees they carry full armature current $I_a$, so their canceling field automatically tracks every load surge in steel rolling mills and elevator drives.",
              "twist": "Memorize the exact interpole polarity rule: moving in the direction of rotation, an interpole shares the **same polarity as the next main pole ahead** in a **generator**, and the **same polarity as the previous main pole behind** in a **motor**.",
              "problem": "How are interpoles and compensating windings wired relative to a DC machine's armature, and what is the interpole polarity rule in a generator versus a motor?",
              "answer": "Both are wired **in series with the armature** so canceling flux automatically tracks $I_a$. Moving with rotation, an interpole matches the **next main pole ahead** in a **generator**, and the **previous main pole behind** in a **motor**."
            },
            {
              "term": "Lap vs. Wave Armature Windings & Equalizer Rings",
              "tag": "DC Machines",
              "meaning": "A **lap winding** creates $a = m P$ parallel paths (equal to the number of poles for simplex) and uses as many brush sets as poles, making it ideal for **high-current, low-voltage** machines. A **wave winding** creates $a = 2 m$ parallel paths (always $2$ for simplex regardless of pole count) and needs only $2$ brush sets, making it ideal for **high-voltage, low-current** machines.",
              "application": "Small air-gap irregularities between poles can cause circulating currents across parallel **lap** paths, so large lap armatures install copper **equalizer rings** linking points of equal potential. By contrast, **wave** windings naturally pass under every pole equally and use **dummy coils** solely for mechanical rotor balance.",
              "twist": "Use this clean memory pairing: **Lap** equals **large amperes** ($a = mP$) and uses **equalizer rings**; **Wave** suits **high voltage** ($a = 2m$) and uses **dummy coils** for mechanical balance.",
              "problem": "Compare lap and wave armature windings in terms of parallel paths, voltage/current suitability, and whether they use equalizer rings or dummy coils.",
              "answer": "**Lap** ($a = mP$) suits **high current and low voltage** and uses **equalizer rings**; **Wave** ($a = 2m$) suits **high voltage and low current** and uses **dummy coils** for mechanical balance."
            },
            {
              "term": "Why Connecting DC to a Transformer Primary Burns It Out",
              "tag": "Transformers",
              "meaning": "Under normal alternating current (AC), changing core flux induces an opposing primary back electromotive force ($E_1 = 4.44 f N_1 \\Phi_m$) nearly equal to supply voltage, keeping no-load current tiny. Under **steady direct current (DC, $f = 0$)**, core flux stops changing ($d\\Phi/dt = 0$), so **both induced back EMF and secondary output voltage drop to zero**. With no back EMF opposing the source, only the tiny copper resistance $R_1$ limits current, drawing destructive short-circuit current that burns out the primary winding.",
              "application": "Because standard iron-core transformers cannot step steady DC voltage up or down, Westinghouse and Tesla's AC power grid prevailed over Edison's DC system for long-distance transmission.",
              "twist": "A brief voltage spike appears on the secondary **only** during the instant the DC switch closes or opens—once DC reaches steady state, secondary voltage is **zero** and the primary **overheats and burns**.",
              "problem": "What happens to secondary voltage and primary current if steady DC is applied to an iron-core power transformer primary?",
              "answer": "Steady direct current gives $d\\Phi/dt = 0$, so **secondary voltage is zero** and **primary back EMF vanishes**—only tiny winding resistance $R_1$ limits current, causing massive current that overheats and burns out the primary."
            },
            {
              "term": "Why OC Test Uses the LV Side and SC Test Uses the HV Side",
              "tag": "Transformers",
              "meaning": "Engineers choose which transformer side to instrument strictly for **safety and convenient meter ranges**. The **open-circuit (OC) test** requires **full rated voltage** (at tiny no-load current), so running it on the **low-voltage (LV) side** uses a safe, accessible shop supply. The **short-circuit (SC) test** requires **full rated current** (at only about $5\\%$ of rated voltage), so running it on the **high-voltage (HV) side** keeps current small enough for ordinary lab ammeters and wattmeters.",
              "application": "For a $13{,}800 / 240\\text{ V}$, $50\\text{ kVA}$ distribution transformer, running the OC test on the $240\\text{ V}$ side avoids a hazardous $13.8\\text{ kV}$ lab setup, while running the SC test on the HV side needs only $3.62\\text{ A}$ instead of $208\\text{ A}$.",
              "twist": "Although the two tests sit on opposite windings, **core loss $P_c$** and **full-load copper loss $P_{\\text{cu,fl}}$** are measured in watts and have the **exact same value** regardless of which side is tested.",
              "problem": "Why is the transformer Open-Circuit (OC) test normally performed on the LV side while the Short-Circuit (SC) test is performed on the HV side?",
              "answer": "The open-circuit (OC) test requires full rated voltage (far safer on the low-voltage, LV, side), while the short-circuit (SC) test requires full rated current (much smaller, easier-to-measure current on the high-voltage, HV, side). Watts of core loss and copper loss are identical from either side."
            },
            {
              "term": "Negative Voltage Regulation Means Leading Power Factor",
              "tag": "Transformers & Alternators",
              "meaning": "Normally, terminal voltage drops as load increases, producing positive voltage regulation. However, when a **capacitive (leading power factor)** load draws leading current through a transformer's leakage reactance $X_{\\text{eq}}$ or an alternator's synchronous reactance $X_s$, the reactive voltage drop rotates into phase with terminal voltage—boosting **full-load voltage above no-load voltage** (**negative voltage regulation**).",
              "application": "Long, lightly loaded high-voltage transmission lines act like giant shunt capacitors, causing receiving-end substation voltage to climb above sending-end voltage (the Ferranti effect) unless shunt reactors absorb excess leading VARs.",
              "twist": "Whenever a board question asks what load condition can produce **zero or negative voltage regulation** in a transformer or synchronous generator, the only physically possible answer is a **leading (capacitive) power factor**.",
              "problem": "Under what load power factor can a transformer or synchronous generator exhibit zero or negative voltage regulation (full-load terminal voltage higher than no-load voltage)?",
              "answer": "Exclusively under a **leading (capacitive) power factor**, where leading current flowing through inductive reactance boosts terminal voltage above no-load voltage."
            },
            {
              "term": "Why a 3-Phase Induction Motor Can NEVER Reach Synchronous Speed",
              "tag": "Induction Motors",
              "meaning": "An induction motor receives its rotor current solely from **relative motion (slip)** between the rotating stator magnetic field ($N_s$) and the rotor bars ($N_r$). If the rotor ever caught up to exact synchronous speed ($N_r = N_s$, so $s = 0$), rotor bars would stop cutting magnetic flux lines, induced rotor voltage and current would drop to **exact zero**, and developed torque would disappear—immediately letting friction slow the rotor back below $N_s$.",
              "application": "Even completely unloaded, a $4$-pole, $60\\text{ Hz}$ induction motor spins around $1{,}795\\text{–}1{,}798\\text{ rpm}$ (slip of $0.1\\text{–}0.3\\%$), never exact $1{,}800\\text{ rpm}$. If an external drive forces it **above $N_s$** ($s < 0$), it switches into an **induction generator** feeding real power back to the grid.",
              "twist": "Keep all three slip ranges clear: **$0 < s \\le 1$** is motoring, **$s < 0$** ($N_r > N_s$) is induction generating, and **$s > 1$** (rotor rotating backward against the field) is plugging/braking.",
              "problem": "Why can a 3-phase induction motor never spin at exact synchronous speed $N_s$ under motoring operation?",
              "answer": "At $N_r = N_s$ ($s = 0$), relative motion between the stator magnetic field and the rotor bars vanishes, so induced rotor EMF, rotor current, and electromagnetic torque all drop to **zero**."
            },
            {
              "term": "Squirrel-Cage vs. Wound-Rotor (Slip-Ring) Induction Motors",
              "tag": "Induction Motors",
              "meaning": "**Squirrel-cage** rotors consist of permanently shorted aluminum or copper bars cast into the iron core—rugged, inexpensive, brushless, fixed rotor resistance, and modest starting torque. **Wound-rotor (slip-ring)** motors connect three-phase rotor coils out through **three slip rings** to an external **three-phase starting rheostat**, raising starting torque and cutting starting inrush current before shorting out the external resistors at running speed for high efficiency.",
              "application": "Heavy-inertia rock crushers, hoists, and large cranes historically used wound-rotor motors—or modern variable-frequency drives (VFDs) paired with National Electrical Manufacturers Association (NEMA) Design C/D double-cage rotors—to accelerate massive loads smoothly.",
              "twist": "Remember the golden wound-rotor rule: adding external rotor resistance **raises starting torque** and **shifts breakdown slip $s_{\\max T}$ higher**, while leaving the **peak torque magnitude $T_{\\max}$ completely unchanged**—and the resistors must be cut out during normal running or efficiency suffers severely.",
              "problem": "In a wound-rotor induction motor, how does adding external rotor resistance affect starting torque, breakdown slip $s_{\\max T}$, and peak pull-out torque $T_{\\max}$?",
              "answer": "It **raises starting torque**, lowers starting current, and **shifts breakdown slip $s_{\\max T}$ higher**, while leaving the **peak pull-out torque $T_{\\max}$ unchanged**."
            },
            {
              "term": "Why Large Alternators Use a Revolving Field (Stationary Armature)",
              "tag": "Synchronous Generators",
              "meaning": "Whereas small DC generators spin their armature inside stationary field poles, large AC power-plant alternators reverse that layout: the **high-voltage three-phase armature sits stationary on the stator**, while the **low-voltage DC field electromagnet spins on the rotor**.",
              "application": "Keeping the armature stationary lets engineers insulate $13.8\\text{–}24\\text{ kV}$ windings solidly, attach bolted busbars without sliding brushes, and run direct water or hydrogen cooling—while the spinning rotor requires only **two small low-voltage DC slip rings** (or a brushless exciter) handling roughly $1\\text{–}2\\%$ of rated power.",
              "twist": "Match the two standard rotor designs to their prime movers: **salient-pole** rotors (many poles, large diameter, short axial length) suit **low-speed hydroelectric** turbines, whereas **cylindrical (non-salient)** rotors ($2$ or $4$ poles, long and slim) suit **high-speed steam and gas** turbines ($1{,}800\\text{–}3{,}600\\text{ rpm}$).",
              "problem": "Why do large utility alternators place the high-voltage armature stationary on the stator and spin the DC field on the rotor—and which rotor shape suits hydro vs. steam turbines?",
              "answer": "Stationary stators handle high voltage ($13.8\\text{–}24\\text{ kV}$), heavy insulation, and direct cooling easily, while the spinning field requires only low-power DC slip rings or a brushless exciter. **Salient-pole** rotors suit low-speed **hydro** turbines; **cylindrical** rotors suit high-speed **steam and gas** turbines."
            },
            {
              "term": "Synchronous Motors: Damper Windings, Hunting & Synchronous Condenser",
              "tag": "Synchronous Motors",
              "meaning": "A pure synchronous motor has **zero average starting torque** because the $60\\text{ Hz}$ stator field sweeps past stationary rotor poles far too rapidly for them to lock in. Engineers embed shorted copper bars called **damper (amortisseur) windings** in the rotor pole faces to perform two jobs: (1) **start the motor like a squirrel-cage induction motor** until near $N_s$ where DC excitation pulls it into lockstep, and (2) **damp out hunting** (speed and torque-angle oscillations following sudden load swings).",
              "application": "An **over-excited synchronous motor running with no mechanical shaft load** is called a **synchronous condenser**—utilities operate them at major substations to inject smooth, continuously adjustable leading reactive power ($-Q$) for grid voltage control.",
              "twist": "Always remember both roles of **damper (amortisseur) windings**: **(1) self-starting** a synchronous motor from rest, and **(2) suppressing hunting** oscillations in both synchronous motors and alternators.",
              "problem": "What two roles do damper (amortisseur) windings perform in a synchronous motor, and what is an unloaded over-excited synchronous motor called?",
              "answer": "Damper windings provide (1) **induction starting torque** from rest and (2) **damping of hunting oscillations**. An unloaded, over-excited synchronous motor supplying leading reactive power is called a **synchronous condenser**."
            },
            {
              "term": "Parallel Operation Rules: Alternators vs. Transformers",
              "tag": "Parallel Operation",
              "meaning": "Before closing the breaker to parallel an incoming **alternator** onto a live grid (**synchronizing**), four exact conditions must match: (1) **equal root-mean-square (RMS) voltage**, (2) **equal frequency**, (3) **identical phase sequence** ($ABC$), and (4) **zero phase angle difference** (verified using a synchroscope or dark-lamp test). For paralleling **transformers**, you must match **polarity** (strictly mandatory), **voltage/turns ratio**, **phase shift (vector group)** (for example, never paralleling $Y$–$Y$ with $\\Delta$–$Y$), and ideally equal **percent impedance ($\\%Z$)** so loads divide proportionally.",
              "application": "Closing an alternator $180^\\circ$ out of phase creates a violent double-voltage fault capable of shearing turbine couplings; paralleling two transformers with opposite polarity creates an immediate dead short across both windings.",
              "twist": "When two equal-kVA, equal-ratio transformers with unequal $\\%Z$ operate in parallel, the transformer with the **lower $\\%Z$** carries the **larger share of the load** ($S_1 / S_2 = Z_{\\text{pu},2} / Z_{\\text{pu},1}$) and overloads first.",
              "problem": "List the four conditions required to synchronize an incoming alternator onto a live grid, and state which transformer takes the bigger share when two unequal-$\\%Z$ units run in parallel.",
              "answer": "Alternator synchronizing requires equal **RMS voltage**, equal **frequency**, identical **phase sequence**, and **zero phase angle difference**. Between equal-kVA parallel transformers, the unit with the **lower $\\%Z$** carries the **larger share of the load**."
            },
            {
              "term": "Single-Phase Motors: Double-Revolving Field, Shaded-Pole & Universal",
              "tag": "Single-Phase Motors",
              "meaning": "A single-phase stator winding creates a stationary pulsating magnetic field, which decomposes mathematically into **two equal counter-rotating fields** with forward slip $s_f$ and backward slip $s_b = 2 - s_f$. At standstill ($N = 0$), $s_f = s_b = 1$, so the two opposite torques cancel (**zero starting torque**). A **shaded-pole** motor uses a copper shading ring on one side of each pole to delay flux, pulling the rotor **from the unshaded tip toward the shaded tip**. A **universal motor** is a laminated series commutator motor capable of running on **both AC and DC** at speeds exceeding $3{,}600\\text{ rpm}$ on $60\\text{ Hz}$.",
              "application": "Capacitor-start single-phase motors shift auxiliary-winding current near $90^\\circ$ ($T_{\\text{st}} \\propto \\sin\\alpha$) for strong starting torque; shaded-pole motors drive small desk fans; universal motors power handheld drills, blenders, and vacuums.",
              "twist": "Remember $s_f + s_b = 2$ for double-revolving field slip calculations, and never run an unloaded universal motor at full voltage because its series-motor design causes dangerous overspeed.",
              "problem": "A 4-pole, 60 Hz single-phase induction motor runs at $1{,}710\\text{ rpm}$. Find its forward slip $s_f$ and backward slip $s_b$, and state the rotation direction of a shaded-pole motor.",
              "answer": "$s_f = (1{,}800 - 1{,}710)/1{,}800 = 90/1{,}800 = \\mathbf{0.05}$ and $s_b = 2 - 0.05 = \\mathbf{1.95}$. A shaded-pole motor rotates from the **unshaded** portion toward the **shaded** portion."
            },
            {
              "term": "Plugging, Crawling ($N_s/7$), Double-Cage Rotors & Single-Phasing",
              "tag": "Induction Motors",
              "meaning": "**Plugging** swaps any two stator supply leads while a three-phase motor is running ($s > 1$) for rapid counter-current braking. **Crawling** happens when the **7th space harmonic** creates a dip in the torque curve that traps the motor near **$N_s / 7$** (prevented by skewing the rotor bars). A **double-cage** rotor pairs a high-resistance outer cage (which carries high-frequency $60\\text{ Hz}$ starting current for high starting torque) with a low-resistance inner cage (which dominates at low running slip for high efficiency). **Single-phasing** (losing one supply phase) prevents a stopped motor from starting, yet an already-running motor **continues spinning and overheats** from excessive current in the remaining two lines.",
              "application": "Phase-loss and thermal overload relays protect industrial three-phase motors against single-phasing burnout, while double-cage NEMA Design C rotors start heavy conveyors without wound-rotor slip rings.",
              "twist": "Never confuse **plugging** (swapping two AC supply leads to reverse the rotating field) with **dynamic braking** (disconnecting AC and injecting steady DC into the stator windings).",
              "problem": "What happens if one supply fuse blows while a 3-phase induction motor is already running under load, and which harmonic causes crawling near $N_s/7$?",
              "answer": "The already-running motor **keeps spinning** (forward torque still exceeds backward torque) and **overheats** from heavy overcurrent in the remaining two supply lines; **crawling** near $N_s / 7$ is caused by the **7th space harmonic**."
            },
            {
              "term": "Motor Shaft Alignment (Dial Indicator) & Transformer Unity-PF Spare Capacity",
              "tag": "Maintenance & Capacity",
              "meaning": "Radial and angular **shaft misalignment** between a motor and its coupled pump or fan is measured mechanically at the shaft coupling with a **dial indicator** (never an electrical instrument such as a megohmmeter or clamp ammeter). Separately, when a transformer rated at $S_{\\text{rated}}$ already serves real power $P_1$ at lagging power factor (reactive power $Q_1 = P_1 \\tan\\theta_1$), adding a **unity-power-factor (UPF)** resistive load increases $P$ horizontally without changing $Q_1$, allowing total real power up to $P_{\\text{tot,max}} = \\sqrt{S_{\\text{rated}}^2 - Q_1^2}$.",
              "application": "For example, a $50\\text{ kVA}$ transformer carrying $25\\text{ kW}$ at $0.75$ lagging power factor has $\\tan(\\cos^{-1} 0.75) = 0.8819$, so $Q_1 = 25(0.8819) = 22.05\\text{ kVAR}$. Total allowable real power is $\\sqrt{50^2 - 22.05^2} = \\sqrt{2{,}500 - 486.1} = \\sqrt{2{,}013.9} = 44.88\\text{ kW}$, leaving $44.88 - 25 = 19.88\\text{ kW}$ of spare unity-PF capacity.",
              "twist": "Never subtract existing apparent power ($25/0.75 = 33.33\\text{ kVA}$) linearly from $50\\text{ kVA}$ when the added load has a **different** power factor—always combine $P$ and $Q$ perpendicularly on the power triangle.",
              "problem": "Which tool checks motor coupling shaft misalignment, and why can a $50\\text{ kVA}$ transformer serving $25\\text{ kW}$ at $0.75$ lag take $19.88\\text{ kW}$ (not $16.67\\text{ kW}$) of unity-PF load?",
              "answer": "A **dial indicator** measures mechanical shaft alignment. Because unity-power-factor load adds orthogonally to existing $Q_1 = 22.05\\text{ kVAR}$, total real power can reach $P_{\\text{tot}} = \\sqrt{50^2 - 22.05^2} = 44.88\\text{ kW}$, allowing $44.88 - 25 = \\mathbf{19.88\\text{ kW}}$ of additional unity-PF load."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
