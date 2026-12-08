window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_ee06_07_machines",
  "title": "Top-1 Drill: EE 06–07 — DC Machines, Transformers & AC Machinery",
  "shortTitle": "EE 06–07: Machines & Transformers",
  "subject": "EE Professional Subjects",
  "codes": {
    "DC Machines, Transformers & AC Machinery": "EE 06–07"
  },
  "weekTag": "Top-1 EE Professional Mastery",
  "recommendedMinutes": 55,
  "description": "30 Python-verified REE board-exam items covering DC generators & motors, build-up & runaway traps, transformers (EMF, OC/SC, VR, max & all-day efficiency, autotransformers, Open-Delta/Scott), 3-phase induction motors (slip, rotor power flow, torque, starting), alternators (pitch/distribution factors, VR, power-angle, governor droop), and synchronous motors (V-curves, PF correction, damper windings).",
  "questions": [
    {
      "id": "ee67-01",
      "number": 1,
      "subtopic": "DC Generators",
      "category": "Computation",
      "twistType": "Duplex Lap Winding Trap",
      "sourceTag": "Excel EE 06 — DC Machineries",
      "prompt": "Calculate the generated EMF of a $4$-pole, **duplex lap-wound** DC generator having $720$ active armature conductors, a magnetic flux of $0.03\\text{ Wb}$ per pole, and driven at $1{,}200\\text{ rpm}$.",
      "choices": [
        "$108.0\\text{ V}$",
        "$432.0\\text{ V}$",
        "$216.0\\text{ V}$",
        "$864.0\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "For a **duplex ($m = 2$) lap** winding, parallel armature paths are $a = m P = 2 \\times 4 = 8$. Plug into the DC generator EMF formula: $$E_g = \\frac{P \\Phi Z N}{60 a} = \\frac{4(0.03)(720)(1{,}200)}{60(8)} = \\frac{103{,}680}{480} = 216.0\\text{ V}$$",
      "calculatorTip": "Press `(4 × 0.03 × 720 × 1200) ÷ (60 × 8) = 216`.",
      "trap": "Choice B ($432\\text{ V}$) misses the word **duplex** and uses simplex lap ($a = 4$); Choice D ($864\\text{ V}$) uses simplex wave ($a = 2$)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Generators"
      ]
    },
    {
      "id": "ee67-02",
      "number": 2,
      "subtopic": "DC Generators",
      "category": "Computation",
      "twistType": "Short-Shunt Field Voltage",
      "sourceTag": "Excel EE 06 — DC Generators",
      "prompt": "A **short-shunt** compound DC generator delivers $80\\text{ A}$ at $250\\text{ V}$ terminal voltage. If $R_{se} = 0.05\\,\\Omega$, $R_f = 127\\,\\Omega$, $R_a = 0.10\\,\\Omega$, and total brush drop is $2\\text{ V}$, calculate the generated EMF $E_g$.",
      "choices": [
        "$260.2\\text{ V}$",
        "$264.2\\text{ V}$",
        "$262.2\\text{ V}$",
        "$258.2\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "In a **short-shunt** generator, the shunt field sits directly across the armature (behind the series field!), so its voltage is: $$V_f = V_t + I_L R_{se} = 250 + 80(0.05) = 254.0\\text{ V}$$ Shunt field current is $I_f = 254 / 127 = 2.0\\text{ A}$, giving armature current $I_a = I_L + I_f = 80 + 2 = 82.0\\text{ A}$. Therefore: $$E_g = V_f + I_a R_a + V_b = 254 + 82(0.10) + 2 = 264.2\\text{ V}$$",
      "calculatorTip": "Step sequentially from the load inward: `250 + 80×0.05 = 254`, `254÷127 = 2`, `254 + 82×0.10 + 2 = 264.2`.",
      "trap": "Choice C ($262.2\\text{ V}$) forgets the $2\\text{ V}$ brush drop; Choice A ($260.2\\text{ V}$) forgets the $I_L R_{se}$ series-field drop!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Generators"
      ]
    },
    {
      "id": "ee67-03",
      "number": 3,
      "subtopic": "DC Generators",
      "category": "Computation",
      "twistType": "Max Efficiency Condition",
      "sourceTag": "Excel EE 06 — DC Generators",
      "prompt": "A $240\\text{ V}$ DC generator has constant losses (core + rotational + shunt field) totaling $1{,}600\\text{ W}$ and armature resistance $R_a = 0.16\\,\\Omega$. Neglecting the small difference between $I_L$ and $I_a$, at what current does **maximum efficiency** occur and what is $\\eta_{\\max}$?",
      "choices": [
        "$I_a = 100\\text{ A},\\; \\eta_{\\max} = 88.24\\%$",
        "$I_a = 100\\text{ A},\\; \\eta_{\\max} = 93.75\\%$",
        "$I_a = 200\\text{ A},\\; \\eta_{\\max} = 88.24\\%$",
        "$I_a = 50\\text{ A},\\; \\eta_{\\max} = 90.57\\%$"
      ],
      "answerIndex": 0,
      "solution": "Maximum efficiency occurs when variable armature copper loss equals constant loss ($I_a^2 R_a = P_{\\text{const}}$): $$I_a = \\sqrt{\\frac{P_{\\text{const}}}{R_a}} = \\sqrt{\\frac{1{,}600}{0.16}} = \\sqrt{10{,}000} = 100\\text{ A}$$ At $100\\text{ A}$, $P_{\\text{out}} = 240(100) = 24{,}000\\text{ W}$ and total losses $= 1{,}600 + 1{,}600 = 3{,}200\\text{ W}$: $$\\eta_{\\max} = \\frac{24{,}000}{24{,}000 + 3{,}200} \\times 100\\% = 88.24\\%$$",
      "calculatorTip": "At max efficiency, total losses ALWAYS equal $2 \\times P_{\\text{const}}$! Type `24000 ÷ (24000 + 3200) = 0.8824`.",
      "trap": "Choice B ($93.75\\%$) only includes ONE $1{,}600\\text{ W}$ loss in the denominator and forgets that copper loss ALSO equals $1{,}600\\text{ W}$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Generators"
      ]
    },
    {
      "id": "ee67-04",
      "number": 4,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Negative-Condition Board Trap",
      "sourceTag": "Excel EE 06 — DC Machinery 1",
      "prompt": "If a self-excited DC shunt generator **fails to build up voltage** at rated speed, which of the following is **NOT** a probable cause?",
      "choices": [
        "Loss of residual magnetism in the field poles",
        "Shunt field circuit resistance exceeding critical field resistance",
        "Reversed shunt field connections relative to armature rotation",
        "Shunt field resistance being much lower than critical field resistance"
      ],
      "answerIndex": 3,
      "solution": "Build-up requires (1) residual magnetism, (2) field current aiding residual flux (correct polarity/rotation), (3) speed above critical speed, and (4) shunt field resistance **BELOW** critical resistance ($R_f < R_{\\text{crit}}$). Having $R_f$ **lower** than critical resistance actually produces a stronger field current and **helps** build-up cleanly—it will NOT stop build-up!",
      "calculatorTip": "Check the open-circuit saturation curve (OCC): the field resistance line $V = I_f R_f$ must lie **below** the air-gap line ($R_f < R_{\\text{crit}}$) to intersect at rated voltage.",
      "trap": "Choices A, B, and C are the three textbook causes of build-up failure—read carefully for the word **NOT**!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Generators"
      ]
    },
    {
      "id": "ee67-05",
      "number": 5,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Armature Reaction & Interpole Polarity",
      "sourceTag": "Excel EE 06 — DC Generators",
      "prompt": "How are **interpoles (commutating poles)** connected in a DC machine, and what polarity must an interpole have moving in the direction of rotation?",
      "choices": [
        "In parallel with the armature; same polarity as the preceding main pole in a generator.",
        "In series with the shunt field; opposite polarity to the next main pole in both generators and motors.",
        "In series with the armature; same polarity as the next main pole ahead in a generator (and previous main pole in a motor).",
        "In series with the armature; always South polarity regardless of rotation direction."
      ],
      "answerIndex": 2,
      "solution": "Because armature reaction and commutation sparking grow directly with armature current $I_a$, interpoles are wired **in series with the armature** so their cancelling flux tracks $I_a$ automatically. Moving in the direction of rotation, an interpole matches the **NEXT main pole ahead** in a **generator** and the **PREVIOUS main pole behind** in a **motor**!",
      "calculatorTip": "Memory hook: **G–N** (**G**enerator = **N**ext pole ahead); **M–P** (**M**otor = **P**revious pole behind).",
      "trap": "Choice A confuses motor and generator polarity AND wrongly wires interpoles in parallel—they MUST carry full armature current $I_a$ in series!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Generators"
      ]
    },
    {
      "id": "ee67-06",
      "number": 6,
      "subtopic": "DC Motors",
      "category": "Computation",
      "twistType": "Shunt Motor Current Split & Torque",
      "sourceTag": "Excel EE 06 — DC Motors",
      "prompt": "A $240\\text{ V}$ DC shunt motor draws a total line current of $52\\text{ A}$ while spinning at $1{,}200\\text{ rpm}$. Given $R_f = 120\\,\\Omega$ and $R_a = 0.20\\,\\Omega$, calculate the back EMF $E_b$ and gross developed torque $T_{\\text{dev}}$.",
      "choices": [
        "$E_b = 229.6\\text{ V},\\; T_{\\text{dev}} = 95.01\\text{ N}\\cdot\\text{m}$",
        "$E_b = 230.0\\text{ V},\\; T_{\\text{dev}} = 91.51\\text{ N}\\cdot\\text{m}$",
        "$E_b = 250.0\\text{ V},\\; T_{\\text{dev}} = 99.47\\text{ N}\\cdot\\text{m}$",
        "$E_b = 230.0\\text{ V},\\; T_{\\text{dev}} = 101.68\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 1,
      "solution": "Find shunt field current $I_f = 240 / 120 = 2.0\\text{ A}$. In a shunt **motor**, line current splits so $I_a = I_L - I_f = 52 - 2 = 50.0\\text{ A}$. Back EMF and gross mechanical power are: $$E_b = V_t - I_a R_a = 240 - 50(0.20) = 230.0\\text{ V}, \\quad P_{\\text{dev}} = E_b I_a = 230(50) = 11{,}500\\text{ W}$$ Gross developed torque at $1{,}200\\text{ rpm}$ is: $$T_{\\text{dev}} = \\frac{60 P_{\\text{dev}}}{2\\pi N} = \\frac{60(11{,}500)}{2\\pi(1{,}200)} = 91.51\\text{ N}\\cdot\\text{m}$$",
      "calculatorTip": "Press `60 × 230 × 50 ÷ (2π × 1200) = 91.51` N·m.",
      "trap": "Choice A ($95.01\\text{ N}\\cdot\\text{m}$) forgets to subtract $I_f = 2\\text{ A}$ from line current $52\\text{ A}$; Choice C ($250\\text{ V}$) adds $I_a R_a$ like a generator instead of subtracting!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Motors"
      ]
    },
    {
      "id": "ee67-07",
      "number": 7,
      "subtopic": "DC Motors",
      "category": "Computation",
      "twistType": "Field Weakening Speed Rise",
      "sourceTag": "Excel EE 06 — DC Motors",
      "prompt": "A $220\\text{ V}$ DC shunt motor ($R_a = 0.5\\,\\Omega$) runs at $1{,}000\\text{ rpm}$ when taking $I_{a1} = 20\\text{ A}$. If the magnetic flux is reduced by **$20\\%$** and armature current increases to $I_{a2} = 30\\text{ A}$, what is the new speed $N_2$?",
      "choices": [
        "$1{,}220.2\\text{ rpm}$",
        "$781.0\\text{ rpm}$",
        "$976.2\\text{ rpm}$",
        "$1{,}250.0\\text{ rpm}$"
      ],
      "answerIndex": 0,
      "solution": "Compute old and new back EMFs: $$E_{b1} = 220 - 20(0.5) = 210\\text{ V}, \\quad E_{b2} = 220 - 30(0.5) = 205\\text{ V}$$ Since $N \\propto E_b / \\Phi$ and $\\Phi_2 = 0.80\\Phi_1$ (reduced by $20\\%$): $$N_2 = N_1\\left(\\frac{E_{b2}}{E_{b1}}\\right)\\left(\\frac{\\Phi_1}{\\Phi_2}\\right) = 1{,}000\\left(\\frac{205}{210}\\right)\\left(\\frac{1}{0.80}\\right) = 1{,}220.2\\text{ rpm}$$",
      "calculatorTip": "Press `1000 × (205 ÷ 210) ÷ 0.8 = 1220.2` rpm.",
      "trap": "Choice B ($781\\text{ rpm}$) multiplies by $0.80$ instead of dividing by $0.80$—remember **weakening flux SPEEDS UP a DC motor**! Choice D ($1{,}250\\text{ rpm}$) ignores the change in $E_b$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Motors"
      ]
    },
    {
      "id": "ee67-08",
      "number": 8,
      "subtopic": "DC Motors",
      "category": "Computation",
      "twistType": "Starter Resistance Sizing",
      "sourceTag": "Excel EE 06 — DC Motors",
      "prompt": "A $250\\text{ V}$ DC shunt motor has armature resistance $R_a = 0.25\\,\\Omega$ and rated armature current $40\\text{ A}$. What external series starting resistance $R_{\\text{ext}}$ is required to limit the initial starting current to **$150\\%$ of rated armature current**?",
      "choices": [
        "$4.167\\,\\Omega$",
        "$6.000\\,\\Omega$",
        "$4.417\\,\\Omega$",
        "$3.917\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Maximum allowed starting current is $I_{a,\\max} = 1.50 \\times 40 = 60\\text{ A}$. At standstill ($N = 0$), back EMF is $E_b = 0$, so total armature-circuit resistance needed is $250 / 60 = 4.167\\,\\Omega$. Subtract internal $R_a$: $$R_{\\text{ext}} = \\frac{V_t}{I_{a,\\max}} - R_a = \\frac{250}{60} - 0.25 = 4.167 - 0.25 = 3.917\\,\\Omega$$",
      "calculatorTip": "Press `250 ÷ (1.5 × 40) - 0.25 = 3.9167` ohm.",
      "trap": "Choice A ($4.167\\,\\Omega$) forgets to subtract internal $R_a = 0.25\\,\\Omega$; Choice B ($6.00\\,\\Omega$) caps current at $100\\%$ ($40\\text{ A}$) instead of $150\\%$ ($60\\text{ A}$)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Motors"
      ]
    },
    {
      "id": "ee67-09",
      "number": 9,
      "subtopic": "DC Motors",
      "category": "Computation",
      "twistType": "Brake Test Diameter vs. Radius",
      "sourceTag": "Excel EE 06 — DC Motors",
      "prompt": "During a Prony brake test on a $220\\text{ V}$ DC motor drawing $28\\text{ A}$ at $1{,}400\\text{ rpm}$, the pulley **diameter** is $0.40\\text{ m}$ and the two belt tensions read $220\\text{ N}$ and $40\\text{ N}$. Find the shaft output power and motor efficiency.",
      "choices": [
        "$P_{\\text{sh}} = 10{,}555.8\\text{ W},\\; \\eta = 171.4\\%$",
        "$P_{\\text{sh}} = 6{,}450.7\\text{ W},\\; \\eta = 104.7\\%$",
        "$P_{\\text{sh}} = 5{,}277.9\\text{ W},\\; \\eta = 85.68\\%$",
        "$P_{\\text{sh}} = 4{,}400.0\\text{ W},\\; \\eta = 71.43\\%$"
      ],
      "answerIndex": 2,
      "solution": "Convert pulley **diameter** to **radius**: $r = 0.40 / 2 = 0.20\\text{ m}$. Net tangential force is $W_1 - W_2 = 220 - 40 = 180\\text{ N}$, so shaft torque is $T_{\\text{sh}} = 180(0.20) = 36\\text{ N}\\cdot\\text{m}$. Shaft power and efficiency are: $$P_{\\text{sh}} = \\frac{2\\pi N T_{\\text{sh}}}{60} = \\frac{2\\pi(1{,}400)(36)}{60} = 5{,}277.9\\text{ W}$$ $$\\eta = \\frac{P_{\\text{sh}}}{V_t I_L}\\times 100\\% = \\frac{5{,}277.9}{220 \\times 28}\\times 100\\% = 85.68\\%$$",
      "calculatorTip": "Press `2π × 1400 × (220 - 40) × 0.20 ÷ 60 = 5277.9`, then `÷ (220 × 28) = 85.68%`.",
      "trap": "Choice A forgets to halve diameter ($0.40\\text{ m}$) into radius ($0.20\\text{ m}$)—an immediate sanity check catches it because efficiency can NEVER exceed $100\\%$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Motors"
      ]
    },
    {
      "id": "ee67-10",
      "number": 10,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Motor Runaway Safety",
      "sourceTag": "Excel EE 06 — DC Machinery 1",
      "prompt": "Which DC motor must **NEVER be started or run at no load** (and is therefore never belt-driven), and what happens if a lightly loaded **DC shunt motor's field circuit suddenly opens**?",
      "choices": [
        "Shunt motor; speed drops immediately to zero.",
        "Series motor; speed rises dangerously high (runs away).",
        "Cumulatively compound motor; speed rises dangerously high.",
        "Series motor; motor reverses direction safely at rated speed."
      ],
      "answerIndex": 1,
      "solution": "In a **DC series motor**, field flux comes directly from load current ($\\Phi \\propto I_a$). At no load ($I_a \\to 0$), flux collapses and speed $N \\propto E_b / \\Phi$ rockets upward destructively—so series motors are always directly geared to traction/crane loads! Likewise, if a running **shunt motor's** field opens at light load, $\\Phi$ drops toward residual magnetism and speed **runs away dangerously high**.",
      "calculatorTip": "Core rule: $N \\propto E_b / \\Phi$ — whenever flux $\\Phi$ collapses toward zero under full voltage, speed explodes!",
      "trap": "Never confuse an open **armature** circuit (motor coasts to a stop) with an open **field** circuit (flux vanishes $\\to$ dangerous overspeed runaway!).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "DC Motors"
      ]
    },
    {
      "id": "ee67-11",
      "number": 11,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Transformer EMF & Core Area",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A single-phase $60\\text{ Hz}$ transformer has $500$ primary turns and an induced primary EMF of $2{,}400\\text{ V}_{\\text{rms}}$. If the maximum core flux density is limited to $B_m = 1.2\\text{ T}$, find the required net iron core cross-sectional area $A_c$ in $\\text{cm}^2$.",
      "choices": [
        "$150.15\\text{ cm}^2$",
        "$106.17\\text{ cm}^2$",
        "$212.34\\text{ cm}^2$",
        "$180.18\\text{ cm}^2$"
      ],
      "answerIndex": 0,
      "solution": "Start from the universal transformer EMF equation $E_1 = 4.44 f N_1 B_m A_c$: $$A_c = \\frac{E_1}{4.44 f N_1 B_m} = \\frac{2{,}400}{4.44(60)(500)(1.2)} = 0.015015\\text{ m}^2$$ Convert $\\text{m}^2$ to $\\text{cm}^2$ by multiplying by $10^4$ ($1\\text{ m}^2 = 10{,}000\\text{ cm}^2$): $$A_c = 0.015015 \\times 10^4 = 150.15\\text{ cm}^2$$",
      "calculatorTip": "Press `2400 ÷ (4.44 × 60 × 500 × 1.2) × 10000 = 150.15` $\\text{cm}^2$.",
      "trap": "Choice C ($212.34\\text{ cm}^2$) mistakenly multiplies $E_1$ by $\\sqrt{2}$—remember the factor **$4.44 = \\sqrt{2}\\pi$** already converts peak flux $\\Phi_m$ to **RMS** voltage!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-12",
      "number": 12,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Audio / RF Impedance Matching",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "An audio amplifier works best into an effective load impedance of $1{,}800\\,\\Omega$. What ideal transformer turns ratio $a = N_1 / N_2$ is required to match an $8\\,\\Omega$ loudspeaker to the amplifier?",
      "choices": [
        "$a = 225$",
        "$a = 112.5$",
        "$a = 7.5$",
        "$a = 15$"
      ],
      "answerIndex": 3,
      "solution": "Reflected primary impedance scales as the **square** of the turns ratio ($Z_1' = a^2 Z_2$): $$a = \\sqrt{\\frac{Z_1'}{Z_2}} = \\sqrt{\\frac{1{,}800}{8}} = \\sqrt{225} = 15$$",
      "calculatorTip": "Press `√(1800 ÷ 8) = 15` (a $15 : 1$ step-down transformer).",
      "trap": "Choice A ($225$) forgets to take the **square root**—impedance scales as $a^2$, NOT $a$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-13",
      "number": 13,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Short-Circuit Test Parameters",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A short-circuit test is performed on the **HV side** of a $25\\text{ kVA}$, $2{,}400/240\\text{ V}$, $60\\text{ Hz}$ transformer at full rated current ($10.417\\text{ A}$). The HV instruments read $V_{\\text{sc}} = 96\\text{ V}$ and $P_{\\text{sc}} = 325\\text{ W}$. Find $R_{\\text{eq}}$ and $X_{\\text{eq}}$ referred to the **HV side**.",
      "choices": [
        "$R_{\\text{eq}} = 0.030\\,\\Omega,\\; X_{\\text{eq}} = 0.087\\,\\Omega$",
        "$R_{\\text{eq}} = 3.00\\,\\Omega,\\; X_{\\text{eq}} = 9.22\\,\\Omega$",
        "$R_{\\text{eq}} = 3.00\\,\\Omega,\\; X_{\\text{eq}} = 8.72\\,\\Omega$",
        "$R_{\\text{eq}} = 9.22\\,\\Omega,\\; X_{\\text{eq}} = 3.00\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "With meters on the HV side, SC readings directly yield HV-side equivalent series parameters ($I_{\\text{sc}} = 25{,}000 / 2{,}400 = 10.417\\text{ A}$): $$R_{\\text{eq}} = \\frac{P_{\\text{sc}}}{I_{\\text{sc}}^2} = \\frac{325}{10.417^2} = 3.00\\,\\Omega, \\quad Z_{\\text{eq}} = \\frac{V_{\\text{sc}}}{I_{\\text{sc}}} = \\frac{96}{10.417} = 9.22\\,\\Omega$$ $$X_{\\text{eq}} = \\sqrt{Z_{\\text{eq}}^2 - R_{\\text{eq}}^2} = \\sqrt{9.22^2 - 3.00^2} = 8.72\\,\\Omega$$",
      "calculatorTip": "Store $I = 25000/2400$ in `A`; compute `325 ÷ A² = 3.00`, `96 ÷ A = 9.22`, then `√(9.22² - 3²) = 8.72`.",
      "trap": "Choice B reports $Z_{\\text{eq}} = 9.22\\,\\Omega$ as $X_{\\text{eq}}$; Choice A accidentally divides by $a^2 = 100$ (giving LV values instead of the requested HV values)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-14",
      "number": 14,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Leading-PF Negative Regulation",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A distribution transformer has $\\%R = 1.8\\%$ and $\\%X = 4.5\\%$. Using the approximate formula, calculate its full-load percent voltage regulation at **$0.80$ leading** power factor.",
      "choices": [
        "$+4.14\\%$",
        "$-1.26\\%$",
        "$+1.26\\%$",
        "$-4.14\\%$"
      ],
      "answerIndex": 1,
      "solution": "At $\\text{PF} = 0.80$ **leading**, $\\cos\\theta = 0.80$, $\\sin\\theta = 0.60$, and we use the **minus** sign in front of $\\%X\\sin\\theta$: $$\\%\\text{VR} \\approx \\%R\\cos\\theta - \\%X\\sin\\theta = 1.8(0.80) - 4.5(0.60) = 1.44\\% - 2.70\\% = -1.26\\%$$ The negative value confirms that secondary terminal voltage actually **rises** above no-load voltage under a leading capacitive load!",
      "calculatorTip": "Press `1.8 × 0.8 - 4.5 × 0.6 = -1.26`%.",
      "trap": "Choice A ($+4.14\\%$) uses the **plus** sign for a **lagging** load—always switch to **minus** when the prompt says **leading**!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-15",
      "number": 15,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Max Efficiency Load & Peak $\\eta$",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A $100\\text{ kVA}$ transformer has iron core loss $P_c = 900\\text{ W}$ and full-load copper loss $P_{\\text{cu,fl}} = 1{,}600\\text{ W}$. At what kVA load does maximum efficiency occur, and what is the maximum efficiency at $0.85$ power factor?",
      "choices": [
        "$75.0\\text{ kVA},\\; 97.25\\%$",
        "$56.25\\text{ kVA},\\; 96.45\\%$",
        "$75.0\\text{ kVA},\\; 98.61\\%$",
        "$100.0\\text{ kVA},\\; 97.14\\%$"
      ],
      "answerIndex": 0,
      "solution": "Maximum efficiency happens when variable copper loss equals constant core loss ($x^2 P_{\\text{cu,fl}} = P_c$): $$x = \\sqrt{\\frac{P_c}{P_{\\text{cu,fl}}}} = \\sqrt{\\frac{900}{1{,}600}} = 0.75 \\implies S_{\\max\\eta} = 0.75(100) = 75.0\\text{ kVA}$$ At $75\\text{ kVA}$ and $0.85$ PF, output is $75(0.85) = 63.75\\text{ kW}$ and total loss is $0.9 + 0.9 = 1.8\\text{ kW}$: $$\\eta_{\\max} = \\frac{63.75}{63.75 + 1.80}\\times 100\\% = 97.25\\%$$",
      "calculatorTip": "Notice $x = \\sqrt{9/16} = 3/4 = 0.75$; output $= 63.75\\text{ kW}$, total loss $= 2 \\times 0.9 = 1.8\\text{ kW}$ $\\to$ `63.75 ÷ 65.55 = 97.25%`.",
      "trap": "Choice B ($56.25\\text{ kVA}$) forgets the square root ($900/1600 = 0.5625$); Choice C ($98.61\\%$) only puts $0.9\\text{ kW}$ instead of $1.8\\text{ kW}$ in the denominator!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-16",
      "number": 16,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "All-Day Efficiency PF-to-kVA Trap",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A $100\\text{ kVA}$ distribution transformer ($P_c = 0.8\\text{ kW}$, $P_{\\text{cu,fl}} = 1.6\\text{ kW}$) operates on a daily cycle: $8\\text{ h}$ at $80\\text{ kW}$ ($0.80$ PF), $8\\text{ h}$ at $50\\text{ kW}$ (unity PF), and $8\\text{ h}$ at no load. Find its **all-day (24-hour) efficiency**.",
      "choices": [
        "$97.14\\%$",
        "$97.33\\%$",
        "$95.88\\%$",
        "$96.73\\%$"
      ],
      "answerIndex": 3,
      "solution": "First compute output energy: $E_{\\text{out}} = 80(8) + 50(8) = 1{,}040\\text{ kWh}$. Core loss runs **all 24 hours**: $E_c = 24(0.8) = 19.2\\text{ kWh}$. Watch the kVA load fractions! During Block 1, $80\\text{ kW}$ at $0.80\\text{ PF}$ equals $80/0.80 = 100\\text{ kVA}$ (**$x_1 = 1.00$**, NOT $0.80$!); Block 2 is $50\\text{ kVA}$ ($x_2 = 0.50$): $$E_{\\text{cu}} = 1.6(1.0^2)(8) + 1.6(0.5^2)(8) = 12.8 + 3.2 = 16.0\\text{ kWh}$$ $$\\eta_{\\text{all-day}} = \\frac{1{,}040}{1{,}040 + 19.2 + 16.0}\\times 100\\% = 96.73\\%$$",
      "calculatorTip": "Press `1040 ÷ (1040 + 24×0.8 + 1.6×8 + 0.4×8) = 96.73%`.",
      "trap": "Choice A ($97.14\\%$) plugs $x_1 = 0.80$ instead of dividing $80\\text{ kW}/0.8\\text{ PF} = 100\\text{ kVA}$ ($x_1 = 1.0$); Choice B ($97.33\\%$) counts core loss for only $16$ loaded hours instead of **all 24 hours**!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Transformers"
      ]
    },
    {
      "id": "ee67-17",
      "number": 17,
      "subtopic": "Autotransformers & 3-Phase Banks",
      "category": "Computation",
      "twistType": "Autotransformer Boost & Conducted Power",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "A $20\\text{ kVA}$, $2{,}400/240\\text{ V}$ two-winding transformer is reconnected additively as a $2{,}640/2{,}400\\text{ V}$ autotransformer. Find its new kVA capacity and how much power is **conducted directly** at full load (unity PF).",
      "choices": [
        "$22\\text{ kVA};\\; 20\\text{ kW}$ conducted",
        "$220\\text{ kVA};\\; 20\\text{ kW}$ conducted",
        "$220\\text{ kVA};\\; 200\\text{ kW}$ conducted",
        "$200\\text{ kVA};\\; 180\\text{ kW}$ conducted"
      ],
      "answerIndex": 2,
      "solution": "Here $V_H = 2{,}640\\text{ V}$ and $V_L = 2{,}400\\text{ V}$ (the $240\\text{ V}$ winding sits in series!). New rating is: $$S_{\\text{auto}} = S_{\\text{2w}}\\frac{V_H}{V_H - V_L} = 20\\left(\\frac{2{,}640}{2{,}640 - 2{,}400}\\right) = 20(11) = 220\\text{ kVA}$$ Direct conducted power fraction is $V_L / V_H = 2{,}400 / 2{,}640$: $$P_{\\text{cond}} = 220\\left(\\frac{2{,}400}{2{,}640}\\right) = 200\\text{ kW}$$ (while only $20\\text{ kW}$ is magnetically transformed across the core!).",
      "calculatorTip": "Quick check: $P_{\\text{cond}} + P_{\\text{trans}} = 200 + 20 = 220\\text{ kW}$—transformed power NEVER exceeds the original $20\\text{ kVA}$ 2-winding rating!",
      "trap": "Choice B swaps **conducted** ($200\\text{ kW}$) and **transformed** ($20\\text{ kW}$) power; Choice A ($22\\text{ kVA}$) uses the $2{,}400\\text{ V}$ coil as the series winding ($2{,}640/240\\text{ V}$)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Autotransformers & 3-Phase Banks"
      ]
    },
    {
      "id": "ee67-18",
      "number": 18,
      "subtopic": "Autotransformers & 3-Phase Banks",
      "category": "Computation",
      "twistType": "Open-Delta Capacity & Scott Tap",
      "sourceTag": "Excel EE 07 — AC Machinery 2",
      "prompt": "Three $100\\text{ kVA}$ single-phase transformers are connected in closed $\\Delta$–$\\Delta$ to serve a balanced 3-phase load. If one transformer fails and the remaining two operate in **Open-Delta (V–V)**, what is the maximum continuous 3-phase kVA capacity—and what tap percentage is used on the **Teaser** unit of a Scott (T–T) bank?",
      "choices": [
        "$200.0\\text{ kVA};\\; 50.0\\%$",
        "$173.2\\text{ kVA};\\; 86.6\\%$",
        "$150.0\\text{ kVA};\\; 57.7\\%$",
        "$173.2\\text{ kVA};\\; 57.7\\%$"
      ],
      "answerIndex": 1,
      "solution": "Removing one unit from a $300\\text{ kVA}$ $\\Delta$–$\\Delta$ bank leaves an Open-Delta (V–V) capacity of $1/\\sqrt{3}$ ($57.7\\%$) of the original bank, which equals $\\sqrt{3}\\,S_{\\text{unit}}$ ($86.6\\%$ of the two remaining units): $$S_{VV} = \\sqrt{3}(100) = 173.2\\text{ kVA}$$ In a **Scott (T–T)** 3-phase to 2-phase connection, the Main transformer is center-tapped (`50%`) while the **Teaser** transformer uses the **$\\sqrt{3}/2 = 86.6\\%$** tap!",
      "calculatorTip": "Press `√3 × 100 = 173.21` kVA. Remember $\\sqrt{3}/2 = 0.866$ shows up in BOTH Open-Delta utilization AND the Scott teaser tap!",
      "trap": "Choice A ($200\\text{ kVA}$) ignores the $86.6\\%$ Open-Delta derating factor; Choice D mixes up the Open-Delta bank ratio ($57.7\\%$) with the Scott teaser tap ($86.6\\%$)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Autotransformers & 3-Phase Banks"
      ]
    },
    {
      "id": "ee67-19",
      "number": 19,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Inferring Poles from Speed",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "A 3-phase, $60\\text{ Hz}$ induction motor runs at a full-load shaft speed of $1{,}152\\text{ rpm}$. Determine its number of poles $P$, percent slip $s$, and rotor current frequency $f_r$.",
      "choices": [
        "$6\\text{ poles},\\; 4.0\\%,\\; 2.4\\text{ Hz}$",
        "$4\\text{ poles},\\; 36.0\\%,\\; 21.6\\text{ Hz}$",
        "$6\\text{ poles},\\; 4.17\\%,\\; 2.5\\text{ Hz}$",
        "$8\\text{ poles},\\; 4.0\\%,\\; 2.4\\text{ Hz}$"
      ],
      "answerIndex": 0,
      "solution": "Standard $60\\text{ Hz}$ synchronous speeds ($120f/P$) are $3{,}600$ (2P), $1{,}800$ (4P), $1{,}200$ (6P), $900$ (8P). The next speed just above $1{,}152\\text{ rpm}$ is **$N_s = 1{,}200\\text{ rpm}$ ($6\\text{ poles}$)**! Now compute slip and rotor frequency: $$s = \\frac{1{,}200 - 1{,}152}{1{,}200} = 0.04 = 4.0\\%, \\quad f_r = s f = 0.04(60) = 2.4\\text{ Hz}$$",
      "calculatorTip": "Press `(1200 - 1152) ÷ 1200 = 0.04`, then `× 60 = 2.4` Hz.",
      "trap": "Choice C ($4.17\\%$) divides $(1{,}200 - 1{,}152)$ by $N_r = 1{,}152$ instead of $N_s = 1{,}200$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-20",
      "number": 20,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Power Flow from $P_{\\text{dev}}$ Trap",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "A 3-phase induction motor develops $38.4\\text{ kW}$ of gross mechanical power ($P_{\\text{dev}}$) while running at $4\\%$ slip. Find its air-gap power $P_{\\text{ag}}$ and rotor copper loss $P_{\\text{rcu}}$.",
      "choices": [
        "$P_{\\text{ag}} = 39.94\\text{ kW},\\; P_{\\text{rcu}} = 1{,}536\\text{ W}$",
        "$P_{\\text{ag}} = 36.86\\text{ kW},\\; P_{\\text{rcu}} = 1{,}536\\text{ W}$",
        "$P_{\\text{ag}} = 40.00\\text{ kW},\\; P_{\\text{rcu}} = 1{,}536\\text{ W}$",
        "$P_{\\text{ag}} = 40.00\\text{ kW},\\; P_{\\text{rcu}} = 1{,}600\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Use the exact rotor power ratio $P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} = 1 : s : (1 - s)$! Since we are given **$P_{\\text{dev}}$** (not $P_{\\text{ag}}$!): $$P_{\\text{ag}} = \\frac{P_{\\text{dev}}}{1 - s} = \\frac{38.4}{1 - 0.04} = \\frac{38.4}{0.96} = 40.00\\text{ kW}$$ $$P_{\\text{rcu}} = s P_{\\text{ag}} = \\frac{s}{1 - s} P_{\\text{dev}} = 0.04(40{,}000) = 1{,}600\\text{ W}$$",
      "calculatorTip": "Press `38.4 ÷ 0.96 = 40` kW, then `× 0.04 × 1000 = 1600` W.",
      "trap": "Choices A, B, and C all commit the classic $P_{\\text{dev}}$ trap: multiplying $0.04 \\times 38.4\\text{ kW} = 1{,}536\\text{ W}$ instead of dividing by $(1 - s) = 0.96$ first!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-21",
      "number": 21,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Developed vs. Shaft Torque",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "A 4-pole, $60\\text{ Hz}$ induction motor receives $30\\text{ kW}$ of air-gap power ($P_{\\text{ag}}$) at $1{,}710\\text{ rpm}$ ($s = 0.05$). If friction and windage losses total $900\\text{ W}$, find the gross developed torque $T_{\\text{dev}}$ and net shaft torque $T_{\\text{sh}}$.",
      "choices": [
        "$T_{\\text{dev}} = 167.53\\text{ N}\\cdot\\text{m},\\; T_{\\text{sh}} = 154.13\\text{ N}\\cdot\\text{m}$",
        "$T_{\\text{dev}} = 159.15\\text{ N}\\cdot\\text{m},\\; T_{\\text{sh}} = 146.42\\text{ N}\\cdot\\text{m}$",
        "$T_{\\text{dev}} = 159.15\\text{ N}\\cdot\\text{m},\\; T_{\\text{sh}} = 154.13\\text{ N}\\cdot\\text{m}$",
        "$T_{\\text{dev}} = 151.20\\text{ N}\\cdot\\text{m},\\; T_{\\text{sh}} = 146.42\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 2,
      "solution": "Synchronous speed is $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$. Always pair $P_{\\text{ag}}$ with **$\\omega_s$** and $P_{\\text{sh}}$ with **$\\omega_r$**: $$T_{\\text{dev}} = \\frac{P_{\\text{ag}}}{\\omega_s} = \\frac{30{,}000}{2\\pi(1{,}800)/60} = 159.15\\text{ N}\\cdot\\text{m}$$ Next find net shaft power: $P_{\\text{dev}} = (1 - 0.05)(30{,}000) = 28{,}500\\text{ W}$, so $P_{\\text{sh}} = 28{,}500 - 900 = 27{,}600\\text{ W}$, and: $$T_{\\text{sh}} = \\frac{P_{\\text{sh}}}{\\omega_r} = \\frac{27{,}600}{2\\pi(1{,}710)/60} = 154.13\\text{ N}\\cdot\\text{m}$$",
      "calculatorTip": "Quick check: $T_{\\text{dev}} = 9.5493 \\times 30{,}000 / 1{,}800 = 159.15$; $T_{\\text{sh}} = 9.5493 \\times 27{,}600 / 1{,}710 = 154.13$.",
      "trap": "Choice A ($167.53\\text{ N}\\cdot\\text{m}$) wrongly divides $P_{\\text{ag}}$ by $\\omega_r$ instead of $\\omega_s$; Choice B ($146.42\\text{ N}\\cdot\\text{m}$) wrongly divides $P_{\\text{sh}}$ by $\\omega_s$ instead of $\\omega_r$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-22",
      "number": 22,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Pull-Out Slip & Voltage-Squared Law",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "A 3-phase induction motor has per-phase rotor resistance $R_2 = 0.24\\,\\Omega$ and standstill reactance $X_{20} = 1.60\\,\\Omega$ (neglecting stator impedance). Find the slip $s_{\\max T}$ at maximum torque, and by what percentage starting torque **drops** if supply voltage sags by $15\\%$.",
      "choices": [
        "$s_{\\max T} = 15.0\\%,\\; 15.00\\%$ drop",
        "$s_{\\max T} = 15.0\\%,\\; 27.75\\%$ drop",
        "$s_{\\max T} = 6.67\\%,\\; 27.75\\%$ drop",
        "$s_{\\max T} = 15.0\\%,\\; 30.00\\%$ drop"
      ],
      "answerIndex": 1,
      "solution": "Neglecting stator impedance, slip at maximum pull-out torque is simply: $$s_{\\max T} = \\frac{R_2}{X_{20}} = \\frac{0.24}{1.60} = 0.15 = 15.0\\%$$ Because induction-motor torque scales as **voltage squared ($T \\propto V^2$)**, a $15\\%$ voltage sag ($V_2 = 0.85 V_1$) reduces torque to $(0.85)^2 = 0.7225$ ($72.25\\%$), which is a **drop** of: $$100\\% - 72.25\\% = 27.75\\%$$",
      "calculatorTip": "Press `0.24 ÷ 1.60 = 0.15`, and `(1 - 0.85²) × 100 = 27.75%`.",
      "trap": "Choice A ($15\\%$) assumes torque scales linearly with $V$ instead of $V^2$; Choice D ($30\\%$) just doubles $15\\%$ without subtracting $0.15^2 = 2.25\\%$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-23",
      "number": 23,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Autotransformer Line vs. Motor Current",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "A 3-phase squirrel-cage motor has full-load current $I_{\\text{fl}} = 40\\text{ A}$, full-load slip $s_{\\text{fl}} = 4\\%$, and direct-on-line (DOL) starting current $I_{\\text{DOL}} = 240\\text{ A}$. If started with an autotransformer on its **$65\\%$ voltage tap**, find the **supply line current** and starting torque ratio $T_{\\text{st}} / T_{\\text{fl}}$.",
      "choices": [
        "$I_{\\text{line}} = 101.4\\text{ A},\\; T_{\\text{st}}/T_{\\text{fl}} = 0.608$",
        "$I_{\\text{line}} = 156.0\\text{ A},\\; T_{\\text{st}}/T_{\\text{fl}} = 0.608$",
        "$I_{\\text{line}} = 101.4\\text{ A},\\; T_{\\text{st}}/T_{\\text{fl}} = 0.936$",
        "$I_{\\text{line}} = 80.0\\text{ A},\\; T_{\\text{st}}/T_{\\text{fl}} = 0.480$"
      ],
      "answerIndex": 0,
      "solution": "On an autotransformer tap $k = 0.65$, motor winding current drops to $k I_{\\text{DOL}} = 156.0\\text{ A}$, while **supply line current** steps down a second time by $k$: $$I_{\\text{line}} = k^2 I_{\\text{DOL}} = (0.65)^2(240) = 101.4\\text{ A}$$ DOL starting torque ratio is $(I_{\\text{DOL}}/I_{\\text{fl}})^2 s_{\\text{fl}} = (240/40)^2(0.04) = 1.44$. Tap $k$ scales torque by $k^2$: $$\\frac{T_{\\text{st}}}{T_{\\text{fl}}} = (0.65)^2(1.44) = 0.608$$",
      "calculatorTip": "Press `0.65² × 240 = 101.4` A, and `0.65² × (240÷40)² × 0.04 = 0.6084`.",
      "trap": "Choice B ($156.0\\text{ A} = 0.65 \\times 240$) gives **motor-side** current instead of **supply line** current ($k^2 I_{\\text{DOL}}$)! Choice D uses a Y–$\\Delta$ starter ($1/3$) instead of the $65\\%$ autotransformer!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-24",
      "number": 24,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Wound-Rotor Resistance Effect",
      "sourceTag": "Excel EE 07 — Induction Motors",
      "prompt": "What is the exact effect of inserting **external resistance** into the rotor circuit of a wound-rotor (slip-ring) 3-phase induction motor during startup?",
      "choices": [
        "Increases both the starting torque and the maximum (pull-out) torque $T_{\\max}$.",
        "Decreases starting torque while raising full-load efficiency.",
        "Raises synchronous speed $N_s$ so the rotor accelerates faster.",
        "Raises starting torque (up to $T_{\\max}$) and shifts $s_{\\max T}$ higher while keeping peak $T_{\\max}$ unchanged, and lowers starting current."
      ],
      "answerIndex": 3,
      "solution": "In an induction motor, maximum pull-out torque $T_{\\max} \\propto V^2 / (2 X_{\\text{tot}})$ is **completely independent of rotor resistance $R_2$**! Adding external rotor resistance increases total rotor impedance (cutting starting inrush current), raises rotor PF, shifts $s_{\\max T} = R_2/X_{20}$ toward $s = 1$ (**boosting starting torque**), and leaves peak **$T_{\\max}$ unchanged**. Once up to speed, the external resistance is shorted out to avoid wasting $I^2 R$ heat.",
      "calculatorTip": "Remember the classic torque–slip family of curves: increasing $R_2$ slides the peak **leftward toward standstill ($s=1$)** at the **exact same peak height**!",
      "trap": "Choice A is the #1 induction-motor misconception—adding rotor resistance NEVER raises the ceiling $T_{\\max}$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Induction Motors"
      ]
    },
    {
      "id": "ee67-25",
      "number": 25,
      "subtopic": "Alternators",
      "category": "Computation",
      "twistType": "Pitch & Distribution Factors",
      "sourceTag": "Excel EE 07 — AC Machinery 1",
      "prompt": "A 3-phase, $6$-pole alternator has $54$ stator slots and a short-pitched armature coil span of $7$ slots. Calculate its pitch factor $k_p$, distribution factor $k_d$, and overall winding factor $k_w = k_p k_d$.",
      "choices": [
        "$k_p = 0.7660,\\; k_d = 0.9598,\\; k_w = 0.7352$",
        "$k_p = 0.9397,\\; k_d = 0.9019,\\; k_w = 0.8475$",
        "$k_p = 0.9397,\\; k_d = 0.9598,\\; k_w = 0.9019$",
        "$k_p = 0.9848,\\; k_d = 0.9598,\\; k_w = 0.9452$"
      ],
      "answerIndex": 2,
      "solution": "Slots per pole $= 54 / 6 = 9$, so full pole pitch is $9$ slots, electrical slot angle is $\\gamma = 180^\\circ / 9 = 20^\\circ$, and slots per pole per phase is $n = 9 / 3 = 3$. Coil span $7$ slots is short-pitched by $9 - 7 = 2$ slots $\\implies \\alpha = 2(20^\\circ) = 40^\\circ$: $$k_p = \\cos\\!\\left(\\frac{\\alpha}{2}\\right) = \\cos(20^\\circ) = 0.9397$$ $$k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)} = \\frac{\\sin(30^\\circ)}{3\\sin(10^\\circ)} = 0.9598$$ $$k_w = k_p k_d = (0.9397)(0.9598) = 0.9019$$",
      "calculatorTip": "Ensure calculator is in **DEG** mode! Press `cos(20) = 0.9397` and `sin(30) ÷ (3 sin(10)) = 0.9598`.",
      "trap": "Choice A ($0.7660 = \\cos 40^\\circ$) forgets to divide $\\alpha = 40^\\circ$ by $2$ inside $k_p = \\cos(\\alpha/2)$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Alternators"
      ]
    },
    {
      "id": "ee67-26",
      "number": 26,
      "subtopic": "Alternators",
      "category": "Computation",
      "twistType": "Per-Phase Alternator VR",
      "sourceTag": "Excel EE 07 — AC Machinery 1",
      "prompt": "A $1{,}500\\text{ kVA}$, $6{,}600\\text{ V}$, 3-phase, **Wye-connected** alternator has effective armature resistance $R_a = 0.5\\,\\Omega$/phase and synchronous reactance $X_s = 5.0\\,\\Omega$/phase. Calculate its full-load **percent voltage regulation** at $0.80$ lagging power factor.",
      "choices": [
        "$7.01\\%$",
        "$12.43\\%$",
        "$17.21\\%$",
        "$-7.92\\%$"
      ],
      "answerIndex": 1,
      "solution": "Convert everything to **per-phase** for a Wye alternator: $$V_\\phi = \\frac{6{,}600}{\\sqrt{3}} = 3{,}810.5\\text{ V}, \\quad I_a = \\frac{1{,}500{,}000}{\\sqrt{3}(6{,}600)} = 131.22\\text{ A}$$ At $0.80$ lagging PF ($\\theta = -36.87^\\circ$), $\\mathbf{I}_a = 131.22\\angle -36.87^\\circ\\text{ A}$. Compute internal EMF: $$\\mathbf{E}_f = 3{,}810.5\\angle 0^\\circ + (131.22\\angle -36.87^\\circ)(0.5 + j5.0) = 4{,}284.2\\angle 6.6^\\circ\\text{ V}$$ $$\\%\\text{VR} = \\frac{4{,}284.2 - 3{,}810.5}{3{,}810.5}\\times 100\\% = 12.43\\%$$",
      "calculatorTip": "In CMPLX mode: `Abs(6600÷√3 + (131.22∠-36.87)×(0.5+5i)) = 4284.2`, then `(Ans - 3810.5) ÷ 3810.5 × 100 = 12.43%`.",
      "trap": "Choice A ($7.01\\%$) plugs full **line voltage** $6{,}600\\text{ V}$ directly into the per-phase equation instead of dividing by $\\sqrt{3}$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Alternators"
      ]
    },
    {
      "id": "ee67-27",
      "number": 27,
      "subtopic": "Alternators",
      "category": "Computation",
      "twistType": "Power-Angle Stability Limit",
      "sourceTag": "Excel EE 07 — AC Machinery 1",
      "prompt": "A $13.8\\text{ kV}$, 3-phase cylindrical-rotor alternator has synchronous reactance $X_s = 12\\,\\Omega$/phase (neglecting $R_a$) and internal line-to-line EMF $E_L = 16.0\\text{ kV}$. Find its maximum steady-state power $P_{\\max}$ and its operating torque angle $\\delta$ when delivering $9.20\\text{ MW}$.",
      "choices": [
        "$P_{\\max} = 18.40\\text{ MW},\\; \\delta = 30.0^\\circ$",
        "$P_{\\max} = 55.20\\text{ MW},\\; \\delta = 9.6^\\circ$",
        "$P_{\\max} = 6.13\\text{ MW},\\; \\delta = 48.6^\\circ$",
        "$P_{\\max} = 18.40\\text{ MW},\\; \\delta = 60.0^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "Using **line-to-line** voltages in the 3-phase power–angle formula (notice the factor of $3$ cancels with $(\\sqrt{3})^2$!): $$P_{\\max} = \\frac{V_L E_L}{X_s} = \\frac{13.8 \\times 16.0}{12} = 18.40\\text{ MW} \\quad (\\text{at }\\delta = 90^\\circ)$$ At $P = 9.20\\text{ MW}$: $$\\sin\\delta = \\frac{P}{P_{\\max}} = \\frac{9.20}{18.40} = 0.50 \\implies \\delta = 30.0^\\circ$$",
      "calculatorTip": "With kV in the numerator and $\\Omega$ in the denominator, $V_L E_L / X_s$ outputs **MW** directly! Type `13.8 × 16 ÷ 12 = 18.4` MW.",
      "trap": "Choice B ($55.20\\text{ MW}$) mistakenly multiplies line-voltage formula $V_L E_L / X_s$ by $3$—the $3$ belongs ONLY with phase voltages ($3 V_\\phi E_f / X_s$)!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Alternators"
      ]
    },
    {
      "id": "ee67-28",
      "number": 28,
      "subtopic": "Parallel Alternators",
      "category": "Computation",
      "twistType": "Governor Droop Load Sharing",
      "sourceTag": "Excel EE 07 — AC Machinery 1",
      "prompt": "Two parallel alternators supply a shared $40\\text{ MW}$ grid load. Unit 1 has no-load frequency $61.5\\text{ Hz}$ and governor slope $s_{p1} = 20\\text{ MW/Hz}$; Unit 2 has no-load frequency $61.0\\text{ Hz}$ and slope $s_{p2} = 10\\text{ MW/Hz}$. Find the operating system frequency $f_{\\text{sys}}$ and the real power carried by Unit 1 ($P_1$) and Unit 2 ($P_2$).",
      "choices": [
        "$f_{\\text{sys}} = 60.5\\text{ Hz},\\; P_1 = 20\\text{ MW},\\; P_2 = 20\\text{ MW}$",
        "$f_{\\text{sys}} = 60.0\\text{ Hz},\\; P_1 = 20\\text{ MW},\\; P_2 = 20\\text{ MW}$",
        "$f_{\\text{sys}} = 59.5\\text{ Hz},\\; P_1 = 40\\text{ MW},\\; P_2 = 15\\text{ MW}$",
        "$f_{\\text{sys}} = 60.0\\text{ Hz},\\; P_1 = 30\\text{ MW},\\; P_2 = 10\\text{ MW}$"
      ],
      "answerIndex": 3,
      "solution": "Both parallel machines must run at the exact same frequency $f_{\\text{sys}}$, and their outputs sum to $40\\text{ MW}$: $$P_1 + P_2 = 20(61.5 - f_{\\text{sys}}) + 10(61.0 - f_{\\text{sys}}) = 40$$ $$1{,}230 + 610 - 30 f_{\\text{sys}} = 40 \\implies 30 f_{\\text{sys}} = 1{,}800 \\implies f_{\\text{sys}} = 60.0\\text{ Hz}$$ Plug back into each unit: $$P_1 = 20(61.5 - 60.0) = 30\\text{ MW}, \\quad P_2 = 10(61.0 - 60.0) = 10\\text{ MW}$$",
      "calculatorTip": "Solve `f = (20×61.5 + 10×61.0 - 40) ÷ (20 + 10) = 60.0` Hz, then check $P_1 + P_2 = 30 + 10 = 40\\text{ MW}$!",
      "trap": "Choice B assumes equal load sharing ($20/20\\text{ MW}$), ignoring both the steeper droop slope AND higher no-load setpoint of Unit 1!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Parallel Alternators"
      ]
    },
    {
      "id": "ee67-29",
      "number": 29,
      "subtopic": "Synchronous Motors",
      "category": "Computation",
      "twistType": "Sync Motor Efficiency + PF Correction",
      "sourceTag": "Excel EE 07 — AC Motors",
      "prompt": "A factory draws $300\\text{ kW}$ at $0.60$ lagging PF. A $100\\text{ hp}$ ($74.6\\text{ kW}$ shaft) synchronous motor with $93.25\\%$ efficiency is added to raise the **overall plant power factor** to $0.95$ lagging. Find the leading kVAR ($Q_{\\text{sync}}$) and kVA rating ($S_{\\text{sync}}$) required of the synchronous motor.",
      "choices": [
        "$Q_{\\text{sync}} = 301.4\\text{ kVAR},\\; S_{\\text{sync}} = 310.5\\text{ kVA}$",
        "$Q_{\\text{sync}} = 275.1\\text{ kVAR},\\; S_{\\text{sync}} = 275.1\\text{ kVA}$",
        "$Q_{\\text{sync}} = 275.1\\text{ kVAR},\\; S_{\\text{sync}} = 286.5\\text{ kVA}$",
        "$Q_{\\text{sync}} = 248.8\\text{ kVAR},\\; S_{\\text{sync}} = 261.3\\text{ kVA}$"
      ],
      "answerIndex": 2,
      "solution": "First convert synchronous motor shaft output to **electrical input kW**: $$P_{\\text{sync}} = \\frac{74.6}{0.9325} = 80.0\\text{ kW}$$ Existing reactive power is $Q_{\\text{old}} = 300\\tan(\\cos^{-1}0.60) = 400.0\\text{ kVAR}$. New total real power is $P_{\\text{new}} = 300 + 80 = 380\\text{ kW}$, so target reactive power at $0.95$ lag is $Q_{\\text{new}} = 380\\tan(\\cos^{-1}0.95) = 124.9\\text{ kVAR}$. Therefore: $$Q_{\\text{sync}} = 400.0 - 124.9 = 275.1\\text{ kVAR (leading)}, \\quad S_{\\text{sync}} = \\sqrt{80.0^2 + 275.1^2} = 286.5\\text{ kVA}$$",
      "calculatorTip": "Type `300×tan(cos⁻¹0.6) - 380×tan(cos⁻¹0.95) = 275.1`, then `Pol(80, Ans) = 286.5` kVA!",
      "trap": "Choice A ($301.4\\text{ kVAR}$) forgets to add $P_{\\text{sync}} = 80\\text{ kW}$ into $P_{\\text{new}}$; Choice B forgets to combine $P_{\\text{sync}}$ and $Q_{\\text{sync}}$ via Pythagoras for $S_{\\text{sync}}$!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Synchronous Motors"
      ]
    },
    {
      "id": "ee67-30",
      "number": 30,
      "subtopic": "Synchronous Machines Concept",
      "category": "Concept/Twist",
      "twistType": "V-Curves, Damper Windings & Alternator Design",
      "sourceTag": "Excel EE 07 — AC Machinery & Motors",
      "prompt": "Which statement is **completely true** about synchronous motors and large power-plant alternators?",
      "choices": [
        "An under-excited synchronous motor draws leading current, and damper windings lower synchronous speed.",
        "On a synchronous motor V-curve, minimum armature current occurs at unity PF; over-excitation yields leading PF; and damper (amortisseur) windings provide both starting torque and hunting damping.",
        "Large power-plant alternators use a revolving armature so high-voltage stator leads can spin through slip rings.",
        "Raising a synchronous motor's DC field current increases its shaft speed above $120f/P$."
      ],
      "answerIndex": 1,
      "solution": "A synchronous motor runs strictly at constant speed $N_s = 120f/P$ regardless of field excitation. Varying DC field current $I_f$ traces the **V-curve** ($I_a$ vs. $I_f$) whose bottom point is **unity PF** (minimum $I_a$), with **under-excited = lagging** and **over-excited = leading** (like a capacitor!). Its pole-face **damper (amortisseur) windings** perform two essential jobs: (1) induction-starting the motor from rest, and (2) damping out **hunting** oscillations.",
      "calculatorTip": "Remember the dual role of **damper / amortisseur windings** (start + stop hunting) AND **revolving field** (stationary HV stator) for large alternators!",
      "trap": "Choice A flips under/over-excitation; Choice C flips revolving-field design; Choice D forgets a synchronous motor's speed can ONLY be changed by changing supply **frequency $f$**!",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Synchronous Machines Concept"
      ]
    }
  ]
});
