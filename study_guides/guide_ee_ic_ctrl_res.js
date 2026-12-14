window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-ic-ctrl-res",
  "subject": "EE Professional Subjects",
  "code": "EE 11",
  "title": "Instrumentation, Feedback Control & Research Methods",
  "subtitle": "Meters, loading errors, bridges, and industrial transducers; closed-loop control, Routh-Hurwitz stability, PID tuning, and frequency response; plus engineering research design, sampling, validity, and statistical ethics.",
  "examTag": "PRC 2024-40 Topic H · EE Professional Core",
  "readMinutes": 36,
  "practiceHash": "#/EE%20Professional%20Subjects/Instrumentation%2C%20Feedback%20Control%20%26%20Research%20Methods",
  "intro": "PRC 2024-40 Topic H accounts for 10% of EE Professional Subjects and tests three practical engineering pillars: measuring physical quantities cleanly (Instrumentation), keeping automated systems accurate and stable (Feedback Control), and designing trustworthy engineering investigations (Research Methods). Every core formula, instrument contrast, and exam trap is laid out in plain English.",
  "sections": [
    {
      "id": "inst-fundamentals",
      "heading": "1. Measurement Quality, Errors & Meter Circuits",
      "lead": "Every measurement is an estimate. Knowing how meters scale errors, extend ranges, and disturb circuits separates clean lab data from bad readings.",
      "blocks": [
        {
          "type": "concept",
          "title": "Accuracy, Precision, Guaranteed Error & Limiting Error",
          "body": "As an everyday analogy (not a literal statistical proof), picture darts thrown at a bullseye: **accuracy** is how close your hits land to the true center, while **precision** is how tightly your hits cluster together. A miscalibrated meter can be very precise (repeating the same number) yet inaccurate. For analog meters rated as a percentage of **full scale (FS)**, the maximum absolute error stays fixed in volts or amps—so reading near the bottom of the scale makes your **percentage error** explode.",
          "formulas": [
            {
              "label": "Relative Error & Full-Scale Guaranteed Accuracy Error",
              "eq": "\\%\\,\\text{Error} = \\frac{M - T}{T} \\times 100\\%, \\quad \\Delta_{\\max} = \\pm (\\%\\,\\text{FS}) \\times \\text{FS}",
              "vars": [
                [
                  "$M, T$",
                  "measured reading and true (accepted) value in the same unit"
                ],
                [
                  "$\\Delta_{\\max}$",
                  "maximum guaranteed absolute error across the chosen meter range"
                ],
                [
                  "$\\text{FS}$",
                  "full-scale value of the selected meter range (e.g., $300\\text{ V}$)"
                ]
              ],
              "steps": [
                "Multiply the rated accuracy percentage by the **full-scale rating** ($\\text{FS}$), NOT by the measured reading, to get $\\Delta_{\\max}$.",
                "Divide $\\Delta_{\\max}$ by the actual reading $M$ and multiply by $100\\%$ to get the worst-case percentage error at that reading.",
                "When multiplying or dividing independent readings ($P = VI$ or $P = I^2 R$), add relative limiting errors weighted by exponents: $e_P = e_V + e_I$ or $e_P = 2e_I + e_R$."
              ],
              "variations": [
                "**Scale-selection rule:** Pick the lowest meter range that still safely exceeds the expected value so the needle sits in the **upper third** of the scale.",
                "**Three error sources:** **Gross errors** = human reading/recording blunders; **Systematic errors** = repeatable instrument/zero/loading bias (fixed by calibration); **Random errors** = unpredictable noise (reduced by averaging repeated trials).",
                "**Resolution vs. Precision:** **Resolution** is the smallest change an instrument can detect (1 LSB on a digital display); **Sensitivity** is output change per unit input change (slope)."
              ],
              "example": "A $0\\text{–}300\\text{ V}$ voltmeter rated at $\\pm 1.5\\%$ of full scale measures $75\\text{ V}$. Absolute bound is $\\Delta_{\\max} = 0.015 \\times 300 = \\pm 4.5\\text{ V}$. At $75\\text{ V}$, the percentage limiting error is $(4.5 / 75) \\times 100\\% = \\mathbf{\\pm 6.0\\%}$.",
              "trap": "Never multiply the full-scale accuracy spec by the reading ($75\\text{ V}$)! Because the mechanical error band stays $\\pm 4.5\\text{ V}$ everywhere on that range, reading at $1/4$ of full scale multiplies the percentage error by $4$.",
              "problem": "A $0\\text{–}300\\text{ V}$ analog voltmeter has a guaranteed accuracy of $\\pm 1.5\\%$ of **full scale**. What is the maximum absolute error and worst-case percentage error when measuring a $75\\text{ V}$ bus?",
              "answer": "**$\\pm 4.5\\text{ V}$** absolute error, or **$\\pm 6.0\\%$** of the $75\\text{ V}$ reading.",
              "walkthrough": "1. Compute the fixed full-scale error band: $\\Delta_{\\max} = 0.015 \\times 300\\text{ V} = \\pm 4.5\\text{ V}$.\n2. Express that band relative to the actual $75\\text{ V}$ reading: $\\frac{4.5}{75} \\times 100\\% = \\mathbf{\\pm 6.0\\%}$."
            },
            {
              "label": "Ammeter Shunt ($R_{\\text{sh}}$) & Voltmeter Multiplier ($R_s$)",
              "eq": "R_{\\text{sh}} = \\frac{R_m}{m - 1}, \\quad R_s = R_m(n - 1) = S\\,V_{\\text{FS}} - R_m",
              "vars": [
                [
                  "$R_m, I_{\\text{FS}}$",
                  "meter movement coil resistance ($\\Omega$) and full-scale deflection current (A)"
                ],
                [
                  "$m = I_{\\text{new}} / I_{\\text{FS}}$",
                  "current range multiplying factor for an ammeter shunt"
                ],
                [
                  "$n = V_{\\text{FS}} / V_m$",
                  "voltage range multiplying factor, where $V_m = I_{\\text{FS}} R_m$"
                ],
                [
                  "$S = 1 / I_{\\text{FS}}$",
                  "voltmeter sensitivity in $\\Omega/\\text{V}$ (higher $S$ means less loading)"
                ]
              ],
              "steps": [
                "For an **ammeter**, connect a low-resistance **shunt** in **parallel** so the bypass carries $I_{\\text{new}} - I_{\\text{FS}}$: compute $m = I_{\\text{new}}/I_{\\text{FS}}$ and $R_{\\text{sh}} = R_m / (m - 1)$.",
                "For a **voltmeter**, connect a high-resistance **multiplier** in **series** so total resistance is $R_{\\text{total}} = V_{\\text{FS}}/I_{\\text{FS}} = S\\,V_{\\text{FS}}$, then subtract $R_m$."
              ],
              "variations": [
                "**Ayrton (universal) shunt:** Uses a tapped resistor loop permanently across the meter so switching ranges never leaves the movement unprotected without a shunt.",
                "**Swamping resistor:** A high-stability Manganin resistor added in series with the copper PMMC coil to cancel copper's $+0.39\\%/^\\circ\\text{C}$ temperature resistance drift.",
                "**Sensitivity shortcut:** If $I_{\\text{FS}} = 50\\,\\mu\\text{A}$, sensitivity is immediately $S = 1 / (50 \\times 10^{-6}) = 20{,}000\\,\\Omega/\\text{V}$."
              ],
              "example": "A PMMC movement ($I_{\\text{FS}} = 1\\text{ mA}$, $R_m = 50\\,\\Omega$) converted to a $100\\text{ mA}$ ammeter has $m = 100$, so $R_{\\text{sh}} = 50 / 99 \\approx \\mathbf{0.505\\,\\Omega}$. Converted to a $50\\text{ V}$ voltmeter ($S = 1{,}000\\,\\Omega/\\text{V}$), $R_s = 1{,}000(50) - 50 = \\mathbf{49{,}950\\,\\Omega}$.",
              "trap": "Do not forget the `− 1` in $m - 1$ or forget to subtract $R_m$ from $S\\,V_{\\text{FS}}$! Also never confuse **shunt** (parallel, low $\\Omega$, ammeter) with **multiplier** (series, high $\\Omega$, voltmeter).",
              "problem": "A PMMC movement has $I_{\\text{FS}} = 1\\text{ mA}$ and internal coil resistance $R_m = 50\\,\\Omega$. Find (a) the shunt resistor $R_{\\text{sh}}$ needed for a $100\\text{ mA}$ ammeter and (b) the series multiplier $R_s$ needed for a $50\\text{ V}$ voltmeter.",
              "answer": "**$R_{\\text{sh}} = 0.505\\,\\Omega$** (in parallel) and **$R_s = 49{,}950\\,\\Omega$** (in series).",
              "walkthrough": "1. Ammeter shunt: $m = 100\\text{ mA} / 1\\text{ mA} = 100$, so $R_{\\text{sh}} = 50 / (100 - 1) = 50 / 99 \\approx \\mathbf{0.505\\,\\Omega}$.\n2. Voltmeter multiplier: $S = 1 / 0.001 = 1{,}000\\,\\Omega/\\text{V}$, total resistance $R_{\\text{tot}} = 1{,}000 \\times 50 = 50{,}000\\,\\Omega$, so $R_s = 50{,}000 - 50 = \\mathbf{49{,}950\\,\\Omega}$."
            },
            {
              "label": "Voltmeter Loading Effect (Why Meters Pull Down High-$R$ Nodes)",
              "eq": "R_v = S \\cdot V_{\\text{FS}}, \\quad V_{\\text{meas}} = V_{\\text{th}} \\frac{R_v}{R_{\\text{th}} + R_v}",
              "vars": [
                [
                  "$R_v$",
                  "total internal input resistance of the voltmeter on the selected range ($\\Omega$)"
                ],
                [
                  "$V_{\\text{th}}, R_{\\text{th}}$",
                  "Thevenin open-circuit voltage and resistance seen looking back into the test nodes"
                ],
                [
                  "$V_{\\text{meas}}$",
                  "actual voltage displayed while the meter is connected in parallel"
                ]
              ],
              "steps": [
                "Find the true unloaded voltage $V_{\\text{th}}$ and Thevenin resistance $R_{\\text{th}}$ across the two test terminals.",
                "Calculate voltmeter resistance on the chosen range: $R_v = S \\cdot V_{\\text{FS}}$ (or fixed $10\\text{ M}\\Omega$ for a standard DMM).",
                "Apply the voltage divider $V_{\\text{meas}} = V_{\\text{th}} \\cdot R_v / (R_{\\text{th}} + R_v)$—or parallel $R_v$ directly with the measured resistor."
              ],
              "variations": [
                "**Why switching to a higher range reduces loading error:** Doubling $V_{\\text{FS}}$ doubles $R_v = S\\,V_{\\text{FS}}$, drawing less current from the circuit—even though full-scale needle error gets larger! Balancing both is a classic exam judgment question.",
                "**When loading error is negligible:** Whenever $R_v \\ge 100\\,R_{\\text{th}}$, loading error stays below $1\\%$. That is why a $10\\text{ M}\\Omega$ digital multimeter beats a $1{,}000\\,\\Omega/\\text{V}$ analog meter on high-resistance electronic circuits.",
                "**Ammeter insertion error:** Inserting an ammeter of resistance $R_a$ in series lowers circuit current to $I_{\\text{meas}} = I_{\\text{true}} \\cdot R_{\\text{circuit}} / (R_{\\text{circuit}} + R_a)$."
              ],
              "example": "A $24\\text{ V}$ source feeds two equal $20\\text{ k}\\Omega$ series resistors ($V_{\\text{th}} = 12\\text{ V}$, $R_{\\text{th}} = 20\\text{ k}\\Omega \\parallel 20\\text{ k}\\Omega = 10\\text{ k}\\Omega$). A $2{,}000\\,\\Omega/\\text{V}$ meter on its $15\\text{ V}$ range has $R_v = 30\\text{ k}\\Omega$, so $V_{\\text{meas}} = 12 \\times 30 / (10 + 30) = \\mathbf{9.0\\text{ V}}$ (a $-25\\%$ loading error).",
              "trap": "Loading error ALWAYS makes a voltmeter read **LOWER** than the true unloaded voltage (and an ammeter read lower than true current) because the meter draws extra shunt current or inserts extra series resistance.",
              "problem": "Two $20\\text{ k}\\Omega$ resistors divide a $24\\text{ V}$ DC supply equally ($12\\text{ V}$ true). If you measure the lower resistor with a $2{,}000\\,\\Omega/\\text{V}$ analog voltmeter set to its $15\\text{ V}$ range, what voltage does it display?",
              "answer": "**$9.0\\text{ V}$** (a **$-25\\%$** loading error below the true $12\\text{ V}$).",
              "walkthrough": "1. Compute meter resistance on the $15\\text{ V}$ range: $R_v = 2{,}000 \\times 15 = 30\\text{ k}\\Omega$.\n2. Parallel $R_v$ with the lower $20\\text{ k}\\Omega$ resistor: $R_{\\text{eq}} = (20 \\times 30)/(20 + 30) = 12\\text{ k}\\Omega$.\n3. Apply voltage division: $V_{\\text{meas}} = 24 \\times \\frac{12}{20 + 12} = \\mathbf{9.0\\text{ V}}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Analog & Digital Meter Mechanisms (Board Exam Tiebreaker)",
          "headers": [
            "Instrument",
            "AC / DC & Quantity",
            "Scale & Key Principle"
          ],
          "rows": [
            [
              "**PMMC (D'Arsonval)**",
              "DC **average** only",
              "**Linear (uniform)** scale ($\\theta \\propto I$); eddy-current aluminum former damping; reads **zero** on pure symmetric AC."
            ],
            [
              "**Moving-Iron (MI)**",
              "AC & DC **true RMS**",
              "**Square-law (cramped at zero)** scale ($\\theta \\propto I^2$); air-friction damping; rugged, inexpensive panel meter."
            ],
            [
              "**Electrodynamometer**",
              "AC & DC **true RMS**",
              "Transfer standard; **linear** as a wattmeter ($P = VI\\cos\\phi$), **square-law** as voltmeter/ammeter; no iron core hysteresis."
            ],
            [
              "**Rectifier-Type**",
              "AC **average-responding**",
              "PMMC behind diode bridge, scaled by sine form factor **$1.11$**; reads accurately ONLY on pure sine waves!"
            ],
            [
              "**Thermocouple**",
              "DC to **RF true RMS**",
              "Heater wire warms thermocouple junction ($E \\propto I_{\\text{rms}}^2$); immune to skin-effect/frequency errors up to MHz."
            ],
            [
              "**Electrostatic**",
              "High-voltage AC/DC",
              "Force between charged plates ($F \\propto V^2$); draws **virtually zero DC current** (no loading on high-$Z$ sources)."
            ],
            [
              "**DMM (Dual-Slope ADC)**",
              "AC/DC digital",
              "Constant **$10\\text{ M}\\Omega$** input impedance across ranges; integrates over $1/60\\text{ s}$ to reject power-line hum. A $3\\frac{1}{2}$-digit meter counts `0` to `1999`."
            ]
          ],
          "note": "A **true-RMS** meter reads correctly on square, triangle, and harmonic-rich waveforms. An **average-responding** rectifier meter multiplies $|v|_{\\text{avg}}$ by $1.11$, so it gives the wrong reading on distorted VFD waveforms.",
          "problem": "A pure $60\\text{ Hz}$ sinusoidal AC current is fed directly into (a) a **PMMC** ammeter and (b) a **Moving-Iron** ammeter. What does each meter indicate, and which meter mechanism measures **RF current** cleanly?",
          "answer": "**PMMC reads zero** (average of pure AC is zero); **Moving-Iron reads true RMS**; a **Thermocouple meter** measures high-frequency RF current.",
          "walkthrough": "PMMC torque reverses every half-cycle, so mechanical inertia averages pure $60\\text{ Hz}$ AC to **zero**. Moving-iron torque is proportional to $i^2 \\ge 0$, so deflection tracks **true RMS** on both DC and power-frequency AC. At radio frequencies (RF), coil reactance spoils moving-iron meters, so a **thermocouple** heater-junction instrument is used."
        }
      ]
    },
    {
      "id": "bridges-transducers",
      "heading": "2. Precision Bridges, ADCs, Oscilloscopes & Transducers",
      "lead": "Null bridges eliminate meter loading and source drift, while industrial sensors turn temperature, motion, and force into clean electrical signals.",
      "blocks": [
        {
          "type": "concept",
          "title": "DC & AC Null Bridges, Strain Gauges & Digital Acquisition",
          "body": "A **null bridge** adjusts known standard elements until the center detector reads **zero**. At balance, zero current flows through the detector—so battery voltage drift and detector nonlinearity cancel out completely.",
          "formulas": [
            {
              "label": "Wheatstone (DC) & General AC Bridge Balance",
              "eq": "R_x = R_3\\frac{R_2}{R_1}, \\quad \\mathbf{Z}_1\\mathbf{Z}_4 = \\mathbf{Z}_2\\mathbf{Z}_3 \\iff |Z_1||Z_4|=|Z_2||Z_3| \\;\\&\\; \\theta_1+\\theta_4 = \\theta_2+\\theta_3",
              "vars": [
                [
                  "$R_x$ or $\\mathbf{Z}_x$",
                  "unknown resistance or complex impedance in one bridge arm"
                ],
                [
                  "$R_1, R_2, R_3$",
                  "known ratio arms and calibrated standard arm"
                ],
                [
                  "$\\theta_1, \\theta_2, \\theta_3, \\theta_4$",
                  "phase angles of the four bridge arm impedances (opposite products must match)"
                ]
              ],
              "steps": [
                "Write the cross-product of **opposite** arms: $\\mathbf{Z}_1\\mathbf{Z}_4 = \\mathbf{Z}_2\\mathbf{Z}_3$.",
                "Separate real and imaginary parts (two independent equations give BOTH unknown $L_x$ or $C_x$ AND its series/parallel loss resistance $R_x$!).",
                "Match bridge type to component: **Wheatstone** ($1\\,\\Omega\\text{–}1\\text{ M}\\Omega$), **Kelvin double** ($<1\\,\\Omega$, cancels lead/contact $R$), **Megger** ($>1\\text{ M}\\Omega$ insulation), **Maxwell-Wien** (medium-$Q$ coil, $1 < Q < 10$), **Hay** (high-$Q$ coil, $Q > 10$), **Schering** (capacitance & $\\tan\\delta$), **Wien** (frequency)."
              ],
              "variations": [
                "**Maxwell-Wien shortcut:** With $R_1 \\parallel C_1$ opposite the unknown series $R_x + j\\omega L_x$, balance gives $L_x = R_2 R_3 C_1$ and $R_x = R_2 R_3 / R_1$—completely **independent of frequency**!",
                "**Why Hay beats Maxwell for high-$Q$ coils:** Maxwell requires an impractically huge $R_1$ when $Q > 10$; Hay puts $R_1$ in series with $C_1$ so $R_1$ stays small.",
                "**Bridge failure check:** If $\\theta_1 + \\theta_4$ can never equal $\\theta_2 + \\theta_3$ (for example, placing an inductor and capacitor in adjacent arms with pure resistors opposite), the AC bridge can NEVER balance."
              ],
              "example": "In a balanced Maxwell-Wien bridge with $R_2 = 10\\text{ k}\\Omega$, $R_3 = 5\\text{ k}\\Omega$, $C_1 = 0.02\\,\\mu\\text{F}$, and $R_1 = 25\\text{ k}\\Omega$: $L_x = (10\\times 10^3)(5\\times 10^3)(0.02\\times 10^{-6}) = \\mathbf{1.0\\text{ H}}$ and $R_x = (10\\times 10^3)(5\\times 10^3)/(25\\times 10^3) = \\mathbf{2.0\\text{ k}\\Omega}$.",
              "trap": "Do not confuse **Kelvin Double Bridge** (very low resistance, $<1\\,\\Omega$, like busbars and armature windings) with **Megger** (very high insulation resistance, $>1\\text{ M}\\Omega$)! Both appear constantly on REE exams.",
              "problem": "A balanced **Maxwell-Wien bridge** has ratio arms $R_2 = 10\\text{ k}\\Omega$ and $R_3 = 5\\text{ k}\\Omega$, with parallel standard arm $R_1 = 25\\text{ k}\\Omega$ and $C_1 = 0.02\\,\\mu\\text{F}$. Find the unknown inductance $L_x$ and series resistance $R_x$.",
              "answer": "**$L_x = 1.0\\text{ H}$** and **$R_x = 2.0\\text{ k}\\Omega$**.",
              "walkthrough": "1. Equate opposite arms using parallel admittance $\\mathbf{Y}_1 = \\frac{1}{R_1} + j\\omega C_1$: $\\mathbf{Z}_x = R_2 R_3 \\mathbf{Y}_1 = R_2 R_3\\left(\\frac{1}{R_1} + j\\omega C_1\\right)$.\n2. Match real parts: $R_x = \\frac{R_2 R_3}{R_1} = \\frac{(10{,}000)(5{,}000)}{25{,}000} = \\mathbf{2.0\\text{ k}\\Omega}$.\n3. Match imaginary parts: $L_x = R_2 R_3 C_1 = (10{,}000)(5{,}000)(0.02 \\times 10^{-6}) = \\mathbf{1.0\\text{ H}}$."
            },
            {
              "label": "Strain Gauge Factor & Bridge Temperature Compensation",
              "eq": "\\text{GF} = \\frac{\\Delta R / R}{\\varepsilon}, \\quad \\Delta V_{\\text{quarter}} \\approx \\frac{V_{\\text{in}}}{4}\\,\\text{GF}\\,\\varepsilon",
              "vars": [
                [
                  "$\\text{GF}$",
                  "gauge factor (dimensionless; $\\approx 2.0$ for metal foil, $100\\text{–}150$ for semiconductor)"
                ],
                [
                  "$\\Delta R / R$",
                  "fractional change in gauge resistance"
                ],
                [
                  "$\\varepsilon = \\Delta L / L$",
                  "mechanical axial strain (dimensionless, often in microstrain $10^{-6}$)"
                ]
              ],
              "steps": [
                "Multiply nominal gauge resistance $R$, gauge factor $\\text{GF}$, and strain $\\varepsilon$ to find $\\Delta R$.",
                "For a quarter-bridge with excitation $V_{\\text{in}}$, output is $V_{\\text{in}} (\\Delta R / R) / 4$; half-bridge doubles sensitivity ($/2$) and full-bridge quadruples it ($\\times 1$)."
              ],
              "variations": [
                "**Temperature compensation:** Mounting an identical unstrained **dummy gauge** on the same metal in an **adjacent** Wheatstone arm causes equal thermal $\\Delta R_T$ shifts in both arms, canceling temperature drift completely.",
                "**Why $\\text{GF} = 1 + 2\\nu + (\\Delta\\rho/\\rho)/\\varepsilon$:** Geometry alone gives $1 + 2\\nu \\approx 1.6$; semiconductor gauges add a massive piezoresistive term."
              ],
              "example": "A $120\\,\\Omega$ metal-foil strain gauge ($\\text{GF} = 2.1$) undergoes tensile strain $\\varepsilon = 400\\,\\mu\\varepsilon = 400 \\times 10^{-6}$. Its resistance increases by $\\Delta R = 120(2.1)(400 \\times 10^{-6}) = \\mathbf{0.1008\\,\\Omega}$.",
              "trap": "Always convert **microstrain ($\\mu\\varepsilon$)** by multiplying by $10^{-6}$ before plugging into $\\Delta R = R \\cdot \\text{GF} \\cdot \\varepsilon$!",
              "problem": "A $120\\,\\Omega$ metallic strain gauge with gauge factor $\\text{GF} = 2.1$ is bonded to a steel beam experiencing $400\\text{ microstrain}$ ($400 \\times 10^{-6}$). Find the change in resistance $\\Delta R$.",
              "answer": "**$\\Delta R = 0.1008\\,\\Omega$** (new resistance $120.1008\\,\\Omega$).",
              "walkthrough": "Rearrange $\\text{GF} = (\\Delta R / R)/\\varepsilon$ to get $\\Delta R = R \\cdot \\text{GF} \\cdot \\varepsilon = 120 \\times 2.1 \\times 400 \\times 10^{-6} = \\mathbf{0.1008\\,\\Omega}$."
            },
            {
              "label": "ADC Quantization Resolution & Oscilloscope Lissajous Patterns",
              "eq": "\\Delta V_{\\text{LSB}} = \\frac{V_{\\text{FS}}}{2^n}, \\quad \\sin\\phi = \\frac{y_0}{y_{\\max}}, \\quad \\frac{f_y}{f_x} = \\frac{N_{\\text{horizontal}}}{N_{\\text{vertical}}}",
              "vars": [
                [
                  "$n$",
                  "ADC bit width (gives $2^n$ discrete digital levels; quantization error $= \\pm \\frac{1}{2}\\,\\text{LSB}$)"
                ],
                [
                  "$y_0, y_{\\max}$",
                  "Lissajous ellipse vertical intercept at $x = 0$ and maximum vertical excursion"
                ],
                [
                  "$N_{\\text{horiz}}, N_{\\text{vert}}$",
                  "number of tangency peaks touching a horizontal line vs. a vertical line"
                ]
              ],
              "steps": [
                "For an $n$-bit ADC, divide full-scale span $V_{\\text{FS}}$ by $2^n$ (or $2^n - 1$ for max code) to get step size $\\Delta V_{\\text{LSB}}$; maximum rounding error is $\\pm 0.5\\,\\Delta V_{\\text{LSB}}$.",
                "For a Lissajous ellipse (same frequency on X and Y), measure $y_0$ where the curve crosses the vertical centerline and divide by peak height $y_{\\max}$ to get $\\sin\\phi$."
              ],
              "variations": [
                "**Special Lissajous shapes ($f_x = f_y$):** Straight line tilted $45^\\circ$ = $0^\\circ$ (in phase); tilted $135^\\circ$ = $180^\\circ$; perfect circle (equal amplitudes) = $90^\\circ$ or $270^\\circ$.",
                "**ADC speed vs. noise tradeoff:** **Flash ADC** is fastest (needs $2^n - 1$ comparators); **SAR ADC** is balanced medium-speed; **Dual-Slope ADC** is slowest but rejects $50/60\\text{ Hz}$ hum best (used in DMMs)."
              ],
              "example": "A $10$-bit ADC spanning $0\\text{–}5\\text{ V}$ has resolution $\\Delta V = 5 / 2^{10} = 5 / 1024 \\approx \\mathbf{4.88\\text{ mV}}$. A centered Lissajous ellipse crossing the $y$-axis at $3\\text{ div}$ with $6\\text{ div}$ peak height gives $\\sin\\phi = 3/6 = 0.5 \\implies \\phi = \\mathbf{30^\\circ}$ (or $150^\\circ$ if tilted left).",
              "trap": "For Lissajous frequency ratios, touching a **horizontal** top tangent counts vertical peaks ($f_y$), while touching a **vertical** side tangent counts horizontal cycles ($f_x$): $f_y/f_x = N_{\\text{horiz}}/N_{\\text{vert}}$—do not invert the fraction!",
              "problem": "A $10$-bit ADC operates over a $0\\text{–}5\\text{ V}$ input span, and an oscilloscope X-Y Lissajous ellipse shows $y_0 = 3\\text{ div}$ and $y_{\\max} = 6\\text{ div}$ tilted into Quadrants I and III. Find the ADC step resolution and the phase shift $\\phi$.",
              "answer": "ADC resolution **$\\approx 4.88\\text{ mV/step}$**; phase shift **$\\phi = 30^\\circ$**.",
              "walkthrough": "1. ADC step size: $\\Delta V = 5\\text{ V} / 2^{10} = 5 / 1024 \\approx \\mathbf{4.88\\text{ mV}}$.\n2. Lissajous phase: $\\sin\\phi = y_0 / y_{\\max} = 3 / 6 = 0.5$; tilt in Quadrants I & III fixes the acute angle $\\phi = \\arcsin(0.5) = \\mathbf{30^\\circ}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Industrial Transducers & Sensors (Operating Principle Tiebreaker)",
          "headers": [
            "Sensor",
            "Active / Passive",
            "Principle & When to Choose It"
          ],
          "rows": [
            [
              "**Thermocouple**",
              "**Active** (self-generating)",
              "**Seebeck effect** (two dissimilar metals produce mV from $\\Delta T$); widest high-temperature range (up to $>1{,}500^\\circ\\text{C}$); needs **cold-junction compensation**."
            ],
            [
              "**RTD (e.g., Pt100)**",
              "Passive (resistive)",
              "Pure platinum metal (**PTC**: $R$ rises linearly with $T$); $100\\,\\Omega$ at $0^\\circ\\text{C}$; best accuracy and linearity in moderate ranges ($-200\\text{ to }600^\\circ\\text{C}$)."
            ],
            [
              "**Thermistor**",
              "Passive (resistive)",
              "Metal-oxide semiconductor (usually **NTC**: $R$ drops steeply as $T$ rises); **highest sensitivity**, strongly nonlinear, narrow temperature range."
            ],
            [
              "**LVDT / RVDT**",
              "Passive (inductive)",
              "Movable magnetic core changes differential secondary voltages; frictionless linear (LVDT) or rotary (RVDT) position; **phase shift** tells direction."
            ],
            [
              "**Strain Gauge**",
              "Passive (resistive)",
              "Stretched wire/foil changes $R$ under mechanical strain; used inside load cells, pressure diaphragms, and torque shafts."
            ],
            [
              "**Piezoelectric**",
              "**Active** (self-generating)",
              "Quartz/ceramic crystal generates charge under stress; **dynamic** vibration/acceleration/shock ONLY (charge leaks off under static DC force!)."
            ],
            [
              "**Hall-Effect**",
              "Passive (magnetic)",
              "Transverse Hall voltage $V_H \\propto I B$; non-contact measurement of **both DC and AC** currents and motor rotor speed."
            ]
          ],
          "problem": "Compare **Thermocouple**, **RTD (Pt100)**, and **Thermistor** on temperature range, linearity, and whether external power is required—and explain why a **piezoelectric** sensor cannot measure static (DC) weight.",
          "answer": "**Thermocouple** = active (self-generating), widest high-$T$ range; **RTD** = passive PTC, most linear/accurate; **Thermistor** = passive NTC, highest sensitivity but nonlinear. **Piezoelectric** charge leaks away through measurement impedance, so it reads **dynamic** changes only.",
          "walkthrough": "Self-generating (active) sensors create their own voltage from thermal or mechanical energy (thermocouple, piezoelectric, photovoltaic). Passive sensors modulate $R$, $L$, or $C$ and require external excitation. Under a steady static force, a piezo crystal's finite charge drains through the amplifier's input resistance, returning output to zero."
        },
        {
          "type": "alert",
          "title": "Why Process Plants Use 4–20 mA Current Loops (Instead of 0–10 V or 0–20 mA)",
          "body": "Two huge industrial advantages explain why almost every plant transmitter sends a **4–20 mA** DC current signal:",
          "bullets": [
            "**Live-zero fault detection (`4 mA` = 0%):** A genuine zero reading sends `4 mA`, whereas a cut cable, loose terminal, or dead transmitter drops to **`0 mA`**—instantly triggering a wire-break alarm!",
            "**Zero cable-resistance voltage drop:** Because the same series current flows through the entire loop, long factory wire runs do not attenuate the signal the way $IR$ drop ruins a `0–10 V` analog line."
          ]
        }
      ]
    },
    {
      "id": "ctrl-modeling",
      "heading": "3. Feedback Control Modeling: Block Diagrams & Steady-State Error",
      "lead": "Feedback lets an automated system correct its own mistakes—at the cost of carefully managing loop dynamics so corrections never overshoot into instability.",
      "blocks": [
        {
          "type": "concept",
          "title": "Closed-Loop Transfer Functions, Mason's Rule & System Type",
          "body": "An **open-loop** controller (like a timed toaster) runs blindly with no feedback sensor. A **closed-loop** controller measures output, compares it against the reference setpoint to form error $E(s) = R(s) - B(s)$, and drives the error toward zero.",
          "formulas": [
            {
              "label": "Canonical Closed-Loop Transfer Function & Parameter Sensitivity",
              "eq": "T(s) = \\frac{C(s)}{R(s)} = \\frac{G(s)}{1 + G(s)H(s)}, \\quad S_G^T = \\frac{1}{1 + G(s)H(s)}",
              "vars": [
                [
                  "$G(s)$",
                  "forward-path transfer function (controller + plant)"
                ],
                [
                  "$H(s)$",
                  "feedback sensor transfer function ($H(s) = 1$ for **unity feedback**)"
                ],
                [
                  "$1 + G(s)H(s) = 0$",
                  "**characteristic equation**—its roots (closed-loop poles) govern stability!"
                ],
                [
                  "$S_G^T$",
                  "sensitivity of closed-loop gain $T$ to drift in plant $G$ (reduced by factor $1+GH$)"
                ]
              ],
              "steps": [
                "Check the summing junction sign: **negative feedback** (`−`) puts **`+`** in the denominator ($1 + GH$); **positive feedback** (`+`) puts **`−`** ($1 - GH$).",
                "Reduce inner loops first, or slide pickoff points/summing junctions carefully (moving a pickoff ahead of block $G$ inserts $G$ in the branch; moving behind inserts $1/G$).",
                "Set the simplified denominator to zero to inspect closed-loop poles."
              ],
              "variations": [
                "**Tradeoff of negative feedback:** It cuts sensitivity to plant drift, rejects external disturbances, linearizes distortion, and widens bandwidth—**but** it lowers overall gain and introduces the **risk of instability**!",
                "**Time-constant speedup:** For $G(s) = K / (\\tau s + 1)$ under unity negative feedback, the pole moves left from $-1/\\tau$ to $-(1+K)/\\tau$, speeding response by $(1+K)$.",
                "**Non-unity feedback conversion:** Error $E(s)$ is only the true output error $R(s)-C(s)$ when $H(s) = 1$."
              ],
              "example": "A plant $G(s) = \\frac{20}{s + 4}$ inside a unity negative-feedback loop ($H = 1$) yields $T(s) = \\frac{20/(s+4)}{1 + 20/(s+4)} = \\mathbf{\\frac{20}{s + 24}}$. The closed-loop pole shifts from $-4$ to $-24$, making the time constant $6\\times$ faster ($1/24\\text{ s}$ vs $1/4\\text{ s}$).",
              "trap": "Never forget the sign inversion: **negative** feedback uses $1 + GH$ in the denominator! Also remember: open-loop control can NEVER turn a stable plant unstable, whereas excessive feedback gain can.",
              "problem": "A first-order thermal plant has open-loop transfer function $G(s) = \\frac{20}{s + 4}$ and is placed in a **unity negative-feedback** loop ($H(s) = 1$). Find the closed-loop transfer function $T(s)$ and compare the open-loop vs. closed-loop time constants.",
              "answer": "**$T(s) = \\frac{20}{s + 24}$**; time constant improves $6\\times$ from **$0.25\\text{ s}$** (open-loop) to **$0.0417\\text{ s}$** (closed-loop).",
              "walkthrough": "1. Apply negative feedback formula: $T(s) = \\frac{G(s)}{1 + G(s)} = \\frac{20/(s+4)}{1 + 20/(s+4)} = \\frac{20}{s + 24}$.\n2. Standard form $\\frac{K}{\\tau s + 1}$ gives open-loop $\\tau_{\\text{OL}} = 1/4 = 0.25\\text{ s}$ and closed-loop $\\tau_{\\text{CL}} = 1/24 \\approx 0.0417\\text{ s}$."
            },
            {
              "label": "Mason's Gain Formula (Signal Flow Graphs)",
              "eq": "T = \\frac{1}{\\Delta}\\sum_{k=1}^{N} P_k \\Delta_k, \\quad \\Delta = 1 - \\sum L_i + \\sum L_i L_j - \\sum L_i L_j L_k + \\cdots",
              "vars": [
                [
                  "$P_k$",
                  "gain of the $k$-th **forward path** (input to output without visiting any node twice)"
                ],
                [
                  "$L_i$",
                  "gain of each individual closed feedback loop"
                ],
                [
                  "$L_i L_j$",
                  "products of all pairs of **non-touching** loops (sharing zero nodes)"
                ],
                [
                  "$\\Delta_k$",
                  "path cofactor: $\\Delta$ after deleting every loop that touches path $P_k$"
                ]
              ],
              "steps": [
                "List all forward paths $P_k$ from input node to output node (no repeated nodes).",
                "List every single loop $L_i$, keeping negative feedback signs (`−`) intact.",
                "Identify pairs (and triples) of loops that share **zero** common nodes to form $\\Delta$.",
                "For each $P_k$, form $\\Delta_k$ by keeping only loops that do not touch $P_k$, then compute $(\\sum P_k \\Delta_k)/\\Delta$."
              ],
              "variations": [
                "**All loops touch $P_k$:** Whenever every loop shares at least one node with forward path $P_k$, its cofactor collapses to $\\Delta_k = 1$.",
                "**Parallel paths:** Two non-looped parallel branches simply appear as $P_1$ and $P_2$ in the numerator sum.",
                "**Sign reminder:** Negative loop gains ($L_i = -G_1 H_1$) become positive terms in $\\Delta = 1 - \\sum L_i = 1 + G_1 H_1$."
              ],
              "example": "A signal flow graph has one forward path $P_1 = G_1 G_2$ and two negative feedback loops $L_1 = -G_1 H_1$ and $L_2 = -G_1 G_2 H_2$ that share the summing node (so they touch). Then $\\Delta = 1 - (L_1 + L_2) = 1 + G_1 H_1 + G_1 G_2 H_2$, $\\Delta_1 = 1$, giving $T = \\mathbf{\\frac{G_1 G_2}{1 + G_1 H_1 + G_1 G_2 H_2}}$.",
              "trap": "Two loops that share even **one single node** ARE touching—do NOT include their product $L_1 L_2$ in $\\Delta$!",
              "problem": "A signal flow graph has forward path $P_1 = G_1 G_2$ and two touching negative feedback loops $L_1 = -G_1 H_1$ and $L_2 = -G_1 G_2 H_2$. Write its overall transfer function using Mason's Gain Formula.",
              "answer": "**$T(s) = \\frac{G_1 G_2}{1 + G_1 H_1 + G_1 G_2 H_2}$**",
              "walkthrough": "1. Because $L_1$ and $L_2$ share at least one node, there are zero non-touching loop pairs: $\\Delta = 1 - (-G_1 H_1 - G_1 G_2 H_2) = 1 + G_1 H_1 + G_1 G_2 H_2$.\n2. Both loops touch $P_1$, so $\\Delta_1 = 1$, yielding $T = P_1 \\Delta_1 / \\Delta$."
            },
            {
              "label": "Static Error Constants ($K_p, K_v, K_a$) & Steady-State Error",
              "eq": "K_p = \\lim_{s\\to 0} G(s), \\quad K_v = \\lim_{s\\to 0} s\\,G(s), \\quad K_a = \\lim_{s\\to 0} s^2 G(s)",
              "vars": [
                [
                  "$K_p, K_v, K_a$",
                  "position (step), velocity (ramp), and acceleration (parabolic) error constants (unity feedback)"
                ],
                [
                  "$N$ (System Type)",
                  "number of pure open-loop integrators ($1/s^N$) in $G(s)$"
                ],
                [
                  "$e_{ss}$",
                  "final steady-state tracking error: $\\frac{A}{1+K_p}$ (step $A$), $\\frac{A}{K_v}$ (ramp $At$), $\\frac{A}{K_a}$ (parabola $\\frac{1}{2}At^2$)"
                ]
              ],
              "steps": [
                "**First verify closed-loop stability!** Steady-state error formulas come from the Final Value Theorem and are meaningless if any closed-loop pole lies in the right-half plane or on the $j\\omega$ axis.",
                "Count the pure $s^N$ factor in the denominator of open-loop $G(s)$ to identify System Type $N$ ($0, 1, 2$).",
                "Compute the matching constant ($K_p$ for step, $K_v$ for ramp, $K_a$ for parabola) and divide input amplitude $A$ by $(1+K_p)$, $K_v$, or $K_a$."
              ],
              "variations": [
                "**Non-unit input amplitude:** If the step is $5u(t)$ instead of $1u(t)$, multiply $e_{ss}$ by $5$! Same for a ramp $3t$ ($e_{ss} = 3/K_v$).",
                "**System Type vs. System Order:** **Order** = total number of poles (highest power of $s$ in denominator); **Type** = number of poles specifically at **$s = 0$**! A 3rd-order system can be Type 0, 1, 2, or 3.",
                "**Adding an integrator:** Placing a PI controller ($K_p + K_i/s$) in series increases System Type by $1$, driving Type-0 step error to **zero**."
              ],
              "example": "For a stable unity-feedback loop with $G(s) = \\frac{40}{s(s + 5)}$: one pole at $s=0$ means **Type 1**. For a unit step, $e_{ss} = \\mathbf{0}$; for a unit ramp $r(t) = t$, $K_v = \\lim_{s\\to 0} s G(s) = 40/5 = 8$, so $e_{ss} = 1/8 = \\mathbf{0.125}$.",
              "trap": "Do not confuse **System Type** (poles at $s=0$) with **System Order** (total poles)—and remember that **Type 0** uses $1/(1 + K_p)$, whereas Type 1 ramp and Type 2 parabola use $1/K_v$ and $1/K_a$ with NO `$1 +$`!",
              "problem": "A stable unity-feedback servo has open-loop transfer function $G(s) = \\frac{40}{s(s + 5)}$. Identify its **System Type**, **System Order**, and its steady-state error to (a) a unit step and (b) a unit ramp input.",
              "answer": "**Type 1**, **Order 2**; step error **$e_{ss} = 0$**; ramp error **$e_{ss} = 0.125$**.",
              "walkthrough": "1. Denominator $s(s+5) = s^2 + 5s$ has $1$ pole at the origin (**Type 1**) and $2$ total poles (**Order 2**).\n2. For a Type-1 system, $K_p = \\infty \\implies e_{ss,\\text{step}} = 0$.\n3. Velocity constant $K_v = \\lim_{s\\to 0} s \\cdot \\frac{40}{s(s+5)} = 8$, so $e_{ss,\\text{ramp}} = 1/K_v = \\mathbf{0.125}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Steady-State Error Lookup (Stable Unity Negative-Feedback Systems)",
          "headers": [
            "System Type $N$",
            "Unit Step $u(t)$",
            "Unit Ramp $t\\,u(t)$",
            "Unit Parabola $\\frac{1}{2}t^2 u(t)$"
          ],
          "rows": [
            [
              "**Type 0** (no $1/s$)",
              "$\\frac{1}{1 + K_p}$ (finite)",
              "$\\infty$",
              "$\\infty$"
            ],
            [
              "**Type 1** (one $1/s$)",
              "$0$",
              "$\\frac{1}{K_v}$ (finite)",
              "$\\infty$"
            ],
            [
              "**Type 2** (two $1/s^2$)",
              "$0$",
              "$0$",
              "$\\frac{1}{K_a}$ (finite)"
            ]
          ],
          "note": "Notice the clean diagonal: finite non-zero error occurs only along the main diagonal (Type 0-Step, Type 1-Ramp, Type 2-Parabola). Adding integrators improves tracking but adds $-90^\\circ$ phase lag each, making stability harder.",
          "problem": "What is the **minimum System Type** needed for a stable unity-feedback radar tracker to follow a **constant-velocity (ramp)** target with **zero** steady-state error?",
          "answer": "**Type 2** (at least two open-loop integrators, $1/s^2$).",
          "walkthrough": "A Type-0 system has infinite ramp error; a Type-1 system tracks a ramp with a **finite** lag $1/K_v$; only a **Type-2** (or higher) system achieves **zero** steady-state ramp error."
        }
      ]
    },
    {
      "id": "ctrl-time-stab",
      "heading": "4. Time Response, Routh-Hurwitz Stability, PID & Frequency Response",
      "lead": "Once a loop is closed, three questions dominate every control problem: Is it stable? How fast and bouncy is it? And how should we tune or compensate it?",
      "blocks": [
        {
          "type": "concept",
          "title": "Second-Order Transient Specs, Routh-Hurwitz & PID Gains",
          "body": "Most industrial control loops behave like a standard **second-order** system dominated by two complex poles at $s = -\\zeta\\omega_n \\pm j\\omega_n\\sqrt{1-\\zeta^2}$. Where those poles sit in the $s$-plane tells you everything about speed, bounce, and stability.",
          "formulas": [
            {
              "label": "Standard Second-Order Response Specs ($\\zeta, \\omega_n, \\%OS, T_p, T_s$)",
              "eq": "T(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}, \\quad \\%\\text{OS} = 100\\,e^{-\\frac{\\pi\\zeta}{\\sqrt{1-\\zeta^2}}}, \\quad T_p = \\frac{\\pi}{\\omega_d}, \\quad T_s(2\\%) \\approx \\frac{4}{\\zeta\\omega_n}",
              "vars": [
                [
                  "$\\omega_n$",
                  "undamped natural frequency ($\\text{rad/s}$); pole distance from origin"
                ],
                [
                  "$\\zeta$",
                  "damping ratio (controls **overshoot** only: $0$=undamped, $0<\\zeta<1$=underdamped, $1$=critically damped, $>1$=overdamped)"
                ],
                [
                  "$\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$",
                  "damped oscillation frequency ($\\text{rad/s}$); imaginary part of the pole"
                ],
                [
                  "$\\sigma = \\zeta\\omega_n$",
                  "attenuation / real part of the pole (controls **settling time**: $T_s(2\\%) \\approx 4/\\sigma$, $T_s(5\\%) \\approx 3/\\sigma$)"
                ]
              ],
              "steps": [
                "Match the denominator to $s^2 + 2\\zeta\\omega_n s + \\omega_n^2$: take $\\omega_n = \\sqrt{\\text{constant term}}$, then $\\zeta = (s\\text{-coeff}) / (2\\omega_n)$.",
                "Compute $\\sigma = \\zeta\\omega_n$ for settling time ($4/\\sigma$ for $2\\%$ band, $3/\\sigma$ for $5\\%$ band).",
                "Compute $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$ for peak time $T_p = \\pi/\\omega_d$, and plug $\\zeta$ into $\\%\\text{OS}$."
              ],
              "variations": [
                "**What stays fixed vs. what changes:** Moving poles straight left (increasing $\\sigma = \\zeta\\omega_n$) shrinks settling time $T_s$; moving poles along a constant angle ray keeps **$\\%\\text{OS}$ identical** while scaling speed.",
                "**Critically damped ($\\zeta = 1$):** Fastest possible step response with **zero overshoot** (repeated real poles at $s = -\\omega_n$).",
                "**Reverse $\\zeta$ from $\\%\\text{OS}$:** $\\zeta = \\frac{-\\ln(\\%\\text{OS}/100)}{\\sqrt{\\pi^2 + [\\ln(\\%\\text{OS}/100)]^2}}$ (benchmark: $\\zeta = 0.707 \\implies \\%\\text{OS} \\approx 4.3\\%$; $\\zeta = 0.5 \\implies 16.3\\%$; $\\zeta = 0.6 \\implies 9.5\\%$)."
              ],
              "example": "Given $T(s) = \\frac{100}{s^2 + 12s + 100}$: $\\omega_n = 10\\text{ rad/s}$, $2\\zeta(10) = 12 \\implies \\zeta = \\mathbf{0.6}$, $\\sigma = 6$, $\\omega_d = 10\\sqrt{1-0.36} = 8\\text{ rad/s}$, $T_p = \\pi/8 \\approx \\mathbf{0.393\\text{ s}}$, $T_s(2\\%) \\approx 4/6 = \\mathbf{0.667\\text{ s}}$, and $\\%\\text{OS} = 100\\,e^{-0.6\\pi/0.8} \\approx \\mathbf{9.48\\%}$.",
              "trap": "Percent overshoot depends **ONLY on $\\zeta$**—never on $\\omega_n$! And remember $T_p$ uses **damped** $\\omega_d$, NOT $\\omega_n$.",
              "problem": "A closed-loop motor positioner has $T(s) = \\frac{100}{s^2 + 12s + 100}$. Find $\\omega_n$, $\\zeta$, peak time $T_p$, $2\\%$ settling time $T_s$, and percent overshoot $\\%\\text{OS}$.",
              "answer": "**$\\omega_n = 10\\text{ rad/s}$**, **$\\zeta = 0.6$**, **$T_p = 0.393\\text{ s}$**, **$T_s(2\\%) = 0.667\\text{ s}$**, **$\\%\\text{OS} = 9.48\\%$**.",
              "walkthrough": "1. $\\omega_n = \\sqrt{100} = 10\\text{ rad/s}$; $\\zeta = 12 / (2 \\times 10) = 0.6$.\n2. $\\sigma = \\zeta\\omega_n = 6 \\implies T_s(2\\%) \\approx 4/6 = 0.667\\text{ s}$.\n3. $\\omega_d = 10\\sqrt{1-0.36} = 8\\text{ rad/s} \\implies T_p = \\pi/8 \\approx 0.393\\text{ s}$.\n4. $\\%\\text{OS} = 100\\,e^{-0.6\\pi/0.8} \\approx 9.48\\%$."
            },
            {
              "label": "Routh-Hurwitz Stability Array (Finding Unstable Roots & Max Gain $K$)",
              "eq": "b_1 = \\frac{a_{n-1}a_{n-2} - a_n a_{n-3}}{a_{n-1}}",
              "vars": [
                [
                  "$a_n, a_{n-1}, \\dots, a_0$",
                  "coefficients of the characteristic polynomial $a_n s^n + \\cdots + a_0 = 0$"
                ],
                [
                  "First column signs",
                  "**number of sign changes** in column 1 = exact count of right-half-plane (unstable) poles"
                ]
              ],
              "steps": [
                "**Quick screen first:** If ANY coefficient is zero (missing $s^k$ term) or has the opposite sign, the system is immediately **NOT strictly stable** (either unstable or marginally stable).",
                "Fill the top two rows with alternating coefficients ($s^n$: $a_n, a_{n-2}, \\dots$; $s^{n-1}$: $a_{n-1}, a_{n-3}, \\dots$), then compute each lower entry via cross-multiplication.",
                "For stability, require **every** first-column entry to be strictly positive ($>0$). If an entire row turns zero at critical gain $K_{\\text{cr}}$, form the **auxiliary polynomial** $A(s)$ from the row directly above it to find the $j\\omega$-axis oscillation frequency!"
              ],
              "variations": [
                "**Cubic shortcut ($s^3 + a_2 s^2 + a_1 s + a_0 = 0$):** Strictly stable if and only if $a_2 > 0$, $a_1 > 0$, $a_0 > 0$, AND **$a_2 a_1 > a_0$** (the outer product must be smaller than the inner product!).",
                "**Zero in column 1 only (non-zero rest of row):** Replace the zero by tiny $\\epsilon > 0$ and take $\\epsilon \\to 0^+$ to count sign changes cleanly.",
                "**Marginal stability:** Simple (unrepeated) roots on the $j\\omega$ axis sustain constant-amplitude oscillation; **repeated** poles on the $j\\omega$ axis (like $1/s^2$) grow unbounded and are **UNSTABLE**!"
              ],
              "example": "For $s^3 + 4s^2 + 6s + K = 0$, the cubic rule requires $K > 0$ and $4(6) > K \\implies \\mathbf{0 < K < 24}$. At $K = 24$, the $s^1$ row vanishes and the auxiliary equation $4s^2 + 24 = 0$ gives sustained oscillation at $\\omega = \\sqrt{6} \\approx \\mathbf{2.45\\text{ rad/s}}$.",
              "trap": "All positive coefficients are **necessary** for stability, NOT **sufficient** for order $\\ge 3$! For example, $s^3 + s^2 + 2s + 10 = 0$ has all positive coefficients yet is unstable because $1(2) < 10$.",
              "problem": "A unity-feedback loop has characteristic equation $s^3 + 4s^2 + 6s + K = 0$. Find the exact range of gain $K$ for stability and the frequency of sustained oscillation at the upper limit.",
              "answer": "**$0 < K < 24$**; oscillation frequency **$\\omega = \\sqrt{6} \\approx 2.45\\text{ rad/s}$** at $K = 24$.",
              "walkthrough": "1. Routh rows: $s^3: [1, 6]$; $s^2: [4, K]$; $s^1: [(24 - K)/4, 0]$; $s^0: [K]$.\n2. All first-column entries $> 0 \\implies 24 - K > 0$ and $K > 0 \\implies \\mathbf{0 < K < 24}$.\n3. At $K = 24$, auxiliary polynomial from $s^2$ row is $4s^2 + 24 = 0 \\implies s = \\pm j\\sqrt{6}$, so $\\omega = \\sqrt{6} \\approx 2.45\\text{ rad/s}$."
            },
            {
              "label": "PID Controller Transfer Function & Gain Effects ($K_p, K_i, K_d$)",
              "eq": "G_c(s) = K_p + \\frac{K_i}{s} + K_d s = K_p\\left(1 + \\frac{1}{T_i s} + T_d s\\right)",
              "vars": [
                [
                  "$K_p$",
                  "proportional gain (reacts to **present** error $e(t)$)"
                ],
                [
                  "$K_i = K_p / T_i$",
                  "integral gain (accumulates **past** error $\\int e\\,dt$; adds a pole at $s=0$)"
                ],
                [
                  "$K_d = K_p T_d$",
                  "derivative gain (anticipates **future** trend $de/dt$; adds a zero)"
                ]
              ],
              "steps": [
                "Use **$K_p$** first to speed up rise time and cut steady-state offset (cannot reach zero offset alone on a Type-0 plant).",
                "Add **$K_i$ (PI)** to raise System Type by $1$ and **eliminate** steady-state step error—watch for larger overshoot and slower settling.",
                "Add **$K_d$ (PD / PID)** to add phase lead / damping, trimming overshoot and settling time without changing steady-state error."
              ],
              "variations": [
                "**When derivative fails:** Pure $K_d s$ has infinite high-frequency gain—it **amplifies sensor noise** and creates sharp spikes on sudden setpoint steps (**derivative kick**, fixed by differentiating output instead of error).",
                "**When integral fails:** During actuator saturation (valve 100% open), error keeps integrating (**integrator windup**), causing huge delayed overshoot unless anti-windup clamping is used.",
                "**Ziegler-Nichols closed-loop tuning:** Ramp $K_p$ alone until sustained oscillation at ultimate gain $K_u$ and period $T_u$; PID starts near $K_p = 0.6 K_u$, $T_i = 0.5 T_u$, $T_d = 0.125 T_u$."
              ],
              "example": "A Type-0 oven under proportional-only control holds a steady $3^\\circ\\text{C}$ droop below setpoint. Adding **Integral ($K_i$)** drives steady-state error to **$0^\\circ\\text{C}$** (at the cost of slightly higher overshoot); adding **Derivative ($K_d$)** damps out that overshoot while keeping steady error at **$0^\\circ\\text{C}$**.",
              "trap": "Derivative action ($K_d$) does **NOT** reduce steady-state error (since $de/dt = 0$ at steady state!), and high $K_i$ **degrades** (never improves) stability margin!",
              "problem": "In a closed-loop PID controller, how does increasing **$K_i$** versus increasing **$K_d$** individually affect (a) steady-state step error, (b) overshoot/damping, and (c) high-frequency sensor noise?",
              "answer": "**$K_i$** eliminates steady-state step error, **increases** overshoot (less stability), and smooths noise. **$K_d$** leaves steady-state error **unchanged**, **reduces** overshoot (more damping), and **amplifies** high-frequency noise.",
              "walkthrough": "Integral action inserts a $1/s$ integrator (raising System Type by 1 to drive step offset to zero, while adding $-90^\\circ$ lag that lowers stability margin). Derivative action acts like mechanical viscous damping ($+90^\\circ$ lead), curbing overshoot without affecting constant steady-state error, but differentiating noisy signals amplifies high-frequency jitter."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Root Locus, Bode Plots, Stability Margins & Compensators",
          "body": "While Routh-Hurwitz gives a yes/no stability answer, **Root Locus** (in the $s$-plane) and **Bode / Nyquist** plots (in the frequency domain) show **how close** your system is to instability and how to reshape it.",
          "formulas": [
            {
              "label": "Root Locus Centroid & Asymptote Angles",
              "eq": "\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{n - m}, \\quad \\theta_a = \\frac{(2k + 1)\\,180^\\circ}{n - m} \\quad (k = 0, 1, \\dots, n-m-1)",
              "vars": [
                [
                  "$p_i, z_j$",
                  "locations of the $n$ open-loop poles and $m$ open-loop zeros of $G(s)H(s)$"
                ],
                [
                  "$n - m$",
                  "pole-zero excess (number of branches heading to infinity as $K \\to \\infty$)"
                ],
                [
                  "$\\sigma_a, \\theta_a$",
                  "real-axis intersection (centroid) and angles of the straight-line asymptotes"
                ]
              ],
              "steps": [
                "Count open-loop poles $n$ and zeros $m$: $n$ branches start at open-loop poles ($K=0$); $m$ terminate on finite zeros and $n-m$ travel to $\\infty$ along asymptotes.",
                "Mark real-axis segments where the total count of poles + zeros strictly to the **right** is **odd**.",
                "Compute centroid $\\sigma_a$ and angles $\\theta_a$ (for $n-m=2$: $\\pm 90^\\circ$; for $n-m=3$: $\\pm 60^\\circ, 180^\\circ$)."
              ],
              "variations": [
                "**Adding a pole vs. adding a zero:** Adding a left-half-plane **pole** pushes the root locus to the **right** (less stable, slower); adding a left-half-plane **zero** pulls the locus to the **left** (more stable, faster!).",
                "**Angle condition:** Every point $s$ on the root locus satisfies $\\sum \\angle(s - z_j) - \\sum \\angle(s - p_i) = (2k+1)180^\\circ$."
              ],
              "example": "For $G(s)H(s) = \\frac{K}{s(s+3)(s+6)}$ ($n=3$ poles at $0, -3, -6$; $m=0$ zeros): centroid $\\sigma_a = (0 - 3 - 6)/3 = \\mathbf{-3}$ and asymptotes radiate at **$60^\\circ, 180^\\circ, 300^\\circ$** (meaning the locus crosses into the unstable RHP at high $K$).",
              "trap": "Always keep the minus signs on LHP poles! Poles at $s = -3$ and $-6$ sum to $-9$, giving $\\sigma_a = -3$, NOT $+3$.",
              "problem": "Sketch the high-gain asymptotes for the open-loop system $G(s)H(s) = \\frac{K}{s(s+3)(s+6)}$: find the centroid $\\sigma_a$, asymptote angles $\\theta_a$, and real-axis locus segments.",
              "answer": "**$\\sigma_a = -3$**; angles **$60^\\circ, 180^\\circ, 300^\\circ$**; real-axis locus on **$(-3, 0)$** and **$(-\\infty, -6)$**.",
              "walkthrough": "1. $n = 3$ poles ($0, -3, -6$), $m = 0$ zeros $\\implies n - m = 3$.\n2. Centroid: $\\sigma_a = (0 - 3 - 6)/3 = \\mathbf{-3}$.\n3. Angles for $k=0,1,2$: $180^\\circ/3 = 60^\\circ$, $540^\\circ/3 = 180^\\circ$, $900^\\circ/3 = 300^\\circ$.\n4. Odd-count-to-the-right rule shades $(-3, 0)$ (1 pole right) and $(-\\infty, -6)$ (3 poles right)."
            },
            {
              "label": "Bode Gain Margin, Phase Margin & Nyquist Criterion",
              "eq": "\\text{GM}_{\\text{dB}} = -20\\log_{10}|G(j\\omega_{pc})|, \\quad \\text{PM} = 180^\\circ + \\angle G(j\\omega_{gc}), \\quad Z = N + P",
              "vars": [
                [
                  "$\\omega_{gc}$",
                  "**gain crossover** frequency where $|G(j\\omega_{gc})| = 1$ ($0\\text{ dB}$) — used to read **PM**"
                ],
                [
                  "$\\omega_{pc}$",
                  "**phase crossover** frequency where $\\angle G(j\\omega_{pc}) = -180^\\circ$ — used to read **GM**"
                ],
                [
                  "$Z, P, N$",
                  "Nyquist: $Z$ = unstable closed-loop poles, $P$ = unstable open-loop poles, $N$ = **clockwise** encirclements of $(-1, j0)$"
                ]
              ],
              "steps": [
                "Read **PM** at the $0\\text{ dB}$ crossing ($\\omega_{gc}$): $\\text{PM} = 180^\\circ + \\angle G(j\\omega_{gc})$ (positive means safe cushion above $-180^\\circ$).",
                "Read **GM** at the $-180^\\circ$ crossing ($\\omega_{pc}$): if $|G| < 1$ (negative dB), GM is positive (safe); if $|G| > 1$ (positive dB), GM is negative (unstable for minimum-phase loops).",
                "For Bode slopes: each pole adds **$-20\\text{ dB/decade}$** ($-6\\text{ dB/octave}$) and $-90^\\circ$; each zero adds **$+20\\text{ dB/decade}$** and $+90^\\circ$."
              ],
              "variations": [
                "**Lead vs. Lag compensators:** A **Lead** network (zero closer to origin than pole, like PD) adds **positive phase** near $\\omega_{gc}$ to boost PM and speed up response; a **Lag** network (pole closer to origin than zero, like PI) boosts low-frequency gain to slash steady-state error.",
                "**Pure time delay ($e^{-sT}$):** Adds zero magnitude change ($|e^{-j\\omega T}| = 1$) but adds linear phase lag $-\\omega T$ radians, steadily eroding Phase Margin!"
              ],
              "example": "An open-loop stable plant has $|G(j\\omega_{pc})| = 0.25$ at $-180^\\circ$ and $\\angle G(j\\omega_{gc}) = -135^\\circ$ at $0\\text{ dB}$. Then $\\text{GM} = -20\\log_{10}(0.25) = \\mathbf{+12.04\\text{ dB}}$ and $\\text{PM} = 180^\\circ + (-135^\\circ) = \\mathbf{+45^\\circ}$ (robustly stable).",
              "trap": "Do not swap crossover frequencies! **Gain Margin** is measured at the **phase** crossover ($-180^\\circ$), while **Phase Margin** is measured at the **gain** crossover ($0\\text{ dB}$).",
              "problem": "A minimum-phase open-loop stable system exhibits $|G(j\\omega)| = 0.25$ when $\\angle G(j\\omega) = -180^\\circ$, and $\\angle G(j\\omega) = -135^\\circ$ when $|G(j\\omega)| = 1$. Find the **Gain Margin (dB)** and **Phase Margin (deg)**, and state whether the closed loop is stable.",
              "answer": "**$\\text{GM} = +12.04\\text{ dB}$**, **$\\text{PM} = +45^\\circ$** — closed loop is **stable**.",
              "walkthrough": "1. At phase crossover ($-180^\\circ$), $\\text{GM}_{\\text{dB}} = -20\\log_{10}(0.25) = +20\\log_{10}(4) \\approx \\mathbf{+12.04\\text{ dB}}$.\n2. At gain crossover ($|G|=1$), $\\text{PM} = 180^\\circ + (-135^\\circ) = \\mathbf{+45^\\circ}$.\n3. Since both GM $> 0\\text{ dB}$ and PM $> 0^\\circ$ on an open-loop stable minimum-phase plant, the closed loop is **stable**."
            }
          ]
        }
      ]
    },
    {
      "id": "res-methods",
      "heading": "5. Engineering Research Methods: Design, Sampling, Validity & Ethics",
      "lead": "Good engineering research does not just collect data—it structures fair comparisons, chooses unbiased samples, tests hypotheses honestly, and guards against hidden confounders.",
      "blocks": [
        {
          "type": "concept",
          "title": "Research Types, Variables & Experimental Control",
          "body": "Research designs differ in how strongly they can prove **cause and effect**. Only a controlled experiment that manipulates an input while balancing hidden outside factors can establish causation rather than mere coincidence.",
          "bullets": [
            "**Variables:** **Independent Variable (IV)** = the input you intentionally manipulate (e.g., cooling fin spacing); **Dependent Variable (DV)** = the measured outcome (e.g., transformer hot-spot temperature); **Confounding Variable** = an uncontrolled outside factor (like ambient room temperature changing between tests) that creates a rival explanation.",
            "**True Experimental Design:** Uses BOTH manipulation of IV and **random assignment** to treatment vs. control groups—gold standard for proving causation.",
            "**Quasi-Experimental Design:** Tests an intervention on existing intact groups (e.g., Substation A vs. Substation B) **without random assignment**—useful in the field, weaker against selection bias.",
            "**Descriptive & Correlational Designs:** Observe and measure relationships without manipulating variables; remember **correlation does not prove causation**.",
            "**Basic (Pure) vs. Applied Research:** Basic builds fundamental theory/knowledge; Applied solves a specific practical engineering or industrial problem."
          ],
          "variations": [
            "**Mediating vs. Moderating variable:** A **mediator** explains **how or why** the IV affects the DV (the middle link in the causal chain); a **moderator** changes the **strength or direction** of the IV–DV link (e.g., humidity changes how strongly insulation age predicts breakdown).",
            "**Quantitative vs. Qualitative vs. Mixed Methods:** Quantitative tests numerical hypotheses statistically; Qualitative explores rich non-numeric insights (interviews, case studies); Mixed combines both."
          ],
          "example": "Testing a new LED ballast in Building A (cool, air-conditioned) against an old ballast in Building B (hot warehouse) introduces ambient temperature as a **confounding variable**—and because buildings were not randomly assigned, it is at best **quasi-experimental**.",
          "trap": "A high correlation coefficient ($r = 0.92$) between two substation variables proves a strong linear association—NEVER causation by itself!",
          "problem": "An engineer tests a new protective-relay algorithm on Substation A (modern underground cables) and compares trip rates against Substation B (aging overhead feeders) without random assignment. Name the research design and the main methodological threat.",
          "answer": "**Quasi-experimental design**; main threat is **confounding / selection bias** (feeder type and age differ between groups, weakening **internal validity**).",
          "walkthrough": "Because the engineer compares an intervention across pre-existing intact groups without random assignment, it is **quasi-experimental**. Differences in cable type and feeder age act as **confounding variables** that could explain the trip-rate difference independently of the relay algorithm."
        },
        {
          "type": "table",
          "caption": "Sampling Methods & NOIR Measurement Scales",
          "headers": [
            "Category",
            "Type",
            "Plain-English Rule & When to Use"
          ],
          "rows": [
            [
              "**Probability Sampling**",
              "Simple Random / Systematic",
              "Every member has an equal known chance (random draw) or pick every $k$-th item after a random start (watch out for periodic patterns!)."
            ],
            [
              "**Probability Sampling**",
              "**Stratified** vs. **Cluster**",
              "**Stratified** divides population into homogeneous subgroups (strata) and samples **every** subgroup; **Cluster** picks whole natural groups (e.g., selected feeders) randomly."
            ],
            [
              "**Non-Probability**",
              "Convenience / Purposive / Snowball / Quota",
              "Not chosen by chance; faster/cheaper for pilot work, **cannot** compute valid probability-based sampling error or unbiased population inference."
            ],
            [
              "**NOIR Scales**",
              "**Nominal** / **Ordinal**",
              "**Nominal** = unordered labels (feeder ID, fault phase A/B/C); **Ordinal** = ranked order with unequal intervals (Likert 1–5 rating, severity tiers)."
            ],
            [
              "**NOIR Scales**",
              "**Interval** / **Ratio**",
              "**Interval** = equal spacing, arbitrary zero ($^\\circ\\text{C}$, calendar year—no true ratios!); **Ratio** = equal spacing + **true absolute zero** (Kelvin, Watts, Ohms, Volts)."
            ]
          ],
          "note": "Ratio scale permits every arithmetic operation including ratios (`200 W` is truly twice `100 W`). On an Interval scale, `40 °C` is NOT twice as hot as `20 °C` because `0 °C` is arbitrary!",
          "problem": "Classify (a) dividing a utility's 5,000 meters into residential, commercial, and industrial tiers and randomly sampling 10% from **each** tier, and (b) the measurement scale of temperature in **$^\\circ\\text{C}$** vs. **Kelvin (K)**.",
          "answer": "(a) **Stratified random sampling**; (b) **$^\\circ\\text{C}$ is Interval** (arbitrary zero), while **Kelvin is Ratio** (true absolute zero).",
          "walkthrough": "Sampling randomly inside **every** predefined homogeneous subgroup is **stratified sampling** (whereas randomly picking entire barangays/substations is cluster sampling). Celsius has equal degree steps but an arbitrary zero (water freezing), making it **Interval**; Kelvin starts at true zero thermal energy, making it **Ratio**."
        },
        {
          "type": "concept",
          "title": "Sample Sizing, Hypothesis Testing & Type I / Type II Errors",
          "body": "Quantitative engineering studies size samples to control estimation error, then test a default **null hypothesis ($H_0$)** against an **alternative hypothesis ($H_a$)** using data-driven probability ($p$-value).",
          "formulas": [
            {
              "label": "Slovin's & Cochran's Sample Size Formulas",
              "eq": "n = \\frac{N}{1 + N e^2} \\;(\\text{Slovin}), \\quad n_0 = \\frac{Z^2 p(1 - p)}{e^2} \\;(\\text{Cochran})",
              "vars": [
                [
                  "$N, n$",
                  "finite population size $N$ and required minimum sample size $n$ (always round **UP**!)"
                ],
                [
                  "$e$",
                  "desired margin of error as a decimal (e.g., $5\\% \\implies e = 0.05$)"
                ],
                [
                  "$Z, p$",
                  "critical normal score ($Z = 1.96$ for $95\\%$ confidence) and expected proportion ($p = 0.5$ maximizes $n$ conservatively)"
                ]
              ],
              "steps": [
                "Convert margin of error $e$ from percent to decimal ($5\\% = 0.05$).",
                "Plug into Slovin's formula when only finite $N$ and $e$ are given, or Cochran's formula when confidence level $Z$ and proportion $p$ are specified.",
                "If Cochran's $n_0$ is applied to a known finite population $N$, apply finite-population correction $n = n_0 / [1 + (n_0 - 1)/N]$, and always **round UP** to the next whole integer."
              ],
              "variations": [
                "**Why $p = 0.5$ in Cochran's formula:** When the true proportion is unknown, $p(1-p) = 0.25$ is the largest possible variance, giving the safest (largest) sample size.",
                "**Halving margin of error ($e \\to e/2$):** Because $e^2$ sits in the denominator, cutting your error margin in **half** requires roughly **$4\\times$** as many samples!"
              ],
              "example": "From a population of $N = 1{,}600$ distribution transformers at $e = 5\\%$ ($0.05$), Slovin's formula gives $n = \\frac{1{,}600}{1 + 1{,}600(0.05)^2} = \\frac{1{,}600}{1 + 4} = \\mathbf{320}$ transformers.",
              "trap": "Always **round UP** fractional sample sizes (e.g., $320.2 \\to 321$, NEVER $320$)! Rounding down pushes your actual margin of error slightly above the allowed limit $e$.",
              "problem": "A utility manages $N = 1{,}600$ pole-mounted transformers and wants to audit oil quality with a $5\\%$ margin of error using Slovin's formula. What minimum sample size $n$ is required?",
              "answer": "**$n = 320$** transformers.",
              "walkthrough": "Convert $e = 5\\% = 0.05$, so $e^2 = 0.0025$. Plug into Slovin's formula: $n = \\frac{1{,}600}{1 + 1{,}600(0.0025)} = \\frac{1{,}600}{1 + 4} = \\mathbf{320}$."
            },
            {
              "label": "Hypothesis Testing, p-Value & Statistical Power",
              "eq": "\\alpha = P(\\text{Reject } H_0 \\mid H_0 \\text{ true}), \\quad \\beta = P(\\text{Fail to reject } H_0 \\mid H_0 \\text{ false}), \\quad \\text{Power} = 1 - \\beta",
              "vars": [
                [
                  "$\\alpha$",
                  "significance level = probability of a **Type I error (false positive)**, typically $0.05$ or $0.01$"
                ],
                [
                  "$\\beta$",
                  "probability of a **Type II error (false negative)**—missing a real effect"
                ],
                [
                  "$p$-value",
                  "probability of seeing data at least this extreme **assuming $H_0$ is true**; reject $H_0$ when **$p \\le \\alpha$**"
                ]
              ],
              "steps": [
                "State $H_0$ (no difference / meets spec) and $H_a$ (real difference / fails spec) BEFORE collecting data.",
                "Compare $p$-value against chosen $\\alpha$: if **$p \\le \\alpha$**, reject $H_0$ (statistically significant); if **$p > \\alpha$**, fail to reject $H_0$ (never say you proved $H_0$!).",
                "To boost statistical **Power ($1 - \\beta$)** without raising false-positive risk $\\alpha$, **increase sample size $n$** (which shrinks standard error $SE = s/\\sqrt{n}$)."
              ],
              "variations": [
                "**Parametric vs. Non-parametric tests:** Parametric tests ($t$-test, ANOVA, Pearson $r$) assume roughly normal interval/ratio data; Non-parametric tests (Mann-Whitney $U$, Kruskal-Wallis, Spearman $\\rho$, Chi-square) work on skewed or ordinal/nominal data.",
                "**Multiple groups trap:** Comparing 3 or more means uses **one-way ANOVA ($F$-test)**—running many pairwise $t$-tests inflates Type I error $\\alpha$!"
              ],
              "example": "Testing at $\\alpha = 0.05$, a new insulator coating yields $p = 0.018$. Because $0.018 \\le 0.05$, we **reject $H_0$** (evidence of improvement). If we mistakenly conclude a truly defective breaker lot is safe ($H_0$: lot is safe), that missed defect is a **Type II error ($\\beta$)**.",
              "trap": "A $p$-value is **NOT** the probability that $H_0$ is true! It is $P(\\text{data this extreme} \\mid H_0 \\text{ is true})$. And **statistical significance** ($p < 0.05$) does not automatically mean **practical engineering importance**!",
              "problem": "A factory tests whether a new breaker batch meets its rated $10\\text{ kA}$ interrupting limit ($H_0$: batch meets rating) at $\\alpha = 0.05$. What error occurs if the test fails to catch a genuinely weak batch, and what decision follows if $p = 0.018$?",
              "answer": "Missing a genuinely weak batch is a **Type II error ($\\beta$, false negative)**; with $p = 0.018 \\le 0.05$, **reject $H_0$**.",
              "walkthrough": "1. When $H_0$ is actually false (the batch is weak) yet we fail to reject $H_0$, we commit a **Type II error ($\\beta$)**.\n2. Whenever $p \\le \\alpha$ ($0.018 \\le 0.05$), the data is unlikely under $H_0$, so we **reject $H_0$**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Validity, Reliability & Research Ethics Tiebreakers",
          "headers": [
            "Concept",
            "Core Question It Answers",
            "Key Benchmark / Trap"
          ],
          "rows": [
            [
              "**Internal Validity**",
              "Did the independent variable **truly cause** the measured change?",
              "Threatened by confounders, selection bias, instrumentation drift, and maturation."
            ],
            [
              "**External Validity**",
              "Do these lab results **generalize** to real-world plants/populations?",
              "Threatened by tiny convenience samples or unrealistic lab-only conditions."
            ],
            [
              "**Construct / Content Validity**",
              "Does the test actually measure the intended engineering concept?",
              "E.g., testing relay knowledge via pure spelling quizzes lacks construct validity."
            ],
            [
              "**Reliability**",
              "Does the instrument produce **consistent, repeatable** scores?",
              "Measured via Test-Retest, Inter-Rater, or **Cronbach's Alpha** ($\\ge 0.70$ acceptable)."
            ],
            [
              "**Research Misconduct (FFP)**",
              "What are the three cardinal ethical violations?",
              "**Fabrication** (inventing data), **Falsification** (altering/omitting data), **Plagiarism** (uncredited copying)."
            ],
            [
              "**Human / Publication Ethics**",
              "How must subjects and sources be treated?",
              "**Informed consent**, confidentiality, peer review, disclosing conflicts of interest, and accurate IEEE/APA citation."
            ]
          ],
          "note": "A scale can be **reliable without being valid** (e.g., always reading $5\\text{ V}$ too high), but it can **NEVER be valid without being reliable**.",
          "problem": "Distinguish **Internal Validity** from **External Validity**, and distinguish **Fabrication** from **Falsification** in engineering research ethics.",
          "answer": "**Internal validity** = causal accuracy inside the study (free of confounders); **External validity** = generalizability outside the study. **Fabrication** = inventing fake data; **Falsification** = manipulating/cherry-picking real data or equipment.",
          "walkthrough": "Internal validity asks whether your experiment actually isolated the cause; external validity asks whether the conclusion still holds at other sites or populations. Under research-integrity codes, making up readings from scratch is **fabrication**, whereas deleting inconvenient outliers or altering test records is **falsification**."
        }
      ]
    },
    {
      "id": "deep-cuts-ee11",
      "heading": "6. Deep-Cut Tiebreakers & Equipment Traps (EE 11)",
      "lead": "High-yield look-alike pairs across instrumentation, control loops, and research methodology that frequently decide board exam tiebreakers.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "EE 11 Rapid-Fire Tiebreakers",
          "intro": "Each card contrasts one classic pair of easily confused devices, control effects, or research terms.",
          "items": [
            {
              "term": "PMMC vs. Moving-Iron vs. Electrodynamometer",
              "tag": "Meters",
              "meaning": "**PMMC** uses a permanent magnet (DC average, linear scale). **Moving-Iron** pulls soft iron into a coil (AC/DC true RMS, square-law cramped scale). **Electrodynamometer** replaces the magnet with fixed field coils (AC/DC true RMS transfer standard & wattmeter).",
              "application": "Panel AC ammeters often use rugged moving-iron movements; laboratory AC/DC calibration standards and analog wattmeters use electrodynamometers.",
              "twist": "Passing a pure $60\\text{ Hz}$ sine wave into a PMMC gives **zero**—whereas passing a half-wave rectified sine wave reads its **average** ($I_m / \\pi$), NOT its RMS ($I_m / 2$)!",
              "problem": "Which analog meter movement serves as an AC/DC **transfer standard** and analog **wattmeter** without iron-core hysteresis error?",
              "answer": "**Electrodynamometer** (air-cored fixed and moving coils)."
            },
            {
              "term": "LVDT Residual Voltage & Phase-Sensitive Demodulation",
              "tag": "Transducers",
              "meaning": "An **LVDT** connects two identical secondary coils in **series opposition** so their output voltage drops to zero at the exact center (null) core position. Moving the core left vs. right produces the same voltage amplitude, flipped by **$180^\\circ$ in phase**.",
              "application": "Hydraulic valve positioners, turbine governor feedback, and precision CNC displacement gauges use LVDTs because the core never touches the coils (zero mechanical wear).",
              "twist": "A real LVDT never reads exact $0.000\\text{ V}$ at null due to stray capacitance and harmonics (**residual null voltage**), and a **phase-sensitive demodulator** is required to tell left from right.",
              "problem": "How does an **LVDT** distinguish whether its iron core moved to the left or right of null when both displacements produce the same AC output amplitude?",
              "answer": "By the **$180^\\circ$ phase reversal** of the secondary output, decoded by a **phase-sensitive demodulator**."
            },
            {
              "term": "Thermocouple Cold-Junction Compensation vs. 3-Wire RTD",
              "tag": "Temperature",
              "meaning": "A **thermocouple** measures the temperature **difference** between its hot tip and terminal block, so **cold-junction compensation (CJC)** adds back the ambient block temperature. A **3-wire RTD** adds a third lead inside a Wheatstone bridge so long wire resistance cancels out symmetrically.",
              "application": "Boiler flue gases ($800^\\circ\\text{C}$) require Type-K thermocouples with CJC; precision motor-winding temperature relays use 3-wire or 4-wire Pt100 RTDs.",
              "twist": "Connecting a thermocouple with ordinary copper extension wire instead of matching alloy wire creates unwanted extra junctions and huge temperature errors!",
              "problem": "Why does a precision industrial **Pt100 RTD** commonly use **3-wire or 4-wire** connections instead of 2 wires?",
              "answer": "To **cancel lead-wire resistance** so long cable runs do not add a false temperature offset to the low $100\\,\\Omega$ sensor."
            },
            {
              "term": "Kelvin Double Bridge vs. Wheatstone Bridge vs. Megger",
              "tag": "Resistance",
              "meaning": "**Kelvin Double Bridge** adds a second ratio arm to eliminate lead and contact resistance for very low $R$ ($< 1\\,\\Omega$). **Wheatstone Bridge** measures medium $R$ ($1\\,\\Omega\\text{–}1\\text{ M}\\Omega$). **Megger** uses a high-voltage DC source ($500\\text{–}5{,}000\\text{ V}$) to test insulation ($> 1\\text{ M}\\Omega$).",
              "application": "Measuring a $0.005\\,\\Omega$ generator armature uses a Kelvin double bridge; checking cable insulation before energizing uses a Megger.",
              "twist": "A regular Wheatstone bridge fails below $1\\,\\Omega$ because test-lead and clip contact resistances rival the unknown resistor itself.",
              "problem": "Which resistance bridge specifically adds a **second set of ratio arms** to cancel lead and contact resistance when measuring a $0.02\\,\\Omega$ busbar shunt?",
              "answer": "**Kelvin Double Bridge**."
            },
            {
              "term": "Integrator Windup & Derivative Kick",
              "tag": "PID Control",
              "meaning": "**Integrator windup** occurs when a saturated actuator (e.g., valve already 100% open) cannot remove error, so the I-term keeps accumulating a massive backlog that causes sluggish recovery and overshoot. **Derivative kick** is a sharp output spike caused by differentiating an abrupt step change in setpoint.",
              "application": "Modern PLC PID blocks include **anti-windup clamping** (halting integration during saturation) and apply the D-term to the **measured output** ($-dy/dt$) rather than the setpoint error.",
              "twist": "Differentiating the process variable instead of the error preserves full disturbance damping while completely removing setpoint step spikes.",
              "problem": "How do industrial PID controllers prevent **derivative kick** when an operator suddenly steps the setpoint?",
              "answer": "By computing the derivative term on the **measured process output** ($-K_d\\,dy/dt$) instead of the error $e = r - y$."
            },
            {
              "term": "Lead vs. Lag vs. Lead-Lag Compensators",
              "tag": "Compensation",
              "meaning": "A **Lead** compensator ($\\text{zero}$ closer to origin than $\\text{pole}$, high-pass shape) injects **positive phase** near crossover to raise Phase Margin and speed up transients. A **Lag** compensator ($\\text{pole}$ closer to origin than $\\text{zero}$, low-pass shape) boosts DC gain to shrink steady-state error without hurting high-frequency stability.",
              "application": "Servo robotics use Lead (or PD) to sharpen transient response; high-precision tracking loops add Lag (or PI) to eliminate steady droop; demanding plants combine both as **Lead-Lag**.",
              "twist": "Lead improves **transient speed & stability** (at the cost of slightly more high-frequency noise); Lag improves **steady-state accuracy** (at the cost of slightly slower settling).",
              "problem": "In the $s$-plane, how do the pole and zero positions of a **Lead** compensator compare with those of a **Lag** compensator, and what is each network's main goal?",
              "answer": "**Lead**: zero closer to the origin than pole (adds phase lead, improves transient speed/PM). **Lag**: pole closer to the origin than zero (boosts low-frequency gain, cuts steady-state error)."
            },
            {
              "term": "BIBO Stability vs. Unstable Pole-Zero Cancellation",
              "tag": "Stability",
              "meaning": "**BIBO (Bounded-Input Bounded-Output)** stability holds when every pole of the reduced input-output transfer function lies strictly in the open left-half plane ($\\text{Re}(s) < 0$). However, canceling an **unstable RHP plant pole** with an exact controller RHP zero hides an unstable internal mode that still blows up!",
              "application": "Control engineers NEVER attempt exact RHP pole-zero cancellation because real component tolerances guarantee imperfect cancellation and runaway instability.",
              "twist": "A single pole at $s=0$ (pure integrator $1/s$) is **NOT BIBO stable** because a bounded unit step input produces an unbounded ramp output!",
              "problem": "Is a pure integrator $G(s) = 1/s$ **BIBO stable**, and why is canceling a right-half-plane plant pole with a controller zero forbidden in practice?",
              "answer": "$1/s$ is **NOT BIBO stable** (a bounded step input produces an unbounded ramp); RHP pole-zero cancellation leaves an **unstable hidden internal mode** that diverges under any tiny mismatch."
            },
            {
              "term": "Cronbach's Alpha ($\\alpha$) vs. Significance Level ($\\alpha$)",
              "tag": "Research Trap",
              "meaning": "Statistics reuses the Greek letter $\\alpha$ for two totally unrelated quantities! **Significance level $\\alpha$** (e.g., $0.05$) is the chosen cutoff for Type I error in hypothesis testing (smaller = stricter). **Cronbach's Alpha $\\alpha$** ($0$ to $1$, target $\\ge 0.70$) measures **internal consistency reliability** across multi-item survey questions (larger = more consistent).",
              "application": "An engineering thesis using a 5-point Likert questionnaire reports Cronbach's $\\alpha = 0.84$ to prove the survey items hang together, then tests differences between groups at significance level $\\alpha = 0.05$.",
              "twist": "Do not mix up the goals: for hypothesis testing you want $p \\le \\alpha$ (small $\\alpha$ like $0.05$); for questionnaire reliability you want **high Cronbach's $\\alpha$** ($\\ge 0.70$, though $> 0.95$ may hint at redundant questions).",
              "problem": "A thesis reports $\\alpha = 0.86$ for a 12-item safety-culture survey and uses $\\alpha = 0.05$ in its ANOVA test. What does each $\\alpha$ represent?",
              "answer": "$0.86$ is **Cronbach's Alpha** (strong internal consistency reliability); $0.05$ is the **significance level** (5% maximum Type I error rate)."
            },
            {
              "term": "Hawthorne Effect vs. Placebo & Selection Bias",
              "tag": "Validity",
              "meaning": "The **Hawthorne effect** occurs when workers or subjects change their behavior simply because they know they are being observed. The **Placebo effect** is perceived improvement from an inactive sham treatment. **Selection bias** occurs when test and control groups already differed before the study began.",
              "application": "When measuring plant operator response times to a new SCADA alarm screen, observers let operators acclimatize before logging baseline data to minimize Hawthorne bias.",
              "twist": "Blinding (single- or double-blind protocols) curbs observer and placebo bias; **random assignment** defeats selection bias.",
              "problem": "Line crews briefly work faster and make fewer switching errors during a two-week safety audit simply because researchers are standing nearby with clipboards. What research threat is this?",
              "answer": "The **Hawthorne effect** (observer reactivity)."
            },
            {
              "term": "Literature Review: Primary vs. Secondary Sources & Plagiarism",
              "tag": "Ethics",
              "meaning": "**Primary sources** present original experimental data, equations, or standards firsthand (IEEE journal articles, patents, PRC/PEC codes). **Secondary sources** summarize or review primary work (textbooks, review papers). **Plagiarism** includes copying words, equations/figures, or **even paraphrased ideas** without proper citation—and reusing your own published paper verbatim without disclosure is **self-plagiarism**.",
              "application": "IEEE engineering papers cite primary peer-reviewed articles and official standards (IEEE, IEC, PEC) rather than unverified blogs or second-hand summaries.",
              "twist": "Changing a few synonyms in a copied paragraph **without citing the original author** is STILL plagiarism!",
              "problem": "If a researcher rewrites another engineer's experimental findings in their own words without citing the source, is that acceptable paraphrasing or plagiarism?",
              "answer": "**Plagiarism**—paraphrasing still requires explicit citation of the original source."
            },
            {
              "term": "Two-Wattmeter Method: Power Factor & Zero-Reading Landmark",
              "tag": "3-Phase Power",
              "meaning": "For any balanced 3-phase load measured by two wattmeters ($W_1, W_2$), total real power is $P_{\\text{tot}} = W_1 + W_2$ and the load phase angle is $\\tan\\theta = \\sqrt{3}\\frac{W_2 - W_1}{W_2 + W_1}$, giving $\\text{PF} = \\cos\\theta$. Key landmarks: at $\\text{PF} = 1.0$, $W_1 = W_2$; at $\\text{PF} = 0.866$, $W_1 = 2 W_2$; at **$\\text{PF} = 0.50$ ($\\theta = 60^\\circ$)**, one wattmeter reads **exactly zero**; for $\\text{PF} < 0.50$, one wattmeter reads **negative**.",
              "application": "With $W_1 = 30\\text{ kW}$ and $W_2 = 55\\text{ kW}$, $\\tan\\theta = \\sqrt{3}(25/85) = 0.5094 \\implies \\theta = 27.0^\\circ \\implies \\text{PF} = \\mathbf{0.891}$.",
              "twist": "Never forget the $\\sqrt{3}$ multiplier in $\\tan\\theta = \\sqrt{3}\\frac{W_2 - W_1}{W_2 + W_1}$!",
              "problem": "If two wattmeters on a balanced 3-phase load read $W_1 = 42\\text{ kW}$ and $W_2 = 0\\text{ kW}$, what is the load power factor?",
              "answer": "**$\\text{PF} = 0.50$** (phase angle $\\theta = 60^\\circ$, since $\\cos(30^\\circ + 60^\\circ) = 0$)."
            },
            {
              "term": "Lux Meter vs. Photometer & Q-Meter Distributed Capacitance",
              "tag": "Instrumentation",
              "meaning": "An **illumination (lux) meter** measures **illuminance** (lumens/m$^2$ = lux) falling on a work surface, whereas a **photometer** measures or compares a lamp's **luminous intensity** (candelas). In RF coil testing, a **Q-meter** reads slightly low ($Q_{\\text{meas}}$) because the coil's distributed self-capacitance $C_d$ shunts the tuning capacitor $C$: **$Q_{\\text{true}} = Q_{\\text{meas}}(1 + C_d/C)$**.",
              "application": "Cosine-corrected lux meters verify workplace lighting compliance (PEC/ASHRAE), while photometers characterize fixture candela distributions.",
              "twist": "Always distinguish surface light density (**lux** $\\to$ lux meter) from source directional strength (**candela** $\\to$ photometer).",
              "problem": "What is the technical difference between a **lux meter** and a **photometer**, and why is a coil's true $Q$ higher than its Q-meter reading?",
              "answer": "A **lux meter** measures incident surface illuminance (lux), while a **photometer** measures source luminous intensity (cd). True $Q$ is higher by $(1 + C_d/C)$ due to the coil's distributed self-capacitance $C_d$."
            },
            {
              "term": "Chi-Square Goodness-of-Fit & 95% Confidence Interval",
              "tag": "Research Statistics",
              "meaning": "The **chi-square ($\\chi^2$) test** compares observed categorical frequencies $O_i$ against expected counts $E_i$ via $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$ with $\\text{df} = k - 1$ for $k$ categories. For a sample mean $\\bar{x}$ from $n$ observations with standard deviation $s$, the **95% confidence interval** is $\\bar{x} \\pm z_{0.025}\\frac{s}{\\sqrt{n}}$ (using $z = 1.96$ for $n \\ge 30$).",
              "application": "Use **one-way ANOVA** (not multiple $t$-tests) when comparing numerical means across $3+$ independent groups; use **Chi-square** for categorical frequency counts.",
              "twist": "Always divide sample $s$ by **$\\sqrt{n}$** (standard error) rather than $n$, and use **$n - 1$** (Bessel's correction) when computing sample standard deviation $s$.",
              "problem": "Across $k = 3$ shifts with expected count $E = 30$ trips each, observed trips are $24, 30, 36$. Find $\\chi^2$ and $\\text{df}$.",
              "answer": "$\\chi^2 = \\frac{(-6)^2}{30} + 0 + \\frac{6^2}{30} = \\mathbf{2.40}$, with $\\text{df} = 3 - 1 = \\mathbf{2}$."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
