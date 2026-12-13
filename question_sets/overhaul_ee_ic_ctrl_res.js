window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_ee_ic_ctrl_res",
  "title": "EE 11 Mastery Pack: Instrumentation, Feedback Control & Research Methods",
  "shortTitle": "EE 11: Inst, Control & Research",
  "subject": "EE Professional Subjects",
  "codes": {
    "Instrumentation, Feedback Control & Research Methods": "EE 11"
  },
  "weekTag": "PRC 2024-40 Topic H Closure",
  "recommendedMinutes": 90,
  "description": "60 Python-verified REE board-exam items closing PRC 2024-40 Topic H (36 concept/judgment + 24 computation): Instrumentation & Measurement (22), Feedback Control Systems (24), and Engineering Research Methods (14).",
  "questions": [
    {
      "id": "oeeic-01",
      "number": 1,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Accuracy vs. Precision",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A digital pressure gauge with a shifted zero calibration displays $104.2\\text{ kPa}$, $104.1\\text{ kPa}$, $104.2\\text{ kPa}$, and $104.3\\text{ kPa}$ during four repeated checks of a certified $100.0\\text{ kPa}$ standard. How should this gauge's performance and dominant error be classified?",
      "choices": [
        "High accuracy, low precision, dominated by gross human reading error",
        "High precision, low accuracy, dominated by systematic zero-offset error",
        "Low accuracy, low precision, dominated by random ambient vibration noise",
        "High accuracy, high precision, dominated by digital quantization step error"
      ],
      "answerIndex": 1,
      "solution": "Tight grouping within $0.2\\text{ kPa}$ demonstrates **high precision (repeatability)**, while the consistent $+4.2\\text{ kPa}$ offset from $100.0\\text{ kPa}$ shows **low accuracy** caused by a repeatable **systematic zero-offset error**. Therefore, **Choice B** is correct. Choice A fails because the readings sit $+4.2\\text{ kPa}$ off the certified true value (low accuracy) and repeat tightly (high precision), caused by calibration bias rather than operator blunders. Choice C fails because the four trials cluster within $0.2\\text{ kPa}$ (high precision), whereas random noise produces wide scatter across trials. Choice D fails because a consistent $+4.2\\text{ kPa}$ bias far exceeds a tiny $0.1\\text{ kPa}$ display step and represents low accuracy.",
      "calculatorTip": "No math needed: tight cluster = **high precision**; steady bias away from truth = **low accuracy (systematic error)**.",
      "trap": "Do not confuse repeatability with accuracy—a miscalibrated gauge can repeat the same wrong value consistently.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-02",
      "number": 2,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Loading vs. Range Tradeoff",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "When probing a $9\\text{ V}$ node in a high-resistance bias circuit with a $2{,}000\\,\\Omega/\\text{V}$ analog voltmeter, why does switching from the $10\\text{ V}$ range to the $50\\text{ V}$ range reduce **voltmeter loading error**?",
      "choices": [
        "The higher range bypasses the series multiplier resistor so the coil draws zero current",
        "The higher range shrinks the meter's fixed full-scale mechanical accuracy error band",
        "The higher range switches the coil internally from a PMMC core to an electrostatic vane",
        "A larger series multiplier increases total voltmeter resistance $R_v = S V_{\\text{FS}}$"
      ],
      "answerIndex": 3,
      "solution": "An analog voltmeter's input resistance equals $R_v = S \\cdot V_{\\text{FS}}$. Switching from the $10\\text{ V}$ range ($20\\text{ k}\\Omega$) to the $50\\text{ V}$ range ($100\\text{ k}\\Omega$) inserts more series multiplier resistance, drawing one-fifth as much shunting current from the circuit and lowering **loading error**. Therefore, **Choice D** is correct. Choice A fails because bypassing the multiplier would lower input resistance and burn out the meter movement. Choice B fails because a higher full-scale rating actually widens the fixed absolute full-scale error band in volts. Choice C fails because analog range selectors only change resistor networks; they never swap the physical meter mechanism.",
      "calculatorTip": "Check $R_v = S V_{\\text{FS}}$: higher range = higher input resistance = less circuit loading.",
      "trap": "Higher analog range reduces **loading error** but worsens **percentage full-scale error**; a $10\\text{ M}\\Omega$ DMM avoids both.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-03",
      "number": 3,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Waveform Meter Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A symmetric $\\pm 10\\text{ V}$ square wave (zero DC average, true RMS $= 10\\text{ V}$, full-wave rectified average $= 10\\text{ V}$) is applied to an **average-responding rectifier-type AC voltmeter** calibrated for sine waves. Why does it read $11.1\\text{ V}$ instead of $10.0\\text{ V}$?",
      "choices": [
        "It measures the rectified average value and permanently multiplies it by the $1.11$ sine form factor",
        "Its moving-iron vane responds directly to peak voltage instead of the root-mean-square value",
        "Its four bridge-rectifier diodes add $1.1\\text{ V}$ of forward barrier voltage to the scale deflection",
        "Its PMMC coil measures only the fundamental harmonic and filters out all higher odd harmonics"
      ],
      "answerIndex": 0,
      "solution": "An average-responding rectifier AC meter computes $|v|_{\\text{avg}}$ and scales its dial by the sinusoidal form factor $k_f = 1.11$. Because a $\\pm 10\\text{ V}$ square wave has $|v|_{\\text{avg}} = 10\\text{ V}$, the meter over-reads at $1.11 \\times 10 = 11.1\\text{ V}$ ($+11\\%$ error). Therefore, **Choice A** is correct. Choice B fails because moving-iron meters inherently measure true RMS ($\\propto i^2$) and do not use a rectifier bridge. Choice C fails because diode forward voltage drops subtract from, rather than add to, the measured waveform amplitude. Choice D fails because a wideband diode rectifier + PMMC responds to the rectified average of the entire waveform, not just the fundamental.",
      "calculatorTip": "Average-responding AC meters always display $1.11 \\times |v|_{\\text{avg}}$, which matches true RMS **only** for pure sine waves.",
      "trap": "Use a **true-RMS** instrument (moving-iron, electrodynamometer, thermocouple, or true-RMS DMM) on square or VFD waveforms.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-04",
      "number": 4,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Instrument Construction",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "What is the primary purpose of wiring a Manganin **swamping resistor** in series with the moving copper coil of a precision PMMC ammeter?",
      "choices": [
        "To provide eddy-current electromagnetic damping so the pointer stops without oscillating",
        "To convert the unidirectional DC PMMC movement into a true-RMS alternating-current meter",
        "To suppress calibration drift caused by copper's high positive temperature coefficient of resistance",
        "To increase magnetic flux density inside the permanent-magnet air gap for higher torque"
      ],
      "answerIndex": 2,
      "solution": "Copper's resistance rises roughly $+0.39\\%/^\\circ\\text{C}$, which shifts current division between the PMMC coil and its parallel shunt as temperature varies. Adding a larger Manganin **swamping resistor** (near-zero temperature coefficient) in series makes the branch resistance virtually temperature-invariant. Therefore, **Choice C** is correct. Choice A fails because eddy-current damping is produced by winding the coil on a conductive aluminum former, not by a series resistor. Choice B fails because a linear resistor cannot rectify alternating current or create a square-law torque response. Choice D fails because air-gap flux density is set by the permanent magnet and soft-iron pole pieces, not by a series resistor.",
      "calculatorTip": "Memory anchor: **Swamping resistor** = **Manganin** in series to swamp out **copper temperature drift**.",
      "trap": "Do not mix up the **swamping resistor** (thermal stability) with the **aluminum former** (eddy-current damping).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-05",
      "number": 5,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Shunt Topology",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Why do multi-range analog DC ammeters prefer an **Ayrton (universal) shunt** over separate individually switched parallel shunt resistors?",
      "choices": [
        "It removes the need to know internal coil resistance when computing current range factors",
        "It raises the ammeter's total insertion resistance to eliminate circuit loading errors",
        "It lets the DC PMMC movement measure $60\\text{ Hz}$ alternating current without a diode bridge",
        "It keeps a continuous shunt path across the movement during switching, preventing open-shunt coil burnout"
      ],
      "answerIndex": 3,
      "solution": "With separate switched shunts, any momentary break-before-make gap while turning the selector puts full circuit current straight through the delicate $\\mu\\text{A}$/mA movement. An **Ayrton shunt** wires a tapped resistor loop permanently across the coil so the movement is never unprotected during range changes. Therefore, **Choice D** is correct. Choice A fails because designing Ayrton shunt tap resistances still requires the exact coil resistance $R_m$ and $I_{\\text{FS}}$. Choice B fails because an ideal ammeter requires minimal (not higher) insertion resistance so it does not drop voltage. Choice C fails because a resistive shunt loop cannot rectify AC; PMMC torque still averages pure AC to zero.",
      "calculatorTip": "Key fact: **Ayrton (universal) shunt** = permanent protective loop across the meter during range switching.",
      "trap": "Never mistake an Ayrton shunt for a series voltmeter multiplier—it is an ammeter shunt network.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-06",
      "number": 6,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Resistance Bridge Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A substation test engineer needs an accurate DC resistance reading of a $0.008\\,\\Omega$ power-transformer low-voltage winding. Which instrument specifically eliminates **lead and clip contact resistance** errors at this milliohm level?",
      "choices": [
        "Standard Wheatstone bridge with two-wire test leads and zero galvanometer",
        "Kelvin double bridge with four-terminal connections and dual ratio arms",
        "Schering AC bridge using a calibrated variable standard capacitor",
        "High-voltage Megger tester applying $1{,}000\\text{ V}$ DC across the winding"
      ],
      "answerIndex": 1,
      "solution": "A **Kelvin double bridge** uses four-terminal Kelvin clips and a second set of ratio arms so yoke, lead, and contact resistances cancel out cleanly at null balance, making it the standard tool for resistances below $1\\,\\Omega$. Therefore, **Choice B** is correct. Choice A fails because below $1\\,\\Omega$, test-lead and contact resistances rival or exceed the $0.008\\,\\Omega$ unknown. Choice C fails because the Schering bridge measures capacitance and dielectric loss angle ($\\tan\\delta$), not milliohm DC resistance. Choice D fails because a Megger tests very high insulation resistance ($>1\\text{ M}\\Omega$), not low-resistance metallic windings.",
      "calculatorTip": "Resistance range map: **Kelvin** ($<1\\,\\Omega$) $\\to$ **Wheatstone** ($1\\,\\Omega\\text{–}1\\text{ M}\\Omega$) $\\to$ **Megger** ($>1\\text{ M}\\Omega$).",
      "trap": "Never pick a standard two-wire Wheatstone bridge for milliohm windings, shunts, or busbars.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-07",
      "number": 7,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "AC Bridge Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Why is a **Hay bridge** selected over a **Maxwell-Wien bridge** when measuring the inductance of a high-$Q$ iron-core choke ($Q = 45$)?",
      "choices": [
        "Hay bridge balances capacitance and dielectric loss without needing a known test frequency",
        "Maxwell bridge cannot satisfy AC phase balance for any inductive impedance regardless of $Q$",
        "Maxwell requires an impractically large parallel resistor $R_1$ at high $Q$, whereas Hay uses a small series $R_1$",
        "Hay bridge achieves null balance using magnitude alone without matching phase angles"
      ],
      "answerIndex": 2,
      "solution": "In a Maxwell-Wien bridge, $Q = \\omega C_1 R_1$, so a high-$Q$ coil ($Q > 10$) demands an impractically large precision parallel resistor $R_1$. A **Hay bridge** places $R_1$ in series with $C_1$ so $Q = 1/(\\omega C_1 R_1)$, keeping $R_1$ small and practical. Therefore, **Choice C** is correct. Choice A fails because that describes capacitance testing (Schering), whereas Hay measures high-$Q$ inductors and uses $\\omega$. Choice B fails because Maxwell satisfies phase balance cleanly and is ideal for medium-$Q$ coils ($1 < Q < 10$). Choice D fails because every AC bridge must satisfy both magnitude and phase-angle balance simultaneously.",
      "calculatorTip": "Easy mnemonic: **H**ay bridge = **H**igh-$Q$ coils ($Q > 10$); **M**axwell bridge = **M**edium-$Q$ coils ($1 < Q < 10$).",
      "trap": "Do not mix up Maxwell/Hay (inductance), Schering (capacitance/dissipation), and Wien (frequency).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-08",
      "number": 8,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Transducer Principle",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Displacing an **LVDT** iron core $2.5\\text{ mm}$ left of center produces the exact same RMS secondary voltage as displacing it $2.5\\text{ mm}$ right of center. How does the readout electronics determine **which direction** the core moved?",
      "choices": [
        "By detecting the $180^\\circ$ phase reversal of the secondary output using a phase-sensitive demodulator",
        "By measuring the shift in DC ohmic resistance across the primary excitation winding",
        "By counting digital light pulses interrupted as the magnetic core moves past optical slots",
        "By tracking whether the secondary carrier frequency shifts upward or downward from excitation"
      ],
      "answerIndex": 0,
      "solution": "Because the two LVDT secondary coils are wired in **series opposition** ($V_{\\text{out}} = V_{s1} - V_{s2}$), moving past null reverses the polarity ($180^\\circ$ phase shift) relative to the primary excitation. A **phase-sensitive demodulator** decodes this phase flip into positive vs. negative position. Therefore, **Choice A** is correct. Choice B fails because an LVDT is a frictionless inductive transformer whose primary copper resistance does not track position. Choice C fails because counting slotted light pulses describes an optical incremental encoder, not an LVDT. Choice D fails because an LVDT is a linear transformer whose secondary stays at the exact same AC excitation frequency.",
      "calculatorTip": "LVDT takeaway: **amplitude** = magnitude of displacement; **$0^\\circ / 180^\\circ$ phase** = direction of displacement.",
      "trap": "A simple diode rectifier destroys the LVDT's directional phase information—phase-sensitive demodulation is essential.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-09",
      "number": 9,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Temperature Sensor Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A rotary kiln exhaust duct operates continuously at $1{,}150^\\circ\\text{C}$. Which temperature sensor is best suited for this environment, and why?",
      "choices": [
        "A thermocouple, because it is self-generating (Seebeck effect) and withstands temperatures above $1{,}000^\\circ\\text{C}$",
        "An NTC thermistor, because its metal-oxide ceramic stays strictly linear above $1{,}000^\\circ\\text{C}$",
        "A Pt100 RTD, because it generates its own Seebeck millivolts without needing excitation current",
        "A monolithic silicon IC sensor, because it outputs linear $10\\text{ mV}/^\\circ\\text{C}$ readings up to $1{,}500^\\circ\\text{C}$"
      ],
      "answerIndex": 0,
      "solution": "Only a **thermocouple** (such as Type K, S, R, or B) routinely measures temperatures beyond $1{,}000^\\circ\\text{C}$, and its Seebeck junction produces its own millivolt EMF without external excitation (paired with cold-junction compensation at the terminal block). Therefore, **Choice A** is correct. Choice B fails because NTC thermistors are strongly nonlinear and typically degrade well below $300\\text{–}400^\\circ\\text{C}$. Choice C fails because RTDs are passive resistive devices needing external excitation and standard probes top out near $600\\text{–}850^\\circ\\text{C}$. Choice D fails because silicon IC sensors (such as LM35) cannot survive above roughly $150^\\circ\\text{C}$.",
      "calculatorTip": "Max temperature ladder: Silicon IC ($\\sim 150^\\circ\\text{C}$) $<$ Thermistor ($\\sim 300^\\circ\\text{C}$) $<$ RTD ($\\sim 600\\text{–}850^\\circ\\text{C}$) $<$ **Thermocouple** ($>1{,}500^\\circ\\text{C}$).",
      "trap": "Remember: **Thermocouple** = active & highest range; **RTD** = passive PTC & most linear; **Thermistor** = passive NTC & highest sensitivity.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-10",
      "number": 10,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Active Sensor Limitation",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Why is a **piezoelectric** crystal transducer ideal for dynamic turbine-bearing vibration sensing, yet unsuitable for measuring a **static (steady DC)** load on a weighbridge?",
      "choices": [
        "Piezoelectric crystals need a high-frequency AC bridge carrier that filters out steady DC loads",
        "A steady static force produces zero elastic mechanical strain inside quartz or PZT crystals",
        "Piezoelectric materials suffer ferromagnetic hysteresis whenever loaded below $10\\text{ Hz}$",
        "The finite electric charge generated by a static force leaks away through circuit resistance, returning output to zero"
      ],
      "answerIndex": 3,
      "solution": "A piezoelectric crystal acts like a tiny charged capacitor ($q = d \\cdot F$). Under a steady static force, once the initial charge drains away through finite crystal leakage and amplifier input resistance, no further charge is produced and the output voltage decays to zero. Therefore, **Choice D** is correct. Choice A fails because piezoelectric crystals are active (self-generating) transducers that require no external bridge carrier. Choice B fails because a static load does initially strain the crystal and displace charge, which then bleeds off over time. Choice C fails because piezoelectric crystals are dielectric ceramics/quartz, not ferromagnetic cores, and discharge leakage is the true DC limit.",
      "calculatorTip": "Sensor rule: **Piezoelectric** = dynamic vibration/shock ONLY; **Strain-gauge load cell** = static DC & dynamic weight.",
      "trap": "Do not confuse **piezoelectric** (active dynamic charge generator) with **piezoresistive** strain gauge (passive, reads static DC).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-11",
      "number": 11,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Industrial Telemetry Standard",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Why do industrial process plants standardize on a **$4\\text{–}20\\text{ mA}$ DC current loop** instead of a $0\\text{–}10\\text{ V}$ voltage loop or a $0\\text{–}20\\text{ mA}$ current loop for long-distance field transmitters?",
      "choices": [
        "Current loops double cable insulation voltage ratings and transmit AC motor power over the same wires",
        "Offsetting zero to $4\\text{ mA}$ eliminates analog-to-digital conversion and removes all thermal noise",
        "It cancels long-cable $IR$ drop and uses $4\\text{ mA}$ live zero to flag broken wires ($0\\text{ mA}$)",
        "Current signals propagate faster than voltage signals and require no twisted-pair EMI shielding"
      ],
      "answerIndex": 2,
      "solution": "By Kirchhoff's Current Law, series current is identical from transmitter to PLC regardless of long cable resistance (avoiding $IR$ attenuation), and setting `0%` to **`4 mA` (live zero)** lets the controller immediately flag a broken wire or dead sensor (`0 mA`). Therefore, **Choice C** is correct. Choice A fails because instrument loops carry low-power DC telemetry signals, not high-voltage AC motor power. Choice B fails because PLCs still sample the loop voltage across a precision resistor via an ADC, and thermal noise is never zero. Choice D fails because electrical propagation speed is governed by cable permittivity, and industrial loops still use shielded twisted pairs.",
      "calculatorTip": "Quick check: `4 mA` = 0%, `12 mA` = 50%, `20 mA` = 100%, and `< 3.8 mA` / `0 mA` = wire-break fault!",
      "trap": "A `0–20 mA` loop avoids $IR$ drop too, but CANNOT tell a broken cable (`0 mA`) apart from a valid `0%` level.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-12",
      "number": 12,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Bridge Compensation",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "To cancel ambient temperature drift in a single-active-gauge **Wheatstone strain-gauge bridge**, where must an identical unstrained **dummy gauge** be mounted and connected?",
      "choices": [
        "Bonded directly onto the loaded steel beam and wired in parallel with the active strain gauge",
        "Mounted on an unstrained coupon of the same metal at the same temperature and wired in an adjacent bridge arm",
        "Kept inside a constant $0^\\circ\\text{C}$ ice bath and wired in the opposite diagonal bridge arm",
        "Connected in series with the DC excitation supply to limit self-heating bridge current"
      ],
      "answerIndex": 1,
      "solution": "Wheatstone bridge balance depends on the ratio of **adjacent** arms. Putting an unstrained dummy gauge on identical metal at the same ambient temperature in an **adjacent** arm exposes both arms to identical thermal drift $+\\Delta R_T$, which cancels out while mechanical strain shifts only the active arm. Therefore, **Choice B** is correct. Choice A fails because bonding it to the stressed beam strains the dummy gauge too, canceling the desired mechanical signal. Choice C fails because an ice bath does not track ambient drift, and placing it in the opposite diagonal arm adds thermal errors instead of canceling them. Choice D fails because a series supply resistor only drops bridge excitation voltage and cannot cancel unbalanced thermal drift in the active arm.",
      "calculatorTip": "Bridge symmetry rule: **adjacent** arms cancel common changes (temperature); **opposite** arms reinforce them!",
      "trap": "Wiring the dummy gauge in the **opposite** arm doubles temperature error instead of eliminating it.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-13",
      "number": 13,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "ADC Architecture",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Why do precision benchtop and handheld **Digital Multimeters (DMMs)** typically employ a **dual-slope integrating ADC** rather than a Flash ADC?",
      "choices": [
        "Integrating over a full $50/60\\text{ Hz}$ mains cycle averages out AC line hum and cancels clock/capacitor tolerances",
        "Dual-slope ADCs complete conversions in nanoseconds using $2^n - 1$ parallel comparators",
        "Flash ADCs cannot digitize steady DC voltages because comparators respond only to AC edges",
        "Dual-slope ADCs eliminate quantization step error completely by keeping the readout purely analog"
      ],
      "answerIndex": 0,
      "solution": "A **dual-slope ADC** integrates the input over an exact multiple of the power-line period (e.g., $16.67\\text{ ms}$ at $60\\text{ Hz}$), driving symmetric AC power-line interference to zero—and because the same $R$, $C$, and clock run both integration phases, long-term drift cancels. Therefore, **Choice A** is correct. Choice B fails because using $2^n - 1$ parallel comparators for nanosecond speed describes a Flash ADC, not a dual-slope ADC. Choice C fails because Flash ADCs digitize both DC and wideband signals routinely—their drawbacks are high cost, power, and noise sensitivity. Choice D fails because every ADC produces discrete digital counts with finite $\\pm\\frac{1}{2}\\,\\text{LSB}$ quantization error.",
      "calculatorTip": "ADC match: **Flash** = fastest (oscilloscopes); **SAR** = balanced (MCUs); **Dual-Slope** = best hum rejection & accuracy (DMMs).",
      "trap": "DMMs intentionally prioritize noise rejection and accuracy over megasample speed.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-14",
      "number": 14,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Full-Scale Error Scaling",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A $0\\text{–}500\\text{ V}$ analog voltmeter is rated at a guaranteed accuracy of $\\pm 2.0\\%$ of **full-scale deflection**. What is the worst-case percentage limiting error when the meter reads $125\\text{ V}$?",
      "choices": [
        "$\\pm 2.0\\%$",
        "$\\pm 0.5\\%$",
        "$\\pm 8.0\\%$",
        "$\\pm 4.0\\%$"
      ],
      "answerIndex": 2,
      "solution": "Compute the fixed full-scale error bound first: $$\\Delta_{\\max} = \\pm 0.02 \\times 500\\text{ V} = \\pm 10.0\\text{ V}$$ Divide by the actual $125\\text{ V}$ reading: $$\\%\\,\\text{Error} = \\frac{10.0}{125} \\times 100\\% = \\pm 8.0\\%$$ Therefore, **Choice C** is correct. Choice A fails because that applies only at full scale ($500\\text{ V}$), ignoring how a fixed $\\pm 10\\text{ V}$ band magnifies at lower readings. Choice B fails because it wrongly divides $2.0\\%$ by $4$ instead of multiplying by $\\text{FS}/M = 500/125 = 4$. Choice D fails because that corresponds to a half-scale reading ($250\\text{ V}$), not a quarter-scale reading ($125\\text{ V}$).",
      "calculatorTip": "Press `2.0 × 500 ÷ 125 = 8.0%`. Quarter-scale reading quadruples the full-scale percentage error!",
      "trap": "Never multiply a full-scale accuracy rating by the partial reading—always multiply by **full scale** first.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-15",
      "number": 15,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Limiting Error Propagation",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "Power dissipated in a resistive load is found via $P = I^2 R$ using measured values $I = 5.0\\text{ A} \\pm 1.5\\%$ and $R = 40\\,\\Omega \\pm 2.0\\%$. What are the nominal power and worst-case limiting error?",
      "choices": [
        "$1{,}000\\text{ W} \\pm 3.5\\%$",
        "$1{,}000\\text{ W} \\pm 5.0\\%$",
        "$1{,}000\\text{ W} \\pm 4.25\\%$",
        "$1{,}000\\text{ W} \\pm 3.6\\%$"
      ],
      "answerIndex": 1,
      "solution": "Nominal power is $P = (5.0)^2(40) = 1{,}000\\text{ W}$. For worst-case limiting error of $P = I^2 R$, weight each relative error by its exponent magnitude: $$e_P = 2\\,e_I + e_R = 2(1.5\\%) + 2.0\\% = \\pm 5.0\\%$$ Therefore, **Choice B** is correct. Choice A fails because it simply adds $1.5\\% + 2.0\\%$ and omits the exponent factor of $2$ from $I^2$. Choice C fails because it wrongly squares the percentage ($1.5^2 = 2.25\\%$) instead of multiplying $1.5\\%$ by the exponent $2$. Choice D fails because it computes root-sum-square $\\sqrt{3^2 + 2^2}$ (statistical uncertainty) rather than worst-case limiting error.",
      "calculatorTip": "Type `2 × 1.5 + 2.0 = 5.0%` (which equals $\\pm 50\\text{ W}$ on $1{,}000\\text{ W}$).",
      "trap": "An exponent of $2$ in $I^2 R$ **doubles** the percentage error of $I$—it never squares the percentage!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-16",
      "number": 16,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Ammeter Shunt Sizing",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A PMMC meter movement has internal coil resistance $R_m = 45\\,\\Omega$ and full-scale deflection current $I_{\\text{FS}} = 2\\text{ mA}$. What parallel shunt resistance $R_{\\text{sh}}$ extends its range to $100\\text{ mA}$?",
      "choices": [
        "$0.900\\,\\Omega$",
        "$2.205\\,\\Omega$",
        "$0.455\\,\\Omega$",
        "$0.918\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Find the range multiplying factor $m = I_{\\text{new}} / I_{\\text{FS}} = 100\\text{ mA} / 2\\text{ mA} = 50$. Then compute the parallel shunt: $$R_{\\text{sh}} = \\frac{R_m}{m - 1} = \\frac{45}{50 - 1} = \\frac{45}{49} \\approx 0.918\\,\\Omega$$ Therefore, **Choice D** is correct. Choice A fails because it divides $R_m$ by $m = 50$ ($45/50$) and forgets to subtract $1$ for the $2\\text{ mA}$ carried by the coil. Choice B fails because it computes $45 \\times 49 / 1{,}000$ by misplacing the decimal and inverting the shunt ratio. Choice C fails because it uses $I_{\\text{FS}} = 1\\text{ mA}$ ($m = 100 \\implies 45/99 \\approx 0.455\\,\\Omega$) instead of the stated $2\\text{ mA}$ movement.",
      "calculatorTip": "Press `45 ÷ (100 ÷ 2 - 1) = 0.9184`.",
      "trap": "Watch the `$m - 1$` denominator: the shunt carries $98\\text{ mA}$, not the full $100\\text{ mA}$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-17",
      "number": 17,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Voltmeter Multiplier Sizing",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A PMMC movement rated at $I_{\\text{FS}} = 50\\,\\mu\\text{A}$ and coil resistance $R_m = 1{,}200\\,\\Omega$ is to be converted into a $0\\text{–}150\\text{ V}$ DC voltmeter. What series multiplier resistance $R_s$ is required?",
      "choices": [
        "$2.9988\\text{ M}\\Omega$",
        "$3.0000\\text{ M}\\Omega$",
        "$3.0012\\text{ M}\\Omega$",
        "$0.2988\\text{ M}\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "First find voltmeter sensitivity $S = 1 / I_{\\text{FS}} = 1 / (50 \\times 10^{-6}) = 20{,}000\\,\\Omega/\\text{V}$. Total resistance at $150\\text{ V}$ is $R_{\\text{tot}} = S V_{\\text{FS}} = 3{,}000{,}000\\,\\Omega$. Subtract coil resistance $R_m$: $$R_s = 3{,}000{,}000 - 1{,}200 = 2{,}998{,}800\\,\\Omega = 2.9988\\text{ M}\\Omega$$ Therefore, **Choice A** is correct. Choice B fails because it gives total voltmeter resistance $S V_{\\text{FS}} = 3.0\\text{ M}\\Omega$ without subtracting the $1{,}200\\,\\Omega$ coil resistance $R_m$. Choice C fails because it adds $R_m$ instead of subtracting $R_m$ from total required resistance $V_{\\text{FS}}/I_{\\text{FS}}$. Choice D fails because it drops a power of ten when converting $50\\,\\mu\\text{A}$ ($50 \\times 10^{-6}\\text{ A}$) into amps.",
      "calculatorTip": "Press `150 ÷ 50E-6 - 1200 = 2998800` ($2.9988\\text{ M}\\Omega$).",
      "trap": "Always subtract internal movement resistance $R_m$ from $V_{\\text{FS}}/I_{\\text{FS}}$ to get the external multiplier $R_s$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-18",
      "number": 18,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Voltmeter Loading Calculation",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A $36\\text{ V}$ DC source feeds a $30\\text{ k}\\Omega$ resistor in series with a $60\\text{ k}\\Omega$ resistor. An analog voltmeter rated at $1{,}000\\,\\Omega/\\text{V}$ on its $30\\text{ V}$ range is connected across the $60\\text{ k}\\Omega$ resistor. What voltage does the meter display, and what is the percentage loading error?",
      "choices": [
        "$24.0\\text{ V}$ ($0.0\\%$ error)",
        "$18.0\\text{ V}$ ($-25.0\\%$ error)",
        "$12.0\\text{ V}$ ($-50.0\\%$ error)",
        "$14.4\\text{ V}$ ($-40.0\\%$ error)"
      ],
      "answerIndex": 3,
      "solution": "Unloaded true voltage across the $60\\text{ k}\\Omega$ resistor is $V_{\\text{true}} = 36 \\times \\frac{60}{30 + 60} = 24.0\\text{ V}$. On the $30\\text{ V}$ range, the meter's input resistance is $R_v = 1{,}000 \\times 30 = 30\\text{ k}\\Omega$. Paralleling $R_v$ with $60\\text{ k}\\Omega$ gives $R_{\\text{eq}} = \\frac{60 \\times 30}{60 + 30} = 20\\text{ k}\\Omega$. Thus: $$V_{\\text{meas}} = 36 \\times \\frac{20}{30 + 20} = 14.4\\text{ V}, \\quad \\%\\,\\text{Error} = \\frac{14.4 - 24.0}{24.0} \\times 100\\% = -40.0\\%$$ Therefore, **Choice D** is correct. Choice A fails because that is the ideal unloaded divider voltage, ignoring the meter's $30\\text{ k}\\Omega$ parallel load. Choice B fails because it uses $R_v = 60\\text{ k}\\Omega$ (giving $60\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega = 30\\text{ k}\\Omega \\implies 36 \\times 30/60 = 18.0\\text{ V}$) instead of $R_v = 1{,}000 \\times 30 = 30\\text{ k}\\Omega$. Choice C fails because it assumes the meter cuts the unloaded voltage in half by forgetting the $30\\text{ k}\\Omega$ upper series resistor.",
      "calculatorTip": "Press `60×30÷(60+30) = 20`, then `36×20÷(30+20) = 14.4`, then `(14.4-24)÷24×100 = -40%`.",
      "trap": "Remember to multiply sensitivity by the **selected range** ($30\\text{ V}$), NOT by the source voltage ($36\\text{ V}$) or unloaded voltage ($24\\text{ V}$)!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-19",
      "number": 19,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Maxwell-Wien AC Bridge",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A balanced **Maxwell-Wien bridge** measures an unknown coil ($R_x$ in series with $L_x$) using ratio arms $R_2 = 4\\text{ k}\\Omega$ and $R_3 = 8\\text{ k}\\Omega$, opposite a parallel standard arm with $R_1 = 16\\text{ k}\\Omega$ and $C_1 = 0.05\\,\\mu\\text{F}$. Find $L_x$ and $R_x$.",
      "choices": [
        "$L_x = 0.8\\text{ H},\\; R_x = 4.0\\text{ k}\\Omega$",
        "$L_x = 1.6\\text{ H},\\; R_x = 8.0\\text{ k}\\Omega$",
        "$L_x = 1.6\\text{ H},\\; R_x = 2.0\\text{ k}\\Omega$",
        "$L_x = 0.4\\text{ H},\\; R_x = 2.0\\text{ k}\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "In a balanced Maxwell-Wien bridge, $\\mathbf{Z}_x = R_2 R_3 \\mathbf{Y}_1 = R_2 R_3\\left(\\frac{1}{R_1} + j\\omega C_1\\right)$. Equating real and imaginary terms gives: $$R_x = \\frac{R_2 R_3}{R_1} = \\frac{(4\\text{ k}\\Omega)(8\\text{ k}\\Omega)}{16\\text{ k}\\Omega} = 2.0\\text{ k}\\Omega, \\quad L_x = R_2 R_3 C_1 = (4\\times 10^3)(8\\times 10^3)(0.05\\times 10^{-6}) = 1.6\\text{ H}$$ Therefore, **Choice C** is correct. Choice A fails because it halves the inductance product $R_2 R_3 C_1$ and doubles $R_x$ (using $R_3^2 / R_1 = 4.0\\text{ k}\\Omega$ instead of $R_2 R_3 / R_1 = 2.0\\text{ k}\\Omega$). Choice B fails because it correctly computes $L_x$ but computes $R_x = R_1 R_2 / R_3$ instead of $R_2 R_3 / R_1$. Choice D fails because it wrongly divides $R_2 R_3 C_1$ by $4$, misremembering the Maxwell inductance product.",
      "calculatorTip": "Press `4000 × 8000 × 0.05E-6 = 1.6 H` and `4000 × 8000 ÷ 16000 = 2000 ohm`.",
      "trap": "Notice frequency $\\omega$ cancels completely in a Maxwell-Wien bridge—never invent a frequency to solve it!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-20",
      "number": 20,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Strain Gauge Reverse Solve",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A $350\\,\\Omega$ metallic foil strain gauge with gauge factor $\\text{GF} = 2.0$ increases in resistance by $\\Delta R = +0.56\\,\\Omega$ when bonded to a loaded aluminum strut. What axial strain $\\varepsilon$ is the strut experiencing?",
      "choices": [
        "$1{,}600\\,\\mu\\varepsilon$",
        "$800\\,\\mu\\varepsilon$",
        "$3{,}200\\,\\mu\\varepsilon$",
        "$400\\,\\mu\\varepsilon$"
      ],
      "answerIndex": 1,
      "solution": "Rearranging the gauge-factor definition $\\text{GF} = \\frac{\\Delta R / R}{\\varepsilon}$ for strain $\\varepsilon$: $$\\varepsilon = \\frac{\\Delta R}{R \\cdot \\text{GF}} = \\frac{0.56}{350 \\times 2.0} = \\frac{0.56}{700} = 0.0008 = 800 \\times 10^{-6} = 800\\,\\mu\\varepsilon$$ Therefore, **Choice B** is correct. Choice A fails because it forgets to divide by the gauge factor $\\text{GF} = 2.0$, computing only $\\Delta R / R$. Choice C fails because it multiplies by $\\text{GF} = 2.0$ instead of dividing by $\\text{GF}$. Choice D fails because it divides by $2$ an extra time (effectively using $\\text{GF} = 4.0$).",
      "calculatorTip": "Press `0.56 ÷ (350 × 2) = 8E-4`, which is `800 microstrain` ($1\\,\\mu\\varepsilon = 10^{-6}$).",
      "trap": "Do not confuse fractional resistance change $\\Delta R/R = 1{,}600\\times 10^{-6}$ with mechanical strain $\\varepsilon = (\\Delta R/R)/\\text{GF}$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-21",
      "number": 21,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "ADC Resolution & Quantization",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "A $12$-bit analog-to-digital converter (ADC) digitizes a $0\\text{ to }10.24\\text{ V}$ substation sensor channel. What are its step resolution ($1\\text{ LSB}$) and maximum rounding quantization error ($\\pm\\frac{1}{2}\\text{ LSB}$)?",
      "choices": [
        "$5.00\\text{ mV/step}$ and $\\pm 2.50\\text{ mV}$",
        "$2.50\\text{ mV/step}$ and $\\pm 2.50\\text{ mV}$",
        "$1.25\\text{ mV/step}$ and $\\pm 0.625\\text{ mV}$",
        "$2.50\\text{ mV/step}$ and $\\pm 1.25\\text{ mV}$"
      ],
      "answerIndex": 3,
      "solution": "A $12$-bit ADC divides the $10.24\\text{ V}$ span into $2^{12} = 4{,}096$ discrete steps: $$\\Delta V_{\\text{LSB}} = \\frac{10.24\\text{ V}}{4{,}096} = 0.0025\\text{ V} = 2.50\\text{ mV/step}$$ Maximum rounding quantization error is half of one step: $\\pm\\frac{1}{2}(2.50\\text{ mV}) = \\pm 1.25\\text{ mV}$. Therefore, **Choice D** is correct. Choice A fails because it uses $2^{11} = 2{,}048$ levels instead of $2^{12} = 4{,}096$ levels. Choice B fails because it correctly computes $1\\text{ LSB}$ but forgets the $\\frac{1}{2}$ factor for maximum rounding quantization error. Choice C fails because it uses $2^{13} = 8{,}192$ levels instead of $2^{12} = 4{,}096$ levels.",
      "calculatorTip": "Press `10.24 ÷ 2^12 = 0.0025 V = 2.50 mV`, then halve it for `±1.25 mV`.",
      "trap": "Remember $2^{10} = 1{,}024$, so $2^{12} = 4{,}096$—and maximum rounding error is always $\\pm 0.5\\,\\text{LSB}$, not $\\pm 1\\,\\text{LSB}$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-22",
      "number": 22,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Oscilloscope Lissajous Ratio",
      "sourceTag": "PRC 2024-40 Topic H — Instrumentation",
      "prompt": "In oscilloscope X-Y mode, a known $200\\text{ Hz}$ sine wave drives the horizontal (X) input while an unknown sine wave drives the vertical (Y) input. The stationary Lissajous figure touches a **horizontal** top tangent line at **$3$ points** and a **vertical** side tangent line at **$2$ points**. What is the unknown frequency $f_y$?",
      "choices": [
        "$300\\text{ Hz}$",
        "$133.3\\text{ Hz}$",
        "$600\\text{ Hz}$",
        "$400\\text{ Hz}$"
      ],
      "answerIndex": 0,
      "solution": "The Lissajous frequency ratio equals the ratio of horizontal-line tangencies to vertical-line tangencies: $$\\frac{f_y}{f_x} = \\frac{N_{\\text{horizontal}}}{N_{\\text{vertical}}} = \\frac{3}{2} \\implies f_y = 200\\text{ Hz} \\times \\frac{3}{2} = 300\\text{ Hz}$$ Therefore, **Choice A** is correct. Choice B fails because it inverts the ratio to $2/3$ ($200 \\times 2/3$), confusing horizontal and vertical tangency counts. Choice C fails because it multiplies $200\\text{ Hz}$ by $3$ and forgets to divide by the $2$ vertical tangencies. Choice D fails because it multiplies $200\\text{ Hz}$ by the $2$ vertical tangencies instead of applying the $3:2$ ratio.",
      "calculatorTip": "Press `200 × 3 ÷ 2 = 300 Hz`. Remember: $f_y / f_x = N_{\\text{horiz}} / N_{\\text{vert}}$.",
      "trap": "Do not flip the fraction! More peaks along the top horizontal line mean $f_y$ is oscillating **faster** than $f_x$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ]
    },
    {
      "id": "oeeic-23",
      "number": 23,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Feedback Tradeoffs",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "Adding **negative feedback** around a stable industrial amplifier or motor plant provides major performance gains at one key engineering cost. Which statement correctly describes BOTH a major benefit and the chief tradeoff?",
      "choices": [
        "It increases overall DC voltage gain dramatically, but slows down the closed-loop time constant",
        "It cuts sensitivity to drift and disturbances, but lowers gain and adds instability risk",
        "It guarantees absolute closed-loop stability for any gain $K$, but narrows usable signal bandwidth",
        "It eliminates the need for any output sensor hardware, but amplifies internal plant distortion"
      ],
      "answerIndex": 1,
      "solution": "Negative feedback lowers parameter sensitivity by $1/(1+GH)$, rejects load disturbances, linearizes distortion, and widens bandwidth—at the expense of reduced forward gain, added sensor hardware, and the **risk of instability** if loop phase lag reaches $-180^\\circ$ while gain exceeds $1$. Therefore, **Choice B** is correct. Choice A fails because negative feedback actually lowers overall gain ($G/(1+GH)$) and speeds up (shortens) the time constant of a first-order plant. Choice C fails because high negative-feedback gain can drive a 3rd-order loop unstable, and negative feedback widens rather than narrows bandwidth. Choice D fails because closed-loop feedback specifically requires a feedback sensor and suppresses rather than amplifies plant distortion.",
      "calculatorTip": "Closed-loop motto: **better accuracy, less sensitivity, wider bandwidth—but watch out for instability!**",
      "trap": "Open-loop control can never make a stable plant oscillate uncontrollably, whereas excessive negative-feedback gain can!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-24",
      "number": 24,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "System Type vs. Order",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A unity negative-feedback control loop has open-loop transfer function $G(s) = \\frac{10(s + 2)}{s(s + 4)(s + 6)}$. What are its **System Type** and **System Order**?",
      "choices": [
        "Type 3 and Order 1",
        "Type 0 and Order 3",
        "Type 1 and Order 3",
        "Type 1 and Order 2"
      ],
      "answerIndex": 2,
      "solution": "**System Type** counts only the open-loop poles located strictly at the origin ($s = 0$): the single factor $s$ gives **Type 1**. **System Order** counts the total degree of the denominator polynomial $s(s+4)(s+6) = s^3 + 10s^2 + 24s$: degree 3 gives **Order 3**. Therefore, **Choice C** is correct. Choice A fails because it swaps the definitions of System Type (integrators at $s=0$) and System Order (total poles). Choice B fails because it overlooks the standalone factor of $s$ in the denominator, which places one pole right at the origin. Choice D fails because it counts only the two nonzero poles ($-4$ and $-6$) and omits the origin pole when finding total order.",
      "calculatorTip": "Quick count: **Type** = power of bare $s$ at origin ($1$); **Order** = highest power of $s$ in denominator ($3$).",
      "trap": "The numerator zero $(s+2)$ affects transient response and gain constant, NOT System Type or System Order!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-25",
      "number": 25,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Final Value Theorem Trap",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "An engineer computes $K_p = \\lim_{s\\to 0} G(s) = -4$ for a unity negative-feedback loop and plugs it into $e_{ss} = \\frac{1}{1+K_p}$ to claim a finite unit-step steady-state error of $-0.333$, even though the closed-loop characteristic equation has a pole at $s = +2$. Why is that calculation invalid?",
      "choices": [
        "The formula $1/(1+K_p)$ applies only to Type-1 ramp inputs and never to unit-step inputs",
        "Negative values of $K_p$ must be replaced with $|K_p|$ before evaluating steady-state error",
        "The Final Value Theorem requires closed-loop stability; an RHP pole makes error grow unbounded",
        "Steady-state error formulas require computing the limit as $s \\to \\infty$ instead of $s \\to 0$"
      ],
      "answerIndex": 2,
      "solution": "Static error constants ($K_p, K_v, K_a$) derive from the **Final Value Theorem**, which is valid ONLY when the closed-loop system is **asymptotically stable**. A closed-loop pole at $s = +2$ causes $e(t) \\propto e^{+2t} \\to \\infty$, so any finite number from $1/(1+K_p)$ is completely bogus. Therefore, **Choice C** is correct. Choice A fails because the expression $1/(1+K_p)$ is indeed the step-error formula for stable Type-0 systems—instability is why it fails here. Choice B fails because taking an absolute value cannot cure an unstable right-half-plane closed-loop pole at $s = +2$. Choice D fails because $s \\to \\infty$ belongs to the Initial Value Theorem ($t \\to 0^+$), whereas $s \\to 0$ is for final value ($t \\to \\infty$).",
      "calculatorTip": "Golden rule before computing $e_{ss}$: **always confirm closed-loop stability first**!",
      "trap": "Exams love hiding a positive RHP closed-loop pole inside an easy-looking $e_{ss}$ question to test whether you check stability.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-26",
      "number": 26,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "s-Plane Pole Geometry",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A compensator moves a second-order system's dominant complex-conjugate closed-loop poles **horizontally to the left** in the $s$-plane (increasing real attenuation $\\sigma = \\zeta\\omega_n$ while keeping damped frequency $\\omega_d$ constant). How do **settling time $T_s$**, **peak time $T_p$**, and **percent overshoot $\\%\\text{OS}$** change?",
      "choices": [
        "Settling time $T_s$ decreases, percent overshoot $\\%\\text{OS}$ decreases, and peak time $T_p$ stays constant",
        "Settling time $T_s$ decreases, percent overshoot $\\%\\text{OS}$ stays constant, and peak time $T_p$ decreases",
        "Settling time $T_s$ increases, percent overshoot $\\%\\text{OS}$ decreases, and peak time $T_p$ increases",
        "Settling time $T_s$ stays constant, percent overshoot $\\%\\text{OS}$ increases, and peak time $T_p$ decreases"
      ],
      "answerIndex": 0,
      "solution": "In the $s$-plane, $T_s \\approx 4/\\sigma$ shrinks as poles move left ($\\sigma$ rises), $T_p = \\pi/\\omega_d$ stays strictly **constant** because vertical height $\\omega_d$ did not change, and moving left reduces angle $\\theta = \\arctan(\\omega_d/\\sigma)$, raising $\\zeta = \\cos\\theta$ and cutting **$\\%\\text{OS}$**. Therefore, **Choice A** is correct. Choice B fails because constant $\\%\\text{OS}$ requires moving along a fixed radial ray (fixed $\\zeta$), not horizontally; fixed $\\omega_d$ keeps $T_p = \\pi/\\omega_d$ unchanged. Choice C fails because moving farther left increases $\\sigma$, which makes $T_s \\approx 4/\\sigma$ shorter (faster), not longer. Choice D fails because moving left reduces the pole angle from the negative real axis, raising $\\zeta$ and cutting overshoot while shrinking $T_s$.",
      "calculatorTip": "s-Plane map: **Left** = faster $T_s$; **Up/Down** = faster $T_p$; **Closer to negative real axis** = higher $\\zeta$ & lower $\\%\\text{OS}$.",
      "trap": "Remember: horizontal pole shift keeps **$\\omega_d$ and $T_p$ fixed** while improving BOTH $T_s$ and $\\%\\text{OS}$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-27",
      "number": 27,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Damping Classification",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A precision robotic wafer handler must move to a new position as **quickly as possible without ANY overshoot** past the target stop. Which second-order damping condition meets this exact requirement?",
      "choices": [
        "Underdamped ($\\zeta = 0.707$, complex-conjugate poles at $\\pm 45^\\circ$)",
        "Overdamped ($\\zeta = 1.5$, two distinct negative real poles)",
        "Undamped ($\\zeta = 0$, pure imaginary poles on the $j\\omega$-axis)",
        "Critically damped ($\\zeta = 1$, two repeated negative real poles)"
      ],
      "answerIndex": 3,
      "solution": "**Critical damping ($\\zeta = 1$)** sits on the exact boundary between oscillatory underdamped response ($\\zeta < 1$, which overshoots) and sluggish overdamped response ($\\zeta > 1$), delivering the **fastest possible zero-overshoot** step response. Therefore, **Choice D** is correct. Choice A fails because although $\\zeta = 0.707$ gives fast rise time, it still exhibits $\\approx 4.3\\%$ overshoot past the target. Choice B fails because overdamped motion has zero overshoot but settles more sluggishly than critical damping due to its slower dominant pole. Choice C fails because zero damping produces sustained $100\\%$ overshoot oscillations that never settle.",
      "calculatorTip": "Damping benchmark: $\\zeta = 0$ (oscillates), $0 < \\zeta < 1$ (overshoots), **$\\zeta = 1$ (fastest without overshoot)**, $\\zeta > 1$ (slower, no overshoot).",
      "trap": "Do not pick $\\zeta = 0.707$ when the prompt explicitly forbids ANY overshoot!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-28",
      "number": 28,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Routh Necessary vs. Sufficient",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A third-order closed-loop characteristic polynomial is $s^3 + 2s^2 + 3s + 20 = 0$. Every coefficient is strictly positive and nonzero. What can you conclude about the system's stability?",
      "choices": [
        "It is strictly stable, because having all positive nonzero coefficients guarantees all LHP roots",
        "Unstable, because positive coefficients are not sufficient for order $\\ge 3$ and $a_2 a_1 < a_0$",
        "It is marginally stable, because all coefficients are positive while the constant term is even",
        "Stability cannot be checked without first factoring all three roots numerically"
      ],
      "answerIndex": 1,
      "solution": "For a monic cubic $s^3 + a_2 s^2 + a_1 s + a_0 = 0$, Routh-Hurwitz requires all coefficients $> 0$ **AND** $a_2 a_1 > a_0$. Here $2(3) = 6 < 20$, giving a negative entry $(6 - 20)/2 = -7$ in the $s^1$ row and **2 sign changes** (2 unstable RHP poles). Therefore, **Choice B** is correct. Choice A fails because that rule is both necessary and sufficient ONLY for 1st- and 2nd-order polynomials, NEVER for order $\\ge 3$. Choice C fails because evenness of the constant term does not put roots on the $j\\omega$-axis; here Routh gives two sign changes (two RHP poles). Choice D fails because the Routh-Hurwitz criterion determines stability exactly from the coefficients without ever solving for the roots.",
      "calculatorTip": "Cubic stability check: all positive AND **inner product $>$ outer product** ($a_2 a_1 > a_3 a_0$).",
      "trap": "All-positive coefficients are **necessary** for every order, but **sufficient** ONLY for 1st- and 2nd-order systems!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-29",
      "number": 29,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Repeated jw-Axis Poles",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "How does the stability of a closed-loop system with **simple (unrepeated)** poles at $s = \\pm j5$ compare with one having **repeated (double)** poles at $s = \\pm j5$ (i.e., denominator $(s^2 + 25)^2$)?",
      "choices": [
        "Simple $j\\omega$ poles are marginally stable; repeated $j\\omega$ poles are unstable ($t\\sin 5t$)",
        "Both systems are marginally stable because neither has any pole strictly in the right-half plane",
        "Both systems are asymptotically stable because their real parts are non-positive ($\\text{Re}(s) \\le 0$)",
        "Simple $j\\omega$ poles are unstable, whereas repeated $j\\omega$ poles cancel each other into marginal stability"
      ],
      "answerIndex": 0,
      "solution": "Unrepeated poles at $s = \\pm j5$ yield a constant-amplitude bounded sinusoid $\\sin(5t)$ (**marginally stable**). Repeating those poles adds a factor of $t$ in the inverse Laplace transform ($t\\sin 5t$), which grows unbounded as $t \\to \\infty$ (**unstable**). Therefore, **Choice A** is correct. Choice B fails because repeated poles on the $j\\omega$-axis generate a $t\\sin(\\omega t)$ time response whose amplitude grows to infinity. Choice C fails because asymptotic stability requires every pole strictly in the open left-half plane ($\\text{Re}(s) < 0$). Choice D fails because it reverses the exact mathematical result: repeating a $j\\omega$-axis pole multiplies the sinusoid by $t$, destabilizing it.",
      "calculatorTip": "Rule: simple $j\\omega$ poles = **marginally stable**; **repeated** $j\\omega$ poles (including $1/s^2$) = **UNSTABLE**!",
      "trap": "Watch for $(s^2 + \\omega^2)^2$ or $1/s^2$: zero RHP poles does NOT guarantee boundedness when $j\\omega$-axis poles repeat.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-30",
      "number": 30,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "PID Integral Action",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "Adding **Integral ($K_i/s$)** action to a proportional-only controller on a stable Type-0 industrial heater loop produces which combination of closed-loop effects?",
      "choices": [
        "Eliminates steady-state step error while simultaneously increasing phase margin and damping ratio",
        "Leaves steady-state step error unchanged while aggressively amplifying high-frequency thermocouple noise",
        "Eliminates steady-state step error by raising System Type to 1, while increasing overshoot and reducing stability margin",
        "Reduces settling time and overshoot by inserting a left-half-plane zero without changing System Type"
      ],
      "answerIndex": 2,
      "solution": "Integral control ($K_i/s$) adds an open-loop pole at $s = 0$, converting a Type-0 plant into **Type 1** so steady-state step error drops to **zero**. Because $1/s$ adds $-90^\\circ$ phase lag, it also tends to raise overshoot, lengthen settling time, and lower relative stability margin. Therefore, **Choice C** is correct. Choice A fails because integral action introduces $-90^\\circ$ of phase lag, which lowers phase margin and increases overshoot. Choice B fails because that describes **Derivative ($K_d$)** action, whereas integral action acts as a low-pass smoother and removes step error. Choice D fails because integral action inserts a **pole at the origin** ($1/s$, raising System Type), slowing settling and adding oscillation.",
      "calculatorTip": "PID cheat key: **$K_i$** = kills steady-state step error, **hurts** overshoot & stability.",
      "trap": "Never claim Integral action improves damping or stability—only Derivative / Lead action adds stabilizing phase lead!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-31",
      "number": 31,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "PID Derivative Action",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "When tuning a PID speed controller, increasing the **Derivative gain ($K_d$)** (while holding $K_p$ and $K_i$ fixed) causes which exact set of effects?",
      "choices": [
        "Eliminates steady-state offset on a Type-0 plant while filtering out high-frequency encoder jitter",
        "Adds damping (less overshoot), leaves steady-state error unchanged, and amplifies sensor noise",
        "Increases overshoot and oscillation while lowering steady-state tracking error to a ramp input",
        "Decreases damping and phase margin while preventing actuator integrator windup during saturation"
      ],
      "answerIndex": 1,
      "solution": "Derivative action responds to the **rate of change** of error ($K_d\\,de/dt$), supplying anticipatory damping that lowers overshoot and improves stability margin. At steady state $de/dt = 0$, so steady-state error is **unchanged**—and because $|j\\omega K_d|$ grows linearly with frequency, high-frequency sensor noise gets amplified. Therefore, **Choice B** is correct. Choice A fails because derivative action vanishes at steady state ($de/dt = 0$) so it cannot remove offset, and it amplifies rather than filters noise. Choice C fails because derivative action adds stabilizing phase lead (reducing overshoot) and does not raise System Type. Choice D fails because derivative action increases (not decreases) damping and phase margin, and does not solve integrator windup.",
      "calculatorTip": "PID cheat key: **$K_d$** = adds damping (less overshoot), **no effect** on $e_{ss}$, **amplifies noise**.",
      "trap": "Practical industrial PID blocks always cascade a low-pass filter with the D-term ($K_d s / (1 + \\tau_f s)$) to tame sensor noise.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-32",
      "number": 32,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Integrator Windup",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "During a large setpoint startup, a motorized control valve hits $100\\%$ fully open yet the PI controller continues integrating the persistent error for minutes, causing severe overshoot once the tank finally warms up. What is this phenomenon called, and how is it prevented?",
      "choices": [
        "Derivative kick; prevented by applying the derivative block only to the reference setpoint signal",
        "Chattering limit cycle; prevented by raising integral gain $K_i$ during valve saturation",
        "Sensor aliasing; prevented by placing a mechanical deadband inside the feedback valve positioner",
        "Integrator windup; prevented using anti-windup clamping or back-calculation whenever the actuator saturates"
      ],
      "answerIndex": 3,
      "solution": "**Integrator windup** happens whenever a physical actuator saturates (valve 100% open or motor at current limit) while the integral accumulator keeps piling up a huge internal backlog. **Anti-windup** logic halts or bleeds off integration the moment actuator saturation is detected. Therefore, **Choice D** is correct. Choice A fails because derivative kick is a brief spike on step changes and is cured by differentiating output, not setpoint. Choice B fails because raising $K_i$ during saturation makes integrator windup dramatically worse. Choice C fails because aliasing is a digital sampling artifact, and mechanical deadband worsens limit cycling rather than fixing windup.",
      "calculatorTip": "Match the two PID pitfalls: **Integrator windup** = actuator saturation backlog; **Derivative kick** = setpoint step spike.",
      "trap": "Watch the symptom: sluggish recovery + huge overshoot right after actuator saturation is the classic signature of **windup**.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-33",
      "number": 33,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Root Locus Shaping",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "In classical root-locus design, how does adding an open-loop **left-half-plane zero** compare with adding an open-loop **left-half-plane pole**?",
      "choices": [
        "Adding a zero pushes the root locus to the right (less stable), whereas adding a pole pulls it to the left",
        "Adding either a zero or a pole strictly shifts the centroid right without altering asymptote angles",
        "A zero pulls the root locus left (more stable), whereas a pole pushes it right (less stable)",
        "Adding a zero eliminates the asymptotes only when the plant already has more zeros than poles"
      ],
      "answerIndex": 2,
      "solution": "An open-loop LHP **zero** (as in PD or Lead compensation) contributes positive phase angle and reduces pole-zero excess $n - m$, bending the root locus **leftward** into the more stable, faster region. Conversely, an open-loop **pole** (as in an integrator) bends the locus **rightward**, degrading stability. Therefore, **Choice C** is correct. Choice A fails because it reverses the exact angle-contribution rule: a zero adds positive phase lead (bending left), while a pole adds negative lag (bending right). Choice B fails because both poles and zeros change $n - m$ and therefore change BOTH the centroid and the asymptote angles. Choice D fails because strictly proper physical plants have $n > m$, and adding a zero reduces $n - m$ by $1$ (e.g., turning 3 asymptotes into 2).",
      "calculatorTip": "Root locus instinct: **Zero** = pulls left (good for stability); **Pole** = pushes right (bad for stability).",
      "trap": "Never confuse open-loop pole addition with moving an existing pole leftward—adding a NEW pole bends the locus right!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-34",
      "number": 34,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Lead vs. Lag Compensator",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A servo position loop already satisfies its steady-state error specification, but its Bode plot shows a sluggish transient response and an unacceptably small Phase Margin of $15^\\circ$. Which passive/active compensator should be added, and where do its pole and zero sit?",
      "choices": [
        "A Lead compensator, with its zero closer to the origin than its pole ($|z| < |p|$)",
        "A Lag compensator, with its zero closer to the origin than its pole ($|z| < |p|$)",
        "A Lag compensator, with its pole closer to the origin than its zero ($|p| < |z|$)",
        "A Lead compensator, with its pole closer to the origin than its zero ($|p| < |z|$)"
      ],
      "answerIndex": 0,
      "solution": "A **Lead compensator** ($G_c(s) = K \\frac{s + z}{s + p}$ with $|z| < |p|$) acts like band-limited PD control: its zero arrives first in frequency, injecting **positive phase lead** near gain crossover $\\omega_{gc}$ to boost Phase Margin and speed up transient response. Therefore, **Choice A** is correct. Choice B fails because a Lag compensator has its **pole** closer to the origin than its zero and improves steady-state error rather than boosting phase margin. Choice C fails because Lag networks inject negative phase lag and slow transients—useful for steady-state error, not for boosting a low $15^\\circ$ PM directly. Choice D fails because placing the pole closer to the origin than the zero creates a Lag network, not a Lead network.",
      "calculatorTip": "Anchor: **Lead** = **z**ero closer to origin (faster, higher PM); **Lag** = **p**ole closer to origin (lower $e_{ss}$).",
      "trap": "Remember: **Lead** fixes transient speed & Phase Margin; **Lag** fixes steady-state error!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-35",
      "number": 35,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Pure Time Delay Effect",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A chemical pipeline adds a pure transport time delay $e^{-sT}$ in series with an open-loop process plant $G(s)$. How does $e^{-j\\omega T}$ affect the open-loop **Bode magnitude plot**, **Bode phase plot**, and **Phase Margin**?",
      "choices": [
        "Magnitude rolls off at $-20\\text{ dB/decade}$, phase stays fixed at $-90^\\circ$, and Phase Margin increases",
        "Magnitude drops by $20\\log_{10}(T)\\text{ dB}$, phase shifts $+\\omega T$, and Phase Margin increases",
        "Both magnitude and phase remain unchanged because delay only shifts the time axis of the step response",
        "Magnitude stays unchanged, phase drops by $-\\omega T\\text{ rad}$, and Phase Margin decreases"
      ],
      "answerIndex": 3,
      "solution": "Evaluating $e^{-sT}$ along $s = j\\omega$ gives $|e^{-j\\omega T}| = 1$ ($0\\text{ dB}$ change at every frequency) and $\\angle e^{-j\\omega T} = -\\omega T\\text{ rad}$ (unbounded linear phase lag as $\\omega$ increases). Because $\\omega_{gc}$ does not move while phase drops by $\\omega_{gc} T$, **Phase Margin strictly shrinks**. Therefore, **Choice D** is correct. Choice A fails because a first-order pole rolls off at $-20\\text{ dB/decade}$ to $-90^\\circ$, whereas $|e^{-j\\omega T}| = 1$ ($0\\text{ dB}$) at every frequency. Choice B fails because time delay never boosts phase or attenuates gain—it leaves magnitude untouched while adding phase lag. Choice C fails because delay leaves gain crossover magnitude unchanged, but linearly adds negative phase lag $-\\omega T$ that can destabilize the loop!",
      "calculatorTip": "Key identity: $|e^{-j\\omega T}| = 1$ ($0\\text{ dB}$), $\\angle e^{-j\\omega T} = -\\omega T \\times (180^\\circ/\\pi)$.",
      "trap": "Transport delay is notorious in process control because it eats Phase Margin without providing any helpful high-frequency gain roll-off!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-36",
      "number": 36,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Non-Unity Closed-Loop Reduction",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A plant with forward transfer function $G(s) = \\frac{15}{s + 3}$ is enclosed in a **negative-feedback** loop having sensor gain $H(s) = 0.2$. What are the closed-loop transfer function $T(s)$, DC gain, and closed-loop pole?",
      "choices": [
        "$T(s) = \\frac{15}{s + 18}$, DC gain $= 0.833$, pole at $s = -18$",
        "$T(s) = \\frac{15}{s + 6}$, DC gain $= 2.5$, pole at $s = -6$",
        "$T(s) = \\frac{15}{s}$, DC gain $= \\infty$, pole at $s = 0$",
        "$T(s) = \\frac{3}{s + 6}$, DC gain $= 0.5$, pole at $s = -6$"
      ],
      "answerIndex": 1,
      "solution": "Apply the negative-feedback formula $T(s) = \\frac{G(s)}{1 + G(s)H(s)}$: $$T(s) = \\frac{\\frac{15}{s+3}}{1 + \\frac{15(0.2)}{s+3}} = \\frac{15}{s + 3 + 3} = \\frac{15}{s + 6}$$ Setting $s = 0$ gives DC gain $15/6 = 2.5$, and setting $s + 6 = 0$ puts the closed-loop pole at $s = -6$. Therefore, **Choice B** is correct. Choice A fails because it mistakenly treats the loop as unity feedback ($H = 1$) instead of $H = 0.2$. Choice C fails because it uses the positive-feedback sign ($1 - GH = 1 - 3/(s+3)$) instead of negative feedback ($1 + GH$). Choice D fails because it wrongly puts $G(s)H(s)$ in the numerator instead of just $G(s)$.",
      "calculatorTip": "Multiply numerator and denominator by $(s+3)$: $15 / [(s+3) + 15(0.2)] = 15 / (s+6)$.",
      "trap": "Remember: $H(s)$ enters ONLY the denominator $1 + G(s)H(s)$, never the numerator of $C(s)/R(s)$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-37",
      "number": 37,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Mason's Gain Non-Touching Loops",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A signal flow graph has one forward path $P_1 = G_1 G_2$ (with $G_1 = 4$, $G_2 = 5$) and two **non-touching** negative feedback loops $L_1 = -G_1 H_1$ (with $H_1 = 0.5$) and $L_2 = -G_2 H_2$ (with $H_2 = 0.2$) that both touch path $P_1$. Using Mason's Gain Formula, find the overall transfer gain $T$.",
      "choices": [
        "$5.00$",
        "$10.00$",
        "$3.33$",
        "$1.67$"
      ],
      "answerIndex": 2,
      "solution": "Evaluate each term: $P_1 = (4)(5) = 20$, $L_1 = -(4)(0.5) = -2$, $L_2 = -(5)(0.2) = -1$. Because $L_1$ and $L_2$ are **non-touching**, include their product $+L_1 L_2 = (-2)(-1) = +2$ in the determinant: $$\\Delta = 1 - (L_1 + L_2) + L_1 L_2 = 1 - (-2 - 1) + 2 = 6$$ Since both loops touch $P_1$, $\\Delta_1 = 1$, giving $T = P_1 \\Delta_1 / \\Delta = 20 / 6 = 3.33$. Therefore, **Choice C** is correct. Choice A fails because it omits the non-touching loop product $+L_1 L_2 = +2$, getting $\\Delta = 1 + 2 + 1 = 4$ and $20/4 = 5.00$. Choice B fails because it subtracts $L_1 L_2$ instead of adding $+L_1 L_2$, giving $\\Delta = 1 + 2 + 1 - 2 = 2$. Choice D fails because it doubles the entire determinant $\\Delta$ to $12$ (giving $20/12 = 1.67$) instead of evaluating $\\Delta = 1 + 2 + 1 + 2 = 6$.",
      "calculatorTip": "Press `20 ÷ (1 + 2 + 1 + 2) = 3.333`. Note: cascade of two isolated loops gives $(4/(1+2)) \\times (5/(1+1)) = (4/3)(5/2) = 10/3 = 3.33$!",
      "trap": "Watch the alternating signs in Mason's $\\Delta = 1 - \\sum L_i + \\sum L_i L_j$: two negative loops give a **positive** product $+L_1 L_2$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-38",
      "number": 38,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Non-Unit Step Steady-State Error",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A stable unity negative-feedback system has open-loop transfer function $G(s) = \\frac{24}{(s + 2)(s + 3)}$. What is its steady-state error $e_{ss}$ for a step input of magnitude $10$, i.e., $r(t) = 10\\,u(t)$?",
      "choices": [
        "$0.20$",
        "$2.50$",
        "$0.00$",
        "$2.00$"
      ],
      "answerIndex": 3,
      "solution": "No pole at $s = 0$ means **Type 0**. Compute the static position error constant: $$K_p = \\lim_{s\\to 0} G(s) = \\frac{24}{(2)(3)} = 4$$ For a step of height $A = 10$: $$e_{ss} = \\frac{A}{1 + K_p} = \\frac{10}{1 + 4} = 2.00$$ Therefore, **Choice D** is correct. Choice A fails because it solves for a **unit** step ($A = 1$) and forgets to scale by the input amplitude $A = 10$. Choice B fails because it computes $A / K_p = 10 / 4$ and forgets the `$1 +$` in the Type-0 denominator $1 + K_p$. Choice C fails because it treats the Type-0 plant as if it contained an open-loop integrator ($1/s$).",
      "calculatorTip": "Press `24 ÷ (2 × 3) = 4`, then `10 ÷ (1 + 4) = 2.0`.",
      "trap": "Two classic traps combined: ALWAYS multiply by step amplitude $A$ ($10$), and NEVER drop the `$1 +$` in $1 + K_p$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-39",
      "number": 39,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Type-1 Ramp Error",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A stable unity negative-feedback tracking servo has open-loop transfer function $G(s) = \\frac{60(s + 2)}{s(s + 4)(s + 5)}$. Calculate its steady-state error $e_{ss}$ to a ramp command $r(t) = 6t\\,u(t)$.",
      "choices": [
        "$1.00$",
        "$0.167$",
        "$0.857$",
        "$2.00$"
      ],
      "answerIndex": 0,
      "solution": "One pole at $s = 0$ means **Type 1**, which tracks a ramp with finite error $A / K_v$. Compute $K_v$: $$K_v = \\lim_{s\\to 0} s\\,G(s) = \\frac{60(2)}{(4)(5)} = \\frac{120}{20} = 6$$ For ramp slope $A = 6$: $$e_{ss} = \\frac{A}{K_v} = \\frac{6}{6} = 1.00$$ Therefore, **Choice A** is correct. Choice B fails because it solves for a unit ramp ($A = 1$) instead of the given ramp slope $A = 6$. Choice C fails because it wrongly uses $6 / (1 + K_v) = 6/7$; Type-1 ramp error is $A / K_v$ with NO `$1 +$`! Choice D fails because it omits the numerator factor $(s + 2) \\to 2$, obtaining $K_v = 3$ instead of $K_v = 6$.",
      "calculatorTip": "Press `60 × 2 ÷ (4 × 5) = 6`, then `6 ÷ 6 = 1.0`.",
      "trap": "Remember: Type-0 step uses $A/(1+K_p)$, while Type-1 ramp uses $A/K_v$ (NO `$1 +$`)—and don't drop numerator constants like $(s+2)$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-40",
      "number": 40,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Second-Order Settling Time",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A closed-loop DC motor positioner has transfer function $T(s) = \\frac{64}{s^2 + 8s + 64}$. Find its undamped natural frequency $\\omega_n$, damping ratio $\\zeta$, and $2\\%$ settling time $T_s$.",
      "choices": [
        "$\\omega_n = 8\\text{ rad/s},\\; \\zeta = 1.00,\\; T_s = 0.50\\text{ s}$",
        "$\\omega_n = 8\\text{ rad/s},\\; \\zeta = 0.50,\\; T_s = 1.00\\text{ s}$",
        "$\\omega_n = 64\\text{ rad/s},\\; \\zeta = 0.50,\\; T_s = 0.125\\text{ s}$",
        "$\\omega_n = 8\\text{ rad/s},\\; \\zeta = 0.50,\\; T_s = 0.75\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "Match $s^2 + 8s + 64$ to $s^2 + 2\\zeta\\omega_n s + \\omega_n^2$: $$\\omega_n = \\sqrt{64} = 8\\text{ rad/s}, \\quad 2\\zeta(8) = 8 \\implies \\zeta = 0.50$$ With attenuation $\\sigma = \\zeta\\omega_n = 4$, the $2\\%$ settling time is: $$T_s(2\\%) \\approx \\frac{4}{\\zeta\\omega_n} = \\frac{4}{4} = 1.00\\text{ s}$$ Therefore, **Choice B** is correct. Choice A fails because it sets $\\zeta\\omega_n = 8$ instead of $2\\zeta\\omega_n = 8$, forgetting the factor of $2$. Choice C fails because it reads $\\omega_n = 64$ instead of taking $\\sqrt{64} = 8\\text{ rad/s}$. Choice D fails because it uses the $5\\%$ criterion ($3 / \\zeta\\omega_n = 0.75\\text{ s}$) instead of the requested $2\\%$ criterion ($4 / \\zeta\\omega_n$).",
      "calculatorTip": "Quick trick: $\\sigma = \\zeta\\omega_n$ is simply **half** of the $s$-coefficient ($8/2 = 4$), so $T_s(2\\%) = 4/4 = 1.00\\text{ s}$!",
      "trap": "Watch both constants: $2\\%$ settling uses **$4/\\sigma$**, while $5\\%$ settling uses **$3/\\sigma$**.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-41",
      "number": 41,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Peak Time & Percent Overshoot",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A standard underdamped second-order control loop has $\\omega_n = 12.5\\text{ rad/s}$ and damping ratio $\\zeta = 0.80$. Compute its **peak time $T_p$** and **percent overshoot $\\%\\text{OS}$**.",
      "choices": [
        "$T_p = 0.251\\text{ s}$ and $\\%\\text{OS} = 1.52\\%$",
        "$T_p = 0.419\\text{ s}$ and $\\%\\text{OS} = 1.52\\%$",
        "$T_p = 0.419\\text{ s}$ and $\\%\\text{OS} = 8.10\\%$",
        "$T_p = 0.314\\text{ s}$ and $\\%\\text{OS} = 4.32\\%$"
      ],
      "answerIndex": 1,
      "solution": "First find damped natural frequency $\\omega_d = \\omega_n\\sqrt{1 - \\zeta^2} = 12.5\\sqrt{1 - 0.64} = 12.5(0.60) = 7.5\\text{ rad/s}$. Then: $$T_p = \\frac{\\pi}{\\omega_d} = \\frac{\\pi}{7.5} \\approx 0.419\\text{ s}, \\quad \\%\\text{OS} = 100\\,e^{-\\frac{0.8\\pi}{0.6}} = 100\\,e^{-4.1888} \\approx 1.52\\%$$ Therefore, **Choice B** is correct. Choice A fails because it computes $T_p = \\pi / \\omega_n$ instead of using the damped frequency $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$. Choice C fails because it omits $\\sqrt{1 - \\zeta^2} = 0.60$ in the overshoot exponent, computing $100\\,e^{-0.8\\pi}$. Choice D fails because it uses $\\sigma = 10$ inside $T_p = \\pi/\\sigma$ and recalls the $\\zeta = 0.707$ overshoot instead of $\\zeta = 0.80$.",
      "calculatorTip": "Press `π ÷ (12.5 × 0.6) = 0.4189` and `100 × e^(-0.8 × π ÷ 0.6) = 1.516%`.",
      "trap": "Notice the 3–4–5 right triangle for $\\zeta = 0.8$: $\\sqrt{1 - 0.8^2} = 0.6$—always use **$\\omega_d$** (not $\\omega_n$) for peak time $T_p$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-42",
      "number": 42,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Routh Critical Gain & Frequency",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "A unity-feedback loop has closed-loop characteristic equation $s^3 + 6s^2 + 12s + K = 0$. Find the stable range of gain $K$ and the oscillation frequency $\\omega$ at the upper stability boundary.",
      "choices": [
        "$0 < K < 72$ and $\\omega = 12.0\\text{ rad/s}$",
        "$0 < K < 18$ and $\\omega = 1.73\\text{ rad/s}$",
        "$0 < K < 72$ and $\\omega = 3.46\\text{ rad/s}$",
        "$0 < K < 36$ and $\\omega = 2.45\\text{ rad/s}$"
      ],
      "answerIndex": 2,
      "solution": "Form the Routh array: $s^3: [1, 12]$; $s^2: [6, K]$; $s^1: [(72 - K)/6, 0]$; $s^0: [K]$. Requiring all first-column entries $> 0$ gives **$0 < K < 72$**. At $K = 72$, the auxiliary polynomial from the $s^2$ row is $6s^2 + 72 = 0 \\implies s^2 = -12 \\implies \\omega = \\sqrt{12} \\approx 3.46\\text{ rad/s}$. Therefore, **Choice C** is correct. Choice A fails because it solves $6s^2 + 72 = 0$ as $\\omega = 12$ and forgets to take the square root $\\sqrt{12}$. Choice B fails because it adds $6 + 12 = 18$ instead of multiplying $a_2 a_1 = 6 \\times 12 = 72$ in the Routh array. Choice D fails because it divides $6 \\times 12$ by $2$ mistakenly when forming the $s^1$ row entry.",
      "calculatorTip": "Cubic check: $K_{\\max} = 6 \\times 12 = 72$, and $\\omega = \\sqrt{12} = 3.464\\text{ rad/s}$.",
      "trap": "Always take the **square root** of $K_{\\max}/a_2$ from the auxiliary equation $a_2 s^2 + K_{\\max} = 0$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-43",
      "number": 43,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Routh RHP Root Count",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "Using the **Routh-Hurwitz criterion**, determine the exact number of closed-loop poles in the open **right-half $s$-plane (RHP)** for the characteristic equation $s^4 + 2s^3 + 3s^2 + 8s + 4 = 0$.",
      "choices": [
        "$2$ RHP poles",
        "$0$ RHP poles (strictly stable)",
        "$1$ RHP pole",
        "$3$ RHP poles"
      ],
      "answerIndex": 0,
      "solution": "Construct the Routh array:\n- $s^4$: $[1,\\; 3,\\; 4]$\n- $s^3$: $[2,\\; 8,\\; 0]$\n- $s^2$: $[(2\\cdot 3 - 1\\cdot 8)/2 = -1,\\; (2\\cdot 4 - 0)/2 = 4]$\n- $s^1$: $[((-1)(8) - 2(4))/(-1) = (-16)/(-1) = +16,\\; 0]$\n- $s^0$: $[4]$\nFirst column is $[+1, +2, -1, +16, +4]$: sign flips from $+2$ to $-1$ (1st change) and from $-1$ to $+16$ (2nd change) $\\implies$ **$2$ RHP poles**. Therefore, **Choice A** is correct. Choice B fails because it only checks that all polynomial coefficients are positive without building the Routh table. Choice C fails because it counts the single negative entry ($-1$) rather than counting the **two sign changes** ($+2 \\to -1$ and $-1 \\to +16$). Choice D fails because it miscalculates the $s^1$ row as negative instead of $(-8 - 8)/(-1) = +16$.",
      "calculatorTip": "Careful with minus signs: `((-1)×8 - 2×4) ÷ (-1) = +16`. Count sign **changes**, not negative entries!",
      "trap": "A single negative entry sandwiched between positive entries ALWAYS creates **2 sign changes** (a complex-conjugate RHP pole pair)!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-44",
      "number": 44,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Root Locus Asymptotes",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "Find the **real-axis centroid $\\sigma_a$** and **asymptote angles $\\theta_a$** for the root locus of $G(s)H(s) = \\frac{K(s + 1)}{s(s + 4)(s + 6)(s + 8)}$.",
      "choices": [
        "$\\sigma_a = -6.33$ and $\\theta_a = 60^\\circ,\\; 180^\\circ,\\; 300^\\circ$",
        "$\\sigma_a = -4.25$ and $\\theta_a = 45^\\circ,\\; 135^\\circ,\\; 225^\\circ,\\; 315^\\circ$",
        "$\\sigma_a = +5.67$ and $\\theta_a = 60^\\circ,\\; 180^\\circ,\\; 300^\\circ$",
        "$\\sigma_a = -5.67$ and $\\theta_a = 60^\\circ,\\; 180^\\circ,\\; 300^\\circ$"
      ],
      "answerIndex": 3,
      "solution": "Open-loop poles ($n = 4$): $0, -4, -6, -8$ ($\\sum p_i = -18$). Open-loop zero ($m = 1$): $-1$ ($\\sum z_j = -1$). Excess is $n - m = 3$: $$\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{n - m} = \\frac{-18 - (-1)}{3} = \\frac{-17}{3} \\approx -5.67$$ Asymptote angles for $n - m = 3$: $\\theta_a = \\frac{(2k+1)180^\\circ}{3} = 60^\\circ, 180^\\circ, 300^\\circ$. Therefore, **Choice D** is correct. Choice A fails because it adds the zero ($-1$) to the pole sum ($-18 - 1 = -19$) instead of subtracting $\\sum z_j$. Choice B fails because it divides by $n = 4$ instead of pole-zero excess $n - m = 4 - 1 = 3$. Choice C fails because it plugs positive pole magnitudes ($+4, +6, +8$) instead of actual LHP pole coordinates ($-4, -6, -8$).",
      "calculatorTip": "Press `(-4 - 6 - 8 - (-1)) ÷ (4 - 1) = -5.667`.",
      "trap": "Watch the double negative when subtracting an LHP zero: `sum(poles) - (-1) = sum(poles) + 1`!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-45",
      "number": 45,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Bode Gain & Phase Margin",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "Frequency-response testing of an open-loop stable minimum-phase plant shows $|G(j\\omega)| = 0.40$ at the phase crossover frequency ($\\angle G = -180^\\circ$) and $\\angle G(j\\omega) = -148^\\circ$ at the gain crossover frequency ($|G| = 1$). Find its **Gain Margin (dB)** and **Phase Margin**.",
      "choices": [
        "$\\text{GM} = -7.96\\text{ dB}$ and $\\text{PM} = +32^\\circ$",
        "$\\text{GM} = +7.96\\text{ dB}$ and $\\text{PM} = +32^\\circ$",
        "$\\text{GM} = +3.98\\text{ dB}$ and $\\text{PM} = +32^\\circ$",
        "$\\text{GM} = +7.96\\text{ dB}$ and $\\text{PM} = -32^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "At phase crossover ($-180^\\circ$): $$\\text{GM}_{\\text{dB}} = -20\\log_{10}(0.40) = 20\\log_{10}(2.5) \\approx +7.96\\text{ dB}$$ At gain crossover ($|G| = 1$): $$\\text{PM} = 180^\\circ + (-148^\\circ) = +32^\\circ$$ Both positive margins confirm closed-loop stability. Therefore, **Choice B** is correct. Choice A fails because it omits the minus sign in $\\text{GM}_{\\text{dB}} = -20\\log_{10}|G|$; $|G| = 0.40 < 1$ means positive safety margin! Choice C fails because it uses $10\\log_{10}$ (power ratio) instead of $20\\log_{10}$ (transfer-function magnitude ratio). Choice D fails because it computes $\\angle G - 180^\\circ$ instead of $180^\\circ + \\angle G(j\\omega_{gc})$.",
      "calculatorTip": "Press `-20 × log(0.40) = +7.959 dB` and `180 - 148 = +32°`.",
      "trap": "Magnitude $< 1$ at $-180^\\circ$ ALWAYS means a **positive** dB Gain Margin (room to turn up gain before instability).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-46",
      "number": 46,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Nyquist Encirclement Stability",
      "sourceTag": "PRC 2024-40 Topic H — Feedback Control",
      "prompt": "An open-loop transfer function $G(s)H(s)$ has **$P = 1$ unstable pole** in the right-half plane. Its complete Nyquist plot encircles the critical point $(-1, j0)$ **once in the counter-clockwise (CCW)** direction without passing through $(-1, j0)$. How many unstable closed-loop poles $Z$ exist, and is the closed loop stable?",
      "choices": [
        "$Z = 0$; the closed-loop system is stable",
        "$Z = 2$; the closed-loop system is unstable",
        "$Z = 1$; the closed-loop system is unstable",
        "$Z = 0$; the closed-loop system is marginally stable"
      ],
      "answerIndex": 0,
      "solution": "In the standard Nyquist stability criterion $Z = N + P$, $N$ counts **clockwise (CW)** encirclements of $(-1, j0)$. One **counter-clockwise** encirclement gives $N = -1$: $$Z = N + P = -1 + 1 = 0$$ With $Z = 0$ right-half-plane closed-loop poles, negative feedback successfully stabilizes the open-loop unstable plant! Therefore, **Choice A** is correct. Choice B fails because it treats a counter-clockwise encirclement as $N = +1$ instead of $N = -1$ in $Z = N + P$. Choice C fails because it ignores the encirclement and assumes an open-loop unstable pole can never be stabilized by feedback. Choice D fails because $Z = 0$ with no crossing of $(-1, j0)$ means strictly zero RHP or $j\\omega$ poles, so it is asymptotically stable.",
      "calculatorTip": "Sign rule in $Z = N + P$: **CW** = positive $N$; **CCW** = negative $N$. For stability we need $N = -P$ (i.e., $P$ CCW loops)!",
      "trap": "Yes—feedback CAN stabilize an open-loop unstable plant (like an inverted pendulum or fighter jet) when $N = -P$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ]
    },
    {
      "id": "oeeic-47",
      "number": 47,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Experimental Design Selection",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "An electrical research team takes $60$ identical new distribution transformers, uses a random number generator to assign $30$ to biodegradable ester cooling oil and $30$ to standard mineral oil, and compares winding hot-spot rise under identical load cycles. Which research design is this?",
      "choices": [
        "Quasi-experimental design, because both groups use transformers from the same manufacturer",
        "Correlational design, because temperature rise is recorded on a continuous numerical scale",
        "True experimental design (manipulated independent variable plus random assignment to groups)",
        "Descriptive case-study design, because only one type of equipment is tested"
      ],
      "answerIndex": 2,
      "solution": "The two defining hallmarks of a **true experimental design** are (1) active manipulation of the independent variable (oil type) and (2) **random assignment** of test units to treatment vs. control groups—giving the strongest basis for causal inference. Therefore, **Choice C** is correct. Choice A fails because matching identical baseline units plus random assignment strengthens a true experiment; quasi-experiments lack random assignment. Choice B fails because correlational studies observe variables without manipulating treatments or randomly assigning groups. Choice D fails because case studies observe naturally occurring instances without controlled random-assignment intervention.",
      "calculatorTip": "Design check: Manipulation + **Random Assignment** = **True Experimental**; Manipulation **without** random assignment = **Quasi-Experimental**.",
      "trap": "Never call a study with random assignment to treatment and control groups 'quasi-experimental' or 'correlational'.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-48",
      "number": 48,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Confounding Variable Trap",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "To test whether anti-soiling glass coating boosts rooftop PV output, an engineer logs an uncoated array during a cloudy monsoon week and then logs a coated array the following sunny week. What type of variable is **solar irradiance / weather**, and what validity does it threaten?",
      "choices": [
        "An independent variable that strengthens external validity",
        "A dependent variable that threatens inter-rater reliability",
        "A nominal moderator that guarantees construct validity",
        "A confounding variable that threatens internal validity"
      ],
      "answerIndex": 3,
      "solution": "Because sunny weather occurred only during the coated-panel test, solar irradiance acts as an uncontrolled rival cause—a **confounding variable**—making it impossible to know whether the coating or the sunlight caused higher output (severely damaging **internal validity**). Therefore, **Choice D** is correct. Choice A fails because weather was not intentionally controlled as the tested factor, and mixing weather with coating ruins causal isolation. Choice B fails because power output is the dependent variable; weather is an uncontrolled rival cause, not a human scoring inconsistency. Choice C fails because a moderator interacts with a known IV cleanly in balanced conditions; here weather is completely entangled with treatment week.",
      "calculatorTip": "Confounder test: Did another factor change at the same time as your treatment? If yes $\\to$ **confounder** hurting **internal validity**!",
      "trap": "Testing two arrays side-by-side simultaneously under the same sky removes weather confounding immediately.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-49",
      "number": 49,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Sampling Technique Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A national grid auditor lists all $40$ regional substations, randomly draws **$5$ entire substations**, and then inspects **every single circuit breaker** inside those $5$ chosen substations. Which probability sampling method is being used?",
      "choices": [
        "Cluster random sampling",
        "Stratified random sampling",
        "Systematic random sampling",
        "Purposive non-probability sampling"
      ],
      "answerIndex": 0,
      "solution": "Dividing the population into natural geographic/facility groups (substations), randomly choosing a subset of **whole groups**, and inspecting every unit inside the chosen groups is the textbook definition of **cluster sampling**. Therefore, **Choice A** is correct. Choice B fails because stratified sampling draws a random sample from **every** subgroup/stratum rather than picking only $5$ whole groups. Choice C fails because systematic sampling picks every $k$-th individual breaker from one ordered master list across all $40$ substations. Choice D fails because the $5$ substations were chosen strictly by random draw, not hand-picked by subjective expert judgment.",
      "calculatorTip": "Tiebreaker: **Stratified** = sample from **every** group; **Cluster** = randomly pick **whole groups** to save travel cost!",
      "trap": "Stratified vs. Cluster is the #1 sampling tiebreaker—always check whether EVERY group is sampled or only SELECTED groups!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-50",
      "number": 50,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "NOIR Measurement Scales",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "In an electrical reliability study, four variables are logged: (1) fault phase (`A`, `B`, `C`), (2) technician urgency rank (`Low`, `Medium`, `High`), (3) transformer oil temperature in **$^\\circ\\text{C}$**, and (4) transformer core loss in **watts (W)**. Which sequence matches their exact NOIR measurement scales?",
      "choices": [
        "Ordinal, Nominal, Ratio, Interval",
        "Nominal, Ordinal, Interval, Ratio",
        "Nominal, Ordinal, Ratio, Ratio",
        "Nominal, Interval, Ordinal, Ratio"
      ],
      "answerIndex": 1,
      "solution": "- Fault phase (`A, B, C`) = unordered category labels (**Nominal**).\n- Urgency rank (`Low, Medium, High`) = ordered categories without equal intervals (**Ordinal**).\n- Temperature in $^\\circ\\text{C}$ = equal spacing with arbitrary zero (**Interval**).\n- Core loss in Watts = equal spacing plus true absolute zero $0\\text{ W}$ (**Ratio**). Therefore, **Choice B** is correct. Choice A fails because fault phase labels have no numerical rank (Nominal), and Celsius lacks a true absolute zero (Interval, not Ratio). Choice C fails because Celsius has an arbitrary zero point ($0^\\circ\\text{C}$ is water freezing, not zero thermal energy), so it is Interval rather than Ratio. Choice D fails because urgency ranks (`Low`/`Med`/`High`) have unequal spacing (Ordinal), whereas Celsius has equal degree steps (Interval).",
      "calculatorTip": "NOIR ladder: **N**ame (Nominal) $\\to$ **O**rder (Ordinal) $\\to$ **I**nterval (equal steps, fake zero like $^\\circ\\text{C}$) $\\to$ **R**atio (true zero like K, W, $\\Omega$).",
      "trap": "Always double-check temperature units: **$^\\circ\\text{C}$ and $^\\circ\\text{F}$ are Interval**; **Kelvin (K) and Rankine are Ratio**!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-51",
      "number": 51,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Internal vs. External Validity",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A researcher evaluates a prototype arc-fault detector inside an electromagnetically shielded university bench using one brand of $120\\text{ V}$ pure resistive heater. The experiment tightly controls every noise source, but engineers doubt whether it will behave similarly on noisy Philippine residential feeders with mixed motor and inverter loads. How is this study's validity characterized?",
      "choices": [
        "Low internal validity, high external validity",
        "High construct validity, low test-retest reliability",
        "Low internal validity, low external validity",
        "High internal validity, low external validity"
      ],
      "answerIndex": 3,
      "solution": "Tightly controlling outside noise isolates cause and effect cleanly inside the lab (**high internal validity**), but testing only one resistive load in an artificial shielded setting restricts how well results generalize to real residential grids (**low external validity**). Therefore, **Choice D** is correct. Choice A fails because strict laboratory control eliminates confounders (high internal validity) while narrow lab conditions limit real-world generalization (low external validity). Choice B fails because the concern raised is generalization to field populations (external validity), not repeatability of bench trials. Choice C fails because eliminating confounders on the shielded bench actually strengthens causal internal validity inside that test setup.",
      "calculatorTip": "Validity pair: **Internal** = clean cause-effect inside the study; **External** = generalizes to the real world.",
      "trap": "Remember the classic lab-vs-field tradeoff: tighter lab control raises **internal** validity while often reducing **external** validity.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-52",
      "number": 52,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Reliability vs. Validity",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A clamp-on ammeter consistently reads $12.5\\text{ A}$, $12.5\\text{ A}$, and $12.5\\text{ A}$ on three consecutive measurements of a certified $10.0\\text{ A}$ calibration loop. In research methodology terms, what does this demonstrate about **reliability** and **validity**?",
      "choices": [
        "An instrument can be highly valid (accurate) without being reliable (consistent) across trials",
        "Reliability and validity are mathematically identical whenever three or more trials are averaged",
        "A meter can be reliable without being valid, but cannot be valid without being reliable",
        "The clamp meter is both invalid and unreliable because its readings exceed the certified value"
      ],
      "answerIndex": 2,
      "solution": "In measurement theory, **reliability** equals repeatability/consistency, while **validity** means measuring the true quantity accurately. A biased meter repeats the same wrong number consistently—proving an instrument can be **reliable without being valid**, whereas an erratic unreliable tool can never be valid. Therefore, **Choice C** is correct. Choice A fails because random, inconsistent measurements cannot validly represent the true construct—reliability is a prerequisite for validity. Choice B fails because averaging three biased $12.5\\text{ A}$ readings still gives $12.5\\text{ A}$—averaging removes random scatter, never systematic invalidity. Choice D fails because identical repeated readings ($12.5, 12.5, 12.5\\text{ A}$) prove very high reliability despite the $+2.5\\text{ A}$ bias.",
      "calculatorTip": "Research law: **Reliable $\\neq$ Valid**, but **Valid ALWAYS requires Reliable**!",
      "trap": "Do not confuse statistical reliability (repeatability) with equipment uptime reliability in power systems.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-53",
      "number": 53,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Cronbach Alpha Tiebreaker",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "An electrical utility evaluates an 18-item Likert questionnaire measuring technician satisfaction with a power-quality training program and reports **Cronbach's alpha $= 0.81$**. What does this statistic evaluate?",
      "choices": [
        "An $81\\%$ probability of committing a Type I false-positive error during hypothesis testing",
        "Internal consistency reliability showing how closely the 18 questionnaire items measure the same underlying construct",
        "External validity confirming that the survey sample represents all utility technicians nationwide",
        "A causal correlation proving that the training program reduces power-quality complaints by $81\\%$"
      ],
      "answerIndex": 1,
      "solution": "**Cronbach's alpha** (ranging from $0$ to $1$) evaluates **internal consistency reliability** across multi-item scales; values $\\ge 0.70$ are generally considered acceptable, and $0.81$ indicates strong internal coherence among the 18 items. Therefore, **Choice B** is correct. Choice A fails because Type I error is set by significance level $\\alpha$ (typically $0.05$), a completely different quantity from Cronbach's alpha. Choice C fails because external validity depends on probability sampling design, not on inter-item correlations inside the questionnaire. Choice D fails because Cronbach's alpha checks item consistency within one scale and never measures causal impact on another variable.",
      "calculatorTip": "Watch the reused Greek letter $\\alpha$: **Cronbach's $\\alpha \\ge 0.70$** = survey reliability; **significance $\\alpha = 0.05$** = Type I cutoff!",
      "trap": "Never confuse Cronbach's alpha (want HIGH, $\\ge 0.70$) with hypothesis-test alpha (want LOW, $\\le 0.05$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-54",
      "number": 54,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "p-Value & Error Meaning",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "In a hypothesis test comparing a new surge arrester against an existing design ($H_0$: no difference in failure rate) at significance level $\\alpha = 0.05$, the test yields **$p = 0.028$**. Which interpretation is strictly correct?",
      "choices": [
        "Assuming $H_0$ is true, there is a $2.8\\%$ chance of observing data at least this extreme; since $p \\le 0.05$, reject $H_0$",
        "There is a $2.8\\%$ probability that the null hypothesis $H_0$ itself is true, proving $H_a$ with $97.2\\%$ certainty",
        "Since $p = 0.028 < 0.05$, we accept $H_0$ and conclude the new surge arrester performs identically",
        "The small $p$-value guarantees the failure-rate reduction is large enough to be economically worthwhile"
      ],
      "answerIndex": 0,
      "solution": "By definition, the **$p$-value** is the probability of obtaining test results at least as extreme as the observed sample **assuming $H_0$ is true**. Because $p = 0.028 \\le \\alpha = 0.05$, the data is unlikely under $H_0$, so we **reject $H_0$**. Therefore, **Choice A** is correct. Choice B fails because a $p$-value is $P(\\text{data} \\mid H_0)$, NEVER the probability $P(H_0 \\mid \\text{data})$ that the null hypothesis is true. Choice C fails because rejecting $H_0$ occurs whenever $p \\le \\alpha$; failing to reject happens when $p > \\alpha$. Choice D fails because statistical significance ($p < 0.05$) depends on sample size and does not guarantee practical or economic importance.",
      "calculatorTip": "Mantra: **If $p$ is low ($p \\le \\alpha$), $H_0$ must go!** And $p = P(\\text{data} \\mid H_0)$, NOT $P(H_0)$.",
      "trap": "Two classic pitfalls: $p$ is NEVER the probability that $H_0$ is true, and statistical significance $\\neq$ practical significance!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-55",
      "number": 55,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Statistical Test Selection",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "An electrical materials lab compares the mean no-load core loss (in watts, approximately normal) across **four different silicon-steel alloys** using $15$ sample cores per alloy. Which statistical test should be applied first, and why?",
      "choices": [
        "Six separate independent-samples $t$-tests, because $t$-tests have lower Type I error than ANOVA",
        "Chi-square test of independence, because there are four categorical steel alloy groups",
        "Pearson correlation coefficient ($r$), because it compares the means of four independent treatments",
        "One-way ANOVA ($F$-test), because running multiple pairwise $t$-tests inflates the overall Type I error rate"
      ],
      "answerIndex": 3,
      "solution": "Comparing the means of **three or more** independent groups on a continuous approximately normal outcome requires **one-way ANOVA ($F$-test)**, which controls the overall Type I error rate at $\\alpha$ (followed by post-hoc tests like Tukey HSD if significant). Therefore, **Choice D** is correct. Choice A fails because running 6 pairwise tests at $\\alpha = 0.05$ inflates family-wise false-positive risk to roughly $1 - 0.95^6 \\approx 26.5\\%$. Choice B fails because Chi-square compares frequency counts of two categorical variables, whereas core loss in watts is a continuous ratio measurement. Choice C fails because Pearson $r$ measures linear association between two continuous numerical variables, not mean differences across 4 groups.",
      "calculatorTip": "Test map: 2 means $\\to$ **$t$-test**; $\\ge 3$ means $\\to$ **ANOVA ($F$-test)**; counts/categories $\\to$ **Chi-square**; 2 continuous variables $\\to$ **Pearson $r$**.",
      "trap": "Never run repeated pairwise $t$-tests across 3+ groups without ANOVA/family-wise error control!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-56",
      "number": 56,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Research Ethics (FFP)",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "While writing an undergraduate EE thesis on a prototype smart inverter, a student deletes three genuine lab test runs where efficiency dropped below target so the published efficiency curve appears to pass IEEE requirements. Which specific category of research misconduct is this?",
      "choices": [
        "Fabrication",
        "Plagiarism",
        "Falsification",
        "Self-citation bias"
      ],
      "answerIndex": 2,
      "solution": "Under universal scientific integrity standards (**FFP**): **Fabrication** = making up data; **Falsification** = manipulating equipment/processes or **altering/omitting genuine data** so the research record is inaccurate; **Plagiarism** = taking others' work without credit. Cherry-picking/deleting unfavorable trials is **falsification**. Therefore, **Choice C** is correct. Choice A fails because fabrication means inventing or making up fake data or experiments that never occurred, rather than selectively altering/omitting real results. Choice B fails because plagiarism means appropriating another person's words, figures, equations, or ideas without proper credit. Choice D fails because deleting unfavorable experimental data is a serious FFP integrity violation, not a citation style quirk.",
      "calculatorTip": "FFP trio: **F**abrication (inventing), **F**alsification (altering/hiding real data), **P**lagiarism (stealing credit).",
      "trap": "Deleting inconvenient valid measurements without a documented, disclosed experimental failure is **falsification**, never acceptable 'data cleaning'.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-57",
      "number": 57,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Slovin Sample Size Ceiling",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A distribution utility plans to survey $N = 1{,}000$ commercial smart-meter customers at a $5\\%$ margin of error ($e = 0.05$) using **Slovin's formula**. What is the **minimum integer sample size** $n$ required?",
      "choices": [
        "$286$",
        "$285$",
        "$200$",
        "$385$"
      ],
      "answerIndex": 0,
      "solution": "Substitute $N = 1{,}000$ and $e = 0.05$ ($e^2 = 0.0025$) into Slovin's formula: $$n = \\frac{N}{1 + N e^2} = \\frac{1{,}000}{1 + 1{,}000(0.0025)} = \\frac{1{,}000}{3.5} \\approx 285.71$$ Always **round UP** fractional sample sizes so error never exceeds $e$: **$n = 286$**. Therefore, **Choice A** is correct. Choice B fails because it rounds $285.71$ down instead of rounding up; using $285$ lets the actual error margin slightly exceed $5\\%$. Choice C fails because it miscomputes $1 + 1{,}000(0.05)^2$ as $5.0$ instead of $1 + 2.5 = 3.5$. Choice D fails because it uses the infinite-population Cochran size ($Z=1.96, p=0.5, e=0.05$) without finite-population adjustment.",
      "calculatorTip": "Press `1000 ÷ (1 + 1000 × 0.05²) = 285.714`, then round UP to `286`.",
      "trap": "Sample-size math ALWAYS rounds **UP** (ceiling), even if the decimal is `.12`—rounding down violates your target error margin!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-58",
      "number": 58,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Cochran Sample Size",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A researcher wants to estimate the proportion of households in a large metro region experiencing voltage sags at **$95\\%$ confidence ($Z = 1.96$)** within a **$4\\%$ margin of error ($e = 0.04$)**, using the conservative assumption $p = 0.50$. Using **Cochran's formula**, find the minimum sample size $n_0$.",
      "choices": [
        "$600$",
        "$601$",
        "$385$",
        "$307$"
      ],
      "answerIndex": 1,
      "solution": "Apply Cochran's formula $n_0 = \\frac{Z^2 p(1 - p)}{e^2}$ with $Z = 1.96$, $p = 0.50$, and $e = 0.04$: $$n_0 = \\frac{(1.96)^2 (0.50)(0.50)}{(0.04)^2} = \\frac{3.8416 \\times 0.25}{0.0016} = \\frac{0.9604}{0.0016} = 600.25$$ Round UP to the next whole integer: **$n_0 = 601$**. Therefore, **Choice B** is correct. Choice A fails because it truncates $600.25$ down to $600$ instead of rounding up to guarantee $e \\le 0.04$. Choice C fails because it plugs in $e = 0.05$ instead of the required tighter margin $e = 0.04$. Choice D fails because it forgets to square $Z = 1.96$ in the numerator, computing $1.96(0.25)/0.04^2 = 306.25 \\to 307$.",
      "calculatorTip": "Press `1.96² × 0.25 ÷ 0.04² = 600.25`, then take ceiling $\\to$ `601`!",
      "trap": "Watch the `.25` ceiling trap! Even $600.25$ must round **UP** to **$601$** to satisfy $e \\le 0.04$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-59",
      "number": 59,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Standard Error Scaling",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "Feeder voltage measurements have a known standard deviation of $\\sigma = 12.0\\text{ V}$. A pilot sample of $n = 36$ readings gives a standard error of the mean of $2.0\\text{ V}$. What total sample size $n$ is required to cut the standard error down to **$0.5\\text{ V}$**?",
      "choices": [
        "$144$",
        "$288$",
        "$576$",
        "$72$"
      ],
      "answerIndex": 2,
      "solution": "Standard error follows $SE = \\frac{\\sigma}{\\sqrt{n}}$. Solving for $n$ at target $SE = 0.5\\text{ V}$: $$n = \\left(\\frac{\\sigma}{SE}\\right)^2 = \\left(\\frac{12.0}{0.5}\\right)^2 = 24^2 = 576$$ Equivalently, shrinking $SE$ by a factor of $4$ (from $2.0\\text{ V}$ to $0.5\\text{ V}$) requires $4^2 = 16\\times$ as many samples ($36 \\times 16 = 576$). Therefore, **Choice C** is correct. Choice A fails because it multiplies $n = 36$ by $4$ linearly, forgetting that standard error shrinks only as $1/\\sqrt{n}$. Choice B fails because it multiplies $n = 36$ by $8$ instead of $4^2 = 16$. Choice D fails because it doubles $36$ instead of squaring the $4\\times$ precision improvement factor.",
      "calculatorTip": "Press `(12 ÷ 0.5)² = 576` (or `36 × 4² = 576`).",
      "trap": "Because of the $\\sqrt{n}$ law, cutting uncertainty by factor $k$ ALWAYS costs **$k^2$ times** as many observations!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    },
    {
      "id": "oeeic-60",
      "number": 60,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Hypothesis Test z-Statistic",
      "sourceTag": "PRC 2024-40 Topic H — Research Methods",
      "prompt": "A cable batch specification requires a mean insulation resistance of $\\mu_0 = 500\\text{ M}\\Omega$ (known $\\sigma = 24\\text{ M}\\Omega$). A random quality-control sample of $n = 64$ cables averages $\\bar{x} = 491\\text{ M}\\Omega$. Compute the $z$-test statistic and state the decision for a two-tailed test at $\\alpha = 0.05$ ($z_{\\text{crit}} = \\pm 1.96$).",
      "choices": [
        "$z = -0.375$; fail to reject $H_0$",
        "$z = -3.00$; fail to reject $H_0$",
        "$z = -24.00$; reject $H_0$",
        "$z = -3.00$; reject $H_0$"
      ],
      "answerIndex": 3,
      "solution": "First compute the standard error of the mean: $$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{24}{\\sqrt{64}} = \\frac{24}{8} = 3.0\\text{ M}\\Omega$$ Next calculate the $z$-statistic: $$z = \\frac{\\bar{x} - \\mu_0}{SE} = \\frac{491 - 500}{3.0} = -3.00$$ Because $|z| = 3.00 > z_{\\text{crit}} = 1.96$, we **reject $H_0$** at $\\alpha = 0.05$. Therefore, **Choice D** is correct. Choice A fails because it divides $\\bar{x} - \\mu_0$ by $\\sigma = 24$ instead of standard error $\\sigma/\\sqrt{n} = 3$. Choice B fails because it computes $z = -3.00$ correctly but reverses the decision rule—since $|-3.00| > 1.96$, $H_0$ must be rejected. Choice C fails because it divides by $\\sigma / n = 24/64$ instead of $\\sigma / \\sqrt{n} = 24/8$.",
      "calculatorTip": "Press `(491 - 500) ÷ (24 ÷ √64) = -3.00`. Compare `|-3.00| > 1.96` $\\implies$ reject $H_0$.",
      "trap": "Always divide by **standard error $\\sigma / \\sqrt{n}$**, never by raw $\\sigma$ and never by $\\sigma / n$!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ]
    }
  ]
});
