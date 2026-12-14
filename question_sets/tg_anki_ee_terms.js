window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_anki_ee_terms",
  "title": "Telegram Anki Bank: EE 1000+ Terms & PEC",
  "shortTitle": "Telegram Anki: EE & PEC Terms",
  "subject": "EE Professional Subjects",
  "weekTag": "Telegram Anki Bank",
  "recommendedMinutes": 150,
  "description": "240 verified, deduplicated REE Electrical Engineering & PEC MCQs curated from the Telegram REE Community Anki decks (EE 1000 Terms, 260 EE Terms, and PEC & PDC).",
  "codes": {
    "Telegram Terms & Anki Bank": "TG Bank"
  },
  "questions": [
    {
      "id": "tgee-001",
      "number": 1,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding",
      "sourceTag": "Anki · EE 1000 Terms (#001)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Electrodes permitted for grounding include all of the following EXCEPT:",
      "choices": [
        "Underground metal water pipe",
        "Concrete-encased electrode",
        "Metal frame of a building electrode",
        "Metal underground gas piping system"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Metal underground gas piping system** (Choice D). Metal underground gas piping is strictly prohibited as a grounding electrode under the PEC because fault current or arcing can puncture the pipe and ignite gas.",
      "calculatorTip": "Permitted electrodes: water pipe, building steel, concrete-encased (Ufer), ground ring, rods/plates — NEVER gas piping.",
      "trap": "Choices A, B, and C are all explicitly permitted grounding electrodes in PEC Article 2.50."
    },
    {
      "id": "tgee-002",
      "number": 2,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PDC Performance",
      "sourceTag": "Anki · EE 1000 Terms (#002)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following is NOT included in the evaluation of the technical performance of a distribution system according to the Philippine Distribution Code (PDC)?",
      "choices": [
        "Reliability",
        "Power quality",
        "System efficiency",
        "Collection efficiency"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Collection efficiency** (Choice D). The Philippine Distribution Code (PDC) evaluates technical performance using reliability, power quality, and system efficiency—not commercial billing metrics like collection efficiency.",
      "calculatorTip": "PDC Technical pillars = Reliability + Power Quality + System Efficiency (commercial collection is outside technical standards).",
      "trap": "Do not mix financial/commercial metrics (collection efficiency) with engineering technical performance metrics."
    },
    {
      "id": "tgee-003",
      "number": 3,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Network Theorems",
      "sourceTag": "Anki · EE 1000 Terms (#005)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following theorems enables multiple voltage (or current) sources to be combined directly into a single equivalent voltage (or current) source?",
      "choices": [
        "Millman's theorem",
        "Compensation theorem",
        "Superposition theorem",
        "Reciprocity theorem"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Millman's theorem** (Choice A). Millman's theorem directly combines multiple parallel voltage sources (with series impedances) or series current sources into a single equivalent source in one step.",
      "calculatorTip": "Millman = Parallel-Branch Merger: $V_{eq} = \\frac{\\sum V_k Y_k}{\\sum Y_k}$.",
      "trap": "Superposition (Choice C) evaluates one source at a time rather than collapsing all sources directly into one equivalent."
    },
    {
      "id": "tgee-004",
      "number": 4,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Energy Conversion",
      "sourceTag": "Anki · EE 1000 Terms (#008)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "One kilowatt-hour is equivalent to how many BTU?",
      "choices": [
        "3600",
        "860",
        "3413",
        "778"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **3413** (Choice C). One kilowatt-hour equals $3{,}600\\text{ kJ}$, and since $1\\text{ BTU} \\approx 1.055\\text{ kJ}$, dividing gives $3{,}600 / 1.055 \\approx 3{,}412\\text{–}3{,}413\\text{ BTU}$.",
      "calculatorTip": "Lock in $1\\text{ kWh} = 3{,}413\\text{ BTU} = 860\\text{ kcal} = 3.6\\text{ MJ}$.",
      "trap": "Choice B ($860$) is kilocalories per kWh, and Choice D ($778$) is ft-lbf per BTU—watch the target unit!"
    },
    {
      "id": "tgee-005",
      "number": 5,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Machines",
      "sourceTag": "Anki · EE 1000 Terms (#010)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In DC motors, carbon brushes are preferred over copper brushes primarily because:",
      "choices": [
        "they are stronger",
        "they produce less arcing",
        "they have low loss",
        "all of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **they produce less arcing** (Choice B). Carbon brushes have higher contact resistance and self-lubricating properties than copper, which dampens short-circuit currents in commutating coils and sharply reduces sparking/arcing.",
      "calculatorTip": "Carbon brushes = softer on copper commutator + higher contact drop = less arcing.",
      "trap": "Copper brushes actually carry more current density, so 'stronger' or 'lower loss' are distractors—commutation quality is the real reason."
    },
    {
      "id": "tgee-006",
      "number": 6,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power Systems",
      "sourceTag": "Anki · EE 1000 Terms (#011)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the standard meaning of 'fault level' in a power system?",
      "choices": [
        "fault current",
        "fault MVA",
        "fault power factor",
        "fault voltages"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **fault MVA** (Choice B). Fault level (short-circuit capacity) of a bus is conventionally expressed in fault MVA ($S_{sc} = \\sqrt{3}\\,V_{LL}\\,I_{sc}$), making breaker sizing independent of voltage level. (Note: In some North American utility contexts, fault level may also be expressed as fault current in kA, whereas fault MVA is the standard REE/IEC convention.)",
      "calculatorTip": "Fault level = Fault MVA = $S_{base} / X_{pu}$.",
      "trap": "Fault current (Choice A) depends on the operating voltage; utilities specify bus fault level in MVA."
    },
    {
      "id": "tgee-007",
      "number": 7,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "EPIRA & PDC Indices",
      "sourceTag": "Anki · EE 1000 Terms (#013)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under RA 9136 (EPIRA) and the Philippine Distribution Code, what does SAIFI stand for?",
      "choices": [
        "System Average Interruption Form Index",
        "System Average Interruption Frequency Index",
        "System Allowable Interruption Frequency Index",
        "System Allowance Interruption Form Index"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **System Average Interruption Frequency Index** (Choice B). SAIFI stands for System Average Interruption Frequency Index, measuring the average number of sustained interruptions a customer experiences per period.",
      "calculatorTip": "SAIFI = **F**requency (how often); SAIDI = **D**uration (how long).",
      "trap": "Watch spelling traps in the other choices ('Form Index', 'Allowable')—frequency is the key word for the F in SAIFI."
    },
    {
      "id": "tgee-008",
      "number": 8,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Dwelling Rules",
      "sourceTag": "Anki · EE 1000 Terms (#016)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Receptacle outlets in dwelling unit kitchens shall be located not more than how many millimeters above the countertop?",
      "choices": [
        "600",
        "250",
        "300",
        "500"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **500** (Choice D). Under the PEC, kitchen countertop receptacle outlets in dwelling units must be installed not more than $500\\text{ mm}$ (20 inches) above the countertop surface.",
      "calculatorTip": "Kitchen countertop receptacle max height = $500\\text{ mm}$ ($20\\text{ in}$).",
      "trap": "Do not confuse $500\\text{ mm}$ above countertop with $300\\text{ mm}$ max overhang or $600\\text{ mm}$ spacing rules."
    },
    {
      "id": "tgee-009",
      "number": 9,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding Rods",
      "sourceTag": "Anki · EE 1000 Terms (#017)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Grounding rod electrodes made of iron or steel shall be at least how many millimeters in diameter?",
      "choices": [
        "13",
        "16",
        "20",
        "6"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **16** (Choice B). PEC Article 2.50 requires iron or steel grounding rod electrodes to have a minimum diameter of $16\\text{ mm}$ (5/8 inch) to withstand driving and soil corrosion.",
      "calculatorTip": "Iron/steel ground rod $\\ge 16\\text{ mm}$; listed stainless/copper-clad non-ferrous rod $\\ge 13\\text{ mm}$.",
      "trap": "Choice A ($13\\text{ mm}$) applies only to listed non-ferrous/stainless rods—iron or steel rods require $16\\text{ mm}$."
    },
    {
      "id": "tgee-010",
      "number": 10,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Motor Compressors",
      "sourceTag": "Anki · EE 1000 Terms (#019)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Each hermetic motor-compressor shall have overload protection set at not more than what percent of its rated-load current?",
      "choices": [
        "130",
        "140",
        "175",
        "125"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **140** (Choice B). For hermetic refrigerant motor-compressors, PEC limits thermal overload relay protection to not more than $140\\%$ of the motor-compressor rated-load current (RLC).",
      "calculatorTip": "Hermetic motor-compressor overload relay max = $140\\%$ RLC (separate branch-circuit OCPD max = $175\\%$ to $225\\%$).",
      "trap": "Do not confuse $140\\%$ (overload relay) with $125\\%$ (standard motor conductor sizing) or $175\\%$ (branch short-circuit protection)."
    },
    {
      "id": "tgee-011",
      "number": 11,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PDC Voltage Levels",
      "sourceTag": "Anki · EE 1000 Terms (#022)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under RA 9136 (Electric Power Industry Reform Act of 2001) and Philippine codes, a voltage level exceeding 1 kV up to 34.5 kV is classified as:",
      "choices": [
        "low voltage",
        "medium voltage",
        "high voltage",
        "extra high voltage"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **medium voltage** (Choice B). Under EPIRA and the Philippine Grid/Distribution Codes, voltages exceeding $1\\text{ kV}$ up to $34.5\\text{ kV}$ are classified as Medium Voltage (MV).",
      "calculatorTip": "PH Voltage tiers: LV $\\le 1\\text{ kV}$, MV $1\\text{–}34.5\\text{ kV}$, HV $>34.5\\text{–}230\\text{ kV}$, EHV $>230\\text{ kV}$.",
      "trap": "High voltage (Choice C) starts above $34.5\\text{ kV}$ (e.g., $69\\text{ kV}$, $115\\text{ kV}$, $230\\text{ kV}$)."
    },
    {
      "id": "tgee-012",
      "number": 12,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "EPIRA & PDC Indices",
      "sourceTag": "Anki · EE 1000 Terms (#023)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under EPIRA and the Philippine Distribution Code, what does SAIDI stand for?",
      "choices": [
        "System Average Interruption Duration Index",
        "System Average Interruption Distribution Index",
        "System Average Interruption Demand Index",
        "System Average Interruption Difference Index"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **System Average Interruption Duration Index** (Choice A). SAIDI stands for System Average Interruption Duration Index, giving the total minutes or hours of sustained power interruption per customer served.",
      "calculatorTip": "SAI**D**I = **D**uration (total customer-minutes out / total customers).",
      "trap": "Do not confuse Duration (SAIDI) with Distribution or Demand in the distractor acronyms."
    },
    {
      "id": "tgee-013",
      "number": 13,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "AC Waveform Factors",
      "sourceTag": "Anki · EE 1000 Terms (#029)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The form factor of a sinusoidal voltage or current waveform is equal to:",
      "choices": [
        "1.11",
        "1.414",
        "1.21",
        "1.14"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **1.11** (Choice A). For a pure sine wave, the form factor is the ratio of RMS value to average value: $\\frac{V_m/\\sqrt{2}}{2V_m/\\pi} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$.",
      "calculatorTip": "Sine wave: **Form factor** = $\\text{RMS}/\\text{Avg} = 1.11$; **Crest (Peak) factor** = $\\text{Peak}/\\text{RMS} = 1.414$.",
      "trap": "Choice B ($1.414$) is the crest/peak factor ($\\sqrt{2}$), NOT the form factor!"
    },
    {
      "id": "tgee-014",
      "number": 14,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Definitions",
      "sourceTag": "Anki · EE 1000 Terms (#031)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the permanent joining of metal parts to form an electrically conductive path that ensures electrical continuity and the capacity to conduct safely any fault current likely to be imposed?",
      "choices": [
        "Counterpoise",
        "Air terminal",
        "Interlink",
        "Bonding"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Bonding** (Choice D). Bonding is the permanent joining of metallic parts to form an electrically conductive path ensuring electrical continuity and safe fault-current capacity.",
      "calculatorTip": "Bonding = tying metal parts together; Grounding = tying that bonded system to earth.",
      "trap": "Air terminal (lightning rod) and counterpoise (buried tower wire) are lightning-protection components, not the general PEC bonding definition."
    },
    {
      "id": "tgee-015",
      "number": 15,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Ground Ring",
      "sourceTag": "Anki · EE 1000 Terms (#032)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A ground ring shall be buried at a depth below the earth's surface of not less than how many millimeters?",
      "choices": [
        "750",
        "600",
        "1,000",
        "500"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **750** (Choice A). PEC requires a ground ring encircling a building or structure to be buried at a depth of not less than $750\\text{ mm}$ (30 inches) below the earth's surface.",
      "calculatorTip": "Ground ring rules: bare copper $\\ge 30\\text{ mm}^2$ (#2 AWG), length $\\ge 6{,}000\\text{ mm}$, depth $\\ge 750\\text{ mm}$.",
      "trap": "Choice B ($600\\text{ mm}$) is a common burial depth for conduits, not the PEC ground-ring depth ($750\\text{ mm}$)."
    },
    {
      "id": "tgee-016",
      "number": 16,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Three-Phase Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#034)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In a star (wye) connected three-phase system, the line current is:",
      "choices": [
        "0.707 times the phase current",
        "Equal to the phase current",
        "1.732 times the phase current",
        "1.414 times the phase current"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Equal to the phase current** (Choice B). In a wye (star) connected 3-phase system, each line wire feeds directly into one phase winding with no split, so line current equals phase current ($I_L = I_\\phi$).",
      "calculatorTip": "Star (Y): $I_L = I_\\phi$, $V_L = \\sqrt{3}\\,V_\\phi$. Delta ($\\Delta$): $V_L = V_\\phi$, $I_L = \\sqrt{3}\\,I_\\phi$.",
      "trap": "Choice C ($1.732\\times$) applies to line **voltage** in wye (or line **current** in delta)—never mix the two!"
    },
    {
      "id": "tgee-017",
      "number": 17,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Electric Heating",
      "sourceTag": "Anki · EE 1000 Terms (#035)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following methods of electric heating is based on the transformer principle?",
      "choices": [
        "resistance heating",
        "Eddy current heating",
        "Dielectric heating",
        "Induction heating"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Induction heating** (Choice D). Induction heating works like a transformer whose primary is the water-cooled work coil and whose shorted single-turn secondary is the conductive metal workpiece itself.",
      "calculatorTip": "Induction heating = transformer action in metals; Dielectric heating = capacitive loss in non-conductors.",
      "trap": "Resistance heating passes current via direct contact; dielectric heating targets insulators rather than transformer-coupled metals."
    },
    {
      "id": "tgee-018",
      "number": 18,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "PEC Motor Disconnect",
      "sourceTag": "Anki · EE 1000 Terms (#037)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the minimum ampere rating of the disconnecting means for a hermetic motor-compressor having a 30 A rated-load current?",
      "choices": [
        "75",
        "34.5",
        "52.5",
        "37.5"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **34.5** (Choice B). Under PEC, the disconnecting means for a hermetic motor-compressor must have an ampere rating of at least $115\\%$ of its rated-load current: $1.15 \\times 30\\text{ A} = 34.5\\text{ A}$.",
      "calculatorTip": "Key `1.15 * 30 = 34.5 A` (disconnecting means = $115\\%$; branch conductors = $125\\%$).",
      "trap": "Choice D ($37.5\\text{ A}$) is $125\\% \\times 30\\text{ A}$ (conductor sizing), NOT the $115\\%$ disconnecting means minimum!"
    },
    {
      "id": "tgee-019",
      "number": 19,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Blondel's Theorem",
      "sourceTag": "Anki · EE 1000 Terms (#040)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the minimum number of wattmeters required to measure unbalanced power in a 3-phase, 3-wire system?",
      "choices": [
        "2",
        "3",
        "4",
        "1"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **2** (Choice A). By Blondel's theorem, an $N$-wire system requires $(N - 1)$ wattmeters; thus a 3-phase, 3-wire system (balanced or unbalanced) needs a minimum of $3 - 1 = 2$ wattmeters.",
      "calculatorTip": "Blondel's Rule: $N$ wires $\\to (N - 1)$ wattmeters minimum (3 wires $\\to 2$ meters; 4 wires $\\to 3$ meters).",
      "trap": "A single wattmeter (Choice D) only works for a **balanced** load; unbalanced 3-wire loads require at least 2."
    },
    {
      "id": "tgee-020",
      "number": 20,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Generators",
      "sourceTag": "Anki · EE 1000 Terms (#043)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Low-speed, large salient-pole alternators are typically driven by:",
      "choices": [
        "steam turbines",
        "hydraulic turbines",
        "steam engine",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **hydraulic turbines** (Choice B). Hydraulic (hydro) turbines rotate slowly, so large low-speed salient-pole alternators with many poles are driven by hydraulic turbines.",
      "calculatorTip": "Hydro = Low speed + Many salient poles; Steam turbine = High speed (1800/3600 rpm) + 2 or 4 cylindrical poles.",
      "trap": "Steam turbines (Choice A) run at high speeds and drive smooth cylindrical-rotor turbo-alternators."
    },
    {
      "id": "tgee-021",
      "number": 21,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Alternator Hunting",
      "sourceTag": "Anki · EE 1000 Terms (#044)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Alternators driven by which prime mover do NOT have a tendency to hunt?",
      "choices": [
        "diesel engine",
        "hydraulic turbines",
        "steam turbines",
        "none of these"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **steam turbines** (Choice C). Steam turbines deliver smooth, continuous uniform torque (unlike reciprocating diesel engines with cyclic torque pulsations), so steam-turbine-driven alternators do not tend to hunt.",
      "calculatorTip": "Uniform torque (steam turbine) = no hunting; pulsating torque (diesel/reciprocating engine) = prone to hunting.",
      "trap": "Diesel engines (Choice A) are the prime movers MOST prone to hunting because of cylinder firing pulses."
    },
    {
      "id": "tgee-022",
      "number": 22,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Electromagnetism",
      "sourceTag": "Anki · EE 1000 Terms (#046)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The direction of an induced emf in a coil is always such that it opposes the change producing it. This statement is known as:",
      "choices": [
        "Joule's law",
        "Coulomb's law",
        "Lenz law",
        "Ewing's law"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Lenz law** (Choice C). Lenz's law states that the polarity of an induced emf always tends to drive current that opposes the change in magnetic flux producing it—a direct expression of energy conservation.",
      "calculatorTip": "Faraday gives magnitude ($e = N\\,d\\Phi/dt$); **Lenz** gives the minus sign (opposition).",
      "trap": "Do not confuse Joule's law (heating $I^2Rt$) or Coulomb's law (electrostatic force) with electromagnetic induction polarity."
    },
    {
      "id": "tgee-023",
      "number": 23,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetic Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#047)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The measure of the ease with which a material allows the establishment of magnetic flux in it is called:",
      "choices": [
        "permittivity",
        "conductivity",
        "permeability",
        "reluctivity"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **permeability** (Choice C). Permeability ($\\mu$) measures how easily a material allows magnetic flux lines to be established within it, analogous to electrical conductivity in electric circuits.",
      "calculatorTip": "Magnetic $\\leftrightarrow$ Electric analogs: Permeability $\\mu \\leftrightarrow$ Conductivity $\\sigma$; Permittivity $\\varepsilon$ is for electric fields.",
      "trap": "Choice A (permittivity) is for **electric** fields in capacitors, while reluctivity (Choice D) is the reciprocal of permeability."
    },
    {
      "id": "tgee-024",
      "number": 24,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Single-Phase Motors",
      "sourceTag": "Anki · EE 1000 Terms (#049)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which single-phase motor is most commonly used in small electric toys and low-torque appliances?",
      "choices": [
        "hysteresis",
        "shaded pole",
        "universal",
        "split phase"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **shaded pole** (Choice B). Shaded-pole motors are tiny, rugged, very inexpensive, and require no starting switch or capacitor, making them ideal for low-torque devices like toys, small fans, and clocks.",
      "calculatorTip": "Shaded-pole = cheapest, lowest starting torque (toys, desk fans, hair dryers).",
      "trap": "Universal motors (Choice C) are used when high speed and higher torque are needed (blenders, drills, mixers)."
    },
    {
      "id": "tgee-025",
      "number": 25,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Single-Phase Motors",
      "sourceTag": "Anki · EE 1000 Terms (#050)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of motor is commonly used in an electric shaver?",
      "choices": [
        "split phase",
        "capacitor run",
        "shaded pole",
        "universal"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **universal** (Choice D). Universal motors (AC/DC series motors) deliver very high speed and high power-to-weight ratio in compact housings, making them standard in electric shavers, food mixers, and hand drills.",
      "calculatorTip": "High-speed compact household appliances (shaver, mixer, vacuum, drill) = **Universal motor**.",
      "trap": "Shaded-pole motors lack the speed and torque needed for shavers or mixers."
    },
    {
      "id": "tgee-026",
      "number": 26,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Single-Phase Motors",
      "sourceTag": "Anki · EE 1000 Terms (#052)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A single-phase motor that can be operated using either an AC or a DC source is called a:",
      "choices": [
        "hysteresis",
        "universal",
        "reluctance",
        "shaded pole"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **universal** (Choice B). A universal motor is essentially a laminated-core series-wound motor that develops unidirectional torque on either AC or DC supply because both field and armature currents reverse together.",
      "calculatorTip": "Universal = works on AC **or** DC (series-wound with laminated stator core).",
      "trap": "Hysteresis, reluctance, and shaded-pole motors rely on AC rotating/shifting fields and will not run on DC."
    },
    {
      "id": "tgee-027",
      "number": 27,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · EE 1000 Terms (#055)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is a static device that transfers AC electrical energy from one circuit to another without changing frequency?",
      "choices": [
        "transducer",
        "transformer",
        "oscillator",
        "Inverter"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **transformer** (Choice B). A transformer is a static (no moving parts) electromagnetic device that transfers AC power between magnetically coupled circuits at the exact same frequency.",
      "calculatorTip": "Transformer changes $V$ and $I$, preserves **power** (ideally) and **frequency** ($f_1 = f_2$).",
      "trap": "Inverters convert DC to AC; oscillators generate AC waveforms from DC; transformers strictly keep AC frequency constant."
    },
    {
      "id": "tgee-028",
      "number": 28,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · EE 1000 Terms (#056)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What type of core is used for a high-frequency transformer?",
      "choices": [
        "Closed iron core",
        "Open iron core",
        "Aluminum core",
        "Air core"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Air core** (Choice D). High-frequency (RF) transformers use an air core (or ferrite) because laminated iron cores suffer massive eddy-current and hysteresis losses at radio frequencies.",
      "calculatorTip": "Core loss scales with $f$ and $f^2$ $\\implies$ High frequency needs **air core** (no iron loss!).",
      "trap": "Closed iron cores (Choice A) are for 50/60 Hz power transformers, not high-frequency RF circuits."
    },
    {
      "id": "tgee-029",
      "number": 29,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Accessories",
      "sourceTag": "Anki · EE 1000 Terms (#058)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which material is used as a moisture absorber in a transformer breather?",
      "choices": [
        "calcium carbide",
        "calcium sulfide",
        "calcium chloride",
        "Calcium carbonate"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **calcium chloride** (Choice C). A transformer breather contains a desiccant—traditionally silica gel or calcium chloride—to absorb moisture from air drawn into the conservator tank as oil cools.",
      "calculatorTip": "Transformer breather desiccants: **silica gel** or **calcium chloride** ($\\text{CaCl}_2$) absorb moisture.",
      "trap": "Calcium carbide reacts dangerously with water to make acetylene gas—never confuse it with calcium chloride!"
    },
    {
      "id": "tgee-030",
      "number": 30,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Speed",
      "sourceTag": "Anki · EE 1000 Terms (#062)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "If $p$ is the number of pairs of poles, $f$ is the frequency in Hz, and $N$ is the speed in rpm, what is the correct relationship for a synchronous alternator?",
      "choices": [
        "$f = pN/120$",
        "$p = fN/120$",
        "$f = pN/60$",
        "$N = fp/120$"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is $f = pN/60$ (Choice C). When $p$ represents the number of **pairs** of poles (so total poles $P = 2p$), synchronous frequency is $f = \\frac{P N}{120} = \\frac{(2p)N}{120} = \\frac{p N}{60}$.",
      "calculatorTip": "WATCH THE WORDING: total poles $P \\implies f = PN/120$; **pairs** of poles $p \\implies f = pN/60$!",
      "trap": "Choice A ($f = pN/120$) is the #1 board exam trap—it forgets that $p$ is **pairs** of poles, not total poles!"
    },
    {
      "id": "tgee-031",
      "number": 31,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetic Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#064)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the opposition offered by a material to the production of a magnetic field in or around it?",
      "choices": [
        "Hindrance",
        "Reluctance",
        "Permeance",
        "reluctivity"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Reluctance** (Choice B). Reluctance ($\\mathcal{R} = \\ell / \\mu A$) is the opposition a magnetic circuit offers to the establishment of magnetic flux—the magnetic twin of electrical resistance.",
      "calculatorTip": "Reluctance $\\mathcal{R} \\leftrightarrow$ Resistance $R$; Permeance $\\mathcal{P} = 1/\\mathcal{R} \\leftrightarrow$ Conductance $G$.",
      "trap": "Permeance (Choice C) is the **ease** of establishing flux (reciprocal of reluctance), and reluctivity is per unit length/area."
    },
    {
      "id": "tgee-032",
      "number": 32,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetism",
      "sourceTag": "Anki · EE 1000 Terms (#065)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the lagging of magnetic flux density behind the magnetizing force called?",
      "choices": [
        "magnetic inertia",
        "magnetic momentum",
        "hysteresis",
        "none of these"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **hysteresis** (Choice C). Hysteresis literally means 'lagging behind'—magnetic flux density $B$ lags behind the magnetizing force $H$ as the core undergoes cyclic magnetization.",
      "calculatorTip": "Hysteresis = $B$ lags $H$; the enclosed $B$-$H$ loop area equals hysteresis energy loss per cycle per unit volume.",
      "trap": "Magnetic inertia and magnetic momentum are made-up distractors for the real term hysteresis."
    },
    {
      "id": "tgee-033",
      "number": 33,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Lighting Loads",
      "sourceTag": "Anki · EE 1000 Terms (#067)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under PEC requirements, what is the minimum general lighting load for an office building in VA per square meter?",
      "choices": [
        "24",
        "28",
        "16",
        "18"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **28** (Choice B). PEC Table 2.20.2.3 specifies a minimum general lighting unit load of $28\\text{ VA/m}^2$ for office buildings (equivalent to $3.5\\text{ VA/ft}^2$ legacy / $28\\text{ VA/m}^2$ metric PEC).",
      "calculatorTip": "Key PEC Table 2.20.2.3 loads: Dwelling $24$, Office/Barber $28$, School/Bank $24\\text{–}28$, Hospital/Hotel $16\\text{ VA/m}^2$.",
      "trap": "Choice A ($24\\text{ VA/m}^2$) is for dwelling units and schools—office buildings require $28\\text{ VA/m}^2$."
    },
    {
      "id": "tgee-034",
      "number": 34,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "AC Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#070)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the total opposition to the flow of alternating current in an AC circuit called?",
      "choices": [
        "resistance",
        "reactance",
        "Impedance",
        "hindrance"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Impedance** (Choice C). Impedance ($Z = \\sqrt{R^2 + X^2}$) represents the total combined opposition of resistance and reactance to alternating current flow.",
      "calculatorTip": "DC total opposition = Resistance ($R$); AC total opposition = **Impedance ($Z$)**.",
      "trap": "Resistance (A) and reactance (B) are only individual components of total AC opposition."
    },
    {
      "id": "tgee-035",
      "number": 35,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transmission Lines",
      "sourceTag": "Anki · EE 1000 Terms (#071)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the tendency of alternating current to crowd toward the outer surface of a conductor called?",
      "choices": [
        "Seebeck effect",
        "Thompson effect",
        "Skin effect",
        "Hall effect"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Skin effect** (Choice C). Skin effect causes alternating current to crowd toward the outer surface (skin) of a conductor due to higher internal flux linkages at the center, raising effective AC resistance.",
      "calculatorTip": "Skin effect = AC crowds to the **outer skin** $\\implies R_{AC} > R_{DC}$.",
      "trap": "Seebeck and Thomson effects are thermoelectric temperature-voltage effects; Hall effect is transverse voltage in a magnetic field."
    },
    {
      "id": "tgee-036",
      "number": 36,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Protection",
      "sourceTag": "Anki · EE 1000 Terms (#073)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of protective relay is specifically suited for long high-voltage transmission lines?",
      "choices": [
        "Merz-Price relay",
        "Buchholz relay",
        "Mho relay",
        "Translay relay"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Mho relay** (Choice C). Mho (admittance-type distance) relays are standard for long high-voltage transmission lines because they are inherently directional and insensitive to load swings.",
      "calculatorTip": "Protection pairing: **Mho** $\\to$ Long transmission lines; **Buchholz** $\\to$ Oil transformers; **Merz-Price** $\\to$ Generators/transformers.",
      "trap": "Buchholz relays (Choice B) protect oil-immersed transformers, and Merz-Price is differential protection for machines/short zones."
    },
    {
      "id": "tgee-037",
      "number": 37,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Surges",
      "sourceTag": "Anki · EE 1000 Terms (#074)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Overvoltage surges in a power system may be caused by:",
      "choices": [
        "lightning",
        "resonance",
        "switching",
        "any of these"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **any of these** (Choice D). Overvoltage surges on power systems arise from external causes (lightning strikes) as well as internal causes (breaker switching transients and ferroresonance/resonance).",
      "calculatorTip": "Overvoltages = External (**lightning**) + Internal (**switching** & **resonance**).",
      "trap": "Picking only lightning (Choice A) misses internal switching surges, which actually dominate insulation design above 345 kV!"
    },
    {
      "id": "tgee-038",
      "number": 38,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding",
      "sourceTag": "Anki · EE 1000 Terms (#076)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the minimum concrete thickness encasing a concrete-encased grounding electrode in millimeters?",
      "choices": [
        "80",
        "60",
        "70",
        "50"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **50** (Choice D). A concrete-encased (Ufer) grounding electrode must be encased by at least $50\\text{ mm}$ (2 inches) of concrete in direct contact with earth.",
      "calculatorTip": "Ufer electrode: $\\ge 50\\text{ mm}$ concrete encasement, $\\ge 6\\text{ m}$ length, $\\ge 13\\text{ mm}$ rebar or $22\\text{ mm}^2$ (#4 AWG) copper.",
      "trap": "Do not confuse $50\\text{ mm}$ concrete cover with $750\\text{ mm}$ ground-ring burial depth."
    },
    {
      "id": "tgee-039",
      "number": 39,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Circuit Protection",
      "sourceTag": "Anki · EE 1000 Terms (#077)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following is NOT a primary rating considered when choosing a fuse?",
      "choices": [
        "voltage rating",
        "contact resistance",
        "interrupting rating",
        "ampere rating"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **contact resistance** (Choice B). Standard fuse selection requires matching voltage rating, continuous ampere rating, and interrupting capacity (kA)—not contact resistance.",
      "calculatorTip": "3 Fuse Ratings: **Voltage** ($\\ge V_{sys}$), **Current** (ampere), and **Interrupting Capacity** (AIC).",
      "trap": "All three of Choices A, C, and D are mandatory nameplate ratings printed on every power fuse."
    },
    {
      "id": "tgee-040",
      "number": 40,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power Factor Correction",
      "sourceTag": "Anki · EE 1000 Terms (#079)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Power capacitors used for power factor correction are rated in:",
      "choices": [
        "kVA",
        "kW",
        "kVAR",
        "nC"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **kVAR** (Choice C). Power-factor correction capacitors supply reactive power ($Q$), so they are rated in kilovolt-amperes reactive (kVAR) at a specified operating voltage and frequency.",
      "calculatorTip": "Real power = kW; Apparent power = kVA (transformers); Reactive power = **kVAR** (capacitors).",
      "trap": "Transformers and generators are rated in kVA, motors in kW/hp, and shunt capacitors in kVAR."
    },
    {
      "id": "tgee-041",
      "number": 41,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding Rods",
      "sourceTag": "Anki · EE 1000 Terms (#082)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Listed non-ferrous or stainless steel grounding rods shall not be less than how many millimeters in diameter?",
      "choices": [
        "13",
        "16",
        "20",
        "25"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **13** (Choice A). Under PEC, non-ferrous (copper-clad) or listed stainless steel grounding rods must have a minimum diameter of $13\\text{ mm}$ (1/2 inch), compared to $16\\text{ mm}$ for iron/steel rods.",
      "calculatorTip": "Listed non-ferrous/stainless ground rod $\\ge 13\\text{ mm}$; iron/steel rod $\\ge 16\\text{ mm}$.",
      "trap": "Choice B ($16\\text{ mm}$) is for ordinary iron or steel rods—listed non-ferrous rods may be down to $13\\text{ mm}$."
    },
    {
      "id": "tgee-042",
      "number": 42,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Fiber Optics",
      "sourceTag": "Anki · EE 1000 Terms (#083)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The optical detector in a fiber-optic communication receiver is usually a:",
      "choices": [
        "PIN diode coupled to a FET amplifier",
        "Schottky diode",
        "LED",
        "All of these"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **PIN diode coupled to a FET amplifier** (Choice A). Fiber-optic receivers convert incoming light pulses back into electrical signals using a fast photodetector—typically a PIN photodiode (or avalanche photodiode) coupled to a low-noise FET amplifier.",
      "calculatorTip": "Fiber link: Transmitter = LED/Laser $\\to$ Fiber $\\to$ Receiver = **PIN photodiode + FET amp**.",
      "trap": "An LED (Choice C) is a light **source** (transmitter), NOT a light detector!"
    },
    {
      "id": "tgee-043",
      "number": 43,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Circuit Breakers",
      "sourceTag": "Anki · EE 1000 Terms (#086)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In a circuit breaker, the time duration from the instant of the fault to the final extinction of the arc is known as:",
      "choices": [
        "total clearing time",
        "operation time",
        "lead time",
        "lag time"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **total clearing time** (Choice A). Total clearing time (or interrupting time) of a circuit breaker spans from the instant the fault initiates (or trip coil energizes) until the arc is completely extinguished.",
      "calculatorTip": "Total clearing time = Relay time + Breaker opening time + Arcing time.",
      "trap": "Do not confuse total clearing time with lead or lag phase terms."
    },
    {
      "id": "tgee-044",
      "number": 44,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Circuit Laws",
      "sourceTag": "Anki · EE 1000 Terms (#088)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Ohm's law does NOT apply to:",
      "choices": [
        "conductors",
        "semi-conductors",
        "ac circuit",
        "all of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **semi-conductors** (Choice B). Ohm's law ($V = IR$ with constant $R$) applies only to linear, bilateral metallic conductors at constant temperature—NOT to nonlinear devices like diodes, transistors, and semiconductors.",
      "calculatorTip": "Non-ohmic (nonlinear $V$-$I$ curve) = **semiconductors**, arc lamps, vacuum tubes, electrolytes.",
      "trap": "AC linear circuits (Choice C) still obey phasor Ohm's law ($\\mathbf{V} = \\mathbf{I}\\mathbf{Z}$)—semiconductors are the classic exception!"
    },
    {
      "id": "tgee-045",
      "number": 45,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Three-Phase Measurement",
      "sourceTag": "Anki · EE 1000 Terms (#089)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the minimum number of wattmeters required to measure the total power of a 3-phase balanced load?",
      "choices": [
        "2",
        "1",
        "4",
        "3"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1** (Choice B). For a **balanced** 3-phase load, all three phase powers are identical, so measuring a single phase with just 1 wattmeter and multiplying by 3 gives the total 3-phase power.",
      "calculatorTip": "Balanced 3-phase = **1** wattmeter minimum ($P_T = 3P_1$); Unbalanced 3-wire = **2** wattmeters minimum.",
      "trap": "Choice A ($2$) is the minimum for **unbalanced** 3-wire loads—notice the keyword **balanced** in this prompt!"
    },
    {
      "id": "tgee-046",
      "number": 46,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Two-Wattmeter Method",
      "sourceTag": "Anki · EE 1000 Terms (#091)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In the two-wattmeter method of measuring balanced 3-phase power, the reading of one wattmeter is twice that of the other when:",
      "choices": [
        "pf is unity",
        "pf is 0.707",
        "pf is 0.866",
        "a neutral wire is provided"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **pf is 0.866** (Choice C). In the two-wattmeter method, $\\tan\\phi = \\sqrt{3}\\frac{W_1 - W_2}{W_1 + W_2}$. Setting $W_1 = 2W_2$ gives $\\tan\\phi = \\sqrt{3}/3 = 1/\\sqrt{3} \\implies \\phi = 30^\\circ \\implies \\text{pf} = \\cos 30^\\circ = 0.866$.",
      "calculatorTip": "Two-wattmeter milestones: $W_1 = W_2 \\to \\text{pf}=1$; $W_1 = 2W_2 \\to \\text{pf}=0.866$; $W_2 = 0 \\to \\text{pf}=0.5$.",
      "trap": "Choice A (unity pf) makes the two readings **equal**, and Choice B ($0.707$) corresponds to $\\phi = 45^\\circ$, not $W_1 = 2W_2$."
    },
    {
      "id": "tgee-047",
      "number": 47,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Service Equipment",
      "sourceTag": "Anki · EE 1000 Terms (#094)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under the PEC, where shall the service disconnecting means be installed?",
      "choices": [
        "Outside the building",
        "Inside the building nearest the point of entrance",
        "At the utility pole meter only",
        "Either outside the building or inside nearest the point of entrance"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Either outside the building or inside nearest the point of entrance** (Choice D). PEC permits the service disconnecting means to be installed at a readily accessible location either outside a building or inside nearest the point of entrance of the service conductors.",
      "calculatorTip": "Service disconnect = readily accessible, **outside** OR **inside nearest entrance** (never in a bathroom!).",
      "trap": "Choosing only outside or only inside overlooks that PEC explicitly allows either outside or inside nearest the service entrance."
    },
    {
      "id": "tgee-048",
      "number": 48,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Generators",
      "sourceTag": "Anki · EE 1000 Terms (#095)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "An alternator's output frequency is determined by:",
      "choices": [
        "voltage",
        "speed",
        "number of poles",
        "number of poles and speed"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **number of poles and speed** (Choice D). Because $f = PN/120$, an alternator's output frequency depends strictly on its number of magnetic poles $P$ and its rotational speed $N$.",
      "calculatorTip": "$f = \\frac{P N}{120}$ $\\implies$ Frequency is locked solely to **poles** and **speed** (never voltage or excitation).",
      "trap": "Changing field excitation changes voltage/reactive power, NOT frequency!"
    },
    {
      "id": "tgee-049",
      "number": 49,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Definitions",
      "sourceTag": "Anki · EE 1000 Terms (#097)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The service conductors between the terminals of the service equipment and a point outside the building where joined by splice or tap to the service drop are called:",
      "choices": [
        "main conductor",
        "service entrance conductor",
        "service lateral",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **service entrance conductor** (Choice B). Service-entrance conductors (overhead system) run from the terminals of the building's service equipment to the outdoor splice/tap point where they connect to the utility service drop.",
      "calculatorTip": "Pole to weatherhead = Service drop; Weatherhead to main panel = **Service-entrance conductors**; Underground = Service lateral.",
      "trap": "Service lateral (Choice C) applies specifically to underground service conductors from the street main/transformer."
    },
    {
      "id": "tgee-050",
      "number": 50,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · EE 1000 Terms (#100)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Transformers are used to change the value of all of the following EXCEPT:",
      "choices": [
        "Alternating current",
        "alternating voltage",
        "power",
        "resistance"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **power** (Choice C). A passive transformer steps alternating voltage, current, and reflected impedance up or down, but by conservation of energy it CANNOT amplify or increase total power.",
      "calculatorTip": "Ideal transformer: $V$ changes, $I$ changes, reflected $Z$ changes ($a^2 Z$), while **power** and **frequency** stay unchanged.",
      "trap": "Choice D (resistance) CAN be transformed in impedance-matching transformers ($R'_L = a^2 R_L$), whereas power cannot be created."
    },
    {
      "id": "tgee-051",
      "number": 51,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Definitions",
      "sourceTag": "Anki · EE 1000 Terms (#101)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under PEC definitions, what is the general term including material, fittings, devices, appliances, luminaires, apparatus, and machinery used as part of or in connection with an electrical installation?",
      "choices": [
        "wiring system",
        "utilization system",
        "service equipment",
        "equipment"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **equipment** (Choice D). In PEC Article 1.0, 'Equipment' is the all-encompassing general term covering material, fittings, devices, appliances, luminaires, apparatus, and machinery used in an electrical installation.",
      "calculatorTip": "PEC catch-all umbrella word = **Equipment**.",
      "trap": "Service equipment (Choice C) refers only to the main disconnect/overcurrent assembly at the supply point."
    },
    {
      "id": "tgee-052",
      "number": 52,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PDC Power Quality",
      "sourceTag": "Anki · EE 1000 Terms (#103)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A long-duration voltage variation is a variation of the RMS voltage from nominal voltage for a time greater than:",
      "choices": [
        "one minute",
        "2hrs",
        "3hrs",
        "10 minutes"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **one minute** (Choice A). Under the Philippine Distribution Code (and IEEE 1159), a long-duration voltage variation (overvoltage, undervoltage, or sustained interruption) is an RMS voltage deviation lasting longer than 1 minute.",
      "calculatorTip": "Power quality timing: Short-duration $\\le 1\\text{ min}$; **Long-duration** $> 1\\text{ minute}$.",
      "trap": "Ten minutes (Choice D) is a common trap; the IEEE/PDC threshold between short and long duration is exactly **1 minute**."
    },
    {
      "id": "tgee-053",
      "number": 53,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Single-Phase Motors",
      "sourceTag": "Anki · EE 1000 Terms (#106)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The capacitor in a capacitor-start induction-run AC motor is connected in series with which winding?",
      "choices": [
        "compensating",
        "squirrel cage",
        "starting",
        "running"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **starting** (Choice C). In a capacitor-start induction-run motor, the electrolytic capacitor is wired in series with the auxiliary (starting) winding to create a ~90° phase shift for high starting torque, then disconnected by a centrifugal switch.",
      "calculatorTip": "Capacitor-start = capacitor + centrifugal switch in series with the **starting (auxiliary)** winding.",
      "trap": "Putting the capacitor in the running winding would describe a permanent-split capacitor or wrong topology—starting winding gets the start cap."
    },
    {
      "id": "tgee-054",
      "number": 54,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Insulator Protection",
      "sourceTag": "Anki · EE 1000 Terms (#109)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Porcelain insulators are protected against flashover arc damage and surge creepage by the use of:",
      "choices": [
        "Surge gaps",
        "Arcing horns",
        "Ground conductors",
        "Surge arresters"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Arcing horns** (Choice B). Arcing horns are metal projections mounted across porcelain insulator strings to create an intentional flashover air gap that keeps power arcs away from the fragile porcelain surface.",
      "calculatorTip": "Arcing horns = sacrifice air path to save porcelain insulators from thermal shatter during flashover.",
      "trap": "Surge arresters (Choice D) clamp overvoltages at substations/equipment rather than shielding individual string insulators from arc creepage."
    },
    {
      "id": "tgee-055",
      "number": 55,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Distribution Protection",
      "sourceTag": "Anki · EE 1000 Terms (#110)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of fuse is standard for overhead primary distribution lines?",
      "choices": [
        "Fast-acting fuse",
        "Dual-element fuse",
        "Expulsion fuse",
        "Cartridge fuse"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Expulsion fuse** (Choice C). Expulsion-type fuse cutouts are standard on overhead primary distribution lines because they interrupt fault current reliably outdoors at low cost and visually drop open when blown.",
      "calculatorTip": "Overhead primary distribution fuse = **Expulsion fuse cutout** (drops open so linemen can spot it from the ground).",
      "trap": "Cartridge fuses (Choice D) are enclosed fuses used in indoor panels and low-voltage disconnect switches."
    },
    {
      "id": "tgee-056",
      "number": 56,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Surge Protection",
      "sourceTag": "Anki · EE 1000 Terms (#112)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which device is connected in series to reflect steep high-frequency surges back into the line?",
      "choices": [
        "De-ion gaps",
        "Overhead ground wire",
        "Choke coil",
        "Arcing horns"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Choke coil** (Choice C). A series choke coil presents very high reactance ($X_L = 2\\pi f L$) to steep high-frequency lightning/switching wave fronts, reflecting surge energy back down the line while passing 60 Hz power freely.",
      "calculatorTip": "Choke coil = passes 60 Hz, blocks/reflects steep high-frequency surges ($X_L \\propto f$).",
      "trap": "Overhead ground wires intercept lightning before it hits phase wires; arcing horns divert flashovers rather than reflecting traveling waves."
    },
    {
      "id": "tgee-057",
      "number": 57,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Generators",
      "sourceTag": "Anki · EE 1000 Terms (#113)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "As the load power factor of an alternator becomes more leading, the generated internal emf required to maintain rated terminal voltage:",
      "choices": [
        "Decreases",
        "Increases",
        "Remains unchanged",
        "Varies only with motor speed"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Decreases** (Choice A). Leading power-factor loads produce a magnetizing armature reaction that aids the main field flux, so LESS generated internal emf ($E_a$) is needed to hold rated terminal voltage (giving negative voltage regulation).",
      "calculatorTip": "Leading PF = magnetizing armature reaction $\\implies E_a$ **decreases** (negative VR); Lagging PF = demagnetizing $\\implies E_a$ increases.",
      "trap": "Most students assume more load always needs more excitation—that is true for lagging PF, opposite for leading PF!"
    },
    {
      "id": "tgee-058",
      "number": 58,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Induction Motors",
      "sourceTag": "Anki · EE 1000 Terms (#115)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which test is used to determine the equivalent resistance and leakage reactance of an induction motor?",
      "choices": [
        "No-load test",
        "Short-circuit test",
        "Blocked-rotor test",
        "Polarity test"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Blocked-rotor test** (Choice C). In a blocked-rotor (locked-rotor) test, the rotor is held stationary ($s = 1$) at reduced voltage so rated current flows, letting you measure the equivalent series resistance and leakage reactance.",
      "calculatorTip": "Induction motor tests: **No-load** = core + friction/windage losses; **Blocked-rotor** = equivalent $R_{eq}$ & $X_{eq}$ (like transformer SC test).",
      "trap": "Short-circuit test (Choice B) is the transformer name; for induction motors the exact test name is **blocked-rotor test**."
    },
    {
      "id": "tgee-059",
      "number": 59,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "IEEE Relay Code",
      "sourceTag": "Anki · EE 1000 Terms (#116)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the ANSI/IEEE device function number for an overvoltage relay?",
      "choices": [
        "64",
        "56",
        "60",
        "59"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **59** (Choice D). ANSI/IEEE device function number 59 designates an AC overvoltage relay (paired with 27 for undervoltage).",
      "calculatorTip": "Voltage relay pair: **27** = Undervoltage (smaller number = under), **59** = Overvoltage (larger number = over)!",
      "trap": "Do not confuse 59 (overvoltage) with 50/51 (overcurrent) or 64 (ground detector)."
    },
    {
      "id": "tgee-060",
      "number": 60,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetism",
      "sourceTag": "Anki · EE 1000 Terms (#118)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The area enclosed by a material's hysteresis loop is a measure of:",
      "choices": [
        "Permittivity",
        "Permeance",
        "Energy loss per cycle",
        "Magnetic flux"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Energy loss per cycle** (Choice C). The enclosed area of a material's $B$-$H$ hysteresis loop directly measures the magnetic hysteresis energy lost as heat per unit volume during each full AC magnetization cycle.",
      "calculatorTip": "Hysteresis loop area = $\\oint H\\,dB$ = **energy loss per cycle** (narrow loop = silicon steel for transformers!).",
      "trap": "Magnetic flux and permeance are instantaneous or ratio quantities, not the enclosed area of the $B$-$H$ loop."
    },
    {
      "id": "tgee-061",
      "number": 61,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Accessories",
      "sourceTag": "Anki · EE 1000 Terms (#121)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In an oil-immersed power transformer, what is the purpose of a breather?",
      "choices": [
        "To draw insulating oil from the conservator",
        "To provide cooling to the winding",
        "To extract moisture from incoming air",
        "To provide insulation to the winding"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **To extract moisture from incoming air** (Choice C). As transformer oil expands and contracts with load temperature, the breather filters incoming ambient air through silica gel to extract moisture before it can contaminate the insulating oil.",
      "calculatorTip": "Breather = silica-gel dehumidifier on the conservator vent pipe.",
      "trap": "Oil expansion itself is handled by the conservator tank (Choice A); cooling is handled by radiators/fans (Choice B)."
    },
    {
      "id": "tgee-062",
      "number": 62,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Materials",
      "sourceTag": "Anki · EE 1000 Terms (#124)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Among the following materials, select the best conductor of electricity:",
      "choices": [
        "Graphite",
        "Porcelain",
        "China clay",
        "Mica"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Graphite** (Choice A). Graphite (a form of carbon with delocalized electrons) conducts electricity well—which is why it is used for motor brushes and electrodes—whereas porcelain, china clay, and mica are all insulators.",
      "calculatorTip": "Graphite = non-metal conductor (brushes/electrodes); Porcelain, clay, mica = electrical insulators.",
      "trap": "Do not assume all non-metals are insulators—graphite is the textbook conductive non-metal!"
    },
    {
      "id": "tgee-063",
      "number": 63,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Circuit Laws",
      "sourceTag": "Anki · EE 1000 Terms (#127)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The voltage-versus-current graph representing Ohm's law for a constant resistance is:",
      "choices": [
        "parabola",
        "sine function",
        "linear",
        "hyperbola"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **linear** (Choice C). For an ohmic resistor ($V = IR$ with constant $R$), plotting voltage $V$ against current $I$ produces a straight line passing through the origin—a linear graph.",
      "calculatorTip": "Ohm's law $V = IR$ has slope $R$ (constant) $\\implies$ **Linear** straight line through $(0,0)$.",
      "trap": "A hyperbola represents inverse proportionality (like $I = P/V$ at constant power), NOT Ohm's law at constant $R$."
    },
    {
      "id": "tgee-064",
      "number": 64,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Electrostatics",
      "sourceTag": "Anki · EE 1000 Terms (#130)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Another name for relative permittivity is:",
      "choices": [
        "dielectric constant",
        "electric intensity",
        "dielectric strength",
        "potential gradient"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **dielectric constant** (Choice A). Relative permittivity ($\\varepsilon_r = \\varepsilon / \\varepsilon_0$) is also called the dielectric constant; it tells how many times more capacitance a dielectric yields compared to vacuum.",
      "calculatorTip": "Relative permittivity $\\varepsilon_r$ = **Dielectric constant** ($\\varepsilon_r = 1$ for vacuum/air).",
      "trap": "Do not confuse dielectric **constant** ($\\varepsilon_r$, dimensionless) with dielectric **strength** (breakdown kV/mm, Choice C)!"
    },
    {
      "id": "tgee-065",
      "number": 65,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Electromagnetism",
      "sourceTag": "Anki · EE 1000 Terms (#134)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Magnetic field intensity ($H$) is a:",
      "choices": [
        "scalar quantity",
        "vector quantity",
        "phasor",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **vector quantity** (Choice B). Magnetic field intensity $\\mathbf{H}$ (in A/m) has both magnitude and direction at every point in space, making it a vector quantity.",
      "calculatorTip": "Field intensities ($\\mathbf{E}$, $\\mathbf{H}$, $\\mathbf{B}$, $\\mathbf{D}$) = **Vectors**; Potential ($V$) and Flux ($\\Phi$) = Scalars.",
      "trap": "Scalar quantities like potential or flux have magnitude only, whereas field intensity always points along the field lines."
    },
    {
      "id": "tgee-066",
      "number": 66,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Generators",
      "sourceTag": "Anki · EE 1000 Terms (#140)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of DC generator is preferred for charging batteries?",
      "choices": [
        "shunt",
        "series",
        "long shunt compound",
        "short shunt compound"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **shunt** (Choice A). A DC shunt generator maintains a nearly constant terminal voltage and prevents current reversal from flipping its field polarity (unlike a series or compound generator), making it ideal for battery charging.",
      "calculatorTip": "Battery charging = **DC shunt generator** (field stays energized in the same direction even if battery back-feeds!).",
      "trap": "A series or cumulative-compound generator can suffer polarity reversal if battery voltage momentarily exceeds generated emf."
    },
    {
      "id": "tgee-067",
      "number": 67,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetic Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#146)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The ratio of total magnetic flux to useful magnetic flux is called the:",
      "choices": [
        "mutual flux",
        "flux factor",
        "leakage factor",
        "magnetic factor"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **leakage factor** (Choice C). Hopkinson's leakage coefficient (leakage factor) is defined as the ratio of total magnetic flux produced to the useful flux crossing the air gap ($\\lambda = \\Phi_{total} / \\Phi_{useful} \\ge 1$).",
      "calculatorTip": "Leakage factor = $\\Phi_{\\text{total}} / \\Phi_{\\text{useful}}$ (always $\\ge 1$, typically $1.1\\text{–}1.25$).",
      "trap": "Watch out for the reciprocal trap: total divided by useful is always greater than 1."
    },
    {
      "id": "tgee-068",
      "number": 68,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Protection",
      "sourceTag": "Anki · EE 1000 Terms (#156)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What type of protective relay is designed to respond to the difference between incoming and outgoing electrical quantities?",
      "choices": [
        "directional",
        "differential",
        "subtractive",
        "distance"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **differential** (Choice B). A differential relay (IEEE 87) compares the phasor currents entering and leaving a protected equipment zone and operates whenever their difference exceeds the pickup setting.",
      "calculatorTip": "Differential relay = Kirchhoff's Current Law watchdog ($I_{in} - I_{out} \\ne 0 \\implies$ internal fault!).",
      "trap": "Directional relays (Choice A) sense power/current **direction**, while distance relays (Choice D) measure line **impedance**."
    },
    {
      "id": "tgee-069",
      "number": 69,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "Transmission Voltages",
      "sourceTag": "Anki · EE 1000 Terms (#170)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A 500 kV transmission line is categorized as:",
      "choices": [
        "high voltage",
        "ultra high voltage",
        "extra high voltage",
        "medium voltage"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **extra high voltage** (Choice C). Transmission systems operating above $230\\text{ kV}$ up to about $765\\text{ kV}$ (including the Philippine 500 kV Luzon-Visayas backbone) are classified as Extra High Voltage (EHV).",
      "calculatorTip": "EHV = $345\\text{ kV}$ to $765\\text{ kV}$ (so $500\\text{ kV}$ is squarely EHV); UHV is $> 765\\text{ kV}$ (e.g., $1{,}000\\text{ kV}$).",
      "trap": "Do not jump to Ultra High Voltage (Choice B)—UHV starts above $765\\text{–}800\\text{ kV}$."
    },
    {
      "id": "tgee-070",
      "number": 70,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "Philippine Power Laws",
      "sourceTag": "Anki · EE 1000 Terms (#173)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In Philippine power industry legislation (EPIRA / Omnibus Power Act), what does IPP stand for?",
      "choices": [
        "Independent Power Plant",
        "Individual Power Plant",
        "Individual Power Protection",
        "Independent Power Producer"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Independent Power Producer** (Choice D). Under Philippine power industry statutes (EPIRA / Omnibus Power Act), IPP stands for Independent Power Producer—a private entity generating electricity for sale to utilities or WESM.",
      "calculatorTip": "IPP = **Independent Power Producer** (the company/entity, not just the physical plant).",
      "trap": "Choice A ('Independent Power Plant') is the classic close-wording distractor—the official statutory term is Producer."
    },
    {
      "id": "tgee-071",
      "number": 71,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Motors",
      "sourceTag": "Anki · EE 1000 Terms (#176)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of DC motor dangerously overspeeds at very light load or no load?",
      "choices": [
        "shunt",
        "over-compounded",
        "flat-compounded",
        "series"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **series** (Choice D). In a DC series motor, field flux $\\Phi \\propto I_a$; at very light or no load, $I_a$ drops near zero so $\\Phi \\to 0$ and speed ($N \\propto E_b / \\Phi$) skyrockets dangerously.",
      "calculatorTip": "Never run a **DC series motor** unloaded—it will overspeed to mechanical destruction!",
      "trap": "Shunt and flat-compounded motors have nearly constant shunt excitation, so their no-load speeds stay safely bounded."
    },
    {
      "id": "tgee-072",
      "number": 72,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Power Units",
      "sourceTag": "Anki · EE 1000 Terms (#179)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "One hundred kilowatts (100 kW) is equivalent to how many joules per second?",
      "choices": [
        "100",
        "1000",
        "10000",
        "100000"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **100000** (Choice D). Since $1\\text{ W} = 1\\text{ J/s}$ and $1\\text{ kW} = 1{,}000\\text{ W}$, multiplying gives $100\\text{ kW} = 100 \\times 1{,}000 = 100{,}000\\text{ J/s}$.",
      "calculatorTip": "Multiply kW by $1{,}000$ to get W (J/s): $100 \\times 10^3 = 100{,}000\\text{ J/s}$.",
      "trap": "Dropping a zero gives $10{,}000$ (Choice C)—always count the five zeros in $100{,}000$."
    },
    {
      "id": "tgee-073",
      "number": 73,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding",
      "sourceTag": "Anki · EE 1000 Terms (#185)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Why is the equipment grounding conductor required to be run inside the same metal enclosure/raceway as the circuit conductors?",
      "choices": [
        "To cancel magnetic fields and prevent induced eddy currents in the metal enclosure",
        "To divert lightning surge currents away from the metal enclosure",
        "To maintain a constant line voltage along the raceway",
        "To increase the inductive reactance of the ground-fault path"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **To cancel magnetic fields and prevent induced eddy currents in the metal enclosure** (Choice A). Running the equipment grounding conductor inside the same metal raceway/enclosure as the circuit conductors keeps magnetic fields canceled during ground faults, preventing inductive heating (eddy currents) and avoiding high ground-fault loop impedance.",
      "calculatorTip": "Same raceway for phase + EGC = cancels flux, prevents **induced current** (eddy heating) and reduces fault-loop reactance.",
      "trap": "Routing the EGC outside a steel conduit turns the conduit into a giant choke coil during a ground fault!"
    },
    {
      "id": "tgee-074",
      "number": 74,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding",
      "sourceTag": "Anki · EE 1000 Terms (#188)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Equipment grounding provides what type of opposition (impedance) path for fault current flow?",
      "choices": [
        "high",
        "effective",
        "low",
        "medium"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **low** (Choice C). Effective grounding establishes an intentional low-impedance path for fault current so enough current flows to trip circuit breakers or blow fuses immediately.",
      "calculatorTip": "Effective ground-fault path = **low** impedance so OCPD clears faults fast.",
      "trap": "High opposition (Choice A) would prevent the breaker from tripping and leave metal enclosures dangerously energized."
    },
    {
      "id": "tgee-075",
      "number": 75,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#191)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In a series circuit, the electric current flowing is:",
      "choices": [
        "same in all components",
        "increasing in all the components",
        "decreasing in all the components",
        "will drop when passing an element"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **same in all components** (Choice A). In a series circuit there is only one single path for charge flow, so the exact same current passes through every component in series.",
      "calculatorTip": "Series = **same current**, voltage divides; Parallel = **same voltage**, current divides.",
      "trap": "Voltage drops across each resistor (Choice D), NOT current—current never gets 'used up' along a series path!"
    },
    {
      "id": "tgee-076",
      "number": 76,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Commutation",
      "sourceTag": "Anki · EE 1000 Terms (#194)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Sparking at the brushes of a DC generator during commutation is directly caused by:",
      "choices": [
        "reactance voltage",
        "armature reaction",
        "light load",
        "high resistance of the brushes"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **reactance voltage** (Choice A). Sparking at the brushes of a DC generator during commutation is directly caused by the self-induced reactance voltage ($L\\,di/dt$) opposing rapid current reversal in the short-circuited coil.",
      "calculatorTip": "Brush sparking cause = **reactance voltage** in the commutating coil (neutralized by interpoles!).",
      "trap": "Armature reaction (Choice B) shifts the magnetic neutral axis and worsens commutation, while reactance voltage is the direct emf causing the arc."
    },
    {
      "id": "tgee-077",
      "number": 77,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Motor Speed Control",
      "sourceTag": "Anki · EE 1000 Terms (#197)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Why is an external resistance added in series with the field winding of a DC shunt motor?",
      "choices": [
        "to reduce the speed of the motor",
        "to increase the speed of the motor",
        "to reduce the losses",
        "to reduce the armature current drawn by the motor"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **to increase the speed of the motor** (Choice B). Adding external resistance in series with the shunt field reduces field current $I_f$ and flux $\\Phi$; since speed $N \\propto E_b / \\Phi$, weakening the field **increases** motor speed above base speed.",
      "calculatorTip": "Field weakening (adding field resistance) $\\implies \\Phi \\downarrow \\implies N \\uparrow$ (speed control **above** rated speed).",
      "trap": "Armature series resistance **reduces** speed (Choice A), whereas shunt-field series resistance **increases** speed!"
    },
    {
      "id": "tgee-078",
      "number": 78,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Switchgear",
      "sourceTag": "Anki · EE 1000 Terms (#198)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following is NOT a method of arc dispersion (extinction) in circuit breakers?",
      "choices": [
        "oil immersion contact",
        "magnetic blow",
        "use of rectifiers",
        "deionization of arc path"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **use of rectifiers** (Choice C). Circuit breakers extinguish arcs via oil immersion, magnetic blowout coils, air blast, SF6, or arc-chute deionization—rectifiers are power-conversion devices, NOT arc-extinction methods.",
      "calculatorTip": "Arc quenching = lengthen, cool, split, or deionize the arc (oil, air, SF6, vacuum, magnetic blow).",
      "trap": "Rectifiers convert AC to DC and cannot disperse a switching arc."
    },
    {
      "id": "tgee-079",
      "number": 79,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "RC Transients",
      "sourceTag": "Anki · EE 1000 Terms (#200)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In a DC series RC circuit at steady state, a fully charged capacitor acts as:",
      "choices": [
        "an open circuit",
        "a short circuit",
        "a transient circuit",
        "a coupled circuit"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **an open circuit** (Choice A). Once a capacitor in a DC series RC circuit fully charges to the supply voltage ($dv/dt = 0$), current $i = C\\,dv/dt$ drops to zero, so the capacitor acts like an open circuit at DC steady state.",
      "calculatorTip": "DC steady state: Capacitor = **Open circuit**; Inductor = **Short circuit**.",
      "trap": "At $t = 0^+$ (initial switching of an uncharged cap), it acts like a short circuit (Choice B)—watch for the words **steady state**!"
    },
    {
      "id": "tgee-080",
      "number": 80,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Symmetrical Components",
      "sourceTag": "Anki · EE 1000 Terms (#201)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which unsymmetrical fault has NO zero-sequence component of fault current?",
      "choices": [
        "Line-to-line fault",
        "Single line-to-ground fault",
        "Three-phase-to-ground fault",
        "Double line-to-ground fault"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Line-to-line fault** (Choice A). Zero-sequence current requires a path to ground or neutral; in a pure line-to-line (L-L) fault with no ground involvement, $I_{a0} = 0$. (Symmetrical 3-phase ungrounded faults also have $I_0 = 0$, while L-L is the classic unsymmetrical fault with zero $I_0$.)",
      "calculatorTip": "Zero-sequence current flows ONLY when **ground** is involved (L-G or L-L-G); L-L has $I_0 = 0$!",
      "trap": "Single-line-to-ground (B) and double-line-to-ground (D) both drive zero-sequence current into earth."
    },
    {
      "id": "tgee-081",
      "number": 81,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Color Coding",
      "sourceTag": "Anki · EE 1000 Terms (#204)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which insulation color is reserved exclusively for equipment grounding conductors under the PEC?",
      "choices": [
        "White",
        "Green",
        "Yellow",
        "Gray"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Green** (Choice B). Under PEC, green (or green with yellow stripes, or bare) is reserved exclusively for equipment grounding conductors.",
      "calculatorTip": "PEC wire colors: **Green** = Equipment grounding; White/Gray = Neutral (grounded); Black/Red/Blue/Yellow = Hot phases.",
      "trap": "White or gray (Choices A, D) identify the neutral (grounded circuit conductor), NOT the equipment grounding wire!"
    },
    {
      "id": "tgee-082",
      "number": 82,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronizing",
      "sourceTag": "Anki · EE 1000 Terms (#206)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A synchroscope is an instrument used to indicate the:",
      "choices": [
        "Speed of a mirror",
        "Phase relationship between current and voltage",
        "Phase relationship between two AC voltages",
        "Phase relationship between true power and reactive power"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Phase relationship between two AC voltages** (Choice C). A synchroscope visually indicates the phase-angle difference and relative frequency (fast/slow) between the incoming alternator's voltage and the running busbar voltage before closing the breaker.",
      "calculatorTip": "Synchroscope = checks **phase & frequency match** between two AC voltages (close breaker at 12 o'clock!).",
      "trap": "Do not confuse phase between **two voltages** (synchroscope) with phase between **voltage and current** (power factor meter, Choice B)."
    },
    {
      "id": "tgee-083",
      "number": 83,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Machines",
      "sourceTag": "Anki · EE 1000 Terms (#207)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the nature of the current flowing inside the armature conductors of a DC motor?",
      "choices": [
        "AC",
        "DC",
        "Both AC and DC simultaneously",
        "Transient only"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **AC** (Choice A). Inside the rotating armature conductors of any DC machine (motor or generator), the current alternates direction every time a coil passes from a North pole to a South pole; the commutator rectifies/inverts it externally.",
      "calculatorTip": "Inside the armature = ALWAYS **AC**; outside at the DC brushes = **DC**.",
      "trap": "Calling armature conductor current 'DC' (Choice B) is the #1 DC-machine conceptual trap!"
    },
    {
      "id": "tgee-084",
      "number": 84,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Insulation Testing",
      "sourceTag": "Anki · EE 1000 Terms (#215)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the normal indication on a megger when checking healthy electrical insulation?",
      "choices": [
        "one",
        "Infinity",
        "middle of scale",
        "zero"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Infinity** (Choice B). Good, intact electrical insulation blocks leakage current almost completely, so a megger (insulation resistance tester) normally reads near infinity (hundreds of megaohms to $\\infty$).",
      "calculatorTip": "Healthy insulation on a megger = **Infinity** ($\\infty$); Shorted/wet insulation = Zero ($0\\,\\Omega$).",
      "trap": "Zero (Choice D) means a dead short or failed insulation—opposite of healthy insulation!"
    },
    {
      "id": "tgee-085",
      "number": 85,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Surge Protection",
      "sourceTag": "Anki · EE 1000 Terms (#218)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Where must a surge arrester be placed for maximum protection of substation equipment?",
      "choices": [
        "away from transformer",
        "near circuit breaker",
        "near air breaker switch",
        "near transformer"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **near transformer** (Choice D). A surge (lightning) arrester must be installed as close as physically possible to the transformer terminals so reflected traveling waves cannot double the voltage across the transformer windings.",
      "calculatorTip": "Arrester placement = **right next to the transformer** (minimizes lead inductance & wave-doubling distance).",
      "trap": "Placing the arrester far away from the transformer (Choice A) leaves the transformer exposed to traveling-wave voltage doubling!"
    },
    {
      "id": "tgee-086",
      "number": 86,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Resistance Scaling",
      "sourceTag": "Anki · EE 1000 Terms (#221)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "A wire of resistance $R$ is cut into three equal parts, and the three parts are connected side by side (in parallel) to form a new conductor. What is the equivalent resistance?",
      "choices": [
        "$3R$",
        "$R$",
        "$R/3$",
        "$R/9$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $R/9$ (Choice D). Cutting a wire of resistance $R$ into 3 equal lengths makes each piece $R/3$; connecting those 3 pieces in parallel (side by side) divides by 3 again: $R_{eq} = (R/3)/3 = R/9$.",
      "calculatorTip": "Cut into $n$ pieces and bundle in parallel $\\implies R_{new} = R / n^2 = R / 3^2 = R/9$.",
      "trap": "Choice C ($R/3$) only divides once (the resistance of one piece, forgetting the parallel combination of all 3!)."
    },
    {
      "id": "tgee-087",
      "number": 87,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Voltage Drop",
      "sourceTag": "Anki · EE 1000 Terms (#224)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the maximum recommended voltage drop for a lighting branch circuit under the PEC?",
      "choices": [
        "3%",
        "5%",
        "2%",
        "10%"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **3%** (Choice A). PEC recommends a maximum voltage drop of $3\\%$ for a branch circuit (such as lighting) or feeder alone, and $5\\%$ maximum total combined for feeder plus branch circuit.",
      "calculatorTip": "PEC voltage drop rule: **$3\\%$** branch (or feeder) max, **$5\\%$** total combined max.",
      "trap": "Choice B ($5\\%$) is the **combined** feeder + branch limit, not the branch lighting circuit alone!"
    },
    {
      "id": "tgee-088",
      "number": 88,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Alternator Pitch Factor",
      "sourceTag": "Anki · EE 1000 Terms (#227)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "An alternator winding is short-pitched by 60 electrical degrees. What is its pitch factor ($k_p$)?",
      "choices": [
        "0.5",
        "0.707",
        "0.966",
        "0.866"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **0.866** (Choice D). The pitch (chording) factor for a winding short-pitched by angle $\\alpha$ is $k_p = \\cos(\\alpha/2) = \\cos(60^\\circ/2) = \\cos 30^\\circ = 0.866$.",
      "calculatorTip": "Key `cos(60/2) = cos(30) = 0.866` (remember to **halve** the short-pitch angle!).",
      "trap": "Choice A ($0.5 = \\cos 60^\\circ$) is the #1 mistake from forgetting to divide $\\alpha$ by 2!"
    },
    {
      "id": "tgee-089",
      "number": 89,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "SI Magnetic Units",
      "sourceTag": "Anki · EE 1000 Terms (#233)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The tesla (T) is the SI unit of:",
      "choices": [
        "Permittivity",
        "Capacitance",
        "Permeance",
        "Magnetic induction (flux density)"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Magnetic induction (flux density)** (Choice D). The tesla ($\\text{T} = \\text{Wb/m}^2$) is the SI unit of magnetic flux density (also called magnetic induction $\\mathbf{B}$).",
      "calculatorTip": "$1\\text{ T} = 1\\text{ Wb/m}^2 = 10^4\\text{ gauss}$ (magnetic induction / flux density $B$).",
      "trap": "Watch the synonym: older textbooks call magnetic flux density $B$ 'magnetic induction'—do not confuse it with inductance (henry)!"
    },
    {
      "id": "tgee-090",
      "number": 90,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Circuit Theory",
      "sourceTag": "Anki · EE 1000 Terms (#236)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following is an active element of an electric circuit?",
      "choices": [
        "Ideal current source",
        "resistance",
        "Inductance",
        "capacitance"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Ideal current source** (Choice A). An active element can supply net energy to a circuit (such as a voltage source, current source, or transistor), whereas resistors, inductors, and capacitors are passive elements.",
      "calculatorTip": "Active = supplies energy (sources, op-amps, transistors); Passive = absorbs/stores only ($R$, $L$, $C$).",
      "trap": "Inductors and capacitors store energy temporarily, but they cannot generate net power—they are passive!"
    },
    {
      "id": "tgee-091",
      "number": 91,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Motors",
      "sourceTag": "Anki · EE 1000 Terms (#239)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The minimum armature current of a synchronous motor for a given mechanical load corresponds to operation at:",
      "choices": [
        "0.8 p.f lagging",
        "Unity p.f",
        "0 p.f leading",
        "0 p.f lagging"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Unity p.f** (Choice B). On a synchronous motor V-curve ($I_a$ vs. $I_f$), the lowest dip of the V—minimum armature current for a fixed mechanical load—occurs right at unity power factor ($\\text{pf} = 1.0$).",
      "calculatorTip": "V-curve bottom = **Unity PF** (minimum $I_a$ because zero reactive current is drawn!).",
      "trap": "Under-excitation (lagging) and over-excitation (leading) both draw extra reactive current, raising total $I_a$."
    },
    {
      "id": "tgee-092",
      "number": 92,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Inductance Scaling",
      "sourceTag": "Anki · EE 1000 Terms (#242)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "If the number of turns of a coil is tripled (keeping core dimensions and permeability constant), its inductance:",
      "choices": [
        "Becomes 9 times as large",
        "Becomes 3 times as large",
        "Becomes 1/3 as large",
        "Remains the same"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Becomes 9 times as large** (Choice A). Since coil inductance scales with the square of the number of turns ($L = \\mu N^2 A / \\ell$), tripling $N$ multiplies inductance by $3^2 = 9$ times.",
      "calculatorTip": "$L \\propto N^2 \\implies$ $3\\times$ turns gives $3^2 = 9\\times$ inductance!",
      "trap": "Choice B ($3\\times$) mistakenly treats inductance as linear in $N$ instead of quadratic in $N^2$."
    },
    {
      "id": "tgee-093",
      "number": 93,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "AC Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#245)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the net reactance in a series RLC circuit?",
      "choices": [
        "$X$",
        "$X_C$",
        "$X_C + X_L$",
        "$X_L - X_C$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $X_L - X_C$ (Choice D). Inductive reactance ($+jX_L$) and capacitive reactance ($-jX_C$) oppose each other by $180^\\circ$, so the net reactance in a series RLC circuit is $X = X_L - X_C$.",
      "calculatorTip": "Series RLC impedance: $Z = R + j(X_L - X_C)$ (at resonance $X_L = X_C \\implies X = 0$).",
      "trap": "Adding $X_C + X_L$ (Choice C) ignores that inductor and capacitor voltages are $180^\\circ$ out of phase!"
    },
    {
      "id": "tgee-094",
      "number": 94,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Frequency",
      "sourceTag": "Anki · EE 1000 Terms (#251)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "When the electrical load on an isolated alternator is suddenly reduced, what happens to the frequency before governor action settles?",
      "choices": [
        "The frequency increases",
        "The frequency decreases",
        "The frequency oscillates to zero",
        "The frequency remains constant"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **The frequency increases** (Choice A). When electrical load on an alternator drops, mechanical input torque temporarily exceeds electrical load torque, causing the rotor to accelerate and system frequency to increase until the governor cuts steam/water.",
      "calculatorTip": "Load $\\downarrow \\implies$ rotor speeds up $\\implies$ Frequency $\\uparrow$; Load $\\uparrow \\implies$ Frequency $\\downarrow$.",
      "trap": "Think of pedaling a bike uphill vs flat: drop the resistance while pushing just as hard and you speed up!"
    },
    {
      "id": "tgee-095",
      "number": 95,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "Circuit Protection",
      "sourceTag": "Anki · EE 1000 Terms (#254)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "All electrical circuits must fundamentally be protected against:",
      "choices": [
        "Overload, short-circuit and earth leakage",
        "Overload only",
        "Overload and short circuit",
        "Overload, short circuit, earth leakage and voltage spikes"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Overload and short circuit** (Choice C). Fundamental circuit overcurrent protection safeguards conductors and equipment against both sustained overloads (thermal damage) and short-circuit/fault currents (magnetic/arc damage).",
      "calculatorTip": "Basic overcurrent protection duo = **Overload** + **Short circuit**.",
      "trap": "Earth-leakage (GFCI) and surge protection are specialized add-ons required only in specific locations, not every basic circuit."
    },
    {
      "id": "tgee-096",
      "number": 96,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power Plant Reserves",
      "sourceTag": "Anki · EE 1000 Terms (#257)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which power system reserve is also known as cold standby reserve?",
      "choices": [
        "Power reserve",
        "Spinning reserve",
        "Back-up reserve",
        "Contingency reserve"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Back-up reserve** (Choice C). Cold standby (back-up) reserve consists of offline generating units that are serviceable and ready to start up when needed, unlike hot/spinning reserve already synchronized to the grid.",
      "calculatorTip": "Spinning reserve = running & synchronized; **Cold / Back-up reserve** = off-line, ready to start.",
      "trap": "Do not confuse cold standby with spinning reserve (Choice B), which is already rotating and connected to the bus."
    },
    {
      "id": "tgee-097",
      "number": 97,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Semiconductors",
      "sourceTag": "Anki · EE 1000 Terms (#260)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the barrier potential of a silicon PN-junction diode at room temperature?",
      "choices": [
        "0.7 V",
        "0.3 V",
        "1.0 V",
        "1.3 V"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **0.7 V** (Choice A). At room temperature (~25 °C), a silicon PN-junction diode has a forward barrier (knee) potential of approximately $0.7\\text{ V}$, compared to $0.3\\text{ V}$ for germanium.",
      "calculatorTip": "Diode forward drop: **Silicon = $0.7\\text{ V}$**; Germanium = $0.3\\text{ V}$.",
      "trap": "Choice B ($0.3\\text{ V}$) is for germanium—always check whether the prompt asks for silicon or germanium!"
    },
    {
      "id": "tgee-098",
      "number": 98,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Communications",
      "sourceTag": "Anki · EE 1000 Terms (#263)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What type of electronic communication allows two-way transmission, but with only one party transmitting at a time?",
      "choices": [
        "full duplex",
        "half duplex",
        "bicom",
        "simplex"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **half duplex** (Choice B). In half-duplex communication (such as a two-way walkie-talkie radio), both parties can transmit and receive, but only one party can transmit at a time.",
      "calculatorTip": "Simplex = one-way only (TV); **Half-duplex** = two-way, one at a time (walkie-talkie); Full-duplex = simultaneous two-way (phone).",
      "trap": "Do not confuse half-duplex with simplex (Choice D), where the receiver can never transmit back."
    },
    {
      "id": "tgee-099",
      "number": 99,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power Plants",
      "sourceTag": "Anki · EE 1000 Terms (#266)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of power plant generally CANNOT have a single generating unit rated at 100 MW?",
      "choices": [
        "hydro power plant",
        "steam power plant",
        "diesel power plant",
        "nuclear power plant"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **diesel power plant** (Choice C). Diesel generator units are constrained by reciprocating engine size and fuel cost to roughly 1–20 MW per unit, whereas hydro, steam, and nuclear units routinely exceed 100–1,000 MW per single unit.",
      "calculatorTip": "Single-unit ratings: Nuclear/Steam/Hydro easily $> 100\\text{ MW}$; **Diesel** is small-scale ($< 20\\text{ MW}$).",
      "trap": "Hydro and steam plants easily operate 100–600 MW single units; diesel is strictly for small/peaking/standby duty."
    },
    {
      "id": "tgee-100",
      "number": 100,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Integrated Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#272)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following common electronic components is generally NOT fabricated inside standard monolithic integrated circuits (ICs)?",
      "choices": [
        "inductors",
        "resistors",
        "diodes",
        "low capacitance capacitor"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **inductors** (Choice A). Physical coils/inductors are bulky, hard to fabricate on flat silicon wafers, and have poor quality factors on-chip, so inductors are generally avoided in standard monolithic integrated circuits.",
      "calculatorTip": "Monolithic ICs love transistors, diodes, resistors, and tiny caps—they hate bulky **inductors**!",
      "trap": "Resistors, diodes, and small-value (pF) capacitors are all routinely fabricated inside silicon ICs."
    },
    {
      "id": "tgee-101",
      "number": 101,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "CGS-SI Units",
      "sourceTag": "Anki · EE 1000 Terms (#278)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "One ampere is equal to how many abamperes?",
      "choices": [
        "0.4",
        "0.3",
        "0.1",
        "0.2"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **0.1** (Choice C). In the CGS electromagnetic system, $1\\text{ abampere} = 10\\text{ A}$, so reversing the ratio gives $1\\text{ A} = 0.1\\text{ abampere}$.",
      "calculatorTip": "$1\\text{ abampere} = 10\\text{ A} \\implies 1\\text{ A} = 0.1\\text{ abampere}$.",
      "trap": "Watch which direction the conversion goes: an abampere is 10 times **larger** than an ampere, so 1 A is 0.1 abampere."
    },
    {
      "id": "tgee-102",
      "number": 102,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "CGS-SI Power",
      "sourceTag": "Anki · EE 1000 Terms (#287)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is $10^{12}\\text{ ergs/s}$ expressed in kilowatts (kW)?",
      "choices": [
        "100 kW",
        "1000 kW",
        "10 kW",
        "10000 kW"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **100 kW** (Choice A). Since $1\\text{ J} = 10^7\\text{ ergs}$ and $1\\text{ kW} = 10^3\\text{ J/s} = 10^{10}\\text{ ergs/s}$, dividing $10^{12}\\text{ ergs/s}$ by $10^{10}$ gives exactly $100\\text{ kW}$.",
      "calculatorTip": "Exponent subtraction: $10^{12} / (10^7 \\times 10^3) = 10^{12-10} = 10^2 = 100\\text{ kW}$.",
      "trap": "Forgetting the extra $10^3$ for **kilo**watts turns $100\\text{ kW}$ into $100{,}000\\text{ W}$—watch the `k` prefix!"
    },
    {
      "id": "tgee-103",
      "number": 103,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Rectifiers",
      "sourceTag": "Anki · EE 1000 Terms (#299)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In half-wave rectification, if the AC input frequency is 60 Hz, what is the fundamental ripple frequency of the output?",
      "choices": [
        "15 Hz",
        "120 Hz",
        "30 Hz",
        "60 Hz"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **60 Hz** (Choice D). A half-wave rectifier passes only one half-cycle per full AC input cycle, so its output ripple repeats at the exact same frequency as the input ($60\\text{ Hz}$).",
      "calculatorTip": "Ripple frequency: **Half-wave** = $f_{in}$ ($60\\text{ Hz}$); **Full-wave** = $2f_{in}$ ($120\\text{ Hz}$).",
      "trap": "Choice B ($120\\text{ Hz}$) is for a **full-wave** rectifier—do not double the frequency for half-wave!"
    },
    {
      "id": "tgee-104",
      "number": 104,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "AC Waveform Factors",
      "sourceTag": "Anki · EE 1000 Terms (#300)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the peak (crest) factor of a triangular wave?",
      "choices": [
        "1.16",
        "1.73",
        "1.41",
        "1.11"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1.73** (Choice B). For a triangular wave of peak $V_m$, $V_{rms} = V_m / \\sqrt{3}$, so the peak (crest) factor is $V_m / V_{rms} = \\sqrt{3} \\approx 1.73$.",
      "calculatorTip": "Triangular/Sawtooth wave: **Crest factor** = $\\sqrt{3} = 1.732$; Form factor = $2/\\sqrt{3} = 1.155$.",
      "trap": "Choice A ($1.16$) is the triangular **form** factor, Choice C ($1.41$) is sine crest factor, and Choice D ($1.11$) is sine form factor!"
    },
    {
      "id": "tgee-105",
      "number": 105,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "AC Waveform Factors",
      "sourceTag": "Anki · EE 1000 Terms (#303)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "How is the form factor of an alternating waveform defined?",
      "choices": [
        "RMS value / peak value",
        "Maximum value / RMS value",
        "RMS value / average value",
        "Effective value / RMS value"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **RMS value / average value** (Choice C). Form factor is defined as the ratio of the RMS (effective) value of an alternating waveform to its half-cycle average value ($K_f = V_{rms} / V_{avg}$).",
      "calculatorTip": "**Form** factor = $\\text{RMS}/\\text{Avg}$; **Crest (Peak)** factor = $\\text{Peak}/\\text{RMS}$.",
      "trap": "Choice B ($\\text{Max}/\\text{RMS}$) is the **crest/peak** factor, NOT the form factor!"
    },
    {
      "id": "tgee-106",
      "number": 106,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetic Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#306)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the electrical circuit counterpart of magnetic flux in a magnetic circuit?",
      "choices": [
        "voltage",
        "current",
        "resistance",
        "conductance"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **current** (Choice B). In the electric-magnetic circuit analogy, magnetic flux ($\\Phi$) corresponds directly to electric current ($I$), MMF ($\\mathcal{F}$) corresponds to EMF ($V$), and reluctance ($\\mathcal{R}$) corresponds to resistance ($R$).",
      "calculatorTip": "Analogy triad: $\\mathcal{F} = \\Phi\\mathcal{R} \\iff V = I R$ (Flux $\\Phi \\leftrightarrow$ Current $I$).",
      "trap": "Voltage corresponds to MMF (ampere-turns), not to magnetic flux."
    },
    {
      "id": "tgee-107",
      "number": 107,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Luminaires",
      "sourceTag": "Anki · EE 1000 Terms (#309)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "What is the minimum clearance between a recessed incandescent luminaire and the nearest point of a clothes closet storage space?",
      "choices": [
        "100 mm",
        "150 mm",
        "200 mm",
        "250 mm"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **150 mm** (Choice B). PEC requires a minimum clearance of $150\\text{ mm}$ (6 inches) between a recessed incandescent luminaire (with completely enclosed lamp) and the nearest point of a clothes closet storage space.",
      "calculatorTip": "Closet luminaire clearances: Recessed incandescent / surface LED or fluorescent = **$150\\text{ mm}$**; Surface incandescent = **$300\\text{ mm}$**.",
      "trap": "Do not confuse $150\\text{ mm}$ (recessed incandescent) with $300\\text{ mm}$ (surface-mounted incandescent)."
    },
    {
      "id": "tgee-108",
      "number": 108,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Batteries",
      "sourceTag": "Anki · EE 1000 Terms (#315)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Impurities in a battery cell plate or electrolyte cause tiny internal short circuits resulting in self-discharge. This phenomenon is called:",
      "choices": [
        "depolarization",
        "electrolysis",
        "local action",
        "polarization"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **local action** (Choice C). Impurities (like iron or carbon specks) embedded in a battery plate form tiny microscopic galvanic cells with the plate metal, causing self-discharge known as local action.",
      "calculatorTip": "Local action = internal self-discharge from impurities; Polarization = gas bubble buildup on electrodes.",
      "trap": "Do not confuse local action (impurity self-discharge) with polarization (hydrogen bubbles blocking the electrode)."
    },
    {
      "id": "tgee-109",
      "number": 109,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transmission Lines",
      "sourceTag": "Anki · EE 1000 Terms (#321)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Using bundled conductors in Extra High Voltage (EHV) transmission lines results in:",
      "choices": [
        "Reduced capacitance",
        "Increased inductance",
        "Increased capacitance",
        "Increased resistance"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Increased capacitance** (Choice C). Bundling sub-conductors increases the effective Geometric Mean Radius (GMR), which reduces surface electric field (less corona), **decreases inductance**, and **increases capacitance**.",
      "calculatorTip": "Bundled conductors $\\implies r_{eff} \\uparrow \\implies L \\downarrow$, $C \\uparrow$, Corona $\\downarrow$, SIL $\\uparrow$!",
      "trap": "Remember $L$ and $C$ move in **opposite** directions when GMR increases: inductance drops while capacitance rises!"
    },
    {
      "id": "tgee-110",
      "number": 110,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Protection",
      "sourceTag": "Anki · EE 1000 Terms (#324)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Differential relays are installed primarily to protect electrical equipment against:",
      "choices": [
        "reverse current",
        "Internal faults",
        "over current",
        "no voltage"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Internal faults** (Choice B). Differential relays (IEEE 87) monitor current entering and leaving a specific piece of equipment, tripping exclusively for **internal faults** inside that protected zone.",
      "calculatorTip": "External fault: $I_{in} = I_{out}$ (no trip); **Internal fault**: $I_{in} \\ne I_{out}$ (instant trip!).",
      "trap": "Overcurrent (50/51) and reverse-power (32) handle external overloads and power reversal; differential is dedicated to internal faults."
    },
    {
      "id": "tgee-111",
      "number": 111,
      "subtopic": "EE 1000 Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding Plates",
      "sourceTag": "Anki · EE 1000 Terms (#327)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Under the PEC, a grounding plate electrode must expose not less than how many square meters of surface to exterior soil?",
      "choices": [
        "1/2",
        "1/4",
        "1/3",
        "1/5"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **1/5** (Choice D). PEC requires each plate grounding electrode to expose not less than $0.2\\text{ m}^2$ ($1/5\\text{ m}^2$, equivalent to $2\\text{ ft}^2$) of surface area to exterior soil.",
      "calculatorTip": "Plate electrode min soil contact area = $0.2\\text{ m}^2 = 1/5\\text{ m}^2$ (iron/steel $\\ge 6\\text{ mm}$ thick, non-ferrous $\\ge 1.5\\text{ mm}$).",
      "trap": "Remember $1/5 = 0.20\\text{ m}^2$—do not mistake $1/4$ ($0.25$) or $1/2$ ($0.50$) for the PEC plate area."
    },
    {
      "id": "tgee-112",
      "number": 112,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "FM Modulation",
      "sourceTag": "Anki · EE 1000 Terms (#330)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In an FM transmitter, the amount of frequency deviation from the carrier center frequency is proportional to the modulating signal's:",
      "choices": [
        "shape",
        "amplitude",
        "frequency",
        "phase"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **amplitude** (Choice B). In Frequency Modulation (FM), how far the carrier frequency swings from its center frequency (frequency deviation $\\Delta f$) is directly proportional to the **amplitude** of the modulating signal.",
      "calculatorTip": "In FM: **Amplitude** of message $\\to$ Deviation $\\Delta f$; **Frequency** of message $\\to$ Rate of swing.",
      "trap": "Choice C (frequency) is the classic trap—the modulating **frequency** controls how fast it swings, NOT how far it deviates!"
    },
    {
      "id": "tgee-113",
      "number": 113,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Distribution Systems",
      "sourceTag": "Anki · EE 1000 Terms (#342)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In electrical distribution systems, a distributor is designed primarily from the point of view of:",
      "choices": [
        "Voltage drop",
        "voltage drop and current carrying capacity",
        "Current carrying capacity",
        "load capacity"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Voltage drop** (Choice A). Because customers tap off at many points along a distributor, voltage varies along its length, so distributors are designed primarily from the standpoint of allowable **voltage drop** (whereas feeders are designed for current-carrying capacity).",
      "calculatorTip": "Distribution rule of thumb: **Feeder** $\\to$ Current capacity; **Distributor** $\\to$ Voltage drop!",
      "trap": "Do not confuse feeders (no intermediate tappings $\\to$ sized by ampacity) with distributors (multiple customer tappings $\\to$ sized by voltage drop)."
    },
    {
      "id": "tgee-114",
      "number": 114,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Parallel Alternators",
      "sourceTag": "Anki · EE 1000 Terms (#352)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "To adjust the real power output of a grid-connected alternator, you adjust the:",
      "choices": [
        "Power factor",
        "governor",
        "field current",
        "frequency"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **governor** (Choice B). On a grid-connected alternator, real power output (MW) is controlled by adjusting prime-mover torque via the **governor**, whereas adjusting field excitation controls reactive power (MVAR) and power factor.",
      "calculatorTip": "Grid alternator controls: **Governor** $\\to$ Real Power ($P$, kW); **Field Excitation** $\\to$ Reactive Power ($Q$, kVAR).",
      "trap": "Choice C (field current) changes reactive power/power factor on an infinite bus, NOT real power!"
    },
    {
      "id": "tgee-115",
      "number": 115,
      "subtopic": "EE 1000 Terms",
      "category": "Computation",
      "twistType": "Transmission Economics",
      "sourceTag": "Anki · EE 1000 Terms (#355)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "For constant transmitted power and transmission efficiency, if the transmission voltage is increased $n$ times, the required conductor cross-sectional area is:",
      "choices": [
        "Reduced to $(1/n)$ times the original",
        "Reduced to $(1/n^2)$ times the original",
        "Increased to $n^2$ times the original",
        "Increased to $n$ times the original"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is Reduced to $(1/n^2)$ times the original (Choice B). For fixed power $P$, distance, and line loss, raising transmission voltage by $n$ times cuts current by $1/n$, which cuts $I^2R$ loss by $1/n^2$—allowing conductor cross-section (and copper weight) to shrink to $1/n^2$ of the original!",
      "calculatorTip": "Copper weight / cross-section $\\propto 1/V^2$ for fixed power and efficiency ($n\\times$ voltage $\\implies 1/n^2$ copper!).",
      "trap": "Choice A ($1/n$) forgets that power loss is proportional to $I^2$, not $I$!"
    },
    {
      "id": "tgee-116",
      "number": 116,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Motor Protection",
      "sourceTag": "Anki · EE 1000 Terms (#358)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Undervoltage relays are most commonly used for the protection of which electrical equipment?",
      "choices": [
        "Feeder protection",
        "motor protection",
        "transformer protection",
        "bus-bar protection"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **motor protection** (Choice B). Undervoltage relays (IEEE 27) are widely applied in **motor protection** to disconnect motors during deep voltage sags (preventing excessive current draw/stalling and unexpected automatic restart when power returns).",
      "calculatorTip": "Undervoltage (27) $\\to$ **Motor protection** (prevents stalled overheating and unsafe auto-restart).",
      "trap": "Transformers and busbars primarily use differential (87) and overcurrent (50/51) protection."
    },
    {
      "id": "tgee-117",
      "number": 117,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Communications",
      "sourceTag": "Anki · EE 1000 Terms (#361)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which of the following is a primary disadvantage of FM compared to AM?",
      "choices": [
        "Lower efficiency",
        "Noise susceptibility",
        "Higher cost and complexity",
        "Excessive use of spectrum space"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Excessive use of spectrum space** (Choice D). Wideband Frequency Modulation (FM) achieves superior noise immunity at the cost of consuming a much wider radio-frequency bandwidth (spectrum space) than AM.",
      "calculatorTip": "FM vs AM tradeoff: FM wins on noise immunity, loses on **bandwidth / spectrum space**.",
      "trap": "Noise susceptibility (Choice B) is the disadvantage of AM, NOT FM!"
    },
    {
      "id": "tgee-118",
      "number": 118,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Fiber Optics",
      "sourceTag": "Anki · EE 1000 Terms (#364)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The operation of a fiber-optic cable is fundamentally based on which optical principle?",
      "choices": [
        "Dispersion",
        "Refraction",
        "Reflection (total internal reflection)",
        "Absorption"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Reflection (total internal reflection)** (Choice C). Optical fibers guide light pulses around bends via **total internal reflection** at the core-cladding boundary (where the core has a higher refractive index than the cladding).",
      "calculatorTip": "Fiber optics = **Total Internal Reflection** ($n_{core} > n_{cladding}$).",
      "trap": "Dispersion and absorption are signal-degrading losses in fibers, not the guiding principle."
    },
    {
      "id": "tgee-119",
      "number": 119,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Symmetrical Components",
      "sourceTag": "Anki · EE 1000 Terms (#367)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Which type of fault uses ONLY the positive-sequence and negative-sequence impedances in short-circuit calculations?",
      "choices": [
        "Double line-to-ground fault",
        "Line-to-line fault",
        "Three-phase fault",
        "Single line-to-ground fault"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Line-to-line fault** (Choice B). A line-to-line (L-L) fault is unsymmetrical (so it involves negative sequence) but has no ground connection (so zero sequence is absent), leaving ONLY positive and negative sequence impedances.",
      "calculatorTip": "Fault sequence networks: 3-$\\phi$ = ($+$) only; **L-L** = ($+$, $-$); L-G & L-L-G = ($+$, $-$, $0$).",
      "trap": "Double-line-to-ground (A) and line-to-ground (D) require all three sequence networks including $Z_0$."
    },
    {
      "id": "tgee-120",
      "number": 120,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Batteries",
      "sourceTag": "Anki · EE 1000 Terms (#370)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The specific gravity of the electrolyte in a lead-acid battery cell is commonly used as a measure of its:",
      "choices": [
        "Rate of discharge",
        "operating temperature",
        "state of charge",
        "life expectancy"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **state of charge** (Choice C). During discharge of a lead-acid battery, sulfuric acid is consumed to form lead sulfate and water, lowering electrolyte density—so specific gravity (measured by hydrometer) directly indicates **state of charge**.",
      "calculatorTip": "Lead-acid SG: ~1.26–1.28 = fully charged; ~1.12 = discharged $\\implies$ SG measures **state of charge**.",
      "trap": "Do not confuse state of charge with discharge rate or temperature."
    },
    {
      "id": "tgee-121",
      "number": 121,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Accessories",
      "sourceTag": "Anki · EE 1000 Terms (#377)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Changes in the volume of transformer cooling oil due to temperature variations are accommodated by which transformer component?",
      "choices": [
        "Conservator",
        "Breather",
        "Bushings",
        "Buchholz relay"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Conservator** (Choice A). The conservator is an overhead expansion tank partially filled with transformer oil that absorbs oil volume expansion and contraction during daily load and temperature swings.",
      "calculatorTip": "Conservator = oil expansion/contraction tank; Breather = air moisture filter; Buchholz = internal gas/fault relay.",
      "trap": "Breather (Choice B) removes moisture from air entering the conservator, rather than accommodating the oil volume change itself."
    },
    {
      "id": "tgee-122",
      "number": 122,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Cables",
      "sourceTag": "Anki · EE 1000 Terms (#380)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "If the length of an insulated power cable is doubled, its total capacitance:",
      "choices": [
        "Becomes one-fourth",
        "becomes one-half",
        "becomes double",
        "remains unchanged"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **becomes double** (Choice C). A cable's capacitance is directly proportional to its length ($C = c_0 \\cdot \\ell$ because parallel elemental sections add), so doubling cable length doubles its capacitance.",
      "calculatorTip": "For cables/lines: $R \\propto \\ell$, $L \\propto \\ell$, $C \\propto \\ell$ (all three scale directly with length!).",
      "trap": "Do not confuse cable length $\\ell$ (plate **area** increases $\\implies C$ doubles) with insulation thickness $d$ (which is in the denominator)."
    },
    {
      "id": "tgee-123",
      "number": 123,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Three-Phase Circuits",
      "sourceTag": "Anki · EE 1000 Terms (#386)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In a three-phase, four-wire system supplying perfectly balanced linear loads, the neutral current is:",
      "choices": [
        "Zero",
        "One-third of maximum",
        "two-thirds of maximum",
        "at maximum"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Zero** (Choice A). In a balanced 3-phase wye system, the three phase currents have equal magnitudes displaced by $120^\\circ$, so their phasor sum in the neutral conductor is identically zero ($I_N = I_a + I_b + I_c = 0$).",
      "calculatorTip": "Balanced 3-phase: $1\\angle 0^\\circ + 1\\angle -120^\\circ + 1\\angle 120^\\circ = 0 \\implies I_N = 0$.",
      "trap": "Neutral current only becomes nonzero under unbalanced loads or triplen (3rd, 9th) harmonics."
    },
    {
      "id": "tgee-124",
      "number": 124,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Magnetic Materials",
      "sourceTag": "Anki · EE 1000 Terms (#389)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Hard steel is more difficult to magnetize than soft iron because of its:",
      "choices": [
        "High density",
        "high retentivity",
        "low permeability",
        "high permeability"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **low permeability** (Choice C). Compared to soft iron, hardened steel has lower magnetic permeability, meaning a stronger magnetizing force ($H$) is required to establish the same flux density ($B$).",
      "calculatorTip": "Hard steel = lower permeability (harder to magnetize) + higher retentivity/coercivity (better permanent magnet).",
      "trap": "High retentivity (Choice B) explains why steel **stays** magnetized afterward, while low permeability explains why it is harder to magnetize initially."
    },
    {
      "id": "tgee-125",
      "number": 125,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Semiconductors",
      "sourceTag": "Anki · EE 1000 Terms (#392)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "In circuit classification, what kind of electrical device is a semiconductor diode?",
      "choices": [
        "Bilateral",
        "Linear",
        "Unipolar",
        "Nonlinear"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Nonlinear** (Choice D). A semiconductor diode obeys the exponential Shockley $I$-$V$ curve and conducts primarily in one direction, making it a **nonlinear** (and unilateral) device.",
      "calculatorTip": "Resistors = linear & bilateral; **Diodes** = **nonlinear** & unilateral.",
      "trap": "Linear (B) and bilateral (A) describe ideal resistors, inductors, and capacitors—not diodes."
    },
    {
      "id": "tgee-126",
      "number": 126,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "DC Generators",
      "sourceTag": "Anki · EE 1000 Terms (#395)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The series field winding of a short-shunt compound DC generator is excited by which current?",
      "choices": [
        "Shunt",
        "armature",
        "load",
        "external"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **load** (Choice C). In a short-shunt compound DC generator, the shunt field connects directly across the armature while the series field sits in the external output line, so the series field carries the **load** current.",
      "calculatorTip": "Short-shunt: series field carries $I_L$ (**load** current); Long-shunt: series field carries $I_a$ (armature current).",
      "trap": "Choice B (armature current) excites the series field in a **long-shunt** generator, NOT a short-shunt generator!"
    },
    {
      "id": "tgee-127",
      "number": 127,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Synchronous Motors",
      "sourceTag": "Anki · EE 1000 Terms (#401)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "With respect to starting capability, pure synchronous motors are:",
      "choices": [
        "Self-starting",
        "not self-starting",
        "essentially self-starting",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **not self-starting** (Choice B). A pure synchronous motor has zero average starting torque because the stator's rotating field sweeps past the stationary rotor poles too rapidly for the rotor's inertia to lock on—hence it is NOT self-starting (amortisseur/damper bars are added to start it as an induction motor).",
      "calculatorTip": "Synchronous motor = **NOT self-starting** (needs damper/squirrel-cage winding or pony motor to get near synchronous speed).",
      "trap": "Induction motors are self-starting; synchronous motors require auxiliary starting provisions."
    },
    {
      "id": "tgee-128",
      "number": 128,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power System Stability",
      "sourceTag": "Anki · EE 1000 Terms (#405)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "If the torque (power) angle $\\delta$ of a synchronous generator continuously increases without bound, the system will become:",
      "choices": [
        "Stable",
        "Unstable",
        "Oscillatory stable",
        "Asymptotically stable"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Unstable** (Choice B). In a synchronous machine, electrical power is $P = P_{max}\\sin\\delta$; if the torque (power) angle $\\delta$ keeps increasing unchecked past the stability limit ($90^\\circ$), synchronizing torque turns negative and the system loses synchronism (becomes unstable).",
      "calculatorTip": "Stable equilibrium needs restoring torque ($dP/d\\delta > 0$); runaway $\\delta \\implies$ **unstable** (pole slipping!).",
      "trap": "Oscillatory stability means $\\delta$ swings back and forth around a fixed value rather than growing continuously."
    },
    {
      "id": "tgee-129",
      "number": 129,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "Power Plant Economics",
      "sourceTag": "Anki · EE 1000 Terms (#408)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "Base-load power plants are typically characterized by:",
      "choices": [
        "Low capital cost and low operating cost",
        "low capital cost and high operating cost",
        "High capital cost and low operating cost",
        "high capital cost and high operating cost"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **High capital cost and low operating cost** (Choice C). Base-load plants (nuclear, large coal, run-of-river hydro) run nearly 24/7, so utilities justify their **high capital cost** because their **low operating (fuel) cost** saves money over thousands of hours per year.",
      "calculatorTip": "Base-load = High capital + Low operating cost; Peaking (gas turbine/diesel) = Low capital + High operating cost.",
      "trap": "Choice B describes peaking plants, which are cheap to build quickly but expensive per kWh of fuel."
    },
    {
      "id": "tgee-130",
      "number": 130,
      "subtopic": "EE 1000 Terms",
      "category": "Concept & Terms",
      "twistType": "AC Conductor Resistance",
      "sourceTag": "Anki · EE 1000 Terms (#411)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "EE 1000 Terms"
      ],
      "prompt": "The effective AC resistance of a conductor is increased by:",
      "choices": [
        "Skin effect",
        "Proximity effect",
        "Corona effect",
        "Both skin effect and proximity effect"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Both skin effect and proximity effect** (Choice D). Both skin effect (current crowding to a conductor's own outer surface) and proximity effect (current crowding caused by magnetic fields of adjacent conductors) reduce the effective conducting area and raise effective AC resistance.",
      "calculatorTip": "$R_{AC} > R_{DC}$ due to **skin effect + proximity effect**.",
      "trap": "Corona effect (Choice C) causes shunt dielectric power loss into surrounding air, not series conductor resistance."
    },
    {
      "id": "tgee-131",
      "number": 131,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Branch Circuits",
      "sourceTag": "Anki · 260 EE Terms (#001)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "How many percent is the maximum continuous load for branch circuit conductor?",
      "choices": [
        "50%",
        "70%",
        "80%",
        "100%"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **80%** (Choice C). Because PEC requires branch-circuit conductors and OCPDs to be rated at $125\\%$ of continuous load, the maximum continuous load allowed on a standard (non-100%-rated) circuit is $1/1.25 = 80\\%$.",
      "calculatorTip": "Continuous load ($\\ge 3\\text{ hours}$): conductor/breaker $= 125\\%$ of load $\\iff$ load $\\le 80\\%$ of breaker!",
      "trap": "Choice D ($100\\%$) applies only to non-continuous loads or specially listed 100%-rated assemblies."
    },
    {
      "id": "tgee-132",
      "number": 132,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Dwelling Rules",
      "sourceTag": "Anki · 260 EE Terms (#002)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "A dedicated 20 A branch circuit supplying a single bathroom may also supply:\nI. One luminaire and one receptacle within the same bathroom\nII. Two receptacles in the same bathroom plus two receptacles and lights in another bathroom\nIII. Two receptacles and two luminaires in the same bathroom plus two more in another bathroom",
      "choices": [
        "I only",
        "II only",
        "III only",
        "All of the above"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **I only** (Choice A). Under PEC Article 2.10, a 20 A bathroom branch circuit that serves only a single bathroom may also supply lighting and other outlets within that **same** bathroom—it cannot branch out to supply lights or outlets in a second bathroom.",
      "calculatorTip": "Single-bathroom 20 A circuit: may share luminaire + receptacle in the **same** bathroom only (or receptacles ONLY across multiple bathrooms).",
      "trap": "Mixing luminaires and receptacles across multiple bathrooms (Choices II and III) violates PEC bathroom branch-circuit rules."
    },
    {
      "id": "tgee-133",
      "number": 133,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Instrument Transformers",
      "sourceTag": "Anki · 260 EE Terms (#003)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What are the two types of instrument transformers?",
      "choices": [
        "Current & potential transformer",
        "Autotransformer & grounding transformer",
        "Ammeter",
        "Wattmeter"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Current & potential transformer** (Choice A). The two instrument transformers are the Current Transformer (CT) and the Potential/Voltage Transformer (PT/VT), which safely step down high currents and voltages for metering and relaying.",
      "calculatorTip": "Instrument transformers = **CT** (current) + **PT/VT** (potential/voltage).",
      "trap": "Ammeters and wattmeters (Choices C, D) are measuring instruments themselves, not instrument transformers."
    },
    {
      "id": "tgee-134",
      "number": 134,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electrical Instruments",
      "sourceTag": "Anki · 260 EE Terms (#004)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "When you connect a measuring meter in parallel across a load to read potential difference, the instrument is a(n):",
      "choices": [
        "Voltmeter",
        "Ammeter",
        "Wattmeter",
        "Either voltmeter or wattmeter"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Voltmeter** (Choice A). A voltmeter has very high internal resistance and is connected **in parallel** across a load to measure potential difference without diverting significant current.",
      "calculatorTip": "Parallel = **Voltmeter** (high $R$); Series = **Ammeter** (very low $R$).",
      "trap": "Connecting an ammeter (Choice B) in parallel across a source causes an instant dead short!"
    },
    {
      "id": "tgee-135",
      "number": 135,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electrical Instruments",
      "sourceTag": "Anki · 260 EE Terms (#005)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the measuring instrument used to measure current?",
      "choices": [
        "voltmeter",
        "Ammeter",
        "Volt-amp meter",
        "calorimeter"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Ammeter** (Choice B). An ammeter measures electric current (in amperes) and is always connected in series with the circuit branch being measured.",
      "calculatorTip": "**Amp**ere $\\to$ **Am**meter (wired in series).",
      "trap": "A voltmeter measures voltage; a calorimeter measures heat energy."
    },
    {
      "id": "tgee-136",
      "number": 136,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Fleming's Rules",
      "sourceTag": "Anki · 260 EE Terms (#006)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In Fleming's Left-Hand Rule (for DC motors), what does the pointer (index) finger represent?",
      "choices": [
        "Voltage",
        "Direction of force on conductor",
        "Current",
        "Magnetic field"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Magnetic field** (Choice D). In Fleming's Left-Hand Rule (for motors), the **Forefinger** (pointer finger) points along the **Magnetic Field** (N to S), the middle finger points along Current, and the thumb points along Force/Motion.",
      "calculatorTip": "Fleming's **F**BI: **Thumb** = **F**orce, **First (pointer) finger** = **B** (Magnetic Field), **Middle** = **I** (Current).",
      "trap": "Thumb = Force (Choice B) and Middle finger = Current (Choice C)—always match **First finger = Field**!"
    },
    {
      "id": "tgee-137",
      "number": 137,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "RA 7920 Board Passing",
      "sourceTag": "Anki · 260 EE Terms (#007)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In the Registered Electrical Engineer Licensure Examination under RA 7920, a candidate must obtain a weighted average of at least 70% with no grade lower than what percent in any subject?",
      "choices": [
        "25",
        "30",
        "50",
        "45"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **50** (Choice C). Under RA 7920 (New Electrical Engineering Law), passing the REE licensure exam requires a weighted general average of at least $70\\%$ with **no grade below $50\\%$** in any of the three subjects.",
      "calculatorTip": "RA 7920 passing rule: $\\ge 70\\%$ overall average AND $\\ge 50\\%$ in EVERY subject (Math 25%, ESAS 30%, EE 45%).",
      "trap": "Scoring 80% average with 49% in one subject still fails—50% is the hard floor per subject!"
    },
    {
      "id": "tgee-138",
      "number": 138,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Batteries",
      "sourceTag": "Anki · 260 EE Terms (#008)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The ampere-hour (Ah) capacity of a storage battery primarily depends on what physical dimension of its plates?",
      "choices": [
        "thickness",
        "strength",
        "distance",
        "Area"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Area** (Choice D). A battery's ampere-hour (Ah) charge capacity is directly proportional to the total active surface **area** of its plates exposed to the electrolyte (more plates in parallel = larger area = higher Ah).",
      "calculatorTip": "Battery **Voltage** = number of cells in series; **Ah Capacity** = **plate area** (plates in parallel).",
      "trap": "Plate spacing/distance affects internal resistance, not total stored ampere-hour capacity."
    },
    {
      "id": "tgee-139",
      "number": 139,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "AC RMS Value",
      "sourceTag": "Anki · 260 EE Terms (#009)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "When the sole purpose of an alternating current is to produce heat, circuit ratings are based on its:",
      "choices": [
        "RMS value",
        "Average value",
        "maximum value",
        "Peak value"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **RMS value** (Choice A). RMS (Root-Mean-Square) value is literally defined as the equivalent DC value that produces the exact same average **heating effect** ($I_{rms}^2 R$) in a resistor.",
      "calculatorTip": "Heating = **RMS** (effective value); Electroplating/DC charge transfer = Average value; Insulation breakdown = Peak value.",
      "trap": "Peak value (Choices C, D) governs dielectric insulation stress, NOT average heat production!"
    },
    {
      "id": "tgee-140",
      "number": 140,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PDC Power Quality",
      "sourceTag": "Anki · 260 EE Terms (#010)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under EPIRA and the Philippine Distribution Code, what is the maximum allowable long-duration voltage variation from nominal voltage?",
      "choices": [
        "5%",
        "10%",
        "2.50%",
        "3%"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **10%** (Choice B). Under the Philippine Distribution Code (under EPIRA), normal steady-state long-duration voltage variation at customer connection points must remain within $\\pm 10\\%$ ($90\\%$ to $110\\%$) of nominal voltage.",
      "calculatorTip": "PDC steady-state voltage tolerance = $\\pm 10\\%$ (beyond $\\pm 10\\%$ for $>1\\text{ min}$ = under/overvoltage).",
      "trap": "Do not confuse the $10\\%$ utility connection band with the $3\\%/5\\%$ internal PEC wiring voltage drop guideline."
    },
    {
      "id": "tgee-141",
      "number": 141,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Basic Rules",
      "sourceTag": "Anki · 260 EE Terms (#013)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under the Philippine Electrical Code (PEC 2009) functional classification of technical rules (covering wiring design, field installation, and equipment/factory specifications), which of the following is NOT one of the three basic PEC rule categories?",
      "choices": [
        "Construction Rule",
        "Installation Rule",
        "Design Rule",
        "Manufacturing Rule"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Construction Rule** (Choice A). In Philippine Electrical Code (PEC 2009) board-exam classification, the three basic technical rule categories are **Wiring Design Rules** (sizing conductors, loads, and protection), **Installation Rules** (physical mounting, routing, and clearances), and **Manufacturing Rules** (factory construction, ratings, and nameplate markings of equipment). **Construction Rule** is not one of these three categories.",
      "calculatorTip": "3 Basic PEC Rules: **Wiring Design**, **Installation**, **Manufacturing** (NO 'Construction Rule'!).",
      "trap": "Students often guess 'Manufacturing Rule' doesn't belong in PEC, but PEC explicitly covers manufacturing standards for electrical materials!"
    },
    {
      "id": "tgee-142",
      "number": 142,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Computation",
      "twistType": "PEC Air Conditioning",
      "sourceTag": "Anki · 260 EE Terms (#014)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the standard maximum rating of the branch-circuit overcurrent protective device for a 20 A air-conditioning unit under the PEC?",
      "choices": [
        "20A",
        "25A",
        "30A",
        "35A"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **35A** (Choice D). Under PEC Article 4.40, branch-circuit short-circuit and ground-fault protection for a hermetic air-conditioning motor-compressor is normally sized up to $175\\%$ of rated-load current: $1.75 \\times 20\\text{ A} = 35\\text{ A}$.",
      "calculatorTip": "AC unit normal max OCPD = $175\\% \\times I_{RLC} = 1.75 \\times 20 = 35\\text{ A}$ (up to $225\\%$ only if $175\\%$ trips on start).",
      "trap": "Choice B ($25\\text{ A}$) is $125\\%$ (conductor ampacity sizing), NOT the $175\\%$ OCPD limit!"
    },
    {
      "id": "tgee-143",
      "number": 143,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Thevenin's Theorem",
      "sourceTag": "Anki · 260 EE Terms (#015)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Regarding Thevenin's equivalent circuit, which of the following statements is NOT correct?",
      "choices": [
        "The voltage source in the Thevenin's equivalent circuit is open circuit voltage of the network when load is disconnected",
        "The Thevenin's equivalent resistance is the resistance of the network when all voltage sources are short circuited",
        "The Thevenin's equivalent resistance is calculated when all voltage sources are open circuited",
        "Thevenin's equivalent is the voltage equivalent of the network"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **The Thevenin's equivalent resistance is calculated when all voltage sources are open circuited** (Choice C). To find Thevenin resistance $R_{th}$, independent **voltage sources are short-circuited** (set to 0 V) and independent current sources are open-circuited (set to 0 A)—saying voltage sources are open-circuited is FALSE!",
      "calculatorTip": "Zeroing sources for $R_{th}$: Voltage source $\\to$ **Short** ($V=0$); Current source $\\to$ **Open** ($I=0$).",
      "trap": "Watch Choices B vs. C: they directly contradict each other, so the false statement MUST be one of them!"
    },
    {
      "id": "tgee-144",
      "number": 144,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Clearances",
      "sourceTag": "Anki · 260 EE Terms (#016)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the minimum vertical clearance of overhead service-drop conductors (up to 300 V to ground) over residential driveways not subject to truck traffic?",
      "choices": [
        "3100mm",
        "3700 mm",
        "4600mm",
        "5500mm"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **3700 mm** (Choice B). PEC requires a minimum vertical clearance of $3{,}700\\text{ mm}$ ($12\\text{ ft}$) for overhead service-drop conductors (300 V or less to ground) over residential property and driveways not subject to truck traffic.",
      "calculatorTip": "Service-drop clearances: Pedestrian sidewalks $3{,}100\\text{ mm}$ ($10\\text{ ft}$), **Residential driveways $3{,}700\\text{ mm}$ ($12\\text{ ft}$)**, Public streets/truck areas $5{,}500\\text{ mm}$ ($18\\text{ ft}$).",
      "trap": "Choice A ($3{,}100\\text{ mm}$) is for pedestrian walkways only, and Choice D ($5{,}500\\text{ mm}$) is for public roads with trucks."
    },
    {
      "id": "tgee-145",
      "number": 145,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "RA 7920 Terminology",
      "sourceTag": "Anki · 260 EE Terms (#020)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In RA 7920 (New Electrical Engineering Law), what does CPE stand for?",
      "choices": [
        "Continuing Professional Education",
        "Company Project Evaluation",
        "Capacity Performance Evaluation",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Continuing Professional Education** (Choice A). Under RA 7920, CPE stands for Continuing Professional Education (now also integrated with CPD under RA 10912) required for maintaining engineering competence.",
      "calculatorTip": "CPE = **Continuing Professional Education**.",
      "trap": "The other options are invented business acronyms—CPE is strictly an educational licensure term."
    },
    {
      "id": "tgee-146",
      "number": 146,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PDC Definitions",
      "sourceTag": "Anki · 260 EE Terms (#021)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under the Philippine Distribution Code, a 'large customer' is defined as one with a demand of not less than how many megawatts (MW)?",
      "choices": [
        "10",
        "100",
        "1",
        "1000"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **1** (Choice C). Under the Philippine Distribution Code (and EPIRA contestable threshold), a Large Customer is defined as an end-user with a monthly peak demand of at least $1\\text{ MW}$ ($1{,}000\\text{ kW}$).",
      "calculatorTip": "PDC Large Customer threshold = **$\\ge 1\\text{ MW}$**.",
      "trap": "Do not confuse $1\\text{ MW}$ with $10\\text{ MW}$ or $100\\text{ MW}$ (which are power-plant scales, not a single distribution customer)."
    },
    {
      "id": "tgee-147",
      "number": 147,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "RA 7920 Board Structure",
      "sourceTag": "Anki · 260 EE Terms (#024)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under RA 7920, the Board of Electrical Engineering is composed of one Chairman and how many Members?",
      "choices": [
        "3",
        "2",
        "1",
        "4"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **2** (Choice B). Under RA 7920 Section 3, the Board of Electrical Engineering (BEE) consists of one Chairman and **two (2)** Members—3 people total—appointed by the President of the Philippines.",
      "calculatorTip": "BEE composition = **1 Chairman + 2 Members** = 3 total.",
      "trap": "Choice A ($3$) is the **total** board size, NOT the number of members in addition to the Chairman—read carefully!"
    },
    {
      "id": "tgee-148",
      "number": 148,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "RA 7920 Exam Weights",
      "sourceTag": "Anki · 260 EE Terms (#026)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In the Registered Electrical Engineer Licensure Examination under RA 7920, what is the relative weight of Electrical Engineering Professional Subjects (in percent)?",
      "choices": [
        "25",
        "30",
        "55",
        "45"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **45** (Choice D). Under RA 7920, the REE Licensure Examination weights are: Mathematics $25\\%$, ESAS $30\\%$, and **Electrical Engineering Professional Subjects $45\\%$** (summing to $100\\%$).",
      "calculatorTip": "REE Exam Weights: **Math 25% + ESAS 30% + EE 45% = 100%**!",
      "trap": "Do not confuse ESAS ($30\\%$, Choice B) or Math ($25\\%$, Choice A) with EE Professional Subjects ($45\\%$)."
    },
    {
      "id": "tgee-149",
      "number": 149,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Locations",
      "sourceTag": "Anki · 260 EE Terms (#027)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under PEC definitions, what is a location not normally subject to dampness or wetness, though temporarily subject to dampness or wetness in the case of a building under construction?",
      "choices": [
        "Damp location",
        "Dry location",
        "All locations",
        "Wet location"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Dry location** (Choice B). PEC defines a **Dry Location** as one not normally subject to dampness or wetness, even though it may be temporarily damp or wet during building construction.",
      "calculatorTip": "PEC Locations: **Dry** (indoor normal, may be wet only during construction), **Damp** (canopies/basements), **Wet** (underground/exposed to weather).",
      "trap": "Temporarily wet **during construction** still counts as a **Dry Location**—don't get tricked into picking Damp Location!"
    },
    {
      "id": "tgee-150",
      "number": 150,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding Terms",
      "sourceTag": "Anki · 260 EE Terms (#028)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under PEC definitions, a system or circuit conductor that is intentionally grounded is called a:",
      "choices": [
        "Grounded Conductor",
        "Ground",
        "Grounding conductor",
        "Grounded"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Grounded Conductor** (Choice A). A **Grounded Conductor** is a system or circuit conductor (such as the neutral) that is intentionally grounded to carry normal return current while referenced to earth.",
      "calculatorTip": "**Grounded** conductor = Neutral (intentionally grounded circuit wire); **Grounding** conductor = Safety fault wire (green/bare).",
      "trap": "Mixing up 'Grounded' (Choice A, neutral) and 'Grounding' (Choice C, safety equipment earth wire) is the #1 PEC wording trap!"
    },
    {
      "id": "tgee-151",
      "number": 151,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Safety Devices",
      "sourceTag": "Anki · 260 EE Terms (#029)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which protective device is intended for the protection of personnel by de-energizing a circuit within an established period of time when current to ground exceeds the Class A threshold (4–6 mA)?",
      "choices": [
        "GFCI",
        "AFCI",
        "Circuit breaker",
        "Megger"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **GFCI** (Choice A). A Ground-Fault Circuit Interrupter (GFCI) protects personnel from lethal electric shock by de-energizing a circuit within milliseconds when ground-fault leakage exceeds the Class A threshold ($5\\text{ mA} \\pm 1\\text{ mA}$).",
      "calculatorTip": "GFCI Class A = trips at **$4\\text{–}6\\text{ mA}$** to protect humans; AFCI = detects dangerous arcing to prevent fires.",
      "trap": "Notice the raw typo 'energize' in some decks—a GFCI **de-energizes** the circuit to save lives!"
    },
    {
      "id": "tgee-152",
      "number": 152,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Generators",
      "sourceTag": "Anki · 260 EE Terms (#030)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What effect does reversing the direction of motion of a conductor inside a fixed magnetic field of a generator have on the induced current?",
      "choices": [
        "neutralize the current flows",
        "it reverse the direction of current flow",
        "has no effect on current",
        "none of the above"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **it reverse the direction of current flow** (Choice B). By Fleming's Right-Hand Rule ($\\mathbf{e} \\propto \\mathbf{v} \\times \\mathbf{B}$), reversing the direction of motion of a conductor through a fixed magnetic field reverses the polarity of induced emf and therefore reverses current flow.",
      "calculatorTip": "Reverse motion ($-\\mathbf{v}$) OR reverse field ($-\\mathbf{B}$) $\\implies$ reverses induced current; reversing BOTH keeps direction the same!",
      "trap": "Changing motion direction never cancels current to zero (Choice A)—it flips the sign!"
    },
    {
      "id": "tgee-153",
      "number": 153,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "DC Machine Windings",
      "sourceTag": "Anki · 260 EE Terms (#031)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a DC machine, interpoles are connected in _______ with the armature, and compensating windings are connected in _______ with the armature.",
      "choices": [
        "series, series",
        "series, shunt",
        "shunt, series",
        "shunt, shunt"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **series, series** (Choice A). Both interpoles (commutating poles) and compensating windings must produce flux proportional to armature current at every load, so BOTH are connected in **series** with the armature.",
      "calculatorTip": "Interpoles + Compensating windings = BOTH in **series with the armature** (so compensation tracks load current automatically!).",
      "trap": "Shunt connection would stay constant regardless of load and fail to cancel load-dependent armature reaction."
    },
    {
      "id": "tgee-154",
      "number": 154,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Parts",
      "sourceTag": "Anki · 260 EE Terms (#032)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a power transformer, a conservator consists of:",
      "choices": [
        "an air-tight metal drum fixed at the top of the tank",
        "drum placed at the bottom of the tank",
        "Overload protection",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **an air-tight metal drum fixed at the top of the tank** (Choice A). A transformer conservator is a cylindrical metal expansion drum mounted above the main tank to hold reserve oil and reduce the oil surface area exposed to air.",
      "calculatorTip": "Conservator = cylindrical oil drum **on top** of the main transformer tank.",
      "trap": "Mounting it at the bottom (Choice B) would fail—oil must feed downward by gravity to keep the main tank 100% full!"
    },
    {
      "id": "tgee-155",
      "number": 155,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Three-Phase Connections",
      "sourceTag": "Anki · 260 EE Terms (#034)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "For the same phase winding voltage, what is the main advantage of a star (wye) connection over a delta connection?",
      "choices": [
        "step down current",
        "extra step up current",
        "extra step up voltage",
        "extra step up power"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **extra step up voltage** (Choice C). For the same phase-winding voltage $V_\\phi$, a star (wye) connection delivers a $\\sqrt{3}$ times higher line-to-line voltage ($V_L = \\sqrt{3}\\,V_\\phi$) than a delta connection—ideal for high-voltage step-up transmission.",
      "calculatorTip": "Star (Y) gives $\\sqrt{3}\\times$ voltage step-up ($V_L = \\sqrt{3}\\,V_\\phi$) with lower winding insulation stress ($V_\\phi = V_L / \\sqrt{3}$).",
      "trap": "Delta gives $\\sqrt{3}\\times$ line current for the same phase current; star gives $\\sqrt{3}\\times$ line voltage!"
    },
    {
      "id": "tgee-156",
      "number": 156,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Three-Phase Distribution",
      "sourceTag": "Anki · 260 EE Terms (#035)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which three-phase supply connection is most suitable for serving unbalanced single-phase and three-phase loads?",
      "choices": [
        "3 - wire open delta",
        "3 - wire delta connection",
        "4 - wire star connection",
        "3 - wire star connection"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **4 - wire star connection** (Choice C). A 4-wire star (wye) connection provides a neutral return conductor that carries the unbalanced neutral current and stabilizes all three line-to-neutral phase voltages.",
      "calculatorTip": "Unbalanced 3-phase loads need a **neutral wire** $\\implies$ **4-wire star (wye)** connection!",
      "trap": "Without the 4th (neutral) wire (Choice D), an unbalanced load shifts the floating neutral point and causes severe overvoltage on lightly loaded phases."
    },
    {
      "id": "tgee-157",
      "number": 157,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Energy Sources",
      "sourceTag": "Anki · 260 EE Terms (#036)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the primary electrical power source for most orbiting satellites?",
      "choices": [
        "Batteries",
        "solar cell",
        "Fuel cell",
        "thermoelectric generators"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **solar cell** (Choice B). Communications and earth-orbiting satellites rely on photovoltaic **solar cell** arrays as their primary power source (with rechargeable batteries serving only during orbital eclipses).",
      "calculatorTip": "Primary satellite power = **Solar cell arrays**; Eclipse backup = Batteries.",
      "trap": "Batteries (Choice A) store energy only during shadow periods—they cannot be the main long-term source in orbit."
    },
    {
      "id": "tgee-158",
      "number": 158,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Grounding Terms",
      "sourceTag": "Anki · 260 EE Terms (#037)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the conductor used to connect the grounding electrode(s) to the equipment grounding conductor and/or grounded conductor at the service or separately derived system?",
      "choices": [
        "Grounding Electrode Conductor",
        "Grounding electrode",
        "Grounding conductor",
        "Grounded conductor"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Grounding Electrode Conductor** (Choice A). The **Grounding Electrode Conductor (GEC)** specifically connects the system's grounded conductor and/or equipment grounding conductor to the physical grounding electrode (ground rod, water pipe, or Ufer rebar).",
      "calculatorTip": "**GEC** = Grounding **Electrode** Conductor (the copper link straight to the earth electrode!).",
      "trap": "Do not confuse GEC (electrode link) with grounded conductor (neutral, Choice D) or the electrode itself (Choice B)."
    },
    {
      "id": "tgee-159",
      "number": 159,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Two-Wattmeter Method",
      "sourceTag": "Anki · 260 EE Terms (#039)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a three-phase, three-wire system, the two-wattmeter method can be used to measure total power for:",
      "choices": [
        "balanced and unbalanced load",
        "balanced load only",
        "unbalanced load only",
        "unity power factor only"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **balanced and unbalanced load** (Choice A). By Blondel's theorem, the two-wattmeter method accurately measures total 3-phase power in any 3-wire system—whether the load is **balanced or unbalanced**, and at any power factor.",
      "calculatorTip": "Two-wattmeter method works for **BOTH balanced AND unbalanced** 3-wire loads (any PF!).",
      "trap": "Choice B ('balanced only') is the classic trap—only the **single**-wattmeter method requires a balanced load!"
    },
    {
      "id": "tgee-160",
      "number": 160,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · 260 EE Terms (#041)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Where is the tap changer normally located in a power transformer?",
      "choices": [
        "LV side",
        "HV side",
        "Low and HV side",
        "Either LV and HV"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **HV side** (Choice B). Tap changers are placed on the **high-voltage (HV) side** of a transformer because HV windings carry much lower current (less contact arcing and smaller switches) and offer finer voltage steps per turn.",
      "calculatorTip": "Tap changer on **HV side** = lower current (easier switching) + more turns (finer voltage adjustment) + outer winding accessibility!",
      "trap": "Putting tap changers on the LV side (Choice A) would require huge, expensive switches to handle heavy low-voltage currents."
    },
    {
      "id": "tgee-161",
      "number": 161,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Locations",
      "sourceTag": "Anki · 260 EE Terms (#042)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In the PEC, how are underground installations, concrete slabs in direct contact with earth, vehicle washing areas, and unprotected weather-exposed locations classified?",
      "choices": [
        "Damp location",
        "Dry location",
        "all location",
        "Wet location"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Wet location** (Choice D). Installations underground, in concrete slabs touching earth, subject to water saturation (like car washes), or directly exposed to weather are defined by the PEC as **Wet Locations**.",
      "calculatorTip": "Underground / concrete-in-earth / carwash / exposed to rain = **Wet location**.",
      "trap": "Damp locations (Choice A) are **partially protected** areas like under canopies or open porches—never direct saturation or rain exposure!"
    },
    {
      "id": "tgee-162",
      "number": 162,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PDC Power Factor",
      "sourceTag": "Anki · 260 EE Terms (#043)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under the Philippine Distribution Code, distribution utilities require consumers to maintain a power factor of not less than what percent at the connection point?",
      "choices": [
        "80%",
        "85%",
        "90%",
        "75%"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **85%** (Choice B). The Philippine Distribution Code requires distribution system users to maintain a power factor of not less than **$85\\%$** (0.85 lagging) at their connection point.",
      "calculatorTip": "PDC minimum user power factor = **$85\\%$** (below 85% triggers utility penalty!).",
      "trap": "Do not confuse $85\\%$ (PDC minimum user PF) with $80\\%$ (PEC continuous branch-circuit loading limit)."
    },
    {
      "id": "tgee-163",
      "number": 163,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "AM Modulation",
      "sourceTag": "Anki · 260 EE Terms (#046)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Amplitude modulation generated at a very low-voltage or low-power stage ahead of linear RF amplifiers is called:",
      "choices": [
        "minimum",
        "high-level",
        "collector",
        "low-level"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **low-level** (Choice D). When amplitude modulation is performed in a low-power/low-voltage driver stage (followed by linear RF power amplifiers), it is called **low-level modulation** (whereas modulating the final high-power output stage is high-level/collector modulation).",
      "calculatorTip": "Modulate early (low power) + linear PA = **Low-level AM**; Modulate final stage = High-level AM.",
      "trap": "Collector modulation (Choice C) is a classic form of **high-level** modulation."
    },
    {
      "id": "tgee-164",
      "number": 164,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Faraday's Law",
      "sourceTag": "Anki · 260 EE Terms (#049)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "If the magnetic flux passing through a certain region is changing with time, which statement MUST be true?",
      "choices": [
        "An emf exists around the boundary of the region",
        "A current must flow around the boundary",
        "Only a static charge exists at the boundary",
        "The magnetic flux remains constant"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **An emf exists around the boundary of the region** (Choice A). Faraday's law of induction guarantees that a time-varying magnetic flux induces an **emf** around the enclosing boundary—even if the boundary is empty space with no wire to carry current!",
      "calculatorTip": "Changing $\\Phi_B$ ALWAYS induces an **emf**; current (Choice B) only flows if a closed conductive path exists!",
      "trap": "Choice B is the classic physics trap: no conductor loop = no current, yet the induced emf still exists!"
    },
    {
      "id": "tgee-165",
      "number": 165,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Single-Phase Motors",
      "sourceTag": "Anki · 260 EE Terms (#050)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a capacitor-start single-phase induction motor, if the starting capacitor is replaced by an inductor of the same reactance magnitude, what will happen when energized?",
      "choices": [
        "be damaged",
        "start and run at its rated speed",
        "start but run at a slow speed",
        "not start"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **not start** (Choice D). In a capacitor-start motor, the capacitor makes auxiliary-winding current **lead** the lagging main-winding current to create a phase angle near $90^\\circ$. Replacing it with an inductor makes both windings lag together in phase, leaving zero starting torque—so the motor **will not start**!",
      "calculatorTip": "Two identical inductive branches $\\implies$ zero phase split $\\implies$ no rotating field $\\implies$ **will NOT start**.",
      "trap": "A stalled single-phase motor hums loudly without spinning until its thermal protector trips."
    },
    {
      "id": "tgee-166",
      "number": 166,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · 260 EE Terms (#052)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which type of transformer has only ONE continuous tapped winding shared by primary and secondary?",
      "choices": [
        "current",
        "distribution",
        "autotransformer",
        "power"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **autotransformer** (Choice C). An **autotransformer** uses a single continuous tapped winding that serves electrically and magnetically as both primary and secondary (offering smaller size and higher efficiency, but no galvanic isolation).",
      "calculatorTip": "**Auto**transformer = **1** shared tapped winding (conductive + inductive power transfer!).",
      "trap": "Conventional distribution, power, and current transformers all use electrically isolated primary and secondary windings."
    },
    {
      "id": "tgee-167",
      "number": 167,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Resistance Formula",
      "sourceTag": "Anki · 260 EE Terms (#056)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "At DC, the electrical resistance of a uniform conducting rod does NOT depend on:",
      "choices": [
        "the shape of its cross-sectional area",
        "its material",
        "its length",
        "its temperature"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **the shape of its cross-sectional area** (Choice A). Resistance $R = \\rho\\ell/A$ depends on resistivity (material & temperature), length $\\ell$, and the **area** $A$—NOT on the geometric **shape** (round vs. square vs. flat) of the cross-section as long as $A$ is unchanged (at DC).",
      "calculatorTip": "DC $R = \\rho\\ell/A$: depends on material, temperature, length, and area $A$ — independent of cross-section **shape**!",
      "trap": "Material, length, and temperature all directly change resistance—only the cross-sectional shape (at equal area) does not."
    },
    {
      "id": "tgee-168",
      "number": 168,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · 260 EE Terms (#058)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "If an ohmmeter is connected between one primary terminal and one secondary terminal of a healthy two-winding transformer, what will it read?",
      "choices": [
        "Infinity",
        "Zero or infinity",
        "Equal to winding resistance",
        "Zero"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Infinity** (Choice A). A two-winding transformer has complete galvanic (electrical) isolation between its primary and secondary windings—only magnetic flux links them—so an ohmmeter connected between one primary terminal and one secondary terminal reads **infinity** (open circuit).",
      "calculatorTip": "Primary-to-secondary DC resistance of an isolated 2-winding transformer = **Infinity ($\\infty$)**!",
      "trap": "Choice C ('equal to winding resistance') is what you measure across two terminals of the **same** winding—NOT primary to secondary!"
    },
    {
      "id": "tgee-169",
      "number": 169,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electrical Safety",
      "sourceTag": "Anki · 260 EE Terms (#061)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The physiological severity of an electric shock to the human body depends directly on the:",
      "choices": [
        "voltage flowing in the body",
        "current flowing in the body",
        "line power",
        "resistance of the line"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **current flowing in the body** (Choice B). Physiological harm from electric shock (muscular paralysis, ventricular fibrillation, burns) is governed directly by the **electric current** (mA) flowing through the body (voltage only drives current against body resistance).",
      "calculatorTip": "Safety motto: **'It's the current (mA) that kills'** ($10\\text{–}20\\text{ mA}$ let-go; $50\\text{–}100\\text{ mA}$ fibrillation!).",
      "trap": "High static voltage (kV from carpet shock) is harmless because available current is tiny—current magnitude determines shock severity!"
    },
    {
      "id": "tgee-170",
      "number": 170,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electrostatics",
      "sourceTag": "Anki · 260 EE Terms (#062)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The electrostatic Coulomb force $F$ acts between two point charges separated by distance $r$. How is $F$ proportional to $r$?",
      "choices": [
        "$r$",
        "$1/r^2$",
        "$r^2$",
        "$1/r^3$"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is $1/r^2$ (Choice B). Coulomb's law gives electrostatic force $F = k\\frac{q_1 q_2}{r^2}$, so $F$ is inversely proportional to the square of the separation distance ($1/r^2$).",
      "calculatorTip": "Coulomb's law = inverse-square law: $F \\propto 1/r^2$ (double distance $\\implies 1/4$ force).",
      "trap": "Do not confuse force ($1/r^2$) with electric potential ($1/r$) or dipole field ($1/r^3$)."
    },
    {
      "id": "tgee-171",
      "number": 171,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Communications",
      "sourceTag": "Anki · 260 EE Terms (#064)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which of the following is NOT a simplex (one-way) communication system?",
      "choices": [
        "TV broadcasting",
        "Facsimile or fax",
        "Paging services",
        "Telephone"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Telephone** (Choice D). A telephone allows both callers to speak and hear simultaneously (full duplex), whereas TV broadcasting, radio paging, and one-way fax transmission operate in simplex (one-way) mode.",
      "calculatorTip": "Telephone = **Full duplex** (two-way simultaneous); TV/Radio/Paging = Simplex (one-way).",
      "trap": "Watch the keyword **NOT**—three choices are one-way simplex, and telephone is the two-way exception."
    },
    {
      "id": "tgee-172",
      "number": 172,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Two-Wattmeter Method",
      "sourceTag": "Anki · 260 EE Terms (#067)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In the two-wattmeter method for a balanced 3-phase load, the two wattmeter readings will be equal when:",
      "choices": [
        "load in one phase is zero",
        "power factor is unity",
        "power factor is 0.50",
        "neutral is grounded"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **power factor is unity** (Choice B). In the two-wattmeter method, $W_1 = V_L I_L\\cos(30^\\circ - \\phi)$ and $W_2 = V_L I_L\\cos(30^\\circ + \\phi)$ become equal ($W_1 = W_2$) when $\\phi = 0^\\circ$, i.e., at **unity power factor**.",
      "calculatorTip": "Balanced 3-phase two-wattmeter: **$W_1 = W_2 \\iff \\text{pf} = 1.0$**.",
      "trap": "At $\\text{pf} = 0.5$ (Choice C), one wattmeter reads ZERO while the other reads total power—they are NOT equal!"
    },
    {
      "id": "tgee-173",
      "number": 173,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "AC vs DC Systems",
      "sourceTag": "Anki · 260 EE Terms (#069)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the primary reason alternating current (AC) replaced direct current (DC) for general power distribution?",
      "choices": [
        "AC voltages conveniently transformed.",
        "AC generators do not need slip rings.",
        "AC minimizes magnetic fields",
        "A given AC current does not heat a power line as much as the same as DC current."
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **AC voltages conveniently transformed.** (Choice A). AC replaced DC for bulk utility power systems primarily because AC voltages can be stepped up easily with simple static **transformers** for low-loss long-distance transmission and stepped back down safely for users.",
      "calculatorTip": "Why AC won the War of Currents = **Transformers** step AC voltage up/down cheaply and efficiently!",
      "trap": "AC generators actually DO use slip rings (for field excitation), and AC heats resistors identically to DC at equal RMS current."
    },
    {
      "id": "tgee-174",
      "number": 174,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Per-Unit Fault Analysis",
      "sourceTag": "Anki · 260 EE Terms (#070)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In standard per-unit fault and short-circuit calculations (neglecting pre-fault load current), what value is normally assumed for the driving source voltage?",
      "choices": [
        "10 p.u.",
        "3 p.u.",
        "1 p.u.",
        "5 p.u."
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **1 p.u.** (Choice C). Unless pre-fault load-flow voltages are specified, standard short-circuit studies assume a flat pre-fault driving source voltage of **$1.0\\text{ p.u.}$** ($1.0\\angle 0^\\circ\\text{ pu}$).",
      "calculatorTip": "Default pre-fault internal emf in per-unit fault problems = **$1.0\\text{ p.u.}$**.",
      "trap": "Per-unit normalization scales rated bus voltage to 1.0—never 3, 5, or 10 p.u.!"
    },
    {
      "id": "tgee-175",
      "number": 175,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Computation",
      "twistType": "Series Power",
      "sourceTag": "Anki · 260 EE Terms (#073)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The resistance of resistor 1 is twice that of resistor 2 ($R_1 = 2R_2$). Both are connected in SERIES across a voltage source. How does the rate of thermal energy generation in resistor 1 compare to resistor 2?",
      "choices": [
        "Twice that in resistor 2",
        "Four times that in resistor 2",
        "Half that in resistor 2",
        "The same as that in resistor 2"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Twice that in resistor 2** (Choice A). In **series**, both resistors carry the exact same current $I$, so thermal power $P = I^2 R$ is directly proportional to $R$. With $R_1 = 2R_2$, $P_1 = 2P_2$ (twice that in resistor 2).",
      "calculatorTip": "Series ($I$ constant): $P = I^2 R \\implies$ larger $R$ gets MORE heat! ($R_1 = 2R_2 \\implies P_1 = 2P_2$).",
      "trap": "Choice C (half) is for **parallel** resistors ($P = V^2/R$); series resistors flip the ratio to $2:1$!"
    },
    {
      "id": "tgee-176",
      "number": 176,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Hydro Power Plants",
      "sourceTag": "Anki · 260 EE Terms (#075)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the main function of a surge tank in a hydroelectric power plant?",
      "choices": [
        "Relieve water hammer pressures in the penstock pipe",
        "Produce surge in the pipe line",
        "Relieve water pressure in the boiler",
        "Supply water at constant pressure"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Relieve water hammer pressures in the penstock pipe** (Choice A). A surge tank sits between the headrace tunnel and penstock to absorb sudden pressure rises (**water hammer**) when turbine wicket gates close rapidly, and to supply extra water during sudden load pickup.",
      "calculatorTip": "Hydro surge tank = hydraulic shock absorber relieving **water hammer** in the penstock!",
      "trap": "Boilers belong to steam plants (Choice C), NOT hydroelectric plants!"
    },
    {
      "id": "tgee-177",
      "number": 177,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformers",
      "sourceTag": "Anki · 260 EE Terms (#081)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In standard REE board-exam convention, the initial magnetizing inrush current of a power transformer is typically cited as about how many times its rated full-load current?",
      "choices": [
        "12",
        "10",
        "20",
        "6"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **10** (Choice B). When an unloaded transformer is energized near a voltage zero crossing, core flux can saturate and draw a brief magnetizing inrush current roughly **8 to 12 times** (typically cited as **10 times**) its rated full-load current. (Note: Actual magnetizing inrush varies with transformer rating, core material, switching angle, and residual flux—commonly 6–12× rated current—with 10× serving as the standard REE board-exam benchmark.)",
      "calculatorTip": "Transformer magnetizing inrush $\\approx 8\\text{–}12\\times I_{FL}$ (board standard = **$10\\times$**; rich in 2nd harmonic!).",
      "trap": "Inrush lasts only a few cycles, which is why differential relays use 2nd-harmonic restraint to avoid false tripping."
    },
    {
      "id": "tgee-178",
      "number": 178,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electrostatics",
      "sourceTag": "Anki · 260 EE Terms (#084)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Positive charge is distributed uniformly throughout the volume of a non-conducting sphere. Where does the highest electric potential occur?",
      "choices": [
        "far from the sphere",
        "just outside the surface",
        "at the center",
        "at the surface"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **at the center** (Choice C). Inside a uniformly charged non-conducting sphere, the electric field points radially outward everywhere, so moving inward against the field raises potential all the way to a maximum right **at the center** ($V_{center} = 1.5\\,V_{surface}$).",
      "calculatorTip": "Solid uniformly charged insulating sphere: $E = 0$ at center, yet **$V$ is MAXIMUM at the center** ($1.5\\times$ surface $V$)!",
      "trap": "Students confuse a **conducting** sphere (constant $V$ inside) with a **non-conducting** sphere ($V$ keeps rising inside to peak at the center!)."
    },
    {
      "id": "tgee-179",
      "number": 179,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Electromagnetism",
      "sourceTag": "Anki · 260 EE Terms (#088)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The magnetic torque exerted on a flat current-carrying loop of wire in a uniform magnetic field $\\mathbf{B}$ is:",
      "choices": [
        "Maximum when the plane of the loop is perpendicular to $\\mathbf{B}$",
        "Independent of the orientation of the loop",
        "Maximum when the plane of the loop is parallel to $\\mathbf{B}$",
        "Dependent on the shape of the loop for a fixed loop area"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is Maximum when the plane of the loop is parallel to $\\mathbf{B}$ (Choice C). Magnetic torque on a flat current loop is $\\tau = N I A B \\cos\\theta_{\\text{plane}}$ (or $N I A B \\sin\\phi_{\\text{normal}}$), which is **maximum** when the **plane of the loop is parallel** to $\\mathbf{B}$ (normal $\\perp \\mathbf{B}$).",
      "calculatorTip": "Plane **parallel** to $\\mathbf{B} \\implies$ max torque; Plane **perpendicular** to $\\mathbf{B} \\implies$ zero torque (max flux!).",
      "trap": "Watch whether the angle is measured from the **plane** of the loop or the **normal** vector—parallel plane = maximum lever arm!"
    },
    {
      "id": "tgee-180",
      "number": 180,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Computation",
      "twistType": "Exponential Growth",
      "sourceTag": "Anki · 260 EE Terms (#090)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "If a country's energy consumption grows continuously at 6.9% per year, approximately how many years will it take for consumption to quadruple?",
      "choices": [
        "20 years",
        "19 years",
        "18 years",
        "21 years"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **20 years** (Choice A). Using the Rule of 70 (or exact $\\ln(4)/\\ln(1.069)$): at $6.9\\%$ annual growth, doubling time is $\\ln(2)/\\ln(1.069) \\approx 10.39\\text{ yr}$ (or $0.693/0.069 = 10\\text{ yr}$ continuous), so quadrupling ($2\\times$ doubling) takes **$20\\text{ years}$**.",
      "calculatorTip": "Continuous growth: $e^{0.069t} = 4 \\implies t = \\ln(4)/0.069 = 1.386/0.069 = 20.1 \\approx 20\\text{ yr}$!",
      "trap": "Notice $6.9\\% \\approx 0.0693 = \\ln 2 / 10$, a classic board-exam hint engineered so doubling $= 10\\text{ yr}$ and quadrupling $= 20\\text{ yr}$!"
    },
    {
      "id": "tgee-181",
      "number": 181,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Computation",
      "twistType": "Induction Motors",
      "sourceTag": "Anki · 260 EE Terms (#091)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "The nameplate of an induction motor lists 1,460 rpm as its full-load speed. For what supply frequency was this motor designed?",
      "choices": [
        "60 Hz",
        "50 Hz",
        "30 Hz",
        "25 Hz"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **50 Hz** (Choice B). An induction motor runs just below synchronous speed ($2\\text{–}5\\%$ slip). At $1460\\text{ rpm}$, the nearest synchronous speed just above it is $1500\\text{ rpm}$ (4 poles at **$50\\text{ Hz}$**: $120\\times 50/4 = 1500\\text{ rpm}$).",
      "calculatorTip": "Check $N_s = 120f/P$: for $60\\text{ Hz} \\to 3600, 1800, 1200\\text{ rpm}$; for **$50\\text{ Hz} \\to 3000, 1500, 1000\\text{ rpm}$** ($1460$ sits just below $1500$!).",
      "trap": "60 Hz has no synchronous speed near 1460 rpm (its 4-pole speed is 1800 and 6-pole is 1200)—so $1460\\text{ rpm}$ immediately identifies $50\\text{ Hz}$!"
    },
    {
      "id": "tgee-182",
      "number": 182,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Power Factor Correction",
      "sourceTag": "Anki · 260 EE Terms (#092)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "How is a capacitor bank connected to an inductive load to improve its power factor?\nI. Parallel\nII. Series",
      "choices": [
        "I only",
        "Both I and II",
        "Either I or II",
        "II only"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **I only** (Choice A). Power-factor correction capacitors are connected in **parallel (shunt)** across an inductive load so they supply local leading reactive current without changing the load's operating voltage.",
      "calculatorTip": "Shunt (parallel) capacitor = cancels inductive lagging current locally without raising load voltage!",
      "trap": "Series capacitors are used on long transmission lines to cancel line reactance, NOT across local loads for PF correction."
    },
    {
      "id": "tgee-183",
      "number": 183,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "DC Generators",
      "sourceTag": "Anki · 260 EE Terms (#096)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a compound DC generator, when the shunt field is connected across BOTH the series field and the armature together, this connection is known as:",
      "choices": [
        "short shunt",
        "differential compound",
        "long shunt",
        "cumulative compound"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **long shunt** (Choice C). When the shunt field spans across BOTH the armature and the series field together (the full terminal voltage), the connection is called a **long-shunt** compound generator.",
      "calculatorTip": "**Long**-shunt = shunt field spans the **long** branch (armature + series field); **Short**-shunt = across armature only.",
      "trap": "Short-shunt (Choice A) places the shunt field across ONLY the armature."
    },
    {
      "id": "tgee-184",
      "number": 184,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Parallel DC Generators",
      "sourceTag": "Anki · 260 EE Terms (#097)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which type of DC generator is naturally most stable and suitable for parallel operation without an equalizer connection?",
      "choices": [
        "shunt generator",
        "compound generator",
        "series generator",
        "all of these are equally suitable"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **shunt generator** (Choice A). DC shunt generators have a naturally drooping voltage-load characteristic, which makes them inherently stable for parallel operation (if one tries to take extra load, its voltage drops slightly and shifts load back).",
      "calculatorTip": "Drooping characteristic (**DC shunt generator**) = self-stabilizing in parallel (no equalizer bar needed!).",
      "trap": "Series and over-compounded generators have **rising** characteristics and are unstable in parallel unless tied with an equalizer bar."
    },
    {
      "id": "tgee-185",
      "number": 185,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "DC Motor Starters",
      "sourceTag": "Anki · 260 EE Terms (#102)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Why is a starter necessary when starting a large DC motor?",
      "choices": [
        "it starts the motor",
        "it limits the back emf to a safe value",
        "it limits the speed of the motor",
        "it limits the starting current to safe value"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **it limits the starting current to safe value** (Choice D). At standstill ($N = 0$), back emf $E_b = 0$, so starting current $I_a = V/R_a$ would be dangerously huge ($10\\text{–}20\\times$ rated); a starter adds temporary series resistance to limit **starting current** to a safe value.",
      "calculatorTip": "At start: $E_b = 0 \\implies$ Starter limits huge **$I_{start} = V / (R_a + R_{ext})$** until back emf builds up!",
      "trap": "Starters do NOT limit back emf (Choice B)—back emf is zero at startup!"
    },
    {
      "id": "tgee-186",
      "number": 186,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "DC Machines",
      "sourceTag": "Anki · 260 EE Terms (#105)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "When an electric train driven by a DC series traction motor coasts downhill under regenerative/dynamic braking, the machine acts as a:",
      "choices": [
        "dc series motor",
        "dc series generator",
        "dc shunt motor",
        "dc shunt generator"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **dc series generator** (Choice B). When an electric train coasts downhill, gravity drives the DC traction motor above its motoring speed so back emf exceeds supply voltage, turning the DC series motor into a **DC series generator** (regenerative/dynamic braking).",
      "calculatorTip": "Driven by external mechanical energy (downhill gravity) $\\implies$ motor reverses power flow and acts as a **generator**!",
      "trap": "Electric traction trains traditionally use DC series motors (high starting torque), so downhill braking makes them series generators."
    },
    {
      "id": "tgee-187",
      "number": 187,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "DC Machines",
      "sourceTag": "Anki · 260 EE Terms (#107)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the primary purpose of interpoles in a DC machine?",
      "choices": [
        "increasing the speed of the motor",
        "reducing sparking at the commutator",
        "decreasing the counter emf",
        "converting armature current to dc"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **reducing sparking at the commutator** (Choice B). Interpoles (narrow poles placed midway between main poles) generate a local opposing flux that neutralizes reactance voltage in the commutating coil, **reducing sparking at the commutator**.",
      "calculatorTip": "Interpoles = **sparkless commutation** (cancel reactance voltage right in the brush zone).",
      "trap": "Interpoles are NOT intended to adjust speed or replace the commutator's rectifying role."
    },
    {
      "id": "tgee-188",
      "number": 188,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "AC Frequency",
      "sourceTag": "Anki · 260 EE Terms (#108)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "A 60 Hz alternating current causes an AC lamp's instantaneous power to peak and cross zero how many times per second?",
      "choices": [
        "turn on and off 120 times per second",
        "turn on and off 180 times per second",
        "flicker noticeable",
        "turn on and off 60 times per second"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **turn on and off 120 times per second** (Choice A). A $60\\text{ Hz}$ sine wave passes through zero and reaches a peak (positive or negative) **twice per cycle**, so an AC lamp pulses on and off $2 \\times 60 = 120$ times per second.",
      "calculatorTip": "AC power pulses at **$2f$**: for $60\\text{ Hz}$, light intensity pulses at **$120\\text{ times/s}$** (too fast for eyes to see!).",
      "trap": "Choice D ($60\\text{ times/s}$) forgets that both the positive AND negative half-cycles light the lamp!"
    },
    {
      "id": "tgee-189",
      "number": 189,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Series Resonance",
      "sourceTag": "Anki · 260 EE Terms (#110)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "For a series RLC circuit at resonance with fixed supply voltage, the current amplitude is _______ and the power factor is _______.",
      "choices": [
        "minimum, zero",
        "maximum, zero",
        "minimum, unity",
        "maximum, unity"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **maximum, unity** (Choice D). At series RLC resonance ($X_L = X_C$), total impedance drops to its minimum pure resistance ($Z = R$), so current reaches its **maximum** amplitude and phase angle is $0^\\circ$ (**unity** power factor).",
      "calculatorTip": "Series resonance: $Z = R$ (min) $\\implies I = V/R$ (**maximum**) and $\\text{pf} = \\mathbf{1}$ (**unity**).",
      "trap": "Do not confuse zero phase angle ($\\theta = 0^\\circ$) with zero power factor ($\\cos 0^\\circ = 1$, NOT $0$!)."
    },
    {
      "id": "tgee-190",
      "number": 190,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Ideal Transformer",
      "sourceTag": "Anki · 260 EE Terms (#112)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which of the following is NOT an assumption of an ideal transformer?",
      "choices": [
        "infinite permeability",
        "finite permeability",
        "has no resistance",
        "no magnetic leakage"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **finite permeability** (Choice B). An ideal transformer is assumed to have zero winding resistance, zero leakage flux, zero core loss, and **infinite** core permeability (zero magnetizing current)—so 'finite permeability' is NOT an ideal assumption.",
      "calculatorTip": "Ideal transformer = zero $R$, zero leakage, zero loss, **infinite $\\mu$** (not finite!).",
      "trap": "Watch Choices A and B—they are exact opposites, pointing straight to the non-ideal property!"
    },
    {
      "id": "tgee-191",
      "number": 191,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Fire Pumps",
      "sourceTag": "Anki · 260 EE Terms (#116)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under the PEC, ground-fault protection of equipment (GFPE) on fire pump circuits is:",
      "choices": [
        "allowed",
        "required",
        "optional",
        "not permitted"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **not permitted** (Choice D). Under PEC Article 6.95, ground-fault protection of equipment (GFPE) is **NOT permitted** on fire pump circuits because an emergency fire pump must keep running to fight a fire even under fault conditions.",
      "calculatorTip": "Fire pumps = **NO GFPE allowed** (reliability to extinguish fire overrides equipment trip!).",
      "trap": "Fire pump feeders are even sized to carry locked-rotor current indefinitely rather than tripping prematurely."
    },
    {
      "id": "tgee-192",
      "number": 192,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Terminology",
      "sourceTag": "Anki · 260 EE Terms (#122)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What does the acronym GFCI stand for?",
      "choices": [
        "Grounding Fault Current Interrupter",
        "Grounding Fault Circuit Interrupter",
        "Ground Fault Current Interrupter",
        "Ground Fault Circuit Interrupter"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Ground Fault Circuit Interrupter** (Choice D). GFCI stands for **Ground-Fault Circuit Interrupter**—a fast-acting device that trips a circuit upon detecting small current leakage to ground.",
      "calculatorTip": "GF**CI** = Ground-Fault **Circuit** Interrupter (not 'Current' and not 'Grounding').",
      "trap": "Watch the subtle distractors 'Grounding Fault' and 'Current Interrupter'—the exact PEC/NEC name is Ground-Fault **Circuit** Interrupter."
    },
    {
      "id": "tgee-193",
      "number": 193,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Locations",
      "sourceTag": "Anki · 260 EE Terms (#128)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Under the PEC, how are partially protected locations under canopies, marquees, and roofed open porches—as well as basements, barns, and cold-storage warehouses—classified?",
      "choices": [
        "Damp location",
        "Dry location",
        "all location",
        "Wet location"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Damp location** (Choice A). Locations partially sheltered under canopies, marquees, and roofed open porches—or interior spaces with moderate moisture such as basements, barns, and cold-storage rooms—are defined by the PEC as **Damp Locations**.",
      "calculatorTip": "Partially protected outdoor (porch/canopy) or moist indoor (basement/cold storage) = **Damp location**.",
      "trap": "Wet locations (Choice D) have direct water saturation or unprotected weather exposure; dry locations have no normal moisture."
    },
    {
      "id": "tgee-194",
      "number": 194,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Protection",
      "sourceTag": "Anki · 260 EE Terms (#133)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What type of relay gives early warning and trip protection against internal electrical faults inside an oil-immersed power transformer?",
      "choices": [
        "Distance (impedance) relay",
        "Reverse power relay",
        "Buchholz relay",
        "Conservator"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Buchholz relay** (Choice C). A **Buchholz relay** is a gas- and oil-surge-actuated mechanical relay installed in the pipe between a transformer's main tank and conservator to alarm on slow incipient faults (gas bubbles) and trip on severe internal arcs (oil surge).",
      "calculatorTip": "Buchholz relay = oil-immersed transformer internal gas/surge watchdog (mounted between tank and conservator).",
      "trap": "Conservator (Choice D) is the oil expansion tank itself, not the protective relay."
    },
    {
      "id": "tgee-195",
      "number": 195,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Cooling",
      "sourceTag": "Anki · 260 EE Terms (#135)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the primary purpose of the corrugated sides on a distribution transformer tank?",
      "choices": [
        "Cooling",
        "Improve efficiency",
        "Improve regulation",
        "increase capacity"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Cooling** (Choice A). Corrugated steel walls (or radiator fins) on a distribution transformer tank dramatically increase the external surface area exposed to ambient air, improving natural convective **cooling**.",
      "calculatorTip": "Corrugations / fins = larger surface area $\\implies$ better heat dissipation (**cooling**).",
      "trap": "Tank wall shape has nothing to do with magnetic efficiency or voltage regulation."
    },
    {
      "id": "tgee-196",
      "number": 196,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Load Flow Buses",
      "sourceTag": "Anki · 260 EE Terms (#137)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "In a power-system load flow study, which type of bus has BOTH its voltage magnitude $|V|$ and phase angle $\\delta$ unknown?",
      "choices": [
        "Slack bus",
        "Generator (PV) bus",
        "Load (PQ) bus",
        "Reference bus"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Load (PQ) bus** (Choice C). At a **load (PQ) bus**, real power $P$ and reactive power $Q$ are specified, while voltage magnitude $|V|$ and phase angle $\\delta$ are the two **unknowns** solved by the load-flow algorithm.",
      "calculatorTip": "Known vs Unknown: Slack ($|V|,\\delta$ known), PV ($P,|V|$ known), **Load/PQ** ($P,Q$ known $\\implies |V|,\\delta$ UNKNOWN!).",
      "trap": "On a generator (PV) bus, $|V|$ is known and held constant by the exciter; on a slack bus, BOTH $|V|$ and $\\delta$ are known."
    },
    {
      "id": "tgee-197",
      "number": 197,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Battery Units",
      "sourceTag": "Anki · 260 EE Terms (#139)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "A car battery is rated at 80 ampere-hours (Ah). What physical quantity is measured in ampere-hours?",
      "choices": [
        "charge",
        "power",
        "current",
        "energy"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **charge** (Choice A). Since $1\\text{ A} = 1\\text{ C/s}$ and $1\\text{ h} = 3{,}600\\text{ s}$, multiplying current by time gives electric **charge**: $1\\text{ Ah} = 3{,}600\\text{ coulombs}$ ($Q = I\\cdot t$).",
      "calculatorTip": "Ampere-hour = Current $\\times$ Time = **Charge** ($Q = It$); Watt-hour = **Energy** ($E = VIt$).",
      "trap": "Many students mistakenly pick energy (Choice D)—you must multiply Ah by battery voltage $V$ to get energy (Wh)!"
    },
    {
      "id": "tgee-198",
      "number": 198,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Motor Maintenance",
      "sourceTag": "Anki · 260 EE Terms (#141)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which precision instrument is commonly used to check the degree of motor-to-load shaft misalignment?",
      "choices": [
        "Clamp- on Ammeter",
        "Dial indicator",
        "Megaohmmeter",
        "Voltmeter"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Dial indicator** (Choice B). A **dial indicator** (or laser alignment tool) measures tiny radial and axial runout (thousandths of a millimeter) across motor-to-load shaft couplings to detect misalignment.",
      "calculatorTip": "Mechanical shaft alignment = **Dial indicator**; electrical insulation = megger; current = clamp ammeter.",
      "trap": "Meggers, voltmeters, and clamp meters are purely electrical instruments and cannot measure mechanical shaft offset."
    },
    {
      "id": "tgee-199",
      "number": 199,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Generator Protection",
      "sourceTag": "Anki · 260 EE Terms (#144)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which protective relay is used to prevent a synchronized generator from motoring if prime-mover power fails?",
      "choices": [
        "series power relay",
        "reverse power relay",
        "forward power relay",
        "shunt power relay"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **reverse power relay** (Choice B). If a generator loses prime-mover input (e.g., steam valve closes), it draws power from the grid and runs as a synchronous motor—a **reverse power relay** (IEEE 32) detects this backward flow and trips the breaker to protect the turbine.",
      "calculatorTip": "Anti-motoring protection = **Reverse power relay (IEEE 32)**.",
      "trap": "Motoring mainly damages the steam turbine blades from windage overheating—reverse power relay prevents it."
    },
    {
      "id": "tgee-200",
      "number": 200,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Grounding Transformers",
      "sourceTag": "Anki · 260 EE Terms (#149)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which specialized transformer has the primary function of providing a neutral grounding source on an ungrounded three-phase system?",
      "choices": [
        "zig-zag transformer",
        "surge arrester",
        "sectionalizer",
        "tertiary transformer"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **zig-zag transformer** (Choice A). A **zig-zag transformer** has interconnected split windings that offer very high impedance to positive/negative sequence currents but very low impedance to zero-sequence currents, creating an artificial neutral ground source on ungrounded 3-wire delta systems.",
      "calculatorTip": "Create a neutral on a 3-wire delta system = **Zig-zag grounding transformer**.",
      "trap": "Surge arresters clamp overvoltages and sectionalizers isolate line faults—only a grounding (zig-zag or Y-$\\Delta$) transformer creates a ground reference."
    },
    {
      "id": "tgee-201",
      "number": 201,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "PEC Conduit Rules",
      "sourceTag": "Anki · 260 EE Terms (#151)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the maximum total number of quarter bends ($90^\\circ$ bends) permitted in a rigid metal conduit run between pull points?",
      "choices": [
        "4",
        "5",
        "2",
        "6"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **4** (Choice A). PEC limits the total bends in any conduit run (RMC, IMC, EMT, PVC) between pull points to not more than the equivalent of **4 quarter bends ($360^\\circ$)** so wire-pulling tension stays safe.",
      "calculatorTip": "Max conduit bends between pull boxes = **4 quarter bends = $360^\\circ$**.",
      "trap": "Exceeding $360^\\circ$ creates excessive friction that strips conductor insulation during pulling."
    },
    {
      "id": "tgee-202",
      "number": 202,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "IEEE Relay Code",
      "sourceTag": "Anki · 260 EE Terms (#153)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "ANSI/IEEE device function number 21 designates which type of protective relay?",
      "choices": [
        "Undervoltage relay",
        "Overvoltage relay",
        "Distance relay",
        "Directional power relay"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Distance relay** (Choice C). ANSI/IEEE device function number **21** designates a **distance (impedance/mho) relay**, which measures fault impedance along a transmission line to locate faults by zone.",
      "calculatorTip": "**21** = Distance relay; **27** = Undervoltage; **32** = Directional power; **50/51** = Overcurrent.",
      "trap": "Do not mix up 21 (distance) with 27 (undervoltage) or 32 (directional power)."
    },
    {
      "id": "tgee-203",
      "number": 203,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Power Factor",
      "sourceTag": "Anki · 260 EE Terms (#155)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "For a passive RL circuit, the power factor cannot be less than _______ or greater than _______.",
      "choices": [
        "1, 0",
        "0, −1",
        "0, 1",
        "−1, 0"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **0, 1** (Choice C). For a passive RL circuit, phase angle $\\theta$ lies between $0^\\circ$ (pure $R$) and $90^\\circ$ (pure $L$), so power factor $\\cos\\theta$ always lies between **$0$ and $1$**.",
      "calculatorTip": "Passive circuit PF $= \\cos\\theta \\in [0, 1]$ (never negative!).",
      "trap": "Choices B and D include $-1$, which would represent active power reversal (generating rather than consuming)."
    },
    {
      "id": "tgee-204",
      "number": 204,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Motor Monitoring",
      "sourceTag": "Anki · 260 EE Terms (#157)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which sensor is typically embedded inside large motor stator slots to measure winding temperature while the motor is running?",
      "choices": [
        "Resistance temperature detector",
        "Proximity probe",
        "Thermocouples",
        "Seismic probe"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Resistance temperature detector** (Choice A). Resistance Temperature Detectors (RTDs)—typically platinum Pt100 sensors embedded directly inside stator winding slots—continuously monitor motor winding temperature during operation.",
      "calculatorTip": "Embedded stator winding temp sensor = **RTD** (Resistance Temperature Detector); shaft vibration = proximity/seismic probe.",
      "trap": "Proximity and seismic probes (Choices B, D) measure mechanical shaft vibration, NOT winding temperature."
    },
    {
      "id": "tgee-205",
      "number": 205,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Special Transformers",
      "sourceTag": "Anki · 260 EE Terms (#167)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What type of transformer connection is used to convert 2-phase power to 3-phase power (or vice versa)?",
      "choices": [
        "open-delta",
        "wye-delta",
        "delta-wye",
        "scott-T"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **scott-T** (Choice D). A **Scott-T** transformer bank uses two specially tapped single-phase transformers (Main and Teaser, tapped at $86.6\\%$ and $50\\%$) to convert 3-phase power into 2-phase power (or vice versa).",
      "calculatorTip": "2-phase $\\leftrightarrow$ 3-phase conversion = **Scott-T** connection (teaser tap $= \\sqrt{3}/2 = 86.6\\%$).",
      "trap": "Open-delta (V-V) connects two transformers for reduced-capacity 3-phase-to-3-phase transformation (57.7% capacity), NOT 2-phase!"
    },
    {
      "id": "tgee-206",
      "number": 206,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Code & Standards",
      "twistType": "EPIRA Terminology",
      "sourceTag": "Anki · 260 EE Terms (#181)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What does WESM stand for under RA 9136 (EPIRA)?",
      "choices": [
        "Wholesale Electrical Spot Market",
        "Wholesale Electrical Supplying Market",
        "Wholesale Electricity Spot Market",
        "Wholesale Electricity Supply Market"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Wholesale Electricity Spot Market** (Choice C). Under RA 9136 (EPIRA), WESM stands for **Wholesale Electricity Spot Market**, the centralized marketplace where Philippine bulk electricity is traded.",
      "calculatorTip": "WESM = **Wholesale Electricity Spot Market** (operated by IEMOP).",
      "trap": "Watch the exact words: **Electricity** (not 'Electrical') and **Spot** (not 'Supply')."
    },
    {
      "id": "tgee-207",
      "number": 207,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Differential",
      "sourceTag": "Anki · 260 EE Terms (#183)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "To protect a delta-delta power transformer using differential protection (with $0^\\circ$ phase shift), how should the primary and secondary CTs be connected?",
      "choices": [
        "delta-delta",
        "delta-wye",
        "wye-delta",
        "wye-wye"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **wye-wye** (Choice D). A delta-delta power transformer introduces $0^\\circ$ phase shift between primary and secondary line currents, so its differential protection CTs are connected **wye-wye** (matching phase) or delta-delta—wye-wye is the standard textbook key here.",
      "calculatorTip": "Differential CT rule: Match the transformer shift! $\\Delta$-Y ($30^\\circ$ shift) needs Y-$\\Delta$ CTs; $\\Delta$-$\\Delta$ ($0^\\circ$ shift) uses **wye-wye** CTs!",
      "trap": "Never use delta-wye or wye-delta CTs on a $\\Delta$-$\\Delta$ transformer—that would **create** an unwanted $30^\\circ$ mismatch and false-trip the differential relay!"
    },
    {
      "id": "tgee-208",
      "number": 208,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Distribution Systems",
      "sourceTag": "Anki · 260 EE Terms (#184)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "Which of the following electrical distribution topologies provides the greatest service reliability?",
      "choices": [
        "radial system",
        "ring system",
        "DC three wire system",
        "open loop system"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **ring system** (Choice B). A **ring (loop) distribution system** feeds every load point from two independent directions around a closed loop, so a single line fault can be isolated without interrupting service to the remaining loads—giving much higher reliability than a radial system.",
      "calculatorTip": "Reliability order: **Ring/Network** $>$ Radial (radial has only one feed path—any fault blacks out downstream loads!).",
      "trap": "Radial systems (Choice A) are the cheapest and simplest, NOT the most reliable."
    },
    {
      "id": "tgee-209",
      "number": 209,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transmission Compensation",
      "sourceTag": "Anki · 260 EE Terms (#194)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "What is the main purpose of installing series capacitors on a long high-voltage transmission line?",
      "choices": [
        "improve the line voltage",
        "compensate for line inductive reactance",
        "compensate for line capacitive reactance",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **compensate for line inductive reactance** (Choice B). Series capacitors are inserted directly in series with long transmission lines to cancel part of the line's series **inductive reactance** ($X_{net} = X_L - X_C$), boosting steady-state stability and power transfer limit.",
      "calculatorTip": "Series capacitor = cancels line **$X_L$** (raises $P_{max} = V_S V_R / X_{net}$); Shunt capacitor = improves load PF / voltage.",
      "trap": "Transmission lines are inherently inductive (not capacitive), so series capacitors cancel **inductive** reactance."
    },
    {
      "id": "tgee-210",
      "number": 210,
      "subtopic": "260 EE High-Yield Terms",
      "category": "Concept & Terms",
      "twistType": "Transformer Protection",
      "sourceTag": "Anki · 260 EE Terms (#198)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "260 EE High-Yield Terms"
      ],
      "prompt": "A Buchholz relay CANNOT be used to protect which of the following?",
      "choices": [
        "10 MVA transformer",
        "oil cooled transformer",
        "air cooled transformer",
        "50 MVA transformer"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **air cooled transformer** (Choice C). Because a Buchholz relay relies on oil displacement and gas bubbles rising from decomposing transformer oil, it CANNOT be used on **air-cooled (dry-type)** transformers.",
      "calculatorTip": "Buchholz relay requires **oil + conservator** $\\implies$ impossible on dry/air-cooled transformers!",
      "trap": "10 MVA and 50 MVA substation transformers are oil-immersed and routinely equipped with Buchholz relays."
    },
    {
      "id": "tgee-211",
      "number": 211,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Appliance Types",
      "sourceTag": "Anki · PEC & PDC (#001)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Under PEC definitions, what is an appliance that is fastened or otherwise secured at a specific location?",
      "choices": [
        "permanent appliance",
        "stationary appliance",
        "portable appliance",
        "fixed appliance"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **fixed appliance** (Choice D). Under PEC Article 1.0, a **fixed appliance** is fastened or otherwise permanently secured in place at a specific location (such as a built-in water heater or wall-mounted unit).",
      "calculatorTip": "Appliance trio: **Fixed** (fastened in place), **Stationary** (heavy, not easily moved), **Portable** (easily carried).",
      "trap": "Stationary appliances (Choice B) sit in one spot due to weight (like a refrigerator) without being bolted/fastened permanently."
    },
    {
      "id": "tgee-212",
      "number": 212,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Insulation Resistance",
      "sourceTag": "Anki · PEC & PDC (#002)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "What is the minimum insulation resistance required for circuits rated from 201 to 400 A?",
      "choices": [
        "25,000 ohms",
        "50,000 ohms",
        "100,000 ohms",
        "12,500 ohms"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **25,000 ohms** (Choice A). PEC Table 1.10.1.7 sets the minimum insulation resistance for circuits rated $201\\text{ to }400\\text{ A}$ at **$25{,}000\\,\\Omega$** (and halves as ampacity doubles: $50\\text{k}\\,\\Omega$ for 101–200 A, $100\\text{k}\\,\\Omega$ for 51–100 A).",
      "calculatorTip": "PEC Min Insulation Resistance ladder: 51–100 A = $100\\text{k}\\,\\Omega$; 101–200 A = $50\\text{k}\\,\\Omega$; **201–400 A = $25\\text{k}\\,\\Omega$**!",
      "trap": "Higher-ampacity circuits have larger parallel surface areas, so their allowable minimum insulation resistance steps **down**."
    },
    {
      "id": "tgee-213",
      "number": 213,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "Lightning Protection",
      "sourceTag": "Anki · PEC & PDC (#003)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "What device is capable of intercepting a lightning discharge in preference to vulnerable parts of a protected structure?",
      "choices": [
        "air terminal",
        "lightning trap",
        "ground mat",
        "ground terminal"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **air terminal** (Choice A). An **air terminal** (lightning rod) is the elevated metallic strike receptor designed to intercept lightning discharges in preference to vulnerable building roofs and equipment.",
      "calculatorTip": "Lightning system: **Air terminal** (top rod) $\\to$ Down conductor $\\to$ Grounding electrode.",
      "trap": "Ground mats and ground terminals sit buried in earth to dissipate charge—the rooftop interceptor is the **air terminal**."
    },
    {
      "id": "tgee-214",
      "number": 214,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Luminaires",
      "sourceTag": "Anki · PEC & PDC (#004)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Light fixtures suspended from ceiling chains must be wired so that the:",
      "choices": [
        "chain is grounded",
        "wires help support the fixture",
        "wires will not touch the chains",
        "wires do not support the fixture"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **wires do not support the fixture** (Choice D). Chain-suspended luminaires must be wired so the **wires do NOT support the weight of the fixture**—all mechanical tension must be borne by the chain, with slack left in the conductors.",
      "calculatorTip": "Rule of thumb: Conductors carry current ONLY; **chains/hangers** carry mechanical weight!",
      "trap": "Choice B directly violates PEC safety rules—letting copper wires carry fixture weight strains splices and insulation."
    },
    {
      "id": "tgee-215",
      "number": 215,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "Philippine EE Law",
      "sourceTag": "Anki · PEC & PDC (#005)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Which of the following Republic Act number refers to the new Electrical Engineering Law?",
      "choices": [
        "RA 7920",
        "RA 8450",
        "RA 8710",
        "RA 1840"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **RA 7920** (Choice A). Republic Act No. 7920 (approved February 24, 1995) is the **New Electrical Engineering Law**, repealing the old RA 184.",
      "calculatorTip": "**RA 7920** = New EE Law (1995); RA 184 = Old EE Law (1947).",
      "trap": "RA 8450, 8710, and 1840 are distractor numbers—memorize **7920** cold!"
    },
    {
      "id": "tgee-216",
      "number": 216,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Cable Trays",
      "sourceTag": "Anki · PEC & PDC (#006)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Cable tray shall not be used in which of the following applications?",
      "choices": [
        "hoistways",
        "dry locations",
        "industrial establishments",
        "all of these"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **hoistways** (Choice A). PEC Article 3.92 explicitly prohibits installing cable trays in **hoistways** (elevator shafts) or where subject to severe physical damage.",
      "calculatorTip": "Cable trays = great for industrial plants & dry locations; **FORBIDDEN in hoistways**!",
      "trap": "Industrial establishments (Choice C) are actually the #1 primary home for cable trays!"
    },
    {
      "id": "tgee-217",
      "number": 217,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Lampholders",
      "sourceTag": "Anki · PEC & PDC (#007)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Under the PEC, a heavy-duty lampholder shall have a rating of not less than how many watts?",
      "choices": [
        "450 W",
        "500 W",
        "600 W",
        "660 W"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **660 W** (Choice D). Under PEC Article 2.10, a heavy-duty lampholder must be rated not less than **$660\\text{ W}$** if of the admedium type (or $750\\text{ W}$ for other types)—$660\\text{ W}$ is the classic minimum threshold.",
      "calculatorTip": "Heavy-duty lampholder minimum rating = **$660\\text{ W}$** (used on 30 A, 40 A, and 50 A lighting circuits).",
      "trap": "Do not round $660\\text{ W}$ down to $600\\text{ W}$ (Choice C) or $500\\text{ W}$ (Choice B)!"
    },
    {
      "id": "tgee-218",
      "number": 218,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Open Wiring",
      "sourceTag": "Anki · PEC & PDC (#009)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Conductors used in open wiring method within ______ from the floor shall be considered exposed to physical damage.",
      "choices": [
        "3,000 mm",
        "2,500 mm",
        "2,000 mm",
        "1,800 mm"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **2,000 mm** (Choice C). **Historical source answer:** earlier PEC editions specified **$2{,}000\\text{ mm}$** from the floor for open wiring on insulators to be considered exposed to physical damage. **Current PEC 2017 guidance (Section 3.98.2.21):** converts 7 ft to **$2{,}100\\text{ mm}$** (2,000 mm remains the closest intended option among the given choices).",
      "calculatorTip": "Open wiring physical-damage zone = within **$2{,}000\\text{ mm}$** of the floor.",
      "trap": "Keep $2{,}000\\text{ mm}$ (open wiring) distinct from $1{,}800\\text{ mm}$ (MC cable support spacing)."
    },
    {
      "id": "tgee-219",
      "number": 219,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Conductors",
      "sourceTag": "Anki · PEC & PDC (#010)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Conductors normally used to carry current shall be made of ______ unless otherwise provided in the PEC.",
      "choices": [
        "aluminum",
        "copper",
        "steel",
        "silver"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **copper** (Choice B). PEC Article 1.10 states that conductors normally used to carry current shall be of **copper** unless otherwise explicitly specified (in which case sizes are adjusted for aluminum or copper-clad aluminum).",
      "calculatorTip": "PEC default conductor metal = **Copper** (all unmarked sizes assume copper!).",
      "trap": "Aluminum (Choice A) is permitted when specified and properly sized, but copper is the Code's default baseline."
    },
    {
      "id": "tgee-220",
      "number": 220,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Conduits",
      "sourceTag": "Anki · PEC & PDC (#011)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "What is the maximum electrical trade size of Intermediate Metal Conduit (IMC) under the PEC?",
      "choices": [
        "150 mm",
        "125 mm",
        "200 mm",
        "100 mm"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **100 mm** (Choice D). PEC Article 3.42 sets the electrical trade size range of Intermediate Metal Conduit (IMC) from $15\\text{ mm}$ (1/2 in) up to a maximum of **$100\\text{ mm}$** (4 in).",
      "calculatorTip": "Max conduit sizes: EMT & **IMC = $100\\text{ mm}$** (4 in); RMC & PVC = $150\\text{ mm}$ (6 in).",
      "trap": "Choice A ($150\\text{ mm}$) is the maximum size for **Rigid** Metal Conduit (RMC) and PVC—IMC stops at **$100\\text{ mm}$**!"
    },
    {
      "id": "tgee-221",
      "number": 221,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Scope",
      "sourceTag": "Anki · PEC & PDC (#012)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "The Philippine Electrical Code (PEC) is intended for what type of application by government bodies exercising legal jurisdiction over electrical installations?",
      "choices": [
        "advisory",
        "mandatory",
        "optional",
        "professional"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **mandatory** (Choice B). PEC Section 1.1.1.4 states that the Code is intended to be suitable for **mandatory** application by governmental bodies exercising legal jurisdiction over electrical installations.",
      "calculatorTip": "PEC legal status = **Mandatory** for enforcing authorities; Advisory ONLY for insurance inspectors!",
      "trap": "Advisory (Choice A) applies to insurance underwriters—government building officials enforce PEC as **mandatory** law."
    },
    {
      "id": "tgee-222",
      "number": 222,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Flat Conductor Cable",
      "sourceTag": "Anki · PEC & PDC (#013)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Individual branch circuits using Type FCC (Flat Conductor Cable) shall have ratings not exceeding how many amperes?",
      "choices": [
        "20 A",
        "30 A",
        "15 A",
        "40 A"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **30 A** (Choice B). Under PEC Article 3.24, Type FCC (Flat Conductor Cable) individual branch circuits are rated up to **$30\\text{ A}$** maximum (while general-purpose appliance/receptacle FCC circuits are capped at $20\\text{ A}$).",
      "calculatorTip": "Type FCC limits: General branch = $20\\text{ A}$; **Individual branch = $30\\text{ A}$**.",
      "trap": "Choice A ($20\\text{ A}$) is for general-purpose FCC circuits—watch for the word **individual**!"
    },
    {
      "id": "tgee-223",
      "number": 223,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Nonmetallic Extensions",
      "sourceTag": "Anki · PEC & PDC (#015)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Aerial cable under nonmetallic extensions shall have a clearance of not less than how many millimeters from steel structural members or other conductive materials?",
      "choices": [
        "60 mm",
        "30 mm",
        "50 mm",
        "40 mm"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **50 mm** (Choice C). Under PEC Article 3.82, aerial cable used in nonmetallic extensions must maintain a minimum clearance of **$50\\text{ mm}$** (2 inches) from steel structural members or other conductive materials.",
      "calculatorTip": "Aerial nonmetallic extension clearance from steel = **$50\\text{ mm}$**.",
      "trap": "Remember $50\\text{ mm}$ (2 in) appears both here and for concrete-encased grounding electrode cover."
    },
    {
      "id": "tgee-224",
      "number": 224,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Permits",
      "sourceTag": "Anki · PEC & PDC (#016)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "For land-based electrical installations under the scope of the Philippine Electrical Code, where should an electrical permit be filed?",
      "choices": [
        "Department of Energy",
        "Office of the City Treasurer",
        "Office of the Mayor",
        "Local Building Office"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Local Building Office** (Choice D). For land-based electrical installations under the PEC, electrical permits are filed with the **Local Building Official / Local Building Office** having jurisdiction over the project site.",
      "calculatorTip": "Land-based permit $\\to$ **Local Building Office (OBO)**; Watercraft permit $\\to$ MARINA.",
      "trap": "The DOE regulates national energy policy, not local building wiring permits."
    },
    {
      "id": "tgee-225",
      "number": 225,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Auxiliary Gutters",
      "sourceTag": "Anki · PEC & PDC (#018)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "In an auxiliary gutter, how much is the minimum clearance required between bare current carrying metal parts and any metal surface of the gutter?",
      "choices": [
        "26 mm",
        "24 mm",
        "13 mm",
        "12 mm"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **26 mm** (Choice A). PEC Article 3.66 requires a minimum air clearance of **$26\\text{ mm}$** (1 inch) between bare current-carrying metal parts (such as busbars) and any metal surface of an auxiliary gutter.",
      "calculatorTip": "Auxiliary gutter bare-live-to-metal clearance = **$26\\text{ mm}$** (~1 inch).",
      "trap": "Do not confuse $26\\text{ mm}$ (1 in to metal gutter wall) with $13\\text{ mm}$ (1/2 in in smaller boxes)."
    },
    {
      "id": "tgee-226",
      "number": 226,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Heating Cables",
      "sourceTag": "Anki · PEC & PDC (#019)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Heating elements of cables shall be separated at least by how much from the edge of outlet boxes and junction boxes?",
      "choices": [
        "200 mm",
        "100 mm",
        "150 mm",
        "300 mm"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **200 mm** (Choice A). PEC Article 4.24 requires embedded space-heating cables to be kept at least **$200\\text{ mm}$** (8 inches) away from the edges of outlet boxes and junction boxes used for surface-mounted luminaires.",
      "calculatorTip": "Heating cable separation from outlet/junction boxes = **$200\\text{ mm}$** (8 in).",
      "trap": "Keeping $200\\text{ mm}$ clearance prevents fixture heat and cable heat from compounding and baking wire insulation."
    },
    {
      "id": "tgee-227",
      "number": 227,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Auxiliary Gutters",
      "sourceTag": "Anki · PEC & PDC (#020)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Auxiliary gutters shall not contain more than ______ current carrying conductors at any cross section.",
      "choices": [
        "36",
        "32",
        "30",
        "24"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **30** (Choice C). PEC Article 3.66 limits an auxiliary gutter to a maximum of **$30$** current-carrying conductors at any cross section (and $20\\%$ max cross-sectional fill) before ampacity derating applies.",
      "calculatorTip": "Auxiliary gutter twin limits: **30** current-carrying conductors max AND **20%** area fill max!",
      "trap": "Signal and motor-control wires do not count toward the 30-conductor limit, only power current-carrying conductors."
    },
    {
      "id": "tgee-228",
      "number": 228,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Overcurrent Rules",
      "sourceTag": "Anki · PEC & PDC (#021)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "As a rule, no overcurrent device shall be connected in series with any conductor that is ______.",
      "choices": [
        "stranded",
        "current carrying",
        "closed",
        "intentionally grounded"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **intentionally grounded** (Choice D). PEC Article 2.40 forbids placing an overcurrent device (fuse or single-pole breaker) in series with an **intentionally grounded** (neutral) conductor—except where the device simultaneously opens all ungrounded conductors.",
      "calculatorTip": "NEVER fuse the neutral (**intentionally grounded** conductor)—an open neutral leaves equipment live at full voltage with no return path!",
      "trap": "Overcurrent devices belong strictly on the ungrounded (hot) current-carrying phase conductors."
    },
    {
      "id": "tgee-229",
      "number": 229,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Cable Types",
      "sourceTag": "Anki · PEC & PDC (#022)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Which of the following wire is applicable for underground service entrance conductors?",
      "choices": [
        "type THWN",
        "type UF",
        "type MI",
        "type USE"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **type USE** (Choice D). **Type USE** literally stands for **Underground Service-Entrance** cable, specifically rated for direct burial as underground service-entrance conductors.",
      "calculatorTip": "**USE** = **U**nderground **S**ervice-**E**ntrance; UF = Underground Feeder (branch/feeder, not service entrance).",
      "trap": "Type UF (Choice B) is for underground **feeders and branch circuits**, while **Type USE** is specifically for **service entrance**!"
    },
    {
      "id": "tgee-230",
      "number": 230,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "Lightning Protection",
      "sourceTag": "Anki · PEC & PDC (#023)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "For the purpose of lightning protection, a high rise building is a building with a height over how much?",
      "choices": [
        "23 m",
        "50 m",
        "20 m",
        "15 m"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **23 m** (Choice A). Under PEC / NFPA 780 lightning protection standards, a high-rise (Class II) structure is defined as a building exceeding **$23\\text{ m}$** ($75\\text{ ft}$) in height.",
      "calculatorTip": "Lightning protection Class I $\\le 23\\text{ m}$ ($75\\text{ ft}$); **Class II (high-rise) $> 23\\text{ m}$**!",
      "trap": "Remember $75\\text{ ft} \\times 0.3048 = 22.86\\text{ m} \\approx 23\\text{ m}$!"
    },
    {
      "id": "tgee-231",
      "number": 231,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Conductor Letters",
      "sourceTag": "Anki · PEC & PDC (#024)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Which PEC conductor type letter has the exact trade name 'Moisture-resistant thermoplastic'?",
      "choices": [
        "TW",
        "THW",
        "THWN",
        "all of these"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **TW** (Choice A). In PEC Table 3.10.1.4, **TW** stands for **Thermoplastic, Moisture-resistant** ($60\\,^\\circ\\text{C}$), whereas THW adds Heat-resistant ($75\\,^\\circ\\text{C}$) and THWN adds Nylon jacket.",
      "calculatorTip": "Letter code: **T** = Thermoplastic, **W** = Moisture-resistant (Wet), **H** = Heat-resistant, **N** = Nylon.",
      "trap": "Do not pick 'All of these' (Choice D)—only **TW** has the exact trade name 'Moisture-resistant thermoplastic' (without Heat-resistant)."
    },
    {
      "id": "tgee-232",
      "number": 232,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Hazardous Locations",
      "sourceTag": "Anki · PEC & PDC (#026)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "How does the PEC classify hazardous locations where combustible dust is NOT normally present in the air in ignitable quantities during normal operation?",
      "choices": [
        "class II, division 1",
        "class II, division 2",
        "class III, division 1",
        "class III, division 2"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **class II, division 2** (Choice B). Class II covers **combustible dust**; **Division 2** means the dust is NOT normally suspended in ignitable quantities during normal operation (only under abnormal malfunction).",
      "calculatorTip": "Hazardous Classes: **I** = Gas/Vapor, **II** = Combustible Dust, **III** = Fibers/Flyings. **Div 1** = Normally present; **Div 2** = Abnormal only!",
      "trap": "Class II Div 1 (Choice A) is where explosive dust **is** normally present in air; watch the word **NOT normally**!"
    },
    {
      "id": "tgee-233",
      "number": 233,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Hazardous Locations",
      "sourceTag": "Anki · PEC & PDC (#027)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "In hazardous locations, underground rigid nonmetallic conduit is permitted provided it is buried not less than how many millimeters below grade?",
      "choices": [
        "400 mm",
        "600 mm",
        "1,000 mm",
        "500 mm"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **600 mm** (Choice B). Under PEC Article 5.01, rigid nonmetallic conduit (PVC) used underground in hazardous locations must be buried with not less than **$600\\text{ mm}$** (24 inches) of earth cover and transition to threaded metal conduit before emerging.",
      "calculatorTip": "Hazardous-area buried PVC min cover = **$600\\text{ mm}$** ($24\\text{ in}$).",
      "trap": "Do not confuse $600\\text{ mm}$ cover with $400\\text{ mm}$ or $1{,}000\\text{ mm}$."
    },
    {
      "id": "tgee-234",
      "number": 234,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Service Entrance",
      "sourceTag": "Anki · PEC & PDC (#028)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Service entrance cables shall be supported by straps or other approved methods within ______ of every service head.",
      "choices": [
        "300 mm",
        "500 mm",
        "600 mm",
        "400 mm"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **300 mm** (Choice A). PEC Article 2.30 requires service-entrance (SE) cables to be secured by straps or approved supports within **$300\\text{ mm}$** (12 inches) of every service head, gooseneck, or enclosure connection (and every $750\\text{ mm}$ along the run).",
      "calculatorTip": "SE cable strap distance from service head = **$300\\text{ mm}$** ($12\\text{ in}$).",
      "trap": "Remember $300\\text{ mm}$ (1 ft) is the universal PEC 'close-to-box/head' strap distance for NM, MC, and SE cables!"
    },
    {
      "id": "tgee-235",
      "number": 235,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Hazardous Locations",
      "sourceTag": "Anki · PEC & PDC (#029)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Hazardous locations in which easily ignitable fibers or material producing combustible flyings are handled manufactured or used.",
      "choices": [
        "class III, division 1",
        "class III, division 2",
        "class I, Division 1",
        "class I, division 2"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **class III, division 1** (Choice A). Class III covers **easily ignitable fibers and flyings** (textile mills, woodworking, cotton gins); **Division 1** is where they are actively handled, manufactured, or used (Division 2 is storage/handling only).",
      "calculatorTip": "Class III = Fibers/Flyings: **Div 1** = Manufactured/Used; Div 2 = Stored only.",
      "trap": "Class I (Choices C, D) is for flammable gases and vapors, not solid fibers."
    },
    {
      "id": "tgee-236",
      "number": 236,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Cable Support",
      "sourceTag": "Anki · PEC & PDC (#030)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Type MC cable shall be supported and secured at intervals NOT exceeding ______.",
      "choices": [
        "2,000 mm",
        "1,800 mm",
        "1,500 mm",
        "2,500 mm"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1,800 mm** (Choice B). PEC Article 3.30 requires Type MC (Metal-Clad) cable to be supported and secured at intervals not exceeding **$1{,}800\\text{ mm}$** (6 feet).",
      "calculatorTip": "Type MC cable max support interval = **$1{,}800\\text{ mm}$** ($6\\text{ ft}$); Type NM = $1{,}300\\text{ mm}$ ($4.5\\text{ ft}$).",
      "trap": "Do not confuse MC ($1{,}800\\text{ mm}$) with EMT/RMC ($3{,}000\\text{ mm}$)."
    },
    {
      "id": "tgee-237",
      "number": 237,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Dwelling Loads",
      "sourceTag": "Anki · PEC & PDC (#031)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Under the PEC, what is the minimum computed load for each 2-wire dwelling laundry branch circuit?",
      "choices": [
        "1,800 VA",
        "1,500 VA",
        "2,000 VA",
        "1,200 VA"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1,500 VA** (Choice B). PEC Article 2.20 requires each 20 A, 2-wire dwelling **laundry branch circuit** (and each small-appliance kitchen circuit) to be computed at a minimum load of **$1{,}500\\text{ VA}$**.",
      "calculatorTip": "Dwelling feeder rule: Small-appliance circuits + Laundry circuit = **$1{,}500\\text{ VA}$** each!",
      "trap": "Choice D ($1{,}200\\text{ VA}$) is the minimum for **sign/outline lighting**, NOT dwelling laundry circuits!"
    },
    {
      "id": "tgee-238",
      "number": 238,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Definitions",
      "sourceTag": "Anki · PEC & PDC (#034)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "A point in a wiring system at which current is taken to be used in some equipment.",
      "choices": [
        "grounded",
        "conductor",
        "service entrance",
        "outlet"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **outlet** (Choice D). PEC Article 1.0 defines an **outlet** as a point on the wiring system at which current is taken to supply utilization equipment (including lighting outlets and receptacle outlets).",
      "calculatorTip": "Wiring tap point for utilization equipment = **Outlet** (a receptacle is just the physical plug socket installed at an outlet!).",
      "trap": "A service entrance supplies the whole building; an **outlet** is any end point where equipment draws current."
    },
    {
      "id": "tgee-239",
      "number": 239,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Overhead Spans",
      "sourceTag": "Anki · PEC & PDC (#036)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Live vegetation or trees ______ used for support of overhead conductor spans.",
      "choices": [
        "shall be",
        "should be",
        "shall not be",
        "should not be"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **shall not be** (Choice C). PEC Article 2.25 strictly states that live vegetation such as trees **shall not be** used for the support of overhead conductor spans (wind sway and branch breakage pose severe shock and fire hazards).",
      "calculatorTip": "PEC safety rule: Live trees **shall NOT** support overhead spans ('shall not' = mandatory prohibition!).",
      "trap": "Watch 'shall not' (mandatory prohibition, Choice C) vs. 'should not' (merely advisory, Choice D)—PEC uses **shall not**!"
    },
    {
      "id": "tgee-240",
      "number": 240,
      "subtopic": "PEC & PDC Rules",
      "category": "Code & Standards",
      "twistType": "PEC Metric Wire Sizes",
      "sourceTag": "Anki · PEC & PDC (#097)",
      "path": [
        "EE Professional Subjects",
        "Telegram Terms & Anki Bank",
        "PEC & PDC Rules"
      ],
      "prompt": "Under the metric standard in the Philippine Electrical Code (PEC), what cross-sectional area corresponds to the former #14 AWG wire?",
      "choices": [
        "$5.5\\text{ mm}^2$",
        "$1.6\\text{ mm}^2$",
        "$3.5\\text{ mm}^2$",
        "$2.0\\text{ mm}^2$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $2.0\\text{ mm}^2$ (Choice D). Under the Philippine metric conductor table in PEC, former **#14 AWG** (minimum general branch-circuit wire) corresponds to **$2.0\\text{ mm}^2$** (1.6 mm diameter); #12 AWG is $3.5\\text{ mm}^2$, and #10 AWG is $5.5\\text{ mm}^2$.",
      "calculatorTip": "PEC metric wire ladder: **#14 = $2.0\\text{ mm}^2$**, #12 = $3.5\\text{ mm}^2$, #10 = $5.5\\text{ mm}^2$, #8 = $8.0\\text{ mm}^2$!",
      "trap": "Choice B ($1.6\\text{ mm}^2$) confuses wire **diameter** ($1.6\\text{ mm}$) with cross-sectional **area** ($2.0\\text{ mm}^2$)!"
    }
  ]
});
