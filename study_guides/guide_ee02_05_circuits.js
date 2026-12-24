window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-02-05",
  "subject": "EE Professional Subjects",
  "code": "EE 02–05",
  "title": "DC & AC Circuits, Transients & Polyphase",
  "subtitle": "DC wire laws, Kirchhoff, Wye–Delta, network theorems, AC phasors, power factor correction, RL/RC/RLC transients, resonance, and 3-phase systems.",
  "examTag": "EE Professional Reference",
  "readMinutes": 35,
  "practiceHash": "#/EE%20Professional%20Subjects/DC%20%26%20AC%20Circuits%2C%20Transients%20%26%20Polyphase",
  "intro": "Circuit analysis is the foundation of electrical machines, transformers, and power grids. Each page begins with a focused problem—including single-condition changes in transients, resonance, and three-phase systems—followed by a step-by-step walkthrough, the governing formula, and common traps to avoid.",
  "sections": [
    {
      "id": "circuits-dc-fundamentals",
      "heading": "1. DC Circuits: Ohm's Law, Wire Resistance, Kirchhoff & Wye–Delta",
      "lead": "As a helpful everyday analogy (not a literal physical fluid), picture voltage as water pressure pushing charge through a circuit, current as the flow rate, and resistance as a narrow pipe squeezing that flow.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ohm's Law, Power & Real Wire Resistance",
          "body": "Real copper and aluminum conductors are not ideal zero-ohm paths—their resistance depends directly on wire length, cross-sectional area, metal resistivity, and operating temperature.",
          "formulas": [
            {
              "label": "Ohm's Law & DC Electric Power",
              "eq": "\\begin{aligned}V &= I R \\\\P &= V I = I^2 R = \\frac{V^2}{R}\\end{aligned}",
              "vars": [
                [
                  "$V$",
                  "voltage (electrical potential difference) across a component in volts ($\\text{V}$)"
                ],
                [
                  "$I$",
                  "steady direct current (DC) flowing through the component in amperes ($\\text{A}$)"
                ],
                [
                  "$R$",
                  "electrical resistance opposing current flow in ohms ($\\Omega$)"
                ],
                [
                  "$P$",
                  "rate of electrical power used or released as heat in watts ($\\text{W}$); energy over time $t$ is $W = P t$ in joules or kilowatt-hours ($\\text{kWh}$)"
                ]
              ],
              "steps": [
                "List the two electrical quantities you already know from $V$, $I$, $R$, and $P$.",
                "Use Ohm's Law ($V = IR$) to find any missing voltage, current, or resistance.",
                "Pick the power equation that matches the circuit connection: use $P = I^2 R$ for components in **series** (which share the same current $I$), and use $P = V^2 / R$ for components in **parallel** (which share the same voltage $V$)."
              ],
              "variations": [
                "**Hot resistance of a rated bulb or heater:** A lamp rated at $100\\text{ W}$ and $220\\text{ V}$ has an operating hot resistance of $R = V^2/P = 220^2 / 100 = 48{,}400 / 100 = 484\\,\\Omega$.",
                "**Comparing bulbs in series versus parallel:** Wired in parallel across the same voltage, the lower-resistance bulb (higher wattage rating) glows brighter ($P = V^2/R$). Wired in series with the same current, the higher-resistance bulb (lower wattage rating) glows brighter ($P = I^2 R$)."
              ],
              "example": "A $5\\,\\Omega$ heater carrying $I = 12\\text{ A}$ develops voltage drop $V = (12)(5) = 60\\text{ V}$ and dissipates heat power $P = (12^2)(5) = 144(5) = 720\\text{ W}$ (matching $VI = 60 \\times 12 = 720\\text{ W}$).",
              "trap": "Never plug a filament's cold room-temperature resistance into a hot operating power problem—compute hot resistance from nameplate ratings using $R_{\\text{hot}} = V_{\\text{rated}}^2 / P_{\\text{rated}}$.",
              "problem": "A $5\\,\\Omega$ heater carries $12\\text{ A}$ DC. Find its voltage drop and power dissipated—and state which of two incandescent bulbs (`100 W, 220 V` vs. `40 W, 220 V`) glows brighter when wired in **series** across $220\\text{ V}$.",
              "answer": "$V = 60\\text{ V}$, $P = 720\\text{ W}$; in **series**, the **$40\\text{ W}$ bulb** glows brighter (higher hot resistance takes a larger $I^2 R$ share).",
              "walkthrough": "We are given a direct current (DC) heater with resistance $R = 5\\,\\Omega$ carrying current $I = 12\\text{ A}$. Apply Ohm's Law and the current-resistance power formula directly.\nFirst, calculate voltage drop: $V = IR = (12\\text{ A})(5\\,\\Omega) = 60\\text{ V}$.\nNext, calculate dissipated power: $P = I^2 R = (12\\text{ A})^2(5\\,\\Omega) = 144(5) = 720\\text{ W}$ (checking with $VI = 60 \\times 12 = 720\\text{ W}$ confirms the result).\nNow compare the two $220\\text{ V}$ bulbs wired in **series**. Compute each bulb's hot resistance from $R = V^2 / P$: the $100\\text{ W}$ bulb has $R_{100} = 220^2 / 100 = 48{,}400 / 100 = 484\\,\\Omega$, while the $40\\text{ W}$ bulb has $R_{40} = 220^2 / 40 = 48{,}400 / 40 = 1{,}210\\,\\Omega$ ($2.5$ times larger). Because components in series carry the exact same current $I$, power follows $P = I^2 R$, so the higher-resistance **$40\\text{ W}$ bulb** dissipates $2.5$ times more power and glows brighter."
            },
            {
              "label": "Wire Resistance, Circular Mils & Stretching",
              "eq": "\\begin{aligned}R &= \\rho\\frac{L}{A}, \\quad A_{\\text{CM}} = d_{\\text{mils}}^2 \\\\\\frac{R_2}{R_1} &= \\left(\\frac{L_2}{L_1}\\right)^2 = \\left(\\frac{d_1}{d_2}\\right)^4 \\;\\text{(drawn)}\\end{aligned}",
              "vars": [
                [
                  "$R$",
                  "total wire resistance in ohms ($\\Omega$)"
                ],
                [
                  "$\\rho$",
                  "conductor resistivity ($\\Omega\\cdot\\text{m}$ in International System of Units, SI; $\\Omega\\cdot\\text{CM/ft}$ in English wire tables, where annealed copper is about $10.4\\,\\Omega\\cdot\\text{CM/ft}$ at $20^\\circ\\text{C}$)"
                ],
                [
                  "$L, A$",
                  "wire length ($\\text{m}$ or $\\text{ft}$) and cross-sectional area ($\\text{m}^2$ or circular mils, $\\text{CM}$)"
                ],
                [
                  "$d_{\\text{mils}}$",
                  "diameter of a round wire measured in **mils** ($1\\text{ mil} = 0.001\\text{ in}$, so $1\\text{ in} = 1{,}000\\text{ mils}$)"
                ]
              ],
              "steps": [
                "Check which unit system the problem uses: SI uses $\\rho$ in $\\Omega\\cdot\\text{m}$, $L$ in meters, and $A = \\pi d^2 / 4$ in $\\text{m}^2$; English wire tables use $\\rho$ in $\\Omega\\cdot\\text{CM/ft}$, $L$ in feet, and $A_{\\text{CM}} = d_{\\text{mils}}^2$ (with no $\\pi/4$ factor).",
                "Substitute into $R = \\rho L / A$ to find the conductor resistance.",
                "When a wire is **stretched or drawn through a die** (keeping total metal volume $V = A L$ constant), use the constant-volume scaling rule $R_2 / R_1 = (L_2 / L_1)^2 = (d_1 / d_2)^4$."
              ],
              "variations": [
                "**Converting square mils to circular mils (rectangular busbars):** Multiply area in square mils by $4/\\pi \\approx 1.273$ using $A_{\\text{CM}} = \\frac{4}{\\pi} A_{\\text{sq mils}}$.",
                "**Comparing two different conductor metals:** For equal resistance and equal length, the required cross-sectional areas scale directly with resistivity: $A_2 / A_1 = \\rho_2 / \\rho_1$."
              ],
              "example": "A $500\\text{ ft}$ copper wire ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) of diameter $0.10\\text{ in} = 100\\text{ mils}$ has area $A = 100^2 = 10{,}000\\text{ CM}$, giving $R = 10.4(500) / 10{,}000 = 5{,}200 / 10{,}000 = 0.52\\,\\Omega$. Drawing a $2.0\\,\\Omega$ wire to $3\\times$ its length multiplies resistance by $3^2 = 9$, giving $18.0\\,\\Omega$.",
              "trap": "Stretching a wire to $3$ times its original length also thins its cross-sectional area to $1/3$, so resistance increases by $3^2 = 9$ times—not $3$ times.",
              "problem": "A $500\\text{ ft}$ copper wire ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) has diameter $0.10\\text{ in}$. Find its resistance—and if a separate $2.0\\,\\Omega$ copper wire is drawn through a die to **$3\\times$ its original length** (constant metal volume), find its new resistance.",
              "answer": "$0.52\\,\\Omega$ for the $500\\text{ ft}$ wire; **$18.0\\,\\Omega$** for the drawn wire.",
              "walkthrough": "For the first wire, we are given length $L = 500\\text{ ft}$, resistivity $\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$, and diameter $d = 0.10\\text{ in}$. First convert diameter into mils ($1\\text{ in} = 1{,}000\\text{ mils}$): $d_{\\text{mils}} = 0.10 \\times 1{,}000 = 100\\text{ mils}$.\nCompute the cross-sectional area in circular mils (CM): $A_{\\text{CM}} = d_{\\text{mils}}^2 = 100^2 = 10{,}000\\text{ CM}$. Now substitute into $R = \\rho L / A$: the numerator is $10.4 \\times 500 = 5{,}200$, and dividing by $10{,}000$ gives $R = \\frac{5{,}200}{10{,}000} = 0.52\\,\\Omega$.\nFor the second wire ($R_1 = 2.0\\,\\Omega$), drawing it to $3$ times its length ($L_2 / L_1 = 3$) while conserving metal volume simultaneously shrinks its area to $1/3$. Thus resistance scales with length squared: $R_2 = R_1 (L_2 / L_1)^2 = (2.0\\,\\Omega)(3^2) = 2.0(9) = 18.0\\,\\Omega$."
            },
            {
              "label": "Resistance vs. Temperature (Inferred Zero $T_0$)",
              "eq": "\\begin{aligned}R_2 &= R_1\\left[1 + \\alpha_1(T_2 - T_1)\\right] \\\\\\frac{R_2}{R_1} &= \\frac{T_0 + T_2}{T_0 + T_1}, \\quad \\alpha_1 = \\frac{1}{T_0 + T_1}\\end{aligned}",
              "vars": [
                [
                  "$R_1, R_2$",
                  "conductor resistances measured at starting temperature $T_1$ and final temperature $T_2$ ($\\Omega$)"
                ],
                [
                  "$\\alpha_1$",
                  "temperature coefficient of resistance specified **at exact reference temperature $T_1$** ($^\\circ\\text{C}^{-1}$); pure metals have positive $\\alpha$"
                ],
                [
                  "$T_0$",
                  "inferred zero-resistance temperature magnitude ($234.5^\\circ\\text{C}$ for annealed copper; $228.1^\\circ\\text{C}$ for hard-drawn aluminum)"
                ]
              ],
              "steps": [
                "Check the exact reference temperature at which $\\alpha$ is specified (commonly $20^\\circ\\text{C}$ or $0^\\circ\\text{C}$).",
                "Whenever $T_0$ is known (such as $234.5^\\circ\\text{C}$ for annealed copper), use the clean ratio $R_2 / R_1 = (T_0 + T_2) / (T_0 + T_1)$ directly so you never have to convert $\\alpha$.",
                "If $\\alpha_0$ at $0^\\circ\\text{C}$ is given instead, compute $T_0 = 1/\\alpha_0$ first and then apply the same inferred-zero ratio."
              ],
              "variations": [
                "**Finding winding temperature rise $\\Delta T$:** Measure cold resistance $R_1$ at room temperature $T_1$ and hot resistance $R_2$ after operation, solve $T_2 = (R_2 / R_1)(T_0 + T_1) - T_0$, and subtract $\\Delta T = T_2 - T_1$.",
                "**Carbon and semiconductors:** Unlike metals, carbon and intrinsic semiconductors have a **negative** temperature coefficient—their resistance falls as temperature increases."
              ],
              "example": "An annealed copper coil ($T_0 = 234.5^\\circ\\text{C}$) measures $40.0\\,\\Omega$ at $20^\\circ\\text{C}$. At $75^\\circ\\text{C}$, the numerator is $234.5 + 75 = 309.5$ and the denominator is $234.5 + 20 = 254.5$, giving $R_2 = 40.0(309.5 / 254.5) \\approx 48.64\\,\\Omega$.",
              "trap": "Never plug $\\alpha_{20}$ (measured at $20^\\circ\\text{C}$) directly into $R_2 = R_1[1 + \\alpha(T_2 - T_1)]$ when your starting temperature is $T_1 = 50^\\circ\\text{C}$—always convert through $T_0$ first.",
              "problem": "An annealed copper coil ($T_0 = 234.5^\\circ\\text{C}$) measures $40.0\\,\\Omega$ at $20^\\circ\\text{C}$. Calculate its resistance when operating hot at $75^\\circ\\text{C}$.",
              "answer": "**$48.64\\,\\Omega$**.",
              "walkthrough": "We are given an annealed copper coil with inferred-zero temperature $T_0 = 234.5^\\circ\\text{C}$, cold resistance $R_1 = 40.0\\,\\Omega$ at $T_1 = 20^\\circ\\text{C}$, and hot operating temperature $T_2 = 75^\\circ\\text{C}$. Because $T_0$ is known directly, use the inferred-zero ratio formula $R_2 = R_1 \\frac{T_0 + T_2}{T_0 + T_1}$.\nFirst, add $T_0$ to each temperature: the hot numerator is $234.5 + 75 = 309.5^\\circ\\text{C}$, and the cold denominator is $234.5 + 20 = 254.5^\\circ\\text{C}$.\nDivide to find the resistance multiplier: $\\frac{309.5}{254.5} \\approx 1.21611$.\nFinally, multiply by the initial resistance $R_1 = 40.0\\,\\Omega$: $R_2 = (40.0\\,\\Omega)(1.21611) \\approx 48.64\\,\\Omega$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Kirchhoff's Laws, Divider Shortcuts & Wye–Delta Transformations",
          "body": "Kirchhoff's two conservation laws govern every electrical circuit, while divider rules and Wye–Delta conversions simplify series, parallel, and bridge networks rapidly.",
          "formulas": [
            {
              "label": "Kirchhoff's Laws (KCL, KVL) & Divider Shortcuts",
              "eq": "\\begin{aligned}\\sum I_{\\text{in}} &= \\sum I_{\\text{out}}, \\quad \\sum V_{\\text{loop}} = 0 \\\\V_x &= V_s\\frac{R_x}{R_{\\text{tot}}}, \\quad I_1 = I_t\\frac{R_2}{R_1 + R_2}\\end{aligned}",
              "vars": [
                [
                  "$V_x, R_x$",
                  "voltage drop across one series resistor $R_x$ out of total series resistance $R_{\\text{tot}}$ ($\\text{V}$ and $\\Omega$)"
                ],
                [
                  "$I_1, R_2$",
                  "current through parallel branch $R_1$, computed by placing the **opposite** resistor $R_2$ in the numerator"
                ],
                [
                  "$V_s, I_t$",
                  "total voltage applied across the series string ($\\text{V}$) or total current entering the two parallel branches ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Apply **Kirchhoff's Current Law (KCL)** at any junction (node): total current entering equals total current leaving.",
                "Apply **Kirchhoff's Voltage Law (KVL)** around any closed loop: the algebraic sum of voltage rises and drops equals zero.",
                "Use the two quick divider shortcuts cleanly: the **Voltage Divider** puts the **same** resistor on top ($R_x / R_{\\text{tot}}$), whereas the **two-branch Current Divider** puts the **opposite** resistor on top ($R_2 / (R_1 + R_2)$)."
              ],
              "variations": [
                "**Three or more parallel branches:** Never apply the two-resistor current-divider shortcut to three or more branches—instead use $I_k = I_t (R_{\\text{eq}} / R_k) = I_t (G_k / G_{\\text{tot}})$, where conductance $G = 1/R$.",
                "**Practical battery terminal voltage:** A battery with internal resistance $r_{\\text{int}}$ gives $V_t = E - I r_{\\text{int}}$ while discharging, and $V_t = E + I r_{\\text{int}}$ while being charged."
              ],
              "example": "With $4\\,\\Omega$ and $6\\,\\Omega$ in series across $24\\text{ V}$, total resistance is $10\\,\\Omega$, so $V_{6\\Omega} = 24(6/10) = 14.4\\text{ V}$. With $10\\text{ A}$ entering $4\\,\\Omega$ in parallel with $6\\,\\Omega$, put the opposite $6\\,\\Omega$ on top: $I_{4\\Omega} = 10(6/10) = 6.0\\text{ A}$.",
              "trap": "In a two-branch parallel current divider, the **smaller** resistor always carries the **larger** share of current, which is why the **opposite** resistor sits in the numerator.",
              "problem": "A $4\\,\\Omega$ resistor and a $6\\,\\Omega$ resistor are connected (a) in series across $24\\text{ V}$, and (b) in parallel sharing $10\\text{ A}$ total. Find the voltage across the $6\\,\\Omega$ resistor in (a) and the current through the $4\\,\\Omega$ resistor in (b).",
              "answer": "(a) $V_{6\\Omega} = 14.4\\text{ V}$; (b) $I_{4\\Omega} = 6.0\\text{ A}$.",
              "walkthrough": "We are given two resistors, $R_1 = 4\\,\\Omega$ and $R_2 = 6\\,\\Omega$, whose sum is $R_1 + R_2 = 4 + 6 = 10\\,\\Omega$.\nFor part (a), the resistors sit in **series** across $V_s = 24\\text{ V}$. Apply the voltage divider rule by placing the target resistor ($6\\,\\Omega$) in the numerator: $V_{6\\Omega} = 24\\text{ V} \\times \\frac{6\\,\\Omega}{4\\,\\Omega + 6\\,\\Omega} = 24 \\times \\frac{6}{10} = 24(0.6) = 14.4\\text{ V}$.\nFor part (b), the same two resistors sit in **parallel** sharing total current $I_t = 10\\text{ A}$. Apply the two-branch current divider by placing the **opposite** branch resistor ($6\\,\\Omega$) in the numerator: $I_{4\\Omega} = 10\\text{ A} \\times \\frac{6\\,\\Omega}{4\\,\\Omega + 6\\,\\Omega} = 10 \\times \\frac{6}{10} = 6.0\\text{ A}$. (As a quick check, the remaining $4.0\\text{ A}$ flows through $6\\,\\Omega$, giving the same voltage $4 \\times 6 = 24\\text{ V}$ across both branches.)"
            },
            {
              "label": "Delta-to-Wye ($\\Delta \\to Y$) Conversion",
              "eq": "\\begin{aligned}R_1 &= \\frac{R_b R_c}{R_a + R_b + R_c} \\\\R_Y &= \\frac{R_\\Delta}{3} \\;\\text{(if all three are equal)}\\end{aligned}",
              "vars": [
                [
                  "$R_1$",
                  "equivalent Wye leg resistor attached to corner node $1$ ($\\Omega$)"
                ],
                [
                  "$R_b, R_c$",
                  "the two Delta side resistors touching corner node $1$ (the two **adjacent** branches)"
                ],
                [
                  "$R_a + R_b + R_c$",
                  "sum of all three Delta resistors around the triangle ($\\Omega$)"
                ]
              ],
              "steps": [
                "Verify that the resistors form a **three-terminal** triangle (Delta, $\\Delta$, or Pi, $\\pi$) with no extra wire attached inside the loop.",
                "Sketch the replacement Wye ($Y$ or $T$) inside the triangle so one Wye leg extends to each corner node.",
                "Compute each Wye leg as **(product of the two touching Delta sides) divided by (sum of all three Delta sides)**."
              ],
              "variations": [
                "**Balanced Wheatstone bridge shortcut:** Before doing a Delta-to-Wye conversion on a bridge circuit, check whether opposite arm products match ($R_1 R_4 = R_2 R_3$). When they match, zero current flows in the middle detector branch, so you can simply delete it.",
                "**Three equal resistors:** Converting three identical Delta resistors $R_\\Delta$ to Wye divides each value by $3$: $R_Y = R_\\Delta / 3$."
              ],
              "example": "A Delta triangle has $R_a = 30\\,\\Omega$, $R_b = 10\\,\\Omega$, and $R_c = 20\\,\\Omega$, whose sum is $60\\,\\Omega$. The three Wye legs are $R_1 = (10 \\times 20)/60 = 200/60 = 3.33\\,\\Omega$, $R_2 = (20 \\times 30)/60 = 600/60 = 10.0\\,\\Omega$, and $R_3 = (30 \\times 10)/60 = 300/60 = 5.0\\,\\Omega$.",
              "trap": "Delta–Wye transformations apply strictly to a **three-terminal** subnetwork—never remove or ignore a fourth conductor connected to the network.",
              "problem": "Convert a Delta resistor network with sides $R_a = 30\\,\\Omega$, $R_b = 10\\,\\Omega$, and $R_c = 20\\,\\Omega$ into its equivalent Wye legs $R_1, R_2, R_3$.",
              "answer": "$R_1 = 3.33\\,\\Omega$, $R_2 = 10.0\\,\\Omega$, $R_3 = 5.0\\,\\Omega$.",
              "walkthrough": "We are given a Delta ($\\Delta$) triangle with sides $R_a = 30\\,\\Omega$, $R_b = 10\\,\\Omega$, and $R_c = 20\\,\\Omega$. In standard labeling, Wye leg $R_1$ sits opposite $R_a$ (touching $R_b$ and $R_c$), $R_2$ sits opposite $R_b$ (touching $R_c$ and $R_a$), and $R_3$ sits opposite $R_c$ (touching $R_a$ and $R_b$).\nFirst, find the common denominator by summing all three Delta sides: $R_a + R_b + R_c = 30 + 10 + 20 = 60\\,\\Omega$.\nNow compute each Wye leg by multiplying its two adjacent Delta sides and dividing by $60\\,\\Omega$:\n$R_1 = \\frac{R_b R_c}{60} = \\frac{10 \\times 20}{60} = \\frac{200}{60} \\approx 3.33\\,\\Omega$.\n$R_2 = \\frac{R_c R_a}{60} = \\frac{20 \\times 30}{60} = \\frac{600}{60} = 10.0\\,\\Omega$.\n$R_3 = \\frac{R_a R_b}{60} = \\frac{30 \\times 10}{60} = \\frac{300}{60} = 5.0\\,\\Omega$."
            },
            {
              "label": "Wye-to-Delta ($Y \\to \\Delta$) Conversion",
              "eq": "\\begin{aligned}R_a &= \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1} \\\\R_\\Delta &= 3 R_Y \\;\\text{(if all three are equal)}\\end{aligned}",
              "vars": [
                [
                  "$R_a$",
                  "equivalent Delta side sitting **directly across** from Wye leg $R_1$ ($\\Omega$)"
                ],
                [
                  "$R_1, R_2, R_3$",
                  "the three Wye leg resistances ($\\Omega$)"
                ],
                [
                  "$R_1 R_2 + R_2 R_3 + R_3 R_1$",
                  "sum of all three pairwise products—the exact same numerator is used for all three Delta sides"
                ]
              ],
              "steps": [
                "Calculate the shared numerator $N = R_1 R_2 + R_2 R_3 + R_3 R_1$ once.",
                "To find any Delta side, divide $N$ by the single Wye leg pointing **opposite** to that side.",
                "Perform a quick sanity check: every equivalent Delta resistor is larger than its opposite Wye leg, and for three equal resistors $R_\\Delta = 3 R_Y$."
              ],
              "variations": [
                "**Capacitors in Wye–Delta conversion:** Because capacitive reactance $X_C = 1/(\\omega C)$ is inversely proportional to capacitance, capacitors flip the resistor ratio: for three equal capacitors, $C_Y = 3 C_\\Delta$ and $C_\\Delta = C_Y / 3$.",
                "**Inductors in Wye–Delta conversion:** Because inductive reactance $X_L = \\omega L$ is proportional to inductance, inductors follow the exact same rule as resistors ($L_Y = L_\\Delta / 3$ and $L_\\Delta = 3 L_Y$)."
              ],
              "example": "For Wye legs $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, and $R_3 = 8\\,\\Omega$: the shared numerator is $N = 2(4) + 4(8) + 8(2) = 8 + 32 + 16 = 56\\,\\Omega^2$. Dividing by each opposite leg gives $R_a = 56/2 = 28\\,\\Omega$, $R_b = 56/4 = 14\\,\\Omega$, and $R_c = 56/8 = 7\\,\\Omega$.",
              "trap": "Never apply the resistor ratio to equal capacitors—for equal capacitors, **$C_\\Delta = C_Y / 3$** (the exact inverse of $R_\\Delta = 3 R_Y$).",
              "problem": "Convert a Wye resistor network with legs $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, $R_3 = 8\\,\\Omega$ into its equivalent Delta sides—and state how equal **capacitors** scale between Wye and Delta.",
              "answer": "$R_a = 28\\,\\Omega$, $R_b = 14\\,\\Omega$, $R_c = 7\\,\\Omega$; for equal capacitors, $C_\\Delta = C_Y / 3$ (inverted compared to resistors).",
              "walkthrough": "We are given Wye ($Y$) legs $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, and $R_3 = 8\\,\\Omega$, and want the equivalent Delta ($\\Delta$) sides $R_a, R_b, R_c$ sitting opposite legs $R_1, R_2, R_3$ respectively.\nFirst, compute the common numerator of pairwise products: $N = R_1 R_2 + R_2 R_3 + R_3 R_1 = (2)(4) + (4)(8) + (8)(2) = 8 + 32 + 16 = 56\\,\\Omega^2$.\nNow divide $N = 56\\,\\Omega^2$ by each opposite Wye leg:\n$R_a = \\frac{56}{2} = 28\\,\\Omega$, $R_b = \\frac{56}{4} = 14\\,\\Omega$, and $R_c = \\frac{56}{8} = 7\\,\\Omega$.\nFinally, for equal **capacitors**, reactance obeys $X_C = 1/(\\omega C)$. Since equivalent impedances satisfy $X_{C,\\Delta} = 3 X_{C,Y}$, taking reciprocals flips the factor of $3$: $C_\\Delta = C_Y / 3$ (equivalently $C_Y = 3 C_\\Delta$)."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-dc-theorems",
      "heading": "2. Network Analysis: Nodal, Mesh, Thevenin, Norton & Max Power",
      "lead": "When a circuit contains multiple batteries or changing loads, systematic network methods replace messy series–parallel algebra with predictable linear equations.",
      "blocks": [
        {
          "type": "concept",
          "title": "Nodal Analysis, Mesh Analysis & Equivalent Circuits",
          "body": "Choose **Nodal Analysis** when a circuit has fewer nodes than loops (or has independent current sources), choose **Mesh Analysis** when it has fewer window loops (or mostly voltage sources), and reduce to **Thevenin or Norton equivalents** whenever you need to test different loads across a single pair of terminals.",
          "formulas": [
            {
              "label": "Nodal Analysis (KCL in Terms of Node Voltages)",
              "eq": "\\sum_{j} \\frac{V_k - V_j}{R_{kj}} = I_{\\text{in},k}",
              "vars": [
                [
                  "$V_k$",
                  "unknown voltage at node $k$ measured with respect to the chosen $0\\text{ V}$ reference ground ($\\text{V}$)"
                ],
                [
                  "$V_j, R_{kj}$",
                  "voltage at neighboring node $j$ connected to node $k$ through branch resistor $R_{kj}$"
                ],
                [
                  "$I_{\\text{in},k}$",
                  "net independent current from current sources pointing directly into node $k$ ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Choose the junction touching the most branches as your **reference ground ($0\\text{ V}$)**.",
                "Label each remaining unknown node ($V_1, V_2, \\dots$) and write Kirchhoff's Current Law (KCL) by setting the sum of branch currents leaving node $k$ equal to the net independent current sources entering node $k$.",
                "Solve the linear equations by hand or using your scientific calculator's equation-solver (EQN) mode."
              ],
              "variations": [
                "**Supernode:** Whenever a voltage source sits directly between two non-reference nodes ($V_1 - V_2 = V_s$), enclose both nodes inside one combined KCL boundary and pair that equation with the voltage constraint $V_1 - V_2 = V_s$.",
                "**Millman's Theorem shortcut:** When parallel voltage-source branches ($V_i$ in series with $R_i$) all feed a single node, compute the node voltage in one step using $V_{\\text{node}} = \\frac{\\sum (V_i / R_i)}{\\sum (1 / R_i)}$."
              ],
              "example": "A node $V$ connects to $24\\text{ V}$ through $4\\,\\Omega$, to ground ($0\\text{ V}$) through $6\\,\\Omega$, and to $12\\text{ V}$ through $12\\,\\Omega$. Writing KCL leaving node $V$ gives $\\frac{V-24}{4} + \\frac{V}{6} + \\frac{V-12}{12} = 0$. Multiplying by $12$ gives $3(V-24) + 2V + (V-12) = 0$, which simplifies to $6V = 84$, so $V = 14.0\\text{ V}$.",
              "trap": "Keep one consistent current-direction convention at every node—such as all resistor currents leaving node $k$ as $(V_k - V_j)/R$—so signs never flip halfway through an equation.",
              "problem": "A single node $V$ connects to $24\\text{ V}$ through $4\\,\\Omega$, to ground through $6\\,\\Omega$, and to $12\\text{ V}$ through $12\\,\\Omega$. Use Nodal Analysis (or Millman's Theorem) to find node voltage $V$.",
              "answer": "**$14.0\\text{ V}$**.",
              "walkthrough": "We have one unknown node voltage $V$ connected to three branches: $24\\text{ V}$ through $4\\,\\Omega$, reference ground ($0\\text{ V}$) through $6\\,\\Omega$, and $12\\text{ V}$ through $12\\,\\Omega$. Because no current sources inject current directly into the node, Kirchhoff's Current Law (KCL) says all three branch currents leaving node $V$ must sum to zero.\nWrite KCL leaving node $V$: $\\frac{V - 24}{4} + \\frac{V - 0}{6} + \\frac{V - 12}{12} = 0$.\nClear the fractions by multiplying every term by the least common denominator, $12$: $3(V - 24) + 2V + 1(V - 12) = 0$.\nExpand and collect like terms: $3V - 72 + 2V + V - 12 = 0$, which simplifies to $6V - 84 = 0$, so $6V = 84$ and $V = \\frac{84}{6} = 14.0\\text{ V}$.\n(Check by Millman's Theorem: numerator $24/4 + 0/6 + 12/12 = 6 + 0 + 1 = 7\\text{ A}$, denominator $1/4 + 1/6 + 1/12 = 6/12 = 0.5\\text{ S}$, giving $V = 7 / 0.5 = 14.0\\text{ V}$.)"
            },
            {
              "label": "Mesh Analysis (KVL Around Window Loops)",
              "eq": "\\left(\\sum R_{\\text{loop }k}\\right) I_k - \\sum_{j\\neq k} R_{\\text{shared}} I_j = \\sum V_{\\text{rise},k}",
              "vars": [
                [
                  "$I_k$",
                  "clockwise mesh (loop) current circulating around window $k$ ($\\text{A}$)"
                ],
                [
                  "$\\sum R_{\\text{loop }k}$",
                  "sum of all resistances around loop $k$ (the positive self-resistance coefficient)"
                ],
                [
                  "$R_{\\text{shared}}$",
                  "resistance shared between loop $k$ and neighboring loop $j$ (entered with a minus sign whenever all loops are drawn clockwise)"
                ],
                [
                  "$\\sum V_{\\text{rise},k}$",
                  "net voltage rise pushing clockwise around loop $k$ ($\\text{V}$)"
                ]
              ],
              "steps": [
                "Draw a clockwise mesh current ($I_1, I_2, \\dots$) inside every empty window of a flat (planar) circuit.",
                "Write Kirchhoff's Voltage Law (KVL) for each loop using the inspection pattern: `(sum of resistors around loop k) times I_k minus (shared resistor) times (neighbor current) = net clockwise voltage rise`.",
                "Solve the linear system for every mesh current; the actual branch current in any shared resistor between Mesh 1 and Mesh 2 is their difference, $I_1 - I_2$."
              ],
              "variations": [
                "**Supermesh:** If a current source sits on a shared branch between Mesh 1 and Mesh 2, trace one combined outer KVL loop bypassing that branch, and pair it with the current constraint $I_1 - I_2 = I_s$.",
                "**Planar circuit requirement:** Mesh analysis works only on flat (planar) circuits that can be drawn on paper with no wires crossing over each other."
              ],
              "example": "Two clockwise loops share a $2\\,\\Omega$ resistor. Loop 1 has $4\\,\\Omega + 2\\,\\Omega = 6\\,\\Omega$ with a $16\\text{ V}$ rise; Loop 2 has $4\\,\\Omega + 2\\,\\Omega = 6\\,\\Omega$ with no source. Equations: $6 I_1 - 2 I_2 = 16$ and $-2 I_1 + 6 I_2 = 0$, giving $I_1 = 3.0\\text{ A}$, $I_2 = 1.0\\text{ A}$, and shared branch current $3.0 - 1.0 = 2.0\\text{ A}$.",
              "trap": "Always draw every mesh current in the **same clockwise direction**—mixing clockwise and counterclockwise loops flips the sign of the shared resistor term.",
              "problem": "Two clockwise loops share a $2\\,\\Omega$ branch. Loop 1 contains a $16\\text{ V}$ source, $4\\,\\Omega$, and the shared $2\\,\\Omega$; Loop 2 contains $4\\,\\Omega$ and the shared $2\\,\\Omega$ with no source. Find mesh currents $I_1, I_2$ and the current in the shared $2\\,\\Omega$ branch.",
              "answer": "$I_1 = 3.0\\text{ A}$, $I_2 = 1.0\\text{ A}$; shared branch current $= 2.0\\text{ A}$.",
              "walkthrough": "We have two clockwise meshes sharing a $2\\,\\Omega$ branch, so we write one Kirchhoff's Voltage Law (KVL) mesh equation for each window.\nAround Loop 1, the total self-resistance is $4 + 2 = 6\\,\\Omega$, the shared resistance with Loop 2 is $2\\,\\Omega$, and the net clockwise voltage rise is $16\\text{ V}$, giving $6 I_1 - 2 I_2 = 16$.\nAround Loop 2, the total self-resistance is $4 + 2 = 6\\,\\Omega$, the shared resistance with Loop 1 is $2\\,\\Omega$, and there is no source ($0\\text{ V}$), giving $-2 I_1 + 6 I_2 = 0$.\nSolve the second equation for $I_1$: $2 I_1 = 6 I_2$, so $I_1 = 3 I_2$. Substitute $I_1 = 3 I_2$ into the first equation: $6(3 I_2) - 2 I_2 = 16$, which becomes $18 I_2 - 2 I_2 = 16$, or $16 I_2 = 16$. Thus $I_2 = 1.0\\text{ A}$ and $I_1 = 3(1.0) = 3.0\\text{ A}$.\nFinally, because $I_1$ flows downward and $I_2$ flows upward through the shared $2\\,\\Omega$ resistor, the net current in the shared branch is $I_{\\text{shared}} = I_1 - I_2 = 3.0 - 1.0 = 2.0\\text{ A}$."
            },
            {
              "label": "Thevenin Equivalent Circuit ($V_{\\text{th}}$ & $R_{\\text{th}}$)",
              "eq": "\\begin{aligned}V_{\\text{th}} &= V_{\\text{oc}}, \\quad R_{\\text{th}} = R_{\\text{ab,dead}} \\\\I_L &= \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}\\end{aligned}",
              "vars": [
                [
                  "$V_{\\text{th}}$",
                  "Thevenin voltage: the open-circuit voltage across terminals $a$ and $b$ once the load $R_L$ is removed ($\\text{V}$)"
                ],
                [
                  "$R_{\\text{th}}$",
                  "Thevenin resistance seen looking back into terminals $a$ and $b$ after turning off all independent sources ($\\Omega$)"
                ],
                [
                  "$R_L, I_L$",
                  "reconnected load resistance ($\\Omega$) and the resulting load current ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Disconnect load resistor $R_L$ to leave terminals $a$ and $b$ open.",
                "Calculate the open-circuit voltage $V_{\\text{th}} = V_{ab}$ with all sources turned on.",
                "Turn off independent sources (**short** every independent voltage source to $0\\text{ V}$ and **open** every independent current source to $0\\text{ A}$), simplify the remaining resistors into $R_{\\text{th}}$, and then reconnect $R_L$ to find $I_L = V_{\\text{th}} / (R_{\\text{th}} + R_L)$."
              ],
              "variations": [
                "**Circuits containing dependent sources:** Never turn off a dependent source. Instead find both open-circuit voltage $V_{\\text{oc}}$ and short-circuit current $I_{\\text{sc}}$ to get $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}}$, or connect a $1\\text{ V}$ test source across $a$–$b$ (with independent sources off) and compute $R_{\\text{th}} = 1\\text{ V} / I_{\\text{test}}$.",
                "**Alternating current (AC) circuits:** Thevenin's theorem works identically in AC using phasor voltage $\\mathbf{V}_{\\text{th}}$ and complex impedance $\\mathbf{Z}_{\\text{th}}$."
              ],
              "example": "A $30\\text{ V}$ source feeds a $3\\,\\Omega$ series resistor and a $6\\,\\Omega$ shunt resistor across terminals $a$–$b$. Open-circuit voltage is $V_{\\text{th}} = 30 \\times 6/(3+6) = 20\\text{ V}$. Shorting the $30\\text{ V}$ source places $3\\,\\Omega$ in parallel with $6\\,\\Omega$, giving $R_{\\text{th}} = (3 \\times 6)/(3 + 6) = 2\\,\\Omega$. Reconnecting an $8\\,\\Omega$ load yields $I_L = 20 / (2 + 8) = 2.0\\text{ A}$.",
              "trap": "When finding $R_{\\text{th}}$, turn off independent **voltage** sources by replacing them with a **short circuit** ($0\\text{ V}$ wire) and independent **current** sources by replacing them with an **open circuit** ($0\\text{ A}$ gap)—never swap those two rules.",
              "problem": "A $30\\text{ V}$ source feeds a $3\\,\\Omega$ series resistor and a $6\\,\\Omega$ shunt resistor across terminals $a$–$b$. Find the Thevenin equivalent ($V_{\\text{th}}, R_{\\text{th}}$) and the current through an $8\\,\\Omega$ load connected across $a$–$b$.",
              "answer": "$V_{\\text{th}} = 20.0\\text{ V}$, $R_{\\text{th}} = 2.0\\,\\Omega$; $I_L = 2.0\\text{ A}$.",
              "walkthrough": "We want to replace the $30\\text{ V}$ source, $3\\,\\Omega$ series resistor, and $6\\,\\Omega$ shunt resistor with a single Thevenin voltage source $V_{\\text{th}}$ in series with $R_{\\text{th}}$, then find the current into $R_L = 8\\,\\Omega$.\nFirst, remove the $8\\,\\Omega$ load so terminals $a$–$b$ are open. The $3\\,\\Omega$ and $6\\,\\Omega$ resistors now form a simple series voltage divider across $30\\text{ V}$, so the open-circuit voltage across the $6\\,\\Omega$ resistor is $V_{\\text{th}} = 30\\text{ V} \\times \\frac{6\\,\\Omega}{3\\,\\Omega + 6\\,\\Omega} = 30 \\times \\frac{6}{9} = 20.0\\text{ V}$.\nSecond, turn off the independent $30\\text{ V}$ voltage source by replacing it with a short circuit. Looking into terminals $a$–$b$, the $3\\,\\Omega$ and $6\\,\\Omega$ resistors now sit in parallel: $R_{\\text{th}} = \\frac{3 \\times 6}{3 + 6} = \\frac{18}{9} = 2.0\\,\\Omega$.\nThird, reconnect the $8\\,\\Omega$ load across the Thevenin circuit: total resistance is $R_{\\text{th}} + R_L = 2.0 + 8.0 = 10.0\\,\\Omega$, giving load current $I_L = \\frac{20.0\\text{ V}}{10.0\\,\\Omega} = 2.0\\text{ A}$."
            },
            {
              "label": "Norton Equivalent & Source Transformation",
              "eq": "I_N = I_{\\text{sc}} = \\frac{V_{\\text{th}}}{R_{\\text{th}}}, \\quad R_N = R_{\\text{th}}",
              "diagram": {
                "id": "ckt-thevenin-norton",
                "caption": "Any linear two-terminal network reduces either to a Thevenin voltage source in series with Rth or to an equivalent Norton current source in parallel with RN."
              },
              "vars": [
                [
                  "$I_N$",
                  "Norton current: the short-circuit current flowing through a wire placed directly across terminals $a$–$b$ ($\\text{A}$)"
                ],
                [
                  "$R_N$",
                  "Norton resistance placed in **parallel** with $I_N$, equal in ohms to $R_{\\text{th}}$"
                ],
                [
                  "$V_{\\text{th}}, R_{\\text{th}}$",
                  "equivalent Thevenin voltage source ($\\text{V}$) and series resistance ($\\Omega$)"
                ]
              ],
              "steps": [
                "To convert from Thevenin to Norton, compute $I_N = V_{\\text{th}} / R_{\\text{th}}$ and move the exact same resistance value into **parallel** with the current source.",
                "To convert from Norton back to Thevenin, compute $V_{\\text{th}} = I_N R_N$ and move the resistance back into **series** with the voltage source.",
                "Always align the current-source arrow so it points toward the positive ($+$) terminal of the equivalent voltage source."
              ],
              "variations": [
                "**Finding $R_{\\text{th}}$ from two lab measurements:** Measure open-circuit voltage $V_{\\text{oc}}$ and short-circuit current $I_{\\text{sc}}$ at the terminals; immediately $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}}$.",
                "**Two-load battery internal resistance:** Given terminal voltage and current at two loads, $(V_1, I_1)$ and $(V_2, I_2)$, the internal resistance is $r = (V_1 - V_2) / (I_2 - I_1)$."
              ],
              "example": "Converting the Thevenin circuit $V_{\\text{th}} = 20\\text{ V}$ in series with $R_{\\text{th}} = 2\\,\\Omega$ yields Norton current $I_N = 20 / 2 = 10.0\\text{ A}$ in parallel with $R_N = 2.0\\,\\Omega$.",
              "trap": "Thevenin and Norton equivalents match **external** terminal voltage and current for any attached load, but they do **not** have the same internal power dissipation inside the source resistor.",
              "problem": "Convert a Thevenin source of $V_{\\text{th}} = 20\\text{ V}$ in series with $R_{\\text{th}} = 2\\,\\Omega$ into its Norton equivalent, and state whether internal power dissipation inside the $2\\,\\Omega$ resistor stays identical.",
              "answer": "$I_N = 10.0\\text{ A}$ in parallel with $R_N = 2.0\\,\\Omega$; **no**—only external terminal $V$–$I$ behavior is equivalent.",
              "walkthrough": "We are given a Thevenin equivalent consisting of $V_{\\text{th}} = 20\\text{ V}$ in series with $R_{\\text{th}} = 2\\,\\Omega$. Use the source-transformation formulas $I_N = V_{\\text{th}} / R_{\\text{th}}$ and $R_N = R_{\\text{th}}$.\nDivide voltage by resistance to get the Norton current: $I_N = \\frac{20\\text{ V}}{2\\,\\Omega} = 10.0\\text{ A}$. Place this $10.0\\text{ A}$ current source in **parallel** with $R_N = 2.0\\,\\Omega$.\nNow test whether internal power dissipation stays identical by leaving the external terminals open-circuited: in the Thevenin circuit, zero current flows through the series $2\\,\\Omega$ resistor, so internal heat loss is $0^2(2) = 0\\text{ W}$. In the Norton circuit, all $10.0\\text{ A}$ circulates internally through the parallel $2\\,\\Omega$ resistor, dissipating $P = I_N^2 R_N = (10.0\\text{ A})^2(2.0\\,\\Omega) = 200\\text{ W}$. Therefore, internal power dissipation is **not** identical—equivalence holds strictly at the external terminals."
            },
            {
              "label": "Maximum Power Transfer (DC & AC Conjugate Match)",
              "eq": "\\begin{aligned}\\text{DC:}\\quad R_L &= R_{\\text{th}}, \\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\\\\\text{AC:}\\quad \\mathbf{Z}_L &= \\mathbf{Z}_{\\text{th}}^{\\ast} = R_{\\text{th}} - j X_{\\text{th}}\\end{aligned}",
              "vars": [
                [
                  "$R_L, \\mathbf{Z}_L$",
                  "load resistance (in direct current, DC) or complex load impedance (in alternating current, AC) chosen to extract maximum real power"
                ],
                [
                  "$R_{\\text{th}}, X_{\\text{th}}$",
                  "Thevenin resistance and reactance of the supplying circuit ($\\Omega$)"
                ],
                [
                  "$P_{\\max}$",
                  "maximum real power delivered to the load ($\\text{W}$); in AC, use root-mean-square (RMS) Thevenin voltage: $V_{\\text{th,rms}}^2 / (4 R_{\\text{th}})$"
                ]
              ],
              "steps": [
                "Reduce everything feeding the load terminals into its Thevenin equivalent ($V_{\\text{th}}$ with $R_{\\text{th}}$ in DC, or $\\mathbf{V}_{\\text{th}}$ with $\\mathbf{Z}_{\\text{th}}$ in AC).",
                "In DC, set $R_L = R_{\\text{th}}$. In AC when both resistance and reactance of the load can be adjusted, use the complex conjugate $\\mathbf{Z}_L = \\mathbf{Z}_{\\text{th}}^* = R_{\\text{th}} - j X_{\\text{th}}$ so the reactances cancel completely.",
                "Compute maximum load power via $P_{\\max} = V_{\\text{th,rms}}^2 / (4 R_{\\text{th}})$."
              ],
              "variations": [
                "**AC load restricted to a pure resistor ($X_L = 0$):** When you cannot cancel $X_{\\text{th}}$ because the load is purely resistive, maximum power occurs when load resistance matches the **magnitude** of source impedance: **$R_L = |\\mathbf{Z}_{\\text{th}}| = \\sqrt{R_{\\text{th}}^2 + X_{\\text{th}}^2}$**.",
                "**Efficiency at maximum power transfer:** When $R_L = R_{\\text{th}}$, equal heat is lost in $R_{\\text{th}}$ and delivered to $R_L$, locking efficiency at exactly **$50\\%$**."
              ],
              "example": "With DC $V_{\\text{th}} = 20\\text{ V}$ and $R_{\\text{th}} = 2\\,\\Omega$, matching $R_L = 2\\,\\Omega$ yields $P_{\\max} = 20^2 / (4 \\times 2) = 400 / 8 = 50\\text{ W}$ at $50\\%$ efficiency.",
              "trap": "In an AC problem where the load is strictly a pure resistor ($R_L$ with no capacitor or inductor), match $R_L = |\\mathbf{Z}_{\\text{th}}|$—not $R_L = R_{\\text{th}}$.",
              "problem": "A DC source has $V_{\\text{th}} = 20\\text{ V}$ and $R_{\\text{th}} = 2\\,\\Omega$. Find the load resistance $R_L$ for maximum load power, $P_{\\max}$, and efficiency—then state the optimal resistive-only load $R_L$ if an AC source has $\\mathbf{Z}_{\\text{th}} = 3 + j4\\,\\Omega$.",
              "answer": "DC: $R_L = 2\\,\\Omega$, $P_{\\max} = 50\\text{ W}$, $\\eta = 50\\%$. AC resistive-only load: $R_L = |\\mathbf{Z}_{\\text{th}}| = \\mathbf{5\\,\\Omega}$.",
              "walkthrough": "For the direct current (DC) source ($V_{\\text{th}} = 20\\text{ V}$, $R_{\\text{th}} = 2\\,\\Omega$), maximum power transfer requires matching load resistance directly to source resistance: $R_L = R_{\\text{th}} = 2.0\\,\\Omega$.\nCalculate maximum load power: $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{20^2}{4(2)} = \\frac{400}{8} = 50.0\\text{ W}$. Because total resistance is $2 + 2 = 4\\,\\Omega$, current is $I = 20 / 4 = 5\\text{ A}$, delivering $5^2(2) = 50\\text{ W}$ to the load while also losing $50\\text{ W}$ inside $R_{\\text{th}}$, which gives efficiency $\\eta = \\frac{50}{50 + 50} \\times 100\\% = 50\\%$.\nFor the alternating current (AC) source with $\\mathbf{Z}_{\\text{th}} = 3 + j4\\,\\Omega$ feeding a **purely resistive** load ($X_L = 0$), reactance cannot be canceled, so maximum power occurs when $R_L$ equals the impedance magnitude: $R_L = |\\mathbf{Z}_{\\text{th}}| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5.0\\,\\Omega$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Network Theorem Validity Matrix & Ideal Source Limits",
          "headers": [
            "Theorem / Concept",
            "Required Circuit Conditions",
            "Core Rule / Result",
            "When It Fails (Classic Exam Trap)"
          ],
          "rows": [
            [
              "**Linearity & Superposition**",
              "Linear elements ($R, L, C$, linear dependent sources); homogeneity ($f(kx) = kf(x)$) + additivity",
              "Sum individual $V$ or $I$ responses with one independent source active at a time",
              "**NEVER sums same-frequency power directly** ($P = I^2 R$ is nonlinear); keep dependent sources active."
            ],
            [
              "**Reciprocity Theorem**",
              "Linear, **bilateral**, **passive** network with **one** independent source",
              "Swapping the ideal source and ideal response meter leaves the transfer ratio unchanged",
              "Fails whenever **dependent sources**, diodes/transistors, or active amplifiers are present."
            ],
            [
              "**Millman's Theorem**",
              "Linear parallel practical voltage-source branches feeding one common node",
              "$V = \\dfrac{\\sum V_k Y_k}{\\sum Y_k}$ (uses conductance $G_k = 1/R_k$ in DC, admittance $\\mathbf{Y}_k = 1/\\mathbf{Z}_k$ in AC)",
              "Cannot include a pure zero-impedance voltage branch without setting that node directly to $V_k$."
            ],
            [
              "**Thevenin / Norton**",
              "Any linear two-terminal network (dependent sources allowed inside)",
              "Same external $V$–$I$ curve via $(V_{\\text{th}}, Z_{\\text{th}})$ or $(I_N, Y_N)$",
              "Internal resistor heat loss does **not** match; never turn off dependent sources when finding $Z_{\\text{th}}$."
            ],
            [
              "**Ideal Voltage vs. Current Source**",
              "Idealized circuit-model limits (constant $V$ vs. constant $I$)",
              "Ideal **voltage** source: **$R_{\\text{int}} = 0$**; Ideal **current** source: **$G_{\\text{int}} = 0$** ($R_{\\text{int}} = \\infty$)",
              "Never short an ideal voltage source or open-circuit an ideal current source in real hardware."
            ]
          ],
          "vars": [
            [
              "$\\text{Bilateral}$",
              "a component whose impedance looks identical regardless of current direction (resistors, inductors, capacitors—unlike diodes)"
            ],
            [
              "$R_{\\text{int}}, G_{\\text{int}}$",
              "internal series resistance of a voltage source ($0\\,\\Omega$ when ideal) and internal parallel conductance of a current source ($0\\text{ S}$, meaning open-circuit $\\infty\\,\\Omega$, when ideal)"
            ],
            [
              "$V_k, Y_k$",
              "source voltage and branch admittance ($1/Z_k$) of parallel branch $k$ in Millman's Theorem"
            ]
          ],
          "note": "Remember the exact duality of ideal sources: turning **off** an ideal voltage source sets $V = 0$ (**short circuit**, matching $R_{\\text{int}} = 0$), while turning **off** an ideal current source sets $I = 0$ (**open circuit**, matching $G_{\\text{int}} = 0$).",
          "problem": "Check three classic theorem traps: (a) A circuit contains a dependent source $3v_x$—is Reciprocity still valid, and is Thevenin still valid? (b) What are $R_{\\text{int}}$ of an ideal voltage source and $G_{\\text{int}}$ of an ideal current source? (c) A $4\\,\\Omega$ resistor carries $I_1 = 3\\text{ A}$ from DC Source 1 alone and $I_2 = 2\\text{ A}$ (same direction) from DC Source 2 alone. Why does $P_1 + P_2$ fail?",
          "answer": "(a) **Reciprocity fails**, while **Thevenin stays valid**. (b) Ideal voltage source: **$R_{\\text{int}} = 0$**; ideal current source: **$G_{\\text{int}} = 0$** ($R_{\\text{int}} = \\infty$). (c) $P_1 + P_2 = 36 + 16 = 52\\text{ W}$ misses the cross-term $2I_1I_2R = 48\\text{ W}$; true power is $(3 + 2)^2(4) = \\mathbf{100\\text{ W}}$.",
          "walkthrough": "Test each theorem's exact validity rule before computing.\nIn part (a), **Reciprocity** requires a linear, bilateral, **passive** network with no dependent sources; because $3v_x$ is an active dependent source, Reciprocity is **invalid**. By contrast, **Thevenin's Theorem** allows linear dependent sources (keeping them active while computing $V_{\\text{oc}}/I_{\\text{sc}}$ or applying a test source), so Thevenin stays **valid**.\nIn part (b), an ideal voltage source maintains constant terminal voltage regardless of load current, requiring zero internal series drop (**$R_{\\text{int}} = 0$**). An ideal current source delivers constant current regardless of load voltage, requiring zero parallel leakage (**$G_{\\text{int}} = 0$**, i.e., $R_{\\text{int}} = \\infty$).\nIn part (c), Superposition sums currents linearly ($I_T = 3 + 2 = 5\\text{ A}$), never powers. Computing individual powers gives $P_1 = 3^2(4) = 36\\text{ W}$ and $P_2 = 2^2(4) = 16\\text{ W}$, totaling only $52\\text{ W}$. Squaring the summed current gives the true power: $P_T = (3 + 2)^2(4) = 25(4) = 100\\text{ W}$—because $(I_1 + I_2)^2 R = I_1^2 R + I_2^2 R + 2I_1 I_2 R$, where the missing cross-term is $2(3)(2)(4) = 48\\text{ W}$."
        },
        {
          "type": "concept",
          "title": "Millman's Theorem (Parallel Practical Sources)",
          "body": "Whenever multiple practical voltage sources (each in series with its own resistance or impedance) connect in parallel to a single common bus node, **Millman's Theorem** collapses all of them into one weighted-average voltage in a single fraction—working identically for both direct current (DC) and alternating current (AC).",
          "formulas": [
            {
              "label": "Millman's Theorem ($V = \\sum V_k Y_k / \\sum Y_k$)",
              "eq": "V_{\\text{bus}} = \\frac{\\sum_{k=1}^{n} V_k Y_k}{\\sum_{k=1}^{n} Y_k} = \\frac{V_1 Y_1 + V_2 Y_2 + \\dots + V_n Y_n}{Y_1 + Y_2 + \\dots + Y_n}",
              "vars": [
                [
                  "$V_{\\text{bus}}$",
                  "common terminal voltage across all parallel branches measured with respect to the bottom reference node ($\\text{V}$)"
                ],
                [
                  "$V_k$",
                  "open-circuit voltage of branch $k$ (enter $0\\text{ V}$ for a plain passive shunt load resistor or impedance; keep polarity signs)"
                ],
                [
                  "$Y_k$",
                  "admittance of branch $k$ ($Y_k = 1/Z_k$ in siemens, $\\text{S}$; equals conductance $G_k = 1/R_k$ in DC circuits)"
                ]
              ],
              "steps": [
                "Pick the bottom common wire as the $0\\text{ V}$ reference node and write each parallel branch's admittance $Y_k = 1/Z_k$ (or $G_k = 1/R_k$ in DC).",
                "Convert any pure passive branch (with no source) into $V_k = 0\\text{ V}$ while keeping its $Y_k$ in the denominator sum.",
                "Multiply each branch voltage $V_k$ by its admittance $Y_k$ (preserving polarity signs), sum the numerator, and divide by the sum of all admittances."
              ],
              "variations": [
                "**Adding a parallel independent current source $I_s$:** Add $+I_s$ directly to the numerator (if pointing into the top node) and $0$ to the denominator (since an ideal current source has $G_{\\text{int}} = 0$).",
                "**Unbalanced 3-phase floating neutral:** Applying Millman's Theorem to a 3-wire Wye load immediately gives the neutral-shift voltage $V_{O'O}$."
              ],
              "example": "Three DC branches connect in parallel: $+18\\text{ V}$ via $2\\,\\Omega$ ($G_1 = 0.50\\text{ S}$), $+6\\text{ V}$ via $3\\,\\Omega$ ($G_2 = 1/3\\text{ S}$), and $-12\\text{ V}$ via $6\\,\\Omega$ ($G_3 = 1/6\\text{ S}$). Numerator is $18/2 + 6/3 - 12/6 = 9 + 2 - 2 = 9\\text{ A}$; denominator is $1/2 + 1/3 + 1/6 = 1.0\\text{ S}$; dividing gives $V_{\\text{bus}} = 9.0\\text{ V}$.",
              "trap": "Never forget to include a passive shunt load branch's admittance $Y_L$ in the **denominator** (with $V_L = 0$ in the numerator)—omitting $Y_L$ treats the load as unplugged.",
              "problem": "Three DC source branches meet at one common bus node relative to ground: $V_1 = +18\\text{ V}$ through $2\\,\\Omega$, $V_2 = +6\\text{ V}$ through $3\\,\\Omega$, and $V_3 = -12\\text{ V}$ (polarity reversed) through $6\\,\\Omega$. Use Millman's Theorem to compute the common bus voltage $V_{\\text{bus}}$.",
              "answer": "**$V_{\\text{bus}} = +9.0\\text{ V}$**.",
              "walkthrough": "Each branch has a voltage source in series with a resistance, so Millman's Theorem computes $V_{\\text{bus}} = \\sum (V_k G_k) / \\sum G_k$ directly using conductances $G_k = 1/R_k$.\nFirst, calculate each branch conductance: $G_1 = \\frac{1}{2} = 0.50\\text{ S}$, $G_2 = \\frac{1}{3} \\approx 0.3333\\text{ S}$, and $G_3 = \\frac{1}{6} \\approx 0.1667\\text{ S}$. Sum the denominator: $\\sum G_k = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = \\frac{3 + 2 + 1}{6} = \\frac{6}{6} = 1.0\\text{ S}$.\nSecond, compute each weighted numerator term (preserving the minus sign on $V_3 = -12\\text{ V}$): $V_1 G_1 = \\frac{18}{2} = +9\\text{ A}$, $V_2 G_2 = \\frac{6}{3} = +2\\text{ A}$, and $V_3 G_3 = \\frac{-12}{6} = -2\\text{ A}$. Sum them: $9 + 2 - 2 = +9\\text{ A}$.\nFinally, divide numerator by denominator: $V_{\\text{bus}} = \\frac{+9\\text{ A}}{1.0\\text{ S}} = +9.0\\text{ V}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Two-Port Network Parameters ($[Z], [Y], [h], [ABCD]$), Reciprocity & Symmetry",
          "headers": [
            "Parameter Set & Name",
            "Defining Equations",
            "Passive Reciprocity Rule",
            "Symmetry Rule"
          ],
          "rows": [
            [
              "**$[Z]$ Open-Circuit Impedance**",
              "$V_1 = Z_{11}I_1 + Z_{12}I_2$; $V_2 = Z_{21}I_1 + Z_{22}I_2$",
              "$Z_{12} = Z_{21}$",
              "$Z_{11} = Z_{22}$"
            ],
            [
              "**$[Y]$ Short-Circuit Admittance**",
              "$I_1 = Y_{11}V_1 + Y_{12}V_2$; $I_2 = Y_{21}V_1 + Y_{22}V_2$",
              "$Y_{12} = Y_{21}$",
              "$Y_{11} = Y_{22}$"
            ],
            [
              "**$[h]$ Hybrid Parameters**",
              "$V_1 = h_{11}I_1 + h_{12}V_2$; $I_2 = h_{21}I_1 + h_{22}V_2$",
              "$h_{12} = -h_{21}$",
              "$h_{11}h_{22} - h_{12}h_{21} = 1$"
            ],
            [
              "**$[ABCD]$ Transmission (Cascade)**",
              "$V_1 = A V_2 + B I_{2,\\text{out}}$; $I_1 = C V_2 + D I_{2,\\text{out}}$",
              "$AD - BC = 1$",
              "$A = D$"
            ]
          ],
          "vars": [
            [
              "$I_2$ vs. $I_{2,\\text{out}}$",
              "in $[Z], [Y], [h]$, port-2 current $I_2$ enters the network; in transmission $[ABCD]$, output current $I_{2,\\text{out}} = -I_2$ leaves toward the load"
            ],
            [
              "$\\text{Reciprocal}$",
              "a passive linear bilateral two-port whose forward and reverse transfer responses match (no dependent sources or transistors)"
            ],
            [
              "$\\text{Symmetrical}$",
              "a two-port whose input and output terminals can be swapped without changing external circuit behavior"
            ]
          ],
          "note": "In power transmission lines and cascaded filters, **$[ABCD]$** parameters shine because connecting two-port blocks end-to-end (**cascading**) simply multiplies their $2\\times 2$ matrices: $[T_{\\text{tot}}] = [T_1][T_2]$.",
          "problem": "A resistive T-network has left series arm $R_a = 10\\,\\Omega$, right series arm $R_b = 20\\,\\Omega$, and center shunt arm $R_c = 40\\,\\Omega$. Find its open-circuit $[Z]$ matrix and hybrid $[h]$ matrix, then check whether the network is **reciprocal** and whether it is **symmetrical**.",
          "answer": "$[Z] = \\begin{bmatrix}50 & 40\\\\40 & 60\\end{bmatrix}\\,\\Omega$, $[h] \\approx \\begin{bmatrix}23.33\\,\\Omega & 0.6667\\\\-0.6667 & 0.01667\\text{ S}\\end{bmatrix}$; **reciprocal** ($Z_{12}=Z_{21}$, $h_{12}=-h_{21}$), **not symmetrical** ($Z_{11} \\neq Z_{22}$, $\\det[h] = 5/6 \\neq 1$).",
          "walkthrough": "For a T-network, open-circuit impedance parameters come directly from leaving the opposite port open ($I = 0$): $Z_{11} = R_a + R_c = 10 + 40 = 50\\,\\Omega$, $Z_{22} = R_b + R_c = 20 + 40 = 60\\,\\Omega$, and the shared shunt branch gives $Z_{12} = Z_{21} = R_c = 40\\,\\Omega$.\nCompute the determinant $\\Delta Z = Z_{11}Z_{22} - Z_{12}Z_{21} = (50)(60) - (40)(40) = 3{,}000 - 1{,}600 = 1{,}400\\,\\Omega^2$.\nNow convert $[Z]$ to hybrid $[h]$ parameters using standard relations: $h_{11} = \\Delta Z / Z_{22} = 1{,}400 / 60 \\approx 23.33\\,\\Omega$, $h_{12} = Z_{12} / Z_{22} = 40 / 60 \\approx 0.6667$, $h_{21} = -Z_{21} / Z_{22} = -40 / 60 \\approx -0.6667$, and $h_{22} = 1 / Z_{22} = 1 / 60 \\approx 0.01667\\text{ S}$.\nCheck **reciprocity**: $Z_{12} = Z_{21} = 40\\,\\Omega$ and $h_{12} = -h_{21} = 0.6667$, confirming it **is reciprocal**. Check **symmetry**: $Z_{11} = 50\\,\\Omega \\neq Z_{22} = 60\\,\\Omega$ (and $h_{11}h_{22} - h_{12}h_{21} = 1400/3600 + 1600/3600 = 3000/3600 = 5/6 \\neq 1$), confirming it is **not symmetrical**."
        },
        {
          "type": "concept",
          "title": "Cascading Two-Port Networks with Transmission $[ABCD]$ Matrices",
          "body": "Two-port transmission matrices let you glue series impedances, shunt admittances, and transmission lines end-to-end by ordinary matrix multiplication—turning a multi-stage circuit into four compact numbers $A, B, C, D$.",
          "formulas": [
            {
              "label": "Transmission $[ABCD]$ Matrix & Cascading Rule",
              "eq": "\\begin{aligned}\\begin{bmatrix}V_1\\\\I_1\\end{bmatrix} &= \\begin{bmatrix}A & B\\\\C & D\\end{bmatrix}\\begin{bmatrix}V_2\\\\I_{2,\\text{out}}\\end{bmatrix} \\\\\\begin{bmatrix}T_{\\text{tot}}\\end{bmatrix} &= \\begin{bmatrix}T_1\\end{bmatrix}\\begin{bmatrix}T_2\\end{bmatrix}, \\quad AD - BC = 1\\end{aligned}",
              "vars": [
                [
                  "$A, D$",
                  "dimensionless voltage-ratio and current-ratio parameters (for a symmetrical network, $A = D$)"
                ],
                [
                  "$B$",
                  "transfer impedance parameter in ohms ($\\Omega$); a pure series impedance $Z$ has $[T] = \\begin{bmatrix}1 & Z\\\\0 & 1\\end{bmatrix}$"
                ],
                [
                  "$C$",
                  "transfer admittance parameter in siemens ($\\text{S}$); a pure shunt admittance $Y$ has $[T] = \\begin{bmatrix}1 & 0\\\\Y & 1\\end{bmatrix}$"
                ],
                [
                  "$I_{2,\\text{out}}$",
                  "output current leaving port 2 toward the connected load ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Write the $2\\times 2$ transmission matrix for Stage 1 ($[T_1]$) and Stage 2 ($[T_2]$) in exact left-to-right order.",
                "Multiply $[T_1][T_2]$ using row-by-column matrix multiplication—order matters because matrix multiplication is not commutative.",
                "Verify your arithmetic on any passive reciprocal network by checking **$AD - BC = 1$**."
              ],
              "variations": [
                "**Short-circuit admittance $[Y]$ from $[Z]$:** For a two-port with nonzero $\\Delta Z = Z_{11}Z_{22} - Z_{12}Z_{21}$, invert the matrix directly: $[Y] = [Z]^{-1}$. For example, a symmetrical T-network with $Z_{11} = Z_{22} = 50\\,\\Omega$ and $Z_{12} = Z_{21} = 40\\,\\Omega$ has $\\Delta Z = 900$, giving $Y_{11} = Y_{22} = 50/900 \\approx 0.0556\\text{ S}$ and $Y_{12} = Y_{21} = -40/900 \\approx -0.0444\\text{ S}$.",
                "**Power-system checks:** A short lossless line of impedance $Z$ gives $A = D = 1$, $B = Z$, $C = 0$, immediately satisfying $AD - BC = 1$."
              ],
              "example": "Cascading a series $Z = 10\\,\\Omega$ resistor followed by a shunt $Y = 0.05\\text{ S}$ ($20\\,\\Omega$) resistor multiplies $\\begin{bmatrix}1 & 10\\\\0 & 1\\end{bmatrix}\\begin{bmatrix}1 & 0\\\\0.05 & 1\\end{bmatrix} = \\begin{bmatrix}1.5 & 10\\\\0.05 & 1\\end{bmatrix}$. Check: $AD - BC = 1.5(1) - 10(0.05) = 1.0$.",
              "trap": "Always multiply transmission matrices in the **exact physical order** from input to output ($[T_1][T_2]$)—reversing them gives a different circuit.",
              "problem": "A series resistor $Z = 10\\,\\Omega$ is cascaded in front of a shunt branch $Y = 0.05\\text{ S}$ ($20\\,\\Omega$). Find the combined $[ABCD]$ matrix, check reciprocity ($AD - BC = 1$) and symmetry ($A = D$), and verify the input $V_1, I_1$ required when port 2 feeds a $20\\,\\Omega$ load at $V_2 = 20\\text{ V}$ ($I_{2,\\text{out}} = 1\\text{ A}$).",
              "answer": "$[ABCD] = \\begin{bmatrix}1.5 & 10\\\\0.05 & 1\\end{bmatrix}$; **reciprocal** ($AD - BC = 1$), **not symmetrical** ($A = 1.5 \\neq D = 1$); $V_1 = 40\\text{ V}$, $I_1 = 2\\text{ A}$.",
              "walkthrough": "Write each elementary block's transmission matrix in order from source (port 1) to load (port 2): Stage 1 (series $10\\,\\Omega$) is $[T_1] = \\begin{bmatrix}1 & 10\\\\0 & 1\\end{bmatrix}$, and Stage 2 (shunt $0.05\\text{ S}$) is $[T_2] = \\begin{bmatrix}1 & 0\\\\0.05 & 1\\end{bmatrix}$.\nMultiply row-by-column: $A = (1)(1) + (10)(0.05) = 1.5$, $B = (1)(0) + (10)(1) = 10\\,\\Omega$, $C = (0)(1) + (1)(0.05) = 0.05\\text{ S}$, and $D = (0)(0) + (1)(1) = 1$.\nVerify reciprocity: $AD - BC = (1.5)(1) - (10)(0.05) = 1.5 - 0.5 = 1$, confirming reciprocity. Because $A = 1.5 \\neq D = 1$, the L-network is **not symmetrical**.\nFinally, plug in $V_2 = 20\\text{ V}$ and $I_{2,\\text{out}} = 1\\text{ A}$: $V_1 = 1.5(20) + 10(1) = 40\\text{ V}$ and $I_1 = 0.05(20) + 1(1) = 2\\text{ A}$. Direct check: the shunt $20\\,\\Omega$ in parallel with the $20\\,\\Omega$ load equals $10\\,\\Omega$, plus the series $10\\,\\Omega$ equals $20\\,\\Omega$ total, so $40\\text{ V} / 20\\,\\Omega = 2\\text{ A}$ and $V_2 = 2(10) = 20\\text{ V}$—an exact match."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-ac-phasors",
      "heading": "3. AC Sinusoids, RMS, Phasors, Impedance & Admittance",
      "lead": "Alternating current (AC) smoothly reverses direction as a sine wave. Phasors represent that oscillating wave as a single complex number with magnitude and angle so Ohm's Law and Kirchhoff's Laws work again.",
      "blocks": [
        {
          "type": "table",
          "caption": "RMS, Average, Form Factor & Crest Factor of Standard Waveforms",
          "headers": [
            "Waveform (Peak $V_m$)",
            "RMS Value",
            "Average (Half-Cycle / Rectified)",
            "Form Factor (RMS / Average)",
            "Crest Factor (Peak / RMS)"
          ],
          "rows": [
            [
              "**Pure Sine Wave**",
              "$V_m / \\sqrt{2} \\approx 0.707 V_m$",
              "$2 V_m / \\pi \\approx 0.637 V_m$",
              "$\\pi / (2\\sqrt{2}) \\approx \\mathbf{1.11}$",
              "$\\sqrt{2} \\approx \\mathbf{1.414}$"
            ],
            [
              "**Full-Wave Rectified Sine**",
              "$V_m / \\sqrt{2} \\approx 0.707 V_m$",
              "$2 V_m / \\pi \\approx 0.637 V_m$",
              "$\\mathbf{1.11}$",
              "$\\mathbf{1.414}$"
            ],
            [
              "**Half-Wave Rectified Sine**",
              "$V_m / 2 = 0.500 V_m$",
              "$V_m / \\pi \\approx 0.318 V_m$",
              "$\\pi / 2 \\approx \\mathbf{1.57}$",
              "$\\mathbf{2.00}$"
            ],
            [
              "**Symmetrical Square Wave** ($\\pm V_m$)",
              "$V_m$",
              "$V_m$",
              "$\\mathbf{1.00}$",
              "$\\mathbf{1.00}$"
            ],
            [
              "**Triangular / Sawtooth**",
              "$V_m / \\sqrt{3} \\approx 0.577 V_m$",
              "$V_m / 2 = 0.500 V_m$",
              "$2 / \\sqrt{3} \\approx \\mathbf{1.155}$",
              "$\\sqrt{3} \\approx \\mathbf{1.732}$"
            ]
          ],
          "vars": [
            [
              "$V_m$",
              "peak (maximum) voltage amplitude of the alternating waveform ($\\text{V}$)"
            ],
            [
              "$\\text{Form Factor}$",
              "ratio of root-mean-square (RMS) value to rectified average value ($V_{\\text{rms}} / V_{\\text{avg}}$): $1.11$ for a sine wave and $1.57$ for a half-wave rectified sine"
            ],
            [
              "$\\text{Crest Factor}$",
              "also called peak factor: ratio of peak amplitude to RMS value ($V_m / V_{\\text{rms}}$): $1.414$ for a sine wave and $1.00$ for a square wave"
            ]
          ],
          "note": "A symmetrical square wave is the only standard alternating waveform whose root-mean-square (RMS) value, rectified average value, and peak value are all equal, giving Form Factor = Crest Factor = $1.00$.",
          "problem": "Compare a pure sine wave, a half-wave rectified sine wave, and a symmetrical square wave (all peak $V_m$). Which has Form Factor $= 1.11$, which has Form Factor $= 1.57$, and which has Form Factor $=$ Crest Factor $= 1.00$?",
          "answer": "Pure sine wave: Form Factor $= 1.11$ (Crest Factor $= 1.414$); Half-wave rectified sine: Form Factor $= 1.57$ (Crest Factor $= 2.00$); Symmetrical square wave: Form Factor $=$ Crest Factor $= 1.00$.",
          "walkthrough": "By definition, **Form Factor** is the ratio of root-mean-square (RMS) value to rectified average value ($\\text{FF} = V_{\\text{rms}} / V_{\\text{avg}}$), and **Crest Factor** is the ratio of peak amplitude to RMS value ($\\text{CF} = V_m / V_{\\text{rms}}$).\nFor a **pure sine wave**, $V_{\\text{rms}} = V_m / \\sqrt{2}$ and half-cycle average is $V_{\\text{avg}} = 2V_m / \\pi$, so $\\text{FF} = \\frac{V_m / \\sqrt{2}}{2V_m / \\pi} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$ and $\\text{CF} = \\sqrt{2} \\approx 1.414$.\nFor a **half-wave rectified sine wave**, zero output during the negative half drops $V_{\\text{rms}}$ to $V_m / 2$ and $V_{\\text{avg}}$ to $V_m / \\pi$, giving $\\text{FF} = \\frac{V_m / 2}{V_m / \\pi} = \\frac{\\pi}{2} \\approx 1.57$ and $\\text{CF} = \\frac{V_m}{V_m / 2} = 2.00$.\nFor a **symmetrical square wave** ($\\pm V_m$), its magnitude stays fixed at $V_m$ at every instant, so peak, RMS, and rectified average all equal $V_m$, giving $\\text{FF} = 1.00$ and $\\text{CF} = 1.00$."
        },
        {
          "type": "concept",
          "title": "Sinusoids, RMS, Reactance, Impedance & Admittance",
          "body": "Always check whether an alternating current (AC) problem specifies **peak amplitude ($V_m$)** or **root-mean-square (RMS)** voltage—utility ratings such as $230\\text{ V}$ wall outlets are always RMS unless stated otherwise.",
          "formulas": [
            {
              "label": "Sinusoidal Wave, Angular Frequency & Phase",
              "eq": "\\begin{aligned}v(t) &= V_m \\sin(\\omega t + \\phi) \\\\\\omega &= 2\\pi f = \\frac{2\\pi}{T}, \\quad T = \\frac{1}{f}\\end{aligned}",
              "vars": [
                [
                  "$v(t)$",
                  "instantaneous voltage at elapsed time $t$ seconds ($\\text{V}$)"
                ],
                [
                  "$V_m$",
                  "peak (maximum) voltage amplitude ($\\text{V}$)"
                ],
                [
                  "$\\omega, f, T$",
                  "angular frequency in radians per second ($\\text{rad/s}$), cyclic frequency in hertz ($\\text{Hz} = \\text{cycles/s}$), and period of one complete cycle in seconds ($\\text{s}$)"
                ],
                [
                  "$\\phi$",
                  "phase angle shift in degrees or radians (a positive $+\\phi$ shifts the wave left, meaning it leads in time)"
                ]
              ],
              "steps": [
                "Read the peak amplitude $V_m$ directly from the number in front of $\\sin$, and read angular frequency $\\omega$ from the coefficient multiplying $t$.",
                "Calculate cyclic frequency via $f = \\omega / (2\\pi)$ and cycle period via $T = 1/f$.",
                "Before comparing the phase difference between two waves, convert both to the exact same trigonometric function (`sin` or `cos`) using $\\cos(\\theta) = \\sin(\\theta + 90^\\circ)$."
              ],
              "variations": [
                "**Standard power-grid benchmarks:** On the Philippine $60\\text{ Hz}$ grid, $\\omega = 2\\pi(60) = 120\\pi \\approx 377\\text{ rad/s}$ and $T = 1/60 \\approx 16.67\\text{ ms}$. On a $50\\text{ Hz}$ grid, $\\omega = 100\\pi \\approx 314.2\\text{ rad/s}$ and $T = 20.0\\text{ ms}$.",
                "**Evaluating $v(t)$ at a specific time $t$:** Because $\\omega t$ is in radians while $\\phi$ is usually written in degrees, convert $\\omega t$ to degrees ($\\times 180^\\circ / \\pi$) before adding $\\phi$."
              ],
              "example": "For $v(t) = 170\\sin(377t + 30^\\circ)\\text{ V}$: peak amplitude is $V_m = 170\\text{ V}$, $\\omega = 377\\text{ rad/s}$, frequency is $f = 377 / (2\\pi) \\approx 60.0\\text{ Hz}$, and period is $T = 1/60.0 \\approx 0.01667\\text{ s} = 16.67\\text{ ms}$.",
              "trap": "Never add $\\omega t$ (in radians) directly to $\\phi$ (in degrees) on your calculator—always convert both angles to the same unit first.",
              "problem": "Given $v(t) = 170\\sin(377t + 30^\\circ)\\text{ V}$, identify peak voltage $V_m$, frequency $f$, and period $T$.",
              "answer": "$V_m = 170\\text{ V}$, $f \\approx 60.0\\text{ Hz}$, $T \\approx 16.67\\text{ ms}$.",
              "walkthrough": "Compare the given voltage wave $v(t) = 170\\sin(377t + 30^\\circ)\\text{ V}$ directly against the standard sinusoidal template $v(t) = V_m \\sin(\\omega t + \\phi)$.\nFirst, read off the peak amplitude in front of $\\sin$: $V_m = 170\\text{ V}$.\nSecond, read off the angular frequency multiplying $t$: $\\omega = 377\\text{ rad/s}$. Divide by $2\\pi \\approx 6.2832$ to find frequency in hertz: $f = \\frac{\\omega}{2\\pi} = \\frac{377}{6.2832} \\approx 60.0\\text{ Hz}$.\nThird, take the reciprocal of frequency to find the period of one full cycle: $T = \\frac{1}{f} = \\frac{1}{60.0\\text{ Hz}} \\approx 0.01667\\text{ s} = 16.67\\text{ ms}$."
            },
            {
              "label": "Sine-Wave RMS, Average & Form Factor",
              "eq": "\\begin{aligned}V_{\\text{rms}} &= \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m \\\\V_{\\text{avg}} &= \\frac{2 V_m}{\\pi} \\approx 0.637 V_m \\\\\\text{FF} &= \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = 1.11\\end{aligned}",
              "vars": [
                [
                  "$V_{\\text{rms}}$",
                  "root-mean-square (RMS) effective voltage that delivers the exact same heat to a resistor as a steady DC voltage of the same value ($\\text{V}$)"
                ],
                [
                  "$V_{\\text{avg}}$",
                  "half-cycle (rectified) average voltage ($\\text{V}$); note that the full-cycle average of a pure sine wave is zero"
                ],
                [
                  "$\\text{FF}$",
                  "form factor ($V_{\\text{rms}} / V_{\\text{avg}}$), equal to $1.11$ for any pure sine wave"
                ]
              ],
              "steps": [
                "Divide peak voltage $V_m$ by $\\sqrt{2}$ ($\\approx 1.4142$) to obtain $V_{\\text{rms}}$, or multiply $V_{\\text{rms}}$ by $\\sqrt{2}$ to recover peak $V_m$.",
                "Multiply peak voltage $V_m$ by $2/\\pi$ ($\\approx 0.6366$) to compute the half-cycle average value.",
                "To convert directly between average and RMS on a pure sine wave, use the form factor: $V_{\\text{rms}} = 1.11\\,V_{\\text{avg}}$."
              ],
              "variations": [
                "**Peak-to-peak voltage ($V_{pp}$):** Because $V_{pp} = 2 V_m$, always cut $V_{pp}$ in half first to get peak $V_m$ before dividing by $\\sqrt{2}$.",
                "**Physical meaning of RMS:** An alternating current of $10\\text{ A}_{\\text{rms}}$ produces the exact same average heating power ($I^2 R$) in a resistor as $10\\text{ A}$ of steady direct current."
              ],
              "example": "A pure sine wave with peak $V_m = 170\\text{ V}$ has $V_{\\text{rms}} = 170 / 1.4142 \\approx 120.2\\text{ V}$ and half-cycle average $V_{\\text{avg}} = 340 / \\pi \\approx 108.2\\text{ V}$, checking cleanly via $120.2 / 108.2 = 1.11$.",
              "trap": "The average of a pure sine wave over one **full** cycle is always **$0\\text{ V}$** because its positive and negative halves cancel identically—$2V_m / \\pi$ always refers to the **half-cycle (rectified)** average.",
              "problem": "A pure sine wave has peak voltage $V_m = 170\\text{ V}$. Calculate its RMS voltage, half-cycle average voltage, and full-cycle average voltage.",
              "answer": "$V_{\\text{rms}} \\approx 120.2\\text{ V}$, half-cycle $V_{\\text{avg}} \\approx 108.2\\text{ V}$, full-cycle average $= \\mathbf{0\\text{ V}}$.",
              "walkthrough": "We are given a pure sinusoidal voltage with peak amplitude $V_m = 170\\text{ V}$. Apply the standard sine-wave conversion formulas.\nFirst, compute the root-mean-square (RMS) voltage by dividing peak amplitude by $\\sqrt{2} \\approx 1.4142$: $V_{\\text{rms}} = \\frac{170\\text{ V}}{\\sqrt{2}} \\approx 120.2\\text{ V}$.\nSecond, compute the half-cycle (rectified) average voltage: $V_{\\text{avg}} = \\frac{2 V_m}{\\pi} = \\frac{2(170\\text{ V})}{3.14159} = \\frac{340}{3.14159} \\approx 108.2\\text{ V}$. (Dividing $120.2 / 108.2 = 1.11$ confirms the sine-wave form factor.)\nThird, over one complete full cycle, the positive half-wave and negative half-wave have identical areas with opposite signs, so their sum is exactly **$0\\text{ V}$**."
            },
            {
              "label": "Reactance ($X_L, X_C$) & Complex Impedance ($\\mathbf{Z}$)",
              "eq": "\\begin{aligned}X_L &= 2\\pi f L, \\quad X_C = \\frac{1}{2\\pi f C} \\\\\\mathbf{Z} &= R + j(X_L - X_C) \\\\|\\mathbf{Z}| &= \\sqrt{R^2 + (X_L - X_C)^2}\\end{aligned}",
              "vars": [
                [
                  "$X_L$",
                  "inductive reactance ($\\Omega$); rises linearly with frequency ($0$ at DC; entered as $+j X_L$ in impedance)"
                ],
                [
                  "$X_C$",
                  "capacitive reactance ($\\Omega$); falls inversely with frequency (infinite at DC; entered as $-j X_C$ in impedance)"
                ],
                [
                  "$\\mathbf{Z}$",
                  "total complex AC impedance ($\\Omega$), with phase angle $\\theta = \\tan^{-1}[(X_L - X_C)/R]$"
                ]
              ],
              "steps": [
                "Convert inductance $L$ to henries ($1\\text{ mH} = 10^{-3}\\text{ H}$) and capacitance $C$ to farads ($1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$).",
                "Compute inductive reactance $X_L = 2\\pi f L$ (positive imaginary $+j$) and capacitive reactance $X_C = 1/(2\\pi f C)$ (negative imaginary $-j$).",
                "Combine resistance and net reactance into $\\mathbf{Z} = R + j(X_L - X_C)$, then compute magnitude $|\\mathbf{Z}|$ and angle $\\theta$ (or use your calculator's complex-number, CMPLX, mode)."
              ],
              "variations": [
                "**Phasor Ohm's Law:** $\\mathbf{V} = \\mathbf{I}\\mathbf{Z}$. A positive angle $\\theta > 0$ means the branch is net inductive (current lags voltage); a negative angle $\\theta < 0$ means net capacitive (current leads voltage).",
                "**Adding series AC voltage drops:** Never add voltage magnitudes directly—combine them using Pythagoras: $V_T = \\sqrt{V_R^2 + (V_L - V_C)^2}$."
              ],
              "example": "At $60\\text{ Hz}$, a series branch with $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, and $C = 200\\,\\mu\\text{F}$ has $X_L = 18.85\\,\\Omega$ and $X_C = 13.26\\,\\Omega$. Net reactance is $18.85 - 13.26 = +5.59\\,\\Omega$, giving $\\mathbf{Z} = 10 + j5.59\\,\\Omega = 11.45\\angle 29.2^\\circ\\,\\Omega$.",
              "trap": "Because inductive and capacitive reactances oppose each other in phase by $180^\\circ$, always **subtract** $X_C$ from $X_L$—never add $X_L + X_C$.",
              "problem": "At $60\\text{ Hz}$, a series branch has $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, and $C = 200\\,\\mu\\text{F}$. Compute $X_L$, $X_C$, and total impedance $\\mathbf{Z}$ in polar form.",
              "answer": "$X_L = 18.85\\,\\Omega$, $X_C = 13.26\\,\\Omega$; $\\mathbf{Z} = 10 + j5.59\\,\\Omega = 11.45\\angle 29.2^\\circ\\,\\Omega$ (inductive).",
              "walkthrough": "We are given frequency $f = 60\\text{ Hz}$ (so $\\omega = 2\\pi f = 120\\pi \\approx 376.99\\text{ rad/s}$), resistance $R = 10\\,\\Omega$, inductance $L = 50\\text{ mH} = 0.050\\text{ H}$, and capacitance $C = 200\\,\\mu\\text{F} = 200\\times 10^{-6}\\text{ F}$.\nFirst, calculate inductive reactance: $X_L = 2\\pi f L = (376.99\\text{ rad/s})(0.050\\text{ H}) \\approx 18.85\\,\\Omega$.\nSecond, calculate capacitive reactance: first find $2\\pi f C = (376.99)(200\\times 10^{-6}) = 0.07540\\text{ S}$, then invert to get $X_C = \\frac{1}{0.07540} \\approx 13.26\\,\\Omega$.\nThird, subtract $X_C$ from $X_L$ to get net reactance: $X_{\\text{net}} = 18.85 - 13.26 = +5.59\\,\\Omega$ (positive, so the branch is net **inductive**). That gives rectangular impedance $\\mathbf{Z} = 10 + j5.59\\,\\Omega$.\nFinally, convert to polar form: magnitude is $|\\mathbf{Z}| = \\sqrt{10^2 + 5.59^2} = \\sqrt{100 + 31.21} = \\sqrt{131.21} \\approx 11.45\\,\\Omega$, and phase angle is $\\theta = \\tan^{-1}(5.59 / 10) = \\tan^{-1}(0.559) \\approx 29.2^\\circ$, yielding $\\mathbf{Z} = 11.45\\angle 29.2^\\circ\\,\\Omega$."
            },
            {
              "label": "Admittance ($\\mathbf{Y}$), Conductance ($G$) & Susceptance ($B$)",
              "eq": "\\begin{aligned}\\mathbf{Y} &= \\frac{1}{\\mathbf{Z}} = G + j B \\;\\;(\\text{Siemens, S}) \\\\G &= \\frac{R}{R^2 + X^2}, \\quad B = \\frac{-X}{R^2 + X^2}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{Y}$",
                  "admittance: how easily alternating current flows through a branch, measured in siemens ($\\text{S}$, formerly mhos, $\\mho$)"
                ],
                [
                  "$G$",
                  "conductance (real part of $\\mathbf{Y}$, in $\\text{S}$); note that $G \\neq 1/R$ whenever reactance $X$ is nonzero"
                ],
                [
                  "$B$",
                  "susceptance (imaginary part of $\\mathbf{Y}$, in $\\text{S}$): negative ($-j B_L$) for inductive branches and positive ($+j B_C$) for capacitive branches"
                ]
              ],
              "steps": [
                "When analyzing parallel AC branches, convert each branch impedance to admittance using $\\mathbf{Y}_i = 1 / \\mathbf{Z}_i$.",
                "Add parallel admittances directly: $\\mathbf{Y}_{\\text{tot}} = \\mathbf{Y}_1 + \\mathbf{Y}_2 + \\dots$, and find total current via $\\mathbf{I}_T = \\mathbf{V} \\mathbf{Y}_{\\text{tot}}$.",
                "Invert back if equivalent impedance is needed: $\\mathbf{Z}_{\\text{eq}} = 1 / \\mathbf{Y}_{\\text{tot}}$."
              ],
              "variations": [
                "**Sign reversal on susceptance:** An **inductive** branch ($R + j X_L$) always converts to **negative** susceptance ($G - j B_L$), while a **capacitive** branch ($R - j X_C$) converts to **positive** susceptance ($G + j B_C$).",
                "**Converting admittance back to series impedance:** Rationalizing $1/(G + jB)$ gives $R = G / (G^2 + B^2)$ and $X = -B / (G^2 + B^2)$."
              ],
              "example": "For $\\mathbf{Z} = 6 + j8\\,\\Omega$, compute $R^2 + X^2 = 36 + 64 = 100\\,\\Omega^2$. Then $G = 6/100 = 0.06\\text{ S}$ and $B = -8/100 = -0.08\\text{ S}$, giving $\\mathbf{Y} = 0.06 - j0.08\\text{ S}$.",
              "trap": "For any complex impedance $\\mathbf{Z} = R + jX$, conductance is $G = R / (R^2 + X^2)$—never $1/R$.",
              "problem": "Convert the series inductive impedance $\\mathbf{Z} = 6 + j8\\,\\Omega$ into its equivalent admittance $\\mathbf{Y} = G + jB$, and explain why $G \\neq 1/6\\text{ S}$.",
              "answer": "$\\mathbf{Y} = 0.06 - j0.08\\text{ S}$ ($G = 0.06\\text{ S}$, $B = -0.08\\text{ S}$).",
              "walkthrough": "We are given a series inductive impedance $\\mathbf{Z} = 6 + j8\\,\\Omega$ (so $R = 6\\,\\Omega$ and $X = +8\\,\\Omega$) and asked for its admittance $\\mathbf{Y} = 1/\\mathbf{Z}$.\nMultiply numerator and denominator by the complex conjugate $(6 - j8)$ to remove $j$ from the denominator: $\\mathbf{Y} = \\frac{1}{6 + j8} \\cdot \\frac{6 - j8}{6 - j8} = \\frac{6 - j8}{6^2 + 8^2}$.\nEvaluate the denominator: $6^2 + 8^2 = 36 + 64 = 100\\,\\Omega^2$. Split into real and imaginary parts: $G = \\frac{6}{100} = 0.06\\text{ S}$ and $B = \\frac{-8}{100} = -0.08\\text{ S}$, giving $\\mathbf{Y} = 0.06 - j0.08\\text{ S}$.\nNotice why $G \\neq 1/6\\text{ S}$: taking the reciprocal of a complex number divides by the squared **magnitude** $R^2 + X^2 = 100$, not by $R^2 = 36$ alone, and the inductive $+j8$ flips to negative susceptance $-j0.08\\text{ S}$."
            },
            {
              "label": "Effective RMS of Combined DC + AC or Harmonics",
              "eq": "I_{\\text{rms}} = \\sqrt{I_{\\text{DC}}^2 + I_{1,\\text{rms}}^2 + I_{2,\\text{rms}}^2 + \\dots}",
              "vars": [
                [
                  "$I_{\\text{rms}}$",
                  "true effective root-mean-square (RMS) heating current of a combined or non-sinusoidal wave ($\\text{A}$)"
                ],
                [
                  "$I_{\\text{DC}}$",
                  "steady direct current (DC) offset component ($\\text{A}$)"
                ],
                [
                  "$I_{1,\\text{rms}}, I_{2,\\text{rms}}$",
                  "RMS values of each distinct-frequency AC harmonic ($I_{k,\\text{rms}} = I_{k,m} / \\sqrt{2}$)"
                ]
              ],
              "steps": [
                "Keep the steady DC term exactly as written—never divide a DC value by $\\sqrt{2}$.",
                "Divide each AC sine or cosine **peak** amplitude $I_{k,m}$ by $\\sqrt{2}$ to convert it to RMS.",
                "Square every term, sum them together, and take the square root."
              ],
              "variations": [
                "**Exception for identical frequencies:** If two sine/cosine waves share the **exact same frequency**, combine them as phasors (vector addition) first before computing RMS—do not sum their squares separately.",
                "**Total heating power in a resistor:** Power simply equals $P = I_{\\text{rms}}^2 R = I_{\\text{DC}}^2 R + I_{1,\\text{rms}}^2 R + \\dots$ because different frequencies do not interact over a full cycle."
              ],
              "example": "For $i(t) = 3 + 4\\sin(\\omega t)\\text{ A}$, the DC term is $3\\text{ A}$ and the AC RMS term is $4 / \\sqrt{2} \\approx 2.828\\text{ A}$. Squaring and summing gives $3^2 + (4/\\sqrt{2})^2 = 9 + 16/2 = 9 + 8 = 17$, so $I_{\\text{rms}} = \\sqrt{17} \\approx 4.12\\text{ A}$.",
              "trap": "Forgetting to divide the AC peak ($4\\text{ A}$) by $\\sqrt{2}$ gives the wrong answer $\\sqrt{3^2 + 4^2} = 5\\text{ A}$—a favorite exam distractor.",
              "problem": "A resistor carries the non-sinusoidal current $i(t) = 3 + 4\\sin(\\omega t)\\text{ A}$. Find the true effective (RMS) current.",
              "answer": "**$4.12\\text{ A}$** ($\\sqrt{17}\\text{ A}$).",
              "walkthrough": "The current wave $i(t) = 3 + 4\\sin(\\omega t)\\text{ A}$ combines a steady direct current (DC) component ($I_{\\text{DC}} = 3\\text{ A}$) with a single alternating current (AC) sinusoid of peak amplitude $I_m = 4\\text{ A}$. Because DC and AC operate at different frequencies ($0\\text{ Hz}$ versus $\\omega$), their root-mean-square (RMS) values combine in quadrature.\nFirst, keep the DC term as-is: $I_{\\text{DC}}^2 = 3^2 = 9\\text{ A}^2$.\nSecond, convert the AC peak amplitude to RMS by dividing by $\\sqrt{2}$: $I_{\\text{AC,rms}} = \\frac{4}{\\sqrt{2}} \\approx 2.828\\text{ A}$. Squaring this gives $I_{\\text{AC,rms}}^2 = \\frac{4^2}{2} = \\frac{16}{2} = 8\\text{ A}^2$.\nThird, sum the squares and take the square root: $I_{\\text{rms}} = \\sqrt{9 + 8} = \\sqrt{17} \\approx 4.12\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-ac-power",
      "heading": "4. AC Power Triangle, Complex Power & Power Factor Correction",
      "lead": "In alternating current (AC) circuits, only real power ($P$) performs actual work or produces heat. Reactive power ($Q$) bounces back and forth sustaining magnetic or electric fields, forcing utilities to size wires and transformers for total apparent power ($S$).",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Triangle, Complex Power & Sizing Power Factor Capacitors",
          "body": "Every AC load maps cleanly onto a right triangle with horizontal leg $P$ (real power in watts), vertical leg $Q$ (reactive power in volt-amperes reactive, VAR), and hypotenuse $S$ (apparent power in volt-amperes, VA).",
          "formulas": [
            {
              "label": "Real ($P$), Reactive ($Q$) & Apparent ($S$) Power",
              "eq": "\\begin{aligned}P &= V I \\cos\\theta \\;\\;(\\text{W}) \\\\Q &= V I \\sin\\theta \\;\\;(\\text{VAR}) \\\\S &= V I = \\sqrt{P^2 + Q^2} \\;\\;(\\text{VA})\\end{aligned}",
              "diagram": {
                "id": "ckt-power-triangle",
                "caption": "The AC power triangle links real power P (horizontal), reactive power Q (vertical), and apparent power S (hypotenuse) through the power-factor angle theta."
              },
              "vars": [
                [
                  "$P$",
                  "real (active) power converted into mechanical work or heat, in watts ($\\text{W}$) or kilowatts ($\\text{kW}$)"
                ],
                [
                  "$Q$",
                  "reactive power oscillating in magnetic coils ($+Q$, lagging) or capacitors ($-Q$, leading), in volt-amperes reactive ($\\text{VAR}$ or $\\text{kVAR}$)"
                ],
                [
                  "$S$",
                  "apparent power that sets cable and transformer current ratings, in volt-amperes ($\\text{VA}$ or $\\text{kVA}$)"
                ],
                [
                  "$V, I, \\theta$",
                  "root-mean-square (RMS) voltage ($\\text{V}$), RMS current ($\\text{A}$), and phase angle $\\theta = \\theta_V - \\theta_I$"
                ]
              ],
              "steps": [
                "Verify that $V$ and $I$ are **root-mean-square (RMS)** values; if peak values $V_m$ and $I_m$ are given instead, include a $1/2$ factor ($P = \\frac{1}{2} V_m I_m \\cos\\theta$).",
                "Multiply $S = VI$ first, then multiply $S$ by power factor $\\cos\\theta$ to find $P$ and by $\\sin\\theta$ to find $Q$.",
                "Assign $+Q$ for inductive (lagging) loads and $-Q$ for capacitive (leading) loads."
              ],
              "variations": [
                "**Finding $Q$ directly from $P$ and power factor:** Compute $\\theta = \\cos^{-1}(\\text{PF})$ and use the triangle tangent identity $Q = P \\tan\\theta$.",
                "**Pure elements:** A pure resistor has $Q = 0$ and $\\text{PF} = 1$; a pure ideal inductor or capacitor has $P = 0$ and $\\text{PF} = 0$."
              ],
              "example": "A single-phase motor taking $10\\text{ A}_{\\text{rms}}$ at $230\\text{ V}_{\\text{rms}}$ and $0.80$ lagging power factor has $S = 230(10) = 2{,}300\\text{ VA}$, $P = 2{,}300(0.80) = 1{,}840\\text{ W}$, and $\\sin\\theta = \\sqrt{1 - 0.80^2} = 0.60$, giving $Q = +2{,}300(0.60) = +1{,}380\\text{ VAR}$.",
              "trap": "Never plug peak amplitudes $V_m$ and $I_m$ into $VI\\cos\\theta$ without dividing by $2$.",
              "problem": "A single-phase motor draws $10\\text{ A}_{\\text{rms}}$ at $230\\text{ V}_{\\text{rms}}$ and $0.80$ lagging PF. Compute apparent power $S$, real power $P$, and reactive power $Q$.",
              "answer": "$S = 2{,}300\\text{ VA}$, $P = 1{,}840\\text{ W}$, $Q = +1{,}380\\text{ VAR}$ (lagging).",
              "walkthrough": "We are given root-mean-square (RMS) voltage $V = 230\\text{ V}$, RMS current $I = 10\\text{ A}$, and a lagging power factor ($\\text{PF}$) of $\\cos\\theta = 0.80$. Because $V$ and $I$ are already RMS, we apply the power-triangle equations directly.\nFirst, compute apparent power: $S = VI = (230\\text{ V})(10\\text{ A}) = 2{,}300\\text{ VA}$.\nSecond, compute real power: $P = S\\cos\\theta = (2{,}300\\text{ VA})(0.80) = 1{,}840\\text{ W}$.\nThird, find $\\sin\\theta$ from $\\cos\\theta = 0.80$: $\\sin\\theta = \\sqrt{1 - 0.80^2} = \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.60$. Because the motor is inductive (lagging), reactive power is positive: $Q = +S\\sin\\theta = +(2{,}300\\text{ VA})(0.60) = +1{,}380\\text{ VAR}$."
            },
            {
              "label": "Complex Power ($\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$) & Power Factor",
              "eq": "\\begin{aligned}\\mathbf{S} &= \\mathbf{V}\\mathbf{I}^{\\ast} = P + j Q \\\\\\text{PF} &= \\cos(\\theta_V - \\theta_I) = \\frac{P}{S}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{S}$",
                  "complex power phasor whose real part is $P$ and imaginary part is $Q$ ($\\text{VA}$)"
                ],
                [
                  "$\\mathbf{I}^*$",
                  "complex **conjugate** of the root-mean-square (RMS) current phasor, formed by reversing the sign of the current angle ($I\\angle\\theta_I$ becomes $I\\angle -\\theta_I$)"
                ],
                [
                  "$\\text{PF}$",
                  "power factor (ranging from $0$ to $1$); always specify whether it is **lagging** ($+Q$) or **leading** ($-Q$)"
                ]
              ],
              "steps": [
                "Express voltage $\\mathbf{V}$ and current $\\mathbf{I}$ as RMS polar phasors ($V\\angle\\theta_V$ and $I\\angle\\theta_I$).",
                "Conjugate the current phasor by flipping the sign of its angle: $\\mathbf{I}^* = I\\angle -\\theta_I$.",
                "Multiply magnitudes and add the new angles to get $\\mathbf{S} = (VI)\\angle(\\theta_V - \\theta_I)$, then convert to rectangular form $P + jQ$."
              ],
              "variations": [
                "**Using impedance directly:** Complex power also equals $\\mathbf{S} = I_{\\text{rms}}^2 \\mathbf{Z}$ or $\\mathbf{S} = V_{\\text{rms}}^2 / \\mathbf{Z}^*$ (remember the conjugate on $\\mathbf{Z}^*$ when working from voltage).",
                "**Reading lagging versus leading from the sign of $Q$:** A positive imaginary term ($+jQ$) indicates an inductive **lagging** load; a negative imaginary term ($-jQ$) indicates a capacitive **leading** load."
              ],
              "example": "With RMS phasors $\\mathbf{V} = 120\\angle 30^\\circ\\text{ V}$ and $\\mathbf{I} = 5\\angle -20^\\circ\\text{ A}$, first conjugate current to $\\mathbf{I}^* = 5\\angle +20^\\circ\\text{ A}$. Multiplying gives $\\mathbf{S} = 600\\angle 50^\\circ\\text{ VA} = 600\\cos 50^\\circ + j 600\\sin 50^\\circ = 385.7\\text{ W} + j459.6\\text{ VAR}$ (lagging).",
              "trap": "Multiplying $\\mathbf{V}\\mathbf{I}$ without conjugating $\\mathbf{I}$ adds $30^\\circ + (-20^\\circ) = 10^\\circ$ instead of subtracting $30^\\circ - (-20^\\circ) = 50^\\circ$, producing completely wrong $P$ and $Q$.",
              "problem": "An AC load has RMS terminal voltage $\\mathbf{V} = 120\\angle 30^\\circ\\text{ V}$ and current $\\mathbf{I} = 5\\angle -20^\\circ\\text{ A}$. Compute complex power $\\mathbf{S} = P + jQ$ and state whether the load is lagging or leading.",
              "answer": "$\\mathbf{S} = 600\\angle 50^\\circ\\text{ VA} = 385.7\\text{ W} + j459.6\\text{ VAR}$ (**lagging**).",
              "walkthrough": "We are given root-mean-square (RMS) phasors $\\mathbf{V} = 120\\angle 30^\\circ\\text{ V}$ and $\\mathbf{I} = 5\\angle -20^\\circ\\text{ A}$. Apply the complex power definition $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$.\nFirst, form the complex conjugate of the current phasor by flipping the sign of its angle: $\\mathbf{I}^* = 5\\angle +20^\\circ\\text{ A}$.\nNext, multiply $\\mathbf{V}$ and $\\mathbf{I}^*$ in polar form (multiply magnitudes and add angles): $\\mathbf{S} = (120 \\times 5)\\angle(30^\\circ + 20^\\circ) = 600\\angle 50^\\circ\\text{ VA}$.\nNow convert to rectangular form $P + jQ$: $P = 600\\cos 50^\\circ = 600(0.64279) \\approx 385.7\\text{ W}$ and $Q = 600\\sin 50^\\circ = 600(0.76604) \\approx +459.6\\text{ VAR}$. Because $Q$ is positive ($+459.6\\text{ VAR}$, meaning current lags voltage by $50^\\circ$), the load is **lagging** (inductive)."
            },
            {
              "label": "Capacitor Sizing for Power Factor Correction",
              "eq": "\\begin{aligned}Q_C &= P(\\tan\\theta_1 - \\tan\\theta_2) \\\\C &= \\frac{Q_C}{2\\pi f V_{\\text{rms}}^2}\\end{aligned}",
              "vars": [
                [
                  "$Q_C$",
                  "reactive power required from the parallel capacitor bank to reduce lagging reactive demand ($\\text{VAR}$ or $\\text{kVAR}$)"
                ],
                [
                  "$P$",
                  "real power of the load, which stays **unchanged** when an ideal capacitor is connected in parallel ($\\text{W}$ or $\\text{kW}$)"
                ],
                [
                  "$\\theta_1, \\theta_2$",
                  "original power-factor angle $\\cos^{-1}(\\text{PF}_1)$ and target power-factor angle $\\cos^{-1}(\\text{PF}_2)$"
                ],
                [
                  "$C, f, V_{\\text{rms}}$",
                  "required parallel capacitance ($\\text{F}$), supply frequency ($\\text{Hz}$), and root-mean-square (RMS) voltage across the capacitor ($\\text{V}$)"
                ]
              ],
              "steps": [
                "Compute the original angle $\\theta_1 = \\cos^{-1}(\\text{PF}_1)$ and the desired angle $\\theta_2 = \\cos^{-1}(\\text{PF}_2)$ (enter $\\theta_2$ as **negative** if the target power factor is leading).",
                "Calculate required capacitor reactive power: $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$.",
                "Convert $Q_C$ to $\\text{VAR}$ (multiply $\\text{kVAR}$ by $1{,}000$) and divide by $2\\pi f V_{\\text{rms}}^2$ to find capacitance $C$ in farads."
              ],
              "variations": [
                "**Three-phase capacitor bank:** Total reactive power is $Q_{C,3\\phi} = P_{3\\phi}(\\tan\\theta_1 - \\tan\\theta_2)$, so each phase supplies $Q_{C,\\phi} = Q_{C,3\\phi} / 3$. Delta-wired capacitors see full line voltage $V_L$ and require only **$1/3$ the capacitance per phase** of Wye-wired capacitors (which see $V_L / \\sqrt{3}$).",
                "**Supply line-current savings:** Raising power factor from $\\text{PF}_1$ to $\\text{PF}_2$ at constant real power $P$ reduces supply current by the ratio $I_2 / I_1 = \\text{PF}_1 / \\text{PF}_2$."
              ],
              "example": "A $10\\text{ kW}$, $230\\text{ V}$, $60\\text{ Hz}$ load at $0.70$ lagging power factor ($\\theta_1 = 45.57^\\circ$, $\\tan\\theta_1 = 1.0202$) corrected to $0.95$ lagging ($\\theta_2 = 18.19^\\circ$, $\\tan\\theta_2 = 0.3287$) requires $Q_C = 10(1.0202 - 0.3287) = 6.915\\text{ kVAR}$ and $C = 6{,}915 / [2\\pi(60)(230^2)] \\approx 346.8\\,\\mu\\text{F}$.",
              "trap": "Connecting a parallel capacitor reduces net reactive power $Q$, apparent power $S$, and supply line current—it does **not** alter the motor's own real power $P$ or the current flowing inside the motor itself.",
              "problem": "A $10\\text{ kW}$, $230\\text{ V}$, $60\\text{ Hz}$ inductive load operates at $0.70$ lagging PF. Find the parallel capacitor kVAR ($Q_C$) and capacitance ($C$) needed to raise supply PF to $0.95$ lagging—and state whether the motor's own real power $P$ changes.",
              "answer": "$Q_C \\approx 6.92\\text{ kVAR}$, $C \\approx 346.8\\,\\mu\\text{F}$; motor real power $P$ stays **unchanged** at $10\\text{ kW}$.",
              "walkthrough": "We are given a single-phase inductive load drawing $P = 10\\text{ kW}$ at $V_{\\text{rms}} = 230\\text{ V}$ and $f = 60\\text{ Hz}$, moving from initial power factor $\\text{PF}_1 = 0.70$ lagging to target power factor $\\text{PF}_2 = 0.95$ lagging.\nFirst, find both power-factor angles and their tangents: $\\theta_1 = \\cos^{-1}(0.70) \\approx 45.57^\\circ$, giving $\\tan\\theta_1 = 1.0202$; $\\theta_2 = \\cos^{-1}(0.95) \\approx 18.19^\\circ$, giving $\\tan\\theta_2 = 0.3287$.\nNext, calculate the required capacitor reactive power: $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2) = 10\\text{ kW}(1.0202 - 0.3287) = 10(0.6915) = 6.915\\text{ kVAR} \\approx 6.92\\text{ kVAR}$ ($6{,}915\\text{ VAR}$).\nNow compute the denominator for capacitance: $2\\pi f V_{\\text{rms}}^2 = 2\\pi(60\\text{ Hz})(230\\text{ V})^2 = (376.99)(52{,}900) = 1.9943\\times 10^7\\text{ V}^2/\\text{s}$. Dividing gives $C = \\frac{6{,}915.2}{1.9943\\times 10^7} \\approx 3.4675\\times 10^{-4}\\text{ F} \\approx 346.8\\,\\mu\\text{F}$.\nBecause the capacitor is wired in parallel across the supply terminals, the motor's own terminal voltage and shaft load are unaffected, so its real power stays **unchanged** at $10\\text{ kW}$."
            },
            {
              "label": "Combining Multiple AC Loads (Boucherot's Method)",
              "eq": "\\begin{aligned}P_T &= \\sum P_i, \\quad Q_T = \\sum Q_i \\\\S_T &= \\sqrt{P_T^2 + Q_T^2}, \\quad \\text{PF}_T = \\frac{P_T}{S_T}\\end{aligned}",
              "vars": [
                [
                  "$P_T, Q_T$",
                  "total real power ($\\text{W}$ or $\\text{kW}$) and algebraic sum of signed reactive powers ($+Q$ for lagging, $-Q$ for leading, in $\\text{VAR}$ or $\\text{kVAR}$)"
                ],
                [
                  "$S_T$",
                  "combined apparent power ($\\text{VA}$ or $\\text{kVA}$); never add $S_1 + S_2$ directly unless all loads have the exact same power factor"
                ],
                [
                  "$\\text{PF}_T$",
                  "overall system power factor (lagging whenever $Q_T > 0$; leading whenever $Q_T < 0$)"
                ]
              ],
              "steps": [
                "Break every individual load into its real power $P_i$ and signed reactive power $Q_i$ (positive for lagging induction motors, negative for capacitors or over-excited synchronous motors, and zero for purely resistive heaters).",
                "Sum all real powers separately to get $P_T$, and sum all signed reactive powers separately to get $Q_T$.",
                "Recombine them with the Pythagorean theorem: $S_T = \\sqrt{P_T^2 + Q_T^2}$ and $\\text{PF}_T = P_T / S_T$."
              ],
              "variations": [
                "**Total feeder current:** Once $S_T$ is known, calculate total line current via $I_T = S_T / V$ (single-phase) or $I_L = S_T / (\\sqrt{3} V_L)$ (balanced three-phase).",
                "**Adding an over-excited synchronous motor:** Its real input power adds to $P_T$, while its leading $-Q$ subtracts from $Q_T$ to improve overall power factor."
              ],
              "example": "Load A draws $4\\text{ kW} + j3\\text{ kVAR}$ and Load B draws $6\\text{ kW} - j1\\text{ kVAR}$. Adding horizontally and vertically gives $P_T = 10\\text{ kW}$ and $Q_T = +2\\text{ kVAR}$, so $S_T = \\sqrt{10^2 + 2^2} = \\sqrt{104} \\approx 10.20\\text{ kVA}$ and $\\text{PF}_T = 10 / 10.198 \\approx 0.981$ lagging.",
              "trap": "Never add apparent power ratings ($S_1 + S_2$) arithmetically when loads have different power factors—always sum $P$ values and signed $Q$ values first.",
              "problem": "Two parallel loads draw $\\mathbf{S}_A = 4\\text{ kW} + j3\\text{ kVAR}$ and $\\mathbf{S}_B = 6\\text{ kW} - j1\\text{ kVAR}$. Find total real power $P_T$, reactive power $Q_T$, apparent power $S_T$, and overall power factor.",
              "answer": "$P_T = 10\\text{ kW}$, $Q_T = +2\\text{ kVAR}$, $S_T \\approx 10.20\\text{ kVA}$, $\\text{PF}_T \\approx 0.981$ lagging.",
              "walkthrough": "We are combining two parallel loads with different power-factor angles: $\\mathbf{S}_A = 4 + j3\\text{ kVA}$ (lagging) and $\\mathbf{S}_B = 6 - j1\\text{ kVA}$ (leading). By Boucherot's method, real powers add directly and reactive powers add algebraically with their signs.\nFirst, sum real powers: $P_T = 4\\text{ kW} + 6\\text{ kW} = 10\\text{ kW}$.\nSecond, sum signed reactive powers: $Q_T = +3\\text{ kVAR} + (-1\\text{ kVAR}) = +2\\text{ kVAR}$. Because $Q_T$ is positive, the combined plant load remains **lagging**.\nThird, compute total apparent power from the right triangle: $S_T = \\sqrt{P_T^2 + Q_T^2} = \\sqrt{10^2 + 2^2} = \\sqrt{100 + 4} = \\sqrt{104} \\approx 10.20\\text{ kVA}$.\nFinally, divide real power by apparent power for overall power factor: $\\text{PF}_T = \\frac{10}{10.198} \\approx 0.981$ lagging."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-transients-resonance",
      "heading": "5. RL/RC/RLC Transients & Series/Parallel Resonance",
      "lead": "When a switch changes state, capacitors prevent instantaneous jumps in voltage and inductors prevent instantaneous jumps in current, producing smooth exponential transients. In AC circuits, when inductive reactance equals capacitive reactance ($X_L = X_C$), the circuit reaches **resonance**.",
      "blocks": [
        {
          "type": "concept",
          "title": "First-Order & Second-Order Switching Transients",
          "body": "One universal first-order switching equation solves every single-energy resistor-capacitor (RC) and resistor-inductor (RL) transient—whether charging, discharging, or switching between two different sources.",
          "formulas": [
            {
              "label": "Universal First-Order Transient & Time Constant ($\\tau$)",
              "eq": "\\begin{aligned}\\tau_{RC} &= R_{\\text{th}} C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}} \\\\x(t) &= x(\\infty) + \\left[x(0^+) - x(\\infty)\\right] e^{-t/\\tau}\\end{aligned}",
              "diagram": {
                "id": "ckt-rc-rl-transient",
                "caption": "A first-order RC or RL switching transient rises or decays exponentially, completing 63.2% of its total transition after one time constant and 99.3% after five time constants."
              },
              "vars": [
                [
                  "$\\tau$",
                  "time constant in seconds ($\\text{s}$): the elapsed time required to complete $63.2\\%$ ($1 - e^{-1}$) of the total transition"
                ],
                [
                  "$R_{\\text{th}}$",
                  "Thevenin resistance seen looking out from the capacitor or inductor terminals **after** the switch moves ($\\Omega$)"
                ],
                [
                  "$x(0^+)$",
                  "initial capacitor voltage $v_C(0^+)$ or inductor current $i_L(0^+)$ immediately after switching"
                ],
                [
                  "$x(\\infty)$",
                  "final steady-state value long after switching (in DC steady state, a capacitor acts as an open circuit and an inductor acts as a short circuit)"
                ]
              ],
              "steps": [
                "Inspect the circuit just before switching ($t = 0^-$) with $C$ open and $L$ shorted to find $v_C(0^-)$ or $i_L(0^-)$. By energy continuity, $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$.",
                "Inspect the **post-switch** circuit ($t > 0$) to find both the final steady-state value $x(\\infty)$ and the Thevenin resistance $R_{\\text{th}}$ seen by $C$ or $L$, then calculate $\\tau$.",
                "Substitute $x(0^+)$, $x(\\infty)$, and $\\tau$ into $x(t) = x(\\infty) + [x(0^+) - x(\\infty)] e^{-t/\\tau}$."
              ],
              "variations": [
                "**Solving for elapsed time $t$:** Rearrange the exponential equation to $t = \\tau \\ln\\!\\left(\\frac{x(0^+) - x(\\infty)}{x(t) - x(\\infty)}\\right)$.",
                "**Practical steady-state milestone ($5\\tau$):** After $5\\tau$, $e^{-5} \\approx 0.0067$, meaning the circuit has completed **$99.3\\%$** of its change and is treated as fully settled."
              ],
              "example": "An uncharged $50\\,\\mu\\text{F}$ capacitor charges through $R = 10\\text{ k}\\Omega$ from $20\\text{ V}$ DC: $\\tau = (10{,}000)(50\\times 10^{-6}) = 0.50\\text{ s}$, $v_C(0^+) = 0\\text{ V}$, and $v_C(\\infty) = 20\\text{ V}$. At $t = 0.50\\text{ s}$ ($1\\tau$), $v_C = 20(1 - 0.3679) \\approx 12.64\\text{ V}$. For an RL coil with $R = 4\\,\\Omega$ and $L = 0.8\\text{ H}$, $\\tau = 0.8 / 4 = 0.20\\text{ s}$.",
              "trap": "Always evaluate $R_{\\text{th}}$ in the **post-switch** circuit ($t > 0$), never the pre-switch circuit—and remember $\\tau_{RL} = L / R_{\\text{th}}$, not $L R_{\\text{th}}$.",
              "problem": "An uncharged $50\\,\\mu\\text{F}$ capacitor is switched onto a $20\\text{ V}$ DC source through $R = 10\\text{ k}\\Omega$. Find the time constant $\\tau$, the voltage at $t = 0.5\\text{ s}$, and the initial charging current $i_C(0^+)$ right after closing the switch.",
              "answer": "$\\tau = 0.50\\text{ s}$, $v_C(0.5\\text{ s}) \\approx 12.64\\text{ V}$, and $i_C(0^+) = 2.0\\text{ mA}$.",
              "walkthrough": "We have a series resistor-capacitor (RC) charging circuit with $C = 50\\,\\mu\\text{F} = 50\\times 10^{-6}\\text{ F}$, $R = 10\\text{ k}\\Omega = 10{,}000\\,\\Omega$, and DC source $V_s = 20\\text{ V}$.\nFirst, calculate the time constant: $\\tau = RC = (10{,}000\\,\\Omega)(50\\times 10^{-6}\\text{ F}) = 0.50\\text{ s}$.\nSecond, find the initial charging current right after closing the switch ($t = 0^+$). Because the capacitor was initially uncharged ($v_C(0^-) = 0\\text{ V}$) and capacitor voltage cannot jump instantaneously, $v_C(0^+) = 0\\text{ V}$ (acting momentarily like a short circuit). All $20\\text{ V}$ drops across the $10\\text{ k}\\Omega$ resistor, giving $i_C(0^+) = \\frac{20\\text{ V}}{10{,}000\\,\\Omega} = 2.0\\times 10^{-3}\\text{ A} = 2.0\\text{ mA}$.\nThird, find capacitor voltage at $t = 0.50\\text{ s}$. With $v_C(0^+) = 0\\text{ V}$ and final voltage $v_C(\\infty) = 20\\text{ V}$, notice that $t / \\tau = 0.50 / 0.50 = 1$, so $e^{-1} \\approx 0.36788$. Substituting gives $v_C(0.5\\text{ s}) = 20 + (0 - 20)e^{-1} = 20(1 - 0.36788) = 20(0.63212) \\approx 12.64\\text{ V}$."
            },
            {
              "label": "Second-Order RLC Damping ($\\alpha$ vs. $\\omega_0$)",
              "eq": "\\begin{aligned}\\alpha_{\\text{ser}} &= \\frac{R}{2L}, \\quad \\alpha_{\\text{par}} = \\frac{1}{2 R C} \\\\\\omega_0 &= \\frac{1}{\\sqrt{LC}}, \\quad \\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}\\end{aligned}",
              "vars": [
                [
                  "$\\alpha$",
                  "neper (damping) frequency in nepers per second ($\\text{Np/s}$ or $\\text{s}^{-1}$), measuring how quickly oscillation energy dissipates in resistor $R$"
                ],
                [
                  "$\\omega_0$",
                  "undamped natural resonant frequency in radians per second ($\\text{rad/s}$)"
                ],
                [
                  "$\\omega_d$",
                  "damped ringing frequency ($\\text{rad/s}$) observed whenever the circuit is underdamped ($\\alpha < \\omega_0$)"
                ]
              ],
              "steps": [
                "Check whether $R$, $L$, and $C$ are wired in **series** ($\\alpha = R / (2L)$) or in **parallel** ($\\alpha = 1 / (2RC)$).",
                "Calculate the undamped natural frequency $\\omega_0 = 1 / \\sqrt{LC}$ (identical for both series and parallel RLC circuits).",
                "Compare $\\alpha$ against $\\omega_0$: if **$\\alpha > \\omega_0$**, the circuit is **overdamped** (sluggish, two real roots); if **$\\alpha = \\omega_0$**, it is **critically damped** (fastest return without overshoot); if **$\\alpha < \\omega_0$**, it is **underdamped** (oscillates at $\\omega_d$)."
              ],
              "variations": [
                "**Critical damping resistance:** Setting $\\alpha = \\omega_0$ yields $R_{\\text{crit}} = 2\\sqrt{L/C}$ for a series RLC circuit, and $R_{\\text{crit}} = \\frac{1}{2}\\sqrt{L/C}$ for a parallel RLC circuit.",
                "**Double-energy transients:** Any circuit containing both an inductor and a capacitor stores two independent forms of energy and obeys a second-order ordinary differential equation (ODE)."
              ],
              "example": "A series RLC circuit with $R = 20\\,\\Omega$, $L = 0.10\\text{ H}$, and $C = 100\\,\\mu\\text{F}$ has $\\alpha = 20 / (2 \\times 0.10) = 100\\text{ s}^{-1}$ and $\\omega_0 = 1 / \\sqrt{0.10 \\times 10^{-4}} = 1 / \\sqrt{10^{-5}} \\approx 316.2\\text{ rad/s}$. Because $100 < 316.2$, it is **underdamped**.",
              "trap": "Increasing resistance $R$ makes a **series** RLC circuit **more** damped ($\\alpha \\propto R$), whereas increasing $R$ makes a **parallel** RLC circuit **less** damped ($\\alpha \\propto 1/R$).",
              "problem": "A series RLC circuit has $R = 20\\,\\Omega$, $L = 0.10\\text{ H}$, and $C = 100\\,\\mu\\text{F}$. Classify its natural damping—then state how **doubling $R$** changes damping in a **series** RLC circuit versus a **parallel** RLC circuit.",
              "answer": "**Underdamped** ($\\alpha = 100 < \\omega_0 = 316.2\\text{ rad/s}$). Doubling $R$ makes a **series** RLC **more damped** ($\\alpha = R/(2L)$ doubles), but makes a **parallel** RLC **less damped** ($\\alpha = 1/(2RC)$ halves).",
              "walkthrough": "We are given a series resistor-inductor-capacitor (RLC) circuit with $R = 20\\,\\Omega$, $L = 0.10\\text{ H}$, and $C = 100\\,\\mu\\text{F} = 1.0\\times 10^{-4}\\text{ F}$. To classify its natural response, compare the series damping factor $\\alpha = R / (2L)$ against the natural frequency $\\omega_0 = 1 / \\sqrt{LC}$.\nFirst, calculate the damping factor: $\\alpha = \\frac{20\\,\\Omega}{2(0.10\\text{ H})} = \\frac{20}{0.20} = 100\\text{ s}^{-1}$.\nSecond, calculate $LC = (0.10\\text{ H})(1.0\\times 10^{-4}\\text{ F}) = 1.0\\times 10^{-5}\\text{ s}^2$, take its square root $\\sqrt{10^{-5}} \\approx 3.1623\\times 10^{-3}\\text{ s}$, and invert: $\\omega_0 = \\frac{1}{3.1623\\times 10^{-3}} \\approx 316.2\\text{ rad/s}$.\nBecause $\\alpha = 100\\text{ s}^{-1}$ is smaller than $\\omega_0 = 316.2\\text{ rad/s}$, the circuit is **underdamped** and oscillates as it settles.\nFinally, inspect how $R$ enters each $\\alpha$ formula: in a **series** RLC circuit, $\\alpha = R / (2L)$ has $R$ in the numerator, so doubling $R$ doubles $\\alpha$ (**more damped**). In a **parallel** RLC circuit, $\\alpha = 1 / (2RC)$ has $R$ in the denominator, so doubling $R$ cuts $\\alpha$ in half (**less damped**, closer to a lossless open-circuit resistor)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Series & Parallel Resonance ($f_0, Q, BW$)",
          "body": "At electrical resonance, inductive and capacitive reactances cancel each other completely so the overall circuit looks purely resistive with unity power factor ($\\text{PF} = 1$).",
          "formulas": [
            {
              "label": "Series RLC Resonance ($f_0, Z_{\\min}, I_{\\max}$)",
              "eq": "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad X_L = X_C \\implies Z(f_0) = R",
              "diagram": {
                "id": "ckt-rlc-resonance",
                "caption": "In a series RLC circuit, current peaks at the resonant frequency f0 where XL equals XC, and drops to 0.707 of peak at the lower and upper half-power frequencies f1 and f2."
              },
              "vars": [
                [
                  "$f_0$",
                  "resonant frequency in hertz ($\\text{Hz}$) where inductive reactance $X_L$ exactly equals capacitive reactance $X_C$"
                ],
                [
                  "$L, C$",
                  "inductance in henries ($\\text{H}$) and capacitance in farads ($\\text{F}$)"
                ],
                [
                  "$Z(f_0)$",
                  "minimum possible impedance at resonance, equal to pure resistance $R$ ($\\Omega$), which produces peak current $I_{\\max} = V_s / R$"
                ]
              ],
              "steps": [
                "Convert inductance $L$ to henries and capacitance $C$ to farads.",
                "Evaluate $f_0 = 1 / (2\\pi\\sqrt{LC})$.",
                "At $f = f_0$, remember all four resonant properties: $X_L = X_C$, total impedance hits its minimum $Z = R$, power factor is unity ($\\text{PF} = 1$), and individual coil/capacitor voltages equal $V_L = V_C = Q V_s$."
              ],
              "variations": [
                "**Tuning capacitance $C$ for a target $f_0$:** Square both sides and rearrange to $C = 1 / (4\\pi^2 f_0^2 L)$.",
                "**Operating below versus above $f_0$ (series RLC):** Below $f_0$, $X_C > X_L$, so the circuit behaves **capacitively** (leading current). Above $f_0$, $X_L > X_C$, so it behaves **inductively** (lagging current)."
              ],
              "example": "A series circuit with $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$ has $LC = (25\\times 10^{-3})(10\\times 10^{-6}) = 2.5\\times 10^{-7}\\text{ s}^2$, $\\sqrt{LC} = 5.0\\times 10^{-4}\\text{ s}$, and $f_0 = 1 / [2\\pi(5.0\\times 10^{-4})] \\approx 318.3\\text{ Hz}$, where $Z_{\\min} = 5\\,\\Omega$.",
              "trap": "Although $V_L$ and $V_C$ are $180^\\circ$ out of phase and cancel across the pair ($\\mathbf{V}_L + \\mathbf{V}_C = 0$), the voltage across $L$ or $C$ individually ($Q V_s$) can be **many times higher** than the supply voltage.",
              "problem": "A series RLC circuit has $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$. Find the resonant frequency $f_0$, resonant impedance $Z(f_0)$, and whether the circuit is capacitive or inductive at $250\\text{ Hz}$.",
              "answer": "$f_0 \\approx 318.3\\text{ Hz}$, $Z(f_0) = 5\\,\\Omega$; at $250\\text{ Hz}$ (below $f_0$), it is **capacitive** (leading).",
              "walkthrough": "We are given a series resistor-inductor-capacitor (RLC) circuit with $R = 5\\,\\Omega$, $L = 25\\text{ mH} = 0.025\\text{ H}$, and $C = 10\\,\\mu\\text{F} = 1.0\\times 10^{-5}\\text{ F}$.\nFirst, multiply $L$ and $C$: $LC = (0.025\\text{ H})(1.0\\times 10^{-5}\\text{ F}) = 2.5\\times 10^{-7}\\text{ s}^2$. Take the square root: $\\sqrt{LC} = 5.0\\times 10^{-4}\\text{ s}$.\nNow substitute into $f_0 = 1 / (2\\pi\\sqrt{LC})$: $2\\pi(5.0\\times 10^{-4}) = \\pi \\times 10^{-3} \\approx 3.1416\\times 10^{-3}\\text{ s}$, so $f_0 = \\frac{1}{3.1416\\times 10^{-3}} \\approx 318.3\\text{ Hz}$.\nAt $f_0 = 318.3\\text{ Hz}$, $X_L$ and $X_C$ cancel exactly, leaving pure resistance $Z(f_0) = R = 5\\,\\Omega$.\nAt $250\\text{ Hz}$, the operating frequency lies **below** $f_0 = 318.3\\text{ Hz}$. Lowering frequency makes $X_L = 2\\pi f L$ smaller and $X_C = 1/(2\\pi f C)$ larger, so $X_C > X_L$ and the circuit is **capacitive** (leading power factor)."
            },
            {
              "label": "Quality Factor ($Q$), Bandwidth ($BW$) & Half-Power Points",
              "eq": "\\begin{aligned}Q &= \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 R C} = \\frac{1}{R}\\sqrt{\\frac{L}{C}} \\\\BW &= f_2 - f_1 = \\frac{f_0}{Q} = \\frac{R}{2\\pi L}\\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "quality factor (dimensionless): measures the sharpness of the resonance peak and the series voltage magnification ratio ($V_L / V_s$)"
                ],
                [
                  "$BW$",
                  "half-power ($-3\\text{ dB}$) bandwidth in hertz ($\\text{Hz}$): the frequency span where power stays at or above $50\\%$ of peak and current stays at or above $0.707 I_{\\max}$"
                ],
                [
                  "$f_1, f_2$",
                  "lower and upper half-power frequencies ($\\text{Hz}$), whose geometric mean always equals $f_0 = \\sqrt{f_1 f_2}$"
                ]
              ],
              "steps": [
                "Compute series quality factor using $Q = \\omega_0 L / R = \\frac{1}{R}\\sqrt{L/C}$ (for an ideal parallel RLC circuit, invert the ratio: $Q_{\\text{par}} = R / (\\omega_0 L) = R\\sqrt{C/L}$).",
                "Calculate bandwidth via $BW = f_0 / Q$ (which simplifies for series RLC to $BW = R / (2\\pi L)$).",
                "When $Q \\ge 10$ (high selectivity), estimate the half-power points cleanly as $f_1 \\approx f_0 - BW/2$ and $f_2 \\approx f_0 + BW/2$."
              ],
              "variations": [
                "**Exact $f_1$ and $f_2$ for low-$Q$ circuits:** Use $f_{1,2} = \\mp \\frac{BW}{2} + \\sqrt{\\left(\\frac{BW}{2}\\right)^2 + f_0^2}$, which always satisfies the exact geometric mean $f_1 f_2 = f_0^2$.",
                "**Selectivity trade-off:** Higher $Q$ produces a narrower bandwidth $BW$, letting a tuner isolate one frequency sharply while rejecting neighbors."
              ],
              "example": "Continuing $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, $C = 10\\,\\mu\\text{F}$ ($f_0 = 318.3\\text{ Hz}$): $L/C = 0.025 / 10^{-5} = 2{,}500$, $\\sqrt{2{,}500} = 50$, so $Q = 50 / 5 = 10.0$ and $BW = 318.3 / 10.0 = 31.83\\text{ Hz}$ ($f_1 \\approx 302.4\\text{ Hz}$, $f_2 \\approx 334.2\\text{ Hz}$).",
              "trap": "At the half-power frequencies $f_1$ and $f_2$, **power** drops to $50\\%$ ($0.50 P_{\\max}$), whereas **current** drops to $1/\\sqrt{2} \\approx 70.7\\%$ ($0.707 I_{\\max}$) and impedance magnitude rises to $\\sqrt{2} R$.",
              "problem": "For the series RLC circuit above ($R = 5\\,\\Omega$, $L = 25\\text{ mH}$, $C = 10\\,\\mu\\text{F}$, $f_0 = 318.3\\text{ Hz}$), find $Q$ and bandwidth $BW$—then state what happens to $f_0$, $Q$, and $BW$ if (a) $R$ doubles to $10\\,\\Omega$, or (b) $L$ increases $4\\times$ while $C$ drops to $1/4$ at fixed $R = 5\\,\\Omega$.",
              "answer": "Baseline: $Q = 10.0$, $BW = 31.83\\text{ Hz}$. (a) Doubling $R$: $f_0$ unchanged, $Q$ halves ($5.0$), $BW$ doubles ($63.7\\text{ Hz}$). (b) $4L, C/4$: $f_0$ unchanged ($LC$ constant), $Q$ **quadruples** ($40.0$), $BW$ drops to **$1/4$** ($7.96\\text{ Hz}$).",
              "walkthrough": "Start with the baseline series RLC values $R = 5\\,\\Omega$, $L = 0.025\\text{ H}$, $C = 1.0\\times 10^{-5}\\text{ F}$, and $f_0 = 318.31\\text{ Hz}$.\nFirst, calculate the baseline quality factor using $Q = \\frac{1}{R}\\sqrt{L/C}$: compute $L/C = \\frac{0.025}{1.0\\times 10^{-5}} = 2{,}500$, take $\\sqrt{2{,}500} = 50\\,\\Omega$, and divide by $R = 5\\,\\Omega$ to get $Q = 50 / 5 = 10.0$. Then calculate bandwidth: $BW = \\frac{f_0}{Q} = \\frac{318.31\\text{ Hz}}{10.0} = 31.83\\text{ Hz}$.\nFor part (a), doubling resistance to $R = 10\\,\\Omega$ does not change $L$ or $C$, so $f_0$ stays at $318.3\\text{ Hz}$. Because $Q \\propto 1/R$, quality factor cuts in half to $Q' = 10.0 / 2 = 5.0$, and bandwidth $BW = f_0 / Q$ doubles to $318.31 / 5.0 = 63.66\\text{ Hz} \\approx 63.7\\text{ Hz}$.\nFor part (b), multiplying $L$ by $4$ while dividing $C$ by $4$ keeps the product $(4L)(C/4) = LC$ unchanged, so $f_0$ stays at $318.3\\text{ Hz}$. However, the ratio inside the square root grows $16$-fold: $\\sqrt{(4L)/(C/4)} = \\sqrt{16\\,L/C} = 4\\sqrt{L/C}$. That **quadruples** $Q$ to $4(10.0) = 40.0$ and cuts bandwidth to **$1/4$**: $BW' = \\frac{318.31\\text{ Hz}}{40.0} \\approx 7.96\\text{ Hz}$."
            },
            {
              "label": "Practical Parallel (Tank) Resonance (Coil $R+jX_L \\parallel C$)",
              "eq": "\\begin{aligned}f_r &= \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}} \\\\Z_{\\text{tank}} &= \\frac{L}{R C} \\;\\;(\\text{dynamic impedance at } f_r)\\end{aligned}",
              "vars": [
                [
                  "$f_r$",
                  "anti-resonant (unity-power-factor) frequency of a real coil ($R$ in series with $L$) placed in parallel with capacitor $C$ ($\\text{Hz}$)"
                ],
                [
                  "$Z_{\\text{tank}}$",
                  "maximum purely resistive dynamic impedance of the parallel tank at resonance ($\\Omega$)"
                ],
                [
                  "$R, L, C$",
                  "winding resistance of the coil ($\\Omega$), coil inductance ($\\text{H}$), and parallel capacitance ($\\text{F}$)"
                ]
              ],
              "steps": [
                "Confirm that winding resistance $R$ sits in series with $L$ inside the inductive branch (a practical parallel tank circuit).",
                "Evaluate $f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}}$, noticing that coil resistance shifts $f_r$ slightly **lower** than $1/(2\\pi\\sqrt{LC})$.",
                "At resonance, impedance peaks at $Z_{\\text{tank}} = L / (RC)$, driving supply line current to its **minimum** value ($I_{\\min} = V / Z_{\\text{tank}}$)."
              ],
              "variations": [
                "**Condition where resonance disappears:** If $R^2 / L^2 \\ge 1 / (LC)$ (equivalently $R \\ge \\sqrt{L/C}$), the quantity inside the square root is zero or negative and the tank circuit cannot reach unity-power-factor resonance at any real frequency.",
                "**High-$Q$ coil approximation:** Whenever coil quality factor $Q_L = \\omega_0 L / R > 10$, $f_r$ is nearly equal to $f_0 = 1/(2\\pi\\sqrt{LC})$ and $Z_{\\text{tank}} \\approx Q_L^2 R$."
              ],
              "example": "A coil ($R = 10\\,\\Omega$, $L = 10\\text{ mH}$) in parallel with $C = 25\\,\\mu\\text{F}$ has $1/(LC) = 4.0\\times 10^6$ and $(R/L)^2 = 1.0\\times 10^6$. Subtracting gives $3.0\\times 10^6$, so $f_r = \\sqrt{3.0\\times 10^6}/(2\\pi) \\approx 275.7\\text{ Hz}$, and $Z_{\\text{tank}} = 0.01 / (10 \\times 25\\times 10^{-6}) = 40.0\\,\\Omega$.",
              "trap": "Keep the two resonance types clear: **series** resonance gives **minimum impedance and maximum current** (an acceptor circuit), whereas **parallel** resonance gives **maximum impedance and minimum supply line current** (a rejector circuit).",
              "problem": "A practical coil ($R = 10\\,\\Omega$, $L = 10\\text{ mH}$) is placed in parallel with $C = 25\\,\\mu\\text{F}$. Compute the unity-PF tank resonant frequency $f_r$ and maximum dynamic impedance $Z_{\\text{tank}}$.",
              "answer": "$f_r \\approx 275.7\\text{ Hz}$; $Z_{\\text{tank}} = 40.0\\,\\Omega$.",
              "walkthrough": "We are given a practical parallel tank circuit with coil resistance $R = 10\\,\\Omega$, coil inductance $L = 10\\text{ mH} = 0.010\\text{ H}$, and parallel capacitance $C = 25\\,\\mu\\text{F} = 25\\times 10^{-6}\\text{ F}$. Because $R$ sits in series with $L$ inside one branch, we use the practical tank formulas for $f_r$ and $Z_{\\text{tank}}$.\nFirst, evaluate both terms inside the square root: $\\frac{1}{LC} = \\frac{1}{(0.010)(25\\times 10^{-6})} = \\frac{1}{2.5\\times 10^{-7}} = 4.0\\times 10^6\\text{ s}^{-2}$, and $\\left(\\frac{R}{L}\\right)^2 = \\left(\\frac{10}{0.010}\\right)^2 = (1{,}000)^2 = 1.0\\times 10^6\\text{ s}^{-2}$.\nSubtract and take the square root: $\\sqrt{4.0\\times 10^6 - 1.0\\times 10^6} = \\sqrt{3.0\\times 10^6} \\approx 1{,}732.05\\text{ rad/s}$. Divide by $2\\pi \\approx 6.2832$ to obtain $f_r = \\frac{1{,}732.05}{6.2832} \\approx 275.7\\text{ Hz}$.\nFinally, compute maximum dynamic impedance: $R C = (10\\,\\Omega)(25\\times 10^{-6}\\text{ F}) = 2.5\\times 10^{-4}\\text{ s}$, giving $Z_{\\text{tank}} = \\frac{L}{RC} = \\frac{0.010\\text{ H}}{2.5\\times 10^{-4}\\text{ s}} = 40.0\\,\\Omega$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-polyphase",
      "heading": "6. Three-Phase Balanced, Unbalanced & Two-Wattmeter Method",
      "lead": "Power grids run on three-phase alternating current (AC) because it delivers smooth, constant torque to electric motors and carries the same power using less copper conductor than three separate single-phase circuits.",
      "blocks": [
        {
          "type": "table",
          "caption": "Balanced Wye ($Y$) vs. Balanced Delta ($\\Delta$) Side-by-Side ($ABC$ Sequence)",
          "headers": [
            "Property",
            "Balanced Wye ($Y$ / Star)",
            "Balanced Delta ($\\Delta$ / Mesh)"
          ],
          "rows": [
            [
              "**Voltage Relationship**",
              "$V_L = \\sqrt{3}\\, V_\\phi$ ($\\mathbf{V}_{AB}$ leads $\\mathbf{V}_{AN}$ by $+30^\\circ$)",
              "$V_L = V_\\phi$ (line and phase voltages are identical)"
            ],
            [
              "**Current Relationship**",
              "$I_L = I_\\phi$ (line and phase currents are identical)",
              "$I_L = \\sqrt{3}\\, I_\\phi$ ($\\mathbf{I}_A$ lags $\\mathbf{I}_{AB}$ by $-30^\\circ$)"
            ],
            [
              "**Neutral Wire Available?**",
              "Yes (fourth wire available; carries $I_N = 0$ when balanced)",
              "No neutral wire (strictly three-wire)"
            ],
            [
              "**Total Three-Phase Power**",
              "$P = \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta$",
              "$P = \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta$"
            ],
            [
              "**Same Three Impedances**",
              "Draws $P_Y = V_L^2 \\cos\\theta / |Z|$",
              "Draws **$P_\\Delta = 3 P_Y$** (triple the Wye power)"
            ]
          ],
          "vars": [
            [
              "$V_L, I_L$",
              "line-to-line root-mean-square (RMS) voltage ($\\text{V}$) and current flowing in each outer supply conductor ($\\text{A}$)"
            ],
            [
              "$V_\\phi, I_\\phi$",
              "voltage across and current flowing inside one individual phase winding or load leg"
            ],
            [
              "$\\theta$",
              "impedance phase angle of a single phase load ($\\mathbf{Z}_\\phi$)—not the $30^\\circ$ line-to-phase shift"
            ]
          ],
          "note": "Board exams always quote three-phase system voltages as **line-to-line root-mean-square ($V_L$)** unless the phrase 'phase voltage' or 'line-to-neutral' appears explicitly.",
          "problem": "Three identical heating elements draw $6.0\\text{ kW}$ total when wired in balanced **Wye** on a $400\\text{ V}$ 3-phase supply. If rewired in **Delta** on the same $400\\text{ V}$ supply, what total power do they draw—and what happens to total power if one supply line fuse blows on each connection?",
          "answer": "Delta draws **$18.0\\text{ kW}$** ($3\\times$ Wye). Losing one supply line cuts **both** balanced resistive Wye and Delta power to **$50\\%$** (whereas losing one internal Delta leg cuts Delta power to $2/3$).",
          "walkthrough": "Let each heating element have resistance $R$ on a fixed line-to-line voltage $V_L = 400\\text{ V}$.\nIn **Wye**, each element sees phase voltage $V_\\phi = V_L / \\sqrt{3}$, so the three elements together draw $P_Y = 3 \\frac{(V_L / \\sqrt{3})^2}{R} = \\frac{V_L^2}{R} = 6.0\\text{ kW}$.\nWhen rewired in **Delta** on the same $400\\text{ V}$ supply, each element sees full line voltage $V_L$ ($\\sqrt{3}$ times higher), tripling the power in every element: $P_\\Delta = 3 \\frac{V_L^2}{R} = 3 P_Y = 3(6.0\\text{ kW}) = 18.0\\text{ kW}$.\nNow blow **one supply line fuse** (opening one outer supply wire):\n- On the **Wye** bank (three-wire, no neutral), one leg goes dead while the other two legs remain in series across $V_L$ (total resistance $2R$), drawing $P_{Y,\\text{open}} = \\frac{V_L^2}{2R} = 0.5 P_Y$ (**$50\\%$**, or $3.0\\text{ kW}$).\n- On the **Delta** bank, one leg stays directly across the two live lines ($V_L^2 / R$) while the remaining two legs sit in series across those same two live lines ($V_L^2 / (2R)$), totaling $\\frac{3}{2} \\frac{V_L^2}{R} = 0.5 P_\\Delta$ (also **$50\\%$**, or $9.0\\text{ kW}$). By contrast, opening one **internal** Delta resistor leaves two legs untouched across $V_L$, giving $2/3$ of $P_\\Delta$."
        },
        {
          "type": "concept",
          "title": "Balanced 3-Phase, Unbalanced Neutral Shift & Two-Wattmeter Method",
          "body": "Master these four core three-phase formulas and every balanced, unbalanced, and wattmeter problem follows a repeatable routine.",
          "formulas": [
            {
              "label": "Balanced Wye ($Y$) & Delta ($\\Delta$) Line-Phase Links",
              "eq": "\\begin{aligned}\\text{Wye:}\\quad V_L &= \\sqrt{3}\\,V_\\phi, \\quad I_L = I_\\phi \\\\\\text{Delta:}\\quad V_L &= V_\\phi, \\quad I_L = \\sqrt{3}\\,I_\\phi\\end{aligned}",
              "diagram": {
                "id": "ckt-three-phase-wye-delta",
                "caption": "In balanced three-phase circuits, Wye scales voltage by square root of 3 while keeping currents equal, whereas Delta scales current by square root of 3 while keeping voltages equal."
              },
              "vars": [
                [
                  "$V_L, V_\\phi$",
                  "line-to-line voltage and single-phase voltage ($\\text{V}$)"
                ],
                [
                  "$I_L, I_\\phi$",
                  "line conductor current and internal phase-winding current ($\\text{A}$)"
                ],
                [
                  "$\\sqrt{3}$",
                  "exact geometric factor from $120^\\circ$ three-phase symmetry ($\\sqrt{3} \\approx 1.7321$)"
                ]
              ],
              "steps": [
                "Identify whether the load (or source) is connected in Wye or Delta. Whenever line impedance sits in series with a Delta load, convert the Delta load to an equivalent Wye first using $\\mathbf{Z}_Y = \\mathbf{Z}_\\Delta / 3$.",
                "For a Wye load, divide $V_L$ by $\\sqrt{3}$ to get $V_\\phi$, then compute $I_L = I_\\phi = V_\\phi / |Z_Y|$.",
                "For a Delta load, set $V_\\phi = V_L$, compute internal phase current $I_\\phi = V_L / |Z_\\Delta|$, and then multiply by $\\sqrt{3}$ to get outer line current $I_L$."
              ],
              "variations": [
                "**Per-phase equivalent shortcut:** Convert every balanced three-phase circuit into a single-phase Wye loop, solve Phase A ($\\mathbf{I}_A = \\mathbf{V}_{AN} / \\mathbf{Z}_{\\text{tot}}$), and shift Phases B and C by $-120^\\circ$ and $+120^\\circ$.",
                "**Negative ($ACB$) phase sequence:** Reversing the phase sequence flips the $30^\\circ$ lead/lag shifts—$\\mathbf{V}_{AB}$ lags $\\mathbf{V}_{AN}$ by $30^\\circ$, and $\\mathbf{I}_A$ leads $\\mathbf{I}_{AB}$ by $30^\\circ$."
              ],
              "example": "On a $400\\text{ V}$ balanced three-phase line, a Wye load sees $V_\\phi = 400 / 1.7321 \\approx 230.9\\text{ V}$ per phase, while a Delta load carrying $I_\\phi = 10\\text{ A}$ inside each leg draws $I_L = 1.7321(10) \\approx 17.32\\text{ A}$ in each outer supply line.",
              "trap": "Never place a transmission-line impedance directly in series with a Delta load leg—always convert the Delta load to Wye ($\\mathbf{Z}_Y = \\mathbf{Z}_\\Delta / 3$) first.",
              "problem": "On a balanced $400\\text{ V}$ 3-phase supply, find the phase voltage of a Wye load and the line current of a Delta load whose internal phase current is $10\\text{ A}$.",
              "answer": "Wye $V_\\phi \\approx 230.9\\text{ V}$; Delta $I_L \\approx 17.32\\text{ A}$.",
              "walkthrough": "We are given a balanced three-phase line-to-line supply voltage $V_L = 400\\text{ V}$ (remember standard three-phase ratings are always line-to-line) and a Delta internal phase current $I_\\phi = 10\\text{ A}$.\nFor the **Wye** load, line voltage is $\\sqrt{3}$ times phase voltage ($V_L = \\sqrt{3}\\,V_\\phi$). Divide by $\\sqrt{3} \\approx 1.73205$: $V_\\phi = \\frac{400\\text{ V}}{1.73205} \\approx 230.9\\text{ V}$.\nFor the **Delta** load, outer line current is $\\sqrt{3}$ times internal phase current ($I_L = \\sqrt{3}\\,I_\\phi$). Multiply by $\\sqrt{3} \\approx 1.73205$: $I_L = (1.73205)(10\\text{ A}) \\approx 17.32\\text{ A}$."
            },
            {
              "label": "Balanced Three-Phase Power ($P, Q, S$)",
              "eq": "\\begin{aligned}P_{3\\phi} &= \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta \\\\Q_{3\\phi} &= \\sqrt{3}\\,V_L I_L \\sin\\theta, \\quad S_{3\\phi} = \\sqrt{3}\\,V_L I_L\\end{aligned}",
              "vars": [
                [
                  "$P_{3\\phi}, Q_{3\\phi}, S_{3\\phi}$",
                  "total three-phase real power ($\\text{W}$ or $\\text{kW}$), reactive power ($\\text{VAR}$ or $\\text{kVAR}$), and apparent power ($\\text{VA}$ or $\\text{kVA}$)"
                ],
                [
                  "$V_L, I_L$",
                  "line-to-line root-mean-square (RMS) voltage ($\\text{V}$) and outer line RMS current ($\\text{A}$)"
                ],
                [
                  "$\\theta$",
                  "impedance phase angle of one phase leg ($\\mathbf{Z}_\\phi$), so $\\cos\\theta$ is the load power factor"
                ]
              ],
              "steps": [
                "Use **line** quantities with $\\sqrt{3}$ OR **phase** quantities with $3$—never mix line voltage with phase current.",
                "Always set $\\theta$ equal to the single-phase load impedance angle (never the angle between line voltage $\\mathbf{V}_{AB}$ and line current $\\mathbf{I}_A$).",
                "To find line current from three-phase apparent or real power, rearrange to $I_L = S_{3\\phi} / (\\sqrt{3} V_L) = P_{3\\phi} / (\\sqrt{3} V_L \\cdot \\text{PF})$."
              ],
              "variations": [
                "**Reconnecting a Wye load to Delta on the same supply:** Line current triples ($I_{L,\\Delta} = 3 I_{L,Y}$) and total power triples ($P_\\Delta = 3 P_Y$)—the exact principle behind Wye–Delta reduced-current motor starters.",
                "**Total three-wire line copper loss:** For three identical supply conductors each of resistance $R_{\\text{line}}$, total heat loss is $P_{\\text{loss}} = 3 I_L^2 R_{\\text{line}}$."
              ],
              "example": "A balanced three-phase motor drawing $I_L = 25\\text{ A}$ at $V_L = 440\\text{ V}$ and $0.85$ lagging power factor has $S_{3\\phi} = 1.7321(440)(25) = 19{,}053\\text{ VA} \\approx 19.05\\text{ kVA}$ and $P_{3\\phi} = 19.053(0.85) \\approx 16.19\\text{ kW}$.",
              "trap": "The angle $\\theta$ inside $\\sqrt{3} V_L I_L \\cos\\theta$ is strictly the **phase** angle between $V_\\phi$ and $I_\\phi$—never the $30^\\circ$-shifted angle between line voltage $V_{AB}$ and line current $I_A$.",
              "problem": "A balanced 3-phase motor draws $25\\text{ A}$ line current from a $440\\text{ V}$ line at $0.85$ lagging PF. Calculate its apparent power $S_{3\\phi}$ and active power $P_{3\\phi}$.",
              "answer": "$S_{3\\phi} \\approx 19.05\\text{ kVA}$; $P_{3\\phi} \\approx 16.19\\text{ kW}$.",
              "walkthrough": "We are given a balanced three-phase motor drawing line current $I_L = 25\\text{ A}$ from a line-to-line supply voltage $V_L = 440\\text{ V}$ at a lagging power factor ($\\text{PF}$) of $\\cos\\theta = 0.85$. Because both voltage and current are line quantities, apply the $\\sqrt{3}$ three-phase power formulas.\nFirst, compute $V_L I_L = (440\\text{ V})(25\\text{ A}) = 11{,}000\\text{ VA}$, then multiply by $\\sqrt{3} \\approx 1.73205$ to find three-phase apparent power: $S_{3\\phi} = \\sqrt{3} V_L I_L = (1.73205)(11{,}000\\text{ VA}) = 19{,}053\\text{ VA} \\approx 19.05\\text{ kVA}$.\nSecond, multiply apparent power by power factor ($\\cos\\theta = 0.85$) to obtain active (real) power: $P_{3\\phi} = S_{3\\phi}\\cos\\theta = (19.0526\\text{ kVA})(0.85) \\approx 16.19\\text{ kW}$."
            },
            {
              "label": "Unbalanced 3-Phase: Neutral Current & Floating Neutral Shift",
              "eq": "\\begin{aligned}\\mathbf{I}_N &= -(\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C) \\\\V_{O'O} &= \\frac{V_{AO}Y_A + V_{BO}Y_B + V_{CO}Y_C}{Y_A + Y_B + Y_C}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{I}_N$",
                  "phasor current returning through the neutral conductor in a four-wire unbalanced Wye system ($\\text{A}$)"
                ],
                [
                  "$\\mathbf{V}_{O'O}$",
                  "neutral-shift voltage of an isolated (floating) load star point $O'$ measured relative to the source neutral $O$ ($\\text{V}$)"
                ],
                [
                  "$\\mathbf{Y}_A, \\mathbf{Y}_B, \\mathbf{Y}_C$",
                  "branch admittances ($1/\\mathbf{Z}_A$, $1/\\mathbf{Z}_B$, $1/\\mathbf{Z}_C$) of the three unequal Wye load legs ($\\text{S}$)"
                ]
              ],
              "steps": [
                "For a **four-wire Wye** (solid neutral), treat all three phases as independent single-phase circuits: compute $\\mathbf{I}_A = \\mathbf{V}_{AN}/\\mathbf{Z}_A$, $\\mathbf{I}_B = \\mathbf{V}_{BN}/\\mathbf{Z}_B$, and $\\mathbf{I}_C = \\mathbf{V}_{CN}/\\mathbf{Z}_C$, then sum them as phasors to find neutral current $\\mathbf{I}_N = -(\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C)$.",
                "For a **three-wire Wye** (open or floating neutral), first compute the neutral-shift voltage $\\mathbf{V}_{O'O}$ using Millman's admittance-weighted average above.",
                "Subtract $\\mathbf{V}_{O'O}$ from each source phase voltage ($\\mathbf{V}_{AO'} = \\mathbf{V}_{AO} - \\mathbf{V}_{O'O}$) to determine actual unbalanced load voltages and branch currents."
              ],
              "variations": [
                "**Unbalanced Delta load:** Much simpler because every branch sits directly across a fixed line-to-line voltage ($\\mathbf{I}_{AB} = \\mathbf{V}_{AB}/\\mathbf{Z}_{AB}$, and so on); then obtain line currents from KCL at each corner: $\\mathbf{I}_A = \\mathbf{I}_{AB} - \\mathbf{I}_{CA}$, $\\mathbf{I}_B = \\mathbf{I}_{BC} - \\mathbf{I}_{AB}$, and $\\mathbf{I}_C = \\mathbf{I}_{CA} - \\mathbf{I}_{BC}$.",
                "**Total unbalanced real power:** Calculate real power in each individual leg separately and add them: $P_T = P_A + P_B + P_C$."
              ],
              "example": "A four-wire Wye load carries $\\mathbf{I}_A = 10\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 15\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle 120^\\circ\\text{ A}$. Splitting Phase B into $10\\angle -120^\\circ + 5\\angle -120^\\circ$ cancels the balanced $10\\text{ A}$ trio to zero, leaving $\\mathbf{I}_N = -(5\\angle -120^\\circ) = 5\\angle 60^\\circ\\text{ A}$.",
              "trap": "Never use $P = \\sqrt{3} V_L I_L \\cos\\theta$ on an **unbalanced** three-phase load—always compute each leg separately and sum $P_A + P_B + P_C$.",
              "problem": "A 4-wire unbalanced Wye load carries $\\mathbf{I}_A = 10\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 15\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle 120^\\circ\\text{ A}$. Find the neutral current magnitude—and state which phase suffers dangerous overvoltage if the neutral wire breaks open while loads remain unequal.",
              "answer": "$|\\mathbf{I}_N| = 5.0\\text{ A}$ ($5\\angle 60^\\circ\\text{ A}$); on an open neutral, the **lightest-loaded (highest-impedance) phase** suffers overvoltage.",
              "walkthrough": "We are given three line-current phasors feeding a four-wire unbalanced Wye load: $\\mathbf{I}_A = 10\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 15\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle 120^\\circ\\text{ A}$. By Kirchhoff's Current Law (KCL) at the star point, neutral return current is $\\mathbf{I}_N = -(\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C)$.\nUse a clean symmetry split: write $\\mathbf{I}_B = 10\\angle -120^\\circ + 5\\angle -120^\\circ\\text{ A}$. Because three equal $10\\text{ A}$ phasors spaced $120^\\circ$ apart always sum to exact zero ($10\\angle 0^\\circ + 10\\angle -120^\\circ + 10\\angle 120^\\circ = 0$), only the excess $5\\angle -120^\\circ\\text{ A}$ survives.\nApplying the minus sign adds $180^\\circ$ to the angle: $\\mathbf{I}_N = -(5\\angle -120^\\circ) = 5\\angle(-120^\\circ + 180^\\circ) = 5\\angle 60^\\circ\\text{ A}$, so the neutral current magnitude is **$5.0\\text{ A}$**.\nIf the neutral conductor breaks open, Millman's neutral-shift formula pulls the floating star point $O'$ toward the heaviest-loaded phase (largest admittance / lowest impedance). That reduces voltage across the heavy load while stretching the voltage across the **lightest-loaded (highest-impedance) phase** toward full line-to-line voltage, causing dangerous overvoltage."
            },
            {
              "label": "Two-Wattmeter Method (3-Wire Three-Phase Power)",
              "eq": "\\begin{aligned}P &= W_1 + W_2, \\quad Q = \\sqrt{3}(W_1 - W_2) \\\\\\tan\\theta &= \\sqrt{3}\\,\\frac{W_1 - W_2}{W_1 + W_2}, \\quad \\text{PF} = \\cos\\theta\\end{aligned}",
              "vars": [
                [
                  "$W_1, W_2$",
                  "algebraic readings of the two wattmeters in watts or kilowatts ($W_1 = V_L I_L \\cos(30^\\circ - \\theta)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$ for a balanced load)"
                ],
                [
                  "$P, Q$",
                  "total three-phase real power (valid even for unbalanced three-wire loads) and reactive power (valid for balanced loads)"
                ],
                [
                  "$\\theta, \\text{PF}$",
                  "phase angle and power factor ($\\cos\\theta$) of a **balanced** three-wire three-phase load"
                ]
              ],
              "steps": [
                "Sum the two meter readings algebraically: $P = W_1 + W_2$. If one meter deflected downscale and its potential-coil leads were reversed to read upscale, enter that reading as **negative**.",
                "For balanced loads, calculate $\\tan\\theta = \\sqrt{3}(W_1 - W_2) / (W_1 + W_2)$ and reactive power $Q = \\sqrt{3}(W_1 - W_2)$.",
                "Take $\\theta = \\tan^{-1}(\\dots)$ and then compute power factor $\\text{PF} = \\cos\\theta$."
              ],
              "variations": [
                "**Four classic power-factor landmarks:** $W_1 = W_2$ means $\\text{PF} = 1.0$; $W_1 = 2 W_2$ means $\\theta = 30^\\circ$ and $\\text{PF} = 0.866$; **one wattmeter reading zero** means $\\theta = 60^\\circ$ and **$\\text{PF} = 0.50$**; **one negative reading** means **$\\text{PF} < 0.50$**.",
                "**Blondel's Theorem:** Any $N$-wire electrical system requires at most **$N - 1$** wattmeters to measure total real power (two for any three-wire system; three for an unbalanced four-wire system)."
              ],
              "example": "With balanced wattmeter readings $W_1 = 8\\text{ kW}$ and $W_2 = 4\\text{ kW}$, total power is $P = 8 + 4 = 12\\text{ kW}$, difference is $8 - 4 = 4\\text{ kW}$, $Q = 4\\sqrt{3} \\approx 6.93\\text{ kVAR}$, and $\\tan\\theta = \\sqrt{3}(4/12) = 1/\\sqrt{3}$, giving $\\theta = 30^\\circ$ and $\\text{PF} = \\cos 30^\\circ = 0.866$.",
              "trap": "Whenever a problem mentions that one wattmeter kicked backward and its potential leads had to be reversed to read $2\\text{ kW}$, enter **$W_2 = -2\\text{ kW}$**—never $+2\\text{ kW}$.",
              "problem": "Two wattmeters measuring a balanced 3-phase motor read $W_1 = 8\\text{ kW}$ and $W_2 = 4\\text{ kW}$. Find total power $P$, reactive power $Q$, and power factor—then state what PF gives $W_2 = 0$.",
              "answer": "$P = 12\\text{ kW}$, $Q \\approx 6.93\\text{ kVAR}$, $\\text{PF} = 0.866$; $W_2 = 0$ occurs at **$\\text{PF} = 0.50$** ($\\theta = 60^\\circ$).",
              "walkthrough": "We are given two wattmeter readings on a balanced three-phase motor: $W_1 = 8\\text{ kW}$ and $W_2 = 4\\text{ kW}$.\nFirst, sum the two readings for total three-phase real power: $P = W_1 + W_2 = 8 + 4 = 12\\text{ kW}$.\nSecond, subtract the readings ($W_1 - W_2 = 8 - 4 = 4\\text{ kW}$) and multiply by $\\sqrt{3} \\approx 1.73205$ for reactive power: $Q = \\sqrt{3}(W_1 - W_2) = (1.73205)(4\\text{ kW}) \\approx 6.93\\text{ kVAR}$.\nThird, find the power-factor angle from $\\tan\\theta = Q / P = \\frac{4\\sqrt{3}}{12} = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}} \\approx 0.5774$. Taking the inverse tangent gives $\\theta = \\tan^{-1}(0.5774) = 30.0^\\circ$, so the power factor is $\\text{PF} = \\cos 30.0^\\circ \\approx 0.866$.\nFinally, because $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$, meter $W_2$ reads exact zero when $30^\\circ + \\theta = 90^\\circ$, meaning $\\theta = 60^\\circ$ and **$\\text{PF} = \\cos 60^\\circ = 0.50$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Harmonics, Total Harmonic Distortion (THD) & Distortion Power Factor",
          "body": "Nonlinear loads such as computer power supplies, light-emitting diode (LED) drivers, and variable-frequency drives (VFDs) draw choppy, non-sinusoidal current pulses made of a $60\\text{ Hz}$ **fundamental ($I_1$)** plus higher integer multiples called **harmonics** ($I_2, I_3, I_5, I_7, \\dots$). Even when a load's displacement angle looks near zero, heavy harmonic distortion inflates root-mean-square (RMS) heating current and pulls true power factor down.",
          "formulas": [
            {
              "label": "Total Harmonic Distortion (THD) & True RMS Current",
              "eq": "\\begin{aligned}\\text{THD}_I &= \\frac{\\sqrt{I_2^2 + I_3^2 + I_4^2 + \\dots}}{I_1} \\times 100\\% \\\\I_{\\text{rms}} &= \\sqrt{\\sum_{h=1}^{\\infty} I_h^2} = I_1\\sqrt{1 + \\text{THD}_I^2}\\end{aligned}",
              "vars": [
                [
                  "$\\text{THD}_I$",
                  "**Total Harmonic Distortion** of current, comparing the root-sum-square of all higher harmonics against the fundamental $I_1$ (as a decimal inside the $\\sqrt{1 + \\text{THD}_I^2}$ formula)"
                ],
                [
                  "$I_1$",
                  "fundamental ($60\\text{ Hz}$) root-mean-square (RMS) current ($\\text{A}$)"
                ],
                [
                  "$I_h$",
                  "RMS current of the $h$-th harmonic at frequency $h f_1$ (if a DC offset $I_0$ is present, add $I_0^2$ under the true RMS square root)"
                ],
                [
                  "$I_{\\text{rms}}$",
                  "true effective RMS heating current measured by a **true-RMS** clamp meter ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Square every harmonic RMS current from $h = 2$ upward, add them together, and take the square root to get the total harmonic distortion current $I_H$.",
                "Divide $I_H$ by the fundamental $I_1$ (and multiply by $100\\%$) to get $\\text{THD}_I$.",
                "Compute true RMS current using either $I_{\\text{rms}} = \\sqrt{I_1^2 + I_H^2}$ or $I_1\\sqrt{1 + \\text{THD}_I^2}$ (entering $\\text{THD}_I$ as a decimal such as $0.50$, not $50$)."
              ],
              "variations": [
                "**Voltage THD ($\\text{THD}_V$):** Computed with the exact same formula using harmonic RMS voltages $V_h$ over fundamental $V_1$.",
                "**Why standard average-responding meters lie:** Older non-true-RMS clamp meters assume a pure sine wave and under-read peaked harmonic currents dangerously—always use a **true-RMS** meter on nonlinear feeders."
              ],
              "example": "A nonlinear load draws RMS components $I_1 = 10\\text{ A}$, $I_5 = 3\\text{ A}$, and $I_7 = 4\\text{ A}$. Total harmonic RMS is $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5.0\\text{ A}$, giving $\\text{THD}_I = (5/10)\\times 100\\% = 50\\%$, and true RMS current is $I_{\\text{rms}} = \\sqrt{10^2 + 5^2} = \\sqrt{125} \\approx 11.18\\text{ A}$.",
              "trap": "Never plug percentage THD (like $50$) directly into $\\sqrt{1 + \\text{THD}^2}$—convert $50\\%$ to decimal **$0.50$** first.",
              "problem": "A balanced nonlinear load draws fundamental RMS current $I_1 = 10\\text{ A}$, 5th harmonic $I_5 = 3\\text{ A}$, and 7th harmonic $I_7 = 4\\text{ A}$. Calculate $\\text{THD}_I$ and the true RMS current $I_{\\text{rms}}$.",
              "answer": "$\\text{THD}_I = \\mathbf{50.0\\%}$; $I_{\\text{rms}} \\approx \\mathbf{11.18\\text{ A}}$.",
              "walkthrough": "We are given three distinct-frequency root-mean-square (RMS) current components: fundamental $I_1 = 10\\text{ A}$, 5th harmonic $I_5 = 3\\text{ A}$, and 7th harmonic $I_7 = 4\\text{ A}$.\nFirst, calculate the combined RMS magnitude of the higher harmonics ($h \\ge 2$): $I_H = \\sqrt{I_5^2 + I_7^2} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5.0\\text{ A}$.\nSecond, divide by the fundamental current $I_1 = 10\\text{ A}$ to find Total Harmonic Distortion (THD): $\\text{THD}_I = \\frac{5.0}{10.0} \\times 100\\% = 50.0\\%$ (decimal $0.50$).\nThird, compute true RMS current by including $I_1$ in quadrature: $I_{\\text{rms}} = \\sqrt{10^2 + 3^2 + 4^2} = \\sqrt{100 + 25} = \\sqrt{125} \\approx 11.18\\text{ A}$. Cross-checking with $I_1\\sqrt{1 + \\text{THD}_I^2} = 10\\sqrt{1 + 0.50^2} = 10\\sqrt{1.25} \\approx 11.18\\text{ A}$ confirms the result."
            },
            {
              "label": "Displacement vs. Distortion Power Factor (Sinusoidal Voltage)",
              "eq": "\\begin{aligned}\\text{PF}_{\\text{dist}} &= \\frac{I_1}{I_{\\text{rms}}} = \\frac{1}{\\sqrt{1 + \\text{THD}_I^2}} \\\\\\text{PF}_{\\text{true}} &= \\text{PF}_{\\text{disp}} \\times \\text{PF}_{\\text{dist}} = \\frac{\\cos\\theta_1}{\\sqrt{1 + \\text{THD}_I^2}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{PF}_{\\text{disp}} = \\cos\\theta_1$",
                  "fundamental **displacement power factor**, set solely by the phase angle $\\theta_1$ between fundamental voltage and fundamental current"
                ],
                [
                  "$\\text{PF}_{\\text{dist}}$",
                  "**distortion power factor** ($I_1 / I_{\\text{rms}} \\le 1$), measuring how strongly harmonic currents inflate apparent power without adding real average watts"
                ],
                [
                  "$\\text{PF}_{\\text{true}}$",
                  "true overall power factor ($P / S = P / (V_1 I_{\\text{rms}})$) seen by transformers, feeders, and utility meters"
                ]
              ],
              "steps": [
                "Confirm the supply voltage is nearly sinusoidal (negligible voltage harmonics), so real power comes only from fundamental voltage and current: $P = V_1 I_1 \\cos\\theta_1$.",
                "Compute distortion power factor $\\text{PF}_{\\text{dist}} = 1 / \\sqrt{1 + \\text{THD}_I^2}$ (using decimal $\\text{THD}_I$).",
                "Multiply displacement power factor $\\cos\\theta_1$ by distortion power factor $\\text{PF}_{\\text{dist}}$ to get true power factor $\\text{PF}_{\\text{true}}$."
              ],
              "variations": [
                "**Why capacitor banks cannot fix harmonic distortion:** Shunt capacitors shift fundamental angle $\\theta_1$ to improve $\\text{PF}_{\\text{disp}}$, yet they do nothing to reduce $\\text{THD}_I$—and can even trigger destructive **harmonic resonance** with transformer inductance.",
                "**Ceiling on true PF:** Even if displacement angle is zero ($\\cos\\theta_1 = 1.00$), a load with $50\\%$ current THD can never exceed $\\text{PF}_{\\text{true}} = 1 / \\sqrt{1.25} \\approx 0.894$."
              ],
              "example": "Using the load above ($\\text{THD}_I = 50\\% = 0.50$) with fundamental displacement factor $\\cos\\theta_1 = 0.98$: distortion factor is $1 / \\sqrt{1 + 0.50^2} = 1 / \\sqrt{1.25} \\approx 0.8944$, so true power factor drops to $0.98 \\times 0.8944 \\approx 0.877$.",
              "trap": "Never mistake a utility meter's $\\cos\\theta_1 = 0.98$ reading for true power factor on a harmonic-heavy VFD or LED building—harmonic current drags true PF well below $\\cos\\theta_1$.",
              "problem": "Suppose the nonlinear load above ($\\text{THD}_I = 50\\%$) operates on a pure sinusoidal voltage with fundamental displacement power factor $\\cos\\theta_1 = 0.98$. Compute the distortion power factor and true power factor, and explain why adding a plain capacitor bank will not raise $\\text{PF}_{\\text{true}}$ to $1.00$.",
              "answer": "$\\text{PF}_{\\text{dist}} \\approx \\mathbf{0.8944}$; $\\text{PF}_{\\text{true}} \\approx \\mathbf{0.8765}$ ($0.877$). Plain capacitors adjust only $\\cos\\theta_1$ and cannot eliminate harmonic currents (and risk harmonic resonance).",
              "walkthrough": "Because the supply voltage is pure sinusoidal, harmonic currents carry zero average real power ($P = V_1 I_1 \\cos\\theta_1$) while still inflating total apparent power ($S = V_1 I_{\\text{rms}}$).\nFirst, convert $\\text{THD}_I = 50\\%$ to decimal $0.50$ and calculate distortion power factor: $\\text{PF}_{\\text{dist}} = \\frac{1}{\\sqrt{1 + 0.50^2}} = \\frac{1}{\\sqrt{1.25}} \\approx 0.8944$ (equivalently $I_1 / I_{\\text{rms}} = 10 / 11.1803 \\approx 0.8944$).\nSecond, multiply displacement power factor ($0.98$) by distortion power factor ($0.8944$) to obtain true power factor: $\\text{PF}_{\\text{true}} = (0.98)(0.8944) \\approx 0.8765$.\nEven if a plain capacitor bank pushed $\\cos\\theta_1$ all the way to $1.00$, harmonic current still caps $\\text{PF}_{\\text{true}}$ at $0.8944$—fixing distortion requires harmonic filters or active front-end rectifiers, not plain shunt capacitors."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Three-Phase Harmonic Sequence Behavior (Positive, Negative & Triplen Zero Sequence)",
          "headers": [
            "Harmonic Order ($h$)",
            "Sequence & Phase Shift",
            "3-Phase Wye Neutral Behavior",
            "Delta & Motor Shaft Effect"
          ],
          "rows": [
            [
              "**$1, 4, 7, 10, 13, \\dots$** ($3k + 1$)",
              "**Positive sequence** ($ABC$, forward rotation; $120^\\circ$ apart)",
              "Cancel identically at neutral ($I_N = 0$ when balanced)",
              "Fundamental produces main torque; **7th** creates weak **forward** rotating field and minor ripple."
            ],
            [
              "**$2, 5, 8, 11, 14, \\dots$** ($3k - 1$)",
              "**Negative sequence** ($ACB$, reverse rotation; $-120^\\circ$ apart)",
              "Cancel identically at neutral ($I_N = 0$ when balanced)",
              "**5th** rotates **backward**, opposing rotation (**brakes motors**) and causing extra rotor heating."
            ],
            [
              "**$3, 9, 15, 21, \\dots$** (**Triplen**, odd multiples of 3)",
              "**Zero sequence** ($0^\\circ$ apart; all three phases rise and fall together)",
              "**DO NOT cancel**—add directly in a 4-wire Wye neutral to **$I_N = 3 I_3$**",
              "Stay **trapped circulating inside closed Delta windings** (absent from outer Delta supply lines)."
            ]
          ],
          "vars": [
            [
              "$\\text{Triplen}$",
              "odd multiples of $3$ ($3\\text{rd}, 9\\text{th}, 15\\text{th}, \\dots$); multiplying a $120^\\circ$ three-phase shift by $3$ gives $360^\\circ \\equiv 0^\\circ$, placing all three phases strictly **in phase**"
            ],
            [
              "$I_N = 3 I_3$",
              "neutral current from a balanced 3rd-harmonic load in a 4-wire Wye system (can exceed phase current if 3rd harmonic exceeds $33\\%$)"
            ],
            [
              "$\\text{5th vs. 7th}$",
              "5th harmonic rotates **backward** (negative sequence, braking torque); 7th harmonic rotates **forward** (positive sequence)"
            ]
          ],
          "note": "In offices packed with single-phase switch-mode power supplies, **3rd-harmonic currents** can push the neutral conductor current above the phase wire current—which is why engineers oversize neutrals and specify **K-rated** or Delta–Wye isolation transformers that trap triplens in the Delta primary.",
          "problem": "A balanced 4-wire Wye feeder supplies three phases each carrying $I_1 = 100\\text{ A}$ fundamental ($60\\text{ Hz}$) and $I_3 = 20\\text{ A}$ 3rd harmonic ($180\\text{ Hz}$). Find the neutral current $I_N$, and contrast how **3rd**, **5th**, and **7th** harmonics affect a 3-phase induction motor and a Delta transformer winding.",
          "answer": "$I_N = \\mathbf{60\\text{ A}}$ ($3 \\times 20\\text{ A}$). **3rd (triplen, zero-sequence)** adds in Wye neutrals and **circulates inside Delta**; **5th (negative-sequence)** rotates backward and **brakes motors**; **7th (positive-sequence)** rotates forward.",
          "walkthrough": "To find the balanced 4-wire Wye neutral current, treat each frequency separately using its three-phase phase separation.\nFirst, at the **fundamental** ($h = 1$, $60\\text{ Hz}$), the three $100\\text{ A}$ phase currents sit $120^\\circ$ apart (positive sequence $ABC$), so their vector sum cancels to exact **$0\\text{ A}$** in the neutral.\nSecond, at the **3rd harmonic** ($h = 3$, $180\\text{ Hz}$), multiplying the $120^\\circ$ separation by $3$ yields $3 \\times 120^\\circ = 360^\\circ \\equiv 0^\\circ$. All three $20\\text{ A}$ currents are **in phase** (zero sequence), so instead of canceling they add straight up in the neutral wire: $I_N = 20 + 20 + 20 = 3 I_3 = \\mathbf{60\\text{ A}}$.\nThird, check system effects: in a closed **Delta** transformer winding, zero-sequence triplen currents (3rd, 9th) circulate internally around the triangle and cannot exit into the three outer supply lines. Meanwhile, the **5th harmonic** ($5 \\times 120^\\circ = 600^\\circ \\equiv -120^\\circ$) is **negative sequence** ($ACB$), spinning backward to **brake** motors and heat rotors, while the **7th harmonic** ($7 \\times 120^\\circ = 840^\\circ \\equiv +120^\\circ$) is **positive sequence** ($ABC$), spinning forward."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Board-Exam Twists",
      "lead": "Circuit board exams frequently test sharp conceptual rules on wire gauges, power nonlinearity, switching continuity, mutual inductance, resonance magnification, and wattmeter sign flips—review all 15 deep cuts below.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "15 High-Yield Circuits, Transients & Polyphase Exam Deep Cuts",
          "items": [
            {
              "term": "American Wire Gauge (AWG / Brown & Sharpe) Scaling Rule",
              "tag": "DC Wires",
              "meaning": "The **American Wire Gauge (AWG)** system—also known as the **Brown & Sharpe (B&S) gauge**—numbers conductors in reverse: a **larger** gauge number means a **thinner** wire. Moving up by **3 gauge steps** (for example, from #10 AWG to #13 AWG) cuts cross-sectional area in **half** and **doubles** resistance; moving up **6 gauge steps** cuts diameter in half (and quadruples resistance); and moving up **10 gauge steps** reduces area by a factor of **$10$** and multiplies resistance by **$10$**.",
              "application": "Memorizing one single reference point—**#10 AWG solid copper** has diameter about $0.10\\text{ in}$ ($100\\text{ mils}$), cross-sectional area about $10{,}000\\text{ circular mils (CM)}$, and resistance about $1\\,\\Omega$ per $1{,}000\\text{ ft}$—lets you estimate almost any AWG wire size rapidly without a handbook table.",
              "twist": "Watch two recurring trivia questions: the alternate name for American Wire Gauge is **Brown & Sharpe (B&S) gauge**, and **silver** is the best metallic electrical conductor (followed in order by copper, gold, and aluminum).",
              "problem": "In American Wire Gauge (Brown & Sharpe), how do cross-sectional area and resistance change when wire size moves up by 3 gauge numbers (e.g., #10 AWG to #13 AWG), and what is #10 AWG solid copper's approximate resistance per `1,000 ft`?",
              "answer": "Moving up **3 gauge steps halves area and doubles resistance** (higher AWG means a thinner wire); #10 AWG solid copper is approximately **$1\\,\\Omega$ per $1{,}000\\text{ ft}$** (about $10{,}000\\text{ CM}$)."
            },
            {
              "term": "Constant-Volume Wire Stretching ($R \\propto L^2 \\propto 1/d^4$)",
              "tag": "DC Wires",
              "meaning": "When a metal wire is pulled or drawn through a die into a longer, thinner strand, **no metal is added or removed**, so total volume $V = A L$ remains constant. Stretching length by factor $k$ automatically reduces cross-sectional area to $1/k$, multiplying resistance by **$k^2$** (and cutting diameter in half multiplies resistance by **$2^4 = 16$ times**).",
              "application": "Copper rod drawing plants predict the final coil resistance directly from the draw ratio $(L_2/L_1)^2$ or $(d_1/d_2)^4$ without ever needing resistivity $\\rho$.",
              "twist": "Read the exact phrasing carefully: replacing a wire with '**a second wire twice as long of the same gauge**' doubles resistance to $2R$, whereas '**drawing or stretching the same wire to twice its length**' quadruples resistance to **$4R$**.",
              "problem": "A $3\\,\\Omega$ copper wire is drawn through a die until its length doubles (constant volume), while a second identical wire is simply replaced by a wire of the same gauge twice as long. Compare their final resistances.",
              "answer": "Drawn wire: **$12\\,\\Omega$** ($R \\propto L^2$, so $4\\times$); same-gauge double-length wire: **$6\\,\\Omega$** ($R \\propto L$, so $2\\times$)."
            },
            {
              "term": "Why Maximum Power Transfer Gives Only 50% Efficiency",
              "tag": "Network Theorems",
              "meaning": "Matching load resistance to source resistance ($R_L = R_{\\text{th}}$) maximizes the **watts** reaching the load, **but** because the same current passes through equal $R_L$ and $R_{\\text{th}}$, exactly **50%** of the generated power is wasted as heat inside the source itself.",
              "application": "Radio-frequency (RF) antennas, audio amplifiers, and communication receivers intentionally match impedance ($Z_L = Z_{\\text{th}}^*$) because signals carry microwatts and extracting maximum power matters most. Utility power plants and transmission grids never match $R_L = R_{\\text{th}}$—they keep source and line resistance tiny ($R_{\\text{th}} \\ll R_L$) to maintain efficiency above **95%**.",
              "twist": "Keep both extreme operating points straight: maximum **efficiency** approaches $100\\%$ as $R_L \\to \\infty$ (delivering almost zero power), whereas maximum **power transfer** occurs at $R_L = R_{\\text{th}}$ with strictly **50% efficiency**.",
              "problem": "Why do RF/audio amplifiers match load impedance ($R_L = R_{\\text{th}}$), whereas utility power grids keep $R_{\\text{th}} \\ll R_L$?",
              "answer": "Matching $R_L = R_{\\text{th}}$ maximizes load power at strictly **$50\\%$ efficiency** (essential for faint radio-frequency and audio signals), whereas utility grids prioritize high efficiency ($>95\\%$) by keeping source and line resistance very small compared to the load."
            },
            {
              "term": "Superposition Theorem Fails for Power",
              "tag": "Network Theorems",
              "meaning": "The **Superposition Theorem** applies to any **linear** network (built from resistors, inductors, capacitors, and linear dependent sources), stating that total branch voltage or current equals the algebraic sum of the contributions from each independent source acting alone. Because power is a **quadratic function ($P = I^2 R$)** rather than a linear one, you **cannot** add individual powers ($P_T \\neq P_1 + P_2$ whenever cross-terms exist).",
              "application": "When analyzing a multi-source circuit with Superposition, always find individual branch currents $I_1$ and $I_2$ first, sum them to get total current $I_T = I_1 + I_2$, and square only at the very end: $P = (I_1 + I_2)^2 R$.",
              "twist": "The one notable exception where individual powers **do** add is when sources operate at **different frequencies** (such as DC plus $60\\text{ Hz}$ AC, or a fundamental wave plus harmonics), because the cross-term averages to exact zero over a complete cycle.",
              "problem": "Can you find total resistor power in a two-DC-source circuit by computing $P_1$ from Source 1 alone, $P_2$ from Source 2 alone, and adding $P_1 + P_2$? When IS power superposition valid?",
              "answer": "**No** for same-frequency or direct-current sources because $P = I^2 R$ is nonlinear ($P = (I_1+I_2)^2 R \\neq I_1^2 R + I_2^2 R$). Power superposition holds only across **different frequencies** (such as DC plus AC or distinct harmonics)."
            },
            {
              "term": "Capacitor Voltage & Inductor Current Continuity (Inductive Kickback)",
              "tag": "Transients",
              "meaning": "Because finite stored energy cannot change instantaneously, **voltage across a capacitor cannot jump instantly** ($v_C(0^+) = v_C(0^-)$) and **current through an inductor cannot jump instantly** ($i_L(0^+) = i_L(0^-)$). By contrast, capacitor **current** and inductor **voltage** can jump abruptly the instant a switch moves.",
              "application": "Opening a switch in series with an energized relay coil or DC motor field winding tries to force $di/dt$ toward $-\\infty$, causing $v_L = L\\,di/dt$ to spike to thousands of volts (**inductive kickback**) and arc across switch contacts. Engineers prevent damage by connecting a **flyback diode** or **field discharge resistor** across the coil.",
              "twist": "Memorize the four DC switching snapshots: an **uncharged capacitor** behaves like a **short circuit** at $t = 0^+$ and an **open circuit** at $t = \\infty$, while a **de-energized inductor** behaves like an **open circuit** at $t = 0^+$ and a **short circuit** at $t = \\infty$.",
              "problem": "Right after a DC switch flips at $t = 0^+$, which two quantities cannot jump instantaneously—and why does opening a switch on an energized relay coil create a dangerous arc?",
              "answer": "**Capacitor voltage $v_C$** and **inductor current $i_L$** cannot jump instantaneously. Opening an energized coil forces rapid current decay ($di/dt \\to -\\infty$), spiking $v_L = L\\,di/dt$ (**inductive kickback**) unless clamped by a flyback diode or discharge resistor."
            },
            {
              "term": "Time Constant Milestones ($1\\tau, 5\\tau$) & Double-Energy Transients",
              "tag": "Transients",
              "meaning": "One time constant ($1\\tau$) is the duration required for a first-order exponential curve to complete **$63.2\\%$** ($1 - e^{-1}$) of its rise toward steady state, or equivalently to decay down to **$36.8\\%$** ($e^{-1}$) of its starting value. A **single-energy transient** occurs in pure RC or pure RL networks (governed by a first-order ordinary differential equation, ODE), while a **double-energy transient** occurs in RLC networks storing both electric and magnetic energy (governed by a second-order ODE).",
              "application": "Resistor-capacitor debounce timers, soft-start circuits, and protective-relay time delays use $1\\tau$ to set trigger thresholds and treat **$5\\tau$ ($99.3\\%$ complete)** as practical steady state.",
              "twist": "Watch careful wording: 'time to decay **by** $63.2\\%$' and 'time to decay **to** $36.8\\%$' describe the exact same milestone—**$1\\tau$**. Also, if a charging curve kept rising at its initial slope $V/L$ without curving over, it would reach its final value in exact **$1\\tau$**.",
              "problem": "What percentage of a first-order exponential transition finishes after $1\\tau$ and after $5\\tau$, and what distinguishes a single-energy transient from a double-energy transient?",
              "answer": "$1\\tau$ completes **$63.2\\%$** (leaving $36.8\\%$ remaining); $5\\tau$ completes **$99.3\\%$** (practical steady state). Pure RC or RL circuits produce **single-energy** (first-order) transients, whereas RLC circuits produce **double-energy** (second-order) transients."
            },
            {
              "term": "CIVIL Memory Hook & Why Complex Power Uses the Conjugate",
              "tag": "AC Phasors",
              "meaning": "The word **C-I-V-I-L** summarizes AC phase relationships: in a **C**apacitor, current (**I**) leads voltage (**V**), giving a leading power factor; in an inductor (**L**), voltage (**V**) leads current (**I**), giving a lagging power factor. Defining complex power with the current conjugate, $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^* = VI\\angle(\\theta_V - \\theta_I)$, ensures that inductive loads ($\\theta_V > \\theta_I$) carry **positive $+Q$** (absorbing lagging VARs) while capacitive loads carry **negative $-Q$** (supplying VARs).",
              "application": "Utility billing meters and Institute of Electrical and Electronics Engineers (IEEE) standards follow this exact convention—treating inductive motors as positive $+Q$ loads and capacitor banks as negative $-Q$ sources—so plant reactive powers add cleanly.",
              "twist": "In a pure resistor, voltage and current are completely **in phase** ($\\theta = 0^\\circ$, $\\text{PF} = 1$). Adding series resistance to an RC or RL circuit pulls the phase angle **closer to $0^\\circ$**, raising the power factor.",
              "problem": "Why is complex power defined as $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$ (using the current conjugate) rather than $\\mathbf{V}\\mathbf{I}$?",
              "answer": "Conjugating $\\mathbf{I}$ sets $\\angle\\mathbf{S} = \\theta_V - \\theta_I$, assigning **positive $+Q$** to inductive (lagging) loads and **negative $-Q$** to capacitive (leading) loads in accordance with Institute of Electrical and Electronics Engineers (IEEE) convention."
            },
            {
              "term": "Voltage Magnification ($Q V_s$) vs. Current Magnification ($Q I_s$)",
              "tag": "Resonance",
              "meaning": "At **series resonance**, impedance drops to its minimum $Z = R$, allowing large current to flow and building huge voltages individually across $L$ and $C$: **$V_L = V_C = Q V_s$** (often $10$ to $100$ times the supply voltage). At **parallel resonance**, total impedance peaks so supply line current becomes very small, while a large circulating tank current **$I_L \\approx I_C \\approx Q I_{\\text{line}}$** sloshes back and forth between the coil and capacitor.",
              "application": "Radio receivers exploit high-$Q$ series resonance to amplify faint microvolt antenna signals, whereas power engineers guard against accidental series resonance on underground cables and transformers that could puncture insulation.",
              "twist": "Match each circuit type with its role: **series resonance** is a **voltage** magnifier (**acceptor** circuit, minimum $Z$), whereas **parallel resonance** is a **current** magnifier (**rejector** circuit, maximum $Z$).",
              "problem": "At resonance, how do series RLC and parallel RLC circuits differ in impedance extremum and which quantity gets magnified by quality factor $Q$?",
              "answer": "**Series resonance** (acceptor circuit) produces **minimum impedance $Z = R$** and magnifies **voltage** ($V_L = V_C = Q V_s$); **parallel resonance** (rejector circuit) produces **maximum impedance** and magnifies **circulating tank current** ($I_L \\approx I_C \\approx Q I_{\\text{line}}$)."
            },
            {
              "term": "Delta vs. Wye Load Power Ratio ($P_\\Delta = 3 P_Y$)",
              "tag": "Polyphase",
              "meaning": "Take three identical impedances wired first in **Wye**, then reconnect the exact same three elements in **Delta** across the same three-phase line voltage $V_L$. In Delta, each element receives $\\sqrt{3}$ times higher voltage ($V_L$ rather than $V_L / \\sqrt{3}$), so each draws $3$ times more power—giving **$P_\\Delta = 3 P_Y$** and **$I_{L,\\Delta} = 3 I_{L,Y}$**.",
              "application": "**Wye–Delta ($Y$–$\\Delta$) starters** initially connect a Delta-rated three-phase induction motor in Wye during startup to cut both starting line current and starting torque to **$1/3$**, then switch to Delta once the rotor approaches full speed.",
              "twist": "Remember all three open-circuit fault fractions for balanced resistive banks: losing one supply line fuse drops a **Wye** bank to **$50\\%$** ($1/2$) and also drops a **Delta** bank to **$50\\%$** ($1/2$), whereas losing one **internal branch** inside a Delta bank leaves two intact branches across $V_L$ and drops power only to **$2/3$**.",
              "problem": "Why does a Wye–Delta starter connect a Delta-rated 3-phase induction motor in Wye during startup?",
              "answer": "In Wye, each stator winding receives $1/\\sqrt{3}$ of line voltage, cutting both **starting line current** and **starting torque** to exactly **$1/3$** of their direct-on-line Delta values."
            },
            {
              "term": "Two-Wattmeter Reading Sign Table & Blondel's Theorem",
              "tag": "Polyphase",
              "meaning": "By **Blondel's Theorem**, measuring total active power in any $N$-wire electrical system requires at most **$N - 1$ wattmeters**—so two wattmeters suffice for any three-wire three-phase load (even if unbalanced). For a balanced three-phase load, the ratio $W_2 / W_1$ tracks power factor directly: **$W_1 = W_2$** at $\\text{PF} = 1.0$; **$W_2 = 0$** at $\\text{PF} = 0.50$ ($\\theta = 60^\\circ$); **$W_2 < 0$** whenever $\\text{PF} < 0.50$; and **$W_1 = -W_2$** at $\\text{PF} = 0$.",
              "application": "Field crews testing a lightly loaded three-phase induction motor (often running near $\\text{PF} \\approx 0.30$) routinely see one analog wattmeter deflect backward; they reverse its potential-coil leads to read upscale and then **subtract** that reading from the other meter.",
              "twist": "If one wattmeter reads **zero** while the other reads $10\\text{ kW}$, total real power is $10\\text{ kW}$ and the load power factor is **$0.50$**—never zero.",
              "problem": "By Blondel's Theorem, how many wattmeters are required for an unbalanced 3-wire vs. 4-wire 3-phase system—and what does one negative wattmeter reading mean on a balanced 3-wire load?",
              "answer": "An $N$-wire system requires at most **$N - 1$** wattmeters (two for a three-wire system, and three for an unbalanced four-wire system). On a balanced three-wire load, one negative wattmeter reading indicates **$\\text{PF} < 0.50$** ($\\theta > 60^\\circ$)."
            },
            {
              "term": "Floating (Open) Neutral Hazard in Unbalanced 4-Wire Systems",
              "tag": "Polyphase",
              "meaning": "In a four-wire Wye distribution feeder, the grounded neutral wire anchors the load star point at $0\\text{ V}$ so every phase maintains its steady line-to-neutral voltage $V_L / \\sqrt{3}$ (such as $230\\text{ V}$). If the neutral wire breaks (**open neutral**) while the three phases carry unequal loads, the floating star point shifts toward the **heaviest-loaded phase** (lowest impedance), causing voltage on the heavy phase to sag while pushing voltage on the **lightly loaded phases** dangerously upward toward full line-to-line voltage ($400\\text{ V}$).",
              "application": "Because an open neutral can immediately burn out refrigerators, computers, and lighting on lightly loaded building circuits, the **Philippine Electrical Code (PEC)** strictly prohibits installing a single-pole fuse or switch in a grounded neutral conductor alone.",
              "twist": "Keep the direction crystal clear: during an open neutral, the **lightest-loaded phase** (highest impedance) receives the **highest destructive overvoltage**, while the heaviest-loaded phase sags.",
              "problem": "Why does PEC prohibit placing a single-pole fuse or switch in the grounded neutral conductor alone on an unbalanced 4-wire Wye feeder?",
              "answer": "Opening the neutral lets the load star point float toward the **heaviest-loaded phase**, imposing severe **overvoltage** on lightly loaded phases that can destroy connected appliances and equipment."
            },
            {
              "term": "Phase Sequence ($ABC$ vs. $ACB$) & Swapping Two Supply Wires",
              "tag": "Polyphase",
              "meaning": "**Phase sequence** is the chronological order in which the three phase voltages reach their positive peaks: standard positive sequence **$ABC$** ($0^\\circ, -120^\\circ, +120^\\circ$) versus reversed negative sequence **$ACB$** ($0^\\circ, +120^\\circ, -120^\\circ$). Interchanging **any two** of the three supply conductors reverses the phase sequence immediately.",
              "application": "Reversing phase sequence reverses the rotating magnetic field inside every three-phase induction or synchronous motor (causing pumps, fans, or elevators to spin backward) and alters branch current magnitudes in unbalanced reactive loads, whereas balanced resistive heaters are completely unaffected.",
              "twist": "Swapping **two** wires reverses phase sequence ($ABC$ becomes $ACB$), whereas cycling all **three** wires in order ($A$ to $B$ to $C$ to $A$) preserves the **exact same** phase sequence ($ABC = BCA = CAB$).",
              "problem": "What happens to 3-phase sequence when you swap any two supply wires versus cycling all three wires ($A \\to B \\to C \\to A$), and which equipment is affected?",
              "answer": "Swapping **two** wires reverses phase sequence ($ABC$ to $ACB$), reversing three-phase motor rotation and changing unbalanced reactive branch currents; cycling all **three** wires preserves sequence ($ABC = BCA = CAB$)."
            },
            {
              "term": "Mutual Inductance: Dot Convention, $M = (L_{\\text{aid}} - L_{\\text{opp}})/4$ & Reflected Impedance",
              "tag": "Coupled Coils",
              "meaning": "Under the **dot convention**, if both coil currents **enter** (or both **leave**) dotted terminals, their magnetic fluxes aid ($+M$); if one enters a dotted terminal while the other leaves a dotted terminal, their fluxes oppose ($-M$). The coupling coefficient satisfies $k = M / \\sqrt{L_1 L_2} \\le 1$. Subtracting series-opposing inductance ($L_1 + L_2 - 2M$) from series-aiding inductance ($L_1 + L_2 + 2M$) leaves exactly **$4M$**, and the reflected impedance $Z_r = \\omega^2 M^2 / Z_2$ **flips** the sign of the secondary reactance.",
              "application": "Technicians measure series-aiding inductance $L_{\\text{aid}}$ and series-opposing inductance $L_{\\text{opp}}$ on an inductance-capacitance-resistance (LCR) meter to extract mutual inductance $M = (L_{\\text{aid}} - L_{\\text{opp}}) / 4$ without opening a sealed transformer.",
              "twist": "Watch two classic exam traps: first, divide $(L_{\\text{aid}} - L_{\\text{opp}})$ by **$4$** (not $2$); second, an **inductive** secondary ($+j X_2$) reflects a **capacitive** ($-j$) reactance back into the primary because $Z_2$ sits in the denominator of $\\omega^2 M^2 / Z_2$.",
              "problem": "Two coupled coils measure $52\\text{ mH}$ in series-aiding and $20\\text{ mH}$ in series-opposing. What is $M$, and what type of reactance does an inductive secondary reflect into the primary?",
              "answer": "$M = (52 - 20)/4 = 32/4 = \\mathbf{8.0\\text{ mH}}$; an inductive secondary reflects **capacitive ($-j$)** reactance ($Z_r = \\omega^2 M^2 / Z_2$)."
            },
            {
              "term": "Admittance Susceptance Sign ($Y = G + jB$) & Reactive Power",
              "tag": "April 2026 Lead",
              "meaning": "Taking the reciprocal $\\mathbf{Y} = 1/\\mathbf{Z}$ reverses the imaginary sign: an **inductive** load ($\\mathbf{Z} = R + jX_L$) has **negative** susceptance ($\\mathbf{Y} = G - jB_L$), whereas a **capacitive** load ($\\mathbf{Z} = R - jX_C$) has **positive** susceptance ($\\mathbf{Y} = G + jB_C$). When given root-mean-square (RMS) current $I$ and admittance $\\mathbf{Y}$, invert to $\\mathbf{Z} = 1/\\mathbf{Y}$ first and then compute $Q = I^2 X$ (which is negative for a capacitive $+jB$ load).",
              "application": "Nodal AC power-flow solvers store parallel loads in admittance form $\\mathbf{Y}$ so parallel branches add cleanly. For instance, with $I = 3\\text{ A}$ and $\\mathbf{Y} = 0.4 + j0.5\\text{ S}$, inverting gives $\\mathbf{Z} = (0.4 - j0.5)/(0.16 + 0.25) = 0.976 - j1.220\\,\\Omega$, so $Q = 3^2(-1.220) \\approx -11.0\\text{ VAR}$.",
              "twist": "Use $Q = -V^2 B$ when **voltage $V$** is known, and use $Q = I^2 \\operatorname{Im}(1/\\mathbf{Y})$ when **current $I$** is known—never multiply $I^2 B$.",
              "problem": "Is a load with admittance $Y = 0.30 + j0.40\\text{ S}$ inductive or capacitive, and how do you find its reactive power $Q$ when given RMS current $I$?",
              "answer": "**Capacitive** (positive susceptance $+jB$ means leading current). Invert $\\mathbf{Z} = 1/\\mathbf{Y} = (0.30 - j0.40)/(0.09 + 0.16) = 1.20 - j1.60\\,\\Omega$, then compute $Q = I^2 X = -1.60 I^2$ (negative VAR)."
            },
            {
              "term": "Millman's Theorem & Reciprocity Theorem Scope",
              "tag": "Network Theorems",
              "meaning": "**Millman's Theorem** finds the common terminal voltage of parallel practical voltage sources in one step by weighting each source voltage by its branch conductance $G_k = 1/r_k$: $V_{\\text{bus}} = \\frac{\\sum E_k G_k}{\\sum G_k}$. The **Reciprocity Theorem** states that in a linear, **passive**, bilateral network containing a single independent source, swapping the positions of the source and the ideal ammeter (or voltmeter) leaves the reading unchanged—**failing** whenever dependent sources or nonlinear components are present.",
              "application": "Engineers use Millman's theorem to solve parallel DC battery banks and unbalanced three-phase floating-neutral shifts ($V_{O'O}$) in seconds without setting up simultaneous equations.",
              "twist": "Always scan the schematic before invoking Reciprocity: if even one **dependent source** (such as $2v_x$ or $3i_x$) appears in the circuit, the Reciprocity Theorem is **invalid**.",
              "problem": "When does the Reciprocity theorem fail, and what weighting factor does Millman's theorem use for parallel voltage-source branches?",
              "answer": "Reciprocity fails whenever **dependent sources** or nonlinear elements are present; Millman's theorem weights each branch voltage by its **conductance** $G_k = 1/r_k$."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
