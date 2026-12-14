window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "board_apr2025_ee",
  "title": "April 2025 REE EE Professional Practice (Examinee Recollection Reconstruction)",
  "shortTitle": "Apr 2025 EE Practice (Recollection)",
  "subject": "EE Professional Subjects",
  "weekTag": "April 2025 Board Exam",
  "recommendedMinutes": 85,
  "description": "59 Python-verified EE Professional Subjects practice items reconstructed from examinee recollections of the April 2025 REE exam cycle (practice reconstruction, not an official PRC examination paper), covering Circuits, Electromagnetism, Machines & Transformers, Power Systems & Protection, Illumination, Power Plants, PEC/RA 9136, and Communications/Electronics.",
  "questions": [
    {
      "id": "apr25ee-01",
      "number": 1,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Automatic Reclosing Switchgear",
      "sourceTag": "April 2025 EE PDF — Page 14",
      "prompt": "Which protective device automatically trips and recloses a preset number of times to clear temporary faults or isolate permanent faults?",
      "choices": [
        "Sectionalizer",
        "Oil switch",
        "Circuit breaker",
        "Circuit recloser"
      ],
      "answerIndex": 3,
      "solution": "Most overhead distribution faults (like tree branches touching lines or lightning flashovers) vanish the moment power cuts off for a fraction of a second. A **circuit recloser** automatically senses the fault, opens to clear the arc, and **recloses a preset number of times** (typically 1–4 shots). If the fault is still there on the final shot, it locks open to isolate the permanent fault.",
      "calculatorTip": "Keyword match: **automatically trips and recloses a preset number of times** $\\to$ **circuit recloser**.",
      "trap": "A **sectionalizer** (Choice A) does NOT interrupt fault current on its own—it only counts an upstream recloser's trips and opens during a dead (de-energized) interval.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-02",
      "number": 2,
      "subtopic": "Electronics & Communications",
      "category": "Concept/Twist",
      "twistType": "RF Shortwave Band Allocation",
      "sourceTag": "April 2025 EE PDF — Page 14",
      "prompt": "The Voice of America (VOA) primarily broadcasts on ____ bands for its shortwave transmissions.",
      "choices": [
        "VHF",
        "MF",
        "HF",
        "LF"
      ],
      "answerIndex": 2,
      "solution": "**Shortwave radio** operates in the **HF (High Frequency)** band ($3\\text{ to }30\\text{ MHz}$, wavelengths $100\\text{ m}$ down to $10\\text{ m}$). HF radio waves bounce off the Earth's ionosphere (sky-wave propagation), letting international broadcasters like Voice of America reach listeners thousands of kilometers away.",
      "calculatorTip": "Memorize the classic RF bands: **LF** ($30\\text{–}300\\text{ kHz}$), **MF** ($300\\text{ kHz–}3\\text{ MHz}$, local AM radio), **HF** ($3\\text{–}30\\text{ MHz}$, shortwave), **VHF** ($30\\text{–}300\\text{ MHz}$, FM/TV).",
      "trap": "Don't confuse local AM broadcast (**MF**, $530\\text{–}1700\\text{ kHz}$) with international **shortwave** broadcast (**HF**, $3\\text{–}30\\text{ MHz}$).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electronics & Communications"
      ]
    },
    {
      "id": "apr25ee-03",
      "number": 3,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Main vs. Arcing Contacts",
      "sourceTag": "April 2025 EE PDF — Page 14",
      "prompt": "A switching device that carries and interrupts load current—even in the case of a fault—by use of separate contacts is a:",
      "choices": [
        "Air switch",
        "Fuse",
        "Sectionalizer",
        "Circuit breaker"
      ],
      "answerIndex": 3,
      "solution": "A **circuit breaker** uses **two separate sets of contacts**: low-resistance **main contacts** that carry normal continuous load current, and heat-resistant **arcing contacts** that open slightly later so the violent fault arc burns only on the sacrificial arcing tips. This lets it safely make, carry, and interrupt both load and short-circuit currents repeatedly.",
      "calculatorTip": "Carries normal load + interrupts full fault current + **separate (main & arcing) contacts** $\\to$ **Circuit breaker**.",
      "trap": "A **fuse** (Choice B) melts a single sacrificial element (no separate reusable contacts), while an **air switch** or **sectionalizer** cannot interrupt full fault current.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-04",
      "number": 4,
      "subtopic": "Electronics & Communications",
      "category": "Concept/Twist",
      "twistType": "Electronic Tuning Diode",
      "sourceTag": "April 2025 EE PDF — Pages 14–15",
      "prompt": "Which of the following semiconductor devices is used for electronic tuning of an amplitude modulation (AM) signal?",
      "choices": [
        "Varactor",
        "Resonator",
        "Thermistor",
        "PIN diode"
      ],
      "answerIndex": 0,
      "solution": "A **varactor** (variable-capacitance or varicap diode) is operated under reverse bias so its depletion layer acts like an adjustable capacitor controlled by DC voltage. Placing it inside an LC tank circuit smoothly shifts the resonant frequency $f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$ to tune in different AM stations without mechanical knobs.",
      "calculatorTip": "Word hook: **Var**iable re**actor** (voltage-controlled capacitor) = **Varactor** $\\to$ electronic RF/AM tuning.",
      "trap": "A **PIN diode** (Choice D) works as an RF switch or attenuator, while a **thermistor** (Choice C) senses temperature—neither tunes an AM tank circuit.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electronics & Communications"
      ]
    },
    {
      "id": "apr25ee-05",
      "number": 5,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Lumen Method Definition",
      "sourceTag": "April 2025 EE PDF — Page 15",
      "prompt": "The ratio of the lumens reaching the work plane divided by the total lumens generated by the lamps is called the:",
      "choices": [
        "Coefficient of utilization",
        "Room ratio",
        "Illumination factor",
        "Maintenance factor"
      ],
      "answerIndex": 0,
      "solution": "Not all light coming out of a bulb reaches the desk or work surface—some is absorbed by the fixture housing, ceiling, and walls. The **coefficient of utilization ($\\text{CU}$)** measures that fraction directly: $$\\text{CU} = \\frac{\\text{Lumens reaching the work plane}}{\\text{Total lumens emitted by the lamps}}$$",
      "calculatorTip": "Lumen-method formula: $E = \\dfrac{N \\cdot \\Phi_{\\text{lamp}} \\cdot \\text{CU} \\cdot \\text{MF}}{A}$. **CU** = fraction of lamp lumens utilized on the work plane.",
      "trap": "Don't mix up **Coefficient of Utilization** (fixture + room geometry losses) with **Maintenance Factor** (Choice D, aging and dirt depreciation over time).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-06",
      "number": 6,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "R.A. 11285 Legal Definition",
      "sourceTag": "April 2025 EE PDF — Page 15",
      "prompt": "Under **R.A. 11285** (Energy Efficiency and Conservation Act), which term refers to the reduction of losses and wastage in various energy stages from energy production to energy consumption through the adoption of appropriate measures that are technologically feasible, economically sound, environmentally friendly, and socially affordable?",
      "choices": [
        "Energy reduction",
        "Energy conservation",
        "Energy efficiency",
        "Energy saving"
      ],
      "answerIndex": 1,
      "solution": "Section 3(i) of **R.A. 11285** defines **Energy conservation** verbatim as the reduction of losses and wastage across all energy stages—from production to consumption—using measures that are technologically feasible, economically sound, environmentally friendly, and socially affordable.",
      "calculatorTip": "R.A. 11285 phrase cue: **reduction of losses and wastage** from production to consumption = **Energy conservation**.",
      "trap": "Students often pick **Energy efficiency** (Choice C), but in R.A. 11285 'energy efficiency' refers to delivering the same or better energy service with less energy input—not the 'reduction of losses and wastage' definition.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-07",
      "number": 7,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Breaker Fault-Current Terminology (PDF Key Note)",
      "sourceTag": "April 2025 EE PDF — Page 15 (PDF Key = B; IEEE Strict Term = D)",
      "prompt": "The current that a circuit breaker must be able to carry immediately after a fault occurs is known as:",
      "choices": [
        "Interrupting current",
        "Short-circuit current",
        "Exciting current",
        "Momentary current"
      ],
      "answerIndex": 1,
      "solution": "Immediately after a fault occurs, a massive fault surge flows through the closed contacts of the breaker before it even begins to separate. The printed April 2025 board review key marks **B (Short-circuit current)** as the general fault current carried right after a short circuit occurs. (Historical April 2025 Board Key: **B — Short-circuit current**. Current IEEE/ANSI C37 & PEC 2017 Switchgear Standard: **D — Momentary current**.)",
      "calculatorTip": "Board-exam tip: Know BOTH the PRC April 2025 key (**B: short-circuit current**) and the strict IEEE switchgear rating (**D: momentary current**, $1.6 \\times I_{\\text{sym}}$ first-cycle asymmetrical withstand).",
      "trap": "**Terminology Errata Note:** In strict IEEE/ANSI and PEC switchgear standards, the specific rating a breaker must mechanically and thermally carry immediately in the first half-cycle after fault inception is called **momentary current** (Choice D), whereas **interrupting current** (Choice A) is broken after a few cycles. The April 2025 PDF key specifically printed **Choice B (`short-circuit current`)**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-08",
      "number": 8,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Philippine Energy Law (EPIRA)",
      "sourceTag": "April 2025 EE PDF — Page 15",
      "prompt": "Which Republic Act provides the framework for restructuring the Philippine electric power industry, including the privatization of NPC assets and transition to a competitive structure?",
      "choices": [
        "R.A. 7920",
        "R.A. 9136",
        "R.A. 7832",
        "R.A. 8981"
      ],
      "answerIndex": 1,
      "solution": "**R.A. 9136** is the **Electric Power Industry Reform Act of 2001 (EPIRA)**. It unbundled the Philippine power sector, mandated the privatization of National Power Corporation (NPC) generation assets via PSALM, and created WESM and the ERC to promote competition.",
      "calculatorTip": "Must-know 4 RAs for REE: **7920** = New EE Law; **9136** = EPIRA (power restructuring); **7832** = Anti-Electricity Pilferage; **8981** = PRC Modernization Act.",
      "trap": "Don't automatically pick **R.A. 7920** (Choice A) just because it is the Electrical Engineering Law—R.A. 7920 governs EE licensure/practice, NOT NPC privatization!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-09",
      "number": 9,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Four Unbundled Sectors of EPIRA",
      "sourceTag": "April 2025 EE PDF — Page 16",
      "prompt": "Under **R.A. 9136 (EPIRA)**, the electric power industry is divided into four sectors, namely: generation, transmission, distribution, and ____.",
      "choices": [
        "Electricity end-users",
        "Commercial consumers",
        "Supply",
        "Residential consumers"
      ],
      "answerIndex": 2,
      "solution": "Section 5 of **R.A. 9136 (EPIRA)** organizes the electric power industry into four distinct sectors: **(1) Generation**, **(2) Transmission**, **(3) Distribution**, and **(4) Supply** (retail electricity suppliers who sell, broker, or aggregate electricity to end-users).",
      "calculatorTip": "Acronym **G-T-D-S**: **G**eneration, **T**ransmission, **D**istribution, **S**upply.",
      "trap": "End-users and consumers (Choices A, B, D) are customers served by the industry—not one of the four unbundled industry sectors.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-10",
      "number": 10,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "PEC Article 1.1 Exact Definition",
      "sourceTag": "April 2025 EE PDF — Page 16",
      "prompt": "In the Philippine Electrical Code (PEC), what term means 'recognizable as suitable for the specific purpose, function, use, environment, or application, where described in a particular Code requirement'?",
      "choices": [
        "Listed",
        "Labeled",
        "Approved",
        "Identified"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Article 1.1 (Definitions)**, **Identified** (as applied to equipment) means 'recognizable as suitable for the specific purpose, function, use, environment, or application' described in a Code rule—for example, a breaker rated for wet locations or a wire rated for direct burial.",
      "calculatorTip": "PEC Definition Quartet: **Approved** = acceptable to the authority having jurisdiction; **Listed** = on a testing lab's published list; **Labeled** = bears an inspection mark/symbol; **Identified** = recognizable as suitable for a specific purpose/environment.",
      "trap": "**Approved** (Choice C) is about the inspector/AHJ's acceptance, while **Listed** and **Labeled** (A, B) are about testing organizations—only **Identified** matches 'recognizable as suitable for the specific purpose'.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-11",
      "number": 11,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Fire Safety & Triangle Removal",
      "sourceTag": "April 2025 EE PDF — Page 16",
      "prompt": "What should you do immediately if a cooking pan catches fire (grease fire)?",
      "choices": [
        "Throw it out the window",
        "Scream for help",
        "Put a cover on it",
        "Call 119"
      ],
      "answerIndex": 2,
      "solution": "Fire needs three things: fuel, heat, and oxygen. Sliding a **metal lid or cover** over the burning pan cuts off the **oxygen supply** and smothers the flame safely in seconds (then turn off the burner).",
      "calculatorTip": "Grease fire rule: **Turn off heat + slide a lid/cover** to starve oxygen. NEVER pour water on burning oil (water flashes to steam and explodes burning grease everywhere).",
      "trap": "Carrying or throwing a flaming pan (Choice A) splashes burning oil onto yourself and nearby curtains; smother it in place with a cover first.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-12",
      "number": 12,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Role of Protective Relays",
      "sourceTag": "April 2025 EE PDF — Page 16",
      "prompt": "What is the primary function of **protective relays** in a power system protection scheme?",
      "choices": [
        "Switching device",
        "Breaking device",
        "Time delay device",
        "Sensing device"
      ],
      "answerIndex": 3,
      "solution": "Think of a protection scheme like a brain and muscles: the **protective relay** is the **sensing device** (the brain) that continuously monitors current, voltage, or frequency from CTs/PTs, detects abnormal faults, and sends a trip signal to the circuit breaker (the muscle that actually breaks the circuit).",
      "calculatorTip": "Division of labor: **Relay = Sensing device** (detects fault & sends trip signal); **Circuit breaker = Breaking/switching device** (interrupts the heavy current).",
      "trap": "A protective relay NEVER interrupts heavy fault current directly—that is the circuit breaker's job (Choices A and B).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-13",
      "number": 13,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Method Balance Point",
      "sourceTag": "April 2025 EE PDF — Page 16",
      "prompt": "In the **two-wattmeter method** of measuring balanced three-phase power, the readings of the two wattmeters will be **equal** when:",
      "choices": [
        "Load in one phase is zero",
        "Power factor is $0.50$",
        "Power factor is unity",
        "Neutral is grounded"
      ],
      "answerIndex": 2,
      "solution": "For a balanced three-phase load with phase angle $\\theta$, the two wattmeters read: $$W_1 = V_L I_L \\cos(30^\\circ - \\theta), \\qquad W_2 = V_L I_L \\cos(30^\\circ + \\theta)$$ They read identically ($W_1 = W_2$) when $\\cos(30^\\circ - \\theta) = \\cos(30^\\circ + \\theta)$, which happens at $\\theta = 0^\\circ$, i.e., **unity power factor ($\\text{PF} = 1.0$)**.",
      "calculatorTip": "Two-wattmeter milestones: $\\text{PF}=1.0 \\implies W_1 = W_2$; $\\text{PF}=0.5 \\implies$ one meter reads $0$; $\\text{PF}<0.5 \\implies$ one meter reads negative; $\\text{PF}=0 \\implies W_1 = -W_2$.",
      "trap": "At **$\\text{PF} = 0.50$** (Choice B, $\\theta = 60^\\circ$), one wattmeter reads $\\cos(90^\\circ) = 0$—they are NOT equal!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-14",
      "number": 14,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "AC Phase / Power-Factor Instrument (PDF Key Note)",
      "sourceTag": "April 2025 EE PDF — Page 17 (PDF Key = B; Direct-Angle Meter = D)",
      "prompt": "Which AC measuring instrument is used to measure the angle between the voltage and its current?",
      "choices": [
        "Reactive meter",
        "Power factor meter",
        "Demand meter",
        "Phase angle meter"
      ],
      "answerIndex": 1,
      "solution": "The phase difference $\\theta$ between AC voltage and current determines the power factor $\\cos\\theta$. Classic Philippine PRC board exam keys mark **B (Power factor meter)** because its crossed-coil movement directly responds to the phase angle $\\theta$ between the voltage and current coils and displays the corresponding $\\cos\\theta$ on its scale. (Historical April 2025 Board Key: **B — Power factor meter**. Strict Instrumentation Standard: **D — Phase angle meter**.)",
      "calculatorTip": "Board-exam tip: Know BOTH the classic PRC key (**B: Power factor meter**) and the strict lab distinction (**D: Phase angle meter** displays $\\theta$ in degrees directly, while a **Power factor meter** displays $\\cos\\theta$).",
      "trap": "**Terminology Errata Note:** Strictly speaking, a **Phase angle meter** (Choice D) directly reads the angle $\\theta$ in degrees, whereas a **Power factor meter** reads $\\cos\\theta$. Both sense the exact same phase displacement; the printed April 2025 PDF key specifically selected **Choice B (`Power factor meter`)**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-15",
      "number": 15,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Generator Anti-Motoring Protection (IEEE 32)",
      "sourceTag": "April 2025 EE PDF — Page 17",
      "prompt": "What protective device is used on a synchronous generator to prevent **motoring**?",
      "choices": [
        "Directional-current relay",
        "Overvoltage relay",
        "Over-frequency relay",
        "Reverse power relay"
      ],
      "answerIndex": 3,
      "solution": "If a generator's steam turbine or diesel engine loses fuel/steam while still connected to the grid, the grid starts feeding electrical power **backward** into the generator, turning it into a synchronous motor ('motoring') and overheating the prime mover blades. A **reverse power relay** (**IEEE Device 32**) detects active power flowing **into** the generator and trips the breaker.",
      "calculatorTip": "Generator motoring = power flowing backwards $\\to$ **Reverse Power Relay (IEEE 32)**.",
      "trap": "A **directional-current relay** (Choice A, IEEE 67) is for fault current direction on parallel feeders/ring mains, not detecting tiny real-power motoring losses on a generator.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-16",
      "number": 16,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Loss Testing",
      "sourceTag": "April 2025 EE PDF — Page 17",
      "prompt": "The **copper loss** of a transformer is determined by means of a/an ____ test.",
      "choices": [
        "Open-circuit",
        "Polarity",
        "Short-circuit",
        "Inductive-circuit"
      ],
      "answerIndex": 2,
      "solution": "In the **short-circuit test**, you short one winding (usually the LV side) and apply only a tiny voltage (roughly $3\\%\\text{–}10\\%$ of rated) to circulate full rated current. Because the applied voltage is tiny, core flux and core loss are negligible, so the wattmeter reads almost purely the full-load **copper ($I^2 R$) loss**.",
      "calculatorTip": "Transformer test pair: **Open-circuit test** (rated $V$, tiny $I$) $\\to$ **Core/iron loss**; **Short-circuit test** (tiny $V$, rated $I$) $\\to$ **Copper loss**.",
      "trap": "Don't swap them! **Open-circuit** (Choice A) gives core loss ($P_c$), NOT copper loss.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-17",
      "number": 17,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "ANSI/IEEE Device Function Numbers",
      "sourceTag": "April 2025 EE PDF — Page 17",
      "prompt": "What is **IEEE / ANSI device function number 50**?",
      "choices": [
        "AC time overcurrent relay",
        "Instantaneous overcurrent relay",
        "AC circuit breaker",
        "Differential protective relay"
      ],
      "answerIndex": 1,
      "solution": "Under **ANSI/IEEE C37.2**, device number **50** is the **Instantaneous Overcurrent Relay**—it trips with no intentional time delay as soon as current exceeds its pickup setting.",
      "calculatorTip": "Memorize the 'Big Four' nearby numbers: **50** = Instantaneous overcurrent; **51** = AC time overcurrent; **52** = AC circuit breaker; **87** = Differential protective relay (plus **27** UV, **59** OV, **32** Reverse Power).",
      "trap": "Choice A (**51**, AC time overcurrent) is right next door to **50**—remember **50** = zero delay (ends in `0`!), **51** = adds a time delay.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-18",
      "number": 18,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Coal Fuel Calorific Value",
      "sourceTag": "April 2025 EE PDF — Page 17",
      "prompt": "The **heating value of coal** largely depends on its:",
      "choices": [
        "Ash content",
        "Moisture content",
        "Size of coal particles",
        "Volatile matter"
      ],
      "answerIndex": 0,
      "solution": "**Ash** is the non-combustible mineral residue (rock, silica, clay) mixed inside coal. Because ash produces zero heat while displacing burnable carbon and hydrogen per kilogram of fuel, higher **ash content** directly lowers the coal's heating value (calorific value).",
      "calculatorTip": "Power-plant fuel rule: More **ash** = less burnable carbon per kg = sharply lower **heating value**.",
      "trap": "Moisture (Choice B) also reduces net heat slightly (energy spent evaporating water), and volatile matter (Choice D) affects ignition/flame length, but classic REE power-plant exams specifically key **Ash content** as the primary determinant.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-19",
      "number": 19,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Equal Parallel Resistors",
      "sourceTag": "April 2025 EE PDF — Pages 17–18",
      "prompt": "What is the total resistance of **eleven $33\\text{ k}\\Omega$ resistors** connected in parallel?",
      "choices": [
        "$3.3\\text{ k}\\Omega$",
        "$3\\text{ k}\\Omega$",
        "$1\\text{ k}\\Omega$",
        "$11\\text{ k}\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "When $N$ identical resistors of value $R$ are placed in parallel, current splits evenly across $N$ equal paths, so total resistance is simply: $$R_{\\text{total}} = \\frac{R}{N} = \\frac{33\\text{ k}\\Omega}{11} = 3\\text{ k}\\Omega$$",
      "calculatorTip": "Identical resistors in parallel: divide by the count! `33 / 11 = 3 kΩ`.",
      "trap": "Choice A ($3.3\\text{ k}\\Omega$) divides by $10$ instead of $11$; Choice D ($11\\text{ k}\\Omega$) divides by $3$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-20",
      "number": 20,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Symmetrical Components (Positive Sequence)",
      "sourceTag": "April 2025 EE PDF — Page 18",
      "prompt": "Given the unbalanced three-phase line currents $I_a = 656\\text{ A}$, $I_b = -17 - j17.31\\text{ A}$, and $I_c = 17 + j31\\text{ A}$, find the **positive-sequence current** $I_{a1}$ (in amperes).",
      "choices": [
        "$232.61 - j12.1$",
        "$322.61 - j21.1$",
        "$232.61 + j12.1$",
        "$322.61 + j21.1$"
      ],
      "answerIndex": 0,
      "solution": "Use Fortescue's positive-sequence formula with operator $a = 1\\angle 120^\\circ = -0.5 + j0.8660$ and $a^2 = 1\\angle 240^\\circ = -0.5 - j0.8660$: $$I_{a1} = \\frac{1}{3}\\left(I_a + a I_b + a^2 I_c\\right)$$ Compute each rotated term: - $a I_b = (-0.5 + j0.8660)(-17 - j17.31) = 23.49 - j6.07$ - $a^2 I_c = (-0.5 - j0.8660)(17 + j31) = 18.35 - j30.22$ Add all three and divide by $3$: $$I_{a1} = \\frac{656 + (23.49 - j6.07) + (18.35 - j30.22)}{3} = \\frac{697.84 - j36.29}{3} = 232.61 - j12.10\\text{ A}$$",
      "calculatorTip": "In Casio `CMPLX` mode: store `1∠120` in `A`, then punch `(656 + A(-17 - 17.31i) + A^2(17 + 31i)) / 3` $\\to$ `232.61 - 12.10i` in 5 seconds!",
      "trap": "Choice C flips the imaginary sign ($+j12.1$), which happens if you accidentally swap $a$ and $a^2$ (that gives the **negative-sequence** component $I_{a2}$, not $I_{a1}$!).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-21",
      "number": 21,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Operator 'a' Complex Algebra",
      "sourceTag": "April 2025 EE PDF — Page 18 (OCR Repaired on Choice C)",
      "prompt": "Calculate the rectangular value of $aj + 1$, where $a = 1\\angle 120^\\circ$ is the symmetrical-components phase operator.",
      "choices": [
        "$0.5 + j0.866$",
        "$1 + j0$",
        "$0.866 - j0.5$",
        "$0.134 - j0.5$"
      ],
      "answerIndex": 3,
      "solution": "Write $a = 1\\angle 120^\\circ = -0.5 + j0.866$ and remember $j^2 = -1$: $$aj = (-0.5 + j0.866)(j) = -j0.5 + 0.866 j^2 = -0.866 - j0.5$$ Now add $1$: $$aj + 1 = (1 - 0.866) - j0.5 = 0.134 - j0.5$$",
      "calculatorTip": "Polar shortcut: multiplying by $j$ adds $90^\\circ$, so $aj = 1\\angle(120^\\circ + 90^\\circ) = 1\\angle 210^\\circ = -0.866 - j0.5$. Add $1 \\to 0.134 - j0.5$.",
      "trap": "Forgetting that $j \\times j = -1$ gives $+0.866$ instead of $-0.866$. (Note: the raw PDF OCR garbled Choice C as `1 0.5`; restored cleanly as $0.866 - j0.5$.)",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-22",
      "number": 22,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Operator 'a' Sum in Rectangular Form",
      "sourceTag": "April 2025 EE PDF — Page 18",
      "prompt": "What is the equivalent value of $aj + a^2$ in rectangular form (where $a = 1\\angle 120^\\circ$)?",
      "choices": [
        "$1.366 - j1.366$",
        "$-1.366 + j1.366$",
        "$1.366 + j1.366$",
        "$-1.366 - j1.366$"
      ],
      "answerIndex": 3,
      "solution": "Convert each term to rectangular form: - $aj = 1\\angle 210^\\circ = -0.866 - j0.5$ - $a^2 = 1\\angle 240^\\circ = -0.5 - j0.866$ Add real parts together and imaginary parts together: $$aj + a^2 = (-0.866 - 0.5) + j(-0.5 - 0.866) = -1.366 - j1.366$$",
      "calculatorTip": "Both $210^\\circ$ and $240^\\circ$ sit in **Quadrant III** (negative real, negative imaginary), so their sum MUST be negative-negative $\\to$ Choice D instantly!",
      "trap": "Don't guess signs—just spot the quadrant! Two Quadrant-III unit vectors always sum to $(-,-)$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-23",
      "number": 23,
      "subtopic": "Electronics & Communications",
      "category": "Concept/Twist",
      "twistType": "Transmission Mode Classification",
      "sourceTag": "April 2025 EE PDF — Page 18",
      "prompt": "A type of communication that flows in **only one direction** is called:",
      "choices": [
        "Full duplex",
        "Half duplex",
        "Bicom",
        "Simplex"
      ],
      "answerIndex": 3,
      "solution": "**Simplex** communication is strictly one-way (like an FM radio broadcast, TV broadcast, or keyboard-to-PC link): one end only transmits and the other end only receives.",
      "calculatorTip": "Three modes: **Simplex** = 1-way street (radio/TV); **Half duplex** = 2-way, one at a time (walkie-talkie); **Full duplex** = 2-way simultaneously (phone call).",
      "trap": "Don't confuse **Half duplex** (Choice B, both directions allowed, just taking turns) with **Simplex** (strictly one direction only).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electronics & Communications"
      ]
    },
    {
      "id": "apr25ee-24",
      "number": 24,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Concept/Twist",
      "twistType": "3-Phase to 2-Phase Transformer Connection",
      "sourceTag": "April 2025 EE PDF — Pages 18–19 (OCR Repaired on Choice D)",
      "prompt": "Which polyphase transformer connection is used for **three-phase to two-phase** (and two-phase to three-phase) conversion?",
      "choices": [
        "Scott",
        "Star/star",
        "Double Scott",
        "Star/double-delta"
      ],
      "answerIndex": 0,
      "solution": "The **Scott (or Scott-T) connection** uses two single-phase transformers—a **main transformer** with a $50\\%$ center tap and a **teaser transformer** tapped at $86.6\\%$ ($\\sqrt{3}/2$) of rated voltage—to convert balanced three-phase power cleanly into two balanced phases $90^\\circ$ apart.",
      "calculatorTip": "Memory hook: **Scott-T = 3-phase $\\leftrightarrow$ 2-phase** (uses $50\\%$ center tap + $86.6\\%$ teaser tap).",
      "trap": "The raw PDF had an OCR typo printing `double-data` in Choice D instead of `Star/double-delta` (which is a 3-phase to 6-phase rectifier connection).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-25",
      "number": 25,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Concept/Twist",
      "twistType": "Alternator Real vs. Reactive Power Control",
      "sourceTag": "April 2025 EE PDF — Page 19",
      "prompt": "To adjust the **real power (kW)** output of an alternator connected to an infinite bus, you adjust the ____.",
      "choices": [
        "Power factor",
        "Governor",
        "Field current",
        "Frequency"
      ],
      "answerIndex": 1,
      "solution": "Real electrical power (kW) has to come from real mechanical input power (steam, water, or diesel fuel driving the shaft). Opening the prime mover's **governor** adds more shaft torque, increases the torque angle $\\delta$, and raises the alternator's **real power (kW)** output.",
      "calculatorTip": "Golden alternator control rule on an infinite bus: **Governor** $\\to$ controls **Real Power (kW)**; **Field current (excitation)** $\\to$ controls **Reactive Power (kVAR) & Power Factor**!",
      "trap": "Choice C (**field current**) is the #1 distractor—changing field excitation shifts reactive power (kVAR) and power factor, NOT real power (kW)!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-26",
      "number": 26,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Concept/Twist",
      "twistType": "Core-Type vs. Shell-Type Construction",
      "sourceTag": "April 2025 EE PDF — Page 19",
      "prompt": "When the primary and secondary windings take the form of a common ring **encircled by two or more rings of magnetic material** around its periphery, the transformer is termed a:",
      "choices": [
        "Grounding transformer",
        "Regulating transformer",
        "Core-type transformer",
        "Shell-type transformer"
      ],
      "answerIndex": 3,
      "solution": "In a **shell-type transformer**, the iron core surrounds the windings like a protective outer **shell**—both windings sit on the central limb while two outer magnetic return limbs encircle them. By contrast, in a **core-type transformer**, the copper windings wrap around the outside of the iron core limbs.",
      "calculatorTip": "Picture a turtle: **Shell-type** = iron **shell** wraps around the windings; **Core-type** = windings wrap around the iron **core**.",
      "trap": "Carefully check which surrounds which! Here the **magnetic material encircles the windings** $\\to$ **shell-type** (Choice D), not core-type (Choice C).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-27",
      "number": 27,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Conductor Resistance Scaling",
      "sourceTag": "April 2025 EE PDF — Page 19",
      "prompt": "A certain cylindrical wire has resistance $R$. Another wire of the **same material** has **half the length** and **half the diameter** of the first wire. What is its resistance?",
      "choices": [
        "$R/4$",
        "$R/2$",
        "$R$",
        "$2R$"
      ],
      "answerIndex": 3,
      "solution": "Wire resistance is $R = \\rho \\dfrac{L}{A} = \\rho \\dfrac{L}{\\frac{\\pi}{4} d^2}$, so $R \\propto \\dfrac{L}{d^2}$. Substitute $L' = \\frac{1}{2} L$ and $d' = \\frac{1}{2} d$: $$R' = \\frac{1/2}{(1/2)^2} R = \\frac{1/2}{1/4} R = 2R$$ Halving the diameter shrinks the cross-sectional area to $1/4$ (quadrupling resistance), which outweighs halving the length—net result is **$2R$**.",
      "calculatorTip": "Scaling shortcut: $R_{\\text{new}}/R_{\\text{old}} = (L_{\\text{ratio}}) / (d_{\\text{ratio}})^2 = 0.5 / 0.5^2 = 2$.",
      "trap": "Choice C ($R$) forgets to **square** the diameter ratio ($0.5/0.5 = 1$)! Area scales with $d^2$, never $d$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-28",
      "number": 28,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Series Capacitors Formula",
      "sourceTag": "April 2025 EE PDF — Page 19",
      "prompt": "Two capacitors $C_1$ and $C_2$ are connected in **series**. What is their equivalent capacitance?",
      "choices": [
        "$\\dfrac{C_1 C_2}{C_1 + C_2}$",
        "$\\dfrac{C_1 + C_2}{C_1 C_2}$",
        "$\\dfrac{1}{C_1 + C_2}$",
        "$\\dfrac{C_1}{C_2}$"
      ],
      "answerIndex": 0,
      "solution": "Capacitors in **series** combine the same way resistors combine in parallel—using the reciprocal rule: $$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} = \\frac{C_1 + C_2}{C_1 C_2} \\implies C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2}$$",
      "calculatorTip": "Product-over-sum for **2 series capacitors** (and 2 parallel resistors): $C_{\\text{eq}} = \\dfrac{C_1 C_2}{C_1 + C_2}$.",
      "trap": "Choice B ($\\frac{C_1 + C_2}{C_1 C_2}$) is $1/C_{\\text{eq}}$—it forgot to flip the fraction at the last step!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-29",
      "number": 29,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Photometric Units",
      "sourceTag": "April 2025 EE PDF — Pages 19–20",
      "prompt": "**Lux** is the SI unit of which physical quantity?",
      "choices": [
        "Luminance",
        "Luminous intensity",
        "Illumination",
        "Luminous flux"
      ],
      "answerIndex": 2,
      "solution": "**Lux ($\\text{lx}$)** equals $1\\text{ lumen per square meter}$ ($\\text{lm/m}^2$), which is the SI unit of **illumination** (illuminance)—how much light lands on each square meter of a surface.",
      "calculatorTip": "Match all 4 lighting units: **Luminous flux** = lumen ($\\text{lm}$); **Luminous intensity** = candela ($\\text{cd}$); **Illumination (illuminance)** = **lux** ($\\text{lm/m}^2$); **Luminance (brightness)** = $\\text{cd/m}^2$ (nit).",
      "trap": "Don't confuse **Illumination** (light landing **on** a surface, measured in lux) with **Luminance** (Choice A, brightness leaving a surface, measured in $\\text{cd/m}^2$).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-30",
      "number": 30,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Series Circuit Ratio Decomposition",
      "sourceTag": "April 2025 EE PDF — Page 20",
      "prompt": "A series circuit consists of three resistors $R_1$, $R_2$, and $R_3$ connected to a $240\\text{ V}$ source. The voltage drop across $R_1$ is $60\\text{ V}$ when the circuit current is $4\\text{ A}$, and $R_2 = 1.5 R_3$. Find the resistance $R_2$.",
      "choices": [
        "$15\\ \\Omega$",
        "$18\\ \\Omega$",
        "$27\\ \\Omega$",
        "$28\\ \\Omega$"
      ],
      "answerIndex": 2,
      "solution": "In a series circuit, the same $I = 4\\text{ A}$ flows through every resistor: 1. Total resistance: $R_T = \\dfrac{V_T}{I} = \\dfrac{240}{4} = 60\\ \\Omega$. 2. First resistor: $R_1 = \\dfrac{V_1}{I} = \\dfrac{60}{4} = 15\\ \\Omega$. 3. Remaining two resistors: $R_2 + R_3 = 60 - 15 = 45\\ \\Omega$. Substitute $R_2 = 1.5 R_3$: $$1.5 R_3 + R_3 = 45 \\implies 2.5 R_3 = 45 \\implies R_3 = 18\\ \\Omega$$ Therefore: $$R_2 = 1.5(18) = 27\\ \\Omega$$",
      "calculatorTip": "Quick check: $R_1 + R_2 + R_3 = 15 + 27 + 18 = 60\\ \\Omega$, and $60\\ \\Omega \\times 4\\text{ A} = 240\\text{ V}$ — exact!",
      "trap": "Choice A ($15\\ \\Omega$) is $R_1$ and Choice B ($18\\ \\Omega$) is $R_3$—always re-read which resistor the question asks for ($R_2$)!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-31",
      "number": 31,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Motional Induced EMF (BLv)",
      "sourceTag": "April 2025 EE PDF — Page 20",
      "prompt": "A straight conductor of length $100\\text{ cm}$ moves at a right angle to a uniform magnetic field of flux density $B = 1.5\\text{ Wb/m}^2$ with a velocity of $50\\text{ m/s}$. What is the induced EMF in the conductor?",
      "choices": [
        "$150\\text{ V}$",
        "$75\\text{ V}$",
        "$50\\text{ V}$",
        "$37.5\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Convert the conductor length to meters first: $L = 100\\text{ cm} = 1.0\\text{ m}$. Because the motion is perpendicular ($\\theta = 90^\\circ$, $\\sin 90^\\circ = 1$) to the field, apply Faraday's motional EMF formula: $$e = B L v \\sin\\theta = (1.5\\text{ Wb/m}^2)(1.0\\text{ m})(50\\text{ m/s})(1) = 75\\text{ V}$$",
      "calculatorTip": "Remember $1\\text{ Wb/m}^2 = 1\\text{ Tesla (T)}$, so `1.5 × 1 × 50 = 75 V` directly.",
      "trap": "Always convert $\\text{cm}$ to $\\text{m}$ before multiplying ($100\\text{ cm} = 1\\text{ m}$, not $100\\text{ m}$!).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-32",
      "number": 32,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Gauss-to-Tesla & cm/s Unit Conversion",
      "sourceTag": "April 2025 EE PDF — Page 20",
      "prompt": "A conductor $10\\text{ cm}$ long moves perpendicularly across a magnetic field of $10\\text{ kilogauss}$ at a velocity of $120\\text{ cm/s}$. Find the induced voltage.",
      "choices": [
        "$12\\text{ mV}$",
        "$1.20\\text{ mV}$",
        "$120\\text{ mV}$",
        "$0.12\\text{ mV}$"
      ],
      "answerIndex": 2,
      "solution": "Convert every quantity into SI units before applying $e = BLv$: - Magnetic flux density: $B = 10\\text{ kilogauss} = 10{,}000\\text{ G} = 1.0\\text{ T}$ (since $1\\text{ T} = 10^4\\text{ G}$) - Length: $L = 10\\text{ cm} = 0.10\\text{ m}$ - Velocity: $v = 120\\text{ cm/s} = 1.20\\text{ m/s}$ Multiply: $$e = B L v = (1.0)(0.10)(1.20) = 0.120\\text{ V} = 120\\text{ mV}$$",
      "calculatorTip": "Key conversion: **$10\\text{ kG} = 10{,}000\\text{ G} = 1\\text{ T}$**! Then $1 \\times 0.1 \\times 1.2 = 0.12\\text{ V} = 120\\text{ mV}$.",
      "trap": "Every distractor (A, B, D) is off by a factor of $10$—writing out powers of $10$ cleanly ($10^4\\text{ G} = 1\\text{ T}$, $1\\text{ V} = 1000\\text{ mV}$) stops decimal-slip traps cold.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-33",
      "number": 33,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Computation",
      "twistType": "Coal Power Plant Heat-to-MW Conversion",
      "sourceTag": "April 2025 EE PDF — Page 20",
      "prompt": "A coal-fired power plant consumes $3{,}000\\text{ tons}$ (short tons, $2{,}000\\text{ lb/ton}$) of coal per day. If the coal has a heating value of $10{,}000\\text{ BTU/lb}$ and the overall plant efficiency is $25\\%$, what is the plant's average electrical output in **MW**?",
      "choices": [
        "$187$",
        "$183$",
        "$181$",
        "$185$"
      ],
      "answerIndex": 1,
      "solution": "Track energy per day and convert cleanly to megawatts ($\\text{MW} = 10^6\\text{ J/s}$): 1. Daily coal mass: $m = 3{,}000\\text{ tons} \\times 2{,}000\\text{ lb/ton} = 6.0 \\times 10^6\\text{ lb/day}$. 2. Daily thermal heat input: $Q_{\\text{in}} = (6.0 \\times 10^6\\text{ lb})(10{,}000\\text{ BTU/lb}) = 6.0 \\times 10^{10}\\text{ BTU/day}$. 3. Convert BTU to Joules ($1\\text{ BTU} = 1055.056\\text{ J}$) and multiply by efficiency $\\eta = 0.25$: $$E_{\\text{out}} = 0.25 \\times 6.0 \\times 10^{10} \\times 1055.056 = 1.58258 \\times 10^{13}\\text{ J/day}$$ 4. Divide by seconds in a day ($86{,}400\\text{ s}$) and $10^6\\text{ W/MW}$: $$P_{\\text{out}} = \\frac{1.58258 \\times 10^{13}}{86{,}400 \\times 10^6} = 183.17\\text{ MW} \\approx 183\\text{ MW}$$",
      "calculatorTip": "Fast kWh route: $1\\text{ kWh} = 3412.14\\text{ BTU}$, so $P = \\dfrac{0.25 \\times 3000 \\times 2000 \\times 10000}{3412.14 \\times 24 \\times 1000} = 183.17\\text{ MW}$!",
      "trap": "Using metric tonnes ($2204.6\\text{ lb/tonne}$) instead of US short tons ($2000\\text{ lb/ton}$) gives $201.9\\text{ MW}$—in BTU/lb power-plant problems, 'ton' always means the **$2{,}000\\text{-lb}$ short ton**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-34",
      "number": 34,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Computation",
      "twistType": "DC Motor Starting Inrush Current",
      "sourceTag": "April 2025 EE PDF — Page 21",
      "prompt": "A $115\\text{ V}$ DC shunt motor draws a running armature current of $75\\text{ A}$ and has an armature resistance of $R_a = 0.2\\ \\Omega$. Find the **starting armature current** (in amperes) assuming a total brush voltage drop of $2\\text{ V}$ and no starting rheostat.",
      "choices": [
        "$545$",
        "$575$",
        "$585$",
        "$565$"
      ],
      "answerIndex": 3,
      "solution": "At the exact instant of starting, the rotor is standing still ($N = 0$), so there is **zero back EMF** ($E_b = 0$). Only the small armature resistance $R_a$ and the $2\\text{ V}$ brush drop limit the current: $$I_{a,\\text{start}} = \\frac{V_t - V_{\\text{brush}} - E_b}{R_a} = \\frac{115 - 2 - 0}{0.2} = \\frac{113}{0.2} = 565\\text{ A}$$",
      "calculatorTip": "Notice the $75\\text{ A}$ running current is a **red herring**! At startup $E_b = 0$, so just punch `(115 - 2) / 0.2 = 565 A`.",
      "trap": "Choice B ($575\\text{ A} = 115 / 0.2$) forgets to subtract the **$2\\text{ V}$ brush drop**!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-35",
      "number": 35,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Concept/Twist",
      "twistType": "Indoor Lighting Design Ratio",
      "sourceTag": "April 2025 EE PDF — Page 21",
      "prompt": "For indoor lighting, the standard **space-to-height ratio** (as keyed in standard REE illumination guidelines) is ____.",
      "choices": [
        "$3:4$",
        "$5:6$",
        "$1:2$",
        "$2:3$"
      ],
      "answerIndex": 2,
      "solution": "To keep illumination reasonably uniform across the room without noticeable bright pools and dark patches between fixtures, standard REE illumination questions key the indoor **space-to-height ratio** as **$1:2$**.",
      "calculatorTip": "Board-exam recall card: **Indoor lighting space-to-height ratio** $\\to$ **$1:2$** (Choice C).",
      "trap": "Note that in practical luminaire catalogs, maximum spacing-to-mounting-height ($S/H_m$) values vary by fixture type (often $1.0$ to $1.5$), while the classic PRC/Indian-textbook MCQ key specifically lists **$1:2$**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-36",
      "number": 36,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Graph Network KCL at a Node",
      "sourceTag": "April 2025 EE PDF — Page 21",
      "prompt": "An electrical network has four nodes $A, B, C, D$ connected by six branches (one between each pair of nodes). Given $I_{ab} = 16\\text{ A}$, $I_{cd} = 23\\text{ A}$, and $I_{da} = 39\\text{ A}$ (with remaining branches carrying zero current or applying KCL at node $A$ where only branches $da$, $ab$, and $ac$ connect to node $A$), find the branch current $I_{ac}$.",
      "choices": [
        "$39\\text{ A}$",
        "$26\\text{ A}$",
        "$23\\text{ A}$",
        "$16\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "Apply **Kirchhoff's Current Law (KCL)** directly at **node $A$**: the three branches touching node $A$ are $da$, $ab$, and $ac$. Current entering node $A$ ($I_{da} = 39\\text{ A}$) must equal the sum of currents leaving node $A$ ($I_{ab} + I_{ac}$): $$I_{da} = I_{ab} + I_{ac} \\implies 39 = 16 + I_{ac} \\implies I_{ac} = 39 - 16 = 23\\text{ A}$$",
      "calculatorTip": "Look only at the subscripts touching **node $A$**: `da` enters $A$ (`39 A`), `ab` leaves $A$ (`16 A`), so `ac` leaving $A$ must carry `39 - 16 = 23 A`!",
      "trap": "Don't get distracted by all 6 branches—only the three branches connected to node $A$ enter the KCL equation at node $A$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-37",
      "number": 37,
      "subtopic": "Power Plants, Illumination & PEC",
      "category": "Computation",
      "twistType": "Wind Turbine Average Power (Schaum's Formula)",
      "sourceTag": "April 2025 EE PDF — Page 21 (OCR Repaired on Choices)",
      "prompt": "Estimate the average power output of a wind turbine having a blade diameter of $10.7\\text{ m}$ ($35\\text{ ft}$) if the wind speed ranges from $10$ to $30\\text{ mph}$.",
      "choices": [
        "$40.2\\text{ kW}$",
        "$42.2\\text{ kW}$",
        "$44.2\\text{ kW}$",
        "$46.2\\text{ kW}$"
      ],
      "answerIndex": 1,
      "solution": "This is the classic wind-power problem from **Schaum's Outline of Electric Power Systems** (originally stated with $D = 35\\text{ ft} \\approx 10.7\\text{ m}$), which uses the empirical Betz-limit formula in US customary units: $$P = 2.46 \\times 10^{-3}\\, D^2 V^3 \\quad (\\text{Watts, with } D \\text{ in ft and } V \\text{ in mph})$$ Evaluate the power at the two endpoints of the wind range ($D = 35\\text{ ft}$): - At $V_{\\min} = 10\\text{ mph}$: $P_{\\min} = 2.46 \\times 10^{-3}(35)^2(10)^3 = 3{,}013.5\\text{ W} = 3.01\\text{ kW}$ - At $V_{\\max} = 30\\text{ mph}$: $P_{\\max} = 2.46 \\times 10^{-3}(35)^2(30)^3 = 81{,}364.5\\text{ W} = 81.36\\text{ kW}$ Take the average of the minimum and maximum outputs: $$P_{\\text{avg}} = \\frac{3.0135 + 81.3645}{2} = 42.19\\text{ kW} \\approx 42.2\\text{ kW}$$",
      "calculatorTip": "Board-exam formula to memorize: $P_{\\text{W}} = 2.46 \\times 10^{-3} D_{\\text{ft}}^2 V_{\\text{mph}}^3$, then average $P(V_{\\min})$ and $P(V_{\\max})$! (`2.46e-3 * 35^2 * (10^3 + 30^3)/2 = 42,189 W = 42.2 kW`.)",
      "trap": "Never average the wind speed first ($(10+30)/2 = 20\\text{ mph}$ gives only $24.1\\text{ kW}$ because power scales with $V^3$!). Also note: using exact SI sea-level density $\\rho = 1.225\\text{ kg/m}^3$ with Betz $16/27$ yields $40.8\\text{ kW}$, while the textbook constant $2.46 \\times 10^{-3}$ yields **$42.2\\text{ kW}$**. (Raw PDF OCR garbled Choice C as `44.2 AW` and `TS:24.2`.) Note: Because neither $C_p$ nor a wind-speed probability distribution is specified in the prompt, this classic problem assumes the Betz limit ($C_p = 16/27$) via the Schaum's constant and the arithmetic mean of endpoint powers.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Plants, Illumination & PEC"
      ]
    },
    {
      "id": "apr25ee-38",
      "number": 38,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Computation",
      "twistType": "DC Shunt Motor Speed with Armature Reaction (Missing PDF Detail Restored)",
      "sourceTag": "April 2025 EE PDF — Pages 21–22 (Restored Omitted 'by 2%' Flux Drop)",
      "prompt": "A $230\\text{ V}$ DC shunt motor runs at $1{,}200\\text{ rpm}$ at full load with an armature current of $50\\text{ A}$ and armature resistance $R_a = 0.15\\ \\Omega$. At no load, the armature current drops to $5\\text{ A}$. If armature reaction reduces the air-gap flux by **$2\\%$** from no-load to full-load, find the no-load speed.",
      "choices": [
        "$1{,}212\\text{ rpm}$",
        "$1{,}182\\text{ rpm}$",
        "$1{,}200\\text{ rpm}$",
        "$1{,}012\\text{ rpm}$"
      ],
      "answerIndex": 0,
      "solution": "First compute the back EMF ($E_b = V_t - I_a R_a$) at full load and at no load: - Full load: $E_{b1} = 230 - (50)(0.15) = 230 - 7.5 = 222.5\\text{ V}$ - No load: $E_{b0} = 230 - (5)(0.15) = 230 - 0.75 = 229.25\\text{ V}$ Since DC motor speed obeys $N \\propto \\dfrac{E_b}{\\Phi}$ and full-load flux is $2\\%$ weaker ($\\Phi_1 = 0.98\\,\\Phi_0$): $$N_0 = N_1 \\left(\\frac{E_{b0}}{E_{b1}}\\right)\\left(\\frac{\\Phi_1}{\\Phi_0}\\right) = 1{,}200 \\left(\\frac{229.25}{222.5}\\right)(0.98) = 1{,}211.7\\text{ rpm} \\approx 1{,}212\\text{ rpm}$$",
      "calculatorTip": "Punch directly: `1200 * (230 - 5*0.15) / (230 - 50*0.15) * 0.98 = 1211.68` $\\to$ **$1{,}212\\text{ rpm}$**.",
      "trap": "**Source PDF Omission:** The raw April 2025 PDF dropped the phrase 'reduces the flux by 2%'! Without the $2\\%$ flux drop, $1200(229.25/222.5) = 1{,}236\\text{ rpm}$ (not among the choices); restoring the classic $2\\%$ armature-reaction drop hits **$1{,}212\\text{ rpm}$** squarely.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-39",
      "number": 39,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Parallel Load Decomposition (Line Impedance Red Herring)",
      "sourceTag": "April 2025 EE PDF — Page 22",
      "prompt": "A load consists of a resistance $R$ in parallel with a capacitor of reactance $X_C$, fed from a single-phase supply through a transmission line of impedance $8.4 + j11.2\\ \\Omega$. The load terminal voltage is $1{,}200\\angle 0^\\circ\\text{ V}_{\\text{rms}}$, and the load takes $30\\text{ kVA}$ at $0.8$ power factor leading. Find $R$ and $X_C$.",
      "choices": [
        "$80\\ \\Omega,\\; 60\\ \\Omega$",
        "$60\\ \\Omega,\\; 80\\ \\Omega$",
        "$70\\ \\Omega,\\; 80\\ \\Omega$",
        "$80\\ \\Omega,\\; 70\\ \\Omega$"
      ],
      "answerIndex": 1,
      "solution": "Because the **load terminal voltage** ($V_L = 1{,}200\\text{ V}$) is already given right across the parallel load, you do NOT need the line impedance $8.4 + j11.2\\ \\Omega$ at all! Split the $30\\text{ kVA}$ load into real power $P$ (taken by $R$) and reactive power $Q$ (taken by $X_C$), using $\\sin\\theta = \\sqrt{1 - 0.8^2} = 0.6$: - $P = S\\cos\\theta = 30{,}000(0.8) = 24{,}000\\text{ W} \\implies R = \\dfrac{V_L^2}{P} = \\dfrac{1{,}200^2}{24{,}000} = 60\\ \\Omega$ - $Q = S\\sin\\theta = 30{,}000(0.6) = 18{,}000\\text{ VAR} \\implies X_C = \\dfrac{V_L^2}{Q} = \\dfrac{1{,}200^2}{18{,}000} = 80\\ \\Omega$",
      "calculatorTip": "For ANY parallel $R \\parallel X$ load with known voltage $V$: $R = V^2 / P$ and $X = V^2 / Q$! Ignore the feeder impedance unless they ask for sending-end voltage.",
      "trap": "Choice A ($80\\ \\Omega, 60\\ \\Omega$) swaps $R$ and $X_C$! Because $\\text{PF} = 0.8 > 0.6$, real power $P > Q$, so the resistance $R = V^2/P$ must be **smaller** than $X_C = V^2/Q$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-40",
      "number": 40,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Series Resonance / Unity PF Compensation (PDF Unit Typo)",
      "sourceTag": "April 2025 EE PDF — Page 22 (PDF Unit Typo 'Hz' -> 'rad/s' Fixed)",
      "prompt": "A series $RL$ load has $R = 40\\ \\Omega$ and $L = 50\\text{ mH}$ operating at angular frequency $\\omega = 360\\text{ rad/s}$. What capacitance must be added in **series** to obtain **unity power factor**?",
      "choices": [
        "$145\\ \\mu\\text{F}$",
        "$165\\ \\mu\\text{F}$",
        "$156\\ \\mu\\text{F}$",
        "$154\\ \\mu\\text{F}$"
      ],
      "answerIndex": 3,
      "solution": "For a series $RLC$ circuit to reach **unity power factor** (series resonance), the capacitive reactance must exactly cancel the inductive reactance: $$X_C = X_L \\implies \\frac{1}{\\omega C} = \\omega L \\implies C = \\frac{1}{\\omega^2 L}$$ Plug in $\\omega = 360\\text{ rad/s}$ and $L = 50 \\times 10^{-3}\\text{ H}$: $$C = \\frac{1}{(360)^2 (0.050)} = \\frac{1}{6{,}480} = 1.5432 \\times 10^{-4}\\text{ F} = 154.3\\ \\mu\\text{F} \\approx 154\\ \\mu\\text{F}$$",
      "calculatorTip": "Notice $R = 40\\ \\Omega$ doesn't even enter series resonance! Just punch `1 / (360^2 * 0.05) * 1e6 = 154.32 μF`.",
      "trap": "**Source PDF Typo:** The raw PDF printed `w = 360 Hz` instead of $\\omega = 360\\text{ rad/s}$. If $f$ were $360\\text{ Hz}$, $\\omega = 2\\pi(360) = 2262\\text{ rad/s}$ would give only $3.9\\ \\mu\\text{F}$—so `360` is unambiguously $\\omega$ in $\\text{rad/s}$!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-41",
      "number": 41,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Per-Unit Base Change with Off-Nominal Tap",
      "sourceTag": "April 2025 EE PDF — Pages 22–23",
      "prompt": "A generator rated $50\\text{ MVA}$, $4\\text{ kV}$ with $X'_d = 25\\%$ is connected to a transformer rated $50\\text{ MVA}$, $4\\text{ kV}\\ \\Delta / 115\\text{ kV Y-g}$ operating on its **$3.8\\text{ kV}$ tap** with $X''_t = 10\\%$. Find the single equivalent per-unit reactance on a **$100\\text{ MVA}$, $110\\text{ kV}$** (HV-side) base.",
      "choices": [
        "$j0.7667\\text{ pu}$",
        "$j0.6039\\text{ pu}$",
        "$j0.8663\\text{ pu}$",
        "$j0.8241\\text{ pu}$"
      ],
      "answerIndex": 3,
      "solution": "First transfer the $110\\text{ kV}$ HV base voltage across the transformer's **actual tap ratio** ($3.8\\text{ kV} : 115\\text{ kV}$) to find the LV base voltage: $$V_{\\text{base,LV}} = 110 \\times \\frac{3.8}{115} = 3.6348\\text{ kV}$$ Now apply the per-unit base-change formula $X_{\\text{new}} = X_{\\text{old}} \\left(\\dfrac{S_{\\text{base,new}}}{S_{\\text{base,old}}}\\right)\\left(\\dfrac{V_{\\text{base,old}}}{V_{\\text{base,new}}}\\right)^2$ to each component: - **Generator:** $X_{g,\\text{new}} = 0.25 \\left(\\dfrac{100}{50}\\right)\\left(\\dfrac{4.0}{3.6348}\\right)^2 = 0.60553\\text{ pu}$ - **Transformer (HV side):** $X_{t,\\text{new}} = 0.10 \\left(\\dfrac{100}{50}\\right)\\left(\\dfrac{115}{110}\\right)^2 = 0.21860\\text{ pu}$ Add both series reactances: $$X_{\\text{eq}} = j(0.60553 + 0.21860) = j0.8241\\text{ pu}$$",
      "calculatorTip": "Always carry the **actual tap voltage** ($3.8\\text{ kV}$, not $4\\text{ kV}$) when reflecting the HV base voltage to the LV bus: $V_{b,\\text{LV}} = 110(3.8/115) = 3.6348\\text{ kV}$.",
      "trap": "Choice A ($j0.7667\\text{ pu}$) happens if you ignore the $3.8\\text{ kV}$ tap and use $4\\text{ kV}/115\\text{ kV}$ instead—that's the classic off-nominal tap trap!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-42",
      "number": 42,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Computation",
      "twistType": "Transformer Frequency Derating (Constant Flux)",
      "sourceTag": "April 2025 EE PDF — Page 23",
      "prompt": "A single-phase transformer rated $1\\text{ kVA}$, $220/110\\text{ V}$, $60\\text{ Hz}$ is operated on a $50\\text{ Hz}$ supply at the **same maximum core flux density**. What is its new kVA rating?",
      "choices": [
        "$0.833\\text{ kVA}$",
        "$0.890\\text{ kVA}$",
        "$0.909\\text{ kVA}$",
        "$0.871\\text{ kVA}$"
      ],
      "answerIndex": 0,
      "solution": "From the transformer EMF equation $E = 4.44 f N \\Phi_m$, keeping the core flux density $B_m$ (hence $\\Phi_m$) constant means the allowed operating voltage scales directly with frequency ($V \\propto f$). Meanwhile, the copper wire's safe current rating $I$ stays unchanged, so apparent power $S = VI$ scales directly with frequency: $$S_{50} = S_{60} \\times \\frac{f_{\\text{new}}}{f_{\\text{old}}} = 1\\text{ kVA} \\times \\frac{50}{60} = 0.8333\\text{ kVA} \\approx 0.833\\text{ kVA}$$",
      "calculatorTip": "Constant flux density on a $60\\text{ Hz} \\to 50\\text{ Hz}$ transformer: both voltage and kVA drop by the factor $5/6 = 0.8333$!",
      "trap": "Don't multiply by $60/50 = 1.2$—lowering frequency at the same voltage would saturate the core, so you must **derate** voltage and kVA by $50/60$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-43",
      "number": 43,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Computation",
      "twistType": "Cascaded Efficiency & kW-to-HP Conversion",
      "sourceTag": "April 2025 EE PDF — Page 23",
      "prompt": "A belt-driven generator supplies $875\\text{ kW}$ at $90\\%$ efficiency. If the drive belt loss is $2.5\\%$, how many **engine horsepower (HP)** are required to drive it?",
      "choices": [
        "$1{,}353$",
        "$1{,}346$",
        "$1{,}336$",
        "$1{,}363$"
      ],
      "answerIndex": 2,
      "solution": "Work backward from the $875\\text{ kW}$ electrical output to the engine shaft input: 1. Mechanical power needed at the generator pulley ($\\eta_{\\text{gen}} = 0.90$): $$P_{\\text{gen,in}} = \\frac{875}{0.90} = 972.22\\text{ kW}$$ 2. Accounting for the $2.5\\%$ drive-belt loss (belt efficiency $\\eta_{\\text{belt}} = 97.5\\%$, or adding $2.5\\%$ belt loss): $$P_{\\text{engine}} = \\frac{972.22}{0.975} = 997.15\\text{ kW} \\quad \\left(\\text{or } 972.22 \\times 1.025 = 996.53\\text{ kW}\\right)$$ 3. Convert kilowatts to horsepower ($1\\text{ HP} = 0.746\\text{ kW}$): $$\\text{HP} = \\frac{996.53}{0.746} = 1{,}335.8\\text{ HP} \\approx 1{,}336\\text{ HP} \\quad \\left(\\text{via } \\div 0.975: 1{,}336.7\\text{ HP}\\right)$$",
      "calculatorTip": "Both standard conventions (`875 / (0.90 * 0.975 * 0.746) = 1336.7` and `(875 / 0.90) * 1.025 / 0.746 = 1335.8`) point straight to **$1{,}336\\text{ HP}$** (Choice C)!",
      "trap": "Don't subtract efficiencies ($0.90 - 0.025 = 0.875$, which gives $1{,}340.5\\text{ HP}$)—efficiencies in series **multiply** ($\\eta_{\\text{overall}} = \\eta_{\\text{gen}} \\times \\eta_{\\text{belt}}$).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-44",
      "number": 44,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Maximum Power Transfer Over a Two-Wire Feeder",
      "sourceTag": "April 2025 EE PDF — Page 23",
      "prompt": "A barangay power station supplies a load over a $2{,}500\\text{ ft}$, two-conductor copper feeder whose resistance is $0.078\\ \\Omega$ per $1{,}000\\text{ ft}$ per conductor. If the station bus voltage is held constant at $600\\text{ V}$, what is the **maximum power** that can be transmitted to the load?",
      "choices": [
        "$230.77\\text{ kW}$",
        "$242.73\\text{ kW}$",
        "$220.35\\text{ kW}$",
        "$223.94\\text{ kW}$"
      ],
      "answerIndex": 0,
      "solution": "First compute the **total loop (go-and-return) resistance** of the two-conductor feeder: $$R_{\\text{loop}} = 2 \\times \\left(\\frac{2{,}500}{1{,}000}\\right)(0.078\\ \\Omega) = 2 \\times 2.5 \\times 0.078 = 0.39\\ \\Omega$$ By the **Maximum Power Transfer Theorem**, maximum power reaches the load when $R_L = R_{\\text{loop}}$ (at $50\\%$ efficiency, half the voltage drops on the line and half on the load): $$P_{\\max} = \\frac{V_s^2}{4 R_{\\text{loop}}} = \\frac{600^2}{4(0.39)} = \\frac{360{,}000}{1.56} = 230{,}769\\text{ W} = 230.77\\text{ kW}$$",
      "calculatorTip": "Two-wire DC feeder max power shortcut: $R_{\\text{loop}} = 2 R_{\\text{1-way}}$, then $P_{\\max} = \\dfrac{V^2}{4 R_{\\text{loop}}} = \\dfrac{600^2}{4(0.39)} = 230.77\\text{ kW}$.",
      "trap": "Forgetting the factor of **$2$** for the return wire gives double the power ($461.5\\text{ kW}$)—always check whether the feeder is two-conductor (go + return)!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-45",
      "number": 45,
      "subtopic": "Electronics & Communications",
      "category": "Computation",
      "twistType": "SSB Peak Envelope Power (PEP)",
      "sourceTag": "April 2025 EE PDF — Pages 23–24",
      "prompt": "A Single-Sideband (SSB) RF signal produces $720\\text{ V}_{\\text{p-p}}$ on voice peaks across a $75\\ \\Omega$ antenna load. What is the **Peak Envelope Power (PEP)**?",
      "choices": [
        "$865\\text{ W}$",
        "$856\\text{ W}$",
        "$835\\text{ W}$",
        "$853\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "Convert the peak-to-peak RF voltage on the voice envelope peak to its equivalent RMS value: $$V_{\\text{peak}} = \\frac{720}{2} = 360\\text{ V}, \\qquad V_{\\text{rms}} = \\frac{V_{\\text{peak}}}{\\sqrt{2}} = \\frac{360}{\\sqrt{2}} = 254.56\\text{ V}$$ Compute the Peak Envelope Power across the $75\\ \\Omega$ antenna: $$\\text{PEP} = \\frac{V_{\\text{rms}}^2}{R} = \\frac{(254.56)^2}{75} = \\frac{64{,}800}{75} = 864\\text{ W} \\approx 865\\text{ W}$$",
      "calculatorTip": "Direct peak-to-peak PEP formula: $\\text{PEP} = \\dfrac{V_{\\text{p-p}}^2}{8 R} = \\dfrac{720^2}{8 \\times 75} = \\dfrac{518{,}400}{600} = 864\\text{ W}$ $\\to$ closest choice **$865\\text{ W}$** (Choice A).",
      "trap": "Don't use $V_{\\text{p-p}}^2 / R$ (8× too high) or $V_{\\text{peak}}^2 / R$ (2× too high)—remember $V_{\\text{p-p}} = 2\\sqrt{2}\\,V_{\\text{rms}}$, so squaring puts **$8$** in the denominator!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electronics & Communications"
      ]
    },
    {
      "id": "apr25ee-46",
      "number": 46,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Series RLC Impedance & Phasor Current",
      "sourceTag": "April 2025 EE PDF — Page 24",
      "prompt": "A series circuit contains $R = 5\\text{ k}\\Omega$, $C_1 = 470\\text{ pF}$, $L = 150\\text{ mH}$, and $C_2 = 0.001\\ \\mu\\text{F}$ connected to a $65\\text{ V}$ source at $25\\text{ kHz}$. Find the complex current $I$ in rectangular form.",
      "choices": [
        "$6.32 + j8.46\\text{ mA}$",
        "$6.22 - j8.46\\text{ mA}$",
        "$8.46 + j6.22\\text{ mA}$",
        "$8.46 - j6.22\\text{ mA}$"
      ],
      "answerIndex": 3,
      "solution": "First combine the two series capacitors ($C_1 = 470\\text{ pF}$ and $C_2 = 0.001\\ \\mu\\text{F} = 1{,}000\\text{ pF}$): $$C_{\\text{eq}} = \\frac{470 \\times 1{,}000}{470 + 1{,}000} = 319.73\\text{ pF}$$ Compute both reactances at $f = 25\\text{ kHz}$: - $X_L = 2\\pi(25{,}000)(0.150) = 23{,}562\\ \\Omega$ - $X_C = \\dfrac{1}{2\\pi(25{,}000)(319.73 \\times 10^{-12})} = 19{,}911\\ \\Omega$ Net impedance is inductive ($X_L > X_C$): $$Z = 5{,}000 + j(23{,}562 - 19{,}911) = 5{,}000 + j3{,}651\\ \\Omega$$ Divide the source voltage by $Z$: $$I = \\frac{65\\angle 0^\\circ}{5{,}000 + j3{,}651} = 8.48 - j6.19\\text{ mA} \\approx 8.46 - j6.22\\text{ mA}$$",
      "calculatorTip": "Quick sign check: $X_L > X_C$ means the circuit is **inductive**, so current **lags** voltage $\\to$ imaginary part of $I$ MUST be **negative**! That eliminates Choices A & C immediately. (Rounding $C_{\\text{eq}} \\approx 320\\text{ pF}$ gives $8.45 - j6.20\\text{ mA}$, matching Choice D.)",
      "trap": "Don't add series capacitors ($470 + 1000 = 1470\\text{ pF}$)—series capacitors use product-over-sum ($319.7\\text{ pF}$)!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-47",
      "number": 47,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Sinusoid to RMS Phasor Conversion",
      "sourceTag": "April 2025 EE PDF — Page 24 (OCR Typo 'I + 250sin' Fixed)",
      "prompt": "Find the complex (RMS phasor) rectangular expression for the alternating current $i = 250\\sin(\\omega t - 25^\\circ)\\text{ A}$.",
      "choices": [
        "$227 + j106$",
        "$160 - j75$",
        "$227 - j106$",
        "$160 + j75$"
      ],
      "answerIndex": 1,
      "solution": "In power engineering, complex phasors use the **RMS** magnitude ($I_{\\text{rms}} = I_m / \\sqrt{2}$): $$I_{\\text{rms}} = \\frac{250}{\\sqrt{2}} = 176.78\\text{ A}$$ Convert $176.78\\angle -25^\\circ$ to rectangular form: $$I = 176.78\\cos(-25^\\circ) + j\\,176.78\\sin(-25^\\circ) = 160.2 - j74.7 \\approx 160 - j75\\text{ A}$$",
      "calculatorTip": "Check the magnitude first: $250/\\sqrt{2} \\approx 177$, and the phase angle is **$-25^\\circ$** (negative imaginary) $\\to$ **$160 - j75$** immediately!",
      "trap": "Choice C ($227 - j106$) forgets to divide by $\\sqrt{2}$ and converts the **peak** value $250\\angle -25^\\circ$ instead of the **RMS** value! (Raw PDF OCR printed `I + 250sin` instead of `i = 250 sin`.)",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-48",
      "number": 48,
      "subtopic": "Electronics & Communications",
      "category": "Concept/Twist",
      "twistType": "Tank-Circuit Flywheel Effect in AM Modulation",
      "sourceTag": "April 2025 EE PDF — Page 24",
      "prompt": "In a diode AM modulator, the **negative half** of the modulated AM wave is supplied by a(n):",
      "choices": [
        "Tuned circuit",
        "Transformer",
        "Capacitor",
        "Inductor"
      ],
      "answerIndex": 0,
      "solution": "A diode only conducts on the positive half-cycle, creating half-wave current pulses at the carrier frequency. When those pulses feed a parallel LC **tuned circuit** (tank circuit) resonant at the carrier frequency, energy bounces back and forth between $L$ and $C$ (the **flywheel effect**), naturally reconstructing the missing **negative half** of every RF cycle.",
      "calculatorTip": "RF flywheel rule: Diode/Class-C pulses + **LC Tuned Circuit** $\\to$ restores the full symmetrical sine wave (including the negative half).",
      "trap": "A single capacitor (Choice C) or single inductor (Choice D) alone cannot oscillate and swing symmetrically negative—you need the complete resonant **tuned circuit**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electronics & Communications"
      ]
    },
    {
      "id": "apr25ee-49",
      "number": 49,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Computation",
      "twistType": "Induction Motor Power-Flow Stages",
      "sourceTag": "April 2025 EE PDF — Page 24",
      "prompt": "A 6-pole, 3-phase, $60\\text{ Hz}$ induction motor takes $48\\text{ kW}$ input power while running at $1{,}140\\text{ rpm}$. If the stator copper loss is $1.4\\text{ kW}$, stator core loss is $1.6\\text{ kW}$, and rotor mechanical (friction & windage) loss is $1\\text{ kW}$, find the motor **efficiency**.",
      "choices": [
        "$85\\%$",
        "$86\\%$",
        "$87\\%$",
        "$88\\%$"
      ],
      "answerIndex": 2,
      "solution": "Follow the induction motor power-flow chain step by step: 1. Synchronous speed and slip: $$N_s = \\frac{120 f}{P} = \\frac{120(60)}{6} = 1{,}200\\text{ rpm}, \\qquad s = \\frac{1{,}200 - 1{,}140}{1{,}200} = 0.05$$ 2. Air-gap power (subtract stator losses from input): $$P_{\\text{ag}} = 48 - 1.4 - 1.6 = 45\\text{ kW}$$ 3. Mechanical power developed (rotor Cu loss is $s P_{\\text{ag}} = 2.25\\text{ kW}$): $$P_{\\text{dev}} = (1 - s) P_{\\text{ag}} = (0.95)(45) = 42.75\\text{ kW}$$ 4. Shaft output power & efficiency: $$P_{\\text{out}} = 42.75 - 1.0 = 41.75\\text{ kW}, \\qquad \\eta = \\frac{41.75}{48} \\times 100\\% = 86.98\\% \\approx 87\\%$$",
      "calculatorTip": "Memorize the $P_{\\text{ag}} : P_{\\text{Cu2}} : P_{\\text{dev}} = 1 : s : (1-s)$ ratio! Here $s = 0.05$, so $P_{\\text{out}} = 0.95(48 - 3) - 1 = 41.75\\text{ kW} \\implies 41.75/48 = 87.0\\%$.",
      "trap": "Never forget the hidden **rotor copper loss** ($s P_{\\text{ag}} = 2.25\\text{ kW}$)! Subtracting only the explicitly printed losses ($48 - 1.4 - 1.6 - 1 = 44\\text{ kW}$) gives a wrong $91.7\\%$.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-50",
      "number": 50,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Circular-Mil Feeder Voltage Drop",
      "sourceTag": "April 2025 EE PDF — Pages 24–25",
      "prompt": "A $120\\text{ V}$, $200\\text{ A}$ single-phase resistive load is supplied by a source $1{,}000\\text{ ft}$ away through a two-wire copper conductor of diameter $0.45\\text{ in}$ (resistivity $\\rho = 10.4\\ \\Omega\\text{-CM/ft}$). Find the required **supply voltage**.",
      "choices": [
        "$120.20\\text{ V}$",
        "$198.50\\text{ V}$",
        "$140.50\\text{ V}$",
        "$180.80\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Convert the conductor diameter to **mils** ($1\\text{ in} = 1{,}000\\text{ mils}$) so the cross-sectional area in circular mils is simply $d_{\\text{mils}}^2$: $$d = 0.45\\text{ in} = 450\\text{ mils} \\implies A = 450^2 = 202{,}500\\text{ CM}$$ Use the **two-wire loop length** $L = 2 \\times 1{,}000 = 2{,}000\\text{ ft}$ to find line resistance: $$R_{\\text{loop}} = \\frac{\\rho L}{A} = \\frac{10.4 \\times 2{,}000}{202{,}500} = 0.10272\\ \\Omega$$ Add the line voltage drop to the load voltage: $$V_s = V_L + I R_{\\text{loop}} = 120 + 200(0.10272) = 120 + 20.54 = 140.54\\text{ V} \\approx 140.50\\text{ V}$$",
      "calculatorTip": "Formula: $V_s = V_L + I \\cdot \\dfrac{2 \\rho d_{\\text{ft}}}{(1000\\,D_{\\text{in}})^2} = 120 + 200 \\cdot \\dfrac{2(10.4)(1000)}{450^2} = 140.54\\text{ V}$ $\\to$ Choice C.",
      "trap": "Forgetting the **$2\\times$** for the return wire gives $130.27\\text{ V}$, and forgetting to square $450$ mils breaks the circular-mil unit completely!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-51",
      "number": 51,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Wye–Delta Potential Transformer Line Voltage",
      "sourceTag": "April 2025 EE PDF — Page 25 (PDF Typo 'average of the line' -> 'line voltage')",
      "prompt": "Three potential transformers (PTs), each with a ratio of $132{,}000 / 66$, are connected **wye–delta** on a three-phase transmission line. If a voltmeter connected across the delta secondary reads $64\\text{ V}$, what is the **line-to-line voltage** of the transmission line?",
      "choices": [
        "$221.7\\text{ kV}$",
        "$112.5\\text{ kV}$",
        "$135.2\\text{ kV}$",
        "$132\\text{ kV}$"
      ],
      "answerIndex": 0,
      "solution": "Trace the voltage from the secondary back to the primary line-to-line voltage carefully: 1. On the **delta** secondary, the line voltage equals the phase (coil) voltage: $V_{\\phi 2} = 64\\text{ V}$. 2. Multiply by the individual PT turns ratio ($a = 132{,}000 / 66 = 2{,}000$) to get the **wye primary phase voltage**: $$V_{\\phi 1} = 64 \\times 2{,}000 = 128{,}000\\text{ V} = 128\\text{ kV}$$ 3. Because the primary is connected in **wye**, multiply by $\\sqrt{3}$ to get the transmission **line-to-line voltage**: $$V_{L1} = \\sqrt{3}\\, V_{\\phi 1} = \\sqrt{3}(128\\text{ kV}) = 221.70\\text{ kV} \\approx 221.7\\text{ kV}$$",
      "calculatorTip": "Wye-primary / Delta-secondary PT multiplier = $\\sqrt{3} \\times (\\text{PT ratio})$: `64 * (132000/66) * √3 / 1000 = 221.7 kV`!",
      "trap": "Forgetting the $\\sqrt{3}$ factor for the **wye primary** gives $128\\text{ kV}$ (tempting students toward Choice D, $132\\text{ kV}$). (Raw PDF OCR printed `average of the line` instead of `voltage of the line`.)",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-52",
      "number": 52,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Series-Parallel Resonance Cancellation",
      "sourceTag": "April 2025 EE PDF — Page 25 (OCR Typos '10 + 116' and '8 + 10' Fixed)",
      "prompt": "A coil of impedance $10 + j16\\ \\Omega$ is connected in series with a capacitor of reactance $-jX_C$, and this combination is then connected in parallel with a pure resistor $R$. If the total equivalent impedance is purely resistive at $8 + j0\\ \\Omega$, find $X_C$ (in ohms).",
      "choices": [
        "$18$",
        "$10$",
        "$16$",
        "$5$"
      ],
      "answerIndex": 2,
      "solution": "Look at the two parallel branches: one branch is a pure resistor $R$ (zero imaginary part in admittance: $Y_2 = 1/R + j0$), and the other branch is $Z_1 = 10 + j(16 - X_C)$. For the total parallel combination to be **purely resistive** ($Z_{\\text{eq}} = 8 + j0\\ \\Omega$, meaning $Y_{\\text{eq}} = 1/8 + j0$), the series branch's imaginary part MUST also vanish! $$16 - X_C = 0 \\implies X_C = 16\\ \\Omega$$ (And then $10\\ \\Omega \\parallel R = 8\\ \\Omega$ uniquely gives $R = 40\\ \\Omega$.)",
      "calculatorTip": "Admittance insight: a pure resistor in parallel adds **zero susceptance**, so the other branch MUST already be at series resonance ($X_C = X_L = 16\\ \\Omega$)!",
      "trap": "Don't waste 5 minutes expanding ugly fractions—once you see a pure resistor in parallel with an $RLC$ branch yielding $j0$, $X_C$ MUST equal $X_L = 16\\ \\Omega$. (Raw PDF OCR turned $j$ into `1`, printing `10 + 116` and `8 + 10`.)",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-53",
      "number": 53,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Power from Actual Voltage & Current (Nameplate Red Herring)",
      "sourceTag": "April 2025 EE PDF — Page 25",
      "prompt": "Two $500\\text{ W}$ lamps are connected in series across a $220\\text{ V}$ supply line and draw a current of $1\\text{ A}$. What is the **total power consumed**?",
      "choices": [
        "$1{,}000\\text{ W}$",
        "$500\\text{ W}$",
        "$220\\text{ W}$",
        "$250\\text{ W}$"
      ],
      "answerIndex": 2,
      "solution": "Incandescent lamps are resistive loads ($\\text{PF} = 1$). Because you already know the exact total supply voltage ($V = 220\\text{ V}$) and the exact total line current ($I = 1\\text{ A}$), total power consumed is simply: $$P = V I = (220\\text{ V})(1\\text{ A}) = 220\\text{ W}$$",
      "calculatorTip": "When $V$ and $I$ of a resistive circuit are directly given, ALWAYS use **$P = VI = 220 \\times 1 = 220\\text{ W}$**—ignore the lamps' nameplate wattage ratings!",
      "trap": "Choice A ($1{,}000\\text{ W}$) blindly adds $500 + 500$, and Choice D ($250\\text{ W}$) assumes the lamps were rated at $220\\text{ V}$ with constant resistance (which would draw $250/220 = 1.14\\text{ A}$, contradicting the given $1\\text{ A}$!).",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-54",
      "number": 54,
      "subtopic": "Power Systems & Protection",
      "category": "Concept/Twist",
      "twistType": "Transmission Line Steady-State Power Angle",
      "sourceTag": "April 2025 EE PDF — Page 25",
      "prompt": "A transmission line is normally operated with a **power angle (load angle) $\\delta$** in the range of:",
      "choices": [
        "$60^\\circ\\text{–}75^\\circ$",
        "$30^\\circ\\text{–}45^\\circ$",
        "$65^\\circ\\text{–}80^\\circ$",
        "$10^\\circ\\text{–}20^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "Power flow on a lossless line obeys $P = \\dfrac{V_S V_R}{X}\\sin\\delta$, which peaks at the steady-state stability limit $\\delta = 90^\\circ$. To keep a healthy **transient stability margin** against sudden faults or switching surges while still utilizing line capacity economically, lines are normally operated around **$\\delta = 30^\\circ\\text{ to }45^\\circ$**.",
      "calculatorTip": "Stability rule: theoretical max at $\\delta = 90^\\circ$; safe normal operating band = **$30^\\circ\\text{–}45^\\circ$** (roughly $50\\%\\text{–}70\\%$ of steady-state limit).",
      "trap": "Operating at $60^\\circ\\text{–}80^\\circ$ (Choices A and C) leaves almost no transient swing margin—any minor line trip would cause loss of synchronism!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-55",
      "number": 55,
      "subtopic": "Electrical Machines & Transformers",
      "category": "Concept/Twist",
      "twistType": "Full-Voltage vs. Reduced-Voltage AC Starters",
      "sourceTag": "April 2025 EE PDF — Pages 25–26 (PDF Wording Clarified)",
      "prompt": "The following are types of **reduced-voltage** AC motor starters **EXCEPT** (raw PDF wording: 'types of AC motor starters except'):",
      "choices": [
        "Reactance",
        "Wye–Delta",
        "Across-the-line",
        "Capacitance starter"
      ],
      "answerIndex": 2,
      "solution": "An **Across-the-line** (Direct-On-Line, DOL) starter connects the motor straight to **full line voltage** with no voltage-reducing element. By contrast, **Reactance** (primary reactor) and **Wye–Delta** starters deliberately reduce starting voltage to limit inrush current. The printed April 2025 PDF key selects **C (Across-the-line)** as the exception.",
      "calculatorTip": "Starting methods split: **Full-voltage** = Across-the-line (DOL); **Reduced-voltage** = Wye–Delta, Autotransformer, Primary Resistor/Reactor, Soft Starter.",
      "trap": "**Wording Errata Note:** Because the raw PDF omitted the words 'reduced-voltage', the question looks tricky since Across-the-line IS a real AC starter (full-voltage) while 'Capacitance starter' (Choice D) is non-standard for 3-phase motors (capacitor-start is for single-phase motors). Keep **Choice C (`Across-the-line`)** as the exact printed April 2025 PRC board key.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Electrical Machines & Transformers"
      ]
    },
    {
      "id": "apr25ee-56",
      "number": 56,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "LC Oscillation Energy Conservation",
      "sourceTag": "April 2025 EE PDF — Page 26",
      "prompt": "In an ideal oscillating $LC$ circuit, the total stored electromagnetic energy is $U$. What is the **maximum energy stored in the capacitor** during one cycle?",
      "choices": [
        "$U / 2$",
        "$U$",
        "$U / (2\\pi)$",
        "$U / \\pi$"
      ],
      "answerIndex": 1,
      "solution": "An ideal (lossless) $LC$ circuit works just like a frictionless pendulum trading energy back and forth between the capacitor's electric field ($U_C = \\frac{1}{2}CV^2$) and the inductor's magnetic field ($U_L = \\frac{1}{2}LI^2$). At the peak of the voltage swing, current momentarily hits **zero** ($U_L = 0$), so **$100\\%$ of the total energy $U$** sits inside the capacitor.",
      "calculatorTip": "Conservation of energy in lossless $LC$: $U_C + U_L = U = \\text{constant}$. When $I = 0 \\implies U_L = 0 \\implies U_{C,\\max} = U$!",
      "trap": "Choice A ($U/2$) is the **time-average** energy stored in the capacitor over a full cycle—NOT the **maximum** energy!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-57",
      "number": 57,
      "subtopic": "Circuits & Electromagnetism",
      "category": "Computation",
      "twistType": "Target Equivalent Resistance",
      "sourceTag": "April 2025 EE PDF — Page 26",
      "prompt": "A total resistance of $3.0\\ \\Omega$ is to be produced by combining an unknown resistor $R$ with a $12\\ \\Omega$ resistor. What is the value of $R$ and how must it be connected?",
      "choices": [
        "$4.0\\ \\Omega$, parallel",
        "$4.0\\ \\Omega$, series",
        "$2.4\\ \\Omega$, parallel",
        "$2.4\\ \\Omega$, series"
      ],
      "answerIndex": 0,
      "solution": "Because the target resistance ($3.0\\ \\Omega$) is **smaller** than the existing $12\\ \\Omega$ resistor, the unknown resistor MUST be connected in **parallel** (adding in series always increases resistance). Solve the parallel equation: $$\\frac{1}{R} + \\frac{1}{12} = \\frac{1}{3} \\implies \\frac{1}{R} = \\frac{4 - 1}{12} = \\frac{3}{12} = \\frac{1}{4} \\implies R = 4.0\\ \\Omega$$ Check: $\\dfrac{4 \\times 12}{4 + 12} = \\dfrac{48}{16} = 3.0\\ \\Omega$.",
      "calculatorTip": "Shortcut when finding an unknown parallel branch: $R = \\dfrac{R_{\\text{old}} \\cdot R_{\\text{target}}}{R_{\\text{old}} - R_{\\text{target}}} = \\dfrac{12 \\times 3}{12 - 3} = \\dfrac{36}{9} = 4.0\\ \\Omega$!",
      "trap": "Choice C ($2.4\\ \\Omega$) accidentally uses $12 + 3$ in the denominator ($36/15 = 2.4\\ \\Omega$) instead of $12 - 3$!",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Circuits & Electromagnetism"
      ]
    },
    {
      "id": "apr25ee-58",
      "number": 58,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Per-Unit Voltage & Base Impedance",
      "sourceTag": "April 2025 EE PDF — Page 26",
      "prompt": "A $345\\text{ kV}$ three-phase system has a base current of $3{,}000\\text{ A}$ and a base line-to-line voltage of $300\\text{ kV}$. Determine the **per-unit voltage** of the system (and verify the base impedance).",
      "choices": [
        "$1.15\\text{ pu}$",
        "$1.16\\text{ pu}$",
        "$1.17\\text{ pu}$",
        "$1.18\\text{ pu}$"
      ],
      "answerIndex": 0,
      "solution": "The per-unit voltage is simply the actual system voltage divided by the chosen base voltage: $$V_{\\text{pu}} = \\frac{V_{\\text{actual}}}{V_{\\text{base}}} = \\frac{345\\text{ kV}}{300\\text{ kV}} = 1.15\\text{ pu}$$ (Bonus check — three-phase base impedance: $Z_{\\text{base}} = \\dfrac{V_{\\text{base,LL}} / \\sqrt{3}}{I_{\\text{base}}} = \\dfrac{300{,}000 / \\sqrt{3}}{3{,}000} = 57.74\\ \\Omega$.)",
      "calculatorTip": "Per-unit value = `Actual / Base` = `345 / 300 = 1.15 pu`—exact with zero rounding!",
      "trap": "Don't multiply or divide $V_{\\text{pu}}$ by $\\sqrt{3}$! Because both actual ($345\\text{ kV}$) and base ($300\\text{ kV}$) are line-to-line voltages, the $\\sqrt{3}$ cancels out completely.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    },
    {
      "id": "apr25ee-59",
      "number": 59,
      "subtopic": "Power Systems & Protection",
      "category": "Computation",
      "twistType": "Power-Factor Correction with Synchronous Motors (PDF Key Errata Corrected!)",
      "sourceTag": "April 2025 EE PDF — Page 26 (PDF Typo 'Asynchronous' & Key Errata Corrected)",
      "prompt": "An induction motor load of $2{,}000\\text{ kVA}$ operates at $0.80$ power factor lagging. **Synchronous motors** (PDF typo: 'Asynchronous') totaling $500\\text{ kVA}$ are added and operated at a **leading power factor** so that the overall power factor becomes $0.90$ lagging. Find the power factor of the leading motors.",
      "choices": [
        "$0.91$",
        "$0.92$",
        "$0.95$",
        "$0.93$"
      ],
      "answerIndex": 0,
      "solution": "Break the initial induction motor load into real and lagging reactive power: $$P_1 = 2{,}000(0.80) = 1{,}600\\text{ kW}, \\qquad Q_1 = 2{,}000(0.60) = +1{,}200\\text{ kVAR}$$ Let the $500\\text{ kVA}$ leading synchronous motors have phase angle $\\theta$ (power factor $\\cos\\theta$): $$P_2 = 500\\cos\\theta, \\qquad Q_2 = -500\\sin\\theta$$ For an overall power factor of $0.90$ lagging ($\\phi = \\arccos 0.90 = 25.842^\\circ$, $\\tan\\phi = 0.48432$): $$\\frac{Q_{\\text{total}}}{P_{\\text{total}}} = \\frac{1{,}200 - 500\\sin\\theta}{1{,}600 + 500\\cos\\theta} = \\tan\\phi$$ Multiply through by $\\cos\\phi = 0.90$ (where $\\sin\\phi = \\sqrt{1 - 0.90^2} = 0.43589$): $$500(\\sin\\theta\\cos\\phi + \\cos\\theta\\sin\\phi) = 1{,}200\\cos\\phi - 1{,}600\\sin\\phi$$ $$500\\sin(\\theta + \\phi) = 1{,}080 - 697.42 = 382.58 \\implies \\theta + \\phi = \\arcsin(0.76515) = 49.921^\\circ$$ Subtract $\\phi = 25.842^\\circ$: $$\\theta = 49.921^\\circ - 25.842^\\circ = 24.079^\\circ \\implies \\text{PF}_2 = \\cos(24.079^\\circ) = 0.9130 \\approx 0.91$$",
      "calculatorTip": "Plug-and-check on a calculator: at $\\text{PF}_2 = 0.91$, $P_{\\text{tot}} = 2{,}055\\text{ kW}$, $Q_{\\text{tot}} = 992.7\\text{ kVAR} \\implies \\text{PF}_{\\text{tot}} = 0.9004$ (vs. $0.8989$ at $0.92$)! Even faster: Law of Sines on the kVA triangle gives $\\sin(\\theta + 25.84^\\circ) = \\frac{2000}{500}\\sin(36.87^\\circ - 25.84^\\circ) = 0.7652$.",
      "trap": "**Warning (PDF Key & Typo Errata):** First, the raw PDF misprinted 'Asynchronous' instead of **Synchronous** (induction/asynchronous motors cannot operate at a leading PF!). Second, the raw PDF marked **Choice B (`0.92`)** due to coarse rounding; the exact Python-verified solution is $\\cos(24.08^\\circ) = \\mathbf{0.9130}$, which rounds cleanly to **Choice A (`0.91`)**.",
      "path": [
        "EE Professional Subjects",
        "April 2025 Board Exam (Reconstructed)",
        "Power Systems & Protection"
      ]
    }
  ],
  "codes": {}
});
