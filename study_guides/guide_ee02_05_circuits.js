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
  "intro": "Circuit analysis underpins electrical machines, transformers, and power systems. Each page opens with a focused problem—including one-condition changes in transients, resonance, and 3-phase systems—followed by the governing formula, steps, and common mistakes.",
  "sections": [
    {
      "id": "circuits-dc-fundamentals",
      "heading": "1. DC Circuits: Ohm's Law, Wire Resistance, Kirchhoff & Wye–Delta",
      "lead": "As a helpful mental analogy (not a literal mechanism), picture voltage as water pressure, current as flow rate, and resistance as a narrow pipe squeezing the flow.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ohm's Law, Power & Real Wire Resistance",
          "body": "Real copper and aluminum wires are not perfect zero-ohm links—their resistance depends on length, cross-sectional area, and temperature:",
          "formulas": [
            {
              "label": "Ohm's Law & DC Electric Power",
              "eq": "\\begin{aligned}V &= I R \\\\P &= V I = I^2 R = \\frac{V^2}{R}\\end{aligned}",
              "vars": [
                [
                  "$V$",
                  "electrical pressure / voltage across a component (Volts, V)"
                ],
                [
                  "$I$",
                  "steady electric current flowing through it (Amperes, A)"
                ],
                [
                  "$R$",
                  "opposition to current flow (Ohms, $\\Omega$)"
                ],
                [
                  "$P$",
                  "rate of electrical energy use or heat released (Watts, W; energy $W = P t$ in Joules or kWh)"
                ]
              ],
              "steps": [
                "Pick the two known quantities out of $V$, $I$, $R$, and $P$.",
                "Use $V = IR$ to find the missing electrical quantity.",
                "Pick whichever power form skips extra steps: $I^2R$ for series loads (same $I$), or $V^2/R$ for parallel loads (same $V$)."
              ],
              "variations": [
                "**Rated bulb/heater resistance:** A bulb marked `100 W, 220 V` has hot resistance $R = V^2/P = 220^2/100 = 484\\,\\Omega$.",
                "**Series vs. parallel bulbs:** In parallel (same $V$), lower $R$ glows brighter ($P = V^2/R$). In series (same $I$), higher $R$ glows brighter ($P = I^2R$)."
              ],
              "example": "A heater with $R = 5\\,\\Omega$ carries $I = 12\\text{ A}$: voltage is $V = 12 \\times 5 = 60\\text{ V}$, and heat power is $P = 12^2 \\times 5 = 720\\text{ W}$ (or $60 \\times 12 = 720\\text{ W}$).",
              "trap": "Never use a resistor's cold resistance when a problem asks for the hot operating power of an incandescent filament—compute $R_{\\text{hot}} = V_{\\text{rated}}^2 / P_{\\text{rated}}$.",
              "problem": "A $5\\,\\Omega$ heater carries $12\\text{ A}$ DC. Find its voltage drop and power dissipated—and state which of two incandescent bulbs (`100 W, 220 V` vs. `40 W, 220 V`) glows brighter when wired in **series** across $220\\text{ V}$.",
              "answer": "$V = 60\\text{ V}$, $P = 720\\text{ W}$; in **series**, the **`40 W` bulb** glows brighter (higher hot resistance takes larger $I^2R$ share).",
              "walkthrough": "$V = IR = 12(5) = 60\\text{ V}$ and $P = I^2R = 144(5) = 720\\text{ W}$. Hot resistance scales as $R = V^2/P$, so the `40 W` bulb has $2.5\\times$ higher resistance than the `100 W` bulb; in series both carry the same current, so $P = I^2R$ is larger on the `40 W` bulb."
            },
            {
              "label": "Wire Resistance, Circular Mils & Stretching",
              "eq": "\\begin{aligned}R &= \\rho\\frac{L}{A}, \\quad A_{\\text{CM}} = d_{\\text{mils}}^2 \\\\\\frac{R_2}{R_1} &= \\left(\\frac{L_2}{L_1}\\right)^2 = \\left(\\frac{d_1}{d_2}\\right)^4 \\;\\text{(drawn)}\\end{aligned}",
              "vars": [
                [
                  "$R$",
                  "wire resistance ($\\Omega$)"
                ],
                [
                  "$\\rho$",
                  "resistivity of the metal ($\\Omega\\cdot\\text{m}$ in SI; $\\Omega\\cdot\\text{CM/ft}$ in English—copper $\\approx 10.4\\,\\Omega\\cdot\\text{CM/ft}$ at $20^\\circ\\text{C}$)"
                ],
                [
                  "$L, A$",
                  "wire length (m or ft) and cross-sectional area ($\\text{m}^2$ or circular mils, CM)"
                ],
                [
                  "$d_{\\text{mils}}$",
                  "round wire diameter in **mils** ($1\\text{ mil} = 0.001\\text{ in}$; $1\\text{ in} = 1{,}000\\text{ mils}$)"
                ]
              ],
              "steps": [
                "Check unit system: SI uses $\\rho$ in $\\Omega\\cdot\\text{m}$, $L$ in m, $A = \\pi d^2/4$ in $\\text{m}^2$; English wire tables use $\\rho$ in $\\Omega\\cdot\\text{CM/ft}$, $L$ in ft, and $A_{\\text{CM}} = d_{\\text{mils}}^2$ (no $\\pi/4$!).",
                "Plug into $R = \\rho L / A$.",
                "If a wire is **stretched or drawn** (same metal volume $V = A L$!), use $R_2/R_1 = (L_2/L_1)^2 = (d_1/d_2)^4$."
              ],
              "variations": [
                "**Square-mils to Circular-mils:** $A_{\\text{CM}} = \\frac{4}{\\pi} A_{\\text{sq mils}} \\approx 1.273\\, A_{\\text{sq mils}}$ (for rectangular busbars!).",
                "**Comparing two metals:** For equal resistance and length, $A_2/A_1 = \\rho_2/\\rho_1$."
              ],
              "example": "A $500\\text{ ft}$ copper wire ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) of diameter $0.10\\text{ in} = 100\\text{ mils}$ has $A = 100^2 = 10{,}000\\text{ CM}$, so $R = 10.4(500)/10{,}000 = 0.52\\,\\Omega$. If a $2\\,\\Omega$ wire is drawn to $3\\times$ its length, $R_2 = 2(3^2) = 18\\,\\Omega$.",
              "trap": "Stretching a wire to $3\\times$ its length ALSO thins its area to $1/3$, so resistance grows by $3^2 = 9\\times$—NOT $3\\times$!",
              "problem": "A $500\\text{ ft}$ copper wire ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) has diameter $0.10\\text{ in}$. Find its resistance—and if a separate $2.0\\,\\Omega$ copper wire is drawn through a die to **$3\\times$ its original length** (constant metal volume), find its new resistance.",
              "answer": "$0.52\\,\\Omega$ for the $500\\text{ ft}$ wire; **$18.0\\,\\Omega$** for the drawn wire.",
              "walkthrough": "Convert $0.10\\text{ in} = 100\\text{ mils}$, so $A = 100^2 = 10{,}000\\text{ CM}$ and $R = 10.4(500)/10{,}000 = 0.52\\,\\Omega$. Drawing to $3\\times$ length thins area to $1/3$, so $R_2 = R_1(3)^2 = 2.0(9) = 18.0\\,\\Omega$."
            },
            {
              "label": "Resistance vs. Temperature (Inferred Zero $T_0$)",
              "eq": "\\begin{aligned}R_2 &= R_1\\left[1 + \\alpha_1(T_2 - T_1)\\right] \\\\\\frac{R_2}{R_1} &= \\frac{T_0 + T_2}{T_0 + T_1}, \\quad \\alpha_1 = \\frac{1}{T_0 + T_1}\\end{aligned}",
              "vars": [
                [
                  "$R_1, R_2$",
                  "wire resistances at initial temperature $T_1$ and new temperature $T_2$ ($\\Omega$)"
                ],
                [
                  "$\\alpha_1$",
                  "temperature coefficient of resistance **specifically at $T_1$** ($^\\circ\\text{C}^{-1}$); metals have $\\alpha > 0$"
                ],
                [
                  "$T_0$",
                  "inferred absolute zero magnitude ($234.5^\\circ\\text{C}$ for annealed copper; $228.1^\\circ\\text{C}$ for aluminum)"
                ]
              ],
              "steps": [
                "Verify whether $\\alpha$ is quoted at your starting temperature $T_1$ (often $20^\\circ\\text{C}$ or $0^\\circ\\text{C}$).",
                "If $T_0$ is known (like $234.5^\\circ\\text{C}$ for copper), use the shortcut ratio $R_2/R_1 = (T_0 + T_2)/(T_0 + T_1)$ directly—no need to recompute $\\alpha$!",
                "If $\\alpha_0$ at $0^\\circ\\text{C}$ is given instead, compute $T_0 = 1/\\alpha_0$, then use the ratio."
              ],
              "variations": [
                "**Finding temperature rise $\\Delta T$ of a motor winding:** Measure cold $R_1$ at $T_1$ and hot $R_2$, then solve $T_2 = (R_2/R_1)(T_0 + T_1) - T_0$ and $\\Delta T = T_2 - T_1$.",
                "**Carbon & semiconductors:** Have **negative** $\\alpha$—their resistance drops as temperature rises."
              ],
              "example": "A copper coil ($T_0 = 234.5^\\circ\\text{C}$) measures $40\\,\\Omega$ at $20^\\circ\\text{C}$. At $75^\\circ\\text{C}$: $R_2 = 40 \\times \\frac{234.5 + 75}{234.5 + 20} = 40 \\times \\frac{309.5}{254.5} \\approx 48.64\\,\\Omega$.",
              "trap": "Never plug $\\alpha_{20}$ (measured at $20^\\circ\\text{C}$) directly into $R_2 = R_1[1 + \\alpha(T_2 - T_1)]$ when $T_1 = 50^\\circ\\text{C}$! Convert via $T_0$ first.",
              "problem": "An annealed copper coil ($T_0 = 234.5^\\circ\\text{C}$) measures $40.0\\,\\Omega$ at $20^\\circ\\text{C}$. Calculate its resistance when operating hot at $75^\\circ\\text{C}$.",
              "answer": "**$48.64\\,\\Omega$**.",
              "walkthrough": "Use the inferred-zero ratio directly: $R_2 = R_1 (T_0 + T_2)/(T_0 + T_1) = 40 \\times (234.5 + 75)/(234.5 + 20) = 40(309.5/254.5) \\approx 48.64\\,\\Omega$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Kirchhoff's Laws, Divider Shortcuts & Wye–Delta Transformations",
          "body": "Two conservation laws govern every circuit on earth, and Wye–Delta conversions crack stubborn bridge networks that are neither series nor parallel:",
          "formulas": [
            {
              "label": "Kirchhoff's Laws (KCL, KVL) & Divider Shortcuts",
              "eq": "\\begin{aligned}\\sum I_{\\text{in}} &= \\sum I_{\\text{out}}, \\quad \\sum V_{\\text{loop}} = 0 \\\\V_x &= V_s\\frac{R_x}{R_{\\text{tot}}}, \\quad I_1 = I_t\\frac{R_2}{R_1 + R_2}\\end{aligned}",
              "vars": [
                [
                  "$V_x, R_x$",
                  "voltage drop across one series resistor $R_x$ out of total series resistance $R_{\\text{tot}}$"
                ],
                [
                  "$I_1, R_2$",
                  "current through branch $R_1$ uses the **opposite** branch resistor $R_2$ in the numerator!"
                ],
                [
                  "$V_s, I_t$",
                  "total voltage across the series string (V) or total current entering the two parallel branches (A)"
                ]
              ],
              "steps": [
                "Use **KCL** at any wire junction (node): total current entering equals total current leaving.",
                "Use **KVL** around any closed loop: voltage rises equal voltage drops.",
                "For quick splits: **Voltage Divider** puts the **same** resistor on top ($R_x/R_{\\text{tot}}$); **2-branch Current Divider** puts the **other** resistor on top ($R_2/(R_1+R_2)$)."
              ],
              "variations": [
                "**3+ parallel branches current divider:** Do NOT use the 2-resistor trick! Use $I_k = I_t (R_{\\text{eq}} / R_k) = I_t (G_k / G_{\\text{tot}})$ where $G = 1/R$.",
                "**Terminal voltage of a battery/source:** $V_t = E - I r_{\\text{int}}$ when discharging, or $V_t = E + I r_{\\text{int}}$ when charging."
              ],
              "example": "Across $4\\,\\Omega$ and $6\\,\\Omega$ in series with $24\\text{ V}$: $V_{6\\Omega} = 24 \\times \\frac{6}{4+6} = 14.4\\text{ V}$. With $10\\text{ A}$ entering $4\\,\\Omega \\parallel 6\\,\\Omega$: $I_{4\\Omega} = 10 \\times \\frac{6}{4+6} = 6.0\\text{ A}$.",
              "trap": "In a 2-branch current divider, the **smaller** resistor takes the **larger** current—always put the **opposite** resistor in the numerator!",
              "problem": "A $4\\,\\Omega$ resistor and a $6\\,\\Omega$ resistor are connected (a) in series across $24\\text{ V}$, and (b) in parallel sharing $10\\text{ A}$ total. Find the voltage across the $6\\,\\Omega$ resistor in (a) and the current through the $4\\,\\Omega$ resistor in (b).",
              "answer": "(a) $V_{6\\Omega} = 14.4\\text{ V}$; (b) $I_{4\\Omega} = 6.0\\text{ A}$.",
              "walkthrough": "Voltage divider uses the same resistor on top: $V_{6\\Omega} = 24 \\times 6/(4+6) = 14.4\\text{ V}$. Two-branch current divider uses the **opposite** resistor on top: $I_{4\\Omega} = 10 \\times 6/(4+6) = 6.0\\text{ A}$."
            },
            {
              "label": "Delta-to-Wye ($\\Delta \\to Y$) Conversion",
              "eq": "\\begin{aligned}R_1 &= \\frac{R_b R_c}{R_a + R_b + R_c} \\\\R_Y &= \\frac{R_\\Delta}{3} \\;\\text{(if all three are equal)}\\end{aligned}",
              "vars": [
                [
                  "$R_1$",
                  "Wye leg connected to node 1 ($\\Omega$)"
                ],
                [
                  "$R_b, R_c$",
                  "the two Delta resistors touching node 1 (the two **adjacent** branches)"
                ],
                [
                  "$R_a + R_b + R_c$",
                  "sum of all three Delta resistors around the triangle ($\\Omega$)"
                ]
              ],
              "steps": [
                "Confirm you have a **3-terminal** triangle ($\\Delta$ or $\\pi$) network.",
                "Draw the imaginary Wye ($Y$ or $T$) inside the triangle so each Wye leg touches one corner.",
                "Each Wye leg equals **(product of the two touching Delta sides) $\\div$ (sum of all three Delta sides)**."
              ],
              "variations": [
                "**Balanced bridge shortcut:** In a Wheatstone bridge, if opposite products match ($R_1 R_4 = R_2 R_3$), zero current flows in the middle branch—remove it without doing $\\Delta \\to Y$!",
                "**Equal resistors:** Converting three equal $R_\\Delta$ resistors to Wye simply divides by 3 ($R_Y = R_\\Delta / 3$)."
              ],
              "example": "A Delta has $R_a = 30\\,\\Omega$, $R_b = 10\\,\\Omega$, $R_c = 20\\,\\Omega$ (sum $= 60\\,\\Omega$). The three Wye legs are $R_1 = (10 \\times 20)/60 = 3.33\\,\\Omega$, $R_2 = (20 \\times 30)/60 = 10\\,\\Omega$, and $R_3 = (30 \\times 10)/60 = 5\\,\\Omega$.",
              "trap": "$\\Delta \\leftrightarrow Y$ applies strictly to a **3-terminal** network—never drop a 4th wire attached to the center!",
              "problem": "Convert a Delta resistor network with sides $R_a = 30\\,\\Omega$, $R_b = 10\\,\\Omega$, and $R_c = 20\\,\\Omega$ into its equivalent Wye legs $R_1, R_2, R_3$.",
              "answer": "$R_1 = 3.33\\,\\Omega$, $R_2 = 10.0\\,\\Omega$, $R_3 = 5.0\\,\\Omega$.",
              "walkthrough": "Sum of Delta sides is $30 + 10 + 20 = 60\\,\\Omega$. Each Wye leg equals the product of its two adjacent Delta sides divided by $60$: $R_1 = 10(20)/60 = 3.33\\,\\Omega$, $R_2 = 20(30)/60 = 10\\,\\Omega$, $R_3 = 30(10)/60 = 5\\,\\Omega$."
            },
            {
              "label": "Wye-to-Delta ($Y \\to \\Delta$) Conversion",
              "eq": "\\begin{aligned}R_a &= \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1} \\\\R_\\Delta &= 3 R_Y \\;\\text{(if all three are equal)}\\end{aligned}",
              "vars": [
                [
                  "$R_a$",
                  "Delta side sitting **directly across** from Wye leg $R_1$ ($\\Omega$)"
                ],
                [
                  "$R_1, R_2, R_3$",
                  "the three Wye leg resistances ($\\Omega$)"
                ],
                [
                  "$R_1 R_2 + R_2 R_3 + R_3 R_1$",
                  "sum of all three pairwise products (same numerator for all three Delta sides!)"
                ]
              ],
              "steps": [
                "Compute the common numerator $N = R_1 R_2 + R_2 R_3 + R_3 R_1$ once.",
                "To get any Delta side, divide $N$ by the single Wye leg pointing **opposite** to that side.",
                "Check sanity: every Delta resistor must be larger than the Wye legs (for equal resistors, $R_\\Delta = 3 R_Y$)."
              ],
              "variations": [
                "**Capacitors $\\Delta \\leftrightarrow Y$:** Capacitors invert the rule! Equal capacitors give $C_Y = 3 C_\\Delta$ and $C_\\Delta = C_Y / 3$ (because $X_C = 1/(\\omega C)$).",
                "**Inductors $\\Delta \\leftrightarrow Y$:** Inductors behave just like resistors ($L_Y = L_\\Delta / 3$ and $L_\\Delta = 3 L_Y$)."
              ],
              "example": "Wye legs $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, $R_3 = 8\\,\\Omega$ give common numerator $N = 2(4) + 4(8) + 8(2) = 56$. Opposite Delta sides are $R_a = 56/2 = 28\\,\\Omega$, $R_b = 56/4 = 14\\,\\Omega$, and $R_c = 56/8 = 7\\,\\Omega$.",
              "trap": "Do NOT mix up capacitor and resistor ratios: for equal capacitors, **$C_\\Delta = C_Y / 3$** (opposite of resistors!).",
              "problem": "Convert a Wye resistor network with legs $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, $R_3 = 8\\,\\Omega$ into its equivalent Delta sides—and state how equal **capacitors** scale between Wye and Delta.",
              "answer": "$R_a = 28\\,\\Omega$, $R_b = 14\\,\\Omega$, $R_c = 7\\,\\Omega$; for equal capacitors, $C_\\Delta = C_Y / 3$ (inverted compared to resistors).",
              "walkthrough": "Common numerator $N = 2(4) + 4(8) + 8(2) = 56$. Divide $N$ by each opposite Wye leg: $56/2 = 28\\,\\Omega$, $56/4 = 14\\,\\Omega$, $56/8 = 7\\,\\Omega$. Because $X_C \\propto 1/C$, equal capacitors satisfy $C_Y = 3 C_\\Delta$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-dc-theorems",
      "heading": "2. Network Analysis: Nodal, Mesh, Thevenin, Norton & Max Power",
      "lead": "When circuits have multiple batteries or sources, systematic methods beat messy series–parallel algebra every time.",
      "blocks": [
        {
          "type": "concept",
          "title": "Nodal Analysis, Mesh Analysis & Equivalent Circuits",
          "body": "Pick **Nodal** when there are fewer nodes than loops (or many current sources), **Mesh** when there are fewer loops (or voltage sources), and **Thevenin/Norton** whenever one load resistor keeps changing:",
          "formulas": [
            {
              "label": "Nodal Analysis (KCL in Terms of Node Voltages)",
              "eq": "\\sum_{j} \\frac{V_k - V_j}{R_{kj}} = I_{\\text{in},k}",
              "vars": [
                [
                  "$V_k$",
                  "unknown voltage at node $k$ measured relative to the chosen reference ground ($0\\text{ V}$)"
                ],
                [
                  "$V_j, R_{kj}$",
                  "neighboring node voltage $V_j$ connected to node $k$ through resistor $R_{kj}$"
                ],
                [
                  "$I_{\\text{in},k}$",
                  "net independent current sources feeding directly into node $k$ (A)"
                ]
              ],
              "steps": [
                "Pick the node touching the most branches as **reference ground ($0\\text{ V}$)**.",
                "Label the remaining $n - 1$ non-reference nodes $V_1, V_2, \\dots$ and write KCL (leaving currents $= $ entering current sources).",
                "Solve the linear system (or your scientific calculator's EQN mode) for every node voltage."
              ],
              "variations": [
                "**Supernode:** If a voltage source sits between two non-reference nodes ($V_1 - V_2 = V_s$), wrap both nodes in one combined KCL bubble plus the constraint equation $V_1 - V_2 = V_s$.",
                "**Millman's Theorem shortcut:** For parallel voltage sources ($V_i$ in series with $R_i$) feeding one node, $V_{\\text{node}} = \\frac{\\sum (V_i / R_i)}{\\sum (1 / R_i)}$!"
              ],
              "example": "Node $V$ connects to $24\\text{ V}$ via $4\\,\\Omega$, to ground via $6\\,\\Omega$, and to $12\\text{ V}$ via $12\\,\\Omega$. KCL: $\\frac{V-24}{4} + \\frac{V}{6} + \\frac{V-12}{12} = 0$. Multiply by $12$: $3(V-24) + 2V + (V-12) = 0 \\implies 6V = 84 \\implies V = 14\\text{ V}$.",
              "trap": "Always measure every branch current consistently (e.g., all leaving node $k$: $(V_k - V_j)/R$) so signs never flip mid-equation.",
              "problem": "A single node $V$ connects to $24\\text{ V}$ through $4\\,\\Omega$, to ground through $6\\,\\Omega$, and to $12\\text{ V}$ through $12\\,\\Omega$. Use Nodal Analysis (or Millman's Theorem) to find node voltage $V$.",
              "answer": "**$14.0\\text{ V}$**.",
              "walkthrough": "Write KCL leaving node $V$: $(V - 24)/4 + V/6 + (V - 12)/12 = 0$. Multiply through by $12$: $3(V - 24) + 2V + (V - 12) = 0 \\implies 6V = 84 \\implies V = 14.0\\text{ V}$."
            },
            {
              "label": "Mesh Analysis (KVL Around Window Loops)",
              "eq": "\\left(\\sum R_{\\text{loop }k}\\right) I_k - \\sum_{j\\neq k} R_{\\text{shared}} I_j = \\sum V_{\\text{rise},k}",
              "vars": [
                [
                  "$I_k$",
                  "clockwise loop (mesh) current flowing around window $k$ (A)"
                ],
                [
                  "$\\sum R_{\\text{loop }k}$",
                  "sum of ALL resistances touching loop $k$ (positive self-resistance)"
                ],
                [
                  "$R_{\\text{shared}}$",
                  "resistance shared between loop $k$ and neighbor loop $j$ (subtracted when all loops go clockwise)"
                ],
                [
                  "$\\sum V_{\\text{rise},k}$",
                  "net voltage rise pushing clockwise around loop $k$ (V)"
                ]
              ],
              "steps": [
                "Assign a clockwise current ($I_1, I_2, \\dots$) to every empty window (mesh) of a flat (planar) circuit.",
                "For each mesh: `(sum of its resistors)*I_k - (shared resistor)*(neighbor I) = net voltage rise`.",
                "Solve the equations; actual current in a shared branch is $I_1 - I_2$."
              ],
              "variations": [
                "**Supermesh:** When a current source sits on a shared branch between Mesh 1 and Mesh 2, skip that branch to trace one outer KVL loop and add the current constraint ($I_1 - I_2 = I_s$).",
                "**Planar requirement:** Mesh analysis works ONLY on flat (planar) circuits that can be drawn without crossing wires."
              ],
              "example": "Two clockwise meshes share a $2\\,\\Omega$ resistor. Mesh 1 has $4\\,\\Omega$ + $2\\,\\Omega$ with a $16\\text{ V}$ source; Mesh 2 has $4\\,\\Omega$ + $2\\,\\Omega$ with no source. Equations: $6 I_1 - 2 I_2 = 16$ and $-2 I_1 + 6 I_2 = 0 \\implies I_1 = 3\\text{ A}$, $I_2 = 1\\text{ A}$ (shared branch carries $3 - 1 = 2\\text{ A}$).",
              "trap": "If you draw one loop clockwise and another counterclockwise, the shared resistor term switches sign—stick to **all clockwise**!",
              "problem": "Two clockwise loops share a $2\\,\\Omega$ branch. Loop 1 contains a $16\\text{ V}$ source, $4\\,\\Omega$, and the shared $2\\,\\Omega$; Loop 2 contains $4\\,\\Omega$ and the shared $2\\,\\Omega$ with no source. Find mesh currents $I_1, I_2$ and the current in the shared $2\\,\\Omega$ branch.",
              "answer": "$I_1 = 3.0\\text{ A}$, $I_2 = 1.0\\text{ A}$; shared branch current $= 2.0\\text{ A}$.",
              "walkthrough": "Mesh 1: $6I_1 - 2I_2 = 16$. Mesh 2: $-2I_1 + 6I_2 = 0 \\implies I_1 = 3I_2$. Substitute into Mesh 1: $18I_2 - 2I_2 = 16 \\implies I_2 = 1\\text{ A}$, $I_1 = 3\\text{ A}$, and shared branch current is $I_1 - I_2 = 2\\text{ A}$."
            },
            {
              "label": "Thevenin Equivalent Circuit ($V_{\\text{th}}$ & $R_{\\text{th}}$)",
              "eq": "\\begin{aligned}V_{\\text{th}} &= V_{\\text{oc}}, \\quad R_{\\text{th}} = R_{\\text{ab,dead}} \\\\I_L &= \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}\\end{aligned}",
              "vars": [
                [
                  "$V_{\\text{th}}$",
                  "Thevenin voltage: open-circuit voltage across terminals $a$–$b$ with load $R_L$ removed (V)"
                ],
                [
                  "$R_{\\text{th}}$",
                  "Thevenin resistance seen looking into $a$–$b$ after turning off independent sources ($\\Omega$)"
                ],
                [
                  "$R_L, I_L$",
                  "load resistance ($\\Omega$) and current flowing through that load (A)"
                ]
              ],
              "steps": [
                "Remove the load $R_L$ to expose open terminals $a$ and $b$.",
                "Find open-circuit voltage $V_{\\text{th}} = V_{ab}$ with all sources active.",
                "Kill independent sources (**short** voltage sources, **open** current sources) and combine resistors into $R_{\\text{th}}$, then reconnect $R_L$."
              ],
              "variations": [
                "**Circuit with dependent sources:** You CANNOT kill dependent sources! Instead find $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}}$, or inject a $1\\text{ V}$ test source at $a$–$b$ and compute $R_{\\text{th}} = 1\\text{ V} / I_{\\text{test}}$.",
                "**AC circuits:** Works identically using phasor voltage $\\mathbf{V}_{\\text{th}}$ and complex impedance $\\mathbf{Z}_{\\text{th}}$."
              ],
              "example": "A $30\\text{ V}$ battery feeds a $3\\,\\Omega$ series resistor and $6\\,\\Omega$ shunt resistor across $a$–$b$. Open-circuit $V_{\\text{th}} = 30 \\times \\frac{6}{3+6} = 20\\text{ V}$. Shorting the battery gives $R_{\\text{th}} = 3 \\parallel 6 = 2\\,\\Omega$. Adding an $8\\,\\Omega$ load yields $I_L = 20 / (2 + 8) = 2\\text{ A}$.",
              "trap": "Kill independent **voltage** sources by **shorting** (0 V wire), and independent **current** sources by **opening** (0 A gap)—never swap them!",
              "problem": "A $30\\text{ V}$ source feeds a $3\\,\\Omega$ series resistor and a $6\\,\\Omega$ shunt resistor across terminals $a$–$b$. Find the Thevenin equivalent ($V_{\\text{th}}, R_{\\text{th}}$) and the current through an $8\\,\\Omega$ load connected across $a$–$b$.",
              "answer": "$V_{\\text{th}} = 20.0\\text{ V}$, $R_{\\text{th}} = 2.0\\,\\Omega$; $I_L = 2.0\\text{ A}$.",
              "walkthrough": "Open-circuit voltage across the $6\\,\\Omega$ resistor is $V_{\\text{th}} = 30 \\times 6/(3+6) = 20\\text{ V}$. Shorting the $30\\text{ V}$ source puts $3\\,\\Omega \\parallel 6\\,\\Omega = 2\\,\\Omega = R_{\\text{th}}$. With $R_L = 8\\,\\Omega$, $I_L = 20/(2+8) = 2.0\\text{ A}$."
            },
            {
              "label": "Norton Equivalent & Source Transformation",
              "eq": "I_N = I_{\\text{sc}} = \\frac{V_{\\text{th}}}{R_{\\text{th}}}, \\quad R_N = R_{\\text{th}}",
              "vars": [
                [
                  "$I_N$",
                  "Norton current: current flowing through a dead short placed across terminals $a$–$b$ (A)"
                ],
                [
                  "$R_N$",
                  "Norton resistance placed in **parallel** with $I_N$; identical to $R_{\\text{th}}$ ($\\Omega$)"
                ],
                [
                  "$V_{\\text{th}}, R_{\\text{th}}$",
                  "equivalent series voltage source (V) and series resistance ($\\Omega$)"
                ]
              ],
              "steps": [
                "To turn a Thevenin branch ($V_{\\text{th}}$ in series with $R_{\\text{th}}$) into Norton, compute $I_N = V_{\\text{th}} / R_{\\text{th}}$ and move $R_{\\text{th}}$ into **parallel**.",
                "To go Norton $\\to$ Thevenin, compute $V_{\\text{th}} = I_N R_N$ and move $R_N$ into **series**.",
                "Point the current arrow toward the $+$ terminal of the voltage source."
              ],
              "variations": [
                "**Finding $R_{\\text{th}}$ from two lab readings:** Measure open-circuit voltage $V_{\\text{oc}}$ and short-circuit current $I_{\\text{sc}}$; immediately $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}}$.",
                "**Two-load battery trick:** Given $(V_1, I_1)$ and $(V_2, I_2)$ at two loads, internal resistance is $r = (V_1 - V_2) / (I_2 - I_1)$."
              ],
              "example": "From the Thevenin circuit above ($V_{\\text{th}} = 20\\text{ V}$, $R_{\\text{th}} = 2\\,\\Omega$), its Norton equivalent is $I_N = 20 / 2 = 10\\text{ A}$ in parallel with $R_N = 2\\,\\Omega$.",
              "trap": "Source transformation keeps the **external** terminal behavior identical, NOT the power dissipated inside the source resistor itself!",
              "problem": "Convert a Thevenin source of $V_{\\text{th}} = 20\\text{ V}$ in series with $R_{\\text{th}} = 2\\,\\Omega$ into its Norton equivalent, and state whether internal power dissipation inside the $2\\,\\Omega$ resistor stays identical.",
              "answer": "$I_N = 10.0\\text{ A}$ in parallel with $R_N = 2.0\\,\\Omega$; **no**—only external terminal $V$–$I$ behavior is equivalent.",
              "walkthrough": "$I_N = V_{\\text{th}}/R_{\\text{th}} = 20/2 = 10\\text{ A}$ placed in parallel with $R_N = 2\\,\\Omega$. At open circuit, the Thevenin resistor dissipates $0\\text{ W}$ while the Norton resistor dissipates $10^2(2) = 200\\text{ W}$."
            },
            {
              "label": "Maximum Power Transfer (DC & AC Conjugate Match)",
              "eq": "\\begin{aligned}\\text{DC:}\\quad R_L &= R_{\\text{th}}, \\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\\\\\text{AC:}\\quad \\mathbf{Z}_L &= \\mathbf{Z}_{\\text{th}}^{\\ast} = R_{\\text{th}} - j X_{\\text{th}}\\end{aligned}",
              "vars": [
                [
                  "$R_L, \\mathbf{Z}_L$",
                  "load resistance (DC) or complex load impedance (AC) that draws maximum real power"
                ],
                [
                  "$R_{\\text{th}}, X_{\\text{th}}$",
                  "Thevenin resistance and reactance of the supplying network ($\\Omega$)"
                ],
                [
                  "$P_{\\max}$",
                  "maximum possible real power delivered to the load (W; in AC use $V_{\\text{th,rms}}^2 / (4 R_{\\text{th}})$)"
                ]
              ],
              "steps": [
                "Reduce everything feeding the load to its Thevenin equivalent ($V_{\\text{th}}$ and $R_{\\text{th}}$ or $\\mathbf{Z}_{\\text{th}}$).",
                "For DC, set $R_L = R_{\\text{th}}$; for AC with full load adjustment, set $\\mathbf{Z}_L = \\mathbf{Z}_{\\text{th}}^*$ (same $R$, **opposite** reactance sign so reactances cancel!).",
                "Compute $P_{\\max} = V_{\\text{th,rms}}^2 / (4 R_{\\text{th}})$."
              ],
              "variations": [
                "**AC resistive-only load ($X_L = 0$):** If only a pure resistor $R_L$ can be tuned against complex $\\mathbf{Z}_{\\text{th}} = R_{\\text{th}} + j X_{\\text{th}}$, max power occurs at **$R_L = |\\mathbf{Z}_{\\text{th}}| = \\sqrt{R_{\\text{th}}^2 + X_{\\text{th}}^2}$**!",
                "**Efficiency at max power:** Always exactly **$50\\%$** (half the power heats $R_{\\text{th}}$, half reaches $R_L$)."
              ],
              "example": "With $V_{\\text{th}} = 20\\text{ V}$ and $R_{\\text{th}} = 2\\,\\Omega$, max load power occurs at $R_L = 2\\,\\Omega$, giving $P_{\\max} = 20^2 / (4 \\times 2) = 50\\text{ W}$ (at $50\\%$ efficiency).",
              "trap": "In AC, if the load is fixed to be purely resistive ($R_L$ only, no capacitor/inductor to cancel $X_{\\text{th}}$), pick $R_L = |\\mathbf{Z}_{\\text{th}}|$, NOT $R_L = R_{\\text{th}}$!",
              "problem": "A DC source has $V_{\\text{th}} = 20\\text{ V}$ and $R_{\\text{th}} = 2\\,\\Omega$. Find the load resistance $R_L$ for maximum load power, $P_{\\max}$, and efficiency—then state the optimal resistive-only load $R_L$ if an AC source has $\\mathbf{Z}_{\\text{th}} = 3 + j4\\,\\Omega$.",
              "answer": "DC: $R_L = 2\\,\\Omega$, $P_{\\max} = 50\\text{ W}$, $\\eta = 50\\%$. AC resistive-only load: $R_L = |\\mathbf{Z}_{\\text{th}}| = \\mathbf{5\\,\\Omega}$.",
              "walkthrough": "For DC, match $R_L = R_{\\text{th}} = 2\\,\\Omega$, giving $P_{\\max} = 20^2/(4 \\times 2) = 50\\text{ W}$ at $50\\%$ efficiency. In AC when only a pure resistor can be adjusted ($X_L = 0$), maximum power occurs at $R_L = \\sqrt{R_{\\text{th}}^2 + X_{\\text{th}}^2} = \\sqrt{3^2 + 4^2} = 5\\,\\Omega$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-ac-phasors",
      "heading": "3. AC Sinusoids, RMS, Phasors, Impedance & Admittance",
      "lead": "Alternating current (AC) reverses back and forth smoothly as a sine wave. Phasors freeze that spinning wave into a single complex arrow so Ohm's Law works again.",
      "blocks": [
        {
          "type": "table",
          "caption": "RMS, Average, Form Factor & Crest Factor of Standard Waveforms",
          "headers": [
            "Waveform (Peak $V_m$)",
            "RMS Value",
            "Avg (Half-Cycle / Rect.)",
            "Form Factor (RMS/Avg)",
            "Crest Factor (Peak/RMS)"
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
              "**Square Wave** ($\\pm V_m$)",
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
              "peak (maximum) amplitude of the alternating wave (V)"
            ],
            [
              "$\\text{Form Factor}$",
              "ratio $V_{\\text{rms}} / V_{\\text{avg}}$ (always $1.11$ for a sine wave, $1.57$ for half-wave rectified!)"
            ],
            [
              "$\\text{Crest Factor}$",
              "also called peak factor: $V_m / V_{\\text{rms}}$ ($1.414$ for sine, $1.00$ for square wave)"
            ]
          ],
          "note": "Square wave is the ONLY symmetrical waveform whose RMS value, average value, and peak value are all equal (Form Factor = Crest Factor = 1.00).",
          "problem": "Compare a pure sine wave, a half-wave rectified sine wave, and a symmetrical square wave (all peak $V_m$). Which has Form Factor $= 1.11$, which has Form Factor $= 1.57$, and which has Form Factor $=$ Crest Factor $= 1.00$?",
          "answer": "Pure sine: $\\text{FF} = 1.11$ ($\\text{CF} = 1.414$); Half-wave rectified sine: $\\text{FF} = 1.57$ ($\\text{CF} = 2.00$); Symmetrical square wave: $\\text{FF} = \\text{CF} = 1.00$.",
          "walkthrough": "Form Factor $= V_{\\text{rms}}/V_{\\text{avg}}$ and Crest Factor $= V_m/V_{\\text{rms}}$. For a square wave of amplitude $\\pm V_m$, peak, RMS, and rectified average all equal $V_m$, giving $1.00$ for both ratios."
        },
        {
          "type": "concept",
          "title": "Sinusoids, RMS, Reactance, Impedance & Admittance",
          "body": "Always check whether an AC question gives **peak ($V_m$)** or **RMS** voltage—standard power ratings (like `230 V` wall outlets) are always RMS unless stated otherwise:",
          "formulas": [
            {
              "label": "Sinusoidal Wave, Angular Frequency & Phase",
              "eq": "\\begin{aligned}v(t) &= V_m \\sin(\\omega t + \\phi) \\\\\\omega &= 2\\pi f = \\frac{2\\pi}{T}, \\quad T = \\frac{1}{f}\\end{aligned}",
              "vars": [
                [
                  "$v(t)$",
                  "instantaneous voltage at time $t$ seconds (V)"
                ],
                [
                  "$V_m$",
                  "peak (maximum) voltage amplitude (V)"
                ],
                [
                  "$\\omega, f, T$",
                  "angular speed (rad/s), frequency (Hz = cycles/s), and period of 1 cycle (s)"
                ],
                [
                  "$\\phi$",
                  "phase angle shift (degrees or radians; $+\\phi$ shifts left / leads)"
                ]
              ],
              "steps": [
                "Read peak value $V_m$ directly from the front coefficient, and read $\\omega$ from the coefficient of $t$.",
                "Find frequency via $f = \\omega / (2\\pi)$ and period via $T = 1/f$.",
                "To compare two waves' phase difference, convert both to the SAME trig function (`sin` or `cos`) using $\\cos(\\theta) = \\sin(\\theta + 90^\\circ)$!"
              ],
              "variations": [
                "**Philippine grid shortcut:** At $60\\text{ Hz}$, $\\omega = 120\\pi \\approx 377\\text{ rad/s}$ and $T = 16.67\\text{ ms}$. At $50\\text{ Hz}$, $\\omega = 100\\pi \\approx 314.2\\text{ rad/s}$.",
                "**Evaluating $v(t)$ at a given $t$:** Convert $\\omega t$ (radians!) to degrees ($\\times 180/\\pi$) before adding $\\phi$ in degrees, OR convert $\\phi$ to radians."
              ],
              "example": "For $v(t) = 170 \\sin(377t + 30^\\circ)$: peak $V_m = 170\\text{ V}$, frequency $f = 377/(2\\pi) \\approx 60\\text{ Hz}$, and period $T = 1/60 \\approx 16.67\\text{ ms}$.",
              "trap": "NEVER add radians ($377t$) directly to degrees ($30^\\circ$) inside a calculator—convert both to the exact same angle unit!",
              "problem": "Given $v(t) = 170\\sin(377t + 30^\\circ)\\text{ V}$, identify peak voltage $V_m$, frequency $f$, and period $T$.",
              "answer": "$V_m = 170\\text{ V}$, $f \\approx 60.0\\text{ Hz}$, $T \\approx 16.67\\text{ ms}$.",
              "walkthrough": "Read $V_m = 170\\text{ V}$ and $\\omega = 377\\text{ rad/s}$ directly from the equation. Then $f = 377/(2\\pi) \\approx 60.0\\text{ Hz}$ and $T = 1/60 \\approx 16.67\\text{ ms}$."
            },
            {
              "label": "Sine-Wave RMS, Average & Form Factor",
              "eq": "\\begin{aligned}V_{\\text{rms}} &= \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m \\\\V_{\\text{avg}} &= \\frac{2 V_m}{\\pi} \\approx 0.637 V_m \\\\\\text{FF} &= \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = 1.11\\end{aligned}",
              "vars": [
                [
                  "$V_{\\text{rms}}$",
                  "effective (DC-heating equivalent) voltage (V)"
                ],
                [
                  "$V_{\\text{avg}}$",
                  "half-cycle (rectified) average voltage (V; full-cycle average of a pure sine wave is zero!)"
                ],
                [
                  "$\\text{FF}$",
                  "Form Factor $= V_{\\text{rms}} / V_{\\text{avg}}$ (dimensionless; $1.11$ for any pure sine wave)"
                ]
              ],
              "steps": [
                "Divide peak $V_m$ by $\\sqrt{2}$ to get RMS (or multiply RMS by $\\sqrt{2}$ to get peak $V_m$).",
                "Multiply peak $V_m$ by $2/\\pi$ ($\\approx 0.6366$) for half-cycle average.",
                "To jump directly from average to RMS on a sine wave, multiply $V_{\\text{avg}} \\times 1.11$."
              ],
              "variations": [
                "**Peak-to-peak voltage ($V_{pp}$):** $V_{pp} = 2 V_m = 2\\sqrt{2}\\,V_{\\text{rms}}$—always halve $V_{pp}$ before dividing by $\\sqrt{2}$!",
                "**Why RMS matters:** An AC current of $10\\text{ A}_{\\text{rms}}$ produces the exact same heat in a resistor as $10\\text{ A}$ of steady DC."
              ],
              "example": "A sine wave with peak $V_m = 170\\text{ V}$ has $V_{\\text{rms}} = 170/\\sqrt{2} \\approx 120.2\\text{ V}$, $V_{\\text{avg}} = 2(170)/\\pi \\approx 108.2\\text{ V}$, and Form Factor $120.2 / 108.2 = 1.11$.",
              "trap": "The average of a pure sine wave over one **full** cycle is **zero** (positive and negative halves cancel)—$2V_m/\\pi$ is always the **half-cycle** average.",
              "problem": "A pure sine wave has peak voltage $V_m = 170\\text{ V}$. Calculate its RMS voltage, half-cycle average voltage, and full-cycle average voltage.",
              "answer": "$V_{\\text{rms}} \\approx 120.2\\text{ V}$, half-cycle $V_{\\text{avg}} \\approx 108.2\\text{ V}$, full-cycle average $= \\mathbf{0\\text{ V}}$.",
              "walkthrough": "$V_{\\text{rms}} = 170/\\sqrt{2} \\approx 120.2\\text{ V}$; half-cycle $V_{\\text{avg}} = 2(170)/\\pi \\approx 108.2\\text{ V}$ (ratio $120.2/108.2 = 1.11$). Over a full cycle, positive and negative lobes cancel to zero."
            },
            {
              "label": "Reactance ($X_L, X_C$) & Complex Impedance ($\\mathbf{Z}$)",
              "eq": "\\begin{aligned}X_L &= 2\\pi f L, \\quad X_C = \\frac{1}{2\\pi f C} \\\\\\mathbf{Z} &= R + j(X_L - X_C) \\\\|\\mathbf{Z}| &= \\sqrt{R^2 + (X_L - X_C)^2}\\end{aligned}",
              "vars": [
                [
                  "$X_L$",
                  "inductive reactance ($\\Omega$); rises with frequency ($0$ at DC, $+j X_L$ in complex form)"
                ],
                [
                  "$X_C$",
                  "capacitive reactance ($\\Omega$); drops with frequency ($\\infty$ at DC, $-j X_C$ in complex form)"
                ],
                [
                  "$\\mathbf{Z}$",
                  "total AC opposition (impedance, $\\Omega$) with phase angle $\\theta = \\tan^{-1}[(X_L - X_C)/R]$"
                ]
              ],
              "steps": [
                "Convert $L$ to Henries (mH $= 10^{-3}$) and $C$ to Farads ($\\mu\\text{F} = 10^{-6}$).",
                "Compute $X_L = 2\\pi f L$ (positive $+j$) and $X_C = 1/(2\\pi f C)$ (negative $-j$).",
                "Combine into $\\mathbf{Z} = R + j(X_L - X_C)$, then find $|\\mathbf{Z}|$ and $\\theta$ (or use calculator CMPLX mode!)."
              ],
              "variations": [
                "**Phasor Ohm's Law:** $\\mathbf{V} = \\mathbf{I}\\mathbf{Z}$. Positive $\\theta$ means inductive (current lags voltage); negative $\\theta$ means capacitive (current leads voltage).",
                "**Series AC voltage drops:** Never add magnitudes plainly! $V_T = \\sqrt{V_R^2 + (V_L - V_C)^2}$."
              ],
              "example": "At $60\\text{ Hz}$, a series circuit has $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, $C = 200\\,\\mu\\text{F}$: $X_L = 2\\pi(60)(0.05) = 18.85\\,\\Omega$, $X_C = 1/(2\\pi(60)(200\\times 10^{-6})) = 13.26\\,\\Omega$. Thus $\\mathbf{Z} = 10 + j5.59\\,\\Omega = 11.45\\angle 29.2^\\circ\\,\\Omega$.",
              "trap": "Always subtract $X_C$ from $X_L$ (opposite signs!)—never add $X_L + X_C$ together!",
              "problem": "At $60\\text{ Hz}$, a series branch has $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, and $C = 200\\,\\mu\\text{F}$. Compute $X_L$, $X_C$, and total impedance $\\mathbf{Z}$ in polar form.",
              "answer": "$X_L = 18.85\\,\\Omega$, $X_C = 13.26\\,\\Omega$; $\\mathbf{Z} = 10 + j5.59\\,\\Omega = 11.45\\angle 29.2^\\circ\\,\\Omega$ (inductive).",
              "walkthrough": "$X_L = 2\\pi(60)(0.05) = 18.85\\,\\Omega$; $X_C = 1/(2\\pi(60)(200\\times 10^{-6})) = 13.26\\,\\Omega$. Net reactance is $X_L - X_C = +5.59\\,\\Omega$, so $|\\mathbf{Z}| = \\sqrt{10^2 + 5.59^2} = 11.45\\,\\Omega$ at $\\tan^{-1}(5.59/10) = 29.2^\\circ$."
            },
            {
              "label": "Admittance ($\\mathbf{Y}$), Conductance ($G$) & Susceptance ($B$)",
              "eq": "\\begin{aligned}\\mathbf{Y} &= \\frac{1}{\\mathbf{Z}} = G + j B \\;\\;(\\text{Siemens, S}) \\\\G &= \\frac{R}{R^2 + X^2}, \\quad B = \\frac{-X}{R^2 + X^2}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{Y}$",
                  "admittance: ease of AC current flow (Siemens, S, or older unit mho, $\\mho$)"
                ],
                [
                  "$G$",
                  "conductance: real part of $\\mathbf{Y}$ (S); NOTE $G \\neq 1/R$ when reactance $X \\neq 0$!"
                ],
                [
                  "$B$",
                  "susceptance: imaginary part of $\\mathbf{Y}$ (S); negative ($-jB_L$) for inductors, positive ($+jB_C$) for capacitors"
                ]
              ],
              "steps": [
                "For parallel AC branches, convert each branch impedance to admittance $\\mathbf{Y}_i = 1/\\mathbf{Z}_i$.",
                "Add parallel admittances directly: $\\mathbf{Y}_{\\text{tot}} = \\mathbf{Y}_1 + \\mathbf{Y}_2 + \\dots$ (and $\\mathbf{I}_T = \\mathbf{V}\\mathbf{Y}_{\\text{tot}}$).",
                "If needed, invert back: $\\mathbf{Z}_{\\text{eq}} = 1 / \\mathbf{Y}_{\\text{tot}}$."
              ],
              "variations": [
                "**Sign check on susceptance:** An **inductive** branch ($+jX_L$) has **negative** susceptance ($G - jB_L$); a **capacitive** branch ($-jX_C$) has **positive** susceptance ($G + jB_C$)!",
                "**Going from $\\mathbf{Y}$ back to series $\\mathbf{Z}$:** $R = G / (G^2 + B^2)$ and $X = -B / (G^2 + B^2)$."
              ],
              "example": "Given $\\mathbf{Z} = 6 + j8\\,\\Omega$ ($R^2 + X^2 = 100$): $G = 6/100 = 0.06\\text{ S}$ and $B = -8/100 = -0.08\\text{ S}$, so $\\mathbf{Y} = 0.06 - j0.08\\text{ S}$ (inductive!).",
              "trap": "Huge board trap: for $\\mathbf{Z} = R + jX$, conductance $G$ is $R/(R^2 + X^2)$—NEVER $1/R$!",
              "problem": "Convert the series inductive impedance $\\mathbf{Z} = 6 + j8\\,\\Omega$ into its equivalent admittance $\\mathbf{Y} = G + jB$, and explain why $G \\neq 1/6\\text{ S}$.",
              "answer": "$\\mathbf{Y} = 0.06 - j0.08\\text{ S}$ ($G = 0.06\\text{ S}$, $B = -0.08\\text{ S}$).",
              "walkthrough": "Rationalizing $1/(6+j8) = (6 - j8)/(6^2 + 8^2) = (6 - j8)/100 = 0.06 - j0.08\\text{ S}$. Because reactance sits in the denominator $R^2 + X^2$, $G = R/(R^2+X^2)$, not $1/R$, and inductive susceptance is negative."
            },
            {
              "label": "Effective RMS of Combined DC + AC or Harmonics",
              "eq": "I_{\\text{rms}} = \\sqrt{I_{\\text{DC}}^2 + I_{1,\\text{rms}}^2 + I_{2,\\text{rms}}^2 + \\dots}",
              "vars": [
                [
                  "$I_{\\text{rms}}$",
                  "true effective heating current of a mixed / non-sinusoidal wave (A)"
                ],
                [
                  "$I_{\\text{DC}}$",
                  "steady DC offset component (A)"
                ],
                [
                  "$I_{1,\\text{rms}}, I_{2,\\text{rms}}$",
                  "RMS values of each distinct-frequency AC harmonic ($I_{k,\\text{rms}} = I_{k,m}/\\sqrt{2}$)"
                ]
              ],
              "steps": [
                "Keep the DC term as-is (do NOT divide DC by $\\sqrt{2}$!).",
                "Divide each AC peak amplitude $I_{k,m}$ by $\\sqrt{2}$ to get its RMS value.",
                "Square every term, sum them, and take the square root."
              ],
              "variations": [
                "**Same-frequency waves exception:** If two AC waves have the **exact same frequency**, you MUST add them as phasors first—do NOT use sum-of-squares!",
                "**Power in a resistor:** Total heat is simply $P = I_{\\text{rms}}^2 R = I_{\\text{DC}}^2 R + I_{1,\\text{rms}}^2 R + \\dots$."
              ],
              "example": "A wire carries $i(t) = 3 + 4\\sin(\\omega t)\\text{ A}$: DC $= 3\\text{ A}$, AC RMS $= 4/\\sqrt{2} = 2.828\\text{ A}$. Effective current is $I_{\\text{rms}} = \\sqrt{3^2 + (4/\\sqrt{2})^2} = \\sqrt{9 + 8} = \\sqrt{17} \\approx 4.12\\text{ A}$.",
              "trap": "Forgetting to divide the AC peak ($4\\text{ A}$) by $\\sqrt{2}$ gives $\\sqrt{3^2 + 4^2} = 5\\text{ A}$—a classic wrong distractor!",
              "problem": "A resistor carries the non-sinusoidal current $i(t) = 3 + 4\\sin(\\omega t)\\text{ A}$. Find the true effective (RMS) current.",
              "answer": "**$4.12\\text{ A}$** ($\\sqrt{17}\\text{ A}$).",
              "walkthrough": "Keep the DC component as $3\\text{ A}$ and convert the AC peak to RMS: $4/\\sqrt{2} = 2.828\\text{ A}$. Combine in quadrature: $I_{\\text{rms}} = \\sqrt{3^2 + (4/\\sqrt{2})^2} = \\sqrt{9 + 8} = \\sqrt{17} \\approx 4.12\\text{ A}$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-ac-power",
      "heading": "4. AC Power Triangle, Complex Power & Power Factor Correction",
      "lead": "In AC circuits, only real power ($P$) does actual work; reactive power ($Q$) sloshes back and forth building magnetic or electric fields, forcing utilities to size wires for total apparent power ($S$).",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Triangle, Complex Power & Sizing PF Capacitors",
          "body": "Every AC load sits on a right triangle with horizontal leg $P$ (Watts), vertical leg $Q$ (VAR), and hypotenuse $S$ (VA):",
          "formulas": [
            {
              "label": "Real ($P$), Reactive ($Q$) & Apparent ($S$) Power",
              "eq": "\\begin{aligned}P &= V I \\cos\\theta \\;\\;(\\text{W}) \\\\Q &= V I \\sin\\theta \\;\\;(\\text{VAR}) \\\\S &= V I = \\sqrt{P^2 + Q^2} \\;\\;(\\text{VA})\\end{aligned}",
              "vars": [
                [
                  "$P$",
                  "real / active / true power converted to work or heat (Watts, W or kW)"
                ],
                [
                  "$Q$",
                  "reactive power oscillating in coils ($+Q$, lagging) or capacitors ($-Q$, leading) (VAR or kVAR)"
                ],
                [
                  "$S$",
                  "apparent power that determines cable & transformer current sizing (VA or kVA)"
                ],
                [
                  "$V, I, \\theta$",
                  "RMS voltage (V), RMS current (A), and impedance angle $\\theta = \\theta_V - \\theta_I$"
                ]
              ],
              "steps": [
                "Verify $V$ and $I$ are **RMS** (if given peak $V_m, I_m$, include a $1/2$ factor: $P = \\frac{1}{2}V_m I_m \\cos\\theta$).",
                "Compute $S = VI$, then multiply by $\\cos\\theta$ (PF) for $P$ and $\\sin\\theta$ for $Q$.",
                "Remember $+Q$ for inductive (lagging) loads and $-Q$ for capacitive (leading) loads."
              ],
              "variations": [
                "**Finding $Q$ from $P$ and PF:** First get $\\theta = \\cos^{-1}(\\text{PF})$, then $Q = P \\tan\\theta$ (direct shortcut).",
                "**Pure resistor / inductor / capacitor:** Pure $R$ has $Q = 0, \\text{PF} = 1$; pure $L$ or $C$ has $P = 0, \\text{PF} = 0$."
              ],
              "example": "A single-phase motor takes $10\\text{ A}$ at $230\\text{ V}$ and $0.80$ lagging PF ($\\sin\\theta = 0.60$): $S = 230(10) = 2{,}300\\text{ VA}$, $P = 2{,}300(0.8) = 1{,}840\\text{ W}$, and $Q = +2{,}300(0.6) = +1{,}380\\text{ VAR}$.",
              "trap": "Never plug peak $V_m$ and $I_m$ into $VI\\cos\\theta$ without dividing by $2$!",
              "problem": "A single-phase motor draws $10\\text{ A}_{\\text{rms}}$ at $230\\text{ V}_{\\text{rms}}$ and $0.80$ lagging PF. Compute apparent power $S$, real power $P$, and reactive power $Q$.",
              "answer": "$S = 2{,}300\\text{ VA}$, $P = 1{,}840\\text{ W}$, $Q = +1{,}380\\text{ VAR}$ (lagging).",
              "walkthrough": "$S = VI = 230(10) = 2{,}300\\text{ VA}$; $P = S\\cos\\theta = 2{,}300(0.80) = 1{,}840\\text{ W}$; with $\\sin\\theta = \\sqrt{1 - 0.8^2} = 0.60$, $Q = +2{,}300(0.60) = +1{,}380\\text{ VAR}$."
            },
            {
              "label": "Complex Power ($\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$) & Power Factor",
              "eq": "\\begin{aligned}\\mathbf{S} &= \\mathbf{V}\\mathbf{I}^{\\ast} = P + j Q \\\\\\text{PF} &= \\cos(\\theta_V - \\theta_I) = \\frac{P}{S}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{S}$",
                  "complex power phasor whose real part is $P$ and imaginary part is $Q$ (VA)"
                ],
                [
                  "$\\mathbf{I}^*$",
                  "complex **conjugate** of RMS current phasor (flip the angle sign: $I\\angle\\theta_I \\to I\\angle -\\theta_I$)"
                ],
                [
                  "$\\text{PF}$",
                  "power factor (between $0$ and $1$); always state **lagging** ($+Q$) or **leading** ($-Q$)!"
                ]
              ],
              "steps": [
                "Write $\\mathbf{V}$ and $\\mathbf{I}$ as RMS polar phasors ($V\\angle\\theta_V$ and $I\\angle\\theta_I$).",
                "Flip the sign of the current angle to form $\\mathbf{I}^* = I\\angle -\\theta_I$.",
                "Multiply $\\mathbf{S} = (VI)\\angle(\\theta_V - \\theta_I)$ and convert to rectangular $P + jQ$."
              ],
              "variations": [
                "**Using impedance directly:** $\\mathbf{S} = I_{\\text{rms}}^2 \\mathbf{Z} = V_{\\text{rms}}^2 / \\mathbf{Z}^*$ (notice the conjugate on $\\mathbf{Z}^*$ when using voltage!).",
                "**Lagging vs. leading check:** Positive imaginary part ($+jQ$) = inductive **lagging**; negative imaginary part ($-jQ$) = capacitive **leading**."
              ],
              "example": "Given $\\mathbf{V} = 120\\angle 30^\\circ\\text{ V}$ and $\\mathbf{I} = 5\\angle -20^\\circ\\text{ A}$ (RMS): $\\mathbf{I}^* = 5\\angle +20^\\circ\\text{ A}$, so $\\mathbf{S} = (120\\angle 30^\\circ)(5\\angle 20^\\circ) = 600\\angle 50^\\circ\\text{ VA} = 385.7\\text{ W} + j459.6\\text{ VAR}$ (lagging).",
              "trap": "Multiplying $\\mathbf{V}\\mathbf{I}$ **without** conjugating $\\mathbf{I}$ adds the angles ($30^\\circ - 20^\\circ = 10^\\circ$) instead of subtracting ($30^\\circ - (-20^\\circ) = 50^\\circ$)—completely wrong!",
              "problem": "An AC load has RMS terminal voltage $\\mathbf{V} = 120\\angle 30^\\circ\\text{ V}$ and current $\\mathbf{I} = 5\\angle -20^\\circ\\text{ A}$. Compute complex power $\\mathbf{S} = P + jQ$ and state whether the load is lagging or leading.",
              "answer": "$\\mathbf{S} = 600\\angle 50^\\circ\\text{ VA} = 385.7\\text{ W} + j459.6\\text{ VAR}$ (**lagging**).",
              "walkthrough": "Conjugate the current phasor first: $\\mathbf{I}^* = 5\\angle +20^\\circ\\text{ A}$. Then $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^* = (120\\angle 30^\\circ)(5\\angle +20^\\circ) = 600\\angle 50^\\circ = 385.7 + j459.6\\text{ VA}$. Positive $+Q$ confirms lagging."
            },
            {
              "label": "Capacitor Sizing for Power Factor Correction",
              "eq": "\\begin{aligned}Q_C &= P(\\tan\\theta_1 - \\tan\\theta_2) \\\\C &= \\frac{Q_C}{2\\pi f V_{\\text{rms}}^2}\\end{aligned}",
              "vars": [
                [
                  "$Q_C$",
                  "required capacitor bank reactive power to cancel motor lag (VAR or kVAR)"
                ],
                [
                  "$P$",
                  "real power of the load—stays UNCHANGED when adding an ideal capacitor (W or kW)"
                ],
                [
                  "$\\theta_1, \\theta_2$",
                  "old angle $\\cos^{-1}(\\text{PF}_1)$ and target new angle $\\cos^{-1}(\\text{PF}_2)$"
                ],
                [
                  "$C, f, V_{\\text{rms}}$",
                  "parallel capacitance (F), grid frequency (Hz), and voltage across the capacitor (V)"
                ]
              ],
              "steps": [
                "Find $\\theta_1 = \\cos^{-1}(\\text{PF}_1)$ and $\\theta_2 = \\cos^{-1}(\\text{PF}_2)$ (use **negative** $\\theta_2$ if target PF is **leading**!).",
                "Compute $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$.",
                "If asked for capacitance in Farads, plug into $C = Q_C / (2\\pi f V_{\\text{rms}}^2)$."
              ],
              "variations": [
                "**3-phase capacitor bank:** Total $Q_{C,3\\phi} = P_{3\\phi}(\\tan\\theta_1 - \\tan\\theta_2)$, so each phase needs $Q_{C,\\phi} = Q_{C,3\\phi} / 3$. Delta capacitors use $V_L$ and need **$1/3$ the capacitance per phase** of Wye capacitors (which use $V_L/\\sqrt{3}$)!",
                "**Line current reduction:** Raising PF from $\\text{PF}_1$ to $\\text{PF}_2$ cuts supply current by $I_2 / I_1 = \\text{PF}_1 / \\text{PF}_2$."
              ],
              "example": "A $10\\text{ kW}$, $230\\text{ V}$, $60\\text{ Hz}$ load has $\\text{PF}_1 = 0.70$ lag ($\\tan\\theta_1 = 1.020$). Raising it to $\\text{PF}_2 = 0.95$ lag ($\\tan\\theta_2 = 0.3287$) needs $Q_C = 10(1.020 - 0.3287) = 6.92\\text{ kVAR}$ and $C = 6{,}915 / (2\\pi \\cdot 60 \\cdot 230^2) \\approx 346.8\\,\\mu\\text{F}$.",
              "trap": "Adding a parallel capacitor changes $Q$, $S$, and line current—it does **NOT** change the motor's real power $P$ or the current inside the motor itself!",
              "problem": "A $10\\text{ kW}$, $230\\text{ V}$, $60\\text{ Hz}$ inductive load operates at $0.70$ lagging PF. Find the parallel capacitor kVAR ($Q_C$) and capacitance ($C$) needed to raise supply PF to $0.95$ lagging—and state whether the motor's own real power $P$ changes.",
              "answer": "$Q_C \\approx 6.92\\text{ kVAR}$, $C \\approx 346.8\\,\\mu\\text{F}$; motor real power $P$ stays **unchanged** at $10\\text{ kW}$.",
              "walkthrough": "$\\theta_1 = \\cos^{-1}(0.70) = 45.57^\\circ$ ($\\tan\\theta_1 = 1.0202$); $\\theta_2 = \\cos^{-1}(0.95) = 18.19^\\circ$ ($\\tan\\theta_2 = 0.3287$). $Q_C = 10(1.0202 - 0.3287) = 6.915\\text{ kVAR}$, and $C = 6{,}915/(2\\pi(60)(230^2)) \\approx 346.8\\,\\mu\\text{F}$."
            },
            {
              "label": "Combining Multiple AC Loads (Boucherot's Method)",
              "eq": "\\begin{aligned}P_T &= \\sum P_i, \\quad Q_T = \\sum Q_i \\\\S_T &= \\sqrt{P_T^2 + Q_T^2}, \\quad \\text{PF}_T = \\frac{P_T}{S_T}\\end{aligned}",
              "vars": [
                [
                  "$P_T, Q_T$",
                  "total real power (W) and algebraic total reactive power (VAR: $+Q$ lagging, $-Q$ leading)"
                ],
                [
                  "$S_T$",
                  "total combined apparent power (VA)—NEVER just $\\sum S_i$ unless all loads have the exact same PF!"
                ],
                [
                  "$\\text{PF}_T$",
                  "overall plant power factor (lagging if $Q_T > 0$, leading if $Q_T < 0$)"
                ]
              ],
              "steps": [
                "Break EVERY individual load into its own $P_i$ and signed $Q_i$ ($+$ for lagging motors, $-$ for leading capacitors/synchronous motors, $0$ for heaters/incandescent lamps).",
                "Add all $P_i$ vertically to get $P_T$, and add all signed $Q_i$ vertically to get $Q_T$.",
                "Recombine with Pythagoras: $S_T = \\sqrt{P_T^2 + Q_T^2}$ and $\\text{PF}_T = P_T / S_T$."
              ],
              "variations": [
                "**Finding total line current:** Once you have $S_T$, divide $I_T = S_T / V$ (single-phase) or $I_L = S_T / (\\sqrt{3} V_L)$ (three-phase).",
                "**Adding a synchronous motor:** Its real power adds to $P_T$ while its over-excited leading $-Q$ subtracts from $Q_T$."
              ],
              "example": "Load A draws $4\\text{ kW} + j3\\text{ kVAR}$ (lag) and Load B draws $6\\text{ kW} - j1\\text{ kVAR}$ (lead). Totals: $P_T = 10\\text{ kW}$, $Q_T = +2\\text{ kVAR}$, $S_T = \\sqrt{10^2 + 2^2} \\approx 10.20\\text{ kVA}$, and $\\text{PF}_T = 10 / 10.20 \\approx 0.981$ lagging.",
              "trap": "NEVER add kVA ratings ($S_1 + S_2$) directly unless all loads share the exact same phase angle—always add $P$s and signed $Q$s!",
              "problem": "Two parallel loads draw $\\mathbf{S}_A = 4\\text{ kW} + j3\\text{ kVAR}$ and $\\mathbf{S}_B = 6\\text{ kW} - j1\\text{ kVAR}$. Find total real power $P_T$, reactive power $Q_T$, apparent power $S_T$, and overall power factor.",
              "answer": "$P_T = 10\\text{ kW}$, $Q_T = +2\\text{ kVAR}$, $S_T \\approx 10.20\\text{ kVA}$, $\\text{PF}_T \\approx 0.981$ lagging.",
              "walkthrough": "Sum $P$s and signed $Q$s separately: $P_T = 4 + 6 = 10\\text{ kW}$ and $Q_T = 3 - 1 = +2\\text{ kVAR}$. Combine via Pythagoras: $S_T = \\sqrt{10^2 + 2^2} = \\sqrt{104} \\approx 10.20\\text{ kVA}$, $\\text{PF}_T = 10/10.20 = 0.981$ lagging."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-transients-resonance",
      "heading": "5. RL/RC/RLC Transients & Series/Parallel Resonance",
      "lead": "When a switch flips, capacitors resist instant voltage jumps and inductors resist instant current jumps—creating smooth exponential transients. In AC, when $X_L = X_C$, the circuit hits **resonance**.",
      "blocks": [
        {
          "type": "concept",
          "title": "First-Order & Second-Order Switching Transients",
          "body": "Memorize one single universal switching equation—it solves EVERY first-order RC and RL problem (charging, discharging, or switching between two sources):",
          "formulas": [
            {
              "label": "Universal First-Order Transient & Time Constant ($\\tau$)",
              "eq": "\\begin{aligned}\\tau_{RC} &= R_{\\text{th}} C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}} \\\\x(t) &= x(\\infty) + \\left[x(0^+) - x(\\infty)\\right] e^{-t/\\tau}\\end{aligned}",
              "vars": [
                [
                  "$\\tau$",
                  "time constant (seconds): time to complete $63.2\\%$ ($1 - e^{-1}$) of the total transition"
                ],
                [
                  "$R_{\\text{th}}$",
                  "Thevenin resistance seen by $C$ or $L$ **AFTER** the switch moves ($\\Omega$)"
                ],
                [
                  "$x(0^+)$",
                  "initial capacitor voltage $v_C(0^+)$ or inductor current $i_L(0^+)$ right after switching"
                ],
                [
                  "$x(\\infty)$",
                  "final steady-state value long after switching (DC steady state: $C =$ open, $L =$ short!)"
                ]
              ],
              "steps": [
                "Before switching ($t = 0^-$), treat $C$ as an **open** and $L$ as a **short** to find $v_C(0^-)$ or $i_L(0^-)$. By continuity, $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$.",
                "After switching ($t > 0$), find the new steady state $x(\\infty)$ and the Thevenin resistance $R_{\\text{th}}$ looking from $C$ or $L$ to get $\\tau$.",
                "Plug $x(0^+)$, $x(\\infty)$, and $\\tau$ into $x(t) = x(\\infty) + [x(0^+) - x(\\infty)] e^{-t/\\tau}$."
              ],
              "variations": [
                "**Solving for time $t$ to reach a target value:** Rearrange to $t = \\tau \\ln\\!\\left(\\frac{x(0^+) - x(\\infty)}{x(t) - x(\\infty)}\\right)$.",
                "**Steady-state rule of thumb:** After $5\\tau$, $e^{-5} \\approx 0.0067$, so the circuit has finished **$99.3\\%$** of its transition (considered complete!)."
              ],
              "example": "An uncharged $50\\,\\mu\\text{F}$ capacitor charges through $R = 10\\text{ k}\\Omega$ from a $20\\text{ V}$ battery: $\\tau = (10^4)(50\\times 10^{-6}) = 0.5\\text{ s}$, $v_C(0^+)=0$, $v_C(\\infty)=20\\text{ V}$. At $t = 0.5\\text{ s}$ ($1\\tau$): $v_C = 20(1 - e^{-1}) \\approx 12.64\\text{ V}$. For an RL coil with $R = 4\\,\\Omega$ and $L = 0.8\\text{ H}$, $\\tau = 0.8/4 = 0.2\\text{ s}$.",
              "trap": "Always compute $R_{\\text{th}}$ using the **post-switch** circuit ($t > 0$), not the pre-switch circuit! And note $\\tau_{RL} = L/R$ (NOT $LR$!).",
              "problem": "An uncharged $50\\,\\mu\\text{F}$ capacitor is switched onto a $20\\text{ V}$ DC source through $R = 10\\text{ k}\\Omega$. Find the time constant $\\tau$, the voltage at $t = 0.5\\text{ s}$, and the initial charging current $i_C(0^+)$ right after closing the switch.",
              "answer": "$\\tau = 0.50\\text{ s}$, $v_C(0.5\\text{ s}) \\approx 12.64\\text{ V}$, and $i_C(0^+) = 2.0\\text{ mA}$.",
              "walkthrough": "$\\tau = RC = (10^4)(50\\times 10^{-6}) = 0.50\\text{ s}$. At $t = 0^+$, continuity holds $v_C(0^+) = 0\\text{ V}$ (acts like a short), so $i_C(0^+) = 20/10^4 = 2.0\\text{ mA}$. At $t = 1\\tau$, $v_C = 20(1 - e^{-1}) \\approx 12.64\\text{ V}$."
            },
            {
              "label": "Second-Order RLC Damping ($\\alpha$ vs. $\\omega_0$)",
              "eq": "\\begin{aligned}\\alpha_{\\text{ser}} &= \\frac{R}{2L}, \\quad \\alpha_{\\text{par}} = \\frac{1}{2 R C} \\\\\\omega_0 &= \\frac{1}{\\sqrt{LC}}, \\quad \\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}\\end{aligned}",
              "vars": [
                [
                  "$\\alpha$",
                  "neper / damping frequency (Np/s); measures how fast energy dies out in $R$"
                ],
                [
                  "$\\omega_0$",
                  "undamped natural resonant frequency (rad/s)"
                ],
                [
                  "$\\omega_d$",
                  "damped ringing frequency (rad/s) when the circuit oscillates ($\\alpha < \\omega_0$)"
                ]
              ],
              "steps": [
                "Check whether $R, L, C$ are in **series** ($\\alpha = R/(2L)$) or **parallel** ($\\alpha = 1/(2RC)$).",
                "Compute $\\omega_0 = 1/\\sqrt{LC}$ (same formula for both!).",
                "Compare $\\alpha$ vs. $\\omega_0$: **$\\alpha > \\omega_0$ = overdamped** (two real roots, sluggish), **$\\alpha = \\omega_0$ = critically damped** (fastest non-ringing), **$\\alpha < \\omega_0$ = underdamped** (rings at $\\omega_d$)."
              ],
              "variations": [
                "**Critical resistance shortcut:** Series RLC is critically damped at $R_{\\text{crit}} = 2\\sqrt{L/C}$; parallel RLC is critically damped at $R_{\\text{crit}} = \\frac{1}{2}\\sqrt{L/C}$.",
                "**Double-energy transient:** Any circuit storing energy in BOTH an inductor and a capacitor produces a 2nd-order differential equation (double-energy transient)."
              ],
              "example": "A series RLC circuit has $R = 20\\,\\Omega$, $L = 0.1\\text{ H}$, $C = 100\\,\\mu\\text{F}$: $\\alpha = 20 / (2 \\times 0.1) = 100\\text{ s}^{-1}$ and $\\omega_0 = 1 / \\sqrt{0.1 \\times 10^{-4}} \\approx 316.2\\text{ rad/s}$. Since $\\alpha < \\omega_0$, the response is **underdamped** (oscillatory).",
              "trap": "In a **series** circuit, increasing $R$ adds **more** damping ($\\alpha \\propto R$); in a **parallel** circuit, increasing $R$ gives **less** damping ($\\alpha \\propto 1/R$)!",
              "problem": "A series RLC circuit has $R = 20\\,\\Omega$, $L = 0.10\\text{ H}$, and $C = 100\\,\\mu\\text{F}$. Classify its natural damping—then state how **doubling $R$** changes damping in a **series** RLC circuit versus a **parallel** RLC circuit.",
              "answer": "**Underdamped** ($\\alpha = 100 < \\omega_0 = 316.2\\text{ rad/s}$). Doubling $R$ makes a **series** RLC **more damped** ($\\alpha = R/(2L)$ doubles), but makes a **parallel** RLC **less damped** ($\\alpha = 1/(2RC)$ halves).",
              "walkthrough": "For series RLC, $\\alpha = R/(2L) = 20/0.2 = 100\\text{ s}^{-1}$ and $\\omega_0 = 1/\\sqrt{0.1 \\times 10^{-4}} = 316.2\\text{ rad/s}$; since $\\alpha < \\omega_0$, it rings. Because $R$ sits in the numerator for series $\\alpha$ and the denominator for parallel $\\alpha$, raising $R$ pushes their damping in opposite directions."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Series & Parallel Resonance ($f_0, Q, BW$)",
          "body": "At resonance, inductive and capacitive effects cancel each other out so the circuit acts purely resistive (unity power factor, $\\text{PF} = 1$):",
          "formulas": [
            {
              "label": "Series RLC Resonance ($f_0, Z_{\\min}, I_{\\max}$)",
              "eq": "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad X_L = X_C \\implies Z(f_0) = R",
              "vars": [
                [
                  "$f_0$",
                  "resonant frequency where $X_L = X_C$ (Hz)"
                ],
                [
                  "$L, C$",
                  "inductance (Henries, H) and capacitance (Farads, F)"
                ],
                [
                  "$Z(f_0)$",
                  "minimum possible impedance at resonance—equals pure resistance $R$ ($\\Omega$), giving maximum current $I_{\\max} = V/R$"
                ]
              ],
              "steps": [
                "Convert $L$ to H and $C$ to F.",
                "Plug into $f_0 = 1 / (2\\pi\\sqrt{LC})$.",
                "At $f_0$: $X_L$ and $X_C$ cancel completely, $\\text{PF} = 1$, current peaks at $I_{\\max} = V_s / R$, and $V_L = V_C = Q V_s$."
              ],
              "variations": [
                "**Finding $C$ to tune to a desired $f_0$:** Rearrange to $C = 1 / (4\\pi^2 f_0^2 L)$.",
                "**Above vs. below $f_0$ (series):** Below $f_0$, $X_C > X_L$ (capacitive / leading); above $f_0$, $X_L > X_C$ (inductive / lagging)."
              ],
              "example": "A series circuit with $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$ resonates at $f_0 = 1 / (2\\pi\\sqrt{25\\times 10^{-3} \\times 10\\times 10^{-6}}) \\approx 318.3\\text{ Hz}$, where $Z_{\\min} = 5\\,\\Omega$.",
              "trap": "Even though $V_L$ and $V_C$ cancel as vectors ($V_L - V_C = 0$), each individual coil or capacitor voltage ($Q V_s$) can be **many times higher** than the supply voltage!",
              "problem": "A series RLC circuit has $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$. Find the resonant frequency $f_0$, resonant impedance $Z(f_0)$, and whether the circuit is capacitive or inductive at $250\\text{ Hz}$.",
              "answer": "$f_0 \\approx 318.3\\text{ Hz}$, $Z(f_0) = 5\\,\\Omega$; at $250\\text{ Hz}$ (below $f_0$), it is **capacitive** (leading).",
              "walkthrough": "$f_0 = 1/(2\\pi\\sqrt{25\\times 10^{-3} \\times 10\\times 10^{-6}}) \\approx 318.3\\text{ Hz}$, where $X_L = X_C$ leaves $Z = R = 5\\,\\Omega$. Below $f_0$, $X_C > X_L$, so capacitive reactance dominates."
            },
            {
              "label": "Quality Factor ($Q$), Bandwidth ($BW$) & Half-Power Points",
              "eq": "\\begin{aligned}Q &= \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 R C} = \\frac{1}{R}\\sqrt{\\frac{L}{C}} \\\\BW &= f_2 - f_1 = \\frac{f_0}{Q} = \\frac{R}{2\\pi L}\\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "quality factor (dimensionless): sharpness of resonance and voltage magnification ratio ($V_L / V_s$)"
                ],
                [
                  "$BW$",
                  "half-power ($-3\\text{ dB}$) bandwidth where current drops to $0.707 I_{\\max}$ and power drops to $50\\%$ (Hz)"
                ],
                [
                  "$f_1, f_2$",
                  "lower and upper half-power frequencies (Hz); exact geometric mean $f_0 = \\sqrt{f_1 f_2}$"
                ]
              ],
              "steps": [
                "Find $Q = X_{L0} / R = \\omega_0 L / R$ (for parallel ideal RLC, $Q_{\\text{par}} = R / X_{L0} = R\\sqrt{C/L}$).",
                "Compute bandwidth $BW = f_0 / Q$ (or directly $BW = R / (2\\pi L)$ for series RLC).",
                "For high-$Q$ circuits ($Q \\ge 10$), estimate half-power points cleanly as $f_1 \\approx f_0 - BW/2$ and $f_2 \\approx f_0 + BW/2$."
              ],
              "variations": [
                "**Exact $f_1, f_2$ for low $Q$:** $f_{1,2} = \\mp \\frac{BW}{2} + \\sqrt{\\left(\\frac{BW}{2}\\right)^2 + f_0^2}$ (always satisfies $f_1 f_2 = f_0^2$).",
                "**Selectivity trade-off:** Higher $Q$ means narrower $BW$ (sharper radio tuning)."
              ],
              "example": "Continuing $R = 5\\,\\Omega$, $L = 25\\text{ mH}$, $C = 10\\,\\mu\\text{F}$ ($f_0 = 318.3\\text{ Hz}$): $Q = 2\\pi(318.3)(0.025)/5 = 10.0$, and $BW = 318.3 / 10.0 = 31.8\\text{ Hz}$ (so $f_1 \\approx 302.4\\text{ Hz}$, $f_2 \\approx 334.2\\text{ Hz}$).",
              "trap": "At half-power frequencies, **power** is $0.50 P_{\\max}$, while **current** is $0.707 I_{\\max}$ ($1/\\sqrt{2}$) and $|Z| = \\sqrt{2} R$!",
              "problem": "For the series RLC circuit above ($R = 5\\,\\Omega$, $L = 25\\text{ mH}$, $C = 10\\,\\mu\\text{F}$, $f_0 = 318.3\\text{ Hz}$), find $Q$ and bandwidth $BW$—then state what happens to $f_0$, $Q$, and $BW$ if (a) $R$ doubles to $10\\,\\Omega$, or (b) $L$ increases $4\\times$ while $C$ drops to $1/4$ at fixed $R = 5\\,\\Omega$.",
              "answer": "Baseline: $Q = 10.0$, $BW = 31.83\\text{ Hz}$. (a) Doubling $R$: $f_0$ unchanged, $Q$ halves ($5.0$), $BW$ doubles ($63.7\\text{ Hz}$). (b) $4L, C/4$: $f_0$ unchanged ($LC$ constant), $Q$ **quadruples** ($40.0$), $BW$ drops to **$1/4$** ($7.96\\text{ Hz}$).",
              "walkthrough": "$Q = \\frac{1}{R}\\sqrt{L/C} = \\frac{1}{5}\\sqrt{0.025/10^{-5}} = 10.0$, and $BW = f_0/Q = 31.83\\text{ Hz}$. Doubling $R$ cuts $Q$ in half and doubles $BW = R/(2\\pi L)$. Scaling $L \\to 4L$ and $C \\to C/4$ leaves $LC$ (and $f_0$) identical while scaling $\\sqrt{(4L)/(C/4)} = \\sqrt{16\\,L/C} = 4\\sqrt{L/C}$, which quadruples $Q$ to $40.0$ and cuts $BW = R/(2\\pi\\cdot 4L)$ to $1/4$ ($7.96\\text{ Hz}$)."
            },
            {
              "label": "Practical Parallel (Tank) Resonance (Coil $R+jX_L \\parallel C$)",
              "eq": "\\begin{aligned}f_r &= \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}} \\\\Z_{\\text{tank}} &= \\frac{L}{R C} \\;\\;(\\text{dynamic impedance at } f_r)\\end{aligned}",
              "vars": [
                [
                  "$f_r$",
                  "anti-resonant (unity-PF) frequency of a real coil ($R$ in series with $L$) in parallel with $C$ (Hz)"
                ],
                [
                  "$Z_{\\text{tank}}$",
                  "maximum (purely resistive) impedance of the parallel tank at resonance ($\\Omega$)"
                ],
                [
                  "$R, L, C$",
                  "winding resistance of the coil ($\\Omega$), inductance (H), and parallel capacitor (F)"
                ]
              ],
              "steps": [
                "Check if the coil has series resistance $R$ inside the inductive branch (practical tank circuit).",
                "Compute $f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}}$ (notice $f_r$ is slightly **lower** than $1/(2\\pi\\sqrt{LC})$!).",
                "At resonance, total impedance peaks at $Z_{\\text{tank}} = L/(RC)$, so supply line current drops to a **minimum** ($I_{\\min} = V / Z_{\\text{tank}}$)."
              ],
              "variations": [
                "**No-resonance condition:** If $R^2/L^2 \\ge 1/(LC)$ (i.e., $R \\ge \\sqrt{L/C}$), the term under the square root is $\\le 0$ and the circuit CANNOT resonate at any real frequency!",
                "**High-$Q$ coil shortcut:** When coil $Q_L = \\omega_0 L / R > 10$, $f_r \\approx f_0 = 1/(2\\pi\\sqrt{LC})$ and $Z_{\\text{tank}} \\approx Q_L^2 R$."
              ],
              "example": "A coil ($R = 10\\,\\Omega$, $L = 10\\text{ mH}$) sits in parallel with $C = 25\\,\\mu\\text{F}$: $f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{0.01 \\times 25\\times 10^{-6}} - \\left(\\frac{10}{0.01}\\right)^2} = \\frac{1}{2\\pi}\\sqrt{4\\times 10^6 - 10^6} \\approx 275.7\\text{ Hz}$, with $Z_{\\text{tank}} = 0.01 / (10 \\times 25\\times 10^{-6}) = 40\\,\\Omega$.",
              "trap": "Series resonance gives **minimum Z / maximum I** (acceptor circuit); parallel resonance gives **maximum Z / minimum line I** (rejector circuit)!",
              "problem": "A practical coil ($R = 10\\,\\Omega$, $L = 10\\text{ mH}$) is placed in parallel with $C = 25\\,\\mu\\text{F}$. Compute the unity-PF tank resonant frequency $f_r$ and maximum dynamic impedance $Z_{\\text{tank}}$.",
              "answer": "$f_r \\approx 275.7\\text{ Hz}$; $Z_{\\text{tank}} = 40.0\\,\\Omega$.",
              "walkthrough": "$f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{0.01(25\\times 10^{-6})} - (10/0.01)^2} = \\frac{1}{2\\pi}\\sqrt{3\\times 10^6} \\approx 275.7\\text{ Hz}$, and $Z_{\\text{tank}} = L/(RC) = 0.01/(10 \\times 25\\times 10^{-6}) = 40.0\\,\\Omega$."
            }
          ]
        }
      ]
    },
    {
      "id": "circuits-polyphase",
      "heading": "6. Three-Phase Balanced, Unbalanced & Two-Wattmeter Method",
      "lead": "Power grids run on three-phase AC because it delivers constant, non-pulsating torque to motors and uses less copper than three separate single-phase circuits.",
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
              "**Voltage Link**",
              "$V_L = \\sqrt{3}\\, V_\\phi$ ($\\mathbf{V}_{AB}$ leads $\\mathbf{V}_{AN}$ by $+30^\\circ$)",
              "$V_L = V_\\phi$ (line & phase voltages identical)"
            ],
            [
              "**Current Link**",
              "$I_L = I_\\phi$ (line & phase currents identical)",
              "$I_L = \\sqrt{3}\\, I_\\phi$ ($\\mathbf{I}_A$ lags $\\mathbf{I}_{AB}$ by $-30^\\circ$)"
            ],
            [
              "**Neutral Wire?**",
              "Yes (4th wire available; carries $I_N = 0$ if balanced)",
              "No neutral wire (strictly 3-wire)"
            ],
            [
              "**Total 3-Phase Power**",
              "$P = \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta$",
              "$P = \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta$"
            ],
            [
              "**Same 3 Impedances**",
              "Draws $P_Y = V_L^2 \\cos\\theta / |Z|$",
              "Draws **$P_\\Delta = 3 P_Y$** (triple the power!)"
            ]
          ],
          "vars": [
            [
              "$V_L, I_L$",
              "line-to-line voltage (V) and current flowing in each outer supply wire (A)"
            ],
            [
              "$V_\\phi, I_\\phi$",
              "voltage across and current inside a single phase winding or load leg"
            ],
            [
              "$\\theta$",
              "impedance angle of ONE phase load ($\\mathbf{Z}_\\phi$)—NOT the $30^\\circ$ line-to-phase shift!"
            ]
          ],
          "note": "Board exams ALWAYS quote 3-phase system voltages as **line-to-line RMS ($V_L$)** unless the word 'phase' or 'line-to-neutral' explicitly appears.",
          "problem": "Three identical heating elements draw $6.0\\text{ kW}$ total when wired in balanced **Wye** on a $400\\text{ V}$ 3-phase supply. If rewired in **Delta** on the same $400\\text{ V}$ supply, what total power do they draw—and what happens to total power if one supply line fuse blows on each connection?",
          "answer": "Delta draws **$18.0\\text{ kW}$** ($3\\times$ Wye). Losing one supply line cuts **both** balanced resistive Wye and Delta power to **$50\\%$** (whereas losing one internal Delta leg cuts Delta power to $2/3$).",
          "walkthrough": "In Delta each element sees $\\sqrt{3}\\times$ more voltage ($V_L$ instead of $V_L/\\sqrt{3}$), tripling power per element ($P_\\Delta = 3 P_Y = 18\\text{ kW}$). If one supply line opens on a Wye bank, two elements stay in series across $V_L$, giving $V_L^2/(2R) = 0.5 P_Y$. If one supply line opens on a Delta bank, one element sees $V_L$ while the other two sit in series across $V_L$, giving $V_L^2/R + V_L^2/(2R) = 1.5 V_L^2/R = 0.5 P_\\Delta$."
        },
        {
          "type": "concept",
          "title": "Balanced 3-Phase, Unbalanced Neutral Shift & Two-Wattmeter Method",
          "body": "Master these four cards and every polyphase question becomes routine:",
          "formulas": [
            {
              "label": "Balanced Wye ($Y$) & Delta ($\\Delta$) Line-Phase Links",
              "eq": "\\begin{aligned}\\text{Wye:}\\quad V_L &= \\sqrt{3}\\,V_\\phi, \\quad I_L = I_\\phi \\\\\\text{Delta:}\\quad V_L &= V_\\phi, \\quad I_L = \\sqrt{3}\\,I_\\phi\\end{aligned}",
              "vars": [
                [
                  "$V_L, V_\\phi$",
                  "line-to-line voltage and single-phase voltage (V)"
                ],
                [
                  "$I_L, I_\\phi$",
                  "line wire current and internal phase winding current (A)"
                ],
                [
                  "$\\sqrt{3}$",
                  "exact $120^\\circ$ geometric factor ($\\approx 1.7321$)"
                ]
              ],
              "steps": [
                "Identify whether the load (or source) is Wye or Delta; convert any $\\Delta$ load to an equivalent $Y$ ($\\mathbf{Z}_Y = \\mathbf{Z}_\\Delta / 3$) if there is line impedance in series!",
                "In Wye, divide $V_L$ by $\\sqrt{3}$ to get $V_\\phi$, then find $I_L = I_\\phi = V_\\phi / |Z_Y|$.",
                "In Delta, keep $V_\\phi = V_L$, find $I_\\phi = V_L / |Z_\\Delta|$, then multiply by $\\sqrt{3}$ for $I_L$."
              ],
              "variations": [
                "**Per-phase shortcut (works for EVERY balanced circuit!):** Convert everything to an equivalent Wye, solve ONE single-phase loop ($\\mathbf{I}_A = \\mathbf{V}_{AN} / \\mathbf{Z}_{\\text{tot}}$), and shift B and C by $\\mp 120^\\circ$.",
                "**$ACB$ (negative) sequence:** Swaps the $\\pm 30^\\circ$ shifts ($\\mathbf{V}_{AB}$ lags $\\mathbf{V}_{AN}$ by $30^\\circ$, and $\\mathbf{I}_A$ leads $\\mathbf{I}_{AB}$ by $30^\\circ$)."
              ],
              "example": "On a $400\\text{ V}$ 3-phase line, a Wye load sees $V_\\phi = 400/\\sqrt{3} \\approx 230.9\\text{ V}$ per leg. A Delta load with $I_\\phi = 10\\text{ A}$ inside each leg draws $I_L = \\sqrt{3}(10) \\approx 17.32\\text{ A}$ in each supply wire.",
              "trap": "Never connect line impedance directly in series with a Delta branch without converting $\\Delta \\to Y$ ($\\mathbf{Z}_Y = \\mathbf{Z}_\\Delta / 3$) first!",
              "problem": "On a balanced $400\\text{ V}$ 3-phase supply, find the phase voltage of a Wye load and the line current of a Delta load whose internal phase current is $10\\text{ A}$.",
              "answer": "Wye $V_\\phi \\approx 230.9\\text{ V}$; Delta $I_L \\approx 17.32\\text{ A}$.",
              "walkthrough": "In Wye, $V_\\phi = V_L/\\sqrt{3} = 400/\\sqrt{3} \\approx 230.9\\text{ V}$. In Delta, $I_L = \\sqrt{3} I_\\phi = \\sqrt{3}(10) \\approx 17.32\\text{ A}$."
            },
            {
              "label": "Balanced Three-Phase Power ($P, Q, S$)",
              "eq": "\\begin{aligned}P_{3\\phi} &= \\sqrt{3}\\,V_L I_L \\cos\\theta = 3 V_\\phi I_\\phi \\cos\\theta \\\\Q_{3\\phi} &= \\sqrt{3}\\,V_L I_L \\sin\\theta, \\quad S_{3\\phi} = \\sqrt{3}\\,V_L I_L\\end{aligned}",
              "vars": [
                [
                  "$P_{3\\phi}, Q_{3\\phi}, S_{3\\phi}$",
                  "total 3-phase active (W), reactive (VAR), and apparent (VA) power"
                ],
                [
                  "$V_L, I_L$",
                  "line-to-line RMS voltage (V) and line RMS current (A)"
                ],
                [
                  "$\\theta$",
                  "angle of the single-phase impedance $\\mathbf{Z}_\\phi$ (so $\\cos\\theta$ is the load power factor!)"
                ]
              ],
              "steps": [
                "Confirm you are using **line** quantities with $\\sqrt{3}$, OR **phase** quantities with $3$—never mix them!",
                "Use $\\theta =$ the load's phase impedance angle (NOT the angle between line voltage $\\mathbf{V}_{AB}$ and line current $\\mathbf{I}_A$!).",
                "To find line current from kVA or kW: $I_L = S_{3\\phi} / (\\sqrt{3} V_L) = P_{3\\phi} / (\\sqrt{3} V_L \\cdot \\text{PF})$."
              ],
              "variations": [
                "**Reconnecting a $Y$ load to $\\Delta$ (same $V_L$):** Line current triples ($I_{L,\\Delta} = 3 I_{L,Y}$) and total power triples ($P_\\Delta = 3 P_Y$)! That is why Y-$\\Delta$ motor starters cut starting current to $1/3$.",
                "**Total copper loss in 3 lines:** $P_{\\text{loss}} = 3 I_L^2 R_{\\text{line}}$ (for 3 identical supply conductors)."
              ],
              "example": "A balanced 3-phase motor draws $I_L = 25\\text{ A}$ from a $440\\text{ V}$ supply at $0.85$ lagging PF: $S_{3\\phi} = \\sqrt{3}(440)(25) \\approx 19.05\\text{ kVA}$ and $P_{3\\phi} = 19.05(0.85) \\approx 16.19\\text{ kW}$.",
              "trap": "The $\\theta$ in $\\sqrt{3}V_L I_L \\cos\\theta$ is ALWAYS the **phase** angle between $V_\\phi$ and $I_\\phi$—never plug in the angle between $V_{AB}$ and $I_A$!",
              "problem": "A balanced 3-phase motor draws $25\\text{ A}$ line current from a $440\\text{ V}$ line at $0.85$ lagging PF. Calculate its apparent power $S_{3\\phi}$ and active power $P_{3\\phi}$.",
              "answer": "$S_{3\\phi} \\approx 19.05\\text{ kVA}$; $P_{3\\phi} \\approx 16.19\\text{ kW}$.",
              "walkthrough": "$S_{3\\phi} = \\sqrt{3} V_L I_L = \\sqrt{3}(440)(25) \\approx 19.05\\text{ kVA}$, and $P_{3\\phi} = S_{3\\phi}(0.85) \\approx 16.19\\text{ kW}$."
            },
            {
              "label": "Unbalanced 3-Phase: Neutral Current & Floating Neutral Shift",
              "eq": "\\begin{aligned}\\mathbf{I}_N &= -(\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C) \\\\V_{O'O} &= \\frac{V_{AO}Y_A + V_{BO}Y_B + V_{CO}Y_C}{Y_A + Y_B + Y_C}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{I}_N$",
                  "current returning through the neutral wire in a 4-wire unbalanced Wye system (A)"
                ],
                [
                  "$\\mathbf{V}_{O'O}$",
                  "neutral-shift voltage of floating load star point $O'$ relative to source neutral $O$ (V)"
                ],
                [
                  "$\\mathbf{Y}_A, \\mathbf{Y}_B, \\mathbf{Y}_C$",
                  "branch admittances ($1/\\mathbf{Z}_A$, $1/\\mathbf{Z}_B$, $1/\\mathbf{Z}_C$) of the three unbalanced Wye legs (S)"
                ]
              ],
              "steps": [
                "**4-wire Wye (solid neutral):** Each phase acts independently! Find $\\mathbf{I}_A = \\mathbf{V}_{AN}/\\mathbf{Z}_A$, $\\mathbf{I}_B = \\mathbf{V}_{BN}/\\mathbf{Z}_B$, $\\mathbf{I}_C = \\mathbf{V}_{CN}/\\mathbf{Z}_C$, then sum as phasors for neutral current.",
                "**3-wire Wye (open / no neutral):** First find neutral shift $\\mathbf{V}_{O'O}$ using Millman's formula above.",
                "Subtract $\\mathbf{V}_{O'O}$ from each source phase voltage ($\\mathbf{V}_{AO'} = \\mathbf{V}_{AO} - \\mathbf{V}_{O'O}$) to find actual load voltages and currents."
              ],
              "variations": [
                "**Unbalanced Delta load:** Much simpler! Each leg sees fixed line voltage directly ($\\mathbf{I}_{AB} = \\mathbf{V}_{AB}/\\mathbf{Z}_{AB}$, etc.), then line currents are $\\mathbf{I}_A = \\mathbf{I}_{AB} - \\mathbf{I}_{CA}$, $\\mathbf{I}_B = \\mathbf{I}_{BC} - \\mathbf{I}_{AB}$, $\\mathbf{I}_C = \\mathbf{I}_{CA} - \\mathbf{I}_{BC}$.",
                "**Total unbalanced power:** Simply sum the real powers of the three separate legs: $P_T = P_A + P_B + P_C$."
              ],
              "example": "A 4-wire Wye load draws $\\mathbf{I}_A = 10\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 15\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle 120^\\circ\\text{ A}$. Since $10\\angle 0^\\circ + 10\\angle -120^\\circ + 10\\angle 120^\\circ = 0$, the extra $5\\angle -120^\\circ\\text{ A}$ leaves $\\mathbf{I}_N = -(5\\angle -120^\\circ) = 5\\angle 60^\\circ\\text{ A}$ (magnitude $5\\text{ A}$).",
              "trap": "Never use $P = \\sqrt{3} V_L I_L \\cos\\theta$ on an **unbalanced** load—compute each phase separately and add $P_A + P_B + P_C$!",
              "problem": "A 4-wire unbalanced Wye load carries $\\mathbf{I}_A = 10\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 15\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle 120^\\circ\\text{ A}$. Find the neutral current magnitude—and state which phase suffers dangerous overvoltage if the neutral wire breaks open while loads remain unequal.",
              "answer": "$|\\mathbf{I}_N| = 5.0\\text{ A}$ ($5\\angle 60^\\circ\\text{ A}$); on an open neutral, the **lightest-loaded (highest-impedance) phase** suffers overvoltage.",
              "walkthrough": "Three balanced $10\\text{ A}$ phasors sum to zero, leaving the extra $5\\angle -120^\\circ\\text{ A}$ on Phase B, so $\\mathbf{I}_N = -(5\\angle -120^\\circ) = 5\\angle 60^\\circ\\text{ A}$. If the neutral opens, Millman's shift pulls the floating star point $O'$ toward the heaviest load (lowest $Z$), shrinking its voltage and pushing the lightest load toward full line voltage."
            },
            {
              "label": "Two-Wattmeter Method (3-Wire Three-Phase Power)",
              "eq": "\\begin{aligned}P &= W_1 + W_2, \\quad Q = \\sqrt{3}(W_1 - W_2) \\\\\\tan\\theta &= \\sqrt{3}\\,\\frac{W_1 - W_2}{W_1 + W_2}, \\quad \\text{PF} = \\cos\\theta\\end{aligned}",
              "vars": [
                [
                  "$W_1, W_2$",
                  "readings of the two wattmeters ($W_1 = V_L I_L \\cos(30^\\circ - \\theta)$, $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$) (W)"
                ],
                [
                  "$P, Q$",
                  "total 3-phase real power (works even for unbalanced 3-wire loads!) and reactive power (balanced only)"
                ],
                [
                  "$\\theta, \\text{PF}$",
                  "load phase angle and power factor $\\cos\\theta$ (formula valid for **balanced** 3-wire loads)"
                ]
              ],
              "steps": [
                "Always add algebraically: $P = W_1 + W_2$ (if a wattmeter had its potential coil reversed to read upscale, enter it as **negative**!).",
                "For balanced loads, compute $\\tan\\theta = \\sqrt{3}(W_1 - W_2)/(W_1 + W_2)$.",
                "Take $\\theta = \\tan^{-1}(\\dots)$ and $\\text{PF} = \\cos\\theta$."
              ],
              "variations": [
                "**Famous checkpoints:** $W_1 = W_2 \\implies \\text{PF} = 1.0$; $W_1 = 2 W_2 \\implies \\theta = 30^\\circ, \\text{PF} = 0.866$; **one wattmeter $= 0 \\implies \\theta = 60^\\circ, \\text{PF} = 0.50$**; **one wattmeter $< 0 \\implies \\text{PF} < 0.50$**!",
                "**Blondel's Theorem:** Any $N$-wire system needs at most **$N - 1$** wattmeters (so 3-wire needs 2; 4-wire unbalanced needs 3!)."
              ],
              "example": "Two wattmeters on a balanced 3-phase motor read $W_1 = 8\\text{ kW}$ and $W_2 = 4\\text{ kW}$: total power $P = 8 + 4 = 12\\text{ kW}$, $\\tan\\theta = \\sqrt{3}(8-4)/(8+4) = \\sqrt{3}/3 \\implies \\theta = 30^\\circ$, so $\\text{PF} = \\cos 30^\\circ = 0.866$.",
              "trap": "If a problem says one wattmeter deflected **backward** and its leads were reversed to read `2 kW`, you MUST plug **$W_2 = -2\\text{ kW}$**—not $+2\\text{ kW}$!",
              "problem": "Two wattmeters measuring a balanced 3-phase motor read $W_1 = 8\\text{ kW}$ and $W_2 = 4\\text{ kW}$. Find total power $P$, reactive power $Q$, and power factor—then state what PF gives $W_2 = 0$.",
              "answer": "$P = 12\\text{ kW}$, $Q \\approx 6.93\\text{ kVAR}$, $\\text{PF} = 0.866$; $W_2 = 0$ occurs at **$\\text{PF} = 0.50$** ($\\theta = 60^\\circ$).",
              "walkthrough": "$P = W_1 + W_2 = 12\\text{ kW}$, $Q = \\sqrt{3}(W_1 - W_2) = 4\\sqrt{3} \\approx 6.93\\text{ kVAR}$, $\\tan\\theta = \\sqrt{3}(4/12) = 1/\\sqrt{3} \\implies \\theta = 30^\\circ$, $\\text{PF} = \\cos 30^\\circ = 0.866$. At $\\theta = 60^\\circ$ ($\\text{PF} = 0.50$), $W_2 = V_L I_L\\cos(30^\\circ + 60^\\circ) = 0$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Board-Exam Twists",
      "lead": "Excel's EE 02–05 banks love sharp conceptual traps on wire gauges, power nonlinearity, continuity rules, mutual inductance, resonance magnification, and wattmeter sign flips—lock in all 15 below.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "15 High-Yield Circuits, Transients & Polyphase Exam Deep Cuts",
          "items": [
            {
              "term": "American Wire Gauge (AWG / Brown & Sharpe) Scaling Rule",
              "tag": "DC Wires",
              "meaning": "AWG (also called **Brown & Sharpe gauge**) numbers wire **backward**—a **bigger** gauge number means a **thinner** wire! Every **3 gauge steps** (e.g., #10 $\\to$ #13) cuts cross-sectional area in **half** and **doubles** resistance; every **6 gauge steps** cuts diameter in half (and quadruples resistance); every **10 gauge steps** scales area and resistance by **$10\\times$**.",
              "application": "Memorizing one single anchor—**#10 AWG solid copper** has diameter $\\approx 0.10\\text{ in}$ (`100 mils`), area $\\approx 10{,}000\\text{ CM}$, and resistance $\\approx 1\\,\\Omega$ per `1,000 ft`—lets you estimate almost any AWG wire size in seconds on the board exam!",
              "twist": "Exam trivia straight from Excel EE 02: the other name for American Wire Gauge is **Brown & Sharpe (B&S) gauge**, and **silver** is the best metallic conductor (followed by copper, gold, and aluminum).",
              "problem": "In American Wire Gauge (Brown & Sharpe), how do cross-sectional area and resistance change when wire size moves up by 3 gauge numbers (e.g., #10 AWG to #13 AWG), and what is #10 AWG solid copper's approximate resistance per `1,000 ft`?",
              "answer": "Moving up **3 gauge steps halves area and doubles resistance** (higher AWG = thinner wire); `#10 AWG` copper is roughly **`1 ohm per 1,000 ft`** (`~10,000 CM`)."
            },
            {
              "term": "Constant-Volume Wire Stretching ($R \\propto L^2 \\propto 1/d^4$)",
              "tag": "DC Wires",
              "meaning": "When an existing wire is pulled or drawn through a die into a longer, thinner wire, **no metal is added or removed**—volume $V = A L$ stays constant. Stretching length by factor $k$ automatically shrinks area by $1/k$, so resistance multiplies by **$k^2$** (and halving diameter multiplies resistance by **$2^4 = 16\\times$**!).",
              "application": "Copper rod drawing mills calculate final coil resistance directly from the draw ratio $(L_2/L_1)^2$ or $(d_1/d_2)^4$ without needing wire resistivity $\\rho$ at all.",
              "twist": "Read the wording carefully: '**a second wire twice as long of the same gauge**' gives $2R$, whereas '**the wire is drawn/stretched to twice its length**' gives **$4R$**!",
              "problem": "A $3\\,\\Omega$ copper wire is drawn through a die until its length doubles (constant volume), while a second identical wire is simply replaced by a wire of the same gauge twice as long. Compare their final resistances.",
              "answer": "Drawn wire: **$12\\,\\Omega$** ($R \\propto L^2 = 4\\times$); same-gauge double-length wire: **$6\\,\\Omega$** ($R \\propto L = 2\\times$)."
            },
            {
              "term": "Why Maximum Power Transfer Gives Only 50% Efficiency",
              "tag": "Network Theorems",
              "meaning": "Matching $R_L = R_{\\text{th}}$ delivers the highest possible **Watts** to the load, **but** because the same current flows through equal $R_L$ and $R_{\\text{th}}$, exact **50%** of generated power turns into waste heat inside the source itself!",
              "application": "Radio antennas, audio amplifiers, and RF microchips match impedance ($Z_L = Z_{\\text{th}}^*$) because signals are tiny and every microwatt counts. Power plants and utility grids NEVER match $R_L = R_{\\text{th}}$—they keep source/line resistance tiny ($R_{\\text{th}} \\ll R_L$) to run above **95% efficiency**!",
              "twist": "Two classic concept questions: (1) Max efficiency occurs as $R_L \\to \\infty$ (approaching 100%, zero power); (2) Max power occurs at $R_L = R_{\\text{th}}$ (strictly **50% efficiency**).",
              "problem": "Why do RF/audio amplifiers match load impedance ($R_L = R_{\\text{th}}$), whereas utility power grids keep $R_{\\text{th}} \\ll R_L$?",
              "answer": "Matching $R_L = R_{\\text{th}}$ maximizes load power at strictly **$50\\%$ efficiency** (vital for tiny signals), whereas power grids prioritize high efficiency ($>95\\%$) by keeping source/line resistance tiny."
            },
            {
              "term": "Superposition Theorem Fails for Power",
              "tag": "Network Theorems",
              "meaning": "**Superposition** says that in any **linear** network (resistors, inductors, capacitors, linear dependent sources), the total voltage or current equals the algebraic sum of responses from each independent source acting alone. Because power is **quadratic ($P = I^2 R$)**—not linear—you **CANNOT** add individual powers ($P_T \\neq P_1 + P_2$ unless cross-terms vanish)!",
              "application": "When solving a two-source circuit with Superposition, always find individual branch currents $I_1$ and $I_2$ first, sum them to get total current $I_T = I_1 + I_2$, and ONLY THEN square to get $P = (I_1 + I_2)^2 R$.",
              "twist": "The ONE special exception where powers DO add is **different frequencies** (like DC + 60 Hz AC, or fundamental + harmonics), where the cross-term averages to zero over a full cycle!",
              "problem": "Can you find total resistor power in a two-DC-source circuit by computing $P_1$ from Source 1 alone, $P_2$ from Source 2 alone, and adding $P_1 + P_2$? When IS power superposition valid?",
              "answer": "**No** for same-frequency or DC sources because $P = I^2R$ is nonlinear ($P = (I_1+I_2)^2R \\neq I_1^2R + I_2^2R$). Power adds only across **different frequencies** (such as DC + AC or distinct harmonics)."
            },
            {
              "term": "Capacitor Voltage & Inductor Current Continuity (Inductive Kickback)",
              "tag": "Transients",
              "meaning": "Because stored energy cannot teleport instantaneously, **voltage across a capacitor cannot jump instantly** ($v_C(0^+) = v_C(0^-)$) and **current through an inductor cannot jump instantly** ($i_L(0^+) = i_L(0^-)$). However, capacitor **current** and inductor **voltage** CAN jump instantly!",
              "application": "Opening a switch on an energized relay coil or DC motor field winding tries to force $di/dt \\to -\\infty$, causing $v_L = L\\,di/dt$ to spike to thousands of volts (**inductive kickback**) that arcs across contacts—which is why engineers wire a **flyback diode** or **field discharge resistor** across coils.",
              "twist": "Quick DC switch checks: an **uncharged capacitor** acts like a **short circuit** at $t = 0^+$ and an **open circuit** at $t = \\infty$; a **de-energized inductor** acts like an **open circuit** at $t = 0^+$ and a **short circuit** at $t = \\infty$!",
              "problem": "Right after a DC switch flips at $t = 0^+$, which two quantities cannot jump instantaneously—and why does opening a switch on an energized relay coil create a dangerous arc?",
              "answer": "**Capacitor voltage $v_C$** and **inductor current $i_L$** cannot jump instantly. Opening an inductive coil tries to force $di/dt \\to -\\infty$, spiking $v_L = L\\,di/dt$ (**inductive kickback**) unless clamped by a flyback diode or discharge resistor."
            },
            {
              "term": "Time Constant Milestones ($1\\tau, 5\\tau$) & Double-Energy Transients",
              "tag": "Transients",
              "meaning": "One time constant ($1\\tau$) is the time for a first-order exponential to travel **$63.2\\%$** ($1 - e^{-1}$) toward its final value (or decay to **$36.8\\%$** of its start). A **single-energy transient** happens in pure RC or pure RL circuits (1st-order ODE); a **double-energy transient** happens in RLC circuits storing both electric and magnetic energy (2nd-order ODE).",
              "application": "RC debounce timers, soft-start circuits, and protection relay delays use $1\\tau$ for threshold timing and treat **$5\\tau$ ($99.3\\%$)** as practical steady state.",
              "twist": "Watch the wording: 'time to decay **by** $63.2\\%$' and 'time to decay **to** $36.8\\%$' BOTH mean exact **$1\\tau$**! And if current rises at its initial slope $V/L$ without curving, it would hit steady state in exact **$1\\tau$**.",
              "problem": "What percentage of a first-order exponential transition finishes after $1\\tau$ and after $5\\tau$, and what distinguishes a single-energy transient from a double-energy transient?",
              "answer": "$1\\tau$ completes **$63.2\\%$** (decays to $36.8\\%$); $5\\tau$ completes **$99.3\\%$** (practical steady state). Pure RC or RL circuits give **single-energy** (1st-order) transients; RLC circuits give **double-energy** (2nd-order) transients."
            },
            {
              "term": "CIVIL Memory Hook & Why Complex Power Uses the Conjugate",
              "tag": "AC Phasors",
              "meaning": "Spell **C-I-V-I-L**: in a **C**apacitor, **I** leads **V** (leading PF); in an inductor (**L**), **V** leads **I** (lagging PF). Defining complex power as $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^* = VI\\angle(\\theta_V - \\theta_I)$ ensures an inductive load ($\\theta_V > \\theta_I$) gets **positive $+Q$** (consuming lagging VARs) and a capacitive load gets **negative $-Q$** (supplying VARs).",
              "application": "Standard utility metering and IEEE convention treat inductive motors as **absorbing $+Q$** and capacitor banks as **delivering $-Q$**, making plant power-factor calculations additive.",
              "twist": "If you ever see a pure resistor, voltage and current are **in phase** ($\\theta = 0^\\circ$, $\\text{PF} = 1$). Adding resistance to an RC circuit moves the phase angle **closer to $0^\\circ$** (higher PF)!",
              "problem": "Why is complex power defined as $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$ (using the current conjugate) rather than $\\mathbf{V}\\mathbf{I}$?",
              "answer": "Conjugating $\\mathbf{I}$ makes $\\angle\\mathbf{S} = \\theta_V - \\theta_I$, giving **positive $+Q$** for inductive (lagging) loads and **negative $-Q$** for capacitive (leading) loads under IEEE convention."
            },
            {
              "term": "Voltage Magnification ($Q V_s$) vs. Current Magnification ($Q I_s$)",
              "tag": "Resonance",
              "meaning": "At **series resonance**, impedance collapses to $R$, driving a huge current that creates giant voltages across $L$ and $C$: **$V_L = V_C = Q V_s$** (easily $10\\times$ to $100\\times$ the supply voltage!). At **parallel resonance**, impedance peaks so line current is tiny, while a huge circulating tank current **$I_L \\approx I_C \\approx Q I_{\\text{line}}$** bounces back and forth between $L$ and $C$.",
              "application": "Radio receivers use high-$Q$ series resonance to boost faint microvolt antenna signals, while power engineers guard against accidental series resonance on cable/transformer circuits that can punch through insulation!",
              "twist": "Series resonance = **voltage** magnifier (**acceptor** circuit, $Z_{\\min}$); Parallel resonance = **current** magnifier (**rejector** circuit, $Z_{\\max}$).",
              "problem": "At resonance, how do series RLC and parallel RLC circuits differ in impedance extremum and which quantity gets magnified by quality factor $Q$?",
              "answer": "**Series resonance** (acceptor) gives **minimum $Z = R$** and magnifies **voltage** ($V_L = V_C = Q V_s$); **parallel resonance** (rejector) gives **maximum $Z$** and magnifies **circulating tank current** ($I_L \\approx I_C \\approx Q I_{\\text{line}}$)."
            },
            {
              "term": "Delta vs. Wye Load Power Ratio ($P_\\Delta = 3 P_Y$)",
              "tag": "Polyphase",
              "meaning": "Take three identical resistors or impedances and wire them first in **Wye**, then rewire the exact same three elements in **Delta** across the same 3-phase line voltage $V_L$. In Delta, each element sees $\\sqrt{3}\\times$ higher voltage ($V_L$ instead of $V_L/\\sqrt{3}$), so each draws $3\\times$ the power—giving **$P_\\Delta = 3 P_Y$** and **$I_{L,\\Delta} = 3 I_{L,Y}$**!",
              "application": "**Wye–Delta ($Y$–$\\Delta$) motor starters** start big 3-phase induction motors wired in Wye to slash starting inrush current and starting torque to **$1/3$**, then switch to Delta once near full speed.",
              "twist": "Classic board trap: a Wye resistor bank loses one fuse (one line opens)—power drops to **$50\\%$** ($1/2$). A Delta resistor bank loses one branch—power drops to **$2/3$**; lose one **supply line** to a Delta bank and power drops to **$50\\%$** ($1/2$)!",
              "problem": "Why does a Wye–Delta starter connect a Delta-rated 3-phase induction motor in Wye during startup?",
              "answer": "In Wye, each winding receives $1/\\sqrt{3}$ voltage, cutting both **starting line current** and **starting torque** to exactly **$1/3$** of their direct-on-line Delta values."
            },
            {
              "term": "Two-Wattmeter Reading Sign Table & Blondel's Theorem",
              "tag": "Polyphase",
              "meaning": "By **Blondel's Theorem**, total power in any $N$-wire circuit takes at most **$N - 1$ wattmeters** (2 wattmeters for any 3-wire 3-phase circuit, balanced or unbalanced!). For a balanced load, the ratio $W_2 / W_1$ directly tracks power factor: **$W_1 = W_2$ at $\\text{PF} = 1.0$**, **$W_2 = 0$ at $\\text{PF} = 0.50$ ($\\theta = 60^\\circ$)**, **$W_2 < 0$ for $\\text{PF} < 0.50$**, and **$W_1 = -W_2$ at $\\text{PF} = 0$**.",
              "application": "Field test crews measuring a lightly loaded 3-phase induction motor (often $\\text{PF} \\approx 0.3$) see one analog wattmeter kick backward and must flip its potential coil—then **subtract** its reading from the other meter!",
              "twist": "If both wattmeters read equal and positive, $\\text{PF} = 1.0$. If one reads **zero** while the other reads $10\\text{ kW}$, total power is $10\\text{ kW}$ and $\\text{PF} = \\mathbf{0.50}$—not zero!",
              "problem": "By Blondel's Theorem, how many wattmeters are required for an unbalanced 3-wire vs. 4-wire 3-phase system—and what does one negative wattmeter reading mean on a balanced 3-wire load?",
              "answer": "An $N$-wire system needs at most **$N - 1$** wattmeters (2 for 3-wire, 3 for 4-wire unbalanced). On a balanced 3-wire load, one negative reading means **$\\text{PF} < 0.50$** ($\\theta > 60^\\circ$)."
            },
            {
              "term": "Floating (Open) Neutral Hazard in Unbalanced 4-Wire Systems",
              "tag": "Polyphase",
              "meaning": "In a 4-wire Wye distribution system, the neutral wire pins the load star point at $0\\text{ V}$ so every phase stays at $V_L/\\sqrt{3}$ (e.g., `230 V`). If the neutral breaks (**open neutral**) while phase loads are unbalanced, the floating star point shifts toward the **heaviest-loaded phase** (smallest impedance)—dropping voltage on the heavy phase and **over-volting the lightly loaded phases** toward full line voltage (`400 V`)!",
              "application": "This is why PEC strictly forbids putting a single-pole fuse or switch in a grounded neutral conductor alone—an open neutral on a building feeder can instantly destroy refrigerators, computers, and lighting on the lightly loaded legs.",
              "twist": "Remember the direction: on an open neutral, the **lightest load** (highest impedance) gets the **highest dangerous overvoltage**, while the heaviest load sags!",
              "problem": "Why does PEC prohibit placing a single-pole fuse or switch in the grounded neutral conductor alone on an unbalanced 4-wire Wye feeder?",
              "answer": "An open neutral lets the load star point float toward the **heaviest-loaded phase**, causing severe **overvoltage** on lightly loaded phases that can damage connected equipment."
            },
            {
              "term": "Phase Sequence ($ABC$ vs. $ACB$) & Swapping Two Supply Wires",
              "tag": "Polyphase",
              "meaning": "**Phase sequence** is the order in which the three phase voltages reach their positive peaks: **$ABC$** (positive / standard: $0^\\circ, -120^\\circ, +120^\\circ$) versus **$ACB$** (negative / reversed: $0^\\circ, +120^\\circ, -120^\\circ$). Swapping **any two** of the three supply leads reverses phase sequence immediately!",
              "application": "Reversing phase sequence reverses the rotating magnetic field of every 3-phase induction or synchronous motor (making pumps or elevators spin backward!), while balanced resistive heaters don't care at all. Unbalanced reactive loads also shift their branch currents when phase sequence flips!",
              "twist": "Swapping **two** wires reverses phase sequence ($ABC \\to ACB$); cycling all **three** wires ($A \\to B \\to C \\to A$) keeps the **exact same** phase sequence ($ABC = BCA = CAB$)!",
              "problem": "What happens to 3-phase sequence when you swap any two supply wires versus cycling all three wires ($A \\to B \\to C \\to A$), and which equipment is affected?",
              "answer": "Swapping **two** wires reverses phase sequence ($ABC \\to ACB$), reversing 3-phase motor rotation and altering unbalanced reactive currents; cycling all **three** preserves sequence ($ABC = BCA = CAB$)."
            },
            {
              "term": "Mutual Inductance: Dot Convention, $M = (L_{\\text{aid}} - L_{\\text{opp}})/4$ & Reflected Impedance",
              "tag": "Coupled Coils",
              "meaning": "By the **dot convention**, if both currents **enter** (or both **leave**) dotted terminals, fluxes aid ($+M$); if one enters and one leaves, fluxes oppose ($-M$). Coupling coefficient $k = M/\\sqrt{L_1 L_2} \\le 1$. Series aiding ($L_1+L_2+2M$) minus series opposing ($L_1+L_2-2M$) equals **$4M$**. Reflected impedance $Z_r = \\omega^2 M^2 / Z_2$ **flips** the sign of the secondary's reactance.",
              "application": "Featured in the **April 2026 REE Board Audit**: lab technicians measure $L_{\\text{aid}}$ and $L_{\\text{opp}}$ on an LCR meter to extract $M = (L_{\\text{aid}} - L_{\\text{opp}})/4$ without opening the transformer tank.",
              "twist": "Watch two classic traps: (1) divide $(L_{\\text{aid}} - L_{\\text{opp}})$ by **$4$** (not $2$); (2) an **inductive** secondary ($+jX_2$) reflects a **capacitive** ($-j$) reactance back to the primary!",
              "problem": "Two coupled coils measure $52\\text{ mH}$ in series-aiding and $20\\text{ mH}$ in series-opposing. What is $M$, and what type of reactance does an inductive secondary reflect into the primary?",
              "answer": "$M = (52 - 20)/4 = \\mathbf{8.0\\text{ mH}}$; an inductive secondary reflects **capacitive ($-j$)** reactance ($Z_r = \\omega^2 M^2 / Z_2$)."
            },
            {
              "term": "Admittance Susceptance Sign ($Y = G + jB$) & Reactive Power",
              "tag": "April 2026 Lead",
              "meaning": "Taking the reciprocal $Y = 1/Z$ flips the imaginary sign: an **inductive** load ($Z = R + jX_L$) has **negative** susceptance ($Y = G - jB_L$), whereas a **capacitive** load ($Z = R - jX_C$) has **positive** susceptance ($Y = G + jB_C$). Given RMS current $I$ and admittance $Y$, convert $Z = 1/Y$ first so $Q = I^2 X$ (negative for capacitive $+jB$!).",
              "application": "Featured in the **April 2026 REE Board Audit** ($I = 3\\text{ A}, Y = 0.4 + j0.5\\text{ S} \\implies Q = -11\\text{ var}$): nodal AC solvers work in admittance $Y$ where parallel branches simply add.",
              "twist": "Use $Q = -V^2 B$ when **voltage $V$** is given, and $Q = I^2\\,\\text{Im}(1/Y)$ when **current $I$** is given—NEVER compute $I^2 B$!",
              "problem": "Is a load with admittance $Y = 0.30 + j0.40\\text{ S}$ inductive or capacitive, and how do you find its reactive power $Q$ when given RMS current $I$?",
              "answer": "**Capacitive** ($+jB$ means leading current). Invert $Z = 1/Y = 1.20 - j1.60\\,\\Omega$, then compute $Q = I^2 X < 0$ (negative var)."
            },
            {
              "term": "Millman's Theorem & Reciprocity Theorem Scope",
              "tag": "Network Theorems",
              "meaning": "**Millman's theorem** finds the common bus voltage of parallel practical sources in one line: $V_{\\text{bus}} = \\frac{\\sum E_k G_k}{\\sum G_k}$ (weighting each voltage by conductance $G_k = 1/r_k$). **Reciprocity** lets you swap a single source and ammeter/voltmeter in a linear **passive** bilateral network—**failing** whenever dependent sources or nonlinear devices are present.",
              "application": "Millman's theorem solves parallel DC battery banks and 3-phase floating-neutral shift ($V_{NO}$) in seconds without setting up a matrix.",
              "twist": "Always check before using Reciprocity: if ANY **dependent source** ($2v_x, 3i_x$) is in the circuit, Reciprocity is **invalid**!",
              "problem": "When does the Reciprocity theorem fail, and what weighting factor does Millman's theorem use for parallel voltage-source branches?",
              "answer": "Reciprocity fails if **dependent sources** or nonlinear elements exist; Millman's theorem weights each branch voltage by its **conductance** $G_k = 1/r_k$."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
