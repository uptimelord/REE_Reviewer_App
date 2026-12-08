window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_ee02_05_circuits",
  "title": "Top-1 Drill: EE 02–05 — DC & AC Circuits, Transients & Polyphase",
  "shortTitle": "EE 02–05: Circuits & Polyphase",
  "subject": "EE Professional Subjects",
  "codes": {
    "DC & AC Circuits, Transients & Polyphase": "EE 02–05"
  },
  "weekTag": "Top-1 EE Professional Mastery",
  "recommendedMinutes": 55,
  "description": "30 Python-verified REE board-exam items covering DC wire laws, temperature coefficient, Wye–Delta, Nodal/Thevenin/Max Power, AC sinusoids/RMS, admittance, complex power, PF correction, RL/RC/RLC transients, series/parallel resonance, balanced/unbalanced 3-phase loads, and the Two-Wattmeter method.",
  "questions": [
    {
      "id": "ee25-01",
      "number": 1,
      "subtopic": "DC Wires & Resistance",
      "category": "Computation",
      "twistType": "Circular Mils Conversion",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "Find the DC resistance of a $1{,}000\\text{ ft}$ annealed copper conductor ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) having a circular diameter of $0.080\\text{ inch}$.",
      "choices": [
        "$0.130\\,\\Omega$",
        "$1.276\\,\\Omega$",
        "$1.625\\,\\Omega$",
        "$2.069\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "First convert diameter in inches to **mils** ($1\\text{ inch} = 1{,}000\\text{ mils}$): $d = 0.080 \\times 1{,}000 = 80\\text{ mils}$. Area in circular mils needs NO $\\pi/4$: $A_{\\text{CM}} = d_{\\text{mils}}^2 = 80^2 = 6{,}400\\text{ CM}$. Now compute resistance: $$R = \\frac{\\rho L}{A_{\\text{CM}}} = \\frac{10.4 \\times 1{,}000}{6{,}400} = 1.625\\,\\Omega$$",
      "calculatorTip": "Press `10.4 × 1000 ÷ 80² = 1.625`.",
      "trap": "Choice D ($2.069\\,\\Omega$) mistakenly multiplies $80^2$ by $\\pi/4$ (turning CM into square mils); Choice A ($0.130\\,\\Omega$) forgets to square $80$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Wires & Resistance"
      ]
    },
    {
      "id": "ee25-02",
      "number": 2,
      "subtopic": "DC Wires & Resistance",
      "category": "Computation",
      "twistType": "Constant-Volume Wire Drawing",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "A copper wire has a resistance of $3\\,\\Omega$. It is uniformly drawn through a die until its diameter is reduced to **half** of its original diameter (same volume of copper). What is its new resistance?",
      "choices": [
        "$6\\,\\Omega$",
        "$12\\,\\Omega$",
        "$24\\,\\Omega$",
        "$48\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Because total copper volume $V = A L$ stays constant during drawing, halving diameter cuts area $A \\propto d^2$ to $1/4$ AND stretches length $L$ to $4\\times$! Thus resistance scales as the **fourth power** of diameter ratio: $$R_2 = R_1\\left(\\frac{d_1}{d_2}\\right)^4 = 3 \\times 2^4 = 3 \\times 16 = 48\\,\\Omega$$",
      "calculatorTip": "Type `3 × 2^4 = 48`. Remember: constant-volume drawing means $R \\propto L^2 \\propto 1/d^4$.",
      "trap": "Choice B ($12\\,\\Omega$) only accounts for the area shrinking to $1/4$ ($3 \\times 4$) and forgets that the wire ALSO grew $4\\times$ longer!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Wires & Resistance"
      ]
    },
    {
      "id": "ee25-03",
      "number": 3,
      "subtopic": "Temperature Coefficient",
      "category": "Computation",
      "twistType": "Final Temp vs. Temp Rise Trap",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "A copper field coil ($T_0 = 234.5^\\circ\\text{C}$) has a cold resistance of $25\\,\\Omega$ at $20^\\circ\\text{C}$. After full-load operation, its hot resistance rises to $30\\,\\Omega$. What is the **temperature rise** of the coil?",
      "choices": [
        "$50.9^\\circ\\text{C}$",
        "$46.9^\\circ\\text{C}$",
        "$70.9^\\circ\\text{C}$",
        "$25.5^\\circ\\text{C}$"
      ],
      "answerIndex": 0,
      "solution": "Use the inferred-absolute-zero ratio for copper ($T_0 = 234.5^\\circ\\text{C}$): $$\\frac{R_2}{R_1} = \\frac{T_0 + T_2}{T_0 + T_1} \\implies \\frac{30}{25} = \\frac{234.5 + T_2}{234.5 + 20}$$ Solving gives $234.5 + T_2 = 1.2(254.5) = 305.4 \\implies T_2 = 70.9^\\circ\\text{C}$. Finally subtract ambient temperature to get the **temperature rise**: $$\\Delta T = T_2 - T_1 = 70.9 - 20.0 = 50.9^\\circ\\text{C}$$",
      "calculatorTip": "Type `(30 ÷ 25) × (234.5 + 20) - 234.5 = 70.9`, then `- 20 = 50.9`.",
      "trap": "Choice C ($70.9^\\circ\\text{C}$) is the **final temperature** $T_2$, NOT the temperature rise $\\Delta T = T_2 - T_1$! Always re-read the last four words of the prompt.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Temperature Coefficient"
      ]
    },
    {
      "id": "ee25-04",
      "number": 4,
      "subtopic": "DC Circuits & Wye–Delta",
      "category": "Concept/Twist",
      "twistType": "Definition + Ratio Combo",
      "sourceTag": "Excel EE 02 — DC Circuits 1",
      "prompt": "The Delta-to-Wye ($\\Delta \\to Y$) transformation is applied to a **____** network, and converting three equal $18\\,\\Omega$ resistors connected in Delta yields an equivalent Wye leg of **____**.",
      "choices": [
        "two-terminal; $54\\,\\Omega$",
        "three-terminal; $6\\,\\Omega$",
        "three-terminal; $54\\,\\Omega$",
        "four-terminal; $6\\,\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "A Delta ($\\Delta$ or $\\pi$) and a Wye ($Y$ or $T$) are both **three-terminal** networks (sharing three outer corner nodes). For three identical resistors, each Wye leg is one-third of the Delta side: $$R_Y = \\frac{R_\\Delta}{3} = \\frac{18}{3} = 6\\,\\Omega$$",
      "calculatorTip": "Quick mental check: $Y$ has smaller resistors ($R_Y = R_\\Delta / 3$); $\\Delta$ has larger resistors ($R_\\Delta = 3 R_Y$).",
      "trap": "Choice C ($54\\,\\Omega$) multiplies by $3$ instead of dividing by $3$ (going $Y \\to \\Delta$ backwards!); Choice D wrongly calls a $\\Delta$–$Y$ bridge a 4-terminal network.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Wye–Delta"
      ]
    },
    {
      "id": "ee25-05",
      "number": 5,
      "subtopic": "DC Circuits & Batteries",
      "category": "Computation",
      "twistType": "Two-Point Internal Resistance",
      "sourceTag": "Excel EE 02 — DC Circuits 1",
      "prompt": "A DC battery bank delivers a terminal voltage of $11.8\\text{ V}$ when supplying $10\\text{ A}$, and drops to $11.5\\text{ V}$ when supplying $25\\text{ A}$. What are its internal resistance $r$ and open-circuit EMF $E$?",
      "choices": [
        "$r = 0.02\\,\\Omega,\\; E = 12.0\\text{ V}$",
        "$r = 0.03\\,\\Omega,\\; E = 12.1\\text{ V}$",
        "$r = 0.02\\,\\Omega,\\; E = 11.6\\text{ V}$",
        "$r = 0.20\\,\\Omega,\\; E = 13.8\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "Since terminal voltage follows $V_t = E - I r$, subtracting the two load points cancels $E$ cleanly: $$r = \\frac{V_1 - V_2}{I_2 - I_1} = \\frac{11.8 - 11.5}{25 - 10} = \\frac{0.3}{15} = 0.02\\,\\Omega$$ Plug back into the first load point: $$E = V_1 + I_1 r = 11.8 + 10(0.02) = 12.0\\text{ V}$$",
      "calculatorTip": "Press `(11.8 - 11.5) ÷ (25 - 10) = 0.02`, then `11.8 + 10 × 0.02 = 12.0`.",
      "trap": "Choice C ($11.6\\text{ V}$) subtracts $I_1 r$ instead of adding it—for a discharging battery, open-circuit EMF $E$ must ALWAYS be higher than loaded terminal voltage!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Batteries"
      ]
    },
    {
      "id": "ee25-06",
      "number": 6,
      "subtopic": "Network Theorems",
      "category": "Computation",
      "twistType": "Millman / Nodal Shortcut",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "Two DC sources—$24\\text{ V}$ with $4\\,\\Omega$ internal resistance and $12\\text{ V}$ with $6\\,\\Omega$ internal resistance—are connected in parallel across a $12\\,\\Omega$ load resistor. Using Nodal Analysis (or Millman's Theorem), find the voltage across the $12\\,\\Omega$ load.",
      "choices": [
        "$12.0\\text{ V}$",
        "$14.4\\text{ V}$",
        "$16.0\\text{ V}$",
        "$18.0\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "By **Millman's Theorem** (identical to single-node KCL at the top bus $V_L$): $$V_L = \\frac{\\frac{24}{4} + \\frac{12}{6} + \\frac{0}{12}}{\\frac{1}{4} + \\frac{1}{6} + \\frac{1}{12}} = \\frac{6 + 2 + 0}{\\frac{3 + 2 + 1}{12}} = \\frac{8}{0.5} = 16.0\\text{ V}$$",
      "calculatorTip": "Press `(24÷4 + 12÷6) ÷ (1÷4 + 1÷6 + 1÷12) = 16`.",
      "trap": "Choice D ($18.0\\text{ V}$) simply averages $(24+12)/2$, ignoring the different branch resistances and the $12\\,\\Omega$ load!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Network Theorems"
      ]
    },
    {
      "id": "ee25-07",
      "number": 7,
      "subtopic": "Network Theorems",
      "category": "Computation",
      "twistType": "Thevenin Reduction",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "A $40\\text{ V}$ DC source feeds a $4\\,\\Omega$ series resistor, then a $12\\,\\Omega$ shunt resistor to ground, followed by a $5\\,\\Omega$ series resistor to output terminal $A$. What current flows when a $7\\,\\Omega$ load is connected from terminal $A$ to ground?",
      "choices": [
        "$1.50\\text{ A}$",
        "$2.00\\text{ A}$",
        "$2.50\\text{ A}$",
        "$3.00\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Remove the $7\\,\\Omega$ load to find the Thevenin equivalent at terminal $A$. With no load current in the $5\\,\\Omega$ resistor, $V_{\\text{th}}$ is just the voltage divider across the $12\\,\\Omega$ resistor: $$V_{\\text{th}} = 40 \\times \\frac{12}{4 + 12} = 30\\text{ V}$$ Shorting the $40\\text{ V}$ source gives $R_{\\text{th}} = (4 \\parallel 12) + 5 = 3 + 5 = 8\\,\\Omega$. Reconnecting the $7\\,\\Omega$ load gives: $$I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L} = \\frac{30}{8 + 7} = 2.00\\text{ A}$$",
      "calculatorTip": "Find $V_{\\text{th}} = 30\\text{ V}$, $R_{\\text{th}} = 3 + 5 = 8\\,\\Omega$, then `30 ÷ (8 + 7) = 2`.",
      "trap": "When finding open-circuit $V_{\\text{th}}$, ZERO current flows through the series $5\\,\\Omega$ resistor—do NOT include $5\\,\\Omega$ in the voltage divider!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Network Theorems"
      ]
    },
    {
      "id": "ee25-08",
      "number": 8,
      "subtopic": "Network Theorems",
      "category": "Computation",
      "twistType": "Max Power + Efficiency Pair",
      "sourceTag": "Excel EE 02 — DC Circuits",
      "prompt": "A linear DC network has Thevenin parameters $V_{\\text{th}} = 36\\text{ V}$ and $R_{\\text{th}} = 9\\,\\Omega$. What maximum power can be delivered to an adjustable resistive load $R_L$, and what is the power-transfer efficiency at that point?",
      "choices": [
        "$72\\text{ W}$ at $50\\%$",
        "$36\\text{ W}$ at $100\\%$",
        "$144\\text{ W}$ at $50\\%$",
        "$36\\text{ W}$ at $50\\%$"
      ],
      "answerIndex": 3,
      "solution": "Maximum DC power transfer occurs when $R_L = R_{\\text{th}} = 9\\,\\Omega$. At match, half of $V_{\\text{th}}$ ($18\\text{ V}$) drops across $R_L$ and half drops inside $R_{\\text{th}}$, so efficiency is strictly **$50\\%$** and maximum load power is: $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{36^2}{4(9)} = \\frac{1{,}296}{36} = 36\\text{ W}$$",
      "calculatorTip": "Press `36² ÷ (4 × 9) = 36`. Remember the factor of **4** in the denominator!",
      "trap": "Choice C ($144\\text{ W}$) forgets the factor of $4$ ($V_{\\text{th}}^2/R_{\\text{th}}$); Choice A ($72\\text{ W}$) computes TOTAL source power (load + internal heat) instead of load power!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Network Theorems"
      ]
    },
    {
      "id": "ee25-09",
      "number": 9,
      "subtopic": "Network Theorems",
      "category": "Computation",
      "twistType": "AC Pure-Resistor Match Trap",
      "sourceTag": "Excel EE 03 — AC Circuits",
      "prompt": "An AC source has $\\mathbf{V}_{\\text{th}} = 100\\text{ V}_{\\text{rms}}$ and $\\mathbf{Z}_{\\text{th}} = 6 + j8\\,\\Omega$. If the load is restricted to a **purely resistive** variable resistor $R_L$ (no reactance allowed), what value of $R_L$ maximizes load power and what is $P_{\\max}$?",
      "choices": [
        "$R_L = 10\\,\\Omega,\\; P_{\\max} = 312.5\\text{ W}$",
        "$R_L = 6\\,\\Omega,\\; P_{\\max} = 416.7\\text{ W}$",
        "$R_L = 6\\,\\Omega,\\; P_{\\max} = 288.5\\text{ W}$",
        "$R_L = 14\\,\\Omega,\\; P_{\\max} = 297.6\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "When only a **pure resistor** $R_L$ can be adjusted (you cannot add $-j8\\,\\Omega$ to cancel $+j8\\,\\Omega$), maximum power occurs at $R_L = |\\mathbf{Z}_{\\text{th}}| = \\sqrt{6^2 + 8^2} = 10\\,\\Omega$! Total impedance becomes $(6 + 10) + j8 = 16 + j8\\,\\Omega$ ($|Z_{\\text{tot}}|^2 = 256 + 64 = 320$), giving: $$P_{\\max} = I^2 R_L = \\frac{100^2}{320}(10) = 312.5\\text{ W}$$",
      "calculatorTip": "First find $|Z_{\\text{th}}| = \\sqrt{6^2 + 8^2} = 10$, then `100² ÷ (16² + 8²) × 10 = 312.5`.",
      "trap": "Choice B ($416.7\\text{ W} = 100^2/(4\\times 6)$) wrongly assumes conjugate match ($Z_L = 6 - j8\\,\\Omega$), which is impossible with a pure resistor; Choice C ($288.5\\text{ W}$) sets $R_L = R_{\\text{th}} = 6\\,\\Omega$, which delivers LESS power than $R_L = 10\\,\\Omega$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Network Theorems"
      ]
    },
    {
      "id": "ee25-10",
      "number": 10,
      "subtopic": "AC Waveforms & RMS",
      "category": "Computation",
      "twistType": "Peak vs. RMS vs. Average",
      "sourceTag": "Excel EE 03 — AC Circuits 2",
      "prompt": "A household AC voltage is described by $v(t) = 325.27\\sin(377t + 45^\\circ)\\text{ V}$. Find its RMS voltage, frequency, and half-cycle average voltage.",
      "choices": [
        "$230.0\\text{ V},\\; 60\\text{ Hz},\\; 162.6\\text{ V}$",
        "$325.3\\text{ V},\\; 60\\text{ Hz},\\; 230.0\\text{ V}$",
        "$230.0\\text{ V},\\; 60\\text{ Hz},\\; 207.1\\text{ V}$",
        "$230.0\\text{ V},\\; 50\\text{ Hz},\\; 207.1\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Read peak $V_m = 325.27\\text{ V}$ and $\\omega = 377\\text{ rad/s}$: $$V_{\\text{rms}} = \\frac{325.27}{\\sqrt{2}} = 230.0\\text{ V}, \\quad f = \\frac{377}{2\\pi} \\approx 60\\text{ Hz}$$ Half-cycle average voltage is: $$V_{\\text{avg}} = \\frac{2 V_m}{\\pi} = \\frac{2(325.27)}{\\pi} = 207.1\\text{ V}$$",
      "calculatorTip": "Quick check: $V_{\\text{rms}} / V_{\\text{avg}} = 230 / 207.1 = 1.11$ (exact sine form factor!).",
      "trap": "Choice A ($162.6\\text{ V} = V_m/2$) uses the triangular-wave average instead of $2 V_m / \\pi$; Choice B mistakes the peak $325.3\\text{ V}$ for RMS!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC Waveforms & RMS"
      ]
    },
    {
      "id": "ee25-11",
      "number": 11,
      "subtopic": "AC Waveforms & RMS",
      "category": "Concept/Twist",
      "twistType": "Waveform Factor Recall",
      "sourceTag": "Excel EE 03 — AC Circuits 2",
      "prompt": "Which waveform has a **Form Factor of $1.57$** ($\\pi / 2$) and which waveform has **identical RMS and average values** (Form Factor $= 1.00$)?",
      "choices": [
        "Full-wave rectified sine ($1.57$); Triangular wave ($1.00$)",
        "Half-wave rectified sine ($1.57$); Square wave ($1.00$)",
        "Pure sine wave ($1.57$); Half-wave rectified sine ($1.00$)",
        "Triangular wave ($1.57$); Square wave ($1.00$)"
      ],
      "answerIndex": 1,
      "solution": "For a **half-wave rectified sine**, $V_{\\text{rms}} = V_m / 2$ and $V_{\\text{avg}} = V_m / \\pi$, so $\\text{FF} = (V_m/2)/(V_m/\\pi) = \\pi/2 \\approx 1.57$. For a symmetrical **square wave** ($\\pm V_m$), magnitude stays constant at $V_m$, so $V_{\\text{rms}} = V_{\\text{avg}} = V_m$ and $\\text{FF} = 1.00$!",
      "calculatorTip": "Memorize the quartet: Sine / Full-wave = **1.11**, Triangle = **1.155**, Half-wave = **1.57**, Square = **1.00**.",
      "trap": "Full-wave rectified sine has the EXACT same Form Factor as a pure sine wave ($1.11$)—only **half-wave** rectification jumps to $1.57$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC Waveforms & RMS"
      ]
    },
    {
      "id": "ee25-12",
      "number": 12,
      "subtopic": "AC Waveforms & RMS",
      "category": "Computation",
      "twistType": "DC + AC Peak Trap",
      "sourceTag": "Excel EE 03 — AC Circuits 2",
      "prompt": "A rectifier wire carries a combined DC and AC current $i(t) = 6 + 8\\sqrt{2}\\sin(377t)\\text{ A}$. What is the true effective (RMS) current measured by a moving-iron ammeter?",
      "choices": [
        "$14.00\\text{ A}$",
        "$12.81\\text{ A}$",
        "$11.31\\text{ A}$",
        "$10.00\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Keep DC as-is ($I_{\\text{DC}} = 6\\text{ A}$) and divide the AC **peak** by $\\sqrt{2}$ to get AC RMS: $I_{\\text{AC,rms}} = 8\\sqrt{2}/\\sqrt{2} = 8\\text{ A}$. Combine orthogonally via sum of squares: $$I_{\\text{rms}} = \\sqrt{I_{\\text{DC}}^2 + I_{\\text{AC,rms}}^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10.00\\text{ A}$$",
      "calculatorTip": "Notice the $8\\sqrt{2}$ peak equals exactly $8\\text{ A}_{\\text{rms}}$, forming a clean $6$–$8$–$10$ right triangle!",
      "trap": "Choice B ($12.81\\text{ A} = \\sqrt{6^2 + (8\\sqrt{2})^2}$) forgets to divide the AC peak by $\\sqrt{2}$; Choice A ($14\\text{ A}$) simply adds $6 + 8$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC Waveforms & RMS"
      ]
    },
    {
      "id": "ee25-13",
      "number": 13,
      "subtopic": "Impedance & Admittance",
      "category": "Computation",
      "twistType": "Admittance Sign & Inversion Trap",
      "sourceTag": "Excel EE 03 — AC Circuits 1",
      "prompt": "A single-phase AC branch has an admittance of $\\mathbf{Y} = 0.06 - j0.08\\text{ S}$ (mhos). What is its equivalent series impedance $\\mathbf{Z}$, and is the branch inductive or capacitive?",
      "choices": [
        "$\\mathbf{Z} = 16.67 + j12.5\\,\\Omega$ (inductive)",
        "$\\mathbf{Z} = 6 - j8\\,\\Omega$ (capacitive)",
        "$\\mathbf{Z} = 6 + j8\\,\\Omega$ (inductive)",
        "$\\mathbf{Z} = 16.67 - j12.5\\,\\Omega$ (capacitive)"
      ],
      "answerIndex": 2,
      "solution": "Invert $\\mathbf{Y}$ as a complex number ($G^2 + B^2 = 0.06^2 + (-0.08)^2 = 0.01$): $$R = \\frac{G}{G^2 + B^2} = \\frac{0.06}{0.01} = 6\\,\\Omega, \\quad X = \\frac{-B}{G^2 + B^2} = \\frac{+0.08}{0.01} = +8\\,\\Omega$$ Thus $\\mathbf{Z} = 6 + j8\\,\\Omega$, which has $+j X_L$ and is **inductive**!",
      "calculatorTip": "In calculator CMPLX mode, simply type `(0.06 - 0.08i)⁻¹ = 6 + 8i`!",
      "trap": "Choices A and D commit the #1 admittance blunder: inverting real and imaginary parts separately ($1/0.06 = 16.67$)! And negative susceptance ($-jB$) ALWAYS means **inductive**!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Impedance & Admittance"
      ]
    },
    {
      "id": "ee25-14",
      "number": 14,
      "subtopic": "AC Series/Parallel Circuits",
      "category": "Computation",
      "twistType": "Series RLC Reactance Cancellation",
      "sourceTag": "Excel EE 03 — AC Circuits 1",
      "prompt": "A series RLC circuit with $R = 12\\,\\Omega$, $L = 60\\text{ mH}$, and $C = 150\\,\\mu\\text{F}$ is connected across a $240\\text{ V}$, $60\\text{ Hz}$ supply. Find the supply current and power factor.",
      "choices": [
        "$5.71\\text{ A}$ at $0.286$ lagging",
        "$18.50\\text{ A}$ at $0.925$ leading",
        "$18.50\\text{ A}$ at $0.925$ lagging",
        "$20.00\\text{ A}$ at $1.000$ unity"
      ],
      "answerIndex": 2,
      "solution": "Compute each reactance at $60\\text{ Hz}$: $$X_L = 2\\pi(60)(0.06) = 22.62\\,\\Omega, \\quad X_C = \\frac{1}{2\\pi(60)(150\\times 10^{-6})} = 17.68\\,\\Omega$$ Subtract to get net reactance $X = X_L - X_C = +4.94\\,\\Omega$ (inductive, so **lagging**!): $$|\\mathbf{Z}| = \\sqrt{12^2 + 4.94^2} = 12.98\\,\\Omega, \\quad I = \\frac{240}{12.98} = 18.50\\text{ A}, \\quad \\text{PF} = \\frac{12}{12.98} = 0.925\\text{ lag}$$",
      "calculatorTip": "Store $X_L$ and $X_C$, then type `240 ÷ Abs(12 + (XL - XC)i)` in CMPLX mode.",
      "trap": "Choice A ($5.71\\text{ A}$) wrongly **adds** $X_L + X_C = 40.30\\,\\Omega$ instead of subtracting $X_L - X_C$; Choice B gets the right magnitude but flips lagging/leading!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC Series/Parallel Circuits"
      ]
    },
    {
      "id": "ee25-15",
      "number": 15,
      "subtopic": "Complex Power",
      "category": "Computation",
      "twistType": "Conjugate Sign Trap",
      "sourceTag": "Excel EE 03 — AC Circuits",
      "prompt": "The RMS voltage across an AC load is $\\mathbf{V} = 220\\angle 25^\\circ\\text{ V}$ and the RMS current entering it is $\\mathbf{I} = 10\\angle -35^\\circ\\text{ A}$. Find the real power $P$ and reactive power $Q$.",
      "choices": [
        "$P = 2{,}166.6\\text{ W},\\; Q = -382.0\\text{ VAR (leading)}$",
        "$P = 1{,}100.0\\text{ W},\\; Q = +1{,}905.3\\text{ VAR (lagging)}$",
        "$P = 1{,}905.3\\text{ W},\\; Q = +1{,}100.0\\text{ VAR (lagging)}$",
        "$P = 1{,}100.0\\text{ W},\\; Q = -1{,}905.3\\text{ VAR (leading)}$"
      ],
      "answerIndex": 1,
      "solution": "Complex power MUST use the **conjugate** of current ($\\mathbf{I}^* = 10\\angle +35^\\circ\\text{ A}$): $$\\mathbf{S} = \\mathbf{V}\\mathbf{I}^* = (220\\angle 25^\\circ)(10\\angle +35^\\circ) = 2{,}200\\angle 60^\\circ\\text{ VA}$$ Converting to rectangular form: $$P = 2{,}200\\cos 60^\\circ = 1{,}100.0\\text{ W}, \\quad Q = +2{,}200\\sin 60^\\circ = +1{,}905.3\\text{ VAR (lagging)}$$",
      "calculatorTip": "Phase difference is $\\theta = \\theta_V - \\theta_I = 25^\\circ - (-35^\\circ) = +60^\\circ$; multiply $2{,}200$ by $\\cos 60^\\circ$ and $\\sin 60^\\circ$.",
      "trap": "Choice A ($2{,}166.6\\text{ W}$) forgets to conjugate $\\mathbf{I}$ and adds $25^\\circ + (-35^\\circ) = -10^\\circ$! Choice C swaps $\\cos 60^\\circ$ and $\\sin 60^\\circ$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Complex Power"
      ]
    },
    {
      "id": "ee25-16",
      "number": 16,
      "subtopic": "Power Factor Correction",
      "category": "Computation",
      "twistType": "Capacitor Sizing Formula",
      "sourceTag": "Excel EE 03 — AC Circuits",
      "prompt": "A single-phase $20\\text{ kW}$ load operates at $230\\text{ V}$, $60\\text{ Hz}$ with a lagging power factor of $0.75$. What parallel capacitor (in $\\text{kVAR}$ and $\\mu\\text{F}$) is required to raise the overall power factor to $0.95$ lagging?",
      "choices": [
        "$11.06\\text{ kVAR},\\; 554.8\\,\\mu\\text{F}$",
        "$17.64\\text{ kVAR},\\; 884.7\\,\\mu\\text{F}$",
        "$6.57\\text{ kVAR},\\; 329.7\\,\\mu\\text{F}$",
        "$11.06\\text{ kVAR},\\; 277.4\\,\\mu\\text{F}$"
      ],
      "answerIndex": 0,
      "solution": "Find old and new phase angles: $\\theta_1 = \\cos^{-1}(0.75) = 41.41^\\circ$ ($\\tan\\theta_1 = 0.8819$) and $\\theta_2 = \\cos^{-1}(0.95) = 18.19^\\circ$ ($\\tan\\theta_2 = 0.3287$). Required capacitive VARs: $$Q_C = P(\\tan\\theta_1 - \\tan\\theta_2) = 20(0.8819 - 0.3287) = 11.06\\text{ kVAR}$$ Capacitance at $230\\text{ V}$, $60\\text{ Hz}$: $$C = \\frac{Q_C}{2\\pi f V^2} = \\frac{11{,}064.6}{2\\pi(60)(230^2)} = 554.8\\,\\mu\\text{F}$$",
      "calculatorTip": "Type `20 × (tan(cos⁻¹(0.75)) - tan(cos⁻¹(0.95))) = 11.0646` kVAR, then `× 1000 ÷ (2π × 60 × 230²)`.",
      "trap": "Choice B ($17.64\\text{ kVAR}$) corrects all the way to **unity** PF ($1.00$) instead of $0.95$; Choice C ($6.57\\text{ kVAR}$) only computes the remaining $Q_2$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Power Factor Correction"
      ]
    },
    {
      "id": "ee25-17",
      "number": 17,
      "subtopic": "Power Factor Correction",
      "category": "Computation",
      "twistType": "Combining Multi-PF Plant Loads",
      "sourceTag": "Excel EE 03 — AC Circuits 1",
      "prompt": "A workshop feeds three parallel loads from one feeder: $10\\text{ kW}$ incandescent lighting (unity PF), a $25\\text{ kW}$ induction motor at $0.80$ lagging PF, and an $8\\text{ kVAR}$ capacitor bank (negligible watts). Find the total apparent power and overall power factor.",
      "choices": [
        "$43.00\\text{ kVA}$ at $0.814$ lagging",
        "$36.61\\text{ kVA}$ at $0.956$ leading",
        "$44.36\\text{ kVA}$ at $0.789$ lagging",
        "$36.61\\text{ kVA}$ at $0.956$ lagging"
      ],
      "answerIndex": 3,
      "solution": "Sum real powers $P$ and signed reactive powers $Q$ separately (Boucherot's method): $$P_T = 10 + 25 + 0 = 35\\text{ kW}$$ Motor $Q = 25\\tan(\\cos^{-1}0.80) = 25(0.75) = +18.75\\text{ kVAR}$. Subtract capacitor VARs: $$Q_T = 0 + 18.75 - 8 = +10.75\\text{ kVAR (still lagging!)}$$ Recombine: $$S_T = \\sqrt{35^2 + 10.75^2} = 36.61\\text{ kVA}, \\quad \\text{PF}_T = \\frac{35}{36.61} = 0.956\\text{ lagging}$$",
      "calculatorTip": "Press `Pol(35, 10.75)` to read $S_T = 36.61$ directly, then `35 ÷ Ans = 0.956`.",
      "trap": "Choice C ($44.36\\text{ kVA}$) **adds** $+8\\text{ kVAR}$ instead of subtracting capacitive VARs; Choice A ($43\\text{ kVA}$) adds kW and kVAR arithmetically!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Power Factor Correction"
      ]
    },
    {
      "id": "ee25-18",
      "number": 18,
      "subtopic": "AC Circuits Concept",
      "category": "Concept/Twist",
      "twistType": "Parameter Sensitivity",
      "sourceTag": "Excel EE 03 — AC Circuits 1",
      "prompt": "In a series $RC$ AC circuit, if resistance $R$ is **increased** while capacitive reactance $X_C$ stays constant, what happens to the phase angle magnitude $|\\theta|$ and the power factor?",
      "choices": [
        "$|\\theta|$ increases and power factor decreases",
        "$|\\theta|$ decreases and power factor increases",
        "$|\\theta|$ decreases and power factor decreases",
        "Both $|\\theta|$ and power factor remain unchanged"
      ],
      "answerIndex": 1,
      "solution": "For a series $RC$ circuit, $\\tan|\\theta| = X_C / R$ and $\\text{PF} = \\cos\\theta = R / \\sqrt{R^2 + X_C^2}$. Raising $R$ makes the circuit behave **more like a pure resistor**, shrinking $X_C / R$ so **$|\\theta|$ decreases** toward $0^\\circ$ and **power factor increases** toward $1.0$!",
      "calculatorTip": "Sanity-test with numbers: if $X_C = 10\\,\\Omega$, raising $R$ from $10\\,\\Omega$ ($45^\\circ$, PF $= 0.707$) to $100\\,\\Omega$ ($5.7^\\circ$, PF $= 0.995$) shrinks $|\\theta|$ and boosts PF!",
      "trap": "Students often think 'more $R$ means bigger impedance angle'—wrong! $R$ sits in the **denominator** of $\\tan\\theta = X / R$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC Circuits Concept"
      ]
    },
    {
      "id": "ee25-19",
      "number": 19,
      "subtopic": "First-Order Transients",
      "category": "Computation",
      "twistType": "Time-to-Target Solving",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "A DC motor shunt field winding ($R = 8\\,\\Omega$, $L = 4\\text{ H}$) is suddenly switched onto a $160\\text{ V}$ DC supply. How long does it take the field current to rise from $0$ to $15\\text{ A}$?",
      "choices": [
        "$0.500\\text{ s}$",
        "$0.693\\text{ s}$",
        "$1.386\\text{ s}$",
        "$2.500\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "Find time constant $\\tau = L/R = 4/8 = 0.5\\text{ s}$ and steady-state current $I_\\infty = V/R = 160/8 = 20\\text{ A}$. Using $i(t) = I_\\infty(1 - e^{-t/\\tau})$: $$15 = 20(1 - e^{-t/0.5}) \\implies e^{-t/0.5} = 1 - 0.75 = 0.25$$ Take natural logs: $$t = -0.5\\ln(0.25) = 0.5\\ln(4) = 0.693\\text{ s}$$",
      "calculatorTip": "Press `0.5 × ln(20 ÷ (20 - 15)) = 0.6931` s.",
      "trap": "Choice A ($0.500\\text{ s} = 1\\tau$) reaches only $63.2\\%$ ($12.64\\text{ A}$), not $75\\%$ ($15\\text{ A}$)! Choice D ($2.5\\text{ s} = 5\\tau$) is full steady state.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "First-Order Transients"
      ]
    },
    {
      "id": "ee25-20",
      "number": 20,
      "subtopic": "First-Order Transients",
      "category": "Computation",
      "twistType": "Post-Switch Thevenin Resistance",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "A $200\\,\\mu\\text{F}$ capacitor charged to $100\\text{ V}$ is switched at $t = 0$ across **two parallel $2\\text{ k}\\Omega$ resistors**. What is the capacitor voltage at $t = 0.4\\text{ s}$?",
      "choices": [
        "$13.53\\text{ V}$",
        "$36.79\\text{ V}$",
        "$63.21\\text{ V}$",
        "$86.47\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "First find the post-switch Thevenin resistance seen by the capacitor: $R_{\\text{th}} = 2\\text{ k}\\Omega \\parallel 2\\text{ k}\\Omega = 1\\text{ k}\\Omega = 1{,}000\\,\\Omega$. Compute time constant: $$\\tau = R_{\\text{th}} C = (1{,}000)(200\\times 10^{-6}) = 0.20\\text{ s}$$ For pure discharge ($v(\\infty) = 0$): $$v_C(0.4) = 100\\,e^{-0.4/0.2} = 100\\,e^{-2} = 13.53\\text{ V}$$",
      "calculatorTip": "Press `100 × e^(-0.4 ÷ 0.2) = 13.53`.",
      "trap": "Choice B ($36.79\\text{ V} = 100 e^{-1}$) uses $R = 2\\text{ k}\\Omega$ instead of the parallel combination $1\\text{ k}\\Omega$; Choice D ($86.47\\text{ V}$) uses the charging curve $1 - e^{-2}$ instead of discharging $e^{-2}$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "First-Order Transients"
      ]
    },
    {
      "id": "ee25-21",
      "number": 21,
      "subtopic": "Second-Order Transients",
      "category": "Computation",
      "twistType": "Critical Damping Formula",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "A series RLC circuit contains $L = 0.25\\text{ H}$ and $C = 100\\,\\mu\\text{F}$. What exact resistance $R$ produces a **critically damped** double-energy transient (fastest decay with zero ringing)?",
      "choices": [
        "$25\\,\\Omega$",
        "$50\\,\\Omega$",
        "$100\\,\\Omega$",
        "$200\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "For a series RLC circuit, critical damping occurs when $\\alpha = \\omega_0$, i.e. $\\frac{R}{2L} = \\frac{1}{\\sqrt{LC}}$: $$R_{\\text{crit}} = 2\\sqrt{\\frac{L}{C}} = 2\\sqrt{\\frac{0.25}{100\\times 10^{-6}}} = 2\\sqrt{2{,}500} = 2(50) = 100\\,\\Omega$$",
      "calculatorTip": "Press `2 × √(0.25 ÷ 100E-6) = 100`.",
      "trap": "Choice A ($25\\,\\Omega = \\frac{1}{2}\\sqrt{L/C}$) uses the **parallel** RLC critical resistance formula instead of the **series** formula $2\\sqrt{L/C}$; Choice B ($50\\,\\Omega$) drops the factor of $2$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Second-Order Transients"
      ]
    },
    {
      "id": "ee25-22",
      "number": 22,
      "subtopic": "Series Resonance",
      "category": "Computation",
      "twistType": "Resonant Voltage Magnification",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "A series RLC circuit with $R = 4\\,\\Omega$, $L = 16\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$ is driven by a $20\\text{ V}_{\\text{rms}}$ variable-frequency source at its exact resonant frequency $f_0$. Find $f_0$, bandwidth $BW$, and the voltage across the capacitor $V_C$.",
      "choices": [
        "$f_0 = 397.9\\text{ Hz},\\; BW = 39.8\\text{ Hz},\\; V_C = 20.0\\text{ V}$",
        "$f_0 = 397.9\\text{ Hz},\\; BW = 39.8\\text{ Hz},\\; V_C = 200.0\\text{ V}$",
        "$f_0 = 397.9\\text{ Hz},\\; BW = 4.0\\text{ Hz},\\; V_C = 200.0\\text{ V}$",
        "$f_0 = 2{,}500\\text{ Hz},\\; BW = 250\\text{ Hz},\\; V_C = 200.0\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Resonant frequency is: $$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{(16\\times 10^{-3})(10\\times 10^{-6})}} = 397.9\\text{ Hz}$$ Quality factor is $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{4}\\sqrt{1{,}600} = 10.0$, giving bandwidth $BW = f_0 / Q = 397.9 / 10.0 = 39.8\\text{ Hz}$ and magnified capacitor voltage: $$V_C = Q V_s = 10.0 \\times 20 = 200.0\\text{ V}$$",
      "calculatorTip": "Notice $Q = \\frac{1}{4}\\sqrt{16\\times 10^{-3}/10^{-5}} = 10$ skips computing $\\omega_0$ twice! Then $V_C = 10 \\times 20 = 200\\text{ V}$.",
      "trap": "Choice A ($20\\text{ V}$) forgets series **voltage magnification** ($V_L = V_C = Q V_s$); Choice D ($2{,}500$) reports angular $\\omega_0$ in rad/s instead of $f_0 = \\omega_0/(2\\pi)$ in Hz!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Series Resonance"
      ]
    },
    {
      "id": "ee25-23",
      "number": 23,
      "subtopic": "Parallel Resonance",
      "category": "Computation",
      "twistType": "Practical Tank Impedance & $f_r$",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "A real coil ($R = 8\\,\\Omega$, $L = 20\\text{ mH}$) is wired in parallel with a $50\\,\\mu\\text{F}$ capacitor. Find the tank circuit's resonant frequency $f_r$ and dynamic impedance $Z_{\\text{tank}}$ at resonance.",
      "choices": [
        "$f_r = 159.2\\text{ Hz},\\; Z_{\\text{tank}} = 50.0\\,\\Omega$",
        "$f_r = 145.9\\text{ Hz},\\; Z_{\\text{tank}} = 8.0\\,\\Omega$",
        "$f_r = 145.9\\text{ Hz},\\; Z_{\\text{tank}} = 50.0\\,\\Omega$",
        "$f_r = 159.2\\text{ Hz},\\; Z_{\\text{tank}} = 8.0\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "For a practical parallel tank ($R + j\\omega L \\parallel C$), coil resistance pulls $f_r$ slightly below $1/(2\\pi\\sqrt{LC})$: $$f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}} = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{(0.02)(50\\times 10^{-6})} - \\left(\\frac{8}{0.02}\\right)^2} = \\frac{1}{2\\pi}\\sqrt{10^6 - 160{,}000} = 145.9\\text{ Hz}$$ Dynamic (purely resistive) tank impedance at resonance is: $$Z_{\\text{tank}} = \\frac{L}{RC} = \\frac{0.02}{8 \\times 50\\times 10^{-6}} = 50.0\\,\\Omega$$",
      "calculatorTip": "Press `0.02 ÷ (8 × 50E-6) = 50` for $Z_{\\text{tank}}$, and `√(1E6 - 400²) ÷ (2π) = 145.9` Hz.",
      "trap": "Choice A ($159.2\\text{ Hz}$) uses the lossless formula $1/(2\\pi\\sqrt{LC})$ and ignores the $R^2/L^2$ shift; Choice B ($8\\,\\Omega$) confuses parallel tank impedance with series resonance ($Z = R$)!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Parallel Resonance"
      ]
    },
    {
      "id": "ee25-24",
      "number": 24,
      "subtopic": "Resonance Concept",
      "category": "Concept/Twist",
      "twistType": "Series vs. Parallel Look-Alikes",
      "sourceTag": "Excel EE 04 — Transient & Resonance",
      "prompt": "Which statement accurately contrasts a **series RLC circuit** at resonance with a **parallel RLC circuit** at resonance (and their half-power points)?",
      "choices": [
        "Series resonance gives maximum impedance and acts as a current magnifier; at half-power frequencies, current is $50\\%$ of peak.",
        "Parallel resonance gives minimum impedance and maximum supply current while drawing zero circulating current in $L$ and $C$.",
        "Both series and parallel resonance yield $0.707$ power factor at $f_0$, and half-power frequencies are always strictly $f_0 \\pm R/L$.",
        "Series resonance gives minimum impedance (acceptor) and magnifies voltage; parallel resonance gives maximum impedance (rejector); at half-power frequencies, current is $70.7\\%$ of peak."
      ],
      "answerIndex": 3,
      "solution": "At **series resonance**, $X_L$ and $X_C$ cancel to give **minimum impedance** ($Z = R$, maximum current = **acceptor**) and **voltage magnification** ($V_L = V_C = Q V_s$). At **parallel resonance**, reactive currents cancel in the supply line to give **maximum impedance** (minimum line current = **rejector**) and circulating **current magnification**. At $-3\\text{ dB}$ half-power points, power drops to $50\\%$ so current is $1/\\sqrt{2} = \\mathbf{70.7\\%}$ of peak!",
      "calculatorTip": "Memory check: $P = I^2 R \\implies 0.5 P_{\\max}$ corresponds to $I = \\sqrt{0.5} I_{\\max} = 0.707 I_{\\max}$ (and $\\text{PF} = 0.707$ at $f_1, f_2$, while $\\text{PF} = 1.0$ at $f_0$!).",
      "trap": "Choice A mistakes **50% power** for 50% current and flips series vs. parallel behavior!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Resonance Concept"
      ]
    },
    {
      "id": "ee25-25",
      "number": 25,
      "subtopic": "Balanced 3-Phase Loads",
      "category": "Computation",
      "twistType": "Delta Line vs. Phase Current",
      "sourceTag": "Excel EE 05 — Polyphase Circuits",
      "prompt": "Three identical impedances $\\mathbf{Z}_\\Delta = 24 + j18\\,\\Omega$ are connected in **Delta** across a balanced $480\\text{ V}$, 3-phase supply. Find the line current $I_L$ and total 3-phase real power $P_{3\\phi}$.",
      "choices": [
        "$I_L = 16.00\\text{ A},\\; P_{3\\phi} = 10.64\\text{ kW}$",
        "$I_L = 9.24\\text{ A},\\; P_{3\\phi} = 6.14\\text{ kW}$",
        "$I_L = 27.71\\text{ A},\\; P_{3\\phi} = 23.04\\text{ kW}$",
        "$I_L = 27.71\\text{ A},\\; P_{3\\phi} = 18.43\\text{ kW}$"
      ],
      "answerIndex": 3,
      "solution": "In a **Delta** load, each leg sits directly across line voltage ($V_\\phi = V_L = 480\\text{ V}$). Impedance magnitude is $|\\mathbf{Z}_\\Delta| = \\sqrt{24^2 + 18^2} = 30\\,\\Omega$ (with $\\cos\\theta = 24/30 = 0.80$). Thus: $$I_\\phi = \\frac{480}{30} = 16.0\\text{ A}, \\quad I_L = \\sqrt{3}\\,I_\\phi = \\sqrt{3}(16) = 27.71\\text{ A}$$ Total 3-phase real power is: $$P_{3\\phi} = 3 I_\\phi^2 R = 3(16^2)(24) = 18{,}432\\text{ W} = 18.43\\text{ kW}$$",
      "calculatorTip": "Cross-check with line values: $\\sqrt{3}(480)(27.71)(0.80) = 18{,}430\\text{ W} = 18.43\\text{ kW}$!",
      "trap": "Choice C ($23.04\\text{ kW}$) computes total **apparent** power $S_{3\\phi} = \\sqrt{3} V_L I_L$ (forgetting $\\cos\\theta = 0.80$); Choice B ($6.14\\text{ kW}$) treats the load as **Wye** instead of Delta!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Balanced 3-Phase Loads"
      ]
    },
    {
      "id": "ee25-26",
      "number": 26,
      "subtopic": "Balanced 3-Phase Loads",
      "category": "Computation",
      "twistType": "Wye-to-Delta Reconnection Factor",
      "sourceTag": "Excel EE 05 — Polyphase Circuits 2",
      "prompt": "Three identical $30\\,\\Omega$ heating elements are connected in **Wye** across a $300\\text{ V}$, 3-phase line, then reconnected in **Delta** across the same $300\\text{ V}$ line. What are the total powers drawn in Wye ($P_Y$) and in Delta ($P_\\Delta$)?",
      "choices": [
        "$P_Y = 3.0\\text{ kW},\\; P_\\Delta = 9.0\\text{ kW}$",
        "$P_Y = 3.0\\text{ kW},\\; P_\\Delta = 5.2\\text{ kW}$",
        "$P_Y = 9.0\\text{ kW},\\; P_\\Delta = 3.0\\text{ kW}$",
        "$P_Y = 1.0\\text{ kW},\\; P_\\Delta = 3.0\\text{ kW}$"
      ],
      "answerIndex": 0,
      "solution": "In **Wye**, each resistor sees $V_\\phi = V_L / \\sqrt{3}$, so total power is: $$P_Y = 3\\frac{(V_L/\\sqrt{3})^2}{R} = \\frac{V_L^2}{R} = \\frac{300^2}{30} = 3{,}000\\text{ W} = 3.0\\text{ kW}$$ Reconnecting the exact same three resistors in **Delta** puts full $V_L = 300\\text{ V}$ across each resistor, **tripling** total power: $$P_\\Delta = 3\\frac{V_L^2}{R} = 3 P_Y = 9.0\\text{ kW}$$",
      "calculatorTip": "Memorize the clean identity: for three equal resistors $R$, **$P_Y = V_L^2 / R$** and **$P_\\Delta = 3 V_L^2 / R = 3 P_Y$**!",
      "trap": "Choice B ($5.2\\text{ kW}$) multiplies by $\\sqrt{3}$ instead of $3$—since $P \\propto V^2$, multiplying voltage by $\\sqrt{3}$ multiplies power by $(\\sqrt{3})^2 = 3$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Balanced 3-Phase Loads"
      ]
    },
    {
      "id": "ee25-27",
      "number": 27,
      "subtopic": "Unbalanced 3-Phase Loads",
      "category": "Computation",
      "twistType": "Phasor Neutral Current Sum",
      "sourceTag": "Excel EE 05 — Polyphase Circuits 1",
      "prompt": "A 4-wire, $208\\text{ V}$ ($120\\text{ V}$ phase, $ABC$ sequence) Wye feeder supplies three purely resistive unbalanced loads: $R_A = 10\\,\\Omega$, $R_B = 12\\,\\Omega$, and $R_C = 15\\,\\Omega$. What is the magnitude of the neutral current $I_N$?",
      "choices": [
        "$0.00\\text{ A}$",
        "$3.46\\text{ A}$",
        "$6.00\\text{ A}$",
        "$30.00\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Compute each phase current phasor ($V_\\phi = 120\\text{ V}$): $$\\mathbf{I}_A = 12\\angle 0^\\circ\\text{ A}, \\quad \\mathbf{I}_B = 10\\angle -120^\\circ\\text{ A}, \\quad \\mathbf{I}_C = 8\\angle +120^\\circ\\text{ A}$$ Sum rectangular components: $\\sum I_x = 12 - 10(0.5) - 8(0.5) = +3\\text{ A}$, and $\\sum I_y = 0 - 10(\\frac{\\sqrt{3}}{2}) + 8(\\frac{\\sqrt{3}}{2}) = -\\sqrt{3}\\text{ A}$. Therefore: $$|\\mathbf{I}_N| = \\sqrt{3^2 + (-\\sqrt{3})^2} = \\sqrt{9 + 3} = \\sqrt{12} = 3.46\\text{ A}$$",
      "calculatorTip": "In CMPLX mode, type `Abs(12∠0 + 10∠-120 + 8∠120) = 3.464` A!",
      "trap": "Choice D ($30\\text{ A} = 12 + 10 + 8$) adds magnitudes without their $120^\\circ$ angles; Choice A ($0\\text{ A}$) only holds when all three phases are perfectly **balanced**!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Unbalanced 3-Phase Loads"
      ]
    },
    {
      "id": "ee25-28",
      "number": 28,
      "subtopic": "Two-Wattmeter Method",
      "category": "Computation",
      "twistType": "Reversed Wattmeter Sign Trap",
      "sourceTag": "Excel EE 05 — Polyphase Circuits",
      "prompt": "In a Two-Wattmeter test on a balanced 3-phase induction motor, Wattmeter 1 reads $14\\text{ kW}$, while Wattmeter 2 kicked backward and read $2\\text{ kW}$ **after its potential coil leads were reversed**. Find the total real power $P$ and load power factor.",
      "choices": [
        "$P = 16\\text{ kW},\\; \\text{PF} = 0.615$",
        "$P = 12\\text{ kW},\\; \\text{PF} = 0.500$",
        "$P = 12\\text{ kW},\\; \\text{PF} = 0.397$",
        "$P = 16\\text{ kW},\\; \\text{PF} = 0.397$"
      ],
      "answerIndex": 2,
      "solution": "Reversing Wattmeter 2's leads means its true algebraic reading is **$W_2 = -2\\text{ kW}$**! Total real power is: $$P = W_1 + W_2 = 14 + (-2) = 12\\text{ kW}$$ Now find phase angle $\\theta$: $$\\tan\\theta = \\sqrt{3}\\,\\frac{W_1 - W_2}{W_1 + W_2} = \\sqrt{3}\\,\\frac{14 - (-2)}{14 + (-2)} = \\sqrt{3}\\left(\\frac{16}{12}\\right) = 2.3094$$ Thus $\\theta = \\tan^{-1}(2.3094) = 66.59^\\circ$ and $\\text{PF} = \\cos 66.59^\\circ = 0.397$ (notice $\\text{PF} < 0.50$ whenever one meter is negative!).",
      "calculatorTip": "Press `cos(tan⁻¹(√3 × (14 - (-2)) ÷ (14 + (-2)))) = 0.397`.",
      "trap": "Choice A ($16\\text{ kW}, 0.615$) plugs in $W_2 = +2\\text{ kW}$ instead of $-2\\text{ kW}$—forgetting that a reversed meter ALWAYS means a **negative** reading and **$\\text{PF} < 0.50$**!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Two-Wattmeter Method"
      ]
    },
    {
      "id": "ee25-29",
      "number": 29,
      "subtopic": "Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Zero-Wattmeter Checkpoint",
      "sourceTag": "Excel EE 05 — Polyphase Circuits",
      "prompt": "During a Two-Wattmeter test on a balanced 3-phase 3-wire load, Wattmeter 1 reads $15\\text{ kW}$ and Wattmeter 2 reads **exact zero ($0\\text{ kW}$)**. What are the total 3-phase power and load power factor?",
      "choices": [
        "$P = 15\\text{ kW},\\; \\text{PF} = 0.00$",
        "$P = 30\\text{ kW},\\; \\text{PF} = 0.50$",
        "$P = 15\\text{ kW},\\; \\text{PF} = 0.866$",
        "$P = 15\\text{ kW},\\; \\text{PF} = 0.50$"
      ],
      "answerIndex": 3,
      "solution": "Total power is always $P = W_1 + W_2 = 15 + 0 = 15\\text{ kW}$. For the power factor angle: $$\\tan\\theta = \\sqrt{3}\\,\\frac{15 - 0}{15 + 0} = \\sqrt{3} \\implies \\theta = 60^\\circ \\implies \\text{PF} = \\cos 60^\\circ = 0.50$$",
      "calculatorTip": "Instant exam anchor: one wattmeter $= 0 \\iff \\theta = 60^\\circ \\iff \\mathbf{PF = 0.50}$!",
      "trap": "Choice A ($\\text{PF} = 0$) mistakes one zero wattmeter for zero power factor—at $\\text{PF} = 0$, the two meters read **equal and opposite** ($W_1 = -W_2$), not zero!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Two-Wattmeter Method"
      ]
    },
    {
      "id": "ee25-30",
      "number": 30,
      "subtopic": "Unbalanced & Phase Sequence",
      "category": "Concept/Twist",
      "twistType": "Open-Neutral & Lead-Swap Hazards",
      "sourceTag": "Excel EE 05 — Polyphase Circuits",
      "prompt": "What happens in an unbalanced 4-wire Wye distribution feeder if the **neutral conductor accidentally opens**, and how do you reverse the phase sequence of a 3-phase supply?",
      "choices": [
        "The lightly loaded phase suffers dangerous overvoltage; reverse sequence by swapping any two supply leads.",
        "The heavily loaded phase suffers dangerous overvoltage; reverse sequence by cycling all three leads ($A \\to B \\to C \\to A$).",
        "All three phase voltages stay locked at $V_L/\\sqrt{3}$; reverse sequence by swapping any two supply leads.",
        "All three phase voltages drop to zero; reverse sequence by opening the neutral wire."
      ],
      "answerIndex": 0,
      "solution": "When the neutral opens on an unbalanced Wye load, the floating neutral star point shifts toward the **heaviest** load (lowest impedance), shrinking its voltage while pushing the **lightly loaded** phase (highest impedance) dangerously close to full line-to-line voltage! Meanwhile, swapping **any two** supply wires reverses phase sequence ($ABC \\to ACB$), whereas cycling all three ($ABC \\to BCA$) keeps the exact same sequence.",
      "calculatorTip": "Think of two unequal resistors in series across $400\\text{ V}$: the **bigger** resistor (lighter load!) gets the **bigger** voltage drop!",
      "trap": "Choice B flips both facts: the **lightest** load burns out on an open neutral, and cycling all three leads ($A\\to B\\to C\\to A$) does NOT reverse phase sequence!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "Unbalanced & Phase Sequence"
      ]
    }
  ]
});
