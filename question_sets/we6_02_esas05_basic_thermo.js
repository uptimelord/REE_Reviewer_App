window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we6_02_esas05_basic_thermo",
  "title": "ESAS 05: Basic Thermodynamics",
  "shortTitle": "WE6 · ESAS 05: Basic Thermo",
  "subject": "ESAS",
  "weekTag": "Weekly Exam 6 (EE Cebu)",
  "recommendedMinutes": 50,
  "description": "30 Python-verified REE board-exam items targeting Weekly Exam 6 ESAS 05 (Basic Thermodynamics): systems & state vs. path properties, temperature scale coincidences, hole & apparent liquid expansion, calorimetry & ice-water phase checks, BTU fluency, First Law work-sign trap, SFEE nozzles & throttling, absolute-unit tire gas law, RMS speed scaling, Mayer cp/cv, all ideal-gas & polytropic processes, Second Law PMM2, Carnot engines/heat pumps, entropy, Otto cycle, steam quality, and conduction/radiation heat transfer.",
  "codes": {
    "Thermodynamics & Fluid Mechanics": "ESAS 05"
  },
  "questions": [
    {
      "id": "we6th-01",
      "number": 1,
      "subtopic": "Systems, Properties & State Functions",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Systems, Properties & State Functions"
      ],
      "category": "Concept/Twist",
      "twistType": "State-vs-Path & Intensive-vs-Extensive Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "Which of the following combinations lists **two intensive state properties** (independent of system mass and independent of process path)?",
      "choices": [
        "Heat transfer ($Q$) and shaft work ($W$)",
        "Total internal energy ($U$) and total volume ($V$)",
        "Specific enthalpy ($h$) and absolute pressure ($P$)",
        "Total entropy ($S$) and density ($\\rho$)"
      ],
      "answerIndex": 2,
      "solution": "A property is **intensive** if dividing the system in half leaves its value unchanged—pressure ($P$), temperature ($T$), density ($\\rho$), and any **specific** (per-unit-mass) property such as specific enthalpy ($h = H/m$) are intensive state functions. By contrast, $U$, $V$, and $S$ scale with mass (**extensive**), while heat $Q$ and work $W$ are **path functions**, not properties of a state.",
      "calculatorTip": "Quick test: cut the room in half mentally. Does it stay the same? Yes = **intensive** ($T, P, \\rho, u, h, s$). Does it halve? Yes = **extensive** ($m, V, U, H, S$).",
      "trap": "Choice A picks path functions ($Q, W$ depend on the path between states); Choice B picks extensive properties; Choice D mixes extensive total entropy $S$ with intensive $\\rho$."
    },
    {
      "id": "we6th-02",
      "number": 2,
      "subtopic": "Temperature Scales & Conversions",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Temperature Scales & Conversions"
      ],
      "category": "Computation",
      "twistType": "Scale-Coincidence Algebra Check",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "At what numerical reading do the **Fahrenheit ($^\\circ\\text{F}$)** and **Kelvin ($\\text{K}$)** temperature scales agree (using $0^\\circ\\text{C} = 273.15\\text{ K}$)?",
      "choices": [
        "$574.6$",
        "$-40.0$",
        "$301.4$",
        "$459.7$"
      ],
      "answerIndex": 0,
      "solution": "Set $T_F = T_K = x$ in $T_K = \\dfrac{5}{9}(T_F - 32) + 273.15$: $$x = \\frac{5}{9}(x - 32) + 273.15 \\implies \\frac{4}{9}x = 273.15 - 17.778 = 255.372 \\implies x = 574.59 \\approx 574.6$$ (Using $273$ gives $574.25$; both round to $574$–$575$.)",
      "calculatorTip": "Memorize the two board coincidences: **$^\\circ\\text{C} = ^\\circ\\text{F}$ at $-40$**; **$^\\circ\\text{F} = \\text{K}$ at $574.6$** (and $^\\circ\\text{C} = \\text{K}$ never agrees!).",
      "trap": "Choice B ($-40.0$) is where Celsius and Fahrenheit agree—not Fahrenheit and Kelvin! Choice D ($459.7$) is just the Rankine zero offset."
    },
    {
      "id": "we6th-03",
      "number": 3,
      "subtopic": "Thermal Expansion",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Thermal Expansion"
      ],
      "category": "Concept/Twist",
      "twistType": "Hole-in-Plate Expansion Intuition Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A circular hole is punched through the center of a flat brass plate at $20^\\circ\\text{C}$. If the entire plate is heated uniformly to **$220^\\circ\\text{C}$**, what happens to the **diameter of the hole**?",
      "choices": [
        "It shrinks because the surrounding brass expands inward into the open space.",
        "It stays exactly the same because empty space has zero thermal expansion coefficient.",
        "It shrinks along the thickness direction but stays unchanged in diameter.",
        "It expands at the exact same linear rate ($\\Delta D = \\alpha D_0 \\Delta T$) as a solid brass disk of the same diameter."
      ],
      "answerIndex": 3,
      "solution": "Uniform thermal expansion acts like a photographic enlargement—every linear dimension between any two material points scales up by $(1 + \\alpha \\Delta T)$. Because the circumference of metal bounding the hole lengthens by $\\alpha (\\pi D_0) \\Delta T$, the hole diameter **increases** by $\\Delta D = \\alpha D_0 \\Delta T$.",
      "calculatorTip": "Think 'photocopy zoom': heating expands every solid part AND every hole/cavity inside it by the same percentage!",
      "trap": "Choice A is the most famous thermal-expansion misconception—metal does not 'crowd inward' during uniform heating."
    },
    {
      "id": "we6th-04",
      "number": 4,
      "subtopic": "Thermal Expansion",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Thermal Expansion"
      ],
      "category": "Computation",
      "twistType": "Apparent-vs-True Liquid Expansion Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A glass thermometer bulb holds **$400\\text{ mm}^3$** of mercury ($\\beta_{\\text{Hg}} = 1.82 \\times 10^{-4}\\text{ /}^\\circ\\text{C}$) connected to a capillary tube of cross-sectional area **$0.25\\text{ mm}^2$**. If the glass itself has a volumetric expansion coefficient **$\\beta_{\\text{glass}} = 0.27 \\times 10^{-4}\\text{ /}^\\circ\\text{C}$**, how far does the mercury column rise for a **$50^\\circ\\text{C}$** temperature increase?",
      "choices": [
        "$14.56\\text{ mm}$",
        "$12.40\\text{ mm}$",
        "$16.72\\text{ mm}$",
        "$6.20\\text{ mm}$"
      ],
      "answerIndex": 1,
      "solution": "Because the glass bulb **also expands** as it heats up, only the **apparent** expansion $\\beta_{\\text{app}} = \\beta_{\\text{Hg}} - \\beta_{\\text{glass}}$ pushes mercury up the capillary: $$\\Delta V_{\\text{app}} = V_0 (\\beta_{\\text{Hg}} - \\beta_{\\text{glass}}) \\Delta T = 400(1.82 - 0.27)\\times 10^{-4}(50) = 3.10\\text{ mm}^3$$ Divide by capillary area $A = 0.25\\text{ mm}^2$: $$\\Delta h = \\frac{\\Delta V_{\\text{app}}}{A} = \\frac{3.10}{0.25} = 12.40\\text{ mm}$$",
      "calculatorTip": "Whenever a liquid expands inside a container, use $\\beta_{\\text{apparent}} = \\beta_{\\text{liquid}} - \\beta_{\\text{container}}$ (and remember $\\beta_{\\text{solid}} \\approx 3\\alpha_{\\text{solid}}$ if linear $\\alpha$ is given!).",
      "trap": "Choice A ($14.56\\text{ mm}$) ignores the expansion of the glass bulb; Choice C ($16.72\\text{ mm}$) adds the two $\\beta$ values instead of subtracting."
    },
    {
      "id": "we6th-05",
      "number": 5,
      "subtopic": "Calorimetry & Specific Heat",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Calorimetry & Specific Heat"
      ],
      "category": "Computation",
      "twistType": "Heat-Capacity Weighted Average Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A **$150\\text{ g}$** brass block ($c_b = 380\\text{ J/(kg}\\cdot^\\circ\\text{C)}$) at **$220^\\circ\\text{C}$** is dropped into an insulated cup holding **$200\\text{ g}$** of water ($c_w = 4186\\text{ J/(kg}\\cdot^\\circ\\text{C)}$) at **$20^\\circ\\text{C}$**. Neglecting cup heat loss, what is the **final equilibrium temperature**?",
      "choices": [
        "$120.0^\\circ\\text{C}$",
        "$62.9^\\circ\\text{C}$",
        "$32.7^\\circ\\text{C}$",
        "$26.4^\\circ\\text{C}$"
      ],
      "answerIndex": 2,
      "solution": "Heat lost by hot brass equals heat gained by cool water ($m_b c_b (T_b - T_f) = m_w c_w (T_f - T_w)$): $$T_f = \\frac{m_b c_b T_b + m_w c_w T_w}{m_b c_b + m_w c_w} = \\frac{(0.15)(380)(220) + (0.20)(4186)(20)}{(0.15)(380) + (0.20)(4186)} = \\frac{12{,}540 + 16{,}744}{57 + 837.2} = 32.7^\\circ\\text{C}$$",
      "calculatorTip": "Notice water's huge thermal inertia ($m_w c_w = 837.2\\text{ J/}^\\circ\\text{C}$ vs. brass's $57\\text{ J/}^\\circ\\text{C}$—nearly $15\\times$ bigger!), so $T_f$ stays very close to $20^\\circ\\text{C}$.",
      "trap": "Choice A ($120.0^\\circ\\text{C}$) takes the unweighted arithmetic mean; Choice B ($62.9^\\circ\\text{C}$) weights only by mass and ignores specific heat $c$."
    },
    {
      "id": "we6th-06",
      "number": 6,
      "subtopic": "Sensible & Latent Heat",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Sensible & Latent Heat"
      ],
      "category": "Computation",
      "twistType": "Latent-Heat Melting Energy Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A **$200\\text{ g}$** block of ice at **$0^\\circ\\text{C}$** ($L_f = 334\\text{ kJ/kg}$) is placed into an insulated vessel containing **$500\\text{ g}$** of liquid water at **$80^\\circ\\text{C}$** ($c_w = 4.186\\text{ kJ/(kg}\\cdot^\\circ\\text{C)}$). What is the **final equilibrium temperature** of the mixture?",
      "choices": [
        "$34.3^\\circ\\text{C}$",
        "$0.0^\\circ\\text{C}$",
        "$57.1^\\circ\\text{C}$",
        "$48.1^\\circ\\text{C}$"
      ],
      "answerIndex": 0,
      "solution": "First verify whether the hot water has enough energy to melt all the ice: $Q_{\\text{melt}} = m_i L_f = (0.20)(334) = 66.8\\text{ kJ}$, whereas cooling the hot water to $0^\\circ\\text{C}$ releases $0.50(4.186)(80) = 167.44\\text{ kJ} > 66.8\\text{ kJ}$, so **all ice melts** and warms to $T_f > 0^\\circ\\text{C}$:\n$$m_i L_f + m_i c_w (T_f - 0) = m_w c_w (80 - T_f)$$ $$66.8 + 0.20(4.186)T_f = 167.44 - 0.50(4.186)T_f$$ $$0.70(4.186)T_f = 100.64 \\implies T_f = \\frac{100.64}{2.9302} = 34.3^\\circ\\text{C}$$",
      "calculatorTip": "ALWAYS run the two-step ice-water check: (1) compare $m_i L_f$ against $m_w c_w T_w$—if hot water has *less* energy than $m_i L_f$, the answer is instantly **$0^\\circ\\text{C}$**! (2) Otherwise, don't forget to warm the melted ice water too ($m_i + m_w$ in the denominator)!",
      "trap": "Choice C ($57.1^\\circ\\text{C}$) completely omits the latent heat of fusion $m_i L_f$; Choice D ($48.1^\\circ\\text{C}$) melts the ice but forgets to include the melted ice mass $m_i$ in the final warming term!"
    },
    {
      "id": "we6th-07",
      "number": 7,
      "subtopic": "Sensible & Latent Heat",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Sensible & Latent Heat"
      ],
      "category": "Computation",
      "twistType": "English-Unit BTU Definition",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "How many **BTU** of heat are required to raise the temperature of **$5.0\\text{ lb}$** of liquid water from **$62^\\circ\\text{F}$** to its normal boiling point (**$212^\\circ\\text{F}$**), without boiling any of it away?",
      "choices": [
        "$150\\text{ BTU}$",
        "$310\\text{ BTU}$",
        "$1{,}060\\text{ BTU}$",
        "$750\\text{ BTU}$"
      ],
      "answerIndex": 3,
      "solution": "By definition, $1\\text{ BTU}$ raises $1\\text{ lb}$ of water by $1^\\circ\\text{F}$, so water's specific heat is **$c_w = 1.0\\text{ BTU/(lb}\\cdot^\\circ\\text{F)}$**: $$Q = m c_w \\Delta T = (5.0\\text{ lb})(1.0)(212 - 62) = 5.0 \\times 150 = 750\\text{ BTU}$$",
      "calculatorTip": "Keep the three English water constants in your pocket: $c_w = 1\\text{ BTU/(lb}\\cdot^\\circ\\text{F)}$, $L_f = 144\\text{ BTU/lb}$, $L_v = 970\\text{ BTU/lb}$ ($1\\text{ BTU} = 778\\text{ ft}\\cdot\\text{lb} = 1.055\\text{ kJ}$).",
      "trap": "Choice A ($150\\text{ BTU}$) forgets to multiply by the $5\\text{ lb}$ mass; Choice C ($1{,}060\\text{ BTU}$) uses $212^\\circ\\text{F}$ directly instead of $\\Delta T = 212 - 62 = 150^\\circ\\text{F}$."
    },
    {
      "id": "we6th-08",
      "number": 8,
      "subtopic": "First Law of Thermodynamics",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "First Law of Thermodynamics"
      ],
      "category": "Computation",
      "twistType": "Work-Done-ON-vs-BY-Gas Sign Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "During a compression process, the internal energy of a confined gas **increases by $620\\text{ J}$** while the surroundings perform **$280\\text{ J}$ of work ON the gas**. How much heat was transferred between the gas and its surroundings?",
      "choices": [
        "$900\\text{ J}$ absorbed by the gas",
        "$340\\text{ J}$ absorbed by the gas",
        "$340\\text{ J}$ rejected by the gas",
        "$900\\text{ J}$ rejected by the gas"
      ],
      "answerIndex": 1,
      "solution": "Using the standard engineering First Law $\\Delta U = Q - W_{\\text{by}}$ (where $Q > 0$ is heat **in** and $W_{\\text{by}} > 0$ is work done **by** the gas): work done **ON** the gas means $W_{\\text{by}} = -280\\text{ J}$. Therefore: $$Q = \\Delta U + W_{\\text{by}} = 620 + (-280) = +340\\text{ J}$$ Since $Q > 0$, **$340\\text{ J}$ of heat is absorbed** by the gas. (Energy check: $280\\text{ J}$ pushed in as work + $340\\text{ J}$ absorbed as heat = $+620\\text{ J}$ gain in $U$!)",
      "calculatorTip": "Skip sign-convention confusion with a bank-account check: total energy added to the gas ($\\Delta U = +620$) = work pushed in ($+280$) + heat added ($Q$). Instantly $Q = 620 - 280 = +340\\text{ J}$ in!",
      "trap": "Choice A ($900\\text{ J}$ absorbed) plugs $W = +280\\text{ J}$ as if the gas expanded and did work *on* the surroundings instead of being compressed."
    },
    {
      "id": "we6th-09",
      "number": 9,
      "subtopic": "Steady-Flow Energy Equation (Open Systems)",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Steady-Flow Energy Equation (Open Systems)"
      ],
      "category": "Computation",
      "twistType": "kJ-to-J Velocity-Term Unit Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "Steam enters a well-insulated (adiabatic) horizontal **nozzle** at **$60\\text{ m/s}$** and undergoes an enthalpy drop of **$45\\text{ kJ/kg}$** between inlet and exit. What is the **exit velocity** of the steam?",
      "choices": [
        "$60.7\\text{ m/s}$",
        "$220.5\\text{ m/s}$",
        "$305.9\\text{ m/s}$",
        "$300.0\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "For an adiabatic horizontal nozzle ($q = 0$, $w_s = 0$, $\\Delta z = 0$), the Steady-Flow Energy Equation reduces to $h_1 + \\dfrac{v_1^2}{2} = h_2 + \\dfrac{v_2^2}{2}$. Convert $\\Delta h = 45\\text{ kJ/kg} = 45{,}000\\text{ J/kg}$ ($1\\text{ J/kg} = 1\\text{ m}^2/\\text{s}^2$): $$v_2 = \\sqrt{v_1^2 + 2(h_1 - h_2)} = \\sqrt{60^2 + 2(45{,}000)} = \\sqrt{93{,}600} = 305.9\\text{ m/s}$$",
      "calculatorTip": "NEVER add $\\text{kJ/kg}$ directly to $v^2/2$ in $\\text{m}^2/\\text{s}^2$! Multiply $\\Delta h_{\\text{kJ/kg}}$ by **$2000$** inside the square root: $v_2 = \\sqrt{v_1^2 + 2000\\,\\Delta h_{\\text{kJ/kg}}}$.",
      "trap": "Choice A ($60.7\\text{ m/s}$) forgets the $\\times 1000$ conversion from $\\text{kJ}$ to $\\text{J}$—the #1 SFEE board trap! Choice D ($300.0\\text{ m/s}$) drops the inlet speed $v_1 = 60\\text{ m/s}$."
    },
    {
      "id": "we6th-10",
      "number": 10,
      "subtopic": "Steady-Flow Energy Equation (Open Systems)",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Steady-Flow Energy Equation (Open Systems)"
      ],
      "category": "Concept/Twist",
      "twistType": "Throttling Constant-Enthalpy Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "When a high-pressure refrigerant passes through an insulated **throttling (expansion) valve** in a vapor-compression refrigerator (negligible kinetic/potential energy changes and zero shaft work), which thermodynamic property remains **essentially constant** from inlet to outlet?",
      "choices": [
        "Specific enthalpy ($h_1 = h_2$), while pressure drops and entropy increases.",
        "Specific entropy ($s_1 = s_2$), because the valve is insulated and therefore reversible.",
        "Absolute pressure ($P_1 = P_2$), while temperature drops.",
        "Specific volume ($v_1 = v_2$), because liquid cannot compress."
      ],
      "answerIndex": 0,
      "solution": "With $q = 0$, $w_s = 0$, $\\Delta ke \\approx 0$, and $\\Delta pe \\approx 0$, the Steady-Flow Energy Equation immediately gives **$h_1 = h_2$** (**isenthalpic**). Crucially, throttling is **highly irreversible** (fluid friction drops pressure sharply without doing useful work), so **entropy strictly increases** ($s_2 > s_1$) even though the valve is insulated ($q = 0$)! (Note: for an ideal gas, $h = h(T)$ so $T$ stays constant; for a real refrigerant, the Joule–Thomson cooling effect drops $T$.)",
      "calculatorTip": "Adiabatic ($q = 0$) does **NOT** automatically mean isentropic! **Isentropic = adiabatic + reversible**. A throttling valve is adiabatic + **irreversible** $\\implies h_1 = h_2$, $s_2 > s_1$.",
      "trap": "Choice B falls for the classic 'insulated = isentropic' trap—throttling is the textbook counterexample where $q = 0$ yet $\\Delta s > 0$!"
    },
    {
      "id": "we6th-11",
      "number": 11,
      "subtopic": "Ideal Gas Law & Absolute Units",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Law & Absolute Units"
      ],
      "category": "Computation",
      "twistType": "Double Gauge-Pressure & Kelvin Conversion Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "An automobile tire has a constant internal volume and reads a **gauge pressure of $210\\text{ kPa}$** on a cool morning at **$7^\\circ\\text{C}$** (atmospheric pressure $= 101.325\\text{ kPa}$). After highway driving warms the air inside to **$47^\\circ\\text{C}$**, what **gauge pressure** will the tire gauge read?",
      "choices": [
        "$240.0\\text{ kPa}$",
        "$355.8\\text{ kPa}$",
        "$1{,}410\\text{ kPa}$",
        "$254.5\\text{ kPa}$"
      ],
      "answerIndex": 3,
      "solution": "Always convert BOTH pressure and temperature to **absolute** units before using $\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$:\n- $P_1 = 210 + 101.325 = 311.325\\text{ kPa (abs)}$\n- $T_1 = 7 + 273.15 = 280.15\\text{ K}$, $T_2 = 47 + 273.15 = 320.15\\text{ K}$\n$$P_2 = P_1 \\frac{T_2}{T_1} = 311.325\\left(\\frac{320.15}{280.15}\\right) = 355.78\\text{ kPa (abs)}$$ Convert back to **gauge** pressure: $$P_{g2} = 355.78 - 101.325 = 254.5\\text{ kPa (gauge)}$$",
      "calculatorTip": "Three-step gas-law guardrail: (1) $+P_{\\text{atm}}$, (2) $+273.15\\text{ K}$, (3) subtract $P_{\\text{atm}}$ at the end if the question asks for **gauge** pressure!",
      "trap": "Choice A ($240.0\\text{ kPa}$) plugs gauge pressure directly without adding $101.325\\text{ kPa}$; Choice B ($355.8\\text{ kPa}$) forgets to subtract $P_{\\text{atm}}$ at the end; Choice C uses Celsius ratio $47/7$!"
    },
    {
      "id": "we6th-12",
      "number": 12,
      "subtopic": "Kinetic Theory of Gases",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Kinetic Theory of Gases"
      ],
      "category": "Concept/Twist",
      "twistType": "Kelvin-Quadrupling Square-Root Speed Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "The temperature of a sample of helium gas is increased from **$-73^\\circ\\text{C}$** to **$527^\\circ\\text{C}$**. By what factor does the **root-mean-square ($v_{\\text{rms}}$) speed** of the helium molecules change?",
      "choices": [
        "It increases by a factor of $4$.",
        "It increases by a factor of $2$.",
        "It increases by a factor of $\\sqrt{7.2}$.",
        "It stays constant because helium is monatomic."
      ],
      "answerIndex": 1,
      "solution": "Convert both temperatures to **Kelvin**: $T_1 = -73 + 273 = 200\\text{ K}$ and $T_2 = 527 + 273 = 800\\text{ K}$ ($T_2 / T_1 = 4$). Since $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} \\propto \\sqrt{T}$: $$\\frac{v_{\\text{rms},2}}{v_{\\text{rms},1}} = \\sqrt{\\frac{800}{200}} = \\sqrt{4} = 2$$",
      "calculatorTip": "Remember two facts: average molecular **kinetic energy** $\\propto T$ (linear in Kelvin), while **rms speed** $\\propto \\sqrt{T}$ (square root of Kelvin!).",
      "trap": "Choice A ($4\\times$) forgets the square root (that's the factor for average kinetic energy, not speed!); Choice C tries to divide Celsius temperatures directly."
    },
    {
      "id": "we6th-13",
      "number": 13,
      "subtopic": "Ideal Gas Specific Heats",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Specific Heats"
      ],
      "category": "Computation",
      "twistType": "Mayer-Relation (c_p = c_v + R) Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A **$0.80\\text{ mol}$** sample of oxygen gas ($\\bar{c}_v = 20.8\\text{ J/(mol}\\cdot\\text{K)}$, $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$) absorbs **$1{,}400\\text{ J}$** of heat during a **constant-pressure (isobaric)** expansion. What is its temperature rise $\\Delta T$?",
      "choices": [
        "$84.1\\text{ K}$",
        "$140.2\\text{ K}$",
        "$60.1\\text{ K}$",
        "$48.1\\text{ K}$"
      ],
      "answerIndex": 2,
      "solution": "At **constant pressure**, heat transfer uses $\\bar{c}_p$ (not $\\bar{c}_v$) because part of the added heat goes into expansion work $P\\Delta V$. By Mayer's relation: $$\\bar{c}_p = \\bar{c}_v + R = 20.8 + 8.314 = 29.114\\text{ J/(mol}\\cdot\\text{K)}$$ $$\\Delta T = \\frac{Q}{n \\bar{c}_p} = \\frac{1{,}400}{(0.80)(29.114)} = 60.1\\text{ K}$$",
      "calculatorTip": "For any ideal gas: $c_p - c_v = R$, so $c_p$ is ALWAYS larger than $c_v$! That's why heating at constant pressure gives a **smaller** $\\Delta T$ for the same heat input $Q$.",
      "trap": "Choice A ($84.1\\text{ K}$) plugs $\\bar{c}_v$ directly—that's the answer for constant *volume*, not constant *pressure*! Choice B subtracts $R$ instead of adding $R$."
    },
    {
      "id": "we6th-14",
      "number": 14,
      "subtopic": "Ideal Gas Specific Heats",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Specific Heats"
      ],
      "category": "Concept/Twist",
      "twistType": "Universal Ideal-Gas Internal-Energy Rule",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "An ideal gas undergoes a reversible **isobaric** (constant-pressure) heating from $300\\text{ K}$ to $500\\text{ K}$. Which expression correctly gives its **change in internal energy $\\Delta U$**?",
      "choices": [
        "$\\Delta U = m c_v (T_2 - T_1)$, because the internal energy of an ideal gas depends only on temperature, regardless of the process.",
        "$\\Delta U = m c_p (T_2 - T_1)$, because the process occurs at constant pressure.",
        "$\\Delta U = 0$, because pressure does not change.",
        "$\\Delta U = m (c_p - c_v)(T_2 - T_1)$, because only expansion work changes internal energy."
      ],
      "answerIndex": 0,
      "solution": "By Joule's law for an ideal gas, both internal energy $U(T)$ and enthalpy $H(T)$ are functions of **temperature alone**. Therefore, for **EVERY** ideal-gas process (isochoric, isobaric, adiabatic, polytropic—even irreversible!), **$\\Delta U = m c_v \\Delta T$** and **$\\Delta H = m c_p \\Delta T$**. (At constant pressure, $Q = \\Delta H = m c_p \\Delta T$ and $W = m R \\Delta T$, so $Q - W = m(c_p - R)\\Delta T = m c_v \\Delta T = \\Delta U$!)",
      "calculatorTip": "Lock this in forever: for an ideal gas, $\\Delta U$ ALWAYS uses **$c_v$** and $\\Delta H$ ALWAYS uses **$c_p$**—the process path only changes $Q$ and $W$!",
      "trap": "Choice B confuses heat transfer $Q$ (which equals $m c_p \\Delta T$ at constant pressure) with internal energy change $\\Delta U$ (which is always $m c_v \\Delta T$)."
    },
    {
      "id": "we6th-15",
      "number": 15,
      "subtopic": "Ideal Gas Processes: Isothermal",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes: Isothermal"
      ],
      "category": "Computation",
      "twistType": "Natural-Log (ln) vs. Base-10 Log Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "An ideal gas initially at **$400\\text{ kPa}$** and **$0.05\\text{ m}^3$** expands reversibly and **isothermally** to a final volume of **$0.20\\text{ m}^3$**. How much **heat $Q$** must be added to keep the temperature constant?",
      "choices": [
        "$12.04\\text{ kJ}$",
        "$60.00\\text{ kJ}$",
        "$0\\text{ kJ}$",
        "$27.73\\text{ kJ}$"
      ],
      "answerIndex": 3,
      "solution": "In an isothermal ideal-gas process, $\\Delta T = 0 \\implies \\Delta U = 0$, so by the First Law all added heat turns directly into expansion work: $$Q = W = P_1 V_1 \\ln\\!\\left(\\frac{V_2}{V_1}\\right) = (400\\text{ kPa})(0.05\\text{ m}^3)\\ln\\!\\left(\\frac{0.20}{0.05}\\right) = 20\\ln(4) = 27.73\\text{ kJ}$$",
      "calculatorTip": "Unit bonus: $\\text{kPa} \\times \\text{m}^3 = \\text{kJ}$ directly! And ALWAYS press **`ln`**, never `log` (base 10)!",
      "trap": "Choice A ($12.04\\text{ kJ}$) presses `log10(4)` instead of `ln(4)`; Choice B ($60.00\\text{ kJ}$) uses the constant-pressure formula $P_1(V_2 - V_1)$; Choice C ($0\\text{ kJ}$) confuses isothermal ($\\Delta T = 0$) with adiabatic ($Q = 0$)."
    },
    {
      "id": "we6th-16",
      "number": 16,
      "subtopic": "Ideal Gas Processes: Adiabatic & Isentropic",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes: Adiabatic & Isentropic"
      ],
      "category": "Computation",
      "twistType": "Volume-Ratio (k-1) vs. Pressure-Ratio ((k-1)/k) Exponent Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "Air ($k = 1.4$) initially at **$27^\\circ\\text{C}$** is compressed reversibly and **adiabatically** to **one-eighth** of its initial volume ($V_1 / V_2 = 8$). What is the **final temperature** of the air in Kelvin?",
      "choices": [
        "$543.4\\text{ K}$",
        "$689.2\\text{ K}$",
        "$376.4\\text{ K}$",
        "$2{,}400\\text{ K}$"
      ],
      "answerIndex": 1,
      "solution": "Convert $T_1 = 27 + 273 = 300\\text{ K}$. For an isentropic ideal-gas process ($TV^{k-1} = \\text{const}$): $$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{k-1} = 300\\,(8)^{1.4 - 1} = 300\\,(8)^{0.4} = 689.2\\text{ K}$$",
      "calculatorTip": "Keep the two isentropic exponents crystal clear: **volume ratio** uses **$(k - 1)$**, while **pressure ratio** uses **$(k - 1)/k$**. Compressing a gas adiabatically ALWAYS heats it up sharply!",
      "trap": "Choice A ($543.4\\text{ K}$) uses the pressure-ratio exponent $(k-1)/k = 0.2857$ instead of $(k-1) = 0.4$; Choice C uses $T_1 = 27^\\circ\\text{C}$ or inverts the ratio."
    },
    {
      "id": "we6th-17",
      "number": 17,
      "subtopic": "Ideal Gas Processes & P–V Diagrams",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Ideal Gas Processes & P–V Diagrams"
      ],
      "category": "Concept/Twist",
      "twistType": "Adiabat-vs-Isotherm Steepness Rule",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "Starting from the exact same initial state $(P_1, V_1)$ on a $P$–$V$ diagram, an ideal gas expands to $2V_1$ along two paths: (1) a reversible **isothermal** curve ($PV = C$) and (2) a reversible **adiabatic** curve ($PV^k = C$, with $k > 1$). How do the two curves and their final pressures compare?",
      "choices": [
        "Both curves follow the exact same rectangular hyperbola and end at the same pressure.",
        "The isothermal curve drops more steeply and ends at a lower final pressure than the adiabatic curve.",
        "The adiabatic curve is steeper by a factor of $k$ at $(P_1, V_1)$, drops faster during expansion, and does less work than the isothermal expansion.",
        "The adiabatic curve slopes upward because no heat escapes the cylinder."
      ],
      "answerIndex": 2,
      "solution": "Differentiating $PV = C$ gives $\\left(\\dfrac{dP}{dV}\\right)_T = -\\dfrac{P}{V}$, whereas differentiating $PV^k = C$ gives $\\left(\\dfrac{dP}{dV}\\right)_s = -k\\dfrac{P}{V}$. Because $k = c_p/c_v > 1$, the **adiabatic curve is $k$ times steeper**! During expansion, an adiabatic gas cools down (losing internal energy to do work), so its pressure falls faster and the area under the curve (work $W$) is **smaller** than for an isothermal expansion.",
      "calculatorTip": "Visual $P$–$V$ shortcut: **Adiabat is ALWAYS steeper than Isotherm** at any intersection point (slope ratio $= k$).",
      "trap": "Choice B reverses the steepness—remember $P_2/P_1 = (1/2)^k < (1/2)^1$ because $k > 1$!"
    },
    {
      "id": "we6th-18",
      "number": 18,
      "subtopic": "Polytropic Processes",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Polytropic Processes"
      ],
      "category": "Concept/Twist",
      "twistType": "Polytropic Exponent n Identification",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "In the general polytropic ideal-gas law $PV^n = \\text{constant}$, which pair of polytropic exponents corresponds to an **isobaric** (constant-pressure) process and an **isochoric** (constant-volume) process, respectively?",
      "choices": [
        "$n = 0$ (isobaric) and $n = \\infty$ (isochoric)",
        "$n = 1$ (isobaric) and $n = 0$ (isochoric)",
        "$n = \\infty$ (isobaric) and $n = 1$ (isochoric)",
        "$n = k$ (isobaric) and $n = 0$ (isochoric)"
      ],
      "answerIndex": 0,
      "solution": "Test each exponent directly in $PV^n = C$:\n- **$n = 0$:** $PV^0 = P = C$ (**isobaric**, constant pressure)\n- **$n = 1$:** $PV = C$ (**isothermal**, constant temperature)\n- **$n = k$:** $PV^k = C$ (**isentropic/adiabatic**)\n- **$n \\to \\infty$:** $P^{1/n}V = C \\implies V = C$ (**isochoric**, constant volume)",
      "calculatorTip": "Remember the four-step ladder on a $P$–$V$ diagram as the curve rotates from horizontal to vertical: **$n = 0$ (flat, $P=C$) $\\to$ $n = 1$ ($T=C$) $\\to$ $n = k$ ($s=C$) $\\to$ $n = \\infty$ (vertical, $V=C$)**!",
      "trap": "Choice B and C swap $n = 0$ with $n = 1$ or $n = \\infty$—always plug $n = 0$ into $P V^0 = P = C$ to verify in 2 seconds!"
    },
    {
      "id": "we6th-19",
      "number": 19,
      "subtopic": "Second Law of Thermodynamics",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Second Law of Thermodynamics"
      ],
      "category": "Concept/Twist",
      "twistType": "PMM1-vs-PMM2 & Kelvin-Planck Distinction",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "An inventor proposes a ship engine that runs in a cycle, draws heat solely from the warm ocean water, and converts **100% of that absorbed heat into propeller work** with zero heat rejected to any colder sink. Which thermodynamic law does this device violate, and what is it called?",
      "choices": [
        "First Law of Thermodynamics — Perpetual Motion Machine of the First Kind (PMM1)",
        "Zeroth Law of Thermodynamics — Thermal Equilibrium Violation",
        "Third Law of Thermodynamics — Absolute Zero Engine",
        "Second Law of Thermodynamics (Kelvin–Planck statement) — Perpetual Motion Machine of the Second Kind (PMM2)"
      ],
      "answerIndex": 3,
      "solution": "Notice energy *is* conserved ($W_{\\text{net}} = Q_H$), so the **First Law is NOT violated**! However, the **Kelvin–Planck statement of the Second Law** forbids any cyclic heat engine from converting heat from a single thermal reservoir completely into work without rejecting some waste heat to a lower-temperature sink. Such a $100\\%$-efficient single-reservoir engine is a **PMM2**.",
      "calculatorTip": "Quick pair: **PMM1** = creates energy out of nothing (violates **1st Law**); **PMM2** = $100\\%$ heat-to-work engine from a single reservoir (violates **2nd Law**, Kelvin–Planck).",
      "trap": "Choice A is the classic exam trap—students see 'impossible machine' and pick First Law even though total energy in equals total work out!"
    },
    {
      "id": "we6th-20",
      "number": 20,
      "subtopic": "Carnot Heat Engine",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Carnot Heat Engine"
      ],
      "category": "Computation",
      "twistType": "Carnot Celsius-vs-Kelvin Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A reversible **Carnot heat engine** operates between a hot reservoir at **$527^\\circ\\text{C}$** and a cold sink at **$27^\\circ\\text{C}$**. If it absorbs **$1{,}200\\text{ kJ}$** of heat per cycle from the hot reservoir, how much **net work** does it deliver per cycle?",
      "choices": [
        "$450\\text{ kJ}$",
        "$750\\text{ kJ}$",
        "$1139\\text{ kJ}$",
        "$600\\text{ kJ}$"
      ],
      "answerIndex": 1,
      "solution": "Convert BOTH reservoir temperatures to **Kelvin** ($+273$): $T_H = 527 + 273 = 800\\text{ K}$ and $T_C = 27 + 273 = 300\\text{ K}$. Carnot efficiency: $$\\eta_C = 1 - \\frac{T_C}{T_H} = 1 - \\frac{300}{800} = 0.625\\; (62.5\\%)$$ Net work per cycle: $$W = \\eta_C Q_H = 0.625(1{,}200) = 750\\text{ kJ}$$ (And the rejected waste heat is $Q_C = 1{,}200 - 750 = 450\\text{ kJ}$.)",
      "calculatorTip": "Whenever you see $27^\\circ\\text{C}$, $127^\\circ\\text{C}$, $227^\\circ\\text{C}$, or $527^\\circ\\text{C}$ on a board exam, the author chose those numbers so $+273$ gives exact round Kelvin ($300, 400, 500, 800\\text{ K}$)!",
      "trap": "Choice C ($1139\\text{ kJ}$) forgets to convert to Kelvin ($1 - 27/527 = 94.9\\%$—way too high!); Choice A ($450\\text{ kJ}$) computes the rejected heat $Q_C$ instead of the work $W$."
    },
    {
      "id": "we6th-21",
      "number": 21,
      "subtopic": "Refrigerators & Heat Pumps",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Refrigerators & Heat Pumps"
      ],
      "category": "Computation",
      "twistType": "COP_HP = COP_R + 1 Swap Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "A reversible **Carnot heat pump** draws heat from the outdoors at **$-3^\\circ\\text{C}$** and delivers heat into a room kept at **$27^\\circ\\text{C}$**. If the heat pump consumes **$2.0\\text{ kW}$** of electrical compressor power, at what rate does it **deliver heat to the warm room**?",
      "choices": [
        "$18.0\\text{ kW}$",
        "$2.0\\text{ kW}$",
        "$20.0\\text{ kW}$",
        "$22.0\\text{ kW}$"
      ],
      "answerIndex": 2,
      "solution": "Convert to Kelvin: $T_C = -3 + 273 = 270\\text{ K}$ and $T_H = 27 + 273 = 300\\text{ K}$. For a **heat pump**, the desired output is $Q_H$ (warm side), so: $$\\text{COP}_{\\text{HP}} = \\frac{T_H}{T_H - T_C} = \\frac{300}{300 - 270} = 10.0$$ $$\\dot{Q}_H = \\text{COP}_{\\text{HP}} \\cdot \\dot{W}_{\\text{in}} = 10.0(2.0\\text{ kW}) = 20.0\\text{ kW}$$ (Notice $\\dot{Q}_C = 18.0\\text{ kW}$ drawn from outside + $2.0\\text{ kW}$ work input $= 20.0\\text{ kW}$ delivered indoors!)",
      "calculatorTip": "Never swap numerator temperatures: **Refrigerator** cools the cold box ($T_C$ on top); **Heat Pump** heats the hot room ($T_H$ on top), and ALWAYS **$\\text{COP}_{\\text{HP}} = \\text{COP}_R + 1$**!",
      "trap": "Choice A ($18.0\\text{ kW}$) uses $\\text{COP}_R = 9$ (that's the heat pulled *from outdoors* $\\dot{Q}_C$, forgetting to add the $2\\text{ kW}$ compressor work!)."
    },
    {
      "id": "we6th-22",
      "number": 22,
      "subtopic": "Entropy Change",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Entropy Change"
      ],
      "category": "Computation",
      "twistType": "Entropy Kelvin-Ratio ln(T₂/T₁) Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "What is the **change in entropy $\\Delta S$** of **$1.5\\text{ kg}$** of liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) when it is heated at constant pressure from **$20^\\circ\\text{C}$** to **$90^\\circ\\text{C}$**?",
      "choices": [
        "$1.345\\text{ kJ/K}$",
        "$0.584\\text{ kJ/K}$",
        "$9.444\\text{ kJ/K}$",
        "$0.896\\text{ kJ/K}$"
      ],
      "answerIndex": 0,
      "solution": "For an incompressible liquid heated with constant specific heat $c$: $$\\Delta S = m c \\ln\\!\\left(\\frac{T_2}{T_1}\\right)$$ Convert temperatures to **Kelvin**: $T_1 = 20 + 273.15 = 293.15\\text{ K}$ and $T_2 = 90 + 273.15 = 363.15\\text{ K}$: $$\\Delta S = (1.5)(4.186)\\ln\\!\\left(\\frac{363.15}{293.15}\\right) = 6.279\\,(0.21413) = 1.345\\text{ kJ/K}$$",
      "calculatorTip": "Entropy formulas ALWAYS require **Kelvin** inside $\\ln(T_2/T_1)$ and natural log `ln`. For a constant-temperature phase change (melting/boiling), simply use $\\Delta S = \\dfrac{mL}{T_{\\text{K}}}$!",
      "trap": "Choice C ($9.444\\text{ kJ/K}$) plugs Celsius directly into $\\ln(90/20)$—huge error! Choice B ($0.584\\text{ kJ/K}$) uses base-10 `log` instead of `ln`; Choice D omits the $1.5\\text{ kg}$ mass."
    },
    {
      "id": "we6th-23",
      "number": 23,
      "subtopic": "Second Law & Carnot Limit",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Second Law & Carnot Limit"
      ],
      "category": "Concept/Twist",
      "twistType": "Actual-vs-Carnot Feasibility Check",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "An engineer claims a cyclic heat engine operating between **$1{,}000\\text{ K}$** and **$400\\text{ K}$** absorbs **$500\\text{ kJ}$** of heat, produces **$350\\text{ kJ}$** of net work, and rejects **$150\\text{ kJ}$** to the cold sink. How should you evaluate this claim?",
      "choices": [
        "It is valid and reversible because $350 + 150 = 500\\text{ kJ}$ satisfies conservation of energy.",
        "It is valid and irreversible because its efficiency is below $100\\%$.",
        "It violates the First Law of Thermodynamics.",
        "It is impossible (violates the Second Law) because its claimed efficiency ($70\\%$) exceeds the Carnot ceiling ($60\\%$)."
      ],
      "answerIndex": 3,
      "solution": "First check the **First Law**: $Q_H = W + Q_C \\implies 500 = 350 + 150$ (passes!). Now check the **Second Law (Carnot ceiling)**: $$\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} = 1 - \\frac{400}{1{,}000} = 60\\%$$ The claimed engine achieves $\\eta = \\dfrac{350}{500} = 70\\% > 60\\%$ (equivalently, $\\Delta S_{\\text{univ}} = -\\frac{500}{1000} + \\frac{150}{400} = -0.125\\text{ kJ/K} < 0$), which **violates the Second Law**—so the claim is **impossible**!",
      "calculatorTip": "Three-way feasibility test for any cyclic engine: $\\eta < \\eta_C \\implies$ **irreversible (possible)**; $\\eta = \\eta_C \\implies$ **reversible**; $\\eta > \\eta_C \\implies$ **impossible**!",
      "trap": "Choice A only checks the First Law ($W + Q_C = Q_H$) and forgets the Second Law Carnot cap!"
    },
    {
      "id": "we6th-24",
      "number": 24,
      "subtopic": "Air-Standard Power Cycles (Otto & Brayton)",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Air-Standard Power Cycles (Otto & Brayton)"
      ],
      "category": "Computation",
      "twistType": "Otto (r) vs. Brayton (r_p) Efficiency Formula Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "An ideal air-standard **Otto cycle** (spark-ignition gasoline engine, $k = 1.4$) has a **compression ratio of $r = 9$**. What is its theoretical thermal efficiency?",
      "choices": [
        "$46.6\\%$",
        "$58.5\\%$",
        "$88.9\\%$",
        "$41.5\\%$"
      ],
      "answerIndex": 1,
      "solution": "The air-standard **Otto cycle** consists of two isentropic and two constant-volume processes, giving: $$\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{k - 1}} = 1 - \\frac{1}{9^{0.4}} = 1 - 0.4152 = 0.5848 \\approx 58.5\\%$$",
      "calculatorTip": "Contrast the two classic air-standard formulas: **Otto** uses volume compression ratio $r$ with exponent **$(k-1)$**; **Brayton** (gas turbine) uses pressure ratio $r_p$ with exponent **$(k-1)/k$**!",
      "trap": "Choice A ($46.6\\%$) accidentally applies the Brayton pressure-ratio exponent $(k-1)/k$ to the Otto cycle; Choice D ($41.5\\%$) forgets to subtract from $1$."
    },
    {
      "id": "we6th-25",
      "number": 25,
      "subtopic": "Pure Substances & Steam Quality",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Pure Substances & Steam Quality"
      ],
      "category": "Computation",
      "twistType": "Quality (Dryness) vs. Moisture-Content Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "At $1.0\\text{ MPa}$, saturated water has $h_f = 763\\text{ kJ/kg}$ and latent heat of vaporization $h_{fg} = 2{,}015\\text{ kJ/kg}$. What is the specific enthalpy of wet steam at $1.0\\text{ MPa}$ that has a **moisture content of $15\\%$**?",
      "choices": [
        "$1{,}065.3\\text{ kJ/kg}$",
        "$2{,}778.0\\text{ kJ/kg}$",
        "$2,475.75\\text{ kJ/kg}$",
        "$1{,}712.8\\text{ kJ/kg}$"
      ],
      "answerIndex": 2,
      "solution": "**Quality (dryness fraction) $x$** is the mass fraction of **vapor**, so **$15\\%$ moisture** means **$x = 1 - 0.15 = 0.85$** ($85\\%$ dry vapor): $$h = h_f + x\\,h_{fg} = 763 + 0.85(2{,}015) = 763 + 1{,}712.75 = 2,475.75\\text{ kJ/kg}$$",
      "calculatorTip": "Read carefully: **quality ($x$)** = % vapor; **moisture ($y$)** = % liquid $= 1 - x$. Always convert moisture to $x = 1 - y$ BEFORE plugging into $h = h_f + x h_{fg}$!",
      "trap": "Choice A ($1{,}065.3\\text{ kJ/kg}$) plugs $0.15$ directly as $x$; Choice D ($1{,}712.8\\text{ kJ/kg}$) forgets to add $h_f$; Choice B ($2{,}778.0\\text{ kJ/kg}$) is $100\\%$ dry saturated vapor $h_g$."
    },
    {
      "id": "we6th-26",
      "number": 26,
      "subtopic": "Heat Transfer: Conduction",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Conduction"
      ],
      "category": "Computation",
      "twistType": "Series Thermal-Resistance Electrical Analogy",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "A flat composite furnace wall ($A = 10\\text{ m}^2$) consists of two layers in series: a **$10\\text{ cm}$** inner brick layer ($k_1 = 0.50\\text{ W/(m}\\cdot\\text{K)}$) bonded to a **$6\\text{ cm}$** outer insulation layer ($k_2 = 0.20\\text{ W/(m}\\cdot\\text{K)}$). If the inner face is at **$80^\\circ\\text{C}$** and the outer face is at **$20^\\circ\\text{C}$**, what is the steady-state **heat transfer rate**?",
      "choices": [
        "$1{,}200\\text{ W}$",
        "$1{,}313\\text{ W}$",
        "$2{,}000\\text{ W}$",
        "$3{,}000\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "Use the electrical-resistor analogy ($I = \\Delta V / R_{\\text{total}} \\leftrightarrow q = \\Delta T / R_{\\text{th}}$), where each slab has thermal resistance $R_{\\text{th}} = \\dfrac{L}{kA}$: $$R_1 = \\frac{0.10}{(0.50)(10)} = 0.020\\text{ K/W}, \\qquad R_2 = \\frac{0.06}{(0.20)(10)} = 0.030\\text{ K/W}$$ $$R_{\\text{total}} = R_1 + R_2 = 0.050\\text{ K/W} \\implies q = \\frac{80 - 20}{0.050} = 1{,}200\\text{ W}$$",
      "calculatorTip": "Electrical engineers crush conduction problems with Ohm's Law: $\\Delta T \\leftrightarrow V$, $q \\leftrightarrow I$, and $R_{\\text{th}} = \\dfrac{L}{kA}$ adds directly in series!",
      "trap": "Choice B ($1{,}313\\text{ W}$) wrongly averages $k_1$ and $k_2$ instead of adding thermal resistances $L/k$; Choices C and D compute conduction through only one layer."
    },
    {
      "id": "we6th-27",
      "number": 27,
      "subtopic": "Heat Transfer: Conduction",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Conduction"
      ],
      "category": "Concept/Twist",
      "twistType": "Conductivity vs. Temperature Perception Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "A steel wrench and a wooden hammer handle have been sitting side by side overnight in an air-conditioned room at **$20^\\circ\\text{C}$**. Why does the steel wrench feel much colder to your bare hand than the wooden handle?",
      "choices": [
        "Because steel spontaneously cools below ambient room temperature overnight.",
        "Because steel has a much higher specific heat capacity than wood.",
        "Because wood emits infrared radiation while steel cannot.",
        "Because both are at $20^\\circ\\text{C}$, but steel has a far higher thermal conductivity ($k$) and pulls heat out of your $37^\\circ\\text{C}$ skin much faster."
      ],
      "answerIndex": 3,
      "solution": "By the Zeroth Law, both objects are at the exact same room temperature ($20^\\circ\\text{C}$). Your skin senses the **rate of heat loss**, not object temperature directly. Because steel's thermal conductivity ($k \\approx 50\\text{ W/(m}\\cdot\\text{K)}$) is hundreds of times higher than wood's ($k \\approx 0.15\\text{ W/(m}\\cdot\\text{K)}$), steel conducts warmth rapidly away from your fingers!",
      "calculatorTip": "Same principle explains why a wet tongue sticks instantly to a freezing metal post (high $k$ freezes saliva on contact) but not to a wooden post at the exact same sub-zero temperature!",
      "trap": "Choice B is factually false too—wood actually has a *higher* specific heat ($\\sim 1{,}800\\text{ J/(kg}\\cdot\\text{K)}$) than steel ($\\sim 460\\text{ J/(kg}\\cdot\\text{K)}$)!"
    },
    {
      "id": "we6th-28",
      "number": 28,
      "subtopic": "Heat Transfer: Radiation",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Radiation"
      ],
      "category": "Computation",
      "twistType": "Stefan-Boltzmann Fourth-Power Kelvin Trap",
      "sourceTag": "WE6 ESAS 05 Original",
      "prompt": "A heated transformer radiator surface emits **$400\\text{ W}$** of thermal radiation when its surface temperature is **$27^\\circ\\text{C}$**. Assuming constant emissivity and area, how much thermal power does it radiate if its surface temperature rises to **$327^\\circ\\text{C}$**?",
      "choices": [
        "$800\\text{ W}$",
        "$6{,}400\\text{ W}$",
        "$1{,}600\\text{ W}$",
        "$4{,}840\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "By the **Stefan–Boltzmann Law**, $P = \\varepsilon \\sigma A T^4$ where $T$ MUST be in **Kelvin**. Convert: $T_1 = 27 + 273 = 300\\text{ K}$ and $T_2 = 327 + 273 = 600\\text{ K}$ ($T$ exactly doubles!). Therefore: $$P_2 = P_1\\left(\\frac{T_2}{T_1}\\right)^4 = 400\\,(2)^4 = 400 \\times 16 = 6{,}400\\text{ W}$$",
      "calculatorTip": "Double the absolute temperature $\\implies$ **$16\\times$** the radiated power ($2^4 = 16$)! Never apply $T^4$ to Celsius!",
      "trap": "Choice A ($800\\text{ W}$) treats radiation as linear in $T$; Choice C ($1{,}600\\text{ W}$) squares $T$ instead of raising to the $4$th power."
    },
    {
      "id": "we6th-29",
      "number": 29,
      "subtopic": "Heat Transfer: Conduction",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Heat Transfer: Conduction"
      ],
      "category": "Concept/Twist",
      "twistType": "Fourier-Law Dimensional Analysis",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "From Fourier's Law of heat conduction ($\\dot{Q} = k A \\dfrac{\\Delta T}{L}$), which of the following is a valid **SI unit for thermal conductivity $k$**?",
      "choices": [
        "$\\text{W}/(\\text{m}^2\\cdot\\text{K})$",
        "$\\text{J}/(\\text{kg}\\cdot\\text{K})$",
        "$\\text{W}/(\\text{m}\\cdot\\text{K})$",
        "$\\text{W}\\cdot\\text{m}/\\text{K}$"
      ],
      "answerIndex": 2,
      "solution": "Solve Fourier's law for $k$: $$k = \\frac{\\dot{Q}\\,L}{A\\,\\Delta T} \\implies \\frac{\\text{W}\\cdot\\text{m}}{\\text{m}^2\\cdot\\text{K}} = \\frac{\\text{W}}{\\text{m}\\cdot\\text{K}} = \\frac{\\text{J}}{\\text{s}\\cdot\\text{m}\\cdot\\text{K}}$$ (Note: $\\text{W}/(\\text{m}^2\\cdot\\text{K})$ is the **convective heat transfer coefficient $h$**, and $\\text{J}/(\\text{kg}\\cdot\\text{K})$ is **specific heat $c$**!)",
      "calculatorTip": "Distinguish the two 'heat-transfer' coefficients by one meter: **conduction $k = \\text{W/(m}\\cdot\\text{K)}$**; **convection $h = \\text{W/(m}^2\\cdot\\text{K)}$**!",
      "trap": "Choice A ($\\text{W}/(\\text{m}^2\\cdot\\text{K})$) is the **convection** coefficient $h$, not thermal conductivity $k$—the #1 heat-transfer unit trap!"
    },
    {
      "id": "we6th-30",
      "number": 30,
      "subtopic": "Phase Change & Latent Heat",
      "path": [
        "ESAS",
        "Thermodynamics & Fluid Mechanics",
        "Phase Change & Latent Heat"
      ],
      "category": "Concept/Twist",
      "twistType": "Isothermal Phase-Change Heat Rejection Trap",
      "sourceTag": "WE6 ESAS 05 Original (Excel Thermo Alignment)",
      "prompt": "During the freezing of liquid water at $0^\\circ\\text{C}$ and $1\\text{ atm}$ into solid ice at $0^\\circ\\text{C}$, what happens to the **water's temperature**, **thermal energy**, and **entropy**?",
      "choices": [
        "Temperature remains constant at $0^\\circ\\text{C}$, latent heat is released to the surroundings, and the water's entropy decreases.",
        "Temperature drops steadily while latent heat is absorbed from the surroundings.",
        "Temperature remains constant at $0^\\circ\\text{C}$ and the water's entropy increases because ice expands in volume.",
        "Neither heat transfer nor entropy change occurs because $\\Delta T = 0$."
      ],
      "answerIndex": 0,
      "solution": "Every pure-substance phase change at constant pressure occurs **isothermally** ($\\Delta T = 0$): removing the latent heat of fusion ($Q = -m L_f < 0$) locks freely moving water molecules into a more ordered crystal lattice, so the **system's entropy decreases** ($\\Delta S_{\\text{water}} = -m L_f / T < 0$). (The Second Law is still satisfied because the colder surroundings absorb that heat and gain *more* entropy!)",
      "calculatorTip": "Phase-change direction check: **Solid $\\to$ Liquid $\\to$ Gas** = absorbs heat ($+Q$, $+\\Delta S$); **Gas $\\to$ Liquid $\\to$ Solid** = releases heat ($-Q$, $-\\Delta S$).",
      "trap": "Choice C is a clever trap—even though ice expands in volume when freezing, forming an ordered crystal lattice releases heat and strictly **lowers** the water's entropy! Choice D forgets that $Q = mL \\ne 0$ even when $\\Delta T = 0$."
    }
  ]
});
