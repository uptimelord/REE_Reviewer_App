window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_esas03_08_thermo_fluids",
  "title": "ESAS 03 & 08: Thermodynamics & Fluid Mechanics",
  "shortTitle": "ESAS 03/08: Thermo & Fluids",
  "subject": "ESAS",
  "recommendedMinutes": 55,
  "description": "30 Python-verified high-yield board items covering ESAS 03 Thermodynamics (16) and ESAS 08 Fluid Mechanics (14): temperature scale traps, 1st & 2nd laws, SFEE nozzles, calorimetry boiling plateau, all 5 ideal gas processes, throttling, entropy, Carnot engines/COP, Otto cycle, heat transfer, bulk modulus, viscosity, hydrostatics, vacuum gauges, Pascal press, buoyancy, continuity d² trap, Bernoulli, Torricelli, EGL/HGL, Reynolds/Darcy-Weisbach, pumps, cavitation, and axial-flow turbines.",
  "codes": {
    "Thermodynamics & Fluid Mechanics": "ESAS 03/08"
  },
  "questions": [
    {
      "id": "es38-01",
      "number": 1,
      "subtopic": "Temperature Scales & ΔT",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Temperature Scales & ΔT"
      ],
      "category": "Computation",
      "twistType": "Temperature-Change Offset Trap",
      "sourceTag": "Excel ESAS 03 Q35",
      "prompt": "During a full-load heat run, a transformer's top-oil temperature **rises by $15^\\circ\\text{C}$**. What is this temperature rise in **degrees Rankine ($^\\circ\\text{R}$)**?",
      "choices": [
        "$15^\\circ\\text{R}$",
        "$27^\\circ\\text{R}$",
        "$59^\\circ\\text{R}$",
        "$486.67^\\circ\\text{R}$"
      ],
      "answerIndex": 1,
      "solution": "Because this is a **temperature change ($\\Delta T$)**—not a thermometer reading—additive offsets ($+32$ and $+459.67$) cancel out! Each $1^\\circ\\text{C}$ step equals $1.8^\\circ\\text{F} = 1.8^\\circ\\text{R}$: $$\\Delta T(^\\circ\\text{R}) = 1.8\\,\\Delta T(^\\circ\\text{C}) = 1.8(15) = 27^\\circ\\text{R}$$",
      "calculatorTip": "For any $\\Delta T$: Celsius = Kelvin, Fahrenheit = Rankine, and $\\Delta T(^\\circ\\text{F or }^\\circ\\text{R}) = 1.8\\,\\Delta T(^\\circ\\text{C or K})$. Never add $32$ or $459.67$ to a change!",
      "trap": "Choice C ($59$) adds $+32$ as if converting a reading to $^\\circ\\text{F}$; Choice D ($486.67$) adds $+459.67$; Choice A ($15$) confuses Rankine with Kelvin."
    },
    {
      "id": "es38-02",
      "number": 2,
      "subtopic": "Laws of Thermodynamics",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Laws of Thermodynamics"
      ],
      "category": "Concept/Twist",
      "twistType": "First vs. Second Law PMM Trap",
      "sourceTag": "Excel ESAS 03 Q48",
      "prompt": "An inventor claims to have built a cyclic heat engine that outputs **$500\\text{ J}$ of work** and rejects **$200\\text{ J}$ of exhaust heat** every cycle while taking in **ZERO heat energy** from any source. Which law of thermodynamics does this device violate first and most directly?",
      "choices": [
        "Zeroth Law of Thermodynamics",
        "Third Law of Thermodynamics",
        "First Law of Thermodynamics",
        "Second Law of Thermodynamics only"
      ],
      "answerIndex": 2,
      "solution": "In a complete cycle, $\\Delta U = 0$, so the **First Law** (conservation of energy) requires $Q_{\\text{in}} = W_{\\text{out}} + Q_{\\text{out}}$. Creating $500\\text{ J}$ of work plus $200\\text{ J}$ of waste heat from **$0\\text{ J}$** of input creates energy out of nothing (**Perpetual Motion Machine of the 1st Kind**), directly violating the **First Law of Thermodynamics**.",
      "calculatorTip": "Quick rule: creating energy from nothing = breaks **1st Law** (PMM1); converting $100\\%$ of heat into work with zero cold sink = breaks **2nd Law** (PMM2).",
      "trap": "Students see 'heat engine' and reflexively pick the Second Law (Choice D)—always check whether energy is even conserved first!"
    },
    {
      "id": "es38-03",
      "number": 3,
      "subtopic": "Closed-System First Law",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Closed-System First Law"
      ],
      "category": "Computation",
      "twistType": "Work-ON vs. Work-BY Sign Trap",
      "sourceTag": "Excel ESAS 03 Q03",
      "prompt": "Through a closed process, the internal energy of a confined gas **increases by $560\\text{ J}$**. If the surroundings do **$320\\text{ J}$ of net work ON the gas** (compressing it), how much heat was transferred between the gas and its surroundings?",
      "choices": [
        "$240\\text{ J}$ absorbed by the gas",
        "$240\\text{ J}$ released by the gas",
        "$880\\text{ J}$ absorbed by the gas",
        "$880\\text{ J}$ released by the gas"
      ],
      "answerIndex": 0,
      "solution": "Work done **ON** the gas adds energy to the gas ($W_{\\text{by}} = -320\\text{ J}$, or $W_{\\text{on}} = +320\\text{ J}$). From the First Law ($\\Delta U = Q - W_{\\text{by}} = Q + W_{\\text{on}}$): $$Q = \\Delta U - W_{\\text{on}} = 560 - 320 = +240\\text{ J}$$ Because $Q$ is positive, **$240\\text{ J}$ of heat was absorbed** by the gas.",
      "calculatorTip": "Intuition check: the gas gained $560\\text{ J}$ total, and compression already supplied $320\\text{ J}$ of that—so heat only had to add the remaining $560 - 320 = 240\\text{ J}$!",
      "trap": "Choice C ($880\\text{ J}$) mistakenly treats $320\\text{ J}$ as work done BY the gas and adds $560 + 320$!"
    },
    {
      "id": "es38-04",
      "number": 4,
      "subtopic": "Steady-Flow Energy Equation",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Steady-Flow Energy Equation"
      ],
      "category": "Engineering Application",
      "twistType": "kJ/kg to J/kg Unit Trap",
      "sourceTag": "ESAS 03 Core",
      "prompt": "Steam enters a well-insulated (adiabatic) turbine nozzle at negligible velocity ($v_1 \\approx 0$) and undergoes an enthalpy drop of **$h_1 - h_2 = 72\\text{ kJ/kg}$**. What is the steam exit speed $v_2$?",
      "choices": [
        "$12.00\\text{ m/s}$",
        "$268.33\\text{ m/s}$",
        "$536.66\\text{ m/s}$",
        "$379.47\\text{ m/s}$"
      ],
      "answerIndex": 3,
      "solution": "For an adiabatic nozzle ($q = 0, w_s = 0, \\Delta z \\approx 0, v_1 \\approx 0$), the Steady-Flow Energy Equation gives $\\tfrac{1}{2}v_2^2 = h_1 - h_2$. Convert $\\text{kJ/kg}$ to $\\text{J/kg}$ ($\\times 1{,}000$) first! $$v_2 = \\sqrt{2(h_1 - h_2)} = \\sqrt{2(72{,}000)} = \\sqrt{144{,}000} = 379.47\\text{ m/s}$$",
      "calculatorTip": "Memorize $v_2 = \\sqrt{2{,}000\\,\\Delta h(\\text{kJ/kg})}$! Press `√(2000 × 72) = 379.47`.",
      "trap": "Choice A ($12.00\\text{ m/s} = \\sqrt{144}$) forgets to convert kJ/kg to J/kg (off by $\\sqrt{1000}$!); Choice B ($268.33$) drops the factor of `2`."
    },
    {
      "id": "es38-05",
      "number": 5,
      "subtopic": "Sensible & Latent Heat",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Sensible & Latent Heat"
      ],
      "category": "Computation",
      "twistType": "Phase-Change Boiling Plateau Trap",
      "sourceTag": "Excel ESAS 03 Q19",
      "prompt": "A container holds **$200\\text{ g}$ ($0.20\\text{ kg}$)** of liquid water at **$20^\\circ\\text{C}$** ($c = 4.186\\text{ kJ/(kg}\\cdot^\\circ\\text{C)}$, boiling point $100^\\circ\\text{C}$, $L_v = 2{,}260\\text{ kJ/kg}$). If the water absorbs **$120\\text{ kJ}$** of heat at $1\\text{ atm}$, what is its **final temperature**?",
      "choices": [
        "$163.3^\\circ\\text{C}$",
        "$100.0^\\circ\\text{C}$",
        "$120.0^\\circ\\text{C}$",
        "$86.5^\\circ\\text{C}$"
      ],
      "answerIndex": 1,
      "solution": "First check how much heat is needed just to reach $100^\\circ\\text{C}$: $$Q_s = m c \\Delta T = (0.20)(4.186)(100 - 20) = 66.98\\text{ kJ}$$ That leaves $120 - 66.98 = 53.02\\text{ kJ}$ to start boiling the water. Completely boiling $0.20\\text{ kg}$ would require $Q_L = (0.20)(2{,}260) = 452\\text{ kJ}$. Because $53.02 < 452\\text{ kJ}$, only part of the water boils and the mixture stays stuck at **$100.0^\\circ\\text{C}$**!",
      "calculatorTip": "Always test `Q_to_100 = m c (100 - T1)` and `Q_boil = m Lv` BEFORE solving for final temperature across a phase boundary!",
      "trap": "Choice A ($163.3^\\circ\\text{C}$) blindly solves $120 = 0.20(4.186)(T_f - 20)$, completely ignoring that water boils at $100^\\circ\\text{C}$!"
    },
    {
      "id": "es38-06",
      "number": 6,
      "subtopic": "Ideal Gas Specific Heats",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Specific Heats"
      ],
      "category": "Computation",
      "twistType": "cp vs. cv Substitution Trap",
      "sourceTag": "Excel ESAS 03 Q25",
      "prompt": "For oxygen gas ($\\text{O}_2$), molar constant-volume specific heat is **$\\bar{c}_v = 20.8\\text{ J/(mol}\\cdot\\text{K)}$** (with $R_u = 8.314\\text{ J/(mol}\\cdot\\text{K)}$). If **$0.50\\text{ mol}$** of $\\text{O}_2$ absorbs **$1{,}000\\text{ J}$** of heat at **constant pressure**, what is its temperature rise $\\Delta T$?",
      "choices": [
        "$96.2\\text{ K}$",
        "$34.3\\text{ K}$",
        "$68.7\\text{ K}$",
        "$160.2\\text{ K}$"
      ],
      "answerIndex": 2,
      "solution": "Because heating occurs at **constant pressure**, we need $\\bar{c}_p = \\bar{c}_v + R_u$: $$\\bar{c}_p = 20.8 + 8.314 = 29.114\\text{ J/(mol}\\cdot\\text{K)}$$ Now solve $Q = n \\bar{c}_p \\Delta T$: $$\\Delta T = \\frac{1{,}000}{(0.50)(29.114)} = 68.70\\text{ K} \\approx 68.7\\text{ K}$$",
      "calculatorTip": "Press `1000 ÷ (0.5 × (20.8 + 8.314)) = 68.7`. Always expect a SMALLER $\\Delta T$ at constant pressure than at constant volume because some heat becomes expansion work!",
      "trap": "Choice A ($96.2\\text{ K}$) plugs $\\bar{c}_v = 20.8$ directly (that's the constant-volume answer!); Choice B ($34.3\\text{ K}$) forgets $n = 0.50\\text{ mol}$; Choice D subtracts $R_u$ instead of adding."
    },
    {
      "id": "es38-07",
      "number": 7,
      "subtopic": "Ideal Gas Processes: Isobaric",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes: Isobaric"
      ],
      "category": "Computation",
      "twistType": "Work vs. Heat vs. Internal Energy",
      "sourceTag": "ESAS 03 Core",
      "prompt": "Exactly **$2.0\\text{ kg}$** of air ($R = 0.287$, $c_v = 0.718$, $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$) expands inside a frictionless weighted cylinder at **constant pressure** from **$300\\text{ K}$** to **$450\\text{ K}$**. How much **boundary work ($W$)** does the air perform?",
      "choices": [
        "$86.1\\text{ kJ}$",
        "$301.5\\text{ kJ}$",
        "$215.4\\text{ kJ}$",
        "$43.1\\text{ kJ}$"
      ],
      "answerIndex": 0,
      "solution": "For an isobaric (constant-$P$) ideal-gas process, boundary work is $W = P(V_2 - V_1) = m R (T_2 - T_1)$: $$W = (2.0)(0.287)(450 - 300) = (0.574)(150) = 86.1\\text{ kJ}$$ (Check via 1st Law: $Q = m c_p \\Delta T = 301.5\\text{ kJ}$, $\\Delta U = m c_v \\Delta T = 215.4\\text{ kJ}$, and $Q - \\Delta U = 86.1\\text{ kJ}$!)",
      "calculatorTip": "Memorize the three isobaric partners: `W = m R ΔT`, `ΔU = m cv ΔT`, `Q = m cp ΔT`. Notice $W + \\Delta U = Q$ always checks your arithmetic!",
      "trap": "Choice B ($301.5\\text{ kJ}$) is the total heat added $Q$; Choice C ($215.4\\text{ kJ}$) is internal energy rise $\\Delta U$; Choice D ($43.1\\text{ kJ}$) forgets the $2.0\\text{ kg}$ mass."
    },
    {
      "id": "es38-08",
      "number": 8,
      "subtopic": "Ideal Gas Processes: Isothermal",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes: Isothermal"
      ],
      "category": "Computation",
      "twistType": "Natural Log vs. Base-10 Log Trap",
      "sourceTag": "ESAS 03 Core",
      "prompt": "An ideal gas initially at **$P_1 = 300\\text{ kPa}$** and **$V_1 = 0.25\\text{ m}^3$** expands **isothermally** (constant temperature) until its volume reaches **$V_2 = 0.75\\text{ m}^3$**. How much work is done by the gas?",
      "choices": [
        "$35.78\\text{ kJ}$",
        "$150.00\\text{ kJ}$",
        "$225.00\\text{ kJ}$",
        "$82.40\\text{ kJ}$"
      ],
      "answerIndex": 3,
      "solution": "For a reversible isothermal ideal-gas expansion, pressure drops along a hyperbola ($PV = \\text{const}$), so work uses the **natural logarithm (`ln`)**: $$W = P_1 V_1 \\ln\\!\\left(\\frac{V_2}{V_1}\\right) = (300)(0.25)\\ln\\!\\left(\\frac{0.75}{0.25}\\right) = 75\\ln(3) = 82.40\\text{ kJ}$$",
      "calculatorTip": "Press `300 × 0.25 × ln(3) = 82.40`. Remember $\\text{kPa} \\times \\text{m}^3 = \\text{kJ}$ directly, and ALWAYS use `ln`, never `log`!",
      "trap": "Choice A ($35.78\\text{ kJ}$) uses base-10 $\\log_{10}(3)$ instead of $\\ln(3)$; Choice B ($150\\text{ kJ}$) treats pressure as constant ($P_1 \\Delta V$)."
    },
    {
      "id": "es38-09",
      "number": 9,
      "subtopic": "Ideal Gas Processes: Isentropic",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes: Isentropic"
      ],
      "category": "Engineering Application",
      "twistType": "Isentropic Exponent & Kelvin Trap",
      "sourceTag": "ESAS 03 Core",
      "prompt": "Air ($k = 1.4$) enters a gas-turbine compressor at **$27^\\circ\\text{C}$** and is compressed **isentropically** across a pressure ratio of **$P_2 / P_1 = 6$**. Using $T(\\text{K}) = {}^\\circ\\text{C} + 273$, what is the discharge temperature in **$^\\circ\\text{C}$**?",
      "choices": [
        "$45.0^\\circ\\text{C}$",
        "$227.6^\\circ\\text{C}$",
        "$341.3^\\circ\\text{C}$",
        "$500.6^\\circ\\text{C}$"
      ],
      "answerIndex": 1,
      "solution": "Convert $T_1$ to Kelvin first: $T_1 = 27 + 273 = 300\\text{ K}$. Apply the isentropic $T$–$P$ relation with exponent $(k - 1)/k = 0.4/1.4$: $$T_2 = T_1\\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = 300(6)^{0.4/1.4} = 500.55\\text{ K}$$ Subtract $273$ to return to Celsius: $T_2 = 500.55 - 273 = 227.55^\\circ\\text{C} \\approx 227.6^\\circ\\text{C}$.",
      "calculatorTip": "Type `300 × 6^(0.4 ÷ 1.4) - 273 = 227.55`. Watch the final unit requested (`°C` vs `K`)!",
      "trap": "Choice A ($45.0^\\circ\\text{C}$) plugs $27^\\circ\\text{C}$ directly instead of $300\\text{ K}$; Choice C ($341.3^\\circ\\text{C}$) uses exponent $k-1 = 0.4$ (volume ratio exponent!) instead of $(k-1)/k$; Choice D ($500.6$) forgets to convert back from Kelvin."
    },
    {
      "id": "es38-10",
      "number": 10,
      "subtopic": "Polytropic & Throttling Processes",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Polytropic & Throttling Processes"
      ],
      "category": "Concept/Twist",
      "twistType": "Isenthalpic vs. Isentropic Trap",
      "sourceTag": "Excel Thermo Notes p.5",
      "prompt": "High-pressure refrigerant passes through an insulated **throttling (expansion) valve** in an air-conditioning unit, experiencing a large pressure drop with no shaft work and negligible velocity change. Which pair of statements is **TRUE** about this throttling process?",
      "choices": [
        "Enthalpy stays constant ($h_1 = h_2$) and entropy increases ($\\Delta S > 0$).",
        "Entropy stays constant ($\\Delta S = 0$) and enthalpy drops sharply.",
        "Internal energy and pressure both remain constant.",
        "Both enthalpy and entropy remain strictly constant."
      ],
      "answerIndex": 0,
      "solution": "From the Steady-Flow Energy Equation with $q = 0$, $w_s = 0$, and negligible $\\Delta\\text{KE}/\\Delta\\text{PE}$, a throttling valve keeps **enthalpy constant ($h_1 = h_2$, isenthalpic)**. Because throttling involves violent friction and pressure loss, it is **highly irreversible**, so **entropy strictly increases ($\\Delta S > 0$)**.",
      "calculatorTip": "Memorize the AC expansion-valve signature: **Throttling = Constant Enthalpy ($h_1 = h_2$) + Pressure Drop + Irreversible ($\\Delta S > 0$)**!",
      "trap": "Choice B & D confuse 'adiabatic' ($Q = 0$) with 'isentropic' ($\\Delta S = 0$). Only a **reversible** adiabatic process is isentropic; throttling is adiabatic yet **irreversible**!"
    },
    {
      "id": "es38-11",
      "number": 11,
      "subtopic": "Entropy Change",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Entropy Change"
      ],
      "category": "Computation",
      "twistType": "Kelvin-Inside-Logarithm Trap",
      "sourceTag": "Excel ESAS 03 Q31",
      "prompt": "What is the **change in entropy ($\\Delta S$)** when **$2.0\\text{ kg}$** of pressurized liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) is heated from **$27^\\circ\\text{C}$** to **$127^\\circ\\text{C}$** without boiling? (Use $T(\\text{K}) = {}^\\circ\\text{C} + 273$.)",
      "choices": [
        "$12.96\\text{ kJ/K}$",
        "$1.05\\text{ kJ/K}$",
        "$2.41\\text{ kJ/K}$",
        "$1.20\\text{ kJ/K}$"
      ],
      "answerIndex": 2,
      "solution": "Convert both temperatures to **Kelvin**: $T_1 = 27 + 273 = 300\\text{ K}$ and $T_2 = 127 + 273 = 400\\text{ K}$. Apply $\\Delta S = m c \\ln(T_2/T_1)$: $$\\Delta S = (2.0)(4.186)\\ln\\!\\left(\\frac{400}{300}\\right) = 8.372 \\times 0.28768 = 2.41\\text{ kJ/K}$$",
      "calculatorTip": "Press `2 × 4.186 × ln(400 ÷ 300) = 2.41`. Always convert BOTH endpoints to Kelvin before taking the ratio!",
      "trap": "Choice A ($12.96$) uses raw Celsius $\\ln(127/27)$; Choice B ($1.05$) presses base-10 `log` instead of `ln`; Choice D ($1.20$) forgets $m = 2.0\\text{ kg}$."
    },
    {
      "id": "es38-12",
      "number": 12,
      "subtopic": "Carnot Heat Engine",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Carnot Heat Engine"
      ],
      "category": "Computation",
      "twistType": "Celsius vs. Kelvin Carnot Trap",
      "sourceTag": "Excel ESAS 03 Q30",
      "prompt": "An ideal Carnot heat engine receives **$1{,}200\\text{ kJ}$** of heat per cycle from a furnace at **$527^\\circ\\text{C}$** and rejects waste heat to ambient air at **$27^\\circ\\text{C}$**. Using $T(\\text{K}) = {}^\\circ\\text{C} + 273$, how much **net work** does it produce per cycle?",
      "choices": [
        "$450\\text{ kJ}$",
        "$1{,}138.5\\text{ kJ}$",
        "$600\\text{ kJ}$",
        "$750\\text{ kJ}$"
      ],
      "answerIndex": 3,
      "solution": "Convert reservoir temperatures to **Kelvin**: $T_H = 527 + 273 = 800\\text{ K}$ and $T_L = 27 + 273 = 300\\text{ K}$. Carnot efficiency is: $$\\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H} = 1 - \\frac{300}{800} = 0.625 \\text{ (or } 62.5\\%\\text{)}$$ Net work output per cycle: $$W_{\\text{net}} = \\eta_{\\text{Carnot}}\\,Q_H = 0.625(1{,}200) = 750\\text{ kJ}$$",
      "calculatorTip": "Type `(1 - 300 ÷ 800) × 1200 = 750`. Check that $W_{\\text{net}} + Q_L = 750 + 450 = 1{,}200\\text{ kJ}$!",
      "trap": "Choice A ($450\\text{ kJ}$) is the **rejected waste heat** $Q_L$, not work output; Choice B ($1{,}138.5\\text{ kJ}$) plugs raw Celsius $1 - 27/527$!"
    },
    {
      "id": "es38-13",
      "number": 13,
      "subtopic": "Refrigerators & Heat Pumps",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Refrigerators & Heat Pumps"
      ],
      "category": "Engineering Application",
      "twistType": "COP_R vs. COP_HP Trap",
      "sourceTag": "ESAS 03 Core",
      "prompt": "An ideal Carnot refrigeration unit maintains a cold storage room at **$-3^\\circ\\text{C}$** while rejecting heat outdoors at **$37^\\circ\\text{C}$**. If the compressor draws **$4.0\\text{ kW}$** of mechanical power, what is the **cooling rate ($Q_L$)** removed from the cold room? (Use $T(\\text{K}) = {}^\\circ\\text{C} + 273$.)",
      "choices": [
        "$27.0\\text{ kW}$",
        "$31.0\\text{ kW}$",
        "$3.48\\text{ kW}$",
        "$0.59\\text{ kW}$"
      ],
      "answerIndex": 0,
      "solution": "Convert temperatures to Kelvin: $T_L = -3 + 273 = 270\\text{ K}$ and $T_H = 37 + 273 = 310\\text{ K}$. For a **refrigerator**, the desired effect is cold-side heat removal $Q_L$: $$\\text{COP}_R = \\frac{T_L}{T_H - T_L} = \\frac{270}{310 - 270} = \\frac{270}{40} = 6.75$$ Multiply by compressor work input: $$\\dot{Q}_L = \\text{COP}_R \\times \\dot{W} = 6.75 \\times 4.0 = 27.0\\text{ kW}$$",
      "calculatorTip": "Press `(270 ÷ 40) × 4 = 27.0`. Remember $\\dot{Q}_H = \\dot{Q}_L + \\dot{W} = 27 + 4 = 31\\text{ kW}$ goes outside!",
      "trap": "Choice B ($31.0\\text{ kW}$) uses $\\text{COP}_{HP} = T_H/(T_H - T_L) = 7.75$ (which gives heat rejected to the hot side, NOT cooling removed from the cold room!)."
    },
    {
      "id": "es38-14",
      "number": 14,
      "subtopic": "Power Cycles (Otto / Brayton)",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Power Cycles (Otto / Brayton)"
      ],
      "category": "Computation",
      "twistType": "Otto vs. Brayton Exponent Trap",
      "sourceTag": "ESAS 03 Core",
      "prompt": "An air-standard **Otto cycle** (spark-ignition engine) operates with a compression ratio of **$r = 9$** and specific heat ratio **$k = 1.4$**. What is its ideal thermal efficiency?",
      "choices": [
        "$46.62\\%$",
        "$58.48\\%$",
        "$88.89\\%$",
        "$41.52\\%$"
      ],
      "answerIndex": 1,
      "solution": "For an air-standard Otto cycle, thermal efficiency depends ONLY on compression ratio $r$ and $k$: $$\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{k - 1}} = 1 - \\frac{1}{9^{1.4 - 1}} = 1 - \\frac{1}{9^{0.4}} = 1 - 0.4152 = 0.5848 = 58.48\\%$$",
      "calculatorTip": "Press `1 - 9^(-0.4) = 0.5848` $\\to$ `58.48%`. Notice volume ratio $r$ uses exponent `k - 1`, whereas Brayton pressure ratio $r_p$ uses `(k - 1)/k`!",
      "trap": "Choice A ($46.62\\%$) accidentally uses the Brayton exponent $(k-1)/k = 0.2857$; Choice C ($88.89\\%$) drops the exponent; Choice D ($41.52\\%$) reports $1/r^{k-1}$ without subtracting from $1$."
    },
    {
      "id": "es38-15",
      "number": 15,
      "subtopic": "Heat Transfer: Conduction",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Conduction"
      ],
      "category": "Engineering Application",
      "twistType": "Series Thermal Resistance Trap",
      "sourceTag": "Excel Thermo Notes p.3",
      "prompt": "A flat cold-room wall of area **$A = 5.0\\text{ m}^2$** consists of two layers bonded tightly in series: Layer 1 ($L_1 = 0.10\\text{ m}$, $k_1 = 0.50\\text{ W/(m}\\cdot\\text{K)}$) and Layer 2 ($L_2 = 0.05\\text{ m}$, $k_2 = 0.25\\text{ W/(m}\\cdot\\text{K)}$). If the temperature difference across the entire composite wall is **$\\Delta T = 40^\\circ\\text{C}$**, what is the steady rate of heat conduction $\\dot{Q}$?",
      "choices": [
        "$2{,}000\\text{ W}$",
        "$1{,}000\\text{ W}$",
        "$500\\text{ W}$",
        "$250\\text{ W}$"
      ],
      "answerIndex": 2,
      "solution": "Layers in series add their **thermal resistances** ($R_{\\text{th}} = L / (kA)$), just like electrical resistors in series: $$R_1 = \\frac{0.10}{(0.50)(5.0)} = 0.04\\text{ K/W}, \\qquad R_2 = \\frac{0.05}{(0.25)(5.0)} = 0.04\\text{ K/W}$$ $$R_{\\text{tot}} = 0.04 + 0.04 = 0.08\\text{ K/W} \\implies \\dot{Q} = \\frac{\\Delta T}{R_{\\text{tot}}} = \\frac{40}{0.08} = 500\\text{ W}$$",
      "calculatorTip": "Treat heat conduction exactly like Ohm's Law: `Q_dot = ΔT ÷ (R1 + R2)` where each layer has `R = L ÷ (k × A)`!",
      "trap": "Choice A ($2{,}000\\text{ W}$) computes each layer separately with the full $40^\\circ\\text{C}$ and adds them (parallel mistake!); Choice B ($1{,}000\\text{ W}$) ignores the second layer."
    },
    {
      "id": "es38-16",
      "number": 16,
      "subtopic": "Heat Transfer: Radiation",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Radiation"
      ],
      "category": "Concept/Twist",
      "twistType": "Stefan-Boltzmann T⁴ & Kelvin Trap",
      "sourceTag": "Excel Thermo Notes p.3",
      "prompt": "A blackbody heating element warms from **$27^\\circ\\text{C}$** to **$327^\\circ\\text{C}$**. By what factor does its total radiated electromagnetic power ($P = \\sigma A T^4$) increase?",
      "choices": [
        "Increases by a factor of $2$",
        "Increases by a factor of $4$",
        "Increases by a factor of $8$",
        "Increases by a factor of $16$"
      ],
      "answerIndex": 3,
      "solution": "Stefan–Boltzmann radiation scales with the **4th power of ABSOLUTE (Kelvin) temperature**. Converting first: $T_1 = 27 + 273 = 300\\text{ K}$ and $T_2 = 327 + 273 = 600\\text{ K}$ ($2\\times$ Kelvin temperature!). Therefore: $$\\frac{P_2}{P_1} = \\left(\\frac{600}{300}\\right)^4 = 2^4 = 16$$",
      "calculatorTip": "Always convert $^\\circ\\text{C} \\to \\text{K}$ FIRST! Doubling Kelvin temperature multiplies radiant power by $2^4 = 16\\times$.",
      "trap": "Choice A ($2\\times$) forgets the 4th power; Choice B ($4\\times$) squares instead of raising to the 4th power."
    },
    {
      "id": "es38-17",
      "number": 17,
      "subtopic": "Fluid Properties & Bulk Modulus",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Fluid Properties & Bulk Modulus"
      ],
      "category": "Computation",
      "twistType": "Delta-P vs. Final-P Trap",
      "sourceTag": "Excel ESAS 08 Q03",
      "prompt": "Hydraulic oil inside a test cylinder occupies **$1{,}000\\text{ cm}^3$** at **$1.0\\text{ MPa}$** and compresses to **$996\\text{ cm}^3$** when pressure increases to **$3.0\\text{ MPa}$**. What is the liquid's **bulk modulus of elasticity ($K$)**?",
      "choices": [
        "$500\\text{ MPa}$",
        "$750\\text{ MPa}$",
        "$250\\text{ MPa}$",
        "$1{,}000\\text{ MPa}$"
      ],
      "answerIndex": 0,
      "solution": "Bulk modulus equals pressure increase divided by fractional volume reduction: $$K = -\\frac{\\Delta P}{\\Delta V / V_1} = -\\frac{3.0 - 1.0}{(996 - 1{,}000) / 1{,}000} = -\\frac{2.0}{-0.004} = 500\\text{ MPa}$$",
      "calculatorTip": "Press `(3 - 1) ÷ (4 ÷ 1000) = 500`. Note that volume units ($\\text{cm}^3$) cancel out cleanly inside $\\Delta V / V_1$!",
      "trap": "Choice B ($750\\text{ MPa}$) plugs final pressure $3.0\\text{ MPa}$ instead of the pressure **change** $\\Delta P = 3.0 - 1.0 = 2.0\\text{ MPa}$!"
    },
    {
      "id": "es38-18",
      "number": 18,
      "subtopic": "Viscosity & Fluid Behavior",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Viscosity & Fluid Behavior"
      ],
      "category": "Concept/Twist",
      "twistType": "Liquid vs. Gas Viscosity Temperature Trap",
      "sourceTag": "Excel ESAS 08 Q11-12",
      "prompt": "How are **kinematic viscosity ($\\nu$)** and **dynamic viscosity ($\\mu$)** related, and what happens to the viscosity of a **liquid** (like transformer oil) versus a **gas** (like air) when temperature rises?",
      "choices": [
        "$\\nu = \\mu \\rho$; heating increases viscosity in both liquids and gases.",
        "$\\nu = \\mu / \\rho$; heating decreases liquid viscosity but increases gas viscosity.",
        "$\\nu = \\mu / \\rho$; heating decreases viscosity in both liquids and gases.",
        "$\\nu = \\rho / \\mu$; heating increases liquid viscosity but decreases gas viscosity."
      ],
      "answerIndex": 1,
      "solution": "Kinematic viscosity divides dynamic viscosity by fluid density: **$\\nu = \\mu / \\rho$** (SI unit $\\text{m}^2/\\text{s}$, US unit $\\text{ft}^2/\\text{s}$). Heating a **liquid** weakens intermolecular cohesion so it flows thinner (**viscosity drops**), whereas heating a **gas** speeds up random molecular collisions transferring momentum between layers (**viscosity rises**).",
      "calculatorTip": "Mental picture: warm pancake syrup pours **faster** (liquid $\\mu \\downarrow$); hot air molecules bounce **wilder** (gas $\\mu \\uparrow$)!",
      "trap": "Choice C wrongly assumes gases thin out like oil when heated; Choice A multiplies by $\\rho$ instead of dividing."
    },
    {
      "id": "es38-19",
      "number": 19,
      "subtopic": "Hydrostatic Pressure",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Hydrostatic Pressure"
      ],
      "category": "Computation",
      "twistType": "Multi-Layer Specific Gravity Trap",
      "sourceTag": "Excel ESAS 08 Q05",
      "prompt": "An open storage tank holds **$4.0\\text{ m}$ of water** ($\\gamma_w = 9.81\\text{ kN/m}^3$) covered by a floating layer of **$2.5\\text{ m}$ of oil** ($\\text{SG} = 0.80$). What is the **gauge pressure** at the bottom of the tank?",
      "choices": [
        "$63.77\\text{ kPa}$",
        "$39.24\\text{ kPa}$",
        "$58.86\\text{ kPa}$",
        "$55.92\\text{ kPa}$"
      ],
      "answerIndex": 2,
      "solution": "Add the hydrostatic pressure $\\gamma h$ of each stacked liquid layer from top to bottom: $$P_{\\text{bot}} = \\gamma_{\\text{oil}} h_{\\text{oil}} + \\gamma_w h_w = (0.80 \\times 9.81)(2.5) + (9.81)(4.0)$$ $$P_{\\text{bot}} = 19.62 + 39.24 = 58.86\\text{ kPa}$$",
      "calculatorTip": "Factor out $9.81$ to type fast: `9.81 × (0.80 × 2.5 + 4.0) = 9.81 × 6.0 = 58.86 kPa`!",
      "trap": "Choice A ($63.77\\text{ kPa}$) forgets $\\text{SG} = 0.80$ on the oil; Choice B ($39.24\\text{ kPa}$) ignores the oil weight on top; Choice D ($55.92\\text{ kPa}$) swaps the two layer depths."
    },
    {
      "id": "es38-20",
      "number": 20,
      "subtopic": "Manometers & Vacuum Pressure",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Manometers & Vacuum Pressure"
      ],
      "category": "Computation",
      "twistType": "Vacuum-Gauge Sign Trap",
      "sourceTag": "Excel ESAS 08 Q08",
      "prompt": "Local atmospheric pressure is **$100.0\\text{ kPa}$ abs**, and a mercury manometer on a steam condenser reads **$300\\text{ mmHg}$ vacuum** ($\\text{SG}_{\\text{Hg}} = 13.6$, $\\gamma_w = 9.81\\text{ kN/m}^3$). What is the **absolute pressure** inside the condenser?",
      "choices": [
        "$140.02\\text{ kPa}$",
        "$40.02\\text{ kPa}$",
        "$97.06\\text{ kPa}$",
        "$59.98\\text{ kPa}$"
      ],
      "answerIndex": 3,
      "solution": "First convert $300\\text{ mmHg} = 0.30\\text{ m}$ of mercury into kPa: $$P_{\\text{vac}} = \\gamma_{\\text{Hg}} h = (13.6 \\times 9.81)(0.30) = 40.02\\text{ kPa}$$ Because it is a **vacuum** reading (below atmosphere), **subtract** it from $P_{\\text{atm}}$: $$P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}} = 100.0 - 40.02 = 59.98\\text{ kPa}$$",
      "calculatorTip": "Type `100 - 13.6 × 9.81 × 0.30 = 59.98`. Vacuum ALWAYS means below atmospheric pressure!",
      "trap": "Choice A ($140.02\\text{ kPa}$) adds the vacuum gauge instead of subtracting it; Choice B ($40.02\\text{ kPa}$) stops at $P_{\\text{vac}}$; Choice C ($97.06\\text{ kPa}$) forgets mercury's $\\text{SG} = 13.6$."
    },
    {
      "id": "es38-21",
      "number": 21,
      "subtopic": "Pascal's Law & Hydraulics",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Pascal's Law & Hydraulics"
      ],
      "category": "Computation",
      "twistType": "Circular Piston Diameter² Trap",
      "sourceTag": "ESAS 08 Core",
      "prompt": "A hydraulic cable-crimping press uses a small circular input piston of diameter **$d_1 = 20\\text{ mm}$** and a large circular ram piston of diameter **$d_2 = 100\\text{ mm}$**. If you push on the small piston with **$F_1 = 150\\text{ N}$**, what output force $F_2$ does the large ram exert?",
      "choices": [
        "$3{,}750\\text{ N}$",
        "$750\\text{ N}$",
        "$1{,}875\\text{ N}$",
        "$6\\text{ N}$"
      ],
      "answerIndex": 0,
      "solution": "By **Pascal's Law**, pressure transmits equally ($F_1/A_1 = F_2/A_2$). Because circular area scales with diameter **squared** ($A = \\tfrac{\\pi}{4}d^2$): $$F_2 = F_1\\left(\\frac{d_2}{d_1}\\right)^2 = 150\\left(\\frac{100}{20}\\right)^2 = 150(25) = 3{,}750\\text{ N}$$",
      "calculatorTip": "Press `150 × (100 ÷ 20)^2 = 3750`. Remember: $5\\times$ wider piston = $25\\times$ bigger area = $25\\times$ bigger force!",
      "trap": "Choice B ($750\\text{ N}$) forgets to square the diameter ratio ($150 \\times 5$); Choice D ($6\\text{ N}$) inverts the ratio."
    },
    {
      "id": "es38-22",
      "number": 22,
      "subtopic": "Buoyancy & Archimedes' Principle",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Buoyancy & Archimedes' Principle"
      ],
      "category": "Computation",
      "twistType": "Exposed vs. Submerged % Trap",
      "sourceTag": "Excel ESAS 08 Q13",
      "prompt": "A sealed fiberglass marine buoy has an overall specific gravity of **$\\text{SG} = 0.85$** and floats freely in seawater (**$\\text{SG} = 1.02$**). What percentage of the buoy's total volume remains **exposed above the waterline**?",
      "choices": [
        "$83.33\\%$",
        "$16.67\\%$",
        "$17.00\\%$",
        "$15.00\\%$"
      ],
      "answerIndex": 1,
      "solution": "For a floating object ($F_B = W$), the **submerged** fraction is $\\text{SG}_{\\text{obj}} / \\text{SG}_{\\text{sea}}$: $$\\frac{V_{\\text{sub}}}{V_{\\text{tot}}} = \\frac{0.85}{1.02} = 0.8333 \\text{ (or } 83.33\\%\\text{)}$$ Therefore the **exposed** percentage above water is: $$\\%\\text{ Exposed} = 100\\% - 83.33\\% = 16.67\\%$$",
      "calculatorTip": "Press `(1 - 0.85 ÷ 1.02) × 100 = 16.67%`. Double-check whether the question asks for **submerged** or **exposed**!",
      "trap": "Choice A ($83.33\\%$) is the **submerged** percentage; Choice C ($17.00\\%$) just subtracts $1.02 - 0.85$ without dividing by $1.02$; Choice D ($15.00\\%$) uses freshwater ($\\text{SG} = 1.00$) instead of seawater."
    },
    {
      "id": "es38-23",
      "number": 23,
      "subtopic": "Continuity Equation",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Continuity Equation"
      ],
      "category": "Computation",
      "twistType": "Circular Pipe Diameter² Velocity Trap",
      "sourceTag": "Excel ESAS 08 Q06",
      "prompt": "Cooling water flows steadily at **$v_1 = 1.5\\text{ m/s}$** through a circular pipe of inner diameter **$d_1 = 120\\text{ mm}$**, which smoothly tapers down to **$d_2 = 40\\text{ mm}$**. What is the water velocity $v_2$ in the narrower pipe?",
      "choices": [
        "$4.5\\text{ m/s}$",
        "$9.0\\text{ m/s}$",
        "$13.5\\text{ m/s}$",
        "$0.17\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "By the **Continuity Equation** ($Q = A_1 v_1 = A_2 v_2$) for circular pipes ($A = \\tfrac{\\pi}{4}d^2$), velocity varies inversely with diameter **SQUARED**: $$v_2 = v_1\\left(\\frac{d_1}{d_2}\\right)^2 = 1.5\\left(\\frac{120}{40}\\right)^2 = 1.5(3^2) = 1.5(9) = 13.5\\text{ m/s}$$",
      "calculatorTip": "Press `1.5 × (120 ÷ 40)^2 = 13.5`. Cutting diameter to $1/3$ shrinks area to $1/9$, so speed multiplies by **$9\\times$**!",
      "trap": "Choice A ($4.5\\text{ m/s}$) forgets to square the diameter ratio ($1.5 \\times 3$); Choice D ($0.17\\text{ m/s}$) slows the water down in the tighter pipe!"
    },
    {
      "id": "es38-24",
      "number": 24,
      "subtopic": "Bernoulli's Equation",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Bernoulli's Equation"
      ],
      "category": "Engineering Application",
      "twistType": "Venturi Sign & Half-Factor Trap",
      "sourceTag": "Excel ESAS 08 Q25",
      "prompt": "Water ($\\rho = 1{,}000\\text{ kg/m}^3$) flows frictionlessly through a **horizontal** Venturi reducer. At the wide inlet, $P_1 = 250\\text{ kPa}$ and $v_1 = 2.0\\text{ m/s}$. At the narrow throat, velocity increases to $v_2 = 10.0\\text{ m/s}$. What is the throat pressure $P_2$?",
      "choices": [
        "$298.0\\text{ kPa}$",
        "$154.0\\text{ kPa}$",
        "$218.0\\text{ kPa}$",
        "$202.0\\text{ kPa}$"
      ],
      "answerIndex": 3,
      "solution": "Since the pipe is horizontal ($z_1 = z_2$), **Bernoulli's Equation** (conservation of energy along a streamline) gives: $$P_2 = P_1 + \\frac{1}{2}\\rho\\left(v_1^2 - v_2^2\\right)$$ Watch Pascals $\\to$ kPa ($\\rho = 1{,}000\\text{ kg/m}^3 \\implies \\tfrac{1}{2}\\rho/1{,}000 = 0.5\\text{ kPa}\\cdot\\text{s}^2/\\text{m}^2$): $$P_2 = 250 + 0.5\\left(2^2 - 10^2\\right) = 250 + 0.5(4 - 100) = 250 - 48 = 202.0\\text{ kPa}$$",
      "calculatorTip": "Sanity check: faster water at the throat ALWAYS means **LOWER** pressure! Type `250 - 0.5 × (10^2 - 2^2) = 202`.",
      "trap": "Choice A ($298\\text{ kPa}$) adds dynamic pressure instead of subtracting; Choice B ($154\\text{ kPa}$) drops the $\\tfrac{1}{2}$; Choice C ($218\\text{ kPa}$) computes $(10 - 2)^2 = 64$ instead of $10^2 - 2^2 = 96$!"
    },
    {
      "id": "es38-25",
      "number": 25,
      "subtopic": "Torricelli's Orifice",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Torricelli's Orifice"
      ],
      "category": "Computation",
      "twistType": "Velocity-Coefficient & Factor-of-2 Trap",
      "sourceTag": "ESAS 08 Core",
      "prompt": "Water drains through a side orifice located **$h = 8.0\\text{ m}$** below the free water surface of a large open reservoir. If the orifice has a velocity coefficient of **$C_v = 0.95$**, what is the actual jet velocity leaving the orifice?",
      "choices": [
        "$11.90\\text{ m/s}$",
        "$12.53\\text{ m/s}$",
        "$8.42\\text{ m/s}$",
        "$13.19\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "Apply **Torricelli's Theorem** with velocity coefficient $C_v = 0.95$: $$v = C_v\\sqrt{2 g h} = 0.95\\sqrt{2(9.81)(8.0)} = 0.95(12.528) = 11.90\\text{ m/s}$$",
      "calculatorTip": "Press `0.95 × √(2 × 9.81 × 8) = 11.90`. Real friction always makes actual jet speed slightly LESS than ideal $\\sqrt{2gh}$!",
      "trap": "Choice B ($12.53\\text{ m/s}$) ignores $C_v = 0.95$; Choice C ($8.42\\text{ m/s}$) forgets the `2` inside $\\sqrt{2gh}$; Choice D ($13.19\\text{ m/s}$) divides by $C_v$ instead of multiplying."
    },
    {
      "id": "es38-26",
      "number": 26,
      "subtopic": "EGL, HGL & Fluid Pressure",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "EGL, HGL & Fluid Pressure"
      ],
      "category": "Concept/Twist",
      "twistType": "EGL vs. HGL Definition Trap",
      "sourceTag": "Excel ESAS 08 Q18 & Q21",
      "prompt": "Along a pressurized water pipeline, the elevation to which water rises in an open vertical piezometer tube traces the **Hydraulic Grade Line (HGL)**. What exact physical quantity equals the vertical difference between the **Energy Grade Line (EGL)** and the **HGL**?",
      "choices": [
        "Elevation potential head ($z$)",
        "Kinetic energy / velocity head ($v^2 / 2g$)",
        "Static pressure head ($P / \\gamma$)",
        "Pipe friction head loss ($h_f$)"
      ],
      "answerIndex": 1,
      "solution": "By definition, $\\text{HGL} = \\dfrac{P}{\\gamma} + z$ (piezometer height) while $\\text{EGL} = \\dfrac{P}{\\gamma} + \\dfrac{v^2}{2g} + z$ (total mechanical energy head). Subtracting the two leaves exactly the **velocity (kinetic energy) head $\\dfrac{v^2}{2g}$**!",
      "calculatorTip": "Easy mnemonic: **EGL = HGL + Kinetic Energy ($v^2/2g$)**. Because $v^2/(2g) \\ge 0$, EGL ALWAYS lies at or above HGL!",
      "trap": "Choice C ($P/\\gamma$) is the height of HGL above the pipe centerline, NOT the gap between EGL and HGL; Choice D ($h_f$) is how much EGL drops between two stations."
    },
    {
      "id": "es38-27",
      "number": 27,
      "subtopic": "Reynolds Number & Laminar Flow",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Reynolds Number & Laminar Flow"
      ],
      "category": "Computation",
      "twistType": "Flow Regime & Laminar f = 64/Re",
      "sourceTag": "Excel ESAS 08 Q19-20",
      "prompt": "Lubricating oil ($\\nu = 4.0 \\times 10^{-5}\\text{ m}^2/\\text{s}$) flows at **$v = 0.80\\text{ m/s}$** inside an **$80\\text{ mm}$ ($0.08\\text{ m}$)** diameter pipe. What is the **Reynolds number ($Re$)**, flow regime, and exact Darcy friction factor **$f$**?",
      "choices": [
        "$Re = 1{,}600$ (turbulent); $f$ requires pipe roughness from the Moody chart",
        "$Re = 16{,}000$ (turbulent); $f = 0.004$",
        "$Re = 1{,}600$ (laminar); $f = 0.040$",
        "$Re = 640$ (laminar); $f = 0.100$"
      ],
      "answerIndex": 2,
      "solution": "Compute Reynolds number using kinematic viscosity $\\nu$: $$Re = \\frac{v D}{\\nu} = \\frac{(0.80)(0.08)}{4.0 \\times 10^{-5}} = \\frac{0.064}{4.0 \\times 10^{-5}} = 1{,}600$$ Because $Re = 1{,}600 < 2{,}100$, the flow is **laminar**—so Darcy friction factor depends ONLY on $Re$ (independent of wall roughness!): $$f = \\frac{64}{Re} = \\frac{64}{1{,}600} = 0.040$$",
      "calculatorTip": "Press `0.8 × 0.08 ÷ 4e-5 = 1600`, then `64 ÷ Ans = 0.04`. Remember: **laminar ($Re < 2100$) $\\implies f = 64/Re$**!",
      "trap": "Choice A mistakenly calls $Re = 1{,}600$ turbulent; Choice B drops a decimal converting $80\\text{ mm} \\to 0.08\\text{ m}$."
    },
    {
      "id": "es38-28",
      "number": 28,
      "subtopic": "Darcy–Weisbach Head Loss",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Darcy–Weisbach Head Loss"
      ],
      "category": "Computation",
      "twistType": "Factor-of-2 & v² Trap",
      "sourceTag": "ESAS 08 Core",
      "prompt": "Water flows at **$v = 3.0\\text{ m/s}$** through an **$L = 80\\text{ m}$** long pipe of inner diameter **$D = 100\\text{ mm}$ ($0.10\\text{ m}$)** with Darcy friction factor **$f = 0.025$**. What is the major friction head loss **$h_f$**?",
      "choices": [
        "$18.35\\text{ m}$",
        "$3.06\\text{ m}$",
        "$4.59\\text{ m}$",
        "$9.17\\text{ m}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the **Darcy–Weisbach equation**: $$h_f = f\\frac{L}{D}\\frac{v^2}{2g} = (0.025)\\left(\\frac{80}{0.10}\\right)\\left(\\frac{3.0^2}{2 \\times 9.81}\\right) = (20)\\left(\\frac{9}{19.62}\\right) = 9.17\\text{ m}$$",
      "calculatorTip": "Press `0.025 × (80 ÷ 0.10) × 3^2 ÷ (2 × 9.81) = 9.17`. Watch `2 × 9.81 = 19.62` in the denominator!",
      "trap": "Choice A ($18.35\\text{ m}$) omits the `2` in $2g$; Choice B ($3.06\\text{ m}$) forgets to square velocity $v$!"
    },
    {
      "id": "es38-29",
      "number": 29,
      "subtopic": "Hydraulic Power & Pumps",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Hydraulic Power & Pumps"
      ],
      "category": "Engineering Application",
      "twistType": "Pump Efficiency Multiply-vs.-Divide Trap",
      "sourceTag": "Excel ESAS 08 Q04",
      "prompt": "A centrifugal cooling-water pump delivers **$Q = 0.08\\text{ m}^3/\\text{s}$** of water against a total head of **$H = 25\\text{ m}$**. If pump efficiency is **$80\\%$** and electric motor efficiency is **$90\\%$**, what **electrical power input** does the motor draw? ($\\gamma_w = 9.81\\text{ kN/m}^3$)",
      "choices": [
        "$27.25\\text{ kW}$",
        "$14.13\\text{ kW}$",
        "$24.53\\text{ kW}$",
        "$19.62\\text{ kW}$"
      ],
      "answerIndex": 0,
      "solution": "First compute hydraulic water power delivered to the flow: $$P_w = \\gamma_w Q H = (9.81)(0.08)(25) = 19.62\\text{ kW}$$ Because a **pump + motor** consumes electrical power to produce water power, losses make electrical input **LARGER**—so **divide** by BOTH efficiencies: $$P_{\\text{elec}} = \\frac{P_w}{\\eta_{\\text{pump}}\\,\\eta_{\\text{motor}}} = \\frac{19.62}{(0.80)(0.90)} = \\frac{19.62}{0.72} = 27.25\\text{ kW}$$",
      "calculatorTip": "Press `9.81 × 0.08 × 25 ÷ (0.80 × 0.90) = 27.25`. Sanity check: pump input MUST exceed $P_w = 19.62\\text{ kW}$!",
      "trap": "Choice B ($14.13\\text{ kW}$) multiplies by efficiencies (that's for a **turbine** generating electricity, NOT a pump!); Choice C ($24.53\\text{ kW}$) forgets motor efficiency; Choice D ($19.62\\text{ kW}$) is raw water power."
    },
    {
      "id": "es38-30",
      "number": 30,
      "subtopic": "Cavitation & Hydro Turbines",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Cavitation & Hydro Turbines"
      ],
      "category": "Concept/Twist",
      "twistType": "Cavitation & Axial-Flow Turbine Identification",
      "sourceTag": "Excel ESAS 08 Q22",
      "prompt": "In a run-of-river hydroelectric plant with **low head and very high discharge**, which turbine type uses **axial flow** (water flowing parallel to the runner shaft), and what physical condition triggers destructive **cavitation** on its blades?",
      "choices": [
        "Pelton impulse wheel; cavitation occurs when water velocity drops to zero.",
        "Propeller / Kaplan turbine; cavitation occurs when local static pressure falls below the liquid's vapor pressure.",
        "Francis radial turbine; cavitation occurs when static pressure rises above atmospheric pressure.",
        "Pelton impulse wheel; cavitation occurs when static pressure falls below vapor pressure."
      ],
      "answerIndex": 1,
      "solution": "A **Propeller or Kaplan turbine** is an **axial-flow** reaction turbine tailored to **low head and very high flow** (Pelton = very high head impulse; Francis = medium head mixed flow). **Cavitation** occurs whenever local static fluid pressure drops **below the fluid's vapor pressure**, flashing liquid into vapor bubbles that implode violently on the metal blades.",
      "calculatorTip": "Memorize both anchors: **Low head + axial flow = Propeller / Kaplan**; **Cavitation = $P_{\\text{static}} < P_{\\text{vapor}}$**!",
      "trap": "Choice A & D assign Pelton to low head (Pelton is strictly **very high head, low flow**!); Choice C reverses the pressure condition for cavitation."
    }
  ]
});
